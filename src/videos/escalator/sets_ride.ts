// OWNER: agent a (sets). LEARNED: three halls, three PLACES, seen from the side behind the moving escalators, each through its own openings: 1 THE SEA HALL (coral arcade over a turquoise bay),
// 2 THE GARDEN HALL (a mint wall with one giant round moon gate into a green glasshouse), 3 THE NIGHT HALL (golden arches in front of a violet starry sky, a big moon, a ringed planet). No lamps here:
// nothing round may pass behind the watermark corner.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { Bat, TRS, ramp, mulH } from "./sets_kit";
import { rbox, sph, ringZ } from "./props_kit";
import { leafGeo, leafAt, um } from "./sets_mat";
import { fin, leafMat, archRim, wallOpen, bush, flowers, pot, vgrad, halo, disc, cloud, pleaf, G2, TAU } from "./sets_fin";
import { NOINK } from "../bridge/ink";
import { RIDE, BELTS, RUN, ES_PAL as P, hash2 } from "./story";
const Z = -2.8, BZ = -4.7, PX = 170;
/** a backdrop painted in the ride's own metres: x0..x1, y0..y1 */
const vista = (key: string, x0: number, x1: number, y0: number, y1: number, draw: (g: G2, X: (x: number) => number, Y: (y: number) => number, k: number) => void) => um("esVis" + key, { fog: false, map: ctex("esVista" + key, Math.round((x1 - x0) * PX), Math.round((y1 - y0) * PX), (g) => draw(g, (x) => (x - x0) * PX, (y) => (y1 - y) * PX, PX)) });
const sea = (g: G2, X: (x: number) => number, Y: (y: number) => number, k: number) => {
  const w = X(5), hz = Y(2.3); g.fillStyle = vgrad(g, 0, hz, [[0, "#1a86ec"], [0.6, "#58beff"], [0.9, "#c8ecff"], [1, "#ffe8c0"]]); g.fillRect(0, 0, w, hz + 2); const C: [string, string, string] = ["#ffb99a", "#ffe2cc", "#fffaf2"];
  cloud(g, X(-1.7), Y(3.9), 0.5 * k, C); cloud(g, X(0.55), Y(4.3), 0.62 * k, C); cloud(g, X(3.0), Y(3.75), 0.5 * k, C); cloud(g, X(-4.2), Y(4.2), 0.6 * k, C); cloud(g, X(1.5), Y(2.95), 0.22 * k, C);
  g.fillStyle = vgrad(g, hz, Y(-1), [[0, "#7fe8dc"], [0.18, "#22bccc"], [0.55, "#0f8fc4"], [1, "#0c5aa0"]]); g.fillRect(0, hz, w, 4000);
  for (const [x, a, h, c, c2] of [[-0.35, 0.95, 0.5, "#2f9a6c", "#7fd86a"], [2.6, 1.15, 0.62, "#2a8f74", "#6fd074"], [-3.2, 1.2, 0.55, "#2f9a6c", "#7fd86a"]] as [number, number, number, string, string][]) { g.fillStyle = c; g.beginPath(); g.ellipse(X(x), hz + 4, a * k, h * k, 0, Math.PI, 0); g.fill(); g.fillStyle = c2; g.beginPath(); g.ellipse(X(x - 0.12 * a), hz + 4, a * 0.72 * k, h * 0.7 * k, 0, Math.PI, 0); g.fill(); g.fillStyle = "#ffe2a8"; g.beginPath(); g.ellipse(X(x), hz + 4, a * 1.12 * k, 0.07 * k, 0, 0, TAU); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.5)"; for (let i = 0; i < 46; i++) { const y = 2.17 - 2.6 * hash2(i, 1) ** 1.4; g.beginPath(); g.ellipse(X(-6 + 11 * hash2(i, 2)), Y(y), (0.08 + 0.16 * (2.25 - y)) * k, (0.012 + 0.014 * (2.25 - y)) * k, 0, 0, TAU); g.fill(); }
  // one little boat: a round hull, a wide full sail
  { const x = X(0.42), y = Y(1.85); g.fillStyle = "#fff6e2"; g.beginPath(); g.moveTo(x - 0.02 * k, y - 0.62 * k); g.quadraticCurveTo(x + 0.46 * k, y - 0.3 * k, x + 0.3 * k, y - 0.08 * k); g.lineTo(x - 0.02 * k, y - 0.08 * k); g.fill(); g.fillStyle = "#ff5f5c"; g.beginPath(); g.moveTo(x - 0.06 * k, y - 0.52 * k); g.quadraticCurveTo(x - 0.34 * k, y - 0.2 * k, x - 0.3 * k, y - 0.08 * k); g.lineTo(x - 0.06 * k, y - 0.08 * k); g.fill(); g.fillStyle = "#8c3a4c"; g.beginPath(); g.moveTo(x - 0.42 * k, y - 0.05 * k); g.lineTo(x + 0.42 * k, y - 0.05 * k); g.quadraticCurveTo(x + 0.3 * k, y + 0.16 * k, x, y + 0.16 * k); g.quadraticCurveTo(x - 0.3 * k, y + 0.16 * k, x - 0.42 * k, y - 0.05 * k); g.fill(); }
};
const garden = (g: G2, X0: (x: number) => number, Y: (y: number) => number, k: number) => {
  const X = (x: number) => X0(x + 1.1);
  const cx = X(5.5), cy = Y(4.7); g.fillStyle = "#0f6a4c"; g.fillRect(0, 0, 9999, 9999); halo(g, cx, cy, 4.4 * k, "236,255,170", 1); halo(g, cx, cy, 2.6 * k, "255,255,214", 0.9);
  // the glasshouse roof: wide soft ribs, then layer on layer of leaves, dark in front
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 0.05 * k; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(cx + i * 0.9 * k, Y(0)); g.quadraticCurveTo(cx + i * 0.8 * k, Y(5), cx, Y(8.3)); g.stroke(); } for (const r of [2.2, 3.4]) { g.beginPath(); g.arc(cx, Y(3.2), r * k, Math.PI, 0); g.stroke(); }
  const L = (n: number, r0: number, r1: number, l: number, c0: string, c1: string, sd: number) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + sd, r = r0 + (r1 - r0) * hash2(i, sd * 10), x = cx + r * k * Math.cos(a), y = cy + r * 1.1 * k * Math.sin(a), s = l * (0.8 + 0.5 * hash2(i, 3)); pleaf(g, x, y, s * k, s * 0.3 * k, a - Math.PI / 2 + 0.7 * (hash2(i, 5) - 0.5), c0, c1); } };
  L(26, 1.95, 2.3, 1.0, "#7cd070", "#a4e47c", 0.1); L(28, 2.3, 2.7, 1.25, "#3cb068", "#5cc870", 0.4); L(26, 2.6, 3.2, 1.5, "#1f8f60", "#30a868", 0.8);
  for (const [x, y, r, c] of [[4.35, 3.3, 0.24, "#ff6f8f"], [6.5, 3.0, 0.27, "#ff9a3c"], [4.6, 5.9, 0.22, "#ffffff"], [6.4, 5.9, 0.25, "#ff6f8f"], [5.3, 2.55, 0.24, "#ffd23a"], [7.0, 4.6, 0.22, "#ffffff"]] as [number, number, number, string][]) { for (let i = 0; i < 6; i++) disc(g, X(x) + r * 0.62 * k * Math.cos((i / 6) * TAU), Y(y) + r * 0.62 * k * Math.sin((i / 6) * TAU), r * 0.46 * k, c); disc(g, X(x), Y(y), r * 0.34 * k, "#ffd84a"); }
};
const night = (g: G2, X: (x: number) => number, Y: (y: number) => number, k: number) => {
  g.fillStyle = vgrad(g, 0, Y(2), [[0, "#150f4a"], [0.4, "#34209c"], [0.72, "#8a34b4"], [1, "#ff7a9c"]]); g.fillRect(0, 0, 9999, 9999); for (let i = 0; i < 9; i++) halo(g, X(7 + i * 1.3), Y(5.2 + 0.42 * i + 0.4 * hash2(i, 2)), 1.5 * k, "200,140,255", 0.26);
  for (let i = 0; i < 150; i++) { const x = X(7 + 12 * hash2(i, 1)), y = Y(4.4 + 7.2 * hash2(i, 2)), r = (0.012 + 0.034 * hash2(i, 3) ** 3) * k; if (r > 4) halo(g, x, y, r * 4.5, "255,240,190", 0.6); disc(g, x, y, r, i % 4 ? "#fff6d8" : "#a8e0ff"); }
  { const x = X(12.7), y = Y(8.25), r = 0.72 * k; halo(g, x, y, r * 2.7, "255,236,170", 0.75); disc(g, x, y, r, "#ffd98a"); disc(g, x - r * 0.08, y - r * 0.08, r * 0.9, "#fff2c0"); g.fillStyle = "#f6d48c"; for (const [a, b, c] of [[-0.35, -0.2, 0.2], [0.3, 0.28, 0.26], [0.32, -0.42, 0.13], [-0.2, 0.45, 0.14]]) disc(g, x + a * r, y + b * r, c * r, "#f6d48c"); }
  { const x = X(11.5), y = Y(7.0), r = 0.3 * k; g.lineCap = "round"; const el = (a0: number, a1: number) => { g.strokeStyle = "#ffd070"; g.lineWidth = 0.09 * k; g.beginPath(); g.ellipse(x, y, r * 1.85, r * 0.5, -0.32, a0, a1); g.stroke(); }; el(Math.PI, TAU); disc(g, x, y, r, "#e84f8c"); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); disc(g, x - r * 0.25, y - r * 0.25, r * 0.85, "#ff7aa8"); g.restore(); el(0, Math.PI); }
  for (const [x, y, s, c] of [[8.2, 4.5, 0.6, 0], [10.4, 4.75, 0.7, 1], [12.6, 5.3, 0.75, 0], [15, 5.6, 0.8, 1], [9.2, 3.7, 0.85, 1], [11.6, 4.1, 0.95, 0], [14, 4.5, 1, 1]] as [number, number, number, number][]) cloud(g, X(x), Y(y), s * k, c ? ["#7a3ac8", "#a85ae0", "#d88cf0"] : ["#a83ab0", "#e060b8", "#ffa0c4"]);
};
export class RideShell {
  root = new THREE.Group();
  constructor() {
    this.root.position.set(...RIDE); const m = fin("esSet"), gl = fin("esGloss", { spec: 0.55, shin: 60, rim: 0.4 }), lf = leafMat(), b = new Bat(), w = new Bat(), nb = new Bat();
    const X0 = [-6, 4.6, 8.45], X1 = [4.6, 8.45, 17.8], FL = ["#c93a6c", "#1a7ac0", "#5a2ab0"], DD: [string, string][] = [["#a82a5c", "#ff7a7c"], ["#12807c", "#46d0b0"], ["#3a1a8c", "#7a44d8"]], BY = [[-2.8, 7.4], [-0.8, 9], [1.4, 11.6]];
    BELTS.forEach((q, i) => {
      const x0 = X0[i], x1 = X1[i], cx = (x0 + x1) / 2, W = x1 - x0, y0 = q.y, top = y0 + 6.2, sill = y0 + 0.95;
      nb.add(new THREE.PlaneGeometry(W + 0.5, BY[i][1] - BY[i][0]), vista(String(i), x0 - 0.25, x1 + 0.25, BY[i][0], BY[i][1], [sea, garden, night][i]), TRS(cx, (BY[i][0] + BY[i][1]) / 2, BZ - i * 0.02)); b.add(rbox(W, 0.2, 2.8, 0.03), gl, TRS(cx, y0 - 0.12, Z + 1.4), FL[i]);
      if (i === 1) {
        // THE MOON GATE: one giant round opening, a fat white + coral ring, real leaves spilling over its edge
        const gx = 6.52, gy = y0 + 2.35, r = 1.44; w.add(ramp(wallOpen(x0, x1, y0 - 2.5, top + 0.4, 0.5, [[gx, r, gy, -1]]), TRS(0, 0, Z), "#1f9c90", "#b8f4d8"), m); w.add(ringZ(r + 0.07, 0.15, 0, 0, 0, 80, 14), m, TRS(gx, gy, Z + 0.24), P.white); w.add(ringZ(r + 0.29, 0.09, 0, 0, 0, 80, 12), gl, TRS(gx, gy, Z + 0.25), "#ff8f5c");
        for (let k = 0; k < 40; k++) { const a = (k / 40) * TAU + 0.05, up = Math.sin(a), L = 0.42 + 0.3 * hash2(k, 7) + 0.12 * Math.abs(up), c = [P.leaf, "#4cc06a", P.leafHi, "#1f8f60"][k % 4], d = new THREE.Vector3(-Math.cos(a) * 0.75 + 0.5 * (hash2(k, 8) - 0.5), -up * 0.75 + (up > 0 ? -0.35 : 0.5), 0.35); if (Math.abs(up) < 0.25 && k % 2) continue; b.add(ramp(leafGeo(L, L * 0.5, 7, 0.2, 0.3), leafAt(new THREE.Vector3(gx + (r + 0.16) * Math.cos(a), gy + (r + 0.16) * up, Z + 0.3 + 0.06 * (k % 3)), d, new THREE.Vector3(0, 0.3, 1)), mulH(c, 0.6), c), lf); }
        for (let k = 0; k < 6; k++) bush(b, x0 + 0.35 + k * 0.64, y0 + 5.7 + 0.12 * (k % 2), Z + 0.32, 0.62, k * 2.3, 14);
        pot(b, 5.05, y0, -1.95, 0.8, "#ff8f3c", 2); pot(b, 8.0, y0, -1.95, 0.9, "#ff5f7a", 5);
      } else {
        // an arcade: very wide basket arches (no pier may stand behind the head), fat archivolts, planted sills
        const cs = i ? [11.15, 16.4] : [1.95, -3.3], hw = 2.34, ry = 1.75, hh = i ? 4.55 : 4.0; w.add(ramp(wallOpen(x0, x1, y0 - 2.5, top + 1.4, 0.5, cs.map((c): [number, number, number, number] => [c, hw, sill, sill + hh]), ry), TRS(0, 0, Z), i ? "#3a1a8c" : "#d83a64", i ? "#8a4ce0" : "#ffae8c"), m);
        for (const c of cs) { w.add(ramp(archRim(hw - 0.03, hh - 0.03, 0.2, 0.62, ry - 0.03), TRS(c, sill, Z + 0.06), i ? "#e8932a" : "#ffd9a8", i ? "#ffd860" : "#fff6e2"), i ? gl : m); w.add(archRim(hw + 0.15, hh + 0.15, 0.1, 0.57, ry + 0.15), gl, TRS(c, sill, Z), i ? "#c8488c" : "#ff7a5c"); w.add(rbox(2 * hw + 0.44, 0.17, 0.7, 0.07), i ? gl : m, TRS(c, sill, Z + 0.1), i ? "#ffc83c" : P.cream); flowers(b, c, sill + 0.08, Z + 0.22, 2 * hw - 0.2, i ? "#c8488c" : "#ffb02e", i ? ["#ffd23a", "#ffffff", "#ff8fc8"] : ["#ff4f8a", "#ffffff", "#ff8f3c"], i + 2); }
      }
      // the dado under the sill: wide scallop tiles + a brass band
      const n = Math.round(W / 0.86); if (i !== 1) for (let k = 0; k < n; k++) w.add(ramp(rbox((W / n) * 0.94, 0.72, 0.12, 0.09, 4), TRS(x0 + ((k + 0.5) * W) / n, y0 + 0.4, Z + 0.28), DD[i][0], DD[i][1]), gl); w.add(rbox(W, 0.16, 0.62, 0.05), m, TRS(cx, top + 1.0, Z + 0.06), i ? "#ffc83c" : P.cream);
      // the portal pier between two halls: a broad soft-cornered pilaster, half of each hall's colour
      if (i) { w.add(ramp(rbox(0.66, 11, 0.8, 0.14, 5), TRS(x0, y0 + 2.4, Z + 0.16), i === 1 ? "#e8743c" : "#e8932a", i === 1 ? P.cream : "#ffe08a"), m); for (let k = 0; k < 4; k++) w.add(ramp(rbox(0.4, 1.24, 0.1, 0.12, 5), TRS(x0, y0 + 0.4 + k * 1.5, Z + 0.56), i === 1 ? "#d8486c" : "#a83a9c", i === 1 ? "#ff8a78" : "#e070d0"), m); b.add(rbox(0.38, 0.6, 2.0, 0.03), gl, TRS(q.x - 0.17, y0 - 0.29, 0), P.brass); }
      // the near edge in motion: flower boxes along the belt's near side, well under the feet
      for (let k = 0; k < 3; k++) { const s = 0.7 + k * 1.15; if (s < q.n * RUN) flowers(b, q.x + s, y0 + (s / RUN) * 0.22 - 1.05, 1.32, 0.95, ["#ffb02e", "#ffffff", "#ff8fc8"][i], [["#ff4f8a", "#ffffff"], ["#ff8f3c", "#ffd23a"], ["#ffd23a", "#8ae0ff"]][i], k); }
    });
    void sph; b.build(this.root, true); w.build(this.root, false); nb.build(this.root, false, NOINK);
  }
}
