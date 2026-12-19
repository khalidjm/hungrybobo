// Three.js scene: renderer, camera fit, lights, per-world look (textures, sky, backdrop) and particles.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CORE_W, CORE_H, DEPTH } from './config.js';

export const R = {};
// Orthographic camera tipped down a little: every top surface shows, and touch maps 1:1 to the sand.
const PITCH = 16 * Math.PI / 180, COS = Math.cos(PITCH), SIN = Math.sin(PITCH);

export function initRender(canvas) {
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  gl.outputColorSpace = THREE.SRGBColorSpace;
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(gl);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400);
  const hemi = new THREE.HemisphereLight('#ffffff', '#806040', 1.1);
  const sun = new THREE.DirectionalLight('#fff4e0', 2.0); sun.position.set(-5, 9, 12);
  scene.add(hemi, sun, sun.target);
  Object.assign(R, { gl, scene, cam, hemi, sun, W: 1, H: 1, s: 40, cx: CORE_W / 2, cy: CORE_H / 2, shake: 0 });
  R.level = new THREE.Group(); scene.add(R.level);
  R.backdrop = new THREE.Group(); scene.add(R.backdrop);
  R.fx = new Particles(scene);
  R.glow = new Glow(scene);
  return R;
}

// Fit the 9 x 16 core (plus a small rim) into the screen area that the HUD leaves free.
// focus: the world rect {x, y, w, h} to fit in the free area; the whole core by default
export function layout(W, H, ins, f = { x: 0, y: 0, w: CORE_W, h: CORE_H }) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  R.gl.setPixelRatio(dpr); R.gl.setSize(W, H, false);
  const ax0 = ins.l + 6, ax1 = W - ins.r - 6, ay0 = ins.t, ay1 = H - ins.b;
  const s = Math.min((ax1 - ax0) / (f.w + 0.5), (ay1 - ay0) / (f.h * COS + DEPTH * SIN + 0.4));
  const mx = (ax0 + ax1) / 2, my = (ay0 + ay1) / 2;
  R.W = W; R.H = H; R.s = s;
  // the focus rect's middle (half way back in depth) sits at the middle of the free area
  R.cx = f.x + f.w / 2 + (W / 2 - mx) / s; R.cy = f.y + f.h / 2 + DEPTH / 2 * SIN / COS - (H / 2 - my) / (s * COS);
  const c = R.cam; c.left = -W / 2 / s; c.right = W / 2 / s; c.top = H / 2 / s; c.bottom = -H / 2 / s; c.updateProjectionMatrix();
  R.dist = 150;
  aim(0, 0);
  R.backdrop.position.set(R.cx - CORE_W / 2, R.cy - CORE_H / 2, 0); // backdrop follows the camera, so it sits the same on every screen
}
function aim(dx, dy) {
  R.cam.position.set(R.cx + dx, R.cy + dy + SIN * R.dist, COS * R.dist); R.cam.lookAt(R.cx + dx, R.cy + dy, 0);
}
// What the camera sees on the plane z (world rect). A point at depth z shows z*tan(pitch) higher.
export function visible(z = 0) {
  const hw = R.W / R.s / 2, hh = R.H / R.s / 2 / COS, up = -z * SIN / COS;
  return { x0: R.cx - hw, x1: R.cx + hw, y0: R.cy - hh - up, y1: R.cy + hh - up };
}
export const toWorld = (px, py) => ({ x: R.cx + (px - R.W / 2) / R.s, y: R.cy - (py - R.H / 2) / (R.s * COS) });
export const toScreen = (x, y, z = 0) => ({ x: R.W / 2 + (x - R.cx) * R.s, y: R.H / 2 - ((y - R.cy) * COS - z * SIN) * R.s });

export function draw(dt) {
  R.shake = Math.max(0, R.shake - dt * 2.5);
  const k = R.shake * R.shake * 0.25;
  aim((Math.random() - 0.5) * k, (Math.random() - 0.5) * k);
  R.fx.update(dt); R.glow.update(dt);
  R.gl.render(R.scene, R.cam);
}

