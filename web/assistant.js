/* Assistant: answers from the guide's own data, on the visitor's device. It sends nothing anywhere.
 * reply(text, lang, ctx) -> { p: [paragraphs], ul: [items], go: [{t, h, focus, u}], ask: [questions], warn }
 * ctx = { last: benefit id, current(): [{b, st}], days(date) } */
(function (root) {
  'use strict';
  const GREEK = { α: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'ks', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'i', φ: 'f', χ: '', ψ: 'ps', ω: 'o' };
  // Greek, Greeklish and English are brought to one rough spelling, so "θέρμανση" and "thermansh" meet.
  function canon(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/ευ/g, 'ev').replace(/αυ/g, 'av').replace(/αι/g, 'e').replace(/ει|οι|υι/g, 'i').replace(/ου/g, 'u').replace(/μπ/g, 'v').replace(/ντ/g, 'd').replace(/γγ|γκ/g, 'g')
      .replace(/[α-ως]/g, c => GREEK[c] === undefined ? c : GREEK[c])
      .replace(/([a-z])8/g, '$1th').replace(/8([a-z])/g, 'th$1').replace(/w/g, 'o').replace(/th/g, '\u0001').replace(/ch/g, 'x').replace(/(^|[^a-z\u0001])h/g, '$1')
      .replace(/([ea])[uf]/g, '$1v').replace(/ou|oy/g, 'u').replace(/ai/g, 'e').replace(/ei|oi/g, 'i').replace(/nt/g, 'd').replace(/mp|b/g, 'v').replace(/gk|gg/g, 'g')
      .replace(/c/g, 'k').replace(/h/g, 'i').replace(/x/g, '').replace(/y/g, 'i').replace(/\u0001/g, 'th').replace(/(.)\1+/g, (m, ch) => (m.length > 2 ? m : ch));
  }
  const tokens = s => canon(s).split(/[^a-z0-9]+/).filter(Boolean);
  function near(a, b) { // at most one letter different
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1);
  }
  function hit(toks, stem) {
    return stem.split(' ').every(w => {
      const c = canon(w), exact = w.endsWith('.');
      const k = exact ? canon(w.slice(0, -1)) : c;
      return toks.some(t => (exact ? t === k : t.startsWith(k) || (k.length >= 6 && t[0] === k[0] && (near(t.slice(0, k.length), k) || near(t.slice(0, k.length - 1), k)))));
    });
  }
  const any = (toks, stems) => stems.some(s => hit(toks, s));

  const I = {
    danger: ['αυτοκτον', 'να πεθανω', 'suicid', 'kill myself', 'δεν θελω να ζω'],
    tired: ['δεν αντεχω', 'δεν μπορω αλλο'],
    install: ['κατεβα', 'εγκαταστ', 'εγκατασταση', 'windows', 'iphone', 'android', 'download', 'install', 'υπολογιστ', 'laptop'],
    phone: ['τηλεφων', 'οπεκα', 'phone', 'call.', 'καλεσω'],
    amount: ['ποσα', 'ποσο', 'χρηματα', 'λεφτα', 'ευρω', 'amount', 'how much', 'money'],
    docs: ['δικαιολογητ', 'χαρτια', 'εγγραφα', 'documents', 'papers'],
    apply: ['αιτηση', 'αιτησεις', 'που κανω', 'πως κανω', 'πλατφορμα', 'apply', 'application', 'how do'],
    crit: ['κριτηρ', 'προυποθεσ', 'δικαιου', 'ορια', 'οριο', 'criteria', 'eligible', 'qualify', 'who can', 'ποιοι δικαιου', 'ποιος δικαιου'],
    when: ['ποτε', 'προθεσμ', 'ληγει', 'ληγουν', 'πληρων', 'πληρωμ', 'deadline', 'when', 'expire', 'closing'],
    open: ['ανοιχτ', 'ανοικτ', 'τωρα', 'διαθεσιμ', 'open now', 'open', 'available'],
    soon: ['αναμεν', 'περιμεν', 'νεα επιδομ', 'καινουρ', 'ερχοντ', 'upcoming', 'expected', 'new benefit', 'coming'],
    notify: ['ειδοποι', 'υπενθυμ', 'notif', 'remind', 'alert'],
    privacy: ['ασφαλ', 'δεδομεν', 'ανωνυμ', 'απορρητ', 'privacy', 'data', 'safe', 'anonym'],
    contact: ['επικοινων', 'email', 'μαιλ', 'contact', 'λαθος', 'mistake', 'προταση'],
    who: ['ποιος εισαι', 'τι εισαι', 'ρομποτ', 'τεχνητ', 'who are you', 'robot', 'ai.'],
    check: ['τι δικαιουμαι', 'ποια δικαιουμαι', 'τι μπορω να παρω', 'τι επιδοματα', 'ποια επιδοματα', 'what can i get', 'am i entitled', 'which benefits', 'εισοδημα', 'ανεχει'],
    hello: ['γεια σ', 'καλημερα', 'καλησπερα', 'hello', 'hey'],
    thanks: ['ευχαριστ', 'thank'],
  };
  const TX = {
    el: {
      danger: ['Λυπάμαι πολύ που περνάτε τόσο δύσκολα. Δεν χρειάζεται να το αντιμετωπίσετε μόνος ή μόνη σας.', 'Καλέστε τώρα το 1018, γραμμή παρέμβασης για την αυτοκτονία, όλο το 24ωρο. Αν κινδυνεύετε άμεσα, καλέστε το 112.', 'Αν μπορείτε, πείτε το και σε έναν άνθρωπο που εμπιστεύεστε.'],
      numbers: 'Μη γράφετε εδώ ΑΦΜ, ΑΜΚΑ, IBAN ή άλλα προσωπικά στοιχεία. Δεν τα χρειάζομαι. Ό,τι γράψατε δεν στάλθηκε πουθενά.',
      hello: 'Γεια σας! Ρωτήστε με για ένα επίδομα, π.χ. «ποια είναι τα κριτήρια για το επίδομα στέγασης;»',
      thanks: 'Παρακαλώ! Αν θέλετε κάτι άλλο, γράψτε μου.',
      who: 'Είμαι ένας αυτόματος βοηθός. Απαντώ μόνο από τις πληροφορίες αυτού του οδηγού και δουλεύω στη συσκευή σας. Δεν είμαι άνθρωπος ούτε δημόσια υπηρεσία και μπορεί να κάνω λάθος.',
      privacy: 'Η αναζήτηση είναι ανώνυμη. Οι απαντήσεις σας και όσα γράφετε εδώ μένουν στη συσκευή σας και δεν τα κρατάμε.',
      install: 'Ο οδηγός εγκαθίσταται δωρεάν σε Windows, Android και iPhone. Τα βήματα είναι στην αρχική σελίδα.',
      phone: 'Για επιδόματα του ΟΠΕΚΑ καλέστε στο 1555. Βοήθεια δίνουν και τα Κέντρα Κοινότητας του δήμου σας.',
      contact: 'Για λάθη ή προτάσεις, στείλτε email. Μη στέλνετε προσωπικά δεδομένα.',
      notify: 'Στη σελίδα «Ειδοποιήσεις» διαλέγετε τα επιδόματα που σας ενδιαφέρουν και βλέπετε πότε λήγουν ή ανοίγουν. Από εκεί βάζετε και υπενθύμιση στο κινητό σας.',
      check: 'Απαντήστε σε λίγες ερωτήσεις και θα δείτε ποια επιδόματα σας ταιριάζουν. Ό,τι δεν θέλετε να πείτε, το αφήνετε κενό.',
      open: 'Ανοιχτά σήμερα:', soon: 'Αναμένονται:', due: 'Προθεσμίες που πλησιάζουν:', nodue: 'Δεν υπάρχει κοντινή προθεσμία αυτή τη στιγμή.',
      which: 'Ποιο επίδομα εννοείτε;', no: 'Δεν το κατάλαβα ή δεν υπάρχει στον οδηγό. Δοκιμάστε με το όνομα ενός επιδόματος. Για κάτι πιο ειδικό, ρωτήστε τον αρμόδιο φορέα, ένα Κέντρο Κοινότητας ή τον λογιστή σας.',
      amount: 'Ποσό', crit: 'Κριτήρια', docs: 'Δικαιολογητικά', apply: 'Πώς κάνετε αίτηση', when: 'Πότε', note: 'Προσοχή',
      confirm: 'Επιβεβαιώστε στην επίσημη σελίδα πριν κάνετε αίτηση.',
      goSearch: 'Βρείτε τι δικαιούστε', goAll: 'Όλα τα επιδόματα', goPage: 'Δείτε το στη λίστα', goAlerts: 'Ειδοποιήσεις', goLegal: 'Απόρρητο', goAbout: 'Επικοινωνία', goInstall: 'Δείτε τα βήματα',
      q: { crit: 'Ποια είναι τα κριτήρια;', amount: 'Πόσα χρήματα είναι;', apply: 'Πώς κάνω αίτηση;', when: 'Πότε λήγει;', docs: 'Τι χαρτιά χρειάζομαι;' },
      start: ['Ποια επιδόματα είναι ανοιχτά τώρα;', 'Ποιες προθεσμίες πλησιάζουν;', 'Τι δικαιούμαι;', 'Πώς παίρνω ειδοποιήσεις;'],
    },
    en: {
      danger: ['I am so sorry you are going through this. You do not have to face it alone.', 'In Greece, call 1018 now, the suicide intervention line, 24 hours a day. If you are in immediate danger, call 112.', 'If you can, tell someone you trust as well.'],
      numbers: 'Please do not write tax or social security numbers, IBANs or other personal details here. I do not need them. What you wrote was not sent anywhere.',
      hello: 'Hello! Ask me about a benefit, for example “what are the criteria for the housing allowance?”',
      thanks: 'You are welcome! Write again if you need anything else.',
      who: 'I am an automatic assistant. I answer only from the information in this guide and work on your device. I am not a person or a public service, and I can make mistakes.',
      privacy: 'The search is anonymous. Your answers and what you write here stay on your device, and we do not keep them.',
      install: 'You can install the guide free on Windows, Android and iPhone. The steps are on the home page.',
      phone: 'For OPEKA benefits, call 1555. Community Centres in your municipality also help.',
      contact: 'For mistakes or suggestions, send an email. Do not send personal data.',
      notify: 'On the “Notifications” page you choose the benefits you care about and see when they close or open. From there you can also add a reminder to your phone.',
      check: 'Answer a few questions and you will see which benefits fit you. Leave blank anything you would rather not say.',
      open: 'Open today:', soon: 'Expected later:', due: 'Deadlines coming up:', nodue: 'There is no deadline coming up right now.',
      which: 'Which benefit do you mean?', no: 'I did not understand, or it is not in the guide. Try the name of a benefit. For something more specific, ask the agency, a Community Centre or your accountant.',
      amount: 'Amount', crit: 'Criteria', docs: 'Documents', apply: 'How to apply', when: 'When', note: 'Note',
      confirm: 'Confirm on the official page before you apply.',
      goSearch: 'Find what you are entitled to', goAll: 'All benefits', goPage: 'See it in the list', goAlerts: 'Notifications', goLegal: 'Privacy', goAbout: 'Contact', goInstall: 'See the steps',
      q: { crit: 'What are the criteria?', amount: 'How much is it?', apply: 'How do I apply?', when: 'When does it close?', docs: 'Which documents do I need?' },
      start: ['Which benefits are open now?', 'Which deadlines are coming up?', 'What am I entitled to?', 'How do I get notifications?'],
    },
  };

  function find(toks) {
    const W = root.DATA.words, best = [];
    Object.keys(W).forEach(id => {
      const score = W[id].filter(s => hit(toks, s)).reduce((n, s) => Math.max(n, s.length), 0);
      if (score) best.push([score, id]);
    });
    best.sort((a, b) => b[0] - a[0]);
    return best.filter(b => b[0] === best[0][0]).map(b => b[1]);
  }

  function reply(text, lang, ctx) {
    const t = TX[lang], D = root.DATA, toks = tokens(text), X = o => o[lang], has = k => any(toks, I[k]);
    const name = id => X(D.benefits.find(b => b.id === id).name);
    const search = { t: t.goSearch, h: 'search' }, all = { t: t.goAll, h: 'benefits' };
    if (has('danger')) return { p: t.danger, calls: ['1018', '112'] };
    if (/\d[\d ]{7,}\d|GR\d\d|\S+@\S+\.\S/i.test(text)) return { warn: true, p: [t.numbers] };
    const list = g => ctx.current().filter(x => x.st.g === g).map(x => X(x.b.name) + ': ' + x.st[lang]);
    let ids = find(toks);
    const want = ['amount', 'docs', 'crit', 'when', 'apply'].find(has);
    if (!ids.length) {
      if (has('who')) return { p: [t.who], ask: t.start };
      if (has('install')) return { p: [t.install], go: [{ t: t.goInstall, h: 'home', focus: 'install' }] };
      if (has('notify')) return { p: [t.notify], go: [{ t: t.goAlerts, h: 'alerts' }] };
      if (has('privacy')) return { p: [t.privacy], go: [{ t: t.goLegal, h: 'legal' }] };
      if (has('contact')) return { p: [t.contact], go: [{ t: t.goAbout, h: 'about' }] };
      if (has('check')) return has('open') ? { p: [t.open], ul: list('open'), go: [all] } : { p: [t.check], go: [search, all] };
      if (has('soon')) return { p: [t.soon], ul: list('soon'), go: [all] };
      if (has('open')) return { p: [t.open], ul: list('open'), go: [all] };
      if (want && ctx.last) ids = [ctx.last];
      else if (want === 'when') {
        const due = ctx.current().filter(x => x.st.g === 'open' && x.st.to).sort((a, b) => (a.st.to < b.st.to ? -1 : 1));
        return due.length ? { p: [t.due], ul: due.map(x => X(x.b.name) + ': ' + x.st[lang]), go: [{ t: t.goAlerts, h: 'alerts' }] } : { p: [t.nodue], go: [all] };
      }
      else if (want === 'crit') return { p: [t.check], go: [search, all] };
      else if (want) return { p: [t.which], ask: ['a21', 'housing', 'heating', 'unemployment'].map(name) };
      else if (has('phone')) return { p: [t.phone], go: [all] };
      else if (has('tired')) return { p: t.danger, calls: ['1018', '112'] };
      else if (has('thanks')) return { p: [t.thanks] };
      else if (has('hello') || (toks.length === 1 && ['gia', 'i'].includes(toks[0]))) return { p: [t.hello], ask: t.start };
      else return { p: [t.no], go: [search, all] };
    }
    if (ids.length > 1) return { p: [t.which], ask: ids.slice(0, 4).map(name) };
    const id = ids[0], b = D.benefits.find(x => x.id === id), cur = ctx.current().find(x => x.b.id === id);
    const out = { last: id, h: X(b.name), p: [], go: [{ t: t.goPage, h: 'benefits', focus: id }] };
    const site = (D.go && D.go[id] || [])[0];
    if (want === 'amount') out.p.push(X(b.amount));
    else if (want === 'crit') { out.ul = b.crit[lang]; out.go.unshift(search); }
    else if (want === 'docs') out.p.push(X(b.docs));
    else if (want === 'apply') { out.ul = b.apply[lang]; if (cur) out.p.push(cur.st[lang] + '.'); }
    else if (want === 'when') { if (cur) out.p.push(cur.st[lang] + '.'); out.p.push(X(b.timing)); }
    else { out.p.push(X(b.sum)); if (cur) out.p.push(cur.st[lang] + '.'); }
    if (b.note && want) out.p.push(t.note + ': ' + X(b.note));
    if (want === 'apply' || !want) { if (site) out.go.unshift({ t: X(site.t), u: site.u }); }
    if (want) out.p.push(t.confirm);
    out.ask = Object.keys(t.q).filter(k => k !== want).slice(0, 4).map(k => t.q[k]);
    return out;
  }
  const api = { reply, intents: text => Object.keys(I).map(k => [k, I[k].filter(x => hit(tokens(text), x))]).filter(x => x[1].length), canon, start: lang => TX[lang].start, hello: lang => TX[lang].hello };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Assistant = api;
})(typeof window !== 'undefined' ? window : globalThis);
