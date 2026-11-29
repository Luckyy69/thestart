// OWNER: interior agent. Kit for ear.ts: math helpers, the EAR material patch (two-tone Phong + 4 fake point lights in
// EAR-local space + per-kind painting: wet veiny FLESH, speckled BONE, WOOD grain, BRASS/chrome env, plain), the pearly
// EARDRUM membrane shader, the string-lit SLIDE (tube) shader, the slide WATER shader, the cake-slice CUT FACE shader,
// and geometry helpers. Shader coordinates are EAR-local (x - 1000).
import * as THREE from "three";
import { twoTone, TONE } from "../bridge/shade";
import { EAR, V3 } from "./story";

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
/** damped spring 0 -> 1 with overshoot (tau = seconds since the kick) */
export const spr = (tau: number, z = 5.5, w = 16) => (tau <= 0 ? 0 : 1 - Math.exp(-z * tau) * (Math.cos(w * tau) + (z / w) * Math.sin(w * tau)));
/** a decaying wiggle (0 at tau 0, dies out) */
export const wig = (tau: number, w = 18, d = 0.35) => (tau <= 0 ? 0 : Math.sin(tau * w) * Math.exp(-tau / d));
export const C = (h: string) => new THREE.Color(h);
const EX = EAR[0].toFixed(1);

// ============================== shared uniforms (EAR-local) ==============================
export const EU = {
  uT: { value: 0 },
  /** the look tint (TONE lit relative to the ear look) */
  uTint: { value: new THREE.Vector3(1, 1, 1) },
  /** x: bulge 0..1 (hot pink pressure), y: open 0..1 (string lights), z: rush, w: spare */
  uS: { value: new THREE.Vector4() },
  uPLp: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uPLc: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uPLr: { value: [1, 1, 1, 1] },
};
const EAR_LIT = new THREE.Vector3(2.0, 1.6, 1.15);
export const refreshTint = () => {
  const L = TONE.uLitCol.value;
  EU.uTint.value.set(lerp(1, L.x / EAR_LIT.x, 0.55), lerp(1, L.y / EAR_LIT.y, 0.55), lerp(1, L.z / EAR_LIT.z, 0.55));
};
export const GLSL_NOISE = /* glsl */ `
float eH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 eH2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float eN(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eH(i), eH(i + vec2(1.0, 0.0)), u.x), mix(eH(i + vec2(0.0, 1.0)), eH(i + vec2(1.0, 1.0)), u.x), u.y); }
float eFbm(vec2 p) { return 0.55 * eN(p) + 0.3 * eN(p * 2.1 + 3.1) + 0.15 * eN(p * 4.3 + 7.7); }
`;
const GLSL_COMMON = `
varying vec3 vMW;
uniform float uT; uniform vec3 uTint; uniform vec4 uS;
uniform vec3 uPLp[4]; uniform vec3 uPLc[4]; uniform float uPLr[4];
` + GLSL_NOISE;

