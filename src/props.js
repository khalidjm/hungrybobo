// Level objects: wood, stone, bombs, bricks, lava, spikes, lasers, fans, pipes, bees.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Box, Circle, RevoluteJoint, Polygon } from 'planck';
import { Ent, TAU, clamp } from './ent.js';
import { CAT, ALL, PLANE_Z, DEPTH, ROCK_Z, GRAVITY } from './config.js';
import { R, woodTex, crateTex, brickTex, glowTex, shadowTex } from './render.js';

const MAT = {};
function mats() {
  if (MAT.metal) return MAT;
  MAT.metal = new THREE.MeshStandardMaterial({ color: '#8d97a8', metalness: 0.7, roughness: 0.32 });
  MAT.dark = new THREE.MeshStandardMaterial({ color: '#3a3f4c', metalness: 0.6, roughness: 0.4 });
  MAT.wood = new THREE.MeshStandardMaterial({ map: woodTex(), roughness: 0.75 });
  MAT.crate = new THREE.MeshStandardMaterial({ map: crateTex(), roughness: 0.75 });
  MAT.stone = new THREE.MeshStandardMaterial({ color: '#8a8580', roughness: 0.85, flatShading: true });
  MAT.bomb = new THREE.MeshStandardMaterial({ color: '#262a36', metalness: 0.3, roughness: 0.25 });
  MAT.red = new THREE.MeshStandardMaterial({ color: '#ff2a3d', emissive: '#ff1030', emissiveIntensity: 1.5 });
  MAT.beam = new THREE.MeshBasicMaterial({ color: '#ff3048', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  MAT.beamCore = new THREE.MeshBasicMaterial({ color: '#fff0f0' });
  MAT.glow = new THREE.MeshBasicMaterial({ map: glowTex(), color: '#ff5060', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  MAT.spike = new THREE.MeshStandardMaterial({ color: '#a7b0bf', metalness: 0.8, roughness: 0.25 });
  MAT.brick = new THREE.MeshStandardMaterial({ map: brickTex(), roughness: 0.85 });
  MAT.hive = new THREE.MeshStandardMaterial({ color: '#f2b53a', roughness: 0.6 });
  MAT.bee = new THREE.MeshStandardMaterial({ color: '#ffd23a', roughness: 0.4 });
  MAT.wing = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false });
  MAT.shadow = new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false });
  MAT.pipe = ['#3ccf6e', '#3aa8ff', '#ffb43a'].map(c => new THREE.MeshStandardMaterial({ color: c, metalness: 0.35, roughness: 0.35, side: THREE.DoubleSide }));
  MAT.hole = new THREE.MeshBasicMaterial({ color: '#0b0b12' });
  MAT.fanBlade = new THREE.MeshStandardMaterial({ color: '#e8eef7', metalness: 0.3, roughness: 0.3 });
  return MAT;
}
const dirAngle = d => Math.atan2(d[1], d[0]);

// shared helper: a dynamic prop whose look follows one body
class Prop extends Ent {
  bodies() { return this.body ? [this.body] : []; }
  dropBodies() { this.body = null; }
  center() { const p = this.body.getPosition(); return { x: p.x, y: p.y }; }
  push(ax, ay) { const m = this.body.getMass(); this.body.applyForceToCenter({ x: ax * m, y: ay * m }); }
  reach() { return 0.3; }
  velocity() { const v = this.body.getLinearVelocity(); return { x: v.x, y: v.y }; }
  setTransit(on) { this.transit = on; this.body.setActive(!on); this.obj.visible = !on; if (this.shadow) this.shadow.visible = !on; }
  moveTo(x, y, vx, vy) { this.body.setTransform({ x, y }, this.body.getAngle()); this.body.setLinearVelocity({ x: vx, y: vy }); }
  sync() {
    if (!this.alive) return;
    const p = this.body.getPosition(); this.obj.position.set(p.x, p.y, PLANE_Z); this.obj.rotation.z = this.body.getAngle();
    if (this.shadow) { const back = this.g.terrain.back.at(p.x, p.y) > 0.5; this.shadow.visible = back; this.shadow.position.set(p.x + 0.12, p.y - 0.16, -DEPTH + 0.015); }
  }
  addShadow(sx, sy) { this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(sx, sy), MAT.shadow); this.g.group.add(this.shadow); }
  // destroyed by a bomb
  smash(colors) {
    if (!this.alive) return; const c = this.center();
    R.fx.burst(c.x, c.y, PLANE_Z + 0.3, 14, 6, 0.09, colors, 1.1);
    this.vanish();
  }
}

