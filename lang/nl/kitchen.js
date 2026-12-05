/* Dutch for Kitchen: recipes, meal plan, food log, drinks, pantry, groceries, deals, gear and shops. Same format as lang/nl/shell.js: 'English exactly as it shows': 'Nederlands'; patterns in I18N_NL_RX. */
Object.assign((window.I18N_NL ||= {}), {
  'Recipes': 'Recepten',
  'Meal plan': 'Maaltijdplan',
  'Food log': 'Eetlog',
  'Drinks': 'Drinken',
  'Cooking log': 'Kooklog',
  'Pantry': 'Voorraad',
  'Groceries': 'Boodschappen',
  'Deals': 'Aanbiedingen',
  'Gear': 'Spullen',
  'Shops': 'Winkels',
  'Breakfast': 'Ontbijt',
  'Dinner': 'Avondeten',
  'What did you eat?': 'Wat at je?'
});
(window.I18N_NL_RX ||= []).push(
  [/^What did you eat at (.+)\?$/, 'Wat at je bij $1?']
);
