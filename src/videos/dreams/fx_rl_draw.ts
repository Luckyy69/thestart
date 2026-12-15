// OWNER: cast + fx (agent c). The DRAWINGS of every "Human Ruler" effect card (pure functions of their quantised params; fx.ts places
// them in SCREEN space). Ink = RL_PAL.ink, chunky comic lettering (fx_draw.letter), never a strobe (two-drawing pairs at most).
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, rrect, rnd, cl01, WHITE, FONT } from "./fx_draw";
import { RL_PAL } from "./story";
import { heartChar, heartPts } from "./cast_rl_heart";

const TAU = Math.PI * 2;
/** a 4-point twinkle star with a white core */
export const twinkle = (p: Pen, x: number, y: number, r: number, col = "#fff27a", ink = 0.08) => {
  if (r < 1) return;
  p.poly(starPts(x, y, r, 4, 0.24), col, Math.max(3, r * ink));
  p.dot(x, y, r * 0.16, WHITE);
};
/** THE TING (256): a big twinkle popping (v 0..1 = pop, then shrink) + two little satellites */
export const dRlTing = (p: Pen, v: number, seed = 1) => {
  const k = v < 0.35 ? (v / 0.35) * 1.15 : 1.15 - 0.15 * cl01((v - 0.35) / 0.2) - cl01((v - 0.6) / 0.4);
  glow(p, 128, 128, 120 * cl01(k), "#fff6b0", 0.6 * cl01(k));
  local(p, 128, 128, v * 0.6, () => twinkle(p, 0, 0, 96 * Math.max(0, k)));
  twinkle(p, 128 + 78 * Math.cos(seed), 128 - 70, 26 * Math.max(0, k - 0.2), WHITE);
  twinkle(p, 128 - 70, 128 + 66 * Math.sin(seed + 1), 18 * Math.max(0, k - 0.3), WHITE);
};
/** SPEED LINES (512 x 256): streaks running along +x (their tails at -x), fading as v -> 1 */
export const dRlSpeed = (p: Pen, v: number, seed = 3, col = WHITE) => alpha(p, 1 - cl01((v - 0.6) / 0.4), () => {
  for (let i = 0; i < 7; i++) {
    const y = 40 + 176 * (i / 6) + 14 * (rnd(seed, i) - 0.5), L = 160 + 220 * rnd(seed + 1, i), x1 = 470 - 120 * rnd(seed + 2, i) - 60 * v, x0 = x1 - L, w = 5 + 6 * rnd(seed + 3, i);
    const pts: P2[] = [[x0, y], [x1, y - w], [x1 + 14, y], [x1, y + w]];
    p.poly(pts, rgba(INK, 0.55), 0);
    local(p, 0, -2, 0, () => p.poly(pts.map(([a, b]) => [a + 6, b] as P2), col, 0));
  }
});
/** a PING (512): a crisp ring flashing out + four radiating ticks + a twinkle (v 0..1) */
export const dRlPing = (p: Pen, v: number, col: string = RL_PAL.tapeHi) => {
  const r = 70 + 160 * (1 - (1 - v) * (1 - v)), a = 1 - cl01((v - 0.45) / 0.55);
  alpha(p, a, () => {
    p.arc(256, 256, r, r, 0, 360, 22, INK); p.arc(256, 256, r, r, 0, 360, 12, col);
    for (let i = 0; i < 4; i++) {
      const an = (i / 4) * TAU + Math.PI / 4, r0 = r + 18, r1 = r0 + 46 * (1 - v);
      const A: P2 = [256 + Math.cos(an) * r0, 256 + Math.sin(an) * r0], B: P2 = [256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1];
      p.stroke([A, B], 20, INK); p.stroke([A, B], 10, col);
    }
  });
  twinkle(p, 256, 256, 90 * (1 - v) + 10, col);
};
/** WIGGLE TICKS (512 x 256): two little "((" arcs each side of the toe, swapping with the wiggle direction s (-1 / +1) */
export const dRlWiggle = (p: Pen, s: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const cx = 256 + sd * (110 + 46 * i) + s * 10, r = 56 + 22 * i;
    const a0 = sd < 0 ? 150 : -30, a1 = sd < 0 ? 210 : 30;
    p.arc(cx - sd * r, 128, r, r, a0, a1, 18, INK); p.arc(cx - sd * r, 128, r, r, a0, a1, 9, WHITE);
  }
};
/** a chunky comic WORD (512 x 256), popped (k = scale incl. overshoot), tilted, fill gradient cols */
export const dRlWord = (p: Pen, word: string, k: number, cols: string[], tilt = -0.08, size = 150) => {
  if (k <= 0.02) return;
  local(p, 256, 128, tilt, () => letter(p, word, 0, 0, size, vgrad(p, -size / 2, size / 2, cols), size * 0.17, size * 0.06, 480), k);
};
/** SNAP shudder (256): zig-zag vibration strokes either side of the tape tip (v 0..1 decays) + a tiny star */
export const dRlShudder = (p: Pen, v: number, ph: number) => alpha(p, 1 - v, () => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const x = 128 + sd * (52 + 30 * i), pts: P2[] = [];
    for (let j = 0; j <= 6; j++) pts.push([x + (j % 2 ? 9 : -9) * (ph ? -1 : 1), 60 + j * 22]);
    p.stroke(pts, 13, INK); p.stroke(pts, 6, RL_PAL.tapeHi);
  }
});
/** IMPACT TICKS (512): radial dashes round a centre gap, punching out (v 0..1) */
export const dRlTicks = (p: Pen, v: number, n = 8, col = WHITE, r0b = 150, seed = 5, rightOnly = false, skip?: (an: number) => boolean) => alpha(p, 1 - cl01((v - 0.5) / 0.5), () => {
  for (let i = 0; i < n; i++) {
    const an = (i / n) * TAU + 0.25 * rnd(seed, i);
    if (rightOnly && Math.cos(an) < -0.3) continue;
    if (skip && skip(an)) continue;
    const r0 = r0b + 50 * v, r1 = r0 + (70 + 30 * rnd(seed + 1, i)) * (1 - 0.6 * v);
    const A: P2 = [256 + Math.cos(an) * r0, 256 + Math.sin(an) * r0], B: P2 = [256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1];
    p.stroke([A, B], 22, INK); p.stroke([A, B], 11, col);
  }
});
/** a warm DUST PUFF (512): soft cream clouds blooming low + wide (v 0..1), with a few kicked-up specks */
export const dRlDust = (p: Pen, v: number, seed = 7, col = "#f6e8cc") => {
  const k = 0.5 + 0.55 * (1 - (1 - v) * (1 - v)), a = 1 - cl01((v - 0.45) / 0.55);
  alpha(p, a, () => {
    for (let i = 0; i < 7; i++) {
      const sd = i - 3, x = 256 + sd * 62 * k, y = 330 - 40 * k * (1 - Math.abs(sd) / 4) - 30 * rnd(seed, i) * k, r = (58 + 26 * rnd(seed + 1, i)) * k * (1 - Math.abs(sd) * 0.09);
      p.poly(puffPts(x, y, r, r * 0.82, 7, seed + i, 1.16), i % 2 ? col : "#fffaf0", 8);
    }
    for (let i = 0; i < 6; i++) { const an = Math.PI + (i / 5) * Math.PI, d = 190 * k; p.dot(256 + Math.cos(an) * d, 300 + Math.sin(an) * d * 0.7, 9 + 6 * rnd(seed, i + 9), "#e8d2aa"); }
  });
};
/** a dashed LEADER line (512 x 48): ink under a chalk dash, a dot at its far (+x) end */
export const dRlLeader = (p: Pen) => {
  const g = p.g; g.save(); g.lineCap = "round";
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(14, 24); g.lineTo(486, 24); g.stroke();
  g.setLineDash([26, 18]); g.strokeStyle = WHITE; g.lineWidth = 8; g.beginPath(); g.moveTo(14, 24); g.lineTo(486, 24); g.stroke(); g.restore();
  p.dot(486, 24, 15, WHITE); p.ell(486, 24, 15, 15, null, 5);
};
/** THE "1 cm" MAGNIFIER (640): a chunky brass-rimmed lens; inside: the tape's edge (ticks), the 1 cm GAP with an ink double-arrow, his
 *  hair tufts below it, and the label "1 cm". k = pop scale, close = 0..1 the gap closing (tiptoe: the hair rises to the tape) */
