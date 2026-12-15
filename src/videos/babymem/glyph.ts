// OWNER: lead. THE SHARED GLYPHS of "Baby Memory" (every polaroid, plate, bubble, cell and sparkle is drawn by these, so they all match: fx
// (the "?" puff + the static thought bubble, the cake memory bubble, the dream bubble, sparkles, speed lines, pop ticks, the poof), body (the
// AGE boards, "MEMORIES", "MEMORY CENTER", "UNDER CONSTRUCTION", every polaroid on a post / in flight / on a shelf, the brain cells), cast (BEAN's
// baby polaroid + the shrug row's, the FOLLOW board), ov_cloud (cloudPts)):
//   drawSparkle    A GLINT / SPARKLE: a small 4-point star (white or gold, ink edge), k 0..1.
//   drawDot        A ROUND GLOW-DOT: a soft round dot with a bright core (no ink), any colour (confetti, cell glows).
//   drawPlate      A LABEL PLATE / SIGN BOARD: a rounded plate, ink rim, bold capitals, 1 or 2 lines ("AGE 3", "MEMORIES", "MEMORY|CENTER",
//                  "UNDER|CONSTRUCTION", "FOLLOW").
//   drawBubble     A SPEECH BUBBLE: a round-cornered white bubble with an ink rim + a tail, `text` in bold capitals, k 0..1 (none planned).
//   cloudPts / cloudPath  THE CLOUD OUTLINE: one lumpy cloud shape for the "?" puff, the static bubble, the cake bubble, the dream bubble AND
//                  the cloud wipe.
//   drawThought    A THOUGHT / DREAM / MEMORY BUBBLE: the white cloud (ink rim, soft shade) + two tiny trailing puffs toward (tx, ty); `inner`
//                  draws the picture inside (clipped to the cloud).
//   drawQuestion   THE "?" BADGE: a round sunny badge with a bold ink "?" (the "?" puff's centre).
//   drawStatic     TV STATIC + FOG inside a bubble: soft grey snow (seeded by `ph`, changing on 2-frame steps) + a few drifting fog wisps.
//   drawPolaroid   A POLAROID: a white instant-photo frame (thick blank bottom margin, NO writing) w px wide, the square picture drawn by
//                  `pic` ("baby" = baby BEAN in his romper, "wave" = baby BEAN waving (wave -1..1), "cake", "duck", "blocks", "puppy", "fog" =
//                  a blank fogged picture, "blank" = plain white); blank 0..1 wipes the picture to white (a clean squeegee edge from `dir`).
//   drawCake       THE BIRTHDAY CAKE: a round pink cake, white frosting drips (static shapes), three blue candles with flames (flicker).
//   drawStarCell   A NEW BRAIN CELL: a cute glowing 5-point star (kind 0) or sprout star (kind 1: a stem + two round leaves), dot eyes + a
//                  smile, an ink rim, a soft glow; never a strand.
//   drawTicks      POP / CLACK / SQUEAK TICKS: n short blunt ticks round a point over an angle range (two drawings), fading with k.
//   drawSweat      A SWEAT DROP: a light-blue cartoon drop with an ink rim + a white glint.
//   drawSpeedLines SPEED LINES: n short soft streaks behind a moving thing (dir rad), k 0..1.
//   drawPoof       THE POOF: 4-6 round white (filled, ~0.9) puffs with ink rims, k 0..1 (grow + fade).
//   (inherited, unused here: drawBurger, biteOut, drawCalPage, drawDial, drawChomper.)
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { BM_PAL } from "./story";
const SM_PAL = BM_PAL;

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const INK = SM_PAL.ink;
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
export const drawSparkle = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, fill: string = SM_PAL.spark) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.3 : r; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.12); g.stroke();
  g.restore();
};

/** draw A ROUND GLOW-DOT centred on (cx, cy), radius r, k 0..1, colour col: a soft halo + a bright core (no ink: it glows) */
export const drawDot = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, col: string = SM_PAL.sparkGold) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.35, SM_PAL.spark); gr.addColorStop(0.6, col); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
  g.restore();
};

