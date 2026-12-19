// OWNER: lead. THE SHARED GLYPHS of "Past" (every sparkle, plate, puff, stamp, badge, spinner and cross is drawn by these, so they all match:
// fx (the "?" puff, sparkles, the high-five star, THE SPINNER, the "-0.1 s" watch badge, the poof), body (the "LIVE" board + its red cross +
// the "REPLAY" stamp, the "DELAY" wedge + the "LIVE" cover, the can labels, "ON AIR", "SYNCED"), overlays (the "ALREADY HAPPENED" stamp), cast
// (the FOLLOW board)):
//   drawSparkle    A GLINT / SPARKLE: a small 4-point star (white or gold, ink edge), k 0..1.
//   drawDot        A ROUND GLOW-DOT: a soft round dot with a bright core (no ink), any colour (crumbs).
//   drawPlate      A LABEL PLATE / SIGN BOARD: a rounded plate, ink rim, bold capitals, 1 or 2 lines ("DEAD|ROCK", "FOLLOW").
//   drawCross      A RED MARKER CROSS-OUT: two fat round-capped red strokes (an X) over a w x h box, s1 / s2 0..1 each stroke's progress.
//   drawBadge      A ROUND PARTY BADGE / ROSETTE: a scalloped rosette (col) with a gold rim + bold white text ("30", "10").
//   drawConfetti   CONFETTI: n round + square bits in party colours bursting out + drifting down, k 0..1 (progress).
//   drawBubble     A SPEECH BUBBLE: a round-cornered white bubble with an ink rim + a tail, `text` in bold capitals, k 0..1 (none planned).
//   cloudPts / cloudPath  THE CLOUD OUTLINE (n round lobes): the "?" puff and the poof share it.
//   drawThought    A THOUGHT BUBBLE with trailing puffs + an inner picture (none planned; kept for the kit).
//   drawPuff       THE "?" PUFF: a small white puff with a bold ink "?" (BEAN, shots 1 + 4).
//   drawQuestion   A "?" BADGE: a round sunny badge with a bold ink "?".
//   drawCalPage    (kit) A TEAR-OFF CALENDAR PAGE (none planned).
//   drawDial       (kit) A GAUGE DIAL (none planned).
//   drawSweat      A SWEAT DROP: a light-blue cartoon drop with an ink rim + a white glint.
//   drawSpeedLines SPEED LINES: n short soft streaks behind a moving thing (dir rad), k 0..1.
//   drawTicks      POP / CLICK TICKS: n short blunt ticks round a point over an angle range (two drawings), fading with k.
//   drawPoof       THE POOF: 4-6 round white (filled, ~0.9) puffs with ink rims, k 0..1 (grow + fade).
//   drawStars      LITTLE STARS: 5-point yellow stars circling a point.
//   drawDroplet    A ROUND DROPLET (BEAN's tear can use it in light blue; never a stream).
//   drawWobble     WOBBLE MARKS: short separate curved ticks round a head (never a long line).
//   drawStamp      A RUBBER STAMP: a slightly tilted rounded box with a double ink rim + bold capitals, 1 or 2 lines ("REPLAY", "ALREADY|HAPPENED",
//                  "SYNCED"), a worn-ink speckle; k 0..1 fade (the slam scale is the caller's: story stampAt).
//   drawSpinner    THE LOADING SPINNER (the meme): a ring of n round dots, one bright dot chasing round (ph 0..1 = one turn), the others fading
//                  behind it; k 0..1.
//   drawWatchBadge THE "-0.1 s" WATCH BADGE: a round stopwatch face (a crown button on top, a gold rim) with bold `text` across it; k 0..1.
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { BN_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const INK = BN_PAL.ink;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const rrect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** bold capitals fitted into w (centred on cx, cy), px = the max font size */
const fitText = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, px: number, fg: string) => {
  g.font = `900 ${px}px ${FONT}`;
  const tw = g.measureText(text).width;
  if (tw > w) { px *= w / tw; g.font = `900 ${px}px ${FONT}`; }
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = fg; g.fillText(text, cx, cy + px * 0.05);
};

/** draw A GLINT / SPARKLE: a 4-point star centred on (cx, cy), radius r, k 0..1, fill */
export const drawSparkle = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, fill: string = BN_PAL.spark) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.3 : r; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.12); g.stroke();
  g.restore();
};

