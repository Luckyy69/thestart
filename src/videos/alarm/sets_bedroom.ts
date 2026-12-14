// OWNER: agent a (sets). THE BEDROOM (local to ROOM; shots 1 + 5 look "predawn" = THE LOOP, shot 3 look "sunrise"). A small, CLOSED, cosy
// cartoon bedroom lit by the WORLD rig (two-tone + the sun's shadow map: the low sun ROOM_SUN 270 / 4 sits behind the back wall and only
// shines in through THE WINDOW) + lightfx (the clock's amber glow, the streetlamp, the sunrise halo + feathered window beams + haze).
//   SHELL: dusty-blue star WALLPAPER above a deeper-blue panelled WAINSCOT (a cream dado rail), a cream skirting + ceiling cove, warm honey
//     floor boards + a round terracotta rug; baked soft blue AO in the corners + under the bed; an outer shell (closed for the shadow map:
//     never a floating box set).
//   THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H) above the bed: a deep reveal, a white frame + glazing bars + a sill, a curtain rod, mustard
//     curtains TIED OPEN; OUTSIDE: a sky card + the town's rooftops + ONE far streetlamp ("predawn"), the golden sky + THE SUN DISC rising
//     over the roofs ("sunrise": painted, placed so it sits INSIDE the pane from C3surprise: ROOM_SUN_P).
//   THE DOOR (DOOR_C, DOOR_W x DOOR_H) right of the bed: a white architrave, the cream panel door standing OPEN into a short warm-lit
//     HALLWAY (a night-light sconce = a visible warm source, a runner, a blank picture).
//   THE BED: a honey-wood frame, a tall ROUNDED HEADBOARD at BED_X0 (screen-left) + a lower footboard at BED_X1 (both just OUTSIDE
//     BED_X0..BED_X1), the mattress (a pale sheet edge). NO 3D pillow / quilt (BEAN's card draws both); nothing of ours in front of the card
//     plane BEAN_CARD_Z over BED_X0..BED_X1 above the mattress.
//   DRESSING: a framed blank moon picture right of the window, a DRESSER against the right wall (DRESSER_TOP: props stands its lamp / books
//     on it), a low toy shelf on the left wall. The bedside table + clock are body's.
// The watermark corner (inWatermarkOf: every bedroom camera hold) = plain wall: dressing there is dropped.
import * as THREE from "three";
import { ROOM, camAt } from "./story";
import { ROOMD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rugTex, boardsTex } from "./sets_ghkit";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_alkit";
import * as T from "./sets_altex";

