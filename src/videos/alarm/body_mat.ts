// OWNER: agent b (interior). Shared build helpers for the body-world props + the jet: a painted two-tone Phong material
// factory (vertex-coloured, merged per kind), a Batch that merges many tinted parts into one mesh per material, a GLASS
// material (NOINK, fresnel rim, no coplanar mess), and sweep / lathe geometry helpers.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { merge, tint, rodGeo, GLSL_NOISE } from "./body_kit";

export type Kind = "paint" | "gloss" | "brass" | "chrome" | "rubber" | "matte";
const KP: Record<Kind, { spec: number; shin: number; emi: number }> = {
  paint: { spec: 0.18, shin: 30, emi: 0 }, gloss: { spec: 0.65, shin: 80, emi: 0 }, brass: { spec: 0.95, shin: 95, emi: 0 },
  chrome: { spec: 1.0, shin: 140, emi: 0 }, rubber: { spec: 0.06, shin: 8, emi: 0 }, matte: { spec: 0.02, shin: 5, emi: 0 },
};
const MC = new Map<string, THREE.MeshPhongMaterial>();
/** a vertex-coloured painted material per kind (shared) */
export const pmat = (k: Kind = "paint", side: THREE.Side = THREE.FrontSide, glow = 0) => {
  const key = k + side + glow;
  let m = MC.get(key);
  if (!m) {
    const p = KP[k];
    m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", vertexColors: true, specular: new THREE.Color(p.spec, p.spec * 0.96, p.spec * 0.9), shininess: p.shin, side }));
    if (glow > 0) {
      const prev = m.onBeforeCompile;
      m.onBeforeCompile = (sh, r) => { prev.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};`); };
      m.customProgramCacheKey = () => "dzPglow" + glow.toFixed(3);
    }
    MC.set(key, m);
  }
  return m;
};
const TC = new Map<string, THREE.MeshPhongMaterial>();
/** a textured material (cached per texture uuid + kind) with a faint self-glow so painted faces stay readable */
export const tmat = (map: THREE.Texture, k: Kind = "paint", glow = 0.0, o: { side?: THREE.Side; alphaTest?: number } = {}) => {
  const key = map.uuid + k + glow + (o.side ?? 0) + (o.alphaTest ?? 0);
  let m = TC.get(key);
  if (!m) {
    const p = KP[k];
    m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map, specular: new THREE.Color(p.spec, p.spec, p.spec), shininess: p.shin, side: o.side ?? THREE.FrontSide, alphaTest: o.alphaTest ?? 0, emissive: new THREE.Color(glow, glow, glow), emissiveMap: glow > 0 ? map : null }));
    TC.set(key, m);
  }
  return m;
};
/** collects tinted parts per material kind, merges each kind into ONE mesh */
export class Batch {
  /** self-glow (albedo x glow added as emissive): keeps painted props vivid in the dim, lilac-shaded looks */
  constructor(public glow = 0.3) {}
  private parts = new Map<string, { k: Kind; side: THREE.Side; gs: THREE.BufferGeometry[] }>();
  add(g: THREE.BufferGeometry, hex: string, k: Kind = "paint", side: THREE.Side = THREE.FrontSide) {
    const key = k + side; let p = this.parts.get(key);
    if (!p) { p = { k, side, gs: [] }; this.parts.set(key, p); }
    p.gs.push(tint(g.index ? g : g, hex)); return g;
  }
  build(parent: THREE.Object3D, shadow = true) {
    const out: THREE.Mesh[] = [];
    for (const p of this.parts.values()) {
      if (!p.gs.length) continue;
      const m = new THREE.Mesh(merge(p.gs, true), pmat(p.k, p.side, this.glow)); m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; parent.add(m); out.push(m);
    }
    this.parts.clear(); return out;
  }
}
// ---------------- glass (NOINK: no rectangle outlines through the glass; a fresnel rim does the edge) ----------------
const GC = new Map<string, THREE.MeshPhongMaterial>();
export const glassMat = (hex: string, a: number, rim = 0.5, key = "") => {
  const id = hex + a + rim + key; let m = GC.get(id);
  if (m) return m;
  m = new THREE.MeshPhongMaterial({ color: hex, transparent: true, opacity: a, specular: new THREE.Color(1, 1, 1), shininess: 110, depthWrite: false, side: THREE.DoubleSide, emissive: new THREE.Color(hex).multiplyScalar(0.28) });
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <dithering_fragment>", `#include <dithering_fragment>
      { float fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
        gl_FragColor.a = clamp(gl_FragColor.a + fr * ${rim.toFixed(2)}, 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.45, fr * 0.6); }`);
  };
  m.customProgramCacheKey = () => "hrGlass" + rim.toFixed(2);
  GC.set(id, m); return m;
};
export const glassMesh = (g: THREE.BufferGeometry, hex: string, a: number, rim = 0.5) => {
  const m = new THREE.Mesh(g, glassMat(hex, a, rim)); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 4; return m;
};
// ---------------- primitive geometry (centred where placed) ----------------
export const cylY = (r: number, h: number, x = 0, y = 0, z = 0, seg = 20, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, h, seg); g.translate(x, y, z); return g; };
/** cylinder along z (front/back), centre (x,y,z) */
export const cylZ = (r: number, h: number, x = 0, y = 0, z = 0, seg = 20, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, h, seg); g.rotateX(Math.PI / 2); g.translate(x, y, z); return g; };
export const cylX = (r: number, h: number, x = 0, y = 0, z = 0, seg = 20, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, h, seg); g.rotateZ(Math.PI / 2); g.translate(x, y, z); return g; };
/** torus lying in the xy plane (axis z) */
export const torusZ = (R: number, r: number, x = 0, y = 0, z = 0, seg = 40, ts = 12) => { const g = new THREE.TorusGeometry(R, r, ts, seg); g.translate(x, y, z); return g; };
export const sph = (r: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 16) => { const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg >> 1)); g.scale(sx, sy, sz); g.translate(x, y, z); return g; };
export const rod3 = (a: [number, number, number], b: [number, number, number], r: number, seg = 10, r2 = r) => rodGeo(new THREE.Vector3(...a), new THREE.Vector3(...b), r, seg, r2);
export const boxG = (w: number, h: number, d: number, x = 0, y = 0, z = 0) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
/** sweep a 2D profile [right, up] along a curve; frames use world up. closed = wrap the profile. */
export const sweep = (curve: THREE.Curve<THREE.Vector3>, n: number, prof: [number, number][], closed = false, scaleAt?: (u: number) => number, upFn?: (p: THREE.Vector3, T: THREE.Vector3) => THREE.Vector3) => {
  const pos: number[] = [], idx: number[] = [], m = prof.length, up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = curve.getPointAt(u), T = curve.getTangentAt(u);
    const R = new THREE.Vector3().crossVectors(T, Math.abs(T.y) > 0.97 ? new THREE.Vector3(0, 0, 1) : upFn ? upFn(p, T) : up).normalize(), U = new THREE.Vector3().crossVectors(R, T).normalize();
    const k = scaleAt ? scaleAt(u) : 1;
    for (let j = 0; j < m; j++) pos.push(p.x + (R.x * prof[j][0] + U.x * prof[j][1]) * k, p.y + (R.y * prof[j][0] + U.y * prof[j][1]) * k, p.z + (R.z * prof[j][0] + U.z * prof[j][1]) * k);
  }
  const mm = closed ? m : m - 1;
  for (let i = 0; i < n; i++) for (let j = 0; j < mm; j++) {
    const a = i * m + j, b = i * m + ((j + 1) % m), c = (i + 1) * m + j, d = (i + 1) * m + ((j + 1) % m);
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
export const unindex = (g: THREE.BufferGeometry) => g.index ? g.toNonIndexed() : g;
// ---------------- unlit procedural surfaces (the CHEEK WINDOW membrane, sight glasses, lamp lenses) ----------------
/** sRGB -> linear (exact piecewise): paint in sRGB like a canvas, output linear like every other material */
export const GLSL_S2L = /* glsl */ `vec3 s2l(vec3 c) { c = clamp(c, 0.0, 8.0); return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }`;
/** an sRGB hex as a vec3 uniform value (0..1 sRGB) */
export const srgb = (hex: string) => { const c = new THREE.Color(hex), o = new THREE.Color(); c.getRGB(o, THREE.SRGBColorSpace); return new THREE.Vector3(o.r, o.g, o.b); };
/** a flat unlit ShaderMaterial (vUv, vP = object-space position). `frag` must define main() and write gl_FragColor (LINEAR);
 *  the colour-space chunk is appended by the caller with #include <colorspace_fragment>. */
export const flatMat = (frag: string, uniforms: Record<string, THREE.IUniform>, o: { transparent?: boolean; side?: THREE.Side; depthWrite?: boolean; blending?: THREE.Blending } = {}) => new THREE.ShaderMaterial({
  uniforms, transparent: o.transparent ?? false, side: o.side ?? THREE.FrontSide, depthWrite: o.depthWrite ?? true, blending: o.blending ?? THREE.NormalBlending, fog: false,
  vertexShader: `varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `varying vec2 vUv; varying vec3 vP;\n${GLSL_NOISE}\n${GLSL_S2L}\n${frag}`,
});
/** a soft additive glow sprite (NOINK, no depth write) */
export const glowSprite = (key: string, inner: string, outer: string) => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, inner); gr.addColorStop(0.3, outer); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.name = key;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false, fog: false }));
  s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 6; return s;
};
