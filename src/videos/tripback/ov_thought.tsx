// OWNER: agent b (overlays). THE THOUGHT BUBBLE = THE GUESS-O-METER (shot 4; wired by the lead in Tripback.tsx above the labels). The spec:
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = centre x, y, radius as a fraction of the frame WIDTH): a big round fluffy THOUGHT CLOUD (round
//     lobes, white, a thick ink rim, a soft drop shadow) above BEAN's head, its tail = 3 shrinking round dots down toward his head (faceOf).
//     Pops in 288-296, SETTLED from 296, held to 604, out 604-610 (swell + fade: never a speck).
//   THE BRAIN (thoughtAt.brain / brainAt): a round pink BRAIN blob (round lobes, curly grooves, dot eyes, a tiny CLOSED mouth) in a tiny round
//     DRIVING CAP (a soft dome + a short round front brim; never glasses), holding THE GUESS-O-METER in its two short round arms: a ROUND DIAL
//     (a cream face, a green "QUICK?" end on the left, a red "LONG DRIVE" end on the right, a fat round needle at meterAt.ang). smug 316-356
//     (the needle swings to QUICK? + the tiny "QUICK?" tag pops: meterAt.quick), puff 361-384 (cheeks puff, the needle DROOPS: meterAt.droop
//     while "NOPE" lands), crank 437-463 (it cranks the needle over click by click: RATCHETS, the "LONG DRIVE" tag: meterAt.long), brace
//     447-506 (eyes squeezed, hugging the dial), peek 507-536 (ONE eye pops open: home already?!), shrug 588-608 (shrugAt: both short round
//     arms out, OPEN four-lobe palms up, a sheepish closed smile; the dial tucked against it).
//   THE TRIP MAP (thoughtAt.map 299-384): a long winding road ribbon unrolling behind the dial (round curves, a round home dot at one end).
//   THE CLOCK (clockAt; CLOCK_SCR, OUTSIDE the bubble beside it; NEVER at a character's chest height): one round clock icon (white face, blue
//     rim, ink hands, round feet), SETTLED ON "clock" 552, the minute hand ticking at the SAME pace, a "no change" head-shake ON "changed" 566.
// Rules: never over a face; the watermark corner + the hook band stay clear; the only words in the bubble are the dial's "QUICK?" + "LONG
// DRIVE" tags (spelling exact, cap >= MIN_CAP); no open mouth.
// BUILT (agent b):
//   - BIG + CLEAR: the cloud is a WIDE oval (half sizes A x 0.66 A, 12 round lobes), as big as the framing allows: A from 0.43 of the frame
//     width down a ladder, placed ONCE (static over 288-610) by its own multi-box solve (the cloud + the dial tag on its top rim + the tail)
//     clear of every face (and the bodies when it can), the caption band and the watermark corner, its bottom no lower than BEAN's chin.
//   - THE DIAL TAGS "QUICK?" (green) / "LONG DRIVE" (red) are big pills (cap >= MIN_CAP: 6 % of the frame) stuck across the cloud's TOP rim,
//     each SETTLED on its key word (quick 341 / drive 463: k = 1 from 322 / 462), popping in with a 4 % overshoot, exiting with a swell + fade;
//     a little round nub on the pill points down at its end of the dial. White letters with an ink outline (contrast on green + red).
//   - THE BRAIN (centre, ~1/3 of the cloud's width): lobes + a centre fissure + curly folds, a shine, a blue DRIVING CAP (a soft dome, a
//     round button, a short round front brim); dot eyes with a shine; moods: smug (half-lidded, a lopsided smile, one brow up, a tilt), puff
//     (cheeks ballooning, squinting, a tight wavy mouth, a pinker flush), crank (leaning into it, the right mitten ON the needle's tip pushing
//     it over, one little round click puff per RATCHET), brace (eyes squeezed shut, both mittens hugging the dial's sides, shoulders up, a
//     frame-pair tremble (braceAt.shake), two round sweat drops), peek (ONE eye pops wide open + a raised brow, the other still squeezed),
//     shrug (both short arms out, OPEN four-lobe palms UP beside it, brows up, a wavy closed smile, a tilt; the dial rests lower in front).
//   - THE GUESS-O-METER (in front of the brain's lower half, the face always above it): a round cream face, a thick ink rim, a green QUICK
//     zone (left), a soft yellow middle, a red LONG zone (right), round dot ticks (never bars), the needle = a FAT ROUNDED WEDGE (a round hub,
//     a round tip; never a stick), limp + curved in the droop.
//   - THE TRIP MAP (299-384): a cream map sheet (rounded, a soft tilt) behind the brain that UNROLLS left to right (a clip), soft round green
//     hills, a HUGE switchback road (grey with a dashed centre) from a round HOME pin to a far round red pin, a tiny round yellow car at home;
//     rolled away right to left 372-384.
//   - THE CLOCK: a round alarm-clock icon (blue rim, white face, 12 round dot marks, two round bells, round feet), radius ~0.085 of the width,
//     placed ONCE beside the cloud (a sticker on its lower rim, away from the tail) clear of faces, the tail, the brain + dial and the edges.
//     The minute hand ticks clockAt.tick; the "no change" shake rotates the whole clock (clockAt.shake).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thoughtAt, brainAt, meterAt, clockAt, braceAt, ovOp, TB_PAL, THOUGHT_SCR, CLOCK_SCR, FPS, RATCHETS, MAILBOX_P } from "./story";
import { headScr, worldScr } from "./cast";
import { OW, OH, OM, snap, facesOver, faceOf, bodiesOver, CAP_BAND, Rect, Word, fitLine, hits, MIN_CAP } from "./ov_kit";

const P = TB_PAL;
const INK_W = 11;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const smooth01 = (u: number) => { const v = clamp(u, 0, 1); return v * v * (3 - 2 * v); };
/** the cloud: half width A, half height Bh = CLOUD_AR x A */
const CLOUD_AR = 0.66;
/** the cloud's 12 round lobes on an oval (outer edge = A x Bh) */
const lobes = (A: number, Bh: number) => Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 + 0.13, r = Bh * (0.31 + 0.05 * ((i * 7) % 3));
  return { x: Math.cos(a) * (A - r), y: Math.sin(a) * (Bh - r), r };
});
// ---------------- the dial tags (pills on the cloud's top rim) ----------------
const TAG_CAP = MIN_CAP + 0.6, TAG_PAD = 0.42, TAG_H = 1.55;
const tagGeo = (s: string) => {
  // sized at the pop PEAK (the Tag pop overshoots to 1.04): the pill incl. its ink <= 0.86 of the width even then
  const room = (0.86 * OW) / 1.04 - 2 * TAG_PAD * TAG_CAP - 2 * INK_W, fit = fitLine(s, TAG_CAP, room);
  return { sx: fit.sx, tw: fit.w, w: fit.w + 2 * TAG_PAD * TAG_CAP, h: TAG_H * TAG_CAP };
};
const TAGS = { quick: tagGeo("QUICK?"), long: tagGeo("LONG DRIVE") };
const TAG_W = Math.max(TAGS.quick.w, TAGS.long.w) + 2 * INK_W, TAG_HH = TAGS.quick.h / 2 + INK_W;
/** the pill's centre sits this far inside the cloud's top (or bottom) edge (so it straddles the rim: ~half out, ~half in) */
const TAG_IN = 0.12 * TAG_CAP;

