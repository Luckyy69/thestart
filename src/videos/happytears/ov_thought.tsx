// OWNER: agent b (overlays). THE THOUGHT BUBBLE = THE MEME "THE FEELINGS BRAKE" (shot 4; wired by the lead in Happytears.tsx above the
// labels). The spec (lead):
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = centre x, y, radius as a fraction of the frame WIDTH): a big round fluffy THOUGHT CLOUD (round
//     lobes, white, a thick ink rim, a soft drop shadow) above BEAN's head, its tail = 3 shrinking round dots down toward his head (faceOf).
//     Pops in 320-326, SETTLED from 326, held to 590, out 590-596 (swell + fade: never a speck).
//   THE BRAIN (thoughtAt.brain / brainAt): a round pink-orange BRAIN blob (round lobes, curly grooves, dot eyes, a tiny CLOSED smile) in a
//     tiny round blue CAP (a dome + a short round brim; never glasses, never a pacifier shape), short round arms with round mittens. excited
//     396-420 (eyes wide + sparkly), calm 420-512 (half-lidded "I got this"), worry 528-566 (eyes narrow).
//   THE DASHBOARD (thoughtAt.dash): THE FEELINGS GAUGE (gaugeAt: a round half-dial, blue (sad) | green MIDDLE (balance) | red (too big), a fat
//     round-tipped needle, a drawn HEART at its hub, NO words; RATCHETS click it into the red 370-398 (a little tick bump each), OVERSHOOT ON
//     "big" 400, red zone glowing + round sparkle hearts bursting out 398-424; back to the middle by "down" 505; creeps up 518-566; SNAPS back
//     after THE BONK 577-583), a little round WATERING CAN (dripAt: THE BRAIN picks it up 420-428, tips it over the gauge's round cup 433-441,
//     ONE round blue tear drop falls 442-448, "plink" ring ON 448, sets it down 460-470) and THE BRAKE DOME (brakeAt: a big round red dome on a
//     low base; THE BRAIN winds up both arms 564-574, both open palms slam DOWN on it ON 577 (BONK: the dome squashes + flashes), held 577-586).
// Rules: never over a face; the watermark corner + the hook band stay clear; NO text inside the bubble; no open mouth.
// BUILT (agent b) (from Tripback's QA-fixed GUESS-O-METER bubble + its QA lessons A5 / A6 / A7 / B6 / B8 and Tongue's A3):
//   - BIG + CLEAR (B8): a WIDE oval cloud (half sizes A x 0.66 A, 12 round lobes), as big as the framing allows: A from 0.42 of the frame
//     width down a ladder, placed ONCE (static over 320-596) by its own oval-exact solve, clear of every face (+ the bodies when it can), the
//     caption band and the watermark corner, its bottom no lower than BEAN's chin, inside 0.06-0.94 of the width (B6: never at an edge).
//   - PEAK-WIDTH BUDGET (A7): the pop's x scale is capped so the cloud's outline never passes 0.86 of the frame width (a vertical-only
//     squash-bounce when the cloud is at its width budget); the y bounce stays.
//   - LIVE TAIL (A5): the 3 tail dots are re-aimed EVERY frame at BEAN's live head (cast headScr: he flails, the puppy hops to his shoulder),
//     from the cloud's rim to just off his head's top corner; if a dot would touch the puppy's / PAL's / BEAN's face it tries the other
//     corner, then a shorter tail. thoughtRects() unions the tail over the whole hold (labels keep off it).
//   - THE CONTENTS fill the cloud: THE BRAIN left of centre (~0.3 of the frame width) standing BEHIND THE BRAKE DOME (the dome right under
//     its chin like a dashboard button: the press is a SHORT move down, never a long reach), THE FEELINGS GAUGE big at its right (cup on the
//     gauge's upper-left rim, right under where the can's spout tips), the little WATERING CAN resting on the bubble floor between them.
//   - THE BRAIN: lobes + a fissure + curly folds + a shine, a tiny round BLUE CAP (dome, button, short round brim); dot eyes with a shine,
//     rosy cheeks, ALWAYS a closed mouth. Moods: excited (big round sparkly eyes, a wide closed grin, a little bounce), calm (heavy half lids,
//     a smug lopsided smile, a slow tilt), worry (small eyes, brows up in the middle, a wavy mouth, one round sweat drop, a tiny tremble),
//     wind-up (determined brows), the brake (eyes squeezed happy arcs after THE BONK).
//   - THE ARMS (Tongue A3 / Tripback A6): short FAT ink-rimmed tubes (never a thin stick), smooth round mittens at rest / on the can handle;
//     BOTH hands open into four-lobe palms TOGETHER (wind-up: palms up at shoulder height OUTSIDE the body; the press: palms flat DOWN on
//     the dome top) and travel out-and-down round the body (a waypoint at its lower sides), never across or near its face.
//   - THE GAUGE: a cream half-dial on a round base, thick blue | green | red zone arcs (the red one swelling + a soft red halo as it
//     glows), round dot ticks (never bars), the needle a FAT ROUNDED WEDGE (round hub, round tip), a pink drawn HEART hub, a round teal CUP on
//     the upper-left rim (a plink ring ON 448), round click puffs at the needle tip per RATCHET, round hearts floating up out of the red
//     zone 398-424.
//   - THE BRAKE DOME: a big glossy round red dome on a low dark round base; press squashes it (wider + lower), THE BONK flashes it (a pale
//     halo) + a ring of round sparkle dots + a soft round ring wave (all ROUND: no spikes).
//   - THE CAN: a round teal can, a SHORT fat rounded spout (a stubby round cone with a round rose: never a long tube) pointing at the gauge,
//     a round hoop handle the mitten grips; picked up off the floor 420-428, tipped 433-441 (the spout dips over the cup), set down 460-470.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thoughtAt, brainAt, gaugeAt, dripAt, brakeAt, ovOp, HY_PAL, THOUGHT_SCR, FPS, cycSin, RATCHETS } from "./story";
import { OW, OH, OM, snap, facesOver, faceOf, bodiesOver, CAP_BAND, Rect, hits } from "./ov_kit";
import { headScr } from "./cast";

const P = HY_PAL;
const INK_W = 11;
const SHOT = 4, F0 = 320, F1 = 596;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const sm = (x: number) => { const u = clamp(x, 0, 1); return u * u * (3 - 2 * u); };
type Pt = [number, number];
const mixP = (p: Pt, q: Pt, u: number): Pt => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
/** the cloud: half width A, half height Bh = CLOUD_AR x A */
const CLOUD_AR = 0.66;
/** the cloud's 12 round lobes on an oval (outer edge = A x Bh) */
const lobes = (A: number, Bh: number) => Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 + 0.13, r = Bh * (0.31 + 0.05 * ((i * 7) % 3));
  return { x: Math.cos(a) * (A - r), y: Math.sin(a) * (Bh - r), r };
});
/** the watermark corner, exactly (x < .39, y < .125 of the frame) + a hair */
const WMP: Rect = { x0: 0, x1: 0.4 * OW, y0: 0, y1: 0.128 * OH };
/** does the cloud's oval (centre x, y; half sizes A, Bh; + margin m) touch the rect? */
const ovalHits = (x: number, y: number, A: number, Bh: number, o: Rect, m: number) => {
  const px = clamp(x, o.x0, o.x1), py = clamp(y, o.y0, o.y1);
  return ((px - x) / (A + m)) ** 2 + ((py - y) / (Bh + m)) ** 2 < 1;
};
const A_MAX = 0.42, A_MIN = 0.22;

