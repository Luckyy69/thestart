// OWNER: agent a (looks). Small light-you-can-see blocks for "Bones" (copied from upside lightfx_udkit) (copied from stomach lightfx_smkit + RingWash; NOINK, additive,
// depthWrite false, deterministic):
//   LoopMotes  golden dust motes in a box, drifting on LOOP-SAFE clocks (the caller passes cyc phases: equal at 0 and 663), each a soft
//              round dot (never a streak) that twinkles; motes inside a guard sphere (a face) fade out.
//   UpGlow     a soft additive vertical WASH on a wall rising off a light source below it (the lime acid's up-glow on the lining wall):
//              strongest at the bottom edge, fading up over `rise` metres, feathered at both ends (never a hard edge or a beam).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";

export class LoopMotes {
  pts: THREE.Points; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, n: number, seed: number, min: THREE.Vector3, max: THREE.Vector3) {
    let s = seed; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const pos = new Float32Array(n * 3), ph = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      pos.set([min.x + r() * (max.x - min.x), min.y + r() * (max.y - min.y), min.z + r() * (max.z - min.z)], i * 3);
      // integer drift + twinkle cycles per loop (loop-safe) + phases
      ph.set([1 + Math.floor(r() * 3), r(), 2 + Math.floor(r() * 4), r()], i * 4);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("ph", new THREE.BufferAttribute(ph, 4));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uC: { value: new THREE.Vector3(1, 0.9, 0.7) }, uK: { value: 0 }, uS: { value: 30 }, uGuard: { value: new THREE.Vector4(0, -99, 0, 0) } },
      vertexShader: /* glsl */ `attribute vec4 ph; uniform float uT; uniform float uS; uniform vec4 uGuard; varying float vA;
        void main(){
          float a = 6.2831853 * (uT * ph.x + ph.y);
          vec3 p = position + vec3(0.18 * sin(a), 0.12 * sin(a * 2.0 + 1.3), 0.14 * cos(a));
          float tw = 0.55 + 0.45 * sin(6.2831853 * (uT * ph.z + ph.w));
          vA = tw * smoothstep(uGuard.w, uGuard.w * 1.6 + 0.001, length(p - uGuard.xyz));
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = uS / max(0.4, -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying float vA; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r2 = dot(q, q); float a = exp(-r2 * 3.5) * (1.0 - smoothstep(0.6, 1.0, r2)); gl_FragColor = vec4(uC * a * vA * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.pts = new THREE.Points(g, this.mat); this.pts.layers.set(NOINK); this.pts.frustumCulled = false; this.pts.renderOrder = 6; parent.add(this.pts);
  }
  /** t = a loop phase 0..1 (cyc(f, 1 / LOOP_N): one turn per loop); size in px at 1 m (scaled by the caller to the frame) */
  look(col: THREE.Color, k: number, t: number, size: number, guard?: THREE.Vector3, guardR = 0) {
    const u = this.mat.uniforms; u.uT.value = t; (u.uC.value as THREE.Vector3).set(col.r, col.g, col.b); u.uK.value = k; u.uS.value = size;
    (u.uGuard.value as THREE.Vector4).set(guard?.x ?? 0, guard?.y ?? -99, guard?.z ?? 0, guardR);
    this.pts.visible = k > 0.003;
  }
}

export class UpGlow {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  /** c = the bottom-centre on the wall, U = along the wall (unit), N = the wall normal (unit, toward the room), w wide, rise tall */
  constructor(parent: THREE.Object3D, c: THREE.Vector3, U: THREE.Vector3, N: THREE.Vector3, w: number, rise: number, off = 0.008) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 } },
      vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vU;
        void main(){ float x = abs(vU.x - 0.5) * 2.0; float side = 1.0 - smoothstep(0.55, 1.0, x); float up = exp(-vU.y * 3.2) * smoothstep(0.0, 0.06, vU.y) * (1.0 - smoothstep(0.75, 1.0, vU.y));
          gl_FragColor = vec4(uC * side * up * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
    });
    const g = new THREE.PlaneGeometry(w, rise); g.translate(0, rise / 2, 0);
    this.mesh = new THREE.Mesh(g, this.mat);
    const V = new THREE.Vector3(0, 1, 0);
    this.mesh.matrixAutoUpdate = false; this.mesh.matrix.makeBasis(U, V, N).setPosition(c.clone().addScaledVector(N, off)); this.mesh.matrixWorldNeedsUpdate = true;
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  look(col: THREE.Color, k: number) { (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mesh.visible = k > 0.003; }
}

/** a soft additive ROUND wash on a wall AROUND a circle (the lens window's warm spill on the velvet round its ring): zero inside radius r0
 *  (the glass + its park view stay crisp), peaking just outside it, fading out over `reach` metres (never a hard edge, never a beam).
 *  c = the circle centre on the wall, N = the wall normal (toward the room). */
export class RingWash {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, c: THREE.Vector3, N: THREE.Vector3, r0: number, reach: number, off = 0.01) {
    const S = 2 * (r0 + reach * 1.8);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 } },
      vertexShader: `varying vec2 vQ; void main(){ vQ = (uv - 0.5) * ${S.toFixed(4)}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vQ;
        void main(){ float d = length(vQ) - ${r0.toFixed(4)};
          float a = step(0.0, d) * smoothstep(0.0, ${(reach * 0.12).toFixed(4)}, d) * exp(-d * d / ${(reach * reach * 0.45).toFixed(5)}) * (1.0 - smoothstep(${(reach * 1.3).toFixed(4)}, ${(reach * 1.8).toFixed(4)}, d));
          gl_FragColor = vec4(uC * a * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(S, S), this.mat);
    const n = N.clone().normalize(), up = Math.abs(n.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
    const U = new THREE.Vector3().crossVectors(up, n).normalize(), V = new THREE.Vector3().crossVectors(n, U);
    this.mesh.matrixAutoUpdate = false; this.mesh.matrix.makeBasis(U, V, n).setPosition(c.clone().addScaledVector(n, off)); this.mesh.matrixWorldNeedsUpdate = true;
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  look(col: THREE.Color, k: number) { (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mesh.visible = k > 0.003; }
}
