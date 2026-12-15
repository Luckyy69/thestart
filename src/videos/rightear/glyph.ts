// OWNER: lead. THE SHARED GLYPHS of "Right Ear" (every sparkle, plate, bubble, tag, battery, charger and stamp is drawn by these, so they all
// match: fx (the psst sparkle-dots, the "R" / "L" tags, the favor bubble, the ding, the sparkle path + the request card + "YES!", the
// friend's "YES!" bubble, the poof), body (the RIGHT arrow board, the scoreboard labels + the sad face, the "LEFT" / "RIGHT" plates), cast
// (the phone's battery glyph, the charger brick, the FOLLOW board)):
//   drawSparkle    A GLINT / SPARKLE: a small 4-point star (white or gold, ink edge), k 0..1.
//   drawDot        A ROUND SPARKLE-DOT: a soft round dot with a bright core (the dotted path's beads; NEVER joined into a line).
//   drawPlate      A LABEL PLATE / SIGN BOARD: a rounded plate, ink rim, bold capitals, 1 or 2 lines ("RIGHT|EAR", "LEFT", "FOLLOW").
//   drawArrow      THE RIGHT ARROW BOARD: a fat cartoon arrow (body + a head bending DOWN at the right end), ink rim, bulbs along its edge
//                  (lit 0..1, chase phase), the word on its body ("RIGHT").
//   drawBubble     A SPEECH BUBBLE: a round-cornered white bubble with an ink rim + a tail, either `text` ("YES!") or the icon "charger?"
//                  (the charger brick + a "?"), k 0..1.
//   drawTag        AN EAR TAG: a round badge with a letter ("R" / "L"), a little pointer toward the ear.
//   drawStamp      A RUBBER-STAMP IMPRINT: a rough inky red frame + bold capitals ("YES!"), slightly rotated, worn specks (seeded).
//   drawCharger    THE CHARGER BRICK: a cute rounded white cube with two stubby prongs, NO cable.
//   drawBattery    THE BATTERY GLYPH (the phone screen): an ink-rimmed battery, its fill 0..1 (red when low, green when full).
//   drawSadFace    THE SAD TROMBONE FACE: a lemon circle with two dot eyes + a wobbly frown (the short LEFT EAR bar).
//   drawTicks      POP / DING / STAMP TICKS: n short blunt ticks round a point over an angle range (two drawings), fading with k.
//   drawPoof       THE POOF: 4-6 round white puff circles with ink rims, k 0..1 (grow + fade).
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { RE_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const INK = RE_PAL.ink;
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
export const drawSparkle = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, fill: string = RE_PAL.spark) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.3 : r; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(2, r * 0.12); g.stroke();
  g.restore();
};

/** draw A ROUND SPARKLE-DOT centred on (cx, cy), radius r, k 0..1: a soft warm halo + a bright core (no ink: it glows) */
export const drawDot = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, col: string = RE_PAL.sparkGold) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k);
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.35, RE_PAL.spark); gr.addColorStop(0.6, col); gr.addColorStop(1, "rgba(255,210,58,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
  g.restore();
};

/** draw a LABEL PLATE / SIGN BOARD `text` ("|" splits 2 lines) centred on (cx, cy), w x h px: a rounded plate (bg) with an ink rim + bold
 *  capitals (fg); glow 0..1 = a backlit glow round the letters */
