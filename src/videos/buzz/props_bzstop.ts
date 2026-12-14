// OWNER: agent b (interior / props). THE BUS STOP's street dressing (local to STOP; shots 1, 3, 4). Everything still (loop-safe), painted,
// generic (no words, no logos), low and clear of BEAN (0.75 m), the queue spots (0.45 m), the front cameras' view of his face, and the
// watermark corner; nothing long + rounded near anyone's hips:
//   the BENCH in the shelter (wood slats on teal legs, along the back glass), the TIMETABLE panel (blank lines + a bus icon) inside the
//   shelter, two round PLANTERS with bushes + flower dots, a BIKE RACK with 2 parked bikes, a plain red POST BOX (no logo), two café
//   TABLES + chairs further down the left pavement, fallen plane LEAVES on the pavement, a shallow PUDDLE by the kerb, a parked SCOOTER
//   across the road.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { BZ_PAL, SHELTER_X0, SHELTER_Z0, SHELTER_Z1, KERB_X, ROAD_Y } from "./story";
import { Batch, cylY, sph, sweep, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat } from "./body_bzkit";
import { timetableTex, leafTex, puddleTex } from "./body_bzart";
import { rng } from "../bridge/paint";

type P3 = [number, number, number];
const tube = (pts: P3[], r: number, closed = false) => {
  const prof: [number, number][] = []; for (let k = 0; k < 10; k++) { const q = (k / 10) * Math.PI * 2; prof.push([Math.cos(q) * r, Math.sin(q) * r]); }
  return sweep(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), Math.max(12, pts.length * 8), prof, true);
};
/** THE BENCH (along the shelter's back glass): exported so the lead can drop the sets' placeholder bench */
export const BENCH = { x: SHELTER_X0 + 0.3, z0: SHELTER_Z0 + 0.9, z1: SHELTER_Z1 - 1.3, seatY: 0.45, depth: 0.4 };
const bench = (B: Batch) => {
  const { x, z0, z1, seatY, depth } = BENCH, L = z1 - z0, zc = (z0 + z1) / 2;
  for (let i = 0; i < 3; i++) B.add(rbox(depth / 3 - 0.018, 0.04, L, 0.012).translate(x - depth / 2 + (i + 0.5) * (depth / 3), seatY, zc), i % 2 ? "#c8945a" : "#d8a468", "paint");
  for (let i = 0; i < 2; i++) B.add(rbox(0.035, 0.11, L, 0.012).rotateZ(0.18).translate(x - depth / 2 - 0.02 + i * 0.012, seatY + 0.2 + i * 0.15, zc), i ? "#c8945a" : "#d8a468", "paint");
  for (const zz of [z0 + 0.15, zc, z1 - 0.15]) {
    B.add(rbox(0.05, seatY - 0.02, 0.06, 0.015).translate(x + depth / 2 - 0.08, (seatY - 0.02) / 2, zz), BZ_PAL.shelterDk, "gloss");
    B.add(rbox(0.05, seatY + 0.34, 0.06, 0.015).translate(x - depth / 2 - 0.02, (seatY + 0.34) / 2, zz), BZ_PAL.shelterDk, "gloss");
    B.add(rbox(depth + 0.04, 0.045, 0.06, 0.015).translate(x, seatY - 0.04, zz), BZ_PAL.shelterDk, "gloss");
  }
};
const planter = (B: Batch, x: number, z: number, s = 1, bloom = "#ff7aa0") => {
  B.add(cylY(0.28 * s, 0.46 * s, x, 0.23 * s, z, 28, 0.34 * s), "#2aa8a0", "paint");
  B.add(cylY(0.36 * s, 0.06 * s, x, 0.47 * s, z, 28), "#1a7a74", "paint");
  B.add(cylY(0.32 * s, 0.02, x, 0.49 * s, z, 24), "#6a4a3a", "matte");
  const r = rng(Math.round(x * 100 + z * 7));
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + r(), q = 0.16 * s * (0.6 + 0.5 * r()); B.add(sph(0.17 * s * (0.8 + 0.4 * r()), x + Math.cos(a) * q, 0.62 * s + 0.08 * s * r(), z + Math.sin(a) * q, 1, 0.85, 1, 14), i % 2 ? BZ_PAL.tree : "#4e9a40", "paint"); }
  B.add(sph(0.2 * s, x, 0.78 * s, z, 1, 0.9, 1, 16), BZ_PAL.treeHi, "paint");
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + r() * 0.5, q = 0.22 * s; B.add(sph(0.035 * s, x + Math.cos(a) * q, 0.68 * s + 0.16 * s * r(), z + Math.sin(a) * q, 1, 1, 1, 8), i % 3 ? bloom : "#fff4dc", "gloss"); }
};
/** a cartoon bike parked along +x (wheels in the xy plane) at (x, z) */
const bike = (B: Batch, x: number, z: number, col: string) => {
  const R = 0.3, wy = R + 0.01, xb = x - 0.42, xf = x + 0.42;
  for (const wx of [xb, xf]) {
    B.add(new THREE.TorusGeometry(R, 0.03, 8, 36).translate(wx, wy, z), "#2a2434", "rubber");
    B.add(new THREE.TorusGeometry(R - 0.035, 0.008, 6, 32).translate(wx, wy, z), "#c8ccd8", "chrome");
    B.add(cylY(0.03, 0.06, 0, 0, 0, 12).rotateX(Math.PI / 2).translate(wx, wy, z), "#c8ccd8", "chrome");
  }
  const seat: P3 = [x - 0.12, 0.86, z], crank: P3 = [x - 0.02, wy - 0.02, z], head: P3 = [x + 0.3, 0.84, z];
  B.add(rod3([xb, wy, z], crank, 0.02), col); B.add(rod3(crank, [seat[0], seat[1] - 0.06, z], 0.022), col);
  B.add(rod3([seat[0], seat[1] - 0.06, z], [head[0] - 0.02, head[1] - 0.04, z], 0.022), col); B.add(rod3(crank, [head[0] - 0.02, head[1] - 0.08, z], 0.024), col);
  B.add(rod3([xb, wy, z], [seat[0], seat[1] - 0.06, z], 0.018), col); B.add(rod3([xf, wy, z], head, 0.022), col);
  B.add(rbox(0.2, 0.05, 0.1, 0.02).translate(seat[0], seat[1], z), "#2a2434", "paint");
  B.add(rod3([head[0], head[1], z - 0.2], [head[0], head[1], z + 0.2], 0.015), "#c8ccd8", "chrome");
  B.add(cylY(0.06, 0.02, 0, 0, 0, 14).rotateX(Math.PI / 2).translate(crank[0], crank[1], z + 0.04), "#c8ccd8", "chrome");
};
const bistro = (B: Batch, x: number, z: number) => {
  B.add(cylY(0.32, 0.035, x, 0.74, z, 28), "#f4e4c8", "gloss"); B.add(cylY(0.33, 0.012, x, 0.72, z, 28), "#2a5a4a", "paint");
  B.add(cylY(0.03, 0.7, x, 0.37, z, 10), "#2a5a4a", "gloss"); B.add(cylY(0.2, 0.03, x, 0.015, z, 20), "#2a5a4a", "gloss");
  for (const s of [-1, 1]) {
    const cx = x, cz = z + s * 0.5;
    B.add(cylY(0.2, 0.04, cx, 0.46, cz, 20), "#e0303a", "gloss");
    for (const [dx, dz] of [[0.12, 0.12], [-0.12, 0.12], [0.12, -0.12], [-0.12, -0.12]]) B.add(cylY(0.014, 0.44, cx + dx, 0.22, cz + dz, 8), "#2a5a4a", "gloss");
    B.add(rbox(0.34, 0.3, 0.04, 0.015).translate(cx, 0.66, cz + s * 0.18), "#e0303a", "gloss");
  }
};
const scooter = (B: Batch, x: number, z: number) => {
  // parked along -z (across the road, facing down the street)
  const y = ROAD_Y, col = "#5ad8a8";
  for (const dz of [-0.55, 0.55]) { B.add(new THREE.TorusGeometry(0.2, 0.06, 10, 28).rotateY(Math.PI / 2).translate(x, y + 0.22, z + dz), "#2a2434", "rubber"); B.add(cylY(0.1, 0.05, 0, 0, 0, 16).rotateZ(Math.PI / 2).translate(x, y + 0.22, z + dz), "#c8ccd8", "chrome"); }
  B.add(rbox(0.36, 0.34, 0.9, 0.14).translate(x, y + 0.42, z + 0.1), col, "gloss");
  B.add(rbox(0.3, 0.1, 0.5, 0.05).translate(x, y + 0.64, z + 0.2), "#2a2434", "paint");
  B.add(rbox(0.34, 0.7, 0.2, 0.08).translate(x, y + 0.58, z - 0.45), col, "gloss");
  B.add(rod3([x - 0.3, y + 0.98, z - 0.5], [x + 0.3, y + 0.98, z - 0.5], 0.02), "#2a2434");
  B.add(sph(0.08, x, y + 0.86, z - 0.57, 1, 1, 0.6, 14), "#fff4dc", "gloss");
};
export class StopProps {
  root = new THREE.Group();
  constructor() {
    const r = this.root, B = new Batch(0.22);
    bench(B);
    planter(B, -2.78, 1.15, 1); planter(B, -2.85, -7.4, 0.9, "#ffd23a");
    // the bike rack (2 hoops) + 2 bikes along the shop fronts beyond the shelter
    for (const zz of [-8.9, -9.7]) B.add(tube([[-3.25, 0, zz], [-3.25, 0.7, zz], [-3.2, 0.82, zz], [-2.65, 0.82, zz], [-2.6, 0.7, zz], [-2.6, 0, zz]], 0.025), "#8a94a8", "chrome");
    bike(B, -2.95, -8.75, "#e0403a"); bike(B, -2.9, -9.55, "#3a84c0");
    // the post box (a plain red pillar, a dark slot, a domed cap: no logo)
    B.add(cylY(0.24, 1.0, -3.05, 0.5, -12.2, 28), "#e0242a", "gloss"); B.add(sph(0.26, -3.05, 1.0, -12.2, 1, 0.45, 1, 24), "#c81c22", "gloss");
    B.add(rbox(0.04, 0.04, 0.24, 0.012).translate(-2.82, 0.82, -12.2), BZ_PAL.ink, "matte"); B.add(cylY(0.27, 0.06, -3.05, 0.03, -12.2, 28), "#2a2434", "paint");
    // café tables further down
    bistro(B, -2.75, -16.5); bistro(B, -2.75, -18.6);
    // the parked scooter across the road
    scooter(B, KERB_X + 7.6, -6.5);
    B.build(r);
    // the timetable panel inside the shelter (on the back glass, facing the street)
    const tt = mk(new THREE.PlaneGeometry(0.42, 0.56), texMat(timetableTex(), 0.3), false); tt.position.set(SHELTER_X0 + 0.07, 1.45, SHELTER_Z1 - 0.8); tt.rotation.y = Math.PI / 2; r.add(tt);
    const tf = mk(rbox(0.03, 0.6, 0.46, 0.012), colMat(BZ_PAL.shelterDk)); tf.position.set(SHELTER_X0 + 0.05, 1.45, SHELTER_Z1 - 0.8); r.add(tf);
    // fallen plane leaves (flat, NOINK, alpha-cut), seeded; clear of BEAN's feet + the queue spots
    const lr = rng(77), leafGeo: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 70 && leafGeo.length < 34; i++) {
      const x = -3.0 + lr() * 4.1, z = 3.2 - lr() * 18, s = 0.09 + 0.05 * lr();
      if (Math.abs(x) < 0.5 && z > -9 && z < 0.6) continue;           // the queue + BEAN
      if (x < SHELTER_X0 + 1.2 && x > SHELTER_X0 - 0.1 && z < SHELTER_Z1 && z > SHELTER_Z0) continue;
      leafGeo.push(new THREE.PlaneGeometry(s, s).rotateX(-Math.PI / 2).rotateY(lr() * 6.28).translate(x, 0.004 + i * 0.00002, z));
    }
    const leaves = mk(mergeUv(leafGeo), new THREE.MeshLambertMaterial({ map: leafTex(), alphaTest: 0.5, side: THREE.DoubleSide }), false);
    leaves.layers.set(NOINK); r.add(leaves);
    // the puddle by the kerb (a flat sky tint, no hard reflection)
    const pd = mk(new THREE.PlaneGeometry(1.1, 0.55).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: puddleTex(), transparent: true, depthWrite: false, toneMapped: false, color: new THREE.Color(0.95, 0.95, 1) }), false);
    pd.position.set(KERB_X - 0.45, 0.006, 1.9); pd.layers.set(NOINK); pd.renderOrder = 2; r.add(pd);
    r.traverse((o) => { o.frustumCulled = false; });
  }
}
/** merge plane geometries keeping uv (positions + normals + uv) */
const mergeUv = (gs: THREE.BufferGeometry[]) => {
  const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = []; let off = 0;
  for (const g of gs) {
    const p = g.getAttribute("position"), n = g.getAttribute("normal"), uv = g.getAttribute("uv");
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); U.push(uv.getX(i), uv.getY(i)); }
    for (let i = 0; i < g.index!.count; i++) I.push(g.index!.getX(i) + off);
    off += p.count;
  }
  const o = new THREE.BufferGeometry();
  o.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); o.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); o.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); o.setIndex(I);
  return o;
};
