// A’s Life notifications. pg_cron calls this every 5 minutes (header x-cron-secret); the app calls it with your
// sign-in token to send a test. It reads your lists and only sends a notification when there is something to say.
// Secrets: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, CRON_SECRET. SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are built in.
// Turn off "Verify JWT" for this function: it checks the cron secret or your token itself.
import { createClient } from 'npm:@supabase/supabase-js@2.50.0';
import webpush from 'npm:web-push@3.6.7';

const URL_ = Deno.env.get('SUPABASE_URL')!;
const sb = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
webpush.setVapidDetails(Deno.env.get('VAPID_SUBJECT') || URL_, Deno.env.get('VAPID_PUBLIC_KEY')!, Deno.env.get('VAPID_PRIVATE_KEY')!);
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, content-type, x-cron-secret, apikey', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };

// the same defaults the Settings page shows
const DEF: Record<string, { on: boolean; time?: string }> = {
  morning: { on: true, time: '07:30' }, evening: { on: true, time: '21:30' }, bills: { on: true, time: '18:00' },
  payday: { on: true, time: '09:00' }, weekly: { on: true, time: '19:00' }, weekahead: { on: true, time: '19:30' }, shopask: { on: true, time: '19:00' }, reminders: { on: true, time: '10:00' }, content: { on: true, time: '09:00' }, skindiary: { on: true, time: '10:00' }, freezer: { on: true, time: '17:00' }, shopday: { on: true, time: '10:00' }, eatbf: { on: true, time: '09:30' }, eatlunch: { on: true, time: '12:45' }, eatsnack: { on: true, time: '15:30' }, leftovers: { on: true, time: '16:30' }, foodweek: { on: true, time: '18:00' }, movelist: { on: true, time: '19:15' }, socialweek: { on: true, time: '18:30' }, fillstep: { on: true, time: '20:00' },
  budget: { on: true }, applepay: { on: true }, progress: { on: true, time: '08:00' }, period: { on: true, time: '08:00' }, sleepask: { on: true, time: '10:00' }, routines: { on: true, time: '07:15' }, bodycare: { on: true, time: '08:00' }, keepup: { on: true, time: '12:45' }
};
type Rec = Record<string, any> & { id: string; kind: string };
// the language of the app (Settings › Language, prefs.lang 'en' or 'nl'). No language saved is the original owner's
// app: her texts stay exactly as they were (mostly English, some Dutch). Set per user at the start of runUser.
let LG = '';
// a calm period (Plan my week › Calm period, prefs.calm {until}): only appointments and reminders (medicine) go out (her choice, 24 Dec 2026)
let CALM = false;
const CALM_OK = (tag = '') => tag.startsWith('leave:') || tag === 'reminders' || tag === 'test';
const useLang = (prefs: any) => { LG = prefs?.lang === 'nl' ? 'nl' : prefs?.lang === 'en' ? 'en' : ''; };
// L(English, Nederlands, hers): the owner's app gets the third text when given, else the English one
const L = (en: string, nl: string, mixed?: string) => LG === 'nl' ? nl : LG === '' && mixed !== undefined ? mixed : en;
const LOC = () => LG === 'nl' ? 'nl-NL' : 'en-GB';
// AI helpers (Settings › AI helpers): prefs.ai = { on, helpers: [...] }. No prefs.ai at all is the original owner's
// app: AI on with every helper. Her own fallbacks below (Almere weather, office days, gym days, move month) follow her project.
// Anyone with prefs.ai set gets no fallbacks from her life: no place means no weather line, no office days by default.
const legacy = (prefs: any) => prefs?.ai == null || typeof prefs.ai !== 'object';
// her own fallbacks follow her project, not her AI choice: they stay when she saves an AI setting herself, and never
// reach a fork's project (the project ref is public, it is in config.js too)
const OWNER_PROJECT = (Deno.env.get('SUPABASE_URL') || '').includes('lrmfsuqbewrelpeozneg');
const mine = (_prefs?: any) => OWNER_PROJECT;
const aiOn = (prefs: any, key: string) => legacy(prefs) || (prefs.ai.on === true && (!Array.isArray(prefs.ai.helpers) || prefs.ai.helpers.includes(key)));
// slots that only make sense with an AI helper. fillstep is the owner's own dated fill-in plan ("Let Claude fill in",
// the night round): only on her own project, while her fill helper is on.
const AI_SLOTS: Record<string, (prefs: any) => boolean> = { fillstep: prefs => mine(prefs) && aiOn(prefs, 'fill') };
// a notification about exactly one thing opens that thing; about more, the page with all of them
const openUrl = (page: string, ids: string[]) => { const u = [...new Set(ids.filter(Boolean))]; return u.length === 1 ? `./#${page}?open=${u[0]}` : `./#${page}`; };

/* ---------- dates ---------- */
const pad = (n: number) => String(n).padStart(2, '0');
const iso = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
const fromISO = (s: string) => { const [y, m, d] = s.slice(0, 10).split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const addDays = (s: string, n: number) => { const d = fromISO(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
// shopping day per week (Kitchen): the day picked for that week (food.shopDates, keyed by Monday), else the usual weekday
const SHOP_WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const weekMon = (s: string) => addDays(s, -((fromISO(s).getUTCDay() + 6) % 7));
const shopPicked = (prefs: any, wk: string) => (prefs?.food?.shopDates || {})[wk] || null;
const shopDateIn = (prefs: any, wk: string) => { const d = shopPicked(prefs, wk); if (d) return d; const i = SHOP_WD.indexOf(prefs?.food?.shopDay); return i >= 0 ? addDays(wk, i) : null; };
const dayName = (s: string) => fromISO(s).toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' });
// Sunday evening: which day do you shop in the coming week? Asked until you picked one for that week
function shopAsk(prefs: any, today: string) {
  const wk = addDays(today, 1);
  if (shopPicked(prefs, wk)) return null;
  const usual = shopDateIn(prefs, wk);
  return { title: L('Shopping day', 'Boodschappendag'), body: L(`Which day do you shop this week? Tap to pick.${usual ? ` Usually ${dayName(usual)}.` : ''}`, `Op welke dag doe je deze week boodschappen? Tik om te kiezen.${usual ? ` Meestal ${dayName(usual)}.` : ''}`), url: './#do=shopday', tag: 'shopask' };
}
const addMonths = (s: string, n: number) => { const d = fromISO(s), day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n); d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); return iso(d); };
function localNow(tz: string) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, mins: Number(p.hour) * 60 + Number(p.minute), wd: String(p.weekday).toLowerCase().slice(0, 3) };
}
const toMins = (t: string) => { const [h, m] = String(t || '0:0').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
// a time zone from Settings that Intl does not know falls back to Amsterdam instead of stopping the run
const safeTz = (tz: unknown) => { try { new Intl.DateTimeFormat('en-GB', { timeZone: String(tz) }); return String(tz); } catch { return 'Europe/Amsterdam'; } };

/* ---------- money ---------- */
const num = (v: unknown) => (v === '' || v == null || isNaN(Number(v))) ? null : Number(v);
const eur = (n: number) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);
function billDates(b: Rec, from: string, to: string) {
  if (b.active === false || !b.anchor || typeof b.anchor !== 'string') return [];
  const out: string[] = [], n = Math.max(1, num(b.every) || 1), ok = (d: string) => d >= from && d <= to && (!b.ends || d <= b.ends);
  if (b.cadence === 'Weekly') { for (let d = b.anchor, i = 0; d <= to && i < 2000; d = addDays(d, 7 * n), i++) if (ok(d)) out.push(d); return out; }
  const step = b.cadence === 'Yearly' ? 12 : b.cadence === 'Every N months' ? n : 1;
  for (let k = 0, d = b.anchor; d <= to && k < 600; k++, d = addMonths(b.anchor, k * step)) if (ok(d)) out.push(d);
  return out;
}
function payPeriod(recs: Rec[], today: string) {
  let p = recs.find(r => r.kind === 'fset')?.payday as string | undefined;
  if (!p || typeof p !== 'string') return { start: addDays(today, -30), next: null as string | null };
  for (let i = 0; p <= today && i < 600; i++) p = addMonths(p, 1);
  return { start: addMonths(p, -1), next: p };
}
const everyday = (x: Rec) => !x.bill && !x.debt && !x.transfer;
const catName = (c?: Rec) => c ? [c.emoji, c.name].filter(Boolean).join(' ') : L('Other', 'Overig');