// ---------- textures ----------
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function canvasTex(size, paint, repeat = true) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d'); paint(x, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4; return t;
}
const shade = (hex, f) => { const c = new THREE.Color(hex); c.multiplyScalar(f); return '#' + c.getHexString(); };
function dots(x, n, size, colors, rmin, rmax) {
  for (let i = 0; i < n; i++) {
    const px = rnd() * size, py = rnd() * size, r = rmin + rnd() * (rmax - rmin);
    x.fillStyle = colors[(rnd() * colors.length) | 0];
    for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) { x.beginPath(); x.ellipse(px + ox, py + oy, r, r * (0.7 + rnd() * 0.3), rnd() * 3, 0, 7); x.fill(); }
  }
}
export function makeTextures(w) {
  const sand = canvasTex(512, (x, n) => {
    x.fillStyle = w.sand[0]; x.fillRect(0, 0, n, n);
    dots(x, 70, n, [shade(w.sand[1], 1) + '30', shade(w.sand[0], 1.08) + '30'], 30, 70); // soft patches
    dots(x, 3200, n, [shade(w.sand[0], 1.14) + 'cc', shade(w.sand[1], 0.84) + 'aa', shade(w.sand[0], 0.9) + 'cc'], 0.8, 2.2);
    dots(x, 90, n, [shade(w.sand[1], 0.72) + 'ee', shade(w.sand[0], 1.22) + 'ee', shade(w.rock, 1.05) + 'ee'], 2.5, 6);
  });
  const back = canvasTex(512, (x, n) => {
    x.fillStyle = w.back; x.fillRect(0, 0, n, n);
    dots(x, 1400, n, [shade(w.back, 1.25) + '99', shade(w.back, 0.7) + 'aa'], 1, 3);
    dots(x, 80, n, [shade(w.back, 1.45) + 'cc', shade(w.back, 1.2) + 'cc'], 5, 14);
  });
  const rock = canvasTex(512, (x, n) => {
    x.fillStyle = w.rock; x.fillRect(0, 0, n, n);
    dots(x, 260, n, [shade(w.rock, 1.12) + '66', shade(w.rock, 0.86) + '66'], 10, 40);
    dots(x, 1600, n, [shade(w.rock, 1.3) + '88', shade(w.rock, 0.7) + '88'], 0.8, 2);
    x.strokeStyle = shade(w.rock, 0.6) + '99'; x.lineWidth = 2;
    for (let i = 0; i < 14; i++) { let px = rnd() * n, py = rnd() * n; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (rnd() - 0.5) * 60; py += (rnd() - 0.5) * 60; x.lineTo(px, py); } x.stroke(); }
  });
  return { sand, back, rock };
}
export const woodTex = (() => { let t; return () => t || (t = canvasTex(256, (x, n) => {
  x.fillStyle = '#c98a4b'; x.fillRect(0, 0, n, n);
  for (let i = 0; i < 40; i++) { x.strokeStyle = (rnd() > 0.5 ? '#a86b35' : '#dda066') + '88'; x.lineWidth = 1 + rnd() * 3; x.beginPath(); const y = rnd() * n; x.moveTo(0, y); x.bezierCurveTo(n / 3, y + (rnd() - 0.5) * 12, n * 2 / 3, y + (rnd() - 0.5) * 12, n, y); x.stroke(); }
  x.fillStyle = '#8a5428'; for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(rnd() * n, rnd() * n, 9, 4, 0, 0, 7); x.fill(); }
})); })();
export const crateTex = (() => { let t; return () => t || (t = canvasTex(256, (x, n) => {
  x.drawImage(woodTex().image, 0, 0);
  x.strokeStyle = '#7a4a22'; x.lineWidth = 26; x.strokeRect(13, 13, n - 26, n - 26);
  x.beginPath(); x.moveTo(20, 20); x.lineTo(n - 20, n - 20); x.stroke();
  x.fillStyle = '#d9d9d9'; for (const [px, py] of [[13, 13], [n - 13, 13], [13, n - 13], [n - 13, n - 13]]) { x.beginPath(); x.arc(px, py, 7, 0, 7); x.fill(); }
}, false)); })();
export const brickTex = (() => { let t; return () => t || (t = canvasTex(256, (x, n) => {
  x.fillStyle = '#e8d6c0'; x.fillRect(0, 0, n, n);
  const h = n / 4;
  for (let r = 0; r < 4; r++) for (let c = -1; c < 3; c++) {
    const ox = (r % 2) * n / 4, px = c * n / 2 + ox;
    x.fillStyle = ['#c4573a', '#b54a31', '#cf6444'][(r + c + 3) % 3]; x.fillRect(px + 4, r * h + 4, n / 2 - 8, h - 8);
    x.fillStyle = '#ffffff22'; x.fillRect(px + 4, r * h + 4, n / 2 - 8, 6);
  }
})); })();
export const glowTex = (() => { let t; return () => t || (t = canvasTex(128, (x, n) => {
  const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  g.addColorStop(0, '#ffffffff'); g.addColorStop(0.35, '#ffffff88'); g.addColorStop(1, '#ffffff00');
  x.fillStyle = g; x.fillRect(0, 0, n, n);
}, false)); })();
export const shadowTex = (() => { let t; return () => t || (t = canvasTex(128, (x, n) => {
  const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  g.addColorStop(0, '#000000aa'); g.addColorStop(0.6, '#00000044'); g.addColorStop(1, '#00000000');
  x.fillStyle = g; x.fillRect(0, 0, n, n);
}, false)); })();

