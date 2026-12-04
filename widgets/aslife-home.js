// version 11 (Dec 2026)
// A's Life on your home screen: a Scriptable widget (large). Add it twice:
// Widget Parameter "top" = vision board, your day, now and next, your numbers
// Widget Parameter "bottom" = tonight's dinner, your outfit, your 3 latest cards, Wallet and quick buttons
// The tall widget (or Parameter "full") shows both parts in one.
// The first time you run it in Scriptable it asks for your OFFERS_TOKEN once and keeps it in the iPhone Keychain.

const CARDS = ['Kruidvat', 'Etos', 'HEMA', 'Douglas', 'Action', 'de Bijenkorf']; // the cards to choose from, the 3 used last show
const APP = 'https://andriettaaa.github.io/a-s-life/';
const API = 'https://lrmfsuqbewrelpeozneg.supabase.co/functions/v1/offers';
const KEY = 'aslife_offers_token';
const C = { bg: '#F3EEE8', card: '#FFFCF8', ink: '#2B1E16', muted: '#7A6656', brown: '#6B4226', brown2: '#A8673D', gold: '#E8B84A' };
const col = (h, a = 1) => new Color(/^#?[0-9a-f]{6}$/i.test(String(h || '')) ? String(h).replace('#', '') : '6B4226', a);
// Clear and Tinted home screens keep only how see-through things are: so every block is soft (see-through) and all text is solid, then it reads in every mode
const SOFT = 0.5, TINT = 0.16;
const part = (args.widgetParameter || 'top').trim().toLowerCase();
// the large widget's size on this iPhone, so tiles fill the width and blocks fill the height
const SW = Math.round(Device.screenSize().width);
// the large widget's width per iPhone screen width (points); measured on her screenshots for 402
const WTAB = { 320: 292, 375: 329, 390: 338, 393: 338, 402: 346, 414: 360, 428: 364, 430: 364, 440: 376 };
let WW = WTAB[SW] || Math.round(SW * 0.86);
let WH = Math.round(WW * 1.047);
// the tall widget (the extra size next to Large): everything in one, top and bottom
const FAM = String(config.widgetFamily || ''), TALL = /extraLarge|Portrait|tall/i.test(FAM) || part === 'full';
if (TALL) WH = Math.round(WW * 1.615) + 16; // measured on her screenshots
const IN = WW - 24, Q4 = (IN - 15) / 4, Q3 = (IN - 10) / 3, QB = (IN - 17) / 6; // exact widths, so every row ends on the same line
// height of the bottom part when both parts share one tall widget (the dinner row is lower without a dinner)
const BOTH = () => (d?.dinner ? 66 : 38) + Q4 + 40 + 46 + 21;

async function token() {
  if (Keychain.contains(KEY)) return Keychain.get(KEY);
  if (config.runsInWidget) return null;
  const a = new Alert(); a.title = "A's Life"; a.message = 'Paste your OFFERS_TOKEN once. It stays in the Keychain of this iPhone.';
  a.addSecureTextField('OFFERS_TOKEN'); a.addAction('Save'); a.addCancelAction('Cancel');
  if (await a.present() === -1) return null;
  const t = a.textFieldValue(0).trim(); if (t) Keychain.set(KEY, t); return t;
}
const fm = FileManager.local(), dir = fm.documentsDirectory();
async function snapshot(t) {
  const cache = fm.joinPath(dir, 'aslife-widget.json');
  try {
    const r = new Request(API); r.method = 'POST'; r.headers = { 'Content-Type': 'application/json', 'x-offers-token': t || '' };
    r.body = JSON.stringify({ token: t, action: 'scanlist', kinds: ['widget'] }); r.timeoutInterval = 15;
    const j = await r.loadJSON(), code = r.response?.statusCode;
    if (code === 403 || code === 401) return { err: 'token' };
    const w = (j.items || [])[0]; if (w) { fm.writeString(cache, JSON.stringify(w.data)); return w.data; }
    if (j.error) return { err: String(j.error) };
  } catch (e) { console.log(e); }
  return fm.fileExists(cache) ? JSON.parse(fm.readString(cache)) : null;
}
async function img(url) {
  if (!url) return null; const f = fm.joinPath(dir, 'aslife-' + url.replace(/[^a-z0-9]/gi, '').slice(-60));
  if (fm.fileExists(f)) return fm.readImage(f);
  try { const i = await new Request(url).loadImage(); fm.writeImage(f, i); return i; } catch { return null; }
}
const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
function text(st, s, size, color = C.ink, weight = 'semibold') { const t = st.addText(String(s)); t.font = weight === 'bold' ? Font.boldSystemFont(size) : weight === 'regular' ? Font.systemFont(size) : Font.semiboldSystemFont(size); t.textColor = col(color); t.lineLimit = 1; return t; }
function box(parent, bg, r = 14, pad = 8, a = SOFT) { const s = parent.addStack(); s.backgroundColor = col(bg, a); s.cornerRadius = r; s.setPadding(pad, 12, pad, 12); return s; }
const ic = (n, size = 15, color = C.brown) => { const s = SFSymbol.named(n); s.applyFont(Font.systemFont(size)); return { img: s.image, color }; };

const w = new ListWidget(); w.backgroundColor = col(C.bg); w.setPadding(12, 12, 12, 12); w.url = APP + '#overview';
let t = await token(), d = await snapshot(t);
// a token that is not accepted: ask again when the script runs in the app
if (d?.err === 'token' && !config.runsInWidget) { Keychain.remove(KEY); t = await token(); d = await snapshot(t); }
if (d?.err) { text(w, "A's Life", 16, C.ink, 'bold'); w.addSpacer(4); text(w, d.err === 'token' ? 'Your token is not accepted. Open Scriptable and run A\'s Life to paste it again.' : 'Could not load: ' + d.err, 12, C.muted, 'regular').lineLimit = 3; d = 'shown'; }
if (d === 'shown') {}
else if (!d) { text(w, "A's Life", 16, C.ink, 'bold'); w.addSpacer(4); text(w, t ? 'Open the app once to fill this widget.' : 'Run this script in Scriptable once to add your token.', 12, C.muted, 'regular'); }
else {
  const safe = async f => { try { await f(); } catch (e) { text(w, 'Could not draw this part: ' + (e.message || e), 11, C.muted, 'regular').lineLimit = 3; } };
  if (TALL) { await safe(() => drawTop(w, WH - BOTH() - 8)); w.addSpacer(8); await safe(() => drawBottom(w)); }
  else if (part === 'bottom') await safe(() => drawBottom(w));
  else await safe(() => drawTop(w, WH));
}
async function drawTop(w, WH) {
  const now = new Date(), min = now.getHours() * 60 + now.getMinutes(), open = (d.items || []).filter(x => !x.done);
  const started = open.filter(x => x.min != null && x.min <= min + 15 && x.min >= min - 180), cur = started[started.length - 1] || open.find(x => x.min != null && x.min > min) || null;
  const next = open.filter(x => x !== cur && x.min != null && x.min > (cur?.min ?? min)).slice(0, 4);
  const done = (d.items || []).filter(x => x.done).length, all = (d.items || []).length;
  // greeting on top, then the vision board, which takes the height the rest leaves
  const day = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase();
  const hello = now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';
  const gr = w.addStack(); gr.setPadding(0, 12, 0, 12); gr.centerAlignContent(); const gl = gr.addStack(); gl.layoutVertically(); text(gl, day, 9, C.muted, 'bold'); text(gl, hello, 17, C.ink, 'bold'); 
  w.addSpacer(6);
  const rowsH = next.length ? next.length * 17 + (next.length - 1) * 5 + 12 : 0, VH = Math.max(70, WH - 24 - 36 - 6 - 46 - rowsH - 44 - 7 - 6 - (next.length ? 6 : 0) - 6);
  const vi = await img(d.vision);
  if (vi) { const dc = new DrawContext(); dc.size = new Size(IN * 2, VH * 2); dc.opaque = false; const ww = IN * 2, sc = Math.max(ww / vi.size.width, VH * 2 / vi.size.height), iw = vi.size.width * sc, hh = vi.size.height * sc; dc.drawImageInRect(vi, new Rect((ww - iw) / 2, (VH * 2 - hh) / 2, iw, hh));
    // a normal image (not a background) also shows on Clear and Tinted home screens
    const im = w.addImage(dc.getImage()); im.imageSize = new Size(IN, VH); im.cornerRadius = 16; im.url = APP + '#plan/mind'; }
  else { const v = box(w, C.card, 16, 10); v.size = new Size(IN, VH); }
  w.addSpacer(7);
  // now
  const n = box(w, C.brown, 14, 8, TINT); n.size = new Size(IN, 46); n.centerAlignContent();
  const nl = n.addStack(); nl.layoutVertically(); text(nl, cur ? `NOW${cur.min != null ? ' · ' + hm(cur.min) : ''}` : 'NOTHING OPEN', 9, C.brown, 'bold'); text(nl, cur ? cur.t : 'Enjoy your day', 15, C.ink, 'bold'); n.addSpacer();
  w.addSpacer(6);
  // up next
  if (next.length) { const r = box(w, C.card, 12, 6); r.layoutVertically(); r.size = new Size(IN, 0); next.forEach((x, i) => { const row = r.addStack(); row.centerAlignContent(); text(row, x.t, 13, C.ink, 'regular'); row.addSpacer(); text(row, x.min != null ? hm(x.min) : 'today', 12, C.muted, 'regular'); if (i < next.length - 1) r.addSpacer(5); }); w.addSpacer(6); }
  w.addSpacer();
  // numbers
  const m = w.addStack(); const tiles = [[d.safe || '–', 'safe today', C.card], [d.drinks || '–', 'drinks', C.card], [d.cycle ? 'Day ' + d.cycle.day : '–', d.cycle?.phase || 'cycle', C.gold, 0.45], [d.appt ? new Date(d.appt.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '–', d.appt?.what || 'no plans', C.card]];
  tiles.forEach(([b, s, bg, a], i) => { const c = box(m, bg, 11, 6, a ?? SOFT); c.layoutVertically(); c.size = new Size(Q4, 44); text(c, b, 14, C.ink, 'bold'); text(c, s, 9, C.muted, 'regular'); if (i < 3) m.addSpacer(5); });
}
async function drawBottom(w) {
  // tonight
  if (d.dinner) { const r = box(w, C.card, 14, 0); r.setPadding(0, 0, 0, 12); r.size = new Size(IN, 66); r.centerAlignContent(); r.url = APP + '#kitchen/today'; const p = await img(d.dinner.photo); if (p) { const im = r.addImage(p); im.imageSize = new Size(96, 66); im.applyFillingContentMode(); } r.addSpacer(10); const l = r.addStack(); l.layoutVertically(); text(l, 'TONIGHT', 9, C.muted, 'bold'); text(l, d.dinner.name, 13, C.ink, 'bold'); text(l, [d.dinner.time, d.dinner.mins ? d.dinner.mins + ' min' : ''].filter(Boolean).join(' · ') || 'dinner', 10, C.muted, 'regular'); r.addSpacer(); }
  else { const r = box(w, C.card, 14, 10); r.size = new Size(IN, 38); r.centerAlignContent(); r.url = APP + '#kitchen/today'; text(r, 'No dinner planned yet · tap to plan', 12, C.muted, 'regular'); r.addSpacer(); }
  w.addSpacer(7);
  // outfit
  const o = w.addStack(); o.url = APP + '#closet';
  const ph = d.outfit?.photos || []; for (let i = 0; i < 4; i++) { const c = o.addStack(); c.backgroundColor = col(C.card, SOFT); c.cornerRadius = 11; c.size = new Size(Q4, Q4); c.centerAlignContent(); const p = await img(ph[i]); if (p) { const im = c.addImage(p); im.imageSize = new Size(Q4 - 10, Q4 - 10); } if (i < 3) o.addSpacer(5); }
  w.addSpacer(7);
  // the 3 cards you used last
  const cards = (d.cards || []).filter(c => CARDS.some(n => n.toLowerCase() === String(c.name).toLowerCase())).slice(0, 3);
  const cr = w.addStack(); cards.forEach((c, i) => { const s = box(cr, c.color || C.brown, 11, 9, 0.2); s.size = new Size(Q3, 40); s.url = APP + '#money/cards?open=' + c.id; text(s, c.name, 12, /^#?(f|e)/i.test(c.color || '') ? C.ink : (c.color || C.brown), 'bold'); s.addSpacer(); if (i < cards.length - 1) cr.addSpacer(5); });
  w.addSpacer(7);
  // Wallet and quick buttons
  const q = w.addStack(); const wl = box(q, C.brown, 12, 10, TINT); wl.size = new Size(QB * 2, 46); wl.centerAlignContent(); wl.url = APP + '#money/cards'; text(wl, 'Wallet', 13, C.brown, 'bold'); q.addSpacer(5);
  [['creditcard', 'Spend', 'do=spend'], ['link', 'Link', 'do=link'], ['cup.and.saucer', 'Drink', 'do=drink'], ['heart', 'Wish', 'do=wish']].forEach(([sym, l, a], i) => { const b = box(q, C.card, 12, 5); b.size = new Size(QB, 46); b.setPadding(6, 2, 6, 2); b.layoutVertically(); b.url = APP + '#' + a;
    const r1 = b.addStack(); r1.addSpacer(); const x = ic(sym, 13); const im = r1.addImage(x.img); im.tintColor = col(C.brown); im.imageSize = new Size(15, 15); r1.addSpacer(); b.addSpacer(3);
    const r2 = b.addStack(); r2.addSpacer(); text(r2, l, 9, C.brown, 'bold'); r2.addSpacer(); if (i < 3) q.addSpacer(4); });
}
if (config.runsInWidget) Script.setWidget(w); else if (TALL && w.presentExtraLarge) await w.presentExtraLarge(); else await w.presentLarge();
Script.complete();