/* ---------- what each notification says ---------- */
const listOf = (a: string[], n = 4) => a.slice(0, n).join(', ') + (a.length > n ? ` +${a.length - n}` : '');
const open = (r: Rec) => r.status !== 'Completed';
// a routine step or skincare product planned on some weekdays only (wd like 'mon')
const onDay = (days: unknown, wd: string) => { const l = ([] as string[]).concat((days as string[]) || []); return !l.length || l.some(x => x.toLowerCase().slice(0, 3) === wd); };
const wdOf = (day: string) => ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][fromISO(day).getUTCDay()];
// what you planned for today in Plan my week: day type, meals, workout, chores, laundry, bins, to-dos, top 3
function dayPlan(recs: Rec[], today: string, prefs: any): string[] {
  const mon = addDays(today, -((fromISO(today).getUTCDay() + 6) % 7)), W = prefs?.wplan?.weeks?.[mon] || {}, out: string[] = [];
  const type = W.days?.[today]; if (type) out.push(({ office: L('Office day', 'Kantoordag'), home: L('Home day', 'Thuiswerkdag'), off: L('Free day', 'Vrije dag') } as Record<string, string>)[type as string] || '');
  if (wdOf(today) === 'mon' && Array.isArray(W.top3) && W.top3.some(Boolean)) out.push('Top 3: ' + (W.top3 as string[]).filter(Boolean).join(', '));
  const planned = L('planned', 'gepland'), nameOf = (r: Rec) => r.recipe ? (recs.find(x => x.id === r.recipe)?.name || r.what || planned) : (r.what || (r.away ? L('out', 'buiten de deur') : planned));
  for (const slot of ['Lunch', 'Dinner']) { const m = recs.find(r => r.kind === 'meals' && r.date === today && r.slot === slot); if (m) out.push(`${slot === 'Dinner' ? L('Dinner', 'Avondeten') : 'Lunch'}: ${nameOf(m)}`); }
  const w = recs.find(r => r.kind === 'workouts' && r.date === today && !r.done); if (w) out.push(w.type === 'Rest' ? L('Rest day', 'Rustdag') : L('Workout: ', 'Training: ') + (w.name || recs.find(x => x.id === (w.plan || w.video))?.name || w.type || planned));
  const chores = Object.entries(W.chores || {}).filter(([, d]) => d === today).map(([id]) => recs.find(r => r.id === id)?.name).filter(Boolean) as string[];
  if (Array.isArray(W.laundry) && W.laundry.includes(today)) chores.push(L('laundry', 'was'));
  if (chores.length) out.push(L('Home: ', 'Huis: ') + listOf(chores, 3));
  const bins = (Array.isArray(prefs?.wplan?.bins) ? prefs.wplan.bins : []).filter((b: any) => b?.wd && String(b.wd).toLowerCase().slice(0, 3) === wdOf(addDays(today, 1)) && (!b.from || Math.round((fromISO(addDays(today, 1)).getTime() - fromISO(b.from).getTime()) / 864e5 / 7) % (Number(b.every) || 1) === 0)).map((b: any) => b.name);
  if (bins.length) out.push(L('Bin out tonight: ', 'Vanavond de container buiten: ') + bins.join(', '));
  const todo = Object.entries(W.todo || {}).filter(([, d]) => d === today).map(([id]) => recs.find(r => r.id === id)?.name).filter(Boolean) as string[];
  if (todo.length) out.push(L('To do: ', 'Te doen: ') + listOf(todo, 3));
  return out.filter(Boolean);
}
// today's weather (Open-Meteo, no key): '7° · 60% rain' or '' when it can't be fetched.
// Your city from Settings (prefs.place {name, lat, lon}). Without one: no weather line, except in the original owner's
// app (her own project), which keeps Almere as before.
async function weatherLine(today: string, place?: any, fallback = false) {
  try {
    const own = place && Number.isFinite(Number(place.lat)) && Number.isFinite(Number(place.lon));
    if (!own && !fallback) return '';
    const loc = own ? `latitude=${Number(place.lat).toFixed(4)}&longitude=${Number(place.lon).toFixed(4)}&timezone=auto` : 'latitude=52.37&longitude=5.22&timezone=Europe%2FAmsterdam';
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?${loc}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&start_date=${today}&end_date=${today}`);
    if (!r.ok) return ''; const d = (await r.json())?.daily; if (!d) return '';
    const hi = Math.round(d.temperature_2m_max[0]), lo = Math.round(d.temperature_2m_min[0]), p = d.precipitation_probability_max?.[0];
    return L(`Weather: ${lo}° to ${hi}°${p != null && p >= 30 ? `, ${p}% rain${p >= 60 ? ', take a coat' : ''}` : ''}`, `Weer: ${lo}° tot ${hi}°${p != null && p >= 30 ? `, ${p}% kans op regen${p >= 60 ? ', neem een jas mee' : ''}` : ''}`);
  } catch { return ''; }
}
function morning(recs: Rec[], today: string, outfit: string, prefs?: any, wx = '') {
  const lines: string[] = [...(wx ? [wx] : []), ...dayPlan(recs, today, prefs)];
  // safe to spend as the app last worked it out (it saves a small snapshot each day you open Today)
  // today's read from her resources: the same pick as the card on Today (sorted by id, one step per day)
  { const pool = recs.filter(r => (r.kind === 'reslinks' || r.kind === 'skinlinks') && (r.url || r.notes || String(r.takeaways || '').trim())).sort((a, b) => String(a.id).localeCompare(String(b.id)));
    if (pool.length) { const n = Math.floor(fromISO(today).getTime() / 864e5), r = pool[((n % pool.length) + pool.length) % pool.length]; lines.push(L(`Today’s read: ${r.name || 'a resource'}`, `Leestip van vandaag: ${r.name || 'een bron'}`) + (r.mins ? ` (${r.mins} min)` : '')); } }
  const sn = prefs?.snap; if (sn && typeof sn.safe === 'number' && sn.day >= addDays(today, -1)) lines.push(L(`Safe to spend: ${sn.safe < 0 ? '-' : ''}${eur(Math.abs(sn.safe))} a day`, `Vrij te besteden: ${sn.safe < 0 ? '-' : ''}${eur(Math.abs(sn.safe))} per dag`));
  if (outfit) lines.push('Outfit: ' + outfit);
  const bf = recs.find(r => r.kind === 'meals' && r.date === today && r.slot === 'Breakfast' && !r.away);
  if (bf) { const rc = bf.recipe && recs.find(r => r.id === bf.recipe); lines.push(L('Breakfast: ', 'Ontbijt: ') + (rc?.name || bf.what || L('planned', 'gepland'))); }
  const prep = recs.filter(r => r.kind === 'wplans' && r.prepDay === today && (r.prep || []).length)[0];
  if (prep) lines.push(L(`Prep day: ${(prep.prep as any[]).length} ${(prep.prep as any[]).length === 1 ? 'task' : 'tasks'}`, `Prepdag: ${(prep.prep as any[]).length} ${(prep.prep as any[]).length === 1 ? 'taak' : 'taken'}`));
  const sups = recs.filter(r => r.kind === 'supplements' && !r.finished && ([].concat(r.times?.length ? r.times : ['AM']) as string[]).includes('AM')).map(r => r.name);
  if (sups.length) lines.push(L('Supplements: ', 'Supplementen: ') + listOf(sups));
  const supLow = recs.filter(r => r.kind === 'supplements' && !r.finished && r.low).map(r => r.name);
  if (supLow.length) lines.push(L('Almost out: ', 'Bijna op: ') + listOf(supLow));
  const rt = recs.filter(r => r.kind === 'routines' && r.routine === 'Morning' && onDay(r.onDays, wdOf(today)));
  if (rt.length) lines.push(L(`Morning routine: ${rt.length} ${rt.length === 1 ? "step" : "steps"}`, `Ochtendroutine: ${rt.length} ${rt.length === 1 ? 'stap' : 'stappen'}`));
  const tasks = recs.filter(r => r.kind === 'tasks' && open(r) && r.date && r.date <= today);
  if (tasks.length) lines.push(L('Tasks: ', 'Taken: ') + listOf(tasks.map(t => t.name + (t.date < today ? L(' (late)', ' (te laat)') : '')), 3));
  const appts = recs.filter(r => r.kind === 'appts' && !r.done && r.date === today).sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));
  for (const a of appts.slice(0, 2)) lines.push(`${a.time ? a.time + ' ' : ''}${a.name || L('Appointment', 'Afspraak')}`);
  return lines.length ? { title: L('Good morning', 'Goedemorgen'), body: lines.join('\n'), url: './#overview?open=go-dp-routine_Morning', tag: 'morning' } : null;
}
function evening(recs: Rec[], wd: string, today = '', tomorrowOutfit = '') {
  const lines: string[] = [];
  // what is still open today, and what you wear tomorrow
  if (today) { const tasks = recs.filter(r => r.kind === 'tasks' && open(r) && !r.done && r.date && r.date <= today); if (tasks.length) lines.push(L('Still open: ', 'Nog open: ') + listOf(tasks.map(t => t.name || L('Task', 'Taak')), 3)); }
  lines.push(tomorrowOutfit ? L(`Tomorrow you wear: ${tomorrowOutfit}`, `Morgen draag je: ${tomorrowOutfit}`) : L('No outfit for tomorrow yet. Pick one tonight?', 'Nog geen outfit voor morgen. Kies je er vanavond een?'));
  const rt = recs.filter(r => r.kind === 'routines' && r.routine === 'Evening' && onDay(r.onDays, wd)).map(r => r.name);
  if (rt.length) lines.push('Routine: ' + listOf(rt, 5));
  const night = recs.find(r => r.kind === 'bsched')?.[wd];
  const pm = recs.filter(r => r.kind === 'beauty' && !r.finished && !r.archived && !r.wish && (Array.isArray(r.pmDays) ? onDay(r.pmDays, wd) && r.pmDays.length : r.pm));
  if (night || pm.length) lines.push(L('Skincare: ', 'Huidverzorging: ') + `${night ? String(night).toLowerCase() : L('evening', 'avond')}${pm.length ? `, ${pm.length} ${pm.length === 1 ? 'product' : L('products', 'producten')}` : ''}`);
  const sups = recs.filter(r => r.kind === 'supplements' && !r.finished && ([].concat(r.times || []) as string[]).includes('PM')).map(r => r.name);
  if (sups.length) lines.push(L('Supplements: ', 'Supplementen: ') + listOf(sups));
  return lines.length ? { title: L('How was your day?', 'Hoe was je dag?'), body: lines.join('\n'), url: './#overview?open=go-dp-routine_Evening', tag: 'evening' } : null;
}
function bills(recs: Rec[], today: string) {
  const tom = addDays(today, 1), paid = new Set(recs.filter(r => r.kind === 'fpaid' && (r.paid || r.skipped)).map(r => r.occ));
  const due = recs.filter(r => r.kind === 'fbills').filter(b => billDates(b, tom, tom).length && !paid.has(b.id + '@' + tom));
  if (!due.length) return null;
  const total = due.reduce((n, b) => n + (num(b.amount) || 0), 0);
  return { title: L(`Tomorrow: ${eur(total)} goes out`, `Morgen: ${eur(total)} gaat eraf`), body: due.map(b => `${b.name} ${eur(num(b.amount) || 0)}`).join('\n'), url: openUrl('money/repeats', due.map(b => b.id)), tag: 'bills' };
}
function payday(recs: Rec[], today: string) {
  const set = recs.find(r => r.kind === 'fset'); if (!set?.payday || typeof set.payday !== 'string') return null;
  const { next } = payPeriod(recs, addDays(today, -1));
  if (next !== today) return null; // payday is today when yesterday's period ends today
  const nextPay = addMonths(today, 1), paid = new Set(recs.filter(r => r.kind === 'fpaid' && (r.paid || r.skipped)).map(r => r.occ));
  const coming = recs.filter(r => r.kind === 'fbills').flatMap(b => billDates(b, today, addDays(nextPay, -1)).filter(d => !paid.has(b.id + '@' + d)).map(() => num(b.amount) || 0)).reduce((a, b) => a + b, 0);
  const pay = num(set.payAmount);
  return { title: L('Payday', 'Betaaldag'), body: [pay ? L(`${eur(pay)} expected today`, `${eur(pay)} verwacht vandaag`) : L('Your pay comes in today', 'Je salaris komt vandaag binnen'), coming ? L(`${eur(coming)} in bills before next payday`, `${eur(coming)} aan vaste lasten voor de volgende betaaldag`) : '', pay && coming ? L(`${eur(pay - coming)} left after bills`, `${eur(pay - coming)} over na de vaste lasten`) : ''].filter(Boolean).join('\n'), url: './#money/today', tag: 'payday' };
}
function weekly(recs: Rec[], today: string) {
  const from = addDays(today, -6), cats = new Map(recs.filter(r => r.kind === 'fcats').map(c => [c.id, c]));
  const tx = recs.filter(r => r.kind === 'ftx' && everyday(r) && !cats.get(r.category)?.nospend && r.date >= from && r.date <= today);
  if (!tx.length) return null;
  const by = new Map<string, number>();
  for (const x of tx) by.set(x.category || '', (by.get(x.category || '') || 0) + (num(x.amount) || 0));
  const top = [...by].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${catName(cats.get(k))} ${eur(v)}`);
  return { title: L(`This week: ${eur(tx.reduce((n, x) => n + (num(x.amount) || 0), 0))} spent`, `Deze week: ${eur(tx.reduce((n, x) => n + (num(x.amount) || 0), 0))} uitgegeven`), body: top.join('\n'), url: './#money/reviews', tag: 'weekly' };
}

