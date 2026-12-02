// OWNER: agent b (interior). THE SPINE TOWER parts (local to SPINE; body.ts places them every frame from story spineStack):
//   vertebraGeo(k)  one chunky cartoon VERTEBRA (base at y 0, VERT_H tall): a rounded bone drum with a pinched waist + raised
//                   end-plate lips, two flat side WINGS (transverse processes: the puddle ledges), the neural arch ring at
//                   the back + a spinous FIN; a slight taper toward the top, seeded variation.
//   boneMat()       ivory bone (TALL_PAL.bone): two-tone lit + an object-space porous speckle + warm mottle (shader: crisp at
//                   0.2 m, faded by fwidth so it never shimmers at 14 m).
//   cushGeo()       a unit JELLY CUSHION (y -0.5..0.5, radius 1 at the waist: scaled by CUSH_R x bulge, ch): a round water
//                   balloon / jelly-donut profile whose ends tuck INTO the vertebrae (no coplanar seams).
//   jellyMat()      glossy translucent-looking aqua jelly (opaque shader so it gets ink lines + never sorts badly against the
//                   face cards): a WATER LEVEL that drops with cushAt.fill (water below: deep saturated aqua that glows;
//                   above: pale frosted jelly), a bright wobbling meniscus, little bubbles rising in the water, a soft cyan
//                   fresnel rim + one hard white gloss highlight up-left (never on the face area front-centre).
//   puddleGeo/waterMat  glossy blue water puddles (lens-shaped blobs) on the wing ledges + at the tower foot.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { VERT_H, VERT_R, TALL_PAL } from "./story";
import { merge } from "./body_kit";
import { GLSL_NOISE } from "./body_kit";

const TAU = Math.PI * 2;
export const hh = (n: number, k = 0) => { const x = Math.sin(n * 91.7 + k * 47.3 + 3.1) * 31871.519; return x - Math.floor(x); };

// ============================================================ geometry
/** a lathe (profile [r, y]) with its seam at the BACK (-z) so no seam ever faces the camera */
const lathe = (prof: [number, number][], seg = 96) => {
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), seg, Math.PI, TAU);
  return g;
};
/** a rounded slab (x len, y thick, z deep) built from a scaled sphere-capped box */
const slab = (lx: number, ly: number, lz: number) => {
  const g = new THREE.CapsuleGeometry(0.5, 1, 6, 16); // y axis capsule, total height 2
  g.rotateZ(Math.PI / 2); // along x
  g.scale(lx / 2, ly, lz);
  return g;
};
/** the WING (transverse process) top surface height above the vertebra base, and its centre x (unscaled) */
export const WING = { y: 0.19, x: 0.7, top: 0.19 + 0.058, z: -0.1, len: 0.42 };

const ring = (R: number, r: number, arc: number) => new THREE.TorusGeometry(R, r, 10, 28, arc);

/** vertebra k (0 = bottom), local: base at y 0, axis y, front +z */
export const vertebraGeo = (k: number) => {
  const H = VERT_H, R = VERT_R, j = (n: number, a: number) => (hh(k, n) * 2 - 1) * a;
  const parts: THREE.BufferGeometry[] = [];
  // the drum: end-plate lips (raised rims) + a pinched waist
  const prof: [number, number][] = [
    [0, 0.004], [0.36, 0.004], [0.44, 0], [R * 0.985, 0.012], [R, 0.04], [R * 0.975, 0.08], [R * 0.94, 0.13], [R * 0.93, H / 2],
    [R * 0.94, H - 0.13], [R * 0.975, H - 0.08], [R, H - 0.04], [R * 0.985, H - 0.012], [0.44, H], [0.36, H - 0.004], [0, H - 0.004],
  ];
  parts.push(lathe(prof, 96));
  // a lip bead round the waist (a raised ring line that reads as bone ridges)
  // the WINGS (flat-topped side plates: puddles collect on them)
  for (const s of [-1, 1]) {
    const w = slab(WING.len, 0.12 + j(1 + s, 0.008), 0.22);
    w.rotateZ(s * (0.12 + j(3 + s, 0.05)));
    w.rotateY(s * 0.22);
    w.translate(s * (WING.x + j(5 + s, 0.02)), WING.y, WING.z - 0.02);
    parts.push(w);
    const knob = new THREE.SphereGeometry(0.085, 16, 10); knob.scale(1, 0.95, 1.2);
    knob.translate(s * (WING.x + WING.len / 2 - 0.03), WING.y + 0.035, WING.z - 0.04);
    parts.push(knob);
  }
  // the neural arch (a ring behind the drum) + the spinous fin pointing back and down
  const arch = ring(0.17, 0.065, Math.PI * 1.25); arch.rotateX(Math.PI / 2); arch.rotateY(Math.PI * 0.125 + Math.PI); arch.translate(0, H * 0.52, -0.58);
  parts.push(arch);
  const fin = slab(0.5, 0.075, 0.06); fin.rotateY(Math.PI / 2); fin.rotateX(-0.35 + j(7, 0.06)); fin.translate(0, H * 0.42, -0.95);
  parts.push(fin);
  const finTip = new THREE.SphereGeometry(0.075, 14, 10); finTip.translate(0, H * 0.42 - 0.08, -1.18); parts.push(finTip);
  // pedicles (short struts drum -> arch)
  for (const s of [-1, 1]) { const p = new THREE.CylinderGeometry(0.06, 0.07, 0.22, 12); p.rotateX(Math.PI / 2); p.translate(s * 0.17, H * 0.52, -0.5); parts.push(p); }
  const g = merge(parts.map((p) => (p.index ? p : p)));
  // taper toward the top (neck end) + a hair of seeded variation (x/z only: y stays VERT_H for the contract stack)
  const tk = 1 - 0.07 * (k / 23) + j(11, 0.012);
  g.scale(tk, 1, tk);
  return g;
};

