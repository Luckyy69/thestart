// OWNER: agent a (sets). Shared helpers for the WORLD-LIT sets (the street, the mouth, the jungle): cached two-tone materials
// (bridge/shade twoTone: the look's lit / shade colours + the world sun's shadow map, so the cast, props and sets agree),
// a RIM variant (a backlit fresnel edge glow + a soft leaf translucency: the jungle's warm low sun from behind), value noise,
// and small geometry helpers.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";

// ---------------------------------------------------------------- noise
const vh = (x: number, z: number) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };
/** smooth value noise 0..1 */
export const vn = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = vh(xi, zi), b = vh(xi + 1, zi), c = vh(xi, zi + 1), d = vh(xi + 1, zi + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
};
export const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- materials
const MC = new Map<string, THREE.Material>();
/** a cached two-tone Lambert */
export const hm = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(o)); MC.set(key, m); }
  return m;
};
/** a cached two-tone Phong (glossy: the specular is kept, masked by the sun's shadow) */
export const hp = (key: string, o: THREE.MeshPhongMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshPhongMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshPhongMaterial({ shininess: 40, specular: "#ffffff", ...o })); MC.set(key, m); }
  return m;
};
/** a two-tone material + a BACKLIGHT RIM (fresnel edge x how much the sun sits behind the surface, as seen from the lens) +
 *  a soft TRANSLUCENCY (a leaf lit from behind glows yellow-green on its shaded face). rim / trans in linear units. */
