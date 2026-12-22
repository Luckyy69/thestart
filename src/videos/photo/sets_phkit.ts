// OWNER: agent a (sets). Small shared kit of the Photo sets: vertical colour GRADIENTS baked into vertex colours, round blossoms, round bushes, and the
// soft far CLOUD BANKS (NOINK, painted).
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { sph } from "./props_kit";
import { cloudBank } from "./sets_paint";
import { NOINK } from "../bridge/ink";
import { hash2 } from "./story";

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
/** a five-petal round blossom on a surface point p with outward dir n (batch fb = NOINK, so the tiny petals stay clean and bright) */
export const blossom = (fb: Bat, m: THREE.Material, p: [number, number, number], s: number, c: string) => {
  for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283 + p[0]; fb.add(sph(s * 0.62, 0, 0, 0, 1, 1, 0.4, 12), m, TRS(p[0] + Math.cos(a) * s * 0.72, p[1] + Math.sin(a) * s * 0.72, p[2]), c); }
  fb.add(sph(s * 0.48, 0, 0, 0, 1, 1, 0.6, 12), m, TRS(p[0], p[1], p[2] + s * 0.2), c === "#ffd23a" ? "#ff8a3a" : "#ffc23a");
};

/** far soft cloud BANKS lit from below: [az, el, width] in degrees seen from the lens (NOINK, painted: sets_paint cloudBank) */
export class CloudCards {
  g = new THREE.Group(); private m: THREE.MeshBasicMaterial[] = [];
  constructor(parent: THREE.Object3D, key: string, list: [number, number, number][], D: number, lit: string, mid: string, top: string) {
    parent.add(this.g);
    list.forEach(([az, el, w], i) => {
      const mat = new THREE.MeshBasicMaterial({ map: cloudBank(key, i % 4, lit, mid, top), transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide }), me = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), mat), a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, W = 2 * D * Math.tan((w * Math.PI) / 360);
      me.position.set(Math.sin(a) * Math.cos(e) * D, Math.sin(e) * D, -Math.cos(a) * Math.cos(e) * D); me.rotation.set(e, -a, 0, "YXZ"); me.scale.set(W * (i % 2 ? -1 : 1), W, 1); me.layers.set(NOINK); me.frustumCulled = false; me.renderOrder = 0;
      this.g.add(me); this.m.push(mat);
    });
  }
  update(col: THREE.Color, op: number) { this.g.visible = op > 0.01; for (const m of this.m) { m.color.copy(col); m.opacity = op; } }
}

/** a low round bush: a dozen leafy balls in three tones (never five bare ones), round blossoms on the NOINK batch fb */
export const bush = (b: Bat, m: THREE.Material, x: number, y: number, z: number, s: number, lo: string, hi: string, bl?: string, fb?: Bat, fm?: THREE.Material) => {
  const L: [number, number, number, number][] = [[-0.6, 0.16, 0, 0.3], [0.6, 0.16, 0.02, 0.3], [-0.34, 0.36, -0.04, 0.34], [0.36, 0.38, -0.04, 0.33], [0.0, 0.48, -0.06, 0.36], [-0.3, 0.12, 0.22, 0.3], [0.3, 0.12, 0.22, 0.3], [0, 0.22, 0.26, 0.32]];
  L.forEach(([dx, dy, dz, r], i) => { const k = 0.86 + 0.28 * hash2(i, x + z); b.add(ramp(sph(r * s, 0, 0, 0, 1.08, 0.88, 0.9, 22), TRS(x + dx * s, y + dy * s, z + dz * s), lo, mixH(lo, hi, Math.min(1, k))), m); });
  if (bl && fb && fm) L.forEach(([dx, dy, dz, r], i) => { if (i < 2) return; const a = -0.5 + hash2(i, x), e = 0.15 + 0.6 * hash2(i, z), R = r * s; blossom(fb, fm, [x + dx * s + Math.sin(a) * Math.cos(e) * R * 1.05, y + dy * s + Math.sin(e) * R * 0.9, z + dz * s + Math.cos(a) * Math.cos(e) * R * 0.95], 0.062 * s, i % 3 ? bl : "#fff0d8"); });
};