// ---------- world look ----------
let look = null;
export function setWorld(w) {
  if (look?.key === w.key) return look;
  if (look) { for (const k of ['sand', 'back', 'rock']) { look.mats[k].map.dispose(); look.mats[k].dispose(); } }
  R.backdrop.clear();
  const tex = makeTextures(w);
  const mats = {
    sand: new THREE.MeshStandardMaterial({ map: tex.sand, vertexColors: true, roughness: 0.92, metalness: 0 }),
    back: new THREE.MeshStandardMaterial({ map: tex.back, roughness: 1, metalness: 0 }),
    rock: new THREE.MeshStandardMaterial({ map: tex.rock, vertexColors: true, roughness: 0.78, metalness: 0.02 }),
  };
  backdrop(w);
  R.hemi.color.set(w.key === 'cave' ? '#c9b8ff' : '#ffffff');
  R.hemi.groundColor.set(w.key === 'volcano' ? '#a04020' : '#806040');
  look = { key: w.key, mats, w };
  return look;
}

function backdrop(w) {
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(400, 260), new THREE.ShaderMaterial({
    uniforms: { a: { value: new THREE.Color(w.sky[0]) }, b: { value: new THREE.Color(w.sky[1]) } },
    vertexShader: 'varying float vy; void main(){ vy = (position.y + 130.0) / 260.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 a; uniform vec3 b; varying float vy; void main(){ float t = smoothstep(0.45, 0.6, vy); gl_FragColor = vec4(mix(b, a, t), 1.0);\n#include <colorspace_fragment>\n}',
    depthWrite: false,
  }));
  sky.position.set(CORE_W / 2, CORE_H / 2, -60); sky.renderOrder = -10;
  R.backdrop.add(sky);
  const hillMat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 1 });
  const hills = (z, base, amp, color, seed) => {
    const s = new THREE.Shape(); s.moveTo(-60, -40);
    for (let x = -60; x <= 70; x += 2) s.lineTo(x, base + Math.sin(x * 0.11 + seed) * amp + Math.sin(x * 0.27 + seed * 2) * amp * 0.4);
    s.lineTo(70, -40);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s, 4), hillMat(color)); m.position.z = z; R.backdrop.add(m);
  };
  hills(-24, 8.4, 1.8, w.hill[1], 1); hills(-14, 10, 1.3, w.hill[0], 4);
  const add = (geo, mat, x, y, z, sc = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.setScalar(sc); R.backdrop.add(m); return m; };
  if (w.deco === 'hills' || w.deco === 'sea' || w.deco === 'snow' || w.deco === 'trees') {
    const cm = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, emissive: '#ffffff', emissiveIntensity: 0.25 });
    const sg = new THREE.SphereGeometry(1, 16, 12);
    R.clouds = [];
    for (let i = 0; i < 5; i++) {
      const g = new THREE.Group();
      for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(sg, cm); m.position.set(k * 0.9 - 1.8, Math.sin(k * 1.7) * 0.3 + (k === 2 ? 0.4 : 0), 0); m.scale.set(1 + (k % 2) * 0.3, 0.75 + (k % 3) * 0.15, 0.6); g.add(m); }
      g.position.set(-14 + i * 8.5, 9.4 + (i % 3) * 1.3, -28); g.scale.setScalar(0.9 + (i % 2) * 0.4); R.backdrop.add(g); R.clouds.push(g);
    }
  } else R.clouds = [];
  if (w.deco === 'trees') {
    const tm = new THREE.MeshStandardMaterial({ color: '#2f8a4a', roughness: 0.9 }), trunk = new THREE.MeshStandardMaterial({ color: '#6b4a2f' });
    for (let i = 0; i < 9; i++) { const x = -16 + i * 5 + (i % 2) * 1.3; add(new THREE.ConeGeometry(1.4, 4, 8), tm, x, 11.8 + (i % 3) * 0.4, -14); add(new THREE.CylinderGeometry(0.25, 0.3, 1.2, 6), trunk, x, 9.4 + (i % 3) * 0.4, -14); }
  }
  if (w.deco === 'crystals') {
    const cmat = new THREE.MeshStandardMaterial({ color: '#b48cff', emissive: '#7b4dff', emissiveIntensity: 0.8, roughness: 0.2, flatShading: true });
    for (let i = 0; i < 12; i++) { const m = add(new THREE.OctahedronGeometry(0.8), cmat, -18 + i * 3.6, 10.2 + (i % 4) * 0.5, -14, 0.8 + (i % 3) * 0.5); m.scale.y *= 2; m.rotation.z = (i % 5 - 2) * 0.2; }
  }
  if (w.deco === 'volcano') {
    const v = add(new THREE.ConeGeometry(9, 9, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#5a3328', roughness: 1 }), 14, 5.5, -36);
    v.scale.y = 0.9;
    add(new THREE.SphereGeometry(2.4, 16, 10), new THREE.MeshBasicMaterial({ color: '#ff7a2a' }), 14, 9.6, -36.5).scale.y = 0.3;
  }
  if (w.deco === 'sea') {
    add(new THREE.PlaneGeometry(200, 6), new THREE.MeshStandardMaterial({ color: '#1fa7d6', roughness: 0.2, metalness: 0.1 }), 4, 7.4, -24);
  }
}

// ---------- particles (instanced, CPU simulated) ----------
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
class Particles {
  constructor(scene) {
    this.max = 700;
    this.solid = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ roughness: 0.7 }), this.max);
    this.solid.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.solid.frustumCulled = false;
    this.solid.setColorAt(0, _c.set('#fff')); scene.add(this.solid);
    this.list = [];
  }
  spawn(x, y, z, vx, vy, vz, size, color, life, grav = 1, flat = false) {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({ x, y, z, vx, vy, vz, size, color: _c.set(color).getHex(), life, t: 0, grav, rx: Math.random() * 6, ry: Math.random() * 6, vr: (Math.random() - 0.5) * 12, flat });
  }
  burst(x, y, z, n, speed, size, colors, life = 0.8, grav = 1, flat = false) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = speed * (0.35 + Math.random() * 0.65);
      this.spawn(x, y, z, Math.cos(a) * s, Math.sin(a) * s + speed * 0.3, (Math.random() - 0.3) * speed * 0.5, size * (0.6 + Math.random() * 0.6), colors[(Math.random() * colors.length) | 0], life * (0.7 + Math.random() * 0.6), grav, flat);
    }
  }
  clear() { this.list.length = 0; }
  update(dt) {
    let n = 0;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i]; p.t += dt;
      if (p.t >= p.life) { this.list.splice(i, 1); continue; }
      p.vy -= 13 * p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rx += p.vr * dt; p.ry += p.vr * dt * 0.7;
      if (p.flat) { p.vx *= 1 - dt * 1.5; p.vy = Math.max(p.vy, -3); }
      const k = 1 - Math.pow(p.t / p.life, 3);
      _p.set(p.x, p.y, p.z); _e.set(p.rx, p.ry, 0); _q.setFromEuler(_e);
      _s.set(p.size * k, p.size * k * (p.flat ? 0.25 : 1), p.size * k);
      _m.compose(_p, _q, _s); this.solid.setMatrixAt(n, _m); this.solid.setColorAt(n, _c.setHex(p.color)); n++;
    }
    this.solid.count = n; this.solid.instanceMatrix.needsUpdate = true; if (this.solid.instanceColor) this.solid.instanceColor.needsUpdate = true;
  }
}
// additive glow flashes (explosions, eats, sparks)
class Glow {
  constructor(scene) {
    this.max = 80;
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), this.max);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.setColorAt(0, _c.set('#fff')); scene.add(this.mesh);
    this.list = [];
  }
  add(x, y, z, size, color, life, grow = 1) { if (this.list.length >= this.max) this.list.shift(); this.list.push({ x, y, z, size, color: _c.set(color).getHex(), life, t: 0, grow }); }
  clear() { this.list.length = 0; }
  update(dt) {
    let n = 0;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const g = this.list[i]; g.t += dt; if (g.t >= g.life) { this.list.splice(i, 1); continue; }
      const k = g.t / g.life, sz = g.size * (1 + (g.grow - 1) * k), a = 1 - k;
      _m.compose(_p.set(g.x, g.y, g.z), _q.identity(), _s.set(sz, sz, 1)); this.mesh.setMatrixAt(n, _m);
      this.mesh.setColorAt(n, _c.setHex(g.color).multiplyScalar(a)); n++;
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
export { DEPTH };
