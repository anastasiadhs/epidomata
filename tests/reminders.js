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
const screen = async () => { for (let i = 0; i < 4; i++) { quiet('shell uiautomator dump /sdcard/u.xml'); const x = quiet('shell cat /sdcard/u.xml'); if (x.includes('<node')) return x; await wait(1500); } return ''; };
const close = () => { adb('shell input keyevent HOME'); quiet(`shell am kill ${PKG}`); };
const newest = JSON.parse(fs.readFileSync(path.join(__dirname, '../web/feed.json'), 'utf8')), ev = newest.events.filter(e => e.type === 'deadline').sort((a, b) => (a.date < b.date ? -1 : 1)).find(e => e.date >= new Date().toISOString().slice(0, 10));

// The phone's own daily job, with the app closed.
async function daily() {
  await wait(1500); const pid = quiet(`shell pidof ${PKG}`), jobs = [...new Set([...adb('shell dumpsys jobscheduler').matchAll(new RegExp(`JOB #u0a\\d+/(\\d+): \\S+ ${PKG}/`, 'g'))].map(x => x[1]))];
  jobs.forEach(j => quiet(`shell cmd jobscheduler run -f ${PKG} ${j}`)); await wait(12000); return `app ${pid ? 'open' : 'closed'}, jobs ${jobs.join(',') || 'none'}`;
}
async function tap(title) {
  adb('shell cmd statusbar expand-notifications'); await wait(2500);
  const m = new RegExp(`text="${title.replace(/[?.()]/g, '\\$&')}"[^>]*bounds="\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]"`).exec(await screen()); if (!m) return 'the reminder is not on the screen';
  const [x1, y1, x2, y2] = m.slice(1).map(Number); adb(`shell input tap ${(x1 + x2) >> 1} ${(y1 + y2) >> 1}`); await wait(11000);
  return [...(await screen()).matchAll(/(?:text|content-desc)="([^"]+)"/g)].map(x => x[1]).join(' / ');
}

(async () => {
  quiet(`uninstall ${PKG}`); adb('root'); await wait(3000); adb('wait-for-device'); adb('shell settings put global auto_time 0');
  if (older) { adb(`install ${older}`); quiet(`shell am start -W -n ${PKG}/.MainActivity`); await wait(6000); close(); ok(/Success/.test(quiet(`install -r ${file}`)), 'installs over the older version'); } else adb(`install ${file}`);
  console.log(adb(`shell dumpsys package ${PKG} | grep -E "versionCode|versionName" | tr -s " "`).replace(/\n/g, ' '));
  adb(`shell pm grant ${PKG} android.permission.POST_NOTIFICATIONS`); quiet('logcat -b all -c');
  const name = ev.title.el; console.log('deadline', ev.benefit, ev.date, name);

  clock(plus(ev.date, -8)); adb(`shell am start -W -n ${PKG}/.MainActivity`); await wait(12000); shot('r1-first'); ok(!shown().some(x => x.startsWith(name)), '8 days before: nothing yet'); close();
  clock(plus(ev.date, -5)); let how = await daily(), s = shown(); ok(s.includes(`${name} | Απομένουν 5 ημέρες.`), `5 days before (${how}): ${s.join(' ; ')}`);
  adb('shell cmd statusbar expand-notifications'); await wait(2500); shot('r2-five-days');
  let text = await tap(name); shot('r3-tapped'); ok(new RegExp('(Αίτηση: |Application: )').test(text), 'a tap opens the benefit: ' + text.slice(0, 160)); close();
  clock(plus(ev.date, -1)); how = await daily(); s = shown(); ok(s.includes(`${name} | Απομένει 1 ημέρα.`), `1 day before (${how}): ${s.join(' ; ')}`);
  adb('shell cmd statusbar expand-notifications'); await wait(2500); shot('r4-one-day'); adb('shell cmd statusbar collapse'); close();

  // The visitor's own application: is there a decision?
  const xml = adb(`shell cat ${PREFS}`), state = JSON.stringify({ lang: 'el', follow: [{ id: 'housing', kind: 'check', day: ev.date }] }).replace(/"/g, '&quot;');
  fs.writeFileSync('/tmp/notif.xml', /name="state"/.test(xml) ? xml.replace(/(<string name="state">)[^<]*/, '$1' + state) : xml.replace('<map>', `<map><string name="state">${state}</string>`));
  adb('push /tmp/notif.xml /data/local/tmp/notif.xml'); adb(`shell "cat /data/local/tmp/notif.xml > ${PREFS}"`);
  clock(ev.date); how = await daily(); s = shown(); const q = s.find(x => x.startsWith('Βγήκε απόφαση; ')); ok(!!q, `an application with no answer yet (${how}): ${q}`);
  ok(s.filter(x => x.startsWith(name + ' | ')).length <= 1, 'the last day does not repeat the reminder of the day before');
  if (q) { text = await tap(q.split(' | ')[0]); shot('r5-decision'); ok(/Υποβολή|Βήμα 4/i.test(text), 'a tap opens the last step: ' + text.slice(0, 200)); }

  const crash = quiet('logcat -d -b crash').split('\n').filter(x => x.includes(PKG)); ok(!crash.length, 'no crash ' + crash.slice(0, 3).join(' '));
  console.log(bad ? bad + ' FAILED' : 'reminders ok'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('FAIL', e.message.slice(0, 600)); try { shot('r-failure'); } catch (x) { /* no picture */ } process.exit(1); });