/** draw a LABEL PLATE / SIGN BOARD `text` ("|" splits 2 lines) centred on (cx, cy), w x h px: a rounded plate (bg) with an ink rim + bold
 *  capitals (fg); glow 0..1 = a backlit glow round the letters */
export const drawPlate = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, bg: string = SM_PAL.plate, fg: string = SM_PAL.plateInk, glow = 0) => {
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
export const drawBubble = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, text: string, tail: -1 | 0 | 1 = 1, k = 1, fg: string = SM_PAL.stampRed) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round";
  rrect(g, cx - w / 2, cy - h / 2, w, h, h * 0.4);
  g.fillStyle = SM_PAL.card; g.fill(); g.lineWidth = Math.max(3, h * 0.06); g.strokeStyle = INK; g.stroke();
  if (tail) {
    g.beginPath(); g.moveTo(cx + tail * w * 0.12, cy + h / 2 - g.lineWidth); g.lineTo(cx + tail * w * 0.34, cy + h * 0.82); g.lineTo(cx + tail * w * 0.28, cy + h / 2 - g.lineWidth);
    g.fillStyle = SM_PAL.card; g.fill(); g.stroke();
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
    g.beginPath(); g.arc(x, y, r * q, 0, Math.PI * 2); g.fillStyle = SM_PAL.cloud; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  }
  // ink rim: stroke the lobes, then fill over the inner strokes
  cloudPath(g, cx, cy, r); g.lineWidth = lw * 2; g.strokeStyle = INK; g.stroke();
  cloudPath(g, cx, cy, r); g.fillStyle = SM_PAL.cloud; g.fill();
  const sh = g.createLinearGradient(0, cy, 0, cy + r); sh.addColorStop(0, "rgba(230,232,244,0)"); sh.addColorStop(1, SM_PAL.cloudShade);
  cloudPath(g, cx, cy, r); g.fillStyle = sh; g.fill();
  if (inner) { g.save(); g.beginPath(); g.ellipse(cx, cy, r * 0.8, r * 0.62, 0, 0, Math.PI * 2); g.clip(); inner(g); g.restore(); }
  g.restore();
};
/** draw THE "?" POP: a round sunny badge (radius r) with a bold ink "?", k 0..1 fade (the pop scale is the caller's) */
export const drawQuestion = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2);
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = SM_PAL.hazard; g.fill(); g.lineWidth = Math.max(3, r * 0.1); g.strokeStyle = INK; g.stroke();
  fitText(g, "?", cx, cy, r * 1.3, r * 1.5, INK);
  g.restore();
};
/** A BITE NOTCH: erase a scalloped cartoon bite (3 overlapping circles, radius r) centred on (x, y) (destination-out). k 0..1 grows it in */
export const biteOut = (g: CanvasRenderingContext2D, x: number, y: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000";
  for (const [dx, dy] of [[-0.55, 0.15], [0, -0.1], [0.55, 0.15]]) { g.beginPath(); g.arc(x + dx * r, y + dy * r, r * 0.55 * k, 0, Math.PI * 2); g.fill(); }
  g.restore();
};
/** draw THE BURGER centred on (cx, cy), w px wide (h ~0.8 w): sesame top bun, lettuce frill, tomato, cheese (static corners), patty,
 *  bottom bun; `bites` round bite marks out of its top-right (BEAN's burger: 1, toward the lens); fizz 0..1 (the dropped burger melting: its
 *  outline breaks into round bubbles + it fades) */
