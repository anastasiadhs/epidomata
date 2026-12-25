// The Android app on an emulator: official pages inside the app, copy buttons, saving, printing and sending papers. See .github/workflows/app-check.yml
const { _android } = require('playwright'), { execSync } = require('child_process');
const PKG = 'gr.epidomata.guide', adb = c => execSync('adb ' + c).toString().trim(), wait = ms => new Promise(r => setTimeout(r, ms));
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
(async () => {
  adb('install -r app/build/outputs/apk/debug/app-debug.apk');
  adb(`shell "echo 'chrome --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line"`); adb('shell am set-debug-app --persistent com.android.chrome');
  adb(`shell pm grant ${PKG} android.permission.POST_NOTIFICATIONS`);
  console.log('chrome', adb('shell dumpsys package com.android.chrome | grep versionName | head -1'), '| webview', adb('shell dumpsys package com.google.android.webview | grep versionName | head -1'));
  const [d] = await _android.devices(); d.setDefaultTimeout(60000);
  const shot = async n => { await d.screenshot({ path: `out/${n}.png` }); };
  adb(`shell am start -W --ez bundled true ${PKG}/.MainActivity`); await wait(7000); await shot('1-home'); // attaching while the page is still being drawn for the first time leaves it white
  const wv = await d.webView({ pkg: PKG }), p = await wv.page();
  await p.waitForSelector('#applybody', { state: 'attached' }); await wait(500);
  ok(await p.evaluate(() => typeof AndroidBridge.official === 'function' && typeof AndroidBridge.paper === 'function'), 'the page sees the new app');
  console.log('address', await p.evaluate(() => location.href));
  await p.evaluate(() => { location.hash = 'apply-housing-2'; }); await p.waitForSelector('[data-v="afm"]');
  const vals = { last: 'Παπαδοπούλου', first: 'Μαρία', afm: '012345670', amka: '05035401230', iban: 'GR1601101250000000012300695', mobile: '6912345678', supply: '123456789' };
  for (const [k, v] of Object.entries(vals)) await p.fill(`[data-v="${k}"]`, v);
  await shot('2-details');
  await p.evaluate(() => { location.hash = 'apply-housing-3'; }); await p.waitForSelector('.paper'); await wait(800);
  await p.click('[data-act="apdf"]'); await wait(2500); await shot('3-saved'); ok(/\.pdf/.test(adb('shell ls /sdcard/Download')), 'PDF saved: ' + adb('shell ls /sdcard/Download'));
  await p.click('[data-act="aprint"]'); await wait(6000); await shot('4-print'); ok(/PrintActivity|printspooler/i.test(adb('shell dumpsys activity activities | grep -E "mResumedActivity|topResumedActivity" | head -2')), 'print screen'); await d.input.press('Back'); await wait(1500);
  await p.click('[data-act="ashare"]'); await wait(3500); await shot('5-share'); ok(/Chooser|Resolver|intentresolver/i.test(adb('shell dumpsys activity activities | grep -E "mResumedActivity|topResumedActivity" | head -2')), 'send screen'); await d.input.press('Back'); await wait(1500);
  await p.evaluate(() => { location.hash = 'apply-housing-4'; }); await p.waitForSelector('[data-official]'); await wait(600); await shot('6-submit');
  await p.click('[data-official]'); await wait(12000); await shot('7-official');
  const top = adb('shell dumpsys activity activities | grep -E "topResumedActivity" | head -1'); ok(/chrome/i.test(top), 'official page in a browser tab: ' + top.trim()); ok(new RegExp(PKG).test(adb('shell dumpsys activity activities | grep -A3 "Task{" | head -8')), 'inside the app’s own task');
  // The buttons are drawn by the browser from our layout. Press the second one (ΑΜΚΑ) like a finger would; see 7-official.png.
  const [w, h] = /(\d+)x(\d+)/.exec(adb('shell wm size')).slice(1).map(Number), onTop = () => adb('shell dumpsys activity activities | grep -E "topResumedActivity" | head -1');
  // Presses the button and says how long the copy took, in milliseconds, or null.
  const press = async () => { adb('logcat -c'); const t = Date.now(); adb(`shell input tap ${Math.round(w * .3)} ${Math.round(h * .9425)}`); for (let i = 0; i < 40; i++) { if (/copied ΑΜΚΑ/.test(adb('logcat -d -s EPID:I'))) return Date.now() - t; await wait(150); } return null; };
  const leave = async () => { for (let i = 0; i < 5 && !onTop().includes(PKG + '/.MainActivity'); i++) { await d.input.press('Back'); await wait(2000); } };
  const first = await press(); await wait(300); await shot('8-copied');
  ok(first !== null && first < 2500, `the copy button answers after ${first} ms`);
  if (first === null) console.log(adb('logcat -d').split('\n').filter(x => /EPID|CustomTab|pending intent|BroadcastQueue/i.test(x)).slice(-15).join('\n'), adb('shell dumpsys activity broadcasts | head -60').slice(0, 3000));
  await leave(); await wait(500); await shot('9-back');
  ok(onTop().includes(PKG + '/.MainActivity'), 'back leads to the app');
  // What the button copied: paste it into a field of the page.
  await p.evaluate(() => { location.hash = 'apply-birth-2'; }); await p.waitForSelector('[data-v="email"]'); await p.fill('[data-v="email"]', ''); await p.tap('[data-v="email"]').catch(() => p.click('[data-v="email"]')); await wait(500); adb('shell input keyevent 279'); await wait(800);
  const pasted = await p.inputValue('[data-v="email"]'); ok(pasted === vals.amka, 'the copy button copied the right value: ' + pasted);
  // Nothing personal is kept by the app.
  const kept = adb(`shell "run-as ${PKG} sh -c 'cat shared_prefs/*.xml; ls -R cache files app_webview 2>/dev/null'"`); ok(!/05035401230|012345670|Παπαδοπούλου/.test(kept), 'nothing personal in the app’s storage');
  // The noted application reaches the app, which will remind about the renewal.
  await p.evaluate(() => { location.hash = 'apply-housing-4'; }); await p.waitForSelector('[data-act="adone"]'); await p.click('[data-act="adone"]'); await wait(800); const state = adb(`shell "run-as ${PKG} cat shared_prefs/notif.xml"`); ok(/follow/.test(state) && /check/.test(state) && /housing/.test(state), 'the app knows when to ask about the decision');
  // Again and again: opening the page and pressing a button must work every time.
  const times = []; for (let i = 0; i < 6; i++) { await p.evaluate(() => { location.hash = 'apply-housing-4'; }); await p.waitForSelector('[data-official]'); await wait(500); await p.click('[data-official]'); await wait(6000); times.push(await press()); await leave(); await wait(800); }
  ok(times.every(x => x !== null && x < 2500), 'the copy button answers every time, ms: ' + times.join(', '));
  await d.close(); console.log(bad ? bad + ' FAILED' : 'app ok'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('FAIL', e.message); try { execSync('adb exec-out screencap -p > out/failure.png'); } catch (x) { /* no picture */ } process.exit(1); });
