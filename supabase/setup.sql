-- A's Life: everything a new, empty Supabase project needs. Run it once in Supabase › SQL Editor › New query › Run.
-- Safe to run again: it only adds what is missing. Every table only answers to the signed-in owner of each row.

-- your closet pieces, outfits, days and settings
create table if not exists public.items (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
create table if not exists public.outfits (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
create table if not exists public.days (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  day text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, day)
);
create table if not exists public.prefs (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
-- every other list in the app (kitchen, life, home, money, social and more)
create table if not exists public.records (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id uuid not null,
  kind text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
-- the devices that get notifications, and what was already sent
create table if not exists public.push_subs (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  endpoint text primary key,
  p256dh text not null,
  auth text not null,
  device text,
  created_at timestamptz not null default now()
);
create table if not exists public.push_log (
  user_id uuid not null references auth.users on delete cascade,
  slot text not null,
  day text not null,
  sent_at timestamptz not null default now(),
  primary key (user_id, slot, day)
);

-- only you can read and change your own rows
do $$ declare t text; begin
  foreach t in array array['items', 'outfits', 'days', 'prefs', 'records', 'push_subs'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "Only you" on public.%I', t);
    execute format('create policy "Only you" on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
  end loop;
end $$;
alter table public.push_log enable row level security;

-- live sync between your devices
do $$ declare t text; begin
  foreach t in array array['items', 'outfits', 'days', 'prefs', 'records'] loop
    begin execute format('alter publication supabase_realtime add table public.%I', t); exception when duplicate_object then null; end;
  end loop;
end $$;

-- photos: "photos" can be shown by link (closet, recipes, products), "skin" is private (skin diary)
insert into storage.buckets (id, name, public) values ('photos', 'photos', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('skin', 'skin', false) on conflict (id) do nothing;
drop policy if exists "Own photos: add" on storage.objects;
create policy "Own photos: add" on storage.objects for insert to authenticated
  with check (bucket_id in ('photos', 'skin') and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Own photos: change" on storage.objects;
create policy "Own photos: change" on storage.objects for update to authenticated
  using (bucket_id in ('photos', 'skin') and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Own photos: remove" on storage.objects;
create policy "Own photos: remove" on storage.objects for delete to authenticated
  using (bucket_id in ('photos', 'skin') and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Own photos: read" on storage.objects;
create policy "Own photos: read" on storage.objects for select to authenticated
  using (bucket_id in ('photos', 'skin') and (storage.foldername(name))[1] = auth.uid()::text);

-- open the app with only what changed (also in supabase/delta-sync.sql, for projects made before 10 Dec 2026)
-- every insert and update gets the server's own time, so a device can ask "what changed after ..."
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists records_touch on public.records;
create trigger records_touch before insert or update on public.records for each row execute function public.touch_updated_at();
create index if not exists records_user_updated on public.records (user_id, updated_at);

-- what was deleted and when, so the other devices drop it too (only the id, never the content)
create table if not exists public.records_deleted (
  user_id uuid not null references auth.users on delete cascade,
  id uuid not null,
  deleted_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.records_deleted enable row level security;
drop policy if exists "own deleted records" on public.records_deleted;
create policy "own deleted records" on public.records_deleted for select using (auth.uid() = user_id);
create index if not exists records_deleted_at on public.records_deleted (user_id, deleted_at);

create or replace function public.log_record_delete() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.records_deleted (user_id, id, deleted_at) values (old.user_id, old.id, now())
    on conflict (user_id, id) do update set deleted_at = excluded.deleted_at;
  delete from public.records_deleted where deleted_at < now() - interval '60 days';
  return old;
end $$;
drop trigger if exists records_log_delete on public.records;
create trigger records_log_delete after delete on public.records for each row execute function public.log_record_delete();

-- a record that comes back (Undo) is no longer deleted
create or replace function public.unlog_record() returns trigger language plpgsql security definer set search_path = public as $$
begin delete from public.records_deleted where user_id = new.user_id and id = new.id; return new; end $$;
drop trigger if exists records_unlog on public.records;
create trigger records_unlog after insert on public.records for each row execute function public.unlog_record();
