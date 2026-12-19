// App: screens, touch, saving, hints, and the frame loop.
import * as THREE from 'three';
import { initRender, layout, toWorld, toScreen, draw, setWorld, R } from './render.js';
import { Game } from './game.js';
import { LEVELS, DEMO, TIPS } from './levels.js';
import { WORLDS } from './config.js';
import * as audio from './audio.js';
import { HATS, COLORS, hatMaker } from './hats.js';
import { clamp } from './ent.js';

const $ = id => document.getElementById(id);
const fmt = new Intl.NumberFormat('ar', { numberingSystem: 'arab' }), ar = n => fmt.format(n);
const PER = 10, KEY = 'hungrybobo.save', TEST = /[?&]test/.test(location.search);

// ---------- saved progress (own key, games on this site share storage) ----------
const S = Object.assign({ done: [], hat: 'none', color: COLORS[0].id, sound: true, music: true, tilt: false, tips: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
const save = () => { if (!TEST) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const doneCount = () => S.done.filter(Boolean).length;
const isOpen = i => i === 0 || !!S.done[i - 1] || !!S.done[i];
const firstTodo = () => { for (let i = 0; i < LEVELS.length; i++) if (!S.done[i]) return i; return 0; };
audio.setSound(S.sound); audio.A.music = S.music;

// ---------- setup ----------
const canvas = $('c');
initRender(canvas);
let mode = 'boot', paused = false, levelI = 0, look = null, hintOn = false, tutorial = false;
const game = new Game({
  sfx: (n) => audio.sfx(n),
  dust: (x, y, gone) => { audio.dig(gone); if (Math.random() < 0.6) R.fx.spawn(x + (Math.random() - 0.5) * 0.6, y + (Math.random() - 0.5) * 0.6, 0.1, (Math.random() - 0.5) * 3, Math.random() * 3, 1 + Math.random(), 0.05 + Math.random() * 0.05, look?.w.sand[Math.random() < 0.5 ? 0 : 1] || '#c98b52', 0.7); },
  end: (state, cause) => { if (mode === 'play') onEnd(state, cause); },
});
const skin = () => ({ color: S.color, hat: hatMaker(S.hat) });
const probe = document.createElement('div');
probe.style.cssText = 'position:absolute;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
document.body.appendChild(probe);
function insets() {
  const cs = getComputedStyle(probe), st = parseFloat(cs.paddingTop) || 0, sb = parseFloat(cs.paddingBottom) || 0, sl = parseFloat(cs.paddingLeft) || 0, sr = parseFloat(cs.paddingRight) || 0;
  const H = innerHeight;
  if (mode === 'ward') return { t: st + 64, b: H * 0.56, l: sl, r: sr };
  if (mode === 'home') return { t: st + H * 0.16, b: sb + 210, l: sl, r: sr };
  return { t: st + 70, b: sb + 96, l: sl, r: sr };
}
const WARD_FOCUS = { x: 2.35, y: 9.85, w: 3.8, h: 2.6 }; // around Bobo's spot in the demo map (cell 8,10)
function relayout() { layout(innerWidth, innerHeight, insets(), mode === 'ward' ? WARD_FOCUS : undefined); }
addEventListener('resize', () => { relayout(); placeHints(); });

// ---------- levels ----------
const FIELD_VIEW = { x0: -20, x1: 29, y0: -10, y1: 21 }; // the widest view: home screen on iPad mini landscape
function loadInto(lv, opts = {}) {
  look = setWorld(WORLDS[opts.world ?? 0]);
  // one field size for every screen, so turning the iPad mid-level never shows past the sand
  game.load(lv, { view: opts.view || FIELD_VIEW, mats: look.mats, skin: skin(), demo: opts.demo, snap: opts.snap, undo: opts.undo });
}
function showDemo() {
  loadInto(DEMO, { demo: true, world: 0 });
}
let fading = false;
function fade(fn) {
  if (TEST) { fn(); return; }
  if (fading) return; // a second tap during the fade would run the action again (skipped a level)
  fading = true; $('fade').classList.add('on');
  setTimeout(() => { fn(); requestAnimationFrame(() => { $('fade').classList.remove('on'); fading = false; }); }, 230);
}
function setMode(m) {
  mode = m;
  for (const id of ['home', 'levels', 'ward']) $(id).hidden = id !== m;
  $('hud').hidden = m !== 'play';
  relayout();
}
function startLevel(i, opts = {}) {
  i = clamp(i, 0, LEVELS.length - 1); levelI = i;
  closeSheet(); paused = false;
  setMode('play');
  loadInto(LEVELS[i], { world: Math.floor(i / PER), snap: opts.snap, undo: opts.undo || [] });
  $('lvl').textContent = 'المرحلة ' + ar(i + 1);
  $('germs').innerHTML = game.germs.map(() => '<i></i>').join('');
  hintOn = !opts.snap && i < 2 && !S.done[i]; tutorial = hintOn && i === 0;
  buildHints();
  const tip = LEVELS[i].tip;
  if (tip && !S.tips[tip] && !opts.snap) { S.tips[tip] = 1; save(); setTimeout(() => showTip(tip), 350); }
}
function restart() { audio.sfx('tap'); fade(() => startLevel(levelI)); }
function undo() {
  const st = game.undoStack; if (!st.length) { buzz($('bUndo')); return; }
  audio.sfx('undo');
  const snap = st.pop(); closeSheet(); paused = false;
  loadInto(LEVELS[levelI], { world: Math.floor(levelI / PER), snap, undo: st });
  $('germs').innerHTML = game.germs.map(() => '<i></i>').join(''); buildHints();
}
function buzz(el) { el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 220 }); }

// ---------- hints: dotted strokes on the sand, numbered ----------
let hintGroup = null, hintDots = [], hintNums = [];
function buildHints() {
  if (hintGroup) { hintGroup.removeFromParent(); hintGroup.traverse(o => o.geometry?.dispose()); }
  hintNums.forEach(n => n.remove()); hintNums = []; hintDots = [];
  hintGroup = new THREE.Group(); R.level.add(hintGroup);
  const dot = new THREE.SphereGeometry(0.075, 10, 8);
  game.hints.forEach((pts, k) => {
    const list = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 0.3));
      for (let s = 0; s < n; s++) list.push([a.x + (b.x - a.x) * s / n, a.y + (b.y - a.y) * s / n]);
    }
    const last = pts[pts.length - 1]; list.push([last.x, last.y]);
    const mat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthTest: false });
    const im = new THREE.InstancedMesh(dot, mat, list.length); im.renderOrder = 9;
    const m = new THREE.Matrix4(); list.forEach((p, i) => { m.makeTranslation(p[0], p[1], 0.2); im.setMatrixAt(i, m); });
    hintGroup.add(im); hintDots.push({ im, list, mat });
    const el = document.createElement('div'); el.className = 'hn'; el.textContent = ar(k + 1); $('app').appendChild(el); hintNums.push(el);
  });
  placeHints();
}
function placeHints() {
  hintNums.forEach((el, k) => { const p = game.hints[k][0], s = toScreen(p.x, p.y); el.style.left = s.x + 'px'; el.style.top = s.y + 'px'; });
}
let hintCheck = 0;
function updateHints(dt, t) {
  if (!hintGroup) return;
  hintCheck -= dt;
  if (hintCheck < 0 && game.state === 'play') { hintCheck = 0.2; while (game.hintStep < game.hints.length && game.hintDone(game.hintStep)) game.hintStep++; }
  const show = hintOn && mode === 'play';
  hintGroup.visible = show; $('bHint').classList.toggle('on', hintOn);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  hintDots.forEach((h, k) => {
    const cur = k === game.hintStep, done = k < game.hintStep;
    h.im.visible = show && !done; hintNums[k].hidden = !show || done; hintNums[k].classList.toggle('dim', !cur);
    if (!h.im.visible) return;
    h.mat.color.set(cur ? '#ffe14d' : '#ffffff'); h.mat.opacity = cur ? 1 : 0.4;
    h.list.forEach((p, i) => { const k2 = cur ? 0.75 + 0.45 * Math.max(0, Math.sin(t * 6 - i * 0.5)) : 0.6; m.compose(v.set(p[0], p[1], 0.2), q, sc.set(k2, k2, k2)); h.im.setMatrixAt(i, m); });
    h.im.instanceMatrix.needsUpdate = true;
  });
  // the hand shows level 1 how to draw
  const hand = $('hand'), pts = game.hints[game.hintStep];
  const handOn = !!(tutorial && show && pts && !game.stroke);
  hand.toggleAttribute('hidden', !handOn); // an <svg> has no .hidden property
  if (handOn) {
    const len = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); len.push(l); tot += l; }
    let d = ((t % 2.2) / 1.6) * tot, i = 0; d = Math.min(d, tot); while (i < len.length - 1 && d > len[i]) { d -= len[i]; i++; }
    const a = pts[i], b = pts[i + 1] || a, f = len[i] ? d / len[i] : 0, s = toScreen(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f);
    hand.style.left = s.x + 'px'; hand.style.top = s.y + 'px';
  }
}

