// OWNER: lead (sets). Shared bits of the places: world-scaled UVs, clipped-hedge leaves, wood, wallpaper, the square paper lanterns, painted signs.
import * as THREE from "three";
import { Bat, TRS } from "./el_bat";
import { cleanMat, texMat } from "./el_mat";
import { canvasTex, rbox } from "./el_pkit";
import { hash2 } from "./story";
import { NOINK } from "../bridge/ink";
import { Glows } from "./el_glow";
/** uv = metres x k (by the dominant normal): a painted map keeps its size on every box */
export const wuv = <G extends THREE.BufferGeometry>(g: G, k = 1): G => { const p = g.getAttribute("position"), n = g.getAttribute("normal"), uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); if (ay > ax && ay > az) uv.set([p.getX(i) * k, -p.getZ(i) * k], i * 2); else if (ax > az) uv.set([p.getZ(i) * k, p.getY(i) * k], i * 2); else uv.set([p.getX(i) * k, p.getY(i) * k], i * 2); } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g; };
/** clipped leaves: thousands of small flat leaves in four greens (tileable) */
export const leafMat = (tone: 0 | 1 = 0) => texMat(canvasTex("elLeaf" + tone, 512, 512, (g) => {
  const C = tone ? ["#1f7a4c", "#2f9c56", "#4cbc5e", "#166048"] : ["#2a8c4a", "#45ac4e", "#7ccb52", "#1c6a48"]; g.fillStyle = C[0]; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1500; i++) { const x = hash2(i, 1) * 512, y = hash2(i, 2) * 512, r = 9 + 9 * hash2(i, 3), a = hash2(i, 4) * 6.28, c = C[Math.floor(hash2(i, 5) * (i > 1000 ? 3 : 4)) % 4]; for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { if (x + dx < -20 || x + dx > 532 || y + dy < -20 || y + dy > 532) continue; g.save(); g.translate(x + dx, y + dy); g.rotate(a); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, r, r * 0.55, 0, 0, 7); g.fill(); g.restore(); } }
}, true));
export const lawnMat = () => texMat(canvasTex("elLawn", 512, 512, (g) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#63bb4c" : "#4aa24a"; g.fillRect(i * 256, j * 256, 256, 256); } for (let i = 0; i < 5000; i++) { const x = hash2(i, 1) * 512, y = hash2(i, 2) * 512; g.fillStyle = ["rgba(30,100,60,0.28)", "rgba(190,230,110,0.26)"][i % 2]; g.fillRect(x, y, 3, 8 + 6 * hash2(i, 3)); } }, true));
export const woodMat = (c: string, d: string, l: string) => texMat(canvasTex("elWood" + c, 512, 512, (g) => { g.fillStyle = c; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 90; i++) { const y = hash2(i, 1) * 512, w = 1.5 + 5 * hash2(i, 2); g.strokeStyle = i % 3 ? d : l; g.globalAlpha = 0.22; g.lineWidth = w; g.beginPath(); for (let x = 0; x <= 512; x += 16) { const q = y + 6 * Math.sin((x / 512) * 6.283 * (1 + (i % 2)) + i); if (x) g.lineTo(x, q); else g.moveTo(x, q); } g.stroke(); } g.globalAlpha = 1; }, true));
/** a small quiet pattern of squares */
export const squaresMat = (a: string, b: string, c = b, glow = 0) => texMat(canvasTex("elSq" + a + b + c, 256, 256, (g) => { g.fillStyle = a; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if ((i + j) % 2) continue; g.fillStyle = (i * 2 + j) % 4 ? b : c; g.save(); g.translate(32 + i * 64, 32 + j * 64); if ((i + j) % 4) g.rotate(Math.PI / 4); g.fillRect(-9, -9, 18, 18); g.restore(); } }, true), glow);
/** STRINGS OF SQUARE PAPER LANTERNS: [from, to, sag, count]; they sway a little */
export class Lanterns {
  g = new THREE.Group(); private it: { m: THREE.Group; ph: number; p: THREE.Vector3 }[] = []; private gl: Glows; private cols: THREE.Color[] = [];
  constructor(parent: THREE.Object3D, list: [number[], number[], number, number][], s = 0.24, off: THREE.Vector3 = new THREE.Vector3()) {
    parent.add(this.g); const C = ["#ff4f86", "#ffcf3a", "#2fd8cc", "#ff8a3a", "#b48aff"], P: THREE.Vector3[] = [], b = new Bat();
    list.forEach(([A, B, sag, n], q) => {
      const at = (u: number) => new THREE.Vector3(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - sag * 4 * u * (1 - u), A[2] + (B[2] - A[2]) * u); b.tube(cleanMat(), Array.from({ length: 13 }, (_, i) => at(i / 12)), 0.012, 40, "#3a2a5a", 5);
      for (let i = 0; i < n; i++) { const p = at((i + 0.5) / n), k = (i + q * 2) % 5, G = new THREE.Group(), bb = new Bat(), nb = new Bat(); bb.rbox(cleanMat(), s * 0.62, s * 0.12, s * 0.62, 0.01, TRS(0, -0.06 * s, 0), "#5a2f6a", 2); bb.rbox(cleanMat(), s * 0.62, s * 0.1, s * 0.62, 0.01, TRS(0, -1.1 * s, 0), "#5a2f6a", 2); nb.add(rbox(s, s * 0.95, s, s * 0.12, 3), new THREE.MeshBasicMaterial({ color: new THREE.Color(C[k]).multiplyScalar(1.02), fog: false }), TRS(0, -0.58 * s, 0)); bb.build(G); nb.build(G); G.position.copy(p); this.g.add(G); this.it.push({ m: G, ph: hash2(i, q) * 6.28, p }); P.push(p.clone().add(new THREE.Vector3(0, -0.58 * s, s * 0.6)).add(off)); this.cols.push(new THREE.Color(C[k])); }
    }); b.build(this.g); this.gl = new Glows(parent, P.map((p) => ({ p, s: s * 3.4 })), 0.3, true);
  }
  update(sway: number, k = 1) { this.it.forEach((q, i) => { q.m.rotation.z = 0.07 * Math.sin(sway + q.ph); this.gl.col(i, this.cols[i], 0.42 * k); }); this.gl.commit(true); }
}
/** a painted unlit card (NOINK) */
export const card = (w: number, h: number, map: THREE.Texture, transparent = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, fog: false, transparent, depthWrite: !transparent })); m.layers.set(NOINK); m.frustumCulled = false; return m; };
export const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** big display letters with a thick ink edge, centred on (x, y), at most maxW wide */
export const sign = (g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, fill: string, ink = "#241736", sw = 0.16, maxW = 1e4) => { g.save(); g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = px * sw; g.strokeStyle = ink; g.strokeText(s, x, y, maxW); g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore(); };