const H = ROOMD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const TH = 0.2;                                // the back wall's thickness (the window + door reveals)
const DADO = 0.88;                             // the wainscot top
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(ROOM[0] + x, ROOM[1] + y, ROOM[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([1, 3, 5], W(x, y, z), rad, true);
const WX0 = H.window[0] - H.windowW / 2, WX1 = H.window[0] + H.windowW / 2, WY0 = H.window[1] - H.windowH / 2, WY1 = H.window[1] + H.windowH / 2;
const DX0 = H.door[0] - H.doorW / 2, DX1 = H.door[0] + H.doorW / 2, DH = H.doorH;
/** THE DRESSER (local): against the right wall; props stands its things on DRESSER_TOP (x, y, z = the top centre) */
export const DRESSER_TOP: [number, number, number] = [X1 - 0.24, 0.86, 0.75];
/** the sky card + the town card distances behind the back wall */
const SKY_Z = BZ - 6.5, TOWN_Z = BZ - 2.6, TOWN_W = 8, TOWN_H = 4, TOWN_Y = 1.82, SKY_Y = 5.4;
/** THE VISIBLE SUN (local, "sunrise"): on the line from C3surprise's lens through the window's lower-right pane, just in front of the sky
 *  card (so it always sits INSIDE the window from the surprise camera, rising over the roofs) */
const SUN_CAM = (() => { const c = camAt(3, 497).pos; return V3(c[0] - ROOM[0], c[1] - ROOM[1], c[2] - ROOM[2]); })();
const SUN_WIN = V3(WX0 + 0.8 * H.windowW, WY0 + 0.4 * H.windowH, BZ);
export const ROOM_SUN_D = (SUN_CAM.z - (SKY_Z + 0.4)) / Math.max(0.2, (SUN_CAM.z - SUN_WIN.z) / SUN_WIN.distanceTo(SUN_CAM));
export const ROOM_SUN_P = SUN_WIN.clone().sub(SUN_CAM).normalize().multiplyScalar(ROOM_SUN_D).add(SUN_CAM);
/** the far streetlamp's lamp head (local, on the town card: lightfx glows it in "predawn") */
export const STREETLAMP_P = V3(-TOWN_W / 2 + TOWN_W * (T.LAMP_U + 36 / 2048), TOWN_Y + TOWN_H / 2 - TOWN_H * (T.LAMP_V / 1024), TOWN_Z + 0.05);
/** the hall's night-light bulb (local: lightfx glows it) */
export const HALL_LAMP_P = V3(DX1 + 0.25, 1.64, BZ - TH - 1.1 + 0.07);
/** the window opening (local): [x0, x1, y0, y1, z] */
export const WIN_RECT = [WX0, WX1, WY0, WY1, BZ] as const;

const AO = C("#2a3070"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.35, 0.4); add(p.x - X0, 0.5, 0.4); add(X1 - p.x, 0.5, 0.4); add(p.z - BZ, 0.45, 0.32); add(FZ - p.z, 0.6, 0.3); add(CEIL - p.y, 0.35, 0.35);
  // under + round the bed (a soft contact shadow on the floor)
  if (p.y < 0.05) {
    const dx = Math.max(H.bedX0 - 0.05 - p.x, 0, p.x - H.bedX1 - 0.1), dz = Math.max(0, p.z - H.bedZ1);
    k = 1 - (1 - k) * (1 - 0.6 * Math.exp(-Math.hypot(dx, dz) / 0.22));
  }
  return WHITE.clone().lerp(AO, Math.min(0.62, k * 0.85));
};
/** a gathered, TIED-BACK curtain: hangs from the rod (xa..xb at yTop), pinched toward the tie (xt at yTie), flaring to the hem (yBot) */
const drape = (xa: number, xb: number, xt: number, yTop: number, yTie: number, yBot: number, z: number, seed: number) => {
  const nu = 28, nv = 22, pos: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    const v = j / nv, y = yTop - (yTop - yBot) * v;
    const pinch = y > yTie ? 1 - ((yTop - y) / (yTop - yTie)) * 0.82 : 0.18 + 0.5 * ((yTie - y) / (yTie - yBot)) ** 1.2;
    const half = ((xb - xa) / 2) * pinch, cx = xt + ((xa + xb) / 2 - xt) * Math.min(1, pinch * 1.05);
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, x = cx - half + 2 * half * u, s = Math.sin(u * 9.5 + seed);
      pos.push(x, y, z + (0.018 + 0.03 * pinch) * s + 0.04 * Math.sin(u * Math.PI));
      const c = 0.72 + 0.28 * (0.5 + 0.5 * s); cl.push(c, c * 0.98, c * 0.96);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, e, c, a, c, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a rounded-top board in the z-y plane (shape u = world z), extruded `d` toward -x (placed with TRS(x, 0, 0, -PI / 2)) */
const arched = (z0: number, z1: number, y0: number, yS: number, yTop: number, d: number) => {
  const s = new THREE.Shape(), zc = (z0 + z1) / 2;
  s.moveTo(z0, y0); s.lineTo(z1, y0); s.lineTo(z1, yS);
  s.bezierCurveTo(z1, yS + (yTop - yS) * 0.75, zc + (z1 - zc) * 0.55, yTop, zc, yTop);
  s.bezierCurveTo(zc - (zc - z0) * 0.55, yTop, z0, yS + (yTop - yS) * 0.75, z0, yS);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 18 });
};

