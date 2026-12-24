// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under everything that stands on something, the warm glow of the ring lamps and of the one seat light.
import * as THREE from "three";
import { SHOTS, hookSide, RING, SEAT, seatK2, pigeonAt, placeOf, lampAt, FALLS, BOXES, STUDY, PITCH, Who, runAt, weaveZ, ballAt } from "./story";
import { Glows, ShadePool, Pool } from "./wa_glow";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private po: Pool[]; private gl: Glows; private lamps: { k: number; j: number; u: number }[] = []; private W = C("#ffb040");
  constructor() { this.sh = Array.from({ length: 12 }, () => new ShadePool(this.root)); this.po = Array.from({ length: 4 }, () => new Pool(this.root)); for (const k of [-2, -1, 0, 1, 2]) for (let j = -1; j <= 1; j++) this.lamps.push({ k, j, u: (((k + 12) % 8) + (j + 1) / 3) / 8 }); this.gl = new Glows(this.root, [...this.lamps.map((q) => { const t = (q.k * Math.PI) / 4, r = RING.r0, u = q.j * 0.56; return { p: V(Math.cos(t) * u + Math.sin(t) * r, 0.31, Math.sin(t) * u - Math.cos(t) * r), s: 1.5, bias: 0.12 }; }), { p: V(SEAT[0], SEAT[1] + 0.35, SEAT[2]), s: 2.3 }], 0.2, true); }
  update(id: number, _t: number, f: number) {
    const pl = hookSide(f) ? "circus" : SHOTS[id - 1].place; let n = 0, m = 0; const sc = C("#3a2a78"), put = (x: number, y: number, z: number, rx: number, rz: number, k: number) => { if (n < this.sh.length) this.sh[n++].set(V(x, y, z), rx, rz, sc, k); };
    this.lamps.forEach((q, i) => { const v = pl === "circus" ? lampAt(f, q.u) : 0; this.gl.col(i, this.W, 0.42 * v); }); const sk = pl === "circus" ? seatK2(f) : 0; this.gl.col(this.lamps.length, C("#ffd070"), 0.3 * sk); if (sk > 0) this.po[m++].set(V(SEAT[0], SEAT[1] + 0.01, SEAT[2] + 0.1), 0.9, 0.5, C("#ffc050"), 0.5 * sk);
    if (pl === "circus") { const b = placeOf("bean", f); if (b && b[1] < 0.01) put(b[0], 0.008, b[2] + 0.03, 0.34, 0.2, 0.75); const q = pigeonAt(f); if (q.on && !hookSide(f)) put(q.p[0], q.p[1] + 0.006, q.p[2] + 0.06, 0.4, 0.36, 0.6); if (id === 20 || (id === 21 && f < 768)) for (const i of [0, 1, 2, 5, 7, 8, 11]) { const r = FALLS[i]; put(r.p[0], r.p[1] + 0.006, r.p[2] + 0.02, BOXES[i].w * 0.72, BOXES[i].d * 0.68, 0.5); } if (id === 18) for (let k = 0; k < 2; k++) this.po[m++].set(V(0, 0.01, -0.2), 2.2, 1.8, C("#ffa050"), 0.12); }
    else if (pl === "study") for (const w of ["p0", "p1"] as Who[]) { const p = placeOf(w, f); if (p) put(p[0], 0.008, p[2] + 0.03, 0.34, 0.2, 0.55); const b = ballAt(w, f); if (b.on) put(STUDY[0] + b.p[0], 0.008, b.p[2] + 0.03, 0.26, 0.2, 0.5); }
    for (; n < this.sh.length; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0); for (; m < 4; m++) this.po[m].set(V(0, -90, 0), 1, 1, sc, 0); this.gl.commit(pl === "circus"); void PITCH; void runAt; void weaveZ;
  }
}