// ---------------- the contents' layout (cloud-local, in units of the brain's half width s) ----------------
/** the contents' box around the brain centre (x: -1.38 .. 3.52 s, y: -1.16 .. 1.5 s) */
const CX0 = -1.38, CX1 = 3.52, CY0 = -1.16, CY1 = 1.5;
/** brain-local anchors (x s): shoulders, rest hands, the wind-up palms, the dome, the gauge, the can */
const SHOULDER: Pt = [0.6, 0.26], REST: Pt = [0.86, 0.56], WIND: Pt = [1.14, -0.12], LOWWAY: Pt = [1.04, 0.66];
/** the dome: its base middle at DOME_Y (its apex ~0.73 s: right under the brain's bottom lobes, well below its mouth) */
const DOME_Y = 1.28, DOME_R = 0.56, DOME_PRESS_X = 0.24;
const GX = 2.62, GY = 0.7, GR = 0.9;
/** the cup on the gauge's upper-left rim (150 deg) */
const CUP: Pt = [GX + Math.cos((150 * Math.PI) / 180) * GR * 1.02, GY - Math.sin((150 * Math.PI) / 180) * GR * 1.02];
/** the can (size CS): its spout tip (can-local, untilted) + the handle grip; the full tilt (deg, clockwise: the spout dips right) */
const CS = 0.52, CAN_TILT = 38;
const SPOUT: Pt = [0.86 * CS, -0.36 * CS], GRIP: Pt = [-0.62 * CS, 0];
const rot = (p: Pt, deg: number): Pt => { const a = (deg * Math.PI) / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; };
/** the can's held centre: its spout tip at full tilt sits 0.18 s above the cup */
const CAN_HOLD: Pt = (() => { const sp = rot(SPOUT, CAN_TILT); return [CUP[0] - sp[0], CUP[1] - 0.18 - sp[1]]; })();
/** the can's resting centre on the bubble floor (right of the dome, under the gauge's left) */
const CAN_REST: Pt = [1.2, 1.14];

type Lay = { x: number; y: number; A: number; Bh: number; s: number; bx: number; by: number; side: number };
let LAY: Lay | null = null;
/** THE BUBBLE's layout (once; static on the hold): the BIGGEST cloud clear of every face (+ every body when it can) over 320-596, its
 *  bottom no lower than BEAN's chin, clear of the watermark corner (the cloud tested as its true oval) + the caption band, inside 0.06-0.94
 *  of the width; then (a very tight framing) the least face overlap at the smallest size. */
export const thoughtLay = (): Lay => {
  if (LAY) return LAY;
  const faces = facesOver(F0, F1), bodies = bodiesOver(F0, F1), hd = faceOf("bean", F0, F1);
  const maxY = hd[1] + hd[2] * 1.1;
  const cx = THOUGHT_SCR[0] * OW, cy = THOUGHT_SCR[1] * OH;
  const top = 0.03 * OH, M = 14, XL = 0.06 * OW + INK_W;
  let pick: { x: number; y: number; A: number } | null = null;
  const tryAt = (obs: Rect[], A: number) => {
    const Bh = A * CLOUD_AR, ext = INK_W + 4;
    let best: { x: number; y: number; c: number } | null = null;
    for (let y = top + Bh; y <= Math.min(maxY, CAP_BAND.y0) - Bh - 14; y += 6) {
      for (let x = XL + A; x <= OW - XL - A; x += 8) {
        if (ovalHits(x, y, A, Bh + 8, WMP, ext + 6)) continue;
        if (obs.some((o) => ovalHits(x, y + 6, A, Bh + 8, o, ext + M))) continue;
        const c = Math.abs(y - cy) * 0.5 + Math.abs(x - cx) * 1.2;
        if (!best || c < best.c) best = { x, y, c };
      }
    }
    return best;
  };
  for (const obs of [[...faces, ...bodies], faces]) {
    for (let a = A_MAX; a >= A_MIN - 1e-6 && !pick; a -= 0.01) {
      const p = tryAt(obs, a * OW);
      if (p) pick = { x: p.x, y: p.y, A: a * OW };
    }
    if (pick) break;
  }
  if (!pick) {
    // a very tight framing: the smallest cloud at the least face overlap (the cam pass should leave room above BEAN)
    const A = A_MIN * OW, Bh = A * CLOUD_AR;
    let best = Infinity;
    const ov = (r: Rect, b: Rect) => Math.max(0, Math.min(r.x1, b.x1) - Math.max(r.x0, b.x0)) * Math.max(0, Math.min(r.y1, b.y1) - Math.max(r.y0, b.y0));
    for (let y = top + Bh; y <= OH * 0.6; y += 8) for (let x = XL + A; x <= OW - XL - A; x += 12) {
      const b = { x0: x - A, x1: x + A, y0: y - Bh, y1: y + Bh };
      const v = faces.reduce((q, o) => q + ov(b, o) * 40, 0) + ov(b, WMP) * 8 + Math.abs(y - cy) * 0.3;
      if (v < best) { best = v; pick = { x, y, A }; }
    }
    console.warn("ov thought: no clear spot for the bubble");
  }
  const { x, y, A } = pick!, Bh = A * CLOUD_AR;
  // the contents: as big as the cloud's inner band allows
  const cTop = -Bh * 0.84, cBot = Bh * 0.86, Wc = 2 * (A - 0.2 * Bh), Hc = cBot - cTop;
  const s = Math.min(Hc / (CY1 - CY0), Wc / (CX1 - CX0));
  const bx = -((CX0 + CX1) / 2) * s, by = (cTop + cBot) / 2 - ((CY0 + CY1) / 2) * s;
  LAY = { x, y, A, Bh, s, bx, by, side: Math.sign(x - hd[0]) || 1 };
  return LAY;
};

