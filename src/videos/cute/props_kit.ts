// OWNER: agent b (props). Build kit: rounded boxes, placers, extrude / merge / tint, the two-tone Phong materials (pmat), painted canvas maps, Dyn. Trimmed copy (blocks/props_kit.ts).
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
/** profile [r, y]: any order (three wants bottom -> top for outward faces) */
export const lathe = (pts: [number, number][], seg = 48) => new THREE.LatheGeometry((pts[0][1] > pts[pts.length - 1][1] ? [...pts].reverse() : pts).map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg);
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
      mm.customProgramCacheKey = () => "pfPglow" + k + glow.toFixed(3);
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
  const map = canvasTex("pfglow_" + key, 128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, inner); gr.addColorStop(0.35, outer); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
  s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 7; return s;
};
