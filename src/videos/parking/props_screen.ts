// OWNER: agent b (props). THE DRIVE-IN SCREEN's picture: a colourful HIDDEN-PICTURE PUZZLE (rows of round fruits, fish, stars, hats, leaves; one small green frog hides among them). Painted once. No text.
import * as THREE from "three";
import { canvasTex, mesh } from "./props_kit";
import { SCREEN_C, SCREEN_SIZE, hash2, PK_PAL as P } from "./story";
type G = CanvasRenderingContext2D;
const INK = P.ink, blob = (g: G, c: string, fn: () => void) => { g.beginPath(); fn(); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); };
const dot = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const item = (g: G, k: number, c: string) => {
  if (k === 0) { blob(g, c, () => g.arc(0, 4, 40, 0, 7)); blob(g, "#4fd06a", () => g.ellipse(16, -40, 20, 10, -0.5, 0, 7)); dot(g, -14, -10, 9, "rgba(255,255,255,.7)"); }
  else if (k === 1) { blob(g, c, () => { g.moveTo(28, 0); g.lineTo(58, -28); g.lineTo(58, 28); }); blob(g, c, () => g.ellipse(-6, 0, 44, 29, 0, 0, 7)); dot(g, -26, -6, 7, INK); }
  else if (k === 2) blob(g, c, () => { for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283 - 1.571, r = i % 2 ? 25 : 50; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } });
  else if (k === 3) { blob(g, c, () => { g.moveTo(-36, 12); g.quadraticCurveTo(-30, -48, 0, -46); g.quadraticCurveTo(30, -48, 36, 12); }); blob(g, "#fff0d8", () => g.roundRect(-54, 8, 108, 20, 10)); }
  else if (k === 4) blob(g, c, () => { g.moveTo(-46, 26); g.quadraticCurveTo(-40, -44, 46, -34); g.quadraticCurveTo(40, 40, -46, 26); });
  else { blob(g, c, () => g.roundRect(-40, -34, 80, 68, 20)); blob(g, "#fff0d8", () => g.roundRect(-22, -16, 44, 32, 10)); }
};
const paint = (g: G, W: number, H: number) => {
  const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#fff0c0"); bg.addColorStop(0.5, "#ffd8e8"); bg.addColorStop(1, "#c8ecff"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const C = ["#ff5a6a", "#ffb52a", "#36c8e0", "#9a6cff", "#ff8a3a", "#ff7ab8", "#4a8aff"], nx = 11, ny = 7;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const q = hash2(i * 7 + j, 3), x = ((i + 0.5 + (j % 2 ? 0.22 : -0.22)) / nx) * W, y = ((j + 0.5) / ny) * H; g.save(); g.translate(x + 14 * (q - 0.5), y + 14 * (hash2(i, j) - 0.5)); g.rotate(1.1 * (hash2(j, i + 5) - 0.5)); g.scale(0.94, 0.94);
    if (i === 8 && j === 4) { g.rotate(0); for (const s of [-1, 1]) blob(g, P.frog, () => g.arc(s * 20, -30, 17, 0, 7)); blob(g, P.frog, () => g.ellipse(0, 4, 44, 36, 0, 0, 7)); for (const s of [-1, 1]) dot(g, s * 20, -32, 7, INK); g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 20, 0.4, 2.74); g.stroke(); } else item(g, Math.floor(hash2(i * 3 + j * 5, 9) * 6), C[Math.floor(hash2(i, j * 3 + 1) * 7)]); g.restore(); }
};
export class Screen { m: THREE.Mesh; constructor(parent: THREE.Object3D) { const W = 1536, H = Math.round((W * SCREEN_SIZE[1]) / SCREEN_SIZE[0]); this.m = mesh(new THREE.PlaneGeometry(...SCREEN_SIZE), new THREE.MeshBasicMaterial({ map: canvasTex("pkPuzzle", W, H, (g) => paint(g, W, H)), color: new THREE.Color(0.98, 0.98, 0.98), fog: false }), false); this.m.position.set(...SCREEN_C); parent.add(this.m); } }
