// OWNER: agent a (sets). INSIDE BEAN'S HEAD (local to HEAD, sets_layout HEADD; shot 3, looks head -> alarm): a dollhouse section.
//   BRAIN HQ (top floor, HQ_FLOOR .. hqCeil): the cosy switchboard room re-dressed as the EMBARRASSMENT DEPT.: rosy neuron-sprig
//     wallpaper over a honey wainscot, boards + a round braided rug, a pink BRAIN-FOLD roof with exposed pipes + a cable tray,
//     two pendant lamps, the CALM / RED ALERT STATUS BOARD (big letters; cross-fades on hqAt.alarm, never a switch), an
//     "EMBARRASSMENT DEPT." brass plaque, a "DAYS CALM 0" counter, a blush-warning poster, a coat stand, a filing cabinet + a
//     plant, and the FRONT PANEL: a teal riveted bulkhead with the brass PORTHOLE (a clean round HOLE, PORT_D across, its rim
//     = drawLensFace's brass #b8862a): the camera flies through it. The SHAFT hole in the floor (hazard-striped lip, brass edge).
//   THE SKULL BAND (CHEEK_CEIL .. HQ_FLOOR): a layer-cake cross-section (dura, bone, spongy diploe, bone, membrane) on its cut
//     front face + lining the SHAFT (the tube + the camera ride pass down it: kept open).
//   THE CHEEK ROOM (floor 0 .. CHEEK_CEIL): warm fleshy pink capillary wallpaper, rosy glazed tiles, a deep round RECESS in the
//     back wall for interior's CHEEK WINDOW (a fleshy bevel + a warm backlight dish), oval alcove plates in the side walls behind
//     interior's EAR LAMPS, pipes along the ceiling + down the walls, two caged bulbs, a pressure gauge, a warning poster.
// Light: two OWN shader rigs (HQ: full head -> alarm; the cheek room: a softened alarm, so the window's own red flush reads),
// plus story-driven lights: the alarm beacon's rotating red key (hqAt.alarm), the cheek window's red spill (veinAt.flush + throb),
// the ear lamps' red spill (veinAt.ears). Keeps the porthole axis, the shaft and the cheek room camera space EMPTY.
import * as THREE from "three";
import { HEAD, HQ_FLOOR, HQ_BACK, CHEEK_CEIL, PORT_L, PORT_D, SHAFT_L, SHAFT_W, SHAFT_D, CHEEKWIN_L, CHEEKWIN_D, EARL_L, EARR_L, EAR_H, ALARM_L, EYES_L, EYES_W, EYES_H, hqAt, veinAt } from "./story";
import { HEADD } from "./sets_layout";
import { Bat, TRS, V3 as v3, flat, wallX, wallZ, lset, imat, lump, shapeWall, ellPts, rectPts, funnel, mixRec, C3, LSet } from "./sets_kit";
import * as PT from "./sets_paint";
import * as BT from "./sets_btex";
import { trigAt, feedRig, lamp, light, mixBoard, TRIGS, TRig, cl } from "./sets_trig";
import { NOINK } from "../bridge/ink";

const D = HEADD, HW = D.halfW, FL = HQ_FLOOR, BZ = HQ_BACK, FZ = PORT_L[2], CE = D.hqCeil, CC = CHEEK_CEIL, CBZ = D.cheekBack, CFZ = 3.6;
const SX0 = SHAFT_L[0] - SHAFT_W / 2, SX1 = SHAFT_L[0] + SHAFT_W / 2, SZ0 = SHAFT_L[2] - SHAFT_D / 2, SZ1 = SHAFT_L[2] + SHAFT_D / 2;
const BRASS = "#b8862a", GOLD = "#e8b84a", BAND_Z = 2.6;
/** the STATUS BOARD centre + size (back wall, right of centre: below the watermark band in C3hq) */
export const STATUS_L: [number, number, number] = [0.35, FL + 2.0, BZ + 0.03];
export const STATUS_W = 1.4, STATUS_H = 0.47;

