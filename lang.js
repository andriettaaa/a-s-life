/* A's Life in your language: English or Nederlands for everyone who uses the app with their own project.
   window.LANG is 'en', 'nl' or 'mixed'. 'mixed' is the original owner's app as it always was (mostly English, Dutch for
   clothing materials and care): nothing is translated there and nothing below runs.
   - prefs.lang ('en' | 'nl') is the choice, saved in your own project; null means "as now" (only offered to the owner).
   - Before sign-in (the welcome), the choice lives on this device in localStorage 'aslife-lang' (the preview: 'aslife-demo-lang').
   - The code is written in English. Dictionaries in lang/nl/<area>.js turn it into Dutch; lang/en/*.js turn the owner's
     Dutch leftovers (pantry categories, statuses) into English. The translation runs on the page itself (text and a few
     attributes), so no render function has to change. User-typed content sits inside translate="no" or data-raw and stays as typed.
   Dictionary file format (one per area):
     Object.assign((window.I18N_NL ||= {}), { 'English text': 'Nederlandse tekst' });
     (window.I18N_NL_RX ||= []).push([/^(\d+) to do$/, '$1 te doen']);
   Translators: open ?demo, choose Nederlands, then run I18N_MISSING() in the console (or the crawl script). */
(() => {
  'use strict';
  const OWNER_REF = 'lrmfsuqbewrelpeozneg';
  const CFG = () => window.HANGTAG_CONFIG || {};
  // anyone but the original owner: a project of their own, the preview, a fork's line, or no project yet (the welcome)
  const others = () => { const c = CFG(); return !!(c.none || c.own || window.ASLIFE_DEMO || (c.url && !String(c.url).includes(OWNER_REF))); };
  const ok = l => l === 'en' || l === 'nl';
  const KEY = () => window.ASLIFE_DEMO ? 'aslife-demo-lang' : 'aslife-lang';
  const stored = () => { try { const v = localStorage.getItem(KEY()) || (window.ASLIFE_DEMO ? localStorage.getItem('aslife-lang') : ''); return ok(v) ? v : ''; } catch { return ''; } };
  const store = v => { try { ok(v) ? localStorage.setItem(KEY(), v) : localStorage.removeItem(KEY()); } catch { } };
  // prefs: the signed-in prefs, or null before sign-in
  function resolve(prefs) {
    if (prefs && ok(prefs.lang)) return prefs.lang;
    if (prefs && !others()) return 'mixed';
    const s = stored(); if (s) return s;
    if (!others()) return 'mixed';
    return /^nl\b/i.test(navigator.language || '') ? 'nl' : 'en';
  }
  window.LANG = resolve(null);
  window.LOCALE = () => window.LANG === 'nl' ? 'nl-NL' : 'en-GB';
  // amounts: Dutch style (€ 12,50) in Nederlands, the app's own style (€12.50) otherwise
  window.MONEY_LOCALE = () => window.LANG === 'nl' ? 'nl-NL' : 'en-IE';

  /* ---------- the dictionary ---------- */
  const DICTS = { nl: () => [window.I18N_NL, window.I18N_NL_RX], en: () => [window.I18N_EN, window.I18N_EN_RX] };
  let MAP = null, RX = [], MEMO = new Map(), MAPLANG = '';
  const build = () => {
    MAPLANG = window.LANG; MEMO = new Map(); const [d, rx] = DICTS[MAPLANG]?.() || [];
    MAP = new Map(Object.entries(d || {})); RX = (rx || []).filter(r => r && r[0] instanceof RegExp);
  };
  const LEAD = /^([\s\p{Extended_Pictographic}️‍⃣·•✓✔︎→←↗＋+–-]+)([\s\S]*)$/u, TAIL = /^([\s\S]*?)([\s:…!?.]+)$/;
  function look(core) {
    const v = MAP.get(core); if (v != null) return v;
    for (const [re, rep] of RX) { re.lastIndex = 0; if (re.test(core)) { re.lastIndex = 0; return core.replace(re, rep); } }
    return null;
  }
  // the translation of s, or null when there is none
  function tr(s) {
    if (MAPLANG !== window.LANG || !MAP) build();
    if (!MAP.size && !RX.length) return null;
    if (MEMO.has(s)) return MEMO.get(s);
    let out = null;
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), pre = m[1], core = m[2], post = m[3];
    let v = look(core);
    if (v == null) { const l = LEAD.exec(core); if (l && l[2]) { const w = look(l[2]) ?? lookTail(l[2]); if (w != null) v = l[1] + w; } }
    if (v == null) v = lookTail(core);
    if (v != null) out = pre + v + post;
    if (MEMO.size > 30000) MEMO.clear();
    MEMO.set(s, out); return out;
  }
  function lookTail(c) { const t = TAIL.exec(c); if (!t || !t[1]) return null; const w = look(t[1]); return w == null ? null : w + t[2]; }
  const on = () => window.LANG === 'nl' || window.LANG === 'en';
  // t('English text'): the text in the chosen language (for code that builds strings outside the page, like a share text)
  window.t = s => (on() && typeof s === 'string' && s) ? (tr(s) ?? s) : s;
  // tl('English', 'Nederlands', 'owner'): pick by language; the owner's app ('mixed') gets the third one when given
  window.tl = (en, nl, mixed) => window.LANG === 'nl' ? nl : window.LANG === 'mixed' && mixed !== undefined ? mixed : en;

  /* ---------- translating the page ---------- */
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt', 'label', 'data-tip'];
  const SKIP = 'script,style,textarea,code,pre,[contenteditable=""],[contenteditable="true"],[data-raw],[translate="no"]';
  const ORIG = new WeakMap(); // text node -> [original, translated]
  const touched = new Set(); // weak refs of nodes and elements changed, to put back on a language switch
  const HAS_WORD = /\p{L}{2,}/u;
  const skipEl = el => !el || !!el.closest?.(SKIP);
  function doText(n) {
    const v = n.nodeValue; if (!v || !HAS_WORD.test(v)) return;
    const o = ORIG.get(n); if (o && o[1] === v) return; // already done
    const p = n.parentElement; if (skipEl(p)) return;
    const out = tr(v); if (out == null || out === v) return;
    // an <option> without a value submits its text: keep the original as its value
    if (p.tagName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', v.trim());
    ORIG.set(n, [v, out]); touched.add(new WeakRef(n)); n.nodeValue = out;
  }
  function doAttrs(el) {
    if (skipEl(el)) return;
    let st = el.__i18n;
    for (const a of ATTRS) {
      const v = el.getAttribute(a); if (!v || !HAS_WORD.test(v) || (st && st[a]?.[1] === v)) continue;
      const out = tr(v); if (out == null || out === v) continue;
      if (!st) { st = el.__i18n = {}; touched.add(new WeakRef(el)); }
      st[a] = [v, out]; el.setAttribute(a, out);
    }
    if (el.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type) && el.value && HAS_WORD.test(el.value)) {
      const v = el.value; if (st?.value?.[1] === v) return; const out = tr(v); if (out == null || out === v) return;
      if (!st) { st = el.__i18n = {}; touched.add(new WeakRef(el)); } st.value = [v, out]; el.value = out;
    }
  }
  const ELSEL = ATTRS.map(a => `[${a}]`).join(',') + ',input[type=button],input[type=submit]';
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1 && skipEl(root)) return;
    if (root.nodeType === 1 && root.matches(ELSEL)) doAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue && HAS_WORD.test(n.nodeValue) ? 1 : 3 });
    for (let n = tw.nextNode(); n; n = tw.nextNode()) doText(n);
    for (const el of root.querySelectorAll(ELSEL)) doAttrs(el);
  }
  let mo = null, queue = new Set(), raf = 0, busy = false;
  const enqueue = recs => { for (const r of recs) { if (r.type === 'childList') r.addedNodes.forEach(n => queue.add(n)); else queue.add(r.target); } };
  function flush() {
    raf = 0; if (busy || !on()) { queue.clear(); return; }
    busy = true;
    try { const q = [...queue]; queue.clear(); for (const n of q) if (n.isConnected) walk(n); }
    catch (e) { console.error(e); }
    finally { mo?.takeRecords(); busy = false; } // our own changes are not new work
  }
  function observe() {
    if (mo || !document.body) return;
    mo = new MutationObserver(recs => {
      if (busy) return;
      enqueue(recs);
      if (queue.size && !raf) raf = requestAnimationFrame(flush);
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  // translate the whole page now (after a render; the observer also catches what changes later)
  // (what the app changed before this call is still waiting in the observer: it is taken along, never dropped)
  window.I18N_RUN = (root = document.body) => {
    if (!on() || !root) return;
    if (mo) enqueue(mo.takeRecords());
    queue.add(root); if (raf) { cancelAnimationFrame(raf); raf = 0; } flush();
  };
  // put every translated text back to the code's own words (before a language switch)
  function restore() {
    if (mo) enqueue(mo.takeRecords());
    busy = true;
    try {
      for (const w of touched) {
        const n = w.deref(); if (!n) continue;
        if (n.nodeType === 3) { const o = ORIG.get(n); if (o && n.nodeValue === o[1]) n.nodeValue = o[0]; ORIG.delete(n); }
        else if (n.__i18n) { for (const [a, [v, out]] of Object.entries(n.__i18n)) { if (a === 'value') { if (n.value === out) n.value = v; } else if (n.getAttribute(a) === out) n.setAttribute(a, v); } delete n.__i18n; }
      }
      touched.clear();
    } finally { mo?.takeRecords(); busy = false; }
  }
  function apply(prev) {
    document.documentElement.lang = window.LANG === 'nl' ? 'nl' : 'en';
    if (prev && prev !== window.LANG) restore();
    if (on()) { observe(); window.I18N_RUN(); }
    else if (mo) { mo.disconnect(); mo = null; queue.clear(); }
  }

  /* ---------- choosing ---------- */
  // index.html fills these in: whether someone is signed in, how to save prefs, how to draw the page again
  window.LANG_HOOKS = window.LANG_HOOKS || {};
  // called with the signed-in prefs on every render: follows a choice made on another device
  window.langSync = prefs => {
    if (!prefs) return;
    if (ok(prefs.lang)) store(prefs.lang); else if (!others()) store('');
    const l = resolve(prefs); if (l === window.LANG) return;
    const prev = window.LANG; window.LANG = l; apply(prev);
  };
  // setLang('en' | 'nl' | 'mixed'): saves on this device and in prefs when signed in, then draws the page again
  // { save: false } only switches this device (the first-run steps save it with the rest)
  window.setLang = async (l, o = {}) => {
    if (!ok(l) && l !== 'mixed') return;
    if (l === 'mixed' && others()) l = 'en';
    store(l === 'mixed' ? '' : l);
    const H = window.LANG_HOOKS, prev = window.LANG; window.LANG = l; apply(prev);
    if (o.save !== false && H.signedIn?.()) { H.setLocal?.(l === 'mixed' ? null : l); try { await H.save?.({ lang: l === 'mixed' ? null : l }); } catch (e) { console.error(e); } }
    H.render?.();
  };

  /* ---------- for translators ---------- */
  // the visible strings with letters that have no translation yet (English left in a Dutch app, Dutch left in an English one)
  const DUTCHY = /\b(je|jij|het|een|niet|voor|naar|met|wat|wordt|zijn|nog|ook|bij|uit|van de|op de)\b/i;
  window.I18N_MISSING = (root = document.body) => {
    const out = new Set(); if (!on()) return [];
    // dates and times from the formatter are already in the right language
    const dw = new Set(); try { for (let i = 0; i < 12; i++) { const d = new Date(2026, i, 1 + i % 7); for (const o of [{ month: 'long' }, { month: 'short' }, { weekday: 'long' }, { weekday: 'short' }]) dw.add(d.toLocaleDateString(window.LOCALE(), o).toLowerCase().replace(/\.$/, '')); } } catch { }
    const isDate = s => { const w = s.toLowerCase().match(/\p{L}+/gu) || []; return w.length > 0 && w.every(x => dw.has(x)); };
    // text that already is a translation (a node the app re-drew after it was translated) is not missing
    const done = new Set(Object.values((DICTS[window.LANG]?.() || [])[0] || {}).map(x => String(x).replace(/\s+/g, ' ').trim()));
    // in an English app: also a known Dutch word or label (a value of the Dutch dictionaries) left on screen
    const nlv = window.LANG === 'en' ? new Set(Object.entries(window.I18N_NL || {}).filter(([k, v]) => k.trim().toLowerCase() !== String(v).trim().toLowerCase()).map(([, v]) => String(v).trim())) : new Set();
    const want = s => { s = s.replace(/\s+/g, ' ').trim(); if (!/[A-Za-z]{2,}/.test(s) || isDate(s) || done.has(s)) return; if (window.LANG === 'en' && !DUTCHY.test(s) && !nlv.has(s)) return; if (tr(s) != null) return; out.add(s); };
    const vis = el => !!el && (el.offsetParent !== null || el.getClientRects().length > 0) && getComputedStyle(el).visibility !== 'hidden';
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      const p = n.parentElement, v = n.nodeValue; if (!v || !/[A-Za-z]{2,}/.test(v) || skipEl(p) || !vis(p)) continue;
      const o = ORIG.get(n); if (o && o[1] === v) continue; want(v);
    }
    for (const el of root.querySelectorAll(ELSEL)) {
      if (skipEl(el) || !vis(el)) continue;
      for (const a of ATTRS) { const v = el.getAttribute(a); if (v && !(el.__i18n?.[a]?.[1] === v)) want(v); }
    }
    return [...out].sort();
  };

  // the setup guide opens in the reader's language: SETUP.nl.md in Nederlands, SETUP.md otherwise
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href*="SETUP"]'); if (!a) return;
    const h = a.getAttribute('href') || '';
    if (window.LANG === 'nl' && /\/SETUP\.md(#|$)/.test(h)) a.setAttribute('href', h.replace('/SETUP.md', '/SETUP.nl.md'));
    else if (window.LANG !== 'nl' && /\/SETUP\.nl\.md(#|$)/.test(h)) a.setAttribute('href', h.replace('/SETUP.nl.md', '/SETUP.md'));
  }, true);
  const start = () => apply(null);
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start, { once: true });
})();
