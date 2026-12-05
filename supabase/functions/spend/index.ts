// Apple Pay → A’s Life. An iPhone Shortcuts automation ("When I tap a Wallet card") posts each payment here:
// { "token": "...", "amount": "€ 12,50", "merchant": "Albert Heijn", "card": "ING", "account": "Creditcard" }.
// "account" is optional: the name of the account in the app; give each Wallet card its own automation with it.
// It saves the purchase in Money › Spending with the category (and account) you gave that shop last time,
// then sends a notification with what is left in that category, and warns at 80% and 100% of a budget.
// At a food place (a category like Lunch or Eating out, a well-known food shop, or a place you logged a meal at before)
// the notification asks "Wat at je bij ...?" and opens the app on that purchase with the Wat at je? sheet.
// Secrets: SPEND_TOKEN, SPEND_USER_ID, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY. Turn off "Verify JWT" for this function.
import { createClient } from 'npm:@supabase/supabase-js@2.50.0';
import webpush from 'npm:web-push@3.6.7';

const URL_ = Deno.env.get('SUPABASE_URL')!;
const sb = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
webpush.setVapidDetails(Deno.env.get('VAPID_SUBJECT') || URL_, Deno.env.get('VAPID_PUBLIC_KEY')!, Deno.env.get('VAPID_PRIVATE_KEY')!);
type Rec = Record<string, any> & { id: string; kind: string };

const pad = (n: number) => String(n).padStart(2, '0');
const iso = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
const fromISO = (s: string) => { const [y, m, d] = s.slice(0, 10).split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const addDays = (s: string, n: number) => { const d = fromISO(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const addMonths = (s: string, n: number) => { const d = fromISO(s), day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n); d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); return iso(d); };
// a time zone from Settings that Intl does not know falls back to Amsterdam, so the purchase is still saved
const safeTz = (tz: unknown) => { try { new Intl.DateTimeFormat('en-GB', { timeZone: String(tz) }); return String(tz); } catch { return 'Europe/Amsterdam'; } };
const localDay = (tz: string) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const num = (v: unknown) => (v === '' || v == null || isNaN(Number(v))) ? null : Number(v);
const eur = (n: number) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);
const norm = (s: unknown) => String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
// food places, kept the same as EAT_CAT and EAT_SHOP in life.js
const EAT_CAT = /lunch|\beten\b|uit eten|eating out|restaurant|take.?away|afhaal|food on the go|ontbijt|breakfast|dinner|diner|coffee|koffie|caf[eé]/i;
const EAT_SHOP = /\bcaf[eé]\b|bagel|lunch|bakker|restaurant|pizz|sushi|starbucks|mc ?donald|burger king|\bkfc\b|subway|anne ?& ?max|coffee company|thuisbezorgd|uber ?eats|deliveroo|la place|friteshuis|febo|domino|new york pizza|wagamama|doppio/i;

// "€ 1.234,56", "12.50", "-€3,20" → 1234.56, 12.5, 3.2
function parseAmount(v: unknown) {
  if (typeof v === 'number') return Math.abs(v);
  let s = String(v ?? '').replace(/[^\d.,]/g, '');
  if (s.includes(',') && s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
  else s = s.replace(/,/g, '');
  const n = Number(s); return isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null;
}

async function send(uid: string, msg: { title: string; body: string; url?: string; tag?: string }) {
  const { data: subs } = await sb.from('push_subs').select('endpoint,p256dh,auth').eq('user_id', uid);
  let ok = 0;
  for (const s of subs || []) {
    try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(msg), { TTL: 3600 }); ok++; }
    catch (e: any) { if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from('push_subs').delete().eq('endpoint', s.endpoint); else console.error(e); }
  }
  return ok;
}

