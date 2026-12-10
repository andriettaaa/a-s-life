# A's Life: notes for any AI helper

This file is for whatever AI assistant helps someone change their own copy of A's Life (Claude, ChatGPT, Gemini, Copilot or another one).

## Whose rules to follow
- The original owner (`andriettaaa/a-s-life`, earlier named `jettas-closet`) keeps her own rules in the root `CLAUDE.md` and her design choices in the root `DESIGN.md`.
- Other people first use her app link with their own Supabase project (SETUP.md part A), which always has her newest version. Who wants to change the code gets a **fork that stays in sync**: the workflow `.github/workflows/sync-with-original.yml` takes in her updates every night (it is skipped in her own repository); **Sync fork** on GitHub does the same by hand. In a fork, check `git remote get-url origin` and follow this file plus the fork owner's own files in [`owners/<their GitHub name>/`](owners/README.md) (`CLAUDE.md` for how to talk and work, `DESIGN.md` for their choices). The root `CLAUDE.md` and `DESIGN.md` then describe someone else: read them as background only.
- No folder of their own yet? Help them copy [`owners/_template`](owners/_template) to `owners/<their GitHub name>/` and fill it in.

## What the app is
- A personal life planner as a Progressive Web App: closet, kitchen, money, body and care, home, social, plans. Plain HTML, CSS and JavaScript, no build step, no framework.
- Hosted for free on GitHub Pages. Data lives in the user's own free Supabase project (Postgres with row level security, storage for photos, optional edge functions).

## Setting it up
- [`SETUP.md`](SETUP.md) is the plain step-by-step guide: using the app with your own free Supabase project, optional notifications, your own copy of the code (a fork) and what stays private. Point the person you help there first.
- [`SETUP.nl.md`](SETUP.nl.md) is the Dutch version of the same guide. When you change `SETUP.md`, change `SETUP.nl.md` in the same way, so both stay in step.

## Files
- `index.html`: the app shell (navigation, Today, settings, login, the welcome wizard) and the closet.
- `life.js`: everything else. `KINDS` holds every list (fields, labels, how a row looks), `PAGES` maps a route like `kitchen/today` to a render function or a list, `SECTIONS` builds the menu.
- `life.css`: styles. Colours are tokens (`--surface`, `--surface-2`, `--line`, `--ink`, `--muted`, `--accent`); always use them so dark mode keeps working.
- `config.js`: which Supabase project the app talks to, per web address (`BY_HOST`). The original owner's project only applies on her own address; any other address without its own line shows the welcome, where a person connects their own project (saved in the browser). A fork may add one line of its own to `BY_HOST`. `?demo` gives an empty version that stays in the browser.
- `demo.js`: the pretend backend for `?demo`.
- `sw.js`: the service worker (offline). Raise `VERSION` in `sw.js` and `APP_VERSION` in `index.html` with every change, so phones load the new version.
- `supabase/setup.sql`: the full database setup for a new project. `supabase/functions/*`: optional edge functions (notifications, imports, deals). `supabase/notifications.sql`: the schedule for notifications (a template: each person fills in their own project address and cron secret when they run it).
- `supabase/delta-sync.sql`: lets the app fetch only what changed since the last open (an `updated_at` trigger and a `records_deleted` log). New projects get it from `setup.sql`; older projects run it once. Without it the app simply loads everything.
- `widgets/`: a home screen widget for Scriptable on iPhone. A fork owner fills in their own project and app link once, in Scriptable, not in the repository.
- `owners/`: one folder per person with their own `CLAUDE.md` and `DESIGN.md` (see [`owners/README.md`](owners/README.md)).
- `tasks/`: copyable prompts for scheduled AI tasks, one per AI helper (see [`tasks/README.md`](tasks/README.md)).

## Data
- Every list item is a row in `records` (`id`, `kind`, `data` as JSON). A new kind only needs an entry in `KINDS`; no database change.
- Closet pieces, outfits, days and settings live in `items`, `outfits`, `days` and `prefs`.
- Each row belongs to one user (`user_id`), and row level security only lets that user read or change it.

## AI helpers
- AI is optional. Each person chooses in the welcome wizard and in **Settings › AI helpers** whether AI is on and which helpers run; the choice is saved in their prefs as `prefs.ai = { on, helpers: [...] }`. Helper keys: `fill` (nightly fill-in of records, kitchen tidy names), `inbox` (sorting the inbox, links, screenshots), `deals` (supermarket deals and meal ideas), `beauty` (beauty deals), `perfume` (monthly perfume suggestions), `nails` (nail tutorials and collections), `video` (workout steps, outfits and closet pieces from videos), `move` (move list prices and photo options).
- No `prefs.ai` at all means AI on with every helper: that is the original owner's app. New people start with AI off.
- Without AI the whole app works. The helpers run as scheduled tasks on the person's own AI account, with the prompts in `tasks/`. The `offers` function answers `{ off: true, reason }` to a helper's actions when that helper is off, and the task stops.

## Rules for forks (so Sync fork keeps working)
- Never edit the root `CLAUDE.md`, the root `DESIGN.md`, the `OWNER` block or the first line of `BY_HOST` in `config.js`, `owners/_template` or another person's folder in `owners/`. Wishes go in `owners/<their GitHub name>/`.
- Per-person settings (name, parts, colours, categories, city, notifications, AI helpers) live in the app's **Settings**, saved in their own Supabase project (`prefs`), never in the code.
- Every code change in a fork can clash with the original owner's next update, and then the nightly sync stops until someone solves it. Keep code changes small. **In a fork, do not raise the version lines in `sw.js` and `index.html`**: they would clash with every update of hers. A fork's change still reaches the phone, one reload later. When **Sync fork** or the nightly sync reports a conflict, keep her code and apply the fork's change again on top.
- Never change or remove `.github/workflows/sync-with-original.yml` in a fork: it keeps the fork up to date.
- A change that would help everyone can be offered to the original repository as a pull request instead.

## Rules for changes
- **Language: English or Nederlands, never mixed.** Each person picks a language in the welcome and in **Settings › Language**. Code keeps English source texts; every text that people see also gets its Dutch version in `lang/nl/<area>.js` in the same change (notifications too, in `supabase/functions`). People's own typed content is never translated. The original owner's app is deliberately mixed ("As now").
- Never commit personal data, tokens, passwords or keys other than the public Supabase URL and publishable or anon key.
- Keep it working on a phone (390 px wide), a tablet and a laptop, in light and dark mode, without horizontal scrolling.
- Suggestions are never final: the app proposes, the user accepts.
- Test before publishing: serve the folder (`python3 -m http.server`), open it with `?demo`, and click through the pages you changed. No errors in the browser console.
- Use AI features sparingly: rules and code first, AI only where it really adds something.

## Publishing
- Commit to a branch, open a pull request, check it, then merge into `main`. GitHub Pages publishes `main` within a minute or two.
