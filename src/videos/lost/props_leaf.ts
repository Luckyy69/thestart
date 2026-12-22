// OWNER: agent b (props). ONE LEAF: a small oval autumn leaf with a soft tip, cupped, with real thickness (a dark skirt), a painted midrib + an ink edge. Length 1 along +z, face up (+y).
import * as THREE from "three";
import { canvasTex } from "./props_kit";
import { twoTone } from "../bridge/shade";
export const LEAF_COLS = ["#ff7a22", "#ffb81e", "#f2402c", "#ffd640", "#ff9a1e", "#ffc42e", "#ff6d24", "#ffaa24"];
export const LEAF_UNDER = ["#c2303a", "#d8502a", "#a8284a", "#e07a22"];
const half = (t: number) => 0.39 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.82)), 0.72);
let G: THREE.BufferGeometry | null = null;
export const leafGeom = () => {
  if (G) return G; const n = 9, P: number[] = [], U: number[] = [], C: number[] = [], I: number[] = [], th = 0.05; const y0 = (t: number) => 0.1 * Math.sin(Math.PI * t) - 0.02;
  const v = (x: number, y: number, z: number, u: number, w: number, c: number) => { P.push(x, y, z - 0.5); U.push(u, w); C.push(c, c * (c < 1 ? 0.75 : 1), c * (c < 1 ? 0.8 : 1)); return P.length / 3 - 1; };
  const rows = Array.from({ length: n + 1 }, (_, i) => { const t = 0.012 + (0.976 * i) / n, w = half(t), y = y0(t); return [v(-w, y + 0.07, t, 0.5 - w, t, 1), v(0, y, t, 0.5, t, 1), v(w, y + 0.07, t, 0.5 + w, t, 1), v(-w, y + 0.07, t, 0.4, t, 0.72), v(-w, y + 0.07 - th, t, 0.4, t, 0.6), v(w, y + 0.07, t, 0.4, t, 0.72), v(w, y + 0.07 - th, t, 0.4, t, 0.6)]; });
  for (let i = 0; i < n; i++) { const a = rows[i], b = rows[i + 1]; I.push(a[0], b[0], a[1], a[1], b[0], b[1], a[1], b[1], a[2], a[2], b[1], b[2], a[3], a[4], b[3], b[3], a[4], b[4], a[5], b[5], a[6], a[6], b[5], b[6]); }
  G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); G.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); G.setIndex(I); G.computeVertexNormals(); return G;
};
/** the painted map multiplies the leaf's own colour: ink rim, one lighter half, midrib + side veins */
const map = () => canvasTex("loLeafMap", 256, 256, (g) => {
  const path = () => { g.beginPath(); for (let k = 0; k <= 60; k++) { const t = 0.012 + (0.976 * k) / 60; g.lineTo((0.5 - half(t)) * 256, (1 - t) * 256); } for (let k = 60; k >= 0; k--) { const t = 0.012 + (0.976 * k) / 60; g.lineTo((0.5 + half(t)) * 256, (1 - t) * 256); } g.closePath(); };
  g.fillStyle = "#5a2434"; g.fillRect(0, 0, 256, 256); path(); g.fillStyle = "#f4e6dc"; g.fill(); g.save(); path(); g.clip(); g.fillStyle = "#ffffff"; g.fillRect(0, 0, 128, 256); g.fillStyle = "rgba(200,120,100,0.35)"; g.beginPath(); g.ellipse(206, 170, 60, 110, 0.2, 0, 7); g.fill();
  g.strokeStyle = "rgba(110,40,50,0.8)"; g.lineCap = "round"; g.lineWidth = 7; g.beginPath(); g.moveTo(128, 250); g.quadraticCurveTo(134, 130, 128, 40); g.stroke(); g.lineWidth = 4; g.strokeStyle = "rgba(110,40,50,0.5)"; for (const y of [190, 140, 92]) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(129, y); g.quadraticCurveTo(128 + s * 30, y - 12, 128 + s * 58, y - 38); g.stroke(); } g.restore();
  path(); g.strokeStyle = "#4a1c2e"; g.lineWidth = 9; g.lineJoin = "round"; g.stroke();
});
let M: THREE.MeshLambertMaterial | null = null;
/** two-tone + a self-glow from the leaf's own colour, so a heap in the shade stays warm and bright */
export const leafMat = () => {
  if (M) return M; const m = twoTone(new THREE.MeshLambertMaterial({ map: map(), vertexColors: true, side: THREE.DoubleSide })), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.34;"); }; m.customProgramCacheKey = () => "loLeafGlow"; M = m; return m;
};
