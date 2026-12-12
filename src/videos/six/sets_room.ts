// OWNER: agent a (sets). THE SITTING ROOM (local to HOME; shots 1, 3, 4: looks "room", "room" -> "flood" 463-482). A CLOSED, COSY, LIVED-IN
// cartoon sitting room lit by the WORLD rig (two-tone + the sun's shadow map): the thick walls keep the low sun (345 / 7) out except through
// THE WINDOW in the right-hand wall (x1), where the half-drawn blind (body's) lets it in as a low warm strip across BEAN; THE TURN lifts the
// blind and it floods. Every interior surface is tessellated with a baked soft AO (vertex colour): the BLUE SHADE pools in the corners.
//   SHELL: honey oak boards, cream sprig wallpaper over a sage panelled dado, white skirting + dado rail + a plain cornice (the top of the
//     frame stays calm: the hook band), a warm-white ceiling, the front wall behind every camera.
//   THE WINDOW (x1 wall, WIN_C): a real opening through the 14 cm wall (lined reveals), a white casement frame + mullion, a white architrave,
//     a deep sill with a little potted plant at its FAR (back) end, a white radiator under it. NO curtains (QA: a curtain on the back side
//     stood right behind BEAN's head + the hook text in C1hook; the front side is the ring + left-hand + left-six space). The roller box + blind + ring are body's (kept clear: nothing at x > x1 - 0.1
//     inside the window width above the sill).
//   OUTSIDE: the lawn, a picket fence, a shed, round trees (never on the sun line), the painted backlit rooftops, gold clouds, and THE LOW SUN
//     itself: a cartoon disc low over the rooftops on the line the cameras look out along (SUN_VIEW: the room cameras see the garden toward
//     bearing ~285-311, the rig's sun is 345: the disc is the VISIBLE source, the rig the light).
//   DRESSING (back wall, left of BEAN in the trick cameras, all below the hook band): a low oak bookcase (blank spines) with a fern + a
//     little globe, framed pictures (no words), a tall bookcase further along. Nothing in the watermark corner (inWatermarkOf, every room
//     camera incl. glides).
// Keep clear (props' / cast's / body's): BEAN_L + the chair + his reach, the trails' space (footC, sixC), the side table + bowl (side),
// the lamp + its cabinet (lamp), the rug (props'), the roller box + blind + ring.
import * as THREE from "three";
import { HOME, cycSin } from "./story";
import { ROOMD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { boardsTex, wainTex } from "./sets_ghkit";
import { grassHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import { surf } from "./sets_sxkit";
import * as T from "./sets_sxtex";

const H = ROOMD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const WZ0 = H.win[2] - H.winW / 2, WZ1 = H.win[2] + H.winW / 2, WY0 = H.win[1] - H.winH / 2, WY1 = H.win[1] + H.winH / 2;
const DADO = 0.6, SKIRT = 0.13, GY = -0.25;   // GY: the garden ground outside (the room sits a step up)
const C = (h: string) => new THREE.Color(h);
const MMs = (a: THREE.Matrix4, b: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b);
const W = (x: number, y: number, z: number) => new THREE.Vector3(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([1, 3, 4], W(x, y, z), rad);
/** THE VISIBLE SUN (local direction, toward it): low over the rooftops on the line the room cameras look out of the window along */
export const SUN_VIEW_BEARING = 307, SUN_VIEW_EL = 2.2, SUN_VIEW_D = 300;
const sunV = (b: number, e: number) => { const B = THREE.MathUtils.degToRad(b), E = THREE.MathUtils.degToRad(e); return new THREE.Vector3(Math.cos(B) * Math.cos(E), Math.sin(E), Math.sin(B) * Math.cos(E)); };
export const SUN_VIEW = sunV(SUN_VIEW_BEARING, SUN_VIEW_EL);
/** the visible sun's local centre (far out beyond the window) */
export const SUN_VIEW_P = SUN_VIEW.clone().multiplyScalar(SUN_VIEW_D).add(new THREE.Vector3(X1, 1.2, H.win[2]));
const EYES = [new THREE.Vector3(-0.9, 1.2, 2.6), new THREE.Vector3(-1.1, 1.0, 2.15), new THREE.Vector3(-1.15, 1.3, 2.3), new THREE.Vector3(-0.3, 1.0, 2.45)];
/** true when a thing (centre c, radius rad) would sit on (or close round) the visible sun's line from a camera: never hide the sun */
const onSun = (c: THREE.Vector3, rad: number) =>
  EYES.some((e) => { const d = c.clone().sub(e), L = d.length(); return d.angleTo(SUN_VIEW) < Math.atan(rad / L) + THREE.MathUtils.degToRad(3); });
// ---- baked AO: the blue shade that pools in the room's corners + along the ceiling ----
const AO = C("#8090cc"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.5, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.35, 0.42); add(CEIL - p.y, 0.6, 0.45); add(p.x - X0); add(X1 - p.x, 0.5, 0.4); add(p.z - BZ); add(FZ - p.z);
  return WHITE.clone().lerp(AO, Math.min(0.85, k * 0.95));
};

export class RoomShell {
  root = new THREE.Group();
  private fern = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...HOME);
    const B = new Bat(), O = new Bat();   // B: the room, O: outdoors (both cast + receive)
    const V = V3;
    // ---------------- materials ----------------
    const mFloor = hm("sxrFloor", { map: rep2(boardsTex("sxOak", "#d8a066", "#a06a3a", "#f0c088"), 1, 1), vertexColors: true });
    const mPaper = hm("sxrPaper", { map: rep2(T.wallpaperTex(), 2, 2), vertexColors: true });
    const mWain = hm("sxrWain", { map: rep2(wainTex("sxWain", "#9cc4a6", "#6a9a7a", "#cfe8d4"), 1 / 0.8, 1 / DADO), vertexColors: true });
    const mCeil = hm("sxrCeil", { color: C("#fff4e6"), vertexColors: true });
    const mTrim = hm("sxrTrim", { vertexColors: true }), mShell = hm("sxrShell", { vertexColors: true }), mWood = hm("sxrWood", { vertexColors: true });
    const mGold = hm("sxrGold", { vertexColors: true }), mLeaf = hm("sxrLeaf", { vertexColors: true }), mPot = hm("sxrPot", { vertexColors: true });
    const TRIM = "#fff6ea", REVEAL = "#f4e6d0";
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
    // ---- mouldings: skirting, dado rail, a stepped cornice (round all four walls) ----
    const runs = (y0: number, y1: number, d: number, col: string) => {
      B.box(mTrim, X0, y0, BZ, X1, y1, BZ + d, col); B.box(mTrim, X0, y0, FZ - d, X1, y1, FZ, col);
      B.box(mTrim, X1 - d, y0, BZ + d, X1, y1, FZ - d, col); B.box(mTrim, X0, y0, BZ + d, X0 + d, y1, FZ - d, col);
    };
    runs(0, SKIRT, 0.022, TRIM); runs(SKIRT - 0.02, SKIRT, 0.03, TRIM);
    runs(DADO - 0.015, DADO + 0.03, 0.03, TRIM);
    runs(CEIL - 0.1, CEIL, 0.05, TRIM); runs(CEIL - 0.06, CEIL, 0.075, "#fffaf2");
    // ================================================== THE WINDOW: casement frame (in the reveal), architrave, sill + plant, radiator, curtain
    {
      const fx0 = X1 + 0.05, fx1 = X1 + 0.09, b = 0.06, zm = H.win[2];
      // the casement frame: jambs + head + bottom rail + the mullion (the glass is open air: the garden reads crisp)
      B.box(mTrim, fx0, WY0, WZ0, fx1, WY1, WZ0 + b, TRIM); B.box(mTrim, fx0, WY0, WZ1 - b, fx1, WY1, WZ1, TRIM);
      B.box(mTrim, fx0, WY1 - b, WZ0, fx1, WY1, WZ1, TRIM); B.box(mTrim, fx0, WY0, WZ0, fx1, WY0 + b, WZ1, TRIM);
      B.box(mTrim, fx0 - 0.005, WY0, zm - 0.028, fx1 + 0.005, WY1, zm + 0.028, TRIM);
      // little brass catches on the mullion
      B.box(mGold, fx0 - 0.015, WY0 + 0.3, zm - 0.065, fx0, WY0 + 0.34, zm - 0.03, "#e0b040"); B.box(mGold, fx0 - 0.015, WY0 + 0.3, zm + 0.03, fx0, WY0 + 0.34, zm + 0.065, "#e0b040");
      // the room-side architrave (flat, 2.2 cm proud: clear of body's roller box + blind at BLIND_X)
      const a = 0.075, d = 0.022;
      B.box(mTrim, X1 - d, WY0 - 0.035, WZ0 - a, X1, WY1 + a, WZ0, TRIM); B.box(mTrim, X1 - d, WY0 - 0.035, WZ1, X1, WY1 + a, WZ1 + a, TRIM);
      B.box(mTrim, X1 - d, WY1, WZ0 - a - 0.01, X1, WY1 + a, WZ1 + a + 0.01, TRIM);
      // the deep sill (projects into the room) + its apron
      B.box(mTrim, X1 - 0.075, WY0 - 0.035, WZ0 - 0.1, X1 + 0.11, WY0, WZ1 + 0.1, TRIM);
      B.box(mTrim, X1 - 0.03, WY0 - 0.11, WZ0 - 0.06, X1, WY0 - 0.035, WZ1 + 0.06, "#f8eee0");
      // the sill plant: a little terracotta pot with a round trailing plant at the FAR (back) end, clear of the blind + the ring
      const pz = WZ0 + 0.13, px = X1 + 0.03;
      B.cyl(mPot, 0.07, 0.055, 0.11, 16, TRS(px, WY0 + 0.055, pz), "#d8703a");
      B.cyl(mPot, 0.077, 0.077, 0.022, 16, TRS(px, WY0 + 0.105, pz), "#e8844a");
      for (let i = 0; i < 9; i++) { const an = (i / 9) * Math.PI * 2, rr = 0.045 + 0.028 * (i % 2); B.sph(mLeaf, TRS(px + Math.cos(an) * rr * 0.7, WY0 + 0.14 + 0.03 * Math.sin(i * 2.3), pz + Math.sin(an) * rr, 0, 0, 0, [0.045, 0.034, 0.045]), 10, i % 2 ? "#5aa84a" : "#4a983e"); }
      for (let i = 0; i < 3; i++) { const z = pz - 0.04 + i * 0.04; for (let k = 0; k < 4; k++) B.sph(mLeaf, TRS(X1 - 0.055, WY0 - 0.005 - k * 0.05, z + 0.01 * Math.sin(k + i), 0, 0, 0, [0.018, 0.024, 0.02]), 8, "#5aa84a"); }
      // THE RADIATOR under the window (white columns on two little feet)
      const rx0 = X1 - 0.1, rx1 = X1 - 0.035, rz0 = WZ0 + 0.12, rz1 = WZ1 - 0.12, ry0 = 0.14, ry1 = 0.5, n = 14;
      for (let i = 0; i < n; i++) { const z = rz0 + ((rz1 - rz0) * (i + 0.5)) / n; B.rbox(mTrim, rx1 - rx0, ry1 - ry0, ((rz1 - rz0) / n) * 0.82, 0.02, TRS((rx0 + rx1) / 2, (ry0 + ry1) / 2, z), "#f6efe4"); }
      B.box(mTrim, rx0 + 0.01, ry0 + 0.03, rz0, rx1 - 0.01, ry0 + 0.05, rz1, "#e8e0d4"); B.box(mTrim, rx0 + 0.01, ry1 - 0.05, rz0, rx1 - 0.01, ry1 - 0.03, rz1, "#e8e0d4");
      for (const z of [rz0 + 0.05, rz1 - 0.05]) B.box(mTrim, rx0 + 0.015, 0, z - 0.015, rx1 - 0.015, ry0, z + 0.015, "#e8e0d4");
      B.cyl(mGold, 0.018, 0.018, 0.05, 10, TRS(X1 - 0.067, ry0 + 0.08, rz1 + 0.035), "#c89030");
    }
    // ================================================== BACK WALL: a low oak bookcase (blank spines) + a fern + a globe; framed pictures
    {
      // (QA fix A5) the bookcase moved along the wall (it sat right behind the gold 6: the 6 now reads on the clean wall)
      const x0 = -1.95, x1 = -1.13, z0 = BZ, z1 = BZ + 0.3, h = 0.78, cw = "#b07a44";
      B.box(mWood, x0, 0, z0, x0 + 0.03, h, z1, cw); B.box(mWood, x1 - 0.03, 0, z0, x1, h, z1, cw); B.box(mWood, x0 - 0.015, h - 0.03, z0, x1 + 0.015, h, z1 + 0.015, "#c88a50");
      B.box(mWood, x0, 0, z0, x1, 0.07, z1, "#8a5a32"); B.box(mWood, x0 + 0.03, 0.07, z0, x1 - 0.03, h - 0.03, z0 + 0.012, "#7a4a2a");
      B.box(mWood, x0 + 0.03, 0.39, z0, x1 - 0.03, 0.415, z1, cw);
      for (const [i, y] of [[0, 0.07], [1, 0.415]] as [number, number][]) {
        const w = x1 - x0 - 0.07, sp = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.29), hm("sxrSpines" + i, { map: T.spinesTex(i + 4), transparent: true, alphaTest: 0.5 }));
        sp.position.set((x0 + x1) / 2, y + 0.145, z1 - 0.04); sp.receiveShadow = true; sp.frustumCulled = false; R.add(sp);
        B.box(mWood, x0 + 0.05, y, z0 + 0.02, x1 - 0.05, y + 0.1, z1 - 0.045, "#3a2a3a");
      }
      // on top: a little globe + a potted fern (its fronds nod: loop-safe)
      const tz = (z0 + z1) / 2;
      // (QA fix A5) no globe: it sat right behind the gold 6 and turned it into a "g" / "8"; the bookcase top stays clean
      const fx = x1 - 0.2;
      B.lathe(mPot, [[0, 0], [0.07, 0], [0.09, 0.13], [0.1, 0.14], [0.1, 0.16], [0, 0.16]], TRS(fx, h, tz), 20, "#e8844a");
      const g = this.fern; g.position.set(fx, h + 0.15, tz); R.add(g);
      const fm = hm("sxrFern", { color: C("#4a983e"), side: THREE.DoubleSide });
      for (let i = 0; i < 9; i++) {
        const an = (i / 9) * Math.PI * 2 + 0.3, L = 0.2 + 0.06 * (i % 3);
        const tip = V(Math.cos(an) * L, 0.08 + 0.05 * (i % 2), Math.sin(an) * L * 0.6), cv = new THREE.QuadraticBezierCurve3(V(0, 0, 0), V(tip.x * 0.4, 0.2, tip.z * 0.4), tip);
        const frond = new THREE.Mesh(new THREE.TubeGeometry(cv, 10, 0.01, 5), fm); frond.castShadow = true; g.add(frond);
        for (let k = 1; k <= 5; k++) {
          const u = k / 6, p = cv.getPoint(u), lf = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 5), fm);
          lf.position.copy(p); lf.scale.set(0.035 * (1.1 - u * 0.5), 0.012, 0.035 * (1.1 - u * 0.5)); lf.rotation.y = -an; lf.castShadow = true; g.add(lf);
        }
      }
      g.traverse((o) => { o.frustumCulled = false; });
      // framed pictures (no words), low on the wall (below the hook band)
      const frame = (k: 0 | 1 | 2 | 3, x: number, y: number, w: number, h2: number, fc: string) => {
        const c = new THREE.Vector3(x, y, BZ + 0.018);
        if (corner(c.x, c.y, c.z, Math.max(w, h2) * 0.6)) return;
        const M = TRS(c.x, c.y, c.z);
        B.add(new THREE.BoxGeometry(w + 0.07, h2 + 0.07, 0.035), mWood, M, fc);
        B.add(new THREE.PlaneGeometry(w + 0.02, h2 + 0.02), mTrim, MMs(M, TRS(0, 0, 0.0185)), "#fff8ea");
        const art = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.05, h2 - 0.05), hm("sxrArt" + k, { map: T.artTex(k) }));
        art.applyMatrix4(MMs(M, TRS(0, 0, 0.0195))); art.receiveShadow = true; art.frustumCulled = false; R.add(art);
      };
      frame(0, -0.72, 1.28, 0.34, 0.42, "#c89040");
      frame(2, -0.32, 1.2, 0.24, 0.3, "#3a6a8a");
      frame(3, -1.62, 1.34, 0.4, 0.5, "#e0603a");
      // a tall bookcase further along (revealed by the wider glides only)
      const bx0 = -2.9, bx1 = -2.05, bh = 1.9;
      if (!corner((bx0 + bx1) / 2, bh * 0.75, z1, 0.5)) {
        B.box(mWood, bx0, 0, z0, bx0 + 0.035, bh, z1, "#5a8ab8"); B.box(mWood, bx1 - 0.035, 0, z0, bx1, bh, z1, "#5a8ab8"); B.box(mWood, bx0, bh - 0.035, z0, bx1, bh, z1 + 0.01, "#5a8ab8");
        B.box(mWood, bx0, 0, z0, bx1, 0.1, z1, "#4a76a0"); B.box(mWood, bx0 + 0.035, 0.1, z0, bx1 - 0.035, bh - 0.035, z0 + 0.012, "#3e5e88");
        [0.1, 0.52, 0.94, 1.36].forEach((y, i) => {
          if (i) B.box(mWood, bx0 + 0.035, y - 0.025, z0, bx1 - 0.035, y, z1, "#5a8ab8");
          const sp = new THREE.Mesh(new THREE.PlaneGeometry(bx1 - bx0 - 0.08, 0.3), hm("sxrSpinesT" + i, { map: T.spinesTex(i), transparent: true, alphaTest: 0.5 }));
          sp.position.set((bx0 + bx1) / 2, y + 0.15, z1 - 0.04); sp.receiveShadow = true; sp.frustumCulled = false; R.add(sp);
          B.box(mWood, bx0 + 0.05, y, z0 + 0.02, bx1 - 0.05, y + 0.12, z1 - 0.045, "#3a2a3a");
        });
      }
    }
    // ================================================== OUTSIDE THE WINDOW: lawn, picket fence, shed, trees, rooftops, clouds, THE SUN
    {
      const pk = hm("sxrPicket", { vertexColors: true }), FZb = -7.5;
      for (let x = -4; x <= 22; x += 0.16) O.box(pk, x - 0.045, GY, FZb - 0.02, x + 0.045, GY + 0.92, FZb + 0.02, "#fff6ea");
      for (const y of [0.25, 0.66]) O.box(pk, -4, GY + y, FZb + 0.02, 22, GY + y + 0.06, FZb + 0.05, "#f0e6d8");
      // the side fence (along x 9: the near garden's edge, seen past the window's front jamb)
      for (let z = -7.5; z <= 6; z += 0.16) O.box(pk, 9 - 0.02, GY, z - 0.045, 9 + 0.02, GY + 0.92, z + 0.045, "#fff6ea");
      for (const y of [0.25, 0.66]) O.box(pk, 8.95, GY + y, -7.5, 8.98, GY + y + 0.06, 6, "#f0e6d8");
      // the shed (sage, a red roof, a coral door), a washing line (bare: nothing that reads as a letter)
      const shx = 6.6, shz = -9.6, shed = hm("sxrShed", { vertexColors: true });
      if (!onSun(new THREE.Vector3(shx, GY + 1.2, shz), 1.4)) {
        O.box(shed, shx - 1.0, GY, shz - 0.8, shx + 1.0, GY + 1.8, shz + 0.8, "#9cc4a6");
        O.add(new THREE.CylinderGeometry(0.95, 0.95, 2.3, 3, 1).rotateZ(Math.PI / 2).rotateX(Math.PI / 6), hm("sxrRoof", { vertexColors: true }), TRS(shx, GY + 2.08, shz, 0, 0, 0, [1, 0.55, 1.05]), "#c8504a");
        O.box(shed, shx - 0.3, GY, shz + 0.8, shx + 0.3, GY + 1.45, shz + 0.83, "#e06a5a");
      }
      const lp = hm("sxrPost", { vertexColors: true });
      O.cyl(lp, 0.04, 0.04, 1.9, 8, TRS(2.4, GY + 0.95, -3.4), "#fff6ea"); O.cyl(lp, 0.04, 0.04, 1.9, 8, TRS(7.2, GY + 0.95, -5.6), "#fff6ea");
      O.rod(hm("sxrCord", { vertexColors: true }), V(2.4, GY + 1.85, -3.4), V(7.2, GY + 1.85, -5.6), 0.008, 4, "#fff6ea");
      // a flower bed along the back fence
      const petal = hm("sxrPetal", { vertexColors: true }), fl = ["#ff5a6a", "#ffd23a", "#fffaf0", "#c88aff", "#ff9a4a"];
      let fs = 5;
      const rr = () => { fs = (fs * 16807) % 2147483647; return (fs - 1) / 2147483646; };
      O.box(hm("sxrSoil", { vertexColors: true }), -1, GY - 0.05, FZb + 0.05, 9, GY + 0.03, FZb + 0.75, "#6a4a32");
      for (let i = 0; i < 60; i++) {
        const x = -0.8 + rr() * 9.6, z = FZb + 0.15 + rr() * 0.5, h = 0.15 + rr() * 0.3;
        O.sph(mLeaf, TRS(x, GY + 0.07, z, 0, 0, 0, [0.14, 0.09, 0.14]), 10, rr() < 0.5 ? "#4a983e" : "#5aa84a");
        O.sph(petal, TRS(x, GY + h, z, 0, 0, 0, [0.06, 0.045, 0.06]), 10, fl[Math.floor(rr() * fl.length)]);
      }
    }
    // ---- the lawn (one big plane under everything outdoors) ----
    {
      const lawn = hm("sxrLawn", { map: grassHD(), vertexColors: true });
      const g = new THREE.PlaneGeometry(200, 200, 1, 1); g.rotateX(-Math.PI / 2); g.translate(0, GY - 0.005, 0);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4);
      O.add(g, lawn, undefined, "#d8f0a8");
    }
    // ---- trees: round cartoon trees framing the view, never on the visible sun's line ----
    {
      const veg = new Batch();
      const tree = (x: number, z: number, h: number, seed: number, kind: "round" | "fat" | "tall" | "bush" = "round") => {
        if (onSun(new THREE.Vector3(x, GY + h * 0.62, z), h * 0.45)) return;
        addVeg(veg, kind, x, GY, z, h, seed, 1);
      };
      tree(2.2, -10.5, 5.5, 11); tree(10.5, -8.5, 6.5, 12, "fat"); tree(13, -13, 5.0, 13); tree(-1.5, -12, 6.5, 14, "tall"); tree(17, -18, 7.5, 15);
      tree(4.0, -6.9, 1.3, 16, "bush"); tree(8.2, -6.6, 1.2, 17, "bush"); tree(11, -3, 4.5, 18); tree(12, 3, 5.5, 19, "fat"); tree(1.2, -6.8, 1.1, 20, "bush");
      veg.build(R, true);
    }
    // ---- the painted backlit house rows (transparent sky; self-lit so their hazy golden-hour colour holds) standing on the lawn beyond the
    //      garden, with a GAP on the visible sun's bearing: the low sun sets between the rooftops (never hidden by a roof) ----
    {
      const d = 40, w = 24, h = w * (768 / 2048), half = THREE.MathUtils.radToDeg(Math.atan(w / 2 / d)), gap = 4.5;
      for (const [bd, kind] of [[SUN_VIEW_BEARING - gap - half, "back"], [SUN_VIEW_BEARING + gap + half, "front"]] as [number, "back" | "front"][]) {
        const b = THREE.MathUtils.degToRad(bd);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ map: T.streetTex(kind), transparent: true, alphaTest: 0.5, fog: false }));
        m.position.set(X1 + Math.cos(b) * d, GY - 0.03 * h, H.win[2] + Math.sin(b) * d); m.lookAt(X1, m.position.y, H.win[2]);
        m.layers.set(NOINK); m.frustumCulled = false; R.add(m);
      }
    }
    // ---- gold clouds (far billboards, off the sun line, never in the watermark corner) ----
    {
      const cl: [number, number, number][] = [[288, 6, 300], [314, 9, 360], [296, 13, 420], [322, 4, 280], [280, 16, 380], [306, 19, 330]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2000;
        if (Math.abs(bd - SUN_VIEW_BEARING) < 10 && el < SUN_VIEW_EL + 8) return;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([1, 3, 4], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(611 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(cp); m.lookAt(0, cp.y, 0); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      });
    }
    // ---- THE LOW SUN: a hot cartoon disc low over the rooftops (depth-tested: the walls, the blind + the rooftops hide it) ----
    {
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.25, 1.15, 1.05), transparent: true, depthWrite: false, fog: false }));
      disc.position.copy(SUN_VIEW_P); disc.lookAt(X1, 1.2, H.win[2]); disc.scale.setScalar(2 * SUN_VIEW_D * Math.tan(THREE.MathUtils.degToRad(5.2)));
      disc.layers.set(NOINK); disc.renderOrder = 2; disc.frustumCulled = false; R.add(disc);
    }
    B.build(R, true); O.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, f: number) {
    // loop-safe idles (cycSin: equal at 0 and 753): the fern nods
    this.fern.rotation.y = 0.04 * cycSin(f, 2 / 17, 0.6); this.fern.rotation.z = 0.02 * cycSin(f, 3 / 17, 0.1);
  }
}