/** draw A ROUND GLOW-DOT centred on (cx, cy), radius r, k 0..1, colour col: a soft halo + a bright core (no ink: it glows) */
export const drawDot = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, col: string = BN_PAL.sparkGold) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.35, BN_PAL.spark); gr.addColorStop(0.6, col); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
  g.restore();
};

/** draw a LABEL PLATE / SIGN BOARD `text` ("|" splits 2 lines) centred on (cx, cy), w x h px: a rounded plate (bg) with an ink rim + bold
 *  capitals (fg); glow 0..1 = a backlit glow round the letters */
export const drawPlate = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, bg: string = BN_PAL.plate, fg: string = BN_PAL.plateInk, glow = 0) => {
  g.save();
  rrect(g, cx - w / 2, cy - h / 2, w, h, Math.min(w, h) * 0.22); g.fillStyle = bg; g.fill(); g.lineWidth = Math.max(2, Math.min(w, h) * 0.07); g.strokeStyle = INK; g.stroke();
  const lines = text.split("|"), n = lines.length;
  let px = (h * 0.66) / (n === 1 ? 1 : n * 0.95);
  g.font = `900 ${px}px ${FONT}`;
  const tw = Math.max(...lines.map((l) => g.measureText(l).width));
  if (tw > w * 0.86) { px *= (w * 0.86) / tw; g.font = `900 ${px}px ${FONT}`; }
  g.textAlign = "center"; g.textBaseline = "middle";
  if (glow > 0.01) { g.shadowColor = `rgba(255,190,90,${0.9 * cl(glow)})`; g.shadowBlur = h * 0.35; }
  g.fillStyle = fg;
  lines.forEach((l, i) => g.fillText(l, cx, cy + (i - (n - 1) / 2) * px * 1.02 + px * 0.05));
  g.restore();
};

/** draw A SPEECH BUBBLE centred on (cx, cy), w x h px, k 0..1 (fade; the pop scale is the caller's): `text` ("YES!") in bold capitals, or
 *  tail = -1 (bottom-left) / 1 (bottom-right) / 0 (none) */
export const drawBubble = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, text: string, tail: -1 | 0 | 1 = 1, k = 1, fg: string = BN_PAL.stampRed) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round";
  rrect(g, cx - w / 2, cy - h / 2, w, h, h * 0.4);
  g.fillStyle = BN_PAL.card; g.fill(); g.lineWidth = Math.max(3, h * 0.06); g.strokeStyle = INK; g.stroke();
  if (tail) {
    g.beginPath(); g.moveTo(cx + tail * w * 0.12, cy + h / 2 - g.lineWidth); g.lineTo(cx + tail * w * 0.34, cy + h * 0.82); g.lineTo(cx + tail * w * 0.28, cy + h / 2 - g.lineWidth);
    g.fillStyle = BN_PAL.card; g.fill(); g.stroke();
  }
  fitText(g, text, cx, cy, w * 0.84, h * 0.62, fg);
  g.restore();
};

/** draw n short blunt TICKS round (cx, cy) over the angle range [a0, a1] (rad, 0 = screen-right, +y down), from radius r0 to r0 + len
 *  (two drawings d 0 / 1), k 0..1 strength */
export const drawTicks = (g: CanvasRenderingContext2D, cx: number, cy: number, r0: number, len: number, k: number, d = 0, a0 = -Math.PI * 0.85, a1 = -Math.PI * 0.15, n = 5) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = Math.max(3, len * 0.22);
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0) + (d ? 0.06 : -0.06), q0 = r0 * (1 + 0.15 * (1 - k)), q1 = q0 + len * (0.7 + 0.3 * hs(i, d));
    g.beginPath(); g.moveTo(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0); g.lineTo(cx + Math.cos(a) * q1, cy + Math.sin(a) * q1); g.stroke();
  }
  g.restore();
};

/** THE CLOUD OUTLINE points: n lobe centres + radii round (cx, cy), radius r (deterministic; the same for every caller) */
export const cloudPts = (cx: number, cy: number, r: number, n = 9): { x: number; y: number; q: number }[] => {
  const out: { x: number; y: number; q: number }[] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, q = r * (0.36 + 0.1 * hs(i, 4)); out.push({ x: cx + Math.cos(a) * r * 0.78, y: cy + Math.sin(a) * r * 0.62, q }); }
  return out;
};
/** build THE CLOUD OUTLINE as the current Canvas2D path (union of round lobes + a filled core) */
export const cloudPath = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, n = 9) => {
  g.beginPath();
  for (const p of cloudPts(cx, cy, r, n)) { g.moveTo(p.x + p.q, p.y); g.arc(p.x, p.y, p.q, 0, Math.PI * 2); }
  g.moveTo(cx + r * 0.8, cy); g.ellipse(cx, cy, r * 0.8, r * 0.64, 0, 0, Math.PI * 2);
};
/** draw THE THOUGHT BUBBLE: the cloud at (cx, cy) radius r (white, an ink rim, a soft lilac shade at the bottom) + two tiny trailing puffs
 *  toward (tx, ty) (the thinker's head); inner(g) draws the picture inside, clipped to the cloud core; k 0..1 fade */