// Sundays: the week ahead, from meals and appointments to bills and a trip coming up
function weekahead(recs: Rec[], prefs: any, today: string) {
  const from = addDays(today, 1), to = addDays(today, 7), lines: string[] = [];
  const meals = recs.filter(r => r.kind === 'meals' && r.date >= from && r.date <= to);
  const dinners = meals.filter(m => m.slot === 'Dinner' && !m.away).length, away = meals.filter(m => m.away).length;
  if (dinners || away) lines.push([dinners ? L(`${dinners} dinner${dinners === 1 ? '' : 's'} planned`, `${dinners} ${dinners === 1 ? 'diner' : 'diners'} gepland`) : L('No dinners planned yet', 'Nog geen diners gepland'), away ? L(`${away} meal${away === 1 ? '' : 's'} out`, `${away} ${away === 1 ? 'maaltijd' : 'maaltijden'} buiten de deur`) : ''].filter(Boolean).join(', '));
  else lines.push(L('No meals planned yet', 'Nog geen maaltijden gepland'));
  const appts = recs.filter(r => r.kind === 'appts' && !r.done && r.date >= from && r.date <= to).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  if (appts.length) lines.push(L('Appointments: ', 'Afspraken: ') + appts.slice(0, 3).map(a => a.name || a.what || L('appointment', 'afspraak')).join(', ') + (appts.length > 3 ? ` +${appts.length - 3}` : ''));
  const paid = new Set(recs.filter(r => r.kind === 'fpaid').map(p => p.bill + '@' + p.date));
  const out = recs.filter(r => r.kind === 'fbills' && r.active !== false).flatMap(b => billDates(b, from, to).filter(d => !paid.has(b.id + '@' + d)).map(() => num(b.amount) || 0));
  if (out.length) lines.push(L(`${out.length} bill${out.length === 1 ? '' : 's'} going out, ${eur(out.reduce((a, b) => a + b, 0))}`, `${out.length} ${out.length === 1 ? 'rekening gaat' : 'rekeningen gaan'} eraf, ${eur(out.reduce((a, b) => a + b, 0))}`));
  const trip = (Array.isArray(prefs?.trips) ? prefs.trips : []).filter((t: any) => typeof t?.start === 'string' && t.start > today && t.start <= addDays(today, 21)).sort((a: any, b: any) => a.start.localeCompare(b.start))[0];
  if (trip) { const n = Math.round((fromISO(trip.start).getTime() - fromISO(today).getTime()) / 864e5); lines.push(L(`${trip.name || trip.dest?.name || 'Your trip'} in ${n} days`, `${trip.name || trip.dest?.name || 'Je reis'} over ${n} ${n === 1 ? 'dag' : 'dagen'}`)); }
  // the shopping day for the coming week, or the question when you haven't picked one
  const wk = addDays(today, 1), picked = shopPicked(prefs, wk);
  lines.push(picked ? L(`Shopping on ${dayName(picked)}`, `Boodschappen op ${dayName(picked)}`) : L('Which day do you shop this week? Tap to pick.', 'Op welke dag doe je deze week boodschappen? Tik om te kiezen.'));
  // tapping it opens Plan my week: one step per screen, starting with this overview
  lines.push(L('Tap to plan your week.', 'Tik om je week te plannen.'));
  return { title: L('Plan your week', 'Plan je week'), body: lines.join('\n'), url: './#plan/weekplan', tag: 'weekahead' };
}
// every morning, only when there is one: a smoke-free milestone, a free trial about to end, a warranty running out
function reminders(recs: Rec[], prefs: any, today: string) {
  const lines: string[] = [], ids: string[] = [], q = prefs?.quit;
  let page = 'overview';
  if (typeof q?.date === 'string' && q.date) {
    const d = Math.round((fromISO(today).getTime() - fromISO(q.date).getTime()) / 864e5);
    const ms: Record<number, string> = LG === 'nl' ? { 1: '1 dag', 3: '3 dagen', 7: '1 week', 14: '2 weken', 30: '1 maand', 60: '2 maanden', 90: '3 maanden', 182: '6 maanden', 365: '1 jaar' } : { 1: '1 day', 3: '3 days', 7: '1 week', 14: '2 weeks', 30: '1 month', 60: '2 months', 90: '3 months', 182: '6 months', 365: '1 year' };
    if (ms[d]) { const saved = d * (num(q.perDay) || 0) / (num(q.perPack) || 20) * (num(q.packPrice) || 0); lines.push(L(`${ms[d]} smoke-free!${saved ? ` You saved ${eur(saved)}.` : ''}`, `${ms[d]} rookvrij!${saved ? ` Je hebt ${eur(saved)} bespaard.` : ''}`)); page = 'body/clean'; ids.push(''); }
  }
  // a birthday in 2 weeks: time to pick or order a gift (from your gift ideas per person)
  const in14 = addDays(today, 14).slice(5), bdays = new Map<string, number>();
  for (const g of recs.filter(r => r.kind === 'gifts' && r.for)) { const k = String(g.for).trim(); if (!bdays.has(k)) bdays.set(k, 0); if (!['Given', 'Bought'].includes(g.status)) bdays.set(k, (bdays.get(k) || 0) + 1); }
  for (const g of recs.filter(r => r.kind === 'gifts' && r.occasion === 'Birthday' && String(r.date || '').slice(5) === in14 && r.for)) { const k = String(g.for).trim(); if (!bdays.has(k)) continue; const n = bdays.get(k) || 0; bdays.delete(k); lines.push(L(`${k}'s birthday is in 2 weeks${n ? `: you have ${n} gift ${n === 1 ? 'idea' : 'ideas'}` : '. Time to think of a gift'}`, `${k} is over 2 weken jarig${n ? `: je hebt ${n} ${n === 1 ? 'cadeau-idee' : 'cadeau-ideeën'}` : '. Tijd om aan een cadeau te denken'}`)); ids.push(g.id); page = 'care/gifts'; }
  for (const b of recs.filter(r => r.kind === 'fbills' && r.trialEnds === addDays(today, 2))) { lines.push(L(`Free trial of ${b.name} ends in 2 days`, `De proefperiode van ${b.name} stopt over 2 dagen`)); ids.push(b.id); page = 'money/repeats'; }
  for (const i of recs.filter(r => r.kind === 'inventory' && r.warranty === addDays(today, 14))) { lines.push(L(`Warranty of ${i.name} ends in 2 weeks`, `De garantie van ${i.name} loopt over 2 weken af`)); ids.push(i.id); page = 'home/inventory'; }
  // closet places are stored in Dutch: an English app shows them in English, the owner's app as they are
  const WHERE_EN: Record<string, string> = { Kleermaker: 'Tailor', Stomerij: 'Dry cleaner', Uitgeleend: 'Lent out', 'In de was': 'In the wash', 'In de koffer': 'In the suitcase' };
  const WHERE_NL: Record<string, string> = { Kleermaker: 'bij de kleermaker', Stomerij: 'bij de stomerij', 'In de was': 'in de was', 'In de koffer': 'in de koffer' };
  for (const i of recs.filter(r => r.kind === 'item' && ['Kleermaker', 'Stomerij', 'Uitgeleend', 'In de was', 'In de koffer'].includes(r.where) && typeof r.whereSince === 'string' && r.whereSince)) {
    const d = Math.round((fromISO(today).getTime() - fromISO(i.whereSince).getTime()) / 864e5), w = d / 7, wk = `${w} ${w === 1 ? 'week' : 'weken'}`;
    const where = LG === 'en' ? WHERE_EN[i.where] || i.where : i.where;
    if (d > 0 && d % 14 === 0) { ids.push(i.id); page = 'closet'; } if (d > 0 && d % 14 === 0) lines.push(i.where === 'Uitgeleend' ? L(`${i.name || 'A piece'} is lent out${i.loanTo ? ' to ' + i.loanTo : ''} for ${d / 7} weeks`, `${i.name || 'Een stuk'} is al ${wk} uitgeleend${i.loanTo ? ' aan ' + i.loanTo : ''}`) : L(`${i.name || 'A piece'} has been "${where}" for ${d / 7} weeks`, `${i.name || 'Een stuk'} is al ${wk} ${WHERE_NL[i.where] || `"${i.where}"`}`));
  }
  for (const o of recs.filter(r => r.kind === 'ftx' && r.returnBy === addDays(today, 2) && !r.returned && !r.kept)) { lines.push(L(`Last 2 days to return what you bought at ${String(o.name || 'a shop').split(/\s+/).slice(0, 2).join(' ')}`, `Nog 2 dagen om terug te brengen wat je kocht bij ${String(o.name || 'een winkel').split(/\s+/).slice(0, 2).join(' ')}`)); ids.push(o.id); page = 'money/today'; }
  for (const o of recs.filter(r => r.kind === 'orders' && r.status === 'Delivered' && r.returnBy === addDays(today, 2))) { lines.push(L(`Last 2 days to return ${o.name}${o.shop ? ' (' + o.shop + ')' : ''}`, `Nog 2 dagen om ${o.name}${o.shop ? ' (' + o.shop + ')' : ''} terug te sturen`)); ids.push(o.id); page = 'wish/orders'; }
  for (const o of recs.filter(r => r.kind === 'orders' && ['Ordered', 'Shipped'].includes(r.status || 'Ordered') && r.expected === today)) { lines.push(L(`${o.name} should arrive today`, `${o.name} komt vandaag als het goed is binnen`)); ids.push(o.id); page = 'wish/orders'; }
  for (const i of recs.filter(r => r.kind === 'insurance' && r.status !== 'Stopped' && r.renews === addDays(today, 30))) { lines.push(L(`${i.name} renews in a month: check if you want to keep it`, `${i.name} wordt over een maand verlengd: check of je hem wilt houden`)); ids.push(i.id); page = 'money/insurance'; }
  if (['11-15', '12-15'].includes(today.slice(5)) && recs.some(r => r.kind === 'insurance' && r.type === 'Zorgverzekering' && r.status !== 'Stopped')) { lines.push(L('You can switch health insurance until 31 December: compare now', 'Je kunt tot 31 december van zorgverzekering wisselen: vergelijk nu')); ids.push(''); page = 'money/insurance'; }
  return lines.length ? { title: lines.length === 1 ? L('Reminder', 'Herinnering') : L(`${lines.length} reminders`, `${lines.length} herinneringen`), body: lines.join('\n'), url: lines.length === 1 ? openUrl(page, ids) : './#overview', tag: 'reminders' } : null;
}

const DEAL_DATES: [string, string][] = [['draftBy', 'Draft for'], ['postBy', 'Post for'], ['due', 'Due:'], ['payBy', 'Payment from']];
// every morning, only when there is one: the steps of your posts for today (and any still open from before)
const STAGES = ['Idea', 'Planned', 'Scripting', 'Filming', 'Editing', 'Scheduled', 'Posted'];
const STEPS: [string, string, string][] = [['scriptOn', 'Write the script', 'Filming'], ['filmOn', 'Film', 'Editing'], ['editOn', 'Edit', 'Scheduled'], ['date', 'Post', 'Posted']];
// the Dutch labels of the steps and collab dates above, by key
const LABEL_NL: Record<string, string> = { scriptOn: 'Script schrijven', filmOn: 'Filmen', editOn: 'Bewerken', date: 'Posten', draftBy: 'Concept voor', postBy: 'Posten voor', due: 'Deadline:', payBy: 'Betaling van' };
function content(recs: Rec[], today: string) {
  const lines: string[] = [], ids: string[] = [];
  for (const p of recs.filter(r => r.kind === 'posts' && r.stage !== 'Posted')) for (const [k, label, upto] of STEPS) {
    const d = p[k]; if (!d || d > today || STAGES.indexOf(p.stage) >= STAGES.indexOf(upto)) continue;
    ids.push(p.id); lines.push(L(`${label}: ${p.name || 'a post'}${d < today ? ' (was due ' + d.slice(8, 10) + '/' + d.slice(5, 7) + ')' : ''}`, `${LABEL_NL[k]}: ${p.name || 'een post'}${d < today ? ' (moest af op ' + d.slice(8, 10) + '/' + d.slice(5, 7) + ')' : ''}`));
  }
  // collab deadlines today and tomorrow
  const tom = addDays(today, 1);
  for (const c of recs.filter(r => r.kind === 'deals' && !['Paid', 'Declined'].includes(r.status))) for (const [k, label] of DEAL_DATES) {
    const d = c[k]; if (d !== today && d !== tom) continue;
    if (k !== 'payBy' && c.status === 'Delivered') continue;
    ids.push(c.id); lines.push(L(`${label} ${c.name || 'collab'} ${d === today ? 'today' : 'tomorrow'}`, `${LABEL_NL[k]} ${c.name || 'collab'} ${d === today ? 'vandaag' : 'morgen'}`));
  }
  // good posts from exactly 3 months ago, ready to use again
  for (const p of recs.filter(r => r.kind === 'posts' && r.stage === 'Posted' && (r.repurpose || r.top) && r.date === addDays(today, -90))) { ids.push(p.id); lines.push(L(`Use again: ${p.name || 'a post'} (posted 3 months ago)`, `Opnieuw gebruiken: ${p.name || 'een post'} (3 maanden geleden gepost)`)); }
  return lines.length ? { title: lines.length === 1 ? L('Content today', 'Content vandaag') : L(`Content today: ${lines.length} steps`, `Content vandaag: ${lines.length} stappen`), body: lines.slice(0, 6).join('\n') + (lines.length > 6 ? L(`\nand ${lines.length - 6} more`, `\nen nog ${lines.length - 6}`) : ''), url: ids.length ? `./#social/plan?open=${ids[0]}` : './#social/plan', tag: 'content' } : null;
}

// mid-morning, when last night has no rating yet: one tap on the Sleep page (the charger may already have the hours)
function sleepask(recs: Rec[], today: string) {
  const n = recs.find(r => r.kind === 'sleep' && r.date === today);
  if (n && (n.quality || (n.rested != null && n.rested !== ''))) return null;
  const hrs = n && n.hours != null && n.hours !== '' ? String(n.hours).replace('.', ',') : '';
  const said = hrs && n && n.bed && n.up ? L(`You slept ${hrs} h (${n.bed} to ${n.up}). `, `Je sliep ${hrs} uur (${n.bed} tot ${n.up}). `) : n?.up ? L(`Up at ${n.up}. `, `Op om ${n.up}. `) : '';
  return { title: L('How did you sleep?', 'Hoe heb je geslapen?'), body: said + L('Tap to rate your night in one tap.', 'Tik om je nacht met één tik te beoordelen.'), url: `./#care/sleep?open=${n?.id || 'new-sleep'}`, tag: 'sleepask' };
}

// at 10, 12, 14, 16, 18 and 20 hours, only when you are behind on your drinks goal (Kitchen › Drinken)
function drinkNudge(recs: Rec[], prefs: any, today: string, hour: number) {
  const goal = Number(prefs?.drinkGoal) || 2000, log = recs.filter(r => r.kind === 'drinklog' && r.date === today);
  const waterLogged = log.filter(r => r.drink === 'water' || r.drink === 'bruis').length;
  const glasses = Number(recs.find(r => r.kind === 'water' && r.date === today)?.glasses) || 0;
  const total = log.reduce((n, r) => n + (Number(r.ml) || 0), 0) + Math.max(0, glasses - waterLogged) * 250;
  // only when nothing was logged for 3 hours (her choice, 11 Dec 2026): the newest drink or glass of today, else the morning
  const hm = (t: any) => { const m = /^(\d{1,2}):(\d{2})/.exec(String(t || '')); return m ? +m[1] * 60 + +m[2] : null; };
  const w = recs.find(r => r.kind === 'water' && r.date === today), wAt = w?.at ? Math.round((Number(w.at) % 864e5) / 6e4) : null;
  const times = [...log.map(r => hm(r.time)), wAt != null ? (wAt + 60) % 1440 : null].filter((x): x is number => x != null); // at is UTC ms: +60 for Amsterdam winter time, close enough
  const last = times.length ? Math.max(...times) : 8 * 60;
  if (total >= goal || hour * 60 - last < 180) return null;
  const l = (ml: number) => (Math.round(ml / 100) / 10).toFixed(1).replace('.', ',');
  return { title: L('Time for a drink? 💧', 'Tijd om wat te drinken? 💧'), body: L(`You are at ${l(total)} of ${l(goal)} L. Tap to add a glass.`, `Je zit op ${l(total)} van ${l(goal)} L. Tik om een glas toe te voegen.`), url: './#kitchen/drinks?open=go-dp-water', tag: 'drink' };
}

