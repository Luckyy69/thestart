// OWNER: agent a (sets). THE NOSE HQ (local to NOSE; shot 2: look "hq"). A cosy PINK cartoon CAVE newsroom inside BEAN's nose, lit by the
// WORLD rig (two-tone + the shadow map: the low sun HQ_SUN 272 / 14 pours in ONLY through the two nostril windows).
//   SHELL: a soft rosy floor, soft gently BUMPY rose walls (a friendly cave: never fleshy, nothing wet) that curve into a COVED vaulted
//     ceiling, baked AO (violet shade pooling in the corners), a front wall behind every camera.
//   THE TWO NOSTRIL WINDOWS (back wall, NOSTRIL_C, NOSTRIL_W x NOSTRIL_H ovals): cut clean, each with a short rosy tunnel through the wall
//     (body's sky planes sit >= 0.3 m behind HQ_BACK_Z), a THICK ROUNDED RIM round each + the septum ridge between: two nostrils, side by side.
//   THE NEWSROOM: a curved quilted plum BACKDROP behind the reporter with a warm glowing top rail (the "soft-glow backdrop"), a round rug
//     under the desk, a coat stand (trench coat + a fedora), a studio lamp on a tripod (unlit housing), a cable snaking off the desk, a framed
//     flower photo + a round wall clock (ticks only). No words, no numbers.
// The watermark corner (inWatermarkOf([2]) incl. the glide) = plain cave wall. Keep clear: the desk + everything on it (body's), the
// reporter (seated), WISP_PATH.
import * as THREE from "three";
import { NOSE } from "./story";
import { NOSED, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, rep2, vn } from "./sets_mat";
import { rugTex } from "./sets_ghkit";
import { NOINK } from "../bridge/ink";
import { surf, ellRing } from "./sets_smkit";
import * as T from "./sets_smtex";

const H = NOSED;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil;
const TOP = 2.5, COVE = CEIL - TOP;          // the walls rise straight to TOP, then curve into the vault
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(NOSE[0] + x, NOSE[1] + y, NOSE[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2], W(x, y, z), rad);
const AO = C("#9a6ab8"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0); add(X1 - p.x); add(p.z - BZ, 0.45, 0.42); add(FZ - p.z);
  if (p.y > TOP - 0.3) k = 1 - (1 - k) * (1 - 0.18 * Math.min(1, (p.y - TOP + 0.3) / 1.2));
  return WHITE.clone().lerp(AO, Math.min(0.8, k * 0.95));
};
/** the soft cave bumps (metres, into the room), faded out at the surface's edges so the corners close */
const bumps = (u0: number, u1: number, v0: number, v1: number, amp: number) => (u: number, v: number) => {
  const e = Math.min(1, (u - u0) / 0.35, (u1 - u) / 0.35, (v - v0) / 0.35, (v1 - v) / 0.35);
  return amp * Math.max(0, e) * (vn(u * 1.6 + 3.1, v * 1.6) * 0.7 + vn(u * 3.7, v * 3.7 + 9) * 0.3);
};