export class Crate extends Prop {
  constructor(g, x, y) {
    super(g); mats(); this.blockWind = false;
    this.body = g.world.createBody({ type: 'dynamic', position: { x, y }, allowSleep: false });
    this.body.createFixture({ shape: new Box(0.36, 0.36), density: 0.6, friction: 0.6, filterCategoryBits: CAT.PROP, filterMaskBits: ALL, userData: this });
    this.obj = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.85), MAT.crate); g.group.add(this.obj); this.addShadow(1.1, 1.1);
  }
}
export class Boulder extends Prop {
  constructor(g, x, y) {
    super(g); mats(); this.blockWind = true;
    this.body = g.world.createBody({ type: 'dynamic', position: { x, y }, allowSleep: false, angularDamping: 0.6 });
    this.body.createFixture({ shape: new Circle(0.45), density: 4, friction: 0.9, restitution: 0.05, filterCategoryBits: CAT.PROP, filterMaskBits: ALL, userData: this });
    const geo = new THREE.IcosahedronGeometry(0.5, 1), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 0.9 + Math.sin(p.getX(i) * 9 + p.getY(i) * 5) * 0.06 + Math.cos(p.getZ(i) * 11) * 0.05; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k * 0.85); }
    geo.computeVertexNormals();
    this.obj = new THREE.Mesh(geo, MAT.stone); g.group.add(this.obj); this.addShadow(1.3, 1.3);
  }
}
export class Plank extends Prop {
  // free plank, or pinned at pivot (seesaw / lever) when px is given
  constructor(g, x, y, len, pivot) {
    super(g); mats(); this.blockWind = true;
    this.body = g.world.createBody({ type: 'dynamic', position: { x, y }, allowSleep: false, angularDamping: pivot ? 0.4 : 0.1 });
    this.body.createFixture({ shape: new Box(len / 2, 0.11), density: 0.8, friction: 0.7, filterCategoryBits: CAT.PROP, filterMaskBits: ALL, userData: this });
    this.obj = new THREE.Group(); g.group.add(this.obj);
    const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.22, 0.8), MAT.wood); this.obj.add(m);
    if (pivot) {
      g.world.createJoint(new RevoluteJoint({}, pin(g, pivot.x, pivot.y), this.body, { x: pivot.x, y: pivot.y }));
      this.bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.7, 16), MAT.metal); this.bolt.rotation.x = Math.PI / 2;
      this.bolt.position.set(pivot.x, pivot.y, PLANE_Z); g.group.add(this.bolt);
    }
    this.addShadow(len + 0.3, 0.5);
  }
  sync() { super.sync(); if (this.shadow) this.shadow.rotation.z = this.obj.rotation.z; }
}
// a pin has its own static body: bodies joined by a joint don't collide, and the ground holds the sand
const pin = (g, x, y) => g.world.createBody({ type: 'static', position: { x, y } });

export class Cross extends Prop {
  constructor(g, x, y, len) {
    super(g); mats(); this.blockWind = true;
    this.body = g.world.createBody({ type: 'dynamic', position: { x, y }, allowSleep: false, angularDamping: 0.3 });
    for (const a of [0, Math.PI / 2]) this.body.createFixture({ shape: new Box(len / 2, 0.11, { x: 0, y: 0 }, a), density: 0.7, friction: 0.6, filterCategoryBits: CAT.PROP, filterMaskBits: ALL, userData: this });
    g.world.createJoint(new RevoluteJoint({}, pin(g, x, y), this.body, { x, y }));
    this.obj = new THREE.Group(); g.group.add(this.obj);
    for (const a of [0, Math.PI / 2]) { const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.22, 0.8), MAT.wood); m.rotation.z = a; this.obj.add(m); }
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.7, 16), MAT.metal); bolt.rotation.x = Math.PI / 2; this.obj.add(bolt);
  }
}

