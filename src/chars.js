// Characters: Bobo (soft jelly body, the player), the baby, and the germs.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Circle, DistanceJoint } from 'planck';
import { Ent, TAU, clamp, lerp } from './ent.js';
import { CAT, PLANE_Z, DEPTH, GROW } from './config.js';
import { shadowTex } from './render.js';

const RING = 0.22; // ring particle radius as a share of the body radius
const K = 380, D = 2 * 0.45 * Math.sqrt(K); // shape keeping spring and its damping

const M = {}, Gm = {};
function shared() {
  if (M.white) return;
  M.white = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.22 });
  M.black = new THREE.MeshStandardMaterial({ color: '#16121f', roughness: 0.25 });
  M.mouth = new THREE.MeshStandardMaterial({ color: '#3d0f2a', roughness: 0.5 });
  M.tongue = new THREE.MeshStandardMaterial({ color: '#ff6f91', roughness: 0.5 });
  M.blush = new THREE.MeshBasicMaterial({ color: '#ff6fa3', transparent: true, opacity: 0.4, depthWrite: false });
  M.tooth = new THREE.MeshStandardMaterial({ color: '#fffdf2', roughness: 0.3 });
  M.shadow = new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false });
  Gm.sphere = new THREE.SphereGeometry(1, 20, 14);
  Gm.disc = new THREE.CircleGeometry(1, 24);
  Gm.plane = new THREE.PlaneGeometry(1, 1);
  const smile = new THREE.Shape(); smile.moveTo(-0.3, 0.03); smile.quadraticCurveTo(0, -0.32, 0.3, 0.03); smile.quadraticCurveTo(0, -0.13, -0.3, 0.03);
  Gm.smile = new THREE.ShapeGeometry(smile, 12);
  Gm.brow = new THREE.BoxGeometry(0.28, 0.07, 0.06);
  Gm.fang = new THREE.ConeGeometry(0.045, 0.11, 8); Gm.fang.rotateZ(Math.PI);
  // germ body: a ball with knobbly stalks, radius 1
  const parts = [new THREE.SphereGeometry(1, 28, 18)];
  const knob = (ax, az) => {
    const dir = new THREE.Vector3(Math.cos(ax) * Math.cos(az), Math.sin(ax) * Math.cos(az), Math.sin(az));
    const st = new THREE.CylinderGeometry(0.07, 0.11, 0.4, 8); st.translate(0, 1.05, 0);
    const tip = new THREE.SphereGeometry(0.17, 10, 8); tip.translate(0, 1.3, 0);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    for (const g of [st, tip]) { g.applyQuaternion(q); parts.push(g); }
  };
  for (let i = 0; i < 11; i++) knob(i / 11 * TAU + 0.2, 0);
  for (let i = 0; i < 5; i++) knob(i / 5 * TAU, 0.75);
  Gm.germ = mergeGeometries(parts.map(g => g.toNonIndexed()));
}

