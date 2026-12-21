// OWNER: looks agent (asleep). Light-you-can-see building blocks for lightfx.ts (all NOINK, transparent, depthWrite
// false, deterministic). Copied from onion/lightfx_kit.ts (Shaft, Motes, Glows, Pool, Caustics, WallCaus, Mist), NEW here:
//   ShadePool a soft MULTIPLY pool lying on the ground (the giant butt's cool shadow): it only ever darkens + cools, with
//             a soft round edge (never a hard disc).
//   WallWash  a soft additive light spill on a wall AROUND a rectangle (a screen's glow on the wall it hangs on): zero
//             inside the rectangle (the screen + its text stay crisp), fading out softly past its edges.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";

export type C3 = [number, number, number];
const NOISE = /* glsl */ `
  float lh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(lh(i), lh(i + vec2(1.0, 0.0)), f.x), mix(lh(i + vec2(0.0, 1.0)), lh(i + vec2(1.0, 1.0)), f.x), f.y); }`;
/** the cross-section mask in box-local coords (lp.xy in -0.5..0.5, a = 0..1 along the light): uRep soft ellipses side
 *  by side along x (uEll.xy = their radii in box units at taper 1, uEll.z = the soft edge width as a fraction of the
 *  radius), radius x mix(uTaper.x, uTaper.y, a) */
const MASK = /* glsl */ `
  uniform vec4 uEll; uniform float uRep; uniform vec2 uTaper;
  float shaftMask(vec2 q, float a){
    float s = max(1e-3, mix(uTaper.x, uTaper.y, a));
    float qx = q.x;
    if (uRep > 1.5) qx = (fract((q.x + 0.5) * uRep) - 0.5) / uRep;
    float e = length(vec2(qx / (uEll.x * s), q.y / (uEll.y * s)));
    return 1.0 - smoothstep(1.0 - uEll.z, 1.0, e);
  }`;

/** a ray-marched haze volume: the parallelepiped spanned by U * w, V * h at centre c (the light's entry face) extruded
 *  along the travel direction d for len metres. */
