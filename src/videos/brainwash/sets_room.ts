// OWNER: agent a (sets). THE BEDROOM (local to BEDROOM; shots 1 "dusk", 4 "night", 5 "morning" -> "dusk" (THE LOOP 770-800)). A cosy, CLOSED,
// GENERIC cartoon bedroom lit by the WORLD rig + lightfx (the window glow + haze + motes, the moonlight, the morning light).
//   SHELL: soft periwinkle walls with a faint star-dot wallpaper, honey wood planks + a round rug, a warm-white ceiling with a cove, cream
//     skirting; baked soft AO; a dark outer shell (closed for the shadow map: never a floating box set).
//   THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H, the sill top at SILL_Y) in the back wall above the bed's foot half: a chunky cream frame, a deep
//     sill, curtains tied back. OUTSIDE (all NOINK, unlit, corner-guarded): the DUSK / NIGHT / MORNING sky cards (cross-faded by warmSkyAt +
//     sunAt), night stars, far ROOFTOPS + lit windows at night, and THE DISCS painted a few metres behind the pane (inside it from every
//     bedroom camera): THE DUSK SUN low above the sill (sunAt.up), THE MOON (sunAt.moon), THE MORNING SUN higher (sunAt.morn), sliding down to
//     the dusk spot 770-800.
//   Keep clear (props' + body's + cast's + fx's): the bed, nightstand, alarm clock, bed table, trash pile, BEAN's card plane, the FOLLOW
//   board. The watermark corner (inWatermarkOf, every held bedroom camera) = plain wall / ceiling.
// agent a pass: the periwinkle STAR-DOT wallpaper on every wall, rose curtains tied back, a framed moon picture, a leafy plant, a flush
// ceiling light; the view out = 3 skies (blue hour / golden dusk / pale morning: sunAt + warmSkyAt cross-fade them), clouds + rooftops per
// sky, stars + lit rooftop windows at night, THE DUSK SUN (low, left pane), THE MOON (upper-left pane, shot 4), THE MORNING SUN (higher,
// shot 5; it slides down to the dusk spot 770-800 = THE LOOP).
import * as THREE from "three";
import { BEDROOM, SHOTS, camAt, cycSin, smooth, sunAt, FPS } from "./story";
import { BEDD, inWatermarkOf, warmSkyAt } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts } from "./sets_kit";
import { hm, hp, rimMat, leafGeo, leafAt } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_dmkit";
import * as T from "./sets_entex";
import { bwWallTex, bwMoonTex, bwMornSunTex, bwPicTex } from "./sets_bwtex";

