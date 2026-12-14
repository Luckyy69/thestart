// OWNER: agent a (sets). THE PARK (local to PARK; shots 1 + 2 + 4, look "golden" = THE LOOP). A leafy cartoon CITY PARK at golden hour that
// reaches the horizon (never a floating box set), lit by the WORLD rig (bridge two-tone + the world sun's shadow map: the cast, the props + the
// set agree; the low sun PARK_SUN 288 / 5 sits over the far trees = a BACKLIGHT: long shadows run toward the lens, the fronts are in blue shade):
//   THE LAWN: a soft mown lawn (grassHD + vertex-colour MOWN STRIPES, darker under the hedge: baked AO), daisies + clover tufts.
//   THE GRAVEL PATH along x (z PATH_Z0..PATH_Z1) with pale stone curbs; a gravel PAD under each bench (BEAN's feet are on gravel).
//   THE BENCHES: classic honey SLAT benches (4 seat slats, 3 back slats, a clean ROUND top rail at BACK_RAIL_Y / BACK_RAIL_Z), dark-green
//     cast-iron ends (curved legs, little paw feet, a flat ARMREST top at ARMREST_Y, 0.1 m wide: Brainy's stage on bench A's +x one).
//     BENCH A (BEAN), BENCH B (the stranger, turned BENCH_B_YAW), THE ROW BENCH (ROW_LEN, turned ROW_YAW).
//   A low clipped HEDGE behind the benches, flower beds at its foot (low: tulips), round PLANE TREES (dappled bark) framing the far side,
//     a far grove, the old-fashioned black LAMP POSTS (PARK_LAMPS: warm lanterns = visible practicals; lightfx glows them), a hazy far
//     SKYLINE + soft hills under the low sun.
//   THE SUN WINDOW: nothing tall on the sun line of any park camera (onSunLine: the trees, the skyline + the grove stay below ~2 deg there),
//     so THE SUN DISC sits whole in open sky (C1bench: between BEAN's and the stranger's heads).
// Keep clear: BEAN's card zone, the stranger + the row sitters, the ripple paths (nothing above the bench backs between the benches), the
// watermark corner (inWatermark: every park camera, glides included: no dressing there). Nothing moves (THE LOOP is trivially seamless).
import * as THREE from "three";
import { PARK, SHOTS, camAt } from "./story";
import { PARKD, inWatermark } from "./sets_layout";
import { Bat, TRS, V3, MM, boxM } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { grassHD, cloudHD, CLOUD_GOLD, rng } from "../bridge/paint";
import { Batch, addVeg, VegKind } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_itkit";
import { gravelTex, slatTex } from "./sets_ittex";

const D = PARKD, C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => new THREE.Vector3(PARK[0] + x, PARK[1] + y, PARK[2] + z);
const WM = (x: number, y: number, z: number, r: number) => inWatermark(WP(x, y, z), r);
const SB = THREE.MathUtils.degToRad(D.sunBearing), SDX = Math.cos(SB), SDZ = Math.sin(SB), SUN_EL = 5;
/** every park camera's eye (local), sampled through the shots (follows the cam pass) */
const EYES: THREE.Vector3[] = (() => {
  const out: THREE.Vector3[] = [];
  for (const id of [1, 2, 4]) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f < s.b; f += 12) { const c = camAt(id, f); out.push(new THREE.Vector3(c.pos[0] - PARK[0], c.pos[1] - PARK[1], c.pos[2] - PARK[2])); }
  }
  return out;
})();
/** true when a thing at (x, z) (half-width rad) with top y would poke into the sun disc of any park camera (bearing within ~5.5 deg, top
 *  above ~2 deg) */
