/* Οδηγός επιδομάτων: interface logic. Engine and DATA are loaded before this file. */
(function () {
  'use strict';

  const o = (v, el, en) => ({ v, el, en });
  const yn = [o('yes', 'Ναι', 'Yes'), o('no', 'Όχι', 'No')];
  const ynu = [o('yes', 'Ναι', 'Yes'), o('no', 'Όχι', 'No'), o('unsure', 'Δεν ξέρω', 'Not sure')];

  const UI = {
    brand: { el: 'Οδηγός επιδομάτων', en: 'Benefits guide' },
    navCheck: { el: 'Έλεγχος δικαιωμάτων', en: 'Eligibility check' },
    navLib: { el: 'Όλα τα επιδόματα', en: 'All benefits' },
    navSrc: { el: 'Πηγές & μέθοδος', en: 'Sources & method' },
    heroTitle: { el: 'Ποια επιδόματα δικαιούστε;', en: 'Which benefits are you entitled to?' },
    heroLead: { el: 'Απαντήστε σε πέντε σύντομες ενότητες. Ο οδηγός ελέγχει 13 επιδόματα με βάση τους όρους που δημοσιεύουν ο ΟΠΕΚΑ, η ΑΑΔΕ, η ΔΥΠΑ και ο e-ΕΦΚΑ, και σας δείχνει πώς να κάνετε αίτηση.', en: 'Answer five short sections. The guide checks 13 benefits against the terms published by OPEKA, AADE, DYPA and e-EFKA, and shows you how to apply.' },
    start: { el: 'Ξεκινήστε τον έλεγχο', en: 'Start the check' },
    example: { el: 'Δείτε παράδειγμα', en: 'See an example' },
    f1: { el: '13 επιδόματα', en: '13 benefits' },
    f2: { el: 'περίπου 4 λεπτά', en: 'about 4 minutes' },
    f3: { el: 'Οι απαντήσεις μένουν στη συσκευή σας', en: 'Answers stay on your device' },
    f4: { el: 'Πηγές ελέγχθηκαν στις ', en: 'Sources checked on ' },
    previewTag: { el: 'Παράδειγμα αποτελέσματος', en: 'Example result' },
    previewNote: { el: 'Οικογένεια με 2 παιδιά, ενοίκιο 380 €, εισόδημα 14.000 €. Δεν είναι δικά σας στοιχεία.', en: 'Family with 2 children, €380 rent, €14,000 income. These are not your figures.' },
    nowTitle: { el: 'Τι ισχύει αυτή την περίοδο', en: 'What is happening now' },
    now: {
      el: [
        ['Επίδομα παιδιού Α21', 'Η πλατφόρμα δέχεται νέες αιτήσεις και τροποποιήσεις του 2026 έως 15 Ιανουαρίου 2027.'],
        ['Επίδομα θέρμανσης', 'Η προκαταβολή πιστώθηκε στις 23 Δεκεμβρίου. Η εξόφληση έρχεται έως 28 Μαΐου 2027.'],
        ['Επίδομα γέννησης', 'Αυξημένο με τον ν. 5355/2026. Τα αναδρομικά πληρώνονται έως 31 Δεκεμβρίου 2026.'],
        ['Από 1 Ιανουαρίου 2027', 'Οι συντάξεις αυξάνονται 2,9% και τα αναπηρικά επιδόματα ακολουθούν το ίδιο ποσοστό.'],
      ],
      en: [
        ['A21 child benefit', 'The platform takes new 2026 applications and changes until 15 January 2027.'],
        ['Heating allowance', 'The advance was paid on 23 December. The balance follows by 28 May 2027.'],
        ['Birth allowance', 'Raised by Law 5355/2026. Back pay is due by 31 December 2026.'],
        ['From 1 January 2027', 'Pensions rise 2.9% and disability benefits follow the same rate.'],
      ],
    },
    step: { el: 'Ενότητα', en: 'Section' },
    of: { el: 'από', en: 'of' },
    back: { el: 'Πίσω', en: 'Back' },
    next: { el: 'Συνέχεια', en: 'Continue' },
    seeResults: { el: 'Δείτε τα αποτελέσματα', en: 'See results' },
    required: { el: 'Συμπληρώστε αυτό το πεδίο.', en: 'Please fill in this field.' },
    optional: { el: 'προαιρετικό', en: 'optional' },
    resTitle: { el: 'Τα αποτελέσματά σας', en: 'Your results' },
    resLead: { el: 'Ενδεικτικός έλεγχος με βάση τις απαντήσεις σας. Η τελική κρίση ανήκει πάντα στον αρμόδιο φορέα.', en: 'An indicative check based on your answers. The final decision always rests with the agency.' },
    edit: { el: 'Αλλαγή απαντήσεων', en: 'Change answers' },
    restart: { el: 'Νέος έλεγχος', en: 'Start over' },
    copy: { el: 'Αντιγραφή σύνοψης', en: 'Copy summary' },
    copied: { el: 'Η σύνοψη αντιγράφηκε.', en: 'Summary copied.' },
    copyFail: { el: 'Επιλέξτε και αντιγράψτε το κείμενο παρακάτω.', en: 'Select and copy the text below.' },
    gLikely: { el: 'Πιθανώς δικαιούστε', en: 'You likely qualify' },
    gCheck: { el: 'Χρειάζεται έλεγχος', en: 'Needs checking' },
    gNo: { el: 'Δεν φαίνεται να δικαιούστε', en: 'You do not appear to qualify' },
    gNa: { el: 'Δεν αφορούν την περίπτωσή σας', en: 'Not relevant to your situation' },
    stLikely: { el: 'Πιθανό', en: 'Likely' },
    stCheck: { el: 'Έλεγχος', en: 'Check' },
    stNo: { el: 'Όχι', en: 'No' },
    stNa: { el: 'Δεν αφορά', en: 'N/A' },
    winOpen: { el: 'Ανοιχτό', en: 'Open' },
    winDeadline: { el: 'Με προθεσμία', en: 'Deadline' },
    winClosed: { el: 'Κλειστό τώρα', en: 'Closed now' },
    winAuto: { el: 'Αυτόματο', en: 'Automatic' },
    yourCheck: { el: 'Ο έλεγχός σας', en: 'Your check' },
    terms: { el: 'Βασικοί όροι', en: 'Key conditions' },
    amount: { el: 'Ποσό', en: 'Amount' },
    howTo: { el: 'Πώς κάνετε αίτηση', en: 'How to apply' },
    docs: { el: 'Δικαιολογητικά', en: 'Documents' },
    timing: { el: 'Χρονοδιάγραμμα', en: 'Timing' },
    note: { el: 'Σημείωση', en: 'Note' },
    sources: { el: 'Πηγές', en: 'Sources' },
    official: { el: 'επίσημη', en: 'official' },
    press: { el: 'δημοσίευμα', en: 'press' },
    summaryLikely: { el: 'πιθανά', en: 'likely' },
    summaryCheck: { el: 'προς έλεγχο', en: 'to check' },
    summaryNo: { el: 'όχι', en: 'no' },
    nextSteps: { el: 'Ξεκινήστε από εδώ', en: 'Start here' },
    goTitle: { el: 'Επόμενο βήμα', en: 'Next step' },
    goHint: { el: 'Η αίτηση γίνεται στην επίσημη σελίδα, με τους δικούς σας κωδικούς Taxisnet. Εδώ δεν ζητάμε κωδικούς.', en: 'You apply on the official page with your own Taxisnet codes. This site never asks for passwords.' },
    acctLine: { el: 'Επικοινώνησε με τον λογιστή σου για το συγκεκριμένο επίδομα.', en: 'Contact your accountant about this specific benefit.' },
    starTip: { el: 'Όπου βλέπετε *, πατήστε το για μια απλή εξήγηση.', en: 'Wherever you see *, tap it for a plain explanation.' },
    apkTitle: { el: 'Εγκατάσταση στο κινητό', en: 'Install on your phone' },
    apkLead: { el: 'Δωρεάν. Στο Android παίρνετε και ειδοποιήσεις πριν λήξει μια προθεσμία και όταν ανοίγει ή προστίθεται επίδομα.', en: 'Free. On Android you also get notifications before a deadline and when a benefit opens or is added.' },
    apkBtn: { el: 'Κατεβάστε το APK', en: 'Download the APK' },
    andTitle: { el: 'Android', en: 'Android' },
    apkSteps: { el: ['Πατήστε «Κατεβάστε το APK» από το κινητό σας.', 'Ανοίξτε το αρχείο όταν κατέβει.', 'Αν το Android ρωτήσει, επιτρέψτε την εγκατάσταση από αυτή την πηγή και ύστερα πατήστε «Εγκατάσταση».'], en: ['Tap “Download the APK” on your phone.', 'Open the file when it has downloaded.', 'If Android asks, allow installing from this source, then tap “Install”.'] },
    iosTitle: { el: 'iPhone και iPad', en: 'iPhone and iPad' },
    iosSteps: { el: ['Ανοίξτε αυτή τη σελίδα στο Safari.', 'Πατήστε το κουμπί Κοινοποίηση (το τετράγωνο με το βέλος).', 'Διαλέξτε «Προσθήκη στην αρχική οθόνη».'], en: ['Open this page in Safari.', 'Tap the Share button (the square with an arrow).', 'Choose “Add to Home Screen”.'] },
    iosNote: { el: 'Δεν είναι εφαρμογή του App Store και δεν στέλνει ειδοποιήσεις στο iPhone· ανοίξτε την για να δείτε τα νεότερα.', en: 'It is not an App Store app and cannot send notifications on iPhone; open it to see the latest.' },
    helpLabel: { el: 'Εξήγηση', en: 'Explanation' },
    nextNone: { el: 'Με τις απαντήσεις σας δεν προέκυψε επίδομα με ανοιχτή αίτηση. Δείτε τις ενότητες παρακάτω για προθεσμίες και εναλλακτικές.', en: 'Your answers did not point to a benefit with an open application. See the sections below for deadlines and alternatives.' },
    libTitle: { el: 'Όλα τα επιδόματα', en: 'All benefits' },
    libLead: { el: 'Οι όροι, τα ποσά και οι προθεσμίες κάθε επιδόματος, όπως ελέγχθηκαν στις πηγές.', en: 'Conditions, amounts and deadlines for each benefit, as checked against the sources.' },
    search: { el: 'Αναζήτηση επιδόματος', en: 'Search benefits' },
    all: { el: 'Όλα', en: 'All' },
    srcTitle: { el: 'Πηγές και μέθοδος', en: 'Sources and method' },
    srcLead: { el: 'Κάθε όρος προέρχεται από σελίδα δημόσιου φορέα ή από δημοσίευμα που αναφέρεται ρητά. Τα όρια και τα ποσά ελέγχθηκαν στις ', en: 'Every condition comes from a public-authority page or from a report named explicitly. Limits and amounts were checked on ' },
    methodH: { el: 'Πώς γίνεται ο έλεγχος', en: 'How the check works' },
    method: {
      el: ['Κάθε επίδομα έχει δικούς του κανόνες: εισόδημα, περιουσία, διαμονή, σύνθεση νοικοκυριού και προθεσμίες. Ο οδηγός εφαρμόζει τους αριθμητικούς όρους στις απαντήσεις σας και σημειώνει όσα δεν μπορεί να ελέγξει.', 'Ο υπολογισμός του ισοδύναμου εισοδήματος (Α21, επίδομα γέννησης) χρησιμοποιεί την κλίμακα 1 / 0,5 / 0,25.', 'Τα ποσά είναι εκτιμήσεις. Η πραγματική πληρωμή προκύπτει από τα στοιχεία του φορέα.'],
      en: ['Each benefit has its own rules: income, property, residence, household makeup and deadlines. The guide applies the numeric conditions to your answers and flags what it cannot check.', 'Equivalised income (A21, birth allowance) uses the 1 / 0.5 / 0.25 scale.', 'Amounts are estimates. The real payment comes from the agency’s own data.'],
    },
    limitsH: { el: 'Όρια του εργαλείου', en: 'What this tool cannot do' },
    limits: {
      el: ['Δεν είναι επίσημη υπηρεσία και δεν υποβάλλει αιτήσεις.', 'Δεν στέλνει τίποτα πουθενά: οι απαντήσεις μένουν στον browser σας και χάνονται όταν κλείσετε τη σελίδα.', 'Οι κανόνες αλλάζουν. Επιβεβαιώστε πάντα στον φορέα πριν αποφασίσετε.', 'Δύο πεδία έχουν αβεβαιότητα στις πηγές: το ύψος του επιδόματος γέννησης για 4ο παιδί και πάνω, και η τρέχουσα μορφή του επιδόματος ανεργίας.'],
      en: ['It is not an official service and does not submit applications.', 'It sends nothing anywhere: your answers stay in your browser and disappear when you close the page.', 'Rules change. Always confirm with the agency before you decide.', 'Two points are uncertain in the sources: the birth allowance for a 4th child and above, and the current form of the unemployment benefit.'],
    },
    footer: { el: 'Ανεξάρτητος οδηγός, όχι επίσημη υπηρεσία του Δημοσίου. Ισχύον: ', en: 'An independent guide, not an official government service. Current as of ' },
    help: { el: 'Βοήθεια από φορείς: γραμμή ΟΠΕΚΑ 1555 και Κέντρα Κοινότητας.', en: 'Help from the agencies: OPEKA line 1555 and Community Centres.' },
    unit_years: { el: 'έτη', en: 'years' },
    unit_days: { el: 'ημέρες', en: 'days' },
  };

  // ---------- Questionnaire configuration ----------
  const STEPS = [
    {
      t: { el: 'Εσείς', en: 'About you' },
      fields: [
        { k: 'age', type: 'num', min: 16, max: 110, unit: 'years', req: true, l: { el: 'Η ηλικία σας', en: 'Your age' } },
        { k: 'cit', type: 'radio', req: true, l: { el: 'Ιθαγένεια ή καθεστώς', en: 'Citizenship or status' }, opts: [o('gr', 'Έλληνας / Ελληνίδα', 'Greek citizen'), o('eu', 'Πολίτης ΕΕ, ΕΟΧ ή Ελβετίας', 'EU, EEA or Swiss citizen'), o('prot', 'Πρόσφυγας ή δικαιούχος διεθνούς προστασίας', 'Refugee or beneficiary of international protection'), o('homog', 'Ομογενής με ειδική ταυτότητα', 'Co-ethnic Greek with a special ID'), o('third', 'Υπήκοος τρίτης χώρας (άλλο καθεστώς)', 'Third-country national (other status)')], stack: true },
        { k: 'res', type: 'num', min: 0, max: 90, unit: 'years', req: true, l: { el: 'Έτη νόμιμης και μόνιμης διαμονής στην Ελλάδα', en: 'Years of legal permanent residence in Greece' }, h: { el: 'Για Έλληνες πολίτες, τα έτη που ζείτε στην Ελλάδα.', en: 'For Greek citizens, the years you have lived in Greece.' } },
        { k: 'marital', type: 'radio', req: true, l: { el: 'Οικογενειακή κατάσταση', en: 'Family status' }, opts: [o('single', 'Άγαμος/η, διαζευγμένος/η ή χήρος/α', 'Single, divorced or widowed'), o('married', 'Έγγαμος/η ή σε σύμφωνο συμβίωσης', 'Married or in a civil partnership')], stack: true },
      ],
    },
    {
      t: { el: 'Νοικοκυριό', en: 'Household' },
      fields: [
        { k: 'adults', type: 'num', min: 1, max: 10, def: 1, req: true, l: { el: 'Ενήλικες στο νοικοκυριό (μαζί με εσάς)', en: 'Adults in the household (including you)' } },
        { k: 'minors', type: 'num', min: 0, max: 12, def: 0, req: true, l: { el: 'Ανήλικα παιδιά (κάτω των 18)', en: 'Children under 18' } },
        { k: 'students', type: 'num', min: 0, max: 8, def: 0, req: true, l: { el: 'Παιδιά 18–24 ετών που σπουδάζουν', en: 'Children aged 18–24 in education' }, h: { el: 'Μετρούν και στους ενήλικες παραπάνω.', en: 'They also count in the adults above.' } },
        { k: 'baby', type: 'radio', def: 'none', l: { el: 'Εγκυμοσύνη ή πρόσφατη γέννηση', en: 'Pregnancy or recent birth' }, opts: [o('none', 'Καμία', 'None'), o('pregnant', 'Έγκυος', 'Expecting'), o('b0_3', 'Γέννηση πριν από 0–3 μήνες', 'Born 0–3 months ago'), o('b3_8', 'Γέννηση πριν από 3–8 μήνες', 'Born 3–8 months ago')], h: { el: 'Αν έχει γεννηθεί, συμπεριλάβετε το νεογέννητο στα ανήλικα παιδιά.', en: 'If the baby is born, include it in the children under 18.' } },
        { k: 'mom', type: 'radio', def: 'employee', if: a => a.baby && a.baby !== 'none', l: { el: 'Εργασία της μητέρας', en: 'The mother’s work' }, opts: [o('employee', 'Μισθωτή', 'Employee'), o('self', 'Αυτοαπασχολούμενη', 'Self-employed'), o('other', 'Άνεργη ή δεν εργάζεται', 'Unemployed or not working')] },
        { k: 'ins2y', type: 'num', min: 0, max: 800, unit: 'days', opt: true, if: a => a.baby && a.baby !== 'none' && (a.mom || 'employee') === 'employee', l: { el: 'Ημέρες ασφάλισης (ένσημα) της μητέρας τα τελευταία 2 έτη', en: 'Mother’s insurance days over the last 2 years' } },
        { k: 'dis', type: 'radio', def: 'none', l: { el: 'Πιστοποιημένη αναπηρία (ΚΕΠΑ) σε εσάς ή μέλος του νοικοκυριού', en: 'Certified disability (KEPA) in you or a household member' }, opts: [o('none', 'Όχι', 'No'), o('kepa67', 'Ναι, 67% ή πάνω', 'Yes, 67% or more'), o('kepa_lt67', 'Ναι, κάτω από 67%', 'Yes, below 67%'), o('pending', 'Δεν έχει πιστοποιηθεί ακόμη', 'Not certified yet')], stack: true },
      ],
    },
    {
      t: { el: 'Εισόδημα & περιουσία', en: 'Income & assets' },
      fields: [
        { k: 'tax', type: 'radio', req: true, l: { el: 'Έχουν υποβάλει φορολογική δήλωση για το 2025 όλοι οι ενήλικες;', en: 'Have all adults filed a 2025 tax return?' }, opts: ynu },
        { k: 'income', type: 'num', min: 0, max: 5000000, unit: 'eur', req: true, l: { el: 'Συνολικό ετήσιο φορολογητέο εισόδημα του νοικοκυριού (2025)', en: 'Total annual taxable household income (2025)' }, h: { el: 'Από την εκκαθάριση της δήλωσης Ε1, για όλα τα μέλη μαζί.', en: 'From your processed E1 return, all members together.' } },
        { k: 'income6', type: 'num', min: 0, max: 5000000, unit: 'eur', opt: true, if: a => num(a.income) !== null && num(a.income) <= 12000, l: { el: 'Εισόδημα του νοικοκυριού τους τελευταίους 6 μήνες', en: 'Household income over the last 6 months' }, h: { el: 'Για το Ελάχιστο Εγγυημένο Εισόδημα. Αν το αφήσετε κενό, χρησιμοποιείται το μισό του ετήσιου.', en: 'For the Guaranteed Minimum Income. If left blank, half the annual income is used.' } },
        { k: 'property', type: 'num', min: 0, max: 50000000, def: 0, unit: 'eur', l: { el: 'Συνολική αξία ακινήτων (όπως στο ΕΝΦΙΑ)', en: 'Total property value (as on your ENFIA notice)' } },
        { k: 'deposits', type: 'num', min: 0, max: 50000000, def: 0, unit: 'eur', l: { el: 'Καταθέσεις, μετοχές και ομόλογα (σύνολο)', en: 'Deposits, shares and bonds (total)' } },
        { k: 'cars', type: 'radio', def: '0', l: { el: 'Επιβατικά αυτοκίνητα στο νοικοκυριό', en: 'Passenger cars in the household' }, opts: [o('0', '0', '0'), o('1', '1', '1'), o('2', '2', '2'), o('3', '3 ή περισσότερα', '3 or more')] },
        { k: 'carsHigh', type: 'radio', def: 'no', if: a => num(a.income) !== null && num(a.income) <= 12000, l: { el: 'Η συνολική αντικειμενική αξία οχημάτων ξεπερνά τα 6.000 €;', en: 'Do your vehicles have a combined objective value above €6,000?' }, opts: yn },
        { k: 'luxury', type: 'radio', def: 'no', l: { el: 'Πληρώνετε φόρο πολυτελούς διαβίωσης;', en: 'Do you pay luxury living tax?' }, opts: yn },
      ],
    },
    {
      t: { el: 'Στέγαση & ενέργεια', en: 'Housing & energy' },
      fields: [
        { k: 'housing', type: 'radio', req: true, l: { el: 'Η κύρια κατοικία σας', en: 'Your main home' }, opts: [o('rent', 'Νοικιάζω', 'I rent'), o('own', 'Είναι δική μου', 'I own it'), o('free', 'Μένω δωρεάν (π.χ. σε συγγενή)', 'I live there free (e.g. with family)')] },
        { k: 'rent', type: 'num', min: 0, max: 20000, unit: 'eur', req: true, if: a => a.housing === 'rent', l: { el: 'Μηνιαίο ενοίκιο', en: 'Monthly rent' } },
        { k: 'lease', type: 'radio', req: true, if: a => a.housing === 'rent', l: { el: 'Έχει δηλωθεί ηλεκτρονικό μισθωτήριο στην ΑΑΔΕ;', en: 'Has an electronic lease been declared to AADE?' }, opts: ynu },
        { k: 'relLandlord', type: 'radio', def: 'no', if: a => a.housing === 'rent', l: { el: 'Ο ιδιοκτήτης είναι σύζυγος, σύντροφος ή συγγενής α΄ βαθμού;', en: 'Is the landlord a spouse, partner or first-degree relative?' }, opts: yn },
        { k: 'elec', type: 'radio', req: true, l: { el: 'Το ρεύμα της κύριας κατοικίας είναι στο όνομα μέλους του νοικοκυριού;', en: 'Is the main home’s electricity in a household member’s name?' }, opts: ynu },
        { k: 'heating', type: 'select', req: true, l: { el: 'Κύριο μέσο θέρμανσης', en: 'Main heating' }, opts: [o('oil', 'Πετρέλαιο θέρμανσης ή κηροζίνη', 'Heating oil or kerosene'), o('gas', 'Φυσικό αέριο', 'Natural gas'), o('lpg', 'Υγραέριο', 'LPG'), o('wood', 'Καυσόξυλα', 'Firewood'), o('pellet', 'Πέλετ', 'Pellets'), o('district', 'Τηλεθέρμανση', 'District heating'), o('electric', 'Ρεύμα (κλιματιστικό ή αντιστάσεις)', 'Electricity (air conditioning or resistance)'), o('none', 'Καμία θέρμανση', 'No heating')] },
        { k: 'stu', type: 'radio', def: 'no', l: { el: 'Σπουδάζει κάποιος στο νοικοκυριό σε άλλη πόλη και νοικιάζει εκεί σπίτι;', en: 'Is someone in the household studying in another city and renting a home there?' }, opts: yn },
        { k: 'stuLoc', type: 'radio', def: 'attica', if: a => a.stu === 'yes', l: { el: 'Πού βρίσκεται η σχολή;', en: 'Where is the university?' }, opts: [o('attica', 'Αττική ή Θεσσαλονίκη', 'Attica or Thessaloniki'), o('other', 'Αλλού', 'Elsewhere')] },
        { k: 'stuShare', type: 'radio', def: 'no', if: a => a.stu === 'yes', l: { el: 'Μοιράζεται το σπίτι με άλλον φοιτητή;', en: 'Does the student share the home with another student?' }, opts: yn },
      ],
    },
    {
      t: { el: 'Εργασία & ηλικία', en: 'Work & age' },
      fields: [
        { k: 'emp', type: 'radio', req: true, l: { el: 'Η κατάστασή σας στην εργασία', en: 'Your work situation' }, opts: [o('employee', 'Μισθωτός/ή', 'Employee'), o('self', 'Αυτοαπασχολούμενος/η', 'Self-employed'), o('lost', 'Έχασα τη δουλειά μου τις τελευταίες 60 ημέρες', 'Lost my job in the last 60 days'), o('unemp_long', 'Άνεργος/η για περισσότερο από 60 ημέρες', 'Unemployed for more than 60 days'), o('student', 'Φοιτητής/τρια', 'Student'), o('retired', 'Συνταξιούχος', 'Retired'), o('other', 'Άλλο', 'Other')], stack: true },
        { k: 'days14', type: 'num', min: 0, max: 450, unit: 'days', opt: true, if: a => a.emp === 'lost' || a.emp === 'unemp_long', l: { el: 'Ημέρες ασφάλισης στους 14 μήνες πριν τη λήξη της εργασίας', en: 'Insurance days in the 14 months before the job ended' }, h: { el: 'Χωρίς τους 2 τελευταίους μήνες.', en: 'Excluding the last 2 months.' } },
        { k: 'resigned', type: 'radio', def: 'no', if: a => a.emp === 'lost' || a.emp === 'unemp_long', l: { el: 'Παραιτηθήκατε οικειοθελώς;', en: 'Did you resign voluntarily?' }, opts: yn },
        { k: 'pension', type: 'radio', def: 'none', if: a => num(a.age) !== null && num(a.age) >= 67, l: { el: 'Λαμβάνετε σύνταξη ή άλλη παροχή;', en: 'Do you receive a pension or other benefit?' }, opts: [o('none', 'Όχι', 'No'), o('small', 'Ναι, κάτω από 419 € τον μήνα', 'Yes, below €419 a month'), o('large', 'Ναι, πάνω από 419 € τον μήνα', 'Yes, above €419 a month')] },
      ],
    },
  ];

  // Plain-language explanations shown behind the * button.
  const XH = {
    cit: { el: 'Το καθεστώς σας καθορίζει πόσα χρόνια διαμονής χρειάζεστε για κάθε επίδομα. Αν δεν είστε σίγουρος/η, δείτε την ταυτότητα ή την άδεια διαμονής σας.', en: 'Your status decides how many years of residence each benefit needs. If you are not sure, check your ID or residence permit.' },
    res: { el: 'Μετράμε μόνο τα χρόνια που ζείτε νόμιμα στην Ελλάδα. Ένας κατά προσέγγιση αριθμός αρκεί.', en: 'Count only the years you have lived legally in Greece. A rough number is enough.' },
    marital: { el: 'Το σύμφωνο συμβίωσης είναι νομικά αναγνωρισμένη συμβίωση και μετράει όπως ο γάμος. Αν δεν έχετε ούτε γάμο ούτε σύμφωνο, διαλέξτε την πρώτη επιλογή.', en: 'A civil partnership (σύμφωνο συμβίωσης) is a legally registered relationship and counts like marriage. If you have neither, choose the first option.' },
    adults: { el: 'Ενήλικας είναι όποιος είναι 18 ετών ή μεγαλύτερος και ζει στο ίδιο σπίτι και οικονομικά μαζί σας. Μετρήστε και τον εαυτό σας.', en: 'An adult is anyone aged 18 or over who lives in your home and shares your finances. Count yourself too.' },
    minors: { el: 'Παιδιά κάτω των 18 που ζουν μαζί σας και είναι εξαρτώμενα. Αν υπάρχει νεογέννητο, μετρήστε το κι αυτό.', en: 'Children under 18 who live with you and depend on you. Count a newborn too.' },
    students: { el: 'Παιδιά 18 έως 24 ετών που σπουδάζουν και εξαρτώνται από εσάς. Μετρούν και στους ενήλικες που γράψατε παραπάνω.', en: 'Children aged 18 to 24 who study and depend on you. They also count in the adults you entered above.' },
    baby: { el: 'Τα επιδόματα γέννησης και μητρότητας έχουν προθεσμίες που ξεκινούν από την ημέρα της γέννησης. Γι’ αυτό ρωτάμε πότε έγινε.', en: 'Birth and maternity allowances have deadlines counted from the birth date. That is why we ask when it happened.' },
    ins2y: { el: 'Ένσημα είναι οι ημέρες ασφάλισης. Φαίνονται στο myEFKA (efka.gov.gr) ή ρωτήστε τον λογιστή σας. Αν δεν ξέρετε, αφήστε το κενό.', en: 'Insurance days (“ένσημα”) are the days of social-security contributions. See myEFKA (efka.gov.gr) or ask your accountant. If you do not know, leave it blank.' },
    dis: { el: 'Το ΚΕΠΑ είναι η επιτροπή που πιστοποιεί το ποσοστό αναπηρίας. Χωρίς πιστοποίηση δεν δίνονται τα επιδόματα αναπηρίας.', en: 'KEPA is the committee that certifies a disability percentage. Without certification, disability benefits are not paid.' },
    tax: { el: 'Η φορολογική δήλωση (Ε1) για εισοδήματα του 2025 υποβάλλεται το 2026. Χωρίς δήλωση τα περισσότερα επιδόματα δεν μπορούν να υπολογιστούν.', en: 'The tax return (E1) for 2025 income is filed in 2026. Without it, most benefits cannot be calculated.' },
    income: { el: 'Το ποσό από το εκκαθαριστικό της δήλωσης (συνολικό εισόδημα). Δεν είναι ο μισθός που παίρνετε στο χέρι. Προσθέστε τα ποσά όλων των ενηλίκων του σπιτιού.', en: 'The amount on the tax return’s assessment (total income). It is not your take-home pay. Add up all adults in the home.' },
    income6: { el: 'Όσα έχει εισπράξει όλο το νοικοκυριό τους τελευταίους 6 μήνες (μισθοί, συντάξεις, επιδόματα). Αν δεν ξέρετε, αφήστε το κενό.', en: 'What the whole household received in the last 6 months (wages, pensions, benefits). If you do not know, leave it blank.' },
    property: { el: 'Το άθροισμα της αξίας όλων των ακινήτων του νοικοκυριού, όπως αναγράφεται στο ΕΝΦΙΑ (και η κατοικία σας). Αν δεν έχετε ακίνητα, γράψτε 0.', en: 'The total value of all the household’s property as shown on the ENFIA notice, including your home. If you own none, enter 0.' },
    deposits: { el: 'Το σύνολο των λογαριασμών σε τράπεζες, μετοχών και ομολόγων όλων των μελών. Ένας στρογγυλός αριθμός αρκεί.', en: 'The total of all members’ bank accounts, shares and bonds. A round number is enough.' },
    carsHigh: { el: 'Αντικειμενική αξία είναι η αξία που ορίζει το κράτος για κάθε όχημα, όχι η τιμή που το αγοράσατε. Αν δεν ξέρετε, ρωτήστε τον λογιστή σας.', en: 'Objective value is the value the state assigns to each vehicle, not what you paid. If you do not know, ask your accountant.' },
    luxury: { el: 'Ο φόρος πολυτελούς διαβίωσης αφορά πολύ υψηλές δαπάνες. Οι περισσότεροι δεν τον πληρώνουν. Αν δεν ξέρετε, ρωτήστε τον λογιστή σας.', en: 'Luxury living tax applies to very high spending. Most people do not pay it. If you are unsure, ask your accountant.' },
    lease: { el: 'Ηλεκτρονικό μισθωτήριο είναι το συμβόλαιο ενοικίου που ο ιδιοκτήτης δηλώνει στην ΑΑΔΕ και παίρνει αριθμό. Ρωτήστε τον ιδιοκτήτη αν το έχει δηλώσει.', en: 'An electronic lease is the rent contract the landlord declares to AADE and which gets a number. Ask your landlord if it has been declared.' },
    relLandlord: { el: 'Συγγενείς α΄ βαθμού είναι οι γονείς και τα παιδιά σας. Ο/η σύζυγος και ο/η σύντροφος μετρούν κι αυτοί.', en: 'First-degree relatives are your parents and children. A spouse or partner counts too.' },
    elec: { el: 'Δείτε στον λογαριασμό ρεύματος: το όνομα του πελάτη πρέπει να είναι κάποιου μέλους του νοικοκυριού, όχι του ιδιοκτήτη.', en: 'Check your electricity bill: the customer name must be a household member, not the landlord.' },
    heating: { el: 'Διαλέξτε αυτό που χρησιμοποιείτε περισσότερο τον χειμώνα.', en: 'Choose what you use most in winter.' },
    stu: { el: 'Το φοιτητικό στεγαστικό αφορά φοιτητές που νοικιάζουν σπίτι σε άλλη πόλη από αυτή της οικογενειακής κατοικίας.', en: 'The student housing allowance is for students who rent a home in a different city from the family home.' },
    emp: { el: 'Για το επίδομα ανεργίας μετράει πώς τελείωσε η εργασία (απόλυση ή λήξη σύμβασης) και ότι η αίτηση γίνεται μέσα σε 60 ημέρες.', en: 'For unemployment benefit it matters how the job ended (dismissal or end of contract) and that you apply within 60 days.' },
    days14: { el: 'Ημέρες ασφάλισης («ένσημα») σε αυτό το διάστημα. Φαίνονται στο myEFKA ή ρωτήστε τον λογιστή σας. Αν δεν ξέρετε, αφήστε το κενό.', en: 'Insurance days (“ένσημα”) in that period. See myEFKA or ask your accountant. If you do not know, leave it blank.' },
    resigned: { el: 'Αν παραιτηθήκατε μόνοι σας, συνήθως δεν δίνεται επίδομα ανεργίας, εκτός από ειδικές περιπτώσεις.', en: 'If you resigned by choice, unemployment benefit is usually not paid, apart from special cases.' },
    pension: { el: 'Το σύνολο της μηνιαίας σύνταξης από όλους τους φορείς μαζί.', en: 'Your total monthly pension from all funds together.' }
  };
  STEPS.forEach(st => st.fields.forEach(f => { if (XH[f.k]) f.x = XH[f.k]; }));

  function num(v) { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; }

  const EXAMPLE = {
    age: '38', cit: 'gr', res: '38', marital: 'married', adults: '2', minors: '2', students: '0', baby: 'none', dis: 'none',
    tax: 'yes', income: '14000', property: '40000', deposits: '3000', cars: '1', luxury: 'no',
    housing: 'rent', rent: '380', lease: 'yes', relLandlord: 'no', elec: 'yes', heating: 'gas', stu: 'no', emp: 'employee',
  };

  // ---------- State ----------
  const S = { lang: 'el', view: 'check', phase: 'intro', step: 0, a: {}, open: {}, libCat: 'all', libQ: '' };
  const hot = (window.claude && window.claude.hot) || null;
  try { const l = localStorage.getItem('epid_lang'); if (l === 'el' || l === 'en') S.lang = l; } catch (e) { /* no storage */ }

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = k => UI[k][S.lang];
  const X = o => o[S.lang];

  function applyDefaults() {
    STEPS.forEach(st => st.fields.forEach(f => { if (f.def !== undefined && (S.a[f.k] === undefined || S.a[f.k] === '')) S.a[f.k] = String(f.def); }));
  }
  function save() { if (hot && hot.snapshot) hot.snapshot(() => ({ lang: S.lang, view: S.view, phase: S.phase, step: S.step, a: S.a })); }

  // ---------- Static text ----------
  function setStatic() {
    document.documentElement.lang = S.lang;
    $$('[data-i]').forEach(n => { n.textContent = T(n.getAttribute('data-i')); });
    $('#verified').textContent = window.DATA.verified[S.lang];
    $('#verified2').textContent = window.DATA.verified[S.lang];
    $('#verified3').textContent = window.DATA.verified[S.lang];
    $$('.langbtn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === S.lang)));
    $('#libq').placeholder = T('search');
  }

  function showView(v) {
    S.view = v;
    ['check', 'library', 'sources'].forEach(n => { $('#view-' + n).hidden = n !== v; });
    $$('.nav button').forEach(b => b.setAttribute('aria-current', String(b.dataset.view === v)));
    save();
  }

  // ---------- Intro ----------
  function renderIntro() {
    renderApk();
    const now = UI.now[S.lang];
    $('#now').innerHTML = now.map(([h, t]) => `<li><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('');
    const ex = Engine.evaluate(EXAMPLE).results.filter(r => ['a21', 'housing', 'eee'].includes(r.id));
    $('#preview').innerHTML = ex.map(r => {
      const b = window.DATA.benefits.find(x => x.id === r.id);
      return `<li class="prow"><span class="pill s-${r.status}">${esc(T('st' + cap(r.status)))}</span><span class="pname">${esc(X(b.name))}</span><span class="pest">${r.est && r.status !== 'no' ? esc(X(r.est)) : ''}</span></li>`;
    }).join('');
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  function renderApk() {
    const box = $('#apkcard'); if (!box) return;
    if (window.AndroidBridge) { box.hidden = true; box.innerHTML = ''; return; }
    const url = window.DATA.apk && window.DATA.apk.url;
    const android = url ? `<div class="platform"><h3>${esc(T('andTitle'))}</h3><ol class="plain">${UI.apkSteps[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol><div class="gobtns"><a class="btn" href="${esc(url)}" rel="noopener noreferrer">${esc(T('apkBtn'))} ↓</a></div></div>` : '';
    const ios = `<div class="platform"><h3>${esc(T('iosTitle'))}</h3><ol class="plain">${UI.iosSteps[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="gohint">${esc(T('iosNote'))}</p></div>`;
    box.hidden = false;
    box.innerHTML = `<h2>${esc(T('apkTitle'))}</h2><p>${esc(T('apkLead'))}</p><div class="platforms">${android}${ios}</div>`;
  }

  // ---------- Wizard ----------
  function unitLabel(u) { return u === 'eur' ? '€' : u === 'years' ? T('unit_years') : u === 'days' ? T('unit_days') : ''; }

  function fieldHTML(f) {
    const id = 'f_' + f.k;
    const text = esc(X(f.l)) + (f.opt ? ` <span class="opt">${esc(T('optional'))}</span>` : '');
    const star = f.x ? `<button type="button" class="ast" data-act="help" aria-expanded="false" aria-controls="${id}_x" aria-label="${esc(T('helpLabel'))}">*</button>` : '';
    const xbox = f.x ? `<div class="xbox" id="${id}_x" hidden><strong>* </strong>${esc(X(f.x))}</div>` : '';
    const hint = f.h ? `<p class="hint" id="${id}_h">${esc(X(f.h))}</p>` : '';
    const err = `<p class="err" id="${id}_e" role="alert" hidden>${esc(T('required'))}</p>`;
    let ctl = '';
    const v = S.a[f.k] === undefined ? '' : S.a[f.k];
    if (f.type === 'num') {
      ctl = `<div class="numwrap"><input class="num" type="number" inputmode="decimal" id="${id}" name="${id}" min="${f.min}" max="${f.max}" step="any" value="${esc(v)}" aria-describedby="${f.h ? id + '_h ' : ''}${id}_e"><span class="unit">${esc(unitLabel(f.unit))}</span></div>`;
      return `<div class="field" data-k="${f.k}"><div class="lblrow"><label for="${id}">${text}</label>${star}</div>${xbox}${hint}${ctl}${err}</div>`;
    }
    if (f.type === 'select') {
      ctl = `<select id="${id}" name="${id}" aria-describedby="${id}_e"><option value="">—</option>${f.opts.map(op => `<option value="${op.v}"${v === op.v ? ' selected' : ''}>${esc(op[S.lang])}</option>`).join('')}</select>`;
      return `<div class="field" data-k="${f.k}"><div class="lblrow"><label for="${id}">${text}</label>${star}</div>${xbox}${hint}${ctl}${err}</div>`;
    }
    ctl = `<div class="seg${f.stack ? ' stack' : ''}">${f.opts.map(op => `<label class="opt-l"><input type="radio" id="${id}_${op.v}" name="${id}" value="${op.v}"${v === op.v ? ' checked' : ''}><span>${esc(op[S.lang])}</span></label>`).join('')}</div>`;
    return `<div class="field" data-k="${f.k}" role="radiogroup" aria-labelledby="${id}_lg" aria-describedby="${id}_e"><div class="lblrow"><span class="lg" id="${id}_lg">${text}</span>${star}</div>${xbox}${hint}${ctl}${err}</div>`;
  }

  function renderWizard() {
    const st = STEPS[S.step];
    $('#rail').innerHTML = STEPS.map((s, i) => `<li class="${i === S.step ? 'cur' : i < S.step ? 'done' : ''}"><button type="button" data-go="${i}" ${i > S.step ? 'disabled' : ''}><span class="n">${i + 1}</span><span>${esc(X(s.t))}</span></button></li>`).join('');
    $('#stepcount').textContent = `${T('step')} ${S.step + 1} ${T('of')} ${STEPS.length}`;
    $('#bar').style.width = ((S.step + 1) / STEPS.length * 100) + '%';
    $('#steptitle').textContent = X(st.t);
    $('#startip').textContent = T('starTip');
    $('#fields').innerHTML = st.fields.map(fieldHTML).join('');
    $('#btnBack').hidden = S.step === 0;
    $('#btnNext').textContent = S.step === STEPS.length - 1 ? T('seeResults') : T('next');
    updateConditions();
  }

  function updateConditions() {
    STEPS[S.step].fields.forEach(f => {
      const w = $(`[data-k="${f.k}"]`);
      if (w) w.hidden = f.if ? !f.if(S.a) : false;
    });
  }

  function onInput(e) {
    const t = e.target;
    if (!t.name || t.name.indexOf('f_') !== 0) return;
    const k = t.name.slice(2);
    S.a[k] = t.value;
    if (k === 'marital' && t.value === 'married' && (num(S.a.adults) || 1) < 2) { S.a.adults = '2'; const i = $('#f_adults'); if (i) i.value = '2'; }
    const e2 = $('#f_' + k + '_e'); if (e2) e2.hidden = true;
    updateConditions();
    save();
  }

  function validateStep() {
    let first = null;
    STEPS[S.step].fields.forEach(f => {
      const w = $(`[data-k="${f.k}"]`);
      if (!w || w.hidden) return;
      const need = f.req && (S.a[f.k] === undefined || S.a[f.k] === '' || (f.type === 'num' && num(S.a[f.k]) === null));
      const bad = f.type === 'num' && S.a[f.k] !== '' && S.a[f.k] !== undefined && (num(S.a[f.k]) === null || num(S.a[f.k]) < f.min || num(S.a[f.k]) > f.max);
      const e = $('#f_' + f.k + '_e');
      if (need || bad) { e.hidden = false; if (!first) first = w; } else if (e) e.hidden = true;
    });
    if (first) { const c = $('input,select', first); if (c) c.focus(); first.scrollIntoView({ block: 'center' }); return false; }
    return true;
  }

  function go(phase, step) {
    S.phase = phase; if (step !== undefined) S.step = step;
    $('#intro').hidden = phase !== 'intro';
    $('#wizard').hidden = phase !== 'wizard';
    $('#results').hidden = phase !== 'results';
    if (phase === 'wizard') { applyDefaults(); renderWizard(); }
    if (phase === 'results') renderResults();
    if (phase !== 'intro') { const h = $(phase === 'wizard' ? '#steptitle' : '#restitle'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } window.scrollTo(0, 0); }
    save();
  }

  // ---------- Results ----------
  function statusLabel(s) { return T('st' + cap(s)); }
  function winBadge(w) {
    if (!w) return '';
    const m = { open: 'winOpen', deadline: 'winDeadline', closed: 'winClosed', auto: 'winAuto' }[w.state];
    return `<span class="win w-${w.state}">${esc(T(m))}</span>`;
  }
  const ICON = { true: '✓', false: '✕', check: '!', null: '•' };

  function listHTML(arr) { return `<ul class="plain">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; }

  // ---------- Official page ----------
  function actionsHTML(b) {
    const links = (window.DATA.go && window.DATA.go[b.id]) || [];
    const btns = links.map((l, i) => `<a class="btn sm${i ? ' ghost' : ''}" href="${esc(l.u)}" target="_blank" rel="noopener noreferrer">${esc(X(l.t))} ↗</a>`).join('');
    return `<section class="gobox"><h4>${esc(T('goTitle'))}</h4>${btns ? `<div class="gobtns">${btns}</div>` : ''}<p class="gohint">${esc(T('goHint'))}</p><p class="acctline">${esc(T('acctLine'))}</p></section>`;
  }

  function rowHTML(b, r, key) {
    const open = !!S.open[key];
    const status = r ? r.status : 'info';
    const left = r ? `<span class="pill s-${status}">${esc(statusLabel(status))}</span>` : `<span class="body-tag">${esc(b.body)}</span>`;
    const estimate = r && r.est && (r.status === 'likely' || r.status === 'check') ? esc(X(r.est)) : '';
    const sub = r ? `${esc(b.body)} · ${esc(X(window.DATA.cats[b.cat]))}` : esc(X(window.DATA.cats[b.cat]));
    let det = actionsHTML(b);
    if (r) {
      det += `<section><h4>${esc(T('yourCheck'))}</h4><ul class="checks">${r.reasons.map(x => `<li class="c-${String(x.ok)}"><span class="ic" aria-hidden="true">${ICON[x.ok]}</span><span>${esc(x[S.lang])}</span></li>`).join('')}</ul></section>`;
      if (r.win) det += `<section><h4>${esc(T('timing'))}</h4><p>${winBadge(r.win)} ${esc(X(r.win))}</p></section>`;
    }
    det += `<section><h4>${esc(T('amount'))}</h4><p>${esc(X(b.amount))}</p></section>`;
    det += `<section><h4>${esc(T('terms'))}</h4>${listHTML(b.crit[S.lang])}</section>`;
    det += `<section><h4>${esc(T('howTo'))}</h4><ol class="plain">${b.apply[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>`;
    det += `<section><h4>${esc(T('docs'))}</h4><p>${esc(X(b.docs))}</p></section>`;
    if (!r) det += `<section><h4>${esc(T('timing'))}</h4><p>${esc(X(b.timing))}</p></section>`;
    if (b.note) det += `<section class="notebox"><h4>${esc(T('note'))}</h4><p>${esc(X(b.note))}</p></section>`;
    det += `<section><h4>${esc(T('sources'))}</h4><ul class="plain srcs">${b.src.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(X(s.t))}</a> <span class="kind k-${s.kind}">${esc(T(s.kind))}</span></li>`).join('')}</ul></section>`;
    return `<li class="row s-${status}" data-key="${key}">
      <button type="button" class="row-head" aria-expanded="${open}" aria-controls="p_${key}">
        <span class="c-status">${left}</span>
        <span class="c-name"><span class="nm">${esc(X(b.name))}</span><span class="sub">${sub}${r && r.win ? ' ' + winBadge(r.win) : ''}</span></span>
        <span class="c-est">${estimate}</span>
        <span class="chev" aria-hidden="true"></span>
      </button>
      <div class="panel" id="p_${key}" ${open ? '' : 'hidden'}>${det}</div></li>`;
  }

  // Android app only: tell the native side which benefits apply, so reminders are personal.
  function syncBridge() {
    try {
      if (!window.AndroidBridge || S.isExample) return;
      let ids = null;
      if (S.a && Object.keys(S.a).length) ids = Engine.evaluate(S.a).results.filter(r => r.status === 'likely' || r.status === 'check').map(r => r.id);
      window.AndroidBridge.save(JSON.stringify({ lang: S.lang, eligible: ids }));
    } catch (e) { /* ignore */ }
  }

  function renderResults() {
    syncBridge();
    const { results } = Engine.evaluate(S.a);
    const by = s => results.filter(r => r.status === s);
    const likely = by('likely'), check = by('check'), no = by('no'), na = by('na');
    $('#sumcards').innerHTML = [[likely.length, 'summaryLikely', 'likely'], [check.length, 'summaryCheck', 'check'], [no.length, 'summaryNo', 'no']]
      .map(([n, k, s]) => `<div class="sum s-${s}"><span class="big">${n}</span><span>${esc(T(k))}</span></div>`).join('');
    const act = likely.concat(check).filter(r => r.win && (r.win.state === 'open' || r.win.state === 'deadline'));
    $('#nextsteps').innerHTML = act.length
      ? `<h3>${esc(T('nextSteps'))}</h3><ul>${act.slice(0, 4).map(r => { const b = bene(r.id); return `<li><strong>${esc(X(b.name))}</strong><span>${esc(X(r.win))}</span></li>`; }).join('')}</ul>`
      : `<h3>${esc(T('nextSteps'))}</h3><p>${esc(T('nextNone'))}</p>`;
    const grp = (title, arr, cls, collapsed) => {
      if (!arr.length) return '';
      const rows = `<ul class="ledger">${arr.map(r => rowHTML(bene(r.id), r, 'r_' + r.id)).join('')}</ul>`;
      return collapsed
        ? `<details class="group ${cls}"><summary><h3>${esc(title)} <span class="cnt">${arr.length}</span></h3></summary>${rows}</details>`
        : `<div class="group ${cls}"><h3>${esc(title)} <span class="cnt">${arr.length}</span></h3>${rows}</div>`;
    };
    $('#groups').innerHTML = grp(T('gLikely'), likely, 'g-likely') + grp(T('gCheck'), check, 'g-check') + grp(T('gNo'), no, 'g-no', true) + grp(T('gNa'), na, 'g-na', true);
    $('#copybox').hidden = true;
  }
  const bene = id => window.DATA.benefits.find(b => b.id === id);

  function summaryText() {
    const { results } = Engine.evaluate(S.a);
    const lines = [`${T('brand')} – ${window.DATA.verified[S.lang]}`, ''];
    [['likely', 'gLikely'], ['check', 'gCheck'], ['no', 'gNo']].forEach(([s, k]) => {
      const arr = results.filter(r => r.status === s);
      if (!arr.length) return;
      lines.push(T(k) + ':');
      arr.forEach(r => lines.push('- ' + X(bene(r.id).name) + (r.est ? ' (' + X(r.est) + ')' : '') + (r.win ? ' – ' + X(r.win) : '')));
      lines.push('');
    });
    lines.push(T('resLead'));
    return lines.join('\n');
  }

  async function copySummary() {
    const text = summaryText();
    const box = $('#copybox'), ta = $('#copytext'), msg = $('#copymsg');
    ta.value = text; box.hidden = false;
    try { await navigator.clipboard.writeText(text); msg.textContent = T('copied'); }
    catch (e) { msg.textContent = T('copyFail'); ta.focus(); ta.select(); }
  }

  // ---------- Library & sources ----------
  function renderLibrary() {
    const cats = ['all'].concat(Object.keys(window.DATA.cats));
    $('#libcats').innerHTML = cats.map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${S.libCat === c}">${esc(c === 'all' ? T('all') : X(window.DATA.cats[c]))}</button>`).join('');
    const q = S.libQ.trim().toLowerCase();
    const list = window.DATA.benefits.filter(b => (S.libCat === 'all' || b.cat === S.libCat) && (!q || (X(b.name) + ' ' + X(b.sum) + ' ' + b.body).toLowerCase().includes(q)));
    $('#liblist').innerHTML = list.map(b => `<li class="row s-info" data-key="l_${b.id}">${rowHTML(b, null, 'l_' + b.id).replace(/^<li[^>]*>/, '').replace(/<\/li>$/, '')}</li>`).join('') || `<li class="empty">—</li>`;
  }

  function renderSources() {
    const seen = {}; const rows = [];
    window.DATA.benefits.forEach(b => b.src.forEach(s => { if (!seen[s.u]) { seen[s.u] = 1; rows.push({ s, b }); } }));
    rows.sort((x, y) => (x.s.kind === y.s.kind ? 0 : x.s.kind === 'official' ? -1 : 1));
    $('#srclist').innerHTML = rows.map(({ s, b }) => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(X(s.t))}</a><span class="kind k-${s.kind}">${esc(T(s.kind))}</span><span class="for">${esc(X(b.name))}</span></li>`).join('');
    $('#method').innerHTML = `<h3>${esc(T('methodH'))}</h3>${listHTML(UI.method[S.lang])}<h3>${esc(T('limitsH'))}</h3>${listHTML(UI.limits[S.lang])}`;
  }

  // ---------- Events ----------
  function onClick(e) {
    const t = e.target.closest('button, a'); if (!t) return;
    if (t.classList.contains('row-head')) {
      const li = t.closest('.row'); const key = li.dataset.key; const open = t.getAttribute('aria-expanded') !== 'true';
      t.setAttribute('aria-expanded', String(open)); $('#p_' + key).hidden = !open; S.open[key] = open; return;
    }
    if (t.dataset.view) { showView(t.dataset.view); if (t.dataset.view === 'library') renderLibrary(); if (t.dataset.view === 'sources') renderSources(); window.scrollTo(0, 0); return; }
    if (t.dataset.lang) { S.lang = t.dataset.lang; try { localStorage.setItem('epid_lang', S.lang); } catch (x) { /* ignore */ } syncBridge(); rerender(); return; }
    if (t.dataset.go !== undefined) { go('wizard', parseInt(t.dataset.go, 10)); return; }
    if (t.dataset.act === 'help') {
      const box = $('#' + t.getAttribute('aria-controls')); const open = t.getAttribute('aria-expanded') !== 'true';
      t.setAttribute('aria-expanded', String(open)); if (box) box.hidden = !open; return;
    }
    if (t.dataset.cat) { S.libCat = t.dataset.cat; renderLibrary(); return; }
    switch (t.id) {
      case 'btnStart': S.isExample = false; showView('check'); S.a = {}; go('wizard', 0); break;
      case 'btnExample': S.isExample = true; S.a = Object.assign({}, EXAMPLE); S.open = {}; showView('check'); go('results'); break;
      case 'btnBack': go('wizard', Math.max(0, S.step - 1)); break;
      case 'btnNext': if (validateStep()) { if (S.step < STEPS.length - 1) go('wizard', S.step + 1); else go('results'); } break;
      case 'btnEdit': go('wizard', 0); break;
      case 'btnRestart': S.a = {}; S.open = {}; go('intro'); break;
      case 'btnCopy': copySummary(); break;
      default: break;
    }
  }

  function rerender() {
    setStatic(); renderIntro();
    if (S.phase === 'wizard') renderWizard();
    if (S.phase === 'results') renderResults();
    if (S.view === 'library') renderLibrary();
    if (S.view === 'sources') renderSources();
    save();
  }

  function boot(data) {
    if (data && data.a) { S.a = data.a; S.lang = data.lang || S.lang; S.phase = data.phase || 'intro'; S.step = data.step || 0; S.view = data.view || 'check'; }
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onInput);
    $('#libq').addEventListener('input', e => { S.libQ = e.target.value; renderLibrary(); });
    $('#wiz').addEventListener('submit', e => { e.preventDefault(); $('#btnNext').click(); });
    setStatic(); renderIntro(); renderSources();
    showView(S.view);
    if (S.view === 'library') renderLibrary();
    if (S.phase === 'wizard') go('wizard', S.step); else if (S.phase === 'results') go('results'); else go('intro');
    window.scrollTo(0, 0);
  }

  if (hot && hot.ready) hot.ready(boot); else boot((hot && hot.data) || {});
})();
