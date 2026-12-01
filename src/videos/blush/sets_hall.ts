// OWNER: agent a (sets). THE SCHOOL HALL (local to HALL, sets_layout HALLD; shots 1, 4, 5): a warm storybook school hall at golden
// hour. A raised honey-board STAGE (a panelled apron with a gold rail, footlights in little hoods, side steps) under a cream
// plaster PROSCENIUM with gold mouldings, a crimson-VELVET valance with a gold fringe + the house curtains TIED BACK with gold
// rope + tassels; plum masking legs in the wings; the hand-painted BACKDROP (three flats: a cheerful sky + rolling hills, the
// centre behind BEAN calm sky); a "TALENT SHOW" banner on a batten (big letters, centred, below the watermark band); a "next
// act" easel at stage-left with a big gold star (no text). The HOUSE: herringbone parquet, rows of primary-colour plastic
// school chairs (backs below HALLD.camY0, an aisle in the middle), a cream wall over a teal dado, WALL BARS + kids' paintings
// + a clock on the left wall, TALL ARCHED WINDOWS down the right wall (real holes, glazing bars, a golden view outside), a
// beamed ceiling with globe lamps, bunting strung across the hall.
// Light: its OWN shader rig (sets_kit imat): the frozen world sun reaches a surface ONLY through the right-wall window strip
// (analytic: 6 arched bays, glazing bars) and reads the world shadow map (uMapK 1): long window pools rake across the floor +
// up the stage, chairs + the cast throw LONG shadows toward screen-left; blue shade everywhere else; a soft follow-SPOT on BEAN;
// warm footlights. Rigs hall / peak (sets_trig).
import * as THREE from "three";
import { HALL, BEAN_L, BENCH_L, BENCH_W } from "./story";
import { rng } from "../bridge/paint";
import { HALLD } from "./sets_layout";
import { Bat, TRS, V3 as v3, flat, wallX, wallZ, lset, imat, curtain, uvPlane, Aperture, C3 } from "./sets_kit";
import * as PT from "./sets_paint";
import { trigAt, feedRig, lamp, light, setSpot, mixBoard } from "./sets_trig";
import { NOINK } from "../bridge/ink";

const D = HALLD, SY = D.stageY, AZ = D.stageZ, BZ = D.backZ, PZ = D.procZ, PW = D.procHW, PH = D.procH, WX = D.wallX, CY = D.ceilY;
const Z1 = D.hallZ1, GOLD = "#e8b84a", CREAM = "#f3e2bc";
/** the right-wall WINDOWS: 6 arched bays along z (centres z0 + i * pitch), w wide, sill y0 .. top y1 */
export const WIN = { z0: 1.8, pitch: 2.2, n: 6, w: 1.3, y0: 1.4, y1: 5.8 };
const winC = (i: number) => WIN.z0 + i * WIN.pitch;
const star5 = (R0: number, r0: number) => { const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + (k / 10) * Math.PI * 2, r = k % 2 ? r0 : R0; if (k === 0) sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); else sh.lineTo(Math.cos(a) * r, Math.sin(a) * r); } sh.closePath(); return sh; };

/** a tied-back drape: a velvet curtain from the edge xe (where it hangs) toward xo (its open edge), pinched to `pinch` of its
 *  width at the tie height yt (smooth), full at the top + flaring a little at the floor */
const drape = (xe: number, xo: number, y0: number, y1: number, z: number, yt: number, pinch: number, seed: number) => {
  const g = curtain(Math.min(xe, xo), Math.max(xe, xo), y0, y1, z, 0.11, 13, seed), p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), u = (x - xe) / (xo - xe);
    const above = (y - yt) / (y1 - yt), below = (yt - y) / (yt - y0);
    const w = y >= yt ? pinch + (1 - pinch) * Math.pow(Math.max(0, above), 0.7) : pinch + (0.55 - pinch) * Math.pow(Math.max(0, below), 1.3);
    p.setX(i, xe + (xo - xe) * u * w);
    p.setZ(i, p.getZ(i) + 0.06 * Math.sin(Math.PI * u) * (1 - Math.abs(y - yt) / (y1 - y0)));
  }
  g.computeVertexNormals();
  return g;
};

