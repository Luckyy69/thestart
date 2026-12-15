// OWNER: lead. THE SHARED GLYPHS of "Someone Staring" (every tingle, zap, stamp, plate and sparkle is drawn by these, so they all match: fx
// (the neck tingle, the zap, the sweat, the glint, the slam ticks, the speed ticks, the coo puffs), body (the "?" on the dial, the "AT ME!"
// sector + bar plates, the "WRONG" stamp: drawQuestion / drawPlate / drawStamp), cast (the guard's "NEVER MISS / A STARE" sign: drawPlate)):
//   drawTingle     THE NECK TINGLE: short, BLUNT ZIGZAG ticks (3 zigs each, a thick ink edge + an electric-cyan core) fanning out from the side /
//                  back of a neck + 3 short standing HAIRS, jittering between TWO drawings (d 0 / 1): never long, never wavy / worm-like.
//   drawZap        THE ZAP: one short jagged spark (4 kinks, cyan-white with an ink edge) + a small star burst at its tip, k 0..1.
//   drawQuestion   THE "?": a big bold rounded question mark (ink outline, dial-yellow fill) on the dial face.
//   drawStamp      THE STAMP IMPRINT: bold red capitals in a rounded double-ruled frame, a slightly rough "inked" edge (seeded), rotated.
//   drawPlate      A LABEL PLATE / SIGN BOARD: a cream rounded plate, ink rim, bold capitals, 1 or 2 lines ("AT ME!", "NEVER MISS|A STARE").
//   drawSparkle    A GLINT: a small 4-point star (white, ink edge), k 0..1.
//   drawTicks      SLAM / SPEED TICKS: n short blunt burst ticks round a point over an angle range (two drawings), fading with k.
//   drawSweat      A SWEAT DROP: a pale-blue round drop with an ink edge + a highlight.
//   drawCoo        THE PIGEON's COO: two small round puff circles drifting up (no letters), k 0..1.
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { ST_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const cl = (x: number) => Math.max(0, Math.min(1, x));
const rrect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

/** draw THE NECK TINGLE from a neck point (cx, cy): n blunt zigzag ticks fanning out over the angle range [a0, a1] (rad, 0 = screen-right,
 *  +y down; e.g. screen-left of the neck: [PI * 0.75, PI * 1.25]), starting r0 px from the point, each `len` px long; k 0..1 strength
 *  (alpha + length); d 0 / 1 the two jitter drawings; hairs 0..1 = three short standing hairs above the fan (they spring up on the zap). */
export const drawTingle = (g: CanvasRenderingContext2D, cx: number, cy: number, r0: number, len: number, k: number, d: number, a0 = Math.PI * 0.75, a1 = Math.PI * 1.25, n = 4, hairs = 0) => {
  const a = cl(k);
  if (a < 0.02) return;
  g.save(); g.globalAlpha *= Math.min(1, a * 1.4); g.lineJoin = "round"; g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const ang = a0 + ((i + 0.5) / n) * (a1 - a0) + (hs(i, d) - 0.5) * 0.15;
    const L = len * (0.6 + 0.4 * a) * (0.85 + 0.3 * hs(i, 7 + d)), s0 = r0 * (1 + 0.08 * hs(i, 3 + d)), amp = L * 0.17;
    const ux = Math.cos(ang), uy = Math.sin(ang), px = -uy, py = ux;
    const pts: [number, number][] = [];
    for (let j = 0; j <= 4; j++) { const s = s0 + (L * j) / 4, o = j === 0 || j === 4 ? 0 : (j % 2 ? 1 : -1) * amp * (d ? -1 : 1); pts.push([cx + ux * s + px * o, cy + uy * s + py * o]); }
    const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); };
    path(); g.strokeStyle = ST_PAL.ink; g.lineWidth = Math.max(3, len * 0.2); g.stroke();
    path(); g.strokeStyle = ST_PAL.tingle; g.lineWidth = Math.max(1.5, len * 0.1); g.stroke();
  }
  const h = cl(hairs);
  if (h > 0.02) {
    for (let i = 0; i < 3; i++) {
      const x = cx + (i - 1) * len * 0.22, hl = len * (0.35 + 0.45 * h) * (0.8 + 0.3 * hs(i, 11)), lean = (i - 1) * 0.25 + (d ? 0.06 : -0.06);
      g.beginPath(); g.moveTo(x, cy - r0 * 0.4); g.quadraticCurveTo(x + lean * hl * 0.3, cy - r0 * 0.4 - hl * 0.6, x + lean * hl, cy - r0 * 0.4 - hl);
      g.strokeStyle = ST_PAL.ink; g.lineWidth = Math.max(2, len * 0.07); g.stroke();
    }
  }
  g.restore();
};

/** draw THE ZAP: a short jagged spark from (x0, y0) to (x1, y1) (4 kinks, seeded by `seed`), k 0..1 alpha, + a star burst at the tip */
export const drawZap = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, k: number, seed = 0) => {
  if (k < 0.02) return;
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L;
  const pts: [number, number][] = [[x0, y0]];
  for (let j = 1; j < 5; j++) { const o = (j % 2 ? 1 : -1) * L * (0.08 + 0.06 * hs(j, seed)); pts.push([x0 + (dx * j) / 5 + px * o, y0 + (dy * j) / 5 + py * o]); }
  pts.push([x1, y1]);
  g.save(); g.globalAlpha *= cl(k); g.lineJoin = "round"; g.lineCap = "round";
  const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); };
  path(); g.strokeStyle = ST_PAL.ink; g.lineWidth = Math.max(4, L * 0.09); g.stroke();
  path(); g.strokeStyle = ST_PAL.tingle; g.lineWidth = Math.max(2.5, L * 0.055); g.stroke();
  path(); g.strokeStyle = ST_PAL.zap; g.lineWidth = Math.max(1, L * 0.02); g.stroke();
  g.restore();
  drawSparkle(g, x1, y1, L * 0.22, k);
};

