// OWNER: lead. THE SHARED GLYPHS of "Contagious Itch" (every itch mark, ripple, stamp and note is drawn by these, so they all match: fx (the
// itch lines, the ripples, the notes, the clap ticks, the sweat drop), body (the stamp imprints on the BODY SCAN chart, the "ITCH" /
// "SCRATCH!" plates: drawPlate), cast (Brainy's sweat drop: drawSweat)):
//   drawItchLines  THE ITCH: short, BLUNT ZIGZAG ticks (3 zigs each, thick ink edge + itch-pink fill) in a ring round a head, jittering
//                  between TWO drawings (d 0 / 1): never long, never wavy / worm-like, never over the face (they sit outside radius r).
//   drawRipple     THE ITCH RIPPLE: 2-3 concentric ROUND rings with a slight wobble (itch-pink, an ink edge) + a small yellow 4-point spark at
//                  the centre: a travelling "hop" of itch. Round only: never a tube / trail.
//   drawStamp      THE STAMP IMPRINT: bold red capitals in a rounded double-ruled frame, a slightly rough "inked" edge (seeded), rotated.
//   drawPlate      A LABEL PLATE: a cream rounded plate, ink rim, bold capitals (the "ITCH" header, "SCRATCH!", "BODY SCAN").
//   drawNotes      THE WHISTLE: two or three music-note glyphs (eighth notes, ink) drifting up + fading by phase.
//   drawClapTicks  THE CLAP: 5 short blunt burst ticks round the meeting palms (two drawings), fading with k.
//   drawSweat      A SWEAT DROP: a pale-blue round drop with an ink edge + a highlight.
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { IT_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const cl = (x: number) => Math.max(0, Math.min(1, x));
const rrect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

/** draw THE ITCH LINES round a head centred on (cx, cy): n blunt zigzag ticks on a ring of radius r (px; they start OUTSIDE r, each `len`
 *  px long, pointing outward); k 0..1 strength (alpha + length); d 0 / 1 the two jitter drawings; skip: an angle range [a0, a1] (rad, 0 =
 *  screen-right, +y down) left EMPTY (e.g. where the frozen hand is, or toward the hook text) */
export const drawItchLines = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, d: number, n = 7, len = r * 0.42, skip?: [number, number]) => {
  const a = cl(k);
  if (a < 0.02) return;
  g.save(); g.globalAlpha *= Math.min(1, a * 1.4); g.lineJoin = "round"; g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + ((i + 0.5) / n) * Math.PI * 2 + (hs(i, d) - 0.5) * 0.25;
    if (skip && ang > skip[0] && ang < skip[1]) continue;
    const L = len * (0.6 + 0.4 * a) * (0.85 + 0.3 * hs(i, 7 + d)), r0 = r * (1.06 + 0.05 * hs(i, 3 + d)), amp = L * 0.16;
    const ux = Math.cos(ang), uy = Math.sin(ang), px = -uy, py = ux;
    const pts: [number, number][] = [];
    for (let j = 0; j <= 4; j++) { const s = r0 + (L * j) / 4, o = j === 0 || j === 4 ? 0 : (j % 2 ? 1 : -1) * amp * (d ? -1 : 1); pts.push([cx + ux * s + px * o, cy + uy * s + py * o]); }
    const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); };
    path(); g.strokeStyle = IT_PAL.ink; g.lineWidth = Math.max(3, r * 0.085); g.stroke();
    path(); g.strokeStyle = IT_PAL.itch; g.lineWidth = Math.max(1.5, r * 0.045); g.stroke();
  }
  g.restore();
};

/** draw ONE ITCH RIPPLE centred on (cx, cy), outer radius r: u 0..1 its age (the rings expand 0.5 -> 1 x r; the spark spins), k 0..1 alpha */
export const drawRipple = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, u: number, k = 1) => {
  if (k < 0.01) return;
  g.save(); g.globalAlpha *= cl(k); g.lineJoin = "round";
  for (let i = 0; i < 3; i++) {
    const rr = r * (0.3 + 0.25 * i + 0.25 * cl(u)), w = rr * 0.06;
    g.beginPath();
    for (let j = 0; j <= 48; j++) { const a = (j / 48) * Math.PI * 2, q = rr * (1 + 0.06 * Math.sin(a * 6 + u * 9 + i)); if (j) g.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); else g.moveTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
    g.closePath(); g.strokeStyle = IT_PAL.ink; g.lineWidth = w * 2.2 + 2; g.stroke(); g.strokeStyle = i === 0 ? IT_PAL.itchHi : IT_PAL.itch; g.lineWidth = w + 1; g.stroke();
  }
  const s = r * 0.26, sp = u * Math.PI;
  g.translate(cx, cy); g.rotate(sp); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2, q = j % 2 ? s * 0.38 : s; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(q, 0); }
  g.closePath(); g.fillStyle = IT_PAL.spark; g.fill(); g.strokeStyle = IT_PAL.ink; g.lineWidth = Math.max(2, s * 0.12); g.stroke();
  g.restore();
};