export const drawBurger = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, bites = 0, fizz = 0) => {
  const h = w * 0.8, x0 = cx - w / 2, y0 = cy - h / 2, lw = Math.max(3, w * 0.03);
  g.save(); g.globalAlpha *= 1 - 0.85 * cl(fizz); g.lineJoin = "round"; g.lineWidth = lw; g.strokeStyle = INK;
  const layer = (y: number, hh: number, col: string, r: number, inset = 0) => { rrect(g, x0 + inset, y, w - 2 * inset, hh, r); g.fillStyle = col; g.fill(); g.stroke(); };
  layer(y0 + h * 0.76, h * 0.2, SM_PAL.bun, h * 0.08, w * 0.04);                                   // bottom bun
  layer(y0 + h * 0.58, h * 0.2, SM_PAL.patty, h * 0.09, w * 0.02);                                 // patty
  g.beginPath(); g.moveTo(x0 + w * 0.02, y0 + h * 0.56); g.lineTo(x0 + w * 0.98, y0 + h * 0.56); g.lineTo(x0 + w * 0.86, y0 + h * 0.68); g.lineTo(x0 + w * 0.14, y0 + h * 0.68); g.closePath();
  g.fillStyle = SM_PAL.cheese; g.fill(); g.stroke();                                                 // cheese (static corners)
  layer(y0 + h * 0.48, h * 0.1, SM_PAL.tomato, h * 0.05, w * 0.05);                                // tomato
  g.beginPath(); for (let i = 0; i <= 10; i++) { const x = x0 + (i / 10) * w, y = y0 + h * 0.47 + (i % 2 ? h * 0.05 : 0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }
  g.lineTo(x0 + w, y0 + h * 0.4); g.lineTo(x0, y0 + h * 0.4); g.closePath(); g.fillStyle = SM_PAL.lettuce; g.fill(); g.stroke();   // lettuce frill
  g.beginPath(); g.moveTo(x0, y0 + h * 0.42); g.quadraticCurveTo(x0, y0, cx, y0); g.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + h * 0.42); g.closePath();
  g.fillStyle = SM_PAL.bun; g.fill(); g.stroke();                                                    // top bun
  for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(x0 + w * (0.2 + 0.6 * hs(i, 1)), y0 + h * (0.1 + 0.2 * hs(i, 2)), w * 0.02, w * 0.012, hs(i, 3) * 3, 0, Math.PI * 2); g.fillStyle = SM_PAL.sesame; g.fill(); }
  for (let b = 0; b < bites; b++) biteOut(g, x0 + w * (0.9 - b * 0.18), y0 + h * 0.1, w * 0.2);
  g.restore();
  if (fizz > 0.02) for (let i = 0; i < 9; i++) { const a = hs(i, 5) * Math.PI * 2, d = w * (0.3 + 0.35 * fizz); drawDot(g, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.7 - fizz * h * 0.3, w * 0.07, cl(fizz * 2) * (1 - fizz * 0.5), SM_PAL.acidHi); }
};
/** draw A CALENDAR PAGE in a w x h box centred on (cx, cy): white paper, a red header bar (NO words), two ring holes, a big ink numeral n */
export const drawCalPage = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, n: number) => {
  g.save(); g.lineJoin = "round"; g.lineWidth = Math.max(3, w * 0.035); g.strokeStyle = INK;
  rrect(g, cx - w / 2, cy - h / 2, w, h, w * 0.06); g.fillStyle = SM_PAL.calendar; g.fill(); g.stroke();
  rrect(g, cx - w / 2, cy - h / 2, w, h * 0.24, w * 0.06); g.fillStyle = SM_PAL.calRed; g.fill(); g.stroke();
  for (const dx of [-0.25, 0.25]) { g.beginPath(); g.arc(cx + dx * w, cy - h * 0.38, w * 0.04, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); }
  fitText(g, String(n), cx, cy + h * 0.12, w * 0.8, h * 0.6, SM_PAL.calInk);
  g.restore();
};
/** draw A GAUGE DIAL centred on (cx, cy), radius r: a brass rim, a cream face, a red zone from a0 to a1 (rad, 0 = screen-right, +y down),
 *  12 ticks, an ink needle at angle a, a brass hub; mid = an optional glyph on the face (e.g. "!"), midK 0..1 its bounce scale */
