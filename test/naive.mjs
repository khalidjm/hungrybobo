// Difficulty check: a child who doesn't think draws a straight line from Bobo to a germ, again and again.
// A level this bot wins has no puzzle in it. Usage: node test/naive.mjs [levels e.g. 1-60] [size]
import { browser, open } from './lib.mjs';
const [range = '1-60', size = 'ipad'] = process.argv.slice(2);
const errors = [], b = await browser(), p = await open(b, size, '?test', errors);
const list = range.split(',').flatMap(r => { const [a, c] = r.split('-').map(Number); return Array.from({ length: (c || a) - a + 1 }, (_, i) => a + i); });
const res = await p.evaluate(list => list.map(i => {
  const L = HB.LEVELS[i - 1]; if (L.tip) HB.S.tips[L.tip] = 1;
  // Two kinds of thoughtless child: goes for the nearest germ, or for the nearest one Bobo can eat.
  const tries = ['near', 'edible'].map(pick => {
    HB.startLevel(i - 1); const g = HB.game, run = s => { for (let k = 0; k < s * 120 && (g.state === 'play' || g.endT > 0); k++) g.stepOnce(); };
    run(0.8); let strokes = 0;
    while (g.state === 'play' && strokes < 6) {
      const pl = g.players.find(q => q.alive && !q.transit); if (!pl) break;
      const c = pl.center(); let gs = g.germs.filter(q => q.alive && !q.transit);
      if (pick === 'edible') { const e = gs.filter(q => q.r < pl.R * 0.95); if (e.length) gs = e; }
      gs.sort((a, z) => Math.hypot(a.center().x - c.x, a.center().y - c.y) - Math.hypot(z.center().x - c.x, z.center().y - c.y));
      if (!gs.length) break; const t = gs[0].center();
      g.strokeStart(c.x, c.y); const n = Math.ceil(Math.hypot(t.x - c.x, t.y - c.y) / 0.08);
      for (let k = 1; k <= n; k++) { g.strokeMove(c.x + (t.x - c.x) * k / n, c.y + (t.y - c.y) * k / n); g.stepOnce(); }
      g.strokeEnd(); strokes++; run(4);
    }
    return g.state === 'won' ? strokes : g.state === 'lost' ? 'lost/' + g.cause : 'stuck';
  });
  return { i, tip: L.tip || '', tries };
}), list);
let easy = 0;
for (const r of res) { const won = r.tries.find(t => typeof t === 'number'); if (won !== undefined) easy++; console.log(`${won !== undefined ? 'EASY' : 'ok  '} L${String(r.i).padStart(2)} ${r.tip.padEnd(8)} near=${r.tries[0]} edible=${r.tries[1]}`); }
console.log(`${easy}/${res.length} levels won by straight lines to germs`, errors.length ? errors.slice(0, 5).join('\n') : '');
await b.close();
