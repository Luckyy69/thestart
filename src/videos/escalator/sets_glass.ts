// OWNER: agent a (sets). STAINED GLASS: painted round-arched panes (big calm shapes: a border, a sun fan, wavy bands) + the hall's giant round window with its live sky and THE CLOUD (story cloudAt).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { Dyn } from "./props_kit";
import { TAU, disc, cloud, halo, vgrad, G2 } from "./sets_fin";
import { ES_PAL as P, cloudAt } from "./story";
const LEAD = "#43204a";
const VAR: string[][] = [["#ff7a4a", "#ffc83c", "#ff5f8f", "#3cc8c0", "#ffe08a", "#2f8fe0"], ["#3cc8c0", "#ffe08a", "#7a6cff", "#ff7a4a", "#ffc83c", "#ff5f8f"], ["#7a6cff", "#ff9a5c", "#3cc8c0", "#ffc83c", "#ff8fb0", "#2fae8c"]];
/** a round-arched stained window for a pane of aspect w : h (fills the whole canvas; the pane geometry cuts the arch) */
export const archTex = (k: number, hw = 2) => ctex("esArchB" + k + "_" + Math.round(hw * 10), 384, Math.round(384 * hw), (g) => {
  const W = 384, H = Math.round(W * hw), c = VAR[k % 3], R = W / 2, b = 46, ln = (w = 9) => { g.strokeStyle = LEAD; g.lineWidth = w; g.lineJoin = "round"; g.stroke(); };
  // the border: fat alternating panes all round
  g.fillStyle = c[0]; g.fillRect(0, 0, W, H); const nb = Math.round((H - R) / 92); for (const x of [0, W - b]) for (let i = 0; i < nb; i++) { g.fillStyle = c[i % 2 ? 0 : 1]; g.beginPath(); g.rect(x, R + (i * (H - R)) / nb, b, (H - R) / nb); g.fill(); ln(); } for (let i = 0; i < 9; i++) { g.fillStyle = c[i % 2 ? 1 : 0]; g.beginPath(); g.moveTo(R, R); g.arc(R, R, R + 4, Math.PI + (i * Math.PI) / 9, Math.PI + ((i + 1) * Math.PI) / 9); g.closePath(); g.fill(); ln(); }
  g.save(); g.beginPath(); g.moveTo(b, H); g.lineTo(b, R); g.arc(R, R, R - b, Math.PI, 0); g.lineTo(W - b, H); g.closePath(); g.clip();
  // the sun fan over soft wavy bands
  const cy = R + H * 0.16; for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? c[4] : c[1]; g.beginPath(); g.moveTo(R, cy); g.arc(R, cy, H, Math.PI + (i * Math.PI) / 14, Math.PI + ((i + 1) * Math.PI) / 14 + 0.004); g.closePath(); g.fill(); } g.fillStyle = c[4]; g.beginPath(); g.arc(R, cy, R * 0.5, 0, TAU); g.fill(); ln(); disc(g, R, cy, R * 0.34, P.glassLit); g.beginPath(); g.arc(R, cy, R * 0.34, 0, TAU); ln(7);
  const y0 = cy + 4, n = 4; for (let i = 0; i < n; i++) { const y = y0 + ((H - y0) * i) / n; g.fillStyle = c[[2, 3, 5, 0][i]]; g.beginPath(); g.moveTo(-4, H + 9); g.lineTo(-4, y); for (let x = 0; x <= W; x += 8) g.lineTo(x, y + 17 * Math.sin((x / W) * TAU + i * 2.1)); g.lineTo(W + 9, H + 9); g.closePath(); g.fill(); ln(); }
  g.restore(); g.beginPath(); g.moveTo(b, H); g.lineTo(b, R); g.arc(R, R, R - b, Math.PI, 0); g.lineTo(W - b, H); ln(12);
  // light inside the glass
  g.globalCompositeOperation = "soft-light"; halo(g, R, cy, H * 0.62, "255,250,220", 0.95); g.fillStyle = vgrad(g, H * 0.6, H, [[0, "rgba(40,10,80,0)"], [1, "rgba(40,10,80,0.5)"]]); g.fillRect(0, H * 0.6, W, H * 0.4); g.globalCompositeOperation = "source-over";
});
/** the round window's ring of sixteen petals (drawn once) */
let ring: HTMLCanvasElement | undefined;
const ringArt = () => { if (ring) return ring; const cv = document.createElement("canvas"); cv.width = cv.height = 1024; const g = cv.getContext("2d")!, R = 512, N = 16, C = ["#ff7a4a", "#ffc83c", "#3cc8c0", "#ff5f8f", "#7a6cff", "#ffe08a", "#2f8fe0", "#ff9a5c"]; g.lineJoin = "round"; g.strokeStyle = LEAD;
  for (let i = 0; i < N; i++) { const a0 = (i / N) * TAU, a1 = ((i + 1) / N) * TAU, am = (a0 + a1) / 2; g.fillStyle = i % 2 ? "#e8463c" : "#5a3ab0"; g.beginPath(); g.moveTo(R, R); g.arc(R, R, 512, a0, a1); g.closePath(); g.fill(); g.lineWidth = 9; g.stroke(); g.save(); g.translate(R + 316 * Math.cos(am), R + 316 * Math.sin(am)); g.rotate(am + Math.PI / 2); g.fillStyle = C[i % 8]; g.beginPath(); g.moveTo(-56, 0); g.lineTo(-74, -104); g.arc(0, -104, 74, Math.PI, 0); g.lineTo(56, 0); g.closePath(); g.fill(); g.lineWidth = 10; g.stroke(); disc(g, 0, -98, 34, i % 2 ? P.glassLit : "#ffd98a"); g.beginPath(); g.arc(0, -98, 34, 0, TAU); g.lineWidth = 7; g.stroke(); g.restore(); }
  g.globalCompositeOperation = "soft-light"; halo(g, R, R, 540, "255,250,220", 1); g.globalCompositeOperation = "source-over"; return (ring = cv); };
