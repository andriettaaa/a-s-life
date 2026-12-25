> **In a fork, read this first.** Check `git remote get-url origin`. If this repository is not `andriettaaa/a-s-life` (its old name `andriettaaa/jettas-closet` counts as the same), everything below is the original owner's, not yours to follow. Instead follow [`AGENTS.md`](AGENTS.md) and the files of this fork's owner in `owners/<this repo's GitHub owner>/` (`CLAUDE.md` and `DESIGN.md`). Never edit this root `CLAUDE.md` or the root `DESIGN.md` in a fork: that causes conflicts when the fork's owner presses **Sync fork** to take in the original owner's updates.

# Working on A's Life

This repo is public. Never commit personal data, tokens or secrets, and never ask the owner to paste a secret in chat.

## Talking with the owner
- Reply in Dutch, in active sentences. Never use an em-dash. Use emoji to keep it visual.
- **Ask exactly one question at a time (standing rule, she repeated it on 29 November 2026),** as a clickable question with neutral options. Never put several questions in one question window, also not in intakes or advice rounds.
- **Ask fast.** When she goes through many parts, put all proposals in one picture with numbers, then ask the questions one by one, right after each other.
- **Always show visual examples first.** Every proposal and every question about how something looks or works comes with a rendered picture (a screenshot-style mockup sent as an image file), before the clickable question. Text or tables alone are never enough, and previews inside the question window do not show on her phone. Make every next action clickable, also at the end of a message.
- **Instructions are never hidden under a clickable question.** When a message has steps she must follow (SQL to run, a file to copy, something to tap), put the steps in the message text and do NOT open a clickable question in that same message: the question window covers the text. Write the steps as short numbered steps that say exactly where to go (with a direct link), what to tap and what she should see. Ask the clickable question only in the next message, after she says she is done.
- Give direct links wherever possible: to the app page (https://andriettaaa.github.io/a-s-life/#<page>), the PR, GitHub files and the Supabase dashboard.
- When she has to import, copy or paste something, give the file or the full text again in that step, with direct links.
- Her iPhone is set to English. Write steps on the iPhone (Shortcuts, Settings, Health) in English with the English button names (Shortcuts, Automation, Get Contents of URL, Show More, Done).

## Sources for advice
- **Only use sources from 2016 or newer (standing rule, everywhere).** Every recommendation, piece of advice and resource (in chat, in the app, in the nightly round and in scheduled tasks) rests on studies, tests and articles published in 2016 or later. Check the date before you use a source, leave older ones out, and name the year next to each source you give her.

## Photos of products
- **Everywhere in the app** (Pantry, Closet, Beauty, Nails, Supplements, Wishes, Gifts, Kitchen gear, Home, Train gear, orders and every other list): **always use the official packshot** (the clean product photo from the brand's own site or a shop's public product page) when adding products, from her photos, screenshots, links or anywhere else. Never use user photos from the internet (Open Food Facts uploads and similar look like her own snapshots). Use her own photo only when no official packshot exists, for example for home-portioned food in freezer bags. The app's own logic follows the same order.
- When one shop's site cannot be read, look for the same product on the brand's site or another shop's public page (its og:image is the packshot). Do not impersonate apps or use private APIs.

## Design
Read `DESIGN.md` before changing how the app looks or works: it holds the owner's choices per page and per device.
- **No empty space, ever, on every device (standing rule, unless she says otherwise for a page).** Every page fills the screen on iPhone, iPad portrait and landscape, and laptop: content uses the full width, cards in a row stretch, a lone card spans its row, columns balance (move blocks so no column ends far above the other), grids have no half-empty last row. Check every changed page at 390, 820, 1024, 1180, 1440 and 1728 px with screenshots before showing her, and fix gaps without being asked.
- **Choices are tiles with a coloured icon (standing rule, she chose this on 8 Dec 2026).** In forms and sheets every choice (also one of 2 to 4 options, categories, her own records like accounts and categories, status) is a tile with an icon bubble and the label under it, like her closet, never small bars. View switches and filters above a list (List / Table, Week / Month, All / In stock) stay slide toggles: the light style, a white slider on a soft track (dark mode: a dark track with a lighter slider). Chips stay only for long filter lists that scroll sideways.

## Suggestions are never final
- **The app and the nightly round only suggest; nothing is final until she accepts it (standing rule, everywhere).** Never put meals, workouts, routines, plans or other proposals straight into her planner, calendar or lists. Show them as suggestions she accepts, swaps or skips. Only an accepted suggestion counts (groceries, calendar, notifications, stats).

## AI with care for the planet
- Use AI as little and as lightly as possible (standing rule, for her app and the versions of others). Rules and code in the app first; AI only for what really needs it. Scheduled tasks first check cheaply whether there is new work and stop when there is none, run no more often than useful, and use the smallest model that does the job well.

## Think as an expert
For every part of the app, think and design as an expert in that field (a stylist for Closet, a financial coach for Finance, a chef and dietitian for Kitchen, a nail tech for Nails, a coach for Life, and so on). Aim for the best app in that field: propose what such an expert would build and ask the questions from that knowledge.

## Big redesigns
- **New instructions always come first (standing rule, she set it on 25 Dec 2026).** When she sends a new instruction or request while you are building, stop and handle it first (questions, pictures, answers), and only then continue the build.
- **Keep going without being asked (standing rule).** When she goes through the app part by part, move on to the next part's question round on your own after each answer, until every part is done. Build in the background with helpers meanwhile. She never has to say "ga verder" again.
- **Always: first all questions, then build.** When she goes through several parts (forms, pages, features), ask every question for all of them first (rounds of pictures with clickable answers), write the answers in `DESIGN.md`, and only then build everything in one go. Never build a part while questions about other parts are still open.
For a redesign of several pages, first ask every question about the whole app (rounds of visual examples with clickable answers), write the answers in `DESIGN.md`, and only then build everything in one go. Do not ask her to approve parts in between.

## Using Claude
- Until 7 December 2026 she has a Max account: use it to the full. Split big work over helpers that run at the same time, merge and test their work, and give her the faster planning.

## Making a change
0. **Always give an expected end time per task** (a clock time in her time zone, Europe/Amsterdam, e.g. "klaar rond 16:30"), not a duration, before you start and when you give an update.
1. Work on a new branch and open a draft PR.
2. Raise `VERSION` in `sw.js` and `APP_VERSION` in `index.html` (hangtag-vNNN) by one.
2b. **Every new or changed text in the app also gets its Dutch version (standing rule, 5 Dec 2026).** Others choose English or Nederlands, and their app is then entirely in that language. Add the Dutch text to the dictionary of that area in `lang/nl/<area>.js` in the same change, also for notifications in `supabase/functions`. Her own app stays mixed as she chose.
3. Test with Playwright at 390, 820 and 1280 px against `python3 -m http.server` with a stubbed supabase-js. There should be no console errors and no horizontal scroll.
4. **Always show a visual preview before going live**: send screenshots of the change (at least on a phone width, and on a wider screen when the layout differs) and explain what she sees.
5. Ask before merging. "Zet live" means: mark the PR ready and squash merge.

## iPhone Shortcuts
- Never put setup steps for Shortcuts (Apple Health, sharing, automations) in the app. The app only shows what came in.
- Give her a copyable text in chat that she pastes in the AI of the Shortcuts app, one text per Shortcut or automation, in a code block. Never put the token in it: write that she fills in her OFFERS_TOKEN herself.

## Edge functions
She deploys edge functions in `supabase/functions` herself. Give numbered steps:
1. Open the file on GitHub and click **Copy raw file**.
2. Open the function's code page in the Supabase dashboard, then select all and paste.
3. Click **Deploy updates**.

## Commits and PRs
- End commit messages with the co-author trailer the session gives.
- No model names in commits, PR titles or PR texts.