type Lay = {
  x: number; y: number; A: number; Bh: number; tail: [number, number, number][]; tagX: number; tagY: number; tagTop: boolean;
  /** the brain's size + centre (cloud-local), the dial's centre + radius (cloud-local) */
  s: number; bx: number; by: number; dcx: number; dcy: number; rd: number;
  clock: { x: number; y: number; r: number };
};
let LAY: Lay | null = null;
const A_MAX = 0.43, A_MIN = 0.22;
/** the watermark corner, exactly (story: x < .39, y < .125 of the frame) + a hair */
const WMP: Rect = { x0: 0, x1: 0.4 * OW, y0: 0, y1: 0.128 * OH };
/** does the cloud's oval (centre x, y; half sizes A, Bh; + margin m) touch the rect? */
const ovalHits = (x: number, y: number, A: number, Bh: number, o: Rect, m: number) => {
  const px = clamp(x, o.x0, o.x1), py = clamp(y, o.y0, o.y1);
  return ((px - x) / (A + m)) ** 2 + ((py - y) / (Bh + m)) ** 2 < 1;
};
const tagXOf = (x: number) => clamp(x, 0.07 * OW + TAG_W / 2, 0.93 * OW - TAG_W / 2);
/** the tag pill's rect for a cloud at (x, y) (half height Bh), on its top (or bottom) rim */
const pillAt = (x: number, y: number, Bh: number, topRim: boolean): Rect => {
  const ty = topRim ? y - Bh + TAG_IN : y + Bh - TAG_IN, tx = tagXOf(x);
  return { x0: tx - TAG_W / 2, x1: tx + TAG_W / 2, y0: ty - TAG_HH, y1: ty + TAG_HH + (topRim ? 0 : 14) };
};
/** THE BUBBLE's layout (once; static on the hold): the BIGGEST cloud (+ its dial-tag pill on the top rim, or the bottom rim when that fits
 *  a bigger cloud) clear of every face (+ every body when it can) over 288-610, its bottom no lower than BEAN's chin, clear of the
 *  watermark corner (the cloud tested as its true oval) + the caption band, the pill inside 0.07-0.93 of the width; then (a very tight
 *  framing) the least face overlap at the smallest size. */
