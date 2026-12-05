// Which Supabase project the app talks to, per web address (host). All values here are safe to publish: the
// database only answers to you once you're signed in, and vapidKey is the public half of the notification key pair
// (the private half is a Supabase secret).
//
// OWNER is the original owner's project: it only applies on her own address (and on this computer, for local tests).
// Never change OWNER or the first line of BY_HOST in a fork: that causes conflicts when you press "Sync fork".
// Your own fork? You don't have to change anything: on your address the app shows the welcome, where you connect
// your own project once per device. Want your project built in instead? Add ONE line of your own under the comment
// in BY_HOST, like this (your GitHub name, your Project URL, your publishable or anon key, your public VAPID key or ''):
//   'your-github-name.github.io': { url: 'https://YOUR-PROJECT-REF.supabase.co', key: 'sb_publishable_...', vapidKey: '' },
(() => {
  const OWNER = {
    url: 'https://lrmfsuqbewrelpeozneg.supabase.co',
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxybWZzdXFiZXdyZWxwZW96bmVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0MzY1NjQsImV4cCI6MjEwOTAxMjU2NH0.GLqKHfJyl5YcTndSTYjzWUfKfEo2bCyrMnJmbVZB2Pk',
    vapidKey: 'BBMZ5qCHxUEKCsE1xA0grJ3DPTltPySXbFr4s53E697k82sWKB382fbMfBOXzP3S4vDX8J_0v9s_kSCE8ZElFBU'
  };
  const BY_HOST = {
    'andriettaaa.github.io': OWNER, 'localhost': OWNER, '127.0.0.1': OWNER,
    // forks: your own line goes below this one
  };
  const OWNER_HOSTS = ['andriettaaa.github.io', 'localhost', '127.0.0.1'];
  let host = ''; try { host = location.hostname; } catch { }
  const mine = Object.prototype.hasOwnProperty.call(BY_HOST, host) ? BY_HOST[host] : null;
  // the project of this address. A fork's own line counts as "your own project" (own: true), like a project
  // connected in the welcome. No line for this address: no project (url ''), so the app shows the welcome.
  window.HANGTAG_CONFIG = mine && mine.url ? { url: mine.url, key: mine.key, vapidKey: mine.vapidKey || '', ...(OWNER_HOSTS.includes(host) ? {} : { own: true }) }
    : { url: '', key: '', vapidKey: '', none: true };
})();

// Who is this app for on this device? Decided on this device only:
// - "?demo" in the link: the empty app as a new user sees it, kept only in this browser (see demo.js)
// - someone with their own Supabase project: set up once with the welcome wizard, saved on this device
// - otherwise: the project of this address in BY_HOST above
// - no project at all (a fork's address without its own line): the welcome ("New here? Make your own A's Life")
(() => {
  try {
    if (/[?&]demo\b/.test(location.search)) sessionStorage.setItem('aslife-demo', '1');
    if (sessionStorage.getItem('aslife-demo')) { window.ASLIFE_DEMO = true; window.HANGTAG_CONFIG = { url: 'https://demo.invalid', key: 'demo' }; return; }
    const own = JSON.parse(localStorage.getItem('aslife-own') || 'null');
    if (own && /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(own.url) && own.key) window.HANGTAG_CONFIG = { url: own.url, key: own.key, vapidKey: own.vapidKey || '', own: true };
    // a fork's own line without a vapidKey: the public notification key saved in Settings on this device
    else if (own && own.vapidKey && window.HANGTAG_CONFIG.own && !window.HANGTAG_CONFIG.vapidKey) window.HANGTAG_CONFIG.vapidKey = own.vapidKey;
  } catch { }
})();
