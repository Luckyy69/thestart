// OWNER: lead. THE SHARED GLYPHS of "Upside Down" (every sparkle, plate, puff, page and dial is drawn by these, so they all match: fx (the
// "?" puff, sparkles, bonk stars, tea droplets, wobble marks, the poof, sweat drops, speed lines), body (the "LENS" + "FLIP" plates, the
// calendar pages, the desk dials), cast (the FOLLOW board), ov_lens):
//   drawSparkle    A GLINT / SPARKLE: a small 4-point star (white or gold, ink edge), k 0..1.
//   drawDot        A ROUND GLOW-DOT: a soft round dot with a bright core (no ink), any colour.
//   drawPlate      A LABEL PLATE / SIGN BOARD: a rounded plate, ink rim, bold capitals, 1 or 2 lines ("LENS", "FLIP", "FOLLOW").
//   drawBubble     A SPEECH BUBBLE: a round-cornered white bubble with an ink rim + a tail, `text` in bold capitals, k 0..1 (none planned).
//   cloudPts / cloudPath  THE CLOUD OUTLINE (n round lobes): the "?" puff and the poof share it.
//   drawThought    A THOUGHT BUBBLE with trailing puffs + an inner picture (none planned; kept for the kit).
//   drawPuff       THE "?" PUFF: a small white puff with a bold ink "?" (BEAN, shots 1 + 4).
//   drawQuestion   A "?" BADGE: a round sunny badge with a bold ink "?".
//   drawCalPage    A TEAR-OFF CALENDAR PAGE: cream, a red header bar, "DAY" over a big numeral ("DAY 1" .. "DAY 8").
//   drawDial       A GAUGE DIAL: a round cream face, a brass rim, a red zone, ticks, an ink needle (Brainy's desk dials).
//   drawSweat      A SWEAT DROP: a light-blue cartoon drop with an ink rim + a white glint.
//   drawSpeedLines SPEED LINES: n short soft streaks behind a moving thing (dir rad), k 0..1.
//   drawTicks      POP / CLICK / CLANK TICKS: n short blunt ticks round a point over an angle range (two drawings), fading with k.
//   drawPoof       THE POOF: 4-6 round white (filled, ~0.9) puffs with ink rims, k 0..1 (grow + fade).
//   drawStars      BONK STARS: little 5-point yellow stars circling a point (the bonk 392).
//   drawDroplet    A ROUND TEA DROPLET (never a stream).
//   drawWobble     WOOZY WOBBLE MARKS: short separate curved ticks round a head (never a long line).
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { UD_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const INK = UD_PAL.ink;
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
export const drawSparkle = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, fill: string = UD_PAL.spark) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.3 : r; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.12); g.stroke();
  g.restore();
};

/** draw A ROUND GLOW-DOT centred on (cx, cy), radius r, k 0..1, colour col: a soft halo + a bright core (no ink: it glows) */
export const drawDot = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, col: string = UD_PAL.sparkGold) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.35, UD_PAL.spark); gr.addColorStop(0.6, col); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
  g.restore();
};

/** draw a LABEL PLATE / SIGN BOARD `text` ("|" splits 2 lines) centred on (cx, cy), w x h px: a rounded plate (bg) with an ink rim + bold
 *  capitals (fg); glow 0..1 = a backlit glow round the letters */
