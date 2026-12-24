// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under everything that stands on something, the glow of the gold, the glow behind the signs, the haze over the low sun.
import * as THREE from "three";
import { SHOTS, hookSide, placeOf, slothAt, gateAt, wallAt, slabAt, FALL, fallAt, blockAt, signAt, pileAt, QB, GATE, COURT, WALLZ, CUBES, OFFICE, HALL, GATES, NEAR, DESK, WAY, liftAt, flyAt, V3 } from "./story";
import { Glows, ShadePool, Pool } from "./lr_glow";
import { PILE } from "./lr_office";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
const NG = 10;
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private po: Pool[]; private gl: Glows;
  constructor() { this.sh = Array.from({ length: 16 }, () => new ShadePool(this.root)); this.po = Array.from({ length: 4 }, () => new Pool(this.root)); this.gl = new Glows(this.root, Array.from({ length: NG }, () => ({ p: V(0, 0, 0), s: 1 })), 0.2, true); }
  update(id: number, _t: number, f: number) {
    const hk = hookSide(f), pl = hk ? "temple" : SHOTS[id - 1].place; let n = 0, m = 0, g = 0; const sc = C(pl === "temple" || pl === "gates" ? "#9a4a6a" : pl === "hall" ? "#3a3a80" : "#6a50a0"), put = (x: number, y: number, z: number, rx: number, rz: number, k: number) => { if (n < this.sh.length) this.sh[n++].set(V(x, y, z), rx, rz, sc, k); }, pool = (p: V3, r: number, c: string, k: number) => { if (m < this.po.length) this.po[m++].set(V(...p), r, r * 0.6, C(c), k); }, glow = (p: V3, s: number, c: string, k: number) => { if (g < NG) { this.gl.pos(g, V(...p), s); this.gl.col(g++, C(c), k); } };
    const o = slothAt(f); if (o.on && id !== 7) put(o.p[0], o.p[1] + 0.008, o.p[2] + 0.04, 0.46 * o.s, 0.2 * o.s, 0.6);
    if (pl === "temple") {
      const k = Math.min(1, gateAt(f)) * (Math.abs(wallAt(f)) < 1 ? 1 : 0); if (k > 0) { glow([-GATE.x, COURT + 2.4, WALLZ + 0.9], 7.5, "#ffb52a", 0.3 * k); pool([-GATE.x, COURT + 0.62, WALLZ + 2.2], 2.6, "#ffb83a", 0.35 * k); }
      const b = placeOf("bean", f); if (b) put(b[0], b[1] + liftAt(f) + 0.012, b[2] + 0.04, 0.36, 0.2, 0.75 * Math.max(0.15, 1 - 3 * (flyAt(f) - liftAt(f))));
    } else if (pl === "hall") { const k = slabAt(f); glow([HALL[0], 3.6, -9.5], 9, "#ff9a3a", 0.42 * k); const b = placeOf("bean", f)!; put(b[0], 0.012, 0.05, 0.36, 0.17, 0.8); }
    else if (pl === "cubes" && id <= 7) { FALL.forEach((q, i) => { const w = fallAt(i, f); put(CUBES[0] + q.x, q.y + 0.01, q.z + 0.05, q.s * 0.72, q.s * 0.55, 0.65 * Math.max(0.15, 1 - w.dy)); }); }
    else if (pl === "cubes") { put(CUBES[0], 0.05, 0.03, 0.36, 0.2, 0.6); }
    else if (pl === "office") { const b = blockAt(f), s = signAt(f), np = pileAt(f); if (b.on) put(OFFICE[0] + b.dx, DESK.top + 0.004, 0.5, 0.2, 0.17, 0.6 * Math.max(0.1, 1 - b.dy)); PILE.forEach((p, i) => { if (i < np && p[1] === 0) put(OFFICE[0] + p[0], DESK.top + 0.004, p[2] + 0.02, QB * 0.75, QB * 0.68, 0.55); }); glow([OFFICE[0] - 0.57, 2.3, -1.9], 2.6, "#ffb02a", 0.5 * s[0]); glow([OFFICE[0] + 0.57, 2.3, -1.9], 2.6, "#2ae0b0", 0.5 * s[1]); }
    else if (pl === "gates") { glow([GATES[0] - NEAR.x, 1.1, -0.9], 2.6, "#ffb52a", 0.32); pool([GATES[0] - NEAR.x, 0.03, 0.5], 0.8, "#ffb83a", 0.4); const b = placeOf("bean", f); if (b && f < 803) put(b[0], 0.03, b[2] + 0.02, 0.32, 0.16, 0.7); }
    void WAY; for (; n < this.sh.length; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0); for (; m < 4; m++) this.po[m].set(V(0, -90, 0), 1, 1, sc, 0); for (let i = g; i < NG; i++) this.gl.col(i, sc, 0); this.gl.commit(g > 0);
  }
}
