// OWNER: agent a (sets). ITCH HQ (local to BRAIN; shot 3: looks "hq" -> "probe" 445-453). A ROUND, COSY cartoon CONTROL ROOM inside BEAN's
// skull, lit by the WORLD rig (two-tone + the shadow map: the low sun BRAIN_SUN 272 / 6 sits BEHIND the back wall and only shines in through
// the two EYE WINDOWS: a backlight, long shadows toward the lens) + lightfx (the monitor's glow, the switchboard's warm panels, the sconces,
// the eye-window beams; THE TURN: the investigation lamp's feathered cone + pool).
//   SHELL: soft QUILTED PLUM wall panels (pillow puffs per 0.6 m panel, a gold button at every crossing: cute, never anatomical, no brain
//     folds, no veins) up to WALL_TOP, then a smooth ribbed DOME (peak DOME_TOP); warm honey floor boards + a big round teal rug; baked
//     blue-violet AO; the front wall behind every camera (closed: never a floating box set). (started from name sets_nmroom)
//   THE TWO ROUND EYE WINDOWS (back wall, EYE_WIN_C / EYE_WIN_D): smooth plates round them, a short tunnel through the thick wall, a THICK
//     BRASS RIM with rivets, a plum EYELID arc + three painted lashes; OUTSIDE: the golden park seen from inside his head (parkViewTex: soft
//     focus) + gold clouds + THE LOW SUN as a painted disc through the RIGHT eye window (BRAIN_SUN_P: C3hq's visible source). In "probe"
//     (445-453 ->) the view outside dims to a dusk blue (update).
//   FITTINGS (body draws the machines): THE LAMP's ceiling bracket (a brass plate on the dome, a drop rod + a short track at LAMP_PIVOT), cable
//     runs along the skirting from the console to the monitor + the switchboard, two cosy brass SCONCES (warm practicals: BRAIN_SCONCES) at
//     the back corners, a small framed blank picture (no words) right of the switchboard.
//   Kept PLAIN: the wall behind the monitor, the switchboard + the BODY SCAN easel; the operator's + the detective's spots; the lamp's swing.
// (The coat stand with the detective's spare hat + the filing cabinet are props' (b): not built here.)
// The watermark corner (inWatermarkBrain: every HQ camera, glides included) = plain wall / dome only: dressing there is dropped.
import * as THREE from "three";
import { BRAIN, smooth } from "./story";
import { BRAIND, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rugTex } from "./sets_ghkit";
import { cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, ellRing, cornerGuard } from "./sets_itkit";
import * as T from "./sets_ittex";