// A cartoon face in unit space (body radius 1). Moods: idle, drool, scared, chew, happy, laugh.
class Face {
  constructor({ eye = 0.24, gap = 0.36, brows = false, fangs = false, blush = true } = {}) {
    shared();
    this.root = new THREE.Group(); this.eye = eye; this.gap = gap; this.blinkT = 2 + Math.random() * 3; this.blink = 0;
    this.eyes = [-1, 1].map(s => {
      const g = new THREE.Group();
      const w = new THREE.Mesh(Gm.sphere, M.white); w.scale.set(eye, eye * 1.15, eye * 0.55);
      const p = new THREE.Mesh(Gm.sphere, M.black); p.scale.set(eye * 0.52, eye * 0.58, eye * 0.3);
      const h = new THREE.Mesh(Gm.sphere, M.white); h.scale.setScalar(eye * 0.17);
      g.add(w, p, h); this.root.add(g);
      return { g, w, p, h, s };
    });
    this.smile = new THREE.Mesh(Gm.smile, M.mouth); this.root.add(this.smile);
    this.open = new THREE.Group();
    const o = new THREE.Mesh(Gm.disc, M.mouth), t = new THREE.Mesh(Gm.disc, M.tongue);
    t.scale.set(0.6, 0.45, 1); t.position.set(0, -0.42, 0.01); this.open.add(o, t); this.root.add(this.open);
    if (blush) this.blush = [-1, 1].map(s => { const b = new THREE.Mesh(Gm.disc, M.blush); b.scale.set(0.13, 0.08, 1); this.root.add(b); b.userData.s = s; return b; });
    if (brows) this.brows = [-1, 1].map(s => { const b = new THREE.Mesh(Gm.brow, M.black); this.root.add(b); b.userData.s = s; return b; });
    if (fangs) this.fangs = [-1, 1].map(s => { const f = new THREE.Mesh(Gm.fang, M.tooth); this.root.add(f); f.userData.s = s; return f; });
  }
  // sx, sy: body stretch; lx, ly: where to look (unit vector); z: unit height of the surface
  update(dt, sx, sy, lx, ly, mood, t) {
    this.blinkT -= dt; if (this.blinkT < 0) { this.blink = 0.14; this.blinkT = 2.5 + Math.random() * 3.5; }
    this.blink = Math.max(0, this.blink - dt);
    const wide = mood === 'drool' || mood === 'scared' ? 1.15 : 1;
    const shut = this.blink > 0 ? 0.12 : mood === 'happy' || mood === 'laugh' ? 0.35 : 1;
    const shake = mood === 'scared' ? Math.sin(t * 60) * 0.015 : 0;
    for (const e of this.eyes) {
      e.g.position.set(e.s * this.gap * sx + shake, 0.14 * sy, 0.05);
      e.g.scale.set(wide, wide * shut, 1);
      const pk = mood === 'scared' ? 0.75 : 1;
      e.p.scale.set(this.eye * 0.52 * pk, this.eye * 0.58 * pk, this.eye * 0.3);
      e.p.position.set(lx * this.eye * 0.38, ly * this.eye * 0.4, this.eye * 0.38);
      e.h.position.set(e.p.position.x - this.eye * 0.15, e.p.position.y + this.eye * 0.2, this.eye * 0.52);
    }
    let open = 0, smile = 1;
    if (mood === 'drool') { open = 0.24 + Math.sin(t * 8) * 0.02; smile = 0; }
    else if (mood === 'scared') { open = 0.12; smile = 0; }
    else if (mood === 'chew') { open = Math.max(0, Math.sin(t * 22)) * 0.22; smile = open > 0.05 ? 0 : 1; }
    else if (mood === 'laugh') { open = 0.18 + Math.abs(Math.sin(t * 14)) * 0.1; smile = 0; }
    else if (mood === 'happy') smile = 1.35;
    this.smile.visible = smile > 0; this.smile.scale.set(smile * sx, smile, 1); this.smile.position.set(0, -0.2 * sy, 0.12);
    this.open.visible = open > 0.01; this.open.scale.set(open * (mood === 'scared' ? 0.85 : 1.1) * sx, open, 1); this.open.position.set(0, -0.26 * sy, 0.12);
    if (this.blush) for (const b of this.blush) b.position.set(b.userData.s * (this.gap + 0.18) * sx, -0.12 * sy, 0.06);
    const angry = mood !== 'scared';
    if (this.brows) for (const b of this.brows) { b.position.set(b.userData.s * this.gap * 0.95 * sx, 0.42 * sy, 0.08); b.rotation.z = b.userData.s * (angry ? 0.42 : -0.35); }
    if (this.fangs) for (const f of this.fangs) { f.position.set(f.userData.s * 0.09 * sx, (open > 0.01 ? -0.14 : -0.2) * sy, 0.14); f.visible = mood !== 'scared'; }
  }
}