export class Spike extends Ent {
  constructor(g, x, y) {
    super(g); mats(); this.x = x; this.y = y; this.r = 0.34;
    g.ground.createFixture({ shape: new Circle({ x, y }, this.r), friction: 0.5, filterCategoryBits: CAT.TERRAIN, userData: 'spike' });
    if (!MAT.spikeGeo) {
      const parts = [new THREE.SphereGeometry(0.26, 16, 12)];
      for (let i = 0; i < 26; i++) {
        const y1 = 1 - (i + 0.5) / 26 * 2, rr = Math.sqrt(1 - y1 * y1), a = i * 2.4;
        const dir = new THREE.Vector3(Math.cos(a) * rr, y1, Math.sin(a) * rr);
        const c = new THREE.ConeGeometry(0.07, 0.22, 8); c.translate(0, 0.34, 0);
        c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)); parts.push(c.toNonIndexed());
      }
      parts[0] = parts[0].toNonIndexed(); MAT.spikeGeo = mergeGeometries(parts);
    }
    this.obj = new THREE.Mesh(MAT.spikeGeo, MAT.spike); this.obj.position.set(x, y, PLANE_Z); g.group.add(this.obj);
    this.t = Math.random() * 6;
  }
  sync(dt) { this.t += dt; this.obj.rotation.set(this.t * 0.4, this.t * 0.7, 0); }
  save() { return { alive: true, b: [] }; }
}

export class Bomb extends Prop {
  constructor(g, x, y) {
    super(g); mats(); this.blockWind = false; this.armT = 0.5; this.t = 0; this.armed = false; this.hit = false; this.fuse = -1;
    this.body = g.world.createBody({ type: 'dynamic', position: { x, y }, allowSleep: false, angularDamping: 0.8 });
    this.body.createFixture({ shape: new Circle(0.3), density: 2, friction: 0.6, restitution: 0.1, filterCategoryBits: CAT.PROP, filterMaskBits: ALL, userData: this });
    this.obj = new THREE.Group(); g.group.add(this.obj);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.31, 24, 16), MAT.bomb); this.obj.add(b);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.12, 12), MAT.metal); cap.position.y = 0.32; this.obj.add(cap);
    this.led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), MAT.red.clone()); this.led.position.set(0, 0.05, 0.3); this.obj.add(this.led);
    this.spark = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), MAT.glow.clone()); this.spark.position.set(0, 0.42, 0.2); this.spark.material.color.set('#ffb030'); this.obj.add(this.spark);
    this.addShadow(0.9, 0.9);
  }
  save() { return { ...super.save(), t: this.t, armed: this.armed }; }
  load(s) { super.load(s); if (s.alive) { this.t = s.t; this.armed = s.armed; this.hit = false; this.fuse = -1; this.pv = null; } }
  ignite() { if (this.alive && this.fuse < 0) this.fuse = 0.06; }
  step(dt) {
    if (!this.alive) return;
    this.t += dt;
    if (!this.armed && this.t >= this.armT) { this.armed = true; this.hit = false; }
    if (this.fuse >= 0) { this.fuse -= dt; if (this.fuse < 0) this.g.explode(this); return; }
    // explodes on impact (a sudden change of speed, like landing) or when anything but sand bumps it
    const v = this.body.getLinearVelocity(), pv = this.pv || v;
    this.pv = { x: v.x, y: v.y };
    if (!this.armed) return;
    if (this.hit || Math.hypot(v.x - pv.x, v.y - pv.y) > 3.5) this.fuse = 0.06; // 3.5: a fall of about one cell
  }
  sync(dt) {
    super.sync(dt); if (!this.alive) return;
    const on = this.armed && (this.fuse >= 0 || Math.sin(this.t * 9) > 0);
    this.led.material.emissiveIntensity = on ? 3 : 0.2;
    this.spark.visible = this.armed; this.spark.scale.setScalar(0.7 + Math.random() * 0.6);
  }
}