// three days before your period is likely, from your own average cycle: once per cycle (only one day matches)
function period(recs: Rec[], today: string) {
  const starts = recs.filter(r => r.kind === 'cycles' && typeof r.start === 'string' && r.start).map(r => r.start).sort();
  if (!starts.length) return null;
  const gaps: number[] = []; for (let i = 1; i < starts.length; i++) { const g = Math.round((fromISO(starts[i]).getTime() - fromISO(starts[i - 1]).getTime()) / 864e5); if (g >= 15 && g <= 60) gaps.push(g); }
  const recent = gaps.slice(-6), avg = recent.length ? Math.round(recent.reduce((a, b) => a + b, 0) / recent.length) : 28;
  const next = addDays(starts[starts.length - 1], avg);
  if (addDays(today, 3) !== next) return null;
  return { title: L('Your period is likely in 3 days', 'Je menstruatie komt waarschijnlijk over 3 dagen'), body: L('Check your pads or tampons, make the workouts lighter and plan a comfort meal: one tap each in Cycle.', 'Check je maandverband of tampons, maak je trainingen lichter en plan een troostmaaltijd: elk met één tik in Cyclus.'), url: './#care/cycle', tag: 'period' };
}
// on your first training day of the week: progress photos and measurements, once a week
function progress(recs: Rec[], prefs: any, today: string) {
  const mon = weekMon(today), WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const fw = prefs?.fitweek || {}, byName = (re: RegExp) => recs.find(r => r.kind === 'plans' && re.test(String(r.name || '')))?.id || '';
  // her own gym days (Gym C, A, B) as a fallback only in the original owner's app (no prefs.ai)
  const days = fw.days || (mine(prefs) ? { Mon: byName(/^Gym C/i), Wed: byName(/^Gym A/i), Fri: byName(/^Gym B/i) } : {});
  const planOn = (d: string) => { const w = recs.find(r => r.kind === 'workouts' && r.date === d && !r.skipped && (r.plan || r.type === 'Rest')); return w ? (w.type === 'Rest' ? '' : w.plan) : days[WD[(new Date(d + 'T12:00:00Z').getUTCDay() + 6) % 7]] || ''; };
  let first = ''; for (let i = 0; i < 7; i++) { const d = addDays(mon, i); if (planOn(d)) { first = d; break; } }
  if (first !== today) return null;
  if (recs.some(r => r.kind === 'body' && r.date >= mon && (r.front || r.side || r.back))) return null;
  return { title: L('Progress photos', 'Voortgangsfoto’s'), body: L('Your first training of the week: take a photo from the front, side and back, and measure yourself before you train.', 'Je eerste training van de week: maak een foto van voren, van opzij en van achteren, en meet jezelf voor je traint.'), url: './#fit/log?open=new-body', tag: 'progress' };
}
// a soft midday nudge when you have not trained or cleaned for 3 days or more (once a day, only what applies)
// the one task to open: today's planned workout, else the chore that waits longest (her choice, 11 Dec 2026)
function keepUrl(recs: Rec[], today: string, fit: boolean) {
  if (fit) { const w = recs.find(r => r.kind === 'workouts' && r.date === today && !r.done && !r.skipped); return w ? `./#body/today?open=go-dp-rec_${w.id}` : './#body/today'; }
  const c = recs.filter(r => r.kind === 'chores').sort((a, b) => String(a.last || '').localeCompare(String(b.last || '')))[0];
  return c ? `./#home/chores?open=${c.id}` : './#home/chores';
}
function keepup(recs: Rec[], today: string) {
  const last = (l: string[]) => l.filter(Boolean).sort().pop() || '';
  const fit = last(recs.filter(r => r.kind === 'workouts' && r.done && r.type !== 'Rest').map(r => String(r.date || '')));
  const home = last([...recs.filter(r => r.kind === 'chores').map(r => String(r.last || '')), ...recs.filter(r => r.kind === 'houselog').map(r => String(r.date || ''))]);
  const ago = (d: string) => d ? Math.round((fromISO(today).getTime() - fromISO(d).getTime()) / 864e5) : 99;
  const hasFit = recs.some(r => r.kind === 'workouts'), hasHome = recs.some(r => r.kind === 'chores');
  const f = hasFit && ago(fit) >= 3, h = hasHome && ago(home) >= 3;
  if (!f && !h) return null;
  const lines = [f ? L(`${ago(fit) >= 99 ? 'No training logged yet' : `${ago(fit)} days since you trained`}. A short session counts too.`, `${ago(fit) >= 99 ? 'Nog geen training gelogd' : `Al ${ago(fit)} dagen niet getraind`}. Een korte training telt ook.`) : '', h ? L(`${ago(home) >= 99 ? 'No cleaning logged yet' : `${ago(home)} days since you cleaned`}. 15 minutes is enough.`, `${ago(home) >= 99 ? 'Nog geen schoonmaak gelogd' : `Al ${ago(home)} dagen niet schoongemaakt`}. 15 minuten is genoeg.`) : ''].filter(Boolean);
  return { title: f && h ? L('Keep up: training and home', 'Bijblijven: trainen en huis') : f ? L('Time to move', 'Tijd om te bewegen') : L('A quick reset at home', 'Even snel opruimen thuis'), body: lines.join('\n'), url: keepUrl(recs, today, f), tag: 'keepup' };
}
// Sundays: a nudge for the skin diary when the last entry is 6 days old or more
function skindiary(recs: Rec[], today: string) {
  const last = recs.filter(r => r.kind === 'skinlog' && r.date).map(r => r.date).sort().pop();
  if (last && last > addDays(today, -6)) return null;
  return { title: L('Skin diary', 'Huiddagboek'), body: last ? L('A week has passed. Take three photos and note how your skin is.', 'Er is een week voorbij. Maak drie foto’s en schrijf op hoe je huid is.') : L('Start your skin diary: three photos and how your skin is today.', 'Begin je huiddagboek: drie foto’s en hoe je huid vandaag is.'), url: './#care/diary?open=new-skinlog', tag: 'skindiary' };
}
// on your shopping day (Kitchen › Deals): the grocery list per shop, fruit and veg at the market on Wed and Sat
function shopday(recs: Rec[], prefs: any, wd: string, today: string) {
  if (shopDateIn(prefs, weekMon(today)) !== today) return null;
  const list = recs.filter(r => r.kind === 'ingredients' && r.list);
  if (!list.length) return null;
  const mkt = wd === 'wed' || wd === 'sat', mname = recs.find(r => r.kind === 'shops' && r.type === 'Market')?.name || L('Market', 'Markt');
  const produce = (r: Rec) => /groente|fruit|vegetable|tomaat|komkommer|paprika|\bui\b|uien|wortel|appel|banaan|peer|citroen|limoen|gember|knoflook|courgette|broccoli|spinazie|paksoi|\bsla\b/i.test(`${r.category || ''} ${r.name || ''}`);
  const by: Record<string, string[]> = {};
  const any = L('Anywhere', 'Overal');
  for (const r of list) { const s = mkt && produce(r) ? mname : r.shop || any; (by[s] ||= []).push(r.name); }
  const lines = Object.entries(by).sort((a, b) => (a[0] === mname ? -1 : b[0] === mname ? 1 : a[0] === any ? 1 : b[0] === any ? -1 : a[0].localeCompare(b[0]))).map(([s, l]) => `${s}: ${l.slice(0, 8).join(', ')}${l.length > 8 ? ` +${l.length - 8}` : ''}`);
  return { title: L(`Shopping today: ${list.length} things`, `Vandaag boodschappen: ${list.length} dingen`), body: lines.slice(0, 6).join('\n'), url: './#kitchen/groceries', tag: 'shopday' };
}
// food check: a gentle nudge when a meal or the snack isn't ticked yet (only once you use the food check)
function eatNudge(recs: Rec[], today: string, what: 'Breakfast' | 'Lunch' | 'snack') {
  if (!recs.some(r => r.kind === 'nlog')) return null;
  const n = recs.find(r => r.kind === 'nlog' && r.date === today), meals = ([] as string[]).concat(n?.meals || []);
  if (what === 'snack' ? n?.snack : meals.includes(what)) return null;
  const away = recs.some(r => r.kind === 'meals' && r.date === today && r.slot === what && r.away);
  if (away) return null;
  const planned = recs.find(r => r.kind === 'meals' && r.date === today && r.slot === (what === 'snack' ? 'Snack' : what) && !r.away);
  const name = planned ? (recs.find(r => r.id === planned.recipe)?.name || planned.what) : '';
  const t = what === 'Breakfast' ? { title: L('Breakfast time', 'Tijd voor ontbijt'), body: name ? L(`On the plan: ${name}. Something small counts too.`, `Op het plan: ${name}. Iets kleins telt ook.`) : L('Something small counts too: bread with aged cheese or an egg.', 'Iets kleins telt ook: brood met oude kaas of een ei.') }
    : what === 'Lunch' ? { title: L('Lunch time', 'Tijd voor lunch'), body: name ? L(`On the plan: ${name}.`, `Op het plan: ${name}.`) : L('Time for lunch. A leftover or a sandwich is perfect.', 'Tijd voor lunch. Een restje of een boterham is perfect.') }
    : { title: L('Snack time', 'Tijd voor een tussendoortje'), body: L('Something hearty in between: cheese and crackers, an egg, or whatever you fancy.', 'Iets hartigs tussendoor: kaas met crackers, een ei, of waar je zin in hebt.') };
  return { ...t, url: `./#kitchen/today?open=go-dp-meal_${what}`, tag: 'eat' + what.toLowerCase() };
}
// Sundays: how the food week went, kind and short
function foodweek(recs: Rec[], today: string, prefs: any) {
  const days = Array.from({ length: 7 }, (_, k) => addDays(today, k - 6)), logs = days.map(d => recs.find(r => r.kind === 'nlog' && r.date === d));
  if (!logs.some(Boolean)) return null;
  const wg = Number(prefs?.waterGoal) || 8, cnt = (f: (n: any, d: string) => boolean) => days.filter((d, k) => f(logs[k], d)).length;
  const three = cnt(n => ([] as string[]).concat(n?.meals || []).length === 3), bf = cnt(n => ([] as string[]).concat(n?.meals || []).includes('Breakfast'));
  const veg = cnt(n => (Number(n?.veg) || 0) >= 250), fruit = cnt(n => (Number(n?.fruit) || 0) >= 1), soda = cnt(n => !!n?.nosoda), snack = cnt(n => !!n?.snack);
  const water = cnt((n, d) => (recs.find(r => r.kind === 'water' && r.date === d)?.glasses || 0) >= wg);
  const lows: [number, string][] = [[bf, L('Next week: put bread and cheese ready the night before, so breakfast takes a minute.', 'Volgende week: zet de avond ervoor brood en kaas klaar, dan kost ontbijt maar een minuut.')], [veg, L('Next week: add a handful of veg to lunch or dinner, frozen veg counts too.', 'Volgende week: doe een handje groente bij je lunch of avondeten, diepvriesgroente telt ook.')], [snack, L('Next week: keep cheese and crackers in reach for the afternoon.', 'Volgende week: houd kaas en crackers binnen handbereik voor de middag.')], [fruit, L('Next week: put fruit on the table where you see it.', 'Volgende week: zet fruit op tafel waar je het ziet.')], [soda, L('Next week: keep sparkling water with lemon in the fridge.', 'Volgende week: zet bruiswater met citroen in de koelkast.')], [water, L('Next week: a glass of water with every meal adds up fast.', 'Volgende week: een glas water bij elke maaltijd telt snel op.')]];
  const tip = lows.sort((a, b) => a[0] - b[0])[0][1];
  return { title: L('Your food week', 'Je eetweek'), body: L(`3 meals on ${three} of 7 days, breakfast ${bf}×, veg goal ${veg}×, fruit ${fruit}×, snack ${snack}×, no sugary drinks ${soda}×.\n${tip}`, `3 maaltijden op ${three} van de 7 dagen, ontbijt ${bf}×, groentedoel ${veg}×, fruit ${fruit}×, tussendoortje ${snack}×, geen suikerdrankjes ${soda}×.\n${tip}`), url: './#kitchen/today', tag: 'foodweek' };
}
// the 1st of the month: how the move list stands
function movelist(recs: Rec[], today: string, prefs: any) {
  if (!today.endsWith('-01')) return null;
  const OLD: Record<string, string> = { Wishlist: 'Idee', Ordered: 'Besteld', Have: 'Gekocht', Returned: 'Teruggestuurd', Gone: 'Weg' };
  const st = (r: Rec) => OLD[r.status] || r.status || 'Gekocht';
  const items = recs.filter(r => r.kind === 'inventory' && !['Teruggestuurd', 'Weg'].includes(st(r)));
  if (!items.length) return null;
  const avg = (id: string) => { const p = recs.filter(o => o.kind === 'invopts' && o.item === id && !o.archived && o.price != null).map(o => Number(o.price)); return p.length ? p.reduce((a, b) => a + b, 0) / p.length : 0; };
  const open = items.filter(r => ['Idee', 'Kiezen', 'Besteld'].includes(st(r))), done = items.length - open.length;
  const need = open.reduce((n, r) => n + (r.budget != null ? Number(r.budget) : avg(r.id)), 0) + recs.filter(r => r.kind === 'movecosts' && !r.paid).reduce((n, r) => n + (Number(r.budget) || 0), 0);
  const goal = recs.find(r => r.kind === 'fgoals' && /verhuiz/i.test(r.name || '')), saved = Number(goal?.saved) || 0;
  // the month of the move: her 2027-07 only as a fallback in the original owner's app (no prefs.ai); without a month, no saving tip
  const mm = prefs?.move?.month || (mine(prefs) ? '2027-07' : '');
  const m = String(mm || today.slice(0, 7)), months = Math.max(1, (Number(m.slice(0, 4)) - Number(today.slice(0, 4))) * 12 + Number(m.slice(5, 7)) - Number(today.slice(5, 7)));
  const first = open.filter(r => ['Eerste week', 'Must-have'].includes(r.priority)).map(r => r.name).slice(0, 4);
  const eur = (n: number) => '€' + Math.round(n).toLocaleString('nl-NL');
  return { title: L('Your move list', 'Je verhuislijst'), body: L(`${done} of ${items.length} bought. Still needed: ${eur(need)}${saved ? `, ${eur(saved)} saved` : ''}. ${mm ? `Put ${eur(Math.max(0, need - saved) / months)} aside per month.` : ''}`, `${done} van ${items.length} gekocht. Nog nodig: ${eur(need)}${saved ? `, ${eur(saved)} gespaard` : ''}. ${mm ? `Zet ${eur(Math.max(0, need - saved) / months)} per maand opzij.` : ''}`) + `${first.length ? `\n${L('First', 'Eerst', 'Eerst')}: ${first.join(', ')}.` : ''}`, url: './#home/inventory', tag: 'movelist' };
}
// leftover parts in the fridge (only the rice, only the veg) on their last day: use them tonight
function leftovers(recs: Rec[], today: string) {
  const l = recs.filter(r => r.kind === 'ingredients' && r.loPart && r.stock && r.location !== 'Vriezer' && r.expires === today);
  if (!l.length) return null;
  const names = l.map(r => String(r.name || '').toLowerCase()).filter(Boolean).join(', ');
  return { title: L('🥡 Leftovers to use today', '🥡 Restjes voor vandaag'), body: L(`${names}. Build a plate with ${l.length === 1 ? 'it' : 'them'} tonight.`, `${names}. Stel er vanavond een bord mee samen.`), url: './#kitchen/today', tag: 'leftovers' };
}
// Sundays: what has been in the freezer for 3 months or more
function freezer(recs: Rec[], today: string) {
  const old = recs.filter(r => r.kind === 'ingredients' && r.location === 'Vriezer' && r.stock !== false && r.frozen && r.frozen <= addDays(today, -90)).sort((a, b) => String(a.frozen).localeCompare(String(b.frozen)));
  if (!old.length) return null;
  return { title: old.length === 1 ? L('Use from the freezer', 'Op te maken uit de vriezer') : L(`Use from the freezer: ${old.length} things`, `Op te maken uit de vriezer: ${old.length} dingen`), body: L('In the freezer for 3 months or more: ', 'Al 3 maanden of langer in de vriezer: ') + old.slice(0, 6).map(r => r.name).join(', ') + (old.length > 6 ? L(` and ${old.length - 6} more`, ` en nog ${old.length - 6}`) : '') + '.', url: openUrl('kitchen/pantry', old.map(r => r.id)), tag: 'freezer' };
}
// Sundays: your posts for the coming week, step by step, and collab deadlines
function socialweek(recs: Rec[], today: string) {
  const from = addDays(today, 1), to = addDays(today, 7), lines: string[] = [];
  const day = (d: string) => new Date(d + 'T12:00:00Z').toLocaleDateString(LOC(), { weekday: 'short', timeZone: 'UTC' });
  const ev: [string, string][] = [];
  for (const p of recs.filter(r => r.kind === 'posts' && r.stage !== 'Posted')) for (const [k, label, upto] of STEPS) { const d = p[k]; if (d && d >= from && d <= to && STAGES.indexOf(p.stage) < STAGES.indexOf(upto)) ev.push([d, `${day(d)}: ${L(label, LABEL_NL[k]).toLowerCase()} ${p.name || L('a post', 'een post')}`]); }
  for (const c of recs.filter(r => r.kind === 'deals' && !['Paid', 'Declined'].includes(r.status))) for (const [k, label] of DEAL_DATES) { const d = c[k]; if (d && d >= from && d <= to) ev.push([d, `${day(d)}: ${L(label, LABEL_NL[k]).toLowerCase()} ${c.name || 'collab'}`]); }
  ev.sort((a, b) => a[0].localeCompare(b[0])); lines.push(...ev.map(e => e[1]));
  const open = recs.filter(r => r.kind === 'posts' && r.stage !== 'Posted' && !r.date).length;
  if (open) lines.push(L(`${open} post${open === 1 ? '' : 's'} without a post date yet`, `${open} ${open === 1 ? 'post' : 'posts'} nog zonder postdatum`));
  return ev.length || open ? { title: ev.length ? L(`Content next week: ${ev.length} step${ev.length === 1 ? '' : 's'}`, `Content volgende week: ${ev.length} ${ev.length === 1 ? 'stap' : 'stappen'}`) : L('Content next week', 'Content volgende week'), body: lines.slice(0, 8).join('\n') + (lines.length > 8 ? L(`\nand ${lines.length - 8} more`, `\nen nog ${lines.length - 8}`) : ''), url: './#social/plan', tag: 'socialweek' } : null;
}

