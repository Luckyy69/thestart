// OWNER: agent a (looks). Light-you-can-see blocks for "Baby Memory" (NOINK, depthWrite false, deterministic; nothing has a hard edge):
//   LoopMotes  golden dust motes in a box drifting on LOOP-SAFE clocks (from stomach lightfx_smkit), soft round dots that twinkle; motes
//              inside a guard sphere (a face) fade out.
//   FogBank    THE FOG BANK: n soft ROUND camera-facing billow puffs (normal alpha: a pearly white-lilac veil lit gold on the sun side), each
//              puff a feathered gaussian disc (never a card edge), drifting slowly; per-puff density from a depth profile, a soft hole
//              that PARTS along a line (the first memory), a fade near the lens and a screen-space GUARD round up to 3 points (a sign's
//              key word stays readable / clear).
//   Patch      a feathered additive light PATCH on a surface with 4 given corners (the window's sun on the floor): a soft rounded quad,
//              optional soft cross-bar gaps (the window's mullions), never a hard edge.
//   VPool      a soft additive elliptical glow lying ON a wall (normal N): the work-lamps' feathered pools on the shelves + the wall.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";

export class LoopMotes {
  pts: THREE.Points; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, n: number, seed: number, min: THREE.Vector3, max: THREE.Vector3) {
    let s = seed; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const pos = new Float32Array(n * 3), ph = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      pos.set([min.x + r() * (max.x - min.x), min.y + r() * (max.y - min.y), min.z + r() * (max.z - min.z)], i * 3);
      ph.set([1 + Math.floor(r() * 3), r(), 2 + Math.floor(r() * 4), r()], i * 4);   // integer drift + twinkle cycles per loop (loop-safe)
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
  /** t = a phase 0..1 (in the loop: cyc(f, 1 / LOOP_N)); size in px at 1 m */
  look(col: THREE.Color, k: number, t: number, size: number, guard?: THREE.Vector3, guardR = 0) {
    const u = this.mat.uniforms; u.uT.value = t; (u.uC.value as THREE.Vector3).set(col.r, col.g, col.b); u.uK.value = k; u.uS.value = size;
    (u.uGuard.value as THREE.Vector4).set(guard?.x ?? 0, guard?.y ?? -99, guard?.z ?? 0, guardR);
    this.pts.visible = k > 0.003;
  }
}

/** THE FOG BANK. Puffs are seeded in a box (world min / max); dens(z) is applied per puff on the CPU (a depth profile); the shader adds the
 *  drift, the parting hole, the lens fade and the guards. Colour: shade (cool) -> lit (warm) by how much the puff faces the sun. */
