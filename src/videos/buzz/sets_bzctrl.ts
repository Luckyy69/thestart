// OWNER: agent a (sets). THE MESSAGE CONTROL ROOM (local to HEAD; shot 2: look "ctrl"). A ROUND, COSY teal-navy cartoon control room inside
// BEAN's skull, lit by the WORLD rig (two-tone + the shadow map: the low sun HEAD_SUN 270 / 8 sits BEHIND the back wall and only shines in
// through the two EYE WINDOWS: a backlight, long shadows toward the lens) + lightfx (the monitors' glow, the hanging bulb, the eye-window
// beams, the "NEW MESSAGE?" lamp's flash).
//   SHELL: soft QUILTED teal wall panels (real pillow puffs per 0.6 m panel, a brass button at every crossing; cute, never anatomical, no
//     brain folds, no veins) up to WALL_TOP, then a smooth ribbed DOME peaking at HD_CEIL; plum floor boards + a big round rug; baked navy AO;
//     the front wall behind every camera (closed: never a floating box set).
//   THE TWO ROUND EYE WINDOWS (back wall, EYE_WIN_C, EYE_WIN_D across): smooth plates round them, a short tunnel through the thick wall, a
//     THICK BRASS RIM with rivets, a plum EYELID arc over each + three cute lashes flicking out at the outer corner; OUTSIDE: the bus-stop
//     street seen from inside his head (a warm soft-focus painted view) + the world sky + THE LOW SUN as a cartoon disc through the RIGHT
//     eye window (HEAD_SUN_P, on the line from C2board).
//   THE GAG MACHINES' FITTINGS (body draws the machines): the "NEW MESSAGE?" lamp's brass wall bracket + a brass back plate behind its
//     label, the monitors' navy wall housing + hood, the body-map board's honey-wood frame, cable runs from the console up the wall to them.
//   DRESSING: (left, C2lamp) a filing cabinet (blank drawer cards, brass pulls) + two round wall gauges; (right, C2board) a cork pinboard
//     of blank cards + a small cabinet; the hanging bulb's ceiling rose + sagging cord + brass socket + glass bulb (its glow is lightfx's).
// The watermark corner (inWatermarkOf([2])) = plain dome only: dressing there is dropped. Keep clear: THE CONSOLE (body's), THE WORKER (+ 0.6
// m), the lamp + label + board + bell + monitors (body's).
import * as THREE from "three";
import { HEAD } from "./story";
import { HEADD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rugTex } from "./sets_ghkit";
import { cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, ellRing } from "./sets_bzkit";
import * as T from "./sets_bztex";

const H = HEADD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
/** the walls rise straight to WALL_TOP (above the eye windows), then the dome vaults up to HD_CEIL */
export const HD_WALL_TOP = 3.0;
const WALL_TOP = HD_WALL_TOP;
const TH = 0.3;                               // the back wall's thickness (the eye-window tunnels)
const PQ = 0.6;                               // the quilt panel pitch (m)
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2], W(x, y, z), rad);
const XC = (X0 + X1) / 2, ZC = (BZ + FZ) / 2, HX = (X1 - X0) / 2, HZ = (FZ - BZ) / 2;
/** the dome's height at (x, z): a superellipse vault, vertical where it meets the walls */
export const headDomeY = (x: number, z: number) => {
  const ax = Math.abs(x - XC) / HX, az = Math.abs(z - ZC) / HZ, q = Math.pow(ax ** 4 + az ** 4, 0.25);
  return WALL_TOP + (CEIL - WALL_TOP) * Math.sqrt(Math.max(0, 1 - q * q));
};
/** THE VISIBLE SUN (local): a far point on the line from C2board (first pass) through the RIGHT eye window's upper inner part */
const SUN_EYE = new THREE.Vector3(H.eyeWin[1][0] - 0.08, H.eyeWin[1][1] + 0.14, BZ), SUN_CAM = new THREE.Vector3(0.4, 1.4, 2.8);
export const HEAD_SUN_P = SUN_EYE.clone().sub(SUN_CAM).normalize().multiplyScalar(300).add(SUN_CAM);
const AO = C("#283a78"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0, 0.6, 0.42); add(X1 - p.x, 0.6, 0.42); add(p.z - BZ, 0.5, 0.3); add(FZ - p.z);
  if (p.y > WALL_TOP - 0.4) k = 1 - (1 - k) * (1 - 0.2 * Math.min(1, (p.y - WALL_TOP + 0.4) / 0.9));
  return WHITE.clone().lerp(AO, Math.min(0.72, k * 0.9));
};
/** a quilted pillow puff (0..1) for panel-local coords */
const puff = (a: number, b: number) => { const fa = a - Math.floor(a), fb = b - Math.floor(b); return Math.sin(Math.PI * fa) * Math.sin(Math.PI * fb); };