export const drawDial = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, a: number, a0 = -0.6, a1 = 0.1, mid = "", midK = 1) => {
  g.save(); g.lineJoin = "round";
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = SM_PAL.brass; g.fill(); g.lineWidth = Math.max(3, r * 0.05); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.84, 0, Math.PI * 2); g.fillStyle = SM_PAL.gaugeFace; g.fill(); g.stroke();
  g.beginPath(); g.arc(cx, cy, r * 0.7, a0, a1); g.lineWidth = r * 0.14; g.strokeStyle = SM_PAL.gaugeRed; g.stroke();
  g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.03);
  for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(t) * r * 0.62, cy + Math.sin(t) * r * 0.62); g.lineTo(cx + Math.cos(t) * r * 0.76, cy + Math.sin(t) * r * 0.76); g.stroke(); }
  if (mid) { g.save(); g.translate(cx, cy + r * 0.3); g.scale(midK, midK); fitText(g, mid, 0, 0, r * 0.5, r * 0.5, SM_PAL.gaugeRed); g.restore(); }
  g.save(); g.translate(cx, cy); g.rotate(a); g.beginPath(); g.moveTo(-r * 0.1, r * 0.05); g.lineTo(r * 0.66, 0); g.lineTo(-r * 0.1, -r * 0.05); g.closePath(); g.fillStyle = SM_PAL.needle; g.fill(); g.restore();
  g.beginPath(); g.arc(cx, cy, r * 0.1, 0, Math.PI * 2); g.fillStyle = SM_PAL.brass; g.fill(); g.lineWidth = Math.max(2, r * 0.03); g.strokeStyle = INK; g.stroke();
  g.restore();
};
/** draw A CHOMPER BUBBLE centred on (cx, cy), radius r: a round lime bubble with an ink rim + a white glint, two dot eyes, a tiny toothy grin
 *  (chomp 0..1 opens it: a dark mouth with two little white teeth, NO tongue), k 0..1 fade */
export const drawChomper = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, chomp = 0) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2);
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = SM_PAL.chomper; g.fill(); g.lineWidth = Math.max(2, r * 0.08); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(cx - r * 0.35, cy - r * 0.4, r * 0.16, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  for (const sx of [-1, 1]) { g.beginPath(); g.arc(cx + sx * r * 0.28, cy - r * 0.08, r * 0.1, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); }
  const mh = r * (0.08 + 0.3 * cl(chomp));
  g.beginPath(); g.ellipse(cx, cy + r * 0.35, r * 0.34, mh, 0, 0, Math.PI * 2); g.fillStyle = SM_PAL.mouthDk; g.fill(); g.stroke();
  if (chomp > 0.2) for (const sx of [-1, 1]) { g.fillStyle = "#ffffff"; g.fillRect(cx + sx * r * 0.12 - r * 0.07, cy + r * 0.35 - mh, r * 0.14, mh * 0.6); }
  g.restore();
};
/** draw A SWEAT DROP (tip up) centred on (cx, cy), height h: light blue, an ink rim, a white glint */
export const drawSweat = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  g.beginPath(); g.moveTo(cx, cy - h / 2); g.quadraticCurveTo(cx + h * 0.42, cy + h * 0.1, cx, cy + h / 2); g.quadraticCurveTo(cx - h * 0.42, cy + h * 0.1, cx, cy - h / 2);
  g.fillStyle = SM_PAL.sweat; g.fill(); g.lineWidth = Math.max(2, h * 0.07); g.strokeStyle = INK; g.stroke();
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
  g.save(); g.lineWidth = Math.max(2, r * 0.05); g.strokeStyle = INK; g.fillStyle = SM_PAL.poof;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.4, d = r * (0.25 + 0.45 * k), q = r * (0.22 + 0.18 * k) * (0.8 + 0.3 * hs(i, 9));
    g.globalAlpha = 0.92 * (1 - k * k);   // cam pass: stays FILLED (never reads as hollow rings) until it fades late
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, q, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  g.restore();
};

/** draw TV STATIC + FOG inside the current clip (a bubble), centred on (cx, cy), radius r: soft grey snow seeded by ph (the caller steps ph
 *  on 2-frame steps: never a per-frame strobe) + 3 soft fog wisps; k 0..1 */
