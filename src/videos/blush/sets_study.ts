// OWNER: agent a (sets). THE NATURALIST'S STUDY (local to STUDY, sets_layout STUDYD; shot 2, golden): a cosy, cluttered Victorian
// study at golden hour. Deep-green damask wallpaper over a dark wainscot, dark oak boards + a crimson patterned rug, a tall
// ARCHED WINDOW in the back wall behind-left (a real hole, a glazing cross, green velvet drapes tied back, a golden garden view)
// pouring the low amber sun in: long shafts + window pools raking toward camera-right; floor-to-ceiling BOOKSHELVES right of it
// (leather spines, no titles) with SPECIMEN JARS, a fossil + a shell, a big GLOBE on a stand, a BUTTERFLY case + an old MAP
// (invented coasts, no names) on the left wall over a cabinet with a stuffed owl, a FERN in a brass pot under the window, a FINCH
// in a brass birdcage hanging by the window, a brass telescope, a beamed ceiling. Behind the naturalist in C2book / C2lens: the
// window glow (screen-left) + the shelves (screen-right), SHARP. Generic: no portrait, no name plates, no titles or places.
// Light: its OWN shader rig: the frozen world sun only through the window aperture (+ the world shadow map), plum-brown shade,
// the oil lamp's warm pool on the desk (props owns the lamp itself), rig "study" (sets_trig).
import * as THREE from "three";
import { STUDY } from "./story";
import { STUDYD } from "./sets_layout";
import { Bat, TRS, V3 as v3, flat, wallX, wallZ, lset, imat, curtain, lump, Aperture, C3 } from "./sets_kit";
import * as PT from "./sets_paint";
import { trigAt, feedRig, lamp, light, mixBoard } from "./sets_trig";
import { NOINK } from "../bridge/ink";

const D = STUDYD, HW = D.halfW, BZ = D.backZ, FZ = D.frontZ, CY = D.ceilY, GOLD = "#d8a850";
/** the window in the back wall (behind-left): x0..x1, sill y0 .. arch top y1 */
export const SWIN = { x0: -1.75, x1: -0.4, y0: 0.95, y1: 2.95 };

