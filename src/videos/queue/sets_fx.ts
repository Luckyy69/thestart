// OWNER: agent a (sets). The shaders of the space station: hallMat / cineMat (two-tone + the LIGHT OF THE SETS: window spill, the running lines' own coloured glow on walls and leaves, the screen's glow, a soft rim),
// MIRROR (a true planar reflection of the whole scene in the floor, cast included), floorMat (glossy tiles), carpetMat (running chevrons, analytic anti-aliasing), spaceMat (sky + nebula), planetMat.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { LANE_X } from "./story";

const v3 = () => ({ value: new THREE.Vector3() }), v1 = (x = 0) => ({ value: x });
/** set once per frame (sets.ts) */
export const HU = { uWinC: v3(), uL0: v3(), uL1: v3(), uL2: v3(), uRimC: v3(), uDim: v1(1), uScr: { value: new THREE.Vector4(0, 0, 0, 0) }, uScrC: v3(), uLamp: v1(1) };
export const NOISE = /* glsl */ `
float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float n3(vec3 p){ vec3 i = floor(p), q = fract(p); q = q * q * (3.0 - 2.0 * q);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), q.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), q.x), q.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), q.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), q.x), q.y), q.z); }
float fbm(vec3 p){ return 0.52 * n3(p) + 0.28 * n3(p * 2.03 + 7.1) + 0.14 * n3(p * 4.1 + 3.3) + 0.06 * n3(p * 8.3 + 1.7); }`;
const VW = (sh: { vertexShader: string }) => { sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWw;").replace("#include <project_vertex>", "#include <project_vertex>\nvWw = (modelMatrix * vec4(transformed, 1.0)).xyz;"); };
/** the light the set gives itself (after the two-tone sun term) */
const SELF = /* glsl */ `{
  vec3 Nw = normalize((vec4(geometryNormal, 0.0) * viewMatrix).xyz), al = diffuseColor.rgb, ad = uWinC * exp(-max(vWw.z + 17.0, 0.0) / 5.0) * (0.6 + 0.4 * Nw.z);
  vec3 lx = vWw.x - vec3(${LANE_X.map((x) => x.toFixed(3)).join(", ")}), d = sqrt(lx * lx + vWw.y * vWw.y) + 0.05, k = exp(-d / 1.9) * (0.6 + 0.4 * (-Nw.x * lx - Nw.y * vWw.y) / d);
  ad += (uL0 * k.x + uL1 * k.y + uL2 * k.z) * step(vWw.x, 100.0);
  vec3 tl = uScr.xyz - vWw; float dl = length(tl); ad += uScrC * uScr.w * clamp(dot(Nw, tl / dl) * 0.8 + 0.2, 0.0, 1.0) / (1.0 + 0.045 * dl * dl);
  float nv = clamp(dot(geometryNormal, geometryViewDir), 0.0, 1.0);
  reflectedLight.directDiffuse = (reflectedLight.directDiffuse + al * ad + uRimC * pow(1.0 - nv, 3.2) * (0.35 + 0.65 * al)) * uDim;
}
#include <aomap_fragment>`;
const DECL = "#include <common>\nvarying vec3 vWw; uniform vec3 uWinC, uL0, uL1, uL2, uRimC, uScrC; uniform vec4 uScr; uniform float uDim, uLamp;";
const MC = new Map<string, THREE.Material>();
/** the walls, planters, leaves, seats: two-tone + the set's own light; gloss = the specular strength */
export const hallMat = (key: string, gloss = 0.12, o: THREE.MeshPhongMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshPhongMaterial | undefined; if (m) return m;
  m = twoTone(new THREE.MeshPhongMaterial({ vertexColors: true, side: THREE.DoubleSide, shininess: 46, specular: new THREE.Color(gloss, gloss, gloss * 0.95), ...o })); const base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); Object.assign(sh.uniforms, HU); VW(sh); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", DECL).replace("#include <aomap_fragment>", SELF); };
  m.customProgramCacheKey = () => "quHall1"; MC.set(key, m); return m;
};

