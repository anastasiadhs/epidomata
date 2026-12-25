// The page "Get the app": every step in both languages, the pictures are there, the QR code leads to this page.
const fs = require('fs'), path = require('path'), W = path.join(__dirname, '../web'); let bad = 0; const no = m => { console.log('✗ ' + m); bad++; };
global.window = global; global.document = { addEventListener() {} }; require('../web/data.js'); require('../web/install.js');
if (Install.QR.u !== DATA.site + '#install') no('the QR code leads to another address. Run: python3 tools/qr.py ' + DATA.site);
const src = fs.readFileSync(path.join(W, 'install.js'), 'utf8'); if (/__[A-Z_]+__/.test(src)) no('a placeholder was left');
const size = f => { const b = fs.readFileSync(f); return b.toString('latin1', 12, 16) === 'VP8X' ? [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)] : [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; };
const esc = s => String(s), fold = (id, open, x) => x, seen = new Set(), all = [];
for (const lang of ['el', 'en']) for (const device of ['ios', 'android', 'pc']) for (const offer of [false, true]) for (const inApp of [false, true]) for (const installed of [false, true]) for (const native of device === 'android' ? [false, true] : [false]) {
  const S = { lang, open: {} }, g = { innerHTML: '', classList: { add() {}, remove() {} } }, box = { innerHTML: '' };
  const i = Install.create({ S, esc, $: () => g, fold, device, win: true, inApp, offer: () => offer, installed: () => installed, native: () => native, update: () => '', apk: 'x.apk', site: DATA.site, copy: async () => true });
  i.render(box); all.push([lang, box.innerHTML + i.card()]); for (const d of ['ios', 'android', 'pc']) { i.choose(d); all.push([lang, g.innerHTML]); }
}
for (const [lang, h] of all) {
  if (/undefined|\[object|null/.test(h)) no('something is missing in ' + lang + ': ' + h.slice(Math.max(0, h.search(/undefined|\[object|null/) - 80)).slice(0, 160));
  if (lang === 'en' && /<strong>[^<]*[Α-Ωα-ω]/.test(h)) no('Greek in an English step: ' + /<strong>[^<]*/.exec(h)[0]);
  for (const m of h.matchAll(/guide\/([\w-]+)\.webp" alt="" width="(\d+)" height="(\d+)"/g)) { seen.add(m[1]); const f = path.join(W, 'guide', m[1] + '.webp'); if (!fs.existsSync(f)) { no('no picture ' + m[1]); continue; } const s = size(f); if (s[0] !== +m[2] || s[1] !== +m[3]) no(`the size of ${m[1]} is ${s}`); }
}
for (const f of fs.readdirSync(path.join(W, 'guide'))) if (!seen.has(f.replace('.webp', ''))) no('a picture that no step shows: ' + f);
console.log(bad ? bad + ' problems' : `Install page: ${all.length} views, ${seen.size} pictures.`); process.exit(bad ? 1 : 0);
