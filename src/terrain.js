// Sand and stone as scalar fields on a 0.1 grid. Marching squares turns them into a 3D mesh
// (front face plus walls going back) and into chain colliders. Digging lowers the sand field.
import * as THREE from 'three';
import { Chain } from 'planck';
import { RES, DEPTH, ROCK_Z, CAT } from './config.js';

const T = 0.5, CH = 16;

export class Field {
  constructor(x0, y0, nx, ny) { Object.assign(this, { x0, y0, nx, ny }); this.v = new Float32Array(nx * ny); }
  at(x, y) {
    const fx = (x - this.x0) / RES, fy = (y - this.y0) / RES, i = Math.floor(fx), j = Math.floor(fy);
    if (i < 0 || j < 0 || i >= this.nx - 1 || j >= this.ny - 1) return 0;
    const tx = fx - i, ty = fy - j, v = this.v, n = this.nx, k = j * n + i;
    return (v[k] * (1 - tx) + v[k + 1] * tx) * (1 - ty) + (v[k + n] * (1 - tx) + v[k + n + 1] * tx) * ty;
  }
  blur(r, passes) {
    const { nx, ny } = this, a = this.v, b = new Float32Array(a.length), w = 2 * r + 1;
    for (let p = 0; p < passes; p++) {
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        let s = 0; for (let k = -r; k <= r; k++) s += a[j * nx + Math.min(nx - 1, Math.max(0, i + k))];
        b[j * nx + i] = s / w;
      }
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        let s = 0; for (let k = -r; k <= r; k++) s += b[Math.min(ny - 1, Math.max(0, j + k)) * nx + i];
        a[j * nx + i] = s / w;
      }
    }
  }
}

// Marching squares over cells [i0,i1) x [j0,j1). Returns triangles for the face at zTop, wall quads down
// to zBot (if walls) and the contour segments [ax,ay,bx,by,keyA,keyB] with the solid side on the left.
function march(f, i0, j0, i1, j1, zTop, zBot, walls) {
  const P = [], N = [], C = [], U = [], S = [];
  const { v, nx, x0, y0 } = f, uvs = 0.22;
  const X = i => x0 + i * RES, Y = j => y0 + j * RES;
  const hx = (i, j) => { const a = v[j * nx + i], b = v[j * nx + i + 1]; return x0 + (i + (T - a) / (b - a)) * RES; };
  const vy = (i, j) => { const a = v[j * nx + i], b = v[(j + 1) * nx + i]; return y0 + (j + (T - a) / (b - a)) * RES; };
  const face = (pts) => {
    for (let k = 1; k < pts.length - 1; k++) for (const p of [pts[0], pts[k], pts[k + 1]]) {
      P.push(p[0], p[1], zTop); N.push(0, 0, 1); C.push(1, 1, 1); U.push(p[0] * uvs, p[1] * uvs);
    }
  };
  const cut = (a, b) => {
    S.push([a[0], a[1], b[0], b[1], a[2], b[2]]);
    if (!walls) return;
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nxn = dy / l, nyn = -dx / l;
    const tl = Math.hypot(nxn, nyn, 0.6);
    const A0 = [a[0], a[1], zTop], B0 = [b[0], b[1], zTop], A1 = [a[0], a[1], zBot], B1 = [b[0], b[1], zBot];
    const put = (p, top) => {
      P.push(p[0], p[1], p[2]);
      if (top) N.push(nxn / tl, nyn / tl, 0.6 / tl); else N.push(nxn, nyn, 0);
      const c = top ? 1 : 0.42; C.push(c, c, c);
      U.push((p[0] + p[1]) * uvs, p[2] * uvs * 1.6);
    };
    put(A0, 1); put(A1, 0); put(B1, 0); put(A0, 1); put(B1, 0); put(B0, 1);
  };
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const a0 = v[j * nx + i], a1 = v[j * nx + i + 1], a2 = v[(j + 1) * nx + i + 1], a3 = v[(j + 1) * nx + i];
    const m = (a0 > T) | (a1 > T) << 1 | (a2 > T) << 2 | (a3 > T) << 3;
    if (!m) continue;
    const c = [[X(i), Y(j)], [X(i + 1), Y(j)], [X(i + 1), Y(j + 1)], [X(i), Y(j + 1)]];
    if (m === 15) { face([c[0], c[1], c[2], c[3]]); continue; }
    const key = (h, ii, jj) => (jj * nx + ii) * 2 + h;
    const e = [() => [hx(i, j), Y(j), key(0, i, j)], () => [X(i + 1), vy(i + 1, j), key(1, i + 1, j)],
      () => [hx(i, j + 1), Y(j + 1), key(0, i, j + 1)], () => [X(i), vy(i, j), key(1, i, j)]];
    const ins = [a0 > T, a1 > T, a2 > T, a3 > T];
    if ((m === 5 || m === 10) && (a0 + a1 + a2 + a3) / 4 <= T) { // saddle with the middle empty: two corners
      for (const k of m === 5 ? [0, 2] : [1, 3]) {
        const ex = e[k](), en = e[(k + 3) % 4]();
        face([c[k], ex, en]); cut(ex, en);
      }
      continue;
    }
    const seq = [];
    for (let k = 0; k < 4; k++) {
      if (ins[k]) seq.push(c[k]);
      if (ins[k] !== ins[(k + 1) % 4]) { const p = e[k](); p.exit = ins[k]; seq.push(p); }
    }
    face(seq);
    for (let k = 0; k < seq.length; k++) if (seq[k].exit) cut(seq[k], seq[(k + 1) % seq.length]);
  }
  return { P, N, C, U, S };
}