export const rimMat = (key: string, o: THREE.MeshPhongMaterialParameters & { rim?: number; trans?: number; rimCol?: string; transCol?: string } = {}) => {
  let m = MC.get(key) as THREE.MeshPhongMaterial | undefined;
  if (m) return m;
  const { rim = 1.2, trans = 0.35, rimCol = "#ffb066", transCol = "#c8ff60", ...p } = o;
  m = twoTone(new THREE.MeshPhongMaterial({ shininess: 30, specular: "#000000", ...p }));
  const base = m.onBeforeCompile, rc = new THREE.Color(rimCol), tc = new THREE.Color(transCol);
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r);
    sh.uniforms.uRimC = { value: new THREE.Vector3(rc.r * rim, rc.g * rim, rc.b * rim) };
    sh.uniforms.uTrC = { value: new THREE.Vector3(tc.r * trans, tc.g * trans, tc.b * trans) };
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uRimC; uniform vec3 uTrC;")
      .replace("#include <aomap_fragment>", `#if NUM_DIR_LIGHTS > 0
{
  vec3 sV = directionalLights[ 0 ].direction;
  float back = clamp( dot( -geometryViewDir, sV ), 0.0, 1.0 );                  // 1 = the sun right behind the surface
  float fr = pow( 1.0 - clamp( abs( dot( geometryNormal, geometryViewDir ) ), 0.0, 1.0 ), 2.6 );
  float vis = max( sunVis, 0.3 );
  reflectedLight.directDiffuse += uRimC * fr * smoothstep( 0.05, 0.75, back ) * vis;
  reflectedLight.directDiffuse += diffuseColor.rgb * uTrC * smoothstep( 0.0, 0.9, back ) * clamp( dot( -geometryNormal, sV ) * 0.5 + 0.5, 0.0, 1.0 ) * vis;
}
#endif
#include <aomap_fragment>`);
  };
  m.customProgramCacheKey = () => `chRim_${rim}_${trans}_${rimCol}_${transCol}`;
  MC.set(key, m);
  return m;
};
/** a cached unlit (self-lit) material */
export const um = (key: string, o: THREE.MeshBasicMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshBasicMaterial | undefined;
  if (!m) { m = new THREE.MeshBasicMaterial(o); MC.set(key, m); }
  return m;
};
export const rep2 = (t: THREE.Texture, x = 1, y = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ---------------------------------------------------------------- geometry
/** a height-field grid over x / z sample lists (vertex colours from col(x, z, y)), uv in metres / uvS */
export const heightGrid = (xs: number[], zs: number[], h: (x: number, z: number) => number, col: (x: number, z: number, y: number, c: THREE.Color) => void, uvS = 4) => {
  const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), cl = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), c = new THREE.Color();
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = xs[i], z = zs[j], y = h(x, z), k = j * nx + i;
    pos.set([x, y, z], k * 3); uv.set([x / uvS, -z / uvS], k * 2);
    col(x, z, y, c); cl.set([c.r, c.g, c.b], k * 3);
  }
  const idx: number[] = [];
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a range with fine steps near 0 growing geometrically out to +-max */
export const spread = (fine: number, step: number, max: number, grow = 1.12, cap = 200) => {
  const a: number[] = [];
  for (let x = -fine; x <= fine + 1e-6; x += step) a.push(x);
  let x = fine, s = step;
  while (x < max) { s = Math.min(cap, s * grow); x += s; a.push(x); a.unshift(-x); }
  return a;
};
/** a flat leaf blade (an elongated pointed ellipse, slightly cupped + arched) in the xy plane, tip at +y, length L, width W */
export const leafGeo = (L: number, W: number, seg = 8, cup = 0.18, arch = 0.12, notches = 0) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const v = i / seg, w = W * 0.5 * Math.pow(Math.sin(Math.PI * Math.min(1, v * 1.04)), 0.8) * (1 - 0.15 * v);
    const y = v * L, zA = -arch * L * Math.sin(Math.PI * v) * 0.5 - arch * L * v * v;
    for (const s of [-1, 0, 1]) {
      let ww = w;
      if (notches && s !== 0 && i > 0 && i < seg && i % 2 === 0) ww *= 0.55;
      pos.push(s * ww, y, zA + (s === 0 ? 0 : cup * W * 0.5)); uv.push(0.5 + s * 0.5, v);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j, b = a + 1, c = a + 3, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** orient: a matrix that puts a leaf (xy plane, tip +y) at p, pointing along dir, its face turned toward `face` */
export const leafAt = (p: THREE.Vector3, dir: THREE.Vector3, face: THREE.Vector3, s = 1) => {
  const y = dir.clone().normalize(), z0 = face.clone().sub(y.clone().multiplyScalar(face.dot(y)));
  const z = z0.lengthSq() < 1e-6 ? new THREE.Vector3(0, 0, 1) : z0.normalize(), x = new THREE.Vector3().crossVectors(y, z);
  return new THREE.Matrix4().makeBasis(x.multiplyScalar(s), y.multiplyScalar(s), z.multiplyScalar(s)).setPosition(p);
};

// ---------------------------------------------------------------- THE WET BOARDS: gloss two-tone + a true sky / wheel reflection
/** set per frame (sets_fair wetUpdate): the sky colours that lie in the wet boards, the wheel (world centre x, y, z, R), its light and turn, the wetness */
export const WET = { uW0: { value: new THREE.Color() }, uW1: { value: new THREE.Color() }, uW2: { value: new THREE.Color() }, uWh: { value: new THREE.Vector4(0, 0, -999, 1) }, uWhK: { value: 0 }, uWhA: { value: 0 }, uWetK: { value: 1 } };
export const wetMat = (key: string, o: THREE.MeshPhongMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshPhongMaterial | undefined; if (m) return m;
  m = twoTone(new THREE.MeshPhongMaterial({ shininess: 60, specular: "#8a6a5a", vertexColors: true, ...o })); const base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r); Object.assign(sh.uniforms, WET);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWw;").replace("#include <project_vertex>", "#include <project_vertex>\nvWw = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vWw; uniform vec3 uW0; uniform vec3 uW1; uniform vec3 uW2; uniform vec4 uWh; uniform float uWhK; uniform float uWhA; uniform float uWetK;
float wH(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float wN(vec2 p){ vec2 i = floor(p), q = fract(p); q = q * q * (3.0 - 2.0 * q); return mix(mix(wH(i), wH(i + vec2(1, 0)), q.x), mix(wH(i + vec2(0, 1)), wH(i + vec2(1, 1)), q.x), q.y); }`)
      .replace("#include <aomap_fragment>", `{
  vec3 upV2 = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); float upK = smoothstep(0.75, 0.95, dot(geometryNormal, upV2));
  vec3 V = normalize(vWw - cameraPosition); vec2 wob = vec2(wN(vWw.xz * vec2(2.2, 1.1)) - 0.5, wN(vWw.xz * vec2(2.6, 1.3) + 9.7) - 0.5);
  vec3 R = normalize(vec3(V.x + 0.07 * wob.x, -V.y + 0.05 * wob.y, V.z)); float el = asin(clamp(R.y, 0.0, 1.0));
  vec3 refl = mix(uW0, uW1, smoothstep(0.02, 0.32, el)); refl = mix(refl, uW2, smoothstep(0.3, 0.8, el));
  float t = (uWh.z - vWw.z) / min(R.z, -1e-3); vec2 q = (vWw + R * t).xy - uWh.xy; float rr = length(q) / uWh.w, an = atan(q.y, q.x) - uWhA;
  float ring = exp(-pow((rr - 0.95) / 0.09, 2.0)) + 0.8 * exp(-pow(rr / 0.3, 2.0)); float cab = exp(-pow((rr - 1.0) / 0.13, 2.0)) * smoothstep(0.55, 1.0, cos(an * 12.0));
  refl += (vec3(1.0, 0.62, 0.26) * ring * 0.9 + vec3(1.0, 0.4, 0.42) * cab) * uWhK * step(0.0, t);
  float pud = smoothstep(0.34, 0.66, wN(vWw.xz * vec2(0.9, 0.55) + 3.1) * 0.7 + 0.3 * wN(vWw.xz * vec2(2.4, 1.2)));
  float fr = 0.24 + 0.76 * pow(1.0 - clamp(-V.y, 0.0, 1.0), 3.0);
  reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, refl, clamp(upK * fr * mix(0.4, 1.0, pud) * uWetK, 0.0, 0.8));
}
#include <aomap_fragment>`);
  };
  m.customProgramCacheKey = () => "phWet1"; MC.set(key, m); return m;
};
