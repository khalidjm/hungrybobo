// Plays level 1 in the real game (no ?test, so fades and HUD buttons work as on the iPad) and checks two child habits:
// a tap as the win card appears does nothing, a double tap on "التالي" opens level 2 (not 3), and restart while Bobo celebrates still saves the win.
// Usage: node test/ui.mjs [size]
import { browser, open } from './lib.mjs';
const [size = 'ipad'] = process.argv.slice(2);
const errors = [], b = await browser();
// hint points in screen pixels, from test mode (same viewport, same layout)
const tp = await open(b, size);
const pts = await tp.evaluate(() => { HB.S.tips = new Proxy({}, { get: () => 1 }); HB.startLevel(0); return HB.game.hints[0].map(q => { const s = HB.toScreen(q.x, q.y); return [s.x, s.y]; }); });
await tp.context().close();
async function playLevel1() {
  const p = await open(b, size, '', errors);
  await p.click('#bPlay'); await p.waitForTimeout(1500);
  await p.click('#sheet.on [data-a=ok]'); await p.waitForTimeout(400); // level 1's tip
  await p.mouse.move(...pts[0]); await p.mouse.down();
  for (let i = 1; i < pts.length; i++) await p.mouse.move(...pts[i], { steps: 40 });
  await p.mouse.up();
  return p;
}
const fails = [];
let p = await playLevel1();
await p.waitForSelector('#sheet.on [data-a=next]', { timeout: 15000 });
const bx = await p.locator('#sheet.on [data-a=next]').boundingBox(), cx = bx.x + bx.width / 2, cy = bx.y + bx.height / 2;
// a child still tapping the game when the card pops up must not skip it
await p.mouse.click(cx, cy); await p.waitForTimeout(500);
if (!(await p.$('#sheet.on [data-a=next]'))) fails.push('a tap as the win card appeared skipped it');
await p.waitForTimeout(400);
await p.mouse.click(cx, cy); await p.waitForTimeout(60); await p.mouse.click(cx, cy); await p.waitForTimeout(1200);
const lvl = await p.textContent('#lvl');
if (lvl.trim() !== 'المرحلة ٢') fails.push('double tap on next opened ' + lvl);
const under = await p.evaluate(([x, y]) => document.elementFromPoint(x, y).id, [cx, cy]);
if (under !== 'c') fails.push('the closed win card still covers the sand: a touch there hit #' + under);
await p.context().close();
p = await playLevel1();
await p.waitForSelector('#germs i.gone', { timeout: 15000 }); await p.waitForTimeout(300);
await p.click('#bRestart'); await p.waitForTimeout(3000);
const done = JSON.parse(await p.evaluate(() => localStorage.getItem('hungrybobo.save'))).done;
if (done[0] !== true) fails.push('restart during the celebration lost the win: done=' + JSON.stringify(done));
await b.close();
console.log(size, fails.length || errors.length ? 'FAIL\n' + [...fails, ...errors].join('\n') : 'ui OK');
process.exit(fails.length || errors.length ? 1 : 0);