// Join segments into polylines and thin them for the physics engine.
function chains(segs) {
  const byStart = new Map(); for (const s of segs) byStart.set(s[4], s);
  const ends = new Set(segs.map(s => s[5])), used = new Set(), out = [];
  const run = (s0) => {
    const pts = [[s0[0], s0[1]]]; let s = s0, loop = false;
    while (s && !used.has(s)) { used.add(s); pts.push([s[2], s[3]]); const n = byStart.get(s[5]); if (n === s0) loop = true; s = n; }
    if (loop) pts.pop();
    out.push({ pts: simplify(pts, loop), loop });
  };
  for (const s of segs) if (!ends.has(s[4]) && !used.has(s)) run(s);
  for (const s of segs) if (!used.has(s)) run(s);
  return out.filter(c => c.pts.length >= (c.loop ? 3 : 2));
}
function simplify(pts, loop) {
  const eps = 0.012, keep = new Uint8Array(pts.length);
  const dp = (a, b) => {
    let md = 0, mi = -1; const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1e-9;
    for (let k = a + 1; k < b; k++) { const d = Math.abs((pts[k][0] - ax) * dy - (pts[k][1] - ay) * dx) / l; if (d > md) { md = d; mi = k; } }
    if (md > eps) { keep[mi] = 1; dp(a, mi); dp(mi, b); }
  };
  keep[0] = keep[pts.length - 1] = 1;
  if (loop && pts.length > 3) { const h = pts.length >> 1; keep[h] = 1; dp(0, h); dp(h, pts.length - 1); } else dp(0, pts.length - 1);
  const out = [];
  for (let k = 0; k < pts.length; k++) if (keep[k]) {
    const p = pts[k], q = out[out.length - 1];
    if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.02) out.push(p);
  }
  if (loop && out.length > 2) { const a = out[0], b = out[out.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) <= 0.02) out.pop(); }
  return out;
}

