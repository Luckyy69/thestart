// OWNER: agent a (sets). THE CAFÉ TERRACE (local to CAFE, sets_layout CAFED; shots 1 "cafe", 5 "meme" (pop-art), 6 "cafe", 9
// "dusk"). A storybook corner café in the golden late afternoon, lit by the WORLD rig (bridge two-tone + the world sun's shadow
// map: the cast, the props + the set agree; the "meme" + "dusk" looks re-light it at once; chili sets_street technique):
//   THE TERRACE (x -3.6 .. 12.5, z FZ .. 7.5): warm terracotta squares with painted cream joints, a stone kerb onto the cobbles.
//   THE CAFÉ FRONT (z FZ = -3.55, x -3.0 .. 4.2; behind BEAN in C1hook / C5meme / C9two): cream plaster over a stone plinth; THE
//     DOOR (story DOOR_L: deep green, a glass upper panel onto the warm room, brass handle) the sloth waiter comes out of; THE BIG
//     WINDOW (x -1.35 .. 2.35, y 0.88 .. 2.4: one mullion at x 0.62 = behind the meter's dial, never tangent to a head) with
//     sage CAFÉ-CURTAINS on a brass rod (calm + plain behind the faces: they never receive a sun-shadow edge) and the warm
//     glowing ROOM above them (shelves of cups, pendant lamps: a painted interior, brighter at dusk); green wainscot panels
//     under it (calm behind the meter); a RED-AND-CREAM STRIPED AWNING with a scalloped valance; STRING LIGHTS swagged under
//     it (lit warm in "dusk"); a wall LANTERN by the door; the upper floor (shuttered windows, geranium boxes: the strip above
//     BEAN's head plain), a tiled roof.
//   DRESSING (all EMPTY: no customers): bistro tables (marble tops, green iron) + rattan chairs to the sides, ONE abandoned
//     chair near the bear spot, terracotta pots of geraniums, a LEMON TREE, an A-frame CHALKBOARD with a CUP + SANDWICH picture
//     (no words), a hanging cup picture-sign (right end, clear of the watermark corner), an iron lamppost at the corner.
//   BEYOND SCREEN-LEFT: the café is a corner house: a cobbled SIDE STREET runs away along -z (low facades both sides, a painted
//     blue skyline with a bell tower at its far end: the calm backdrop behind THE EMPTY BEAR SPOT), the open cross street in
//     front of it (only low walls: the low sun reaches the whole terrace from screen-left).
//   SKY: golden clouds ("cafe"), hot pop-art clouds ("meme"), rosy dusk clouds ("dusk").
// Keep-outs: CAFED's camera space, the table's 0.6 m ring, the bear spot's 1.4 m circle + the leaf's lane, the sloth's path
// (door -> SLOTH_L0 -> the table; SLOTH_L1 -> the door). No text anywhere.
import * as THREE from "three";
import { CAFE, SHOTS, Look, DOOR_L } from "./story";
import { rigAt } from "./sets_layout";
import { Bat, TRS, V3, C3, wallZ, curtain, lump } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rng, cobbleHD, stoneHD, cloudHD, CLOUD_GOLD, roofHD } from "../bridge/paint";
import { Batch, addVeg, house } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import * as CT from "./sets_ctex";

const TAU = Math.PI * 2;
/** the café front plane + the café block's extent */
export const FZ = -3.55, CX0 = -3.0, CX1 = 4.2, GH = 3.0, UH = 6.6;
/** the big window opening + the door opening (local) */
export const WIN = { x0: -1.35, x1: 2.35, y0: 0.88, y1: 2.4, mull: 0.62, rod: 1.98 };
export const DOOR = { x0: DOOR_L[0] - 0.48, x1: DOOR_L[0] + 0.48, y1: 2.25 };
/** the terrace slab (local) */
const TX0 = -3.6, TX1 = 12.5, TZ1 = 7.5;
/** the awning (front edge z, heights) */
const AWN = { x0: -2.95, x1: 4.1, yb: 2.98, yf: 2.45, zf: FZ + 1.3 };
/** the string-light bulbs + the lanterns (LOCAL to CAFE; filled by the constructor: lightfx reads them for the dusk glows) */
export const CAFE_BULBS: [number, number, number][] = [];
export const CAFE_LAMPS: [number, number, number][] = [];

type Rig = { win: C3; bulb: C3; lamp: C3; sheen: number };
const RIGS: Partial<Record<Look, Rig>> = {
  cafe: { win: [0.82, 0.76, 0.68], bulb: [0.78, 0.74, 0.66], lamp: [0.75, 0.72, 0.62], sheen: 1 },
  meme: { win: [1.0, 0.62, 0.72], bulb: [1.0, 0.7, 0.6], lamp: [1.0, 0.7, 0.6], sheen: 0.6 },
  dusk: { win: [1.28, 1.02, 0.74], bulb: [2.6, 1.85, 0.9], lamp: [2.4, 1.7, 0.85], sheen: 0.45 },
};