export const drawPlate = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, bg: string = RE_PAL.plate, fg: string = RE_PAL.plateInk, glow = 0) => {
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

/** draw THE RIGHT ARROW BOARD in a w x h box at (x, y) (top-left): a fat arrow pointing RIGHT whose head bends DOWN (the tip at the box's
 *  bottom-right), an ink rim, warm bulbs along the body edge (lit 0..1; chase 0..1 = the loop-safe chase phase: every 3rd bulb brighter), the
 *  word (default "RIGHT") on the body in red capitals (glowing with lit) */
export const drawArrow = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, lit = 1, chase = 0, word = "RIGHT") => {
  const bh = h * 0.62, by = y + h * 0.04, bx1 = x + w * 0.74;
  g.save(); g.lineJoin = "round";
  g.beginPath();
  g.moveTo(x + bh * 0.2, by); g.lineTo(bx1, by); g.quadraticCurveTo(x + w * 0.9, by, x + w * 0.9, by + bh * 0.5);   // body top + the bend
  g.lineTo(x + w, by + bh * 0.5); g.lineTo(x + w * 0.86, y + h); g.lineTo(x + w * 0.66, by + bh * 0.5);             // the head pointing DOWN
  g.lineTo(x + w * 0.74, by + bh * 0.5); g.quadraticCurveTo(x + w * 0.74, by + bh, bx1 - bh * 0.3, by + bh);
  g.lineTo(x + bh * 0.2, by + bh); g.quadraticCurveTo(x, by + bh, x, by + bh * 0.5); g.quadraticCurveTo(x, by, x + bh * 0.2, by); g.closePath();
  g.fillStyle = RE_PAL.arrow; g.fill(); g.lineWidth = Math.max(3, h * 0.05); g.strokeStyle = INK; g.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const bxp = x + bh * 0.35 + (i / (n - 1)) * (w * 0.62 - bh * 0.35), on = ((i + Math.floor(chase * 3)) % 3 === 0 ? 1 : 0.6) * (0.25 + 0.75 * cl(lit));
    for (const yy of [by + bh * 0.13, by + bh * 0.87]) {
      g.beginPath(); g.arc(bxp, yy, bh * 0.06, 0, Math.PI * 2); g.fillStyle = `rgba(255,236,170,${0.35 + 0.65 * on})`; g.fill();
    }
  }
  if (lit > 0.01) { g.shadowColor = `rgba(255,120,90,${0.8 * cl(lit)})`; g.shadowBlur = bh * 0.25; }
  fitText(g, word, x + w * 0.38, by + bh * 0.52, w * 0.56, bh * 0.56, RE_PAL.boardInk);
  g.restore();
};

/** draw A SPEECH BUBBLE centred on (cx, cy), w x h px, k 0..1 (fade; the pop scale is the caller's): `text` ("YES!") in bold capitals, or
 *  the icon "charger?" (the charger brick + a "?"); tail = -1 (bottom-left) / 1 (bottom-right) / 0 (none) */
export const drawBubble = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, text: string, tail: -1 | 0 | 1 = 1, k = 1, fg: string = RE_PAL.stampRed) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2); g.lineJoin = "round";
  rrect(g, cx - w / 2, cy - h / 2, w, h, h * 0.4);
  g.fillStyle = RE_PAL.card; g.fill(); g.lineWidth = Math.max(3, h * 0.06); g.strokeStyle = INK; g.stroke();
  if (tail) {
    g.beginPath(); g.moveTo(cx + tail * w * 0.12, cy + h / 2 - g.lineWidth); g.lineTo(cx + tail * w * 0.34, cy + h * 0.82); g.lineTo(cx + tail * w * 0.28, cy + h / 2 - g.lineWidth);
    g.fillStyle = RE_PAL.card; g.fill(); g.stroke();
  }
  if (text === "charger?") { drawCharger(g, cx - w * 0.14, cy + h * 0.06, h * 0.5); fitText(g, "?", cx + w * 0.22, cy, w * 0.3, h * 0.62, INK); }
  else fitText(g, text, cx, cy, w * 0.84, h * 0.62, fg);
  g.restore();
};

/** draw AN EAR TAG: a round badge (bg) centred on (cx, cy), radius r, a bold letter, a little pointer toward dir (-1 = left, 1 = right) */
export const drawTag = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, letter: string, bg: string, dir: -1 | 1 = 1) => {
  g.save(); g.lineJoin = "round";
  g.beginPath(); g.moveTo(cx + dir * r * 0.7, cy - r * 0.45); g.lineTo(cx + dir * r * 1.45, cy); g.lineTo(cx + dir * r * 0.7, cy + r * 0.45); g.closePath();
  g.fillStyle = bg; g.fill(); g.lineWidth = Math.max(3, r * 0.1); g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); g.stroke();
  fitText(g, letter, cx, cy, r * 1.4, r * 1.25, RE_PAL.tagInk);
  g.restore();
};

/** draw A RUBBER-STAMP IMPRINT `text` centred on (cx, cy), w x h px, rotated rot (rad): a rough inky frame + bold capitals (seeded worn
 *  specks), on a transparent background (it is printed onto the card) */
export const drawStamp = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, rot = -0.1, col: string = RE_PAL.stampRed) => {
  g.save(); g.translate(cx, cy); g.rotate(rot);
  g.strokeStyle = col; g.lineWidth = h * 0.09; rrect(g, -w / 2 + h * 0.08, -h / 2 + h * 0.08, w - h * 0.16, h * 0.84, h * 0.1); g.stroke();
  fitText(g, text, 0, 0, w * 0.84, h * 0.6, col);
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((hs(i, 1) - 0.5) * w, (hs(i, 2) - 0.5) * h, h * 0.015 * (0.5 + hs(i, 3)), 0, Math.PI * 2); g.fill(); }
  g.restore();
};

