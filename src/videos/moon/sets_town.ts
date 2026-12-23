// OWNER: lead (sets). THE LITTLE TOWN on its low plateau: 18 clay houses (story HOUSES), each its own group so that it can light up, hop, inflate and lean back; painted bands, stepped parapets, side wings, awnings,
// window frames, wide low pots, rugs over the walls; a street with square lanterns and the low wall the fox sits on. Windows glow on cue (houseAt.lit).
import * as THREE from "three";
import { Bat, TRS, MM } from "./sets_kit";
import { landMat } from "./sets_ground";
import { ramp, mixH, mul } from "./sets_mokit";
import { rbox } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { HOUSES, House, houseAt, MO_PAL as P, terrAt, TOWN_Y, WALL_P, hash2, nightAt, shotAt, cycSin, win } from "./story";
import { Glows, Pool } from "./lightfx_kit";
const RUG = ["#ff6f61", "#1fa7a0", "#ffc637", "#9a70fa"];
type HG = { g: THREE.Group; m: THREE.MeshBasicMaterial; gl: THREE.Vector3 };
const build = (h: House, i: number): HG => {
  const g = new THREE.Group(), b = new Bat(), wb = new Bat(), L = landMat(), wm = new THREE.MeshBasicMaterial({ color: "#ffd873", fog: false }), wall = P.walls[h.c], lo = mixH(wall, P.wallDk, 0.55), { w, d } = h, H = h.h, r = (k: number) => hash2(i * 3.7 + 1, k), band = [P.door[0], P.door[1], "#ff7a62", P.door[0], "#7a5ad0"][i % 5], hi = mixH(wall, "#fff4dc", 0.45);
  const block = (x: number, y0: number, z: number, W: number, HH: number, D: number, rad = 0.14) => { b.add(ramp(rbox(W, HH + 0.4, D, rad, 4), TRS(x, y0 + HH / 2 - 0.2, z), lo, hi, 0.8), L); };
  const win1 = (x: number, y: number, z: number, s = 0.46, hh = 0.56) => { b.rbox(L, s + 0.2, hh + 0.2, 0.12, 0.05, TRS(x, y, z), mixH(wall, "#ffffff", 0.55)); b.rbox(L, s + 0.32, 0.09, 0.24, 0.03, TRS(x, y - hh / 2 - 0.1, z + 0.05), P.wallDk); wb.box(wm, x - s / 2, y - hh / 2, z + 0.03, x + s / 2, y + hh / 2, z + 0.075); for (const q of [0]) b.box(L, x - 0.022 + q, y - hh / 2, z + 0.06, x + 0.022 + q, y + hh / 2, z + 0.1, P.wallDk); b.box(L, x - s / 2, y - 0.02, z + 0.06, x + s / 2, y + 0.02, z + 0.1, P.wallDk); };
  const parapet = (x: number, y: number, z: number, W: number, D: number) => { b.rbox(L, W + 0.14, 0.2, D + 0.14, 0.07, TRS(x, y, z), hi); for (const sx of [-1, 1]) { b.rbox(L, 0.46, 0.3, 0.46, 0.08, TRS(x + sx * (W / 2 - 0.17), y + 0.16, z + D / 2 - 0.17), hi); b.rbox(L, 0.26, 0.24, 0.3, 0.06, TRS(x + sx * (W / 2 - 0.12), y + 0.36, z + D / 2 - 0.14), mixH(hi, "#ffffff", 0.3)); } };
  const zf = d / 2; let top = H;
  if (h.k === 2) { const H1 = H * 0.62, W2 = w * 0.62, sx = r(1) > 0.5 ? 1 : -1; block(0, 0, 0, w, H1, d); parapet(0, H1, 0, w, d); block(sx * w * 0.16, H1, -d * 0.08, W2, H - H1, d * 0.72); parapet(sx * w * 0.16, H, -d * 0.08, W2, d * 0.72); win1(sx * w * 0.16, H1 + (H - H1) * 0.56, -d * 0.08 + d * 0.36, 0.4, 0.44); top = H1; b.rbox(L, 0.62, 0.05, 0.5, 0.02, TRS(-sx * w * 0.27, H1 + 0.13, 0.2, 0.2), RUG[i % 4]); }
  else { block(0, 0, 0, w, H, d); parapet(0, H, 0, w, d); if (h.k === 1) { const sx = h.x > 0 ? 1 : -1, W2 = w * 0.55, H2 = H * 0.6; block(sx * (w / 2 + W2 / 2 - 0.15), 0, 0.15, W2, H2, d * 0.8); parapet(sx * (w / 2 + W2 / 2 - 0.15), H2, 0.15, W2, d * 0.8); win1(sx * (w / 2 + W2 / 2 - 0.1), H2 * 0.55, 0.15 + d * 0.4, 0.42, 0.42); } }
  // the painted foot band + a thin upper line
  b.box(L, -w / 2 - 0.012, 0, -d / 2, w / 2 + 0.012, 0.42, zf + 0.012, band); b.box(L, -w / 2 - 0.016, 0.47, -d / 2, w / 2 + 0.016, 0.53, zf + 0.016, mixH(band, "#ffffff", 0.6)); for (let q = 0; q < 7; q++) { const x = -w / 2 + ((q + 0.5) * w) / 7, s = (0.6 * w) / 7; b.add(new THREE.BoxGeometry(s * 0.6, s * 0.6, 0.02), L, MM(TRS(x, top - 0.34, zf + 0.012), TRS(0, 0, 0, 0, 0, Math.PI / 4)), q % 2 ? band : P.wallDk); }
  const dx = (r(2) - 0.5) * w * 0.4, dw = 0.72, dh = 1.22; b.rbox(L, dw + 0.26, dh + 0.14, 0.14, 0.06, TRS(dx, dh / 2 + 0.03, zf), mixH(wall, "#ffffff", 0.6)); b.box(L, dx - dw / 2, 0, zf + 0.02, dx + dw / 2, dh, zf + 0.09, P.door[(i + 1) % 4]); for (const q of [-1, 1]) for (const y of [0.32, 0.86]) b.box(L, dx + q * 0.17 - 0.12, y - 0.2, zf + 0.08, dx + q * 0.17 + 0.12, y + 0.2, zf + 0.105, mul(P.door[(i + 1) % 4], 0.72));
  b.rbox(L, dw + 0.5, 0.1, 0.42, 0.03, TRS(dx, 0.05, zf + 0.2), mixH(wall, P.wallDk, 0.3));
  // a striped awning over the door
  { const n = 6, aw = dw + 0.44, c = P.awn[i % 3]; for (let q = 0; q < n; q++) b.box(L, -aw / 2 + (q * aw) / n, -0.03, 0, -aw / 2 + ((q + 1) * aw) / n, 0.03, 0.62, q % 2 ? "#fff4e0" : c, TRS(dx, dh + 0.34, zf + 0.02, 0, 0.42)); }
  for (const q of [-1, 1]) { const x = dx + q * (dw / 2 + 0.62); if (Math.abs(x) < w / 2 - 0.3) win1(x, 1.18, zf); } if (top > 2.35 && h.k !== 2) for (const q of [-0.24, 0.24]) win1(q * w, top - 0.86 > 1.75 ? top - 0.74 : 1.9, zf, 0.4, 0.4); { const sd = h.x > 0 ? -1 : 1, M = TRS(sd * (w / 2), 0, 0, sd * Math.PI / 2); for (const z of [-0.6, 0.55]) { b.rbox(L, 0.62, 0.72, 0.12, 0.05, MM(M, TRS(z, 1.25, 0)), mixH(wall, "#ffffff", 0.55)); wb.box(wm, z - 0.22, 1.0, 0.02, z + 0.22, 1.5, 0.075, undefined, M); b.box(L, z - 0.022, 1.0, 0.06, z + 0.022, 1.5, 0.1, P.wallDk, M); } }
  // a rug airing over the wall, wide low pots
  if (i % 2 === 0) { const x = -Math.sign(dx || 1) * w * 0.3, c = RUG[(i + 1) % 4]; b.rbox(L, 0.62, 0.74, 0.05, 0.02, TRS(x, top - 0.24, zf + 0.1), c); for (const y of [-0.2, 0.0, 0.2]) b.box(L, x - 0.31, top - 0.24 + y - 0.035, zf + 0.12, x + 0.31, top - 0.24 + y + 0.035, zf + 0.135, "#fff1d6"); }
  for (const q of [0, 1]) { const s = 0.24 + 0.08 * r(7 + q), x = dx + (q ? 1 : -1) * (dw / 2 + 0.36 + 0.1 * r(9)); b.lathe(L, [[0.01, 0], [0.72, 0], [1.05, 0.35], [1.0, 0.78], [0.82, 1.0], [0.66, 1.0], [0.6, 0.85], [0.01, 0.85]].map(([a, y]) => [a * s, y * s * 1.05] as [number, number]), TRS(x, 0.0, zf + 0.42), 20, q ? "#d8683f" : "#3d8fb0"); b.sph(L, TRS(x, s * 1.12, zf + 0.42, 0, 0, 0, [s * 0.9, s * 0.42, s * 0.8]), 14, q ? "#3aa06a" : "#5cb65a"); }
  b.build(g, true); wb.build(g, false, NOINK); g.position.set(h.x, terrAt(h.x, h.z) - 0.02, h.z); g.rotation.order = "YXZ"; g.rotation.y = h.ry; return { g, m: wm, gl: new THREE.Vector3(h.x, terrAt(h.x, h.z) + 1.2, h.z + d / 2 + 0.3) };
};
const LAMPS: [number, number][] = [[-1.35, -36.2], [1.5, -37], [-1.5, -41], [1.65, -42.2], [-1.55, -46.6], [1.6, -47.6], [-5.6, -36.4], [6.0, -36.8], [-10, -37.6], [10.4, -38]];
export class Town {
  root = new THREE.Group(); private h: HG[]; private g: Glows; private pools: Pool[]; private lm = new THREE.MeshBasicMaterial({ color: "#ffd873", fog: false }); private A = new THREE.Color("#3a2a5c"); private Bc = new THREE.Color("#ffc95e"); private C = new THREE.Color("#ffb45a"); private V = new THREE.Vector3();
  constructor() {
    this.h = HOUSES.map(build); for (const q of this.h) this.root.add(q.g); const b = new Bat(), lb = new Bat(), L = landMat();
    for (const [x, z] of LAMPS) { const y = terrAt(x, z); b.rbox(L, 0.5, 0.26, 0.5, 0.06, TRS(x, y + 0.1, z), "#b8603f"); b.rbox(L, 0.42, 0.07, 0.42, 0.02, TRS(x, y + 0.27, z), "#5a3040"); lb.box(this.lm, x - 0.15, y + 0.3, z - 0.15, x + 0.15, y + 0.6, z + 0.15); b.rbox(L, 0.44, 0.09, 0.44, 0.03, TRS(x, y + 0.64, z), "#5a3040"); for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(L, x + sx * 0.16 - 0.022, y + 0.28, z + sz * 0.16 - 0.022, x + sx * 0.16 + 0.022, y + 0.62, z + sz * 0.16 + 0.022, "#5a3040"); }
    // the low wall with the fox's rug
    { const [x, y, z] = WALL_P; b.add(ramp(rbox(1.5, 0.95, 0.6, 0.12, 4), TRS(x + 0.12, y + 0.075, z), P.wallDk, P.walls[2]), L); b.rbox(L, 1.62, 0.12, 0.72, 0.05, TRS(x + 0.12, y + 0.5, z), "#fbe3bf"); b.rbox(L, 0.8, 0.05, 0.76, 0.02, TRS(x, y + 0.565, z), "#ff6f61"); b.rbox(L, 0.8, 0.4, 0.04, 0.015, TRS(x, y + 0.38, z + 0.37), "#ff6f61"); for (const u of [-0.26, 0, 0.26]) b.box(L, x + u - 0.05, y + 0.19, z + 0.385, x + u + 0.05, y + 0.58, z + 0.4, "#fff1d6"); }
    // flat stepping stones along the street
    for (let i = 0; i < 26; i++) { const z = -33.4 - i * 0.95, x = 0.5 * (hash2(i, 3) - 0.5) + (i % 2 ? 0.42 : -0.4); b.rbox(L, 0.62 + 0.2 * hash2(i, 5), 0.07, 0.5, 0.03, TRS(x, terrAt(x, z) + 0.01, z, hash2(i, 7)), mixH("#e8a878", "#f7d2a4", hash2(i, 9))); }
    b.build(this.root, true); lb.build(this.root, false, NOINK);
    this.pools = this.h.map(() => new Pool(this.root)); this.g = new Glows(this.root, [...this.h.map((q) => ({ p: q.gl, s: 6.2 })), ...LAMPS.map(([x, z]) => ({ p: new THREE.Vector3(x, terrAt(x, z) + 0.45, z), s: 2.4 }))], 0.6, true);
  }
  update(f: number, _cam: THREE.PerspectiveCamera) {
    const on = shotAt(f).place === "desert"; this.root.visible = on; if (!on) return; const n = nightAt(f);
    this.h.forEach((q, i) => { const s = houseAt(i, f), h = HOUSES[i], fl = 1 + 0.05 * cycSin(f, 0.5 + (i % 3) * 0.25, hash2(i, 3)); q.g.scale.set(1 - 0.35 * s.hop, 1 + s.hop, 1 - 0.35 * s.hop); q.g.rotation.set(-0.35 * Math.abs(s.bend), h.ry, -s.bend); q.m.color.copy(this.A).lerp(this.Bc, s.lit).multiplyScalar(0.75 + (0.35 + 0.45 * n) * s.lit * fl); this.pools[i].set(this.V.set(q.gl.x, terrAt(h.x, h.z) + 0.05, q.gl.z + 0.7), 2.6, 1.9, this.C, s.lit * n * 0.55 * fl); this.g.col(i, this.C, s.lit * fl * (0.12 + 0.62 * n) * (1 + 1.6 * Math.max(0, s.hop * 10 - 0.2))); });
    LAMPS.forEach((_q, i) => this.g.col(this.h.length + i, this.C, (0.18 + 0.5 * n) * (1 + 0.08 * cycSin(f, 1, i * 0.3)))); this.lm.color.copy(this.Bc).multiplyScalar(1.05 + 0.4 * n); this.g.commit(true); void win; void TOWN_Y;
  }
}