export const drawThought = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, tx: number, ty: number, inner?: (g: CanvasRenderingContext2D) => void, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineJoin = "round";
  const lw = Math.max(3, r * 0.05);
  for (const [u, q] of [[0.62, 0.13], [0.82, 0.08]]) {
    const x = cx + (tx - cx) * u, y = cy + (ty - cy) * u;
    g.beginPath(); g.arc(x, y, r * q, 0, Math.PI * 2); g.fillStyle = BN_PAL.cloud; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  }
  // ink rim: stroke the lobes, then fill over the inner strokes
  cloudPath(g, cx, cy, r); g.lineWidth = lw * 2; g.strokeStyle = INK; g.stroke();
  cloudPath(g, cx, cy, r); g.fillStyle = BN_PAL.cloud; g.fill();
  const sh = g.createLinearGradient(0, cy, 0, cy + r); sh.addColorStop(0, "rgba(230,232,244,0)"); sh.addColorStop(1, BN_PAL.cloudShade);
  cloudPath(g, cx, cy, r); g.fillStyle = sh; g.fill();
  if (inner) { g.save(); g.beginPath(); g.ellipse(cx, cy, r * 0.8, r * 0.62, 0, 0, Math.PI * 2); g.clip(); inner(g); g.restore(); }
  g.restore();
};
/** draw THE "?" POP: a round sunny badge (radius r) with a bold ink "?", k 0..1 fade (the pop scale is the caller's) */
export const drawQuestion = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2);
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = BN_PAL.hazard; g.fill(); g.lineWidth = Math.max(3, r * 0.1); g.strokeStyle = INK; g.stroke();
  fitText(g, "?", cx, cy, r * 1.3, r * 1.5, INK);
  g.restore();
};
/** draw A TEAR-OFF CALENDAR PAGE in a w x h box centred on (cx, cy): cream paper, a red header bar (no words), two ring holes, "DAY" over a big
 *  ink numeral n (the ONLY words on it: "DAY 1" .. "DAY 8") */
export const drawCalPage = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, n: number) => {
  g.save(); g.lineJoin = "round"; g.lineWidth = Math.max(3, w * 0.035); g.strokeStyle = INK;
  rrect(g, cx - w / 2, cy - h / 2, w, h, w * 0.06); g.fillStyle = BN_PAL.calendar; g.fill(); g.stroke();
  rrect(g, cx - w / 2, cy - h / 2, w, h * 0.2, w * 0.06); g.fillStyle = BN_PAL.calRed; g.fill(); g.stroke();
  for (const dx of [-0.25, 0.25]) { g.beginPath(); g.arc(cx + dx * w, cy - h * 0.4, w * 0.04, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); }
  fitText(g, "DAY", cx, cy - h * 0.06, w * 0.7, h * 0.22, BN_PAL.calInk);
  fitText(g, String(n), cx, cy + h * 0.24, w * 0.8, h * 0.42, BN_PAL.calInk);
  g.restore();
};
/** draw A GAUGE DIAL centred on (cx, cy), radius r: a brass rim, a cream face, a red zone from a0 to a1 (rad, 0 = screen-right, +y down),
 *  12 ticks, an ink needle at angle a, a brass hub; mid = an optional glyph on the face (e.g. "!"), midK 0..1 its bounce scale */
