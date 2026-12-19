// A line a child starts on Bobo's upper part must still carry him down (the old level 18, from the user's recording 2026-12-19).
// Before the fix the tunnel floor started above Bobo's bottom and he sat still. Usage: node test/frombobo.mjs [size]
import { browser, open } from './lib.mjs';
// the map as it was when the user recorded it; later redesigns of level 18 must not move this check
const OLD18 = { g: '\n' + [...Array(3).fill('.'.repeat(18)), '.........@........', '.'.repeat(18), ...Array(11).fill('#'.repeat(18)),
  '#########n########', ...Array(3).fill('#'.repeat(18)), '###a##############', ...Array(5).fill('#'.repeat(18)), '##############b###', ...Array(2).fill('#'.repeat(18)),
  ...Array(2).fill('##' + '~'.repeat(14) + '##'), '#'.repeat(18)].join('\n'), h: [] };
const size = process.argv[2] || 'iphone', errors = [];
const b = await browser(), p = await open(b, size, '?test', errors);
const res = await p.evaluate(OLD18 => {
  HB.LEVELS[17] = OLD18;
  HB.S.tips = new Proxy({}, { get: () => 1 });
  const out = [];
  for (const [ox, oy] of [[0, 0], [0.3, 0.35], [0.1, 0.45], [0.35, 0.1], [-0.2, 0.3]]) {
    HB.startLevel(17); const g = HB.game, run = s => { for (let i = 0; i < s * 120; i++) g.stepOnce(); };
    const line = pts => { g.strokeStart(pts[0].x, pts[0].y); for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], q = pts[i], m = Math.ceil(Math.hypot(q.x - a.x, q.y - a.y) / 0.08); for (let t = 1; t <= m; t++) { g.strokeMove(a.x + (q.x - a.x) * t / m, a.y + (q.y - a.y) * t / m); g.stepOnce(); g.stepOnce(); } } g.strokeEnd(); };
    run(0.5); line([{ x: 4.6, y: 14.4 }, { x: 3.3, y: 11.5 }, { x: 1.6, y: 9.2 }, { x: 1.0, y: 7.6 }, { x: 1.3, y: 6.5 }]); run(9);
    const c = g.players[0].center(), germ = g.germs.filter(q => q.alive).sort((a, z) => z.center().x - a.center().x)[0].center();
    line([{ x: c.x + ox, y: c.y + oy }, { x: c.x + ox + 1.2, y: c.y + oy - 0.5 }, { x: germ.x, y: germ.y }]); run(6);
    out.push(g.state === 'won' ? 'won' : `stuck from +${ox},+${oy}`);
  }
  return out;
}, OLD18);
const fails = res.filter(r => r !== 'won');
await b.close();
console.log(size, fails.length || errors.length ? 'FAIL\n' + [...fails, ...errors].join('\n') : 'from Bobo OK (' + res.length + ' starts)');
