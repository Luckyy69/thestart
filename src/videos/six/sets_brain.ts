// OWNER: agent a (sets). THE BRAIN (local to BRAIN; shot 2: look "brain"). A cosy PINK cartoon PUPPET-THEATRE ATTIC inside BEAN's head, lit by
// the WORLD rig (two-tone + the shadow map: the low sun BRAIN_SUN 262 / 9 pours in ONLY through the two round eye windows, and the world's
// sun disc itself shows through the LEFT eye: the visible source).
//   SHELL: rosy painted attic boards, soft pink plaster walls with gentle PAINTED brain-fold swirls (cute, never anatomical, nothing wet),
//     coved into a flat ceiling, wooden roof beams across, baked AO (violet shade pooling in the corners), a front wall behind every camera.
//   THE TWO ROUND EYE WINDOWS (back wall, EYE_C, EYE_D across): cut clean with a short rosy tunnel through the thick wall, a THICK ROUNDED
//     RIM round each (like soft eyelids); outside: the world sky + the low sun + two gold clouds.
//   THE GANTRY (behind the stage: GANTRY_L, top GANTRY_H): a wooden puppeteer's bridge on four legs with a back + side rails and a little
//     ladder on its right side; a coil of spare string on its deck.
//   THEATRE DRESSING (on the back wall either side, below the eyes): a FLY RAIL with cleats + ropes running up to the beams (screen-right), a
//     rope + a canvas SANDBAG hanging from a beam (screen-left); the hanging bulb's cord + socket + glass bulb at BULB_L (the glow is lightfx's).
// The watermark corner (inWatermarkOf([2])) = plain wall / beam only: dressing there is dropped. Keep clear: the stage + curtains +
// footlights + the marionette (body's / cast's), the bars + strings + padlock (body's), the puppeteer (cast's), the strings' space.
import * as THREE from "three";
import { BRAIN } from "./story";
import { BRAIND, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, ellRing } from "./sets_sxkit";
import * as T from "./sets_sxtex";

const H = BRAIND;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const TOP = 3.05, COVE = CEIL - TOP;          // the walls rise straight to TOP, then curve into the ceiling
const TH = 0.26;                              // the back wall's thickness (the eye tunnels)
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2], W(x, y, z), rad);
/** THE VISIBLE SUN (local): a far point on the line from C2brain through the upper RIGHT eye (clear of the "R" / "L" tags, the puppeteer's
 *  head and the watermark corner; the world's own sun disc is off in "brain" (looks.ts): it sat right behind the "R" tag) */
const SUN_EYE = new THREE.Vector3(H.eyes[1][0] + 0.1, H.eyes[1][1] + 0.16, H.backZ), SUN_CAM = new THREE.Vector3(0, 1.5, 2.65);
export const BRAIN_SUN_P = SUN_EYE.clone().sub(SUN_CAM).normalize().multiplyScalar(300).add(SUN_CAM);
const AO = C("#9a6ab8"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0); add(X1 - p.x); add(p.z - BZ, 0.45, 0.38); add(FZ - p.z);
  if (p.y > TOP - 0.3) k = 1 - (1 - k) * (1 - 0.18 * Math.min(1, (p.y - TOP + 0.3) / 1.2));
  return WHITE.clone().lerp(AO, Math.min(0.8, k * 0.95));
};