// ---------- touch ----------
// The finger that moves draws. A thumb resting on the screen while a child holds the iPad never moves, so it never
// keeps the line; a second finger takes the line over only once the drawing finger is still (or Safari lost its lift-off).
let pointer = null;
const fingers = new Map(); // pointerId -> where it went down and when it last moved
const rel = e => { const r = canvas.getBoundingClientRect(); return toWorld(e.clientX - r.left, e.clientY - r.top); };
function begin(id, at) { const w = rel(at); if (game.strokeStart(w.x, w.y)) { pointer = id; tutorial = false; } }
canvas.addEventListener('pointerdown', e => {
  audio.unlock();
  if (mode !== 'play' || paused) return;
  fingers.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY, lx: e.clientX, ly: e.clientY, moved: false, t: performance.now() });
  canvas.setPointerCapture(e.pointerId);
  if (pointer === null) begin(e.pointerId, e);
});
canvas.addEventListener('pointermove', e => {
  const f = fingers.get(e.pointerId); if (!f || mode !== 'play' || paused) return;
  const now = performance.now();
  if (Math.hypot(e.clientX - f.lx, e.clientY - f.ly) > 2) f.t = now; // a resting thumb only jitters a pixel or so
  f.lx = e.clientX; f.ly = e.clientY;
  if (Math.hypot(e.clientX - f.clientX, e.clientY - f.clientY) > 12) f.moved = true;
  if (e.pointerId !== pointer) {
    const cur = fingers.get(pointer);
    if (!f.moved || (cur && now - cur.t < 250)) return; // the drawing finger is still moving: keep it
    game.strokeEnd(); pointer = null; begin(e.pointerId, f); // the line starts where this finger first touched
    if (pointer === null) return;
  }
  for (const ev of (e.getCoalescedEvents?.() || [e])) { const w = rel(ev); game.strokeMove(w.x, w.y); }
});
const up = e => { fingers.delete(e.pointerId); if (e.pointerId !== pointer) return; pointer = null; game.strokeEnd(); };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('lostpointercapture', up);
let tiltAsked = false;
document.addEventListener('pointerdown', () => {
  audio.unlock();
  // iOS may forget the motion permission when the app reopens; asking again inside a touch is silent once granted
  if (S.tilt && !tiltAsked && window.DeviceOrientationEvent?.requestPermission) { tiltAsked = true; DeviceOrientationEvent.requestPermission().catch(() => {}); }
}, { capture: true });

