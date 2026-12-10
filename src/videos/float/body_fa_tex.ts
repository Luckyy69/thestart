// OWNER: agent b (interior / props). Painted Canvas2D faces of the "Floating Arm" machines (static, cached by key):
//   timerFaceTex   THE PUSH TIMER's face (1024^2 covering the disc of radius TF.band1 x TIMER_R): the cream face, 60 + 12 ink ticks, the
//                  BIG word "PUSH" (bold ink, cap height TF.cap x TIMER_R = 0.13 m: >= 6 % in C1door / C3door), the pale ring TRACK
//                  between ink circles (the orange fill + its pointer dot are drawn LIVE by the dial shader on top of this track).
//   leverPlateTex  THE LEVER's cream "PUSH" plate (rounded ink border, four drawn brass screws, the word filling the plate).
// Text spelled exactly "PUSH". No other words. Generic designs only.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { FA_PAL } from "./story";

const INK = FA_PAL.ink;
const FONT = "'Inter Display', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
/** draw `s` centred at (x, y) with cap height `cap` px, squeezed horizontally to fit maxW */
export const capText = (g: G, s: string, x: number, y: number, cap: number, maxW: number, fill: string) => {
  const size = cap / 0.727;
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const w = g.measureText(s).width, k = Math.min(1, maxW / w);
  g.translate(x, y + cap / 2); g.scale(k, 1); g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};

/** the timer face radii in units of TIMER_R (shared with the dial shader) */
export const TF = { face: 1.0, band0: 1.035, band1: 1.2, disc: 1.2, cap: 0.62 };
export const timerFaceTex = () => clampT(ctex("fa_timerface3", 1024, 1024, (g) => {
  const c = 512, s = 512 / TF.disc; // px per TIMER_R
  // the ring track (pale) between ink circles
  g.fillStyle = FA_PAL.timerRingBg; g.beginPath(); g.arc(c, c, TF.disc * s, 0, Math.PI * 2); g.fill();
  // the cream face (a soft warm vignette)
  const gr = g.createRadialGradient(c, c - 0.25 * s, 0.1 * s, c, c, TF.face * s);
  gr.addColorStop(0, "#fffaf0"); gr.addColorStop(0.75, FA_PAL.timerFace); gr.addColorStop(1, "#f2e2c0");
  g.fillStyle = gr; g.beginPath(); g.arc(c, c, TF.face * s, 0, Math.PI * 2); g.fill();
  // ink circles: face edge + the track's outer edge
  g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.arc(c, c, (TF.face + 0.012) * s, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 10; g.beginPath(); g.arc(c, c, TF.band1 * s - 6, 0, Math.PI * 2); g.stroke();
  // ticks (60 minor, 12 major) round the face rim
  g.lineCap = "round";
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, maj = i % 5 === 0, r0 = (maj ? 0.86 : 0.92) * s, r1 = 0.97 * s;
    if (!maj && Math.abs(Math.cos(a)) < 0.45) continue;               // keep the flanks clear for the big word
    g.strokeStyle = maj ? INK : "rgba(36,23,38,0.55)"; g.lineWidth = maj ? 13 : 6;
    g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.stroke();
  }
  // a little red start triangle at 12 o'clock (drawn, no letters)
  g.fillStyle = FA_PAL.timerBody; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(c - 0.075 * s, c - 0.82 * s); g.lineTo(c + 0.075 * s, c - 0.82 * s); g.lineTo(c, c - 0.69 * s); g.closePath(); g.fill(); g.stroke();
  // THE WORD (cap 0.62 R = 0.143 m)
  capText(g, "PUSH", c, c + 0.03 * s, TF.cap * s, 1.62 * s, INK);
}));

export const PLATE = { w: 0.54, h: 0.22, cap: 0.14 };
export const leverPlateTex = () => clampT(ctex("fa_leverplate3", 1024, Math.round((1024 * PLATE.h) / PLATE.w), (g) => {
  const W = 1024, H = Math.round((1024 * PLATE.h) / PLATE.w), s = W / PLATE.w;
  g.fillStyle = "#c8962e"; g.fillRect(0, 0, W, H);                       // brass edge peeking round the plate
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, FA_PAL.plate);
  g.fillStyle = gr; rr(g, 6, 6, W - 12, H - 12, 34); g.fill();
  g.strokeStyle = INK; g.lineWidth = 12; rr(g, 16, 16, W - 32, H - 32, 28); g.stroke();
  for (const [x, y] of [[44, 44], [W - 44, 44], [44, H - 44], [W - 44, H - 44]]) {
    g.fillStyle = "#d8a83a"; g.beginPath(); g.arc(x, y, 15, 0, Math.PI * 2); g.fill(); g.lineWidth = 4; g.stroke();
    g.beginPath(); g.moveTo(x - 9, y - 9); g.lineTo(x + 9, y + 9); g.stroke();
  }
  capText(g, "PUSH", W / 2, H / 2 + 2, PLATE.cap * s, W - 150, INK);
}));
