// A's Life widget · always the newest version. Paste this once in Scriptable; it fetches widgets/aslife-home.js itself.
// ✏️ YOUR OWN COPY (a fork with your own Supabase project): fill in these three ONCE, here in Scriptable, not in GitHub.
// Left as they are, the widget uses the original owner's app and project.
const ASLIFE_REPO = 'andriettaaa/a-s-life';                        // your-github-name/your-repository (where the widget code comes from)
const ASLIFE_PROJECT = 'https://lrmfsuqbewrelpeozneg.supabase.co'; // your Project URL (Supabase › Project Settings › Data API)
const ASLIFE_APP = 'https://andriettaaa.github.io/a-s-life/';       // your app link
const fm = FileManager.local(), f = fm.joinPath(fm.documentsDirectory(), 'aslife-home-latest.js');
try {
  const r = new Request(`https://raw.githubusercontent.com/${ASLIFE_REPO}/main/widgets/aslife-home.js?t=` + Date.now()); r.timeoutInterval = 10;
  const code = await r.loadString(); if (code.includes('ListWidget')) fm.writeString(f, code);
} catch (e) { console.log(e); }
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
await new AsyncFunction('ASLIFE', fm.readString(f))({ project: ASLIFE_PROJECT, app: ASLIFE_APP });
