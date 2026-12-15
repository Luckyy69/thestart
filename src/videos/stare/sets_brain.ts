// OWNER: agent a (sets). GAZE HQ (local to BRAIN; shots 2 + 4: looks "hq" -> "alarm" 525-533) + THE VIEW out of his eye windows. A ROUND,
// COSY cartoon SECURITY OFFICE inside BEAN's skull, lit by the WORLD rig (two-tone + the shadow map: the low sun BRAIN_SUN 268 / 7 sits
// BEHIND the back wall and only shines in through the two EYE WINDOWS: a backlight, long shadows toward the lens) + lightfx (the eye-window
// beams, the dial's warm backlight, the desk-lamp pool; THE TURN: the beacon's red sweep). (started from itch sets_brain)
//   SHELL: soft QUILTED NAVY-TEAL wall panels (pillow puffs per 0.6 m panel, a brass button at every crossing: cute, never anatomical: no
//     brain folds, no veins) up to WALL_TOP, then a smooth ribbed DOME peaking at BR_CEIL; warm honey floor boards + a big round mustard rug;
//     baked blue-violet AO; a brass skirting; the front wall behind every camera (closed: never a floating box set).
//   THE TWO ROUND EYE WINDOWS (EYE_WIN_C / EYE_WIN_D): round holes in the quilt, a short tunnel through the thick wall, a THICK BRASS RIM
//     with rivets, a brass EYELID hood above + three little navy lashes.
//   THE VIEW (outside, z < back wall; 3D, lit by the same sun = a backlight): the far side of the plaza raised to VIEW_GROUND_Y: terracotta
//     paving, a row of town houses (left) with a striped awning, a round fountain, plane trees, a lamp post (a warm practical), THE FAR
//     STRANGER's slatted bench (FAR_BENCH_C), a low stone LEDGE wall in the LEFT window for the pigeon (its coping top = SHAPE_C.pigeon y), a
//     plain stucco NOTICE WALL in the RIGHT window for the poster (SHAPE_C.poster), the coat-rack spot kept clear (SHAPE_C.coat); on the RIGHT
//     the plaza opens over a low stone parapet (never balusters: they read as teeth in an eye) onto hazy ridges, warm sky + THE LOW SUN (a painted disc seen through the RIGHT eye window from every
//     HQ camera: BRAIN_SUN_P, a visible source). In "alarm" (525-533 ->) the sky, the sun + the ridges dim to a dusk blue (update).
//   FITTINGS: cable runs along the skirting from the guard's desk to the wall. (The coat hook, the filing cabinet, the clock + the cork board
//   are props' (b); the dial, the beacon, the desk + button are body's.)
//   Kept PLAIN: the wall round THE GAZE-O-METER (dial + 0.15) + THE BEACON, the guard's spot (+ 0.4 m), the watermark corner (inWatermarkOf
//   [2, 4]: every HQ camera, glides included: ribs / dressing there are dropped).
import * as THREE from "three";
import { BRAIN, SHOTS, camAt, smooth } from "./story";
import { BRAIND, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rugTex } from "./sets_ghkit";
import { cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import { surf, ellRing, cornerGuard } from "./sets_stkit";
import { navyQuiltTex, honeyBoardTex, pavingTex, sunTex, awningTex } from "./sets_sttex";
import { townMats, townBlock, lampPost, fountain, parkBench } from "./sets_sttown";

const H = BRAIND;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, WT = H.wallT;
/** the walls rise straight to WALL_TOP (above the eye windows' hoods), then the dome vaults up to BR_CEIL */
export const BR_WALL_TOP = 2.9, BR_DOME_TOP = H.ceil;
const WALL_TOP = BR_WALL_TOP, CEIL = BR_DOME_TOP;
const TH = 0.3;                               // the back wall's thickness (the eye-window tunnels)
const PQ = 0.6;                               // the quilt panel pitch (m)
const GY = H.viewGroundY;                     // THE VIEW's raised ground
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2, 4], W(x, y, z), rad);
const XC = (X0 + X1) / 2, ZC = (BZ + FZ) / 2, HX = (X1 - X0) / 2, HZ = (FZ - BZ) / 2;
/** the dome's height at (x, z): a superellipse vault, vertical where it meets the walls */
export const brainDomeY = (x: number, z: number) => {
  const ax = Math.abs(x - XC) / HX, az = Math.abs(z - ZC) / HZ, q = Math.pow(ax ** 4 + az ** 4, 0.25);
  return WALL_TOP + (CEIL - WALL_TOP) * Math.sqrt(Math.max(0, 1 - q * q));
};
/** the HQ cameras' mean eye (local): THE VISIBLE SUN is placed on the line from it through the RIGHT eye window's upper middle */
const EYE0 = (() => {
  const v = new THREE.Vector3(); let n = 0;
  for (const id of [2, 4]) { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 4) { const c = camAt(id, f); if (c.pos[2] - BRAIN[2] > 1.4) { v.add(new THREE.Vector3(c.pos[0] - BRAIN[0], c.pos[1] - BRAIN[1], c.pos[2] - BRAIN[2])); n++; } } }
  return n ? v.multiplyScalar(1 / n) : new THREE.Vector3(0.35, 1.55, 2.5);
})();
const SUN_WIN = new THREE.Vector3(H.eyeWin[1][0] + 0.04, H.eyeWin[1][1] + 0.1, BZ - TH);
/** THE PAINTED SUN (local): far out on the line from the HQ eye through the right eye window */
export const BRAIN_SUN_D = 34;
export const BRAIN_SUN_P = SUN_WIN.clone().sub(EYE0).normalize().multiplyScalar(BRAIN_SUN_D).add(EYE0);
/** THE VIEW's lamp-post lantern (local; lightfx glows it) */
export const VIEW_LANTERN: [number, number, number] = [-0.35, GY + 2.92, -8.7];
const AO = C("#1a2a5a"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0, 0.6, 0.42); add(X1 - p.x, 0.6, 0.42); add(p.z - BZ, 0.5, 0.3); add(FZ - p.z);
  if (p.y > WALL_TOP - 0.4) k = 1 - (1 - k) * (1 - 0.2 * Math.min(1, (p.y - WALL_TOP + 0.4) / 0.9));
  return WHITE.clone().lerp(AO, Math.min(0.62, k * 0.8));
};
/** a quilted pillow puff (0..1) for panel-local coords */
const puff = (a: number, b: number) => { const fa = a - Math.floor(a), fb = b - Math.floor(b); return Math.sin(Math.PI * fa) * Math.sin(Math.PI * fb); };
const flipIdx = (g: THREE.BufferGeometry) => { const ix = g.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, fl: number[] = []; for (let i = 0; i < a.length; i += 3) fl.push(a[i], a[i + 2], a[i + 1]); g.setIndex(fl); g.computeVertexNormals(); } return g; };
/** the view outside: hq (golden) -> alarm (dusk blue) multipliers for the self-lit layers (the lit view dims with the look) */
const OUT_HQ = { sky: new THREE.Color(1, 1, 1), sun: new THREE.Color(1.25, 1.12, 1.02), far: new THREE.Color(1, 1, 1), cloud: 0.8 };
const OUT_AL = { sky: new THREE.Color(0.34, 0.38, 0.72), sun: new THREE.Color(0.55, 0.4, 0.45), far: new THREE.Color(0.4, 0.42, 0.7), cloud: 0.3 };
const HQ_SKY = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };
const skyAt = (el: number) => {
  const { c, e } = HQ_SKY;
  if (el <= e[0]) return C(c[0]);
  for (let i = 0; i < e.length - 1; i++) if (el <= e[i + 1]) return C(c[i]).lerp(C(c[i + 1]), (el - e[i]) / (e[i + 1] - e[i]));
  return C(c[c.length - 1]);
};