// Prep for tomorrow (Kitchen settings, own time): tomorrow's planned meals that need a step ahead tonight.
// The same rules as the app: defrost, soak, marinate, overnight oats, dough to rise, slow cooker.
const KP_FROMFROZEN = /\b(peas|erwt|spinach|spinazie|berr|bessen|blueberr|frambo|aardbei|corn|mais|edamame|sperzie|green beans|broccoli|bloemkool|veg|groente|fruit|mango|ice|ijs|fries|friet|herbs|kruiden|ginger|gember)/i;
const KP_DEFROST = /chicken|\bkip|beef|\brund|gehakt|mince|pork|varken|fish|\bvis\b|salmon|zalm|\bcod\b|kabeljauw|shrimp|prawn|garnal|lamb|\blam\b|turkey|kalkoen|sausage|worst|steak|biefstuk|bread|brood|dough|deeg|pastry|stock|bouillon|tofu|filet|thigh|dij|soup|soep|curry|stew|stoof|sauce|saus/i;
const KP_RULES: [string, (t: string) => string][] = [
  ['oats', t => /overnight oats|overnight-oats/.test(t) ? L('make the overnight oats tonight.', 'maak vanavond de overnight oats.') : ''],
  ['soak', t => { const m = /\b(?:dried|gedroogde?)\s+((?:black |kidney |white |pinto |butter )?(?:chickpeas|kikkererwten|beans|bonen|lentils|linzen|peas|erwten))/.exec(t); if (m) return L(`soak the ${m[1]} tonight.`, `zet de ${m[1]} vanavond in de week.`); if (/\bsoak|\bweken\b|overnight in water/.test(t) && !/overnight oats/.test(t)) { const p = /(chickpeas|kikkererwten|beans|bonen|lentils|linzen|cashews)/.exec(t); if (p) return L(`soak the ${p[1]} tonight.`, `zet de ${p[1]} vanavond in de week.`); } return ''; }],
  ['marinate', t => /marinat|marinade/.test(t) ? L('put it in the marinade tonight.', 'leg het vanavond in de marinade.') : ''],
  ['dough', t => /\byeast\b|\bgist\b|dough (?:to )?rise|let (?:the )?dough|rise overnight|laten rijzen|\bproof|\bprove\b/.test(t) ? L('make the dough tonight so it can rise.', 'maak vanavond het deeg, dan kan het rijzen.') : ''],
  ['slow', t => /slow ?cooker/.test(t) ? L('fill the slow cooker pot tonight.', 'vul vanavond de pan van de slowcooker.') : '']
];
function prepFor(recs: Rec[], day: string) {
  const tom = addDays(day, 1), byId = new Map(recs.map(r => [r.id, r])), low = (v: unknown) => String(v || '').trim().toLowerCase();
  const frz = recs.filter(r => r.kind === 'ingredients' && r.location === 'Vriezer' && r.stock !== false && (r.stock || r.frozen));
  const out: string[] = [];
  for (const m of recs.filter(r => r.kind === 'meals' && r.date === tom && !r.away)) {
    const r = m.recipe ? byId.get(m.recipe) : null, name = r?.name || m.what || L('your meal', 'je maaltijd'), tips: string[] = [];
    const add = (s: string) => { if (!tips.includes(s)) tips.push(s); };
    if (m.freezer) add(L('move it from the freezer to the fridge tonight.', 'zet het vanavond van de vriezer in de koelkast.'));
    const il = Array.isArray(r?.ilines) ? r!.ilines : [];
    const lines = il.filter((x: any) => x && x.h == null).map((x: any) => low(typeof x === 'string' ? x : [x.q, x.u, x.n].filter(Boolean).join(' ')));
    const steps = Array.isArray(r?.steps) ? r!.steps.map(low) : [low(r?.instructions)];
    const ids = new Set([...(Array.isArray(r?.ingredients) ? r!.ingredients : []), ...(Array.isArray(m.ing) ? m.ing : [])]);
    let frzTip = '';
    for (const i of frz) { const n = low(i.name); if (n.length < 3 || KP_FROMFROZEN.test(n)) continue; if (ids.has(i.id) || lines.some((l: string) => l.includes(n))) { frzTip ||= L(`take the ${n} out of the freezer tonight.`, `haal de ${n} vanavond uit de vriezer.`); } }
    for (const l of lines) { const x = /(?:frozen|diepvries|bevroren)\s+([a-zà-ÿ][a-zà-ÿ -]{2,28})/.exec(l); if (x && KP_DEFROST.test(x[1])) frzTip ||= L(`take the ${x[1].trim()} out of the freezer tonight.`, `haal de ${x[1].trim()} vanavond uit de vriezer.`); }
    if (frzTip) add(frzTip);
    const txt = [low(r?.name), low(r?.summary), low(r?.notes), ...lines, ...steps, low(m.what), low(m.notes)].filter(Boolean).join(' \n ');
    for (const [, f] of KP_RULES) { const s = f(txt); if (s) add(s); }
    // Dutch: every tip starts with a capital; the other apps keep their text as it was
    if (tips.length) out.push(`${name}: ${(LG === 'nl' ? tips.map(s => s.replace(/^./, c => c.toUpperCase())) : tips).join(' ').replace(/^./, c => c.toUpperCase())}`);
  }
  return out.length ? { title: L('Prep for tomorrow', 'Voorbereiden voor morgen'), body: out.slice(0, 4).join('\n'), url: './#kitchen/today?open=go-prep', tag: 'prep' } : null;
}

