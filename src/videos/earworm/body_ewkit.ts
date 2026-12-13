// OWNER: agent b (interior / props). Small shared build helpers for "Earworm"'s machines + props: meshes, painted textured materials (two-tone,
// a self-glow so the print reads in every look), hot EMISSIVE materials (bloom: colour > 1, tone mapping off), rounded-rect shapes,
// lathe profiles, the 4-point glint star + soft dot sprites. Everything deterministic; frustumCulled = false.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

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
export const rrPath = (w: number, h: number, r: number, cx = 0, cy = 0) => { const s = rrShape(w, h, r, cx, cy); const p = new THREE.Path(); p.curves = s.curves; return p; };
/** extrude a shape along +z by d (rounded bevel b), centred on z = 0 */
export const extrude = (s: THREE.Shape, d: number, b = 0.01, seg = 3) => {
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: seg, curveSegments: 24 });
  g.translate(0, 0, -(d - 2 * b) / 2); return g;
};
/** planar uv for a geometry spanning w x h centred on (cx, cy) */
export const uvPlanar = (g: THREE.BufferGeometry, w: number, h: number, cx = 0, cy = 0) => {
  const p = g.getAttribute("position"), uv = g.getAttribute("uv") ?? new THREE.BufferAttribute(new Float32Array(p.count * 2), 2);
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - cx) / w + 0.5, (p.getY(i) - cy) / h + 0.5);
  g.setAttribute("uv", uv); uv.needsUpdate = true; return g;
};
/** a lathe from [r, y] points (axis +y) */
export const lathe = (pts: [number, number][], seg = 32) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg);
/** an additive sprite (NOINK) from a cached canvas */
const sprite = (map: THREE.Texture, add = true) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false, fog: false }));
  s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 7; return s;
};
/** the 4-point treasure glint (white-gold) */
export const glintSprite = () => sprite(ctex("ew_glint", 256, 256, (g) => {
  const c = 128;
  const gr = g.createRadialGradient(c, c, 0, c, c, 70); gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.25, "rgba(255,230,150,0.55)"); gr.addColorStop(1, "rgba(255,200,90,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,252,230,1)";
  for (const [dx, dy] of [[1, 0], [0, 1]]) { g.beginPath(); g.moveTo(c - dx * 124, c - dy * 124); g.lineTo(c + dy * 12, c + dx * 12); g.lineTo(c + dx * 124, c + dy * 124); g.lineTo(c - dy * 12, c - dx * 12); g.closePath(); g.fill(); }
}));
/** a soft warm glow dot */
export const glowDot = (key: string, inner: string, outer: string) => sprite(ctex(`ew_glow_${key}`, 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, inner); gr.addColorStop(0.35, outer); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
}));
/** a flat round cartoon puff / droplet (normal blending, an ink rim) */
export const puffSprite = (key: string, fill: string, hi = "rgba(255,255,255,0.7)") => sprite(ctex(`ew_puff_${key}`, 128, 128, (g) => {
  g.fillStyle = "#241726"; g.beginPath(); g.arc(64, 64, 60, 0, Math.PI * 2); g.fill();
  g.fillStyle = fill; g.beginPath(); g.arc(64, 64, 50, 0, Math.PI * 2); g.fill();
  g.fillStyle = hi; g.beginPath(); g.ellipse(46, 44, 16, 10, -0.6, 0, Math.PI * 2); g.fill();
}), false);
