# Je eigen A's Life

English: [SETUP.md](SETUP.md)

A's Life is een planner voor je hele leven: kleding, keuken, geld, lichaam, huis en meer. Je gebruikt hem gratis met je eigen gegevens, in je eigen gratis Supabase-project. Deze gids neemt je stap voor stap mee.

- **A** is alles wat de meeste mensen nodig hebben: ongeveer 10 minuten, je hoeft niets te installeren. Je gebruikt de originele app-link met je eigen gegevens, en elke verbetering van de app krijg je meteen.
- **B** is optioneel: meldingen op je telefoon.
- **C** is optioneel, voor later: je eigen kopie van de code (een fork), zodat jij (of een AI-hulp) de app kunt aanpassen. Die neemt elke nacht vanzelf de verbeteringen van het origineel over.
- **D** legt uit wat privé blijft.
- **E** is optioneel: AI-helpers die dingen voor je invullen en sorteren.

---

## A) Gebruik de app met je eigen gratis Supabase

De app heeft een welkomstscherm dat dit stap voor stap met je doet. Open de app-link die je hebt gekregen, tik op **New here? Make your own A's Life** en volg de stappen. Kort gezegd:

0. **Kies je taal.** Bovenaan het welkomstscherm kies je **English** of **Nederlands**. De hele app volgt die keuze, ook de meldingen en alles wat er later bij komt. Staat je telefoon in het Nederlands, dan opent de app al in het Nederlands; de knoppen in deze gids heten dan zoals jij ze ziet. Wisselen kan altijd in **Settings › Language** (in het Nederlands: **Instellingen › Taal**).

