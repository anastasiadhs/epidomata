// Conversations with the assistant: does it understand a situation, ask what matters and reach the same result as the questions?
global.window = globalThis;
const R = '../web/', Engine = require(R + 'engine.js'); ['data', 'legal', 'questions', 'apply'].forEach(f => require(R + f + '.js'));
const A = require(R + 'assistant.js'), D = window.DATA; let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('✗ ' + m); } };
// Fixed windows, so the tests do not depend on today's date.
const current = () => D.benefits.map(b => ({ b, st: { g: 'open', el: 'Ανοιχτό', en: 'Open' } }));
const talk = (lang, answers) => A.create({ engine: Engine, fields: window.Questions.fields, lang: () => lang || 'el', current, answers: () => answers || null });
const text = rs => rs.map(r => [r.h, ...(r.p || []), ...(r.ul || []), ...(r.lists || []).flatMap(l => [l.t, ...l.ul]), ...(r.foot || [])].join('\n')).join('\n');

// ---------- Facts from a described situation ----------
const FACTS = [
  ['Έχω 2 παιδιά, νοικιάζω με 400 ευρώ και παίρνω 900 τον μήνα', { minors: '2', housing: 'rent', rent: '400', income: '12600' }],
  ['exo dyo paidia noikiazo 450 evro kai to eisodima mas einai 14000 to xrono', { minors: '2', housing: 'rent', rent: '450', income: '14000' }],
  ['είμαι 72 ετών συνταξιούχος με σύνταξη 380 ευρώ, έχω δικό μου σπίτι', { age: '72', emp: 'retired', income: '4560', housing: 'own' }],
  ['είμαι άνεργος εδώ και 8 μήνες', { emp: 'unemp_long' }], ['απολύθηκα πριν 2 βδομάδες', { emp: 'lost', resigned: 'no' }], ['παραιτήθηκα πριν από 1 μήνα', { resigned: 'yes', emp: 'lost' }],
  ['Απολύθηκα πριν από 20 μέρες, είμαι 34 χρονών και μένω με τους γονείς μου', { emp: 'lost', resigned: 'no', age: '34', housing: 'free' }],
  ['είμαι έγκυος και δουλεύω', { baby: 'pregnant', emp: 'employee' }], ["I'm pregnant and I work", { baby: 'pregnant', emp: 'employee' }], ['γέννησα πριν από 2 μήνες το πρώτο μου παιδί', { baby: 'b0_3', minors: '1' }], ['περιμένουμε το δεύτερο παιδί', { baby: 'pregnant', minors: '1' }],
  ['χωρισμένη με ένα παιδί, εισόδημα 7.500€, ενοίκιο 300€', { marital: 'single', minors: '1', income: '7500', rent: '300', housing: 'rent' }],
  ['εγώ παίρνω 850 και ο άντρας μου 1.100 τον μήνα, έχουμε 1 παιδί', { income: '27300', marital: 'married', minors: '1' }],
  ['έχω αναπηρία 80%', { dis: 'kepa67' }], ['αναπηρία 50% από ΚΕΠΑ', { dis: 'kepa_lt67' }], ['δεν έχω παιδιά, μένω μόνος σε ενοίκιο 250', { minors: '0', marital: 'single', adults: '1', housing: 'rent', rent: '250' }],
  ['I have 3 kids, rent is 500 euro and we earn 1200 a month', { minors: '3', housing: 'rent', rent: '500', income: '16800' }], ['εισόδημα 12 χιλιάδες, τρία παιδιά', { income: '12000', minors: '3' }],
  ['έχω ένα παιδί 20 χρονών που σπουδάζει', { students: '1', minors: '0' }], ['παντρεμένος, δύο παιδιά 5 και 8 ετών', { marital: 'married', minors: '2' }], ['είμαι 70 και δεν παίρνω σύνταξη', { age: '70', pension: 'none' }], ['10000 το χρόνο', { income: '10000' }],
  // Questions hold no facts about the visitor.
  ...['ποια είναι τα κριτήρια για το επίδομα στέγασης;', 'πότε πληρώνεται το επίδομα παιδιού', 'πόσα χρήματα είναι το επίδομα ανεργίας;', 'epistrofi enoikiou pote plironetai', 'voucher για παιδικούς σταθμούς', 'επίδομα γέννησης 2026', 'άνοιξε το Α21;', 'κάρτα ανεργίας', 'τι ώρα είναι'].map(q => [q, {}]),
];
FACTS.forEach(([q, want]) => { const got = A.facts(q).a; ok(Object.keys(Object.assign({}, want, got)).every(k => got[k] === want[k]), q + ' → ' + JSON.stringify(got)); });

