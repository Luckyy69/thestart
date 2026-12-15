// OWNER: agent a (sets). THE LAB (local to LAB; shot 3: look "lab"). A BRIGHT, CLEAN cartoon RESEARCH LAB lit by the WORLD rig (two-tone + the
// shadow map: the low sun LAB_SUN 255 / 7 shines in through the two tall back windows) + lightfx (long warm floor beams, haze + motes, the
// ceiling panels' soft glow, the wall lamp, the bar meter's red glow):
//   SHELL: soft mint plaster walls over a deeper mint DADO (a white rail at sill height), pale floor tiles (labTileTex) with baked cool AO in
//     the corners, a white ceiling with soft PANEL LIGHTS (self-lit: visible practicals in C3row), a white skirting, the front wall behind
//     every camera (closed: never a floating box set).
//   THE TALL WINDOWS (LAB_WIN_C, LAB_WIN_W x LAB_WIN_H): white frames + a cross of mullions, deep sills; OUTSIDE: a warm golden-hour sky card,
//     hazy tree-tops + roofs, THE LOW SUN painted high in the RIGHT window (as seen from C3row, clear of the far tester's head: a visible
//     source).
//   A round frosted WALL LAMP on the back wall between the card easel + the bar (LAB_LAMP: a warm practical in C3cards + C3row).
//   White lab BENCHES (cabinets + a pale counter) along both side walls (props dress them with round flasks).
// Kept PLAIN: the back wall round the bar meter + its plate (body's), the scientist (+ 0.4 m), the card easel, the testers' stools + button
// pedestals, the watermark corner (inWatermarkLab: every lab camera, glides included).
import * as THREE from "three";
import { LAB, SHOTS, camAt } from "./story";
import { LABD, inWatermarkLab } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_stkit";
import { labTileTex, mintTex, sunTex } from "./sets_sttex";

const H = LABD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CE = H.ceil, WT = H.wallT;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(LAB[0] + x, LAB[1] + y, LAB[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkLab(W(x, y, z), rad);
/** the dado rail height (= the window sills) */
const DADO = H.labWin[0][1] - H.labWinH / 2;
/** the round frosted WALL LAMP's bulb centre (local; lightfx glows it) */
export const LAB_LAMP: [number, number, number] = [-0.28, 2.15, BZ + 0.12];
/** the ceiling PANEL LIGHTS' centres (local; 1.0 x 0.5 m; lightfx glows the kept ones) */
export const LAB_PANELS: [number, number, number][] = [];
/** the lab cameras' mean eye (local) + THE PAINTED SUN placed high in the right window as seen from it */
const EYE0 = (() => {
  const s = SHOTS[2], v = new THREE.Vector3(); let n = 0;
  for (let f = 404; f < s.b; f += 6) { const c = camAt(3, f); v.add(new THREE.Vector3(c.pos[0] - LAB[0], c.pos[1] - LAB[1], c.pos[2] - LAB[2])); n++; }
  return n ? v.multiplyScalar(1 / n) : new THREE.Vector3(0.55, 1.5, 2.7);
})();
const SUN_WIN = new THREE.Vector3(H.labWin[1][0] - 0.12, H.labWin[1][1] + 0.62, BZ - WT);
export const LAB_SUN_D = 30;
export const LAB_SUN_P = SUN_WIN.clone().sub(EYE0).normalize().multiplyScalar(LAB_SUN_D).add(EYE0);
const LAB_SKY = { c: ["#ffd0a0", "#ffdcb0", "#f4e4d4", "#c8def0", "#88b0e8"], e: [-2, 3.5, 10, 24, 55] };
const skyAt = (el: number) => {
  const { c, e } = LAB_SKY;
  if (el <= e[0]) return C(c[0]);
  for (let i = 0; i < e.length - 1; i++) if (el <= e[i + 1]) return C(c[i]).lerp(C(c[i + 1]), (el - e[i]) / (e[i + 1] - e[i]));
  return C(c[c.length - 1]);
};
const AO = C("#6a8aa0"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.5, a = 0.45) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.35, 0.35); add(p.x - X0, 0.5, 0.35); add(X1 - p.x, 0.5, 0.35); add(p.z - BZ, 0.45, 0.3); add(FZ - p.z, 0.5, 0.3); add(CE - p.y, 0.4, 0.25);
  return WHITE.clone().lerp(AO, Math.min(0.5, k * 0.75));
};

