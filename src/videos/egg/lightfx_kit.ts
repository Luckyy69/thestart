// OWNER: agent a (lightfx). Soft round light: Glows (billboards), Pool (additive, flat), ShadePool (multiply, flat). Trimmed copy (blocks/lightfx_kit.ts).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";

/** soft round glows: camera-facing additive billboards. Per item: position, size, colour (x intensity, set per frame)
 *  and a bias (metres pulled toward the lens: + sits in front of its source, - tucks behind it as a rim halo) */
export type GlowItem = { p: THREE.Vector3; s: number; bias?: number };
export class Glows {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; private C: THREE.InstancedBufferAttribute; private P: THREE.InstancedBufferAttribute;
  n: number;
  constructor(parent: THREE.Object3D, items: GlowItem[], near = 0.5, depthTest = true) {
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry(), n = (this.n = items.length);
    g.index = q.index; g.setAttribute("position", q.getAttribute("position"));
    const P = new Float32Array(n * 4), B = new Float32Array(n), Cc = new Float32Array(n * 3);
    items.forEach((it, i) => { P.set([it.p.x, it.p.y, it.p.z, it.s], i * 4); B[i] = it.bias ?? 0; });
    this.P = new THREE.InstancedBufferAttribute(P, 4); this.C = new THREE.InstancedBufferAttribute(Cc, 3);
    g.setAttribute("iP", this.P); g.setAttribute("iB", new THREE.InstancedBufferAttribute(B, 1)); g.setAttribute("iC", this.C);
    g.instanceCount = n;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uNear: { value: near } },
      vertexShader: /* glsl */ `attribute vec4 iP; attribute float iB; attribute vec3 iC; uniform float uNear; varying vec3 vC; varying vec2 vQ;
        void main(){
          vec3 p = iP.xyz; vec3 toC = normalize(cameraPosition - p); p += toC * iB;
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 w = p + (right * position.x + up * position.y) * iP.w;
          float dist = length(cameraPosition - p);
          vQ = position.xy * 2.0; vC = iC * smoothstep(uNear, uNear * 2.4, dist);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `varying vec3 vC; varying vec2 vQ; void main(){ float r2 = dot(vQ, vQ); float a = exp(-r2 * 7.0) * 0.75 + exp(-r2 * 2.6) * 0.3; a *= 1.0 - smoothstep(0.75, 1.0, r2); gl_FragColor = vec4(vC * a, 1.0); }`,
      transparent: true, depthWrite: false, depthTest, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; parent.add(this.mesh);
  }
  col(i: number, c: THREE.Color, k: number) { this.C.setXYZ(i, c.r * k, c.g * k, c.b * k); }
  pos(i: number, p: THREE.Vector3, s?: number) { this.P.setXYZ(i, p.x, p.y, p.z); if (s !== undefined) this.P.setW(i, s); this.P.needsUpdate = true; }
  commit(visible: boolean) { this.C.needsUpdate = true; this.mesh.visible = visible; }
}

/** a soft additive pool lying flat on a floor / surface (normal up), radii rx / rz */
export class Pool {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3() }, uK: { value: 0 } },
      vertexShader: `varying vec2 vQ; void main(){ vQ = position.xy * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vQ; void main(){ float r2 = dot(vQ, vQ); float a = exp(-r2 * 3.0) * (1.0 - smoothstep(0.7, 1.0, r2)); gl_FragColor = vec4(uC * a * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    this.mesh.rotation.x = -Math.PI / 2; this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  set(p: THREE.Vector3, rx: number, rz: number, col: THREE.Color, k: number) {
    this.mesh.position.copy(p); this.mesh.scale.set(2 * rx, 2 * rz, 1);
    (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mesh.visible = k > 0.003;
  }
}

/** a soft MULTIPLY pool on the ground (normal up), radii rx / rz: dst *= mix(1, col, k * mask) (only darkens / cools) */
export class ShadePool {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 } },
      vertexShader: `varying vec2 vQ; void main(){ vQ = position.xy * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vQ;
        void main(){ float r2 = dot(vQ, vQ); float a = (1.0 - smoothstep(0.25, 1.0, r2)); gl_FragColor = vec4(mix(vec3(1.0), uC, clamp(uK * a, 0.0, 1.0)), 1.0); }`,
      transparent: true, depthWrite: false, fog: false,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor,
      blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -4,   // (no slope factor: seen edge-on it would print a line through the hills in front)
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    this.mesh.rotation.x = -Math.PI / 2; this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 3; parent.add(this.mesh);
  }
  set(p: THREE.Vector3, rx: number, rz: number, col: THREE.Color, k: number) {
    this.mesh.position.copy(p); this.mesh.scale.set(2 * rx, 2 * rz, 1);
    (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mesh.visible = k > 0.003;
  }
}


/** ONE soft round WAVE ring in the xy plane (additive, a wide gaussian band: no edge): radius r (m), width w; it fades out above topY (local) so it never reaches the watermark corner */
export class Wave {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, private S: number, topY: number) {
    this.mat = new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Vector3() }, uR: { value: 0 }, uW: { value: 1 }, uTop: { value: topY } }, vertexShader: "varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }", fragmentShader: "uniform vec3 uC; uniform float uR, uW, uTop; varying vec2 vQ; void main(){ float d = ( length( vQ ) - uR ) / uW; float a = exp( - d * d * ( d > 0.0 ? 5.0 : 1.6 ) ) * ( 1.0 - smoothstep( uTop - 0.9, uTop, vQ.y ) ); gl_FragColor = vec4( uC * a, 1.0 ); }", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(S, S), this.mat); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 8; parent.add(this.mesh);
  }
  set(p: THREE.Vector3, r: number, w: number, col: THREE.Color, k: number) { this.mesh.visible = k > 0.003 && r > 0; this.mesh.position.copy(p); this.mat.uniforms.uR.value = r; this.mat.uniforms.uW.value = w; (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r * k, col.g * k, col.b * k); void this.S; }
}
