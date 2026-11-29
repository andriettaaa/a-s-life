// "View as a new user": a pretend Supabase that lives only in this browser. Nothing leaves the device and your real data is never touched.
(() => {
  const KEY = 'aslife-demo-db', uid = '00000000-0000-4000-8000-00000000demo'.replace('demo', '0d30');
  let db; try { db = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { db = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { } };
  const PK = { items: ['id'], outfits: ['id'], days: ['day'], prefs: ['user_id'], records: ['id'], push_subs: ['endpoint'], push_log: ['slot', 'day'] };
  const rows = t => (db[t] ||= []);
  const same = (t, a, b) => (PK[t] || ['id']).every(k => String(a[k]) === String(b[k]));
  function query(t) {
    const f = []; let op = 'select', payload = null, order = null, from = 0, to = Infinity, one = false;
    const run = () => {
      let list = rows(t).filter(r => f.every(fn => fn(r)));
      if (op === 'upsert' || op === 'insert') {
        for (const r of [].concat(payload || [])) { const row = { user_id: uid, ...r }; const i = rows(t).findIndex(x => same(t, x, row)); i >= 0 ? rows(t)[i] = { ...rows(t)[i], ...row } : rows(t).push(row); }
        save(); return { data: null, error: null };
      }
      if (op === 'update') { for (const r of list) Object.assign(r, payload); save(); return { data: null, error: null }; }
      if (op === 'delete') { db[t] = rows(t).filter(r => !list.includes(r)); save(); return { data: null, error: null }; }
      if (order) list = [...list].sort((a, b) => String(a[order[0]]).localeCompare(String(b[order[0]])) * (order[1] ? 1 : -1));
      list = list.slice(from, to + 1).map(r => ({ ...r }));
      return one ? { data: list[0] || null, error: null } : { data: list, error: null, count: list.length };
    };
    const q = {
      select() { return q; }, eq(k, v) { f.push(r => String(r[k]) === String(v)); return q; }, neq(k, v) { f.push(r => String(r[k]) !== String(v)); return q; },
      in(k, vs) { const s = new Set(vs.map(String)); f.push(r => s.has(String(r[k]))); return q; }, gte(k, v) { f.push(r => r[k] >= v); return q; }, lte(k, v) { f.push(r => r[k] <= v); return q; },
      lt(k, v) { f.push(r => r[k] < v); return q; }, gt(k, v) { f.push(r => r[k] > v); return q; }, is() { return q; }, not() { return q; }, filter() { return q; }, match(o) { for (const [k, v] of Object.entries(o)) q.eq(k, v); return q; },
      order(k, o = {}) { order = [k, o.ascending !== false]; return q; }, range(a, b) { from = a; to = b; return q; }, limit(n) { to = from + n - 1; return q; },
      maybeSingle() { one = true; return Promise.resolve(run()); }, single() { one = true; return Promise.resolve(run()); },
      upsert(v) { op = 'upsert'; payload = v; return q; }, insert(v) { op = 'insert'; payload = v; return q; }, update(v) { op = 'update'; payload = v; return q; }, delete() { op = 'delete'; return q; },
      then(ok, bad) { try { return Promise.resolve(run()).then(ok, bad); } catch (e) { return Promise.reject(e).then(ok, bad); } }
    };
    return q;
  }
  const session = { user: { id: uid, email: 'new@example.com' }, access_token: 'demo' };
  const bucket = () => ({ upload: async () => ({ error: null }), getPublicUrl: () => ({ data: { publicUrl: '' } }), createSignedUrl: async () => ({ data: { signedUrl: '' }, error: null }), remove: async () => ({ error: null }), list: async () => ({ data: [], error: null }) });
  window.supabase = { createClient: () => ({
    auth: { onAuthStateChange: cb => { setTimeout(() => cb('INITIAL_SESSION', session), 0); return { data: { subscription: { unsubscribe() { } } } }; }, getSession: async () => ({ data: { session } }), getUser: async () => ({ data: { user: session.user } }),
      signOut: async () => { leaveDemo(); return {}; }, signInWithPassword: async () => ({ data: { session }, error: null }), signUp: async () => ({ data: { session }, error: null }), updateUser: async () => ({ data: {}, error: null }) },
    from: query, rpc: async () => ({ data: null, error: null }),
    channel: () => { const c = { on: () => c, subscribe: () => c, unsubscribe() { } }; return c; }, removeChannel() { },
    storage: { from: bucket }, functions: { invoke: async () => ({ data: {}, error: null }) }
  }) };
  // a band on top: you are looking at the empty version, and the way out
  function leaveDemo() { try { sessionStorage.removeItem('aslife-demo'); } catch { } location.href = location.pathname + '#overview'; }
  window.ASLIFE_DEMO_RESET = () => { try { localStorage.removeItem(KEY); } catch { } location.reload(); };
  window.ASLIFE_DEMO_LEAVE = leaveDemo;
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div'); b.className = 'demoband';
    b.innerHTML = '<span>👀 You are viewing A’s Life as a new user. Nothing here touches your own data.</span><button type="button" data-demoreset>Start over</button><button type="button" data-demoleave>Back to my app</button>';
    document.body.prepend(b);
    b.querySelector('[data-demoreset]').onclick = window.ASLIFE_DEMO_RESET; b.querySelector('[data-demoleave]').onclick = leaveDemo;
  });
})();
