// OWNER: lead. Light + air you can SEE (NOINK, soft, round): contact shadows under plates, sandwiches, the bowl; the warm halo behind the star sandwich; falling PETALS (they nearly stand still at the first bite); CONFETTI (square
// chips from the doors + from the explosion of joy); crumbs of the two bites; warm steam puffs live in fx.ts.
import * as THREE from "three";
import { hash2, sandsAt, platesAt, SHOTS, petalT, confettiAt, SA_PAL as P, DOOR, DIN, BEAT, clockOf, bowlAt, cycSin, smooth, duskAt, V3 } from "./story";
import { Glows, ShadePool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
/** a cloud of small flat chips (instanced, unlit) */
class Chips {
  m: THREE.InstancedMesh; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); k = 0;
  constructor(parent: THREE.Object3D, public n: number, g: THREE.BufferGeometry) { this.m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false }), n); this.m.layers.set(NOINK); this.m.frustumCulled = false; for (let i = 0; i < n; i++) this.m.setColorAt(i, C("#ffffff")); parent.add(this.m); }
  start() { this.k = 0; }
  put(x: number, y: number, z: number, s: number, rx: number, ry: number, rz: number, c: THREE.Color) { if (this.k >= this.n) return; this.M.compose(V(x, y, z), this.q.setFromEuler(this.e.set(rx, ry, rz)), V(s, s, s)); this.m.setMatrixAt(this.k, this.M); this.m.setColorAt(this.k++, c); }
  end() { this.m.count = this.k; this.m.visible = this.k > 0; this.m.instanceMatrix.needsUpdate = true; if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true; }
}
const petalGeo = () => { const s = new THREE.Shape(); s.moveTo(0, -0.5); s.bezierCurveTo(0.55, -0.3, 0.5, 0.35, 0.14, 0.5); s.lineTo(0, 0.38); s.lineTo(-0.14, 0.5); s.bezierCurveTo(-0.5, 0.35, -0.55, -0.3, 0, -0.5); return new THREE.ShapeGeometry(s, 5); };
const CONF = ["#ff6f91", "#ffd04a", "#4fc3f7", "#7ed957", "#b388ff", "#ffffff"];
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private halo: Glows; private pet: Chips; private conf: Chips; private crumb: Chips;
  constructor() { this.sh = Array.from({ length: 5 }, () => new ShadePool(this.root)); this.halo = new Glows(this.root, [0, 1].map(() => ({ p: V(0, 0, 0), s: 1 })), 0.1, true); this.pet = new Chips(this.root, 140, petalGeo()); this.conf = new Chips(this.root, 260, new THREE.PlaneGeometry(1, 0.72)); this.crumb = new Chips(this.root, 40, new THREE.PlaneGeometry(1, 0.85)); }
  update(id: number, _t: number, f: number) {
    const pl = SHOTS[id - 1].place, S = sandsAt(id, f), PL = platesAt(id, f), dk = duskAt(id, f), sc = C(pl === "terrace" ? (dk > 0.5 ? "#4a3a7c" : "#9a5a4a") : pl === "diner" ? "#a87a8a" : "#7ab0b0"); let n = 0;
    for (const p of PL) this.sh[n++].set(V(p[0] + 0.012, p[1] + 0.012, p[2] + 0.02), 0.3, 0.24, sc, 0.75);
    if (pl === "lab") { const b = bowlAt(f); if (b.on) this.sh[n++].set(V(b.p[0], 0.734, b.p[2] + 0.03), 0.46, 0.28, sc, 0.75 * Math.max(0, 1 - (b.p[1] - 0.72) / 0.3)); }
    for (; n < 5; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0);
    let h = 0; for (const s of S) if ((s.glow > 0.02 || s.ghost) && h < 2) { this.halo.pos(h, V(s.p[0], s.p[1] + 0.15 * s.s, s.p[2] - 0.16), 1.0 * s.s * (1 + 0.05 * cycSin(f, 1))); this.halo.col(h++, C(s.ghost ? "#8ad0ff" : "#ffc25a"), s.ghost ? 0.5 * s.fade : 0.42 * s.glow); } for (; h < 2; h++) this.halo.col(h, C("#000000"), 0); this.halo.commit(S.some((s) => s.glow > 0.02 || s.ghost));
    // PETALS: every one falls a whole number of times per loop, behind the people (a few drift in front, low at the edges)
    this.pet.start(); const g = f, T = petalT(g); if (pl === "terrace") { const cx = id === 3 && f < 243 ? 0.7 : 0; for (let i = 0; i < 130; i++) { const far = i > 46, z = far ? -3 - 13 * hash2(i, 3) : -0.7 - 2.4 * hash2(i, 3), W = far ? 4 + 0.55 * -z : 3, k = far ? 1 + (i % 3) : 3 + (i % 3), u = (T * k + hash2(i, 1)) % 1, H = far ? 4.6 : 3.2, y = H * (1 - u), x = cx + (hash2(i, 2) - 0.5) * 2 * W + 0.9 * (u - 0.5) + 0.16 * Math.sin(u * 14 + i), s = (far ? 0.075 : 0.05) * (0.8 + 0.5 * hash2(i, 5)) * smooth(u / 0.04) * smooth((1 - u) / 0.04), c = C(P.petals[i % 4]); if (dk > 0) c.lerp(C("#8f9af0"), 0.35 * dk); this.pet.put(x, y, z, s, u * 19 + i, u * 11 + i * 2, u * 7, c); } } this.pet.end();
    // CONFETTI: thrown, slowed by the air, sinking, turning
    this.conf.start(); for (const [a, k] of confettiAt(id, f)) if (a > 0) for (let i = 0; i < (k ? 110 : 150); i++) { const q = (j: number) => hash2(i + 31 * k, j), t = a / 30, dr = 1 - Math.exp(-3.4 * t), th = q(1) * 6.283; let x: number, y: number, z: number;
        if (!k) { x = DIN[0] + DOOR.x + (q(2) - 0.5) * 1.3 + (q(3) - 0.5) * 3.4 * dr; y = DOOR.stage + 0.5 + 1.2 * q(4) + (0.7 + 1.5 * q(5)) * dr - 0.75 * t * t * 0.9 - 0.35 * t; z = DOOR.z - 0.2 + (0.6 + 2.7 * q(6)) * dr; } else { const o = pl === "diner" ? DIN : ([0, 0, 0] as V3), r = 0.45 + 1.0 * q(2); x = o[0] + Math.cos(th) * r * dr * 1.1; y = 0.95 + (0.5 + 1.5 * q(4)) * dr - 0.95 * t * t - 0.3 * t; z = o[2] - 0.3 - 0.8 * q(6) * dr; }
        const s = (k ? 0.045 : 0.055) * (0.7 + 0.6 * q(7)) * smooth(a / 2) * (1 - smooth((t - 1.4) / 0.5)); if (y < 0.03 || s < 0.003) continue; this.conf.put(x, y, z, s, a * (0.12 + 0.2 * q(8)) + i, a * 0.17 + i, i, C(k && pl === "terrace" ? P.petals[i % 4] : CONF[i % 6])); } this.conf.end();
    // CRUMBS of a bite (square, off to the sandwich's side, never over a face)
    this.crumb.start(); const bites: [number, V3, number][] = id === 1 ? [[clockOf(f) - BEAT.bite0, [-0.25 + 0.13, 1.06, 0.36], 1]] : id === 9 ? [[f - BEAT.bite2, [-0.13, 1.06, 0.36], -1]] : [];
    for (const [a, p, sd] of bites) if (a >= 0 && a < 16) for (let i = 0; i < 14; i++) { const t = a / 30, vx = sd * (0.25 + 0.75 * hash2(i, 1)), vy = 0.25 + 0.7 * hash2(i, 2); const y = p[1] + vy * t - 4.2 * t * t; if (y < 0.75) continue; this.crumb.put(p[0] + vx * t, y, p[2] + 0.02 + 0.2 * hash2(i, 3) * t, 0.02 + 0.014 * hash2(i, 4), 0, 0, i + a * 0.2, C(i % 3 ? "#ffd995" : "#d08a45")); } if (id === 8 && f >= BEAT.gone && f < BEAT.capy2) for (let i = 0; i < 13; i++) this.crumb.put(-0.12 + 0.24 * hash2(i, 11), 0.756, 0.54 + 0.17 * hash2(i, 12), 0.017 + 0.014 * hash2(i, 13), -1.2, 0, i, C(i % 4 === 3 ? "#6cc644" : i % 3 ? "#f3bb68" : "#c97a35")); this.crumb.end();
  }
}
