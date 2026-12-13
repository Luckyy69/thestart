// OWNER: agent a (sets). THE JUKEBOX ROOM (local to HEAD; shot 2: look "head"). A ROUND, COSY, lilac-pink cartoon ATTIC under BEAN's skull
// dome, lit by the WORLD rig (two-tone + the shadow map: the low sun HEAD_SUN 270 / 8 sits BEHIND the back wall and only shines in through
// the two EYE WINDOWS: a backlight; long shadows toward the lens) + lightfx (the jukebox neon, the hanging bulb, the eye-window beams).
//   SHELL: soft QUILTED lilac-pink wall panels (real pillow puffs per 0.6 m panel, a brass button at every crossing; cute, never anatomical,
//     no brain folds, no veins), straight up to WALL_TOP, then a smooth ribbed pink DOME peaking at HD_CEIL (a superellipse vault); plum floor
//     boards + a big round rug; baked violet AO; the front wall behind every camera.
//   THE TWO ROUND EYE WINDOWS (back wall, EYE_WIN_C, EYE_WIN_D across): smooth plates round them, a short tunnel through the thick wall, a THICK
//     BRASS RIM with rivets, a row of cute curled LASHES over each (a painted trim, plum); OUTSIDE: his warm sunny kitchen seen from inside his
//     head (a soft-focus painted view) + the world sky + THE LOW SUN as a cartoon disc through the RIGHT eye window (HEAD_SUN_P, on the line
//     from C2wide; never behind the worker's head).
//   DRESSING: record-sleeve shelves on both side walls (no text), framed ♪ pictures, a cosy rose armchair + footstool (screen-left, catching
//     the left window's beam), the hanging bulb's ceiling rose + sagging cord + brass socket + glass bulb (HEAD_BULB; its glow is lightfx's).
// The watermark corner (inWatermarkOf([2])) = plain wall / dome only: dressing there is dropped. Keep clear: THE JUKEBOX + the REPEAT pedestal
// (body's), THE WORKER (+ 0.6 m: he tumbles + flops 247-330), the notes' flight paths from the speaker (props').
import * as THREE from "three";
import { HEAD } from "./story";
import { HEADD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rugTex } from "./sets_ghkit";
import { cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, ellRing } from "./sets_ewkit";
import * as T from "./sets_ewtex";
import * as P from "./sets_ewpaint";

const H = HEADD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
/** the walls rise straight to WALL_TOP, then the dome vaults up to HD_CEIL */
export const HD_WALL_TOP = 2.55;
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
/** THE VISIBLE SUN (local): a far point on the line from C2wide (first pass) through the RIGHT eye window's upper inner part (clear of the
 *  rim + the lashes; the world's own sun disc is off) */
const SUN_EYE = new THREE.Vector3(H.eyeWin[1][0] - 0.1, H.eyeWin[1][1] + 0.22, BZ), SUN_CAM = new THREE.Vector3(0.25, 1.45, 3.6);
export const HEAD_SUN_P = SUN_EYE.clone().sub(SUN_CAM).normalize().multiplyScalar(300).add(SUN_CAM);
const AO = C("#9a7ad0"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0, 0.6, 0.42); add(X1 - p.x, 0.6, 0.42); add(p.z - BZ, 0.5, 0.36); add(FZ - p.z);
  if (p.y > WALL_TOP - 0.4) k = 1 - (1 - k) * (1 - 0.2 * Math.min(1, (p.y - WALL_TOP + 0.4) / 0.9));
  return WHITE.clone().lerp(AO, Math.min(0.76, k * 0.95));
};
/** a quilted pillow puff (0..1) for panel-local coords */
const puff = (a: number, b: number) => { const fa = a - Math.floor(a), fb = b - Math.floor(b); return Math.sin(Math.PI * fa) * Math.sin(Math.PI * fb); };