// tilt to roll (optional, asked for only when turned on)
let tiltX = 0;
addEventListener('deviceorientation', e => {
  const a = (screen.orientation?.angle ?? window.orientation ?? 0) % 360, g = e.gamma || 0, b = e.beta || 0;
  tiltX = a === 90 ? b : a === 270 || a === -90 ? -b : a === 180 ? -g : g;
});
async function setTilt(on) {
  if (on && typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) {
    try { on = (await DeviceOrientationEvent.requestPermission()) === 'granted'; } catch { on = false; }
  }
  S.tilt = on; save(); return on;
}

// ---------- sheets ----------
const ICON = {
  sound: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5V6l10-2v11.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="6.5" cy="17.5" r="2.8"/><circle cx="16.5" cy="15.5" r="2.8"/></svg>',
  tilt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2.5" transform="rotate(-18 12 12)"/><path d="M3 20h18" stroke-linecap="round"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};
const FACE = $('splash').querySelector('svg').outerHTML.replace('class="blob"', 'class="face"');
function openSheet(html, on = {}) {
  const card = $('card'); card.innerHTML = html;
  const at = performance.now();
  card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { if (!TEST && performance.now() - at < 700) return; audio.sfx('tap'); on[b.dataset.a]?.(b); })); // a child still tapping the game must not hit a button that just appeared
  $('sheet').classList.add('on');
}
function closeSheet() { $('sheet').classList.remove('on'); }
const toggles = () => `<div class="toggles">
  <button class="tg ${S.sound ? '' : 'off'}" data-a="snd" aria-label="الأصوات">${ICON.sound}</button>
  <button class="tg ${S.music ? '' : 'off'}" data-a="mus" aria-label="الموسيقى">${ICON.music}</button>
  <button class="tg ${S.tilt ? '' : 'off'}" data-a="tlt" aria-label="الإمالة">${ICON.tilt}</button></div>`;