export const drawDial = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, a: number, a0 = -0.6, a1 = 0.1, mid = "", midK = 1) => {
  g.save(); g.lineJoin = "round";
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = BN_PAL.brass; g.fill(); g.lineWidth = Math.max(3, r * 0.05); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.84, 0, Math.PI * 2); g.fillStyle = BN_PAL.gaugeFace; g.fill(); g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.7, a0, a1); g.lineWidth = r * 0.14; g.strokeStyle = BN_PAL.gaugeRed; g.stroke();
  g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.03);
  for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(t) * r * 0.62, cy + Math.sin(t) * r * 0.62); g.lineTo(cx + Math.cos(t) * r * 0.76, cy + Math.sin(t) * r * 0.76); g.stroke(); }
  if (mid) { g.save(); g.translate(cx, cy + r * 0.3); g.scale(midK, midK); fitText(g, mid, 0, 0, r * 0.5, r * 0.5, BN_PAL.gaugeRed); g.restore(); }
  g.save(); g.translate(cx, cy); g.rotate(a); g.beginPath(); g.moveTo(-r * 0.1, r * 0.05); g.lineTo(r * 0.66, 0); g.lineTo(-r * 0.1, -r * 0.05); g.closePath(); g.fillStyle = BN_PAL.needle; g.fill(); g.restore();
  g.beginPath(); g.arc(cx, cy, r * 0.1, 0, Math.PI * 2); g.fillStyle = BN_PAL.brass; g.fill(); g.lineWidth = Math.max(2, r * 0.03); g.strokeStyle = INK; g.stroke();
  g.restore();
};
/** draw A SWEAT DROP (tip up) centred on (cx, cy), height h: light blue, an ink rim, a white glint */
export const drawSweat = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  g.beginPath(); g.moveTo(cx, cy - h / 2); g.quadraticCurveTo(cx + h * 0.42, cy + h * 0.1, cx, cy + h / 2); g.quadraticCurveTo(cx - h * 0.42, cy + h * 0.1, cx, cy - h / 2);
  g.fillStyle = BN_PAL.sweat; g.fill(); g.lineWidth = Math.max(2, h * 0.07); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(cx - h * 0.08, cy + h * 0.12, h * 0.05, h * 0.1, 0.3, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  g.restore();
};
/** draw SPEED LINES: n short soft streaks of length len behind a point (cx, cy) moving in direction dir (rad), spread s px, k 0..1 */
export const drawSpeedLines = (g: CanvasRenderingContext2D, cx: number, cy: number, dir: number, len: number, s: number, k = 1, n = 4) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k) * 0.8; g.lineCap = "round"; g.strokeStyle = "#ffffff"; g.lineWidth = Math.max(3, len * 0.08);
  const bx = -Math.cos(dir), by = -Math.sin(dir), px = -by, py = bx;
  for (let i = 0; i < n; i++) { const o = (i / (n - 1) - 0.5) * s, l = len * (0.6 + 0.4 * hs(i, 7)); g.beginPath(); g.moveTo(cx + px * o + bx * len * 0.3, cy + py * o + by * len * 0.3); g.lineTo(cx + px * o + bx * (len * 0.3 + l), cy + py * o + by * (len * 0.3 + l)); g.stroke(); }
  g.restore();
};
/** draw THE POOF: n round white puffs (filled ~0.9 white, ink rims: no see-through outlines) round (cx, cy), radius r overall, k 0..1 (0 =
 *  small + opaque, 1 = big + gone) */
export const drawPoof = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, n = 5) => {
  if (k <= 0.01 || k >= 0.99) return;
  g.save(); g.lineWidth = Math.max(2, r * 0.05); g.strokeStyle = INK; g.fillStyle = BN_PAL.poof;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.4, d = r * (0.25 + 0.45 * k), q = r * (0.22 + 0.18 * k) * (0.8 + 0.3 * hs(i, 9));
    g.globalAlpha = 0.96 * (1 - k * k);   // cam pass: solid filled puffs (fade late)
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, q, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  g.restore();
};
/** draw THE "?" PUFF: a small white thought puff (glyph cloudPath, ink rim, a soft shade) of radius r with a bold ink "?" inside, k 0..1 fade
 *  (the pop scale is the caller's) */
