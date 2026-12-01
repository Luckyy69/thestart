// OWNER: agent a (sets + looks). The HILL (shots 1, 3, 4, 6) and EYE (shots 2, 5) visible-light layers (see lightfx.ts).
// All NOINK, additive, deterministic (pure functions of t); every colour holds >= 4 frames (never a strobe); faces guarded
// (cast headAt / story ghostAt); backgrounds stay SHARP (glow, never fog out detail). Built from lightfx_kit.ts.
//   HillFx  VALLEY HAZE: soft vertical haze sheets standing in the valley (behind the crest: they can never cross a face),
//           thickest low over the valley floor and warmest toward the low sun (screen-left) = aerial perspective, plus a
//           far horizon glow sheet in front of the mountains; POLLEN + dandelion-fluff MOTES drifting in the light round
//           the picnic (each fades out when it would sit over a face or near the lens); a soft RIM GLOW tucked behind
//           BEAN's + grandpa's heads (depth-tested behind the cards: only a halo round the silhouette); the PEAK's pop-art
//           rim (hot pink / yellow) behind BEAN. Strengths: FK haze / motes / rim / peak.
//   EyeFx   the BEAM: a ray-marched soft cone of light from the pupil through the gel to the picture (amber in 2, cool blue
//           in 5; guards on the nearest ghosts' faces), gel MOTES drifting in it, slow BUBBLES, a soft glow tucked behind
//           each ghost, and in shot 5 the white cell's GAP: a soft bloom in the empty stretch of the tube + a 4-point STAR
//           on the retina behind it (capPoint(capAt.white - 0.16 - capAt.gap / 2)). FK beam / gel / gap.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Shaft, Motes, Glows } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";
import { HILL, EYE, EYE_C, EYE_R, PUPIL_D, IMG_D, SHOTS, GHOSTS, ghostAt, capAt, capPoint, Look } from "./story";
import { HILLD } from "./sets_layout";
import { headAt } from "./cast";

type C3 = [number, number, number];
const rng = (seed: number) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const col = (c: C3, k = 1) => new THREE.Color(c[0] * k, c[1] * k, c[2] * k);

