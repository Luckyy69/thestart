// OWNER: interior agent. Kit for joint.ts: math helpers, the JOINT material patch (two-tone Phong + 4 fake point lights
// + pool CAUSTICS dancing on everything near the golden fluid + per-kind painting: the glowing capsule MEMBRANE, ivory
// BONE with glass-smooth CARTILAGE caps, pink spa deck TILES, wet sheen, chrome), the golden FLUID shader, the bubble
// SHELL shader, geometry helpers and canvas textures (signs). Coordinates in shaders are JOINT-LOCAL (x - 1000).
import * as THREE from "three";
import { twoTone, TONE } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { JOINT, V3 } from "./story";

export const TAU = Math.PI * 2;
export const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const h1 = (n: number) => hash(n, n * 0.37 + 1.3);
export const vn = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
};
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
/** damped spring step (0 -> 1 with overshoot) */
export const spr = (tau: number, z = 5.5, w = 16) => (tau <= 0 ? 0 : 1 - Math.exp(-z * tau) * (Math.cos(w * tau) + (z / w) * Math.sin(w * tau)));
export const C = (h: string) => new THREE.Color(h);
const JX = JOINT[0].toFixed(1);

// ============================== shared uniforms (JOINT-LOCAL) ==============================
export const JU = {
  uT: { value: 0 },
  /** caustic gain, membrane glow gain, wet gain, look tint mix */
  uK: { value: new THREE.Vector4(1, 1, 1, 0.45) },
  /** the look tint (TONE lit relative to the spa look), refreshed per frame */
  uTint: { value: new THREE.Vector3(1, 1, 1) },
  /** bubble: centre xyz, radius */
  uBub: { value: new THREE.Vector4(0, 0.8, 0, 0) },
  uPLp: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uPLc: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uPLr: { value: [1, 1, 1, 1] },
};
/** the spa look's TONE lit colour: the tint is the current lit relative to this */
const SPA_LIT = new THREE.Vector3(2.0, 1.55, 1.05);
export const refreshTint = () => {
  const L = TONE.uLitCol.value, k = JU.uK.value.w;
  JU.uTint.value.set(lerp(1, L.x / SPA_LIT.x, k), lerp(1, L.y / SPA_LIT.y, k), lerp(1, L.z / SPA_LIT.z, k));
};
export const GLSL_NOISE = `
float jH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 jH2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float jN(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(jH(i), jH(i + vec2(1.0, 0.0)), u.x), mix(jH(i + vec2(0.0, 1.0)), jH(i + vec2(1.0, 1.0)), u.x), u.y); }
float jFbm(vec2 p) { return 0.55 * jN(p) + 0.3 * jN(p * 2.1 + 3.1) + 0.15 * jN(p * 4.3 + 7.7); }
/** animated voronoi edge network (caustics): 1 on the cell borders */
float jCaus(vec2 q, float t) {
  vec2 ip = floor(q), fp = fract(q); float d1 = 8.0, d2 = 8.0;
  for (int j = -1; j <= 1; j++) for (int k = -1; k <= 1; k++) {
    vec2 o = vec2(float(j), float(k)); vec2 h = jH2(ip + o);
    vec2 r = o + 0.5 + 0.42 * sin(t * (0.5 + 0.4 * h) + 6.2831 * h) - fp; float dd = dot(r, r);
    if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) { d2 = dd; }
  }
  float e = sqrt(d2) - sqrt(d1);
  return 1.0 - smoothstep(0.03, 0.2, e);
}
`;
const GLSL_COMMON = `
varying vec3 vMW;
uniform float uT; uniform vec4 uK; uniform vec3 uTint; uniform vec4 uBub;
uniform vec3 uPLp[4]; uniform vec3 uPLc[4]; uniform float uPLr[4];
` + GLSL_NOISE;

