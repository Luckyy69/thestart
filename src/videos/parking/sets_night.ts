// OWNER: agent a (sets). NIGHT MATERIALS: every wall / ground of the sets = the look's two-tone x a NIGHT TINT (looks.ts `night`), + warm light that really lies on the walls (lantern row, shop spill:
// `warm`), + the neon signs' (or the cinema screen's) coloured light. Self-lit window materials that turn from DEEP BLUE glass to a warm room. THE WET ROAD: a true, soft, rippled mirror of the scene.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { hash2 } from "./story";
const V3 = THREE.Vector3;
/** set per frame by lightfx.ts (look, signs, screen) and sets_street cityLight (LR = the left / right light level) */
export const NIGHT = {
  uNk: { value: new V3(0.5, 0.45, 0.85) }, uWarm: { value: new V3(1, 0.5, 0.2) }, uLR: { value: new THREE.Vector2(1, 1) },
  uAp: { value: new V3() }, uAc: { value: new V3() }, uBp: { value: new V3() }, uBc: { value: new V3() }, uHaze: { value: new V3() },
};
const MC = new Map<string, THREE.Material>();
const cached = <T extends THREE.Material>(k: string, mk: () => T): T => { let m = MC.get(k) as T | undefined; if (!m) { m = mk(); MC.set(k, m); } return m; };
const NOISE = `float nH(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float nN(vec2 p){ vec2 i = floor(p), q = fract(p); q = q * q * (3.0 - 2.0 * q); return mix(mix(nH(i), nH(i + vec2(1, 0)), q.x), mix(nH(i + vec2(0, 1)), nH(i + vec2(1, 1)), q.x), q.y); }`;
/** albedo patterns: brick = painted plaster with patches of soft bricks; pave = broad slabs; tile = scalloped roof tiles; none */
const PAT: Record<string, string> = {
  none: "",
  brick: `{ vec2 q = abs(vWn.x) > 0.6 ? vWp.zy : vWp.xy; float aa = clamp(1.0 - fwidth(q.y) * 16.0, 0.0, 1.0); vec2 b = q / vec2(0.36, 0.155); float row = floor(b.y); b.x += 0.5 * mod(row, 2.0); vec2 c = floor(b), e = fract(b);
    float ed = smoothstep(0.0, 0.09, e.x) * smoothstep(1.0, 0.91, e.x) * smoothstep(0.0, 0.17, e.y) * smoothstep(1.0, 0.83, e.y), patch0 = smoothstep(0.44, 0.5, nN(q * vec2(0.95, 1.3) + 3.7) * 0.8 + 0.2 * nH(c));
    float m = nN(q * 1.7) * 0.6 + nN(q * 5.3) * 0.4; diffuseColor.rgb *= mix(0.9 + 0.2 * m, mix(0.42, 0.95 + 0.62 * nH(c + 7.0), ed), patch0 * aa); }`,
  pave: `if (vWn.y > 0.5) { vec2 b = vWp.xz / vec2(0.92, 0.6); b.x += 0.5 * mod(floor(b.y), 2.0); vec2 c = floor(b), e = fract(b); float ed = smoothstep(0.0, 0.035, e.x) * smoothstep(1.0, 0.965, e.x) * smoothstep(0.0, 0.05, e.y) * smoothstep(1.0, 0.95, e.y); diffuseColor.rgb *= mix(0.5, 0.86 + 0.3 * nH(c), ed); }`,
  tile: `{ vec2 b = vec2((abs(vWn.x) > 0.6 ? vWp.z : vWp.x) / 0.3, vWp.y / 0.17); float row = floor(b.y); b.x += 0.5 * mod(row, 2.0); vec2 c = floor(b), e = fract(b) - vec2(0.5, 0.0); float arc = 0.3 * (1.0 - 4.0 * e.x * e.x); float k = smoothstep(0.0, 0.14, abs(e.y - 0.34 + arc)); diffuseColor.rgb *= mix(0.45, 0.84 + 0.36 * nH(c) + 0.12 * e.y, k); }`,
};
export type NightOpt = { pat?: keyof typeof PAT; warm?: number; nk?: number; far?: number; side?: THREE.Side };
/** nk: how much of the night tint it takes (0..1), warm: how much lantern / shop light lies on it, far: haze from below (skyline) */
export const nm = (key: string, o: NightOpt = {}) => cached("nm" + key, () => {
  const { pat = "none", warm = 1, nk = 1, far = 0 } = o, m = twoTone(new THREE.MeshLambertMaterial({ vertexColors: true, side: o.side ?? THREE.FrontSide })), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, NIGHT);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; varying vec3 vWn;").replace("#include <project_vertex>", "#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz; vWn = normalize(mat3(modelMatrix) * objectNormal);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vWp; varying vec3 vWn; uniform vec3 uNk, uWarm, uAp, uAc, uBp, uBc, uHaze; uniform vec2 uLR;\n${NOISE}`)
      .replace("#include <color_fragment>", `#include <color_fragment>\n${PAT[pat]}`)
      .replace("#include <aomap_fragment>", `{
  float y = vWp.y; vec3 nk = mix(vec3(1.0), uNk * mix(1.12, 0.7, smoothstep(1.5, 7.5, y)), ${nk.toFixed(2)}); vec3 al = diffuseColor.rgb;
  vec3 dd = reflectedLight.directDiffuse * nk; float lr = mix(uLR.x, uLR.y, smoothstep(-0.5, 0.5, vWp.x));
  float band = exp(-pow((y - 3.05) / 0.62, 2.0)) * (0.75 + 0.25 * cos(vWp.x * 7.4)) + 0.62 * exp(-pow((y - 0.9) / 1.25, 2.0)) + 0.16 * exp(-pow((y - 4.3) / 1.1, 2.0));
  dd += al * uWarm * band * lr * ${warm.toFixed(2)} * (0.45 + 0.55 * max(vWn.z + abs(vWn.x) * 0.8, 0.0));
  vec3 a = uAp - vWp, b = uBp - vWp; float la = dot(a, a), lb = dot(b, b);
  dd += (al * 0.85 + 0.05) * (uAc * (0.35 + 0.65 * max(dot(vWn, a) / sqrt(la + 1e-3), 0.0)) / (1.0 + la * 0.16) + uBc * (0.35 + 0.65 * max(dot(vWn, b) / sqrt(lb + 1e-3), 0.0)) / (1.0 + lb * 0.16));
  ${far > 0 ? `dd = mix(dd, uHaze, ${far.toFixed(2)} * (1.0 - smoothstep(2.0, 13.0, y)));` : ""}
  reflectedLight.directDiffuse = dd;
}
#include <aomap_fragment>`);
  };
  m.customProgramCacheKey = () => `pkNight|${pat}|${warm}|${nk}|${far}`; return m;
});
export type LitU = { uOn: { value: number }; uGain: { value: number }; uWave: { value: number } };
const LU = new Map<string, LitU>();
export const litU = (k: string): LitU => { let u = LU.get(k); if (!u) { u = { uOn: { value: 1 }, uGain: { value: 1 }, uWave: { value: 999 } }; LU.set(k, u); } return u; };
/** self-lit glass: uOn 0 = deep blue night glass, 1 = the painted warm room; uWave (m): lit only within this distance of the car (the windows light up in a wave at 772) */
export const litMat = (k: string, map?: THREE.Texture) => cached("lit" + k + (map ? "m" : ""), () => {
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: true, map: map ?? null }), u = litU(k);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <project_vertex>", "#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; uniform float uOn, uGain, uWave;")
      .replace("#include <color_fragment>", `#include <color_fragment>
  { float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15)), on = uOn * (1.0 - smoothstep(uWave - 3.0, uWave, length(vWp - vec3(0.0, 1.0, -3.0)))); vec3 ng = mix(vec3(0.014, 0.018, 0.12), vec3(0.06, 0.1, 0.42), l);
    diffuseColor.rgb = mix(ng, diffuseColor.rgb * uGain, on); }`);
  };
  m.customProgramCacheKey = () => "pkLitGlass"; return m;
});
// ---------------------------------------------------------------- THE WET ROAD
const roadTex = () => ctex("pkRoad2", 1024, 1024, (g) => {
  g.fillStyle = "#1c1a52"; g.fillRect(0, 0, 1024, 1024);
  for (let r = 0; r < 16; r++) for (let i = 0; i < 9; i++) { const q = hash2(r * 9 + (i % 8), 5), x = i * 128 - (r % 2) * 64, y = r * 64; g.fillStyle = `rgb(${54 + 34 * q},${46 + 24 * q},${124 + 44 * q})`; g.beginPath(); g.roundRect(x + 5, y + 5, 118, 54, 20); g.fill(); g.fillStyle = "rgba(170,150,255,0.16)"; g.beginPath(); g.roundRect(x + 14, y + 9, 100, 14, 7); g.fill(); }
});
let RT: THREE.WebGLRenderTarget | null = null, busy = false;
const vc = new THREE.PerspectiveCamera(), refl = new THREE.Plane(), nrm = new V3(), rwp = new V3(), cwp = new V3(), rot = new THREE.Matrix4(), look = new V3(), view = new V3(), tgt = new V3(), cp = new THREE.Vector4(), qv = new THREE.Vector4();
/** the mirror (three's Reflector maths) + a painted wet look: strong in the puddles, blurred + rippled on the stones */
export class WetRoad extends THREE.Mesh {
  private tm = { value: new THREE.Matrix4() }; private tex = { value: null as THREE.Texture | null }; private ck = { value: 1 };
  constructor(w: number, d: number, x: number, z: number, wet = 1) {
    const t = roadTex().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 4, d / 4); t.needsUpdate = true;
    const m = twoTone(new THREE.MeshLambertMaterial({ map: t })); super(new THREE.PlaneGeometry(w, d), m); const base = m.onBeforeCompile;
    RT = RT ?? new THREE.WebGLRenderTarget(432, 768, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 }); this.tex.value = RT.texture;
    m.onBeforeCompile = (sh, r) => {
      base.call(m, sh, r); Object.assign(sh.uniforms, NIGHT, { uTm: this.tm, uRf: this.tex, uWk: this.ck });
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp; varying vec4 vRf; uniform mat4 uTm;").replace("#include <project_vertex>", "#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz; vRf = uTm * vec4(vWp, 1.0);");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vWp; varying vec4 vRf; uniform sampler2D uRf; uniform vec3 uNk, uWarm; uniform float uWk;\n${NOISE}`)
        .replace("#include <aomap_fragment>", `{
  vec2 p = vWp.xz; float pud = smoothstep(0.5, 0.6, nN(p * vec2(0.62, 0.85) + 1.7) * 0.72 + 0.28 * nN(p * vec2(1.7, 2.3) + 4.0));
  vec2 wb = vec2(nN(p * vec2(3.1, 5.2)) - 0.5, nN(p * vec2(2.7, 4.6) + 9.0) - 0.5) * mix(0.03, 0.012, pud); vec2 uv = vRf.xy / vRf.w + wb;
  vec3 r = vec3(0.0); float ws = 0.0; float sp = mix(0.03, 0.012, pud), lod = mix(2.6, 0.9, pud);
  for (int i = -3; i <= 3; i++) { float k = float(i), w0 = exp(-k * k * 0.16); r += min(textureLod(uRf, clamp(uv + vec2(0.004 * k * wb.y * 40.0, sp * k), 0.002, 0.998), lod).rgb, vec3(2.4)) * w0; ws += w0; }
  r /= ws; vec3 V = normalize(cameraPosition - vWp); float fr = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.2); float k = clamp(mix(0.34 + 0.4 * fr, 0.74 + 0.2 * fr, pud) * uWk, 0.0, 0.94);
  vec3 dry = reflectedLight.directDiffuse * mix(uNk, vec3(1.0), 0.25) * mix(1.0, 0.45, pud) + uWarm * diffuseColor.rgb * 0.25 * exp(-pow((vWp.z + 3.6) / 2.4, 2.0));
  reflectedLight.directDiffuse = mix(dry, r * vec3(0.92, 0.9, 1.06), k);
}
#include <aomap_fragment>`);
    };
    m.customProgramCacheKey = () => "pkWetRoad"; this.ck.value = wet;
    this.rotation.x = -Math.PI / 2; this.position.set(x, 0, z); this.receiveShadow = true; this.frustumCulled = true; this.layers.set(NOINK);
    this.onBeforeRender = (R, scene, camera) => {
      if (busy || !(camera instanceof THREE.PerspectiveCamera) || !RT) return; busy = true;
      rwp.setFromMatrixPosition(this.matrixWorld); cwp.setFromMatrixPosition(camera.matrixWorld); nrm.set(0, 1, 0); view.subVectors(rwp, cwp);
      if (view.dot(nrm) > 0) { busy = false; return; }
      view.reflect(nrm).negate().add(rwp); rot.extractRotation(camera.matrixWorld); look.set(0, 0, -1).applyMatrix4(rot).add(cwp); tgt.subVectors(rwp, look).reflect(nrm).negate().add(rwp);
      vc.position.copy(view); vc.up.set(0, 1, 0).applyMatrix4(rot).reflect(nrm); vc.lookAt(tgt); vc.near = camera.near; vc.far = camera.far; vc.layers.mask = camera.layers.mask; vc.updateMatrixWorld(); vc.projectionMatrix.copy(camera.projectionMatrix);
      this.tm.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
      refl.setFromNormalAndCoplanarPoint(nrm, rwp).applyMatrix4(vc.matrixWorldInverse); cp.set(refl.normal.x, refl.normal.y, refl.normal.z, refl.constant); const pm = vc.projectionMatrix;
      qv.set((Math.sign(cp.x) + pm.elements[8]) / pm.elements[0], (Math.sign(cp.y) + pm.elements[9]) / pm.elements[5], -1, (1 + pm.elements[10]) / pm.elements[14]); cp.multiplyScalar(2 / cp.dot(qv)); pm.elements[2] = cp.x; pm.elements[6] = cp.y; pm.elements[10] = cp.z + 1 - 0.003; pm.elements[14] = cp.w; vc.projectionMatrixInverse.copy(pm).invert();
      const was = R.getRenderTarget(), au = R.shadowMap.autoUpdate; this.visible = false; R.shadowMap.autoUpdate = false; R.setRenderTarget(RT); R.state.buffers.depth.setMask(true); R.clear(); R.render(scene, vc); R.shadowMap.autoUpdate = au; R.setRenderTarget(was); this.visible = true; busy = false;
    };
  }
}
