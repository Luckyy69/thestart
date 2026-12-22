// OWNER: agent b (props). PURE NOISE: the grey nonsense shapes out of the echo + THE AVALANCHE (story NOISES / noiseAt: picture = dust = sound). One instanced mesh per shape, cool grey tints, always BEHIND the cast.
import * as THREE from "three";
import { Ch } from "./glyphs";
import { letterGeo } from "./props_letter";
import { candy } from "./props_candy";
import { NOISES, noiseAt, NOISE_N } from "./story";
const TONES = ["#b7b2d0", "#9d98c2", "#cdc9de", "#8f8ab8", "#c0bcd8"];
export class NoiseSet {
  private s: Record<string, THREE.InstancedMesh> = {}; private o = new THREE.Object3D(); private c = new THREE.Color(); private a = new THREE.Vector3(); private M = new THREE.Matrix4();
  constructor(parent: THREE.Object3D) { for (let i = 0; i < 6; i++) { const m = new THREE.InstancedMesh(letterGeo(`N${i}` as Ch), candy(0.2, 0.4, 0.4, "N"), NOISE_N); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.setColorAt(0, this.c.set("#fff")); parent.add(m); this.s[`N${i}`] = m; } }
  update(f: number) {
    const n: Record<string, number> = {}; for (const q of NOISES) { const S = noiseAt(q, f); if (!S.on || S.s < 0.02) continue; const o = this.o, m = this.s[q.ch], i = n[q.ch] ?? 0; n[q.ch] = i + 1; o.position.set(0, 0, 0); o.rotation.set(...S.r); o.scale.setScalar(S.s); o.updateMatrix(); const M = this.M.makeScale(1 - 0.6 * S.sq, 1 + S.sq, 1).multiply(o.matrix); this.a.set(0, 0.5, 0).applyMatrix4(M); M.setPosition(S.c[0] - this.a.x, S.c[1] - this.a.y, S.c[2] - this.a.z); m.setMatrixAt(i, M); m.setColorAt(i, this.c.set(TONES[Math.floor(q.tone * 5) % 5])); }
    for (const k of Object.keys(this.s)) { const m = this.s[k]; m.count = n[k] ?? 0; m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }
}