export type Kind = "flesh" | "bone" | "wood" | "brass" | "plain" | "velvet";
export type EO = { spec?: number; shin?: number; rim?: [number, number, number]; vc?: boolean; color?: string; emissive?: THREE.Color; side?: THREE.Side; map?: THREE.Texture; alphaTest?: number; veins?: number };
const MATS = new Map<string, THREE.MeshPhongMaterial>();
/** two-tone Phong + the room's fake lights + per-kind painting */
export const emat = (kind: Kind, o: EO = {}) => {
  const key = kind + JSON.stringify({ ...o, map: o.map ? o.map.uuid : 0, emissive: o.emissive ? o.emissive.getHexString() : 0 });
  const hit = MATS.get(key);
  if (hit) return hit;
  const spec = o.spec ?? 0.25, shin = o.shin ?? 36, rim = o.rim ?? [0.28, 0.14, 0.12], veins = o.veins ?? 1;
  const m = new THREE.MeshPhongMaterial({
    color: o.color ?? "#ffffff", vertexColors: o.vc ?? false, specular: new THREE.Color(spec, spec * 0.94, spec * 0.9), shininess: shin,
    emissive: o.emissive ?? new THREE.Color(0, 0, 0), side: o.side ?? THREE.FrontSide, map: o.map ?? null, alphaTest: o.alphaTest ?? 0,
  });
  twoTone(m);
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, EU);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vMW;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        { vec4 mw = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mw = instanceMatrix * mw;
        #endif
          vMW = (modelMatrix * mw).xyz - vec3(${EX}, 0.0, 0.0); }`);
    let col = "", emit = "";
    if (kind === "flesh") {
      col = `{
        // wet living tissue: mottled pink, a branching vein net, tiny pores
        vec2 q = vec2(vMW.x + vMW.z * 0.7, vMW.y + vMW.z * 0.4);
        float mott = eFbm(q * 1.6 + 1.3);
        diffuseColor.rgb *= 0.84 + 0.3 * mott;
        float vv = abs(eFbm(q * 0.9 + vec2(4.1, 0.0)) - 0.5);
        float vein = 1.0 - smoothstep(0.008, 0.008 + fwidth(vv) * 1.5 + 0.008, vv);
        float vv2 = abs(eFbm(q * 2.3 + vec2(9.7, 2.0)) - 0.5);
        float vein2 = 1.0 - smoothstep(0.004, 0.004 + fwidth(vv2) * 1.5 + 0.004, vv2);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.08, 0.24), (0.6 * vein + 0.35 * vein2) * ${veins.toFixed(2)});
      }`;
      emit = `{
        // a moist sheen streak (it reads wet, not plastic)
        vec3 Rv = reflect(-Vv, Nv);
        float st = smoothstep(0.86, 0.95, dot(Rv, normalize(vec3(-0.3, 0.8, 0.5))));
        totalEmissiveRadiance += vec3(1.0, 0.86, 0.84) * st * 0.22 * uTint;
      }`;
    }
    if (kind === "bone") col = `{
      float g = eFbm(vMW.xy * 3.1 + vMW.z * 1.7);
      vec2 sp = vec2(vMW.x + vMW.z, vMW.y) * 22.0; vec2 h = eH2(floor(sp));
      float pit = (1.0 - smoothstep(0.08, 0.16, length(fract(sp) - 0.5))) * step(0.7, h.x);
      diffuseColor.rgb *= (0.9 + 0.16 * g) * (1.0 - 0.28 * pit);
    }`;
    if (kind === "wood") col = `{
      float g = sin((vMW.x * 0.5 + vMW.z * 0.7 + vMW.y * 3.0) * 11.0 + 3.0 * eN(vMW.xz * 1.6 + vMW.y));
      diffuseColor.rgb *= 0.86 + 0.14 * smoothstep(-0.2, 0.9, g);
    }`;
    if (kind === "velvet") emit = `{
      float frc = pow(1.0 - saturate(dot(Nv, Vv)), 2.0);
      totalEmissiveRadiance += diffuseColor.rgb * frc * 0.55 * uTint;
    }`;
    if (kind === "brass") emit = `{
      vec3 Rv = reflect(-Vv, Nv);
      vec3 env = mix(vec3(0.55, 0.28, 0.12), vec3(1.0, 0.78, 0.45), smoothstep(-0.3, 0.4, Rv.y));
      env = mix(env, vec3(1.5, 1.35, 1.1), smoothstep(0.62, 0.7, Rv.y));
      totalEmissiveRadiance += env * diffuseColor.rgb * 0.75 * uTint;
    }`;
    const lights = `
    {
      vec3 Nv = normalize(normal); vec3 Vv = normalize(vViewPosition); vec3 Pv = -vViewPosition;
      vec3 acc = vec3(0.0);
      for (int k = 0; k < 4; k++) {
        vec3 Lp = (viewMatrix * vec4(uPLp[k] + vec3(${EX}, 0.0, 0.0), 1.0)).xyz - Pv; float d = length(Lp); vec3 L = Lp / max(d, 1e-3);
        float a = 1.0 / (1.0 + d * d / (uPLr[k] * uPLr[k])); a *= a;
        float wr = max(dot(Nv, L) * 0.6 + 0.4, 0.0);
        float sp = pow(max(dot(Nv, normalize(L + Vv)), 0.0), ${shin.toFixed(1)}) * ${(spec * 2.4).toFixed(3)};
        acc += uPLc[k] * a * (diffuseColor.rgb * wr + sp);
      }
      float fr = pow(1.0 - saturate(dot(Nv, Vv)), 2.6);
      acc += vec3(${rim.map((v) => v.toFixed(3)).join(", ")}) * diffuseColor.rgb * 2.0 * fr;
      totalEmissiveRadiance += acc * uTint;
      ${emit}
    }`;
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\n" + GLSL_COMMON)
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + col)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n" + lights);
  };
  m.customProgramCacheKey = () => "earInt3_" + key;
  MATS.set(key, m);
  return m;
};

// ============================== the EARDRUM membrane ==============================
/** pearly, translucent, backlit drum skin (self-lit). attribute aR = r / DRUM_R (0 centre .. 1 rim), aA = angle.
 *  Underside (from the room): a glowing skylight with radial + ring fibres and the classic cone-of-light reflex.
 *  Top (from the canal): glossy pearl. uB.x = bulge 0..1 (stretch: fibres spread, hot pink glow, a growing gloss). */
export const drumMat = () => new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uB: { value: new THREE.Vector4() }, uTint: EU.uTint },
  vertexShader: /* glsl */ `attribute float aR; attribute float aA; varying float vR; varying float vA; varying vec3 vW; varying vec3 vN;
    void main(){ vR = aR; vA = aA; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform float uT; uniform vec4 uB; uniform vec3 uTint; varying float vR; varying float vA; varying vec3 vW; varying vec3 vN;
    ${GLSL_NOISE}
    void main(){
      float b = uB.x;
      vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW);
      bool under = dot(V, vec3(0.0, 1.0, 0.0)) < 0.0;
      // fibres: radial spokes (they spread + sharpen as it stretches) + faint rings
      float spk = abs(sin(vA * 46.0 + 0.6 * eN(vec2(vR * 6.0, vA * 3.0))));
      float rad = smoothstep(0.86 - 0.08 * b, 0.99, spk) * smoothstep(0.08, 0.3, vR) * (0.45 + 0.55 * b);
      float rng = smoothstep(0.82, 0.97, abs(sin(vR * 30.0 + 0.8 * eN(vec2(vA * 4.0, vR * 3.0)))));
      float mott = eFbm(vec2(vR * 5.0, vA * 3.0) + 2.0);
      vec3 pearl = mix(vec3(1.0, 0.88, 0.8), vec3(0.98, 0.94, 0.98), mott);
      vec3 hot = vec3(1.0, 0.5, 0.62);
      vec3 col;
      if (under) {
        // backlit skylight: brightest in the middle, warm translucency at the rim
        float glow = 0.98 - 0.32 * vR * vR + 0.1 * mott;
        col = mix(mix(pearl, vec3(1.0, 0.74, 0.58), 0.55), vec3(1.0, 0.52, 0.5), smoothstep(0.4, 1.0, vR) * 0.75) * glow * vec3(1.06, 0.9, 0.8);
        col = mix(col, mix(col, hot, 0.85), b * (0.35 + 0.5 * vR));
        float lk = uB.y * smoothstep(0.8, 0.97, abs(V.y)); // (qa1) only when looking straight up at it (at grazing angles the extra fibre contrast turned into a dark grid)
        col *= 1.0 - (0.3 + 0.3 * lk) * rad - (0.12 + 0.16 * lk) * rng; // (qa1) crisper fibres on the portal-0 landing (it read as a flat beige wash)
        // the cone of light (the doctor's light reflex): a bright wedge from the centre toward the front-left
        float ca = cos(vA - 2.2); float cone = smoothstep(0.93, 0.985, ca) * smoothstep(0.08, 0.25, vR) * (1.0 - smoothstep(0.75, 0.95, vR));
        col += vec3(0.35, 0.33, 0.3) * cone;
        // the rim shadow where it meets the hoop
        col *= 1.0 - 0.35 * smoothstep(0.9, 1.0, vR);
        col *= 1.0 + 0.3 * b;
        // (cam) the portal-0 landing (uB.y): a warmer, peachier, glowing skylight seen from right under it
        col = mix(col, col * vec3(1.08, 0.86, 0.66) + vec3(0.16, 0.07, 0.02) * (1.0 - vR), 0.85 * uB.y) * (1.0 + 0.22 * uB.y * (1.0 - 0.6 * vR)) * (1.0 - 0.3 * uB.y * smoothstep(0.35, 0.9, vR));
      } else {
        // the top: glossy pearl in the canal light, pink tension at the rim
        float lam = 0.65 + 0.35 * max(dot(N, normalize(vec3(-0.5, 0.8, 0.4))), 0.0);
        col = pearl * lam * 0.95;
        col = mix(col, hot, b * (0.3 + 0.45 * vR));
        col *= 1.0 - 0.12 * rad - 0.05 * rng;
        vec3 H = normalize(normalize(vec3(-0.4, 0.9, 0.5)) + V);
        float sp = pow(max(dot(N, H), 0.0), 60.0 - 30.0 * b);
        col += vec3(1.2, 1.15, 1.1) * smoothstep(0.25, 0.6, sp) * (0.35 + 0.7 * b);
        float fr = pow(1.0 - abs(dot(N, V)), 3.0);
        col += vec3(1.0, 0.75, 0.8) * fr * 0.35;
      }
      gl_FragColor = vec4(col * uTint, 1.0);
    }`,
  side: THREE.DoubleSide,
});

// ============================== the SLIDE (the secret tunnel) ==============================
/** pink ribbed flesh tube seen from INSIDE, lit by its string lights (pools of light around every bulb, a chase on
 *  open). attributes: aS = arc length (m), aAng = angle from the slide's top (0 top, PI bottom). uO.x = lights on 0..1,
 *  uO.y = the chase head (m along the tube), uO.z = bulb spacing, uO.w = strand angle (rad from the top). */
export const tubeMat = () => new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uO: { value: new THREE.Vector4(0, 0, 0.24, 1.05) }, uTint: EU.uTint },
  vertexShader: /* glsl */ `attribute float aS; attribute float aAng; varying float vS; varying float vAng; varying vec3 vW; varying vec3 vN; varying vec3 vC;
    void main(){ vS = aS; vAng = aAng; vC = color; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform float uT; uniform vec4 uO; uniform vec3 uTint; varying float vS; varying float vAng; varying vec3 vW; varying vec3 vN; varying vec3 vC;
    ${GLSL_NOISE}
    void main(){
      vec3 V = normalize(cameraPosition - vW); vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
      vec3 alb = vC * (0.86 + 0.26 * eFbm(vec2(vS * 3.0, vAng * 2.0)));
      float vv = abs(eFbm(vec2(vS * 1.6, vAng * 1.3) + 4.0) - 0.5);
      alb = mix(alb, vec3(0.6, 0.1, 0.25), (1.0 - smoothstep(0.01, 0.03, vv)) * 0.5);
      // ambient: a dim warm cave + a headlamp from the viewer (the camera rides in)
      float hd = max(dot(N, V), 0.0);
      vec3 lit = vec3(0.16, 0.08, 0.1) + vec3(0.32, 0.24, 0.26) * hd;
      // the string lights: two strands at +-uO.w from the top, a bulb every uO.z metres
      float on = uO.x;
      float sp = uO.z;
      float ph = fract(vS / sp + 0.5) - 0.5;
      float along = exp(-ph * ph * sp * sp / 0.006);
      float dA = min(abs(vAng - uO.w), abs(vAng + uO.w));
      float near = exp(-dA * dA / 0.55);
      float chase = smoothstep(uO.y + 0.4, uO.y - 0.2, vS);
      vec3 bulbC = mix(vec3(1.0, 0.72, 0.36), vec3(1.0, 0.5, 0.65), step(0.5, fract(floor(vS / sp + 0.5) * 0.5)));
      lit += bulbC * (0.55 * near * (0.35 + 1.6 * along) + 0.45) * on * chase;
      vec3 col = alb * lit * 1.6;
      // wet sheen
      vec3 H = normalize(V + normalize(vec3(0.0, 0.3, 1.0)));
      col += vec3(1.0, 0.85, 0.8) * pow(max(dot(N, H), 0.0), 40.0) * (0.15 + 0.5 * on);
      gl_FragColor = vec4(col * uTint, 1.0);
    }`,
  side: THREE.DoubleSide, vertexColors: true,
});
/** the slide water: a glossy cyan film rushing downhill (streaks + sparkles), self-lit by the string lights */
export const waterMat = () => new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uO: { value: new THREE.Vector4() }, uTint: EU.uTint },
  vertexShader: /* glsl */ `attribute float aS; attribute float aAng; varying float vS; varying float vAng; varying vec3 vW; varying vec3 vN;
    void main(){ vS = aS; vAng = aAng; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform float uT; uniform vec4 uO; uniform vec3 uTint; varying float vS; varying float vAng; varying vec3 vW; varying vec3 vN;
    ${GLSL_NOISE}
    void main(){
      float fl = vS * 2.2 - uT * 3.2;
      float st = eN(vec2(vAng * 9.0, fl)) * 0.6 + eN(vec2(vAng * 23.0, fl * 2.3)) * 0.4;
      vec3 col = mix(vec3(0.42, 0.62, 0.78), vec3(0.75, 0.95, 1.05), smoothstep(0.45, 0.8, st));
      col += vec3(1.2) * smoothstep(0.86, 0.95, st);
      float edge = smoothstep(0.62, 0.95, (3.14159 - abs(vAng)) / 0.95);
      col = mix(col, vec3(0.85, 0.95, 1.0), edge * 0.35);
      col *= 0.45 + 0.75 * uO.x;
      gl_FragColor = vec4(col * uTint, 1.0);
    }`,
  side: THREE.DoubleSide,
});

// ============================== the CUT FACE (the cake slice) ==============================
/** the sliced head at the open front: layers by distance from the cavities (lining -> speckled bone -> cream
 *  cartilage -> pink skin at the outer edge), ink lines between the layers. uPoly = the cavity outline (x,y local),
 *  NP points, two loops (room, canal) separated by uSplit. uBox = the outer silhouette (cx, cy, hx, hy), uRad corner. */
export const CUT_NP = 64;
export const cutMat = (poly: THREE.Vector2[], split: number, box: THREE.Vector4, rad: number) => new THREE.ShaderMaterial({
  uniforms: { uPoly: { value: poly }, uSplit: { value: split }, uBox: { value: box }, uRad: { value: rad }, uTint: EU.uTint, uLit: TONE.uLitCol },
  vertexShader: /* glsl */ `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform vec2 uPoly[${CUT_NP}]; uniform int uSplit; uniform vec4 uBox; uniform float uRad; uniform vec3 uTint; uniform vec3 uLit; varying vec3 vW;
    ${GLSL_NOISE}
    float segD(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
    void main(){
      vec2 p = vec2(vW.x - ${EX}, vW.y);
      float d = 1e9;
      for (int i = 0; i < ${CUT_NP}; i++) {
        int j = i + 1;
        if (i == uSplit - 1) j = 0;
        if (i == ${CUT_NP} - 1) j = uSplit;
        d = min(d, segD(p, uPoly[i], uPoly[j]));
      }
      vec2 q = abs(p - uBox.xy) - uBox.zw + uRad;
      float dOut = -(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRad); // distance inside the outer edge
      float w = 0.05 * (eN(p * 2.3) - 0.5);
      float aa = fwidth(d) * 1.2 + 0.002;
      vec3 lining = vec3(0.86, 0.32, 0.42), bone = vec3(0.98, 0.92, 0.78), cart = vec3(0.98, 0.86, 0.74), skin = vec3(1.0, 0.62, 0.58), dermis = vec3(0.93, 0.46, 0.48);
      // bone speckle
      vec2 sp = p * 26.0; vec2 hh = eH2(floor(sp)); float pit = (1.0 - smoothstep(0.1, 0.2, length(fract(sp) - 0.5))) * step(0.72, hh.x);
      bone *= (0.92 + 0.12 * eFbm(p * 4.0)) * (1.0 - 0.3 * pit);
      cart *= 0.95 + 0.08 * eFbm(p * 2.0 + 5.0);
      vec3 col = lining;
      float e1 = 0.07 + w * 0.3, e2 = 0.42 + w, e3 = 0.24 + w * 0.6, e4 = 0.1;
      col = mix(col, bone, smoothstep(e1 - aa, e1 + aa, d));
      col = mix(col, cart, smoothstep(e2 - aa, e2 + aa, d));
      float ao = fwidth(dOut) * 1.2 + 0.002;
      col = mix(col, dermis, 1.0 - smoothstep(e3 - ao, e3 + ao, dOut));
      col = mix(col, skin, 1.0 - smoothstep(e4 - ao, e4 + ao, dOut));
      // ink lines between the layers
      float ln = 0.0;
      ln = max(ln, 1.0 - smoothstep(0.0, aa * 2.2, abs(d - e1)));
      ln = max(ln, 1.0 - smoothstep(0.0, aa * 2.2, abs(d - e2)) * (d < e2 + 0.2 ? 1.0 : 1.0));
      ln = max(ln, (1.0 - smoothstep(0.0, ao * 2.2, abs(dOut - e3))) * 0.8);
      col *= 1.0 - 0.82 * ln;
      // painted light: top-lit, a gentle vertical gradient
      col *= 0.78 + 0.1 * smoothstep(-1.0, 5.0, p.y);
      vec3 lk = mix(vec3(1.0), uLit / vec3(2.0, 1.6, 1.15), 0.5);
      gl_FragColor = vec4(col * lk, 1.0);
    }`,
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
/** a round rod between two points */
export const rodGeo = (a: THREE.Vector3, b: THREE.Vector3, r: number, seg = 10, r2 = r) => {
  const d = b.clone().sub(a), L = d.length();
  const g = new THREE.CylinderGeometry(r2, r, L, seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
  g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
};
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o;
};