/** unit cushion: y -0.5..0.5 (then scaled by ch + the tuck), radius 1 at the waist */
export const CUSH_TUCK = 0.03; // m the cushion's ends reach INTO each vertebra (hidden inside the lips)
export const cushGeo = () => {
  const N = 28, prof: [number, number][] = [[0, -0.5]];
  for (let i = 0; i <= N; i++) {
    const s = -1 + (2 * i) / N, r = 0.8 + 0.2 * Math.pow(Math.max(0, 1 - s * s), 0.55);
    prof.push([r, s * 0.5]);
  }
  prof.push([0, 0.5]);
  return lathe(prof, 96);
};

/** a lens-shaped puddle blob (unit: radius 1, height ~0.12), flat bottom at y 0 */
export const puddleGeo = () => {
  const prof: [number, number][] = [[0, 0], [1, 0]];
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 0.5; prof.push([Math.cos(a), Math.pow(Math.sin(a), 0.6) * 0.12]); }
  return new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 40);
};

// ============================================================ materials
const S2 = (hex: string) => { const c = new THREE.Color(hex); return `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`; };

let BONE: THREE.MeshPhongMaterial | null = null;
export const boneMat = () => {
  if (BONE) return BONE;
  // (qa) a warm self-light so the drums read cream IVORY in the violet cavern shade (not mauve)
  const m = twoTone(new THREE.MeshPhongMaterial({ color: TALL_PAL.bone, specular: new THREE.Color(0.22, 0.2, 0.16), shininess: 26, emissive: new THREE.Color(0.2, 0.15, 0.08) }));
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vOP; varying vec3 vON;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvOP = position; vON = normal;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vOP; varying vec3 vON;\n" + GLSL_NOISE)
      .replace("#include <color_fragment>", `#include <color_fragment>
      {
        vec3 an = abs(normalize(vON)); an /= (an.x + an.y + an.z);
        // warm mottle (big, soft)
        float mo = iFbm(vOP.xy * 3.0 + 1.7) * an.z + iFbm(vOP.zy * 3.0 + 5.1) * an.x + iFbm(vOP.xz * 3.0 + 9.3) * an.y;
        diffuseColor.rgb *= 0.9 + 0.17 * mo;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.02, 0.93, 0.78), smoothstep(0.55, 0.8, mo) * 0.45);
        // porous speckle (small dark pores), faded out where it would alias
        float pf = 48.0;
        float pn = iN(vOP.xy * pf) * an.z + iN(vOP.zy * pf + 3.3) * an.x + iN(vOP.xz * pf + 7.7) * an.y;
        float aa = fwidth(vOP.x * pf) + fwidth(vOP.y * pf) + fwidth(vOP.z * pf);
        float pore = smoothstep(0.74, 0.82, pn) * (1.0 - smoothstep(0.35, 1.1, aa));
        diffuseColor.rgb = mix(diffuseColor.rgb, ${S2(TALL_PAL.boneDk)} * 0.85, pore * 0.38);
        // end-plate rims a touch warmer/darker (growth rings)
        float rim = smoothstep(0.1, 0.0, min(vOP.y, ${VERT_H.toFixed(3)} - vOP.y));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.92, 0.84, 0.7), rim * 0.5);
      }`)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.1;");
  };
  m.customProgramCacheKey = () => "tlBone1";
  BONE = m; return m;
};

