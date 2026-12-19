"""Grow an existing level: add(n, items, post=[], pre=[], base_h=None) reads <src>/NN.txt, draws items over its map,
and writes <out>/NN.txt with hints pre + (base_h or the level's own) + post."""
import pathlib
def addon_io(src, out):
    src, out = pathlib.Path(src), pathlib.Path(out); out.mkdir(exist_ok=True)
    def add(n, items, post=(), pre=(), base_h=None):
        head, rows = [], []
        for line in (src / f'{n:02}.txt').read_text().splitlines():
            (head if line.startswith(('tip:', 'dirs:', 'h:')) else rows).append(line)
        g = [list(r) for r in rows if r.strip()]
        for it in items:
            if len(it) == 3: ch, c, r = it; g[r][c] = ch
            else:
                ch, c0, r0, c1, r1 = it
                for r in range(r0, r1 + 1):
                    for c in range(c0, c1 + 1): g[r][c] = ch
        h = [s.strip() for s in next(l for l in head if l.startswith('h:'))[2:].split('|')]
        h = list(pre) + list(base_h or h) + list(post)
        head = [l for l in head if not l.startswith('h:')] + ['h: ' + ' | '.join(h)]
        (out / f'{n:02}.txt').write_text('\n'.join(head) + '\n' + '\n'.join(''.join(r) for r in g) + '\n')
    return add
