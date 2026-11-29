// Your Supabase project. Both values are safe to publish: the database only answers to you once you're signed in.
window.HANGTAG_CONFIG = {
  url: 'https://lrmfsuqbewrelpeozneg.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxybWZzdXFiZXdyZWxwZW96bmVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0MzY1NjQsImV4cCI6MjEwOTAxMjU2NH0.GLqKHfJyl5YcTndSTYjzWUfKfEo2bCyrMnJmbVZB2Pk',
  // public half of the notification key pair (safe to publish; the private half is a Supabase secret)
  vapidKey: 'BBMZ5qCHxUEKCsE1xA0grJ3DPTltPySXbFr4s53E697k82sWKB382fbMfBOXzP3S4vDX8J_0v9s_kSCE8ZElFBU'
};

// Who is this app for on this device? Three ways, decided on this device only:
// - "?demo" in the link: the empty app as a new user sees it, kept only in this browser (see demo.js)
// - someone with their own Supabase project: set up once with the welcome wizard, saved on this device
// - otherwise: the project above
(() => {
  try {
    if (/[?&]demo\b/.test(location.search)) sessionStorage.setItem('aslife-demo', '1');
    if (sessionStorage.getItem('aslife-demo')) { window.ASLIFE_DEMO = true; window.HANGTAG_CONFIG = { url: 'https://demo.invalid', key: 'demo' }; return; }
    const own = JSON.parse(localStorage.getItem('aslife-own') || 'null');
    if (own && /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(own.url) && own.key) window.HANGTAG_CONFIG = { url: own.url, key: own.key, vapidKey: own.vapidKey || '', own: true };
  } catch { }
})();

