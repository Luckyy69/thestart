// OWNER: lead. THE TWO SHARED GLYPHS of "Phantom Buzz" (every buzz line + every chat bubble in the short is drawn by these, so they all
// match: fx (the bursts round BEAN + the queue, the phantom bubbles, the pigeons' bubbles), body (the board / button bursts, the phone
// screen feed via cast), props):
//   drawBuzz   THE BUZZ LINES: a burst of SHORT, BOLD ZIGZAG strokes (3 sharp kinks each) fanned round a centre, like the classic cartoon
//              "vibrate" marks: hot yellow over a THICK ink edge. NEVER wavy tails, squiggly worms, tadpoles or long tubes (CHANNEL SAFETY):
//              every stroke is short (<= 0.6 x the burst radius), straight-kinked and blunt-ended.
//   drawBubble THE CHAT BUBBLE: a rounded-rect (or round) white bubble with a thick ink edge + a small triangular tail, holding "…" (three
//              ink dots), a pink heart, a yellow smiley, "!" or "?" (simple, generic, NO real app UI, NO words).
// Agents: call these (do not redraw the shapes locally); size / colour / strength / jitter are yours.
import { BZ_PAL } from "./story";

/** draw a BUZZ burst centred on (cx, cy): `n` zigzag strokes fanned round the centre from radius r0 to r0 + len (px), the fan centred on
 *  angle a0 (rad, 0 = right, clockwise on screen); `k` 0..1 the strength (scales the stroke length + alpha: the rattle envelope); `jit` a
 *  two-drawing jitter (0 / 1: alternate every 2 frames with story pair(f) > 0 for the vibrate wobble; never a per-frame strobe); `arc` the
 *  fan's angular span (rad; 2 PI = a full ring; e.g. PI for a half fan off one side of the pocket). */
export const drawBuzz = (g: CanvasRenderingContext2D, cx: number, cy: number, r0: number, len: number, o: { n?: number; a0?: number; arc?: number; k?: number; jit?: number; col?: string } = {}) => {
  const n = o.n ?? 6, arc = o.arc ?? Math.PI * 2, k = Math.max(0, Math.min(1, o.k ?? 1)), jit = o.jit ?? 0, col = o.col ?? BZ_PAL.buzz;
  if (k < 0.02) return;
  const L = len * (0.55 + 0.45 * k), w = Math.max(3, len * 0.12), full = arc >= Math.PI * 2 - 1e-3;
  g.save();
  g.globalAlpha *= Math.min(1, 0.35 + 0.65 * k);
  g.lineCap = "round"; g.lineJoin = "miter"; g.miterLimit = 3;
  const strokes: [number, number][][] = [];
  for (let i = 0; i < n; i++) {
    const a = (o.a0 ?? 0) + (full ? (i / n) * arc : n > 1 ? (i / (n - 1)) * arc - arc / 2 : 0) + (jit ? 0.06 : -0.06);
    const ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux, amp = L * 0.16 * (jit ? -1 : 1);
    const pts: [number, number][] = [];
    for (let j = 0; j <= 4; j++) {   // 4 segments: 3 kinks
      const s = r0 + (L * j) / 4, side = j === 0 || j === 4 ? 0 : j % 2 ? amp : -amp;
      pts.push([cx + ux * s + px * side, cy + uy * s + py * side]);
    }
    strokes.push(pts);
  }
  const path = (P: [number, number][]) => { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let j = 1; j < P.length; j++) g.lineTo(P[j][0], P[j][1]); };
  g.strokeStyle = BZ_PAL.ink; g.lineWidth = w * 2.1; for (const P of strokes) { path(P); g.stroke(); }
  g.strokeStyle = col; g.lineWidth = w; for (const P of strokes) { path(P); g.stroke(); }
  g.strokeStyle = BZ_PAL.buzzHi; g.lineWidth = w * 0.35; for (const P of strokes) { path(P.slice(0, 3)); g.stroke(); }
  g.restore();
};