// ---------- Bobo and the baby: a ring of small balls kept in shape by "shape matching" springs ----------
export class Blob extends Ent {
  constructor(g, x, y, r, kind = 'player') {
    super(g);
    Object.assign(this, { kind, R: r, Rt: r, wait: 0, N: 16, mood: 'idle', moodT: 0, look: [0, 0], suck: null, transit: false });
    this.grp = -(++g.groupSeq);
    this.build(x, y);
    shared();
    this.obj = new THREE.Group(); g.group.add(this.obj);
    const S = 3, Mm = this.N * S, KR = 6; this.S = S; this.KR = KR;
    const pos = new Float32Array((Mm * KR + 1) * 3), idx = [];
    for (let k = 0; k < KR - 1; k++) for (let i = 0; i < Mm; i++) {
      const a = k * Mm + i, b = k * Mm + (i + 1) % Mm, c = (k + 1) * Mm + i, d = (k + 1) * Mm + (i + 1) % Mm;
      idx.push(a, b, d, a, d, c);
    }
    const top = Mm * KR; for (let i = 0; i < Mm; i++) idx.push((KR - 1) * Mm + i, (KR - 1) * Mm + (i + 1) % Mm, top);
    this.geo = new THREE.BufferGeometry(); this.geo.setIndex(idx);
    this.geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    const col = kind === 'baby' ? '#ff8cc6' : (g.skin?.color || '#8a4dff');
    this.mat = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.18, sheen: 0.35, sheenColor: new THREE.Color(col).lerp(new THREE.Color('#ffffff'), 0.45), sheenRoughness: 0.5 }); // a white sheen washed the colour out
    this.mesh = new THREE.Mesh(this.geo, this.mat); this.mesh.frustumCulled = false; this.obj.add(this.mesh);
    this.face = new Face(kind === 'baby' ? { eye: 0.3, gap: 0.33 } : { eye: 0.24, gap: 0.36 });
    this.obj.add(this.face.root);
    if (kind === 'baby') { // a dummy (pacifier) so the baby reads as a baby
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 20), new THREE.MeshStandardMaterial({ color: '#7fd4ff', roughness: 0.3 }));
      const shield = new THREE.Mesh(Gm.sphere, new THREE.MeshStandardMaterial({ color: '#ffe066', roughness: 0.3 })); shield.scale.set(0.2, 0.13, 0.06);
      ring.position.set(0, -0.12, 0.08); this.pacifier = new THREE.Group(); this.pacifier.add(shield, ring); this.face.root.add(this.pacifier);
      this.face.smile.visible = false;
    }
    if (kind === 'player' && g.skin?.hat) { this.hat = g.skin.hat(); this.obj.add(this.hat); }
    this.shadow = new THREE.Mesh(Gm.plane, M.shadow); g.group.add(this.shadow);
    this.outline = []; for (let i = 0; i < this.N; i++) this.outline.push([0, 0]);
    this.t = Math.random() * 10;
  }
  build(x, y) {
    const w = this.g.world, N = this.N, R = this.R, rr = R * RING, r0 = R - rr;
    const filt = { filterGroupIndex: this.grp, filterCategoryBits: CAT.BLOB, filterMaskBits: CAT.TERRAIN | CAT.GERM | CAT.PROP | CAT.BLOB };
    this.core = w.createBody({ type: 'dynamic', position: { x, y }, allowSleep: false, linearDamping: 0.05 });
    this.coreFix = this.core.createFixture({ shape: new Circle(R * 0.45), density: 1, friction: 0.4, ...filt, userData: this });
    this.ring = []; this.fix = []; this.dir = [];
    for (let k = 0; k < N; k++) {
      const a = k / N * TAU, b = w.createBody({ type: 'dynamic', position: { x: x + Math.cos(a) * r0, y: y + Math.sin(a) * r0 }, allowSleep: false, linearDamping: 0.05 });
      this.fix.push(b.createFixture({ shape: new Circle(rr), density: 1, friction: 0.8, restitution: 0.05, ...filt, userData: this }));
      this.ring.push(b); this.dir.push([Math.cos(a), Math.sin(a)]);
    }
    this.joints = this.ring.map((b, k) => { const n = this.ring[(k + 1) % N]; return w.createJoint(new DistanceJoint({ frequencyHz: 12, dampingRatio: 0.5 }, b, n, b.getPosition(), n.getPosition())); });
  }
  bodies() { return this.core ? [this.core, ...this.ring] : []; }
  dropBodies() { this.core = null; this.ring = []; this.joints = []; }
  center() {
    let x = 0, y = 0; for (const b of this.ring) { const p = b.getPosition(); x += p.x; y += p.y; }
    return { x: x / this.N, y: y / this.N };
  }
  velocity() { const v = this.core.getLinearVelocity(); return { x: v.x, y: v.y }; }
  // radius right now, from the ring (squashed bodies still touch where they are)
  reach(c) { let s = 0; for (const b of this.ring) { const p = b.getPosition(); s += Math.hypot(p.x - c.x, p.y - c.y); } return s / this.N + this.R * RING; }
  // touching uses the real outline (ring pieces), so a squashed Bobo still counts as touching
  touches(c, r) {
    const k = r + this.R * RING + 0.04;
    for (const b of this.ring) { const p = b.getPosition(); if ((p.x - c.x) ** 2 + (p.y - c.y) ** 2 < k * k) return true; }
    const o = this.core.getPosition(); return Math.hypot(o.x - c.x, o.y - c.y) < r + this.R * 0.6;
  }
  touchesBlob(o) { const rr = o.R * RING; return o.ring.some(b => this.touches(b.getPosition(), rr)); }
  save() { return { ...super.save(), R: this.R, Rt: this.Rt, wait: this.wait }; }
  load(s) { if (s.alive) { this.R = s.R; this.Rt = s.Rt; this.wait = s.wait; this.resize(); } super.load(s); }
  resize() {
    const R = this.R, rr = R * RING, r0 = R - rr, L = 2 * r0 * Math.sin(Math.PI / this.N);
    this.coreFix.getShape().m_radius = R * 0.45; this.core.resetMassData();
    for (const f of this.fix) f.getShape().m_radius = rr;
    for (const b of this.ring) b.resetMassData();
    for (const j of this.joints) j.setLength(L);
  }
  grow(add, delay = 0.25) { this.Rt = Math.sqrt(this.Rt * this.Rt + add); this.wait = Math.max(this.wait, delay); }
  // apply shape-keeping forces; called before every physics step
  step(dt) {
    if (!this.alive || this.transit) return;
    if (this.wait > 0) this.wait -= dt;
    else if (Math.abs(this.R - this.Rt) > 1e-4) { this.R += (this.Rt - this.R) * Math.min(1, dt * 7); if (Math.abs(this.R - this.Rt) < 2e-4) this.R = this.Rt; this.resize(); }
    const N = this.N, r0 = this.R * (1 - RING);
    let cx = 0, cy = 0, vx = 0, vy = 0;
    for (const b of this.ring) { const p = b.getPosition(), v = b.getLinearVelocity(); cx += p.x; cy += p.y; vx += v.x; vy += v.y; }
    cx /= N; cy /= N; vx /= N; vy /= N;
    let A = 0, B = 0, L = 0, I = 0;
    for (let k = 0; k < N; k++) {
      const p = this.ring[k].getPosition(), v = this.ring[k].getLinearVelocity(), dx = p.x - cx, dy = p.y - cy, [rx, ry] = this.dir[k];
      A += rx * dx + ry * dy; B += rx * dy - ry * dx; L += dx * (v.y - vy) - dy * (v.x - vx); I += dx * dx + dy * dy;
    }
    const th = Math.atan2(B, A), c = Math.cos(th), s = Math.sin(th), w = I > 1e-6 ? L / I : 0;
    const cp = this.core.getPosition(), cv = this.core.getLinearVelocity(), cm = this.core.getMass();
    const fcx = cm * (K * (cx - cp.x) - D * (cv.x - vx)), fcy = cm * (K * (cy - cp.y) - D * (cv.y - vy));
    this.core.applyForceToCenter({ x: fcx, y: fcy });
    for (let k = 0; k < N; k++) {
      const b = this.ring[k], p = b.getPosition(), v = b.getLinearVelocity(), m = b.getMass(), [rx, ry] = this.dir[k];
      const gx = cx + (c * rx - s * ry) * r0, gy = cy + (s * rx + c * ry) * r0, dx = p.x - cx, dy = p.y - cy;
      b.applyForceToCenter({ x: m * (K * (gx - p.x) - D * (v.x - (vx - w * dy))) - fcx / N, y: m * (K * (gy - p.y) - D * (v.y - (vy + w * dx))) - fcy / N });
    }
    for (const b of this.bodies()) { const v = b.getLinearVelocity(), sp = Math.hypot(v.x, v.y); if (sp > 16) b.setLinearVelocity({ x: v.x * 16 / sp, y: v.y * 16 / sp }); }
  }
  push(ax, ay) { for (const b of this.bodies()) { const m = b.getMass(); b.applyForceToCenter({ x: ax * m, y: ay * m }); } }
  setTransit(on) { this.transit = on; for (const b of this.bodies()) b.setActive(!on); this.obj.visible = this.shadow.visible = !on; }
  moveTo(x, y, vx, vy) {
    const c = this.center();
    for (const b of this.bodies()) { const p = b.getPosition(); b.setTransform({ x: p.x - c.x + x, y: p.y - c.y + y }, b.getAngle()); b.setLinearVelocity({ x: vx, y: vy }); b.setAngularVelocity(0); }
  }
  // remove the body; the mesh may keep animating (eaten / popped)
  kill() { if (!this.alive) return; const c = this.center(); this.last = c; const bs = this.bodies(); this.alive = false; for (const b of bs) this.g.world.destroyBody(b); this.dropBodies(); }
  sync(dt) {
    this.t += dt;
    if (!this.alive) {
      if (this.suck) { // being swallowed by a bigger germ
        this.suck.t += dt; const k = Math.min(1, this.suck.t / 0.35), to = this.suck.to();
        this.obj.position.set(lerp(0, to.x - this.last.x, k * k), lerp(0, to.y - this.last.y, k * k), 0.05 * k);
        this.obj.scale.setScalar(1 - k * 0.95); this.shadow.visible = false;
        if (k >= 1) { this.obj.visible = false; this.suck = null; }
      }
      return;
    }
    const N = this.N, S = this.S, Mm = N * S, KR = this.KR, rr = this.R * RING, c = this.center();
    const o = this.outline;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let k = 0; k < N; k++) {
      const p = this.ring[k].getPosition(), dx = p.x - c.x, dy = p.y - c.y, l = Math.hypot(dx, dy) || 1;
      o[k][0] = p.x + dx / l * rr; o[k][1] = p.y + dy / l * rr;
      x0 = Math.min(x0, o[k][0]); x1 = Math.max(x1, o[k][0]); y0 = Math.min(y0, o[k][1]); y1 = Math.max(y1, o[k][1]);
    }
    const pos = this.geo.attributes.position.array, hz = Math.min(this.R * 0.95, DEPTH / 2 - 0.04), Z = PLANE_Z;
    for (let k = 0; k < N; k++) {
      const p0 = o[(k + N - 1) % N], p1 = o[k], p2 = o[(k + 1) % N], p3 = o[(k + 2) % N];
      for (let s = 0; s < S; s++) {
        const t = s / S, t2 = t * t, t3 = t2 * t;
        const qx = 0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
        const qy = 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
        const i = k * S + s;
        for (let r = 0; r < KR; r++) {
          const ph = r / KR * Math.PI / 2, sc = Math.pow(Math.cos(ph), 0.6), j = (r * Mm + i) * 3;
          pos[j] = c.x + (qx - c.x) * sc; pos[j + 1] = c.y + (qy - c.y) * sc; pos[j + 2] = Z + hz * Math.sin(ph);
        }
      }
    }
    const tp = Mm * KR * 3; pos[tp] = c.x; pos[tp + 1] = c.y; pos[tp + 2] = Z + hz;
    this.geo.attributes.position.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
    const sx = clamp((x1 - x0) / (2 * this.R), 0.7, 1.35), sy = clamp((y1 - y0) / (2 * this.R), 0.7, 1.35);
    const f = this.face.root; f.position.set(c.x, (y0 + y1) / 2 + 0.02 * this.R, Z + hz * 0.9); f.scale.setScalar(this.R);
    const [lx, ly] = this.look; this.face.update(dt, sx, sy, lx, ly, this.mood, this.t);
    if (this.pacifier) { this.face.smile.visible = false; this.face.open.visible = false; this.pacifier.position.y = -0.2 * sy + (this.mood === 'scared' ? Math.sin(this.t * 50) * 0.015 : 0); }
    if (this.hat) { this.hat.position.set(c.x, y1 - this.R * 0.18, Z + hz * 0.55); this.hat.scale.setScalar(this.R / 0.45); this.hat.rotation.z = clamp(((x0 + x1) / 2 - c.x) * -1.2, -0.3, 0.3); const sp = this.hat.getObjectByName('spin'); if (sp) sp.rotation.y = this.t * 14; }
    const back = this.g.terrain.back.at(c.x, c.y) > 0.5;
    this.shadow.visible = back; if (back) { this.shadow.position.set(c.x + 0.12, c.y - 0.16, -DEPTH + 0.015); this.shadow.scale.set((x1 - x0) * 1.35, (y1 - y0) * 1.25, 1); }
  }
}

