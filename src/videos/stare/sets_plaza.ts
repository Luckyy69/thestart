// OWNER: agent a (sets). THE PLAZA (local to PLAZA; shots 1 + 5, look "golden" = THE LOOP). A sunny cartoon HILL-TOWN PLAZA + café terrace
// at golden hour, lit by the WORLD rig (two-tone + the world sun's shadow map: the cast, props + set agree). The LOW SUN (PLAZA_SUN 240 / 6)
// sits beyond THE OVERLOOK: the plaza's back row of town houses (CAFE_Z) opens between the apricot house (W1) and the café (A) onto a stone
// BALUSTRADE over the lower town, so the low sun shines in through that gap: a long golden band of light runs across the paving through
// BEAN's table + the statue toward the lens, everything else lies in the houses' long blue shade (RULE 3: long shadows, blue shade, haze).
//   PAVING: big terracotta tiles (pavingTex) with baked soft AO (blue-violet at the house feet).
//   THE HOUSES (sets_sttown townBlock): W2 rose, W1 apricot (shallow: its corner never cuts the sun), A the CREAM CAFÉ (a glazed door + a
//     warm arched window screen-right of BEAN, a plain wall behind his head, the striped AWNING over the door: up at the top-right of C1hook,
//     ABOVE the hook text), B apricot, C pink; shuttered upper windows (dropped in the watermark corner), painted geranium boxes, terracotta
//     roofs + chimneys.
//   THE OVERLOOK: the balustrade across the gap, a retaining wall below it, the LOWER TOWN's roofs + cypresses far below, two hazy ridges
//     (fogged) and thin gold clouds: nothing tall on the sun line of any plaza camera (onSunLine), so THE SUN DISC sits whole in open sky in
//     C5meme (low BESIDE the statue's head).
//   BEAN's bistro TABLE + CHAIR (TABLE_* / CHAIR_*), the other bistro sets (PLAZA_TABLES), two black LAMP POSTS (PLAZA_LAMPS: lanterns =
//     visible practicals; lightfx glows them: PLAZA_LANTERNS).
// Keep clear: BEAN's zone, the statue + 0.4 m, the watermark corner (inWatermark: every plaza camera, glides included). Nothing moves (THE
// LOOP is trivially seamless). Props (b) dress the terrace (bay trees, A-board, planters, saucers).
import * as THREE from "three";
import { PLAZA, SHOTS, camAt } from "./story";
import { PLAZAD, inWatermark } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { cloudHD, CLOUD_GOLD, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_stkit";
import { pavingTex, awningTex } from "./sets_sttex";
import { townMats, townBlock, balustrade, lampPost, bistro, bistroChair, cypress } from "./sets_sttown";

const D = PLAZAD, C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => new THREE.Vector3(PLAZA[0] + x, PLAZA[1] + y, PLAZA[2] + z);
const WM = (x: number, y: number, z: number, r: number) => inWatermark(WP(x, y, z), r);
const SB = THREE.MathUtils.degToRad(D.sunBearing), SDX = Math.cos(SB), SDZ = Math.sin(SB), SUN_EL = 6;
/** every plaza camera's eye (local), sampled through the shots (follows the cam pass) */
const EYES: THREE.Vector3[] = (() => {
  const out: THREE.Vector3[] = [];
  for (const id of [1, 5]) { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 6) { const c = camAt(id, f); out.push(new THREE.Vector3(c.pos[0] - PLAZA[0], c.pos[1] - PLAZA[1], c.pos[2] - PLAZA[2])); } }
  return out;
})();
/** true when a thing at (x, z) (half-width rad) with top y would poke into the sun disc (+ its halo) of any plaza camera */
export const onSunLine = (x: number, z: number, top: number, rad = 0) => EYES.some((E) => {
  const dx = x - E.x, dz = z - E.z, d = Math.hypot(dx, dz);
  if (dx * SDX + dz * SDZ <= 0) return false;
  const lat = Math.abs(dx * SDZ - dz * SDX) - rad, a = Math.atan2(Math.max(0, lat), d) * 57.3;
  return a < 5.5 && Math.atan2(top - E.y, d) * 57.3 > SUN_EL - 3.4;
});
/** the gap in the back row (THE OVERLOOK: the low sun shines in through it) + the balustrade line */
export const GAP_X0 = -3.6, GAP_X1 = -1.2, BAL_Z = -4.0;
/** the lamp posts' lantern centre height + the lantern centres (world; lightfx glows them) */
export const LANTERN_Y = 2.55;
export const PLAZA_LANTERNS: THREE.Vector3[] = D.lamps.map((L) => WP(L[0], LANTERN_Y, L[2]));

