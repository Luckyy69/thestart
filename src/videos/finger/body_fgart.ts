// OWNER: agent b (interior). Canvas2D art for the "Puppet Fingers" theatre machines + signs (static, cached by key via ctex). Generic
// designs only: no brands, no logos. Text is drawn BIG (each word fills its board: the >= 6 % reads).
//   leverPlateTex  THE BIG LEVER's ratchet QUADRANT (a fan of riveted iron, a brass toothed rim, a warm FOOTLIGHTS icon at the "up" end,
//                  a SPOTLIGHT icon at the "thrown" end, a curved throw arrow)
//   signTex        a theatre sign board: a gold frame, a cream (or deep teal) board, chunky ink letters, optional string arrows
import * as THREE from "three";
import { ctex } from "../bridge/paint";

export const INK = "#241726";
export const FONT = "'Arial Black', 'Inter Display', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
/** bold text fitted to maxW (squeezed horizontally, never cropped), an optional stroke under the fill */
export const word = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; maxW?: number } = {}) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const tw = g.measureText(s).width, sx = o.maxW && tw > o.maxW ? o.maxW / tw : 1;
  g.translate(x, y); g.scale(sx, 1);
  if (o.stroke) { g.lineWidth = o.stroke / sx; g.strokeStyle = o.sc ?? INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};
const rivet = (g: G, x: number, y: number, r: number) => {
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.arc(x + r * 0.2, y + r * 0.25, r, 0, TAU); g.fill();
  g.fillStyle = "#f0d890"; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, TAU); g.fill();
};

