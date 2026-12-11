// OWNER: agent a (sets). THE BATHROOM (local to BATH = HOME; shots 1, 2, 4, 5, 6: look "bath"), lit by its OWN rig (sets_kit imat):
//   THE LOW SUN (story BATH_SUN_BEARING 250 / EL 10, = world.ts's frozen sun: worldSun) comes in through THE FROSTED WINDOW in the back wall
//     (an analytic aperture with a 2 x 2 glazing cross + two soft leaf blobs): a warm window-shaped patch rakes forward onto the mirror
//     wall's room face, and the world shadow map (uMapK) lays BEAN's LONG shadow toward the mirror (seen in the friend shot). The window
//     glass itself is the visible source: a blurred low SUN DISC glowing through the frost (emissive).
//   BLUE SHADE: a cool sky ambient + room AO in the corners; a cool pool in the tub corner; the warm VANITY BULBS (emissive, brass sockets,
//     both faces of the mirror wall) warm everything round the mirror; a soft flush ceiling lamp (visible, warm) keeps the ceiling from
//     reading as a dark band / hole.
//   SHELL: glossy mint tiles to a teal pencil rail (DADO), warm peach plaster above, a cream cornice, a warm terracotta / cream checker floor
//     (ONE mesh under the room + the mirror side: no z-fight), a teal skirting. THE MIRROR WALL (front, z mirrorZ .. +wallT) is DOUBLE-FACED
//     (tiled on the room face AND the camera face) with THE OPENING: chunky warm-gold FRAME RAILS down both sides + across the top (+ a gold
//     sill strip at the floor) running through the whole reveal, the VANITY BULBS (BULB_YS) on the side rails only (none across the top: the
//     watermark band stays plain). THE MIRROR SIDE (z mirrorZ + wallT .. sideZ1) is a closed tiled space (floor, side walls, ceiling, end
//     wall): never a void in a glide.
//   DRESSING: the frosted window (deep reveal, cream sash + glazing cross, a sill with a little succulent), THE TUB (white enamel, rolled rim,
//     chrome spout + taps, foam, a teal-striped curtain bunched at the right end on a chrome rail with a ceiling drop rod), a bath mat, THE
//     DOORWAY in the x0 wall (painted wooden casings + lined jambs; the door leaf stands open into the hall, hinged on the FRONT jamb: the
//     hall shows behind the friend) + THE HALL STUB (warm wallpaper over a wainscot, boards, a framed generic print + a glowing sconce), THE SINK
//     (pedestal, chrome tap) screen-right of the mirror on the room face, the towel rail + a coral towel (x1 wall), a wicker basket in the
//     back-left corner, a snake plant in the front-left corner.
// Contract: everything from sets_layout BATHD (story). No contract point moved.
import * as THREE from "three";
import { BATH } from "./story";
import { BATHD, worldSun } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, Aperture, LDef, MOpt, lump, curtain } from "./sets_kit";
import * as T from "./sets_mitex";

const D = BATHD, X0 = D.x0, X1 = D.x1, BZ = D.backZ, MZ = D.mirrorZ, MZ2 = D.mirrorZ + D.wallT, SZ = D.sideZ1, CEIL = D.ceil;
const ML = D.mirrorX - D.mirrorW / 2, MR = D.mirrorX + D.mirrorW / 2, RAIL = D.mirrorRail;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(BATH[0] + x, BATH[1] + y, BATH[2] + z);
const TAU = Math.PI * 2;
/** the tile height (the teal pencil rail sits on top) */
export const DADO = 1.18;
/** THE FROSTED WINDOW opening (local) + its reveal depth */
export const BWIN = { x0: D.win[0] - D.winW / 2, x1: D.win[0] + D.winW / 2, y0: D.win[1] - D.winH / 2, y1: D.win[1] + D.winH / 2, depth: 0.16 };
/** the doorway (local, in the x0 wall): z range, height, the hall-side face x */
export const DOOR = { z0: D.doorZ - D.doorHW, z1: D.doorZ + D.doorHW, h: D.doorH, xh: X0 - D.wallT };
/** the bulb centres (local): the room face + the camera face of each side rail */
export const BULBS_ROOM: THREE.Vector3[] = [], BULBS_CAM: THREE.Vector3[] = [];
const BULB_OUT = 0.03 + 0.026 + D.bulbR * 0.8;
for (const s of [-1, 1]) for (const y of D.bulbYs) {
  BULBS_ROOM.push(v3(D.mirrorX + s * D.bulbX, y, MZ - BULB_OUT));
  BULBS_CAM.push(v3(D.mirrorX + s * D.bulbX, y, MZ2 + BULB_OUT));
}
/** the ceiling lamp + the hall sconce bulb (local) */
export const CEIL_LAMP = v3(0.15, CEIL - 0.07, -1.05), SCONCE = v3(D.hallX + 0.17, 1.72, D.doorZ - 1.07);
const HALL = { x0: D.hallX, z0: D.doorZ - 1.2, z1: D.doorZ + 1.2 };

