/* A's Life, the shell of the redesign (DESIGN.md › Whole-app redesign, her choices):
   - the bottom bar on phone and iPad: Board, two places she picks, the round +, one more place she picks (Plan, Inbox and Sections to start)
   - the same places on top of the side bar on a laptop
   - Search and Me (her initial) top right
   - the Sections page (a photo card per part), the Me page and the + sheet
   index.html hands over what this needs as window.ASL; life.js gives the summaries per part (LIFE.secCard). */
window.RDSHELL = (() => {
'use strict';
const A = () => window.ASL;
const LF = () => window.LIFE;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = n => LF()?.icon?.(n) || '';
const SVG = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const DOTS = SVG([5, 12, 19].flatMap(y => [5, 12, 19].map(x => `<circle cx="${x}" cy="${y}" r="1.9" fill="currentColor"/>`)).join(''));
// My day: the icon follows the time of day (5 Dec 2026): sunrise, sun, sunset, moon
const DAY_IC = { rise: '<path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 4v4M4.9 10.1l1.4 1.4M19.1 10.1l-1.4 1.4M9.5 6.5 12 4l2.5 2.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  set: '<path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 4v4M4.9 10.1l1.4 1.4M19.1 10.1l-1.4 1.4M9.5 5.5 12 8l2.5-2.5M5 21.5h14"/>',
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>' };
const dayPart = () => { const h = new Date().getHours(); return h >= 5 && h < 11 ? 'rise' : h >= 11 && h < 17 ? 'sun' : h >= 17 && h < 21 ? 'set' : 'moon'; };
const BOARD_IC = () => SVG('<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + DAY_IC[dayPart()] + '</g>');
// when the part of the day changes while the app is open, the icon follows within a minute
let dayPartNow = dayPart();
setInterval(() => { const p = dayPart(); if (p === dayPartNow) return; dayPartNow = p; document.querySelectorAll('[data-rdgo="board"] svg').forEach(s => { s.outerHTML = BOARD_IC(); }); }, 60000);
const PLUS = SVG('<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>');
const CHEV = '<span class="rdme-chev" aria-hidden="true">›</span>';

/* ---------- the places in the bar ---------- */
// pages of Life that belong to Care (Body › Care and its parts)
const CARE_RE = /^(care\/(overview|skin|skinmonth|diary|hair|nails|bodycare|cycle|sleep|health|supplements|perfume|beauty|routines|bdeals|skinres|skinstats)|body\/(today|clean|stats))$/;
const PLAN_RE = /^plan\/(week|month|day|weekplan|calendar)$/;
const SLOTS = {
  plan: { l: 'Plan', i: () => ic('calendar'), go: () => A().go('plan/week'), on: v => PLAN_RE.test(v) },
  inbox: { l: 'Inbox', i: () => ic('inbox'), go: () => A().go('wish/inbox'), on: v => v === 'wish/inbox', n: () => LF()?.inboxCount?.() || 0 },
  sections: { l: 'Sections', i: () => DOTS, go: () => A().go('sections'), on: v => v === 'sections' },
  closet: { l: 'Closet', i: () => ic('hanger'), go: () => A().openSection('closet'), on: v => A().secOf(v) === 'closet', n: () => A().closet().inbox },
  kitchen: { l: 'Kitchen', i: () => ic('pot'), go: () => A().openSection('kitchen'), on: v => A().secOf(v) === 'kitchen' },
  money: { l: 'Money', i: () => ic('wallet'), go: () => A().openSection('money'), on: v => A().secOf(v) === 'money' },
  care: { l: 'Care', i: () => ic('lotion'), go: () => A().go('care/overview'), on: v => CARE_RE.test(v) }
};
const PICKS = ['plan', 'inbox', 'sections', 'closet', 'kitchen', 'money', 'care'];
const DEF_BAR = ['plan', 'inbox', 'sections'];
// her three places (saved in prefs, the same on every device); Board and + never move
const barKeys = () => { const b = (A()?.S.prefs.bar || []).filter(k => SLOTS[k]); return b.length === 3 && new Set(b).size === 3 ? b : DEF_BAR; };
const badge = n => n ? `<i class="badge rdb-n">${n > 99 ? '99+' : n}</i>` : '';
const anyOn = v => v === 'overview' || barKeys().some(k => SLOTS[k].on(v));
function slotBtn(k, v) {
  const s = SLOTS[k], n = s.n?.() || 0;
  // a page reached from Sections that has no place of its own in the bar lights up Sections
  const on = s.on(v) || (k === 'sections' && !anyOn(v) && !['me', 'settings'].includes(v));
  return `<button type="button" data-rdgo="${k}" aria-current="${on ? 'page' : 'false'}"><span class="rdb-ic">${s.i()}${badge(n)}</span><span class="rdb-l">${esc(s.l)}</span></button>`;
}
function bar() {
  const v = A().S.view, [a, b, c] = barKeys();
  return `<button type="button" data-rdgo="board" aria-current="${v === 'overview' ? 'page' : 'false'}"><span class="rdb-ic">${BOARD_IC()}</span><span class="rdb-l">My day</span></button>${slotBtn(a, v)}<button type="button" class="rdb-add" data-rdadd aria-label="Add"><span>${PLUS}</span></button>${slotBtn(b, v)}${slotBtn(c, v)}`;
}
// the side bar (laptop, iPad on its side): the four fixed places on top, the parts follow from index.html
function sideTop() {
  const v = A().S.view, row = (k, l, svg, on, n = 0) => `<button type="button" class="rdside" data-rdgo="${k}" aria-current="${on ? 'location' : 'false'}">${svg}<span>${esc(l)}</span>${n ? `<span class="badge">${n > 99 ? '99+' : n}</span>` : ''}</button>`;
  return row('board', 'My day', BOARD_IC(), v === 'overview') + row('plan', 'Plan', ic('calendar'), SLOTS.plan.on(v)) + row('inbox', 'Inbox', ic('inbox'), SLOTS.inbox.on(v), SLOTS.inbox.n()) + row('sections', 'Sections', DOTS, v === 'sections') + '<span class="rdside-gap" aria-hidden="true"></span>';
}
function goSlot(k) { if (k === 'board') return A().go('overview'); SLOTS[k]?.go(); }
document.addEventListener('click', e => {
  const g = e.target.closest('[data-rdgo]'); if (g && window.ASL) { e.preventDefault(); goSlot(g.dataset.rdgo); return; }
  if (e.target.closest('[data-rdadd]') && window.ASL) { openAdd(); return; }
  if (e.target.closest('[data-rdeditbar]') && window.ASL) { editBar(); return; }
});

/* ---------- Edit bar: which three places sit next to Board and + ---------- */
function editBar() {
  let pick = [...barKeys()];
  const draw = () => `<p class="muted">My day and + always stay. Pick three more, in the order you tap them: the first sits left of +, the other two right of it.</p>
    <div class="rdeb-prev" aria-hidden="true"><span>${BOARD_IC()}<small>My day</small></span>${pick.map((k, i) => `${i === 1 ? `<span class="rdeb-plus">${PLUS}</span>` : ''}<span>${SLOTS[k].i()}<small>${esc(SLOTS[k].l)}</small></span>`).join('')}${pick.length < 2 ? `<span class="rdeb-plus">${PLUS}</span>` : ''}${Array.from({ length: 3 - pick.length }, () => '<span class="rdeb-empty"><small>…</small></span>').join('')}</div>
    <div class="rdeb-opts">${PICKS.map(k => { const i = pick.indexOf(k); return `<button type="button" class="rdeb-opt" data-rdpick="${k}" aria-pressed="${i >= 0}">${SLOTS[k].i()}<b>${esc(SLOTS[k].l)}</b>${i >= 0 ? `<i>${i + 1}</i>` : ''}</button>`; }).join('')}</div>`;
  const sh = A().sheet({ title: 'Edit bar', body: `<div class="rdeb">${draw()}</div>`, foot: '<button class="btn" type="button" data-rdbarreset>Standard bar</button><div class="spacer"></div><button class="btn primary" type="button" data-rdbarsave>Save</button>' });
  const box = sh.querySelector('.rdeb'), save = () => { if (pick.length !== 3) { A().toast('Pick three places first.'); return; } A().savePrefs({ bar: pick }).then(() => { A().closeSheet(); A().toast('✓ Your bar is saved on all your devices'); }).catch(err => A().saveErr(err, 'Could not save. Try again.')); };
  sh.addEventListener('click', e => {
    const o = e.target.closest('[data-rdpick]');
    if (o) { const k = o.dataset.rdpick; pick = pick.includes(k) ? pick.filter(x => x !== k) : pick.length < 3 ? [...pick, k] : [...pick.slice(0, 2), k]; box.innerHTML = draw(); return; }
    if (e.target.closest('[data-rdbarreset]')) { pick = [...DEF_BAR]; box.innerHTML = draw(); return; }
    if (e.target.closest('[data-rdbarsave]')) save();
  });
}

/* ---------- the Sections page ---------- */
// every part: its key, name, the kind of card, the line icon, where it opens and which section in the menu it belongs to
const PARTS = [
  ['closet', 'Closet', 'shelf', 'hanger', () => A().openSection('closet'), 'closet'],
  ['kitchen', 'Kitchen', 'photo', 'pot', () => A().openSection('kitchen'), 'kitchen'],
  ['care', 'Care', 'shelf', 'lotion', () => A().go('care/overview'), 'plan'],
  ['money', 'Money', 'num', 'wallet', () => A().openSection('money'), 'money'],
  ['home', 'Home', 'photo', 'house', () => A().openSection('home'), 'home'],
  ['social', 'Social', 'photo', 'camera', () => A().openSection('social'), 'social'],
  ['wishes', 'Wishes', 'shelf', 'heart', () => A().go('wish/other'), 'plan'],
  ['trips', 'Trips', 'photo', 'plane', () => A().go('care/trips'), 'plan'],
  ['mind', 'Mind', 'icon', 'bulb', () => A().go('plan/mind'), 'plan'],
  ['admin', 'Admin', 'icon', 'doc', () => A().go('plan/plans'), 'plan']
];
const partsShown = () => { const off = A().S.prefs.rdsec?.hidden || [], navOff = A().navHidden(); return PARTS.filter(p => !off.includes(p[0]) && !navOff.includes(p[5])); };
function partCard([k, label, kind, icn]) {
  const d = (k === 'closet' ? closetCard() : LF()?.secCard?.(k)) || {}, sub = d.sub || '';
  // her own names (Settings › Navigation for the parts of Life, Names & icons for a whole part)
  const NODE = { care: 's:care', wishes: 'g:wish', mind: 'g:mind', admin: 'g:plans' };
  let name = label; try { name = NODE[k] ? A().navName?.('plan', NODE[k], label) || label : (A().label(k) && A().label(k) !== label && A().S.prefs.names?.[k] ? A().label(k) : label); } catch { }
  // the warm tinted tiles (picture 4 Dec 2026): own soft colour per part, a friendly line instead of numbers
  // with one of her own photos (a piece, a product, a wish) in a round frame; without a photo the tile is a softer tint
  // a few of her photos that take turns (a soft fade every few seconds), starting at a different one each visit
  const pool = [...new Set([...(d.pool || []), ...(d.photos || [])])].slice(0, 12), start = pool.length ? Math.floor(Math.random() * pool.length) : 0, pic = pool[start];
  if (TINT[k] && d.line) return `<button type="button" class="rds-card rds-tint ${pic ? 'rds-hasph' : 'rds-soft'}" style="--tc:${TINT[k]}" data-rdpart="${k}">${pic ? `<span class="rds-tph">${[...pool.slice(start), ...pool.slice(0, start)].map((u, i) => `<img src="${esc(u)}" alt="" ${i ? 'loading="lazy"' : 'class="on"'} referrerpolicy="no-referrer" onerror="rdsGone(this)">`).join('')}</span>` : `<span class="rds-tdeco" aria-hidden="true">${ic(icn)}</span>`}<span class="rds-tic">${ic(icn)}</span><span class="rds-t"><em>${esc(name)}</em><b>${esc(d.line)}</b><small>${esc(d.fsub || sub)}</small></span></button>`;
  // the big photo cards take turns too: the cover first, then her other photos of that part
  const covers = kind === 'photo' && d.cover ? [...new Set([d.cover, ...(d.pool || [])])].slice(0, 12) : [];
  if (kind === 'photo' && d.cover) return `<button type="button" class="rds-card rd-photo" data-rdpart="${k}"><span class="rds-bgic">${ic(icn)}</span><span class="rds-tph rds-covers">${covers.map((u, i) => `<img src="${esc(u)}" alt="" ${i ? 'loading="lazy"' : 'class="on"'} referrerpolicy="no-referrer" onerror="rdsGone(this)">`).join('')}</span><span class="rd-ov"><b>${esc(name)}</b><small>${esc(sub)}</small></span></button>`;
  if (kind === 'shelf' && d.photos?.length) return `<button type="button" class="rds-card rds-shelf" data-rdpart="${k}"><span class="rds-pics"><span class="rds-fallic">${ic(icn)}</span>${d.photos.map(u => `<img src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="rdsGone(this)">`).join('')}</span><span class="rds-t"><b>${esc(name)}</b><small>${esc(sub)}</small></span></button>`;
  if (d.big) return `<button type="button" class="rds-card rds-icon" data-rdpart="${k}"><span class="rds-ic">${ic(icn)}</span><b>${esc(name)}</b><strong>${esc(d.big)}</strong><small>${esc(sub)}</small></button>`;
  return `<button type="button" class="rds-card rds-icon" data-rdpart="${k}"><span class="rds-ic">${ic(icn)}</span><b>${esc(name)}</b><small>${esc(sub)}</small></button>`;
}
function closetCard() { const c = A().closet(); return { sub: c.n ? `${c.n} pieces · ${c.worn} worn` : 'Pieces, outfits and wishes', photos: c.photos, pool: c.pool, line: 'What will you wear?', fsub: c.n ? `${c.n} pieces to play with` : 'add your first pieces' }; }
const TINT = { closet: '#b07a4f', care: '#b46d68', money: '#6f8f62', social: '#b38c3c', wishes: '#a5627e', mind: '#6f71a6', admin: '#5d8494' };
// columns for the cards: as many as fit, but rather a number that fills every row (10 parts: 2 or 5 a row, not 3 with one left over)
function fitCols(grid) {
  if (!grid) return; const w = grid.clientWidth, n = grid.children.length, base = w < 560 ? 2 : w < 860 ? 3 : w < 1250 ? 4 : 5;
  const ok = c => c >= 2 && w / c >= 165, pick = [base, base + 1, base - 1].find(c => ok(c) && n % c === 0) || [base, base + 1, base - 1].find(c => ok(c) && n % c !== 1) || base;
  grid.style.setProperty('--n', pick);
}
window.addEventListener('resize', () => fitCols(document.querySelector('.rds-grid')));
// the round photos on the Sections tiles take turns, each tile a little later than the one before; still with reduced motion
// a photo that does not load hands its turn to the next one
window.rdsGone = im => { const box = im.parentNode, nx = im.nextElementSibling || box?.firstElementChild; if (im.classList.contains('on') && nx && nx !== im) nx.classList.add('on'); im.remove(); if (box && !box.querySelector('img') && box.classList.contains('rds-tph') && !box.classList.contains('rds-covers')) box.remove(); };
let tphTick = 0;
setInterval(() => {
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tiles = [...document.querySelectorAll('.rds-tph')]; if (!tiles.length) return; tphTick++;
  tiles.forEach((t, i) => { if ((tphTick + i) % tiles.length) return; const im = [...t.querySelectorAll('img')]; if (im.length < 2) return;
    const cur = im.findIndex(x => x.classList.contains('on')), nx = im[(cur + 1) % im.length]; im[cur]?.classList.remove('on'); nx.classList.add('on'); });
}, 1800);
function sectionsPage(host) {
  const ps = partsShown();
  host.innerHTML = `<div class="viewhead rd-head"><h1>Sections</h1><button type="button" class="rd-pill" data-rdsecedit>Edit</button></div>
    <button type="button" class="rd-search" data-find>${ic('search')}<span>Search everything</span></button>
    <div class="rds-grid">${ps.map(partCard).join('')}${ps.length ? '' : '<p class="muted">Every part is hidden. Tap Edit to bring them back.</p>'}</div>`;
  // Stats, Settings, Edit board and Edit bar live on Me (DESIGN.md › Duplicates removed)
  requestAnimationFrame(() => fitCols(host.querySelector('.rds-grid')));
}
// Edit on Sections: which parts show here (the parts stay reachable through Search and their links)
function editSections() {
  const off = new Set(A().S.prefs.rdsec?.hidden || []);
  const sh = A().sheet({ title: 'Sections', body: `<p class="muted">Pick the parts you use. Hidden parts leave this page; their pages stay one search away.</p><div class="rdeb-opts rdsec-opts">${PARTS.map(([k, l, , icn]) => `<button type="button" class="rdeb-opt" data-rdsecpick="${k}" aria-pressed="${!off.has(k)}">${ic(icn)}<b>${esc(l)}</b></button>`).join('')}</div>`,
    foot: '<button class="btn" type="button" data-rdmore="menu">Menu and names</button><div class="spacer"></div><button class="btn primary" type="button" data-rdsecsave>Save</button>' });
  sh.addEventListener('click', e => {
    const o = e.target.closest('[data-rdsecpick]'); if (o) { const k = o.dataset.rdsecpick; off.has(k) ? off.delete(k) : off.add(k); o.setAttribute('aria-pressed', !off.has(k)); return; }
    if (e.target.closest('[data-rdsecsave]')) A().savePrefs({ rdsec: { ...(A().S.prefs.rdsec || {}), hidden: [...off] } }).then(() => { A().closeSheet(); A().toast('✓ Sections saved'); }).catch(err => A().saveErr(err, 'Could not save. Try again.'));
  });
}
// Arrange: the Board with its blocks wiggling, to drag them in place
function arrangeBoard() {
  A().go('overview');
  setTimeout(() => { if (document.querySelector('.story .sblk')) A().wiggleStart(); else A().openSpot('set-today'); }, 120);
}
// Edit board: which blocks show on this device and in what order (the same sheet as Edit board on the Board)
function editBoard() {
  A().go('overview');
  setTimeout(() => { if (A().devTodaySheet) A().devTodaySheet(); else arrangeBoard(); }, 120);
}
const MORE = { stats: () => A().go('plan/stats'), settings: () => A().go('settings'), board: editBoard, arrange: arrangeBoard, bar: editBar, menu: () => { A().closeSheet(); A().openSpot('set-sections'); },
  backup: () => A().openSpot('set-backup'), sections: editSections, year: () => A().go(LF()?.has?.('plan/today') ? 'plan/today' : 'money/year'), look: () => A().openSpot('set-look'), noti: () => A().openSpot('set-noti'), sources: () => A().go('plan/sources') };
document.addEventListener('click', e => {
  if (!window.ASL) return;
  const p = e.target.closest('[data-rdpart]'); if (p) { PARTS.find(x => x[0] === p.dataset.rdpart)?.[4](); return; }
  const m = e.target.closest('[data-rdmore]'); if (m) { MORE[m.dataset.rdmore]?.(); return; }
  if (e.target.closest('[data-rdsecedit]')) editSections();
});

/* ---------- Me ---------- */
const userName = () => { const n = String(LF()?.userName?.() || '').trim(); if (n) return n; const e = A()?.userEmail?.() || ''; return e ? e.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Me'; };
const initial = () => (userName().trim()[0] || 'M').toUpperCase();
// her profile photo (prefs.avatar, a storage path) in place of the initial, everywhere the J shows
const avatarPath = () => A()?.S?.prefs?.avatar || '';
const avatar = () => avatarPath() ? `<img src="${esc(A().photoURL(avatarPath()))}" alt="" referrerpolicy="no-referrer">` : esc(initial());
// a square, small copy of the photo she picks, so it loads fast
const squareBlob = file => new Promise((ok, bad) => { const im = new Image(); im.onload = () => { const n = 400, c = document.createElement('canvas'); c.width = c.height = n; const s = Math.min(im.width, im.height); c.getContext('2d').drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, n, n); c.toBlob(b => b ? ok(b) : bad(new Error('No image')), 'image/jpeg', 0.88); URL.revokeObjectURL(im.src); }; im.onerror = bad; im.src = URL.createObjectURL(file); });
async function pickAvatar() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = async () => { const f = inp.files?.[0]; if (!f) return; try { const path = await A().uploadPhoto(await squareBlob(f)); await A().savePrefs({ avatar: path }); A().toast('Profile photo saved'); A().render(); } catch (e) { console.error(e); A().toast('Could not save the photo. Try again.'); } };
  inp.click();
}
function mePage(host) {
  const row = (k, icn, t, s) => `<button type="button" class="rd-row rdme-row" data-rdmore="${k}"><span class="rd-ic">${icn}</span><span class="rd-m"><b>${esc(t)}</b><span>${esc(s)}</span></span>${CHEV}</button>`;
  host.innerHTML = `<div class="rdme-head"><button type="button" class="rdme-av" data-rdavatar aria-label="Change your profile photo">${avatar()}<i class="rdme-cam">${ic('camera')}</i></button><span><h1 translate="no">${esc(userName())}</h1><small>Me</small>${avatarPath() ? '<button type="button" class="rdme-avx" data-rdavatarx>Remove photo</button>' : '<button type="button" class="rdme-avx" data-rdavatar>Add a profile photo</button>'}</span></div>
    <div class="rdme-grid">
      <section class="rdme-back"><div class="rd-lab">Look back</div><div class="rd-rows">${row('stats', ic('chart'), 'Stats and reports', 'Week · Month · Year')}${row('year', ic('calendar'), 'Your year', 'Closet, money, food and more')}</div></section>
      <section class="rdme-app"><div class="rd-lab">Your app</div><div class="rd-rows">${row('board', BOARD_IC(), 'Edit My day', 'Blocks and order per device, or drag')}${row('bar', DOTS, 'Edit bar', 'The buttons at the bottom')}${row('sections', ic('compass'), 'Sections', 'Which parts you use')}${row('look', ic('palette'), 'Look', 'Colours, dark mode, text size')}${row('noti', ic('bell'), 'Notifications', 'Morning, evening, reminders')}${row('backup', ic('download'), 'Backup', 'Save a copy of everything, or import').replace('rdme-row', 'rdme-row rdme-narrow')}</div></section>
      <section class="rdme-acc"><div class="rd-lab">Account</div><div class="rd-rows">${row('settings', ic('gear'), 'Settings', 'Sections, sync, connections')}${row('sources', ic('book'), 'Sources', 'Where advice comes from')}${row('backup', ic('download'), 'Backup', 'Save a copy of everything, or import').replace('rdme-row', 'rdme-row rdme-wide')}</div></section>
    </div>`;
}
function page(host, view) { host.classList.add('rdshell'); if (view === 'sections') sectionsPage(host); else mePage(host); }

/* ---------- + : type or paste anything, or pick what to add ---------- */
const TILES = [
  ['spend', 'Spending', 'receipt', () => LF()?.newRecord?.('ftx')],
  ['wish', 'Wish', 'heart', () => wishChoice()],
  ['piece', 'Closet piece', 'hanger', () => A().openEditor(null, {})],
  ['link', 'Link', 'link', () => LF()?.addLink?.()],
  ['shot', 'Screenshots', 'image', () => LF()?.dropShots?.()],
  ['meal', 'Meal', 'utensils', () => LF()?.newForToday?.('meals')],
  ['findmeal', 'Find a meal', 'bowl', () => LF()?.findMeal?.({})],
  ['drink', 'Drink', 'cup', () => LF()?.newForToday?.('drinklog')],
  ['task', 'Task', 'checkc', () => LF()?.newRecord?.('tasks')],
  ['appt', 'Appointment', 'calendar', () => LF()?.newRecord?.('appts')]
];
function wishChoice() {
  const sh = A().sheet({ title: 'A new wish', body: `<div class="rdq-tiles rdq-two"><button type="button" class="rdq-tile" data-rdwish="clothes">${ic('hanger')}<b>Clothes</b><small>Goes to Closet › Wishes</small></button><button type="button" class="rdq-tile" data-rdwish="other">${ic('heart')}<b>Other wish</b><small>Tech, home and more</small></button></div>` });
  sh.addEventListener('click', e => { const b = e.target.closest('[data-rdwish]'); if (!b) return; A().closeSheet(); if (b.dataset.rdwish === 'clothes') A().openEditor(null, { wish: true }); else LF()?.newRecord?.('wishes'); });
}
// what the typed text does: a link goes to the inbox, "oat milk on list" or "dentist fri 10:00" is added, anything else is a search
function typed(q) {
  const t = String(q || '').trim(); if (!t) return null;
  const url = (t.match(/https?:\/\/\S+/) || [''])[0];
  if (url) return { label: `Add this link to your inbox`, run: () => { A().closeSheet(); LF()?.addLink?.(); setTimeout(() => { const f = document.querySelector('[data-alurl]'); if (f) f.value = url; }, 80); } };
  const qa = LF()?.quickAdd?.(t);
  if (qa) return { label: qa.label, run: async () => { A().closeSheet(); try { await qa.run(); } catch (e) { A().saveErr(e, 'Could not save. Try again.'); } } };
  return { label: `Search for “${t}”`, run: () => { A().closeSheet(); A().openSearch(t); } };
}
function openAdd() {
  const here = A().addHereLabel();
  const sh = A().sheet({ title: 'Add', body: `<form class="rdq-form" data-rdqform autocomplete="off"><label class="rd-search rdq-field">${ic('search')}<input type="text" data-rdq placeholder="Type or paste anything..." aria-label="Type or paste anything" enterkeyhint="go"></label><button type="button" class="rdq-prev" data-rdqgo hidden></button><p class="rdq-hint">or type: oat milk on list · dentist fri 10:00</p></form>
    ${here ? `<button type="button" class="rdq-here" data-rdhere>${PLUS}<span><b>${esc(here)}</b><small>On this page</small></span></button>` : ''}
    <div class="rdq-tiles">${TILES.map(([k, l, icn]) => `<button type="button" class="rdq-tile" data-rdtile="${k}">${ic(icn)}<b>${esc(l)}</b></button>`).join('')}</div>` });
  sh.classList.add('rdq-sheet'); sh.closest('.scrim')?.classList.add('rdq-scrim');
  const inp = sh.querySelector('[data-rdq]'), prev = sh.querySelector('[data-rdqgo]');
  let cur = null;
  inp.addEventListener('input', () => { cur = typed(inp.value); prev.hidden = !cur; if (cur) prev.innerHTML = `${PLUS}<span>${esc(cur.label)}</span>`; });
  sh.querySelector('[data-rdqform]').addEventListener('submit', e => { e.preventDefault(); cur?.run(); });
  sh.addEventListener('click', e => {
    if (e.target.closest('[data-rdqgo]')) { cur?.run(); return; }
    if (e.target.closest('[data-rdhere]')) { A().closeSheet(); A().addHere(); return; }
    const b = e.target.closest('[data-rdtile]'); if (!b) return;
    const tl = TILES.find(x => x[0] === b.dataset.rdtile); A().closeSheet(); tl?.[3]();
  });
}

document.addEventListener('click', e => { if (e.target.closest('[data-rdavatar]')) return pickAvatar(); if (e.target.closest('[data-rdavatarx]')) A().savePrefs({ avatar: '' }).then(() => { A().toast('Photo removed'); A().render(); }); });
return { bar, sideTop, page, openAdd, editBar, initial, avatar };
})();
