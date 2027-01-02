# A's Life: design decisions

The owner picked these from visual examples. Every change to the app follows them.

## Principles
- Seamless: no stack of loose boxes. One flow per page; things fold in and out.
- Visual: emoji or a real logo on things, rings for progress, photos where there are photos.
- Per device: iPhone, iPad and MacBook each get their own layout, and the owner can change it per device.
- Free tiers only (GitHub Pages, Supabase free). No paid services; automate with edge functions, pg_cron and scheduled tasks.

## Today
- **iPhone:** "one story". On top a greeting with the day's progress ring, small chips for weather and the affirmation, then the outfit strip, then the day.
- **iPad:** portrait like the iPhone; landscape with the side bar (like the MacBook). It switches when the iPad turns.
- **MacBook:** a side bar with every section on the left, Today like the phone on the right.
- **The day:** tabs Ochtend, Middag, Avond, Overzicht (swipe between them). The current part starts with the big Nu card (Gedaan / Iets anders / Later). Under it a bar with drinks (liters, water on its own) and the supplements of now. The rest are tiles with a progress ring and an emoji. A tap ticks simple things; meals, supplements and routines open their sheet; press and hold for later or skip.
- **Overzicht tab:** Na te lopen, Komende week and the tiles per section.
- **Outfit:** in the morning the outfit is the Nu card with 3 suggestions for the weather; during the day a small strip on top (Wissel, Foto, Gedragen); in the evening a card with tomorrow's outfit to lay out.
- **Celebration:** small for every tick (the ring pops), confetti when a part of the day or the whole day is done.
- **Customise:** in Settings › Vandaag per device (order with handles, on/off), and on Today itself by press and hold (blocks wiggle, drag, ⊖ to hide).

## The rest of the app
- **Shell:** on wide screens (MacBook, iPad landscape) a side bar everywhere that folds to icons only.
- **Section overview pages** (Kitchen, Finance, Home, Closet, Life): a mix. Tabs on top, one big card for what matters now, small cards with the numbers, the rest folded.
- **Choice lists** (shops, brands, materials, colours): tabs per kind with search and add on top; logo tiles on iPad and MacBook, a folding list on the iPhone. Colours as swatches, materials with an emoji.
- **Logos:** fetched automatically from the shop's website (its icon), and the owner can upload her own per shop.
- **Settings:** every panel folds into one line with a short hint.

## Drinks
- Tap the drinks bar: pick what, then how much (200, 250, 300, 500 ml or an own size kept as a button). Goal in liters, everything counts, water shown on its own. Kitchen › Drinken has the week and a reminder when behind.

## Answers from the full app round (all built in one go)

### Section overview pages
- Kitchen: the big card changes with the time: breakfast in the morning, lunch around noon, dinner from 15:00 (with Kookstand / Ander recept). Small cards: shopping list, running low. Folded: deals, drinks, analysis.
- Finance: big card "Veilig te besteden" until payday (+ Uitgave, Check saldo). Small cards: to sort, this week's bills. Folded: Klarna, savings goals, month.
- Home: big card the chore that matters now (Gedaan, Later). Small cards: plants to water, move list. Folded: this week, repairs, moodboard.
- Closet: big card today's outfit. Small cards: long not worn, wishlist. Folded: cost per wear, laundry, to check.
- Life: big card this week's goal. Small cards: sleep, cycle. Folded: journal, supplements, gifts.

### Opening and adding things
- Opening something: a nice card with its photo; tap a line to change only that. A button Bewerken opens every field in folded groups.
- Adding: paste a link or photo and the app fills it in for you to check; or start with a name and tap chips for what to add next ("a card that grows").

### Lists
- Rows with swipe on the iPhone, photo cards on iPad and Mac; per list and per device you switch between rows, cards and table, set the card size, and pick which info shows (price, brand, times worn).
- Swipe or press-and-hold actions: done/worn, later/move, remove/archive (with undo), put on a list (shopping, wishlist, outfit).

### Loyalty cards (new)
- A place for loyalty cards, so Klarna is not needed for them. Switch between a stack like Wallet and logo tiles.
- Opening a card: the barcode big on white.
- Quick access: on Today when you are at that shop (location), on your shopping day at the top of that shop's list, and in search.
- Adding: scan the barcode with the camera, type the number, or keep a photo of the front and back.
- No Apple Wallet pass (that needs a paid Apple developer account).

### Calendar, Finance, Closet
- Calendar: all three views to switch between: month with coloured dots, the day as a timeline (with meals and workouts), and a 3-day week to plan by dragging.
- Finance spending: all three to switch between: donut per category, pots as rings, bars to budget (red over 90%).
- Closet: photo grid with times worn, an outfit board to drag pieces on, and capsules with how many outfits they make.
- Check the whole app for double groups, categories and tabs, and merge them.

### Feel
- Theme follows the device (light by day, dark at night as the iPhone sets it).
- Motion (calm, lively, lively + vibration) and spacing (compact, roomy) are a choice per device and per experience in Settings.
- Empty lists: a tip with an emoji and one button, three examples to take over in one tap, and empty parts hidden from overviews until something is in them.
- Before anything goes live: show a working preview that behaves like the real app.
- Language: leave as it is.

## Nails (Beauty › Nails)
Answers from the Nails rounds (November 2026).
- **Drill bits**: a mix of all three views, switchable per device: a holder grid like the real bit holder (numbered slots, a colour per grit), grouped per routine step, and photo cards with labels (shape, grit, material, step, what it is for, speed).
- **More of the same bit**: one card per bit with a count (×3) and per copy in use, spare or worn; in the holder every copy gets its own slot ("1 van 3").
- **Routines**: a builder per part (Removal, Prep, Application, Finish, Aftercare) with steps that link a bit, products, time and a tutorial, drag to reorder; a do-mode that shows one step big with the bit, speed and a timer; sets (BIAB fill, gel polish, acrylic) made of shared blocks per part.
- **Routine from a link**: share a TikTok (or other) link, the app saves it at once with title and thumbnail; the nightly run reads the caption and text and builds a draft routine or tutorial, linking bits and products; in the morning she checks it. No paid AI key.
- **Tutorials**: rows per category, a grid with filter chips (category, Bewaard, Nog proberen, Gedaan) and videos on the routine step they belong to (one tap in do-mode).
- **Tutorial categories**: Nail art (French, Chrome, Aura, Ombré, Cat eye, 3D, Stamping, Line art, Stickers), Applicatie (BIAB, Gel polish, Polygel, Acryl, Tips / Gel-X), Technieken (Vormen en vijlen, Apex, Capping, Drill), Removal, Prep, Finish, Aftercare, Producten; plus her own categories (add and rename). A video can be in more categories; the nightly run picks them.
- **Nail colours**: a colour wall (drops sorted by colour, chips per finish), bottle cards (bottle in the real colour, brand, finish, stars, also wanted colours) and a colour wheel that shows what she is missing.
- **Adding colours from a link**: one product comes in at once via her own Supabase function; a whole collection goes through the nightly run, then "toevoegen?".
- **Big gel sets**: a photo of the set's colour card (the app finds the swatches and numbers), a numbered grid with the camera as a pipette (or the set's link), and every set gets its own code and colour (BP-A 07), a warning when two colours are almost the same, and sticker codes for the caps.
- **Reviews**: a quick review (stars, coverage, how it spreads, true colour, buy again), tested by itself from the nail log (days it lasted against her average, swatch photos day 1, 10, 19) and comparing two side by side (stars, coverage, days, price per ml).
- **Other nail things to keep** (with reviews and links): base, top and builder gels (BIAB, polygel, acrylic) with how much is left; prep liquids (cleaner, dehydrator, primer, remover, cuticle oil); tips and nail art (tips, forms, stickers, foils, chrome powders, glitters, charms); devices and brushes (drill, lamp, brushes, dotting tools) with warranty and care.
- **Nails layout**: tabs (Overzicht, Routines, Bitjes, Kleuren, Spullen, Tutorials, Log); the overview has a big card with the next treatment and ▶ Start routine, then tiles that show what is going on; on the iPad a workplace view while doing a routine: step with timer, the holder with the bit you need lit up, and the video side by side.
- **Adding bits**: a built-in bit guide with the common shapes (tap your shape, explanation, step, grit colours and speed come with it), a shop link that fills in name, photo, shape, grit and material, a photo (the nightly run guesses the shape, she confirms) and a whole set at once with the slots in her holder.
- **Automatic**: a fill reminder after the number of days she picks (notification plus a card on Today with ▶ Start routine); bits count their uses and warn when almost worn, products that run low go on the shopping list; inspiration (a tutorial from Nog proberen at a new set, colours she has not worn for long); cuticle oil twice a day as a tick in the Ochtend and Avond tabs on Today, plus a notification at 11:00 or 22:00 when it is not ticked yet.

## Today, round 3 (November 2026)
- The greeting with the weather sits at the very top of Today (her later wish), then the vision strip, then the Nu card (with the drinks ring and the supplement of now). An item later than 20 minutes from now says "Straks" instead of "Nu".
- Outfits live in the day parts: today's pick in Ochtend, laying out tomorrow's in Avond. No separate outfit block any more.
- The tiles per section are gone from Overzicht (too busy). What only lived there moved into the day: a money chip "€… vandaag" at the top, bills as ticks, a Boodschappen tick on shopping day, skincare as a tick in Ochtend and Avond.

## Whole app, expert round (November 2026)
Design every part as an expert in that field would.
- **Kitchen** (chef, dietitian): week menu in one tap from her recipes, pantry and deals, missing things straight on the list; cook mode (step by step, big, timers per step, screen stays on); balance per day in colours (vegetables, protein, fibre; no calories); leftovers and use-by first, with recipes that use them.
- **Finance** (coach): pots as glasses that empty, a colour when going too fast; a short month story (where the money went, what went well, one tip); savings goals with a photo, a bar and how much per week to be on time; a subscriptions check (all fixed costs, a nudge when one gets dearer or goes unused). On one of the tabs: everything, in and out, with a filter for in or out.
- **Closet** (stylist): capsules (small sets that all combine, per season or trip, with how many outfits); cost per wear and what she never wears; an outfit board to move pieces freely; gaps in the closet (what would unlock more outfits).
- **Home** (organizer): a cleaning schedule spread over the week (a quarter of an hour a day); room by room (to do, what is there, what to buy); household stock that goes on the shopping list when low; the move as a plan per week up to the moving date, with budget.
- **Life, Body, Mind** (coach): cycle coach (tips per phase for food, sport, energy, skin; a nudge before the period); a Sunday week review with her numbers and one focus; habits as rings with streaks and a friendly reminder; one tap a day for mood and energy, with links to sleep, food and cycle.
- **Social** (content manager): content calendar per week with drag; an idea bank (catch ideas in one tap, also from a link; suggestions for this week); statistics (best posts, best time); collaborations as a pipeline (asked, confirmed, posted, paid).
- **Calendar**: everything in one place with a colour per kind (appointments, cycle, bills, chores, posts, outfits); filter chips per kind; plan the week ahead (meals, sport, chores, free time); appointments in the iPhone calendar too; and plain calendar items of her own that are not an appointment, goal or task.
- **Lists everywhere**: cards with photo, rows with swipe, a table, and per list and per device her own choice.
- **Notifications**: a morning briefing at 8:00 (appointments, weather, outfit, what she can spend); in-the-moment ones (supplements, drinks, cuticle oil, evening routine); an evening check at 21:00 (what is open, outfit for tomorrow); Sunday week start (review and planner).
- **Deals**: she plans the week ahead from Friday to Sunday, so next week's offers must be visible by Friday; the deal runs move from Wednesday to Friday, only on Friday (no Sunday refresh, her choice 29 Nov).
- **Search**: everywhere (clothes, recipes, cards, colours, notes, settings); quick add by typing ("melk op lijst", "tandarts vrijdag 10:00"); recent and often opened on top.
- **Preview**: a live test version that works like the app, before anything goes live.

## Menu and sections, per part (November 2026, with pictures)
- **Closet** keeps every tab, including the outfit calendar. Calendar gets a switch: month, week with big photos, list. Outfits gets chips: Looks, Capsules (the app proposes capsules, she adjusts), Board (move pieces freely, save as look). Stats becomes Analyse with folding blocks plus Gaps in your closet (what unlocks the most outfits); account and backup move to Settings. To do becomes a red badge on the Closet tab. The closet itself: photo grid (times worn and price per wear on each photo), shelves per category (swipe, long unworn last) and a rail, switchable, with sort options (A to Z, newest, most worn, longest unworn, price per wear).
- **Kitchen**: tabs from 13 to 8 (Overzicht, Recepten, Menu, Logboek with eten/drinken/gekookt, Voorraad, Boodschappen, Deals, Spullen with keukenspullen/winkels); cook mode; balance per day as dots (vegetables, protein, fibre, fruit); use-by first with recipes.
- **Finance**: tabs from 13 to 6 (Vandaag, Uitgaven with in/out filter and impulses, Vaste lasten, Doelen en schulden, Kaarten, Terugblik); pots as a jar that empties; a month story; savings goals with a photo.
- **Home**: tabs from 8 to 5 (Overzicht, Schoonmaak with schema/logboek, Verhuizen with lijst/moodboard, Planten, Reparaties); a quarter of an hour a day; room by room; household stock to the list.
- **Life**: fewer tabs (Mind 5, Train 5, Beauty 6, one Analyse, one Kennis); cycle coach; Sunday week review; mood and energy.
- **Social and Calendar**: groups Werk, Maken, Groei, Bibliotheek, collaborations as a pipeline; content calendar with drag; one calendar with filter chips; her own calendar items, also in the iPhone calendar.
- **Everywhere**: To do as a red badge instead of a tab, Settings as a ⚙️ instead of a named tab, blocks folded by default.

## Forms, round by round (November 2026)
Forms fit on one screen, are visual (emoji, tiles, photos, swatches) and keep extra fields under "More"; every form can switch between its versions, remembered per device.
- **Sleep (a night)**: the sleep clock: drag the moon and the sun around a clock, the hours in the middle; how rested as emoji; the rest under More.
- **Finance (a purchase)**: keypad (big amount, number pad, category tiles), quick chips (her usual purchases, one tap), receipt card (a photo of the receipt fills it in); more options to come.
- **Kitchen (a meal)**: plate (tap what is on it, the plate colours in), from the pantry (photo tiles), photo first.
- **Closet (a piece)**: big photo with colour swatches and chips, link first (shop link fills photo, brand, price), steps (one question per screen).
- **Mind (a check-in)**: faces with an energy slider, three questions one per screen, a journal card in the mood colour; plus voice: speak and the app types what she says.
- **Finance, more**: Apple Pay style card (swipe for the account), split and share (who owes her), "Can I afford it?" (the pot before buying). All six versions switchable.
- **Home (a chore)**: room picture (room, then chore), timer that logs minutes, checklist of small steps.
- **Train (a workout)**: workout card, live sets with a rest timer, from a saved video; the review must be richer than emoji alone.
- **Social (a post)**: post card, quick idea (also by voice), planner (drop on a day); Social gets its own deeper round.
- **Train (the review)**: review sliders (effort, fun, energy after, again, note), body map (where she felt it), personal bests (with voice); every other review in the app gets its own round too.
- **Calendar (an item)**: type it in one line, day strip with a time wheel, templates of her usual plans.
- **Wishlist (a wish)**: link card, price watch with a nudge, moodboard to rank.
- **Kitchen (a recipe)**: from a reel, step cards with timers, a photo of a cookbook page.
- **Kitchen (a recipe review)**: taste dials, tags that teach the app her taste, photo with a verdict; plus a score.
- **Beauty (a product review)**: skin sliders after 1, 4 or 8 weeks, before and after photos, keep or toss.
- **Social, deeper**: post story (stats after a week, do more or skip), content pillars with hooks, brand deal as a card with deadlines and deliverables.
- **Scores, never stars**: always with one decimal (tap the same number again or swipe for halves). Recipes and meals: plates. Beauty, nails, closet and wishes: a score ring. Workouts and sleep: level bars. Check-ins, month review and home: number pills from red to green.

