// The pages in the iPhone's browser. "node tests/iphone.js webkit": Safari's engine through Playwright, every page and one whole
// application. "node tests/iphone.js simulator": Safari itself on a simulated iPhone (macOS). "node tests/iphone.js taps": the same Safari
// in Greek, with real taps and typing (tests/ios). See .github/workflows/iphone-check.yml
const http = require('http'), fs = require('fs'), path = require('path'), { execSync, spawn } = require('child_process');
const WEB = path.join(__dirname, '../web'), PORT = 8123, U = `http://localhost:${PORT}/`, wait = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', woff2: 'font/woff2', png: 'image/png', webmanifest: 'application/manifest+json', ics: 'text/calendar; charset=utf-8', xml: 'application/xml' };
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
// Notes everything that goes wrong inside the page, also what its own security policy blocks.
const WATCH = `window.__bad=[];addEventListener('error',e=>__bad.push('error '+(e.message||(e.target&&(e.target.src||e.target.href)))),true);addEventListener('unhandledrejection',e=>__bad.push('promise '+e.reason));document.addEventListener('securitypolicyviolation',e=>__bad.push('policy '+e.violatedDirective+' '+e.blockedURI));`;
const PAGES = ['home', 'benefits', 'benefit-housing', 'search', 'search-2', 'my-results', 'alerts', 'about', 'legal', 'install', 'apply-housing', 'apply-housing-2', 'apply-housing-3', 'apply-housing-4', 'apply-housing-5', 'apply-elderly-2', 'apply-elderly-3', 'apply-rent'];
const VALS = { last: 'Παπαδοπούλου', first: 'Μαρία', afm: '012345670', amka: '05035401230', iban: 'GR1601101250000000012300695', mobile: '6912345678', supply: '123456789' };
const WIDE = "Math.max(0,document.documentElement.scrollWidth-innerWidth)";

