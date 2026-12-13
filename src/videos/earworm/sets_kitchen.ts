// OWNER: agent a (sets). THE KITCHEN (local to HOME; shots 1, 3, 5: looks "sunny", "sunny" -> "pantry" 352-372, "pantry" -> "sunny" 700-716).
// A CLOSED, COSY, LIVED-IN cartoon KITCHEN lit by the WORLD rig (two-tone + the sun's shadow map): the thick walls keep the low sun (200 / 6)
// out except through THE WINDOW in the LEFT wall (x0), so it falls in as a warm strip across BEAN toward screen-right + the lens; every
// interior surface is tessellated with a baked soft AO (vertex colour): the BLUE SHADE pools in the corners (kept light along the ceiling).
//   SHELL: terracotta floor tiles; butter-yellow plaster over a soft mint tongue-and-groove lower band (dado rail at the counter height);
//     the white tile SPLASHBACK behind the counter; white skirting + a stepped cornice; a warm cream ceiling (calm: the hook band); the front wall.
//   THE WINDOW (x0 wall, WIN_C): a real opening through the 14 cm wall (lined reveals), a white casement frame (no mullion: no pane-bar shadow
//     across a face), a white architrave, a sill with two little herb pots, mint gingham curtains tied back clear of the opening.
//   OUTSIDE: the lawn, a picket fence + flower border, round trees, a washing line, backlit rooftops with a gap on the sun line, gold clouds,
//     THE LOW SUN: a cartoon disc low over the rooftops on the line the front cameras look out of the window along (SUN_VIEW_BEARING: the
//     visible source; the rig's sun is 200 / 6).
//   THE COUNTER (back wall, x COUNTER_X0..X1): sage cupboards (framed doors, brass knobs, a drawer row, a dark kick plinth), a pale worktop,
//     a white sink basin + a chrome swan-neck tap; a wall SHELF over it (wordless jars + a row of mugs on hooks).
//   THE PANTRY CARCASS (screen-right of BEAN): a tall honey-wood built-in larder: sides back to the wall, a cream-painted interior (the bulb's
//     gold reads on it), a crown moulding + a plinth. The DOOR, the shelves + their contents, the bulb + the gum pack are body's.
//   DRESSING: a retro rounded fridge on the left wall in front of the window (clear of the light), two framed prints on the right wall.
//     (The round fruit, teapot, toaster, radio + clock are props'.)
// The watermark corner (inWatermarkOf of every kitchen camera, glides incl.) and the hook band (C1hook 0-75) stay plain wall / ceiling.
// Keep clear: BEAN_L + 0.75 m, the pantry door's swing (hinge PANTRY_HINGE_X, radius PANTRY_W, toward +z), props' kitchen dressing.
import * as THREE from "three";
import { HOME, cycSin, turnAt, endAt, smooth } from "./story";
import { ROOMD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, grassHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import { surf, tiedCurtain } from "./sets_ewkit";
import * as T from "./sets_ewtex";
import * as P from "./sets_ewpaint";

const H = ROOMD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const WZ0 = H.win[2] - H.winW / 2, WZ1 = H.win[2] + H.winW / 2, WY0 = H.win[1] - H.winH / 2, WY1 = H.win[1] + H.winH / 2;
const DADO = H.counterH, SKIRT = 0.12, GY = -0.25;
const PX0 = H.pantry[0] - H.pantryW / 2, PX1 = H.pantry[0] + H.pantryW / 2, PZF = H.pantryFrontZ, PZB = H.pantryFrontZ - H.pantryD, PH = H.pantryH;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([1, 3, 5], W(x, y, z), rad);
/** THE VISIBLE SUN (local direction toward it): low over the rooftops on the line the FRONT cameras look out of the window along (the rig's
 *  sun is 200 / 6: the disc is the VISIBLE source, the rig the light) */
export const SUN_VIEW_BEARING = 236, SUN_VIEW_EL = 4.2, SUN_VIEW_D = 300;
const WIN_O = new THREE.Vector3(X0, H.win[1], H.win[2]);
const sunV = (b: number, e: number) => { const B = THREE.MathUtils.degToRad(b), E = THREE.MathUtils.degToRad(e); return new THREE.Vector3(Math.cos(B) * Math.cos(E), Math.sin(E), Math.sin(B) * Math.cos(E)); };
/** the visible sun's local centre (far out beyond the window) */
export const SUN_VIEW_P = sunV(SUN_VIEW_BEARING, SUN_VIEW_EL).multiplyScalar(SUN_VIEW_D).add(WIN_O);
const SUN_DIR = sunV(SUN_VIEW_BEARING, SUN_VIEW_EL);
// the cameras that may look out of the window (front cameras + a margin): never hide the sun behind a tree / a roof
const EYES = [new THREE.Vector3(0, 1.25, 3.7), new THREE.Vector3(-0.15, 1.2, 3.5), new THREE.Vector3(0.6, 1.3, 3.2), new THREE.Vector3(-0.6, 1.3, 3.0), new THREE.Vector3(1.0, 1.3, 4.25)];   // + C5follow (cam pass: the sun seen through the window)
const onSun = (c: THREE.Vector3, rad: number) =>
  EYES.some((e) => { const d = c.clone().sub(e), L = d.length(); return d.angleTo(SUN_DIR) < Math.atan(rad / L) + THREE.MathUtils.degToRad(5); });
// ---- baked AO: the blue shade pooling in the corners (light along the ceiling: never a dark band at the top of frame) ----
const AO = C("#8a92d4"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.5, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.32, 0.42); add(CEIL - p.y, 0.3, 0.24); add(p.x - X0, 0.5, 0.4); add(X1 - p.x, 0.5, 0.42); add(p.z - BZ, 0.5, 0.42); add(FZ - p.z);
  return WHITE.clone().lerp(AO, Math.min(0.8, k * 0.92));
};
/** mint gingham (1 tile = 0.24 m) */
const gingham = () => ctex("ewkGingham", 256, 256, (g) => {
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(90,190,150,0.45)"; g.fillRect(0, 0, 128, 256); g.fillRect(0, 0, 256, 128);
  g.fillStyle = "rgba(60,150,120,0.35)"; g.fillRect(0, 0, 128, 128);
});