// all brick cells of a level in one static body; bombs knock out cells
export class Bricks extends Ent {
  constructor(g, cells) {
    super(g); mats(); this.cells = cells.map(([x, y]) => ({ x, y, on: true, fix: null }));
    const h = DEPTH + ROCK_Z;
    this.obj = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.5, h), MAT.brick, Math.max(1, this.cells.length)); g.group.add(this.obj);
    const m = new THREE.Matrix4();
    this.cells.forEach((c, i) => {
      c.fix = g.ground.createFixture({ shape: new Box(0.25, 0.25, { x: c.x, y: c.y }, 0), friction: 0.7, filterCategoryBits: CAT.TERRAIN, userData: 'brick' });
      m.makeTranslation(c.x, c.y, ROCK_Z - h / 2); this.obj.setMatrixAt(i, m);
    });
    this.obj.count = this.cells.length;
  }
  blast(x, y, r) {
    const m = new THREE.Matrix4().makeScale(0, 0, 0);
    this.cells.forEach((c, i) => {
      if (!c.on || Math.hypot(c.x - x, c.y - y) > r) return;
      c.on = false; this.g.ground.destroyFixture(c.fix); c.fix = null; this.obj.setMatrixAt(i, m);
      R.fx.burst(c.x, c.y, 0, 5, 5, 0.1, ['#c4573a', '#e8d6c0', '#9c3f2a'], 1.2);
    });
    this.obj.instanceMatrix.needsUpdate = true;
  }
  save() { return { alive: true, b: [], on: this.cells.map(c => c.on) }; }
  load(s) { if (s.on) { const m = new THREE.Matrix4().makeScale(0, 0, 0); s.on.forEach((on, i) => { if (!on && this.cells[i].on) { const c = this.cells[i]; c.on = false; this.g.ground.destroyFixture(c.fix); c.fix = null; this.obj.setMatrixAt(i, m); } }); this.obj.instanceMatrix.needsUpdate = true; } }
}

// lava pools: rectangles that burn whatever falls in
const lavaShader = {
  uniforms: { t: { value: 0 } },
  vertexShader: 'varying vec3 wp; void main(){ wp = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(wp,1.0); }',
  fragmentShader: `uniform float t; varying vec3 wp;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    void main(){ vec2 p = wp.xy * 1.6 + vec2(wp.z, 0.0);
      float v = n(p + vec2(t*0.35, t*0.2)) * 0.6 + n(p*2.3 - vec2(t*0.5, -t*0.3)) * 0.4;
      vec3 c = mix(vec3(0.85,0.12,0.02), vec3(1.0,0.62,0.08), smoothstep(0.35,0.75,v));
      c = mix(c, vec3(1.0,0.93,0.55), smoothstep(0.78,0.95,v));
      gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
    }`,
};
export class Lava extends Ent {
  constructor(g, rects) {
    super(g); this.rects = rects; this.mat = new THREE.ShaderMaterial({ ...lavaShader, uniforms: { t: { value: 0 } } });
    this.obj = new THREE.Group(); g.group.add(this.obj);
    for (const r of rects) {
      const w = r.x1 - r.x0, h = r.y1 - r.y0;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.1, DEPTH + 0.1), this.mat); m.position.set((r.x0 + r.x1) / 2, r.y0 + (h - 0.1) / 2, -DEPTH / 2 + 0.05); this.obj.add(m);
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.6, 1.4), new THREE.MeshBasicMaterial({ map: glowTex(), color: '#ff7a20', transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow.position.set((r.x0 + r.x1) / 2, r.y1 - 0.1, 0.12); glow.scale.y = 0.6; this.obj.add(glow);
    }
    this.t = 0;
  }
  inside(x, y, r) { for (const q of this.rects) if (x > q.x0 - r * 0.3 && x < q.x1 + r * 0.3 && y < q.y1 - 0.1 + r * 0.35 && y > q.y0 - 0.5) return true; return false; }
  sync(dt) {
    this.t += dt; this.mat.uniforms.t.value = this.t;
    if (Math.random() < dt * 3 * this.rects.length) { const q = this.rects[(Math.random() * this.rects.length) | 0]; R.fx.spawn(q.x0 + Math.random() * (q.x1 - q.x0), q.y1 - 0.05, 0.1, 0, 1.2, 0, 0.07, '#ffb347', 0.6, 0.6); }
  }
  save() { return { alive: true, b: [] }; }
}