export const drawPuff = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round";
  const lw = Math.max(3, r * 0.06);
  cloudPath(g, cx, cy, r, 7); g.lineWidth = lw * 2; g.strokeStyle = INK; g.stroke();
  cloudPath(g, cx, cy, r, 7); g.fillStyle = BN_PAL.cloud; g.fill();
  const sh = g.createLinearGradient(0, cy, 0, cy + r); sh.addColorStop(0, "rgba(230,232,244,0)"); sh.addColorStop(1, BN_PAL.cloudShade);
  cloudPath(g, cx, cy, r, 7); g.fillStyle = sh; g.fill();
  fitText(g, "?", cx, cy, r * 1.0, r * 1.15, INK);
  g.restore();
};
/** draw BONK STARS: n little 5-point yellow stars (ink rims) circling (cx, cy) at radius r, phase ph (rad), k 0..1 */
export const drawStars = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, ph: number, k = 1, n = 3) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round"; g.strokeStyle = INK; g.fillStyle = BN_PAL.star;
  for (let i = 0; i < n; i++) {
    const a = ph + (i / n) * Math.PI * 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.4, q = r * 0.32 * (0.85 + 0.3 * hs(i, 11));
    g.beginPath();
    for (let j = 0; j < 10; j++) { const b = (j / 10) * Math.PI * 2 - Math.PI / 2, rr = j % 2 ? q * 0.45 : q; if (j) g.lineTo(x + Math.cos(b) * rr, y + Math.sin(b) * rr); else g.moveTo(x + Math.cos(b) * rr, y + Math.sin(b) * rr); }
    g.closePath(); g.fill(); g.lineWidth = Math.max(2, q * 0.14); g.stroke();
  }
  g.restore();
};
/** draw A ROUND DROPLET (tea: never a stream) centred on (cx, cy), radius r: a round amber drop, an ink rim, a white glint, k 0..1 */
export const drawDroplet = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, col: string = BN_PAL.tea) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2);
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.lineWidth = Math.max(2, r * 0.14); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(cx - r * 0.3, cy - r * 0.32, r * 0.22, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  g.restore();
};
/** draw WOOZY WOBBLE MARKS: n SHORT separate curved ticks (never a long line or a loop: no tube shapes) round a head at (cx, cy), radius r,
 *  phase ph, k 0..1 */
export const drawWobble = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, ph: number, k = 1, n = 3) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = Math.max(3, r * 0.06);
  for (let i = 0; i < n; i++) { const a = ph + (i / n) * Math.PI * 2; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.35, r * 0.18, a, a + 1.2); g.stroke(); }
  g.restore();
};
/** draw A RED MARKER CROSS-OUT (an X) over the w x h box centred on (cx, cy): stroke 1 top-left -> bottom-right (progress s1 0..1), stroke 2
 *  top-right -> bottom-left (s2): fat, round-capped, a slightly hand-drawn wobble, with a thin darker edge */
export const drawCross = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, s1: number, s2: number, col: string = BN_PAL.crossRed) => {
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  const lw = Math.min(w, h) * 0.13;
  const stroke = (x0: number, y0: number, x1: number, y1: number, k: number, seed: number) => {
    if (k < 0.01) return;
    const n = 8; g.beginPath();
    for (let i = 0; i <= n * k; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * 5 + seed) * h * 0.02; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
    g.strokeStyle = "rgba(120,0,10,0.55)"; g.lineWidth = lw * 1.18; g.stroke(); g.strokeStyle = col; g.lineWidth = lw; g.stroke();
  };
  stroke(cx - w * 0.45, cy - h * 0.4, cx + w * 0.45, cy + h * 0.4, cl(s1), 1.3);
  stroke(cx + w * 0.45, cy - h * 0.4, cx - w * 0.45, cy + h * 0.4, cl(s2), 4.1);
  g.restore();
};
/** draw A ROUND PARTY BADGE / ROSETTE of radius r centred on (cx, cy): a scalloped rosette (col), a gold rim (rim), bold white `text` ("30",
 *  "10"), k 0..1 fade (the pop scale is the caller's) */