export class CafeShell {
  root = new THREE.Group();
  private winMat: THREE.MeshBasicMaterial; private bulbMat: THREE.MeshBasicMaterial; private lampMat: THREE.MeshBasicMaterial; private sheenMat: THREE.MeshBasicMaterial;
  private skyline: THREE.MeshBasicMaterial;
  private clouds: Record<"cafe" | "meme" | "dusk", THREE.Mesh[]> = { cafe: [], meme: [], dusk: [] };
  constructor() {
    const R = this.root;
    R.position.set(...CAFE);
    const near = new Bat(), nearNC = new Bat(), far = new Batch(), veg = new Batch();
    const plain = hm("hgCPlainV", { vertexColors: true }), gloss = hp("hgCGlossV", { vertexColors: true, shininess: 60, specular: "#fff0e0" });
    const iron = hp("hgCIronV", { vertexColors: true, shininess: 50, specular: "#8a9a90" }), brass = hp("hgCBrassV", { vertexColors: true, shininess: 70, specular: "#ffe8a0" });
    const wood = hm("hgCWoodV", { vertexColors: true }), paint = hp("hgCPaintV", { vertexColors: true, shininess: 30, specular: "#6a7a70" });
    const plaster = hm("hgCPlaster", { map: rep2(CT.plasterTex("cr", "#f2dcb6", "rgba(255,238,205,0.4)", "rgba(205,165,130,0.22)"), 1 / 1.6, 1 / 1.6), vertexColors: true });
    const stone = hm("hgCStone", { map: rep2(stoneHD("hgCStoneHD", ["#e8dcc4", "#dccfb4", "#efe2ca", "#d4c6aa"], "#a89a82"), 1 / 1.5, 1 / 1.5), vertexColors: true });
    // ================================================== THE GROUND: the terrace tiles, a kerb, the cobbled streets around
    {
      const tile = hm("hgCTileM", { map: rep2(CT.tileTex(), 1 / 2, 1 / 2), vertexColors: true });
      near.box(tile, TX0, -0.08, FZ - 0.02, TX1, 0, TZ1, "#ffffff");
      near.box(stone, TX0 - 0.18, -0.08, FZ - 0.02, TX0, 0.012, TZ1 + 0.18, "#f4ece0");                 // the kerb (left edge)
      near.box(stone, TX0 - 0.18, -0.08, TZ1, TX1, 0.012, TZ1 + 0.18, "#f4ece0");                      // ... (front edge)
      const cob = hm("hgCCob", { map: rep2(cobbleHD(), 1 / 8, 1 / 8), vertexColors: true });
      const g = new THREE.PlaneGeometry(230, 200, 1, 1).rotateX(-Math.PI / 2).translate(-20, -0.075, -70);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      near.add(g, cob, undefined, "#f2e8dc");
    }
    // ================================================== THE CAFÉ FRONT (ground floor): plaster, plinth, door + window openings
    {
      const holes = [[DOOR.x0, DOOR.x1, 0, DOOR.y1], [WIN.x0, WIN.x1, WIN.y0, WIN.y1]];
      near.add(wallZ(CX0, CX1, 0, GH, FZ, holes), plaster, undefined, "#ffffff");
      // the stone plinth band + the stone surrounds (window + door), the sill, a keystone, the door step
      near.box(stone, CX0 - 0.02, 0, FZ, DOOR.x0 - 0.1, 0.24, FZ + 0.05, "#ffffff");
      near.box(stone, DOOR.x1 + 0.1, 0, FZ, CX1 + 0.02, 0.24, FZ + 0.05, "#ffffff");
      near.box(stone, WIN.x0 - 0.1, WIN.y0 - 0.09, FZ, WIN.x1 + 0.1, WIN.y0, FZ + 0.11, "#f6ecd8");
      near.box(stone, WIN.x0 - 0.12, WIN.y1, FZ, WIN.x1 + 0.12, WIN.y1 + 0.12, FZ + 0.05, "#f0e4cc");
      near.box(stone, WIN.x0 - 0.12, WIN.y0, FZ, WIN.x0, WIN.y1, FZ + 0.045, "#f0e4cc");
      near.box(stone, WIN.x1, WIN.y0, FZ, WIN.x1 + 0.12, WIN.y1, FZ + 0.045, "#f0e4cc");
      near.box(stone, DOOR.x0 - 0.12, 0, FZ, DOOR.x0, DOOR.y1, FZ + 0.045, "#f0e4cc");
      near.box(stone, DOOR.x1, 0, FZ, DOOR.x1 + 0.12, DOOR.y1, FZ + 0.045, "#f0e4cc");
      near.box(stone, DOOR.x0 - 0.14, DOOR.y1, FZ, DOOR.x1 + 0.14, DOOR.y1 + 0.14, FZ + 0.06, "#f0e4cc");
      near.box(stone, DOOR_L[0] - 0.09, DOOR.y1 - 0.02, FZ + 0.06, DOOR_L[0] + 0.09, DOOR.y1 + 0.18, FZ + 0.09, "#e8d8b8");
      near.box(stone, DOOR.x0 - 0.05, -0.02, FZ - 0.14, DOOR.x1 + 0.05, 0.05, FZ + 0.18, "#e4d6bc");
      // the reveals (the wall's thickness) round the window + the door
      const rv = "#e8d2ac";
      near.box(plain, WIN.x0 - 0.01, WIN.y0, FZ - 0.32, WIN.x0, WIN.y1, FZ, rv); near.box(plain, WIN.x1, WIN.y0, FZ - 0.32, WIN.x1 + 0.01, WIN.y1, FZ, rv);
      near.box(plain, WIN.x0, WIN.y1, FZ - 0.32, WIN.x1, WIN.y1 + 0.01, FZ, "#d8c09a");
      near.box(plain, DOOR.x0 - 0.01, 0, FZ - 0.16, DOOR.x0, DOOR.y1, FZ, rv); near.box(plain, DOOR.x1, 0, FZ - 0.16, DOOR.x1 + 0.01, DOOR.y1, FZ, rv);
      near.box(plain, DOOR.x0, DOOR.y1, FZ - 0.16, DOOR.x1, DOOR.y1 + 0.01, FZ, "#d8c09a");
      // the WAINSCOT under the window: deep green boards + four raised panels (calm behind the meter)
      near.box(paint, WIN.x0, 0.24, FZ, WIN.x1, WIN.y0 - 0.09, FZ + 0.03, "#2f5a46");
      const pw = (WIN.x1 - WIN.x0 - 0.1) / 4;
      for (let i = 0; i < 4; i++) near.box(paint, WIN.x0 + 0.05 + i * pw + 0.04, 0.32, FZ + 0.03, WIN.x0 + 0.05 + (i + 1) * pw - 0.04, WIN.y0 - 0.17, FZ + 0.045, "#3f7058");
      // the window FRAME (green timber): stiles, rails, ONE mullion (behind the meter's dial), the brass curtain rod
      const fz0 = FZ - 0.07, fz1 = FZ - 0.02, fc = "#2f5a46";
      near.box(paint, WIN.x0, WIN.y0, fz0, WIN.x0 + 0.07, WIN.y1, fz1, fc); near.box(paint, WIN.x1 - 0.07, WIN.y0, fz0, WIN.x1, WIN.y1, fz1, fc);
      near.box(paint, WIN.x0, WIN.y1 - 0.07, fz0, WIN.x1, WIN.y1, fz1, fc); near.box(paint, WIN.x0, WIN.y0, fz0, WIN.x1, WIN.y0 + 0.06, fz1, fc);
      near.box(paint, WIN.mull - 0.04, WIN.y0, fz0, WIN.mull + 0.04, WIN.y1, fz1, fc);
      nearNC.rod(brass, V3(WIN.x0 + 0.07, WIN.rod, FZ - 0.11), V3(WIN.x1 - 0.07, WIN.rod, FZ - 0.11), 0.012, 8, "#e8b84a");
      // the café-CURTAINS (sage linen, folds, a scalloped hem): they receive NO sun shadow (no seam behind a face)
      const cm = hm("hgCCurtM", { map: CT.curtainTex(), vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide });
      for (const [a, b, sd] of [[WIN.x0 + 0.07, WIN.mull - 0.04, 1.3], [WIN.mull + 0.04, WIN.x1 - 0.07, 4.1]] as [number, number, number][]) {
        const cg = curtain(a, b, WIN.y0 + 0.04, WIN.rod + 0.01, FZ - 0.13, 0.014, 26, sd), cuv = cg.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < cuv.count; i++) cuv.setX(i, (cuv.getX(i) * (b - a)) / 0.62);
        const m = new THREE.Mesh(cg, cm); m.receiveShadow = false; m.castShadow = false; m.frustumCulled = false; R.add(m);
      }
      // the DOOR leaf: green panels, a glass upper panel onto the room, a brass handle + kick plate, a little bell
      const dz = FZ - 0.14, dx0 = DOOR.x0 + 0.02, dx1 = DOOR.x1 - 0.02;
      near.box(paint, dx0, 0, dz - 0.04, dx1, 1.02, dz, "#2a5a44");
      near.box(paint, dx0, 1.02, dz - 0.04, dx0 + 0.12, DOOR.y1 - 0.02, dz, "#2a5a44"); near.box(paint, dx1 - 0.12, 1.02, dz - 0.04, dx1, DOOR.y1 - 0.02, dz, "#2a5a44");
      near.box(paint, dx0, DOOR.y1 - 0.16, dz - 0.04, dx1, DOOR.y1 - 0.02, dz, "#2a5a44");
      for (const [y0, y1] of [[0.14, 0.5], [0.58, 0.94]]) near.box(paint, dx0 + 0.1, y0, dz, dx1 - 0.1, y1, dz + 0.015, "#3a7058");
      near.box(brass, dx0 + 0.06, 0.03, dz, dx1 - 0.06, 0.12, dz + 0.012, "#d8a83a");
      nearNC.rod(brass, V3(dx1 - 0.1, 1.08, dz + 0.01), V3(dx1 - 0.1, 1.08, dz + 0.06), 0.012, 8, "#e8b84a");
      near.sph(brass, TRS(dx1 - 0.1, 1.08, dz + 0.07, 0, 0, 0, 0.028), 10, "#f0c860");
      nearNC.rod(brass, V3(dx1 - 0.08, DOOR.y1 - 0.01, FZ - 0.03), V3(dx1 - 0.08, DOOR.y1 - 0.1, FZ - 0.03), 0.006, 5, "#c8923a");
      near.lathe(brass, [[0.001, 0], [0.045, 0], [0.04, 0.05], [0.02, 0.07], [0.001, 0.075]], TRS(dx1 - 0.08, DOOR.y1 - 0.18, FZ - 0.03), 14, "#f0c860");
      // the warm painted ROOM behind the window + the door glass (unlit: it glows; brighter at dusk)
      this.winMat = new THREE.MeshBasicMaterial({ map: CT.interiorTex(), color: new THREE.Color(0.82, 0.76, 0.68), fog: false });
      const ww = WIN.x1 - WIN.x0, wh = WIN.y1 - WIN.y0;
      const room = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), this.winMat); room.position.set((WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2, FZ - 0.3); room.layers.set(NOINK); R.add(room);
      const dg = new THREE.PlaneGeometry(dx1 - dx0 - 0.24, DOOR.y1 - 0.18 - 1.02), duv = dg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < duv.count; i++) duv.setXY(i, 0.05 + duv.getX(i) * 0.16, 0.25 + duv.getY(i) * 0.6);
      const dglass = new THREE.Mesh(dg, this.winMat); dglass.position.set((dx0 + dx1) / 2, (1.02 + DOOR.y1 - 0.16) / 2, dz - 0.02); dglass.layers.set(NOINK); R.add(dglass);
      // the glass sheen (faint sky reflection + two streaks: NOINK, no shadow)
      this.sheenMat = new THREE.MeshBasicMaterial({ map: CT.sheenTex(), transparent: true, depthWrite: false, fog: false });
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(ww - 0.14, wh - 0.13), this.sheenMat); sh.position.set((WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2 + 0.003, FZ - 0.05); sh.layers.set(NOINK); sh.renderOrder = 3; R.add(sh);
      for (const m of [room, dglass, sh]) { m.receiveShadow = false; m.castShadow = false; m.frustumCulled = false; }
      // the wall LANTERN on the pier between the door + the window (glows at dusk)
      this.lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.75, 0.72, 0.62), fog: false });
      const lx = (DOOR.x1 + WIN.x0) / 2, ly = 2.12;
      near.box(iron, lx - 0.05, ly - 0.2, FZ, lx + 0.05, ly - 0.1, FZ + 0.03, "#22302a");
      nearNC.rod(iron, V3(lx, ly - 0.15, FZ + 0.02), V3(lx, ly - 0.06, FZ + 0.2), 0.012, 6, "#22302a");
      const lan = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.2, 6), this.lampMat); lan.position.set(lx, ly - 0.08, FZ + 0.22); R.add(lan);
      near.cyl(iron, 0.02, 0.1, 0.08, 6, TRS(lx, ly + 0.06, FZ + 0.22), "#22302a"); near.cyl(iron, 0.07, 0.04, 0.03, 6, TRS(lx, ly - 0.2, FZ + 0.22), "#22302a");
      CAFE_LAMPS.push([lx, ly - 0.08, FZ + 0.22]);
    }
    // ================================================== THE UPPER FLOOR, the side wall, the roof
    {
      const up = hm("hgCUpperM", { map: CT.upperTex(), vertexColors: true });
      near.add(new THREE.PlaneGeometry(CX1 - CX0, UH - GH), up, TRS((CX0 + CX1) / 2, (GH + UH) / 2, FZ), "#ffffff");
      for (const u of CT.UPPER_WIN) {
        const x = CX0 + u;
        near.box(stone, x - 0.58, GH + 0.52, FZ, x + 0.58, GH + 0.6, FZ + 0.1, "#efe2ca");
        for (const s of [-1, 1]) near.box(paint, s < 0 ? x - 0.79 : x + 0.47, GH + 0.82, FZ, s < 0 ? x - 0.47 : x + 0.79, GH + 2.27, FZ + 0.025, "#3f7a5a");
      }
      const DEPTH = 8, BZ = FZ - DEPTH;
      const side = hm("hgCSide", { map: rep2(CT.plasterTex("sd", "#ecd2aa", "rgba(255,236,200,0.4)", "rgba(190,150,120,0.25)"), 1 / 1.6, 1 / 1.6), vertexColors: true });
      const sg = wallZ(BZ, FZ, 0, UH, 0), sp = sg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < sp.count; i++) { const a = sp.getX(i); sp.setXYZ(i, CX0, sp.getY(i), a); }
      sg.computeVertexNormals();
      near.add(sg, side, undefined, "#ffffff");
      for (const zc of [FZ - 2.0, FZ - 5.2]) for (const yc of [1.6, 4.6]) {            // shuttered side windows
        near.box(paint, CX0 - 0.03, yc - 0.7, zc - 0.45, CX0, yc + 0.7, zc + 0.45, "#33405a");
        near.box(stone, CX0 - 0.1, yc - 0.78, zc - 0.55, CX0, yc - 0.7, zc + 0.55, "#efe2ca");
        for (const s of [-1, 1]) near.box(paint, CX0 - 0.05, yc - 0.7, s < 0 ? zc - 0.83 : zc + 0.47, CX0, yc + 0.7, s < 0 ? zc - 0.47 : zc + 0.83, "#3f7a5a");
      }
      near.box(stone, CX0 - 0.06, 0, BZ, CX0, 0.3, FZ, "#ffffff");
      // cornice + the tiled roof (a gable over the side street)
      near.box(stone, CX0 - 0.2, UH - 0.26, FZ - 0.02, CX1 + 0.2, UH, FZ + 0.2, "#f0e4cc");
      near.box(stone, CX0 - 0.2, UH - 0.26, BZ, CX0, UH, FZ + 0.2, "#f0e4cc");
      const rm = hm("hgCRoof", { map: rep2(roofHD("#c9775a"), 1 / 4, 1 / 4), side: THREE.DoubleSide, vertexColors: true });
      const RH = 2.2, rzM = (FZ + BZ) / 2;
      const roofQ = (za: number, ya: number, zb: number, yb: number) => {
        const g = new THREE.BufferGeometry(), x0 = CX0 - 0.35, x1 = CX1 + 0.35, L = Math.hypot(zb - za, yb - ya);
        g.setAttribute("position", new THREE.Float32BufferAttribute([x0, ya, za, x1, ya, za, x1, yb, zb, x0, ya, za, x1, yb, zb, x0, yb, zb], 3));
        g.setAttribute("uv", new THREE.Float32BufferAttribute([x0, 0, x1, 0, x1, L, x0, 0, x1, L, x0, L], 2)); g.computeVertexNormals(); return g;
      };
      near.add(roofQ(FZ + 0.4, UH - 0.15, rzM, UH + RH), rm, undefined, "#ffffff");
      near.add(roofQ(BZ - 0.4, UH - 0.15, rzM, UH + RH), rm, undefined, "#ffffff");
      const gab = new THREE.BufferGeometry();
      gab.setAttribute("position", new THREE.Float32BufferAttribute([CX0, UH, FZ, CX0, UH, BZ, CX0, UH + RH, rzM], 3));
      gab.setAttribute("uv", new THREE.Float32BufferAttribute([FZ, UH, BZ, UH, rzM, UH + RH], 2)); gab.computeVertexNormals();
      near.add(gab, side, undefined, "#f4e0c0");
      near.box(hm("hgCChim", { color: "#b8684a", vertexColors: true }), CX1 - 1.4, UH + 0.6, rzM - 0.4, CX1 - 0.8, UH + RH + 1.0, rzM + 0.3, "#ffffff");
    }
    // ================================================== THE AWNING (red + cream stripes, scalloped valance) + its iron brackets
    {
      const aw = new THREE.PlaneGeometry(1, 1, 1, 1), ap = aw.getAttribute("position") as THREE.BufferAttribute, L = AWN.x1 - AWN.x0;
      ap.setXYZ(0, AWN.x0, AWN.yb, FZ + 0.02); ap.setXYZ(1, AWN.x1, AWN.yb, FZ + 0.02); ap.setXYZ(2, AWN.x0, AWN.yf, AWN.zf); ap.setXYZ(3, AWN.x1, AWN.yf, AWN.zf);
      const auv = aw.getAttribute("uv") as THREE.BufferAttribute; auv.setXY(0, 0, 1); auv.setXY(1, L / 2.4, 1); auv.setXY(2, 0, 0); auv.setXY(3, L / 2.4, 0);
      aw.computeVertexNormals();
      near.add(aw, hm("hgCAwnM", { map: rep2(CT.awningTex(), 1, 1), side: THREE.DoubleSide, vertexColors: true }), undefined, "#ffffff");
      const vg = new THREE.PlaneGeometry(L + 0.04, 0.24), vuv = vg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < vuv.count; i++) vuv.setX(i, (vuv.getX(i) * (L + 0.04)) / 2.4);
      near.add(vg, hm("hgCValM", { map: rep2(CT.valanceTex(), 1, 1), side: THREE.DoubleSide, alphaTest: 0.5, vertexColors: true }), TRS((AWN.x0 + AWN.x1) / 2, AWN.yf - 0.12, AWN.zf), "#ffffff");
      near.rod(iron, V3(AWN.x0, AWN.yf + 0.01, AWN.zf - 0.01), V3(AWN.x1, AWN.yf + 0.01, AWN.zf - 0.01), 0.02, 8, "#22302a");
      near.rod(iron, V3(AWN.x0, AWN.yb + 0.02, FZ + 0.03), V3(AWN.x1, AWN.yb + 0.02, FZ + 0.03), 0.025, 8, "#22302a");
      for (const x of [AWN.x0 + 0.05, WIN.mull, AWN.x1 - 0.05]) {
        near.rod(iron, V3(x, 2.1, FZ + 0.02), V3(x, AWN.yf + 0.02, AWN.zf - 0.04), 0.014, 6, "#22302a");
        near.box(iron, x - 0.04, 2.04, FZ, x + 0.04, 2.16, FZ + 0.025, "#22302a");
      }
    }
    // ================================================== THE STRING LIGHTS (swagged under the awning's valance; lit at dusk)
    {
      this.bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.78, 0.74, 0.66), fog: false });
      const hooks: number[] = [], n = 6;
      for (let i = 0; i <= n; i++) hooks.push(AWN.x0 + 0.05 + ((AWN.x1 - AWN.x0 - 0.1) * i) / n);
      const yH = AWN.yf - 0.2, zz = AWN.zf + 0.03, bulbs: THREE.Vector3[] = [];
      for (let i = 0; i < n; i++) {
        const a = hooks[i], b = hooks[i + 1], pts: THREE.Vector3[] = [];
        for (let k = 0; k <= 10; k++) { const u = k / 10; pts.push(V3(a + (b - a) * u, yH - 0.14 * 4 * u * (1 - u), zz)); }
        nearNC.tube(plain, pts, 0.005, 20, "#2a2a2a", 4);
        for (let k = 1; k <= 3; k++) { const u = k / 4; bulbs.push(V3(a + (b - a) * u, yH - 0.14 * 4 * u * (1 - u), zz)); }
      }
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.032, 12, 8).scale(1, 1.25, 1), this.bulbMat, bulbs.length);
      bulbs.forEach((p, i) => { im.setMatrixAt(i, TRS(p.x, p.y - 0.045, p.z)); nearNC.cyl(plain, 0.014, 0.016, 0.03, 8, TRS(p.x, p.y - 0.012, p.z), "#2a2a2a"); });
      im.frustumCulled = false; R.add(im);
      CAFE_BULBS.push(...bulbs.map((p) => [p.x, p.y - 0.045, p.z] as [number, number, number]));
    }
    // ================================================== THE DRESSING: bistro tables + chairs (EMPTY), pots, a lemon tree, the A-frame
    {
      const marble = hp("hgCMarbleM", { map: CT.marbleTex(), shininess: 60, specular: "#ffffff", vertexColors: true });
      const rattan = hm("hgCRattanM", { map: rep2(CT.rattanTex(), 4, 4), vertexColors: true });
      const table = (x: number, z: number) => {
        near.cyl(iron, 0.2, 0.22, 0.03, 18, TRS(x, 0.015, z), "#2a4a3a");
        near.rod(iron, V3(x, 0.03, z), V3(x, 0.71, z), 0.025, 10, "#2a4a3a");
        near.cyl(iron, 0.09, 0.04, 0.06, 12, TRS(x, 0.69, z), "#2a4a3a");
        near.cyl(marble, 0.3, 0.3, 0.03, 32, TRS(x, 0.735, z), "#ffffff");
      };
      const chair = (x: number, z: number, yaw: number) => {
        const M = TRS(x, 0, z, yaw);
        const P = (px: number, py: number, pz: number) => new THREE.Vector3(px, py, pz).applyMatrix4(M);
        for (const [lx, lz] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) near.rod(wood, P(lx * 1.18, 0, lz * 1.18), P(lx, 0.44, lz), 0.013, 6, "#8a5430");
        near.add(new THREE.CylinderGeometry(0.21, 0.2, 0.035, 20), rattan, M.clone().multiply(TRS(0, 0.455, 0)), "#ffffff");
        near.add(new THREE.TorusGeometry(0.205, 0.014, 6, 24), wood, M.clone().multiply(TRS(0, 0.47, 0, 0, Math.PI / 2)), "#8a5430");
        near.add(new THREE.TorusGeometry(0.19, 0.015, 6, 20, Math.PI), wood, M.clone().multiply(TRS(0, 0.84, -0.17)), "#8a5430");
        for (const k of [-0.11, 0, 0.11]) near.rod(wood, P(k, 0.47, -0.17), P(k, 0.84 + 0.19 * Math.sqrt(Math.max(0, 1 - (k / 0.19) ** 2)) - 0.02, -0.17), 0.009, 5, "#a8743a");
        for (const s of [-1, 1]) near.rod(wood, P(s * 0.19, 0.47, -0.16), P(s * 0.19, 0.84, -0.17), 0.013, 6, "#8a5430");
      };
      for (const [x, z, n] of [[2.6, -1.8, 2], [3.75, 0.4, 3], [-3.15, -1.95, 2]] as [number, number, number][]) {
        table(x, z);
        for (let i = 0; i < n; i++) { const a = (i / n) * TAU + 0.7 + x; chair(x + Math.cos(a) * 0.52, z + Math.sin(a) * 0.52, Math.atan2(-Math.cos(a), -Math.sin(a))); }
      }
      chair(-3.75, -1.35, 1.1);                                                                                 // ONE abandoned chair, turned toward the bear spot (QA A1: moved off the sloth's path)
      // terracotta pots of geraniums (by the door, the corner, the right end) + the LEMON TREE
      const geranium = (x: number, z: number, s: number, sd: number) => {
        const q = rng(sd);
        near.lathe(plain, [[0.001, 0], [0.13 * s, 0], [0.17 * s, 0.3 * s], [0.2 * s, 0.32 * s], [0.2 * s, 0.37 * s], [0.17 * s, 0.37 * s], [0.001, 0.34 * s]], TRS(x, 0, z), 18, "#c8643a");
        for (let i = 0; i < 11; i++) { const a = q() * TAU, d = q() * 0.14 * s; near.sph(plain, TRS(x + Math.cos(a) * d, 0.42 * s + q() * 0.1 * s, z + Math.sin(a) * d, 0, 0, 0, 0.11 * s), 10, ["#4e9a38", "#5fa83e", "#3f8a34"][i % 3]); }
        for (let i = 0; i < 8; i++) { const a = q() * TAU, d = q() * 0.15 * s; near.sph(gloss, TRS(x + Math.cos(a) * d, 0.53 * s + q() * 0.07 * s, z + Math.sin(a) * d, 0, 0, 0, 0.05 * s), 8, q() < 0.7 ? "#e8304a" : "#ff6a7a"); }
      };
      for (const [x, z, s] of [[DOOR.x0 - 0.32, FZ + 0.28, 1.15], [CX0 - 0.35, FZ + 0.6, 1.0], [4.0, FZ + 0.3, 1.1], [-3.35, 2.0, 0.95]] as [number, number, number][]) geranium(x, z, s, Math.round((x + 9) * 100 + z * 7));
      {
        const lx = 3.0, lz = FZ + 0.5, q = rng(919);
        near.lathe(plain, [[0.001, 0], [0.22, 0], [0.3, 0.48], [0.33, 0.5], [0.33, 0.56], [0.29, 0.56], [0.001, 0.52]], TRS(lx, 0, lz), 22, "#c06a3e");
        near.rod(wood, V3(lx, 0.5, lz), V3(lx + 0.03, 1.3, lz), 0.035, 7, "#7a5236");
        const leaf = hm("hgCLemonLeaf", { vertexColors: true });
        for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU, rad = i === 0 ? 0 : 0.28; near.add(lump(0.34, 0.3, 0.34, 70 + i, 0.14, 14, false), leaf, TRS(lx + Math.cos(a) * rad, 1.62 + (i % 2) * 0.12, lz + Math.sin(a) * rad * 0.8), i % 2 ? "#5aa844" : "#4a9438"); }
        for (let i = 0; i < 16; i++) { const a = q() * TAU, el = (q() - 0.3) * 1.2, rd = 0.5; near.sph(gloss, TRS(lx + Math.cos(a) * Math.cos(el) * rd, 1.66 + Math.sin(el) * rd * 0.8, lz + Math.sin(a) * Math.cos(el) * rd * 0.7, 0, 0, 0, [0.05, 0.042, 0.042]), 10, "#ffd23a"); }
      }
      // the A-frame CHALKBOARD (a cup + a sandwich picture, no words), right of the door, clear of the sloth's path
      {
        const M = TRS(-1.2, 0, FZ + 0.7, 0.28);
        const chalk = hm("hgCChalkM", { map: CT.chalkTex(), vertexColors: true });
        for (const s of [1, -1]) {
          const leg = M.clone().multiply(TRS(0, 0, s * 0.02, 0, s * -0.16, 0));
          for (const lx of [-0.29, 0.29]) near.add(new THREE.BoxGeometry(0.04, 1.08, 0.035).translate(lx, 0.54, 0), wood, leg, "#8a5a32");
          near.add(new THREE.BoxGeometry(0.62, 0.04, 0.035).translate(0, 1.06, 0), wood, leg, "#8a5a32");
          near.add(new THREE.BoxGeometry(0.62, 0.04, 0.035).translate(0, 0.2, 0), wood, leg, "#8a5a32");
          near.add(new THREE.PlaneGeometry(0.54, 0.82).translate(0, 0.62, 0.02), chalk, leg.clone().multiply(s < 0 ? TRS(0, 0, 0, Math.PI) : new THREE.Matrix4()), "#ffffff");
        }
      }
      // the hanging cup PICTURE-SIGN on an iron bracket (the right end of the café: clear of the watermark corner)
      {
        const x0 = CX1 - 0.25, y = 3.55;
        near.rod(iron, V3(x0, y + 0.36, FZ), V3(x0, y + 0.36, FZ + 0.95), 0.018, 6, "#22302a");
        near.rod(iron, V3(x0, y - 0.1, FZ), V3(x0, y + 0.36, FZ + 0.45), 0.012, 5, "#22302a");
        for (const k of [0.3, 0.75]) nearNC.rod(iron, V3(x0, y + 0.36, FZ + k), V3(x0, y + 0.29, FZ + k), 0.006, 4, "#22302a");
        near.add(new THREE.PlaneGeometry(0.8, 0.6), hm("hgCCupSignM", { map: CT.cupSignTex(), side: THREE.DoubleSide, alphaTest: 0.5, vertexColors: true }), TRS(x0, y, FZ + 0.52, Math.PI / 2), "#ffffff");
      }
      // an iron LAMPPOST at the café corner (lit at dusk)
      {
        const px = CX0 - 0.95, pz = FZ + 0.9;
        near.cyl(iron, 0.12, 0.16, 0.3, 10, TRS(px, 0.15, pz), "#22302a"); near.cyl(iron, 0.045, 0.06, 3.0, 8, TRS(px, 1.75, pz), "#22302a");
        const g = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.1, 0.34, 6), this.lampMat); g.position.set(px, 3.45, pz); R.add(g);
        near.add(new THREE.ConeGeometry(0.22, 0.2, 6), iron, TRS(px, 3.72, pz), "#22302a"); near.cyl(iron, 0.11, 0.06, 0.05, 6, TRS(px, 3.26, pz), "#22302a");
        CAFE_LAMPS.push([px, 3.45, pz]);
      }
    }
    // ================================================== THE SIDE STREET (beyond screen-left), the right neighbours, the far skyline
    {
      const SX = -8.0;
      for (const [z0, z1, h, st] of [[-4.2, -9.8, 7.2, 1], [-9.8, -14.6, 8.4, 4], [-14.6, -20.8, 6.8, 0], [-20.8, -26.0, 8.0, 6], [-26.0, -32.4, 7.4, 5], [-32.4, -38.0, 8.8, 1]] as [number, number, number, number][])
        house(far, SX - 3, (z0 + z1) / 2, Math.PI / 2, z0 - z1, 6, h, st, 0);
      for (const [z0, z1, h, st] of [[FZ - 8.4, -17.2, 8.0, 2], [-17.2, -23.6, 7.0, 6], [-23.6, -29.0, 8.6, 0], [-29.0, -35.4, 7.6, 4]] as [number, number, number, number][])
        house(far, CX0 + 3, (z0 + z1) / 2, -Math.PI / 2, z0 - z1, 6, h, st, 0);
      for (const [x, w, h, st] of [[8.3, 8.2, 7.6, 1], [16.6, 8.4, 8.6, 5], [24.6, 7.6, 7.4, 2]] as [number, number, number, number][]) house(far, x, FZ - 3.0, 0, w, 6, h, st, 0);
      near.box(stone, SX - 0.2, 0, -42.5, CX0 + 0.2, 0.7, -42.0, "#ffffff");
      addVeg(veg, "round", -6.2, -0.05, -47, 7.5, 5101, 1); addVeg(veg, "tall", -3.6, -0.05, -50, 9.0, 5102, 1); addVeg(veg, "fat", -10.4, -0.05, -49, 7.0, 5103, 1);
      // the open cross street in front of the side street: only LOW walls (the low sun reaches the terrace)
      near.box(stone, -9.4, 0, -3.0, -9.0, 0.55, 9.0, "#ffffff");
      for (const z of [-1.6, 2.4, 6.2]) addVeg(veg, "bush", -10.4, 0, z, 0.9, 5200 + Math.round(z * 10), 1);
    }
    {
      this.skyline = new THREE.MeshBasicMaterial({ map: CT.skylineTex("gold", "#8a86b8", "rgba(206,190,220,0.9)", "rgba(255,200,150,0.6)"), transparent: true, depthWrite: false, fog: false });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(220, 55), this.skyline); m.position.set(-24, 24, -150); m.layers.set(NOINK); m.renderOrder = 1; m.frustumCulled = false; R.add(m);
    }
    near.build(R, true); nearNC.build(R, false); far.build(R, true); veg.build(R, true);
    // ================================================== CLOUDS (painted billboards, NOINK): golden / hot pop-art / rosy dusk
    {
      const pals: Record<"cafe" | "meme" | "dusk", typeof CLOUD_GOLD> = { cafe: CLOUD_GOLD, meme: { lit: "#fff07a", mid: "#ff8a5a", shade: "#b84aa8" }, dusk: { lit: "#ffb0a0", mid: "#c87a9a", shade: "#5a4a8a" } };
      for (const [k, s0] of [["cafe", 61], ["meme", 67], ["dusk", 73]] as ["cafe" | "meme" | "dusk", number][]) {
        const q = rng(s0);
        for (let i = 0; i < 9; i++) {
          const az = -0.55 + (1.1 * (i + q() * 0.8)) / 9, d = 2300 + 500 * q(), el = (2.5 + 6 * q() * q()) * (Math.PI / 180), w = 360 + 360 * q();
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD((s0 % 97) + i, pals[k]), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el) + 0.12 * w, -Math.cos(az) * d * Math.cos(el)); m.rotation.y = -az; m.scale.set(q() < 0.5 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 0; R.add(m); this.clouds[k].push(m);
        }
      }
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number) {
    const look = SHOTS[id - 1].look, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.cafe) as Rig;
    const key = (look === "meme" || look === "dusk" ? look : "cafe") as "cafe" | "meme" | "dusk";
    for (const k of ["cafe", "meme", "dusk"] as const) for (const m of this.clouds[k]) m.visible = k === key;
    this.winMat.color.setRGB(...rg.win); this.bulbMat.color.setRGB(...rg.bulb); this.lampMat.color.setRGB(...rg.lamp);
    this.sheenMat.opacity = rg.sheen;
    this.skyline.color.set(key === "dusk" ? "#8a80b8" : key === "meme" ? "#d880c0" : "#ffffff");
  }
}