export class RoomShell {
  root = new THREE.Group();
  private outPre = new THREE.Group(); private outSun = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...ROOM);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const mPaper = hm("alrPaper", { map: rep2(T.bedPaperTex(), 1 / 0.6, 1 / 0.6), vertexColors: true });
    const mWain = hm("alrWain", { map: rep2(T.bedWainTex(), 1 / 0.8, 1 / DADO), vertexColors: true });
    const mFloor = hm("alrFloor", { map: rep2(boardsTex("alBoards", "#c88a50", "#7a4a2a", "#f0c088"), 1, 1), vertexColors: true });
    const mCeil = hm("alrCeil", { vertexColors: true }), mTrim = hm("alrTrim", { vertexColors: true }), mShell = hm("alrShell", { vertexColors: true });
    const mWood = hp("alrWood", { vertexColors: true, shininess: 30, specular: "#5a4030" }), mCloth = hm("alrCloth", { vertexColors: true, side: THREE.DoubleSide });
    const mPaint = hm("alrPaint", { vertexColors: true }), mBrass = hp("alrBrass", { vertexColors: true, shininess: 60 });
    const mHall = hm("alrHall", { vertexColors: true, emissive: C("#3a2410") });
    // ================================================== SHELL
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.25, (p) => ao(p).multiply(C("#f2e6d4"))), mCeil);
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const lo = holes.map((h) => [h[0], h[1], Math.max(0, h[2]), Math.min(DADO, h[3])] as [number, number, number, number]).filter((h) => h[3] > h[2]);
      const hi = holes.map((h) => [h[0], h[1], Math.max(DADO, h[2]), Math.min(CEIL, h[3])] as [number, number, number, number]).filter((h) => h[3] > h[2]);
      B.add(surf(o, U, Y, u0, u1, 0, DADO, lo, 0.15, ao), mWain);
      B.add(surf(o, U, Y, u0, u1, DADO, CEIL, hi, 0.15, ao), mPaper);
    };
    wall(V(0, 0, BZ), X, X0, X1, [[WX0, WX1, WY0, WY1], [DX0, DX1, 0, DH]]);
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wall(V(X1, 0, 0), Z, BZ, FZ);
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // the dado rail, the skirting, the ceiling cove (cream, round every wall; the door's architrave interrupts them on the back wall)
    const cream = "#f4ead6";
    for (const [a, b] of [[X0, DX0 - 0.09], [DX1 + 0.09, X1]]) { B.box(mTrim, a, DADO - 0.02, BZ, b, DADO + 0.035, BZ + 0.03, cream); B.box(mTrim, a, 0, BZ, b, 0.11, BZ + 0.022, cream); }
    B.box(mTrim, X0, CEIL - 0.08, BZ, X1, CEIL, BZ + 0.06, cream);
    for (const [x, s] of [[X0, 1], [X1, -1]] as [number, number][]) {
      B.box(mTrim, x, DADO - 0.02, BZ, x + s * 0.03, DADO + 0.035, FZ, cream); B.box(mTrim, x, 0, BZ, x + s * 0.022, 0.11, FZ, cream); B.box(mTrim, x, CEIL - 0.08, BZ, x + s * 0.06, CEIL, FZ, cream);
    }
    B.box(mTrim, X0, DADO - 0.02, FZ - 0.03, X1, DADO + 0.035, FZ, cream); B.box(mTrim, X0, 0, FZ - 0.022, X1, 0.11, FZ, cream);
    // the outer shell (closed for the sun's shadow map): the holed back slab, sides, front, roof, floor
    const sh = "#2a2a4a";
    B.add(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), [rectPts(WX0, WX1, WY0, WY1), rectPts(DX0, DX1, 0.004, DH)], (u, v) => V(u, v, BZ - TH)), mShell, undefined, sh);
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, sh); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, CEIL + 0.005, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, sh); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.004, FZ + WT, sh);
    // ================================================== THE WINDOW: reveal, frame, bars, sill, rod, curtains
    {
      const rv = "#e8e2f4", fr = "#fbf6ee", f = 0.075, dz = 0.035;
      B.box(mPaint, WX0, WY0 - 0.004, BZ - TH, WX1, WY0, BZ, rv); B.box(mPaint, WX0, WY1, BZ - TH, WX1, WY1 + 0.004, BZ, rv);
      B.box(mPaint, WX0 - 0.004, WY0, BZ - TH, WX0, WY1, BZ, rv); B.box(mPaint, WX1, WY0, BZ - TH, WX1 + 0.004, WY1, BZ, rv);
      B.box(mTrim, WX0 - f, WY1, BZ, WX1 + f, WY1 + f, BZ + dz, fr);
      for (const x of [WX0 - f, WX1]) B.box(mTrim, x, WY0, BZ, x + f, WY1, BZ + dz, fr);
      // the sash frame + glazing bars (set back in the reveal)
      const zs = BZ - TH * 0.55, b = 0.035, bt = 0.045;
      B.box(mTrim, WX0, WY0, zs - bt / 2, WX1, WY0 + 0.05, zs + bt / 2, fr); B.box(mTrim, WX0, WY1 - 0.05, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      B.box(mTrim, WX0, WY0, zs - bt / 2, WX0 + 0.05, WY1, zs + bt / 2, fr); B.box(mTrim, WX1 - 0.05, WY0, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      const xm = (WX0 + WX1) / 2, ym = WY0 + H.windowH * 0.64;
      B.box(mTrim, xm - b / 2, WY0, zs - bt / 2, xm + b / 2, WY1, zs + bt / 2, fr);
      B.box(mTrim, WX0, ym - b / 2, zs - bt / 2, WX1, ym + b / 2, zs + bt / 2, fr);
      // the sill (a deep white ledge into the room) + its apron
      B.rbox(mTrim, H.windowW + 0.26, 0.045, 0.17, 0.015, TRS(xm, WY0 - 0.022, BZ + 0.05), fr);
      B.box(mTrim, WX0 - 0.03, WY0 - 0.12, BZ, WX1 + 0.03, WY0 - 0.045, BZ + 0.025, fr);
      // the curtain rod + finials + wall brackets
      const ry = WY1 + 0.17, rz = BZ + 0.13, ra = WX0 - 0.22, rb = WX1 + 0.42;
      B.rod(mBrass, V(ra, ry, rz), V(rb, ry, rz), 0.014, 10, "#d8a83a");
      for (const x of [ra, rb]) { B.sph(mBrass, TRS(x, ry, rz, 0, 0, 0, 0.035), 12, "#f0c860"); const xb = x + (x < xm ? 0.06 : -0.06); B.rod(mBrass, V(xb, ry, BZ), V(xb, ry, rz), 0.01, 6, "#c8902a"); }
      // the curtains: mustard, gathered + TIED OPEN at both sides (a rust tie-band)
      const mCur = hm("alrCurtain", { vertexColors: true, side: THREE.DoubleSide, color: C("#f0b83a") });
      const yt = WY0 + 0.3, yb = WY0 - 0.2;
      // (the LEFT curtain is dropped when any held bedroom camera puts it in the watermark corner)
      const leftOk = ![ry - 0.1, yt, (yt + yb) / 2].some((y) => corner(WX0 - 0.06, y, BZ + 0.1, 0.1));
      if (leftOk) B.add(drape(ra + 0.03, WX0 + 0.12, WX0 - 0.08, ry - 0.03, yt, yb, BZ + 0.1, 0.3), mCur);
      B.add(drape(WX1 - 0.1, rb - 0.04, WX1 + 0.2, ry - 0.03, yt, yb, BZ + 0.1, 1.7), mCur);
      for (const x of leftOk ? [WX0 - 0.08, WX1 + 0.2] : [WX1 + 0.2]) B.add(new THREE.TorusGeometry(0.075, 0.018, 8, 24), mCloth, TRS(x, yt, BZ + 0.12, 0, Math.PI / 2, 0, [1.0, 1, 0.6]), "#c0702a");
    }
    // ================================================== THE DOOR: architrave, reveal, THE HALLWAY behind, the open leaf
    {
      const fr = "#fbf6ee", f = 0.085;
      B.box(mTrim, DX0 - f, DH, BZ, DX1 + f, DH + f, BZ + 0.035, fr);
      for (const x of [DX0 - f, DX1]) B.box(mTrim, x, 0, BZ, x + f, DH, BZ + 0.035, fr);
      B.box(mPaint, DX0 - 0.004, 0, BZ - TH, DX0, DH, BZ, "#f0e8dc"); B.box(mPaint, DX1, 0, BZ - TH, DX1 + 0.004, DH, BZ, "#f0e8dc"); B.box(mPaint, DX0, DH, BZ - TH, DX1, DH + 0.004, BZ, "#f0e8dc");
      B.box(mWood, DX0, 0, BZ - TH, DX1, 0.012, BZ, "#a8683c");
      // THE HALL (a warm night-light; its own batch: no sun shadows in it)
      const hx0 = DX0 - 0.01, hx1 = DX1 + 1.0, hz0 = BZ - TH, hz1 = BZ - TH - 1.1, hy = 2.35, Bh = new Bat();   // (kept clear of the window's view)
      const warm = (p: THREE.Vector3) => { const u = Math.min(1, p.distanceTo(HALL_LAMP_P) / 2.2); return C("#fff0d8").lerp(C("#a07878"), u); };
      const mHf = hm("alrHallF", { map: rep2(T.honeyBoardTex(), 1, 1), vertexColors: true, emissive: C("#24140a") });
      Bh.add(surf(V(0, 0, 0), X, V(0, 0, -1), hx0, hx1, -hz0, -hz1, [], 0.2, warm), mHf);
      Bh.add(surf(V(hx0, 0, 0), V(0, 0, -1), Y, -hz0, -hz1, 0, hy, [], 0.2, (p) => warm(p).multiply(C("#f4c8a0"))), mHall);
      Bh.add(surf(V(hx1, 0, 0), Z, Y, hz1, hz0, 0, hy, [], 0.2, (p) => warm(p).multiply(C("#f4c8a0"))), mHall);
      Bh.add(surf(V(0, 0, hz1), X, Y, hx0, hx1, 0, hy, [], 0.2, (p) => warm(p).multiply(C("#e8b890"))), mHall);
      Bh.add(surf(V(0, hy, 0), X, Z, hx0, hx1, hz1, hz0, [], 0.2, (p) => warm(p).multiply(C("#f0dcc0"))), mHall);
      Bh.box(mCloth, (hx0 + hx1) / 2 - 0.28, 0.002, hz1 + 0.15, (hx0 + hx1) / 2 + 0.28, 0.01, hz0 - 0.05, "#c84a4a");
      // a blank picture on the hall's end wall + the night-light sconce on its left wall (the visible warm source: lightfx glows it)
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.27), hm("alrHallPic", { map: T.bedPicTex(), emissive: C("#302010") }));
      pic.position.set(DX1 + 0.72, 1.45, hz1 + 0.032); R.add(pic);
      Bh.rbox(mWood, 0.42, 0.35, 0.03, 0.01, TRS(DX1 + 0.72, 1.45, hz1 + 0.015), "#a8683c");
      Bh.rbox(mBrass, 0.1, 0.15, 0.03, 0.01, TRS(HALL_LAMP_P.x, HALL_LAMP_P.y - 0.06, hz1 + 0.015), "#d8a83a");
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.5, 0.95), fog: false }));
      bulb.position.copy(HALL_LAMP_P); bulb.layers.set(NOINK); R.add(bulb);
      for (const m of Bh.build(R, false)) m.receiveShadow = false;
      B.box(mShell, hx0 - 0.04, -0.3, hz1 - 0.1, hx0 - 0.004, hy + 0.2, hz0, sh); B.box(mShell, hx1 + 0.004, -0.3, hz1 - 0.1, hx1 + 0.1, hy + 0.2, hz0, sh);
      B.box(mShell, hx0 - 0.04, hy + 0.004, hz1 - 0.1, hx1 + 0.1, hy + 0.2, hz0, sh); B.box(mShell, hx0 - 0.04, -0.3, hz1 - 0.1, hx1 + 0.1, hy + 0.2, hz1 - 0.004, sh);
      // THE DOOR LEAF: a cream four-panel door standing OPEN into the hall (hinged at the right jamb, swung ~80 deg)
      const lw = H.doorW - 0.03, L = TRS(DX1 - 0.03, 0, BZ - TH - 0.01, -1.38);
      const add = (g: THREE.BufferGeometry, m: THREE.Material, mx: THREE.Matrix4, col: string) => B.add(g, m, L.clone().multiply(mx), col);
      add(new THREE.BoxGeometry(lw, DH - 0.02, 0.04), mPaint, TRS(-lw / 2, (DH - 0.02) / 2 + 0.01, 0), "#f2e4c8");
      for (const [py, ph] of [[0.55, 0.7], [1.45, 0.75]]) for (const px of [-lw * 0.28, -lw * 0.72]) add(new THREE.BoxGeometry(lw * 0.34, ph, 0.012), mPaint, TRS(px, py, 0.024), "#e6d4b2");
      add(new THREE.SphereGeometry(0.03, 10, 8), mBrass, TRS(-lw + 0.07, 1.0, 0.04), "#f0c860");
    }
    // ================================================== THE BED (honey wood; nothing above the mattress in front of BEAN's card)
    {
      const wood = "#c8945a", woodDk = "#9a6438", z0 = H.bedZ0, z1 = H.bedZ1, my = H.mattressY;
      // headboard (rounded top) just outside BED_X0, a lighter inset panel, two posts
      B.add(arched(z0 + 0.03, z1 - 0.03, 0.12, H.headboardH - 0.2, H.headboardH, 0.05), mWood, TRS(H.bedX0 - 0.012, 0, 0, -Math.PI / 2), wood);
      B.add(arched(z0 + 0.16, z1 - 0.16, 0.62, H.headboardH - 0.3, H.headboardH - 0.12, 0.006), mWood, TRS(H.bedX0 + 0.006, 0, 0, -Math.PI / 2), "#dcae72");
      for (const z of [z0 + 0.04, z1 - 0.03]) { B.cyl(mWood, 0.038, 0.042, H.headboardH - 0.05, 14, TRS(H.bedX0 - 0.04, (H.headboardH - 0.05) / 2, z), woodDk); B.cyl(mWood, 0.05, 0.05, 0.03, 14, TRS(H.bedX0 - 0.04, H.headboardH - 0.04, z), wood); }
      // footboard (lower), just outside BED_X1
      const fx = H.bedX1 + 0.062, fh = 0.74;
      B.add(arched(z0 + 0.03, z1 - 0.03, 0.12, fh - 0.12, fh, 0.05), mWood, TRS(fx, 0, 0, -Math.PI / 2), wood);
      for (const z of [z0 + 0.04, z1 - 0.03]) { B.cyl(mWood, 0.036, 0.04, fh - 0.04, 14, TRS(fx - 0.025, (fh - 0.04) / 2, z), woodDk); B.cyl(mWood, 0.048, 0.048, 0.03, 14, TRS(fx - 0.025, fh - 0.03, z), wood); } // (QA A1) a flat cap, no round finial
      // the side rail (below the mattress) + the mattress (a pale sheet; the quilt + pillow are IN BEAN's card)
      B.rbox(mWood, H.bedX1 - H.bedX0, 0.15, 0.05, 0.015, TRS((H.bedX0 + H.bedX1) / 2, 0.25, z1 - 0.02), wood);
      B.rbox(mCloth, H.bedX1 - H.bedX0 - 0.02, my - 0.31, z1 - z0 - 0.02, 0.05, TRS((H.bedX0 + H.bedX1) / 2, (my + 0.31) / 2, (z0 + z1) / 2), "#e6eaf8");
    }
    // ================================================== THE RUG (round, terracotta; in front of the bed)
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(1.0, 64), hm("alrRug", { map: rugTex("alrRug", [[512, "#f2d6a8"], [488, "#c85a3a"], [420, "#e8845a"], [330, "#c85a3a"], [250, "#f2d6a8"], [130, "#e0a03a"]], [455, "#f2d6a8", 30]), transparent: true, alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(0.35, 0.006, 1.05); rug.scale.set(1.35, 1, 1); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    // ================================================== DRESSING
    {
      // a framed blank MOON picture right of the window
      const px = WX1 + 0.58, py = 1.62;
      if (!corner(px, py, BZ, 0.3)) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.45), hm("alrMoonPic", { map: T.moonPicTex() }));
        m.position.set(px, py, BZ + 0.032); m.receiveShadow = true; R.add(m);
        B.rbox(mWood, 0.44, 0.53, 0.03, 0.012, TRS(px, py, BZ + 0.015), "#f4ead6");
      }
      // THE DRESSER against the right wall (three drawers, round knobs; props stands its lamp + books on DRESSER_TOP)
      const [dx, dy, dz] = DRESSER_TOP, dw = 0.42, dl = 0.95;
      B.rbox(mWood, dw, dy - 0.08, dl, 0.02, TRS(dx, (dy - 0.08) / 2 + 0.08, dz), "#e8d2a8");
      B.rbox(mWood, dw + 0.04, 0.04, dl + 0.05, 0.015, TRS(dx, dy - 0.02, dz), "#c8945a");
      for (let k = 0; k < 3; k++) {
        const y = 0.2 + k * 0.22;
        B.rbox(mPaint, 0.02, 0.18, dl - 0.1, 0.008, TRS(dx - dw / 2 - 0.005, y, dz), ["#e87a6a", "#f0b83a", "#6aa8d8"][k]);
        for (const s of [-1, 1]) B.sph(mBrass, TRS(dx - dw / 2 - 0.025, y, dz + s * 0.22, 0, 0, 0, 0.022), 10, "#f0c860");
      }
      for (const z of [dz - dl / 2 + 0.04, dz + dl / 2 - 0.04]) B.cyl(mWood, 0.025, 0.02, 0.08, 10, TRS(dx - dw / 2 + 0.04, 0.04, z), "#9a6438");
      // a low toy shelf against the left wall (two cubbies, soft colours; no words)
      const sx = X0 + 0.2, sz = 1.4;
      if (!corner(sx, 0.4, sz, 0.5)) {
        B.rbox(mWood, 0.36, 0.7, 0.9, 0.02, TRS(sx, 0.35, sz), "#f4ead6");
        B.box(mPaint, sx + 0.05, 0.08, sz - 0.4, sx + 0.18, 0.33, sz + 0.4, "#5a6aa8"); B.box(mPaint, sx + 0.05, 0.38, sz - 0.4, sx + 0.18, 0.64, sz + 0.4, "#5a6aa8");
        B.sph(mCloth, TRS(sx + 0.05, 0.5, sz - 0.15, 0, 0, 0, 0.1), 14, "#e05a4a"); B.rbox(mPaint, 0.16, 0.16, 0.16, 0.03, TRS(sx + 0.05, 0.17, sz + 0.18, 0.3), "#f0b83a");
      }
    }
    B.build(R, true);
    // ================================================== OUTSIDE: the sky cards + the town + THE SUN (all NOINK, unlit, watermark-guarded)
    const card = (g: THREE.Group, tex: THREE.Texture, w: number, h: number, y: number, z: number, transparent: boolean, order: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), cornerGuard(new THREE.MeshBasicMaterial({ map: tex, transparent, depthWrite: !transparent, fog: false }), 0.8, transparent));
      m.position.set(0, y, z); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; g.add(m); return m;
    };
    card(this.outPre, T.skyCardTex("predawn"), 16, 9, SKY_Y, SKY_Z, false, -1);
    card(this.outPre, T.townTex("predawn"), TOWN_W, TOWN_H, TOWN_Y, TOWN_Z, true, 1);
    card(this.outSun, T.skyCardTex("sunrise"), 16, 9, SKY_Y, SKY_Z, false, -1);
    card(this.outSun, T.townTex("sunrise"), TOWN_W, TOWN_H, TOWN_Y, TOWN_Z, true, 1);
    const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.3, 1.15, 1.02), transparent: true, depthWrite: false, fog: false }), 0, true));
    disc.position.copy(ROOM_SUN_P); disc.lookAt(SUN_CAM); disc.scale.setScalar(2 * ROOM_SUN_D * Math.tan(THREE.MathUtils.degToRad(4.2)));
    disc.layers.set(NOINK); disc.renderOrder = 0; disc.frustumCulled = false; this.outSun.add(disc);
    R.add(this.outPre, this.outSun);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number, _cam?: THREE.Camera) {
    const sun = id === 3;
    this.outPre.visible = !sun; this.outSun.visible = sun;
  }
}