export class StudyShell {
  root = new THREE.Group();
  private S = lset();
  private ap: Aperture; private viewM: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, b = new Bat(), c = new Bat();
    G.position.set(...STUDY);
    const M = {
      paint: imat(S, { spec: 25, specK: 0.15, rim: 0.05 }), wood: imat(S, { spec: 34, specK: 0.3, rim: 0.08 }), brass: imat(S, { spec: 70, specK: 0.95, rim: 0.3 }),
      glass: imat(S, { spec: 110, specK: 1.2, rim: 0.55 }), leaf: imat(S, { spec: 30, specK: 0.2, rim: 0.12 }),
      wall: imat(S, { map: PT.studyWallTex(), rep: [1, 1 / 3], rim: 0.03 }), floor: imat(S, { map: PT.studyFloorTex(), rep: [1, 1], spec: 40, specK: 0.3 }),
      velvet: imat(S, { rim: 0.25 }),
    };
    const W = SWIN, wc = (W.x0 + W.x1) / 2, ww = W.x1 - W.x0, arcY = W.y1 - ww / 2;
    // ---------------- shell: floor, walls (the back one holed for the window), ceiling + beams ----------------
    b.add(flat(-HW, BZ, HW, FZ, 0, 1, 1), M.floor);
    b.add(wallZ(-HW, HW, 0, CY, BZ, [[W.x0, W.x1, W.y0, W.y1]]), M.wall);
    { const sh = new THREE.Shape(); sh.moveTo(-ww / 2, 0); sh.lineTo(-ww / 2, ww / 2); sh.lineTo(ww / 2, ww / 2); sh.lineTo(ww / 2, 0); sh.absarc(0, 0, ww / 2, 0, Math.PI, false);
      b.add(new THREE.ShapeGeometry(sh, 20), M.wall, TRS(wc, arcY, BZ + 0.002)); }
    b.add(wallX(-HW, BZ, FZ, 0, CY), M.wall); b.add(wallX(HW, BZ, FZ, 0, CY), M.wall); b.add(wallZ(-HW, HW, 0, CY, FZ), M.wall);
    b.box(M.paint, -HW, CY, BZ, HW, CY + 0.1, FZ, "#e8dcc0");
    for (let z = BZ + 0.6; z < FZ; z += 1.3) b.box(M.wood, -HW, CY - 0.24, z - 0.1, HW, CY, z + 0.1, "#4a2614");
    b.box(M.wood, -HW, CY - 0.16, BZ, HW, CY, BZ + 0.12, "#5a3018");
    // ---------------- the WINDOW: deep reveal, arched head, a glazing cross, sill, the garden view, tied-back green drapes ----------------
    {
      const T = 0.28;
      c.box(M.wood, W.x0 - 0.06, W.y0 - 0.08, BZ - T, W.x1 + 0.06, W.y0, BZ + 0.12, "#6a3a1e");
      c.box(M.paint, W.x0 - 0.04, W.y0, BZ - T, W.x0, arcY, BZ, "#e8d8b8"); c.box(M.paint, W.x1, W.y0, BZ - T, W.x1 + 0.04, arcY, BZ, "#e8d8b8");
      c.add(new THREE.RingGeometry(ww / 2 - 0.01, ww / 2 + 0.09, 28, 1, 0, Math.PI), M.wood, TRS(wc, arcY, BZ + 0.012), "#6a3a1e");
      for (const sx of [-1, 1]) c.box(M.wood, sx < 0 ? W.x0 - 0.09 : W.x1, W.y0, BZ, sx < 0 ? W.x0 : W.x1 + 0.09, arcY, BZ + 0.03, "#6a3a1e");
      const gz = BZ - T + 0.05;
      c.box(M.wood, wc - 0.025, W.y0, gz - 0.02, wc + 0.025, W.y1 - 0.02, gz + 0.02, "#5a3018");
      for (const y of [W.y0 + 0.62, W.y0 + 1.25]) c.box(M.wood, W.x0, y - 0.022, gz - 0.02, W.x1, y + 0.022, gz + 0.02, "#5a3018");
      this.viewM = mixBoard(PT.studyViewTex(), PT.studyViewTex());
      const view = new THREE.Mesh(new THREE.PlaneGeometry(ww + 1.6, W.y1 - W.y0 + 1.4), this.viewM);
      view.position.set(wc, (W.y0 + W.y1) / 2, BZ - 1.2); view.layers.set(NOINK); view.frustumCulled = false; G.add(view);
      for (const sx of [-1, 1]) {
        const xe = sx < 0 ? W.x0 - 0.55 : W.x1 + 0.55, xo = sx < 0 ? W.x0 + 0.05 : W.x1 - 0.05, yt = 1.1, yT = W.y1 + 0.35;
        const g = curtain(Math.min(xe, xo), Math.max(xe, xo), 0.05, yT, BZ + 0.14, 0.06, 15, 3 + sx), p = g.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), u = (x - xe) / (xo - xe); const w = y >= yt ? 0.4 + 0.6 * Math.pow((y - yt) / (yT - yt), 0.7) : 0.4 + 0.2 * Math.pow((yt - y) / yt, 1.2); p.setX(i, xe + (xo - xe) * u * w); }
        g.computeVertexNormals();
        c.add(g, M.velvet, undefined, "#2e6a4a");
        c.torus(M.brass, 0.13, 0.018, TRS(xe + (xo - xe) * 0.2, yt, BZ + 0.18, 0, Math.PI / 2, 0, [1, 0.5, 1]), GOLD, Math.PI * 2, 8);
      }
      c.rod(M.brass, v3(W.x0 - 0.7, W.y1 + 0.38, BZ + 0.14), v3(W.x1 + 0.7, W.y1 + 0.38, BZ + 0.14), 0.022, 8, GOLD);
      for (const x of [W.x0 - 0.72, W.x1 + 0.72]) c.sph(M.brass, TRS(x, W.y1 + 0.38, BZ + 0.14, 0, 0, 0, 0.045), 10, GOLD);
    }
    // ---------------- the BOOKSHELVES right of the window (spines, jars, curios) ----------------
    const jar = (x: number, y: number, z: number, h: number, r: number, liquid: string, thing: string) => {
      c.cyl(M.glass, r, r, h, 16, TRS(x, y + h / 2, z), "#e8f4f0");
      c.cyl(M.paint, r * 0.92, r * 0.92, h * 0.72, 14, TRS(x, y + h * 0.37, z), liquid);
      c.add(lump(r * 0.55, r * 0.7, r * 0.5, Math.round(Math.abs(x) * 100) + 3, 0.2, 12, false), M.paint, TRS(x, y + h * 0.42, z + r * 0.3), thing);
      c.cyl(M.brass, r * 1.04, r * 1.04, h * 0.1, 16, TRS(x, y + h + 0.01, z), GOLD);
    };
    const books = (x: number, w: number, y: number, seed: number) => c.add(new THREE.PlaneGeometry(w, 0.4), imat(S, { map: PT.spinesTex(seed % 9), rep: [w, 1], rim: 0.04, self: [0.05, 0.04, 0.03] }), TRS(x + w / 2, y + 0.2, BZ + 0.25));
    const shelf = (x0: number, x1: number, rows: number[], seedBase: number, dressed: (row: number, x0: number, y: number) => boolean) => {
      const z = BZ, d = 0.36, top = rows[rows.length - 1] + 0.48;
      c.box(M.wood, x0 - 0.06, 0, z, x0, top, z + d, "#4a2614"); c.box(M.wood, x1, 0, z, x1 + 0.06, top, z + d, "#4a2614");
      c.box(M.wood, x0 - 0.08, top, z - 0.02, x1 + 0.08, top + 0.1, z + d + 0.04, "#5a3018");
      b.box(M.wood, x0, 0, z, x1, top, z + 0.02, "#2a160c");
      rows.forEach((y, i) => {
        c.box(M.wood, x0, y - 0.035, z, x1, y, z + d, "#5a3018"); c.box(M.brass, x0, y - 0.035, z + d - 0.005, x1, y - 0.025, z + d + 0.003, GOLD);
        if (dressed(i, x0, y)) return;
        for (let x = x0; x < x1 - 0.05; x += 0.9) books(x, Math.min(0.9, x1 - x), y, seedBase + i * 3 + Math.round(x * 7));
      });
    };
    const ROWS = [0.12, 0.6, 1.08, 1.56, 2.04, 2.52];
    shelf(-0.25, 1.55, ROWS, 1, (row, x0, y) => {
      if (row === 2) { jar(x0 + 0.22, y, BZ + 0.2, 0.3, 0.08, "#c8d87a", "#6a8a3a"); jar(x0 + 0.45, y, BZ + 0.2, 0.22, 0.07, "#f0b8a0", "#c86a5a"); jar(x0 + 0.68, y, BZ + 0.2, 0.34, 0.09, "#a8d8e8", "#3a6a8a"); books(x0 + 0.9, 0.9, y, 4); return true; }
      if (row === 4) {
        c.add(new THREE.TorusGeometry(0.1, 0.045, 10, 24, Math.PI * 1.6), M.paint, TRS(x0 + 0.3, y + 0.14, BZ + 0.2, 0, 0, 0.6), "#f0dcc0");
        c.sph(M.paint, TRS(x0 + 0.3, y + 0.14, BZ + 0.2, 0, 0, 0, [0.06, 0.06, 0.04]), 10, "#e8b890");
        c.add(lump(0.14, 0.08, 0.1, 9, 0.25, 12, true), M.paint, TRS(x0 + 0.62, y, BZ + 0.18), "#b8a888");
        books(x0 + 0.9, 0.9, y, 7); return true;
      }
      return false;
    });
    shelf(1.75, HW - 0.1, ROWS, 5, (row, x0, y) => { if (row === 1) { jar(x0 + 0.3, y, BZ + 0.2, 0.28, 0.09, "#e8c87a", "#8a6a2a"); jar(x0 + 0.6, y, BZ + 0.2, 0.36, 0.1, "#b8e0c8", "#4a8a5a"); jar(x0 + 0.92, y, BZ + 0.2, 0.24, 0.08, "#e8a8c0", "#a84a6a"); return true; } return false; });
    // ---------------- the LEFT WALL: a low cabinet + a stuffed owl, the MAP, the BUTTERFLY case ----------------
    {
      const x = -HW;
      c.box(M.wood, x, 0, -1.9, x + 0.5, 0.95, 0.4, "#4a2614"); c.box(M.wood, x, 0.95, -1.95, x + 0.55, 1.0, 0.45, "#5a3018");
      for (let k = 0; k < 3; k++) { c.box(M.wood, x + 0.5, 0.12, -1.8 + k * 0.75, x + 0.52, 0.85, -1.15 + k * 0.75, "#5a3018"); c.sph(M.brass, TRS(x + 0.53, 0.5, -1.48 + k * 0.75, 0, 0, 0, 0.025), 8, GOLD); }
      c.add(new THREE.PlaneGeometry(1.1, 0.8), imat(S, { map: PT.mapTex(), self: [0.1, 0.08, 0.06], rim: 0.03 }), TRS(x + 0.02, 1.85, -0.6, Math.PI / 2, 0, 0.02));
      for (const [dz, dy] of [[-0.5, 0.37], [0.5, 0.37], [-0.5, -0.37], [0.5, -0.37]]) c.sph(M.brass, TRS(x + 0.03, 1.85 + dy, -0.6 + dz, 0, 0, 0, 0.018), 6, "#c83a2a");
      c.box(M.wood, x, 1.42, -1.92, x + 0.08, 2.02, -1.22, "#3a1e10");
      c.add(new THREE.PlaneGeometry(0.62, 0.52), imat(S, { map: PT.butterflyTex(), self: [0.1, 0.1, 0.08], rim: 0.05 }), TRS(x + 0.085, 1.72, -1.57, Math.PI / 2));
      c.add(lump(0.13, 0.2, 0.12, 31, 0.08, 14, false), M.paint, TRS(x + 0.28, 1.2, 0.05), "#8a6a4a");
      for (const dz of [-0.05, 0.05]) { c.sph(M.paint, TRS(x + 0.39, 1.27, 0.05 + dz, 0, 0, 0, 0.035), 10, "#ffe08a"); c.sph(M.paint, TRS(x + 0.42, 1.27, 0.05 + dz, 0, 0, 0, 0.016), 8, "#1a1010"); }
      c.box(M.wood, x + 0.15, 0.995, -0.05, x + 0.42, 1.03, 0.15, "#3a1e10");
    }
    // ---------------- the GLOBE on a stand, a FERN in a brass pot under the window, a FINCH in a brass cage, a telescope ----------------
    {
      const gx = 1.45, gz = -1.25;
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; c.rod(M.wood, v3(gx + 0.28 * Math.cos(a), 0, gz + 0.28 * Math.sin(a)), v3(gx, 0.6, gz), 0.025, 6, "#4a2614"); }
      c.torus(M.brass, 0.33, 0.016, TRS(gx, 0.98, gz, 0.4, 0, 0.35), GOLD, Math.PI * 1.4, 8);
      c.sph(imat(S, { map: PT.mapTex(), rep: [2, 1], spec: 60, specK: 0.5, rim: 0.1 }), TRS(gx, 0.98, gz, 0.6, 0, 0.35, 0.3), 32, "#ffffff");
      c.cyl(M.brass, 0.05, 0.08, 0.1, 12, TRS(gx, 0.63, gz), GOLD);
      const fx = -1.08, fz = BZ + 0.55;
      c.cyl(M.wood, 0.17, 0.17, 0.03, 16, TRS(fx, 0.7, fz), "#4a2614"); c.rod(M.wood, v3(fx, 0, fz), v3(fx, 0.7, fz), 0.03, 8, "#4a2614");
      c.cyl(M.brass, 0.15, 0.11, 0.24, 18, TRS(fx, 0.84, fz), GOLD);
      for (let k = 0; k < 11; k++) {
        const a = (k / 11) * Math.PI * 2, L = 0.35 + 0.1 * Math.sin(k * 2.3), pts = [v3(fx, 0.94, fz), v3(fx + Math.cos(a) * L * 0.5, 1.12 + 0.05 * Math.sin(k), fz + Math.sin(a) * L * 0.5), v3(fx + Math.cos(a) * L, 0.98, fz + Math.sin(a) * L)];
        c.tube(M.leaf, pts, 0.02, 10, k % 2 ? "#4a9a4a" : "#3a8a3e", 4);
        const cv = new THREE.CatmullRomCurve3(pts);
        for (let j = 1; j < 6; j++) { const u = j / 6, p = cv.getPoint(u); c.add(new THREE.SphereGeometry(1, 8, 6), M.leaf, TRS(p.x, p.y, p.z, -a, 0, 0, [0.05 * (1 - u * 0.5), 0.012, 0.022]), "#58b058"); }
      }
      const bx = 0.52, by = 2.12, bz = BZ + 0.45;   // (qa) beside the hat, not on it (it read as an antenna)
      c.rod(M.brass, v3(bx, by + 0.42, bz), v3(bx, CY, bz), 0.008, 4, GOLD);
      c.cyl(M.brass, 0.18, 0.18, 0.03, 20, TRS(bx, by - 0.2, bz), GOLD); c.cyl(M.wood, 0.17, 0.17, 0.02, 20, TRS(bx, by - 0.19, bz), "#e8d8b8");
      for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; c.tube(M.brass, [v3(bx + 0.18 * Math.cos(a), by - 0.2, bz + 0.18 * Math.sin(a)), v3(bx + 0.18 * Math.cos(a), by + 0.12, bz + 0.18 * Math.sin(a)), v3(bx + 0.09 * Math.cos(a), by + 0.33, bz + 0.09 * Math.sin(a)), v3(bx, by + 0.4, bz)], 0.005, 12, GOLD, 4); }
      c.torus(M.brass, 0.18, 0.008, TRS(bx, by + 0.05, bz, 0, Math.PI / 2), GOLD, Math.PI * 2, 6); c.torus(M.brass, 0.04, 0.01, TRS(bx, by + 0.43, bz), GOLD, Math.PI * 2, 6);
      c.rod(M.wood, v3(bx - 0.15, by - 0.06, bz), v3(bx + 0.15, by - 0.06, bz), 0.008, 4, "#6a3a1e");
      c.add(lump(0.045, 0.04, 0.035, 5, 0.06, 10, false), M.paint, TRS(bx, by, bz + 0.02, 0, 0, 0.2), "#8a8a92");
      c.sph(M.paint, TRS(bx + 0.035, by + 0.035, bz + 0.02, 0, 0, 0, 0.026), 10, "#9a9aa4"); c.sph(M.paint, TRS(bx + 0.02, by, bz + 0.045, 0, 0, 0, [0.03, 0.022, 0.012]), 8, "#ff8a3a");
      c.add(new THREE.ConeGeometry(0.01, 0.025, 6), M.paint, TRS(bx + 0.065, by + 0.03, bz + 0.02, 0, 0, -Math.PI / 2), "#ff6a2a");
      c.sph(M.paint, TRS(bx + 0.048, by + 0.045, bz + 0.042, 0, 0, 0, 0.007), 6, "#101010");
      c.add(new THREE.ConeGeometry(0.02, 0.06, 6), M.paint, TRS(bx - 0.06, by - 0.015, bz + 0.02, 0, 0, Math.PI / 2 + 0.4), "#6a6a72");
      const tx = 2.55, tz = -0.6;
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.3; c.rod(M.wood, v3(tx + 0.3 * Math.cos(a), 0, tz + 0.3 * Math.sin(a)), v3(tx, 1.15, tz), 0.018, 6, "#4a2614"); }
      c.rod(M.brass, v3(tx - 0.35, 1.08, tz + 0.15), v3(tx + 0.4, 1.38, tz - 0.2), 0.05, 14, GOLD, 0.035);
    }
    c.add(new THREE.PlaneGeometry(2.6, 1.75), imat(S, { map: PT.studyRugTex(), rim: 0.04 }), TRS(0, 0.006, -0.2, 0, -Math.PI / 2), "#ffffff");
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
    this.ap = { c: v3(STUDY[0] + wc, STUDY[1] + (W.y0 + W.y1) / 2, STUDY[2] + BZ), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: ww / 2, hh: (W.y1 - W.y0) / 2, bays: 1, pier: 0, arch: true, cols: 2, rows: 3, bar: 0.024 };
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f, "study");
    this.root.visible = true;
    const P = (x: number, y: number, z: number): [number, number, number] => [STUDY[0] + x, STUDY[1] + y, STUDY[2] + z];
    (this.viewM.uniforms.tint.value as THREE.Vector3).set(rg.view[0] * rg.em * 1.05, rg.view[1] * rg.em, rg.view[2] * rg.em * 0.95);
    const L = [
      lamp(P(0.48, 1.05, 0.0), rg, 0.75, 1.6, [1, 0.8, 0.5]),                                              // the desk's oil lamp (props) pool
      lamp(P(0.48, 2.2, -0.2), rg, 0.18, 2.2, [1, 0.8, 0.55]),                                            // ... its glow on the ceiling + shelves
      light(P((SWIN.x0 + SWIN.x1) / 2, 1.9, BZ + 0.5), [rg.sun[0] * 0.07, rg.sun[1] * 0.06, rg.sun[2] * 0.05] as C3, 1, 2.4),   // the window's warm sky glow
      light(P(0.0, 1.6, 2.4), rg.fill, 1, 4.5),                                                          // a cool fill from the room's front
      light(P(1.2, 0.3, -0.4), [rg.sun[0] * 0.05, rg.sun[1] * 0.035, rg.sun[2] * 0.02] as C3, 1, 2.0),   // warm bounce off the sunlit rug
      lamp(P(2.4, 1.7, -1.6), rg, 0.15, 1.8, [1, 0.85, 0.65]),                                           // a little warmth on the right shelves
    ];
    feedRig(this.S, id, rg, t, STUDY, [-HW, 0, BZ], [HW, CY, FZ], L, 0.55, [this.ap], 0.3);
  }
}
