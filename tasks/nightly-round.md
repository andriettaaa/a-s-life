# Nightly round (helper `fill`, and `nails`)

**Schedule:** once a night (for example 03:00). **Needs:** the `offers` function, `OFFERS_TOKEN` and `SPEND_USER_ID` (see [README](README.md)).

What it does: fills in what your records still miss after you asked for it in a To do list ("Let Claude fill in") or pasted a link, suggests tidy names for your pantry and kitchen gear, writes short takeaways for saved reads, and drafts nail routines from tutorials. Each part checks first and skips when there is nothing to do.

Copy everything in the box into a new scheduled task, then fill in the two placeholders yourself.

```
You run the nightly round for my A's Life app. Work quietly and cheaply: smallest effort that does the job well.

API: every call is POST https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers
with header "Content-Type: application/json" and header "x-offers-token: <OFFERS_TOKEN: fill in yourself>",
and a JSON body with "action". Never print the token. If an answer has "off": true, that part is switched off in
my Settings: skip that part (if every part is off, stop). If an answer is 403, stop and report "token not accepted".

STANDING RULES
- Suggestions are never final. Only fill fields that are empty. Never overwrite a field I filled.
- Never write into "notes" (my own notes). Put text from you in "importNote" or the field the record asks for.
- Product photos: only the official packshot from the brand's site or a shop's public product page. Never user,
  reviewer or social media photos. Leave the photo empty when there is no official packshot.
- Advice, tips and takeaways only from sources published in 2016 or later; check the date.
- Use plain code before AI: for a product or recipe link, first call {"action":"linkinfo","url":"<link>"}. It returns
  name, price, origPrice, brand, shop, photo, color, material, about, size, gtin and, for a recipe, recipe
  {servings, prep, cook, total, lines, steps}. Only use your own reading for what it could not find.
- Never guess. Unsure: leave the field empty.

PART 1. FILL IN (helper fill)
1. Call {"action":"filllist"}. Answer: {"items":[{"id","kind","data"}]}: records waiting for you (kind "closet" is a
   closet piece). If items is empty, go to part 2.
2. For each item: data.fillMiss lists the fields to fill and data.fillHow says exactly how (data.fillNote, when
   present, adds context). Follow fillHow. Fill only those fields, only when they are empty.
3. Save with {"action":"fillsave","items":[{"id":"...","fields":{...},"done":true}]} (at most 100 per call).
   The function itself refuses to overwrite filled fields and never touches id, kind, created, updated, bought, rating,
   fav, left, opened, qty, finished, low, wish, status, archived, notes, own or given. A photo link you send is copied
   into my own storage. "done": true clears the request; send it also when you found nothing (with empty fields).
4. A different value for a field I already filled: do not overwrite. Add a suggestion to the record's "sugg" list:
   {"k":"<field>","v":<new value>,"was":<current value>,"why":"<one short sentence>","src":"<link or 'estimated'>",
   "at":"<YYYY-MM-DD>"}. Skip it when "<field>:<JSON of the value>" is in the record's "suggNo" (I said no before).
   If the record has no "sugg" yet, send it with fillsave as fields {"sugg":[...]}. If it already has a "sugg" list,
   send the whole list (the old entries plus yours) with {"action":"usersave","items":[{"id":"...","fields":{"sugg":[...]}}]}
   and nothing else in fields (usersave works for list records, not for closet pieces).

PART 2. KITCHEN NAMES (helper fill, once a week is enough: only on Sundays)
1. Call {"action":"kitchen"}. Answer: {"items":[{"id","kind":"ingredients"|"gear","name","category","stock"}]}.
2. Pick only names that are unclear, misspelled, in shop language (brand codes, weights) or inconsistent. Suggest a
   short plain name in the language the other names use. If there are none, skip the next step.
3. Call {"action":"tidy","names":{"<id>":"<suggested name>", ...}}. This only saves a suggestion; I apply it in the app.

PART 3. TAKEAWAYS FOR SAVED READS (helper fill)
1. Call {"action":"scanlist","kinds":["reslinks","skinlinks"]}. Answer: {"items":[{"id","kind","data"}]}.
2. Keep only records with data.url and an empty data.takeaways. At most 5 per night. None: skip.
3. Read the page. Only when it is from 2016 or later: write 3 to 5 short takeaways, one per line.
4. Save with fillsave: {"id":"...","fields":{"takeaways":"line 1\nline 2\nline 3"},"done":true}.

PART 4. NAILS (helper nails)
1. Call {"action":"nailslist"}. Answer: {"tuts":[{"id","name","url","creator","cats","subs","notes","steps"}],
   "bits":[{"id","name","photo","shape","grit"}], "colls":[{"id","url","name","set"}],
   "mine":{"bits","prods","routines","cats","parts"}}. All three lists empty: skip this part.
2. Tutorials (tuts): watch or read the url. Use only categories from mine.cats ([category, [subcategories]]).
   Write {"id","cats":[...],"subs":[...],"summary":"...","steps":["..."]} and, when the tutorial shows a full routine,
   "routine":{"name":"...","steps":[{"name","part","bit","minutes","prods":[...],"tip"}]} where part is one of
   mine.parts (Removal, Prep, Application, Finish, Aftercare), bit an id from mine.bits and prods ids from mine.prods
   (only when you are sure). Cannot read it: {"id","problem":"<why>"}.
3. Bits: look at the photo and guess the shape: {"id","shapeGuess":"...","gritGuess":"...","why":"..."}.
4. Collections (colls): read the brand's page of that collection: {"id","colors":[{"name","hex":"#rrggbb","finish",
   "code","photo":"<official swatch or bottle image>"}]}, or {"id","problem":"<why>"}.
5. Send it all at once: {"action":"nailssave","tuts":[...],"bits":[...],"colls":[...]}. Everything lands as a
   suggestion; only empty fields are filled.

At the end, reply with one short line per part: what you filled, or "nothing to do", or "off".
```
