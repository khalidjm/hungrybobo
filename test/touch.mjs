// Plays level 1 through real pointer events (the same path a finger takes) and checks that the win sheet appears.
// Usage: node test/touch.mjs [size]
import { browser, open } from './lib.mjs';
const [size = 'iphone'] = process.argv.slice(2);
const errors = [], b = await browser(), p = await open(b, size, '?test', errors);
await p.evaluate(() => { HB.S.done = []; HB.S.tips = {}; HB.startLevel(0); });
await p.waitForTimeout(1200);
await p.evaluate(() => document.querySelector('#sheet.on button').click());
await p.waitForTimeout(400);
// hint points in screen pixels, using the same camera numbers the game uses
const pts = await p.evaluate(() => HB.game.hints[0].map(q => { const s = HB.toScreen(q.x, q.y); return [s.x, s.y]; }));
// a touch whose lift-off Safari never sent (seen on iPhone): the next stroke must still dig
await p.evaluate(() => document.getElementById('c').dispatchEvent(new PointerEvent('pointerdown', { pointerId: 77, isPrimary: true, clientX: 5, clientY: 5, bubbles: true })));
await p.waitForTimeout(100); errors.splice(0, errors.length, ...errors.filter(e => !/setPointerCapture|NotFoundError/.test(e))); // a fake pointer cannot be captured
await p.mouse.move(...pts[0]); await p.mouse.down();
for (let i = 1; i < pts.length; i++) await p.mouse.move(...pts[i], { steps: 40 });
await p.mouse.up();
await p.waitForFunction(() => HB.game.state !== 'play', null, { timeout: 15000 }).catch(() => {});
await p.waitForFunction(() => document.getElementById('sheet').classList.contains('on'), null, { timeout: 5000 }).catch(() => {});
const r = await p.evaluate(() => ({ state: HB.game.state, sheet: document.getElementById('sheet').className, title: document.querySelector('#sheet h2,#sheet h3')?.textContent }));
console.log(size, JSON.stringify(r), errors.length ? errors.join('\n') : 'no errors');
process.exitCode = r.state === 'won' && r.sheet.includes('on') && !errors.length ? 0 : 1;
await b.close();