/** the cushions' shared uniforms (body.ts sets them per frame) */
export const JU = {
  uT: { value: 0 }, uLevel: { value: 0.6 }, uFill: { value: 1 }, uSlosh: { value: 0 }, uCH: { value: 0.18 }, uR: { value: 0.46 },
};
let JELLY: THREE.MeshPhongMaterial | null = null;
export const jellyMat = () => {
  if (JELLY) return JELLY;
  const m = twoTone(new THREE.MeshPhongMaterial({ color: TALL_PAL.jelly, specular: new THREE.Color(0.55, 0.6, 0.6), shininess: 70 }));
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, JU);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vOP;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvOP = position;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vOP; uniform float uT, uLevel, uFill, uSlosh, uCH, uR;\n" + GLSL_NOISE)
      .replace("#include <color_fragment>", `#include <color_fragment>
      vec3 jEm = vec3(0.0);
      {
        vec3 Nn = normalize(vNormal); vec3 Vv = normalize(vViewPosition);
        float facing = clamp(dot(Nn, Vv), 0.0, 1.0);
        float ang = atan(vOP.x, vOP.z);                 // 0 = front (+z)
        float yl = vOP.y;
        float lev = uLevel + uSlosh * 0.07 * sin(ang * 1.0 + uT * 7.0) + 0.012 * sin(ang * 5.0 - uT * 2.3);
        float aa = fwidth(yl) * 1.2 + 0.004;
        float wet = 1.0 - smoothstep(lev - aa, lev + aa, yl);
        vec3 deep = ${S2(TALL_PAL.jellyDk)}, mid = ${S2(TALL_PAL.jelly)}, hi = ${S2(TALL_PAL.jellyHi)};
        vec3 water = mix(deep * 0.85, mid * 1.05, pow(facing, 0.7));
        water = mix(water, deep * 0.7, smoothstep(-0.1, -0.5, yl) * 0.35);         // a deeper belly
        vec3 air = mix(mix(deep, mid, 0.75), mix(mid, hi, 0.45), facing);             // pale frosted jelly above the level
        vec3 c = mix(air, water, wet);
        // the meniscus (a bright wavy line), only while the level is inside the cushion
        float ml = 1.0 - smoothstep(0.0, aa * 1.5 + 0.01, abs(yl - lev));
        c = mix(c, vec3(0.93, 1.0, 1.0), ml * 0.9 * step(lev, 0.47));
        // bubbles rising in the water (metres on the surface)
        vec2 sp = vec2(ang * uR, (yl + 0.5) * uCH - uT * 0.05);
        vec2 cell = floor(sp / 0.055), fc = fract(sp / 0.055) - 0.5;
        float hb = iH(cell * 1.37 + 4.1), rb = mix(0.12, 0.3, iH(cell + 8.3));
        vec2 off = vec2(iH(cell + 1.9), iH(cell + 2.7)) - 0.5;
        float db = length(fc - off * 0.4);
        float aab = fwidth(sp.x / 0.055) + 0.02;
        float bub = (1.0 - smoothstep(rb - aab, rb + aab, db)) * step(0.62, hb) * wet;
        float bring = bub * smoothstep(rb * 0.45, rb, db);
        c = mix(c, hi * 1.08, bring * 0.75 * smoothstep(0.35, 1.0, facing));
        // drained: thinner + paler overall
        c = mix(c, mix(hi, mid, 0.6), (1.0 - uFill) * 0.15);
        diffuseColor.rgb = c;
        // translucent glow (light through the water) + a cyan fresnel rim + one hard gloss up-left (off the face)
        float fr = pow(1.0 - facing, 3.0);
        jEm += c * (0.22 + 0.25 * wet) + vec3(0.55, 1.0, 1.0) * fr * 0.55;
        vec3 Rv = reflect(-Vv, Nn);
        float g1 = pow(max(dot(Rv, normalize(vec3(-0.55, 0.62, 0.56))), 0.0), 90.0);
        float g2 = pow(max(dot(Rv, normalize(vec3(0.7, 0.35, 0.6))), 0.0), 40.0) * 0.35;
        float offFace = smoothstep(0.25, 0.6, abs(sin(ang * 0.5)) + abs(yl) * 0.6);  // keep the front centre clean
        jEm += vec3(1.0) * (g1 * 1.6 + g2) * offFace;
      }`)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\ntotalEmissiveRadiance += jEm;");
  };
  m.customProgramCacheKey = () => "tlJelly1";
  JELLY = m; return m;
};

let WATER: THREE.MeshPhongMaterial | null = null;
export const waterMat = () => {
  if (WATER) return WATER;
  const m = twoTone(new THREE.MeshPhongMaterial({ color: TALL_PAL.water, specular: new THREE.Color(1, 1, 1), shininess: 120 }));
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    sh.fragmentShader = sh.fragmentShader.replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
      { vec3 Nn = normalize(vNormal); vec3 Vv = normalize(vViewPosition); float fr = pow(1.0 - clamp(dot(Nn, Vv), 0.0, 1.0), 2.5);
        totalEmissiveRadiance += diffuseColor.rgb * 0.35 + vec3(0.7, 0.95, 1.0) * fr * 0.6;
        vec3 Rv = reflect(-Vv, Nn); totalEmissiveRadiance += vec3(1.0) * pow(max(dot(Rv, normalize(vec3(-0.4, 0.8, 0.45))), 0.0), 60.0) * 1.4; }`);
  };
  m.customProgramCacheKey = () => "tlWater1";
  WATER = m; return m;
};

let CORD: THREE.MeshPhongMaterial | null = null;
/** the spinal cord (a soft creamy-yellow tube behind the drums, through the arches) */
export const cordMat = () => (CORD ??= twoTone(new THREE.MeshPhongMaterial({ color: "#f3d98a", specular: new THREE.Color(0.4, 0.38, 0.3), shininess: 40, emissive: new THREE.Color("#3a2a08") })));