// ---------------------------------------------------------------- THE MIRROR (y = Y): the scene once more from below the floor, a third of the picture, softened in the floor's shader
export class Mirror {
  rt = new THREE.WebGLRenderTarget(540, 960, { type: THREE.HalfFloatType, samples: 2, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  mat = { value: new THREE.Matrix4() }; 
  /** THE SOFTENING: the 5 x 5 gaussian of the floor, done ONCE as two 5-tap passes at a quarter of the pixels (it used to run per floor pixel: a third of the frame's time); the floor takes one tap */
  private b1 = new THREE.WebGLRenderTarget(270, 480, { type: THREE.HalfFloatType, depthBuffer: false }); private b2 = new THREE.WebGLRenderTarget(270, 480, { type: THREE.HalfFloatType, depthBuffer: false }); tex = { value: this.b2.texture };
  private bm = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, d: { value: new THREE.Vector2() }, l: { value: 0 } }, vertexShader: "varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: "varying vec2 vU; uniform sampler2D t; uniform vec2 d; uniform float l; void main(){ vec3 c = vec3(0.0); float s = 0.0; for (int i = -2; i <= 2; i++) { float x = float(i), g = exp(-0.32 * x * x); c += g * min(textureLod(t, clamp(vU + x * d, 0.002, 0.998), l).rgb, vec3(1.6)); s += g; } gl_FragColor = vec4(c / s, 1.0); }" });
  private bs = new THREE.Scene(); private bc = new THREE.Camera();
  private soften(r: THREE.WebGLRenderer) { const u = this.bm.uniforms; if (!this.bs.children.length) { const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.bm); q.frustumCulled = false; this.bs.add(q); } u.t.value = this.rt.texture; u.d.value.set(0.0044, 0); u.l.value = 1; r.setRenderTarget(this.b1); r.render(this.bs, this.bc); u.t.value = this.b1.texture; u.d.value.set(0, 0.0054); u.l.value = 0; r.setRenderTarget(this.b2); r.render(this.bs, this.bc); }
  on = { value: 1 }; hide: THREE.Object3D[] = []; private cam = new THREE.PerspectiveCamera(); private busy = false;
  constructor(private Y = 0.02) { this.cam.layers.enable(NOINK); }
  hook(m: THREE.Object3D) {
    m.onBeforeRender = (r, s, c0) => {
      const sc = s as THREE.Scene, c = c0 as THREE.PerspectiveCamera; if (this.busy || sc.overrideMaterial || !c.isPerspectiveCamera) return; this.busy = true;
      const M = this.cam, Y = this.Y, e = c.matrixWorld.elements, p = new THREE.Vector3(e[12], 2 * Y - e[13], e[14]), fw = new THREE.Vector3(-e[8], e[9], -e[10]);
      M.position.copy(p); M.up.set(e[4], -e[5], e[6]); M.lookAt(p.clone().add(fw)); M.near = c.near; M.far = c.far; M.updateMatrixWorld(); M.projectionMatrix.copy(c.projectionMatrix);
      this.mat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(M.projectionMatrix).multiply(M.matrixWorldInverse);
      const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, Y, 0)).applyMatrix4(M.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), P = M.projectionMatrix.elements;
      const q = new THREE.Vector4((Math.sign(cp.x) + P[8]) / P[0], (Math.sign(cp.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); cp.multiplyScalar(2 / cp.dot(q)); P[2] = cp.x; P[6] = cp.y; P[10] = cp.z + 1; P[14] = cp.w; M.projectionMatrixInverse.copy(M.projectionMatrix).invert();
      const was = this.hide.map((o) => o.visible), rt = r.getRenderTarget(), au = r.shadowMap.autoUpdate, ac = r.autoClear; this.hide.forEach((o) => (o.visible = false)); r.shadowMap.autoUpdate = false; r.setRenderTarget(this.rt); r.state.buffers.depth.setMask(true); r.autoClear = true; r.render(sc, M); this.soften(r);
      r.shadowMap.autoUpdate = au; r.autoClear = ac; this.hide.forEach((o, i) => (o.visible = was[i])); r.setRenderTarget(rt); this.busy = false;
    };
  }
}
export const MIRROR = new Mirror();
const RDECL = "\nuniform sampler2D tRef; uniform mat4 uRefM; uniform float uGl; vec3 mir(vec3 w, vec2 r){ vec4 q = uRefM * vec4(w, 1.0); return texture2D(tRef, clamp(q.xy / q.w, 0.002, 0.998)).rgb; }";
/** glossy floor: broad two-tone tiles with soft seams (anti-aliased), inlaid light squares, the mirror over it. uGl = gloss */
export const floorMat = (key: string, gloss: number, a: string, b: string, size = 1.5) => {
  let m = MC.get(key) as THREE.MeshPhongMaterial | undefined; if (m) return m; const A = new THREE.Color(a), B = new THREE.Color(b), g = v1(gloss), f3 = (c: THREE.Color) => `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`;
  m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", shininess: 80, specular: "#554a66" })); const base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, HU, { tRef: MIRROR.tex, uRefM: MIRROR.mat, uGl: g }); VW(sh);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", DECL + RDECL).replace("#include <color_fragment>", `#include <color_fragment>
{ vec2 p = vWw.xz / ${size.toFixed(2)}, w = fwidth(p) + 1e-4, c = floor(p), q = abs(fract(p) - 0.5); float ck = mod(c.x + c.y, 2.0), far = smoothstep(0.25, 0.7, max(w.x, w.y)); ck = mix(ck, 0.5, far);
  vec3 t = mix(${f3(A)}, ${f3(B)}, ck); vec2 s = smoothstep(vec2(0.478) - w, vec2(0.478) + w, q); t *= 1.0 - 0.3 * max(s.x, s.y) * (1.0 - far);
  float bx = pow(pow(q.x, 5.0) + pow(q.y, 5.0), 0.2), bw = max(w.x, w.y), in1 = 1.0 - smoothstep(0.2 - bw, 0.2 + bw, bx); t = mix(t, t * 1.32 + 0.02, in1 * (1.0 - far)); diffuseColor.rgb = t; }`)
      .replace("#include <aomap_fragment>", SELF.replace("#include <aomap_fragment>", `{ vec3 V = normalize(vWw - cameraPosition); float fr = uGl * (0.42 + 0.58 * pow(1.0 - clamp(-V.y, 0.0, 1.0), 2.4)); vec3 rf = mir(vWw, vec2(0.0042, 0.0050)); reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, rf, clamp(fr, 0.0, 0.8)); }
