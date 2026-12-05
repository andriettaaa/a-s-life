/* Dutch for the closet, wishlist, outfits, trips and closet stats. Same format as lang/nl/shell.js: 'English exactly as it shows': 'Nederlands'; patterns in I18N_NL_RX. */
Object.assign((window.I18N_NL ||= {}), {
  'Wishlist': 'Verlanglijst',
  'Outfits': 'Outfits',
  'Trips': 'Reizen',
  'Stats': 'Statistieken',
  'Colour': 'Kleur',
  'Brand': 'Merk',
  'Size': 'Maat',
  'Material': 'Materiaal',
  'Season': 'Seizoen',
  'Occasion': 'Gelegenheid',
  'Condition': 'Staat',
  'Where bought': 'Waar gekocht',
  'Officewear': 'Kantoorkleding',
  'Going out': 'Uitgaan',
  'Spring': 'Lente',
  'Summer': 'Zomer',
  'Autumn': 'Herfst',
  'Trousers': 'Broek',
  'Skirt': 'Rok',
  'Coat': 'Jas'
});
(window.I18N_NL_RX ||= []).push(
  [/^(\d+) pieces?$/, (_, n) => n + (n === '1' ? ' stuk' : ' stuks')]
);