/** four flats round a rectangular hole (x0..x1, z0..z1 outer; the shaft hole inside) at height y */
const holedFlat = (b: Bat, m: THREE.Material, x0: number, x1: number, z0: number, z1: number, y: number, col?: string) => {
  b.add(flat(x0, z0, SX0, z1, y), m, undefined, col); b.add(flat(SX1, z0, x1, z1, y), m, undefined, col);
  b.add(flat(SX0, z0, SX1, SZ0, y), m, undefined, col); b.add(flat(SX0, SZ1, SX1, z1, y), m, undefined, col);
};

export class HeadShell {
  root = new THREE.Group();
  private S = lset(); private Sc = lset();
  private stat: THREE.ShaderMaterial; private pend: { g: THREE.Group; ph: number }[] = []; private pendEm: THREE.ShaderMaterial; private bulbEm: THREE.ShaderMaterial; private dishM: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, Sc = this.Sc, b = new Bat(), c = new Bat();
    G.position.set(...HEAD);
    const pal = (L: LSet) => ({
      paint: imat(L, { spec: 25, specK: 0.15, rim: 0.05 }), wood: imat(L, { spec: 30, specK: 0.25, rim: 0.08 }), brass: imat(L, { spec: 70, specK: 0.95, rim: 0.3 }),
      metal: imat(L, { spec: 80, specK: 0.7, rim: 0.15 }), cloth: imat(L, { rim: 0.16 }), flesh: imat(L, { spec: 50, specK: 0.35, rim: 0.25 }),
    });
    const P = pal(S), Q = pal(Sc);
    // =============================================== BRAIN HQ ===============================================
    {
      const wallM = imat(S, { map: PT.hqWallTex(), rep: [1, 1 / 3], rim: 0.04 }), floorM = imat(S, { map: PT.hqFloorTex(), rep: [1, 1], spec: 40, specK: 0.3 });
      const up = TRS(0, FL, 0);
      holedFlat(b, floorM, -HW, HW, BZ, FZ, FL + 0.004);
      b.add(wallZ(-HW, HW, 0, CE - FL, BZ), wallM, up);
      b.add(wallX(-HW, BZ, FZ, 0, CE - FL), wallM, up); b.add(wallX(HW, BZ, FZ, 0, CE - FL), wallM, up);
      b.add(flat(-HW, BZ, HW, FZ, CE), P.paint, undefined, "#ffb8c8");
      b.box(P.paint, -HW, FL, BZ, HW, FL + 0.1, BZ + 0.03, "#6a3c1a"); b.box(P.paint, -HW, FL + 2.55, BZ, HW, FL + 2.6, BZ + 0.025, "#6a3c1a");
      // the SHAFT lip: a brass edge + a hazard-striped border round the hole
      const hz = imat(S, { map: BT.hazardTex(), rep: [2, 1], rim: 0.05, self: [0.06, 0.06, 0.06] }), lip = 0.16;
      b.add(flat(SX0 - lip, SZ0 - lip, SX1 + lip, SZ0, FL + 0.008), hz); b.add(flat(SX0 - lip, SZ1, SX1 + lip, SZ1 + lip, FL + 0.008), hz);
      b.add(flat(SX0 - lip, SZ0, SX0, SZ1, FL + 0.008), hz); b.add(flat(SX1, SZ0, SX1 + lip, SZ1, FL + 0.008), hz);
      for (const [x0, z0, x1, z1] of [[SX0, SZ0, SX1, SZ0 + 0.03], [SX0, SZ1 - 0.03, SX1, SZ1], [SX0, SZ0, SX0 + 0.03, SZ1], [SX1 - 0.03, SZ0, SX1, SZ1]]) c.box(P.brass, x0, FL - 0.12, z0, x1, FL + 0.02, z1, GOLD);
      // the pink BRAIN-FOLD roof: lumps on top, fold lumps along the front edge, exposed pipes + a cable tray inside
      for (let i = 0; i < 16; i++) c.add(new THREE.SphereGeometry(0.42 + (i % 3) * 0.06, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), P.flesh, TRS(-3.3 + (i % 8) * 0.95, CE + 0.08, -2.2 + Math.floor(i / 8) * 2.4 + ((i * 37) % 5) * 0.12, 0, 0, 0, [1.25, 0.6, 1.1]), "#f8a8bc");
      for (let i = 0; i < 9; i++) c.add(new THREE.SphereGeometry(0.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), P.flesh, TRS(-3.5 + i * 0.88, CE + 0.05, FZ + 0.05, 0, Math.PI / 2, 0, [1.2, 1, 0.5]), "#f6b4c4");
      b.box(P.paint, -HW - 0.1, CE, BZ - 0.1, HW + 0.1, CE + 0.1, FZ + 0.12, "#e898a8");
      for (const [z, y, r, col] of [[-2.5, CE - 0.14, 0.05, "#e8b040"], [-1.9, CE - 0.22, 0.07, "#3ab0c8"], [0.6, CE - 0.12, 0.045, "#e8503a"], [1.4, CE - 0.18, 0.055, "#8ad870"]] as [number, number, number, string][]) {
        c.rod(P.brass, v3(-HW, y, z), v3(HW, y, z), r, 8, col);
        for (let x = -HW + 0.5; x < HW; x += 0.9) c.rod(P.metal, v3(x, y, z), v3(x, CE, z), 0.012, 4, "#6a6a72");
      }
      c.box(P.paint, -HW, CE - 0.3, -1.3, HW, CE - 0.26, -1.05, "#5a5a66");
      for (let i = 0; i < 5; i++) c.rod(P.metal, v3(-HW, CE - 0.24 + 0.012 * (i % 2), -1.27 + i * 0.05), v3(HW, CE - 0.24 + 0.012 * ((i + 1) % 2), -1.27 + i * 0.05), 0.02, 5, ["#e8302a", "#2a78b8", "#ffd23a", "#58d27a", "#b07ad8"][i]);
      // the round braided rug under the operator's desk
      for (const [r, col, dy] of [[1.15, "#c83a5a", 0.012], [0.98, "#f6e0c8", 0.014], [0.9, "#e85a7a", 0.016], [0.56, "#f6e0c8", 0.018], [0.5, "#d84a6a", 0.02]] as [number, string, number][])
        c.add(new THREE.CircleGeometry(r, 48), P.paint, TRS(-0.6, FL + dy, -1.2, 0, -Math.PI / 2, 0, [1, 0.8, 1]), col);
      // the STATUS BOARD: CALM -> RED ALERT (an emissive cross-fade) in a brass frame
      this.stat = mixBoard(PT.statusTex(false), PT.statusTex(true), true);
      const sb = new THREE.Mesh(new THREE.PlaneGeometry(STATUS_W, STATUS_H), this.stat); sb.position.set(...STATUS_L); sb.position.z += 0.012; sb.layers.set(NOINK); sb.frustumCulled = false; G.add(sb);
      c.box(P.brass, STATUS_L[0] - STATUS_W / 2 - 0.05, STATUS_L[1] - STATUS_H / 2 - 0.05, BZ, STATUS_L[0] + STATUS_W / 2 + 0.05, STATUS_L[1] + STATUS_H / 2 + 0.05, BZ + 0.035, BRASS);
      for (const sx of [-1, 1]) c.rod(P.metal, v3(STATUS_L[0] + sx * (STATUS_W / 2 - 0.1), STATUS_L[1] + STATUS_H / 2 + 0.05, BZ + 0.02), v3(STATUS_L[0] + sx * (STATUS_W / 2 - 0.3), CE, BZ + 0.02), 0.008, 4, "#3a3a44");
      // the DEPT. plaque (back-right, high), the DAYS CALM counter + a warning poster (back-right, low), a coat stand + a plant (left)
      c.add(new THREE.PlaneGeometry(1.3, 1.3 * 226 / 1024), imat(S, { map: PT.deptTex(), self: [0.16, 0.14, 0.12], rim: 0.05, cut: true, spec: 60, specK: 0.5 }), TRS(0.32, FL + 2.55, BZ + 0.04));   // (qa) moved over the status board, inside the C3hq frame (was cut at the right edge)
      c.add(new THREE.PlaneGeometry(0.8, 0.625), imat(S, { map: PT.daysTex(), self: [0.14, 0.14, 0.14], rim: 0.04 }), TRS(2.65, FL + 1.75, BZ + 0.03));
      c.add(new THREE.PlaneGeometry(0.5, 0.667), imat(S, { map: PT.warnTex(), self: [0.12, 0.12, 0.12], rim: 0.04 }), TRS(3.45, FL + 1.55, BZ + 0.03));
      const cx = -3.2, cz = 1.4;
      c.rod(P.wood, v3(cx, FL, cz), v3(cx, FL + 1.8, cz), 0.03, 8, "#6a3a1e");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; c.rod(P.wood, v3(cx, FL + 0.02, cz), v3(cx + 0.28 * Math.cos(a), FL, cz + 0.28 * Math.sin(a)), 0.02, 6, "#6a3a1e"); c.rod(P.wood, v3(cx, FL + 1.7, cz), v3(cx + 0.18 * Math.cos(a + 0.5), FL + 1.78, cz + 0.18 * Math.sin(a + 0.5)), 0.015, 6, "#6a3a1e"); }
      c.add(lump(0.22, 0.4, 0.14, 21, 0.1, 12, false), P.cloth, TRS(cx + 0.12, FL + 1.42, cz + 0.05), "#e85a7a");                    // a scarf on the stand
      c.box(P.metal, -3.85, FL, -2.95, -3.25, FL + 1.3, -2.35, "#7d8c86");
      for (let i = 0; i < 4; i++) { c.rbox(P.metal, 0.5, 0.26, 0.02, 0.01, TRS(-3.55, FL + 0.2 + i * 0.3, -2.34), "#93a39c"); c.rbox(P.brass, 0.12, 0.03, 0.03, 0.01, TRS(-3.55, FL + 0.27 + i * 0.3, -2.32), "#e8c060"); }
      c.cyl(P.paint, 0.12, 0.09, 0.18, 14, TRS(-3.55, FL + 1.39, -2.65), "#e87a3a"); c.add(lump(0.2, 0.28, 0.2, 13, 0.15, 12, true), P.paint, TRS(-3.55, FL + 1.46, -2.65), "#4aa86a");
      // pendant lamps (sway)
      this.pendEm = imat(S, { em: [2.2, 1.7, 0.9] });
      [[-1.3, -1.0, 0.2], [1.6, 0.9, 2.6]].forEach(([x, z, ph]) => {
        const g = new THREE.Group(); g.position.set(x, CE, z); G.add(g); this.pend.push({ g, ph });
        const pb = new Bat();
        pb.rod(P.metal, v3(0, 0, 0), v3(0, -0.4, 0), 0.006, 4, "#6a6a72");
        pb.lathe(P.paint, [[0.001, 0], [0.07, 0], [0.15, -0.1], [0.16, -0.12], [0.14, -0.11], [0.001, -0.015]], TRS(0, -0.4, 0), 20, "#c83a6a");
        pb.sph(this.pendEm, TRS(0, -0.47, 0, 0, 0, 0, 0.045), 10);
        pb.build(g, true);
      });
      // ---- the FRONT PANEL: a teal riveted bulkhead (both faces) with the round PORTHOLE hole + its brass rim ----
      const R0 = PORT_D / 2, pc = PORT_L, hole = ellPts(pc[0], pc[1], R0, R0, 64), T = 0.1;
      b.add(shapeWall(rectPts(-HW, HW, FL, CE), [hole], (u, v) => v3(u, v, FZ)), wallM);
      b.add(shapeWall(rectPts(-HW - 0.05, HW + 0.05, FL, CE + 0.1), [hole], (u, v) => v3(u, v, FZ + T)), imat(S, { col: "#3a8a8a", spec: 40, specK: 0.35, rim: 0.08 }));
      b.add(funnel(hole, hole, FZ, FZ + T, (u, v, d) => v3(u, v, d)), P.brass, undefined, BRASS);
      c.torus(P.brass, R0 + 0.06, 0.065, TRS(pc[0], pc[1], FZ + T + 0.01), BRASS, Math.PI * 2, 14);
      c.torus(P.brass, R0 + 0.05, 0.04, TRS(pc[0], pc[1], FZ - 0.01), BRASS, Math.PI * 2, 10);
      for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; c.sph(P.brass, TRS(pc[0] + Math.cos(a) * (R0 + 0.2), pc[1] + Math.sin(a) * (R0 + 0.2), FZ + T + 0.01, 0, 0, 0, 0.028), 8, GOLD); }
      for (let x = -HW + 0.25; x < HW; x += 0.5) for (const y of [FL + 0.15, CE - 0.1]) c.sph(P.metal, TRS(x, y, FZ + T + 0.005, 0, 0, 0, 0.022), 6, "#6ac0c0");
      for (const x of [-2.6, -1.3, 1.3, 2.6]) c.box(P.metal, x - 0.02, FL, FZ + T, x + 0.02, CE, FZ + T + 0.03, "#2a6a6a");
    }
    // =============================================== THE SKULL BAND ===============================================
    {
      const st = imat(Sc, { map: PT.strataTex(), rep: [1, 1 / 1.4], rim: 0.06 }), h = FL - CC;
      const bone = imat(Sc, { col: "#f6ead2", spec: 30, specK: 0.2, rim: 0.08 });
      // the band body (four boxes round the shaft), its layer-cake cut face at the front, the shaft lined with the cake
      for (const [x0, z0, x1, z1] of [[-HW, BZ, SX0, BAND_Z], [SX1, BZ, HW, BAND_Z], [SX0, BZ, SX1, SZ0], [SX0, SZ1, SX1, BAND_Z]]) b.box(bone, x0, CC, z0, x1, FL, z1, "#f6ead2");
      const flipV = (g: THREE.BufferGeometry) => g;
      b.add(flipV(new THREE.PlaneGeometry(2 * HW, h)), st, TRS(0, CC + h / 2, BAND_Z + 0.004));
      b.add(new THREE.PlaneGeometry(SHAFT_W, h), st, TRS(SHAFT_L[0], CC + h / 2, SZ0 + 0.004));
      b.add(new THREE.PlaneGeometry(SHAFT_W, h), st, TRS(SHAFT_L[0], CC + h / 2, SZ1 - 0.004, Math.PI));
      b.add(new THREE.PlaneGeometry(SHAFT_D, h), st, TRS(SX0 + 0.004, CC + h / 2, SHAFT_L[2], Math.PI / 2));
      b.add(new THREE.PlaneGeometry(SHAFT_D, h), st, TRS(SX1 - 0.004, CC + h / 2, SHAFT_L[2], -Math.PI / 2));
      for (const y of [CC + 0.02, FL - 0.14]) for (const [x0, z0, x1, z1] of [[SX0 - 0.04, SZ0 - 0.04, SX1 + 0.04, SZ0], [SX0 - 0.04, SZ1, SX1 + 0.04, SZ1 + 0.04], [SX0 - 0.04, SZ0, SX0, SZ1], [SX1, SZ0, SX1 + 0.04, SZ1]]) c.box(Q.brass, x0, y - 0.03, z0, x1, y + 0.03, z1, GOLD);
      // the HQ front ledge (z FZ+T .. BAND_Z) + the dollhouse rind beside HQ
      b.box(bone, -HW - 0.1, FL - 0.02, FZ + 0.1, HW + 0.1, FL + 0.02, BAND_Z, "#f6ead2");
      for (const sx of [-1, 1]) b.box(Q.flesh, sx < 0 ? -HW - 1.6 : HW, CC - 0.2, BZ - 0.2, sx < 0 ? -HW : HW + 1.6, CE + 0.4, BAND_Z, "#f0a8b0");
    }
    // =============================================== THE CHEEK ROOM ===============================================
    {
      const wall = imat(Sc, { map: BT.capWallTex(), rep: [1 / 1.6, 1 / 1.6], rim: 0.06, spec: 30, specK: 0.15 }), tile = imat(Sc, { map: PT.cheekTileTex(), rep: [1, 1], spec: 60, specK: 0.45 });
      const wc = CHEEKWIN_L, Rw = CHEEKWIN_D / 2, recR = Rw + 0.12, dz = 0.38;
      // (qa B) a COOL mauve tint on the walls + tiles (vertex colour): the window, its spill and the ear lamps are the only reds
      const WT = "#c4b8e8", TT = "#d2c2ea";
      b.add(flat(-HW, CBZ, HW, CFZ, 0.002), tile, undefined, TT);
      b.add(shapeWall(rectPts(-HW, HW, 0, CC), [ellPts(wc[0], wc[1], recR, recR, 72)], (u, v) => v3(u, v, CBZ)), wall, undefined, WT);
      b.add(wallX(-HW, CBZ, CFZ, 0, CC), wall, undefined, WT); b.add(wallX(HW, CBZ, CFZ, 0, CC), wall, undefined, WT); b.add(wallZ(-HW, HW, 0, CC, CFZ), wall, undefined, WT);
      holedFlat(b, imat(Sc, { col: "#f0b0b8", rim: 0.05 }), -HW, HW, CBZ, CFZ, CC - 0.004);
      // the window RECESS: a fleshy bevel funnel into the wall + a warm backlight dish (interior's window membrane sits in front)
      const ra = ellPts(wc[0], wc[1], recR, recR, 72), rb = ellPts(wc[0], wc[1], Rw - 0.02, Rw - 0.02, 72);
      b.add(funnel(ra, rb, CBZ, CBZ - dz, (u, v, d) => v3(u, v, d)), Q.flesh, undefined, "#e88a96");
      this.dishM = imat(Sc, { col: "#ffc8b0", self: [0.5, 0.32, 0.28], rim: 0 });
      b.add(new THREE.CircleGeometry(Rw + 0.02, 72), this.dishM, TRS(wc[0], wc[1], CBZ - dz - 0.005), "#ffffff");
      c.torus(Q.flesh, recR + 0.04, 0.09, TRS(wc[0], wc[1], CBZ + 0.02), "#f2a0aa", Math.PI * 2, 14);
      // the EAR LAMP alcoves: oval plates with rivets on the side walls (interior's lamps stand in front)
      for (const E of [EARL_L, EARR_L]) {
        const sx = Math.sign(E[0]), x = sx * HW - sx * 0.02, ry = EAR_H / 2 + 0.22, rz = EAR_H * 0.38 + 0.2;
        c.add(new THREE.CircleGeometry(1, 48), Q.paint, TRS(x, E[1], E[2], -sx * Math.PI / 2, 0, 0, [rz, ry, 1]), "#7a3a4a");
        c.add(new THREE.TorusGeometry(1, 0.05, 8, 48), Q.metal, TRS(x - sx * 0.02, E[1], E[2], -sx * Math.PI / 2, 0, 0, [rz, ry, 1]), "#d8d0d8");
        for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; c.sph(Q.metal, TRS(x - sx * 0.04, E[1] + Math.sin(a) * (ry - 0.12), E[2] + Math.cos(a) * (rz - 0.12), 0, 0, 0, 0.025), 6, "#f0e8f0"); }
      }
      // pipes along the ceiling + down the side walls (fleshy pink + brass bands), a pressure gauge, a warning poster
      for (const [z, r, col] of [[-2.55, 0.09, "#d84a5a"], [-2.2, 0.06, "#e8b040"], [1.8, 0.08, "#c84a6a"]] as [number, number, string][]) {
        c.rod(Q.flesh, v3(-HW, CC - 0.2, z), v3(HW, CC - 0.2, z), r, 12, col);
        for (let x = -HW + 0.6; x < HW; x += 1.2) c.torus(Q.brass, r + 0.012, 0.014, TRS(x, CC - 0.2, z, Math.PI / 2), GOLD, Math.PI * 2, 6);
      }
      for (const sx of [-1, 1]) { c.rod(Q.flesh, v3(sx * (HW - 0.12), 0, -2.7), v3(sx * (HW - 0.12), CC, -2.7), 0.08, 12, "#d84a5a"); c.rod(Q.flesh, v3(sx * (HW - 0.12), 0, 0.6), v3(sx * (HW - 0.12), CC, 0.6), 0.06, 12, "#c84a6a"); }
      c.cyl(Q.brass, 0.2, 0.2, 0.06, 24, TRS(HW - 0.05, 3.7, 0.0, 0, 0, Math.PI / 2), GOLD);
      c.add(new THREE.CircleGeometry(0.17, 32), imat(Sc, { map: BT.gaugeFaceTex(1), self: [0.15, 0.15, 0.15], rim: 0.05 }), TRS(HW - 0.085, 3.7, 0.0, -Math.PI / 2));
      c.add(new THREE.PlaneGeometry(0.6, 0.8), imat(Sc, { map: PT.warnTex(), self: [0.12, 0.12, 0.12], rim: 0.04 }), TRS(-HW + 0.02, 2.4, 1.3, Math.PI / 2));
      // two caged bulbs on the ceiling
      this.bulbEm = imat(Sc, { em: [2.0, 1.5, 0.9] });
      for (const x of [-1.8, 1.8]) {
        c.cyl(Q.metal, 0.09, 0.09, 0.05, 12, TRS(x, CC - 0.03, 0.8), "#4a4a54"); c.sph(this.bulbEm, TRS(x, CC - 0.16, 0.8, 0, 0, 0, 0.07), 12);
        for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; c.tube(Q.metal, [v3(x + 0.09 * Math.cos(a), CC - 0.05, 0.8 + 0.09 * Math.sin(a)), v3(x + 0.12 * Math.cos(a), CC - 0.16, 0.8 + 0.12 * Math.sin(a)), v3(x, CC - 0.27, 0.8)], 0.006, 8, "#4a4a54", 4); }
      }
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
    void EYES_L; void EYES_W; void EYES_H;
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f, "head"), hq = hqAt(id, t), vn = veinAt(id, t);
    this.root.visible = true;
    const H = (x: number, y: number, z: number): [number, number, number] => [HEAD[0] + x, HEAD[1] + y, HEAD[2] + z];
    // ---- HQ: the status board cross-fades with the alarm (never a switch), pendants sway, the beacon's rotating red key ----
    this.stat.uniforms.k.value = cl(hq.alarm);
    (this.stat.uniforms.tint.value as THREE.Vector3).set(1.15, 1.15, 1.15);
    this.pend.forEach(({ g, ph }) => { g.rotation.z = 0.05 * Math.sin(t * 1.1 + ph) + 0.04 * hq.alarm * Math.sin(t * 6 + ph); g.rotation.x = 0.03 * Math.sin(t * 0.9 + ph * 2); });
    (this.pendEm.uniforms.uEm.value as THREE.Vector3).set(2.2 * rg.em, 1.7 * rg.em * (1 - 0.4 * rg.alarm), 0.9 * rg.em * (1 - 0.6 * rg.alarm));
    const ba = t * 2 * Math.PI * 1.1, bk = hq.alarm, bp = H(ALARM_L[0] + 0.9 * Math.cos(ba), ALARM_L[1] - 0.3, ALARM_L[2] + 0.9 * Math.sin(ba) + 0.4);
    const L = [
      lamp(H(-1.3, CE - 0.6, -1.0), rg, 0.95, 3.6, [1, 0.88, 0.62]), lamp(H(1.6, CE - 0.6, 0.9), rg, 0.85, 3.4, [1, 0.88, 0.62]),
      light(H(0.2, FL + 2.0, 2.0), rg.fill, 1.2, 6.5),
      light(H(-0.5, FL + 1.1, -0.8), [rg.lamp[0] * 0.3, rg.lamp[1] * 0.22, rg.lamp[2] * 0.14] as C3, 1, 2.4),                 // the operator's desk glow
      light(bp, [2.4 * bk, 0.22 * bk, 0.2 * bk], 1, 4.2),                                                                         // the alarm beacon's sweeping red key
      light(H(STATUS_L[0], STATUS_L[1] - 0.2, STATUS_L[2] + 0.5), [0.25 + 0.9 * bk, 0.9 - 0.75 * bk, 0.45 - 0.3 * bk], 0.5, 1.8),  // the status board's own spill (green -> red)
    ];
    feedRig(this.S, id, rg, t, HEAD, [-HW, FL, BZ], [HW, CE, FZ], L, 0.55, [], 0.3);
    // ---- the CHEEK ROOM: a softened alarm (the window's own red flush must read) + the window + ear lamp spills ----
    // (qa B) the cheek room stays COOL (lilac-blue shade + fill): only the window, its spill and the ear lamps are red, so the reds read
    const rc0 = mixRec(rg, TRIGS.head as TRig, 0.92), rc: TRig = { ...rc0, sun: [rc0.sun[0] * 0.3, rc0.sun[1] * 0.3, rc0.sun[2] * 0.3], au: [0.3, 0.32, 0.66], fill: [0.17, 0.2, 0.42] }, fl = vn.flush, th = 0.5 + 0.5 * vn.throb, ek = vn.ears;
    const win: C3 = [0.55 + 2.2 * fl * (0.88 + 0.12 * th), 0.36 + 0.2 * fl, 0.3 + 0.14 * fl];
    (this.dishM.uniforms.uSelf.value as THREE.Vector3).set(0.5 + 1.1 * fl, 0.32 + 0.05 * fl, 0.28 + 0.02 * fl);
    (this.bulbEm.uniforms.uEm.value as THREE.Vector3).set(2.0 * rc.em, 1.5 * rc.em, 0.9 * rc.em);
    const W = CHEEKWIN_L;
    const Lc = [
      light(H(W[0], W[1], W[2] + 0.9), win, 1, 3.8),                                                                               // the CHEEK WINDOW's glow (peach -> red)
      light(H(W[0], 0.35, W[2] + 1.2), [win[0] * 0.45, win[1] * 0.4, win[2] * 0.4], 1, 2.6),                                      // ... its pool on the tiles
      light(H(EARL_L[0] + 0.5, EARL_L[1], EARL_L[2]), [3.2 * ek, 0.1 * ek, 0.08 * ek], 1, 2.6), light(H(EARR_L[0] - 0.5, EARR_L[1], EARR_L[2]), [3.2 * ek, 0.1 * ek, 0.08 * ek], 1, 2.6),   // (qa B) a deep red spill
      lamp(H(-1.8, CC - 0.4, 0.8), rc, 0.8, 3.2, [1, 0.88, 0.66]), lamp(H(1.8, CC - 0.4, 0.8), rc, 0.8, 3.2, [1, 0.88, 0.66]),
      light(H(0, 2.2, 3.2), rc.fill, 1.3, 5.5),
    ];
    feedRig(this.Sc, id, rc, t, HEAD, [-HW, 0, CBZ], [HW, CC, CFZ], Lc, 0.5, [], 0.3);
    void PORT_D;
  }
}
