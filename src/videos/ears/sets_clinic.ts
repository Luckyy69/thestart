// OWNER: agent a (sets). THE CLINIC (local to CLINIC; shot 2, looks "clinicDim" -> "clinic" 226-232). A cosy, CLOSED, GENERIC cartoon
// doctor's room (friendly, never hospital-cold; no instruments on the walls). Lit by the WORLD rig (the key = THE EXAM LAMP's direction,
// screen-left + high: the shell does NOT block it, so the room reads warm once the lamp is on) + lightfx (the lamp's glow + pools, the
// window's dusk spill).
//   SHELL: a soft TEAL limewash above a cream tongue-and-groove DADO (to 0.9 m) with a flat cream chair rail, warm cream FLOOR tiles, a
//     warm-white ceiling + cove, cream skirting; baked soft AO; a dark outer shell (a closed room, never a floating box set).
//   THE ROUND RUG under the queue (a scalloped coral rim, mustard + cream rings).
//   THE EAR POSTER (EAR_POSTER_C): a cream card in a thin honey frame: ONE cute round cartoon C-ear in a peach circle + a dashed smaller ear
//     inside it (it grows) + two little stars. No text, no anatomy.
//   THE EVENING WINDOW (CL_WINDOW_C): a deep cream reveal, a cream frame + a cross of glazing bars, a sill with a small round plant; OUTSIDE
//     (NOINK, unlit, corner-guarded) a dusk sky (rose low -> periwinkle -> deep blue, a first star), lilac clouds, navy rooftops with a few
//     warm lit windows.
//   DRESSING: a framed STAR picture (screen-left wall area), a big round leafy plant in the screen-left corner, a flush round ceiling light
//     (off: the exam lamp is the cause).
//   Keep clear (props' + body's + cast's): THE CABINET + lamp + puck, THE DOCTOR + THE QUEUE + its exit path, THE TALLY COUNTER (tally),
//   the exam bench. The watermark corner (inWatermarkOf, shot 2 cameras) = plain wall / ceiling.
// Shot 2 has hard cuts both sides (t-based motion is fine; everything here is static).
import * as THREE from "three";
import { CLINIC, camAt, CL_WINDOW_C } from "./story";
import { CLD } from "./sets_layout";
import { Bat, TRS, V3, surf, hm, hp, rimMat, cornerGuard, inWatermarkOf, leafGeo, leafAt } from "./sets_eakit";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_eatex";

const H = CLD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil;
const DADO = 0.9, TH = 0.2;
const C = (h: string) => new THREE.Color(h);
const V2 = (x: number, y: number) => new THREE.Vector2(x, y);
const W = (x: number, y: number, z: number) => new THREE.Vector3(CLINIC[0] + x, CLINIC[1] + y, CLINIC[2] + z);
const WX0 = H.clWindow[0] - H.clWindowW / 2, WX1 = H.clWindow[0] + H.clWindowW / 2, WY0 = H.clWindow[1] - H.clWindowH / 2, WY1 = H.clWindow[1] + H.clWindowH / 2;
/** the evening window opening (local): [x0, x1, y0, y1, z] (lightfx: its dusk spill) */
export const CL_WIN_RECT = [WX0, WX1, WY0, WY1, BZ] as const;
/** THE RUG (local centre on the floor + radius) */
export const RUG = { x: 0.78, z: -0.95, r: 1.05 };
/** the view out: reference lens = C2queue (the shot that sees the window), LOCAL */
const REF = (() => { const c = camAt(2, 293).pos; return V3(c[0] - CLINIC[0], c[1] - CLINIC[1], c[2] - CLINIC[2]); })();
const grow = (d: number) => (REF.z - (BZ - d)) / (REF.z - BZ);
const behind = (u: number, v: number, d: number) => V3(WX0 + u * (WX1 - WX0), WY0 + v * (WY1 - WY0), BZ).sub(REF).multiplyScalar(grow(d)).add(REF);

const AO = C("#3a4a5a"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { k = 1 - (1 - k) * (1 - a * Math.exp(-Math.max(0, d) / s)); };
  add(p.y, 0.3, 0.3); add(p.x - X0, 0.5, 0.3); add(X1 - p.x, 0.5, 0.3); add(p.z - BZ, 0.45, 0.22); add(FZ - p.z, 0.6, 0.24); add(CEIL - p.y, 0.35, 0.24);
  return WHITE.clone().lerp(AO, Math.min(0.5, k * 0.75));
};

