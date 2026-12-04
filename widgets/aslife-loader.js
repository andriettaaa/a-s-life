// A's Life widget · always the newest version. Paste this once in Scriptable; it fetches widgets/aslife-home.js itself.
const fm = FileManager.local(), f = fm.joinPath(fm.documentsDirectory(), 'aslife-home-latest.js');
try {
  const r = new Request('https://raw.githubusercontent.com/andriettaaa/a-s-life/main/widgets/aslife-home.js?t=' + Date.now()); r.timeoutInterval = 10;
  const code = await r.loadString(); if (code.includes('ListWidget')) fm.writeString(f, code);
} catch (e) { console.log(e); }
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
await new AsyncFunction(fm.readString(f))();
