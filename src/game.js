// One level: builds it from its text map, runs the physics and the rules, keeps undo snapshots.
import * as THREE from 'three';
import { World, Chain } from 'planck';
import { COLS, ROWS, CELL, CORE_W, CORE_H, RES, GRAVITY, STEP, CAT, GERM_R, PLAYER_R, BABY_R, GROW, EDGE, PLANE_Z, DEPTH } from './config.js';
import { Field, Terrain } from './terrain.js';
import { Blob, Germ } from './chars.js';
import { Crate, Boulder, Plank, Cross, Spike, Bomb, Bricks, Lava, Laser, Fan, Pipe, Hive, Bee } from './props.js';
import { R } from './render.js';
import { clamp } from './ent.js';

const SOLID = '#X%~';
const cx = c => c * CELL + CELL / 2, cy = r => CORE_H - (r * CELL + CELL / 2);
export const cellToWorld = (c, r) => ({ x: cx(c), y: cy(r) });

export function parseLevel(lv) {
  const rows = lv.g.split('\n').filter(l => l.length).map(l => l.padEnd(COLS, ' ').slice(0, COLS));
  if (rows.length !== ROWS) throw new Error('level rows ' + rows.length);
  return rows;
}

export class Game {
  constructor(hooks = {}) { this.hooks = hooks; this.group = new THREE.Group(); R.level.add(this.group); this.world = null; }