export class LabShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...LAB);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const mFloor = hm("stlFloor", { map: rep2(labTileTex(), 1 / 1.2, 1 / 1.2), vertexColors: true });
    const mWall = hm("stlWall", { map: rep2(mintTex(), 0.5, 0.5), vertexColors: true }), mPaint = hm("stlPaint", { vertexColors: true });
    const mGloss = hp("stlGloss", { vertexColors: true, shininess: 60 }), mShell = hm("stlShell", { vertexColors: true });
    // ================================================== FLOOR + CEILING
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.25, ao), mFloor);
    B.add(surf(V(0, CE, 0), X, Z, X0, X1, BZ, FZ, [], 0.3, (p) => ao(p).multiply(C("#fbfbf8"))), mPaint);
    // ================================================== WALLS: a deeper mint dado below the rail, soft mint above (holes = the tall windows)
    const [WA, WB] = H.labWin, ww = H.labWinW, wy0 = WA[1] - H.labWinH / 2, wy1 = WA[1] + H.labWinH / 2;
    const wallSet = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const dado = (p: THREE.Vector3) => ao(p).multiply(p.y < DADO ? C("#8cc4b4") : C("#ffffff"));
      B.add(surf(o, U, Y, u0, u1, 0, CE, holes, 0.2, dado), mWall);
    };
    const holes: [number, number, number, number][] = [WA, WB].map((c) => [c[0] - ww / 2, c[0] + ww / 2, wy0, wy1]);
    wallSet(V(0, 0, BZ), X, X0, X1, holes);
    wallSet(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wallSet(V(X1, 0, 0), Z, BZ, FZ);
    wallSet(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // the white dado rail + skirting round the room (broken at the windows: the sills carry on the line)
    const rail = (y: number, h: number, d: number, col: string) => {
      const xs = [X0, WA[0] - ww / 2 - 0.08, WA[0] + ww / 2 + 0.08, WB[0] - ww / 2 - 0.08, WB[0] + ww / 2 + 0.08, X1];
      for (let i = 0; i < xs.length - 1; i += 2) B.box(mGloss, xs[i], y, BZ, xs[i + 1], y + h, BZ + d, col);
      B.box(mGloss, X0, y, BZ, X0 + d, y + h, FZ, col); B.box(mGloss, X1 - d, y, BZ, X1, y + h, FZ, col); B.box(mGloss, X0, y, FZ - d, X1, y + h, FZ, col);
    };
    rail(DADO - 0.03, 0.06, 0.03, "#fbfbf6"); rail(0, 0.1, 0.025, "#f4f6f2");
    // the outer shell (closed for the sun's shadow map: the back face is cut by the window holes)
    B.add(surf(V(0, 0, BZ - WT), V(-1, 0, 0), Y, -X1 - WT, -X0 + WT, -0.2, CE + 0.2, holes.map((h) => [-h[1], -h[0], h[2], h[3]] as [number, number, number, number]), 1, () => C("#c8d8d0")), mShell);
    B.box(mShell, X0 - WT, -0.2, BZ - WT, X0 - 0.003, CE + 0.2, FZ + WT, "#c8d8d0"); B.box(mShell, X1 + 0.003, -0.2, BZ - WT, X1 + WT, CE + 0.2, FZ + WT, "#c8d8d0");
    B.box(mShell, X0 - WT, -0.2, FZ + 0.003, X1 + WT, CE + 0.2, FZ + WT, "#c8d8d0"); B.box(mShell, X0 - WT, CE + 0.003, BZ - WT, X1 + WT, CE + 0.2, FZ + WT, "#c8d8d0");
    B.box(mShell, X0 - WT, -0.2, BZ - WT, X1 + WT, -0.003, FZ + WT, "#a8b8b0");
    // ================================================== THE TALL WINDOWS: white frames, a cross of mullions, deep sills, reveals
    for (const c of [WA, WB]) {
      const x0 = c[0] - ww / 2, x1 = c[0] + ww / 2, f = 0.07, col = "#fbfbf6";
      B.box(mGloss, x0 - f, wy1, BZ, x1 + f, wy1 + f, BZ + 0.04, col);
      for (const x of [x0 - f, x1]) B.box(mGloss, x, wy0, BZ, x + f, wy1 + f, BZ + 0.04, col);
      B.box(mGloss, x0 - f - 0.05, wy0 - 0.05, BZ, x1 + f + 0.05, wy0 + 0.01, BZ + 0.16, col);                                   // the deep sill
      B.box(mPaint, x0, wy0, BZ - WT, x0 + 0.004, wy1, BZ, "#e8f0ec"); B.box(mPaint, x1 - 0.004, wy0, BZ - WT, x1, wy1, BZ, "#e8f0ec");     // reveals
      B.box(mPaint, x0, wy1 - 0.004, BZ - WT, x1, wy1, BZ, "#e8f0ec"); B.box(mPaint, x0, wy0, BZ - WT, x1, wy0 + 0.004, BZ, "#e8f0ec");
      const mz = BZ - WT * 0.5;
      B.box(mGloss, c[0] - 0.022, wy0, mz - 0.02, c[0] + 0.022, wy1, mz + 0.02, col);
      for (const y of [wy0 + H.labWinH * 0.36, wy0 + H.labWinH * 0.7]) B.box(mGloss, x0, y - 0.022, mz - 0.02, x1, y + 0.022, mz + 0.02, col);
      B.box(mGloss, x0, wy0, mz - 0.02, x1, wy0 + 0.04, mz + 0.02, col); B.box(mGloss, x0, wy1 - 0.04, mz - 0.02, x1, wy1, mz + 0.02, col);
    }
    // ================================================== THE CEILING PANEL LIGHTS (self-lit soft panels in white frames; none in the corner)
    {
      const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.55, 1.42), fog: false });
      for (const z of [-1.7, 0.4, 2.5]) for (const x of [-1.7, 0.5, 2.1]) {
        if (corner(x, CE, z, 0.6)) continue;
        LAB_PANELS.push([x, CE - 0.02, z]);
        B.box(mGloss, x - 0.56, CE - 0.04, z - 0.31, x + 0.56, CE, z + 0.31, "#f4f6f2");
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5), glow); m.rotation.x = Math.PI / 2; m.position.set(x, CE - 0.045, z); m.layers.set(NOINK); R.add(m);
      }
    }
    // ================================================== THE ROUND FROSTED WALL LAMP (a brass-free white enamel bracket + an opal globe)
    if (!corner(LAB_LAMP[0], LAB_LAMP[1], LAB_LAMP[2], 0.2)) {
      const [lx, ly] = LAB_LAMP;
      B.cyl(mGloss, 0.07, 0.07, 0.03, 20, TRS(lx, ly - 0.02, BZ + 0.015, 0, Math.PI / 2), "#f4f6f2");
      B.tube(mGloss, [V(lx, ly - 0.02, BZ + 0.02), V(lx, ly - 0.06, BZ + 0.07), V(lx, ly - 0.05, LAB_LAMP[2] - 0.02)], 0.012, 8, "#e8ecea", 6);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.75, 1.3), fog: false }));
      globe.position.set(lx, ly, LAB_LAMP[2]); globe.layers.set(NOINK); R.add(globe);
      B.cyl(mGloss, 0.05, 0.06, 0.03, 16, TRS(lx, ly + 0.085, LAB_LAMP[2]), "#f4f6f2");
    }
    // ================================================== THE LAB BENCHES along both side walls (white cabinets, a pale counter, drawer lines)
    {
      const bench = (xa: number, xb: number, za: number, zb: number) => {
        const top = 0.92;
        B.box(mGloss, xa, 0.08, za, xb, top - 0.04, zb, "#fafaf6");
        B.box(mPaint, Math.min(xa, xb) + 0.02, 0, Math.min(za, zb) + 0.02, Math.max(xa, xb) - 0.02, 0.08, Math.max(za, zb) - 0.02, "#b8c8c4");
        B.box(mGloss, xa - 0.02, top - 0.04, za - 0.02, xb + 0.02, top, zb + 0.02, "#dfe8e6");
        const fx = Math.abs(xa - X0) < Math.abs(xb - X0) ? Math.max(xa, xb) : Math.min(xa, xb), s = fx > 0 ? -1 : 1;
        for (let z = Math.min(za, zb) + 0.55; z < Math.max(za, zb) - 0.2; z += 0.55) B.box(mPaint, fx - 0.003, 0.12, z - 0.004, fx + 0.004 * s, top - 0.08, z + 0.004, "#c8d4d0");
        for (let z = Math.min(za, zb) + 0.275; z < Math.max(za, zb); z += 0.55) B.box(mPaint, fx - 0.003, top - 0.2, z - 0.2, fx + 0.004 * s, top - 0.19, z + 0.2, "#c8d4d0");
      };
      bench(X0, X0 + 0.6, -0.4, 3.6);
      bench(X1 - 0.6, X1, -0.6, 3.6);
    }
    B.build(R, true);
    // ================================================== OUTSIDE: a golden sky card, hazy tree-tops + roofs, gold clouds, THE PAINTED SUN
    {
      const sz = -30, g = new THREE.PlaneGeometry(100, 50, 1, 50); g.translate(0, 20, sz);
      const p = g.getAttribute("position") as THREE.BufferAttribute, cl: number[] = [];
      for (let i = 0; i < p.count; i++) { const c = skyAt(Math.atan2(p.getY(i) - EYE0.y, EYE0.z - sz) * 57.3); cl.push(c.r, c.g, c.b); }
      g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      const sky = new THREE.Mesh(g, cornerGuard(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), 0.6)); sky.layers.set(NOINK); sky.renderOrder = -1; sky.frustumCulled = false; R.add(sky);
      const strip = (dist: number, col: string, base: number, amp: number, seed: number, bumpy: number) => {
        const pos: number[] = [], idx: number[] = []; let n = 0;
        for (let x = -40; x <= 40; x += 0.5) {
          const t = Math.sin(x * 0.35 + seed) * 0.5 + 0.5, k = Math.pow(Math.abs(Math.sin(x * bumpy + seed * 3)), 0.6);
          pos.push(x, -20, -dist, x, base + amp * (0.5 * t + 0.5 * k), -dist);
          if (n > 0) { const a = (n - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
          n++;
        }
        const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gg.setIndex(idx);
        const m = new THREE.Mesh(gg, cornerGuard(new THREE.MeshBasicMaterial({ color: C(col), fog: false, side: THREE.DoubleSide }), 0.6)); m.layers.set(NOINK); m.renderOrder = -0.6; m.frustumCulled = false; R.add(m);
      };
      strip(24, "#c8b0c8", -0.6, 1.4, 2, 0.9);
      strip(14, "#9ab08a", -1.6, 1.6, 5, 1.7);
      const cm = cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(977, CLOUD_GOLD), transparent: true, opacity: 0.7, depthWrite: false, fog: false }), 0, true);
      const cmesh = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), cm); cmesh.position.set(-10, 7, -29); cmesh.layers.set(NOINK); cmesh.renderOrder = -0.8; R.add(cmesh);
      const sunM = new THREE.MeshBasicMaterial({ map: sunTex(), color: new THREE.Color(1.25, 1.12, 1.02), transparent: true, depthWrite: false, fog: false });
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(sunM, 0, true));
      disc.position.copy(LAB_SUN_P); disc.lookAt(EYE0); disc.scale.setScalar(2 * LAB_SUN_D * Math.tan(THREE.MathUtils.degToRad(3.0)));
      disc.layers.set(NOINK); disc.renderOrder = -0.7; disc.frustumCulled = false; R.add(disc);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
