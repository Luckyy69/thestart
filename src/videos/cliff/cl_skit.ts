// OWNER: agent a (sets). Small shared kit of the sets: vertical colour GRADIENTS baked into vertex colours, round blossoms, grass tufts, clover, bushes, and the
// soft far CLOUD CARDS (NOINK, two-tone puffs).
import * as THREE from "three";

export type M4 = THREE.Matrix4;
/** place geo with mx, then bake a bottom -> top ramp c0 -> c1 (world y of the placed geo) */
export const ramp = (geo: THREE.BufferGeometry, mx: M4, c0: string, c1: string, pow = 1) => {
  const g = geo.applyMatrix4(mx); g.computeBoundingBox();
  const b = g.boundingBox as THREE.Box3, p = g.getAttribute("position"), a = new Float32Array(p.count * 3), A = new THREE.Color(c0), Z = new THREE.Color(c1), c = new THREE.Color(), h = Math.max(1e-4, b.max.y - b.min.y);
  for (let i = 0; i < p.count; i++) { c.copy(A).lerp(Z, Math.pow(Math.min(1, Math.max(0, (p.getY(i) - b.min.y) / h)), pow)); a.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};
export const mul = (h: string, k: number) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
export const mixH = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
