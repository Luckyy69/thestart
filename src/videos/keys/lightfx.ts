// OWNER: lead. Light + air you can SEE (NOINK, soft, round): contact shadows under everything on the wall, the falling SNOW (single small soft flakes, they never stop at the seam), the snow he shakes off, the flakes the shout blows
// away, CONFETTI (FASTER), gold chips (the picture wakes; SMART), the warm lamp of his look.
import * as THREE from "three";
import { hash2, thingsAt, keysAt, duckAt, SHOTS, snowT, confettiAt, KE_PAL as P, BRAIN, STUDY, KEYPIC, GAL_Z, BEAT, clockOf, hookSide, smooth, auroraAt, joyAt, lampAt, placeOf, poseAt, TABLE, V3, FPS } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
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
const CONF = ["#ff6b5e", "#ffd23a", "#2fb8a8", "#5a7af0", "#ff8ad0", "#7ed957"], GOLD = ["#ffe07a", "#ffc62e", "#fff3c0", "#ff9f3a"];
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private snow: Chips; private conf: Chips; private lp: Pool; private lg: Glows;
  constructor() { this.sh = Array.from({ length: 18 }, () => new ShadePool(this.root)); this.snow = new Chips(this.root, 460, new THREE.CircleGeometry(0.5, 14)); this.conf = new Chips(this.root, 300, new THREE.PlaneGeometry(1, 0.72)); this.lp = new Pool(this.root); this.lg = new Glows(this.root, [{ p: V(0, 0, 0), s: 1 }], 0.2, true); }
  update(id: number, _t: number, f: number) {
    const pl = SHOTS[id - 1].place, hk = hookSide(f), au = auroraAt(id, f), sc = C(pl === "porch" ? "#7a8fe0" : pl === "study" ? "#b87a6a" : "#5a3a7a"); let n = 0; const put = (p: V3, rx: number, rz: number, k: number, y: number) => { if (n < this.sh.length) this.sh[n++].set(V(p[0], y, p[2]), rx, rz, sc, k); };
    if (pl === "porch") {
      const Y = TABLE.top + 0.018; for (const s of thingsAt(id, f)) put([s.p[0] + 0.01, 0, s.p[2] + 0.02], s.s * 0.66, s.s * 0.4, 0.8 * Math.max(0, 1 - Math.max(0, s.p[1] - 0.74) / 0.22), Y);
      const k = keysAt(f); if (k.mode === "free" && k.p[2] > 0.3) put([k.p[0], 0, k.p[2] + 0.04], k.s * 0.62, k.s * 0.32, 0.8 * Math.max(0, 1 - Math.max(0, k.p[1] - 0.8) / 0.25), Y);
      const q = placeOf("panda", f); if (q) { const h = poseAt("panda", f / FPS).hop; put([q[0] + 0.05, 0, q[2] + 0.05], 0.36, 0.2, 0.8 * (1 - 4 * h), q[1] + (f >= 774 ? 0.02 : -0.012)); }
    } else if (pl === "study") { const d = duckAt(f); if (d.p[2] > 0.2) put([d.p[0], 0, d.p[2] + 0.02], 0.2, 0.12, 0.7 * Math.max(0, 1 - (d.p[1] - 0.735) / 0.3), 0.728); }
    for (; n < this.sh.length; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0);
    // his look: a soft warm lamp
    const L = lampAt(f), w = C("#ffc060"); this.lp.set(V(L.p[0], TABLE.top + 0.024, L.p[2] + 0.04), 0.34, 0.24, w, 0.9 * L.k); this.lg.pos(0, V(L.p[0], L.p[1], L.p[2] - 0.06), 0.75); this.lg.col(0, w, 0.5 * L.k); this.lg.commit(L.k > 0.01);
    // SNOW: every flake falls a whole number of times per loop, behind the people
    this.snow.start(); if (pl === "porch") {
      const T = snowT(f), g = hk ? clockOf(f) : f, bl = id === 2 && f >= BEAT.shout && f < 157 ? (f - BEAT.shout) / 30 : 0, col = C("#ffffff"), tint = C("#a8c8ff"), t2 = C("#9af0d8"); for (let i = 0; i < 250; i++) { const far = i > 90, z = far ? -2.4 - 12 * Math.pow(hash2(i, 3), 1.3) : -0.62 - 1.4 * hash2(i, 3), W = far ? 3.4 + 0.62 * -z : 2.2, k = far ? 1 + (i % 3) : 2 + (i % 3), u = (T * k + hash2(i, 1)) % 1, H = far ? 6.4 : 3.6; if (far && false) continue; const x = -0.16 * -z + (hash2(i, 2) - 0.5) * 2 * W + 0.22 * Math.sin(u * 11 + i) - (bl > 0 ? 2.6 * (1 - Math.exp(-3 * bl)) * (0.5 + hash2(i, 6)) : 0), s = (far ? 0.055 : 0.03) * (0.6 + 0.8 * hash2(i, 5)) * smooth(u / 0.05) * smooth((1 - u) / 0.05), c = col.clone().lerp(tint, 0.35 * hash2(i, 7)).lerp(t2, 0.35 * au * (1 - joyAt(id, f))); this.snow.put(x, H * (1 - u) + (z < -5 ? -0.12 * (z + 5) : 0), z + (bl > 0 ? -1.2 * bl : 0), s, 0, 0, 0, c); }
      // thrown off the hat, the shoulders and the scarf on every shake
      const fling = (g0: number, m: number, sd0: number, pw: number, z0 = -0.1) => { const a = g - g0; if (a < 0 || a > 22) return; const t = a / 30; for (let i = 0; i < m; i++) { const q = (j: number) => hash2(i + sd0 * 17, j), s = i % 2 ? 1 : -1, x = s * (0.24 + 0.1 * q(1)) + s * (0.5 + 1.1 * q(2)) * pw * t, y = 1.05 + 0.55 * q(3) + (0.5 + 1.1 * q(4)) * pw * t - 3.4 * t * t; if (y < 0.76) continue; this.snow.put(x, y, z0 - 0.2 * q(5), (0.018 + 0.026 * q(6)) * (1 - smooth((a - 13) / 9)), 0, 0, 0, col); } };
      if (hk && g < 50) [-9, 4, 17, 30, 43].forEach((q, i) => fling(q + 1, 26, i + 2, 1.25)); if (id === 2) fling(BEAT.shout, 40, 9, 1.8); if (id === 6 && f >= 666) { fling(BEAT.smart, 40, 12, 1.8); fling(BEAT.smart + 13, 24, 13, 1.2); }
    } this.snow.end();
    // CONFETTI + gold chips: thrown, slowed by the air, sinking, turning
    this.conf.start(); for (const [a, k] of confettiAt(id, f)) if (a > 0) for (let i = 0; i < (k === 2 ? 200 : 170); i++) {
      const q = (j: number) => hash2(i + 31 * k, j), t = a / 30, dr = 1 - Math.exp(-3.4 * t), th = q(1) * 6.283; let x: number, y: number, z: number;
      if (k === 0) { const r = 0.4 + 1.0 * q(2); x = STUDY[0] - 0.4 + Math.cos(th) * r * dr; y = 0.95 + (0.6 + 1.5 * q(4)) * dr - 0.95 * t * t - 0.3 * t; z = -0.35 - 0.75 * q(6) * dr; }
      else if (k === 1) { const r = 0.5 + 0.8 * q(2); x = BRAIN[0] + Math.cos(th) * r * dr; y = KEYPIC[1] + Math.sin(th) * r * dr * 0.9 - 0.75 * t * t; z = GAL_Z + 0.2 + 0.7 * q(6) * dr; }
      else { const r = 0.6 + 1.5 * q(2); x = 0.2 + Math.cos(th) * r * dr; y = 1.1 + (0.5 + 1.7 * q(4)) * dr - 0.9 * t * t; z = -0.4 - 1.3 * q(6) * dr; }
      const s = (k === 1 ? 0.05 : 0.07) * (0.6 + 0.7 * q(7)) * smooth(a / 2) * (1 - smooth((t - 1.2) / 0.5)); if (y < 0.03 || s < 0.003) continue; this.conf.put(x, y, z, s, a * (0.12 + 0.2 * q(8)) + i, a * 0.17 + i, i, C(k === 1 || (k === 2 && i % 3) ? GOLD[i % 4] : CONF[i % 6])); } this.conf.end(); void P;
  }
}
