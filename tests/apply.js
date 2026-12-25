// Applications: the number checks, the papers and the PDF file. Every benefit must have a complete plan.
global.window = globalThis;
const R = '../web/'; require(R + 'data.js'); const A = require(R + 'apply.js'), P = require(R + 'pdf.js'), F = require(R + 'pdf-font.js'), D = window.DATA; let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('✗ ' + m); } };

// ---------- Numbers. The valid ones are made up from the public check-digit rules ----------
const afm = b => { let s = 0; for (let i = 0; i < 8; i++) s += b[i] * 2 ** (8 - i); return b + (s % 11 % 10); };
const luhn = b => { for (let i = 0; i < 10; i++) { const d = b + i; let s = 0; for (let j = 0; j < 11; j++) { let x = +d[10 - j]; if (j % 2) { x *= 2; if (x > 9) x -= 9; } s += x; } if (s % 10 === 0) return d; } };
const iban = b => 'GR' + String(98 - (b + '162700').split('').reduce((a, c) => (a * 10 + +c) % 97, 0)).padStart(2, '0') + b;
const good = { afm: afm('01234567'), amka: luhn('0503540123'), iban: iban('01101250000000012300695') };
ok(A.CHECK.iban('GR1601101250000000012300695') === '', 'the published example IBAN is valid');
Object.entries(good).forEach(([k, v]) => {
  ok(A.CHECK[k](v) === '', k + ' valid'); ok(A.CHECK[k](v.slice(0, -1)) !== '', k + ' too short');
  let missed = 0; for (let i = k === 'iban' ? 2 : 0; i < v.length; i++) for (let d = 0; d < 10; d++) if (String(d) !== v[i] && A.CHECK[k](v.slice(0, i) + d + v.slice(i + 1)) === '') missed++;
  ok(missed <= (k === 'afm' ? 9 : 0), k + ': single wrong digits missed: ' + missed); // the tax number's own rule cannot catch a few
});
ok(A.CHECK.iban('ΓΡ16 0110 1250 0000 0001 2300 695') === '', 'Greek letters in IBAN'); ok(A.CHECK.iban('DE89370400440532013000') === 'ibanGr', 'foreign IBAN'); ok(A.CHECK.afm('000000000') !== '', 'zeros');
ok(A.CHECK.amka(good.amka, '05/03/1954') === '' && A.CHECK.amka(good.amka, '06/03/1954') === 'amkaBirth', 'AMKA against the date of birth');
[['6912345678', ''], ['+30 691 234 5678', ''], ['2101234567', 'mobile'], ['69123', 'mobile']].forEach(([v, w]) => ok(A.CHECK.mobile(v) === w, 'mobile ' + v));
[['a@b.gr', ''], ['maria@example.comm', 'emailEnd'], ['x@gmial.com', 'emailEnd'], ['x@y', 'email'], ['x y@z.gr', 'email']].forEach(([v, w]) => ok(A.CHECK.email(v) === w, 'email ' + v));
[['5/3/1954', ''], ['31/02/2020', 'date'], ['29/02/2024', ''], ['2024-01-01', 'date'], ['01/13/2020', 'date']].forEach(([v, w]) => ok(A.CHECK.date(v) === w, 'date ' + v));

