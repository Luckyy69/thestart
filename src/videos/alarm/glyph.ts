// OWNER: lead. THE SHARED GLYPHS of "Body Alarm" (every clock face, the thought bubble, the Zzz, the ring lines, the shockwave rings and the
// check mark are drawn by these, so they all match: body (the bedside clock + the wall clock + the dial's "6:00" window: drawClockFace), fx
// (the "WHERE AM I?" bubble, Zzz, ring lines, clash rings), cast (the clipboard's check: drawCheck)):
//   drawClockFace  THE CLOCK DIGITS: a cream rounded face with an ink rim and BIG chunky ink digits ("5:59"), the colon a pair of round dots;
//                  `glow` warms the face (the amber pre-dawn glow), `roll` blurs the minutes (the wall clock's time-lapse race).
//   drawThought    THE THOUGHT BUBBLE: a round cloud bubble (scalloped edge, thick ink outline) + two small trailing circles toward the
//                  thinker, bold ink capitals inside ("WHERE AM I?"). Never a tail / tube: the trail is separate ROUND circles.
//   drawZzz        THE SNORE: three bold "Z" letters stepping up + growing (white with an ink edge), phase-animated.
//   drawRingLines  THE RING: short, blunt "ring" ticks either side of the bells (3 per side), two drawings.
//   drawShock      THE CLASH: a round shockwave ring (thick at first, thinning + fading as it grows), round only.
//   drawCheck      THE CHECK: a bold green check mark with an ink edge.
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { AL_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const cl = (x: number) => Math.max(0, Math.min(1, x));
const rrect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};

/** draw a CLOCK FACE centred on (cx, cy), `w` px wide (height 0.56 w): a cream rounded rect with an ink rim + the time `text` ("5:59") in big
 *  ink digits (auto-fit). o.glow 0..1 = a warm amber inner glow (the pre-dawn lit face); o.roll 0..1 = the minutes blurred (a rolling race);
 *  o.flip 0..1 = a tiny vertical squash bounce of the digits (a flip). */
export const drawClockFace = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, o: { glow?: number; roll?: number; flip?: number } = {}) => {
  const h = w * 0.56, x0 = cx - w / 2, y0 = cy - h / 2, lw = Math.max(2, w * 0.035);
  g.save();
  rrect(g, x0, y0, w, h, h * 0.28);
  g.fillStyle = AL_PAL.clockFace; g.fill();
  const gl = cl(o.glow ?? 0);
  if (gl > 0.01) {
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, w * 0.6);
    gr.addColorStop(0, `rgba(255,200,120,${0.45 * gl})`); gr.addColorStop(1, "rgba(255,200,120,0)");
    g.fillStyle = gr; g.fill();
  }
  g.lineWidth = lw * 2; g.strokeStyle = AL_PAL.ink; g.stroke();
  const fl = cl(o.flip ?? 0), roll = cl(o.roll ?? 0);
  let px = h * 0.72;
  g.font = `900 ${px}px ${FONT}`;
  const tw = g.measureText(text).width;
  if (tw > w * 0.84) { px *= (w * 0.84) / tw; g.font = `900 ${px}px ${FONT}`; }
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = AL_PAL.digit;
  g.translate(cx, cy + h * 0.04); g.scale(1 + 0.04 * fl, 1 - 0.12 * fl);
  const parts = text.split(":");
  if (parts.length < 2) { g.fillText(text, 0, 0); g.restore(); return; }
  const [hh, mm] = parts, wH = g.measureText(hh).width, wM = g.measureText(mm).width, gap = px * 0.32, xL = -(wH + gap + wM) / 2;
  g.textAlign = "left"; g.fillText(hh, xL, 0);
  for (const dy of [-0.17, 0.17]) { g.beginPath(); g.arc(xL + wH + gap / 2, dy * px, px * 0.07, 0, Math.PI * 2); g.fill(); }
  if (roll > 0.01) { g.save(); g.globalAlpha = 0.55; for (let i = -2; i <= 2; i++) g.fillText(mm, xL + wH + gap, i * px * 0.12 * roll); g.restore(); }
  else g.fillText(mm, xL + wH + gap, 0);
  g.restore();
};

/** draw a THOUGHT BUBBLE centred on (cx, cy), `w` px wide (height 0.62 w), the trailing circles toward `trail` (-1 = bottom-left, +1 =
 *  bottom-right), holding `text` (upper case, auto-fit; "/" splits it into lines); o.alpha */
