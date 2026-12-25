// The signed app as people install it: node tests/reminders.js new.apk [older.apk]
// Opens the app once, closes it, moves the phone's clock and lets the daily check run by itself; then taps the reminders.
// Needs an emulator that allows "adb root", see .github/workflows/app-check.yml
const { execSync } = require('child_process'), fs = require('fs'), path = require('path');
const PKG = 'gr.epidomata.guide', PREFS = `/data/data/${PKG}/shared_prefs/notif.xml`, [, , file, older] = process.argv;
const run = c => execSync(c, { maxBuffer: 1 << 27, stdio: ['ignore', 'pipe', 'pipe'], shell: '/bin/bash' }).toString().trim(), adb = c => run('adb ' + c), quiet = c => { try { return adb(c); } catch (e) { return String(e.stdout) + e.stderr; } };
const wait = ms => new Promise(r => setTimeout(r, ms)), shot = n => run(`adb exec-out screencap -p > out/${n}.png`);
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
const plus = (iso, n) => new Date(Date.parse(iso) + n * 864e5).toISOString().slice(0, 10);
const clock = iso => { const [y, m, d] = iso.split('-'); adb(`shell date ${m}${d}1000${y}.00`); };
const shown = () => [...new Set(adb('shell dumpsys notification --noredact').split('NotificationRecord(').slice(1).filter(x => x.includes('pkg=' + PKG)).map(x => ['title', 'text'].map(k => (new RegExp(`android\\.${k}=String \\((.*)\\)`).exec(x) || [])[1]).join(' | ')))].filter(x => !/^undefined/.test(x));
const screen = async () => { let why = ''; for (let i = 0; i < 8; i++) { quiet('shell rm -f /sdcard/u.xml'); why = quiet('shell uiautomator dump /sdcard/u.xml'); const x = quiet('shell cat /sdcard/u.xml'); if ((x.match(/<node/g) || []).length > 12) return x; await wait(1500); } console.log('cannot read the screen:', why.slice(0, 200)); return ''; };
// As the phone does when it needs the memory: the process ends, the app stays in the list of recent apps.
const close = async () => { adb('shell input keyevent HOME'); await wait(2500); const pid = quiet(`shell pidof ${PKG}`); if (/^\d+/.test(pid)) quiet(`shell kill -9 ${pid}`); await wait(800); };
const newest = JSON.parse(fs.readFileSync(path.join(__dirname, '../web/feed.json'), 'utf8')), ev = newest.events.filter(e => e.type === 'deadline').sort((a, b) => (a.date < b.date ? -1 : 1)).find(e => e.date >= new Date().toISOString().slice(0, 10));

