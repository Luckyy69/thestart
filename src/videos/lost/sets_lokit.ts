// OWNER: agent a (sets). Shared kit of the Lost sets: vertical colour GRADIENTS baked into vertex colours, boulders, blossoms, the instanced Crowd, far CLOUD CARDS (NOINK).
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { sph, merge } from "./props_kit";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { hash2 } from "./story";
export type M4 = THREE.Matrix4;
/** place geo with mx, then bake a bottom -> top ramp c0 -> c1 (world y of the placed geo; y0 / y1 = fixed ends) */
export const ramp = (geo: THREE.BufferGeometry, mx: M4, c0: string, c1: string, pow = 1, y0?: number, y1?: number) => {
  const g = geo.applyMatrix4(mx); g.computeBoundingBox(); const b = g.boundingBox as THREE.Box3, lo = y0 ?? b.min.y, hi = y1 ?? b.max.y, p = g.getAttribute("position"), a = new Float32Array(p.count * 3), A = new THREE.Color(c0), Z = new THREE.Color(c1), c = new THREE.Color(), h = Math.max(1e-4, hi - lo);
  for (let i = 0; i < p.count; i++) { c.copy(A).lerp(Z, Math.pow(Math.min(1, Math.max(0, (p.getY(i) - lo) / h)), pow)); a.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};
export const mixH = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
const RIM = `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rF = pow( 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * 0.6; }
#endif
#include <aomap_fragment>`;
let LM: THREE.MeshLambertMaterial | null = null;
/** the outdoor things' material: two-tone vertex colours (x instance colour) + a soft light rim along the upper edges */
export const landMat = () => {
  if (LM) return LM; const m = (LM = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true }))), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <aomap_fragment>", RIM); }; m.customProgramCacheKey = () => "loLandRim1"; return m;
};
/** a soft boulder, flat on top at `cut` */
export const stone = (rx: number, ry: number, rz: number, cut: number, seed: number) => { const g = sph(1, 0, 0, 0, 1, 1, 1, 40), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.06 * Math.sin(x * 4.1 + seed) * Math.cos(z * 3.7 + seed * 2) + 0.04 * Math.sin(y * 6 + x * 5 + seed); let Y = y * ry * n; if (Y > cut) Y = cut + 0.1 * (Y - cut); p.setXYZ(i, x * rx * n, Y, z * rz * n); } g.computeVertexNormals(); return g; };
/** a five-petal round blossom lying open upward (instanced) */
export const blossomGeo = () => merge([...Array.from({ length: 5 }, (_, k) => { const a = (k / 5) * 6.283; return ramp(sph(0.62, 0, 0, 0, 1, 0.45, 1, 8), TRS(Math.cos(a) * 0.7, 0, Math.sin(a) * 0.7), "#c08090", "#ffffff"); }), ramp(sph(0.45, 0, 0, 0, 1, 0.7, 1, 8), TRS(0, 0.22, 0), "#ffe060", "#fff0a0")], true);
export type Item = { x: number; y: number; z: number; s: number; ry: number; c: string };
/** an instanced crowd; mask() keeps only the chosen items (packed: hidden ones cost nothing) */
export class Crowd {
  m: THREE.InstancedMesh; private key = ""; private c = new THREE.Color();
  constructor(parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, public it: Item[], cast: boolean, layer = -1, private tint = true) {
    this.m = new THREE.InstancedMesh(geo, mat, it.length); if (tint) this.m.setColorAt(0, this.c.set("#ffffff")); this.m.castShadow = cast; this.m.receiveShadow = true; this.m.frustumCulled = false; if (layer >= 0) this.m.layers.set(layer); parent.add(this.m); this.mask("all", () => true); this.key = "";
  }
  mask(key: string, on: (i: number) => boolean, col?: Map<number, string>) { if (key === this.key) return; this.key = key; let n = 0; this.it.forEach((q, i) => { if (!on(i)) return; this.m.setMatrixAt(n, TRS(q.x, q.y, q.z, q.ry, 0, 0, q.s)); if (this.tint) this.m.setColorAt(n, this.c.set(col?.get(i) ?? q.c)); n++; }); this.m.count = n; this.m.visible = n > 0; this.m.instanceMatrix.needsUpdate = true; if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true; }
}
/** far soft cloud cards: [az, el, width] in degrees seen from the lens (they travel with it) */
export class CloudCards {
  g = new THREE.Group(); private mat: THREE.MeshBasicMaterial[] = [];
  constructor(parent: THREE.Object3D, list: [number, number, number][], D: number) {
    parent.add(this.g); list.forEach(([az, el, w], i) => {
      const map = ctex(`loClb${i % 2}`, 768, 384, (g) => { g.scale(1.5, 1.5); const L = [[[96, 178, 48], [180, 134, 74], [286, 112, 92], [388, 150, 66], [450, 186, 40]], [[84, 184, 40], [160, 150, 66], [252, 122, 84], [348, 132, 76], [432, 176, 48]]][i % 2]; const pf = (dy: number, k: number, c: string) => { g.fillStyle = c; g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r * k, y + dy); g.arc(x, y + dy, r * k, 0, 7); } g.fill(); }; pf(0, 1, "#eaaec4"); g.globalCompositeOperation = "source-atop"; pf(-10, 0.98, "#ffd6c8");
        for (const [x, y, r] of [...L, ...L.slice(1, 4).map(([x, y, r]) => [x + r * 0.55, y + r * 0.5, r * 0.6])]) { const q = g.createRadialGradient(x - r * 0.25, y - r * 0.4, 2, x, y - 6, r * 0.96); q.addColorStop(0, "#fffdf4"); q.addColorStop(0.45, "rgba(255,248,236,0.95)"); q.addColorStop(1, "rgba(255,226,212,0)"); g.fillStyle = q; g.beginPath(); g.arc(x, y - 6, r, 0, 7); g.fill(); }
        g.globalCompositeOperation = "destination-out"; const q = g.createLinearGradient(0, 168, 0, 222); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(1, "rgba(0,0,0,1)"); g.fillStyle = q; g.fillRect(0, 168, 512, 100); });
      const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), me = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), mat), a = (az * Math.PI) / 180, W = 2 * D * Math.tan((w * Math.PI) / 360); me.position.set(Math.sin(a) * D, Math.tan((el * Math.PI) / 180) * D, -Math.cos(a) * D); me.rotation.y = -a; me.scale.set(W, W, 1); me.layers.set(NOINK); me.frustumCulled = false; this.g.add(me); this.mat.push(mat);
    });
  }
  update(p: THREE.Vector3, f: number, on: boolean, tint: THREE.Color) { this.g.visible = on; this.g.position.set(p.x + 0.02 * f, p.y, p.z); for (const m of this.mat) m.color.copy(tint); }
  /** hide the cards that would stand behind the watermark (or on a face of the sky) in this shot */
  pick(ok: (dir: THREE.Vector3, w: number) => boolean) { for (const m of this.g.children) m.visible = ok(m.position, m.scale.x); }
}
export const jit = (i: number, j: number, k: number) => hash2(i * 13.7 + 0.31 * k, j * 7.9 + k);
export { Bat, TRS };