/** draw a STAMP IMPRINT `text` centred on (cx, cy), `w` px wide (height 0.36 w), rotated `rot` rad, k 0..1.35 its slam scale (slamAt), alpha */
export const drawStamp = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, rot = -0.12, k = 1, alpha = 0.92) => {
  if (k < 0.01) return;
  const h = w * 0.36;
  g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(k, k); g.globalAlpha *= alpha;
  g.strokeStyle = IT_PAL.stamp; g.fillStyle = IT_PAL.stamp;
  rrect(g, -w / 2, -h / 2, w, h, h * 0.18); g.lineWidth = h * 0.08; g.stroke();
  rrect(g, -w / 2 + h * 0.11, -h / 2 + h * 0.11, w - h * 0.22, h - h * 0.22, h * 0.12); g.lineWidth = h * 0.03; g.stroke();
  let px = h * 0.6;
  g.font = `900 ${px}px ${FONT}`;
  const tw = g.measureText(text).width;
  if (tw > w * 0.84) { px *= (w * 0.84) / tw; g.font = `900 ${px}px ${FONT}`; }
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 0, h * 0.03);
  // the rough inked edge: a few seeded paper-coloured specks knocked out of the ink
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((hs(i, 1) - 0.5) * w, (hs(i, 2) - 0.5) * h, h * 0.02 * (0.5 + hs(i, 3)), 0, Math.PI * 2); g.fill(); }
  g.restore();
};

/** draw a LABEL PLATE `text` centred on (cx, cy), w x h px: a rounded plate (bg) with an ink rim + bold capitals (fg); glow 0..1 = a warm
 *  backlit glow round the letters (lit plates) */
export const drawPlate = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, bg = IT_PAL.plate, fg = IT_PAL.plateInk, glow = 0) => {
  g.save();
  rrect(g, cx - w / 2, cy - h / 2, w, h, h * 0.22); g.fillStyle = bg; g.fill(); g.lineWidth = Math.max(2, h * 0.07); g.strokeStyle = IT_PAL.ink; g.stroke();
  let px = h * 0.66;
  g.font = `900 ${px}px ${FONT}`;
  const tw = g.measureText(text).width;
  if (tw > w * 0.86) { px *= (w * 0.86) / tw; g.font = `900 ${px}px ${FONT}`; }
  g.textAlign = "center"; g.textBaseline = "middle";
  if (glow > 0.01) { g.shadowColor = `rgba(255,190,90,${0.9 * cl(glow)})`; g.shadowBlur = h * 0.35; }
  g.fillStyle = fg; g.fillText(text, cx, cy + h * 0.04);
  g.restore();
};

/** draw THE WHISTLE notes rising from (cx, cy) up-right, `h` px tall overall; ph 0..1 the phase (each note drifts up + fades in turn) */
export const drawNotes = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, ph: number) => {
  g.save(); g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const u = (((ph + i / 3) % 1) + 1) % 1, s = h * (0.2 + 0.08 * u), x = cx + h * 0.4 * u + Math.sin(u * 6 + i) * h * 0.05, y = cy - h * 0.8 * u;
    g.globalAlpha = Math.sin(Math.PI * u);
    g.fillStyle = IT_PAL.note; g.strokeStyle = IT_PAL.note; g.lineWidth = s * 0.12;
    g.beginPath(); g.ellipse(x, y, s * 0.3, s * 0.22, -0.4, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(x + s * 0.26, y - s * 0.05); g.lineTo(x + s * 0.26, y - s * 0.95); g.quadraticCurveTo(x + s * 0.6, y - s * 0.75, x + s * 0.55, y - s * 0.45); g.stroke();
  }
  g.restore();
};

/** draw THE CLAP ticks round (cx, cy), radius r: 5 short blunt burst ticks (d 0 / 1 two drawings), k 0..1 strength */
export const drawClapTicks = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, d = 0) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineCap = "round"; g.strokeStyle = IT_PAL.ink; g.lineWidth = r * 0.12;
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.55 + (d ? 0.1 : -0.1), r0 = r * (0.55 + 0.15 * (1 - k)), r1 = r0 + r * 0.35;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke();
  }
  g.restore();
};

/** draw A SWEAT DROP centred on (cx, cy), `h` px tall (pointing up), k 0..1 alpha */
export const drawSweat = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const r = h * 0.32;
  g.beginPath(); g.moveTo(cx, cy - h / 2); g.quadraticCurveTo(cx + r * 1.1, cy - h * 0.05, cx + r, cy + h / 2 - r); g.arc(cx, cy + h / 2 - r, r, 0, Math.PI); g.quadraticCurveTo(cx - r * 1.1, cy - h * 0.05, cx, cy - h / 2); g.closePath();
  g.fillStyle = IT_PAL.sweatDrop; g.fill(); g.lineWidth = Math.max(2, h * 0.07); g.strokeStyle = IT_PAL.ink; g.stroke();
  g.beginPath(); g.arc(cx - r * 0.35, cy + h / 2 - r * 1.25, r * 0.22, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  g.restore();
};
