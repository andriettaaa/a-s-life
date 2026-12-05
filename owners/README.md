# Owner files, one folder per person

A's Life has one original owner (andriettaaa). Her own rules for AI helpers are in the root [`CLAUDE.md`](../CLAUDE.md) and her design choices in the root [`DESIGN.md`](../DESIGN.md). Other people use the app through their own **fork** that stays in sync with hers. They keep their own wishes here, in their own folder, so pressing **Sync fork** never runs into conflicts.

## Make your own folder

1. In your fork on GitHub, open the folder [`owners/_template`](_template).
2. Make a new folder `owners/<your-github-name>/` (for example `owners/janedoe/`) with a copy of both files:
   - [`CLAUDE.md`](_template/CLAUDE.md): how you want your AI helper to talk to you and work.
   - [`DESIGN.md`](_template/DESIGN.md): your own choices for the app.

   On GitHub: open each template file, click **Copy raw file**, then go back to the `owners` folder, tap **Add file › Create new file**, type `<your-github-name>/CLAUDE.md` as the name, paste and tap **Commit changes**. Do the same for `DESIGN.md`.
3. Fill in the placeholders (the parts in `<angle brackets>`). Leave out what you don't care about.

Your AI helper finds your folder through [`AGENTS.md`](../AGENTS.md) and the note at the top of the root `CLAUDE.md`: in a fork it follows `owners/<the fork's GitHub owner>/` instead of the root files.

## Rules that keep Sync fork working

- Only change **your own** folder in `owners/`. Never change `_template`, another person's folder, the root `CLAUDE.md` or the root `DESIGN.md`.
- Your settings in the app (name, parts, colours, categories, notifications, AI helpers) live in the app's **Settings**, saved in your own Supabase project. They never go in the code.
- Nothing private in these files: this repository is public. No tokens, passwords, keys, addresses or health details.
