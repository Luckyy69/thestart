// OWNER: lead. Light + air you can SEE (NOINK, soft, round): contact shadows under everything that stands, FLAKES (the freeze, the switched-on dormitory, the penguin's private snowstorm), the warm motes of the mint field,
// the flash at the heart of the freeze. Pure functions of the frame; single soft discs, nothing blinks.
import * as THREE from "three";
import { hash2, SHOTS, BEAT, clockOf, hookSide, smooth, placeOf, poseAt, V3, FPS, glassAt, mintAt, beetlesAt, freezeAt, stormAt, PENG_C, ROOM, FIELD, PASTE, BATH, BOWL, wordAt, WALL, loopF, TOTAL, cycSin } from "./story";
import { Glows, ShadePool } from "./my_glow";
import { NOINK } from "../bridge/ink";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
/** a cloud of small flat discs (instanced, unlit) */
class Chips {
  m: THREE.InstancedMesh; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); k = 0;
  constructor(parent: THREE.Object3D, public n: number, g: THREE.BufferGeometry) { this.m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false }), n); this.m.layers.set(NOINK); this.m.frustumCulled = false; for (let i = 0; i < n; i++) this.m.setColorAt(i, C("#ffffff")); parent.add(this.m); }
  start() { this.k = 0; }
  put(x: number, y: number, z: number, s: number, c: THREE.Color) { if (this.k >= this.n || s < 0.002) return; this.M.compose(V(x, y, z), this.q, V(s, s, s)); this.m.setMatrixAt(this.k, this.M); this.m.setColorAt(this.k++, c); }
  end() { this.m.count = this.k; this.m.visible = this.k > 0; this.m.instanceMatrix.needsUpdate = true; if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true; }
}
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private fl: Chips; private gl: Glows;
  constructor() { this.sh = Array.from({ length: 22 }, () => new ShadePool(this.root)); this.fl = new Chips(this.root, 420, new THREE.CircleGeometry(0.5, 14)); this.gl = new Glows(this.root, [{ p: V(0, 0, 0), s: 1 }, { p: V(0, 0, 0), s: 1 }], 0.2, true); }
  update(id: number, _t: number, f: number) {
    const hk = hookSide(f), pl = hk ? "isle" : SHOTS[id - 1].place, c = hk ? clockOf(f) : f, z = freezeAt(id, f), sc = C(pl === "isle" ? (z.r > 1 && z.k > 0.5 ? "#4f8fe0" : "#7a6ac8") : pl === "room" ? "#4a2a78" : pl === "field" ? "#3a5a50" : pl === "bath" ? "#8ab8c8" : "#4a3a90"); let n = 0; const put = (x: number, y: number, zz: number, rx: number, rz: number, k: number) => { if (n < this.sh.length && k > 0.02) this.sh[n++].set(V(x, y, zz), rx, rz, sc, k); };
    if (pl === "isle") { const Y = WALL.top + 0.004, g = glassAt(f), m = mintAt(f), up = (y: number) => Math.max(0, 1 - Math.max(0, y - 0.725) / 0.2); if (g.on) put(g.p[0] - 0.02, Y, g.p[2] + 0.01, g.s * 0.86, g.s * 0.5, 0.8 * up(g.p[1])); if (m.on && f < 786) put(m.p[0] - 0.02, Y, m.p[2] + 0.01, m.s * 0.72, m.s * 0.4, 0.8 * up(m.p[1])); const q = placeOf("penguin", f); if (q) { const h = poseAt("penguin", f / FPS).hop; put(q[0] - 0.04, q[1] + 0.006, q[2] + 0.03, 0.34, 0.2, 0.8 * Math.max(0.2, 1 - 4 * h)); } put(BOWL[0] - 0.03, BOWL[1] + 0.006, BOWL[2] + 0.02, 0.27, 0.2, 0.7); }
    else if (pl === "room") { const m = mintAt(f); if (m.on) put(m.p[0], m.p[1] < 0.3 ? 0.177 : 0.177, m.p[2] + 0.02, m.s * 0.7, 0.13, 0.7); }
    else if (pl === "field") for (const b of beetlesAt(f)) put(b.p[0], 0.035, b.p[2] + 0.02, b.s * 0.74, b.s * 0.34, 0.75 * (1 - 3 * b.hop)); else if (pl === "bath") put(PASTE[0], PASTE[1] + 0.001, PASTE[2] + 0.02, 0.22, 0.11, 0.7); void wordAt; void BATH;
    for (; n < this.sh.length; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0);
    this.fl.start(); const wh = C("#ffffff"), bl = C("#bfe6ff"), S = this.fl;
    // the freeze: flakes are thrown outward, slow down in the air and sink
    const g = hk ? c - BEAT.freeze : f >= 144 && f < 168 ? f - BEAT.freeze : -1; if (g >= 0) for (let i = 0; i < 240; i++) { const h = (q: number) => hash2(i, q), a = Math.PI * (0.98 + 1.04 * h(1)), far = i % 3 === 0, R = far ? 3 + 6 * h(2) : 0.7 + 1.9 * h(2), dr = 1 - Math.exp(-0.14 * g), x = Math.cos(a) * R * dr, zz = -0.3 + Math.sin(a) * R * dr * 0.8, y0 = 0.9 + (0.3 + 2.1 * h(3)) * dr * (far ? 1.4 : 1), y = y0 - 0.013 * g * (0.5 + h(4)) + 0.05 * Math.sin(g * 0.12 + i), s = (far ? 0.055 : 0.028) * (0.6 + 0.8 * h(5)) * smooth(g / 3) * (hk ? 1 : 1 - smooth((f - 156) / 8)); if (y < 0.55) continue; S.put(x, y, zz, s, i % 2 ? wh : bl); }
    if (pl === "room" && f > BEAT.on) for (let i = 0; i < 130; i++) { const h = (q: number) => hash2(i, q), t = (f - 366) / 30, st = h(6) * 0.45, u = (0.5 * t * (0.7 + 0.6 * h(1)) + h(2)) % 1; if (t < st) continue; S.put(ROOM[0] + (h(3) - 0.5) * 3 + 0.05 * Math.sin(f * 0.1 + i), 3.1 - 2.9 * u, 0.12 + 0.9 * h(4), 0.026 * (0.6 + 0.8 * h(5)) * smooth((t - st) * 4) * smooth(u / 0.05) * smooth((1 - u) / 0.05), i % 2 ? wh : bl); }
    // ITS PRIVATE SNOWSTORM: a swirl from its own cloud, only round itself
    const k = stormAt(f); if (k > 0.01) for (let i = 0; i < 150; i++) { const h = (q: number) => hash2(i + 50, q), u = ((f - BEAT.storm) / (16 + 9 * h(1)) + h(2)) % 1, a = h(3) * 6.283 + (f - BEAT.storm) * 0.2 * (0.7 + 0.6 * h(4)) + u * 2, r = 0.15 + 0.25 * h(5) + 0.05 * Math.sin(u * 6); if (h(6) > k * 1.3) continue; S.put(PENG_C[0] + Math.cos(a) * r, PENG_C[1] + 0.98 - 0.96 * u, PENG_C[2] + 0.02 + Math.sin(a) * r * 0.62, 0.04 * (0.6 + 0.8 * h(7)) * smooth(u / 0.08) * smooth((1 - u) / 0.08), i % 3 ? wh : bl); }
    // the field: slow golden motes
    if (pl === "field") for (let i = 0; i < 60; i++) { const h = (q: number) => hash2(i, q); S.put(FIELD[0] + (h(1) - 0.5) * 4 + 0.2 * Math.sin(f * 0.02 + i), 0.4 + 2.2 * h(2) + 0.12 * Math.sin(f * 0.03 + 2 * i), -0.9 - 5.5 * h(3), 0.016 + 0.024 * h(4), C("#ffe98a")); }
    this.fl.end();
    // the flash of the freeze; the heat behind him
    const fl = hk && c >= BEAT.freeze ? Math.exp(-(c - BEAT.freeze) / 3.2) * smooth((c - BEAT.freeze + 1) / 2) : 0; this.gl.pos(0, V(0, 1.2, -0.35), 2.2 + 5 * (1 - fl)); this.gl.col(0, C("#bfeeff"), 1.15 * fl); this.gl.pos(1, V(PENG_C[0], PENG_C[1] + 0.5, PENG_C[2] - 0.25), 1.5); this.gl.col(1, C("#a8e4ff"), 0.5 * k); this.gl.commit(fl > 0.01 || k > 0.01); void loopF; void TOTAL; void cycSin; void ([] as V3[]);
  }
}