export type Kind = "memb" | "flesh" | "bone" | "deck" | "plain" | "wood" | "chrome" | "tendon";
export type JO = { spec?: number; shin?: number; rim?: [number, number, number]; vc?: boolean; color?: string; emissive?: THREE.Color; side?: THREE.Side; map?: THREE.Texture; caus?: number; alphaTest?: number };
const MATS = new Map<string, THREE.MeshPhongMaterial>();
/** two-tone Phong + the spa's fake lights + pool caustics. bone: attribute aCart (0 bone .. 1 cartilage). */
export const jmat = (kind: Kind, o: JO = {}) => {
  const key = kind + JSON.stringify({ ...o, map: o.map ? o.map.uuid : 0, emissive: o.emissive ? o.emissive.getHexString() : 0 });
  const hit = MATS.get(key);
  if (hit) return hit;
  const spec = o.spec ?? 0.3, shin = o.shin ?? 40, rim = o.rim ?? [0.3, 0.14, 0.12], caus = o.caus ?? 1;
  const m = new THREE.MeshPhongMaterial({
    color: o.color ?? "#ffffff", vertexColors: o.vc ?? false, specular: new THREE.Color(spec, spec * 0.94, spec * 0.9), shininess: shin,
    emissive: o.emissive ?? new THREE.Color(0, 0, 0), side: o.side ?? THREE.FrontSide, map: o.map ?? null, alphaTest: o.alphaTest ?? 0,
  });
  twoTone(m);
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, JU);
    let vdecl = "varying vec3 vMW;", vbody = "";
    if (kind === "bone") { vdecl += "\nattribute float aCart; varying float vCart;"; vbody = "vCart = aCart;"; }
    if (kind === "memb") { vdecl += "\nattribute float aGlow; varying float vGlow;"; vbody = "vGlow = aGlow;"; }
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n" + vdecl)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        { vec4 mw = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mw = instanceMatrix * mw;
        #endif
          vMW = (modelMatrix * mw).xyz - vec3(${JX}, 0.0, 0.0); ${vbody} }`);
    let fdecl = "";
    if (kind === "bone") fdecl = "varying float vCart;";
    if (kind === "memb") fdecl = "varying float vGlow;";
    let col = "", emit = "";
    if (kind === "memb") {
      col = `{
        // the capsule membrane: mottled pink, a branching vein net, little fat pearls
        float mott = jFbm(vec2(atan(vMW.z, vMW.x) * 3.0, vMW.y * 0.55) + 1.3);
        diffuseColor.rgb *= 0.86 + 0.28 * mott;
        float vv = abs(jFbm(vec2(atan(vMW.z, vMW.x) * 2.2, vMW.y * 0.42) * 1.0 + vec2(4.1, 0.0)) - 0.5);
        float vein = 1.0 - smoothstep(0.009, 0.009 + fwidth(vv) * 1.5 + 0.008, vv);
        float vv2 = abs(jFbm(vec2(atan(vMW.z, vMW.x) * 5.0, vMW.y * 1.1) + vec2(9.7, 2.0)) - 0.5);
        float vein2 = 1.0 - smoothstep(0.004, 0.004 + fwidth(vv2) * 1.5 + 0.004, vv2);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.05, 0.2), 0.75 * vein + 0.4 * vein2);
      }`;
      emit = `{
        // the sun outside the finger glowing THROUGH the membrane (strongest overhead), veins as dark silhouettes
        float mott = 0.7 + 0.45 * jFbm(vec2(atan(vMW.z, vMW.x) * 3.0, vMW.y * 0.55) + 1.3);
        float vv = abs(jFbm(vec2(atan(vMW.z, vMW.x) * 2.2, vMW.y * 0.42) + vec2(4.1, 0.0)) - 0.5);
        float vein = 1.0 - smoothstep(0.006, 0.02, vv);
        float g = vGlow * mott * (1.0 - 0.75 * vein) * uK.y;
        vec3 sk = mix(vec3(1.0, 0.36, 0.42), vec3(1.0, 0.72, 0.6), clamp(vGlow * mott - 0.35, 0.0, 1.0));
        totalEmissiveRadiance += sk * g * 0.9 * uTint;
      }`;
    }
    if (kind === "flesh") col = `{
      float fib = 0.5 + 0.5 * sin(vMW.y * 9.0 + 2.0 * sin(atan(vMW.z, vMW.x) * 14.0));
      diffuseColor.rgb *= 0.86 + 0.2 * fib;
    }`;
    if (kind === "tendon") col = `{
      float fib = 0.5 + 0.5 * sin((vMW.x + vMW.y) * 26.0);
      diffuseColor.rgb *= 0.92 + 0.1 * fib;
    }`;
    if (kind === "bone") {
      col = `{
        float g = jFbm(vMW.xz * 2.1 + vMW.y * 1.7);
        vec2 sp = vec2(vMW.x * 0.8 + vMW.z, vMW.y) * 6.0; vec2 h = jH2(floor(sp));
        float pit = (1.0 - smoothstep(0.05, 0.11, length(fract(sp) - 0.5))) * step(0.72, h.x);
        float boneK = 1.0 - vCart;
        diffuseColor.rgb *= mix(1.0, (0.9 + 0.16 * g) * (1.0 - 0.2 * pit), boneK);
        // the cap's edge: a crisp darker seam where cartilage meets bone
        float seam = 1.0 - smoothstep(0.0, 0.16, abs(vCart - 0.5));
        diffuseColor.rgb *= 1.0 - 0.35 * seam;
      }`;
      emit = `{
        // cartilage: glass-smooth blue-white, a hard studio streak + a cold rim (it reads as wet porcelain)
        vec3 Rv = reflect(-Vv, Nv);
        float streak = smoothstep(0.72, 0.78, Rv.y) * (1.0 - smoothstep(0.9, 0.97, Rv.y));
        float streak2 = smoothstep(0.93, 0.99, dot(Rv, normalize(vec3(-0.5, 0.45, 0.74))));
        float frc = pow(1.0 - saturate(dot(Nv, Vv)), 3.0);
        totalEmissiveRadiance += vCart * (vec3(1.1, 1.18, 1.3) * (0.4 * streak + 1.2 * streak2) + vec3(0.45, 0.65, 0.95) * frc * 0.1) * uTint;
        totalEmissiveRadiance += (1.0 - vCart) * vec3(1.0, 0.85, 0.6) * smoothstep(0.85, 0.98, dot(Rv, normalize(vec3(-0.5, 0.45, 0.74)))) * 0.35;
      }`;
    }
    if (kind === "deck") col = `{
      // pink tissue spa tiles (0.42 m), cream grout, a soft wet patina
      vec2 q = vMW.xz / 0.42; vec2 c = floor(q); vec2 f = fract(q) - 0.5;
      float b = max(abs(f.x), abs(f.y));
      float aa = fwidth(b) * 1.2 + 0.004;
      float grout = smoothstep(0.43 - aa, 0.45 + aa, b);
      float tv = jH(c);
      vec3 tile = mix(vec3(1.0, 0.62, 0.66), vec3(0.98, 0.74, 0.74), tv) * (0.96 + 0.08 * jFbm(vMW.xz * 3.0));
      tile *= 1.0 - 0.12 * smoothstep(0.25, 0.43, b);
      diffuseColor.rgb *= mix(tile, vec3(1.0, 0.93, 0.86), grout);
    }`;
    if (kind === "wood") col = `{
      float g = sin((vMW.x * 0.6 + vMW.z * 0.6 + vMW.y * 3.0) * 9.0 + 3.0 * jN(vMW.xz * 1.3 + vMW.y));
      diffuseColor.rgb *= 0.86 + 0.14 * smoothstep(-0.2, 0.9, g);
    }`;
    if (kind === "chrome") emit = `{
      vec3 Rv = reflect(-Vv, Nv);
      vec3 env = mix(vec3(0.95, 0.55, 0.3), vec3(1.0, 0.7, 0.75), smoothstep(-0.2, 0.3, Rv.y));
      env = mix(env, vec3(1.4, 1.3, 1.25), smoothstep(0.55, 0.62, Rv.y));
      totalEmissiveRadiance += env * 0.55 * uTint;
    }`;
    const lights = `
    {
      vec3 Nv = normalize(normal); vec3 Vv = normalize(vViewPosition); vec3 Pv = -vViewPosition;
      vec3 acc = vec3(0.0);
      for (int k = 0; k < 4; k++) {
        vec3 Lp = (viewMatrix * vec4(uPLp[k] + vec3(${JX}, 0.0, 0.0), 1.0)).xyz - Pv; float d = length(Lp); vec3 L = Lp / max(d, 1e-3);
        float a = 1.0 / (1.0 + d * d / (uPLr[k] * uPLr[k])); a *= a;
        float wr = max(dot(Nv, L) * 0.65 + 0.35, 0.0);
        float sp = pow(max(dot(Nv, normalize(L + Vv)), 0.0), ${shin.toFixed(1)}) * ${(spec * 2.4).toFixed(3)};
        acc += uPLc[k] * a * (diffuseColor.rgb * wr + sp);
      }
      float fr = pow(1.0 - saturate(dot(Nv, Vv)), 2.6);
      acc += vec3(${rim.map((v) => v.toFixed(3)).join(", ")}) * diffuseColor.rgb * 2.0 * fr;
      // pool caustics: golden light bouncing off the fluid onto anything just above it (fades with height + distance)
      {
        vec3 Nw = normalize((vec4(Nv, 0.0) * viewMatrix).xyz);
        float rr = length(vMW.xz);
        float nearPool = (1.0 - smoothstep(2.6, 4.6, rr)) + (1.0 - smoothstep(1.2, 2.6, abs(vMW.z))) * (1.0 - smoothstep(6.0, 7.2, abs(vMW.x)));
        float hk = exp(-max(vMW.y - 0.05, 0.0) / 1.1) * step(-0.25, vMW.y);
        float face = 0.35 + 0.65 * clamp(0.6 - Nw.y, 0.0, 1.0);
        float c = jCaus(vMW.xz * 1.3 + vec2(vMW.y * 0.9, -vMW.y * 0.6), uT * 1.2) * 0.65 + jCaus(vMW.xz * 2.6 + 5.0 + vMW.y, uT * 1.7) * 0.35;
        acc += vec3(1.0, 0.72, 0.28) * diffuseColor.rgb * c * clamp(nearPool, 0.0, 1.0) * hk * face * 0.85 * uK.x * ${caus.toFixed(2)} * uTint;
      }
      totalEmissiveRadiance += acc;
      ${emit}
    }`;
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\n" + GLSL_COMMON + fdecl)
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + col)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n" + lights);
  };
  m.customProgramCacheKey = () => "knJoint2_" + key;
  MATS.set(key, m);
  return m;
};

// ============================== the golden synovial fluid ==============================
/** self-lit glossy honey. attributes: aWet (1 at the waterline round the bones / bubble), aDip (0..1 inside the dip). */
export const fluidMat = () => new THREE.ShaderMaterial({
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uT: { value: 0 }, uTint: { value: new THREE.Vector3(1, 1, 1) }, uBub: { value: new THREE.Vector4() }, uSw: { value: new THREE.Vector4() }, uRip: { value: new THREE.Vector4() }, uPearl: { value: 0 } }]),
  fog: true,
  vertexShader: /* glsl */ `attribute float aWet; attribute float aDip; varying float vWet; varying float vDip; varying vec3 vW; varying vec3 vN;
    #include <fog_pars_vertex>
    void main(){ vWet = aWet; vDip = aDip; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,
  fragmentShader: /* glsl */ `uniform float uT; uniform vec3 uTint; uniform vec4 uBub; uniform vec4 uSw; uniform vec4 uRip; uniform float uPearl;
    varying float vWet; varying float vDip; varying vec3 vW; varying vec3 vN;
    #include <fog_pars_fragment>
    ${GLSL_NOISE}
    void main(){
      vec3 P = vW - vec3(${JX}, 0.0, 0.0);
      vec2 p = P.xz;
      // slow syrupy flow: the normal is perturbed by drifting fbm (thick, lazy highlights)
      float e = 0.06;
      float n0 = jFbm(p * 0.9 + vec2(uT * 0.07, -uT * 0.05)), nx = jFbm((p + vec2(e, 0.0)) * 0.9 + vec2(uT * 0.07, -uT * 0.05)), nz = jFbm((p + vec2(0.0, e)) * 0.9 + vec2(uT * 0.07, -uT * 0.05));
      vec3 N = normalize(normalize(vN) + 0.35 * vec3(-(nx - n0) / e, 0.0, -(nz - n0) / e) * 0.25);
      vec3 V = normalize(cameraPosition - vW);
      float c1 = jCaus(p * 1.7 + vec2(n0 * 0.8), uT * 0.8), c2 = jCaus(p * 3.4 + 7.0, uT * 1.2);
      vec3 deep = vec3(0.6, 0.22, 0.02), mid = vec3(1.0, 0.55, 0.07), hi = vec3(1.2, 0.92, 0.4);
      float n1 = jFbm(p * 0.35 + vec2(-uT * 0.04, uT * 0.03));
      float depthK = clamp(0.25 + 0.55 * n1 + 0.9 * vDip, 0.0, 1.0);
      vec3 col = mix(mid, deep, depthK * 0.7);
      col += hi * (0.16 * c1 + 0.09 * c2) * (0.6 + 0.6 * n0) * (1.0 - 0.7 * vDip);
      // the dip: a sinking whirlpool (spiral bands) when the pressure drops
      float r = length(p - uSw.xy), a = atan(p.y - uSw.y, p.x - uSw.x);
      float sw = 0.5 + 0.5 * sin(a * 3.0 + r * 9.0 - uT * 7.0);
      col = mix(col, mix(deep * 0.7, vec3(1.05, 0.62, 0.14), sw), uSw.z * smoothstep(0.05, 0.4, vDip) * 0.75);
      // fresnel: the pink glowing capsule mirrored at grazing angles + a sharp syrupy specular
      float fr = pow(1.0 - abs(dot(N, V)), 4.0);
      col = mix(col, vec3(1.15, 0.6, 0.62), fr * 0.55);
      vec3 H = normalize(normalize(vec3(-0.35, 1.0, -0.55)) + V);
      float sp = pow(max(dot(N, H), 0.0), 220.0);
      vec3 H2 = normalize(normalize(vec3(0.4, 0.9, -0.3)) + V);
      float sp2 = pow(max(dot(N, H2), 0.0), 90.0);
      col += vec3(1.4, 1.3, 1.1) * (smoothstep(0.35, 0.6, sp) * 0.9 + 0.25 * sp2);
      // the birth ripple: a bright travelling crest
      float rb = length(p - uBub.xz);
      col += vec3(1.3, 1.25, 1.0) * uRip.y * exp(-pow((rb - uRip.x) / 0.07, 2.0));
      // the waterline round the bones + the bubble's meniscus (bright, wet)
      col = mix(col, vec3(1.35, 1.12, 0.62), smoothstep(0.35, 0.95, vWet) * 0.75);
      // the pearly birth glow spilling onto the fluid
      col += vec3(0.5, 0.75, 0.9) * uPearl * exp(-rb * rb / 0.6);
      gl_FragColor = vec4(col * uTint, 1.0);
      #include <fog_fragment>
    }`,
});

