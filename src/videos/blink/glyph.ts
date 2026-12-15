// OWNER: lead. THE SHARED GLYPHS of "Blink Blackout" (every burst, star, plate, film frame, moon and stamp is drawn by these, so they all
// match: fx (the BLINK burst, the blink + click + snip + bonk ticks, the poofs), body (the "10%" plate, the "EDITING ROOM" marquee, the
// "DELETED" plate, the "NO BLINKS" stamp, the film strip, the moon + stars on the day clock), cast (the clicker's "15" display, the
// BLACKOUT + FOLLOW boards)):
//   drawBurst      THE BLINK BURST: a comic starburst (8-10 chunky rounded spikes, white-yellow with a warm-orange ink-edged rim) + 3 speed ticks;
//                  NO text; k 0..1 (pop + fade). Beside an eye, never over a face.
//   drawSparkle    A GLINT / STAR: a small 4-point star (white or gold, ink edge), k 0..1.
//   drawPlate      A LABEL PLATE / SIGN BOARD / MARQUEE: a rounded plate, ink rim, bold capitals, 1 or 2 lines ("10%", "DELETED", "BLACKOUT").
//   drawStamp      A RUBBER STAMP: a rough inky red rectangle frame + bold capitals ("NO BLINKS"), slightly rotated, worn edges (seeded).
//   drawMoon       A CRESCENT MOON: a lemon crescent with an ink edge (no face).
//   drawFilmStrip  A FLAT FILM STRIP: an amber base with square sprocket holes on both edges and n frames (pale with a tiny sunset scene, or
//                  NAVY for the listed blink frames, a tiny closed-lash curve on them); gaps / tape optional. Never a tube.
//   drawTicks      CLICK / SNIP / BONK / BLINK TICKS: n short blunt burst ticks round a point over an angle range (two drawings), fading with k.
//   drawPoof       THE POOF: 4-6 round white puff circles with ink rims, k 0..1 (grow + fade).
// Agents: call these (do not redraw the shapes locally); size / strength are yours.
import { BL_PAL } from "./story";

const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
const cl = (x: number) => Math.max(0, Math.min(1, x));
const rrect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const CH_PAL = { ...BL_PAL, marquee: BL_PAL.board, marqueeInk: BL_PAL.boardInk };   // (the copied plate code reads CH_PAL)

/** draw THE BLINK BURST centred on (cx, cy), radius r, k 0..1 (0.3 -> full size with a pop, fading out over the last third), rot (rad) */
export const drawBurst = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, rot = 0, n = 9) => {
  if (k < 0.02) return;
  const s = 0.75 + 0.25 * cl(k / 0.4);
  g.save(); g.globalAlpha *= cl(k * 2.5); g.translate(cx, cy); g.rotate(rot); g.scale(s, s); g.lineJoin = "round";
  g.beginPath();
  for (let j = 0; j < n * 2; j++) { const a = (j / (n * 2)) * Math.PI * 2, q = j % 2 ? r * 0.55 : r * (0.92 + 0.08 * hs(j, 3)); if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = BL_PAL.burst; g.fill(); g.lineWidth = Math.max(3, r * 0.08); g.strokeStyle = BL_PAL.burstEdge; g.stroke();
  g.beginPath(); g.arc(0, 0, r * 0.32, 0, Math.PI * 2); g.fillStyle = BL_PAL.burstHi; g.fill();
  g.restore();
  drawTicks(g, cx, cy, r * 1.05, r * 0.35, k, 0, -Math.PI * 0.35, Math.PI * 0.35, 3);
};

/** draw A RUBBER STAMP `text` centred on (cx, cy), w x h px, rotated rot (rad): a rough inky frame + bold capitals (seeded worn specks) */
export const drawStamp = (g: CanvasRenderingContext2D, text: string, cx: number, cy: number, w: number, h: number, rot = -0.08, col: string = BL_PAL.stamp) => {
  g.save(); g.translate(cx, cy); g.rotate(rot);
  g.fillStyle = "rgba(255,255,255,0.92)"; rrect(g, -w / 2, -h / 2, w, h, h * 0.12); g.fill();
  g.strokeStyle = col; g.lineWidth = h * 0.09; rrect(g, -w / 2 + h * 0.08, -h / 2 + h * 0.08, w - h * 0.16, h * 0.84, h * 0.1); g.stroke();
  let px = h * 0.56; g.font = `900 ${px}px ${FONT}`;
  const tw = g.measureText(text).width; if (tw > w * 0.84) { px *= (w * 0.84) / tw; g.font = `900 ${px}px ${FONT}`; }
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(text, 0, px * 0.05);
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((hs(i, 1) - 0.5) * w, (hs(i, 2) - 0.5) * h, h * 0.015 * (0.5 + hs(i, 3)), 0, Math.PI * 2); g.fill(); }
  g.restore();
};