  load(lv, opts = {}) {
    this.dispose();
    const rows = parseLevel(lv), ch = (c, r) => rows[clamp(r, 0, ROWS - 1)][clamp(c, 0, COLS - 1)];
    this.lv = lv; this.rows = rows; this.skin = opts.skin; this.demo = !!opts.demo;
    this.ents = []; this.groupSeq = 0; this.t = 0; this.state = 'play'; this.endT = 0; this.cause = null; this.acc = 0;
    this.stroke = null; this.colT = 0; this.undoStack = opts.undo || []; this.seed = 12345; this.hintStep = 0;
    this.world = new World({ gravity: { x: 0, y: GRAVITY } });
    this.ground = this.world.createBody();
    // main.js always passes FIELD_VIEW, so every screen gets the same field (wide enough for iPad mini landscape)
    const v = opts.view || { x0: -0.5, x1: CORE_W + 0.5, y0: -0.5, y1: CORE_H + 0.5 };
    const X0 = Math.floor(clamp(v.x0 - 0.4, -20, -0.6) / RES) * RES, X1 = Math.ceil(clamp(v.x1 + 0.4, CORE_W + 0.6, CORE_W + 20) / RES) * RES; // 20: the home screen on iPad mini landscape is the widest view
    const Y0 = Math.floor(clamp(v.y0 - 0.4, -10, -0.6) / RES) * RES, Y1 = Math.ceil(clamp(v.y1 + 0.4, CORE_H + 0.6, CORE_H + 5) / RES) * RES;
    const nx = Math.round((X1 - X0) / RES) + 1, ny = Math.round((Y1 - Y0) / RES) + 1;
    this.bounds = { x0: X0, y0: Y0, x1: X0 + (nx - 1) * RES, y1: Y0 + (ny - 1) * RES };
    const sand = new Field(X0, Y0, nx, ny), rock = new Field(X0, Y0, nx, ny), back = new Field(X0, Y0, nx, ny);
    // sky: open cells above the first solid cell of their column; below that there is a cave wall
    const sky = rows.map(r => [...r].map(() => false));
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS && !SOLID.includes(rows[r][c]); r++) sky[r][c] = true;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = X0 + i * RES, y = Y0 + j * RES, c = Math.floor(x / CELL), r = Math.floor((CORE_H - y) / CELL), k = j * nx + i, q = ch(c, r);
      sand.v[k] = q === '#' ? 1 : 0; rock.v[k] = q === 'X' ? 1 : 0; back.v[k] = sky[clamp(r, 0, ROWS - 1)][clamp(c, 0, COLS - 1)] ? 0 : 1;
    }
    sand.blur(2, 2); rock.blur(2, 2); back.blur(2, 2);
    this.sandF = sand;
    // things in the map, row by row so the order never changes
    const dirs = [...(lv.dirs || [])], pipes = { in: [], out: [] }, bricks = [], lava = [];
    const dirOf = (c, r) => {
      const d = dirs.length ? { u: [0, 1], d: [0, -1], l: [-1, 0], r: [1, 0] }[dirs.shift()] : null;
      if (d) return d;
      for (const [dc, dr, d2] of [[0, 1, [0, 1]], [-1, 0, [1, 0]], [1, 0, [-1, 0]], [0, -1, [0, -1]]]) if ('#X%'.includes(ch(c + dc, r + dr))) return d2;
      return [0, 1];
    };
    this.players = []; this.germs = []; this.babies = []; this.bees = []; this.lasers = []; this.fans = []; this.pipes = []; this.bombs = []; this.props = []; this.spikes = [];
    const seen = rows.map(r => [...r].map(() => false));
    const run = (c, r, set) => { let e = c; while (e + 1 < COLS && set.includes(rows[r][e + 1])) e++; for (let k = c; k <= e; k++) seen[r][k] = true; return e; };
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      if (seen[r][c]) continue;
      const q = rows[r][c], x = cx(c), y = cy(r);
      if (q in PLAYER_R) { this.carve(x, y, x, y, PLAYER_R[q] + 0.1); this.players.push(new Blob(this, x, y, PLAYER_R[q], 'player')); }
      else if (q === 'n') { this.carve(x, y, x, y, BABY_R + 0.1); this.babies.push(new Blob(this, x, y, BABY_R, 'baby')); }
      else if (q in GERM_R) { this.carve(x, y, x, y, GERM_R[q] + 0.08); this.germs.push(new Germ(this, x, y, GERM_R[q])); }
      else if (q === 'C') { this.carve(x, y, x, y, 0.62); this.props.push(new Crate(this, x, y)); }
      else if (q === 'O') { this.carve(x, y, x, y, 0.55); this.props.push(new Boulder(this, x, y)); }
      else if (q === 'B') { this.carve(x, y, x, y, 0.4); const b = new Bomb(this, x, y); this.bombs.push(b); this.props.push(b); }
      else if (q === '*') { this.carve(x, y, x, y, 0.42); this.spikes.push(new Spike(this, x, y)); }
      else if (q === 'L' || q === 'R') { this.carve(x, y, x, y, 0.36); this.lasers.push(new Laser(this, x, y, dirOf(c, r), q === 'R')); }
      else if (q === 'F') { this.carve(x, y, x, y, 0.5); this.fans.push(new Fan(this, x, y, dirOf(c, r))); }
      else if (q === 'I' || q === 'U') { this.carve(x, y, x, y, 0.5); const k = q === 'I' ? 'in' : 'out', p = new Pipe(this, x, y, dirOf(c, r), k, pipes[k].length); pipes[k].push(p); this.pipes.push(p); }
      else if (q === 'h') {
        this.carve(x, y, x, y, 0.5); new Hive(this, x, y);
        for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + 0.5; this.bees.push(new Bee(this, x + Math.cos(a) * 0.62, y + Math.sin(a) * 0.62)); }
      }
      else if (q === '=' || q === '-' || q === '+' || q === 'x') {
        const set = q === 'x' ? 'x' : q === '=' ? '=' : '-+', e = run(c, r, set), x0 = cx(c) - 0.25, x1 = cx(e) + 0.25, mx = (x0 + x1) / 2, len = x1 - x0;
        this.carve(x0 + 0.15, y, x1 - 0.15, y, 0.3);
        if (q === 'x') { this.carve(mx, y, mx, y, len / 2 + 0.1); this.props.push(new Cross(this, mx, y, len)); }
        else {
          const pc = rows[r].slice(c, e + 1).indexOf('+');
          this.props.push(new Plank(this, mx, y, len, set === '-+' && pc >= 0 ? { x: cx(c + pc), y } : null));
        }
      }
      else if (q === '|') { let e = r; while (e + 1 < ROWS && rows[e + 1][c] === '|') e++; for (let k = r; k <= e; k++) seen[k][c] = true; const y0 = cy(e) - 0.25, y1 = cy(r) + 0.25; this.carve(x, y0 + 0.15, x, y1 - 0.15, 0.3); const p = new Plank(this, x, (y0 + y1) / 2, y1 - y0, null); p.body.setTransform(p.body.getPosition(), Math.PI / 2); this.props.push(p); }
      else if (q === '%') bricks.push([x, y]);
      else if (q === '~') lava.push([c, r]);
    }
    if (bricks.length) this.bricks = new Bricks(this, bricks);
    if (lava.length) this.lava = new Lava(this, this.lavaRects(lava));
    pipes.in.forEach((p, k) => { p.other = pipes.out[k] || null; });
    // the world's edge
    const b = this.bounds;
    this.ground.createFixture({ shape: new Chain([{ x: b.x0, y: b.y0 }, { x: b.x1, y: b.y0 }, { x: b.x1, y: b.y1 + 3 }, { x: b.x0, y: b.y1 + 3 }], true), friction: 0.6, filterCategoryBits: CAT.TERRAIN, userData: 'edge' });
    this.terrain = new Terrain(sand, rock, back, this.ground, opts.mats, this.group);
    this.frame();
    this.world.on('begin-contact', (c) => {
      const a = c.getFixtureA().getUserData(), b2 = c.getFixtureB().getUserData();
      for (const [x, y] of [[a, b2], [b2, a]]) if (x instanceof Bomb && x.armed && y !== 'sand') x.hit = true;
    });
    this.hints = (lv.h || []).map(s => s.trim().split(/\s+/).map(p => { const [c, r] = p.split(',').map(Number); return cellToWorld(c, r); }));
    if (opts.snap) this.restore(opts.snap);
  }
  lavaRects(cells) {
    const b = this.bounds, rects = [];
    const byRow = new Map(); for (const [c, r] of cells) { if (!byRow.has(r)) byRow.set(r, []); byRow.get(r).push(c); }
    for (const [r, cs] of byRow) {
      cs.sort((a, b2) => a - b2);
      for (let i = 0; i < cs.length;) { let e = i; while (e + 1 < cs.length && cs[e + 1] === cs[e] + 1) e++; rects.push({ c0: cs[i], c1: cs[e], r0: r, r1: r }); i = e + 1; }
    }
    rects.sort((a, b2) => a.c0 - b2.c0 || a.r0 - b2.r0);
    const out = [];
    for (const q of rects) { const p = out.find(o => o.c0 === q.c0 && o.c1 === q.c1 && o.r1 === q.r0 - 1); if (p) p.r1 = q.r1; else out.push({ ...q }); }
    return out.map(q => ({
      x0: q.c0 === 0 ? b.x0 : q.c0 * CELL, x1: q.c1 === COLS - 1 ? b.x1 : (q.c1 + 1) * CELL,
      y0: q.r1 === ROWS - 1 ? b.y0 : CORE_H - (q.r1 + 1) * CELL, y1: CORE_H - q.r0 * CELL,
    }));
  }
  // stone frame outside the field, for screens wider than the level was built for (turning the iPad)
  frame() {
    const b = this.bounds, m = new THREE.MeshStandardMaterial({ color: '#2b2622', roughness: 1 }), W = 60;
    for (const [x, y, w, h] of [[b.x0 - W / 2, (b.y0 + b.y1) / 2, W, 200], [b.x1 + W / 2, (b.y0 + b.y1) / 2, W, 200], [(b.x0 + b.x1) / 2, b.y0 - W / 2, b.x1 - b.x0, W]]) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, DEPTH + 0.3), m); box.position.set(x, y, -DEPTH / 2 + 0.15); this.group.add(box);
    }
  }
  carve(ax, ay, bx, by, r) {
    const f = this.sandF, { nx, ny, x0, y0, v } = f, pad = r + 0.12;
    const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - pad - x0) / RES)), i1 = Math.min(nx - 1, Math.ceil((Math.max(ax, bx) + pad - x0) / RES));
    const j0 = Math.max(0, Math.floor((Math.min(ay, by) - pad - y0) / RES)), j1 = Math.min(ny - 1, Math.ceil((Math.max(ay, by) + pad - y0) / RES));
    const dx = bx - ax, dy = by - ay, ll = dx * dx + dy * dy || 1e-9;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = x0 + i * RES, py = y0 + j * RES, t = clamp(((px - ax) * dx + (py - ay) * dy) / ll, 0, 1), d = Math.hypot(px - ax - dx * t, py - ay - dy * t);
      const s = clamp((d - r + 0.08) / 0.16, 0, 1), k = j * nx + i; v[k] = Math.min(v[k], s * s * (3 - 2 * s));
    }
  }
  dispose() {
    if (!this.world) return;
    this.terrain?.dispose();
    this.group.traverse(o => { if (o.geometry && !o.geometry.userData?.shared) o.geometry.dispose(); });
    this.group.clear(); R.fx.clear(); R.glow.clear();
    this.world = null; this.ents = []; this.bricks = this.lava = null;
  }

  rand() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
  sfx(name, v) { this.hooks.sfx?.(name, v); }
  alivePlayers() { return this.players.filter(p => p.alive); }
  // true when no sand, rock or wall lies on the straight line from a to b
  clear(a, b) {
    let hit = false;
    this.world.rayCast(a, b, f => { if (f.getFilterCategoryBits() & CAT.TERRAIN) { hit = true; return 0; } return -1; });
    return !hit;
  }
  living() { return [...this.players, ...this.babies, ...this.germs, ...this.bees].filter(e => e.alive && !e.transit); }
  travellers() { return [...this.players, ...this.babies, ...this.germs, ...this.bombs].filter(e => e.alive); }
  windTargets() { return [...this.players, ...this.babies, ...this.germs, ...this.props].filter(e => e.alive && !e.transit && e.push && !e.blockWind); }
  nearestPlayer(c) { let best = null, bd = 1e9; for (const p of this.players) if (p.alive && !p.transit) { const q = p.center(), d = Math.hypot(q.x - c.x, q.y - c.y); if (d < bd) { bd = d; best = p; } } return best; }
  maxR() { return Math.max(0.3, ...this.alivePlayers().map(p => p.R)); }
  brush() { return clamp(0.05 + 0.95 * this.maxR(), 0.48, 0.95); } // tunnel a bit wider than the biggest Bobo

  // ---------- input ----------
  strokeStart(x, y) {
    if (this.state !== 'play' || this.demo) return false;
    this.undoStack.push(this.snapshot()); if (this.undoStack.length > 20) this.undoStack.shift();
    // A line a child starts on Bobo's upper half is lowered to his middle for the whole stroke: dug where the finger is,
    // its floor would sit above his bottom (or above a germ pocket beside him) and he could not climb out.
    const p = this.players.find(p => p.alive && !p.transit && Math.hypot(p.center().x - x, p.center().y - y) < p.R + 0.25);
    // A line that climbs from Bobo (to a fan, a pipe…) goes back to the finger once it is 1 unit above where it started.
    this.stroke = { x, y, y0: y, oy: p ? Math.min(0, p.center().y - y) : 0 };
    this.stroke.y = this.lift(y); this.digTo(x, this.stroke.y); return true;
  }
  lift(y) { const s = this.stroke; return y + s.oy * clamp(s.y0 + 1 - y, 0, 1); }
  strokeMove(x, y) { if (this.stroke) this.digTo(x, this.lift(y)); }
  strokeEnd() { if (!this.stroke) return; this.stroke = null; this.terrain.rebuild(true); }
  digTo(x, y) {
    const s = this.stroke, r = this.brush(), d = Math.hypot(x - s.x, y - s.y), n = Math.max(1, Math.ceil(d / 0.12));
    let gone = 0, px = s.x, py = s.y;
    for (let k = 1; k <= n; k++) { const qx = s.x + (x - s.x) * k / n, qy = s.y + (y - s.y) * k / n; gone += this.terrain.dig(px, py, qx, qy, r); px = qx; py = qy; }
    if (d === 0) gone += this.terrain.dig(x, y, x, y, r);
    s.x = x; s.y = y;
    if (gone > 0.002) {
      const t = this.lv && this.hooks.dust; t?.(x, y, gone);
    }
  }

  // ---------- simulation ----------
  update(dt) {
    this.acc += Math.min(dt, 0.1); let n = 0;
    while (this.acc >= STEP && n < 10) { this.acc -= STEP; this.stepOnce(); n++; }
    if (n === 10) this.acc = 0;
  }
  stepOnce() {
    const dt = STEP; this.t += dt;
    if (this.stroke) { this.colT += dt; if (this.colT > 0.08) { this.colT = 0; this.terrain.rebuild(true); } }
    for (const e of this.ents) if (e.alive) e.step(dt);
    if (this.tilt) for (const p of this.players) if (p.alive && !p.transit) p.push(this.tilt, 0);
    this.world.step(dt, 8, 3);
    this.rules(dt);
  }
  rules(dt) {
    const players = this.players.filter(p => p.alive && !p.transit), germs = this.germs.filter(q => q.alive && !q.transit);
    const mr = this.maxR();
    for (const p of players) {
      if (!p.alive) continue;
      for (const q of germs) {
        if (!q.alive || !p.alive) continue;
        const gc = q.center();
        if (p.touches(gc, q.r)) {
          if (q.r < p.R * EDGE) this.eat(p, q);
          else if (q.r * EDGE > p.R) this.germEats(q, p);
        } else if (q.r < p.R * EDGE && p.touches(gc, q.r + 0.35) && this.clear(gc, p.center())) {
          // hungry Bobo slurps a small germ that is close with nothing solid between them
          const c = p.center(), d = Math.hypot(c.x - gc.x, c.y - gc.y) || 1, m = q.body.getMass();
          q.body.applyForceToCenter({ x: (c.x - gc.x) / d * 22 * m, y: (c.y - gc.y) / d * 22 * m - GRAVITY * m * 0.6 });
          if (p.mood === 'idle') { p.mood = 'drool'; p.moodT = 0.4; }
        }
      }
      for (const o of players) {
        if (o === p || !o.alive || !p.alive) continue;
        if (p.touchesBlob(o)) this.merge(p, o);
      }
    }
    for (const b of this.babies) {
      if (!b.alive || b.transit) continue;
      for (const q of germs) if (q.alive) { if (b.touches(q.center(), q.r)) { q.grow(GROW * b.R * b.R); q.mood = 'laugh'; q.moodT = 1.5; b.kill(); b.suck = { t: 0, to: () => q.alive ? q.center() : b.last }; this.sfx('gulp'); this.lose('baby'); break; } }
    }
    // hazards
    for (const e of this.living()) {
      const c = e.center(), r = e.reach(c);
      if (this.lava?.inside(c.x, c.y, r)) { this.hurt(e, 'lava'); continue; }
      for (const s of this.spikes) if (e.touches ? e.touches(s, s.r) : Math.hypot(c.x - s.x, c.y - s.y) < r + s.r + 0.03) { this.hurt(e, 'spike'); break; }
    }
    for (const bee of this.bees) {
      if (!bee.alive) continue; const c = bee.center();
      for (const v of [...players, ...this.babies]) if (v.alive && !v.transit && v.touches(c, 0.12)) this.hurt(v, 'bee');
    }
    // looks and moods
    for (const q of this.germs) if (q.alive) q.danger += ((q.r > mr * EDGE ? 1 : 0) - q.danger) * Math.min(1, dt * 6);
    if (this.state === 'play' && this.germs.every(q => !q.alive) && this.cause === null && players.length) this.win();
    if (this.endT > 0) { this.endT -= dt; if (this.endT <= 0) this.hooks.end?.(this.state, this.cause); }
  }
  eat(p, q) {
    q.kill(); q.suck = { t: 0, to: () => p.alive ? p.mouth?.() || p.center() : q.last };
    p.grow(GROW * q.r * q.r, 0.28); p.mood = 'chew'; p.moodT = 0.7;
    this.sfx('gulp');
    R.glow.add(q.last.x, q.last.y, PLANE_Z + 0.6, 1.4, '#9effe0', 0.35, 1.6);
  }
  germEats(q, p) {
    p.kill(); p.suck = { t: 0, to: () => q.alive ? q.center() : p.last };
    q.grow(GROW * p.R * p.R); q.mood = 'laugh'; q.moodT = 2;
    this.sfx('gulp'); this.lose('eaten');
  }
  merge(a, b) {
    const [big, small] = a.R >= b.R ? [a, b] : [b, a];
    small.kill(); small.suck = { t: 0, to: () => big.alive ? big.center() : small.last };
    big.grow(small.R * small.R * 1.05, 0.25); big.mood = 'happy'; big.moodT = 0.8;
    this.sfx('merge'); R.glow.add(small.last.x, small.last.y, PLANE_Z + 0.6, 2, '#d8b8ff', 0.4, 1.8);
  }
  hurt(e, cause) {
    if (!e.alive) return;
    e.kill();
    const c = e.last || e.center(), base = e instanceof Germ ? ['#25c7a5', '#bff5e8', '#178a74'] : e instanceof Bee ? ['#ffd23a', '#262a36'] : e.kind === 'baby' ? ['#ff8cc6', '#ffd1e8'] : [e.mat?.color.getStyle() || '#8a4dff', '#d9c2ff', '#ffffff'];
    if (cause === 'lava') { R.fx.burst(c.x, c.y, PLANE_Z + 0.3, 16, 3, 0.12, ['#ffb347', '#ff6a00', '#555555'], 1.2, -0.3); this.sfx('sizzle'); }
    else if (cause === 'laser') { R.fx.burst(c.x, c.y, PLANE_Z + 0.3, 18, 5, 0.09, ['#ff3048', '#ffd0d0', ...base], 0.9); this.sfx('zap'); }
    else { R.fx.burst(c.x, c.y, PLANE_Z + 0.3, 22, 6, 0.11, base, 1.0); this.sfx('pop'); }
    R.glow.add(c.x, c.y, PLANE_Z + 0.6, 2.2, cause === 'lava' ? '#ff8a30' : '#ffffff', 0.3, 1.5);
    if (e instanceof Bee) return;
    if (e.obj) e.obj.visible = false; if (e.shadow) e.shadow.visible = false;
    this.lose(e instanceof Germ ? 'germ' : e.kind === 'baby' ? 'baby' : cause);
  }
  explode(bomb) {
    if (!bomb.alive) return;
    const c = bomb.center(); bomb.vanish();
    const RAD = 1.5;
    this.terrain.dig(c.x, c.y, c.x, c.y, 1.25); this.terrain.rebuild(true);
    this.bricks?.blast(c.x, c.y, RAD + 0.3); // bricks break a little further than the blast hurts
    for (const e of this.living()) { const q = e.center(); if (Math.hypot(q.x - c.x, q.y - c.y) < RAD + e.reach(q) * 0.3) this.hurt(e, 'bomb'); }
    for (const p of this.props) if (p.alive && p !== bomb) {
      const q = p.center(), d = Math.hypot(q.x - c.x, q.y - c.y);
      if (p instanceof Bomb && d < RAD + 0.2) { p.ignite(); p.fuse = 0.15; continue; }
      if (p instanceof Crate && d < RAD) { p.smash(['#c98a4b', '#7a4a22', '#e0b07a']); continue; }
      if (d < 3.2) { const k = (1 - d / 3.2) * 9 * p.body.getMass(); p.body.applyLinearImpulse({ x: (q.x - c.x) / (d || 1) * k, y: (q.y - c.y) / (d || 1) * k + k * 0.3 }, p.body.getWorldCenter(), true); }
    }
    R.fx.burst(c.x, c.y, PLANE_Z + 0.5, 30, 8, 0.14, ['#ffb347', '#ff5a1f', '#ffe08a', '#4a4a4a'], 1.0, 0.6);
    R.fx.burst(c.x, c.y, PLANE_Z + 0.3, 16, 3, 0.22, ['#6b6b6b', '#8a8a8a', '#4d4d4d'], 1.6, -0.15);
    R.glow.add(c.x, c.y, PLANE_Z + 0.8, 5, '#ffc06a', 0.45, 1.5); R.glow.add(c.x, c.y, PLANE_Z + 0.9, 2.5, '#ffffff', 0.2, 1.3);
    R.shake = Math.max(R.shake, 1); this.sfx('boom');
  }
  win() { this.state = 'won'; this.endT = 1.9; for (const p of this.alivePlayers()) { p.mood = 'happy'; p.moodT = 99; } for (const b of this.babies) if (b.alive) { b.mood = 'happy'; b.moodT = 99; } this.sfx('win'); }
  lose(cause) { if (this.state !== 'play') return; this.state = 'lost'; this.cause = cause; this.endT = 1.3; this.stroke = null; for (const p of this.alivePlayers()) { p.mood = 'scared'; p.moodT = 99; } this.sfx('lose'); }

  // ---------- undo ----------
  snapshot() { return { t: this.t, seed: this.seed, sand: this.terrain.sand.v.slice(), ents: this.ents.map(e => e.save()), hint: this.hintStep }; }
  restore(s) {
    this.terrain.sand.v.set(s.sand); this.terrain.markDirty(0, 0, this.terrain.sand.nx, this.terrain.sand.ny); this.terrain.rebuild(true);
    this.ents.forEach((e, i) => e.load(s.ents[i])); this.t = s.t; this.seed = s.seed; this.hintStep = s.hint;
  }

  // ---------- looks (once per drawn frame) ----------
  sync(dt) {
    this.terrain.rebuild(false);
    const germs = this.germs.filter(q => q.alive);
    for (const p of [...this.players, ...this.babies]) {
      if (!p.alive) continue;
      p.moodT = (p.moodT || 0) - dt;
      const c = p.center(); let near = null, nd = 1e9;
      for (const q of germs) { const g = q.center(), d = Math.hypot(g.x - c.x, g.y - c.y) - q.r - p.R; if (d < nd) { nd = d; near = q; } }
      if (near) { const g = near.center(), l = Math.hypot(g.x - c.x, g.y - c.y) || 1; p.look = [(g.x - c.x) / l, (g.y - c.y) / l]; } else p.look = [0, -0.2];
      if (p.moodT <= 0) p.mood = !near || nd > 2.2 ? 'idle' : p.kind === 'baby' || near.r > p.R * EDGE ? 'scared' : 'drool';
    }
    for (const q of germs) {
      q.moodT = (q.moodT || 0) - dt;
      const g = q.center(), p = this.nearestPlayer(g) || this.babies.find(b => b.alive);
      if (p) { const c = p.center(), l = Math.hypot(c.x - g.x, c.y - g.y) || 1; q.look = [(c.x - g.x) / l, (c.y - g.y) / l]; if (q.moodT <= 0) q.mood = q.danger < 0.5 && l < 2.6 ? 'scared' : 'idle'; }
    }
    for (const e of this.ents) e.sync(dt);
  }
  hintDone(k) {
    const pts = this.hints[k]; if (!pts) return true;
    let n = 0, done = 0;
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], m = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 0.3)); for (let s = 0; s < m; s++) { const x = a.x + (b.x - a.x) * s / m, y = a.y + (b.y - a.y) * s / m; n++; if (!this.terrain.isSolid(x, y)) done++; } }
    return done >= n * 0.85;
  }
  settled() {
    for (const e of [...this.players, ...this.germs, ...this.babies, ...this.props]) if (e.alive && !e.transit && e.velocity) { const v = e.velocity(); if (Math.hypot(v.x, v.y) > 0.12) return false; }
    for (const e of this.props) if (e.alive && e.body) { const v = e.body.getLinearVelocity(); if (Math.hypot(v.x, v.y) > 0.12 || Math.abs(e.body.getAngularVelocity()) > 0.15) return false; }
    return !this.pipes.some(p => p.queue.length);
  }
}