/** the bubble's glossy shell: nearly clear in the middle (the cast card shows the face), a fresnel rim, iridescent
 *  bands and two window highlights. Transparent, depthWrite false, NOINK. */
export const shellMat = () => new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uA: { value: 0 } },
  vertexShader: /* glsl */ `uniform float uT; varying vec3 vW; varying vec3 vN; varying vec3 vNv;
    void main(){ vec3 p = position * (1.0 + 0.018 * sin(position.y * 5.0 + uT * 4.0) + 0.014 * sin(position.x * 6.0 - uT * 3.3));
      vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vNv = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform float uT, uA; varying vec3 vW; varying vec3 vN; varying vec3 vNv;
    ${GLSL_NOISE}
    void main(){
      vec3 V = normalize(cameraPosition - vW); vec3 N = normalize(vN);
      float c = abs(dot(N, V)), fr = 1.0 - c;
      float band = fr * 2.4 + jFbm(vW.xy * 2.0 + vW.z + uT * 0.2) * 1.4 + uT * 0.2;
      vec3 iri = 0.55 + 0.45 * cos(6.2831 * (band + vec3(0.0, 0.33, 0.67)));
      vec3 col = mix(vec3(0.92, 0.98, 1.1), iri, 0.55);
      float a = 0.04 + 0.75 * pow(fr, 2.2);
      vec3 Nv = normalize(vNv);
      float h = dot(Nv, normalize(vec3(-0.45, 0.55, 0.7)));
      float sp = smoothstep(0.95, 0.965, h);
      float h2 = dot(Nv, normalize(vec3(0.5, -0.3, 0.81)));
      sp = max(sp, smoothstep(0.985, 0.99, h2) * 0.8);
      float arc = smoothstep(0.80, 0.83, h) * (1.0 - smoothstep(0.86, 0.89, h)) * step(0.0, Nv.y - Nv.x);
      sp = max(sp, arc * 0.6);
      col = mix(col, vec3(1.6), sp); a = max(a, sp);
      gl_FragColor = vec4(col, a * uA);
    }`,
  transparent: true, depthWrite: false, side: THREE.FrontSide,
});

