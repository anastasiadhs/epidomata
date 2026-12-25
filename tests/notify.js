const assert = require('assert'), N = require('../web/notify.js'), nm = { el: 'x', en: 'x' };
const feed = { benefits: [{ id: 'a', added: '2026-12-25', name: nm }, { id: 'new', added: '2027-01-08', name: nm }], events: [{ benefit: 'a', type: 'deadline', date: '2027-01-15', title: nm }, { benefit: 'b', type: 'opens', date: '2027-01-09', title: nm }] };
const m = (d, p, h) => N.board(feed, p, d, h || 5).map(x => x.mark);
assert.deepStrictEqual(m('2027-01-07'), []);                                       // 8 days before: nothing
assert.deepStrictEqual(m('2027-01-10'), ['open|b|2027-01-09', 'added|new', 'dl5|a|2027-01-15'].sort((x, y) => m('2027-01-10').indexOf(x) - m('2027-01-10').indexOf(y)));
assert.deepStrictEqual(m('2027-01-14', ['a']), ['added|new', 'dl1|a|2027-01-15']); // only the chosen one, plus new benefits
assert.deepStrictEqual(m('2027-01-14', ['b']), ['open|b|2027-01-09', 'added|new'].sort((x, y) => m('2027-01-14', ['b']).indexOf(x) - m('2027-01-14', ['b']).indexOf(y)));
assert.ok(!m('2027-01-16', ['a']).some(x => x.includes('|a|')));                   // passed
assert.ok(m('2026-12-25', ['a'], 45).includes('dl|a|2027-01-15'));
console.log('Notification tests passed.');
// The visitor's own applications: ask about the decision, remind about the renewal.
{ const N = require('../web/notify.js'), f = (kind, day, today) => (N.follow([{ id: 'housing', kind, day }], today)[0] || {}).mark || null, eq = (a, b) => { if (a !== b) { console.log('✗ follow', a, b); process.exitCode = 1; } };
  eq(f('check', '2027-01-25', '2027-01-24'), null); eq(f('check', '2027-01-25', '2027-01-25'), 'check|0|housing|2027-01-25'); eq(f('check', '2027-01-25', '2027-02-20'), 'check|0|housing|2027-01-25'); eq(f('check', '2027-01-25', '2027-02-24'), 'check|1|housing|2027-01-25'); eq(f('check', '2027-01-25', '2027-06-25'), null);
  eq(f('renew', '2027-06-25', '2027-06-10'), null); eq(f('renew', '2027-06-25', '2027-06-12'), 'renew|early|housing|2027-06-25'); eq(f('renew', '2027-06-25', '2027-06-26'), 'renew|now|housing|2027-06-25'); eq(f('renew', '2027-06-25', '2027-07-20'), null); }
// A tap on a reminder leads to the benefit it is about; the app uses the same addresses.
{ const N = require('../web/notify.js'), src = require('fs').readFileSync(require('path').join(__dirname, '../app/src/main/java/gr/epidomata/guide/FeedWorker.java'), 'utf8'), id = 'rent';
  const want = { deadline: 'apply-rent', open: 'apply-rent', renew: 'apply-rent', check: 'apply-rent-4', added: 'benefit-rent' };
  for (const [kind, to] of Object.entries(want)) if (N.place({ kind, id }) !== to) { console.log('✗ place', kind, N.place({ kind, id })); process.exitCode = 1; }
  for (const x of ['new Notice("benefit-" + id, key, en ? "New benefit: "', '("closed".equals(n.kind) ? "benefit-" : "apply-") + e.benefit', 'new Notice("apply-" + id + "-4", key, ', 'new Notice("apply-" + id, key, ']) if (!src.includes(x)) { console.log('✗ the app opens another place:', x); process.exitCode = 1; } }