export const drawStatic = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, ph: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  g.fillStyle = BM_PAL.static; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const n = 220, s = Math.max(2, r * 0.05);
  for (let i = 0; i < n; i++) { const x = cx - r + 2 * r * hs(i, ph), y = cy - r + 2 * r * hs(i + 500, ph + 1); g.fillStyle = hs(i, ph + 2) < 0.5 ? BM_PAL.staticDk : BM_PAL.staticHi; g.fillRect(x, y, s, s * 0.7); }
  for (let j = 0; j < 3; j++) {
    const x = cx + r * (-0.5 + 0.5 * j) + r * 0.15 * Math.sin(ph * 0.05 + j), y = cy + r * (0.2 - 0.25 * j);
    const gr = g.createRadialGradient(x, y, 0, x, y, r * 0.6); gr.addColorStop(0, "rgba(250,248,255,0.85)"); gr.addColorStop(1, "rgba(250,248,255,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 0.6, 0, Math.PI * 2); g.fill();
  }
  g.restore();
};
/** draw THE BIRTHDAY CAKE centred on (cx, cy), w px wide: a round pink cake, white frosting drips (static), three blue candles + flames
 *  (flicker = frames: a gentle flame wobble) */
export const drawCake = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, flicker = 0) => {
  const h = w * 0.55, lw = Math.max(2, w * 0.03);
  g.save(); g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = "round";
  rrect(g, cx - w / 2, cy - h * 0.2, w, h * 0.7, w * 0.08); g.fillStyle = BM_PAL.cake; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(cx - w / 2, cy - h * 0.2);
  for (let i = 0; i <= 6; i++) { const x = cx - w / 2 + (i / 6) * w; g.lineTo(x, cy - h * 0.2 + (i % 2 ? h * 0.18 : h * 0.06)); }
  g.lineTo(cx + w / 2, cy - h * 0.32); g.lineTo(cx - w / 2, cy - h * 0.32); g.closePath(); g.fillStyle = BM_PAL.frosting; g.fill(); g.stroke();
  for (let c = -1; c <= 1; c++) {
    const x = cx + c * w * 0.25; rrect(g, x - w * 0.035, cy - h * 0.62, w * 0.07, h * 0.3, w * 0.02); g.fillStyle = BM_PAL.candle; g.fill(); g.stroke();
    const fw = 1 + 0.12 * Math.sin(flicker * 0.5 + c * 2);
    g.beginPath(); g.ellipse(x, cy - h * 0.74, w * 0.035 * fw, w * 0.07, 0, 0, Math.PI * 2); g.fillStyle = BM_PAL.flame; g.fill(); g.stroke();
  }
  g.restore();
};
/** draw A NEW BRAIN CELL centred on (cx, cy), radius r: kind 0 = a cute 5-point star with rounded points, kind 1 = a sprout star (the star
 *  on a short stem with two round leaves); col = its colour; dot eyes + a small smile; a soft glow behind; k 0..1. Never a strand. */
