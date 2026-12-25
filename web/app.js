/* Οδηγός επιδομάτων: interface logic. Engine and DATA are loaded before this file. */
(function () {
  'use strict';

  const o = (v, el, en) => ({ v, el, en });
  const yn = [o('yes', 'Ναι', 'Yes'), o('no', 'Όχι', 'No')];
  const has = v => !!v && v !== 'none' && v !== 'skip';
  const ynu = [o('yes', 'Ναι', 'Yes'), o('no', 'Όχι', 'No'), o('unsure', 'Δεν ξέρω', 'Not sure')];

  const UI = {
    brand: { el: 'Οδηγός επιδομάτων', en: 'Benefits guide' },
    menu: { el: 'Μενού', en: 'Menu' },
    navHome: { el: 'Αρχική', en: 'Home' },
    navBen: { el: 'Επιδόματα', en: 'Benefits' },
    navSearch: { el: 'Αναζήτηση επιδομάτων', en: 'Find benefits' },
    navAbout: { el: 'Σχετικά με εμάς', en: 'About us' },
    searchTitle: { el: 'Βρείτε τα επιδόματα που σας ταιριάζουν', en: 'Find the benefits that fit you' },
    heroTitle: { el: 'Ποια επιδόματα δικαιούστε;', en: 'Which benefits are you entitled to?' },
    heroLead: { el: 'Απαντήστε σε λίγες απλές ερωτήσεις και δείτε σε περίπου 4 λεπτά ποια από τα {n} επιδόματα που είναι ανοιχτά σήμερα σας ταιριάζουν και πού κάνετε αίτηση. Η αναζήτηση είναι ανώνυμη και δεν κρατάμε τις απαντήσεις σας.', en: 'Answer a few simple questions and see in about 4 minutes which of the {n} benefits open today fit you and where to apply. The search is anonymous and we do not keep your answers.' },
    start: { el: 'Βρείτε τι δικαιούστε', en: 'Find what you are entitled to' },
    seeAll: { el: 'Δείτε όλα τα επιδόματα', en: 'See all benefits' },
    closing: { el: 'Προθεσμίες που πλησιάζουν', en: 'Deadlines coming up' },
    daysLeft: { el: 'ημέρες', en: 'days' },
    dayLeft: { el: '1 ημέρα', en: '1 day' },
    today: { el: 'Σήμερα', en: 'Today' },
    stopMove: { el: 'Σταμάτημα κίνησης', en: 'Stop the movement' },
    aboutText: { el: ['Ο Οδηγός επιδομάτων φτιάχτηκε για να βρίσκει ο καθένας εύκολα ποια επιδόματα μπορεί να πάρει, χωρίς να ψάχνει σε πολλές σελίδες.', 'Είναι δωρεάν, χωρίς διαφημίσεις και χωρίς εγγραφή. Δεν είναι ιστότοπος του Δημοσίου.'], en: ['The Benefits guide was made so that anyone can easily find which benefits they may get, without searching through many sites.', 'It is free, with no ads and no sign-up. It is not a government site.'] },
    aboutWho: { el: 'Υπεύθυνος ιστοτόπου', en: 'Who runs the site' },
    fbTitle: { el: 'Πείτε μας τη γνώμη σας', en: 'Tell us what you think' },
    fbText: { el: 'Θέλουμε ο οδηγός να είναι όσο πιο απλός γίνεται για κάθε πολίτη. Αν κάτι σας δυσκόλεψε, λείπει ή θα το θέλατε αλλιώς, γράψτε μας.', en: 'We want the guide to be as simple as possible for everyone. If something was hard, is missing or could be better, write to us.' },
    fbBtn: { el: 'Στείλτε την πρότασή σας', en: 'Send your suggestion' },
    fbSubject: { el: 'Πρόταση για τον Οδηγό επιδομάτων', en: 'Suggestion for the Benefits guide' },
    seeSrc: { el: 'Όλες οι πηγές', en: 'All sources' },
    listLead: { el: 'Πατήστε ένα επίδομα για να δείτε τα κριτήρια και πώς κάνετε αίτηση.', en: 'Tap a benefit to see its criteria and how to apply.' },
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
    goTitle: { el: 'Επόμενο βήμα', en: 'Next step' },
    goHint: { el: 'Η αίτηση γίνεται στην επίσημη σελίδα, με τους δικούς σας κωδικούς Taxisnet. Εδώ δεν ζητάμε κωδικούς.', en: 'You apply on the official page with your own Taxisnet codes. This site never asks for passwords.' },
    acctLine: { el: 'Επικοινώνησε με τον λογιστή σου για το συγκεκριμένο επίδομα.', en: 'Contact your accountant about this specific benefit.' },
    starTip: { el: 'Όπου βλέπετε *, πατήστε το για μια απλή εξήγηση.', en: 'Wherever you see *, tap it for a plain explanation.' },
    apkTitle: { el: 'Εγκατάσταση σε κινητό και υπολογιστή', en: 'Install on your phone or computer' },
    apkLead: { el: 'Δωρεάν. Μετά ορίστε από το καμπανάκι για ποια επιδόματα θέλετε ειδοποίηση.', en: 'Free. Then use the bell to choose which benefits you want to hear about.' },
    apkBtn: { el: 'Κατεβάστε το APK', en: 'Download the APK' },
    andTitle: { el: 'Android', en: 'Android' },
    apkSteps: { el: ['Πατήστε «Κατεβάστε το APK» από το κινητό σας.', 'Ανοίξτε το αρχείο όταν κατέβει.', 'Αν το Android ρωτήσει, επιτρέψτε την εγκατάσταση από αυτή την πηγή και ύστερα πατήστε «Εγκατάσταση».'], en: ['Tap “Download the APK” on your phone.', 'Open the file when it has downloaded.', 'If Android asks, allow installing from this source, then tap “Install”.'] },
    iosTitle: { el: 'iPhone και iPad', en: 'iPhone and iPad' },
    iosSteps: { el: ['Ανοίξτε αυτή τη σελίδα στο Safari.', 'Πατήστε το κουμπί Κοινοποίηση (το τετράγωνο με το βέλος).', 'Διαλέξτε «Προσθήκη στην αρχική οθόνη».'], en: ['Open this page in Safari.', 'Tap the Share button (the square with an arrow).', 'Choose “Add to Home Screen”.'] },
    iosNote: { el: 'Δεν είναι εφαρμογή του App Store. Για υπενθυμίσεις στο iPhone, πατήστε το καμπανάκι και βάλτε το ημερολόγιο.', en: 'It is not an App Store app. For reminders on iPhone, tap the bell and add the calendar.' },
    winTitle: { el: 'Windows', en: 'Windows' },
    winSteps: { el: ['Ανοίξτε αυτή τη σελίδα στον υπολογιστή, με Microsoft Edge ή Google Chrome.', 'Πατήστε το εικονίδιο εγκατάστασης δεξιά στη γραμμή διευθύνσεων. Αν δεν το βλέπετε, ανοίξτε το μενού του browser και βρείτε την «Εγκατάσταση» της σελίδας ως εφαρμογής.', 'Πατήστε «Εγκατάσταση». Ο οδηγός μπαίνει στο μενού Έναρξη σαν κανονικό πρόγραμμα.'], en: ['Open this page on your computer with Microsoft Edge or Google Chrome.', 'Click the install icon at the right of the address bar. If you do not see it, open the browser menu and look for “Install” this page as an app.', 'Click “Install”. The guide appears in the Start menu like any other program.'] },
    winBtn: { el: 'Εγκατάσταση στα Windows', en: 'Install on Windows' },
    pcBtn: { el: 'Εγκατάσταση σε αυτή τη συσκευή', en: 'Install on this device' },
    winNote: { el: 'Ενημερώνεται αυτόματα κάθε μέρα.', en: 'It updates itself every day.' },
    winDone: { el: 'Ο οδηγός είναι εγκατεστημένος σε αυτή τη συσκευή.', en: 'The guide is installed on this device.' },
    alertsTitle: { el: 'Ειδοποιήσεις', en: 'Notifications' },
    alertsLead: { el: 'Δείτε τι λήγει και τι ανοίγει, και βάλτε υπενθύμιση στη συσκευή σας.', en: 'See what is closing and what is opening, and set a reminder on your device.' },
    bellNone: { el: 'Ειδοποιήσεις', en: 'Notifications' },
    bellSome: { el: 'Ειδοποιήσεις: {n} νέες', en: 'Notifications: {n} new' },
    aNow: { el: 'Τι τρέχει τώρα', en: 'What is happening now' },
    aNone: { el: 'Δεν λήγει και δεν ανοίγει κάτι τις επόμενες ημέρες.', en: 'Nothing is closing or opening in the coming days.' },
    aAdded: { el: 'Νέο', en: 'New' }, aOpened: { el: 'Άνοιξε', en: 'Open' },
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
    asstSub: { el: 'Αυτόματες απαντήσεις από τον οδηγό. Μη γράφετε προσωπικά στοιχεία.', en: 'Automatic answers from this guide. Do not write personal details.' },
    asstPh: { el: 'Γράψτε την ερώτησή σας', en: 'Type your question' },
    send: { el: 'Ρωτήστε', en: 'Ask' }, close: { el: 'Κλείσιμο', en: 'Close' },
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
      el: ['Δεν είναι επίσημη υπηρεσία και δεν υποβάλλει αιτήσεις.', 'Δεν στέλνει τίποτα πουθενά: οι απαντήσεις μένουν στη συσκευή σας.', 'Οι κανόνες αλλάζουν. Επιβεβαιώστε πάντα στον φορέα πριν αποφασίσετε.', 'Δύο πεδία έχουν αβεβαιότητα στις πηγές: το ύψος του επιδόματος γέννησης για 4ο παιδί και πάνω, και η τρέχουσα μορφή του επιδόματος ανεργίας.'],
      en: ['It is not an official service and does not submit applications.', 'It sends nothing anywhere: your answers stay on your device.', 'Rules change. Always confirm with the agency before you decide.', 'Two points are uncertain in the sources: the birth allowance for a 4th child and above, and the current form of the unemployment benefit.'],
    },
    agree: { el: 'Το αποτέλεσμα είναι ενδεικτικό. Συνεχίζοντας, αποδέχεστε τους', en: 'The result is only an indication. By continuing, you accept the' },
    legalLink: { el: 'όρους χρήσης και το απόρρητο', en: 'terms of use and privacy notice' },
    legalTitle: { el: 'Όροι χρήσης και απόρρητο', en: 'Terms of use and privacy' },
    legalTerms: { el: 'Όροι χρήσης', en: 'Terms of use' },
    legalPriv: { el: 'Απόρρητο', en: 'Privacy' },
    legalContact: { el: 'Επικοινωνία', en: 'Contact' },
    legalUpd: { el: 'Τελευταία αλλαγή', en: 'Last changed' },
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
        { k: 'age', type: 'num', min: 16, max: 110, unit: 'years', l: { el: 'Η ηλικία σας', en: 'Your age' } },
        { k: 'cit', type: 'radio', l: { el: 'Ιθαγένεια ή καθεστώς', en: 'Citizenship or status' }, opts: [o('gr', 'Έλληνας / Ελληνίδα', 'Greek citizen'), o('eu', 'Πολίτης ΕΕ, ΕΟΧ ή Ελβετίας', 'EU, EEA or Swiss citizen'), o('prot', 'Πρόσφυγας ή δικαιούχος διεθνούς προστασίας', 'Refugee or beneficiary of international protection'), o('homog', 'Ομογενής με ειδική ταυτότητα', 'Co-ethnic Greek with a special ID'), o('third', 'Υπήκοος τρίτης χώρας (άλλο καθεστώς)', 'Third-country national (other status)')], stack: true },
        { k: 'res', type: 'num', min: 0, max: 90, unit: 'years', l: { el: 'Έτη νόμιμης και μόνιμης διαμονής στην Ελλάδα', en: 'Years of legal permanent residence in Greece' }, h: { el: 'Για Έλληνες πολίτες, τα έτη που ζείτε στην Ελλάδα.', en: 'For Greek citizens, the years you have lived in Greece.' } },
        { k: 'marital', type: 'radio', l: { el: 'Οικογενειακή κατάσταση', en: 'Family status' }, opts: [o('single', 'Άγαμος/η, διαζευγμένος/η ή χήρος/α', 'Single, divorced or widowed'), o('married', 'Έγγαμος/η ή σε σύμφωνο συμβίωσης', 'Married or in a civil partnership')], stack: true },
      ],
    },
    {
      t: { el: 'Νοικοκυριό', en: 'Household' },
      fields: [
        { k: 'adults', type: 'num', min: 1, max: 10, def: 1, l: { el: 'Ενήλικες στο νοικοκυριό (μαζί με εσάς)', en: 'Adults in the household (including you)' } },
        { k: 'minors', type: 'num', min: 0, max: 12, def: 0, l: { el: 'Ανήλικα παιδιά (κάτω των 18)', en: 'Children under 18' } },
        { k: 'students', type: 'num', min: 0, max: 8, def: 0, l: { el: 'Παιδιά 18–24 ετών που σπουδάζουν', en: 'Children aged 18–24 in education' }, h: { el: 'Μετρούν και στους ενήλικες παραπάνω.', en: 'They also count in the adults above.' } },
        { k: 'baby', type: 'radio', l: { el: 'Εγκυμοσύνη ή πρόσφατη γέννηση', en: 'Pregnancy or recent birth' }, opts: [o('none', 'Καμία', 'None'), o('pregnant', 'Έγκυος', 'Expecting'), o('b0_3', 'Γέννηση πριν από 0–3 μήνες', 'Born 0–3 months ago'), o('b3_8', 'Γέννηση πριν από 3–8 μήνες', 'Born 3–8 months ago')], h: { el: 'Αν έχει γεννηθεί, συμπεριλάβετε το νεογέννητο στα ανήλικα παιδιά.', en: 'If the baby is born, include it in the children under 18.' } },
        { k: 'mom', type: 'radio', if: a => has(a.baby), l: { el: 'Εργασία της μητέρας', en: 'The mother’s work' }, opts: [o('employee', 'Μισθωτή', 'Employee'), o('self', 'Αυτοαπασχολούμενη', 'Self-employed'), o('other', 'Άνεργη ή δεν εργάζεται', 'Unemployed or not working')] },
        { k: 'ins2y', type: 'num', min: 0, max: 800, unit: 'days', if: a => has(a.baby) && a.mom !== 'self' && a.mom !== 'other', l: { el: 'Ημέρες ασφάλισης (ένσημα) της μητέρας τα τελευταία 2 έτη', en: 'Mother’s insurance days over the last 2 years' } },
        { k: 'dis', type: 'radio', l: { el: 'Πιστοποιημένη αναπηρία (ΚΕΠΑ) σε εσάς ή μέλος του νοικοκυριού', en: 'Certified disability (KEPA) in you or a household member' }, opts: [o('none', 'Όχι', 'No'), o('kepa67', 'Ναι, 67% ή πάνω', 'Yes, 67% or more'), o('kepa_lt67', 'Ναι, κάτω από 67%', 'Yes, below 67%'), o('pending', 'Δεν έχει πιστοποιηθεί ακόμη', 'Not certified yet')], stack: true },
      ],
    },
    {
      t: { el: 'Εισόδημα & περιουσία', en: 'Income & assets' },
      fields: [
        { k: 'tax', type: 'radio', l: { el: 'Έχουν υποβάλει φορολογική δήλωση για το 2025 όλοι οι ενήλικες;', en: 'Have all adults filed a 2025 tax return?' }, opts: ynu },
        { k: 'income', type: 'num', min: 0, max: 5000000, unit: 'eur', l: { el: 'Συνολικό ετήσιο φορολογητέο εισόδημα του νοικοκυριού (2025)', en: 'Total annual taxable household income (2025)' }, h: { el: 'Από την εκκαθάριση της δήλωσης Ε1, για όλα τα μέλη μαζί.', en: 'From your processed E1 return, all members together.' } },
        { k: 'income6', type: 'num', min: 0, max: 5000000, unit: 'eur', if: a => num(a.income) !== null && num(a.income) <= 12000, l: { el: 'Εισόδημα του νοικοκυριού τους τελευταίους 6 μήνες', en: 'Household income over the last 6 months' }, h: { el: 'Για το Ελάχιστο Εγγυημένο Εισόδημα. Αν το αφήσετε κενό, χρησιμοποιείται το μισό του ετήσιου.', en: 'For the Guaranteed Minimum Income. If left blank, half the annual income is used.' } },
        { k: 'property', type: 'num', min: 0, max: 50000000, unit: 'eur', l: { el: 'Συνολική αξία ακινήτων (όπως στο ΕΝΦΙΑ)', en: 'Total property value (as on your ENFIA notice)' }, h: { el: 'Αν δεν έχετε ακίνητα, γράψτε 0.', en: 'If you own no property, enter 0.' } },
        { k: 'deposits', type: 'num', min: 0, max: 50000000, unit: 'eur', l: { el: 'Καταθέσεις, μετοχές και ομόλογα (σύνολο)', en: 'Deposits, shares and bonds (total)' }, h: { el: 'Αν δεν έχετε, γράψτε 0.', en: 'If you have none, enter 0.' } },
        { k: 'cars', type: 'radio', def: '0', l: { el: 'Επιβατικά αυτοκίνητα στο νοικοκυριό', en: 'Passenger cars in the household' }, opts: [o('0', '0', '0'), o('1', '1', '1'), o('2', '2', '2'), o('3', '3 ή περισσότερα', '3 or more')] },
        { k: 'carsHigh', type: 'radio', def: 'no', if: a => num(a.income) !== null && num(a.income) <= 12000, l: { el: 'Η συνολική αντικειμενική αξία οχημάτων ξεπερνά τα 6.000 €;', en: 'Do your vehicles have a combined objective value above €6,000?' }, opts: yn },
        { k: 'luxury', type: 'radio', def: 'no', l: { el: 'Πληρώνετε φόρο πολυτελούς διαβίωσης;', en: 'Do you pay luxury living tax?' }, opts: yn },
      ],
    },
    {
      t: { el: 'Στέγαση & ενέργεια', en: 'Housing & energy' },
      fields: [
        { k: 'housing', type: 'radio', l: { el: 'Η κύρια κατοικία σας', en: 'Your main home' }, opts: [o('rent', 'Νοικιάζω', 'I rent'), o('own', 'Είναι δική μου', 'I own it'), o('free', 'Μένω δωρεάν (π.χ. σε συγγενή)', 'I live there free (e.g. with family)')] },
        { k: 'rent', type: 'num', min: 0, max: 20000, unit: 'eur', if: a => a.housing === 'rent', l: { el: 'Μηνιαίο ενοίκιο', en: 'Monthly rent' } },
        { k: 'lease', type: 'radio', if: a => a.housing === 'rent', l: { el: 'Έχει δηλωθεί ηλεκτρονικό μισθωτήριο στην ΑΑΔΕ;', en: 'Has an electronic lease been declared to AADE?' }, opts: ynu },
        { k: 'relLandlord', type: 'radio', def: 'no', if: a => a.housing === 'rent', l: { el: 'Ο ιδιοκτήτης είναι σύζυγος, σύντροφος ή συγγενής α΄ βαθμού;', en: 'Is the landlord a spouse, partner or first-degree relative?' }, opts: yn },
        { k: 'elec', type: 'radio', l: { el: 'Το ρεύμα της κύριας κατοικίας είναι στο όνομα μέλους του νοικοκυριού;', en: 'Is the main home’s electricity in a household member’s name?' }, opts: ynu },
        { k: 'heating', type: 'select', l: { el: 'Κύριο μέσο θέρμανσης', en: 'Main heating' }, opts: [o('oil', 'Πετρέλαιο θέρμανσης ή κηροζίνη', 'Heating oil or kerosene'), o('gas', 'Φυσικό αέριο', 'Natural gas'), o('lpg', 'Υγραέριο', 'LPG'), o('wood', 'Καυσόξυλα', 'Firewood'), o('pellet', 'Πέλετ', 'Pellets'), o('district', 'Τηλεθέρμανση', 'District heating'), o('electric', 'Ρεύμα (κλιματιστικό ή αντιστάσεις)', 'Electricity (air conditioning or resistance)'), o('none', 'Καμία θέρμανση', 'No heating')] },
        { k: 'stu', type: 'radio', def: 'no', l: { el: 'Σπουδάζει κάποιος στο νοικοκυριό σε άλλη πόλη και νοικιάζει εκεί σπίτι;', en: 'Is someone in the household studying in another city and renting a home there?' }, opts: yn },
        { k: 'stuLoc', type: 'radio', def: 'attica', if: a => a.stu === 'yes', l: { el: 'Πού βρίσκεται η σχολή;', en: 'Where is the university?' }, opts: [o('attica', 'Αττική ή Θεσσαλονίκη', 'Attica or Thessaloniki'), o('other', 'Αλλού', 'Elsewhere')] },
        { k: 'stuShare', type: 'radio', def: 'no', if: a => a.stu === 'yes', l: { el: 'Μοιράζεται το σπίτι με άλλον φοιτητή;', en: 'Does the student share the home with another student?' }, opts: yn },
      ],
    },
    {
      t: { el: 'Εργασία & ηλικία', en: 'Work & age' },
      fields: [
        { k: 'emp', type: 'radio', l: { el: 'Η κατάστασή σας στην εργασία', en: 'Your work situation' }, opts: [o('employee', 'Μισθωτός/ή', 'Employee'), o('self', 'Αυτοαπασχολούμενος/η', 'Self-employed'), o('lost', 'Έχασα τη δουλειά μου τις τελευταίες 60 ημέρες', 'Lost my job in the last 60 days'), o('unemp_long', 'Άνεργος/η για περισσότερο από 60 ημέρες', 'Unemployed for more than 60 days'), o('student', 'Φοιτητής/τρια', 'Student'), o('retired', 'Συνταξιούχος', 'Retired'), o('other', 'Άλλο', 'Other')], stack: true },
        { k: 'days14', type: 'num', min: 0, max: 450, unit: 'days', if: a => a.emp === 'lost' || a.emp === 'unemp_long', l: { el: 'Ημέρες ασφάλισης στους 14 μήνες πριν τη λήξη της εργασίας', en: 'Insurance days in the 14 months before the job ended' }, h: { el: 'Χωρίς τους 2 τελευταίους μήνες.', en: 'Excluding the last 2 months.' } },
        { k: 'resigned', type: 'radio', if: a => a.emp === 'lost' || a.emp === 'unemp_long', l: { el: 'Παραιτηθήκατε οικειοθελώς;', en: 'Did you resign voluntarily?' }, opts: yn },
        { k: 'pension', type: 'radio', if: a => num(a.age) !== null && num(a.age) >= 67, l: { el: 'Λαμβάνετε σύνταξη ή άλλη παροχή;', en: 'Do you receive a pension or other benefit?' }, opts: [o('none', 'Όχι', 'No'), o('small', 'Ναι, κάτω από 419 € τον μήνα', 'Yes, below €419 a month'), o('large', 'Ναι, πάνω από 419 € τον μήνα', 'Yes, above €419 a month')] },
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
    property: { el: 'Το άθροισμα της αξίας όλων των ακινήτων του νοικοκυριού, όπως αναγράφεται στο ΕΝΦΙΑ (και η κατοικία σας).', en: 'The total value of all the household’s property as shown on the ENFIA notice, including your home.' },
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

  // Every choice can be declined, unless it already offers "not sure".
  STEPS.forEach(st => st.fields.forEach(f => { if (f.type === 'radio' && !f.opts.some(x => x.v === 'unsure')) f.opts = f.opts.concat({ v: 'skip', el: UI.skip.el, en: UI.skip.en }); }));

  function num(v) { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; }


  // ---------- State ----------
  const S = { lang: 'el', page: 'home', step: 0, a: {}, open: {} };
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
    $('#asstx').setAttribute('aria-label', T('close')); $('#asstin').placeholder = T('asstPh'); $('#asstin').setAttribute('aria-label', T('asstPh'));
    renderBell();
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
  function renderHome() {
    renderApk();
    $('#lead').textContent = T('heroLead').replace('{n}', current().filter(x => x.st.g === 'open' && Engine.ORDER.includes(x.b.id)).length);
    const days = to => Math.round((Date.parse(to) - Date.parse(todayISO())) / 864e5);
    const list = current().filter(x => x.st.g === 'open' && x.st.to && days(x.st.to) <= 45).sort((x, y) => (x.st.to < y.st.to ? -1 : 1));
    $('#soonest').innerHTML = list.length ? `<h2>${esc(T('closing'))}</h2><ul class="dl">${list.map(x => {
      const n = days(x.st.to);
      return `<li><a href="#benefits" data-focus="${x.b.id}"><span class="days">${n === 0 ? esc(T('today')) : n === 1 ? esc(T('dayLeft')) : n + ' ' + esc(T('daysLeft'))}</span><span class="what"><strong>${esc(X(x.b.name))}</strong><span>${esc(x.st[S.lang])}</span></span><span class="chev" aria-hidden="true"></span></a></li>`;
    }).join('')}</ul>` : '';
  }
  function renderBenefits() {
    const items = current();
    const group = (g, title) => {
      const arr = items.filter(x => x.st.g === g);
      return arr.length ? `<div class="group"><h3>${esc(T(title))} <span class="cnt">${arr.length}</span></h3><ul class="ledger">${arr.map(x => rowHTML(x.b, null, 'h_' + x.b.id, x.st)).join('')}</ul></div>` : '';
    };
    $('#homelist').innerHTML = group('open', 'gOpen') + group('soon', 'gSoon');
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- Install and notifications ----------
  const UA = navigator.userAgent, isWin = /Windows/.test(UA), isAndroid = /Android/.test(UA);
  const isIos = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), isPhone = isAndroid || isIos;
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let install = null; // the browser's own install offer (Chrome, Edge)
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); install = e; if (S.page === 'home') renderApk(); });
  window.addEventListener('appinstalled', () => { install = null; if (S.page === 'home') renderApk(); });
  const N = window.Notify, ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* kept for this visit only */ } } };
  let picks = ls.get('epid_picks') || [], read = ls.get('epid_read') || [], feed = null, pushState = null;
  // Until feed.json has loaded, the dates in data.js are used.
  function theFeed() {
    if (feed) return feed;
    const D = window.DATA;
    return { benefits: D.benefits.map(b => ({ id: b.id, name: b.name, added: '2000-01-01' })), events: current().filter(x => x.st.g === 'open' && x.st.to).map(x => ({ benefit: x.b.id, type: 'deadline', date: x.st.to, title: x.b.name })) };
  }
  const news = () => N.board(theFeed(), picks, todayISO(), 45);
  function renderBell() {
    const n = news().filter(x => x.urgent && !read.includes(x.mark)).length;
    $('#badge').hidden = !n; $('#badge').textContent = n; $('#bell').setAttribute('aria-label', n ? T('bellSome').replace('{n}', n) : T('bellNone'));
  }
  async function savePicks() {
    ls.set('epid_picks', picks); syncBridge(); renderBell();
    if (pushState && pushState.on) { const p = await N.read(); await N.write(Object.assign(p, { picks, lang: S.lang })); }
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
      const p = await N.read(); await N.write(Object.assign(p, { on: true, picks, lang: S.lang }));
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
      const head = x.kind === 'added' ? T('aAdded') : x.kind === 'open' ? T('aOpened') : x.n === 0 ? T('today') : x.n === 1 ? T('dayLeft') : x.n + ' ' + T('daysLeft');
      return `<li><a href="#benefits" data-focus="${esc(x.id)}"><span class="days">${esc(head)}</span><span class="what"><strong>${esc(X(x.title))}</strong>${x.kind === 'deadline' ? '' : `<span>${esc(N.text(x, S.lang))}</span>`}</span><span class="chev" aria-hidden="true"></span></a></li>`;
    }).join('')}</ul>`;
  }
  const way = (title, text, btns, on) => `<div class="way${on ? ' on' : ''}"><h3>${esc(title)}</h3>${text.map(t => `<p>${esc(t)}</p>`).join('')}${btns ? `<div class="gobtns">${btns}</div>` : ''}</div>`;
  function waysHTML() {
    if (window.AndroidBridge) return way(T('wApp'), [T('wAppText')], '', true);
    let h = '';
    if (isAndroid) h += way(T('wAnd'), [T('wAndText')], `<a class="btn sm" href="${esc(window.DATA.apk.url)}" rel="noopener noreferrer">${esc(T('apkBtn'))} ↓</a>`);
    if (pushState) h += way(T('wPush'), [pushState.on ? T(pushState.bg ? 'wPushBg' : 'wPushFg') : T('wPushText'), ...(pushState.blocked ? [T('wPushNo')] : [])], `<button type="button" class="btn sm${pushState.on ? ' ghost' : ''}" id="btnPush">${esc(T(pushState.on ? 'wOff' : 'wOn'))}</button>`, pushState.on);
    if (!isAndroid) h += way(T('wCal'), [T(isIos ? 'wCalIos' : 'wCalPc')], calLinks());
    return h;
  }
  function renderAlerts() {
    const y = window.scrollY, items = current();
    $('#alertsbody').innerHTML = `<section class="block"><h2>${esc(T('aNow'))}</h2><div id="anews">${newsHTML(news())}</div></section>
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
  let lastId = null;
  const ctx = () => ({ last: lastId, current });
  function say(r) {
    const go = (r.go || []).map(g => g.u ? `<a class="chip go" href="${esc(g.u)}" target="_blank" rel="noopener noreferrer">${esc(g.t)} ↗</a>` : `<a class="chip go" href="#${g.h}"${g.focus ? ` data-focus="${esc(g.focus)}"` : ''} data-act="asstgo">${esc(g.t)}</a>`).join('');
    const calls = (r.calls || []).map(n => `<a class="chip go" href="tel:${n}">${n}</a>`).join('');
    const ask = (r.ask || []).map(q => `<button type="button" class="chip" data-ask="${esc(q)}">${esc(q)}</button>`).join('');
    const ps = (r.p || []).map(p => `<p>${esc(p)}</p>`).join(''), items = r.ul ? `<ul class="plain">${r.ul.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    add('bot' + (r.warn ? ' warn' : ''), `${r.h ? `<h3>${esc(r.h)}</h3>` : ''}${r.ul && r.h ? items + ps : ps + items}${go || calls ? `<div class="chips">${calls}${go}</div>` : ''}${ask ? `<div class="chips">${ask}</div>` : ''}`);
  }
  function add(cls, html) { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; const log = $('#asstlog'); log.appendChild(d); log.scrollTo({ top: cls === 'me' ? log.scrollHeight : d.offsetTop - log.offsetTop - 70, behavior: calm() ? 'auto' : 'smooth' }); }
  function askIt(q) { q = q.trim(); if (!q) return; const r = window.Assistant.reply(q, S.lang, ctx()); if (r.last) lastId = r.last; add('me', esc(r.warn ? '•••' : q)); say(r); }
  // Keeps the panel above the phone's keyboard.
  function fitAsst() {
    const v = window.visualViewport, p = $('#asst'); if (!v || Math.abs(v.scale - 1) > .01) return;
    p.style.setProperty('--kb', Math.max(0, Math.round(window.innerHeight - v.height - v.offsetTop)) + 'px'); p.style.setProperty('--vh', Math.round(v.height) + 'px');
  }
  function openAsst(on) {
    const p = $('#asst'); if (p.classList.contains('open') === on) return;
    fitAsst(); p.classList.toggle('open', on); p.inert = !on; $('#asstbtn').setAttribute('aria-expanded', String(on));
    if (on) { if (!$('#asstlog').children.length) say({ p: [window.Assistant.hello(S.lang)], ask: window.Assistant.start(S.lang) }); (isPhone ? $('#asstx') : $('#asstin')).focus({ preventScroll: true }); } else $('#asstbtn').focus({ preventScroll: true });
  }

  function renderApk() {
    const box = $('#apkcard'); if (!box) return;
    if (window.AndroidBridge) { box.hidden = true; box.innerHTML = ''; return; }
    const url = window.DATA.apk && window.DATA.apk.url;
    const android = url ? `<div class="platform"><h3>${esc(T('andTitle'))}</h3><ol class="plain">${UI.apkSteps[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol><div class="gobtns"><a class="btn" href="${esc(url)}" rel="noopener noreferrer">${esc(T('apkBtn'))} ↓</a></div></div>` : '';
    const ios = `<div class="platform"><h3>${esc(T('iosTitle'))}</h3><ol class="plain">${UI.iosSteps[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="gohint">${esc(T('iosNote'))}</p></div>`;
    const win = `<div class="platform"><h3>${esc(T('winTitle'))}</h3>${standalone() ? `<p>${esc(T('winDone'))}</p>` : install ? `<div class="gobtns"><button type="button" class="btn" id="btnInstall">${esc(T(isWin ? 'winBtn' : 'pcBtn'))}</button></div>` : `<ol class="plain">${UI.winSteps[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol>`}<p class="gohint">${esc(T('winNote'))}</p></div>`;
    box.hidden = false;
    box.innerHTML = `<h2>${esc(T('apkTitle'))}</h2><p>${esc(T('apkLead'))}</p><div class="platforms">${isPhone ? android + ios + win : win + android + ios}</div>`;
  }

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
    $('#startip').textContent = T('starTip');
    $('#blanktip').textContent = T('blankTip');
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
  const PAGES = ['home', 'benefits', 'search', 'results', 'alerts', 'about', 'legal'];
  const TITLE = { benefits: 'navBen', search: 'navSearch', results: 'resTitle', alerts: 'alertsTitle', about: 'navAbout', legal: 'legalTitle' };
  let trail = [], replacing = false;
  const stepHash = i => (i ? 'search-' + (i + 1) : 'search');

  // Has the visitor answered anything, or gone through all sections on purpose?
  function started() { return S.done || Object.keys(S.a).some(k => { const f = STEPS.flatMap(st => st.fields).find(x => x.k === k); return f && S.a[k] !== '' && S.a[k] !== String(f.def); }); }
  function parse() {
    const h = location.hash.slice(1) || 'home';
    const m = /^search-([2-5])$/.exec(h);
    if (m) return { h, page: 'search', step: +m[1] - 1 };
    if (h === 'my-results') return { h, page: 'results', step: 0 };
    return PAGES.includes(h) && h !== 'results' ? { h, page: h, step: 0 } : { h: 'home', page: 'home', step: 0 };
  }
  function nav(h) { if (trail.length > 1 && trail[trail.length - 2].h === h) history.back(); else if (location.hash.slice(1) === h) route(); else location.hash = h; }
  function swap(h) { replacing = true; location.replace('#' + h); }
  function back() { if (trail.length > 1) history.back(); else swap('home'); }

  function route() {
    const r = parse();
    if ((r.page === 'results' || r.step > 1) && !started()) { swap('search'); return; }
    const was = trail[trail.length - 1], prev = trail[trail.length - 2];
    let y = 0, dir = 'f';
    if (replacing) { trail.pop(); trail.push({ h: r.h, y: 0 }); }
    else if (prev && prev.h === r.h) { trail.pop(); y = prev.y; dir = 'b'; }
    else if (!was || was.h !== r.h) trail.push({ h: r.h, y: 0 });
    replacing = false;
    const samePage = was && S.page === r.page && r.page === 'search';
    if (samePage && r.step < S.step) dir = 'b';
    S.page = r.page; S.step = r.step;
    document.body.dataset.page = r.page;
    setFold($('#menu'), false); $('#menubtn').setAttribute('aria-expanded', 'false'); fixMenu();
    PAGES.forEach(n => { $('#view-' + n).hidden = n !== r.page; });
    $$('.nav a').forEach(a => { if (a.dataset.p === (r.page === 'results' ? 'search' : r.page)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (r.page === 'alerts') $('#bell').setAttribute('aria-current', 'page'); else $('#bell').removeAttribute('aria-current');
    render();
    const play = (el, cls) => { el.classList.remove('enter', 'slide-f', 'slide-b'); void el.offsetWidth; el.classList.add(cls); };
    if (was) { if (samePage) play($('#stepbox'), dir === 'b' ? 'slide-b' : 'slide-f'); else play($('#view-' + r.page), 'enter'); }
    window.scrollTo(0, y);
    if (was) $(samePage ? '#steptitle' : '#view-' + r.page + ' h1').focus({ preventScroll: true });
    if (S.focus && r.page === 'benefits') {
      const row = $(`[data-key="h_${S.focus}"]`); S.focus = null;
      if (row) { const b = $('.row-head', row); if (b.getAttribute('aria-expanded') !== 'true') b.click(); setTimeout(() => row.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }), 120); }
    }
    if (S.focus === 'install' && r.page === 'home') { S.focus = null; setTimeout(() => $('#apkcard').scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }), 120); }
    save();
  }
  function setTitle() { document.title = (TITLE[S.page] ? T(TITLE[S.page]) + ' – ' : '') + T('brand'); }
  // On wide screens the menu is always visible, so it must stay reachable.
  const wide = window.matchMedia('(min-width: 1140px)');
  function fixMenu() { if (wide.matches) $('#menu').inert = false; else $('#menu').inert = !$('#menu').classList.contains('open'); }

  function render() {
    if (S.page === 'home') renderHome();
    if (S.page === 'benefits') renderBenefits();
    if (S.page === 'search') { applyDefaults(); renderWizard(); }
    if (S.page === 'results') renderResults();
    if (S.page === 'alerts') renderAlerts();
    if (S.page === 'about') renderAbout();
    if (S.page === 'legal') renderLegal();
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
  function actionsHTML(b) {
    const links = (window.DATA.go && window.DATA.go[b.id]) || [];
    const btns = links.map((l, i) => `<a class="btn sm${i ? ' ghost' : ''}" href="${esc(l.u)}" target="_blank" rel="noopener noreferrer">${esc(X(l.t))} ↗</a>`).join('');
    return `<section class="gobox"><h4>${esc(T('goTitle'))}</h4>${btns ? `<div class="gobtns">${btns}</div>` : ''}${btns && !['rent', 'pension', 'public'].includes(b.id) ? `<p class="gohint">${esc(T('goHint'))}</p>` : ''}<p class="acctline">${esc(T('acctLine'))}</p><div class="gobtns"><button type="button" class="btn sm ghost" data-act="pick" data-id="${b.id}" aria-pressed="${picks.includes(b.id)}">${esc(T(picks.includes(b.id) ? 'pickOff' : 'pickOn'))}</button></div></section>`;
  }

  function rowHTML(b, r, key, home) {
    const open = !!S.open[key];
    const status = r ? r.status : home ? 'home' : 'info';
    const left = r ? `<span class="pill s-${status}">${esc(statusLabel(status))}</span>` : home ? `<span class="pill s-${home.g === 'open' ? 'likely' : 'check'}">${esc(T(home.g === 'open' ? 'stOpen' : 'stSoon'))}</span>` : `<span class="body-tag">${esc(b.body)}</span>`;
    const estimate = r && r.est && (r.status === 'likely' || r.status === 'check') ? esc(X(r.est)) : home ? esc(T('seeCrit')) : '';
    const sub = home ? esc(home[S.lang]) : r ? `${esc(b.body)} · ${esc(X(window.DATA.cats[b.cat]))}` : esc(X(window.DATA.cats[b.cat]));
    const crit = `<section><h4>${esc(T('terms'))}</h4>${listHTML(b.crit[S.lang])}</section>`;
    let det = r ? actionsHTML(b) : crit;
    if (r) {
      det += `<section><h4>${esc(T('yourCheck'))}</h4><ul class="checks">${r.reasons.map(x => `<li class="c-${String(x.ok)}"><span class="ic" aria-hidden="true">${ICON[x.ok]}</span><span>${esc(x[S.lang])}</span></li>`).join('')}</ul></section>`;
      if (r.win) det += `<section><h4>${esc(T('timing'))}</h4><p>${winBadge(r.win)} ${esc(X(r.win))}</p></section>`;
    }
    det += `<section><h4>${esc(T('amount'))}</h4><p>${esc(X(b.amount))}</p></section>`;
    if (r) det += crit;
    det += `<section><h4>${esc(T('howTo'))}</h4><ol class="plain">${b.apply[S.lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>`;
    det += `<section><h4>${esc(T('docs'))}</h4><p>${esc(X(b.docs))}</p></section>`;
    if (!r) det += `<section><h4>${esc(T('timing'))}</h4><p>${esc(X(b.timing))}</p></section>`;
    if (!r) det += actionsHTML(b);
    if (b.note) det += `<section class="notebox"><h4>${esc(T('note'))}</h4><p>${esc(X(b.note))}</p></section>`;
    det += `<section><h4>${esc(T('sources'))}</h4><ul class="plain srcs">${b.src.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(X(s.t))}</a> <span class="kind k-${s.kind}">${esc(T(s.kind))}</span></li>`).join('')}</ul></section>`;
    return `<li class="row s-${status}" data-key="${key}">
      <button type="button" class="row-head" aria-expanded="${open}" aria-controls="p_${key}">
        <span class="c-status">${left}</span>
        <span class="c-name"><span class="nm">${esc(X(b.name))}</span><span class="sub">${sub}${r && r.win ? ' ' + winBadge(r.win) : ''}</span></span>
        <span class="c-est">${estimate}</span>
        <span class="chev" aria-hidden="true"></span>
      </button>
      ${foldHTML('p_' + key, open, `<div class="panel">${det}</div>`)}</li>`;
  }

  // Android app only: tell the native side which benefits apply, so reminders are personal.
  function syncBridge(clear) {
    try {
      if (!window.AndroidBridge) return;
      const m = { lang: S.lang };
      if (picks.length) m.eligible = picks;
      else if (S.page === 'results') m.eligible = following();
      else if (clear || S.page === 'alerts') m.eligible = null; // no choice: tell them about everything
      window.AndroidBridge.save(JSON.stringify(m));
    } catch (e) { /* ignore */ }
  }

  function renderResults() {
    syncBridge();
    const { results } = Engine.evaluate(S.a);
    const by = s => results.filter(r => r.status === s);
    const likely = by('likely'), check = by('check'), unk = by('unk'), no = by('no'), na = by('na');
    $('#sumcards').innerHTML = [[likely.length, 'summaryLikely', 'likely'], [check.length, 'summaryCheck', 'check'], ...(unk.length ? [[unk.length, 'summaryUnk', 'unk']] : []), [no.length, 'summaryNo', 'no']]
      .map(([n, k, s]) => `<div class="sum s-${s}"><span class="big">${n}</span><span>${esc(T(k))}</span></div>`).join('');
    const act = likely.concat(check).filter(r => r.win && (r.win.state === 'open' || r.win.state === 'deadline'));
    $('#nextsteps').innerHTML = act.length
      ? `<h3>${esc(T('nextSteps'))}</h3><ul>${act.slice(0, 4).map(r => { const b = bene(r.id); return `<li><strong>${esc(X(b.name))}</strong><span>${esc(X(r.win))}</span></li>`; }).join('')}</ul>`
      : `<h3>${esc(T('nextSteps'))}</h3><p>${esc(T('nextNone'))}</p>`;
    const follow = following();
    $('#notifyme').innerHTML = follow.length ? `<p><strong>${esc(T('nmText'))}</strong></p><button type="button" class="btn" id="btnFollow">${esc(T('nmBtn'))}</button>` : '';
    const grp = (title, arr, cls, collapsed) => {
      if (!arr.length) return '';
      const rows = `<ul class="ledger">${arr.map(r => rowHTML(bene(r.id), r, 'r_' + r.id)).join('')}</ul>`;
      return collapsed
        ? `<div class="group ${cls}"><button type="button" class="grp-head" data-act="fold" aria-expanded="${!!S.open[cls]}" aria-controls="fold_${cls}"><h3>${esc(title)} <span class="cnt">${arr.length}</span></h3><span class="chev" aria-hidden="true"></span></button>${foldHTML('fold_' + cls, !!S.open[cls], rows)}</div>`
        : `<div class="group ${cls}"><h3>${esc(title)} <span class="cnt">${arr.length}</span></h3>${rows}</div>`;
    };
    $('#groups').innerHTML = grp(T('gLikely'), likely, 'g-likely') + grp(T('gCheck'), check, 'g-check') + grp(T('gUnk'), unk, 'g-unk') + grp(T('gNo'), no, 'g-no', true) + grp(T('gNa'), na, 'g-na', true);
    setFold($('#copybox'), false);
  }
  const bene = id => window.DATA.benefits.find(b => b.id === id);

  function summaryText() {
    const { results } = Engine.evaluate(S.a);
    const lines = [`${T('brand')} – ${window.DATA.verified[S.lang]}`, ''];
    [['likely', 'gLikely'], ['check', 'gCheck'], ['unk', 'gUnk'], ['no', 'gNo']].forEach(([s, k]) => {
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
    if (t.dataset.focus) S.focus = t.dataset.focus;
    if (t.dataset.ask) { askIt(t.dataset.ask); return; }
    if (t.dataset.act === 'asstgo') openAsst(false);
    if (t.dataset.act === 'pick') { const on = !picks.includes(t.dataset.id); setPick(t.dataset.id, on); $$(`[data-act="pick"][data-id="${t.dataset.id}"]`).forEach(b => { b.setAttribute('aria-pressed', String(on)); b.textContent = T(on ? 'pickOff' : 'pickOn'); }); return; }
    if (t.matches('a[href^="#"]') && t.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); trail.length && (trail[trail.length - 1].y = 0); route(); return; }
    if (t.dataset.lang) { S.lang = t.dataset.lang; try { localStorage.setItem('epid_lang', S.lang); } catch (x) { /* ignore */ } $('#asstlog').innerHTML = ''; syncBridge(); if (pushState && pushState.on) savePicks(); rerender(); return; }
    if (t.dataset.go !== undefined) { nav(stepHash(parseInt(t.dataset.go, 10))); return; }
    if (t.dataset.act === 'back') { back(); return; }
    if (t.dataset.act === 'help') { toggle(t); return; }
    if (t.dataset.act === 'fold') { S.open[t.getAttribute('aria-controls').slice(5)] = toggle(t); return; }
    switch (t.id) {
      case 'menubtn': toggle(t); fixMenu(); break;
      case 'stopbtn': t.setAttribute('aria-pressed', String($('#frieze').classList.toggle('still'))); break;
      case 'btnBack': nav(stepHash(S.step - 1)); break;
      case 'btnNext': if (validateStep()) { if (S.step === STEPS.length - 1 || S.step > 0) S.done = true; nav(S.step < STEPS.length - 1 ? stepHash(S.step + 1) : 'my-results'); } break;
      case 'btnEdit': nav('search'); break;
      case 'btnRestart': S.a = {}; S.open = {}; S.done = false; picks = []; savePicks(); syncBridge(true); nav('search'); break;
      case 'btnCopy': copySummary(); break;
      case 'btnFollow': picks = following(); savePicks(); nav('alerts'); break;
      case 'btnClear': picks = []; savePicks(); renderAlerts(); break;
      case 'btnPush': turnPush(!pushState.on).catch(() => {}); break;
      case 'btnInstall': { const p = install; install = null; p.prompt(); p.userChoice.then(() => renderApk(), () => renderApk()); break; }
      case 'asstbtn': openAsst(true); break;
      case 'asstx': openAsst(false); break;
      default: break;
    }
  }

  function rerender() { setStatic(); render(); save(); }

  function boot(data) {
    if (data && data.a) { S.a = data.a; S.lang = data.lang || S.lang; }
    try { history.scrollRestoration = 'manual'; } catch (e) { /* ignore */ }
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onInput);
    document.addEventListener('change', e => { const t = e.target; if (t.dataset && t.dataset.pick) { setPick(t.dataset.pick, t.checked); refreshAlerts(); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') openAsst(false); });
    $('#asstform').addEventListener('submit', e => { e.preventDefault(); const i = $('#asstin'); askIt(i.value); i.value = ''; });
    window.addEventListener('scroll', () => { const t = trail[trail.length - 1]; if (t && t.h === parse().h) t.y = window.scrollY; }, { passive: true });
    window.addEventListener('hashchange', route);
    wide.addEventListener('change', fixMenu);
    if (window.visualViewport) ['resize', 'scroll'].forEach(n => window.visualViewport.addEventListener(n, () => { if ($('#asst').classList.contains('open')) fitAsst(); }));
    $('#wiz').addEventListener('submit', e => { e.preventDefault(); $('#btnNext').click(); });
    setStatic();
    if (data && data.hash && !location.hash) { location.hash = data.hash; } else route();
    loadFeed(); loadPush();
  }

  if (hot && hot.ready) hot.ready(boot); else boot((hot && hot.data) || {});
})();
