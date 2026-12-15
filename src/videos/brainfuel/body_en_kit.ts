// OWNER: agent b (interior / props). Small shared helpers for "Brainfuel"'s props + gag machines: rounded boxes (soft cartoon furniture),
// fitted canvas lettering (one bold rounded display face, sized to a cap height AND a max width, so a word never overflows its plate),
// painted canvas maps. Everything deterministic; meshes frustumCulled = false.
import * as THREE from "three";
import { extrude, rrShape } from "./body_dm_kit";

/** the lettering face for every in-world label (installed system font: Inter Display Black) */
export const EN_FONT = `"Inter Display", "Inter", "Arial Black", Arial, sans-serif`;
/** Inter Display Black cap height / em */
export const CAP_EM = 0.727;

/** a rounded box (corners rounded in XY by r, edges bevelled by b along z), centred on the origin */
export const rboxGeo = (w: number, h: number, d: number, r: number, b = 0.02) => extrude(rrShape(w - 2 * b, h - 2 * b, Math.max(0.001, r - b)), d, b, 3);

/** the px font size that gives cap height `cap` px but keeps every string in `texts` within `maxW` px (one shared size) */
export const fitFont = (g: CanvasRenderingContext2D, texts: string[], cap: number, maxW: number, weight = 900) => {
  let px = cap / CAP_EM;
  g.font = `${weight} ${Math.round(px)}px ${EN_FONT}`;
  const wMax = Math.max(...texts.map((t) => g.measureText(t).width));
  if (wMax > maxW) px *= maxW / wMax;
  g.font = `${weight} ${Math.round(px)}px ${EN_FONT}`;
  return px;
};
/** draw a word centred on (cx, cy) by its CAP height (baseline at cy + cap / 2) */
export const capText = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, px: number, fill: string, stroke?: string, sw = 0) => {
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  const by = cy + (px * CAP_EM) / 2;
  if (stroke && sw > 0) { g.lineJoin = "round"; g.strokeStyle = stroke; g.lineWidth = sw; g.strokeText(text, cx, by); }
  g.fillStyle = fill; g.fillText(text, cx, by);
};
/** a rounded-rect path on a canvas */
export const rrPath = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
/** set a mesh's UVs from its XY positions (planar projection over [-R, R]^2: caps + sides sample the same painted top) */
export const planarUV = (geo: THREE.BufferGeometry, R: number) => {
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / (2 * R) + 0.5; uv[i * 2 + 1] = p.getY(i) / (2 * R) + 0.5; }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geo;
};
/** a pie WEDGE shape from angle a0 to a1 (rad, CCW from +x), radius r, its apex pushed out along the bisector by `gap` */
export const wedgeShape = (a0: number, a1: number, r: number, gap = 0, seg = 18) => {
  const am = (a0 + a1) / 2, ox = Math.cos(am) * gap, oy = Math.sin(am) * gap, s = new THREE.Shape();
  s.moveTo(ox, oy);
  for (let i = 0; i <= seg; i++) { const a = a0 + ((a1 - a0) * i) / seg; s.lineTo(ox + Math.cos(a) * r, oy + Math.sin(a) * r); }
  s.closePath();
  return s;
};