export const thoughtLay = (): Lay => {
  if (LAY) return LAY;
  const A0 = 288, B0 = 610, faces = facesOver(A0, B0), bodies = bodiesOver(A0, B0), hd = faceOf("bean", 296, 466);
  const maxY = hd[1] + hd[2] * 1.1;
  const cx = THOUGHT_SCR[0] * OW, cy = THOUGHT_SCR[1] * OH;
  const top = 0.03 * OH, M = 14;
  let pick: { x: number; y: number; A: number; tagTop: boolean } | null = null;
  const tryAt = (obs: Rect[], A: number, topRim: boolean) => {
    const Bh = A * CLOUD_AR, ext = INK_W + 4;
    let best: { x: number; y: number; c: number } | null = null;
    for (let y = top + Bh; y <= Math.min(maxY, CAP_BAND.y0) - Bh; y += 6) {
      for (let x = 0.06 * OW + A + INK_W; x <= 0.94 * OW - A - INK_W; x += 10) {
        const pl = pillAt(x, y, Bh, topRim);
        if (pl.y0 < top || pl.y1 > CAP_BAND.y0) continue;
        if (ovalHits(x, y, A, Bh + 8, WMP, ext + 6) || hits(pl, WMP, 6)) continue;
        if (obs.some((o) => ovalHits(x, y + 6, A, Bh + 8, o, ext + M) || hits(pl, o, M))) continue;
        const c = Math.abs(y - cy) * 0.5 + Math.abs(x - cx) * 1.2 + (topRim ? 0 : 40);
        if (!best || c < best.c) best = { x, y, c };
      }
    }
    return best;
  };
  for (const obs of [[...faces, ...bodies], faces]) {
    for (let a = A_MAX; a >= A_MIN - 1e-6 && !pick; a -= 0.01) {
      for (const topRim of [true, false]) {
        const p = tryAt(obs, a * OW, topRim);
        if (p) { pick = { x: p.x, y: p.y, A: a * OW, tagTop: topRim }; break; }
      }
    }
    if (pick) break;
  }
  if (!pick) {
    // a very tight framing: the smallest cloud at the least face overlap (the cam pass should leave room above BEAN)
    const A = A_MIN * OW, Bh = A * CLOUD_AR;
    let best = Infinity;
    const ov = (r: Rect, b: Rect) => Math.max(0, Math.min(r.x1, b.x1) - Math.max(r.x0, b.x0)) * Math.max(0, Math.min(r.y1, b.y1) - Math.max(r.y0, b.y0));
    for (let y = top + Bh + TAG_HH; y <= OH * 0.6; y += 8) for (let x = OM + A; x <= OW - OM - A; x += 12) {
      const bx = [{ x0: x - A, x1: x + A, y0: y - Bh, y1: y + Bh }, pillAt(x, y, Bh, true)];
      const v = bx.reduce((s, b) => s + faces.reduce((q, o) => q + ov(b, o) * 40, 0) + ov(b, WMP) * 8, 0) + Math.abs(y - cy) * 0.3;
      if (v < best) { best = v; pick = { x, y, A, tagTop: true }; }
    }
    console.warn("ov thought: no clear spot for the bubble");
  }
  const { x, y, A, tagTop } = pick!, Bh = A * CLOUD_AR;
  const pill = pillAt(x, y, Bh, tagTop), tagX = tagXOf(x), tagY = (pill.y0 + pill.y1 - (tagTop ? 0 : 14)) / 2;
  // the tail: 3 shrinking dots from the cloud's rim (toward BEAN's head) to just off his head's top corner (starting past the pill when the
  // pill sits on the bottom rim)
  const hx = hd[0] + Math.sign(x - hd[0] || 1) * hd[2] * 0.7, hy = hd[1] - hd[2] * 1.25;
  const ang = Math.atan2((hy - y) / Bh, (hx - x) / A);
  let sx = x + Math.cos(ang) * A * 0.98, sy = y + Math.sin(ang) * Bh * 0.98;
  if (!tagTop) for (let i = 0; i < 60 && sy > pill.y0 - 10 && sy < pill.y1 + 6 && sx > pill.x0 && sx < pill.x1; i++) { sx += (hx - sx) * 0.05; sy += (hy - sy) * 0.05; }
  const k = Math.max(0.8, A / (0.3 * OW));
  const tail: [number, number, number][] = [[0.18, 30], [0.5, 20], [0.8, 12]].map(([u, r]) => [sx + (hx - sx) * u, sy + (hy - sy) * u, r * k]);
  // the contents: the pill band | the brain (cap top ..) | the dial in front of its lower half (the face always above the dial)
  const cTop = tagTop ? -Bh + TAG_IN + TAG_HH + 6 : -Bh * 0.84, cBot = tagTop ? Bh * 0.86 : Bh - TAG_IN - TAG_HH - 4;
  // side by side (the cloud is wide, the band is short): the brain left of centre, THE DIAL held at its right, overlapping its lower right lobe
  const Wc = 2 * (A - 0.22 * Bh), Hc = cBot - cTop, s = Math.min(Hc / 2.24, Wc / 3.75);
  const by = cTop + (Hc - 2.24 * s) / 2 + 1.06 * s, bx = -0.52 * s, dcx = bx + 1.38 * s, dcy = by + 0.3 * s, rd = 0.85 * s;
  // THE CLOCK: beside the cloud (a sticker on its lower rim, the side away from the tail), clear of the faces, the tail, the brain + dial
  const core: Rect = { x0: x + bx - 1.4 * s, x1: x + dcx + rd + 0.2 * s, y0: y + by - 1.15 * s, y1: y + dcy + rd + 0.5 * s };
  const tailR = tail.map(([tx, ty, r]) => ({ x0: tx - r - 8, x1: tx + r + 8, y0: ty - r - 8, y1: ty + r + 8 }));
  const side = x > hd[0] ? 1 : -1;
  let clock = { x: x + side * A * 0.8, y: y + Bh * 0.7, r: Math.max(CLOCK_SCR[2], 0.085) * OW };
  {
    const want = { x: x + side * A * 0.86, y: y + Bh * 0.62 };
    let found = false;
    for (const r0 of [0.095, 0.085, 0.075, 0.065]) {
      const r = r0 * OW, foot = r * 0.35;
      let best: { x: number; y: number; c: number } | null = null;
      for (const obs of [[...faces, ...bodies, CAP_BAND, WMP, core, ...tailR], [...faces, CAP_BAND, WMP, core, ...tailR]]) {
        for (let yy = 0.03 * OH + r * 1.25; yy <= OH - OM - r - foot; yy += 8) for (let xx = 0.07 * OW + r; xx <= 0.93 * OW - r; xx += 8) {
          const R: Rect = { x0: xx - r - 8, x1: xx + r + 8, y0: yy - r * 1.25, y1: yy + r + foot };
          if (obs.some((o) => hits(R, o, 10))) continue;
          const c = Math.hypot(xx - want.x, (yy - want.y) * 1.2);
          if (!best || c < best.c) best = { x: xx, y: yy, c };
        }
        if (best) break;
      }
      const bb = best as { x: number; y: number; c: number } | null;
      if (bb) { clock = { x: bb.x, y: bb.y, r }; found = true; break; }
    }
    if (!found) console.warn("ov thought: no clear spot for the clock");
  }
  LAY = { x, y, A, Bh, tail, tagX, tagY, tagTop, s, bx, by, dcx, dcy, rd, clock };
  return LAY;
};
/** the bubble's screen boxes (ov_labels keeps every shot-4 label off them): the cloud, the tag pill, the tail dots, the clock */
export const thoughtRects = (): Rect[] => {
  const L = thoughtLay(), c = L.clock;
  return [
    { x0: L.x - L.A - INK_W, x1: L.x + L.A + INK_W, y0: L.y - L.Bh - INK_W, y1: L.y + L.Bh + INK_W + 14 }, pillAt(L.x, L.y, L.Bh, L.tagTop),
    ...L.tail.map(([x, y, r]) => ({ x0: x - r - 6, x1: x + r + 6, y0: y - r - 6, y1: y + r + 6 })), { x0: c.x - c.r - 8, x1: c.x + c.r + 8, y0: c.y - c.r * 1.25, y1: c.y + c.r * 1.35 },
  ];
};

