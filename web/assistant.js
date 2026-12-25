/* Assistant: works on the visitor's device with the guide's own data and rules. It sends nothing anywhere.
 * 1. Answers questions about a benefit: criteria, amount, deadline, documents, how to apply (reply).
 * 2. Understands a described situation, e.g. "έχω 2 παιδιά, νοικιάζω με 400 €, παίρνω 900 τον μήνα" (facts).
 * 3. Runs the real eligibility rules (engine.js) and asks only the questions that still matter (create).
 * Messages: { h, p: [..], ul: [..], lists: [{t, ul}], go: [{t, h, focus, u}], ask: [texts], chips: [{k, v, t}], acts: [{act, t}], calls, warn } */
(function (root) {
  'use strict';
  const GREEK = { α: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'ks', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'i', φ: 'f', χ: '', ψ: 'ps', ω: 'o' };
  // Greek, Greeklish and English are brought to one rough spelling, so "θέρμανση" and "thermansh" meet.
  function canon(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/ευ/g, 'ev').replace(/αυ/g, 'av').replace(/αι/g, 'e').replace(/ει|οι|υι/g, 'i').replace(/ου/g, 'u').replace(/μπ/g, 'v').replace(/ντ/g, 'd').replace(/γγ|γκ/g, 'g')
      .replace(/[α-ως]/g, c => GREEK[c] === undefined ? c : GREEK[c])
      .replace(/([a-z])8/g, '$1th').replace(/8([a-z])/g, 'th$1').replace(/w/g, 'o').replace(/th/g, '\u0001').replace(/ch/g, 'x').replace(/(^|[^a-z\u0001])h/g, '$1')
      .replace(/([ea])(?:[uf]|y(?=[bcdfgjklmnpqrstvxz\u0001]))/g, '$1v').replace(/ou|oy/g, 'u').replace(/ai/g, 'e').replace(/ei|oi/g, 'i').replace(/nt/g, 'd').replace(/mp|b/g, 'v').replace(/gk|gg/g, 'g')
      .replace(/c/g, 'k').replace(/h/g, 'i').replace(/x/g, '').replace(/y/g, 'i').replace(/\u0001/g, 'th').replace(/([a-z])\1+/g, (m, ch) => (m.length > 2 ? m : ch));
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
  const plain = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const DANGER = /αυτοκτον|aftokton|autokton|suicid|kill myself|end my life|να πεθανω|na pethano|δεν θελω (αλλο |πια )?να ζω|den thelo (allo |pia )?na zo/;
  // Tax or social security numbers, IBANs, email addresses, phone numbers.
  const PRIVATE = /(^|\D)\d{9,}(\D|$)|(^|\D)\d{3} \d{3} \d{3}(\D|$)|GR\s?\d\d|\S+@\S+\.\S/i;

  const I = {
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
    fill: ['συμπληρ', 'υπευθυνη. δηλωση', 'εξουσιοδοτ', 'εντυπο', 'pdf', 'χωρις. λογιστη', 'απο. εδω', 'fill', 'form', 'declaration'],
    privacy: ['ασφαλ', 'δεδομεν', 'ανωνυμ', 'απορρητ', 'privacy', 'data', 'safe', 'anonym'],
    contact: ['επικοινων', 'email', 'μαιλ', 'contact', 'λαθος', 'mistake', 'προταση'],
    who: ['ποιος εισαι', 'τι εισαι', 'ρομποτ', 'τεχνητ', 'who are you', 'robot', 'ai.'],
    check: ['βρες τι δικαιουμαι', 'τι δικαιουμαι', 'ποια δικαιουμαι', 'τι μπορω να παρω', 'τι επιδοματα', 'ποια επιδοματα', 'what can i get', 'am i entitled', 'which benefits', 'εισοδημα', 'ανεχει'],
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
      fill: 'Ναι, τα έγγραφα τα συμπληρώνετε εδώ: βλέπετε τι θα χρειαστείτε, γράφετε τα στοιχεία σας και βγαίνει έτοιμο PDF. Μένουν μόνο στη συσκευή σας. Η υποβολή γίνεται στη σελίδα ή στο γραφείο του φορέα. Διαλέξτε ένα επίδομα και πατήστε «Ξεκινήστε την αίτηση».', goFill: 'Συμπλήρωση εγγράφων',
      privacy: 'Η αναζήτηση είναι ανώνυμη. Οι απαντήσεις σας και όσα γράφετε εδώ μένουν στη συσκευή σας και δεν τα κρατάμε.',
      install: 'Ο οδηγός εγκαθίσταται δωρεάν σε Windows, Android και iPhone. Διαλέγετε τη συσκευή σας και βλέπετε τα βήματα.',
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
      fill: 'Yes, you fill in the papers here: see what you need, write your details and get a finished PDF. They stay only on your device. You submit on the agency’s page or at its office. Choose a benefit and press “Start the application”.', goFill: 'Fill in the papers',
      privacy: 'The search is anonymous. Your answers and what you write here stay on your device, and we do not keep them.',
      install: 'You can install the guide free on Windows, Android and iPhone. Choose your device and follow the steps.',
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
    if (DANGER.test(plain(text))) return { p: t.danger, calls: ['1018', '112'] };
    if (PRIVATE.test(text)) return { warn: true, p: [t.numbers] };
    const list = g => ctx.current().filter(x => x.st.g === g).map(x => X(x.b.name) + ': ' + x.st[lang]);
    let ids = find(toks);
    const want = ['amount', 'docs', 'crit', 'when', 'apply'].find(has);
    if (!ids.length) {
      if (has('who')) return { p: [t.who], ask: t.start };
      if (has('install')) return { p: [t.install], go: [{ t: t.goInstall, h: 'install' }] };
      if (has('notify')) return { p: [t.notify], go: [{ t: t.goAlerts, h: 'alerts' }] };
      if (has('fill')) return { p: [t.fill], go: [all] };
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
    else if (want === 'docs') {
      const plan = root.Apply && root.Apply.PLAN[id];
      if (plan) out.ul = plan.need.filter(x => x.by !== 'auto').map(x => X(x.l) + (x.if ? ' (' + X(x.if).charAt(0).toLowerCase() + X(x.if).slice(1) + ')' : '')); else out.p.push(X(b.docs));
      out.go.unshift({ t: t.goFill, h: 'apply-' + id });
    }
    else if (want === 'apply') { out.ul = b.apply[lang]; if (cur) out.p.push(cur.st[lang] + '.'); }
    else if (want === 'when') { if (cur) out.p.push(cur.st[lang] + '.'); out.p.push(X(b.timing)); }
    else { out.p.push(X(b.sum)); if (cur) out.p.push(cur.st[lang] + '.'); }
    if (b.note && want) out.p.push(t.note + ': ' + X(b.note));
    if (want === 'apply' || !want) { if (site) out.go.unshift({ t: X(site.t), u: site.u }); }
    if (want) out.p.push(t.confirm);
    out.ask = Object.keys(t.q).filter(k => k !== want).slice(0, 4).map(k => t.q[k]);
    return out;
  }
  // ---------- Understanding a described situation ----------
  const NUM = {};
  [['ένα', 1], ['μία', 1], ['έναν', 1], ['δύο', 2], ['duo', 2], ['τρία', 3], ['τρεις', 3], ['τέσσερα', 4], ['τέσσερις', 4], ['πέντε', 5], ['έξι', 6], ['επτά', 7], ['εφτά', 7], ['οκτώ', 8], ['εννιά', 9], ['δέκα', 10],
    ['one', 1], ['two', 2], ['three', 3], ['four', 4], ['five', 5], ['six', 6]].forEach(([w, n]) => { NUM[canon(w)] = n; });
  // "12.000 €", "12 χιλιάδες", "2παιδιά" become plain numbers with spaces around them.
  function prep(text) {
    return plain(text)
      .replace(/(\d+)[.,](\d)\s*(χιλιαδες|χιλιαδ|χιλ|xiliades|xil|hiliades|thousand)[α-ωa-z.]*/g, (m, a, b) => String(a * 1000 + b * 100))
      .replace(/(\d+)\s*(χιλιαδες|χιλιαδ|χιλ|xiliades|xil|hiliades|thousand)[α-ωa-z.]*/g, (m, a) => String(a * 1000))
      .replace(/(\d+)\s?k(?![α-ωa-z])/g, (m, a) => String(a * 1000))
      .replace(/(\d)[.,](?=\d{3}(?!\d))/g, '$1').replace(/(\d+)[.,]\d{1,2}(?!\d)/g, '$1')
      .replace(/€/g, ' ευρω ').replace(/%/g, ' τοισεκατο ')
      .replace(/(\d)([α-ω])/g, '$1 $2').replace(/(\d{2,}|[0-79])([a-z])/g, '$1 $2').replace(/([α-ω])(\d)/g, '$1 $2');
  }
  function view(text) {
    const T = tokens(text), n = T.map(t => (/^\d+$/.test(t) ? +t : NUM[t] === undefined ? null : NUM[t]));
    const is = (i, stems) => i >= 0 && i < T.length && stems.some(s => (s.endsWith('.') ? T[i] === canon(s.slice(0, -1)) : T[i].startsWith(canon(s))));
    const all = (...stems) => T.map((t, i) => (is(i, stems) ? i : -1)).filter(i => i >= 0);
    const prev = (i, k, ...stems) => { for (let j = i - 1; j >= Math.max(0, i - k); j--) if (is(j, stems)) return true; return false; };
    const next = (i, k, ...stems) => { for (let j = i + 1; j <= Math.min(T.length - 1, i + k); j++) if (is(j, stems)) return true; return false; };
    return { T, n, is, all, has: (...stems) => all(...stems).length > 0, prev, next, no: i => prev(i, 3, 'δεν.', 'δε.', 'χωρις.', 'κανενα.', 'ουτε.', 'not.', 'no.', 'without.', 'dont.') };
  }
  const YEARS = ['χρονων.', 'χρονω.', 'ετων.', 'χρονος.', 'years.', 'yo.'], MONEY = {
    rent: ['ενοικι', 'νοικι.', 'νοικιαζ', 'rent'],
    income: ['εισοδημα.', 'εισοδηματα.', 'βγαζ', 'παιρν', 'μισθο', 'αμοιβ', 'κερδιζ', 'συνταξ', 'εσοδα.', 'αντρας.', 'συζυγ', 'γυναικα.', 'income', 'earn', 'salar', 'wage', 'make.', 'husband', 'wife.', 'pension', 'επιδοτ'],
    deposits: ['καταθεσ', 'τραπεζ', 'αποταμι', 'savings', 'bank.', 'στην ακρη'],
    property: ['ακινητ', 'ενφια', 'αξιας.', 'propert'],
  };
  function facts(text) {
    const all = prep(text), v = view(all), a = {}, note = {};
    const { T, n, is, has, prev, next, no } = v;
    const set = (k, x) => { if (a[k] === undefined) a[k] = String(x); };

    // children
    v.all('παιδι.', 'παιδια.', 'παιδακι', 'τεκνα.', 'τεκνο.', 'ανηλικ', 'child', 'kid').filter(i => !prev(i, 2, 'επιδομα', 'voucher', 'βοηθημα')).forEach(i => {
      const late = prev(i, 4, 'δευτερο.', 'second') ? 1 : prev(i, 4, 'τριτο.', 'third') ? 2 : prev(i, 4, 'τεταρτο.') ? 3 : 0;
      if (prev(i, 4, 'περιμεν', 'expecting')) { set('baby', 'pregnant'); if (late) set('minors', late); return; }
      if (no(i)) { set('minors', 0); return; }
      let c = null;
      for (const j of [i - 1, i - 2]) if (c === null && j >= 0 && n[j] !== null && n[j] <= 12) c = n[j];
      if (c === null && n[i + 1] !== null && n[i + 1] <= 12 && !is(i + 2, YEARS)) c = n[i + 1];
      if (c === null && (is(i, ['παιδι.', 'παιδακι.', 'τεκνο.', 'child.', 'kid.'])) && (prev(i, 2, 'το.', 'εχω', 'a.', 'have') || next(i, 1, 'μου.'))) c = 1;
      let age = null;
      for (let j = i + 1; j <= i + 6; j++) if (n[j] !== null && n[j] !== undefined && (is(j + 1, YEARS) || n[j] >= 18) && n[j] < 40 && T[j].match(/^\d+$/)) { age = n[j]; break; }
      const studies = has('σπουδαζ', 'φοιτ', 'stude', 'universit', 'πανεπιστημ');
      if (c === null && age === null) return;
      if (c === null) c = 1;
      if (age !== null && age >= 18 && age <= 24 && studies) { set('students', 1); set('minors', Math.max(0, c - 1)); } else if (age !== null && age >= 18 && c === 1) set('minors', 0); else set('minors', c);
    });
    if (has('τριτεκν')) set('minors', 3); if (has('πολυτεκν')) set('minors', 4); if (has('διτεκν')) set('minors', 2);

    // pregnancy or a recent birth
    v.all('εγκυος.', 'εγκυμον', 'pregna').forEach(i => { if (!no(i)) set('baby', 'pregnant'); });
    if (v.all('μωρο.', 'διδυμα.', 'baby').some(i => prev(i, 3, 'περιμεν', 'expecting'))) set('baby', 'pregnant');
    v.all('γεννησα.', 'γεννησαμε.', 'γεννησε.', 'γεννηθηκε.', 'νεογεννητ', 'μωρο.', 'born', 'newborn', 'baby.').filter(i => !prev(i, 2, 'επιδομα')).forEach(i => {
      let months = null;
      for (let j = Math.max(0, i - 6); j <= Math.min(T.length - 1, i + 7); j++) if (n[j] !== null) {
        if (is(j + 1, ['μηνες.', 'μηνα.', 'μηνων.', 'month'])) months = n[j]; else if (is(j + 1, ['βδομαδ', 'εβδομαδ', 'week'])) months = n[j] / 4.3; else if (is(j + 1, ['μερες.', 'ημερες.', 'ημερων.', 'days.'])) months = n[j] / 30;
      }
      if (months === null && (has('μολις.', 'χθες.', 'χτες.', 'προσφατα.', 'just.', 'yesterday.', 'recently.') || is(i, ['νεογεννητ', 'newborn']))) months = 1;
      if (months !== null) { set('baby', months <= 3 ? 'b0_3' : months <= 8 ? 'b3_8' : 'none'); set('minors', 1); }
    });

    // home
    const rents = v.all('νοικιαζ', 'ενοικι', 'νοικι.', 'rent').filter(i => !prev(i, 2, 'επιδομα', 'επιστροφη.', 'refund', 'allowance') && !next(i, 1, 'refund', 'allowance') && !no(i));
    if (rents.length) set('housing', 'rent');
    const home = v.all('σπιτι.', 'κατοικια.', 'διαμερισμα.', 'house.', 'home.', 'flat.', 'apartment');
    if (has('ιδιοκτητ', 'ιδιοκατοικ') || home.some(i => prev(i, 3, 'δικο.', 'δικη.', 'own') || next(i, 2, 'δικο.', 'δικη.') || (prev(i, 1, 'εχω.', 'εχουμε.') && !no(i)))) set('housing', 'own');
    if (has('φιλοξεν') || (has('μενω.', 'μενουμε.', 'ζω.', 'live') && has('γονεις.', 'πεθερ', 'parents.'))) set('housing', 'free');
    v.all('μισθωτηρι', 'lease').forEach(i => set('lease', no(i) ? 'no' : 'yes'));

    // money, one clause at a time so that each number keeps its own word
    const inc = [];
    all.split(/[,;.!?\n]| και | κι | kai | ki | and /).forEach(c => {
      const w = view(c);
      w.T.forEach((t, i) => {
        const x = w.n[i]; if (x === null || !/^\d+$/.test(t) || (x < 50 && x !== 0)) return;
        if (w.next(i, 1, 'χρον', 'ετων.', 'ημερ', 'μερες.', 'ενσημ', 'μηνες.', 'μηνων.', 'τοισεκατο', 'τετραγων', 'years', 'days') || w.prev(i, 1, 'α.')) return;
        let role = null;
        for (let d = 1; d <= 6 && !role; d++) for (const j of [i - d, i + d]) { if (!role) role = Object.keys(MONEY).find(k => w.is(j, MONEY[k])) || null; }
        if (!role && x >= 200 && w.has('χρονο.', 'μηνα.', 'ετησι', 'μηνιαι', 'year', 'month')) role = 'income';
        if (!role && x >= 200 && inc.length && w.has('ευρω.', 'μηνα.', 'εκεινος.', 'εκεινη.', 'αυτος.')) role = 'income';
        if (role === 'income') {
          const m = w.has('μηνα.', 'μηνιαι', 'month', 'μηνιατικ') ? true : w.has('χρονο.', 'ετησι', 'ετος.', 'χρονια.', 'year', 'annual') ? false : null;
          inc.push({ x, m, k: w.has('συνταξ', 'pension') ? 12 : w.has('επιχειρησ', 'μπλοκακ') ? 12 : 14 });
        } else if (role === 'rent') { if (x <= 3000) { set('rent', x); set('housing', 'rent'); } } else if (role) set(role, x);
      });
    });
    if (inc.length) {
      const anyM = inc.find(y => y.m !== null), slow = has('ελευθερος. επαγγελματιας', 'συνταξιουχ', 'ανεργ', 'αυτοαπασχολ', 'μπλοκακ', 'retired', 'freelanc', 'unemploy');
      let sum = 0; const how = [];
      inc.forEach(y => { const m = y.m !== null ? y.m : anyM && y.x < 4000 ? anyM.m : y.x < 4000, k = slow ? 12 : y.k; sum += m ? y.x * k : y.x; if (m) how.push([y.x, k]); });
      set('income', sum); if (how.length) note.income = how;
    }
    v.all('εισοδημα.', 'εισοδηματα.', 'income.').forEach(i => { if (no(i) || prev(i, 1, 'μηδεν')) set('income', 0); });
    v.all('ακινητ', 'propert').forEach(i => { if (no(i)) set('property', 0); }); v.all('καταθεσ', 'savings').forEach(i => { if (no(i)) set('deposits', 0); });

    // age and years in Greece
    T.forEach((t, i) => {
      if (!/^\d+$/.test(t)) return; const x = n[i];
      const greece = has('ελλαδα', 'greece') && (next(i, 1, 'χρονια.', 'ετη.', 'years') || prev(i, 1, 'εδω')) && (prev(i, 6, 'μενω', 'ζω', 'ζουμε', 'live', 'living', 'ειμαι', 'been') || next(i, 4, 'ελλαδα', 'greece'));
      if (greece && x <= 90) { set('res', x); return; }
      if (x < 16 || x > 110) return;
      const child = prev(i, 6, 'παιδι', 'κορη', 'γιος.', 'γιο.', 'μωρο', 'child', 'son.', 'daughter') && !prev(i, 2, 'ειμαι.');
      if (!child && ((is(i + 1, YEARS) && !next(i, 1, 'years') ) || (next(i, 2, 'old.')) || (prev(i, 1, 'ειμαι.', 'im.', 'am.', 'ime.') && !next(i, 1, 'ευρω', 'χρονια.', 'μηνες.', 'ημερ', 'μερες.')))) set('age', x);
    });

    // work
    const lostJob = has('απολυ', 'απελυσ', 'fired.', 'laid.') || (has('εχασα.', 'εχασε.', 'χασαμε.', 'lost.') && has('δουλεια', 'εργασια', 'job'));
    const unemp = v.all('ανεργ', 'unemploy', 'jobless').some(i => !prev(i, 3, 'επιδομα', 'ταμειο.', 'καρτα.', 'βοηθημα'));
    let gone = null; T.forEach((t, i) => { if (n[i] !== null) { if (is(i + 1, ['μηνες.', 'μηνα.', 'month'])) gone = n[i] * 30; else if (is(i + 1, ['βδομαδ', 'εβδομαδ', 'week'])) gone = n[i] * 7; else if (is(i + 1, ['μερες.', 'ημερες.', 'days.'])) gone = n[i]; else if (is(i + 1, ['χρονο.', 'χρονια.', 'years', 'year.']) && (unemp || lostJob) && prev(i, 4, 'ανεργ', 'εδω.', 'πριν.', 'unemploy', 'εχασα.', 'απολυ', 'for.')) gone = n[i] * 365; } });
    if (has('παραιτ', 'resign', 'quit.')) { set('resigned', 'yes'); if (gone !== null) set('emp', gone <= 60 ? 'lost' : 'unemp_long'); else note.unemp = true; }
    else if (lostJob) { set('emp', gone === null || gone <= 60 ? 'lost' : 'unemp_long'); if (has('απολυ', 'απελυσ', 'fired.', 'laid.')) set('resigned', 'no'); }
    else if (unemp) { if (has('μακροχρονι', 'long.')) set('emp', 'unemp_long'); else if (gone !== null) set('emp', gone <= 60 ? 'lost' : 'unemp_long'); else note.unemp = true; }
    else if (v.all('συνταξιουχ', 'retired', 'pensioner').some(i => !prev(i, 2, 'επιδομα', 'ενισχυση')) || (has('συνταξη.') && has('παιρνω.') && !no(v.all('παιρνω.')[0]))) set('emp', 'retired');
    else if (has('ελευθερος. επαγγελματιας') || (has('ελευθερος.', 'ελευθερη.') && has('επαγγελματι')) || has('αυτοαπασχολ', 'μπλοκακ', 'freelanc', 'self.') || (has('επιχειρηση.', 'μαγαζι.') && has('δικη.', 'δικο.', 'εχω.'))) set('emp', 'self');
    else if (v.all('υπαλληλ', 'μισθωτος.', 'μισθωτη.', 'εργαζομαι.', 'δουλευω.', 'εργαζομαστε.', 'δουλευουμε.', 'employee', 'work.').some(i => !no(i))) set('emp', 'employee');
    else if (v.all('φοιτητης.', 'φοιτητρια.', 'student.').some(i => prev(i, 2, 'ειμαι.', 'am.', 'im.'))) set('emp', 'student');

    v.all('συνταξη.', 'pension.').forEach(i => { if (no(i) && !next(i, 1, 'χηρει')) set('pension', 'none'); });

    // couple or alone
    if (has('μονογον', 'χωρισμεν', 'διαζευγμεν', 'διαζυγι', 'χηρος.', 'χηρα.', 'αγαμ', 'ανυπαντρ', 'ανυπανδρ', 'single', 'divorc', 'widow')) set('marital', 'single');
    else if (/πεθανε|pethane|died/.test(all) && has('αντρας.', 'αντρα.', 'γυναικα.', 'συζυγος.', 'husband', 'wife')) set('marital', 'single');
    else if (v.all('παντρεμεν', 'εγγαμ', 'married').some(i => !no(i)) || has('συζυγος.', 'συζυγο.', 'σύζυγό.', 'husband', 'wife') || (has('αντρας.', 'αντρα.', 'γυναικα.') && has('μου.'))) set('marital', 'married');
    if (has('μονος.', 'μονη.', 'alone') && has('μενω.', 'ζω.', 'live')) { set('marital', 'single'); set('adults', 1); }

    // health, heating, studies, citizenship
    v.all('αναπηρ', 'κεπα.', 'disab').filter(i => !prev(i, 2, 'επιδομα', 'επιδοματα')).forEach(i => {
      if (no(i)) { set('dis', 'none'); return; }
      const j = T.findIndex((t, q) => n[q] !== null && n[q] >= 10 && n[q] <= 100 && /^\d+$/.test(t) && (is(q + 1, ['τοισεκατο']) || Math.abs(q - i) <= 3) && !is(q + 1, YEARS));
      if (j >= 0) set('dis', n[j] >= 67 ? 'kepa67' : 'kepa_lt67'); else note.dis = true;
    });
    if (has('ζεστ', 'ζεσταιν', 'θερμαιν', 'καιω.', 'καιμε.', 'καλοριφερ', 'heat')) {
      const h = [['wood', ['καυσοξυλα.', 'ξυλα.', 'wood']], ['pellet', ['πελετ', 'pellet']], ['lpg', ['υγραερι', 'lpg']], ['gas', ['αεριο.', 'gas']], ['oil', ['πετρελαι', 'oil']], ['electric', ['ρευμα.', 'κλιματιστικ', 'σομπα.', 'electric']]].find(x => has(...x[1]));
      if (h) set('heating', h[0]);
    }
    if (has('σπουδαζ', 'φοιτ', 'stud') && ((has('αλλη.') && has('πολη.')) || has('another', 'different')) ) set('stu', 'yes');
    if (has('τριτης.') && has('χωρας.')) set('cit', 'third'); else if (has('αδεια.') && has('διαμονης.')) set('cit', 'third'); else if (has('προσφυγ', 'refugee')) set('cit', 'prot'); else if (has('ειμαι.') && has('ελληνας.', 'ελληνιδα.')) set('cit', 'gr');
    return { a, note };
  }

  // ---------- The conversation ----------
  // Short, spoken versions of the questions. opts: [value, el, en]; type: a typed answer is expected.
  const YN = [['yes', 'Ναι', 'Yes'], ['no', 'Όχι', 'No']], YNU = YN.concat([['unsure', 'Δεν ξέρω', 'Not sure']]);
  const ASK = {
    minors: { el: 'Πόσα παιδιά κάτω των 18 έχετε;', en: 'How many children under 18 do you have?', opts: [['0', 'Κανένα', 'None'], ['1', '1', '1'], ['2', '2', '2'], ['3', '3', '3'], ['4', '4', '4']], num: true },
    marital: { el: 'Είστε παντρεμένοι ή σε σύμφωνο συμβίωσης;', en: 'Are you married or in a civil partnership?', opts: [['married', 'Ναι', 'Yes'], ['single', 'Όχι', 'No']] },
    adults: { el: 'Πόσοι ενήλικες μένετε στο σπίτι, μαζί με εσάς;', en: 'How many adults live in your home, including you?', opts: [['1', '1', '1'], ['2', '2', '2'], ['3', '3', '3'], ['4', '4', '4']], num: true },
    age: { el: 'Πόσων ετών είστε;', en: 'How old are you?', num: true },
    students: { el: 'Πόσα παιδιά 18 έως 24 ετών που σπουδάζουν εξαρτώνται από εσάς;', en: 'How many children aged 18 to 24 in education depend on you?', opts: [['0', 'Κανένα', 'None'], ['1', '1', '1'], ['2', '2', '2']], num: true },
    housing: { el: 'Πού μένετε;', en: 'Where do you live?', opts: [['rent', 'Νοικιάζω', 'I rent'], ['own', 'Σε δικό μου σπίτι', 'In my own home'], ['free', 'Φιλοξενούμαι', 'I stay free with others']] },
    rent: { el: 'Πόσο ενοίκιο πληρώνετε τον μήνα;', en: 'How much rent do you pay a month?', num: true },
    income: { el: 'Ποιο είναι το εισόδημα όλου του σπιτιού; Γράψτε το για τον χρόνο ή για τον μήνα, π.χ. «900 τον μήνα».', en: 'What is your whole household’s income? Write it per year or per month, for example “900 a month”.', opts: [['0', 'Δεν έχουμε εισόδημα', 'We have no income']], num: true, money: true },
    emp: { el: 'Ποια είναι η δουλειά σας τώρα;', en: 'What is your work situation now?', opts: [['employee', 'Μισθωτός/ή', 'Employee'], ['self', 'Ελεύθερος επαγγελματίας', 'Self-employed'], ['lost', 'Έχασα τη δουλειά μου πριν από έως 60 ημέρες', 'Lost my job within the last 60 days'], ['unemp_long', 'Άνεργος/η πάνω από 60 ημέρες', 'Unemployed for more than 60 days'], ['retired', 'Συνταξιούχος', 'Retired'], ['student', 'Φοιτητής/τρια', 'Student'], ['other', 'Άλλο', 'Other']] },
    tax: { el: 'Έχουν κάνει φορολογική δήλωση για το 2025 όλοι οι ενήλικες του σπιτιού;', en: 'Have all adults at home filed a tax return for 2025?', opts: YNU },
    lease: { el: 'Έχει δηλωθεί το μισθωτήριο ηλεκτρονικά στην ΑΑΔΕ;', en: 'Has the lease been declared online to AADE?', opts: YNU },
    elec: { el: 'Είναι ο λογαριασμός ρεύματος στο όνομα κάποιου από το σπίτι;', en: 'Is the electricity bill in the name of someone at home?', opts: YNU },
    res: { el: 'Πόσα χρόνια ζείτε μόνιμα στην Ελλάδα;', en: 'How many years have you lived permanently in Greece?', opts: [['all', 'Όλη μου τη ζωή', 'All my life'], ['16', 'Πάνω από 15', 'More than 15'], ['12', '12 έως 15', '12 to 15'], ['5', '5 έως 12', '5 to 12'], ['4', 'Λιγότερο από 5', 'Less than 5']], num: true },
    property: { el: 'Πόσο αξίζουν όλα τα ακίνητά σας, όπως στο ΕΝΦΙΑ;', en: 'What is all your property worth, as on your ENFIA notice?', opts: [['0', 'Δεν έχουμε ακίνητα', 'We own no property']], num: true, money: true },
    deposits: { el: 'Πόσα χρήματα έχετε περίπου σε τράπεζες, μετοχές ή ομόλογα;', en: 'About how much do you have in banks, shares or bonds?', opts: [['0', 'Τίποτα', 'Nothing']], num: true, money: true },
    heating: { el: 'Με τι ζεσταίνεστε κυρίως;', en: 'What do you mainly heat with?', opts: [['oil', 'Πετρέλαιο', 'Heating oil'], ['gas', 'Φυσικό αέριο', 'Natural gas'], ['electric', 'Ρεύμα', 'Electricity'], ['wood', 'Καυσόξυλα', 'Firewood'], ['pellet', 'Πέλετ', 'Pellets'], ['lpg', 'Υγραέριο', 'LPG'], ['district', 'Τηλεθέρμανση', 'District heating'], ['none', 'Με τίποτα', 'Nothing']] },
    baby: { el: 'Περιμένετε παιδί ή γεννήθηκε πρόσφατα;', en: 'Are you expecting a baby, or was one born recently?', opts: [['none', 'Όχι', 'No'], ['pregnant', 'Περιμένουμε παιδί', 'We are expecting'], ['b0_3', 'Γεννήθηκε πριν από έως 3 μήνες', 'Born within 3 months'], ['b3_8', 'Γεννήθηκε πριν από 3 έως 8 μήνες', 'Born 3 to 8 months ago']] },
    mom: { el: 'Τι δουλειά κάνει η μητέρα;', en: 'What work does the mother do?', opts: [['employee', 'Μισθωτή', 'Employee'], ['self', 'Αυτοαπασχολούμενη', 'Self-employed'], ['other', 'Δεν εργάζεται', 'Not working']] },
    ins2y: { el: 'Πόσα ένσημα έχει η μητέρα τα τελευταία 2 χρόνια;', en: 'How many insurance days does the mother have over the last 2 years?', num: true },
    dis: { el: 'Έχει κάποιος στο σπίτι αναπηρία με πιστοποίηση ΚΕΠΑ;', en: 'Does anyone at home have a disability certified by KEPA?', opts: [['none', 'Όχι', 'No'], ['kepa67', 'Ναι, 67% ή πάνω', 'Yes, 67% or more'], ['kepa_lt67', 'Ναι, κάτω από 67%', 'Yes, below 67%'], ['pending', 'Δεν έχει πιστοποιηθεί ακόμη', 'Not certified yet']] },
    stu: { el: 'Σπουδάζει κάποιος από το σπίτι σε άλλη πόλη και νοικιάζει εκεί;', en: 'Does anyone at home study in another city and rent there?', opts: YN },
    resigned: { el: 'Φύγατε από τη δουλειά με δική σας παραίτηση;', en: 'Did you resign from the job yourself?', opts: YN },
    days14: { el: 'Πόσα ένσημα είχατε στους 14 μήνες πριν σταματήσετε, χωρίς τους 2 τελευταίους;', en: 'How many insurance days did you have in the 14 months before you stopped, not counting the last 2?', num: true },
    pension: { el: 'Παίρνετε σύνταξη;', en: 'Do you receive a pension?', opts: [['none', 'Όχι', 'No'], ['small', 'Ναι, κάτω από 419 € τον μήνα', 'Yes, below €419 a month'], ['large', 'Ναι, πάνω από 419 € τον μήνα', 'Yes, above €419 a month']] },
    income6: { el: 'Πόσο ήταν το εισόδημα όλου του σπιτιού τους τελευταίους 6 μήνες;', en: 'What was your household’s income over the last 6 months?', num: true, money: true },
  };
  const FIRST = ['minors', 'marital', 'adults', 'age', 'students'];
  const REST = ['housing', 'rent', 'income', 'emp', 'tax', 'lease', 'elec', 'res', 'property', 'deposits', 'heating', 'baby', 'mom', 'ins2y', 'dis', 'resigned', 'days14', 'pension', 'stu', 'income6'];
  const HOUSEHOLD = ['a21', 'birth', 'housing', 'rent', 'heating', 'eee', 'kot']; // their limits depend on who lives at home
  // Rarely true, so not asked in the chat. The visitor is told, and can change them in the questions.
  const ASSUME = { cars: '0', carsHigh: 'no', luxury: 'no', relLandlord: 'no', stuLoc: 'attica', stuShare: 'no' };
  const SKIP = /^(δεν ξερω|δε ξερω|δεν απαντω|δε θελω|δεν θελω|επομεν|παραλειψ|προσπερασ|παμε παρακατω|skip|next|pass|dont know|i dont know|prefer not|den ksero|den xero|den apanto|epomen)/;
  const YES = /^(ναι|nai|ne|yes|yeah|yep|βεβαια|σωστα|ok|οκ)([^α-ωa-z]|$)/, NO = /^(οχι|oxi|ohi|oci|no|nope|καθολου|katholou)([^α-ωa-z]|$)/, ZERO = /(τιποτα|κανενα|καμια|κανεναν|καθολου|μηδεν|δεν εχ|tipota|kanena|katholou|none|nothing|zero)/;

  const NAMED = /επιδ|epid|βοηθημ|boithim|voithim|ενισχυσ|enisx|allowance|benefit|voucher|refund|επιστροφ|epistrof|youth pass|τιμολογ|(^| )(κοτ|kot|εεε|eee|α21|a21)( |$)/;
  const LOSS = /(εχασα|χασαμε|πεθανε|εφυγε απο τη ζωη|exasa|xasame|pethane|died|passed away|lost my (father|mother|dad|mum|mom|husband|wife|brother|sister|grand|son|daughter|child|baby)).*(πατερα|μητερα|μανα|μαμα|μπαμπα|αντρα|γυναικα|συζυγ|παππου|γιαγια|αδερφ|αδελφ|παιδι|γιο|κορη|μωρο|patera|mitera|mana|mpampa|antra|gynaika|syzyg|papou|giagia|adelf|aderf|paidi)|(πατερα|μητερα|μανα|μαμα|μπαμπα|αντρα|αντρας|γυναικα|συζυγ|παππου|γιαγια|αδερφ|αδελφ|father|mother|husband|wife|dad|mum|mom)\S*( μου| mas| μας| mou)? (πεθανε|εφυγε απο τη ζωη|pethane|died|passed away)|lost my (father|mother|dad|mum|mom|husband|wife|brother|sister|grand|son|daughter|child|baby)/;
  const REJECTED = /απορριφ|απορριψ|απερριψ|δεν (την |μου )?ενεκριναν|δεν εγκριθηκε|ενστασ|aporrif|aporrips|den egkrithike|enstas|rejected|refused|denied|turned down|appeal|objection/;
  const DECISION = /(εγκριθηκε|εγκρισ|αποφαση|πορεια|εξελιξη|τι εγινε|που βρισκεται)\S*( \S+){0,4} αιτησ|αιτησ\S*( \S+){0,5} (εγκρι|αποφαση|πορεια)|(egkri|apofasi|poreia)\S*( \S+){0,4} aitis|(status|decision|approved)\S*( \S+){0,4} application|application( \S+){0,4} (approved|status|decision)/;
  const POOR = /δεν εχ\S+ (να φα|φαγητο|τιποτα να φα|λεφτα|χρηματα|που να μειν)|πειναω|πειναμε|αστεγ|δεν τα βγαζ|den exo (na fao|lefta|xrimata|fagito)|den exw (na faw|lefta|xrimata|fagito)|peinao|asteg|homeless|(no|any) money|nothing to eat|hungry|cannot afford food|can't afford food/;

  const CX = {
    el: {
      rejected: 'Δείτε στην απόφαση τον λόγο και μέχρι πότε μπορείτε να κάνετε ένσταση. Αν έλειπε κάποιο χαρτί, διορθώστε το και κάντε νέα αίτηση. Αν διαφωνείτε, ετοιμάζετε εδώ την ένσταση, έτοιμη για υπογραφή.', decision: 'Μόνο η υπηρεσία ξέρει αν εγκρίθηκε η αίτησή σας. Συνδεθείτε στην επίσημη σελίδα για να δείτε την απόφαση. Εδώ σημειώνετε πότε την υποβάλατε και σας θυμίζουμε να το ελέγξετε.', whichOne: 'Για ποιο επίδομα είναι;', objection: 'Ετοιμάστε ένσταση', noteIt: 'Σημειώστε την αίτησή σας', rejAsk: 'Απορρίφθηκε: {b}', decAsk: 'Εγκρίθηκε η αίτηση; {b}',
      poor: 'Για άμεση βοήθεια με φαγητό ή στέγη, καλέστε το 197, τη γραμμή κοινωνικής βοήθειας, όλο το 24ωρο. Ζητήστε και από τον δήμο σας το Κέντρο Κοινότητας. Για σταθερή βοήθεια κάθε μήνα υπάρχει το Ελάχιστο Εγγυημένο Εισόδημα.', canEee: 'Το δικαιούμαι;',
      again2: 'Θέλετε κάτι άλλο; Πείτε μου την κατάστασή σας ή ρωτήστε με για ένα επίδομα.', hello: 'Γεια σας! Πείτε μου την κατάστασή σας με δικά σας λόγια ή ρωτήστε με για ένα επίδομα.',
      begin: 'Θα σας κάνω λίγες σύντομες ερωτήσεις. Πατήστε μια απάντηση ή γράψτε την. Ό,τι δεν θέλετε να πείτε, το προσπερνάτε.',
      resume: 'Έχω ήδη όσα γράψατε στις ερωτήσεις.', got: 'Κατάλαβα: ', calc: 'Υπολόγισα το εισόδημα σε περίπου {n} τον χρόνο. Αν δεν είναι σωστό, γράψτε μου το ποσό.', fix: 'Αν κάτι δεν είναι σωστό, πείτε το ξανά.',
      far: 'Μέχρι τώρα σας ταιριάζουν:', more: 'Θέλετε να συνεχίσω για πιο ακριβές αποτέλεσμα;', cont: 'Ναι, συνέχισε', skip: 'Δεν απαντώ', bad: 'Γράψτε έναν αριθμό από {a} έως {b}, ή πατήστε «Δεν απαντώ».', pick: 'Διαλέξτε μια απάντηση ή πατήστε «Δεν απαντώ».',
      done: 'Έτοιμο', likely: 'Πιθανώς δικαιούστε', check: 'Χρειάζονται έλεγχο', later: 'Θα σας ταίριαζαν, αλλά τώρα είναι κλειστά', also: 'Δείτε επίσης', nothing: 'Με όσα μου είπατε, δεν βρήκα επίδομα που να σας ταιριάζει σίγουρα. Δείτε όλα τα αποτελέσματα για το γιατί.',
      assume: 'Υπέθεσα ότι δεν έχετε πάνω από δύο αυτοκίνητα, δεν πληρώνετε φόρο πολυτελούς διαβίωσης και ο ιδιοκτήτης δεν είναι στενός συγγενής. Αν δεν ισχύει, αλλάξτε το στις ερωτήσεις.',
      indic: 'Είναι ενδεικτικό. Αποφασίζει πάντα ο φορέας.', results: 'Δείτε όλα τα αποτελέσματα', follow: 'Ειδοποίησέ με γι’ αυτά', again: 'Από την αρχή', guide: 'Αίτηση βήμα βήμα', canI: 'Το δικαιούμαι;', all: 'Τι δικαιούμαι;',
      let: 'Ας το δούμε με λίγες ερωτήσεις.', yes: 'Πιθανώς ναι.', maybe: 'Ίσως. Κάτι χρειάζεται έλεγχο:', closed: 'Θα το δικαιούσασταν, αλλά τώρα είναι κλειστό.', nope: 'Με όσα μου είπατε, δεν φαίνεται να το δικαιούστε:', noauto: 'Αυτό δεν μπορώ να το ελέγξω μόνος μου. Δείτε αν καλύπτετε τα κριτήρια:', sorry: 'Λυπάμαι για την απώλειά σας.', when: 'Πότε χάσατε τη δουλειά σας;',
      say: { minors: n => (n === 0 ? 'χωρίς παιδιά κάτω των 18' : n === 1 ? '1 παιδί κάτω των 18' : n + ' παιδιά κάτω των 18'), students: n => (n ? (n === 1 ? '1 παιδί που σπουδάζει' : n + ' παιδιά που σπουδάζουν') : ''), adults: n => (n === 1 ? 'ένας ενήλικας στο σπίτι' : n + ' ενήλικες στο σπίτι'), age: n => n + ' ετών', rent: n => 'ενοίκιο ' + n + ' € τον μήνα', income: n => (n ? 'εισόδημα ' + n.toLocaleString('el-GR') + ' € τον χρόνο' : 'χωρίς εισόδημα'), res: n => n + ' χρόνια στην Ελλάδα', property: n => (n ? 'ακίνητα ' + n.toLocaleString('el-GR') + ' €' : 'χωρίς ακίνητα'), deposits: n => (n ? 'καταθέσεις ' + n.toLocaleString('el-GR') + ' €' : 'χωρίς καταθέσεις'),
        housing: { rent: 'νοικιάζετε', own: 'δικό σας σπίτι', free: 'φιλοξενείστε' }, marital: { married: 'έγγαμοι', single: 'χωρίς σύζυγο ή σύμφωνο' }, emp: { employee: 'μισθωτός/ή', self: 'ελεύθερος επαγγελματίας', lost: 'χάσατε πρόσφατα τη δουλειά σας', unemp_long: 'άνεργος/η πάνω από 60 ημέρες', retired: 'συνταξιούχος', student: 'φοιτητής/τρια' }, baby: { pregnant: 'περιμένετε παιδί', b0_3: 'γέννηση πριν από έως 3 μήνες', b3_8: 'γέννηση πριν από 3 έως 8 μήνες' }, dis: { kepa67: 'αναπηρία 67% ή πάνω', kepa_lt67: 'αναπηρία κάτω από 67%', none: 'χωρίς αναπηρία' }, resigned: { yes: 'παραιτηθήκατε', no: '' }, pension: { none: 'χωρίς σύνταξη' }, lease: { yes: 'δηλωμένο μισθωτήριο', no: 'χωρίς δηλωμένο μισθωτήριο' }, stu: { yes: 'κάποιος σπουδάζει σε άλλη πόλη' }, cit: { gr: 'Έλληνας/Ελληνίδα', third: 'υπήκοος τρίτης χώρας', prot: 'πρόσφυγας' }, heating: { oil: 'θέρμανση με πετρέλαιο', gas: 'θέρμανση με φυσικό αέριο', lpg: 'θέρμανση με υγραέριο', wood: 'θέρμανση με ξύλα', pellet: 'θέρμανση με πέλετ', electric: 'θέρμανση με ρεύμα' } },
    },
    en: {
      rejected: 'Find in the decision the reason and the last day for an objection. If a document was missing, correct it and apply again. If you disagree, you can prepare the objection here, ready to sign.', decision: 'Only the agency knows whether your application was approved. Log in on the official page to see the decision. Here you can note when you submitted it, and we remind you to check.', whichOne: 'Which benefit is it?', objection: 'Prepare an objection', noteIt: 'Note your application', rejAsk: 'Rejected: {b}', decAsk: 'Was my application approved? {b}',
      poor: 'For urgent help with food or shelter, call 197, the social help line, day or night. Also ask your municipality for its Community Centre. For steady help every month there is the Guaranteed Minimum Income.', canEee: 'Do I qualify?',
      again2: 'Anything else? Tell me your situation, or ask me about a benefit.', hello: 'Hello! Tell me your situation in your own words, or ask me about a benefit.',
      begin: 'I will ask you a few short questions. Tap an answer or type it. Skip anything you would rather not say.',
      resume: 'I already have what you wrote in the questions.', got: 'I understood: ', calc: 'I worked out your income as about {n} a year. If that is not right, type the amount.', fix: 'If something is not right, just say it again.',
      far: 'So far these fit you:', more: 'Shall I go on for a more accurate result?', cont: 'Yes, go on', skip: 'Prefer not to say', bad: 'Type a number from {a} to {b}, or tap “Prefer not to say”.', pick: 'Choose an answer, or tap “Prefer not to say”.',
      done: 'Done', likely: 'You likely qualify for', check: 'Need checking', later: 'These would fit you, but are closed now', also: 'See also', nothing: 'From what you told me, I found no benefit that surely fits you. See all results for the reasons.',
      assume: 'I assumed you have no more than two cars, pay no luxury living tax and your landlord is not a close relative. If that is not so, change it in the questions.',
      indic: 'This is an indication. The agency always decides.', results: 'See all results', follow: 'Notify me about these', again: 'Start again', guide: 'Apply step by step', canI: 'Do I qualify?', all: 'What am I entitled to?',
      let: 'Let’s find out with a few questions.', yes: 'Probably yes.', maybe: 'Maybe. Something needs checking:', closed: 'You would qualify, but it is closed now.', nope: 'From what you told me, you do not appear to qualify:', noauto: 'I cannot check this one by myself. See if you meet the criteria:', sorry: 'I am sorry for your loss.', when: 'When did you lose your job?',
      say: { minors: n => (n === 0 ? 'no children under 18' : n === 1 ? '1 child under 18' : n + ' children under 18'), students: n => (n ? (n === 1 ? '1 child in education' : n + ' children in education') : ''), adults: n => (n === 1 ? 'one adult at home' : n + ' adults at home'), age: n => 'aged ' + n, rent: n => 'rent €' + n + ' a month', income: n => (n ? 'income €' + n.toLocaleString('en-GB') + ' a year' : 'no income'), res: n => n + ' years in Greece', property: n => (n ? 'property €' + n.toLocaleString('en-GB') : 'no property'), deposits: n => (n ? 'deposits €' + n.toLocaleString('en-GB') : 'no deposits'),
        housing: { rent: 'you rent', own: 'your own home', free: 'you stay with others' }, marital: { married: 'married', single: 'no spouse or partner' }, emp: { employee: 'employee', self: 'self-employed', lost: 'you recently lost your job', unemp_long: 'unemployed for more than 60 days', retired: 'retired', student: 'student' }, baby: { pregnant: 'expecting a baby', b0_3: 'a birth within 3 months', b3_8: 'a birth 3 to 8 months ago' }, dis: { kepa67: 'disability of 67% or more', kepa_lt67: 'disability below 67%', none: 'no disability' }, resigned: { yes: 'you resigned', no: '' }, pension: { none: 'no pension' }, lease: { yes: 'declared lease', no: 'no declared lease' }, stu: { yes: 'someone studies in another city' }, cit: { gr: 'Greek', third: 'third-country national', prot: 'refugee' }, heating: { oil: 'heating with oil', gas: 'heating with natural gas', lpg: 'heating with LPG', wood: 'heating with wood', pellet: 'heating with pellets', electric: 'heating with electricity' } },
    },
  };

  /* ctx: { engine, fields, current(), lang(), answers() } */
  function create(ctx) {
    const E = ctx.engine, D = root.DATA, st = { a: {}, skip: {}, focus: null, pending: null, on: false, asked: 0, paused: false, last: null, unemp: false };
    const L = () => ctx.lang(), c = () => CX[L()], X = o => o[L()], bene = id => D.benefits.find(b => b.id === id), field = k => ctx.fields.find(f => f.k === k) || {};
    const full = () => Object.assign({}, ASSUME, st.a);
    const seed = () => { const s0 = ctx.answers && ctx.answers(); if (s0) Object.keys(s0).forEach(k => { if (!E.blank(s0, k) && E.blank(st.a, k)) st.a[k] = s0[k]; }); return !!s0; };
    const closed = x => !!x.win && x.win.state === 'closed';
    const line = x => X(bene(x.id).name) + (x.est ? ': ' + X(x.est) : '');

    function describe(keys, note) {
      const say = c().say, parts = keys.map(k => { const v = st.a[k], w = say[k]; if (!w) return ''; return typeof w === 'function' ? w(+v) : (w[v] || ''); }).filter(Boolean);
      const p = parts.length ? [c().got + parts.join(', ') + '.'] : [];
      if (note && note.income) p.push(c().calc.replace('{n}', L() === 'el' ? (+st.a.income).toLocaleString('el-GR') + ' €' : '€' + (+st.a.income).toLocaleString('en-GB')) + ' (' + note.income.map(([x, k]) => x + ' × ' + k).join(' + ') + ')');
      return p;
    }
    function merge(f) { const keys = Object.keys(f.a); keys.forEach(k => { st.a[k] = f.a[k]; delete st.skip[k]; }); if (f.note.unemp) st.unemp = true; if (f.a.emp) st.unemp = false; if (st.a.marital === 'married' && +st.a.adults < 2) st.a.adults = '2'; return keys; }

    // The next question worth asking: the household first, then whatever still changes a result.
    function nextKey() {
      const a = full(), only = st.focus ? [st.focus] : undefined, can = k => { const f = field(k); return E.blank(st.a, k) && !st.skip[k] && (!f.if || f.if(a)); };
      if (st.unemp && can('emp')) return 'emp';
      if (!st.focus || HOUSEHOLD.includes(st.focus)) for (const k of FIRST) {
        if (!can(k)) continue;
        if (k === 'students' && !E.blank(st.a, 'age') && (+st.a.age < 36 || +st.a.age > 80)) { st.a.students = '0'; continue; }
        if (k === 'age' && st.focus && E.gain(a, 'age', only) <= 0.2) continue;
        return k;
      }
      for (const k of FIRST.concat(REST)) if (can(k) && E.gain(a, k, only) > 0.34) return k;
      return null;
    }
    function question(k) {
      const q = ASK[k], opts = (q.opts || []).filter(x => (k === 'emp' && st.unemp ? x[0] === 'lost' || x[0] === 'unemp_long' : !(k === 'adults' && x[0] === '1' && st.a.marital === 'married')));
      st.pending = k;
      return { q: k, p: [k === 'emp' && st.unemp ? c().when : X(q)], x: field(k).x ? X(field(k).x) : null, chips: opts.map(x => ({ k, v: x[0], t: L() === 'el' ? x[1] : x[2] })).concat({ k, v: 'skip', t: c().skip, skip: true }), typed: !!q.num };
    }
    const groups = () => { const rs = E.evaluate(full()).results; return { likely: rs.filter(x => x.status === 'likely' && !closed(x)), later: rs.filter(x => x.status === 'likely' && closed(x)), check: rs.filter(x => x.status === 'check' && x.id !== 'disability'), one: id => rs.find(x => x.id === id) }; };

    function step(pre) {
      const out = pre || [], k = nextKey();
      if (!k) return out.concat(st.focus ? verdict() : finish());
      if (!st.focus && st.asked >= 9 && !st.paused) {
        st.paused = true; st.pending = null; const g = groups();
        return out.concat({ p: g.likely.length ? [c().far] : [], ul: g.likely.length ? g.likely.map(line) : undefined }, { p: [c().more], acts: [{ act: 'go', t: c().cont }, { act: 'results', t: c().results }] });
      }
      return out.concat(question(k));
    }
    function finish() {
      const g = groups(), also = E.also(full()).slice(0, 4); st.pending = null; st.on = false;
      const lists = [];
      if (g.likely.length) lists.push({ t: c().likely, ul: g.likely.map(line) });
      if (g.check.length) lists.push({ t: c().check, ul: g.check.map(line) });
      if (g.later.length) lists.push({ t: c().later, ul: g.later.map(x => X(bene(x.id).name)) });
      if (also.length) lists.push({ t: c().also, ul: also.map(x => X(bene(x.id).name) + ': ' + X(x)) });
      return [{ h: c().done, p: g.likely.length ? [] : [c().nothing], lists, foot: [c().assume, c().indic], acts: [{ act: 'results', t: c().results, main: true }].concat(g.likely.length ? [{ act: 'follow', t: c().follow }] : [], { act: 'restart', t: c().again }) }];
    }
    function verdict() {
      const id = st.focus, x = groups().one(id), b = bene(id); st.pending = null; st.on = false; st.focus = null; st.last = id;
      const out = { h: X(b.name), p: [], last: id, go: [] };
      const pick = ok => x.reasons.filter(y => y.ok === ok).map(X);
      if (x.status === 'likely') { out.p.push(closed(x) ? c().closed : c().yes + (x.est ? ' ' + X(x.est) + '.' : '')); out.ul = pick(true); if (x.win) out.foot = [X(x.win)]; } else if (x.status === 'check' || x.status === 'unk') { out.p.push(c().maybe); out.ul = pick('check'); if (x.win) out.foot = [X(x.win)]; } else if (x.status === 'no') { out.p.push(c().nope); out.ul = pick(false); } else { out.p.push(x.reasons.map(X).join(' ')); }
      out.foot = (out.foot || []).concat(c().indic);
      out.go.push({ t: c().guide, h: 'apply-' + id });
      out.acts = [{ act: 'all', t: c().all }];
      return [out];
    }

    function start(focus) {
      const had = seed(); st.on = true; st.focus = focus || null; st.asked = 0; st.paused = false; st.skip = {};
      return step([{ h: focus ? X(bene(focus).name) : undefined, p: [focus ? c().let : c().begin].concat(had && Object.keys(st.a).length ? [c().resume] : []) }]);
    }
    function answer(k, v) {
      if (v === 'skip') st.skip[k] = 1; else { if (v === 'all') v = String(st.a.age || 40); st.a[k] = String(v); if (k === 'emp') st.unemp = false; if (k === 'marital' && v === 'married' && +st.a.adults < 2) st.a.adults = '2'; }
      st.on = true; st.asked++; if (st.pending === k) st.pending = null;
      return step([]);
    }
    // Reads a typed answer to the question on screen. Returns undefined when it is something else.
    function typed(k, text) {
      const q = ASK[k], t = plain(text).trim(), f = field(k);
      if (SKIP.test(t)) return (q.opts || []).some(x => x[0] === 'unsure') ? 'unsure' : 'skip';
      const opt = v => (q.opts || []).some(x => x[0] === v);
      if (!q.num || q.opts === YN || q.opts === YNU) {
        if (k === 'marital') { if (YES.test(t)) return 'married'; if (NO.test(t)) return 'single'; }
        if (k === 'baby' || k === 'dis' || k === 'pension') { if (NO.test(t)) return 'none'; }
        if (YES.test(t) && opt('yes')) return 'yes'; if (NO.test(t) && opt('no')) return 'no';
        const T0 = tokens(text); let best = null, top = 0;
        (q.opts || []).forEach(x => { const w = tokens(x[1] + ' ' + x[2]).filter(y => y.length > 3), n = w.filter(y => T0.some(z => z.length > 3 && (z.startsWith(y.slice(0, 5)) || y.startsWith(z)))).length; if (n > top) { top = n; best = x[0]; } });
        return best || undefined;
      }
      if (k === 'res' && /ολη|παντα|γεννηθηκα|all my|always|oli mou|panta/.test(t)) return 'all';
      const v = view(prep(text)), i = v.n.findIndex(x => x !== null);
      if (i >= 0) {
        let x = v.n[i];
        if (k === 'income' && (v.has('μηνα.', 'μηνιαι', 'month', 'μηνιατικ') || x < 1500 && x > 0 && !v.has('χρονο.', 'ετησι', 'year'))) x = x * (st.a.emp === 'retired' || st.a.emp === 'self' ? 12 : 14);
        if (f.min !== undefined && (x < f.min || x > f.max)) return { bad: c().bad.replace('{a}', f.min).replace('{b}', f.max.toLocaleString(L() === 'el' ? 'el-GR' : 'en-GB')) };
        return String(x);
      }
      if ((ZERO.test(t) || NO.test(t)) && (f.min || 0) === 0) return '0';
      return undefined;
    }

    function send(text) {
      if (DANGER.test(plain(text)) || PRIVATE.test(text)) return [reply(text, L(), { last: st.last, current: ctx.current })];
      const p0 = plain(text), lost = LOSS.test(p0), poor = POOR.test(p0);
      const f = facts(text), keys = Object.keys(f.a), toks = tokens(text), ids = lost ? ['funeral'] : find(toks), asks = ['amount', 'docs', 'when', 'apply', 'install', 'notify', 'privacy', 'contact', 'who', 'phone'].some(k => any(toks, I[k]));
      const canI = /δικαιουμαι|δικαιουμε|δικαιουμαστε|μπορω να παρω|μπορουμε να παρουμε|dikaioumai|dikeoume|mporo na paro|am i (entitled|eligible)|do i qualify|can i get|what can i|entitled/.test(plain(text));
      const t0 = plain(text).trim(), isQ = /[;?]\s*$/.test(t0) || /^(και |ε |λοιπον |γεια( σας| σου)?[ ,!]*|kalimera[ ,]*|καλημερα( σας)?[ ,!]*)?(ποσ|ποτε|που |πως |ποι|τι |μηπως|υπαρχει|pos[oae]|pote|pou |pws |pos |poi|ti |how|when|where|what|which|who|is there|do you|can you)/.test(t0);
      if (st.on && st.paused && !st.pending) {
        if (YES.test(t0) || /συνεχ|synexi|sinexi|go on|continue/.test(t0)) return step([]);
        if (NO.test(t0)) return finish();
      }
      if (st.on && st.pending) {
        const k = st.pending, big = keys.filter(x => x !== k).length;
        if (!asks || !isQ) {
          let v = big > 1 ? undefined : typed(k, text);
          if (v && v.bad) { if (!big) return [{ p: [v.bad] }].concat(question(k)); v = undefined; }
          if (v !== undefined) { const got = keys.filter(x => x !== k); const f2 = { a: {}, note: {} }; got.forEach(x => { f2.a[x] = f.a[x]; }); if (got.length) merge(f2); const calc = k === 'income' && v !== 'skip' && v !== '0' && String(view(prep(text)).n.find(x => x !== null)) !== v; const out = answer(k, v); return calc ? [{ p: [c().calc.replace('{n}', L() === 'el' ? (+v).toLocaleString('el-GR') + ' €' : '€' + (+v).toLocaleString('en-GB'))] }].concat(out) : out; }
          if (keys.length) { const done = merge(f); st.asked++; st.pending = null; return step([{ p: describe(done, f.note) }]); }
        }
        const other = reply(text, L(), { last: st.last, current: ctx.current }); if (other.last) st.last = other.last;
        const known = (asks && isQ) || (ids.length && (isQ || NAMED.test(t0))) || canI;
        return (known ? [other] : [{ p: [ASK[k].num ? c().bad.replace('{a}', field(k).min || 0).replace('{b}', (field(k).max || 100).toLocaleString(L() === 'el' ? 'el-GR' : 'en-GB')) : c().pick] }]).concat(question(k));
      }
      // "Do I qualify for X?"
      if (/^(ναι|οχι|ok|οκ|nai|oxi|ohi|yes|no|καλα|ωραια|ευχαριστω|thanks?|thank you|efxaristo|euxaristo)[ .!]*$/.test(t0)) return [Object.assign(hello()[0], { p: [c().again2] })];
      if (poor && !isQ) return [{ p: [c().poor], calls: ['197', '1555'], acts: [{ act: 'check', id: 'eee', t: c().canEee }], go: [{ t: c().guide, h: 'apply-eee' }], last: st.last = 'eee' }];
      if (!keys.length && (REJECTED.test(p0) || DECISION.test(p0))) {
        const no = REJECTED.test(p0), id = (ids.length === 1 && NAMED.test(t0) ? ids[0] : null) || st.last, b = id && root.Apply && root.Apply.PLAN[id] && !root.Apply.PLAN[id].auto ? D.benefits.find(x => x.id === id) : null, site = b && (D.go[id] || [])[0];
        if (b) st.last = id;
        return [{ h: b ? X(b.name) : undefined, p: [no ? c().rejected : c().decision].concat(b ? [] : [c().whichOne]), go: b ? (no ? [{ t: c().objection, h: 'apply-' + id + '-5' }] : (site ? [{ t: X(site.t), u: site.u }] : []).concat({ t: c().noteIt, h: 'apply-' + id + '-4' })) : [{ t: TX[L()].goAll, h: 'benefits' }], ask: b ? undefined : ['a21', 'housing', 'unemployment', 'eee'].map(x => (no ? c().rejAsk : c().decAsk).replace('{b}', X(D.benefits.find(y => y.id === x).name))) }];
      }
      const many = keys.length > 1;
      if (ids.length === 1 && ((canI && (NAMED.test(t0) || !keys.length) && (!asks || many)) || (many && isQ && asks && E.ORDER.includes(ids[0])))) {
        const id = ids[0]; st.last = id; const got = merge(f), pre = got.length || f.note.unemp ? describe(got, f.note) : [];
        if (!E.ORDER.includes(id)) { const b = bene(id); return [{ h: X(b.name), p: pre.concat(c().noauto), ul: b.crit[L()], last: id, go: [{ t: c().guide, h: 'apply-' + id }] }]; }
        const out = start(id); out[0].p = pre.concat(out[0].p); return out;
      }
      // A described situation, or "what can I get?"
      const situation = !lost && (many || (keys.length && (!isQ || (canI && !asks))));
      if (situation || (f.note.unemp && !isQ) || (canI && !ids.length && !asks)) {
        const had = seed(), got = merge(f), pre = describe(got, f.note); st.on = true; st.focus = null; st.asked = 0; st.paused = false; st.skip = {};
        if (!pre.length) pre.push(c().begin); if (!got.length && had && Object.keys(st.a).length) pre.push(c().resume);
        const g = groups(), first = got.length > 1 && g.likely.length ? [{ p: [c().far], ul: g.likely.map(line) }] : [];
        return step([{ p: pre }].concat(first));
      }
      // "I cannot pay my electricity" is about the bill, not about a payment date.
      const out = reply(lost ? D.benefits.find(b => b.id === 'funeral').name[L()] : isQ ? text : text.replace(/(να\s+)?πληρ[ώω]\S*|(na\s+)?plir[ow]\S*|to pay|pay/gi, ' '), L(), { last: st.last, current: ctx.current });
      if (out.last) {
        st.last = out.last; const b = out.last;
        if (b === 'funeral') out.p.unshift(c().sorry);
        out.go = [{ t: c().guide, h: 'apply-' + b }].concat((out.go || []).filter(g => g.h !== 'search'));
        if (E.ORDER.includes(b)) out.acts = [{ act: 'check', id: b, t: c().canI }];
      }
      return [out];
    }
    function act(name, id) {
      if (name === 'go') { st.on = true; return step([]); }
      if (name === 'check') return start(id);
      if (name === 'all') return start(null);
      if (name === 'restart') { st.a = {}; st.skip = {}; st.unemp = false; st.on = true; st.focus = null; st.asked = 0; st.paused = false; return step([{ p: [c().begin] }]); }
      return [];
    }
    const hello = () => [{ p: [c().hello], acts: [{ act: 'all', t: c().all }], ask: TX[L()].start.filter((x, i) => i !== 2) }];
    return { st, send, tap: answer, act, start, hello, full, groups, results: full, stop() { st.on = false; st.pending = null; }, clear() { st.a = {}; st.skip = {}; st.on = false; st.pending = null; st.unemp = false; } };
  }

  const api = { create, facts, prep, reply, ASK, intents: text => Object.keys(I).map(k => [k, I[k].filter(x => hit(tokens(text), x))]).filter(x => x[1].length), canon, start: lang => TX[lang].start, hello: lang => TX[lang].hello };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Assistant = api;
})(typeof window !== 'undefined' ? window : globalThis);