/** draw THE "?" centred on (cx, cy), `h` px tall, k 0..1 alpha (the pop scale is the caller's: dialAt.q / settleAt) */
export const drawQuestion = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, k = 1, fill: string = ST_PAL.dialQ) => {
  if (k < 0.01) return;
  g.save(); g.globalAlpha *= cl(k);
  g.font = `900 ${h}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = h * 0.16; g.strokeStyle = ST_PAL.ink; g.strokeText("?", cx, cy + h * 0.04);
  g.fillStyle = fill; g.fillText("?", cx, cy + h * 0.04);
  g.restore();
};

/** draw a STAMP IMPRINT `text` centred on (cx, cy), `w` px wide (height 0.36 w), rotated `rot` rad, k its slam scale (stampAt), alpha */
export const drawStamp = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, rot = -0.12, k = 1, alpha = 0.92) => {
  if (k < 0.01) return;
  const h = w * 0.36;
  g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(k, k); g.globalAlpha *= alpha;
  g.strokeStyle = ST_PAL.stamp; g.fillStyle = ST_PAL.stamp;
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

/** draw a LABEL PLATE / SIGN BOARD `text` ("|" splits 2 lines) centred on (cx, cy), w x h px: a rounded plate (bg) with an ink rim + bold
 *  capitals (fg); glow 0..1 = a warm backlit glow round the letters (lit plates) */
export const drawPlate = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, bg: string = ST_PAL.plate, fg: string = ST_PAL.plateInk, glow = 0) => {
  g.save();
  rrect(g, cx - w / 2, cy - h / 2, w, h, Math.min(w, h) * 0.22); g.fillStyle = bg; g.fill(); g.lineWidth = Math.max(2, Math.min(w, h) * 0.07); g.strokeStyle = ST_PAL.ink; g.stroke();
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

/** draw A GLINT: a 4-point star centred on (cx, cy), radius r, k 0..1 */
export const drawSparkle = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.3 : r; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = "#ffffff"; g.fill(); g.strokeStyle = ST_PAL.ink; g.lineWidth = Math.max(2, r * 0.12); g.stroke();
  g.restore();
};

/** draw n short blunt TICKS round (cx, cy) over the angle range [a0, a1] (rad, 0 = screen-right, +y down), from radius r0 to r0 + len
 *  (two drawings d 0 / 1), k 0..1 strength. Slam ticks: a fan above a button; speed ticks: a narrow fan behind a spinning head. */
export const drawTicks = (g: CanvasRenderingContext2D, cx: number, cy: number, r0: number, len: number, k: number, d = 0, a0 = -Math.PI * 0.85, a1 = -Math.PI * 0.15, n = 5) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineCap = "round"; g.strokeStyle = ST_PAL.ink; g.lineWidth = Math.max(3, len * 0.22);
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0) + (d ? 0.06 : -0.06), q0 = r0 * (1 + 0.15 * (1 - k)), q1 = q0 + len * (0.7 + 0.3 * hs(i, d));
    g.beginPath(); g.moveTo(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0); g.lineTo(cx + Math.cos(a) * q1, cy + Math.sin(a) * q1); g.stroke();
  }
  g.restore();
};

/** draw A SWEAT DROP centred on (cx, cy), `h` px tall (pointing up), k 0..1 alpha */
export const drawSweat = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const r = h * 0.32;
  g.beginPath(); g.moveTo(cx, cy - h / 2); g.quadraticCurveTo(cx + r * 1.1, cy - h * 0.05, cx + r, cy + h / 2 - r); g.arc(cx, cy + h / 2 - r, r, 0, Math.PI); g.quadraticCurveTo(cx - r * 1.1, cy - h * 0.05, cx, cy - h / 2); g.closePath();
  g.fillStyle = ST_PAL.sweatDrop; g.fill(); g.lineWidth = Math.max(2, h * 0.07); g.strokeStyle = ST_PAL.ink; g.stroke();
  g.beginPath(); g.arc(cx - r * 0.35, cy + h / 2 - r * 1.25, r * 0.22, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  g.restore();
};

/** draw THE COO: two small round puffs rising from (cx, cy) up-right, `h` px overall, k 0..1 (0 = just out of the beak, 1 = risen + faded) */
export const drawCoo = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, k: number) => {
  if (k <= 0.01 || k >= 0.99) return;
  g.save(); g.lineWidth = Math.max(2, h * 0.04); g.strokeStyle = ST_PAL.ink; g.fillStyle = "#ffffff";
  for (let i = 0; i < 2; i++) {
    const u = cl(k * 1.2 - i * 0.2), r = h * (0.12 + 0.1 * u) * (1 - 0.3 * i);
    g.globalAlpha = Math.sin(Math.PI * u);
    g.beginPath(); g.arc(cx + h * 0.35 * u + i * h * 0.18, cy - h * 0.6 * u - i * h * 0.1, r, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  g.restore();
};