export type BubbleKind = "dots" | "heart" | "smile" | "bang" | "ask";
/** draw a CHAT BUBBLE centred on (cx, cy), `w` px wide (height 0.72 w; pill-round when o.round), its tail at the bottom-left (tail -1) or
 *  bottom-right (tail +1), holding `kind`; `alpha` 0..1; `dots` 0..3 how many "…" dots show (the typing animation: step it every >= 4
 *  frames). Thick ink edge (~w * 0.05), white fill (BZ_PAL.bubble), a soft grey shade along the bottom. */
export const drawBubble = (g: CanvasRenderingContext2D, kind: BubbleKind, cx: number, cy: number, w: number, o: { tail?: -1 | 1; round?: boolean; alpha?: number; dots?: number; fill?: string } = {}) => {
  const h = w * 0.72, lw = Math.max(2, w * 0.05), r = o.round ? h / 2 : h * 0.38, tail = o.tail ?? -1, x0 = cx - w / 2, y0 = cy - h / 2;
  g.save();
  g.globalAlpha *= o.alpha ?? 1;
  const shape = () => {
    g.beginPath();
    g.moveTo(x0 + r, y0); g.lineTo(x0 + w - r, y0); g.arcTo(x0 + w, y0, x0 + w, y0 + r, r); g.lineTo(x0 + w, y0 + h - r); g.arcTo(x0 + w, y0 + h, x0 + w - r, y0 + h, r);
    const tx = cx + tail * w * 0.22;
    g.lineTo(tx + w * 0.08, y0 + h); g.lineTo(tx + tail * w * 0.12, y0 + h + h * 0.3); g.lineTo(tx - w * 0.08, y0 + h);
    g.lineTo(x0 + r, y0 + h); g.arcTo(x0, y0 + h, x0, y0 + h - r, r); g.lineTo(x0, y0 + r); g.arcTo(x0, y0, x0 + r, y0, r); g.closePath();
  };
  shape(); g.lineJoin = "round"; g.strokeStyle = BZ_PAL.bubbleInk; g.lineWidth = lw * 2; g.stroke();
  g.fillStyle = o.fill ?? BZ_PAL.bubble; g.fill();
  g.save(); shape(); g.clip(); g.fillStyle = "rgba(120,130,170,0.18)"; g.fillRect(x0, y0 + h * 0.72, w, h * 0.3); g.restore();
  const ink = BZ_PAL.bubbleInk;
  if (kind === "dots") {
    const nd = Math.round(Math.max(0, Math.min(3, o.dots ?? 3)));
    for (let i = 0; i < nd; i++) { g.beginPath(); g.arc(cx + (i - 1) * w * 0.22, cy, w * 0.075, 0, Math.PI * 2); g.fillStyle = ink; g.fill(); }
  } else if (kind === "heart") {
    const s = h * 0.36;
    g.beginPath(); g.moveTo(cx, cy + s * 0.9); g.bezierCurveTo(cx - s * 1.5, cy - s * 0.1, cx - s * 0.6, cy - s * 1.2, cx, cy - s * 0.4);
    g.bezierCurveTo(cx + s * 0.6, cy - s * 1.2, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.9); g.closePath();
    g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); g.fillStyle = BZ_PAL.heart; g.fill();
  } else if (kind === "smile") {
    const s = h * 0.33;
    g.beginPath(); g.arc(cx, cy, s, 0, Math.PI * 2); g.fillStyle = BZ_PAL.smiley; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
    g.fillStyle = ink; g.beginPath(); g.arc(cx - s * 0.35, cy - s * 0.2, s * 0.13, 0, Math.PI * 2); g.arc(cx + s * 0.35, cy - s * 0.2, s * 0.13, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(cx, cy + s * 0.05, s * 0.5, 0.2 * Math.PI, 0.8 * Math.PI); g.lineWidth = lw * 0.9; g.stroke();
  } else {
    g.fillStyle = ink; g.font = `900 ${Math.round(h * 0.62)}px 'Inter Display', 'Inter', Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(kind === "bang" ? "!" : "?", cx, cy + h * 0.03);
  }
  g.restore();
};