// ============================================================================ HILL
type HillRig = { haze: C3; hazeSun: C3; far: C3; mote: C3; rim: C3 };
const HILL_RIG: Partial<Record<Look, HillRig>> = {
  golden: { haze: [0.2, 0.13, 0.11], hazeSun: [0.42, 0.26, 0.1], far: [0.34, 0.22, 0.16], mote: [1.3, 0.95, 0.5], rim: [0.9, 0.55, 0.22] },
  noon: { haze: [0.09, 0.12, 0.17], hazeSun: [0.1, 0.12, 0.14], far: [0.16, 0.2, 0.26], mote: [1.1, 1.1, 1.05], rim: [0.5, 0.6, 0.7] },
  peak: { haze: [0.16, 0.06, 0.16], hazeSun: [0.3, 0.16, 0.04], far: [0.3, 0.12, 0.3], mote: [1.3, 0.9, 1.2], rim: [1.4, 0.3, 0.9] },
};
/** a vertical haze sheet (plane facing +z at z = -D): bottom-heavy, brighter toward the sun side (-x), soft edges */
const hazeMat = () => new THREE.ShaderMaterial({
  uniforms: { uC: { value: new THREE.Vector3() }, uS: { value: new THREE.Vector3() }, uT: { value: 0 } },
  vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `uniform vec3 uC; uniform vec3 uS; uniform float uT; varying vec2 vU;
    float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 24634.6); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
    void main(){
      float v = vU.y, u = vU.x;
      float low = exp(-v * 3.2) * smoothstep(0.0, 0.06, v);
      float side = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
      float wisp = 0.75 + 0.5 * n(vec2(u * 9.0 + uT * 0.02, v * 3.0));
      vec3 c = (uC + uS * smoothstep(0.75, 0.0, u)) * low * side * wisp;
      gl_FragColor = vec4(c, 1.0);
    }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
});
/** pollen + dandelion fluff round the picnic: drifting, guarded off the faces and the lens */
class Pollen {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, n: number, box: number[]) {
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry();
    g.index = q.index; g.setAttribute("position", q.getAttribute("position"));
    const r = rng(4401), P = new Float32Array(n * 3), D = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      P.set([box[0] + r() * (box[3] - box[0]), box[1] + r() * (box[4] - box[1]), box[2] + r() * (box[5] - box[2])], i * 3);
      const fluff = r() < 0.18;
      D.set([r(), fluff ? 0.012 + 0.006 * r() : 0.004 + 0.004 * r(), 0.5 + r(), fluff ? 1 : 0], i * 4);
    }
    g.setAttribute("iP", new THREE.InstancedBufferAttribute(P, 3)); g.setAttribute("iS", new THREE.InstancedBufferAttribute(D, 4));
    g.instanceCount = n;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 }, uF: { value: [new THREE.Vector4(), new THREE.Vector4()] } },
      vertexShader: /* glsl */ `attribute vec3 iP; attribute vec4 iS; uniform float uT; uniform vec3 uC; uniform float uK; uniform vec4 uF[2];
        varying vec3 vC; varying vec2 vQ; varying float vFl;
        void main(){
          float ph = iS.x * 6.2832, sp = iS.z;
          vec3 p = (modelMatrix * vec4(iP, 1.0)).xyz + vec3(sin(uT * 0.23 * sp + ph) * 0.22 + 0.05 * uT, sin(uT * 0.17 * sp + ph * 2.0) * 0.12, cos(uT * 0.2 * sp + ph * 1.3) * 0.18);
          vec3 toP = p - cameraPosition; float dist = length(toP); vec3 dir = toP / max(dist, 1e-4);
          float guard = 1.0;
          for (int k = 0; k < 2; k++) {
            if (uF[k].w <= 0.0) continue;
            vec3 tf = uF[k].xyz - cameraPosition; float df = length(tf);
            float ang = acos(clamp(dot(dir, tf / df), -1.0, 1.0)), rad = atan(uF[k].w / df);
            guard *= smoothstep(rad * 1.15, rad * 1.7, ang);
          }
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          float s = iS.y * max(1.0, dist * 0.35);
          vec3 w = p + (right * position.x + up * position.y) * s;
          float tw = 0.7 + 0.3 * sin(uT * (0.9 + 1.4 * iS.z) + ph * 4.0);
          vQ = position.xy * 2.0; vFl = iS.w;
          vC = uC * uK * tw * guard * smoothstep(0.55, 1.3, dist) / max(1.0, dist * 0.35);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `varying vec3 vC; varying vec2 vQ; varying float vFl;
        void main(){ float r2 = dot(vQ, vQ); float a = exp(-r2 * 5.0) + vFl * 0.35 * exp(-r2 * 1.6) * (0.6 + 0.4 * sin(atan(vQ.y, vQ.x) * 7.0)); gl_FragColor = vec4(vC * a, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; parent.add(this.mesh);
  }
}
export class HillFx {
  root = new THREE.Group();
  private sheets: THREE.ShaderMaterial[] = [];
  private pollen: Pollen; private rim: Glows;
  constructor() {
    const R = this.root;
    // the haze sheets in the valley: [distance, half width, height]
    for (const [D, hw, H] of [[150, 160, 34], [260, 260, 46], [460, 420, 70], [800, 700, 110], [2350, 2300, 520]] as [number, number, number][]) {
      const m = hazeMat(), y0 = HILLD.valleyY - 6 + (D > 2000 ? -10 : 0);
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2 * hw, H), m);
      mesh.position.set(HILL[0], HILL[1] + y0 + H / 2, HILL[2] - D);
      mesh.layers.set(NOINK); mesh.frustumCulled = false; mesh.renderOrder = 3; R.add(mesh); this.sheets.push(m);
    }
    this.pollen = new Pollen(R, 170, [HILL[0] - 2.6, HILL[1] + 0.12, HILL[2] - 2.6, HILL[0] + 3.0, HILL[1] + 2.3, HILL[2] + 1.5]);
    this.rim = new Glows(R, [{ p: new THREE.Vector3(), s: 1.0, bias: -0.3 }, { p: new THREE.Vector3(), s: 1.0, bias: -0.3 }], 0.25);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const look = SHOTS[id - 1].look, rg = mixHill(look, id, f);
    this.sheets.forEach((m, i) => {
      const last = i === this.sheets.length - 1;
      (m.uniforms.uC.value as THREE.Vector3).set(...(last ? rg.far : rg.haze)).multiplyScalar(K.haze * (last ? 1 : 0.55));
      (m.uniforms.uS.value as THREE.Vector3).set(...rg.hazeSun).multiplyScalar(K.haze * (last ? 1.2 : 0.6));
      m.uniforms.uT.value = t;
    });
    const pu = this.pollen.mat.uniforms;
    pu.uT.value = t; (pu.uC.value as THREE.Vector3).set(...rg.mote); pu.uK.value = K.motes;
    const hb = headAt(id, t, "bean"), hg = headAt(id, t, "gpa");
    (pu.uF.value as THREE.Vector4[])[0].set(hb[0], hb[1], hb[2], 0.42);
    (pu.uF.value as THREE.Vector4[])[1].set(hg[0], hg[1], hg[2], 0.4);
    this.pollen.mesh.visible = K.motes > 0.01;
    // rim glows tucked behind the heads (+ the peak's pop-art rim behind BEAN)
    this.rim.pos(0, new THREE.Vector3(...hb), 1.05 + 0.5 * K.peak); this.rim.pos(1, new THREE.Vector3(...hg), 1.0);
    this.rim.col(0, col(rg.rim), 0.55 * K.rim + 0.9 * K.peak); this.rim.col(1, col(rg.rim), 0.5 * K.rim * (1 - K.peak));
    this.rim.commit(K.rim + K.peak > 0.01);
  }
  hide() { this.root.visible = false; }
}
const mixHill = (look: Look, id: number, f: number): HillRig => {
  const A = HILL_RIG[look] ?? HILL_RIG.noon!;
  if (id === 6 && f >= 872) {
    const k = THREE.MathUtils.smoothstep(f, 872, 896), B = HILL_RIG.noon!, o = {} as Record<string, C3>;
    for (const key of Object.keys(A) as (keyof HillRig)[]) o[key] = A[key].map((v, i) => v + (B[key][i] - v) * k) as C3;
    return o as HillRig;
  }
  return A;
};

// ============================================================================ EYE
type EyeRig = { beam: C3; mote: C3; ghost: C3; bub: C3; gap: C3 };
const EYE_RIG: Partial<Record<Look, EyeRig>> = {
  jelly: { beam: [1.0, 0.62, 0.3], mote: [1.3, 0.95, 0.55], ghost: [0.5, 0.42, 0.34], bub: [0.5, 0.36, 0.26], gap: [0, 0, 0] },
  eyenoon: { beam: [0.4, 0.66, 1.1], mote: [0.8, 1.0, 1.35], ghost: [0.25, 0.36, 0.5], bub: [0.24, 0.34, 0.5], gap: [1.6, 2.0, 2.6] },
};
/** slow bubbles drifting up through the gel (a soft ring + a catch-light), off the camera corridor */
class Bubbles {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, n: number) {
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry();
    g.index = q.index; g.setAttribute("position", q.getAttribute("position"));
    const r = rng(5501), P = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      let x = 0, y = 0, z = 0;
      for (let k = 0; k < 30; k++) { x = (r() - 0.5) * 9; y = (r() - 0.5) * 9; z = EYE_C[2] + (r() - 0.5) * 9; if (Math.hypot(x, y) > 1.8 && Math.hypot(x, y, z - EYE_C[2]) < EYE_R - 1.4 && z < -1.5) break; }
      P.set([EYE[0] + x, EYE[1] + y, EYE[2] + z, 0.03 + 0.06 * r()], i * 4);
    }
    g.setAttribute("iP", new THREE.InstancedBufferAttribute(P, 4)); g.instanceCount = n;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 } },
      vertexShader: /* glsl */ `attribute vec4 iP; uniform float uT; uniform vec3 uC; uniform float uK; varying vec3 vC; varying vec2 vQ;
        void main(){
          float ph = fract(iP.x * 0.37 + iP.z * 0.11);
          vec3 p = iP.xyz + vec3(sin(uT * 0.4 + ph * 6.3) * 0.12, mod(uT * 0.09 + ph * 3.0, 3.0) - 1.5, cos(uT * 0.3 + ph * 4.0) * 0.1);
          float life = sin(3.1416 * (mod(uT * 0.09 + ph * 3.0, 3.0) / 3.0));
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 w = p + (right * position.x + up * position.y) * iP.w * 2.0;
          float dist = length(cameraPosition - p);
          vQ = position.xy * 2.0; vC = uC * uK * life * smoothstep(0.8, 2.0, dist);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `varying vec3 vC; varying vec2 vQ; void main(){ float r = length(vQ); float ring = smoothstep(0.62, 0.86, r) * (1.0 - smoothstep(0.86, 1.0, r)); float hl = exp(-dot(vQ - vec2(-0.32, 0.34), vQ - vec2(-0.32, 0.34)) * 40.0); gl_FragColor = vec4(vC * (ring * 0.8 + hl * 1.6 + 0.06 * (1.0 - r)), 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; parent.add(this.mesh);
  }
}
/** a soft 4-point star billboard (the sparkle on the retina behind the white cell's gap) */
class Star {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3() }, uK: { value: 0 }, uRot: { value: 0 } },
      vertexShader: `uniform float uRot; varying vec2 vQ; void main(){ float c = cos(uRot), s = sin(uRot); vQ = mat2(c, -s, s, c) * (position.xy * 2.0);
        vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); vec3 sc = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), 1.0);
        mv.xy += position.xy * sc.xy; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vQ;
        void main(){ float r2 = dot(vQ, vQ); float core = exp(-r2 * 30.0) * 1.4 + exp(-r2 * 6.0) * 0.45;
          float sx = exp(-abs(vQ.y) * 60.0) * exp(-abs(vQ.x) * 3.2), sy = exp(-abs(vQ.x) * 60.0) * exp(-abs(vQ.y) * 3.2);
          gl_FragColor = vec4(uC * uK * (core + 0.9 * (sx + sy)) * (1.0 - smoothstep(0.8, 1.0, sqrt(r2))), 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 8; parent.add(this.mesh);
  }
}
export class EyeFx {
  root = new THREE.Group();
  private beam: Shaft; private beam2: Shaft; private motes: Motes; private bub: Bubbles; private ghosts: Glows; private star: Star; private gapGlow: Glows;
  constructor() {
    const R = this.root;
    // the beam = two ray-marched cones end to end (each box stays fully INSIDE the dome: a box face cut by the dome wall
    // would end its haze on a hard line): the front cone 0.05 -> 5 m (r 0.86 -> 1.66), the back cone 5 -> 12.2 m (-> 2.75)
    const r0 = (PUPIL_D / 2) * 0.95, r1 = 1.66, r2 = 2.75, zA = -0.05, zB = -5.0, zC = -12.2, dn = new THREE.Vector3(0, 0, -1);
    this.beam = new Shaft(R, 18); this.beam2 = new Shaft(R, 22);
    this.beam.cone(new THREE.Vector3(EYE[0], EYE[1], EYE[2] + zA), dn, zA - zB, r0, r1, 0.85);
    this.beam2.cone(new THREE.Vector3(EYE[0], EYE[1], EYE[2] + zB), dn, zB - zC, r1, r2, 0.85);
    this.beam.shape([1.1, 1.2], 0.06, 0.16, 0.6); this.beam2.shape([0.55, 1.0], 0.0, 0.16, 0.6);
    for (const b of [this.beam, this.beam2]) (b.mat.uniforms.uNear.value as THREE.Vector2).set(0.6, 2.4);
    this.motes = new Motes(R, this.beam2, 260, 2207, 2.2);
    this.motes.follow(this.beam2);
    this.bub = new Bubbles(R, 26);
    this.ghosts = new Glows(R, GHOSTS.map(() => ({ p: new THREE.Vector3(), s: 1.4, bias: -0.3 })), 0.6);
    this.star = new Star(R);
    this.gapGlow = new Glows(R, [{ p: new THREE.Vector3(), s: 0.3, bias: 0.0 }], 0.2);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const rg = EYE_RIG[SHOTS[id - 1].look] ?? EYE_RIG.jelly!;
    // the beam: guard the 4 ghosts nearest the lens
    const gp = GHOSTS.map((_, i) => ghostAt(id, t, i));
    const near = gp.map((g, i) => ({ i, d: cam.position.distanceTo(new THREE.Vector3(...g.p)) })).sort((a, b) => a.d - b.d).slice(0, 4);
    const guards = near.map(({ i }) => [gp[i].p[0], gp[i].p[1] + 0.05, gp[i].p[2], (id === 2 ? 0.2 : 0.32) * gp[i].sc] as [number, number, number, number]);
    this.beam.guard(guards); this.beam2.guard(guards);
    const bk = id === 2 ? 1.7 : 1;   // (fixA #5) the amber beam cone must READ in the cathedral (shot 2)
    for (const b of [this.beam, this.beam2]) b.mat.uniforms.uCap.value = id === 2 ? 0.27 : 0.16;
    this.beam.look(col(rg.beam), 0.24 * bk * K.beam, t); this.beam2.look(col(rg.beam), 0.24 * 0.66 * bk * K.beam, t);
    this.motes.look(col(rg.mote), 0.9 * K.gel, t);
    this.bub.mat.uniforms.uT.value = t; (this.bub.mat.uniforms.uC.value as THREE.Vector3).set(...rg.bub); this.bub.mat.uniforms.uK.value = K.gel;
    this.bub.mesh.visible = K.gel > 0.01;
    gp.forEach((g, i) => { this.ghosts.pos(i, new THREE.Vector3(...g.p), 1.5 * g.sc); this.ghosts.col(i, col(rg.ghost), 0.7 * K.gel); });
    this.ghosts.commit(K.gel > 0.01);
    // shot 5: the GAP behind the white cell blooms (a glow in the tube + a star on the retina right behind it)
    const C = capAt(id, t), gk = K.gap * (id === 5 ? THREE.MathUtils.smoothstep(f, 806, 816) : 0);
    if (gk > 0.002) {
      const p = capPoint(C.white - 0.16 - C.gap / 2), lx = p[0] - EYE[0], ly = p[1] - EYE[1];
      const zr = EYE_C[2] - Math.sqrt(Math.max(0, EYE_R * EYE_R - lx * lx - ly * ly)) + 0.03;
      const tw = 0.85 + 0.15 * Math.sin(t * 2 * Math.PI * 1.3);
      this.star.mesh.position.set(p[0], p[1], EYE[2] + zr); this.star.mesh.scale.set(0.1 + 0.12 * C.gap, 0.1 + 0.12 * C.gap, 1);
      (this.star.mat.uniforms.uC.value as THREE.Vector3).set(...rg.gap); this.star.mat.uniforms.uK.value = gk * tw; this.star.mat.uniforms.uRot.value = 0.15 * Math.sin(t * 1.7);
      this.star.mesh.visible = true;
      this.gapGlow.pos(0, new THREE.Vector3(...p), 0.07 + 0.12 * C.gap); this.gapGlow.col(0, col(rg.gap), 0.45 * gk); this.gapGlow.commit(true);
    } else { this.star.mesh.visible = false; this.gapGlow.commit(false); }
  }
  hide() { this.root.visible = false; }
}
