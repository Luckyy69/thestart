// OWNER: interior agent. Shared kit for line.ts + brain.ts (inside the leg + BRAIN HQ): math helpers, the painted
// INTERIOR material (two-tone Phong + 4 fake point lights in WORLD space + a soft self-glow that follows the look +
// per-kind painting: MUSCLE meadow with parallel fibre furrows, WOOD grain, METAL / chrome env, plain painted maps),
// and geometry helpers (rounded boxes, rods, merge, tint, placement).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { twoTone, TONE } from "../bridge/shade";

export const TAU = Math.PI * 2;
export const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const h1 = (n: number) => hash(n, n * 0.37 + 1.3);
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
/** damped spring 0 -> 1 with overshoot (tau = seconds since the kick) */
export const spr = (tau: number, z = 5.5, w = 16) => (tau <= 0 ? 0 : 1 - Math.exp(-z * tau) * (Math.cos(w * tau) + (z / w) * Math.sin(w * tau)));
/** a decaying wiggle (0 at tau 0, dies out) */
export const wig = (tau: number, w = 18, d = 0.35) => (tau <= 0 ? 0 : Math.sin(tau * w) * Math.exp(-tau / d));
export const C = (h: string) => new THREE.Color(h);
export const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ============================== shared uniforms (world space) ==============================
export const LU = {
  uT: { value: 0 },
  /** the look tint (TONE lit relative to the place's base look) */
  uTint: { value: new THREE.Vector3(1, 1, 1) },
  uPLp: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uPLc: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uPLr: { value: [1, 1, 1, 1] },
};
/** keep the self-lit parts in step with the look (lit colour relative to a reference lit colour) */
export const refreshTint = (base: [number, number, number], k = 0.6) => {
  const L = TONE.uLitCol.value;
  LU.uTint.value.set(lerp(1, L.x / base[0], k), lerp(1, L.y / base[1], k), lerp(1, L.z / base[2], k));
};
export const GLSL_NOISE = /* glsl */ `
float iH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float iN(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(iH(i), iH(i + vec2(1.0, 0.0)), u.x), mix(iH(i + vec2(0.0, 1.0)), iH(i + vec2(1.0, 1.0)), u.x), u.y); }
float iFbm(vec2 p) { return 0.55 * iN(p) + 0.3 * iN(p * 2.1 + 3.1) + 0.15 * iN(p * 4.3 + 7.7); }
`;
const GLSL_COMMON = `
varying vec3 vMW; varying vec3 vRP;
uniform float uT; uniform vec3 uTint;
uniform vec3 uPLp[4]; uniform vec3 uPLc[4]; uniform float uPLr[4];
` + GLSL_NOISE;