// ---------- Plans ----------
const both = (o, m) => ok(o && typeof o.el === 'string' && o.el && typeof o.en === 'string' && o.en && /[Α-ώ]|IBAN|Email/.test(o.el) && !/[α-ω]{3}/.test(o.en), m);
Object.entries(A.FIELD).forEach(([k, f]) => { both(f.l, 'field ' + k); if (f.x) both(f.x, 'help ' + k); if (f.t) ok(A.CHECK[f.t] || ['eur', 'pct'].includes(f.t), 'type of ' + k); });
Object.keys(A.ERR).forEach(k => both(A.ERR[k], 'message ' + k));
D.benefits.forEach(b => {
  const p = A.PLAN[b.id]; ok(p, 'plan for ' + b.id); if (!p) return;
  ok(p.need && p.need.length, b.id + ' needs'); p.need.forEach((x, i) => { both(x.l, `${b.id} need ${i}`); if (x.x) both(x.x, `${b.id} help ${i}`); if (x.if) both(x.if, `${b.id} condition ${i}`); });
  if (p.src) ok(/^https:\/\//.test(p.src), b.id + ' source'); if (p.auto) return;
  ok(p.src, b.id + ' has an official page'); ok(p.way.length && p.way.every(w => ['web', 'kep', 'kk', 'dypa', 'opeka', 'post', 'live'].includes(w)), b.id + ' ways'); if (p.way.includes('web')) ok((D.go[b.id] || []).length, b.id + ' has a link to apply');
  A.groups(b.id, {}).forEach(g => (g.f || g.rows).forEach(k => ok(A.FIELD[k], b.id + ' field ' + k)));
});
Object.keys(A.PLAN).forEach(id => ok(D.benefits.some(b => b.id === id), 'plan without a benefit: ' + id));

// ---------- Papers and PDF ----------
const v = { first: 'Μαρία', last: 'Παπαδοπούλου', father: 'Γεώργιος', mother: 'Ελένη', birth: '05/03/1954', birthplace: 'Θεσσαλονίκη', idno: 'ΑΒ 123456', afm: good.afm, amka: good.amka, iban: good.iban, mobile: '+30 6912345678', email: 'maria@example.gr', street: 'Εγνατίας', streetno: '100', zip: '546 24', city: 'Θεσσαλονίκη',
  kids: [{ name: 'Νίκος', birth: '01/02/2015' }, {}], members: [{ name: 'Ιωάννης', rel: 'σύζυγος' }], rep: { rname: 'Νίκος Παπαδόπουλος' }, host: { rname: 'Άννα Νικολάου' } };
const all = p => JSON.stringify(p);
D.benefits.forEach(b => [v, { rep: {}, host: {} }].forEach((val, i) => {
  const o = { name: b.name.el, body: typeof b.body === 'string' ? b.body : b.body.el, today: '25/12/2026', ticks: [0], yd: true, rep: true, host: !!A.PLAN[b.id].host, ctx: {} }, ps = A.papers(b.id, val, o);
  if (A.PLAN[b.id].auto) { ok(!ps.length, b.id + ' needs no papers'); return; }
  const s = all(ps); ok(ps[0].id === 'sheet' && ps.some(p => p.id === 'yd') && ps.some(p => p.id === 'rep'), b.id + ' papers'); ok(!/undefined|NaN|\[object|null/.test(s), b.id + ' clean papers ' + i); ok(ps.every(p => /^[\p{L}\p{N} .\-]+$/u.test(p.file)), b.id + ' file name: ' + ps.map(p => p.file));
  if (!i) ok(s.includes('Παπαδοπούλου') && s.includes(good.afm) && s.includes('54624') && s.includes('6912345678'), b.id + ' holds the details');
  const pdf = P.build(ps, F), raw = Buffer.from(pdf.bytes).toString('latin1'); ok(raw.startsWith('%PDF-1.7') && raw.trimEnd().endsWith('%%EOF') && pdf.pages >= 3 && pdf.pages <= 6, b.id + ' pdf pages ' + pdf.pages); ok(pdf.bytes.length < 160000, b.id + ' pdf size ' + pdf.bytes.length);
  // every object is where the table says it is
  const start = +/startxref\n(\d+)/.exec(raw)[1], rows = raw.slice(start).split('\n').slice(3).filter(l => / 00000 n/.test(l)); ok(rows.length > 14 && rows.every((l, j) => raw.slice(+l.slice(0, 10)).startsWith((j + 1) + ' 0 obj')), b.id + ' pdf table');
}));
{ const ps = A.papers('elderly', v, { name: 'Χ', today: '25/12/2026', yd: true, host: true, ctx: {} }), s = all(ps); ok(s.includes('άρθρο 8 Ν. 1599/1986') && s.includes('Θα ενημερώσω αμέσως τον ΟΠΕΚΑ') && s.includes('Φιλοξενώ δωρεάν') && s.includes('Άννα Νικολάου'), 'declarations for the uninsured elderly'); }
// Blank is fine: missing details are left as empty boxes.
ok(A.values('housing', { rep: {}, host: {} }, {}).length === 0, 'no values when nothing is filled in'); ok(A.values('housing', v, {}).find(x => x.k === 'iban').v === good.iban, 'IBAN is copied without spaces');
// Letters outside the font do not break the file.
P.build(A.papers('birth', Object.assign({}, v, { last: 'Đặng 😀 Şahin ᾳ', city: 'x'.repeat(300) }), { name: 'Επίδομα', today: '' }), F);
console.log(bad ? `${bad} of ${n} failed` : `Application tests passed (${n}).`); process.exit(bad ? 1 : 0);
