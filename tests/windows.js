// Installs the website as an app on Windows, the way a person does it in Edge, then moves the clock and waits for the reminder.
// node tests/windows.js [address], see .github/workflows/windows-check.yml
const { chromium } = require('playwright-core'), { execFileSync, spawn } = require('child_process'), fs = require('fs'), path = require('path');
const U = process.argv[2] || 'https://anastasiadhs.github.io/epidomata/', ORIGIN = new URL(U).origin, OUT = path.resolve('out'), wait = ms => new Promise(r => setTimeout(r, ms));
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; return c; };
fs.mkdirSync(OUT, { recursive: true });
const ps = (name, text, ...args) => { const f = path.join(process.env.TEMP, name + '.ps1'); fs.writeFileSync(f, '\ufeff' + text); try { return execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', f, ...args]).toString().trim(); } catch (e) { return 'ERR ' + String(e.stderr || e.message).slice(0, 300); } };
const UTF = '[Console]::OutputEncoding=[Text.Encoding]::UTF8\n';
const shot = n => ps('shot', `param($o)
Add-Type -AssemblyName System.Windows.Forms,System.Drawing
$b=[System.Windows.Forms.SystemInformation]::VirtualScreen
$m=New-Object System.Drawing.Bitmap $b.Width,$b.Height
$g=[System.Drawing.Graphics]::FromImage($m);$g.CopyFromScreen($b.Left,$b.Top,0,0,$m.Size);$m.Save($o);"$($b.Width) $($b.Height)"`, path.join(OUT, n + '.png'));
const click = (x, y) => ps('click', `param($x,$y)
Add-Type @"
using System.Runtime.InteropServices;
public class M { [DllImport("user32.dll")] public static extern bool SetCursorPos(int x,int y); [DllImport("user32.dll")] public static extern void mouse_event(uint f,uint x,uint y,uint d,int e); }
"@
[M]::SetCursorPos($x,$y);Start-Sleep -m 300;[M]::mouse_event(2,0,0,0,0);Start-Sleep -m 80;[M]::mouse_event(4,0,0,0,0)`, String(x), String(y));
const links = () => ps('links', UTF + 'Get-ChildItem "$env:APPDATA\\Microsoft\\Windows\\Start Menu","$env:USERPROFILE\\Desktop","$env:PUBLIC\\Desktop" -Recurse -Filter *.lnk -ErrorAction SilentlyContinue | Where-Object { $_.CreationTime -gt (Get-Date).AddMinutes(-40) } | ForEach-Object { $_.FullName }').split(/\r?\n/).filter(x => /\.lnk$/.test(x));

(async () => {
  const edge = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
  spawn(edge, ['--remote-debugging-port=9222', '--user-data-dir=C:\\edge-check', '--no-first-run', '--no-default-browser-check', '--lang=el', '--window-size=1000,720', '--window-position=0,0', U], { detached: true, stdio: 'ignore' }).unref();
  let b; for (let i = 0; i < 40 && !b; i++) { await wait(1000); try { b = await chromium.connectOverCDP('http://127.0.0.1:9222'); } catch (e) { /* not up yet */ } }
  const ctx = b.contexts()[0]; let p; for (let i = 0; i < 30 && !p; i++) { p = ctx.pages().find(x => x.url().startsWith(U)); if (!p) await wait(1000); }
  console.log('windows', ps('ver', '(Get-CimInstance Win32_OperatingSystem).Caption'), '| edge', b.version());
  await p.waitForSelector('#lead:not(:empty)'); const offer = await p.waitForSelector('#btnInstall', { timeout: 45000 }).then(() => true, () => false); ok(offer, 'the page offers to install');
  await p.evaluate(() => document.querySelector('#apkcard').scrollIntoView({ block: 'center' })); await wait(800); console.log('screen', shot('1-offer'));
  const own = async () => { for (const x of ctx.pages()) try { if (x.url().startsWith(U) && await x.evaluate(() => matchMedia('(display-mode: standalone)').matches)) return x; } catch (e) { /* closed */ } return null; };
  let app = null;
  if (offer) { p.click('#btnInstall').catch(() => {}); await wait(4000); shot('2-question'); click(485, 399); /* "Install": the other button is the highlighted one */ for (let i = 0; i < 20 && !app; i++) { await wait(1000); app = await own(); } await wait(2500); shot('3-installed'); if (app) { click(573, 468); await wait(500); shot('3-ticked'); click(621, 556); /* a shortcut on the desktop too, then "Accept" */ await wait(6000); shot('3-pin'); click(740, 675); /* Windows asks about the taskbar: "Yes" */ await wait(2500); const t = await app.evaluate(() => document.querySelector('#apkcard').innerText); ok(/εγκατεστημένος|is installed/.test(t), 'the page knows that it is installed'); } }
  if (!ok(!!app, 'one click on "install" and it opens in its own window')) {
    const s = await b.newBrowserCDPSession(); try { await s.send('PWA.install', { manifestId: U + 'index.html', installUrlOrBundleUrl: U }); await s.send('PWA.launch', { manifestId: U + 'index.html' }); } catch (e) { console.log('second way:', e.message.slice(0, 200)); }
    for (let i = 0; i < 20 && !app; i++) { await wait(1000); app = await own(); } await wait(2000); shot('3-installed'); console.log('second way worked:', !!app);
  }
  const found = links(); ok(found.length > 0, 'shortcuts made: ' + found.map(x => path.basename(x)).join(', ')); if (!app) throw new Error('no app window');

  { const bs = await b.newBrowserCDPSession(); await bs.send('Browser.setPermission', { permission: { name: 'notifications' }, setting: 'granted', origin: ORIGIN }); } await app.evaluate(() => { location.hash = 'alerts'; }); await app.waitForSelector('#btnPush', { timeout: 20000 }); await app.click('#btnPush'); await wait(2500);
  const ways = await app.evaluate(() => document.querySelector('#ways').innerText); ok(/Είναι ενεργές|They are on/.test(ways), 'reminders can be switched on'); console.log('checks by itself:', /ελέγχει μόνος του|checks on its own/.test(ways)); await app.evaluate(() => document.querySelector('#ways').scrollIntoView({ block: 'center' })); await wait(600); shot('4-reminders-on');

  // Five days before the next deadline.
  const feed = JSON.parse(fs.readFileSync(path.join(__dirname, '../web/feed.json'), 'utf8')), ev = feed.events.filter(e => e.type === 'deadline').sort((x, y) => (x.date < y.date ? -1 : 1)).find(e => Date.parse(e.date) - 5 * 864e5 > Date.now() - 864e5);
  const day = new Date(Date.parse(ev.date) - 5 * 864e5).toISOString().slice(0, 10); console.log('clock', ps('clock', `Stop-Service w32time -Force -ErrorAction SilentlyContinue; Stop-Service vmictimesync -Force -ErrorAction SilentlyContinue; Set-Date -Date '${day} 10:00:00' | Out-Null; Get-Date -Format s`)); await wait(70000); // the browser re-reads the clock once a minute
  console.log('the page thinks it is', await app.evaluate(() => new Date().toString()));
  const s = await ctx.newCDPSession(app), regs = []; s.on('ServiceWorker.workerRegistrationUpdated', e => regs.push(...e.registrations)); await s.send('ServiceWorker.enable'); await wait(1500);
  const r = regs.find(x => x.scopeURL.startsWith(U) && !x.isDeleted); await app.evaluate(() => { location.hash = 'home'; }); await s.send('ServiceWorker.dispatchPeriodicSyncEvent', { origin: ORIGIN, registrationId: r.registrationId, tag: 'benefits' }); await wait(4000);
  const [w, h] = shot('5-reminder').split(' ').map(Number), list = await app.evaluate(async () => (await (await navigator.serviceWorker.ready).getNotifications()).map(x => ({ title: x.title, body: x.body, data: x.data }))); ok(list.some(x => x.title === ev.title.el || x.title === ev.title.en), 'the reminder is shown by Windows: ' + JSON.stringify(list));
  click(w - 284, h - 86); await wait(4000); shot('6-clicked'); const at = await app.evaluate(() => location.hash); ok(at === '#apply-' + ev.benefit, 'a click on the reminder opens the benefit: ' + at);

  // Closed completely and started from the Start menu.
  ps('kill', 'Get-Process msedge -ErrorAction SilentlyContinue | Stop-Process -Force'); await wait(3000); const menu = found.find(x => /Start Menu/.test(x)) || found[0];
  if (menu) { ps('open', 'param($f)\nStart-Process -FilePath $f', menu); await wait(9000); shot('7-start-menu'); const title = ps('titles', UTF + 'Get-Process msedge -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowTitle } | ForEach-Object { $_.MainWindowTitle }'); ok(/επιδομάτων|benefits/i.test(title), 'starts from the Start menu: ' + title.replace(/\r?\n/g, ' ; ')); }
  console.log(bad ? bad + ' FAILED' : 'windows ok'); process.exit(0);
})().catch(e => { console.log('FAIL', String(e.stack || e).slice(0, 700)); shot('failure'); process.exit(0); });
