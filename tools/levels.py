"""Edit levels as one text file each. Usage:
  python3 tools/levels.py dump <dir>        levels.js -> <dir>/NN.txt
  python3 tools/levels.py load <dir>        <dir>/NN.txt -> levels.js (only the files present)
File: optional 'tip: x', 'dirs: x' lines, then 'h: a,b c,d | e,f g,h' (strokes split by |), then the 32 map rows."""
import re, sys, pathlib
SRC = pathlib.Path(__file__).resolve().parent.parent / 'src/levels.js'
ENTRY = re.compile(r"^\{ (?:tip: '(\w+)', )?g: `\n(.*?)`, h: \[(.*?)\](?:, dirs: '(\w*)')? \},?$", re.S | re.M)

def entries(text):
    start = text.index('export const LEVELS = [') ; end = text.index('\n];', start)
    body = text[start:end]
    return start, end, [m for m in ENTRY.finditer(body)], body

def dump(d):
    d = pathlib.Path(d); d.mkdir(exist_ok=True)
    _, _, ms, _ = entries(SRC.read_text())
    for i, m in enumerate(ms, 1):
        tip, g, h, dirs = m.groups()
        strokes = re.findall(r"'([^']*)'", h)
        out = (f'tip: {tip}\n' if tip else '') + (f'dirs: {dirs}\n' if dirs else '') + 'h: ' + ' | '.join(strokes) + '\n' + g + '\n'
        (d / f'{i:02}.txt').write_text(out)
    print(len(ms), 'levels dumped')

def render(path):
    tip = dirs = h = None; rows = []
    for line in path.read_text().splitlines():
        if line.startswith('tip:'): tip = line[4:].strip()
        elif line.startswith('dirs:'): dirs = line[5:].strip()
        elif line.startswith('h:'): h = [s.strip() for s in line[2:].split('|')]
        elif line.strip(): rows.append(line.rstrip())
    assert len(rows) == 32 and all(len(r) == 18 for r in rows), f'{path.name}: need 32 rows of 18, got {len(rows)} {[len(r) for r in rows if len(r) != 18]}'
    assert h, path.name + ': no h line'
    return '{ ' + (f"tip: '{tip}', " if tip else '') + 'g: `\n' + '\n'.join(rows) + '`, h: [' + ', '.join(f"'{s}'" for s in h) + ']' + (f", dirs: '{dirs}'" if dirs else '') + ' },'

def load(d):
    text = SRC.read_text(); start, end, ms, body = entries(text)
    new = body
    for p in sorted(pathlib.Path(d).glob('*.txt'), key=lambda p: -int(p.stem)):
        m = ms[int(p.stem) - 1]; new = new[:m.start()] + render(p) + new[m.end():]
    SRC.write_text(text[:start] + new + text[end:]); print('loaded', len(list(pathlib.Path(d).glob('*.txt'))), 'files')

{'dump': dump, 'load': load}[sys.argv[1]](sys.argv[2])
