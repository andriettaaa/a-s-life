/* How visual (Settings › Look): in Calm and Simple the app shows no emoji. This takes them out of the text on screen
   and puts them back when the page is very visual again. Line icons (svg) stay. Inputs and what you type are never touched.
   The level sits on <html data-visual="calm|simple">; no attribute is the very visual app (the original owner's default). */
(() => {
  'use strict';
  const EMO = /(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:️|⃣|\p{Emoji_Modifier}|‍(?:\p{Extended_Pictographic}|[♀♂])️?)*️?/gu;
  const HAS = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u;
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'CODE', 'PRE']);
  const ORIG = new WeakMap(); // text node -> [original, stripped]
  let busy = false;
  const on = () => document.documentElement.hasAttribute('data-visual');
  const skip = el => !el || SKIP.has(el.tagName) || el.isContentEditable || !!el.closest?.('[data-keepemoji], .emojipick, .emopick');
  const strip = s => s.replace(EMO, '').replace(/^[  ]+(?=\S)/, '').replace(/[  ]{2,}/g, ' ');
  function fix(n) {
    const v = n.nodeValue; if (!v) return;
    const o = ORIG.get(n);
    if (o && o[1] === v) return; // ours, unchanged
    if (!HAS.test(v)) { ORIG.delete(n); return; }
    if (skip(n.parentElement)) return;
    const out = strip(v); ORIG.set(n, [v, out]); n.nodeValue = out;
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fix(root); return; }
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) fix(n);
  }
  function restore(root = document.body) {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) { const o = ORIG.get(n); if (o && o[1] === n.nodeValue) n.nodeValue = o[0]; ORIG.delete(n); }
  }
  const mo = new MutationObserver(list => {
    if (busy || !on()) return; busy = true;
    try { for (const m of list) { if (m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(walk); } } finally { busy = false; }
  });
  const start = () => {
    mo.observe(document.body, { subtree: true, childList: true, characterData: true });
    let was = on(); if (was) walk(document.body);
    new MutationObserver(() => { const now = on(); if (now === was) return; was = now; busy = true; try { now ? walk(document.body) : restore(); } finally { busy = false; } })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-visual'] });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start, { once: true });
})();