export const drawStarCell = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, col: string, kind = 0, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.1);
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r * 1.6); gr.addColorStop(0, "rgba(255,250,220,0.7)"); gr.addColorStop(1, "rgba(255,250,220,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r * 1.6, 0, Math.PI * 2); g.fill();
  const sy = kind ? cy - r * 0.35 : cy, sr = kind ? r * 0.75 : r;
  if (kind) {
    g.fillStyle = BM_PAL.lettuce; g.beginPath(); g.ellipse(cx - r * 0.32, cy + r * 0.62, r * 0.28, r * 0.16, -0.5, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(cx + r * 0.32, cy + r * 0.62, r * 0.28, r * 0.16, 0.5, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = BM_PAL.lawnDk; g.fillRect(cx - r * 0.06, sy + sr * 0.5, r * 0.12, r * 0.6);
  }
  g.beginPath();
  for (let j = 0; j < 10; j++) { const a = (j / 10) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? sr * 0.5 : sr; const x = cx + Math.cos(a) * q, y = sy + Math.sin(a) * q; if (j) g.lineTo(x, y); else g.moveTo(x, y); }
  g.closePath(); g.fillStyle = col; g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(cx - sr * 0.18, sy - sr * 0.02, sr * 0.07, 0, Math.PI * 2); g.arc(cx + sr * 0.18, sy - sr * 0.02, sr * 0.07, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(cx, sy + sr * 0.08, sr * 0.14, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.restore();
};
/** draw A POLAROID centred on (cx, cy), w px wide (h = 1.2 w): a white frame (a thick blank bottom margin, NO writing), an ink rim, the
 *  square picture by `pic` ("baby", "wave" (wave = the waving arm's swing -1..1), "cake", "duck", "blocks", "puppy", "fog", "blank");
 *  blank 0..1 wipes the picture to plain white (a clean edge sweeping from dir -1 = right->left / 1 = left->right). LEAD PLACEHOLDER pictures:
 *  agent c draws the final baby / wave pictures (cast), agent b the rest (body); keep this frame. */
export const drawPolaroid = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, pic: string, wave = 0, blank = 0, dir = 1) => {
  const h = w * 1.2, m = w * 0.07, ps = w - 2 * m, px0 = cx - ps / 2, py0 = cy - h / 2 + m;
  g.save(); g.lineJoin = "round";
  rrect(g, cx - w / 2, cy - h / 2, w, h, w * 0.03); g.fillStyle = BM_PAL.polaroid; g.fill(); g.lineWidth = Math.max(2, w * 0.025); g.strokeStyle = INK; g.stroke();
  g.save(); g.beginPath(); g.rect(px0, py0, ps, ps); g.clip();
  g.fillStyle = pic === "fog" ? BM_PAL.fogged : pic === "blank" ? BM_PAL.blank : BM_PAL.photoBg; g.fillRect(px0, py0, ps, ps);
  const c = { x: cx, y: py0 + ps * 0.55 };
  if (pic === "baby" || pic === "wave") {
    g.fillStyle = BM_PAL.romper; g.beginPath(); g.ellipse(c.x, c.y + ps * 0.28, ps * 0.24, ps * 0.22, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = BM_PAL.skin; g.beginPath(); g.arc(c.x, c.y - ps * 0.06, ps * 0.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = INK; g.beginPath(); g.arc(c.x - ps * 0.07, c.y - ps * 0.08, ps * 0.025, 0, Math.PI * 2); g.arc(c.x + ps * 0.07, c.y - ps * 0.08, ps * 0.025, 0, Math.PI * 2); g.fill();
    g.fillStyle = BM_PAL.tomato; g.beginPath(); g.arc(c.x, c.y - ps * 0.02, ps * 0.03, 0, Math.PI * 2); g.fill();
    if (pic === "wave") { g.fillStyle = BM_PAL.romper; g.beginPath(); g.ellipse(c.x + ps * 0.26, c.y + ps * 0.05, ps * 0.05, ps * 0.12, 0.4 * wave, 0, Math.PI * 2); g.fill(); }
  } else if (pic === "cake") drawCake(g, c.x, c.y + ps * 0.08, ps * 0.6, 0);
  else if (pic === "duck") { g.fillStyle = BM_PAL.duck; g.beginPath(); g.ellipse(c.x, c.y + ps * 0.12, ps * 0.26, ps * 0.16, 0, 0, Math.PI * 2); g.arc(c.x + ps * 0.12, c.y - ps * 0.08, ps * 0.12, 0, Math.PI * 2); g.fill(); }
  else if (pic === "blocks") { [BM_PAL.blockA, BM_PAL.blockB, BM_PAL.blockC].forEach((col, i) => { g.fillStyle = col; g.fillRect(c.x - ps * 0.12, c.y + ps * 0.3 - (i + 1) * ps * 0.2, ps * 0.24, ps * 0.2); }); }
  else if (pic === "puppy") { g.fillStyle = BM_PAL.puppy; g.beginPath(); g.arc(c.x, c.y, ps * 0.22, 0, Math.PI * 2); g.fill(); g.fillStyle = BM_PAL.puppyEar; g.beginPath(); g.ellipse(c.x - ps * 0.2, c.y - ps * 0.05, ps * 0.07, ps * 0.13, 0.3, 0, Math.PI * 2); g.ellipse(c.x + ps * 0.2, c.y - ps * 0.05, ps * 0.07, ps * 0.13, -0.3, 0, Math.PI * 2); g.fill(); }
  if (blank > 0.001) { const bw = ps * cl(blank); g.fillStyle = BM_PAL.blank; g.fillRect(dir > 0 ? px0 : px0 + ps - bw, py0, bw, ps); }
  g.restore();
  g.lineWidth = Math.max(1.5, w * 0.015); g.strokeStyle = INK; g.strokeRect(px0, py0, ps, ps);
  g.restore();
};