/** draw THE CHARGER BRICK centred on (cx, cy), size s px (the cube's side): a rounded white cube, two stubby prongs on top, NO cable */
export const drawCharger = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
  g.save(); g.lineJoin = "round"; g.lineWidth = Math.max(2, s * 0.07); g.strokeStyle = INK;
  for (const dx of [-0.18, 0.18]) { rrect(g, cx + dx * s - s * 0.06, cy - s * 0.72, s * 0.12, s * 0.3, s * 0.04); g.fillStyle = RE_PAL.chargerDk; g.fill(); g.stroke(); }
  rrect(g, cx - s / 2, cy - s / 2, s, s, s * 0.22); g.fillStyle = RE_PAL.charger; g.fill(); g.stroke();
  g.beginPath(); g.arc(cx + s * 0.22, cy + s * 0.2, s * 0.06, 0, Math.PI * 2); g.fillStyle = RE_PAL.battFull; g.fill();
  g.restore();
};

/** draw THE BATTERY GLYPH centred on (cx, cy), w x h px, fill 0..1 (red below 0.35, green above; a lightning bolt while charging) */
export const drawBattery = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, fill: number, charging = false) => {
  g.save(); g.lineJoin = "round"; g.lineWidth = Math.max(3, h * 0.1); g.strokeStyle = INK;
  rrect(g, cx - w / 2, cy - h / 2, w, h, h * 0.18); g.fillStyle = "#ffffff"; g.fill(); g.stroke();
  rrect(g, cx + w / 2, cy - h * 0.2, w * 0.08, h * 0.4, h * 0.06); g.fillStyle = INK; g.fill();
  const f = cl(fill), iw = (w - h * 0.3) * Math.max(0.08, f);
  rrect(g, cx - w / 2 + h * 0.15, cy - h / 2 + h * 0.15, iw, h * 0.7, h * 0.1); g.fillStyle = f < 0.35 ? RE_PAL.battEmpty : RE_PAL.battFull; g.fill();
  if (charging) {
    g.beginPath(); g.moveTo(cx + h * 0.05, cy - h * 0.4); g.lineTo(cx - h * 0.18, cy + h * 0.05); g.lineTo(cx, cy + h * 0.05); g.lineTo(cx - h * 0.05, cy + h * 0.4);
    g.lineTo(cx + h * 0.18, cy - h * 0.05); g.lineTo(cx, cy - h * 0.05); g.closePath(); g.fillStyle = "#fff06a"; g.fill(); g.lineWidth = Math.max(2, h * 0.05); g.stroke();
  }
  g.restore();
};

/** draw THE SAD TROMBONE FACE centred on (cx, cy), radius r, k 0..1, sigh 0..1 (the frown droops + the eyes close a little) */
export const drawSadFace = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, sigh = 0) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 2);
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = RE_PAL.sadFace; g.fill(); g.lineWidth = Math.max(3, r * 0.09); g.strokeStyle = INK; g.stroke();
  for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(cx + sx * r * 0.33, cy - r * 0.15, r * 0.09, r * 0.12 * (1 - 0.5 * sigh), 0, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); }
  g.beginPath(); g.moveTo(cx - r * 0.4, cy + r * 0.48 + r * 0.06 * sigh);
  g.bezierCurveTo(cx - r * 0.2, cy + r * 0.2, cx + r * 0.05, cy + r * 0.34, cx + r * 0.4, cy + r * 0.44 + r * 0.06 * sigh); g.lineWidth = Math.max(3, r * 0.1); g.lineCap = "round"; g.stroke();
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

/** draw THE POOF: n round white puffs round (cx, cy), radius r overall, k 0..1 (0 = small + opaque, 1 = big + gone) */
export const drawPoof = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, n = 5) => {
  if (k <= 0.01 || k >= 0.99) return;
  g.save(); g.lineWidth = Math.max(2, r * 0.05); g.strokeStyle = INK; g.fillStyle = "#ffffff";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.4, d = r * (0.25 + 0.45 * k), q = r * (0.22 + 0.18 * k) * (0.8 + 0.3 * hs(i, 9));
    g.globalAlpha = 1 - k;
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, q, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  g.restore();
};