export const drawThought = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, trail: -1 | 1 = -1, o: { alpha?: number } = {}) => {
  const h = w * 0.62, lw = Math.max(2, w * 0.03);
  g.save(); g.globalAlpha *= o.alpha ?? 1; g.lineJoin = "round";
  const cloud = () => {
    g.beginPath();
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, x = cx + Math.cos(a) * w * 0.38, y = cy + Math.sin(a) * h * 0.36; g.moveTo(x + w * 0.12, y); g.arc(x, y, w * 0.12, 0, Math.PI * 2); }
    g.moveTo(cx + w * 0.4, cy); g.ellipse(cx, cy, w * 0.4, h * 0.38, 0, 0, Math.PI * 2);
  };
  g.strokeStyle = AL_PAL.bubbleInk; g.lineWidth = lw * 2;
  cloud(); g.stroke();
  for (const [k, r] of [[0.62, 0.06], [0.82, 0.035]]) { g.beginPath(); g.arc(cx + trail * w * 0.36 * k, cy + h * (0.4 + 0.3 * k), w * r, 0, Math.PI * 2); g.fillStyle = AL_PAL.bubble; g.fill(); g.stroke(); }
  cloud(); g.fillStyle = AL_PAL.bubble; g.fill();
  const lines = text.split("/").map((s) => s.trim());
  let px = h * (lines.length > 1 ? 0.3 : 0.38);
  g.font = `900 ${px}px ${FONT}`;
  const mw = Math.max(...lines.map((l) => g.measureText(l).width));
  if (mw > w * 0.78) { px *= (w * 0.78) / mw; g.font = `900 ${px}px ${FONT}`; }
  g.fillStyle = AL_PAL.bubbleInk; g.textAlign = "center"; g.textBaseline = "middle";
  lines.forEach((l, i) => g.fillText(l, cx, cy + (i - (lines.length - 1) / 2) * px * 1.05));
  g.restore();
};

/** draw THE SNORE "Zzz" rising from (cx, cy) up-right, `h` px tall overall; ph 0..1 the phase (each letter drifts up + fades in turn) */
export const drawZzz = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, ph: number) => {
  g.save(); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  for (let i = 0; i < 3; i++) {
    const u = (((ph + i / 3) % 1) + 1) % 1, px = h * (0.22 + 0.16 * u);
    g.globalAlpha = Math.sin(Math.PI * u); g.font = `900 ${px}px ${FONT}`;
    const x = cx + h * 0.35 * u, y = cy - h * 0.75 * u;
    g.strokeStyle = AL_PAL.ink; g.lineWidth = px * 0.16; g.strokeText("Z", x, y); g.fillStyle = AL_PAL.zzz; g.fillText("Z", x, y);
  }
  g.restore();
};

/** draw THE RING ticks either side of a bell clock centred on (cx, cy), the clock `w` px wide; d 0 / 1 = the two drawings; k 0..1 strength */
export const drawRingLines = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, d: number, k = 1) => {
  if (k < 0.01) return;
  // (QA B1) yellow ticks with an ink edge, fanned UP and screen-RIGHT from the bells (away from BEAN's face)
  g.save(); g.globalAlpha *= cl(k); g.lineCap = "round";
  for (const [col, lw] of [[AL_PAL.ink, 0.085], ["#ffd23a", 0.045]] as [string, number][]) for (let i = 0; i < 4; i++) {
    const a = -1.45 + i * 0.42 + (d ? 0.1 : -0.1), r0 = w * (0.3 + 0.05 * d), r1 = r0 + w * 0.2;
    g.strokeStyle = col; g.lineWidth = w * lw;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke();
  }
  g.restore();
};

/** draw ONE round SHOCKWAVE ring centred on (cx, cy): u 0..1 its age (the radius grows 0.15 -> 1 x r, the stroke thins + fades) */
export const drawShock = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, u: number) => {
  const a = 1 - cl(u);
  if (a < 0.01) return;
  g.save(); g.globalAlpha *= a; g.strokeStyle = AL_PAL.shock; g.lineWidth = r * 0.12 * a + 2;
  g.beginPath(); g.arc(cx, cy, r * (0.15 + 0.85 * cl(u)), 0, Math.PI * 2); g.stroke();
  g.restore();
};

/** draw a bold green CHECK centred on (cx, cy), `s` px tall; k 0..1.12 its pop scale */
export const drawCheck = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number, k = 1) => {
  if (k < 0.01) return;
  g.save(); g.translate(cx, cy); g.scale(k, k); g.lineCap = "round"; g.lineJoin = "round";
  const P = () => { g.beginPath(); g.moveTo(-s * 0.42, 0); g.lineTo(-s * 0.12, s * 0.32); g.lineTo(s * 0.46, -s * 0.4); };
  P(); g.strokeStyle = AL_PAL.ink; g.lineWidth = s * 0.3; g.stroke();
  P(); g.strokeStyle = AL_PAL.check; g.lineWidth = s * 0.18; g.stroke();
  g.restore();
};
