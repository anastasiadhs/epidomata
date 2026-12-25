// Writes one plain page per benefit (Greek: web/epidoma/<name>/, English: web/en/epidoma/<name>/), a list of them, the sitemap and robots.txt,
// and puts the public address into index.html. Run by the deploy step; the results are not kept in the repository.
const fs = require('fs'), path = require('path'), W = path.join(__dirname, '../web');
global.window = {}; require('../web/data.js'); const A = require('../web/apply.js'), D = window.DATA, SITE = D.site;
const now = new Date(Date.now() + 2 * 36e5).toISOString().slice(0, 10), year = now.slice(0, 4); // Greek day, near enough at build time
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const T = {
  el: { brand: 'Οδηγός επιδομάτων', back: 'Πίσω', home: 'Αρχική', all: 'Όλα τα επιδόματα', title: '{b} {y}: δικαιούχοι, ποσό, δικαιολογητικά, αίτηση', desc: '{s} Ποιοι το δικαιούνται, πόσα χρήματα είναι, τι χαρτιά χρειάζονται και πώς γίνεται η αίτηση.', amount: 'Ποσό', when: 'Αιτήσεις', who: 'Φορέας', check: 'Δείτε αν το δικαιούστε', start: 'Ξεκινήστε την αίτηση', autoB: 'Τι να ελέγξετε', crit: 'Ποιοι το δικαιούνται', much: 'Πόσα χρήματα είναι', need: 'Τι θα χρειαστείτε', needAuto: 'Αυτά τα βρίσκει μόνη της η υπηρεσία', checkH: 'Τι να ελέγξετε', how: 'Πώς γίνεται η αίτηση', howAuto: 'Πώς πληρώνεται', time: 'Πότε', note: 'Προσοχή', src: 'Πηγές', also: 'Δείτε επίσης', foot: 'Ανεξάρτητος οδηγός, όχι ιστότοπος του Δημοσίου. Οι πληροφορίες είναι ενδεικτικές και αποφασίζει πάντα ο φορέας. Τελευταίος έλεγχος: ', about: 'Σχετικά με εμάς', legal: 'Όροι χρήσης και απόρρητο', listT: 'Επιδόματα {y}: ποια υπάρχουν, ποσά και αιτήσεις', listH: 'Όλα τα επιδόματα στην Ελλάδα', listD: 'Κατάλογος με {n} επιδόματα και παροχές στην Ελλάδα: ποσό, δικαιούχοι, δικαιολογητικά και αιτήσεις που είναι ανοιχτές τώρα.', listP: 'Για κάθε επίδομα: ποιοι το δικαιούνται, πόσα χρήματα είναι, τι χαρτιά χρειάζονται και πώς γίνεται η αίτηση.', lang: 'English', official: 'επίσημη', press: 'δημοσίευμα' },
  en: { brand: 'Benefits guide', back: 'Back', home: 'Home', all: 'All benefits', title: '{b} in Greece {y}: who qualifies, amount, documents', desc: '{s} Who qualifies, how much it pays, which documents you need and how to apply.', amount: 'Amount', when: 'Applications', who: 'Agency', check: 'See if you qualify', start: 'Start the application', autoB: 'What to check', crit: 'Who qualifies', much: 'How much it pays', need: 'What you will need', needAuto: 'The service finds these by itself', checkH: 'What to check', how: 'How to apply', howAuto: 'How it is paid', time: 'When', note: 'Note', src: 'Sources', also: 'See also', foot: 'An independent guide, not a government site. The information is indicative and the agency always decides. Last checked: ', about: 'About us', legal: 'Terms of use and privacy', listT: 'Benefits in Greece {y}: amounts and applications', listH: 'All benefits in Greece', listD: 'A list of {n} benefits in Greece: amount, who qualifies, documents and which applications are open now.', listP: 'For each benefit: who qualifies, how much it pays, which documents you need and how to apply.', lang: 'Ελληνικά', official: 'official', press: 'press' },
};
const X = (o, l) => (typeof o === 'string' ? o : o[l]), stOf = id => D.status[id].find(x => !x.to || x.to >= now) || D.status[id][D.status[id].length - 1];
const url = (l, id) => (l === 'en' ? 'en/' : '') + 'epidoma/' + (id ? D.slug[id] + '/' : ''), up = u => '../'.repeat(u.split('/').length - 1);
const cond = (x, l) => (x.if ? ' (' + X(x.if, l).charAt(0).toLowerCase() + X(x.if, l).slice(1) + ')' : ''), ul = a => `<ul class="plain">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const cut = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.]$/, '') + '…');

function shell(l, id, o) { // o: title, desc, h1, lead, body
  const t = T[l], u = url(l, id), r = up(u), other = l === 'el' ? 'en' : 'el';
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${SITE}${u}">
<link rel="alternate" hreflang="el" href="${SITE}${url('el', id)}"><link rel="alternate" hreflang="en" href="${SITE}${url('en', id)}"><link rel="alternate" hreflang="x-default" href="${SITE}${url('el', id)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${t.brand}"><meta property="og:locale" content="${l === 'el' ? 'el_GR' : 'en_GB'}"><meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${SITE}${u}"><meta property="og:image" content="${SITE}og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}icon-192.png"><link rel="apple-touch-icon" href="${r}icon-180.png"><meta name="theme-color" content="#164f9c">
<link rel="stylesheet" href="${r}style.css">
</head>
<body data-page="page">
<header class="top"><div class="tri" aria-hidden="true"></div><div class="wrap"><a class="brand" href="${r}"><span class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="square"><path d="M3 20V4h18v12H9v-5h6"/></svg></span><b>${t.brand}</b></a><a class="btn sm ghost" href="${r}${url(other, id)}" hreflang="${other}" lang="${other}">${t.lang}</a></div></header>
<main>
<div class="pagebar p-benefits"><div class="wrap"><a class="backbtn" href="${r}${id ? '#benefits' : ''}">${t.back}</a><h1>${esc(o.h1)}</h1><p>${esc(o.lead)}</p></div></div>
<div class="wrap body page">${o.body}</div>
</main>
<footer><div class="wrap"><p>${t.foot}${esc(X(D.verified, l))}.</p><p><a href="${r}">${t.home}</a> &nbsp; <a href="${r}${url(l)}">${t.all}</a> &nbsp; <a href="${r}#about">${t.about}</a> &nbsp; <a href="${r}#legal">${t.legal}</a></p></div></footer>
</body>
</html>
`;
}
function benefit(l, b) {
  const t = T[l], p = A.PLAN[b.id], r = up(url(l, b.id)), name = X(b.name, l), st = stOf(b.id), sec = (h, x) => `<section><h2>${h}</h2>${x}</section>`, li = a => ul(a.map(esc));
  const you = p.need.filter(x => x.by !== 'auto').map(x => X(x.l, l) + cond(x, l)), auto = p.need.filter(x => x.by === 'auto').map(x => X(x.l, l));
  const near = D.benefits.filter(x => x.cat === b.cat && x.id !== b.id);
  const body = `<dl class="factbox"><div><dt>${t.amount}</dt><dd>${esc(X(D.amt[b.id], l))}</dd></div><div><dt>${t.when}</dt><dd>${esc(st[l])}</dd></div><div><dt>${t.who}</dt><dd>${esc(X(b.body, l))}</dd></div></dl>
<div class="gobtns big"><a class="btn" href="${r}#search">${t.check}</a><a class="btn teal" href="${r}#apply-${b.id}">${p.auto ? t.autoB : t.start}</a></div>
${sec(t.crit, li(b.crit[l]))}
${sec(t.much, `<p>${esc(X(b.amount, l))}</p>`)}
${sec(p.auto ? t.checkH : t.need, li(you) + (auto.length ? `<h3>${t.needAuto}</h3>${li(auto)}` : ''))}
${sec(p.auto ? t.howAuto : t.how, `<ol class="plain">${b.apply[l].map(x => `<li>${esc(x)}</li>`).join('')}</ol>`)}
${sec(t.time, `<p>${esc(X(b.timing, l))}</p>`)}
${b.note ? `<div class="warnbox"><strong>${t.note}</strong><p>${esc(X(b.note, l))}</p></div>` : ''}
${sec(t.src, ul(b.src.map(s => `<a href="${esc(s.u)}" rel="noopener noreferrer">${esc(X(s.t, l))}</a> <span class="kind k-${s.kind}">${t[s.kind]}</span>`)))}
${near.length ? sec(t.also, ul(near.map(x => `<a href="../${D.slug[x.id]}/">${esc(X(x.name, l))}</a>: ${esc(X(D.amt[x.id], l))}`))) : ''}`;
  return shell(l, b.id, { title: t.title.replace('{b}', name.replace(/ \d{4}–\d\d$/, '')).replace('{y}', year), desc: cut(t.desc.replace('{s}', X(b.sum, l)), 158), h1: name, lead: X(b.sum, l), body });
}
function list(l) {
  const t = T[l];
  const body = Object.keys(D.cats).map(c => { const a = D.benefits.filter(b => b.cat === c); return a.length ? `<section><h2>${esc(X(D.cats[c], l))}</h2><ul class="dl">${a.map(b => `<li><a href="${D.slug[b.id]}/"><span class="what"><strong>${esc(X(b.name, l))}</strong><span>${esc(X(D.amt[b.id], l))}</span><span>${esc(stOf(b.id)[l])}</span></span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ul></section>` : ''; }).join('');
  return shell(l, null, { title: t.listT.replace('{y}', year), desc: t.listD.replace('{n}', D.benefits.length), h1: t.listH, lead: t.listP, body: `<div class="gobtns big"><a class="btn" href="${up(url(l))}#search">${t.check}</a></div>${body}` });
}
const put = (u, s) => { const f = path.join(W, u); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
['epidoma', 'en'].forEach(d => fs.rmSync(path.join(W, d), { recursive: true, force: true }));
const all = [''];
['el', 'en'].forEach(l => { put(url(l) + 'index.html', list(l)); all.push(url(l)); D.benefits.forEach(b => { put(url(l, b.id) + 'index.html', benefit(l, b)); all.push(url(l, b.id)); }); });
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(u => `<url><loc>${SITE}${u}</loc><lastmod>${now}</lastmod></url>`).join('\n')}\n</urlset>\n`);
put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
const home = path.join(W, 'index.html'); fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/\{\{SITE\}\}/g, SITE));
console.log(all.length + ' addresses in the sitemap');
