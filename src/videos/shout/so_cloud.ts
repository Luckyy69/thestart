// OWNER: lead (sets). Big calm painted clouds + banks of mist: flat cards that face + z, no ink.
import * as THREE from "three";
import { canvasTex, decal } from "./so_pkit";
/** a broad cloud: a flat foot, large soft lobes; [lit top, body, shaded foot, rim] */
export const cloudTex = (key: string, c: [string, string, string], seed: number) => canvasTex("soCloud" + key + seed, 1024, 512, (g) => {
  const L: [number, number, number][] = [[120, 400, 70], [230, 330, 110], [380, 230, 150], [560, 200, 165], [720, 270, 135], [850, 350, 95], [930, 415, 55], [480, 370, 130], [320, 390, 100], [660, 390, 110]].map(([x, y, r], i) => [x + 18 * Math.sin(seed * 3 + i * 2), y + 14 * Math.cos(seed + i), r * (0.92 + 0.1 * Math.sin(seed * 5 + i * 1.7))]);
  const shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } }; g.save(); g.beginPath(); g.rect(0, 0, 1024, 462); g.clip(); shape(); g.fillStyle = c[1]; g.fill(); shape(); g.clip();
  for (const [x, y, r] of L) { const q = g.createRadialGradient(x - r * 0.2, y - r * 0.4, 0, x - r * 0.2, y - r * 0.4, r * 1.15); q.addColorStop(0, c[0]); q.addColorStop(0.35, c[0]); q.addColorStop(1, c[0] + "00"); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  const q = g.createLinearGradient(0, 300, 0, 465); q.addColorStop(0, c[2] + "00"); q.addColorStop(1, c[2]); g.fillStyle = q; g.fillRect(0, 0, 1024, 512); g.restore();
});
export const cloudCard = (key: string, c: [string, string, string], seed: number, w: number, order = 1) => { const m = decal(w, w / 2, cloudTex(key, c, seed), order); return m; };
/** a long soft bank of mist */
export const mistCard = (w: number, h: number, col = "255,246,240") => decal(w, h, canvasTex("soMist" + col, 1024, 128, (g) => { const im = g.createImageData(1024, 128); const [r, gg, b] = col.split(",").map(Number); for (let y = 0; y < 128; y++) for (let x = 0; x < 1024; x++) { const u = x / 1024, v = y / 128, e = Math.min(1, u * 5, (1 - u) * 5), t = 0.28 + 0.1 * Math.sin(u * 14) + 0.06 * Math.sin(u * 31 + 1), a = Math.min(1, Math.max(0, (v - t) / 0.3)) * Math.min(1, (1 - v) / 0.28), k = 4 * (y * 1024 + x); im.data[k] = r; im.data[k + 1] = gg; im.data[k + 2] = b; im.data[k + 3] = 255 * a * a * (3 - 2 * a) * e * e * (3 - 2 * e); } g.putImageData(im, 0, 0); }), 2);
export const setOp = (m: THREE.Mesh, k: number) => { (m.material as THREE.MeshBasicMaterial).opacity = k; m.visible = k > 0.01; };
/** THE DARK BANK: four broad flat layers, one behind the other, each with one lightly wavy upper edge and a square-ish end; no balls */
export const bankCard = (w: number, h: number) => decal(w, h, canvasTex("soBank", 2048, 1024, (g) => {
  const L: [number, number, number, string, string][] = [[60, 190, 1840, "#7c88d8", "#343e90"], [255, 60, 1985, "#7480d0", "#303a8a"], [455, 170, 1900, "#6c78c8", "#2c3684"], [660, 30, 2015, "#6470c0", "#28327e"]];
  L.forEach(([y, x0, x1, a, b], i) => { const e = (x: number) => y + 20 * Math.sin((x / 2048) * 9.5 + i * 1.9) + 9 * Math.sin((x / 2048) * 21 + i * 2.7), r = 90, bot = Math.min(1016, y + 420); g.beginPath(); g.moveTo(x0, y + r + 30); g.quadraticCurveTo(x0, e(x0 + r), x0 + r, e(x0 + r)); for (let x = x0 + r; x <= x1 - r; x += 12) g.lineTo(x, e(x)); g.quadraticCurveTo(x1, e(x1 - r), x1, y + r + 30); g.lineTo(x1, bot - 60); g.quadraticCurveTo(x1, bot, x1 - 60, bot); g.lineTo(x0 + 60, bot); g.quadraticCurveTo(x0, bot, x0, bot - 60); g.closePath(); const q = g.createLinearGradient(0, y - 20, 0, y + 260); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fill(); });
}), 6);