export const drawPlate = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, bg: string = UD_PAL.plate, fg: string = UD_PAL.plateInk, glow = 0) => {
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
export const drawBubble = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, text: string, tail: -1 | 0 | 1 = 1, k = 1, fg: string = UD_PAL.stampRed) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round";
  rrect(g, cx - w / 2, cy - h / 2, w, h, h * 0.4);
  g.fillStyle = UD_PAL.card; g.fill(); g.lineWidth = Math.max(3, h * 0.06); g.strokeStyle = INK; g.stroke();
  if (tail) {
    g.beginPath(); g.moveTo(cx + tail * w * 0.12, cy + h / 2 - g.lineWidth); g.lineTo(cx + tail * w * 0.34, cy + h * 0.82); g.lineTo(cx + tail * w * 0.28, cy + h / 2 - g.lineWidth);
    g.fillStyle = UD_PAL.card; g.fill(); g.stroke();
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
    g.beginPath(); g.arc(x, y, r * q, 0, Math.PI * 2); g.fillStyle = UD_PAL.cloud; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  }
  // ink rim: stroke the lobes, then fill over the inner strokes
  cloudPath(g, cx, cy, r); g.lineWidth = lw * 2; g.strokeStyle = INK; g.stroke();
  cloudPath(g, cx, cy, r); g.fillStyle = UD_PAL.cloud; g.fill();
  const sh = g.createLinearGradient(0, cy, 0, cy + r); sh.addColorStop(0, "rgba(230,232,244,0)"); sh.addColorStop(1, UD_PAL.cloudShade);
  cloudPath(g, cx, cy, r); g.fillStyle = sh; g.fill();
  if (inner) { g.save(); g.beginPath(); g.ellipse(cx, cy, r * 0.8, r * 0.62, 0, 0, Math.PI * 2); g.clip(); inner(g); g.restore(); }
  g.restore();
};
/** draw THE "?" POP: a round sunny badge (radius r) with a bold ink "?", k 0..1 fade (the pop scale is the caller's) */
export const drawQuestion = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2);
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = UD_PAL.hazard; g.fill(); g.lineWidth = Math.max(3, r * 0.1); g.strokeStyle = INK; g.stroke();
  fitText(g, "?", cx, cy, r * 1.3, r * 1.5, INK);
  g.restore();
};
/** draw A TEAR-OFF CALENDAR PAGE in a w x h box centred on (cx, cy): cream paper, a red header bar (no words), two ring holes, "DAY" over a big
 *  ink numeral n (the ONLY words on it: "DAY 1" .. "DAY 8") */
export const drawCalPage = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, n: number) => {
  g.save(); g.lineJoin = "round"; g.lineWidth = Math.max(3, w * 0.035); g.strokeStyle = INK;
  rrect(g, cx - w / 2, cy - h / 2, w, h, w * 0.06); g.fillStyle = UD_PAL.calendar; g.fill(); g.stroke();
  rrect(g, cx - w / 2, cy - h / 2, w, h * 0.2, w * 0.06); g.fillStyle = UD_PAL.calRed; g.fill(); g.stroke();
  for (const dx of [-0.25, 0.25]) { g.beginPath(); g.arc(cx + dx * w, cy - h * 0.4, w * 0.04, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); }
  fitText(g, "DAY", cx, cy - h * 0.06, w * 0.7, h * 0.22, UD_PAL.calInk);
  fitText(g, String(n), cx, cy + h * 0.24, w * 0.8, h * 0.42, UD_PAL.calInk);
  g.restore();
};
/** draw A GAUGE DIAL centred on (cx, cy), radius r: a brass rim, a cream face, a red zone from a0 to a1 (rad, 0 = screen-right, +y down),
 *  12 ticks, an ink needle at angle a, a brass hub; mid = an optional glyph on the face (e.g. "!"), midK 0..1 its bounce scale */
