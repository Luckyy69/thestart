// OWNER: agent a (sets). Geometry + material helpers shared by the ear cavern, BRAIN HQ and the stage: bumpy "bone" wall
// grids, a tapered spiral tube (the cochlea), a dangling-cable catenary, a shared palette on an LSet, a tiny seeded noise.
import * as THREE from "three";
import { LSet, imat } from "./sets_kit";
import * as BT from "./sets_btex";
import * as DT from "./sets_dztex";

/** smooth value-noise-ish 2D function (sum of sines, seeded phases): deterministic bumps, -1..1 */
export const bumpFn = (seed: number, f = 1) => {
  const a = [0, 1, 2, 3, 4, 5].map((i) => Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453 % 6.2832);
  return (x: number, y: number) => (Math.sin(x * 1.3 * f + a[0]) * Math.sin(y * 1.1 * f + a[1]) + 0.6 * Math.sin((x + y) * 2.1 * f + a[2]) * Math.cos((x - y) * 1.7 * f + a[3]) + 0.35 * Math.sin(x * 3.7 * f + y * 2.9 * f + a[4])) / 1.95;
};
/** a bumpy wall grid in the XY plane at z = 0 facing +z (x0..x1, y0..y1), displaced along +z by depth(x, y) >= 0; uv in metres.
 *  Place it with a matrix (rotY for side walls, rotX for the ceiling). */
export const bumpGrid = (x0: number, x1: number, y0: number, y1: number, depth: (x: number, y: number) => number, step = 0.2) => {
  const nx = Math.max(2, Math.round((x1 - x0) / step)), ny = Math.max(2, Math.round((y1 - y0) / step));
  const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0, nx, ny);
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0);
  const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, depth(x, y)); uv.setXY(i, x, y); }
  g.computeVertexNormals();
  return g;
};
/** a tube along pts (Catmull-Rom) with a per-point radius and a per-ring colour (vertex colours), `seg` rings, `rs` sides */
export const taperTube = (pts: THREE.Vector3[], radius: (u: number) => number, color: (u: number) => THREE.Color, seg = 160, rs = 14) => {
  const cu = new THREE.CatmullRomCurve3(pts), pos: number[] = [], col: number[] = [], uv: number[] = [], idx: number[] = [];
  const fr = cu.computeFrenetFrames(seg, false);
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, c = cu.getPointAt(u), N = fr.normals[i], B = fr.binormals[i], r = radius(u), cc = color(u);
    for (let k = 0; k <= rs; k++) {
      const a = (k / rs) * Math.PI * 2, cx = Math.cos(a), sy = Math.sin(a);
      pos.push(c.x + (N.x * cx + B.x * sy) * r, c.y + (N.y * cx + B.y * sy) * r, c.z + (N.z * cx + B.z * sy) * r);
      col.push(cc.r, cc.g, cc.b); uv.push(u * 6, k / rs * 2);
    }
  }
  for (let i = 0; i < seg; i++) for (let k = 0; k < rs; k++) { const a = i * (rs + 1) + k, b = a + 1, c = a + rs + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** the shared PALETTE of one place's rig */
export const dzPal = (S: LSet) => ({
  bone: imat(S, { map: DT.boneTex(0), rep: [1 / 3.2, 1 / 3.2], spec: 36, specK: 0.5, rim: 0.12 }),
  boneF: imat(S, { map: DT.boneTex(1), rep: [1 / 3.2, 1 / 3.2], spec: 50, specK: 0.7, rim: 0.1 }),
  boneC: imat(S, { map: DT.boneTex(2), rep: [1 / 3.2, 1 / 3.2], spec: 30, specK: 0.35, rim: 0.1 }),
  pearl: imat(S, { spec: 80, specK: 0.7, rim: 0.4 }),
  cut: imat(S, { map: DT.fleshCutTex(), rep: [1 / 1.2, 1 / 1.2], rim: 0.1 }),
  paint: imat(S, { spec: 25, specK: 0.15, rim: 0.05 }),
  brass: imat(S, { spec: 70, specK: 0.9, rim: 0.3 }),
  metal: imat(S, { spec: 80, specK: 0.7, rim: 0.15 }),
  wood: imat(S, { spec: 30, specK: 0.25, rim: 0.08 }),
  cloth: imat(S, { rim: 0.18 }),
  rubber: imat(S, { spec: 20, specK: 0.1, rim: 0.1 }),
  glass: imat(S, { spec: 90, specK: 1.0, rim: 0.6 }),
  velvet: imat(S, { map: BT.velvetTex(), rep: [1, 1], rim: 0.22 }),
  black: imat(S, { map: DT.stageBlackTex(), rep: [1, 1], rim: 0.2 }),
});
export type DzPal = ReturnType<typeof dzPal>;
/** a sign material (a painted sign texture, a little self-light so it reads in shade) */
export const signMat = (S: LSet, key: string, title: string, o: BT.SignOpt = {}, w = 1024, h = 256, self = 0.16) => imat(S, { map: BT.signTex(key, title, o, w, h), self: [self, self, self], rim: 0.04, cut: true });
export const smooth01 = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