export class PlazaShell {
  root = new THREE.Group();
  constructor() {
    const G = new THREE.Group(); G.position.set(...PLAZA); this.root.add(G);
    const B = new Bat(), M = townMats("stPz"), V = V3, X = V(1, 0, 0), r = rng(2401);
    const cz = D.cafeZ;
    // ================================================== THE PAVING (+ baked AO at the house feet; the overlook ends it at the balustrade)
    {
      const col = (p: THREE.Vector3) => {
        let ao = 0;
        const inGap = p.x > GAP_X0 + 0.05 && p.x < GAP_X1 - 0.05;
        if (!inGap) ao = Math.max(ao, 0.32 * Math.exp(-Math.max(0, p.z - cz) / 0.55));
        ao = Math.max(ao, 0.25 * Math.exp(-Math.max(0, p.z - BAL_Z) / 0.35) * (inGap ? 1 : 0));
        const k = 0.94 + 0.06 * Math.sin(p.x * 0.7 + p.z * 0.4);
        return C("#ffffff").multiplyScalar(k * (1 - ao)).lerp(C("#7a7ad0"), ao * 0.55);
      };
      B.add(surf(V(0, 0, 0), X, V(0, 0, -1), -18, 14, -14, -BAL_Z + 0.15, [], 0.4, col), hm("stPzPave", { map: rep2(pavingTex(), 0.5, 0.5), vertexColors: true }));
      // a sandstone kerb along the overlook edge + the retaining wall falling away below it
      B.box(M.stone, GAP_X0 - 0.2, -0.06, BAL_Z - 0.3, GAP_X1 + 0.2, 0.02, BAL_Z + 0.2, "#e8d0a8");
      B.box(M.stone, GAP_X0 - 0.2, -14, BAL_Z - 0.45, GAP_X1 + 0.2, -0.06, BAL_Z - 0.2, "#c8a888");
    }
    // ================================================== THE HOUSES (the back row at CAFE_Z; the gap = THE OVERLOOK)
    {
      const wins = (x0: number, x1: number, sills: number[], pitch: number, zf: number) => {
        const out: [number, number][] = [], n = Math.max(1, Math.floor((x1 - x0) / pitch)), p = (x1 - x0) / n;
        for (const s of sills) for (let i = 0; i < n; i++) { const lx = p * (i + 0.5); if (!WM(x0 + lx, s + 0.75, zf, 0.85)) out.push([lx, s]); }
        return out;
      };
      // W2 rose (far left)
      townBlock(B, M, "w2", -12.2, -7.6, cz, 6, 7.6, { wall: "#f4c8b0", shutter: "#5a86a8", trim: "#fbe8d4", ground: 2, doorX: 2.3, wins: wins(-12.2, -7.6, [3.9, 6.3], 1.55, cz), boxes: [0, 2] });
      // W1 apricot (left of the gap; SHALLOW so its back corner never touches the sun line)
      townBlock(B, M, "w1", -7.6, GAP_X0, cz, 1.0, 7.0, { wall: "#f2b888", shutter: "#3a8a7a", trim: "#fde6c8", ground: 2, doorX: 1.7, wins: wins(-7.6, GAP_X0, [3.8, 6.0], 1.35, cz), boxes: [1] }, undefined, 0.45);
      // A the CREAM CAFÉ behind BEAN (a plain wall behind his head; the glazed door + one warm arched window screen-right; tall ground floor)
      townBlock(B, M, "a", GAP_X1, 3.6, cz, 6, 8.0, { wall: "#f6e2c0", shutter: "#6a9a7a", trim: "#fff2dc", ground: 1, doorX: 3.1, arches: [4.25], groundH: 3.5, wins: wins(GAP_X1, 3.6, [4.1, 6.4], 1.2, cz), boxes: [0, 1, 3] });
      // B apricot + C pink (right; out of most frames, for the glides)
      townBlock(B, M, "b", 3.6, 7.2, cz, 6, 7.4, { wall: "#f0b07c", shutter: "#3a7a8a", trim: "#fde2c4", ground: 1, doorX: 1.0, arches: [2.6], wins: wins(3.6, 7.2, [3.9, 6.0], 1.3, cz), boxes: [1, 4] });
      townBlock(B, M, "c", 7.2, 11.6, cz, 6, 8.2, { wall: "#f2c0b0", shutter: "#5a7aa8", trim: "#fde8dc", ground: 2, doorX: 2.2, wins: wins(7.2, 11.6, [3.9, 6.5], 1.5, cz) });
    }
    // ================================================== THE AWNING (striped cloth over the café door, high: ABOVE the hook band in C1hook)
    {
      const ax0 = 1.25, ax1 = 3.55, yT = 3.4, yF = 3.02, zT = cz + 0.02, zF = cz + 1.05;
      const L = Math.hypot(yT - yF, zF - zT), g = new THREE.PlaneGeometry(ax1 - ax0, L, 24, 4);
      const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i) + (ax0 + ax1) / 2, v = (p.getY(i) + L / 2) / L, sag = 0.035 * Math.sin(Math.PI * v);
        p.setXYZ(i, x, yF + (yT - yF) * v - sag, zF + (zT - zF) * v); uv.setXY(i, x * 0.5, v);
      }
      g.computeVertexNormals();
      const mA = hm("stPzAwning", { map: rep2(awningTex(), 1, 1), side: THREE.DoubleSide, vertexColors: true });
      B.add(g, mA, undefined, "#ffffff");
      // the scalloped valance (a strip with a wavy hem, same stripes) + the iron arms
      const n = 40, pos: number[] = [], uvs: number[] = [];
      for (let i = 0; i < n; i++) {
        const xa = ax0 + ((ax1 - ax0) * i) / n, xb = ax0 + ((ax1 - ax0) * (i + 1)) / n;
        const ha = 0.2 + 0.05 * Math.abs(Math.sin((i / n) * Math.PI * 9)), hb = 0.2 + 0.05 * Math.abs(Math.sin(((i + 1) / n) * Math.PI * 9));
        for (const [x, y, u, v] of [[xa, yF, xa, 1], [xb, yF, xb, 1], [xb, yF - hb, xb, 0], [xa, yF, xa, 1], [xb, yF - hb, xb, 0], [xa, yF - ha, xa, 0]]) { pos.push(x, y, zF + 0.005); uvs.push(u * 0.5, v); }
      }
      const vg = new THREE.BufferGeometry(); vg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); vg.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); vg.computeVertexNormals();
      B.add(vg, mA, undefined, "#f0e8e0");
      for (const x of [ax0 + 0.08, ax1 - 0.08]) B.rod(M.iron, V(x, yT - 0.5, cz + 0.02), V(x, yF + 0.02, zF - 0.02), 0.012, 6, "#2a2a34");
    }
    // ================================================== THE OVERLOOK: the balustrade across the gap
    balustrade(B, M, GAP_X0, BAL_Z, GAP_X1, BAL_Z, 0, true);
    // ================================================== THE LOWER TOWN far below the balustrade (roofs + cypresses, under the sun line) + the valley
    {
      const E = EYES[EYES.length >> 1] ?? V(1.25, 1.32, 2.45);
      const Mt = townMats("stPzLow");
      for (let i = 0; i < 140; i++) {
        const b = THREE.MathUtils.degToRad(200 + 100 * r()), d = 35 + 140 * r() * r();
        const x = E.x + Math.cos(b) * d, z = E.z + Math.sin(b) * d;
        if (z > BAL_Z - 8) continue;
        const el = -2.4 + 1.9 * r(), top = E.y + d * Math.tan(THREE.MathUtils.degToRad(el)), w = 3 + 4 * r(), dd = 3 + 3 * r(), yaw = r() * Math.PI;
        if (onSunLine(x, z, top, w)) continue;
        const wall = ["#f6e2c0", "#f2b888", "#f4c8b0", "#f0d0a0", "#fae8d0"][Math.floor(r() * 5)];
        B.box(Mt.paint, -w / 2, -30, -dd / 2, w / 2, top - 1.2, dd / 2, wall, TRS(x, 0, z, yaw));
        const hd = Math.hypot(w, dd);
        B.add(new THREE.CylinderGeometry(0.01, hd * 0.62, 1.25, 4, 1), Mt.paint, TRS(x, top - 0.6, z, yaw + Math.PI / 4, 0, 0, [(w / hd) * 1.42, 1, (dd / hd) * 1.42]), ["#c8684a", "#d87850", "#b85a40"][Math.floor(r() * 3)]);
      }
      for (let i = 0; i < 60; i++) {
        const b = THREE.MathUtils.degToRad(205 + 90 * r()), d = 25 + 110 * r();
        const x = E.x + Math.cos(b) * d, z = E.z + Math.sin(b) * d;
        if (z > BAL_Z - 6) continue;
        const el = -1.6 + 2.2 * r(), top = E.y + d * Math.tan(THREE.MathUtils.degToRad(el)), h = 6 + 4 * r();
        if (onSunLine(x, z, top, 0.8)) continue;
        cypress(B, Mt, x, top - h, z, h, i);
      }
      // the valley floor (warm, fogged into the haze)
      const vg = new THREE.PlaneGeometry(1200, 1200, 40, 40).rotateX(-Math.PI / 2).translate(0, -24, -600);
      const vm = new THREE.Mesh(vg, hm("stPzValley", { color: "#a8b070" })); vm.receiveShadow = true; vm.frustumCulled = false; G.add(vm);
      // two hazy RIDGES (low on the sun line) round the overlook's bearings
      const ridge = (dist: number, col: string, el0: number, el1: number, seed: number) => {
        const pos: number[] = [], idx: number[] = [], rr = rng(seed);
        let n = 0;
        for (let bd = 150; bd <= 330; bd += 1.5) {
          const b = THREE.MathUtils.degToRad(bd), dsun = Math.abs(bd - D.sunBearing);
          const el = (dsun < 8 ? el0 : el1) * (0.6 + 0.4 * Math.sin(bd * 0.13 + seed)) + 0.25 * rr();
          const top = E.y + dist * Math.tan(THREE.MathUtils.degToRad(el));
          pos.push(E.x + Math.cos(b) * dist, -30, E.z + Math.sin(b) * dist, E.x + Math.cos(b) * dist, top, E.z + Math.sin(b) * dist);
          if (n > 0) { const a = (n - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
          n++;
        }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
        const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: C(col), fog: true, side: THREE.DoubleSide }));
        m.layers.set(NOINK); m.frustumCulled = false; G.add(m);
      };
      ridge(150, "#b898b0", 0.5, 1.3, 7);
      ridge(230, "#c8a8c0", 1.0, 2.2, 13);
    }
    // ================================================== THE LAMP POSTS (lanterns = visible warm practicals)
    for (const L of D.lamps) lampPost(B, M, G, L[0], L[2], 0, LANTERN_Y);
    // ================================================== BEAN's TABLE + CHAIR, the other bistro sets
    {
      bistro(B, M, D.table[0], D.table[2], D.tableR, D.tableY, [], D.seatY, D.chairBackY);
      bistroChair(B, M, D.chair[0], D.chair[2], 0, D.seatY, D.chairBackY);
      const yaws = [[0.4, 2.6], [-0.7, 1.9], [Math.PI + 0.3, 0.9]];
      D.tables.forEach((T, i) => bistro(B, M, T[0], T[2], 0.3, D.tableY, yaws[i].map((y) => ({ yaw: y, cd: 0.52 })), D.seatY, D.chairBackY));
    }
    // ================================================== THE SKY: thin gold clouds low near the horizon (off the sun, the corner)
    {
      const cl: [number, number, number][] = [[226, 9.5, 300], [254, 8.0, 260], [272, 11, 340], [205, 7.0, 320], [290, 8.5, 300]];
      cl.forEach(([bd, el, w], i) => {
        if (Math.abs(bd - D.sunBearing) < 11) return;
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 1500;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.3 + Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        if (WM(cp.x, cp.y, cp.z, w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(1981 + i, CLOUD_GOLD), transparent: true, opacity: 0.75, depthWrite: false, fog: false }), 0, true));
        m.position.copy(cp); m.lookAt(0, cp.y, 0); m.scale.set(w, w * 0.45, 1); m.layers.set(NOINK); m.renderOrder = -0.5; m.frustumCulled = false; G.add(m);
      });
    }
    B.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* nothing moves: THE LOOP is seamless */ }
}
