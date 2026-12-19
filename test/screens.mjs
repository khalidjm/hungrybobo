// Screenshots of every screen at one size: home, map, wardrobe, level 1 with the hand, a tip, pause, win, lose.
// Usage: node test/screens.mjs <outdir> [size]
import { browser, open } from './lib.mjs';
import fs from 'fs';
const [dir, size = 'ipad'] = process.argv.slice(2); fs.mkdirSync(dir, { recursive: true });
const errors = [], b = await browser(), p = await open(b, size, '?test', errors);
const shot = async (name, wait = 700) => { await p.waitForTimeout(wait); await p.screenshot({ path: `${dir}/${size}-${name}.png` }); };
await p.evaluate(() => HB.goHome()); await shot('1home', 1500);
await p.evaluate(() => { HB.S.done = Array.from({ length: 23 }, () => 1); HB.openMap(); }); await shot('2map');
await p.evaluate(() => HB.openWard()); await shot('3ward');
await p.evaluate(() => { HB.S.done = []; HB.S.tips = {}; HB.startLevel(0); }); await shot('4tip', 1200);
await p.evaluate(() => { HB.S.tips = new Proxy({}, { get: () => 1 }); document.querySelector('#sheet.on button')?.click(); }); await shot('5play', 1500);
await p.evaluate(() => HB.pause()); await shot('6pause');
await p.evaluate(() => { HB.S.done = []; HB.onEnd('won'); }); await shot('7win', 1500);
await p.evaluate(() => HB.onEnd('lost', 'eaten')); await shot('8lose');
await p.evaluate(() => HB.startLevel(54)); await shot('9lv55', 2500);
console.log(errors.length ? errors.join('\n') : 'no errors'); await b.close();
