// OWNER: interior agent. Shared kit for cell.ts + eyeroom.ts: math helpers, the INTERIOR material patch (two-tone
// Phong + 4 fake point lights in WORLD space + a translucency glow + per-kind painting: onion FLESH with fine parallel
// veins, the wall CHUNK flesh with growing crack lines + the light-leaking hairline, WOOD, METAL / chrome env, plain
// painted maps), the onion SLICE (the cut face) shader, the onion-layer VAULT shader, and geometry helpers (rounded
// boxes, prisms from 2D polygons with edge-proximity attributes for crack lines, merge, tint).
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
/** one set for both interiors (only one place is visible per frame; the visible one writes them) */
export const IU = {
  uT: { value: 0 },
  /** the look tint (TONE lit relative to the place's base look) */
  uTint: { value: new THREE.Vector3(1, 1, 1) },
  /** x: crack reveal radius (m from the crack origin), y: hairline glow 0..1, z: translucency glow gain, w: alarm 0..1 */
  uK: { value: new THREE.Vector4(0, 1, 1, 0) },
  /** crack origin (rest space, local x,y on the wall's front face) */
  uKo: { value: new THREE.Vector2(0, 0.7) },
  uPLp: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uPLc: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
  uPLr: { value: [1, 1, 1, 1] },
};
/** keep the self-lit parts in step with the look (lit colour relative to the place's base look's lit) */
export const refreshTint = (base: [number, number, number], k = 0.6) => {
  const L = TONE.uLitCol.value;
  IU.uTint.value.set(lerp(1, L.x / base[0], k), lerp(1, L.y / base[1], k), lerp(1, L.z / base[2], k));
};
export const GLSL_NOISE = /* glsl */ `
float iH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 iH2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float iN(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(iH(i), iH(i + vec2(1.0, 0.0)), u.x), mix(iH(i + vec2(0.0, 1.0)), iH(i + vec2(1.0, 1.0)), u.x), u.y); }
float iFbm(vec2 p) { return 0.55 * iN(p) + 0.3 * iN(p * 2.1 + 3.1) + 0.15 * iN(p * 4.3 + 7.7); }
float iLine(float d, float px) { return 1.0 - smoothstep(0.0, fwidth(d) * px + 1e-5, abs(d)); }
`;
const GLSL_COMMON = `
varying vec3 vMW; varying vec3 vRP;
#ifdef USE_EDGE
varying float vE;
#endif
uniform float uT; uniform vec3 uTint; uniform vec4 uK; uniform vec2 uKo;
uniform vec3 uPLp[4]; uniform vec3 uPLc[4]; uniform float uPLr[4];
` + GLSL_NOISE;