// ---------------- THE LIVE TAIL (Tripback A5) ----------------
type Dot = [number, number, number];
/** a face box (screen px, 1080 x 1920) from a live head [x, y, r] */
const faceBox = (h: number[]): Rect => ({ x0: h[0] - h[2] * 1.1, x1: h[0] + h[2] * 1.1, y0: h[1] - h[2] * 1.15, y1: h[1] + h[2] * 1.0 });
const okHead = (h: number[]) => isFinite(h[0] + h[1] + h[2]) && h[2] > 0 && h[2] < OW * 0.45;
/** the tail dots at frame f: from the cloud's rim to just off BEAN's live head-top corner (the near corner; else the far one; else shorter) */
export const tailAt = (f: number): Dot[] => {
  const L = thoughtLay(), t = f / FPS;
  const hd = headScr(SHOT, t, "bean").map((v) => v * 0.75);
  if (!okHead(hd)) return [];
  const others = (["pup", "pal"] as const).map((w) => headScr(SHOT, t, w).map((v) => v * 0.75)).filter(okHead).map(faceBox);
  const own: Rect = { x0: hd[0] - hd[2] * 1.05, x1: hd[0] + hd[2] * 1.05, y0: hd[1] - hd[2] * 1.0, y1: hd[1] + hd[2] * 1.0 };
  const k = Math.max(0.8, L.A / (0.3 * OW));
  const make = (side: number, reach: number): Dot[] => {
    const hx = hd[0] + side * hd[2] * 0.62, hy = hd[1] - hd[2] * 1.28;
    const ang = Math.atan2((hy - L.y) / L.Bh, (hx - L.x) / L.A);
    const sx = L.x + Math.cos(ang) * L.A * 0.97, sy = L.y + Math.sin(ang) * L.Bh * 0.97;
    // the tail runs from the rim toward the aim point, never past it (and never back into the cloud)
    if ((hx - L.x) ** 2 / L.A ** 2 + (hy - L.y) ** 2 / L.Bh ** 2 < 1.05) return [];
    return ([[0.2, 30], [0.5, 20], [0.8, 12]] as const).map(([u, r]) => [sx + (hx - sx) * u * reach, sy + (hy - sy) * u * reach, r * k] as Dot);
  };
  const clear = (D: Dot[]) => D.every(([x, y, r]) => { const R = { x0: x - r, x1: x + r, y0: y - r, y1: y + r }; return !hits(R, own, 6) && !others.some((o) => hits(R, o, 6)); });
  for (const [sd, reach] of [[L.side, 1], [-L.side, 1], [L.side, 0.72], [-L.side, 0.72], [L.side, 0.5]] as const) {
    const D = make(-sd, reach);
    if (D.length && clear(D)) return D;
  }
  // nothing fully clear: keep only the dots that are clear (the near-rim ones), never a dot on a face
  return make(-L.side, 0.72).filter((d) => clear([d]));
};
/** the bubble's screen boxes (ov_labels keeps every shot-4 label off them): the cloud + the tail over the whole hold */
let RECTS: Rect[] | null = null;
export const thoughtRects = (): Rect[] => {
  if (RECTS) return RECTS;
  const L = thoughtLay(), out: Rect[] = [{ x0: L.x - L.A - INK_W, x1: L.x + L.A + INK_W, y0: L.y - L.Bh - INK_W, y1: L.y + L.Bh + INK_W + 14 }];
  for (let f = F0 + 6; f <= 590; f += 8) for (const [x, y, r] of tailAt(f)) out.push({ x0: x - r - 6, x1: x + r + 6, y0: y - r - 6, y1: y + r + 6 });
  RECTS = out;
  return out;
};

// ---------------- THE BRAIN ----------------
const LOBES: [number, number, number][] = [[-0.46, -0.22, 0.5], [0.0, -0.4, 0.53], [0.46, -0.22, 0.5], [-0.32, 0.22, 0.5], [0.32, 0.22, 0.5]];
type Mood = { excited: number; calm: number; worry: number; wind: number; relief: number };
/** an OPEN four-lobe palm (centre 0, 0; size s): a soft oval palm + four EQUAL round finger lobes along its top edge, no thumb (rotate 180
 *  for a palm pressing DOWN: the lobes point down over the dome) */