export class Shaft {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; inv = new THREE.Matrix3(); cen = new THREE.Vector3();
  constructor(parent: THREE.Object3D, steps = 22) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uInv: { value: this.inv }, uCen: { value: this.cen }, uHC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 }, uT: { value: 0 },
        uMin: { value: new THREE.Vector3(-1e4, -1e4, -1e4) }, uMax: { value: new THREE.Vector3(1e4, 1e4, 1e4) }, uOrg: { value: new THREE.Vector3() },
        uCyl: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uGuard: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) },
        uY0: { value: 0 }, uEll: { value: new THREE.Vector4(0.5, 0.5, 0.6, 0) }, uRep: { value: 1 }, uTaper: { value: new THREE.Vector2(1, 1) },
        uFall: { value: new THREE.Vector2(0.55, 1.0) }, uIn: { value: 0.05 }, uCap: { value: 0.2 }, uNz: { value: 0.5 }, uNear: { value: new THREE.Vector2(0.35, 1.3) }, uFront: { value: 0 },
      },
      vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `uniform mat3 uInv; uniform vec3 uCen; uniform vec3 uHC; uniform float uK; uniform float uT; uniform vec3 uMin; uniform vec3 uMax;
        uniform vec3 uOrg; uniform vec4 uCyl[3]; uniform vec4 uGuard[4]; uniform float uY0; uniform vec2 uFall; uniform float uIn; uniform float uCap;
        uniform float uNz; uniform vec2 uNear; uniform float uFront; varying vec3 vW;
        ${NOISE}
        ${MASK}
        // soft keep-out behind a character standing in the light (knuckle): only the part of the ray BEYOND its closest
        // approach to the character's axis is hidden, with a soft rim
        float keep(vec3 ro, vec3 rd, vec4 c, float t){
          if (c.z <= 0.0) return 0.0;
          vec2 o = c.xy - ro.xz; vec2 d = rd.xz; float a = max(dot(d, d), 1e-6);
          float tc = dot(o, d) / a; float dm = length(o - d * tc);
          float y = ro.y + rd.y * tc; float hy = smoothstep(c.w + 0.06, c.w - 0.32, y) * step(uY0, y);
          return (0.8 + 0.18 * step(0.001, uFront)) * (1.0 - smoothstep(c.z * 0.45, c.z * 1.3, dm)) * smoothstep(tc - c.z * 0.6 - uFront, tc + c.z * 0.2 - uFront * 0.75, t) * hy * step(0.0, tc); }
        // per-ray guard: a ray that passes near a face / a sign (in front of it or not) loses most of its haze
        // (a NEGATIVE radius = a TIGHT guard: only the object's own silhouette is kept clean, the light shows right round it)
        float guard(vec3 ro, vec3 rd, vec4 g){
          if (g.w == 0.0) return 0.0;
          vec3 o = g.xyz - ro; float tc = dot(o, rd); if (tc < 0.0) return 0.0;
          float dm = length(o - rd * tc);
          if (g.w < 0.0) return 1.0 - smoothstep(-g.w * 0.85, -g.w * 1.25, dm);
          return 1.0 - smoothstep(g.w * 0.3, g.w * 2.6, dm); }
        void main(){
          vec3 rd = normalize(vW - cameraPosition);
          vec3 rl = uInv * rd + vec3(1e-6); vec3 cl = uInv * (cameraPosition - uCen); vec3 pl = uInv * (vW - uCen);
          bool inside = all(lessThan(abs(cl), vec3(0.5)));
          if (gl_FrontFacing == inside) { gl_FragColor = vec4(0.0); return; }
          vec3 te = (sign(rl) * 0.5 - pl) / rl; float tB = max(min(min(te.x, te.y), te.z), 0.0);
          vec3 p0 = vW;
          if (inside) { p0 = cameraPosition; tB = length(vW - cameraPosition); }
          float gk = 0.0;
          for (int k = 0; k < 4; k++) gk = max(gk, guard(cameraPosition, rd, uGuard[k]));
          if (gk > 0.999) { gl_FragColor = vec4(0.0); return; } // (continuous: the haze below already falls to 0 here)
          float acc = 0.0; float dt = tB / ${steps}.0;
          float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          for (int i = 0; i < ${steps}; i++) {
            vec3 p = p0 + rd * ((float(i) + jit) * dt);
            if (any(lessThan(p, uMin)) || any(greaterThan(p, uMax))) continue;
            vec3 lp = uInv * (p - uCen);
            float along = clamp(lp.z + 0.5, 0.0, 1.0);
            float fall = smoothstep(0.0, uIn, along) * (1.0 - smoothstep(uFall.x, uFall.y, along)) * (1.0 - 0.35 * along);
            vec3 pq = p - uOrg;
            float nz = mix(1.0, 0.35 + 1.3 * vn(pq.xz * 1.7 + vec2(pq.y * 1.3 - uT * 0.08, uT * 0.035)), uNz);
            float tt = (float(i) + jit) * dt, hid = 0.0;
            for (int k = 0; k < 3; k++) hid = max(hid, keep(p0, rd, uCyl[k], tt));
            acc += shaftMask(lp.xy, along) * fall * nz * (1.0 - hid) * smoothstep(uNear.x, uNear.y, length(p - cameraPosition));
          }
          vec3 hc = uHC * acc * dt * uK * (1.0 - gk); // FULL fade toward a guard (no clean disc inside a veil)
          hc = uCap * (vec3(1.0) - exp(-hc / uCap));   // soft saturation cap: the haze can never build into a flat veil
          gl_FragColor = vec4(hc, 1.0);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    });
    this.mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), this.mat);
    this.mesh.matrixAutoUpdate = false; this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
    parent.add(this.mesh);
  }
  private basis(c: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, e: THREE.Vector3) {
    // (weight) the box must be RIGHT-handed: a mirrored basis flips the rasteriser's front faces and the ray-march then starts on the
    // far face (an invisible shaft). The cross-section masks are symmetric in U, so flipping U changes nothing else.
    if (new THREE.Vector3().crossVectors(a, b).dot(e) < 0) a = a.clone().negate();
    this.cen.copy(c).addScaledVector(e, 0.5);
    const m = new THREE.Matrix4().makeBasis(a, b, e).setPosition(this.cen);
    this.mesh.matrix.copy(m); this.mesh.matrixWorldNeedsUpdate = true;
    this.inv.setFromMatrix4(m).invert();
  }
  /** a ROW of n soft ovals (each w x h, centres `pitch` apart along U, the row centred on c) extruded along unit d */
  windows(c: THREE.Vector3, U: THREE.Vector3, V: THREE.Vector3, w: number, h: number, n: number, pitch: number, d: THREE.Vector3, len: number, soft = 0.55) {
    const W = n * pitch;
    this.basis(c, U.clone().multiplyScalar(W), V.clone().multiplyScalar(h * 1.15), d.clone().multiplyScalar(len));
    const u = this.mat.uniforms; (u.uEll.value as THREE.Vector4).set((0.5 * w) / W, 0.5 / 1.15, soft, 0); u.uRep.value = n; (u.uTaper.value as THREE.Vector2).set(1, 1);
  }
  /** a soft CONE / tapered round shaft: start disc centre c (radius r0) along unit d for len metres (radius r1 there) */
  cone(c: THREE.Vector3, d: THREE.Vector3, len: number, r0: number, r1: number, soft = 0.8) {
    const R = Math.max(r0, r1), U = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize();
    const V = new THREE.Vector3().crossVectors(U, d).normalize();
    this.basis(c, U.multiplyScalar(2 * R), V.multiplyScalar(2 * R), d.clone().multiplyScalar(len));
    const u = this.mat.uniforms; (u.uEll.value as THREE.Vector4).set(0.5, 0.5, soft, 0); u.uRep.value = 1; (u.uTaper.value as THREE.Vector2).set(r0 / R, r1 / R);
  }
  room(min: THREE.Vector3Tuple, max: THREE.Vector3Tuple, org: THREE.Vector3Tuple) {
    (this.mat.uniforms.uMin.value as THREE.Vector3).set(...min); (this.mat.uniforms.uMax.value as THREE.Vector3).set(...max); this.mat.uniforms.uY0.value = min[1];
    (this.mat.uniforms.uOrg.value as THREE.Vector3).set(...org);
  }
  /** fade-out along the light (fraction of len: starts, ends), fade-in length, saturation cap, noise amount */
  shape(fall: [number, number], fin = 0.05, cap = 0.2, nz = 0.5) {
    const u = this.mat.uniforms; (u.uFall.value as THREE.Vector2).set(...fall); u.uIn.value = fin; u.uCap.value = cap; u.uNz.value = nz;
  }
  /** characters standing in the light: [x, z, radius, top y] (radius 0 = unused) */
  cyl(c: [number, number, number, number][]) { const u = this.mat.uniforms.uCyl.value as THREE.Vector4[]; for (let i = 0; i < 3; i++) u[i].set(...(c[i] ?? [0, 0, 0, 0])); }
  /** also hide the haze IN FRONT of a cyl character (metres before its axis; 0 = only behind it) */
  front(m: number) { this.mat.uniforms.uFront.value = m; }
  /** faces / signs to keep clean: [x, y, z, radius] (radius 0 = unused; a negative radius = a TIGHT guard round that radius) */
  guard(g: [number, number, number, number][]) { const u = this.mat.uniforms.uGuard.value as THREE.Vector4[]; for (let i = 0; i < 4; i++) u[i].set(...(g[i] ?? [0, 0, 0, 0])); }
  look(col: THREE.Color, k: number, t: number) {
    (this.mat.uniforms.uHC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mat.uniforms.uT.value = t;
    this.mesh.visible = k > 0.003;
  }
}

const rng = (seed: number) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/** dust motes seeded inside a Shaft's box; each glows by how deep inside the light it drifts (clipped to the room) */
export class Motes {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, sh: Shaft, n: number, seed: number, size = 1) {
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry();
    g.index = q.index; g.setAttribute("position", q.getAttribute("position"));
    const r = rng(seed), P = new Float32Array(n * 3), D = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      P.set([r() - 0.5, r() - 0.5, Math.pow(r(), 1.3) * 0.85 - 0.5], i * 3); // box-local (mapped by the shaft's matrix)
      D.set([r(), (0.006 + 0.01 * r() * r()) * size, 0.6 + 0.8 * r(), r()], i * 4);
    }
    g.setAttribute("iP", new THREE.InstancedBufferAttribute(P, 3)); g.setAttribute("iS", new THREE.InstancedBufferAttribute(D, 4));
    g.instanceCount = n;
    const su = sh.mat.uniforms;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uInv: su.uInv, uCen: su.uCen, uMin: su.uMin, uMax: su.uMax, uEll: su.uEll, uRep: su.uRep, uTaper: su.uTaper, uFwd: { value: new THREE.Matrix4() },
        uHC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 }, uT: { value: 0 } },
      vertexShader: /* glsl */ `attribute vec3 iP; attribute vec4 iS; uniform mat3 uInv; uniform vec3 uCen; uniform vec3 uMin; uniform vec3 uMax; uniform mat4 uFwd;
        uniform vec3 uHC; uniform float uK; uniform float uT; varying vec3 vC; varying vec2 vQ;
        ${MASK}
        void main(){
          float ph = iS.x * 6.2832, sp = iS.z;
          vec3 p = (uFwd * vec4(iP, 1.0)).xyz + vec3(sin(uT * 0.21 * sp + ph) * 0.14 + sin(uT * 0.09 + ph * 3.0) * 0.05,
            sin(uT * 0.13 * sp + ph * 2.0) * 0.1 - 0.02 * uT * sp, cos(uT * 0.19 * sp + ph * 1.3) * 0.14);
          vec3 lp = uInv * (p - uCen);
          float a = clamp(lp.z + 0.5, 0.0, 1.0);
          float inB = shaftMask(lp.xy, a) * smoothstep(-0.5, -0.45, lp.z) * (1.0 - smoothstep(0.15, 0.45, lp.z));
          if (any(lessThan(p, uMin)) || any(greaterThan(p, uMax))) inB = 0.0;
          float tw = 0.55 + 0.45 * sin(uT * (1.3 + 2.2 * iS.w) + ph * 5.0);
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          float dist = length(cameraPosition - p); float s = iS.y * max(1.0, dist * 0.25);
          vec3 w = p + (right * position.x + up * position.y) * s;
          vQ = position.xy * 2.0; vC = uHC * uK * inB * tw * smoothstep(0.45, 1.1, dist) / max(1.0, dist * 0.25);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `varying vec3 vC; varying vec2 vQ; void main(){ float a = exp(-dot(vQ, vQ) * 3.5); gl_FragColor = vec4(vC * a, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; parent.add(this.mesh);
  }
  follow(sh: Shaft) { this.mat.uniforms.uFwd.value.copy(sh.mesh.matrix); }
  look(col: THREE.Color, k: number, t: number) {
    (this.mat.uniforms.uHC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mat.uniforms.uT.value = t;
    this.mesh.visible = k > 0.003;
  }
}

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

/** a faint animated CAUSTIC shimmer on a flat disc (light through a rippling membrane), soft radial falloff */
export class Caustics {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, seg = 48) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 }, uT: { value: 0 }, uSc: { value: 1.6 }, uR: { value: new THREE.Vector3(0, 0, 1) } },
      vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `uniform vec3 uC; uniform float uK; uniform float uT; uniform float uSc; uniform vec3 uR; varying vec3 vW;
        float caus(vec2 p, float t){
          p = mod(p, 6.28318) - 250.0; vec2 i = p; float c = 1.0; float inten = 0.006;
          for (int n = 0; n < 4; n++) {
            float tt = t * (1.0 - (3.5 / float(n + 1)));
            i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
            c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
          }
          c /= 4.0; c = 1.17 - pow(c, 1.4); return clamp(pow(abs(c), 7.0), 0.0, 1.5);
        }
        void main(){
          vec2 l = vW.xz - uR.xy;                          // local coords: no float drift at x 1000
          float c = caus(l * uSc + 11.0, uT * 0.55);
          float rad = 1.0 - smoothstep(uR.z * 0.45, uR.z, length(l));
          float near = smoothstep(0.4, 1.4, length(cameraPosition - vW));
          gl_FragColor = vec4(uC * c * rad * near * uK, 1.0);
        }`,
      transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, fog: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    this.mesh = new THREE.Mesh(new THREE.CircleGeometry(1, seg).rotateX(-Math.PI / 2), this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  place(c: THREE.Vector3, r: number, sc = 1.6) {
    this.mesh.position.copy(c); this.mesh.scale.setScalar(r);
    const u = this.mat.uniforms; u.uSc.value = sc; (u.uR.value as THREE.Vector3).set(c.x, c.z, r);
  }
  look(col: THREE.Color, k: number, t: number) {
    (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mat.uniforms.uT.value = t;
    this.mesh.visible = k > 0.003;
  }
}

const CAUS_FN = /* glsl */ `
  float caus(vec2 p, float t){
    p = mod(p, 6.28318) - 250.0; vec2 i = p; float c = 1.0; float inten = 0.006;
    for (int n = 0; n < 4; n++) {
      float tt = t * (1.0 - (3.5 / float(n + 1)));
      i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
    }
    c /= 4.0; c = 1.17 - pow(c, 1.4); return clamp(pow(abs(c), 7.0), 0.0, 1.5);
  }`;

/** a caustic shimmer on an oriented w x h rectangle (centre c, its in-plane axes U / V, unit): walls + ceilings. A soft
 *  round hole (world centre + radius) keeps a window clean; the edges fade softly (never a hard rectangle). */
export class WallCaus {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, c: THREE.Vector3, U: THREE.Vector3, V: THREE.Vector3, w: number, h: number, hole?: [THREE.Vector3, number]) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 }, uT: { value: 0 }, uSc: { value: 2.2 },
        uHole: { value: hole ? hole[0].clone() : new THREE.Vector3(0, -1e4, 0) }, uHR: { value: hole ? hole[1] : 0 }, uLow: { value: -1e4 } },
      vertexShader: `varying vec2 vQ; varying vec3 vW; void main(){ vQ = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `uniform vec3 uC; uniform float uK; uniform float uT; uniform float uSc; uniform vec3 uHole; uniform float uHR; uniform float uLow;
        varying vec2 vQ; varying vec3 vW;
        ${CAUS_FN}
        void main(){
          vec2 q = vQ * vec2(${(w / 1).toFixed(3)}, ${(h / 1).toFixed(3)});
          float c = caus(q * uSc + 7.0, uT * 0.6);
          vec2 e = min(vQ, 1.0 - vQ); float edge = smoothstep(0.0, 0.12, e.x) * smoothstep(0.0, 0.12, e.y);
          float hole = uHR > 0.0 ? smoothstep(uHR, uHR * 1.35, length(vW - uHole)) : 1.0;
          float low = smoothstep(uLow - 0.05, uLow + 0.25, vW.y);                // only above the water line
          float near = smoothstep(0.35, 1.2, length(cameraPosition - vW));
          gl_FragColor = vec4(uC * c * edge * hole * low * near * uK, 1.0);
        }`,
      transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    const N = new THREE.Vector3().crossVectors(U, V).normalize();
    this.mesh.matrixAutoUpdate = false;
    this.mesh.matrix.makeBasis(U.clone().multiplyScalar(w), V.clone().multiplyScalar(h), N).setPosition(c);
    this.mesh.matrixWorldNeedsUpdate = true;
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  /** colour, strength, time, the water line (world y: no shimmer below it) */
  look(col: THREE.Color, k: number, t: number, low = -1e4) {
    const u = this.mat.uniforms; (u.uC.value as THREE.Vector3).set(col.r, col.g, col.b); u.uK.value = k; u.uT.value = t; u.uLow.value = low;
    this.mesh.visible = k > 0.003;
  }
}

/** low ground MIST: n stacked horizontal layers (y0 .. y1 above org) over a w x d area centred on org, drifting noise,
 *  faded near the lens, with distance and inside up to 3 soft round holes (x, z, radius) */
export class Mist {
  group = new THREE.Group(); mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, org: THREE.Vector3, w: number, d: number, y0: number, y1: number, n = 3) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 }, uT: { value: 0 }, uOrg: { value: org.clone() },
        uHole: { value: [0, 1, 2].map(() => new THREE.Vector3(0, 0, 0)) } },
      vertexShader: `attribute float aL; varying vec3 vW; varying float vL; void main(){ vL = aL; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `uniform vec3 uC; uniform float uK; uniform float uT; uniform vec3 uOrg; uniform vec3 uHole[3]; varying vec3 vW; varying float vL;
        ${NOISE}
        void main(){
          vec2 l = vW.xz - uOrg.xz;
          float n = vn(l * 0.55 + vec2(uT * 0.05 + vL * 3.1, vL * 5.7)) * 0.65 + vn(l * 1.4 - vec2(uT * 0.03, vL * 2.3 - uT * 0.02)) * 0.35;
          n = smoothstep(0.32, 0.85, n);
          float dc = length(cameraPosition - vW);
          float near = smoothstep(0.9, 2.6, dc), far = 1.0 - smoothstep(9.0, 16.0, dc);
          float h = 1.0;
          for (int k = 0; k < 3; k++) if (uHole[k].z > 0.0) h *= smoothstep(uHole[k].z * 0.55, uHole[k].z * 1.25, length(vW.xz - uHole[k].xy));
          float edge = 1.0 - smoothstep(0.7, 1.0, max(abs(l.x) / ${(w / 2).toFixed(2)}, abs(l.y) / ${(d / 2).toFixed(2)}));
          gl_FragColor = vec4(uC * n * near * far * h * edge * uK, 1.0);
        }`,
      transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
    });
    for (let i = 0; i < n; i++) {
      const g = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2);
      g.setAttribute("aL", new THREE.Float32BufferAttribute(new Array(g.getAttribute("position").count).fill(i / Math.max(1, n - 1)), 1));
      const m = new THREE.Mesh(g, this.mat);
      m.position.set(org.x, org.y + y0 + ((y1 - y0) * i) / Math.max(1, n - 1), org.z);
      m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 3; this.group.add(m);
    }
    parent.add(this.group);
  }
  /** soft holes: [x, z, radius] (world) */
  holes(h: [number, number, number][]) { const u = this.mat.uniforms.uHole.value as THREE.Vector3[]; for (let i = 0; i < 3; i++) u[i].set(...(h[i] ?? [0, 0, 0])); }
  look(col: THREE.Color, k: number, t: number) {
    const u = this.mat.uniforms; (u.uC.value as THREE.Vector3).set(col.r, col.g, col.b); u.uK.value = k; u.uT.value = t;
    this.group.visible = k > 0.003;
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
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    this.mesh.rotation.x = -Math.PI / 2; this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 3; parent.add(this.mesh);
  }
  set(p: THREE.Vector3, rx: number, rz: number, col: THREE.Color, k: number) {
    this.mesh.position.copy(p); this.mesh.scale.set(2 * rx, 2 * rz, 1);
    (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mesh.visible = k > 0.003;
  }
}

/** a soft additive SPILL on a wall around a w x h rectangle centred on c (in the wall plane spanned by unit U / V, the
 *  plane pushed `off` metres along its normal): 0 inside the rectangle, exp falloff over `reach` metres outside */
export class WallWash {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, c: THREE.Vector3, U: THREE.Vector3, V: THREE.Vector3, w: number, h: number, reach: number, off = 0.006) {
    const W = w + 2 * reach * 1.6, H = h + 2 * reach * 1.6;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 } },
      vertexShader: `varying vec2 vQ; void main(){ vQ = (uv - 0.5) * vec2(${W.toFixed(4)}, ${H.toFixed(4)}); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vQ;
        void main(){
          vec2 d = max(abs(vQ) - vec2(${(w / 2).toFixed(4)}, ${(h / 2).toFixed(4)}), 0.0); float r = length(d);
          float inR = step(0.0001, r);                                     // nothing ON the rectangle (the screen stays crisp)
          float a = inR * exp(-r * r / ${(reach * reach * 0.5).toFixed(5)}) * smoothstep(0.0, ${(reach * 0.12).toFixed(4)}, r) * (1.0 - smoothstep(${(reach * 1.2).toFixed(4)}, ${(reach * 1.6).toFixed(4)}, r));
          gl_FragColor = vec4(uC * a * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.mat);
    const N = new THREE.Vector3().crossVectors(U, V).normalize();
    this.mesh.matrixAutoUpdate = false;
    this.mesh.matrix.makeBasis(U, V, N).setPosition(c.clone().addScaledVector(N, off));
    this.mesh.matrixWorldNeedsUpdate = true;
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; parent.add(this.mesh);
  }
  look(col: THREE.Color, k: number) {
    (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mesh.visible = k > 0.003;
  }
}
