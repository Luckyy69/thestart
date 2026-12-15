// OWNER: lead. THE SHARED GLYPHS of "Song Chills" (every shiver, bump, coin, star, note, plate and confetti bit is drawn by these, so they all
// match: fx (the shiver zigzags, the goosebumps, the flying coins, the food glow sparkles, the confetti, the poof), body (the "DOPAMINE"
// marquee + the "BEST PART" label + the "BEFORE!" arrow sign: drawPlate / drawArrowSign; the coins in the tray: drawCoin), cast (Brainy's
// music note: drawNote; the medal: drawCoin)):
//   drawShiver     THE SHIVER: short, BLUNT ZIGZAG ticks (3 zigs each, a thick ink edge + an icy-cyan core) fanning out from a point (the side of
//                  his body / neck / arm), jittering between TWO drawings (d 0 / 1): never long, never wavy / worm-like.
//   drawBumps      THE GOOSEBUMPS: small ROUND skin bumps (a highlight dot + a soft lower shadow, seeded positions) inside an ellipse, k 0..1
//                  (count + size), + optional tiny shiver ticks at the ends. Never hair, never a close-up of skin texture.
//   drawCoin       A DOPAMINE COIN: a round golden coin with a rim, an embossed 5-point star and a highlight; `spin` 0..1 squashes it (a turning
//                  coin), never a drop / liquid.
//   drawSparkle    A GLINT / STAR: a small 4-point star (white or gold, ink edge), k 0..1.
//   drawNote       A MUSIC NOTE: a fat cartoon eighth note (round head, short stem, one flag), ink outline, fill colour, glow 0..1 (gold aura).
//   drawPlate      A LABEL PLATE / SIGN BOARD / MARQUEE: a rounded plate, ink rim, bold capitals, 1 or 2 lines ("DOPAMINE", "BEST PART").
//   drawArrowSign  THE "BEFORE!" ARROW: a fat rounded arrow board pointing RIGHT (or left), red with white capitals, ink rim.
//   drawTicks      PRESS / SPEED / POP TICKS: n short blunt burst ticks round a point over an angle range (two drawings), fading with k.
//   drawConfetti   CONFETTI: round dots + short flat paper bits (seeded) bursting from a point over k 0..1 (spread + fall), never streamers.
//   drawPoof       THE POOF: 4-6 round white puff circles with ink rims, k 0..1 (grow + fade).
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { CH_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const cl = (x: number) => Math.max(0, Math.min(1, x));
const rrect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

/** draw THE SHIVER from a point (cx, cy): n blunt zigzag ticks fanning out over the angle range [a0, a1] (rad, 0 = screen-right, +y down;
 *  e.g. out of his left side: [-PI * 0.25, PI * 0.25]), starting r0 px from the point, each `len` px long; k 0..1 strength (alpha + length);
 *  d 0 / 1 the two jitter drawings. */
export const drawShiver = (g: CanvasRenderingContext2D, cx: number, cy: number, r0: number, len: number, k: number, d: number, a0 = -Math.PI * 0.25, a1 = Math.PI * 0.25, n = 3) => {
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
    path(); g.strokeStyle = CH_PAL.ink; g.lineWidth = Math.max(3, len * 0.2); g.stroke();
    path(); g.strokeStyle = CH_PAL.shiver; g.lineWidth = Math.max(1.5, len * 0.1); g.stroke();
  }
  g.restore();
};

/** draw THE GOOSEBUMPS inside the ellipse (cx, cy, rx, ry) rotated `rot`: up to n small round bumps (radius r px), k 0..1 (how many show +
 *  their size: they POP from 0); seed fixes the layout (same seed = same bumps every frame). ticks 0..1 adds tiny shiver ticks at the
 *  ellipse's ends. */
export const drawBumps = (g: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, r: number, k: number, n = 14, seed = 0, rot = 0, ticks = 0) => {
  const a = cl(k);
  if (a < 0.02) return;
  g.save(); g.translate(cx, cy); g.rotate(rot);
  for (let i = 0; i < n; i++) {
    const show = cl(a * 1.6 - (i / n) * 0.6);
    if (show < 0.02) continue;
    const ang = hs(i, seed) * Math.PI * 2, rad = Math.sqrt(hs(i, seed + 1)), x = Math.cos(ang) * rad * rx, y = Math.sin(ang) * rad * ry, q = r * (0.75 + 0.4 * hs(i, seed + 2)) * show;
    g.beginPath(); g.arc(x, y + q * 0.35, q, 0, Math.PI * 2); g.fillStyle = CH_PAL.bumpDk; g.globalAlpha = 0.55; g.fill();
    g.beginPath(); g.arc(x, y, q, 0, Math.PI * 2); g.fillStyle = CH_PAL.bump; g.globalAlpha = 1; g.fill();
    g.lineWidth = Math.max(1, q * 0.22); g.strokeStyle = CH_PAL.skinDk; g.stroke();
    g.beginPath(); g.arc(x - q * 0.3, y - q * 0.3, q * 0.32, 0, Math.PI * 2); g.fillStyle = CH_PAL.bumpHi; g.fill();
  }
  g.restore();
  if (ticks > 0.02) {
    const c = Math.cos(rot), s = Math.sin(rot);
    for (const sd of [-1, 1]) drawShiver(g, cx + sd * c * rx * 1.05, cy + sd * s * rx * 1.05, r * 0.6, r * 3.2, ticks, sd > 0 ? 1 : 0, sd > 0 ? rot - 0.5 : rot + Math.PI - 0.5, sd > 0 ? rot + 0.5 : rot + Math.PI + 0.5, 2);
  }
};