export class KitchenShell {
  root = new THREE.Group();
  private curtL = new THREE.Group(); private curtR = new THREE.Group();
  /** the pantry's cream interior: it glows warm gold while the door is open (its bulb lights it: THE TURN's visible cause) */
  private mInner = hm("ewkInner", { vertexColors: true, emissive: new THREE.Color(0, 0, 0) }) as THREE.MeshLambertMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...HOME);
    const B = new Bat(), O = new Bat(), V = V3;
    // ---------------- materials ----------------
    const mFloor = hm("ewkFloor", { map: rep2(P.terraTex(), 1 / 0.6, 1 / 0.6), vertexColors: true });
    const mPlaster = hm("ewkPlaster", { map: rep2(P.butterTex(), 1 / 1.6, 1 / 1.6), vertexColors: true });
    const mMint = hm("ewkMint", { map: rep2(P.mintBoardTex(), 1 / 0.8, 1 / DADO), vertexColors: true });
    const mSplash = hp("ewkSplash", { map: rep2(P.splashTex(), 1 / 0.6, 1 / 0.6), vertexColors: true, shininess: 60, specular: C("#5a5a5a") });
    const mCeil = hm("ewkCeil", { map: rep2(P.creamCeilTex(), 0.5, 0.5), vertexColors: true });
    const mTrim = hm("ewkTrim", { vertexColors: true }), mShell = hm("ewkShell", { vertexColors: true }), mWood = hm("ewkWood", { vertexColors: true });
    const mSage = hm("ewkSage", { vertexColors: true }), mTop = hm("ewkTop", { vertexColors: true }), mBrass = hp("ewkBrass", { vertexColors: true, shininess: 70 });
    const mChrome = hp("ewkChrome", { vertexColors: true, shininess: 90, specular: C("#ffffff") }), mCeram = hp("ewkCeram", { vertexColors: true, shininess: 50, specular: C("#808080") });
    const mLeaf = hm("ewkLeaf", { vertexColors: true }), mPot = hm("ewkPot", { vertexColors: true }), mHoney = hm("ewkHoney", { vertexColors: true });
    const mGlass = hp("ewkGlass", { vertexColors: true, shininess: 80, specular: C("#ffffff") }), mFridge = hp("ewkFridge", { vertexColors: true, shininess: 40, specular: C("#606060") });
    const TRIM = "#fff8ec", REVEAL = "#fbeed8";
    // ================================================== SHELL: floor, walls (plaster over the mint lower band), ceiling
    const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), O0 = V(0, 0, 0);
    B.add(surf(O0, X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.25, ao), mFloor);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.3, ao), mCeil);
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][]) => {
      B.add(surf(o, U, Y, u0, u1, 0, DADO, holes, 0.2, ao), mMint);
      B.add(surf(o, U, Y, u0, u1, DADO, CEIL, holes, 0.2, ao), mPlaster);
    };
    wall(V(0, 0, BZ), X, X0, X1, []);                                           // back wall
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0, []);                                // front wall
    wall(V(X1, 0, 0), Z, BZ, FZ, []);                                            // right wall
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ, [[-WZ1, -WZ0, WY0, WY1]]);          // left wall + THE WINDOW
    // the splashback (white tiles) behind the counter, from the worktop up to the shelf
    const SPL_Y1 = 1.5;
    B.add(surf(V(0, 0, BZ + 0.004), X, Y, X0, H.counterX1, DADO, SPL_Y1, [], 0.15, ao), mSplash);
    B.box(mTrim, X0, SPL_Y1 - 0.004, BZ, H.counterX1 + 0.012, SPL_Y1 + 0.026, BZ + 0.018, TRIM);
    B.box(mTrim, H.counterX1, DADO, BZ, H.counterX1 + 0.012, SPL_Y1, BZ + 0.012, TRIM);
    // the outer shell (thick: casts the sun's shadow; its faces inside the opening = the lined reveals)
    const s = 0.003;
    B.box(mShell, X0 - WT, -0.3, BZ - WT, X1 + WT, CEIL + 0.2, BZ - s, REVEAL); B.box(mShell, X0 - WT, -0.3, FZ + s, X1 + WT, CEIL + 0.2, FZ + WT, REVEAL);
    B.box(mShell, X1 + s, -0.3, BZ - WT, X1 + WT, CEIL + 0.2, FZ + WT, REVEAL);
    B.box(mShell, X0 - WT, -0.3, BZ - WT, X0 - s, CEIL + 0.2, WZ0, REVEAL); B.box(mShell, X0 - WT, -0.3, WZ1, X0 - s, CEIL + 0.2, FZ + WT, REVEAL);
    B.box(mShell, X0 - WT, -0.3, WZ0, X0 - s, WY0, WZ1, REVEAL); B.box(mShell, X0 - WT, WY1, WZ0, X0 - s, CEIL + 0.2, WZ1, REVEAL);
    B.box(mShell, X0 - WT, CEIL + s, BZ - WT, X1 + WT, CEIL + 0.25, FZ + WT, REVEAL); B.box(mShell, X0 - WT, -0.3, BZ - WT, X1 + WT, -s, FZ + WT, "#8a4a32");
    // ---- mouldings: skirting + the dado rail (both skip the counter run), a stepped cornice ----
    const runs = (y0: number, y1: number, d: number, col: string, skipCounter = false) => {
      B.box(mTrim, skipCounter ? H.counterX1 : X0, y0, BZ, X1, y1, BZ + d, col); B.box(mTrim, X0, y0, FZ - d, X1, y1, FZ, col);
      B.box(mTrim, X1 - d, y0, BZ + d, X1, y1, FZ - d, col);
      if (skipCounter) B.box(mTrim, X0, y0, BZ + H.counterD, X0 + d, y1, FZ - d, col);
      else B.box(mTrim, X0, y0, BZ + d, X0 + d, y1, FZ - d, col);
    };
    runs(0, SKIRT, 0.02, TRIM, true); runs(SKIRT - 0.02, SKIRT, 0.028, TRIM, true);
    runs(DADO - 0.015, DADO + 0.025, 0.026, TRIM, true);
    runs(CEIL - 0.1, CEIL, 0.045, TRIM); runs(CEIL - 0.06, CEIL, 0.075, "#fffaf2"); runs(CEIL - 0.125, CEIL - 0.1, 0.026, "#f8ecd8");
    // ================================================== THE WINDOW: casement frame (in the reveal), architrave, sill + herbs, curtains
    {
      const fx0 = X0 - 0.09, fx1 = X0 - 0.05, b = 0.055;
      B.box(mTrim, fx0, WY0, WZ0, fx1, WY1, WZ0 + b, TRIM); B.box(mTrim, fx0, WY0, WZ1 - b, fx1, WY1, WZ1, TRIM);
      B.box(mTrim, fx0, WY1 - b, WZ0, fx1, WY1, WZ1, TRIM); B.box(mTrim, fx0, WY0, WZ0, fx1, WY0 + b, WZ1, TRIM);
      B.box(mBrass, fx1, WY0 + 0.42, WZ1 - b - 0.012, fx1 + 0.015, WY0 + 0.47, WZ1 - b + 0.012, "#e0b040");
      const a = 0.07, d = 0.022;
      B.box(mTrim, X0, WY0 - 0.035, WZ0 - a, X0 + d, WY1 + a, WZ0, TRIM); B.box(mTrim, X0, WY0 - 0.035, WZ1, X0 + d, WY1 + a, WZ1 + a, TRIM);
      B.box(mTrim, X0, WY1, WZ0 - a - 0.01, X0 + d, WY1 + a, WZ1 + a + 0.01, TRIM);
      // the sill (a little proud of the wall) + its apron
      B.box(mTrim, X0 - 0.11, WY0 - 0.035, WZ0 - 0.08, X0 + 0.07, WY0, WZ1 + 0.08, TRIM);
      B.box(mTrim, X0, WY0 - 0.1, WZ0 - 0.05, X0 + 0.05, WY0 - 0.035, WZ1 + 0.05, "#f6ecdc");
      // two little herb pots on the sill (low: their shadows fall on BEAN's hips, never his face)
      const herb = (z: number, pc: string, lc: string, h: number) => {
        const px = X0 - 0.02;
        B.lathe(mPot, [[0, 0], [0.045, 0], [0.055, 0.085], [0.06, 0.09], [0.06, 0.1], [0, 0.1]], TRS(px, WY0, z), 16, pc);
        for (let i = 0; i < 9; i++) { const an = (i / 9) * Math.PI * 2, rr = 0.025 + 0.02 * (i % 2); B.sph(mLeaf, TRS(px + Math.cos(an) * rr * 0.6, WY0 + 0.1 + h * (0.4 + 0.6 * ((i * 7) % 5) / 5), z + Math.sin(an) * rr, 0, 0, 0, [0.03, 0.022, 0.03]), 10, i % 2 ? lc : "#4a983e"); }
      };
      herb(WZ0 + 0.12, "#e0703a", "#5ab84a", 0.07); herb(WZ1 - 0.13, "#f4ecd8", "#6ac85a", 0.05);
      // mint gingham curtains tied back beside the opening (outside its z range: the strip is never cut)
      const cm = hm("ewkCurtain", { map: rep2(gingham(), 1 / 0.24, 1 / 0.24), vertexColors: true, side: THREE.DoubleSide });
      const cw = 0.34, cy0 = WY0 - 0.25, cy1 = WY1 + 0.16, ct = WY0 + 0.25;
      // the pivot = the outer top corner; the panel spreads along local +x (dir 1) / -x (dir -1); rotated so local x = world -z ... +z
      const cl = new THREE.Mesh(tiedCurtain(cw, cy0, cy1, ct, -1, 1.3, 0.025, 0.3), cm), cr = new THREE.Mesh(tiedCurtain(cw, cy0, cy1, ct, 1, 2.1, 0.025, 0.3), cm);
      this.curtL.position.set(X0 + 0.06, cy1, WZ0 - 0.3); this.curtL.rotation.y = Math.PI / 2; this.curtL.add(cl);
      this.curtR.position.set(X0 + 0.06, cy1, WZ1 + 0.3); this.curtR.rotation.y = Math.PI / 2; this.curtR.add(cr);
      for (const m of [cl, cr]) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; }
      R.add(this.curtL, this.curtR);
      B.rod(mBrass, V(X0 + 0.06, cy1 + 0.02, WZ0 - 0.34), V(X0 + 0.06, cy1 + 0.02, WZ1 + 0.34), 0.012, 10, "#d8a83a");
      for (const z of [WZ0 - 0.36, WZ1 + 0.36]) B.sph(mBrass, TRS(X0 + 0.06, cy1 + 0.02, z, 0, 0, 0, 0.025), 10, "#e8b84a");
      for (const z of [WZ0 - 0.26, WZ1 + 0.26]) B.box(mBrass, X0, cy1 - 0.005, z - 0.01, X0 + 0.07, cy1 + 0.035, z + 0.01, "#c8902a");
    }
    // ================================================== THE COUNTER: sage cupboards, worktop, the sink + tap
    {
      const x0 = H.counterX0, x1 = H.counterX1, z0 = BZ, z1 = BZ + H.counterD, h = H.counterH, kick = 0.1, sage = "#8ac0a0", sageDk = "#5a8a72";
      B.box(mWood, x0, 0, z0, x1 - 0.02, kick, z1 - 0.06, "#3a3a4a");
      B.box(mSage, x0, kick, z0, x1, h - 0.04, z1 - 0.02, sageDk);
      const n = 3, dw = (x1 - x0) / n, dh = h - 0.04 - kick - 0.2;
      for (let i = 0; i < n; i++) {
        const cx = x0 + dw * (i + 0.5);
        B.rbox(mSage, dw - 0.03, 0.15, 0.025, 0.01, TRS(cx, h - 0.04 - 0.09, z1 - 0.01), sage);
        B.rbox(mSage, dw - 0.03, dh, 0.025, 0.01, TRS(cx, kick + dh / 2 + 0.01, z1 - 0.01), sage);
        B.rbox(mSage, dw - 0.13, dh - 0.12, 0.012, 0.008, TRS(cx, kick + dh / 2 + 0.01, z1 + 0.006), "#9ad0b0");
        B.sph(mBrass, TRS(cx, h - 0.13, z1 + 0.012, 0, 0, 0, [0.022, 0.018, 0.016]), 10, "#e0b040");
        B.sph(mBrass, TRS(cx + (i === n - 1 ? -1 : 1) * (dw / 2 - 0.07), 0.6, z1 + 0.02, 0, 0, 0, 0.018), 10, "#e0b040");
      }
      const sx = x0 + 0.62, sw = 0.46, sz0 = z0 + 0.12, sz1 = z1 - 0.07, t0 = h - 0.04, t1 = h, ov = 0.025, top = "#f4ece0";
      B.box(mTop, x0, t0, z0, sx - sw / 2, t1, z1 + ov, top); B.box(mTop, sx + sw / 2, t0, z0, x1 + ov, t1, z1 + ov, top);
      B.box(mTop, sx - sw / 2, t0, z0, sx + sw / 2, t1, sz0, top); B.box(mTop, sx - sw / 2, t0, sz1, sx + sw / 2, t1, z1 + ov, top);
      B.box(mTop, x0, t1 - 0.006, z1 + ov - 0.012, x1 + ov, t1, z1 + ov, "#e8dccc");
      const bd = 0.17;
      B.box(mCeram, sx - sw / 2, t0 - bd, sz0, sx + sw / 2, t0 - bd + 0.02, sz1, "#e8eef4");
      B.box(mCeram, sx - sw / 2, t0 - bd, sz0, sx - sw / 2 + 0.02, t1, sz1, "#f4f8fc"); B.box(mCeram, sx + sw / 2 - 0.02, t0 - bd, sz0, sx + sw / 2, t1, sz1, "#f4f8fc");
      B.box(mCeram, sx - sw / 2, t0 - bd, sz0, sx + sw / 2, t1, sz0 + 0.02, "#f4f8fc"); B.box(mCeram, sx - sw / 2, t0 - bd, sz1 - 0.02, sx + sw / 2, t1, sz1, "#f4f8fc");
      B.cyl(mChrome, 0.022, 0.022, 0.005, 14, TRS(sx, t0 - bd + 0.023, (sz0 + sz1) / 2), "#9aa0ac");
      const tz = z0 + 0.06;
      B.cyl(mChrome, 0.028, 0.032, 0.04, 14, TRS(sx, t1 + 0.02, tz), "#dce0e8");
      B.tube(mChrome, [V(sx, t1 + 0.03, tz), V(sx, t1 + 0.24, tz), V(sx, t1 + 0.31, tz + 0.06), V(sx, t1 + 0.28, tz + 0.16), V(sx, t1 + 0.22, tz + 0.18)], 0.014, 30, "#dce0e8", 10);
      for (const dx of [-0.08, 0.08]) { B.cyl(mChrome, 0.016, 0.02, 0.05, 10, TRS(sx + dx, t1 + 0.025, tz), "#dce0e8"); B.sph(mCeram, TRS(sx + dx, t1 + 0.06, tz, 0, 0, 0, 0.022), 10, dx < 0 ? "#ff6a6a" : "#6ab0ff"); }
    }
    // ================================================== THE WALL SHELF over the counter: jars (no words) + mugs on hooks
    {
      const y = 1.66, x0 = H.counterX0 + 0.12, x1 = H.counterX1 - 0.1, d = 0.2;
      if (!corner((x0 + x1) / 2, y + 0.12, BZ + 0.1, 0.35)) {
        B.box(mWood, x0, y - 0.03, BZ, x1, y, BZ + d, "#e0a868");
        for (const x of [x0 + 0.1, x1 - 0.1]) B.box(mWood, x - 0.015, y - 0.16, BZ, x + 0.015, y - 0.03, BZ + 0.03, "#c8904e");
        for (const x of [x0 + 0.1, x1 - 0.1]) B.box(mWood, x - 0.015, y - 0.06, BZ, x + 0.015, y - 0.03, BZ + 0.15, "#c8904e");
        const jars: [number, number, number, string, string][] = [[0.0, 0.07, 0.17, "#ffd890", "#e05a4a"], [0.17, 0.06, 0.13, "#ff9a4a", "#5ab85a"], [0.32, 0.075, 0.2, "#fff4e0", "#4aa8ff"], [0.5, 0.055, 0.12, "#c86a3a", "#ffd23a"]];
        for (const [dx, r, h, fill, lid] of jars) {
          const jx = x0 + 0.12 + dx, jz = BZ + 0.1;
          if (corner(jx, y + h, jz, 0.15)) continue;
          B.cyl(mGlass, r, r, h, 20, TRS(jx, y + h / 2, jz), "#e8f4f8");
          B.cyl(mWood, r * 0.92, r * 0.92, h * 0.62, 20, TRS(jx, y + h * 0.33, jz), fill);
          B.cyl(mCeram, r + 0.006, r + 0.006, 0.03, 20, TRS(jx, y + h + 0.015, jz), lid);
          B.sph(mCeram, TRS(jx, y + h + 0.035, jz, 0, 0, 0, [0.018, 0.012, 0.018]), 10, lid);
        }
        const mugs = ["#ff6a6a", "#ffd23a", "#6ab0ff", "#ffffff"];
        mugs.forEach((c, i) => {
          const mx = x1 - 0.14 - i * 0.16, my = y - 0.17, mz = BZ + 0.08;
          B.rod(mBrass, V(mx, y - 0.03, mz), V(mx, y - 0.075, mz), 0.004, 6, "#c8902a");
          B.lathe(mCeram, [[0, 0], [0.042, 0], [0.046, 0.09], [0.04, 0.09], [0.036, 0.008], [0, 0.008]], TRS(mx, my - 0.045, mz), 18, c);
          B.torus(mCeram, 0.024, 0.008, TRS(mx + 0.046, my, mz, 0, 0, Math.PI / 2), c, Math.PI);
        });
      }
    }
    // ================================================== THE PANTRY CARCASS: a tall honey-wood built-in larder (open front; the door is body's)
    {
      const t = 0.035, honey = "#c8945a", honeyLt = "#dcae70", inner = "#fff0cc";
      B.box(mHoney, PX0, 0, BZ, PX0 + t, PH, PZF, honey); B.box(mHoney, PX1 - t, 0, BZ, PX1, PH, PZF, honey);
      B.box(mHoney, PX0, PH - t, BZ, PX1, PH, PZF, honey);
      B.box(mHoney, PX0 + t, 0, PZB, PX1 - t, 0.06, PZF - 0.005, "#a8743a");
      const mIn = this.mInner;
      B.box(mIn, PX0 + t, 0.06, PZB - 0.02, PX1 - t, PH - t, PZB, inner);
      B.box(mIn, PX0 + t, 0.06, PZB, PX0 + t + 0.004, PH - t, PZF - 0.01, inner); B.box(mIn, PX1 - t - 0.004, 0.06, PZB, PX1 - t, PH - t, PZF - 0.01, inner);
      B.box(mIn, PX0 + t, PH - t - 0.004, PZB, PX1 - t, PH - t, PZF - 0.01, inner);
      // the crown moulding (stepped, proud of the front + the sides) + a face-frame lip round the opening
      B.box(mHoney, PX0 - 0.03, PH, BZ, PX1 + 0.03, PH + 0.05, PZF + 0.035, honeyLt);
      B.box(mHoney, PX0 - 0.05, PH + 0.05, BZ, PX1 + 0.05, PH + 0.09, PZF + 0.055, honey);
      B.box(mHoney, PX0 - 0.012, 0, PZF - 0.02, PX0 + t, PH, PZF, honeyLt); B.box(mHoney, PX1 - t, 0, PZF - 0.02, PX1 + 0.012, PH, PZF, honeyLt);
      B.box(mHoney, PX0 - 0.012, 0, PZF - 0.02, PX1 + 0.012, 0.06, PZF, "#a8743a");
      // the side panel facing BEAN: two raised panels
      for (const [y0, y1] of [[0.12, 1.0], [1.1, 1.98]]) B.rbox(mHoney, 0.012, y1 - y0, PZF - BZ - 0.3, 0.005, TRS(PX0 - 0.006, (y0 + y1) / 2, (BZ + PZF) / 2 + 0.05), honeyLt);
    }
    // ================================================== THE FRIDGE: a retro rounded fridge on the left wall in front of the window (clear of the light)
    {
      const fz = WZ1 + 0.85, fx = X0 + 0.34;
      if (!corner(fx, 1.6, fz, 0.5)) {
        B.rbox(mFridge, 0.6, 1.72, 0.66, 0.12, TRS(fx, 0.9, fz, Math.PI / 2), "#bfe8dc");
        B.box(mFridge, fx + 0.3, 1.28, fz - 0.3, fx + 0.335, 1.295, fz + 0.3, "#8ac0b0");
        B.rbox(mChrome, 0.04, 0.32, 0.04, 0.015, TRS(fx + 0.34, 1.0, fz - 0.24), "#dce0e8");
        B.rbox(mChrome, 0.04, 0.14, 0.04, 0.015, TRS(fx + 0.34, 1.45, fz - 0.24), "#dce0e8");
        B.rbox(mFridge, 0.62, 0.08, 0.64, 0.03, TRS(fx, 0.04, fz, Math.PI / 2), "#7aa898");
        for (const [dy, dz, c] of [[1.6, 0.1, "#ff5a6a"], [1.52, -0.12, "#ffd23a"], [0.7, 0.05, "#4aa8ff"]] as [number, number, string][]) B.sph(mCeram, TRS(fx + 0.33, dy, fz + dz, 0, 0, 0, [0.015, 0.03, 0.03]), 10, c);
      }
    }
    // ================================================== FRAMED PRINTS (no words) on the right wall
    const print = (k: 0 | 1 | 2 | 3, c: THREE.Vector3, yaw: number, w: number, h2: number, fc: string) => {
      if (corner(c.x, c.y, c.z, Math.max(w, h2) * 0.6)) return;
      const M = TRS(c.x, c.y, c.z, yaw);
      B.add(new THREE.BoxGeometry(w + 0.05, h2 + 0.05, 0.025), mWood, M, fc);
      const art = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.02, h2 - 0.02), hm("ewkPrint" + k, { map: T.artTex(k) }));
      art.applyMatrix4(new THREE.Matrix4().multiplyMatrices(M, TRS(0, 0, 0.0135))); art.receiveShadow = true; art.frustumCulled = false; R.add(art);
    };
    print(0, V(X1 - 0.014, 1.5, 1.05), -Math.PI / 2, 0.34, 0.42, "#e0603a");
    print(2, V(X1 - 0.014, 1.42, 1.75), -Math.PI / 2, 0.4, 0.32, "#4aa8ff");
    // ================================================== OUTSIDE THE WINDOW: lawn, fence, a washing line, trees, rooftops, clouds, THE SUN
    {
      const pk = hm("ewkPicket", { vertexColors: true }), FXb = X0 - 6.5;
      for (let z = -14; z <= 10; z += 0.16) O.box(pk, FXb - 0.02, GY, z - 0.045, FXb + 0.02, GY + 0.92, z + 0.045, "#fff6ea");
      for (const y of [0.25, 0.66]) O.box(pk, FXb + 0.02, GY + y, -14, FXb + 0.05, GY + y + 0.06, 10, "#f0e6d8");
      const lx = X0 - 3.4, la = -3.2, lb = 1.6;
      if (!onSun(V(lx, GY + 1.6, (la + lb) / 2), 2.0)) {
        for (const z of [la, lb]) O.rod(pk, V(lx, GY, z), V(lx, GY + 1.75, z), 0.03, 8, "#c8945a");
        O.tube(pk, [V(lx, GY + 1.72, la), V(lx, GY + 1.6, (la + lb) / 2), V(lx, GY + 1.72, lb)], 0.006, 20, "#fff6ea", 4);
        ["#ff6a8a", "#ffd23a", "#6ab0ff", "#8ae03a"].forEach((c, i) => { const z = la + 0.8 + i * 0.95, y = GY + 1.62 - 0.03 * Math.sin(Math.PI * (z - la) / (lb - la)); O.box(pk, lx - 0.01, y - 0.42, z - 0.2, lx + 0.01, y, z + 0.2, c); });
      }
      const lawn = hm("ewkLawn", { map: grassHD(), vertexColors: true });
      const g = new THREE.PlaneGeometry(200, 200, 1, 1); g.rotateX(-Math.PI / 2); g.translate(0, GY - 0.005, 0);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4);
      O.add(g, lawn, undefined, "#d8f0a8");
      const petal = hm("ewkPetal", { vertexColors: true }), fl = ["#ff5a6a", "#ffd23a", "#fffaf0", "#c88aff", "#ff9a4a"];
      let fs = 7;
      const rr = () => { fs = (fs * 16807) % 2147483647; return (fs - 1) / 2147483646; };
      for (let i = 0; i < 70; i++) {
        const z = -10 + rr() * 18, x = FXb + 0.2 + rr() * 0.5, h = 0.15 + rr() * 0.3;
        O.sph(mLeaf, TRS(x, GY + 0.07, z, 0, 0, 0, [0.14, 0.09, 0.14]), 10, rr() < 0.5 ? "#4a983e" : "#5aa84a");
        O.sph(petal, TRS(x, GY + h, z, 0, 0, 0, [0.06, 0.045, 0.06]), 10, fl[Math.floor(rr() * fl.length)]);
      }
    }
    {
      const veg = new Batch();
      const tree = (x: number, z: number, h: number, seed: number, kind: "round" | "fat" | "tall" | "bush" = "round") => {
        if (onSun(new THREE.Vector3(x, GY + h * 0.62, z), h * 0.45)) return;
        addVeg(veg, kind, x, GY, z, h, seed, 1);
      };
      tree(X0 - 9, -6, 5.5, 31); tree(X0 - 11, 2.5, 6.5, 32, "fat"); tree(X0 - 14, -12, 6.0, 33, "tall"); tree(X0 - 8, 6, 5.0, 34);
      tree(X0 - 6.9, -2.5, 1.3, 35, "bush"); tree(X0 - 6.8, 3.2, 1.2, 36, "bush"); tree(X0 - 16, 9, 7, 37, "fat"); tree(X0 - 12, -18, 6.5, 38);
      veg.build(R, true);
    }
    // ---- the painted backlit house rows with a GAP on the visible sun's bearing (the low sun sets between the rooftops) ----
    {
      const d = 40, w = 24, h = w * (768 / 2048), half = THREE.MathUtils.radToDeg(Math.atan(w / 2 / d)), gap = 4.0;
      for (const [bd, kind] of [[SUN_VIEW_BEARING - gap - half, "back"], [SUN_VIEW_BEARING + gap + half, "front"]] as [number, "back" | "front"][]) {
        const b = THREE.MathUtils.degToRad(bd);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ map: T.streetTex(kind), transparent: true, alphaTest: 0.5, fog: false }));
        m.position.set(X0 + Math.cos(b) * d, GY - 0.03 * h, H.win[2] + Math.sin(b) * d); m.lookAt(X0, m.position.y, H.win[2]);
        m.layers.set(NOINK); m.frustumCulled = false; R.add(m);
      }
    }
    // ---- gold clouds (far billboards, off the sun line, never in the watermark corner) ----
    {
      const cl: [number, number, number][] = [[226, 7, 300], [252, 10, 360], [214, 13, 380], [262, 5, 280], [240, 17, 340], [206, 6, 300]];
      cl.forEach(([bd, el, w], i) => {
        if (Math.abs(bd - SUN_VIEW_BEARING) < 9 && el < SUN_VIEW_EL + 8) return;
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), dd = 2000;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * dd, Math.sin(e) * dd, Math.sin(b) * Math.cos(e) * dd);
        if (inWatermarkOf([1, 3, 5], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(851 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(cp); m.lookAt(0, cp.y, 0); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      });
    }
    // ---- THE LOW SUN: a hot cartoon disc low over the rooftops (depth-tested: the walls + the rooftops hide it) ----
    {
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.3, 1.12, 0.98), transparent: true, depthWrite: false, fog: false }));
      disc.position.copy(SUN_VIEW_P); disc.lookAt(WIN_O); disc.scale.setScalar(2 * SUN_VIEW_D * Math.tan(THREE.MathUtils.degToRad(4.4)));
      disc.layers.set(NOINK); disc.renderOrder = 2; disc.frustumCulled = false; R.add(disc);
    }
    B.build(R, true); O.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    // loop-safe idle (cycSin: equal at 0 and 743): the tied-back curtains stir in the warm air from the window
    this.curtL.rotation.z = 0.012 * cycSin(f, 1, 0.1); this.curtR.rotation.z = 0.012 * cycSin(f, 1, 0.6);
    // the pantry's interior glows gold with the door open (= body pantryAt.glow: the bulb is on while the door is open; 0 in shot 1)
    const door = id === 3 ? turnAt(id, t).door : id === 5 ? endAt(id, t).door : 0, k = smooth(Math.min(1, door * 2.5));
    this.mInner.emissive.setRGB(0.55 * k, 0.36 * k, 0.12 * k);
  }
}
