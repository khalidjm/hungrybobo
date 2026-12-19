// Plays each level by following its hint strokes. Usage: node test/solve.mjs [levels e.g. 1-60] [size] [shot dir]
import { browser, open } from './lib.mjs'; import fs from 'fs';
const [range = '1-999', size = 'ipad', dir, jit = '0', seed = '1', speed = '9'] = process.argv.slice(2);
const errors = [], b = await browser(), p = await open(b, size, '?test', errors);
const n = await p.evaluate(() => HB.LEVELS.length);
const list = range.split(',').flatMap(r => { const [a, c] = r.split('-').map(Number); return Array.from({ length: Math.min(c || a, n) - a + 1 }, (_, i) => a + i); });
let bad = 0;
for (const i of list) {
  const r = await p.evaluate(([i, sp, jit, seed]) => HB.solve(i - 1, sp, jit, seed), [i, +speed, +jit, +seed]);
  if (r.state !== 'won') bad++;
  console.log(`${r.state === 'won' ? 'WIN ' : 'FAIL'} L${String(i).padStart(3)} ${r.state}${r.cause ? '/' + r.cause : ''} t=${r.time}s left=${r.left} steps=${r.steps}`); if (r.state !== 'won') console.log('   bobos after each stroke (col,row,R):', JSON.stringify(r.log));
  if (dir) { fs.mkdirSync(dir, { recursive: true }); await p.evaluate(() => { const g = HB.game; g.sync(0.5); g.sync(0.016); }); await p.waitForTimeout(80); await p.screenshot({ path: `${dir}/end-${String(i).padStart(3, '0')}.png` }); }
}
console.log(`${list.length - bad}/${list.length} won`, errors.length ? '\n' + errors.slice(0, 10).join('\n') : 'no errors');
await b.close(); process.exit(bad || errors.length ? 1 : 0);