/** draw A DOPAMINE COIN centred on (cx, cy), radius r, spin 0..1 (0 = face-on, 1 = edge-on: the x squash), k 0..1 alpha */
export const drawCoin = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, spin = 0, k = 1) => {
  if (k < 0.02) return;
  const sx = Math.max(0.12, Math.abs(Math.cos(cl(spin) * Math.PI * 0.5)));
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.scale(sx, 1);
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fillStyle = CH_PAL.coinDk; g.fill();
  g.beginPath(); g.arc(0, -r * 0.06, r * 0.86, 0, Math.PI * 2); g.fillStyle = CH_PAL.coin; g.fill();
  g.beginPath();
  for (let j = 0; j < 10; j++) { const a = (j / 10) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.22 : r * 0.5; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q - r * 0.06); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q - r * 0.06); }
  g.closePath(); g.fillStyle = CH_PAL.coinHi; g.fill();
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.lineWidth = Math.max(2, r * 0.12); g.strokeStyle = CH_PAL.ink; g.stroke();
  g.beginPath(); g.ellipse(-r * 0.4, -r * 0.45, r * 0.16, r * 0.09, -0.6, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  g.restore();
};

/** draw A GLINT / STAR: a 4-point star centred on (cx, cy), radius r, k 0..1, fill (white by default; CH_PAL.star for dopamine stars) */
export const drawSparkle = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, fill = "#ffffff") => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.3 : r; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = CH_PAL.ink; g.lineWidth = Math.max(2, r * 0.12); g.stroke();
  g.restore();
};

/** draw A MUSIC NOTE (a fat eighth note) with its head centred near (cx, cy), `h` px tall overall, fill, glow 0..1 (a warm gold aura) */
export const drawNote = (g: CanvasRenderingContext2D, cx: number, cy: number, h: number, fill: string = CH_PAL.note, glow = 0) => {
  const r = h * 0.2, sx = cx + r * 0.85, top = cy - h * 0.75;
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  if (glow > 0.01) { g.shadowColor = `rgba(255,200,80,${0.95 * cl(glow)})`; g.shadowBlur = h * 0.3; }
  const shape = () => {
    g.beginPath(); g.ellipse(cx, cy, r * 1.15, r * 0.85, -0.45, 0, Math.PI * 2);
    g.moveTo(sx + h * 0.06, cy); g.lineTo(sx + h * 0.06, top); g.lineTo(sx - h * 0.02, top); g.lineTo(sx - h * 0.02, cy - r * 0.2); g.closePath();
    g.moveTo(sx - h * 0.02, top); g.quadraticCurveTo(sx + h * 0.42, top + h * 0.12, sx + h * 0.3, top + h * 0.42); g.quadraticCurveTo(sx + h * 0.24, top + h * 0.22, sx - h * 0.02, top + h * 0.2); g.closePath();
  };
  shape(); g.fillStyle = fill; g.fill(); g.shadowBlur = 0; g.lineWidth = Math.max(2, h * 0.05); g.strokeStyle = CH_PAL.ink; g.stroke();
  g.beginPath(); g.ellipse(cx - r * 0.4, cy - r * 0.3, r * 0.3, r * 0.16, -0.45, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.7)"; g.fill();
  g.restore();
};

/** draw a LABEL PLATE / SIGN BOARD / MARQUEE `text` ("|" splits 2 lines) centred on (cx, cy), w x h px: a rounded plate (bg) with an ink rim +
 *  bold capitals (fg); glow 0..1 = a warm backlit glow round the letters (lit plates / the blazing marquee) */
