/* Dutch for the shell: menu, Today, Settings, sign-in, the welcome and the first-run steps.
   Format: 'English exactly as it shows (without the spaces around it)': 'Nederlands'. A text split by bold or a link is
   several pieces: translate each piece. Patterns for text with numbers or names go in I18N_NL_RX as [/regex/, 'replacement'].
   Find what is missing: open ?demo in Dutch and run I18N_MISSING() in the console. */
Object.assign((window.I18N_NL ||= {}), {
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