// laser gun: a beam that stops at sand, stone, wood and crates, and burns living things in it
export class Laser extends Ent {
  constructor(g, x, y, dir, rotating) {
    super(g); mats(); Object.assign(this, { x, y, a: dirAngle(dir), spin: rotating ? 0.6 : 0, len: 0 });
    g.ground.createFixture({ shape: new Box(0.24, 0.24, { x, y }, 0), friction: 0.5, filterCategoryBits: CAT.TERRAIN, userData: 'gun' });
    this.obj = new THREE.Group(); this.obj.position.set(x, y, PLANE_Z); g.group.add(this.obj);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 1.1), MAT.dark); this.obj.add(base);
    this.head = new THREE.Group(); this.obj.add(this.head);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 0.5, 14), MAT.metal); barrel.rotation.z = -Math.PI / 2; barrel.position.x = 0.3; this.head.add(barrel);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), MAT.red); lens.position.x = 0.55; this.head.add(lens);
    if (rotating) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 8, 24), MAT.metal); ring.position.z = 0.56; this.obj.add(ring); }
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 10, 1, true), MAT.beam); this.beam.renderOrder = 4;
    this.core = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 8, 1, true), MAT.beamCore);
    this.hit = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), MAT.glow); this.hit.renderOrder = 6;
    g.group.add(this.beam, this.core, this.hit);
    this.ex = x; this.ey = y;
  }
  save() { return { alive: true, b: [], a: this.a }; }
  load(s) { this.a = s.a; }
  step(dt) {
    this.a += this.spin * dt;
    // the ray starts at the gun's middle (its own box is skipped), so rock touching the gun still stops it
    const dx = Math.cos(this.a), dy = Math.sin(this.a), sx = this.x, sy = this.y;
    let best = 1, hitObj = null;
    this.g.world.rayCast({ x: sx, y: sy }, { x: sx + dx * 40, y: sy + dy * 40 }, (f, p, n, frac) => {
      const cat = f.getFilterCategoryBits();
      if (cat & (CAT.BLOB | CAT.GERM | CAT.BEE) || f.getUserData() === 'gun') return -1;
      if (frac < best) { best = frac; hitObj = f.getUserData(); }
      return frac;
    });
    this.sx = sx; this.sy = sy; this.ex = sx + dx * 40 * best; this.ey = sy + dy * 40 * best;
    if (hitObj instanceof Bomb) hitObj.ignite();
    for (const e of this.g.living()) {
      const c = e.center(), t = clamp(((c.x - sx) * dx + (c.y - sy) * dy), 0, 40 * best);
      if (Math.hypot(c.x - sx - dx * t, c.y - sy - dy * t) < e.reach(c) * 0.8) this.g.hurt(e, 'laser');
    }
  }
  sync(dt) {
    const dx = this.ex - this.sx, dy = this.ey - this.sy, l = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
    this.head.rotation.z = this.a;
    const w = 0.07 + Math.sin(performance.now() / 40) * 0.012;
    for (const [m, k] of [[this.beam, w], [this.core, 0.022]]) { m.position.set(this.sx + dx / 2, this.sy + dy / 2, PLANE_Z); m.rotation.z = a - Math.PI / 2; m.scale.set(k, l, k); }
    this.hit.position.set(this.ex, this.ey, PLANE_Z + 0.5); this.hit.scale.setScalar(0.7 + Math.random() * 0.3);
    if (Math.random() < dt * 14) R.fx.spawn(this.ex, this.ey, PLANE_Z + 0.3, (Math.random() - 0.5) * 3, Math.random() * 3, 0.5, 0.035, '#ffcf6a', 0.35);
  }
}