export const drawDial = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, a: number, a0 = -0.6, a1 = 0.1, mid = "", midK = 1) => {
  g.save(); g.lineJoin = "round";
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = UD_PAL.brass; g.fill(); g.lineWidth = Math.max(3, r * 0.05); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.84, 0, Math.PI * 2); g.fillStyle = UD_PAL.gaugeFace; g.fill(); g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.7, a0, a1); g.lineWidth = r * 0.14; g.strokeStyle = UD_PAL.gaugeRed; g.stroke();
  g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.03);
  for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(t) * r * 0.62, cy + Math.sin(t) * r * 0.62); g.lineTo(cx + Math.cos(t) * r * 0.76, cy + Math.sin(t) * r * 0.76); g.stroke(); }
  if (mid) { g.save(); g.translate(cx, cy + r * 0.3); g.scale(midK, midK); fitText(g, mid, 0, 0, r * 0.5, r * 0.5, UD_PAL.gaugeRed); g.restore(); }
  g.save(); g.translate(cx, cy); g.rotate(a); g.beginPath(); g.moveTo(-r * 0.1, r * 0.05); g.lineTo(r * 0.66, 0); g.lineTo(-r * 0.1, -r * 0.05); g.closePath(); g.fillStyle = UD_PAL.needle; g.fill(); g.restore();
  g.beginPath(); g.arc(cx, cy, r * 0.1, 0, Math.PI * 2); g.fillStyle = UD_PAL.brass; g.fill(); g.lineWidth = Math.max(2, r * 0.03); g.strokeStyle = INK; g.stroke();
  g.restore();
};
/** draw A SWEAT DROP (tip up) centred on (cx, cy), height h: light blue, an ink rim, a white glint */
export const drawSweat = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  g.beginPath(); g.moveTo(cx, cy - h / 2); g.quadraticCurveTo(cx + h * 0.42, cy + h * 0.1, cx, cy + h / 2); g.quadraticCurveTo(cx - h * 0.42, cy + h * 0.1, cx, cy - h / 2);
  g.fillStyle = UD_PAL.sweat; g.fill(); g.lineWidth = Math.max(2, h * 0.07); g.strokeStyle = INK; g.stroke();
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
  // (fix B2) FILLED puffs: fully opaque to k 0.6, then fade (fill + rim together); big overlapping circles drawn rims-first then fills so
  // they merge into ONE solid white cloud (no hollow rings, nothing showing through)
  const u = Math.min(1, Math.max(0, (k - 0.55) / 0.45)), al = 1 - u * u * (3 - 2 * u);   // opaque throughout: the puffs SHRINK away (no see-through rims)
  if (al < 0.2) return;
  const P: [number, number, number][] = [[cx, cy, r * (0.36 + 0.12 * k)]];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.4, d = r * (0.28 + 0.12 * k), q = r * (0.3 + 0.1 * k) * (0.85 + 0.25 * hs(i, 9));
    P.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d, q * al]);
  }
  P[0][2] *= al;
  g.save();
  g.lineWidth = Math.max(1.5, r * 0.1 * al); g.strokeStyle = INK;
  for (const [x, y, q] of P) { g.beginPath(); g.arc(x, y, q, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = UD_PAL.poof;
  for (const [x, y, q] of P) { g.beginPath(); g.arc(x, y, q, 0, Math.PI * 2); g.fill(); }
  g.restore();
};
/** draw THE "?" PUFF: a small white thought puff (glyph cloudPath, ink rim, a soft shade) of radius r with a bold ink "?" inside, k 0..1 fade
 *  (the pop scale is the caller's) */
export const drawPuff = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round";
  const lw = Math.max(3, r * 0.06);
  cloudPath(g, cx, cy, r, 7); g.lineWidth = lw * 2; g.strokeStyle = INK; g.stroke();
  cloudPath(g, cx, cy, r, 7); g.fillStyle = UD_PAL.cloud; g.fill();
  const sh = g.createLinearGradient(0, cy, 0, cy + r); sh.addColorStop(0, "rgba(230,232,244,0)"); sh.addColorStop(1, UD_PAL.cloudShade);
  cloudPath(g, cx, cy, r, 7); g.fillStyle = sh; g.fill();
  fitText(g, "?", cx, cy, r * 1.0, r * 1.15, INK);
  g.restore();
};
/** draw BONK STARS: n little 5-point yellow stars (ink rims) circling (cx, cy) at radius r, phase ph (rad), k 0..1 */
export const drawStars = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, ph: number, k = 1, n = 3) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round"; g.strokeStyle = INK; g.fillStyle = UD_PAL.star;
  for (let i = 0; i < n; i++) {
    const a = ph + (i / n) * Math.PI * 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.4, q = r * 0.32 * (0.85 + 0.3 * hs(i, 11));
    g.beginPath();
    for (let j = 0; j < 10; j++) { const b = (j / 10) * Math.PI * 2 - Math.PI / 2, rr = j % 2 ? q * 0.45 : q; if (j) g.lineTo(x + Math.cos(b) * rr, y + Math.sin(b) * rr); else g.moveTo(x + Math.cos(b) * rr, y + Math.sin(b) * rr); }
    g.closePath(); g.fill(); g.lineWidth = Math.max(2, q * 0.14); g.stroke();
  }
  g.restore();
};
/** draw A ROUND DROPLET (tea: never a stream) centred on (cx, cy), radius r: a round amber drop, an ink rim, a white glint, k 0..1 */
export const drawDroplet = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, col: string = UD_PAL.tea) => {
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