const onSunLine = (x: number, z: number, top: number, rad = 0) => EYES.some((E) => {
  const dx = x - E.x, dz = z - E.z, d = Math.hypot(dx, dz);
  if (dx * SDX + dz * SDZ <= 0) return false;
  const lat = Math.abs(dx * SDZ - dz * SDX) - rad, a = Math.atan2(Math.max(0, lat), d) * 57.3;
  return a < 5.5 && Math.atan2(top - E.y, d) * 57.3 > SUN_EL - 3.0;
});
/** keep-out spots [x, z, radius]: the benches + their sitters, the lamps */
const KEEP: [number, number, number][] = [
  [D.benchA[0], D.benchA[2] - 0.25, 1.1], [D.benchB[0], D.benchB[2] - 0.25, 1.1], [D.stranger[0], D.stranger[2], 0.7],
  ...D.rowSeats.map((s) => [s[0], s[2], 0.75] as [number, number, number]), ...D.lamps.map((L) => [L[0], L[2], 0.35] as [number, number, number]),
];
const clear = (x: number, z: number, r = 0) => KEEP.every(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) > kr + r);

/** the lamp posts' LANTERN centre height + the lantern centres (world; lightfx glows them) */
export const LANTERN_Y = 2.92;
export const PARK_LANTERNS: THREE.Vector3[] = D.lamps.map((L) => WP(L[0], LANTERN_Y, L[2]));
/** a bench's frame: its seat front-centre on the ground (local to PARK), turned yaw about y (facing local +z) */
const benchM = (c: readonly number[], yaw: number) => TRS(c[0], c[1], c[2], yaw);
/** the row bench's seat front-centre: the middle sitter's hip pushed 0.2 m forward along the bench's facing */
const ROW_FRONT: [number, number, number] = [D.rowC[0] + 0.2 * Math.sin(D.rowYaw), 0, D.rowC[2] + 0.2 * Math.cos(D.rowYaw)];