const toggleActs = {
  snd: b => { S.sound = !S.sound; audio.setSound(S.sound); b.classList.toggle('off', !S.sound); save(); },
  mus: b => { S.music = !S.music; audio.setMusic(S.music); b.classList.toggle('off', !S.music); save(); },
  tlt: async b => { b.classList.toggle('off', !(await setTilt(!S.tilt))); },
};
function pause() {
  if (mode !== 'play' || game.state !== 'play') return;
  paused = true; game.strokeEnd(); pointer = null;
  openSheet(`<h2>استراحة</h2><p>المرحلة ${ar(levelI + 1)}</p>${toggles()}
    <button class="btn main" data-a="go">كمّل</button>
    <div class="row2"><button class="btn" data-a="re">من جديد</button><button class="btn" data-a="map">المراحل</button></div>
    <button class="btn" data-a="home">الرئيسية</button>`,
  { ...toggleActs, go: () => { closeSheet(); paused = false; }, re: restart, map: () => fade(openMap), home: () => fade(goHome) });
}
function settings() {
  openSheet(`<h2>الإعدادات</h2><p>الإمالة: ميّل الجهاز حتى يتدحرج بوبو</p>${toggles()}<button class="btn main" data-a="ok">تمام</button>`, { ...toggleActs, ok: closeSheet });
}
function showTip(key) {
  const t = TIPS[key]; if (!t || mode !== 'play') return;
  paused = true;
  openSheet(`<h2>${t[0]}</h2><p>${t[1]}</p><button class="btn main" data-a="ok">فهمت</button>`, { ok: () => { closeSheet(); paused = false; } });
}
const WIN = ['أحسنت', 'شاطر', 'عاشت إيدك', 'بوبو شبع', 'روعة'];
const CAUSE = {
  eaten: 'الجرثومة الحمرة أكبر من بوبو فأكلته. خلّيه ياكل الصغار أول حتى يكبر',
  laser: 'الليزر حرق بوبو', lava: 'بوبو وقع بالحمم', spike: 'الشوك فقّع بوبو', bomb: 'القنبلة فجّرت بوبو', bee: 'النحلة لسعت بوبو',
  germ: 'راحت جرثومة قبل لا ياكلها بوبو. لازم ياكلهن كلهن', baby: 'الجرثومة وصلت للصغيّر',
};
function onEnd(state, cause) {
  if (state === 'won') {
    const before = doneCount(); S.done[levelI] = true; save(); const after = doneCount();
    confetti();
    const news = after > before ? [...HATS.filter(h => h.at === after && h.id !== 'none').map(h => `<img src="${thumb(h.id)}" alt="">`), ...COLORS.filter(c => c.at === after).map(c => `<span class="sw" style="background:${c.id}"></span>`)] : [];
    const last = levelI === LEVELS.length - 1;
    openSheet(`${FACE}<h2>${last ? 'خلّصت كل المراحل' : WIN[(Math.random() * WIN.length) | 0]}</h2>
      ${last ? '<p>بوبو فخور بيك</p>' : '<p></p>'}
      ${news.length ? `<div class="new">${news.join('')}<span>لبسة جديدة بالخزانة</span></div>` : ''}
      <button class="btn main" data-a="next">${last ? 'الرئيسية' : 'التالي'}</button>
      <button class="btn" data-a="re">إعادة</button>`,
    { next: () => fade(() => last ? goHome() : startLevel(levelI + 1)), re: restart });
    setTimeout(() => audio.sfx('burp'), 150);
  } else {
    openSheet(`<h2>أوووه</h2><p>${CAUSE[cause] || ''}</p>
      <button class="btn main" data-a="undo">رجوع خطوة</button>
      <button class="btn" data-a="re">من جديد</button>`,
    { undo, re: restart });
  }
}

