// Hats and colours Bobo can wear, unlocked as levels are finished. Sized for a body of radius 0.45.
import * as THREE from 'three';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); return k; };

const make = {
  party() { const g = new THREE.Group(); const c = mesh(new THREE.ConeGeometry(0.18, 0.42, 24), std('#ff4fa0'), 0, 0.2); g.add(c, mesh(new THREE.SphereGeometry(0.06, 12, 8), std('#ffe14d'), 0, 0.44)); for (let i = 0; i < 3; i++) g.add(mesh(new THREE.TorusGeometry(0.17 - i * 0.05, 0.018, 6, 20), std('#7fe3ff'), 0, 0.06 + i * 0.12)).children; g.children.slice(2).forEach(t => t.rotation.x = Math.PI / 2); return g; },
  crown() { const g = new THREE.Group(), m = std('#ffcc33', { metalness: 0.8, roughness: 0.25 }); g.add(mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 24, 1, true), m, 0, 0.06)); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const s = mesh(new THREE.ConeGeometry(0.05, 0.14, 8), m, Math.sin(a) * 0.2, 0.18, Math.cos(a) * 0.2); g.add(s); g.add(mesh(new THREE.SphereGeometry(0.025, 8, 6), std('#ff3b5c'), Math.sin(a) * 0.205, 0.07, Math.cos(a) * 0.205)); } g.children[0].material.side = THREE.DoubleSide; return g; },
  cap() { const g = new THREE.Group(), m = std('#2e7bff'); const d = mesh(new THREE.SphereGeometry(0.24, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), m); const b = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.025, 20), m, 0.17, 0.01, 0.05); b.scale.set(1.2, 1, 0.8); g.add(d, b, mesh(new THREE.SphereGeometry(0.03, 8, 6), std('#ffffff'), 0, 0.24)); return g; },
  flower() { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, p = mesh(new THREE.SphereGeometry(0.075, 12, 8), std('#ff8ad0'), Math.cos(a) * 0.1, 0.12 + Math.sin(a) * 0.1, 0.05); p.scale.z = 0.4; g.add(p); } g.add(mesh(new THREE.SphereGeometry(0.06, 12, 8), std('#ffd23a'), 0, 0.12, 0.08)); g.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.1, 6), std('#3fa34d'), 0, 0.02, 0)); return g; },
  beanie() { const g = new THREE.Group(), m = std('#ff7a3d', { roughness: 0.9 }); g.add(mesh(new THREE.SphereGeometry(0.25, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), m)); const r = mesh(new THREE.TorusGeometry(0.235, 0.05, 8, 24), std('#ffe0c8', { roughness: 0.9 })); r.rotation.x = Math.PI / 2; g.add(r, mesh(new THREE.SphereGeometry(0.08, 12, 8), std('#ffffff', { roughness: 1 }), 0, 0.28)); return g; },
  pirate() { const g = new THREE.Group(), m = std('#222631'); const h = mesh(new THREE.CylinderGeometry(0.12, 0.3, 0.2, 3), m, 0, 0.1); h.rotation.y = Math.PI / 6; h.scale.z = 0.5; g.add(h); const s = mesh(new THREE.SphereGeometry(0.045, 10, 8), std('#ffffff'), 0, 0.1, 0.09); g.add(s); return g; },
  chef() { const g = new THREE.Group(), m = std('#ffffff', { roughness: 0.8 }); g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.18, 20), m, 0, 0.09)); for (const [x, y] of [[-0.1, 0.26], [0.1, 0.26], [0, 0.32]]) g.add(mesh(new THREE.SphereGeometry(0.12, 14, 10), m, x, y)); return g; },
  viking() { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.24, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), std('#9aa3b5', { metalness: 0.7, roughness: 0.3 }))); for (const s of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(0.06, 0.26, 10), std('#fff3d6'), s * 0.26, 0.16); h.rotation.z = -s * 0.7; g.add(h); } return g; },
  bow() { const g = new THREE.Group(), m = std('#ff3b6b'); for (const s of [-1, 1]) { const w = mesh(new THREE.ConeGeometry(0.1, 0.18, 12), m, s * 0.09, 0.06, 0.05); w.rotation.z = s * Math.PI / 2; g.add(w); } g.add(mesh(new THREE.SphereGeometry(0.045, 10, 8), m, 0, 0.06, 0.06)); g.position.x = 0.12; return g; },
  halo() { const g = new THREE.Group(); const h = mesh(new THREE.TorusGeometry(0.2, 0.035, 10, 32), std('#ffe680', { emissive: '#ffd23a', emissiveIntensity: 0.9 }), 0, 0.3); h.rotation.x = Math.PI / 2.3; g.add(h); return g; },
  propeller() { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.22, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), std('#ffd23a'))); g.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 6), std('#333'), 0, 0.26)); const p = new THREE.Group(); p.position.y = 0.32; p.name = 'spin'; for (const c of ['#ff4f6a', '#2e7bff']) { const b = mesh(new THREE.BoxGeometry(0.34, 0.012, 0.06), std(c)); b.rotation.y = c === '#ff4f6a' ? 0 : Math.PI / 2; p.add(b); } g.add(p); return g; },
  tophat() { const g = new THREE.Group(), m = std('#1d1d26', { roughness: 0.3 }); g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 24), m, 0, 0.015), mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.3, 24), m, 0, 0.17), mesh(new THREE.CylinderGeometry(0.172, 0.172, 0.06, 24), std('#d9263f'), 0, 0.06)); return g; },
};
export const HATS = [
  { id: 'none', at: 0 }, { id: 'party', at: 4 }, { id: 'flower', at: 8 }, { id: 'cap', at: 12 }, { id: 'beanie', at: 16 }, { id: 'crown', at: 20 },
  { id: 'pirate', at: 26 }, { id: 'chef', at: 32 }, { id: 'viking', at: 38 }, { id: 'bow', at: 44 }, { id: 'propeller', at: 50 }, { id: 'tophat', at: 55 }, { id: 'halo', at: 60 },
];
export const COLORS = [
  { id: '#8a4dff', at: 0 }, { id: '#2f8bff', at: 10 }, { id: '#ff8a1f', at: 20 }, { id: '#ff4f8b', at: 30 }, { id: '#18b8a0', at: 40 }, { id: '#ffcc1a', at: 50 }, { id: '#ff3b3b', at: 60 },
];
export const hatMaker = id => make[id] ? () => { const g = make[id](); g.traverse(o => { if (o.isMesh) o.renderOrder = 1; }); return g; } : null;
