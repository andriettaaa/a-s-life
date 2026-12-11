/* Dutch for the shell: menu, Today, Settings, sign-in, the welcome and the first-run steps.
   Format: 'English exactly as it shows (without the spaces around it)': 'Nederlands'. A text split by bold or a link is
   several pieces: translate each piece. Patterns for text with numbers or names go in I18N_NL_RX as [/regex/, 'replacement'].
   Find what is missing: open ?demo in Dutch and run I18N_MISSING() in the console. */
Object.assign((window.I18N_NL ||= {}), {
  // how visual (Settings › Look)
  'How visual': 'Hoe visueel', 'Very visual': 'Heel visueel', 'Calm': 'Rustig', 'Simple': 'Simpel', 'Visual': 'Visueel', 'Same': 'Zelfde',
  'photos, emoji, rings': "foto's, emoji, ringen", 'small photos, icons, bars': "kleine foto's, iconen, balkjes", 'text, more on one screen': 'tekst, meer op één scherm',
  'A part can be different:': 'Een onderdeel mag anders:', 'Each part can be different later, in Settings › Look.': 'Later kun je per onderdeel iets anders kiezen, in Instellingen › Look.',
  'Disconnect this device from your project? Your data stays safe in your own Supabase.': 'Dit apparaat loskoppelen van je project? Je gegevens blijven veilig in je eigen Supabase.',
  // menu and parts
  'Today': 'Vandaag', 'Calendar': 'Agenda', 'Closet': 'Kast', 'Settings': 'Instellingen', 'Life': 'Leven', 'Kitchen': 'Keuken', 'Finance': 'Financiën', 'Home': 'Huis', 'Social': 'Social',
  'Overview': 'Overzicht', 'Analysis': 'Analyse', 'To do': 'Te doen', 'Sections': 'Onderdelen', 'Search': 'Zoeken', 'More': 'Meer',
  // buttons
  'Save': 'Opslaan', 'Cancel': 'Annuleren', 'Close': 'Sluiten', 'Delete': 'Verwijderen', 'Add': 'Toevoegen', 'Edit': 'Bewerken', 'Done': 'Klaar', 'Back': 'Terug', 'Next': 'Volgende', 'Skip': 'Overslaan', 'Start': 'Beginnen', 'Undo': 'Ongedaan maken', 'Off': 'Uit', 'On': 'Aan',
  // Today
  'Good morning': 'Goedemorgen', 'Good afternoon': 'Goedemiddag', 'Good evening': 'Goedenavond', 'Good night': 'Goedenacht',
  // Settings › Language
  'Language': 'Taal', 'As now': 'Zoals nu', 'The whole app, your notifications and your calendar feed in one language.': 'De hele app, je meldingen en je agenda-feed in één taal.',
  'AI helpers': 'AI-hulpjes', 'Your city': 'Jouw stad', 'Account': 'Account', 'Notifications': 'Meldingen',
  // the welcome (before an account exists)
  'Your own A’s Life': 'Jouw eigen A’s Life',
  'A’s Life is a planner for your whole life: closet, kitchen, money, body, home and more. You pick which parts you use.': 'A’s Life is een planner voor je hele leven: kast, keuken, geld, lichaam, huis en meer. Jij kiest welke onderdelen je gebruikt.',
  'Look around first': 'Eerst rondkijken', 'I already have an account': 'Ik heb al een account', 'Done, next': 'Klaar, volgende',
  'Your data lives in your': 'Je gegevens staan in je', 'own free Supabase project': 'eigen gratis Supabase-project',
  '. Nobody else can see it, also not the person who shared this app with you.': '. Niemand anders kan ze zien, ook niet degene die deze app met je deelde.',
  'About 10 minutes, once': 'Eenmalig, ongeveer 10 minuten', 'Free: no card needed': 'Gratis: geen betaalkaart nodig', 'Works on your phone, tablet and computer': 'Werkt op je telefoon, tablet en computer',
  'Notifications are optional: you can add them later in Settings': 'Meldingen zijn optioneel: je kunt ze later toevoegen in Instellingen',
  'Full guide': 'Volledige handleiding', 'with every step, notifications and your own copy of the code.': 'met elke stap, meldingen en je eigen kopie van de code.',
  // step 2: the Supabase account (the names of Supabase's own buttons stay English, as Supabase shows them)
  'Make a free Supabase account': 'Maak een gratis Supabase-account', 'Open': 'Open', 'and sign up (with GitHub or your email).': 'en meld je aan (met GitHub of je e-mail).',
  'Tap': 'Tik op', '. Name it': '. Noem het', 'and keep it in your password app. You will not need it in A’s Life.': 'en bewaar het in je wachtwoordapp. Je hebt het niet nodig in A’s Life.',
  'Pick the region closest to you (for the Netherlands:': 'Kies de regio die het dichtst bij je is (voor Nederland:', ') and tap': ') en tik op',
  'Wait until the project is ready (about 2 minutes).': 'Wacht tot het project klaar is (ongeveer 2 minuten).',
  'New project': 'New project', 'Generate a password': 'Generate a password', 'Central EU (Frankfurt)': 'Central EU (Frankfurt)', 'Create new project': 'Create new project', 'supabase.com': 'supabase.com', 'my-as-life': 'my-as-life',
  // step 3: the database setup
  'Set up your space': 'Zet je ruimte klaar', 'Copy the setup': 'Kopieer de setup', 'below.': 'hieronder.', 'In Supabase, open': 'Open in Supabase',
  'in the menu on the left (or': 'in het menu links (of', 'open it here': 'open het hier', ') and tap': ') en tik op', 'Paste, then tap': 'Plak en tik dan op', '. You should see': '. Je ziet dan',
  'SQL Editor': 'SQL Editor', 'New query': 'New query', 'Run': 'Run', 'Success. No rows returned': 'Success. No rows returned',
  '✓ Copied. Paste it in the SQL Editor and tap Run.': '✓ Gekopieerd. Plak het in de SQL Editor en tik op Run.',
  // step 4: the sign-up email
  'Your sign-up email': 'Je aanmeldmail', 'Supabase sends you an email to confirm your account. Tell it to bring you back to this app:': 'Supabase stuurt je een e-mail om je account te bevestigen. Vertel Supabase dat die mail je terugbrengt naar deze app:',
  '(or': '(of', 'and then': 'en dan', 'Paste this link in': 'Plak deze link in', 'and tap': 'en tik op', 'Copy': 'Kopiëren',
  'Authentication': 'Authentication', 'URL Configuration': 'URL Configuration', 'Site URL': 'Site URL', 'Save changes': 'Save changes',
  '✓ Copied. Paste it in Site URL and tap Save changes.': '✓ Gekopieerd. Plak het in Site URL en tik op Save changes.',
  // step 5: connect
  'Connect this app': 'Verbind deze app', '(the gear) and then': '(het tandwiel) en dan', ': copy the': ': kopieer de', 'Then open': 'Open dan', 'and copy the': 'en kopieer de',
  'key (or the': 'key (of de', 'key). Both are safe to give to the app.': 'key). Beide kun je veilig aan de app geven.', 'Publishable or anon key': 'Publishable- of anon-key', 'Connect': 'Verbinden',
  'Project Settings': 'Project Settings', 'Data API': 'Data API', 'Project URL': 'Project URL', 'API Keys': 'API Keys', 'publishable': 'publishable', 'anon public': 'anon public', 'key': 'key',
  'Checking your project…': 'Je project wordt gecontroleerd…', '✓ Connected. One moment…': '✓ Verbonden. Een moment…',
  'The Project URL looks like https://abcdefgh.supabase.co': 'De Project URL ziet eruit als https://abcdefgh.supabase.co',
  'Paste the whole key: it is a long line of letters and numbers.': 'Plak de hele key: het is een lange regel letters en cijfers.',
  'Supabase does not accept this key. Copy the publishable or anon key again.': 'Supabase accepteert deze key niet. Kopieer de publishable- of anon-key opnieuw.',
  'Your project is there, but the setup is missing. Go back one step and run it first.': 'Je project bestaat, maar de setup ontbreekt. Ga een stap terug en voer die eerst uit.',
  'Could not reach that address. Check the Project URL and your internet.': 'Dat adres is niet bereikbaar. Controleer de Project URL en je internet.',
  '✓ This is the preview: here a new person would connect their own project. Nothing is saved.': '✓ Dit is de preview: hier verbindt een nieuw iemand een eigen project. Er wordt niets bewaard.',
  // the band of the preview (?demo)
  'You are viewing A’s Life as a new user. Nothing here touches your own data.': 'Je bekijkt A’s Life als nieuwe gebruiker. Niets hier raakt je eigen gegevens.', 'Start over': 'Opnieuw beginnen', 'Back to my app': 'Terug naar mijn app',
  // first-run steps: parts, city, spending categories, AI, look, ready
  'Which parts do you want? Tap to switch one off. Hidden parts stay in the menu under More, so nothing is lost.': 'Welke onderdelen wil je? Tik om er een uit te zetten. Verborgen onderdelen blijven in het menu onder Meer, dus er gaat niets verloren.',
  'For the weather on Today, in your calendar and in your morning notification. You can skip this and pick it later in Settings › You.': 'Voor het weer op Vandaag, in je agenda en in je ochtendmelding. Je kunt dit overslaan en later kiezen in Instellingen › Jij.',
  'Search for your city or town': 'Zoek je stad of dorp', 'Type at least two letters.': 'Typ minstens twee letters.', 'Looking it up…': 'Even zoeken…', 'Change': 'Wijzigen',
  'No place found with that name. Check the spelling or try a bigger town nearby.': 'Geen plaats gevonden met die naam. Controleer de spelling of probeer een grotere plaats in de buurt.',
  'Your spending categories': 'Jouw uitgavencategorieën', 'Tap the categories you spend on. They become your envelopes in Finance; add, rename or remove them any time.': 'Tik op de categorieën waar je geld aan uitgeeft. Ze worden je potjes in Financiën; je kunt ze altijd toevoegen, hernoemen of verwijderen.',
  'All of them': 'Allemaal', 'None': 'Geen',
  'Groceries': 'Boodschappen', 'Eating out': 'Uit eten', 'Lunch': 'Lunch', 'Living': 'Wonen', 'Getting around': 'Vervoer', 'Clothing': 'Kleding', 'Beauty': 'Beauty', 'Fun': 'Plezier',
  'Apps': 'Apps', 'Streaming': 'Streaming', 'Health and insurance': 'Zorg en verzekering', 'Saving': 'Sparen', 'Misc': 'Overig', 'Travel': 'Reizen', 'Sport': 'Sport', 'Gifts': 'Cadeaus',
  'A’s Life works fully without AI. With AI on, your own Claude account runs small scheduled tasks that fill in details and sort things for you. You set those up yourself (': 'A’s Life werkt helemaal zonder AI. Met AI aan voert je eigen Claude-account kleine geplande taken uit die details invullen en dingen voor je sorteren. Die zet je zelf klaar (',
  ', part E).': ', deel E).', 'SETUP.md': 'SETUP.md', 'Tap a helper to switch it off. You can change this later in Settings › You.': 'Tik op een hulpje om het uit te zetten. Je kunt dit later aanpassen in Instellingen › Jij.',
  'Fill in details': 'Details invullen', 'Sort the inbox and screenshots': 'Inbox en screenshots sorteren', 'Supermarket deals and meal ideas': 'Supermarktaanbiedingen en maaltijdideeën', 'Beauty deals': 'Beautyaanbiedingen', 'Perfume suggestions': 'Parfumsuggesties',
  'How should it look?': 'Hoe moet het eruitzien?', 'Light or dark': 'Licht of donker', 'Accent colour': 'Accentkleur', 'Automatic': 'Automatisch', 'follows your phone': 'volgt je telefoon',
  'Light': 'Licht', 'always light': 'altijd licht', 'Dark': 'Donker', 'always dark': 'altijd donker', 'Chocolate': 'Chocolade', 'Olive': 'Olijf', 'Old rose': 'Oudroze', 'Navy': 'Marineblauw', 'Terracotta': 'Terracotta',
  'All set! A few ways to start:': 'Helemaal klaar! Zo kun je beginnen:', 'shows your day: meals, drinks, routines and what is next.': 'laat je dag zien: maaltijden, drinken, routines en wat er komt.',
  'The': 'De', 'button adds anything: a recipe, an expense, a piece of clothing.': 'knop voegt alles toe: een recept, een uitgave, een kledingstuk.',
  'holds your menu, names, colours and notifications.': 'bevat je menu, namen, kleuren en meldingen.', 'Every tip in the app shows its sources.': 'Elke tip in de app toont zijn bronnen.',
  'English or Nederlands': 'Engels of Nederlands',
  'sb_publishable_… or eyJ…': 'sb_publishable_… of eyJ…', 'https://abcdefgh.supabase.co': 'https://abcdefgh.supabase.co',
  // icon names read out by screen readers (life.js ICO_LABEL, else the icon's own name)
  'hand': 'hand', 'box': 'doos', 'inbox': 'inbox', 'plug': 'stekker', 'done': 'klaar', 'warning': 'waarschuwing', 'money': 'geld', 'idea': 'idee', 'place': 'plaats', 'As now keeps your app as it is: English, with Dutch for materials and care.': 'Zoals nu houdt je app zoals hij is: Engels, met Nederlands voor materialen en wasvoorschriften.',
  // first-run steps
  'Make it yours': 'Maak het van jou', 'Your parts': 'Jouw onderdelen', 'Your look': 'Jouw stijl', 'Ready': 'Klaar',
  'Welcome! A few small questions and you are in. You can change everything later in Settings.': 'Welkom! Een paar korte vragen en je bent binnen. Je kunt alles later aanpassen in Instellingen.',
  'Your first name': 'Je voornaam', 'For the greeting on Today': 'Voor de begroeting op Vandaag', 'What do you call your app?': 'Hoe noem je je app?', 'My Life': 'Mijn leven'
});
(window.I18N_NL_RX ||= []).push(
  [/^Good (morning|afternoon|evening|night), (.+)$/, (_, p, n) => ({ morning: 'Goedemorgen', afternoon: 'Goedemiddag', evening: 'Goedenavond', night: 'Goedenacht' })[p] + ', ' + n],
  [/^(\d+) to do$/, '$1 te doen'],
  [/^All set, (.+)! A few ways to start:$/, 'Helemaal klaar, $1! Zo kun je beginnen:']
);
Object.assign(window.I18N_NL, {
  // the menu, the tab bar and the + menu
  'Me': 'Ik', 'My day': 'Mijn dag', 'Plan': 'Planning', 'Inbox': 'Inbox', 'Wishes': 'Wensen', 'Money': 'Geld', 'Admin': 'Administratie', 'Day': 'Dag', 'Week': 'Week', 'Month': 'Maand', 'Tomorrow': 'Morgen',
  'Appointment': 'Afspraak', 'Closet piece': 'Kledingstuk', 'Drink': 'Drankje', 'Meal': 'Maaltijd', 'Meals': 'Maaltijden', 'Task': 'Taak', 'Wish': 'Wens', 'Link': 'Link', 'Screenshots': 'Screenshots', 'Find a meal': 'Zoek een maaltijd',
  'Type or paste anything': 'Typ of plak wat je wilt', 'or type: oat milk on list · dentist fri 10:00': 'of typ: havermelk op lijst · tandarts vr 10:00',
  'Search everything': 'Zoek in alles', 'Search everything (/)': 'Zoek in alles (/)',
  // Today (the board)
  'Up next': 'Hierna', 'Later today': 'Later vandaag', 'Checks': 'Nakijken', 'What is next': 'Wat komt er', 'Day, week or month': 'Dag, week of maand',
  'How was your day?': 'Hoe was je dag?', 'How was your day? (evening)': 'Hoe was je dag? (avond)', 'At your wind-down time (30 minutes before your usual bedtime). Opens your evening routine, then How was your day?': 'Op je tijd om tot rust te komen (30 minuten voor je gewone bedtijd). Opent je avondroutine, daarna Hoe was je dag?', 'Check-ins': 'Check-ins', 'At 11:00 and 16:00: mood, energy and stress in three taps': 'Om 11:00 en 16:00: stemming, energie en stress in drie tikken', 'What is still open, tomorrow’s outfit, your evening steps, skincare and supplements. Opens your evening routine': 'Wat nog openstaat, je outfit voor morgen, je avondstappen, huidverzorging en supplementen. Opent je avondroutine',
  'Morning routine': 'Ochtendroutine', 'Afternoon routine': 'Middagroutine', 'Evening routine': 'Avondroutine', 'Morning': 'Ochtend', 'Afternoon': 'Middag', 'Evening': 'Avond',
  'Eaten': 'Gegeten', 'Not planned': 'Niet gepland', 'Pick myself': 'Zelf kiezen', 'Edit board': 'Bord bewerken', 'Pick your city for the weather': 'Kies je stad voor het weer',
  'Add photos to a few pieces and outfit ideas for your day show here.': 'Voeg foto’s toe aan een paar kledingstukken, dan zie je hier outfitideeën voor je dag.',
  'All done today': 'Alles gedaan vandaag', 'Done today': 'Vandaag gedaan', 'Accept': 'Accepteren', 'idea': 'idee', 'Quick fill': 'Snel invullen', 'Go on': 'Verder', 'Late': 'Te laat', 'late': 'te laat', 'skipped': 'overgeslagen',
  'Only the card above is open now.': 'Alleen de kaart hierboven staat nu open.', 'Nothing open now.': 'Nu staat er niets open.', 'Nothing else planned for later today.': 'Verder niets gepland voor later vandaag.',
  'Nothing planned. Add something or just enjoy it.': 'Niets gepland. Voeg iets toe of geniet er gewoon van.', 'All checked. Nothing waits for you.': 'Alles nagekeken. Er wacht niets op je.',
  'A free day': 'Een vrije dag', 'All done for now': 'Alles klaar voor nu', 'Drinks today': 'Drinken vandaag', 'Add a drink': 'Drankje toevoegen', 'All drinks': 'Alle drankjes', 'Soup': 'Soep', 'Taken': 'Ingenomen',
  'No appointments': 'Geen afspraken', "Plan today's meals": 'Plan de maaltijden van vandaag', 'Safe to spend': 'Vrij te besteden', 'Check': 'Controleer', 'your balance first': 'eerst je saldo',
  'breakfast': 'ontbijt', 'lunch': 'lunch', 'snack': 'tussendoortje', 'dinner': 'avondeten', 'meal': 'maaltijd', 'today': 'vandaag', 'calendar': 'agenda', 'Snack': 'Tussendoortje',
  'Something savoury and nourishing': 'Iets hartigs en voedzaams', 'Bread with savoury toppings': 'Brood met hartig beleg', 'Packed lunch': 'Meegenomen lunch',
  'Get up': 'Opstaan', 'Office day': 'Kantoordag', 'Home working day': 'Thuiswerkdag', 'Weekend': 'Weekend', 'Stretch': 'Rekken', '5 minutes, wake up gently': '5 minuten, rustig wakker worden',
  'Supplements and water': 'Supplementen en water', 'Office': 'Kantoor', 'Work': 'Werk', 'Small chore': 'Klein klusje', 'Content batch day': 'Contentdag', 'Make content ahead': 'Maak vooruit content',
  'Training': 'Training', 'Get ready for tomorrow': 'Klaarmaken voor morgen', 'Outfit, lunch and bag': 'Outfit, lunch en tas', 'Week review': 'Weekterugblik', 'Look back and plan next week': 'Kijk terug en plan volgende week',
  'Wind down': 'Tot rust komen', 'Dim the lights, screens away, 2 minutes of journaling': 'Lichten dimmen, schermen weg, 2 minuten dagboek', 'Bedtime': 'Bedtijd', 'Water': 'Water',
  'How was today?': 'Hoe was vandaag?', 'How was your day?': 'Hoe was je dag?', 'mood and energy': 'stemming en energie',
  // icon names read out by screen readers
  'utensils': 'bestek', 'bank': 'bank', 'bell': 'bel', 'clipboard': 'klembord', 'download': 'download', 'gear': 'tandwiel', 'palette': 'palet', 'sun': 'zon',
  // Me
  'Add a profile photo': 'Profielfoto toevoegen', 'Change your profile photo': 'Profielfoto wijzigen', 'Backup': 'Back-up', 'Look back': 'Terugblik', 'Your app': 'Jouw app', 'Your year': 'Jouw jaar',
  'Edit My day': 'Mijn dag bewerken', 'Edit bar': 'Balk bewerken', 'Blocks and order per device, or drag': 'Blokken en volgorde per apparaat, of sleep', 'The buttons at the bottom': 'De knoppen onderaan',
  'Closet, money, food and more': 'Kast, geld, eten en meer', 'Colours, dark mode, text size': 'Kleuren, donkere modus, tekstgrootte', 'Morning, evening, reminders': 'Ochtend, avond, herinneringen',
  'Save a copy of everything, or import': 'Bewaar een kopie van alles, of importeer', 'Sections, sync, connections': 'Onderdelen, sync, koppelingen', 'Stats and reports': 'Statistieken en rapporten',
  'Week · Month · Year': 'Week · Maand · Jaar', 'Where advice comes from': 'Waar adviezen vandaan komen', 'Which parts you use': 'Welke onderdelen je gebruikt',
  // Sections (the warm tiles)
  'What will you wear?': 'Wat trek je aan?', 'add your first pieces': 'voeg je eerste kledingstukken toe', 'Pieces, outfits and wishes': 'Kledingstukken, outfits en wensen',
  'Time for you': 'Tijd voor jezelf', 'All done, glowing': 'Alles klaar, stralend', 'skin, hair and body': 'huid, haar en lichaam', 'Skin, hair, body and more': 'Huid, haar, lichaam en meer',
  'Spending, bills and pots': 'Uitgaven, rekeningen en potjes', 'check your balance': 'controleer je saldo', 'safe today': 'vrij vandaag', 'A quiet spend day': 'Een rustige uitgavendag', 'today, until payday': 'vandaag, tot salarisdag',
  'Recipes, meals and groceries': 'Recepten, maaltijden en boodschappen', 'Dinner tonight': 'Avondeten vanavond', 'all chores done': 'alle klusjes gedaan', 'Chores, plants and moving': 'Huishouden, planten en verhuizen',
  'Film something fun': 'Film iets leuks', 'your next post': 'je volgende post', 'ideas, posts and deals': 'ideeën, posts en deals', 'Posts, ideas and deals': 'Posts, ideeën en deals',
  'Dream a little': 'Droom een beetje', 'tech, home and more': 'tech, huis en meer', 'Tech, home and more': 'Tech, huis en meer', 'next: none planned': 'volgende: niets gepland',
  'checked in today': 'vandaag ingecheckt', 'check-in tonight': 'vanavond inchecken', 'Nice, you checked in': 'Fijn, je hebt ingecheckt', 'see you tomorrow': 'tot morgen', 'a calm check-in tonight': 'vanavond rustig inchecken',
  'All calm': 'Alles rustig', 'in the next two months': 'in de komende twee maanden', 'nothing due soon': 'niets binnenkort',
  // sign-in
  'Sign in once on this device. Everything syncs between your phone, tablet and computer.': 'Log één keer in op dit apparaat. Alles synct tussen je telefoon, tablet en computer.',
  'Your own space is ready. Make your account: this email and password only work in your own project.': 'Je eigen ruimte staat klaar. Maak je account: dit e-mailadres en wachtwoord werken alleen in je eigen project.',
  'Sign in or create an account': 'Inloggen of een account maken', 'Create account': 'Account maken', 'Sign in': 'Inloggen', 'Email': 'E-mail', 'Password': 'Wachtwoord', 'Password (at least 8 characters)': 'Wachtwoord (minstens 8 tekens)',
  'Create my account': 'Maak mijn account', 'Use a different project': 'Ander project gebruiken', 'New here? Make your own A’s Life': 'Nieuw hier? Maak je eigen A’s Life', 'A’s Life': 'A’s Life',
  'Pick a password of at least 8 characters.': 'Kies een wachtwoord van minstens 8 tekens.', 'Making your account…': 'Je account wordt gemaakt…', 'Signing in…': 'Bezig met inloggen…',
  'Almost there: open the email from Supabase and tap the link, then come back and sign in.': 'Bijna klaar: open de e-mail van Supabase en tik op de link. Kom daarna terug en log in.',
  "That email and password don't match.": 'Dat e-mailadres en wachtwoord horen niet bij elkaar.', "That email and password don't match. Check them in Supabase → Authentication → Users.": 'Dat e-mailadres en wachtwoord horen niet bij elkaar. Controleer ze in Supabase → Authentication → Users.',
  'Almost there': 'Bijna klaar', 'This copy of A’s Life isn\'t connected to your Supabase project yet. Fill in your project address and publishable key in': 'Deze kopie van A’s Life is nog niet verbonden met je Supabase-project. Vul je projectadres en publishable key in', 'config.js': 'config.js', ', then upload it again.': ' in en upload het bestand opnieuw.',
  'Copying did not work here.': 'Kopiëren lukte hier niet.', 'Open the setup': 'Open de setup', ', select all and copy it.': ', selecteer alles en kopieer het.',
  // Settings
  'You': 'Jij', 'Look': 'Uiterlijk', 'Arrange': 'Ordenen', 'Search settings': 'Zoek in instellingen', 'Settings groups': 'Groepen in instellingen', 'Search for a name': 'Zoek op naam',
  'Account, sync & backup': 'Account, sync en back-up', 'Menu, notifications and your account': 'Menu, meldingen en je account', 'Names and icons': 'Namen en iconen',
  'Give every section your own name and tap an icon to pick another': 'Geef elk onderdeel je eigen naam en tik op een icoon om een ander te kiezen',
  'Give every section your own name and tap an icon to pick another. The menu, page titles and Settings use it on all your devices. Leave it empty for the standard name.': 'Geef elk onderdeel je eigen naam en tik op een icoon om een ander te kiezen. Het menu, de paginatitels en Instellingen gebruiken die op al je apparaten. Laat het leeg voor de standaardnaam.',
  'For the weather on Today, in the calendar and in your morning notification. No city yet: search for yours below.': 'Voor het weer op Vandaag, in de agenda en in je ochtendmelding. Nog geen stad: zoek de jouwe hieronder.',
  'For the weather on Today, in the calendar and in your morning…': 'Voor het weer op Vandaag, in de agenda en in je ochtend…',
  'Off: the app hides everything that waits for an AI helper. Your own lists and the free reading on your phone keep working.': 'Uit: de app verbergt alles wat op een AI-hulpje wacht. Je eigen lijsten en het gratis uitlezen op je telefoon blijven werken.',
  // the closet piece form (from the + menu)
  'Add a piece': 'Kledingstuk toevoegen', 'Add to closet': 'Aan kast toevoegen', 'Add photo': 'Foto toevoegen', 'Add PDF or photo': 'PDF of foto toevoegen', 'Choose a photo': 'Kies een foto', 'Use photo': 'Foto gebruiken',
  'Paste a product link': 'Plak een productlink', 'Fill in': 'Invullen', 'Photo, brand, colour and price fill in from the shop page.': 'Foto, merk, kleur en prijs vullen zich in vanaf de winkelpagina.',
  'Step by step instead': 'Liever stap voor stap', 'Edit this form': 'Dit formulier aanpassen', 'Choices': 'Keuzes',
  'Photos · the first is the main photo in your closet': 'Foto’s · de eerste is de hoofdfoto in je kast', 'Tap a photo to label it, make it the main one or remove it.': 'Tik op een foto om er een label bij te zetten, hem hoofdfoto te maken of weg te halen.',
  'Lay the piece flat or hang it against a plain wall. On iPhone or iPad you can take the photo right here.': 'Leg het kledingstuk plat of hang het tegen een effen muur. Op een iPhone of iPad maak je de foto hier meteen.',
  'Already cut out? Touch and hold the piece in the Photos app, choose Share, then Save Image. Pick that saved image here.': 'Al uitgeknipt? Houd het kledingstuk ingedrukt in de Foto’s-app, kies Deel en dan Bewaar afbeelding. Kies die bewaarde afbeelding hier.',
  'Or use a photo from the web': 'Of gebruik een foto van internet', 'https://': 'https://', 'https://… link to the image': 'https://… link naar de afbeelding',
  'On a shop page, touch and hold the product photo (or right-click it), choose Copy image address and paste it here.': 'Houd op een winkelpagina de productfoto ingedrukt (of klik er met rechts op), kies Kopieer afbeeldingsadres en plak het hier.',
  'Name': 'Naam', 'Category': 'Categorie', 'Type': 'Type', 'Tops': 'Tops', 'Model / style': 'Model / stijl', 'Model or style': 'Model of stijl', 'Article number': 'Artikelnummer', 'Price': 'Prijs',
  'Original price': 'Oorspronkelijke prijs', 'Original price (€)': 'Oorspronkelijke prijs (€)', 'Price paid (€)': 'Betaalde prijs (€)', 'before any sale': 'vóór korting', "Don't know the price": 'Prijs onbekend',
  'Bought on': 'Gekocht op', 'Bought on or on wishlist since': 'Gekocht op of op verlanglijst sinds', 'Pick a date': 'Kies een datum', 'Worn before adding': 'Al gedragen vóór toevoegen',
  'One less': 'Eén eraf', 'One more': 'Eén erbij', 'Five more': 'Vijf erbij', 'Colours': 'Kleuren', 'Fit': 'Pasvorm', 'Texture': 'Textuur', 'Print': 'Print', 'Care': 'Verzorging', 'Tags': 'Tags', 'Notes': 'Notities',
  'Status': 'Status', 'In my closet': 'In mijn kast', 'Where is it': 'Waar is het', 'How you got it': 'Hoe je het kreeg', 'Shop link': 'Winkellink', 'Shop or store name': 'Naam van webshop of winkel', 'Proof of purchase': 'Aankoopbewijs',
  'or paste a link to the receipt or order (https://…)': 'of plak een link naar de bon of bestelling (https://…)', 'from the label or shop page': 'van het label of de winkelpagina',
  'e.g. Cream cable-knit jumper': 'bijv. Crèmekleurige kabeltrui', 'e.g. Jumper, wide-leg jeans': 'bijv. Trui, wijde jeans', 'e.g. Vomero 5, Samba OG': 'bijv. Vomero 5, Samba OG', 'e.g. Zara, Vinted, a vintage store': 'bijv. Zara, Vinted, een vintagewinkel'
});
{
  const T = s => (window.t ? window.t(s) : s), AMT = '([−-]?€\\s?[\\d.,]+|€•••)';
  const SLOT = { breakfast: 'het ontbijt', lunch: 'de lunch', dinner: 'het avondeten', snack: 'een tussendoortje' };
  const INCL = { skincare: 'huidverzorging', supplements: 'supplementen', oil: 'olie', habits: 'gewoontes', plants: 'planten', chores: 'huishouden' };
  const incl = l => l.split(', ').map(x => INCL[x] || x).join(', ');
  const pl = (n, one, many) => n + ' ' + (n === '1' ? one : many);
  // the labels of the closet form that the "More" fold lists ("Type, Brand, Model or style, …")
  const CL = ['New, secondhand or gift', 'Bought on or on wishlist since', 'Material percentages', 'Material details', 'Why do I want it', 'Worn before adding', 'Proof of purchase', 'Original price', 'Article number', 'Model or style',
    'Where bought', 'Where is it', 'Shop link', 'Condition', 'Occasion', 'Category', 'Material', 'Colours', 'Texture', 'Season', 'Status', 'Brand', 'Price', 'Print', 'Notes', 'Name', 'Type', 'Size', 'Shop', 'Care', 'Tags', 'Fit'].join('|');
  window.I18N_NL_RX.push(
    // Today
    [/^(\d+) of (\d+) done today$/, '$1 van $2 gedaan vandaag'], [/^(\d+) left today$/, 'nog $1 vandaag'],
    [/^(\d+) of (\d+) · incl\. (.+)$/, (_, a, b, l) => `${a} van ${b} · met ${incl(l)}`],
    [/^((?:skincare|supplements|oil|habits|plants|chores)(?:, (?:skincare|supplements|oil|habits|plants|chores))*) inside$/, (_, l) => 'met ' + incl(l)],
    [/^(\d+) of (\d+) glasses$/, '$1 van $2 glazen'], [/^(\d+) of (\d+)$/, '$1 van $2'], [/^(\d+) done$/, '$1 klaar'], [/^(\d+) steps?$/, (_, n) => pl(n, 'stap', 'stappen')],
    [/^(\d+) min$/, '$1 min'], [/^(\d+) h(?: (\d+) min)?$/, (_, h, m) => `${h} u${m ? ' ' + m + ' min' : ''}`],
    [/^(\d{1,2}:\d{2}) to (\d{1,2}:\d{2})$/, '$1 tot $2'], [/^([\d.]+) hours of sleep until (\d{1,2}:\d{2})$/, '$1 uur slaap tot $2'],
    [/^(Now|Next)((?: · \d{1,2}:\d{2})?) · (Morning|Afternoon|Evening)$/, (_, w, h, p) => (w === 'Now' ? 'Nu' : 'Straks') + h + ' · ' + T(p)],
    [/^(Breakfast|Lunch|Dinner|Snack) · (.+)$/, (_, s, r) => T(s) + ' · ' + T(r)],
    [/^Find a meal for (breakfast|lunch|dinner|snack)$/, (_, s) => 'Zoek een maaltijd voor ' + SLOT[s]],
    [/^Another idea for (breakfast|lunch|dinner|snack)$/, (_, s) => 'Ander idee voor ' + SLOT[s]],
    [/^Open (Breakfast|Lunch|Dinner|Snack|Water|(?:Morning|Afternoon|Evening) routine)$/, (_, x) => T(x) + ' openen'],
    [/^Mark (.+) done$/, (_, x) => T(x) + ' afvinken'], [/^Show (\d+) more$/, 'Toon nog $1'],
    [/^(\d+) things, card by card · about (\d+) min$/, '$1 dingen, kaart voor kaart · ongeveer $2 min'],
    [new RegExp('^' + AMT + ' until payday · (\\d+) days?$'), (_, a, n) => `${a} tot salarisdag · ${pl(n, 'dag', 'dagen')}`],
    // Settings › Names and icons
    [/^Name for (.+)$/, (_, n) => 'Naam voor ' + T(n)], [/^Pick an icon for (.+)$/, (_, n) => 'Kies een icoon voor ' + T(n)],
    // Sections (the warm tiles)
    [/^(\d+) pieces to play with$/, (_, n) => pl(n, 'kledingstuk', 'kledingstukken') + ' om mee te spelen'], [/^(\d+) pieces · (\d+) worn$/, (_, n, w) => `${pl(n, 'kledingstuk', 'kledingstukken')} · ${w} gedragen`],
    [/^(\d+) products? to enjoy$/, (_, n) => pl(n, 'product', 'producten') + ' om van te genieten'],
    [/^(Morning|Afternoon|Evening) glow-up$/, (_, p) => ({ Morning: 'Ochtend', Afternoon: 'Middag', Evening: 'Avond' })[p] + '-glow-up'],
    [/^(\d+) little steps? (tonight|to go)$/, (_, n, w) => pl(n, 'klein stapje', 'kleine stapjes') + (w === 'tonight' ? ' vanavond' : ' te gaan')],
    [/^(morning|afternoon|evening) routine finished$/, (_, p) => ({ morning: 'ochtend', afternoon: 'middag', evening: 'avond' })[p] + 'routine klaar'],
    [/^(morning|afternoon|evening) routine · (\d+) of (\d+)$/, (_, p, a, b) => ({ morning: 'ochtend', afternoon: 'middag', evening: 'avond' })[p] + `routine · ${a} van ${b}`],
    [new RegExp('^' + AMT + ' to enjoy$'), '$1 om van te genieten'], [new RegExp('^' + AMT + ' over for today$'), '$1 te veel voor vandaag'],
    [/^(\d+) chores? today$/, (_, n) => pl(n, 'klusje', 'klusjes') + ' vandaag'],
    [/^(Post|post) (today|tomorrow|in \d+ days)((?: \d{1,2}:\d{2})?)$/, (_, p, d, h) => (p === 'Post' ? 'Post ' : 'post ') + d.replace('today', 'vandaag').replace('tomorrow', 'morgen').replace(/in (\d+) days/, 'over $1 dagen') + h],
    [/^(\d+) ideas? waiting$/, (_, n) => n === '1' ? '1 idee wacht' : n + ' ideeën wachten'], [/^(\d+) ideas? to film$/, (_, n) => pl(n, 'idee', 'ideeën') + ' om te filmen'],
    [/^(\d+) little dreams?$/, (_, n) => pl(n, 'klein droompje', 'kleine droompjes')], [/^(\d+) other wish(?:es)?$/, (_, n) => pl(n, 'andere wens', 'andere wensen')],
    [/^(\d+) things? to sort$/, (_, n) => pl(n, 'ding', 'dingen') + ' te regelen'], [/^(\d+) due · (\d+) documents?$/, (_, a, n) => `${a} verloopt · ${pl(n, 'document', 'documenten')}`],
    [/^(?!.*\d)(.+) tonight$/, (_, x) => T(x) + ' vanavond'], [/^(?!.*\d)(.+) on top$/, '$1 bovenaan'],
    // the closet form: the fields in the "More" fold
    [new RegExp(`^(?:(?:${CL})(?:, (?=\\S)|…?$))+$`), s => s.replace(new RegExp(`(^|, )(${CL})(?=, |…|$)`, 'g'), (_, a, l) => a + T(l))]
  );
}

