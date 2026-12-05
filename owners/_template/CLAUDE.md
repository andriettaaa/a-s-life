# Working on my A's Life (<your name>)

<!-- Copy this file to owners/<your-github-name>/CLAUDE.md and fill in the parts in <angle brackets>.
     Any AI helper (Claude, ChatGPT, Gemini, Copilot or another one) reads it, together with AGENTS.md.
     This repository is public: never put tokens, passwords, keys or private details in here. -->

My fork: `<your-github-name>/<your-repository>`. My app: `https://<your-github-name>.github.io/<your-repository>/`.
Follow [`AGENTS.md`](../../AGENTS.md) first; this file adds how I want to work.

## Talking with me
- Language: <English / Dutch / ...>.
- Tone: <short and direct / friendly and explained step by step / ...>.
- Questions: <one at a time / all at once is fine>.
- Show me a picture (screenshot) before you change how something looks: <yes / no>.
- Give direct links to the app page, the pull request and the Supabase dashboard: <yes / no>.
- Never ask me to paste a secret (token, password, key) in the chat. I add those in Supabase myself.

## Making a change
1. Work on a new branch and open a draft pull request.
2. Raise `VERSION` in `sw.js` and `APP_VERSION` in `index.html` by one, so phones load the new version.
3. Test it (see AGENTS.md): phone width, a wider screen, no errors in the console.
4. <Ask me before merging / merge yourself when the tests pass>.
- Only change files that are needed for my wish. Never change the root `CLAUDE.md`, the root `DESIGN.md`, the first line of `BY_HOST` in `config.js` or other people's folders in `owners/`: that breaks **Sync fork**.
- A change that only I want is often better as a setting in the app than as a code change. Ask me if unsure.
- Every code change in my fork can clash with the original owner's next update when I press **Sync fork** (the version lines in `sw.js` and `index.html` always do). Keep code changes small, and when a clash shows, take her version line and raise it by one.

## AI helpers
- I use AI helpers: <yes / no>. Which ones (Settings › AI helpers): <fill, inbox, deals, beauty, perfume, nails, video, move>.
- My scheduled tasks run on my own AI account: <which one>. Keep them light: the smallest model that works, a cheap check first, stop when there is nothing to do.

## Sources and suggestions
- Advice rests on sources from <2016> or newer, with the year next to each source.
- Suggestions are never final: the app proposes, I accept.
- Product photos: the official packshot from the brand or a shop, never someone else's photo.

## About me (only what helps, nothing private)
- <for example: I mostly use the app on my phone / I don't need the Closet part / I like a calm look>