/* ---------- sending ---------- */
async function send(uid: string, msg: { title: string; body: string; url?: string; tag?: string }) {
  if (CALM && !CALM_OK(msg.tag)) return 0;
  const { data: subs } = await sb.from('push_subs').select('endpoint,p256dh,auth').eq('user_id', uid);
  let ok = 0;
  for (const s of subs || []) {
    try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(msg), { TTL: 3600 }); ok++; }
    catch (e: any) { if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from('push_subs').delete().eq('endpoint', s.endpoint); else console.error(e); }
  }
  // the devices that really got it, not the number of subscriptions
  return ok;
}
// claims a slot for today; false when it was already sent
async function claim(uid: string, slot: string, day: string) {
  const { error } = await sb.from('push_log').insert({ user_id: uid, slot, day });
  return !error;
}
// the slots already sent (or checked) today, in one small read, so a tick reads her data only when something can still go out
async function seenToday(uid: string, slots: string[], day: string) {
  const l = [...new Set(slots.filter(Boolean))]; if (!l.length) return new Set<string>();
  const { data } = await sb.from('push_log').select('slot').eq('user_id', uid).eq('day', day).in('slot', l);
  return new Set((data || []).map((r: any) => r.slot));
}
// records of this user, only the kinds given (or all of them); suggestions left out: they are not final until she accepts them
async function loadRecs(uid: string, kinds?: string[]) {
  const rows: Rec[] = [];
  for (let from = 0; ; from += 1000) {
    let q = sb.from('records').select('id,kind,data').eq('user_id', uid);
    if (kinds) q = q.in('kind', kinds);
    const { data, error } = await q.range(from, from + 999);
    if (error) throw error;
    const list = data || [];
    rows.push(...list.filter((r: any) => !r.data?.sug).map((r: any) => ({ ...(r.data || {}), id: r.id, kind: r.kind })));
    if (list.length < 1000) break;
  }
  return rows;
}
async function loadAll(uid: string, withItems = true) {
  const rows = await loadRecs(uid);
  // closet pieces that are away (tailor, dry cleaner, lent out): only for the two-weekly nudge in reminders,
  // and only the pieces that are not in the closet are read
  if (withItems) {
    const { data: its } = await sb.from('items').select('id,data').eq('user_id', uid).not('data->>where', 'is', null).neq('data->>where', 'In de kast').limit(5000);
    for (const r of its || []) if (r.data?.where && r.data.where !== 'In de kast' && (r.data.status || 'closet') === 'closet') rows.push({ ...r.data, id: r.id, kind: 'item' });
  }
  return rows;
}
async function outfitToday(uid: string, day: string) {
  const { data } = await sb.from('days').select('data').eq('user_id', uid).eq('day', day).maybeSingle();
  const id = data?.data?.outfit; if (!id) return (data?.data?.items || []).length ? L('planned', 'gepland') : '';
  const { data: o } = await sb.from('outfits').select('data').eq('user_id', uid).eq('id', id).maybeSingle();
  return o?.data?.name || L('planned', 'gepland');
}