Deno.serve(async req => {
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'Content-Type': 'application/json' } });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  try {
    const body = (await req.json().catch(() => null)) || {};
    const token = body.token || req.headers.get('x-spend-token');
    if (!token || token !== Deno.env.get('SPEND_TOKEN')) return json({ error: 'forbidden' }, 403);
    const uid = Deno.env.get('SPEND_USER_ID')!;
    const amount = parseAmount(body.amount), merchant = String(body.merchant || body.name || 'Apple Pay').trim().slice(0, 120), card = String(body.card || '').trim().slice(0, 80), wantAcc = String(body.account || '').trim().slice(0, 80);
    if (!amount) return json({ error: 'no amount' }, 400);

    const { data: p } = await sb.from('prefs').select('data').eq('user_id', uid).maybeSingle();
    const cfg = p?.data?.notify || {}, tz = safeTz(cfg.tz || 'Europe/Amsterdam'), day = localDay(tz);
    // the language of the app (Settings › Language); none saved is the original owner's app, which keeps its texts
    const lg = p?.data?.lang === 'nl' ? 'nl' : p?.data?.lang === 'en' ? 'en' : '';
    const L = (en: string, nl: string, mixed?: string) => lg === 'nl' ? nl : lg === '' && mixed !== undefined ? mixed : en;
    const { data: rows, error } = await sb.from('records').select('id,kind,data').eq('user_id', uid).in('kind', ['ftx', 'fcats', 'fset', 'faccounts', 'frules', 'eatplaces']);
    if (error) throw error;
    const recs: Rec[] = (rows || []).map((r: any) => ({ ...(r.data || {}), id: r.id, kind: r.kind }));
    const tx = recs.filter(r => r.kind === 'ftx').sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (Number(b.created) || 0) - (Number(a.created) || 0));

    // learn from what you chose before: the last purchase at this shop gives the category and account
    // a sort rule you set wins; otherwise the last purchase at this shop gives the category
    const rule = recs.filter(r => r.kind === 'frules' && r.contains).find(r => norm(merchant).includes(norm(r.contains)));
    const same = tx.filter(x => norm(x.name) === norm(merchant) || (rule?.rename && norm(x.name) === norm(rule.rename)));
    const category = rule?.category || same.find(x => x.category)?.category || '';
    // which account paid: the account the shortcut names, then the account that lists this Wallet card,
    // then the account this card paid from before, and only then the account used at this shop last time
    const accs = recs.filter(r => r.kind === 'faccounts' && !r.archived);
    const byName = wantAcc ? (accs.find(a => norm(a.name) === norm(wantAcc)) || accs.find(a => norm(a.name).includes(norm(wantAcc)) || norm(wantAcc).includes(norm(a.name)))) : null;
    const byCard = card ? accs.find(a => String(a.cards || '').split(/[,;\n]+/).map(norm).filter(Boolean).some(c => c === norm(card) || norm(card).includes(c))) : null;
    const account = byName?.id || byCard?.id || (card && tx.find(x => x.card && norm(x.card) === norm(card) && x.account)?.account) || same.find(x => x.account)?.account || '';
    const id = crypto.randomUUID();
    const data = { name: rule?.rename || merchant, amount, date: day, category, account, card, source: 'Apple Pay', created: Date.now() };
    const { error: e2 } = await sb.from('records').insert({ user_id: uid, id, kind: 'ftx', data });
    if (e2) throw e2;

    // the "in the moment" switch and your quiet hours (Settings › Notifications) hold these back
    const nowM = (() => { const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()).split(':').map(Number); return (h % 24) * 60 + m; })();
    const qm = (t: string) => { const [h, m] = String(t || '').split(':').map(Number); return isNaN(h) ? null : h * 60 + (m || 0); }, qf = qm(cfg.quiet?.from), qt = qm(cfg.quiet?.to);
    const hush = cfg.moments?.now === false || (cfg.quiet?.on !== false && qf != null && qt != null && qf !== qt && (qf < qt ? nowM >= qf && nowM < qt : nowM >= qf || nowM < qt));

    // what is left in that category since payday
    const cat = recs.find(r => r.kind === 'fcats' && r.id === category);
    let left = '', warn = '', warnSlot = '', warnDay = '';
    if (cat && num(cat.budget)) {
      let pd = recs.find(r => r.kind === 'fset')?.payday as string | undefined, start = addDays(day, -30);
      if (typeof pd === 'string' && pd) { for (let i = 0; pd <= day && i < 600; i++) pd = addMonths(pd, 1); start = addMonths(pd, -1); }
      const spent = [...tx, data as any].filter(x => x.category === category && !x.bill && !x.debt && x.date >= start && x.date <= day).reduce((n, x) => n + (num(x.amount) || 0), 0);
      const budget = num(cat.budget)!, pct = spent / budget;
      left = `${[cat.emoji, cat.name].filter(Boolean).join(' ')}: ` + L(`${spent <= budget ? eur(budget - spent) + ' left' : eur(spent - budget) + ' over'} of ${eur(budget)}`, `${spent <= budget ? eur(budget - spent) + ' over' : eur(spent - budget) + ' te veel'} van ${eur(budget)}`);
      // a warning held back by quiet hours is not marked as sent, so it comes with the next purchase in this category
      if (cfg.budget?.on !== false && !hush) for (const lvl of [1, 0.8]) {
        if (pct < lvl) continue;
        const slot = `budget${lvl * 100}:${category}`;
        const { data: had } = await sb.from('push_log').select('slot').eq('user_id', uid).eq('slot', slot).eq('day', start).limit(1);
        if (!had?.length) { warn = lvl === 1 ? L(`You've used all of ${cat.name || 'this category'} this pay.`, `Je hebt ${cat.name || 'deze categorie'} voor deze maand helemaal op.`) : L(`${cat.name || 'This category'} is at ${Math.round(pct * 100)}% of its budget.`, `${cat.name || 'Deze categorie'} zit op ${Math.round(pct * 100)}% van het budget.`); warnSlot = slot; warnDay = start; }
        break;
      }
    }
    // a food place: the same rules as the app (life.js eatPlaceOf), plus the places you logged a meal at before
    const catName = String(cat?.name || ''), place = merchant.replace(/^(ccv|sumup|zettle|izettle|sq|bck|pay\.nl|mollie|adyen)\s*[*_.]+\s*/i, '').replace(/\s{2,}.*$/, '').trim() || merchant;
    const ep = recs.find(r => r.kind === 'eatplaces' && (norm(r.key || r.name) === norm(place) || (Array.isArray(r.bank) && r.bank.includes(norm(data.name)))));
    const food = !!ep?.n || (!!catName && EAT_CAT.test(catName) && !/boodschap|grocer|supermarkt/i.test(catName)) || EAT_SHOP.test(merchant);
    let got = 0;
    if (hush) {}
    else if (cfg.applepay?.on !== false && food) got = await send(uid, { title: L(`🥪 What did you eat at ${ep?.name || place}?`, `🥪 Wat at je bij ${ep?.name || place}?`, `🥪 Wat at je bij ${ep?.name || place}?`), body: [L(`${eur(amount)} at ${merchant}`, `${eur(amount)} bij ${merchant}`), ep?.usual ? L(`Your usual: ${ep.usual}. Tap to add it to your food log, or pick something else.`, `Je vaste keuze: ${ep.usual}. Tik om het in je eetlog te zetten, of kies iets anders.`) : L('Tap to add it to your food log.', 'Tik om het in je eetlog te zetten.'), category ? left : '', warn].filter(Boolean).join('\n'), url: `./#money/spending?open=eat-${id}`, tag: 'spend-' + id });
    else if (cfg.applepay?.on !== false) got = await send(uid, { title: L(`${eur(amount)} at ${merchant}`, `${eur(amount)} bij ${merchant}`), body: [category ? left : L('Saved. Tap to pick a category; next time it goes there by itself.', 'Bewaard. Tik om een categorie te kiezen; de volgende keer gaat het er vanzelf heen.'), warn, cfg.sortNudge !== false ? L('🛍 Tap to say what you bought.', '🛍 Tik om te zeggen wat je kocht.') : ''].filter(Boolean).join('\n'), url: `./#money/spending?open=${id}`, tag: 'spend-' + id });
    else if (warn) got = await send(uid, { title: 'Budget', body: [warn, left].join('\n'), url: `./#money/spending?open=${id}`, tag: 'budget' });
    // only now, after a device really got it, the warning counts as sent
    if (warnSlot && got) await sb.from('push_log').insert({ user_id: uid, slot: warnSlot, day: warnDay });
    return json({ ok: true, id, category: cat?.name || null });
  } catch (e) { console.error(e); return json({ error: String(e) }, 500); }
});
