// Sanity tests for the eligibility engine. Run: node test-engine.js
const assert = require('assert');
const { evaluate } = require('../web/engine.js');

const base = {
  age: '38', cit: 'gr', res: '38', marital: 'married', adults: '2', minors: '2', students: '0',
  baby: 'none', dis: 'none', tax: 'yes', income: '14000', property: '40000', deposits: '3000',
  cars: '1', carsHigh: 'no', luxury: 'no', housing: 'rent', rent: '380', lease: 'yes', relLandlord: 'no',
  elec: 'yes', heating: 'gas', stu: 'no', emp: 'employee',
};
const get = (res, id) => res.results.find(r => r.id === id);
const show = (title, res) => {
  console.log('\n== ' + title);
  res.results.forEach(r => console.log(r.status.padEnd(7), r.id.padEnd(13), r.est ? r.est.en : ''));
};

// 1. Married couple, 2 kids, rent, income 14,000
let r = evaluate(base); show('married, 2 kids, rent, 14k', r);
assert.strictEqual(get(r, 'a21').status, 'likely');
assert.strictEqual(get(r, 'a21').est.en, '≈ €84 / month');        // band B: 42 + 42
assert.strictEqual(get(r, 'housing').status, 'likely');
assert.strictEqual(get(r, 'housing').est.en.startsWith('≈ €175'), true);
assert.strictEqual(get(r, 'rent').status, 'likely');
assert.strictEqual(get(r, 'heating').status, 'likely');
assert.strictEqual(get(r, 'eee').status, 'no');
assert.strictEqual(get(r, 'kot').status, 'likely');
assert.strictEqual(get(r, 'birth').status, 'na');
assert.strictEqual(get(r, 'elderly').status, 'na');

// 2. Same family, income 5,000 -> band A: 70 + 70 = 140
r = evaluate({ ...base, income: '5000', income6: '2000', property: '0', deposits: '0', cars: '0' });
assert.strictEqual(get(r, 'a21').est.en, '≈ €140 / month');
assert.strictEqual(get(r, 'eee').status, 'likely');
console.log('EEE low income:', get(r, 'eee').est.en);

// 3. Equivalised income thresholds: 2 parents + 1 child -> band A up to 10,500
r = evaluate({ ...base, minors: '1', income: '10500' });
assert.strictEqual(get(r, 'a21').est.en, '≈ €70 / month');
r = evaluate({ ...base, minors: '1', income: '10501' });
assert.strictEqual(get(r, 'a21').est.en, '≈ €42 / month');
// 4 children, 2 parents, income 15,000 -> band A (limit 15,000)
r = evaluate({ ...base, minors: '4', income: '15000' });
assert.strictEqual(get(r, 'a21').est.en, '≈ €420 / month');
r = evaluate({ ...base, minors: '4', income: '19000' });
assert.strictEqual(get(r, 'a21').est.en, '≈ €252 / month');

// 4. Third-country national with 8 years: A21 and housing need 12
r = evaluate({ ...base, cit: 'third', res: '8' });
assert.strictEqual(get(r, 'a21').status, 'no');
assert.strictEqual(get(r, 'housing').status, 'no');

// 5. Single parent, 1 child, income 9,000 -> scale 1.5 -> eq 6,000 -> band A
r = evaluate({ ...base, marital: 'single', adults: '1', minors: '1', income: '9000' });
assert.strictEqual(get(r, 'a21').est.en, '≈ €70 / month');
assert.strictEqual(get(r, 'heating').status, 'likely');

// 6. Elderly, 70, uninsured, 40 years, income 3,000
r = evaluate({ ...base, age: '70', res: '40', marital: 'single', adults: '1', minors: '0', income: '3000', pension: 'none', housing: 'own' });
show('elderly 70', r);
assert.strictEqual(get(r, 'elderly').status, 'likely');
assert.strictEqual(get(r, 'elderly').est.en, '≈ €418.95 / month (2026 rate)');
r = evaluate({ ...base, age: '70', res: '20', marital: 'single', adults: '1', minors: '0', income: '3000', pension: 'none', housing: 'own' });
assert.strictEqual(get(r, 'elderly').est.en, '≈ €239.4 / month (2026 rate)');

// 7. Newborn: 3 kids incl. baby -> 3,000; pregnant second child -> 2,700
r = evaluate({ ...base, minors: '3', baby: 'b0_3' });
assert.strictEqual(get(r, 'birth').est.en.startsWith('€3,000'), true);
r = evaluate({ ...base, minors: '1', baby: 'pregnant' });
assert.strictEqual(get(r, 'birth').est.en.startsWith('€2,700'), true);
r = evaluate({ ...base, minors: '4', baby: 'b0_3' });
assert.strictEqual(get(r, 'birth').est.en.startsWith('€4,500'), true);
r = evaluate({ ...base, minors: '5', baby: 'b0_3' });
assert.strictEqual(get(r, 'birth').est.en.startsWith('€5,500'), true);
r = evaluate({ ...base, minors: '1', baby: 'b3_8' });
assert.strictEqual(get(r, 'birth').status, 'no');

// 8. Unemployment
r = evaluate({ ...base, emp: 'lost', days14: '150', resigned: 'no' });
assert.strictEqual(get(r, 'unemployment').status, 'likely');
r = evaluate({ ...base, emp: 'lost', days14: '90', resigned: 'no' });
assert.strictEqual(get(r, 'unemployment').status, 'check');
r = evaluate({ ...base, emp: 'lost', days14: '150', resigned: 'yes' });
assert.strictEqual(get(r, 'unemployment').status, 'no');
r = evaluate({ ...base, emp: 'employee' });
assert.strictEqual(get(r, 'unemployment').status, 'na');

// 9. Student housing: outside Attica + sharing -> 2,500
r = evaluate({ ...base, minors: '0', students: '1', stu: 'yes', stuLoc: 'other', stuShare: 'yes', income: '25000' });
assert.strictEqual(get(r, 'student').status, 'likely');
assert.strictEqual(get(r, 'student').est.en.startsWith('€2,500'), true);

// 10. Maternity
r = evaluate({ ...base, baby: 'b0_3', mom: 'employee', ins2y: '250' });
assert.strictEqual(get(r, 'maternity').status, 'likely');
assert.strictEqual(get(r, 'protection').status, 'likely');
r = evaluate({ ...base, baby: 'b0_3', mom: 'self' });
assert.strictEqual(get(r, 'maternity').status, 'no');
assert.strictEqual(get(r, 'protection').status, 'check');

// 11. Owns home: housing and rent refund not applicable
r = evaluate({ ...base, housing: 'own' });
assert.strictEqual(get(r, 'housing').status, 'na');
assert.strictEqual(get(r, 'rent').status, 'na');

// 12. High-income household
r = evaluate({ ...base, income: '60000', property: '400000' });
show('high income', r);
['a21', 'housing', 'rent', 'heating', 'kot', 'eee'].forEach(id => assert.strictEqual(get(r, id).status, 'no', id));

// Every reason has both languages
['el', 'en'].forEach(l => evaluate(base).results.forEach(x => x.reasons.forEach(y => assert.ok(typeof y[l] === 'string' && y[l].length > 3 && !/[{<]\d+[}>]/.test(y[l]), x.id + ' ' + y[l]))));

console.log('\nAll engine tests passed.');
