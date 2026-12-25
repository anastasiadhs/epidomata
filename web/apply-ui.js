/* The application page: what you need, your details, your papers, submitting.
 * The details stay in this page's memory. Only ticks and the date of an application are kept, on the device. */
(function (root) {
  'use strict';
  const U = {
    title: { el: 'Αίτηση: {b}', en: 'Application: {b}' },
    s1: { el: 'Τι θα χρειαστείτε', en: 'What you will need' }, s2: { el: 'Τα στοιχεία σας', en: 'Your details' }, s3: { el: 'Τα έγγραφά σας', en: 'Your papers' }, s4: { el: 'Υποβολή', en: 'Submit' },
    step: { el: 'Βήμα', en: 'Step' }, of: { el: 'από', en: 'of' }, back: { el: 'Πίσω', en: 'Back' }, next: { el: 'Συνέχεια', en: 'Continue' }, help: { el: 'Εξήγηση', en: 'Explanation' },
    s1Lead: { el: 'Σημειώστε όσα έχετε ήδη. Τη λίστα τη θυμάται μόνο η συσκευή σας, για να συνεχίσετε άλλη μέρα.', en: 'Tick what you already have. Only your device remembers the list, so you can carry on another day.' },
    you: { el: 'Τα έχετε ή τα ζητάτε εσείς', en: 'You have these or ask for them' }, other: { el: 'Χρειάζεται και κάτι από άλλους', en: 'Something is needed from others too' }, auto: { el: 'Τα βρίσκει μόνη της η υπηρεσία', en: 'The service finds these by itself' }, autoLead: { el: 'Για αυτά δεν κάνετε τίποτα.', en: 'You do nothing for these.' },
    made: { el: 'Το φτιάχνουμε εδώ', en: 'We make it here' },
    more: { el: 'Ανάλογα με την περίπτωσή σας, η υπηρεσία μπορεί να ζητήσει και κάτι άλλο.', en: 'Depending on your case, the service may ask for something more.' },
    srcFull: { el: 'Επίσημη λίστα δικαιολογητικών', en: 'Official list of documents' }, srcPart: { el: 'Δείτε και την επίσημη σελίδα, γιατί δεν βρήκαμε πλήρη λίστα δικαιολογητικών', en: 'Check the official page too, because we found no complete list of documents' },
    closed: { el: 'Τώρα δεν δέχεται αιτήσεις', en: 'It is not taking applications now' }, closedP: { el: 'Μπορείτε να ετοιμάσετε τα έγγραφα από σήμερα και να σας ειδοποιήσουμε όταν ανοίξει.', en: 'You can prepare the papers today and we will notify you when it opens.' },
    notify: { el: 'Ειδοποίησέ με όταν ανοίξει', en: 'Notify me when it opens' }, notifyOn: { el: 'Θα ειδοποιηθείτε ✓', en: 'You will be notified ✓' },
    autoTitle: { el: 'Δεν χρειάζεται αίτηση', en: 'No application is needed' }, autoP: { el: 'Τα χρήματα πληρώνονται μόνα τους σε όσους τα δικαιούνται. Ελέγξτε μόνο ότι όλα είναι σωστά:', en: 'The money is paid automatically to those entitled. Just check that everything is right:' },
    priv: { el: 'Τα στοιχεία μένουν σε εσάς', en: 'Your details stay with you' },
    privP: { el: 'Ό,τι γράφετε εδώ δεν μας στέλνεται και δεν αποθηκεύεται. Σβήνεται μόλις κλείσετε τη σελίδα. Κωδικούς Taxisnet δεν ζητάμε ποτέ.', en: 'What you write here is not sent to us and not saved. It is erased when you close the page. We never ask for Taxisnet codes.' },
    s2Lead: { el: 'Τα γράφετε μία φορά και μπαίνουν μόνα τους σε όλα τα έγγραφα. Ό,τι αφήσετε κενό, το συμπληρώνετε με στυλό.', en: 'Write them once and they fill in every paper. Whatever you leave blank, you can complete with a pen.' },
    enNote: { el: '', en: 'Write names in Greek letters, as they appear on your Greek papers. The papers are in Greek because the offices need them in Greek.' },
    remove: { el: 'Αφαίρεση', en: 'Remove' }, clear: { el: 'Σβήσιμο των στοιχείων μου', en: 'Erase my details' }, cleared: { el: 'Τα στοιχεία σας σβήστηκαν.', en: 'Your details have been erased.' },
    fix: { el: 'Κάτι φαίνεται λάθος. Διορθώστε το ή πατήστε ξανά «Συνέχεια».', en: 'Something looks wrong. Correct it, or press “Continue” again.' },
    s3Lead: { el: 'Διαλέξτε τι χρειάζεστε. Όλα μπαίνουν σε ένα αρχείο PDF, έτοιμο για εκτύπωση και υπογραφή.', en: 'Choose what you need. Everything goes into one PDF file, ready to print and sign.' },
    dSheetPaper: { el: 'Αίτηση', en: 'Application' }, dSheetPaperP: { el: 'Με τα στοιχεία σας και τη λίστα με τα δικαιολογητικά. Αν ο υπάλληλος έχει δικό του έντυπο, το συμπληρώνει από εδώ.', en: 'With your details and the list of documents. If the clerk has their own form, they can fill it in from this.' },
    dSheet: { el: 'Στοιχεία για την αίτηση', en: 'Details for the application' }, dSheetP: { el: 'Όλα όσα θα σας ζητήσουν, σε ένα χαρτί. Για να τα έχετε μπροστά σας ή να τα δώσετε σε όποιον σας βοηθά.', en: 'Everything you will be asked, on one page. Keep it in front of you or give it to whoever helps you.' },
    dYd: { el: 'Υπεύθυνη δήλωση', en: 'Solemn declaration' }, dYdP: { el: 'Το έντυπο του Ν. 1599/1986 με τα στοιχεία σας.', en: 'The form of law 1599/1986 with your details.' }, ydText: { el: 'Τι δηλώνετε', en: 'What you declare' }, ydPh: { el: 'Γράψτε εδώ τι δηλώνετε ή αφήστε το κενό για να το γράψετε με το χέρι.', en: 'Write here what you declare, in Greek, or leave it blank to write it by hand.' },
    dRep: { el: 'Εξουσιοδότηση', en: 'Authorisation' }, dRepP: { el: 'Αν θα πάει άλλος για εσάς.', en: 'If someone else goes for you.' }, repWho: { el: 'Ποιος θα πάει για εσάς', en: 'Who goes for you' },
    dHost: { el: 'Δήλωση φιλοξενίας', en: 'Hosting declaration' }, dHostP: { el: 'Αν μένετε στο σπίτι άλλου. Την υπογράφει όποιος σας φιλοξενεί.', en: 'If you stay in someone’s home. Your host signs it.' }, hostWho: { el: 'Ποιος σας φιλοξενεί', en: 'Who hosts you' },
    gov: { el: 'Με κωδικούς Taxisnet την εκδίδετε και ψηφιακά, χωρίς υπογραφή στο χέρι.', en: 'With Taxisnet codes you can also issue it digitally, with no handwritten signature.' }, govBtn: { el: 'Έκδοση στο gov.gr', en: 'Issue it on gov.gr' }, sigNote: { el: 'Στο χαρτί, το γνήσιο της υπογραφής βεβαιώνεται δωρεάν σε ΚΕΠ.', en: 'On paper, a KEP certifies the signature for free.' },
    pdf: { el: 'Αποθήκευση PDF', en: 'Save as PDF' }, pdfIos: { el: 'Αποθήκευση ή αποστολή PDF', en: 'Save or send the PDF' }, pdfIosP: { el: 'Για να το κρατήσετε στο κινητό, πατήστε στο μενού που ανοίγει «Αποθήκευση στα Αρχεία».', en: 'To keep it on your phone, tap “Save to Files” in the menu that opens.' }, print: { el: 'Εκτύπωση', en: 'Print' }, share: { el: 'Αποστολή', en: 'Send' }, making: { el: 'Ετοιμάζεται…', en: 'Preparing…' }, saved: { el: 'Το αρχείο αποθηκεύτηκε στη συσκευή σας.', en: 'The file is saved on your device.' }, pdfErr: { el: 'Το αρχείο δεν δημιουργήθηκε. Δοκιμάστε την εκτύπωση ή ανοίξτε ξανά τη σελίδα με σύνδεση στο διαδίκτυο.', en: 'The file was not created. Try printing, or open the page again while online.' },
    preview: { el: 'Έτσι θα είναι', en: 'How it will look' },
    s4Lead: { el: 'Τελευταίο βήμα. Η αίτηση παραδίδεται μόνο στην υπηρεσία που πληρώνει το επίδομα.', en: 'Last step. The application can only be handed to the service that pays the benefit.' },
    wWeb: { el: 'Στην επίσημη σελίδα', en: 'On the official page' },
    web1: { el: 'Πατήστε «Άνοιγμα της αίτησης».', en: 'Press “Open the application”.' }, web1App: { el: 'Ανοίγει μέσα στην εφαρμογή.', en: 'It opens inside the app.' }, web1Pc: { el: 'Ανοίγει σε παράθυρο δίπλα σε αυτό.', en: 'It opens in a window beside this one.' },
    web2: { el: 'Πατήστε το κουμπί εισόδου και συνδεθείτε με τους κωδικούς σας Taxisnet. Εμείς δεν τους βλέπουμε.', en: 'Press the entry button there and log in with your Taxisnet codes. We never see them.' },
    web3: { el: 'Κάποια πεδία μπορεί να είναι ήδη συμπληρωμένα. Για όσα λείπουν, αντιγράψτε τα στοιχεία από τη λίστα παρακάτω.', en: 'Some fields may already be filled in. For the rest, copy your details from the list below.' }, web3App: { el: 'Κάποια πεδία μπορεί να είναι ήδη συμπληρωμένα. Για όσα λείπουν, πατήστε το κουμπί τους κάτω στην οθόνη, κρατήστε πατημένο το πεδίο και επιλέξτε «Επικόλληση».', en: 'Some fields may already be filled in. For the rest, tap their button at the bottom of the screen, hold your finger on the field and choose “Paste”.' },
    web4: { el: 'Ελέγξτε τα και πατήστε υποβολή.', en: 'Check everything and submit.' }, more4: { el: 'Χρήσιμα για αυτό το επίδομα', en: 'Useful for this benefit' },
    open: { el: 'Άνοιγμα της αίτησης', en: 'Open the application' }, steps: { el: 'Βήμα βήμα', en: 'Step by step' },
    copyH: { el: 'Τα στοιχεία σας για αντιγραφή', en: 'Your details to copy' }, copyP: { el: 'Πατήστε «Αντιγραφή» και κάντε επικόλληση στο ίδιο πεδίο της επίσημης αίτησης.', en: 'Press “Copy” and paste into the matching field of the official form.' }, copyNone: { el: 'Δεν έχετε συμπληρώσει στοιχεία.', en: 'You have not filled in any details.' }, fill: { el: 'Συμπλήρωση στοιχείων', en: 'Fill in details' }, copy: { el: 'Αντιγραφή', en: 'Copy' }, copied: { el: 'Αντιγράφηκε ✓', en: 'Copied ✓' },
    wKep: { el: 'Σε ΚΕΠ', en: 'At a KEP' }, wKepP: { el: 'Σας εξυπηρετούν δωρεάν. Πάρτε μαζί ταυτότητα, τα δικαιολογητικά και το χαρτί που ετοιμάσατε.', en: 'They help you for free. Take your ID, the documents and the paper you prepared.' },
    wKk: { el: 'Στο Κέντρο Κοινότητας του δήμου σας', en: 'At your municipality’s Community Centre' }, wKkP: { el: 'Κάνουν την αίτηση μαζί σας, δωρεάν. Πάρτε μαζί ταυτότητα, τα δικαιολογητικά και το χαρτί που ετοιμάσατε. Για το πιο κοντινό καλέστε τον δήμο σας ή το 1555.', en: 'They make the application with you, for free. Take your ID, the documents and the paper you prepared. For the nearest one, call your municipality or 1555.' },
    wPost: { el: 'Με το ταχυδρομείο', en: 'By post' }, wPostP: { el: 'Τυπώστε, υπογράψτε και στείλτε τα έγγραφα συστημένα στην ίδια υπηρεσία. Πάρτε πρώτα τηλέφωνο, για να σας πουν τη διεύθυνση και αν θέλουν το δικό τους έντυπο.', en: 'Print, sign and send the papers by registered post to the same office. Call first for the address and to ask whether they want their own form.' },
    wDypa: { el: 'Στο γραφείο της ΔΥΠΑ (ΚΠΑ2)', en: 'At a DYPA office (KPA2)' }, wDypaP: { el: 'Στο γραφείο της περιοχής όπου μένετε, με ταυτότητα και το χαρτί που ετοιμάσατε.', en: 'At the office for the area where you live, with your ID and the paper you prepared.' },
    wOpeka: { el: 'Στην Περιφερειακή Διεύθυνση του ΟΠΕΚΑ', en: 'At OPEKA’s regional office' }, wOpekaP: { el: 'Για την πιο κοντινή καλέστε το 1555.', en: 'Call 1555 for the nearest one.' },
    wLive: { el: 'Με βιντεοκλήση', en: 'By video call' }, wLiveP: { el: 'Στο myKEPlive ή στο myEFKAlive κλείνετε ραντεβού και σας εξυπηρετεί υπάλληλος από την οθόνη.', en: 'On myKEPlive or myEFKAlive you book a time and a clerk helps you on screen.' },
    info: { el: 'Πληροφορίες από τον φορέα', en: 'Information from the agency' },
    doneQ: { el: 'Την υποβάλατε;', en: 'Have you submitted it?' }, doneP: { el: 'Σημειώστε το, για να μην το ψάχνετε. Το θυμάται μόνο η συσκευή σας.', en: 'Note it, so you do not have to look for it later. Only your device remembers it.' }, doneBtn: { el: 'Ναι, την υπέβαλα', en: 'Yes, I submitted it' },
    done: { el: 'Υποβάλατε την αίτηση στις {d}', en: 'You submitted the application on {d}' }, undo: { el: 'Αναίρεση', en: 'Undo' }, againT: { el: 'Νέα αίτηση: {b}', en: 'Apply again: {b}' }, checkT: { el: 'Βγήκε απόφαση; {b}', en: 'Is there a decision? {b}' },
    keepNo: { el: 'Κρατήστε τον αριθμό πρωτοκόλλου. Οι υπηρεσίες στέλνουν συνήθως μήνυμα στο κινητό ή στο email που γράψατε στην αίτηση.', en: 'Keep the reference number. The services usually send a message to the mobile or email you wrote in the application.' }, waitM: { el: 'Η απόφαση βγαίνει συνήθως σε έως {n} μήνες.', en: 'A decision usually takes up to {n} months.' },
    see: { el: 'Δείτε αν βγήκε απόφαση', en: 'Check for a decision' }, isOk: { el: 'Εγκρίθηκε', en: 'Approved' }, isNo: { el: 'Απορρίφθηκε', en: 'Rejected' }, tellUs: { el: 'Μόλις μάθετε, σημειώστε το εδώ:', en: 'When you know, note it here:' }, waiting: { el: 'Περιμένετε απόφαση', en: 'Waiting for a decision' },
    remApp: { el: 'Η εφαρμογή θα σας θυμίσει στις {d} να το ελέγξετε.', en: 'The app will remind you to check on {d}.' }, calBtn: { el: 'Υπενθύμιση στο ημερολόγιο', en: 'Calendar reminder' }, mailBtn: { el: 'Email στον εαυτό μου', en: 'Email myself' },
    mailB: { el: 'Υπέβαλα την αίτηση στις {d}.\nΑριθμός πρωτοκόλλου: \nΝα δω αν βγήκε απόφαση στις {c}.\n\n{u}', en: 'I submitted the application on {d}.\nReference number: \nCheck for a decision on {c}.\n\n{u}' },
    okT: { el: 'Η αίτηση εγκρίθηκε', en: 'The application was approved' }, okP: { el: 'Δεν χρειάζεται να κάνετε κάτι άλλο τώρα.', en: 'There is nothing else to do now.' }, again: { el: 'Χρειάζεται νέα αίτηση περίπου στις {d}.', en: 'A new application is needed around {d}.' }, againApp: { el: 'Η εφαρμογή θα σας το θυμίσει δύο εβδομάδες πριν.', en: 'The app will remind you two weeks before.' },
    noT: { el: 'Η αίτηση απορρίφθηκε', en: 'The application was rejected' }, noL: { el: ['Βρείτε στην απόφαση τον λόγο και μέχρι πότε μπορείτε να κάνετε ένσταση.', 'Αν έλειπε κάποιο χαρτί ή έγινε λάθος, διορθώστε το και κάντε νέα αίτηση.', 'Αν διαφωνείτε, ετοιμάστε ένσταση και καταθέστε την πριν λήξει η προθεσμία.'], en: ['Find in the decision the reason and the last day for an objection.', 'If a document was missing or there was a mistake, correct it and apply again.', 'If you disagree, prepare an objection and file it before the deadline.'] }, noH: { el: 'Για δύσκολες περιπτώσεις ρωτήστε το Κέντρο Κοινότητας, ένα ΚΕΠ ή δικηγόρο.', en: 'For difficult cases ask the Community Centre, a KEP or a lawyer.' },
    objBtn: { el: 'Ετοιμάστε ένσταση', en: 'Prepare an objection' }, newBtn: { el: 'Νέα αίτηση', en: 'Apply again' }, objT: { el: 'Ένσταση', en: 'Objection' }, objLead: { el: 'Γράψτε τα στοιχεία της απόφασης και γιατί διαφωνείτε. Το έγγραφο βγαίνει έτοιμο για υπογραφή. Καταθέστε το στην υπηρεσία που έβγαλε την απόφαση, με τον τρόπο που γράφει η απόφαση, και κρατήστε αριθμό πρωτοκόλλου.', en: 'Write the details of the decision and why you disagree. The paper comes out ready to sign. File it with the office that made the decision, in the way the decision says, and keep the reference number.' }, objDec: { el: 'Η απόφαση', en: 'The decision' }, objWhy: { el: 'Γιατί διαφωνείτε', en: 'Why you disagree' }, objWhyP: { el: 'Γράψτε στα ελληνικά, απλά και σύντομα. Πείτε τι λέει η απόφαση, τι ισχύει στην πραγματικότητα και με ποιο χαρτί φαίνεται.', en: 'Write in Greek, simply and briefly. Say what the decision states, what is actually true and which paper shows it.' }, objDocs: { el: 'Χαρτιά που επισυνάπτετε, ένα σε κάθε γραμμή', en: 'Papers you attach, one on each line' },
    oldPdf: { el: 'Αυτή η έκδοση της εφαρμογής δεν αποθηκεύει έγγραφα. Ανοίξτε τον οδηγό στον browser του κινητού σας.', en: 'This version of the app cannot save papers. Open the guide in your phone’s browser.' },
    oldApp: { el: 'Για να ανοίγουν οι αιτήσεις και τα έγγραφα μέσα στην εφαρμογή, χρειάζεστε τη νέα έκδοση. Κατεβάστε την, απεγκαταστήστε την παλιά και μετά ανοίξτε το αρχείο που κατέβηκε.', en: 'To open applications and papers inside the app you need the new version. Download it, uninstall the old app, then open the downloaded file.' }, newT: { el: 'Νέα έκδοση της εφαρμογής', en: 'New version of the app' }, newApp: { el: 'Κατεβάστε την και ανοίξτε το αρχείο. Δεν χρειάζεται να απεγκαταστήσετε την παλιά.', en: 'Download it and open the file. You don’t need to uninstall the old one.' }, oldBtn: { el: 'Κατεβάστε τη νέα έκδοση', en: 'Download the new version' },
    acct: { el: 'Επικοινώνησε με τον λογιστή σου για το συγκεκριμένο επίδομα.', en: 'Contact your accountant about this specific benefit.' }, acctPre: { el: 'Αν κάπου κολλήσετε:', en: 'If you get stuck:' },
    yes: { el: 'Ναι', en: 'Yes' }, no: { el: 'Όχι', en: 'No' }, quizH: { el: 'Θα σας ρωτήσουν και αυτά', en: 'They will also ask you this' },
    mine: { el: 'Οι αιτήσεις μου', en: 'My applications' },
  };
  const QUIZ_EN = ['I receive a pension', 'I was abroad in the last year', 'I live or am treated in an institution or hospital', 'I receive another disability benefit', 'I work'];
  const YDGOV = 'https://www.gov.gr/ipiresies/polites-kai-kathemerinoteta/psephiaka-eggrapha-gov-gr/ekdose-upeuthunes-deloses', REPGOV = 'https://www.gov.gr/ipiresies/polites-kai-kathemerinoteta/psephiaka-eggrapha-gov-gr/ekdose-exousiodoteses';

  /* h: { S, esc, X, $, $$, foldHTML, setFold, bene, state(id), today(), ls, nav, calm, picks(), setPick, phone, ver, apk } */
  function create(h) {
    const A = root.Apply, { S, esc, X, $, $$ } = h, t = k => U[k][S.lang], b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); };
    let V = { rep: {}, host: {}, obj: {} }, quiz = [], use = {}, ydText = {}, warned = false, note = '';
    const native = () => window.AndroidBridge || null, can = n => { const b = native(); return !!b && typeof b[n] === 'function'; };
    const plan = () => A.PLAN[S.apply], b = () => h.bene(S.apply), ctx = () => ({ marital: S.a.marital });
    const ticks = () => (h.ls.get('epid_ticks') || {})[S.apply] || [], store = () => h.ls.get('epid_done') || {}, rec = id => { const x = store()[id]; return !x ? null : typeof x === 'string' ? { d: x } : x; }, doneOn = id => (rec(id) || {}).d;
    const nice = iso => iso.split('-').reverse().join('/');
    const plus = (iso, m) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCMonth(d.getUTCMonth() + m); return d.toISOString().slice(0, 10); };
    const filled = () => Object.keys(V).some(k => (Array.isArray(V[k]) ? V[k].some(r => Object.values(r).some(Boolean)) : typeof V[k] === 'object' ? Object.values(V[k]).some(Boolean) : V[k]));
    const isOn = k => (use[S.apply] || {})[k] !== undefined ? use[S.apply][k] : k === 'yd' ? !!plan().yd : k === 'host' ? !!plan().host && S.a.housing === 'free' : false;
    const star = (id, x) => (x ? `<button type="button" class="ast" data-act="help" aria-expanded="false" aria-controls="${id}" aria-label="${esc(t('help'))}">*</button>` : '');
    const xbox = (id, x) => (x ? h.foldHTML(id, false, `<div class="xbox"><strong>* </strong>${esc(X(x))}</div>`) : '');

    function render(step) {
      const p = plan(), be = b(); note = ''; $('#printroot').innerHTML = '';
      $('#applytitle').textContent = t('title').replace('{b}', X(be.name)); const st = h.state(S.apply); $('#applylead').textContent = st ? st[S.lang] : '';
      if (p.auto) { $('#applybody').innerHTML = auto(p, be); return; }
      if (step === 4) { $('#applybody').innerHTML = `<div class="card" id="abox">${objection(p)}</div>`; preview(); load().catch(() => {}); return; }
      const titles = ['s1', 's2', 's3', 's4'].map(t);
      $('#applybody').innerHTML = `<div class="wiz-grid"><ol class="rail" aria-label="${esc(t('step'))}">${titles.map((x, i) => `<li class="${i === step ? 'cur' : i < step ? 'done' : ''}"><button type="button" data-ago="${i}"><span class="n">${i + 1}</span><span>${esc(x)}</span></button></li>`).join('')}</ol>
        <div class="card"><div class="progress" aria-hidden="true"><i style="width:${(step + 1) * 25}%"></i></div><div id="abox"><span class="stepmeta">${esc(t('step'))} ${step + 1} ${esc(t('of'))} 4</span><h2 id="astep" tabindex="-1">${esc(titles[step])}</h2>${[needs, details, docs, submit][step](p, be)}</div>
        <div class="actions">${step ? `<button type="button" class="btn ghost" data-ago="${step - 1}">${esc(t('back'))}</button>` : '<span></span>'}${step < 3 ? `<button type="button" class="btn" id="anext">${esc(t('next'))}</button>` : ''}</div></div></div>`;
      if (step === 2) { preview(); load().catch(() => {}); }
    }

    // ---------- 1. What you will need ----------
    function needItem(x, i, on) {
      const id = 'n_' + i, tag = [x.if ? `<span class="st">${esc(X(x.if))}</span>` : '', x.made ? `<span class="tag">${esc(t('made'))}</span>` : ''].join('');
      return `<li><div class="needrow"><label><input type="checkbox" data-tick="${i}"${on ? ' checked' : ''}><span><strong>${esc(X(x.l))}</strong>${tag}</span></label>${star(id, x.x)}</div>${xbox(id, x.x)}</li>`;
    }
    function needs(p) {
      const st = h.state(S.apply), on = ticks(), by = k => p.need.map((x, i) => ({ x, i })).filter(y => (y.x.by || 'you') === k), list = a => `<ul class="needs">${a.map(y => needItem(y.x, y.i, on.includes(y.i))).join('')}</ul>`;
      const shut = st && st.g === 'soon' ? `<div class="warnbox"><strong>${esc(t('closed'))}</strong><p>${esc(st[S.lang])}. ${esc(t('closedP'))}</p><div class="gobtns"><button type="button" class="btn sm" data-act="anotify" aria-pressed="${h.picks().includes(S.apply)}">${esc(t(h.picks().includes(S.apply) ? 'notifyOn' : 'notify'))}</button></div></div>` : '';
      return `${old()}${shut}${p.tip ? `<div class="xbox">${esc(X(p.tip))}</div>` : ''}<p class="hint wide">${esc(t('s1Lead'))}</p><h3 class="sec">${esc(t('you'))}</h3>${list(by('you'))}
        ${by('other').length ? `<h3 class="sec">${esc(t('other'))}</h3>${list(by('other'))}` : ''}
        ${by('auto').length ? `<h3 class="sec">${esc(t('auto'))}</h3><p class="hint wide">${esc(t('autoLead'))}</p><ul class="checks">${by('auto').map(y => `<li class="c-true"><span class="ic" aria-hidden="true">✓</span><span>${esc(X(y.x.l))}</span></li>`).join('')}</ul>` : ''}
        <p class="gohint">${esc(t('more'))} ${p.src ? `<a href="${esc(p.src)}" target="_blank" rel="noopener noreferrer">${esc(t(p.full ? 'srcFull' : 'srcPart'))}</a>.` : ''}</p>`;
    }
    // Version code of the installed app. 1.3 and later say it themselves, 1.2 is the first that opens official pages, older ones have another signature.
    const appV = () => (!native() ? 0 : can('version') ? Number(native().version()) : can('official') ? 3 : 2), newBtn = () => `<div class="gobtns"><a class="btn sm" href="${esc(h.apk)}">${esc(t('oldBtn'))}</a></div>`;
    // Shown only once the newer file is out (DATA.apk.v is its version code): old() where the old app falls short, update() on the home page.
    function old() { return appV() === 2 && root.DATA.apk.v > 2 ? `<div class="warnbox"><p>${esc(t('oldApp'))}</p>${newBtn()}</div>` : ''; }
    function update() { const v = appV(); return v && v < root.DATA.apk.v ? `<h2>${esc(t('newT'))}</h2><p>${esc(t(v === 2 ? 'oldApp' : 'newApp'))}</p>${newBtn()}` : ''; }
    function auto(p, be) {
      const links = (root.DATA.go[S.apply] || []).map(l => `<button type="button" class="btn" data-official="${esc(l.u)}">${esc(X(l.t))} ↗</button>`).join('');
      return `<div class="card"><h2>${esc(t('autoTitle'))}</h2><p>${esc(t('autoP'))}</p><ul class="needs">${p.need.map((x, i) => needItem(x, i, ticks().includes(i))).join('')}</ul><p>${esc(X(be.timing))}</p>${links ? `<div class="gobtns">${links}</div>` : ''}</div>`;
    }

    // ---------- 2. Your details ----------
    const MODE = { afm: 'numeric', amka: 'numeric', zip: 'numeric', mobile: 'tel', email: 'email', date: 'numeric', eur: 'decimal', pct: 'numeric' };
    function field(k, path, val, row) {
      const f = A.FIELD[k], id = 'v_' + path.replace(/\W/g, '_'), secret = ['afm', 'amka', 'iban'].includes(f.t) || k === 'idno' || k === 'rid', err = A.wrong(k, val, row);
      return `<div class="field${f.w === 1 ? ' w1' : ''}"><div class="lblrow"><label for="${id}">${esc(X(f.l))}</label>${star(id + '_x', f.x)}</div>${xbox(id + '_x', f.x)}<input class="num" id="${id}" data-v="${path}" type="${f.t === 'email' ? 'email' : f.t === 'mobile' ? 'tel' : 'text'}"${MODE[f.t] || f.n ? ` inputmode="${MODE[f.t] || 'text'}"` : ''} autocomplete="${path === k && f.ac && !secret ? f.ac : 'off'}"${f.t === 'date' ? ` placeholder="${S.lang === 'el' ? 'ηη/μμ/εεεε' : 'dd/mm/yyyy'}"` : f.t === 'iban' ? ' autocapitalize="characters" spellcheck="false"' : ''} value="${esc(val || '')}" aria-describedby="${id}_e"><p class="err" id="${id}_e" role="alert"${err ? '' : ' hidden'}>${err ? esc(X(A.ERR[err])) : ''}</p></div>`;
    }
    function seed(gr) {
      if (V[gr.key]) return;
      const n = gr.key === 'kids' ? Math.min(8, (+S.a.minors || 0) + (+S.a.students || 0)) : 0; V[gr.key] = Array.from({ length: gr.key === 'kids' ? Math.max(1, n) : n }, () => ({}));
    }
    function rows(gr) { return V[gr.key].map((r, i) => `<div class="person"><div class="phead"><strong>${esc(X(gr.one))} ${i + 1}</strong><button type="button" class="linkbtn" data-act="arm" data-k="${gr.key}" data-n="${i}">${esc(t('remove'))}</button></div><div class="fgrid">${gr.rows.map(k => field(k, gr.key + '.' + i + '.' + k, r[k], r)).join('')}</div></div>`).join('') + `<button type="button" class="btn sm ghost" data-act="aadd" data-k="${gr.key}">+ ${esc(X(gr.add))}</button>`; }
    const privacy = () => `<div class="anonbox"><strong>${esc(t('priv'))}</strong><p>${esc(t('privP'))}</p></div>`;
    function details(p) {
      warned = false;
      const gs = A.groups(S.apply, ctx()); gs.filter(g => g.rows).forEach(seed);
      const qz = p.quiz ? `<fieldset class="fset"><legend>${esc(t('quizH'))}</legend>${A.QUIZ.map((q, i) => `<div class="qrow" role="radiogroup" aria-label="${esc(S.lang === 'el' ? q : QUIZ_EN[i])}"><span>${esc(S.lang === 'el' ? q : QUIZ_EN[i])}</span><span class="seg">${[['1', 'yes'], ['0', 'no']].map(([v, k]) => `<label class="opt-l"><input type="radio" name="q_${i}" value="${v}" data-quiz="${i}"${quiz[i] !== undefined && String(+quiz[i]) === v ? ' checked' : ''}><span>${esc(t(k))}</span></label>`).join('')}</span></div>`).join('')}</fieldset>` : '';
      return `${privacy()}<p class="hint wide">${esc(t('s2Lead'))} ${esc(t('enNote'))}</p>
        ${gs.map(g => `<fieldset class="fset"><legend>${esc(X(g.t))}</legend>${g.rows ? `<div data-rows="${g.key}">${rows(g)}</div>` : `<div class="fgrid">${g.f.map(k => field(k, k, V[k], V)).join('')}</div>`}</fieldset>`).join('')}${qz}
        <p class="err" id="afix" role="alert" hidden>${esc(t('fix'))}</p><p><button type="button" class="linkbtn" data-act="aclear">${esc(t('clear'))}</button> <span id="aclr" role="status"></span></p>`;
    }

    // ---------- 3. Papers ----------
    function chosen() {
      if (S.astep === 4) return [objPaper()];
      const be = b();
      return A.papers(S.apply, V, { name: be.name.el, body: typeof be.body === 'string' ? be.body : be.body.el, today: nice(h.today()), ticks: ticks(), quiz, yd: isOn('yd'), ydText: ydText[S.apply], rep: isOn('rep'), host: plan().host && isOn('host'), ctx: ctx() });
    }
    function docs(p) {
      const opt = (k, title, lead, inner, fixed) => `<li><div class="needrow"><label><input type="checkbox" ${fixed ? 'checked disabled' : `data-use="${k}"${isOn(k) ? ' checked' : ''}`}><span><strong>${esc(t(title))}</strong><span class="st">${esc(t(lead))}</span></span></label></div>${inner ? h.foldHTML('use_' + k, isOn(k), `<div class="useb">${inner}</div>`) : ''}</li>`;
      const person = (k, title, extra) => `<h4>${esc(t(title))}</h4><div class="fgrid">${['rname', 'rfather', 'rid', 'rafm'].concat(extra || []).map(f => field(f, k + '.' + f, V[k][f])).join('')}</div>`;
      const need = ['mother', 'birthplace', 'idno', 'birth'].filter(k => !A.groups(S.apply, ctx()).some(g => g.f && g.f.includes(k)));
      const own = need.length ? `<div class="fgrid">${need.map(k => field(k, k, V[k], V)).join('')}</div>` : '';
      const gov = u => `<p class="gohint">${esc(t('sigNote'))} ${esc(t('gov'))} <button type="button" class="linkbtn" data-official="${u}">${esc(t('govBtn'))}</button></p>`;
      return `${old()}<p class="hint wide">${esc(t('s3Lead'))}</p><ul class="needs">
        ${opt('sheet', p.paper ? 'dSheetPaper' : 'dSheet', p.paper ? 'dSheetPaperP' : 'dSheetP', '', true)}
        ${opt('yd', 'dYd', 'dYdP', `${own}<div class="field"><label for="ydtext">${esc(t('ydText'))}</label><textarea class="num area" id="ydtext" rows="5" placeholder="${esc(t('ydPh'))}">${esc(ydText[S.apply] !== undefined ? ydText[S.apply] : A.YD[p.yd] || '')}</textarea></div>${gov(YDGOV)}`)}
        ${opt('rep', 'dRep', 'dRepP', person('rep', 'repWho') + gov(REPGOV))}
        ${p.host ? opt('host', 'dHost', 'dHostP', person('host', 'hostWho', ['since'])) : ''}</ul>
        ${fileBtns()}
        <h3 class="sec">${esc(t('preview'))}</h3><div class="papers" id="papers" tabindex="0" role="region" aria-label="${esc(t('preview'))}"></div>`;
    }
    function paperHTML(p) {
      return `<article class="paper" lang="${p.lang || 'el'}"><h3>${esc(p.title)}</h3><p class="psub">${esc(p.sub)}</p>${p.to ? `<p class="pto">${esc(p.to)}</p>` : ''}${p.blocks.map(x => x.t === 'h' ? `<h4>${esc(x.x)}</h4>` : x.t === 'grid' ? `<div class="pgrid">${x.rows.map(r => `<div class="prow">${r.map(c => `<div class="pcell${c.side ? ' side' : ''}" style="flex-basis:${Math.round(c.w * 1000) / 10}%"><span>${esc(c.l)}</span><b>${esc(c.v) || (c.side ? '……' : '&nbsp;')}</b></div>`).join('')}</div>`).join('')}</div>` : x.t === 'ul' ? `<ul>${x.items.map(i => `<li><i>${i.on ? '✓' : ''}</i>${esc(i.x)}</li>`).join('')}</ul>` : x.t === 'lines' ? '<div class="plines">' + '<i></i>'.repeat(x.n) + '</div>' : x.t === 'sign' ? `<div class="psign"><span>Ημερομηνία: ${esc(x.date)}</span><span><b>${esc(x.who)}</b><i></i>(Υπογραφή)${x.name ? '<br>' + esc(x.name) : ''}</span></div>` : `<p class="${x.t === 'small' ? 'psmall' : x.strong ? 'pstrong' : ''}">${esc(x.x)}</p>`).join('')}</article>`;
    }
    function preview() { const el = $('#papers'); if (el) el.innerHTML = chosen().map(paperHTML).join(''); }
    let lib = null;
    const load = () => lib || (lib = Promise.all(['pdf-font.js', 'pdf.js'].map(f => new Promise((ok, no) => { if (f === 'pdf.js' ? root.Pdf : root.PdfFont) { ok(); return; } const s = document.createElement('script'); s.src = f + h.ver; s.onload = ok; s.onerror = no; document.head.appendChild(s); }))).catch(e => { lib = null; throw e; }));
    async function file(ps) { await load(); const r = root.Pdf.build(ps, root.PdfFont); return { name: ps[0].file + '.pdf', bytes: r.bytes }; }
    const canShare = () => can('paper') || (h.phone && !!navigator.canShare && typeof File === 'function' && navigator.canShare({ files: [new File(['x'], 'x.pdf', { type: 'application/pdf' })] }));
    // On an iPhone a download opens over the page and what was typed could be lost, so the phone’s own menu is used: it saves, prints and sends.
    const sheet = () => h.ios && !native() && canShare();
    function fileBtns() {
      const btn = (act, k, cls) => `<button type="button" class="btn${cls || ''}" data-act="${act}">${esc(t(k))}</button>`;
      return `<div class="gobtns big">${sheet() ? btn('ashare', 'pdfIos') : btn('apdf', 'pdf')}${btn('aprint', 'print', ' ghost')}${!sheet() && canShare() ? btn('ashare', 'share', ' ghost') : ''}</div>${sheet() ? `<p class="gohint">${esc(t('pdfIosP'))}</p>` : ''}<p class="gohint" id="amsg" role="status">${esc(note)}</p>`;
    }
    const say = m => { note = m; const el = $('#amsg'); if (el) el.textContent = m; };
    async function out(how, given) {
      const ps = given || chosen();
      if (how === 'print' && !native()) { $('#printroot').innerHTML = ps.map(paperHTML).join(''); document.body.classList.add('printing'); window.print(); return; }
      if (native() && !can('paper')) { say(t('oldPdf')); return; }
      say(t('making'));
      try {
        const f = await file(ps);
        if (can('paper')) { native().paper(f.name, b64(f.bytes), how); say(how === 'save' ? t('saved') : ''); return; }
        const blob = new Blob([f.bytes], { type: 'application/pdf' });
        if (how === 'share') { try { await navigator.share({ files: [new File([blob], f.name, { type: 'application/pdf' })], title: f.name }); say(''); return; } catch (e) { if (e && e.name === 'AbortError') { say(''); return; } /* closed by the visitor; for any other reason the file is offered the plain way */ } }
        download(blob, f.name); say(t('saved'));
      } catch (e) { say(t('pdfErr')); }
    }
    function download(blob, name) { const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); }

    // ---------- 4. Submit ----------
    const WAYS = { kep: ['wKep', 'wKepP'], kk: ['wKk', 'wKkP'], post: ['wPost', 'wPostP'], dypa: ['wDypa', 'wDypaP'], opeka: ['wOpeka', 'wOpekaP'], live: ['wLive', 'wLiveP'] };
    function submit(p, be) {
      const vals = A.values(S.apply, V, ctx()), links = root.DATA.go[S.apply] || [];
      const list = vals.length ? `<p class="gohint">${esc(t('copyP'))}</p><ul class="copies">${vals.map((x, i) => `<li><span><span class="st">${esc(X(x.l))}${x.of ? ' (' + esc(X(x.of)) + (x.i ? ' ' + x.i : '') + ')' : ''}</span><b>${esc(x.v)}</b></span><button type="button" class="btn sm ghost" data-copy="${i}">${esc(t('copy'))}</button></li>`).join('')}</ul>` : `<p class="gohint">${esc(t('copyNone'))}</p><button type="button" class="btn sm ghost" data-ago="1">${esc(t('fill'))}</button>`;
      const steps = p.paper ? '' : `<h4>${esc(t('steps'))}</h4><ol class="plain">${be.apply[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
      const web = `<div class="way"><h3>${esc(t('wWeb'))}</h3><ol class="plain">${[t('web1') + (can('official') ? ' ' + t('web1App') : h.phone || native() ? '' : ' ' + t('web1Pc')), t('web2'), t(can('official') ? 'web3App' : 'web3'), t('web4')].map(x => `<li>${esc(x)}</li>`).join('')}</ol><div class="gobtns big">${links.map((l, i) => `<button type="button" class="btn${i ? ' ghost' : ''}" data-official="${esc(l.u)}">${esc(i ? X(l.t) : t('open'))} ↗</button>`).join('')}</div>${links[0] ? `<p class="gohint">${esc(X(links[0].t))}</p>` : ''}<h4>${esc(t('copyH'))}</h4>${list}${steps.replace(esc(t('steps')), esc(t('more4')))}</div>`;
      const ways = p.way.map(k => (k === 'web' ? web : `<div class="way"><h3>${esc(t(WAYS[k][0]))}</h3><p>${esc(t(WAYS[k][1]))}</p></div>`)).join('') + (p.way.includes('web') ? '' : steps || links.length ? `<div class="way">${steps ? steps.replace(/h4/g, 'h3') : `<h3>${esc(t('info'))}</h3>`}${links.length ? `<div class="gobtns">${links.map(l => `<button type="button" class="btn sm ghost" data-official="${esc(l.u)}">${esc(X(l.t))} ↗</button>`).join('')}</div>` : ''}</div>` : '');
      return `${old()}<p class="hint wide">${esc(t('s4Lead'))}</p>${ways}<div id="adone">${doneHTML(p)}</div><p class="gohint">${esc(t('acctPre'))}</p><p class="acctline">${esc(t('acct'))}</p>`;
    }
    const checkDay = id => plus(doneOn(id), A.PLAN[id].wait || 1), renewDay = id => (A.PLAN[id].again ? plus(rec(id).rd || doneOn(id), A.PLAN[id].again) : null);
    const link = () => { const l = (root.DATA.go[S.apply] || [])[0]; return l ? l.u : plan().src; };
    function doneHTML(p) {
      const x = rec(S.apply); if (!x) return `<div class="donebox"><strong>${esc(t('doneQ'))}</strong><p>${esc(t('doneP'))}</p><button type="button" class="btn teal" data-act="adone">${esc(t('doneBtn'))}</button></div>`;
      const app = can('paper'), small = (act, k, cls) => `<button type="button" class="btn sm${cls || ' ghost'}" data-act="${act}">${esc(t(k))}</button>`, foot = `<div class="gobtns">${filled() ? small('aclear', 'clear') : ''}<button type="button" class="linkbtn" data-act="aundo">${esc(t('undo'))}</button></div><span id="aclr" role="status"></span>`;
      if (x.r === 'ok') { const n = renewDay(S.apply); return `<div class="donebox ok"><strong>${esc(t('okT'))}</strong><p>${esc(n ? t('again').replace('{d}', nice(n)) + (app ? ' ' + t('againApp') : '') : t('okP'))}</p>${n && !app ? `<div class="gobtns">${small('acal', 'calBtn', '')}</div>` : ''}${foot}</div>`; }
      if (x.r === 'no') return `<div class="donebox bad"><strong>${esc(t('noT'))}</strong><ol class="plain">${t('noL').map(l => `<li>${esc(l)}</li>`).join('')}</ol>${p.appeal ? `<p>${esc(X(p.appeal))}</p>` : ''}<div class="gobtns"><button type="button" class="btn" data-ago="4">${esc(t('objBtn'))}</button>${small('anew', 'newBtn')}</div><p class="gohint">${esc(t('noH'))}</p>${foot}</div>`;
      const mail = `mailto:?subject=${encodeURIComponent(t('title').replace('{b}', X(b().name)))}&body=${encodeURIComponent(t('mailB').replace('{d}', nice(x.d)).replace('{c}', nice(checkDay(S.apply))).replace('{u}', root.DATA.site + '#' + hash(3)))}`;
      return `<div class="donebox"><strong>${esc(t('done').replace('{d}', nice(x.d)))}</strong><p>${esc(t('keepNo'))}${p.wait ? ' ' + esc(t('waitM').replace('{n}', p.wait)) : ''}${app ? ' ' + esc(t('remApp').replace('{d}', nice(checkDay(S.apply)))) : ''}</p>
        <div class="gobtns"><button type="button" class="btn sm" data-official="${esc(link())}">${esc(t('see'))} ↗</button>${app ? '' : small('acal', 'calBtn')}<a class="btn sm ghost" href="${esc(mail)}">${esc(t('mailBtn'))}</a></div>
        <p class="tellus">${esc(t('tellUs'))}</p><div class="gobtns"><button type="button" class="btn teal" data-act="aok">${esc(t('isOk'))}</button><button type="button" class="btn ghost" data-act="ano">${esc(t('isNo'))}</button></div>${foot}</div>`;
    }
    function note1(change) { const d = store(); if (change) d[S.apply] = Object.assign({}, rec(S.apply), change); else delete d[S.apply]; h.ls.set('epid_done', d); if ($('#adone')) $('#adone').innerHTML = doneHTML(plan()); h.onDone(); }
    const ids = () => Object.keys(store()).filter(id => A.PLAN[id] && A.PLAN[id].ask && h.bene(id));
    // For the lists on the home and notifications pages, newest first.
    const mine = () => ids().map(id => { const x = rec(id), n = x.r === 'ok' ? renewDay(id) : null; return { id, d: x.d, r: x.r || '', text: t(x.r === 'ok' ? 'isOk' : x.r === 'no' ? 'isNo' : 'waiting') + (n ? '. ' + t('again').replace('{d}', nice(n)) : '. ' + t('done').replace('{d}', nice(x.d)) + '.') }; }).sort((x, y) => (x.d < y.d ? 1 : -1));
    // What to remind about, for the phone and the browser. See follow() in notify.js.
    const follow = () => ids().map(id => { const x = rec(id), n = x.r === 'ok' ? renewDay(id) : null; return !x.r ? { id, kind: 'check', day: checkDay(id) } : n ? { id, kind: 'renew', day: n } : null; }).filter(Boolean);
    function calendar() {
      const f = follow().find(x => x.id === S.apply); if (!f) return;
      const flat = f.day.replace(/-/g, ''), end = new Date(Date.parse(f.day) + 864e5).toISOString().slice(0, 10).replace(/-/g, ''), name = t(f.kind === 'renew' ? 'againT' : 'checkT').replace('{b}', X(b().name)).replace(/([\\;,])/g, '\\$1');
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Epidomata//EL', 'BEGIN:VEVENT', 'UID:' + f.kind + '-' + S.apply + '-' + flat + '@epidomata', 'DTSTAMP:' + h.today().replace(/-/g, '') + 'T000000Z', 'DTSTART;VALUE=DATE:' + flat, 'DTEND;VALUE=DATE:' + end, 'SUMMARY:' + name, 'DESCRIPTION:' + root.DATA.site + '#' + hash(3), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + name, 'TRIGGER:' + (f.kind === 'renew' ? '-P13DT15H' : 'PT9H'), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
      download(new Blob([ics], { type: 'text/calendar' }), 'epidoma.ics');
    }

    // ---------- An objection, when the application was rejected ----------
    const objPaper = () => A.objection(S.apply, V, { name: b().name.el, body: typeof b().body === 'string' ? b().body : b().body.el, today: nice(h.today()), sent: doneOn(S.apply) ? nice(doneOn(S.apply)) : '', no: V.obj.dno, date: V.obj.ddec, why: V.obj.why, docs: V.obj.docs });
    function objection(p) {
      const g = k => A.groups('elderly', {}).find(x => x.id === k), set = k => `<fieldset class="fset"><legend>${esc(X(g(k).t))}</legend><div class="fgrid">${g(k).f.map(f => field(f, f, V[f], V)).join('')}</div></fieldset>`;
      const area = (id, k, title, hint) => `<div class="field"><label for="${id}">${esc(t(title))}</label>${hint ? `<p class="hint wide">${esc(t(hint))}</p>` : ''}<textarea class="num area" id="${id}" data-obj="${k}" rows="${k === 'why' ? 7 : 3}">${esc(V.obj[k] || '')}</textarea></div>`;
      return `<h2 id="astep" tabindex="-1">${esc(t('objT'))}</h2>${old()}<p class="hint wide">${esc(t('objLead'))} ${p.appeal ? esc(X(p.appeal)) : ''}</p>
        <fieldset class="fset"><legend>${esc(t('objDec'))}</legend><div class="fgrid">${field('dno', 'obj.dno', V.obj.dno)}${field('ddec', 'obj.ddec', V.obj.ddec)}</div><br>${area('owhy', 'why', 'objWhy', 'objWhyP')}${area('odocs', 'docs', 'objDocs')}</fieldset>${set('me')}${set('contact')}${set('home')}${privacy()}
        ${fileBtns()}<p class="gohint">${esc(t('noH'))}</p>
        <h3 class="sec">${esc(t('preview'))}</h3><div class="papers" id="papers" tabindex="0" role="region" aria-label="${esc(t('preview'))}"></div>`;
    }

    // The official page: inside the Android app, in a window beside this one on a computer, in a new tab elsewhere.
    function official(url) {
      if (can('official')) {
        const first = { afm: 1, amka: 2, iban: 3, mobile: 4, supply: 5, leaseno: 6, email: 7 }, vals = plan() && !plan().auto ? A.values(S.apply, V, ctx()).filter(x => !x.i && !(x.of) && first[x.k]).sort((a, c) => first[a.k] - first[c.k]).slice(0, 5) : [];
        const short = { afm: 'ΑΦΜ', amka: 'ΑΜΚΑ', iban: 'IBAN', mobile: S.lang === 'el' ? 'Κινητό' : 'Mobile', supply: S.lang === 'el' ? 'Παροχή' : 'Supply', leaseno: S.lang === 'el' ? 'Μισθωτήριο' : 'Lease', email: 'Email' };
        native().official(url, JSON.stringify({ copied: t('copied'), values: vals.map(x => ({ l: short[x.k], v: x.v })) })); return;
      }
      if (h.phone || native()) { window.open(url, '_blank', 'noopener,noreferrer'); return; }
      const w = Math.min(900, Math.round(screen.availWidth * .55)); window.open(url, '_blank', `noopener,noreferrer,popup=yes,width=${w},height=${screen.availHeight - 80},left=${screen.availWidth - w},top=0`);
    }
    async function copyText(x) {
      try { await navigator.clipboard.writeText(x); return true; } catch (e) { /* older browsers */ }
      const ta = document.createElement('textarea'); ta.value = x; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* not allowed */ } ta.remove(); return ok;
    }

    // ---------- Events ----------
    function put(path, x) { const p = path.split('.'); if (p.length === 1) V[path] = x; else if (p.length === 2) V[p[0]][p[1]] = x; else V[p[0]][p[1]][p[2]] = x; }
    const rowOf = p => (p.length === 3 ? V[p[0]][p[1]] : V);
    function check(el) { const p = el.dataset.v.split('.'), k = p[p.length - 1], err = A.wrong(k, el.value, rowOf(p)), e = $('#' + el.id + '_e'); e.hidden = !err; e.textContent = err ? X(A.ERR[err]) : ''; el.setAttribute('aria-invalid', String(!!err)); return !err; }
    let was = '';
    function onInput(e) {
      const el = e.target;
      if (el.dataset.v) {
        if (el.dataset.v.endsWith('birth') || A.FIELD[el.dataset.v.split('.').pop()].t === 'date') { // 05031980 becomes 05/03/1980 while typing
          const typed = el.value; if (typed.length > was.length && el.selectionStart === typed.length && /^[\d/]*$/.test(typed)) { const d = typed.replace(/\D/g, '').slice(0, 8); if (!/^\d\/|\/\d\//.test(typed)) el.value = d.length > 4 ? d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4) : d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; } was = el.value;
        }
        put(el.dataset.v, el.value); warned = false; { const fx = $('#afix'); if (fx) fx.hidden = true; } const er = $('#' + el.id + '_e'); if (!er.hidden) check(el); if ($('#papers')) later(); return true;
      }
      if (el.dataset.obj) { V.obj[el.dataset.obj] = el.value; later(); return true; }
      if (el.id === 'ydtext') { ydText[S.apply] = el.value; later(); return true; }
      if (el.dataset.quiz) { quiz[+el.dataset.quiz] = el.value === '1'; return true; }
      return false;
    }
    let timer = 0; function later() { clearTimeout(timer); timer = setTimeout(preview, 250); }
    function onChange(e) {
      const el = e.target;
      if (el.dataset.v) { const k = el.dataset.v.split('.').pop(), ty = A.FIELD[k].t; if (check(el) && el.value.trim() && ['iban', 'date', 'afm', 'amka', 'zip', 'mobile'].includes(ty)) { el.value = A.show(ty, el.value); put(el.dataset.v, el.value); } return; }
      if (el.dataset.tick) { const all = h.ls.get('epid_ticks') || {}, i = +el.dataset.tick; all[S.apply] = ticks().filter(x => x !== i).concat(el.checked ? [i] : []); h.ls.set('epid_ticks', all); return; }
      if (el.dataset.use) { use[S.apply] = Object.assign({}, use[S.apply], { [el.dataset.use]: el.checked }); h.setFold($('#use_' + el.dataset.use), el.checked); preview(); }
    }
    function redo(key) { const gr = A.groups(S.apply, ctx()).find(g => g.key === key); $(`[data-rows="${key}"]`).innerHTML = rows(gr); }
    function onClick(el) {
      if (el.dataset.ago !== undefined) { h.nav(hash(+el.dataset.ago)); return true; }
      if (el.dataset.official) { official(el.dataset.official); return true; }
      if (el.dataset.copy !== undefined) { const x = A.values(S.apply, V, ctx())[+el.dataset.copy]; copyText(x.v).then(ok => { if (!ok) return; el.textContent = t('copied'); el.setAttribute('aria-pressed', 'true'); setTimeout(() => { el.textContent = t('copy'); el.removeAttribute('aria-pressed'); }, 2200); }); return true; }
      if (el.id === 'anext') {
        if (S.astep === 1) { const bad = $$('[data-v]', $('#abox')).filter(x => !check(x)); if (bad.length && !warned) { warned = true; $('#afix').hidden = false; bad[0].focus({ preventScroll: true }); bad[0].scrollIntoView({ block: 'center', behavior: h.calm() ? 'auto' : 'smooth' }); return true; } }
        h.nav(hash(S.astep + 1)); return true;
      }
      switch (el.dataset.act) {
        case 'aadd': V[el.dataset.k].push({}); redo(el.dataset.k); { const l = $$(`[data-rows="${el.dataset.k}"] .person`).pop(); $('input', l).focus(); } return true;
        case 'arm': V[el.dataset.k].splice(+el.dataset.n, 1); redo(el.dataset.k); return true;
        case 'aclear': clear(); if (S.astep === 1) { $$('[data-v]').forEach(x => { x.value = ''; const e = $('#' + x.id + '_e'); if (e) e.hidden = true; }); Object.keys(V).forEach(k => { if (Array.isArray(V[k])) redo(k); }); $$('[data-quiz]').forEach(x => { x.checked = false; }); } else render(S.astep); { const m = $('#aclr'); if (m) m.textContent = t('cleared'); } return true;
        case 'anotify': { const on = !h.picks().includes(S.apply); h.setPick(S.apply, on); el.setAttribute('aria-pressed', String(on)); el.textContent = t(on ? 'notifyOn' : 'notify'); return true; }
        case 'apdf': out('save'); return true;
        case 'aprint': out('print'); return true;
        case 'ashare': out('share'); return true;
        case 'adone': note1({ d: h.today() }); return true;
        case 'aundo': note1(null); return true;
        case 'aok': note1({ r: 'ok', rd: h.today() }); return true;
        case 'ano': note1({ r: 'no', rd: h.today() }); return true;
        case 'anew': note1(null); h.nav(hash(0)); return true;
        case 'acal': calendar(); return true;
        default: return false;
      }
    }
    function clear() { const keep = {}; if (S.page === 'apply' && plan() && plan().ask) A.groups(S.apply, ctx()).filter(g => g.rows).forEach(g => { keep[g.key] = [{}]; }); V = Object.assign({ rep: {}, host: {}, obj: {} }, keep); quiz = []; ydText = {}; $('#printroot').innerHTML = ''; }
    const hash = i => 'apply-' + S.apply + (i ? '-' + (i + 1) : '');
    window.addEventListener('afterprint', () => { document.body.classList.remove('printing'); $('#printroot').innerHTML = ''; });
    return { render, onInput, onChange, onClick, official, hash, mine, follow, update, doneOn, busy: filled, t, copyText, out };
  }
  root.ApplyUI = { create, U };
})(window);
