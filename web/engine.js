/* Eligibility engine for the Greek benefits guide.
 * Pure functions: evaluate(answers) -> { d, results }.
 * Every reason carries Greek and English text. Thresholds follow the sources
 * listed in data.js. Results are indicative.
 * A question left blank (or 'skip') is never read as 0 or "no": the reason becomes
 * 'check', or the whole benefit 'unk' when the blank decides if it applies at all.
 */
(function (root) {
  'use strict';

  const int = (v, d) => { const n = parseInt(v, 10); return Number.isFinite(n) ? n : d; };
  const num = (v, d) => {
    if (v === '' || v === null || v === undefined) return d;
    const n = parseFloat(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : d;
  };

  const money = (n, l) => (l === 'el'
    ? n.toLocaleString('el-GR', { maximumFractionDigits: 2 }) + ' €'
    : '€' + n.toLocaleString('en-GB', { maximumFractionDigits: 2 }));
  const plain = (n, l) => n.toLocaleString(l === 'el' ? 'el-GR' : 'en-GB', { maximumFractionDigits: 2 });

  // {0} -> money, <0> -> plain number
  function fill(s, v, l) {
    return s
      .replace(/\{(\d+)\}/g, (_, i) => money(v[i], l))
      .replace(/<(\d+)>/g, (_, i) => plain(v[i], l));
  }
  // ok: true (met) | false (not met) | 'check' (cannot tell) | null (information)
  // "1 members" reads wrong in both languages.
  const one = s => s.replace(/(^|\s)1 μέλη/g, '$11 μέλος').replace(/(^|\s)1 members/g, '$11 member');
  const T = (ok, el, en, ...v) => ({ ok, el: one(fill(el, v, 'el')), en: one(fill(en, v, 'en')) });
  const W = (state, el, en) => ({ state, el, en }); // open | closed | auto | deadline
  const EST = (el, en, ...v) => ({ el: fill(el, v, 'el'), en: fill(en, v, 'en') });

  // Years of legal permanent residence required, by citizenship group.
  const NEED = {
    a21: { gr: 5, eu: 5, prot: 5, homog: 5, third: 12 },
    housing: { gr: 5, eu: 5, prot: 12, homog: 5, third: 12 },
    birth: { gr: 0, eu: 0, prot: 12, homog: 0, third: 12 },
  };

  function derive(given) {
    const a = {};
    Object.keys(given).forEach(k => { const v = given[k]; if (v !== '' && v !== 'skip' && v !== null && v !== undefined) a[k] = v; });
    const miss = k => a[k] === undefined;
    const married = a.marital === 'married';
    const adults = Math.max(married ? 2 : 1, int(a.adults, 1));
    const minors = Math.max(0, int(a.minors, 0));
    const students = Math.max(0, int(a.students, 0));
    const kids = minors + students;
    const income = Math.max(0, num(a.income, 0));
    const six = num(a.income6, null);
    return {
      a, miss, hh: ['marital', 'adults', 'minors', 'students'].some(miss), married, adults, minors, students, kids,
      sp: !married && kids > 0,
      members: adults + minors,
      age: int(a.age, 0),
      cit: a.cit || 'gr',
      res: Math.max(0, num(a.res, 0)),
      tax: a.tax || 'unsure',
      income,
      income6: six === null ? income / 2 : Math.max(0, six),
      property: Math.max(0, num(a.property, 0)),
      deposits: Math.max(0, num(a.deposits, 0)),
      cars: int(a.cars, 0),
      carsHigh: a.carsHigh === 'yes',
      luxury: a.luxury === 'yes',
      housing: a.housing || '',
      rent: Math.max(0, num(a.rent, 0)),
      lease: a.lease || 'unsure',
      relLandlord: a.relLandlord === 'yes',
      elec: a.elec || 'unsure',
      heating: a.heating || 'none',
      emp: a.emp || 'other',
      days14: num(a.days14, null),
      resigned: a.resigned === 'yes',
      baby: a.baby || 'none',
      mom: a.mom || '',
      ins2y: num(a.ins2y, null),
      dis: a.dis || 'none',
      pension: a.pension || 'none',
      stu: a.stu === 'yes',
      stuLoc: a.stuLoc || 'attica',
      stuShare: a.stuShare === 'yes',
    };
  }

  function result(id, reasons, est, win, forced) {
    let status = 'likely';
    if (reasons.some(r => r.ok === false)) status = 'no';
    else if (reasons.some(r => r.ok === 'check')) status = 'check';
    if (forced) status = forced;
    return { id, status, reasons, est: est || null, win: win || null };
  }
  // Adds the estimate as numbers: m = a month, y = once a year, o = once.
  const V = (res, val) => { res.val = val; return res; };
  const na = (id, el, en) => result(id, [T(null, el, en)], null, null, 'na');

  const unk = (id, el, en) => result(id, [T('check', el, en)], null, null, 'unk');

  function residence(d, table) {
    const all = Object.values(table), lo = Math.min(...all), hi = Math.max(...all);
    if (d.miss('res')) {
      return d.miss('cit')
        ? T('check', 'Δεν γράψατε πόσα έτη ζείτε στην Ελλάδα. Απαιτούνται <0> έως <1>, ανάλογα με την ιθαγένεια.', 'You did not say how long you have lived in Greece. <0> to <1> years are required, depending on citizenship.', lo, hi)
        : T('check', 'Δεν γράψατε πόσα έτη ζείτε στην Ελλάδα. Απαιτούνται <0>.', 'You did not say how long you have lived in Greece. <0> years are required.', table[d.cit]);
    }
    if (!d.miss('cit')) return resReason(d, table[d.cit]);
    if (d.res >= hi) return resReason(d, hi);
    if (d.res < lo) return resReason(d, lo);
    return T('check', 'Διαμονή στην Ελλάδα: <0> έτη. Απαιτούνται <1> έως <2>, ανάλογα με την ιθαγένεια.', 'Residence in Greece: <0> years. <1> to <2> are required, depending on citizenship.', d.res, lo, hi);
  }

  // Compares an amount with its limit. With household answers missing, `lim` is the lowest possible
  // limit, so being under it is certain but being over it is not.
  const WHAT = {
    income: ['Εισόδημα', 'Income', 'εισόδημα', 'your income'],
    property: ['Αξία ακινήτων', 'Property value', 'αξία ακινήτων', 'the value of your property'],
    deposits: ['Καταθέσεις και επενδύσεις', 'Deposits and investments', 'καταθέσεις', 'your deposits'],
    income6: ['Εισόδημα 6 μηνών', 'Six-month income', 'εισόδημα', 'your income'],
  };
  function under(d, key, lim, missing) {
    const w = WHAT[key];
    if (missing === undefined ? d.miss(key) : missing) {
      return d.hh
        ? T('check', 'Δεν γράψατε ' + w[2] + '. Το όριο είναι τουλάχιστον {0}, ανάλογα με το νοικοκυριό.', 'You did not give ' + w[3] + '. The limit is at least {0}, depending on the household.', lim)
        : T('check', 'Δεν γράψατε ' + w[2] + '. Το όριο για εσάς είναι {0}.', 'You did not give ' + w[3] + '. The limit for you is {0}.', lim);
    }
    if (d[key] <= lim) return T(true, w[0] + ' {0} ≤ {1}.', w[1] + ' {0} ≤ {1}.', d[key], lim);
    if (d.hh) return T('check', w[0] + ' {0}. Το όριο εξαρτάται από το νοικοκυριό, που δεν το γράψατε ολόκληρο.', w[1] + ' {0}. The limit depends on your household, which you did not fill in completely.', d[key]);
    return T(false, w[0] + ' {0}: πάνω από το όριο των {1}.', w[1] + ' {0}: above the {1} limit.', d[key], lim);
  }
  const luxuryReason = d => (d.miss('luxury')
    ? T('check', 'Δεν απαντήσατε για τον φόρο πολυτελούς διαβίωσης. Όποιος τον πληρώνει αποκλείεται.', 'You did not answer about luxury living tax. Anyone who pays it is excluded.')
    : d.luxury ? T(false, 'Ο φόρος πολυτελούς διαβίωσης ή σχετικές δαπάνες αποκλείουν την παροχή.', 'Luxury living tax or related expenses rule this out.') : null);
  const BABY = ['Δεν απαντήσατε για εγκυμοσύνη ή πρόσφατη γέννηση. Αν σας αφορά, δείτε τα κριτήρια παρακάτω.', 'You did not answer about pregnancy or a recent birth. If it applies to you, see the criteria below.'];

  const resReason = (d, need) => (d.res >= need
    ? T(true, 'Διαμονή στην Ελλάδα: <0> έτη (απαιτούνται <1>).', 'Residence in Greece: <0> years (<1> required).', d.res, need)
    : T(false, 'Διαμονή στην Ελλάδα: <0> έτη, ενώ απαιτούνται <1>.', 'Residence in Greece: <0> years, but <1> are required.', d.res, need));

  const taxReason = d => (d.tax === 'yes'
    ? T(true, 'Όλοι οι ενήλικες έχουν υποβάλει φορολογική δήλωση.', 'All adults have filed a tax return.')
    : d.tax === 'no'
      ? T(false, 'Απαιτείται φορολογική δήλωση (Ε1) από όλους τους ενήλικες.', 'Every adult must file a tax return (E1).')
      : T('check', 'Επιβεβαιώστε ότι όλοι οι ενήλικες έχουν υποβάλει δήλωση (Ε1).', 'Check that every adult has filed a tax return (E1).'));

  // Equivalence scale used for child-related benefits (A21, birth allowance).
  function scale(married, kids) {
    if (!married && kids > 0) return 1 + 0.5 + 0.25 * (kids - 1);
    return 1 + (married ? 0.5 : 0) + 0.25 * kids;
  }

  /* ---------- Family ---------- */

  function a21(d) {
    if (d.kids === 0 && (d.miss('minors') || d.miss('students'))) return unk('a21', 'Δεν γράψατε αν έχετε παιδιά. Αν έχετε, δείτε τα κριτήρια παρακάτω.', 'You did not say if you have children. If you do, see the criteria below.');
    if (d.kids === 0) return na('a21', 'Δεν δηλώσατε εξαρτώμενα τέκνα.', 'You did not list any dependent children.');
    const rs = [];
    rs.push(T(null, 'Εξαρτώμενα τέκνα: <0>.', 'Dependent children: <0>.', d.kids));
    rs.push(residence(d, NEED.a21));
    rs.push(taxReason(d));
    const sc = scale(d.married, d.kids);
    const pay = b => { let m = 0; for (let i = 1; i <= d.kids; i++) m += (i <= 2 ? [70, 42, 28] : [140, 84, 56])[b]; return m; };
    if (d.miss('income') || (d.hh && d.income / sc > 15000)) {
      rs.push(T('check', 'Το ισοδύναμο εισόδημα της οικογένειας πρέπει να είναι έως {0}. Δεν γράψατε όλα τα στοιχεία που χρειάζονται για να το υπολογίσουμε.', 'The family’s equivalised income must be up to {0}. You did not give everything needed to work it out.', 15000));
      return result('a21', rs, EST('{0} έως {1} / μήνα', '{0} to {1} / month', pay(2), pay(0)), a21Win());
    }
    const eq = d.income / sc;
    const band = eq <= 6000 ? 0 : eq <= 10000 ? 1 : eq <= 15000 ? 2 : -1;
    const label = ['Α', 'Β', 'Γ'][band];
    if (band < 0) {
      rs.push(T(false, 'Ισοδύναμο εισόδημα {0} (εισόδημα {1} ÷ κλίμακα <2>): πάνω από το όριο των {3}.',
        'Equivalised income {0} (income {1} ÷ scale <2>) is above the {3} limit.', eq, d.income, sc, 15000));
      return result('a21', rs, null, a21Win());
    }
    rs.push(T(true, 'Ισοδύναμο εισόδημα {0} (εισόδημα {1} ÷ κλίμακα <2>): κατηγορία ' + label + '.',
      'Equivalised income {0} (income {1} ÷ scale <2>): band ' + label + '.', eq, d.income, sc));
    rs.push(T(null, 'Τα παιδιά πρέπει να φοιτούν στην υποχρεωτική εκπαίδευση με επαρκή παρακολούθηση.',
      'Children must attend compulsory school with adequate attendance.'));
    return V(result('a21', rs,
      EST('≈ {0} / μήνα', '≈ {0} / month', pay(band)), a21Win()), d.hh ? null : { m: pay(band) });
  }
  const a21Win = () => W('deadline',
    'Η πλατφόρμα Α21 άνοιξε ξανά στις 22/12/2026 για νέες αιτήσεις και τροποποιήσεις του 2026 έως 15/1/2027 (23:59). Συμπληρωματική πληρωμή: 29/1/2027.',
    'The A21 platform reopened on 22 Dec 2026 for new 2026 applications and changes until 15 Jan 2027 (23:59). Supplementary payment: 29 Jan 2027.');

  function birth(d) {
    if (d.miss('baby')) return unk('birth', ...BABY);
    if (d.baby === 'none') return na('birth', 'Δεν δηλώσατε εγκυμοσύνη ή πρόσφατη γέννηση.', 'No pregnancy or recent birth was listed.');
    const n = Math.max(1, d.kids + (d.baby === 'pregnant' ? 1 : 0));
    const amount = n === 1 ? 2400 : n === 2 ? 2700 : n === 3 ? 3000 : 4500 + 1000 * (n - 4);
    const rs = [];
    rs.push(!d.miss('cit') && NEED.birth[d.cit] === 0
      ? T(true, 'Η μητέρα ή ο κηδεμόνας ζει νόμιμα και μόνιμα στην Ελλάδα.', 'The mother or custodian lives legally and permanently in Greece.')
      : residence(d, NEED.birth));
    const sc = scale(d.married, n);
    const eq = d.income / sc;
    rs.push(d.miss('income') || (d.hh && eq > 40000)
      ? T('check', 'Το ισοδύναμο εισόδημα πρέπει να είναι έως {0}. Δεν γράψατε όλα τα στοιχεία που χρειάζονται για να το υπολογίσουμε.', 'Equivalised income must be up to {0}. You did not give everything needed to work it out.', 40000)
      : eq <= 40000
      ? T(true, 'Ισοδύναμο εισόδημα {0} ≤ {1}.', 'Equivalised income {0} ≤ {1}.', eq, 40000)
      : T(false, 'Ισοδύναμο εισόδημα {0} πάνω από το όριο των {1}.', 'Equivalised income {0} is above the {1} limit.', eq, 40000));
    if (d.baby === 'b3_8') {
      rs.push(T(false, 'Η αίτηση πρέπει να γίνει μέσα σε 3 μήνες από τη γέννηση· αν έχετε ήδη υποβάλει, δεν χρειάζεται ενέργεια.',
        'The application must be made within 3 months of birth. If you already applied, no action is needed.'));
    } else {
      rs.push(T(true, d.baby === 'pregnant' ? 'Η αίτηση γίνεται μετά τη γέννηση, εντός 3 μηνών.' : 'Είστε εντός της προθεσμίας των 3 μηνών.',
        d.baby === 'pregnant' ? 'You apply after the birth, within 3 months.' : 'You are within the 3-month deadline.'));
    }
    rs.push(T(null, 'Το παιδί πρέπει να γεννηθεί ζωντανό στην Ελλάδα.', 'The child must be born alive in Greece.'));
    return V(result('birth', rs,
      d.miss('minors') || d.miss('students') ? EST('από {0} συνολικά (2 δόσεις)', 'from {0} in total (2 instalments)', amount) : EST('{0} συνολικά (2 δόσεις)', '{0} in total (2 instalments)', amount),
      W('deadline', 'Αίτηση εντός 3 μηνών από τη γέννηση, συνήθως στο μαιευτήριο.', 'Apply within 3 months of the birth, usually at the maternity hospital.')), d.miss('minors') || d.miss('students') ? null : { o: amount });
  }

  function maternity(d) {
    if (d.miss('baby')) return unk('maternity', ...BABY);
    if (d.baby === 'none') return na('maternity', 'Δεν δηλώσατε εγκυμοσύνη ή πρόσφατη γέννηση.', 'No pregnancy or recent birth was listed.');
    if (!d.miss('mom') && d.mom !== 'employee') {
      return result('maternity', [T(false, 'Το επίδομα αυτό αφορά ασφαλισμένες μισθωτές. Για αυτοαπασχολούμενες δείτε την Ειδική παροχή προστασίας μητρότητας.',
        'This allowance covers insured employees. Self-employed mothers should look at the Special maternity protection benefit.')]);
    }
    const rs = [d.miss('mom')
      ? T('check', 'Δεν απαντήσατε για την εργασία της μητέρας. Το επίδομα αφορά ασφαλισμένες μισθωτές.', 'You did not answer about the mother’s work. This allowance covers insured employees.')
      : T(true, 'Εργάζεστε ως μισθωτή.', 'You work as an employee.')];
    if (d.ins2y === null) rs.push(T('check', 'Χρειάζονται 200 ημέρες ασφάλισης στα 2 τελευταία έτη (ή 120 σε 15 μήνες αν ασφαλίζεστε σε περισσότερα ταμεία).',
      'You need 200 insurance days in the last 2 years (or 120 in 15 months if insured with several funds).'));
    else if (d.ins2y >= 200) rs.push(T(true, 'Ημέρες ασφάλισης: <0> (απαιτούνται 200 στα 2 έτη).', 'Insurance days: <0> (200 required over 2 years).', d.ins2y));
    else if (d.ins2y >= 120) rs.push(T('check', 'Ημέρες ασφάλισης: <0>. Ίσως καλύπτεστε από τον κανόνα των 120 ημερών σε 15 μήνες (πολλαπλή ασφάλιση).',
      'Insurance days: <0>. You may qualify through the 120-days-in-15-months rule (multiple funds).', d.ins2y));
    else rs.push(T(false, 'Ημέρες ασφάλισης: <0>, λιγότερες από τις 120 που απαιτούνται ακόμη και στον ευνοϊκότερο κανόνα.',
      'Insurance days: <0>, fewer than the 120 needed even under the most favourable rule.', d.ins2y));
    rs.push(T(true, 'Η αίτηση γίνεται έως 8 μήνες από τη γέννηση.', 'You can apply up to 8 months after the birth.'));
    return result('maternity', rs, EST('119 ημέρες άδειας (56 πριν + 63 μετά)', '119 days of leave (56 before + 63 after)'),
      W('deadline', 'Αίτηση έως 8 μήνες από τον τοκετό, ηλεκτρονικά στον e-ΕΦΚΑ.', 'Apply within 8 months of the birth, online at e-EFKA.'));
  }

  function protection(d) {
    if (d.miss('baby')) return unk('protection', ...BABY);
    if (d.baby === 'none') return na('protection', 'Δεν δηλώσατε εγκυμοσύνη ή πρόσφατη γέννηση.', 'No pregnancy or recent birth was listed.');
    if (!d.miss('mom') && d.mom !== 'employee' && d.mom !== 'self') {
      return result('protection', [T(false, 'Η παροχή αφορά εργαζόμενες μητέρες (μισθωτές ή ασφαλισμένες ως μη μισθωτές στον e-ΕΦΚΑ).',
        'The benefit is for working mothers (employees, or insured as self-employed with e-EFKA).')]);
    }
    const rs = [
      d.miss('mom')
        ? T('check', 'Δεν απαντήσατε για την εργασία της μητέρας. Η παροχή αφορά εργαζόμενες μητέρες.', 'You did not answer about the mother’s work. The benefit is for working mothers.')
        : d.mom === 'employee'
        ? T(true, 'Εργάζεστε ως μισθωτή στον ιδιωτικό τομέα.', 'You work as a private-sector employee.')
        : T('check', 'Η ΔΥΠΑ διευκρίνισε (Νοέμβριος 2025) ότι καλύπτονται και αυτοαπασχολούμενες με υποχρεωτική ασφάλιση στον e-ΕΦΚΑ ως μη μισθωτές.',
          'DYPA clarified (Nov 2025) that self-employed mothers with mandatory e-EFKA insurance as non-employed are covered.'),
      T(null, 'Απαιτείται ενεργή εργασιακή σχέση στην έναρξη της ειδικής άδειας.', 'An active employment relationship is required when the special leave starts.'),
    ];
    if (d.baby === 'b3_8') rs.push(T('check', 'Η αίτηση γίνεται έως 60 ημέρες από την έναρξη της ειδικής άδειας (μετά τις 119 ημέρες μητρότητας). Ελέγξτε αν προλαβαίνετε.',
      'You apply within 60 days of the start of the special leave (after the 119 days of maternity leave). Check that you are still in time.'));
    return result('protection', rs,
      EST('έως 9 μήνες· μηνιαίο ποσό ίσο με τον κατώτατο μισθό', 'up to 9 months; monthly amount equal to the minimum wage'),
      W('deadline', 'Αίτηση στη ΔΥΠΑ έως 60 ημέρες από την έναρξη της ειδικής άδειας.', 'Apply to DYPA within 60 days of the start of the special leave.'));
  }

  /* ---------- Housing & energy ---------- */

  const HOUSING_AMT = [70, 105, 140, 175, 210];
  const HOUSING_INC = [7000, 10500, 14000, 17500, 21000];

  function housing(d) {
    if (d.miss('housing')) return unk('housing', 'Δεν απαντήσατε αν νοικιάζετε. Αν νοικιάζετε, δείτε τα κριτήρια παρακάτω.', 'You did not say if you rent. If you do, see the criteria below.');
    if (d.housing !== 'rent') return na('housing', 'Το επίδομα στέγασης αφορά όσους νοικιάζουν την κύρια κατοικία τους.', 'The housing allowance is for people who rent their main home.');
    const tier = Math.min(5, d.members + (d.sp && d.minors > 0 ? 1 : 0)) - 1;
    const rs = [];
    rs.push(residence(d, NEED.housing));
    rs.push(taxReason(d));
    rs.push(d.lease === 'yes'
      ? T(true, 'Υπάρχει δηλωμένο ηλεκτρονικό μισθωτήριο.', 'An electronic lease has been declared.')
      : d.lease === 'no'
        ? T(false, 'Απαιτείται ηλεκτρονικό μισθωτήριο, δηλωμένο στην ΑΑΔΕ, για όλη τη διάρκεια της παροχής.', 'A declared electronic lease covering the whole benefit period is required.')
        : T('check', 'Βεβαιωθείτε ότι ο ιδιοκτήτης έχει δηλώσει ηλεκτρονικό μισθωτήριο.', 'Make sure the landlord has declared an electronic lease.'));
    rs.push(d.miss('relLandlord')
      ? T('check', 'Δεν απαντήσατε για τον ιδιοκτήτη. Αποκλείονται ενοικιάσεις από σύζυγο, σύντροφο ή συγγενή α΄ βαθμού.', 'You did not answer about the landlord. Rentals from a spouse, partner or first-degree relative are excluded.')
      : d.relLandlord
      ? T(false, 'Αποκλείονται ενοικιάσεις από σύζυγο, σύντροφο ή συγγενή α΄ βαθμού.', 'Rentals from a spouse, partner or first-degree relative are excluded.')
      : T(true, 'Ο ιδιοκτήτης δεν είναι στενός συγγενής.', 'The landlord is not a close relative.'));
    rs.push(d.elec === 'yes'
      ? T(true, 'Το ρεύμα της κατοικίας είναι στο όνομα μέλους του νοικοκυριού.', 'The electricity contract is in a household member’s name.')
      : d.elec === 'no'
        ? T(false, 'Ο λογαριασμός ρεύματος της μισθωμένης κατοικίας πρέπει να είναι στο όνομά σας ή μέλους του νοικοκυριού.', 'The electricity contract for the rented home must be in your or a household member’s name.')
        : T('check', 'Ελέγξτε ότι το ρεύμα είναι στο όνομα μέλους του νοικοκυριού.', 'Check that the electricity contract is in a household member’s name.'));
    const incLim = HOUSING_INC[tier];
    rs.push(under(d, 'income', incLim));
    const propLim = Math.min(180000, 120000 + 15000 * (d.members - 1));
    rs.push(under(d, 'property', propLim));
    rs.push(under(d, 'deposits', incLim));
    if (luxuryReason(d)) rs.push(luxuryReason(d));
    const amt = d.rent > 0 ? Math.min(d.rent, HOUSING_AMT[tier]) : HOUSING_AMT[tier];
    return V(result('housing', rs, d.miss('rent') || d.hh ? EST('έως {0} / μήνα', 'up to {0} / month', d.hh ? 210 : HOUSING_AMT[tier]) : EST('≈ {0} / μήνα (έως {1})', '≈ {0} / month (up to {1})', amt, HOUSING_AMT[tier]),
      W('open', 'Αιτήσεις όλο το χρόνο στο epidomastegasis.gr· έγκριση για 6 μήνες, μετά νέα αίτηση.', 'Apply any time at epidomastegasis.gr; approval lasts 6 months, then you reapply.')), d.miss('rent') || d.hh ? null : { m: amt });
  }

  function rentRefund(d) {
    if (d.miss('housing')) return unk('rent', 'Δεν απαντήσατε αν νοικιάζετε. Αν νοικιάζετε, δείτε τα κριτήρια παρακάτω.', 'You did not say if you rent. If you do, see the criteria below.');
    if (d.housing !== 'rent') return na('rent', 'Η επιστροφή ενοικίου αφορά όσους νοικιάζουν την κύρια κατοικία τους.', 'The rent refund is for people who rent their main home.');
    const rs = [];
    const k = d.kids;
    let incLim = 25000;
    if (d.married) incLim = 35000 + 5000 * k;
    else if (k > 0) incLim = 39000 + 5000 * (k - 1);
    rs.push(under(d, 'income', incLim));
    const extra = (d.married ? 1 : 0) + k;
    const lenient = 120000 + 20000 * extra;
    const strict = 120000 + 20000 * Math.max(0, extra - (k > 0 ? 1 : 0));
    rs.push(d.miss('property') || d.hh
      ? under(d, 'property', strict)
      : d.property <= strict
      ? T(true, 'Αξία ακινήτων {0} ≤ {1}.', 'Property value {0} ≤ {1}.', d.property, strict)
      : d.property <= lenient
        ? T('check', 'Αξία ακινήτων {0}: κοντά στο όριο ({1}–{2}). Δείτε την απόφαση της ΑΑΔΕ.', 'Property value {0} is near the limit ({1}–{2}). See the AADE decision.', d.property, strict, lenient)
        : T(false, 'Αξία ακινήτων {0} πάνω από το όριο των {1}.', 'Property value {0} is above the {1} limit.', d.property, lenient));
    rs.push(d.lease === 'yes'
      ? T(true, 'Υπάρχει δηλωμένο μισθωτήριο (πληροφοριακή δήλωση).', 'A lease has been declared to AADE.')
      : d.lease === 'no'
        ? T(false, 'Χωρίς δηλωμένο μισθωτήριο δεν υπάρχει επιστροφή.', 'Without a declared lease there is no refund.')
        : T('check', 'Βεβαιωθείτε ότι το μισθωτήριο έχει δηλωθεί στην ΑΑΔΕ.', 'Make sure the lease has been declared to AADE.'));
    rs.push(taxReason(d));
    const cap = 800 + 50 * k;
    const est = d.rent > 0 ? Math.min(d.rent, cap) : cap;
    return V(result('rent', rs, d.miss('rent') ? EST('ένα ενοίκιο, έως {0}', 'one month’s rent, up to {0}', cap) : EST('≈ {0} (ένα ενοίκιο, έως {1})', '≈ {0} (one month’s rent, up to {1})', est, cap),
      W('auto', 'Αυτόματη πίστωση τον Νοέμβριο, χωρίς αίτηση. Ο Νοέμβριος 2027 θα καλύψει ενοίκια του 2026. Αν το δικαιούστε και δεν πληρωθήκατε φέτος, διορθώστε IBAN ή Ε1 έως 31/12/2026.', 'Paid automatically in November, no application. November 2027 will cover rent paid in 2026. If you qualify but were not paid this year, fix your IBAN or E1 by 31 Dec 2026.')), d.miss('rent') || d.hh ? null : { y: est });
  }

  const HEAT_REF = { oil: 300, gas: 325, lpg: 300, wood: 350, pellet: 360, district: 350, electric: 380 };

  function heating(d) {
    if (d.miss('heating')) return unk('heating', 'Δεν απαντήσατε πώς θερμαίνεστε. Δείτε τα κριτήρια παρακάτω.', 'You did not say how you heat your home. See the criteria below.');
    if (d.heating === 'none') return na('heating', 'Δεν δηλώσατε θέρμανση στην κύρια κατοικία.', 'You did not list heating in your main home.');
    const k = d.kids;
    const rs = [];
    let incLim = d.married ? 24000 : d.sp ? 29000 : 16000;
    incLim += d.sp ? 5000 * Math.max(0, k - 1) : 5000 * k;
    rs.push(under(d, 'income', incLim));
    const propLim = (d.married || d.sp ? 260000 : 200000) + 40000 * k;
    rs.push(under(d, 'property', propLim));
    rs.push(d.miss('cars')
      ? T('check', 'Δεν απαντήσατε για τα αυτοκίνητα. Επιτρέπονται έως δύο επιβατικά.', 'You did not answer about cars. Up to two passenger cars are allowed.')
      : d.cars <= 2
      ? T(true, 'Έως δύο επιβατικά αυτοκίνητα.', 'No more than two passenger cars.')
      : T(false, 'Περισσότερα από δύο επιβατικά αυτοκίνητα αποκλείουν το επίδομα.', 'More than two passenger cars rule out the allowance.'));
    if (luxuryReason(d)) rs.push(luxuryReason(d));
    if (d.heating === 'electric') rs.push(T(null, 'Με θέρμανση ρεύματος αποκλείονται οι δικαιούχοι Κοινωνικού Οικιακού Τιμολογίου.', 'With electric heating, Social Home Tariff beneficiaries are excluded.'));
    if (d.heating === 'wood' || d.heating === 'pellet') rs.push(T(null, 'Καυσόξυλα και πέλετ: όχι σε Αθήνα–Πειραιά, Θεσσαλονίκη, Ιωάννινα και μόνο σε μικρούς οικισμούς με κλιματικό συντελεστή ≥ 0,8.', 'Wood and pellets: not in Athens–Piraeus, Thessaloniki or Ioannina, and only in small settlements with a climate factor ≥ 0.8.'));
    const base = Math.max(100, Math.round(HEAT_REF[d.heating] * 1.3 * (1 + 0.2 * k)));
    return result('heating', rs,
      EST('από {0} (πριν τον κλιματικό συντελεστή)', 'from {0} (before the climate factor)', base),
      W('closed', 'Οι αιτήσεις 2026–27 έκλεισαν στις 4/12/2026 και η προκαταβολή πιστώθηκε έως 23/12/2026. Εξόφληση έως 28/5/2027 (φυσικό αέριο, τηλεθέρμανση, ρεύμα: έως 30/7/2027). Νέα αίτηση αναμένεται το φθινόπωρο του 2027.',
        'Applications for 2026–27 closed on 4 Dec 2026 and the advance was paid by 23 Dec 2026. Balance by 28 May 2027 (natural gas, district heating, electricity: by 30 Jul 2027). A new round is expected in autumn 2027.'));
  }

  /* ---------- Income support ---------- */

  function eee(d) {
    const adultsE = d.sp ? d.adults + 1 : d.adults;
    const minorsE = d.sp ? Math.max(0, d.minors - 1) : d.minors;
    const adultsEff = d.sp && d.minors === 0 ? d.adults : adultsE;
    const g = 216 + 108 * (adultsEff - 1) + 54 * minorsE;
    const cap = Math.min(5832, 6 * g);
    const rs = [];
    const noInc = d.miss('income') && d.miss('income6');
    rs.push(T(null, 'Εγγυημένο μηνιαίο ποσό για το νοικοκυριό σας: {0}.', 'Guaranteed monthly amount for your household: {0}.', g));
    if (d.miss('income6') && !noInc && d.income6 > cap && d.income6 <= 2 * cap) rs.push(T('check', 'Δεν γράψατε το εισόδημα των τελευταίων 6 μηνών. Με βάση το ετήσιο είναι περίπου {0}, ενώ το όριο είναι {1}.', 'You did not give your income for the last 6 months. From the yearly figure it is about {0}, and the limit is {1}.', d.income6, cap));
    else if (d.miss('income6') && !noInc && d.income6 <= cap) rs.push(T(true, 'Εισόδημα 6 μηνών περίπου {0} (το μισό του ετήσιου) ≤ {1}.', 'Six-month income about {0} (half the yearly figure) ≤ {1}.', d.income6, cap));
    else rs.push(under(d, 'income6', cap, noInc));
    const propLim = Math.min(150000, 90000 + 15000 * (d.members - 1));
    rs.push(under(d, 'property', propLim));
    const depLim = 4800 + 2400 * (adultsEff - 1) + 1200 * minorsE;
    rs.push(under(d, 'deposits', depLim));
    rs.push(d.miss('carsHigh')
      ? T('check', 'Δεν απαντήσατε για την αξία των οχημάτων. Το όριο είναι 6.000 € (αντικειμενική αξία).', 'You did not answer about the value of your vehicles. The limit is €6,000 (objective value).')
      : d.carsHigh
      ? T(false, 'Η αντικειμενική αξία των οχημάτων ξεπερνά τα 6.000 €.', 'The combined objective value of vehicles exceeds €6,000.')
      : T(true, 'Οχήματα έως 6.000 € αντικειμενικής αξίας.', 'Vehicles worth up to €6,000 (objective value).'));
    if (luxuryReason(d)) rs.push(luxuryReason(d));
    rs.push(T(null, 'Απαιτείται νόμιμη μόνιμη διαμονή στην Ελλάδα και, για παιδιά σχολικής ηλικίας, επαρκής φοίτηση.', 'Legal permanent residence in Greece is required and, for school-age children, adequate school attendance.'));
    const pay = Math.max(0, g - d.income6 / 6);
    return V(result('eee', rs, noInc ? EST('έως {0} / μήνα', 'up to {0} / month', g) : EST('≈ {0} / μήνα', '≈ {0} / month', Math.round(pay)),
      W('open', 'Αίτηση όλο το χρόνο, ηλεκτρονικά ή μέσω Κέντρου Κοινότητας.', 'Apply any time, online or through a Community Centre.')), noInc || d.hh ? null : { m: Math.round(pay) });
  }

  function unemployment(d) {
    if (d.miss('emp')) return unk('unemployment', 'Δεν απαντήσατε για την εργασία σας. Αν χάσατε πρόσφατα τη δουλειά σας, δείτε τα κριτήρια παρακάτω.', 'You did not answer about your work. If you recently lost your job, see the criteria below.');
    if (d.emp !== 'lost' && d.emp !== 'unemp_long') {
      return na('unemployment', 'Αφορά όσους έχασαν πρόσφατα τη δουλειά τους ως μισθωτοί.', 'This applies to employees who recently lost their job.');
    }
    const rs = [];
    rs.push(d.miss('resigned')
      ? T('check', 'Δεν απαντήσατε αν παραιτηθήκατε. Η οικειοθελής παραίτηση συνήθως δεν δίνει δικαίωμα επιδότησης.', 'You did not say if you resigned. Voluntary resignation usually does not qualify.')
      : d.resigned
      ? T(false, 'Η οικειοθελής παραίτηση δεν δίνει δικαίωμα επιδότησης.', 'Voluntary resignation does not qualify for the benefit.')
      : T(true, 'Η εργασία έληξε με λήξη σύμβασης ή απόλυση.', 'The job ended through expiry or dismissal.'));
    if (d.days14 === null) rs.push(T('check', 'Χρειάζονται 125 ημέρες ασφάλισης (100 στις οικοδομές) στους 14 μήνες πριν τη λήξη, χωρίς τους 2 τελευταίους.',
      'You need 125 insurance days (100 in construction) in the 14 months before the job ended, excluding the last 2.'));
    else if (d.days14 >= 125) rs.push(T(true, 'Ημέρες ασφάλισης: <0> (απαιτούνται 125 σε 14 μήνες).', 'Insurance days: <0> (125 required in 14 months).', d.days14));
    else rs.push(T('check', 'Ημέρες ασφάλισης: <0>, λιγότερες από 125. Ίσως ισχύει η εναλλακτική: 200 ημέρες στα 2 τελευταία έτη.',
      'Insurance days: <0>, fewer than 125. The alternative may apply: 200 days in the last 2 years.', d.days14));
    rs.push(d.emp === 'lost'
      ? T(true, 'Είστε εντός της προθεσμίας των 60 ημερών για αίτηση.', 'You are within the 60-day window to apply.')
      : T('check', 'Η αίτηση γίνεται έως 60 ημέρες από τη λήξη της σύμβασης. Ελέγξτε αν έχει περάσει η προθεσμία.', 'You apply within 60 days of the contract ending. Check whether the deadline has passed.'));
    rs.push(T(null, 'Πρέπει να είστε άνεργος/η, διαθέσιμος/η για εργασία και εγγεγραμμένος/η στη ΔΥΠΑ.', 'You must be unemployed, available for work and registered with DYPA.'));
    return V(result('unemployment', rs, EST('≈ {0} / μήνα, για 5 έως 12 μήνες', '≈ {0} / month, for 5 to 12 months', 565),
      W('deadline', 'Αίτηση στη ΔΥΠΑ έως 60 ημέρες από τη λήξη της σύμβασης.', 'Apply to DYPA within 60 days of the contract ending.')), { m: 565 });
  }

  function ltu(d) {
    if (d.miss('emp')) return unk('ltu', 'Δεν απαντήσατε για την εργασία σας. Αν τελείωσε το 12μηνο επίδομα ανεργίας, δείτε τα κριτήρια παρακάτω.', 'You did not answer about your work. If your 12-month unemployment benefit has ended, see the criteria below.');
    if (d.emp !== 'unemp_long') return na('ltu', 'Αφορά όσους ολοκλήρωσαν 12 μήνες επιδόματος ανεργίας.', 'This is for people who have used up 12 months of unemployment benefit.');
    const lim = 10000 + 586.08 * d.minors;
    const rs = [T('check', 'Πρέπει να έχετε ολοκληρώσει το 12μηνο επίδομα ανεργίας και να κάνετε αίτηση μέσα σε 2 μήνες από τη λήξη του.', 'You must have used up the 12-month unemployment benefit and apply within 2 months of its end.')];
    rs.push(d.miss('age')
      ? T('check', 'Δεν γράψατε την ηλικία σας. Απαιτούνται 20 έως 66 έτη.', 'You did not give your age. You must be 20 to 66.')
      : d.age >= 20 && d.age <= 66
      ? T(true, 'Ηλικία <0> (απαιτούνται 20 έως 66).', 'Age <0> (20 to 66 required).', d.age)
      : T(false, 'Ηλικία <0>, ενώ απαιτούνται 20 έως 66.', 'Age <0>, but 20 to 66 is required.', d.age));
    rs.push(d.miss('income')
      ? T('check', 'Δεν γράψατε εισόδημα. Το όριο είναι {0} και ανεβαίνει για κάθε ανήλικο παιδί.', 'You did not give your income. The limit is {0} and rises for each child under 18.', 10000)
      : d.income <= lim
      ? T(true, 'Εισόδημα {0} ≤ {1}.', 'Income {0} ≤ {1}.', d.income, lim)
      : d.miss('minors')
      ? T('check', 'Εισόδημα {0}. Το όριο εξαρτάται από τα ανήλικα παιδιά, που δεν γράψατε.', 'Income {0}. The limit depends on children under 18, which you did not fill in.', d.income)
      : T(false, 'Εισόδημα {0}: πάνω από το όριο των {1}.', 'Income {0}: above the {1} limit.', d.income, lim));
    if (!d.miss('cit') && d.cit !== 'gr' && d.cit !== 'eu') rs.push(T('check', 'Οι πηγές αναφέρουν Έλληνες και πολίτες ΕΕ. Ρωτήστε τη ΔΥΠΑ.', 'The sources mention Greek and EU citizens. Ask DYPA.'));
    return result('ltu', rs, EST('{0} / μήνα για 12 μήνες', '{0} / month for 12 months', 200),
      W('open', 'Αίτηση στο gov.gr μέσα σε 2 μήνες από τη λήξη του 12μηνου επιδόματος.', 'Apply on gov.gr within 2 months of the 12-month benefit ending.'));
  }

  const KOT_LIM = [9000, 13500, 15750, 18000, 24750, 27000, 31500];

  function kot(d) {
    const rs = [];
    const lim = KOT_LIM[Math.min(7, d.members) - 1];
    rs.push(d.elec === 'yes'
      ? T(true, 'Η παροχή ρεύματος της κύριας κατοικίας είναι στο όνομα μέλους του νοικοκυριού.', 'The main-home electricity supply is in a household member’s name.')
      : d.elec === 'no'
        ? T(false, 'Η παροχή πρέπει να είναι στο όνομα του δικαιούχου ή του/της συζύγου.', 'The supply must be in the name of the applicant or spouse.')
        : T('check', 'Ελέγξτε ότι η παροχή είναι στο όνομά σας ή του/της συζύγου.', 'Check that the supply is in your or your spouse’s name.'));
    if (d.miss('income') || (d.hh && d.income > lim)) rs.push(under(d, 'income', lim));
    else if (d.income <= lim) rs.push(T(true, 'Εισόδημα {0} ≤ ενδεικτικό όριο {1} για <2> μέλη.', 'Income {0} ≤ indicative limit {1} for <2> members.', d.income, lim, d.members));
    else if (d.income <= lim * 1.25) rs.push(T('check', 'Εισόδημα {0}: λίγο πάνω από το ενδεικτικό όριο {1} για <2> μέλη. Τα όρια έχουν αναπροσαρμοστεί, ελέγξτε στο idika.gr/kot.',
      'Income {0} is slightly above the indicative {1} limit for <2> members. Limits have been revised, so check idika.gr/kot.', d.income, lim, d.members));
    else rs.push(T(false, 'Εισόδημα {0} πάνω από το όριο των {1} για <2> μέλη.', 'Income {0} is above the {1} limit for <2> members.', d.income, lim, d.members));
    const propLim = Math.min(180000, 120000 + 15000 * (d.members - 1));
    rs.push(under(d, 'property', propLim));
    if (d.dis === 'kepa67') rs.push(T(null, 'Με αναπηρία ≥ 67% τα εισοδηματικά όρια είναι υψηλότερα.', 'With a disability of 67% or more, the income limits are higher.'));
    return result('kot', rs, EST('έως 70% έκπτωση στο ρεύμα', 'up to 70% off electricity'),
      W('open', 'Αίτηση στο idika.gr/kot· ανανέωση κάθε χρόνο μετά την εκκαθάριση της δήλωσης.', 'Apply at idika.gr/kot; renew every year after your tax return is processed.'));
  }

  /* ---------- Elderly, disability, students ---------- */

  function elderly(d) {
    if (d.miss('age')) return unk('elderly', 'Δεν γράψατε την ηλικία σας. Το επίδομα ξεκινά από τα 67 έτη.', 'You did not give your age. The allowance starts at 67.');
    if (d.age < 67) return na('elderly', 'Το επίδομα ξεκινά από την ηλικία των 67 ετών.', 'The allowance starts at age 67.');
    const rs = [T(true, 'Ηλικία <0> (απαιτούνται 67).', 'Age <0> (67 required).', d.age)];
    rs.push(d.miss('res')
      ? T('check', 'Δεν γράψατε πόσα έτη ζείτε στην Ελλάδα. Απαιτούνται τουλάχιστον 15.', 'You did not say how long you have lived in Greece. At least 15 years are required.')
      : d.res >= 15
      ? T(true, 'Διαμονή στην Ελλάδα <0> έτη (τουλάχιστον 15).', 'Residence in Greece <0> years (at least 15).', d.res)
      : T(false, 'Διαμονή στην Ελλάδα <0> έτη· απαιτούνται τουλάχιστον 15.', 'Residence in Greece <0> years; at least 15 are required.', d.res));
    const lim = d.married ? 8640 : 4320;
    rs.push(under(d, 'income', lim));
    rs.push(d.miss('pension')
      ? T('check', 'Δεν απαντήσατε αν παίρνετε σύνταξη. Σύνταξη πάνω από το ποσό του επιδόματος αποκλείει τη χορήγηση.', 'You did not say if you receive a pension. A pension above the allowance amount rules it out.')
      : d.pension === 'none'
      ? T(true, 'Δεν λαμβάνετε σύνταξη ή άλλη παροχή.', 'You receive no pension or comparable benefit.')
      : d.pension === 'small'
        ? T('check', 'Η λήψη σύνταξης κάτω από το ποσό του επιδόματος πρέπει να ελεγχθεί στο Κέντρο Κοινότητας.', 'Receiving a pension below the allowance amount must be checked at the Community Centre.')
        : T(false, 'Σύνταξη ή παροχή πάνω από το ποσό του επιδόματος αποκλείει τη χορήγηση.', 'A pension or benefit above the allowance amount rules it out.'));
    const full = 418.95;
    const amt = Math.round(full * Math.min(35, d.res) / 35 * 100) / 100;
    rs.push(T(null, 'Από 1/1/2027 οι παροχές αναπροσαρμόζονται με την αύξηση των συντάξεων (2,9% ανακοινώθηκε)· το ποσό θα αλλάξει.', 'From 1 Jan 2027 benefits are adjusted with the pension increase (2.9% announced), so the amount will change.'));
    return V(result('elderly', rs, d.miss('res') ? EST('έως {0} / μήνα (2026)', 'up to {0} / month (2026 rate)', full) : EST('≈ {0} / μήνα (2026)', '≈ {0} / month (2026 rate)', amt),
      W('open', 'Αίτηση όλο το χρόνο στο Κέντρο Κοινότητας του δήμου σας.', 'Apply any time at your municipality’s Community Centre.')), d.miss('res') ? null : { m: amt });
  }

  function disability(d) {
    if (d.miss('dis')) return unk('disability', 'Δεν απαντήσατε για αναπηρία. Αν σας αφορά, δείτε τα κριτήρια παρακάτω.', 'You did not answer about disability. If it applies to you, see the criteria below.');
    if (d.dis === 'none') return na('disability', 'Δεν δηλώσατε πιστοποιημένη αναπηρία.', 'No certified disability was listed.');
    const rs = [];
    if (d.dis === 'kepa67') rs.push(T(true, 'Υπάρχει πιστοποίηση ΚΕΠΑ με ποσοστό 67% ή πάνω.', 'You have a KEPA certification of 67% or more.'));
    else if (d.dis === 'kepa_lt67') rs.push(T('check', 'Η πιστοποίηση ΚΕΠΑ είναι κάτω του 67%. Ορισμένα προγράμματα απαιτούν ειδικές ιατρικές προϋποθέσεις.', 'Your KEPA certification is below 67%. Some programmes require specific medical conditions.'));
    else rs.push(T('check', 'Χρειάζεται πρώτα πιστοποίηση αναπηρίας μέσω της Εθνικής Πύλης Αναπηρίας (epan.gov.gr).', 'You first need a disability certification through the National Disability Portal (epan.gov.gr).'));
    rs.push(T(null, 'Κάθε πρόγραμμα έχει δικές του ιατρικές και διοικητικές προϋποθέσεις· το ποσοστό από μόνο του δεν αρκεί.', 'Each programme has its own medical and administrative conditions; the percentage alone is not enough.'));
    return result('disability', rs, null,
      W('open', 'Αίτηση όλο το χρόνο στο Κέντρο Κοινότητας ή στην Περιφερειακή Διεύθυνση του ΟΠΕΚΑ· εντός 4 μηνών από το ΓΑΠΑ για αναδρομικά.', 'Apply any time at a Community Centre or OPEKA regional office; within 4 months of the ΓΑΠΑ notice to keep back pay.'),
      'check');
  }

  function student(d) {
    if (d.miss('stu')) return unk('student', 'Δεν απαντήσατε αν σπουδάζει κάποιος σε άλλη πόλη. Αν ναι, δείτε τα κριτήρια παρακάτω.', 'You did not say if someone studies in another city. If so, see the criteria below.');
    if (!d.stu) return na('student', 'Αφορά φοιτητές που νοικιάζουν σπίτι σε άλλη πόλη από την οικογενειακή κατοικία.', 'This is for students renting a home in a different city from the family home.');
    const rs = [];
    const lim = 30000 + 3000 * Math.max(0, d.kids - 1);
    rs.push(under(d, 'income', lim));
    rs.push(!d.miss('cit') && (d.cit === 'gr' || d.cit === 'eu')
      ? T(true, 'Έλληνας ή πολίτης ΕΕ.', 'Greek or EU citizen.')
      : T('check', 'Το επίδομα αναφέρεται σε Έλληνες και πολίτες ΕΕ· ελέγξτε την ετήσια εγκύκλιο.', 'The allowance refers to Greek and EU citizens; check the annual circular.'));
    rs.push(T(null, 'Μίσθωση τουλάχιστον 6 μηνών· επιτυχία στο ήμισυ των μαθημάτων· ταυτότητα φοιτητή σε ισχύ.', 'A lease of at least 6 months; at least half the courses passed; a valid student ID.'));
    const other = d.stuLoc === 'other';
    const amt = other && d.stuShare ? 2500 : other || d.stuShare ? 2000 : 1500;
    return V(result('student', rs, d.miss('stuLoc') || d.miss('stuShare') ? EST('{0} έως {1} τον χρόνο', '{0} to {1} a year', 1500, 2500) : EST('{0} τον χρόνο (ενδεικτικά)', '{0} a year (indicative)', amt),
      W('closed', 'Αιτήσεις κάθε χρόνο 1–30 Ιουνίου (το 2026 έκλεισαν 31/7). Επόμενη ευκαιρία: Ιούνιος 2027.', 'Applications run each year in June (the 2026 round closed on 31 July). Next window: June 2027.')), d.miss('stuLoc') || d.miss('stuShare') ? null : { y: amt });
  }

  const ORDER = ['a21', 'birth', 'maternity', 'protection', 'housing', 'rent', 'heating', 'eee', 'unemployment', 'ltu', 'kot', 'elderly', 'disability', 'student'];
  const RANK = { likely: 0, check: 1, unk: 2, no: 3, na: 4 };

  function evaluate(answers) {
    const d = derive(answers || {});
    const map = {
      a21: a21, birth: birth, maternity: maternity, protection: protection, housing: housing, rent: rentRefund,
      heating: heating, eee: eee, unemployment: unemployment, ltu: ltu, kot: kot, elderly: elderly, disability: disability, student: student,
    };
    const results = ORDER.map(id => map[id](d));
    results.sort((x, y) => (RANK[x.status] - RANK[y.status]) || (ORDER.indexOf(x.id) - ORDER.indexOf(y.id)));
    return { d, results };
  }

  // Benefits without a full check: shown under "see also" when an answer points to them.
  const HINTS = {
    nursery: [d => d.minors > 0 && !(d.minors < 3 && !d.miss('income') && d.income > 37000), 'Έχετε παιδί έως 4 ετών; Το voucher πληρώνει τον παιδικό σταθμό.', 'Do you have a child up to 4? The voucher pays for the nursery.'],
    parental: [d => d.minors > 0 && (d.emp === 'employee' || d.mom === 'employee'), 'Για εργαζόμενους γονείς με παιδί έως 8 ετών.', 'For working parents of a child up to 8.'],
    youthpass: [d => (!d.miss('age') && d.age >= 17 && d.age <= 19) || d.students > 0, 'Για όσους κλείνουν τα 18 ή τα 19.', 'For anyone turning 18 or 19.'],
    mountain: [d => !d.miss('income') && d.income <= 4700 && (d.kids > 0 || d.married), 'Αν ζείτε μόνιμα σε ορεινή ή μειονεκτική περιοχή.', 'If you live permanently in a mountain or disadvantaged area.'],
    selfaid: [d => d.emp === 'lost' || d.emp === 'unemp_long', 'Αν είχατε δική σας επιχείρηση ή δουλεύατε ως ελεύθερος επαγγελματίας.', 'If you had your own business or were self-employed.'],
    seasonal: [d => d.emp === 'lost' || d.emp === 'unemp_long' || d.emp === 'employee', 'Αν δουλεύετε σε εποχικό επάγγελμα, όπως οικοδομή ή τουρισμός.', 'If you work in a seasonal job such as construction or tourism.'],
    sickness: [d => d.emp === 'employee', 'Αν λείψατε από τη δουλειά λόγω ασθένειας.', 'If you missed work because of illness.'],
    pension: [d => d.emp === 'retired', 'Για συνταξιούχους, κάθε Νοέμβριο.', 'For pensioners, every November.'],
    public: [d => d.emp === 'employee', 'Αν εργάζεστε στο Δημόσιο.', 'If you work in the public sector.'],
  };
  const also = answers => { const d = derive(answers || {}); return Object.keys(HINTS).filter(id => HINTS[id][0](d)).map(id => ({ id, el: HINTS[id][1], en: HINTS[id][2] })); };
  const covers = id => ORDER.includes(id) || !!HINTS[id];

  // Which unanswered question would settle the most? Tries typical answers and counts what is still open.
  const TRY = {
    age: [25, 45, 66, 70], cit: ['gr', 'third'], res: [3, 8, 13, 40], marital: ['single', 'married'], adults: [1, 2, 3], minors: [0, 1, 2, 3], students: [0, 1],
    baby: ['none', 'pregnant', 'b0_3', 'b3_8'], mom: ['employee', 'self', 'other'], ins2y: [80, 150, 250], dis: ['none', 'kepa67', 'pending'], tax: ['yes', 'no'],
    income: [2000, 8000, 14000, 22000, 40000], income6: [500, 2500, 6000], property: [0, 100000, 160000, 300000], deposits: [0, 4000, 12000, 40000], cars: [1, 3], carsHigh: ['no', 'yes'], luxury: ['no', 'yes'],
    housing: ['rent', 'own', 'free'], lease: ['yes', 'no'], relLandlord: ['no', 'yes'], elec: ['yes', 'no'], heating: ['oil', 'gas', 'none'], stu: ['no', 'yes'],
    emp: ['employee', 'lost', 'unemp_long', 'retired'], days14: [80, 150], resigned: ['no', 'yes'], pension: ['none', 'large'],
  };
  const isOpen = x => (x.status === 'unk' ? 3 : x.status === 'check' ? Math.max(1, x.reasons.filter(y => y.ok === 'check').length) : 0);
  function openness(a, only) { return evaluate(a).results.reduce((n, x) => n + (only && !only.includes(x.id) ? 0 : isOpen(x)), 0); }
  const blank = (a, k) => a[k] === undefined || a[k] === '' || a[k] === 'skip' || a[k] === null;
  function gain(a, k, only) {
    if (k === 'rent') { // changes only the amounts
      return a.housing === 'rent' && evaluate(a).results.some(x => (x.id === 'housing' || x.id === 'rent') && (!only || only.includes(x.id)) && (x.status === 'likely' || x.status === 'check')) ? 1 : 0;
    }
    if (!TRY[k]) return 0;
    const now = openness(a, only), after = TRY[k].map(v => openness(Object.assign({}, a, { [k]: String(v) }), only));
    return now - after.reduce((x, y) => x + y, 0) / after.length;
  }
  const missing = (a, id) => Object.keys(TRY).filter(k => blank(a, k) && gain(a, k, [id]) > 0.2);

  const api = { evaluate, derive, scale, ORDER, also, covers, gain, missing, blank };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Engine = api;
})(typeof window !== 'undefined' ? window : globalThis);