// ---------- germs ----------
const GERM_OK = new THREE.Color('#25c7a5'), GERM_BAD = new THREE.Color('#ff4f6a');
export class Germ extends Ent {
  constructor(g, x, y, r) {
    super(g); shared();
    this.r = r; this.rt = r; this.mood = 'idle'; this.look = [0, 0]; this.t = Math.random() * 10; this.danger = 0; this.squash = 0; this.transit = false;
    this.body = g.world.createBody({ type: 'dynamic', position: { x, y }, allowSleep: false, angularDamping: 1.4, linearDamping: 0.05 });
    this.fixture = this.body.createFixture({ shape: new Circle(r), density: 1, friction: 0.5, restitution: 0.15, filterCategoryBits: CAT.GERM, filterMaskBits: CAT.TERRAIN | CAT.BLOB | CAT.GERM | CAT.PROP, userData: this });
    this.obj = new THREE.Group(); g.group.add(this.obj);
    this.mat = new THREE.MeshStandardMaterial({ color: GERM_OK.clone(), roughness: 0.45, metalness: 0.05 });
    this.mesh = new THREE.Mesh(Gm.germ, this.mat); this.obj.add(this.mesh);
    this.face = new Face({ eye: 0.27, gap: 0.33, brows: true, fangs: true, blush: false }); this.obj.add(this.face.root);
    this.shadow = new THREE.Mesh(Gm.plane, M.shadow); g.group.add(this.shadow);
    this.lastV = 0;
  }
  bodies() { return this.body ? [this.body] : []; }
  dropBodies() { this.body = null; }
  center() { const p = this.body.getPosition(); return { x: p.x, y: p.y }; }
  velocity() { const v = this.body.getLinearVelocity(); return { x: v.x, y: v.y }; }
  reach() { return this.r; }
  touches(c, r) { const o = this.center(); return Math.hypot(o.x - c.x, o.y - c.y) < this.r + r + 0.04; }
  save() { return { ...super.save(), r: this.r, rt: this.rt }; }
  load(s) { if (s.alive) { this.r = s.r; this.rt = s.rt; this.resize(); } super.load(s); }
  resize() { this.fixture.getShape().m_radius = this.r; this.body.resetMassData(); }
  grow(add) { this.rt = Math.sqrt(this.rt * this.rt + add); }
  step(dt) {
    if (!this.alive || this.transit) return;
    if (Math.abs(this.r - this.rt) > 1e-4) { this.r += (this.rt - this.r) * Math.min(1, dt * 7); this.resize(); }
    const v = this.body.getLinearVelocity(), sp = Math.hypot(v.x, v.y); if (sp > 16) this.body.setLinearVelocity({ x: v.x * 16 / sp, y: v.y * 16 / sp });
  }
  push(ax, ay) { const m = this.body.getMass(); this.body.applyForceToCenter({ x: ax * m, y: ay * m }); }
  setTransit(on) { this.transit = on; this.body.setActive(!on); this.obj.visible = this.shadow.visible = !on; }
  moveTo(x, y, vx, vy) { this.body.setTransform({ x, y }, this.body.getAngle()); this.body.setLinearVelocity({ x: vx, y: vy }); }
  kill() { if (!this.alive) return; this.last = this.center(); this.alive = false; this.g.world.destroyBody(this.body); this.body = null; }
  sync(dt) {
    this.t += dt;
    if (!this.alive) {
      if (this.suck) {
        this.suck.t += dt; const k = Math.min(1, this.suck.t / 0.3), to = this.suck.to();
        this.obj.position.set(lerp(this.last.x, to.x, k * k), lerp(this.last.y, to.y, k * k), PLANE_Z + 0.1 * k);
        this.obj.scale.setScalar(this.r * (1 - 0.9 * k)); this.shadow.visible = false;
        if (k >= 1) { this.obj.visible = false; this.suck = null; }
      }
      return;
    }
    const p = this.body.getPosition(), v = this.body.getLinearVelocity(), sp = Math.hypot(v.x, v.y);
    if (this.lastV - sp > 3) this.squash = Math.min(0.35, (this.lastV - sp) * 0.04); this.lastV = sp;
    this.squash *= Math.exp(-dt * 6);
    const wob = Math.sin(this.t * 30) * this.squash, br = 1 + Math.sin(this.t * 3) * 0.03;
    this.obj.position.set(p.x, p.y, PLANE_Z); this.obj.scale.set(this.r * (br + wob), this.r * (br - wob), Math.min(this.r, 0.7));
    this.mesh.rotation.z = this.body.getAngle();
    this.mat.color.copy(GERM_OK).lerp(GERM_BAD, this.danger);
    this.face.root.position.set(0, 0, 0.88); this.face.root.scale.setScalar(1);
    this.face.update(dt, 1, 1, this.look[0], this.look[1], this.mood, this.t);
    const back = this.g.terrain.back.at(p.x, p.y) > 0.5;
    this.shadow.visible = back; if (back) { this.shadow.position.set(p.x + 0.12, p.y - 0.16, -DEPTH + 0.015); this.shadow.scale.setScalar(this.r * 2.8); }
  }
}
export { GROW };