const H = BRAIND;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, WT = H.wallT;
/** the walls rise straight to WALL_TOP (above the eye windows' rims), then the dome vaults up to DOME_TOP */
export const BR_WALL_TOP = 3.45, BR_DOME_TOP = 4.3;
const WALL_TOP = BR_WALL_TOP, CEIL = BR_DOME_TOP;
const TH = 0.3;                               // the back wall's thickness (the eye-window tunnels)
const PQ = 0.6;                               // the quilt panel pitch (m)
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([3], W(x, y, z), rad);
const XC = (X0 + X1) / 2, ZC = (BZ + FZ) / 2, HX = (X1 - X0) / 2, HZ = (FZ - BZ) / 2;
/** the dome's height at (x, z): a superellipse vault, vertical where it meets the walls */
export const brainDomeY = (x: number, z: number) => {
  const ax = Math.abs(x - XC) / HX, az = Math.abs(z - ZC) / HZ, q = Math.pow(ax ** 4 + az ** 4, 0.25);
  return WALL_TOP + (CEIL - WALL_TOP) * Math.sqrt(Math.max(0, 1 - q * q));
};
/** THE VISIBLE SUN (local): a far point on the line from C3hq's eye through the RIGHT eye window's upper part */
const SUN_EYE = new THREE.Vector3(H.eyeWin[1][0] - 0.06, H.eyeWin[1][1] + 0.07, BZ), SUN_CAM = new THREE.Vector3(1.0, 1.85, 2.9);
/** (the disc sits just in front of the SKY CARD at BZ - 6.5) its distance from SUN_CAM */
export const BRAIN_SUN_D = (SUN_CAM.z - (BZ - 6.5)) / Math.max(0.2, (SUN_CAM.z - SUN_EYE.z) / SUN_EYE.distanceTo(SUN_CAM));
export const BRAIN_SUN_P = SUN_EYE.clone().sub(SUN_CAM).normalize().multiplyScalar(BRAIN_SUN_D).add(SUN_CAM);
/** the two brass SCONCES' bulb centres (local; lightfx glows them) */
export const BRAIN_SCONCES: [number, number, number][] = [[-2.45, 2.2, BZ + 0.17], [2.3, 2.2, BZ + 0.17]];
/** the lamp's ceiling bracket: the track centre above LAMP_PIVOT (local) */
const PIV = H.lampPivot;
const AO = C("#2a2466"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0, 0.6, 0.42); add(X1 - p.x, 0.6, 0.42); add(p.z - BZ, 0.5, 0.3); add(FZ - p.z);
  if (p.y > WALL_TOP - 0.4) k = 1 - (1 - k) * (1 - 0.2 * Math.min(1, (p.y - WALL_TOP + 0.4) / 0.9));
  return WHITE.clone().lerp(AO, Math.min(0.66, k * 0.85));
};
/** a quilted pillow puff (0..1) for panel-local coords */
const puff = (a: number, b: number) => { const fa = a - Math.floor(a), fb = b - Math.floor(b); return Math.sin(Math.PI * fa) * Math.sin(Math.PI * fb); };
const flipIdx = (g: THREE.BufferGeometry) => { const ix = g.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, fl: number[] = []; for (let i = 0; i < a.length; i += 3) fl.push(a[i], a[i + 2], a[i + 1]); g.setIndex(fl); g.computeVertexNormals(); } return g; };
/** the view outside: hq (golden) -> probe (dusk blue) multipliers */
const OUT_HQ = { sky: new THREE.Color(1, 1, 1), view: new THREE.Color(1, 1, 1), sun: new THREE.Color(1.25, 1.12, 1.02), cloud: 1 };
const OUT_PR = { sky: new THREE.Color(0.36, 0.4, 0.72), view: new THREE.Color(0.32, 0.36, 0.62), sun: new THREE.Color(0.55, 0.42, 0.45), cloud: 0.35 };

