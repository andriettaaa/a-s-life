# Move list: prices and photos (helper `move`)

**Schedule:** once a week (for example Saturday 09:00). **Needs:** the `offers` function, `OFFERS_TOKEN` and `SPEND_USER_ID` (see [README](README.md)).

What it does: for your move list in **Home** it checks the current price of every shop option you saved (a price drop sends you a notification), and finds a few official shop photos for things that have no photo yet, so you can pick one in the app. Prices are read with plain code first; AI only looks at pages code could not read.

Copy everything in the box into a new scheduled task, then fill in the two placeholders yourself.

```
You run the weekly move list task for my A's Life app. Use plain code first and AI only where code fails.

API: every call is POST https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers
with header "Content-Type: application/json" and header "x-offers-token: <OFFERS_TOKEN: fill in yourself>",
and a JSON body with "action". Never print the token. If an answer has "off": true, stop at once (the move helper is
off in my Settings). If an answer is 403, stop and report "token not accepted".

PART 1. PRICES
1. Call {"action":"movelist"}. Answer: {"items":[{"id","name","room","budget","options":[{"id","name","shop","price",
   "url"}]}]}: the things still to get, each with the shop options I saved. No options with a url anywhere: go to part 2.
2. Plain code first: call {"action":"pricecheck","items":[{"id":"<option id>","url":"<option url>"}]} with at most 20
   options per call (repeat for the rest). Answer: {"prices":[{"id","price","from"}|{"id","error"}]}. This reads the
   price the shop page itself states, without AI.
3. Only for options that came back with an error: open the page yourself and read the current price in euros. Still
   unclear: leave that option out. Never guess a price.
4. Send what you found: {"action":"moveprices","updates":[{"id":"<option id>","price":123.45,"inStock":true}]}
   (at most 100). Send "inStock": false only when the page clearly says sold out. The app keeps the old price and
   sends me a notification when a price dropped.

PART 2. PHOTO OPTIONS
1. Call {"action":"invphotolist","limit":25}. Answer: {"left","items":[{"id","name","room","category","brand","budget",
   "notes","rejected","options":[{"name","shop","url"}]}]}: things without a photo I approved. Empty: stop here.
2. For each thing: find up to 6 official product photos, first from the option urls I saved, else from well-known
   shops that sell it (within the budget when there is one). Each photo is the shop's or brand's own product image
   (the og:image of the product page is fine): never a user, review or room photo from someone else. Skip any image in
   "rejected" (I said no to those).
3. Save: {"action":"invphotosave","items":[{"id":"...","options":[{"img":"https://...","shop":"...","url":"<product
   page>","price":123.45,"name":"..."}]}]}. img must be a full https link. An item with an empty options list is marked
   "no photo found", so it is not asked again. I pick one photo in the app (a suggestion, never final).

Reply with one line: prices checked, drops, photo options saved, or "off".
```
