# Weekly deals and meal ideas (helper `deals`)

**Schedule:** once a week, on the day the new deal week starts at your supermarkets (in the Netherlands often Sunday evening or Monday morning). **Needs:** the `offers` function, `OFFERS_TOKEN` and `SPEND_USER_ID` (see [README](README.md)).

What it does: reads next week's deals of Dirk, Aldi, Albert Heijn and every shop you marked **Read deals** in **Kitchen › Shops**, looks at your recipes, pantry and taste, and sends the deals plus a meal plan. The meals land in your meal plan **as suggestions** you accept, swap or skip. It also fills in missing steps or photos of recipes it picks. The first call is a cheap check: when the new deal week is already in, it stops.

Copy everything in the box into a new scheduled task, then fill in the two placeholders yourself.

```
You run the weekly deals task for my A's Life app. Be cheap: stop as soon as there is nothing new.

API: every call is POST https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers
with header "Content-Type: application/json" and header "x-offers-token: <OFFERS_TOKEN: fill in yourself>",
and a JSON body with "action". Never print the token. If an answer has "off": true, stop at once (the deals helper is
off in my Settings). If an answer is 403, stop and report "token not accepted".

1. CHEAP CHECK. Call {"action":"dealweek"}. Answer: {"week","until","offers","stores","read","shops"}:
   week = the start date of the deal week already in, until = its last day, read = the shops to read, shops = my
   kitchen shops with readDeals on (name, type, website, dealsUrl, notes).
   Work out the start date of the deal week you would fetch now. If "week" already equals it (or "until" is on or
   after its end), stop now and reply "deals already in".

2. READ THE DEALS of every shop in "read": its public deals page (dealsUrl when given, else the shop's own weekly
   deals page). Only food, drinks and household items. Skip a shop you cannot read and say so at the end. For each deal:
   {"store","name","price","was","deal","unit","category","from","until","url","photo"} (price and was as numbers in
   euros, dates as YYYY-MM-DD). photo: the shop's own product image (official packshot) or leave it out.

3. Call {"action":"recipes"}. Answer: {"recipes","away","pantry","freezer","shops","recent","food","learned"}:
   - recipes: my recipes with id, name, category, servings, rating, fav, ingredients, reviews (latest 3), feel,
     hasInstructions, hasPhoto, webPhoto.
   - away: dates I don't cook dinner. pantry and freezer: what I have. recent: the last plans (don't repeat dinners).
   - food: my taste from Kitchen settings (no = never, hidden = only when hidden, love, notes, taste).
     learned: what my reviews say (likes, dislikes, wantsMoreSalt, wantsLessHeat and so on).
   Respect food.no always. Prefer my own recipes (by id) that use deals and what is in my pantry or freezer.

4. MAKE THE PLAN (suggestions only, nothing is final until I accept it):
   - dinners (up to 10), lunches (up to 6), breakfasts (up to 6), snacks, drinks (up to 6 each). Each meal:
     {"recipe":"<my recipe id>"} or a new one from the web {"name","link","photo"}, plus "servings", "days" (how many
     days it lasts), "dates":["YYYY-MM-DD"] (which days; never on an "away" date for dinner), "why" (one sentence),
     "uses" (deal names it uses), "ingredients", "cost", "time" (minutes), "microwave": true when it reheats well,
     and for a new recipe "lines" (ingredient lines with amounts) and "steps".
   - shopping: [{"name","store","price","deal","qty","have","market","category","left"}] (have true when it is in my
     pantry). shared: deals used in several meals [{"name","store","price","deal","in":[meal names]}].
   - tips: one short paragraph. prep: [{"task","for","mins"}] and prepDay (YYYY-MM-DD) when batch prep helps.
   - Nutrition or health tips only from sources published in 2016 or later.
   - A new recipe's photo: the recipe site's own image, never a user photo.

5. SAVE in one call:
   {"action":"save","week":{"start":"YYYY-MM-DD","end":"YYYY-MM-DD"},"offers":[...],"plan":{"dinners":[...],
   "lunches":[...],"breakfasts":[...],"snacks":[...],"drinks":[...],"shared":[...],"shopping":[...],"tips":"...",
   "prep":[...],"prepDay":"YYYY-MM-DD"}}
   This replaces last week's deals, keeps one plan per week, puts the dinners, lunches and breakfasts in my meal plan
   as suggestions on their dates (never over something I planned myself) and sends me a notification.

6. ONLY IF NEEDED: for my own recipes you picked that have no hasInstructions or no photo, call
   {"action":"fill","recipes":[{"id":"...","instructions":"...","lines":["200 g ..."],"photo":"https://..."}]}.
   It only fills what is empty and never overwrites. Take the steps from the recipe's own link; never invent them.

Reply with one line: deals saved per shop and the number of dinners, or "deals already in", or "off".
```