// ============================== geometry helpers ==============================
/** a tube through points with radius(u, angle) and per-vertex colour(u, angle) */
export const tubeGeo = (pts: V3[], rad: (u: number, a: number) => number, na: number, col?: (u: number, a: number) => THREE.Color, closeEnds = false) => {
  const ns = pts.length - 1, P: number[] = [], Cc: number[] = [], idx: number[] = [];
  const T: THREE.Vector3[] = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(ns, i + 1)]; return new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); });
  const N = new THREE.Vector3(0, 1, 0); if (Math.abs(T[0].y) > 0.9) N.set(1, 0, 0);
  N.addScaledVector(T[0], -N.dot(T[0])).normalize();
  const B = new THREE.Vector3(), q = new THREE.Vector3();
  for (let i = 0; i <= ns; i++) {
    const t = T[i];
    if (i) N.addScaledVector(t, -N.dot(t)).normalize();
    B.crossVectors(t, N);
    const u = i / ns;
    for (let j = 0; j <= na; j++) {
      const a = (j / na) * TAU, r = rad(u, a);
      q.set(0, 0, 0).addScaledVector(N, Math.cos(a)).addScaledVector(B, Math.sin(a));
      P.push(pts[i][0] + q.x * r, pts[i][1] + q.y * r, pts[i][2] + q.z * r);
      const c = col ? col(u, a) : C("#ffffff"); Cc.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < ns; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + 1, c = a + na + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  if (closeEnds) {
    for (const [i, s] of [[0, -1], [ns, 1]] as [number, number][]) {
      const ci = P.length / 3; P.push(...pts[i]); const c = col ? col(i / ns, 0) : C("#ffffff"); Cc.push(c.r, c.g, c.b);
      for (let j = 0; j < na; j++) { const a = i * (na + 1) + j; if (s < 0) idx.push(ci, a, a + 1); else idx.push(ci, a + 1, a); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(Cc, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** merge geometries that share the same attribute set (position, normal, optional color) */
export const merge = (gs: THREE.BufferGeometry[], withColor = false) => {
  const P: number[] = [], N: number[] = [], Cc: number[] = [], I: number[] = [];
  let off = 0;
  for (const g0 of gs) {
    const g = g0.index ? g0 : g0;
    const p = g.getAttribute("position"), n = g.getAttribute("normal"), c = g.getAttribute("color");
    for (let i = 0; i < p.count; i++) {
      P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i));
      if (withColor) { if (c) Cc.push(c.getX(i), c.getY(i), c.getZ(i)); else Cc.push(1, 1, 1); }
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) I.push(g.index.getX(i) + off); else for (let i = 0; i < p.count; i++) I.push(i + off);
    off += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  if (withColor) out.setAttribute("color", new THREE.Float32BufferAttribute(Cc, 3));
  out.setIndex(I);
  return out;
};
/** paint a whole geometry one vertex colour (for merged multi-colour props) */
export const tint = (g: THREE.BufferGeometry, hex: string) => {
  const c = C(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};
/** a box between two points (w x h cross-section) */
export const beamGeo = (a: THREE.Vector3, b: THREE.Vector3, w: number, h: number) => {
  const d = b.clone().sub(a), L = d.length();
  const g = new THREE.BoxGeometry(w, h, L);
  const m = new THREE.Matrix4().lookAt(new THREE.Vector3(), d, Math.abs(d.y / L) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0));
  m.setPosition(a.clone().add(b).multiplyScalar(0.5));
  return g.applyMatrix4(m);
};
/** a round rod between two points */
export const rodGeo = (a: THREE.Vector3, b: THREE.Vector3, r: number, seg = 10) => {
  const d = b.clone().sub(a), L = d.length();
  const g = new THREE.CylinderGeometry(r, r, L, seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
  g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
};
export const softTex = () => ctex("knJSoft", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.3, "rgba(255,255,255,0.45)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

// ============================== textures (signs) ==============================
const FONT = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const INK = "#1c1420";
/** "SYNOVIAL SPA" board (2:1): cream enamel, pink frame, a bubble logo, "NO RUNNING" */
export const spaSignTex = () => ctex("knJSpaSign", 1024, 512, (g) => {
  g.fillStyle = "#fff4e6"; g.beginPath(); g.roundRect(8, 8, 1008, 496, 60); g.fill();
  g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 12; g.strokeStyle = "#ff7aa0"; g.beginPath(); g.roundRect(34, 34, 956, 444, 42); g.stroke();
  // bubble logo
  const bx = 150, by = 200;
  g.fillStyle = "#bff0ff"; g.beginPath(); g.arc(bx, by, 78, 0, TAU); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(bx - 28, by - 30, 22, 13, -0.6, 0, TAU); g.fill();
  g.fillStyle = "#bff0ff"; g.beginPath(); g.arc(bx + 70, by + 70, 28, 0, TAU); g.fill(); g.lineWidth = 8; g.stroke();
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `bold 120px ${FONT}`; g.fillText("SYNOVIAL", 610, 150, 680);
  g.fillStyle = "#e0306a"; g.font = `bold 132px ${FONT}`; g.fillText("SPA", 610, 285, 620);
  g.fillStyle = INK; g.fillRect(90, 360, 844, 8);
  g.font = `bold 72px ${FONT}`; g.fillText("NO RUNNING  ·  NO CRACKING", 512, 425, 860);
});
/** the yellow wet-floor A-frame: "CAUTION! VERY SLIPPERY" with a slipping stick figure (portrait 1:2) */
export const slipTex = () => ctex("knJSlip", 512, 1024, (g) => {
  g.fillStyle = "#ffd21e"; g.fillRect(0, 0, 512, 1024);
  g.lineWidth = 20; g.strokeStyle = INK; g.strokeRect(10, 10, 492, 1004);
  g.fillStyle = INK; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `bold 92px ${FONT}`; g.fillText("CAUTION!", 256, 110, 450);
  // triangle with the slipping figure
  g.beginPath(); g.moveTo(256, 200); g.lineTo(470, 560); g.lineTo(42, 560); g.closePath(); g.fill();
  g.fillStyle = "#ffd21e"; g.beginPath(); g.moveTo(256, 252); g.lineTo(424, 532); g.lineTo(88, 532); g.closePath(); g.fill();
  g.strokeStyle = INK; g.fillStyle = INK; g.lineCap = "round"; g.lineWidth = 22;
  g.beginPath(); g.arc(300, 330, 26, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(285, 360); g.lineTo(235, 440); g.stroke();                 // body leaning back
  g.beginPath(); g.moveTo(235, 440); g.lineTo(300, 470); g.lineTo(340, 430); g.stroke(); // legs kicking up
  g.beginPath(); g.moveTo(235, 440); g.lineTo(190, 500); g.stroke();
  g.beginPath(); g.moveTo(270, 385); g.lineTo(330, 395); g.stroke();                 // arms flailing
  g.beginPath(); g.moveTo(270, 385); g.lineTo(215, 360); g.stroke();
  g.lineWidth = 12; g.beginPath(); g.moveTo(130, 510); g.lineTo(380, 510); g.stroke();
  g.fillStyle = "#3ab8ff"; for (const [x, y] of [[160, 480], [360, 470], [120, 450]]) { g.beginPath(); g.ellipse(x, y, 12, 18, 0, 0, TAU); g.fill(); }
  g.fillStyle = INK; g.font = `bold 108px ${FONT}`; g.fillText("VERY", 256, 680, 450);
  g.font = `bold 88px ${FONT}`; g.fillText("SLIPPERY", 256, 800, 470);
  g.font = `bold 40px ${FONT}`; g.fillText("(it's synovial fluid)", 256, 905, 460);
});
/** the lifeguard chair's back board: a red cross on white */
export const crossTex = () => ctex("knJCross", 256, 256, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#e8262e"; g.fillRect(98, 36, 60, 184); g.fillRect(36, 98, 184, 60);
  g.lineWidth = 12; g.strokeStyle = INK; g.strokeRect(6, 6, 244, 244);
});
/** striped canvas (parasol, towels, ring) */
export const stripeTex = (key: string, a: string, b: string, n: number, horiz = false) => ctex("knJStripe" + key, 512, 512, (g) => {
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; if (horiz) g.fillRect(0, (i * 512) / n, 512, 512 / n + 1); else g.fillRect((i * 512) / n, 0, 512 / n + 1, 512); }
});
