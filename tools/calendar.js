// Writes web/cal/<el|en>/<benefit>.ics and all.ics from feed.json. Run by the deploy step.
// Phones subscribe to these files, so every file must always exist, even with no dates in it.
const fs = require('fs'), path = require('path'), W = path.join(__dirname, '../web');
global.window = {}; require('../web/data.js');
const feed = JSON.parse(fs.readFileSync(path.join(W, 'feed.json'), 'utf8')), SITE = window.DATA.site;
const today = new Date().toISOString().slice(0, 10), LAUNCH = '2026-12-25';
const plus = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10), flat = d => d.replace(/-/g, '');
const esc = s => s.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n');
// Calendar lines may hold at most 75 bytes.
const fold = l => { const out = []; let cur = ''; for (const ch of l) { if (Buffer.byteLength(cur + ch) > (out.length ? 74 : 75)) { out.push(cur); cur = ''; } cur += ch; } out.push(cur); return out.join('\r\n '); };
const zone = ['BEGIN:VTIMEZONE', 'TZID:Europe/Athens', 'BEGIN:STANDARD', 'DTSTART:19701025T040000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'TZOFFSETFROM:+0300', 'TZOFFSETTO:+0200', 'TZNAME:EET', 'END:STANDARD', 'BEGIN:DAYLIGHT', 'DTSTART:19700329T030000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0300', 'TZNAME:EEST', 'END:DAYLIGHT', 'END:VTIMEZONE'];
function event(uid, day, title, text, alarms) {
  return ['BEGIN:VEVENT', `UID:${uid}@epidomata`, `DTSTAMP:${flat(today)}T000000Z`, `DTSTART;VALUE=DATE:${flat(day)}`, `DTEND;VALUE=DATE:${flat(plus(day, 1))}`, 'SUMMARY:' + esc(title), 'DESCRIPTION:' + esc(text + ' ' + SITE), 'TRANSP:TRANSPARENT',
    ...alarms.flatMap(a => ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(title), 'TRIGGER:' + a, 'END:VALARM']), 'END:VEVENT'];
}
const T = {
  el: { all: 'Οδηγός επιδομάτων', chk: 'Επιβεβαιώστε στην επίσημη σελίδα.', exp: 'Η ημερομηνία είναι αναμενόμενη.', add: 'Νέο επίδομα: ' },
  en: { all: 'Benefits guide', chk: 'Confirm on the official page.', exp: 'The date is only expected.', add: 'New benefit: ' },
};
let n = 0; fs.rmSync(path.join(W, 'cal'), { recursive: true, force: true });
for (const lang of ['el', 'en']) {
  const dir = path.join(W, 'cal', lang), t = T[lang]; fs.mkdirSync(dir, { recursive: true });
  // All-day events: alerts at 09:00, five days and one day before a deadline, or on the day a benefit opens.
  const dated = feed.events.filter(e => e.type !== 'closed' && e.date >= plus(today, -7)).map(e => ({ id: e.benefit, l: event(`${e.type}-${e.benefit}-${e.date}`, e.date, e.title[lang], (e.expected ? t.exp + ' ' : '') + t.chk, e.type === 'deadline' ? ['-P4DT15H', '-PT15H'] : ['PT9H']) }));
  // Announced the day after, so phones have time to load the calendar first.
  const added = feed.benefits.filter(b => b.added > LAUNCH && b.added >= plus(today, -30)).map(b => ({ id: b.id, l: event('added-' + b.id, plus(b.added, 1), t.add + b.name[lang], t.chk, ['PT9H']) }));
  const put = (id, name, ev) => { fs.writeFileSync(path.join(dir, id + '.ics'), ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Epidomata//EL', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + esc(name), 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H', ...zone, ...ev.flatMap(x => x.l), 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n'); n++; };
  put('all', t.all, dated.concat(added));
  feed.benefits.forEach(b => put(b.id, b.name[lang], dated.filter(x => x.id === b.id)));
}
console.log(n + ' calendar files');
