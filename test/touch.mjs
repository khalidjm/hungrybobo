// Plays level 1 through real pointer events (the same path a finger takes) and checks that the win sheet appears.
// Usage: node test/touch.mjs [size] [thumb|finger]  (which touches the screen first: a resting thumb, or the drawing finger)
import { browser, open } from './lib.mjs';
const [size = 'iphone', first = 'thumb'] = process.argv.slice(2);
const errors = [], b = await browser(), p = await open(b, size, '?test', errors);
await p.evaluate(() => { HB.S.done = []; HB.S.tips = {}; HB.startLevel(0); });
await p.waitForTimeout(1200);
await p.evaluate(() => document.querySelector('#sheet.on button').click());
await p.waitForTimeout(400);
// hint points in screen pixels, using the same camera numbers the game uses
const pts = await p.evaluate(() => HB.game.hints[0].map(q => { const s = HB.toScreen(q.x, q.y); return [s.x, s.y]; }));
// two real fingers, like a child holding the iPad: a thumb rests on the screen first, then the other hand draws the line
const cdp = await p.context().newCDPSession(p), thumb = { x: 6, y: pts[0][1] + 40, id: 1 }, T = (type, list) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: list });
const f0 = { x: pts[0][0], y: pts[0][1], id: 2 };
await T('touchStart', [first === 'thumb' ? thumb : f0]);
await T('touchStart', [thumb, f0]);
for (let i = 1; i < pts.length; i++) for (let k = 1; k <= 40; k++) {
  const x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k / 40, y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k / 40;
  await T('touchMove', [thumb, { x, y, id: 2 }]);
}
await T('touchEnd', [thumb]); await T('touchEnd', []);
await p.waitForFunction(() => HB.game.state !== 'play', null, { timeout: 15000 }).catch(() => {});
await p.waitForFunction(() => document.getElementById('sheet').classList.contains('on'), null, { timeout: 5000 }).catch(() => {});
const r = await p.evaluate(() => ({ state: HB.game.state, sheet: document.getElementById('sheet').className, title: document.querySelector('#sheet h2,#sheet h3')?.textContent }));
console.log(size, JSON.stringify(r), errors.length ? errors.join('\n') : 'no errors');
process.exitCode = r.state === 'won' && r.sheet.includes('on') && !errors.length ? 0 : 1;
await b.close();