// The phone's own daily job. The app is not on the screen.
async function daily() {
  await wait(1500); const dump = adb('shell dumpsys jobscheduler'), jobs = new Map();
  // "JOB #u0a12/3: ab12 gr.epidomata.guide/…", newer phones put a name space before the "#".
  for (const m of dump.matchAll(new RegExp(`JOB (?:(\\S*?)[:@]?)?#u0a\\d+/(\\d+)[^\\n]*?${PKG}/`, 'g'))) jobs.set(m[2], (m[1] || '').replace(/^@|@$/g, ''));
  if (!jobs.size) { ok(false, 'the daily job is not there'); console.log(dump.split('\n').map((x, i, all) => (x.includes(PKG) ? all.slice(Math.max(0, i - 1), i + 2).join('\n') : '')).filter(Boolean).slice(0, 25).join('\n--\n').slice(0, 5000)); }
  for (const [id, space] of jobs) { const said = quiet(`shell cmd jobscheduler run -f ${space ? '-n ' + space + ' ' : ''}${PKG} ${id}`); if (!daily.said) { daily.said = true; console.log('job', id, space || '(no name space)', '|', said.slice(0, 200)); } } await wait(12000);
}
// Notes an application, as the page does.
function noted(...follow) {
  const xml = adb(`shell cat ${PREFS}`), state = JSON.stringify({ lang: 'el', follow }).replace(/"/g, '&quot;');
  fs.writeFileSync('/tmp/notif.xml', /name="state"/.test(xml) ? xml.replace(/(<string name="state">)[^<]*/, '$1' + state) : xml.replace('<map>', `<map><string name="state">${state}</string>`));
  adb('push /tmp/notif.xml /data/local/tmp/notif.xml'); adb(`shell "cat /data/local/tmp/notif.xml > ${PREFS}"`);
}
async function tap(title) {
  adb('shell cmd statusbar expand-notifications'); await wait(2500);
  const m = new RegExp(`text="${title.replace(/[?.()]/g, '\\$&')}"[^>]*bounds="\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]"`).exec(await screen()); if (!m) return 'the reminder is not on the screen';
  const [x1, y1, x2, y2] = m.slice(1).map(Number); adb(`shell input tap ${(x1 + x2) >> 1} ${(y1 + y2) >> 1}`); await wait(11000);
  return [...(await screen()).matchAll(/(?:text|content-desc)="([^"]+)"/g)].map(x => x[1]).join(' / ');
}

(async () => {
  quiet(`uninstall ${PKG}`); for (let i = 0; i < 8; i++) { const said = quiet('root'); await wait(3000); quiet('wait-for-device'); if (/already running/.test(said) || /already running/.test(quiet('root'))) break; } adb('wait-for-device'); adb('shell settings put global auto_time 0');
  if (older) { adb(`install ${older}`); quiet(`shell am start -W -n ${PKG}/.MainActivity`); await wait(6000); await close(); ok(/Success/.test(quiet(`install -r ${file}`)), 'installs over the older version'); } else adb(`install ${file}`);
  console.log(adb(`shell dumpsys package ${PKG} | grep -E "versionCode|versionName" | tr -s " "`).replace(/\n/g, ' '));
  adb(`shell pm grant ${PKG} android.permission.POST_NOTIFICATIONS`); quiet('logcat -b all -c');
  const name = ev.title.el; console.log('deadline', ev.benefit, ev.date, name);

  clock(plus(ev.date, -8)); adb(`shell am start -W -n ${PKG}/.MainActivity`); await wait(12000); shot('r1-first'); ok(!shown().some(x => x.startsWith(name)), '8 days before: nothing yet'); await close();

  clock(plus(ev.date, -5)); await daily(); let s = shown(); ok(s.includes(`${name} | Απομένουν 5 ημέρες.`), '5 days before: ' + s.join(' ; '));
  adb('shell cmd statusbar expand-notifications'); await wait(2500); shot('r2-five-days');
  let text = await tap(name); shot('r3-tapped'); ok(/Αίτηση: /.test(text), 'a tap opens the benefit: ' + text.slice(0, 160)); await close();

  clock(plus(ev.date, -1)); await daily(); s = shown(); ok(s.includes(`${name} | Απομένει 1 ημέρα.`), '1 day before: ' + s.join(' ; '));
  adb('shell cmd statusbar expand-notifications'); await wait(2500); shot('r4-one-day'); await tap(name); await close(); ok(!shown().length, 'a reminder goes away once it is tapped');

  // The visitor's own application: is there a decision?
  noted({ id: 'housing', kind: 'check', day: ev.date }); clock(ev.date); await daily(); s = shown(); let q = s.find(x => x.startsWith('Βγήκε απόφαση; ')); ok(!!q && s.length === 1, 'an application with no answer yet: ' + s.join(' ; '));
  if (q) { text = await tap(q.split(' | ')[0]); shot('r5-decision'); ok(/Υποβολή/i.test(text) && !text.includes(name), 'a tap opens the last step: ' + text.slice(0, 260)); } await close();

  // Two at once: one group, which opens the page with all reminders.
  noted({ id: 'housing', kind: 'check', day: ev.date }, { id: 'selfaid', kind: 'check', day: ev.date }); clock(plus(ev.date, 31)); await daily(); s = shown(); ok(s.filter(x => x.startsWith('Βγήκε απόφαση; ')).length === 2 && s.some(x => x.endsWith('2 υπενθυμίσεις')), 'two at once: ' + s.join(' ; '));
  q = s.find(x => x.startsWith('Βγήκε απόφαση; ')); if (q) { adb('shell cmd statusbar expand-notifications'); await wait(2500); shot('r6-two'); text = await tap(q.split(' | ')[0]); shot('r7-all'); ok(/Τι τρέχει τώρα/.test(text), 'a tap on the group opens all reminders: ' + text.slice(0, 260)); }

  const crash = quiet('logcat -d -b crash').split('\n').filter(x => x.includes(PKG)); ok(!crash.length, 'no crash ' + crash.slice(0, 3).join(' '));
  console.log(bad ? bad + ' FAILED' : 'reminders ok'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('FAIL', e.message.slice(0, 600)); try { shot('r-failure'); } catch (x) { /* no picture */ } process.exit(1); });