// fan: wind that makes things weightless and pushes them along; sand, stone and wood block it
export class Fan extends Ent {
  constructor(g, x, y, dir) {
    super(g); mats(); Object.assign(this, { x, y, d: dir, lanes: [0, 0, 0], t: 0 });
    const a = dirAngle(dir);
    g.ground.createFixture({ shape: new Box(0.22, 0.45, { x, y }, a), friction: 0.5, filterCategoryBits: CAT.TERRAIN, userData: 'fan' });
    // seen from the front: a round fan in a box, with a nozzle pointing where the wind goes
    this.obj = new THREE.Group(); this.obj.position.set(x, y, PLANE_Z); g.group.add(this.obj);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 1.2), MAT.metal); this.obj.add(box);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.05, 10, 28), MAT.dark); ring.position.z = 0.61; this.obj.add(ring);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.36, 28), MAT.hole); hole.position.z = 0.605; this.obj.add(hole);
    this.blades = new THREE.Group(); this.blades.position.z = 0.64; this.obj.add(this.blades);
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), MAT.fanBlade); b.scale.set(0.09, 0.17, 0.03); b.position.y = 0.17; const h = new THREE.Group(); h.rotation.z = i / 4 * TAU; b.rotation.y = 0.4; h.add(b); this.blades.add(h); }
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), MAT.red); hub.position.z = 0.66; this.obj.add(hub);
    const noz = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.26, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })); noz.position.set(dir[0] * 0.3, dir[1] * 0.3, 0.68); noz.rotation.z = a - Math.PI / 2; this.obj.add(noz);
  }
  save() { return { alive: true, b: [] }; }
  step(dt) {
    const [dx, dy] = this.d, px = -dy, py = dx, ox = this.x + dx * 0.3, oy = this.y + dy * 0.3, MAX = 6.5;
    this.lanes = [-0.3, 0, 0.3].map(off => {
      const sx = ox + px * off, sy = oy + py * off; let best = 1;
      this.g.world.rayCast({ x: sx, y: sy }, { x: sx + dx * MAX, y: sy + dy * MAX }, (f, p, n, frac) => {
        const u = f.getUserData(), cat = f.getFilterCategoryBits();
        if (cat & (CAT.BLOB | CAT.GERM | CAT.BEE) || (u && u.blockWind === false)) return -1;
        if (frac < best) best = frac; return frac;
      });
      return best * MAX;
    });
    for (const e of this.g.windTargets()) {
      const c = e.center(), al = (c.x - ox) * dx + (c.y - oy) * dy, ac = (c.x - ox) * px + (c.y - oy) * py;
      if (Math.abs(ac) > 0.7 || al < -0.2) continue;
      const L = this.lanes[ac < -0.15 ? 0 : ac > 0.15 ? 2 : 1];
      if (al > L) continue;
      const v = e.velocity ? e.velocity() : { x: 0, y: 0 }, across = v.x * px + v.y * py, along = v.x * dx + v.y * dy;
      const k = 11 * (1 - 0.5 * al / MAX) - Math.max(0, along - 5) * 3;
      const side = across * 2.5 + ac * 9; // damp sideways motion and pull toward the middle of the wind
      e.push(dx * k - px * side, -GRAVITY + dy * k - py * side);
    }
  }
  sync(dt) {
    this.t += dt; this.blades.rotation.z = -this.t * 18;
    const [dx, dy] = this.d, px = -dy, py = dx;
    if (Math.random() < dt * 22) {
      const li = (Math.random() * 3) | 0, off = (li - 1) * 0.3 + (Math.random() - 0.5) * 0.25, L = this.lanes[li], sp = 6;
      if (L > 0.4) R.fx.spawn(this.x + dx * 0.4 + px * off, this.y + dy * 0.4 + py * off, PLANE_Z + 0.4, dx * sp, dy * sp, 0, 0.06, '#ffffff', L / sp, 0, false);
    }
  }
}