const Palm: React.FC<{ s: number }> = ({ s }) => {
  const pr = { rx: 0.17 * s, ry: 0.11 * s }, fr = 0.06 * s, fx = [-0.105, -0.035, 0.035, 0.105].map((v) => v * s), fy = -0.08 * s, sw = 0.045 * s;
  return (
    <g>
      <ellipse rx={pr.rx} ry={pr.ry} fill={P.brain} stroke={P.thoughtRim} strokeWidth={sw} />
      {fx.map((x, i) => <circle key={"o" + i} cx={x} cy={fy - Math.abs(x) * 0.25} r={fr} fill={P.brain} stroke={P.thoughtRim} strokeWidth={sw} />)}
      {fx.map((x, i) => <circle key={"i" + i} cx={x} cy={fy - Math.abs(x) * 0.25} r={fr - sw / 2} fill={P.brain} />)}
      <ellipse rx={pr.rx - sw / 2} ry={pr.ry - sw / 2} fill={P.brain} />
      <ellipse cx={0} cy={0.015 * s} rx={pr.rx * 0.55} ry={pr.ry * 0.4} fill={P.brainHi} opacity={0.7} />
    </g>
  );
};
/** a smooth round mitten (no bumps) */
const Mitt: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g>
    <circle cx={x} cy={y} r={0.14 * s} fill={P.brain} stroke={P.thoughtRim} strokeWidth={0.045 * s} />
    <ellipse cx={x - 0.04 * s} cy={y - 0.045 * s} rx={0.05 * s} ry={0.03 * s} fill={P.brainHi} opacity={0.8} />
  </g>
);
/** a short FAT round arm (an ink-rimmed soft tube) from the shoulder (ax, ay) to the hand (ex, ey), bowing out to side sd */
const Arm: React.FC<{ a: Pt; e: Pt; sd: number; s: number }> = ({ a, e, sd, s }) => {
  const qx = (a[0] + e[0]) / 2 + sd * 0.14 * s, qy = (a[1] + e[1]) / 2 + 0.06 * s;
  const d = `M${a[0]} ${a[1]} Q${qx} ${qy} ${e[0]} ${e[1]}`;
  return (
    <g>
      <path d={d} fill="none" stroke={P.thoughtRim} strokeWidth={s * 0.25} strokeLinecap="round" />
      <path d={d} fill="none" stroke={P.brainDk} strokeWidth={s * 0.16} strokeLinecap="round" />
    </g>
  );
};
/** the brain's body + face + cap (centre 0, 0; half width s) */
const BrainBody: React.FC<{ s: number; M: Mood; blink: number }> = ({ s, M, blink }) => {
  const col = P.brain, ink = P.ink;
  const happyShut = M.relief > 0.4, det = M.wind > 0.3 && !happyShut, exc = M.excited > 0.3 && !happyShut && !det;
  return (
    <g>
      {LOBES.map(([x, y, r], i) => <circle key={i} cx={x * s} cy={y * s} r={r * s} fill={col} stroke={P.thoughtRim} strokeWidth={0.06 * s} />)}
      {LOBES.map(([x, y, r], i) => <circle key={"f" + i} cx={x * s} cy={y * s} r={r * s - 0.03 * s} fill={col} />)}
      <ellipse cx={-0.52 * s} cy={-0.42 * s} rx={0.17 * s} ry={0.075 * s} fill={P.brainHi} transform={`rotate(-30 ${-0.52 * s} ${-0.42 * s})`} />
      {/* folds: a wavy centre fissure + curly grooves on the lobes */}
      <path d={`M0 ${-0.74 * s} q${0.07 * s} ${0.08 * s} 0 ${0.16 * s} q${-0.07 * s} ${0.08 * s} 0 ${0.14 * s}`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.065} strokeLinecap="round" />
      <path d={`M${-0.86 * s} ${0.12 * s} q${0.1 * s} ${-0.13 * s} ${0.22 * s} ${-0.03 * s} M${0.64 * s} ${0.1 * s} q${0.1 * s} ${-0.13 * s} ${0.22 * s} 0 M${-0.36 * s} ${-0.6 * s} q${0.08 * s} ${0.1 * s} ${0.19 * s} ${0.04 * s} M${0.17 * s} ${-0.58 * s} q${0.1 * s} ${-0.06 * s} ${0.2 * s} ${0.05 * s} M${-0.5 * s} ${0.5 * s} q${0.12 * s} ${-0.1 * s} ${0.24 * s} 0 M${0.26 * s} ${0.52 * s} q${0.12 * s} ${-0.1 * s} ${0.22 * s} ${0.02 * s}`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.055} strokeLinecap="round" />
      {/* the tiny round BLUE CAP: a soft dome + a round button + a short round front brim */}
      <g transform={`translate(${-0.04 * s} ${-0.84 * s}) rotate(${6 - 8 * M.calm})`}>
        <path d={`M${-0.42 * s} ${0.16 * s} C${-0.44 * s} ${-0.2 * s} ${0.44 * s} ${-0.2 * s} ${0.42 * s} ${0.16 * s} Z`} fill={P.cap} stroke={P.thoughtRim} strokeWidth={s * 0.055} strokeLinejoin="round" />
        <path d={`M${-0.3 * s} ${0.02 * s} q${0.3 * s} ${-0.1 * s} ${0.6 * s} 0`} fill="none" stroke={P.capDk} strokeWidth={s * 0.04} strokeLinecap="round" />
        <path d={`M${0.18 * s} ${0.14 * s} C${0.4 * s} ${0.06 * s} ${0.72 * s} ${0.1 * s} ${0.7 * s} ${0.2 * s} C${0.66 * s} ${0.27 * s} ${0.32 * s} ${0.26 * s} ${0.18 * s} ${0.2 * s} Z`} fill={P.capDk} stroke={P.thoughtRim} strokeWidth={s * 0.05} strokeLinejoin="round" />
        <circle cx={0} cy={-0.11 * s} r={0.065 * s} fill={P.capDk} stroke={P.thoughtRim} strokeWidth={s * 0.035} />
        <ellipse cx={-0.18 * s} cy={-0.03 * s} rx={0.08 * s} ry={0.04 * s} fill="#ffffff" opacity={0.55} />
      </g>
      {/* the eyes */}
      {[-1, 1].map((sd) => {
        const ex = sd * 0.27 * s, ey = -0.04 * s;
        if (happyShut || blink > 0.5) {
          // happy squeezed arcs (after THE BONK) / a blink: soft upside-down "U" curves
          return <path key={"e" + sd} d={`M${ex - 0.1 * s} ${ey + 0.03 * s} Q${ex} ${ey - 0.1 * s} ${ex + 0.1 * s} ${ey + 0.03 * s}`} fill="none" stroke={ink} strokeWidth={s * 0.06} strokeLinecap="round" />;
        }
        if (exc) {
          const R = 0.15 * s * (0.8 + 0.2 * M.excited);
          return (
            <g key={"e" + sd}>
              <circle cx={ex} cy={ey} r={R} fill="#ffffff" stroke={ink} strokeWidth={s * 0.04} />
              <circle cx={ex} cy={ey + 0.02 * s} r={R * 0.62} fill={ink} />
              <circle cx={ex - R * 0.28} cy={ey - R * 0.22} r={R * 0.26} fill="#ffffff" />
              <circle cx={ex + R * 0.22} cy={ey + R * 0.28} r={R * 0.12} fill="#ffffff" />
            </g>
          );
        }
        const er = M.worry > 0.3 ? 0.06 : 0.075;
        return (
          <g key={"e" + sd}>
            <ellipse cx={ex} cy={ey} rx={er * s} ry={(er + 0.015) * s} fill={ink} />
            <circle cx={ex - 0.025 * s} cy={ey - 0.035 * s} r={0.025 * s} fill="#ffffff" />
            {/* calm: heavy half lids over the dots (a smug "I got this") */}
            {M.calm > 0.2 ? <path d={`M${ex - 0.11 * s} ${ey - 0.02 * s} L${ex + 0.11 * s} ${ey - 0.02 * s} L${ex + 0.11 * s} ${ey - 0.14 * s} L${ex - 0.11 * s} ${ey - 0.14 * s} Z`} fill={col} opacity={Math.min(1, (M.calm - 0.2) * 2.5)} /> : null}
            {M.calm > 0.2 ? <path d={`M${ex - 0.095 * s} ${ey - 0.025 * s} L${ex + 0.095 * s} ${ey - 0.025 * s}`} stroke={ink} strokeWidth={s * 0.035} strokeLinecap="round" opacity={Math.min(1, (M.calm - 0.2) * 2.5)} /> : null}
            {/* worry: brows UP in the middle; wind-up: determined brows DOWN in the middle */}
            {M.worry > 0.2 ? <path d={`M${ex - sd * 0.1 * s} ${ey - 0.2 * s} L${ex + sd * 0.1 * s} ${ey - 0.15 * s}`} stroke={ink} strokeWidth={s * 0.045} strokeLinecap="round" opacity={Math.min(1, (M.worry - 0.2) * 3)} /> : null}
            {det ? <path d={`M${ex - sd * 0.1 * s} ${ey - 0.15 * s} L${ex + sd * 0.1 * s} ${ey - 0.22 * s}`} stroke={ink} strokeWidth={s * 0.05} strokeLinecap="round" /> : null}
          </g>
        );
      })}
      {/* rosy cheeks */}
      {[-1, 1].map((sd) => <ellipse key={"c" + sd} cx={sd * 0.47 * s} cy={0.1 * s} rx={0.09 * s} ry={0.055 * s} fill={P.cheek} opacity={0.75 + 0.25 * M.excited} />)}
      {/* a tiny CLOSED mouth: wide grin (excited) / smug lopsided (calm) / wavy (worry) / firm (wind-up) / smile */}
      {exc
        ? <path d={`M${-0.17 * s} ${0.12 * s} Q0 ${0.3 * s} ${0.17 * s} ${0.12 * s}`} fill="none" stroke={ink} strokeWidth={s * 0.06} strokeLinecap="round" />
        : M.worry > 0.3
          ? <path d={`M${-0.13 * s} ${0.17 * s} q${0.065 * s} ${-0.05 * s} ${0.13 * s} 0 q${0.065 * s} ${0.05 * s} ${0.13 * s} 0`} fill="none" stroke={ink} strokeWidth={s * 0.05} strokeLinecap="round" />
          : det
            ? <path d={`M${-0.11 * s} ${0.16 * s} Q0 ${0.19 * s} ${0.11 * s} ${0.16 * s}`} fill="none" stroke={ink} strokeWidth={s * 0.06} strokeLinecap="round" />
            : <path d={`M${-0.13 * s} ${0.11 * s} q${(0.13 + 0.05 * M.calm) * s} ${(0.13 + 0.02 * M.calm) * s} ${0.26 * s} ${-0.06 * M.calm * s}`} fill="none" stroke={ink} strokeWidth={s * 0.055} strokeLinecap="round" />}
      {/* worry: one round sweat drop by its temple */}
      {M.worry > 0.3 ? <path d={`M${0.86 * s} ${-0.62 * s} q${0.08 * s} ${0.13 * s} 0 ${0.19 * s} q${-0.08 * s} ${-0.06 * s} 0 ${-0.19 * s} Z`} fill={P.sweat} stroke={P.thoughtRim} strokeWidth={4} opacity={Math.min(1, (M.worry - 0.3) * 3)} /> : null}
    </g>
  );
};