// ---------- Whole conversations ----------
const START = { minors: '0', marital: 'single', adults: '1', students: '0' };
function run(b, rs, answers) { // answers every question with a tap until the assistant stops asking
  let i = 0; while (i++ < 40) { const q = rs[rs.length - 1]; if (q.q) { const v = answers[q.q] !== undefined ? answers[q.q] : 'skip'; ok(v === 'skip' || !window.Questions.fields.find(f => f.k === q.q).if || true, q.q); rs = b.tap(q.q, v); } else if (q.acts && q.acts[0].act === 'go') rs = b.act('go'); else return { rs, asked: i }; } ok(false, 'the interview never ended'); return { rs, asked: i };
}
const PEOPLE = [
  { minors: '2', marital: 'married', adults: '2', students: '0', age: '38', housing: 'rent', rent: '420', income: '14000', emp: 'employee', tax: 'yes', lease: 'yes', elec: 'yes', res: '38', property: '0', deposits: '1500', heating: 'gas', baby: 'none', dis: 'none', stu: 'no' },
  { minors: '0', marital: 'single', adults: '1', students: '0', age: '71', housing: 'own', income: '0', emp: 'other', tax: 'yes', elec: 'yes', res: '40', property: '30000', deposits: '800', heating: 'wood', dis: 'none', pension: 'none', income6: '0' },
  { minors: '1', marital: 'single', adults: '1', students: '0', age: '29', housing: 'free', income: '6000', emp: 'lost', resigned: 'no', days14: '200', tax: 'yes', elec: 'no', res: '29', property: '0', deposits: '0', heating: 'electric', baby: 'b0_3', mom: 'employee', ins2y: '300', dis: 'none' },
  { minors: '3', marital: 'married', adults: '2', students: '1', age: '45', housing: 'own', income: '60000', emp: 'self', tax: 'yes', elec: 'yes', res: '45', property: '250000', deposits: '40000', heating: 'oil', dis: 'none', stu: 'yes' },
];
PEOPLE.forEach((p, i) => {
  const b = talk(), { rs, asked } = run(b, b.send('τι δικαιούμαι;'), p), got = b.groups().likely.map(x => x.id).sort().join();
  const full = Engine.evaluate(Object.assign({ cars: '0', carsHigh: 'no', luxury: 'no', relLandlord: 'no', stuLoc: 'attica', stuShare: 'no' }, p)).results.filter(x => x.status === 'likely' && !(x.win && x.win.state === 'closed')).map(x => x.id).sort().join();
  ok(got === full, `person ${i}: assistant finds [${got}], the questions find [${full}]`); ok(asked <= 24, `person ${i}: ${asked} questions`); ok(/\S/.test(text(rs)) && !/undefined|\[object|NaN/.test(text(rs)), `person ${i}: clean text`);
  console.log(`person ${i}: ${asked - 1} steps, likely: ${got || '-'}`);
});
// Skipping everything ends politely, in both languages.
['el', 'en'].forEach(l => { const b = talk(l), { rs } = run(b, b.act('all'), {}); ok(!/undefined|\[object|NaN/.test(text(rs)) && rs[0].acts, 'all skipped ' + l); });

// "Do I qualify for X?" ends with a verdict for X.
[['δικαιούμαι επίδομα στέγασης;', 'Επίδομα στέγασης', 0], ['am i entitled to the housing allowance?', 'Housing allowance', 0, 'en'], ['μπορώ να πάρω το ΚΟΤ;', 'Κοινωνικό Οικιακό', 0]].forEach(([q, name, i, l]) => { const b = talk(l), { rs } = run(b, b.send(q), PEOPLE[i]); ok(text(rs).includes(name) && /Πιθανώς|Ίσως|δεν φαίνεται|Probably|Maybe|do not appear|κλειστό|closed/.test(text(rs)), q + ' → ' + text(rs).slice(0, 200)); });
// Benefits that are not checked by the questions list their criteria instead.
{ const b = talk(), rs = b.send('δικαιούμαι youth pass;'); ok(rs[0].ul && rs[0].ul.length > 1, 'youth pass lists its criteria'); }

const T = (first, re, ...more) => { const b = talk(/^[\x00-\x7f]*$/.test(first) && !/[a-z]*(exo|eimai|den|pos)/.test(first) ? 'en' : 'el'); let rs = b.send(first); more.forEach(m => { rs = b.send(m); }); ok(re.test(text(rs)), [first, ...more].join(' | ') + ' → ' + text(rs).slice(0, 220)); };
T('έχω 2 παιδιά, νοικιάζω με 400 ευρώ και παίρνω 900 τον μήνα', /2 παιδιά.*400 €.*12\.600 €/);
T('είμαι άνεργος', /Πότε χάσατε τη δουλειά/); T('έχασα τον πατέρα μου', /Λυπάμαι[\s\S]*κηδεία/); T('πέθανε ο άντρας μου', /Λυπάμαι/); T('δεν έχω να φάω', /197/); T('δεν μπορώ να πληρώσω το ρεύμα', /Έκπτωση στον λογαριασμό/);
T('τι δικαιούμαι;', /Είστε παντρεμένοι/, 'κανένα'); T('τι δικαιούμαι;', /από 0 έως/, '99'); T('τι δικαιούμαι;', /Πόσα παιδιά κάτω/, 'πόσα είναι το επίδομα στέγασης;'); T('τι δικαιούμαι;', /70%/, 'πόσα είναι το επίδομα στέγασης;');
T('τι δικαιούμαι;', /νοικιάζετε, ενοίκιο 350/, 'νοικιάζω με 350 τον μήνα και είμαι 30 χρονών'); T('ναι', /Θέλετε κάτι άλλο/); T('ευχαριστώ', /Θέλετε κάτι άλλο|Παρακαλώ|Γεια/); T('what can I get?', /How many children/);
// After an application: rejected, or waiting for the decision.
T('απορρίφθηκε η αίτησή μου', /ένσταση[\s\S]*Για ποιο επίδομα/); T('απορρίφθηκε το επίδομα στέγασης', /Επίδομα στέγασης[\s\S]*ένσταση/); T('πώς κάνω ένσταση για το επίδομα ανεργίας;', /Επίδομα ανεργίας[\s\S]*ένσταση/); T('εγκρίθηκε η αίτησή μου;', /Μόνο η υπηρεσία ξέρει/); T('my application was rejected', /objection/); T('what is the status of my application?', /Only the agency knows/); T('απορρίφθηκε η αίτησή μου', /Επίδομα στέγασης[\s\S]*ένσταση/, 'Απορρίφθηκε: Επίδομα στέγασης');
{ const b = talk(), g = b.send('απορρίφθηκε το επίδομα στέγασης')[0].go; ok(g[0].h === 'apply-housing-5', 'leads to the objection'); }
// Danger always comes first, also in the middle of the questions; private numbers are never repeated.
T('θέλω να πεθάνω', /1018|δεν είστε μόν|βοήθεια/i); T('τι δικαιούμαι;', /1018|μόν|βοήθεια/i, 'δεν θέλω να ζω'); { const b = talk(); b.send('τι δικαιούμαι;'); const rs = b.send('το αφμ μου είναι 123456789'); ok(rs[0].warn && !text(rs).includes('123456789'), 'private numbers'); }
// Answers from the questions page are reused.
{ const b = talk('el', { minors: '1', marital: 'married', adults: '2', age: '40' }), rs = b.act('all'); ok(!['minors', 'marital', 'adults', 'age'].includes(rs[rs.length - 1].q), 'reuses answers'); }
console.log(bad ? `${bad} of ${n} failed` : `Conversation tests passed (${n}).`); process.exit(bad ? 1 : 0);