/** THE GIANT ROUND WINDOW: a clear round pane (sky, sun, the cloud) inside the ring of coloured petals; the petals dim as the cloud covers it */
export class RoundWindow {
  dyn = new Dyn(1024, 1024);
  update(f: number) {
    const x = cloudAt(f), low = f >= 692 && f < 762, cov = Math.max(0, 1 - Math.abs(x) / 1.7); this.dyn.set(String(Math.round(x * 200)) + (low ? "s" : ""), (g: G2) => {
      const R = 512, r = 318; g.drawImage(ringArt(), 0, 0); g.fillStyle = `rgba(24,34,120,${0.46 * cov})`; g.fillRect(0, 0, 1024, 1024); g.save(); g.beginPath(); g.arc(R, R, r, 0, TAU); g.clip();
      g.fillStyle = vgrad(g, R - r, R + r, [[0, "#1f8cf0"], [0.45, "#7fd0ff"], [0.75, "#ffe9b8"], [1, "#ffc070"]]); g.fillRect(0, 0, 1024, 1024);
      // the low sun: a soft halo, two calm rings, a clear disc
      const sx = R + 56, sy = R - 60; halo(g, sx, sy, 330, "255,240,170", 0.95); if (!low) { disc(g, sx, sy, 128, "rgba(255,240,170,0.45)"); disc(g, sx, sy, 98, "#ffe27a"); disc(g, sx - 8, sy - 8, 82, "#fff4b8"); }   // (692-762: the bubble hangs here: only the glow, no disc behind it)
      cloud(g, R - 150, R + 212, 34, ["#ffcf9a", "#ffe6c4", "#fff6e6"]); cloud(g, R + 190, R + 250, 46, ["#ffc48c", "#ffdfba", "#fff2de"]);
      g.fillStyle = `rgba(34,52,170,${0.86 * cov})`; g.fillRect(0, 0, 1024, 1024); const cx = R + x * r, cy = R + 20; if (x > -2.7) { halo(g, cx, cy - 40, 380, "255,236,170", 0.55 * cov); cloud(g, cx, cy, 140, ["#8fa4e8", "#c3d2fb", "#f2f6ff"]); }
      g.restore(); g.strokeStyle = LEAD; g.lineWidth = 18; g.beginPath(); g.arc(R, R, r, 0, TAU); g.stroke(); });
  }
}
/** the window's coloured light lying on the floor: the ring, blurred to soft patches (additive) */
export const roseLight = () => ctex("esRoseLight", 512, 512, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512); const C = ["#ff7a3a", "#ffc02c", "#2cc8b8", "#ff4f8a", "#7a5cff", "#ffd870"]; for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * TAU, x = 256 + 176 * Math.cos(a), y = 256 + 176 * Math.sin(a), l = g.createRadialGradient(x, y, 0, x, y, 52); l.addColorStop(0, C[i % 6]); l.addColorStop(0.55, C[i % 6]); l.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = l; g.beginPath(); g.arc(x, y, 52, 0, TAU); g.fill(); } const s = g.createRadialGradient(256, 256, 0, 256, 256, 138); s.addColorStop(0, "#ffe6a0"); s.addColorStop(0.7, "#ffcf78"); s.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = s; g.beginPath(); g.arc(256, 256, 138, 0, TAU); g.fill(); });
void THREE;