1. **Maak een gratis Supabase-account.** Open [supabase.com](https://supabase.com/dashboard/sign-up) en meld je aan (met GitHub of je e-mail). Je hebt geen betaalkaart nodig.
2. **Maak een project.** Tik op **New project**, noem het `my-as-life`, tik op **Generate a password** (bewaar dat wachtwoord in je wachtwoordapp; de app zelf heeft het nooit nodig), kies de regio die het dichtst bij je is en tik op **Create new project**. Wacht ongeveer 2 minuten tot het klaar is.
3. **Richt je ruimte in.** Tik in het welkomstscherm op **Copy the setup**. Open in Supabase de **SQL Editor**, tik op **New query**, plak de tekst en tik op **Run**. Je ziet dan *Success. No rows returned*. (Dezelfde tekst staat in [`supabase/setup.sql`](supabase/setup.sql).)
4. **Laat de aanmeldmail terugleiden naar de app.** Open in Supabase **Authentication › URL Configuration**. Plak de app-link (het welkomstscherm toont hem met een kopieerknop) bij **Site URL** en tik op **Save changes**. Zonder deze stap opent de link in de bevestigingsmail een pagina die niet bestaat.
5. **Koppel de app.** Open in Supabase **Project Settings › Data API** en kopieer de **Project URL**. Open daarna **API Keys** en kopieer de **publishable** key (of de *anon public* key). Plak ze allebei in het welkomstscherm en tik op **Connect**. Je mag beide waarden gerust delen: je gegevens gaan alleen voor jou open, nadat je bent ingelogd.
6. **Maak je account.** Kies een e-mailadres en een wachtwoord (minstens 8 tekens) en tik op **Create my account**. Open de mail van Supabase, tik op de link, ga terug naar de app en log in.
7. **Maak hem van jou.** De eerste keer dat je inlogt, vraagt de app je naam, welke onderdelen je wilt, je woonplaats (voor het weer), je uitgavencategorieën, je kleuren en hoe visueel je hem wilt: **Heel visueel** (grote foto's, emoji en ringen), **Rustig** (kleine foto's, iconen en balkjes) of **Simpel** (alleen tekst, veel op één scherm). Per onderdeel kun je later iets anders kiezen in **Settings › Look**. Alles kun je later nog veranderen in **Settings**.

Op elk ander apparaat: open dezelfde link, tik op **New here? Make your own A's Life**, ga meteen naar de laatste stap, koppel met dezelfde Project URL en key en log in.

---

## B) Meldingen (optioneel)

Een kleine functie in je eigen Supabase-project verstuurt de meldingen. Je stelt die één keer in.

1. **Maak een sleutelpaar.** Meldingen hebben een VAPID-sleutelpaar nodig: een publieke en een privésleutel.
   - Met een gratis webtool: zoek op "VAPID key generator" (bijvoorbeeld [vapidkeys.com](https://vapidkeys.com)) en tik op genereren, of
   - Op een computer met Node.js: voer `npx web-push generate-vapid-keys` uit.

   Houd de **privésleutel** (private key) geheim. De **publieke sleutel** (public key) begint met `B` en mag je gerust delen.
2. **Kies een cron-geheim.** Bedenk een lang willekeurig wachtwoord (je wachtwoordapp kan er een maken). Het beschermt de functie, zodat alleen je eigen planning hem kan starten.
3. **Voeg de geheimen toe.** Open in Supabase **Edge Functions › Secrets** (onder *Manage*) en voeg deze drie toe, elk met **Add new secret**:
   - `VAPID_PUBLIC_KEY`: je publieke sleutel
   - `VAPID_PRIVATE_KEY`: je privésleutel
   - `CRON_SECRET`: je cron-geheim

   Optioneel: `VAPID_SUBJECT` met `mailto:` en je e-mailadres. Zonder deze gebruikt de functie je projectadres.
4. **Zet de notify-functie live.**
   1. Open [`supabase/functions/notify/index.ts`](supabase/functions/notify/index.ts) op GitHub en klik op **Copy raw file**.
   2. Open in Supabase **Edge Functions**, tik op **Deploy a new function** en kies **Via Editor**.
   3. Noem hem precies `notify`, selecteer alle voorbeeldcode, plak die van jou en tik op **Deploy function**.
   4. Open bij de functie **Details** en zet **Verify JWT** uit (de functie controleert zelf je inlog of het cron-geheim). Sla op.
5. **Start de planning.** Open [`supabase/notifications.sql`](supabase/notifications.sql) en kopieer alles. Verander twee dingen in de tekst voordat je hem uitvoert:
   - het projectadres `https://YOUR-PROJECT-REF.supabase.co` wordt **je eigen Project URL**,
   - `CRON_SECRET_HERE` wordt **je eigen cron-geheim** uit stap 2.

   Open daarna in Supabase **SQL Editor › New query**, plak de tekst en tik op **Run**. Vanaf nu kijkt je project elke 5 minuten of er een melding klaarstaat.
6. **Zet het aan in de app.** Open **Settings › Notifications**. Plak onder **Notifications for your project** je **publieke** sleutel en tik op **Save**. Tik daarna op de knop om meldingen op dit apparaat aan te zetten en sta ze toe. Op een iPhone zet je de app eerst op je beginscherm (in Safari: Share, dan **Add to Home Screen**) en open je hem vanaf daar.

Tip: met **Send now** naast een melding verstuur je hem meteen, zo kun je controleren of alles werkt.

---

## B2) Extra helpers (optioneel)

Een tweede kleine functie, `offers`, doet de dingen die een browser niet zelf kan. Al het andere in de app werkt zonder.

Wat hij toevoegt:
- **Je eigen agenda's in de app** (Calendar › 🔁 Rhythm and calendars): plak een openbare iCloud-agendalink of een link van je werkagenda (ICS). De app toont die afspraken als alleen-lezen naast zijn eigen plannen.
- **Prijscontroles op wensen** met een doelprijs, één keer per week.
- **Een winkellink uitlezen** (naam, foto en prijs vullen zich in) en **Apple Health** via een iPhone-Shortcut.

Zo voeg je hem toe:
1. Open [`supabase/functions/offers/index.ts`](supabase/functions/offers/index.ts) op GitHub en klik op **Copy raw file**.
2. Open in Supabase **Edge Functions**, tik op **Deploy a new function**, kies **Via Editor**, noem hem precies `offers`, selecteer alles, plak en tik op **Deploy function**.
3. Open bij de functie **Details** en zet **Verify JWT** uit (hij controleert zelf je inlog). Sla op.
4. Vertel de functie wie je bent: open in Supabase **Authentication › Users**, kopieer de **UID** van je eigen account, open daarna **Edge Functions › Secrets** en voeg `SPEND_USER_ID` toe met die UID. Dan kun alleen jij hem vanuit de app gebruiken.
5. Alleen voor iPhone-Shortcuts (Apple Health, delen naar de app): voeg een geheim `OFFERS_TOKEN` toe met een lang willekeurig wachtwoord dat je zelf bedenkt, en vul dat wachtwoord zelf in de Shortcut in.

Heb je de meldingen uit deel B ingesteld, dan stuurt de app ook: op tijd vertrekken voor afspraken met een plek, SPF op basis van de UV-index, tot rust komen, je cyclusweek vooruit en voorbereiden voor de maaltijden van morgen. Je zet ze elk aan of uit in **Settings › Notifications**.

Je eigen gegevens blijven alleen in je app: factuurgegevens (Social › Settings), agendalinks en je thuislocatie staan in je eigen Supabase-project, nooit in de code.

## C) Je eigen kopie van de code (optioneel)

Begin met deel A: zolang je de code niet zelf wilt aanpassen, heb je genoeg aan de originele app-link, en die heeft altijd de nieuwste versie. Met een fork krijg je je eigen kopie van de app op je eigen link. Die blijft vanzelf bij: elke nacht neemt hij de nieuwste versie van de oorspronkelijke eigenaar over (stap 7). Je gegevens blijven hoe dan ook in je eigen Supabase-project, dus er verhuist niets als je overstapt naar je fork.

1. **Fork de repository.** Open op GitHub [deze repository](https://github.com/andriettaaa/a-s-life) en tik op **Fork**, dan op **Create fork**. Je hebt nu je eigen kopie.
2. **Publiceer hem gratis.** Open in je fork **Settings › Pages**. Kies onder *Build and deployment* **Deploy from a branch**, branch `main`, map `/ (root)`, en tik op **Save**. Na een minuut of twee staat je app op `https://<your-github-name>.github.io/<repository-name>/`.
3. **Open je nieuwe link.** Je ziet het welkomstscherm (**New here? Make your own A's Life**). Koppel daar je eigen project, net als in deel A. De app onthoudt het op elk apparaat. Je hoeft hiervoor geen code te veranderen.
4. **Optioneel: bouw je project in.** Wil je dat je project op elk apparaat opent zonder welkomstscherm? Open `config.js` in je fork, tik op het potloodje en voeg **één regel** van jezelf toe onder `// forks: your own line goes below this one`, zo:

   ```
   'your-github-name.github.io': { url: 'https://YOUR-PROJECT-REF.supabase.co', key: 'your-publishable-key', vapidKey: '' },
   ```

   Gebruik je eigen GitHub-naam, Project URL en publishable key. Heb je meldingen ingesteld, zet dan je **publieke** sleutel bij `vapidKey` (nooit de privésleutel). Tik op **Commit changes**. Verander nooit de regel van de oorspronkelijke eigenaar erboven.
5. **Gebruik je nieuwe link in Supabase.** Zet **Authentication › URL Configuration › Site URL** op je nieuwe link (zie A, stap 4), zodat aanmeldmails je terugbrengen naar je eigen app.
6. **Maak je eigen eigenaarsbestanden.** Kopieer in je fork de map [`owners/_template`](owners/_template) naar `owners/<your-github-name>/` en vul de twee bestanden in: `CLAUDE.md` (hoe je AI-hulp met je moet praten en werken) en `DESIGN.md` (je eigen keuzes). [`owners/README.md`](owners/README.md) laat stap voor stap zien hoe.
7. **Zet de nachtelijke update aan (één keer).** Je fork heeft al een kleine GitHub-taak, *Sync with the original A's Life*, die elke nacht de nieuwste versie van de oorspronkelijke eigenaar overneemt. GitHub zet taken in een nieuwe fork uit, dus zet hem één keer aan:
   1. Open in je fork op GitHub het tabblad **Actions** en tik op **I understand my workflows, go ahead and enable them**.
   2. Tik links in de lijst op **Sync with the original A's Life** en daarna op **Enable workflow**.
   3. Tik op **Run workflow** en dan op de groene knop **Run workflow**. Na een minuut zie je een groen vinkje: je fork is bijgewerkt.

   Vanaf nu draait hij elke nacht rond 03:30 (Nederlandse tijd), en een paar minuten later is je app bijgewerkt. Je eigen aanpassingen blijven staan. In twee gevallen is er één tik van jou nodig, en GitHub mailt je als een run mislukt:
   - de update botst met een aanpassing van jezelf, of
   - de update verandert een GitHub-taak zelf (die mag van GitHub alleen een mens overnemen).

   Open dan de voorpagina van je fork, tik op **Sync fork** en daarna op **Update branch**. Meldt GitHub een conflict, vraag je AI-hulp dan om het op te lossen: [`AGENTS.md`](AGENTS.md) vertelt hoe. Je kunt ook altijd op **Sync fork** tikken als je meteen een update wilt.

   Zo blijft dit werken zonder conflicten:
   - Bewerk nooit de `CLAUDE.md` of de `DESIGN.md` in de hoofdmap: die zijn van de oorspronkelijke eigenaar. Jouw wensen zet je in `owners/<your-github-name>/`.
   - Bewerk nooit de map van iemand anders in `owners/`, en ook niet `owners/_template`.
   - Voeg in `config.js` alleen je eigen regel toe (stap 4); verander nooit de rest.
   - Je instellingen (naam, onderdelen, kleuren, categorieën, woonplaats, meldingen, AI-helpers) staan in **Settings** in de app, niet in de code.
   - Meldt GitHub een conflict, vraag je AI-hulp dan om het op te lossen: [`AGENTS.md`](AGENTS.md) vertelt hoe.
8. **Pas de app aan met elke AI-hulp.** Elke AI-assistent (Claude, ChatGPT, Gemini, Copilot of een andere) kan je kopie aanpassen. Vraag hem om eerst [`AGENTS.md`](AGENTS.md) te lezen: daarin staat hoe de app is gebouwd, wat de regels voor aanpassingen zijn, en dat hij jouw eigen bestanden in `owners/<your-github-name>/` moet volgen. Houd codewijzigingen klein: elke wijziging kan botsen met een latere update van de oorspronkelijke eigenaar. Een instelling in de app is vaak de betere weg.

---

## D) Wat privé blijft

- **Je gegevens staan in je eigen Supabase-project.** De app op je apparaat praat er rechtstreeks mee. Niemand anders kan erbij, ook niet de persoon die de app met je heeft gedeeld, en jij kunt hun gegevens ook niet zien.
- **Elke rij zit vast aan jouw account.** De inrichting zet row level security aan (beveiliging per rij), dus zelfs met je Project URL en publishable key kan niemand iets lezen zonder als jou in te loggen.
- **Wat je gerust mag delen:** de Project URL, de publishable of anon key en de publieke meldingensleutel. **Deel nooit** je databasewachtwoord, de service role key, de privé meldingensleutel of je cron-geheim.
- **Wat op je apparaat blijft:** de link naar je project en je publieke meldingensleutel bewaart alleen deze browser. Met "Use a different project" op het inlogscherm vergeet de app ze; je gegevens blijven veilig in Supabase.
- **Diensten van buitenaf:** het weer komt van Open-Meteo (gratis, zonder account), en die krijgt alleen de coördinaten van je woonplaats.

---

## E) AI-helpers (optioneel)

A's Life werkt helemaal **zonder AI**: elke lijst, elk plan, elke herinnering en elke melding is gewone code. AI-helpers zijn extra's die dingen voor je invullen, sorteren en opzoeken. Jij kiest.

**Jouw keuze.** Het welkomstscherm vraagt of je AI-helpers wilt, en je verandert dat altijd in **Settings › AI helpers**: AI aan of uit, en welke helpers. Voor nieuwe mensen staat het eerst **uit**. De helpers:

- **Fill in** (`fill`): vult elke nacht aan wat er nog in je gegevens ontbreekt, en stelt nette namen voor voor je voorraadkast en keukenspullen.
- **Inbox** (`inbox`): sorteert wat je naar de app deelt (links, screenshots, posts).
- **Deals** (`deals`): wekelijkse supermarktaanbiedingen met maaltijdideeën.
- **Beauty deals** (`beauty`): wekelijkse aanbiedingen op je beautyproducten en wensen.
- **Perfume** (`perfume`): maandelijkse parfumsuggesties voor je geurprofiel.
- **Nails** (`nails`): maakt opzetjes voor nagelroutines uit tutorials en leest kleurcollecties uit.
- **From videos** (`video`): workoutstappen, kledingstukken en outfits uit video's.
- **Move list** (`move`): prijzen en fotokeuzes voor je verhuislijst.

**Zet ze aan.** De helpers draaien als geplande taken op **je eigen** AI-account (bijvoorbeeld Claude), dus jij kiest het model en betaalt voor je eigen gebruik.

1. **Zet de extra-helpersfunctie** `offers` live zoals in deel B2 (stap 1 tot en met 4).
2. **Voeg twee geheimen toe.** Open in Supabase **Edge Functions › Secrets** en controleer of ze er allebei staan (voeg ze toe met **Add new secret**):
   - `SPEND_USER_ID`: de **UID** van je eigen account (Supabase › **Authentication › Users**).
   - `OFFERS_TOKEN`: een lang willekeurig wachtwoord dat je zelf bedenkt (je wachtwoordapp kan er een maken). Plak het nooit in een chat en zet het nooit op GitHub.
3. **Kies je helpers** in **Settings › AI helpers**.
4. **Maak één geplande taak per helper.** Open de map [`tasks`](tasks): [`tasks/README.md`](tasks/README.md) legt geplande taken uit, en elk bestand heeft een prompt om te kopiëren. Maak in je AI-account een nieuwe geplande taak, plak de prompt, vervang `<YOUR-PROJECT-REF>` door je eigen project en `<OFFERS_TOKEN: fill in yourself>` door je token, kies het schema uit het bestand en sla op.
5. **Bekijk de resultaten in de app.** Open na de eerste run de pagina van die helper (bijvoorbeeld **Inbox** of het maaltijdplan). Wat een helper heeft gemaakt, zie je als een **suggestie** die je accepteert, aanpast of overslaat. Niets telt mee tot je het accepteert.

Een helper die je in Settings uitzet, stopt vanzelf: de app vertelt de taak dat hij uit staat, en de taak stopt meteen zonder AI te gebruiken. Je kunt de geplande taak ook pauzeren of verwijderen in je AI-account.