export type Kind = "flesh" | "chunk" | "wood" | "metal" | "plain" | "tile";
export type IO = {
  spec?: number; shin?: number; rim?: [number, number, number]; vc?: boolean; color?: string; emissive?: THREE.Color;
  side?: THREE.Side; map?: THREE.Texture; alphaTest?: number;
  /** translucency glow (self light x albedo, warm; the onion flesh's paper-lantern look) */
  glow?: number;
  /** vein direction for flesh: 0 = veins run along y, 1 = along z, 2 = along x */
  vdir?: number;
  /** the place offset (world x of the place origin): painting uses place-local coords */
  ox?: number;
  /** fake-light gain */
  fl?: number;
};
const MATS = new Map<string, THREE.MeshPhongMaterial>();
/** two-tone Phong + the room's fake lights + per-kind painting */
export const imat = (kind: Kind, o: IO = {}) => {
  const key = kind + JSON.stringify({ ...o, map: o.map ? o.map.uuid : 0, emissive: o.emissive ? o.emissive.getHexString() : 0 });
  const hit = MATS.get(key);
  if (hit) return hit;
  const spec = o.spec ?? 0.25, shin = o.shin ?? 36, rim = o.rim ?? [0.22, 0.16, 0.1], glow = o.glow ?? 0, ox = (o.ox ?? 1000).toFixed(1), fl = (o.fl ?? 1).toFixed(3);
  const m = new THREE.MeshPhongMaterial({
    color: o.color ?? "#ffffff", vertexColors: o.vc ?? false, specular: new THREE.Color(spec, spec * 0.96, spec * 0.9), shininess: shin,
    emissive: o.emissive ?? new THREE.Color(0, 0, 0), side: o.side ?? THREE.FrontSide, map: o.map ?? null, alphaTest: o.alphaTest ?? 0,
  });
  twoTone(m);
  const prev = m.onBeforeCompile;
  const edge = kind === "chunk";
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, IU);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vMW; varying vec3 vRP;\n${edge ? "#define USE_EDGE\nattribute float aE; attribute vec3 aRest; varying float vE;" : ""}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        { vec4 mw = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mw = instanceMatrix * mw;
        #endif
          vMW = (modelMatrix * mw).xyz;
          vRP = vMW - vec3(${ox}, 0.0, 0.0);
        #ifdef USE_EDGE
          vRP = aRest; vE = aE;
        #endif
        }`);
    let col = "", emit = "";
    const vd = o.vdir ?? 0;
    const vq = vd === 0 ? "vec2(vRP.x * 1.0 + vRP.z * 0.6, vRP.y * 0.12)" : vd === 1 ? "vec2(vRP.x * 1.0 + vRP.y * 0.6, vRP.z * 0.12)" : "vec2(vRP.z * 1.0 + vRP.y * 0.6, vRP.x * 0.12)";
    if (kind === "flesh" || kind === "chunk") {
      col = `{
        // glossy translucent onion flesh: a soft cream mottle + fine PARALLEL veins (the onion's grain)
        vec2 q = ${vq};
        float mott = iFbm(vRP.xy * 1.3 + vRP.z * 0.7 + 1.3);
        diffuseColor.rgb *= 0.9 + 0.16 * mott;
        float gx = q.x * 9.0 + 0.9 * iN(q * vec2(2.0, 6.0));
        float vein = smoothstep(0.86, 0.97, abs(sin(gx * 3.14159))) * (0.55 + 0.45 * iN(q * vec2(3.0, 9.0) + 4.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 0.84, 0.66), vein * 0.55);
        float vv = abs(iFbm(vRP.xy * 0.7 + vRP.z * 0.4 + vec2(4.1, 0.0)) - 0.5);
        ${kind === "chunk" ? "" : "diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.9, 0.78, 0.84), (1.0 - smoothstep(0.012, 0.03, vv)) * 0.35);"}
      }`;
    }
    if (kind === "chunk") col += `{
        // crack lines along every chunk edge (vE: 0 on the polygon edge, 1 at its centre), revealed outward from the
        // crack origin; the hairline (light leaking through the wall) glows along x = hair(y) before the break
        float dE = vE;
        float ln = 1.0 - smoothstep(0.0, fwidth(dE) * 2.2 + 1e-5, dE);
        float rr = length(vRP.xy - uKo);
        float rev = uK.x > 0.0 ? 1.0 - smoothstep(uK.x - 0.06, uK.x, rr) : 0.0;
        diffuseColor.rgb *= 1.0 - 0.9 * ln * rev;
      }`;
    if (kind === "wood") col = `{
      float g = sin((vRP.x * 0.5 + vRP.z * 0.7 + vRP.y * 3.0) * 11.0 + 3.0 * iN(vRP.xz * 1.6 + vRP.y));
      diffuseColor.rgb *= 0.84 + 0.16 * smoothstep(-0.2, 0.9, g);
    }`;
    if (kind === "tile") col = `{
      // square lab tiles (0.2 m) with grout, painted on whichever axis plane faces the viewer
      vec3 an = abs(normalize(cross(dFdx(vRP), dFdy(vRP))));
      vec2 uv = an.z > 0.5 ? vRP.xy : (an.x > 0.5 ? vRP.zy : vRP.xz);
      vec2 f = abs(fract(uv / 0.2) - 0.5);
      float gr = smoothstep(0.47, 0.49, max(f.x, f.y));
      vec2 id = floor(uv / 0.2);
      diffuseColor.rgb *= (0.94 + 0.08 * iH(id)) * (1.0 - 0.28 * gr);
    }`;
    if (glow > 0) emit += `{
      // translucency: light soaking through the flesh (warm, stronger toward the top: the layers above glow)
      float up = 0.75 + 0.25 * smoothstep(-0.5, 2.6, vRP.y);
      totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.86, 0.6) * ${glow.toFixed(3)} * up * uK.z * uTint;
    }`;
    if (kind === "flesh" || kind === "chunk") emit += `{
      vec3 Rv = reflect(-Vv, Nv);
      float st = smoothstep(0.8, 0.95, dot(Rv, normalize(vec3(-0.3, 0.75, 0.6))));
      totalEmissiveRadiance += vec3(1.0, 0.95, 0.85) * st * 0.18 * uTint;
    }`;
    if (kind === "chunk") emit += `{
      float hx = vRP.x - 0.025 * sin(vRP.y * 7.0) - 0.012 * sin(vRP.y * 23.0 + 1.0);
      float hl = (1.0 - smoothstep(0.0, fwidth(hx) * 1.6 + 1e-5, abs(hx))) * step(0.06, vRP.y) * step(0.985, vRP.z);
      totalEmissiveRadiance += vec3(1.6, 1.25, 0.6) * hl * uK.y * uTint;
    }`;
    if (kind === "metal") emit = `{
      // chrome: a crisp studio env (bright sky band, dark horizon, warm floor) + a cold rim
      vec3 Rv = (inverse(viewMatrix) * vec4(reflect(-Vv, Nv), 0.0)).xyz;
      float y = Rv.y + 0.15 * sin(Rv.x * 3.0 + Rv.z * 2.0);
      vec3 env = mix(vec3(0.16, 0.14, 0.18), vec3(0.55, 0.5, 0.48), smoothstep(-0.6, -0.05, y));
      env = mix(env, vec3(0.2, 0.22, 0.3), smoothstep(-0.05, 0.08, y));
      env = mix(env, vec3(1.25, 1.22, 1.15), smoothstep(0.12, 0.3, y));
      env = mix(env, vec3(1.8, 1.75, 1.7), smoothstep(0.6, 0.75, y));
      totalEmissiveRadiance += env * diffuseColor.rgb * uTint;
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
      .replace("#include <common>", "#include <common>\n" + (edge ? "#define USE_EDGE\n" : "") + GLSL_COMMON)
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + col)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n" + lights);
  };
  m.customProgramCacheKey = () => "onInt1_" + key;
  MATS.set(key, m);
  return m;
};