// your day rhythm (Plan › Settings): when you wake, so the morning bundle and the bedtime nudge follow you
const WD = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
function dayTimes(prefs: any, day: string) {
  const c = { wakeOffice: '06:30', wakeHome: '07:30', wakeWeekend: '09:00', sleep: 8, ...(prefs?.day || {}) };
  // office days from Kitchen settings; the original owner's Mon, Tue and Thu only in her own app (no prefs.ai)
  const office = ((Array.isArray(prefs?.food?.office) ? prefs.food.office : mine(prefs) ? ['Mon', 'Tue', 'Thu'] : []) as string[]).map(x => String(x).toLowerCase().slice(0, 3));
  const wake = (d: string) => { const wd = WD[new Date(d + 'T12:00:00Z').getUTCDay()]; return toMins(['sat', 'sun'].includes(wd) ? c.wakeWeekend : office.includes(wd) ? c.wakeOffice : c.wakeHome); };
  const bed = Math.min(wake(addDays(day, 1)) + 1440 - (Number(c.sleep) || 8) * 60, 1470);
  return { wake: wake(day), bed, tomorrowOffice: office.includes(WD[new Date(addDays(day, 1) + 'T12:00:00Z').getUTCDay()]), wakeTomorrow: wake(addDays(day, 1)) };
}
// weekdays from 23 Nov to 18 Dec 2026: the step of today from the fill-in plan (15 minutes), with a link to the page
const FILLPLAN: [string, string, string, string][] = [
  ['2026-11-23', 'Take all suggestions', 'Closet › To do, Group by "Missing field", tap "Take all suggestions" per group.', 'todo'],
  ['2026-11-24', 'Season in one go', 'Group by Type, "Select all" per group, pick Season in the bar.', 'todo'],
  ['2026-11-25', 'Occasion in one go', 'The same as yesterday, now with Occasion.', 'todo'],
  ['2026-11-26', 'Colour and material, 15 pieces', 'One by one, filter on Colour or Material, look at the label.', 'todo'],
  ['2026-11-27', 'Photos of pieces without one', 'Filter on Photo and take 5 to 10 photos.', 'todo'],
  ['2026-11-30', 'Check your pantry', 'Tap "Check pantry": Enough, Almost out or Out.', 'kitchen/pantry'],
  ['2026-12-01', 'Check household and freezer', 'Tap "Check household" and then "Check freezer".', 'kitchen/pantry'],
  ['2026-12-02', 'Category and where it is kept', 'Kitchen › To do, Ingredients: tap "Let Claude fill in" or fill in Category and Kept in.', 'kitchen/todo'],
  ['2026-12-03', 'Links for recipes without steps', 'Paste the link of the original with recipes that have no steps or photo.', 'kitchen/todo'],
  ['2026-12-04', 'Rate what you already cooked', 'One by one: Rating and Feels like.', 'kitchen/todo'],
  ['2026-12-07', 'Check your beauty products', 'Tap "Check beauty" and go card by card.', 'care/beauty'],
  ['2026-12-08', 'Let beauty be filled in', 'Body › To do, Beauty: tap "Let Claude fill in".', 'body/todo'],
  ['2026-12-09', 'Your routine: morning or evening', 'Set Morning or evening and the Step in your routine.', 'care/skin'],
  ['2026-12-10', 'What the night round did not find', 'Body › To do, Beauty: paste a link where it is still empty.', 'body/todo'],
  ['2026-12-11', 'Skin diary and perfume', 'A short note in your skin diary, and a Scent family for your perfumes.', 'care/diary'],
  ['2026-12-14', 'Share your workout videos', 'Share 3 to 5 videos with the share button (Naar A\'s Life).', 'fit/library'],
  ['2026-12-15', 'Let exercises be filled in', 'Body › To do, Exercises: tap "Let Claude fill in".', 'body/todo'],
  ['2026-12-16', 'Supplements', 'Tap "Let Claude fill in", fill in Amount, When to take and Use before yourself.', 'body/todo'],
  ['2026-12-17', 'Appointments and check-in', 'Set your next appointments with time, place and who. Do a check-in.', 'care/health'],
  ['2026-12-18', 'Sports gear', 'Tap "Check things", then fill in Category and a photo.', 'fit/gear']
];
// the same plan in Dutch, by date (step title, how)
const FILLPLAN_NL: Record<string, [string, string]> = {
  '2026-11-23': ['Alle suggesties overnemen', 'Kast › Te doen, groepeer op "Ontbrekend veld" en tik per groep op "Alle suggesties overnemen".'],
  '2026-11-24': ['Seizoen in één keer', 'Groepeer op Type, tik per groep op "Alles selecteren" en kies Seizoen in de balk.'],
  '2026-11-25': ['Gelegenheid in één keer', 'Hetzelfde als gisteren, nu met Gelegenheid.'],
  '2026-11-26': ['Kleur en materiaal, 15 stuks', 'Eén voor één: filter op Kleur of Materiaal en kijk op het label.'],
  '2026-11-27': ['Foto’s van stukken zonder foto', 'Filter op Foto en maak 5 tot 10 foto’s.'],
  '2026-11-30': ['Check je voorraad', 'Tik op "Voorraad checken": Genoeg, Bijna op of Op.'],
  '2026-12-01': ['Check huishouden en vriezer', 'Tik op "Huishouden checken" en daarna op "Vriezer checken".'],
  '2026-12-02': ['Categorie en waar het ligt', 'Keuken › Te doen, Ingrediënten: tik op "Laat Claude invullen" of vul Categorie en Bewaard in zelf in.'],
  '2026-12-03': ['Links voor recepten zonder stappen', 'Plak de link van het origineel bij recepten zonder stappen of foto.'],
  '2026-12-04': ['Beoordeel wat je al kookte', 'Eén voor één: Beoordeling en Voelt als.'],
  '2026-12-07': ['Check je beautyproducten', 'Tik op "Beauty checken" en ga kaart voor kaart.'],
  '2026-12-08': ['Laat beauty invullen', 'Lichaam › Te doen, Beauty: tik op "Laat Claude invullen".'],
  '2026-12-09': ['Je routine: ochtend of avond', 'Kies Ochtend of avond en de Stap in je routine.'],
  '2026-12-10': ['Wat de nachtronde niet vond', 'Lichaam › Te doen, Beauty: plak een link waar het nog leeg is.'],
  '2026-12-11': ['Huiddagboek en parfum', 'Een korte notitie in je huiddagboek, en een Geurfamilie voor je parfums.'],
  '2026-12-14': ['Deel je workoutvideo’s', 'Deel 3 tot 5 video’s met de deelknop (Naar A\'s Life).'],
  '2026-12-15': ['Laat oefeningen invullen', 'Lichaam › Te doen, Oefeningen: tik op "Laat Claude invullen".'],
  '2026-12-16': ['Supplementen', 'Tik op "Laat Claude invullen" en vul Hoeveelheid, Wanneer innemen en Gebruiken voor zelf in.'],
  '2026-12-17': ['Afspraken en check-in', 'Zet je volgende afspraken erin met tijd, plek en met wie. Doe een check-in.'],
  '2026-12-18': ['Sportspullen', 'Tik op "Spullen checken" en vul daarna Categorie en een foto in.']
};
const FILLOPEN: Record<string, string> = { '2026-12-11': 'new-skinlog', '2026-12-17': 'new-appts' };
function fillstep(today: string) {
  const i = FILLPLAN.findIndex(s => s[0] === today); if (i < 0) return null;
  const [, en, howEn, page] = FILLPLAN[i], nl = FILLPLAN_NL[today], t = L(en, nl?.[0] || en), how = L(howEn, nl?.[1] || howEn);
  return { title: L(`Your 15 minutes: ${t}`, `Jouw 15 minuten: ${t}`), body: L(`Step ${i + 1} of ${FILLPLAN.length}. ${how}`, `Stap ${i + 1} van ${FILLPLAN.length}. ${how}`), url: `./#${page}${FILLOPEN[today] ? '?open=' + FILLOPEN[today] : ''}`, tag: 'fillstep' };
}
// wind down (Care › Sleep): her own time, else 30 minutes before her usual bedtime from her nights (the app keeps it
// in prefs.windDown, so no records are read for it); without either, 30 minutes before the bed time from her day rhythm
function windDownAt(prefs: any, dt: { bed: number }) {
  const w = prefs?.windDown || {}, t = typeof w.at === 'string' && /^\d{1,2}:\d{2}$/.test(w.at) ? w.at : typeof w.auto === 'string' && /^\d{1,2}:\d{2}$/.test(w.auto) ? w.auto : '';
  return t ? toMins(t) : Math.min(dt.bed - 30, 1410);
}
const clock = (m: number) => `${String(Math.floor(((m % 1440) + 1440) % 1440 / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
// half an hour before bed: wind down, what's left for tonight, when the alarm goes
function bedtime(recs: Rec[], prefs: any, day: string, wd: string) {
  const t = dayTimes(prefs, day), nl = LG !== 'en', lines = [nl ? `Bed om ${clock(t.bed)}, wekker ${clock(t.wakeTomorrow)}${t.tomorrowOffice ? ' (kantoordag)' : ''}.` : `Bed at ${clock(t.bed)}, alarm at ${clock(t.wakeTomorrow)}${t.tomorrowOffice ? ' (office day)' : ''}.`];
  const ev = evening(recs, wd); if (ev) lines.push(...ev.body.split('\n'));
  lines.push(nl ? 'Licht dimmen, schermen weg, 2 minuten journalen.' : 'Dim the lights, screens away, 2 minutes of journaling.');
  if (t.tomorrowOffice) lines.push(nl ? 'Klaarzetten: outfit, lunch en tas.' : 'Get ready: outfit, lunch and bag.');
  return { title: L('How was your day?', 'Hoe was je dag?'), body: lines.slice(0, 6).join('\n'), url: './#overview?open=go-dp-routine_Evening', tag: 'bedtime' };
}
// planned routines on a day (the same rules as the app: weekdays from a date until an end, or loose dates; skipped days left out)
const WDS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
function routinesOn(recs: Rec[], day: string) {
  const wd = WDS[(fromISO(day).getUTCDay() + 6) % 7], byId = new Map(recs.filter(r => r.kind === 'rtn').map(r => [r.id, r]));
  return recs.filter((p: any) => p.kind === 'rplan' && byId.has(p.routine) && ![].concat(p.skip || []).includes(day) && ([].concat(p.dates || []).includes(day) || ([].concat(p.days || []).includes(wd) && day >= (p.from || '') && (!p.until || day <= p.until))))
    .map((p: any) => ({ p, r: byId.get(p.routine) as any, time: (p.times || {})[day] || p.time || '', done: [].concat(p.done || []).includes(day) })).sort((a, b) => String(a.time || '99').localeCompare(String(b.time || '99')));
}
// body care: a new brush head (on the day it is due, then weekly), the dentist every 6 months (on Mondays), a new product to review after 2 weeks
const dd = (a: string, b: string) => Math.round((fromISO(b).getTime() - fromISO(a).getTime()) / 864e5);
function bodycare(recs: Rec[], day: string) {
  const lines: string[] = []; let bcUrl = ''; // the first task opens straight away (her choice, 11 Dec 2026)
  const first = (u: string) => { if (!bcUrl) bcUrl = u; };
  for (const v of recs.filter((r: any) => r.kind === 'devices' && typeof r.headSince === 'string' && r.headSince) as any[]) { const left = (Number(v.every) || 90) - dd(v.headSince, day); if (left === 0 || (left < 0 && -left % 7 === 0)) { first(`./#care/bodycare?open=${v.id}`); } if (left === 0 || (left < 0 && -left % 7 === 0)) lines.push(L(`Time for a new head on your ${v.name || v.type || 'toothbrush'}${v.spare != null ? ` (${v.spare} spare)` : ''}`, `Tijd voor een nieuwe opzetborstel op je ${v.name || v.type || 'tandenborstel'}${v.spare != null ? ` (nog ${v.spare} op voorraad)` : ''}`)); }
  const dent = recs.filter((a: any) => a.kind === 'appts' && (a.type === 'Dentist' || /tandarts|dentist|mondhyg|hygi[eë]nist/i.test(`${a.what || ''}`))) as any[];
  if (WDS[(fromISO(day).getUTCDay() + 6) % 7] === 'Mon' && !dent.some(a => a.date >= day && !a.done)) { const last = dent.filter(a => typeof a.date === 'string' && a.date && (a.date < day || a.done)).sort((a, b) => b.date.localeCompare(a.date))[0]; if (!last || dd(last.date, day) >= 182) first('./#care/health?open=new-appts'); if (!last || dd(last.date, day) >= 182) lines.push(last ? L('Your dentist check-up is due: plan it this week', 'Je controle bij de tandarts is weer aan de beurt: plan hem deze week') : L('Plan a dentist or hygienist check-up (every 6 months)', 'Plan een controle bij de tandarts of mondhygiënist (elke 6 maanden)')); }
  for (const b of recs.filter((r: any) => r.kind === 'beauty' && ['Teeth', 'Body'].includes(r.type) && !r.rating && typeof (r.opened || r.bought) === 'string') as any[]) if (dd(b.opened || b.bought, day) === 14) first(`./#care/bodycare?open=${b.id}`); if (dd(b.opened || b.bought, day) === 14) lines.push(L(`How do you like ${b.name || 'your new product'}? Rate it in the app`, `Hoe bevalt ${b.name || 'je nieuwe product'}? Geef het een beoordeling in de app`));
  return lines.length ? { title: L('Body care', 'Lichaamsverzorging'), body: lines.slice(0, 3).join('\n'), url: bcUrl || './#care/bodycare', tag: 'bodycare' } : null;
}
function routinesMsg(recs: Rec[], day: string) {
  const l = routinesOn(recs, day).filter(o => !o.done && (o.r.remind || 'bundle') === 'bundle'); if (!l.length) return null;
  return { title: L('Routines today', 'Routines vandaag'), body: l.map(o => `${o.time ? o.time + ' ' : ''}${o.r.name || 'Routine'}`).join('\n'), url: `./#care/routines?open=go-rtn-${l[0].r.id}-${l[0].p.id}`, tag: 'routines' };
}
// SPF by the UV index: one push at the first reapply time on a day with UV 3 or more (the same rule as the card on
// Today: reapply 2 hours after the morning routine or the start of the high hours, whichever is later). Only for her
// own city in Settings, and not when she ticked Done or Skip today. Cheap checks first: no weather call before 2.5 hours
// after waking, only on the ticks at :00 and :30, and none once the push went out.
async function spfNudge(uid: string, prefs: any, now: { day: string; mins: number }, wake: number) {
  const p = prefs?.place;
  if (prefs?.notify?.spf?.on === false || !p?.name || !Number.isFinite(Number(p.lat)) || !Number.isFinite(Number(p.lon))) return 0;
  if ((prefs?.spf || {})[now.day]) return 0;
  if (now.mins < wake + 150 || now.mins > 19 * 60 || now.mins % 30 >= 5) return 0;
  const { data: had } = await sb.from('push_log').select('slot').eq('user_id', uid).eq('slot', 'spf').eq('day', now.day).limit(1);
  if (had?.length) return 0;
  let uv: number[] = [];
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${Number(p.lat).toFixed(4)}&longitude=${Number(p.lon).toFixed(4)}&timezone=auto&hourly=uv_index&start_date=${now.day}&end_date=${now.day}`);
    if (!r.ok) return 0; const hr = (await r.json())?.hourly; if (!hr?.time) return 0;
    uv = Array(24).fill(NaN); hr.time.forEach((t: string, j: number) => { if (String(t).startsWith(now.day)) uv[Number(String(t).slice(11, 13))] = Number(hr.uv_index?.[j]); });
  } catch { return 0; }
  const hi = uv.map((x, i) => x >= 3 ? i : -1).filter(i => i >= 0); if (!hi.length) return 0;
  const from = hi[0], to = hi[hi.length - 1] + 1, max = Math.round(Math.max(...uv.filter(Number.isFinite))), first = Math.max(from * 60, wake + 30) + 120;
  if (first >= to * 60 || now.mins < first || now.mins >= first + 30) return 0;
  if (!(await claim(uid, 'spf', now.day))) return 0;
  return send(uid, { title: L('☀️ Reapply your SPF', '☀️ Smeer opnieuw SPF'), body: L(`UV ${max} today, high until ${pad(to)}:00. A new layer now keeps you covered.`, `UV ${max} vandaag, hoog tot ${pad(to)}:00. Een nieuwe laag houdt je nu beschermd.`), url: './#care/skin?open=go-done-spf', tag: 'spf' });
}
// Leave on time: the app keeps the leave times of today and tomorrow in prefs.tpLeave (from the place, how she goes and the
// rain). A push 10 minutes before leaving, once per appointment. No read and no outside call: only her prefs.
async function leaveNudge(uid: string, prefs: any, now: { day: string; mins: number }) {
  if (prefs?.notify?.leave?.on === false) return 0;
  const l = (Array.isArray(prefs?.tpLeave) ? prefs.tpLeave : []).filter((x: any) => x && x.id && x.day === now.day && /^\d{1,2}:\d{2}$/.test(String(x.at || '')));
  let n = 0;
  for (const x of l) {
    const t0 = toMins(String(x.at)) - 10;
    if (now.mins < t0 || now.mins >= t0 + 15) continue;
    if (!(await claim(uid, 'leave:' + x.id, now.day))) continue;
    n += await send(uid, { title: L(`Leave at ${x.at}`, `Vertrek om ${x.at}`), body: L(`${String(x.title || 'Appointment').slice(0, 60)} at ${x.time || ''}. ${x.mins ? `About ${x.mins} min ${x.by || ''}`.trim() + '.' : ''}`, `${String(x.title || 'Afspraak').slice(0, 60)} om ${x.time || ''}. ${x.mins ? `Ongeveer ${x.mins} min ${x.by || ''}`.trim() + '.' : ''}`).trim(), url: `./#plan/week?open=${x.id}`, tag: 'leave:' + x.id });
  }
  return n;
}
const BUNDLES: Record<string, string[]> = {
  morning: ['routines', 'bodycare', 'morning', 'content', 'reminders', 'shopday', 'eatbf', 'payday', 'skindiary', 'freezer', 'progress', 'period'],
  midday: ['sleepask', 'eatlunch', 'eatsnack', 'bills', 'keepup'], // no leftovers message: they come first in Build a plate (her choice, 11 Dec 2026)
  evening: ['fillstep', 'shopask', 'weekly', 'weekahead', 'socialweek', 'foodweek', 'movelist'],
  bedtime: ['bedtime']
};
const SUNDAY = ['weekly', 'weekahead', 'socialweek', 'skindiary', 'freezer', 'foodweek', 'shopask'];
const LIGHT_PREFS = ['notify', 'calm', 'lang', 'ai', 'food', 'day', 'place', 'tpLeave', 'trips', 'windDown', 'spf', 'sortNudge', 'nails', 'prepOff', 'prepLater', 'prepDone', 'prepAt', 'drinkGoal', 'waterGoal', 'quit', 'snap'];
async function fullPrefs(uid: string) { const { data } = await sb.from('prefs').select('data').eq('user_id', uid).maybeSingle(); return data?.data || {}; }
async function runUser(uid: string, prefs: any, force = false, only: string[] | null = null) {
  useLang(prefs);
  const cfg = { ...DEF, ...(prefs?.notify || {}) }, tz = safeTz(cfg.tz || 'Europe/Amsterdam'), now = localNow(tz);
  CALM = !force && typeof prefs?.calm?.until === 'string' && prefs.calm.until >= now.day;
  const on = (k: string) => (!AI_SLOTS[k] || AI_SLOTS[k](prefs)) && (k === 'bedtime' ? cfg.bedtime?.on !== false : ({ ...DEF[k], ...(cfg[k] || {}) }).on && (!SUNDAY.includes(k) || now.wd === 'sun' || force));
  const inHour = (t: number) => force || (now.mins >= t && now.mins < t + 60);
  // quiet hours (Settings › Notifications): nothing goes out between from and to, except when you ask for a test
  const qm = (t: string) => { const [h, m] = String(t || '').split(':').map(Number); return isNaN(h) ? null : h * 60 + (m || 0); }, qf = qm(cfg.quiet?.from), qt = qm(cfg.quiet?.to);
  if (!force && cfg.quiet?.on !== false && qf != null && qt != null && qf !== qt && (qf < qt ? now.mins >= qf && now.mins < qt : now.mins >= qf || now.mins < qt)) return 0;
  const moment = (b: string) => cfg.moments?.[b] !== false;
  const dt = dayTimes(prefs, now.day), wkend = ['sat', 'sun'].includes(now.wd);
  const h = Math.floor(now.mins / 60), firstHalf = now.mins % 60 < 30, live = !only && moment('now');
  if (live) { try { await spfNudge(uid, prefs, now, dt.wake); } catch (e) { console.error(e); } }
  if (live) { try { await leaveNudge(uid, prefs, now); } catch (e) { console.error(e); } }

  // first work out what can be due on this tick, without reading anything; the data is read once, only when needed
  // the drinks reminder has its own rhythm: every two hours, once per hour slot, only when you are behind
  let drinkDue = live && !!cfg.drink?.on && h >= 11 && h <= 21 && now.mins % 60 < 5;
  // purchases to sort: at 21:00 the ones from today, on Sunday at 18:00 the whole week (still without products)
  const sortSun = now.wd === 'sun' && h === 18; let sortDue = live && prefs?.sortNudge !== false && (sortSun || h === 21) && firstHalf;
  // cuticle oil twice a day: at 11:00 and 22:00 a nudge when the tick on Today is still open
  const oilK = h === 11 ? 'oil:AM' : h === 22 ? 'oil:PM' : '';
  let oilDue = live && prefs?.nails?.oil !== false && !!oilK && now.mins % 60 < 5;
  if (oilDue) { const dp = prefs?._light ? ((await sb.from('prefs').select('dayplan:data->dayplan').eq('user_id', uid).maybeSingle()).data as any)?.dayplan : prefs?.dayplan; const dayDone = (dp || {})[now.day]?.done; if ((Array.isArray(dayDone) ? dayDone : []).includes(oilK)) oilDue = false; }
  // check-ins during the day at 11:00 and 16:00 (her choice, 11 Dec 2026); off in Settings with notify.checkin.on false
  const ciK = h === 11 ? 'Morning' : h === 16 ? 'Afternoon' : ''; let ciDue = live && cfg.checkin?.on !== false && !!ciK && firstHalf;
  // routines with "at its time": checked on every tick, from the two small routine lists only
  const rtnDue = live && now.mins % 30 < 5; // the message comes in the hour before: a look twice an hour is enough
  // prep for tomorrow: in the hour from her own time (Kitchen settings), and once more after "Remind me later"; not once she ticked Done
  const tom = addDays(now.day, 1), pl = prefs?.prepLater || {}, prepAt = toMins(String(prefs?.prepAt || '20:00')), later = pl.d === tom && pl.at ? toMins(String(pl.at)) : null;
  let prepK = only || prefs?.prepOff || prefs?.prepDone?.[tom] ? '' : now.mins >= prepAt && now.mins < prepAt + 60 ? 'prep' : later != null && now.mins >= later && now.mins < later + 60 ? 'prep:later' : '';
  // the bundles (or the separate messages when bundling is off)
  const bundled = cfg.bundle?.on !== false && cfg.bundle !== false;
  const at: Record<string, number> = { morning: dt.wake + 45, midday: 12 * 60 + 45 + (wkend ? 60 : 0), evening: 19 * 60, bedtime: windDownAt(prefs, dt) };
  let dueBundles = bundled ? Object.keys(BUNDLES).filter(b => moment(b) && inHour(at[b])) : [];
  const dueSlot = (k: string) => { if (k === 'bedtime') return inHour(windDownAt(prefs, dt)); const c = { ...DEF[k], ...(cfg[k] || {}) }; if (!c.time) return false; return inHour(toMins(c.time) + (['eatbf', 'eatlunch'].includes(k) && wkend ? 60 : 0)); };
  let slots = bundled ? [] : only ? only : ['routines', 'bodycare', 'morning', 'evening', 'bills', 'payday', 'weekly', 'weekahead', 'reminders', 'content', 'socialweek', 'skindiary', 'progress', 'period', 'sleepask', 'freezer', 'shopday', 'eatbf', 'eatlunch', 'eatsnack', 'foodweek', 'movelist', 'fillstep', 'bedtime', 'keepup'].filter(k => on(k) && dueSlot(k));
  // what was already sent or checked today is not read again: before, every 5-minute tick in a bundle's hour read all her
  // records, which used most of the data allowance (24 Dec 2026)
  if (!force) {
    const drinkK = 'drink' + Math.floor(h / 3), sortK = sortSun ? 'sort:week' : 'sort:day';
    const done = await seenToday(uid, [...dueBundles.map(b => 'b:' + b), ...(only ? [] : slots), drinkDue ? drinkK : '', sortDue ? sortK : '', oilDue ? oilK : '', prepK, ciDue ? 'checkin' + h : ''], now.day);
    dueBundles = dueBundles.filter(b => !done.has('b:' + b)); if (!only) slots = slots.filter(k => !done.has(k));
    if (done.has(drinkK)) drinkDue = false; if (done.has(sortK)) sortDue = false; if (oilK && done.has(oilK)) oilDue = false; if (prepK && done.has(prepK)) prepK = ''; if (done.has('checkin' + h)) ciDue = false;
  }
  const full = dueBundles.length > 0 || slots.length > 0;
  if (full && prefs?._light) prefs = await fullPrefs(uid);
  // nothing can be due: stop here, before any read
  if (!full && !drinkDue && !sortDue && !oilDue && !rtnDue && !prepK && !ciDue) return 0;
  // one read per run, shared by every block: everything when a bundle or message is due (closet pieces only when
  // reminders is part of it), else only the kinds the small nudges look at
  const kinds = new Set<string>();
  if (drinkDue) ['drinklog', 'water'].forEach(k => kinds.add(k));
  if (sortDue) kinds.add('ftx');
  if (oilDue) ['naillog', 'ingredients', 'nprods'].forEach(k => kinds.add(k));
  if (rtnDue) ['rtn', 'rplan'].forEach(k => kinds.add(k));
  if (prepK) ['meals', 'recipes', 'ingredients'].forEach(k => kinds.add(k));
  const withItems = (bundled ? dueBundles.flatMap(b => BUNDLES[b]) : slots).includes('reminders') && on('reminders');
  let loaded: Promise<Rec[]> | null = null;
  const recsOnce = () => (loaded ||= full ? loadAll(uid, withItems) : loadRecs(uid, [...kinds]));

  if (drinkDue) {
    const m = drinkNudge(await recsOnce(), prefs, now.day, h);
    if (m && (force || await claim(uid, 'drink' + Math.floor(h / 3), now.day))) await send(uid, m); // at most once per 3 hours
  }
  if (sortDue) {
    const recs = await recsOnce(), from = sortSun ? addDays(now.day, -6) : now.day;
    const l = recs.filter(r => r.kind === 'ftx' && !r.sorted && !r.bill && !r.transfer && !r.debt && (num(r.amount) || 0) > 0 && r.date >= from && r.date <= now.day && (!Array.isArray(r.items) || !r.items.length || r.items.some((e: any) => !e?.id)));
    const k = sortSun ? 'sort:week' : 'sort:day';
    if (!l.length && !force) await claim(uid, k, now.day);
    if (l.length && (force || await claim(uid, k, now.day)))
      await send(uid, { title: L('🛍 What did you buy?', '🛍 Wat heb je gekocht?'), body: L(`${l.length} ${l.length === 1 ? 'purchase' : 'purchases'} ${sortSun ? 'this week' : 'today'} to sort: `, `${l.length} ${l.length === 1 ? 'aankoop' : 'aankopen'} van ${sortSun ? 'deze week' : 'vandaag'} om te sorteren: `) + `${[...new Set(l.map(r => String(r.name || '').split(/\s+/).slice(0, 2).join(' ')))].slice(0, 3).join(', ')}`, url: './#money/today?open=go-sort', tag: 'sort' });
  }
  if (ciDue && (force || await claim(uid, 'checkin' + h, now.day)))
    await send(uid, { title: L('Check-in: how are you?', 'Check-in: hoe gaat het?'), body: L('Mood, energy and stress in three taps.', 'Stemming, energie en stress in drie tikken.'), url: `./#overview?open=go-checkin-${ciK}`, tag: 'checkin' });
  if (oilDue) {
    const recs = await recsOnce();
    if (recs.some(r => r.kind === 'naillog' || (r.kind === 'ingredients' && /cuticle/i.test(String(r.name || ''))) || (r.kind === 'nprods' && r.cat === 'Cuticle oil')) && (force || await claim(uid, oilK, now.day)))
      await send(uid, { title: L('💧 Cuticle oil', '💧 Nagelriemolie'), body: h === 11 ? L('Time to oil your cuticles. Tick it off on Today.', 'Tijd voor nagelriemolie. Vink het af op Vandaag.') : L('Cuticle oil before bed. Tick it off on Today.', 'Nagelriemolie voor het slapen. Vink het af op Vandaag.'), url: `./#overview?open=go-done-oil_${oilK === 'oil:AM' ? 'AM' : 'PM'}`, tag: 'oil' });
  }
  // routines with "at its time": a message in the hour before they start, once per routine and day
  if (rtnDue) {
    for (const o of routinesOn(await recsOnce(), now.day).filter(o => !o.done && o.time && o.r.remind === 'time')) {
      const [th, tm] = String(o.time).split(':').map(Number), t0 = th * 60 + (tm || 0);
      if (now.mins >= t0 - 60 && now.mins < t0 && (force || await claim(uid, 'rtn:' + o.p.id, now.day)))
        await send(uid, { title: L(`${o.r.name || 'Routine'} at ${o.time}`, `${o.r.name || 'Routine'} om ${o.time}`), body: L(`${[].concat(o.r.steps || []).length} steps${o.r.mins ? ', about ' + o.r.mins + ' min' : ''}. Tap to start.`, `${[].concat(o.r.steps || []).length} ${[].concat(o.r.steps || []).length === 1 ? 'stap' : 'stappen'}${o.r.mins ? ', ongeveer ' + o.r.mins + ' min' : ''}. Tik om te beginnen.`), url: './#care/routines', tag: 'rtn' });
    }
  }
  if (prepK) {
    const m = prepFor(await recsOnce(), now.day);
    if (m && await claim(uid, prepK, now.day)) await send(uid, m);
  }
  if (!full) return 0;
  const msgOf = async (recs: Rec[], k: string) => k === 'morning' ? morning(recs, now.day, await outfitToday(uid, now.day), prefs, await weatherLine(now.day, prefs?.place, mine(prefs))) : k === 'evening' ? evening(recs, now.wd, now.day, await outfitToday(uid, addDays(now.day, 1)))
    : k === 'routines' ? routinesMsg(recs, now.day) : k === 'bodycare' ? bodycare(recs, now.day)
    : k === 'bills' ? bills(recs, now.day) : k === 'payday' ? payday(recs, now.day) : k === 'weekahead' ? weekahead(recs, prefs, now.day)
    : k === 'reminders' ? reminders(recs, prefs, now.day) : k === 'content' ? content(recs, now.day) : k === 'socialweek' ? socialweek(recs, now.day) : k === 'skindiary' ? skindiary(recs, now.day) : k === 'progress' ? progress(recs, prefs, now.day) : k === 'period' ? period(recs, now.day) : k === 'sleepask' ? sleepask(recs, now.day) : k === 'freezer' ? freezer(recs, now.day) : k === 'leftovers' ? leftovers(recs, now.day)
    : k === 'shopday' ? shopday(recs, prefs, now.wd, now.day) : k === 'shopask' ? shopAsk(prefs, now.day) : k === 'eatbf' ? eatNudge(recs, now.day, 'Breakfast') : k === 'eatlunch' ? eatNudge(recs, now.day, 'Lunch') : k === 'eatsnack' ? eatNudge(recs, now.day, 'snack')
    : k === 'foodweek' ? foodweek(recs, now.day, prefs) : k === 'movelist' ? movelist(recs, now.day, prefs) : k === 'bedtime' ? bedtime(recs, prefs, now.day, now.wd) : k === 'weekly' ? weekly(recs, now.day) : k === 'fillstep' ? (AI_SLOTS.fillstep(prefs) ? fillstep(now.day) : null) : k === 'keepup' ? keepup(recs, now.day) : null;
  let sent = 0;
  const recs = await recsOnce();
  if (bundled) {
    // at most four a day: a morning, midday, evening and bedtime message that each gather what's due
    for (const b of dueBundles) {
      const msgs = []; for (const k of BUNDLES[b].filter(on)) { const m = await msgOf(recs, k); if (m) msgs.push(m); }
      if (!msgs.length) { if (!force) await claim(uid, 'b:' + b, now.day); continue; } // checked: not read again this hour
      if (!force && !(await claim(uid, 'b:' + b, now.day))) continue;
      const title = msgs.length === 1 ? msgs[0].title : ({ morning: L('Good morning', 'Goedemorgen'), midday: L('A quick moment', 'Even een momentje'), evening: L('This evening', 'Vanavond'), bedtime: L('Time to wind down', 'Tijd om tot rust te komen') } as Record<string, string>)[b];
      const body = msgs.length === 1 ? msgs[0].body : msgs.map(m => `${m.title}: ${String(m.body).split('\n')[0]}`).join('\n');
      if (await send(uid, { title, body: body.slice(0, 600), url: msgs[0].url, tag: 'bundle-' + b })) sent++;
    }
    return sent;
  }
  for (const k of slots) {
    const msg = await msgOf(recs, k); if (!msg) { if (!force && !only) await claim(uid, k, now.day); continue; }
    if (!force && !(await claim(uid, k, now.day))) continue;
    if (await send(uid, msg)) sent++;
  }
  return sent;
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
  try {
    // a test from the Settings page: signed in as you, sends to your devices right away
    const jwt = req.headers.get('authorization')?.replace(/^Bearer /, '');
    const body = (await req.json().catch(() => null)) || {};
    if (body.test) {
      const { data: u } = await sb.auth.getUser(jwt || '');
      if (!u?.user) return json({ error: 'not signed in' }, 401);
      const { data: lp } = await sb.from('prefs').select('data').eq('user_id', u.user.id).maybeSingle(); useLang(lp?.data);
      const n = await send(u.user.id, { title: 'A’s Life', body: L('Notifications work on this device.', 'Meldingen werken op dit apparaat.'), url: './#settings', tag: 'test' });
      return json({ devices: n });
    }
    // one notification from the Settings page, right now
    if (Array.isArray(body.only) && body.only.length) {
      const { data: u } = await sb.auth.getUser(jwt || '');
      if (!u?.user) return json({ error: 'not signed in' }, 401);
      const { data: p } = await sb.from('prefs').select('data').eq('user_id', u.user.id).maybeSingle();
      return json({ sent: await runUser(u.user.id, p?.data, true, body.only.map(String)) });
    }
    if (body.preview) {
      const { data: u } = await sb.auth.getUser(jwt || '');
      if (!u?.user) return json({ error: 'not signed in' }, 401);
      const { data: p } = await sb.from('prefs').select('data').eq('user_id', u.user.id).maybeSingle();
      return json({ sent: await runUser(u.user.id, p?.data, true) });
    }
    if (req.headers.get('x-cron-secret') !== Deno.env.get('CRON_SECRET')) return json({ error: 'forbidden' }, 403);
    const { data: subs } = await sb.from('push_subs').select('user_id');
    const users = [...new Set((subs || []).map((s: any) => s.user_id))];
    // everyone's settings in one read; runUser stops early for a user when nothing can be due
    // only the settings a tick looks at, not the whole settings row (it holds every day's plan and grows): the full row is
    // read for one user only when a message is really due (30 Dec 2026, data allowance)
    const { data: ps } = users.length ? await sb.from('prefs').select(['user_id', ...LIGHT_PREFS.map(k => `${k}:data->${k}`)].join(',')).in('user_id', users) : { data: [] as any[] };
    const prefsOf = new Map((ps || []).map((p: any) => { const { user_id, ...rest } = p; const d: any = { _light: true }; for (const [k, v] of Object.entries(rest)) if (v != null) d[k] = v; return [user_id, d]; }));
    let sent = 0;
    for (const uid of users) {
      try { sent += await runUser(uid, prefsOf.get(uid)); } catch (e) { console.error(uid, e); }
    }
    return json({ users: users.length, sent });
  } catch (e) { console.error(e); return json({ error: String(e) }, 500); }
});
