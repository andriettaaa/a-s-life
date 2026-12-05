# Perfume of the month (helper `perfume`)

**Schedule:** once a month, on the 1st. **Needs:** the `offers` function, `OFFERS_TOKEN` and `SPEND_USER_ID` (see [README](README.md)).

What it does: suggests a few perfumes that fit your scent profile: new ones for you, one you love on sale, or a cheaper alternative. They show in **Care › Perfume** as suggestions you keep or skip. The first call tells it whether this month is already done.

Copy everything in the box into a new scheduled task, then fill in the two placeholders yourself.

```
You run the monthly perfume task for my A's Life app. Be cheap: stop when this month is already done.

API: every call is POST https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers
with header "Content-Type: application/json" and header "x-offers-token: <OFFERS_TOKEN: fill in yourself>",
and a JSON body with "action". Never print the token. If an answer has "off": true, stop at once (the perfume helper is
off in my Settings). If an answer is 403, stop and report "token not accepted".

1. Call {"action":"fraglist"}. Answer: {"fragrances","profile","before","shops"}:
   - fragrances: my perfumes [{"id","name","brand","family","notes","season","occasion","rating","fav","wish",
     "finished","size","price","about"}]
   - profile: {"likes","notesLove","dislikes","notes"}: my scent profile
   - before: earlier suggestions [{"name","brand","month","status"}] (status is what I did with it)
   - shops: my beauty shops
   If "before" already has suggestions for this month (YYYY-MM), stop now and reply "already done".
   If I have no fragrances and the profile is empty, stop now and reply "no scent profile yet".

2. Pick 3 to 6 suggestions. Never one I already have, never one I skipped before, never notes in my dislikes.
   Each: {"name","brand","why","fit":"New for you"|"On sale: one you love"|"Cheaper alternative","like":"<which of
   mine it is like>","family":["..."],"notes":["..."],"store","deal","price","was","size","until":"YYYY-MM-DD","url",
   "photo"}. fit must be one of those three exactly. photo: the official bottle packshot from the brand or a shop's
   product page, never a user photo. Reviews or tests you lean on only from 2016 or later.

3. Save: {"action":"fragsave","month":"YYYY-MM","items":[...]}. It replaces only this month's open suggestions (what I
   marked stays) and sends me one notification.

Reply with one line: the number of suggestions, or "already done", or "no scent profile yet", or "off".
```
