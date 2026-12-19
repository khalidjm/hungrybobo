// The slurp pulls a small germ to Bobo only through open space, never through rock or sand.
// Usage: node test/slurp.mjs
import { browser, open } from './lib.mjs';
const errors = [], b = await browser(), p = await open(b, 'ipad', '?test', errors);
const res = await p.evaluate(() => {
  HB.S.tips = new Proxy({}, { get: () => 1 });
  const keep = HB.LEVELS[0], out = {};
  // deep in sand: Bobo at col 6, the germ at col 8, and between them a thin wall (sand or rock) or nothing
  for (const [name, mid] of [['rock', 'X'], ['sand', '#'], ['open', '.']]) {
    const g = Array.from({ length: 32 }, (_, r) => r < 5 ? '.'.repeat(18) : r === 20 ? '######@' + mid + 'a#########' : '#'.repeat(18));
    HB.LEVELS[0] = { g: '\n' + g.join('\n') + '\n', h: [] };
    HB.startLevel(0);
    for (let i = 0; i < 360; i++) HB.game.stepOnce();
    out[name] = HB.game.germs[0].alive ? 'germ alive' : 'eaten';
  }
  HB.LEVELS[0] = keep;
  return out;
});
console.log(JSON.stringify(res), errors.length ? errors.join('\n') : 'no errors');
process.exitCode = res.rock === 'germ alive' && res.sand === 'germ alive' && res.open === 'eaten' ? 0 : 1;
await b.close();
