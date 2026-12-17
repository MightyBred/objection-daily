// Sanity-checks data/cases.js. Run with: node scripts/validate.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const src = fs.readFileSync(path.join(__dirname, '..', 'data', 'cases.js'), 'utf8');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(src, ctx);

const { OBJECTIONS, CASES } = ctx.window;
const keys = Object.keys(OBJECTIONS);
const errors = [];
const ids = new Set();
const perTier = [0, 0, 0];
const answerCounts = {};

for (const c of CASES) {
  const tag = c.id || '(no id)';
  if (!c.id) errors.push('case missing id');
  if (ids.has(c.id)) errors.push(`${tag}: duplicate id`);
  ids.add(c.id);
  if (![0, 1, 2].includes(c.diff)) errors.push(`${tag}: diff must be 0, 1 or 2`);
  else perTier[c.diff]++;
  if (!c.setting) errors.push(`${tag}: missing setting`);
  if (!Array.isArray(c.lines) || !c.lines.length) errors.push(`${tag}: missing lines`);
  else for (const ln of c.lines) {
    if (!['Q', 'A', 'C'].includes(ln[0]) || !ln[1]) errors.push(`${tag}: bad line ${JSON.stringify(ln)}`);
  }
  if (!keys.includes(c.answer)) errors.push(`${tag}: answer "${c.answer}" is not an objection key`);
  if (c.alt && !keys.includes(c.alt)) errors.push(`${tag}: alt "${c.alt}" is not an objection key`);
  if (c.alt && c.alt === c.answer) errors.push(`${tag}: alt equals answer`);
  if (c.alt === 'none') errors.push(`${tag}: alt cannot be "none"`);
  if (!c.why) errors.push(`${tag}: missing why`);
  if (c.answer !== 'none' && !c.cite) errors.push(`${tag}: missing cite`);
  for (const k of Object.keys(c.traps || {})) {
    if (!keys.includes(k)) errors.push(`${tag}: trap key "${k}" is not an objection key`);
    if (k === c.answer) errors.push(`${tag}: trap key equals the answer`);
  }
  answerCounts[c.answer] = (answerCounts[c.answer] || 0) + 1;
}

for (const [k, o] of Object.entries(OBJECTIONS)) {
  if (!o.label || !o.when) errors.push(`objection ${k}: needs label and when`);
}
// The daily rotation in app.js relies on the first 25 of each tier.
if (perTier.some(n => n < 25)) errors.push(`each tier needs at least 25 cases, got ${perTier}`);

console.log(`Cases: ${CASES.length} (easy ${perTier[0]}, medium ${perTier[1]}, hard ${perTier[2]})`);
console.log('Answers:', answerCounts);
if (errors.length) {
  console.error('\nProblems found:\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log('All checks passed.');