// pipes: whoever comes close to an IN mouth comes out of its OUT pipe
export class Pipe extends Ent {
  constructor(g, x, y, dir, kind, pair) {
    super(g); mats(); Object.assign(this, { x, y, d: dir, kind, pair, other: null, queue: [] });
    const a = dirAngle(dir);
    g.ground.createFixture({ shape: new Box(0.3, 0.46, { x: x - dir[0] * 0.05, y: y - dir[1] * 0.05 }, a), friction: 0.5, filterCategoryBits: CAT.TERRAIN, userData: 'pipe' });
    this.mx = x + dir[0] * 0.4; this.my = y + dir[1] * 0.4;
    this.obj = new THREE.Group(); this.obj.position.set(x, y, PLANE_Z); this.obj.rotation.z = a; g.group.add(this.obj);
    const mat = MAT.pipe[pair % 3];
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.7, 28, 1, true), mat); tube.rotation.z = Math.PI / 2; this.obj.add(tube);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.09, 10, 28), mat); rim.rotation.y = Math.PI / 2; rim.position.x = 0.36; this.obj.add(rim);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.4, 24), MAT.hole); hole.rotation.y = Math.PI / 2; hole.position.x = 0.1; this.obj.add(hole);
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.26, 3), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    arrow.rotation.z = kind === 'in' ? Math.PI / 2 : -Math.PI / 2; arrow.position.set(0, 0, 0.58); this.obj.add(arrow);
    this.t = 0;
  }
  save() { return { alive: true, b: [], q: this.queue.map(q => [q.e.id, q.t]) }; }
  load(s) { this.queue = (s.q || []).map(([id, t]) => { const e = this.g.ents[id]; e.setTransit(true); return { e, t }; }); }
  step(dt) {
    if (this.kind !== 'in' || !this.other) return;
    for (const e of this.g.travellers()) {
      if (e.transit) continue;
      const c = e.center(); if (Math.hypot(c.x - this.mx, c.y - this.my) < 0.5 + e.reach(c) * 0.5) { e.setTransit(true); this.queue.push({ e, t: 0.45 }); this.g.sfx('suck'); R.fx.burst(this.mx, this.my, PLANE_Z + 0.4, 8, 3, 0.07, ['#ffffff', '#c8f7ff'], 0.5, 0); }
    }
    for (let i = this.queue.length - 1; i >= 0; i--) {
      const q = this.queue[i]; q.t -= dt; if (q.t > 0) continue;
      const o = this.other, r = q.e.reach ? q.e.reach(q.e.center()) : 0.4;
      if (!q.e.alive) { this.queue.splice(i, 1); continue; }
      q.e.moveTo(o.mx + o.d[0] * (r + 0.15), o.my + o.d[1] * (r + 0.15), o.d[0] * 5.5, o.d[1] * 5.5);
      q.e.setTransit(false); this.queue.splice(i, 1); this.g.sfx('pop');
      R.fx.burst(o.mx, o.my, PLANE_Z + 0.4, 10, 4, 0.08, ['#ffffff', '#d6fbff'], 0.6, 0.3);
    }
  }
  sync(dt) { this.t += dt; if (this.kind === 'in' && Math.random() < dt * 8) { const a = Math.random() * TAU; R.fx.spawn(this.mx + Math.cos(a) * 0.9, this.my + Math.sin(a) * 0.9, PLANE_Z + 0.3, -Math.cos(a) * 2, -Math.sin(a) * 2, 0, 0.04, '#ffffff', 0.4, 0); } }
}