type Rig = { au: C3; ad: C3; sun: C3; win: C3; bulb: C3; bulbCam: C3; cool: C3; hall: C3; lamp: C3; side: C3; tub: C3 };
const RIG: Rig = {
  au: [0.42, 0.5, 0.74], ad: [0.26, 0.27, 0.4], sun: [2.7, 1.75, 0.9], win: [1.15, 0.72, 0.38], bulb: [1.05, 0.78, 0.42], bulbCam: [0.75, 0.56, 0.32],
  cool: [0.16, 0.22, 0.4], hall: [0.85, 0.6, 0.32], lamp: [0.42, 0.34, 0.24], side: [0.2, 0.24, 0.38], tub: [0.1, 0.16, 0.34],
};

export class BathShell {
  root = new THREE.Group();
  private S = lset();
  private ap: Aperture;
  private ems: [THREE.ShaderMaterial, C3][] = [];
  constructor() {
    const G = this.root, S = this.S, b = new Bat(), c = new Bat();
    G.position.set(...BATH);   // geometry is built LOCAL to the place; the rig's lights / apertures are WORLD (W)
    const wc = (BWIN.x0 + BWIN.x1) / 2, wy = (BWIN.y0 + BWIN.y1) / 2;
    this.ap = { c: W(wc, wy, BZ - BWIN.depth + 0.04), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: (BWIN.x1 - BWIN.x0) / 2 - 0.03, hh: (BWIN.y1 - BWIN.y0) / 2 - 0.03, bays: 1, pier: 0, arch: false, cols: 2, rows: 2, bar: 0.017 };
    // ---- materials ----
    const tileM = imat(S, { map: T.tileTex("mint", "#bfe8e0", "#eef6f2", 8, "#9ad6cc"), spec: 80, specK: 0.5, rim: 0.05 });
    const paintM = imat(S, { map: T.plasterTex("peach", "#f8d8c0"), self: [0.1, 0.08, 0.07], rim: 0.03 });
    const ceilM = imat(S, { map: T.plasterTex("ceil", "#fbf0e2"), self: [0.34, 0.3, 0.27], rim: 0.02 });
    const floorM = imat(S, { map: T.checkerTex(), rep: [2, 2], spec: 50, specK: 0.25 });
    const enamel = imat(S, { col: "#fbfaf6", spec: 110, specK: 0.8, rim: 0.2 });
    const chrome = imat(S, { col: "#dfe6ee", spec: 120, specK: 1.2, rim: 0.5 });
    const gold = imat(S, { col: "#ffffff", spec: 70, specK: 0.9, rim: 0.3 });
    const wood = imat(S, { col: "#ffffff", spec: 40, specK: 0.3, rim: 0.08 });
    const paint = imat(S, { col: "#ffffff", rim: 0.06 });
    const cloth = imat(S, { col: "#ffffff", rim: 0.25 });
    const hallPaper = imat(S, { map: T.hallPaperTex(), self: [0.06, 0.05, 0.04], rim: 0.03 });
    const hallFloor = imat(S, { map: T.boardsTex("hall", "#c8945a", "#7a4a22"), spec: 40, specK: 0.25 });
    const em = (e: C3, o: MOpt = {}) => { const m = imat(S, { em: e, ...o }); this.ems.push([m, e]); return m; };
    const bulbM = em([1.25, 1.08, 0.82], { col: "#000000" });
    // ================================================== THE SHELL (one floor + one ceiling under the room AND the mirror side)
    b.add(flat(X0, BZ, X1, SZ, 0), floorM);
    b.add(flat(X0, BZ, X1, SZ, CEIL), ceilM);
    const win = [BWIN.x0, BWIN.x1, BWIN.y0, BWIN.y1], door = [DOOR.z0, DOOR.z1, 0, DOOR.h], op = [ML - RAIL, MR + RAIL, 0, D.mirrorY1 + RAIL];
    // the back wall: tiles to the dado (to 1.95 behind the tub), plaster above
    b.add(wallZ(X0, X1, 0, DADO, BZ), tileM);
    b.add(wallZ(X0, 0, DADO, CEIL, BZ, [win]), paintM);
    b.add(wallZ(0, X1, DADO, 1.95, BZ), tileM); b.add(wallZ(0, X1, 1.95, CEIL, BZ), paintM);
    // the side walls run the whole length (room + the mirror wall's end + the mirror side); the doorway in x0; tiles high over the tub on x1
    b.add(wallX(X0, BZ, SZ, 0, DADO, [door]), tileM); b.add(wallX(X0, BZ, SZ, DADO, CEIL, [door]), paintM);
    const tz1 = D.tub[2] + D.tubD / 2;
    b.add(wallX(X1, BZ, SZ, 0, DADO), tileM);
    b.add(wallX(X1, BZ, tz1, DADO, 1.95), tileM); b.add(wallX(X1, BZ, tz1, 1.95, CEIL), paintM); b.add(wallX(X1, tz1, SZ, DADO, CEIL), paintM);
    // THE MIRROR WALL: both faces (room z = MZ, camera z = MZ2), the opening + rails cut out
    for (const z of [MZ, MZ2]) { b.add(wallZ(X0, X1, 0, DADO, z, [op]), tileM); b.add(wallZ(X0, X1, DADO, CEIL, z, [op]), paintM); }
    // the mirror side's end wall
    b.add(wallZ(X0, X1, 0, DADO, SZ), tileM); b.add(wallZ(X0, X1, DADO, CEIL, SZ), paintM);
    // ---- trims: the teal pencil rail on the tiles, the teal skirting, the cream cornice (every wall run, both faces of the mirror wall)
    const teal = "#3f8f96", skirt = "#5fa8ac", cream = "#fbf2e4";
    const runZ = (z: number, s: number, x0: number, x1: number, skip?: [number, number]) => {
      const segs: [number, number][] = skip ? [[x0, skip[0]], [skip[1], x1]] : [[x0, x1]];
      for (const [a, bb] of segs) {
        if (bb - a < 0.01) continue;
        c.box(paint, a, DADO - 0.012, z, bb, DADO + 0.028, z + s * 0.03, teal);
        c.box(paint, a, 0, z, bb, 0.08, z + s * 0.022, skirt);
      }
      c.box(paint, x0, CEIL - 0.07, z, x1, CEIL, z + s * 0.05, cream);
    };
    runZ(BZ, 1, X0, X1); runZ(SZ, -1, X0, X1);
    runZ(MZ, -1, X0, X1, [ML - RAIL, MR + RAIL]); runZ(MZ2, 1, X0, X1, [ML - RAIL, MR + RAIL]);
    c.box(paint, 0, 1.938, BZ, X1, 1.978, BZ + 0.03, teal); c.box(paint, X1 - 0.03, 1.938, BZ, X1, 1.978, tz1, teal);   // the tub surround's rail
    for (const [x, s] of [[X0, 1], [X1, -1]] as [number, number][]) {
      const zs: [number, number][] = x === X0 ? [[BZ, DOOR.z0 - D.doorTrim], [DOOR.z1 + D.doorTrim, SZ]] : [[BZ, SZ]];
      for (const [a, bb] of zs) {
        c.box(paint, x, DADO - 0.012, a, x + s * 0.03, DADO + 0.028, bb, teal);
        c.box(paint, x, 0, a, x + s * 0.022, 0.08, bb, skirt);
      }
      c.box(paint, x, CEIL - 0.07, BZ, x + s * 0.05, CEIL, SZ, cream);
    }
    // ================================================== THE MIRROR FRAME (gold rails through the whole reveal) + THE VANITY BULBS
    {
      const z0 = MZ - 0.03, z1 = MZ2 + 0.03, yt = D.mirrorY1 + RAIL;
      for (const s of [-1, 1]) {
        const xo = D.mirrorX + s * (D.mirrorW / 2 + RAIL / 2);
        c.rbox(gold, RAIL, yt, z1 - z0, 0.014, TRS(xo, yt / 2, (z0 + z1) / 2), "#e8c070", 3);
        for (const [z, dz] of [[z0, -0.004], [z1, 0.004]] as [number, number][]) c.box(paint, xo - s * RAIL / 2, 0.02, z, xo - s * (RAIL / 2 - 0.016), D.mirrorY1, z + dz, "#b8843a");   // the inner lip
      }
      c.rbox(gold, D.mirrorW + 2 * RAIL, RAIL, z1 - z0, 0.014, TRS(D.mirrorX, D.mirrorY1 + RAIL / 2, (z0 + z1) / 2), "#e8c070", 3);
      for (const [z, dz] of [[z0, -0.004], [z1, 0.004]] as [number, number][]) c.box(paint, ML, D.mirrorY1, z, MR, D.mirrorY1 + 0.016, z + dz, "#b8843a");
      c.box(gold, ML, 0, z0, MR, D.mirrorY0, z1, "#d8a85a");
      // the bulbs: a brass socket collar on the rail face + a round warm bulb (both faces)
      const sock = (p: THREE.Vector3, s: number) => {
        c.cyl(gold, 0.028, 0.032, 0.026, 16, TRS(p.x, p.y, p.z - s * (D.bulbR * 0.8 + 0.013), 0, Math.PI / 2), "#c8984a");
        c.sph(bulbM, TRS(p.x, p.y, p.z, 0, 0, 0, D.bulbR), 16, "#ffffff");
      };
      for (const p of BULBS_ROOM) sock(p, -1);
      for (const p of BULBS_CAM) sock(p, 1);
    }
    // ================================================== THE FROSTED WINDOW (back wall, screen-left behind BEAN in the mirror-cams)
    {
      const { x0, x1, y0, y1, depth } = BWIN, zr = BZ - depth, fc = "#fbf8f0", t = 0.045;
      c.box(paint, x0, y0 - 0.01, zr, x1, y0, BZ, "#f0e4d4"); c.box(paint, x0, y1, zr, x1, y1 + 0.01, BZ, "#f0e4d4");
      c.box(paint, x0 - 0.01, y0, zr, x0, y1, BZ, "#f0e4d4"); c.box(paint, x1, y0, zr, x1 + 0.01, y1, BZ, "#f0e4d4");
      const glass = em([1.12, 1.04, 0.96], { map: T.frostTex(), emap: true });
      b.add(new THREE.PlaneGeometry(x1 - x0, y1 - y0), glass, TRS(wc, wy, zr + 0.01));
      const zs = zr + 0.03;
      c.box(paint, x0, y0, zs, x1, y0 + t, zs + 0.04, fc); c.box(paint, x0, y1 - t, zs, x1, y1, zs + 0.04, fc);
      c.box(paint, x0, y0, zs, x0 + t, y1, zs + 0.04, fc); c.box(paint, x1 - t, y0, zs, x1, y1, zs + 0.04, fc);
      c.box(paint, wc - 0.017, y0, zs + 0.005, wc + 0.017, y1, zs + 0.035, fc); c.box(paint, x0, wy - 0.017, zs + 0.005, x1, wy + 0.017, zs + 0.035, fc);
      // the architrave on the wall + a deep sill with a little succulent
      c.box(paint, x0 - 0.06, y1, BZ, x1 + 0.06, y1 + 0.06, BZ + 0.022, fc);
      for (const [a, bb] of [[x0 - 0.06, x0], [x1, x1 + 0.06]]) c.box(paint, a, y0, BZ, bb, y1 + 0.06, BZ + 0.022, fc);
      c.box(paint, x0 - 0.08, y0 - 0.035, zr, x1 + 0.08, y0, BZ + 0.09, "#ffffff");
      const px = x1 - 0.1, pz = BZ + 0.03, py = y0;
      c.lathe(paint, [[0.001, 0], [0.036, 0], [0.045, 0.065], [0.048, 0.07], [0.001, 0.07]], TRS(px, py, pz), 16, "#e88a5a");
      for (let k = 0; k < 8; k++) c.add(new THREE.ConeGeometry(0.015, 0.08, 5), paint, TRS(px + 0.02 * Math.cos(k * 0.8), py + 0.1, pz + 0.02 * Math.sin(k * 0.8), k, 0.45 * Math.cos(k * 0.8), 0.45 * Math.sin(k * 0.8)), k % 2 ? "#6ab07a" : "#4a9a64");
    }
    // ================================================== THE TUB (back-right) + its curtain
    {
      const [tx, , tz] = D.tub, hw = D.tubW / 2, hd = D.tubD / 2, ty = D.tubH, zf = tz + hd, zb = tz - hd, xl = tx - hw, xr = tx + hw;
      c.rbox(enamel, D.tubW, ty - 0.04, D.tubD, 0.06, TRS(tx, (ty - 0.04) / 2, tz), "#f8f6f0", 4);
      c.rbox(enamel, D.tubW + 0.03, 0.07, 0.1, 0.034, TRS(tx, ty - 0.035, zf - 0.03), "#ffffff", 4);
      c.rbox(enamel, D.tubW, 0.06, 0.08, 0.03, TRS(tx, ty - 0.03, zb + 0.04), "#ffffff", 4);
      for (const s of [-1, 1]) c.rbox(enamel, 0.1, 0.065, D.tubD - 0.04, 0.03, TRS(tx + s * (hw - 0.05), ty - 0.03, tz), "#ffffff", 4);
      c.box(paint, xl + 0.1, ty - 0.1, zb + 0.08, xr - 0.1, ty - 0.08, zf - 0.08, "#9ad8e8");
      for (let k = 0; k < 9; k++) c.add(lump(0.09 + 0.04 * Math.sin(k * 1.7), 0.05, 0.08, 40 + k, 0.2, 12), cloth, TRS(xl + 0.2 + k * 0.13, ty - 0.09, tz + 0.12 * Math.sin(k * 2.3)), "#fbfcff");
      c.box(paint, xl + 0.04, 0, zf - 0.03, xr - 0.04, 0.04, zf + 0.005, "#c8c4bc");
      // the chrome spout + two cross taps on the x1 wall, just over the rim
      const sx = X1, sy = ty + 0.2;
      c.cyl(chrome, 0.045, 0.045, 0.02, 18, TRS(sx - 0.01, sy, tz, 0, 0, Math.PI / 2), "#ffffff");
      c.rod(chrome, v3(sx, sy, tz), v3(sx - 0.16, sy, tz), 0.022, 12, "#ffffff");
      c.rod(chrome, v3(sx - 0.15, sy + 0.005, tz), v3(sx - 0.19, sy - 0.05, tz), 0.02, 12, "#ffffff");
      for (const dz of [-0.16, 0.16]) {
        c.cyl(chrome, 0.035, 0.035, 0.03, 16, TRS(sx - 0.015, sy + 0.1, tz + dz, 0, 0, Math.PI / 2), "#ffffff");
        c.rod(chrome, v3(sx, sy + 0.1, tz + dz), v3(sx - 0.08, sy + 0.1, tz + dz), 0.014, 10, "#ffffff");
        c.rod(chrome, v3(sx - 0.08, sy + 0.055, tz + dz), v3(sx - 0.08, sy + 0.145, tz + dz), 0.012, 8, "#ffffff");
        c.rod(chrome, v3(sx - 0.08, sy + 0.1, tz + dz - 0.045), v3(sx - 0.08, sy + 0.1, tz + dz + 0.045), 0.012, 8, "#ffffff");
        c.sph(paint, TRS(sx - 0.092, sy + 0.1, tz + dz, 0, 0, 0, 0.014), 8, dz < 0 ? "#e84a4a" : "#3a8ad8");
      }
      // the curtain rail (chrome, x1 wall -> a ceiling drop rod at the left end) + the striped curtain bunched at the right end
      const ry = 2.06, rz = zf + 0.03;
      c.rod(chrome, v3(xl + 0.04, ry, rz), v3(X1, ry, rz), 0.013, 10, "#ffffff");
      // an L-shaped rail: the short return leg runs back to the back wall (no drop rod hanging over BEAN's head in the mirror-cams)
      c.rod(chrome, v3(xl + 0.04, ry, rz), v3(xl + 0.04, ry, BZ), 0.013, 10, "#ffffff");
      c.sph(chrome, TRS(xl + 0.04, ry, rz, 0, 0, 0, 0.016), 10, "#ffffff");
      c.cyl(chrome, 0.03, 0.03, 0.012, 14, TRS(xl + 0.04, ry, BZ + 0.006, 0, Math.PI / 2), "#ffffff");
      c.cyl(chrome, 0.03, 0.03, 0.012, 14, TRS(X1 - 0.006, ry, rz, 0, 0, Math.PI / 2), "#ffffff");
      const cx0 = xr - 0.5, cx1 = X1 - 0.03, cg = curtain(cx0, cx1, 0.32, ry - 0.03, rz, 0.035, 34, 3.1);
      const uv = cg.getAttribute("uv") as THREE.BufferAttribute, cp = cg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, cp.getX(i) * 1.6, cp.getY(i));
      c.add(cg, imat(S, { map: T.curtainTex(), rim: 0.2 }));
      for (let k = 0; k < 9; k++) c.torus(chrome, 0.016, 0.003, TRS(cx0 + 0.02 + k * ((cx1 - cx0 - 0.04) / 8), ry, rz, Math.PI / 2), "#ffffff");
      // a fluffy bath mat in front of the tub
      c.rbox(cloth, 0.7, 0.014, 0.42, 0.007, TRS(tx - 0.05, 0.007, zf + 0.36), "#7ac8d8", 2);
      c.rbox(cloth, 0.62, 0.016, 0.34, 0.007, TRS(tx - 0.05, 0.008, zf + 0.36), "#a8e0e8", 2);
    }
    // ================================================== THE DOORWAY (x0 wall) + THE HALL STUB
    {
      const { z0, z1, h, xh } = DOOR, tr = D.doorTrim, wd = "#b8743a", wdk = "#8a5428";
      // lined jambs + head (the wall's thickness), casings on both faces (+ plinth blocks), the threshold
      c.box(wood, xh, 0, z0 - 0.02, X0, h, z0, wd); c.box(wood, xh, 0, z1, X0, h, z1 + 0.02, wd); c.box(wood, xh, h, z0 - 0.02, X0, h + 0.02, z1 + 0.02, wd);
      for (const [x, s] of [[X0, 1], [xh, -1]] as [number, number][]) {
        c.box(wood, x, 0, z0 - tr, x + s * 0.025, h + tr, z0, wd); c.box(wood, x, 0, z1, x + s * 0.025, h + tr, z1 + tr, wd);
        c.box(wood, x, h, z0 - tr, x + s * 0.025, h + tr, z1 + tr, wd);
        c.box(wood, x, 0, z0 - tr - 0.01, x + s * 0.035, 0.16, z0, wdk); c.box(wood, x, 0, z1, x + s * 0.035, 0.16, z1 + tr + 0.01, wdk);
      }
      c.box(wood, xh, 0, z0, X0, 0.012, z1, wdk);
      // the door leaf: open 90 deg into the hall, hinged on the FRONT jamb, lying along -x (panelled, a brass knob): the lit hall + its
      // print + sconce read through the doorway behind the friend
      const lz = z1 + 0.045, lx0 = xh - 0.035, lx1 = xh - 0.035 - 2 * D.doorHW + 0.02;
      c.box(wood, lx1, 0.01, lz - 0.02, lx0, h - 0.01, lz + 0.02, "#c8844a");
      for (const [ya, yb] of [[0.18, 0.92], [1.08, 1.86]]) c.box(wood, lx1 + 0.1, ya, lz - 0.03, lx0 - 0.1, yb, lz - 0.02, "#b8743a");
      c.sph(gold, TRS(lx1 + 0.08, 1.0, lz - 0.055, 0, 0, 0, 0.03), 10, "#e8c070");
      for (const y of [0.25, 1.75]) c.cyl(gold, 0.012, 0.012, 0.1, 8, TRS(lx0, y, lz), "#c8984a");
      // the hall: boards, warm wallpaper over a wood wainscot, a cornice, the end wall's framed print + glowing sconce
      const hx0 = HALL.x0, hz0 = HALL.z0, hz1 = HALL.z1;
      b.add(flat(hx0, hz0, xh, hz1, 0.001), hallFloor);
      b.add(flat(hx0, hz0, xh, hz1, CEIL), ceilM);
      b.add(wallX(hx0, hz0, hz1, 0, CEIL), hallPaper);
      b.add(wallZ(hx0, xh, 0, CEIL, hz0), hallPaper); b.add(wallZ(hx0, xh, 0, CEIL, hz1), hallPaper);
      b.add(wallX(xh, hz0, hz1, 0, CEIL, [[z0 - tr, z1 + tr, 0, h + tr]]), hallPaper);
      c.box(wood, hx0, 0, hz0, hx0 + 0.02, 0.9, hz1, "#d8a060"); c.box(wood, hx0, 0.88, hz0, hx0 + 0.04, 0.93, hz1, wd);
      for (const z of [hz0, hz1]) { const s = z === hz0 ? 1 : -1; c.box(wood, hx0, 0, z, xh, 0.9, z + s * 0.02, "#d8a060"); c.box(wood, hx0, 0.88, z, xh, 0.93, z + s * 0.04, wd); }
      c.box(paint, hx0, CEIL - 0.06, hz0, hx0 + 0.05, CEIL, hz1, cream);
      const pz = D.doorZ - 0.58;   // (the friend cam sees the hall's end wall at z ~ doorZ - 0.6 .. -1.2 through the doorway)
      c.box(wood, hx0, 1.2, pz - 0.26, hx0 + 0.025, 1.82, pz + 0.26, "#c8a070");
      b.add(new THREE.PlaneGeometry(0.42, 0.52), imat(S, { map: T.printTex(), self: [0.12, 0.1, 0.08], rim: 0.02 }), TRS(hx0 + 0.027, 1.51, pz, Math.PI / 2));
      const sp = SCONCE;
      c.cyl(gold, 0.05, 0.05, 0.02, 16, TRS(hx0 + 0.01, sp.y - 0.08, sp.z, 0, 0, Math.PI / 2), "#c8984a");
      c.rod(gold, v3(hx0 + 0.01, sp.y - 0.08, sp.z), v3(sp.x, sp.y - 0.08, sp.z), 0.01, 8, "#c8984a");
      c.lathe(em([0.9, 0.78, 0.55]), [[0.012, 0], [0.04, 0.02], [0.07, 0.09], [0.075, 0.1]], TRS(sp.x, sp.y - 0.08, sp.z), 18, "#ffffff");
      c.sph(bulbM, TRS(sp.x, sp.y - 0.01, sp.z, 0, 0, 0, 0.026), 12, "#ffffff");
    }
    // ================================================== THE SINK (room face, screen-right of the mirror) + the towel rail + the corners
    {
      const [sx] = D.sink, bz = MZ - 0.21;
      c.lathe(enamel, [[0.001, 0], [0.11, 0], [0.085, 0.06], [0.07, 0.4], [0.075, 0.7], [0.001, 0.7]], TRS(sx, 0, bz + 0.04), 20, "#f8f6f0");
      c.rbox(enamel, 0.5, 0.16, 0.42, 0.06, TRS(sx, 0.78, bz), "#fbfaf6", 4);
      c.box(paint, sx - 0.18, 0.84, MZ - 0.36, sx + 0.18, 0.862, MZ - 0.08, "#d8eef4");
      c.rod(chrome, v3(sx, 0.86, MZ - 0.04), v3(sx, 0.98, MZ - 0.04), 0.016, 10, "#ffffff");
      c.rod(chrome, v3(sx, 0.98, MZ - 0.04), v3(sx, 0.97, MZ - 0.16), 0.014, 10, "#ffffff");
      for (const dx of [-0.11, 0.11]) { c.cyl(chrome, 0.022, 0.026, 0.05, 12, TRS(sx + dx, 0.885, MZ - 0.05), "#ffffff"); c.sph(paint, TRS(sx + dx, 0.915, MZ - 0.05, 0, 0, 0, 0.012), 8, dx < 0 ? "#e84a4a" : "#3a8ad8"); }
      // the towel rail + a draped coral towel (x1 wall)
      const [, ty, tz] = D.towel, x = X1;
      c.rod(chrome, v3(x - 0.08, ty, tz - 0.32), v3(x - 0.08, ty, tz + 0.32), 0.014, 10, "#ffffff");
      for (const z of [tz - 0.32, tz + 0.32]) { c.rod(chrome, v3(x, ty, z), v3(x - 0.08, ty, z), 0.012, 8, "#ffffff"); c.cyl(chrome, 0.03, 0.03, 0.012, 14, TRS(x - 0.006, ty, z, 0, 0, Math.PI / 2), "#ffffff"); }
      const towM = imat(S, { map: T.towelTex("coral", "#f48a7a", "#fbf2e2"), rim: 0.3 });
      for (const s of [-1, 1]) {
        const tw = new THREE.PlaneGeometry(0.5, 0.5, 10, 10), tp = tw.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < tp.count; i++) tp.setZ(i, 0.012 * Math.sin(tp.getX(i) * 24));
        tw.computeVertexNormals(); tw.rotateY(Math.PI / 2);
        c.add(tw, towM, TRS(x - 0.08 + s * 0.022, ty - 0.25, tz));
      }
      c.rbox(towM, 0.06, 0.05, 0.5, 0.024, TRS(x - 0.08, ty + 0.005, tz), "#ffffff");
      // a wicker basket (back-left corner) with a folded towel, a snake plant (front-left corner)
      c.lathe(paint, [[0.001, 0], [0.16, 0], [0.2, 0.42], [0.205, 0.44], [0.18, 0.44], [0.14, 0.05], [0.001, 0.05]], TRS(-1.3, 0, -2.36), 22, "#c89e60");
      for (let k = 0; k < 6; k++) c.torus(paint, 0.168 + k * 0.0066, 0.006, TRS(-1.3, 0.06 + k * 0.07, -2.36, 0, Math.PI / 2), "#9a7444");
      c.add(lump(0.16, 0.07, 0.15, 77, 0.2, 14), cloth, TRS(-1.3, 0.43, -2.36), "#f48a7a");
      const px = -1.3, pz = 0.12;
      c.lathe(paint, [[0.001, 0], [0.12, 0], [0.15, 0.3], [0.155, 0.32], [0.001, 0.32]], TRS(px, 0, pz), 18, "#f4f0e4");
      for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU + 0.3; c.add(new THREE.ConeGeometry(0.03, 0.62 + 0.12 * Math.sin(k * 2.1), 4), paint, TRS(px + Math.cos(a) * 0.05, 0.6, pz + Math.sin(a) * 0.05, a, 0.18 * Math.cos(a), 0.18 * Math.sin(a), [1, 1, 0.35]), k % 2 ? "#4a8a44" : "#6aa84e"); }
    }
    // ================================================== THE CEILING LAMP (a warm frosted dome on a brass ring: visible, soft)
    {
      const p = CEIL_LAMP;
      c.cyl(gold, 0.16, 0.16, 0.025, 28, TRS(p.x, CEIL - 0.0125, p.z), "#c8984a");
      c.add(new THREE.SphereGeometry(0.14, 24, 10, 0, TAU, Math.PI / 2, Math.PI / 2), em([1.05, 0.95, 0.78]), TRS(p.x, CEIL - 0.025, p.z, 0, 0, 0, [1, 0.45, 1]), "#ffffff");
    }
    b.build(G, false); c.build(G, false);   // the set casts NO world shadows (the walls would shade the low sun; the aperture lights the room)
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const S = this.S, rg = RIG, sun = worldSun(id);
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.1; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, this.ap); setAperture(S, 1, null);
    // two soft leaf blobs at the window's lower-left (the plant outside): (aperture u, v, radius)
    (S.u.uLf.value as THREE.Vector3[]).forEach((L, i) => (i === 0 ? L.set(-0.2, -0.24, 0.07) : i === 1 ? L.set(-0.11, -0.31, 0.06) : L.set(0, 0, 0)));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...BATH);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, MZ);
    (S.u.uBB0.value as THREE.Vector3).set(X0, 0, MZ2); (S.u.uBB1.value as THREE.Vector3).set(X1, CEIL, SZ);
    S.u.uAO.value = 0.5;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    for (const v of S.u.uSp2C.value as THREE.Vector3[]) v.set(0, 0, 0);
    (S.u.uBand.value as THREE.Vector4).set(0, 1, 0, 0);
    const wc = (BWIN.x0 + BWIN.x1) / 2, wy = (BWIN.y0 + BWIN.y1) / 2, bx = D.mirrorX + D.bulbX;
    const L: LDef[] = [
      { p: W(wc, wy - 0.05, BZ + 0.3), c: rg.win, r: 0.75 },                                     // the window's warm glow round its frame
      { p: W(wc + 0.4, 0.5, BZ + 1.1), c: [rg.win[0] * 0.35, rg.win[1] * 0.3, rg.win[2] * 0.25], r: 1.1 },   // warm window bounce low in the room
      { p: W(-bx, 1.25, MZ - 0.22), c: rg.bulb, r: 0.75 }, { p: W(bx, 1.25, MZ - 0.22), c: rg.bulb, r: 0.75 },   // the vanity bulbs (room side)
      { p: W(-bx, 1.2, MZ2 + 0.3), c: rg.bulbCam, r: 0.9 }, { p: W(bx, 1.2, MZ2 + 0.3), c: rg.bulbCam, r: 0.9 }, // the vanity bulbs (camera side)
      { p: W(0.1, 1.9, -1.1), c: rg.cool, r: 2.4 },                                              // the cool sky fill (blue shade)
      { p: W(D.hallX + 0.9, 1.95, D.doorZ), c: rg.hall, r: 1.1 },                                // the hall's warm light
      { p: W(SCONCE.x + 0.1, SCONCE.y, SCONCE.z), c: [rg.hall[0] * 0.8, rg.hall[1] * 0.7, rg.hall[2] * 0.5], r: 0.5 },
      { p: W(CEIL_LAMP.x, CEIL - 0.25, CEIL_LAMP.z), c: rg.lamp, r: 1.2 },                        // the ceiling lamp (the ceiling stays warm, never a hole)
      { p: W(0, 1.8, 2.8), c: rg.side, r: 2.4 },                                                 // the mirror side's soft fill
      { p: W(D.tub[0] + 0.2, 0.9, D.tub[2] + 0.1), c: rg.tub, r: 0.8 },                         // cool blue in the tub corner
    ];
    setLights(S, L, rg.au, rg.ad);
    for (const [m, e] of this.ems) (m.uniforms.uEm.value as THREE.Vector3).set(...e);
  }
}