function geometry(m) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(m.P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(m.N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(m.C, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(m.U, 2));
  return g;
}

export class Terrain {
  // sand, rock, back: Fields on the same grid. ground: the static planck body.
  constructor(sand, rock, back, ground, mats, group) {
    Object.assign(this, { sand, rock, back, ground, mats, group });
    const { nx, ny } = sand;
    this.cw = Math.ceil((nx - 1) / CH); this.chh = Math.ceil((ny - 1) / CH);
    this.chunks = [];
    for (let cj = 0; cj < this.chh; cj++) for (let ci = 0; ci < this.cw; ci++) {
      const ch = { i0: ci * CH, j0: cj * CH, i1: Math.min(nx - 1, (ci + 1) * CH), j1: Math.min(ny - 1, (cj + 1) * CH), mesh: null, fix: [], dirty: true, cdirty: true };
      this.chunks.push(ch);
      const r = march(rock, ch.i0, ch.j0, ch.i1, ch.j1, ROCK_Z, -DEPTH, true);
      if (r.P.length) group.add(new THREE.Mesh(geometry(r), mats.rock));
      for (const c of chains(r.S)) ground.createFixture({ shape: new Chain(c.pts.map(p => ({ x: p[0], y: p[1] })), c.loop), friction: 0.7, filterCategoryBits: CAT.TERRAIN, userData: 'rock' });
    }
    const b = march(back, 0, 0, nx - 1, ny - 1, -DEPTH, -DEPTH, false);
    if (b.P.length) group.add(new THREE.Mesh(geometry(b), mats.back));
    this.rebuild(true);
  }
  // Dig a capsule from a to b. Returns how much sand was removed (for sound and dust).
  dig(ax, ay, bx, by, r) {
    const f = this.sand, { nx, ny, x0, y0, v } = f, rv = this.rock.v, pad = r + 0.12;
    const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - pad - x0) / RES)), i1 = Math.min(nx - 1, Math.ceil((Math.max(ax, bx) + pad - x0) / RES));
    const j0 = Math.max(0, Math.floor((Math.min(ay, by) - pad - y0) / RES)), j1 = Math.min(ny - 1, Math.ceil((Math.max(ay, by) + pad - y0) / RES));
    const dx = bx - ax, dy = by - ay, ll = dx * dx + dy * dy || 1e-9;
    let gone = 0, ci0 = 1e9, ci1 = -1, cj0 = 1e9, cj1 = -1;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const k = j * nx + i; if (v[k] <= 0.001 || rv[k] > T) continue;
      const px = x0 + i * RES, py = y0 + j * RES, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / ll));
      const d = Math.hypot(px - ax - dx * t, py - ay - dy * t);
      const s = Math.max(0, Math.min(1, (d - r + 0.08) / 0.16)), nv = s * s * (3 - 2 * s);
      if (nv < v[k]) { gone += v[k] - nv; v[k] = nv; ci0 = Math.min(ci0, i); ci1 = Math.max(ci1, i); cj0 = Math.min(cj0, j); cj1 = Math.max(cj1, j); }
    }
    if (ci1 >= 0) this.markDirty(ci0, cj0, ci1, cj1);
    return gone * RES * RES;
  }
  markDirty(i0, j0, i1, j1) {
    for (let cj = Math.max(0, Math.floor((j0 - 1) / CH)); cj <= Math.min(this.chh - 1, Math.floor(j1 / CH)); cj++)
      for (let ci = Math.max(0, Math.floor((i0 - 1) / CH)); ci <= Math.min(this.cw - 1, Math.floor(i1 / CH)); ci++) {
        const ch = this.chunks[cj * this.cw + ci]; ch.dirty = ch.cdirty = true;
      }
  }
  // Meshes every call; colliders only when asked (they are dearer and the stroke throttles them).
  rebuild(colliders) {
    for (const ch of this.chunks) {
      if (!ch.dirty && !(colliders && ch.cdirty)) continue;
      const m = march(this.sand, ch.i0, ch.j0, ch.i1, ch.j1, 0, -DEPTH, true);
      if (ch.dirty) {
        if (ch.mesh) { this.group.remove(ch.mesh); ch.mesh.geometry.dispose(); ch.mesh = null; }
        if (m.P.length) { ch.mesh = new THREE.Mesh(geometry(m), this.mats.sand); this.group.add(ch.mesh); }
        ch.dirty = false;
      }
      if (colliders && ch.cdirty) {
        for (const fx of ch.fix) this.ground.destroyFixture(fx);
        ch.fix = chains(m.S).map(c => this.ground.createFixture({ shape: new Chain(c.pts.map(p => ({ x: p[0], y: p[1] })), c.loop), friction: 0.7, filterCategoryBits: CAT.TERRAIN, userData: 'sand' }));
        ch.cdirty = false;
      }
    }
  }
  isSolid(x, y) { return this.sand.at(x, y) > T || this.rock.at(x, y) > T; }
  dispose() { for (const ch of this.chunks) ch.mesh?.geometry.dispose(); this.group.traverse(o => o.geometry?.dispose()); }
}
