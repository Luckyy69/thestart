// OWNER: agent a (sets). STAINED GLASS: painted round-arched panes (self-lit canvas maps with clean ink leading) + the hall's giant round window with its live sky and THE CLOUD (story cloudAt).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { Dyn } from "./props_kit";
import { ES_PAL as P, cloudAt, hash2 } from "./story";
type G = CanvasRenderingContext2D;
const LEAD = "#4a2348", TAU = Math.PI * 2;
/** a round-arched stained window (w x h px, corners transparent): a sun rosette in the arch, big colour panes below */
export const archTex = (k: number) => ctex("esArch" + k, 256, 512, (g) => {
  const c = (i: number) => P.glass[(i + k * 2) % P.glass.length]; g.save(); g.beginPath(); g.moveTo(6, 512); g.lineTo(6, 128); g.arc(128, 128, 122, Math.PI, 0); g.lineTo(250, 512); g.closePath(); g.clip(); g.fillStyle = c(0); g.fillRect(0, 0, 256, 512); g.strokeStyle = LEAD; g.lineWidth = 7; g.lineJoin = "round";
  for (let r = 0; r < 4; r++) for (let i = 0; i < 2; i++) { g.fillStyle = c(r + i * 2 + 1); g.beginPath(); g.rect(i * 128, 128 + r * 98, 128, 98); g.fill(); g.stroke(); g.fillStyle = c(r + i + 3); g.beginPath(); g.arc(i * 128 + 64, 128 + r * 98 + 49, 31, 0, TAU); g.fill(); g.stroke(); }
  for (let i = 0; i < 6; i++) { g.fillStyle = c(i); g.beginPath(); g.moveTo(128, 128); g.arc(128, 128, 130, Math.PI + (i * Math.PI) / 6, Math.PI + ((i + 1) * Math.PI) / 6); g.closePath(); g.fill(); g.stroke(); } g.fillStyle = P.glassLit; g.beginPath(); g.arc(128, 128, 46, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
  g.restore(); g.strokeStyle = LEAD; g.lineWidth = 12; g.beginPath(); g.moveTo(6, 512); g.lineTo(6, 128); g.arc(128, 128, 122, Math.PI, 0); g.lineTo(250, 512); g.stroke();
});
const blob = (g: G, x: number, y: number, s: number, col: string) => { g.fillStyle = col; g.beginPath(); for (const [a, b, r] of [[0, 0, 1], [-0.95, 0.22, 0.72], [0.98, 0.2, 0.76], [-0.42, -0.45, 0.72], [0.5, -0.42, 0.68], [-1.55, 0.42, 0.42], [1.6, 0.42, 0.44]]) { g.moveTo(x + (a + r) * s, y + b * s); g.arc(x + a * s, y + b * s, r * s, 0, TAU); } g.fill(); };
/** THE GIANT ROUND WINDOW: a clear round pane (sky, sun, the cloud) inside a ring of twelve coloured petals; the petals dim as the cloud covers it */
export class RoundWindow {
  dyn = new Dyn(768, 768);
  update(f: number) {
    const x = cloudAt(f), cov = Math.max(0, 1 - Math.abs(x) / 1.7); this.dyn.set(String(Math.round(x * 200)), (g) => {
      const R = 384, r = 236; g.save(); g.beginPath(); g.arc(R, R, 380, 0, TAU); g.clip();
      for (let i = 0; i < 12; i++) { g.fillStyle = P.glass[i % 6]; g.beginPath(); g.moveTo(R, R); g.arc(R, R, 384, (i / 12) * TAU, ((i + 1) / 12) * TAU); g.closePath(); g.fill(); g.strokeStyle = LEAD; g.lineWidth = 9; g.stroke(); }
      for (let i = 0; i < 12; i++) { const a = ((i + 0.5) / 12) * TAU; g.fillStyle = P.glass[(i + 3) % 6]; g.beginPath(); g.arc(R + 312 * Math.cos(a), R + 312 * Math.sin(a), 40, 0, TAU); g.fill(); g.stroke(); }
      g.fillStyle = `rgba(30,40,110,${0.5 * cov})`; g.fillRect(0, 0, 768, 768);
      g.beginPath(); g.arc(R, R, r, 0, TAU); g.clip(); const l = g.createLinearGradient(0, R - r, 0, R + r); l.addColorStop(0, "#4ab4ff"); l.addColorStop(0.6, "#a8e0ff"); l.addColorStop(1, "#fff0c0"); g.fillStyle = l; g.fillRect(0, 0, 768, 768);
      const s = g.createRadialGradient(R + 40, R - 50, 10, R + 40, R - 50, 240); s.addColorStop(0, "#fffbe0"); s.addColorStop(0.34, "#ffe88a"); s.addColorStop(0.42, "rgba(255,226,130,0.4)"); s.addColorStop(1, "rgba(255,226,130,0)"); g.fillStyle = s; g.fillRect(0, 0, 768, 768);
      g.fillStyle = `rgba(52,74,170,${0.72 * cov})`; g.fillRect(0, 0, 768, 768); const cx = R + x * r, cy = R + 14; blob(g, cx, cy + 12, 128, "#6a80cc"); blob(g, cx, cy, 124, "#b4c4f4"); blob(g, cx - 10, cy - 20, 108, "#dfe8ff"); for (let i = 0; i < 3; i++) blob(g, cx - 260 - i * 150, cy + 60 * (hash2(i, 3) - 0.5), 44, "#c4d2fa");
      g.restore(); g.strokeStyle = LEAD; g.lineWidth = 14; g.beginPath(); g.arc(R, R, r, 0, TAU); g.stroke(); });
  }
}
void THREE;
