// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under everything that stands on something, the warm round of light under 11:11 and the glow behind it, the clock's glow on the rock.
import * as THREE from "three";
import { SHOTS, hookSide, placeOf, spotsAt, tileAt, boxAt, crabAt, magicAt, boxesAt, MUSEUM, DESK, ROCK, V3 } from "./story";
import { Glows, ShadePool, Pool } from "./el_glow";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private po: Pool[]; private gl: Glows;
  constructor() { this.sh = Array.from({ length: 16 }, () => new ShadePool(this.root)); this.po = Array.from({ length: 4 }, () => new Pool(this.root)); this.gl = new Glows(this.root, Array.from({ length: 6 }, () => ({ p: V(0, 0, 0), s: 1 })), 0.2, true); }
  update(id: number, _t: number, f: number) {
    const pl = hookSide(f) ? "isle" : SHOTS[id - 1].place, hk = hookSide(f); let n = 0, m = 0, g = 0; const sc = C(pl === "isle" ? "#8a3a78" : "#4a3a80"), put = (x: number, y: number, z: number, rx: number, rz: number, k: number) => { if (n < this.sh.length) this.sh[n++].set(V(x, y, z), rx, rz, sc, k); }, pool = (p: V3, r: number, c: string, k: number) => { if (m < this.po.length) this.po[m++].set(V(...p), r, r * 0.8, C(c), k); }, glow = (p: V3, s: number, c: string, k: number) => { if (g < 6) { this.gl.pos(g, V(...p), s); this.gl.col(g++, C(c), k); } };
    if (pl === "isle") {
      const o = crabAt(f); if (o.on && !(id === 20 && !hk)) put(o.p[0] + (id === 2 && !hk ? 30 : 0), o.p[1] + 0.006, o.p[2] + 0.02, 0.24 * o.s, 0.12 * o.s, 0.75 * Math.max(0.2, 1 - o.hop * 3));
      const b = boxAt(f); if (b.on) { const h = b.p[1] - ROCK; put(b.p[0], ROCK + 0.008, b.p[2] + 0.02, 0.3, 0.17, 0.75 * Math.max(0, 1 - 2.5 * h)); pool([b.p[0], ROCK + 0.012, b.p[2] + 0.16], 0.34, "#ffb040", 0.16 * b.glow); glow([b.p[0], b.p[1] + 0.16, b.p[2] + 0.16], 0.75, "#ffb040", 0.1 * b.glow); }
      const k = magicAt(f); if (k > 0) { glow([b.p[0], ROCK + 0.2, b.p[2] - 0.2], 1.5 + 0.08 * Math.sin(f * 0.4), "#ffd23a", 0.26 * k); glow([b.p[0], ROCK + 0.18, b.p[2] - 0.22], 0.95, "#ff7ac0", 0.2 * k); }
      if (id >= 3 && id <= 7 && !hk) for (const q of boxesAt(f)) if (q.p[1] < 0.75) put(q.p[0], ROCK + 0.007, q.p[2] + 0.06, 0.5 * q.s * 0.7, 0.24, 0.6);
      if (id === 5 && !hk) { const p = placeOf("bean", f)!; put(p[0], p[1] + 0.012, p[2] + 0.03, 0.34, 0.2, 0.75); }
    } else if (pl === "museum") {
      const T = tileAt(f), X = MUSEUM[0] + T.p[0]; if (T.on) { if (id !== 15) { put(X, DESK.top + 0.004, T.p[2] + 0.02, 0.24, 0.12, 0.6); pool([X, DESK.top + 0.008, T.p[2] + 0.08], 0.5, "#ffc850", 0.4 * T.glow); } glow([X, T.p[1] + 0.13, T.p[2] - 0.12], id === 15 ? 1.05 : 1.25, "#ffb83a", 0.42 * T.glow); }
      const S = spotsAt(f).s; if (S[1]) glow([S[1][0], 1.15, -0.5], 2.6, "#ffb04a", 0.3 * S[1][3]);
    }
    for (; n < this.sh.length; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0); for (; m < 4; m++) this.po[m].set(V(0, -90, 0), 1, 1, sc, 0); for (let i = g; i < 6; i++) this.gl.col(i, sc, 0); this.gl.commit(g > 0);
  }
}
