// OWNER: agent a (sets). THE FOREGROUND BUSHES PAL walks out from behind / off behind (512 left | 788 right + left): wide leafy mounds of many scalloped cushions, tall at the frame edge, sloping
// down into the picture. They stand fixed in the world for the whole shot (only the lens moves). A few leaves drop off each time he brushes past (RUSTLES).
import * as THREE from "three";
import { Crowd, Item } from "./sets_lokit";
import { bushAt, leafMat } from "./sets_leafy";
import { leafGeom, leafMat as oneLeaf, LEAF_COLS } from "./props_leaf";
import { camB, fromNdc } from "./fx_cam";
import { V3, segAt, hash2, smooth, BEAT } from "./story";
/** cushions [x from the frame edge inwards, y (0 top .. 1) of the middle, size m]: seen in frame `ref`, `d` m from the lens; sd = -1 left edge, 1 right edge */
type Shrub = { seg: number; ref: number; sd: -1 | 1; d: number; k: number; in: number; up: number };
const SHRUBS: Shrub[] = [{ seg: 512, ref: 519, sd: -1, d: 2.95, k: 1.02, in: -0.03, up: 0.02 }, { seg: 788, ref: 791, sd: 1, d: 3.3, k: 1.06, in: 0.045, up: 0.05 }, { seg: 788, ref: 807, sd: -1, d: 3.3, k: 1, in: 0.01, up: 0.05 }];
const MOUND: [number, number, number, number][] = [[-0.13, 0.4, 0.42, 0], [-0.17, 0.47, 0.46, 0.16], [-0.16, 0.53, 0.46, 0.1], [-0.3, 0.43, 0.5, 0.1], [-0.07, 0.49, 0.42, 0.12], [-0.24, 0.55, 0.5, 0], [-0.04, 0.6, 0.44, -0.05], [-0.22, 0.68, 0.5, 0], [0, 0.71, 0.45, 0.06], [-0.15, 0.8, 0.5, -0.1], [0.1, 0.83, 0.42, 0.1], [-0.05, 0.92, 0.5, -0.14], [0.22, 0.94, 0.42, 0.06], [0.1, 1.02, 0.48, -0.16], [0.36, 1.03, 0.4, 0], [-0.2, 1.02, 0.5, -0.1]];
const COL = ["#4fae58", "#3f9a5c", "#6cc258", "#2f8f7a", "#8cc84a", "#3fa878"];
const at = (q: Shrub, x: number, y: number, d: number): V3 => { const X = q.sd < 0 ? x : 1 - x; return fromNdc(camB(0, q.ref), X * 2 - 1, 1 - 2 * y, d); };
export const CUSHIONS: (Item & { seg: number })[] = SHRUBS.flatMap((q, n) => MOUND.map(([x, y, s, z], i) => { const p = at(q, x + q.in, y - q.up * Math.max(0, 1 - Math.max(0, y - 0.5) / 0.3), q.d + z); const S = s * q.k * (0.95 + 0.12 * hash2(i, 81 + n)); return { x: p[0], y: p[1] - 0.3 * S, z: p[2], s: S, ry: 1.7 * i + n, c: COL[(i * 5 + n) % 6], seg: q.seg }; }));
/** [frame he brushes past, which bush] */
export const RUSTLES: [number, number][] = [[519, 0], [791, 1], [807, 2]];
const N = 13, LIFE = 26;
export class Shrubs {
  private c: Crowd; private m: THREE.InstancedMesh; private o = new THREE.Object3D();
  constructor(R: THREE.Object3D) { this.c = new Crowd(R, bushAt(0), leafMat(), CUSHIONS, true); this.m = new THREE.InstancedMesh(leafGeom(), oneLeaf(), N * RUSTLES.length); this.m.frustumCulled = false; const c = new THREE.Color(); for (let i = 0; i < this.m.count; i++) this.m.setColorAt(i, c.set(LEAF_COLS[i % 8])); R.add(this.m); }
  update(f: number) {
    const a = segAt(f).a; this.c.mask(String(a), (i) => CUSHIONS[i].seg === a); let any = false;
    RUSTLES.forEach(([f0, n], r) => { for (let i = 0; i < N; i++) {
      const j = r * N + i, q = SHRUBS[n], u = (f - f0 - 5 * hash2(j, 91)) / (LIFE * (0.7 + 0.3 * hash2(j, 92))), on = q.seg === a && f < BEAT.loopCut && u > 0 && u < 1; let k = 0;
      if (on) { any = true; const p = at(q, q.in + 0.05 + 0.15 * hash2(j, 93) + 0.02 * Math.sin(u * 9 + i), 0.63 + 0.12 * hash2(j, 94), q.d - 0.42); k = (0.075 + 0.03 * hash2(j, 95)) * smooth(u / 0.12) * smooth((1 - u) / 0.2); this.o.position.set(p[0], p[1] + 0.05 * Math.sin(Math.PI * Math.min(1, u * 2.4)) - 0.6 * u * u - 0.15 * u, p[2]); this.o.rotation.set(1.1 + 0.8 * Math.sin(u * 8 + i), i * 1.3 + 2 * u, 0.8 * Math.sin(u * 7 + i * 2)); }
      this.o.scale.setScalar(Math.max(1e-4, k)); this.o.updateMatrix(); this.m.setMatrixAt(j, this.o.matrix);
    } }); this.m.visible = any; this.m.instanceMatrix.needsUpdate = true;
  }
}
