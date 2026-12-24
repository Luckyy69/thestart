// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under everything that stands on something, the warm round of light the dessert throws on the cloth.
import * as THREE from "three";
import { SHOTS, hookSide, cakeAt, crumbAt, cheeseAt, PILES, pilesOn, slideOf, TABLE, AISLE, V3, PIES, DISHES, dropY, LAB, STATION, BUTTON, CTRL, DAIS, crate2At, flipAt, BAR } from "./story";
import { Glows, ShadePool, Pool } from "./ds_glow";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private po: Pool[]; private gl: Glows;
  constructor() { this.sh = Array.from({ length: 16 }, () => new ShadePool(this.root)); this.po = Array.from({ length: 4 }, () => new Pool(this.root)); this.gl = new Glows(this.root, Array.from({ length: 4 }, () => ({ p: V(0, 0, 0), s: 1 })), 0.2, true); }
  update(id: number, _t: number, f: number) {
    const pl = hookSide(f) ? "car" : SHOTS[id - 1].place, hk = hookSide(f); let n = 0, m = 0, g = 0; const sc = C(pl === "car" || pl === "aisle" ? "#7a2a78" : "#5a4a98"), put = (x: number, y: number, z: number, rx: number, rz: number, k: number) => { if (n < this.sh.length) this.sh[n++].set(V(x, y, z), rx, rz, sc, k); }, pool = (p: V3, r: number, c: string, k: number) => { if (m < this.po.length) this.po[m++].set(V(...p), r, r * 0.7, C(c), k); }, glow = (p: V3, s: number, c: string, k: number) => { if (g < 4) { this.gl.pos(g, V(...p), s); this.gl.col(g++, C(c), k); } };
    if (pl === "car") {
      if (pilesOn(f)) for (const [x, z] of PILES.slice(0, 8)) put(x - slideOf(f), TABLE.top + 0.004, z + 0.03, 0.27, 0.22, 0.6);
      const q = crumbAt(f); if (q.on) { put(q.p[0], TABLE.top + 0.005, q.p[2] + 0.02, 0.12, 0.09, 0.7); pool([q.p[0], TABLE.top + 0.008, q.p[2] + 0.05], 0.24, "#ffb040", 0.3); }
      const h = cheeseAt(f); if (h.on) { put(h.p[0], TABLE.top + 0.005, h.p[2] + 0.02, 0.24, 0.16, 0.7); pool([h.p[0], TABLE.top + 0.008, h.p[2] + 0.06], 0.42, "#ffc040", 0.35); glow([h.p[0], h.p[1] + 0.16, h.p[2] - 0.1], 0.8, "#ffb030", 0.22); }
      const k = cakeAt(f); if (k.on && !hk) pool([k.p[0] - 0.1, TABLE.top + 0.007, 0.6], 1.0, "#ff9a3a", 0.3 * k.glow * (k.n / 6)); const c2 = crate2At(f); if (c2.on) put(-0.47, TABLE.top + 0.005, 0.56, 0.25, 0.22, 0.6 * Math.max(0, 1 - c2.y)); if (!hk && flipAt(f).done) for (const x of [-1.02, -0.46, 0.48, 0.98]) put(x, TABLE.top + 0.004, 0.65, 0.27, 0.22, 0.55);
    } else if (pl === "aisle") { for (const x of [0, -0.86, 0.86]) put(AISLE[0] + x, 0.804, 0.62, 0.27, 0.22, 0.6); const k = cakeAt(f); put(AISLE[0], 0.014, k.p[2] + 0.2, 1.5, 1.0, 0.6); pool([AISLE[0], 0.02, k.p[2] + 1.3], 1.5, "#ffb040", 0.35); }
    else if (pl === "lab") { const L = id === 12 ? PIES : id === 13 ? DISHES : null, X = LAB[0] + STATION * (id - 11); if (L) L.forEach((q, i) => put(X - 0.45 + 0.3 * i, 0.804, 0.69, 0.22, 0.18, 0.55 * Math.max(0, 1 - dropY(f, q, 1.7, 7, 0)))); else if (id === 11) for (const x of [-0.36, 0.36]) put(X + x, 0.804, 0.69, 0.27, 0.22, 0.55); else for (const x of [BAR.xa, BAR.xb]) put(X + x, 0.803, BAR.z + 0.05, 0.3, 0.34, 0.55); }
    else if (pl === "ctrl") put(CTRL[0] + BUTTON.x, DAIS.top + 0.014, BUTTON.z + 0.04, 0.72, 0.5, 0.6);
    for (; n < this.sh.length; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0); for (; m < 4; m++) this.po[m].set(V(0, -90, 0), 1, 1, sc, 0); for (let i = g; i < 4; i++) this.gl.col(i, sc, 0); this.gl.commit(g > 0);
  }
}