// ================================================================ THE LEVER QUADRANT (a full-disc canvas: centre = the pivot)
/** a0 / a1: the fan's angle range (rad from vertical, + = screen-right); aUp / aThrown: the icon angles */
export const leverPlateTex = (a0: number, a1: number, aUp: number, aThrown: number) => clampT(ctex(`fg_leverplate_${a0.toFixed(2)}_${a1.toFixed(2)}`, 1024, 1024, (g) => {
  const C = 512, R = 500, P = (a: number, r: number): [number, number] => [C + Math.sin(a) * r, C - Math.cos(a) * r];
  // canvas angle of a world "from vertical" angle a: atan2(-cos a, sin a)
  const ca = (a: number) => Math.atan2(-Math.cos(a), Math.sin(a));
  const fan = (r0: number, r1: number) => { g.beginPath(); g.arc(C, C, r1, ca(a0), ca(a1), false); g.arc(C, C, r0, ca(a1), ca(a0), true); g.closePath(); };
  // the iron fan
  const gr = g.createRadialGradient(C, C, 40, C, C, R);
  gr.addColorStop(0, "#4a5a66"); gr.addColorStop(0.7, "#36444e"); gr.addColorStop(1, "#2a343c");
  fan(30, R); g.fillStyle = gr; g.fill();
  g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  // the brass toothed rim (teeth = the ratchet)
  fan(R * 0.8, R * 0.95); g.fillStyle = "#e2b04a"; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  const nT = 15;
  for (let k = 0; k <= nT; k++) {
    const a = a0 + ((a1 - a0) * k) / nT, w = 0.03;
    const p1 = P(a - w, R * 0.95), p2 = P(a, R * 0.99), p3 = P(a + w, R * 0.95);
    g.beginPath(); g.moveTo(...p1); g.lineTo(...p2); g.lineTo(...p3); g.closePath(); g.fillStyle = "#f0c860"; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
    const q1 = P(a, R * 0.81), q2 = P(a, R * 0.86); g.beginPath(); g.moveTo(...q1); g.lineTo(...q2); g.lineWidth = 5; g.strokeStyle = "#8a6420"; g.stroke();
  }
  // rivets along the inner edge
  for (let k = 0; k <= 6; k++) { const a = a0 + 0.08 + ((a1 - a0 - 0.16) * k) / 6; rivet(g, ...P(a, R * 0.7), 13); }
  // the curved THROW arrow (from the up end toward the thrown end), chunky white with ink
  const ar = R * 0.5, s0 = aUp - 0.12, s1 = aThrown + 0.28;
  g.beginPath(); g.arc(C, C, ar, ca(s0), ca(s1), true); g.lineWidth = 46; g.strokeStyle = INK; g.lineCap = "round"; g.stroke();
  g.lineWidth = 28; g.strokeStyle = "#fff4dc"; g.stroke();
  { const tip = P(s1 - 0.16, ar), b1 = P(s1 + 0.02, ar - 48), b2 = P(s1 + 0.02, ar + 48);
    g.beginPath(); g.moveTo(...tip); g.lineTo(...b1); g.lineTo(...b2); g.closePath(); g.lineJoin = "round"; g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#fff4dc"; g.fill(); }
  // the FOOTLIGHTS icon at the up end: three little shell lamps with warm rays
  { const [x, y] = P(aUp - 0.02, R * 0.6);
    g.save(); g.translate(x, y);
    g.fillStyle = "#ffd27a"; g.strokeStyle = INK; g.lineWidth = 6;
    for (const dx of [-46, 0, 46]) {
      g.beginPath(); g.arc(dx, 18, 20, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(dx, -8); g.lineTo(dx, -34); g.lineWidth = 7; g.strokeStyle = "#ffd27a"; g.stroke(); g.lineWidth = 6; g.strokeStyle = INK;
    }
    g.fillStyle = "#7a5a2a"; rr(g, -72, 18, 144, 16, 6); g.fill(); g.stroke(); g.restore(); }
  // the SPOTLIGHT icon at the thrown end: a drum + a bright beam
  { const [x, y] = P(aThrown + 0.1, R * 0.58);
    g.save(); g.translate(x, y); g.rotate(0.5);
    g.beginPath(); g.moveTo(20, -14); g.lineTo(96, -44); g.lineTo(96, 44); g.lineTo(20, 14); g.closePath(); g.fillStyle = "#fff6c8"; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    rr(g, -44, -24, 66, 48, 10); g.fillStyle = "#e0242a"; g.fill(); g.lineWidth = 6; g.stroke();
    g.beginPath(); g.arc(22, 0, 16, 0, TAU); g.fillStyle = "#fff6c8"; g.fill(); g.stroke();
    g.restore(); }
  // the hub ring
  g.beginPath(); g.arc(C, C, 70, 0, TAU); g.fillStyle = "#2a343c"; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
}));

// ================================================================ the theatre SIGNS
export type SignStyle = { bg: string; bg2: string; ink: string; stroke?: string; frame?: string; arrowsAt?: number[]; size?: number };
/** a framed sign board w x h px; letters fill ~ size of the board height; arrowsAt = u positions (0..1) of little down arrows on the
 *  bottom trim (pointing at the strings that run in front of it) */
export const signTex = (key: string, text: string, w: number, h: number, st: SignStyle) => clampT(ctex(`fg_sign_${key}`, w, h, (g) => {
  const fr = Math.round(h * 0.085), frame = st.frame ?? "#e8b84a";
  // the gold frame (bevelled) + the board
  rr(g, 0, 0, w, h, h * 0.12); g.fillStyle = INK; g.fill();
  rr(g, 5, 5, w - 10, h - 10, h * 0.11);
  const fg = g.createLinearGradient(0, 0, 0, h); fg.addColorStop(0, "#fff0b0"); fg.addColorStop(0.35, frame); fg.addColorStop(1, "#a87a2a");
  g.fillStyle = fg; g.fill();
  rr(g, fr, fr, w - 2 * fr, h - 2 * fr, h * 0.07); g.fillStyle = INK; g.fill();
  rr(g, fr + 5, fr + 5, w - 2 * fr - 10, h - 2 * fr - 10, h * 0.06);
  const bg = g.createLinearGradient(0, fr, 0, h - fr); bg.addColorStop(0, st.bg); bg.addColorStop(1, st.bg2); g.fillStyle = bg; g.fill();
  // a soft painted sheen
  g.save(); g.globalAlpha = 0.12; g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(w * 0.3, h * 0.3, w * 0.28, h * 0.14, -0.05, 0, TAU); g.fill(); g.restore();
  // corner studs on the frame
  for (const [x, y] of [[fr * 0.55, fr * 0.55], [w - fr * 0.55, fr * 0.55], [fr * 0.55, h - fr * 0.55], [w - fr * 0.55, h - fr * 0.55]]) rivet(g, x, y, fr * 0.28);
  // the letters (a drop shadow, an ink stroke, the fill)
  const size = Math.round(h * (st.size ?? 0.62)), maxW = w - 2 * fr - h * 0.28, cy = h * 0.53;
  g.save(); g.globalAlpha = 0.3; word(g, text, w / 2 + size * 0.04, cy + size * 0.05, size, "#000000", { maxW }); g.restore();
  word(g, text, w / 2, cy, size, st.ink, { maxW, stroke: st.stroke ? size * 0.14 : 0, sc: st.stroke });
  // the little gold down arrows on the bottom trim (at the strings)
  for (const u of st.arrowsAt ?? []) {
    const x = u * w, y = h - fr * 0.5, s = fr * 1.6;
    g.beginPath(); g.moveTo(x - s * 0.8, y - s * 0.55); g.lineTo(x + s * 0.8, y - s * 0.55); g.lineTo(x, y + s * 0.55); g.closePath();
    g.fillStyle = "#fff4dc"; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  }
}));
