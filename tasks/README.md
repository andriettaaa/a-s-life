# Scheduled AI tasks for A's Life (optional)

A's Life works fully without AI. If you turned AI on in the app (the welcome, or **Settings › AI helpers**), the helpers you picked run as **scheduled tasks** on your **own** AI account. This folder has one copyable prompt per task.

## What a scheduled task is

A scheduled task is a prompt your AI assistant runs by itself on a schedule (every hour, every night, once a week), without you opening a chat. Each run it talks to the `offers` function in **your own** Supabase project: it asks what needs doing, does the work, and sends the results back. The app then shows them to you as **suggestions** you accept or skip.

In Claude: open Claude (the app or [claude.ai](https://claude.ai)), go to the place for scheduled tasks (in Claude Code on the web it is under **Scheduled tasks** or **Routines**), make a new task, paste the prompt from the file below, pick the schedule and save. Other AI assistants with scheduled tasks work the same way. The names in your account can differ a little; look for "scheduled" or "routine".

If the task runs in an environment with limited internet, allow your project's address (`<YOUR-PROJECT-REF>.supabase.co`) and the shop or recipe sites the task needs to read.

## Before your first task

1. **Deploy the `offers` function** (SETUP.md, part B2).
2. **Add two secrets** in Supabase › **Edge Functions › Secrets**:
   - `SPEND_USER_ID`: the **UID** of your account (Supabase › **Authentication › Users**).
   - `OFFERS_TOKEN`: a long random password you make up (your password app can make one).
3. **Put the token in the task yourself.** Each prompt has the placeholder `<OFFERS_TOKEN: fill in yourself>`. Replace it in the task's own prompt or settings, in your own account. Never paste it in a chat, never commit it to GitHub, never share it.
4. Replace `<YOUR-PROJECT-REF>` with the part before `.supabase.co` of your Project URL (Supabase › **Project Settings › Data API**).

## The tasks

| File | Helper key in Settings | Schedule | What it does |
| --- | --- | --- | --- |
| [`nightly-round.md`](nightly-round.md) | `fill` (and `nails`) | every night | fills in what records still miss, kitchen name tidy, takeaways for saved reads, nail drafts |
| [`hourly-round.md`](hourly-round.md) | `inbox` | every hour | sorts what you shared: links, screenshots, posts |
| [`deals-weekly.md`](deals-weekly.md) | `deals` | weekly, the day the new deal week starts | supermarket deals plus meal ideas as suggestions |
| [`beauty-deals-weekly.md`](beauty-deals-weekly.md) | `beauty` | weekly | beauty deals on your products, wishes and brands |
| [`perfume-monthly.md`](perfume-monthly.md) | `perfume` | the 1st of the month | perfume suggestions for your scent profile |
| [`moving-list-prices.md`](moving-list-prices.md) | `move` | weekly | prices and photo options for your move list |
| [`from-videos.md`](from-videos.md) | `video` | weekly, plus by hand | workout steps from videos; closet pieces and outfits from a video |

Each task belongs to one helper key. When that helper is off in **Settings › AI helpers**, the function answers `{ "off": true, "reason": "AI helper ... is off in Settings" }` and the task stops right there.

## How every task talks to your project

Every call is a `POST` with JSON to:

```
https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers
```

with the token in the body (`"token": "..."`) or in the header `x-offers-token`, and the `"action"`. For example:

```
curl -s -X POST "https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers" \
  -H "Content-Type: application/json" -H "x-offers-token: <OFFERS_TOKEN: fill in yourself>" \
  -d '{"action":"inbox"}'
```

A `403` with `"error": "forbidden"` says why in `why` (no token arrived, or it does not match `OFFERS_TOKEN`). Fix the token in the task; never print it in the task's output.

## Rules baked into every prompt

- **Stop early.** Every task first makes one cheap call to see if there is work. Nothing to do, or `off: true`: stop at once, without reading websites or thinking further.
- **Use as little AI as possible.** The function reads prices (`pricecheck`) and shop or recipe pages (`linkinfo`) with plain code. Use those first; use AI only for what code cannot tell. Pick the smallest model that does the job well, and run no more often than the schedule above.
- **Suggestions are never final.** Tasks write suggestions; you accept them in the app. Empty fields may be filled; a field you already filled is never overwritten. A different value for a filled field goes in the record's `sugg` list as `{ k, v, was, why, src, at }`, where the API allows it.
- **Never write into Notes.** Notes are yours. Text from a task goes in `importNote` (or a field like `summary`), never in `notes`.
- **Product photos are official packshots**: the clean product photo from the brand's own site or a shop's public product page. Never photos of users or reviewers.
- **Sources from 2016 or newer** for any advice or tip, with the year next to the source.
