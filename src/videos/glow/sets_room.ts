// OWNER: agent a (sets). THE BEDROOM (local to HOME; shots 1, 3, 4, 5: looks "dusk", "dusk" -> "dark" 343-352, "dark" -> "afternoon"
// 466-490). A CLOSED, COSY, LIVED-IN cartoon KID'S BEDROOM lit by the WORLD rig (two-tone + the sun's shadow map): the thick walls keep the
// low sun (345 / 5, 4 pm: 345 / 12) out except through THE WINDOW in the right-hand wall (x1), so it falls in as a warm strip across BEAN;
// every interior surface is tessellated with a baked soft AO (vertex colour): the BLUE SHADE pools in the corners.
//   SHELL: honey oak boards; soft lilac star + cloud wallpaper over a periwinkle panelled dado; white skirting + dado rail + a stepped
//     cornice; a warm cream ceiling (NOT a flat dark band: light AO, a crisp cornice, and a sprinkle of GLOW-IN-THE-DARK STAR STICKERS that
//     are pale stickers at dusk and glow a faint mint-gold in "dark" (343-490): the dark room keeps readable shapes up top); the front wall.
//   THE WINDOW (x1 wall, WIN_C): a real opening through the 14 cm wall (lined reveals), a white casement frame (no mullion: the 4 pm sun
//     sits in the middle of the pane in C4turn), a white architrave, a shallow sill (kept behind BLIND_X: the blackout blind + its ring drop
//     past it, 343), a little potted plant at its back end, a white radiator under it (clear of the ring's drop at RING_Z).
//   OUTSIDE: the lawn, a picket fence, a swing, a shed, round trees (never on the sun line), backlit rooftops, gold clouds, THE LOW SUN: a
//     cartoon disc low over the rooftops on the line C4turn looks out of the window along (SUN_VIEW_BEARING): pink-gold at dusk, a higher,
//     hotter gold at 4 pm (shot 4). From C3dark the disc is hidden by the window's front jamb (it would sit right behind the scientist's
//     head): there the window glow + the lamp are the sources.
//   DRESSING (all wordless, below the hook band, nothing in the watermark corner: inWatermarkOf of every bedroom camera incl. glides):
//     THE DRESSER under the clock (back wall, screen-right: three pastel drawers, a toy rocket, a block stack, a nodding fern), a rocket
//     POSTER over the bed, a tall narrow BOOKCASE in the slot left of the bed (toys + blank spines), a low BOOKSHELF + two posters on the
//     left wall (the wide glides).
// Keep clear (props' / cast's / body's): BEAN_L + 0.75 m, the bed + nightstand + lamp + fairy lights (FAIRY_Y), the rug, the blind + roller box
// + ring + switch, the clock, the mirror, the gauge, the super camera rig, the scientist at SCI_L.
import * as THREE from "three";
import { HOME, cycSin, BLIND_X, RING_Z } from "./story";
import { ROOMD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { boardsTex, wainTex } from "./sets_ghkit";
import { grassHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import { surf } from "./sets_glkit";
import * as T from "./sets_gltex";

const H = ROOMD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const WZ0 = H.win[2] - H.winW / 2, WZ1 = H.win[2] + H.winW / 2, WY0 = H.win[1] - H.winH / 2, WY1 = H.win[1] + H.winH / 2;
const DADO = 0.72, SKIRT = 0.13, GY = -0.25;   // GY: the garden ground outside (the room sits a step up)
const C = (h: string) => new THREE.Color(h);
const MMs = (a: THREE.Matrix4, b: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b);
const W = (x: number, y: number, z: number) => new THREE.Vector3(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([1, 3, 4, 5], W(x, y, z), rad);
/** THE VISIBLE SUN (local direction, toward it): low over the rooftops on the line C4turn looks out of the window along (the rig's sun is
 *  345: the disc is the VISIBLE source, the rig the light). One bearing; dusk low (1, 3, 5), 4 pm higher (4). */
export const SUN_VIEW_BEARING = 291, SUN_VIEW_D = 300;
export const SUN_VIEW_EL = { dusk: 3.4, afternoon: 6.4 };
const sunV = (b: number, e: number) => { const B = THREE.MathUtils.degToRad(b), E = THREE.MathUtils.degToRad(e); return new THREE.Vector3(Math.cos(B) * Math.cos(E), Math.sin(E), Math.sin(B) * Math.cos(E)); };
const WIN_O = new THREE.Vector3(X1, 1.2, H.win[2]);
/** the visible sun's local centre (far out beyond the window) for a look group */
export const sunViewP = (k: "dusk" | "afternoon") => sunV(SUN_VIEW_BEARING, SUN_VIEW_EL[k]).multiplyScalar(SUN_VIEW_D).add(WIN_O);
/** (compat) the dusk sun's centre */
export const SUN_VIEW_P = sunViewP("dusk");
const SUN_VIEW = sunV(SUN_VIEW_BEARING, (SUN_VIEW_EL.dusk + SUN_VIEW_EL.afternoon) / 2);
// the cameras that look out of the window (first pass C4turn, C3dark, C3mirror + a margin): never hide the sun behind a tree / the shed
const EYES = [new THREE.Vector3(-0.55, 1.25, 3.0), new THREE.Vector3(-0.5, 1.3, 3.55), new THREE.Vector3(-0.02, 1.25, 2.75), new THREE.Vector3(-0.3, 1.25, 2.4)];
/** true when a thing (centre c, radius rad) would sit on (or close round) the visible sun's line from a camera: never hide the sun */
const onSun = (c: THREE.Vector3, rad: number) =>
  EYES.some((e) => { const d = c.clone().sub(e), L = d.length(); return d.angleTo(SUN_VIEW) < Math.atan(rad / L) + THREE.MathUtils.degToRad(5); });
// ---- baked AO: the blue shade that pools in the room's corners (kept LIGHT along the ceiling: never a dark band at the top of frame) ----
const AO = C("#8a90d0"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.5, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.35, 0.42); add(CEIL - p.y, 0.32, 0.3); add(p.x - X0); add(X1 - p.x, 0.5, 0.4); add(p.z - BZ, 0.5, 0.45); add(FZ - p.z);
  return WHITE.clone().lerp(AO, Math.min(0.8, k * 0.92));
};
/** a 5-point star shape (outer R, inner r) in the XY plane */
const starGeo = (R: number, r: number) => {
  const s = new THREE.Shape();
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? r : R; if (k) s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  s.closePath();
  return new THREE.ShapeGeometry(s);
};
/** a crescent moon shape (radius R) in the XY plane */
const moonGeo = (R: number) => {
  const s = new THREE.Shape(); s.absarc(0, 0, R, Math.PI * 0.35, Math.PI * 1.65, false);
  s.absarc(R * 0.45, 0, R * 0.8, Math.PI * 1.25, Math.PI * 0.75, true); s.closePath();
  return new THREE.ShapeGeometry(s, 24);
};
/** merge geometries, positions only (the additive glow layer needs nothing else) */
const mergeGeos = (list: THREE.BufferGeometry[]) => {
  const pos: number[] = [];
  for (const g0 of list) {
    const g = g0.index ? g0.toNonIndexed() : g0, p = g.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) pos.push(p.getX(i), p.getY(i), p.getZ(i));
  }
  const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  return out;
};

export class RoomShell {
  root = new THREE.Group();
  private fern = new THREE.Group();
  private starGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide });
  private discs: { dusk: THREE.Mesh; afternoon: THREE.Mesh };
  private mCeil: THREE.MeshLambertMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...HOME);
    const B = new Bat(), O = new Bat();   // B: the room, O: outdoors (both cast + receive)
    const V = V3;
    // ---------------- materials ----------------
    const mFloor = hm("glrFloor", { map: rep2(boardsTex("glOak", "#dca468", "#a06a3a", "#f4c890"), 1, 1), vertexColors: true });
    const mPaper = hm("glrPaper", { map: rep2(T.starPaperTex(), 1 / 0.7, 1 / 0.7), vertexColors: true });
    const mWain = hm("glrWain", { map: rep2(wainTex("glWain", "#a6a8e0", "#7a7cbc", "#d4d6f6"), 1 / 0.8, 1 / DADO), vertexColors: true });
    const ceilMap = rep2(T.ceilTex(), 0.5, 0.5);
    const mCeil = (this.mCeil = hm("glrCeil", { map: ceilMap, emissiveMap: ceilMap, emissive: C("#000000"), vertexColors: true }) as THREE.MeshLambertMaterial);
    const mTrim = hm("glrTrim", { vertexColors: true }), mShell = hm("glrShell", { vertexColors: true }), mWood = hm("glrWood", { vertexColors: true });
    const mGold = hm("glrGold", { vertexColors: true }), mLeaf = hm("glrLeaf", { vertexColors: true }), mPot = hm("glrPot", { vertexColors: true });
    const mToy = hm("glrToy", { vertexColors: true });
    const TRIM = "#fff6ea", REVEAL = "#f4e6e0";
    // ================================================== SHELL: floor, walls (wallpaper over the panelled dado), ceiling
    const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), O0 = V(0, 0, 0);
    B.add(surf(O0, X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.25, ao), mFloor);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.3, ao), mCeil);
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][]) => {
      B.add(surf(o, U, Y, u0, u1, 0, DADO, holes, 0.2, ao), mWain);
      B.add(surf(o, U, Y, u0, u1, DADO, CEIL, holes, 0.2, ao), mPaper);
    };
    wall(V(0, 0, BZ), X, X0, X1, []);                                          // back wall
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0, []);                               // front wall
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ, []);                               // left wall
    wall(V(X1, 0, 0), Z, BZ, FZ, [[WZ0, WZ1, WY0, WY1]]);                       // right wall + THE WINDOW
    // the outer shell (thick: casts the sun's shadow; its faces inside the opening = the lined reveals)
    const s = 0.003;
    B.box(mShell, X0 - WT, -0.3, BZ - WT, X1 + WT, CEIL + 0.2, BZ - s, REVEAL); B.box(mShell, X0 - WT, -0.3, FZ + s, X1 + WT, CEIL + 0.2, FZ + WT, REVEAL);
    B.box(mShell, X0 - WT, -0.3, BZ - WT, X0 - s, CEIL + 0.2, FZ + WT, REVEAL);
    B.box(mShell, X1 + s, -0.3, BZ - WT, X1 + WT, CEIL + 0.2, WZ0, REVEAL); B.box(mShell, X1 + s, -0.3, WZ1, X1 + WT, CEIL + 0.2, FZ + WT, REVEAL);
    B.box(mShell, X1 + s, -0.3, WZ0, X1 + WT, WY0, WZ1, REVEAL); B.box(mShell, X1 + s, WY1, WZ0, X1 + WT, CEIL + 0.2, WZ1, REVEAL);
    B.box(mShell, X0 - WT, CEIL + s, BZ - WT, X1 + WT, CEIL + 0.25, FZ + WT, REVEAL); B.box(mShell, X0 - WT, -0.3, BZ - WT, X1 + WT, -s, FZ + WT, "#8a6a4a");
    // ---- mouldings: skirting, dado rail, a stepped cornice (round all four walls; none of them crosses the window's height) ----
    const runs = (y0: number, y1: number, d: number, col: string) => {
      B.box(mTrim, X0, y0, BZ, X1, y1, BZ + d, col); B.box(mTrim, X0, y0, FZ - d, X1, y1, FZ, col);
      B.box(mTrim, X1 - d, y0, BZ + d, X1, y1, FZ - d, col); B.box(mTrim, X0, y0, BZ + d, X0 + d, y1, FZ - d, col);
    };
    runs(0, SKIRT, 0.022, TRIM); runs(SKIRT - 0.02, SKIRT, 0.03, TRIM);
    runs(DADO - 0.015, DADO + 0.03, 0.03, TRIM);
    runs(CEIL - 0.11, CEIL, 0.05, TRIM); runs(CEIL - 0.065, CEIL, 0.08, "#fffaf2"); runs(CEIL - 0.135, CEIL - 0.11, 0.028, "#f6eadc");
    // ---- GLOW-IN-THE-DARK STAR STICKERS on the ceiling (pale at dusk; their glow is driven in update: the "dark" look) ----
    {
      let sd = 17;
      const rr = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
      const sticker = hm("glrSticker", { vertexColors: true, side: THREE.DoubleSide });
      const glowGeos: THREE.BufferGeometry[] = [];
      const put = (geo: THREE.BufferGeometry, x: number, z: number, rot: number) => {
        B.add(geo.clone(), sticker, TRS(x, CEIL - 0.004, z, rot, Math.PI / 2), "#f6f2c8");
        glowGeos.push(geo.clone().applyMatrix4(TRS(x, CEIL - 0.006, z, rot, Math.PI / 2)));
      };
      const mx = -0.55, mz = 0.2;
      if (!corner(mx, CEIL, mz, 0.3)) put(moonGeo(0.15), mx, mz, 0.4);
      for (let i = 0, n = 0; i < 200 && n < 34; i++) {
        const x = X0 + 0.3 + rr() * (X1 - X0 - 0.6), z = BZ + 0.25 + rr() * (FZ - BZ - 1.4), R2 = 0.045 + rr() * 0.05, rot = rr() * 6.28;
        if (Math.hypot(x - mx, z - mz) < 0.3 || corner(x, CEIL, z, R2 + 0.05)) continue;
        put(starGeo(R2, R2 * 0.45), x, z, rot); n++;
      }
      if (glowGeos.length) {
        const merged = new THREE.Mesh(mergeGeos(glowGeos), this.starGlow);
        merged.layers.set(NOINK); merged.renderOrder = 3; merged.frustumCulled = false; R.add(merged);
      }
    }
    // ================================================== THE WINDOW: casement frame (in the reveal), architrave, sill + plant, radiator
    {
      const fx0 = X1 + 0.05, fx1 = X1 + 0.09, b = 0.06;
      // the casement frame: jambs + head + bottom rail (the glass is open air: the garden reads crisp; no mullion)
      B.box(mTrim, fx0, WY0, WZ0, fx1, WY1, WZ0 + b, TRIM); B.box(mTrim, fx0, WY0, WZ1 - b, fx1, WY1, WZ1, TRIM);
      B.box(mTrim, fx0, WY1 - b, WZ0, fx1, WY1, WZ1, TRIM); B.box(mTrim, fx0, WY0, WZ0, fx1, WY0 + b, WZ1, TRIM);
      B.box(mGold, fx0 - 0.015, WY0 + 0.45, WZ1 - b - 0.012, fx0, WY0 + 0.5, WZ1 - b + 0.012, "#e0b040");
      // the room-side architrave (flat, 2.2 cm proud: clear of body's roller box + blind at BLIND_X)
      const a = 0.075, d = 0.022;
      B.box(mTrim, X1 - d, WY0 - 0.035, WZ0 - a, X1, WY1 + a, WZ0, TRIM); B.box(mTrim, X1 - d, WY0 - 0.035, WZ1, X1, WY1 + a, WZ1 + a, TRIM);
      B.box(mTrim, X1 - d, WY1, WZ0 - a - 0.01, X1, WY1 + a, WZ1 + a + 0.01, TRIM);
      // the sill: kept BEHIND the blind's plane (its bottom bar + the pull ring drop past it when it is pulled down, 336-343) + its apron
      const sx0 = Math.max(BLIND_X + 0.045, X1 - 0.02);
      B.box(mTrim, sx0, WY0 - 0.035, WZ0 - 0.08, X1 + 0.11, WY0, WZ1 + 0.08, TRIM);
      B.box(mTrim, sx0 + 0.005, WY0 - 0.1, WZ0 - 0.05, X1, WY0 - 0.035, WZ1 + 0.05, "#f8eee0");
      // the sill plant: a little terracotta pot with a round plant at the FAR (back) end, in the reveal (behind the blind)
      const pz = WZ0 + 0.13, px = X1 + 0.05;
      B.cyl(mPot, 0.06, 0.047, 0.1, 16, TRS(px, WY0 + 0.05, pz), "#d8703a");
      B.cyl(mPot, 0.066, 0.066, 0.02, 16, TRS(px, WY0 + 0.095, pz), "#e8844a");
      for (let i = 0; i < 9; i++) { const an = (i / 9) * Math.PI * 2, rr = 0.04 + 0.024 * (i % 2); B.sph(mLeaf, TRS(px + Math.cos(an) * rr * 0.6, WY0 + 0.13 + 0.03 * Math.sin(i * 2.3), pz + Math.sin(an) * rr, 0, 0, 0, [0.04, 0.03, 0.04]), 10, i % 2 ? "#5aa84a" : "#4a983e"); }
      // THE RADIATOR under the window (white columns on two little feet), clear of the ring's drop (RING_Z)
      const rx0 = X1 - 0.1, rx1 = X1 - 0.035, rz0 = WZ0 + 0.1, rz1 = Math.min(WZ1 - 0.12, RING_Z - 0.16), ry0 = 0.14, ry1 = 0.52, n = 12;
      for (let i = 0; i < n; i++) { const z = rz0 + ((rz1 - rz0) * (i + 0.5)) / n; B.rbox(mTrim, rx1 - rx0, ry1 - ry0, ((rz1 - rz0) / n) * 0.82, 0.02, TRS((rx0 + rx1) / 2, (ry0 + ry1) / 2, z), "#f6efe4"); }
      B.box(mTrim, rx0 + 0.01, ry0 + 0.03, rz0, rx1 - 0.01, ry0 + 0.05, rz1, "#e8e0d4"); B.box(mTrim, rx0 + 0.01, ry1 - 0.05, rz0, rx1 - 0.01, ry1 - 0.03, rz1, "#e8e0d4");
      for (const z of [rz0 + 0.05, rz1 - 0.05]) B.box(mTrim, rx0 + 0.015, 0, z - 0.015, rx1 - 0.015, ry0, z + 0.015, "#e8e0d4");
      B.cyl(mGold, 0.018, 0.018, 0.05, 10, TRS(X1 - 0.067, ry0 + 0.08, rz0 - 0.035), "#c89030");
    }
    // ================================================== THE DRESSER under the clock (back wall, screen-right of BEAN)
    {
      const x0 = 0.4, x1 = 1.22, z0 = BZ, z1 = BZ + 0.42, h = 0.8, body = "#f4ead8", top = "#e8a86a";
      B.box(mWood, x0, 0.08, z0, x1, h - 0.03, z1 - 0.02, body);
      B.rbox(mWood, x1 - x0 + 0.04, 0.035, z1 - z0 + 0.02, 0.012, TRS((x0 + x1) / 2, h - 0.017, (z0 + z1) / 2 + 0.01), top);
      for (const x of [x0 + 0.05, x1 - 0.05]) for (const z of [z0 + 0.05, z1 - 0.07]) B.cyl(mWood, 0.025, 0.02, 0.08, 10, TRS(x, 0.04, z), "#c8945a");
      const dr = ["#9ad8c4", "#ffb0a0", "#ffe08a"];
      for (let k = 0; k < 3; k++) {
        const y0 = 0.12 + k * 0.215, y1 = y0 + 0.19;
        B.rbox(mWood, x1 - x0 - 0.06, y1 - y0, 0.03, 0.012, TRS((x0 + x1) / 2, (y0 + y1) / 2, z1 - 0.01), dr[2 - k]);
        for (const x of [x0 + 0.22, x1 - 0.22]) B.sph(mGold, TRS(x, (y0 + y1) / 2, z1 + 0.012, 0, 0, 0, [0.022, 0.022, 0.016]), 10, "#e0b040");
      }
      // on top: a toy rocket (screen-left end), a stack of three blocks, a nodding fern in a pot (screen-right end)
      const rx = x0 + 0.16, rz = (z0 + z1) / 2 + 0.02;
      B.lathe(mToy, [[0, 0], [0.05, 0.0], [0.055, 0.12], [0.045, 0.2], [0.025, 0.26], [0, 0.29]], TRS(rx, h, rz), 18, "#fff4ec");
      B.lathe(mToy, [[0, 0.2], [0.047, 0.2], [0.027, 0.26], [0, 0.292]], TRS(rx, h + 0.002, rz), 18, "#e0303a");
      B.sph(mToy, TRS(rx, h + 0.13, rz + 0.05, 0, 0, 0, [0.022, 0.022, 0.01]), 12, "#6ac8f0");
      for (let k = 0; k < 3; k++) { const an = (k / 3) * Math.PI * 2 + 0.5; B.box(mToy, -0.006, 0, 0, 0.006, 0.07, 0.06, "#e0303a", MMs(TRS(rx, h, rz, an), TRS(0, 0, 0.035))); }
      const bl = ["#4aa8ff", "#ffd23a", "#5ab85a"];
      for (let k = 0; k < 3; k++) B.rbox(mToy, 0.075, 0.075, 0.075, 0.008, TRS(x0 + 0.38 + (k === 2 ? 0.035 : k * 0.08), h + 0.0375 + (k === 2 ? 0.075 : 0), (z0 + z1) / 2 + 0.03, 0.2 * k), bl[k]);
      const fx = x1 - 0.13, fz = (z0 + z1) / 2;
      B.lathe(mPot, [[0, 0], [0.06, 0], [0.075, 0.11], [0.082, 0.12], [0.082, 0.135], [0, 0.135]], TRS(fx, h, fz), 20, "#7ac8e8");
      const g = this.fern; g.position.set(fx, h + 0.13, fz); R.add(g);
      const fm = hm("glrFern", { color: C("#4a983e"), side: THREE.DoubleSide });
      for (let i = 0; i < 9; i++) {
        const an = (i / 9) * Math.PI * 2 + 0.3, L = 0.16 + 0.05 * (i % 3);
        const tip = V(Math.cos(an) * L, 0.07 + 0.05 * (i % 2), Math.sin(an) * L * 0.6), cv = new THREE.QuadraticBezierCurve3(V(0, 0, 0), V(tip.x * 0.4, 0.18, tip.z * 0.4), tip);
        const frond = new THREE.Mesh(new THREE.TubeGeometry(cv, 10, 0.008, 5), fm); frond.castShadow = true; g.add(frond);
        for (let k = 1; k <= 5; k++) {
          const u = k / 6, p = cv.getPoint(u), lf = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 5), fm);
          lf.position.copy(p); lf.scale.set(0.03 * (1.1 - u * 0.5), 0.011, 0.03 * (1.1 - u * 0.5)); lf.rotation.y = -an; lf.castShadow = true; g.add(lf);
        }
      }
      g.traverse((o) => { o.frustumCulled = false; });
    }
    // ================================================== POSTERS (no words)
    const poster = (k: 0 | 1 | 2 | 3, c: THREE.Vector3, yaw: number, w: number, h2: number, fc: string) => {
      if (corner(c.x, c.y, c.z, Math.max(w, h2) * 0.6)) return;
      const M = TRS(c.x, c.y, c.z, yaw);
      B.add(new THREE.BoxGeometry(w + 0.05, h2 + 0.05, 0.025), mWood, M, fc);
      const art = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.02, h2 - 0.02), hm("glrPoster" + k, { map: T.posterTex(k) }));
      art.applyMatrix4(MMs(M, TRS(0, 0, 0.0135))); art.receiveShadow = true; art.frustumCulled = false; R.add(art);
    };
    poster(0, V(-1.42, 1.36, BZ + 0.014), 0, 0.4, 0.5, "#4aa8ff");                     // the rocket over the bed (below the fairy lights)
    poster(3, V(X0 + 0.014, 1.45, 1.55), Math.PI / 2, 0.5, 0.4, "#ffd23a");             // the whale over the low bookshelf (left wall)
    poster(1, V(X0 + 0.014, 1.5, 2.45), Math.PI / 2, 0.34, 0.42, "#e0603a");            // the dinosaur (left wall)
    // ================================================== BOOKCASES (blank spines + toys)
    {
      const spines = (key: string, seed: number, a0: number, a1: number, y: number, zf: number, alongX = true) => {
        const sp = new THREE.Mesh(new THREE.PlaneGeometry((a1 - a0) - 0.06, 0.26), hm(key, { map: T.spinesTex(seed), transparent: true, alphaTest: 0.5 }));
        if (alongX) sp.position.set((a0 + a1) / 2, y + 0.13, zf); else { sp.position.set(zf, y + 0.13, (a0 + a1) / 2); sp.rotation.y = Math.PI / 2; }
        sp.receiveShadow = true; sp.frustumCulled = false; R.add(sp);
      };
      // a tall narrow bookcase in the slot left of the bed (back wall)
      const bx0 = X0 + 0.02, bx1 = -2.02, z0 = BZ, z1 = BZ + 0.3, bh = 1.7, bc = "#ff9a8a", bd = "#d8706a";
      if (!corner((bx0 + bx1) / 2, bh * 0.8, z1, 0.45)) {
        B.box(mWood, bx0, 0, z0, bx0 + 0.03, bh, z1, bc); B.box(mWood, bx1 - 0.03, 0, z0, bx1, bh, z1, bc); B.box(mWood, bx0 - 0.01, bh - 0.03, z0, bx1 + 0.01, bh, z1 + 0.01, bc);
        B.box(mWood, bx0, 0, z0, bx1, 0.08, z1, bd); B.box(mWood, bx0 + 0.03, 0.08, z0, bx1 - 0.03, bh - 0.03, z0 + 0.012, bd);
        [0.08, 0.48, 0.88, 1.28].forEach((y, i) => {
          if (i) B.box(mWood, bx0 + 0.03, y - 0.022, z0, bx1 - 0.03, y, z1, bc);
          if (i === 2) {   // a shelf of toys: a ball + a little plush bear head
            B.sph(mToy, TRS(bx0 + 0.11, y + 0.07, z0 + 0.16, 0, 0, 0, 0.07), 14, "#ff5a6a");
            B.sph(mToy, TRS(bx1 - 0.11, y + 0.09, z0 + 0.15, 0, 0, 0, [0.085, 0.08, 0.07]), 14, "#c8945a");
            for (const dx of [-0.055, 0.055]) B.sph(mToy, TRS(bx1 - 0.11 + dx, y + 0.165, z0 + 0.15, 0, 0, 0, [0.03, 0.03, 0.02]), 10, "#c8945a");
          } else { spines("glrSpinesT" + i, i + 1, bx0, bx1, y, z1 - 0.035); B.box(mWood, bx0 + 0.04, y, z0 + 0.02, bx1 - 0.04, y + 0.1, z1 - 0.04, "#3a2a3a"); }
        });
      }
      // a low bookshelf along the left wall (toys on top)
      const lz0 = 1.05, lz1 = 2.05, lx0 = X0, lx1 = X0 + 0.32, lh = 0.82, lc = "#7ac8b0", ld = "#4a9a86";
      if (!corner(lx1, lh, (lz0 + lz1) / 2, 0.6)) {
        B.box(mWood, lx0, 0, lz0, lx1, lh, lz0 + 0.03, lc); B.box(mWood, lx0, 0, lz1 - 0.03, lx1, lh, lz1, lc); B.box(mWood, lx0, lh - 0.03, lz0 - 0.01, lx1 + 0.01, lh, lz1 + 0.01, lc);
        B.box(mWood, lx0, 0, lz0, lx1, 0.07, lz1, ld); B.box(mWood, lx0, 0.07, lz0 + 0.03, lx0 + 0.012, lh - 0.03, lz1 - 0.03, ld);
        B.box(mWood, lx0, 0.42, lz0 + 0.03, lx1, 0.442, lz1 - 0.03, lc);
        for (const [i, y] of [[0, 0.07], [1, 0.442]] as [number, number][]) { spines("glrSpinesL" + i, 6 + i, lz0, lz1, y, lx1 - 0.035, false); B.box(mWood, lx0 + 0.02, y, lz0 + 0.04, lx1 - 0.04, y + 0.1, lz1 - 0.04, "#3a2a3a"); }
        // toys on top: a yellow ball, a little box robot, a stacking-ring tower
        B.sph(mToy, TRS(lx0 + 0.16, lh + 0.07, lz0 + 0.2, 0, 0, 0, 0.07), 14, "#ffd23a");
        B.rbox(mToy, 0.12, 0.14, 0.1, 0.02, TRS(lx0 + 0.16, lh + 0.07, lz0 + 0.55), "#9aa8c8"); B.rbox(mToy, 0.1, 0.08, 0.09, 0.02, TRS(lx0 + 0.16, lh + 0.18, lz0 + 0.55), "#b8c4dc");
        B.sph(mToy, TRS(lx0 + 0.21, lh + 0.19, lz0 + 0.53, 0, 0, 0, 0.012), 8, "#ff5a6a"); B.sph(mToy, TRS(lx0 + 0.21, lh + 0.19, lz0 + 0.57, 0, 0, 0, 0.012), 8, "#ff5a6a");
        ["#e0303a", "#ff9a4a", "#ffd23a", "#5ab85a"].forEach((c, k) => B.torus(mToy, 0.055 - k * 0.009, 0.018, TRS(lx0 + 0.16, lh + 0.02 + k * 0.034, lz0 + 0.85, 0, Math.PI / 2), c));
        B.cyl(mToy, 0.008, 0.008, 0.17, 8, TRS(lx0 + 0.16, lh + 0.085, lz0 + 0.85), "#c8945a");
      }
    }
    // ================================================== OUTSIDE THE WINDOW: lawn, picket fence, swing, shed, trees, rooftops, clouds, THE SUN
    {
      const pk = hm("glrPicket", { vertexColors: true }), FZb = -7.5;
      for (let x = -4; x <= 22; x += 0.16) O.box(pk, x - 0.045, GY, FZb - 0.02, x + 0.045, GY + 0.92, FZb + 0.02, "#fff6ea");
      for (const y of [0.25, 0.66]) O.box(pk, -4, GY + y, FZb + 0.02, 22, GY + y + 0.06, FZb + 0.05, "#f0e6d8");
      for (let z = -7.5; z <= 6; z += 0.16) O.box(pk, 9 - 0.02, GY, z - 0.045, 9 + 0.02, GY + 0.92, z + 0.045, "#fff6ea");
      for (const y of [0.25, 0.66]) O.box(pk, 8.95, GY + y, -7.5, 8.98, GY + y + 0.06, 6, "#f0e6d8");
      const shx = 6.6, shz = -9.6, shed = hm("glrShed", { vertexColors: true });
      if (!onSun(new THREE.Vector3(shx, GY + 1.2, shz), 1.4)) {
        O.box(shed, shx - 1.0, GY, shz - 0.8, shx + 1.0, GY + 1.8, shz + 0.8, "#9cc4a6");
        O.add(new THREE.CylinderGeometry(0.95, 0.95, 2.3, 3, 1).rotateZ(Math.PI / 2).rotateX(Math.PI / 6), hm("glrRoof", { vertexColors: true }), TRS(shx, GY + 2.08, shz, 0, 0, 0, [1, 0.55, 1.05]), "#c8504a");
        O.box(shed, shx - 0.3, GY, shz + 0.8, shx + 0.3, GY + 1.45, shz + 0.83, "#e06a5a");
      }
      // a swing frame on the lawn (a kid's garden), never on the sun line
      const sw = hm("glrSwing", { vertexColors: true }), swx = 4.4, swz = -4.2;
      if (!onSun(new THREE.Vector3(swx, GY + 1.0, swz), 1.2)) {
        for (const dz of [-0.75, 0.75]) { O.rod(sw, V(swx - 0.55, GY, swz + dz), V(swx, GY + 1.9, swz + dz), 0.035, 8, "#e0403a"); O.rod(sw, V(swx + 0.55, GY, swz + dz), V(swx, GY + 1.9, swz + dz), 0.035, 8, "#e0403a"); }
        O.rod(sw, V(swx, GY + 1.9, swz - 0.8), V(swx, GY + 1.9, swz + 0.8), 0.035, 8, "#e0403a");
        for (const dz of [-0.2, 0.2]) O.rod(sw, V(swx, GY + 1.9, swz + dz), V(swx, GY + 0.5, swz + dz), 0.008, 4, "#fff6ea");
        O.box(sw, swx - 0.12, GY + 0.47, swz - 0.24, swx + 0.12, GY + 0.51, swz + 0.24, "#ffd23a");
      }
      const petal = hm("glrPetal", { vertexColors: true }), fl = ["#ff5a6a", "#ffd23a", "#fffaf0", "#c88aff", "#ff9a4a"];
      let fs = 5;
      const rr = () => { fs = (fs * 16807) % 2147483647; return (fs - 1) / 2147483646; };
      O.box(hm("glrSoil", { vertexColors: true }), -1, GY - 0.05, FZb + 0.05, 9, GY + 0.03, FZb + 0.75, "#6a4a32");
      for (let i = 0; i < 60; i++) {
        const x = -0.8 + rr() * 9.6, z = FZb + 0.15 + rr() * 0.5, h = 0.15 + rr() * 0.3;
        O.sph(mLeaf, TRS(x, GY + 0.07, z, 0, 0, 0, [0.14, 0.09, 0.14]), 10, rr() < 0.5 ? "#4a983e" : "#5aa84a");
        O.sph(petal, TRS(x, GY + h, z, 0, 0, 0, [0.06, 0.045, 0.06]), 10, fl[Math.floor(rr() * fl.length)]);
      }
    }
    {
      const lawn = hm("glrLawn", { map: grassHD(), vertexColors: true });
      const g = new THREE.PlaneGeometry(200, 200, 1, 1); g.rotateX(-Math.PI / 2); g.translate(0, GY - 0.005, 0);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4);
      O.add(g, lawn, undefined, "#d8f0a8");
    }
    {
      const veg = new Batch();
      const tree = (x: number, z: number, h: number, seed: number, kind: "round" | "fat" | "tall" | "bush" = "round") => {
        if (onSun(new THREE.Vector3(x, GY + h * 0.62, z), h * 0.45)) return;
        addVeg(veg, kind, x, GY, z, h, seed, 1);
      };
      tree(2.2, -10.5, 5.5, 11); tree(10.5, -8.5, 6.5, 12, "fat"); tree(13, -13, 5.0, 13); tree(-1.5, -12, 6.5, 14, "tall"); tree(17, -18, 7.5, 15);
      tree(4.0, -6.9, 1.3, 16, "bush"); tree(8.2, -6.6, 1.2, 17, "bush"); tree(11, -3, 4.5, 18); tree(12, 3, 5.5, 19, "fat"); tree(1.2, -6.8, 1.1, 20, "bush");
      tree(7.5, -1.5, 4.2, 21, "round"); tree(15, -6, 6, 22, "tall");
      veg.build(R, true);
    }
    // ---- the painted backlit house rows with a GAP on the visible sun's bearing (the low sun sets between the rooftops) ----
    {
      const d = 40, w = 24, h = w * (768 / 2048), half = THREE.MathUtils.radToDeg(Math.atan(w / 2 / d)), gap = 4.0;
      for (const [bd, kind] of [[SUN_VIEW_BEARING - gap - half, "back"], [SUN_VIEW_BEARING + gap + half, "front"]] as [number, "back" | "front"][]) {
        const b = THREE.MathUtils.degToRad(bd);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ map: T.streetTex(kind), transparent: true, alphaTest: 0.5, fog: false }));
        m.position.set(X1 + Math.cos(b) * d, GY - 0.03 * h, H.win[2] + Math.sin(b) * d); m.lookAt(X1, m.position.y, H.win[2]);
        m.layers.set(NOINK); m.frustumCulled = false; R.add(m);
      }
    }
    // ---- gold clouds (far billboards, off the sun line, never in the watermark corner) ----
    {
      const cl: [number, number, number][] = [[284, 6, 300], [312, 9, 360], [292, 13, 420], [320, 4, 280], [278, 16, 380], [304, 19, 330]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2000;
        if (Math.abs(bd - SUN_VIEW_BEARING) < 9 && el < SUN_VIEW_EL.afternoon + 8) return;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([1, 3, 4, 5], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(631 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(cp); m.lookAt(0, cp.y, 0); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      });
    }
    // ---- THE LOW SUN: a hot cartoon disc low over the rooftops (depth-tested: the walls, the blind + the rooftops hide it); dusk = pink-gold
    //      and low, 4 pm (shot 4) = hotter gold and higher ----
    const mkDisc = (k: "dusk" | "afternoon", col: THREE.Color, deg: number) => {
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T.sunTex(), color: col, transparent: true, depthWrite: false, fog: false }));
      disc.position.copy(sunViewP(k)); disc.lookAt(WIN_O); disc.scale.setScalar(2 * SUN_VIEW_D * Math.tan(THREE.MathUtils.degToRad(deg)));
      disc.layers.set(NOINK); disc.renderOrder = 2; disc.frustumCulled = false; R.add(disc);
      return disc;
    };
    this.discs = { dusk: mkDisc("dusk", new THREE.Color(1.3, 1.02, 0.9), 4.6), afternoon: mkDisc("afternoon", new THREE.Color(1.35, 1.25, 1.05), 4.9) };
    B.build(R, true); O.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number) {
    // loop-safe idles (cycSin: equal at 0 and 723): the fern nods
    this.fern.rotation.y = 0.04 * cycSin(f, 2 / 9, 0.6); this.fern.rotation.z = 0.02 * cycSin(f, 3 / 9, 0.1);
    // the visible sun: 4 pm in shot 4 (hidden by the blind until THE TURN), dusk elsewhere
    this.discs.afternoon.visible = id === 4; this.discs.dusk.visible = id !== 4;
    // the glow stickers: a faint mint-gold glow in "dark" (they charged up all day): the lights-out ramp (343-356) to THE TURN (466-482)
    const dk = id === 3 ? THREE.MathUtils.smoothstep(f, 343, 356) : id === 4 ? 1 - THREE.MathUtils.smoothstep(f, 466, 482) : 0;
    this.starGlow.color.setRGB(0.42 * dk, 0.52 * dk, 0.34 * dk);
    // the ceiling never reads as a dark hole at the top of frame: a soft warm self-lift (the lamp + fairy bounce at dusk, the sun at 4 pm),
    // a faint cool one in "dark"
    const pmK = id === 4 ? THREE.MathUtils.smoothstep(f, 466, 490) : 0, duK = id === 4 ? 0 : 1 - dk;
    this.mCeil.emissive.setRGB(0.1 * duK + 0.13 * pmK + 0.025 * dk * (1 - pmK), 0.075 * duK + 0.1 * pmK + 0.03 * dk * (1 - pmK), 0.07 * duK + 0.07 * pmK + 0.05 * dk * (1 - pmK));
  }
}