// ---------- level map and wardrobe ----------
function openMap() {
  setMode('levels'); closeSheet();
  const now = firstTodo();
  $('map').innerHTML = WORLDS.map((w, wi) => {
    const lv = LEVELS.slice(wi * PER, wi * PER + PER); if (!lv.length) return '';
    const done = lv.filter((_, k) => S.done[wi * PER + k]).length;
    return `<div class="world"><h3>${w.name}<small>${ar(done)} من ${ar(lv.length)}</small></h3><div class="grid">${lv.map((_, k) => {
      const i = wi * PER + k, open = isOpen(i), cls = S.done[i] ? 'done' : i === now ? 'now' : open ? 'open' : '';
      return `<button class="lv ${cls}" data-i="${i}" ${open ? '' : 'disabled'}>${open ? ar(i + 1) : ICON.lock}${S.done[i] ? `<span class="ok">${ICON.check}</span>` : ''}</button>`;
    }).join('')}</div></div>`;
  }).join('');
  $('map').querySelectorAll('.lv').forEach(b => b.addEventListener('click', () => { audio.sfx('tap'); fade(() => startLevel(+b.dataset.i)); }));
  requestAnimationFrame(() => $('map').querySelector('.now')?.scrollIntoView({ block: 'center' }));
}
function goHome() {
  closeSheet(); paused = false; hintOn = false; buildHints();
  setMode('home'); showDemo();
  $('playLv').textContent = 'المرحلة ' + ar(firstTodo() + 1);
}
function openWard() {
  setMode('ward');
  const n = doneCount();
  $('hats').innerHTML = HATS.map(h => `<button class="item ${S.hat === h.id ? 'sel' : ''} ${n >= h.at ? '' : 'lock'}" data-h="${h.id}" ${n >= h.at ? '' : 'disabled'}>${h.id === 'none' ? '<span class="none"></span>' : `<img src="${thumb(h.id)}" alt="">`}${n >= h.at ? '' : `<span class="lk">${ICON.lock}${ar(h.at)}</span>`}</button>`).join('');
  $('colors').innerHTML = COLORS.map(c => `<button class="item ${S.color === c.id ? 'sel' : ''} ${n >= c.at ? '' : 'lock'}" data-c="${c.id}" ${n >= c.at ? '' : 'disabled'}><span class="sw" style="background:${c.id}"></span>${n >= c.at ? '' : `<span class="lk">${ICON.lock}${ar(c.at)}</span>`}</button>`).join('');
  $('ward').querySelectorAll('[data-h]').forEach(b => b.addEventListener('click', () => { audio.sfx('tap'); S.hat = b.dataset.h; save(); openWard(); showDemo(); }));
  $('ward').querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => { audio.sfx('tap'); S.color = b.dataset.c; save(); openWard(); showDemo(); }));
}
// hat pictures, rendered once with the game's own renderer
const thumbs = {};
function thumb(id) {
  if (thumbs[id]) return thumbs[id];
  const make = hatMaker(id); if (!make) return '';
  const size = 128, rt = new THREE.WebGLRenderTarget(size, size, { colorSpace: THREE.SRGBColorSpace }), sc = new THREE.Scene();
  sc.environment = R.scene.environment; sc.add(new THREE.HemisphereLight('#fff', '#888', 1.5));
  const dl = new THREE.DirectionalLight('#fff', 2); dl.position.set(-2, 3, 4); sc.add(dl);
  const hat = make(); hat.rotation.set(0.25, -0.5, 0); sc.add(hat);
  const box = new THREE.Box3().setFromObject(hat), c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length() / 2;
  const cam = new THREE.PerspectiveCamera(30, 1, 0.01, 50); cam.position.set(c.x, c.y, c.z + r / Math.tan(15 * Math.PI / 180) * 1.05); cam.lookAt(c);
  R.gl.setRenderTarget(rt); R.gl.setClearColor(0x000000, 0); R.gl.clear(); R.gl.render(sc, cam); R.gl.setRenderTarget(null);
  const px = new Uint8Array(size * size * 4); R.gl.readRenderTargetPixels(rt, 0, 0, size, size, px); rt.dispose();
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const x = cv.getContext('2d'), img = x.createImageData(size, size);
  for (let y = 0; y < size; y++) img.data.set(px.subarray((size - 1 - y) * size * 4, (size - y) * size * 4), y * size * 4);
  x.putImageData(img, 0, 0);
  hat.traverse(o => o.geometry?.dispose());
  return (thumbs[id] = cv.toDataURL());
}