export class HeadShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...HEAD);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const qtex = P.lilacQuiltTex();
    const quilt = (key: string, p: number, u0: number) => {
      const map = rep2(qtex, 1 / p, 1 / PQ); map.offset.set(-u0 / p, 0);
      return hm("ewhQuilt" + key, { map, vertexColors: true });
    };
    const mFloor = hm("ewhFloor", { map: rep2(P.plumBoardTex(), 1, 1), vertexColors: true });
    const mDome = hm("ewhDome", { vertexColors: true }), mPlate = hm("ewhPlate", { vertexColors: true }), mShell = hm("ewhShell", { vertexColors: true });
    const mTun = hm("ewhTunnel", { vertexColors: true, side: THREE.DoubleSide }), mBrass = hp("ewhBrass", { vertexColors: true, shininess: 70 });
    const mWood = hm("ewhWood", { vertexColors: true }), mVel = hm("ewhVelvet", { vertexColors: true }), mLash = hm("ewhLash", { vertexColors: true });
    // ================================================== SHELL: floor + quilted walls
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    const qwall = (key: string, o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const n = Math.max(1, Math.round((u1 - u0) / PQ)), p = (u1 - u0) / n, A = 0.05;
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
    // the smooth plates (round holes) + their plum frames + the tunnels + the thick brass rims with rivets + THE LASHES
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 64));
    plates.forEach((Pp, i) => {
      const cHex = "#" + ao(V((Pp[0] + Pp[1]) / 2, (Pp[2] + Pp[3]) / 2, BZ)).multiply(C("#f4c8ec")).getHexString();
      B.add(shapeWall(rectPts(Pp[0], Pp[1], Pp[2], Pp[3]), [holes[i]], (u, v) => V(u, v, BZ)), mPlate, undefined, cHex);
      const f = 0.05, d = 0.035, fc = "#a86aa8";
      B.box(mWood, Pp[0], Pp[2] - f / 2, BZ, Pp[1], Pp[2] + f / 2, BZ + d, fc);
      for (const u of [Pp[0], Pp[1]]) B.box(mWood, u - f / 2, Pp[2], BZ, u + f / 2, Pp[3], BZ + d, fc);
    });
    const outer = shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), holes, (u, v) => V(u, v, BZ - TH));
    { const ix = outer.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, flip: number[] = []; for (let i = 0; i < a.length; i += 3) flip.push(a[i], a[i + 2], a[i + 1]); outer.setIndex(flip); outer.computeVertexNormals(); } }
    B.add(outer, mShell, undefined, "#d8a0d0");
    [PA, PB].forEach((c, wi) => {
      const a = ellPts(c[0], c[1], pr, pr, 64);
      B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#f0c4ea");
      B.add(ellRing(pr + 0.05, pr + 0.05, 0.085, 96, 16), mBrass, TRS(c[0], c[1], BZ + 0.025), "#e8b440");
      B.add(ellRing(pr + 0.02, pr + 0.02, 0.03, 96, 10), mBrass, TRS(c[0], c[1], BZ - TH + 0.02), "#c8902a");
      for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(mBrass, TRS(c[0] + Math.cos(an) * (pr + 0.05), c[1] + Math.sin(an) * (pr + 0.05), BZ + 0.1, 0, 0, 0, [0.024, 0.024, 0.02]), 10, "#f0c860"); }
      // the LASHES: five chunky curled plum strokes fanning up over the upper rim (cute, like a cartoon eye's lashes); the outer ones flick
      // outward (away from the centre line)
      const out = wi === 0 ? -1 : 1;
      for (let k = 0; k < 5; k++) {
        const an = Math.PI / 2 + out * (k - 1.6) * 0.32, r0 = pr + 0.2;
        if (corner(c[0] + Math.cos(an) * (r0 + 0.12), c[1] + Math.sin(an) * (r0 + 0.12), BZ + 0.03, 0.12)) continue;
        const p0 = V(c[0] + Math.cos(an) * r0, c[1] + Math.sin(an) * r0, BZ + 0.03), L = 0.16 + 0.04 * (k === 2 ? 1 : 0);
        const dirv = V(Math.cos(an), Math.sin(an), 0), side = V(-Math.sin(an), Math.cos(an), 0).multiplyScalar(out);
        const p1 = p0.clone().addScaledVector(dirv, L * 0.6).addScaledVector(side, 0.02), p2 = p0.clone().addScaledVector(dirv, L).addScaledVector(side, 0.07);
        B.tube(mLash, [p0, p1, p2], 0.018, 12, "#6a3a7a", 8);
        B.sph(mLash, TRS(p2.x, p2.y, p2.z, 0, 0, 0, 0.02), 8, "#6a3a7a");
      }
    });
    // the outer shell (sides, front, floor slab, a roof slab: closed for the sun's shadow map)
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, "#d8a0d0"); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#d8a0d0");
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, "#d8a0d0"); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.003, FZ + WT, "#5a3a6a");
    B.box(mShell, X0 - WT, CEIL + 0.06, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#d8a0d0");
    // ================================================== THE DOME (a fine grid following headDomeY) + its ribs
    {
      const st = 0.08, nx = Math.round((X1 - X0) / st), nz = Math.round((FZ - BZ) / st), pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const p = new THREE.Vector3();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz;
        p.set(x, headDomeY(x, z), z); pos.push(p.x, p.y, p.z);
        const c = ao(p).multiply(C("#ffcfe8")); cl.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1; idx.push(a, c, e, a, b, c); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mDome);
      const rib = (pts: THREE.Vector3[]) => { if (pts.length > 2) B.tube(mWood, pts, 0.035, pts.length * 2, "#c880c0", 8); };
      for (const z of [-1.2, 0.4, 2.0, 3.6]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const x = X0 + 0.03 + ((X1 - X0 - 0.06) * i) / 40; pts.push(V(x, headDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const x of [-1.4, 1.4]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 50; i++) { const z = BZ + 0.03 + ((FZ - BZ - 0.06) * i) / 50; pts.push(V(x, headDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X1, FZ - 0.05, FZ], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ]]) B.box(mWood, a0, WALL_TOP - 0.06, b0, a1, WALL_TOP, b1, "#c880c0");
    }
    // ================================================== THE ROUND RUG in front of the jukebox
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(1.25, 64), hm("ewhRug", { map: rugTex("ewhRug", [[512, "#ffd23a"], [470, "#e0607a"], [400, "#ffb0c8"], [300, "#e0607a"], [240, "#fff0d8"], [120, "#ffd23a"]], [430, "#fff0d8", 28]), transparent: true, alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.006, 0.55); rug.scale.set(1.15, 1, 1); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    // ================================================== DRESSING
    // record-sleeve shelves on both side walls (two shelves each)
    {
      for (const side of [-1, 1]) {
        const xw = side < 0 ? X0 + 0.02 : X1 - 0.02, z0 = 0.3, z1 = 2.0, d = 0.28;
        if (corner(xw, 1.6, (z0 + z1) / 2, 0.9)) continue;
        for (const [i, y] of [[0, 0.75], [1, 1.45]] as [number, number][]) {
          B.box(mWood, xw, y - 0.035, z0, xw - side * d, y, z1, "#e0a868");
          for (const z of [z0 + 0.15, z1 - 0.15]) B.box(mWood, xw, y - 0.2, z - 0.015, xw - side * 0.04, y - 0.035, z + 0.015, "#c8904e");
          const sl = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0 - 0.05, 0.3), hm("ewhSleeves" + side + i, { map: P.sleevesTex(i + (side > 0 ? 2 : 0)), transparent: true, alphaTest: 0.5 }));
          sl.position.set(xw - side * (d - 0.06), y + 0.15, (z0 + z1) / 2); sl.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; sl.receiveShadow = true; sl.frustumCulled = false; R.add(sl);
          B.box(mWood, xw - side * 0.02, y, z0 + 0.03, xw - side * (d - 0.07), y + 0.26, z1 - 0.03, "#3a2a4a");
        }
      }
    }
    // framed ♪ pictures on the side walls (no words)
    const pic = (k: 0 | 1 | 2, c: THREE.Vector3, yaw: number, w: number, h2: number, fc: string) => {
      if (corner(c.x, c.y, c.z, Math.max(w, h2) * 0.6)) return;
      const M = TRS(c.x, c.y, c.z, yaw);
      B.add(new THREE.BoxGeometry(w + 0.06, h2 + 0.06, 0.03), mWood, M, fc);
      const art = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.02, h2 - 0.02), hm("ewhPic" + k, { map: P.noteArtTex(k) }));
      art.applyMatrix4(new THREE.Matrix4().multiplyMatrices(M, TRS(0, 0, 0.016))); art.receiveShadow = true; art.frustumCulled = false; R.add(art);
    };
    pic(0, V(X0 + 0.016, 2.05, 1.2), Math.PI / 2, 0.34, 0.42, "#ffd23a");
    pic(1, V(X1 - 0.016, 2.05, 0.9), -Math.PI / 2, 0.34, 0.42, "#ff6a8a");
    pic(2, V(X1 - 0.016, 2.0, 1.7), -Math.PI / 2, 0.3, 0.36, "#4aa8ff");
    // THE ARMCHAIR (screen-left, angled toward the jukebox) + a footstool: a cosy rose velvet chair with round brass feet
    {
      const ax = -1.75, az = 0.35, yaw = 0.55, M = (x: number, y: number, z: number, ry = 0, rx = 0, rz = 0, s: number | [number, number, number] = 1) => new THREE.Matrix4().multiplyMatrices(TRS(ax, 0, az, yaw), TRS(x, y, z, ry, rx, rz, s));
      if (!corner(ax, 1.0, az, 0.7)) {
        const rose = "#e0607a", roseLt = "#f088a0";
        B.rbox(mVel, 0.78, 0.22, 0.7, 0.08, M(0, 0.3, 0), rose);
        B.rbox(mVel, 0.66, 0.12, 0.6, 0.06, M(0, 0.46, 0.04), roseLt);
        B.rbox(mVel, 0.78, 0.62, 0.18, 0.09, M(0, 0.72, -0.28, 0, -0.12), rose);
        for (const sx of [-1, 1]) { B.rbox(mVel, 0.14, 0.3, 0.68, 0.07, M(sx * 0.36, 0.5, 0.0), rose); B.sph(mVel, M(sx * 0.36, 0.66, 0.3, 0, 0, 0, [0.09, 0.07, 0.07]), 14, roseLt); }
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.sph(mBrass, M(sx * 0.32, 0.08, sz * 0.27, 0, 0, 0, [0.04, 0.08, 0.04]), 10, "#e8b440");
        B.rbox(mVel, 0.42, 0.2, 0.34, 0.07, M(0.05, 0.18, 0.75), roseLt);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.sph(mBrass, M(0.05 + sx * 0.16, 0.04, 0.75 + sz * 0.12, 0, 0, 0, [0.03, 0.05, 0.03]), 8, "#e8b440");
      }
    }
    // ================================================== THE HANGING BULB: ceiling rose, a sagging cord, brass socket, glass bulb (lit by lightfx)
    {
      const [bx, by, bz] = H.bulb, sw = V(bx, by + 0.22, bz);
      let hk = V(bx + 0.8, 0, bz + 0.4); hk.y = headDomeY(hk.x, hk.z);
      if (corner(hk.x, hk.y, hk.z, 0.15)) hk = V(bx, headDomeY(bx, bz), bz);
      B.cyl(mWood, 0.07, 0.08, 0.035, 20, TRS(hk.x, hk.y - 0.017, hk.z), "#e0a8d0");
      B.rod(mWood, V(bx, by + 0.12, bz), sw, 0.007, 6, "#4a2a4a");
      const sag: THREE.Vector3[] = [];
      for (let i = 0; i <= 12; i++) { const u = i / 12, p = sw.clone().lerp(V(hk.x, hk.y - 0.03, hk.z), u); p.y -= 0.12 * Math.sin(Math.PI * u); sag.push(p); }
      B.tube(mWood, sag, 0.007, 24, "#4a2a4a", 6);
      B.cyl(mBrass, 0.028, 0.032, 0.075, 14, TRS(bx, by + 0.09, bz), "#d8a83a");
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3), fog: false }));
      glass.scale.set(1, 1.15, 1); glass.position.set(bx, by, bz); glass.layers.set(NOINK); R.add(glass);
    }
    // ================================================== OUTSIDE: his sunny kitchen (a soft painted view) + clouds + THE LOW SUN
    {
      const vw = 8, vh = 2.4, vz = BZ - 3;   // the sky (+ the sun) reads above its faded top edge (2.35)
      const view = new THREE.Mesh(new THREE.PlaneGeometry(vw, vh), new THREE.MeshBasicMaterial({ map: P.kitchenViewTex(0), transparent: true, depthWrite: false, fog: false }));
      view.position.set(0, 2.35 - vh / 2, vz); view.layers.set(NOINK); view.renderOrder = 1; view.frustumCulled = false; R.add(view);
      const cl: [number, number, number][] = [[262, 11, 220], [280, 14, 260]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 1500;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.75 + Math.sin(e) * d, 3.6 + Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([2], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(941 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(cp); m.lookAt(0, cp.y, 3.6); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 0; R.add(m);
      });
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.25, 1.12, 1.02), transparent: true, depthWrite: false, fog: false }));
      disc.position.copy(HEAD_SUN_P); disc.lookAt(SUN_CAM); disc.scale.setScalar(2 * 300 * Math.tan(THREE.MathUtils.degToRad(2.4)));
      disc.layers.set(NOINK); disc.renderOrder = 0; disc.frustumCulled = false; R.add(disc);
    }
    B.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