## The whole app, visual (November 2026, with pictures)
- **Lists**: one search bar and one ⚙︎ button (sort, group, view and select live behind it), then one row of filter chips, so the list starts right away. An item without a photo gets a colour field with a fitting emoji, never a big letter. A smart card on top (cook now with what you have, your week of workouts, what runs low). Rows with an icon tile and a small score ring, or cards with a colour photo and the score on it.
- **Opening an item**: a full page: big photo or colour field, three tiles with the key numbers, title and tags, tabs (for a recipe: ingredients, steps, reviews), one big action button with small extra buttons.
- **Settings**: an icon per row in a soft colour, switches for on/off, a search field on top.

## Today blocks, phase and money cards, budget coach (Nov 2026)
- Day-part blocks on Today: big, two in a row on a phone (more on wide screens).
- Cycle phase and safe-to-spend: colour cards with a tip (phase colour per phase; money card with a bar to payday). Both open their page.
- Finance, budget coach on Your plan: a suggestion per category (Use €X) plus one plan for her pay (fixed, everyday, pots, save) with Apply this plan. Fixed things like subscriptions and repeats count at their exact amount; everything else her 3-month average plus a 10% buffer. Categories that spend in bursts and non-monthly bills become pots to keep apart every month.

## From purchase to product (Nov 2026)
Think as a personal finance coach and a home organiser: every purchase can become products in her lists, with as little typing as possible.
1. Where: a sort card on Today, a row on Finance Today, a badge on Finance in the menu, and the purchase form itself. All read the same state, so sorting in one place clears the others (synced through the database).
2. The shop guesses the list (Albert Heijn = Pantry, Zara = Closet, Kruidvat = Beauty...) and learns from what she picks.
3. Adding products: her usual products at that shop as chips, items from her shopping list to tick off, one line typed ("2 oat milk, spinach, chicken 500g"), and a receipt photo that the night round reads.
4. Clothes: quick card (name, type, colour), paste the product link (fills photo, brand, colour, price), or only the name and the night round fills the rest. New pieces are "new, not worn yet".
5. Price per product: type it, split evenly in one tap, or from the receipt. A bar shows how much of the total has a product.
6. After buying: stock goes up (pantry, supplements days, beauty backup), dates (best before, opened on, not worn yet), cost per wear and price per use, and a matching wish is marked bought.
7. Returns for every purchase: a return-by date, a reminder, the refund matched from the bank, and the product taken out of its list.
8. Overview: in Finance a bar per month by list plus what she buys most, and each list shows what she spent on it this month.
9. Notifications: right after paying (Apple Pay shortcut), in the evening at 21:00 for today, and on Sunday for the week.
10. The night round reads receipts (not order mails).
11. Lists: Pantry, Closet, Beauty, Supplements, Home, Kitchen gear, Nails, Train gear, Moving list, Gifts.

## Last forms: wishes, Apple Pay card, closet piece (Nov 2026)
- Wishlist: a moodboard of big photos with a rank number (drag to reorder), a "this or that" game (two wishes side by side, tap the one you want more, a few rounds give your top 5), and a 30-day wait per wish (a bar, then "still want it?" Yes or Not anymore).
- Apple Pay purchase: both looks. Her cards as a stack to swipe for the account, the amount big with category chips; and a receipt-style view (shop, card, time, category).
- Closet piece: link first (paste a link, photo, brand, colour and price fill in), step by step (one question per screen: kind, colour, season, occasions, photo) and a big photo on top with colour dots and chips.

## Spending with fixed costs (Nov 2026)
- Spending is one page: the pay as a bar on top (Fixed, Everyday, Pots, Save), then 1 · Fixed first (a tick per bill, with a segmented bar Next 7 days | Date | Group), 2 · Pots to keep apart (yearly and every-few-months bills per month), 3 · Everyday (jars without the bill categories).
- Fixed costs is no longer its own tab: it sits under Spending (All, Fixed costs, Impulses) and Fixed first links to it.
- Bills have an emoji each. Bill groups are: Home, Health & insurance, Phone & internet, Transport, Debt, Music & streaming, Apps & cloud, Sport.
- A gentle card when she pays for more than one music service, with what one less saves a year (she can hide it).
- Today: routine steps in a logical order, no tile for something a routine already holds, no duplicate tiles; the coming-week strip is gone. Empty bill jars show "✓ Paid", red only when over budget.

## Tab names (Nov 2026)
- Every section starts with Today and ends with Stats. A tab and the page it opens have the same name.
- Closet: Closet, Closet wishes, Outfits, Outfit diary, Travel outfits, Closet stats.
- Life: Plans becomes Life admin. Wishlist › All wishes (was Master wishlist). Mind › Growth › Goals, Journal › Writing, Vision › Vision board. Body › Train › Plan (was Today). Health › Smoke-free (was Clean).
- Finance: Loyalty cards (tab and title), Review › Months (was Reviews), Fixed costs (title too), Insurance moves under Spending.
- Kitchen: Food log, Deals. Home: Cleaning, Moving.
- Social: Tasks (was Work), Results (was Growth), Create › Planning (was Calendar).

## Online orders (Nov 2026)
- Add an order four ways: a screenshot of the order confirmation, from a purchase in the bank or a receipt ("Track it?"), by sharing the order mail with the "Naar A’s Life" shortcut, or by typing one line.
- Reading: the phone reads the text right away (free, in the browser); the night round completes the rest (photos of items).
- When an order looks like one she already has (shop, date within 2 days, amount or order number), the app asks: Add to that order or It's a new one.
- Order card: shop, order number, a status line (Ordered, Shipped, Today, Delivered), items with price and size, expected day with track link, and the return-by date from the shop's own return period.
- After delivery: Keep or Return per item. Keep goes into the closet (new, not worn yet); Return goes on the return list with a reminder and the refund is matched.
- Notifications on the delivery day and 2 days before the return date.