export class HqShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...NOSE);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const mWall = hm("smqWall", { map: rep2(T.caveTex(), 1 / 1.2, 1 / 1.2), vertexColors: true });
    const mFloor = hm("smqFloor", { map: rep2(T.caveFloorTex(), 1 / 1.5, 1 / 1.5), vertexColors: true });
    const mRim = hm("smqRim", { vertexColors: true });
    const mTun = hm("smqTunnel", { map: rep2(T.caveTex(), 1 / 1.2, 1 / 1.2), vertexColors: true, side: THREE.DoubleSide });
    const mWood = hm("smqWood", { vertexColors: true }), mMetal = hm("smqMetal", { vertexColors: true }), mFab = hm("smqFab", { vertexColors: true, side: THREE.DoubleSide });
    // ================================================== SHELL
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    // the side + front walls (bumpy), straight to TOP
    B.add(surf(V(X0, 0, 0), V(0, 0, -1), Y, -FZ, -BZ, 0, TOP, [], 0.12, ao, bumps(-FZ, -BZ, 0, TOP, 0.07)), mWall);
    B.add(surf(V(X1, 0, 0), Z, Y, BZ, FZ, 0, TOP, [], 0.12, ao, bumps(BZ, FZ, 0, TOP, 0.07)), mWall);
    B.add(surf(V(0, 0, FZ), V(-1, 0, 0), Y, -X1, -X0, 0, TOP, [], 0.2, ao), mWall);
    // the back wall: a bumpy grid round a flat panel that carries the two oval nostril holes
    const [NA, NB] = H.nostrils, nw = H.nostrilW / 2, nh = H.nostrilH / 2;
    const P = { u0: NA[0] - nw - 0.32, u1: NB[0] + nw + 0.32, v0: NA[1] - nh - 0.28, v1: NA[1] + nh + 0.3 };
    B.add(surf(V(0, 0, BZ), X, Y, X0, X1, 0, TOP, [[P.u0, P.u1, P.v0, P.v1]], 0.12, ao, (u, v) => {
      const dOut = Math.hypot(Math.max(P.u0 - u, u - P.u1, 0), Math.max(P.v0 - v, v - P.v1, 0));
      return bumps(X0, X1, 0, TOP, 0.07)(u, v) * Math.min(1, dOut / 0.3);
    }), mWall);
    const holes = [NA, NB].map((c) => ellPts(c[0], c[1], nw, nh, 64));
    B.add(shapeWall(rectPts(P.u0, P.u1, P.v0, P.v1), holes, (u, v) => V(u, v, BZ)), mWall, undefined, "#fbf6fb");
    // the nostril tunnels (a short rosy sleeve through the wall) + the thick rims
    for (const c of [NA, NB]) {
      const a = ellPts(c[0], c[1], nw, nh, 48), b = ellPts(c[0], c[1], nw * 0.97, nh * 0.97, 48);
      B.add(funnel(a, b, 0, -0.26, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#e8a0b8");
      B.add(ellRing(nw + 0.035, nh + 0.035, 0.075, 72, 14), mRim, TRS(c[0], c[1], BZ + 0.02), "#f08aa0");
    }
    // the septum ridge between the two rims (a soft rounded column)
    B.rbox(mRim, 0.12, H.nostrilH * 0.92, 0.1, 0.05, TRS(0, NA[1], BZ + 0.03), "#f4a2b2");
    // the COVED vault (the walls curve into the ceiling)
    {
      const yc = (x: number, z: number) => { const d = Math.min(x - X0, X1 - x, z - BZ, FZ - z); if (d >= COVE) return CEIL; const q = COVE - d; return TOP + Math.sqrt(Math.max(0, COVE * COVE - q * q)); };
      B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.1, ao, (u, v) => CEIL - yc(u, v)), mWall);
    }
    // ================================================== THE NEWS BACKDROP: a curved quilted plum panel + its warm glowing top rail
    {
      const rad = 1.6, cz = -0.15, hgt = 0.95, th0 = Math.PI - 1.05, th = 2.1;   // the arc spans x ~ +-1.39, z -1.75 at the middle
      const g = new THREE.CylinderGeometry(rad, rad, hgt, 64, 1, true, th0, th);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * rad * th, uv.getY(i) * hgt);
      B.add(g, hm("smqQuilt", { map: rep2(T.quiltTex(), 2, 2), side: THREE.DoubleSide }), TRS(0, hgt / 2, cz), "#ffffff");
      const pts: THREE.Vector3[] = []; for (let i = 0; i <= 48; i++) { const t = th0 + (th * i) / 48; pts.push(V(Math.sin(t) * rad, hgt + 0.02, cz + Math.cos(t) * rad)); }
      B.tube(mWood, pts, 0.035, 96, "#5a2a5a", 8);
      const glow = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => p.clone().add(V(0, 0.045, 0)))), 96, 0.022, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.15, 1.25), fog: false }));
      glow.layers.set(NOINK); glow.frustumCulled = false; R.add(glow);
      // the plinth + the end caps
      const ptsB: THREE.Vector3[] = []; for (let i = 0; i <= 48; i++) { const t = th0 + (th * i) / 48; ptsB.push(V(Math.sin(t) * (rad - 0.01), 0.05, cz + Math.cos(t) * (rad - 0.01))); }
      B.tube(mWood, ptsB, 0.05, 96, "#4a2048", 8);
      for (const t of [th0, th0 + th]) B.cyl(mWood, 0.05, 0.05, hgt + 0.06, 16, TRS(Math.sin(t) * rad, (hgt + 0.06) / 2, cz + Math.cos(t) * rad), "#5a2a5a");
    }
    // ================================================== THE ROUND RUG under the desk
    {
      const m = new THREE.Mesh(new THREE.CircleGeometry(1.35, 64).rotateX(-Math.PI / 2), hm("smqRug", { map: rugTex("smHqRug", [[512, "#5a2a6a"], [470, "#ffd23a"], [440, "#8a4a9a"], [300, "#e06a9a"], [180, "#ffd8e8"]], [372, "#ffd23a", 28]), transparent: true, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      m.scale.set(1.25, 1, 0.85); m.position.set(0, 0.006, -0.85); m.receiveShadow = true; m.frustumCulled = false; R.add(m);
    }
    // ================================================== THE COAT STAND (screen-left, back): a trench coat + a fedora
    {
      const x = -1.5, z = -1.45;
      if (!corner(x, 1.2, z, 0.5)) {
        B.cyl(mWood, 0.02, 0.025, 1.85, 10, TRS(x, 0.925, z), "#6a3a2a");
        for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; B.rod(mWood, V(x, 0.18, z), V(x + 0.24 * Math.cos(a), 0.01, z + 0.24 * Math.sin(a)), 0.016, 6, "#6a3a2a"); }
        for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; B.rod(mWood, V(x, 1.72, z), V(x + 0.12 * Math.cos(a), 1.8, z + 0.12 * Math.sin(a)), 0.012, 6, "#6a3a2a"); }
        B.sph(mWood, TRS(x, 1.87, z, 0, 0, 0, 0.035), 10, "#d8a83a");
        B.lathe(mFab, [[0, 0], [0.09, -0.04], [0.16, -0.25], [0.18, -0.7], [0.2, -1.02], [0, -1.02]], TRS(x + 0.07, 1.76, z + 0.06, 0, 0, 0, [1, 1, 0.7]), 18, "#c8a070");
        B.box(mFab, x + 0.02, 1.35, z + 0.14, x + 0.12, 1.39, z + 0.17, "#8a6a4a");
        B.cyl(mFab, 0.1, 0.12, 0.1, 18, TRS(x - 0.02, 1.9, z - 0.02, 0, 0.12), "#3a2a3a"); B.cyl(mFab, 0.2, 0.2, 0.015, 24, TRS(x - 0.02, 1.85, z - 0.02, 0, 0.12), "#3a2a3a");
        B.cyl(mFab, 0.102, 0.102, 0.025, 18, TRS(x - 0.02, 1.875, z - 0.02, 0, 0.12), "#e0303a");
      }
    }
    // ================================================== THE STUDIO LAMP (screen-right, back): a tripod + a round housing aimed at the desk
    {
      const x = 1.5, z = -1.3, y = 1.75;
      if (!corner(x, y, z, 0.4)) {
        for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.3; B.rod(mMetal, V(x, 0.7, z), V(x + 0.32 * Math.cos(a), 0, z + 0.32 * Math.sin(a)), 0.014, 6, "#3a3a4a"); }
        B.rod(mMetal, V(x, 0.7, z), V(x, y, z), 0.018, 8, "#4a4a5a");
        const yaw = Math.atan2(-x, 0.6 - z);
        B.cyl(mMetal, 0.17, 0.2, 0.3, 24, TRS(x, y + 0.05, z, yaw, Math.PI / 2 - 0.25), "#2e2a3a");
        B.cyl(hm("smqLens", { vertexColors: true }), 0.15, 0.15, 0.01, 24, MMq(TRS(x, y + 0.05, z, yaw, Math.PI / 2 - 0.25), TRS(0, 0.155, 0)), "#f4e8d8");
        for (const s of [-1, 1]) B.box(mMetal, -0.004, -0.14, -0.01, 0.004, 0.14, 0.2, "#3a3a4a", MMq(TRS(x, y + 0.05, z, yaw), TRS(s * 0.205, 0, 0.0)));
      }
      // the cable from the desk to the lamp (on the floor)
      B.tube(hm("smqCable", { vertexColors: true }), [V(0.55, 0.012, -0.95), V(0.9, 0.012, -1.25), V(1.2, 0.012, -1.05), V(1.4, 0.012, -1.35), V(x, 0.02, z), V(x, 0.6, z)], 0.012, 60, "#2a2232", 6);
    }
    // ================================================== WALL DRESSING: a framed flower photo + a round clock (ticks only)
    {
      const fx = 1.55, fy = 1.75;
      if (!corner(fx, fy, BZ, 0.35)) {
        B.box(mWood, fx - 0.2, fy - 0.25, BZ + 0.01, fx + 0.2, fy + 0.25, BZ + 0.045, "#d8a83a");
        const art = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.42), hm("smqArt", { map: T.artTex(2) }));
        art.position.set(fx, fy, BZ + 0.047); art.receiveShadow = true; R.add(art);
      }
      const cx = -1.55, cy = 2.0;
      if (!corner(cx, cy, BZ, 0.3)) {
        B.cyl(mWood, 0.2, 0.2, 0.05, 40, TRS(cx, cy, BZ + 0.03, 0, Math.PI / 2), "#8a4a9a");
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.17, 48), hm("smqClock", { map: T.clockTex(), transparent: true, alphaTest: 0.5 }));
        face.position.set(cx, cy, BZ + 0.057); face.receiveShadow = true; R.add(face);
      }
    }
    B.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell (the window skies are body's) */ }
}
const MMq = (a: THREE.Matrix4, b: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b);
