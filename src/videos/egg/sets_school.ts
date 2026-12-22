// OWNER: agent a (sets). THE SCHOOLROOM (shot 3): cobalt plaster, warm wood wainscot, round high windows with the golden evening behind them, a globe on a solid cupboard, round lamps,
// chunky solid desks (the hen stands on the middle one in the second row). THE WRITING WALL itself is props' (props_wall.ts); here only the wall around it.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Bat, TRS } from "./sets_kit";
import { rbox, sph, ringZ, cylY } from "./props_kit";
import { hm, um } from "./sets_mat";
import { ramp, mul, blossom } from "./sets_egkit";
import { ctex } from "../bridge/paint";
import { SCHOOL, HEN_SCH, BOARD_Z, EG_PAL as P, hash2 } from "./story";
export const WINS: [number, number][] = [[-3.5, 4.75], [1.4, 4.72], [3.75, 4.75]]   // (none near the watermark corner in any school shot);
export class SchoolShell {
  root = new THREE.Group();
  constructor() {
    this.root.position.set(...SCHOOL); const m = hm("egRoom", { vertexColors: true }), b = new Bat(), nb = new Bat(), Z = BOARD_Z - 0.12, W = 5.6, H = 7;
    // floor: wide warm planks; walls: a soft painted ramp + a scalloped dado of round tiles
    for (let i = 0; i < 26; i++) { const z = 3 - i * 0.36; b.add(rbox(2 * W, 0.1, 0.345, 0.02, 2), m, TRS((i % 2) * 0.3, -0.05, z), ["#8f86b4", "#7f77a6", "#9d95c0"][i % 3]); }
    b.add(ramp(rbox(2 * W, H, 0.2, 0.02), TRS(0, H / 2, Z - 0.1), P.plasterDk, "#5a94d8"), m); for (const sd of [-1, 1]) b.add(ramp(rbox(0.2, H, 9, 0.02), TRS(sd * W, H / 2, Z + 4.4), "#23407c", "#4a80c4"), m);
    b.add(rbox(2 * W, 0.8, 0.06, 0.02), m, TRS(0, 0.4, Z + 0.02), P.woodDk); for (let i = 0; i < 15; i++) { b.add(ramp(rbox(0.72, 0.74, 0.1, 0.05, 4), TRS(-W + 0.4 + i * 0.76, 0.42, Z + 0.05), P.woodDk, P.wood), m); } b.add(rbox(2 * W, 0.13, 0.2, 0.05, 3), m, TRS(0, 0.82, Z + 0.07), P.woodHi);
    // a calm wallpaper of small dots in rows, a picture rail, round pictures (a sun, a flower, a hen: no text)
    for (let r = 0; r < 8; r++) for (let i = 0; i < 27; i++) nb.add(sph(0.035, 0, 0, 0, 1, 1, 0.15, 10), m, TRS(-W + 0.3 + (i + (r % 2) * 0.5) * 0.41, 3.85 + r * 0.36, Z + 0.004), "#6fa6e4");
    b.add(rbox(2 * W, 0.12, 0.14, 0.05, 3), m, TRS(0, 6.15, Z + 0.06), P.woodHi);
    const pic = (x: number, y: number, k: number) => { b.add(sph(0.36, 0, 0, 0, 1, 1, 0.16, 28), m, TRS(x, y, Z + 0.02), P.wood); nb.add(sph(0.29, 0, 0, 0, 1, 1, 0.24, 28), m, TRS(x, y, Z + 0.03), ["#ffe6b0", "#c9f0d0", "#ffd0dc"][k]); if (k === 1) blossom(nb, m, [x, y, Z + 0.1], 0.11, "#ff7aa8"); else if (k === 0) { nb.add(sph(0.14, 0, 0, 0, 1, 1, 0.4, 20), m, TRS(x, y, Z + 0.08), "#ffb02e"); for (let q = 0; q < 9; q++) nb.add(sph(0.035, 0, 0, 0, 1, 1, 0.5, 10), m, TRS(x + 0.21 * Math.cos(q * 0.698), y + 0.21 * Math.sin(q * 0.698), Z + 0.09), "#ff8a3a"); } else { nb.add(sph(0.14, 0, 0, 0, 1.1, 1, 0.4, 20), m, TRS(x - 0.02, y - 0.06, Z + 0.08), "#fff6ea"); nb.add(sph(0.09, 0, 0, 0, 1, 1, 0.5, 16), m, TRS(x + 0.07, y + 0.07, Z + 0.1), "#fff6ea"); nb.add(sph(0.035, 0, 0, 0, 1.3, 0.8, 0.5, 10), m, TRS(x + 0.17, y + 0.06, Z + 0.11), P.beak); for (const u of [0.03, 0.08, 0.12]) nb.add(sph(0.03, 0, 0, 0, 1, 1, 0.5, 10), m, TRS(x + u, y + 0.17, Z + 0.1), P.comb); nb.add(sph(0.015, 0, 0, 0, 1, 1, 0.5, 8), m, TRS(x + 0.09, y + 0.09, Z + 0.15), P.pupil); } };
    pic(2.62, 4.3, 0); pic(2.62, 5.25, 1); pic(5.0, 4.3, 2);
    // the round windows: the golden evening (a painted sky + hills), fat rims
    const sky = ctex("egWin", 256, 256, (g) => { const l = g.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, "#8fc4ff"); l.addColorStop(0.5, "#ffd0a0"); l.addColorStop(0.75, "#ffe08a"); g.fillStyle = l; g.fillRect(0, 0, 256, 256); g.fillStyle = "#fff6d0"; g.beginPath(); g.arc(166, 122, 34, 0, 7); g.fill(); g.fillStyle = "#6cc04a"; g.beginPath(); g.arc(70, 290, 110, 0, 7); g.fill(); g.fillStyle = "#4aa454"; g.beginPath(); g.arc(214, 300, 104, 0, 7); g.fill(); });
    for (const [x, y] of WINS) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.72, 40), um("egWinM", { map: sky, color: new THREE.Color(1.1, 1.05, 0.98) })); c.position.set(x, y, Z + 0.03); this.root.add(c); b.add(ringZ(0.76, 0.1, 0, 0, 0, 48, 12), m, TRS(x, y, Z + 0.05), P.trim); b.add(rbox(1.42, 0.09, 0.09, 0.04), m, TRS(x, y, Z + 0.06), P.trim); b.add(rbox(0.09, 1.42, 0.09, 0.04), m, TRS(x, y, Z + 0.06), P.trim); }
    // desks: solid drawers-front blocks with a round-edged top; the hen's one in the middle
    const desk = (x: number, z: number, w: number, top: number, c: string) => { b.add(ramp(rbox(w - 0.1, top - 0.08, 0.6, 0.07, 5), TRS(x, (top - 0.08) / 2, z), mul(c, 0.55), c), m); b.add(ramp(rbox(w, 0.1, 0.72, 0.045, 4), TRS(x, top - 0.05, z), P.wood, P.woodHi), m); for (const y of [0.3, 0.68]) b.add(ramp(rbox(w - 0.3, top * 0.3, 0.05, 0.05, 4), TRS(x, top * y, z + 0.3), mul(c, 0.92), mul(c, 1.2)), m); for (let i = 0; i < 9; i++) nb.add(sph(0.05, 0, 0, 0, 2 + 2 * hash2(i, x), 0.2, 0.2, 8), m, TRS(x + (hash2(i, 5) - 0.5) * (w - 0.3), top - 0.05 + 0.05 * (hash2(i, 6) - 0.5), z + 0.36), P.wood); };
    const hx = HEN_SCH[0] - SCHOOL[0], hz = HEN_SCH[2] - SCHOOL[2]; desk(-0.42, hz, 1.9, HEN_SCH[1], "#2f9a8c"); desk(-2.45, hz - 0.1, 1.25, HEN_SCH[1], "#e2553a"); void hx; desk(1.75, hz - 0.1, 1.25, HEN_SCH[1], "#ffb02e");
    // on the side desks: rows of three round apples, a stack of fat colour books
    for (let i = 0; i < 3; i++) { b.add(ramp(sph(0.1, 0, 0, 0, 1, 0.95, 1, 18), TRS(-2.75 + 0.22 * i, HEN_SCH[1] + 0.09, hz), "#b8202e", "#ff5a4a"), m); b.add(sph(0.035, 0, 0, 0, 1.6, 0.6, 1, 8), m, TRS(-2.72 + 0.22 * i, HEN_SCH[1] + 0.2, hz), P.leaf); b.add(rbox(0.52 - 0.05 * i, 0.09, 0.36, 0.03, 3), m, TRS(1.75, HEN_SCH[1] + 0.045 + 0.09 * i, hz, 0.12 * (i - 1)), ["#7a5cff", "#ffe08a", "#ff6f91"][i]); }
    // the globe on its cupboard (right)
    const GX = 4.6, GZ = Z + 0.45;
    b.add(ramp(rbox(1.0, 1.05, 0.6, 0.08, 5), TRS(GX, 0.52, GZ), P.woodDk, P.wood), m); b.add(ramp(sph(0.42, 0, 0, 0, 1, 1, 1, 30), TRS(GX, 1.62, GZ), "#1a70b0", P.globe), m); b.add(cylY(0.26, 0.12, 0, 0, 0, 28, 0.18), m, TRS(GX, 1.11, GZ), P.brass);
    for (const [a, e, r] of [[-0.3, 0.3, 0.17], [0.35, -0.1, 0.15], [-0.1, -0.5, 0.12], [0.6, 0.55, 0.12]]) b.add(sph(r, 0, 0, 0, 1.2, 0.9, 0.25, 16), m, TRS(GX + 0.4 * Math.sin(a) * Math.cos(e), 1.62 + 0.4 * Math.sin(e), GZ + 0.4 * Math.cos(a) * Math.cos(e), a, -e), P.globeLand);
    b.build(this.root, true); nb.build(this.root, false, NOINK);
  }
}