export class BrainShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...BRAIN);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const mWall = hm("sxbWall", { map: rep2(T.foldTex(), 1 / 1.4, 1 / 1.4), vertexColors: true });
    const mFloor = hm("sxbFloor", { map: rep2(T.attFloorTex(), 1, 1), vertexColors: true });
    const mRim = hm("sxbRim", { vertexColors: true }), mShell = hm("sxbShell", { vertexColors: true });
    const mTun = hm("sxbTunnel", { vertexColors: true, side: THREE.DoubleSide });
    const mWood = hm("sxbWood", { vertexColors: true }), mRope = hm("sxbRope", { vertexColors: true }), mFab = hm("sxbFab", { vertexColors: true });
    const mMetal = hm("sxbMetal", { vertexColors: true });
    // ================================================== SHELL
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    B.add(surf(V(X0, 0, 0), V(0, 0, -1), Y, -FZ, -BZ, 0, TOP, [], 0.2, ao), mWall);
    B.add(surf(V(X1, 0, 0), Z, Y, BZ, FZ, 0, TOP, [], 0.2, ao), mWall);
    B.add(surf(V(0, 0, FZ), V(-1, 0, 0), Y, -X1, -X0, 0, TOP, [], 0.25, ao), mWall);
    // the back wall: a tessellated grid round a flat panel that carries the two round eye holes
    const [EA, EB] = H.eyes, er = H.eyeD / 2;
    const P = { u0: EA[0] - er - 0.3, u1: EB[0] + er + 0.3, v0: EA[1] - er - 0.3, v1: TOP };
    B.add(surf(V(0, 0, BZ), X, Y, X0, X1, 0, TOP, [[P.u0, P.u1, P.v0, P.v1]], 0.15, ao), mWall);
    const holes = [EA, EB].map((c) => ellPts(c[0], c[1], er, er, 64));
    // (the flat panel takes the AO of its centre: its tint matches the grid round it)
    B.add(shapeWall(rectPts(P.u0, P.u1, P.v0, P.v1), holes, (u, v) => V(u, v, BZ)), mWall, undefined, "#" + ao(V(0, 2.4, BZ)).getHexString());
    // the outer face of the thick back wall (faces out: closes the wall for the sun's shadow) + the eye tunnels + the rims
    const outer = shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.2), holes, (u, v) => V(u, v, BZ - TH));
    { const ix = outer.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, flip: number[] = []; for (let i = 0; i < a.length; i += 3) flip.push(a[i], a[i + 2], a[i + 1]); outer.setIndex(flip); outer.computeVertexNormals(); } }
    B.add(outer, mShell, undefined, "#e8a0b8");
    for (const c of [EA, EB]) {
      const a = ellPts(c[0], c[1], er, er, 64);
      B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#f0aac0");
      B.add(ellRing(er + 0.045, er + 0.045, 0.085, 96, 16), mRim, TRS(c[0], c[1], BZ + 0.02), "#f08aa6");
    }
    // the outer shell (sides, front, ceiling slab, floor slab: closed for the shadow map)
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.2, FZ + WT, "#e8a0b8"); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.2, FZ + WT, "#e8a0b8");
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.2, FZ + WT, "#e8a0b8");
    B.box(mShell, X0 - WT, CEIL + 0.003, BZ - TH, X1 + WT, CEIL + 0.25, FZ + WT, "#e8a0b8"); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.003, FZ + WT, "#8a4a6a");
    // the COVED ceiling (the walls curve into it)
    {
      const yc = (x: number, z: number) => { const d = Math.min(x - X0, X1 - x, z - BZ, FZ - z); if (d >= COVE) return CEIL; const q = COVE - d; return TOP + Math.sqrt(Math.max(0, COVE * COVE - q * q)); };
      B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.1, ao, (u, v) => CEIL - yc(u, v)), mWall);
    }
    // a skirting of rosy wood round the floor
    B.box(mWood, X0, 0, BZ, X1, 0.1, BZ + 0.02, "#a85a78"); B.box(mWood, X0, 0, BZ, X0 + 0.02, 0.1, FZ, "#a85a78"); B.box(mWood, X1 - 0.02, 0, BZ, X1, 0.1, FZ, "#a85a78");
    // ================================================== THE ROOF BEAMS (warm wood, across the attic; the cord of the bulb passes between)
    for (const z of [-1.82, -0.9, 0.4, 1.7, 3.0]) {
      const y0 = z < -1.5 ? 3.12 : 3.06;
      B.box(mWood, X0, y0, z - 0.06, X1, y0 + 0.13, z + 0.06, "#b07a44");
      B.box(mWood, X0, y0 - 0.008, z - 0.064, X1, y0 + 0.004, z + 0.064, "#8a5a32");
    }
    // ================================================== THE GANTRY: deck + legs + back / side rails + a ladder (right side)
    {
      const g0 = H.gantry, gx0 = g0[0] - 0.95, gx1 = g0[0] + 0.95, gz0 = g0[2] - 0.22, gz1 = g0[2] + 0.18, top = H.gantryH, wd = "#a8743a", dk = "#6a4422";
      B.box(mWood, gx0, top - 0.06, gz0, gx1, top, gz1, wd);
      for (let x = gx0 + 0.16; x < gx1; x += 0.16) B.box(mWood, x - 0.004, top - 0.002, gz0, x + 0.004, top + 0.001, gz1, dk);
      B.box(mWood, gx0, top - 0.12, gz1 - 0.04, gx1, top - 0.06, gz1, dk);
      for (const x of [gx0 + 0.04, gx1 - 0.04]) for (const z of [gz0 + 0.04, gz1 - 0.04]) B.box(mWood, x - 0.035, 0, z - 0.035, x + 0.035, top - 0.06, z + 0.035, dk);
      B.rod(mWood, V(gx0 + 0.05, 0.12, gz1 - 0.04), V(gx1 - 0.05, top - 0.14, gz1 - 0.04), 0.018, 8, dk);
      // the back rail (posts + two rails) + the side rails
      for (const x of [gx0 + 0.03, g0[0], gx1 - 0.03]) B.box(mWood, x - 0.025, top, gz0, x + 0.025, top + 0.8, gz0 + 0.05, wd);
      for (const y of [top + 0.42, top + 0.78]) B.box(mWood, gx0, y, gz0, gx1, y + 0.045, gz0 + 0.05, wd);
      for (const x of [gx0 + 0.03, gx1 - 0.03]) { B.box(mWood, x - 0.025, top, gz1 - 0.05, x + 0.025, top + 0.8, gz1, wd); B.box(mWood, x - 0.025, top + 0.78, gz0, x + 0.025, top + 0.825, gz1, wd); }
      // the ladder (right side, leaning on the deck edge)
      const lz0 = gz0 + 0.05, lz1 = gz1 - 0.05, xb = gx1 + 0.42, xt = gx1 + 0.02;
      for (const z of [lz0, lz1]) B.rod(mWood, V(xb, 0, z), V(xt, top + 0.12, z), 0.02, 8, wd);
      for (let k = 1; k <= 4; k++) { const u = k / 5, x = xb + (xt - xb) * u, y = (top + 0.12) * u; B.rod(mWood, V(x, y, lz0), V(x, y, lz1), 0.014, 8, dk); }
      // a coil of spare string + a little reel on the deck (left end, clear of the puppeteer's feet)
      B.torus(mRope, 0.07, 0.012, TRS(gx0 + 0.18, top + 0.014, gz0 + 0.14, 0, Math.PI / 2), "#fff4dc");
      B.torus(mRope, 0.055, 0.012, TRS(gx0 + 0.18, top + 0.034, gz0 + 0.14, 0, Math.PI / 2), "#fff4dc");
      B.cyl(mWood, 0.04, 0.04, 0.07, 14, TRS(gx0 + 0.36, top + 0.035, gz0 + 0.12, 0, 0, Math.PI / 2), "#e0303a");
    }
    // ================================================== THEATRE DRESSING (back wall, below the eyes)
    {
      // screen-right: THE FLY RAIL (a wooden rail with belaying pins) + ropes running up to the beams
      const fx0 = 1.0, fx1 = 1.95, fy = 1.25, z = BZ + 0.08;
      if (!corner((fx0 + fx1) / 2, fy, z, 0.6)) {
        B.box(mWood, fx0, fy - 0.05, BZ, fx1, fy + 0.05, z + 0.04, "#8a5a32");
        for (const x of [fx0 + 0.05, fx1 - 0.05]) B.box(mWood, x - 0.03, fy - 0.3, BZ, x + 0.03, fy + 0.05, z, "#6a4422");
        for (let k = 0; k < 5; k++) {
          const x = fx0 + 0.15 + k * 0.165;
          B.rod(mWood, V(x, fy - 0.12, z + 0.03), V(x, fy + 0.14, z + 0.03), 0.012, 8, "#d8a870");
          B.rod(mRope, V(x, fy + 0.04, z + 0.05), V(x - 0.05 + 0.02 * k, 3.06, BZ + 0.1), 0.011, 6, "#e8d0a0");
          B.torus(mRope, 0.045, 0.011, TRS(x, fy - 0.1, z + 0.06, 0, 0, 0, [1, 1.6, 1]), "#e8d0a0");
        }
      }
      // screen-left: a rope from the beam down to a canvas SANDBAG (with a tied neck)
      const sx = -1.75, sz = -1.55, sy = 1.15;
      if (!corner(sx, 2.2, sz, 0.3)) {
        B.rod(mRope, V(sx, 3.06, sz), V(sx, sy + 0.25, sz), 0.012, 6, "#e8d0a0");
        B.lathe(mFab, [[0, 0], [0.11, 0.02], [0.14, 0.1], [0.12, 0.2], [0.04, 0.26], [0.03, 0.3], [0, 0.3]], TRS(sx, sy - 0.05, sz), 18, "#d8c49a");
        B.torus(mRope, 0.035, 0.01, TRS(sx, sy + 0.21, sz, 0, Math.PI / 2), "#a8743a");
        B.box(mWood, sx - 0.06, 1.0, BZ, sx + 0.06, 1.04, BZ + 0.05, "#8a5a32");
      }
    }
    // ================================================== THE HANGING BULB: ceiling rose, cord, brass socket, glass bulb (lit: lightfx glows it)
    {
      const [bx, by, bz] = H.bulb;
      B.cyl(mWood, 0.07, 0.08, 0.03, 20, TRS(bx, CEIL - 0.015, bz), "#d8a870");
      B.rod(mRope, V(bx, CEIL - 0.03, bz), V(bx, by + 0.12, bz), 0.006, 6, "#4a2a3a");
      B.cyl(mMetal, 0.026, 0.03, 0.07, 14, TRS(bx, by + 0.09, bz), "#d8a83a");
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3), fog: false }));
      glass.scale.set(1, 1.15, 1); glass.position.set(bx, by, bz); glass.layers.set(NOINK); R.add(glass);
    }
    // ================================================== OUTSIDE THE EYES: two gold clouds in the sky (the world sky + sun show round them)
    {
      const cl: [number, number, number][] = [[276, 17, 260], [255, 14, 300]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 1500;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.5 + Math.sin(e) * d, 2.7 + Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([2], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(721 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(cp); m.lookAt(0, cp.y, 2.7); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      });
    }
    // ---- THE LOW SUN through the right eye: a hot cartoon disc (depth-tested: the wall + rims hide it) ----
    {
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.25, 1.15, 1.05), transparent: true, depthWrite: false, fog: false }));
      disc.position.copy(BRAIN_SUN_P); disc.lookAt(SUN_CAM); disc.scale.setScalar(2 * 300 * Math.tan(THREE.MathUtils.degToRad(5.6)));
      disc.layers.set(NOINK); disc.renderOrder = 2; disc.frustumCulled = false; R.add(disc);
    }
    B.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