export type Kind = "muscle" | "wood" | "metal" | "plain" | "brain";
export type LO = {
  spec?: number; shin?: number; rim?: [number, number, number]; vc?: boolean; color?: string; emissive?: THREE.Color;
  side?: THREE.Side; map?: THREE.Texture; alphaTest?: number; transparent?: boolean;
  /** self glow (albedo x look tint): keeps shaded interiors readable */
  glow?: number;
  /** the place offset (world x of the place origin) */
  ox?: number;
  /** fake-light gain */
  fl?: number;
};
const MATS = new Map<string, THREE.MeshPhongMaterial>();
export const lmat = (kind: Kind, o: LO = {}) => {
  const key = kind + JSON.stringify({ ...o, map: o.map ? o.map.uuid : 0, emissive: o.emissive ? o.emissive.getHexString() + o.emissive.r.toFixed(2) : 0 });
  const hit = MATS.get(key);
  if (hit) return hit;
  const spec = o.spec ?? 0.2, shin = o.shin ?? 30, rim = o.rim ?? [0.2, 0.14, 0.1], glow = o.glow ?? 0, ox = (o.ox ?? 1000).toFixed(1), fl = (o.fl ?? 1).toFixed(3);
  const m = new THREE.MeshPhongMaterial({
    color: o.color ?? "#ffffff", vertexColors: o.vc ?? false, specular: new THREE.Color(spec, spec * 0.96, spec * 0.9), shininess: shin,
    emissive: o.emissive ?? new THREE.Color(0, 0, 0), side: o.side ?? THREE.FrontSide, map: o.map ?? null, alphaTest: o.alphaTest ?? 0,
    transparent: o.transparent ?? false,
  });
  twoTone(m);
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, LU);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vMW; varying vec3 vRP;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        { vec4 mw = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mw = instanceMatrix * mw;
        #endif
          vMW = (modelMatrix * mw).xyz; vRP = vMW - vec3(${ox}, 0.0, 0.0); }`);
    let col = "", emit = "";
    if (kind === "muscle") col = `{
      // soft peach-pink muscle: big rolling mottle + PARALLEL fibre furrows along x (ploughed rows) + fine fibre hatching
      float mott = iFbm(vRP.xz * 0.35 + 2.0);
      diffuseColor.rgb *= 0.88 + 0.2 * mott;
      float w = vRP.z * 3.2 + 0.35 * sin(vRP.x * 0.45) + 0.25 * iN(vRP.xz * vec2(0.3, 1.0));
      float row = abs(fract(w) - 0.5) * 2.0;                                       // 0 in the furrow .. 1 on the ridge
      float fur = 1.0 - smoothstep(0.0, 0.22, row);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.78, 0.6, 0.66), fur * 0.55);
      float lne = 1.0 - smoothstep(0.0, fwidth(w) * 1.3 + 1e-4, abs(fract(w + 0.5) - 0.5));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.22, 0.3), lne * 0.45);
      float hatch = smoothstep(0.75, 1.0, sin((vRP.z * 30.0 + iN(vRP.xz * vec2(1.5, 6.0)) * 3.0) * 3.14159)) * 0.12;
      diffuseColor.rgb *= 1.0 - hatch;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.06, 0.92), smoothstep(0.6, 0.9, iN(vRP.xz * 0.8 + 9.0)) * 0.4);
    }`;
    if (kind === "wood") col = `{
      float g = sin((vRP.x * 0.5 + vRP.z * 0.7 + vRP.y * 3.0) * 11.0 + 3.0 * iN(vRP.xz * 1.6 + vRP.y));
      diffuseColor.rgb *= 0.84 + 0.16 * smoothstep(-0.2, 0.9, g);
    }`;
    if (kind === "brain") col = `{
      // brain tissue pink: a soft mottle, darker deep in the folds (vertex colour carries the fold depth)
      diffuseColor.rgb *= 0.92 + 0.12 * iFbm(vRP.xy * 2.0 + vRP.z);
    }`;
    if (glow > 0) emit += `totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)} * uTint;`;
    if (kind === "metal") emit += `{
      vec3 Rv = (inverse(viewMatrix) * vec4(reflect(-Vv, Nv), 0.0)).xyz;
      float y = Rv.y + 0.15 * sin(Rv.x * 3.0 + Rv.z * 2.0);
      vec3 env = mix(vec3(0.16, 0.14, 0.18), vec3(0.55, 0.5, 0.48), smoothstep(-0.6, -0.05, y));
      env = mix(env, vec3(0.2, 0.22, 0.3), smoothstep(-0.05, 0.08, y));
      env = mix(env, vec3(1.25, 1.22, 1.15), smoothstep(0.12, 0.3, y));
      env = mix(env, vec3(1.8, 1.75, 1.7), smoothstep(0.6, 0.75, y));
      totalEmissiveRadiance += env * diffuseColor.rgb * uTint * 0.8;
    }`;
    const lights = `
    {
      vec3 Nv = normalize(normal); vec3 Vv = normalize(vViewPosition); vec3 Pv = -vViewPosition;
      vec3 acc = vec3(0.0);
      for (int k = 0; k < 4; k++) {
        vec3 Lp = (viewMatrix * vec4(uPLp[k], 1.0)).xyz - Pv; float d = length(Lp); vec3 L = Lp / max(d, 1e-3);
        float a = 1.0 / (1.0 + d * d / (uPLr[k] * uPLr[k])); a *= a;
        float wr = max(dot(Nv, L) * 0.6 + 0.4, 0.0);
        float sp = pow(max(dot(Nv, normalize(L + Vv)), 0.0), ${shin.toFixed(1)}) * ${(spec * 2.4).toFixed(3)};
        acc += uPLc[k] * a * (diffuseColor.rgb * wr + sp);
      }
      float fr = pow(1.0 - saturate(dot(Nv, Vv)), 2.6);
      acc += vec3(${rim.map((v) => v.toFixed(3)).join(", ")}) * diffuseColor.rgb * 2.0 * fr;
      totalEmissiveRadiance += acc * ${fl} * uTint;
      ${emit}
    }`;
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\n" + GLSL_COMMON)
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + col)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n" + lights);
  };
  m.customProgramCacheKey = () => "asInt1_" + key;
  MATS.set(key, m);
  return m;
};

// ============================== geometry helpers ==============================
export const rbox = (w: number, h: number, d: number, r: number, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.max(1e-3, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)));
/** a round rod between two points (r at a, r2 at b) */
export const rodGeo = (a: THREE.Vector3, b: THREE.Vector3, r: number, seg = 10, r2 = r) => {
  const d = b.clone().sub(a), L = d.length();
  const g = new THREE.CylinderGeometry(r2, r, L, seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
  g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
};
/** merge geometries (position, normal, optional color; uv kept when every part has one) */
export const merge = (gs: THREE.BufferGeometry[], withColor = false) => {
  const P: number[] = [], N: number[] = [], Cc: number[] = [], U: number[] = [], I: number[] = [];
  const allUv = gs.every((g) => !!g.getAttribute("uv"));
  let off = 0;
  for (const g of gs) {
    const p = g.getAttribute("position"), n = g.getAttribute("normal"), c = g.getAttribute("color"), uv = g.getAttribute("uv");
    for (let i = 0; i < p.count; i++) {
      P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i));
      if (withColor) { if (c) Cc.push(c.getX(i), c.getY(i), c.getZ(i)); else Cc.push(1, 1, 1); }
      if (allUv) U.push(uv.getX(i), uv.getY(i));
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) I.push(g.index.getX(i) + off); else for (let i = 0; i < p.count; i++) I.push(i + off);
    off += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  if (withColor) out.setAttribute("color", new THREE.Float32BufferAttribute(Cc, 3));
  if (allUv) out.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
  out.setIndex(I);
  return out;
};
/** paint a whole geometry one vertex colour */
export const tint = (g: THREE.BufferGeometry, hex: string) => {
  const c = C(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};
/** place a geometry (rotation then translate) and return it */
export const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z); return g;
};
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o;
};
/** a flat textured plane (w x h) facing +z, centred */
export const card = (w: number, h: number, map: THREE.Texture, o: LO = {}) => mesh(new THREE.PlaneGeometry(w, h), lmat("plain", { map, spec: 0.05, ...o }), 0, 0, 0, false);

// ---------------- temporary debug camera (OFF: DEBUG_CAMS = null) ----------------
export type DbgCam = { pos: [number, number, number]; look: [number, number, number]; fov: number };
const E = (x: number, y: number, z: number, lx: number, ly: number, lz: number, fov: number): DbgCam => ({ pos: [2000 + x, y, z], look: [2000 + lx, ly, lz], fov });
export const DEBUG_CAMS = null as Record<number, DbgCam> | null;
export const applyDbg = (f: number, cam: THREE.PerspectiveCamera) => {
  const d = DEBUG_CAMS?.[f]; if (!d) return;
  cam.position.set(...d.pos); cam.up.set(0, 1, 0); cam.lookAt(...d.look); cam.fov = d.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
};