## Today per device, round 1 (Nov 2026)
- Laptop: layout B (her day wide on the left, a side column on the right), aligned as neatly as possible: same column edges and equal heights where blocks sit side by side.
- iPad: layout E (one column, small blocks in pairs) that also aligns well when the iPad turns to landscape.
- iPhone: a mix of compact and swipe (examples in round 2).
- New blocks she can switch on: Agenda and bills (next 7 days), Numbers (sleep, steps, mood, workouts), Orders and goal, Outfit, weather per hour and meals.
- Purchases to sort get "Sort all at once" and "Skip older than 7 days".
- iPhone Today: mix H (phase and money as a pair, a strip of numbers to swipe, agenda and bills as a pair).
- iPad Today: portrait E1 (pairs in one column), landscape E2 (the same pairs in two columns).
- Blocks: smart and her own choice. Blocks appear when there is something (orders, bills, purchases to sort) and she can switch any off per device.
- Next: views per device for Finance, Closet, Kitchen and Life.
- Finance laptop: F2 (four numbers on top: safe today, left until payday, bills paid, saved this month; fixed costs and pots left, everyday jars and recent purchases right). iPad F3, iPhone F4.
- Life laptop: L2 (year goal and your week as a timeline on the left; Mind, Body, Life admin and Wishlist as tiles on the right). iPad L3, iPhone L4.
- Closet laptop: C1 (filters left, closet grid middle, outfit and stats right), made prettier (round 3).
- Kitchen laptop: week plan on top, tonight's cooking on the left below it (round 3).
- Closet laptop: C1b, a calm moodboard: photos only with a heart and NEW label; name, brand, last worn and cost per wear on hover; filters left (category with counts, colour dots, season, sort); outfit today with Wear this and closet stats right.
- Kitchen laptop: K3b (week plan on top with today dark, tonight's cooking large on the left with steps and timers, today and steps beside it, ideas for open nights, groceries and pantry right). The screen is always filled: no empty space. Gaps fill with blocks from how she uses the app: drinks today, use it up (expiring soon), most cooked, nutrition today, shopping day, deals at her shop, a saved recipe to try.
- Everywhere: no empty space on wide screens; columns end at the same height, and gaps fill with useful blocks.
- iPad and iPhone for Finance, Closet, Kitchen and Life as shown (iPad pairs, landscape two columns; iPhone swipe strips). On iPad and iPhone Finance shows Next 7 days instead of the full Fixed first list.
- Next: views per device for Calendar, Home and Social.
- Calendar laptop: A2 (the month large with coloured markers; coming up, bills this week and cycle on the right).
- Home laptop: H1 (the chore of now and the rooms with "% fresh" on the left; plants, household stock, moving and repairs on the right).
- Social laptop: S2 (post today, the content calendar and the pipeline on the left; numbers, collabs and saved tips on the right).
- Calendar, Home and Social on iPad and iPhone: new examples (round 4), plus the Kitchen and Closet tabs on iPhone and iPad.
- Tabs on iPhone: T2, everywhere: four icon tabs that always fit, sub tabs as an underlined row below.
- Tabs on iPad: one row with icons (T5/T7) in portrait; the side column with groups and sub tabs (T6) in landscape.
- Calendar iPhone: M2 (agenda per day with colour bars); in week and month view a list of the chosen day below. iPad: M3 (month and list side by side).
- Home iPhone: N1 (rooms as rings). iPad: N3. Social iPhone: O2 (pipeline as cards to swipe). iPad: O3.
- The four tab groups per section (iPhone T2, iPad): Kitchen Today (Today, Stats), Cook (Recipes, Meal plan), Food (Food log, Drinks, Cooked), Shop (Pantry, Groceries, Deals, Gear). Closet: Closet (Closet, Closet stats), Wishes, Outfits (Outfits, Outfit diary), Travel. Finance: Today, Spending (All, Fixed costs, Insurance, Impulses), Goals (Goals, Debt, Forecast), Review (Year, Net worth, Months, Loyalty cards). Life: Today (Today, Stats), Mind, Body, Admin (Life admin, Wishlist). Home: Today, Cleaning, Care (Plants, Repairs), Moving (Moving, Moodboard). Social: Today (Today, Tasks), Create, Results, Library.
- She asked to put live whatever is ready, in steps: 1 Today, 2 tabs, 3 section pages.

## Chores form (Nov 2026)
- New chore: start from a template (Bathroom, Kitchen reset, Bedding, Laundry, Hoover and mop, Windows, Fridge clean-out, Toilet) with steps, time and how often filled in.
- Rooms as tiles with an emoji, in English (stored values stay as they were). How often and best day as chips in a fixed order, time as chips (5 min to 1 hour), steps as a list of rows (edit, remove, add on Enter).
- Start opens the do mode: timer, tick steps, and at the end "How fresh?" (😐 🙂 ✨).
- Built after review: settings gear and to-fill badge on iPhone tabs; Kitchen fill blocks (drinks today, most cooked, a recipe to try, shopping day); Life areas and the Social pipeline as cards to swipe on iPhone; Closet heart and NEW label; Shortcut setup out of the app; steps per source like Health.

## What she uses most, and icons (Nov 2026)
- **Her top 4:** Wishes + inbox, Outfits + closet, Money, Food. Often too: Beauty + nails, Social + mind. Goal: keep up training and home better.
- **Today, "almost everything":** greeting, quick buttons, cycle and money cards, your day, then a card per top-4 part, then Keep up, then More (folded). Side blocks (numbers, agenda, bills, orders, goal, meals) stay. Fine-tune later.
- **Quick buttons** under the greeting: Wishes, Inbox (with a count), Add link, Outfit. Line icons.
- **Wishes and inbox card:** "N links to check" with Accept all and Open, then the wishes as a photo strip (by rank).
- **Top 4:** she picks them (More › Pick top 4, or Settings › Today); same on every device. The rest folds under More as icon buttons.
- **Keep up:** training and home, each with a week ring (done of planned), what is on today, a one-tap start (Train / 15 min). After 3 quiet days the line turns accent. Plus a soft midday notification (Keep up training and home), only when it applies.
- **Icons, mix:** buttons, menus, headings and chips use quiet line glyphs in the app colour (since Dec 2026 real line icons in life.js `IC`: every UI emoji in buttons, chips, tabs, headings and card labels is swapped for its icon after each render, so no emoji font is needed). Product and food emoji keep colour but toned down to match the app.
- **Built after "alles" (Nov 2026):** tabs on iPhone use line icons; letter fallbacks became toned emoji tiles; Settings has a search field; lists have a tile size S/M/L per device (next to the view switch); tap a score number twice for a half; subscriptions show price rises and ask "Still using it?" every 3 months; the morning notification adds weather and safe to spend, the evening one what is still open and tomorrow's outfit.
- **Repeats again (Nov 2026):** the name is Repeats again (not Fixed costs). Repeats opens with "Repeats in total": per month, per year, per type, then per account. Each account or pot folds open to its repeats; a pot shows what it holds. She uses pots to keep money apart for bills and subscriptions.
- **Loyalty cards** sit under Spending (All, Repeats, Impulses, Loyalty cards).
- **Repeat form (Nov 2026, picture 1):** tiles for what it is (Bill, Subscription, Insurance, Debt, Pay later), name and amount, when you pay as chips (incl. "30 days after shipping"), next payment, and "Money comes from" as account and pot tiles with what to put aside per month. The rest folds under More.
- **Klarna / pay later (both 2 and 3):** an order gets "Paid with" (account tiles) and, for a pay-later account, 30 days or in 3 parts (one when you order, then after 30 and 60 days) plus the amount after a return. The pay-by date is 30 days after shipping; before it ships it says "date follows". The order card shows "Klarna · pay by" with Mark paid; Repeats › Coming up shows "You owe Klarna" with every open payment. Payments also show in Today's bills and the calendar. Shipped on fills itself when the status becomes Shipped.
- **iPad and laptop menu:** no More button; Settings sits in the bar with a gear icon (hidden sections come back via Settings › Menu). iPhone keeps More in the bottom bar.
- **Vision strip on Today:** always the whole pin (text readable), portrait and landscape on a soft blur of itself; 210 px high on iPhone, 250 on iPad, 280 on laptop.

## Slide toggles and Insights (Nov 2026)
- **Slide toggles everywhere (rule):** one-of-a-few choices use the light segmented control (white slider on a soft track; dark mode: darker track, lighter slider). Loose chips only for multi-select or long lists.
- **Social › Insights:** one tab (named Insights, under Results) with a slide toggle All, Instagram, TikTok, Pinterest; Pinterest has no tab of its own any more. Feed stays under Create.
- Per account: followers and growth, views and engagement, saves, shares, link clicks and profile visits, watch time and watched to the end (TikTok, Reels), best day and time, top posts, what works (pillar, format, hashtags, followers per post), rhythm and audience (posting streak, reach vs followers, who follows you).
- **Money in top 4:** the big money card on top stays; the Money card in your top 4 shows only the next bills and your pots (no double safe-to-spend).
- **Insights numbers:** they come in through the existing connections where possible (Instagram: followers, views, saves, shares, reach, watch time, profile visits, link clicks when the token may read insights; TikTok: followers, views, likes, comments, shares; Pinterest: followers and the 30-day stats), plus "Read a screenshot" (followers, profile visits, link clicks, age group) and typing in.
- **No empty space (rule, checked app-wide Nov 2026):** on laptop the page uses the full width next to the menu (no centered max width); rows of tiles stretch (a lone last tile fills its row on iPhone); a single panel takes the full width; on Today the side column takes blocks from the bottom of the main column (Top 4, Keep up, More) when it is much shorter.
- **Next:** go through the forms one by one with examples (wish, recipe, meal, workout, beauty, chores, orders, …).

## Forms, one by one (Nov 2026)
- **Wish (A + C):** link first with a Paste button (photo, name, price and shop fill themselves), photo, name and price, wishlist as 10 tinted tiles (5 per row on iPhone, 10 on iPad and laptop), "How much do you want it" as a slide toggle; the rest under More. On a saved wish: the wait before you buy (big card), the price watch (target, now, lowest seen) and cost per wear or use, above Bought / Save for this / Let go.
- **Recipe (A):** link first with Paste (TikTok, Instagram, a website), photo, name, prep time and servings, meal as tinted tiles (Breakfast, Lunch, Dinner, Snack + More for the rest), ingredients with "✓ in pantry", "on your list" or a "+ groceries" button; the rest under More.
- **Meal (B + C):** meal moment as a slide toggle, date, your plate on top (C), then your recipes as photo tiles (picked one, this meal's category, favourites and most cooked first; the rest in a list), or from the pantry, or write it, Eating out, leftovers as a slide toggle.
- **Workout (A + B + C):** log fast: what you did as tinted tiles, how long and how hard as slide toggles, how you feel now (5 faces), where you felt it, again?, a progress photo and a note; the rest under More. Logging means done, today. Your plan for today shows as a "Ready? ▶ Start" card on Body and Routine; Start opens a set-by-set runner with last time's weight filled in, a 1:30 rest timer, a cheer on a new best, and Finish saves the sets and asks how it went.
- **Life overview on laptop:** your week and the area cards flow in three columns, no gap under a short column. Mood and energy chips read in English.
- **Beauty product (1):** scan the barcode or paste a link first, photo, name, what it is as tinted tiles, when (AM / PM / Both) and opened (Sealed / Today / Earlier) as slide toggles; actives, concerns, PAO and review under More.
- **Closet piece (2):** photo first (or a shop link), what it is as tiles, colour as dots, season as a slide toggle, and size and price on top too; brand, material and occasion under More.
- **Check-in (3), more extensive:** mood and energy faces, sleep with a night slide toggle, plus stress faces, what played a part, body and skin today, win of the day, 3 things you are grateful for, tomorrow's top 3 (goes to Today), screen time and water, and a different journal prompt each evening.
- **Post (4):** one post can go to several platforms at once; format and step as slide toggles; the post time suggests your best time. Tasks and goals get the same style.
- **All other forms:** the same pattern (tiles, slide toggles, the important things on top, the rest under More).
- **Nails set (5):** photo, kind (Gel / BIAB / Polish / Press-on) as a slide toggle, shape as tiles, colours as dots. She is her own nail tech since summer; a salon field stays for the archive (older photos she uploads later).
- **Sleep (6):** keeps the sleep clock chosen earlier (drag moon and sun, hours in the middle, how rested as emoji, the rest under More).
- **Pantry (7):** keeps the earlier choices: photo tiles, use-by first, stock and best-before after buying.
- **Appointment (8):** the earlier calendar item (one line, day strip with a time wheel, templates) plus what it is as tiles, a reminder slide toggle (1 hour / 1 day / both), the place and the travel time.
- **Habit and routine step (9):** name, part of (Morning / Evening / Anytime) and how often as slide toggles, plus a reminder time for a soft nudge; habits show as rings with streaks.
- **Supplement (10):** scan or paste a link, when (AM / PM / Both) and with food as slide toggles, plus days left and a nudge to buy more.
- **Trip (11):** place and dates, kind of trip as a slide toggle, weather and packing list made for her, plus a budget with what she already spent.
- **Gift (12):** for whom (chips), occasion as a slide toggle, paste a link.
- **Cycle (13):** bleeding and discharge as slide toggles, symptoms as chips.
- **Skin diary (14):** three photos (front, left, right), skin score, new spots as a slide toggle, plus triggers (cycle, food, stress, a product).
- **Hair wash day (15):** steps as chips, style as tiles, plus the products used and how long the style lasted.
- **Plant (16):** photo, name and place, water every … as a slide toggle.
- **Repair or job (17):** what and where, who does it and how urgent as slide toggles, plus a photo of the problem and the cost.
- **Moving list item (18):** what and which room, status as a slide toggle, budget and options, plus a moodboard (a photo per option to compare). Wishlist items can easily be marked for the moving list; they do not count in the budget. Per kind of product she keeps many options (like 10 links of different TVs or sofas).
- **Savings goal (19):** name, amount and date, kind as tiles, what she needs per month, plus the pot she saves in.
- **Income (20):** big amount, account, kind and repeats as slide toggles, plus splitting it over her pots right away.
- **Moving list (A + B + C):** one tap on a wish ("For the new home", with the kind of product like TV or Sofa); the moving list shows a board per kind with all options (per room as a slide toggle); compare options side by side and pick one. Options do not count in the moving budget; the picked one does.
- **Repeats cleaned up (Nov 2026):** categories follow her pots (choice 1). Living (Rent, KPN), Getting around (NS), Health and insurance (FBTO, Yarden, Lenzen), Debt (DUO), and inside the Subscriptions pot: Streaming, Apps, Work and content (Claude, Lightroom, Canva, Goodnotes), Sport (Basic Fit every 4 weeks), Shopping (Amazon). Pot names stay as in her bank. No tags on repeats in her own app (she will not use them for now; categories and pots are what matter). In the versions for others, repeats do get tags. In Repeats › per account, a pot folds open per category with its monthly total.

## Shop my stuff (LTK) and calm learning (Nov 2026, for later)
- **LTK:** no open creator API, so no direct sync. Shop my stuff collects everything she has (closet, beauty and nails, tech, home) with a filter, plus wishes with one tap "For LTK". A slide toggle To add / On LTK / All. Per item: 3 taps to LTK (copy the shop link, open LTK, paste the LTK link back), then it shows "On LTK". Lives under Social › Create and as a card on Today when there are new items.
- **Post from your stuff:** pick items, get a post idea and hook, a caption with the LTK links ready to copy, outfit combinations, and schedule it at her best time.
- **Calm learning from her resources (all four):** one thing a day on Today (from skin, hair, nails, money, train, food, mind, growth; any length), a Sunday slow read with 3 picks, swipe cards with short takeaways (the nightly run writes 3 to 5 per resource, she can edit and add), and What I learned (a note per resource) with a calm reading rhythm (a dot per day, no pressure). It comes in the morning (in the morning notification).

## Rest of the app, round 1 (Nov 2026)
- **Closet (1):** outfits for the week: 7 days with the weather, pieces not worn in 60 days to plan in, the capsule (pieces and outfits).
- **Groceries in store (2):** by aisle or by meal (slide toggle), big ticks, what is in the basket against the week budget and deals used.
- **Calendar (3):** both: the week at a glance (a card per day with a colour per part of life, free time shows) next to the current calendar.
- **Review (4):** the month as one story (saved, workouts, outfits worn, reads, wins, one focus) plus a small week version every Sunday.
- **Skincare tonight (5):** products in order with a photo, tick them off, the wait time with a timer between steps, a nudge when two products clash.
- **Cycle coach (6):** the phase with tips for training, food, skin and content, a nudge 2 days before the period, and today's tip on the phase card on Today.
- **Cleaning week (7):** by day or by room (slide toggle), minutes per day, drag a chore to another day.
- **Content board (8):** columns per step (idea, script, film, post), drag cards, plus week and month views.
- **Notifications (9):** one calm place: quiet hours and four moments (morning, midday, evening, in the moment) with a switch, plus per topic on or off inside each moment.
- **Search (10):** everything in one field, results per part of the app, recent searches.
- **Pill box (11):** morning and evening to tick off, plus what is running low with days left.
- **Can I afford it? (12):** on a wish or an amount: yes, wait for payday or save for it, based on her bills, pots and wishes.
- **Wishlist (13):** this month's top 3, price drops, and what she saved by letting wishes go.
- **Nails (14):** when the next fill is, her sets with a photo and how long they lasted, plus suggestions for the next set from her Pinterest board (role "Nail inspo"), Instagram saves and TikTok saves. Instagram and TikTok have no API for saves: she shares new posts to the app, and the app reads her older saves from the Instagram and TikTok data download. Suggestions show as 3 ideas on the next-fill card and on a nail inspo board with a filter per source.
- **Hair (15):** next wash day, length as a line, and wash days, styles or products as a slide toggle.
- **Plants (16):** today's plants with a photo, water one or all at once.
- **Insights (17):** every stats page the same: week / month / year slide toggle, 4 numbers with an arrow up or down, and one tip.
- **Settings (18):** search on top and 6 groups: You, Look, Notifications, Today, Connections, Backup.
- **Trip (19):** the weather on top; plan, outfits, packing and money as a slide toggle.
- **Gifts (20):** a list of people with their birthday and ideas per person, a nudge 2 weeks before a birthday.
- **No empty space, automatic (standing rule, Nov 2026):** checked on iPhone, iPad portrait and landscape and laptop. Panels in columns: a panel much taller than the rest spans the full width; two-column splits move blocks to the short column; Today moves blocks (More, Shop my stuff, Today's read, Keep up, Top 4) to the side column while that evens things out; the calendar's side cards sit under the calendar; an empty "Tonight" in Kitchen shows dinner ideas from her recipes; the money top row stacks until the screen is wide; Life on a phone keeps your week above the swipe cards.

## Built from rounds 1-5 (Nov 2026, v258)
- Closet › Outfits opens on **This week**: 7 day cards with weather, a suggestion per day (Plan / Another), a capsule toggle and "Not worn in 60 days".
- Groceries: **I'm in the store** sheet with By aisle / By meal, big ticks, basket against the week budget and deals used.
- Calendar: the week at a glance (7 cards, a colour stripe per part of life, free time) above every view except Agenda.
- Reports: the month (and week) as a story on top, Weeks / Months as a slide toggle.
- Skincare: Start tonight / this morning runs the routine with photos, ticks, a wait timer and a clash warning.
- Cleaning opens on **This week**: by day or by room, minutes per day, drag a chore (or tap, then tap a day).
- Content planning opens on **Board**: Idea, Script, Film and edit, Post; drag cards or tap the arrow.
- Notifications: quiet hours plus five moments (morning, midday, evening, bedtime, in the moment) with a switch and the topics inside.
- Search: recent searches as chips, results grouped per part of the app.
- Stats pages: Week / Month / Year, 4 numbers, the rest under More numbers, one tip.
- Settings: search plus 6 groups (You, Look, Notifications, Today, Connections, Backup).
- Trip: weather on top; Plan, Outfits, Packing, Money.
- Nails: ideas for the next set (Pinterest board with role Nail ideas, Instagram and TikTok saves), your sets with days lasted, read in saves from the data download.
- Gifts: people with their birthday; a nudge 2 weeks before.

## Many screenshots at once (Nov 2026, v259)
- **Where:** both. "Add from screenshots" on Loyalty cards, "From screenshots" at the top of the + Add sheet and as a quick button on Today. Up to 20 at a time.
- **Flow:** the app reads each screenshot (barcode or QR, and the text), guesses the type (loyalty card, online order, social insights), then shows a list to check: name, number, type and a tick. Save all saves only what is ticked.
- **Per card:** the code (barcode or QR, or the number), the shop name with logo and colour, and the screenshot as the card's front photo. A name guessed from the card colour says "check it". A card you already have is unticked.

## Suggestions and routines (Nov 2026)
- **Suggestions are never final (standing rule):** the app and the nightly round only suggest. In planners a suggestion shows with a dashed border on its day, with Accept, Other and Skip, plus "Accept all" on top. Only accepted items count (groceries, calendar, notifications, stats). The Friday deals plan (next week, Monday to Sunday) suggests meals instead of placing them; she accepts them over the weekend.
- **Routine builder** for workouts, skin, hair and nails, morning and evening, and cleaning: built like meals, from blocks (a video, an exercise or product from her lists, a typed step, a suggestion). Sections per kind as a guide (Warm-up, Main, Finisher, Cool-down; Cleanse, Treat, Moisturise, Protect; Wake, Body, Mind), and steps can also be added outside a section.
- **Doing it:** both, she chooses: step by step (video, timer, rest) or a checklist.
- **Planning:** weekdays with how long (this week, a number of weeks, until she stops), or loose dates in a calendar, with a time and a reminder.
- **Copying:** a week (to next week or the next 4 weeks), a day (to one or more days), save as a template, duplicate a routine.
- **Where:** Today at its time with Start and Move to tomorrow, in the calendar and week glance, and a week view in the area itself (Train, Skin, Hair, Nails, Cleaning).
- **What the app suggests:** a week plan (goal, cycle, agenda), swaps and missing steps (lighter exercise on pain, SPF with retinal), and saved videos and tips not done yet.
- **A suggestion left alone** moves on to the next free day until she accepts or skips it.
- **Existing routines are converted** into the new builder (nail routines, skincare products per day, workout plans); she checks each converted routine once.
- **Reminders per routine:** in a bundle, at its own time, or none.

## Care: Health and Beauty together (Nov 2026)
- **One tab Care** in Body (Routines, Care, Train, Learn) replaces Health and Beauty. It opens on an overview: today on top (routines done, brushing, cycle day, what runs low), then a tile per part with what matters now: Skin, Hair, Nails, Teeth, Body, Cycle, Sleep, Health, Perfume, Products. Tap a tile to open that part.
- **One product list** for everything she owns; each product belongs to a part (Skin, Hair, Nails, Teeth, Body, Perfume, Makeup) and also shows on that part. Existing body products show up under Body by themselves.
- **Teeth and Body (body care and hygiene):** toothpaste, toothbrush and brush heads, floss, mouthwash, tongue scraper; shower gel, deodorant, body lotion, razor, foot care. Devices (electric toothbrush) with the brush head age, how many heads are left and when to replace.
- **Brushing from Apple Health** (the Oral-B app shares it): the app reads her brushing sessions through a Shortcuts automation, ticks off Brush teeth in her routine and shows her brushing week. She can add a session herself when she brushed without the app.
- **Reminders:** new brush head every 3 months, dentist or hygienist every 6 months, running low (a suggestion for the shopping list), and a review of a new product after 2 weeks.
- **Routine steps link to products**, like skincare: Brush teeth with her toothbrush and toothpaste.

## Staples, skin cycling and what she uses (Nov 2026)
- **Staples (📌)** can be marked in routines: skin, hair and nails, teeth and body, morning and evening, workouts, and the closet capsule. A staple is always in the routine, gets a "buy again" suggestion when it runs low, a holy grail badge in Products, and counts in "your basis costs per month".
- **Something new for a staple** is only suggested after 6 and 12 months, when it is almost empty, or at once when she rates it 3 or lower; she answers Show, Not now or Keep it forever.
- **Routine view:** a slide toggle Order (in the sections, the default) and Basis (staples on top, what changes below).
- **Skin cycling** for the changing skin products: 4 nights (exfoliate, retinoid, recover, recover). The app says each evening which night it is; a skipped night picks up where she left off; she can change one night by hand.
- **What she uses:** a one-time check card by card (Using, Not using, Toss), then after 6 months open the app asks "Still using?". Period after opening per kind of product, filled in by the app and changeable per product. What she no longer uses: toss, give away, keep for later, or use it up first.
- **Waste per year:** products tossed and food thrown away, in money and count.

## Tiles on Today, categories and sources
- Cycle and Safe to spend tiles share one build: label, big value, bar, one line. On small tiles (two side by side on iPhone) only that basis shows; on wide tiles (iPad, laptop) the extra lines show: Cycle gets tip labels, a tip for today and the last log; Safe to spend gets bills before payday, buffer, spent this pay, spent today and the next bill. Not too busy.
- Spending categories sort by use (most used in the last 180 days first). No duplicate emoji: Lunch 🥪, Bank transfer 🏦, Misc 📦, Saving 🐷. Habits stays as is.
- Every advice tile is tappable: a sheet with the explanation, an evidence label (🟢 Strong, 🟡 Some), the sources with links, 3 suggestions from her own app (recipes, videos, workouts) with Plan and Skip and a refresh button, and a button to the page.
- Sources: studies, official bodies and known experts. One central page (Settings › Sources, per topic, filter on evidence) plus a link from every section. All advice in the app gets sources.
- No evidence, no tip: a tip without evidence is removed; in its place the app suggests something concrete from her app (a workout, a stretch).
- Vitamins and smoking (Supplements and Smoke-free): worth considering (vitamin C, vitamin D, folate) with Add or Skip, what to avoid (beta-carotene, high-dose vitamin A, vitamin E pills, antioxidant multis) with a warning when one of her own supplements matches, and that no pill helps you quit. Nothing is added unless she taps Add.

## Versions for others (friend, brother)
- Setup 1 + 3: one app, each person their own free Supabase project (they create the account themselves with a step-by-step wizard in the app), so nobody can see another person's data. Who wants deep changes gets their own copy of the code (a fork) later.
- The repo gets plain instructions for any AI helper (not only Claude), so her brother can use his own AI on his copy.
- First run: a setup (name, which parts, colours, own categories), everything changeable later in Settings.
- "View as new user": she sees exactly what they see, without touching her own data.
- After 7 December she keeps a Claude plan with scheduled tasks, so the nightly round and the deal tasks keep running for her.
- Decisions of 5 Dec 2026:
  - Her brother and her friend each get a GitHub fork that stays in sync: they press **Sync fork** to take in her updates.
  - Update (5 Dec 2026, evening): every update of her app reaches them by itself. Until they want to change code, they use her app link with their own Supabase (SETUP.md part A), which always has the newest version. Once they have a fork, a GitHub workflow takes in her newest version every night (sync-with-original.yml, skipped in her own repository); they turn it on once. A clash with their own change stops that night's sync and GitHub emails them.
  - They do everything themselves: the fork, their own Supabase project, the setup and the choices in the welcome wizard.
  - Each of them chooses AI on or off and which AI helpers run (fill, inbox, deals, beauty, perfume, nails, video, move), in the welcome wizard and in Settings › AI helpers. For new users AI starts off.
  - Her own app is unaffected: without an AI setting in her prefs everything stays on, with her own fallbacks.
  - Her project only applies on her own address (config.js `BY_HOST`); a fork's address without its own line shows the welcome.
  - Their own wishes live in their own folder, `owners/<github-name>/` (`CLAUDE.md` and `DESIGN.md`, copied from `owners/_template`). They never edit the root `CLAUDE.md` or `DESIGN.md`, so Sync fork keeps working.
  - Copyable prompts for scheduled AI tasks on their own AI account live in `tasks/`, one per helper. Each task stops right away when its helper is off.

- Decisions of 5 Dec 2026, late evening (language):
  - Her brother and her friend each choose **English** or **Nederlands** (welcome, first-run and Settings › Language; preselected from the phone's language). Their app is then entirely in that language: menu, buttons, fields, empty states, toasts, dates and notifications. Never a mix.
  - New features follow their choice too: every change in the app ships with its Dutch text at once (CLAUDE.md, Making a change, 2b).
  - Her own app stays mixed as she chose under "Language per part" (Settings › Language › As now).
  - The setup guide exists in both languages: SETUP.md and SETUP.nl.md, kept in step.

## Follow-up questions on a purchase
- The follow-up question follows the category (she can switch it): Groceries to the pantry, Clothing to the closet, Beauty to products, Sport to gear, a drink on the go to today's drinks, Streaming, Apps and Travel get no question.
- A meal bought (Lunch, Eating out): the app asks every time what to do with it: put it in today's meals, only the spend, or "Make it at home" (to recipes to try). Never into the pantry by itself.
- Habits: counts on the Smoke-free page as "Bought after all".
- After saving: usual buys (log again with one tap), what food on the go costs per month with a saving tip, coffee or tea on the go counts in today's drinks.
- When she often buys a meal outside: the app suggests a recipe to make it at home, or one she already has, with how to meal prep it (a suggestion she accepts or skips).

## Follow-up questions in the rest of the app (all as suggestions she taps or skips)
- Closet, after adding a piece: bought? (find and link the expense), goes well with (3 pieces, save as outfit), care label (pick or photo), one in, one out (let go of a similar old piece).
- Kitchen, after cooking: update the pantry (used up or half, used up goes to the shopping list), leftovers (lunch tomorrow, freezer, none), then the review she already has (scores, never stars) plus "felt like", "next time" (more spice, less salt, double it, a note) and "make again" (in 2 weeks, monthly, not again: it comes back as a suggestion). Do not ask what the review sheet already asks.
- Beauty, after a new product: opened today (starts the period after opening, only when the form did not say), does it replace one (the old one goes to finished), in your routine (morning or evening, with a clash warning, only when not set yet), link the expense.
- Suggestions under a tip also come from her saved tips, tutorials and reads (ideas, resources), next to recipes, video workouts and routines.
- Training: progressive overload is the focus. Next time first more reps within the range; more weight only when all sets hit the top of the range two sessions in a row with good form. The app suggests the next plan after 6 to 8 weeks of progress or when she stalls 3 sessions; she decides. Also a cool-down video and a protein recipe as suggestions.
- Home: after a chore the next date, and what ran out goes to the list; a purchase for home asks the room, links the expense and keeps the receipt or warranty.
- Other moments: supplement finished (buy again, stop, try another), wish bought (into closet or home with the expense), nails done (photo, products used, redo in 3 weeks), appointment done (cost to Money, next appointment as a suggestion).

## Later
- Make her Claude scheduled tasks lighter (smaller model, stop early when nothing is new, Albo less often, current tab names): only when the app is finished; she comes back to it.

## Products, hair styles, pickers, typing and the More fold (29 Nov)
- How much is left in an open product: a bottle you tap or slide, plus quick buttons Full, ¾, ½, ⅓, Almost out. Next to it a stepper for unopened backups in stock. When a product is empty and there is a backup: ask "Open a backup?" (stock −1, the new one is full).
- Hair log: style is multi-select (she mixes styles); log and stats count every picked style.
- Product pickers only show products of that part (hair routine shows hair products, skin shows skin, nails shows nails, kitchen shows pantry), with "Show all products" as a way out. Everywhere in the app.
- Predictive text while typing: her own earlier entries in that field (most used first) plus common words per field (brands, shops, dishes). The app also suggests the right category and other fields from what she types (a suggestion she taps).
- Her own "More": per kind of card she chooses per field Show, More or Hide and the order; both from an "Edit this form" button in the form and in each section's Settings. Back to standard any time.
- Closet form: no "Material details" text field any more; the materials with their percentages say it all (29 Nov).
- Use status per product (29 Nov): In my routine, Open now and then, Sealed for later, Not using, Toss. The product check offers these five; every product carries one label with a filter, in beauty and hair, nails, supplements, kitchen gear and home.
- A "Check your ..." card with the number still to check (never or over 30 days ago) on Pantry (pantry, household, freezer), Supplements, Kitchen gear, Fitness gear and Nail supplies, like Check your products (29 Nov).
- App link (29 Nov): rename the repo to a-s-life (andriettaaa.github.io/a-s-life), no redirect project: everything in one place; she re-adds the home screen icon. Do it after the current round is live.

## Menu as one tree (29 Nov, with pictures)
- **Settings › Tabs is a tree** with exactly the names and order of the app: top tabs, the row under them, the pages under that. Drag the ⋮⋮ of a row; a group takes everything under it along. Tick several rows and drag them together. Hidden old pages are not in the list. Names in Settings always match the app (one source).
- **The iPhone uses the same tree** as iPad and laptop (no separate fixed four tabs any more): top row = top items, second row = what is under the open one. Up to six top tabs fit on a phone.
- **Today has no tabs under it, in every part** (not the home page of the app). Stats and reports leave the tabs: at the bottom of every Today page sits one link **📊 Stats and reports ›** to one Stats page (slide toggle per part).
- **Life:** Today · Mind · Body · Wishlist · Admin. Mind: Journal (Check-in, Writing) · Habits (was Routines) · Growth (Goals, Self discovery, Learning) · Vision (My year, Vision board) · Mindfulness · What I learned. Body: **Care, Routines, Train, Learn**.
- **Kitchen:** Today · Recipes · Meal plan · Pantry (Pantry, Kitchen gear) · Shop (Groceries, Deals, Shops) · Log (Food, Drinks, Cooked).
- **Finance:** Today · Spending (All, Repeats, Insurance, Impulses: insurance belongs with the repeats) · Goals (Goals, Debt, Forecast) · Wallet (Loyalty cards). Year, Net worth and Months go to Stats.
- **Home:** as it was: Today · Cleaning · Plants · Moving · Repairs.
- **Social:** Today · Create (Ideas, Planning, Posts, Feed) · Work (Tasks, Projects, Goals) · Earn (Deals, Income, LTK shop, was Shop my stuff) · Library (Inspiration, Tips, Toolkit, Brand). Insights go to Stats.
- **Ideas:** Admin › Ideas are mostly content ideas. The app sorts them: content ideas to Social › Ideas, the rest stays. She sees the list first, unticks what stays, and taps Move.
- **Closet (29 Nov):** three tabs: Closet (alone, with 📊 Closet stats as a link at the bottom) · Outfits (Looks, Diary, Travel) · Wishes. Clothing wishes stay in both Closet › Wishes and Life › Wishlist.

## Kitchen as chef and dietitian (29 Nov, with pictures)
All of these are suggestions she accepts, swaps or skips; rules and her own data, no AI.
1. **Prep for tomorrow:** in the evening a card on Today and a push at her own time (Settings) when tomorrow's planned meal needs a step ahead: defrost, soak, marinate, dough to rise. Done / Remind me later.
2. **Cook from what you have:** Recipes can sort by how many ingredients she has at home ("6 of 7 at home"), things to use first on top.
3. **Leftovers:** after cooking more servings than eaten, the app asks every time: lunch tomorrow, freezer, or both.
4. **Use first:** Pantry shows what goes off first (use-by in the next days) with recipes that use it and Plan one.
5. **Cheapest shop:** the grocery list priced per shop, from prices the app learns from her receipts and purchases plus this week's deals; also a split (e.g. Lidl + AH deals).
7. **Batch cooking:** the app looks in her calendar for a free afternoon each week and proposes a session: 2 to 3 meals in a smart order (oven first, chop once), with time.
8. **Freezer meals:** portions in the freezer are counted (soup 2, curry 1) and suggested on busy days.
9. **Busy days:** on days with a full calendar or late home, the meal plan suggests a freezer portion or a recipe of 20 minutes or less.
10. **Plate check:** each logged or planned meal shows veg, protein and fibre as ✓ or ✗ with one tip. Never calories.
11. **Your taste:** the app learns what she likes from her recipe reviews (tags and scores) and marks fitting recipes "✨ your taste".

## Body as dermatologist, trainer and sleep coach (29 Nov, with pictures)
All suggestions she accepts or skips; rules and her own data, no AI.
1. **SPF by the UV index:** the UV forecast (weather she already has) says when to reapply SPF; card on Today and Care › Skin, and a push.
2. **Clash check:** a warning when products that irritate together sit in the same routine or night (retinoid with acids, benzoyl peroxide with retinoid or vitamin C...), with a fix to move one.
3. **One new product at a time:** a new skin product gets a 2-day patch test and 2 weeks before the next new one; she logs redness.
4. **Ready to train?** one tap before Start for soreness and energy; sleep and cycle phase fill in by themselves; the app suggests Lighter, Full or Rest.
5. **Sleep rhythm:** how steady her bedtime is this week, and a wind-down push at her time.
6. **Steps:** steps from Apple Health against a goal of **10,000**, and a walk suggestion when she is behind in the afternoon.
7. **Supplement timing:** when to take what (with food, iron with vitamin C, apart from coffee, tea and calcium, magnesium in the evening).
8. **Cycle week ahead:** a push 3 days before her period: period products on the list, lighter workouts, a comfort meal suggested.
9. **Before and after:** two photos side by side with a slider for skin, hair and nails, and a monthly photo nudge.
10. **Check-ups:** dentist, hygienist, mole check, smear test and more in one place, with a reminder a month ahead.
11. **Desk breaks:** a 3-minute mobility break every 2 hours on days with work in her calendar (card only, no push).
12. **Heat and hair:** heat styling counted per month, with a heat protectant check and a heat-free week nudge.
- Pushes: SPF, wind-down and cycle week. No push for desk breaks.

## Mind as coach (29 Nov, with pictures)
Rules and her own data, no AI; suggestions she taps or skips.
1. **What lifts your mood:** after 3 weeks of check-ins, her own patterns (walked, 7 h+ sleep, workouts, friends, cycle phase, late screen) as + / − chips.
2. **Worry time:** park a worry in 2 taps; they come back at her own worry time (set in Settings) for 10 minutes; then let go, act or keep.
3. **If-then habits:** "After <something I already do>, I <new habit>", the hook suggested from her day and routines.
4. **Reading goal:** books this year, now reading with page, pages per day to finish by a date.
5. **Breathe when it is a lot:** after a check-in with stress 4 or 5, 1 minute box breathing.
6. **Values compass:** she picks 5 values; the Sunday review shows how the week lined up.
7. **Three good things:** in the evening, three lines and a photo; on a low day one from last month comes back.
8. **Reframe a thought:** catch, check, change in three steps (CBT).
9. **Self-compassion break:** after a low check-in, three short steps in her own words.
11. **Moments jar:** a happy moment with a photo in 2 taps; on 31 December the year as a story.
12. **Phone-free evening:** only "Phone down at" her wind-down time (from Body). No screen time: iPhone Shortcuts cannot read Screen Time, and she does not want to enter it.

## Admin and Wishlist as assistant and stylist (29 Nov, with pictures)
Rules and her own data, no AI; suggestions she taps or skips.
1. **Expiry radar:** ID, passport, licence, contracts and insurance with an end date; a nudge 3 months ahead and before a trip when it runs out during it.
2. **Gift planner:** upcoming birthdays and moments with budget, saved ideas and an order-by date.
3. **Trip timeline:** T−30 check passport, T−7 packing list, T−2 outfits, T−1 check in, each on Today on its day.
4. **Warranty vault:** warranty end dates from purchases, a nudge a month before.
5. **Already in your closet:** on a clothing wish, what she already has of that kind and colour (with how often worn) and how many new outfits it would make.
6. **Read it or let it go:** on Sunday 3 saved links older than a month: read, keep or let go.
7. **Price target:** a wish can have a target price; once a week the app checks the shop page (structured price data, no AI) and the deals, and nudges when it is at or under target.
8. **Still want it?** once a month, wishes older than 30 days: still want, buy, let go.
9. **People cards:** per person sizes, favourite colours, allergies, birthday, and "she said she wanted…" notes in 2 taps; gifts and dinners use them.
10. **Dutch admin year:** tax return before 1 May, health insurance switch before 1 January, allowances check, and more, a nudge a month ahead.
11. **Admin quarter hour:** on Sunday 3 small admin jobs on Today.
12. **Trial and contract alarm:** free trials and contracts that turn paid or renew, a nudge 3 days before with keep or cancel.

## Finance as money coach (29 Nov, with pictures)
Rules and her own data, no AI; suggestions she taps or skips.
1. **Money date:** every **Sunday** 10 minutes: purchases to sort, bills next week, what is left for fun; a Start sheet walks through it.
2. **Year costs in pots:** big yearly costs (holiday, birthdays, yearly insurance, subscriptions paid per year) split per month as pots.
3. **Payday plan:** when salary comes in: fixed costs, pots, then **what is left** split into save and free (no fixed percentage); Use this plan only on tap.
5. **Subscription check:** cost per use from her own logs; every 3 months keep, pause or cancel.
6. **Emergency fund:** months of fixed costs covered, goal 3 months, a weekly amount and date to get there.
7. **How it felt:** a week after a bigger purchase: love it, fine or regret; over time where regret buys happen (time, payday, sales, shop).
8. **Switch check:** once a year per fixed cost (energy, phone, internet, insurance): above a usual price ⇒ a nudge at the moment the contract can be ended.
9. **Business costs:** tag costs for her content work; a total per year for the tax return, next to Social income.
10. **Who owes you:** paid for a friend in 2 taps; a gentle nudge after a week; mark paid (or match an incoming payment).
11. **Month in money:** on the 1st three numbers and one win, no shame.
12. **Spending calendar:** a month as a heat map; tap a day to see what.

## Home as home organiser (29 Nov, with pictures)
Rules and her own data, no AI; suggestions she taps or skips.
1. **I have 5, 15 or 30 minutes:** chores that fit the time, the most overdue first, with Start.
2. **Laundry weather:** a dry, windy day to dry outside from the forecast; bedding every 2 weeks.
3. **Home maintenance:** descale kettle, smoke alarm test, defrost freezer, hood filter and more, each with its interval and a nudge.
4. **Plants by season:** water less in winter (longer intervals), light and heater tips per plant.
5. **Declutter a little:** one thing a day to sell, give away or toss, with count and money from selling.
6. **Household stock:** toilet paper, dish soap and more; low ones go on the list on tap.
8. **Zone of the week:** one room a week gets 15 extra minutes, all rooms in a month.
9. **Guests coming:** a guest event in the calendar gives a short list the day before (bathroom, towels, groceries for the number of people).
10. **Season switch:** spring and autumn jobs at the right time (bleed radiators, swap wardrobe, windows, smoke alarm batteries).
12. **Home inventory:** photos and value per room for the contents insurance, from purchases and the home list.

## Social as content strategist (29 Nov, with pictures)
Rules and her own data, no AI; suggestions she taps or skips.
1. **Filming day:** planned posts grouped by outfit and spot into one shoot plan with all shot lists and the time it takes.
2. **Hook bank:** hooks from her posts ranked by views; pick one when writing a post; save new hooks.
3. **Media kit:** one always-current page for brands (followers, reach, best posts, audience, rates), as a link or PDF.
4. **Rate check:** a price range per deliverable from her followers, views and engagement plus usage rights; she decides.
5. **Trend timer:** saved sounds and trends fade in about 2 weeks; a nudge to use one while it works.
6. **Reply time:** 30 minutes after a post goes live, a nudge to spend 15 minutes replying.
7. **Your life as content:** post ideas from her app (pieces worn often, recipes cooked often, new routines, trips) as suggestions.
8. **Invoice in one tap:** a PDF invoice per deal with her business details (set by her in Settings, never in the code), VAT and the deal; a nudge when payment is late.
9. **Pace check:** many posts and low energy in check-ins ⇒ suggest a lighter week with reposts.
10. **Story ideas for today:** three story moments from her day (routine, outfit, meal, workout) to tick off.
11. **Gifted products:** PR packages with what she promised, the due date and a thank-you tick.
12. **Brand inbox:** every pitch and request in one list with status and follow-up nudges.


## Product photos everywhere (29 Nov)
- In every list, a product gets its official packshot first (brand or shop product page). Her own photo or screenshot only when no packshot exists (home-portioned food, second-hand or handmade things). The app's imports, link reading, screenshot reading and nightly round follow this order.

## Recipes: alternatives and search (29 Nov)
- **Alternatives per ingredient:** the app knows common swaps (guanciale ↔ pancetta ↔ spekblokjes ↔ bacon; pecorino ↔ parmezaan ↔ geraspte kaas ↔ poederkaas; spaghetti ↔ any pasta; and more) and she adds her own per ingredient line. The original recipe always stays as it is; alternatives are added next to it ("or: spekblokjes").
- **After cooking:** the app may ask which alternative she used, and adds it to that line's alternatives (never replaces the original).
- **At home:** an ingredient counts as at home when the original or any alternative is in the pantry.
- **Groceries:** 1) at home (original or alternative) ⇒ nothing on the list; 2) the original is on offer this week ⇒ the original; 3) otherwise her usual alternative (the one she used most, else the first); the list line shows the other options and a price hint when known.
- **Search:** one search bar on Recipes for names and ingredients, Dutch and English (kip finds chicken, kipfilet, kippendij, drumsticks); best matches on top with the matching ingredient shown, recipes without it lower instead of hidden.

## Today and Calendar as planner (29 Nov, with pictures)
Rules and her own data, no AI; suggestions she taps or skips.
1. **Evening wind-down:** from 20:00 a "Tomorrow ready" card: outfit for tomorrow, bag items, lunch, first thing tomorrow, as ticks.
2. **Leave on time:** for appointments with a place, a "Leave at 09:05" card and push, from travel time (bike, public transport, car or walk, picked per appointment, default bike) and the weather (rain adds time). Rules and distance, no paid route service.
3. **Day load:** in the morning how full the day is (things and free hours); on a full day a suggestion to move flexible things (chores, admin) to a quieter day.
4. **Free time finder:** the free blocks of the week in the Calendar; drop a workout, chore or meet-up in as a suggestion.
5. **Rhythm of the week:** her fixed weekly rhythm (Mon gym, Wed batch cook, Fri content, Sun money date) as a template that fills each week as suggestions.
6. **Calendars in the app:** her iPhone and work calendars come in via a calendar link (ICS), read-only, next to the app's own plans.
8. **Weekly look-ahead:** on Sunday the week ahead from every part (birthdays, bills, period, trips, deadlines) with what to prepare.
9. **Quick add by typing:** "tandarts di 9:30" or "dinner with Lisa fri 19:00" becomes an appointment (Dutch and English).
10. **Done list:** in the evening what she did today, as a small win list.
11. **Focus block:** a focus timer for one task with a short break after.
12. **Month at a glance:** colour dots per day (appointments, workouts, period, bills, posts), tap a day for the list.

## Nails as nail tech (29 Nov, with pictures)
Rules and her own data, no AI; suggestions she taps or skips.
1. **Nail health check:** after each set one tap per issue (lifting, chip, break, thin after removal, dry cuticles, per nail when she wants); tips when something repeats.
2. **Set timeline:** "BIAB fill · day 16 of 21" with grow-out; the goal is **21 days**, but it often ends sooner, so the timeline shows how long sets really last (average). During a set she logs a **chip, break, lifting or something else** on the current set (which nail, date, photo optional); the set's review and average use it.
3. **Season colours:** winter, spring, summer and autumn picks from her own colour wall.
5. **Cost per set:** cost at home per set from products used and how long they last, against a salon price she sets; saved this year.
6. **Practice tracker:** tries per technique with score and photos side by side.
7. **Shape and length:** almond, square, coffin, oval and more, short to long, per set; which shape lasts longest.
8. **Inspiration to set:** from a saved inspiration, what colours, bits and tutorials she has and what she misses, with Plan this set.
9. **Lamp and cure:** her lamp (wattage), cure times per product, a timer in do-mode, a lamp-cleaning reminder.
10. **Hand care:** cuticle oil twice a day and hand cream as a tiny routine with a streak.
11. **Allergy watch:** reactions per product (and HEMA-free or not), a warning before using one again.
12. **Supply restock:** low supplies to the wishlist or shopping list on tap.

## Closet as stylist (29 Nov, with pictures)
Rules and her own data, no AI; suggestions she taps or skips.
1. **Colour palette:** she picks her best colours once; wishes and outfits show whether they fit.
2. **30 wears test:** on a clothing wish, how many outfits it makes and how often she wears similar pieces: will she wear it 30 times?
3. **Wear what you forgot:** a piece not worn in 90 days in an outfit for tomorrow's weather, as a suggestion.
4. **Care and repair:** per piece a small to-do (button, cobbler, dry clean), with a nudge when its season starts.
5. **Sell or donate:** pieces not worn in a year, one by one: keep, sell (with a price hint) or donate.
6. **Season switch:** at the start of a season what goes into storage, what comes out and what is missing.
7. **Dress for the occasion:** for appointments with a dress code word (meeting, wedding, party, date, sport), three outfits from her closet with the weather; picking one plans it on that day.
8. **Fit notes:** notes on what fits her (high waist, wide leg, wrap...); matching wishes and outfits get a ✓.
9. **Outfit repeat check:** only on content days, a note when an outfit was posted recently, with a fresh swap.
10. **Style DNA:** her style mix from what she wears most; wishes outside her style get a note.
12. **Packing from outfits:** the packing list follows from the planned travel outfits ("8 pieces make 9 outfits").

## Eating out from a purchase (Nov 2026)
- **New choice "Eten buiten de deur"** under "What you bought" on a purchase (next to Pantry, Closet, Beauty, Supplements): for lunch, coffee, takeaway and eating out.
- **It asks at every moment:** a notification right after an Apple Pay payment at a food place, on the sort card on Today, and from the purchase itself when she taps the choice.
- **Filling in, all three:** the app remembers what she usually takes at that place and suggests it (one tap to confirm); she can always pick from earlier dishes or type something new; and the nightly round (or the watch round) looks up the menu of the place so she can pick a dish with calories. Everything stays editable afterwards.
- The meal goes into her food log with meal type (Breakfast, Lunch, Dinner, Snack as a slide toggle), the amount paid and the place. Only what she confirms counts.

## Settings: backup, sync and updates together (Dec 2026)
- **Backup, sync and the app update always sit together** in one panel "Backup, sync and updates" (standing choice, she asked twice): download backup, import, Sync now with devices, the version number and Check for an update. The Account panel only holds sign-in, the previews and sign out.

## Clean-up round: helpers fill in the whole app (Dec 2026)
- Helpers go through every part with links or known products (recipes, beauty, supplements, kitchen gear, home, wishes, workout videos, exercises, pantry) and fill in what they can find, calculate or estimate: time, servings, ingredients, steps, calories and macros per serving (calculated from the ingredients, marked as estimated), cuisine, brand, photo and so on.
- **Empty fields are filled in right away.** A field that already has a value is never overwritten: a different value becomes a **suggestion** she accepts with one tap or declines ("Keep mine"). The same goes for photos: an official packshot next to her own photo is a suggestion, never a silent swap.
- Suggestions are stored on the record as `sugg: [{k, v, was, why, src, at}]`; estimated fields are listed in `est`.
- **Where she checks them: both** a card on Today ("X suggestions to check") and a tab "Suggestions" on each To do page (next to List, Table, One by one), with "Use all".
- **Pantry:** a brand is optional. Helpers only fill it when it shows on her own photo; herbs, fruit, vegetables and other plain ingredients need no brand, and To do no longer asks for one there.

## Purchases, drinks and outfits from a video (3 Dec 2026)
- **Products on a purchase are optional.** No "purchases to sort" card; the closet never suggests bank purchases for a piece. Cards only ask about purchases from 4 Dec 2026 on (food on the go, purchases without a category, home inventory).
- **Today:** tapping the Now/Next card opens the task itself. The vision board picture fills the whole card. Drinks show two rings side by side: water and all drinks.
- **Outfits from a video:** Claude reads her screen recording, matches the pieces to her own closet and sends the outfits as drafts. She checks them **one by one** (Keep, Edit, Remove) from a card on top of Outfits; drafts count nowhere until kept.
- **Outfits need no name.** She finds outfits by piece, never by name: a card without a name shows its pieces.

## Language per part (Dec 2026)
- She chose per part: **English** for the menu and tabs, buttons and messages, clothing category and type, clothing names, season, Kitchen meals/categories/labels, Finance terms and categories, and push notifications.
- **Dutch** only for clothing **materials** (Katoen, Wol, Bont, ...) and **care** (wash instructions, e.g. "Wassen op 30°, niet in de droger").
- Stored values stay as they are (English keys); the app shows the Dutch label for materials and care. Her own names (pantry items in Dutch, recipes in their source language) stay as she wrote them.
- **Routines are calm (3 Dec 2026):** Today has one Morning routine and one Evening routine; skincare, cuticle oil and morning and evening supplements are steps in it, not loose tasks (lunch supplements keep their own line). The Calendar groups planned routines per part of the day (morning before 12:00, evening from 17:00) into one item; a routine alone keeps its own name.
- **Afternoon routine (3 Dec 2026):** habits, chores, plant watering and lunch supplements are steps of one Afternoon routine (14:30). Habits with morning or evening words in their name go into that routine instead. A moved or skipped item keeps its own line. The Calendar does the same: routines without a morning or evening time, chores and plant watering are one "Afternoon routine" item per day.

## Checks, shopping and visual fields (4 Dec 2026)
- **Check cards (every stock check):** besides Enough, Almost out and Out: a best-before date, ⚡ Use first (shows in Use first), ❄️ To freezer, ⭐ Always in stock (back on the list when out) and 🗑️ Toss. Beauty, supplements and nails get Toss only.
- **End of every check (pantry, freezer, household, beauty, supplements, nails, things, closet):** "Anything new in here?" Pick the place or kind, type the new things ("2 chickpeas, oat milk") and they are added at once. Pantry, freezer and household end with "Ready to shop? Open my list".
- **Back from shopping:** starts from a button "I did my groceries" under the grocery list, a card on Today on the shop day and the day after, and a card when the bank shows a supermarket or drugstore payment. Step 1: everything on the list is ticked, untick what you did not get (it stays on the list), set how many, type extras. Step 2: put it away: the place per product (fridge, cupboard, fruit bowl, freezer) and a best-before date the app suggests for fresh food (you change it), then link the bank purchase. Drugstores work too: household things on the list and beauty and supplements marked almost out.
- **Dates everywhere:** a big date tile (day, month, "in 4 days"); tapping it opens quick buttons (Today, Tomorrow, In 3 days, In a week) and a month calendar inside the form.
- **Amounts:** a big € amount with the number keypad and quick buttons (€5, €10, €20, €50). **Counts:** − and + instead of typing. **Times:** Morning, Afternoon, Evening first, an exact time only if you want. **Colours:** pick from colour dots instead of typing.
- **Icons instead of emoji (4 Dec 2026):** buttons, chips, tabs and headings use line icons (like the tab bar) instead of emoji, because the tinted emoji font often does not load on her iPhone. Food, drinks and products keep their emoji as content.

## Whole-app redesign, her choices (4 Dec 2026, walkthrough with pictures)
Mix of concepts 3 (one card at a time), 4 (life dashboard) and 5 (week board); concept 1 too plain, 2 (rooms) not her style. Keep the app as visual as now: photos everywhere, big photo cards for chosen things. Not built yet: build all at once after the walkthrough.
- **Bottom bar:** Board, Plan, +, Inbox, Sections. Search and Me (avatar) top right. She can change which buttons sit in the bar inside the app.
- **Board (start screen), top to bottom:** greeting + day ring + search + Me; Day/Week/Month slide toggle; week strip; chips (weather, safe today, cycle day); Pinterest vision widget; big Now card (routine with steps, Start / 10 min / Skip); Up next / Later today / Checks; quick buttons Wishes, Spending, Add link, Outfit; outfit widget; meals + safe to spend; minis Drinks, cycle, next appointment, checks. No separate affirmation chip. Drinks mini shows the total and is called Drinks; tapping it shows two rings: water and other drinks. Wishes button opens a choice: clothes (closet) or other wishes.
- **Closet:** three numbers (pieces, worn this month, waiting 90 days) and Pieces / Outfits / Wishes / Trips. Pieces: search + Filters button; sort, view (grid, shelves, rail) and filter by fold away; category chips stay; an active filter shows as a chip.
- **Outfits:** This week on top (a card per day with why: weather, agenda, long unworn, her own outfits; Wear and a refresh per day; New ideas and Shuffle), then all outfits searchable by piece.
- **Wishes:** clothing wishes in Closet › Wishes; other wishes (tech, home) apart under Sections › Wishes, linked from the top of the clothing list.
- **Money:** big safe-to-spend card (Spend, Can I afford it?), then bills coming up, pots, worth a look, last spending. **Repeats:** "Same day each month" or "It varies"; when it varies the app learns from earlier payments and shows the next window (e.g. 4 to 6 Dec) with how sure, a bar per day of the month and the last payments; amount shown as usual with its range.
- **Kitchen:** week strip with a small photo per day, a big photo card for tonight (Cook, Swap, Recipe), today's meals with photos, use first with photo, Drinks + most cooked tiles.
- **Care:** cycle card; the three routines big and on top with their steps (the current one outlined, done steps struck through); parts as photo cards with her own products (Skin, Hair, Makeup, Body, Perfume, Supplements); "Also today" short with "N more today".
- **Sections:** a photo card per part showing what is going on (Closet, Kitchen, Care, Money, Home, Social, Wishes, Trips, Mind, Admin); More: Stats, Settings, Edit board.
- **Home:** three numbers, chore of now (Done/Later/Skip), rooms with how-fresh rings, "I have 5/15/30 min", this week's chores, rooms with photos and the moving list.
- **Social:** three numbers, next post as a big photo card, pipeline (Idea, Script, Film, Posted) above content this week, ideas, last posts grid.
- **Plan:** opens on the week board with morning/afternoon/evening lanes and filters; Month (calendar, coming up, Sunday planning) through Day/Week/Month.
- **Inbox:** the first item as a big card (Remove, Edit, Keep); groups with ✓ and ✕ per row and an all-button per group (Keep all, Use all, All fine); Select to tick several and Accept / Later / Skip at once.
- **Me:** look back (stats, your year), your app (edit board, sections, look, notifications), account (settings, sources). **+:** type or paste anything, tiles Spending, Wish, Closet piece, Link, Screenshot, Meal, Drink, Task, Appointment.
- **Mind:** three numbers (mood this week, check-ins, stretch streak); Today / Journal / Habits / Growth slide toggle. Today: evening check-in as a big card with five mood faces; habits as cards with a dot per day; a journal prompt; vision board (her Pinterest pins); her pillars as chips.
- **Admin:** calm, no numbers on top. Today / Documents / Gifts / Ideas slide toggle. A big "Needs you" card for the first item (e.g. a subscription that ended: Still running / I stopped it); below it "Also to check" rows with ✓ and ✕ and Select; then the Trips photo card; ideas to try as coloured cards; Coming up (the Dutch admin year). No grid of photo cards.
- **Trips:** Next / Stays / Been slide toggle. A big photo on top: without a trip "Where to next?" with Plan a trip; with a trip the countdown with Open, three numbers (outfits ready, budget, to do), a to-do list with ✓ and ✕ and Select, and outfits for the trip from Closet. Saved stays as photo cards with stars and "again"; places she has been as chips.
- **Money Today, fine-tune (4 Dec 2026):** Today is THE landing page, no Now/Details toggle. Parts of the old overview that already lived elsewhere are gone from it; the rest moved to its logical page: biggest spending and the last 7 days to Spending (budgets per category stay in Your envelopes), pots, all subscriptions and recently paid to Repeats, small wins, saved on sales and wishlists to Goals, quick adds under Last spending ("Log again"), how safe to spend is counted in a sheet behind "How it's counted ›". "Worth a look" is one short row per item with ✓ and ✕ (Undo in the toast). "Your pots" shows the 4 that need her most (short for bills before payday, a bill soon, below goal), then "All ›" to the pots on Repeats.
- **Navigation (4 Dec 2026, picture q-nav2 option A; replaces the page slider with More):** her earlier menu is back with all its layers, in a calm style. Phone and iPad portrait: the GROUPS of a part as an icon slide toggle (line icon above a short label, white slider on the soft track, dark in dark mode, at most five groups), the PAGES of the open group as an underlined text row below (the active page underlined in the accent; the row may scroll sideways), a third underlined row where a group has sub-groups (Life › Body › Care). At most five pages per group. To do stays a red count and Settings a gear on the right of the group row. iPad landscape and laptop keep the side bar tree. Closet keeps its own top toggle; on Mind and Admin the header rows replace their own page toggle (no double row). Groups: Kitchen: Today · Recipes (Recipes, Meal plan) · Log (Food, Drinks, Cooked) · Stock (Pantry, Groceries, Deals, Gear, Shops). Finance: Today · Spending (All, Repeats, Insurance, Impulses) · Goals (Goals, Debt, Forecast) · Wallet. Home: Today · Cleaning (Schedule, Log) · Moving (Moving list, Moodboard) · Plants · Repairs (Repairs, Valuables). Social: Today · Make (Ideas, Planning, Posts, Feed) · Work (Tasks, Projects, Deals, Gifted) · Grow (Goals, Income, LTK shop) · Library (Inspiration, Tips, Toolkit, Brand, Media kit). Life: Today · Mind (Today, Journal: Check-in, Writing, Mindfulness · Habits · Growth: Goals, Self discovery, Learning, What I learned · Vision: My year, Vision board) · Body (Care, Routines, Train, Learn; Care: Overview, Face & body, Hair, Health, Products, their pages as an underlined row on the page) · Wishlist · Admin (Today, Documents, Gifts, Ideas: Ideas, Saved links · Trips). The "More in Mind" chips are gone: the rows hold those pages.

## Duplicates removed (4 Dec 2026)
- **1 Home › Today:** NOW, I have…, This week and Rooms · how fresh stay; "Chores due", "Room by room" and "Still to buy · Open moving list" are gone. The one moving-list entry is "Your rooms" (Moving list ›).
- **6 Drinks:** the Drinks tab is the home. Food log drops "What you drank" and gets a "Drinks ›" button; Kitchen Today's balance ring and the Board mini show drinks in litres (L).
- **18 Subscriptions:** subscription checks (ended or ending subscriptions, trials, renewals, price rises) live only in Money › Repeats; Admin shows none.
- **19 Wishlist money:** the wish overview is the home. Money › Goals shows one line "€X on wishlists ›"; Wishlist stats keeps its own chart (per period, not the same as the overview).
- **20 Pots:** Money › Repeats is the home (pots per account and "Pots for the big ones"). Spending shows one line "€X a month for N yearly costs · Pots ›", Year one line "N pots for the big ones · In Repeats ›"; Money Today keeps its pot tiles.
- **21 Trips:** Admin › Trips is the home with the one "Plan a trip" button. Closet has no Trips tab; outfits and packing open inside a trip (All trips goes back to Admin › Trips). Admin Today links to Trips once (the trip card).
- **24 Social Today:** keeps "Story ideas for today" and the 3-line "Ideas ›" teaser; the ideas from your life live in Ideas › From your life.
- **30 Settings:** the Drinks settings (goal, sizes, reminder) sit in Kitchen settings and the Smoke-free settings (price, per day, stop date) in Life settings; both pages keep a ⚙️ Settings button.
- **4 Mood:** the one mood check-in is Mind › Check-in; Mind › Today keeps its 1-tap faces (they save into that same check-in). Body's own "How do you feel?" is gone with the Body overview; Train's stretch button is "Done: how is your back?" (it is the back and neck check, not mood).
- **5 Vitamins and smoking:** the panel lives on Smoke-free only; Supplements shows one row "Smoking and vitamins ›".
- **7 Admin:** the Expiry radar on Documents shows documents and insurance only, no ended subscriptions. The Admin year lives on Documents; Admin › Today "Coming up" shows the first 2 with "All ›" to Documents.
- **8 Routines:** the home is Body › Routines. Mind › Habits shows habits only (no Routines/Habits toggle) with one "Routines ›" row; Today's morning and evening routine open Routines.
- **10 Body:** one overview: Body › Care › Overview, with a row of tiles (Sleep, Steps, Training, Smoke-free) that open their own page; the old hidden Body overview opens Care's. Steps live in Train.
- **17 Your links:** no "Your links" panels at the bottom of Check-in, Cycle, Sleep, Hair, Nails, Training and Skin resources: one row next to "Where this advice comes from" ("Your links · N ›" opens Saved links › Resources filtered on that tab, "+ Your own link" when there are none).
- **22 Mind:** one tab row: the shell's group and page rows (or the side tree on wide screens); Mind and Admin pages have no own Today/Journal/Habits/Growth toggle anymore. Mind keeps its three numbers.
- **23 Park a worry and Today's question:** only on Mind › Writing; Check-in has neither.
- **25 Ideas:** hair ideas live in Hair › Ideas (new tab), nail ideas in Nails › Inspiration; Admin › Ideas and Admin › Today show the other ideas, with "Hair ideas · N ›" and "Nail ideas · N ›" chips.
- **27 Body stats:** headline tiles only for sleep and steps (Sleep opens the Sleep page, Steps opens Train stats); the sleep and steps charts and the back and neck panel are gone from Body stats (sleep on Sleep, steps and back in Train stats).
- **28 Cycle:** "Next period" only in the header tile; "Coming up" shows fertile days and now.
- **29 Insurance:** "switch before 1 January" only in Admin (Needs you and the Admin year); the Insurance page and the Money switch check no longer repeat it. The insurance list stays.
- 2 Wishes: All wishes is the home; its toggle "Other wishes" shows the full other-wishes list (search, sort, chips, price drops). The Other wishes tab is gone and old links (#wish/other) land on that toggle. The Wishlist overview drops its per-list grids for one "All N wishes ›" link. In All wishes the Clothing chip opens Closet › Wishes instead of listing them again.
- 3 "N wishes older than 30 days · Go through" shows only on the Wishlist overview (not on Board, Closet wishes or Other wishes).
- 9 Life Today: no "Your week" (a "Calendar ›" link instead), no + Journal/Sleep/Workout/Wish buttons, no row of stats links: one "Stats and reports" card at the bottom. On a phone the Mind, Body, Admin and Wishlist cards stack (the swiped Body card ran off the screen).
- 11 Backup lives only in Settings › Backup (closet and list backups, the zip with photos, imports and photo storage). Me › Backup opens it. Closet stats and section settings have no backup panel.
- 12 Section settings keep only what is special to that section, plus one "General settings ›" row. That opens Settings › Sections with the section picked: Overview, Forms, Tabs and Choice lists per section. Undo is in Settings › Backup.
- 13 Me is the home for Stats, Settings, Edit board and Edit bar; Sections has only its Edit button. "Edit your board" and "Arrange" are one row: the board sheet has a "Drag on the board" button.
- 14 Reports is the home for week and month reports. Plan my week step 1 shows the short summary and "Read the report ›". Reports › Months links to Money, month by month.
- 15 The Inbox sits only in the bottom bar: not in the Wishlist tabs, no Inbox block on the Wishlist overview.
- 16 Adding a link happens in the Inbox (and the + sheet). Saved links is the archive (tabs Kept and Resources). The Board drops "Add link".
- 26 Board: no "Checks · N groups" tile (the Checks tab under Now is its home) and no "Outfit" quick button above the Outfit block.
- **Closet cards (picture D, 4 Dec 2026):** each piece shows only how often it was worn, in the accent colour top left and level with the heart, plus a thin bar along the bottom that fills up to 30 wears. Cost per wear moved off the card; it stays in the piece itself.
- **Settings › Account, sync & backup (4 Dec 2026):** Account (log in, sign out) moved into this tab. Sync and app update are ONE button "Sync and update": it syncs this device, then loads the newest version and reloads. The version shows next to it.
- **Money › Worth a look rows (4 Dec 2026):** the whole row is tappable and opens what it is about (the pot, the bill, the payment, the repeat, or the subscription review); ✓ and ✕ still answer it.
- **Sections tiles (4 Dec 2026):** Closet, Care, Money, Social, Wishes, Mind and Admin are warm tinted tiles, each its own muted colour (caramel, rosewood, sage, ochre, mauve, lavender, steel blue), with a round icon, the part name small and a friendly line instead of numbers ("What will you wear?", "€31.88 to enjoy", "How was today?"). Closet, Care and Wishes show her own photos in a round white frame top right, taking turns with a soft fade (about every 5 seconds per tile, one tile after the other, a different start each visit; still with reduced motion); tiles without a photo are a softer, lighter tint with a faint big icon. Kitchen, Home and Trips keep their big photo, which also takes turns with her other photos of that part (recipes, home photos, trips and stays) with a soft fade.
- **Closet form (4 Dec 2026, walkthrough):** order is photo, Name, then the text fields (Type, Brand, Model, Size, Article number, Price, Original price, dates, Worn before, Material details, Why, Material %, Shop, Shop link, Proof of purchase, Notes) as they are, then CHOICES: every choice field is one tile in a grid of three per row (Category, Colours, Fit, Material, Texture, Print, How you got it, Where bought, Condition, Occasion, Season, Tags, Status, Where is it, Care). A tile shows a coloured line icon, the field name small and the choice ("Autumn +1", or "Add" when empty). A tap opens its options right below that row: short lists as icon tiles, long lists as chips (with Add your own), colours with their dots; one pick closes a single choice, multi choices close with Done. Care is ONE tile that opens wash, dry, iron, bleach and clean as chip rows. Counts such as times worn stay plain fields.

## Forms everywhere (4 Dec 2026, walkthrough)
- **Every form in the app works like the Closet form:** text fields first (as they are), then CHOICES as a grid of three per row. Each choice field (single or multi) is one tile: a coloured line icon, the field name small, the choice ("Autumn +1", "Add" when empty). A tap opens the options right below that row: short lists as icon tiles, long lists as chips with Add your own; one pick closes a single choice, multi choices close with Done.
- **Yes/no questions** (In stock, Running low, On grocery list, ...) are tap tiles in the same grid, each with its own line icon (icons on every tap tile); on = accent border, tint and a check. "Add your own" makes her own yes/no tile for that kind of item (for example Homemade), also with an icon.
- **Numbers (counts) everywhere:** minus, the number, plus, and a +5 button. Money and dates stay as they are.
- **Kitchen:**
  - Pantry: Variety (what you buy: krieltjes, kruimig, ...) and a new Ways to make (gekookt, gebakken, geroosterd, puree, schijfjes, partjes, frites, wedges, rösti, gratin, stamppot, airfryer, ovenschotel, salade, ...) are both multi choice with Add your own; lists per type.
  - New multi fields: Pairs well with, Taste (zoet, hartig, pittig, zuur, umami, bitter, fris), In season (months).
  - Made at home: recipes get Makes (for example 1 brood) and Keeps for; after "I made this" she picks how many and where (Broodtrommel, Vriezer, ...) and they land in the pantry as homemade with a best-before date.
  - Swap with: per pantry item what can replace it; the app suggests it when the item is out.
  - Recipe labels: Freezer friendly, Prep ahead, One pot, Batch cooking, Lunchbox (filterable).
  - Cost per portion on recipes, from pantry prices.
- **New fields per part (4 Dec 2026), all as tiles in the grid:**
  - Care products: Key ingredients (multi: niacinamide, retinol, vitamine C, AHA, BHA, ceramides, hyaluronzuur, peptides, SPF, ...; the app warns when two clash in one routine), Finish (matte, dewy, satin, natural), Free from (parfumvrij, alcoholvrij, vegan, cruelty-free).
  - Social posts: Content type (GRWM, OOTD, recipe, haul, vlog, tutorial, ...), Goal (inspire, educate, entertain, sell), Outfit from Closet (link the pieces she wears), Mood (cosy, clean girl, bold, soft, funny).
  - Train workouts: Where (thuis, gym, buiten, studio), Warm-up and cool-down (warm-up, stretch, foam roll as tap tiles), Cycle fit (rustig, kracht, cardio, mobiliteit; the app suggests what fits her phase).
  - Wishes: Priority (need, want, dream), Wait for (sale, verjaardag, Sinterklaas, Kerst, Black Friday), Price alert (a nudge when the price drops below her amount), Variant (size and colour).
  - Mind check-in: What helped, Social battery (leeg, laag, oké, vol), Self-care done (tap tiles), Weather felt.
  - Admin documents: Remind me (1 week, 1 month, 3 months before it expires), Digital copy (photo, PDF, in the cloud), Contact (who to call).
  - Money and Home: no new fields.
- **Form look, final (4 Dec 2026, picture forms/full):** every form (also Closet and the ones done before): the photo big on top (as in Closet); text fields as cards with their own line icon and the label small above the value (two short ones side by side); every date as a calendar card (month on a red band, day number, weekday and date in words, quick chips Today / +1 week where useful); numbers with minus, plus and +5; CHOICES and YES / NO as icon tiles. After a choice the tile shows the icon of the chosen option (Autumn = leaf, Donated = gift, Shoes = shoe, Gym = dumbbell, Dream = sparkle); long lists without their own icons keep the field icon. Scores as a tile in the grid, never stars, per part as chosen before: score ring (beauty, nails, closet, wishes), plates (recipes, meals), level bars (workouts, sleep), number pills red to green (check-ins, home). Wish: Priority Need (target) / Want (heart) / Dream (sparkle); Wait for Sale (tag) / Verjaardag (cake) / Sinterklaas (gift) / Kerst (tree) / Black Friday (bolt) / Just wait (clock).
- **Settings as tiles (4 Dec 2026):** every settings page (global and per part) shows its blocks as tiles, two per row, each with its own coloured line icon, a name and one short line; a tap opens that block. In every part's settings the first tiles (accent border) are Navigation, Names & icons and Forms, so she can change these from anywhere (they also stay in global Settings).
- **Navigation editor (picture set/n A):** one list to drag: a live preview of the group row on top; groups with their pages indented below; drag by the grip, tap the name to rename, tap the icon to pick another, the eye hides or shows. Works for every part (Life, Kitchen, Finance, Home, Social, Closet) and saves to the same menu settings the app already uses.

## Meal chooser (5 Dec 2026, walkthrough, pictures mk/meal/flow1-3)
- **Plan per meal, per day and per week.** Find a meal plans one meal (pick the day and slot afterwards); Plan the week fills the empty slots of a week (all meal types she uses, dinners first) by swiping per empty slot; a day view lets her fill breakfast, lunch and dinner of one day in a row. Everything is a suggestion until she accepts it.
- **Steps (B, step by step, every step skippable, the app remembers her usual answers):** meal type (breakfast, lunch, dinner, snack; preset by the time of day), what do you feel like (Comfort, Light & fresh, Spicy, Quick, Soup & stew, Something sweet, as icon tiles), time (15 min, 30 min, 45 min, 1 hour, Batch), hunger (Snack, Light, Normal, Starving), from (My pantry first, On sale, Use it up soon, Anything), who eats (Just me, Me + 1, Guests, Lunch tomorrow too), cuisine, goal (More protein, More veg, Lighter, Cycle phase, No goal), budget (only pantry, under €5, under €10, Treat), effort (One pot, Few dishes, Airfryer, No cooking, I like to cook).
- **Results: swipe one card at a time** (big photo of her recipe, time, portions, tags: "You have 7 of 9" green, "on sale at AH €3,99" gold, "Missing: room" red, her taste line). ✕ asks "Why not?" (Not now, Had it recently, Too much work, Don't like it; Skip); Don't like it hides the recipe for good. ♥ saves for later. ✓ picks.
- **Ranking uses** her pantry (amounts per variety), use-it-up dates, deals of all shops in her app, her reviews and taste, the chosen steps, and variety across the week.
- **Not quite enough** (recipe needs 500 g, she has 300 g): ask each time with chips: make fewer portions, fill up with another variety she has, buy the rest.
- **After ✓:** When (Tonight, Tomorrow lunch, a day, Pick a day) as a suggestion in the planner, missing items to the grocery list (at the shop with the deal), hold the amounts from the pantry, Plan it / Cook now (cook mode).
- **Build a plate:** its own button next to Find a meal: protein, carb and veg from the pantry, plus a flavour (garlic + rozemarijn, honey mustard, piri piri, ...) and the method.
  - **The plate picture (6 Dec 2026):** a dish (pasta, rice, wrap) gets three spots of the same size: the dish, the protein and the veg (penne with chicken and broccoli shows all three). Saved plates show the same picture small on the week strip, Tonight, the Board and meal cards.
- **Leftover parts (6 Dec 2026):** after eating, under Leftovers, she can keep only some parts (only the rice, only the veg): "Only some parts" next to Lunch tomorrow and Freezer, and "Some parts" on the meal itself and in Any leftovers. She ticks the parts, picks A bit or 1, 2, 3+ portions, and Fridge or Freezer (slide toggles). Each part becomes a pantry item ("· leftover") with a use-by (cooked rice 1 day, the rest 2 days). In Build a plate leftovers sit first with a LEFTOVER label but are not picked for her. They show in Use first, and on their last day a notification at 16:30 (Leftovers, in the food group). Eating a plate with a part takes it out of the pantry.
- **Build a plate is free (6 Dec 2026):** Flavour starts with No preference (tap the chosen flavour again to turn it off), + Own to type her own flavour or sauce, Extra with + Add for anything at home (feta, pine nuts), and Not now under Use this plate.
- **Kitchen tips (6 Dec 2026):** a sub tab Tips under Recipes (Recipes · Meal plan · Tips), not a top tab.
- **Groceries that learn (6 Dec 2026):** an item without a category (a deal, a quick add) gets the category her own items of the same kind have (her flour sits under Bakken, so Beray tarwebloem goes there too; Black rice goes with her rice). What she changes by hand (category or kind) is remembered for that name. List items get the learned category saved. Flour and self-raising flour are one kind: Bloem & meel under Bakken.
- **Realistic amounts (6 Dec 2026):** the grocery list and Back from shopping count in packs (1×, 2×), never 100 g. Each item shows a pack you can really buy (a net of 4 red onions (she taps − in the pantry when 2 are left), 500 g mince, 1 bosje parsley); her own pack from last time comes first. Tap the pack for other sizes or type her own; what she bought is remembered as its pack. Back from shopping has Select all / Select none. A deal for something she already has is one line: her item with the deal note and a Deal label (her choice 1).
- **Ask what she means (6 Dec 2026):** a short word on the list ("rijst") that matches several of her own items opens "Which rijst?" with her items of that kind (not rice paper or vinegar) and Something new; the answer is remembered, so next time "rijst" goes straight to that item.
- **Favourite brands (6 Dec 2026):** a product can have favourite brands or kinds (Appel: Pink Lady), set in its form or with the star on a deal. In Your products on sale a favourite on sale comes first with a star, the other deals for that product right below it, so she never misses a good deal. No notification (her choice).
- **Put away links the whole receipt (6 Dec 2026):** Back from shopping (from a payment in the Inbox) also shows what she already ticked off in the store since that day, ticked and marked "Ticked off in the store", so all of it links to the payment in one go (ticking sets the bought date; what the phone remembers as just bought counts too). Their stock is not added twice and they skip the put-away step.
- **Grocery rows (6 Dec 2026):** the tick on the left, the name with its pack, and the buttons (− 1× +, Freeze for everything fresh: meat, fish, fruit, veg, bread, herbs, ×) start on the same left line as the name. On wide screens the buttons sit on the right of the same line.
- **Receipts (6 Dec 2026):** a photo of a till receipt in the Inbox (Put it in › Receipt, or the hourly round recognises it). Read now reads it on the phone (text recognition, no AI); otherwise the hourly round reads it within the hour. The sheet links it to the payment with the same shop, date and amount (an exact match is picked; otherwise she picks one or Not now). Every line is matched: Ticked off (already in stock, only linked), On your list (put away), In your pantry or New (both unticked: asked first, her choice), Deposit (grey). Each line has a dropdown of her own items or + New. Link & put away: links all to the payment with prices, puts away, remembers receipt names (next time FM 100% SM.MANGO is her smoothie) and prices per shop.
- **Outfit builder picker (6 Dec 2026):** the same filters as Pieces: search, categories with counts, and Filter by (Colour with dots, Type, Brand, Fit, Season, Occasion, Print and the rest), active filters as chips with ×. The filter bar stays on top while the pieces scroll; categories and values scroll sideways in one row. Every photo stays inside its 4:5 tile. In a short window (iPad, 9 Dec 2026) the rows keep their tile height, the board stays in view while the pieces scroll, and the bar under the board never slides over Shuffle.
- **Tiles everywhere (8 Dec 2026):** every choice in forms and sheets is a tile with a coloured icon bubble and its label (like the closet), also 2 to 4 options (AM / PM / Both, Breakfast / Lunch / Dinner / Snack), long option lists (9 to 60), her own records (category, paid from; up to 24 as tiles, more: the 12 she uses most plus a dropdown), the payment card categories, What you bought, Your usual here, On your shopping list (with the product photo) and the product status (Not open yet / 80% left, Running low). View switches and filters above lists stay slide toggles.
- **Drinks out (8 Dec 2026):** a payment at a café, bar or lounge shows as Food & drinks on the go. The sheet starts with Ate / Drank / Both tiles; Drank shows drink tiles (Coffee, Iced coffee, Tea, Matcha, Cocktail, Wine, Beer, Soft drink, Mocktail, Juice, Smoothie, Water, Sparkling water, more than one allowed). Each drink goes into her drinks (counts for caffeine, alcohol and water) linked to the payment; saving again replaces them, never doubles.
- **Food on the go buttons (9 Dec 2026):** no two buttons with the same text. Without a usual order the card shows Skip and What did I have?; with a usual one Skip, Other and the usual order.
- **Routine steps that mean the same (9 Dec 2026):** her own step Skincare or Take vitamins holds the automatic skincare or supplements step (she chose A, merge). It keeps its place in her order, shows the count (Skincare (7)), and ticking it ticks the products too. No second chip.
- **Cook mode (9 Dec 2026):** her mix of B and C. Phone: a small dish photo next to the recipe name in the top bar, so the step text gets the room; one progress segment per step (Step 1 of 7 lights the first of seven); the step in big text, then timer buttons, then For this step with a tick box per ingredient and the amount on the right; a small back button and a wide Next step. Wide screens (820 px and up): the step and the list on the left, the dish photo large on the right. For this step only lists what the step names (the specific words count, not powder or paste) and one line per ingredient. Under a short step a dashed preview of the next step fills the room (her choice A, 9 Dec 2026); tapping it goes to that step. On wide screens the photo grows to the full height of the step column.
- **Pantry per variety:** one item (Aardappelen) holds amounts per variety (Krieltjes 300 g, Kruimig 500 g, Zoete aardappel 1 kg) with minus, plus and +100 g; the total shows on top; "Fits N of your recipes".
- **Entry points (no doubles):** Kitchen Today hero card (What do you feel like? · Find a meal · Build a plate · this week strip with Plan the week); a Find a meal button only on an empty meal on the Board and in the week planning; one Find a meal in the + menu; Plan the week also as a step in Plan my week.
- **Batch card:** "Other recipes" opens the swipe cards with batch recipes only (it did nothing before).
- **Deals:** from every shop in her app, fetched once a week when the new deal week starts, with a cheap check first.
- **My day (5 Dec 2026):** the Board is called My day in the bottom bar, side bar and Me; its icon follows the time of day: sunrise 5 to 11, sun 11 to 17, sunset 17 to 21, moon at night (swaps within a minute while open).
- **Back arrow (5 Dec 2026, picture mk/back A; she dropped the breadcrumb, it made the header too full):** every page below a top level shows a round back arrow left of its title. It goes to where she came from in the app this session, else one level up in the menu tree (the group or sub-group's first page), else the part's Today. Top-level pages (My day, Sections, Me, Closet, Inbox, Plan, a part's Today) show none. No breadcrumb.
- **Closet types row and multi-select (5 Dec 2026, picture mk/sel):** under the category chips a quiet underlined row of types for the chosen category with counts (Bottoms: Trousers, Jeans, Skirts, Shorts, Sweatpants…; types grouped from sub, e.g. all *jeans into Jeans, *skirt and Skort into Skirts); All first. Long-press a piece (or Select under Filters) starts selecting: round checks on the photos, a top line Cancel · N selected · All, and a dark bar at the bottom with Material, Season, Care, Tags, More (occasion, fit, status, where, colour, brand…). A choice opens a small sheet with chips, "Add to what they have" or "Replace", and Apply sets it on every selected piece (with Undo).

## Drop screenshots (5 December 2026)
- Drop or pick screenshots of anything (clothes, recipes, products, orders, appointments, loyalty cards). Entry points: the Screenshots tile in the + menu and the Drop screenshots tile in the Inbox (laptop and iPad: drag them onto the Inbox page).
- Each screenshot uploads first and lands in the Inbox as a card. The phone reads it for free (barcode and text) and guesses the place; what it cannot place, the hourly run reads within the hour.
- Nothing is saved anywhere until she taps ✓ on the card. ✕ removes it, Edit puts it somewhere else, Keep all accepts a group.
- Products still get the official packshot from the hourly run; the screenshot itself never becomes the product photo.

## Notes are hers (5 December 2026)
- The Notes field on every item in the app is only for her own text. Text an import or the app wrote (Indyx and video imports, bank lines, balance checks, "Where: Gym", summaries from the inbox) moves once to a hidden importNote, and the tag "From video" goes.
- Recipe summaries move to Summary, exercise how-tos to How to do it. On other records the moved text shows as a quiet "About" line, never in Notes. Closet pieces and money records show nothing.
- From now on the app never writes its own text in Notes.

## Settings arrange (5 December 2026)
- Settings has an Arrange button next to the search field. In Arrange she drags the six groups into her own order and drags tiles into another group. Saved in prefs.setArr.

## Screenshots in Closet (5 December 2026)
- The third tile at the top of Closet holds two buttons: Outfit and Screenshots (her choice 3).
- A screenshot or link of a piece she already owns shows in the Inbox as "Already in your closet" with the matched piece. Add photo asks the label (Back, Detail, Side, Front, On me, Label) and adds it to that piece. Other piece lets her pick the right one. Matched on the shop link or the name.

## Connections and feeds (5 December 2026)
- Settings › Account, sync & backup › Connections shows Instagram, TikTok and Pinterest: handle, last sync or the error, Refresh, Reconnect and a link to the feed.
- Social › Feed has a slide toggle Instagram, TikTok, Pinterest with Refresh next to it. Pinterest shows her boards as a grid with their covers. A quiet banner says when a network has not synced for 3 days or is blocked.

## Product photos and purchases (5 December 2026)
- Product photos (pantry, beauty, gear, home, wishes and other product lists) show without their white background: the packshot white falls away into a light tile colour (mix-blend-mode multiply), so the product stays whole. The tile stays light in dark mode. Her choice 2 (not the closet cut-out, which ate white and shiny parts).
- "What you bought" on a purchase is optional, never shown as missing.

## Books from Albo (5 December 2026)
- Her Albo collection Books (279 books, podcasts left out) goes to Mind › Growth › Learning › Books as To read, with cover, author, genre, pages and About. Books without an author get needsFill so the nightly round looks the author up.

## Tutorials from Albo (5 December 2026)
- All her Albo tutorials are inspiration, not content ideas. Each goes to its own place with folders: Social › Tips (category, then a folder such as Editing › Geluid), Care › Ideas (Hair with folders such as Vlechten, Twists; make-up, skin, body), Nails › Tutorials, Closet › Style tips (Styling hacks, Outfits combineren, Naaien & zomen), Mind › Learning › Tech & handy (Mac, Shortcuts, AI, Procreate), Home › Tips and Kitchen › Tips. Recipes go to Recipes.
- Each tutorial is a card with what it is, level and time; the nightly round adds the steps when it finds the original video.
- A daily task checks Albo for new items and puts them in the same places.

## Out of stock and the shopping list (6 December 2026)
- Out, almost out and used up after cooking only put her basics (staple) on the shopping list by themselves. Anything else stays off the list; a toast offers + List. She uses things up on purpose to try new products.

## How visual (8 December 2026, pictures mk/visual q1 and q2)
- Everyone chooses how visual the app is, in the welcome steps (with the colours) and in **Settings › Look › How visual**. Three levels: **Very visual** (as her app: big photo cards, photo tiles, emoji, rings), **Calm** (small photos beside the text, line icons instead of emoji, bars instead of rings) and **Simple** (text in tidy lists, no photos or emoji, numbers instead of rings, more on one screen).
- One choice for the whole app, and each part (Closet, Kitchen, Body, Life, Finance, Home, Social) may differ ("As the app" or 1, 2, 3).
- She has the choice too. Without a saved choice the app stays very visual, so her app does not change until she picks something.

## Data traffic
- **Fetch only what changed (10 Dec 2026):** her Supabase egress went over the free 5 GB. The app keeps its copy of the lists in IndexedDB with the time of the newest change, and on opening only fetches records changed or deleted after that (`supabase/delta-sync.sql`). Once a week it loads everything again to stay exact. Switching back to the app within a minute fetches nothing (realtime keeps it current), and the tidy-ups after loading run once a day.
- **Photos stay in their box (10 Dec 2026):** on iPhone and iPad (Safari) tall photos grew past their tile. Tiles with a fixed shape now keep it and clip what is in them: closet cards, the outfit picker, outfit thumbnails in Closet and on Today, and the boards. A saved look that is taller or wider than its box shrinks to fit, centred, so nothing is cut off at the edge.
- **Tiles in dark mode (10 Dec 2026):** choice tiles use the surface colour, so labels stay readable in dark mode.

## Notifications open the form (11 Dec 2026)
Tapping a notification opens the form or list it is about, not just a page (her ask, chosen per notification):
- **Good morning** opens the morning routine to tick off. **Routines today** opens the routine of that moment.
- **The evening message is called How was your day?** It opens the evening routine; after All done, How was your day? (mood and energy) opens.
- **Check-ins during the day** at 11:00 and 16:00 open a check-in (mood, energy, stress), with Afternoon as a new moment.
- **A routine at its time** (Morning routine at 07:45) opens the list of steps with a Start step by step button on top (her mix).
- **Breakfast / Lunch / Snack time** opens the meal: the planned meal with Eaten on top, the recipe one tap away, something else from the stock below.
- **Time for a drink?** comes when nothing was logged for 3 hours, and opens a big + glass of water with drink tiles below.
- **Leftovers**: no notification. Leftovers come first in Build a plate.
- **Prep for tomorrow** opens the prep list to tick off.
- **How did you sleep?** opens the Last night form.
- **Reapply your SPF** and **Cuticle oil** open one big Done button.
- **Body care, Time to move, Quick reset** open that one task.
- **What did you buy?** opens the first purchase; after saving the next one follows.
- **Content today** and **Your 15 minutes** open that one step.
- **Payday** stays on Money today (she does not want a split form).
- Already right and unchanged: bills, weekly spend, shopping day, freezer, period, progress photos, skin diary, plan your week, reminders, move list.

## Meal planning and groceries (11 Dec 2026)
Her answers to 7 questions, so planning a meal and getting its groceries on the list is one flow:
1. **Plan it** shows the groceries in the same sheet: what you do not have is ticked, what is at home is unticked (struck through). The button says Plan + N on your list. (B)
2. **What you miss this week** shows in both places: a Shop this week button at the top of the Meal plan, and a For your meals block at the top of Groceries. (C)
3. **Day and meal are tiles**; you can pick several days at once, two weeks to choose from. (B)
4. **Portions**: − and + for the number of portions (the amounts on the list follow), plus Cook double, which puts the leftover as lunch the next day. (C)
5. **An empty day in the Meal plan** shows 3 smart suggestions (stock that has to go, deals, favourites) on top, then all recipes as photo cards with search and filters (Favourite, Deal, Use first). Picking one shows its groceries to tick. (both)
6. **Removing or swapping a planned meal** asks which of its groceries to take off the list (ticked by default). (B)
7. **The same ingredient for two recipes** is one line on the list with the total and a real pack, and which recipes it is for. (A)

## Smart grocery list (11 Dec 2026)
- Like a smart list in Apple Reminders: what she types lands in the right group by itself, also things that are not food. No AI, only rules and what she teaches (moving an item to another group is remembered).
- Non-food groups (her choice: yes to all four): **Huishouden** (Schoonmaakmiddel, Sponsjes & doekjes, Afwas, Was, Papier, Vuilniszakken, Folie & zakjes, Batterijen & lampen), **Verzorging** (Tandverzorging, Douche & zeep, Haar, Huid, Deo, Menstruatie, Scheren, Medicijnen & pleisters), **Huisdier** (Voer, Dierensnacks, Kattenbak) and **Overig**.
- Items already sitting in Other or without a kind move to the right group once.
- After buying (her choice): household items stay in the household stock under Home; care items join her care products (beauty, with the type Teeth, Body or Hair).
- **Grocery card on My day (11 Dec 2026, her choice C, always):** a card with the number of things, about what it costs and the deals, the products as photo tiles to tap into the basket, progress in the store, I'm in the store and + Add. It shows every day there is something on the list, right after Now on her shopping day.

## Payments, Spending, recipes, calm period, outfits (24 Dec 2026)
- **Payment for a service (C both):** the payment sheet offers her appointments of the last 14 days to link. With none fitting, one tap saves the payment as a done appointment (date, place and price from the payment).
- **Skip (C):** Skip on a payment removes it from the Inbox, To do and My day; it only counts as spend. A payment she leaves for 3 days disappears by itself.
- **Spending (B):** Coming up sits at the top. "Edit page" at the bottom lets her move blocks up or down and hide them, like Edit board on My day.
- **Recipes (C):** every recipe type (Appetizer, Baking, Dinner…) is its own section with one row of recipes; "56 ›" opens the rest. In season stays its own fold.
- **Calm period (B + C):** a toggle with an end date. During it: no week overview numbers or streaks (a short "rest well" line instead), no "x of y" or missed items, no asks to plan meals, and only medicine and appointment reminders.
- **Outfits on My day:** three new ideas on every visit (A), never the same three twice in a row. Each outfit shows as a flat-lay collage: top upper left, bottom below it, shoes and bag on the right, the same on every device (D).
- **Bank import:** shows the date of the last imported payment and "download from <next day>".

## Converting recipes and the cookbook (25 Dec 2026)
- **Amounts:** a slide toggle Original / Grams / Both above the ingredients (Both by default). Cups, spoons (also tbsp and tsp), ounces, pounds, sticks, pints and quarts get grams; liquids get ml. Without a known weight per cup the grams show with ≈. Lines that are already metric stay as they are.
- **Method:** °F, inches and ounces get the metric value in brackets, also in Start cooking.
- **Groceries:** the list shows grams or ml with the package, and the original amount next to the recipe name.
- **Cookbook:** the last opened recipe as a big card ("Opened yesterday · Open again"), the ones before it in a row, a row "New this week", and inside every type Newest, A–Z or Most cooked (Newest by default, remembered).

## Servings and sharing recipes (25 Dec 2026)
- **Servings (C):** under the servings "The recipe makes N · Change" (or "does not say · Set") opens tiles 1 to 12. When the amounts add up to far more than N (grams per serving per type of dish, water left out), a tip suggests a number: Make it N or It is N.
- **Share (A):** a Share button sends the recipe as text through the phone's share sheet (WhatsApp, Messages, mail): name, servings and time, the ingredients in her chosen units (Original, Grams or Both), always for the original number of servings, the method, and the link to the source. No notes.

## Recipe type and drinks (25 Dec 2026)
- **Type (B):** the type of recipe (Breakfast, Lunch, Dinner, Snack, Dessert, Side Dish, Appetizer, Soup, Baking, Drink, Sauce) shows as tiles right under the name, always visible. Words in the name (matcha, latte, smoothie, tea, soup, bread, sauce and more) get a type ready with a dashed line and "Looks like a drink: tap to confirm"; nothing is set until she taps.
- **Glasses (A):** a Drink counts in glasses instead of servings, in the form and in the recipe.
- A temperature like "70-80 °C water" is not read as an amount, and the name field no longer shows other recipe names.

## Receipt photo and no products (28 Dec 2026)
- **Both places (C):** the supermarket card in the Inbox has No products, 📷 Receipt and Put away; Put away starts with the same choice as tiles (Tap products, Receipt photo, No products).
- **No products** keeps the payment as a spend only (gone everywhere, with Undo).
- **Receipt (B):** the photo goes in the Inbox as a receipt that the hourly helper reads within the hour; she then checks it and links it there. The supermarket card leaves right away.
- A category she set that is not food (Habits, Clothing, Beauty…) wins over the shop's name: no "What did you eat?" card for it, and Habits or no-follow-up categories never ask to sort.
- **Payment categories:** the categories she picked most recently come first for quick taps; always 12 tiles (11 and Other… with the rest), so rows of 3 on a phone and 6 on a wide screen are full.

## Buttons in sheets and pots (28 Dec 2026)
- Every button in a sheet works: the app's own buttons (like Check my money, Payday and buffer, Safety net) also run inside a sheet; a link closes the sheet first.
- **Your pots** on Money: the fullest pots first, and never red or "short": they are savings she moves money between, so each shows its balance (or its next bill).

## Safe to spend with pots (28 Dec 2026)
- **Spending pots count (A):** in How it's counted she taps which pots are spending money (Boodschappen, Life, Beauty…); their money counts toward safe to spend, next to her account.
- **Bills from a pot never count (A):** a bill paid from a pot is left out; a pot that is short gets a tip to move money.
- **Buffer shown, not taken off (B):** "🛟 Buffer €100: keep in mind" under the card.
- **Never below zero (B):** below zero the card shows €0 and a tip, like "Move €5 from Life to your account to be back at €0".
- **Bill pots never count:** a pot that pays bills (Rent, Telefoon, Zorgkosten) is left out of safe to spend automatically, also when it was ticked to count; How it's counted lists them as bill pots.

## Not everything is groceries (29 Dec 2026)
- **Four buttons (B):** the supermarket card shows 🥤 Food & drink, 🏷️ Something else (No products or Other category), 📷 Receipt and Put away, in two rows on a phone and one row on a wide screen. Put away starts with the same choice (Tap products, Receipt photo, Food & drink, No products).
- Shops for food and drinks on the go (AH to go, kiosks) count as eating out and get the "What did you have?" card instead of groceries.

## Screenshots of clothes she bought (30 Dec 2026)
- **Both (C):** after picking screenshots she taps what they are: I bought these, Order or receipt, or Wishes or inspo. Forgot? Each screenshot card in the Inbox has Bought and Wish next to Remove, Edit and Keep.
- **Bought** pieces go straight into the closet with the shop's own product photo (her screenshots of the shop's product photo are the official packshot) and needsFill.
- **Details (C):** an order or receipt screenshot gives price, size and brand for the pieces of the last 7 days; what it lacks (like the link) the helper finds through public search results, never around a bot check.
- **Care labels and tags:** a fourth choice, Care label or tag. She picks the piece among her newest ones (photo tiles) or lets the helper match it by the article number on the tag. The photo joins the piece's photos as "Care label" and the helpers fill material, care, article number and size.

## Repeats whose amount and day vary (30 Dec 2026)
- A repeat set to "amount varies" (like NS) is never marked paid with a guess, also when it is a direct debit.
- Her choice B: a bank file fills in the real amount and date (the import matches it within 10 days of the expected day). Until then, once the day or the end of the learned window has passed, the Inbox asks "NS went out": **How much?** (date and amount, prefilled with the usual), **Same as usual**, or **Not yet** (asks again tomorrow).
- An older term that the app once marked paid with a guess is asked the same way, until she confirms it or a bank file has it.
- **Receipt in the payment (30 Dec 2026):** under the receipt slip of a payment sits a Receipt block: the linked receipt photo with its status and Unlink, or **Add a photo** plus the unlinked screenshots from her Inbox (last 3 weeks) to link with one tap. A linked screenshot becomes that payment's receipt and the helper reads it.
- **Menus stay in view (30 Dec 2026, whole app):** a dropdown in a form moves to the middle of the screen before its list opens (on a phone the picker covers the bottom). Whatever opens with More, a fold or a toggle scrolls into view, and tapping a tile no longer makes the form jump.

## Steps from Health (30 Dec 2026)
- Her Watch and iPhone both write steps; Health keeps one per moment, a Shortcut adds both up. Her choice B: the Shortcut sends the steps per hour for the Watch (stepsWatch) and the iPhone (stepsPhone), from midnight with Fill Missing on, and offers counts the higher of the two per hour. A plain steps number still works.
- **Receipt screenshots in the Inbox (30 Dec 2026):** Put it in → Receipt asks which payment it belongs to (payments closest to the day of the screenshot first) and links it. A receipt linked to a payment stays a receipt also when the helper took it for an order, and it leaves the Inbox: it lives in the payment. It only comes back in the Inbox when the helper read product lines to check.

## Data allowance, round 3 (30 Dec 2026)
- The app downloads closet pieces, outfits and days only when they changed since the last time (plus the ids, to notice removals); everything again once a week. The settings row is only downloaded again when it changed on the server, also before a save.
- notify reads only the settings a tick needs, the full row only when a message is due; drinks and cuticle oil are checked once an hour, routines twice an hour.
- offers `inbox` reads only open items.
- **Next payment of a repeat (31 Dec 2026):** the view shows the real next payment (fNext), not the date the repeat counts from; in the form that date is called First payment once it has passed.

## New post, content first (1 Jan 2027)
1. New post starts with the platform (Instagram, TikTok, Pinterest tiles); the photo and video picker opens right after. "Plan it without content first" opens the plain form. + Post on the Feed page opens the picker for that feed's platform directly.
2. Instagram (mix): a big preview like a real post that you swipe through (dots), with a strip of small photos under it to drag into order, remove or add; 4:5 or 1:1.
3. TikTok (mix): the video in 9:16 full screen with caption and icons like TikTok, under it the post screen with the cover (Edit cover) and the description.
4. Everything else (outfit, script, pillar, ...) sits under the content on one screen; caption, date and time sit in the composer.
5. The feed: the composer shows where the post lands in the feed; the Feed page shows Instagram in 3:4 and TikTok in 9:16, planned posts dashed, drag to order.
6. One post on several platforms: a tab per platform, each with its own caption, date and time (per); the first platform keeps the post's own fields.
7. Cover: a frame from the video with a slider, or an own cover photo.
8. Of a video only the cover is kept; the video stays on her phone.
9. Older posts already online: + Older posts on the Feed page adds screenshots under everything else; posts planned in the app and set to Posted show too.
- Edit form: fields move by dragging the grip (⠿); the arrows stay for keyboards.

## Insurance is a repeat (1 Jan 2027)
- An insurance is a repeat of the kind Insurance (her choice A): one form, one place for amount, pot and day. The Insurance page lists those repeats.
- The repeat form has a closed block 🛡️ Polis (her choice B) with Soort, Maatschappij, Polisnummer, Eigen risico, Verlengt of stopt, Opzegtermijn, Polisblad and Wat het dekt; it only shows for Insurance.
- Old insurance cards: one with the same amount as an insurance repeat is merged on its own, its policy goes into the repeat (her choice A). The rest: a note with Link asks per insurance which repeat pays it, or New repeat, or Stopped. The old card stays with mergedInto.
- The Insurance page shows four tiles: Per month (with the year), Next payment, Eigen risico, Next renewal; each card shows kind, company, per month, next payment and the pot.
- **Feed order (1 Jan 2027):** a planned post she did not drag yet sits on top of the feed, like a new post on Instagram. In the composer the post she is planning sits top left, then the feed as it is, newest first (9 tiles).
- **Auto sync of Instagram and TikTok:** on its own at most once a day per network (remembered across restarts), without a message unless there are new posts.

## Whole-app check, data and navigation (2 Jan 2027)
- The Scriptable widget is not used: its snapshot is no longer written (only with prefs.widget true).
- Pinterest syncs on its own at most once a day, like Instagram and TikTok; her own calendars are read at most every two hours (was 30 minutes).
- Training buttons (the Training part and the Training row) open Training › Routine instead of the Care overview.
- Checked: 74 link targets, 262 button actions, all 126 pages at 390 and 1280 px, and + New and Open on every page: no errors, no dead ends.
