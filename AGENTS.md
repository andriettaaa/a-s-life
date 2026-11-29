# A's Life: notes for any AI helper

This file is for whatever AI assistant helps someone change their own copy of A's Life (Claude, ChatGPT, Gemini, Copilot or another one). The owner of this repository keeps her own rules in `CLAUDE.md` and her design choices in `DESIGN.md`. In someone else's copy, those two files describe the original owner: replace them with the new owner's own wishes.

## What the app is
- A personal life planner as a Progressive Web App: closet, kitchen, money, body and care, home, social, plans. Plain HTML, CSS and JavaScript, no build step, no framework.
- Hosted for free on GitHub Pages. Data lives in the user's own free Supabase project (Postgres with row level security, storage for photos, optional edge functions).

## Setting it up
- [`SETUP.md`](SETUP.md) is the plain step-by-step guide: using the app with your own free Supabase project, optional notifications, your own copy of the code (a fork) and what stays private. Point the person you help there first.

## Files
- `index.html`: the app shell (navigation, Today, settings, login, the welcome wizard) and the closet.
- `life.js`: everything else. `KINDS` holds every list (fields, labels, how a row looks), `PAGES` maps a route like `kitchen/today` to a render function or a list, `SECTIONS` builds the menu.
- `life.css`: styles. Colours are tokens (`--surface`, `--surface-2`, `--line`, `--ink`, `--muted`, `--accent`); always use them so dark mode keeps working.
- `config.js`: which Supabase project the app talks to. A device can also use its own project through the welcome wizard (saved in the browser), or `?demo` for an empty version that stays in the browser.
- `demo.js`: the pretend backend for `?demo`.
- `sw.js`: the service worker (offline). Raise `VERSION` in `sw.js` and `APP_VERSION` in `index.html` with every change, so phones load the new version.
- `supabase/setup.sql`: the full database setup for a new project. `supabase/functions/*`: optional edge functions (notifications, imports, deals). `supabase/notifications.sql`: the schedule for notifications.

## Data
- Every list item is a row in `records` (`id`, `kind`, `data` as JSON). A new kind only needs an entry in `KINDS`; no database change.
- Closet pieces, outfits, days and settings live in `items`, `outfits`, `days` and `prefs`.
- Each row belongs to one user (`user_id`), and row level security only lets that user read or change it.

## Rules for changes
- Never commit personal data, tokens, passwords or keys other than the public Supabase URL and publishable or anon key.
- Keep it working on a phone (390 px wide), a tablet and a laptop, in light and dark mode, without horizontal scrolling.
- Suggestions are never final: the app proposes, the user accepts.
- Test before publishing: serve the folder (`python3 -m http.server`), open it with `?demo`, and click through the pages you changed. No errors in the browser console.
- Use AI features sparingly: rules and code first, AI only where it really adds something.

## Publishing
- Commit to a branch, open a pull request, check it, then merge into `main`. GitHub Pages publishes `main` within a minute or two.
