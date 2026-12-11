// OWNER: agent a (sets). THE LIVING ROOM (local to HOME; shots 1, 3, 4, 5: looks "home", "hall" -> "flood" 479-499, "flood").
// A CLOSED, COSY, LIVED-IN cartoon living room, lit by the WORLD rig (two-tone + the sun's shadow map): the thick walls keep the low sun out
// except through THE WINDOW (home: 280 / 9, a warm rim on BEAN + long light) and, from THE TURN, THE FRONT DOOR (159 / 6: the beam lands on
// BEAN_L). Every interior surface is tessellated with a baked soft AO (vertex colour): the BLUE SHADE pools in the corners + along the
// ceiling.
//   SHELL: honey oak boards, cream sprig wallpaper over a sage panelled dado, white skirting + dado rail + a plain cornice (one line: the top of frame stays calm),
//     a warm-white ceiling with a rose + a fabric-drum PENDANT (unlit: daytime), the front wall behind every camera.
//   THE WINDOW (back wall): a real opening through the 14 cm wall (lined reveals), a white frame (mullion + transom), a deep sill with a
//     little trailing plant, a coral PELMET + two floor-length coral curtains TIED BACK with gold cords (a slow loop-safe sway).
//   OUTSIDE THE WINDOW: the back lawn, a picket fence, a shed, a washing line, round trees off the sun line, the painted backlit rooftops
//     (transparent sky: the world sky + the low sun show above them), gold clouds.
//   THE FRONT DOOR OPENING (left wall: lined reveals, a white architrave, an oak threshold); body's leaf fills it + swings in on
//     doorHinge (its arc kept clear). Beside it: coat hooks + coats (hinge side, beyond the arc), a shoe bench + an oval mirror (latch side).
//   OUTSIDE THE DOOR: a tiled porch with a plain doormat + a little canopy on two white posts, the crazy-paving path between flower beds, a
//     picket fence + an open gate, the pavement + the street, street trees, the painted houses across the street, gold clouds.
//   DRESSING: THE RUG under BEAN (red, patterned; sets', not props'), a bookcase (blank spines), a framed art cluster above the radiator,
//     a wall clock (ticks only), a big monstera, a sideboard + a framed print on the right wall. Nothing with words or numbers.
// The watermark corner (inWatermarkOf, every home camera incl. glides) = plain wall / ceiling: dressing there is dropped.
// Keep clear (props' / cast's / body's): BEAN_L + the host's arms, the sofa + cat, the radiator + socks, the side table + pot, the floor
// lamp, BEAN_DOOR_L -> BEAN_HOST_L, FRIEND_PORCH_L -> FRIEND_IN_L, the door's swing arc.
import * as THREE from "three";
import { HOME, cycSin } from "./story";
import { HOMED, inWatermarkOf } from "./sets_layout";
import { SUN_BEARING, SUN_EL } from "./looks";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { boardsTex, wainTex, rugRectTex } from "./sets_ghkit";
import { grassHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import { surf, tiedCurtain } from "./sets_smkit";
import * as T from "./sets_smtex";
import { monsteraTex } from "./sets_tex";

const H = HOMED;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const WX0 = H.win[0] - H.winW / 2, WX1 = H.win[0] + H.winW / 2, WY0 = H.win[1] - H.winH / 2, WY1 = H.win[1] + H.winH / 2;
const DZ0 = H.doorZ - H.doorW / 2, DZ1 = H.doorZ + H.doorW / 2, DH = H.doorH;
const DADO = 0.8, SKIRT = 0.13, GY = -0.12;   // GY: the garden ground outside (one step below the floor + the porch)
const C = (h: string) => new THREE.Color(h);
const MMs = (a: THREE.Matrix4, b: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b);
const W = (x: number, y: number, z: number) => new THREE.Vector3(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([1, 3, 4, 5], W(x, y, z), rad);
// the suns (local, unit, TOWARD the sun) for the sight-line tests of the outdoor dressing
const sunV = (b: number, e: number) => { const B = THREE.MathUtils.degToRad(b), E = THREE.MathUtils.degToRad(e); return new THREE.Vector3(Math.cos(B) * Math.cos(E), Math.sin(E), Math.sin(B) * Math.cos(E)); };
const SUN_H = sunV(SUN_BEARING.home, SUN_EL.home), SUN_D = sunV(SUN_BEARING.door, SUN_EL.door);
const EYES_H = [new THREE.Vector3(-0.3, 1.0, 3.8), new THREE.Vector3(0.12, 1.2, 2.6), new THREE.Vector3(0.16, 1.2, 2.75)];   // (cam pass: C1hook, C1sniff, C5follow)
const EYES_D = [new THREE.Vector3(-0.35, 1.3, 0.3), new THREE.Vector3(-0.13, 1.28, 0.25), new THREE.Vector3(-0.05, 1.22, 2.9)];   // (cam pass: C3door, C3visitor, C4meme)
/** true when a thing (centre c, radius rad) would sit on (or close round) the low sun's line from a viewpoint: never hide the sun disc */
const onSun = (c: THREE.Vector3, rad: number, sun: THREE.Vector3, eyes: THREE.Vector3[]) =>
  eyes.some((e) => { const d = c.clone().sub(e), L = d.length(); return d.angleTo(sun) < Math.atan(rad / L) + THREE.MathUtils.degToRad(2); });
// ---- baked AO: the blue shade that pools in the room's corners + along the ceiling ----
const AO = C("#8090cc"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.5, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.35, 0.42); add(CEIL - p.y, 0.6, 0.45); add(p.x - X0); add(X1 - p.x); add(p.z - BZ); add(FZ - p.z);
  return WHITE.clone().lerp(AO, Math.min(0.85, k * 0.95));
};
/** the hall mirror's painted reflection: cool glass + soft diagonal sheen bands (no figures) */
const mirrorTex = () => {
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 256;
  const g = cv.getContext("2d")!;
  const gr = g.createLinearGradient(0, 0, 256, 256); gr.addColorStop(0, "#c8dcec"); gr.addColorStop(0.5, "#9ab4d0"); gr.addColorStop(1, "#7a90b8");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.moveTo(40, 256); g.lineTo(110, 0); g.lineTo(150, 0); g.lineTo(80, 256); g.fill();
  g.fillStyle = "rgba(255,255,255,0.2)"; g.beginPath(); g.moveTo(120, 256); g.lineTo(170, 0); g.lineTo(186, 0); g.lineTo(136, 256); g.fill();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

export class HomeShell {
  root = new THREE.Group();
  private curtains: THREE.Mesh[] = [];
  private monstera: THREE.Group = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...HOME);
    const B = new Bat(), O = new Bat();   // B: the room, O: outdoors (both cast + receive)
    const V = V3;
    // ---------------- materials ----------------
    const mFloor = hm("smhFloor", { map: rep2(boardsTex("smOak", "#d8a066", "#a06a3a", "#f0c088"), 1, 1), vertexColors: true });
    const mPaper = hm("smhPaper", { map: rep2(T.wallpaperTex(), 2, 2), vertexColors: true });
    const mWain = hm("smhWain", { map: rep2(wainTex("smWain", "#9cc4a6", "#6a9a7a", "#cfe8d4"), 1 / 0.8, 1 / DADO), vertexColors: true });
    const mCeil = hm("smhCeil", { color: C("#fff4e6"), vertexColors: true });
    const mTrim = hm("smhTrim", { vertexColors: true });                    // painted wood (vertex colour per piece)
    const mShell = hm("smhShell", { vertexColors: true });
    const mWood = hm("smhWood", { vertexColors: true });
    const mFab = hm("smhFab", { vertexColors: true, side: THREE.DoubleSide });
    const mGold = hm("smhGold", { vertexColors: true }), mLeaf = hm("smhLeaf", { vertexColors: true }), mPot = hm("smhPot", { vertexColors: true });
    const TRIM = "#fff6ea", REVEAL = "#f4e6d0";
    // ================================================== SHELL: floor, walls (wallpaper over the panelled dado), ceiling
    const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), O0 = V(0, 0, 0);
    B.add(surf(O0, X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.25, ao), mFloor);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.3, ao), mCeil);
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][]) => {
      B.add(surf(o, U, Y, u0, u1, 0, DADO, holes, 0.25, ao), mWain);
      B.add(surf(o, U, Y, u0, u1, DADO, CEIL, holes, 0.25, ao), mPaper);
    };
    wall(V(0, 0, BZ), X, X0, X1, [[WX0, WX1, WY0, WY1]]);                    // back wall + THE WINDOW
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0, []);                             // front wall
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ, [[-DZ1, -DZ0, 0, DH]]);          // left wall + THE FRONT DOOR
    wall(V(X1, 0, 0), Z, BZ, FZ, []);                                         // right wall
    // the outer shell (thick: casts the sun's shadow; its faces inside the openings = the lined reveals)
    const s = 0.003;
    B.box(mShell, X0 - WT, -0.2, BZ - WT, WX0, CEIL + 0.2, BZ - s, REVEAL); B.box(mShell, WX1, -0.2, BZ - WT, X1 + WT, CEIL + 0.2, BZ - s, REVEAL);
    B.box(mShell, WX0, -0.2, BZ - WT, WX1, WY0, BZ - s, REVEAL); B.box(mShell, WX0, WY1, BZ - WT, WX1, CEIL + 0.2, BZ - s, REVEAL);
    B.box(mShell, X0 - WT, -0.2, BZ - WT, X0 - s, CEIL + 0.2, DZ0, REVEAL); B.box(mShell, X0 - WT, -0.2, DZ1, X0 - s, CEIL + 0.2, FZ + WT, REVEAL);
    B.box(mShell, X0 - WT, DH, DZ0, X0 - s, CEIL + 0.2, DZ1, REVEAL);
    B.box(mShell, X1 + s, -0.2, BZ - WT, X1 + WT, CEIL + 0.2, FZ + WT, REVEAL); B.box(mShell, X0 - WT, -0.2, FZ + s, X1 + WT, CEIL + 0.2, FZ + WT, REVEAL);
    B.box(mShell, X0 - WT, CEIL + s, BZ - WT, X1 + WT, CEIL + 0.25, FZ + WT, REVEAL); B.box(mShell, X0 - WT, -0.3, BZ - WT, X1 + WT, -s, FZ + WT, "#8a6a4a");
    // ---- mouldings: skirting, dado rail, picture rail, a stepped cornice (round all four walls; skirting + dado break at the door) ----
    const runs = (y0: number, y1: number, d: number, col: string, door: boolean) => {
      B.box(mTrim, X0, y0, BZ, X1, y1, BZ + d, col); B.box(mTrim, X0, y0, FZ - d, X1, y1, FZ, col); B.box(mTrim, X1 - d, y0, BZ, X1, y1, FZ, col);
      if (door) { B.box(mTrim, X0, y0, BZ, X0 + d, y1, DZ0 - 0.09, col); B.box(mTrim, X0, y0, DZ1 + 0.09, X0 + d, y1, FZ, col); }
      else B.box(mTrim, X0, y0, BZ, X0 + d, y1, FZ, col);
    };
    runs(0, SKIRT, 0.022, TRIM, true); runs(SKIRT - 0.02, SKIRT, 0.03, TRIM, true);
    runs(DADO - 0.015, DADO + 0.035, 0.032, TRIM, true);
    runs(CEIL - 0.1, CEIL, 0.06, TRIM, false);
    // ================================================== THE WINDOW: frame (mullion + transom), deep sill, sill plant, pelmet, curtains
    {
      const fz0 = BZ - 0.1, fz1 = BZ - 0.04, b = 0.065;
      B.box(mTrim, WX0, WY0, fz0, WX0 + b, WY1, fz1, TRIM); B.box(mTrim, WX1 - b, WY0, fz0, WX1, WY1, fz1, TRIM);
      B.box(mTrim, WX0, WY0, fz0, WX1, WY0 + b, fz1, TRIM); B.box(mTrim, WX0, WY1 - b, fz0, WX1, WY1, fz1, TRIM);
      const xm = H.win[0], yt = WY0 + (WY1 - WY0) * 0.9;   // (cam pass) the transom tucked behind the pelmet: the low sun shows in one tall pane
      B.box(mTrim, xm - 0.03, WY0, fz0 - 0.005, xm + 0.03, WY1, fz1 + 0.005, TRIM);
      B.box(mTrim, WX0, yt - 0.025, fz0 - 0.005, WX1, yt + 0.025, fz1 + 0.005, TRIM);
      // the casement sashes (thin inner stiles) + little brass catches
      for (const [a, c] of [[WX0 + b, xm - 0.03], [xm + 0.03, WX1 - b]]) {
        B.box(mTrim, a, WY0 + b, fz1 - 0.012, a + 0.03, yt - 0.025, fz1, "#f4ece0"); B.box(mTrim, c - 0.03, WY0 + b, fz1 - 0.012, c, yt - 0.025, fz1, "#f4ece0");
      }
      B.box(mGold, xm - 0.07, WY0 + 0.32, fz1, xm - 0.035, WY0 + 0.36, fz1 + 0.015, "#e0b040"); B.box(mGold, xm + 0.035, WY0 + 0.32, fz1, xm + 0.07, WY0 + 0.36, fz1 + 0.015, "#e0b040");
      // the deep sill (projects into the room) + its apron
      B.box(mTrim, WX0 - 0.08, WY0 - 0.035, BZ - 0.1, WX1 + 0.08, WY0, BZ + 0.075, TRIM);
      B.box(mTrim, WX0 - 0.03, WY0 - 0.11, BZ, WX1 + 0.03, WY0 - 0.035, BZ + 0.02, TRIM);
      // the sill plant: a little terracotta pot with a round trailing plant (screen-right end, clear of the cat)
      const px = WX1 - 0.16, pz = BZ + 0.0;
      B.cyl(mPot, 0.075, 0.06, 0.12, 16, TRS(px, WY0 + 0.06, pz), "#d8703a");
      B.cyl(mPot, 0.082, 0.082, 0.025, 16, TRS(px, WY0 + 0.115, pz), "#e8844a");
      for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, rr = 0.05 + 0.03 * (i % 2); B.sph(mLeaf, TRS(px + Math.cos(a) * rr, WY0 + 0.15 + 0.03 * Math.sin(i * 2.3), pz + Math.sin(a) * rr * 0.7, 0, 0, 0, [0.05, 0.035, 0.05]), 10, i % 2 ? "#5aa84a" : "#4a983e"); }
      for (let i = 0; i < 4; i++) { const x = px - 0.06 + i * 0.04; for (let k = 0; k < 4; k++) B.sph(mLeaf, TRS(x + 0.01 * Math.sin(k + i), WY0 + 0.07 - k * 0.055, pz + 0.085, 0, 0, 0, [0.025, 0.02, 0.018]), 8, "#5aa84a"); }
      // THE PELMET (a fabric-covered board) hides the curtain track + the top of the opening (keeps the hook band calm)
      const pel = hm("smhPelmet", { vertexColors: true });
      const PY = WY1 - 0.105;   // the pelmet's bottom (follows the window: cam pass)
      B.box(pel, WX0 - 0.44, PY, BZ, WX1 + 0.44, PY + 0.31, BZ + 0.13, "#e06a5a");
      B.box(pel, WX0 - 0.45, PY - 0.02, BZ + 0.125, WX1 + 0.45, PY + 0.03, BZ + 0.14, "#f0c060");
      B.box(pel, WX0 - 0.45, PY + 0.29, BZ + 0.125, WX1 + 0.45, PY + 0.31, BZ + 0.14, "#a8403a");
      // THE CURTAINS: floor-length, tied back (a slow sway in update)
      const cm = hm("smhCurtain", { vertexColors: true, side: THREE.DoubleSide, color: C("#e8705e") });
      const CT = 0.5 * (PY + 0.01);   // the tie-backs at half height
      for (const [xo, dir, seed] of [[WX0 - 0.4, 1, 1.3], [WX1 + 0.4, -1, 4.1]] as [number, 1 | -1, number][]) {
        const m = new THREE.Mesh(tiedCurtain(0.62, 0.03, PY + 0.01, CT, dir, seed, 0.028, 0.34), cm);
        m.position.set(xo, PY + 0.01, BZ + 0.085); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; R.add(m); this.curtains.push(m);
        // the tie-back cord + tassel (gold) + its wall hook
        const tx = xo + dir * 0.62 * 0.34 * 0.55;
        B.torus(mGold, 0.11, 0.014, TRS(tx, CT, BZ + 0.085, 0, Math.PI / 2, 0, [1.2, 1, 0.5]), "#f0c040");
        B.cyl(mGold, 0.012, 0.03, 0.09, 10, TRS(tx + dir * 0.1, CT - 0.09, BZ + 0.13), "#f0c040");
        B.cyl(mGold, 0.012, 0.012, 0.03, 8, TRS(tx, CT, BZ + 0.015, 0, Math.PI / 2), "#c89030");
      }
    }
    // ================================================== THE FRONT DOOR OPENING: architrave, threshold, plinth blocks
    {
      const a = 0.09, d = 0.026;
      B.box(mTrim, X0, 0, DZ0 - a, X0 + d, DH + a, DZ0, TRIM); B.box(mTrim, X0, 0, DZ1, X0 + d, DH + a, DZ1 + a, TRIM);
      B.box(mTrim, X0, DH, DZ0 - a - 0.02, X0 + d + 0.01, DH + a + 0.02, DZ1 + a + 0.02, TRIM);
      B.box(mTrim, X0, DH + a + 0.02, DZ0 - a - 0.03, X0 + d + 0.025, DH + a + 0.045, DZ1 + a + 0.03, TRIM);
      B.box(mWood, X0 - WT, 0, DZ0, X0 + 0.03, 0.018, DZ1, "#b07a44");
      B.box(mTrim, X0, 0, DZ0 - a - 0.005, X0 + d + 0.012, 0.18, DZ0, "#f4ecdc"); B.box(mTrim, X0, 0, DZ1, X0 + d + 0.012, 0.18, DZ1 + a + 0.005, "#f4ecdc");
    }
    // ================================================== THE RUG under BEAN (red, patterned)
    {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5).rotateX(-Math.PI / 2), hm("smhRug", { map: rugRectTex("smRug", "#d85a4a", "#9a2e3a", "#f0c060", "#fff0d0"), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      m.position.set(-0.05, 0.006, -0.1); m.receiveShadow = true; m.frustumCulled = false; R.add(m);
      B.box(hm("smhRugEdge", { vertexColors: true }), -1.25, 0, -0.85, 1.15, 0.005, 0.65, "#7a2430");
    }
    // ================================================== THE PENDANT (ceiling rose, cord, a mustard fabric drum shade: off in daylight)
    {
      const px = -1.3, pz = 1.75, py = 2.22;
      if (!corner(px, py, pz, 0.3)) {
        B.cyl(mTrim, 0.12, 0.14, 0.035, 24, TRS(px, CEIL - 0.018, pz), "#fffaf0");
        B.rod(hm("smhCord", { vertexColors: true }), V(px, CEIL - 0.03, pz), V(px, py + 0.12, pz), 0.007, 6, "#3a2a30");
        B.cyl(hm("smhShade", { vertexColors: true, side: THREE.DoubleSide }), 0.2, 0.24, 0.22, 32, TRS(px, py, pz), "#f0b040", true);
        B.torus(mGold, 0.2, 0.008, TRS(px, py + 0.11, pz, 0, Math.PI / 2), "#c88a20"); B.torus(mGold, 0.24, 0.008, TRS(px, py - 0.11, pz, 0, Math.PI / 2), "#c88a20");
        B.sph(hm("smhBulb", { vertexColors: true }), TRS(px, py - 0.02, pz, 0, 0, 0, 0.05), 12, "#fff4dc");
      }
    }
    // ================================================== BACK WALL LEFT: the bookcase (corner) + THE ART CLUSTER above the radiator
    {
      const x0 = X0 + 0.06, x1 = X0 + 0.92, z0 = BZ, z1 = BZ + 0.32, h = 1.96, cw = "#5a8ab8";
      if (!corner((x0 + x1) / 2, h * 0.75, z1, 0.5)) {
        B.box(mWood, x0, 0, z0, x0 + 0.035, h, z1, cw); B.box(mWood, x1 - 0.035, 0, z0, x1, h, z1, cw); B.box(mWood, x0, h - 0.035, z0, x1, h, z1 + 0.01, cw);
        B.box(mWood, x0, 0, z0, x1, 0.1, z1, "#4a76a0"); B.box(mWood, x0 + 0.035, 0.1, z0, x1 - 0.035, h - 0.035, z0 + 0.012, "#3e5e88");
        const shelves = [0.1, 0.52, 0.94, 1.36];
        shelves.forEach((y, i) => {
          if (i) B.box(mWood, x0 + 0.035, y - 0.025, z0, x1 - 0.035, y, z1, cw);
          if (i === 3) return;
          const w = x1 - x0 - 0.08, sp = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.3), hm("smhSpines" + i, { map: T.spinesTex(i), transparent: true, alphaTest: 0.5 }));
          sp.position.set((x0 + x1) / 2, y + 0.15, z1 - 0.04); sp.receiveShadow = true; sp.frustumCulled = false; R.add(sp);
          B.box(mWood, x0 + 0.05, y, z0 + 0.02, x1 - 0.05, y + 0.12, z1 - 0.045, "#3a2a3a");
        });
        // the top shelf: a little globe + a potted fern
        B.sph(hm("smhGlobe", { vertexColors: true }), TRS(x0 + 0.25, 1.36 + 0.2, (z0 + z1) / 2, 0, 0, 0, 0.12), 20, "#5aa8d8");
        B.torus(mGold, 0.135, 0.008, TRS(x0 + 0.25, 1.56, (z0 + z1) / 2, 0.4, 0, 0.3), "#c89030");
        B.cyl(mWood, 0.05, 0.08, 0.06, 12, TRS(x0 + 0.25, 1.39, (z0 + z1) / 2), "#3a2a3a");
        B.cyl(mPot, 0.08, 0.06, 0.12, 14, TRS(x1 - 0.2, 1.42, (z0 + z1) / 2), "#e8844a");
        for (let i = 0; i < 7; i++) B.sph(mLeaf, TRS(x1 - 0.2 + 0.05 * Math.cos(i * 0.9), 1.53 + 0.03 * (i % 3), (z0 + z1) / 2 + 0.05 * Math.sin(i * 0.9), 0, 0, 0, [0.06, 0.04, 0.06]), 10, "#4a983e");
      }
      // the art cluster: a big sunset landscape + the cat's portrait + the bean-family photo (frames + mats; no words)
      const frame = (k: 0 | 1 | 2 | 3, x: number, y: number, w: number, h2: number, fc: string, z = BZ, yaw = 0) => {
        const n = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), c = new THREE.Vector3(x, y, z).addScaledVector(n, 0.018);
        if (corner(c.x, c.y, c.z, Math.max(w, h2) * 0.6)) return;
        const M = TRS(c.x, c.y, c.z, yaw);
        B.add(new THREE.BoxGeometry(w + 0.08, h2 + 0.08, 0.035), mWood, M, fc);
        B.add(new THREE.PlaneGeometry(w + 0.02, h2 + 0.02), mTrim, MMs(M, TRS(0, 0, 0.0185)), "#fff8ea");
        const art = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.06, h2 - 0.06), hm("smhArt" + k, { map: T.artTex(k) }));
        art.applyMatrix4(MMs(M, TRS(0, 0, 0.0195))); art.receiveShadow = true; art.frustumCulled = false; R.add(art);
      };
      frame(0, -2.42, 1.58, 0.5, 0.62, "#c89040");
      frame(1, -1.78, 1.76, 0.3, 0.37, "#3a2a3a");
      frame(3, -1.78, 1.33, 0.3, 0.37, "#e0603a");
      frame(2, X1, 1.6, 0.46, 0.58, "#2e8a7a", 1.65, -Math.PI / 2);
      const ck = V(2.42, 1.92, BZ + 0.03);
      if (!corner(ck.x, ck.y, ck.z, 0.25)) {
        B.cyl(mWood, 0.2, 0.2, 0.05, 40, TRS(ck.x, ck.y, ck.z, 0, Math.PI / 2), "#b07a44");
        B.torus(mWood, 0.2, 0.022, TRS(ck.x, ck.y, ck.z + 0.025), "#8a5a32");
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.18, 48), hm("smhClock", { map: T.clockTex(), transparent: true, alphaTest: 0.5 }));
        face.position.set(ck.x, ck.y, ck.z + 0.027); face.receiveShadow = true; R.add(face);
      }
    }
    // ================================================== THE RIGHT WALL: a teal sideboard (+ a vase of tulips, a little bowl)
    {
      const x0 = X1 - 0.46, z0 = 0.95, z1 = 2.35, h = 0.74, tc = "#3a9a8a";
      B.box(mWood, x0, 0.08, z0, X1, h, z1, tc); B.box(mWood, x0 - 0.02, h, z0 - 0.02, X1, h + 0.04, z1 + 0.02, "#b07a44");
      B.box(mWood, x0 + 0.02, 0, z0 + 0.04, x0 + 0.06, 0.08, z0 + 0.08, "#6a4a2a"); B.box(mWood, x0 + 0.02, 0, z1 - 0.08, x0 + 0.06, 0.08, z1 - 0.04, "#6a4a2a");
      for (const z of [(z0 + z1) / 2 - 0.35, (z0 + z1) / 2 + 0.35]) { B.box(mWood, x0 - 0.008, 0.16, z - 0.31, x0, h - 0.07, z + 0.31, "#4aaa98"); B.sph(mGold, TRS(x0 - 0.02, h - 0.2, z + (z > (z0 + z1) / 2 ? -0.24 : 0.24), 0, 0, 0, 0.022), 10, "#f0c040"); }
      const vx = X1 - 0.22, vz = z0 + 0.35, vm = hm("smhVase", { vertexColors: true });
      B.lathe(vm, [[0, 0], [0.07, 0.01], [0.09, 0.08], [0.05, 0.2], [0.06, 0.25], [0, 0.25]], TRS(vx, h + 0.04, vz), 20, "#ffd23a");
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2, tip = V(vx + 0.09 * Math.cos(a), h + 0.5 + 0.05 * (i % 2), vz + 0.09 * Math.sin(a));
        B.rod(mLeaf, V(vx, h + 0.25, vz), tip, 0.008, 6, "#4a983e");
        B.sph(hm("smhTulip", { vertexColors: true }), TRS(tip.x, tip.y + 0.03, tip.z, 0, 0, 0, [0.035, 0.05, 0.035]), 12, ["#ff5a6a", "#ffb83a", "#ff7ab0"][i % 3]);
      }
      B.lathe(vm, [[0, 0], [0.04, 0], [0.12, 0.07], [0.125, 0.075], [0, 0.03]], TRS(X1 - 0.24, h + 0.04, z1 - 0.35), 24, "#5a7ad8");
    }
    // ================================================== THE MONSTERA (back-right corner) in a terracotta pot (leaves nod slowly)
    {
      const px = X1 - 0.42, pz = BZ + 0.42;
      B.lathe(mPot, [[0, 0], [0.18, 0], [0.22, 0.36], [0.245, 0.38], [0.245, 0.42], [0, 0.42]], TRS(px, 0, pz), 28, "#d8703a");
      B.cyl(hm("smhSoil", { vertexColors: true }), 0.215, 0.215, 0.01, 24, TRS(px, 0.4, pz), "#5a3a2a");
      const lm = hm("smhMonstera", { map: monsteraTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
      const g = this.monstera; g.position.set(px, 0.4, pz); R.add(g);
      const leaves: [number, number, number, number][] = [[0.3, 1.25, 0.52, 0.5], [-0.2, 1.05, 0.48, 0.65], [1.6, 0.95, 0.45, 0.42], [2.5, 1.32, 0.42, 0.5], [3.4, 0.8, 0.4, 0.4], [4.4, 1.15, 0.5, 0.55], [5.5, 0.72, 0.36, 0.35]];
      leaves.forEach(([yaw, hgt, sz, out], i) => {
        const tip = V(Math.sin(yaw) * out, hgt, Math.cos(yaw) * out);
        if (corner(px + tip.x, 0.4 + tip.y, pz + tip.z, sz)) return;
        const sg = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(0, 0, 0), V(tip.x * 0.2, hgt * 0.7, tip.z * 0.2), tip), 12, 0.012, 6), hm("smhStem", { color: C("#4a983e") }));
        sg.castShadow = true; sg.receiveShadow = true; g.add(sg);
        const lf = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz).translate(0, sz * 0.45, 0), lm);
        lf.position.copy(tip); lf.rotation.order = "YXZ"; lf.rotation.y = yaw; lf.rotation.x = -0.9 - 0.15 * (i % 3); lf.castShadow = true; lf.receiveShadow = true; g.add(lf);
      });
      g.traverse((o) => { o.frustumCulled = false; });
    }
    // ================================================== THE LEFT WALL: coat hooks + coats (hinge side, beyond the swing), mirror + shoe bench (latch side)
    {
      const rz0 = DZ1 + 0.42, rz1 = DZ1 + 1.32, ry = 1.72;
      if (!corner(X0, ry, (rz0 + rz1) / 2, 0.6)) {
        B.box(mWood, X0, ry - 0.05, rz0, X0 + 0.025, ry + 0.05, rz1, "#b07a44");
        const hooks = [rz0 + 0.14, rz0 + 0.45, rz0 + 0.76];
        for (const z of hooks) { B.rod(mGold, V(X0 + 0.02, ry, z), V(X0 + 0.09, ry + 0.04, z), 0.012, 8, "#3a2a30"); B.sph(mGold, TRS(X0 + 0.09, ry + 0.045, z, 0, 0, 0, 0.018), 8, "#3a2a30"); }
        // a mustard raincoat + a green duffle (draped lathe lumps with hoods), a long striped scarf + a bobble hat
        const coat = (z: number, col: string, len: number) => {
          B.lathe(mFab, [[0.0, 0], [0.1, -0.04], [0.15, -0.2], [0.17, -len * 0.6], [0.2, -len], [0.0, -len]], MMs(TRS(X0 + 0.14, ry + 0.02, z), TRS(0, 0, 0, 0, 0, 0, [0.6, 1, 1])), 18, col);
          B.sph(mFab, TRS(X0 + 0.1, ry - 0.06, z, 0, 0, 0, [0.07, 0.11, 0.12]), 12, col);
        };
        coat(hooks[0], "#e8b23a", 0.95); coat(hooks[1], "#3a8a5a", 0.86);
        const sc = hm("smhScarf", { vertexColors: true });
        for (let k = 0; k < 9; k++) B.box(sc, X0 + 0.05, ry - 0.08 - k * 0.07, hooks[2] - 0.06, X0 + 0.085, ry - 0.01 - k * 0.07, hooks[2] + 0.06, k % 2 ? "#fff0d8" : "#e0303a");
        B.sph(mFab, TRS(X0 + 0.12, ry + 0.1, hooks[2], 0, 0, 0, [0.1, 0.08, 0.1]), 14, "#5a7ad8"); B.sph(mFab, TRS(X0 + 0.12, ry + 0.2, hooks[2], 0, 0, 0, 0.04), 10, "#fff0d8");
      }
      // the oval mirror (a painted reflection: cool glass with soft sheen bands) in a gilt frame
      const mz = DZ0 - 0.78, my = 1.5;
      if (!corner(X0, my, mz, 0.4)) {
        B.torus(mGold, 1, 0.06, MMs(TRS(X0 + 0.02, my, mz, Math.PI / 2), TRS(0, 0, 0, 0, 0, 0, [0.22, 0.3, 0.4])), "#d8a83a");
        const gl = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ map: mirrorTex(), fog: false }));
        gl.scale.set(0.22, 0.3, 1); gl.position.set(X0 + 0.022, my, mz); gl.rotation.y = Math.PI / 2; gl.layers.set(NOINK); R.add(gl);
      }
      // the shoe bench (low, oak) with shoes on + under it, a pair of yellow wellies on top
      const bz0 = DZ0 - 1.55, bz1 = DZ0 - 0.75, bx1 = X0 + 0.36, bh = 0.44;
      B.box(mWood, X0, bh - 0.04, bz0, bx1, bh, bz1, "#c88a50");
      for (const z of [bz0 + 0.03, bz1 - 0.06]) B.box(mWood, X0, 0, z, bx1, bh - 0.04, z + 0.03, "#a86a3a");
      B.box(mWood, X0, 0.16, bz0, bx1, 0.185, bz1, "#a86a3a");
      const shoe = (z: number, y: number, col: string) => { B.rbox(mFab, 0.26, 0.08, 0.09, 0.035, TRS(X0 + 0.19, y + 0.04, z), col); B.rbox(mFab, 0.1, 0.06, 0.088, 0.03, TRS(X0 + 0.11, y + 0.1, z), col); };
      shoe(bz0 + 0.18, 0.185, "#e0303a"); shoe(bz0 + 0.3, 0.185, "#e0303a"); shoe(bz1 - 0.28, 0.185, "#3a6ad8"); shoe(bz1 - 0.16, 0.185, "#3a6ad8");
      shoe(bz0 + 0.24, 0.0, "#2e2a3a"); shoe(bz0 + 0.36, 0.0, "#2e2a3a");
      for (const z of [bz1 - 0.22, bz1 - 0.1]) { B.cyl(mFab, 0.055, 0.06, 0.34, 14, TRS(X0 + 0.17, bh + 0.17, z), "#ffcc1e"); B.rbox(mFab, 0.2, 0.06, 0.1, 0.03, TRS(X0 + 0.2, bh + 0.03, z), "#ffcc1e"); }
    }
    // ================================================== OUTSIDE THE DOOR: porch + canopy, path, beds, fence + gate, street
    {
      const PX = -6.0;                                    // the porch's outer edge
      const porch = hm("smhPorch", { map: rep2(T.porchTex(), 1 / 1.2, 1 / 1.2), vertexColors: true });
      O.box(porch, PX, -0.2, 0.25, X0 - WT, 0, 2.95, "#ffffff");
      O.box(hm("smhStep", { vertexColors: true }), PX - 0.04, -0.2, 0.21, PX + 0.05, 0.005, 2.99, "#e8d8c0");
      // the doormat (plain coir)
      const mat = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.52).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), hm("smhMat", { map: T.matTex(), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      mat.position.set(X0 - WT - 0.4, 0.006, H.doorZ); mat.receiveShadow = true; R.add(mat);
      O.box(hm("smhMatEdge", { vertexColors: true }), X0 - WT - 0.66, 0, H.doorZ - 0.41, X0 - WT - 0.14, 0.004, H.doorZ + 0.41, "#6a4228");
      // the canopy on two white posts (its shadow stays above the door head: the sun is 6 deg)
      const wpost = hm("smhPost", { vertexColors: true });
      for (const z of [0.62, 2.58]) { O.cyl(wpost, 0.05, 0.055, 2.42, 14, TRS(PX + 0.18, 1.21, z), "#fff6ea"); O.box(wpost, PX + 0.1, 0, z - 0.08, PX + 0.26, 0.14, z + 0.08, "#fff6ea"); }
      O.box(wpost, PX + 0.08, 2.4, 0.45, X0 - WT, 2.5, 2.75, "#fff6ea");
      O.box(hm("smhRoof", { vertexColors: true }), PX - 0.02, 2.5, 0.38, X0 - WT, 2.6, 2.82, "#c8504a");
      // the path + the flower beds
      const pav = hm("smhPaving", { map: rep2(T.pavingTex(), 1 / 1.2, 1 / 1.2), vertexColors: true });
      O.box(pav, -11.0, GY - 0.05, H.doorZ - 0.55, PX - 0.04, GY + 0.012, H.doorZ + 0.55, "#ffffff");
      const soil = hm("smhSoil", { vertexColors: true }), petal = hm("smhPetal", { vertexColors: true });
      const fl = ["#ff5a6a", "#ffd23a", "#fffaf0", "#c88aff", "#ff9a4a"];
      let fs = 3;
      const rr = () => { fs = (fs * 16807) % 2147483647; return (fs - 1) / 2147483646; };
      for (const [z0b, z1b] of [[H.doorZ - 1.45, H.doorZ - 0.62], [H.doorZ + 0.62, H.doorZ + 1.45]]) {
        O.box(soil, -10.4, GY - 0.05, z0b, PX - 0.15, GY + 0.03, z1b, "#6a4a32");
        for (let i = 0; i < 30; i++) {
          const x = -10.2 + rr() * (PX - 0.35 + 10.2), z = z0b + 0.12 + rr() * (z1b - z0b - 0.24), h = 0.12 + rr() * 0.25;
          O.sph(mLeaf, TRS(x, GY + 0.06, z, 0, 0, 0, [0.12, 0.08, 0.12]), 10, rr() < 0.5 ? "#4a983e" : "#5aa84a");
          O.rod(mLeaf, V(x, GY + 0.05, z), V(x, GY + h, z), 0.008, 5, "#4a983e");
          O.sph(petal, TRS(x, GY + h + 0.02, z, 0, 0, 0, [0.05, 0.035, 0.05]), 10, fl[Math.floor(rr() * fl.length)]);
        }
      }
      // the picket fence + the open gate (x -10.8), the pavement, the street, the far pavement
      const pk = hm("smhPicket", { vertexColors: true }), FX = -10.8;
      for (let z = -16; z <= 18; z += 0.16) {
        if (z > H.doorZ - 0.62 && z < H.doorZ + 0.62) continue;
        O.box(pk, FX - 0.02, GY, z - 0.045, FX + 0.02, GY + 0.82, z + 0.045, "#fff6ea");
        O.add(new THREE.ConeGeometry(0.064, 0.09, 4).rotateY(Math.PI / 4), pk, TRS(FX, GY + 0.865, z, 0, 0, 0, [0.5, 1, 1]), "#fff6ea");
      }
      for (const y of [0.22, 0.6]) { O.box(pk, FX + 0.02, GY + y, -16, FX + 0.05, GY + y + 0.06, H.doorZ - 0.62, "#f0e6d8"); O.box(pk, FX + 0.02, GY + y, H.doorZ + 0.62, FX + 0.05, GY + y + 0.06, 18, "#f0e6d8"); }
      { const gz = H.doorZ + 0.6, gl = 1.1, ga = 1.15, M = TRS(FX, 0, gz, -ga);
        for (let k = 0; k < 7; k++) { const u = 0.08 + k * 0.155; O.box(pk, -0.02, GY, -u - 0.045, 0.02, GY + 0.86, -u + 0.045, "#fff6ea", M); }
        for (const y of [0.22, 0.6]) O.box(pk, 0.02, GY + y, -gl, 0.05, GY + y + 0.06, -0.02, "#f0e6d8", M); }
      const pave = hm("smhPave", { vertexColors: true }), road = hm("smhRoad", { vertexColors: true });
      O.box(pave, -13.0, GY - 0.05, -30, FX - 0.05, GY + 0.01, 30, "#d8d0c8");
      O.box(pave, -13.15, GY - 0.05, -30, -12.95, GY + 0.06, 30, "#c0b8b0");
      O.box(road, -19.5, GY - 0.1, -30, -13.15, GY, 30, "#7a7a8a");
      const line = hm("smhLine", { vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      for (let z = -28; z < 30; z += 3.2) O.box(line, -16.4, GY, z, -16.25, GY + 0.004, z + 1.6, "#fff6dc");
      O.box(pave, -21.5, GY - 0.05, -30, -19.5, GY + 0.06, 30, "#d8d0c8");
    }
    // ================================================== OUTSIDE THE WINDOW: a picket fence, a shed, a washing line (bare)
    {
      const pk = hm("smhPicket", { vertexColors: true }), FZb = -8.2;
      for (let x = -12; x <= 14; x += 0.16) O.box(pk, x - 0.045, GY, FZb - 0.02, x + 0.045, GY + 0.95, FZb + 0.02, "#fff6ea");
      for (const y of [0.25, 0.68]) O.box(pk, -12, GY + y, FZb + 0.02, 14, GY + y + 0.06, FZb + 0.05, "#f0e6d8");
      const shx = -1.8, shz = -11.5, shed = hm("smhShed", { vertexColors: true });
      O.box(shed, shx - 1.1, GY, shz - 0.9, shx + 1.1, GY + 1.9, shz + 0.9, "#9cc4a6");
      O.add(new THREE.CylinderGeometry(1.0, 1.0, 2.4, 3, 1).rotateZ(Math.PI / 2).rotateX(Math.PI / 6), hm("smhRoof", { vertexColors: true }), TRS(shx, GY + 2.2, shz, 0, 0, 0, [1, 0.55, 1.1]), "#c8504a");
      O.box(shed, shx - 0.32, GY, shz + 0.9, shx + 0.32, GY + 1.5, shz + 0.93, "#e06a5a");
      O.box(shed, shx + 0.55, GY + 0.95, shz + 0.9, shx + 0.9, GY + 1.35, shz + 0.93, "#cfe6ff");
      const lp = hm("smhPost", { vertexColors: true });
      O.cyl(lp, 0.04, 0.04, 1.9, 8, TRS(-0.5, GY + 0.95, -6.2), "#fff6ea"); O.cyl(lp, 0.04, 0.04, 1.9, 8, TRS(4.6, GY + 0.95, -6.6), "#fff6ea");
      O.rod(hm("smhCord", { vertexColors: true }), V(-0.5, GY + 1.85, -6.2), V(4.6, GY + 1.85, -6.6), 0.008, 4, "#fff6ea");
      // (QA: the red sock here read as a letter "L" beside BEAN's head: the line is bare now)
    }
    // ---- the lawn (one big plane under everything outdoors, at the garden level) ----
    {
      const lawn = hm("smhLawn", { map: grassHD(), vertexColors: true });
      const g = new THREE.PlaneGeometry(200, 200, 1, 1); g.rotateX(-Math.PI / 2); g.translate(0, GY - 0.005, 0);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4);
      O.add(g, lawn, undefined, "#d8f0a8");
    }
    // ---- trees: round cartoon trees round both gardens, never on the low sun's line ----
    {
      const veg = new Batch();
      const tree = (x: number, z: number, h: number, seed: number, kind: "round" | "fat" | "tall" | "bush" = "round") => {
        const c = new THREE.Vector3(x, h * 0.62, z), rad = h * 0.45;
        if (onSun(c, rad, SUN_D, EYES_D) || onSun(c, rad, SUN_H, EYES_H)) return;
        addVeg(veg, kind, x, GY, z, h, seed, 1);
      };
      tree(-6.5, -10.5, 5.5, 11); tree(4.5, -12.5, 6.5, 12, "fat"); tree(8.5, -10.5, 5.0, 13); tree(-10, -14, 6.5, 14, "tall"); tree(1.0, -17, 7.5, 15);
      tree(6.8, -7.4, 1.4, 16, "bush"); tree(-4.6, -7.5, 1.2, 17, "bush");
      tree(-20.4, -6, 6.5, 21); tree(-20.4, 6.5, 6.8, 22, "fat"); tree(-20.4, 13, 6.2, 23); tree(-20.4, -12.5, 7, 24, "tall");
      tree(-10.2, -3.4, 1.6, 25, "bush"); tree(-10.2, 5.6, 1.5, 26, "bush"); tree(-7.8, -1.6, 2.6, 27, "tall"); tree(-8.4, 5.2, 3.6, 28);
      veg.build(R, true);
    }
    // ---- the painted backlit house rows (transparent sky; self-lit so their hazy golden-hour colour holds) ----
    {
      const row = (kind: "back" | "front", w: number, h: number, M: THREE.Matrix4) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ map: T.streetTex(kind), transparent: true, alphaTest: 0.5, fog: false }));
        m.applyMatrix4(M); m.layers.set(NOINK); m.frustumCulled = false; R.add(m);
      };
      row("back", 30, 11.25, TRS(1.5, GY - 7.0, -45));   // (cam pass: sunk so the low window sun clears the roofs)
      row("front", 26, 9.75, TRS(-25, GY - 3.6, H.doorZ, Math.PI / 2));   // (cam pass: sunk so the low door sun clears the roofs)
    }
    // ---- gold clouds (far billboards, off the sun line, never in the watermark corner) ----
    {
      const cl: [number, number, number][] = [[250, 7, 460], [266, 12, 380], [296, 5, 420], [312, 11, 360], [236, 15, 340], [128, 8, 420], [142, 13, 360], [176, 10, 400], [192, 5, 380], [110, 15, 330]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2000;
        const sb = bd < 220 ? SUN_BEARING.door : SUN_BEARING.home, se = bd < 220 ? SUN_EL.door : SUN_EL.home;
        if (Math.abs(bd - sb) < 9 && Math.abs(el - se) < 7) return;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([1, 3, 4, 5], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(331 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(cp); m.lookAt(0, cp.y, 0); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      });
    }
    B.build(R, true); O.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, f: number) {
    // loop-safe idles (cycSin: equal at 0 and 748): the curtains breathe in the warm air, the monstera leaves nod
    this.curtains.forEach((m, i) => { m.rotation.x = 0.014 * cycSin(f, 3 / 17, i * 0.3); m.rotation.z = 0.006 * cycSin(f, 2 / 17, 0.2 + i * 0.4); });
    this.monstera.rotation.y = 0.025 * cycSin(f, 2 / 17, 0.6); this.monstera.rotation.z = 0.01 * cycSin(f, 3 / 17, 0.1);
  }
}
