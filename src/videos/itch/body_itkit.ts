// OWNER: agent b (interior / props). Small shared build helpers for "Contagious Itch"'s machines + props: meshes, painted textured materials
// (two-tone Phong + a self-glow so the print reads in every look), hot EMISSIVE materials (bloom: colour > 1, tone mapping off), rounded-rect
// shapes, extrusions, lathes, soft glow sprites + additive text cards (NOINK). Everything deterministic; frustumCulled = false.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

export const TAU = Math.PI * 2;
export const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
export const mk = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], shadow = true) => {
  const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o;
};
/** a painted textured material (two-tone Phong) with a self-glow (emissiveMap = the map) so the print stays readable */
export const texMat = (map: THREE.Texture, glow = 0.22, o: THREE.MeshPhongMaterialParameters = {}) =>
  twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map, specular: new THREE.Color(0.08, 0.08, 0.08), shininess: 16, emissive: new THREE.Color(glow, glow, glow), emissiveMap: map, ...o }), 0.5);
/** a plain painted colour (two-tone Phong) */
export const colMat = (hex: string, o: THREE.MeshPhongMaterialParameters = {}, glow = 0.12) =>
  twoTone(new THREE.MeshPhongMaterial({ color: hex, specular: new THREE.Color(0.25, 0.24, 0.24), shininess: 40, emissive: new THREE.Color(hex).multiplyScalar(glow), ...o }));
/** a hot emissive (unlit, tone mapping off; colour scaled > 1 blooms) */
export const hotMat = (hex: string, k = 1, o: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: false, ...o });
/** a rounded-rect THREE.Shape centred on (cx, cy) */
export const rrShape = (w: number, h: number, r: number, cx = 0, cy = 0) => {
  const s = new THREE.Shape(), x = cx - w / 2, y = cy - h / 2, k = Math.min(r, w / 2, h / 2);
  s.moveTo(x + k, y); s.lineTo(x + w - k, y); s.quadraticCurveTo(x + w, y, x + w, y + k); s.lineTo(x + w, y + h - k); s.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
  s.lineTo(x + k, y + h); s.quadraticCurveTo(x, y + h, x, y + h - k); s.lineTo(x, y + k); s.quadraticCurveTo(x, y, x + k, y); return s;
};
/** extrude a shape along +z by d (rounded bevel b), centred on z = 0 */
export const extrude = (s: THREE.Shape, d: number, b = 0.01, seg = 3) => {
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: seg, curveSegments: 24 });
  g.translate(0, 0, -(d - 2 * b) / 2); return g;
};
/** a lathe from [r, y] points (axis +y) */
export const lathe = (pts: [number, number][], seg = 32) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg);
/** a flat card (plane w x h) with a texture; unlit-ish painted */
export const plane = (w: number, h: number) => new THREE.PlaneGeometry(w, h);
/** a NOINK transparent card (normal or additive), hot (tone mapping off) when `hot` */
export const fxCard = (w: number, h: number, map: THREE.Texture, o: { add?: boolean; hot?: number; order?: number; depthTest?: boolean } = {}) => {
  const m = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, depthTest: o.depthTest ?? true, toneMapped: false, fog: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, color: new THREE.Color(1, 1, 1).multiplyScalar(o.hot ?? 1) });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.layers.set(NOINK); me.frustumCulled = false; me.renderOrder = o.order ?? 5; return me;
};
/** an additive sprite (NOINK) from a cached canvas */
const sprite = (map: THREE.Texture, add = true) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false, fog: false }));
  s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 7; return s;
};
/** a soft glow dot (additive) */
export const glowDot = (key: string, inner: string, outer: string) => sprite(ctex(`itb_glow_${key}`, 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, inner); gr.addColorStop(0.35, outer); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
}));
/** the 4-point glint star (white-gold, additive) */
export const glintSprite = () => sprite(ctex("itb_glint", 256, 256, (g) => {
  const c = 128;
  const gr = g.createRadialGradient(c, c, 0, c, c, 70); gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.25, "rgba(255,230,150,0.55)"); gr.addColorStop(1, "rgba(255,200,90,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,252,230,1)";
  for (const [dx, dy] of [[1, 0], [0, 1]]) { g.beginPath(); g.moveTo(c - dx * 124, c - dy * 124); g.lineTo(c + dy * 12, c + dx * 12); g.lineTo(c + dx * 124, c + dy * 124); g.lineTo(c - dy * 12, c - dx * 12); g.closePath(); g.fill(); }
}));
/** set every material colour of a hot mesh: base colour x k (k > 1 blooms) */
export const setHot = (m: THREE.Mesh | THREE.Sprite, hex: string | THREE.Color, k: number) => {
  const mat = m.material as THREE.MeshBasicMaterial; (typeof hex === "string" ? mat.color.set(hex) : mat.color.copy(hex)).multiplyScalar(k);
};
export const mixHex = (a: string, b: string, u: number) => new THREE.Color(a).lerp(new THREE.Color(b), cl01(u));
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
/** a canvas texture that redraws ONLY when its content key changes */
export class Dyn {
  cv: HTMLCanvasElement; tex: THREE.CanvasTexture; key = "";
  constructor(public w: number, public h: number) {
    this.cv = document.createElement("canvas"); this.cv.width = w; this.cv.height = h;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; clampT(this.tex);
  }
  set(key: string, draw: (g: CanvasRenderingContext2D) => void) {
    if (key === this.key) return;
    this.key = key; const g = this.cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.w, this.h); draw(g); this.tex.needsUpdate = true;
  }
}
/** place a geometry: rotate (x, y, z order) then translate */
export const put = (g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g;
};
