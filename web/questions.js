/* The questions: sections, fields, options and the plain explanations behind the * button.
 * Shared by the form (app.js) and the assistant (assistant.js). Every question may be left blank. */
(function (root) {
  'use strict';

  const o = (v, el, en) => ({ v, el, en });
  const yn = [o('yes', 'Ναι', 'Yes'), o('no', 'Όχι', 'No')];
  const has = v => !!v && v !== 'none' && v !== 'skip';
  const ynu = [o('yes', 'Ναι', 'Yes'), o('no', 'Όχι', 'No'), o('unsure', 'Δεν ξέρω', 'Not sure')];
  function num(v) { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; }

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
  STEPS.forEach(st => st.fields.forEach(f => { if (f.type === 'radio' && !f.opts.some(x => x.v === 'unsure')) f.opts = f.opts.concat({ v: 'skip', el: 'Δεν απαντώ', en: 'Prefer not to say' }); }));

  const api = { STEPS, num, fields: STEPS.reduce((all, st) => all.concat(st.fields), []) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Questions = api;
})(typeof window !== 'undefined' ? window : globalThis);
