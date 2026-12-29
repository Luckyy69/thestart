// OWNER: lead (sets). The building kit of "That cloud weighs as much as 300 cars": calm rounded toy blocks with a baked height gradient, planar-mapped cloth + wood, the square star.
import * as THREE from "three";
import { Bat, TRS } from "./cq_bat";
import { cleanMat, texMat } from "./cq_mat";
import { canvasTex, rbox } from "./cq_pkit";
import { ramp, mixH } from "./cq_skit";
export type Rmp = [string, string];
/** one rounded block from corner to corner, a gradient from bottom to top */
export const blk = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: Rmp | string, r = 0.05, m: THREE.Material = cleanMat(), seg = 3) => { const q: Rmp = typeof c === "string" ? [c, c] : c; B.add(ramp(rbox(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), r, seg), TRS((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), q[0], q[1]), m); };
/** the map laid over a block like cloth: u along x, v down the front and back over the top (s = metres per repeat) */
export const drape = (g: THREE.BufferGeometry, s: number, ox = 0, oz = 0) => { const p = g.getAttribute("position"), uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { uv.setXY(i, (p.getX(i) + ox) / s, (p.getY(i) - p.getZ(i) + oz) / s); } return g; };
/** a flat upright map: u = x, v = y */
export const upright = (g: THREE.BufferGeometry, s: number) => { const p = g.getAttribute("position"), n = g.getAttribute("normal"), uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.abs(n.getX(i)) > 0.75 ? p.getZ(i) : p.getX(i)) / s, (Math.abs(n.getY(i)) > 0.75 ? p.getZ(i) : p.getY(i)) / s); return g; };
/** a quilt of big calm patches: two colours, each patch softly padded */
export const quiltMat = (key: string, a: string, b: string, glow = 0) => texMat(canvasTex("cqQuilt" + key, 512, 512, (g) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const c = (i + j) % 2 ? a : b, x = i * 256, y = j * 256; g.fillStyle = c; g.fillRect(x, y, 256, 256); const q = g.createRadialGradient(x + 118, y + 110, 10, x + 128, y + 128, 190); q.addColorStop(0, mixH(c, "#ffffff", 0.24)); q.addColorStop(0.55, c); q.addColorStop(1, mixH(c, "#2a1a5a", 0.3)); g.fillStyle = q; g.fillRect(x, y, 256, 256); } }, true), glow);
/** planed wood: broad soft lines of grain along x */
export const woodMat = (key: string, base: string, dk: string, hi: string, glow = 0) => texMat(canvasTex("cqWood" + key, 1024, 512, (g) => { g.fillStyle = base; g.fillRect(0, 0, 1024, 512); g.lineCap = "round"; for (let i = 0; i < 9; i++) { const y0 = 28 + i * 57; g.strokeStyle = i % 3 ? dk : hi; g.globalAlpha = i % 3 ? 0.3 : 0.4; g.lineWidth = 10 + 9 * ((i * 7) % 4); g.beginPath(); for (let x = -40; x <= 1064; x += 16) { const y = y0 + 13 * Math.sin((x / 1024) * 2 * Math.PI + i * 1.7) + 6 * Math.sin((x / 1024) * 4 * Math.PI + i); if (x === -40) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); } g.globalAlpha = 1; }, true), glow);
/** the same star as two flat sheets, ink + colour: a clean line at every distance (NOINK layer) */
export const flatStar = (B: Bat, m: THREE.Material, x: number, y: number, z: number, r: number, ink: number, c: string) => { for (const [q, dz, col] of [[r + ink, 0, "#160c2c"], [r, 0.05, c]] as [number, number, string][]) { const s = new THREE.Shape(); for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 2 + Math.PI / 8, k = i % 2 ? q : q * 0.765; if (i) s.lineTo(Math.cos(a) * k, Math.sin(a) * k); else s.moveTo(Math.cos(a) * k, Math.sin(a) * k); } B.add(new THREE.ShapeGeometry(s), m, TRS(x, y, z + dz), col); } };