// ---------------- THE BRAIN ----------------
const LOBES: [number, number, number][] = [[-0.46, -0.22, 0.5], [0.0, -0.4, 0.53], [0.46, -0.22, 0.5], [-0.32, 0.22, 0.5], [0.32, 0.22, 0.5]];
type BrainS = { smug: number; puff: number; crank: number; brace: number; peek: number; shrug: number };
/** an OPEN four-lobe palm turned UP (centre 0, 0; size s): a soft oval palm + four EQUAL round finger lobes along its top edge, no thumb */
const Palm: React.FC<{ s: number }> = ({ s }) => {
  const pr = { rx: 0.17 * s, ry: 0.1 * s }, fr = 0.058 * s, fx = [-0.105, -0.035, 0.035, 0.105].map((v) => v * s), fy = -0.075 * s;
  const sw = 0.045 * s;
  return (
    <g>
      <ellipse rx={pr.rx} ry={pr.ry} fill={P.brain} stroke={P.thoughtRim} strokeWidth={sw} />
      {fx.map((x, i) => <circle key={"o" + i} cx={x} cy={fy - Math.abs(x) * 0.25} r={fr} fill={P.brain} stroke={P.thoughtRim} strokeWidth={sw} />)}
      {fx.map((x, i) => <circle key={"i" + i} cx={x} cy={fy - Math.abs(x) * 0.25} r={fr - sw / 2} fill={P.brain} />)}
      <ellipse rx={pr.rx - sw / 2} ry={pr.ry - sw / 2} fill={P.brain} />
      <ellipse cx={0} cy={0.01 * s} rx={pr.rx * 0.55} ry={pr.ry * 0.4} fill={P.brainHi} opacity={0.7} />
    </g>
  );
};
/** a smooth round mitten (fist, no bumps) */
const Mitt: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g>
    <circle cx={x} cy={y} r={0.135 * s} fill={P.brain} stroke={P.thoughtRim} strokeWidth={0.045 * s} />
    <ellipse cx={x - 0.04 * s} cy={y - 0.045 * s} rx={0.05 * s} ry={0.03 * s} fill={P.brainHi} opacity={0.8} />
  </g>
);
/** a short round arm (an ink-rimmed soft tube) from the shoulder (ax, ay) to the hand (ex, ey), bowing out to side sd */
const Arm: React.FC<{ ax: number; ay: number; ex: number; ey: number; sd: number; s: number }> = ({ ax, ay, ex, ey, sd, s }) => {
  const qx = (ax + ex) / 2 + sd * 0.18 * s, qy = (ay + ey) / 2 + 0.08 * s;
  const d = `M${ax} ${ay} Q${qx} ${qy} ${ex} ${ey}`;
  return (
    <g>
      <path d={d} fill="none" stroke={P.thoughtRim} strokeWidth={s * 0.22} strokeLinecap="round" />
      <path d={d} fill="none" stroke={P.brainDk} strokeWidth={s * 0.13} strokeLinecap="round" />
    </g>
  );
};
/** the brain's body + face + cap (centre 0, 0; half width s) */
const BrainBody: React.FC<{ s: number; B: BrainS }> = ({ s, B }) => {
  const sq = B.brace, flush = B.puff;
  const col = flush > 0.05 ? mixHex(P.brain, "#ff8a8a", 0.35 * flush) : P.brain;
  return (
    <g>
      {LOBES.map(([x, y, r], i) => <circle key={i} cx={x * s} cy={y * s} r={r * s} fill={col} stroke={P.thoughtRim} strokeWidth={0.06 * s} />)}
      {LOBES.map(([x, y, r], i) => <circle key={"f" + i} cx={x * s} cy={y * s} r={r * s - 0.03 * s} fill={col} />)}
      {/* the puffed cheeks: two round balloons bulging out at the sides (NOPE) */}
      {B.puff > 0.02 ? [-1, 1].map((sd) => (
        <g key={"pc" + sd}>
          <circle cx={sd * (0.68 + 0.12 * B.puff) * s} cy={0.1 * s} r={0.24 * s * B.puff} fill={col} stroke={P.thoughtRim} strokeWidth={0.05 * s} />
          <circle cx={sd * (0.68 + 0.12 * B.puff) * s} cy={0.1 * s} r={Math.max(0, 0.24 * s * B.puff - 0.025 * s)} fill={col} />
          <circle cx={sd * (0.66 + 0.12 * B.puff) * s} cy={0.04 * s} r={0.06 * s * B.puff} fill="#ffffff" opacity={0.6} />
        </g>
      )) : null}
      <ellipse cx={-0.52 * s} cy={-0.42 * s} rx={0.17 * s} ry={0.075 * s} fill={P.brainHi} transform={`rotate(-30 ${-0.52 * s} ${-0.42 * s})`} />
      {/* folds: a wavy centre fissure + curly grooves on the lobes */}
      <path d={`M0 ${-0.7 * s} q${0.07 * s} ${0.08 * s} 0 ${0.16 * s} q${-0.07 * s} ${0.08 * s} 0 ${0.16 * s}`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.065} strokeLinecap="round" />
      <path d={`M${-0.86 * s} ${0.12 * s} q${0.1 * s} ${-0.13 * s} ${0.22 * s} ${-0.03 * s} M${0.64 * s} ${0.1 * s} q${0.1 * s} ${-0.13 * s} ${0.22 * s} 0 M${-0.34 * s} ${-0.58 * s} q${0.08 * s} ${0.1 * s} ${0.19 * s} ${0.04 * s} M${0.16 * s} ${-0.56 * s} q${0.1 * s} ${-0.05 * s} ${0.19 * s} ${0.06 * s} M${-0.74 * s} ${-0.3 * s} q${0.12 * s} ${0.02 * s} ${0.17 * s} ${0.12 * s} M${0.58 * s} ${-0.36 * s} q${0.1 * s} ${0.06 * s} ${0.14 * s} ${0.16 * s}`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.055} strokeLinecap="round" />
      {/* the tiny round DRIVING CAP: a soft dome + a round button + a short round front brim (tipped a little) */}
      <g transform={`translate(${-0.04 * s} ${-0.8 * s}) rotate(${6 - 4 * B.smug})`}>
        <path d={`M${-0.42 * s} ${0.16 * s} C${-0.44 * s} ${-0.18 * s} ${0.44 * s} ${-0.18 * s} ${0.42 * s} ${0.16 * s} Z`} fill={P.cap} stroke={P.thoughtRim} strokeWidth={s * 0.055} strokeLinejoin="round" />
        <path d={`M${-0.3 * s} ${0.02 * s} q${0.3 * s} ${-0.1 * s} ${0.6 * s} 0`} fill="none" stroke={P.capDk} strokeWidth={s * 0.04} strokeLinecap="round" />
        <path d={`M${-0.18 * s} ${0.14 * s} C${-0.4 * s} ${0.06 * s} ${-0.72 * s} ${0.1 * s} ${-0.7 * s} ${0.2 * s} C${-0.66 * s} ${0.27 * s} ${-0.32 * s} ${0.26 * s} ${-0.18 * s} ${0.2 * s} Z`} fill={P.capDk} stroke={P.thoughtRim} strokeWidth={s * 0.05} strokeLinejoin="round" />
        <circle cx={0} cy={-0.1 * s} r={0.065 * s} fill={P.capDk} stroke={P.thoughtRim} strokeWidth={s * 0.035} />
        <ellipse cx={-0.18 * s} cy={-0.02 * s} rx={0.08 * s} ry={0.04 * s} fill="#ffffff" opacity={0.55} />
      </g>
      {/* the eyes */}
      {[-1, 1].map((sd) => {
        const ex = sd * 0.27 * s, ey = -0.04 * s, open = sd > 0 && B.peek > 0.4;
        if (open) return (
          <g key={"e" + sd}>
            <circle cx={ex} cy={ey} r={0.17 * s} fill="#ffffff" stroke={P.ink} strokeWidth={s * 0.04} />
            <circle cx={ex - 0.02 * s} cy={ey + 0.02 * s} r={0.075 * s} fill={P.ink} />
            <circle cx={ex - 0.045 * s} cy={ey - 0.01 * s} r={0.025 * s} fill="#ffffff" />
            <path d={`M${ex - 0.14 * s} ${ey - 0.27 * s} q${0.14 * s} ${-0.09 * s} ${0.28 * s} ${-0.01 * s}`} fill="none" stroke={P.ink} strokeWidth={s * 0.05} strokeLinecap="round" />
          </g>
        );
        if (sq > 0.4 || B.puff > 0.5) {
          // squeezed shut (brace) / squinting (puff): a soft ">" / "<" pair of curves pointing at each other
          return <path key={"e" + sd} d={`M${ex + sd * 0.1 * s} ${ey - 0.08 * s} Q${ex - sd * 0.06 * s} ${ey} ${ex + sd * 0.1 * s} ${ey + 0.08 * s}`} fill="none" stroke={P.ink} strokeWidth={s * 0.06} strokeLinecap="round" strokeLinejoin="round" />;
        }
        return (
          <g key={"e" + sd}>
            <ellipse cx={ex} cy={ey} rx={0.075 * s} ry={0.09 * s} fill={P.ink} />
            <circle cx={ex - 0.025 * s} cy={ey - 0.035 * s} r={0.025 * s} fill="#ffffff" />
            {/* smug: heavy half lids over the dots + ONE raised brow */}
            {B.smug > 0.2 ? <path d={`M${ex - 0.11 * s} ${ey - 0.035 * s} L${ex + 0.11 * s} ${ey - 0.035 * s} L${ex + 0.11 * s} ${ey - 0.13 * s} L${ex - 0.11 * s} ${ey - 0.13 * s} Z`} fill={col} opacity={Math.min(1, (B.smug - 0.2) * 2.5)} /> : null}
            {B.smug > 0.2 ? <path d={`M${ex - 0.09 * s} ${ey - 0.04 * s} L${ex + 0.09 * s} ${ey - 0.04 * s}`} stroke={P.ink} strokeWidth={s * 0.035} strokeLinecap="round" opacity={Math.min(1, (B.smug - 0.2) * 2.5)} /> : null}
            {B.smug > 0.2 && sd < 0 ? <path d={`M${ex - 0.1 * s} ${ey - 0.22 * s} q${0.1 * s} ${-0.1 * s} ${0.2 * s} ${-0.02 * s}`} fill="none" stroke={P.ink} strokeWidth={s * 0.045} strokeLinecap="round" opacity={Math.min(1, (B.smug - 0.2) * 2.5)} /> : null}
            {B.shrug > 0.3 ? <path d={`M${ex - 0.09 * s} ${ey - 0.2 * s} q${0.09 * s} ${-0.08 * s} ${0.18 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.045} strokeLinecap="round" opacity={Math.min(1, (B.shrug - 0.3) * 3)} /> : null}
          </g>
        );
      })}
      {/* rosy cheeks */}
      {B.puff < 0.3 ? [-1, 1].map((sd) => <ellipse key={"c" + sd} cx={sd * 0.46 * s} cy={0.08 * s} rx={0.09 * s} ry={0.055 * s} fill={P.cheek} opacity={0.7} />) : null}
      {/* a tiny CLOSED mouth: smile / lopsided smug smile / tight wavy (puff) / flat-pressed (brace) / wavy dunno (shrug) */}
      {B.shrug > 0.3
        ? <path d={`M${-0.14 * s} ${0.15 * s} q${0.07 * s} ${-0.06 * s} ${0.14 * s} 0 q${0.07 * s} ${0.06 * s} ${0.14 * s} ${-0.03 * s}`} fill="none" stroke={P.ink} strokeWidth={s * 0.055} strokeLinecap="round" />
        : B.puff > 0.3
          ? <path d={`M${-0.08 * s} ${0.15 * s} q${0.04 * s} ${-0.04 * s} ${0.08 * s} 0 q${0.04 * s} ${0.04 * s} ${0.08 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.05} strokeLinecap="round" />
          : sq > 0.4
            ? <path d={`M${-0.13 * s} ${0.15 * s} q${0.065 * s} ${-0.04 * s} ${0.13 * s} 0 q${0.065 * s} ${0.04 * s} ${0.13 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.055} strokeLinecap="round" />
            : <path d={`M${-0.13 * s} ${0.11 * s} q${(0.13 + 0.05 * B.smug) * s} ${(0.12 + 0.02 * B.smug) * s} ${0.26 * s} ${-0.05 * B.smug * s}`} fill="none" stroke={P.ink} strokeWidth={s * 0.055} strokeLinecap="round" />}
    </g>
  );
};
/** a hex colour mix */
const mixHex = (a: string, b: string, u: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * u).toString(16).padStart(2, "0")).join("");
};

// ---------------- THE GUESS-O-METER ----------------
/** the needle: a FAT ROUNDED WEDGE from the hub (base half-width w0) to a round tip (radius w1) at length len, angle a (rad from up);
 *  bend (0..1) curves it limp (the droop) */
const needlePath = (len: number, w0: number, w1: number, a: number, bend: number) => {
  const tip = [Math.sin(a) * len, -Math.cos(a) * len], nx = Math.cos(a), ny = Math.sin(a);
  // the limp sag: the mid control point drops (screen down) + the tip falls a little
  const sag = bend * len * 0.62, tx = tip[0] - Math.sign(tip[0] || 1) * sag * 0.25, ty = tip[1] + sag * 1.15;
  const mx = tip[0] * 0.5, my = tip[1] * 0.5 + sag;
  const dx = tx - mx, dy = ty - my, dl = Math.hypot(dx, dy) || 1, px = -dy / dl, py = dx / dl;
  return `M${nx * w0} ${ny * w0} Q${mx + nx * (w0 + w1) * 0.5} ${my + ny * (w0 + w1) * 0.5} ${tx + px * w1} ${ty + py * w1} A${w1} ${w1} 0 1 0 ${tx - px * w1} ${ty - py * w1} Q${mx - nx * (w0 + w1) * 0.5} ${my - ny * (w0 + w1) * 0.5} ${-nx * w0} ${-ny * w0} A${w0} ${w0} 0 1 1 ${nx * w0} ${ny * w0} Z`;
};
const ZA = 1.32;
const arcD = (r: number, a0: number, a1: number) => `M${Math.sin(a0) * r} ${-Math.cos(a0) * r} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${Math.sin(a1) * r} ${-Math.cos(a1) * r}`;
const Dial: React.FC<{ rd: number; ang: number; droop: number; ratchet: number }> = ({ rd, ang, droop, ratchet }) => {
  const a = ang + 0.04 * ratchet, zr = rd * 0.74, zw = rd * 0.2;
  return (
    <g>
      <circle cx={8} cy={12} r={rd} fill={P.thoughtRim} opacity={0.22} />
      <circle r={rd} fill={P.dialFace} stroke={P.dialRim} strokeWidth={INK_W * 1.1} />
      <path d={arcD(zr, -ZA, -0.42)} fill="none" stroke={P.dialQuick} strokeWidth={zw} strokeLinecap="round" />
      <path d={arcD(zr, -0.3, 0.3)} fill="none" stroke="#ffd86a" strokeWidth={zw} strokeLinecap="round" />
      <path d={arcD(zr, 0.42, ZA)} fill="none" stroke={P.dialLong} strokeWidth={zw} strokeLinecap="round" />
      {/* round dot ticks (never bars) */}
      {Array.from({ length: 9 }, (_, i) => -ZA + (i * 2 * ZA) / 8).map((t, i) => <circle key={i} cx={Math.sin(t) * rd * 0.5} cy={-Math.cos(t) * rd * 0.5} r={rd * (i % 4 === 0 ? 0.045 : 0.03)} fill={P.dialRim} />)}
      <path d={needlePath(rd * 0.7, rd * 0.13, rd * 0.055, a, droop)} fill={P.needle} stroke={P.thoughtRim} strokeWidth={INK_W * 0.55} strokeLinejoin="round" />
      <circle r={rd * 0.15} fill={P.dialRim} />
      <circle cx={-rd * 0.04} cy={-rd * 0.05} r={rd * 0.05} fill="#ffffff" opacity={0.5} />
      <ellipse cx={-rd * 0.4} cy={-rd * 0.55} rx={rd * 0.16} ry={rd * 0.08} fill="#ffffff" opacity={0.7} transform={`rotate(-35 ${-rd * 0.4} ${-rd * 0.55})`} />
    </g>
  );
};
/** the tip of the needle (dial-local) at angle a */
const tipAt = (rd: number, a: number): [number, number] => [Math.sin(a) * rd * 0.7, -Math.cos(a) * rd * 0.7];

// ---------------- THE TRIP MAP ----------------
const TripMap: React.FC<{ A: number; Bh: number; k: number; out: boolean }> = ({ A, Bh, k, out }) => {
  if (k <= 0.01) return null;
  const w = A * 1.4, h = Bh * 1.04, x0 = -w / 2, y0 = -h * 0.46;
  // rolled out left -> right; rolled away (out) right -> left
  const cw = w * k;
  const road = `M${x0 + w * 0.08} ${y0 + h * 0.86} C${x0 + w * 0.5} ${y0 + h * 0.98} ${x0 + w * 0.92} ${y0 + h * 0.9} ${x0 + w * 0.9} ${y0 + h * 0.72} S${x0 + w * 0.12} ${y0 + h * 0.66} ${x0 + w * 0.12} ${y0 + h * 0.5} S${x0 + w * 0.88} ${y0 + h * 0.44} ${x0 + w * 0.88} ${y0 + h * 0.3} S${x0 + w * 0.16} ${y0 + h * 0.26} ${x0 + w * 0.2} ${y0 + h * 0.13} S${x0 + w * 0.7} ${y0 + h * 0.04} ${x0 + w * 0.9} ${y0 + h * 0.1}`;
  return (
    <g transform="rotate(-3)">
      <defs><clipPath id="tbMapClip"><rect x={out ? x0 : x0 - 30} y={y0 - 40} width={cw + 30} height={h + 80} /></clipPath></defs>
      <g clipPath="url(#tbMapClip)">
        <rect x={x0 + 8} y={y0 + 12} width={w} height={h} rx={26} fill={P.thoughtRim} opacity={0.15} />
        <rect x={x0} y={y0} width={w} height={h} rx={26} fill={P.map} stroke={P.mapRoad} strokeWidth={6} />
        {[[0.3, 0.2, 0.12], [0.75, 0.62, 0.1], [0.18, 0.78, 0.09], [0.62, 0.15, 0.08], [0.45, 0.52, 0.07]].map(([u, v, r], i) => <circle key={i} cx={x0 + w * u} cy={y0 + h * v} r={w * r} fill={P.grass} opacity={0.32} />)}
        <path d={road} fill="none" stroke={P.mapRoad} strokeWidth={h * 0.075} strokeLinecap="round" strokeLinejoin="round" />
        <path d={road} fill="none" stroke={P.roadLine} strokeWidth={h * 0.016} strokeLinecap="round" strokeDasharray={`${h * 0.03} ${h * 0.035}`} />
        {/* the round HOME pin + the tiny round car at the start, the far round red pin at the end */}
        <circle cx={x0 + w * 0.08} cy={y0 + h * 0.86} r={h * 0.065} fill={P.homeTag} stroke={P.thoughtRim} strokeWidth={5} />
        <circle cx={x0 + w * 0.08} cy={y0 + h * 0.86} r={h * 0.025} fill="#ffffff" />
        <circle cx={x0 + w * 0.2} cy={y0 + h * 0.9} r={h * 0.03} fill={P.carIcon} stroke={P.thoughtRim} strokeWidth={4} />
        <circle cx={x0 + w * 0.9} cy={y0 + h * 0.1} r={h * 0.065} fill={P.dialLong} stroke={P.thoughtRim} strokeWidth={5} />
        <circle cx={x0 + w * 0.9} cy={y0 + h * 0.1} r={h * 0.025} fill="#ffffff" />
      </g>
    </g>
  );
};

// ---------------- THE CLOCK ----------------
const Clock: React.FC<{ k: number; tick: number; shake: number }> = ({ k, tick, shake }) => {
  if (k <= 0.001) return null;
  const L = thoughtLay(), { x, y, r } = L.clock;
  const sc = snap(k);
  return (
    <g transform={`translate(${x} ${y}) rotate(${(shake * 180) / Math.PI}) scale(${sc})`} opacity={ovOp(k)}>
      {/* two round bells + round feet */}
      {[-1, 1].map((sd) => <circle key={"b" + sd} cx={sd * r * 0.62} cy={-r * 0.86} r={r * 0.3} fill={P.clockRim} stroke={P.ink} strokeWidth={7} />)}
      {[-1, 1].map((sd) => <circle key={"f" + sd} cx={sd * r * 0.56} cy={r * 0.98} r={r * 0.17} fill={P.clockRim} stroke={P.ink} strokeWidth={7} />)}
      <circle cx={8} cy={12} r={r} fill={P.ink} opacity={0.25} />
      <circle r={r} fill={P.clockRim} stroke={P.ink} strokeWidth={INK_W} />
      <circle r={r * 0.8} fill={P.clockFace} />
      {Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6).map((a, i) => <circle key={i} cx={Math.sin(a) * r * 0.64} cy={-Math.cos(a) * r * 0.64} r={r * (i % 3 === 0 ? 0.065 : 0.04)} fill={P.ink} />)}
      <path d={`M0 0 L${Math.sin(-0.9) * r * 0.36} ${-Math.cos(-0.9) * r * 0.36}`} stroke={P.clockHand} strokeWidth={r * 0.11} strokeLinecap="round" />
      <path d={`M0 0 L${Math.sin(tick) * r * 0.56} ${-Math.cos(tick) * r * 0.56}`} stroke={P.clockHand} strokeWidth={r * 0.075} strokeLinecap="round" />
      <circle r={r * 0.09} fill={P.dialLong} stroke={P.ink} strokeWidth={4} />
      <ellipse cx={-r * 0.38} cy={-r * 0.42} rx={r * 0.16} ry={r * 0.07} fill="#ffffff" opacity={0.8} transform={`rotate(-40 ${-r * 0.38} ${-r * 0.42})`} />
    </g>
  );
};

/** THE TAIL, re-aimed EVERY frame from the LIVE heads (the cam glides under the static cloud): 3 shrinking dots from the cloud's rim toward
 *  just off BEAN's head's top corner; a dot that would touch ANY face (BEAN's or PAL's, + a margin) is never drawn there: the tail is
 *  shortened toward the cloud until every dot is clear (dots still touching a face at the shortest length are dropped). Falls back to the
 *  static layout tail when the head is off screen / behind the lens. */
const liveTail = (L: Lay, t: number, k: number): [number, number, number][] => {
  const head = (w: "bean" | "pal") => headScr(4, t, w).map((v) => v * 0.75) as [number, number, number];
  const hb = head("bean"), hp = head("pal");
  const ok = (h: [number, number, number]) => isFinite(h[0] + h[1] + h[2]) && h[2] > 0 && h[2] < OW * 0.45;
  if (!ok(hb)) return L.tail;
  const { x, y, A, Bh } = L, a = A * Math.min(1, k), b = Bh * Math.min(1, k);
  const hx = hb[0] + Math.sign(x - hb[0] || 1) * hb[2] * 0.7, hy = hb[1] - hb[2] * 1.25;
  const ang = Math.atan2((hy - y) / b, (hx - x) / a);
  const sx = x + Math.cos(ang) * a * 0.98, sy = y + Math.sin(ang) * b * 0.98;
  const sz = Math.max(0.8, A / (0.3 * OW));
  const faces = [hb, hp].filter(ok);
  // a face's keep-out: the head's round + its hair/ears (wider than tall above, down to the chin)
  // ... and THE MAILBOX (the arrival swing: it boings in frame ON 508; the dots never sit on it)
  const mbx = worldScr(4, t, [MAILBOX_P[0], 0.75, MAILBOX_P[2]], 0.75).map((v) => v * 0.75) as [number, number, number];
  if (mbx[2] > 0 && mbx[2] < OW * 0.4) faces.push(mbx);
  const onFace = (px: number, py: number, r: number) => faces.some(([fx, fy, fr]) => ((px - fx) / (fr * 1.35 + r + 12)) ** 2 + ((py - fy) / (fr * 1.45 + r + 12)) ** 2 < 1);
  const dots = (len: number) => ([[0.18, 30], [0.5, 20], [0.8, 12]] as const).map(([u, r]) => [sx + (hx - sx) * u * len, sy + (hy - sy) * u * len, r * sz] as [number, number, number]);
  for (let len = 1; len >= 0.35; len -= 0.05) { const d = dots(len); if (!d.some(([px, py, r]) => onFace(px, py, r))) return d; }
  return dots(0.35).filter(([px, py, r]) => !onFace(px, py, r));
};

// ---------------- the dial tag pill ----------------
const Tag: React.FC<{ text: string; geo: ReturnType<typeof tagGeo>; k: number; exiting: boolean; col: string; nubX: number; x: number; y: number; up: boolean }> = ({ text, geo, k, exiting, col, nubX, x, y, up }) => {
  if (k <= 0.001) return null;
  // in: a pop with a 4 % overshoot (SETTLED at k = 1); out: a swell + fade
  const sc = exiting ? 1 + 0.08 * (1 - k) : snap(k >= 1 ? 1 : 0.55 + 0.49 * Math.sin((Math.PI / 2) * Math.min(1, k * 1.08)));
  const op = exiting ? clamp(k * 1.4 - 0.1, 0, 1) : clamp(k * 2.2, 0, 1);
  const { w, h, tw, sx } = geo, cap = TAG_CAP;
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`} opacity={op}>
      <rect x={-w / 2 + 9} y={-h / 2 + 13} width={w} height={h} rx={h / 2} fill={P.thoughtRim} opacity={0.3} />
      {/* the nub pointing down at its end of the dial */}
      <circle cx={nubX} cy={up ? -h / 2 - 6 : h / 2 + 6} r={h * 0.17} fill={col} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={col} stroke={P.thoughtRim} strokeWidth={INK_W} />
      <circle cx={nubX} cy={up ? -h / 2 - 6 : h / 2 + 6} r={Math.max(0, h * 0.17 - INK_W * 0.4)} fill={col} />
      <rect x={-w / 2 + 16} y={-h / 2 + 14} width={w - 32} height={h - 28} rx={h / 2 - 14} fill="none" stroke="#ffffff" strokeWidth={5} opacity={0.45} />
      <Word s={text} x={-tw / 2} y={0} cap={cap} fill="#ffffff" stroke={P.thoughtRim} sw={10} sx={sx} />
    </g>
  );
};

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t), Bn = brainAt(t), Mt = meterAt(t), Ck = clockAt(t), Br = braceAt(t);
  if (T.k <= 0.001 && Ck.k <= 0.001) return null;
  const L = thoughtLay(), k = snap(T.k), { A, Bh, s, bx, by, dcx, dcy, rd } = L;
  const lb = lobes(A, Bh);
  // the brain's pose: smug tilt, crank lean (+ a jolt per ratchet), brace hunch + tremble, shrug tilt + lift
  const ratchet = Mt.ratchet, sh = Br.shake > 0 ? (Br.shake - 0.5) * 2 * 3.5 * Bn.brace : 0;
  const rot = -6 * Bn.smug + 6 * Bn.crank + 4 * ratchet - 7 * Bn.shrug;
  const lift = -0.08 * Bn.shrug * s + 0.05 * Bn.brace * s - 0.04 * ratchet * s;
  // the dial: held at the brain's right; in THE SHRUG (arms out) it slides down + right a little, resting
  const dx = dcx + 0.3 * Bn.shrug * s, dy = dcy + 0.62 * Bn.shrug * s;
  const ang = Mt.ang;
  // the arms (short): the LEFT one behind the body to the dial's lower-left rim, the RIGHT one behind the dial to its upper-right rim; brace =
  // both squeeze round the rim; crank = the right mitten ON the needle's tip; shrug = both out, OPEN palms up (the right one above the dial)
  const rr = (rot * Math.PI) / 180, pvX = bx, pvY = by + 0.5 * s;
  // (the left hand's arm starts hidden behind the body's lower right while it holds the dial, from its left side in the shrug)
  const shoulder = (sd: number): [number, number] => { const u = sd < 0 ? 1 - Bn.shrug : 0, x = (sd * 0.72 + u * 1.02) * s, y = by + (0.3 + 0.15 * u) * s - pvY; return [pvX + x * Math.cos(rr) - y * Math.sin(rr), pvY + x * Math.sin(rr) + y * Math.cos(rr) + lift]; };
  const tip = tipAt(rd, ang);
  const rim = (deg: number): [number, number] => { const a = (deg * Math.PI) / 180; return [dx + Math.cos(a) * rd * 0.97, dy + Math.sin(a) * rd * 0.97]; };
  const mixP = (p: [number, number], q: [number, number], u: number): [number, number] => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
  const hand = (sd: number): [number, number] => {
    let p = sd < 0 ? rim(145) : rim(-35);
    p = mixP(p, sd < 0 ? rim(162) : rim(-62), Bn.brace);
    if (sd > 0) p = mixP(p, [dx + tip[0] + 0.02 * s, dy + tip[1] - 0.02 * s], Bn.crank);
    // THE SHRUG (symmetric): phase a (shrug 0..0.45) the left mitten slips LOW behind the body to its left side (hidden, never across the
    // face) to its low left side while the right one lets go of the dial to the matching low right side; phase b (0.45..1) BOTH rise up
    // together, mirror-symmetric, to the same height (palms open together)
    if (Bn.shrug > 0) {
      const ea = smooth01(Bn.shrug / 0.45), eb = smooth01((Bn.shrug - 0.45) / 0.55), yUp = by - 0.4 * s + lift;
      if (sd < 0) { const low: [number, number] = [bx + (0.71 - 2.03 * ea) * s, by + (0.62 - 0.32 * ea) * s + lift]; p = mixP(mixP(p, low, Math.min(1, ea * 3)), [bx - 1.32 * s, yUp], eb); }
      else p = mixP(mixP(p, [bx + 1.32 * s, by + 0.3 * s + lift], ea), [bx + 1.32 * s, yUp], eb);
    }
    return [p[0] + (Bn.brace > 0.3 ? sh * 0.6 : 0), p[1]];
  };
  const palmK = clamp((Bn.shrug - 0.45) / 0.2, 0, 1);
  /** the left mitten is behind the body while it slips across (phase a) */
  const leftBehind = Bn.shrug > 0.02 && Bn.shrug < 0.45;
  // the ratchet click puffs at the needle tip (round, never ticks)
  let click = 0, clickF = 0;
  for (const r of RATCHETS) if (f >= r && f < r + 6) { click = 1 - (f - r) / 6; clickF = r; }
  const sweat = Bn.brace > 0.3 && Bn.peek < 0.5;
  const tagQuickExit = f >= 366, tagLongExit = f >= 531;
  const arm = (sd: number) => { const [ax, ay] = shoulder(sd), [ex, ey] = hand(sd); return <Arm key={"a" + sd} ax={ax} ay={ay} ex={ex} ey={ey} sd={sd} s={s} />; };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {T.k > 0.001 ? (
          <g opacity={ovOp(T.k)}>
            {liveTail(L, t, k).map(([x, y, r], i) => <g key={i}><circle cx={x + 5} cy={y + 8} r={r * Math.min(1, k)} fill={P.thoughtRim} opacity={0.22} /><circle cx={x} cy={y} r={r * Math.min(1, k)} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W - 2 - i * 2} /></g>)}
            <g transform={`translate(${L.x} ${L.y}) scale(${k})`}>
              {lb.map((l, i) => <circle key={"s" + i} cx={l.x + 9} cy={l.y + 15} r={l.r} fill={P.thoughtRim} opacity={0.22} />)}
              {lb.map((l, i) => <circle key={"o" + i} cx={l.x} cy={l.y} r={l.r} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W} />)}
              <ellipse rx={A - Bh * 0.3} ry={Bh * 0.7} fill={P.thought} />
              {lb.map((l, i) => <circle key={"i" + i} cx={l.x} cy={l.y} r={l.r - INK_W / 2} fill={P.thought} />)}
              <TripMap A={A} Bh={Bh} k={T.map} out={f >= 372} />
              {T.brain > 0.001 ? (
                <g transform={`translate(${sh} 0) scale(${snap(T.brain)})`}>
                  {/* the left arm behind the body, the body, the right arm behind the dial, the dial, then the hands on top */}
                  {arm(-1)}
                  {leftBehind ? (() => { const [ex, ey] = hand(-1); return <Mitt key="hL" x={ex} y={ey} s={s} />; })() : null}
                  <g transform={`translate(0 ${lift}) rotate(${rot} ${pvX} ${pvY}) translate(${bx} ${by})`}>
                    <BrainBody s={s} B={Bn} />
                    {sweat ? [-1, 1].map((sd) => <path key={"sw" + sd} d={`M${sd * 0.9 * s} ${-0.66 * s} q${sd * 0.08 * s} ${0.13 * s} 0 ${0.19 * s} q${-sd * 0.08 * s} ${-0.06 * s} 0 ${-0.19 * s} Z`} fill={P.sweat} stroke={P.thoughtRim} strokeWidth={4} opacity={Math.min(1, (Bn.brace - 0.3) * 3)} />) : null}
                  </g>
                  {arm(1)}
                  <g transform={`translate(${dx} ${dy})`}><Dial rd={rd} ang={ang} droop={Mt.droop} ratchet={ratchet} /></g>
                  {click > 0 ? [0, 1, 2].map((i) => { const a = ang + (i - 1) * 0.7, q = rd * (0.12 + 0.18 * (1 - click)); return <circle key={"ck" + i + clickF} cx={dx + tip[0] + Math.sin(a) * q} cy={dy + tip[1] - Math.cos(a) * q} r={rd * 0.05 * (0.4 + click)} fill="#ffffff" stroke={P.thoughtRim} strokeWidth={3} opacity={click} />; }) : null}
                  {[-1, 1].filter((sd) => !(sd < 0 && leftBehind)).map((sd) => {
                    const [ex, ey] = hand(sd);
                    return palmK > 0.5
                      ? <g key={"h" + sd} transform={`translate(${ex} ${ey}) rotate(${sd * 12})`}><Palm s={s * 1.15} /></g>
                      : <Mitt key={"h" + sd} x={ex} y={ey} s={s} />;
                  })}
                </g>
              ) : null}
            </g>
            <Tag text="QUICK?" geo={TAGS.quick} k={Mt.quick} exiting={tagQuickExit} col={P.dialQuick} nubX={clamp(L.x + dcx - rd * 0.6 - L.tagX, -TAGS.quick.w / 2 + 40, TAGS.quick.w / 2 - 40)} x={L.tagX} y={L.tagY} up={!L.tagTop} />
            <Tag text="LONG DRIVE" geo={TAGS.long} k={Mt.long} exiting={tagLongExit} col={P.dialLong} nubX={clamp(L.x + dcx + rd * 0.6 - L.tagX, -TAGS.long.w / 2 + 40, TAGS.long.w / 2 - 40)} x={L.tagX} y={L.tagY} up={!L.tagTop} />
          </g>
        ) : null}
        <Clock k={Ck.k} tick={Ck.tick} shake={Ck.shake} />
      </svg>
    </AbsoluteFill>
  );
};
