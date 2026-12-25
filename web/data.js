/* Benefit descriptions (Greek and English) with official sources.
 * Facts checked against OPEKA, AADE, DYPA, e-EFKA, gov.gr pages and press reports on 21–25 Dec 2026.
 * kind: 'official' = a public-authority page, 'press' = news report of a decision or law.
 */
window.DATA = {
  verified: { el: '25 Δεκεμβρίου 2026', en: '25 December 2026' },
  cats: {
    family: { el: 'Οικογένεια', en: 'Family' },
    housing: { el: 'Στέγαση & ενέργεια', en: 'Housing & energy' },
    income: { el: 'Εισόδημα & εργασία', en: 'Income & work' },
    care: { el: 'Υγεία & ηλικία', en: 'Health & age' },
    study: { el: 'Νέοι & φοιτητές', en: 'Young people & students' },
  },
  benefits: [
    {
      id: 'a21', cat: 'family', body: 'ΟΠΕΚΑ',
      name: { el: 'Επίδομα παιδιού (Α21)', en: 'Child benefit (A21)' },
      sum: { el: 'Μηνιαία ενίσχυση για κάθε εξαρτώμενο τέκνο, ανάλογα με το ισοδύναμο εισόδημα της οικογένειας.', en: 'Monthly support for each dependent child, scaled to the family’s equivalised income.' },
      amount: { el: '1ο και 2ο παιδί: 70 / 42 / 28 € τον μήνα. Από το 3ο παιδί: 140 / 84 / 56 € (κατηγορία εισοδήματος Α / Β / Γ). Πληρωμή κάθε δύο μήνες.', en: '1st and 2nd child: €70 / €42 / €28 a month. From the 3rd child: €140 / €84 / €56 (income band A / B / C). Paid every two months.' },
      crit: {
        el: [
          'Νόμιμη μόνιμη διαμονή στην Ελλάδα: 5 έτη (Έλληνες, πολίτες ΕΕ/ΕΟΧ, πρόσφυγες και δικαιούχοι επικουρικής ή ανθρωπιστικής προστασίας) ή 12 έτη (λοιποί υπήκοοι τρίτων χωρών).',
          'Εξαρτώμενα άγαμα τέκνα: έως 18 ετών, έως 24 αν σπουδάζουν, έως 24 αν έχουν αναπηρία από 67%.',
          'Φοίτηση στην υποχρεωτική εκπαίδευση με επαρκή παρακολούθηση.',
          'Ισοδύναμο εισόδημα έως 15.000 €: κατηγορία Α έως 6.000 €, Β 6.001–10.000 €, Γ 10.001–15.000 €.',
          'Κλίμακα ισοδυναμίας: 1ος γονέας 1, 2ος γονέας 0,5, κάθε παιδί 0,25. Στη μονογονεϊκή οικογένεια το πρώτο παιδί μετράει 0,5.',
          'Το εισόδημα είναι του φορολογικού έτους 2025 για τις πληρωμές του 2026.',
        ],
        en: [
          'Legal permanent residence in Greece: 5 years (Greek, EU/EEA citizens, refugees and holders of subsidiary or humanitarian protection) or 12 years (other third-country nationals).',
          'Unmarried dependent children: up to 18, up to 24 if studying, up to 24 with a disability of 67% or more.',
          'Children attend compulsory education with adequate attendance.',
          'Equivalised income up to €15,000: band A up to €6,000, B €6,001–10,000, C €10,001–15,000.',
          'Equivalence scale: first parent 1, second parent 0.5, each child 0.25. In a single-parent family the first child counts 0.5.',
          'Income is for tax year 2025 for payments made in 2026.',
        ],
      },
      apply: {
        el: ['Υποβάλετε φορολογική δήλωση (Ε1) και βεβαιωθείτε ότι έχει εκκαθαριστεί.', 'Μπείτε στην πλατφόρμα Α21 με κωδικούς Taxisnet και συμπληρώστε τα στοιχεία των παιδιών και των γονέων.', 'Πατήστε οριστική υποβολή. Η προσωρινή αποθήκευση δεν ισχύει ως αίτηση.', 'Για βοήθεια: Κέντρα Κοινότητας ή τηλεφωνική γραμμή 1555.'],
        en: ['File your tax return (E1) and make sure it has been processed.', 'Sign in to the A21 platform with your Taxisnet codes and enter the children and parents.', 'Press final submission. A saved draft does not count as an application.', 'For help: Community Centres or the 1555 helpline.'],
      },
      docs: { el: 'Κωδικοί Taxisnet, ΑΜΚΑ και ΑΦΜ των παιδιών, IBAN, στοιχεία σχολείου.', en: 'Taxisnet codes, children’s AMKA and tax numbers, IBAN, school details.' },
      timing: { el: 'Η πλατφόρμα άνοιξε ξανά στις 22/12/2026 και δέχεται νέες αιτήσεις και τροποποιήσεις του 2026 έως 15/1/2027 (23:59). Συμπληρωματική πληρωμή στις 29/1/2027. Ο κύκλος του 2027 δεν έχει ανακοινωθεί.', en: 'The platform reopened on 22 Dec 2026 and takes new 2026 applications and changes until 15 Jan 2027 (23:59). Supplementary payment on 29 Jan 2027. The 2027 cycle has not been announced.' },
      src: [
        { kind: 'official', t: { el: 'ΟΠΕΚΑ – Επίδομα παιδιού Α21', en: 'OPEKA – A21 child benefit' }, u: 'https://opeka.gov.gr/oikogeneia/epidoma-paidiou-a21/' },
        { kind: 'official', t: { el: 'ΟΠΕΚΑ – Συχνές ερωτήσεις Α21', en: 'OPEKA – A21 FAQ' }, u: 'https://opeka.gov.gr/oikogeneia/epidoma-paidiou-a21/synches-erotiseis/' },
        { kind: 'official', t: { el: 'Υπουργείο Κοινωνικής Συνοχής – Επίδομα παιδιού', en: 'Ministry of Social Cohesion – Child benefit' }, u: 'https://oikogeneia.gov.gr/programs/epidoma-paidiou/' },
        { kind: 'press', t: { el: 'newmoney.gr – Επαναλειτουργία πλατφόρμας Α21', en: 'newmoney.gr – A21 platform reopening' }, u: 'https://www.newmoney.gr/roh/palmos-oikonomias/ellada/epidoma-pediou-a21-pote-anigi-i-platforma-i-prothesmies-ke-i-simpliromatiki-pliromi/amp/' },
      ],
    },
    {
      id: 'birth', cat: 'family', body: 'ΟΠΕΚΑ',
      name: { el: 'Επίδομα γέννησης', en: 'Birth allowance' },
      sum: { el: 'Εφάπαξ ενίσχυση για κάθε γέννηση, σε δύο δόσεις, με ποσό που αυξάνεται ανάλογα με τον αριθμό των παιδιών.', en: 'A one-off payment for each birth, in two instalments, rising with the number of children.' },
      amount: { el: '1ο παιδί 2.400 €, 2ο 2.700 €, 3ο 3.000 €, 4ο 4.500 €, και +1.000 € για κάθε επόμενο (ν. 5355/2026, γεννήσεις από 1/1/2026). Τα αναδρομικά της αύξησης πληρώνονται έως 31/12/2026.', en: '1st child €2,400, 2nd €2,700, 3rd €3,000, 4th €4,500, then +€1,000 for each further child (Law 5355/2026, births from 1 Jan 2026). Back pay for the increase is due by 31 Dec 2026.' },
      crit: {
        el: ['Παιδί που γεννήθηκε ζωντανό στην Ελλάδα.', 'Η μητέρα ή ο κηδεμόνας ζει νόμιμα και μόνιμα στην Ελλάδα: Έλληνες, ομογενείς, πολίτες ΕΕ/ΕΟΧ· υπήκοοι τρίτων χωρών με 12 έτη διαμονής.', 'Ισοδύναμο οικογενειακό εισόδημα έως 40.000 €.', 'Αίτηση εντός 3 μηνών από τη γέννηση.'],
        en: ['A child born alive in Greece.', 'The mother or custodian lives legally and permanently in Greece: Greek, co-ethnic and EU/EEA citizens; third-country nationals with 12 years of residence.', 'Equivalised family income up to €40,000.', 'Apply within 3 months of the birth.'],
      },
      apply: {
        el: ['Συνήθως η αίτηση ξεκινά στο μαιευτήριο με τη δήλωση γέννησης.', 'Διαφορετικά, υποβάλετε αίτηση στην πλατφόρμα του ΟΠΕΚΑ με κωδικούς Taxisnet ή μέσω Κέντρου Κοινότητας.', 'Δηλώστε IBAN στο όνομα του αιτούντος.'],
        en: ['The application usually starts at the maternity hospital with the birth declaration.', 'Otherwise apply on the OPEKA platform with Taxisnet codes, or through a Community Centre.', 'Give an IBAN in the applicant’s name.'],
      },
      docs: { el: 'Κωδικοί Taxisnet, ΑΜΚΑ, ταυτότητα ή διαβατήριο, IBAN, ληξιαρχική πράξη γέννησης.', en: 'Taxisnet codes, AMKA, ID or passport, IBAN, birth record.' },
      timing: { el: 'Δύο ισόποσες δόσεις: η πρώτη τον μήνα μετά την έγκριση και η δεύτερη 5 μήνες αργότερα.', en: 'Two equal instalments: the first the month after approval, the second five months later.' },
      note: { el: 'Οι επίσημες σελίδες ενδέχεται να δείχνουν ακόμη τα παλιότερα ποσά. Τα ποσά εδώ ακολουθούν το νομικό κείμενο του ν. 5355/2026 όπως το δημοσίευσε ο Οδηγός του Πολίτη· επιβεβαιώστε με τον ΟΠΕΚΑ.', en: 'Official pages may still show the older amounts. The figures here follow the text of Law 5355/2026 as published by Odigos tou Politi. Confirm with OPEKA.' },
      src: [
        { kind: 'official', t: { el: 'Υπουργείο Κοινωνικής Συνοχής – Επίδομα γέννησης', en: 'Ministry of Social Cohesion – Birth allowance' }, u: 'https://oikogeneia.gov.gr/programs/epidoma-gennisis/' },
        { kind: 'press', t: { el: 'Οδηγός του Πολίτη – Αύξηση επιδόματος γέννησης (ν. 5355/2026)', en: 'Odigos tou Politi – Birth allowance increase (Law 5355/2026)' }, u: 'https://www.odigostoupoliti.eu/afksanetai-to-epidoma-gennisis-kai-ta-anadromika-pou-prokyptoun-plironontai-eos-31-dekemvriou-2026/amp/' },
        { kind: 'press', t: { el: 'Taxheaven – Ν. 5355/2026', en: 'Taxheaven – Law 5355/2026' }, u: 'https://www.taxheaven.gr/law/5355/2026' },
      ],
    },
    {
      id: 'maternity', cat: 'family', body: 'e-ΕΦΚΑ',
      name: { el: 'Επίδομα μητρότητας', en: 'Maternity allowance' },
      sum: { el: 'Αποζημίωση για την άδεια μητρότητας των ασφαλισμένων μισθωτών.', en: 'Pay during maternity leave for insured employees.' },
      amount: { el: '119 ημέρες άδειας: 56 πριν και 63 μετά τον τοκετό. Το ποσό υπολογίζεται από τον e-ΕΦΚΑ και δεν αναγράφεται στη σελίδα της διαδικασίας.', en: '119 days of leave: 56 before and 63 after the birth. e-EFKA calculates the amount; the official procedure page does not state it.' },
      crit: {
        el: ['Ασφαλισμένη μισθωτή (πρώην ΙΚΑ).', '200 ημέρες ασφάλισης στα 2 έτη πριν τον τοκετό, ή 120 ημέρες στους τελευταίους 15 μήνες για όσες ασφαλίζονται σε περισσότερα ταμεία.', 'Αποχή από την εργασία κατά την άδεια.'],
        en: ['Insured employee (former IKA).', '200 insurance days in the 2 years before the birth, or 120 days in the last 15 months for those insured with several funds.', 'Absence from work during the leave.'],
      },
      apply: {
        el: ['Ο γιατρός εκδίδει ηλεκτρονική γνωμάτευση με την πιθανή ημερομηνία τοκετού.', 'Υποβάλετε αίτηση στον e-ΕΦΚΑ ηλεκτρονικά.', 'Ο εργοδότης δηλώνει την απουσία σας.'],
        en: ['Your doctor issues an electronic certificate with the expected due date.', 'Apply online at e-EFKA.', 'Your employer declares your absence.'],
      },
      docs: { el: 'Ιατρική γνωμάτευση, ΑΜΚΑ, IBAN, βεβαίωση εργοδότη.', en: 'Medical certificate, AMKA, IBAN, employer confirmation.' },
      timing: { el: 'Αίτηση έως 8 μήνες από τον τοκετό.', en: 'Apply within 8 months of the birth.' },
      src: [
        { kind: 'official', t: { el: 'ΜΙΤΟΣ – Επίδομα μητρότητας', en: 'MITOS – Maternity allowance' }, u: 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%95%CF%80%CE%AF%CE%B4%CE%BF%CE%BC%CE%B1_%CE%BC%CE%B7%CF%84%CF%81%CF%8C%CF%84%CE%B7%CF%84%CE%B1%CF%82' },
      ],
    },
    {
      id: 'protection', cat: 'family', body: 'ΔΥΠΑ',
      name: { el: 'Ειδική παροχή προστασίας μητρότητας', en: 'Special maternity protection benefit' },
      sum: { el: 'Μηνιαία παροχή για έως 9 μήνες μετά την άδεια μητρότητας, για εργαζόμενες μητέρες.', en: 'A monthly benefit for up to 9 months after maternity leave, for working mothers.' },
      amount: { el: 'Ίση με τον μηνιαίο κατώτατο μισθό (920 € μικτά, 960 € από 1/4/2027) συν αναλογία δώρων. Μισή για μερική απασχόληση έως 4 ώρες την ημέρα.', en: 'Equal to the monthly minimum wage (€920 gross, €960 from 1 Apr 2027) plus a share of the holiday bonuses. Half for part-time of up to 4 hours a day.' },
      crit: {
        el: ['Εργαζόμενη μισθωτή στον ιδιωτικό τομέα με ενεργή σχέση στην έναρξη της ειδικής άδειας.', 'Η ΔΥΠΑ διευκρίνισε το 2025 ότι καλύπτονται και αυτοαπασχολούμενες με υποχρεωτική ασφάλιση στον e-ΕΦΚΑ ως μη μισθωτές.', 'Έως 7 μήνες μπορούν να μεταφερθούν στον πατέρα, αν είναι μισθωτός.'],
        en: ['A private-sector employee with an active job when the special leave starts.', 'DYPA clarified in 2025 that self-employed mothers with mandatory e-EFKA insurance as non-employed are also covered.', 'Up to 7 months can be transferred to the father if he is an employee.'],
      },
      apply: { el: ['Αίτηση στις ηλεκτρονικές υπηρεσίες της ΔΥΠΑ.', 'Ο εργοδότης ή ο ασφαλιστικός φορέας επιβεβαιώνει την ειδική άδεια.'], en: ['Apply through DYPA’s online services.', 'The employer or insurer confirms the special leave.'] },
      docs: { el: 'Κωδικοί Taxisnet, IBAN, στοιχεία εργοδότη και άδειας.', en: 'Taxisnet codes, IBAN, employer and leave details.' },
      timing: { el: 'Αίτηση έως 60 ημέρες από την έναρξη της ειδικής άδειας, που ξεκινά μετά τις 119 ημέρες μητρότητας.', en: 'Apply within 60 days of the start of the special leave, which begins after the 119 days of maternity leave.' },
      note: { el: 'Το ποσό του κατώτατου μισθού προέρχεται από δημοσιεύματα· ελέγξτε το ποσό στη ΔΥΠΑ.', en: 'The minimum wage figure comes from press reports. Check the amount with DYPA.' },
      src: [
        { kind: 'official', t: { el: 'ΜΙΤΟΣ – Ειδική παροχή προστασίας μητρότητας', en: 'MITOS – Special maternity protection benefit' }, u: 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%95%CE%B9%CE%B4%CE%B9%CE%BA%CE%AE_%CE%A0%CE%B1%CF%81%CE%BF%CF%87%CE%AE_%CE%A0%CF%81%CE%BF%CF%83%CF%84%CE%B1%CF%83%CE%AF%CE%B1%CF%82_%CE%9C%CE%B7%CF%84%CF%81%CF%8C%CF%84%CE%B7%CF%84%CE%B1%CF%82' },
        { kind: 'press', t: { el: 'Alfavita – ΔΥΠΑ: τι πρέπει να ξέρετε για την ειδική παροχή', en: 'Alfavita – DYPA: what to know about the special benefit' }, u: 'https://www.alfavita.gr/koinonia/498154_dypa-ti-prepei-na-xerete-gia-ti-horigisi-tis-eidikis-parohis-prostasias-mitrotitas' },
      ],
    },
    {
      id: 'housing', cat: 'housing', body: 'ΟΠΕΚΑ',
      name: { el: 'Επίδομα στέγασης', en: 'Housing allowance' },
      sum: { el: 'Μηνιαία ενίσχυση για όσους νοικιάζουν την κύρια κατοικία τους και έχουν χαμηλό εισόδημα.', en: 'Monthly help for low-income people who rent their main home.' },
      amount: { el: 'Το 70% του ενοικίου, έως 70 € για 1 μέλος, 105 € για 2, 140 € για 3, 175 € για 4 και 210 € για 5 ή περισσότερα.', en: '70% of the rent, up to €70 for 1 member, €105 for 2, €140 for 3, €175 for 4 and €210 for 5 or more.' },
      crit: {
        el: ['Ενοικίαση κύριας κατοικίας με δηλωμένο ηλεκτρονικό μισθωτήριο.', 'Διαμονή 5 έτη (Έλληνες, ΕΕ, ομογενείς) ή 12 έτη (λοιποί).', 'Εισόδημα έως 7.000 € για ένα άτομο, +3.500 € για κάθε επιπλέον μέλος, έως 21.000 €.', 'Ακίνητα έως 120.000 € συν 15.000 € ανά επιπλέον μέλος, έως 180.000 €.', 'Καταθέσεις έως το ίδιο όριο με το εισόδημα.', 'Ρεύμα στο όνομα μέλους του νοικοκυριού· όχι ενοικίαση από σύζυγο ή συγγενή α΄ βαθμού.', 'Όλοι οι ενήλικες έχουν υποβάλει φορολογική δήλωση.'],
        en: ['Renting your main home with a declared electronic lease.', 'Residence of 5 years (Greek, EU, co-ethnic) or 12 years (others).', 'Income up to €7,000 for one person, +€3,500 for each extra member, up to €21,000.', 'Property up to €120,000 plus €15,000 per extra member, up to €180,000.', 'Deposits up to the same limit as income.', 'Electricity in a household member’s name; no renting from a spouse or first-degree relative.', 'All adults have filed a tax return.'],
      },
      apply: { el: ['Μπείτε στο epidomastegasis.gr με κωδικούς Taxisnet.', 'Ελέγξτε τα προσυμπληρωμένα στοιχεία ενοικίου και νοικοκυριού.', 'Υποβάλετε την αίτηση. Η έγκριση ισχύει για 6 μήνες και μετά επαναλαμβάνεται.'], en: ['Sign in at epidomastegasis.gr with Taxisnet codes.', 'Check the pre-filled rent and household details.', 'Submit. Approval lasts 6 months, then you reapply.'] },
      docs: { el: 'Κωδικοί Taxisnet, αριθμός μισθωτηρίου, λογαριασμός ρεύματος, IBAN.', en: 'Taxisnet codes, lease number, electricity bill, IBAN.' },
      timing: { el: 'Αιτήσεις όλο το χρόνο· πληρωμή στο τέλος του μήνα.', en: 'Apply all year; paid at the end of the month.' },
      note: { el: 'Η σύνθεση νοικοκυριού για μονογονεϊκές οικογένειες υπολογίζεται εδώ κατά προσέγγιση.', en: 'The household tier for single-parent families is approximated here.' },
      src: [
        { kind: 'official', t: { el: 'Υπουργείο Κοινωνικής Συνοχής – Επίδομα στέγασης', en: 'Ministry of Social Cohesion – Housing allowance' }, u: 'https://stegasi.gov.gr/programs/epidoma-stegasis/' },
        { kind: 'official', t: { el: 'ΟΠΕΚΑ – Επίδομα στέγασης', en: 'OPEKA – Housing allowance' }, u: 'https://opeka.gov.gr/stegasi/epidoma-stegasis/' },
      ],
    },
    {
      id: 'rent', cat: 'housing', body: 'ΑΑΔΕ',
      name: { el: 'Επιστροφή ενοικίου', en: 'Rent refund' },
      sum: { el: 'Ετήσια επιστροφή ενός ενοικίου στους ενοικιαστές κύριας κατοικίας, χωρίς αίτηση.', en: 'An annual refund of one month’s rent to tenants of a main home, without an application.' },
      amount: { el: 'Ένα μηνιαίο ενοίκιο (1/12 του ετήσιου), έως 800 € και +50 € ανά εξαρτώμενο παιδί.', en: 'One month’s rent (1/12 of the year’s rent), up to €800, plus €50 per dependent child.' },
      crit: {
        el: ['Εισόδημα έως 25.000 € (άγαμος), 35.000 € + 5.000 € ανά παιδί (έγγαμοι), 39.000 € + 5.000 € ανά επιπλέον παιδί (μονογονεϊκή).', 'Ακίνητη περιουσία έως 120.000 €, αυξάνεται κατά 20.000 € για τον/την σύζυγο και κάθε επιπλέον εξαρτώμενο παιδί.', 'Δηλωμένο μισθωτήριο και δήλωση ενοικίου στη φορολογική δήλωση.'],
        en: ['Income up to €25,000 (single), €35,000 + €5,000 per child (married), €39,000 + €5,000 per extra child (single parent).', 'Property up to €120,000, rising by €20,000 for the spouse and each extra dependent child.', 'A declared lease and the rent shown in your tax return.'],
      },
      apply: { el: ['Δεν υπάρχει αίτηση. Ο ιδιοκτήτης δηλώνει το μισθωτήριο και εσείς δηλώνετε το ενοίκιο στο Ε1.', 'Η ΑΑΔΕ ελέγχει τα κριτήρια και πιστώνει το ποσό αυτόματα.'], en: ['There is no application. The landlord declares the lease and you declare the rent in your E1.', 'AADE checks the criteria and pays automatically.'] },
      docs: { el: 'Δεν απαιτούνται· ελέγξτε ότι το μισθωτήριο είναι δηλωμένο.', en: 'None required. Check that the lease is declared.' },
      timing: { el: 'Πληρωμή τον Νοέμβριο για ενοίκια του προηγούμενου έτους. Όσοι το δικαιούνται αλλά δεν πληρώθηκαν (λάθος IBAN ή ελλιπές Ε1) έχουν διορία για διορθώσεις έως 31/12/2026, με νέα πληρωμή που αναμένεται στις 31/1/2027.', en: 'Paid in November for the previous year’s rent. If you qualify but were not paid (wrong IBAN or incomplete E1), you can fix it until 31 Dec 2026; the extra payment is expected on 31 Jan 2027.' },
      note: { el: 'Τα όρια περιουσίας στις οδηγίες της ΑΑΔΕ έχουν διατύπωση που επιδέχεται δύο αναγνώσεις· ο έλεγχος εδώ δείχνει «έλεγχος» όταν είστε ανάμεσά τους.', en: 'The AADE property-limit wording can be read two ways. The check here says “to check” when you fall between them.' },
      src: [{ kind: 'official', t: { el: 'ΑΑΔΕ – Συχνές ερωτήσεις επιστροφής ενοικίου (Νοέμβριος 2026)', en: 'AADE – Rent refund FAQ (November 2026)' }, u: 'https://www.aade.gr/sites/default/files/2026-11/FAQs_epistrofi_enoikiou_v2.pdf' }, { kind: 'press', t: { el: 'News247 – Διορθώσεις έως 31 Δεκεμβρίου', en: 'News247 – Corrections until 31 December' }, u: 'https://www.news247.gr/oikonomia/epistrofi-enoikiou-nea-efkairia-gia-30-000-dikaiouxous-oi-diorthoseis-kai-i-pliromi/' }],
    },
    {
      id: 'heating', cat: 'housing', body: 'ΑΑΔΕ',
      name: { el: 'Επίδομα θέρμανσης 2026–27', en: 'Heating allowance 2026–27' },
      sum: { el: 'Ενίσχυση για την αγορά καυσίμου θέρμανσης, με προκαταβολή και εξόφληση το επόμενο έτος.', en: 'Help with heating fuel, paid as an advance and a balance the next year.' },
      amount: { el: 'Ποσό καυσίμου × κλιματικός συντελεστής οικισμού, +30% φέτος και +20% ανά παιδί. Ελάχιστο 100 €. Ανώτατο 1.040 € στη γενική κατηγορία.', en: 'Fuel reference amount × the settlement’s climate factor, +30% this year and +20% per child. Minimum €100. Maximum €1,040 in the general category.' },
      crit: {
        el: ['Εισόδημα έως 16.000 € (άγαμος), 24.000 € (έγγαμος), 29.000 € (μονογονεϊκή), +5.000 € ανά παιδί.', 'Ακίνητα έως 200.000 € (άγαμος) ή 260.000 € (έγγαμος και μονογονεϊκή), +40.000 € ανά παιδί.', 'Έως δύο επιβατικά αυτοκίνητα και όχι φόρος πολυτελούς διαβίωσης.', 'Αγορές καυσίμου από 1/10/2026 έως 31/3/2027 (πετρέλαιο από 15/10/2026).'],
        en: ['Income up to €16,000 (single), €24,000 (married), €29,000 (single parent), +€5,000 per child.', 'Property up to €200,000 (single) or €260,000 (married and single parents), +€40,000 per child.', 'No more than two passenger cars and no luxury living tax.', 'Fuel bought between 1 Oct 2026 and 31 Mar 2027 (heating oil from 15 Oct 2026).'],
      },
      apply: { el: ['Η αίτηση γίνεται στην εφαρμογή της ΑΑΔΕ (ΥΠΟΒΟΛΗ ΑΙΤΗΣΗΣ) με κωδικούς Taxisnet.', 'Μετά την αγορά καυσίμου, τα τιμολόγια καταχωρίζονται στην πλατφόρμα έως τις προθεσμίες.'], en: ['Apply in the AADE application with Taxisnet codes.', 'After buying fuel, invoices are entered on the platform by the deadlines.'] },
      docs: { el: 'Κωδικοί Taxisnet, IBAN, τιμολόγια αγοράς καυσίμου.', en: 'Taxisnet codes, IBAN, fuel purchase invoices.' },
      timing: { el: 'Οι αιτήσεις έκλεισαν στις 4/12/2026. Η προκαταβολή πιστώθηκε έως 23/12/2026. Εξόφληση έως 28/5/2027 (παραστατικά έως 29/4/2027), και έως 30/7/2027 για φυσικό αέριο, τηλεθέρμανση και ρεύμα.', en: 'Applications closed on 4 Dec 2026. The advance was paid by 23 Dec 2026. Balance by 28 May 2027 (invoices by 29 Apr 2027), and by 30 Jul 2027 for natural gas, district heating and electricity.' },
      note: { el: 'Η ημερομηνία κλεισίματος των αιτήσεων προέρχεται από την απόφαση Α.1230/2026 και την ανακοίνωση της ΑΑΔΕ· δεν επανελέγχθηκε για παράταση.', en: 'The closing date comes from decision Α.1230/2026 and the AADE notice. It was not re-checked for an extension.' },
      src: [
        { kind: 'official', t: { el: 'Taxheaven – Απόφαση Α.1230/2026', en: 'Taxheaven – Decision Α.1230/2026' }, u: 'https://www.taxheaven.gr/circulars/55750/a-1230-2026' },
        { kind: 'official', t: { el: 'ΑΑΔΕ – Συχνές ερωτήσεις (27/11/2026)', en: 'AADE – FAQ (27 Nov 2026)' }, u: 'https://www.taxheaven.gr/circulars/55908/syxnes-erwthseis-apanthseis-enhmerwmeno' },
        { kind: 'press', t: { el: 'Skai – Προκαταβολή έως 23 Δεκεμβρίου', en: 'Skai – Advance by 23 December' }, u: 'https://www.skai.gr/news/greece/epidoma-thermansis-mexri-23-dekemvriou-i-ayksimeni-prokatavoli-ola-ta-kritiria' },
      ],
    },
    {
      id: 'eee', cat: 'income', body: 'ΟΠΕΚΑ',
      name: { el: 'Ελάχιστο Εγγυημένο Εισόδημα (ΕΕΕ)', en: 'Guaranteed Minimum Income (EEE)' },
      sum: { el: 'Μηνιαία συμπλήρωση του εισοδήματος των νοικοκυριών που βρίσκονται κάτω από το όριο φτώχειας.', en: 'A monthly top-up for households whose income is below the poverty line.' },
      amount: { el: 'Εγγυημένο ποσό 216 € για τον πρώτο ενήλικα, +108 € για κάθε επιπλέον ενήλικα, +54 € για κάθε ανήλικο, μείον το 1/6 του εισοδήματος 6 μηνών.', en: 'A guaranteed amount of €216 for the first adult, +€108 for each extra adult, +€54 per minor, minus one sixth of six-month income.' },
      crit: {
        el: ['Εισόδημα 6 μηνών έως 6 φορές το εγγυημένο ποσό (έως 5.832 €).', 'Ακίνητα έως 90.000 € συν 15.000 € ανά επιπλέον μέλος, έως 150.000 €.', 'Καταθέσεις έως 4.800 € (1 ενήλικας), +2.400 € ανά ενήλικα, +1.200 € ανά ανήλικο.', 'Οχήματα συνολικής αντικειμενικής αξίας έως 6.000 €.', 'Νόμιμη μόνιμη διαμονή στην Ελλάδα και, για παιδιά, φοίτηση στο σχολείο.'],
        en: ['Six-month income up to six times the guaranteed amount (up to €5,832).', 'Property up to €90,000 plus €15,000 per extra member, up to €150,000.', 'Deposits up to €4,800 (1 adult), +€2,400 per adult, +€1,200 per minor.', 'Vehicles with a combined objective value up to €6,000.', 'Legal permanent residence in Greece and, for children, school attendance.'],
      },
      apply: { el: ['Υποβάλετε αίτηση ηλεκτρονικά στο gov.gr με κωδικούς Taxisnet, ή με τη βοήθεια του Κέντρου Κοινότητας του δήμου σας.', 'Για βοήθεια καλέστε το 1555.'], en: ['Apply online at gov.gr with Taxisnet codes, or with help at your municipality’s Community Centre.', 'For help call 1555.'] },
      docs: { el: 'Κωδικοί Taxisnet, IBAN, ΑΜΚΑ μελών, στοιχεία κατοικίας.', en: 'Taxisnet codes, IBAN, members’ AMKA, housing details.' },
      timing: { el: 'Αιτήσεις όλο το χρόνο· πληρωμή μηνιαία.', en: 'Apply all year; paid monthly.' },
      note: { el: 'Στη μονογονεϊκή οικογένεια το μεγαλύτερο παιδί υπολογίζεται εδώ ως ενήλικας, σύμφωνα με τον πίνακα του ΟΠΕΚΑ.', en: 'For single-parent families the oldest minor is counted here as an adult, following the OPEKA table.' },
      src: [
        { kind: 'official', t: { el: 'ΟΠΕΚΑ – Ελάχιστο Εγγυημένο Εισόδημα', en: 'OPEKA – Guaranteed Minimum Income' }, u: 'https://opeka.gov.gr/elachisto-engyimeno-eisodima/' },
        { kind: 'official', t: { el: 'Υπουργείο Κοινωνικής Συνοχής – ΕΕΕ', en: 'Ministry of Social Cohesion – EEE' }, u: 'https://oikogeneia.gov.gr/programs/elachisto-engyimeno-eisodima/' },
        { kind: 'press', t: { el: 'Taxrevenue – Κριτήρια ΕΕΕ', en: 'Taxrevenue – EEE criteria' }, u: 'https://taxrevenue.gr/elachisto-eggyimeno-eisodima-kea-kritiria/' },
      ],
    },
    {
      id: 'unemployment', cat: 'income', body: 'ΔΥΠΑ',
      name: { el: 'Επίδομα ανεργίας', en: 'Unemployment benefit' },
      sum: { el: 'Τακτική επιδότηση για μισθωτούς που έχασαν την εργασία τους χωρίς δική τους υπαιτιότητα.', en: 'Regular benefit for employees who lost their job through no fault of their own.' },
      amount: { el: 'Περίπου 565 € τον μήνα από 1/4/2026 σύμφωνα με δημοσιεύματα, συν 10% για προστατευόμενα μέλη. Διάρκεια 5 έως 12 μήνες, ανάλογα με τις ημέρες εργασίας.', en: 'About €565 a month since 1 Apr 2026 according to press reports, plus 10% for protected family members. It lasts 5 to 12 months, depending on days worked.' },
      crit: {
        el: ['Λήξη σύμβασης ή απόλυση, όχι οικειοθελής παραίτηση.', '125 ημέρες εργασίας (100 στις οικοδομές) στους 14 μήνες πριν τη λήξη, χωρίς τους 2 τελευταίους, και 80 ημέρες σε καθένα από τα δύο προηγούμενα έτη.', 'Εναλλακτικά 200 ημέρες (180 στις οικοδομές) στα 2 έτη πριν τη λήξη.', 'Εγγραφή στη ΔΥΠΑ και διαθεσιμότητα για εργασία.'],
        en: ['The job ended by expiry or dismissal, not voluntary resignation.', '125 working days (100 in construction) in the 14 months before the job ended, excluding the last 2, and 80 days in each of the two earlier years.', 'Alternatively 200 days (180 in construction) in the 2 years before the end.', 'Registered with DYPA and available for work.'],
      },
      apply: { el: ['Εγγραφείτε στο μητρώο ανέργων της ΔΥΠΑ.', 'Υποβάλετε αίτηση επιδότησης στην πλατφόρμα της ΔΥΠΑ με κωδικούς Taxisnet και IBAN.'], en: ['Register as unemployed with DYPA.', 'Submit the benefit claim on the DYPA platform with Taxisnet codes and an IBAN.'] },
      docs: { el: 'Κωδικοί Taxisnet, IBAN, ΑΜΚΑ, αποδεικτικό λήξης εργασίας.', en: 'Taxisnet codes, IBAN, AMKA, proof the job ended.' },
      timing: { el: 'Αίτηση έως 60 ημέρες από τη λήξη της σύμβασης.', en: 'Apply within 60 days of the contract ending.' },
      note: { el: 'Δημοσιεύματα του 2026 περιγράφουν νέο σύστημα με ανώτατο ποσό έως 1.295 € και διάρκεια έως 24 μήνες. Τον Απρίλιο 2026 έγραψαν ότι παραμένει πιλοτικό και δεν έχει αποφασιστεί γενική εφαρμογή. Δείτε την ισχύουσα κατάσταση στη ΔΥΠΑ.', en: '2026 press reports describe a new scheme with a cap of €1,295 and up to 24 months. In April 2026 they said it was still a pilot with no decision on general rollout. Check the current position with DYPA.' },
      src: [
        { kind: 'official', t: { el: 'ΜΙΤΟΣ – Τακτική επιδότηση ανεργίας', en: 'MITOS – Regular unemployment benefit' }, u: 'https://mitos.gov.gr/index.php/ΔΔ:Τακτική_Επιδότηση_Ανεργίας' },
        { kind: 'official', t: { el: 'ΔΥΠΑ – Ανεργία και παροχές ασφάλισης', en: 'DYPA – Unemployment and insurance benefits' }, u: 'https://www2.dypa.gov.gr/anergia-kai-paroxes-asfalishs-misthwtwn' },
        { kind: 'press', t: { el: 'Powergame – Τα ποσά των επιδομάτων της ΔΥΠΑ από 1/4/2026', en: 'Powergame – DYPA benefit amounts from 1 Apr 2026' }, u: 'https://www.powergame.gr/ikonomia/1326525/oles-oi-afxiseis-se-19-epidomata-tis-dypa-ti-ischyei-gia-anergias-epochika-mitrotitas/' },
        { kind: 'press', t: { el: 'Alfavita – Πόσα ένσημα χρειάζονται', en: 'Alfavita – How many insurance days are needed' }, u: 'https://www.alfavita.gr/koinonia/493589_epidoma-anergias-dypa-posa-ensima-hreiazontai' },
        { kind: 'press', t: { el: 'Τα Νέα – Νέο επίδομα ανεργίας από 1/4/2026', en: 'Ta Nea – New unemployment benefit from 1 Apr 2026' }, u: 'https://www.tanea.gr/2026/03/13/economy/neo-epidoma-anergias-eos-1-295-eyro-apo-tin-1i-apriliou-2026-poioi-to-dikaiountai-kai-pos-ypologizetai/' },
        { kind: 'press', t: { el: 'Dedomeno – Πλήρης εφαρμογή (8/4/2026)', en: 'Dedomeno – Full rollout (8 Apr 2026)' }, u: 'https://www.dedomeno.gr/oikonomia/613633/epidoma-anergias-eos-1-295-eyro-neoteres-leptomereies-gia-tin-pliri-efarmogi/' },
      ],
    },
    {
      id: 'kot', cat: 'housing', body: 'ΗΔΙΚΑ',
      name: { el: 'Κοινωνικό Οικιακό Τιμολόγιο (ΚΟΤ)', en: 'Social Home Tariff (KOT)' },
      sum: { el: 'Έκπτωση στον λογαριασμό ρεύματος της κύριας κατοικίας για νοικοκυριά με χαμηλό εισόδημα.', en: 'A discount on the electricity bill of the main home for low-income households.' },
      amount: { el: 'Έκπτωση έως 70% στον λογαριασμό ρεύματος, ανάλογα με την κατηγορία, σύμφωνα με δημοσίευμα του 2026.', en: 'Up to 70% off the electricity bill, depending on the category, according to a 2026 press report.' },
      crit: {
        el: ['Παροχή ρεύματος στο όνομα του δικαιούχου ή του/της συζύγου, στην κύρια κατοικία.', 'Ετήσιο εισόδημα από 9.000 € (ένα άτομο) έως περίπου 31.500 € (πολυμελή νοικοκυριά)· υψηλότερα όρια για αναπηρία ≥ 67%.', 'Ακίνητα έως 120.000 € συν 15.000 € ανά επιπλέον μέλος, έως 180.000 €.', 'Δικαιούχοι ΕΕΕ εντάσσονται στην πιο ευνοϊκή κατηγορία.'],
        en: ['Electricity supply in the name of the beneficiary or spouse, at the main home.', 'Annual income from €9,000 (one person) to about €31,500 (large households); higher limits for a disability of 67% or more.', 'Property up to €120,000 plus €15,000 per extra member, up to €180,000.', 'EEE recipients join the most favourable category.'],
      },
      apply: { el: ['Αίτηση στο idika.gr/kot με κωδικούς Taxisnet.', 'Κάντε νέα αίτηση κάθε χρόνο μετά τη φορολογική δήλωση. Όποιος δεν την κάνει, χάνει αυτόματα την έκπτωση.'], en: ['Apply at idika.gr/kot with Taxisnet codes.', 'Apply again every year after your tax return. Anyone who does not loses the discount automatically.'] },
      docs: { el: 'Κωδικοί Taxisnet, αριθμός παροχής ρεύματος, ΑΜΚΑ.', en: 'Taxisnet codes, electricity supply number, AMKA.' },
      timing: { el: 'Αιτήσεις όλο το χρόνο.', en: 'Apply all year.' },
      note: { el: 'Τα εισοδηματικά όρια προέρχονται από ανακοίνωση του 2018 και δημοσίευμα του 2025· έχουν αναπροσαρμοστεί. Ελέγξτε στο idika.gr/kot.', en: 'The income limits come from a 2018 announcement and a 2025 report and have since been revised. Check idika.gr/kot.' },
      src: [
        { kind: 'official', t: { el: 'ΗΔΙΚΑ – Κοινωνικό Οικιακό Τιμολόγιο', en: 'IDIKA – Social Home Tariff' }, u: 'https://www.idika.gr/kot/' },
        { kind: 'official', t: { el: 'Υπουργείο Κοινωνικής Συνοχής – ΚΟΤ', en: 'Ministry of Social Cohesion – KOT' }, u: 'https://oikogeneia.gov.gr/programs/koinoniko-oikiako-timologio/' },
        { kind: 'press', t: { el: 'Newmoney – Έκπτωση και νέα αίτηση ΚΟΤ 2026', en: 'Newmoney – KOT discount and new application 2026' }, u: 'https://www.newmoney.gr/roh/palmos-oikonomias/energeia/revma-pii-dikeounte-ekptosi-70-pii-kindinevoun-na-ti-chasoun/' },
        { kind: 'official', t: { el: 'government.gov.gr – Εισοδηματικά όρια ΚΟΤ', en: 'government.gov.gr – KOT income limits' }, u: 'https://www.government.gov.gr/afxisi-isodimatikon-orion-ipagogis-sto-kinoniko-ikiako-timologio/' },
      ],
    },
    {
      id: 'elderly', cat: 'care', body: 'ΟΠΕΚΑ',
      name: { el: 'Επίδομα ανασφάλιστων υπερηλίκων', en: 'Uninsured elderly allowance' },
      sum: { el: 'Μηνιαίο επίδομα για άτομα από 67 ετών που δεν έχουν σύνταξη.', en: 'A monthly allowance for people aged 67 and over who have no pension.' },
      amount: { el: '418,95 € τον μήνα το 2026 για 35 έτη διαμονής· μειώνεται κατά 1/35 για κάθε έτος που λείπει. Αναπροσαρμόζεται από 1/1/2027 με την αύξηση των συντάξεων.', en: '€418.95 a month in 2026 for 35 years of residence; reduced by 1/35 for each missing year. Adjusted from 1 Jan 2027 with the pension increase.' },
      crit: {
        el: ['Ηλικία 67 ετών ή πάνω.', 'Διαμονή στην Ελλάδα 15 έτη.', 'Ατομικό εισόδημα έως 4.320 €, οικογενειακό έως 8.640 €.', 'Χωρίς σύνταξη ή άλλη παροχή ίση ή μεγαλύτερη από το επίδομα.'],
        en: ['Aged 67 or over.', '15 years of residence in Greece.', 'Individual income up to €4,320, family income up to €8,640.', 'No pension or other benefit equal to or above the allowance.'],
      },
      apply: { el: ['Αίτηση στο Κέντρο Κοινότητας του δήμου σας.', 'Φέρτε ταυτότητα, ΑΦΜ, ΑΜΚΑ και αποδεικτικά διαμονής.'], en: ['Apply at your municipality’s Community Centre.', 'Bring ID, tax number, AMKA and proof of residence.'] },
      docs: { el: 'Ταυτότητα, ΑΦΜ, ΑΜΚΑ, IBAN, αποδεικτικά διαμονής και εισοδήματος.', en: 'ID, tax number, AMKA, IBAN, proof of residence and income.' },
      timing: { el: 'Αιτήσεις όλο το χρόνο.', en: 'Apply all year.' },
      src: [
        { kind: 'press', t: { el: 'Powergame – ΟΠΕΚΑ: το επίδομα στα 418 ευρώ', en: 'Powergame – OPEKA: allowance rises to €418' }, u: 'https://www.powergame.gr/ikonomia/1255823/opeka-poio-epidoma-afxanetai-sta-418-evro/' },
        { kind: 'official', t: { el: 'ΟΠΕΚΑ', en: 'OPEKA' }, u: 'https://opeka.gov.gr/' },
      ],
    },
    {
      id: 'disability', cat: 'care', body: 'ΟΠΕΚΑ',
      name: { el: 'Επιδόματα αναπηρίας ΟΠΕΚΑ', en: 'OPEKA disability benefits' },
      sum: { el: 'Παροχές για άτομα με αναπηρία, όπως επίδομα κίνησης και επιδόματα βαριάς αναπηρίας.', en: 'Benefits for people with disabilities, such as the mobility allowance and severe-disability allowances.' },
      amount: { el: 'Κάθε παροχή έχει δικό της ποσό. Από 1/1/2027 αναπροσαρμόζονται με το ίδιο ποσοστό όπως οι συντάξεις (ν. 5355/2026).', en: 'Each benefit has its own amount. From 1 Jan 2027 they are adjusted by the same rate as pensions (Law 5355/2026).' },
      crit: {
        el: ['Πιστοποίηση αναπηρίας από το ΚΕΠΑ (e-ΕΦΚΑ).', 'Κάθε παροχή έχει δικές της ιατρικές και διοικητικές προϋποθέσεις· το ποσοστό από μόνο του δεν αρκεί.', 'Ορισμένες παροχές έχουν εισοδηματικά ή ηλικιακά κριτήρια.'],
        en: ['A disability certificate from KEPA (e-EFKA).', 'Each benefit has its own medical and administrative conditions; the percentage alone is not enough.', 'Some benefits have income or age criteria.'],
      },
      apply: { el: ['Αρχική πιστοποίηση μέσω της Εθνικής Πύλης Αναπηρίας (epan.gov.gr).', 'Αίτηση στο Κέντρο Κοινότητας ή στην Περιφερειακή Διεύθυνση του ΟΠΕΚΑ.', 'Για βοήθεια καλέστε το 1555.'], en: ['Get the first certification through the National Disability Portal (epan.gov.gr).', 'Apply at a Community Centre or OPEKA regional office.', 'For help call 1555.'] },
      docs: { el: 'Γνωμάτευση ΚΕΠΑ, ταυτότητα, ΑΜΚΑ, IBAN.', en: 'KEPA certificate, ID, AMKA, IBAN.' },
      timing: { el: 'Αιτήσεις όλο το χρόνο· υποβολή εντός 4 μηνών από τη γνωμάτευση διατηρεί τα αναδρομικά.', en: 'Apply all year; filing within 4 months of the certificate keeps back pay.' },
      src: [
        { kind: 'official', t: { el: 'ΟΠΕΚΑ', en: 'OPEKA' }, u: 'https://opeka.gov.gr/' },
        { kind: 'press', t: { el: 'Οδηγός του Πολίτη – Αύξηση αναπηρικών επιδομάτων από 1/1/2027', en: 'Odigos tou Politi – Disability benefit increase from 1 Jan 2027' }, u: 'https://www.odigostoupoliti.eu/afksanontai-kata-pososto-29-ta-anapirika-epidomata-apo-tin-1-ianouariou-2027/amp/' },
      ],
    },
    {
      id: 'student', cat: 'study', body: 'ΥΠΑΙΘΑ',
      name: { el: 'Φοιτητικό στεγαστικό επίδομα', en: 'Student housing allowance' },
      sum: { el: 'Ετήσια ενίσχυση για φοιτητές που νοικιάζουν σπίτι μακριά από την οικογενειακή κατοικία.', en: 'A yearly payment for students who rent a home away from the family home.' },
      amount: { el: '1.500 € τον χρόνο· 2.000 € εκτός Αττικής και Θεσσαλονίκης ή με συγκατοίκηση· 2.500 € και με τα δύο.', en: '€1,500 a year; €2,000 outside Attica and Thessaloniki or when sharing; €2,500 for both.' },
      crit: {
        el: ['Οικογενειακό εισόδημα έως 30.000 €, +3.000 € για κάθε εξαρτώμενο παιδί πέρα από το πρώτο.', 'Μίσθωση τουλάχιστον 6 μηνών σε πόλη διαφορετική από την οικογενειακή κατοικία.', 'Επιτυχία στο ήμισυ των μαθημάτων και ταυτότητα φοιτητή σε ισχύ.', 'Έλληνες και πολίτες ΕΕ.'],
        en: ['Family income up to €30,000, +€3,000 for each dependent child beyond the first.', 'A lease of at least 6 months in a city other than the family home.', 'At least half the courses passed and a valid student ID.', 'Greek and EU citizens.'],
      },
      apply: { el: ['Αίτηση στην πλατφόρμα του ΥΠΑΙΘΑ για το στεγαστικό επίδομα με κωδικούς Taxisnet.', 'Ανεβάστε το μισθωτήριο και τα αποδεικτικά φοίτησης.'], en: ['Apply on the ministry’s housing-allowance platform with Taxisnet codes.', 'Upload the lease and proof of enrolment.'] },
      docs: { el: 'Κωδικοί Taxisnet, ηλεκτρονικό μισθωτήριο, βεβαίωση φοίτησης, IBAN.', en: 'Taxisnet codes, electronic lease, enrolment certificate, IBAN.' },
      timing: { el: 'Αιτήσεις κάθε χρόνο τον Ιούνιο (το 2026 έκλεισαν 31/7). Επόμενη ευκαιρία: Ιούνιος 2027.', en: 'Applications run each June (the 2026 round closed on 31 July). Next window: June 2027.' },
      src: [
        { kind: 'official', t: { el: 'ΜΙΤΟΣ – Στεγαστικό επίδομα σε φοιτητές', en: 'MITOS – Student housing allowance' }, u: 'https://mitos.gov.gr/index.php/ΔΔ:Στεγαστικό_επίδομα_σε_φοιτητές' },
        { kind: 'press', t: { el: 'Powergame – Φοιτητικό στεγαστικό επίδομα', en: 'Powergame – Student housing allowance' }, u: 'https://www.powergame.gr/ikonomia/1396898/foititiko-stegastiko-epidoma-telos-oi-aitiseis-poies-oi-proypotheseis/' },
      ],
    },
  ],
};


// Official pages where the person can apply or check (opened in the browser; no passwords pass through this site).
window.DATA.go = {
  a21: [{ t: { el: 'Αίτηση Α21 (ΗΔΙΚΑ)', en: 'A21 application (IDIKA)' }, u: 'https://www.idika.gr/epidomapaidiou/' }, { t: { el: 'ΟΠΕΚΑ – ηλεκτρονικές υπηρεσίες', en: 'OPEKA – e-services' }, u: 'https://opeka.gov.gr/oikogeneia/epidoma-paidiou-a21/ilektronikes-ypiresies/' }],
  birth: [{ t: { el: 'Επίδομα γέννησης στο gov.gr', en: 'Birth allowance on gov.gr' }, u: 'https://www.gov.gr/org/opeka/gennese/epidoma-genneses' }, { t: { el: 'Επίδομα γέννησης (oikogeneia.gov.gr)', en: 'Birth allowance (oikogeneia.gov.gr)' }, u: 'https://oikogeneia.gov.gr/programs/epidoma-gennisis/' }],
  maternity: [{ t: { el: 'Επίδομα μητρότητας στο gov.gr', en: 'Maternity allowance on gov.gr' }, u: 'https://www.gov.gr/org/efka/gennese/epidoma-metrotetas' }, { t: { el: 'e-ΕΦΚΑ – ηλεκτρονικές υπηρεσίες', en: 'e-EFKA – e-services' }, u: 'https://www.efka.gov.gr/el/elektronikes-yperesies' }],
  protection: [{ t: { el: 'Ειδική άδεια μητρότητας στο gov.gr', en: 'Special maternity leave on gov.gr' }, u: 'https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/eidike-adeia-prostasias-metrotetas' }, { t: { el: 'ΔΥΠΑ', en: 'DYPA' }, u: 'https://www.dypa.gov.gr/' }],
  housing: [{ t: { el: 'Επίδομα στέγασης στο gov.gr', en: 'Housing allowance on gov.gr' }, u: 'https://www.gov.gr/org/opeka/epidomata/epidoma-stegases' }],
  rent: [{ t: { el: 'myAADE (έλεγχος πληρωμής)', en: 'myAADE (check your payment)' }, u: 'https://www.aade.gr/' }],
  heating: [{ t: { el: 'ΑΑΔΕ – myΘέρμανση', en: 'AADE – myHeating' }, u: 'https://www.aade.gr/epidoma-thermansis-mythermansi' }],
  eee: [{ t: { el: 'Ελάχιστο Εγγυημένο Εισόδημα στο gov.gr', en: 'Guaranteed Minimum Income on gov.gr' }, u: 'https://www.gov.gr/org/opeka/epidomata/elakhisto-egguemeno-eisodema' }, { t: { el: 'ΟΠΕΚΑ – Ελάχιστο Εγγυημένο Εισόδημα', en: 'OPEKA – Guaranteed Minimum Income' }, u: 'https://opeka.gov.gr/elachisto-engyimeno-eisodima/' }],
  unemployment: [{ t: { el: 'ΔΥΠΑ – επίδομα ανεργίας', en: 'DYPA – unemployment benefit' }, u: 'https://www.dypa.gov.gr/anergia-kai-paroxes-asfalishs-misthwtwn' }],
  kot: [{ t: { el: 'ΗΔΙΚΑ – ΚΟΤ', en: 'IDIKA – Social Home Tariff' }, u: 'https://www.idika.gr/kot/' }],
  elderly: [{ t: { el: 'ΟΠΕΚΑ', en: 'OPEKA' }, u: 'https://opeka.gov.gr/' }],
  disability: [{ t: { el: 'Εθνική Πύλη Αναπηρίας', en: 'National Disability Portal' }, u: 'https://epan.gov.gr/' }, { t: { el: 'ΟΠΕΚΑ', en: 'OPEKA' }, u: 'https://opeka.gov.gr/' }],
  student: [{ t: { el: 'Πλατφόρμα φοιτητικού στεγαστικού', en: 'Student housing platform' }, u: 'https://stegastiko.minedu.gov.gr/' }, { t: { el: 'Φοιτητικό στεγαστικό (mitos.gov.gr)', en: 'Student housing (mitos.gov.gr)' }, u: 'https://mitos.gov.gr/index.php/ΔΔ:Στεγαστικό_επίδομα_σε_φοιτητές' }]
};

// Address of the Android installer. Set after the first build, e.g.
// https://github.com/YOUR-NAME/YOUR-REPO/releases/latest/download/epidomata.apk
// v = the app's versionCode (app/build.gradle.kts); older apps are told to update.
<<<<<<< HEAD
window.DATA.apk = { url: 'https://github.com/anastasiadhs/epidomata/releases/latest/download/epidomata.apk', v: 3 };
=======
window.DATA.apk = { url: 'https://github.com/anastasiadhs/epidomata/releases/latest/download/epidomata.apk', v: 3 };
>>>>>>> main

// Benefits shown in the list only (not part of the questionnaire).
window.DATA.benefits.push(
  { id: 'pension', cat: 'care', body: 'e-ΕΦΚΑ',
    name: { el: 'Ετήσια ενίσχυση συνταξιούχων (Νοέμβριος)', en: 'Yearly support for pensioners (November)' },
    sum: { el: 'Ποσό που δίνεται μία φορά τον χρόνο, τον Νοέμβριο.', en: 'An amount paid once a year, in November.' },
    amount: { el: '400 € στην πληρωμή της 30/11/2026. Το ποσό για το 2027 δεν έχει ανακοινωθεί.', en: '€400 in the payment of 30 Nov 2026. The 2027 amount has not been announced.' },
    crit: { el: ['Συνταξιούχοι άνω των 65 ετών, χωρίς εισοδηματικά ή περιουσιακά κριτήρια.', 'Συνταξιούχοι άνω των 60 ετών που παίρνουν μόνο σύνταξη χηρείας.', 'Άτομα με αναπηρία, ανεξάρτητα από ηλικία.', 'Ανασφάλιστοι υπερήλικες του ΟΠΕΚΑ.'], en: ['Pensioners over 65, with no income or property limits.', 'Pensioners over 60 who receive only a survivor’s pension.', 'People with disabilities, at any age.', 'Uninsured elderly people paid by OPEKA.'] },
    apply: { el: ['Οι πηγές που ελέγξαμε δεν αναφέρουν αίτηση. Ρωτήστε τον e-ΕΦΚΑ ή τον ΟΠΕΚΑ πριν από τον Νοέμβριο.'], en: ['The sources we checked do not mention an application. Ask e-EFKA or OPEKA before November.'] },
    docs: { el: 'Δεν αναφέρονται.', en: 'None mentioned.' },
    timing: { el: 'Η τελευταία πληρωμή ορίστηκε για τις 30/11/2026. Η επόμενη αναμένεται τον Νοέμβριο του 2027.', en: 'The last payment was set for 30 Nov 2026. The next is expected in November 2027.' },
    note: { el: 'Τα κριτήρια είναι της πληρωμής του 2026 και προέρχονται από δημοσιεύματα. Μπορεί να αλλάξουν για το 2027.', en: 'These are the 2026 criteria, taken from press reports. They may change for 2027.' },
    src: [{ kind: 'press', t: { el: 'Lifo – Η ενίσχυση του Νοεμβρίου χωρίς κριτήρια', en: 'Lifo – November support without income limits' }, u: 'https://www.lifo.gr/now/greece/horis-eisodimatika-kai-perioysiaka-kritiria-epidoma-stoys-syntaxioyhoys-ton-noembrio' }, { kind: 'press', t: { el: 'Meteora Voice – 400 € στις 30 Νοεμβρίου 2026', en: 'Meteora Voice – €400 on 30 November 2026' }, u: 'https://www.meteoravoice.com.gr/2026/09/blog-post_261.html' }] },
  { id: 'public', cat: 'income', body: 'Δημόσιο',
    name: { el: 'Ετήσιο επίδομα Χριστουγέννων για το Δημόσιο', en: 'Yearly Christmas allowance for public employees' },
    sum: { el: 'Νέο ετήσιο επίδομα για όσους εργάζονται στο Δημόσιο.', en: 'A new yearly allowance for public-sector workers.' },
    amount: { el: 'Έως 500 € μεικτά για ολόκληρο έτος: 41,67 € για κάθε πλήρη μήνα εργασίας.', en: 'Up to €500 gross for a full year: €41.67 for each full month worked.' },
    crit: { el: ['Εργάζεστε στο Δημόσιο: μόνιμοι, ιδιωτικού δικαίου ή ορισμένου χρόνου, εκπαιδευτικοί, υγειονομικοί, ένστολοι, δήμοι και περιφέρειες.', 'Μετράει η εργασία από 1/12/2026 έως 30/11/2027.', 'Με μερική απασχόληση ή λιγότερους μήνες το ποσό μειώνεται αναλογικά.', 'Δεν αφορά μέλη διοικήσεων που αμείβονται μόνο ανά συνεδρίαση.'], en: ['You work in the public sector: permanent, private-law or fixed-term staff, teachers, health staff, uniformed personnel, local government.', 'Work from 1 Dec 2026 to 30 Nov 2027 counts.', 'Part-time work or fewer months reduce the amount proportionally.', 'It does not cover board members paid only per meeting.'] },
    apply: { el: ['Πληρώνεται μέσω της μισθοδοσίας. Η πηγή δεν αναφέρει αίτηση· ρωτήστε την υπηρεσία σας.'], en: ['Paid through payroll. The source does not mention an application; ask your employer.'] },
    docs: { el: 'Δεν αναφέρονται.', en: 'None mentioned.' },
    timing: { el: 'Πρώτη πληρωμή στις 16/12/2027 και μετά κάθε χρόνο στις 16 Δεκεμβρίου.', en: 'First payment on 16 Dec 2027, then every year on 16 December.' },
    note: { el: 'Προβλέπεται στο άρθρο 28 του ν. 5355/2026, όπως το περιγράφει το δημοσίευμα.', en: 'Set out in Article 28 of Law 5355/2026, as described by the press report.' },
    src: [{ kind: 'press', t: { el: 'Sofokleousin – Πότε καταβάλλεται το επίδομα στο Δημόσιο', en: 'Sofokleousin – When the public-sector allowance is paid' }, u: 'https://www.sofokleousin.gr/oikonomia/pote-katavalletai-to-ektakto-epidoma-sto-dimosio' }] }
);

// What the home page list shows. For each benefit the first entry whose `to` date has not passed is used.
// g: 'open' = can apply or act now, 'soon' = expected later.
window.DATA.status = {
  a21: [{ to: '2027-01-15', g: 'open', el: 'Αιτήσεις έως 15/1/2027', en: 'Apply by 15 Jan 2027' }, { g: 'soon', el: 'Περιμένουμε να ανοίξουν οι αιτήσεις του 2027', en: 'Waiting for the 2027 applications to open' }],
  rent: [{ to: '2026-12-31', g: 'open', el: 'Δεν πληρωθήκατε; Διορθώσεις έως 31/12/2026', en: 'Not paid yet? Fix errors by 31 Dec 2026' }, { to: '2027-01-31', g: 'soon', el: 'Συμπληρωματική πληρωμή: αναμένεται 31/1/2027', en: 'Extra payment expected on 31 Jan 2027' }, { g: 'soon', el: 'Επόμενη πληρωμή: Νοέμβριος 2027', en: 'Next payment: November 2027' }],
  birth: [{ g: 'open', el: 'Αίτηση μέσα σε 3 μήνες από τη γέννηση', en: 'Apply within 3 months of the birth' }],
  maternity: [{ g: 'open', el: 'Αίτηση μέσα σε 8 μήνες από τη γέννηση', en: 'Apply within 8 months of the birth' }],
  protection: [{ g: 'open', el: 'Αίτηση μέσα σε 60 ημέρες από την ειδική άδεια', en: 'Apply within 60 days of the special leave' }],
  unemployment: [{ g: 'open', el: 'Αίτηση μέσα σε 60 ημέρες από την απόλυση', en: 'Apply within 60 days of losing the job' }],
  housing: [{ g: 'open', el: 'Αιτήσεις όλο τον χρόνο', en: 'Apply all year' }],
  eee: [{ g: 'open', el: 'Αιτήσεις όλο τον χρόνο', en: 'Apply all year' }],
  kot: [{ g: 'open', el: 'Αιτήσεις όλο τον χρόνο', en: 'Apply all year' }],
  elderly: [{ g: 'open', el: 'Αιτήσεις όλο τον χρόνο', en: 'Apply all year' }],
  disability: [{ g: 'open', el: 'Αιτήσεις όλο τον χρόνο', en: 'Apply all year' }],
  student: [{ g: 'soon', el: 'Αιτήσεις: αναμένονται τον Ιούνιο 2027', en: 'Applications expected in June 2027' }],
  heating: [{ g: 'soon', el: 'Νέες αιτήσεις: αναμένονται το φθινόπωρο 2027', en: 'New applications expected in autumn 2027' }],
  pension: [{ g: 'soon', el: 'Επόμενη πληρωμή: αναμένεται Νοέμβριο 2027', en: 'Next payment expected in November 2027' }],
  public: [{ g: 'soon', el: 'Πρώτη πληρωμή: 16/12/2027', en: 'First payment: 16 Dec 2027' }]
};
window.DATA.go.pension = [{ t: { el: 'e-ΕΦΚΑ – ηλεκτρονικές υπηρεσίες', en: 'e-EFKA – e-services' }, u: 'https://www.efka.gov.gr/el/elektronikes-yperesies' }];
// Public address, used for calendar links.
window.DATA.site = 'https://anastasiadhs.github.io/epidomata/';
// Words people use for each benefit (Greek stems and English), for the assistant. A longer match wins.
window.DATA.words = {
  a21: ['α21', 'επιδομα παιδι', 'παιδι', 'παιδικο', 'τεκν', 'child'],
  birth: ['γεννησ', 'νεογεννητ', 'μωρο', 'birth', 'baby', 'newborn'],
  maternity: ['μητροτητ', 'εγκυ', 'λοχεια', 'maternity', 'pregnan'],
  protection: ['προστασια μητροτητ', 'ειδικη παροχη', 'εννεα μην', 'maternity protection'],
  housing: ['στεγασ', 'στεγη', 'επιδομα ενοικι', 'ενοικι', 'housing', 'rent.'],
  rent: ['επιστροφη ενοικι', 'ενοικι', 'rent refund', 'rent.'],
  heating: ['θερμανσ', 'πετρελαι', 'καυσιμ', 'heating', 'fuel'],
  eee: ['εγγυημεν', 'ελαχιστο εισοδημα', 'εεε.', 'κεα.', 'eee.', 'minimum income', 'guaranteed'],
  unemployment: ['ανεργ', 'απολυ', 'εχασα δουλεια', 'unemploy', 'lost my job', 'fired'],
  kot: ['κοτ.', 'ρευμα', 'κοινωνικο τιμολογ', 'electric', 'social tariff', 'social home tariff', 'kot.'],
  elderly: ['ανασφαλιστ', 'υπερηλικ', 'elderly', 'uninsured'],
  disability: ['αναπηρ', 'κεπα.', 'αμεα.', 'disab'],
  student: ['φοιτητικο στεγαστικ', 'φοιτητ', 'σπουδ', 'student housing', 'student'],
  pension: ['συνταξ', 'pension'],
  public: ['δημοσιο', 'δημοσιων υπαλληλ', 'δημοσιοι υπαλληλ', 'χριστουγενν', 'public employee', 'christmas']
};

// ---------- Benefits added on 25 Dec 2026 ----------
window.DATA.benefits.push(
  { id: 'ltu', cat: 'income', body: 'ΔΥΠΑ',
    name: { el: 'Επίδομα μακροχρονίως ανέργων', en: 'Long-term unemployment benefit' },
    sum: { el: 'Μηνιαία ενίσχυση για έναν ακόμη χρόνο, για όσους ολοκλήρωσαν το 12μηνο επίδομα ανεργίας και είναι ακόμη άνεργοι.', en: 'Monthly support for one more year, for people who used up 12 months of unemployment benefit and are still out of work.' },
    amount: { el: '200 € τον μήνα για 12 μήνες. Τα παιδιά δεν αυξάνουν το ποσό, ανεβάζουν μόνο το όριο εισοδήματος.', en: '€200 a month for 12 months. Children do not raise the amount, only the income limit.' },
    crit: { el: ['Έχετε ολοκληρώσει το επίδομα ανεργίας των 12 μηνών.', 'Είστε άνεργος/η χωρίς διακοπή για 12 μήνες και παραμένετε στο μητρώο της ΔΥΠΑ.', 'Ηλικία 20 έως 66 ετών.', 'Ετήσιο οικογενειακό εισόδημα έως 10.000 €, συν 586,08 € για κάθε ανήλικο παιδί.', 'Έλληνες και πολίτες της ΕΕ.'],
      en: ['You have used up the 12-month unemployment benefit.', 'You have been unemployed without a break for 12 months and are still registered with DYPA.', 'Aged 20 to 66.', 'Yearly family income up to €10,000, plus €586.08 for each child under 18.', 'Greek and EU citizens.'] },
    apply: { el: ['Κάντε αίτηση στο gov.gr με κωδικούς Taxisnet, μέσα σε 2 μήνες από τη λήξη του 12μηνου επιδόματος. Μετά το δικαίωμα χάνεται.', 'Μπορείτε να κάνετε την αίτηση και σε ΚΕΠ.'], en: ['Apply on gov.gr with your Taxisnet codes within 2 months of the end of the 12-month benefit. After that the right is lost.', 'You can also apply at a KEP office.'] },
    docs: { el: 'Κωδικοί Taxisnet. Τα υπόλοιπα τα δείχνει η αίτηση.', en: 'Taxisnet codes. The application shows anything else needed.' },
    timing: { el: 'Όλο τον χρόνο, μέσα σε 2 μήνες από τη λήξη του 12μηνου επιδόματος ανεργίας.', en: 'All year, within 2 months of the end of the 12-month unemployment benefit.' },
    src: [{ kind: 'official', t: { el: 'gov.gr – Επίδομα μακροχρονίως ανέργων', en: 'gov.gr – Long-term unemployment benefit' }, u: 'https://www.gov.gr/org/dypa/anergia/epidoma-makrokhronion-anergon' },
      { kind: 'official', t: { el: 'ΜΙΤΟΣ – Επίδομα μακροχρονίως ανέργων', en: 'MITOS – Long-term unemployment benefit' }, u: 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%95%CF%80%CE%AF%CE%B4%CE%BF%CE%BC%CE%B1_%CE%9C%CE%B1%CE%BA%CF%81%CE%BF%CF%87%CF%81%CE%BF%CE%BD%CE%AF%CF%89%CF%82_%CE%91%CE%BD%CE%AD%CF%81%CE%B3%CF%89%CE%BD' },
      { kind: 'press', t: { el: 'Alfavita – Ποιους αφορά μετά τους 12 μήνες', en: 'Alfavita – Who it covers after the 12 months' }, u: 'https://www.alfavita.gr/ergasia/431455_dypa-epidoma-anergias-kai-meta-toys-12-mines-poioys-afora' }] },
  { id: 'selfaid', cat: 'income', body: 'ΔΥΠΑ',
    name: { el: 'Βοήθημα ανεργίας ελεύθερων επαγγελματιών', en: 'Unemployment aid for the self-employed' },
    sum: { el: 'Για ελεύθερους επαγγελματίες και αυτοαπασχολούμενους που σταμάτησαν τη δραστηριότητά τους.', en: 'For self-employed people and professionals who have stopped their activity.' },
    amount: { el: 'Έως 565 € τον μήνα, για έως 9 μήνες, σύμφωνα με δημοσίευμα του 2026.', en: 'Up to €565 a month for up to 9 months, according to a 2026 press report.' },
    crit: { el: ['Τουλάχιστον 3 έτη ασφάλισης στον πρώην ΟΑΕΕ, ΕΤΑΠ-ΜΜΕ ή ΕΤΑΑ, με πληρωμένη την ειδική εισφορά ανεργίας για 3 έτη.', 'Έχετε σταματήσει αποδεδειγμένα το επάγγελμα και δεν εργάζεστε αλλού.', 'Στα δύο προηγούμενα φορολογικά έτη μαζί: ατομικό εισόδημα έως 30.000 € και οικογενειακό έως 40.000 €.', 'Δεν παίρνετε σύνταξη και δεν έχετε μεταβιβάσει την επιχείρηση σε σύζυγο ή στενό συγγενή.', 'Ζείτε μόνιμα στην Ελλάδα και είστε εγγεγραμμένος/η στη ΔΥΠΑ.'],
      en: ['At least 3 years insured with the former OAEE, ETAP-MME or ETAA, with the special unemployment contribution paid for 3 years.', 'You have provably stopped the activity and do not work elsewhere.', 'Over the two previous tax years together: personal income up to €30,000 and family income up to €40,000.', 'You receive no pension and have not passed the business to a spouse or close relative.', 'You live permanently in Greece and are registered with DYPA.'] },
    apply: { el: ['Ζητήστε από τον e-ΕΦΚΑ την ειδική βεβαίωση για το βοήθημα.', 'Κάντε αίτηση στη ΔΥΠΑ ή σε ΚΕΠ μέσα σε 3 μήνες από την έκδοση της βεβαίωσης.', 'Όσο το παίρνετε, δηλώνετε ηλεκτρονικά παρουσία στο τέλος κάθε τριμήνου. Αλλιώς χάνονται πληρωμές.'], en: ['Ask e-EFKA for the special certificate for this aid.', 'Apply to DYPA or at a KEP office within 3 months of the certificate being issued.', 'While you receive it, declare your presence online at the end of each quarter. Otherwise payments are lost.'] },
    docs: { el: 'Ειδική βεβαίωση e-ΕΦΚΑ, βεβαίωση διακοπής από την εφορία, εκκαθαριστικά των 2 τελευταίων ετών, κωδικοί Taxisnet.', en: 'Special e-EFKA certificate, tax-office proof that the activity stopped, tax assessments for the last 2 years, Taxisnet codes.' },
    timing: { el: 'Όλο τον χρόνο, μέσα σε 3 μήνες από την έκδοση της βεβαίωσης του e-ΕΦΚΑ.', en: 'All year, within 3 months of the e-EFKA certificate being issued.' },
    note: { el: 'Για όσους ήταν στο πρώην ΕΤΑΑ (γιατροί, δικηγόροι, μηχανικοί) υπάρχουν και άλλοι τρόποι να το δικαιούνται, με όριο εισοδήματος από το επάγγελμα.', en: 'People insured with the former ETAA (doctors, lawyers, engineers) can also qualify in other ways, with a limit on professional income.' },
    src: [{ kind: 'official', t: { el: 'ΜΙΤΟΣ – Βοήθημα ανεργίας αυτοτελώς απασχολούμενων', en: 'MITOS – Unemployment aid for the self-employed' }, u: 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%92%CE%BF%CE%AE%CE%B8%CE%B7%CE%BC%CE%B1_%CE%B1%CE%BD%CE%B5%CF%81%CE%B3%CE%AF%CE%B1%CF%82_%CE%B1%CF%85%CF%84%CE%BF%CF%84%CE%B5%CE%BB%CF%8E%CF%82_%CE%BA%CE%B1%CE%B9_%CE%B1%CE%BD%CE%B5%CE%BE%CE%B1%CF%81%CF%84%CE%AE%CF%84%CF%89%CF%82_%CE%B1%CF%80%CE%B1%CF%83%CF%87%CE%BF%CE%BB%CE%BF%CF%8D%CE%BC%CE%B5%CE%BD%CF%89%CE%BD' },
      { kind: 'press', t: { el: 'Newmoney – Ποιοι παίρνουν τα 565 €', en: 'Newmoney – Who gets the €565' }, u: 'https://www.newmoney.gr/roh/ergasiaka/epidoma-565-evro-gia-9-mines-pii-ine-i-dikeouchi-ke-pos-tha-to-lavoun/' }] },
  { id: 'parental', cat: 'family', body: 'ΔΥΠΑ',
    name: { el: 'Επίδομα γονικής άδειας', en: 'Parental leave allowance' },
    sum: { el: 'Πληρώνει δύο μήνες της γονικής άδειας, σε κάθε εργαζόμενο γονέα με παιδί έως 8 ετών.', en: 'Pays two months of parental leave to each working parent of a child up to 8.' },
    amount: { el: 'Ίσο με τον κατώτατο μισθό: 920 € μεικτά τον μήνα από 1/4/2026, για έως 2 μήνες.', en: 'Equal to the minimum wage: €920 gross a month since 1 Apr 2026, for up to 2 months.' },
    crit: { el: ['Το παιδί δεν έχει κλείσει τα 8.', 'Εργάζεστε ως μισθωτός/ή στον ιδιωτικό τομέα, για 1 έτος στον ίδιο εργοδότη.', 'Ισχύει για φυσικούς, θετούς και ανάδοχους γονείς.'], en: ['The child has not turned 8.', 'You are a private-sector employee with 1 year at the same employer.', 'It covers natural, adoptive and foster parents.'] },
    apply: { el: ['Ζητήστε γονική άδεια από τον εργοδότη σας, που δίνει το έντυπο Ε.14.', 'Κάντε αίτηση στο gov.gr (Επίδομα γονικής άδειας) με κωδικούς Taxisnet.'], en: ['Ask your employer for parental leave; the employer gives you form E.14.', 'Apply on gov.gr (Parental leave allowance) with your Taxisnet codes.'] },
    docs: { el: 'Κωδικοί Taxisnet, έντυπο Ε.14 από τον εργοδότη, IBAN.', en: 'Taxisnet codes, form E.14 from the employer, IBAN.' },
    timing: { el: 'Αιτήσεις όλο τον χρόνο.', en: 'Apply all year.' },
    note: { el: 'Τον Οκτώβριο του 2026 ανακοινώθηκε νομοσχέδιο που αλλάζει όρους της γονικής άδειας. Δείτε τι ισχύει πριν κάνετε αίτηση.', en: 'A bill changing some parental-leave terms was announced in October 2026. Check what applies before you apply.' },
    src: [{ kind: 'official', t: { el: 'gov.gr – Επίδομα γονικής άδειας', en: 'gov.gr – Parental leave allowance' }, u: 'https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/epidoma-gonikes-adeias' },
      { kind: 'official', t: { el: 'ΜΙΤΟΣ – Επίδομα γονικής άδειας', en: 'MITOS – Parental leave allowance' }, u: 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%95%CF%80%CE%AF%CE%B4%CE%BF%CE%BC%CE%B1_%CE%93%CE%BF%CE%BD%CE%B9%CE%BA%CE%AE%CF%82_%CE%86%CE%B4%CE%B5%CE%B9%CE%B1%CF%82' },
      { kind: 'press', t: { el: 'Newmoney – Δικαιούχοι και αίτηση', en: 'Newmoney – Who qualifies and how to apply' }, u: 'https://www.newmoney.gr/roh/ergasiaka/epidoma-gonikis-adias-pii-i-dikeouchi-pou-ke-pos-ipovallete-i-etisi/' },
      { kind: 'press', t: { el: 'Powergame – Τα ποσά από 1/4/2026', en: 'Powergame – Amounts from 1 Apr 2026' }, u: 'https://www.powergame.gr/ikonomia/1326525/oles-oi-afxiseis-se-19-epidomata-tis-dypa-ti-ischyei-gia-anergias-epochika-mitrotitas/' },
      { kind: 'press', t: { el: 'Taxheaven – Αλλαγές στη γονική άδεια', en: 'Taxheaven – Changes to parental leave' }, u: 'https://www.taxheaven.gr/news/74896/allages-fernei-to-neo-nomosxedio-toy-ypeka-sth-lhpsh-ths-gonikhs-adeias' }] },
  { id: 'sickness', cat: 'care', body: 'e-ΕΦΚΑ',
    name: { el: 'Επίδομα ασθενείας', en: 'Sickness benefit' },
    sum: { el: 'Για μισθωτούς που έλειψαν από τη δουλειά λόγω ασθένειας.', en: 'For employees who missed work because of illness.' },
    amount: { el: 'Το υπολογίζει ο e-ΕΦΚΑ για κάθε ασφαλισμένο. Η επίσημη σελίδα δεν δίνει σταθερό ποσό.', en: 'e-EFKA works it out for each insured person. The official page gives no fixed amount.' },
    crit: { el: ['Είστε μισθωτός/ή ασφαλισμένος/η στον e-ΕΦΚΑ και λείψατε λόγω κοινής ασθένειας.', 'Για το πρώην ΙΚΑ: 120 ημέρες ασφάλισης στο προηγούμενο έτος ή στους τελευταίους 15 μήνες, χωρίς τους 3 τελευταίους.', 'Υπάρχει γνωμάτευση γιατρού.'], en: ['You are an employee insured with e-EFKA and were off work with a common illness.', 'For the former IKA: 120 insurance days in the previous year or in the last 15 months, not counting the last 3.', 'There is a doctor’s certificate.'] },
    apply: { el: ['Κάντε αίτηση στο efka.gov.gr ή στο gov.gr με κωδικούς Taxisnet.', 'Για οικοδομικές εργασίες η αίτηση γίνεται στο τοπικό κατάστημα του e-ΕΦΚΑ.'], en: ['Apply at efka.gov.gr or gov.gr with your Taxisnet codes.', 'For construction work, apply at the local e-EFKA branch.'] },
    docs: { el: 'Κωδικοί Taxisnet, ΑΜΚΑ, IBAN, ΑΦΜ εργοδότη, γνωμάτευση γιατρού.', en: 'Taxisnet codes, AMKA, IBAN, the employer’s tax number, doctor’s certificate.' },
    timing: { el: 'Όλο τον χρόνο, μέσα σε 8 μήνες από την αναγγελία της ασθένειας.', en: 'All year, within 8 months of the illness being reported.' },
    src: [{ kind: 'official', t: { el: 'ΜΙΤΟΣ – Επίδομα ασθενείας', en: 'MITOS – Sickness benefit' }, u: 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%95%CF%80%CE%AF%CE%B4%CE%BF%CE%BC%CE%B1_%CE%B1%CF%83%CE%B8%CE%B5%CE%BD%CE%B5%CE%AF%CE%B1%CF%82_(e-%CE%95%CE%A6%CE%9A%CE%91)' },
      { kind: 'official', t: { el: 'gov.gr – Επίδομα ασθενείας', en: 'gov.gr – Sickness benefit' }, u: 'https://www.gov.gr/org/efka/apozemioseis-kai-parokhes/epidoma-astheneias-eephka' }] },
  { id: 'funeral', cat: 'care', body: 'e-ΕΦΚΑ',
    name: { el: 'Έξοδα κηδείας', en: 'Funeral expenses' },
    sum: { el: 'Εφάπαξ ποσό σε όποιον πλήρωσε την κηδεία ασφαλισμένου ή συνταξιούχου του e-ΕΦΚΑ.', en: 'A one-off amount for whoever paid for the funeral of an e-EFKA pensioner or insured person.' },
    amount: { el: 'Εγκύκλιος του e-ΕΦΚΑ δίνει 883,92 € για το 2026. Μπορεί να διαφέρει ανάλογα με το πρώην ταμείο.', en: 'An e-EFKA circular gives €883.92 for 2026. It may differ by former insurance fund.' },
    crit: { el: ['Ο άνθρωπος που έφυγε ήταν συνταξιούχος ή εργαζόμενος ασφαλισμένος του e-ΕΦΚΑ.', 'Το παραστατικό της κηδείας έχει εκδοθεί στο δικό σας ΑΦΜ.', 'Το γραφείο τελετών έχει καταχωρίσει ηλεκτρονικά τη δαπάνη.'], en: ['The person who died was an e-EFKA pensioner or insured worker.', 'The funeral invoice was issued with your tax number.', 'The funeral office has recorded the expense online.'] },
    apply: { el: ['Ζητήστε από το γραφείο τελετών να καταχωρίσει το παραστατικό στον e-ΕΦΚΑ.', 'Κάντε αίτηση στο gov.gr (Πληρωμή εξόδων κηδείας) με κωδικούς Taxisnet.'], en: ['Ask the funeral office to record the invoice with e-EFKA.', 'Apply on gov.gr (Payment of funeral expenses) with your Taxisnet codes.'] },
    docs: { el: 'Κωδικοί Taxisnet, παραστατικό του γραφείου τελετών, IBAN.', en: 'Taxisnet codes, the funeral office’s invoice, IBAN.' },
    timing: { el: 'Αιτήσεις όλο τον χρόνο. Δεν επιβεβαιώσαμε προθεσμία, γι’ αυτό μην το αφήσετε για αργότερα.', en: 'Apply all year. We could not confirm a deadline, so do not leave it for later.' },
    src: [{ kind: 'official', t: { el: 'gov.gr – Πληρωμή εξόδων κηδείας', en: 'gov.gr – Payment of funeral expenses' }, u: 'https://www.gov.gr/org/efka/apoleia/plerome-exodon-kedeias' },
      { kind: 'press', t: { el: 'Taxheaven – Εγκύκλιος e-ΕΦΚΑ 2/2026', en: 'Taxheaven – e-EFKA circular 2/2026' }, u: 'https://www.taxheaven.gr/circulars/51853/egkyklios-e-efka-2-2026' }] },
  { id: 'nursery', cat: 'family', body: 'ΕΕΤΑΑ',
    name: { el: 'Voucher για παιδικούς σταθμούς και ΚΔΑΠ', en: 'Voucher for nurseries and activity centres' },
    sum: { el: 'Πληρώνει όλα ή μέρος από τα τροφεία σε βρεφονηπιακό, παιδικό σταθμό ή ΚΔΑΠ.', en: 'Pays all or part of the fees at a nursery, childcare centre or children’s activity centre (KDAP).' },
    amount: { el: 'Πλήρες ή μειωμένο voucher, που πηγαίνει στον σταθμό. Για το 2026–27 τα ποσά αυξάνονται κατά 10%.', en: 'A full or reduced voucher, paid to the centre. Amounts rise by 10% for 2026–27.' },
    crit: { el: ['Για πλήρες voucher, οικογενειακό εισόδημα του 2025 έως 29.000 € με 1–2 παιδιά, 32.000 € με 3, 35.000 € με 4, 38.000 € με 5 ή περισσότερα.', 'Για μειωμένο voucher, έως 37.000 € με έως 2 παιδιά. Με 3 ή περισσότερα παιδιά δεν εξετάζεται το εισόδημα.', 'Για παιδικούς σταθμούς, το παιδί είναι έως 4 ετών (έως 6,5 σε ορισμένους σταθμούς).', 'Αίτηση κάνει ο γονέας, όποιος έχει την επιμέλεια ή ο ανάδοχος γονέας.'],
      en: ['For a full voucher, 2025 family income up to €29,000 with 1–2 children, €32,000 with 3, €35,000 with 4, €38,000 with 5 or more.', 'For a reduced voucher, up to €37,000 with up to 2 children. With 3 or more children income is not checked.', 'For nurseries, the child is up to 4 (up to 6.5 in some centres).', 'The parent, custodian or foster parent applies.'] },
    apply: { el: ['Κάντε αίτηση στο eetaa.gr με κωδικούς Taxisnet, μία για κάθε παιδί.', 'Αν εγκριθεί, γράφετε το παιδί σε σταθμό του προγράμματος.'], en: ['Apply at eetaa.gr with your Taxisnet codes, one application per child.', 'If approved, you enrol the child in a participating centre.'] },
    docs: { el: 'Κωδικοί Taxisnet. Όσα έγγραφα δεν βρεθούν αυτόματα, τα ανεβάζετε σε PDF.', en: 'Taxisnet codes. Any documents not found automatically are uploaded as PDFs.' },
    timing: { el: 'Για το 2026–27 έγιναν δύο κύκλοι αιτήσεων: 18/7 έως 5/8/2026 και 18 έως 26/11/2026. Ο επόμενος αναμένεται το καλοκαίρι του 2027.', en: 'There were two rounds for 2026–27: 18 Jul to 5 Aug 2026 and 18 to 26 Nov 2026. The next is expected in summer 2027.' },
    note: { el: 'Εγκριθήκατε στον δεύτερο κύκλο; Η εγγραφή στον σταθμό γίνεται από 1/1/2027 έως 31/7/2027. Τα όρια εισοδήματος είναι του δεύτερου κύκλου.', en: 'Approved in the second round? Enrol the child between 1 Jan and 31 Jul 2027. The income limits are those of the second round.' },
    src: [{ kind: 'official', t: { el: 'ΕΕΤΑΑ', en: 'EETAA' }, u: 'https://www.eetaa.gr/' },
      { kind: 'press', t: { el: 'ΣΚΑΪ – Δεύτερος κύκλος για βρεφονηπιακούς σταθμούς', en: 'SKAI – Second round for nurseries' }, u: 'https://www.skai.gr/news/finance/dorean-filoksenia-se-vrefonipiakous-kai-paidikous-stathmous' },
      { kind: 'press', t: { el: 'Ναυτεμπορική – Ο κύκλος του Ιουλίου 2026', en: 'Naftemporiki – The July 2026 round' }, u: 'https://www.naftemporiki.gr/society/2139360/voucher-gia-vrefonipiakoys-kai-paidikoys-stathmoys-xekinisan-oi-aitiseis-oi-imerominies-ypovolis-ana-afm/' },
      { kind: 'press', t: { el: 'Powergame – Αύξηση 10% στα voucher', en: 'Powergame – 10% rise in vouchers' }, u: 'https://www.powergame.gr/ellada/1441819/paidikoi-stathmoi-2026-2027-afxanontai-kata-10-ta-vouchers/' }] },
  { id: 'youthpass', cat: 'study', body: 'gov.gr',
    name: { el: 'Youth Pass', en: 'Youth Pass' },
    sum: { el: 'Ψηφιακή κάρτα για νέους 18 και 19 ετών, για πολιτισμό, τουρισμό και μετακινήσεις.', en: 'A digital card for 18- and 19-year-olds, for culture, tourism and travel.' },
    amount: { el: '150 € σε ψηφιακή κάρτα και άλλα 150 € αυτόματα την επόμενη χρονιά, αν καλύπτετε ακόμη τους όρους.', en: '€150 on a digital card, and another €150 automatically the next year if you still qualify.' },
    crit: { el: ['Έχετε κλείσει τα 18 ή τα 19 έως τις 31 Δεκεμβρίου του προηγούμενου έτους.', 'Είστε φορολογικός κάτοικος Ελλάδας.', 'Δεν υπάρχει όριο εισοδήματος.'], en: ['You turned 18 or 19 by 31 December of the previous year.', 'You are a tax resident of Greece.', 'There is no income limit.'] },
    apply: { el: ['Κάντε αίτηση στο vouchers.gov.gr με κωδικούς Taxisnet ή σε ΚΕΠ.', 'Διαλέξτε τράπεζα για την κάρτα και ενεργοποιήστε την από το μήνυμα που θα λάβετε.'], en: ['Apply at vouchers.gov.gr with your Taxisnet codes, or at a KEP office.', 'Choose a bank for the card and activate it from the message you receive.'] },
    docs: { el: 'Κωδικοί Taxisnet, κινητό, email.', en: 'Taxisnet codes, mobile phone, email.' },
    timing: { el: 'Οι αιτήσεις ανοίγουν κάθε χρόνο από 1 Απριλίου έως 15 Μαΐου. Για το 2027 περιμένουμε την επίσημη ανακοίνωση.', en: 'Applications open every year from 1 April to 15 May. The official announcement for 2027 is still to come.' },
    src: [{ kind: 'press', t: { el: 'Ναυτεμπορική – Δικαιούχοι και προθεσμία', en: 'Naftemporiki – Who qualifies and the deadline' }, u: 'https://www.naftemporiki.gr/finance/economy/2092789/youth-pass-2026-archisan-oi-aitiseis-oi-dikaioychoi-kai-i-prothesmia-gia-tin-psifiaki-karta-ton-150-eyro/' },
      { kind: 'press', t: { el: 'Newmoney – Τα βήματα της αίτησης', en: 'Newmoney – How to apply, step by step' }, u: 'https://www.newmoney.gr/roh/palmos-oikonomias/ellada/youth-pass-2026-vima-vima-i-etisi-gia-to-voucher-ton-150-evro/amp/' }] },
  { id: 'mountain', cat: 'family', body: 'ΟΠΕΚΑ',
    name: { el: 'Ενίσχυση οικογενειών ορεινών και μειονεκτικών περιοχών', en: 'Support for families in mountain and disadvantaged areas' },
    sum: { el: 'Ετήσιο ποσό για οικογένειες με πολύ χαμηλό εισόδημα που ζουν μόνιμα σε τέτοιες περιοχές.', en: 'A yearly amount for families on a very low income who live permanently in such areas.' },
    amount: { el: '600 € τον χρόνο με οικογενειακό εισόδημα έως 3.000 €, ή 300 € με εισόδημα από 3.000,01 έως 4.700 €.', en: '€600 a year with family income up to €3,000, or €300 with income from €3,000.01 to €4,700.' },
    crit: { el: ['Ετήσιο οικογενειακό εισόδημα έως 4.700 €.', 'Όλη η οικογένεια ζει μόνιμα σε ορεινή ή μειονεκτική περιοχή, για τουλάχιστον 2 χρόνια.', 'Ένα τουλάχιστον μέλος είναι πολίτης Ελλάδας, ΕΕ, ΕΟΧ ή Ελβετίας.', 'Ισχύει και για μονογονεϊκές οικογένειες.'], en: ['Yearly family income up to €4,700.', 'The whole family has lived permanently in a mountain or disadvantaged area for at least 2 years.', 'At least one member is a citizen of Greece, the EU, the EEA or Switzerland.', 'Single-parent families are covered too.'] },
    apply: { el: ['Κάντε αίτηση στο oreina.epidomata.gov.gr με κωδικούς Taxisnet ή σε ΚΕΠ.', 'Αν σας ζητηθούν έγγραφα, τα δίνετε μέσω ΚΕΠ μέσα σε 2 μήνες.'], en: ['Apply at oreina.epidomata.gov.gr with your Taxisnet codes, or at a KEP office.', 'If documents are requested, submit them through a KEP office within 2 months.'] },
    docs: { el: 'Κωδικοί Taxisnet. Δεν ζητούνται έγγραφα με την αίτηση.', en: 'Taxisnet codes. No documents are asked for with the application.' },
    timing: { el: 'Οι αιτήσεις γίνονται κάθε χρόνο από 1 Σεπτεμβρίου έως 30 Οκτωβρίου. Του 2026 έκλεισαν στις 30/10/2026.', en: 'Applications run every year from 1 September to 30 October. The 2026 round closed on 30 Oct 2026.' },
    src: [{ kind: 'official', t: { el: 'ΜΙΤΟΣ – Εισοδηματική ενίσχυση ορεινών περιοχών', en: 'MITOS – Income support for mountain areas' }, u: 'https://mitos.gov.gr/index.php/ΔΔ:Εισοδηματική_ενίσχυση_ορεινών_ή/και_μειονεκτικών_περιοχών' },
      { kind: 'press', t: { el: 'Taxheaven – Ανακοίνωση ΟΠΕΚΑ (1/9/2026)', en: 'Taxheaven – OPEKA announcement (1 Sep 2026)' }, u: 'https://www.taxheaven.gr/news/74513/anoixe-h-platforma-eisodhmatikhs-enisxyshs-se-oikogeneies-oreinwn-kai-meionektikwn-perioxwn' }] },
  { id: 'seasonal', cat: 'income', body: 'ΔΥΠΑ',
    name: { el: 'Ειδικό εποχικό βοήθημα', en: 'Special seasonal aid' },
    sum: { el: 'Εφάπαξ ποσό για εργαζομένους σε εποχικά επαγγέλματα, όπως οικοδομή, τουρισμός και επισιτισμός.', en: 'A one-off amount for workers in seasonal jobs such as construction, tourism and catering.' },
    amount: { el: 'Από 719 € έως 1.438 €, ανάλογα με το επάγγελμα. Για το 2026: τουρισμός και καλλιτέχνες 719 €, οικοδόμοι 1.063 €.', en: 'From €719 to €1,438, depending on the job. For 2026: tourism and performing arts €719, construction €1,063.' },
    crit: { el: ['Είστε ασφαλισμένος/η στον e-ΕΦΚΑ σε ένα από τα εποχικά επαγγέλματα του προγράμματος.', 'Έχετε τα ημερομίσθια που ζητά το επάγγελμά σας.', 'Δεν καλύπτετε τους όρους για το κανονικό επίδομα ανεργίας την περίοδο των αιτήσεων. Οι οικοδόμοι εξαιρούνται και μπορούν να πάρουν και τα δύο.'], en: ['You are insured with e-EFKA in one of the seasonal jobs covered.', 'You have the number of working days your job requires.', 'You do not qualify for the regular unemployment benefit during the application period. Construction workers are exempt and can get both.'] },
    apply: { el: ['Κάντε αίτηση στο gov.gr (Ειδικό εποχικό βοήθημα ΔΥΠΑ) με κωδικούς Taxisnet ή σε ΚΕΠ.'], en: ['Apply on gov.gr (DYPA special seasonal aid) with your Taxisnet codes, or at a KEP office.'] },
    docs: { el: 'Κωδικοί Taxisnet. Τα υπόλοιπα τα δείχνει η αίτηση.', en: 'Taxisnet codes. The application shows anything else needed.' },
    timing: { el: 'Οι αιτήσεις του 2026 έγιναν από 10/9 έως 30/11/2026. Οι επόμενες αναμένονται τον Σεπτέμβριο του 2027.', en: 'The 2026 applications ran from 10 Sep to 30 Nov 2026. The next are expected in September 2027.' },
    src: [{ kind: 'official', t: { el: 'gov.gr – Ειδικό εποχικό βοήθημα', en: 'gov.gr – Special seasonal aid' }, u: 'https://www.gov.gr/org/dypa/anergia/eidiko-epokhiko-boethema-dypa' },
      { kind: 'press', t: { el: 'Newmoney – Ποσά και προϋποθέσεις 2026', en: 'Newmoney – 2026 amounts and conditions' }, u: 'https://www.newmoney.gr/roh/ergasiaka/idiko-epochiko-epidoma-se-exelixi-i-etisis-ta-posa-ana-epangelma-ke-i-proipothesis/' },
      { kind: 'press', t: { el: 'Powergame – Τα ποσά ανά επάγγελμα', en: 'Powergame – Amounts by job' }, u: 'https://www.powergame.gr/ikonomia/1326525/oles-oi-afxiseis-se-19-epidomata-tis-dypa-ti-ischyei-gia-anergias-epochika-mitrotitas/' }] }
);
Object.assign(window.DATA.status, {
  ltu: [{ g: 'open', el: 'Αίτηση μέσα σε 2 μήνες από τη λήξη του 12μηνου επιδόματος', en: 'Apply within 2 months of the 12-month benefit ending' }],
  selfaid: [{ g: 'open', el: 'Αίτηση μέσα σε 3 μήνες από τη βεβαίωση του e-ΕΦΚΑ', en: 'Apply within 3 months of the e-EFKA certificate' }],
  parental: [{ g: 'open', el: 'Αιτήσεις όλο τον χρόνο', en: 'Apply all year' }],
  sickness: [{ g: 'open', el: 'Αίτηση μέσα σε 8 μήνες από την ασθένεια', en: 'Apply within 8 months of the illness' }],
  funeral: [{ g: 'open', el: 'Αιτήσεις όλο τον χρόνο', en: 'Apply all year' }],
  youthpass: [{ g: 'soon', el: 'Αιτήσεις: αναμένονται 1/4/2027', en: 'Applications expected on 1 Apr 2027' }],
  nursery: [{ g: 'soon', el: 'Αιτήσεις: αναμένονται το καλοκαίρι του 2027', en: 'Applications expected in summer 2027' }],
  mountain: [{ g: 'soon', el: 'Αιτήσεις: αναμένονται 1/9/2027', en: 'Applications expected on 1 Sep 2027' }],
  seasonal: [{ g: 'soon', el: 'Αιτήσεις: αναμένονται τον Σεπτέμβριο 2027', en: 'Applications expected in September 2027' }]
});
Object.assign(window.DATA.go, {
  ltu: [{ t: { el: 'Αίτηση στο gov.gr', en: 'Apply on gov.gr' }, u: 'https://www.gov.gr/org/dypa/anergia/epidoma-makrokhronion-anergon' }],
  selfaid: [{ t: { el: 'Βοήθημα ανεργίας επαγγελματιών στο gov.gr', en: 'Unemployment aid for the self-employed on gov.gr' }, u: 'https://www.gov.gr/org/dypa/anergia/boethema-anergias-autotelos-kai-anexartetos-apaskholoumenon' }, { t: { el: 'Όροι και αίτηση (ΜΙΤΟΣ)', en: 'Terms and application (MITOS)' }, u: 'https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%92%CE%BF%CE%AE%CE%B8%CE%B7%CE%BC%CE%B1_%CE%B1%CE%BD%CE%B5%CF%81%CE%B3%CE%AF%CE%B1%CF%82_%CE%B1%CF%85%CF%84%CE%BF%CF%84%CE%B5%CE%BB%CF%8E%CF%82_%CE%BA%CE%B1%CE%B9_%CE%B1%CE%BD%CE%B5%CE%BE%CE%B1%CF%81%CF%84%CE%AE%CF%84%CF%89%CF%82_%CE%B1%CF%80%CE%B1%CF%83%CF%87%CE%BF%CE%BB%CE%BF%CF%8D%CE%BC%CE%B5%CE%BD%CF%89%CE%BD' }],
  parental: [{ t: { el: 'Αίτηση στο gov.gr', en: 'Apply on gov.gr' }, u: 'https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/epidoma-gonikes-adeias' }],
  sickness: [{ t: { el: 'Αίτηση στο gov.gr', en: 'Apply on gov.gr' }, u: 'https://www.gov.gr/org/efka/apozemioseis-kai-parokhes/epidoma-astheneias-eephka' }],
  funeral: [{ t: { el: 'Αίτηση στο gov.gr', en: 'Apply on gov.gr' }, u: 'https://www.gov.gr/org/efka/apoleia/plerome-exodon-kedeias' }],
  nursery: [{ t: { el: 'ΕΕΤΑΑ', en: 'EETAA' }, u: 'https://www.eetaa.gr/' }],
  youthpass: [{ t: { el: 'vouchers.gov.gr', en: 'vouchers.gov.gr' }, u: 'https://vouchers.gov.gr/' }],
  mountain: [{ t: { el: 'oreina.epidomata.gov.gr', en: 'oreina.epidomata.gov.gr' }, u: 'https://oreina.epidomata.gov.gr/' }],
  seasonal: [{ t: { el: 'Σελίδα στο gov.gr', en: 'Page on gov.gr' }, u: 'https://www.gov.gr/org/dypa/anergia/eidiko-epokhiko-boethema-dypa' }]
});
Object.assign(window.DATA.words, {
  ltu: ['μακροχρονι ανεργ', 'μακροχρονι', 'long term unemploy', 'long-term'],
  selfaid: ['ανεργ επαγγελματ', 'ανεργ ελευθερ', 'κλεισα μαγαζ', 'κλεισα επιχειρησ', 'διακοπη εργασιων', 'closed my business', 'self employed unemploy'],
  parental: ['γονικη αδεια', 'γονικ', 'parental'],
  sickness: ['ασθενει', 'αναρρωτικ', 'αρρωστ', 'sickness', 'sick leave'],
  funeral: ['κηδει', 'θανατ', 'πεθανε.', 'funeral', 'burial'],
  nursery: ['παιδικο σταθμ', 'παιδικοι σταθμ', 'παιδικους σταθμ', 'βρεφονηπ', 'κδαπ.', 'εετα', 'nursery', 'kindergarten', 'childcare'],
  youthpass: ['youth pass', 'youthpass', 'γιουθ', '18αρ', '19αρ'],
  mountain: ['ορειν', 'μειονεκτικ', 'mountain', 'disadvantaged'],
  seasonal: ['εποχικ', 'οικοδομ', 'seasonal']
});
// Short amounts for the lists.
window.DATA.amt = {
  a21: { el: '28–140 € τον μήνα ανά παιδί', en: '€28–140 a month per child' },
  birth: { el: 'από 2.400 € συνολικά', en: 'from €2,400 in total' },
  maternity: { el: '119 ημέρες άδειας', en: '119 days of leave' },
  protection: { el: '920 € τον μήνα, έως 9 μήνες', en: '€920 a month, up to 9 months' },
  parental: { el: '920 € τον μήνα, 2 μήνες', en: '€920 a month, 2 months' },
  nursery: { el: 'κάλυψη τροφείων', en: 'fees covered' },
  mountain: { el: '300 ή 600 € τον χρόνο', en: '€300 or €600 a year' },
  housing: { el: '70–210 € τον μήνα', en: '€70–210 a month' },
  rent: { el: 'ένα ενοίκιο, έως 800 € και άνω', en: 'one month’s rent, up to €800 or more' },
  heating: { el: '100–1.040 €', en: '€100–1,040' },
  kot: { el: 'έως 70% έκπτωση στο ρεύμα', en: 'up to 70% off electricity' },
  eee: { el: 'από 216 € τον μήνα', en: 'from €216 a month' },
  unemployment: { el: 'περίπου 565 € τον μήνα', en: 'about €565 a month' },
  ltu: { el: '200 € τον μήνα, 12 μήνες', en: '€200 a month, 12 months' },
  selfaid: { el: 'έως 565 € τον μήνα', en: 'up to €565 a month' },
  seasonal: { el: '719–1.438 € εφάπαξ', en: '€719–1,438 once' },
  public: { el: 'έως 500 € τον χρόνο', en: 'up to €500 a year' },
  elderly: { el: 'έως 418,95 € τον μήνα', en: 'up to €418.95 a month' },
  disability: { el: 'ανάλογα με την αναπηρία', en: 'depends on the disability' },
  pension: { el: '400 € (το 2026)', en: '€400 (in 2026)' },
  sickness: { el: 'υπολογίζεται ατομικά', en: 'worked out individually' },
  funeral: { el: 'περίπου 884 € εφάπαξ', en: 'about €884 once' },
  student: { el: '1.500–2.500 € τον χρόνο', en: '€1,500–2,500 a year' },
  youthpass: { el: '150 € τον χρόνο, 2 χρόνια', en: '€150 a year, 2 years' }
};
// Address of each benefit's own page (made at deploy by tools/pages.js).
window.DATA.slug = {
  a21: 'epidoma-paidiou-a21', birth: 'epidoma-gennisis', maternity: 'epidoma-mitrotitas', protection: 'prostasia-mitrotitas', parental: 'epidoma-gonikis-adeias', nursery: 'voucher-paidikon-stathmon', mountain: 'enischysi-oreinon-perioxon',
  housing: 'epidoma-stegasis', rent: 'epistrofi-enoikiou', heating: 'epidoma-thermansis', kot: 'koinoniko-oikiako-timologio',
  eee: 'elachisto-engyimeno-eisodima', unemployment: 'epidoma-anergias', ltu: 'epidoma-makrochronios-anergon', selfaid: 'voithima-anergias-epangelmation', seasonal: 'epochiko-voithima', public: 'epidoma-christougennon-dimosio',
  elderly: 'epidoma-anasfaliston-yperilikon', disability: 'epidomata-anapirias', pension: 'etisia-enischysi-syntaxiouchon', sickness: 'epidoma-astheneias', funeral: 'exoda-kideias',
  student: 'foititiko-stegastiko-epidoma', youthpass: 'youth-pass'
};
// Latest changes, newest first (keep about 12). id is optional and links to the benefit.
window.DATA.log = [
  { d: '2026-12-25', el: 'Προστέθηκαν 9 παροχές, ανάμεσά τους γονική άδεια, επίδομα ασθενείας, έξοδα κηδείας και Youth Pass.', en: 'Added 9 benefits, including parental leave, sickness benefit, funeral expenses and Youth Pass.' },
  { d: '2026-12-23', id: 'heating', el: 'Επίδομα θέρμανσης: πληρώθηκε η προκαταβολή σε όσους έκαναν αίτηση.', en: 'Heating allowance: the advance was paid to those who applied.' },
  { d: '2026-12-22', id: 'a21', el: 'Επίδομα παιδιού Α21: άνοιξε ξανά για αιτήσεις έως 15/1/2027.', en: 'Child benefit A21: reopened for applications until 15 Jan 2027.' }
];
