// Screenshots of levels. Usage: node test/shot.mjs <out dir> <size> <levels e.g. 1-5 or 3,7> [sim seconds]
import { browser, open } from './lib.mjs'; import fs from 'fs';
const [out, size = 'ipad', range = '1', sim = '1.2'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const list = range.split(',').flatMap(r => { const [a, b] = r.split('-').map(Number); return Array.from({ length: (b || a) - a + 1 }, (_, i) => a + i); });
const errors = [], b = await browser(), p = await open(b, size, '?test', errors);
for (const n of list) {
  await p.evaluate(([n, sim]) => { HB.startLevel(n - 1); HB.S.tips = {}; const g = HB.game; for (let k = 0; k < sim * 120; k++) g.stepOnce(); }, [n, +sim]);
  await p.evaluate(() => document.querySelector('#sheet').classList.remove('on'));
  await p.waitForTimeout(250);
  await p.screenshot({ path: `${out}/${size}-${String(n).padStart(3, '0')}.png` });
}
console.log(errors.length ? errors.join('\n') : 'no errors');
await b.close();