export class CtrlRoom {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...HEAD);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const qtex = T.tealQuiltTex();
    const quilt = (key: string, p: number, u0: number) => {
      const map = rep2(qtex, 1 / p, 1 / PQ); map.offset.set(-u0 / p, 0);
      return hm("bzhQuilt" + key, { map, vertexColors: true });
    };
    const mFloor = hm("bzhFloor", { map: rep2(T.plumBoardTex(), 1, 1), vertexColors: true });
    const mDome = hm("bzhDome", { vertexColors: true }), mPlate = hm("bzhPlate", { vertexColors: true }), mShell = hm("bzhShell", { vertexColors: true });
    const mTun = hm("bzhTunnel", { vertexColors: true, side: THREE.DoubleSide }), mBrass = hp("bzhBrass", { vertexColors: true, shininess: 70 });
    const mWood = hm("bzhWood", { vertexColors: true }), mLash = hm("bzhLash", { vertexColors: true }), mPaint = hm("bzhPaint", { vertexColors: true });
    // ================================================== SHELL: floor + quilted walls
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    const qwall = (key: string, o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const n = Math.max(1, Math.round((u1 - u0) / PQ)), p = (u1 - u0) / n, A = 0.045;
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
    // the smooth plates (round holes) + their brass-edged frames + the tunnels + the thick brass rims with rivets + THE EYELIDS + lashes
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 64));
    plates.forEach((Pp, i) => {
      const cHex = "#" + ao(V((Pp[0] + Pp[1]) / 2, (Pp[2] + Pp[3]) / 2, BZ)).multiply(C("#8ad0d8")).getHexString();
      B.add(shapeWall(rectPts(Pp[0], Pp[1], Pp[2], Pp[3]), [holes[i]], (u, v) => V(u, v, BZ)), mPlate, undefined, cHex);
      const f = 0.05, d = 0.035, fc = "#2a4a7a";
      B.box(mWood, Pp[0], Pp[2] - f / 2, BZ, Pp[1], Pp[2] + f / 2, BZ + d, fc);
      for (const u of [Pp[0], Pp[1]]) B.box(mWood, u - f / 2, Pp[2], BZ, u + f / 2, Pp[3], BZ + d, fc);
    });
    const outer = shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), holes, (u, v) => V(u, v, BZ - TH));
    { const ix = outer.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, flip: number[] = []; for (let i = 0; i < a.length; i += 3) flip.push(a[i], a[i + 2], a[i + 1]); outer.setIndex(flip); outer.computeVertexNormals(); } }
    B.add(outer, mShell, undefined, "#3a6a8a");
    [PA, PB].forEach((c, wi) => {
      const a = ellPts(c[0], c[1], pr, pr, 64);
      B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#8ad0d8");
      B.add(ellRing(pr + 0.05, pr + 0.05, 0.08, 96, 16), mBrass, TRS(c[0], c[1], BZ + 0.025), "#e8b440");
      B.add(ellRing(pr + 0.02, pr + 0.02, 0.03, 96, 10), mBrass, TRS(c[0], c[1], BZ - TH + 0.02), "#c8902a");
      for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(mBrass, TRS(c[0] + Math.cos(an) * (pr + 0.05), c[1] + Math.sin(an) * (pr + 0.05), BZ + 0.1, 0, 0, 0, [0.022, 0.022, 0.018]), 10, "#f0c860"); }
      // THE EYELID: a chunky plum arc over the upper rim (a painted trim, cute), + three lashes flicking out at the OUTER corner
      const out = wi === 0 ? -1 : 1, lr = pr + 0.15;
      B.add(new THREE.TorusGeometry(lr, 0.035, 10, 48, Math.PI * 0.78), mLash, TRS(c[0], c[1], BZ + 0.03, 0, 0, Math.PI * 0.11), "#4a2a6a");
      for (let k = 0; k < 3; k++) {
        const an = out > 0 ? 0.36 + k * 0.3 : Math.PI - 0.36 - k * 0.3;
        const p0 = V(c[0] + Math.cos(an) * lr, c[1] + Math.sin(an) * lr, BZ + 0.03), dirv = V(Math.cos(an), Math.sin(an), 0);
        const p2 = p0.clone().addScaledVector(dirv, 0.12).add(V(out * 0.04, -0.01, 0));
        if (p2.y > WALL_TOP - 0.04 || corner(p2.x, p2.y, p2.z, 0.1)) continue;
        const p1 = p0.clone().lerp(p2, 0.55).add(V(0, 0.015, 0));
        B.tube(mLash, [p0, p1, p2], 0.017, 12, "#4a2a6a", 8);
        B.sph(mLash, TRS(p2.x, p2.y, p2.z, 0, 0, 0, 0.019), 8, "#4a2a6a");
      }
    });
    // the outer shell (sides, front, floor slab, a roof slab: closed for the sun's shadow map)
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, "#3a6a8a"); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#3a6a8a");
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, "#3a6a8a"); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.003, FZ + WT, "#3a2a4a");
    B.box(mShell, X0 - WT, CEIL + 0.06, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#3a6a8a");
    // ================================================== THE DOME (a fine grid following headDomeY) + its brass ribs
    {
      const st = 0.08, nx = Math.round((X1 - X0) / st), nz = Math.round((FZ - BZ) / st), pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const p = new THREE.Vector3();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz;
        p.set(x, headDomeY(x, z), z); pos.push(p.x, p.y, p.z);
        const c = ao(p).multiply(C("#7ab8c8")); cl.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1; idx.push(a, c, e, a, b, c); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mDome);
      const rib = (pts: THREE.Vector3[]) => { if (pts.length > 2) B.tube(mBrass, pts, 0.03, pts.length * 2, "#c8962e", 8); };
      for (const z of [0.4, 2.0, 3.6]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const x = X0 + 0.03 + ((X1 - X0 - 0.06) * i) / 40; pts.push(V(x, headDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const x of [-1.2, 1.2]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 50; i++) { const z = BZ + 0.6 + ((FZ - BZ - 0.66) * i) / 50; pts.push(V(x, headDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X1, FZ - 0.05, FZ], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ]]) B.box(mBrass, a0, WALL_TOP - 0.05, b0, a1, WALL_TOP, b1, "#c8962e");
    }
    // ================================================== THE ROUND RUG under the worker + the console
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(1.3, 64), hm("bzhRug", { map: rugTex("bzhRug", [[512, "#ffd23a"], [470, "#2a8a9a"], [400, "#8ad8d8"], [300, "#2a8a9a"], [240, "#fff0d8"], [120, "#ff8a6a"]], [430, "#fff0d8", 28]), transparent: true, alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.006, 0.2); rug.scale.set(1.2, 1, 1); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    // ================================================== THE GAG MACHINES' FITTINGS (body draws the machines)
    {
      // "NEW MESSAGE?" lamp: a brass wall rose + an arm out over the dome lamp + a short drop; a brass back plate behind the label
      const [lx, ly, lz] = H.msgLamp;
      B.cyl(mBrass, 0.09, 0.09, 0.03, 20, TRS(lx, ly + 0.36, BZ + 0.015, 0, Math.PI / 2), "#d8a83a");
      B.rod(mBrass, V(lx, ly + 0.36, BZ + 0.02), V(lx, ly + 0.38, lz), 0.022, 10, "#d8a83a");
      B.rod(mBrass, V(lx, ly + 0.38, lz), V(lx, ly + 0.28, lz), 0.02, 10, "#d8a83a");
      B.sph(mBrass, TRS(lx, ly + 0.38, lz, 0, 0, 0, 0.032), 10, "#e8b440");
      const [mx, my] = H.msgLabel, lw = 1.25 / 2 + 0.05, lh = 0.3 / 2 + 0.05;
      B.rbox(mBrass, lw * 2, lh * 2, 0.03, 0.03, TRS(mx, my, BZ + 0.03), "#c8902a");
      for (const sx of [-1, 1]) B.sph(mBrass, TRS(mx + sx * (lw - 0.03), my, BZ + 0.05, 0, 0, 0, 0.016), 8, "#f0c860");
      // the monitors' navy housing + a little hood
      const [ox, oy] = H.mon, ow = H.monW / 2 + 0.07, oh = H.monH / 2 + 0.07;
      B.rbox(mPaint, ow * 2, oh * 2, 0.05, 0.04, TRS(ox, oy, BZ + 0.025), "#1a2a4a");
      B.box(mPaint, ox - ow - 0.02, oy + oh - 0.01, BZ, ox + ow + 0.02, oy + oh + 0.03, BZ + 0.14, "#24365a");
      // the body-map board's honey-wood frame (bars OUTSIDE its rectangle) + a dark backing
      const [bx, by] = H.board, bw = H.boardW / 2, bh = H.boardH / 2, fw = 0.06;
      B.box(mPaint, bx - bw, by - bh, BZ, bx + bw, by + bh, BZ + 0.02, "#3a2a3a");
      B.box(mWood, bx - bw - fw, by - bh - fw, BZ, bx - bw, by + bh + fw, BZ + 0.08, "#c8945a");
      B.box(mWood, bx + bw, by - bh - fw, BZ, bx + bw + fw, by + bh + fw, BZ + 0.08, "#c8945a");
      B.box(mWood, bx - bw, by + bh, BZ, bx + bw, by + bh + fw, BZ + 0.08, "#d0a060");
      B.box(mWood, bx - bw, by - bh - fw, BZ, bx + bw, by - bh, BZ + 0.08, "#b8844a");
      // the bell's bracket (body draws the bell at BELL_C)
      const [ex, ey, ez] = H.bell;
      B.rod(mBrass, V(ex, ey + 0.12, BZ + 0.01), V(ex, ey + 0.12, ez), 0.012, 8, "#d8a83a");
      B.rod(mBrass, V(ex, ey + 0.12, ez), V(ex, ey + 0.07, ez), 0.008, 6, "#d8a83a");
      // cable runs: from the floor behind the console up the wall to the lamp, the monitors + the board (soft rounded tubes, clipped)
      const cab = (pts: THREE.Vector3[], col: string) => B.tube(mPaint, pts, 0.022, pts.length * 6, col, 8);
      cab([V(-0.5, 0.02, BZ + 0.05), V(-0.5, 0.9, BZ + 0.04), V(-0.42, 1.2, BZ + 0.04), V(-0.3, 1.5, BZ + 0.04), V(-0.12, 1.65, BZ + 0.04)], "#e0603a");
      cab([V(0.35, 0.02, BZ + 0.05), V(0.35, 0.9, BZ + 0.04), V(0.42, 1.25, BZ + 0.04), V(0.5, 1.45, BZ + 0.04)], "#ffd23a");
      cab([V(-1.3, 0.02, BZ + 0.06), V(-1.3, 0.9, BZ + 0.05), V(-1.25, 1.1, BZ + 0.05), V(-1.05, 1.28, BZ + 0.05)], "#5ab0e0");
      for (const x of [-0.5, 0.35, -1.3]) B.rbox(mBrass, 0.08, 0.06, 0.04, 0.015, TRS(x, 0.9, BZ + 0.05), "#c8902a");
    }
    // ================================================== DRESSING
    // (left, C2lamp) a filing cabinet with blank drawer cards + two round wall gauges above it
    {
      const cx = -1.95, w = 0.72, h = 1.1, d = 0.45;
      if (!corner(cx, h, BZ + d / 2, 0.6)) {
        B.rbox(mPaint, w, h, d, 0.03, TRS(cx, h / 2, BZ + d / 2 + 0.03), "#5a6aa8");
        for (let k = 0; k < 3; k++) {
          const y = 0.2 + k * 0.33;
          B.rbox(mPaint, w - 0.08, 0.28, 0.03, 0.02, TRS(cx, y + 0.08, BZ + d + 0.04), "#6a7ab8");
          B.rbox(mBrass, 0.2, 0.035, 0.04, 0.012, TRS(cx, y + 0.06, BZ + d + 0.07), "#e8b440");
          B.box(mPaint, cx - 0.08, y + 0.13, BZ + d + 0.055, cx + 0.08, y + 0.19, BZ + d + 0.06, "#fff4dc");
        }
        // a stack of blank cards + a little potted plant on top
        B.box(mPaint, cx - 0.22, h + 0.03, BZ + 0.15, cx + 0.02, h + 0.09, BZ + 0.33, "#fff4dc");
        B.cyl(mPaint, 0.07, 0.055, 0.12, 14, TRS(cx + 0.18, h + 0.09, BZ + 0.24), "#e0603a");
        for (let k = 0; k < 5; k++) B.sph(mPaint, TRS(cx + 0.18 + Math.cos(k * 1.3) * 0.05, h + 0.2 + (k % 2) * 0.04, BZ + 0.24 + Math.sin(k * 1.3) * 0.05, 0, 0, 0, 0.055), 8, "#5ab03a");
      }
      [[-2.1, 1.55, 0], [-1.72, 1.62, 1]].forEach(([x, y, k]) => {
        if (corner(x, y, BZ, 0.2)) return;
        B.cyl(mBrass, 0.15, 0.15, 0.05, 28, TRS(x, y, BZ + 0.04, 0, Math.PI / 2), "#d8a83a");
        const m = new THREE.Mesh(new THREE.CircleGeometry(0.125, 32), hm("bzhDial" + k, { map: T.dialTex(k) })); m.position.set(x, y, BZ + 0.067); m.receiveShadow = true; R.add(m);
      });
    }
    // (right, C2board) a cork pinboard of blank cards + a small cabinet with a fan-free top
    {
      const px = 1.92, py = 1.35;
      if (!corner(px, py, BZ, 0.4)) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.54), hm("bzhPin", { map: T.pinboardTex() })); m.position.set(px, py, BZ + 0.05); m.receiveShadow = true; R.add(m);
        B.box(mWood, px - 0.37, py - 0.28, BZ, px + 0.37, py + 0.28, BZ + 0.045, "#8a5a32");
      }
      B.rbox(mPaint, 0.7, 0.75, 0.42, 0.03, TRS(1.95, 0.375, BZ + 0.24), "#e0a04a");
      for (let k = 0; k < 2; k++) { B.rbox(mPaint, 0.6, 0.3, 0.03, 0.02, TRS(1.95, 0.2 + k * 0.34, BZ + 0.46), "#f0b860"); B.sph(mBrass, TRS(1.95, 0.22 + k * 0.34, BZ + 0.49, 0, 0, 0, 0.025), 8, "#e8b440"); }
    }
    // ================================================== THE HANGING BULB: ceiling rose, a sagging cord, brass socket, glass bulb (lit by lightfx)
    {
      const [bx, by, bz] = H.bulb, sw = V(bx, by + 0.12, bz);
      let hk = V(bx + 0.7, 0, bz + 0.4); hk.y = headDomeY(hk.x, hk.z);
      if (corner(hk.x, hk.y, hk.z, 0.15)) hk = V(bx, headDomeY(bx, bz), bz);
      B.cyl(mBrass, 0.07, 0.08, 0.035, 20, TRS(hk.x, hk.y - 0.017, hk.z), "#d8a83a");
      const sag: THREE.Vector3[] = [];
      for (let i = 0; i <= 12; i++) { const u = i / 12, p = sw.clone().lerp(V(hk.x, hk.y - 0.03, hk.z), u); p.y -= 0.08 * Math.sin(Math.PI * u); sag.push(p); }
      B.tube(mWood, sag, 0.007, 24, "#2a1a3a", 6);
      B.cyl(mBrass, 0.028, 0.032, 0.075, 14, TRS(bx, by + 0.09, bz), "#d8a83a");
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3), fog: false }));
      glass.scale.set(1, 1.15, 1); glass.position.set(bx, by, bz); glass.layers.set(NOINK); R.add(glass);
    }
    // ================================================== OUTSIDE: the bus-stop street (a soft painted view) + clouds + THE LOW SUN
    {
      const vw = 9, vh = 2.6, vz = BZ - 3;   // the sky (+ the sun) reads above its faded top edge
      const view = new THREE.Mesh(new THREE.PlaneGeometry(vw, vh), new THREE.MeshBasicMaterial({ map: T.streetViewTex(), transparent: true, depthWrite: false, fog: false }));
      view.position.set(0, 2.55 - vh / 2, vz); view.layers.set(NOINK); view.renderOrder = 1; view.frustumCulled = false; R.add(view);
      const cl: [number, number, number][] = [[262, 12, 220], [280, 15, 260]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 1500;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.75 + Math.sin(e) * d, 3.6 + Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([2], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(951 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(cp); m.lookAt(0, cp.y, 3.6); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 0; R.add(m);
      });
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.25, 1.12, 1.02), transparent: true, depthWrite: false, fog: false }));
      disc.position.copy(HEAD_SUN_P); disc.lookAt(SUN_CAM); disc.scale.setScalar(2 * 300 * Math.tan(THREE.MathUtils.degToRad(2.6)));
      disc.layers.set(NOINK); disc.renderOrder = 0; disc.frustumCulled = false; R.add(disc);
    }
    B.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
