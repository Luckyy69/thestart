// OWNER: agent b (interior / props). The "Brainwash" build kit for props.ts + body.ts: rounded boxes, a vertex-colour Batch (one merged mesh
// per material kind: two-tone Phong + a self-glow so painted props stay vivid in every look), primitive placers, an unlit WATER shader
// (flowing ripples + round bubbles + foam caps, NOINK, never a tube) and a few painted canvas maps. Copied / adapted from hotel's body_kit +
// body_mat (READ-ONLY reference). Everything deterministic.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";

export const TAU = Math.PI * 2;
export const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
export const hsh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------------- geometry ----------------
export const rbox = (w: number, h: number, d: number, r: number, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.max(1e-3, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)));
/** place: rotate (x, y, z) then translate */
export const T = <G extends THREE.BufferGeometry>(g: G, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z); return g;
};
export const cylY = (r: number, h: number, x = 0, y = 0, z = 0, seg = 28, r2 = r) => T(new THREE.CylinderGeometry(r2, r, h, seg), x, y, z);
export const cylZ = (r: number, h: number, x = 0, y = 0, z = 0, seg = 28, r2 = r) => T(new THREE.CylinderGeometry(r2, r, h, seg), x, y, z, Math.PI / 2);
export const sph = (r: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 20) => { const g = new THREE.SphereGeometry(r, seg, Math.max(8, seg >> 1)); g.scale(sx, sy, sz); g.translate(x, y, z); return g; };
/** a torus lying flat (axis y) */
export const ringY = (R: number, r: number, x = 0, y = 0, z = 0, seg = 48, ts = 14) => T(new THREE.TorusGeometry(R, r, ts, seg), x, y, z, Math.PI / 2);
export const ringZ = (R: number, r: number, x = 0, y = 0, z = 0, seg = 48, ts = 14) => T(new THREE.TorusGeometry(R, r, ts, seg), x, y, z);
export const lathe = (pts: [number, number][], seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg);
/** extrude a shape along +z by d with a rounded bevel b, centred on z = 0 */
export const extrude = (s: THREE.Shape, d: number, b = 0.01, seg = 3) => {
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: seg, curveSegments: 28 });
  g.translate(0, 0, -(d - 2 * b) / 2); return g;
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
export const tint = (g: THREE.BufferGeometry, hex: string) => {
  const c = new THREE.Color(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};

// ---------------- materials ----------------
export type Kind = "paint" | "gloss" | "chrome" | "matte" | "soft";
const KP: Record<Kind, { spec: number; shin: number }> = {
  paint: { spec: 0.18, shin: 30 }, gloss: { spec: 0.7, shin: 90 }, chrome: { spec: 1.0, shin: 140 }, matte: { spec: 0.03, shin: 6 }, soft: { spec: 0.1, shin: 14 },
};
const MC = new Map<string, THREE.MeshPhongMaterial>();
/** a vertex-coloured two-tone Phong per kind with a self-glow (albedo x glow) */
export const pmat = (k: Kind = "paint", glow = 0.25) => {
  const key = k + glow;
  let m = MC.get(key);
  if (!m) {
    const p = KP[k];
    const mm = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", vertexColors: true, specular: new THREE.Color(p.spec, p.spec, p.spec * 0.95), shininess: p.shin }));
    if (glow > 0) {
      const prev = mm.onBeforeCompile;
      mm.onBeforeCompile = (sh, r) => { prev.call(mm, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};`); };
      mm.customProgramCacheKey = () => "bwPglow" + k + glow.toFixed(3);
    }
    MC.set(key, mm); m = mm;
  }
  return m;
};
/** a textured two-tone Phong with a self-glow from its own map */
export const tmat = (map: THREE.Texture, glow = 0.25, o: THREE.MeshPhongMaterialParameters = {}) =>
  twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map, specular: new THREE.Color(0.1, 0.1, 0.1), shininess: 18, emissive: new THREE.Color(glow, glow, glow), emissiveMap: map, ...o }));
/** collects tinted parts per kind and merges each kind into ONE mesh */
export class Batch {
  constructor(public glow = 0.25) {}
  private parts = new Map<Kind, THREE.BufferGeometry[]>();
  add(g: THREE.BufferGeometry, hex: string, k: Kind = "paint") {
    let a = this.parts.get(k); if (!a) { a = []; this.parts.set(k, a); }
    a.push(tint(g, hex)); return g;
  }
  build(parent: THREE.Object3D, shadow = true) {
    const out: THREE.Mesh[] = [];
    for (const [k, gs] of this.parts) {
      if (!gs.length) continue;
      const m = new THREE.Mesh(merge(gs, true), pmat(k, this.glow)); m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; parent.add(m); out.push(m);
    }
    this.parts.clear(); return out;
  }
}
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o;
};
/** a hot emissive (unlit, no tone mapping; k > 1 blooms) */
export const hotMat = (hex: string, k = 1, o: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: false, ...o });

// ---------------- painted canvas maps ----------------
const TX = new Map<string, THREE.CanvasTexture>();
export const canvasTex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat = false) => {
  let t = TX.get(key);
  if (!t) {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d")!);
    t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    TX.set(key, t);
  }
  return t;
};
/** a canvas texture that redraws only when its key changes */
export class Dyn {
  cv: HTMLCanvasElement; tex: THREE.CanvasTexture; key = "";
  constructor(public w: number, public h: number) {
    this.cv = document.createElement("canvas"); this.cv.width = w; this.cv.height = h;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
  }
  set(key: string, draw: (g: CanvasRenderingContext2D) => void) {
    if (key === this.key) return;
    this.key = key; const g = this.cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.w, this.h); draw(g); this.tex.needsUpdate = true;
  }
}
/** a camera-facing-ish transparent card (NOINK) with a map */
export const decal = (w: number, h: number, map: THREE.Texture, order = 3) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: true, fog: false }));
  m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; return m;
};
/** a soft additive glow sprite (NOINK) */
export const glowSprite = (key: string, inner: string, outer: string) => {
  const map = canvasTex("bwglow_" + key, 128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, inner); gr.addColorStop(0.35, outer); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
  s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 7; return s;
};

// ---------------- THE WASH water (unlit, NOINK): flowing ripples, round bubbles, foam caps; alpha-shaped edges ----------------
const GLSL = /* glsl */ `
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
vec3 s2l(vec3 c) { c = clamp(c, 0.0, 8.0); return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
// round bubbles on a jittered grid (s = cell size in uv units, returns ring 0..1 + shine 0..1)
vec2 bubbles(vec2 p, float s, float seed) {
  vec2 g = p / s, i = floor(g), f = fract(g);
  float hv = h21(i + seed); if (hv > 0.55) return vec2(0.0);
  vec2 c = vec2(0.3 + 0.4 * h21(i + seed + 7.1), 0.3 + 0.4 * h21(i + seed + 3.7));
  float r = 0.16 + 0.2 * h21(i + seed + 1.9), d = length(f - c);
  float ring = smoothstep(r + 0.06, r, d) * smoothstep(r - 0.13, r - 0.05, d);
  float shine = smoothstep(r * 0.32, r * 0.12, length(f - c - vec2(-r * 0.38, r * 0.38)));
  return vec2(ring, shine);
}`;
export type WaterU = { uSrc: THREE.IUniform<THREE.Vector2>; uT: THREE.IUniform<number>; uFlow: THREE.IUniform<number>; uGlow: THREE.IUniform<number>; uAlpha: THREE.IUniform<number>; uWave: THREE.IUniform<number> };
/**
 * a water ShaderMaterial. uv.x runs ALONG the flow (0 -> 1), uv.y ACROSS it (0..1). uFlow reveals the sheet along uv.x (a foamy leading
 * front), uT = time (s), uGlow 0..1 = the night-wash glow, uWave = a bright rolling crest position along uv.x (-1 = none).
 * mode "sheet": a flat ribbon with soft wavy side edges; mode "pool": a round pool (uv = disc coords centred 0.5) with rings from the wave.
 */
export const waterMat = (P: { water: string; waterDk: string; waterHi: string; waterGlow: string; foam: string }, mode: "sheet" | "pool", o: { speed?: number; scale?: [number, number]; edge?: number; opacity?: number } = {}) => {
  const u = {
    uT: { value: 0 }, uFlow: { value: 1 }, uGlow: { value: 0 }, uAlpha: { value: o.opacity ?? 0.92 }, uWave: { value: -1 },
    cW: { value: new THREE.Color(P.water) }, cD: { value: new THREE.Color(P.waterDk) }, cH: { value: new THREE.Color(P.waterHi) }, cG: { value: new THREE.Color(P.waterGlow) }, cF: { value: new THREE.Color(P.foam) },
    uSc: { value: new THREE.Vector2(...(o.scale ?? [6, 1])) }, uSrc: { value: new THREE.Vector2(0.5, 0.5) }, uSp: { value: o.speed ?? 0.35 }, uEdge: { value: o.edge ?? 0.12 },
  };
  const toS = (c: THREE.Color) => { const s = new THREE.Color(); c.getRGB(s, THREE.SRGBColorSpace); return s; };
  for (const k of ["cW", "cD", "cH", "cG", "cF"] as const) (u[k].value as THREE.Color).copy(toS(u[k].value as THREE.Color));
  const m = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false,
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec2 vUv; uniform float uT, uFlow, uGlow, uAlpha, uWave, uSp, uEdge; uniform vec2 uSc, uSrc; uniform vec3 cW, cD, cH, cG, cF;
${GLSL}
void main() {
  vec2 uv = vUv; float a = 1.0, foamK = 0.0;
  ${mode === "sheet" ? `
  // soft wavy side edges + the leading front
  float e1 = uEdge * (0.55 + 0.45 * vn(vec2(uv.x * 9.0 - uT * 2.0, 1.3)));
  float e2 = uEdge * (0.55 + 0.45 * vn(vec2(uv.x * 9.0 - uT * 2.0, 7.9)));
  a *= smoothstep(0.0, e1, uv.y) * smoothstep(1.0, 1.0 - e2, uv.y);
  float front = uFlow * 1.15 - 0.08 * vn(vec2(uv.y * 6.0, uT * 3.0));
  a *= smoothstep(front, front - 0.05, uv.x);
  foamK = max(foamK, smoothstep(front - 0.12, front - 0.02, uv.x) * step(uv.x, front));
  foamK = max(foamK, (1.0 - smoothstep(0.0, e1 * 1.9, uv.y)) * 0.8 + (1.0 - smoothstep(1.0, 1.0 - e2 * 1.9, uv.y)) * 0.8);
  vec2 p = vec2(uv.x * uSc.x - uT * uSp * uSc.x, uv.y * uSc.y);` : `
  vec2 c = uv - 0.5; float r = length(c) * 2.0;
  a *= smoothstep(1.0, 0.97, r);
  vec2 p = c * uSc.x + vec2(sin(uT * 0.7) * 0.3, uT * 0.12);
  foamK = max(foamK, smoothstep(0.86, 0.98, r) * 0.7);`}
  // ripples: soft streaks along the flow
  float rip = vn(p * vec2(1.2, 3.2)) * 0.6 + vn(p * vec2(2.7, 6.0) + 3.1) * 0.4;
  vec3 col = mix(cD, cW, smoothstep(0.25, 0.75, rip));
  col = mix(col, cH, smoothstep(0.68, 0.86, rip) * 0.55);
  ${mode === "pool" ? `
  if (uWave > -0.5) { float w = abs(length(uv - uSrc) * 2.0 - uWave * 2.2); float crest = smoothstep(0.16, 0.0, w) * step(r, 1.0); col = mix(col, cH, crest * 0.7); foamK = max(foamK, smoothstep(0.06, 0.0, w) * 0.8); }
  float rings = smoothstep(0.08, 0.0, abs(fract(r * 3.0 - uT * 0.5) - 0.5) - 0.4) * 0.25; col = mix(col, cH, rings);` : ``}
  // round bubbles drifting with the water (two sizes)
  vec2 b1 = bubbles(p * vec2(1.0, ${mode === "sheet" ? "1.0" : "1.0"}), 0.55, 1.0), b2 = bubbles(p + vec2(0.37, 0.11), 0.3, 9.0);
  float ring = max(b1.x, b2.x * 0.8), sh = max(b1.y, b2.y);
  col = mix(col, cF, ring * 0.85); col = mix(col, vec3(1.0), sh * 0.9);
  // foam caps
  float fn = vn(p * 3.0 + 11.0);
  col = mix(col, cF, clamp(foamK * smoothstep(0.25, 0.6, fn + foamK * 0.4), 0.0, 1.0));
  // the night-wash glow
  col = mix(col, cG, uGlow * 0.35) + cG * uGlow * 0.18 * (0.6 + 0.4 * rip);
  gl_FragColor = vec4(s2l(col), a * uAlpha);
  if (gl_FragColor.a < 0.003) discard;
}`,
  });
  m.customProgramCacheKey = () => "bwWater" + mode;
  return { mat: m, u: u as unknown as WaterU };
};
export const waterMesh = (g: THREE.BufferGeometry, mat: THREE.Material, order = 4) => {
  const m = new THREE.Mesh(g, mat); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; return m;
};
/** a flat ribbon along a polyline of [x, y, z] centre points, width w (across, along `side` = a unit vector), uv.x along, uv.y across */
export const ribbon = (pts: THREE.Vector3[], w: (u: number) => number, side: (u: number, p: THREE.Vector3) => THREE.Vector3, n = 60) => {
  const curve = new THREE.CatmullRomCurve3(pts), pos: number[] = [], uvs: number[] = [], idx: number[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = curve.getPointAt(u), s = side(u, p).clone().normalize().multiplyScalar(w(u) / 2);
    pos.push(p.x - s.x, p.y - s.y, p.z - s.z, p.x + s.x, p.y + s.y, p.z + s.z); uvs.push(u, 0, u, 1);
    if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