export const drawBadge = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, r: number, col: string, rim: string = BN_PAL.badgeRim, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round";
  const n = 14; g.beginPath();
  for (let i = 0; i <= n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * 0.9 : r; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
  g.closePath(); g.fillStyle = rim; g.fill(); g.lineWidth = Math.max(3, r * 0.06); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.74, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.stroke();
  g.lineWidth = Math.max(4, r * 0.1); g.strokeStyle = INK; g.font = `900 ${r * 0.8}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.strokeText(text, cx, cy + r * 0.04); g.fillStyle = BN_PAL.badgeText; g.fillText(text, cx, cy + r * 0.04);
  g.restore();
};
/** draw CONFETTI: n round + square bits (party colours, thin ink rims) bursting out from (cx, cy) within radius r and drifting down, k 0..1
 *  progress (fades out over the last third); deterministic per bit */
export const drawConfetti = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, n = 16) => {
  if (k <= 0 || k >= 1) return;
  const cols = [BN_PAL.partyHat, BN_PAL.partyHatB, BN_PAL.badge10, BN_PAL.vest, BN_PAL.badge30];
  g.save(); g.lineWidth = Math.max(1.5, r * 0.012); g.strokeStyle = INK; g.globalAlpha *= cl((1 - k) * 3);
  for (let i = 0; i < n; i++) {
    const a = hs(i, 3) * Math.PI * 2, sp = 0.4 + 0.6 * hs(i, 5), out = 1 - (1 - k) * (1 - k);
    const x = cx + Math.cos(a) * r * sp * out, y = cy + Math.sin(a) * r * sp * out * 0.7 + r * 0.6 * k * k, q = r * 0.05 * (0.7 + 0.6 * hs(i, 7));
    g.fillStyle = cols[i % cols.length];
    g.save(); g.translate(x, y); g.rotate(hs(i, 9) * 6 + k * 8 * (hs(i, 2) - 0.5));
    if (i % 2) { g.beginPath(); g.arc(0, 0, q, 0, Math.PI * 2); g.fill(); g.stroke(); } else { g.fillRect(-q, -q * 0.6, q * 2, q * 1.2); g.strokeRect(-q, -q * 0.6, q * 2, q * 1.2); }
    g.restore();
  }
  g.restore();
};
/** draw A RUBBER STAMP centred on (cx, cy), w x h, tilted rot (rad): a rounded box with a double ink rim in `col` (the stamp red by default),
 *  bold capitals ("A|B" = two lines), a seeded worn-ink speckle (deterministic); k 0..1 fade (the slam scale is the caller's) */
export const drawStamp = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, rot = -0.08, col: string = BN_PAL.stampRed, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.rotate(rot);
  const lw = Math.max(3, h * 0.07);
  g.fillStyle = "rgba(255,250,240,0.9)"; rrect(g, -w / 2, -h / 2, w, h, h * 0.16); g.fill();
  g.strokeStyle = col; g.lineWidth = lw; g.stroke();
  rrect(g, -w / 2 + lw * 1.6, -h / 2 + lw * 1.6, w - lw * 3.2, h - lw * 3.2, h * 0.1); g.lineWidth = lw * 0.5; g.stroke();
  const L = text.split("|");
  L.forEach((t, i) => fitText(g, t, 0, (i - (L.length - 1) / 2) * (h * 0.78 / L.length), w * 0.84, (h * 0.66) / L.length, col));
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((hs(i, 1) - 0.5) * w * 0.95, (hs(i, 2) - 0.5) * h * 0.9, h * 0.012 * (1 + 2 * hs(i, 3)), 0, Math.PI * 2); g.fillStyle = "rgba(0,0,0,0.5)"; g.fill(); }
  g.restore();
};
/** draw THE LOADING SPINNER centred on (cx, cy), ring radius r: n round dots, the bright one at phase ph (0..1 = one turn, clockwise), the
 *  others fading behind it (white dots, ink rims, a soft dark backing disc so it reads over any sky); k 0..1 */
export const drawSpinner = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, ph: number, k = 1, n = 8) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  g.beginPath(); g.arc(cx, cy, r * 1.42, 0, Math.PI * 2); g.fillStyle = "rgba(36,23,38,0.55)"; g.fill();
  const head = Math.floor(ph * n) % n;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2, age = (head - i + n) % n, b = 1 - age / n;
    g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * (0.16 + 0.08 * b), 0, Math.PI * 2);
    g.fillStyle = `rgba(255,255,255,${0.25 + 0.75 * b * b})`; g.fill(); g.lineWidth = Math.max(2, r * 0.05); g.strokeStyle = INK; g.stroke();
  }
  g.restore();
};
/** draw THE "-0.1 s" WATCH BADGE centred on (cx, cy), radius r: a round stopwatch (a crown button on top, a gold rim, a cream face) with bold
 *  `text` across it in ink; k 0..1 fade (the pop scale is the caller's) */
export const drawWatchBadge = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round"; g.lineWidth = Math.max(3, r * 0.07); g.strokeStyle = INK;
  rrect(g, cx - r * 0.16, cy - r * 1.24, r * 0.32, r * 0.22, r * 0.06); g.fillStyle = BN_PAL.badgeRim; g.fill(); g.stroke();
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = BN_PAL.badgeRim; g.fill(); g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.84, 0, Math.PI * 2); g.fillStyle = "#fffaf0"; g.fill(); g.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72); g.lineTo(cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8); g.lineWidth = Math.max(2, r * 0.03); g.stroke(); }
  fitText(g, text, cx, cy, r * 1.4, r * 0.62, INK);
  g.restore();
};