export const drawPlate = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, bg: string = CH_PAL.marquee, fg: string = CH_PAL.marqueeInk, glow = 0) => {
  g.save();
  rrect(g, cx - w / 2, cy - h / 2, w, h, Math.min(w, h) * 0.22); g.fillStyle = bg; g.fill(); g.lineWidth = Math.max(2, Math.min(w, h) * 0.07); g.strokeStyle = CH_PAL.ink; g.stroke();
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

/** draw THE ARROW SIGN `text` centred on (cx, cy), w x h px (the board incl. the arrow head), pointing RIGHT (dir 1) or LEFT (dir -1): a fat
 *  rounded arrow board (bg) with an ink rim + bold capitals (fg) in its body */
export const drawArrowSign = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, dir: 1 | -1 = 1, bg: string = CH_PAL.arrow, fg: string = CH_PAL.arrowText) => {
  g.save(); g.translate(cx, cy); g.lineJoin = "round";
  const hw = w / 2, hh = h / 2, head = h * 0.62, bh = hh * 0.78;
  g.save(); g.scale(dir, 1);
  g.beginPath(); g.moveTo(-hw, -bh); g.lineTo(hw - head, -bh); g.lineTo(hw - head, -hh); g.lineTo(hw, 0); g.lineTo(hw - head, hh); g.lineTo(hw - head, bh); g.lineTo(-hw, bh); g.closePath();
  g.fillStyle = bg; g.fill(); g.lineWidth = Math.max(3, h * 0.07); g.strokeStyle = CH_PAL.ink; g.stroke();
  g.restore();
  let px = bh * 1.25;
  g.font = `900 ${px}px ${FONT}`;
  const room = (w - head) * 0.9, tw = g.measureText(text).width;
  if (tw > room) { px *= room / tw; g.font = `900 ${px}px ${FONT}`; }
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = fg;
  g.fillText(text, (-head / 2) * dir, px * 0.05);
  g.restore();
};

/** draw n short blunt TICKS round (cx, cy) over the angle range [a0, a1] (rad, 0 = screen-right, +y down), from radius r0 to r0 + len
 *  (two drawings d 0 / 1), k 0..1 strength. Press ticks: a fan above a button; pop ticks: round the popper's mouth. */
export const drawTicks = (g: CanvasRenderingContext2D, cx: number, cy: number, r0: number, len: number, k: number, d = 0, a0 = -Math.PI * 0.85, a1 = -Math.PI * 0.15, n = 5) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.lineCap = "round"; g.strokeStyle = CH_PAL.ink; g.lineWidth = Math.max(3, len * 0.22);
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0) + (d ? 0.06 : -0.06), q0 = r0 * (1 + 0.15 * (1 - k)), q1 = q0 + len * (0.7 + 0.3 * hs(i, d));
    g.beginPath(); g.moveTo(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0); g.lineTo(cx + Math.cos(a) * q1, cy + Math.sin(a) * q1); g.stroke();
  }
  g.restore();
};

/** draw CONFETTI bursting from (cx, cy) upward over k 0..1 (0 = at the mouth, 0.4 = fully spread, 1 = fallen + faded), spread px wide; n
 *  pieces (seeded): round dots + short flat paper rectangles in the confetti colours, each spinning. Never streamers. */
export const drawConfetti = (g: CanvasRenderingContext2D, cx: number, cy: number, spread: number, k: number, n = 26, seed = 0) => {
  if (k <= 0.005 || k >= 0.995) return;
  const cols = [CH_PAL.confettiA, CH_PAL.confettiB, CH_PAL.confettiC, CH_PAL.confettiD];
  const out = 1 - Math.pow(1 - cl(k / 0.45), 2), fall = cl((k - 0.35) / 0.65), alpha = 1 - cl((k - 0.7) / 0.3);
  g.save(); g.lineWidth = Math.max(1.5, spread * 0.006); g.strokeStyle = CH_PAL.ink;
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + (hs(i, seed) - 0.5) * 2.2, sp = spread * (0.35 + 0.65 * hs(i, seed + 1)) * 0.5;
    const x = cx + Math.cos(ang) * sp * out + (hs(i, seed + 4) - 0.5) * spread * 0.1 * fall, y = cy + Math.sin(ang) * sp * out + fall * spread * (0.35 + 0.3 * hs(i, seed + 2));
    const s = spread * 0.022 * (0.7 + 0.6 * hs(i, seed + 3));
    g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate((hs(i, seed + 5) - 0.5) * 6 + k * 9 * (hs(i, seed + 6) - 0.5)); g.fillStyle = cols[i % 4];
    if (i % 3 === 0) { g.beginPath(); g.arc(0, 0, s * 0.8, 0, Math.PI * 2); g.fill(); g.stroke(); }
    else { g.fillRect(-s, -s * 0.45, s * 2, s * 0.9); g.strokeRect(-s, -s * 0.45, s * 2, s * 0.9); }
    g.restore();
  }
  g.restore();
};

/** draw THE POOF: n round white puffs round (cx, cy), radius r overall, k 0..1 (0 = small + opaque, 1 = big + gone) */
export const drawPoof = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, n = 5) => {
  if (k <= 0.01 || k >= 0.99) return;
  g.save(); g.lineWidth = Math.max(2, r * 0.05); g.strokeStyle = CH_PAL.ink; g.fillStyle = "#ffffff";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.4, d = r * (0.25 + 0.45 * k), q = r * (0.22 + 0.18 * k) * (0.8 + 0.3 * hs(i, 9));
    g.globalAlpha = 1 - k;
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, q, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  g.restore();
};