// ---------- confetti (2D, on top) ----------
const cf = $('confetti'), cx2 = cf.getContext('2d'); let bits = [];
function confetti() {
  cf.width = innerWidth * 2; cf.height = innerHeight * 2;
  const cols = ['#ffcc1a', '#25c7a5', '#ff4f8b', '#7a3dff', '#2f8bff', '#ff8a1f'];
  bits = Array.from({ length: 140 }, () => ({ x: Math.random() * cf.width, y: -Math.random() * cf.height * 0.5, vx: (Math.random() - 0.5) * 6, vy: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: cols[(Math.random() * cols.length) | 0], s: 10 + Math.random() * 12 }));
}
function drawConfetti() {
  if (!bits.length) return;
  cx2.clearRect(0, 0, cf.width, cf.height);
  bits = bits.filter(b => b.y < cf.height + 40);
  for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += 0.12; b.r += b.vr; cx2.save(); cx2.translate(b.x, b.y); cx2.rotate(b.r); cx2.fillStyle = b.c; cx2.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); cx2.restore(); }
  if (!bits.length) cx2.clearRect(0, 0, cf.width, cf.height);
}

// ---------- buttons ----------
const tap = (id, fn) => $(id).addEventListener('click', () => { audio.sfx('tap'); fn(); });
tap('bPause', pause); tap('bRestart', () => { if (game.state !== 'won') restart(); }); // the win is saved when the sheet opens
$('bUndo').addEventListener('click', () => { if (game.state === 'play' || game.state === 'lost') undo(); });
tap('bHint', () => { hintOn = !hintOn; if (hintOn) audio.sfx('hint'); });
tap('bPlay', () => fade(() => startLevel(firstTodo())));
tap('bLevels', () => fade(openMap));
tap('bWard', openWard);
tap('bGear', settings);
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => { audio.sfx('tap'); goHome(); }));
document.addEventListener('visibilitychange', () => { audio.suspend(document.hidden); if (document.hidden) pause(); });