export class HallShell {
  root = new THREE.Group();
  private S = lset();
  private footM: THREE.ShaderMaterial; private viewM: THREE.ShaderMaterial;
  private ap: Aperture;
  constructor() {
    const G = this.root, S = this.S, b = new Bat(), c = new Bat(), R = rng(2701);
    G.position.set(...HALL);
    const M = {
      paint: imat(S, { spec: 25, specK: 0.15, rim: 0.05 }), wood: imat(S, { spec: 30, specK: 0.25, rim: 0.06 }), brass: imat(S, { spec: 70, specK: 0.9, rim: 0.3 }),
      metal: imat(S, { spec: 80, specK: 0.7, rim: 0.15 }), plastic: imat(S, { spec: 60, specK: 0.55, rim: 0.12 }), cloth: imat(S, { rim: 0.16 }),
      velvet: imat(S, { map: PT.velvetRedTex(), rep: [1, 1], rim: 0.3 }), plum: imat(S, { rim: 0.2 }),
      floor: imat(S, { map: PT.parquetTex(), rep: [0.5, 0.5], spec: 46, specK: 0.32 }), deck: imat(S, { map: PT.hqFloorTex(), rep: [0.8, 0.8], spec: 40, specK: 0.28 }),
      wall: imat(S, { map: PT.hallWallTex(), rep: [0.5, 0.25], rim: 0.03 }),
    };
    // ---------------- the HOUSE: floor, walls (right wall holed for the windows), back wall, ceiling + beams ----------------
    b.add(flat(-WX, AZ - 0.02, WX, Z1, 0, 1, 1), M.floor);
    const holes = Array.from({ length: WIN.n }, (_, i) => [winC(i) - WIN.w / 2, winC(i) + WIN.w / 2, WIN.y0, WIN.y1]);
    b.add(wallX(WX, BZ - 0.6, Z1, 0, CY, holes), M.wall);
    b.add(wallX(-WX, BZ - 0.6, Z1, 0, CY), M.wall);
    b.add(wallZ(-WX, WX, 0, CY, Z1), M.wall);
    b.box(M.paint, -WX, CY, BZ - 0.6, WX, CY + 0.12, Z1, "#e8d8b8");
    for (let z = 1.5; z < Z1; z += 2.4) b.box(M.wood, -WX, CY - 0.32, z - 0.14, WX, CY, z + 0.14, "#8a5630");                    // ceiling beams
    // the window REVEALS (a deep sill + jambs, a cream arch-head infill, white glazing bars) + the golden view outside
    {
      const T = 0.3, w = WIN.w, top = WIN.y1;
      for (let i = 0; i < WIN.n; i++) {
        const zc = winC(i), z0 = zc - w / 2, z1 = zc + w / 2;
        c.box(M.paint, WX - 0.02, WIN.y0 - 0.06, z0 - 0.05, WX + T, WIN.y0, z1 + 0.05, "#fff4dc");                               // sill
        c.box(M.paint, WX - 0.12, WIN.y0 - 0.12, z0 - 0.12, WX + 0.02, WIN.y0 - 0.04, z1 + 0.12, "#f8ecd0");                    // sill nose
        c.box(M.paint, WX, WIN.y0, z0 - 0.04, WX + T, top, z0, "#f3e2bc"); c.box(M.paint, WX, WIN.y0, z1, WX + T, top, z1 + 0.04, "#f3e2bc");
        const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(-w / 2, w / 2); sh.lineTo(w / 2, w / 2); sh.lineTo(w / 2, 0); sh.absarc(0, 0, w / 2, 0, Math.PI, false);
        b.add(new THREE.ShapeGeometry(sh, 16), M.wall, TRS(WX - 0.005, top - w / 2, zc, -Math.PI / 2), "#ffffff");               // arch-head infill
        c.add(new THREE.RingGeometry(w / 2, w / 2 + 0.1, 24, 1, 0, Math.PI), M.paint, TRS(WX - 0.012, top - w / 2, zc, -Math.PI / 2), "#fff4dc");
        for (let k = 1; k < 3; k++) c.box(M.paint, WX + T - 0.04, WIN.y0, z0 + (w * k) / 3 - 0.018, WX + T - 0.01, top - w / 2, z0 + (w * k) / 3 + 0.018, "#ffffff");
        for (let k = 1; k < 7; k++) { const y = WIN.y0 + ((top - w / 2 - WIN.y0) * k) / 6; c.box(M.paint, WX + T - 0.04, y - 0.018, z0, WX + T - 0.01, y + 0.018, z1, "#ffffff"); }
      }
      this.viewM = mixBoard(PT.hallViewTex(false), PT.hallViewTex(true));
      const view = new THREE.Mesh(uvPlane(WIN.n * WIN.pitch + 2, WIN.y1 - WIN.y0 + 2.4, 0, 2.35), this.viewM);
      view.position.set(WX + 1.6, (WIN.y0 + WIN.y1) / 2 + 0.2, (winC(0) + winC(WIN.n - 1)) / 2); view.rotation.y = -Math.PI / 2;
      view.layers.set(NOINK); view.frustumCulled = false; G.add(view);
    }
    // ---------------- the STAGE: deck, apron face (panelled, gold rail), side steps + a handrail ----------------
    {
      b.add(flat(-D.stageHW, BZ, D.stageHW, AZ, SY, 1, 1), M.deck);
      b.add(new THREE.PlaneGeometry(2 * D.stageHW, SY), imat(S, { map: PT.apronTex(), rep: [2, 1], rim: 0.05 }), TRS(0, SY / 2, AZ));
      b.box(M.wood, -D.stageHW, SY - 0.05, AZ - 0.02, D.stageHW, SY, AZ + 0.05, "#6a3a1e");                                     // the nosing
      c.box(M.brass, -D.stageHW, SY - 0.09, AZ + 0.05, D.stageHW, SY - 0.06, AZ + 0.075, GOLD);
      for (let k = 0; k < 4; k++) {                                                                                         // steps (house-right)
        const y = (SY * (k + 1)) / 4, z0 = AZ + 0.8 - k * 0.2;
        c.box(M.wood, 2.55, 0, AZ + 0.08, 3.35, y, z0, k % 2 ? "#9a5a30" : "#a8683a"); c.box(M.brass, 2.55, y - 0.02, z0 - 0.03, 3.35, y + 0.005, z0 + 0.005, GOLD);
      }
      c.rod(M.metal, v3(3.42, 0, AZ + 0.82), v3(3.42, 1.05, AZ + 0.82), 0.025, 8, "#c8c8d0"); c.rod(M.metal, v3(3.42, 1.05, AZ + 0.82), v3(3.42, SY + 0.95, AZ + 0.12), 0.025, 8, "#c8c8d0");
      c.rod(M.metal, v3(3.42, SY + 0.95, AZ + 0.12), v3(3.42, SY, AZ + 0.12), 0.025, 8, "#c8c8d0");
    }
    // ---------------- the FOOTLIGHTS: little black hoods along the apron with warm bulbs ----------------
    this.footM = imat(S, { em: [2.2, 1.5, 0.75] });
    for (let i = 0; i < 15; i++) {
      const x = -3.08 + i * 0.44;
      c.add(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 14, 1, false, 0, Math.PI), M.metal, TRS(x, SY + 0.02, AZ - 0.1, 0, 0, Math.PI / 2), "#7a1a2a"); c.box(M.brass, x - 0.075, SY, AZ - 0.17, x + 0.075, SY + 0.012, AZ - 0.03, GOLD);
      c.add(new THREE.SphereGeometry(0.042, 10, 6), this.footM, TRS(x, SY + 0.04, AZ - 0.13), "#ffffff");
    }
    // ---------------- the BACKDROP (three painted flats) + the dark wall behind + the top batten ----------------
    {
      const H = 4.2, Wt = 8.4, zb = BZ;
      const mk = (part: 0 | 1 | 2, x0: number, x1: number) => b.add(new THREE.PlaneGeometry(x1 - x0, H), imat(S, { map: PT.backdropFlat(part), rep: [1, 1], self: [0.1, 0.1, 0.12], rim: 0 }), TRS((x0 + x1) / 2, SY + H / 2, zb));
      mk(0, -Wt / 2, -Wt / 4); mk(1, -Wt / 4, Wt / 4); mk(2, Wt / 4, Wt / 2);
      b.box(M.plum, -D.stageHW - 0.5, 0, zb - 0.5, D.stageHW + 0.5, CY, zb - 0.04, "#2a1626");
      c.box(M.wood, -Wt / 2, SY + H, zb + 0.01, Wt / 2, SY + H + 0.08, zb + 0.06, "#6a3a1e");
    }
    // ---------------- the "TALENT SHOW" banner: hung across the proscenium front above the curtains (big letters, centred;
    // seen in the wide hall framings, never behind BEAN's head in the close-ups) ----------------
    {
      const z = PZ + 0.15 + 0.1, y = PH + 0.74, w = 3.0, h = (w * 244) / 1024;
      const bg = new THREE.PlaneGeometry(w, h, 16, 2), p = bg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.025 * Math.sin((p.getX(i) / w) * Math.PI * 3));
      bg.computeVertexNormals();
      c.add(bg, imat(S, { map: PT.bannerTex(), self: [0.24, 0.22, 0.2], rim: 0.04, cut: true }), TRS(0, y, z));
      for (const sx of [-1, 1]) { c.rod(M.cloth, v3(sx * (w / 2 - 0.08), y + h / 2 - 0.02, z), v3(sx * (w / 2 - 0.2), y + h / 2 + 0.3, z - 0.08), 0.008, 4, "#d8c8a0"); c.sph(M.brass, TRS(sx * (w / 2 - 0.2), y + h / 2 + 0.3, z - 0.08, 0, 0, 0, 0.03), 8, GOLD); }
    }
    // ---------------- the PROSCENIUM: cream plaster with gold mouldings, pilasters, a crest; the velvet valance + tied-back curtains ----------------
    {
      const T = 0.3, F = PZ + T / 2;
      b.add(wallZ(-WX, WX, 0, CY, F, [[-PW, PW, SY - 0.01, PH]]), imat(S, { col: CREAM, spec: 20, specK: 0.12, rim: 0.05 }));
      b.add(wallZ(-WX, WX, 0, CY, PZ - T / 2, [[-PW, PW, SY - 0.01, PH]]), M.plum, undefined, "#3a1a2a");
      c.box(M.paint, -PW - 0.02, SY, PZ - T / 2, -PW, PH, F, CREAM); c.box(M.paint, PW, SY, PZ - T / 2, PW + 0.02, PH, F, CREAM);
      c.box(M.paint, -PW, PH, PZ - T / 2, PW, PH + 0.02, F, CREAM);
      for (const sx of [-1, 1]) {
        const px = sx * (PW + 0.42);
        c.box(M.brass, sx > 0 ? PW : -PW - 0.1, SY, F, sx > 0 ? PW + 0.1 : -PW, PH + 0.1, F + 0.05, GOLD);                       // the gold bead round the opening
        c.box(M.paint, px - 0.24, 0, F, px + 0.24, PH + 0.3, F + 0.08, "#f8ecd0");                                                  // pilaster
        for (let k = 0; k < 3; k++) c.box(M.paint, px - 0.15 + k * 0.12, 0.3, F + 0.08, px - 0.11 + k * 0.12, PH + 0.2, F + 0.095, "#e2cc9c");   // flutes
        c.box(M.brass, px - 0.3, PH + 0.3, F, px + 0.3, PH + 0.44, F + 0.12, GOLD); c.box(M.brass, px - 0.28, 0, F, px + 0.28, 0.2, F + 0.11, GOLD);
      }
      c.box(M.brass, -PW - 0.1, PH + 0.1, F, PW + 0.1, PH + 0.2, F + 0.05, GOLD);
      c.torus(M.brass, 0.42, 0.05, TRS(0, PH + 1.78, F + 0.05), GOLD, Math.PI * 2, 8);
      c.add(new THREE.ExtrudeGeometry(star5(0.33, 0.14), { depth: 0.05, bevelEnabled: false }), M.brass, TRS(0, PH + 1.78, F + 0.03), GOLD);
      c.add(curtain(-PW - 0.05, PW + 0.05, PH - 0.62, PH + 0.02, PZ - 0.05, 0.12, 6.5, 2.2), M.velvet, undefined, "#ffffff");   // valance swag
      c.box(M.brass, -PW, PH - 0.66, PZ + 0.04, PW, PH - 0.6, PZ + 0.1, GOLD);                                                       // fringe band
      for (let i = 0; i < 64; i++) { const x = -PW + 0.05 + i * ((2 * PW - 0.1) / 63); c.rod(M.brass, v3(x, PH - 0.64, PZ + 0.07), v3(x, PH - 0.8, PZ + 0.07), 0.012, 4, GOLD); }
      for (const sx of [-1, 1]) {
        const xe = sx * (PW + 0.02), xo = sx * (PW - 1.5), tx = sx * (PW - 0.32), ty = SY + 1.25;
        c.add(drape(xe, xo, SY, PH - 0.3, PZ - 0.12, ty, 0.32, 5 + sx), M.velvet, undefined, "#ffffff");
        c.torus(M.brass, 0.27, 0.03, TRS(tx, ty, PZ - 0.06, 0, Math.PI / 2, 0, [1, 0.42, 1]), GOLD, Math.PI * 2, 8);       // the gold tie-back rope
        c.rod(M.brass, v3(tx - sx * 0.2, ty, PZ - 0.04), v3(sx * (PW + 0.02), ty + 0.05, PZ - 0.04), 0.022, 6, GOLD);
        c.add(new THREE.ConeGeometry(0.06, 0.26, 10), M.brass, TRS(tx - sx * 0.12, ty - 0.2, PZ + 0.02), GOLD);                 // tassel
        c.sph(M.brass, TRS(tx - sx * 0.12, ty - 0.06, PZ + 0.02, 0, 0, 0, 0.05), 10, GOLD);
      }
    }
    // ---------------- the WINGS: plum masking legs + a border + side walls (the camera never sees past the stage) ----------------
    for (const [z, inner] of [[-1.55, PW - 0.35], [-2.75, PW - 0.55]] as [number, number][]) for (const sx of [-1, 1]) {
      const x0 = sx > 0 ? inner : -D.stageHW - 0.4, x1 = sx > 0 ? D.stageHW + 0.4 : -inner;
      c.add(curtain(x0, x1, SY, PH + 0.6, z, 0.05, 11, z * 3 + sx), M.plum, undefined, "#4a2038");
    }
    c.add(curtain(-D.stageHW, D.stageHW, PH - 0.4, PH + 1.2, -1.0, 0.04, 9, 1.3), M.plum, undefined, "#4a2038");
    b.box(M.plum, -D.stageHW - 0.6, SY, BZ - 0.5, -D.stageHW - 0.4, CY, PZ - 0.15, "#2a1626"); b.box(M.plum, D.stageHW + 0.4, SY, BZ - 0.5, D.stageHW + 0.6, CY, PZ - 0.15, "#2a1626");
    b.box(M.plum, -D.stageHW - 0.6, PH + 1.2, BZ - 0.5, D.stageHW + 0.6, PH + 1.3, PZ - 0.15, "#1e1020");
    // ---------------- stage dressing: the "next act" easel (a gold star card, no text) beside the bench, two prop trunks ----------------
    {
      const ex = BENCH_L[0] - BENCH_W / 2 - 0.5, ez = BENCH_L[2] - 0.5;
      for (const [dx, dz] of [[-0.25, 0.12], [0.25, 0.12], [0, -0.22]] as [number, number][]) c.rod(M.wood, v3(ex + dx, SY, ez + dz), v3(ex, SY + 1.55, ez - 0.02), 0.022, 6, "#8a5630");
      c.box(M.wood, ex - 0.34, SY + 0.68, ez + 0.06, ex + 0.34, SY + 0.72, ez + 0.14, "#8a5630");
      c.box(M.paint, ex - 0.3, SY + 0.72, ez + 0.06, ex + 0.3, SY + 1.42, ez + 0.08, "#2a3a8a");
      c.add(new THREE.ShapeGeometry(star5(0.22, 0.09)), imat(S, { col: "#ffd040", self: [0.25, 0.2, 0.05], spec: 50, specK: 0.6 }), TRS(ex, SY + 1.07, ez + 0.085), "#ffffff");
      c.rbox(M.wood, 0.9, 0.5, 0.5, 0.04, TRS(-3.75, SY + 0.25, -2.25, 0.25), "#3a6aa8"); c.box(M.brass, -4.15, SY + 0.48, -2.45, -3.35, SY + 0.52, -2.05, GOLD);
      c.rbox(M.wood, 0.6, 0.35, 0.4, 0.03, TRS(3.6, SY + 0.175, -2.35, -0.3), "#c8442e");
    }
    // ---------------- the HOUSE: rows of plastic school chairs (aisle |x| < aisleHW) ----------------
    {
      const COLS = ["#ff7a2a", "#2a7ad8", "#e83a3a", "#ffc72a", "#3aa85a"];
      for (let row = 0; row < 7; row++) {
        const z = D.frontRowZ + row * 0.95, col = COLS[row % COLS.length];
        for (let i = 0; i < 7; i++) for (const sx of [-1, 1]) {
          const x = sx * (D.aisleHW + 0.3 + i * 0.56), m = TRS(x + (R() - 0.5) * 0.03, 0, z + (R() - 0.5) * 0.04, (R() - 0.5) * 0.08);
          const mm = (mx: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(m, mx);
          c.rbox(M.plastic, 0.42, 0.035, 0.4, 0.015, mm(TRS(0, 0.45, 0)), col);
          c.rbox(M.plastic, 0.42, 0.3, 0.03, 0.014, mm(TRS(0, 0.72, 0.2, 0, -0.12)), col);
          for (const [lx, lz] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]]) c.add(new THREE.CylinderGeometry(0.013, 0.013, 0.45, 6), M.metal, mm(TRS(lx, 0.225, lz)), "#c0c4cc");
          for (const lx of [-0.18, 0.18]) c.add(new THREE.CylinderGeometry(0.013, 0.013, 0.36, 6), M.metal, mm(TRS(lx, 0.62, 0.2, 0, -0.12)), "#c0c4cc");
        }
      }
    }
    // ---------------- the LEFT WALL: wall bars, kids' paintings, a clock, a folded basketball hoop ----------------
    {
      const x = -WX + 0.02;
      for (let k = 0; k < 6; k++) { const z = 1.6 + k * 0.62; c.box(M.wood, x, 0, z - 0.04, x + 0.1, 3.0, z + 0.04, "#b07a40"); }
      for (let j = 0; j < 14; j++) c.rod(M.wood, v3(x + 0.06, 0.2 + j * 0.2, 1.56), v3(x + 0.06, 0.2 + j * 0.2, 1.6 + 5 * 0.62 + 0.04), 0.02, 6, "#d8a060");
      for (let k = 0; k < 4; k++) c.add(new THREE.PlaneGeometry(0.62, 0.78), imat(S, { map: PT.kidArtTex(k), self: [0.12, 0.12, 0.12], rim: 0.03 }), TRS(x + 0.01, 1.95 + (k % 2) * 0.12, 6.0 + k * 0.85, Math.PI / 2, 0, (k - 1.5) * 0.04));
      c.add(new THREE.CircleGeometry(0.36, 40), imat(S, { map: PT.hallClockTex(), self: [0.15, 0.15, 0.15], spec: 60, specK: 0.4 }), TRS(x + 0.04, 4.6, 3.6, Math.PI / 2));
      c.torus(M.brass, 0.37, 0.04, TRS(x + 0.04, 4.6, 3.6, Math.PI / 2), "#d8283a", Math.PI * 2, 10);
      c.box(M.paint, x, 4.2, 9.4, x + 0.06, 5.4, 10.6, "#ffffff"); c.torus(M.metal, 0.22, 0.02, TRS(x + 0.3, 4.3, 10.0, 0, Math.PI / 2), "#e85a2a");
    }
    // ---------------- the ceiling: globe lamps on rods + BUNTING strung across the hall ----------------
    {
      const globeM = imat(S, { col: "#fff8e8", self: [0.5, 0.45, 0.35], rim: 0.2 });
      for (const z of [2.7, 7.5, 12.3]) for (const x of [-4, 0, 4]) { c.rod(M.metal, v3(x, CY - 0.3, z), v3(x, CY - 1.3, z), 0.012, 4, "#3a3a44"); c.sph(globeM, TRS(x, CY - 1.5, z, 0, 0, 0, 0.22), 16); }
      const BC = ["#e8403a", "#ffd23a", "#3a8ad8", "#58c05a", "#ff8ac0", "#ff9a3a"];
      for (const [z, yTop, sag] of [[1.3, 5.7, 0.55], [4.2, 5.9, 0.6], [7.3, 5.9, 0.6]] as [number, number, number][]) {
        const N = 34, pts: THREE.Vector3[] = [];
        for (let i = 0; i <= N; i++) { const u = i / N; pts.push(v3(-WX + 2 * WX * u, yTop - sag * 4 * u * (1 - u), z)); }
        c.tube(M.cloth, pts, 0.008, 60, "#f0e8d8", 4);
        for (let i = 1; i < N; i++) {
          const a = pts[i], bb = pts[i + 1], ang = Math.atan2(bb.y - a.y, bb.x - a.x);
          const tri = new THREE.BufferGeometry(); tri.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0.36, 0, 0, 0.18, -0.34, 0], 3)); tri.computeVertexNormals();
          c.add(tri, M.cloth, TRS(a.x, a.y, a.z, 0, 0, ang), BC[i % BC.length]);
        }
      }
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
    this.ap = { c: v3(HALL[0] + WX, HALL[1] + (WIN.y0 + WIN.y1) / 2, HALL[2] + (winC(0) + winC(WIN.n - 1)) / 2), n: v3(-1, 0, 0), u: v3(0, 0, 1), v: v3(0, 1, 0), hw: (WIN.n * WIN.pitch) / 2, hh: (WIN.y1 - WIN.y0) / 2, bays: WIN.n, pier: (WIN.pitch - WIN.w) / 2, arch: true, cols: 3, rows: 6, bar: 0.018 };
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f, "hall");
    this.root.visible = true;
    const W = (x: number, y: number, z: number): [number, number, number] => [HALL[0] + x, HALL[1] + y, HALL[2] + z];
    (this.footM.uniforms.uEm.value as THREE.Vector3).set(2.2 * rg.em, 1.5 * rg.em, 0.75 * rg.em);
    (this.viewM.uniforms.tint.value as THREE.Vector3).set(rg.view[0] * rg.em, rg.view[1] * rg.em, rg.view[2] * rg.em);
    this.viewM.uniforms.k.value = 0;
    const L = [
      lamp(W(0, SY + 0.35, AZ + 0.4), rg, 0.55, 2.4, [1, 0.82, 0.6]),                                    // the footlights' warm up-light
      lamp(W(-2.2, SY + 0.35, AZ + 0.4), rg, 0.4, 2.0, [1, 0.82, 0.6]), lamp(W(2.2, SY + 0.35, AZ + 0.4), rg, 0.4, 2.0, [1, 0.82, 0.6]),
      light(W(0, 3.0, 6.0), rg.fill, 1.0, 8.0),                                                         // the house's cool fill toward the stage
      light(W(4.5, 1.2, 3.0), [rg.sun[0] * 0.07, rg.sun[1] * 0.07, rg.sun[2] * 0.07] as C3, 1, 5.0),  // warm window bounce off the floor (house right)
      light(W(-2.0, SY + 1.4, -1.0), [rg.lamp[0] * 0.22, rg.lamp[1] * 0.16, rg.lamp[2] * 0.12] as C3, 1, 2.2),   // a soft warm wash on the acts' bench
      light(W(0, SY + 3.2, BZ + 0.9), [rg.au[0] * 0.7, rg.au[1] * 0.8, rg.au[2] * 1.0] as C3, 1, 4.5),             // the backdrop's cool top wash
      lamp(W(0, CY - 1.6, 7.5), rg, 0.18, 6.0, [1, 0.9, 0.75]),
    ];
    feedRig(this.S, id, rg, t, HALL, [-WX, 0, BZ - 0.6], [WX, CY, Z1], L, 0.45, [this.ap], 0.35);
    // the follow-SPOT on BEAN (from the lighting bar over the house: a soft warm pool on the deck round his feet)
    setSpot(this.S, v3(...W(BEAN_L[0] + 0.4, 6.4, 5.2)), v3(-0.4, SY + 0.9 - 6.4, BEAN_L[2] - 5.2), Math.cos(0.11), rg.spot);
  }
}