// ============================== geometry helpers ==============================
export const rbox = (w: number, h: number, d: number, r: number, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.max(1e-3, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)));
/** a round rod between two points */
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
/** place a geometry (translate + optional rotation) and return it */
export const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z); return g;
};
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o;
};
/** a PRISM from a 2D polygon (x,y; counter-clockwise) extruded along z from z0 to z1, non-indexed, with
 *  aE (0 on the polygon edge .. 1 at the centroid; front/back faces only, 1 on the sides) and aRest (= the rest
 *  position) so the crack lines + flesh painting ride along when the piece moves. Centred on `c` (the geometry is
 *  relative to c; aRest stays absolute). */
export const prismGeo = (poly0: [number, number][], z0: number, z1: number, c: THREE.Vector3) => {
  let area = 0; for (let i = 0; i < poly0.length; i++) { const a = poly0[i], b = poly0[(i + 1) % poly0.length]; area += a[0] * b[1] - b[0] * a[1]; }
  const poly = area < 0 ? poly0.slice().reverse() : poly0;
  const P: number[] = [], N: number[] = [], E: number[] = [], R: number[] = [];
  // AREA centroid (a vertex average drifts toward densely sampled edges and flips fan triangles there)
  let cx = 0, cy = 0; { let A = 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], k = a[0] * b[1] - b[0] * a[1]; A += k; cx += (a[0] + b[0]) * k; cy += (a[1] + b[1]) * k; } cx /= 3 * A; cy /= 3 * A; }
  { // the fan centre must see every edge (star-shaped): if the centroid doesn't, search the polygon's kernel
    const score = (x: number, y: number) => { let m = 1e9; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; m = Math.min(m, ((a[0] - x) * (b[1] - y) - (b[0] - x) * (a[1] - y)) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1)); } return m; };
    if (score(cx, cy) <= 1e-4) {
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of poly) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
      let best = score(cx, cy);
      for (let i = 0; i <= 40; i++) for (let j = 0; j <= 40; j++) { const x = x0 + ((x1 - x0) * i) / 40, y = y0 + ((y1 - y0) * j) / 40, sc = score(x, y); if (sc > best) { best = sc; cx = x; cy = y; } }
      if (best <= 0) console.warn("prismGeo: polygon is not star-shaped; fan triangles will overlap");
    }
  }
  const push = (x: number, y: number, z: number, nx: number, ny: number, nz: number, e: number) => { P.push(x - c.x, y - c.y, z - c.z); N.push(nx, ny, nz); E.push(e); R.push(x, y, z); };
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    // front (z1, +z) + back (z0, -z): fan triangles from the centroid
    push(cx, cy, z1, 0, 0, 1, 1); push(a[0], a[1], z1, 0, 0, 1, 0); push(b[0], b[1], z1, 0, 0, 1, 0);
    push(cx, cy, z0, 0, 0, -1, 1); push(b[0], b[1], z0, 0, 0, -1, 0); push(a[0], a[1], z0, 0, 0, -1, 0);
    // side quad
    const ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey) || 1, nx = ey / l, ny = -ex / l;
    push(a[0], a[1], z0, nx, ny, 0, 1); push(b[0], b[1], z0, nx, ny, 0, 1); push(b[0], b[1], z1, nx, ny, 0, 1);
    push(a[0], a[1], z0, nx, ny, 0, 1); push(b[0], b[1], z1, nx, ny, 0, 1); push(a[0], a[1], z1, nx, ny, 0, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute("aE", new THREE.Float32BufferAttribute(E, 1)); g.setAttribute("aRest", new THREE.Float32BufferAttribute(R, 3));
  return g;
};
/** a flat shape (x,y) with holes as a plane geometry at z (uv = metres) */
export const shapeGeo = (outer: [number, number][], holes: [number, number][][], z: number) => {
  const s = new THREE.Shape(outer.map((p) => new THREE.Vector2(p[0], p[1])));
  for (const h of holes) s.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(p[0], p[1]))));
  const g = new THREE.ShapeGeometry(s, 24); g.translate(0, 0, z); return g;
};
/** a rounded-rectangle outline (x0..x1, y0..y1, corner radius r; square bottom when sqB) */
export const rrect = (x0: number, y0: number, x1: number, y1: number, r: number, sqB = false, n = 6): [number, number][] => {
  const out: [number, number][] = [];
  const arc = (cx: number, cy: number, a0: number) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * (Math.PI / 2); out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  if (sqB) { out.push([x0, y0], [x1, y0]); } else { arc(x0 + r, y0 + r, Math.PI); arc(x1 - r, y0 + r, -Math.PI / 2); }
  arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, Math.PI / 2);
  if (sqB) return out;
  // reorder so it starts bottom-left going ccw (arc order above already is ccw: BL, BR, TR, TL)
  return out;
};

// ============================== soft sprite ==============================
let _soft: THREE.Texture | null = null;
export const softTex = () => {
  if (_soft) return _soft;
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const g = cv.getContext("2d")!, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.3, "rgba(255,255,255,0.45)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  _soft = new THREE.CanvasTexture(cv); return _soft;
};
