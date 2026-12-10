-- A's Life: the app only fetches what changed since the last time, instead of every list on each open (less data traffic).
-- Run it once in Supabase › SQL Editor › New query › Run. Safe to run again. The app also works without it (it then loads everything).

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