/** draw A CRESCENT MOON centred on (cx, cy), radius r (lemon, ink edge), k 0..1 */
export const drawMoon = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy);
  g.beginPath(); g.arc(0, 0, r, -Math.PI * 0.62, Math.PI * 0.62, true); g.arc(r * 0.45, -r * 0.05, r * 0.82, Math.PI * 0.55, -Math.PI * 0.55, false); g.closePath();
  g.fillStyle = BL_PAL.moon; g.fill(); g.lineWidth = Math.max(2, r * 0.1); g.strokeStyle = BL_PAL.ink; g.stroke();
  g.restore();
};

/** draw A FLAT FILM STRIP from (x, y) (its top-left), w x h px, n frames; dark = indices of the NAVY blink frames; gone = indices to leave
 *  out (cut away); tape = indices of joints (between frame i and i+1) with a clear tape strip */
export const drawFilmStrip = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, n: number, dark: number[] = [], gone: number[] = [], tape: number[] = []) => {
  const fw = w / n, hole = h * 0.12;
  g.save(); g.lineWidth = Math.max(2, h * 0.03); g.strokeStyle = BL_PAL.ink;
  for (let i = 0; i < n; i++) {
    if (gone.indexOf(i) >= 0) continue;
    const fx = x + i * fw;
    g.fillStyle = BL_PAL.film; g.fillRect(fx, y, fw, h);
    for (let j = 0; j < 3; j++) { g.fillStyle = BL_PAL.sprocket; g.fillRect(fx + (j + 0.3) * (fw / 3), y + h * 0.05, hole, hole); g.fillRect(fx + (j + 0.3) * (fw / 3), y + h * 0.83, hole, hole); }
    const ix = fx + fw * 0.08, iy = y + h * 0.24, iw = fw * 0.84, ih = h * 0.52;
    if (dark.indexOf(i) >= 0) {
      g.fillStyle = BL_PAL.frameDark; g.fillRect(ix, iy, iw, ih);
      g.strokeStyle = BL_PAL.lidShade; g.beginPath(); g.arc(ix + iw / 2, iy + ih * 0.35, iw * 0.22, 0.2, Math.PI - 0.2); g.stroke(); g.strokeStyle = BL_PAL.ink;
    } else {
      const gr = g.createLinearGradient(0, iy, 0, iy + ih); gr.addColorStop(0, BL_PAL.skyLow); gr.addColorStop(0.6, BL_PAL.frame); gr.addColorStop(0.61, BL_PAL.sea); gr.addColorStop(1, BL_PAL.seaDk);
      g.fillStyle = gr; g.fillRect(ix, iy, iw, ih);
      g.fillStyle = BL_PAL.sun; g.beginPath(); g.arc(ix + iw * 0.62, iy + ih * 0.55, ih * 0.12, Math.PI, 0); g.fill();
    }
    g.strokeRect(ix, iy, iw, ih);
  }
  for (const i of tape) { g.fillStyle = "rgba(232,246,255,0.55)"; g.fillRect(x + (i + 1) * fw - fw * 0.18, y - h * 0.04, fw * 0.36, h * 1.08); }
  g.restore();
};

/** draw A GLINT / STAR: a 4-point star centred on (cx, cy), radius r, k 0..1, fill (white by default; BL_PAL.star for the night stars) */
export const drawSparkle = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, k = 1, fill = "#ffffff") => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k); g.translate(cx, cy); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.3 : r; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = CH_PAL.ink; g.lineWidth = Math.max(2, r * 0.12); g.stroke();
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