// ---------------- THE FEELINGS GAUGE ----------------
const heartPath = (s: number) => `M0 ${s * 0.9} C${-s * 1.25} ${s * 0.1} ${-s * 1.05} ${-s * 1.05} 0 ${-s * 0.5} C${s * 1.05} ${-s * 1.05} ${s * 1.25} ${s * 0.1} 0 ${s * 0.9} Z`;
/** the needle: a FAT ROUNDED WEDGE from the hub (base half-width w0) to a round tip (radius w1) at length len, angle a (rad from up) */
const needlePath = (len: number, w0: number, w1: number, a: number) => {
  const tx = Math.sin(a) * len, ty = -Math.cos(a) * len, nx = Math.cos(a), ny = Math.sin(a);
  return `M${nx * w0} ${ny * w0} L${tx + nx * w1} ${ty + ny * w1} A${w1} ${w1} 0 0 0 ${tx - nx * w1} ${ty - ny * w1} L${-nx * w0} ${-ny * w0} A${w0} ${w0} 0 0 1 ${nx * w0} ${ny * w0} Z`;
};
/** the zones' half angle (rad from up) + the needle's full deflection (v = +-1) */
const ZA = 1.3, NA = 1.12;
const arcD = (r: number, a0: number, a1: number) => `M${Math.sin(a0) * r} ${-Math.cos(a0) * r} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${Math.sin(a1) * r} ${-Math.cos(a1) * r}`;
const Gauge: React.FC<{ r: number; v: number; red: number; ratchet: number; plink: number; click: number }> = ({ r, v, red, ratchet, plink, click }) => {
  const a = clamp(v, -1.25, 1.25) * NA, zr = r * 0.74, zw = r * 0.22, len = r * 0.7;
  const tip: Pt = [Math.sin(a) * len, -Math.cos(a) * len];
  const cup: Pt = [((CUP[0] - GX) / GR) * r, ((CUP[1] - GY) / GR) * r];
  return (
    <g transform={`translate(0 ${-ratchet * r * 0.03})`}>
      {/* the soft red halo while the red zone glows */}
      {red > 0.02 ? <path d={arcD(zr, 0.42, ZA)} fill="none" stroke={P.gaugeRed} strokeWidth={zw * 2.2} strokeLinecap="round" opacity={0.25 * red} /> : null}
      {/* the face: a half disc on a round base */}
      <path d={`M${-r} ${r * 0.14} L${-r} 0 A${r} ${r} 0 0 1 ${r} 0 L${r} ${r * 0.14} Z`} fill={P.thoughtRim} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-r} ${r * 0.1} L${-r} 0 A${r} ${r} 0 0 1 ${r} 0 L${r} ${r * 0.1} Q${r} ${r * 0.22} ${r * 0.86} ${r * 0.22} L${-r * 0.86} ${r * 0.22} Q${-r} ${r * 0.22} ${-r} ${r * 0.1} Z`} fill={P.gaugeFace} stroke={P.thoughtRim} strokeWidth={INK_W * 1.05} strokeLinejoin="round" />
      <path d={arcD(zr, -ZA, -0.42)} fill="none" stroke={P.gaugeBlue} strokeWidth={zw} strokeLinecap="round" />
      <path d={arcD(zr, -0.3, 0.3)} fill="none" stroke={P.gaugeGreen} strokeWidth={zw} strokeLinecap="round" />
      <path d={arcD(zr, 0.42, ZA)} fill="none" stroke={P.gaugeRed} strokeWidth={zw * (1 + 0.3 * red)} strokeLinecap="round" />
      {/* round dot ticks (never bars) */}
      {Array.from({ length: 9 }, (_, i) => -ZA + (i * 2 * ZA) / 8).map((tt, i) => <circle key={i} cx={Math.sin(tt) * r * 0.47} cy={-Math.cos(tt) * r * 0.47} r={r * (i % 4 === 0 ? 0.045 : 0.03)} fill={P.thoughtRim} />)}
      {/* the needle (fat rounded wedge) + the heart hub */}
      <path d={needlePath(len, r * 0.12, r * 0.055, a)} fill={P.needle} stroke={P.thoughtRim} strokeWidth={INK_W * 0.5} strokeLinejoin="round" />
      <g transform={`translate(0 ${r * 0.02})`}><path d={heartPath(r * 0.2)} fill={P.heart} stroke={P.thoughtRim} strokeWidth={r * 0.045} strokeLinejoin="round" /></g>
      <ellipse cx={-r * 0.06} cy={-r * 0.05} rx={r * 0.05} ry={r * 0.03} fill="#ffffff" opacity={0.7} />
      {/* the ratchet click puffs (round) at the needle tip */}
      {click > 0 ? [0, 1, 2].map((i) => { const b = a + (i - 1) * 0.8, q = r * (0.12 + 0.16 * (1 - click)); return <circle key={"ck" + i} cx={tip[0] + Math.sin(b) * q} cy={tip[1] - Math.cos(b) * q} r={r * 0.05 * (0.4 + click)} fill={P.sparkle} stroke={P.thoughtRim} strokeWidth={3} opacity={click} />; }) : null}
      {/* the round CUP on the upper-left rim (+ the plink ring) */}
      <g transform={`translate(${cup[0]} ${cup[1]})`}>
        <path d={`M${-r * 0.17} ${-r * 0.02} A${r * 0.17} ${r * 0.17} 0 0 0 ${r * 0.17} ${-r * 0.02} Z`} fill={P.can} stroke={P.thoughtRim} strokeWidth={r * 0.045} strokeLinejoin="round" />
        <ellipse cx={0} cy={-r * 0.02} rx={r * 0.14} ry={r * 0.035} fill={P.tear} opacity={0.8} />
        {plink > 0.02 ? <ellipse cx={0} cy={-r * 0.03} rx={r * (0.12 + 0.24 * (1 - plink))} ry={r * (0.04 + 0.07 * (1 - plink))} fill="none" stroke={P.tearDk} strokeWidth={r * 0.04} opacity={plink} /> : null}
        {plink > 0.02 ? [-1, 1].map((sd) => <circle key={sd} cx={sd * r * (0.1 + 0.12 * (1 - plink))} cy={-r * (0.1 + 0.14 * Math.sin(Math.PI * (1 - plink)))} r={r * 0.035} fill={P.tear} stroke={P.thoughtRim} strokeWidth={2.5} opacity={plink} />) : null}
      </g>
    </g>
  );
};
/** the round hearts floating up out of the red zone (gauge-local; u 0..1 their rise, k their envelope) */
const GaugeHearts: React.FC<{ r: number; k: number; u: number }> = ({ r, k, u }) => (
  <g opacity={k}>
    {[0, 1, 2, 3, 4].map((i) => {
      const a0 = 0.5 + 0.17 * i, rise = r * (0.15 + 0.95 * ((u * 1.3 + i * 0.19) % 1)), x = Math.sin(a0) * r * 0.86 + Math.sin(u * 9 + i * 2) * r * 0.08, y = -Math.cos(a0) * r * 0.86 - rise;
      return <g key={i} transform={`translate(${x} ${y})`}><path d={heartPath(r * (0.14 + 0.04 * (i % 2)))} fill={P.heart} stroke={P.thoughtRim} strokeWidth={r * 0.03} strokeLinejoin="round" /></g>;
    })}
  </g>
);

// ---------------- THE WATERING CAN ----------------
/** the little round WATERING CAN (centre 0, 0; size c; tilt deg clockwise: the spout dips right) */
const Can: React.FC<{ c: number; tilt: number }> = ({ c, tilt }) => (
  <g transform={`rotate(${tilt})`}>
    {/* the short fat spout (a stubby round cone) + its round rose */}
    <path d={`M${0.3 * c} ${-0.02 * c} L${0.74 * c} ${-0.3 * c} L${0.8 * c} ${-0.2 * c} L${0.4 * c} ${0.16 * c} Z`} fill={P.canDk} stroke={P.thoughtRim} strokeWidth={c * 0.07} strokeLinejoin="round" />
    <circle cx={SPOUT[0] / CS * c - 0.06 * c} cy={SPOUT[1] / CS * c + 0.08 * c} r={c * 0.13} fill={P.canDk} stroke={P.thoughtRim} strokeWidth={c * 0.06} />
    {/* the round loop handle on its back (the mitten grips it) */}
    <path d={`M${-0.3 * c} ${-0.26 * c} C${-0.78 * c} ${-0.3 * c} ${-0.78 * c} ${0.26 * c} ${-0.3 * c} ${0.22 * c}`} fill="none" stroke={P.thoughtRim} strokeWidth={c * 0.19} strokeLinecap="round" />
    <path d={`M${-0.3 * c} ${-0.26 * c} C${-0.78 * c} ${-0.3 * c} ${-0.78 * c} ${0.26 * c} ${-0.3 * c} ${0.22 * c}`} fill="none" stroke={P.canDk} strokeWidth={c * 0.09} strokeLinecap="round" />
    {/* the round body */}
    <rect x={-0.45 * c} y={-0.36 * c} width={0.86 * c} height={0.72 * c} rx={0.3 * c} fill={P.can} stroke={P.thoughtRim} strokeWidth={c * 0.075} />
    <ellipse cx={-0.18 * c} cy={-0.14 * c} rx={0.1 * c} ry={0.06 * c} fill="#ffffff" opacity={0.7} />
  </g>
);

// ---------------- THE BRAKE DOME ----------------
/** THE BRAKE DOME (centre = the dome's base middle; radius R): a big round red dome on a low base; press squashes it, glow flashes it */
const Brake: React.FC<{ R: number; press: number; bonk: number; glow: number }> = ({ R, press, bonk, glow }) => {
  const sq = 0.14 * press + 0.12 * bonk;
  return (
    <g>
      <ellipse cx={8} cy={R * 0.34} rx={R * 1.2} ry={R * 0.22} fill={P.thoughtRim} opacity={0.2} />
      <rect x={-R * 1.16} y={-R * 0.04} width={R * 2.32} height={R * 0.36} rx={R * 0.18} fill={P.brakeBase} stroke={P.thoughtRim} strokeWidth={R * 0.1} />
      <g transform={`scale(${1 + sq * 0.7} ${1 - sq})`}>
        {glow > 0.02 ? <ellipse cx={0} cy={-R * 0.45} rx={R * 1.45} ry={R * 1.1} fill={P.brakeHi} opacity={0.55 * glow} /> : null}
        <path d={`M${-R} 0 C${-R} ${-R * 1.3} ${R} ${-R * 1.3} ${R} 0 Z`} fill={P.brake} stroke={P.thoughtRim} strokeWidth={R * 0.12} strokeLinejoin="round" />
        <path d={`M${-R * 0.7} ${-R * 0.1} C${-R * 0.7} ${-R * 0.18} ${R * 0.7} ${-R * 0.18} ${R * 0.7} ${-R * 0.1}`} fill="none" stroke={P.brakeDk} strokeWidth={R * 0.08} strokeLinecap="round" opacity={0.6} />
        <ellipse cx={-R * 0.36} cy={-R * 0.62} rx={R * 0.24} ry={R * 0.12} fill="#ffffff" opacity={0.75} transform={`rotate(-25 ${-R * 0.36} ${-R * 0.62})`} />
      </g>
    </g>
  );
};

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t), Bn = brainAt(t), Gg = gaugeAt(t), Dr = dripAt(t), Bk = brakeAt(t);
  if (T.k <= 0.001) return null;
  const L = thoughtLay(), k = snap(T.k), { A, Bh, s, bx, by } = L;
  const lb = lobes(A, Bh);
  // (Tripback A7) the pop's x scale never takes the cloud's outline past 0.86 of the frame width (vertical squash-bounce at the budget)
  const kx = snap(Math.min(k, Math.max(1, (0.86 * OW) / (2 * A + 2 * INK_W)))), ky = k;
  const M: Mood = { excited: Bn.excited, calm: Bn.calm, worry: Bn.worry, wind: Bk.wind, relief: f >= 578 && f < 596 ? 1 : 0 };
  // the brain's body motion: an excited bounce, a calm slow tilt, a worried tremble, a jolt per ratchet, a dip on THE BONK
  const bob = -Math.abs(cycSin(f, 4)) * 0.05 * s * Bn.excited + 0.05 * s * Bk.bonk + 0.04 * s * Bk.press;
  const tilt = 3 * Bn.calm * cycSin(f, 1) + 2 * Gg.ratchet + (Bn.worry > 0.3 ? 1.2 * Math.sin(f * 2.1) * Bn.worry : 0);
  const blink = (f >= 352 && f < 355) || (f >= 488 && f < 491) ? 1 : 0;
  // ---- the hands (brain-local, x s): rest / the can / the wind-up / the press ----
  const S = (p: Pt): Pt => [p[0] * s, p[1] * s];
  // the can: resting on the floor, picked up 420-428 (the mitten reaches down to the handle, then lifts), tipped 433-441
  const grab = sm(Dr.can / 0.35), lift = sm((Dr.can - 0.35) / 0.65);
  const canC = mixP(CAN_REST, CAN_HOLD, lift), canTilt = CAN_TILT * Dr.tilt;
  const gripOf = (c: Pt, tl: number): Pt => { const g = rot(GRIP, tl); return [c[0] + g[0], c[1] + g[1]]; };
  const pathTo = (p: Pt, q: Pt, u: number): Pt => (u < 0.5 ? mixP(p, LOWWAY_OF(p, q), sm(u * 2)) : mixP(LOWWAY_OF(p, q), q, sm(u * 2 - 1)));
  const hands = ([-1, 1] as const).map((sd) => {
    const mir = (p: Pt): Pt => [sd * p[0], p[1]];
    let h = mixP(mir(REST), mir(WIND), Bk.wind);
    if (sd > 0 && Dr.can > 0) h = mixP(h, gripOf(canC, canTilt), grab);
    if (Bk.press > 0) h = pathTo(h, [sd * DOME_PRESS_X, DOME_Y - DOME_R * 0.975 * (1 - 0.14 * Bk.press) - 0.05], Bk.press);
    return h;
  });
  const palms = Bk.wind > 0.4 || Bk.press > 0.3;
  const palmDown = Bk.press > 0.3;
  // the drop: from the spout tip (at the current tilt) straight down into the cup
  const spoutNow = (() => { const sp = rot(SPOUT, canTilt); return [canC[0] + sp[0], canC[1] + sp[1]] as Pt; })();
  // the ratchet click envelope
  let click = 0;
  for (const r of RATCHETS) if (f >= r && f < r + 6) click = 1 - (f - r) / 6;
  const tail = tailAt(f);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={ovOp(T.k)}>
          {tail.map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x + 5} cy={y + 8} r={r * Math.min(1, k)} fill={P.thoughtRim} opacity={0.22} />
              <circle cx={x} cy={y} r={r * Math.min(1, k)} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W - 2 - i * 2} />
            </g>
          ))}
          <g transform={`translate(${L.x} ${L.y}) scale(${kx} ${ky})`}>
            {lb.map((l, i) => <circle key={"s" + i} cx={l.x + 9} cy={l.y + 15} r={l.r} fill={P.thoughtRim} opacity={0.22} />)}
            {lb.map((l, i) => <circle key={"o" + i} cx={l.x} cy={l.y} r={l.r} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W} />)}
            <ellipse rx={A - Bh * 0.3} ry={Bh * 0.7} fill={P.thought} />
            {lb.map((l, i) => <circle key={"i" + i} cx={l.x} cy={l.y} r={l.r - INK_W / 2} fill={P.thought} />)}
            <g transform={`translate(${bx} ${by})`}>
              {/* THE DASHBOARD: the gauge (+ its hearts), the resting can */}
              {T.dash > 0.001 ? (
                <g transform={`translate(${GX * s} ${GY * s}) scale(${snap(T.dash)})`}>
                  <Gauge r={GR * s} v={Gg.v} red={Gg.red} ratchet={Gg.ratchet} plink={Dr.plink} click={click} />
                  {Gg.hearts > 0.01 ? <GaugeHearts r={GR * s} k={Gg.hearts} u={(f - 398) / 26} /> : null}
                </g>
              ) : null}
              {/* THE BRAIN: the arms behind, the body, then (in front) THE BRAKE DOME + the can + the hands */}
              {T.brain > 0.001 ? (
                <g transform={`scale(${snap(T.brain)})`}>
                  {hands.map((h, i) => <Arm key={"a" + i} a={[(i === 0 ? -1 : 1) * SHOULDER[0] * s, SHOULDER[1] * s + bob]} e={S(h)} sd={i === 0 ? -1 : 1} s={s} />)}
                  <g transform={`translate(0 ${bob}) rotate(${tilt} 0 ${0.5 * s})`}>
                    <BrainBody s={s} M={M} blink={blink} />
                  </g>
                </g>
              ) : null}
              {T.dash > 0.001 ? (
                <g transform={`translate(0 ${DOME_Y * s}) scale(${snap(T.dash)})`}>
                  <Brake R={DOME_R * s} press={Bk.press} bonk={Bk.bonk} glow={Bk.glow} />
                  {Bk.bonk > 0.05 || Bk.glow > 0.05 ? (
                    <g opacity={Math.max(Bk.bonk, Bk.glow)}>
                      <ellipse cx={0} cy={-DOME_R * 0.5 * s} rx={DOME_R * s * (1.3 + 0.7 * (1 - Bk.glow))} ry={DOME_R * s * (0.75 + 0.4 * (1 - Bk.glow))} fill="none" stroke={P.sparkle} strokeWidth={8} />
                      {[-1.35, -0.8, 0.8, 1.35, 0].map((x, i) => <circle key={i} cx={x * DOME_R * s} cy={-DOME_R * s * (i === 4 ? 1.55 : 1.0 + 0.25 * Math.abs(x))} r={DOME_R * s * 0.09 * (0.6 + Bk.glow)} fill={P.sparkle} stroke={P.thoughtRim} strokeWidth={3} />)}
                    </g>
                  ) : null}
                </g>
              ) : null}
              {T.dash > 0.001 ? (
                <g transform={`translate(${canC[0] * s} ${canC[1] * s}) scale(${snap(T.dash)})`}><Can c={CS * s} tilt={canTilt} /></g>
              ) : null}
              {T.brain > 0.001 ? (
                <g transform={`scale(${snap(T.brain)})`}>
                  {hands.map((h, i) => {
                    const sd = i === 0 ? -1 : 1, [ex, ey] = S(h);
                    return palms
                      ? <g key={"h" + i} transform={`translate(${ex} ${ey}) rotate(${palmDown ? 180 : sd * 14})`}><Palm s={s * 1.2} /></g>
                      : <Mitt key={"h" + i} x={ex} y={ey} s={s} />;
                  })}
                </g>
              ) : null}
              {/* THE DRIP: ONE round blue tear drop from the spout into the cup */}
              {Dr.on > 0 && Dr.drop >= 0 ? (
                <g transform={`translate(${spoutNow[0] * s} ${(spoutNow[1] + (CUP[1] - spoutNow[1]) * Dr.drop * Dr.drop) * s})`}>
                  <path d={`M0 ${-s * 0.16} C${s * 0.06} ${-s * 0.07} ${s * 0.1} 0 ${s * 0.1} ${s * 0.04} A${s * 0.1} ${s * 0.1} 0 1 1 ${-s * 0.1} ${s * 0.04} C${-s * 0.1} 0 ${-s * 0.06} ${-s * 0.07} 0 ${-s * 0.16} Z`} fill={P.tear} stroke={P.thoughtRim} strokeWidth={3.5} />
                  <ellipse cx={-s * 0.03} cy={s * 0.03} rx={s * 0.025} ry={s * 0.04} fill="#ffffff" opacity={0.8} />
                </g>
              ) : null}
              {/* excited sparkles round the brain (round dots, never spikes) */}
              {Bn.excited > 0.05 ? [[-1.15, -0.85], [0.95, -1.0], [-1.25, 0.1]].map(([x, y], i) => <circle key={"sp" + i} cx={x * s} cy={y * s} r={s * 0.06 * (0.7 + 0.3 * cycSin(f, 4, i * 0.33)) * Bn.excited} fill={P.sparkle} stroke={P.thoughtRim} strokeWidth={3} />) : null}
            </g>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
/** the out-and-down waypoint between two hand spots (the hands travel round the body's lower side, never past its face) */
const LOWWAY_OF = (p: Pt, q: Pt): Pt => { const sd = Math.sign(p[0] + q[0]) || 1; return [sd * LOWWAY[0], Math.max(LOWWAY[1], (p[1] + q[1]) / 2)]; };