export class FogBank {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  /** place(r) -> [x, y, z, size (m), density] per puff (world) */
  constructor(parent: THREE.Object3D, n: number, seed: number, place: (r: () => number) => [number, number, number, number, number]) {
    let s = seed; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry();
    g.index = q.index; g.setAttribute("position", q.getAttribute("position"));
    const P = new Float32Array(n * 4), D = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { const [x, y, z, sz, d] = place(r); P.set([x, y, z, sz], i * 4); D.set([d, r()], i * 2); }
    g.setAttribute("iP", new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute("iD", new THREE.InstancedBufferAttribute(D, 2));
    g.instanceCount = n;
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uT: { value: 0 }, uK: { value: 0 }, uLit: { value: new THREE.Vector3(1, 0.9, 0.8) }, uShade: { value: new THREE.Vector3(0.9, 0.9, 1) }, uSun: { value: new THREE.Vector3(0, 0, -1) },
        uPart: { value: new THREE.Vector4(0, 0, 0, 0) }, uPartK: { value: 0 }, uGuard: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uGuardS: { value: new THREE.Vector3(1, 1, 1) }, uAspect: { value: 1440 / 2560 },
      },
      vertexShader: /* glsl */ `attribute vec4 iP; attribute vec2 iD; uniform float uT; uniform vec4 uPart; uniform float uPartK; uniform vec4 uGuard[3]; uniform vec3 uGuardS; uniform float uAspect;
        varying vec2 vQ; varying float vA;
        void main(){
          vec3 p = iP.xyz;
          float ph = iD.y * 6.2831853;
          p += vec3(0.22 * sin(uT * 0.021 + ph), 0.05 * sin(uT * 0.033 + ph * 1.7), 0.12 * cos(uT * 0.017 + ph));
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          float sz = iP.w * (1.0 + 0.06 * sin(uT * 0.05 + ph * 3.0));
          vec3 w = p + (right * position.x + up * position.y) * sz;
          vQ = position.xy * 2.0;
          // the PARTING: puffs near the line (uPart.xy = a point on the path, uPart.z = its x-slope per -z metre, w = width) thin out
          float dx = abs(p.x - (uPart.x + uPart.z * (uPart.y - p.z)));
          float part = uPartK * (1.0 - smoothstep(uPart.w * 0.5, uPart.w * 1.6, dx)) * smoothstep(uPart.y + 0.5, uPart.y - 1.5, p.z);
          float dc = length(cameraPosition - p);
          float near = smoothstep(0.8 + sz * 0.35, 2.2 + sz * 0.6, dc);
          vec4 cp = projectionMatrix * viewMatrix * vec4(p, 1.0);
          vec2 sp = cp.xy / max(0.01, cp.w);
          float gk = 1.0;
          for (int k = 0; k < 3; k++) {
            if (uGuard[k].w <= 0.0) continue;
            vec4 gc = projectionMatrix * viewMatrix * vec4(uGuard[k].xyz, 1.0);
            if (gc.w <= 0.0) continue;
            vec2 gs = gc.xy / gc.w;
            float rad = uGuard[k].w;   // NDC radius
            float infront = smoothstep(-0.3, 0.3, gc.w - cp.w);   // only puffs nearer the lens than the guarded point
            float d = length(vec2((sp.x - gs.x) / uAspect, sp.y - gs.y));
            float rr = rad + 0.5 * sz / max(0.5, cp.w);
            gk *= 1.0 - uGuardS[k] * infront * (1.0 - smoothstep(rr * 0.55, rr * 1.15, d));
          }
          vA = iD.x * near * gk * (1.0 - part);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: /* glsl */ `uniform float uK; uniform vec3 uLit; uniform vec3 uShade; varying vec2 vQ; varying float vA;
        void main(){
          float r2 = dot(vQ, vQ);
          float a = (1.0 - smoothstep(0.0, 1.0, r2)) * (0.7 + 0.3 * exp(-r2 * 2.5));   // (QA B5) soft feathered puffs: never hard 'stones'
          vec3 c = mix(uShade, uLit, smoothstep(-0.9, 0.7, vQ.y * 0.8 + vQ.x * 0.3));
          gl_FragColor = vec4(c, a * vA * uK); }`,
      transparent: true, depthWrite: false, depthTest: true, fog: false,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; parent.add(this.mesh);
  }
  look(k: number, t: number, lit: THREE.Color, shade: THREE.Color) {
    const u = this.mat.uniforms; u.uK.value = k; u.uT.value = t;
    (u.uLit.value as THREE.Vector3).set(lit.r, lit.g, lit.b); (u.uShade.value as THREE.Vector3).set(shade.r, shade.g, shade.b);
    this.mesh.visible = k > 0.003;
  }
  /** the parting line (world: x at z0, x-slope per metre toward -z, width) + strength */
  part(x0: number, z0: number, slope: number, w: number, k: number) { (this.mat.uniforms.uPart.value as THREE.Vector4).set(x0, z0, slope, w); this.mat.uniforms.uPartK.value = k; }
  /** up to 3 guards: world point, NDC radius (0 = off), strength (1 = fully clear, 0.7 = a thin veil stays) */
  guards(G: [THREE.Vector3, number, number][]) {
    const u = this.mat.uniforms.uGuard.value as THREE.Vector4[], s = this.mat.uniforms.uGuardS.value as THREE.Vector3;
    for (let i = 0; i < 3; i++) { const q = G[i]; if (q) { u[i].set(q[0].x, q[0].y, q[0].z, q[1]); s.setComponent(i, q[2]); } else u[i].set(0, 0, 0, 0); }
  }
}

/** a feathered additive patch on a surface: corners a (u0 v0), b (u1 v0), c (u1 v1), d (u0 v1); feather = the soft border (uv units);
 *  bars = soft gaps at u = 0.5 and v = 0.5 (0 = none) */
export class Patch {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; geo: THREE.BufferGeometry;
  constructor(parent: THREE.Object3D, feather = 0.18, bars = 0.05) {
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(12), 3));
    this.geo.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    this.geo.setIndex([0, 1, 2, 0, 2, 3]);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3() }, uK: { value: 0 } },
      vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vU;
        void main(){
          vec2 e = min(vU, 1.0 - vU);
          float a = smoothstep(0.0, ${feather.toFixed(3)}, e.x) * smoothstep(0.0, ${feather.toFixed(3)}, e.y);
          ${bars > 0 ? `a *= 1.0 - 0.75 * (1.0 - smoothstep(${(bars * 0.3).toFixed(3)}, ${bars.toFixed(3)}, abs(vU.x - 0.5))); a *= 1.0 - 0.75 * (1.0 - smoothstep(${(bars * 0.3).toFixed(3)}, ${bars.toFixed(3)}, abs(vU.y - 0.5)));` : ""}
          gl_FragColor = vec4(uC * a * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    this.mesh = new THREE.Mesh(this.geo, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  corners(P: THREE.Vector3[]) { const p = this.geo.getAttribute("position") as THREE.BufferAttribute; P.forEach((v, i) => p.setXYZ(i, v.x, v.y, v.z)); p.needsUpdate = true; }
  look(col: THREE.Color, k: number) { (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mesh.visible = k > 0.003; }
}

/** a soft additive ellipse lying on a wall: centre c, in-plane unit axes U / V (normal = U x V, pushed `off` along it), radii ru / rv */
export class VPool {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, c: THREE.Vector3, U: THREE.Vector3, V: THREE.Vector3, ru: number, rv: number, off = 0.01) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3() }, uK: { value: 0 } },
      vertexShader: `varying vec2 vQ; void main(){ vQ = position.xy * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vQ; void main(){ float r2 = dot(vQ, vQ); float a = exp(-r2 * 2.8) * (1.0 - smoothstep(0.65, 1.0, r2)); gl_FragColor = vec4(uC * a * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    const N = new THREE.Vector3().crossVectors(U, V).normalize();
    this.mesh.matrixAutoUpdate = false;
    this.mesh.matrix.makeBasis(U.clone().multiplyScalar(2 * ru), V.clone().multiplyScalar(2 * rv), N).setPosition(c.clone().addScaledVector(N, off));
    this.mesh.matrixWorldNeedsUpdate = true;
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  look(col: THREE.Color, k: number) { (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mesh.visible = k > 0.003; }
}
