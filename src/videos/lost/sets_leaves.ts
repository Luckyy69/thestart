// OWNER: agent a (sets). DRIFTING LEAVES: slow round-swaying leaves BEHIND the people only (1.6 - 7 m behind the hero as the lens sees it): they never cross a face, never land on anybody, never
// enter the watermark corner; they grow in high up and shrink away before the ground.
import * as THREE from "three";
import { hm } from "./sets_mat";
import { sph } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { V3, LO_PAL as P, hash2, segAt, camAt, airAt, smooth, wrapF, TOTAL } from "./story";
import { camB, ndc } from "./fx_cam";
import { skyDiscs } from "./sets_sky";
const N = 34;
export class Leaves {
  m: THREE.InstancedMesh; private o = new THREE.Object3D();
  constructor(parent: THREE.Object3D) { const g = sph(0.5, 0, 0, 0, 1, 0.12, 0.62, 10); this.m = new THREE.InstancedMesh(g, hm("loLeaf"), N); const c = new THREE.Color(); for (let i = 0; i < N; i++) this.m.setColorAt(i, c.set(P.leaves[i % 5])); this.m.layers.set(NOINK); this.m.frustumCulled = false; parent.add(this.m); }
  update(f: number, hero: V3) {
    const on = airAt(f) < 0.05; this.m.visible = on; if (!on) return; const s = segAt(f), a0 = s.a < 0 ? TOTAL + s.a : s.a, c = camAt(0, a0), B = camB(0, f), dx = hero[0] - c.pos[0], dz = hero[2] - c.pos[2], L = Math.hypot(dx, dz) || 1, bx = dx / L, bz = dz / L, w = wrapF(f), hg = skyDiscs(f);
    for (let i = 0; i < N; i++) {
      const back = 1.7 + 5.5 * hash2(i, 1), wide = 0.35 * (L + back), T = 95 + 60 * hash2(i, 2), u = (((w / T + hash2(i, 3)) % 1) + 1) % 1, x = (hash2(i, 4) * 2 - 1) * wide + 0.35 * Math.sin(w * 0.06 + i), y = 0.2 + 3.6 * (1 - u); const p: V3 = [hero[0] + bx * back - bz * x, hero[1] + y, hero[2] + bz * back + bx * x], q = ndc(B, p), wx = (q[0] + 1) / 2, wy = (1 - q[1]) / 2, wm = Math.max(smooth((wx - 0.47) / 0.08), smooth((wy - 0.15) / 0.05)), lx = p[0] - B.C[0], ly = p[1] - B.C[1], lz = p[2] - B.C[2], ll = Math.hypot(lx, ly, lz), hc = hg.reduce((m, [d, r]) => m * smooth((Math.acos(Math.min(1, (lx * d[0] + ly * d[1] + lz * d[2]) / ll)) / r - 1) / 0.2), 1), k = 0.13 * hc * smooth(u / 0.1) * smooth((1 - u) / 0.12) * wm;
      this.o.position.set(...p); this.o.rotation.set(0.9 * Math.sin(w * 0.07 + i * 2), w * 0.05 + i, 0.8 * Math.sin(w * 0.06 + i * 3)); this.o.scale.setScalar(Math.max(1e-4, k)); this.o.updateMatrix(); this.m.setMatrixAt(i, this.o.matrix);
    }
    this.m.instanceMatrix.needsUpdate = true;
  }
}