export class ClinicShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...CLINIC);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const mTeal = hm("eaClTeal", { map: T.repT(T.tealTex(), 1, 1), vertexColors: true });
    const mDado = hm("eaClDado", { map: T.repT(T.dadoTex(), 1, 1), vertexColors: true });
    const mFloor = hm("eaClFloor", { map: T.repT(T.clFloorTex(), 1 / 0.8, 1 / 0.8), vertexColors: true });
    const mCeil = hm("eaClCeil", { map: T.repT(T.ceilTex(), 1, 1), vertexColors: true });
    const mTrim = hm("eaClTrim", { vertexColors: true }), mShell = hm("eaClShell", { vertexColors: true }), mPaint = hm("eaClPaint", { vertexColors: true });
    const mWood = hp("eaClWood", { vertexColors: true, shininess: 30, specular: "#5a4030" });
    const mPot = hp("eaClPot", { vertexColors: true, shininess: 20, specular: "#604030" });
    const cream = "#fbf3e4";
    // ================================================== SHELL
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      B.add(surf(o, U, Y, u0, u1, 0, DADO, holes, 0.15, ao), mDado);
      B.add(surf(o, U, Y, u0, u1, DADO, CEIL, holes, 0.15, ao), mTeal);
    };
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.25, ao), mCeil);
    wall(V(0, 0, BZ), X, X0, X1, [[WX0, WX1, WY0, WY1]]);
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wall(V(X1, 0, 0), Z, BZ, FZ);
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // the flat cream chair rail on the dado top, skirting, ceiling cove (every wall)
    const rH = 0.045, rD = 0.022;
    B.box(mTrim, X0, DADO - rH / 2, BZ, X1, DADO + rH / 2, BZ + rD, cream); B.box(mTrim, X0, 0, BZ, X1, 0.1, BZ + 0.02, cream); B.box(mTrim, X0, CEIL - 0.1, BZ, X1, CEIL, BZ + 0.06, cream);
    for (const [x, s] of [[X0, 1], [X1, -1]] as [number, number][]) {
      B.box(mTrim, x, DADO - rH / 2, BZ, x + s * rD, DADO + rH / 2, FZ, cream);
      B.box(mTrim, x, 0, BZ, x + s * 0.02, 0.1, FZ, cream); B.box(mTrim, x, CEIL - 0.1, BZ, x + s * 0.06, CEIL, FZ, cream);
    }
    B.box(mTrim, X0, DADO - rH / 2, FZ - rD, X1, DADO + rH / 2, FZ, cream);
    B.box(mTrim, X0, 0, FZ - 0.02, X1, 0.1, FZ, cream); B.box(mTrim, X0, CEIL - 0.1, FZ - 0.06, X1, CEIL, FZ, cream);
    // the outer shell (dark; a closed room)
    const sh = "#24304a", BB = BZ - TH, T2 = 0.14;
    {
      const s = new THREE.Shape([V2(X0 - T2, -0.3), V2(X1 + T2, -0.3), V2(X1 + T2, CEIL + 0.3), V2(X0 - T2, CEIL + 0.3)]);
      s.holes.push(new THREE.Path([V2(WX0, WY0), V2(WX0, WY1), V2(WX1, WY1), V2(WX1, WY0)]));
      const g = new THREE.ShapeGeometry(s); g.translate(0, 0, BB); B.add(g, mShell, undefined, sh);
    }
    B.box(mShell, X0 - T2, -0.3, BB, X0 - 0.003, CEIL + 0.3, FZ + T2, sh); B.box(mShell, X1 + 0.003, -0.3, BB, X1 + T2, CEIL + 0.3, FZ + T2, sh);
    B.box(mShell, X0 - T2, -0.3, FZ + 0.003, X1 + T2, CEIL + 0.3, FZ + T2, sh);
    B.box(mShell, X0 - T2, CEIL + 0.005, BB, X1 + T2, CEIL + 0.3, FZ + T2, sh); B.box(mShell, X0 - T2, -0.3, BB, X1 + T2, -0.004, FZ + T2, sh);
    // ================================================== THE EVENING WINDOW: reveal, frame + cross bars, sill + a small round plant, casing
    {
      const rv = "#f0e6d4", fr = "#fbf6ec";
      B.box(mPaint, WX0, WY0 - 0.004, BB, WX1, WY0, BZ, rv); B.box(mPaint, WX0, WY1, BB, WX1, WY1 + 0.004, BZ, rv);
      B.box(mPaint, WX0 - 0.004, WY0, BB, WX0, WY1, BZ, rv); B.box(mPaint, WX1, WY0, BB, WX1 + 0.004, WY1, BZ, rv);
      const zs = BZ - TH * 0.55, bt = 0.05, f = 0.045;
      B.box(mTrim, WX0, WY0, zs - bt / 2, WX1, WY0 + f, zs + bt / 2, fr); B.box(mTrim, WX0, WY1 - f, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      B.box(mTrim, WX0, WY0, zs - bt / 2, WX0 + f, WY1, zs + bt / 2, fr); B.box(mTrim, WX1 - f, WY0, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      const xm = (WX0 + WX1) / 2, ym = WY0 + 0.58 * (WY1 - WY0);
      B.box(mTrim, xm - 0.016, WY0, zs - bt / 2, xm + 0.016, WY1, zs + bt / 2, fr); B.box(mTrim, WX0, ym - 0.016, zs - bt / 2, WX1, ym + 0.016, zs + bt / 2, fr);
      const ca = 0.065;
      B.box(mTrim, WX0 - ca, WY1, BZ, WX1 + ca, WY1 + ca, BZ + 0.025, cream);
      B.box(mTrim, WX0 - ca, WY0 - 0.1, BZ, WX0, WY1, BZ + 0.025, cream); B.box(mTrim, WX1, WY0 - 0.1, BZ, WX1 + ca, WY1, BZ + 0.025, cream);
      B.rbox(mTrim, H.clWindowW + 0.2, 0.045, 0.26, 0.014, TRS(xm, WY0 - 0.0225, BZ - 0.05), "#fff6e6");
      B.box(mTrim, WX0 - 0.02, WY0 - 0.11, BZ, WX1 + 0.02, WY0 - 0.045, BZ + 0.022, cream);
      // a small round plant pot on the sill (round leaves)
      const sx = WX0 + 0.11, sz = BZ + 0.03;
      B.lathe(mPot, [[0, 0], [0.045, 0], [0.055, 0.075], [0.058, 0.085], [0, 0.085]], TRS(sx, WY0, sz), 20, "#e8806a");
      const mLeaf = rimMat("eaClSucc", { vertexColors: true, rim: 0.6, trans: 0.3 });
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; B.sph(mLeaf, TRS(sx + Math.cos(a) * 0.032, WY0 + 0.11 + (i % 2) * 0.018, sz + Math.sin(a) * 0.032, a, 0, 0, [0.03, 0.022, 0.03]), 10, i % 2 ? "#6ab87a" : "#5aa86a"); }
      B.sph(mLeaf, TRS(sx, WY0 + 0.14, sz, 0, 0, 0, [0.03, 0.026, 0.03]), 10, "#7ac88a");
    }
    // ================================================== THE EAR POSTER + THE STAR PICTURE (painted, two-tone + a little self glow: they read)
    const art = (key: string, tex: THREE.Texture, w: number, h: number, x: number, y: number, frame: string) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), hm(key, { map: tex, emissive: new THREE.Color(0.16, 0.16, 0.16), emissiveMap: tex }));
      m.position.set(x, y, BZ + 0.034); m.receiveShadow = true; m.frustumCulled = false; R.add(m);
      B.rbox(mWood, w + 0.05, h + 0.05, 0.03, 0.01, TRS(x, y, BZ + 0.016), frame);
    };
    art("eaClPoster", T.clampT(T.posterTex()), 0.5, 0.66, H.earPoster[0], H.earPoster[1], "#e0a860");
    const sx = -1.72, sy = 1.78;
    if (!inWatermarkOf([2], W(sx, sy, BZ), 0.3)) art("eaClStarPic", T.clampT(T.starPicTex()), 0.32, 0.32, sx, sy, "#c8844a");
    // ================================================== DRESSING
    {
      // a flush round CEILING LIGHT (off; no cord)
      const lx = 0.3, lz = 0.6;
      if (!inWatermarkOf([2], W(lx, CEIL - 0.04, lz), 0.25)) {
        B.cyl(mTrim, 0.2, 0.2, 0.02, 28, TRS(lx, CEIL - 0.01, lz), "#f6ecda");
        B.add(new THREE.SphereGeometry(0.17, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mPaint, TRS(lx, CEIL - 0.02, lz, 0, 0, 0, [1, 0.4, 1]), "#fff8ee");
      }
      // a big round leafy PLANT in the screen-left corner (a solid terracotta pot; round-ended leaves, no sticks)
      const qx = X0 + 0.38, qz = BZ + 0.38;
      B.lathe(mPot, [[0, 0], [0.16, 0], [0.2, 0.4], [0.215, 0.42], [0.215, 0.45], [0, 0.45]], TRS(qx, 0, qz), 28, "#d06e42");
      const mL = rimMat("eaClLeaf", { vertexColors: true, side: THREE.DoubleSide, rim: 0.8, trans: 0.4 });
      const lg = leafGeo(0.46, 0.28, 10, 0.2, 0.16);
      for (let i = 0; i < 14; i++) {
        const q = Math.sin(i * 77.3) * 43758.5, h = q - Math.floor(q);
        const a = (i / 14) * Math.PI * 2 + h * 0.4, up = 0.6 + 0.4 * h;
        const dir = V(Math.cos(a) * (1 - up * 0.6), up, Math.sin(a) * (1 - up * 0.6)), base = V(qx + Math.cos(a) * 0.05, 0.48 + 0.06 * h, qz + Math.sin(a) * 0.05);
        B.add(lg, mL, leafAt(base, dir, V(Math.cos(a) * 0.2, 1, Math.sin(a) * 0.2 + 0.5), 0.9 + 0.35 * h), i % 3 === 0 ? "#4e9a5a" : i % 3 === 1 ? "#5aac64" : "#448a50");
      }
    }
    B.build(R, false);
    // ================================================== THE RUG (flat on the floor, receives the props' + cast's shadows)
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(RUG.r, 64), hm("eaClRug", { map: T.clampT(T.rugTex()), alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(RUG.x, 0.004, RUG.z); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    // ================================================== OUTSIDE (NOINK, unlit, faded inside the watermark corner)
    const card = (tex: THREE.Texture, w: number, h: number, c: THREE.Vector3, transparent: boolean, order: number) => {
      const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: T.clampT(tex), transparent, depthWrite: !transparent, fog: false }), 0.8, transparent);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.copy(c); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; R.add(m); return mat;
    };
    const SKY_D = 7.5, CLOUD_D = 6.4, ROOF_D = 2.4;
    card(T.duskSkyTex(), 2.4 * grow(SKY_D), 2.4 * grow(SKY_D), behind(0.5, 0.45, SKY_D), false, -3);
    card(T.cloudsTex("dusk"), 2.0 * grow(CLOUD_D), 1.0 * grow(CLOUD_D), behind(0.5, 0.72, CLOUD_D), true, 0);
    const rg = grow(ROOF_D), rw = 2.4 * rg, rh = rw * (T.ROOF_H / T.ROOF_W), ROW = T.ROOF_BASE / T.ROOF_H;
    card(T.roofsTex("dusk", 0.5), rw, rh, behind(0.5, -0.02, ROOF_D).add(V3(0, rh * (ROW - 0.5), 0)), true, 2);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(H.clWindowW - 0.08, H.clWindowH - 0.08), new THREE.MeshBasicMaterial({ map: T.glassTex(), transparent: true, depthWrite: false, fog: false, opacity: 0.3 }));
    glass.position.set((WX0 + WX1) / 2, (WY0 + WY1) / 2, BZ - TH * 0.55 + 0.03); glass.layers.set(NOINK); glass.renderOrder = 5; glass.frustumCulled = false; R.add(glass);
    void CL_WINDOW_C;
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* static */ }
}
