# Hourly round: the inbox (helper `inbox`)

**Schedule:** every hour (or every few hours: less often is kinder to the planet). **Needs:** the `offers` function, `OFFERS_TOKEN` and `SPEND_USER_ID` (see [README](README.md)).

What it does: everything you share to A's Life (links, posts, screenshots) lands in your inbox. The app already sorts most links with plain rules the moment they arrive (a quick guess). This task checks those guesses and sorts the rest, as suggestions: you accept each card in **Inbox**. The first call is cheap: when the inbox is empty the task stops at once.

Copy everything in the box into a new scheduled task, then fill in the two placeholders yourself.

```
You run the hourly inbox round for my A's Life app. Be quick and cheap: stop the moment there is nothing to do.

API: every call is POST https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers
with header "Content-Type: application/json" and header "x-offers-token: <OFFERS_TOKEN: fill in yourself>",
and a JSON body with "action". Never print the token. If an answer has "off": true, stop at once (the inbox helper is
off in my Settings). If an answer is 403, stop and report "token not accepted".

1. Call {"action":"inbox"}. Answer: {"items":[{"id","url","text","note","source","title","hasPhoto","guess","created"}]}.
   If items is empty: stop now. Reply "inbox empty" and do nothing else.
   "guess" is the app's quick sort (a target); check it rather than start over.

2. For each item, work out what it is, with as little AI as possible:
   - A link: first call {"action":"linkinfo","url":"<url>"}. Plain code reads the page and returns name, price,
     origPrice, brand, shop, photo, color, material, about, size, gtin and, for a recipe, recipe {servings, prep, cook,
     total, lines, steps}. Only read the page yourself when that is not enough.
   - A screenshot (hasPhoto, often no url): call {"action":"scanlist","kinds":["inbox"]} once, find the item by id and
     open data.photo. A photo value that does not start with https is a path: the image is at
     https://<YOUR-PROJECT-REF>.supabase.co/storage/v1/object/public/photos/<path>. Read what is on it.
   - A social post (TikTok, Instagram, YouTube, Pinterest): use the title, caption and note; watch only when needed.

3. Pick exactly one target per item:
   recipes (a recipe), wishes (something to buy, not clothing), closet (clothing, shoes, bags, jewellery for the closet
   wishlist), beauty (skin, hair, make-up, perfume), supplements, gear (kitchen gear), fitgear (fitness gear),
   inventory (furniture and things for the home), ideas (a self-care idea), cideas (a content idea), stips (a social
   media tip), inspo (inspiration), gifts (a gift idea), stays (a hotel or holiday rental), trip (a trip idea),
   vworkouts (a workout video), reslinks (an article or resource to read), orders (an online order or parcel),
   keep (anything else: a saved link).

4. Build a draft for each item: the fields of the record it becomes, with the field names the app uses, for example
   name, brand, price, shop, photo, url, category (closet uses cat), and for a recipe lines (ingredient lines) and
   steps. Unknown field names are simply ignored. Rules:
   - Suggestions only: you never decide for me; I accept every card in the app.
   - Never fill my Notes. Put your short reason in "why". Longer text may go in the draft's "notes" (the app moves it
     to a summary or a hidden import note, never into my Notes), except for target closet: there leave notes out.
   - photo: only the official packshot from the brand's site or a shop's public product page (its og:image is fine).
     Never user, reviewer or social media photos of a product. For a recipe or a post, the page's own main image.
   - Tips and advice only from sources published in 2016 or later.
   - Unsure what it is: target keep, and say what is unclear in "problem".

5. Send all items in one call (at most 40):
   {"action":"sort","items":[{"id":"...","target":"...","title":"...","photo":"...","why":"...","draft":{...},
   "problem":"..."}]}. A photo link is copied into my own storage. The app sends me a notification when new cards are
   ready.

Reply with one line: how many items you sorted, or "inbox empty", or "off".
```
