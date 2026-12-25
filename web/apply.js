/* Applications: what each benefit asks for, the details the visitor fills in, and the papers made from them.
 * Pure data and functions, shared by the page and the tests. Nothing here stores or sends anything:
 * the details live in the page's memory only and are gone when it closes. */
(function (root) {
  'use strict';
  const L = (el, en) => ({ el, en });
  const plain = s => String(s == null ? '' : s).trim();
  const digits = s => plain(s).replace(/\D/g, '');

  // ---------- Checks. Each returns '' when fine, or the key of a message in ERR ----------
  const ERR = {
    afmLen: L('Το ΑΦΜ έχει 9 ψηφία.', 'A tax number has 9 digits.'),
    afmSum: L('Κάποιο ψηφίο δεν είναι σωστό. Συγκρίνετε το ΑΦΜ με το χαρτί σας.', 'A digit is wrong. Compare the tax number with your paper.'),
    amkaLen: L('Ο ΑΜΚΑ έχει 11 ψηφία.', 'An AMKA has 11 digits.'),
    amkaDate: L('Τα πρώτα 6 ψηφία του ΑΜΚΑ είναι η ημερομηνία γέννησης: ημέρα, μήνας, έτος. Ελέγξτε τα.', 'The first 6 digits of an AMKA are the date of birth: day, month, year. Please check them.'),
    amkaSum: L('Κάποιο ψηφίο δεν είναι σωστό. Συγκρίνετε τον ΑΜΚΑ με το χαρτί σας.', 'A digit is wrong. Compare the AMKA with your paper.'),
    amkaBirth: L('Ο ΑΜΚΑ δεν ταιριάζει με την ημερομηνία γέννησης που γράψατε. Δείτε ποιο από τα δύο έχει λάθος.', 'The AMKA does not match the date of birth you wrote. See which of the two is wrong.'),
    ibanGr: L('Ο IBAN πρέπει να είναι ελληνικός και να ξεκινά με GR.', 'The IBAN must be Greek and start with GR.'),
    ibanLen: L('Ο ελληνικός IBAN έχει 27 χαρακτήρες: GR και 25 ψηφία.', 'A Greek IBAN has 27 characters: GR and 25 digits.'),
    ibanSum: L('Κάποιο ψηφίο δεν είναι σωστό. Συγκρίνετε τον IBAN με το βιβλιάριο ή την εφαρμογή της τράπεζας.', 'A digit is wrong. Compare the IBAN with your bank book or banking app.'),
    mobile: L('Γράψτε κινητό με 10 ψηφία που ξεκινά από 69. Ο φορέας στέλνει εκεί μηνύματα.', 'Write a 10-digit mobile number starting with 69. The agency sends messages to it.'),
    email: L('Το email δεν φαίνεται πλήρες. Ελέγξτε το.', 'The email does not look complete. Please check it.'),
    emailEnd: L('Μήπως το τέλος του email έχει λάθος; Συνήθως είναι .com ή .gr.', 'Could the end of the email be wrong? It is usually .com or .gr.'),
    zip: L('Ο ταχυδρομικός κώδικας έχει 5 ψηφία.', 'A postcode has 5 digits.'),
    date: L('Γράψτε την ημερομηνία ως ημέρα/μήνας/έτος, π.χ. 05/03/1980.', 'Write the date as day/month/year, for example 05/03/1980.'),
  };
  const day = v => { const m = /^(\d{1,2})[\/.\- ](\d{1,2})[\/.\- ](\d{4})$/.exec(plain(v)); if (!m) return null; const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])); return d.getUTCDate() === +m[1] && d.getUTCMonth() === +m[2] - 1 && +m[3] >= 1900 && +m[3] <= 2100 ? d : null; };
  const ibanOf = v => plain(v).replace(/[\s.\-]/g, '').toUpperCase().replace(/Γ/g, 'G').replace(/Ρ/g, 'R');
  const luhn = d => { let s = 0; for (let i = 0; i < d.length; i++) { let x = +d[d.length - 1 - i]; if (i % 2) { x *= 2; if (x > 9) x -= 9; } s += x; } return s % 10 === 0; };
  const CHECK = {
    afm(v) { const d = digits(v); if (d.length !== 9) return 'afmLen'; let s = 0; for (let i = 0; i < 8; i++) s += d[i] * Math.pow(2, 8 - i); return +d > 0 && s % 11 % 10 === +d[8] ? '' : 'afmSum'; },
    amka(v, birth) {
      const d = digits(v); if (d.length !== 11) return 'amkaLen';
      if (+d.slice(0, 2) < 1 || +d.slice(0, 2) > 31 || +d.slice(2, 4) < 1 || +d.slice(2, 4) > 12) return 'amkaDate';
      if (!luhn(d)) return 'amkaSum';
      const b = birth && day(birth); if (b && d.slice(0, 6) !== [b.getUTCDate(), b.getUTCMonth() + 1, b.getUTCFullYear() % 100].map(x => String(x).padStart(2, '0')).join('')) return 'amkaBirth';
      return '';
    },
    iban(v) {
      const s = ibanOf(v); if (!/^GR/.test(s)) return 'ibanGr'; if (!/^GR\d{25}$/.test(s)) return 'ibanLen';
      let r = 0; for (const c of (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, x => x.charCodeAt(0) - 55)) r = (r * 10 + +c) % 97; return r === 1 ? '' : 'ibanSum';
    },
    mobile(v) { return /^69\d{8}$/.test(digits(v).replace(/^(0030|30)(?=69)/, '')) ? '' : 'mobile'; },
    email(v) { const s = plain(v); return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? 'email' : /\.(comm|con|cmo|ocm|vom|grr|gt)$/i.test(s) || /@(gmial|gmal|gamil|gmai|hotmal|yaho)\./i.test(s) ? 'emailEnd' : ''; },
    zip(v) { return digits(v).length === 5 ? '' : 'zip'; },
    date(v) { return day(v) ? '' : 'date'; },
  };
  // How a value is written on the papers and copied to the official form.
  const FORMAT = {
    afm: digits, amka: digits, zip: digits, iban: v => ibanOf(v).replace(/(.{4})(?=.)/g, '$1 '), mobile: v => digits(v).replace(/^(0030|30)(?=69)/, ''),
    date: v => { const d = day(v); return d ? [d.getUTCDate(), d.getUTCMonth() + 1].map(x => String(x).padStart(2, '0')).join('/') + '/' + d.getUTCFullYear() : plain(v); },
    eur: v => (plain(v) ? plain(v) + ' €' : ''), pct: v => (plain(v) ? digits(v) + '%' : ''),
  };
  const show = (type, v) => (plain(v) ? (FORMAT[type] ? FORMAT[type](v) : plain(v)) : '');

  // ---------- Fields. t = kind of value, ac = browser autofill, g = label on the papers (always Greek), w = share of the row ----------
  const AFM = L('9 ψηφία. Το βρίσκετε στο εκκαθαριστικό της εφορίας.', '9 digits. You will find it on your tax notice.');
  const AMKA = L('11 ψηφία. Τα πρώτα 6 είναι η ημερομηνία γέννησης. Τον βρίσκετε στο amka.gr ή σε ΚΕΠ.', '11 digits. The first 6 are the date of birth. You can find it at amka.gr or at a KEP.');
  const FIELD = {
    last: { l: L('Επώνυμο', 'Surname'), ac: 'family-name', x: L('Όπως γράφεται στην ταυτότητα.', 'As written on the ID card.') },
    first: { l: L('Όνομα', 'First name'), ac: 'given-name' },
    father: { l: L('Όνομα πατέρα', 'Father’s name') },
    mother: { l: L('Όνομα μητέρας', 'Mother’s name') },
    birth: { l: L('Ημερομηνία γέννησης', 'Date of birth'), t: 'date' },
    birthplace: { l: L('Τόπος γέννησης', 'Place of birth') },
    idno: { l: L('Αριθμός ταυτότητας ή διαβατηρίου', 'ID card or passport number') },
    afm: { l: L('ΑΦΜ', 'Tax number (ΑΦΜ)'), t: 'afm', x: AFM },
    amka: { l: L('ΑΜΚΑ', 'Social security number (ΑΜΚΑ)'), t: 'amka', x: AMKA },
    mobile: { l: L('Κινητό', 'Mobile phone'), t: 'mobile', ac: 'tel-national' },
    email: { l: L('Email', 'Email'), t: 'email', ac: 'email' },
    iban: { l: L('IBAN', 'IBAN'), t: 'iban', w: 1, x: L('Ο αριθμός του λογαριασμού όπου θα μπαίνουν τα χρήματα. Ξεκινά με GR. Τον βρίσκετε στο βιβλιάριο ή στην εφαρμογή της τράπεζας. Το όνομά σας πρέπει να είναι στον λογαριασμό.', 'The account where the money will be paid. It starts with GR. You will find it in your bank book or banking app. Your name must be on the account.') },
    street: { l: L('Οδός', 'Street'), ac: 'address-line1' },
    streetno: { l: L('Αριθμός', 'Number'), n: 1 },
    zip: { l: L('Ταχυδρομικός κώδικας', 'Postcode'), t: 'zip', ac: 'postal-code' },
    city: { l: L('Πόλη ή χωριό και δήμος', 'Town and municipality'), ac: 'address-level2' },
    leaseno: { l: L('Αριθμός δήλωσης μισθωτηρίου', 'Lease declaration number'), n: 1, x: L('Είναι ο αριθμός που πήρε το μισθωτήριο όταν δηλώθηκε ηλεκτρονικά. Τον βλέπετε στο myAADE, στις μισθώσεις, ή τον ζητάτε από τον ιδιοκτήτη.', 'The number the lease got when it was declared online. You can see it in myAADE under leases, or ask your landlord.') },
    rent: { l: L('Μηνιαίο ενοίκιο', 'Monthly rent'), t: 'eur', n: 1 },
    supply: { l: L('Αριθμός παροχής ρεύματος', 'Electricity supply number'), n: 1, x: L('Είναι στην πρώτη σελίδα του λογαριασμού ρεύματος.', 'It is on the first page of your electricity bill.') },
    slast: { l: L('Επώνυμο', 'Surname') }, sfirst: { l: L('Όνομα', 'First name') }, safm: { l: L('ΑΦΜ', 'Tax number (ΑΦΜ)'), t: 'afm', x: AFM }, samka: { l: L('ΑΜΚΑ', 'Social security number (ΑΜΚΑ)'), t: 'amka', x: AMKA },
    emp: { l: L('Επωνυμία εργοδότη', 'Employer’s name') },
    empafm: { l: L('ΑΦΜ εργοδότη', 'Employer’s tax number'), t: 'afm', x: L('Είναι γραμμένο στην απόδειξη μισθοδοσίας σας.', 'It is printed on your payslip.') },
    endwork: { l: L('Τελευταία ημέρα εργασίας', 'Last day of work'), t: 'date' },
    end12: { l: L('Τελευταία ημέρα του 12μηνου επιδόματος', 'Last day of the 12-month benefit'), t: 'date' },
    due: { l: L('Πιθανή ημερομηνία τοκετού', 'Expected date of birth'), t: 'date', x: L('Τη γράφει η ηλεκτρονική βεβαίωση του γιατρού.', 'It is on the doctor’s electronic certificate.') },
    babyb: { l: L('Ημερομηνία γέννησης του παιδιού', 'The child’s date of birth'), t: 'date' },
    babyw: { l: L('Μαιευτήριο ή τόπος γέννησης του παιδιού', 'Hospital or place of the birth') },
    leavefrom: { l: L('Η άδεια αρχίζει', 'The leave starts'), t: 'date' }, leaveto: { l: L('Η άδεια τελειώνει', 'The leave ends'), t: 'date' },
    sickfrom: { l: L('Πρώτη ημέρα ασθένειας', 'First day of illness'), t: 'date' }, sickto: { l: L('Τελευταία ημέρα ασθένειας', 'Last day of illness'), t: 'date' },
    sickcode: { l: L('Κωδικός ηλεκτρονικής γνωμάτευσης', 'Code of the electronic medical note'), n: 1, x: L('Τον δίνει ο γιατρός όταν γράφει τη γνωμάτευση ηλεκτρονικά. Αν είναι χειρόγραφη, αφήστε το κενό.', 'The doctor gives it when the note is issued electronically. If it is handwritten, leave this blank.') },
    uni: { l: L('Σχολή ή πανεπιστήμιο', 'School or university') }, dept: { l: L('Τμήμα', 'Department') }, acid: { l: L('Αριθμός ακαδημαϊκής ταυτότητας', 'Academic ID number'), n: 1 },
    dname: { l: L('Ονοματεπώνυμο θανόντος ή θανούσας', 'Name of the deceased') }, damka: { l: L('ΑΜΚΑ θανόντος ή θανούσας', 'AMKA of the deceased'), t: 'amka' }, ddate: { l: L('Ημερομηνία θανάτου', 'Date of death'), t: 'date' },
    biz: { l: L('Επάγγελμα ή επιχείρηση που σταμάτησε', 'Occupation or business that stopped') }, bizclose: { l: L('Ημερομηνία διακοπής', 'Date it stopped'), t: 'date' },
    kepapct: { l: L('Ποσοστό αναπηρίας', 'Disability percentage'), t: 'pct', n: 1 }, kepato: { l: L('Η πιστοποίηση ισχύει έως', 'The certificate is valid until'), x: L('Γράψτε την ημερομηνία ή «επ’ αόριστον».', 'Write the date, or that it has no end date.') },
    dno: { l: L('Αριθμός απόφασης', 'Decision number'), n: 1 }, ddec: { l: L('Ημερομηνία απόφασης', 'Date of the decision'), t: 'date' },
    occ: { l: L('Κλάδος ή ειδικότητα εργασίας', 'Line of work') },
    // people in lists
    name: { l: L('Ονοματεπώνυμο', 'Full name') }, rel: { l: L('Συγγένεια με εσάς', 'Relation to you') }, school: { l: L('Σχολείο ή σχολή', 'School') },
    // someone who goes for you, or hosts you
    rname: { l: L('Ονοματεπώνυμο', 'Full name') }, rfather: { l: L('Όνομα πατέρα', 'Father’s name') }, rid: { l: L('Αριθμός ταυτότητας', 'ID number') }, rafm: { l: L('ΑΦΜ', 'Tax number (ΑΦΜ)'), t: 'afm', x: AFM },
    since: { l: L('Από πότε σας φιλοξενεί', 'Hosting you since'), t: 'date' },
  };
  const GROUP = {
    me: { t: L('Εσείς', 'You'), g: 'Στοιχεία αιτούντος / αιτούσας', f: ['last', 'first', 'father', 'birth', 'afm', 'amka'] },
    idc: { t: L('Ταυτότητα', 'ID'), g: 'Ταυτότητα', f: ['idno', 'mother', 'birthplace'] },
    contact: { t: L('Επικοινωνία', 'Contact'), g: 'Επικοινωνία', f: ['mobile', 'email'] },
    bank: { t: L('Πληρωμή', 'Payment'), g: 'Λογαριασμός πληρωμής', f: ['iban'] },
    home: { t: L('Κατοικία', 'Home'), g: 'Κατοικία', f: ['street', 'streetno', 'zip', 'city'] },
    spouse: { t: L('Σύζυγος ή σύντροφος', 'Spouse or partner'), g: 'Σύζυγος / σύντροφος', f: ['slast', 'sfirst', 'safm', 'samka'], if: c => c.marital !== 'single' },
    kids: { t: L('Παιδιά', 'Children'), g: 'Παιδιά', rows: ['name', 'birth', 'amka'], one: L('Παιδί', 'Child'), add: L('Προσθήκη παιδιού', 'Add a child') },
    pupils: { t: L('Παιδιά', 'Children'), g: 'Παιδιά', key: 'kids', rows: ['name', 'birth', 'amka', 'school'], one: L('Παιδί', 'Child'), add: L('Προσθήκη παιδιού', 'Add a child') },
    members: { t: L('Όσοι μένουν μαζί σας', 'People who live with you'), g: 'Μέλη νοικοκυριού', rows: ['name', 'rel', 'birth', 'amka'], one: L('Άτομο', 'Person'), add: L('Προσθήκη ατόμου', 'Add a person') },
  };

  // ---------- What is needed. by: you (default), other (somebody else does it), auto (the service finds it) ----------
  const N = {
    taxis: { l: L('Κωδικοί Taxisnet', 'Taxisnet codes'), x: L('Είναι οι κωδικοί που βάζετε για τη φορολογική δήλωση. Τους χρειάζεστε μόνο στην επίσημη σελίδα. Εδώ μην τους γράψετε. Αν δεν έχετε, τους βγάζετε από το myAADE.', 'The codes you use for your tax return. You need them only on the official page. Never write them here. If you have none, get them from myAADE.') },
    iban: { l: L('IBAN', 'IBAN'), x: FIELD.iban.x },
    iban1: { l: L('IBAN όπου είστε ο πρώτος δικαιούχος', 'An IBAN where you are the first holder'), x: L('Το όνομά σας πρέπει να είναι πρώτο στον λογαριασμό. Το βλέπετε στο βιβλιάριο.', 'Your name must come first on the account. You can see this in the bank book.') },
    nums: { l: L('ΑΦΜ και ΑΜΚΑ', 'Tax number and AMKA'), x: L('Το ΑΦΜ είναι στο εκκαθαριστικό της εφορίας. Τον ΑΜΚΑ τον βρίσκετε στο amka.gr ή σε ΚΕΠ.', 'The tax number is on your tax notice. You can find the AMKA at amka.gr or at a KEP.') },
    contact: { l: L('Κινητό και email', 'Mobile phone and email') },
    e1: { l: L('Φορολογική δήλωση που έχει εκκαθαριστεί', 'A tax return that has been processed'), x: L('Αν δεν έχετε κάνει δήλωση, κάντε την πρώτα, ακόμη κι αν δεν έχετε εισόδημα. Οι υπηρεσίες διαβάζουν από εκεί τα εισοδήματα.', 'If you have not filed one, do that first, even with no income. The services read your income from it.') },
    id: { l: L('Ταυτότητα ή διαβατήριο', 'ID card or passport') },
    lease: { if: L('Αν νοικιάζετε', 'If you rent'), l: L('Μισθωτήριο δηλωμένο ηλεκτρονικά', 'A lease declared online'), x: L('Το δηλώνει ο ιδιοκτήτης και το αποδέχεστε εσείς στο myAADE.', 'The landlord declares it and you accept it in myAADE.') },
    bill: { l: L('Πρόσφατος λογαριασμός ρεύματος', 'A recent electricity bill') },
    emp: { l: L('ΑΦΜ του εργοδότη σας', 'Your employer’s tax number'), x: FIELD.empafm.x },
    family: { by: 'auto', l: L('Πιστοποιητικό οικογενειακής κατάστασης', 'Family status certificate') },
  };
  const n = (l, o) => Object.assign({ l }, o);
  const YOU = { by: 'you' }, OTHER = { by: 'other' }, AUTO = { by: 'auto' };
  const M = p => encodeURI('https://mitos.gov.gr/index.php/ΔΔ:' + p);

  // ---------- Per benefit. way: web, kep, kk (Community Centre), dypa, opeka, post, live. src = where the official list is; full = we have read it whole.
  // wait = months until the decision, as the official page gives them; again = months until a new application is needed; appeal = a special rule for objections ----------
  const PLAN = {
    a21: { way: ['web'], src: M('Επίδομα_παιδιού'), need: [N.taxis, N.e1, N.iban, N.contact, n(L('Σχολείο κάθε παιδιού', 'Each child’s school')), n(L('Συναίνεση του άλλου γονέα', 'The other parent’s consent'), { by: 'other', if: L('Αν είστε παντρεμένοι', 'If you are married'), x: L('Μπαίνει στην ίδια πλατφόρμα με τους δικούς του κωδικούς Taxisnet και πατά «Συναίνεση».', 'They log in to the same platform with their own Taxisnet codes and press consent.') }), n(L('ΑΜΚΑ των παιδιών και εισόδημα της οικογένειας', 'The children’s AMKA and the family income'), AUTO)], ask: ['me', 'contact', 'bank', 'spouse', 'pupils'] },
    birth: { way: ['web', 'kk'], src: 'https://www.gov.gr/org/opeka/gennese/epidoma-genneses', full: true, need: [N.taxis, N.nums, N.iban, N.contact, n(L('Ληξιαρχική πράξη γέννησης', 'Birth record'), AUTO)], ask: ['me', 'contact', 'bank'], more: ['babyb', 'babyw'], tip: L('Την αίτηση την κάνει η μητέρα ή όποιος έχει μόνος του την επιμέλεια. Αν την κάνατε ήδη στο μαιευτήριο, δεν χρειάζεται άλλη.', 'The mother applies, or whoever has sole custody. If you already applied at the hospital, you do not need to apply again.') },
    maternity: { appeal: L('Για το επίδομα μητρότητας η ένσταση γίνεται μέσα σε 30 ημέρες από την ημέρα που πήρατε την απόφαση.', 'For the maternity allowance, an objection must be filed within 30 days of the day you received the decision.'), way: ['web', 'live'], src: M('Επίδομα_μητρότητας'), full: true, need: [N.taxis, N.iban, n(L('Ηλεκτρονική βεβαίωση με την πιθανή ημερομηνία τοκετού', 'Electronic certificate with the expected date of birth'), { by: 'other', x: L('Την εκδίδει ο γυναικολόγος σας στο σύστημα συνταγογράφησης.', 'Your gynaecologist issues it in the prescription system.') }), n(L('Βεβαίωση ότι δεν εργάζεστε το διάστημα αυτό', 'Confirmation that you are off work'), { by: 'other', x: L('Ο e-ΕΦΚΑ στέλνει μήνυμα στον εργοδότη και εκείνος έχει 15 ημέρες να απαντήσει. Θυμίστε του το.', 'e-EFKA messages your employer, who has 15 days to answer. Remind them.') }), n(L('Ληξιαρχική πράξη γέννησης', 'Birth record'), AUTO)], ask: ['me', 'contact', 'bank'], more: ['due', 'babyb', 'emp', 'empafm'] },
    protection: { wait: 3, way: ['web', 'kep'], src: M('Ειδική_Παροχή_Προστασίας_Μητρότητας'), need: [N.taxis, N.iban1, N.emp, n(L('Έγκριση της ειδικής άδειας', 'Approval of the special leave'), { by: 'other', x: L('Τη ζητάτε από τον εργοδότη σας πριν κάνετε την αίτηση.', 'Ask your employer for it before you apply.') })], ask: ['me', 'contact', 'bank'], more: ['babyb', 'emp', 'empafm', 'leavefrom'] },
    housing: { way: ['web'], src: 'https://www.gov.gr/org/opeka/epidomata/epidoma-stegases', need: [N.taxis, N.nums, n(L('Μισθωτήριο δηλωμένο ηλεκτρονικά και ο αριθμός του', 'A lease declared online, and its number'), { x: FIELD.leaseno.x }), n(L('Αριθμός παροχής ρεύματος', 'Electricity supply number'), { x: FIELD.supply.x }), N.iban, N.contact, N.e1], ask: ['me', 'contact', 'bank', 'home'], more: ['leaseno', 'rent', 'supply'], tail: ['members'], again: 6 },
    rent: { auto: true, src: 'https://www.aade.gr/', need: [n(L('Σωστός IBAN στο myAADE', 'The right IBAN in myAADE'), { x: L('Μπείτε στο myAADE και δείτε στα στοιχεία σας αν ο λογαριασμός είναι ενεργός και στο όνομά σας.', 'Log in to myAADE and check in your details that the account is active and in your name.') }), n(L('Μισθωτήριο δηλωμένο ηλεκτρονικά', 'A lease declared online'), { x: N.lease.x }), n(L('Το ενοίκιο γραμμένο στη φορολογική σας δήλωση (Ε1)', 'The rent written in your tax return (E1)'))] },
    heating: { way: ['web'], src: 'https://www.aade.gr/epidoma-thermansis-mythermansi', need: [N.taxis, N.iban, N.e1, n(L('Αποδείξεις αγοράς καυσίμου', 'Receipts for the fuel you buy'), { x: L('Κρατήστε τις όλες. Αν έχετε ήδη κάνει αίτηση, τις καταχωρίζετε στην ίδια σελίδα.', 'Keep them all. If you have already applied, you enter them on the same page.') }), n(L('Αριθμός παροχής ρεύματος', 'Electricity supply number'), { x: FIELD.supply.x })], ask: ['me', 'contact', 'bank', 'home'], more: ['leaseno', 'supply'] },
    eee: { way: ['web', 'kk'], src: M('Ελάχιστο_Εγγυημένο_Εισόδημα_Κ3'), full: true, need: [N.taxis, N.nums, N.iban, N.contact, N.bill, n(L('Φορολογική δήλωση Ε1 όλων των ενηλίκων', 'Tax return E1 of every adult')), n(L('Έντυπο συναίνεσης με γνήσιο υπογραφής', 'Consent form with certified signatures'), { x: L('Το υπογράφουν όλοι οι ενήλικες του σπιτιού. Το δίνει το Κέντρο Κοινότητας και η υπογραφή επικυρώνεται δωρεάν σε ΚΕΠ.', 'Every adult at home signs it. The Community Centre hands it out and a KEP certifies the signatures for free.') }), N.lease, n(L('Ε9', 'E9 property declaration'), { if: L('Αν το σπίτι είναι δικό σας', 'If you own your home') }), n(L('Αίτηση διαζυγίου και απόδειξη ότι μένετε χωριστά', 'Divorce petition and proof that you live apart'), { if: L('Αν είστε σε διάσταση', 'If you are separated') })], ask: ['me', 'contact', 'bank', 'home'], more: ['leaseno', 'rent', 'supply'], tail: ['members'], tip: L('Αν η πλατφόρμα γράψει «Επισημάνσεις Αίτησης», πηγαίνετε τα δικαιολογητικά που αναφέρει στο Κέντρο Κοινότητας του δήμου σας.', 'If the platform shows application remarks, take the documents it lists to your municipality’s Community Centre.') },
    unemployment: { wait: 3, way: ['web', 'dypa'], src: M('Τακτική_Επιδότηση_Ανεργίας'), full: true, need: [n(L('Κάρτα ανεργίας', 'Unemployment card'), { x: L('Τη βγάζετε πρώτη, στις ηλεκτρονικές υπηρεσίες της ΔΥΠΑ, με κωδικούς Taxisnet. Χωρίς αυτήν δεν γίνεται η αίτηση.', 'Get this first, from DYPA’s online services with your Taxisnet codes. You cannot apply without it.') }), N.taxis, N.iban1, n(L('Απόδειξη ασφάλισης υγείας για όσους συντηρείτε', 'Proof of health cover for your dependants'), { if: L('Αν έχετε σύζυγο ή παιδιά που συντηρείτε', 'If you support a spouse or children'), x: L('Για την προσαύξηση 10% για κάθε άτομο. Συνήθως τη βρίσκει μόνη της η υπηρεσία.', 'For the 10% increase per person. The service usually finds it by itself.') }), n(L('Χαρτί απόλυσης ή λήξης σύμβασης', 'Dismissal or end-of-contract form'), AUTO), n(L('Ένσημα', 'Insurance days'), AUTO)], ask: ['me', 'contact', 'bank'], more: ['emp', 'empafm', 'endwork'], tail: ['members'] },
    kot: { way: ['web'], src: 'https://www.idika.gr/kot/', need: [N.taxis, N.nums, n(L('Αριθμός παροχής ρεύματος', 'Electricity supply number'), { x: FIELD.supply.x }), N.e1], ask: ['me', 'contact', 'home'], more: ['supply'], tail: ['members'], again: 12 },
    elderly: { wait: 6, way: ['kk', 'post'], paper: true, src: M('Χορήγηση_επιδόματος_κοινωνικής_αλληλεγγύης_ανασφαλίστων_υπερηλίκων'), full: true, need: [N.id, N.nums, N.iban, n(L('Υπεύθυνη δήλωση', 'Solemn declaration'), { made: true, x: L('Τη γράφουμε εδώ, στο τρίτο βήμα.', 'We prepare it here, in step three.') }), n(L('Φορολογική δήλωση Ε1 και εκκαθαριστικό του προηγούμενου έτους', 'Last year’s tax return E1 and tax notice')), n(L('Τελευταίο εκκαθαριστικό ΕΝΦΙΑ', 'Latest ENFIA property tax notice')), n(L('Απόδειξη ότι μένετε μόνιμα στην Ελλάδα', 'Proof that you live permanently in Greece'), { x: L('Αρκεί κάποιο από αυτά: βεβαίωση του δήμου, Ε1 ή Ε9, μισθωτήριο, λογαριασμοί ρεύματος, νερού ή τηλεφώνου.', 'Any of these: a certificate from the municipality, E1 or E9, a lease, or electricity, water or phone bills.') }), n(L('Βεβαίωση για τη σύνταξη του συζύγου', 'Statement about your spouse’s pension'), { if: L('Αν είστε παντρεμένοι', 'If you are married'), x: L('Γράφει από πότε παίρνει σύνταξη και πόσα τον μήνα. Χρειάζεται και η ταυτότητά του.', 'It says since when they receive a pension and how much a month. Their ID is needed too.') }), n(L('Ληξιαρχική πράξη θανάτου και βεβαίωση για σύνταξη χηρείας', 'Death certificate and a statement about a widow’s pension'), { if: L('Αν ο σύζυγος έχει πεθάνει', 'If your spouse has died') }), n(L('Βεβαίωση από ασφαλιστικό φορέα του εξωτερικού', 'Statement from a foreign insurance body'), { if: L('Αν ζήσατε ή δουλέψατε στο εξωτερικό', 'If you lived or worked abroad'), x: L('Γράφει αν παίρνετε σύνταξη από εκεί. Χρειάζεται επίσημη μετάφραση.', 'It says whether you receive a pension from there. It needs an official translation.') }), n(L('Δήλωση φιλοξενίας, με το Ε1 όποιου σας φιλοξενεί', 'Hosting declaration, with your host’s E1'), { made: true, if: L('Αν μένετε σε άλλον', 'If you stay with someone'), x: L('Τη δήλωση τη γράφουμε εδώ. Την υπογράφει όποιος σας φιλοξενεί, με γνήσιο υπογραφής από ΚΕΠ.', 'We prepare the declaration here. Your host signs it and a KEP certifies the signature.') }), N.family], ask: ['me', 'idc', 'contact', 'bank', 'home', 'spouse'], yd: 'elderly', host: true },
    disability: { way: ['kk', 'opeka', 'post'], paper: true, src: M('Χορήγηση_οικονομικής_ενίσχυσης_ατόμων_με_βαριά_αναπηρία'), full: true, need: [N.id, N.nums, N.iban, n(L('Πιστοποίηση αναπηρίας από ΚΕΠΑ', 'Disability certificate from KEPA'), { x: L('Αν δεν έχετε, κάντε πρώτα αίτηση στην Εθνική Πύλη Αναπηρίας (epan.gov.gr).', 'If you have none, first apply on the National Disability Portal (epan.gov.gr).') }), n(L('Υπεύθυνη δήλωση', 'Solemn declaration'), { x: L('Το κείμενο είναι έτοιμο στο Κέντρο Κοινότητας και το υπογράφετε εκεί. Στο χαρτί που φτιάχνουμε εδώ γράφουμε τις απαντήσεις που θα σας ζητήσουν.', 'The Community Centre has the text ready and you sign it there. The paper we make here holds the answers they will ask for.') }), n(L('Άδεια διαμονής ή βεβαίωση εγγραφής', 'Residence permit or registration certificate'), { if: L('Αν δεν έχετε ελληνική ιθαγένεια', 'If you are not a Greek citizen') }), n(L('Σύμβαση εργασίας ή μαθητείας', 'Work or apprenticeship contract'), { if: L('Αν δουλεύετε σε κοινωνικό συνεταιρισμό ή πρόγραμμα κατάρτισης', 'If you work in a social cooperative or a training scheme') }), n(L('Βεβαίωση για σύνταξη', 'Statement about a pension'), AUTO), N.family], ask: ['me', 'idc', 'contact', 'bank', 'home'], more: ['kepapct', 'kepato'], quiz: true },
    student: { way: ['web'], src: M('Στεγαστικό_επίδομα_σε_φοιτητές'), full: true, need: [N.taxis, N.nums, n(L('Μισθωτήριο δηλωμένο ηλεκτρονικά', 'A lease declared online'), { x: N.lease.x }), N.iban, n(L('Φορολογικά στοιχεία των γονέων, με επίσημη μετάφραση', 'Your parents’ tax papers, officially translated'), { if: L('Αν οι γονείς μένουν στο εξωτερικό', 'If your parents live abroad') }), N.family], ask: ['me', 'contact', 'bank', 'home'], more: ['uni', 'dept', 'acid', 'leaseno', 'rent'] },
    pension: { auto: true, src: 'https://www.efka.gov.gr/el/elektronikes-yperesies', need: [n(L('Σωστός IBAN στον e-ΕΦΚΑ', 'The right IBAN at e-EFKA')), n(L('Φορολογική δήλωση για το προηγούμενο έτος', 'A tax return for the previous year'))] },
    public: { auto: true, need: [n(L('Σωστός IBAN στη μισθοδοσία σας', 'The right IBAN in your payroll'))] },
    ltu: { wait: 3, way: ['web', 'kep'], src: M('Επίδομα_Μακροχρονίως_Ανέργων'), full: true, need: [N.taxis, N.iban1, n(L('Εκκαθαριστικό σημείωμα φόρου', 'Tax notice'), { x: L('Ζητείται του προ-προηγούμενου φορολογικού έτους. Το κατεβάζετε από το myAADE.', 'The one for the tax year before last. You can download it from myAADE.') }), Object.assign({}, N.family, { if: L('Αν έχετε παιδιά κάτω των 18', 'If you have children under 18') })], ask: ['me', 'contact', 'bank'], more: ['end12'], tail: ['kids'] },
    selfaid: { way: ['dypa', 'kep'], src: M('Βοήθημα_ανεργίας_αυτοτελώς_και_ανεξαρτήτως_απασχολούμενων'), need: [n(L('Ειδική βεβαίωση του e-ΕΦΚΑ για το βοήθημα', 'e-EFKA’s special certificate for this aid'), { x: L('Τη ζητάτε πρώτη. Μετά έχετε 3 μήνες για την αίτηση.', 'Ask for this first. You then have 3 months to apply.') }), n(L('Απόδειξη ότι σταματήσατε το επάγγελμα', 'Proof that you closed the business')), N.iban1, N.nums, N.id], ask: ['me', 'contact', 'bank', 'home'], more: ['biz', 'bizclose'] },
    parental: { wait: 3, way: ['web'], src: M('Επίδομα_Γονικής_Άδειας'), need: [N.taxis, N.iban1, n(L('Έντυπο Ε14 «Γονική Άδεια»', 'Form E14 (parental leave)'), { by: 'other', x: L('Το ανεβάζει ο εργοδότης σας στο σύστημα ΕΡΓΑΝΗ. Χωρίς αυτό δεν πληρώνεστε.', 'Your employer submits it in the ERGANI system. You are not paid without it.') })], ask: ['me', 'contact', 'bank'], more: ['emp', 'empafm', 'leavefrom', 'leaveto'], tail: ['kids'] },
    sickness: { way: ['web', 'kep', 'live'], src: M('Επίδομα_ασθενείας_(e-ΕΦΚΑ)'), full: true, need: [N.taxis, N.iban, N.emp, n(L('Γνωμάτευση του γιατρού', 'The doctor’s note'), { x: L('Αν την έγραψε ηλεκτρονικά, αρκεί ο κωδικός της. Αν είναι χειρόγραφη, βγάλτε την φωτογραφία για να την ανεβάσετε.', 'If it was issued electronically, its code is enough. If handwritten, take a photo so you can upload it.') }), n(L('Αποδοχή της αίτησης', 'Acceptance of the application'), { by: 'other', x: L('Αφού την υποβάλετε, ο εργοδότης σας την αποδέχεται με τους δικούς του κωδικούς.', 'After you submit it, your employer accepts it with their own codes.') })], ask: ['me', 'contact', 'bank'], more: ['emp', 'empafm', 'sickfrom', 'sickto', 'sickcode'] },
    funeral: { way: ['web'], src: 'https://www.gov.gr/org/efka/apoleia/plerome-exodon-kedeias', need: [N.taxis, N.iban, n(L('Απόδειξη του γραφείου τελετών στο δικό σας ΑΦΜ', 'The funeral office’s receipt with your tax number'), { by: 'other', x: L('Ζητήστε από το γραφείο να την καταχωρίσει στον e-ΕΦΚΑ.', 'Ask the office to register it with e-EFKA.') }), n(L('ΑΜΚΑ του ανθρώπου που χάσατε', 'The AMKA of the person you lost'))], ask: ['me', 'contact', 'bank'], more: ['dname', 'damka', 'ddate'] },
    nursery: { way: ['web'], src: 'https://www.eetaa.gr/', need: [N.taxis, N.e1, N.nums, n(L('ΑΜΚΑ και ημερομηνία γέννησης κάθε παιδιού', 'AMKA and date of birth of each child')), n(L('Στοιχεία εργασίας ή κάρτα ανεργίας των γονέων', 'The parents’ work details or unemployment card'))], ask: ['me', 'contact', 'home', 'spouse'], more: ['emp', 'empafm'], tail: ['kids'] },
    youthpass: { way: ['web', 'kep'], src: 'https://vouchers.gov.gr/', need: [N.taxis, N.nums, N.contact], ask: ['me', 'contact'] },
    mountain: { way: ['web', 'kep'], src: M('Εισοδηματική_ενίσχυση_ορεινών_ή/και_μειονεκτικών_περιοχών'), need: [N.taxis, N.e1, N.iban, N.contact, n(L('Απόδειξη ότι μένετε μόνιμα στην περιοχή', 'Proof that you live permanently in the area'), { if: L('Αν σας ζητηθεί', 'If asked') })], ask: ['me', 'contact', 'bank', 'home', 'spouse'], tail: ['kids'] },
    seasonal: { way: ['web', 'kep'], src: M('Ειδικό_εποχικό_βοήθημα_ΔΥΠΑ'), need: [N.taxis, N.iban1, N.nums, n(L('Ένσημα', 'Insurance days'), AUTO)], ask: ['me', 'contact', 'bank'], more: ['occ'] },
  };

  // The groups of details for one benefit, in order. `more` holds the fields that belong only to it.
  function groups(id, ctx) {
    const p = PLAN[id], c = ctx || {}; if (!p || !p.ask) return [];
    const g = k => Object.assign({ id: k }, GROUP[k], GROUP[k].rows ? { key: GROUP[k].key || k } : {});
    return p.ask.map(g).concat(p.more ? [{ id: 'more', t: L('Για αυτή την αίτηση', 'For this application'), g: 'Στοιχεία για αυτή την αίτηση', f: p.more }] : [], (p.tail || []).map(g)).filter(x => !x.if || x.if(c));
  }
  // The most useful values to paste into the official form, in the order forms ask for them.
  function values(id, v, ctx) {
    const out = [];
    groups(id, ctx).forEach(gr => {
      if (gr.rows) (v[gr.key] || []).forEach((r, i) => gr.rows.forEach(k => { if (plain(r[k])) out.push({ k, l: FIELD[k].l, of: gr.one, i: i + 1, v: copyOf(k, r[k]) }); }));
      else gr.f.forEach(k => { if (plain(v[k])) out.push({ k, l: FIELD[k].l, of: gr.id === 'spouse' ? gr.t : null, v: copyOf(k, v[k]) }); });
    });
    return out;
  }
  const copyOf = (k, x) => { const t = FIELD[k].t; return t === 'iban' ? ibanOf(x) : t === 'eur' ? plain(x) : show(t, x); };
  const wrong = (k, x, row) => { const f = FIELD[k]; return plain(x) && CHECK[f.t] ? CHECK[f.t](x, f.t === 'amka' && k === 'amka' && row ? row.birth : undefined) : ''; };

  // ---------- Papers. Always in Greek: they are for Greek offices ----------
  const QUIZ = ['Παίρνω σύνταξη', 'Έλειψα στο εξωτερικό τον τελευταίο χρόνο', 'Μένω ή νοσηλεύομαι σε ίδρυμα ή νοσοκομείο', 'Παίρνω άλλο επίδομα αναπηρίας', 'Εργάζομαι'];
  const YD = {
    elderly: 'Θα ενημερώσω αμέσως τον ΟΠΕΚΑ για κάθε μεταβολή στο ποσό σύνταξης ή άλλου επιδόματος που λαμβάνω από την Ελλάδα ή το εξωτερικό, εγώ ή ο/η σύζυγος ή σύντροφός μου.\nΘα ενημερώσω αμέσως τον ΟΠΕΚΑ για κάθε μεταβολή της προσωπικής ή οικογενειακής μου κατάστασης και για κάθε απουσία μου στο εξωτερικό.',
  };
  const TO = { a21: 'ΟΠΕΚΑ', birth: 'ΟΠΕΚΑ', housing: 'ΟΠΕΚΑ', eee: 'ΟΠΕΚΑ', elderly: 'ΟΠΕΚΑ', disability: 'ΟΠΕΚΑ', mountain: 'ΟΠΕΚΑ' };
  const cell = (k, v, w) => ({ l: FIELD[k].l.el, v: show(FIELD[k].t, v), w: w || .5 });
  const WIDTH = { iban: 1, street: .7, streetno: .3, zip: .3, city: .7, rent: .5, school: .5, rel: .5, name: .5, birth: .5 };
  // Two cells a row; a field may ask for more or less room.
  function grid(keys, v) {
    const rows = []; let row = [], sum = 0;
    keys.forEach(k => { const w = WIDTH[k] || .5; if (sum + w > 1.001) { rows.push(row); row = []; sum = 0; } row.push(cell(k, v[k], w)); sum += w; });
    if (row.length) { if (sum < .999) row[row.length - 1].w += 1 - sum; rows.push(row); }
    return { t: 'grid', rows };
  }
  const full = v => [v.first, v.last].map(plain).filter(Boolean).join(' ');
  const address = v => [[v.street, v.streetno].map(plain).filter(Boolean).join(' '), [show('zip', v.zip), plain(v.city)].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  const fileName = s => s.replace(/–/g, '-').replace(/[^\p{L}\p{N} .\-]/gu, '').replace(/ {2,}/g, ' ').trim();
  const FOOT = 'Συμπληρώθηκε από τον ενδιαφερόμενο ή την ενδιαφερόμενη με τον Οδηγό επιδομάτων, έναν ανεξάρτητο οδηγό. Δεν είναι έντυπο του Δημοσίου.';

  /* opt: { name (benefit in Greek), body, today 'dd/mm/yyyy', ticks: [indexes], quiz: [true|false|undefined], yd, ydText, rep, host, ctx } */
  function papers(id, v, opt) {
    const p = PLAN[id], o = opt || {}, out = [], today = o.today || '', to = TO[id] || o.body || '';
    if (!p || p.auto) return out;
    const b = [];
    groups(id, o.ctx).forEach(gr => {
      if (gr.rows) { const rs = (v[gr.key] || []).filter(r => gr.rows.some(k => plain(r[k]))); if (rs.length) { b.push({ t: 'h', x: gr.g }); rs.forEach(r => b.push(grid(gr.rows, r))); } return; }
      if (gr.id === 'spouse' && !gr.f.some(k => plain(v[k]))) return;
      b.push({ t: 'h', x: gr.g }, grid(gr.f, v));
    });
    if (p.quiz) b.push({ t: 'h', x: 'Για την υπεύθυνη δήλωση' }, { t: 'grid', rows: QUIZ.map((q, i) => [{ l: q, v: (o.quiz || [])[i] === undefined ? '' : (o.quiz[i] ? 'Ναι' : 'Όχι'), w: 1, side: true }]) });
    const own = p.need.map((x, i) => ({ x, i })).filter(y => y.x.by !== 'auto' && y.x !== N.taxis && y.x !== N.contact && y.x !== N.nums);
    if (own.length) b.push({ t: 'h', x: 'Δικαιολογητικά' }, { t: 'ul', box: true, items: own.map(y => ({ on: (o.ticks || []).includes(y.i), x: y.x.l.el + (y.x.if ? ' (' + y.x.if.el.charAt(0).toLowerCase() + y.x.if.el.slice(1) + ')' : '') })) });
    if (p.paper) b.push({ t: 'p', x: 'Παρακαλώ να εξετάσετε την αίτησή μου για τη χορήγηση: ' + o.name + '.' }, { t: 'sign', who: 'Ο αιτών / Η αιτούσα', name: full(v), date: today });
    b.push({ t: 'small', x: FOOT });
    out.push({ id: 'sheet', file: fileName((p.paper ? 'Αίτηση - ' : 'Στοιχεία αίτησης - ') + o.name), title: p.paper ? 'Αίτηση' : 'Στοιχεία για την αίτηση', sub: o.name, to: to ? 'Προς: ' + to : '', blocks: b });
    const text = plain(o.ydText !== undefined ? o.ydText : YD[p.yd] || '');
    if (o.yd) out.push(declaration('yd', 'Υπεύθυνη δήλωση - ' + o.name, to, v, text, today));
    if (o.rep) {
      const r = v.rep || {}, who = [plain(r.rname) || '……………………………', plain(r.rfather) ? 'όνομα πατέρα ' + plain(r.rfather) : '', 'με αριθμό ταυτότητας ' + (plain(r.rid) || '…………………'), 'και ΑΦΜ ' + (show('afm', r.rafm) || '…………………')].filter(Boolean).join(', ').replace(', και', ' και');
      out.push(declaration('rep', 'Εξουσιοδότηση - ' + o.name, to, v, 'Εξουσιοδοτώ τον/την ' + who + ', να καταθέσει για λογαριασμό μου την αίτηση για «' + o.name + '», να υπογράψει και να παραλάβει κάθε σχετικό έγγραφο.', today, 'Εξουσιοδότηση'));
    }
    if (o.host) {
      const h = v.host || {}, hv = { first: '', last: '', name: h.rname, father: h.rfather, idno: h.rid, afm: h.rafm, street: v.street, streetno: v.streetno, zip: v.zip, city: v.city };
      out.push(declaration('host', 'Δήλωση φιλοξενίας - ' + o.name, to, hv, 'Φιλοξενώ δωρεάν στην κατοικία μου' + (address(v) ? ', ' + address(v) + ',' : '') + ' τον/την ' + (full(v) || '……………………………') + (plain(v.father) ? ', όνομα πατέρα ' + plain(v.father) : '') + (plain(v.afm) ? ', ΑΦΜ ' + show('afm', v.afm) : '') + (plain(h.since) ? ', από ' + show('date', h.since) : '') + '.', today));
    }
    return out;
  }
  // A request to look at a rejected application again. o: { name, body, today, no, date, why, docs }
  function objection(id, v, o) {
    const to = TO[id] || o.body || '', about = [plain(o.no) ? 'με αριθμό ' + plain(o.no) : '', plain(o.date) ? 'της ' + show('date', o.date) : ''].filter(Boolean).join(' '), why = plain(o.why), docs = plain(o.docs).split(/\n+/).map(plain).filter(Boolean);
    return { id: 'objection', file: fileName('Ένσταση - ' + o.name), title: 'Ένσταση', sub: 'κατά της απόρριψης αίτησης: ' + o.name, to: to ? 'Προς: ' + to : '', blocks: [
      { t: 'h', x: GROUP.me.g }, grid(['last', 'first', 'father', 'birth', 'afm', 'amka'], v), { t: 'h', x: GROUP.contact.g }, grid(['mobile', 'email', 'street', 'streetno', 'zip', 'city'], v),
      { t: 'p', strong: true, x: 'Υπέβαλα αίτηση για: ' + o.name + (plain(o.sent) ? ', στις ' + plain(o.sent) : '') + '. Η αίτησή μου απορρίφθηκε με την απόφαση' + (about ? ' ' + about : ' με αριθμό ………………… της ……/……/20……') + '.' },
      { t: 'p', strong: true, x: 'Διαφωνώ με την απόρριψη και ζητώ να εξετάσετε ξανά την αίτησή μου, για τους παρακάτω λόγους:' },
      ...(why ? why.split(/\n+/).map(x => ({ t: 'p', strong: true, x })) : [{ t: 'lines', n: 6 }]),
      ...(docs.length ? [{ t: 'h', x: 'Συνημμένα' }, { t: 'ul', box: true, items: docs.map(x => ({ on: true, x })) }] : []),
      { t: 'sign', who: 'Ο αιτών / Η αιτούσα', name: full(v), date: o.today || '' }, { t: 'small', x: FOOT } ] };
  }
  // The solemn declaration of law 1599/1986, article 8, with its standard wording.
  function declaration(id, file, to, v, text, today, title) {
    const c = (l, x, w) => ({ l, v: plain(x), w });
    return { id, file: fileName(file), title: title || 'Υπεύθυνη δήλωση', sub: 'άρθρο 8 Ν. 1599/1986', law: true, to: '', blocks: [
      { t: 'small', x: 'Η ακρίβεια των στοιχείων που υποβάλλονται με αυτή τη δήλωση μπορεί να ελεγχθεί με βάση το αρχείο άλλων υπηρεσιών (άρθρο 8 παρ. 4 Ν. 1599/1986).' },
      { t: 'grid', rows: [
        [c('Προς (1)', to, 1)],
        v.name !== undefined ? [c('Ο – Η (ονοματεπώνυμο)', v.name, 1)] : [c('Ο – Η Όνομα', v.first, .5), c('Επώνυμο', v.last, .5)],
        [c('Όνομα και επώνυμο πατέρα', v.father, .5), c('Όνομα και επώνυμο μητέρας', v.mother, .5)],
        [c('Ημερομηνία γέννησης (2)', show('date', v.birth), .5), c('Τόπος γέννησης', v.birthplace, .5)],
        [c('Αριθμός δελτίου ταυτότητας', v.idno, .5), c('Τηλ.', show('mobile', v.mobile), .5)],
        [c('Τόπος κατοικίας', v.city, .4), c('Οδός', v.street, .3), c('Αριθ.', v.streetno, .12), c('ΤΚ', show('zip', v.zip), .18)],
        [c('ΑΦΜ', show('afm', v.afm), .4), c('Email', v.email, .6)],
      ] },
      { t: 'p', x: 'Με ατομική μου ευθύνη και γνωρίζοντας τις κυρώσεις (3), που προβλέπονται από τις διατάξεις της παρ. 6 του άρθρου 22 του Ν. 1599/1986, δηλώνω ότι:' },
      ...(text ? text.split(/\n+/).map(x => ({ t: 'p', strong: true, x })) : [{ t: 'lines', n: 7 }]),
      { t: 'sign', who: 'Ο – Η Δηλών', name: '', date: today },
      { t: 'small', x: '(1) Αναγράφεται από τον ενδιαφερόμενο πολίτη ή αρχή η υπηρεσία του δημόσιου τομέα όπου απευθύνεται η αίτηση. (2) Αναγράφεται ολογράφως. (3) «Όποιος εν γνώσει του δηλώνει ψευδή γεγονότα ή αρνείται ή αποκρύπτει τα αληθινά με έγγραφη υπεύθυνη δήλωση του άρθρου 8 τιμωρείται με φυλάκιση τουλάχιστον τριών μηνών. Εάν ο υπαίτιος αυτών των πράξεων σκόπευε να προσπορίσει στον εαυτόν του ή σε άλλον περιουσιακό όφελος βλάπτοντας τρίτον ή σκόπευε να βλάψει άλλον, τιμωρείται με κάθειρξη μέχρι 10 ετών.»' },
    ] };
  }

  const api = { PLAN, FIELD, ERR, CHECK, YD, QUIZ, groups, values, wrong, show, papers, objection, day, L };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Apply = api;
})(typeof window !== 'undefined' ? window : globalThis);