const H = BEDD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const TH = 0.22;                               // the back wall's thickness (the window reveal)
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(BEDROOM[0] + x, BEDROOM[1] + y, BEDROOM[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([1, 4, 5], W(x, y, z), rad, true);
const WX0 = H.window[0] - H.windowW / 2, WX1 = H.window[0] + H.windowW / 2, WY0 = H.sill, WY1 = H.sill + H.windowH;
/** the window opening (local): [x0, x1, y0, y1, z] */
export const WIN_RECT = [WX0, WX1, WY0, WY1, BZ] as const;
/** the view-out planes (metres behind the back wall's face): the sky card, the stars, THE SUN DISC, the clouds, the rooftops */
const SKY_D = 7.5, STAR_D = 7.2, CLOUD_D = 6.4, DISC_D = 5.0, ROOF_D = 2.4;
/** the reference lens for the view out = the hook camera C1hook (frame 0 + THE LOOP), LOCAL */
const REF = (() => { const c = camAt(1, 0).pos; return V3(c[0] - BEDROOM[0], c[1] - BEDROOM[1], c[2] - BEDROOM[2]); })();
/** the apparent scale factor of a plane d metres behind the wall (vs the window plane) seen from REF */
const grow = (d: number) => (REF.z - (BZ - d)) / (REF.z - BZ);
/** the point d metres behind the wall on the line from REF through the window point (u, v) (0..1 across / up the opening) */
const behind = (u: number, v: number, d: number, ref = REF) => V3(WX0 + u * (WX1 - WX0), WY0 + v * (WY1 - WY0), BZ).sub(ref).multiplyScalar((ref.z - (BZ - d)) / (ref.z - BZ)).add(ref);
/** (QA B4) the night + morning lenses (LOCAL): the moon + the morning sun are placed through the window from THEIR shot's camera, so they
 *  sit in the right pane on screen (the dusk spot keeps REF: the loop) */
const refOf = (id: number, f: number) => { const c = camAt(id, f).pos; return V3(c[0] - BEDROOM[0], c[1] - BEDROOM[1], c[2] - BEDROOM[2]); };
const REF4 = refOf(4, 556), REF5 = refOf(5, 650);
/** the mullion (u) + the transom (v), window coords: both clear of the sun's path */
const MULL_U = 0.56, TRAN_V = 0.7;
/** THE SUN in window coords: up = low above the rooftops left of the mullion; set = below the sill (hidden by the wall). Apparent radius (m
 *  at the window plane). */
const SUN_UP: [number, number] = [0.32, 0.36], SUN_SET: [number, number] = [0.34, -0.2], SUN_R = 0.1;
/** THE MORNING SUN (higher, left pane, under the transom) + THE MOON (upper-left pane), window coords; their apparent radii */
// (QA B4) both moved to the RIGHT pane, upper half (clear of the curtain, BEAN, Brainy + the fog)
const SUN_MORN: [number, number] = [0.74, 0.5], MOON_UV: [number, number] = [0.74, 0.56], MOON_R = 0.085;
/** the golden amount of the SKY (0 = blue hour .. 1 = golden): the look ramp x the sun's height (the sky dims WITH the sinking sun) */
export const skyGoldAt = (id: number, f: number) => Math.min(warmSkyAt(id, f), 0.22 + 0.78 * Math.max(sunAt(f / FPS).up, sunAt(f / FPS).morn));
/** THE SUN DISC at (id, f): LOCAL position, alpha, size (story sunAt.up: 1 = its golden spot, 0 = sunk below the sill) */
export const discAt = (id: number, f: number) => {
  const S = sunAt(f / FPS), up = Math.max(S.up, S.morn), u = smooth(up), d = warmSkyAt(id, f);
  // mornW: 1 = the morning spot, 0 = the dusk spot (THE LOOP 770-800 slides it down: up + morn == 1 there)
  const mornW = S.morn / Math.max(1e-3, S.up + S.morn), m = smooth(mornW);
  const sunD = behind(SUN_SET[0] + (SUN_UP[0] - SUN_SET[0]) * u, SUN_SET[1] + (SUN_UP[1] - SUN_SET[1]) * u, DISC_D);
  const sunM = behind(SUN_SET[0] + (SUN_MORN[0] - SUN_SET[0]) * u, SUN_SET[1] + (SUN_MORN[1] - SUN_SET[1]) * u, DISC_D, REF5);
  const sun = sunD.clone().lerp(sunM, m);
  const moon = behind(MOON_UV[0], MOON_UV[1], DISC_D, REF4);
  return { d, up, sun, sunA: smooth((up - 0.02) / 0.15), sunS: 2 * SUN_R * grow(DISC_D), mornW, moon, moonA: S.moon, moonS: 2 * MOON_R * grow(DISC_D) };
};
/** the morning sky's amount (0..1: shot 5's pale morning, fading to the golden dusk over THE LOOP 770-800); 0 outside the bedroom */
export const mornSkyAt = (id: number, f: number) => (SHOTS[id - 1].place === "bedroom" ? sunAt(f / FPS).morn : 0);
/** the view-out reference lens (LOCAL): lightfx billboards the disc blooms from here */
export const VIEW_REF = REF;

const AO = C("#3a3050"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.3, 0.3); add(p.x - X0, 0.5, 0.32); add(X1 - p.x, 0.5, 0.32); add(p.z - BZ, 0.45, 0.26); add(FZ - p.z, 0.6, 0.26); add(CEIL - p.y, 0.35, 0.26);
  if (p.y < 0.05) {   // a soft contact shadow under + round the bed (props' bed stands here) and the nightstand
    const dx = Math.max(H.bedX0 - 0.05 - p.x, 0, p.x - H.bedX1 - 0.05), dz = Math.max(0, p.z - H.bedZ1);
    k = 1 - (1 - k) * (1 - 0.5 * Math.exp(-Math.hypot(dx, dz) / 0.2));
    const ds = Math.max(0, Math.hypot(p.x - H.stand[0], p.z - H.stand[2]) - H.standW / 2);
    k = 1 - (1 - k) * (1 - 0.4 * Math.exp(-ds / 0.15));
  }
  return WHITE.clone().lerp(AO, Math.min(0.55, k * 0.8));
};
/** a gathered, TIED-BACK drape: hangs from the pelmet (xa..xb at yTop), pinched toward the tie (xt at yTie), flaring to the hem (yBot) */
const drape = (xa: number, xb: number, xt: number, yTop: number, yTie: number, yBot: number, z: number, seed: number, folds = 9.5) => {
  const nu = 28, nv = 22, pos: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    const v = j / nv, y = yTop - (yTop - yBot) * v;
    const pinch = y > yTie ? 1 - ((yTop - y) / (yTop - yTie)) * 0.66 : 0.34 + 0.4 * ((yTie - y) / (yTie - yBot)) ** 1.2;
    const half = ((xb - xa) / 2) * pinch, cx = xt + ((xa + xb) / 2 - xt) * Math.min(1, pinch * 1.05);
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, x = cx - half + 2 * half * u, s = Math.sin(u * folds + seed);
      pos.push(x, y, z + (0.016 + 0.026 * pinch) * s + 0.035 * Math.sin(u * Math.PI));
      const c = 0.74 + 0.26 * (0.5 + 0.5 * s); cl.push(c, c * 0.97, c * 0.95);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, e, c, a, c, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a straight gathered SHEER panel (soft wavy folds), xa..xb, yTop..yBot at z */
const sheer = (xa: number, xb: number, yTop: number, yBot: number, z: number, seed: number) => {
  const nu = 24, nv = 6, pos: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    const y = yTop - ((yTop - yBot) * j) / nv;
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, s = Math.sin(u * 14 + seed);
      pos.push(xa + (xb - xa) * u, y, z + 0.012 * s); const c = 0.88 + 0.12 * (0.5 + 0.5 * s); cl.push(c, c, c);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, e, c, a, c, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};

export class BedroomShell {
  root = new THREE.Group();
  private skyG: THREE.MeshBasicMaterial; private stars: THREE.MeshBasicMaterial; private cloudG: THREE.MeshBasicMaterial;
  private roofG: THREE.MeshBasicMaterial; private litA: THREE.MeshBasicMaterial; private litB: THREE.MeshBasicMaterial;
  private sun: THREE.Mesh; private drapes: THREE.Mesh[] = [];
  private sunM: THREE.Mesh; private moon: THREE.Mesh; private skyM: THREE.MeshBasicMaterial; private cloudM: THREE.MeshBasicMaterial; private roofM: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...BEDROOM);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const mWall = hm("bwrWall", { map: T.repT(bwWallTex(), 1, 1), vertexColors: true });
    const mSage = mWall;
    const mFloor = hm("enrFloor", { map: T.repT(T.plankTex(), 1, 1), vertexColors: true });
    const mCeil = hm("enrCeil", { map: T.repT(T.ceilTex(), 1, 1), vertexColors: true });
    const mTrim = hm("enrTrim", { vertexColors: true }), mShell = hm("enrShell", { vertexColors: true }), mPaint = hm("enrPaint", { vertexColors: true });
    const mWood = hp("enrWood", { vertexColors: true, shininess: 30, specular: "#5a4030" });
    const mBrass = hp("enrBrass", { vertexColors: true, shininess: 70, specular: "#fff0c0" });
    const mPot = hp("enrPot", { vertexColors: true, shininess: 20, specular: "#604030" });
    const cream = "#fbf0dc";
    // ================================================== SHELL
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.25, ao), mCeil);
    // the back wall (the window hole) + the side + front walls: one periwinkle star-dot wallpaper
    B.add(surf(V(0, 0, BZ), X, Y, X0, X1, 0, CEIL, [[WX0, WX1, WY0, WY1]], 0.15, ao), mSage);
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number) => B.add(surf(o, U, Y, u0, u1, 0, CEIL, [], 0.15, ao), mWall);
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wall(V(X1, 0, 0), Z, BZ, FZ);
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // the skirting (cream) + the ceiling cove (cream, round every wall)
    B.box(mTrim, X0, 0, BZ, X1, 0.11, BZ + 0.022, cream); B.box(mTrim, X0, CEIL - 0.1, BZ, X1, CEIL, BZ + 0.07, cream);
    B.box(mTrim, X0, CEIL - 0.13, BZ, X1, CEIL - 0.1, BZ + 0.03, cream);
    for (const [x, s] of [[X0, 1], [X1, -1]] as [number, number][]) { B.box(mTrim, x, 0, BZ, x + s * 0.022, 0.11, FZ, cream); B.box(mTrim, x, CEIL - 0.1, BZ, x + s * 0.07, CEIL, FZ, cream); }
    B.box(mTrim, X0, 0, FZ - 0.022, X1, 0.11, FZ, cream); B.box(mTrim, X0, CEIL - 0.1, FZ - 0.07, X1, CEIL, FZ, cream);
    // the outer shell (closed for the key's shadow map): the holed back slab, sides, front, roof, floor
    const sh = "#2a2a4a";
    B.add(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), [rectPts(WX0, WX1, WY0, WY1)], (u, v) => V(u, v, BZ - TH)), mShell, undefined, sh);
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, sh); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, CEIL + 0.005, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, sh); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.004, FZ + WT, sh);
    // ================================================== THE WINDOW: reveal, frame + mullion + transom, sill, pelmet, drapes + sheers
    {
      const rv = "#f4e8d4", fr = "#fbf3e4";
      B.box(mPaint, WX0, WY0 - 0.004, BZ - TH, WX1, WY0, BZ, rv); B.box(mPaint, WX0, WY1, BZ - TH, WX1, WY1 + 0.004, BZ, rv);
      B.box(mPaint, WX0 - 0.004, WY0, BZ - TH, WX0, WY1, BZ, rv); B.box(mPaint, WX1, WY0, BZ - TH, WX1 + 0.004, WY1, BZ, rv);
      // the chunky cream frame (set back in the reveal) + one mullion + one transom (clear of the sun's path)
      const zs = BZ - TH * 0.55, bt = 0.06, f = 0.055;
      B.box(mTrim, WX0, WY0, zs - bt / 2, WX1, WY0 + f, zs + bt / 2, fr); B.box(mTrim, WX0, WY1 - f, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      B.box(mTrim, WX0, WY0, zs - bt / 2, WX0 + f, WY1, zs + bt / 2, fr); B.box(mTrim, WX1 - f, WY0, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      const xm = WX0 + MULL_U * (WX1 - WX0), ym = WY0 + TRAN_V * (WY1 - WY0);
      B.box(mTrim, xm - 0.02, WY0, zs - bt / 2, xm + 0.02, WY1, zs + bt / 2, fr);
      B.box(mTrim, WX0, ym - 0.02, zs - bt / 2, WX1, ym + 0.02, zs + bt / 2, fr);
      // the outer architrave (a cream casing round the opening on the sage wall)
      const ca = 0.07;
      B.box(mTrim, WX0 - ca, WY1, BZ, WX1 + ca, WY1 + ca, BZ + 0.025, cream);
      B.box(mTrim, WX0 - ca, WY0 - 0.12, BZ, WX0, WY1, BZ + 0.025, cream); B.box(mTrim, WX1, WY0 - 0.12, BZ, WX1 + ca, WY1, BZ + 0.025, cream);
      // the deep SILL (cream, rounded) + its apron
      B.rbox(mTrim, H.windowW + 0.2, 0.05, 0.3, 0.016, TRS((WX0 + WX1) / 2, WY0 - 0.025, BZ - 0.06), "#fff6e6");
      B.box(mTrim, WX0 - 0.02, WY0 - 0.13, BZ, WX1 + 0.02, WY0 - 0.05, BZ + 0.024, cream);
      // a tiny round SUCCULENT in a terracotta pot at the sill's right end (round leaves only)
      const sx = WX1 - 0.1, sz = BZ + 0.02;
      B.lathe(mPot, [[0, 0], [0.045, 0], [0.055, 0.07], [0.058, 0.08], [0, 0.08]], TRS(sx, WY0, sz), 20, "#d8784a");
      const mLeaf = rimMat("enrSucc", { vertexColors: true, rim: 0.8, trans: 0.4 });
      for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; B.sph(mLeaf, TRS(sx + Math.cos(a) * 0.03, WY0 + 0.1 + (i % 2) * 0.015, sz + Math.sin(a) * 0.03, a, 0, 0, [0.028, 0.04, 0.02]), 10, "#7ab87a"); }
      B.sph(mLeaf, TRS(sx, WY0 + 0.12, sz, 0, 0, 0, [0.026, 0.036, 0.026]), 10, "#8ac88a");
      // the cream PELMET (a box over the window: no rod, no cords)
      const pa = WX0 - 0.16, pb = WX1 + 0.16, py = WY1 + 0.16;
      B.rbox(mTrim, pb - pa, 0.2, 0.16, 0.02, TRS((pa + pb) / 2, py + 0.1, BZ + 0.08), "#fbf0de");
      // the white SHEERS + the MUSTARD drapes TIED BACK over the pane's outer edges (round brass tie-backs)
      const mSheer = hm("enrSheer", { vertexColors: true, side: THREE.DoubleSide, color: C("#fff8f0") });
      const mCur = hm("bwrCurtain", { vertexColors: true, side: THREE.DoubleSide, color: C("#f2a0b8") });
      const ytop = py, hem = WY0 - 0.14, tie = WY0 + 0.32;
      const leftOk = ![ytop - 0.1, tie, (tie + hem) / 2].some((y) => corner(WX0, y, BZ + 0.1, 0.14));
      B.add(sheer(WX0 - 0.08, WX0 + 0.12, ytop, hem + 0.02, BZ + 0.05, 0.4), mSheer);
      B.add(sheer(WX1 - 0.12, WX1 + 0.08, ytop, hem + 0.02, BZ + 0.05, 1.3), mSheer);
      const dl = new Bat(), dr = new Bat();
      if (leftOk) dl.add(drape(WX0 - 0.1, WX0 + 0.16, WX0 - 0.02, ytop, tie, hem, BZ + 0.12, 0.3, 8), mCur);
      dr.add(drape(WX1 - 0.16, WX1 + 0.1, WX1 + 0.02, ytop, tie, hem, BZ + 0.12, 1.7, 8), mCur);
      for (const [x, bt2] of (leftOk ? [[WX0 - 0.02, dl], [WX1 + 0.02, dr]] : [[WX1 + 0.02, dr]]) as [number, Bat][]) {
        bt2.rbox(mCur, 0.12, 0.05, 0.1, 0.02, TRS(x, tie, BZ + 0.13), "#c07090");
        bt2.cyl(mBrass, 0.028, 0.028, 0.02, 18, TRS(x, tie, BZ + 0.19, 0, Math.PI / 2), "#e8b84a");
      }
      // the drapes are their own meshes (a faint loop-safe sway about their top)
      for (const [bt2, px] of [[dl, WX0], [dr, WX1]] as [Bat, number][]) {
        const g = new THREE.Group(); g.position.set(px, ytop, 0); R.add(g);
        for (const m of bt2.build(g, true)) { m.matrixAutoUpdate = true; m.position.set(-px, -ytop, 0); this.drapes.push(m); }
      }
    }
    // ================================================== DRESSING
    {
      // a framed little MOON picture on the back wall above the nightstand (no words)
      const px = -1.62, py = 1.98;
      if (!inWatermarkOf([1, 4, 5], W(px, py, BZ), 0.3)) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.45), hm("bwrPic", { map: bwPicTex() }));
        m.position.set(px, py, BZ + 0.032); m.receiveShadow = true; R.add(m);
        B.rbox(mWood, 0.42, 0.51, 0.03, 0.008, TRS(px, py, BZ + 0.015), "#7a5030");
      }
      // a big leafy PLANT in a terracotta pot (the screen-right corner; round-ended broad leaves, no sticks)
      const qx = 2.08, qz = BZ + 0.42;
      B.lathe(mPot, [[0, 0], [0.15, 0], [0.19, 0.34], [0.205, 0.36], [0.205, 0.39], [0, 0.39]], TRS(qx, 0, qz), 28, "#d06e42");
      B.cyl(mPot, 0.19, 0.19, 0.01, 28, TRS(qx, 0.385, qz), "#4a3020");
      const mL = rimMat("enrLeaf", { vertexColors: true, side: THREE.DoubleSide, rim: 1.0, trans: 0.45 });
      const lg = leafGeo(0.42, 0.26, 10, 0.2, 0.16);
      const q = (i: number) => { const s = Math.sin(i * 91.7) * 43758.5; return s - Math.floor(s); };
      for (let i = 0; i < 13; i++) {
        const a = (i / 13) * Math.PI * 2 + q(i) * 0.4, up = 0.55 + 0.45 * q(i + 7), s = 0.85 + 0.35 * q(i + 3);
        const dir = V(Math.cos(a) * (1 - up * 0.6), up, Math.sin(a) * (1 - up * 0.6)), base = V(qx + Math.cos(a) * 0.05, 0.42 + 0.05 * q(i + 1), qz + Math.sin(a) * 0.05);
        B.add(lg, mL, leafAt(base, dir, V(Math.cos(a) * 0.2, 1, Math.sin(a) * 0.2 + 0.5), s), i % 3 === 0 ? "#4e9a5a" : i % 3 === 1 ? "#5aac64" : "#448a50");
      }
      // a flush round CEILING LIGHT (off; no cord): a frosted dome in a cream rim
      const lx = 0.0, lz = 1.4;
      if (!corner(lx, CEIL - 0.06, lz, 0.25)) {
        B.cyl(mTrim, 0.19, 0.19, 0.02, 28, TRS(lx, CEIL - 0.01, lz), "#f6ecda");
        B.add(new THREE.SphereGeometry(0.16, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mPaint, TRS(lx, CEIL - 0.02, lz, 0, 0, 0, [1, 0.4, 1]), "#fff8ee");
      }
    }
    B.build(R, true);
    // ================================================== OUTSIDE (NOINK, unlit, faded inside the watermark corner)
    const card = (tex: THREE.Texture, w: number, h: number, c: THREE.Vector3, transparent: boolean, order: number) => {
      const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: T.clampT(tex), transparent, depthWrite: !transparent, fog: false }), 0.8, transparent);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.copy(c); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; R.add(m); return mat;
    };
    // the sky: the card spans 1.8 x 1.8 window-plane metres (the pane shows its middle); the blue card under, the golden over it
    const sg = grow(SKY_D), skyC = behind(0.5, 0.42, SKY_D);
    card(T.skyTex("blue"), 1.8 * sg, 1.8 * sg, skyC, false, -3);
    this.skyG = card(T.skyTex("golden"), 1.8 * sg, 1.8 * sg, skyC.clone().add(V(0, 0, 0.05)), true, -2);
    this.skyM = card(T.skyTex("morning"), 1.8 * sg, 1.8 * sg, skyC.clone().add(V(0, 0, 0.1)), true, -1.5);
    const stg = grow(STAR_D);
    this.stars = card(T.starsTex(), 1.6 * stg, 1.0 * stg, behind(0.5, 0.85, STAR_D), true, -1);
    const clg = grow(CLOUD_D), clC = behind(0.5, 0.62, CLOUD_D);
    card(T.cloudsTex("blue"), 1.8 * clg, 0.9 * clg, clC, true, 0);
    this.cloudG = card(T.cloudsTex("golden"), 1.8 * clg, 0.9 * clg, clC.clone().add(V(0, 0, 0.02)), true, 0);
    this.cloudM = card(T.cloudsTex("morning"), 1.8 * clg, 0.9 * clg, clC.clone().add(V(0, 0, 0.04)), true, 0.5);
    // THE SUN DISC (between the clouds + the rooftops: the roofs and then the wall hide it as it sets)
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.35, 1.2, 1.05), transparent: true, depthWrite: false, fog: false }), 0, true));
    this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; R.add(this.sun);
    // THE MORNING SUN (a paler crisp disc, cross-faded with the dusk disc by mornW) + THE MOON (shot 4)
    this.sunM = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: bwMornSunTex(), color: new THREE.Color(1.3, 1.25, 1.12), transparent: true, depthWrite: false, fog: false }), 0, true));
    this.sunM.layers.set(NOINK); this.sunM.renderOrder = 1.1; this.sunM.frustumCulled = false; R.add(this.sunM);
    this.moon = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: bwMoonTex(), color: new THREE.Color(1.25, 1.25, 1.3), transparent: true, depthWrite: false, fog: false }), 0, true));
    this.moon.layers.set(NOINK); this.moon.renderOrder = 1; this.moon.frustumCulled = false; R.add(this.moon);
    // THE ROOFTOPS: texture row ROOF_BASE (under the near house feet) at pane v 0 (the sill), 2.2 m of window-plane width across the card
    const rg = grow(ROOF_D), rw = 2.2 * rg, rh = rw * (T.ROOF_H / T.ROOF_W), ROW = T.ROOF_BASE / T.ROOF_H;
    const rc = behind(0.5, 0, ROOF_D).add(V(0, rh * (ROW - 0.5), 0));
    card(T.roofsTex("blue"), rw, rh, rc, true, 2);
    this.roofG = card(T.roofsTex("golden"), rw, rh, rc.clone().add(V(0, 0, 0.01)), true, 3);
    this.roofM = card(T.roofsTex("morning"), rw, rh, rc.clone().add(V(0, 0, 0.015)), true, 3.5);
    this.litA = card(T.roofLitTex("a"), rw, rh, rc.clone().add(V(0, 0, 0.02)), true, 4);
    this.litB = card(T.roofLitTex("b"), rw, rh, rc.clone().add(V(0, 0, 0.03)), true, 4);
    // faint glass in the frame (a cool sheen: NOINK, barely there)
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(H.windowW - 0.1, H.windowH - 0.1), new THREE.MeshBasicMaterial({ map: T.glassTex(), transparent: true, depthWrite: false, fog: false, opacity: 0.32 }));
    glass.position.set((WX0 + WX1) / 2, (WY0 + WY1) / 2, BZ - TH * 0.55 + 0.035); glass.layers.set(NOINK); glass.renderOrder = 5; glass.frustumCulled = false; R.add(glass);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number, cam?: THREE.Camera) {
    const D = discAt(id, f), g = skyGoldAt(id, f), mk = mornSkyAt(id, f);
    this.skyG.opacity = g; this.cloudG.opacity = g * (1 - mk); this.roofG.opacity = smooth(g / 0.8);
    this.skyM.opacity = mk; this.cloudM.opacity = mk; this.roofM.opacity = mk;
    this.stars.opacity = 0.85 * (1 - smooth(g / 0.4));
    // THE ROOFTOP WINDOWS light up as the sky turns blue (loop-safe twinkle on two offset layers)
    const lit = 1 - smooth(g / 0.7);
    this.litA.opacity = lit * (0.8 + 0.2 * cycSin(f, 3)); this.litB.opacity = lit * (0.8 + 0.2 * cycSin(f, 4, 0.5));
    // THE SUN DISC faces the view-out reference lens (a flat card: no shimmer as the camera glides)
    this.sun.position.copy(D.sun); this.sun.scale.setScalar(D.sunS / 0.72);
    this.sun.lookAt(REF.x + BEDROOM[0], REF.y + BEDROOM[1], REF.z + BEDROOM[2]);
    const sm = smooth(D.mornW);
    (this.sun.material as THREE.MeshBasicMaterial).opacity = D.sunA * (1 - sm); this.sun.visible = D.sunA * (1 - sm) > 0.01;
    this.sunM.position.copy(D.sun); this.sunM.scale.setScalar(D.sunS / 0.72); this.sunM.quaternion.copy(this.sun.quaternion);
    (this.sunM.material as THREE.MeshBasicMaterial).opacity = D.sunA * sm; this.sunM.visible = D.sunA * sm > 0.01;
    this.moon.position.copy(D.moon); this.moon.scale.setScalar(D.moonS / 0.72); this.moon.quaternion.copy(this.sun.quaternion);
    (this.moon.material as THREE.MeshBasicMaterial).opacity = D.moonA; this.moon.visible = D.moonA > 0.01;
    // the drapes' faint sway (loop-safe: whole cycles per loop)
    this.drapes.forEach((m, i) => { m.parent!.rotation.z = 0.006 * cycSin(f, 1, i * 0.37); });
    void cam;
  }
}
