/* The page "Get the app" (#install), one guide per device, and its button on the home page. */
(function (root) {
  'use strict';
  // A picture code of the page's own address, for people who read this on a computer and want it on their phone.
  // Shown only while the address is still right; made again when the site moves.
  const QR = { u: 'https://anastasiadhs.github.io/epidomata/#install', n: 33, d: 'M0 0h7v1h-7zM12 0h2v1h-2zM16 0h6v1h-6zM23 0h1v1h-1zM26 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM13 1h5v1h-5zM24 1h1v1h-1zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM13 2h1v1h-1zM15 2h1v1h-1zM17 2h6v1h-6zM26 2h1v1h-1zM28 2h3v1h-3zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h5v1h-5zM14 3h1v1h-1zM16 3h1v1h-1zM19 3h2v1h-2zM22 3h1v1h-1zM26 3h1v1h-1zM28 3h3v1h-3zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h2v1h-2zM12 4h2v1h-2zM15 4h1v1h-1zM18 4h1v1h-1zM21 4h3v1h-3zM26 4h1v1h-1zM28 4h3v1h-3zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h4v1h-4zM13 5h5v1h-5zM20 5h2v1h-2zM24 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h7v1h-7zM8 7h1v1h-1zM10 7h1v1h-1zM14 7h2v1h-2zM21 7h3v1h-3zM0 8h1v1h-1zM2 8h5v1h-5zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h1v1h-1zM22 8h2v1h-2zM26 8h5v1h-5zM0 9h1v1h-1zM2 9h1v1h-1zM4 9h2v1h-2zM9 9h3v1h-3zM16 9h1v1h-1zM18 9h2v1h-2zM21 9h3v1h-3zM26 9h2v1h-2zM29 9h2v1h-2zM32 9h1v1h-1zM0 10h2v1h-2zM3 10h1v1h-1zM5 10h2v1h-2zM9 10h1v1h-1zM15 10h1v1h-1zM18 10h1v1h-1zM20 10h3v1h-3zM25 10h1v1h-1zM28 10h1v1h-1zM30 10h2v1h-2zM1 11h1v1h-1zM3 11h1v1h-1zM7 11h1v1h-1zM9 11h4v1h-4zM14 11h1v1h-1zM16 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM23 11h2v1h-2zM28 11h3v1h-3zM0 12h1v1h-1zM5 12h2v1h-2zM10 12h2v1h-2zM18 12h1v1h-1zM22 12h1v1h-1zM24 12h2v1h-2zM28 12h2v1h-2zM0 13h1v1h-1zM2 13h1v1h-1zM5 13h1v1h-1zM7 13h5v1h-5zM13 13h5v1h-5zM20 13h2v1h-2zM23 13h1v1h-1zM26 13h1v1h-1zM31 13h2v1h-2zM0 14h1v1h-1zM4 14h3v1h-3zM8 14h1v1h-1zM10 14h1v1h-1zM14 14h1v1h-1zM18 14h2v1h-2zM25 14h2v1h-2zM29 14h3v1h-3zM0 15h2v1h-2zM4 15h2v1h-2zM7 15h3v1h-3zM11 15h1v1h-1zM13 15h2v1h-2zM16 15h1v1h-1zM19 15h4v1h-4zM24 15h4v1h-4zM29 15h2v1h-2zM0 16h2v1h-2zM3 16h5v1h-5zM12 16h3v1h-3zM17 16h1v1h-1zM19 16h2v1h-2zM22 16h2v1h-2zM25 16h1v1h-1zM27 16h2v1h-2zM32 16h1v1h-1zM0 17h4v1h-4zM5 17h1v1h-1zM7 17h1v1h-1zM9 17h2v1h-2zM12 17h2v1h-2zM17 17h1v1h-1zM19 17h3v1h-3zM23 17h1v1h-1zM26 17h2v1h-2zM29 17h4v1h-4zM3 18h5v1h-5zM15 18h1v1h-1zM17 18h1v1h-1zM21 18h1v1h-1zM27 18h2v1h-2zM30 18h2v1h-2zM2 19h2v1h-2zM8 19h1v1h-1zM13 19h2v1h-2zM17 19h2v1h-2zM21 19h2v1h-2zM24 19h2v1h-2zM27 19h5v1h-5zM0 20h4v1h-4zM6 20h1v1h-1zM8 20h1v1h-1zM11 20h1v1h-1zM13 20h1v1h-1zM15 20h2v1h-2zM19 20h1v1h-1zM22 20h1v1h-1zM24 20h1v1h-1zM27 20h3v1h-3zM31 20h1v1h-1zM0 21h6v1h-6zM8 21h3v1h-3zM15 21h1v1h-1zM18 21h1v1h-1zM23 21h1v1h-1zM26 21h1v1h-1zM29 21h2v1h-2zM32 21h1v1h-1zM0 22h1v1h-1zM3 22h1v1h-1zM6 22h2v1h-2zM9 22h1v1h-1zM11 22h1v1h-1zM14 22h3v1h-3zM21 22h1v1h-1zM30 22h2v1h-2zM0 23h1v1h-1zM2 23h2v1h-2zM5 23h1v1h-1zM13 23h3v1h-3zM18 23h1v1h-1zM21 23h5v1h-5zM28 23h4v1h-4zM0 24h1v1h-1zM6 24h1v1h-1zM8 24h2v1h-2zM11 24h2v1h-2zM14 24h2v1h-2zM17 24h1v1h-1zM22 24h1v1h-1zM24 24h5v1h-5zM8 25h1v1h-1zM11 25h3v1h-3zM16 25h1v1h-1zM18 25h3v1h-3zM24 25h1v1h-1zM28 25h1v1h-1zM30 25h1v1h-1zM32 25h1v1h-1zM0 26h7v1h-7zM9 26h5v1h-5zM15 26h2v1h-2zM18 26h1v1h-1zM21 26h4v1h-4zM26 26h1v1h-1zM28 26h1v1h-1zM30 26h2v1h-2zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h2v1h-2zM12 27h5v1h-5zM20 27h2v1h-2zM23 27h2v1h-2zM28 27h5v1h-5zM0 28h1v1h-1zM2 28h3v1h-3zM6 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM13 28h1v1h-1zM15 28h1v1h-1zM18 28h1v1h-1zM22 28h1v1h-1zM24 28h6v1h-6zM31 28h2v1h-2zM0 29h1v1h-1zM2 29h3v1h-3zM6 29h1v1h-1zM8 29h1v1h-1zM11 29h2v1h-2zM15 29h3v1h-3zM21 29h1v1h-1zM25 29h1v1h-1zM28 29h2v1h-2zM31 29h2v1h-2zM0 30h1v1h-1zM2 30h3v1h-3zM6 30h1v1h-1zM8 30h2v1h-2zM11 30h1v1h-1zM18 30h1v1h-1zM21 30h1v1h-1zM23 30h1v1h-1zM26 30h2v1h-2zM29 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM9 31h1v1h-1zM13 31h1v1h-1zM16 31h1v1h-1zM18 31h1v1h-1zM20 31h3v1h-3zM25 31h2v1h-2zM28 31h3v1h-3zM0 32h7v1h-7zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM16 32h2v1h-2zM19 32h1v1h-1zM22 32h1v1h-1zM24 32h4v1h-4zM31 32h1v1h-1z' };
  const U = {
    cardT: { el: 'Πάρτε τον οδηγό μαζί σας', en: 'Take the guide with you' },
    cardP: { el: 'Δωρεάν για iPhone, Android και Windows, με υπενθυμίσεις για τις προθεσμίες.', en: 'Free for iPhone, Android and Windows, with reminders for the deadlines.' },
    btn: { el: 'Κατεβάστε την εφαρμογή', en: 'Get the app' },
    which: { el: 'Ποια συσκευή έχετε;', en: 'Which device do you have?' }, mine: { el: 'αυτή η συσκευή', en: 'this device' },
    ios: { el: 'iPhone και iPad', en: 'iPhone and iPad' }, android: { el: 'Android', en: 'Android' }, pc: { el: 'Υπολογιστής', en: 'Computer' },
    iosP: { el: 'Δεν χρειάζεται App Store. Ο οδηγός μπαίνει στην οθόνη του κινητού σαν εφαρμογή.', en: 'No App Store needed. The guide goes on your screen like an app.' },
    androidP: { el: 'Κατεβαίνει από αυτή τη σελίδα, όχι από το Google Play. Η επίσημη αίτηση ανοίγει μέσα στην εφαρμογή, με κουμπιά που αντιγράφουν τα στοιχεία σας.', en: 'It comes from this page, not from Google Play. The official application opens inside the app, with buttons that copy your details.' },
    pcP: { el: 'Για Windows, με Microsoft Edge ή Google Chrome. Ενημερώνεται μόνος του κάθε μέρα.', en: 'For Windows, with Microsoft Edge or Google Chrome. It updates itself every day.' },
    have: { el: 'Ο οδηγός είναι ήδη εγκατεστημένος σε αυτή τη συσκευή.', en: 'The guide is already installed on this device.' },
    file: { el: 'Κατεβάστε το αρχείο', en: 'Download the file' }, winBtn: { el: 'Εγκατάσταση στα Windows', en: 'Install on Windows' }, pcBtn: { el: 'Εγκατάσταση σε αυτόν τον υπολογιστή', en: 'Install on this computer' }, chromeBtn: { el: 'Εγκατάσταση από τον Chrome', en: 'Install with Chrome' },
    after: { el: 'Μετά, βάλτε υπενθυμίσεις', en: 'Then set reminders' },
    afterIos: { el: 'Στο iPhone οι υπενθυμίσεις μπαίνουν στο ημερολόγιό σας, 5 ημέρες και 1 ημέρα πριν από κάθε προθεσμία.', en: 'On iPhone the reminders go into your calendar, 5 days and 1 day before each deadline.' },
    afterAndroid: { el: 'Όταν ανοίξει η εφαρμογή, επιτρέψτε τις ειδοποιήσεις. Σας ειδοποιεί 5 ημέρες και 1 ημέρα πριν από κάθε προθεσμία.', en: 'When the app opens, allow notifications. It tells you 5 days and 1 day before each deadline.' },
    afterPc: { el: 'Διαλέξτε για ποια επιδόματα θέλετε ειδοποίηση, 5 ημέρες και 1 ημέρα πριν από την προθεσμία.', en: 'Choose which benefits you want a notification for, 5 days and 1 day before the deadline.' },
    afterBtn: { el: 'Υπενθυμίσεις', en: 'Reminders' },
    varies: { el: 'Σε μερικά κινητά οι λέξεις διαφέρουν λίγο, αλλά τα βήματα είναι τα ίδια.', en: 'On some phones the words differ a little, but the steps are the same.' },
    trouble: { el: 'Κάτι δεν πήγε καλά;', en: 'Something went wrong?' },
    scanT: { el: 'Ανοίξτε το στο κινητό σας', en: 'Open it on your phone' }, scanP: { el: 'Ανοίξτε την κάμερα του κινητού, σημαδέψτε το τετράγωνο και πατήστε τον σύνδεσμο που εμφανίζεται.', en: 'Open the camera on your phone, point it at the square and tap the link that appears.' }, scanAlt: { el: 'Κωδικός QR με τη διεύθυνση αυτής της σελίδας', en: 'QR code with the address of this page' }, or: { el: 'Ή γράψτε στον browser του:', en: 'Or type in its browser:' },
    otherT: { el: 'Ανοίξτε το στην άλλη συσκευή', en: 'Open it on the other device' }, otherP: { el: 'Γράψτε στον browser της:', en: 'Type in its browser:' }, copy: { el: 'Αντιγραφή διεύθυνσης', en: 'Copy the address' }, copied: { el: 'Αντιγράφηκε', en: 'Copied' },
  };
  // glyphs drawn in the steps, so that people know what to look for
  const G = {
    share: '<path d="M12 15V3.500M8 7l4-3.800L16 7M8 10.500H5.500v10h13v-10H16"/>', dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.600"/>', vdots: '<path d="M12 5v.01M12 12v.01M12 19v.01" stroke-width="3.600"/>',
    plus: '<rect x="4" y="4" width="16" height="16" rx="3.500"/><path d="M12 8.500v7M8.500 12h7"/>', down: '<path d="M12 3.500V15M7.500 10.800L12 15.300l4.500-4.500M4.500 20h15"/>', toggle: '<rect x="2.500" y="6.500" width="19" height="11" rx="5.500"/><circle cx="16" cy="12" r="3" fill="currentColor" stroke="none"/>', screen: '<path d="M10 4.500H3.500v11h17V13M8.500 20h7M12 15.500V20M16.500 3v7M13.500 7.500l3 3 3-3"/>', app: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 16V8h8.500v5.500H11v-2.500"/>', web: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17c-5-5-5-12 0-17"/>',
  };
  const SIZE = { 'ios-1': [600, 422], 'ios-2': [600, 234], 'android-1': [600, 330], 'android-2': [600, 187], 'android-3': [600, 363], 'android-4': [600, 110], 'android-5': [600, 301], 'windows-1': [401, 350], 'windows-2': [319, 242] };
  const key = g => `<span class="key" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${G[g]}</svg></span>`;
  const DEV = {
    ios: '<rect x="6.500" y="2" width="11" height="20" rx="2.500"/><path d="M10.500 4.700h3"/>', android: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 4.600h.01" stroke-width="2.400"/>', pc: '<rect x="2.500" y="4" width="19" height="12.500" rx="1.500"/><path d="M8.500 20.500h7M12 16.500v4"/>',
  };

  /* h: { S, esc, device, offer(), asked(), installed(), native(), update(), apk, site, inApp, copy(text), share, base } */
  function create(h) {
    const { S, esc } = h, L = o => o[S.lang], t = k => L(U[k]), b = (el, en) => ({ el, en });
    let pick = h.device, note = '';
    const addr = h.site.replace(/^https?:\/\//, '').replace(/\/$/, '');

    // One step: what to press, which sign to look for, a few words more, a button when the page can do it by itself, and pictures of
    // what the phone or the computer shows. The pictures (web/guide) are real screens in Greek, with a ring around the button to press.
    const step = (title, glyph, more, button, ...pics) => ({ title, glyph, more, button, pics });
    function steps(d, here) {
      const offer = here && h.offer();
      if (d === 'ios') return [
        here && !h.inApp ? null : step(b('Ανοίξτε τη σελίδα στο Safari', 'Open the page in Safari'), 'web', here ? b('Τώρα τη βλέπετε μέσα από άλλη εφαρμογή. Αντιγράψτε τη διεύθυνση και βάλτε τη στο Safari.', 'You are now seeing it inside another app. Copy the address and paste it into Safari.') : null, here ? 'copy' : ''),
        step(b('Πατήστε «Κοινή χρήση»', 'Tap “Share”'), 'share', b('Στα νεότερα iPhone πατήστε πρώτα τις τρεις τελείες ⋯ («Περισσότερα»), δίπλα στη διεύθυνση.', 'On newer iPhones, first tap the three dots ⋯ next to the address.')),
        step(b('Πατήστε «Προσθήκη στην οθόνη Αφετηρίας»', 'Tap “Add to Home Screen”'), 'plus', b('Αν δεν το βλέπετε, κατεβείτε πιο κάτω στη λίστα.', 'If you don’t see it, scroll down the list or tap “View More”.'), '', 'ios-1'),
        step(b('Πατήστε «Προσθήκη»', 'Tap “Add”'), 'app', b('Βρίσκεται πάνω δεξιά. Το εικονίδιο «Επιδόματα» μπαίνει στην οθόνη σας και από εκεί ανοίγει σαν εφαρμογή.', 'It is at the top right. The icon “Επιδόματα” goes on your screen and from there it opens like an app.'), '', 'ios-2'),
      ].filter(Boolean);
      if (d === 'android') return [
        here && h.inApp ? step(b('Ανοίξτε τη σελίδα στον Chrome', 'Open the page in Chrome'), 'web', b('Τώρα τη βλέπετε μέσα από άλλη εφαρμογή. Αντιγράψτε τη διεύθυνση και βάλτε τη στον Chrome.', 'You are now seeing it inside another app. Copy the address and paste it into Chrome.'), 'copy') : null,
        step(b('Πατήστε «Κατεβάστε το αρχείο»', 'Tap “Download the file”'), here ? '' : 'down', here ? null : b('Το κουμπί εμφανίζεται εδώ, όταν ανοίξετε τη σελίδα από το κινητό.', 'The button appears here when you open this page on the phone.'), here ? 'file' : ''),
        step(b('Πατήστε «Να γίνει η λήψη ούτως ή άλλως»', 'Tap “Download anyway”'), '', b('Ο Chrome το ρωτά για κάθε εφαρμογή που δεν είναι στο Google Play.', 'Chrome asks this for every app that is not on Google Play.'), '', 'android-1'),
        step(b('Πατήστε την ειδοποίηση «epidomata.apk»', 'Tap the notification “epidomata.apk”'), '', b('Σύρετε το δάχτυλο από την κορυφή της οθόνης προς τα κάτω για να τη δείτε. Αν βγει κουμπί «Άνοιγμα», πατήστε αυτό.', 'Swipe down from the top of the screen to see it. If a button “Open” appears, tap that instead.'), '', 'android-2'),
        step(b('Πατήστε «Ρυθμίσεις» και ανοίξτε τον διακόπτη', 'Tap “Settings” and turn on the switch'), '', b('Το κινητό το ζητά μόνο την πρώτη φορά.', 'The phone asks only the first time.'), '', 'android-3', 'android-4'),
        step(b('Πατήστε «Εγκατάσταση»', 'Tap “Install”'), '', null, '', 'android-5'),
      ].filter(Boolean);
      return offer ? [
        step(b('Πατήστε το κουμπί', 'Press the button'), '', null, 'offer'),
        step(b('Στο παράθυρο που ανοίγει πατήστε «Εγκατάσταση»', 'In the window that opens, press “Install”'), '', b('Προσοχή: στον Edge ξεχωρίζει το κουμπί «Όχι τώρα». Δεν είναι αυτό.', 'Careful: in Edge the button that stands out is “Not now”. That is not the one.'), '', 'windows-1'),
        step(b('Στην επόμενη ερώτηση πατήστε «Αποδοχή»', 'At the next question press “Allow”'), '', b('Τη δείχνει ο Edge. Μετά ο οδηγός ανοίγει από το μενού Έναρξη, σαν κανονικό πρόγραμμα.', 'Edge shows it. After that the guide opens from the Start menu, like any program.'), '', 'windows-2'),
      ] : [
        step(b('Ανοίξτε τη σελίδα στον υπολογιστή, με Microsoft Edge ή Google Chrome', 'Open the page on the computer, with Microsoft Edge or Google Chrome'), 'web', null),
        step(b('Πατήστε το εικονίδιο εγκατάστασης', 'Press the install icon'), 'screen', b('Είναι δεξιά στη γραμμή διευθύνσεων.', 'It is on the right of the address bar.')),
        step(b('Πατήστε «Εγκατάσταση»', 'Press “Install”'), 'app', b('Μετά ανοίγει από το μενού Έναρξη, σαν κανονικό πρόγραμμα.', 'After that it opens from the Start menu, like any program.')),
      ];
    }
    function troubles(d, here) {
      if (d === 'ios') return [
        [b('Δεν βρίσκω το κουμπί', 'I can’t find the button'), b('Ίσως ανοίξατε τη σελίδα μέσα από άλλη εφαρμογή, π.χ. το Facebook. Αντιγράψτε τη διεύθυνση και ανοίξτε την στο Safari.', 'You may have opened the page inside another app, such as Facebook. Copy the address and open it in Safari.'), 'copy'],
        [b('Πώς τον αφαιρώ;', 'How do I remove it?'), b('Κρατήστε πατημένο το εικονίδιο και διαλέξτε τη διαγραφή του.', 'Touch and hold the icon and choose to delete it.')],
      ];
      if (d === 'android') return [
        [b('Γράφει ότι το αρχείο μπορεί να είναι επιβλαβές', 'It says the file might be harmful'), b('Το γράφει για κάθε αρχείο εφαρμογής εκτός Google Play. Κατεβάζετε το αρχείο μόνο από αυτή τη σελίδα.', 'It says so for every app file from outside Google Play. Download the file only from this page.')],
        [b('Δεν βρίσκω το αρχείο', 'I can’t find the file'), b('Είναι στις «Λήψεις» του κινητού, με όνομα epidomata.apk.', 'It is in “Downloads” on your phone, named epidomata.apk.')],
        [b('Γράφει ότι δεν εγκαταστάθηκε', 'It says it was not installed'), b('Αν είχατε την εφαρμογή έως 25/12/2026, απεγκαταστήστε πρώτα την παλιά και δοκιμάστε ξανά.', 'If you had the app by 25 Dec 2026, uninstall the old one first and try again.')],
        [b('Το κινητό δεν με αφήνει', 'My phone won’t let me'), b('Βάλτε τον οδηγό χωρίς αρχείο. Στον Chrome πατήστε τις τρεις τελείες ⋮, μετά «Εγκατάσταση εφαρμογής» και «Εγκατάσταση».', 'Install the guide without a file. In Chrome tap the three dots ⋮, then “Install app” and “Install”.'), here && h.offer() ? 'offer' : ''],
      ];
      return [
        [b('Δεν βλέπω κουμπί ή εικονίδιο εγκατάστασης', 'I see no install button or icon'), b('Ο Firefox και μερικοί άλλοι browsers δεν το έχουν. Ανοίξτε τη σελίδα με Microsoft Edge ή Google Chrome.', 'Firefox and some other browsers don’t have it. Open the page with Microsoft Edge or Google Chrome.')],
        [b('Πώς τον αφαιρώ;', 'How do I remove it?'), b('Από τις Ρυθμίσεις των Windows, στις εφαρμογές, όπως κάθε πρόγραμμα.', 'In Windows Settings, under apps, like any program.')],
      ];
    }
    const button = (k, d) => (k === 'file' ? `<a class="btn" href="${esc(h.apk)}" rel="noopener noreferrer">${esc(t('file'))} ↓</a>` : k === 'offer' ? `<button type="button" class="btn" id="btnInstall">${esc(t(d === 'android' ? 'chromeBtn' : h.win ? 'winBtn' : 'pcBtn'))}</button>` : k === 'copy' ? `<button type="button" class="btn sm ghost" data-act="icopy">${esc(t('copy'))}</button>` : '');

    function guide(d) {
      const here = d === h.device, native = h.native() && d === 'android', have = here && (h.installed() || native);
      const after = `<div class="then"><h3>${esc(t('after'))}</h3><p>${esc(t(d === 'ios' ? 'afterIos' : d === 'android' ? 'afterAndroid' : 'afterPc'))}</p>${here ? `<div class="gobtns"><a class="btn teal" href="#alerts">${esc(t('afterBtn'))}</a></div>` : ''}</div>`;
      if (have) return `<div class="have">${key('app')}<p>${esc(t('have'))}</p></div>${native ? h.update() : ''}${after}`;
      const pic = n => `<img src="guide/${n}.webp" alt="" width="${SIZE[n][0]}" height="${SIZE[n][1]}" loading="lazy" class="${n.split('-')[0]}">`;
      const list = steps(d, here).map(s => `<li><div><strong>${esc(L(s.title))}</strong>${s.glyph ? key(s.glyph) : ''}${s.more ? `<p>${esc(L(s.more))}</p>` : ''}${s.button ? `<div class="gobtns">${button(s.button, d)}</div>` : ''}${s.pics.length && S.lang === 'el' ? `<div class="pics">${s.pics.map(pic).join('')}</div>` : ''}</div></li>`).join('');
      const open = !!S.open.trouble, help = `<div class="trouble"><button type="button" class="grp-head" data-act="fold" aria-expanded="${open}" aria-controls="fold_trouble"><h3>${esc(t('trouble'))}</h3><span class="chev" aria-hidden="true"></span></button>${h.fold('fold_trouble', open, troubles(d, here).map(([q, a, k]) => `<div class="qa"><strong>${esc(L(q))}</strong><p>${esc(L(a))}</p>${k ? `<div class="gobtns">${button(k, d)}</div>` : ''}</div>`).join(''))}</div>`;
      const varies = d === 'android' ? `<p class="varies">${esc(t('varies'))}</p>` : '';
      return `<p class="intro">${esc(t(d + 'P'))}</p>${here ? '' : elsewhere(d)}<ol class="steps">${list}</ol>${varies}${after}${help}`;
    }
    // The visitor reads about another device than the one in hand.
    function elsewhere(d) {
      const scan = d !== 'pc' && h.device === 'pc' && QR.u === h.site + '#install', typed = `<b class="addr">${esc(addr)}</b><div class="gobtns"><button type="button" class="btn sm ghost" data-act="icopy">${esc(t('copy'))}</button></div>`;
      if (scan) return `<div class="elsewhere scan"><svg class="qr" viewBox="-3 -3 ${QR.n + 6} ${QR.n + 6}" role="img" aria-label="${esc(t('scanAlt'))}" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${QR.n + 6}" height="${QR.n + 6}" fill="#fff"/><path d="${QR.d}" fill="#0e1c33"/></svg><div><h3>${esc(t('scanT'))}</h3><p>${esc(t('scanP'))}</p><p class="or">${esc(t('or'))} <b class="addr">${esc(addr)}</b></p></div></div>`;
      return `<div class="elsewhere"><div><h3>${esc(t('otherT'))}</h3><p>${esc(t('otherP'))}</p>${typed}</div></div>`;
    }
    function render(box) {
      const names = ['ios', 'android', 'pc'];
      box.innerHTML = `<fieldset class="devs"><legend>${esc(t('which'))}</legend><div>${names.map(d => `<label class="opt-l"><input type="radio" name="dev" value="${d}"${pick === d ? ' checked' : ''}><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DEV[d]}</svg><b>${esc(t(d))}</b>${d === h.device ? `<i>${esc(t('mine'))}</i>` : ''}</span></label>`).join('')}</div></fieldset>
        <section class="card guide" id="guide" aria-live="polite">${guide(pick)}</section><p class="vh" id="inote" role="status">${esc(note)}</p>`;
    }
    root.document.addEventListener('error', e => { if (e.target.matches && e.target.matches('.pics img')) e.target.remove(); }, true);
    // Only the guide changes when another device is chosen, so the keyboard stays where it was.
    function choose(d) { pick = d; S.open.trouble = false; const g = h.$('#guide'); g.innerHTML = guide(pick); g.classList.remove('enter'); void g.offsetWidth; g.classList.add('enter'); }
    const card = () => `<div><h2>${esc(t('cardT'))}</h2><p>${esc(t('cardP'))}</p></div><a class="btn" href="#install">${esc(t('btn'))}</a>`;
    async function onClick(e) {
      const c = e.target.closest('[data-act="icopy"]'); if (!c) return false;
      await h.copy(h.site + '#install'); c.textContent = t('copied'); c.setAttribute('aria-pressed', 'true'); note = t('copied'); const n = h.$('#inote'); if (n) n.textContent = note;
      setTimeout(() => { if (c.isConnected) { c.textContent = t('copy'); c.removeAttribute('aria-pressed'); } note = ''; }, 2500); return true;
    }
    return { render, choose, card, onClick, reset() { pick = h.device; } };
  }
  root.Install = { create, QR };
})(window);
