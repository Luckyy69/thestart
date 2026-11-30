// OWNER: agent a (sets). THE INNER-EAR CAVERN (local to EAR, sets_layout EARD; shot 2, below BRAIN HQ): the bony labyrinth as a
// cosy-weird pearly cave: smooth cream-and-blush bone walls with a soft pearl sheen, a round far EAR-CANAL funnel on the left
// where the warm key comes in (the "low sun"), the snail-shell COCHLEA (a big spiral landmark, "HEARING DEPT. NOT OUR
// PROBLEM"), park signs, stalactites with pearl drips, bone pillars, a pearly floor with a pink cut-away lip, a beach umbrella
// + a rubber duck (the loops are a water park). The front is OPEN (cameras z > 0.4); a slot through the slab at x 2.45..3.35
// lets the NERVE riser (interior) climb to a little conduit annex (x 2.4..4) that feeds HQ's right wall. Walls, ceiling and
// slab never cast (the sun rakes in through them); props, pillars, stalactites + the cochlea do. Own light rig (sets_trig).
import * as THREE from "three";
import { EAR, HQ_FLOOR, NERVE_X, earAt } from "./story";
import { EARD } from "./sets_layout";
import { Bat, TRS, V3 as v3, flat, lump, lset, imat, Aperture } from "./sets_kit";
import { dzPal, bumpGrid, bumpFn, taperTube, signMat, smooth01 as smooth } from "./sets_dzkit";
import * as DT from "./sets_dztex";
import { trigAt, feedRig, lamp } from "./sets_trig";

const D = EARD, X0 = D.x0, X1 = D.x1, BZ = D.backZ, CE = D.ceilY, FZ = D.frontZ;
const SLOT: [number, number] = [NERVE_X - 0.45, NERVE_X + 0.45];
/** the ear-canal funnel (centre on the back wall) + the cochlea (centre, radius) + the annex top (local to EAR) */
export const CANAL_AT: [number, number] = [-2.25, 3.3];
export const CANAL_R0 = 0.78;
export const COCH_AT: [number, number] = [2.3, 1.7];
export const COCH_R = 0.85;
export const ANNEX_TOP = HQ_FLOOR + 1.8;
const W = (x: number, y: number, z: number): [number, number, number] => [EAR[0] + x, y, z];