export const dRlLens = (p: Pen, k: number, close: number) => local(p, 320, 320, 0, () => {
  const R = 268, circ: P2[] = [...Array(64)].map((_, i) => [Math.cos((i / 64) * TAU) * R, Math.sin((i / 64) * TAU) * R]);
  p.poly(circ, "#fff8ea", 0);
  p.clip(circ, () => {
    p.poly(rrect(-R, -R, R, R, 0), RL_PAL.chart, 0);
    // the tape (yellow band) across the top, its ticks hanging down
    const ty = -150; p.poly(rrect(-R - 10, ty - 70, R + 10, ty, 0), RL_PAL.tape, 6);
    for (let i = -6; i <= 6; i++) p.stroke([[i * 46, ty], [i * 46, ty - (i % 2 ? 22 : 40)]], 6);
    // the hair below the gap (it rises as the gap closes)
    const gap = 96 * (1 - close), hy = ty + gap;
    const hair: P2[] = [[-R, hy + 90]];
    for (let i = 0; i <= 10; i++) hair.push([-R + (i / 10) * 2 * R, hy + (i % 2 ? 20 : 0) + 30 * Math.pow(Math.abs(i - 5) / 5, 2)]);
    hair.push([R, hy + 90], [R, R], [-R, R]);
    p.poly(hair, "#5a3420", 7);
    for (let i = 0; i < 5; i++) p.stroke([[-150 + i * 72, hy + 50], [-130 + i * 72, hy + 22]], 5, "#8a5a38");
    // the double arrow in the gap
    if (gap > 30) {
      const x = 120, a = ty + 10, b = hy - 6;
      p.stroke([[x, a], [x, b]], 9);
      p.poly([[x, a - 4], [x - 16, a + 22], [x + 16, a + 22]], INK, 0); p.poly([[x, b + 4], [x - 16, b - 22], [x + 16, b - 22]], INK, 0);
    } else twinkle(p, 60, ty + 4, 60);
    // the label
    // (QA fix B6) the label ~ 45 % of the lens: >= 6 % of the frame height at D 500
    letter(p, "1 cm", -6, 128, 300, vgrad(p, 20, 240, ["#ffffff", "#ffe08a"]), 34, 0, 480, FONT);
    p.ell(-120, -200, 120, 50, "rgba(255,255,255,0.35)", 0, 0, 360, -0.5);
  });
  p.arc(0, 0, R, R, 0, 360, 40, INK); p.arc(0, 0, R, R, 0, 360, 26, RL_PAL.brass); p.arc(0, 0, R - 6, R - 6, 200, 290, 8, "#fff0b0");
}, k);
/** a SWEAT DROP (128 x 160) */
export const dRlDrop = (p: Pen) => {
  p.poly([[64, 12], [104, 92], [96, 128], [64, 146], [32, 128], [24, 92]], "#bfe8ff", 8);
  p.ell(52, 104, 10, 16, "rgba(255,255,255,0.85)", 0, 0, 360, 0.3);
};
/** PENCIL FLICKS (256): three quick graphite scribble strokes fanning out (two drawings: ph) */
export const dRlFlick = (p: Pen, ph: number) => {
  for (let i = 0; i < 3; i++) {
    const an = -0.7 + i * 0.55 + (ph ? 0.12 : -0.08), r0 = 50, r1 = 120 + (i === 1 ? 30 : 0);
    const A: P2 = [128 + Math.cos(an) * r0, 128 + Math.sin(an) * r0], B: P2 = [128 + Math.cos(an) * r1, 128 + Math.sin(an) * r1];
    p.stroke([A, B], 16, INK); p.stroke([A, B], 7, "#9aa0b0");
  }
};
/** a DOTTED COMPARISON RING (512): chalk-white dashes on an ink under-stroke, drawing on (k 0..1) */
export const dRlDotRing = (p: Pen, k: number, col = WHITE) => {
  const g = p.g, R = 220, a1 = -Math.PI / 2 + TAU * cl01(k);
  g.save(); g.lineCap = "round";
  g.setLineDash([30, 22]); g.strokeStyle = INK; g.lineWidth = 24; g.beginPath(); g.arc(256, 256, R, -Math.PI / 2, a1); g.stroke();
  g.strokeStyle = col; g.lineWidth = 13; g.beginPath(); g.arc(256, 256, R, -Math.PI / 2, a1); g.stroke(); g.restore();
};
/** a soft PULSE RING (512): heart pink, expanding (v 0..1) */
export const dRlPulse = (p: Pen, v: number) => {
  const r = 150 + 96 * (1 - (1 - v) * (1 - v)), a = (1 - v) * 0.95;
  alpha(p, a, () => { p.arc(256, 256, r, r, 0, 360, 20, INK); p.arc(256, 256, r, r, 0, 360, 11, RL_PAL.heartHi); p.arc(256, 256, r - 14, r - 14, 200, 250, 6, WHITE); });
};
/** a SPLASH (256): a crown of droplets (v 0..1) */
export const dRlSplash = (p: Pen, v: number) => alpha(p, 1 - cl01((v - 0.5) / 0.5), () => {
  for (let i = 0; i < 5; i++) {
    const an = -Math.PI + (i / 4) * Math.PI, d = 30 + 80 * v, x = 128 + Math.cos(an) * d, y = 170 + Math.sin(an) * d * 0.9 + 60 * v * v;
    p.ell(x, y, 11, 14, "#bfe8ff", 5);
  }
  p.ell(128, 190, 60 * (0.5 + v), 14, "rgba(191,232,255,0.8)", 5);
});
/** THE "3 WEEKS" THOUGHT BUBBLE (640 x 640): a puffy cloud, a pink glow, the TINY sleepy heart going ba-dum (beat), the cream tag */
/** side = the side the head is on (1: the head is screen-LEFT of the bubble): the tag shifts AWAY from the trailing puffs */
export const dRlBubble = (p: Pen, beat: number, ph: number, side = 1) => {
  // (QA-B fix B14) a smaller cloud + a MUCH bigger tag: "3 WEEKS" caps ~124 of 640 (>= 6 % of the frame height at the fx's 700 px card)
  const cloud = puffPts(320, 190, 215, 160, 10, 4, 1.15);
  p.poly(cloud, RL_PAL.bubble, 10);
  p.clip(cloud, () => { glow(p, 320, 185, 175, RL_PAL.bubblePink, 0.95, 0.4); p.ell(225, 95, 66, 28, "rgba(255,255,255,0.7)", 0, 0, 360, -0.35); });
  local(p, 320, 180, 0, () => heartChar(p, { beat, kind: 2, ph }), 1.6);
  // the tag, hanging off the bubble's bottom on a little string: big, phone-readable caps
  const tx = 320 + side * 8;
  p.stroke([[320, 345], [tx, 418]], 7);
  local(p, tx, 524, -0.04, () => {
    p.poly(rrect(-312, -108, 312, 108, 36), RL_PAL.tag, 11);
    letter(p, "3 WEEKS", 0, 7, 196, RL_PAL.heart, 24, 0, 580);
  });
};
/** a little trailing thought PUFF (128) */
export const dRlPuffDot = (p: Pen) => p.poly(puffPts(64, 64, 50, 42, 6, 9, 1.12), RL_PAL.bubble, 8);
/** a tiny drawn HEART (128) for the swoon orbit */
export const dRlMiniHeart = (p: Pen) => {
  local(p, 64, 66, 0, () => {
    const hp = heartPts(40); p.poly(hp, RL_PAL.heart, 9);
    p.ell(-20, -18, 10, 6, "rgba(255,255,255,0.85)", 0, 0, 360, -0.6);
  }, 1.05);
};
/** (QA fix C-gag) a MEASURE BAR (1024 x 96): a chunky rounded bar with an end tick at both ends (|=====|), grown from the left (k 0..1) */
export const dRlMeasureBar = (p: Pen, k: number, col: string) => {
  if (k <= 0.01) return;
  const x0 = 14, x1 = 14 + (1024 - 28) * cl01(k);
  p.poly(rrect(x0, 34, Math.max(x0 + 30, x1), 62, 13), col, 9);
  for (const x of k >= 0.99 ? [x0 + 4, x1 - 4] : [x0 + 4]) { p.poly(rrect(x - 9, 6, x + 9, 90, 8), col, 8); }
};
/** (QA fix C-gag) a LABEL PILL (512 x 256): an inked rounded pill in col with a chunky white "24 cm", popped (k incl. overshoot) */
export const dRlLabel = (p: Pen, s: string, k: number, col: string) => {
  if (k <= 0.02) return;
  local(p, 256, 128, 0, () => {
    p.poly(rrect(-244, -112, 244, 112, 64), col, 14);
    letter(p, s, 0, 8, 196, WHITE, 30, 0, 452);
  }, k);
};
