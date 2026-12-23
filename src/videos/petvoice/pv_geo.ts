// OWNER: lead (sets). Shared bits of the places: world-scaled UVs, wood, wallpaper, painted cards and signs.
import * as THREE from "three";
import { texMat } from "./pv_mat";
import { canvasTex } from "./pv_pkit";
import { hash2 } from "./story";
import { NOINK } from "../bridge/ink";
/** uv = metres x k (by the dominant normal): a painted map keeps its size on every box */
export const wuv = <G extends THREE.BufferGeometry>(g: G, k = 1): G => { const p = g.getAttribute("position"), n = g.getAttribute("normal"), uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); if (ay > ax && ay > az) uv.set([p.getX(i) * k, -p.getZ(i) * k], i * 2); else if (ax > az) uv.set([p.getZ(i) * k, p.getY(i) * k], i * 2); else uv.set([p.getX(i) * k, p.getY(i) * k], i * 2); } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g; };
export const woodMat = (c: string, d: string, l: string) => texMat(canvasTex("crWood" + c, 512, 512, (g) => { g.fillStyle = c; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 90; i++) { const y = hash2(i, 1) * 512, w = 1.5 + 5 * hash2(i, 2); g.strokeStyle = i % 3 ? d : l; g.globalAlpha = 0.22; g.lineWidth = w; g.beginPath(); for (let x = 0; x <= 512; x += 16) { const q = y + 6 * Math.sin((x / 512) * 6.283 * (1 + (i % 2)) + i); if (x) g.lineTo(x, q); else g.moveTo(x, q); } g.stroke(); } g.globalAlpha = 1; }, true));
/** a small quiet pattern of squares */
export const squaresMat = (a: string, b: string, c = b, glow = 0) => texMat(canvasTex("crSq" + a + b + c, 256, 256, (g) => { g.fillStyle = a; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if ((i + j) % 2) continue; g.fillStyle = (i * 2 + j) % 4 ? b : c; g.save(); g.translate(32 + i * 64, 32 + j * 64); if ((i + j) % 4) g.rotate(Math.PI / 4); g.fillRect(-9, -9, 18, 18); g.restore(); } }, true), glow);
/** a painted unlit card (NOINK) */
export const card = (w: number, h: number, map: THREE.Texture, transparent = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, fog: false, transparent, depthWrite: !transparent })); m.layers.set(NOINK); m.frustumCulled = false; return m; };
export const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** big display letters with a thick ink edge, centred on (x, y), at most maxW wide */
export const sign = (g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, fill: string, ink = "#241736", sw = 0.16, maxW = 1e4) => { g.save(); g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = px * sw; g.strokeStyle = ink; g.strokeText(s, x, y, maxW); g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore(); };
