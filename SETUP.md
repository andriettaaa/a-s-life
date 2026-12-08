# Your own A's Life

Nederlands: [SETUP.nl.md](SETUP.nl.md)

A's Life is a planner for your whole life: closet, kitchen, money, body, home and more. You can use it for free with your own data, in your own free Supabase project. This guide walks you through it.

- **A** is all most people need: about 10 minutes, nothing to install. You use the original app link with your own data, and every improvement of the app reaches you straight away.
- **B** is optional: notifications on your phone.
- **C** is optional, for later: your own copy of the code (a fork), so you (or an AI helper) can change the app. It takes in the original's improvements by itself every night.
- **D** explains what stays private.
- **E** is optional: AI helpers that fill in and sort things for you.

---

## A) Use the app with your own free Supabase

The app has a step-by-step welcome that does this with you. Open the app link you were given, tap **New here? Make your own A's Life** and follow the steps. In short:

0. **Pick your language.** At the top of the welcome, pick **English** or **Nederlands**. The whole app follows that choice, notifications and everything added later included. If your phone is set to Dutch, the app already opens in Dutch. You can switch any time in **Settings › Language**.

1. **Make a free Supabase account.** Open [supabase.com](https://supabase.com/dashboard/sign-up) and sign up (with GitHub or your email). No card needed.
2. **Make a project.** Tap **New project**, name it `my-as-life`, tap **Generate a password** (keep it in your password app; the app itself never needs it), pick the region closest to you and tap **Create new project**. Wait about 2 minutes until it is ready.
3. **Set up your space.** In the welcome, tap **Copy the setup**. In Supabase open **SQL Editor**, tap **New query**, paste and tap **Run**. You should see *Success. No rows returned*. (The same text is in [`supabase/setup.sql`](supabase/setup.sql).)
4. **Bring the sign-up email back to the app.** In Supabase open **Authentication › URL Configuration**. Paste the app link (the welcome shows it with a copy button) in **Site URL** and tap **Save changes**. Without this, the link in the confirmation email opens a page that does not exist.
5. **Connect the app.** In Supabase open **Project Settings › Data API** and copy the **Project URL**. Then open **API Keys** and copy the **publishable** key (or the *anon public* key). Paste both in the welcome and tap **Connect**. Both values are safe to share: your data only opens for you once you are signed in.
6. **Make your account.** Pick an email and a password (at least 8 characters) and tap **Create my account**. Open the email from Supabase, tap the link, come back and sign in.
7. **Make it yours.** The first time you sign in, the app asks your name, which parts you want, your city (for the weather), your spending categories, your colours and how visual you want it: **Very visual** (big photos, emoji and rings), **Calm** (small photos, icons and bars) or **Simple** (text only, more on one screen). Each part can differ later, in **Settings › Look**. Everything stays changeable in **Settings**.

On every other device: open the same link, tap **New here? Make your own A's Life**, skip to the last step and connect with the same Project URL and key, then sign in.

---

## B) Notifications (optional)

Notifications are sent by a small function in your own Supabase project. You set it up once.

1. **Make a key pair.** Notifications need a VAPID key pair: a public and a private key.
   - With a free web tool: search for "VAPID key generator" (for example [vapidkeys.com](https://vapidkeys.com)) and tap generate, or
   - On a computer with Node.js: run `npx web-push generate-vapid-keys`.

   Keep the **private** key secret. The **public** key starts with `B` and is safe to share.
2. **Pick a cron secret.** Make up a long random password (your password app can generate one). It protects the function, so only your own schedule can start it.
3. **Add the secrets.** In Supabase open **Edge Functions › Secrets** (under *Manage*) and add these three, each with **Add new secret**:
   - `VAPID_PUBLIC_KEY`: your public key
   - `VAPID_PRIVATE_KEY`: your private key
   - `CRON_SECRET`: your cron secret

   Optional: `VAPID_SUBJECT` with `mailto:` and your email. Without it, your project address is used.
4. **Deploy the notify function.**
   1. Open [`supabase/functions/notify/index.ts`](supabase/functions/notify/index.ts) on GitHub and click **Copy raw file**.
   2. In Supabase open **Edge Functions**, tap **Deploy a new function** and pick **Via Editor**.
   3. Name it exactly `notify`, select all the example code, paste yours and tap **Deploy function**.
   4. Open the function's **Details** and turn **Verify JWT** off (the function checks your sign-in or the cron secret itself). Save.
5. **Start the schedule.** Open [`supabase/notifications.sql`](supabase/notifications.sql) and copy all of it. Before you run it, change two things in the text:
   - the project address `https://YOUR-PROJECT-REF.supabase.co` becomes **your own Project URL**,
   - `CRON_SECRET_HERE` becomes **your own cron secret** from step 2.

   Then open **SQL Editor › New query** in Supabase, paste and tap **Run**. From now on your project checks every 5 minutes whether a notification is due.
6. **Turn it on in the app.** Open **Settings › Notifications**. Under **Notifications for your project**, paste your **public** key and tap **Save**. Then tap the button to turn notifications on for this device and allow them. On an iPhone, first add the app to your Home Screen (in Safari: Share, then **Add to Home Screen**) and open it from there.

Tip: **Send now** next to a notification sends it straight away, so you can check that everything works.

---

## B2) Extra helpers (optional)

A second small function, `offers`, does the things a browser cannot do by itself. Everything else in the app works without it.

What it adds:
- **Your own calendars in the app** (Calendar › 🔁 Rhythm and calendars): paste an iCloud public calendar link or a work calendar link (ICS). The app shows those appointments read-only next to its own plans.
- **Price checks on wishes** with a target price, once a week.
- **Reading a shop link** (name, photo and price fill in) and **Apple Health** from an iPhone Shortcut.

How to add it:
1. Open [`supabase/functions/offers/index.ts`](supabase/functions/offers/index.ts) on GitHub and click **Copy raw file**.
2. In Supabase open **Edge Functions**, tap **Deploy a new function**, pick **Via Editor**, name it exactly `offers`, select all, paste and tap **Deploy function**.
3. Open the function's **Details** and turn **Verify JWT** off (it checks your sign-in itself). Save.
4. Tell the function who you are: in Supabase open **Authentication › Users**, copy the **UID** of your own account, then open **Edge Functions › Secrets** and add `SPEND_USER_ID` with that UID. Only you can then use it from the app.
5. Only for iPhone Shortcuts (Apple Health, sharing to the app): add a secret `OFFERS_TOKEN` with a long random password of your own, and fill that password in the Shortcut yourself.

With notifications from part B set up, the app also sends: leave-on-time for appointments with a place, SPF by the UV index, wind-down, your cycle week ahead and prep for tomorrow's meals. You switch each one on or off in **Settings › Notifications**.

Your own details stay in your app only: invoice details (Social › Settings), calendar links and your home place are saved in your own Supabase project, never in the code.

## C) Your own copy of the code (optional)

Start with part A: until you want to change the code yourself, the original app link is all you need, and it always has the newest version. With a fork you get your own copy of the app at your own link. It stays in sync by itself: every night it takes in the original owner's newest version (step 7). Your data stays in your own Supabase project either way, so nothing moves when you switch to your fork.

1. **Fork the repository.** On GitHub, open [this repository](https://github.com/andriettaaa/a-s-life) and tap **Fork**, then **Create fork**. You now have your own copy.
2. **Publish it for free.** In your fork open **Settings › Pages**. Under *Build and deployment* pick **Deploy from a branch**, branch `main`, folder `/ (root)`, and tap **Save**. After a minute or two your app lives at `https://<your-github-name>.github.io/<repository-name>/`.
3. **Open your new link.** You see the welcome (**New here? Make your own A's Life**). Connect your own project there, as in part A. The app remembers it on each device. You don't have to change any code for this.
4. **Optional: build your project in.** Want your project to open on every device without the welcome? Open `config.js` in your fork, tap the pencil, and add **one line** of your own under `// forks: your own line goes below this one`, like this:

   ```
   'your-github-name.github.io': { url: 'https://YOUR-PROJECT-REF.supabase.co', key: 'your-publishable-key', vapidKey: '' },
   ```

   Use your own GitHub name, Project URL and publishable key. If you set up notifications, put your **public** key in `vapidKey` (never the private one). Tap **Commit changes**. Never change the line of the original owner above it.
5. **Use your new link in Supabase.** Set **Authentication › URL Configuration › Site URL** to your new link (see A, step 4), so sign-up emails bring you back to your own app.
6. **Make your own owner files.** In your fork, copy the folder [`owners/_template`](owners/_template) to `owners/<your-github-name>/` and fill in the two files: `CLAUDE.md` (how you want your AI helper to talk to you and work) and `DESIGN.md` (your own choices). [`owners/README.md`](owners/README.md) shows how, step by step.
7. **Turn on the nightly update (once).** Your fork already holds a small GitHub task, *Sync with the original A's Life*, that takes in the original owner's newest version every night. GitHub keeps tasks in a new fork switched off, so turn it on once:
   1. In your fork on GitHub, open the **Actions** tab and tap **I understand my workflows, go ahead and enable them**.
   2. Tap **Sync with the original A's Life** in the list on the left, then **Enable workflow**.
   3. Tap **Run workflow**, then the green **Run workflow** button. After a minute you see a green tick: your fork is up to date.

   From now on it runs every night around 03:30 (Amsterdam time), and your app updates a few minutes later. Your own changes stay. Two cases need one tap from you, and GitHub emails you when a run fails:
   - the update clashes with a change of your own, or
   - the update changes a GitHub task itself (GitHub only lets a person take those in).

   Then open the front page of your fork, tap **Sync fork**, then **Update branch**. If GitHub says there is a conflict, ask your AI helper to solve it: [`AGENTS.md`](AGENTS.md) tells it how. You can also tap **Sync fork** any time you want an update straight away.

   To keep this working without conflicts:
   - Never edit the root `CLAUDE.md` or the root `DESIGN.md`: they are the original owner's. Your wishes go in `owners/<your-github-name>/`.
   - Never edit another person's folder in `owners/`, or `owners/_template`.
   - In `config.js`, only add your own line (step 4); never change the rest.
   - Your settings (name, parts, colours, categories, city, notifications, AI helpers) live in the app's **Settings**, not in the code.
   - If GitHub says there is a conflict, ask your AI helper to solve it: [`AGENTS.md`](AGENTS.md) tells it how.
8. **Change the app with any AI helper.** Any AI assistant (Claude, ChatGPT, Gemini, Copilot or another one) can change your copy. Ask it to read [`AGENTS.md`](AGENTS.md) first: it explains how the app is built, the rules for changes, and that it should follow your own files in `owners/<your-github-name>/`. Keep code changes small: every change can clash with a later update from the original owner. A setting in the app is often the better way.

---

## D) What stays private

- **Your data lives in your own Supabase project.** The app on your device talks straight to it. Nobody else has access, also not the person who shared the app with you, and you cannot see their data either.
- **Every row is locked to your account.** The setup turns on row level security, so even with your Project URL and publishable key, nobody can read anything without signing in as you.
- **What is safe to share:** the Project URL, the publishable or anon key and the public notification key. **Never share** your database password, the service role key, the private notification key or your cron secret.
- **What stays on your device:** the link to your project and your public notification key are kept in this browser only. "Use a different project" on the sign-in screen forgets them; your data stays safe in Supabase.
- **Outside services:** the weather comes from Open-Meteo (free, no account), which only receives your city's coordinates.

---

## E) AI helpers (optional)

A's Life works fully **without AI**: every list, plan, reminder and notification is plain code. AI helpers are extras that fill in, sort and look things up for you. You choose.

**Your choice.** The welcome asks whether you want AI helpers, and you can change it any time in **Settings › AI helpers**: AI on or off, and which helpers. For new people it starts **off**. The helpers:

- **Fill in** (`fill`): every night it fills in what your records still miss, and suggests tidy names for your pantry and kitchen gear.
- **Inbox** (`inbox`): sorts what you share to the app (links, screenshots, posts).
- **Deals** (`deals`): weekly supermarket deals with meal ideas.
- **Beauty deals** (`beauty`): weekly deals on your beauty products and wishes.
- **Perfume** (`perfume`): monthly perfume suggestions for your scent profile.
- **Nails** (`nails`): drafts nail routines from tutorials and reads colour collections.
- **From videos** (`video`): workout steps, closet pieces and outfits from videos.
- **Move list** (`move`): prices and photo options for your move list.

**Turn them on.** The helpers run as scheduled tasks on **your own** AI account (for example Claude), so you choose the model and pay for your own use.

1. **Deploy the extra helpers function** `offers` as in part B2 (steps 1 to 4).
2. **Add two secrets.** In Supabase open **Edge Functions › Secrets** and check that both are there (add them with **Add new secret**):
   - `SPEND_USER_ID`: the **UID** of your own account (Supabase › **Authentication › Users**).
   - `OFFERS_TOKEN`: a long random password you make up (your password app can make one). Never paste it in a chat or put it on GitHub.
3. **Pick your helpers** in **Settings › AI helpers**.
4. **Make one scheduled task per helper.** Open the [`tasks`](tasks) folder: [`tasks/README.md`](tasks/README.md) explains scheduled tasks, and each file has a prompt to copy. In your AI account, make a new scheduled task, paste the prompt, replace `<YOUR-PROJECT-REF>` with your own project and `<OFFERS_TOKEN: fill in yourself>` with your token, pick the schedule from the file and save.
5. **Check the results in the app.** After the first run, open the page of that helper (for example **Inbox** or the meal plan). What a helper made shows as a **suggestion** you accept, change or skip. Nothing counts until you accept it.

A helper you turn off in Settings stops by itself: the app tells the task it is off, and the task ends right away without using AI. You can also pause or delete the scheduled task in your AI account.
