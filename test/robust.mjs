// Plays every level several times with shaky strokes at different speeds; lists levels that fail sometimes.
// Usage: node test/robust.mjs [levels] [size] [runs]
import { browser, open } from './lib.mjs';
const [range = '1-999', size = 'ipad', runs = '4', jit = '0.4'] = process.argv.slice(2);
const errors = [], b = await browser(), p = await open(b, size, '?test', errors);
const n = await p.evaluate(() => HB.LEVELS.length);
const list = range.split(',').flatMap(r => { const [a, c] = r.split('-').map(Number); return Array.from({ length: Math.min(c || a, n) - a + 1 }, (_, i) => a + i); });
const speeds = [6, 9, 12, 15, 7, 11];
let weak = 0;
for (const i of list) {
  const res = [];
  for (let k = 0; k < +runs; k++) res.push(await p.evaluate(([i, sp, jit, k]) => HB.solve(i - 1, sp, jit, k + 1), [i, speeds[k % speeds.length], +jit, k]));
  const wins = res.filter(r => r.state === 'won').length;
  if (wins < res.length) { weak++; console.log(`L${i}: ${wins}/${res.length}`, res.map((r, k) => r.state === 'won' ? '' : `run${k + 1}:${r.state}/${r.cause || '-'}`).filter(Boolean).join(' ')); }
}
console.log(`${list.length - weak}/${list.length} always won`, errors.length ? '\n' + errors.slice(0, 5).join('\n') : 'no errors');
await b.close();