// beehive and its bees: bees hammer at the walls toward Bobo and sting on touch
export class Hive extends Ent {
  constructor(g, x, y) {
    super(g); mats(); this.x = x; this.y = y;
    g.ground.createFixture({ shape: new Circle({ x, y }, 0.34), friction: 0.5, filterCategoryBits: CAT.TERRAIN, userData: 'hive' });
    this.obj = new THREE.Group(); this.obj.position.set(x, y, PLANE_Z); g.group.add(this.obj);
    for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.42 - Math.abs(i - 1.5) * 0.08, 0.42 - Math.abs(i - 1.5) * 0.08, 0.2, 6), MAT.hive); m.position.y = (i - 1.5) * 0.19; m.scale.z = 1.3; this.obj.add(m); }
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16), MAT.hole); hole.position.set(0, -0.05, 0.5); this.obj.add(hole);
  }
  save() { return { alive: true, b: [] }; }
}
export class Bee extends Prop {
  constructor(g, x, y) {
    super(g); mats(); this.phase = 0; this.timer = Math.random() * 0.4; this.dir = [0, 1]; this.t = Math.random() * 5; this.blockWind = false;
    this.body = g.world.createBody({ type: 'dynamic', position: { x, y }, allowSleep: false, gravityScale: 0, linearDamping: 1.4, fixedRotation: true });
    this.body.createFixture({ shape: new Circle(0.13), density: 1, friction: 0.2, restitution: 0.4, filterCategoryBits: CAT.BEE, filterMaskBits: CAT.TERRAIN | CAT.PROP, userData: this });
    this.obj = new THREE.Group(); g.group.add(this.obj);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), MAT.bee); b.scale.set(1.25, 1, 1); this.obj.add(b);
    for (const sx of [-0.06, 0.06]) { const s = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.028, 6, 16), MAT.dark); s.rotation.y = Math.PI / 2; s.position.x = sx; this.obj.add(s); }
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), MAT.dark); eye.position.set(0.15, 0.04, 0.08); this.obj.add(eye);
    this.wings = [-1, 1].map(s => { const w = new THREE.Mesh(new THREE.CircleGeometry(0.12, 12), MAT.wing); w.position.set(-0.02, 0.15, s * 0.05); w.scale.set(1, 0.6, 1); this.obj.add(w); return w; });
  }
  reach() { return 0.13; }
  velocity() { const v = this.body.getLinearVelocity(); return { x: v.x, y: v.y }; }
  save() { return { ...super.save(), phase: this.phase, timer: this.timer, dir: this.dir }; }
  load(s) { super.load(s); if (s.alive) Object.assign(this, { phase: s.phase, timer: s.timer, dir: s.dir }); }
  kill() { if (!this.alive) return; this.last = this.center(); this.vanish(); }
  step(dt) {
    if (!this.alive) return;
    const c = this.center(), tg = this.g.nearestPlayer(c);
    this.timer -= dt;
    if (this.timer <= 0) {
      this.phase = (this.phase + 1) % 2;
      if (this.phase === 0) { // aim near the target, never quite straight, so strikes slide along walls
        let ax = 0, ay = 1; if (tg) { const t = tg.center(); ax = t.x - c.x; ay = t.y - c.y; }
        const a = Math.atan2(ay, ax) + (this.g.rand() - 0.5) * 1.8; this.dir = [Math.cos(a), Math.sin(a)]; this.timer = 0.5;
      } else this.timer = 0.28;
    }
    const k = this.phase === 0 ? 16 : -9; this.push(this.dir[0] * k, this.dir[1] * k);
    const v = this.body.getLinearVelocity(), sp = Math.hypot(v.x, v.y); if (sp > 4.2) this.body.setLinearVelocity({ x: v.x * 4.2 / sp, y: v.y * 4.2 / sp });
  }
  sync(dt) {
    if (!this.alive) return; this.t += dt; super.sync(dt);
    const v = this.body.getLinearVelocity(); this.obj.rotation.z = 0; this.obj.scale.x = v.x < 0 ? -1 : 1;
    this.obj.position.z = PLANE_Z + 0.2 + Math.sin(this.t * 7) * 0.05;
    for (const w of this.wings) w.rotation.x = Math.sin(this.t * 90) * 0.9;
  }
}
export { Polygon };