#include <aomap_fragment>`));
  };
  m.customProgramCacheKey = () => "quFloor2" + key; MC.set(key, m); return m;
};
/** ONE CARPET: dull = dark, grey, asleep; go = broad light chevrons run WITH the line (s = metres travelled), bright rims, its own glow */
export type CarpetU = { uS: { value: number }; uGo: { value: number }; uC: { value: THREE.Color }; uD: { value: THREE.Color }; uX: { value: number } };
export const carpetMat = (u: CarpetU) => {
  const m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", shininess: 50, specular: "#3a3440" })), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, HU, u, { tRef: MIRROR.tex, uRefM: MIRROR.mat, uGl: v1(1) }); VW(sh);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", DECL + RDECL + "\nuniform float uS, uGo, uX; uniform vec3 uC, uD; float gBand, gRim;").replace("#include <color_fragment>", `#include <color_fragment>
{ float x = abs(vWw.x - uX) / 0.39, ph = (vWw.z - uS + 0.17 * sqrt(x * x + 0.02)) / 0.92, w = fwidth(vWw.z) / 0.92 + 0.012, t = abs(fract(ph) - 0.5); gBand = mix(1.0 - smoothstep(0.2 - w, 0.2 + w, t), 0.4, smoothstep(0.3, 0.9, w)) * (1.0 - smoothstep(0.7, 0.76, x)); gRim = smoothstep(0.86, 0.9, x);
  vec3 on = mix(uC, mix(uC, vec3(1.0, 0.97, 0.78), 0.62), gBand), off = uD * (1.0 + 0.32 * gBand); diffuseColor.rgb = mix(mix(off, on, uGo), mix(mix(uD, uC, 0.3) * 0.85, uC * 0.72, uGo), gRim); float ew = fwidth(x) + 0.004; diffuseColor.rgb *= 1.0 - 0.94 * smoothstep(0.955 - ew, 0.955 + ew, x); gRim += smoothstep(0.955 - ew, 0.955 + ew, x); }`)
      .replace("#include <aomap_fragment>", SELF.replace("#include <aomap_fragment>", `{ vec3 V = normalize(vWw - cameraPosition); float fr = mix(0.2, 0.16, uGo) * (0.55 + pow(1.0 - clamp(-V.y, 0.0, 1.0), 2.4)); reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, mir(vWw, vec2(0.0046, 0.0060)) * vec3(1.0, 0.86, 1.08), fr);
  reflectedLight.directDiffuse += uGo * clamp(2.0 - gRim, 0.0, 1.0) * mix(uC, vec3(1.0, 0.95, 0.72), 0.45 * gBand) * (0.16 + 0.5 * gBand); }
#include <aomap_fragment>`));
  };
  m.customProgramCacheKey = () => "quCarpet2"; return m;
};

