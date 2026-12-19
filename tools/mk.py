"""Write level files from short specs: sand from row 5 down, air above, then items.
mk(n, h, items, tip=None, dirs=None): items are (ch, col, row) or (ch, c0, r0, c1, r1) rectangles."""
import pathlib, sys
OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'lv')
def mk(n, h, items, tip=None, dirs=None, top=5):
    g = [['.' if r < top else '#' for _ in range(18)] for r in range(32)]
    for it in items:
        if len(it) == 3: ch, c, r = it; g[r][c] = ch
        else:
            ch, c0, r0, c1, r1 = it
            for r in range(r0, r1 + 1):
                for c in range(c0, c1 + 1): g[r][c] = ch
    OUT.mkdir(exist_ok=True)
    (OUT / f'{n:02}.txt').write_text((f'tip: {tip}\n' if tip else '') + (f'dirs: {dirs}\n' if dirs else '') + 'h: ' + ' | '.join(h) + '\n' + '\n'.join(''.join(r) for r in g) + '\n')
