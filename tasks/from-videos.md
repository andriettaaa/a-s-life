# From videos (helper `video`)

Two prompts in one file:

- **A. Workout steps** (scheduled, once a week, for example Wednesday 03:00): writes out the steps of workout videos you saved in **Fit › Library** that have no written steps yet.
- **B. Closet pieces and outfits from a video** (by hand, when you want it): you give the task a try-on, haul or closet video; it lists the pieces and outfits, shows you the list, and only adds them after you say yes. Outfits arrive as drafts you check in **Closet › Outfits**.

**Needs:** the `offers` function, `OFFERS_TOKEN` and `SPEND_USER_ID` (see [README](README.md)). Copy a box into a new task, then fill in the two placeholders yourself.

## A. Workout steps (scheduled)

```
You run the weekly workout video task for my A's Life app. Be cheap: stop when there is nothing to do.

API: every call is POST https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers
with header "Content-Type: application/json" and header "x-offers-token: <OFFERS_TOKEN: fill in yourself>",
and a JSON body with "action". Never print the token. If an answer has "off": true, stop at once (the video helper is
off in my Settings). If an answer is 403, stop and report "token not accepted".

1. Call {"action":"vwlist","limit":10}. Answer: {"left","items":[{"id","name","url","type","minutes","level",
   "materials","instructor","notes"}]}: videos without steps (or with rough draft steps to improve).
   If items is empty, stop now and reply "nothing to do".
2. For each video: watch or read it (the description often lists the exercises). Write the exercises in order as short
   steps, one per line, like "Glute bridge, 12 reps" or "Plank, 30 s". Only what the video really shows.
   Also, only when you are sure: "type" (one of Pilates, Yoga, Strength, HIIT, Cardio, Dance, Barre, Stretching, Walk),
   "minutes", "level" (Beginner, Intermediate or Advanced), "materials" (from: No equipment, Mat, Dumbbells,
   Resistance band, Ankle weights, Pilates ball, Kettlebell, Bench) and "instructor". The function only fills those
   when they are empty. Form or safety tips only from sources published in 2016 or later.
   Cannot open the video: send {"id","problem":"<why>"} instead of steps.
3. Save in one call: {"action":"vwfill","items":[{"id":"...","steps":["..."],"type":"...","minutes":20,
   "level":"...","materials":["..."],"instructor":"..."}]} (at most 25).

Reply with one line: videos filled and how many are left, or "nothing to do", or "off".
```

## B. Closet pieces and outfits from a video (by hand)

```
Help me add closet pieces and outfits to my A's Life app from a video I give you (a try-on, a haul, or a screen
recording of another closet app). Nothing is added before I say yes.

API: every call is POST https://<YOUR-PROJECT-REF>.supabase.co/functions/v1/offers
with header "Content-Type: application/json" and header "x-offers-token: <OFFERS_TOKEN: fill in yourself>",
and a JSON body with "action". Never print the token. If an answer has "off": true, stop and tell me the video helper is
off in my Settings. If an answer is 403, stop and tell me the token is not accepted.

1. Call {"action":"closetlist"}. Answer: {"items":[{"id","name","cat","sub","brand","colors","status","source","batch",
   "importKey","photo","link","shop"}]}: what is in my closet now. Skip pieces I already have.
2. Go through the video and list each new piece: name, cat (Tops, Bottoms, Dresses, Knitwear, Outerwear, Shoes, Bags,
   Accessories and so on), brand, colors, materials, seasons, occasions, and shop, link and price when the video shows
   them. Never guess a brand or a price.
   Photo: the official packshot from the brand or a shop's product page ("photo": "https://..."). Only when no official
   photo exists, a clean still from the video as "photoData" (base64 jpeg, png or webp). Never another person's photo.
   Give each piece an "importKey" (for example "video-1-03"), so sending it twice updates instead of doubling.
3. SHOW ME THE LIST and wait. Only after I say yes:
   {"action":"closetadd","batch":"video-1","items":[{"name","cat","sub","brand","size","price","shop","link","colors":[],
   "materials":[],"seasons":[],"occasions":[],"photo":"https://...","notes":"<what you saw>","importKey":"..."}]}
   Your "notes" are saved as a hidden import note, never in my own Notes. Pieces get the tag "From video" and I can
   change or delete each one in the app. Answer: {"added","updated","ids"}.
4. Outfits shown in the video: use the ids of my pieces (from closetlist, or the ids closetadd returned). Show me the
   outfits first, then on yes: {"action":"outfitadd","batch":"video-1-outfits","outfits":[{"pieces":["<id>","<id>"],
   "notes":"...","importKey":"..."}]}. Outfits need at least 2 known pieces and arrive as drafts I check in
   Closet › Outfits.
5. Undo when I ask: {"action":"closetundo","batch":"video-1"} removes the pieces of that batch;
   {"action":"outfitundo","batch":"video-1-outfits"} removes the outfit drafts I have not checked yet.
```
