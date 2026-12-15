// OWNER: agent a (looks). "Someone Staring" light kit addition: THE BEACON SWEEP. A soft additive overlay laid on a room's surfaces (thin
// planes just in front of the walls / floor) lit by a ROTATING twin-lobed beacon: per pixel, the horizontal angle from the beacon to the
// surface point against the reflector's aim gives a wide feathered lobe (|cos|^n: two lobes 180 deg apart, ~55 deg wide), times a soft
// vertical band round the beacon's height, times a distance falloff; zero right next to the dome (no hot spot) and inside listed round
// holes (the eye windows stay clear). Never a hard beam edge, never a strobe (at 1.1 rev/s a lobe takes ~5 frames to cross a point).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";

export type SweepPlane = { c: THREE.Vector3; U: THREE.Vector3; V: THREE.Vector3; w: number; h: number };
export class WallSweep {
  mat: THREE.ShaderMaterial; meshes: THREE.Mesh[] = [];
  constructor(parent: THREE.Object3D, planes: SweepPlane[], holes: [number, number, number, number][] = []) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uB: { value: new THREE.Vector3() }, uA: { value: 0 }, uK: { value: 0 }, uC: { value: new THREE.Vector3(1, 0.1, 0.08) },
        uHole: { value: [0, 1, 2].map((i) => new THREE.Vector4(...(holes[i] ?? [0, 0, 0, 0]))) },
      },
      vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `uniform vec3 uB; uniform float uA; uniform float uK; uniform vec3 uC; uniform vec4 uHole[3]; varying vec3 vW;
        void main(){
          vec3 d = vW - uB; float L = length(d);
          float ang = atan(d.x, d.z) - uA;
          float lobe = pow(abs(cos(ang)), 5.0);
          float vert = exp(-pow(d.y / max(length(d.xz), 0.25), 2.0) / 0.6);
          float fall = 1.0 / (1.0 + 0.22 * L * L);
          float near = smoothstep(0.18, 0.7, L);
          float hole = 1.0;
          for (int i = 0; i < 3; i++) { if (uHole[i].z > 0.0) { vec3 q = vec3(uHole[i].xy, uHole[i].w); if (abs(vW.z - q.z) < 0.08) hole *= smoothstep(uHole[i].z, uHole[i].z + 0.12, length(vW.xy - q.xy)); } }
          gl_FragColor = vec4(uC * (uK * lobe * vert * fall * near * hole), 1.0);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    for (const P of planes) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(P.w, P.h), this.mat);
      const N = new THREE.Vector3().crossVectors(P.U, P.V).normalize();
      m.matrixAutoUpdate = false; m.matrix.makeBasis(P.U, P.V, N).setPosition(P.c); m.matrixWorldNeedsUpdate = true;
      m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 4; parent.add(m); this.meshes.push(m);
    }
  }
  /** b = the beacon's dome centre (world), aim = the reflector angle (rad about y: the lobe points along (sin aim, 0, cos aim)) */
  set(b: THREE.Vector3, aim: number, col: THREE.Color, k: number) {
    const u = this.mat.uniforms; (u.uB.value as THREE.Vector3).copy(b); u.uA.value = aim; (u.uC.value as THREE.Vector3).set(col.r, col.g, col.b); u.uK.value = k;
    for (const m of this.meshes) m.visible = k > 0.003;
  }
}
