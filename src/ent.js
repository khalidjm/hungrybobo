// Base for everything that lives in a level. Entities are created in the same order every time a level
// loads, so a saved state can be laid back onto a fresh copy of the level (that is how undo works).
export class Ent {
  constructor(g) { this.g = g; this.alive = true; this.id = g.ents.length; g.ents.push(this); }
  bodies() { return []; }
  step() {}
  sync() {}
  save() { return { alive: this.alive, b: this.bodies().map(bodyState) }; }
  load(s) { if (!s.alive) { this.vanish(); return; } this.bodies().forEach((b, i) => setBody(b, s.b[i])); }
  // gone without effects (undo, level teardown)
  vanish() {
    const bs = this.bodies(); this.alive = false;
    for (const b of bs) if (b) this.g.world.destroyBody(b);
    this.dropBodies?.();
    if (this.obj) { this.obj.removeFromParent(); }
    if (this.shadow) this.shadow.removeFromParent();
  }
}
export const bodyState = b => { const p = b.getPosition(), v = b.getLinearVelocity(); return [p.x, p.y, b.getAngle(), v.x, v.y, b.getAngularVelocity(), b.isActive() ? 1 : 0]; };
export function setBody(b, s) {
  b.setTransform({ x: s[0], y: s[1] }, s[2]); b.setLinearVelocity({ x: s[3], y: s[4] }); b.setAngularVelocity(s[5]);
  if (!!s[6] !== b.isActive()) b.setActive(!!s[6]);
  b.setAwake(true);
}
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
