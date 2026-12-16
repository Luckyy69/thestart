// OWNER: agent a (looks). "Planefood" light helpers (NOINK, additive, depthWrite false, deterministic):
//   OvalWash  a soft warm SPILL on a wall AROUND an oval window: zero inside the opening (the painted view stays crisp), a feathered
//             elliptical falloff outside (never a rectangle, never a hard edge); uCut dims the spill above a line (the shade pulled down).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";

export class OvalWash {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  /** c = the opening's centre (world), a / b = its half sizes, reach = the falloff (m), wall normal +z */
  constructor(parent: THREE.Object3D, c: THREE.Vector3, a: number, b: number, reach: number, off = 0.004) {
    const W = 2 * (a + reach * 2.2), H = 2 * (b + reach * 2.2);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 }, uCut: { value: new THREE.Vector2(10, 0) }, uDown: { value: 0 } },
      vertexShader: `varying vec2 vQ; void main(){ vQ = (uv - 0.5) * vec2(${W.toFixed(4)}, ${H.toFixed(4)}); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; uniform vec2 uCut; uniform float uDown; varying vec2 vQ;
        void main(){
          float e = length(vQ / vec2(${a.toFixed(4)}, ${b.toFixed(4)}));
          float r = max(0.0, e - 1.0) * ${(Math.min(a, b)).toFixed(4)};                 // ~metres outside the opening
          float a0 = smoothstep(0.0, ${(reach * 0.08).toFixed(4)}, r) * exp(-r * r / ${(reach * reach * 0.55).toFixed(5)});
          a0 *= 1.0 - smoothstep(${(reach * 1.6).toFixed(4)}, ${(reach * 2.15).toFixed(4)}, r);
          // the shade: the spill above the shade's lip fades (soft), the lower half keeps it (+ a touch more under the sill)
          float cut = smoothstep(uCut.x - 0.08, uCut.x + 0.1, vQ.y);
          a0 *= 1.0 - uCut.y * cut;
          a0 *= 1.0 + 0.35 * uDown * smoothstep(0.0, -${(b * 1.2).toFixed(4)}, vQ.y);
          gl_FragColor = vec4(uC * a0 * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.mat);
    this.mesh.position.copy(c).add(new THREE.Vector3(0, 0, off));
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  /** cutY = the shade lip's y relative to the opening's centre (m), cutK = how much of the spill above it goes */
  look(col: THREE.Color, k: number, cutY = 10, cutK = 0, down = 0) {
    (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k;
    (this.mat.uniforms.uCut.value as THREE.Vector2).set(cutY, cutK); this.mat.uniforms.uDown.value = down;
    this.mesh.visible = k > 0.003;
  }
}