// ---------------------------------------------------------------- SPACE (painted sky + nebula by view direction: a window shows the same sky from everywhere)
export type SpaceU = { uH: { value: THREE.Color }; uM: { value: THREE.Color }; uT: { value: THREE.Color }; uN: { value: THREE.Color }; uN2: { value: THREE.Color }; uSd: { value: THREE.Color }; uA: { value: number }; uE: { value: THREE.Vector2 }; uK: { value: number } };
export const spaceU = (): SpaceU => ({ uH: { value: new THREE.Color() }, uM: { value: new THREE.Color() }, uT: { value: new THREE.Color() }, uN: { value: new THREE.Color() }, uN2: { value: new THREE.Color() }, uSd: { value: new THREE.Color() }, uA: v1(), uE: { value: new THREE.Vector2(0.16, 0.5) }, uK: v1(1) });
export const spaceMat = (u: SpaceU, center?: THREE.Vector3) => new THREE.ShaderMaterial({ uniforms: { ...u, uO: { value: center ?? new THREE.Vector3() }, uUse: v1(center ? 1 : 0) }, side: THREE.DoubleSide, fog: false,
  vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
  fragmentShader: `varying vec3 vW; uniform vec3 uH, uM, uT, uN, uN2, uSd, uO; uniform vec2 uE; uniform float uA, uK, uUse; ${NOISE}
void main(){ vec3 d = normalize(vW - mix(cameraPosition, uO, uUse)); float c0 = cos(uA), s0 = sin(uA); vec3 q = vec3(c0 * d.x + s0 * d.z, d.y, c0 * d.z - s0 * d.x);
  vec3 c = mix(uH, uM, smoothstep(-0.02, uE.x, d.y)); c = mix(c, uT, smoothstep(uE.x, uE.y, d.y));
  vec3 p = q * vec3(3.2, 5.2, 3.2) + vec3(0.0, 1.4 * q.x, 0.0); float w = fbm(p + 1.3), a = fbm(p * 1.3 + 2.2 * w), b = fbm(p * 1.1 - 1.8 * w + 11.0);
  c = mix(c, uN, smoothstep(0.46, 0.68, a) * 0.85); c = mix(c, uN2, smoothstep(0.5, 0.74, b) * 0.7); c = mix(c, uSd * (0.75 + 0.6 * a), smoothstep(0.42, 0.78, abs(d.x)) * 0.85); gl_FragColor = vec4(c * uK, 1.0); }` });

// ---------------------------------------------------------------- THE GIANT PLANET: soft swirling bands, a warm terminator, a glowing rim (hot near the hidden sun)
export type PlanetU = { uNi: { value: number }; uRo: { value: number }; uSun: { value: THREE.Vector3 }; uHalo: { value: number } };
export const planetMat = (u: PlanetU, R: number, cols: string[], freq = 2.7) => { const c = cols.map((h) => new THREE.Color(h)); return new THREE.ShaderMaterial({ uniforms: { ...u, uC: { value: c } }, fog: false,
  vertexShader: "varying vec3 vP, vW, vN; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",
  fragmentShader: `varying vec3 vP, vW, vN; uniform vec3 uC[${cols.length}]; uniform float uNi, uRo, uHalo; uniform vec3 uSun; ${NOISE}
vec3 band(float t){ t = clamp(t, 0.0, 0.9999) * ${(cols.length - 1).toFixed(1)}; float i = floor(t), f = smoothstep(0.22, 0.78, t - i); vec3 a = uC[0], b = uC[0]; for (int k = 0; k < ${cols.length}; k++) { if (float(k) == i) a = uC[k]; if (float(k) == i + 1.0) b = uC[k]; } return mix(a, b, f); }
void main(){ vec3 p = vP / ${R.toFixed(2)}; float c0 = cos(uRo), s0 = sin(uRo); vec3 q = vec3(c0 * p.x + s0 * p.z, p.y, c0 * p.z - s0 * p.x);
  float w = fbm(q * vec3(2.4, 5.0, 2.4)), w2 = fbm(q * vec3(5.0, 13.0, 5.0) + 3.0 * w); float lat = q.y * 0.5 + 0.5 + 0.085 * (w - 0.5) + 0.03 * (w2 - 0.5);
  vec3 c = band(lat); c *= 0.94 + 0.16 * smoothstep(0.35, 0.7, w2) + 0.05 * sin(lat * ${(freq * 14).toFixed(1)} + 5.0 * w);
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), S = normalize(uSun - vW); float l = smoothstep(-0.35, 0.85, dot(N, normalize(vec3(-0.55, 0.62, 0.62)))), nv = clamp(dot(N, V), 0.0, 1.0);
  c *= mix(mix(vec3(0.66, 0.5, 0.78), vec3(0.42, 0.26, 0.68), uNi), vec3(1.16, 1.08, 1.0), l); float near = exp(-pow(length(cross(normalize(uSun - cameraPosition), -V)) / 0.17, 2.0));
  c += mix(vec3(0.5, 0.26, 0.2), vec3(0.75, 0.25, 0.75), uNi) * pow(1.0 - nv, 2.6) * (0.5 + uHalo * near * 3.0) + vec3(1.0, 0.72, 0.4) * uHalo * near * pow(1.0 - nv, 4.0) * 1.6; gl_FragColor = vec4(c, 1.0); }` }); };