export class BrainShell {
  root = new THREE.Group();
  private outMats: { sky: THREE.MeshBasicMaterial; view: THREE.MeshBasicMaterial; sun: THREE.MeshBasicMaterial; clouds: THREE.MeshBasicMaterial[] };
  constructor() {
    const R = this.root;
    R.position.set(...BRAIN);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const qtex = T.plumQuiltTex();
    const quilt = (key: string, p: number, u0: number) => {
      const map = rep2(qtex, 1 / p, 1 / PQ); map.offset.set(-u0 / p, 0);
      return hm("ithQuilt" + key, { map, vertexColors: true });
    };
    const mFloor = hm("ithFloor", { map: rep2(T.honeyBoardTex(), 1, 1), vertexColors: true });
    const mDome = hm("ithDome", { vertexColors: true }), mPlateE = cornerGuard(hm("ithPlateE", { vertexColors: true, side: THREE.DoubleSide }), 0.45), mShell = hm("ithShell", { vertexColors: true });
    const mTun = cornerGuard(hm("ithTunnel", { vertexColors: true, side: THREE.DoubleSide }), 0.7), mBrass = hp("ithBrass", { vertexColors: true, shininess: 70 });
    const mWood = hm("ithWood", { vertexColors: true }), mLash = hm("ithLash", { vertexColors: true }), mPaint = hm("ithPaint", { vertexColors: true });
    const mCable = hp("ithCable", { vertexColors: true, shininess: 50 });
    // ================================================== SHELL: floor + quilted walls
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    const qwall = (key: string, o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const n = Math.max(1, Math.round((u1 - u0) / PQ)), p = (u1 - u0) / n, A = 0.022;
      const disp = (u: number, v: number) => A * puff((u - u0) / p, v / PQ) * (v < WALL_TOP ? 1 : 0);
      B.add(surf(o, U, Y, u0, u1, 0, WALL_TOP, holes, 0.075, ao, disp), quilt(key, p, u0));
    };
    const [PA, PB] = H.eyeWin, pr = H.eyeWinD / 2;
    const plate = (c: readonly number[]): [number, number, number, number] => {
      const u0 = X0 + PQ * Math.floor((c[0] - pr - 0.3 - X0) / PQ), u1 = X0 + PQ * Math.ceil((c[0] + pr + 0.3 - X0) / PQ);
      return [u0, u1, PQ * Math.floor((c[1] - pr - 0.25) / PQ), WALL_TOP];
    };
    const plates = [plate(PA), plate(PB)];
    qwall("B", V(0, 0, BZ), X, X0, X1, plates);
    qwall("L", V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    qwall("R", V(X1, 0, 0), Z, BZ, FZ);
    qwall("F", V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // a gold skirting round the room
    for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ], [X0, X1, FZ - 0.05, FZ]]) B.box(mBrass, a0, 0, b0, a1, 0.08, b1, "#c8962e");
    // the eye plates (round holes) + their gold-edged frames + the tunnels + the thick brass rims with rivets + THE EYELIDS + lashes
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 64));
    plates.forEach((Pp, i) => {
      const cHex = "#" + ao(V((Pp[0] + Pp[1]) / 2, (Pp[2] + Pp[3]) / 2, BZ)).multiply(C("#f0c0dc")).getHexString();
      B.add(shapeWall(rectPts(Pp[0], Pp[1], Pp[2], Pp[3]), [holes[i]], (u, v) => V(u, v, BZ)), mPlateE, undefined, cHex);
      const f = 0.05, d = 0.035, fc = "#c8962e";
      B.box(mBrass, Pp[0], Pp[2] - f / 2, BZ, Pp[1], Pp[2] + f / 2, BZ + d, fc);
      for (const u of [Pp[0], Pp[1]]) B.box(mBrass, u - f / 2, Pp[2], BZ, u + f / 2, Pp[3], BZ + d, fc);
    });
    B.add(flipIdx(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), holes, (u, v) => V(u, v, BZ - TH))), mShell, undefined, "#5a2a5a");
    [PA, PB].forEach((c, wi) => {
      const a = ellPts(c[0], c[1], pr, pr, 64);
      B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#e8b0d0");
      B.add(ellRing(pr + 0.05, pr + 0.05, 0.08, 96, 16), mBrass, TRS(c[0], c[1], BZ + 0.025), "#e8b440");
      B.add(ellRing(pr + 0.02, pr + 0.02, 0.03, 96, 10), mBrass, TRS(c[0], c[1], BZ - TH + 0.02), "#c8902a");
      for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(mBrass, TRS(c[0] + Math.cos(an) * (pr + 0.05), c[1] + Math.sin(an) * (pr + 0.05), BZ + 0.1, 0, 0, 0, [0.022, 0.022, 0.018]), 10, "#f0c860"); }
      const out = wi === 0 ? -1 : 1, lr = pr + 0.15;
      B.add(new THREE.TorusGeometry(lr, 0.035, 10, 48, Math.PI * 0.78), mLash, TRS(c[0], c[1], BZ + 0.03, 0, 0, Math.PI * 0.11), "#4a1e4e");
      for (let k = 0; k < 3; k++) {
        const an = out > 0 ? 0.36 + k * 0.3 : Math.PI - 0.36 - k * 0.3;
        const p0 = V(c[0] + Math.cos(an) * lr, c[1] + Math.sin(an) * lr, BZ + 0.03), dirv = V(Math.cos(an), Math.sin(an), 0);
        const p2 = p0.clone().addScaledVector(dirv, 0.12).add(V(out * 0.04, -0.01, 0));
        if (p2.y > WALL_TOP - 0.04 || corner(p2.x, p2.y, p2.z, 0.1)) continue;
        const p1 = p0.clone().lerp(p2, 0.55).add(V(0, 0.015, 0));
        B.tube(mLash, [p0, p1, p2], 0.017, 12, "#4a1e4e", 8);
        B.sph(mLash, TRS(p2.x, p2.y, p2.z, 0, 0, 0, 0.019), 8, "#4a1e4e");
      }
    });
    // the outer shell (left, right, front, floor slab, roof slab: closed for the sun's shadow map; the back one is the holed face above)
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, "#5a2a5a");
    B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#5a2a5a");
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, "#5a2a5a"); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.003, FZ + WT, "#3a2a3a");
    B.box(mShell, X0 - WT, CEIL + 0.06, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#5a2a5a");
    // ================================================== THE DOME (a fine grid following brainDomeY) + its gold ribs + the wall-top band
    {
      const st = 0.08, nx = Math.round((X1 - X0) / st), nz = Math.round((FZ - BZ) / st), pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const p = new THREE.Vector3();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz;
        p.set(x, brainDomeY(x, z), z); pos.push(p.x, p.y, p.z);
        const c = ao(p).multiply(C("#d8a0cc")); cl.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1; idx.push(a, c, e, a, b, c); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mDome);
      const rib = (pts: THREE.Vector3[]) => { if (pts.length > 2) B.tube(mBrass, pts, 0.03, pts.length * 2, "#c8962e", 8); };
      for (const z of [0.4, 2.0, 3.6]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const x = X0 + 0.03 + ((X1 - X0 - 0.06) * i) / 40; pts.push(V(x, brainDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const x of [-1.6, 1.4]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 50; i++) { const z = BZ + 0.6 + ((FZ - BZ - 0.66) * i) / 50; pts.push(V(x, brainDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X1, FZ - 0.05, FZ], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ]]) B.box(mBrass, a0, WALL_TOP - 0.05, b0, a1, WALL_TOP, b1, "#c8962e");
    }
    // ================================================== THE ROUND RUG (centre front, clear of the console + the cast spots)
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(1.2, 64), hm("ithRug", { map: rugTex("ithRug", [[512, "#ffd23a"], [470, "#1e8a8a"], [400, "#3ab0a0"], [300, "#1e8a8a"], [240, "#fff0d8"], [120, "#e05a7a"]], [430, "#fff0d8", 28]), transparent: true, alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(-0.2, 0.006, 1.15); rug.scale.set(1.3, 1, 1); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    // ================================================== FITTINGS (body draws the machines)
    {
      // THE LAMP's ceiling bracket: a brass plate on the dome above the pivot, a drop rod, a short track along x with end stops
      const top = brainDomeY(PIV[0], PIV[2]);
      B.cyl(mBrass, 0.1, 0.12, 0.04, 24, TRS(PIV[0], top - 0.02, PIV[2]), "#d8a83a");
      B.rod(mBrass, V(PIV[0], top - 0.03, PIV[2]), V(PIV[0], PIV[1] + 0.06, PIV[2]), 0.022, 10, "#c8902a");
      B.rbox(mBrass, 0.62, 0.05, 0.08, 0.02, TRS(PIV[0], PIV[1] + 0.06, PIV[2]), "#d8a83a");
      for (const s of [-1, 1]) B.sph(mBrass, TRS(PIV[0] + s * 0.31, PIV[1] + 0.06, PIV[2], 0, 0, 0, 0.035), 10, "#f0c860");
      // the two brass SCONCES (a back plate, a curved arm, a frosted bulb under a little fluted shade)
      for (const [sx, sy, sz] of BRAIN_SCONCES) {
        if (corner(sx, sy, sz, 0.25)) continue;
        B.rbox(mBrass, 0.12, 0.2, 0.025, 0.01, TRS(sx, sy - 0.12, BZ + 0.013), "#d8a83a");
        B.tube(mBrass, [V(sx, sy - 0.14, BZ + 0.02), V(sx, sy - 0.16, BZ + 0.1), V(sx, sy - 0.08, sz - 0.01)], 0.012, 10, "#c8902a", 6);
        B.lathe(mBrass, [[0.03, 0], [0.1, -0.09], [0.11, -0.1], [0.03, 0.01]], TRS(sx, sy + 0.1, sz), 18, "#e8b440");
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.75, 1.15), fog: false }));
        b.position.set(sx, sy + 0.02, sz); b.layers.set(NOINK); R.add(b);
      }
      // a small framed blank picture right of the switchboard (no words)
      if (!corner(2.3, 1.45, BZ, 0.3)) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.27), hm("ithPic", { map: T.pictureTex(0) }));
        m.position.set(2.3, 1.45, BZ + 0.035); m.receiveShadow = true; R.add(m);
        B.rbox(mWood, 0.42, 0.35, 0.03, 0.012, TRS(2.3, 1.45, BZ + 0.015), "#c8962e");
      }
      // CABLE RUNS: from behind the console along the floor to the back wall, then up the wall to the monitor + the switchboard (dark,
      // soft sag, flat on the floor: never across a cast spot above the ankle)
      const cable = (pts: THREE.Vector3[], col: string) => B.tube(mCable, pts, 0.016, pts.length * 6, col, 8);
      const mx = H.monitor[0], my = H.monitor[1] - H.monitorH / 2, bx = H.board[0], by = H.board[1] - H.boardH / 2;
      cable([V(0.15, 0.016, H.console[2] - 0.2), V(0.0, 0.016, -1.6), V(-0.15, 0.016, BZ + 0.06), V(-0.18, 0.5, BZ + 0.035), V(mx + 0.1, my - 0.05, BZ + 0.035)], "#2a2240");
      cable([V(0.3, 0.016, H.console[2] - 0.22), V(0.2, 0.016, -1.7), V(0.05, 0.016, BZ + 0.06), V(0.02, 0.6, BZ + 0.035), V(mx + 0.25, my - 0.05, BZ + 0.035)], "#c83a3a");
      cable([V(0.8, 0.016, H.console[2] - 0.2), V(1.1, 0.016, -1.75), V(bx - 0.3, 0.016, BZ + 0.06), V(bx - 0.3, by - 0.05, BZ + 0.035)], "#2a2240");
      cable([V(0.9, 0.016, H.console[2] - 0.22), V(1.35, 0.016, -1.8), V(bx + 0.2, 0.016, BZ + 0.06), V(bx + 0.2, by - 0.05, BZ + 0.035)], "#e8b440");
      // cable clips on the wall runs
      for (const [x, y] of [[-0.18, 0.9], [-0.1, 1.5], [bx - 0.3, 0.5], [bx + 0.2, 0.5]] as [number, number][]) B.rbox(mBrass, 0.06, 0.03, 0.03, 0.008, TRS(x, y, BZ + 0.04), "#d8a83a");
    }
    // ================================================== OUTSIDE: the golden park (a soft painted view) + clouds + THE LOW SUN
    const skyM = cornerGuard(new THREE.MeshBasicMaterial({ map: T.headSkyTex(), fog: false }), 0.8);
    const viewM = cornerGuard(new THREE.MeshBasicMaterial({ map: T.parkViewTex(), transparent: true, depthWrite: false, fog: false }));
    const sunM = cornerGuard(new THREE.MeshBasicMaterial({ map: T.sunTex(), color: OUT_HQ.sun.clone(), transparent: true, depthWrite: false, fog: false }), 0, true);
    const clouds: THREE.MeshBasicMaterial[] = [];
    {
      const sky = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), skyM);
      sky.position.set(0, 7, BZ - 7); sky.layers.set(NOINK); sky.renderOrder = -1; sky.frustumCulled = false; R.add(sky);
      const vw = 9, vh = 2.6, vz = BZ - 3;
      const view = new THREE.Mesh(new THREE.PlaneGeometry(vw, vh), viewM);
      view.position.set(0, 2.62 - vh / 2, vz); view.layers.set(NOINK); view.renderOrder = 1; view.frustumCulled = false; R.add(view);
      const cl: [number, number, number][] = [[262, 13, 220], [282, 16, 260]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 10.4 / Math.max(0.2, -Math.sin(b) * Math.cos(e));
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.75 + Math.sin(e) * d, 3.6 + Math.sin(b) * Math.cos(e) * d);
        if (corner(cp.x, cp.y, cp.z, w * 0.5 * d / 1500)) return;
        const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(961 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }), 0, true);
        clouds.push(mat);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), mat);
        m.position.copy(cp); m.lookAt(0, cp.y, 3.6); m.scale.set((w * d) / 1500, (w * d) / 1500, 1); m.layers.set(NOINK); m.renderOrder = 0; R.add(m);
      });
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sunM);
      disc.position.copy(BRAIN_SUN_P); disc.lookAt(SUN_CAM); disc.scale.setScalar(2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(2.4)));
      disc.layers.set(NOINK); disc.renderOrder = 0; disc.frustumCulled = false; R.add(disc);
    }
    this.outMats = { sky: skyM, view: viewM, sun: sunM, clouds };
    B.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** THE TURN: the view outside dims from golden to a dusk blue with the room (445-453) */
  update(id: number, _t: number, f: number) {
    const k = id === 3 ? smooth((f - 445) / 8) : 0, O = this.outMats;
    O.sky.color.copy(OUT_HQ.sky).lerp(OUT_PR.sky, k);
    O.view.color.copy(OUT_HQ.view).lerp(OUT_PR.view, k);
    O.sun.color.copy(OUT_HQ.sun).lerp(OUT_PR.sun, k);
    for (const m of O.clouds) m.opacity = OUT_HQ.cloud + (OUT_PR.cloud - OUT_HQ.cloud) * k;
  }
}