export class ParkShell {
  root = new THREE.Group();
  constructor() {
    const G = new THREE.Group(); G.position.set(...PARK); this.root.add(G);
    const B = new Bat(), veg = new Batch(), V = V3, X = V(1, 0, 0), Zn = V(0, 0, -1);
    const r = rng(7171);
    const mPaint = hm("itpPaint", { vertexColors: true }), mStone = hm("itpStone", { vertexColors: true });
    const mGravel = hm("itpGravel", { map: rep2(gravelTex(), 1, 1), vertexColors: true });
    const mSlat = hm("itpSlat", { map: rep2(slatTex(), 1, 4), vertexColors: true }), mIron = hp("itpIron", { vertexColors: true, shininess: 28, specular: "#4a6a5a" });
    const HZ = -3.1;                                                                                   // the hedge line
    // ================================================== THE LAWN (mown stripes + baked AO under the hedge)
    {
      const stripe = (x: number) => { const s = Math.sin((x + 0.4) * Math.PI / 1.3); return 0.5 + 0.5 * Math.tanh(s * 3); };
      const col = (p: THREE.Vector3) => {
        const k = 0.9 + 0.12 * stripe(p.x - 0.35 * p.z);
        let ao = 1 - 0.3 * Math.exp(-Math.abs(p.z - HZ) / 0.7) * (p.x > -13.5 && p.x < 7.5 ? 1 : 0);
        ao = Math.max(0.5, ao);
        return C("#ffffff").multiplyScalar(k * ao).lerp(C("#7a86d8"), (1 - ao) * 0.4);
      };
      B.add(surf(V(0, 0, 0), X, Zn, -24, 16, -10, 16, [], 0.3, col), hm("itpLawn", { map: rep2(grassHD(), 0.25, 0.25), vertexColors: true }));
    }
    // the meadow beyond (to the far ridge): one big ground plane, hazy toward the horizon
    {
      const g = new THREE.PlaneGeometry(800, 800, 70, 70).rotateX(-Math.PI / 2).translate(0, -0.03, -380);
      const p = g.getAttribute("position") as THREE.BufferAttribute, cl: number[] = [];
      for (let i = 0; i < p.count; i++) {
        const z = p.getZ(i), far = Math.min(1, Math.max(0, (-z - 16) / 170));
        const c = C("#86bc4c").lerp(C("#c8c070"), far * 0.7).lerp(C("#e8b890"), far * far * 0.6);
        cl.push(c.r, c.g, c.b);
      }
      g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("itpMeadow", { map: rep2(grassHD(), 80, 80), vertexColors: true })); m.receiveShadow = true; m.frustumCulled = false; G.add(m);
    }
    // ================================================== THE GRAVEL PATH + stone curbs + a gravel PAD under each bench
    {
      const x0 = -24, x1 = 16;
      B.box(mGravel, x0, 0, D.pathZ0, x1, 0.012, D.pathZ1, "#ffffff");
      for (const z of [D.pathZ0, D.pathZ1]) B.box(mStone, x0, 0, z - 0.035, x1, 0.04, z + 0.035, "#e8e0d4");
      const pad = (M: THREE.Matrix4, len: number) => B.add(boxM(-len / 2 - 0.3, 0, -0.85, len / 2 + 0.3, 0.011, 0.3), mGravel, M, "#f4ece0");
      pad(benchM(D.benchA, 0), D.benchLen);
      pad(benchM(D.benchB, D.benchBYaw), D.benchLen);
      pad(benchM(ROW_FRONT, D.rowYaw), D.rowLen);
    }
    // ================================================== THE BENCHES
    const bench = (M: THREE.Matrix4, len: number) => {
      const P = (x: number, y: number, z: number) => V(x, y, z).applyMatrix4(M), L = (m: THREE.Matrix4) => MM(M, m);
      const sY = D.seatY, rz = D.backRailZ - D.benchA[2], ry = D.backRailY, aY = D.armrestY, sl = len - 0.02;
      // the seat slats (top at seatY) + the back slats + the round top rail
      for (let k = 0; k < 4; k++) { const z = -0.055 - k * 0.115; B.rbox(mSlat, sl, 0.036, 0.092, 0.012, L(TRS(0, sY - 0.018, z)), "#ffffff"); }
      for (let k = 0; k < 3; k++) { const y = 0.585 + k * 0.1, z = rz + 0.03 - (ry - y) * 0.06; B.rbox(mSlat, sl, 0.078, 0.03, 0.01, L(TRS(0, y, z, 0, -0.06)), "#f4ecde"); }
      B.cyl(mSlat, 0.034, 0.034, sl + 0.04, 16, L(TRS(0, ry - 0.005, rz, 0, 0, Math.PI / 2)), "#e8d8c4");
      // the cast-iron ends: a curved front leg up to the armrest scroll, a rear leg sweeping up to the top rail, a seat rail, the flat armrest, paws
      for (const s of [-1, 1]) {
        const x = s * (len / 2 - 0.02);
        B.tube(mIron, [P(x, 0.03, 0.0), P(x, 0.22, 0.03), P(x, 0.42, 0.0), P(x, aY - 0.06, -0.03)], 0.024, 16, "#2a4a3a", 8);
        B.tube(mIron, [P(x, 0.03, -0.5), P(x, 0.25, -0.47), P(x, 0.5, rz + 0.01), P(x, 0.75, rz - 0.01), P(x, ry - 0.01, rz)], 0.024, 20, "#2a4a3a", 8);
        B.tube(mIron, [P(x, sY - 0.05, 0.0), P(x, sY - 0.06, -0.25), P(x, sY - 0.05, -0.48)], 0.018, 10, "#2a4a3a", 8);
        B.tube(mIron, [P(x, sY - 0.04, -0.2), P(x, 0.53, -0.29), P(x, aY - 0.03, -0.36)], 0.014, 10, "#2a4a3a", 6);
        // the flat ARMREST top (0.1 m wide, top exactly at armrestY) + a scroll at its front
        B.rbox(mIron, 0.1, 0.03, 0.46, 0.012, L(TRS(x, aY - 0.015, -0.2)), "#2e5040");
        B.torus(mIron, 0.04, 0.014, L(TRS(x, aY - 0.045, 0.03, Math.PI / 2)), "#2e5040", Math.PI * 1.6);
        for (const z of [0.0, -0.5]) B.sph(mIron, L(TRS(x, 0.025, z + 0.01, 0, 0, 0, [0.04, 0.03, 0.05])), 10, "#2a4a3a");
      }
      // a slim stretcher under the seat
      B.rod(mIron, P(-len / 2 + 0.03, 0.12, -0.25), P(len / 2 - 0.03, 0.12, -0.25), 0.012, 6, "#2a4a3a");
    };
    bench(benchM(D.benchA, 0), D.benchLen);
    bench(benchM(D.benchB, D.benchBYaw), D.benchLen);
    bench(benchM(ROW_FRONT, D.rowYaw), D.rowLen);
    // ================================================== THE LAMP POSTS (black, old-fashioned; lantern glass = a visible warm practical)
    {
      const glass = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 1.05), fog: false });
      for (const Lp of D.lamps) {
        const [x, , z] = Lp, ly = LANTERN_Y;
        B.lathe(mIron, [[0, 0], [0.16, 0], [0.16, 0.06], [0.11, 0.1], [0.1, 0.32], [0.07, 0.38], [0.055, 0.42], [0, 0.42]], TRS(x, 0, z), 20, "#24242e");
        B.cyl(mIron, 0.038, 0.055, ly - 0.62, 14, TRS(x, 0.42 + (ly - 0.62) / 2, z), "#24242e");
        B.cyl(mIron, 0.065, 0.065, 0.05, 14, TRS(x, ly - 0.22, z), "#24242e");
        B.cyl(mIron, 0.12, 0.05, 0.08, 4, TRS(x, ly - 0.17, z, Math.PI / 4), "#24242e");
        for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2; B.rod(mIron, V(x + Math.cos(a) * 0.12, ly - 0.14, z + Math.sin(a) * 0.12), V(x + Math.cos(a) * 0.15, ly + 0.15, z + Math.sin(a) * 0.15), 0.011, 5, "#24242e"); }
        B.cyl(mIron, 0.05, 0.24, 0.16, 4, TRS(x, ly + 0.23, z, Math.PI / 4), "#24242e");
        B.sph(mIron, TRS(x, ly + 0.35, z, 0, 0, 0, 0.035), 10, "#24242e");
        const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.105, 0.28, 4, 1), glass);
        gl.position.set(x, ly + 0.01, z); gl.rotation.y = Math.PI / 4; gl.layers.set(NOINK); G.add(gl);
      }
    }
    // ================================================== THE HEDGE (behind the benches) + FLOWER BEDS at its foot (low)
    {
      for (let x = -12.5; x < 7.5; x += 3.3) if (!WM(x, 0.7, HZ, 1.7)) addVeg(veg, "hedge", x, 0, HZ, 0.78, 310 + x * 7, 0);
      const tul = ["#ff4a5a", "#ffd23a", "#ff8ac0", "#ffffff", "#ff7a3a", "#c86ad8"];
      const bed = (bx0: number, bx1: number, bz: number) => {
        B.box(mPaint, bx0, -0.02, bz - 0.28, bx1, 0.04, bz + 0.28, "#7a4a32");
        for (let i = 0; i < (bx1 - bx0) * 16; i++) {
          const x = bx0 + 0.08 + (bx1 - bx0 - 0.16) * r(), z = bz - 0.2 + 0.4 * r(), h = 0.22 + 0.18 * r(), c = tul[Math.floor(r() * tul.length)];
          if (!clear(x, z, 0.05)) continue;
          B.rod(mPaint, V(x, 0.03, z), V(x, h, z), 0.007, 5, "#3e8a3a");
          B.sph(mPaint, TRS(x, h + 0.025, z, 0, 0, 0, [0.035, 0.048, 0.035]), 10, c);
          if (i % 3 === 0) B.sph(mPaint, TRS(x + 0.035, 0.08, z, r() * 3, 0, 0.6, [0.045, 0.011, 0.022]), 6, "#4e9a3a");
        }
      };
      bed(-3.2, 0.6, HZ + 0.62); bed(2.9, 6.2, HZ + 0.62); bed(-10.5, -7.4, HZ + 0.62);
    }
    // ================================================== PLANE TREES (round painted canopies) + a far grove: nothing on the sun line, nothing in
    // the watermark corner, nothing over the benches
    {
      const trees: [number, number, number, VegKind][] = [
        [-2.4, -5.4, 6.4, "round"], [1.4, -6.6, 7.0, "fat"], [4.6, -5.2, 6.2, "round"], [-6.4, -5.0, 6.8, "fat"], [-10.2, -4.6, 7.0, "round"],
        [7.8, -6.6, 6.6, "round"], [-4.4, -8.8, 7.4, "round"], [3.2, -10.4, 7.6, "fat"], [10.4, -4.2, 6.2, "fat"], [-13.4, -6.2, 7.2, "round"],
        [-8.6, -9.4, 7.0, "fat"], [6.4, -12.6, 7.2, "round"], [-0.8, -12.4, 8.0, "round"], [12.6, -8.6, 7.0, "round"], [-15.5, -2.4, 6.6, "fat"],
        [9.0, -1.4, 5.8, "round"], [-1.2, -16.5, 7.6, "fat"], [8.8, -17.0, 7.8, "round"], [-9.6, -15.4, 7.4, "round"], [14.5, -14.0, 7.2, "fat"],
      ];
      trees.forEach(([x, z, h, k], i) => {
        if (!clear(x, z, 0.6) || onSunLine(x, z, h, 0.42 * h) || WM(x, h * 0.65, z, h * 0.45)) return;
        addVeg(veg, k, x, 0, z, h, 1200 + i * 31, 0);
      });
      for (let i = 0; i < 90; i++) {
        const x = -60 + i * 1.4 + (r() - 0.5) * 1.0, z = -28 - 14 * r(), h0 = 5 + 3 * r();
        let h = h0;
        if (onSunLine(x, z, h, 0.4 * h)) h = Math.min(h, 2.4);
        if (onSunLine(x, z, h, 0.4 * h) || WM(x, h * 0.6, z, h * 0.45)) continue;
        addVeg(veg, r() < 0.6 ? "round" : "fat", x, 0, z, h, 2000 + i, 2);
      }
    }
    // ================================================== THE FAR SKYLINE (hazy lavender blocks, low on the sun line) + soft hills
    {
      const pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const E = EYES[0] ?? new THREE.Vector3(0, 1.25, 2);
      const quad = (a: THREE.Vector3, b: THREE.Vector3, h0: number, h1: number, c: THREE.Color) => {
        const n = pos.length / 3;
        pos.push(a.x, h0, a.z, b.x, h0, b.z, b.x, h1, b.z, a.x, h1, a.z);
        for (let k = 0; k < 4; k++) cl.push(c.r, c.g, c.b);
        idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
      };
      for (let b = 214; b < 362; b += 1.6 + 1.6 * r()) {
        const br = THREE.MathUtils.degToRad(b), d = 175 + 45 * r(), wdeg = 1.4 + 2.2 * r();
        const dsun = Math.abs(((b - D.sunBearing + 540) % 360) - 180);
        const el = dsun < 10 ? 0.7 + 0.9 * r() : 1.4 + (r() < 0.25 ? 2.6 : 1.4) * r();
        const top = E.y + d * Math.tan(THREE.MathUtils.degToRad(el));
        const b0 = br - THREE.MathUtils.degToRad(wdeg / 2), b1 = br + THREE.MathUtils.degToRad(wdeg / 2);
        const A = V(E.x + Math.cos(b0) * d, 0, E.z + Math.sin(b0) * d), Bb = V(E.x + Math.cos(b1) * d, 0, E.z + Math.sin(b1) * d);
        if (WM((A.x + Bb.x) / 2, top, (A.z + Bb.z) / 2, 2)) continue;
        const c = C(["#c4a4c4", "#b89cc0", "#caa8b8", "#bca8cc"][Math.floor(r() * 4)]);
        quad(A, Bb, -1, top, c);
        if (r() < 0.3 && dsun > 10) { const m = A.clone().lerp(Bb, 0.5); quad(A.clone().lerp(m, 0.6), Bb.clone().lerp(m, 0.6), top, top + d * 0.008, c); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx);
      const sk = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: true, side: THREE.DoubleSide }));
      sk.layers.set(NOINK); sk.frustumCulled = false; G.add(sk);
      const ridge = new THREE.Shape(); ridge.moveTo(-500, -2);
      for (let i = 0; i <= 100; i++) { const x = -500 + i * 10, y = 3.2 + 1.8 * Math.sin(x * 0.012 + 1.3) + 1.1 * Math.sin(x * 0.031); ridge.lineTo(x, y); }
      ridge.lineTo(500, -2);
      const rm = new THREE.Mesh(new THREE.ShapeGeometry(ridge), new THREE.MeshBasicMaterial({ color: C("#c8a0b8"), fog: true }));
      rm.position.set(0, 0, -300); rm.frustumCulled = false; rm.layers.set(NOINK); G.add(rm);
    }
    // ================================================== THE LAWN DRESSING: daisies + clover (off the benches, the path + the hedge; NOINK)
    {
      const B2 = new Bat();
      for (let i = 0; i < 520; i++) {
        const x = -16 + 30 * r(), z = -9 + 13 * r();
        if (!clear(x, z, 0.2) || (z > D.pathZ0 - 0.15 && z < D.pathZ1 + 0.15) || Math.abs(z - HZ) < 0.7) continue;
        const s = 0.75 + 0.5 * r();
        if (r() < 0.7) {
          for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.28; B2.sph(mPaint, TRS(x + Math.cos(a) * 0.022 * s, 0.03, z + Math.sin(a) * 0.022 * s, -a, 0, 0, [0.018 * s, 0.006, 0.009 * s]), 6, "#fffaf0"); }
          B2.sph(mPaint, TRS(x, 0.034, z, 0, 0, 0, [0.011 * s, 0.008, 0.011 * s]), 6, "#ffc83a");
        } else for (let k = 0; k < 3; k++) { const a = (k / 3) * 6.28 + r(); B2.sph(mPaint, TRS(x + Math.cos(a) * 0.03, 0.02, z + Math.sin(a) * 0.03, 0, 0, 0, [0.028, 0.008, 0.028]), 6, "#4e9a3a"); }
      }
      B2.build(G, false, NOINK);
    }
    // ================================================== THE SKY: thin gold clouds low near the horizon (off the sun, the hook band + the corner)
    {
      const cl: [number, number, number][] = [[262, 7.5, 300], [300, 9.5, 360], [318, 6.5, 260], [244, 6.0, 320]];
      cl.forEach(([bd, el, w], i) => {
        if (Math.abs(bd - D.sunBearing) < 9) return;
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 1500;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.2 + Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        if (WM(cp.x, cp.y, cp.z, w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(981 + i, CLOUD_GOLD), transparent: true, opacity: 0.8, depthWrite: false, fog: false }), 0, true));
        m.position.copy(cp); m.lookAt(0, cp.y, 0); m.scale.set(w, w * 0.5, 1); m.layers.set(NOINK); m.renderOrder = -0.5; m.frustumCulled = false; G.add(m);
      });
    }
    B.build(G, true);
    veg.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* nothing moves: THE LOOP is seamless */ }
}
