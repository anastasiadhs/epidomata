/* Which reminders are due. Shared by the page and the service worker; mirrors Rules.java in the Android app.
 * The choices live in a cache on the device ("epidomata-prefs") because a service worker cannot read localStorage. */
(function (root) {
  'use strict';
  const LAUNCH = '2026-12-25', BOX = 'epidomata-prefs', KEY = './prefs.json';
  const days = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5);
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  // Everything worth showing: closing within `ahead` days, opened in the last week, added in the last two weeks.
  // `mark` changes as a deadline gets closer, so the 5-day and 1-day reminders are separate.
  function board(feed, picks, today, ahead) {
    const wants = id => !picks || !picks.length || picks.includes(id), out = [];
    const name = id => (feed.benefits.find(b => b.id === id) || {}).name;
    feed.events.forEach(e => {
      const n = days(today, e.date); if (!wants(e.benefit)) return;
      const it = { id: e.benefit, n, title: e.title, date: e.date, expected: !!e.expected };
      const k = e.benefit + '|' + e.date;
      if (e.type === 'deadline' && n >= 0 && n <= ahead) out.push(Object.assign(it, { kind: 'deadline', urgent: n <= 5, mark: (n <= 1 ? 'dl1|' : n <= 5 ? 'dl5|' : 'dl|') + k }));
      if (e.type === 'opens' && n <= 0 && n >= -7) out.push(Object.assign(it, { kind: 'open', urgent: true, mark: 'open|' + k }));
    });
    // A new benefit is always shown: nobody could have chosen it yet.
    feed.benefits.forEach(b => {
      const n = days(today, b.added);
      if (b.added > LAUNCH && n <= 0 && n >= -14) out.push({ id: b.id, n, title: name(b.id), date: b.added, kind: 'added', urgent: true, mark: 'added|' + b.id });
    });
    return out.sort((a, b) => (a.kind === 'deadline') - (b.kind === 'deadline') || a.n - b.n);
  }
  // The visitor's own applications. kind: check (has a decision come out?) or renew (apply again). Mirrors Rules.follow in the Android app.
  // check: on the day and every 30 days, four times; renew: once in the two weeks before, once from the day itself.
  function follow(list, today) {
    return (list || []).map(f => {
      const n = days(today, f.day); let step = null;
      if (f.kind === 'check') { const k = Math.floor(-n / 30); if (n <= 0 && k < 4) step = String(k); } else if (n <= 14 && n >= -14) step = n > 0 ? 'early' : 'now';
      return step === null ? null : { id: f.id, kind: f.kind, n, date: f.day, urgent: true, mark: f.kind + '|' + step + '|' + f.id + '|' + f.day };
    }).filter(Boolean);
  }
  const TX = {
    el: { check: 'Βγήκε απόφαση για την αίτησή σας; Δείτε την επίσημη σελίδα.', renew: 'Πλησιάζει η ώρα για νέα αίτηση.', added: 'Νέο επίδομα. Δείτε αν το δικαιούστε.', open: 'Άνοιξε. Μπορείτε να κάνετε αίτηση.', openX: 'Πρέπει να άνοιξε. Ελέγξτε την επίσημη σελίδα.', d0: 'Τελευταία μέρα. Κάντε αίτηση σήμερα.', d1: 'Απομένει 1 ημέρα.', dn: 'Απομένουν {n} ημέρες.' },
    en: { check: 'Is there a decision on your application? Check the official page.', renew: 'It is nearly time to apply again.', added: 'New benefit. See if you qualify.', open: 'Now open. You can apply.', openX: 'It should be open now. Check the official page.', d0: 'Last day. Apply today.', d1: '1 day left.', dn: '{n} days left.' },
  };
  const text = (it, lang) => { const t = TX[lang]; return t[it.kind] && (it.kind === 'check' || it.kind === 'renew') ? t[it.kind] : it.kind === 'added' ? t.added : it.kind === 'open' ? (it.expected ? t.openX : t.open) : it.n === 0 ? t.d0 : it.n === 1 ? t.d1 : t.dn.replace('{n}', it.n); };

  // Where a tap on a reminder leads. Same as in FeedWorker.java.
  const place = it => (it.kind === 'check' ? `apply-${it.id}-4` : (it.kind === 'added' ? 'benefit-' : 'apply-') + it.id);

  async function read() { const c = await caches.open(BOX), r = await c.match(KEY); return r ? r.json() : {}; }
  async function write(p) { const c = await caches.open(BOX); await c.put(KEY, new Response(JSON.stringify(p), { headers: { 'content-type': 'application/json' } })); }

  // Shows the reminders that are due and not shown before.
  async function run(reg) {
    const p = await read(); if (!p.on) return 0;
    const feed = await (await fetch('feed.json', { cache: 'no-cache' })).json();
    const lang = p.lang === 'en' ? 'en' : 'el', seen = p.seen || [];
    const today = iso(new Date()), mine = follow(p.follow, today).map(x => Object.assign(x, { title: (feed.benefits.find(b => b.id === x.id) || {}).name })).filter(x => x.title);
    const due = mine.concat(board(feed, p.picks, today, 5)).filter(x => !seen.includes(x.mark));
    for (const x of due) await reg.showNotification(x.title[lang], { body: text(x, lang), tag: x.mark, icon: 'icon-192.png', lang, data: '#' + place(x) });
    if (due.length) { const q = await read(); await write(Object.assign(q, { seen: seen.concat(due.map(x => x.mark)).slice(-200) })); }
    return due.length;
  }
  const api = { board, follow, text, place, read, write, run, iso, BOX };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Notify = api;
})(typeof self !== 'undefined' ? self : globalThis);
