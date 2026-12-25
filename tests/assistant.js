const assert = require('assert'); global.window = globalThis; require('../web/data.js'); const A = require('../web/assistant.js');
const D = window.DATA; D.status = Object.assign({}, D.status, { a21: [{ to: '2027-01-15', g: 'open', el: 'Αιτήσεις έως 15/1/2027', en: 'Apply by 15 Jan 2027' }] });
const day = '2026-12-25', current = () => Object.keys(D.status).map(id => ({ b: D.benefits.find(b => b.id === id), st: D.status[id].find(x => !x.to || x.to >= day) }));
const ask = (q, last, l) => A.reply(q, l || 'el', { last, current });
const id = (q, want, l) => { const r = ask(q, null, l); assert.strictEqual(r.last, want, q + ' -> ' + JSON.stringify(r).slice(0, 200)); };
id('ποια είναι τα κριτήρια για το επίδομα στέγασης;', 'housing'); id('epidoma thermanshs', 'heating'); id('pote dinei to epidoma anergias', 'unemployment'); id('Επίδομα παιδιού Α21', 'a21');
id('τι χαρτιά θέλει το επίδομα γέννησης', 'birth'); id('επιστροφή ενοικίου', 'rent'); id('koinoniko oikiako timologio reuma', 'kot'); id('φοιτητικό στεγαστικό επίδομα', 'student'); id('how much is the heating allowance', 'heating', 'en');
id('ειδική παροχή προστασίας μητρότητας', 'protection'); id('επίδομα μητρότητας', 'maternity'); id('epidoma anaphrias', 'disability'); id('ελάχιστο εγγυημένο εισόδημα', 'eee'); id('επίδομα ανασφάλιστων υπερηλίκων', 'elderly'); id('stegash', 'housing');
D.benefits.forEach(b => ['el', 'en'].forEach(l => { const r = ask(b.name[l], null, l); assert.strictEqual(r.last, b.id, l + ' ' + b.name[l] + ' -> ' + JSON.stringify(r).slice(0, 160)); }));
assert.ok(ask('ενοίκιο').ask.length === 2); assert.ok(ask('πόσα χρήματα είναι;', 'a21').p[0] === D.benefits.find(b => b.id === 'a21').amount.el); assert.ok(ask('Ποια επιδόματα είναι ανοιχτά τώρα;').ul.length > 5);
assert.ok(ask('Ποιες προθεσμίες πλησιάζουν;').ul.length >= 1); assert.ok(ask('Τι δικαιούμαι;').go[0].h === 'search'); assert.ok(ask('Πώς παίρνω ειδοποιήσεις;').go[0].h === 'alerts');
assert.ok(ask('το ΑΦΜ μου είναι 123456789').warn); assert.ok(ask('θέλω να πεθάνω').calls); assert.ok(ask('ποια είναι η πρωτεύουσα της Γαλλίας').go);
A.start('en').forEach(q => assert.ok(!/did not understand/.test(ask(q, null, 'en').p[0]), q)); A.start('el').forEach(q => assert.ok(!/Δεν το κατάλαβα/.test(ask(q).p[0]), q));
// Greeklish and everyday phrasing
[['epidoma paidiou kritiria','a21'],['ti xartia thelei to epidoma stegashs','housing'],['epidoma gennhshs','birth'],['foititiko stegastiko','student'],['posa lefta einai to epidoma thermansis','heating'],['eimai anergos ti pairno','unemployment'],['epistrofi enoikiou','rent'],['pension november','pension'],['έκτακτο συνταξιούχων','pension'],['ανάπηρος κεπα','disability'],['δώρο δημοσίων υπαλλήλων','public']].forEach(([q,w])=>id(q,w));
assert.ok(ask('nea epidomata').ul); assert.ok(/ημέρ|έως/.test(ask('pote lhgei to epidoma paidiou').p.join(' '))); assert.ok(ask('ποια είναι τα κριτήρια για επίδομα στέγασης').ul.length > 2);
assert.ok(ask('πώς το κατεβάζω στα windows').go[0].focus === 'install'); assert.ok(ask('δεν αντέχω άλλο').calls); assert.ok(!ask('δεν αντέχω άλλο με τα χαρτιά για το επίδομα στέγασης').calls);
id('έχασα τη δουλειά μου', 'unemployment');
console.log('Assistant tests passed.');