// ---------- loop ----------
let last = performance.now(), T = 0, hopT = 2;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  if (game.world && !paused) {
    game.tilt = S.tilt && mode === 'play' && Math.abs(tiltX) > 7 ? Math.sign(tiltX) * clamp((Math.abs(tiltX) - 7) / 18, 0, 1) * 8 : 0;
    game.update(dt);
    if (game.demo) { hopT -= dt; if (hopT < 0) { hopT = 2.5 + Math.random() * 2; const p = game.players[0]; if (p?.alive) p.bodies().forEach(b => b.applyLinearImpulse({ x: 0, y: b.getMass() * 5 }, b.getWorldCenter(), true)); } }
  }
  if (game.world) {
    game.sync(dt);
    if (mode === 'play') {
      const pills = $('germs').children; game.germs.forEach((q, i) => pills[i]?.classList.toggle('gone', !q.alive));
    }
  }
  updateHints(dt, T); drawConfetti();
  for (const c of R.clouds || []) { c.position.x += dt * 0.25; if (c.position.x > 26) c.position.x = -18; }
  draw(dt);
  requestAnimationFrame(frame);
}

// ---------- start ----------
setMode('home');
showDemo();
$('playLv').textContent = 'المرحلة ' + ar(firstTodo() + 1);
if (TEST) {
  window.HB = { game, LEVELS, R, S, toScreen, startLevel, solve, relayout, setMode, openWard, openMap, goHome, thumb, onEnd, pause, showDemo, undo };
  $('splash').remove();
} else {
  setTimeout(() => { $('splash').classList.add('out'); setTimeout(() => $('splash').remove(), 600); }, 500);
}
requestAnimationFrame(frame);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');

// Test helper: follow the level's hint strokes like a child would, at finger speed, and report.
function solve(i, speed = 9, jit = 0, seed = 1) {
  let st = seed * 9973 + i * 31; const rnd = () => ((st = (st * 16807) % 2147483647) / 2147483647);
  if (LEVELS[i].tip) S.tips[LEVELS[i].tip] = 1;
  startLevel(i); closeSheet(); paused = true;
  const g = game, run = s => { for (let k = 0; k < s * 120 && (g.state === 'play' || g.endT > 0); k++) g.stepOnce(); };
  run(0.8);
  const log = [];
  // jit: shake each hint point by up to jit cells, like a child's finger
  const hints = g.hints.map(pts => pts.map(p => ({ x: p.x + (rnd() - 0.5) * jit, y: p.y + (rnd() - 0.5) * jit })));
  for (const pts of hints) {
    if (g.state !== 'play') break;
    g.strokeStart(pts[0].x, pts[0].y); g.stepOnce();
    for (let s = 1; s < pts.length; s++) {
      const a = pts[s - 1], b = pts[s], n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (speed / 120)));
      for (let k = 1; k <= n; k++) { g.strokeMove(a.x + (b.x - a.x) * k / n, a.y + (b.y - a.y) * k / n); g.stepOnce(); }
    }
    g.strokeEnd();
    let t = 0; do { run(0.1); t += 0.1; } while (t < 7 && g.state === 'play' && !(t > 0.4 && g.settled()));
    log.push(g.players.filter(p => p.alive).map(p => { const c = p.center(); return [+(c.x / 0.5 - 0.5).toFixed(1), +((16 - c.y) / 0.5 - 0.5).toFixed(1), +p.R.toFixed(2)]; }));
  }
  let t = 0; while (t < 14 && g.state === 'play') { run(0.1); t += 0.1; }
  return { level: i + 1, state: g.state, cause: g.cause, time: +g.t.toFixed(1), left: g.germs.filter(q => q.alive).length, steps: g.hints.length, log };
}