export class BrainShell {
  root = new THREE.Group();
  private leftWin = new THREE.Group();
  private outMats: { sky: THREE.MeshBasicMaterial; sun: THREE.MeshBasicMaterial; far: THREE.MeshBasicMaterial[]; clouds: THREE.MeshBasicMaterial[] };
  constructor() {
    const R = this.root;
    R.position.set(...BRAIN);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const qtex = navyQuiltTex();
    const quilt = (key: string, p: number, u0: number) => {
      const map = rep2(qtex, 1 / p, 1 / PQ); map.offset.set(-u0 / p, 0);
      return hm("sthQuilt" + key, { map, vertexColors: true });
    };
    const mFloor = hm("sthFloor", { map: rep2(honeyBoardTex(), 1, 1), vertexColors: true });
    const mDome = hm("sthDome", { vertexColors: true }), mShell = hm("sthShell", { vertexColors: true });
    const mTun = cornerGuard(hm("sthTunnel", { vertexColors: true, side: THREE.DoubleSide }), 0.7), mBrass = hp("sthBrass", { vertexColors: true, shininess: 70 });
    const mLash = hm("sthLash", { vertexColors: true }), mCable = hp("sthCable", { vertexColors: true, shininess: 50 });
    // ================================================== SHELL: floor + quilted walls
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    const qwall = (key: string, o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const n = Math.max(1, Math.round((u1 - u0) / PQ)), p = (u1 - u0) / n, A = 0.022;
      const disp = (u: number, v: number) => A * puff((u - u0) / p, v / PQ) * (v < WALL_TOP ? 1 : 0);
      B.add(surf(o, U, Y, u0, u1, 0, WALL_TOP, holes, 0.075, ao, disp), quilt(key, p, u0));
    };
    const [PA, PB] = H.eyeWin, pr = H.eyeWinD / 2;
    // the back wall: quilted, with a smooth-quilt BAND (same texture mapping, cut on panel lines) carrying the two ROUND window holes
    const nB = Math.max(1, Math.round((X1 - X0) / PQ)), pB = (X1 - X0) / nB, band: [number, number, number, number] = [X0 + pB, X1 - pB, 2 * PQ, WALL_TOP];
    qwall("B", V(0, 0, BZ), X, X0, X1, [band]);
    qwall("L", V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    qwall("R", V(X1, 0, 0), Z, BZ, FZ);
    qwall("F", V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // a brass skirting round the room
    for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ], [X0, X1, FZ - 0.05, FZ]]) B.box(mBrass, a0, 0, b0, a1, 0.08, b1, "#c8962e");
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 72));
    B.add(shapeWall(rectPts(band[0], band[1], band[2], band[3]), holes, (u, v) => V(u, v, BZ)), quilt("B", pB, X0), undefined, "#" + ao(V(0, 2, BZ + 0.3)).getHexString());
    B.add(flipIdx(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), holes, (u, v) => V(u, v, BZ - TH))), mShell, undefined, "#1a2a48");
    // (QA fix A2) the LEFT window's brass rim, visor + lashes go in their own batch: hidden in shot 4 (C4alarm frames only the right window;
    // the left visor would poke in at the left frame edge as a cropped sliver of a window showing nothing)
    const BL = new Bat(), Bo = B;
    [PA, PB].forEach((c, wi) => {
      const a = ellPts(c[0], c[1], pr, pr, 72);
      Bo.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#e8dcc4");
      const B = wi === 0 ? BL : Bo;
      B.add(ellRing(pr + 0.05, pr + 0.05, 0.08, 96, 16), mBrass, TRS(c[0], c[1], BZ + 0.025), "#e8b440");
      B.add(ellRing(pr + 0.02, pr + 0.02, 0.03, 96, 10), mBrass, TRS(c[0], c[1], BZ - TH + 0.02), "#c8902a");
      for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(mBrass, TRS(c[0] + Math.cos(an) * (pr + 0.05), c[1] + Math.sin(an) * (pr + 0.05), BZ + 0.1, 0, 0, 0, [0.022, 0.022, 0.018]), 10, "#f0c860"); }
      // the brass EYELID hood: a thick arc over the top of the rim, pushed out from the wall like a visor
      const lr = pr + 0.17;
      B.add(new THREE.TorusGeometry(lr, 0.05, 12, 56, Math.PI * 0.82), mBrass, MMs(TRS(c[0], c[1], BZ + 0.06, 0, 0, Math.PI * 0.09), [1, 1, 2.4]), "#d8a83a");
      const out = wi === 0 ? -1 : 1;
      for (let k = 0; k < 3; k++) {
        const an = out > 0 ? 0.42 + k * 0.28 : Math.PI - 0.42 - k * 0.28;
        const p0 = V(c[0] + Math.cos(an) * (lr + 0.03), c[1] + Math.sin(an) * (lr + 0.03), BZ + 0.05), dirv = V(Math.cos(an), Math.sin(an), 0);
        const p2 = p0.clone().addScaledVector(dirv, 0.1).add(V(out * 0.035, -0.008, 0));
        if (p2.y > WALL_TOP - 0.04 || corner(p2.x, p2.y, p2.z, 0.1)) continue;
        B.tube(mLash, [p0, p0.clone().lerp(p2, 0.55).add(V(0, 0.012, 0)), p2], 0.016, 12, "#1a2440", 8);
        B.sph(mLash, TRS(p2.x, p2.y, p2.z, 0, 0, 0, 0.018), 8, "#1a2440");
      }
    });
    // the outer shell (left, right, front, floor slab, roof slab: closed for the sun's shadow map; the back one is the holed face above)
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, "#1a2a48");
    B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#1a2a48");
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, "#1a2a48"); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.003, FZ + WT, "#1a1a2a");
    B.box(mShell, X0 - WT, CEIL + 0.06, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#1a2a48");
    // ================================================== THE DOME (a fine grid following brainDomeY) + its brass ribs + the wall-top band
    {
      const st = 0.08, nx = Math.round((X1 - X0) / st), nz = Math.round((FZ - BZ) / st), pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const p = new THREE.Vector3();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz;
        p.set(x, brainDomeY(x, z), z); pos.push(p.x, p.y, p.z);
        const c = ao(p).multiply(C("#3a6a8a")); cl.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1; idx.push(a, c, e, a, b, c); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mDome);
      // ribs: split into runs that stay out of the watermark corner (itch QA C10)
      const rib = (pts: THREE.Vector3[]) => {
        let run: THREE.Vector3[] = [];
        const flush = () => { if (run.length > 3) B.tube(mBrass, run, 0.03, run.length * 2, "#c8962e", 8); run = []; };
        for (const q of pts) { if (corner(q.x, q.y, q.z, 0.12)) flush(); else run.push(q); }
        flush();
      };
      for (const z of [0.6, 2.4]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const x = X0 + 0.03 + ((X1 - X0 - 0.06) * i) / 40; pts.push(V(x, brainDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const x of [-1.5, 1.5]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 50; i++) { const z = BZ + 0.6 + ((FZ - BZ - 0.66) * i) / 50; pts.push(V(x, brainDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X1, FZ - 0.05, FZ], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ]]) B.box(mBrass, a0, WALL_TOP - 0.05, b0, a1, WALL_TOP, b1, "#c8962e");
    }
    // ================================================== THE ROUND RUG (centre front, clear of the desk + the guard)
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(1.2, 64), hm("sthRug", { map: rugTex("sthRug", [[512, "#1e3a5a"], [490, "#e8b03a"], [420, "#f4c858"], [330, "#e8b03a"], [250, "#fff0d8"], [130, "#e05a4a"]], [440, "#fff0d8", 30]), transparent: true, alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(-0.35, 0.006, 1.2); rug.scale.set(1.25, 1, 1); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    // ================================================== CABLES along the skirting from the desk to the wall (flat on the floor)
    {
      const cable = (pts: THREE.Vector3[], col: string) => B.tube(mCable, pts, 0.016, pts.length * 6, col, 8);
      const dx = H.desk[0], dz = H.desk[2];
      cable([V(dx + 0.3, 0.016, dz - H.deskD / 2 + 0.05), V(dx + 0.5, 0.016, BZ + 0.3), V(dx + 0.8, 0.016, BZ + 0.07), V(X1 - 0.1, 0.016, BZ + 0.06)], "#1a2240");
      cable([V(dx + 0.1, 0.016, dz - H.deskD / 2 + 0.05), V(dx + 0.25, 0.016, BZ + 0.35), V(dx + 0.6, 0.016, BZ + 0.1), V(X1 - 0.1, 0.016, BZ + 0.1)], "#c83a3a");
    }
    B.build(R, true);
    BL.build(this.leftWin, true); R.add(this.leftWin);
    // ================================================== THE VIEW (outside the eye windows; 3D, the same low sun backlights it)
    const clouds: THREE.MeshBasicMaterial[] = [], far: THREE.MeshBasicMaterial[] = [];
    let skyM: THREE.MeshBasicMaterial, sunM: THREE.MeshBasicMaterial;
    {
      const VB = new Bat(), M = townMats("sthView"), veg = new Batch();
      const z0 = BZ - TH, xa = -9, xb = 9;
      // the raised paving (baked AO at the house feet) from the back wall's outside face to the far row
      const col = (p: THREE.Vector3) => { const a = 0.3 * Math.exp(-Math.max(0, p.z + 10.4) / 0.6) * (p.x < 0.2 ? 1 : 0); return C("#ffffff").multiplyScalar(1 - a).lerp(C("#7a7ad0"), a * 0.5); };
      VB.add(surf(V(0, GY, 0), X, V(0, 0, -1), xa, xb, -z0, 13, [], 0.5, col), hm("sthViewPave", { map: rep2(pavingTex(), 0.5, 0.5), vertexColors: true }));
      // below the raised paving: a dark wall face under the eye windows' sills (never a gap under the view)
      VB.box(M.paint, xa, -0.3, z0 - 0.05, xb, GY, z0 - 0.02, "#3a2a3a");
      // the FAR ROW of town houses on the LEFT (behind the stranger: a plain wall behind his head)
      const tm = TRS(0, GY, 0);
      townBlock(VB, M, "vA", -9.2, -5.7, -10.4, 5, 6.6, { wall: "#f4c8b0", shutter: "#5a86a8", trim: "#fbe8d4", ground: 2, doorX: 1.6, wins: [[0.8, 3.7], [2.6, 3.7], [0.8, 5.9], [2.6, 5.9]], boxes: [0, 1] }, tm);
      townBlock(VB, M, "vB", -5.7, -2.7, -10.4, 5, 7.2, { wall: "#f6e2c0", shutter: "#6a9a7a", trim: "#fff2dc", ground: 1, doorX: 1.5, arches: [], wins: [[0.75, 3.9], [2.25, 3.9]], boxes: [0, 1] }, tm);
      townBlock(VB, M, "vC", -2.7, -0.1, -10.4, 5, 6.4, { wall: "#f2b888", shutter: "#3a8a7a", trim: "#fde6c8", ground: 0, wins: [[0.75, 3.8], [1.95, 3.8]], boxes: [1] }, tm);
      // a striped awning over vB's door
      {
        const ax0 = -5.0, ax1 = -3.4, yT = GY + 3.0, yF = GY + 2.55, zF = -10.4 + 0.9;
        const g = new THREE.PlaneGeometry(ax1 - ax0, 1, 12, 2), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i) + (ax0 + ax1) / 2, v = p.getY(i) + 0.5; p.setXYZ(i, x, yF + (yT - yF) * v, zF + (-10.38 - zF) * v); uv.setXY(i, x * 0.5, v); }
        g.computeVertexNormals();
        VB.add(g, hm("sthViewAwn", { map: rep2(awningTex(), 1, 1), side: THREE.DoubleSide, vertexColors: true }), undefined, "#ffffff");
      }
      // the RIGHT: the plaza edge = a balustrade over the drop (the sun + hazy ridges beyond), a retaining wall under it
      VB.box(M.stone, -0.1, -20, -9.95, 8.5, GY + 0.62, -9.6, "#ecd4ac");
      VB.box(M.stone, -0.15, GY + 0.62, -10.0, 8.55, GY + 0.72, -9.55, "#fbe8c4");
      addVeg(veg, "bush", 3.2, GY, -9.2, 0.9, 4403, 0); addVeg(veg, "bush", 5.6, GY, -9.25, 0.8, 4404, 0);
      // the plain stucco NOTICE WALL in the right window (the poster springs up on it in shot 4) + its coping
      {
        const [px, py, pz] = H.shapes.poster, wz = pz - 0.14;
        VB.box(M.paint, px - 0.62, GY, wz - 0.18, px + 0.62, py + 0.82, wz, "#f2e0c4");
        VB.box(M.stone, px - 0.68, py + 0.82, wz - 0.22, px + 0.68, py + 0.9, wz + 0.04, "#fbe8c4");
        VB.box(M.stone, px - 0.66, GY, wz - 0.2, px + 0.66, GY + 0.18, wz + 0.02, "#e0c8a0");
      }
      // the low LEDGE wall in the left window (the pigeon lands ON its coping: top = SHAPE_C.pigeon y)
      {
        const [, py, pz] = H.shapes.pigeon, x0 = -2.4, x1 = 0.05;
        VB.box(M.stone, x0, GY, pz - 0.14, x1, py - 0.05, pz + 0.1, "#e8d0a8");
        VB.box(M.stone, x0 - 0.04, py - 0.05, pz - 0.17, x1 + 0.04, py, pz + 0.13, "#fbe8c4");
      }
      // THE FAR STRANGER's bench (cast sits him at FAR_SEAT), the fountain, a lamp post (a warm practical)
      parkBench(VB, M, H.farBench[0], GY, H.farBench[2] + 0.02, 1.5);
      fountain(VB, M, -3.9, -8.2, GY, 0.85);
      lampPost(VB, M, R, VIEW_LANTERN[0], VIEW_LANTERN[2], GY, 2.92);
      // plane trees: one behind the houses' corner (left), one by the balustrade (right, off the sun line)
      addVeg(veg, "round", -6.6, GY, -9.0, 5.6, 4401, 0);
      addVeg(veg, "fat", 6.6, GY, -9.0, 4.8, 4402, 0);
      VB.build(R, true);
      veg.build(R, true);
      // the far RIDGES beyond the balustrade (self-lit, fogged) + the SKY card + gold clouds + THE PAINTED SUN
      const ridge = (dist: number, colr: string, base: number, amp: number, seed: number) => {
        const pos: number[] = [], idx: number[] = [];
        let n = 0;
        for (let x = -60; x <= 80; x += 2) {
          const top = GY + base + amp * (0.5 + 0.5 * Math.sin(x * 0.09 + seed)) * (0.7 + 0.3 * Math.sin(x * 0.23 + seed * 2));
          pos.push(x, -10, -dist, x, top, -dist);
          if (n > 0) { const a = (n - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
          n++;
        }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
        const m = new THREE.MeshBasicMaterial({ color: C(colr), fog: false, side: THREE.DoubleSide }); far.push(m);
        const mesh = new THREE.Mesh(g, cornerGuard(m, 0.6)); mesh.layers.set(NOINK); mesh.frustumCulled = false; mesh.renderOrder = -0.6; R.add(mesh);
      };
      ridge(22, "#c8a0b8", 0.0, 1.1, 3);
      ridge(16, "#b8949e", -0.35, 0.8, 7);
      {
        const sz = -32, g = new THREE.PlaneGeometry(120, 60, 1, 60); g.translate(0, 25, sz);
        const p = g.getAttribute("position") as THREE.BufferAttribute, cl: number[] = [];
        for (let i = 0; i < p.count; i++) { const el = Math.atan2(p.getY(i) - EYE0.y, EYE0.z - sz) * 57.3, c = skyAt(el); cl.push(c.r, c.g, c.b); }
        g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
        skyM = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
        const sky = new THREE.Mesh(g, cornerGuard(skyM, 0.6)); sky.layers.set(NOINK); sky.renderOrder = -1; sky.frustumCulled = false; R.add(sky);
      }
      ([[-18, 9, 14], [12, 13, 16]] as [number, number, number][]).forEach(([cx, cy, w], i) => {
        const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(961 + i, CLOUD_GOLD), transparent: true, opacity: OUT_HQ.cloud, depthWrite: false, fog: false }), 0, true);
        clouds.push(mat);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.45), mat); m.position.set(cx, cy, -31); m.layers.set(NOINK); m.renderOrder = -0.8; m.frustumCulled = false; R.add(m);
      });
      sunM = new THREE.MeshBasicMaterial({ map: sunTex(), color: OUT_HQ.sun.clone(), transparent: true, depthWrite: false, fog: false });
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(sunM, 0, true));
      disc.position.copy(BRAIN_SUN_P); disc.lookAt(EYE0); disc.scale.setScalar(2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(3.2)));
      disc.layers.set(NOINK); disc.renderOrder = -0.7; disc.frustumCulled = false; R.add(disc);
    }
    this.outMats = { sky: skyM!, sun: sunM!, far, clouds };
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** THE TURN: the self-lit view outside dims from golden to a dusk blue with the room (525-533) */
  update(id: number, _t: number, f: number) {
    const k = id === 4 ? smooth((f - 525) / 8) : 0, O = this.outMats;
    this.leftWin.visible = id !== 4;
    O.sky.color.copy(OUT_HQ.sky).lerp(OUT_AL.sky, k);
    O.sun.color.copy(OUT_HQ.sun).lerp(OUT_AL.sun, k);
    for (const m of O.far) m.color.copy(m.userData.base ?? (m.userData.base = m.color.clone())).multiply(OUT_HQ.far.clone().lerp(OUT_AL.far, k));
    for (const m of O.clouds) m.opacity = OUT_HQ.cloud + (OUT_AL.cloud - OUT_HQ.cloud) * k;
  }
}
/** parent * child with a scale (helper for the eyelid visor) */
function MMs(m: THREE.Matrix4, s: [number, number, number]) { return m.clone().multiply(new THREE.Matrix4().makeScale(...s)); }
