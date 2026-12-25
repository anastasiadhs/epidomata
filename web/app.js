/* Οδηγός επιδομάτων: interface logic. Engine and DATA are loaded before this file. */
(function () {
  'use strict';

  const { STEPS, num } = window.Questions;

  const UI = {
    brand: { el: 'Οδηγός επιδομάτων', en: 'Benefits guide' },
    menu: { el: 'Μενού', en: 'Menu' },
    navHome: { el: 'Αρχική', en: 'Home' },
    navBen: { el: 'Επιδόματα', en: 'Benefits' },
    navSearch: { el: 'Αναζήτηση επιδομάτων', en: 'Find benefits' },
    navAbout: { el: 'Σχετικά με εμάς', en: 'About us' },
    navInst: { el: 'Κατεβάστε την εφαρμογή', en: 'Get the app' }, instLead: { el: 'Δωρεάν. Διαλέξτε τη συσκευή σας και ακολουθήστε τα βήματα.', en: 'Free. Choose your device and follow the steps.' },
    searchTitle: { el: 'Βρείτε τα επιδόματα που σας ταιριάζουν', en: 'Find the benefits that fit you' },
    heroTitle: { el: 'Ποια επιδόματα δικαιούστε;', en: 'Which benefits are you entitled to?' },
    heroLead: { el: 'Απαντήστε σε λίγες απλές ερωτήσεις και δείτε σε περίπου 4 λεπτά ποια από τα {n} επιδόματα που είναι ανοιχτά σήμερα σας ταιριάζουν. Μετά ετοιμάζετε την αίτηση εδώ, μόνοι σας. Η αναζήτηση είναι ανώνυμη και δεν κρατάμε τις απαντήσεις σας.', en: 'Answer a few simple questions and see in about 4 minutes which of the {n} benefits open today fit you. Then you prepare the application here, by yourself. The search is anonymous and we do not keep your answers.' },
    start: { el: 'Βρείτε τι δικαιούστε', en: 'Find what you are entitled to' },
    seeAll: { el: 'Δείτε όλα τα επιδόματα', en: 'See all benefits' },
    tellT: { el: 'Ή πείτε το με δικά σας λόγια', en: 'Or say it in your own words' },
    tellP: { el: 'Γράψτε ό,τι θέλετε: παιδιά, ενοίκιο, εισόδημα, δουλειά. Ο βοηθός ρωτά μόνο όσα λείπουν.', en: 'Write anything you like: children, rent, income, work. The assistant asks only for what is missing.' },
    tellB: { el: 'Δείτε τι σας ταιριάζει', en: 'See what fits you' },
    changesT: { el: 'Τελευταίες αλλαγές', en: 'Latest changes' }, lastCheck: { el: 'Τελευταίος έλεγχος των στοιχείων:', en: 'Information last checked:' },
    size: { el: 'Μέγεθος γραμμάτων', en: 'Text size' },
    findL: { el: 'Αναζήτηση επιδόματος', en: 'Search for a benefit' }, findPh: { el: 'Ψάξτε, π.χ. ενοίκιο, παιδί, ρεύμα', en: 'Search, for example rent, child, electricity' }, catAll: { el: 'Όλα', en: 'All' },
    qOpen: { el: 'Αναζήτηση', en: 'Search' }, qPh: { el: 'Π.χ. ενοίκιο, παιδί, ρεύμα', en: 'e.g. rent, child, electricity' }, qAll: { el: 'Δείτε όλα τα αποτελέσματα', en: 'See all results' },
    findNo: { el: 'Δεν βρέθηκε επίδομα με αυτή τη λέξη.', en: 'No benefit matches that word.' }, findAsk: { el: 'Ρωτήστε τον βοηθό', en: 'Ask the assistant' }, findClear: { el: 'Δείτε όλα', en: 'Show all' },
    details: { el: 'Λεπτομέρειες και κριτήρια', en: 'Details and criteria' }, printRes: { el: 'Εκτύπωση', en: 'Print' }, myList: { el: 'Τα επιδόματά μου', en: 'My benefits' }, toCheck: { el: 'Χρειάζονται έλεγχο', en: 'Need checking' }, needH: { el: 'Θα χρειαστείτε:', en: 'You will need:' },
    res0: { el: 'Δεν βρέθηκε ανοιχτό επίδομα που να σας ταιριάζει σίγουρα', en: 'No open benefit surely fits you' }, res1: { el: 'Σας ταιριάζει 1 επίδομα', en: '1 benefit fits you' }, resN: { el: 'Σας ταιριάζουν {n} επιδόματα', en: '{n} benefits fit you' },
    totP: { el: 'Υπολογίζουμε περίπου {x}. Είναι εκτίμηση και δεν μετρά όσα δεν έχουν σταθερό ποσό.', en: 'We estimate about {x}. This is an estimate and leaves out benefits with no fixed amount.' }, totM: { el: '{n} τον μήνα', en: '{n} a month' }, totY: { el: '{n} τον χρόνο', en: '{n} a year' }, totO: { el: '{n} μία φορά', en: '{n} once' }, and: { el: 'και', en: 'and' },
    gClosed: { el: 'Θα σας ταίριαζαν, αλλά τώρα είναι κλειστά', en: 'These would fit you, but are closed now' }, missing: { el: 'Δεν απαντήσατε:', en: 'You did not answer:' }, gAlso: { el: 'Δείτε επίσης', en: 'See also' }, alsoP: { el: 'Αυτά δεν τα ελέγχουν οι ερωτήσεις. Δείτε αν σας αφορούν.', en: 'The questions do not check these. See if they apply to you.' },
    share: { el: 'Στείλτε το σε κάποιον', en: 'Send it to someone' }, shared: { el: 'Ο σύνδεσμος αντιγράφηκε ✓', en: 'Link copied ✓' },
    allLife: { el: 'Όλη μου τη ζωή', en: 'All my life' }, calcL: { el: 'Το ξέρω μόνο ανά μήνα', en: 'I only know it per month' }, calcM: { el: 'Ποσό τον μήνα', en: 'Amount per month' }, calcK: { el: 'Από πού είναι;', en: 'Where is it from?' }, calc14: { el: 'Μισθός (14 φορές τον χρόνο)', en: 'Salary (14 times a year)' }, calc12: { el: 'Σύνταξη ή άλλο (12 φορές)', en: 'Pension or other (12 times)' },
    blankTip2: { el: 'Ό,τι δεν θέλετε να πείτε, αφήστε το κενό.', en: 'Leave anything you would rather not say blank.' },
    closing: { el: 'Προθεσμίες που πλησιάζουν', en: 'Deadlines coming up' },
    daysLeft: { el: 'ημέρες', en: 'days' },
    dayLeft: { el: '1 ημέρα', en: '1 day' },
    today: { el: 'Σήμερα', en: 'Today' },
    stopMove: { el: 'Σταμάτημα κίνησης', en: 'Stop the movement' },
    aboutText: { el: ['Ο Οδηγός επιδομάτων φτιάχτηκε για να βρίσκει ο καθένας εύκολα ποια επιδόματα μπορεί να πάρει και να ετοιμάζει την αίτηση μόνος του, χωρίς να ψάχνει σε πολλές σελίδες.', 'Είναι δωρεάν, χωρίς διαφημίσεις και χωρίς εγγραφή. Δεν είναι ιστότοπος του Δημοσίου.'], en: ['The Benefits guide was made so that anyone can easily find which benefits they may get and prepare the application by themselves, without searching through many sites.', 'It is free, with no ads and no sign-up. It is not a government site.'] },
    aboutWho: { el: 'Υπεύθυνος ιστοτόπου', en: 'Who runs the site' },
    fbTitle: { el: 'Πείτε μας τη γνώμη σας', en: 'Tell us what you think' },
    fbText: { el: 'Θέλουμε ο οδηγός να είναι όσο πιο απλός γίνεται για κάθε πολίτη. Αν κάτι σας δυσκόλεψε, λείπει ή θα το θέλατε αλλιώς, γράψτε μας.', en: 'We want the guide to be as simple as possible for everyone. If something was hard, is missing or could be better, write to us.' },
    fbBtn: { el: 'Στείλτε την πρότασή σας', en: 'Send your suggestion' },
    fbSubject: { el: 'Πρόταση για τον Οδηγό επιδομάτων', en: 'Suggestion for the Benefits guide' },
    seeSrc: { el: 'Όλες οι πηγές', en: 'All sources' },
    listLead: { el: 'Πατήστε ένα επίδομα για να δείτε τα κριτήρια και να ξεκινήσετε την αίτηση.', en: 'Tap a benefit to see its criteria and start the application.' },
    gOpen: { el: 'Ανοιχτά τώρα', en: 'Open now' },
    gSoon: { el: 'Αναμένονται', en: 'Expected later' },
    stOpen: { el: 'Ανοιχτό', en: 'Open' },
    stSoon: { el: 'Αναμένεται', en: 'Expected' },
    seeCrit: { el: 'Κριτήρια', en: 'Criteria' },
    step: { el: 'Ενότητα', en: 'Section' },
    of: { el: 'από', en: 'of' },
    back: { el: 'Πίσω', en: 'Back' },
    next: { el: 'Συνέχεια', en: 'Continue' },
    seeResults: { el: 'Δείτε τα αποτελέσματα', en: 'See results' },
    badNum: { el: 'Γράψτε έναν αριθμό από {a} έως {b}, ή αφήστε το κενό.', en: 'Enter a number from {a} to {b}, or leave it blank.' },
    skip: { el: 'Δεν απαντώ', en: 'Prefer not to say' },
    blankTip: { el: 'Καμία ερώτηση δεν είναι υποχρεωτική. Ό,τι δεν θέλετε να πείτε, αφήστε το κενό και συνεχίστε.', en: 'No question is required. Leave anything you would rather not say blank and carry on.' },
    gUnk: { el: 'Εξαρτάται από κάτι που αφήσατε κενό', en: 'Depends on something you left blank' },
    stUnk: { el: 'Κενό', en: 'Blank' },
    summaryUnk: { el: 'χωρίς απάντηση', en: 'not answered' },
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
    terms: { el: 'Κριτήρια', en: 'Criteria' },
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
    moreH: { el: 'Χρήσιμα', en: 'Useful' }, goTitle: { el: 'Επόμενο βήμα', en: 'Next step' },
    goHint: { el: 'Βλέπετε τι θα χρειαστείτε, συμπληρώνετε τα έγγραφα εδώ και τα υποβάλλετε στην επίσημη σελίδα. Κωδικούς Taxisnet δεν ζητάμε ποτέ.', en: 'See what you need, fill in the papers here and submit them on the official page. We never ask for Taxisnet codes.' },
    applyBtn: { el: 'Ξεκινήστε την αίτηση', en: 'Start the application' }, applyDone: { el: 'Η αίτησή μου', en: 'My application' }, applyAuto: { el: 'Τι να ελέγξετε', en: 'What to check' },
    acctLine: { el: 'Επικοινώνησε με τον λογιστή σου για το συγκεκριμένο επίδομα.', en: 'Contact your accountant about this specific benefit.' },
    starTip: { el: 'Όπου βλέπετε *, πατήστε το για μια απλή εξήγηση.', en: 'Wherever you see *, tap it for a plain explanation.' },
    alertsTitle: { el: 'Ειδοποιήσεις', en: 'Notifications' },
    alertsLead: { el: 'Δείτε τι λήγει και τι ανοίγει, και βάλτε υπενθύμιση στη συσκευή σας.', en: 'See what is closing and what is opening, and set a reminder on your device.' },
    bellNone: { el: 'Ειδοποιήσεις', en: 'Notifications' },
    bellSome: { el: 'Ειδοποιήσεις: {n} νέες', en: 'Notifications: {n} new' },
    aNow: { el: 'Τι τρέχει τώρα', en: 'What is happening now' },
    aNone: { el: 'Δεν λήγει και δεν ανοίγει κάτι τις επόμενες ημέρες.', en: 'Nothing is closing or opening in the coming days.' },
    aCheck: { el: 'Απόφαση;', en: 'Decision?' }, aRenew: { el: 'Ανανέωση', en: 'Renew' }, aAdded: { el: 'Νέο', en: 'New' }, aOpened: { el: 'Άνοιξε', en: 'Open' },
    aPick: { el: 'Ποια επιδόματα σας ενδιαφέρουν;', en: 'Which benefits do you care about?' },
    aPickLead: { el: 'Αν δεν διαλέξετε κανένα, σας ενημερώνουμε για όλα. Η επιλογή μένει μόνο στη συσκευή σας.', en: 'If you choose none, we tell you about all of them. Your choice stays only on your device.' },
    aClear: { el: 'Καθαρισμός επιλογών', en: 'Clear choices' },
    aWay: { el: 'Υπενθύμιση στη συσκευή σας', en: 'Reminders on your device' },
    wApp: { el: 'Η εφαρμογή σας ειδοποιεί', en: 'The app notifies you' },
    wAppText: { el: 'Παίρνετε ειδοποίηση στο κινητό 5 ημέρες και 1 ημέρα πριν λήξει ένα επίδομα, όταν ανοίγει και όταν προστίθεται νέο. Αν δεν έρχονται, επιτρέψτε τις ειδοποιήσεις από τις ρυθμίσεις του κινητού.', en: 'You get a notification 5 days and 1 day before a benefit closes, when one opens and when a new one is added. If none arrive, allow notifications in your phone settings.' },
    wAnd: { el: 'Android', en: 'Android' },
    wAndText: { el: 'Εγκαταστήστε την εφαρμογή και παίρνετε ειδοποιήσεις μόνοι σας, χωρίς να ανοίγετε τον οδηγό.', en: 'Install the app and notifications arrive on their own, without opening the guide.' },
    wPush: { el: 'Ειδοποιήσεις σε αυτή τη συσκευή', en: 'Notifications on this device' },
    wPushText: { el: 'Θα βλέπετε ειδοποίηση 5 ημέρες και 1 ημέρα πριν λήξει ένα επίδομα, όταν ανοίγει και όταν προστίθεται νέο.', en: 'You will see a notification 5 days and 1 day before a benefit closes, when one opens and when a new one is added.' },
    wPushBg: { el: 'Είναι ενεργές. Ο browser ελέγχει μόνος του από καιρό σε καιρό, όσο είναι ανοιχτός ο υπολογιστής και ο browser.', en: 'They are on. The browser checks on its own from time to time, while the computer and the browser are running.' },
    wPushFg: { el: 'Είναι ενεργές και εμφανίζονται όταν ανοίγετε τον οδηγό. Για υπενθύμιση με κλειστό τον οδηγό, βάλτε και το ημερολόγιο παρακάτω.', en: 'They are on and appear when you open the guide. For reminders while it is closed, add the calendar below as well.' },
    wPushNo: { el: 'Ο browser δεν επιτρέπει ειδοποιήσεις από αυτή τη σελίδα. Επιτρέψτε τις από το εικονίδιο δίπλα στη διεύθυνση και δοκιμάστε ξανά.', en: 'Your browser blocks notifications from this page. Allow them from the icon next to the address and try again.' },
    wOn: { el: 'Ενεργοποίηση ειδοποιήσεων', en: 'Turn on notifications' }, wOff: { el: 'Απενεργοποίηση', en: 'Turn off' },
    wCal: { el: 'Υπενθυμίσεις στο ημερολόγιο', en: 'Calendar reminders' },
    wCalIos: { el: 'Στο iPhone πατήστε το κουμπί και μετά «Εγγραφή». Το ημερολόγιό σας θα χτυπά στις 9 το πρωί, 5 ημέρες και 1 ημέρα πριν από κάθε προθεσμία, και θα παίρνει μόνο του τις νέες ημερομηνίες.', en: 'On iPhone, tap the button and then “Subscribe”. Your calendar will alert you at 9 am, 5 days and 1 day before each deadline, and picks up new dates by itself.' },
    wCalPc: { el: 'Κατεβάστε το αρχείο και ανοίξτε το με το ημερολόγιό σας (π.χ. Outlook). Βάζει υπενθύμιση 5 ημέρες και 1 ημέρα πριν από κάθε προθεσμία. Για μελλοντικές αλλαγές, κατεβάστε το ξανά.', en: 'Download the file and open it with your calendar (such as Outlook). It adds a reminder 5 days and 1 day before each deadline. For later changes, download it again.' },
    wCalAll: { el: 'Όλα τα επιδόματα', en: 'All benefits' },
    pickOn: { el: 'Ειδοποίησέ με', en: 'Notify me' }, pickOff: { el: 'Θα ειδοποιηθείτε ✓', en: 'You will be notified ✓' },
    nmText: { el: 'Θέλετε να σας θυμίσουμε πότε λήγουν ή ανοίγουν τα επιδόματα που σας ταιριάζουν;', en: 'Would you like a reminder when the benefits that fit you close or open?' },
    nmBtn: { el: 'Ειδοποίησέ με γι’ αυτά', en: 'Notify me about these' },
    asst: { el: 'Βοηθός', en: 'Assistant' },
    asstSub: { el: 'Αυτόματος βοηθός. Όλα μένουν στη συσκευή σας.', en: 'Automatic assistant. Everything stays on your device.' },
    asstPh: { el: 'Γράψτε με δικά σας λόγια', en: 'Write in your own words' }, asstPhA: { el: 'Γράψτε την απάντησή σας', en: 'Type your answer' },
    send: { el: 'Αποστολή', en: 'Send' }, close: { el: 'Κλείσιμο', en: 'Close' },
    helpLabel: { el: 'Εξήγηση', en: 'Explanation' },
    nextNone: { el: 'Με τις απαντήσεις σας δεν προέκυψε επίδομα με ανοιχτή αίτηση. Δείτε τις ενότητες παρακάτω για προθεσμίες και εναλλακτικές.', en: 'Your answers did not point to a benefit with an open application. See the sections below for deadlines and alternatives.' },
    srcLead: { el: 'Κάθε όρος προέρχεται από σελίδα δημόσιου φορέα ή από δημοσίευμα που αναφέρεται ρητά. Τα όρια και τα ποσά ελέγχθηκαν στις ', en: 'Every condition comes from a public-authority page or from a report named explicitly. Limits and amounts were checked on ' },
    methodH: { el: 'Πώς γίνεται ο έλεγχος', en: 'How the check works' },
    method: {
      el: ['Κάθε επίδομα έχει δικούς του κανόνες: εισόδημα, περιουσία, διαμονή, σύνθεση νοικοκυριού και προθεσμίες. Ο οδηγός εφαρμόζει τους αριθμητικούς όρους στις απαντήσεις σας και σημειώνει όσα δεν μπορεί να ελέγξει.', 'Ο υπολογισμός του ισοδύναμου εισοδήματος (Α21, επίδομα γέννησης) χρησιμοποιεί την κλίμακα 1 / 0,5 / 0,25.', 'Τα ποσά είναι εκτιμήσεις. Η πραγματική πληρωμή προκύπτει από τα στοιχεία του φορέα.'],
      en: ['Each benefit has its own rules: income, property, residence, household makeup and deadlines. The guide applies the numeric conditions to your answers and flags what it cannot check.', 'Equivalised income (A21, birth allowance) uses the 1 / 0.5 / 0.25 scale.', 'Amounts are estimates. The real payment comes from the agency’s own data.'],
    },
    limitsH: { el: 'Όρια του εργαλείου', en: 'What this tool cannot do' },
    limits: {
      el: ['Δεν είναι επίσημη υπηρεσία. Σας βοηθά να ετοιμάσετε την αίτηση, αλλά την υποβάλλετε εσείς στον φορέα.', 'Δεν στέλνει τίποτα πουθενά: οι απαντήσεις μένουν στη συσκευή σας.', 'Οι κανόνες αλλάζουν. Επιβεβαιώστε πάντα στον φορέα πριν αποφασίσετε.', 'Δύο πεδία έχουν αβεβαιότητα στις πηγές: το ύψος του επιδόματος γέννησης για 4ο παιδί και πάνω, και η τρέχουσα μορφή του επιδόματος ανεργίας.'],
      en: ['It is not an official service. It helps you prepare the application, but you submit it to the agency yourself.', 'It sends nothing anywhere: your answers stay on your device.', 'Rules change. Always confirm with the agency before you decide.', 'Two points are uncertain in the sources: the birth allowance for a 4th child and above, and the current form of the unemployment benefit.'],
    },
    agree: { el: 'Το αποτέλεσμα είναι ενδεικτικό. Συνεχίζοντας, αποδέχεστε τους', en: 'The result is only an indication. By continuing, you accept the' },
    legalLink: { el: 'όρους χρήσης και το απόρρητο', en: 'terms of use and privacy notice' },
    legalTitle: { el: 'Όροι χρήσης και απόρρητο', en: 'Terms of use and privacy' },
    legalTerms: { el: 'Όροι χρήσης', en: 'Terms of use' },
    legalPriv: { el: 'Απόρρητο', en: 'Privacy' },
    legalContact: { el: 'Επικοινωνία', en: 'Contact' },
    legalUpd: { el: 'Τελευταία αλλαγή', en: 'Last changed' },
    listLink: { el: 'Κατάλογος επιδομάτων', en: 'List of benefits' },
    footer: { el: 'Ανεξάρτητος οδηγός, όχι επίσημη υπηρεσία του Δημοσίου. Ισχύον: ', en: 'An independent guide, not an official government service. Current as of ' },
    help: { el: 'Βοήθεια από φορείς: γραμμή ΟΠΕΚΑ 1555 και Κέντρα Κοινότητας.', en: 'Help from the agencies: OPEKA line 1555 and Community Centres.' },
    unit_years: { el: 'έτη', en: 'years' },
    unit_days: { el: 'ημέρες', en: 'days' },
  };



  const SHORT = { age: ['Ηλικία', 'Age'], cit: ['Υπηκοότητα', 'Citizenship'], res: ['Χρόνια στην Ελλάδα', 'Years in Greece'], marital: ['Οικογενειακή κατάσταση', 'Family status'], adults: ['Ενήλικες στο σπίτι', 'Adults at home'], minors: ['Παιδιά', 'Children'], students: ['Παιδιά που σπουδάζουν', 'Children in education'], baby: ['Γέννηση', 'Birth'], mom: ['Εργασία μητέρας', 'Mother’s work'], ins2y: ['Ένσημα μητέρας', 'Mother’s insurance days'], dis: ['Αναπηρία', 'Disability'], tax: ['Φορολογική δήλωση', 'Tax return'], income: ['Εισόδημα', 'Income'], income6: ['Εισόδημα 6 μηνών', '6-month income'], property: ['Ακίνητα', 'Property'], deposits: ['Καταθέσεις', 'Deposits'], cars: ['Αυτοκίνητα', 'Cars'], carsHigh: ['Κυβισμός αυτοκινήτων', 'Engine size'], luxury: ['Φόρος πολυτελούς διαβίωσης', 'Luxury tax'], housing: ['Κατοικία', 'Housing'], rent: ['Ενοίκιο', 'Rent'], lease: ['Μισθωτήριο', 'Lease'], relLandlord: ['Συγγένεια με ιδιοκτήτη', 'Related to landlord'], elec: ['Λογαριασμός ρεύματος', 'Electricity bill'], heating: ['Θέρμανση', 'Heating'], stu: ['Σπουδές αλλού', 'Studying elsewhere'], stuLoc: ['Πόλη σπουδών', 'City of studies'], stuShare: ['Συγκατοίκηση', 'Flat share'], emp: ['Εργασία', 'Work'], days14: ['Ένσημα', 'Insurance days'], resigned: ['Παραίτηση', 'Resignation'], pension: ['Σύνταξη', 'Pension'] };

  // ---------- State ----------
  const S = { lang: 'el', page: 'home', step: 0, a: {}, open: {}, apply: null, astep: 0, find: '', cat: '' };
  const hot = (window.claude && window.claude.hot) || null;
  try { const l = localStorage.getItem('epid_lang'); if (l === 'el' || l === 'en') S.lang = l; } catch (e) { /* no storage */ }

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = k => UI[k][S.lang];
  const X = o => o[S.lang];

  function applyDefaults() {
    STEPS.forEach(st => st.fields.forEach(f => { if (f.def !== undefined && S.a[f.k] === undefined) S.a[f.k] = String(f.def); }));
  }
  function save() { if (hot && hot.snapshot) hot.snapshot(() => ({ lang: S.lang, a: S.a, hash: location.hash })); }

  // ---------- Static text ----------
  function setStatic() {
    document.documentElement.lang = S.lang;
    $$('[data-i]').forEach(n => { n.textContent = T(n.getAttribute('data-i')); });
    $('#verified').textContent = window.DATA.verified[S.lang];
    $('#stopbtn').setAttribute('aria-label', T('stopMove'));
    $('#sizebtn').setAttribute('aria-label', T('size')); $('#find').placeholder = T('findPh'); $('#qin').placeholder = T('qPh'); $('#qin').setAttribute('aria-label', T('findL')); $('#findbtn').setAttribute('aria-label', T('qOpen')); $('#qx').setAttribute('aria-label', T('close')); $('#asstx').setAttribute('aria-label', T('close')); $('#asstin').placeholder = T('asstPh'); $('#asstin').setAttribute('aria-label', T('asstPh'));
    renderBell(); if ($('#listlink')) $('#listlink').href = (S.lang === 'en' ? 'en/' : '') + 'epidoma/';
    $$('.langbtn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === S.lang)));
  }

  // Opens and closes a part of the page smoothly. `inert` keeps closed parts out of reach of the keyboard.
  function setFold(el, open) { el.classList.toggle('open', open); el.inert = !open; }
  const foldHTML = (id, open, inner, cls) => `<div class="fold${cls ? ' ' + cls : ''}${open ? ' open' : ''}" id="${id}"${open ? '' : ' inert'}><div class="in">${inner}</div></div>`;

  // ---------- Home and benefits ----------
  function todayISO() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function current() {
    const day = todayISO();
    return Object.keys(window.DATA.status).map(id => ({ b: bene(id), st: window.DATA.status[id].find(x => !x.to || x.to >= day) })).filter(x => x.b && x.st);
  }
  const daysTo = to => Math.round((Date.parse(to) - Date.parse(todayISO())) / 864e5);
  const inDays = n => (n === 0 ? T('today') : n === 1 ? T('dayLeft') : n + ' ' + T('daysLeft'));
  function renderHome() {
    renderApk();
    $('#lead').textContent = T('heroLead').replace('{n}', current().filter(x => x.st.g === 'open' && Engine.covers(x.b.id)).length);
    const list = current().filter(x => x.st.g === 'open' && x.st.to && daysTo(x.st.to) <= 45).sort((x, y) => (x.st.to < y.st.to ? -1 : 1));
    $('#soonest').innerHTML = list.length ? `<h2>${esc(T('closing'))}</h2><ul class="dl">${list.map(x => `<li><a href="#benefits" data-focus="${x.b.id}"><span class="days">${esc(inDays(daysTo(x.st.to)))}</span><span class="what"><strong>${esc(X(x.b.name))}</strong><span>${esc(x.st[S.lang])}</span></span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ul>` : '';
    $('#mine').innerHTML = mineHTML();
    const log = window.DATA.log.slice(0, 4);
    $('#changes').innerHTML = `<h2>${esc(T('changesT'))}</h2><ul class="chg">${log.map(x => `<li><time datetime="${x.d}">${x.d.split('-').reverse().join('/')}</time><span>${x.id ? `<a href="#benefits" data-focus="${x.id}">${esc(x[S.lang])}</a>` : esc(x[S.lang])}</span></li>`).join('')}</ul><p class="checked">${esc(T('lastCheck'))} ${esc(X(window.DATA.verified))}</p>`;
  }
  // Finds a benefit from Greek, Greeklish or English words, with or without accents.
  const canon = window.Assistant.canon, hay = {};
  const words = b => hay[b.id] || (hay[b.id] = canon([b.name.el, b.name.en, b.sum.el, b.sum.en, b.body, (window.DATA.words[b.id] || []).join(' ').replace(/\./g, ' ')].map(x => (typeof x === 'string' ? x : x.el)).join(' ')).split(' '));
  const terms = q => canon(q).split(' ').filter(Boolean);
  const found = (list, q) => q.every(w => list.some(x => x.startsWith(w) || (w.length > 4 && w.startsWith(x) && x.length > 4)));
  function matches(b) { return (!S.cat || b.cat === S.cat) && found(words(b), terms(S.find)); }

  // ---------- Search from the top bar ----------
  // A magnifying glass that opens into a box, on every page. Names that match come first, then open ones.
  function searchOpen(on, refocus) {
    const bar = $('#qbar'), btn = $('#findbtn');
    if (on === bar.classList.contains('open')) return;
    if (on) {
      setFold($('#menu'), false); $('#menubtn').setAttribute('aria-expanded', 'false'); fixMenu();
      // Place the box over the icon, so that it grows out of it. On wide screens it ends where the icon ends.
      const box = $('.top .wrap').getBoundingClientRect(), b = btn.getBoundingClientRect();
      bar.style.top = (b.top - box.top) + 'px';
      bar.style.right = window.innerWidth >= 700 ? (box.right - b.right) + 'px' : '';
      bar.style.setProperty('--from', Math.max(0, bar.getBoundingClientRect().right - b.right) + 'px');
      void bar.offsetWidth;
    }
    bar.classList.toggle('open', on); bar.inert = !on; btn.setAttribute('aria-expanded', String(on));
    const i = $('#qin');
    if (on) { i.value = ''; renderSearch(); i.focus({ preventScroll: true }); }
    else { $('#qres').hidden = true; if (refocus) btn.focus({ preventScroll: true }); }
  }
  function searchHits(text) {
    const q = terms(text);
    if (!q.length) return [];
    const rank = x => (found(canon(x.b.name.el + ' ' + x.b.name.en).split(' '), q) ? 0 : 2) + (x.st.g === 'open' ? 0 : 1);
    return current().filter(x => found(words(x.b), q)).map((x, n) => [rank(x), n, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(a => a[2]);
  }
  function renderSearch() {
    const out = $('#qres'), text = $('#qin').value, hits = searchHits(text), bar = $('#qbar');
    out.hidden = !terms(text).length;
    if (out.hidden) { out.innerHTML = ''; return; }
    out.style.top = (bar.offsetTop + bar.offsetHeight + 8) + 'px'; out.style.right = bar.style.right;
    out.innerHTML = hits.length
      ? `<ul>${hits.slice(0, 7).map(x => `<li><a href="#benefit-${x.b.id}" data-hit="${x.b.id}"><strong>${esc(X(x.b.name))}</strong><span class="${x.st.g === 'open' ? 'on' : 'later'}">${esc(x.st[S.lang])}</span></a></li>`).join('')}</ul>${hits.length > 7 ? `<button type="button" class="btn sm ghost" data-act="qall">${esc(T('qAll'))} (${hits.length})</button>` : ''}`
      : `<p>${esc(T('findNo'))}</p><button type="button" class="btn sm" data-act="qask">${esc(T('findAsk'))}</button> <a class="btn sm ghost" href="#benefits" data-act="qnone">${esc(T('seeAll'))}</a>`;
  }
  function searchClick(e) {
    if (!$('#qbar').classList.contains('open') || e.target.closest('#findbtn, #qbar')) return;
    const t = e.target.closest('[data-hit], [data-act="qall"], [data-act="qask"], [data-act="qnone"]'), text = $('#qin').value.trim();
    if (!t) { if (!e.target.closest('#qres')) searchOpen(false); return; }
    e.preventDefault(); searchOpen(false);
    if (t.dataset.hit) nav('benefit-' + t.dataset.hit);
    else if (t.dataset.act === 'qask') { openAsst(true); askIt(text); }
    else { S.find = t.dataset.act === 'qall' ? text : ''; S.cat = ''; nav('benefits'); }
  }
  function renderBenefits() {
    const items = current().filter(x => matches(x.b));
    const group = (g, title) => {
      const arr = items.filter(x => x.st.g === g);
      return arr.length ? `<div class="group"><h3>${esc(T(title))} <span class="cnt">${arr.length}</span></h3><ul class="ledger">${arr.map(x => rowHTML(x.b, null, 'h_' + x.b.id, x.st)).join('')}</ul></div>` : '';
    };
    if ($('#find').value !== S.find) $('#find').value = S.find;
    $('#cats').innerHTML = [['', T('catAll')]].concat(Object.keys(window.DATA.cats).map(k => [k, X(window.DATA.cats[k])])).map(([k, l]) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="${S.cat === k}">${esc(l)}</button>`).join('');
    $('#homelist').innerHTML = items.length ? group('open', 'gOpen') + group('soon', 'gSoon') : `<div class="nofind"><p>${esc(T('findNo'))}</p><button type="button" class="btn sm" data-act="findask">${esc(T('findAsk'))}</button> <button type="button" class="btn sm ghost" data-act="findclear">${esc(T('findClear'))}</button></div>`;
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- Install and notifications ----------
  const UA = navigator.userAgent, isWin = /Windows/.test(UA), isAndroid = /Android/.test(UA);
  const isIos = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), isPhone = isAndroid || isIos;
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let install = null; // the browser's own install offer (Chrome, Edge)
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); install = e; if (S.page === 'install') renderInstall(); });
  window.addEventListener('appinstalled', () => { install = null; if (S.page === 'install') renderInstall(); });
  // The page moves into its own window once it is installed.
  { const own = window.matchMedia('(display-mode: standalone)'); if (own.addEventListener) own.addEventListener('change', () => { if (S.page === 'install') renderInstall(); }); }
  const N = window.Notify, ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* kept for this visit only */ } } };
  let picks = ls.get('epid_picks') || [], read = ls.get('epid_read') || [], feed = null, pushState = null;
  // Until feed.json has loaded, the dates in data.js are used.
  function theFeed() {
    if (feed) return feed;
    const D = window.DATA;
    return { benefits: D.benefits.map(b => ({ id: b.id, name: b.name, added: '2000-01-01' })), events: current().filter(x => x.st.g === 'open' && x.st.to).map(x => ({ benefit: x.b.id, type: 'deadline', date: x.st.to, title: x.b.name })) };
  }
  const news = () => N.follow(apply.follow(), todayISO()).map(x => Object.assign(x, { title: bene(x.id).name })).concat(N.board(theFeed(), picks, todayISO(), 45));
  function renderBell() {
    const n = news().filter(x => x.urgent && !read.includes(x.mark)).length;
    $('#badge').hidden = !n; $('#badge').textContent = n; $('#bell').setAttribute('aria-label', n ? T('bellSome').replace('{n}', n) : T('bellNone'));
  }
  async function savePicks() {
    ls.set('epid_picks', picks); syncBridge(); renderBell();
    if (pushState && pushState.on) { const p = await N.read(); await N.write(Object.assign(p, { picks, lang: S.lang, follow: apply.follow() })); }
  }
  // Only offered where it can work: a page with its service worker (the public site), in a browser that has notifications.
  const canPush = () => !window.AndroidBridge && !isIos && 'Notification' in window && 'serviceWorker' in navigator && 'caches' in window && window.isSecureContext && window.top === window;
  async function loadPush() {
    if (!canPush()) return;
    try {
      const p = await N.read(), reg = await navigator.serviceWorker.ready;
      pushState = { on: !!p.on && Notification.permission === 'granted', bg: false, blocked: Notification.permission === 'denied' };
      if (pushState.on) { pushState.bg = await background(reg); N.run(reg).catch(() => {}); }
    } catch (e) { pushState = null; }
    if (S.page === 'alerts') renderAlerts();
  }
  // Installed app in Chrome or Edge: the browser may check in the background.
  async function background(reg) {
    try { if (!reg.periodicSync) return false; await reg.periodicSync.register('benefits', { minInterval: 12 * 36e5 }); return true; } catch (e) { return false; }
  }
  async function turnPush(on) {
    const reg = await navigator.serviceWorker.ready;
    if (on) {
      const ok = await Notification.requestPermission();
      if (ok !== 'granted') { pushState = { on: false, bg: false, blocked: true }; renderAlerts(); return; }
      const p = await N.read(); await N.write(Object.assign(p, { on: true, picks, lang: S.lang, follow: apply.follow() }));
      pushState = { on: true, bg: await background(reg), blocked: false };
      renderAlerts(); N.run(reg).catch(() => {});
    } else {
      const p = await N.read(); await N.write(Object.assign(p, { on: false }));
      try { if (reg.periodicSync) await reg.periodicSync.unregister('benefits'); } catch (e) { /* ignore */ }
      pushState = { on: false, bg: false, blocked: false }; renderAlerts();
    }
  }
  function calLinks() {
    const base = window.DATA.site + 'cal/' + S.lang + '/', soon = theFeed().events.filter(e => e.type !== 'closed' && e.date >= todayISO()).map(e => e.benefit), ids = picks.filter(id => soon.includes(id)).concat('all');
    return ids.map(id => { const u = base + id + '.ics'; return `<a class="btn sm ghost" href="${esc(isIos ? u.replace('https:', 'webcal:') : u)}"${isIos ? '' : ' download'}>${esc(id === 'all' ? T('wCalAll') : X(bene(id).name))}</a>`; }).join('');
  }
  function newsHTML(list) {
    if (!list.length) return `<p class="quiet">${esc(T('aNone'))}</p>`;
    return `<ul class="dl">${list.map(x => {
      const own = x.kind === 'check' || x.kind === 'renew';
      const head = own ? T(x.kind === 'check' ? 'aCheck' : 'aRenew') : x.kind === 'added' ? T('aAdded') : x.kind === 'open' ? T('aOpened') : x.n === 0 ? T('today') : x.n === 1 ? T('dayLeft') : x.n + ' ' + T('daysLeft');
      return `<li><a href="${own ? '#apply-' + esc(x.id) + '-4' : '#benefits'}"${own ? '' : ` data-focus="${esc(x.id)}"`}><span class="days">${esc(head)}</span><span class="what"><strong>${esc(X(x.title))}</strong>${x.kind === 'deadline' ? '' : `<span>${esc(N.text(x, S.lang))}</span>`}</span><span class="chev" aria-hidden="true"></span></a></li>`;
    }).join('')}</ul>`;
  }
  const way = (title, text, btns, on) => `<div class="way${on ? ' on' : ''}"><h3>${esc(title)}</h3>${text.map(t => `<p>${esc(t)}</p>`).join('')}${btns ? `<div class="gobtns">${btns}</div>` : ''}</div>`;
  function waysHTML() {
    if (window.AndroidBridge) return way(T('wApp'), [T('wAppText')], '', true);
    let h = '';
    if (isAndroid) h += way(T('wAnd'), [T('wAndText')], `<a class="btn sm" href="#install">${esc(T('navInst'))}</a>`);
    if (pushState) h += way(T('wPush'), [pushState.on ? T(pushState.bg ? 'wPushBg' : 'wPushFg') : T('wPushText'), ...(pushState.blocked ? [T('wPushNo')] : [])], `<button type="button" class="btn sm${pushState.on ? ' ghost' : ''}" id="btnPush">${esc(T(pushState.on ? 'wOff' : 'wOn'))}</button>`, pushState.on);
    if (!isAndroid) h += way(T('wCal'), [T(isIos ? 'wCalIos' : 'wCalPc')], calLinks());
    return h;
  }
  function mineHTML() {
    const m = apply.mine(); if (!m.length) return '';
    return `<section class="block"><h2>${esc(apply.t('mine'))}</h2><ul class="dl mine">${m.map(x => `<li><a class="r-${x.r}" href="#apply-${x.id}-4"><span class="what"><strong>${esc(X(bene(x.id).name))}</strong><span>${esc(x.text)}</span></span><span class="chev" aria-hidden="true"></span></a></li>`).join('')}</ul></section>`;
  }
  function renderAlerts() {
    const y = window.scrollY, items = current();
    $('#alertsbody').innerHTML = `<section class="block"><h2>${esc(T('aNow'))}</h2><div id="anews">${newsHTML(news())}</div></section>
      ${mineHTML()}
      <section class="block"><h2 id="pickh">${esc(T('aPick'))}</h2><p>${esc(T('aPickLead'))}</p><ul class="picks" role="group" aria-labelledby="pickh">${items.map(x => `<li><label><input type="checkbox" data-pick="${x.b.id}"${picks.includes(x.b.id) ? ' checked' : ''}><span><strong>${esc(X(x.b.name))}</strong><span class="st">${esc(x.st[S.lang])}</span></span></label></li>`).join('')}</ul><p><button type="button" class="linkbtn" id="btnClear"${picks.length ? '' : ' hidden'}>${esc(T('aClear'))}</button></p></section>
      <section class="block"><h2>${esc(T('aWay'))}</h2><div id="ways">${waysHTML()}</div></section>`;
    // Seen now, so the bell stops counting them.
    const marks = news().map(x => x.mark); read = read.filter(m => !marks.includes(m)).concat(marks).slice(-200); ls.set('epid_read', read); renderBell();
    window.scrollTo(0, y);
  }
  function refreshAlerts() { $('#anews').innerHTML = newsHTML(news()); $('#ways').innerHTML = waysHTML(); $('#btnClear').hidden = !picks.length; }
  function setPick(id, on) { picks = picks.filter(x => x !== id); if (on) picks.push(id); savePicks(); }
  function loadFeed() {
    fetch('feed.json', { cache: 'no-cache' }).then(r => (r.ok ? r.json() : null)).then(f => {
      if (!f || !f.events || !f.benefits) return;
      feed = f; if (S.page === 'alerts') renderAlerts(); else renderBell();
    }).catch(() => { /* data.js dates stay in use */ });
  }
  // Benefits worth following after a check. Personal events are left out unless they clearly apply.
  const following = () => Engine.evaluate(S.a).results.filter(r => r.status === 'likely' || r.status === 'check' || (r.status === 'unk' && !['birth', 'maternity', 'protection', 'disability'].includes(r.id))).map(r => r.id);

  // ---------- Assistant ----------
  const bot = window.Assistant.create({ engine: Engine, fields: window.Questions.fields, lang: () => S.lang, current, answers: () => (started() ? S.a : null) });
  let mid = 0;
  function say(r) {
    const id = 'x_a' + (++mid);
    const go = (r.go || []).map(g => g.u ? `<a class="chip go" href="${esc(g.u)}" target="_blank" rel="noopener noreferrer">${esc(g.t)} ↗</a>` : `<a class="chip go" href="#${g.h}"${g.focus ? ` data-focus="${esc(g.focus)}"` : ''} data-act="asstgo">${esc(g.t)}</a>`).join('');
    const calls = (r.calls || []).map(n => `<a class="chip go" href="tel:${n}">${n}</a>`).join('');
    const acts = (r.acts || []).map(a => `<button type="button" class="chip${a.main ? ' main' : ''}" data-act="bot" data-do="${a.act}"${a.id ? ` data-id="${a.id}"` : ''}>${esc(a.t)}</button>`).join('');
    const chips = (r.chips || []).map(c => `<button type="button" class="chip${c.skip ? ' skip' : ''}" data-act="tap" data-k="${c.k}" data-v="${esc(c.v)}">${esc(c.t)}</button>`).join('');
    const ask = (r.ask || []).map(q => `<button type="button" class="chip" data-ask="${esc(q)}">${esc(q)}</button>`).join('');
    const star = r.x ? ` <button type="button" class="ast" data-act="help" aria-expanded="false" aria-controls="${id}" aria-label="${esc(T('helpLabel'))}">*</button>` : '', xbox = r.x ? foldHTML(id, false, `<div class="xbox"><strong>* </strong>${esc(r.x)}</div>`) : '';
    const ps = (r.p || []).map(p => `<p${r.q ? ' class="q"' : ''}>${esc(p)}${star}</p>`).join('') + xbox, ul = a => `<ul class="plain">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`, items = r.ul && r.ul.length ? ul(r.ul) : '';
    const lists = (r.lists || []).map(l => `<h4>${esc(l.t)}</h4>${ul(l.ul)}`).join(''), foot = (r.foot || []).map(f => `<p class="foot">${esc(f)}</p>`).join('');
    const row = x => (x ? `<div class="chips">${x}</div>` : '');
    return bubble('bot' + (r.warn ? ' warn' : ''), `${r.h ? `<h3>${esc(r.h)}</h3>` : ''}${ps}${items}${lists}${foot}${row(calls + go)}${row(chips)}${row(acts)}${row(ask)}`);
  }
  function bubble(cls, html) { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; $('#asstlog').appendChild(d); return d; }
  // One exchange: what the visitor said and the answers to it. Long answers are shown from their beginning.
  function exchange(mine, rs) {
    const log = $('#asstlog'); $$('[data-act="tap"]', log).forEach(x => x.closest('.chips') && x.closest('.chips').remove());
    const me = mine ? bubble('me', esc(mine)) : null, nodes = rs.map(say), first = me || nodes[0]; if (!first) return;
    const top = first.offsetTop - log.offsetTop - 12; log.scrollTo({ top: Math.min(top, log.scrollHeight), behavior: calm() ? 'auto' : 'smooth' });
    const typed = rs.length && rs[rs.length - 1].q; $('#asstin').placeholder = T(typed ? 'asstPhA' : 'asstPh');
  }
  function askIt(q) { q = q.trim(); if (!q) return; const rs = bot.send(q); exchange(rs.some(r => r.warn) ? '•••' : q, rs); }
  function botDo(t) {
    const what = t.dataset.do;
    if (what === 'results') { S.a = Object.assign({}, S.a, bot.results()); S.done = true; openAsst(false); nav('my-results'); return; }
    if (what === 'follow') { picks = bot.groups().likely.map(r => r.id); savePicks(); openAsst(false); nav('alerts'); return; }
    exchange(t.textContent, bot.act(what, t.dataset.id));
  }
  // Keeps the panel above the phone's keyboard.
  function fitAsst() {
    const v = window.visualViewport, p = $('#asst'); if (!v || Math.abs(v.scale - 1) > .01) return;
    p.style.setProperty('--kb', Math.max(0, Math.round(window.innerHeight - v.height - v.offsetTop)) + 'px'); p.style.setProperty('--vh', Math.round(v.height) + 'px');
  }
  function openAsst(on) {
    const p = $('#asst'); if (p.classList.contains('open') === on) return;
    fitAsst(); p.classList.toggle('open', on); p.inert = !on; $('#asstbtn').setAttribute('aria-expanded', String(on));
    if (on) { if (!$('#asstlog').children.length) bot.hello().forEach(say); (isPhone ? $('#asstx') : $('#asstin')).focus({ preventScroll: true }); } else $('#asstbtn').focus({ preventScroll: true });
  }

  // The button on the home page and the page it opens. See install.js.
  const foreign = isIos ? !/Version\/\S+ .*Safari\//.test(UA) : isAndroid && /; wv\)|FBAN|FBAV|Instagram|Line\//.test(UA); // inside another app, or another browser on an iPhone
  if (window.AndroidBridge) document.body.classList.add('inapp');
  const inst = window.Install.create({ S, esc, $, fold: foldHTML, device: isIos ? 'ios' : isAndroid ? 'android' : 'pc', win: isWin, inApp: foreign, offer: () => !!install, installed: standalone, native: () => !!window.AndroidBridge, update: () => apply.update(), apk: window.DATA.apk.url, site: window.DATA.site, copy: x => apply.copyText(x) });
  function renderApk() {
    // Inside the Android app there is nothing to get, only a newer version from time to time.
    const box = $('#apkcard'), inApp = !!window.AndroidBridge; box.innerHTML = inApp ? apply.update() : inst.card(); box.hidden = !box.innerHTML; box.classList.toggle('get', !inApp);
  }
  function renderInstall() { inst.render($('#installbody')); }

  // ---------- Wizard ----------
  function unitLabel(u) { return u === 'eur' ? '€' : u === 'years' ? T('unit_years') : u === 'days' ? T('unit_days') : ''; }

  function fieldHTML(f) {
    const id = 'f_' + f.k;
    const shown = !f.if || f.if(S.a);
    const wrap = html => `<div class="fold field${shown ? ' open' : ''}" data-k="${f.k}"${shown ? '' : ' inert'}><div class="in"><div class="pad">${html}</div></div></div>`;
    const text = esc(X(f.l));
    const star = f.x ? `<button type="button" class="ast" data-act="help" aria-expanded="false" aria-controls="${id}_x" aria-label="${esc(T('helpLabel'))}">*</button>` : '';
    const xbox = f.x ? foldHTML(id + '_x', false, `<div class="xbox"><strong>* </strong>${esc(X(f.x))}</div>`) : '';
    const hint = f.h ? `<p class="hint" id="${id}_h">${esc(X(f.h))}</p>` : '';
    const err = `<p class="err" id="${id}_e" role="alert" hidden>${f.type === 'num' ? esc(T('badNum').replace('{a}', f.min).replace('{b}', f.max.toLocaleString(S.lang === 'el' ? 'el-GR' : 'en-GB'))) : ''}</p>`;
    let ctl = '';
    const v = S.a[f.k] === undefined ? '' : S.a[f.k];
    if (f.type === 'num') {
      ctl = `<div class="numwrap"><input class="num" type="number" inputmode="decimal" id="${id}" name="${id}" min="${f.min}" max="${f.max}" step="any" value="${esc(v)}" aria-describedby="${f.h ? id + '_h ' : ''}${id}_e"><span class="unit">${esc(unitLabel(f.unit))}</span></div>`;
      if (f.k === 'res') ctl += `<div class="quick"><button type="button" class="chip" data-act="alllife">${esc(T('allLife'))}</button></div>`;
      if (f.k === 'income') ctl += `<div class="quick"><button type="button" class="linkbtn" data-act="help" aria-expanded="false" aria-controls="mcalc">${esc(T('calcL'))}</button>${foldHTML('mcalc', false, `<div class="mcalc"><label>${esc(T('calcM'))}<input class="num" type="number" inputmode="decimal" min="0" id="mc_m"></label><label>${esc(T('calcK'))}<select id="mc_k"><option value="14">${esc(T('calc14'))}</option><option value="12">${esc(T('calc12'))}</option></select></label></div>`)}</div>`;
      return wrap(`<div class="lblrow"><label for="${id}">${text}</label>${star}</div>${xbox}${hint}${ctl}${err}`);
    }
    if (f.type === 'select') {
      ctl = `<select id="${id}" name="${id}" aria-describedby="${id}_e"><option value="">${esc(T('skip'))}</option>${f.opts.map(op => `<option value="${op.v}"${v === op.v ? ' selected' : ''}>${esc(op[S.lang])}</option>`).join('')}</select>`;
      return wrap(`<div class="lblrow"><label for="${id}">${text}</label>${star}</div>${xbox}${hint}${ctl}${err}`);
    }
    ctl = `<div class="seg${f.stack ? ' stack' : ''}">${f.opts.map(op => `<label class="opt-l${op.v === 'skip' ? ' skip' : ''}"><input type="radio" id="${id}_${op.v}" name="${id}" value="${op.v}"${v === op.v ? ' checked' : ''}><span>${esc(op[S.lang])}</span></label>`).join('')}</div>`;
    return wrap(`<div role="radiogroup" aria-labelledby="${id}_lg" aria-describedby="${id}_e"><div class="lblrow"><span class="lg" id="${id}_lg">${text}</span>${star}</div>${xbox}${hint}${ctl}${err}</div>`);
  }

  function renderWizard() {
    const st = STEPS[S.step];
    $('#rail').innerHTML = STEPS.map((s, i) => `<li class="${i === S.step ? 'cur' : i < S.step ? 'done' : ''}"><button type="button" data-go="${i}" ${i > S.step ? 'disabled' : ''}><span class="n">${i + 1}</span><span>${esc(X(s.t))}</span></button></li>`).join('');
    $('#stepcount').textContent = `${T('step')} ${S.step + 1} ${T('of')} ${STEPS.length}`;
    $('#bar').style.width = ((S.step + 1) / STEPS.length * 100) + '%';
    $('#steptitle').textContent = X(st.t);
    $('#startip').textContent = S.step ? '' : T('starTip'); $('#startip').hidden = S.step > 0;
    $('#blanktip').textContent = T(S.step ? 'blankTip2' : 'blankTip');
    $('#fields').innerHTML = st.fields.map(fieldHTML).join('');
    $('#btnBack').hidden = S.step === 0;
    $('#agree').hidden = S.step !== 0;
    $('#btnNext').textContent = S.step === STEPS.length - 1 ? T('seeResults') : T('next');
    updateConditions();
  }

  function updateConditions() {
    STEPS[S.step].fields.forEach(f => {
      const w = $(`[data-k="${f.k}"]`);
      if (w) setFold(w, !f.if || f.if(S.a));
    });
  }

  function onInput(e) {
    const t = e.target;
    if (S.page === 'apply' && t.closest('#view-apply')) { if (e.type === 'input') apply.onInput(e); else apply.onChange(e); return; }
    if (t.name === 'dev') { if (e.type === 'change') inst.choose(t.value); return; }
    if (t.id === 'find') { if (e.type === 'input') { S.find = t.value; renderBenefits(); } return; }
    if (t.id === 'mc_m' || t.id === 'mc_k') { const m = parseFloat($('#mc_m').value); if (m >= 0) { S.a.income = String(Math.round(m * +$('#mc_k').value)); $('#f_income').value = S.a.income; $('#f_income_e').hidden = true; save(); } return; }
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
      if (!w || !w.classList.contains('open')) return;
      const bad = f.type === 'num' && S.a[f.k] !== '' && S.a[f.k] !== undefined && (num(S.a[f.k]) === null || num(S.a[f.k]) < f.min || num(S.a[f.k]) > f.max);
      const e = $('#f_' + f.k + '_e');
      if (bad) { e.hidden = false; if (!first) first = w; } else if (e) e.hidden = true;
    });
    if (first) { const c = $('input,select', first); if (c) c.focus({ preventScroll: true }); first.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); return false; }
    return true;
  }

  // ---------- Pages ----------
  // Each page has its own #name, so the browser's and the phone's back buttons work too.
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PAGES = ['home', 'benefits', 'search', 'results', 'apply', 'alerts', 'about', 'legal', 'install'];
  const TITLE = { benefits: 'navBen', search: 'navSearch', results: 'resTitle', alerts: 'alertsTitle', about: 'navAbout', legal: 'legalTitle', install: 'navInst' };
  let trail = [], replacing = false;
  const stepHash = i => (i ? 'search-' + (i + 1) : 'search');

  // Has the visitor answered anything, or gone through all sections on purpose?
  function started() { return S.done || Object.keys(S.a).some(k => { const f = STEPS.flatMap(st => st.fields).find(x => x.k === k); return f && S.a[k] !== '' && S.a[k] !== String(f.def); }); }
  function parse() {
    const h = location.hash.slice(1) || 'home';
    const m = /^search-([2-5])$/.exec(h);
    if (m) return { h, page: 'search', step: +m[1] - 1 };
    if (h === 'my-results') return { h, page: 'results', step: 0 };
    const p = /^apply-([a-z0-9]+?)(?:-([2-5]))?$/.exec(h);
    if (p && window.Apply.PLAN[p[1]] && bene(p[1])) return { h, page: 'apply', id: p[1], step: p[2] && !window.Apply.PLAN[p[1]].auto ? +p[2] - 1 : 0 };
    const f = /^benefit-([a-z0-9]+)$/.exec(h); // the list, opened at one benefit
    if (f) return { h, page: 'benefits', step: 0, focus: f[1] };
    return PAGES.includes(h) && h !== 'results' && h !== 'apply' ? { h, page: h, step: 0 } : { h: 'home', page: 'home', step: 0 };
  }
  function nav(h) { if (trail.length > 1 && trail[trail.length - 2].h === h) history.back(); else if (location.hash.slice(1) === h) route(); else location.hash = h; }
  function swap(h) { replacing = true; location.replace('#' + h); }
  function back() { if (trail.length > 1) history.back(); else swap('home'); }

  function route() {
    const r = parse();
    if ((r.page === 'results' || (r.page === 'search' && r.step > 1)) && !started()) { swap('search'); return; }
    if (r.focus) S.focus = r.focus;
    const was = trail[trail.length - 1], prev = trail[trail.length - 2];
    let y = 0, dir = 'f';
    if (replacing) { trail.pop(); trail.push({ h: r.h, y: 0 }); }
    else if (prev && prev.h === r.h) { trail.pop(); y = prev.y; dir = 'b'; }
    else if (!was || was.h !== r.h) trail.push({ h: r.h, y: 0 });
    replacing = false;
    const samePage = was && S.page === r.page && (r.page === 'search' || (r.page === 'apply' && S.apply === r.id && !window.Apply.PLAN[r.id].auto));
    if (samePage && r.step < (r.page === 'apply' ? S.astep : S.step)) dir = 'b';
    if (r.page === 'install' && S.page !== 'install') inst.reset();
    S.page = r.page; if (r.page === 'apply') { S.apply = r.id; S.astep = r.step; } else S.step = r.step;
    document.body.dataset.page = r.page;
    setFold($('#menu'), false); $('#menubtn').setAttribute('aria-expanded', 'false'); fixMenu();
    searchOpen(false);
    PAGES.forEach(n => { $('#view-' + n).hidden = n !== r.page; });
    $$('.nav a').forEach(a => { if (a.dataset.p === ({ results: 'search', apply: 'benefits' }[r.page] || r.page)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (r.page === 'alerts') $('#bell').setAttribute('aria-current', 'page'); else $('#bell').removeAttribute('aria-current');
    render();
    const play = (el, cls) => { el.classList.remove('enter', 'slide-f', 'slide-b'); void el.offsetWidth; el.classList.add(cls); };
    if (was) { if (samePage) play($(r.page === 'apply' ? '#abox' : '#stepbox'), dir === 'b' ? 'slide-b' : 'slide-f'); else play($('#view-' + r.page), 'enter'); }
    window.scrollTo(0, y);
    if (was) $(samePage ? (r.page === 'apply' ? '#astep' : '#steptitle') : '#view-' + r.page + ' h1').focus({ preventScroll: true });
    if (S.focus && r.page === 'benefits') {
      if (!$(`[data-key="h_${S.focus}"]`)) { S.find = ''; S.cat = ''; renderBenefits(); }
      const row = $(`[data-key="h_${S.focus}"]`); S.focus = null;
      if (row) { const b = $('.row-head', row); if (b.getAttribute('aria-expanded') !== 'true') b.click(); setTimeout(() => row.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }), 120); }
    }
    if (S.field && r.page === 'search') { const w = $(`[data-k="${S.field}"]`); S.field = null; if (w) setTimeout(() => { const c = $('input,select', w); w.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); if (c) c.focus({ preventScroll: true }); }, 80); }
    save();
  }
  function setTitle() { document.title = (S.page === 'apply' ? $('#applytitle').textContent + ' – ' : TITLE[S.page] ? T(TITLE[S.page]) + ' – ' : '') + T('brand'); }
  // On wide screens the menu is always visible, so it must stay reachable.
  const wide = window.matchMedia('(min-width: 1180px)');
  function fixMenu() { if (wide.matches) $('#menu').inert = false; else $('#menu').inert = !$('#menu').classList.contains('open'); }

  function render() {
    if (S.page === 'home') renderHome();
    if (S.page === 'benefits') renderBenefits();
    if (S.page === 'search') { applyDefaults(); renderWizard(); }
    if (S.page === 'results') renderResults();
    if (S.page === 'apply') apply.render(S.astep);
    if (S.page === 'alerts') renderAlerts();
    if (S.page === 'about') renderAbout();
    if (S.page === 'legal') renderLegal();
    if (S.page === 'install') renderInstall();
    setTitle();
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
  function actionsHTML(b, card) {
    const links = (window.DATA.go && window.DATA.go[b.id]) || [];
    const btns = links.map(l => `<a class="btn sm ghost" href="${esc(l.u)}" target="_blank" rel="noopener noreferrer">${esc(X(l.t))} ↗</a>`).join(''), auto = window.Apply.PLAN[b.id].auto;
    return `<section class="gobox full"><h4>${esc(T(card ? 'moreH' : 'goTitle'))}</h4><div class="gobtns">${card ? '' : applyBtn(b.id, '')}${btns}</div>${auto || card ? '' : `<p class="gohint">${esc(T('goHint'))}</p>`}<p class="acctline">${esc(T('acctLine'))}</p><div class="gobtns"><button type="button" class="btn sm ghost" data-act="pick" data-id="${b.id}" aria-pressed="${picks.includes(b.id)}">${esc(T(picks.includes(b.id) ? 'pickOff' : 'pickOn'))}</button><button type="button" class="btn sm ghost" data-act="share" data-id="${b.id}">${esc(T('share'))}</button></div></section>`;
  }
  const applyBtn = (id, cls) => `<a class="btn ${cls}" href="#apply-${id}">${esc(T(window.Apply.PLAN[id].auto ? 'applyAuto' : apply.doneOn(id) ? 'applyDone' : 'applyBtn'))}</a>`;
  const statusOf = id => (current().find(x => x.b.id === id) || {}).st;
  const dueTag = st => (st && st.g === 'open' && st.to && daysTo(st.to) <= 45 ? `<span class="due">${esc(inDays(daysTo(st.to)))}</span>` : '');

  // Everything about one benefit. r: the check of the visitor's answers, when there is one.
  function panelHTML(b, r, card) {
    const sec = (title, inner, cls) => `<section${cls ? ` class="${cls}"` : ''}><h4>${esc(T(title))}</h4>${inner}</section>`;
    const check = r ? sec('yourCheck', `<ul class="checks">${r.reasons.map(x => `<li class="c-${String(x.ok)}"><span class="ic" aria-hidden="true">${ICON[x.ok]}</span><span>${esc(x[S.lang])}</span></li>`).join('')}</ul>`) : '';
    const facts = sec('amount', `<p>${esc(X(b.amount))}</p>`) + sec('timing', `<p>${r && r.win ? winBadge(r.win) + ' ' + esc(X(r.win)) : esc(X(b.timing))}</p>`) + sec('howTo', `<ol class="plain">${b.apply[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol>`);
    return `<div class="panel cols">${r ? '' : `<p class="full psum">${esc(X(b.sum))}</p>`}${actionsHTML(b, card)}<div>${check}${sec('terms', listHTML(b.crit[S.lang]))}</div><div>${facts}</div>
      ${b.note ? sec('note', `<p>${esc(X(b.note))}</p>`, 'notebox full') : ''}${sec('sources', `<ul class="plain srcs">${b.src.map(x => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(X(x.t))}</a> <span class="kind k-${x.kind}">${esc(T(x.kind))}</span></li>`).join('')}</ul>`, 'full')}</div>`;
  }
  // Questions that were left blank and would settle this benefit; each leads to its question.
  function missHTML(r) {
    if (r.status !== 'unk' && r.status !== 'check') return '';
    const m = Engine.missing(S.a, r.id).slice(0, 5); return m.length ? `<div class="miss"><span>${esc(T('missing'))}</span>${m.map(k => `<button type="button" class="chip" data-act="field" data-k="${k}">${esc(SHORT[k] ? SHORT[k][S.lang === 'el' ? 0 : 1] : k)}</button>`).join('')}</div>` : '';
  }
  function rowHTML(b, r, key, home) {
    const open = !!S.open[key], status = r ? r.status : 'home', amt = window.DATA.amt[b.id];
    const est = r ? (r.est && (r.status === 'likely' || r.status === 'check') ? esc(X(r.est)) : '') : amt ? esc(X(amt)) : '';
    const sub = home ? esc(home[S.lang]) + ' ' + dueTag(home) : `${esc(typeof b.body === 'string' ? b.body : X(b.body))} ${r.win ? winBadge(r.win) : ''}`;
    return `<li class="row s-${status}" data-key="${key}">
      <button type="button" class="row-head" aria-expanded="${open}" aria-controls="p_${key}"><span class="c-name"><span class="nm">${esc(X(b.name))}</span><span class="sub">${sub}</span></span><span class="c-est">${est}</span><span class="chev" aria-hidden="true"></span></button>
      ${r ? missHTML(r) : ''}${foldHTML('p_' + key, open, panelHTML(b, r))}</li>`;
  }
  // A benefit that fits: what it pays, until when, and the button that starts the application.
  function cardHTML(r) {
    const b = bene(r.id), key = 'r_' + r.id, open = !!S.open[key], st = statusOf(r.id), tag = dueTag(st);
    return `<li class="row s-likely" data-key="${key}"><div class="todo-in${tag ? ' soon' : ''}"><div><strong>${esc(X(b.name))}</strong>${r.est ? `<b>${esc(X(r.est))}</b>` : ''}<span>${esc(st ? st[S.lang] : '')} ${tag}</span></div>${applyBtn(r.id, '')}</div>
      <button type="button" class="row-head more" aria-expanded="${open}" aria-controls="p_${key}"><span>${esc(T('details'))}</span><span class="chev" aria-hidden="true"></span></button>${foldHTML('p_' + key, open, panelHTML(b, r, true))}</li>`;
  }

  // Android app only: tell the native side which benefits apply, so reminders are personal.
  function syncBridge(clear) {
    try {
      if (!window.AndroidBridge) return;
      const m = { lang: S.lang, follow: apply.follow() };
      if (picks.length) m.eligible = picks;
      else if (S.page === 'results') m.eligible = following();
      else if (clear || S.page === 'alerts') m.eligible = null; // no choice: tell them about everything
      window.AndroidBridge.save(JSON.stringify(m));
    } catch (e) { /* ignore */ }
  }

  const isShut = r => !!r.win && r.win.state === 'closed';
  function sorted() {
    const { results } = Engine.evaluate(S.a), by = x => results.filter(r => r.status === x), likely = by('likely'), end = r => { const st = statusOf(r.id); return st && st.g === 'open' && st.to ? st.to : '9'; };
    const auto = r => (window.Apply.PLAN[r.id].auto ? 1 : 0);
    return { fits: likely.filter(r => !isShut(r)).sort((a, b) => auto(a) - auto(b) || (end(a) < end(b) ? -1 : end(a) > end(b) ? 1 : 0)), shut: likely.filter(isShut), check: by('check'), unk: by('unk'), no: by('no'), na: by('na') };
  }
  // "about 259 € a month, 450 € a year and 2,400 € once"
  function totals(fits, plainText) {
    const sum = k => fits.reduce((n, r) => n + ((r.val || {})[k] || 0), 0), eur = n => (S.lang === 'el' ? Math.round(n).toLocaleString('el-GR') + ' €' : '€' + Math.round(n).toLocaleString('en-GB'));
    const parts = [['m', 'totM'], ['y', 'totY'], ['o', 'totO']].filter(([k]) => sum(k) > 0).map(([k, t]) => T(t).replace('{n}', eur(sum(k)))).map(x => (plainText ? x : `<b>${esc(x)}</b>`));
    return parts.length ? T('totP').replace('{x}', parts.length > 1 ? parts.slice(0, -1).join(', ') + ' ' + T('and') + ' ' + parts[parts.length - 1] : parts[0]) : '';
  }
  const headline = n => (n === 0 ? T('res0') : n === 1 ? T('res1') : T('resN').replace('{n}', n));
  function renderResults() {
    syncBridge();
    const g = sorted(), also = Engine.also(S.a);
    $('#total').innerHTML = `<h2>${esc(headline(g.fits.length))}</h2>${g.fits.length ? `<p>${totals(g.fits)}</p>` : `<p>${esc(T('nextNone'))}</p>`}`;
    $('#nextsteps').innerHTML = g.fits.length ? `<ul class="ledger todo">${g.fits.map(cardHTML).join('')}</ul>` : '';
    const follow = following();
    $('#notifyme').innerHTML = follow.length ? `<p><strong>${esc(T('nmText'))}</strong></p><button type="button" class="btn" id="btnFollow">${esc(T('nmBtn'))}</button>` : '';
    const grp = (title, arr, cls, collapsed) => {
      if (!arr.length) return '';
      const rows = `<ul class="ledger">${arr.map(r => rowHTML(bene(r.id), r, 'r_' + r.id)).join('')}</ul>`;
      return collapsed
        ? `<div class="group ${cls}"><button type="button" class="grp-head" data-act="fold" aria-expanded="${!!S.open[cls]}" aria-controls="fold_${cls}"><h3>${esc(title)} <span class="cnt">${arr.length}</span></h3><span class="chev" aria-hidden="true"></span></button>${foldHTML('fold_' + cls, !!S.open[cls], rows)}</div>`
        : `<div class="group ${cls}"><h3>${esc(title)} <span class="cnt">${arr.length}</span></h3>${rows}</div>`;
    };
    const see = also.length ? `<div class="group g-also"><h3>${esc(T('gAlso'))}</h3><p class="hint wide">${esc(T('alsoP'))}</p><ul class="alsol">${also.map(x => `<li><a href="#benefits" data-focus="${x.id}"><strong>${esc(X(bene(x.id).name))}</strong><span>${esc(X(x))}</span></a></li>`).join('')}</ul></div>` : '';
    $('#groups').innerHTML = grp(T('gCheck'), g.check, 'g-check') + grp(T('gUnk'), g.unk, 'g-unk') + grp(T('gClosed'), g.shut, 'g-shut') + see + grp(T('gNo'), g.no, 'g-no', true) + grp(T('gNa'), g.na, 'g-na', true);
    setFold($('#copybox'), false);
  }
  // The results as a paper: what fits, until when, what is needed.
  function resultsPaper() {
    const g = sorted(), need = id => window.Apply.PLAN[id].need.filter(x => x.by !== 'auto').map(x => ({ x: X(x.l) + (x.if ? ' (' + X(x.if).charAt(0).toLowerCase() + X(x.if).slice(1) + ')' : '') })), when = id => { const st = statusOf(id); return st ? st[S.lang] + '.' : ''; };
    const blocks = [{ t: 'p', x: headline(g.fits.length) + '. ' + totals(g.fits, true) }];
    g.fits.forEach(r => blocks.push({ t: 'h', x: X(bene(r.id).name) }, { t: 'p', x: [r.est ? X(r.est) + '.' : '', when(r.id)].filter(Boolean).join(' ') }, { t: 'p', x: T('needH') }, { t: 'ul', box: true, items: need(r.id) }));
    if (g.check.length) blocks.push({ t: 'h', x: T('toCheck') }, { t: 'p', x: g.check.map(r => X(bene(r.id).name)).join(', ') + '.' });
    if (g.shut.length) blocks.push({ t: 'h', x: T('gClosed') }, { t: 'p', x: g.shut.map(r => X(bene(r.id).name)).join(', ') + '.' });
    blocks.push({ t: 'small', x: T('resLead') + ' ' + window.DATA.site });
    return { id: 'results', file: T('myList'), title: T('myList'), sub: T('brand') + ', ' + todayISO().split('-').reverse().join('/'), to: '', blocks, lang: S.lang };
  }
  const bene = id => window.DATA.benefits.find(b => b.id === id);

  // ---------- Applications ----------
  const ver = (/\?v=\w+/.exec((document.currentScript || {}).src || '') || [''])[0];
  const apply = window.ApplyUI.create({ S, esc, X, $, $$, foldHTML, setFold, bene, ls, nav, calm, setPick, ver, state: id => (current().find(x => x.b.id === id) || {}).st, today: todayISO, picks: () => picks, phone: isPhone, ios: isIos, apk: window.DATA.apk.url, onDone: () => { savePicks().catch(() => {}); } });
  window.epidBusy = () => apply.busy(); // live.js does not reload the page while details are filled in

  function summaryText() {
    const g = sorted(), line = r => '- ' + X(bene(r.id).name) + (r.est && r.status !== 'no' ? ' (' + X(r.est) + ')' : '') + (statusOf(r.id) ? ' – ' + statusOf(r.id)[S.lang] : '');
    const lines = [`${T('brand')} – ${window.DATA.verified[S.lang]}`, '', headline(g.fits.length) + '. ' + totals(g.fits, true), ''];
    [['fits', 'gLikely'], ['check', 'gCheck'], ['unk', 'gUnk'], ['shut', 'gClosed'], ['no', 'gNo']].forEach(([k, t]) => { if (g[k].length) lines.push(T(t) + ':', ...g[k].map(line), ''); });
    lines.push(T('resLead'), window.DATA.site); return lines.join('\n');
  }

  async function copySummary() {
    const text = summaryText();
    const box = $('#copybox'), ta = $('#copytext'), msg = $('#copymsg');
    ta.value = text; setFold(box, true);
    try { await navigator.clipboard.writeText(text); msg.textContent = T('copied'); }
    catch (e) { msg.textContent = T('copyFail'); ta.focus(); ta.select(); }
  }

  // ---------- About and legal ----------
  function ownerHTML() { const w = window.LEGAL.owner; return { name: esc(X(w.name)), mail: `<a href="mailto:${esc(w.email)}">${esc(w.email)}</a>` }; }
  const warnHTML = () => `<div class="warnbox" role="note"><strong>${esc(X(window.LEGAL.warn.h))}</strong><p>${esc(X(window.LEGAL.warn.p))}</p></div>`;
  const anonHTML = () => `<div class="anonbox"><strong>${esc(X(window.LEGAL.anon.h))}</strong><p>${esc(X(window.LEGAL.anon.p))}</p></div>`;
  const feedbackHTML = () => `<div class="feedback"><h3>${esc(T('fbTitle'))}</h3><p>${esc(T('fbText'))}</p><p>${ownerHTML().mail}</p>${warnHTML()}<div class="gobtns"><a class="btn" href="mailto:${esc(window.LEGAL.owner.email)}?subject=${encodeURIComponent(T('fbSubject'))}">${esc(T('fbBtn'))}</a></div></div>`;
  function renderAbout() {
    const seen = {}; const rows = [];
    window.DATA.benefits.forEach(b => b.src.forEach(s => { if (!seen[s.u]) { seen[s.u] = 1; rows.push({ s, b }); } }));
    rows.sort((x, y) => (x.s.kind === y.s.kind ? 0 : x.s.kind === 'official' ? -1 : 1));
    const src = `<ul class="srcl">${rows.map(({ s, b }) => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(X(s.t))}</a><span class="kind k-${s.kind}">${esc(T(s.kind))}</span><span class="for">${esc(X(b.name))}</span></li>`).join('')}</ul>`;
    const who = ownerHTML(), open = !!S.open.src;
    $('#aboutbody').innerHTML = `${UI.aboutText[S.lang].map(t => `<p class="lead2">${esc(t)}</p>`).join('')}
      ${anonHTML()}
      <div class="who"><p>${esc(T('aboutWho'))}</p><p><strong>${who.name}</strong></p></div>
      ${feedbackHTML()}
      <div class="method"><h3>${esc(T('methodH'))}</h3>${listHTML(UI.method[S.lang])}<h3>${esc(T('limitsH'))}</h3>${listHTML(UI.limits[S.lang])}</div>
      <div class="group"><button type="button" class="grp-head" data-act="fold" data-key="src" aria-expanded="${open}" aria-controls="fold_src"><h3>${esc(T('seeSrc'))} <span class="cnt">${rows.length}</span></h3><span class="chev" aria-hidden="true"></span></button>
      <p class="hint">${esc(T('srcLead'))}${esc(X(window.DATA.verified))}.</p>${foldHTML('fold_src', open, src)}</div>`;
  }

  function renderLegal() {
    const L = window.LEGAL, part = a => a.map(x => `<h4>${esc(X(x.h))}</h4>${x.p[S.lang].map(t => `<p>${esc(t)}</p>`).join('')}${x.hot ? `<div class="warnbox" role="note"><strong>${esc(x.hot[S.lang][0])}</strong><p>${esc(x.hot[S.lang][1])}</p></div>` : ''}${x.warn ? warnHTML() : ''}`).join('');
    const who = ownerHTML();
    $('#legalbody').innerHTML = `<p>${esc(T('legalUpd'))}: ${esc(X(L.updated))}</p><h3>${esc(T('legalTerms'))}</h3>${part(L.terms)}<h3>${esc(T('legalPriv'))}</h3>${anonHTML()}${part(L.privacy)}<h3>${esc(T('legalContact'))}</h3><p>${who.name}</p>${feedbackHTML()}`;
  }

  // ---------- Events ----------
  function toggle(btn) { const open = btn.getAttribute('aria-expanded') !== 'true'; btn.setAttribute('aria-expanded', String(open)); setFold($('#' + btn.getAttribute('aria-controls')), open); return open; }
  function onClick(e) {
    const t = e.target.closest('button, a'); if (!t) return;
    if (t.classList.contains('row-head')) {
      const key = t.closest('.row').dataset.key; S.open[key] = toggle(t); return;
    }
    if (S.page === 'apply' && t.closest('#view-apply') && apply.onClick(t)) return;
    if (t.dataset.focus) S.focus = t.dataset.focus;
    if (t.dataset.ask) { askIt(t.dataset.ask); return; }
    if (t.dataset.act === 'asstgo') openAsst(false);
    if (t.dataset.act === 'bot') { botDo(t); return; }
    if (t.dataset.act === 'tap') { exchange(t.textContent, bot.tap(t.dataset.k, t.dataset.v)); return; }
    if (t.dataset.act === 'pick') { const on = !picks.includes(t.dataset.id); setPick(t.dataset.id, on); $$(`[data-act="pick"][data-id="${t.dataset.id}"]`).forEach(b => { b.setAttribute('aria-pressed', String(on)); b.textContent = T(on ? 'pickOff' : 'pickOn'); }); return; }
    if (t.matches('a[href^="#"]') && t.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); trail.length && (trail[trail.length - 1].y = 0); route(); return; }
    if (t.dataset.lang) { S.lang = t.dataset.lang; try { localStorage.setItem('epid_lang', S.lang); } catch (x) { /* ignore */ } $('#asstlog').innerHTML = ''; bot.stop(); syncBridge(); if (pushState && pushState.on) savePicks(); rerender(); return; }
    if (t.dataset.go !== undefined) { nav(stepHash(parseInt(t.dataset.go, 10))); return; }
    if (t.dataset.act === 'back') { back(); return; }
    if (t.dataset.act === 'help') { if (toggle(t) && t.getAttribute('aria-controls') === 'mcalc') setTimeout(() => $('#mc_m').focus({ preventScroll: true }), 60); return; }
    if (t.dataset.act === 'alllife') { S.a.res = String(Math.min(90, parseInt(S.a.age, 10) || 40)); $('#f_res').value = S.a.res; $('#f_res_e').hidden = true; updateConditions(); save(); return; }
    if (t.dataset.act === 'field') { S.field = t.dataset.k; nav(stepHash(STEPS.findIndex(st => st.fields.some(f => f.k === S.field)))); return; }
    if (t.dataset.act === 'findask') { openAsst(true); askIt(S.find); return; }
    if (t.dataset.act === 'findclear') { S.find = ''; S.cat = ''; renderBenefits(); return; }
    if (t.dataset.cat !== undefined) { S.cat = t.dataset.cat; renderBenefits(); $(`[data-cat="${S.cat}"]`).focus({ preventScroll: true }); return; }
    if (t.dataset.act === 'icopy') { inst.onClick(e); return; }
    if (t.dataset.act === 'share') { shareIt(t); return; }
    if (t.dataset.act === 'fold') { S.open[t.getAttribute('aria-controls').slice(5)] = toggle(t); return; }
    switch (t.id) {
      case 'menubtn': toggle(t); fixMenu(); break;
      case 'stopbtn': t.setAttribute('aria-pressed', String($('#frieze').classList.toggle('still'))); break;
      case 'btnBack': nav(stepHash(S.step - 1)); break;
      case 'btnNext': if (validateStep()) { if (S.step === STEPS.length - 1 || S.step > 0) S.done = true; nav(S.step < STEPS.length - 1 ? stepHash(S.step + 1) : 'my-results'); } break;
      case 'btnEdit': nav('search'); break;
      case 'btnRestart': bot.clear(); S.a = {}; S.open = {}; S.done = false; picks = []; savePicks(); syncBridge(true); nav('search'); break;
      case 'btnCopy': copySummary(); break;
      case 'btnPrint': apply.out('print', [resultsPaper()]); break;
      case 'sizebtn': setSize((size + 1) % 3, true); break;
      case 'btnFollow': picks = following(); savePicks(); nav('alerts'); break;
      case 'btnClear': picks = []; savePicks(); renderAlerts(); break;
      case 'btnPush': turnPush(!pushState.on).catch(() => {}); break;
      case 'btnInstall': { const p = install; install = null; p.prompt(); p.userChoice.then(renderInstall, renderInstall); break; }
      case 'asstbtn': openAsst(true); break;
      case 'asstx': openAsst(false); break;
      default: break;
    }
  }

  function rerender() { setStatic(); render(); save(); }

  // ---------- Text size, sharing ----------
  let size = [0, 1, 2].includes(ls.get('epid_size')) ? ls.get('epid_size') : 0;
  function setSize(n, keep) { size = n; document.documentElement.style.setProperty('--fs', [1, 1.15, 1.3][n]); if (keep) ls.set('epid_size', n); }
  async function shareIt(t) {
    const id = t.dataset.id, url = window.DATA.site + (S.lang === 'en' ? 'en/' : '') + 'epidoma/' + window.DATA.slug[id] + '/', name = X(bene(id).name);
    if (navigator.share && isPhone) { try { await navigator.share({ title: name, url }); } catch (e) { /* closed by the visitor */ } return; }
    if (await apply.copyText(url)) { t.textContent = T('shared'); setTimeout(() => { t.textContent = T('share'); }, 2500); }
  }

  function boot(data) {
    if (data && data.a) { S.a = data.a; S.lang = data.lang || S.lang; }
    try { history.scrollRestoration = 'manual'; } catch (e) { /* ignore */ }
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onInput);
    document.addEventListener('change', e => { const t = e.target; if (t.dataset && t.dataset.pick) { setPick(t.dataset.pick, t.checked); refreshAlerts(); } });
    document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if ($('#qbar').classList.contains('open')) { e.preventDefault(); searchOpen(false, true); } else openAsst(false); });
    document.addEventListener('click', searchClick);
    $('#findbtn').addEventListener('click', () => searchOpen(true));
    $('#qx').addEventListener('click', () => searchOpen(false, true));
    $('#qin').addEventListener('input', renderSearch);
    $('#qbar').addEventListener('submit', e => { e.preventDefault(); const a = $('#qres [data-hit]'); if (a) a.click(); });
    // On the home page the box and the floating button do the same thing: show one at a time.
    if ('IntersectionObserver' in window) new IntersectionObserver(e => document.body.classList.toggle('telling', e[e.length - 1].isIntersecting), { threshold: .15 }).observe($('#tell'));
    $('#tell').addEventListener('submit', e => { e.preventDefault(); const i = $('#tellin'), q = i.value.trim(); openAsst(true); if (q) { i.value = ''; askIt(q); } });
    $('#asstform').addEventListener('submit', e => { e.preventDefault(); const i = $('#asstin'); askIt(i.value); i.value = ''; });
    window.addEventListener('scroll', () => { const t = trail[trail.length - 1]; if (t && t.h === parse().h) t.y = window.scrollY; }, { passive: true });
    window.addEventListener('hashchange', route);
    wide.addEventListener('change', fixMenu);
    if (window.visualViewport) ['resize', 'scroll'].forEach(n => window.visualViewport.addEventListener(n, () => { if ($('#asst').classList.contains('open')) fitAsst(); }));
    $('#wiz').addEventListener('submit', e => { e.preventDefault(); $('#btnNext').click(); });
    setSize(size); setStatic();
    if (data && data.hash && !location.hash) { location.hash = data.hash; } else route();
    loadFeed(); loadPush();
  }

  if (hot && hot.ready) hot.ready(boot); else boot((hot && hot.data) || {});
})();