export class EarShell {
  root = new THREE.Group();
  private S = lset();
  private still = new THREE.Group();
  /** the SUN APERTURE: the world sun reaches a surface ONLY through the round ear-canal mouth (analytic; loops + props shadow it) */
  private ap: Aperture = { c: new THREE.Vector3(EAR[0] + CANAL_AT[0], CANAL_AT[1], BZ + 0.02), n: new THREE.Vector3(0, 0, 1), u: new THREE.Vector3(1, 0, 0), v: new THREE.Vector3(0, 1, 0), hw: CANAL_R0 * 0.97, hh: CANAL_R0 * 0.97, bays: 1, pier: 0, arch: "oval", cols: 0, rows: 0, bar: 0 };
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...EAR);
    const nz = bumpFn(3.1, 1), nz2 = bumpFn(7.7, 2.3);
    const clearOf = (x: number, y: number, cx: number, cy: number, r: number) => smooth((Math.hypot(x - cx, y - cy) - r) / 0.7);
    // ---------------- floor, floor lip, slab, ceiling ----------------
    b.add(flat(X0 - 0.3, BZ - 0.3, X1 + 0.3, FZ, 0, 40, 30, (x, z) => {
      const e = Math.max(smooth((Math.abs(x) - 3.0) / 0.8), smooth((-z - 4.0) / 0.9));
      return e * 0.28 * (0.5 + 0.5 * nz(x * 1.3, z * 1.3));
    }), P.boneF);
    b.box(P.cut, X0 - 0.3, -2.4, BZ - 0.3, X1 + 0.3, -0.012, FZ, "#ffffff");                       // the dollhouse base: a pink cut face
    b.box(P.bone, X0 - 0.3, -0.12, FZ - 0.001, X1 + 0.3, -0.012, FZ + 0.06, "#fff4e4");             // the floor's cream lip
    // the slab between the cavern and HQ (pink cut face + a cream rind), with the nerve SLOT
    b.box(P.cut, X0 - 0.3, CE, BZ - 0.3, SLOT[0], HQ_FLOOR - 0.45, FZ, "#ffffff");
    b.box(P.cut, SLOT[1], CE, BZ - 0.3, X1 + 0.3, HQ_FLOOR - 0.45, FZ, "#ffffff");
    b.box(P.bone, X0 - 0.3, HQ_FLOOR - 0.45, BZ - 0.3, SLOT[0], HQ_FLOOR, FZ + 0.05, "#fff0e0");
    b.box(P.bone, SLOT[1], HQ_FLOOR - 0.45, BZ - 0.3, X1 + 0.3, HQ_FLOOR, FZ + 0.05, "#fff0e0");
    // (qa) the slab's front face, dressed for the RIDEs past it: two pipes + a lit "BRAIN HQ (UPSTAIRS)" sign by the nerve slot
    for (const [y, r, col] of [[CE + 0.16, 0.055, "#3ab0c8"], [HQ_FLOOR - 0.62, 0.045, "#e8b040"], [HQ_FLOOR - 0.52, 0.03, "#e8503a"]] as [number, number, string][]) {
      c.rod(P.metal, v3(X0 - 0.3, y, FZ + 0.07), v3(SLOT[0] - 0.1, y, FZ + 0.07), r, 8, col);
      for (let x = X0 + 0.4; x < SLOT[0] - 0.2; x += 1.1) c.box(P.metal, x - 0.03, y - r - 0.02, FZ, x + 0.03, y + r + 0.02, FZ + 0.07 + r + 0.01, "#6a6a72");
    }
    c.add(new THREE.PlaneGeometry(1.3, 0.4), signMat(S, "dzUpHq", "BRAIN HQ", { kind: "warn", fontPx: 120, sub: "UPSTAIRS. KNOCK FIRST.", subCol: "#2a1626" }, 1024, 316, 0.34), TRS(1.55, CE + 0.5, FZ + 0.12));
    b.box(P.bone, SLOT[0] - 0.08, CE, BZ, SLOT[0] - 0.001, HQ_FLOOR, FZ, "#f4d8c8"); b.box(P.bone, SLOT[1] + 0.001, CE, BZ, SLOT[1] + 0.08, HQ_FLOOR, FZ, "#f4d8c8");   // slot cheeks
    const tile = (x0: number, x1: number, y0: number, y1: number, depth: (x: number, y: number) => number, m: THREE.Matrix4, mat: THREE.Material, col?: string) => b.add(bumpGrid(x0, x1, y0, y1, depth, 0.22), mat, m, col);
    // ceiling (two panels round the slot), bumpy, always a hair below the slab (min depth 0.012)
    const ceilD = (x: number, y: number) => 0.012 + 0.2 * (0.5 + 0.5 * nz2(x, y)) * smooth((Math.abs(x) - 0.2) / 1.0 + 0.4);
    tile(X0 - 0.3, SLOT[0], BZ - 0.3, FZ, ceilD, TRS(0, CE, 0, 0, Math.PI / 2), P.boneC, "#ffe8dc");
    tile(SLOT[1], X1 + 0.3, BZ - 0.3, FZ, ceilD, TRS(0, CE, 0, 0, Math.PI / 2), P.boneC, "#ffe8dc");
    // ---------------- back wall (bumpy; flat round the funnel + the cochlea) ----------------
    tile(X0 - 0.3, X1 + 0.3, -0.05, CE + 0.05, (x, y) => 0.012 + 0.2 * (0.5 + 0.5 * nz(x, y)) * clearOf(x, y, CANAL_AT[0], CANAL_AT[1], 1.2) * clearOf(x, y, COCH_AT[0], COCH_AT[1], 1.15), TRS(0, 0, BZ), P.bone);
    // side walls: left x = X0 facing +x (rotY +90: local x = -z), right x = X1 facing -x (local x = z); the right one rises to the annex top
    tile(-FZ, -BZ + 0.3, -0.05, CE + 0.05, (x, y) => 0.012 + 0.3 * (0.5 + 0.5 * nz(x * 1.2, y)), TRS(X0, 0, 0, Math.PI / 2), P.bone);
    tile(BZ - 0.3, FZ, -0.05, ANNEX_TOP, (x, y) => 0.012 + 0.3 * (0.5 + 0.5 * nz(x * 1.2, y + 3)), TRS(X1, 0, 0, -Math.PI / 2), P.bone);
    b.box(P.cut, X0 - 0.3, CE, BZ - 0.3, X0, HQ_FLOOR - 0.45, FZ, "#ffffff");
    // ---------------- the nerve ANNEX (x 2.4 .. X1, HQ floor .. ANNEX_TOP): a conduit room feeding HQ's right wall ----------------
    {
      const ax0 = 2.4, y0 = HQ_FLOOR, y1 = ANNEX_TOP;
      b.add(bumpGrid(ax0, X1, y0, y1, (x, y) => 0.012 + 0.08 * (0.5 + 0.5 * nz2(x * 2, y * 2)), 0.25), P.bone, TRS(0, 0, BZ), "#ffe6d6");
      b.box(P.bone, ax0, y1, BZ, X1 + 0.02, y1 + 0.3, 0.7, "#f0d0c0");
      b.add(flat(ax0, BZ, X1, 0.7, y0 + 0.004, 1, 1), P.bone, undefined, "#e8c8b8");
      c.box(P.brass, ax0 - 0.001, y0 + 0.02, BZ + 0.3, ax0 + 0.02, y0 + 0.07, 0.7, "#c8923a");
    }
    // ---------------- bone pillars on the side walls (cave structure; they cast) ----------------
    for (const [px, pz] of [[X0 + 0.34, -0.9], [X0 + 0.34, -3.0], [X1 - 0.34, -0.9], [X1 - 0.34, -3.0], [X0 + 0.5, BZ + 0.5], [X1 - 0.5, BZ + 0.5]] as [number, number][]) {
      c.cyl(P.bone, 0.3, 0.36, CE - 0.1, 14, TRS(px, (CE - 0.1) / 2, pz), "#f6e2d4");
      c.cyl(P.bone, 0.42, 0.42, 0.22, 14, TRS(px, 0.11, pz), "#f1d4c4");
      c.cyl(P.bone, 0.42, 0.34, 0.26, 14, TRS(px, CE - 0.23, pz), "#f1d4c4");
      for (const a of [0, 1.05, 2.1, 3.15, 4.2, 5.25]) c.box(P.pearl, px + Math.cos(a) * 0.3 - 0.015, 0.7, pz + Math.sin(a) * 0.3 - 0.015, px + Math.cos(a) * 0.3 + 0.015, CE - 0.5, pz + Math.sin(a) * 0.3 + 0.015, "#fff6ee");
    }
    // ---------------- the EAR-CANAL funnel (left of the back wall): a flared bone horn round a glowing mouth ----------------
    {
      const [fx, fy] = CANAL_AT, R = CANAL_R0, ZW = BZ + 0.015;
      c.lathe(P.bone, ([[R * 1.0, 0], [R * 1.12, 0.22], [R * 1.3, 0.4], [R * 1.5, 0.48], [R * 1.52, 0.5]] as [number, number][]), TRS(fx, fy, ZW, 0, Math.PI / 2), 36, "#f8e6d6");
      c.torus(P.pearl, R * 1.52, 0.07, TRS(fx, fy, ZW + 0.5), "#ffeede", Math.PI * 2, 10);
      c.torus(P.pearl, R * 1.0, 0.05, TRS(fx, fy, ZW + 0.02), "#ffd8c0", Math.PI * 2, 10);
      const glow = imat(S, { map: DT.canalGlowTex(), emap: true, em: [1.7, 1.45, 1.15] });
      b.add(new THREE.CircleGeometry(R * 0.995, 40), glow, TRS(fx, fy, ZW + 0.012));
      c.add(new THREE.PlaneGeometry(1.4, 0.34), signMat(S, "dzCanal", "EAR CANAL", { kind: "metal", fontPx: 118 }, 1024, 256), TRS(fx, fy + R * 1.5 + 0.34, ZW + 0.08));
      c.add(new THREE.PlaneGeometry(1.1, 0.27), signMat(S, "dzCanalS", "(EXIT: WAX)", { kind: "board", bg: "#fbe8c0", fontPx: 96 }, 1024, 256), TRS(fx, fy - R * 1.5 - 0.2, ZW + 0.08));
    }
    // ---------------- the COCHLEA: a big snail-shell spiral (right of the back wall) ----------------
    {
      const [cx, cy] = COCH_AT, Rm = COCH_R, turns = 2.65, pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 120; i++) {
        const th = (i / 120) * turns * Math.PI * 2, rr = Rm * Math.exp(-0.2 * th);
        pts.push(new THREE.Vector3(cx + rr * Math.cos(th + 0.5), cy + rr * Math.sin(th + 0.5), BZ + 0.42 + 0.5 * (i / 120)));
      }
      const cA = new THREE.Color("#fbe9d6"), cB = new THREE.Color("#f2a8a8");
      const g = taperTube(pts, (u) => 0.31 * Rm * Math.exp(-0.2 * u * turns * Math.PI * 2) + 0.035, (u) => cA.clone().lerp(cB, 0.5 + 0.5 * Math.sin(u * turns * Math.PI * 2 * 3.2)), 220, 14);
      c.add(g, P.pearl);
      c.sph(P.bone, TRS(cx, cy, BZ + 0.1, 0, 0, 0, [Rm * 1.28, Rm * 1.28, 0.34]), 24, "#f6e0cf");
      c.add(new THREE.PlaneGeometry(1.9, 0.62), signMat(S, "dzCoch", "COCHLEA", { kind: "board", bg: "#f8ecd0", fontPx: 150, sub: "HEARING DEPT. NOT OUR PROBLEM", subCol: "#7a2a3a" }, 1024, 334), TRS(cx + 0.1, cy - Rm * 1.2 - 0.34, BZ + 0.7));
      for (const px of [cx - 0.7, cx + 0.9]) c.rod(P.wood, v3(px, 0, BZ + 0.68), v3(px, cy - Rm * 1.2 - 0.05, BZ + 0.68), 0.03, 6, "#8a5a36");
    }
    // ---------------- signs: BALANCE DEPT. banner, NO RUNNING (EVER), the nerve annex sign ----------------
    {
      c.add(new THREE.PlaneGeometry(2.4, 0.62), signMat(S, "dzBal", "BALANCE DEPT.", { kind: "banner", bg: "#ffd86a", fontPx: 170, sub: "WE HAVE NO IDEA EITHER", subCol: "#6a2a3a" }, 1024, 266), TRS(1.05, 5.55, -0.8)); // (qa) narrower + right: clear of the watermark
      for (const x of [0.0, 2.1]) c.rod(P.metal, v3(x, CE, -0.8), v3(x, 5.85, -0.8), 0.012, 4, "#6a6a72");
      c.add(new THREE.PlaneGeometry(0.78, 1.0), imat(S, { map: DT.noRunDzTex(), self: [0.14, 0.14, 0.14], rim: 0.04, cut: true }), TRS(-2.05, 0.98, -0.75, 0.25));
      c.rod(P.wood, v3(-2.05, 0, -0.76), v3(-2.05, 0.5, -0.76), 0.03, 6, "#8a5a36");
      c.add(new THREE.PlaneGeometry(1.2, 0.3), signMat(S, "dzNerve", "NERVE", { kind: "warn", fontPx: 100, sub: "PLEASE DON'T PULL", subCol: "#2a1626" }, 1024, 256), TRS(3.2, ANNEX_TOP - 0.45, BZ + 0.15));
    }
    // ---------------- the water-park gags: a striped beach umbrella, a rubber duck, a towel (front-left floor) ----------------
    {
      const ux = -1.45, uz = -0.45;
      c.rod(P.metal, v3(ux, 0, uz), v3(ux, 1.25, uz), 0.018, 6, "#c8c0b0");
      c.lathe(imat(S, { map: DT.umbrellaTex(), rep: [1, 1], rim: 0.1 }), ([[0.001, 0.22], [0.25, 0.17], [0.55, 0.06], [0.72, -0.04]] as [number, number][]), TRS(ux, 1.26, uz, 0, 0, 0.12), 16);
      c.sph(P.brass, TRS(ux, 1.5, uz, 0, 0, 0, 0.03), 8, "#e8c060");
      c.box(P.cloth, ux + 0.28, 0.0, uz + 0.5, ux + 1.0, 0.06, uz + 0.95, "#ff8ab0"); c.box(P.cloth, ux + 0.28, 0.0, uz + 0.62, ux + 1.0, 0.065, uz + 0.7, "#fff6e6"); c.box(P.cloth, ux + 0.28, 0.0, uz + 0.78, ux + 1.0, 0.065, uz + 0.86, "#fff6e6");
      const dx = ux + 0.72, dz = uz - 0.35;
      c.sph(P.paint, TRS(dx, 0.17, dz, 0, 0, 0, [0.2, 0.15, 0.16]), 14, "#ffd23a"); c.sph(P.paint, TRS(dx + 0.14, 0.34, dz + 0.04, 0, 0, 0, 0.1), 12, "#ffd23a");
      c.sph(P.paint, TRS(dx + 0.25, 0.32, dz + 0.04, 0, 0, 0, [0.06, 0.03, 0.05]), 8, "#ff8a2a"); c.sph(P.paint, TRS(dx + 0.19, 0.38, dz + 0.1, 0, 0, 0, 0.018), 6, "#1c1420");
      c.sph(P.paint, TRS(dx - 0.18, 0.22, dz, 0, 0, 0, [0.1, 0.06, 0.07]), 10, "#ffd23a");
      c.torus(P.rubber, 0.3, 0.07, TRS(dx, 0.07, dz, 0, Math.PI / 2), "#4ad0e8", Math.PI * 2, 10);
    }
    // ---------------- pearl clusters + mounds round the back + sides (never in front of the props) ----------------
    {
      const spots: [number, number, number][] = [[-3.4, -4.2, 0.9], [-2.3, -4.55, 0.7], [3.35, -4.3, 0.95], [2.9, -4.7, 0.6], [-3.55, -2.3, 0.7], [3.55, -2.2, 0.8], [-0.8, -4.7, 0.6], [0.9, -4.75, 0.55]];
      spots.forEach(([x, z, s], i) => {
        c.add(lump(0.55 * s, 0.4 * s, 0.5 * s, 50 + i, 0.14, 14, true), P.bone, TRS(x, 0, z, i), "#f4dccc");
        for (let k = 0; k < 4; k++) { const a = i * 1.7 + k * 1.57, rr = 0.2 * s + (k % 2) * 0.1; c.sph(P.pearl, TRS(x + Math.cos(a) * rr, 0.38 * s + (k % 3) * 0.05, z + Math.sin(a) * rr * 0.8, 0, 0, 0, 0.09 + 0.03 * (k % 3)), 10, ["#fff6f0", "#e8f2ff", "#ffe4ee"][k % 3]); }
      });
    }
    // ---------------- stalactites + glistening drips (a separate group: they shiver on earAt.spin) ----------------
    {
      const sb = new Bat();
      const sp: [number, number, number, number][] = [[-3.5, -0.6, 0.55, 0.14], [-3.0, -2.3, 0.7, 0.16], [-3.6, -3.7, 0.8, 0.18], [-1.3, -4.5, 0.55, 0.12], [0.5, -4.6, 0.7, 0.14], [2.0, -4.5, 0.6, 0.13], [3.2, -3.6, 0.85, 0.17], [3.55, -1.8, 0.6, 0.14], [3.3, -0.4, 0.5, 0.12], [-2.2, -1.2, 0.45, 0.1], [1.7, -3.2, 0.5, 0.11], [-0.4, -2.0, 0.4, 0.1]];
      sp.forEach(([x, z, l, r]) => {
        const y = CE - 0.02 - 0.2 * (0.5 + 0.5 * nz2(x, z));
        sb.lathe(P.bone, ([[r, 0], [r * 0.82, -l * 0.3], [r * 0.5, -l * 0.68], [r * 0.18, -l * 0.94], [0.001, -l]] as [number, number][]), TRS(x, y, z), 12, "#f6e0d0");
        sb.sph(P.pearl, TRS(x, y - l - 0.02, z, 0, 0, 0, 0.032), 8, "#f4fbff");
      });
      sb.build(this.still, true); G.add(this.still);
    }
    // ---------------- the ledge beside HQ (above the left wall): a brass rail + a jelly plant ----------------
    {
      const y = HQ_FLOOR;
      c.rod(P.brass, v3(X0 - 0.2, y + 0.55, FZ + 0.15), v3(-2.5, y + 0.55, FZ + 0.15), 0.018, 6, "#d8a840");
      for (let x = X0 - 0.2; x <= -2.45; x += 0.3) c.rod(P.brass, v3(x, y, FZ + 0.15), v3(x, y + 0.55, FZ + 0.15), 0.01, 4, "#d8a840");
      c.add(lump(0.22, 0.26, 0.22, 91, 0.12, 12, true), P.paint, TRS(X0 + 0.55, y, FZ - 0.5), "#ff7ab0");
      c.cyl(P.paint, 0.14, 0.1, 0.16, 12, TRS(X0 + 0.55, y + 0.08, FZ - 0.5), "#ffd86a");
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f), e = earAt(id, t);
    this.root.visible = true;
    // the lurch ("Spin,"): the stalactites shiver (never anything the canals touch)
    const sp = e.spin;
    this.still.rotation.z = 0.012 * sp * Math.sin(f * 1.7); this.still.rotation.x = 0.008 * Math.sin(f * 1.3) * sp;
    const L = [
      lamp(W(CANAL_AT[0] + 1.2, CANAL_AT[1] + 0.2, BZ + 1.6), rg, 0.4, 5.0, [1.0, 0.82, 0.62]),
      lamp(W(0.0, 2.9, -1.2), rg, 0.28, 5.0, [0.62, 0.92, 1.0]),
      lamp(W(COCH_AT[0], COCH_AT[1], BZ + 1.4), rg, 0.4, 3.6, [1.0, 0.62, 0.68]),
      lamp(W(0.2, 3.6, 3.4), rg, 0.3, 9, [0.55, 0.62, 1.0]),
      lamp(W(0.0, 0.9, -0.6), rg, 0.25, 3.6, [1.0, 0.8, 0.7]),
      lamp(W(-0.2, 6.2, -2.0), rg, 0.28, 5.2, [0.8, 0.62, 1.0]),
    ];
    feedRig(this.S, id, rg, t, EAR, [X0 - 0.4, 0, BZ - 0.3], [X1 + 0.4, CE, 3.6], L, 0.85, [this.ap]);
  }
}