// Runs inside Safari on the simulated iPhone when the address has ?do=print, and reports back to the server below.
const DO = `(()=>{const q=new URLSearchParams(location.search).get('do');if(!q)return;const w=ms=>new Promise(r=>setTimeout(r,ms)),say=o=>fetch('__log',{method:'POST',body:JSON.stringify(o)}),$=x=>document.querySelector(x),V=${JSON.stringify(VALS)};
addEventListener('load',async()=>{try{await w(1500);const wide=[];for(const h of ${JSON.stringify(PAGES)}){location.hash=h;await w(300);const x=${WIDE};if(x>0)wide.push(h+' +'+x)}
location.hash='apply-housing-2';await w(500);for(const k in V){const i=$('[data-v="'+k+'"]');i.value=V[k];for(const e of ['input','change'])i.dispatchEvent(new Event(e,{bubbles:true}))}
for(let n=0;n<2&&/-2$/.test(location.hash);n++){$('#anext').click();await w(900)}
await say({at:location.hash,width:innerWidth,wide,bad:window.__bad,papers:[...document.querySelectorAll('.paper h3')].map(x=>x.textContent),buttons:[...document.querySelectorAll('#abox .gobtns button')].map(b=>b.textContent),safari:(/Version.[0-9.]+/.exec(navigator.userAgent)||[])[0]});
$('[data-act="a'+q+'"]').click();await w(5000);await say({did:q,message:$('#amsg').textContent,bad:window.__bad})}catch(e){say({bad:[String(e)]})}})})()`;
const told = [];
http.createServer((q, s) => {
  if (q.url === '/__log') { let b = ''; q.on('data', d => { b += d; }); q.on('end', () => { console.log('safari says', b); told.push(JSON.parse(b)); s.writeHead(204); s.end(); }); return; }
  let f = decodeURIComponent(q.url.split('?')[0]); if (f === '/__watch.js') { s.writeHead(200, { 'content-type': TYPES.js }); return s.end(WATCH + DO); }
  if (f.endsWith('/')) f += 'index.html'; const p = path.join(WEB, f); if (!p.startsWith(WEB) || !fs.existsSync(p)) { s.writeHead(404); return s.end(); }
  let b = fs.readFileSync(p); if (f === '/index.html') b = b.toString().replace(/\{\{SITE\}\}/g, U.slice(0, -1)).replace('</title>', '</title><script src="__watch.js"></script>');
  s.writeHead(200, { 'content-type': TYPES[p.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); s.end(b);
}).listen(PORT);

async function engine() {
  const { webkit, devices } = require('playwright'), b = await webkit.launch(); console.log('webkit', b.version());
  const open = async o => { const c = await b.newContext({ locale: 'el-GR', timezoneId: 'Europe/Athens', acceptDownloads: true, ...o }), p = await c.newPage(); p.on('pageerror', e => ok(false, 'page error ' + e.message.slice(0, 200))); p.on('request', r => { if (!/^(http:\/\/localhost|blob:|data:)/.test(r.url())) ok(false, 'asks another site: ' + r.url()); }); return p; };
  const phone = devices['iPhone 14'];
  for (const [name, o] of [['iPhone', phone], ['small iPhone', { ...phone, viewport: { width: 320, height: 568 } }], ['dark', { ...phone, colorScheme: 'dark' }], ['Mac', { viewport: { width: 1280, height: 800 } }]]) {
    const p = await open(o), wide = [], empty = [];
    await p.goto(U); await p.waitForSelector('#lead:not(:empty)');
    if (name === 'iPhone') { await p.fill('#tellin', 'έχω δύο παιδιά, νοικιάζω και βγάζω 9000 το χρόνο'); await p.click('#tell .btn'); await wait(900); const t = await p.innerText('#asstlog'); ok(/παιδιά/i.test(t), 'the assistant answers: ' + t.slice(0, 140).replace(/\n/g, ' ')); await p.screenshot({ path: 'out/w-assistant.png' }); await p.click('#asstx'); }
    for (const h of PAGES) for (const lang of ['el', 'en']) {
      await p.evaluate(x => { location.hash = x; }, h); await wait(60); if (await p.evaluate(() => document.documentElement.lang) !== lang) { await p.evaluate(l => document.querySelector(`[data-lang="${l}"]`).click(), lang); await wait(60); }
      const w = await p.evaluate(WIDE); if (w > 0) wide.push(h + ' ' + lang + ' +' + w); if ((await p.evaluate(() => document.querySelector('.view:not([hidden])').innerText.length)) < 60) empty.push(h + ' ' + lang);
      if (lang === 'el' && (name === 'iPhone' || name === 'dark') && ['home', 'benefits', 'alerts', 'apply-housing', 'apply-housing-2', 'apply-housing-3', 'apply-housing-4'].includes(h)) { await wait(250); await p.screenshot({ path: `out/w-${name === 'dark' ? 'dark-' : ''}${h}.png` }); }
    }
    ok(!wide.length, `${name}: nothing wider than the screen ${wide.join(', ')}`); ok(!empty.length, `${name}: no empty page ${empty.join(', ')}`);
    const b1 = await p.evaluate(() => window.__bad); ok(!b1.length, `${name}: nothing blocked, no errors ${[...new Set(b1)].slice(0, 5).join(' | ')}`); await p.context().close();
  }
  // On a computer the papers are downloaded.
  const m = await open({ viewport: { width: 1280, height: 800 } }); await m.goto(U + '#apply-housing-3'); await m.waitForSelector('.paper'); const [d] = await Promise.all([m.waitForEvent('download', { timeout: 20000 }), m.click('[data-act="apdf"]')]); await d.saveAs('out/paper-mac.pdf'); ok(fs.statSync('out/paper-mac.pdf').size > 5000, 'Mac: PDF downloaded: ' + d.suggestedFilename()); await m.context().close();
  // On an iPhone they go to the phone's own menu; here a stand-in takes the file.
  const p = await open(phone); await p.addInitScript(() => { Object.defineProperty(navigator, 'canShare', { value: x => !!(x && x.files) }); Object.defineProperty(navigator, 'share', { configurable: true, value: async x => { let s = ''; new Uint8Array(await x.files[0].arrayBuffer()).forEach(c => { s += String.fromCharCode(c); }); window.__sent = { name: x.files[0].name, data: btoa(s) }; } }); }); await p.goto(U + '#apply-housing-2'); await p.waitForSelector('[data-v="afm"]');
  for (const [k, v] of Object.entries(VALS)) { await p.fill(`[data-v="${k}"]`, v); await p.press(`[data-v="${k}"]`, 'Tab'); }
  ok(!(await p.locator('.err:not([hidden])').count()), 'right details show no error'); await p.click('#anext'); await wait(800); if (/-2$/.test(p.url())) { await p.click('#anext'); await wait(800); }
  ok(/-3$/.test(p.url()), 'on to the papers'); await p.waitForSelector('.paper');
  ok(!(await p.locator('[data-act="apdf"]').count()), 'no plain download on an iPhone'); await p.click('[data-act="ashare"]'); await p.waitForFunction(() => window.__sent, null, { timeout: 20000 }); const f = await p.evaluate(() => window.__sent), head = Buffer.from(f.data, 'base64'); fs.writeFileSync('out/paper.pdf', head); ok(head.slice(0, 5).toString() === '%PDF-' && head.length > 5000, `PDF handed to the phone: ${f.name} ${head.length} bytes`);
  // The menu is refused by the phone: the plain way. Closed by the person: nothing more happens.
  for (const [why, want] of [['NotAllowedError', 1], ['AbortError', 0]]) { await p.evaluate(n => { window.__sent = null; Object.defineProperty(Navigator.prototype, 'share', { configurable: true, value: async () => { throw new DOMException('no', n); } }); delete navigator.share; }, why); let got = 0; const seen = () => { got++; }; p.on('download', seen); await p.evaluate(() => { document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[download]'); if (a) { window.__plain = (window.__plain || 0) + 1; } }, { capture: true, once: false }); window.__plain = 0; }); await p.click('[data-act="ashare"]'); await wait(2500); const n = await p.evaluate(() => window.__plain); ok((n > 0) === !!want, `${why}: ${want ? 'the file is offered the plain way' : 'nothing more happens'} (${n}, ${got})`); p.off('download', seen); }
  await p.click('#anext'); await wait(600); ok(/-4$/.test(p.url()), 'on to the last step'); const b2 = await p.evaluate(() => window.__bad); ok(!b2.length, 'the whole application without errors ' + b2.slice(0, 5).join(' | '));
  const kept = await p.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage })); ok(!Object.values(VALS).some(v => kept.includes(v)), 'nothing personal is kept');
  await p.goto(U + '#alerts'); await wait(400); console.log('calendar links', await p.evaluate(() => [...document.querySelectorAll('#ways a')].map(a => a.href).slice(0, 2).join(' '))); await b.close();
}

const sh = c => execSync(c, { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26 }).toString().trim();
// The newest iPhone that the installed Xcode can drive.
function phone() {
  const num = v => v.replace(/^iOS-/, '').split(/[-.]/).map(x => x.padStart(3, '0')).join('.'), sdk = num(sh('xcrun --sdk iphonesimulator --show-sdk-version'));
  const all = JSON.parse(sh('xcrun simctl list devices available -j')).devices, list = Object.entries(all).flatMap(([os, ds]) => ds.filter(x => /^iPhone \d+( Pro)?$/.test(x.name)).map(x => ({ os: os.split('.').pop(), ...x }))).filter(x => num(x.os) <= sdk + '.999').sort((a, b2) => (num(a.os) + a.name < num(b2.os) + b2.name ? -1 : 1));
  const dev = list[list.length - 1]; console.log('simulator', dev.name, dev.os, '| sdk', sdk, stamp()); start(dev.udid); console.log('started', stamp()); return dev;
}
const stamp = () => new Date().toISOString().slice(11, 19);
function start(id) { try { sh(`xcrun simctl boot ${id}`); } catch (e) { /* already on */ } sh(`xcrun simctl bootstatus ${id} -b`); }

async function taps() {
  const { udid } = phone(), pics = '/tmp/ios-out'; fs.rmSync(pics, { recursive: true, force: true }); fs.mkdirSync(pics);
  sh(`xcrun simctl spawn ${udid} defaults write "Apple Global Domain" AppleLanguages -array el-GR`); sh(`xcrun simctl spawn ${udid} defaults write "Apple Global Domain" AppleLocale -string el_GR`); sh(`xcrun simctl shutdown ${udid}`); start(udid);
  try { sh('which xcodegen'); } catch (e) { sh('brew install xcodegen'); }
  sh('cd tests/ios && xcodegen'); let out = '';
  await new Promise(done => { const x = spawn('xcodebuild', ['test', '-project', 'tests/ios/Check.xcodeproj', '-scheme', 'Taps', '-destination', `platform=iOS Simulator,id=${udid}`, '-derivedDataPath', '/tmp/dd', '-parallel-testing-enabled', 'NO']); const log = fs.createWriteStream('out/xcode.txt'), take = d => { out += d; log.write(d); String(d).split('\n').filter(l => /^TAPS|Test Case .*(started|passed|failed)/.test(l)).forEach(l => console.log(stamp(), l.slice(0, 1500))); }; x.stdout.on('data', take); x.stderr.on('data', take); const end = setTimeout(() => { console.log('stopped after 25 minutes'); x.kill('SIGKILL'); done(); }, 25 * 6e4); x.on('close', () => { clearTimeout(end); done(); }); });
  const lines = out.split('\n').filter(x => /^TAPS | error: |\*\* TEST/.test(x)); console.log(lines.filter(x => !/^TAPS/.test(x)).join('\n')); bad += lines.filter(x => /^TAPS FAIL| error: /.test(x)).length; if (!/^TAPS ok/m.test(out)) bad++;
  for (const f of fs.readdirSync(pics)) fs.copyFileSync(path.join(pics, f), path.join('out', f));
  const kept = sh(`find "$HOME/Library/Developer/CoreSimulator/Devices/${udid}/data" -name "*.pdf" 2>/dev/null | grep -v "/System/" || true`).split('\n').filter(Boolean); ok(kept.some(x => /File Provider Storage/.test(x) && /αίτησης/.test(x.normalize('NFC'))), 'the PDF is among the files of the phone: ' + kept.map(x => x.split('/').slice(-2).join('/')).join(', '));
}

async function simulator() {
  const dev = phone();
  const shot = n => sh(`xcrun simctl io ${dev.udid} screenshot out/${n}.png`), see = async (h, n, ms) => { sh(`xcrun simctl openurl ${dev.udid} "${U}#${h}"`); await wait(ms || 6000); shot(n); };
  await see('home', 's-first', 45000); await see('home', 's-home', 8000); for (const h of ['benefits', 'apply-housing', 'apply-housing-2', 'apply-housing-3', 'alerts']) await see(h, 's-' + h);
  for (const what of ['print']) { sh(`xcrun simctl openurl ${dev.udid} "${U}?do=${what}#home"`); await wait(22000); shot('s-' + what); }
  ok(told.length === 2, 'Safari reported back'); ok(!told.some(x => x.bad.length || (x.wide || []).length), 'no errors in Safari, nothing blocked, nothing wider than the screen'); ok(told.filter(x => x.at).every(x => /-3$/.test(x.at) && x.papers.length), 'the papers are ready in Safari');
}

(async () => { fs.mkdirSync('out', { recursive: true }); await ({ simulator, taps }[process.argv[2]] || engine)(); console.log(bad ? bad + ' FAILED' : process.argv[2] + ' ok'); process.exit(0); })().catch(e => { console.log('FAIL', (e.stack || e.message || String(e)).slice(0, 900), e.cause || ''); process.exit(0); });
