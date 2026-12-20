// OWNER: agent b (overlays). THE THOUGHT BUBBLE = THE MEME "THE SORTER" (shot 4; wired by the lead in Callname.tsx above the labels).
// The spec (lead):
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = centre x, y, radius as a fraction of the frame WIDTH): a big round fluffy THOUGHT CLOUD (round
//     lobes, white, a thick ink rim, a soft drop shadow) above BEAN's head, its tail = 3 shrinking round dots down toward his head (faceOf).
//     Pops in 435-441, SETTLED from 441, held to 684, out 684-690 (swell + fade: never a speck).
//   THE BRAIN (thoughtAt.brain / brainAt): a round pink-orange BRAIN blob (round lobes, curly folds, dot eyes, rosy cheeks, ALWAYS a closed
//     mouth) in a tiny round CAP (a dome + a short round brim), NO ARMS (it acts with its whole round body): focus (squints + leans in at the
//     pour 450-546), THE HOP + THE BONK ON 546 (it bonks the machine with its body -> the sieve starts shaking), bounces with the shaking,
//     leans toward THE BIN as the boring ones bounce in (566-606), smug "sorted." (600-636), WOW (big sparkly eyes) as THE GOLD PUFF drops
//     through (637-680).
//   THE SORTER (sorterAt): a big round funnel machine: a WIDE round BOWL on top, a round SIEVE DISC (round holes), ONE short fat rounded CUP
//     below (never a tube or a pipe); small blank GREY speech puffs POUR into the bowl from the cloud's edge (445-608); the sieve SHAKES
//     (546-608, loop-safe rattle) and the grey puffs BOUNCE off it over into THE BIN (BOINGS); THE GOLD CROWNED PUFF drops into the bowl (632),
//     glows straight THROUGH the sieve (639: the sieve flashes gold) and lands in the cup (652-656).
//   THE BIN (binAt): a round bin with a round lid + a DRAWN trash-can icon on its front (NO text): the lid hops per boing, CLUNKS shut ON 598.
//   THE VIP STAMP (vipAt): a round red stamp with a gold rim + "VIP" (the ONLY text in the bubble) SLAMS onto the gold puff in the cup ON 657
//     (ka-chunk: a round ring + round sparkles to 684).
// Rules: never over a face; the watermark corner + the hook band stay clear; no open mouth; nothing tube-, pipe- or stick-shaped.
// LEAD PLACEHOLDER (happytears' QA-fixed bubble layout + live tail kept; the contents are quick blockouts): agent b BUILDS + tunes the brain,
// the sorter, the bin, the puffs + the stamp.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thoughtAt, brainAt, sorterAt, binAt, vipAt, BOINGS, ovOp, CN_PAL, THOUGHT_SCR, FPS, cycSin } from "./story";
import { OW, OH, snap, facesOver, faceOf, bodiesOver, CAP_BAND, Rect, hits, hs, Word, textW, fsForCap } from "./ov_kit";
import { headScr } from "./cast";

const P = CN_PAL;
const INK_W = 11;
const SHOT = 4, F0 = 435, F1 = 690;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
/** the cloud: half width A, half height Bh = CLOUD_AR x A */
const CLOUD_AR = 0.56;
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
/** the contents' box around the brain centre (x: -1.08 .. 4.3 s, y: -1.5 .. 1.0 s) */
const CX0 = -1.08, CX1 = 4.3, CY0 = -1.5, CY1 = 1.0;
/** brain-local anchors (x s): THE SORTER (one connected machine, top to bottom: the wide round BOWL (rim RIM_Y, half width BOWL_R, its round
 *  bottom at BOWL_BOT), the round SIEVE band (SIEVE_Y), the short fat round CUP (CUP_T .. CUP_B, half width CUP_R)) + THE BIN (base on the
 *  cup's base line) */
const SX = 2.02, RIM_Y = -0.9, BOWL_R = 0.94, BOWL_BOT = -0.2, SIEVE_Y = -0.1, SIEVE_R = 0.64, CUP_T = 0.2, CUP_B = 0.9, CUP_R = 0.44;
const BIN_X = 3.76, BIN_T = -0.12, BIN_B = 0.9, BIN_R = 0.46;

type Lay = { x: number; y: number; A: number; Bh: number; s: number; bx: number; by: number; side: number };
let LAY: Lay | null = null;
/** THE BUBBLE's layout (once; static on the hold): the BIGGEST cloud clear of every face (+ every body when it can) over 435-690, its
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
  const others = (["pal"] as const).map((w) => headScr(SHOT, t, w).map((v) => v * 0.75)).filter(okHead).map(faceBox);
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
  for (let f = F0 + 6; f <= 684; f += 8) for (const [x, y, r] of tailAt(f)) out.push({ x0: x - r - 6, x1: x + r + 6, y0: y - r - 6, y1: y + r + 6 });
  RECTS = out;
  return out;
};



// ---------------- THE BRAIN (no arms: it acts with its whole round body) ----------------
const LOBES: [number, number, number][] = [[-0.48, -0.2, 0.5], [0.0, -0.4, 0.54], [0.48, -0.2, 0.5], [-0.32, 0.24, 0.5], [0.32, 0.24, 0.5]];
/** the curly FOLDS (short round arcs on the lobes, brain-local s units: x, y, size, turn) */
const FOLDS: [number, number, number, number][] = [[-0.7, -0.3, 0.16, 20], [-0.42, -0.5, 0.13, -30], [0.32, -0.62, 0.14, 15], [0.66, -0.36, 0.15, -20], [-0.56, 0.42, 0.14, 30], [0.58, 0.4, 0.14, -25]];
type Mood = { focus: number; smug: number; wow: number };
const BrainBody: React.FC<{ s: number; M: Mood; blink: number; glow: number }> = ({ s, M, blink, glow }) => {
  const col = P.brain, ink = P.ink, u = (v: number) => v * s;
  return (
    <g>
      {glow > 0.01 ? <circle r={u(1.25)} fill={P.glowGold} opacity={0.35 * glow} /> : null}
      {/* the soft shadow under the body */}
      <ellipse cx={u(0.05)} cy={u(0.8)} rx={u(0.7)} ry={u(0.1)} fill={P.thoughtRim} opacity={0.16} />
      {LOBES.map(([x, y, r], i) => <circle key={i} cx={u(x)} cy={u(y)} r={u(r)} fill={col} stroke={P.thoughtRim} strokeWidth={u(0.065)} />)}
      {LOBES.map(([x, y, r], i) => <circle key={"f" + i} cx={u(x)} cy={u(y)} r={u(r) - u(0.032)} fill={col} />)}
      {/* a soft darker underside + a highlight on top: round volume */}
      <ellipse cx={0} cy={u(0.5)} rx={u(0.6)} ry={u(0.16)} fill={P.brainDk} opacity={0.28} />
      <ellipse cx={u(-0.5)} cy={u(-0.42)} rx={u(0.18)} ry={u(0.08)} fill={P.brainHi} transform={`rotate(-30 ${u(-0.5)} ${u(-0.42)})`} />
      <circle cx={u(-0.28)} cy={u(-0.56)} r={u(0.04)} fill={P.brainHi} />
      {FOLDS.map(([x, y, z, rot], i) => (
        <path key={"fo" + i} d={`M${u(x - z)} ${u(y)} q${u(z * 0.5)} ${u(-z * 0.8)} ${u(z)} 0 q${u(z * 0.5)} ${u(z * 0.8)} ${u(z)} 0`} fill="none" stroke={P.brainDk} strokeWidth={u(0.05)} strokeLinecap="round" transform={`rotate(${rot} ${u(x)} ${u(y)})`} />
      ))}
      <path d={`M0 ${u(-0.78)} q${u(0.07)} ${u(0.08)} 0 ${u(0.16)} q${u(-0.07)} ${u(0.08)} 0 ${u(0.14)}`} fill="none" stroke={P.brainDk} strokeWidth={u(0.06)} strokeLinecap="round" />
      {/* the tiny round CAP: a soft dome + a short round front brim + a round button */}
      <g transform={`translate(${u(-0.06)} ${u(-0.86)}) rotate(-8)`}>
        <path d={`M${u(-0.4)} ${u(0.16)} C${u(-0.42)} ${u(-0.22)} ${u(0.42)} ${u(-0.22)} ${u(0.4)} ${u(0.16)} Z`} fill={P.cap} stroke={P.thoughtRim} strokeWidth={u(0.055)} strokeLinejoin="round" />
        <path d={`M${u(-0.16)} ${u(-0.02)} C${u(-0.1)} ${u(-0.1)} ${u(0.02)} ${u(-0.12)} ${u(0.08)} ${u(-0.1)}`} fill="none" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={u(0.04)} strokeLinecap="round" />
        <path d={`M${u(0.16)} ${u(0.14)} C${u(0.4)} ${u(0.05)} ${u(0.72)} ${u(0.1)} ${u(0.7)} ${u(0.2)} C${u(0.66)} ${u(0.27)} ${u(0.32)} ${u(0.27)} ${u(0.16)} ${u(0.21)} Z`} fill={P.capDk} stroke={P.thoughtRim} strokeWidth={u(0.05)} strokeLinejoin="round" />
        <circle cx={0} cy={u(-0.13)} r={u(0.06)} fill={P.capDk} stroke={P.thoughtRim} strokeWidth={u(0.035)} />
      </g>
      {[-1, 1].map((sd) => {
        const ex = sd * u(0.27), ey = u(-0.04);
        if (blink > 0.5) return <path key={"e" + sd} d={`M${ex - u(0.1)} ${ey + u(0.03)} Q${ex} ${ey - u(0.1)} ${ex + u(0.1)} ${ey + u(0.03)}`} fill="none" stroke={ink} strokeWidth={u(0.06)} strokeLinecap="round" />;
        if (M.wow > 0.3) {
          const R = u(0.17);
          return (
            <g key={"e" + sd}>
              <circle cx={ex} cy={ey} r={R} fill="#ffffff" stroke={ink} strokeWidth={u(0.04)} />
              <circle cx={ex} cy={ey + u(0.02)} r={R * 0.66} fill={ink} />
              <circle cx={ex - R * 0.3} cy={ey - R * 0.24} r={R * 0.28} fill="#ffffff" />
              <circle cx={ex + R * 0.26} cy={ey + R * 0.26} r={R * 0.13} fill="#ffffff" />
            </g>
          );
        }
        if (M.smug > 0.3) return <path key={"e" + sd} d={`M${ex - u(0.1)} ${ey - u(0.02)} Q${ex} ${ey + u(0.07)} ${ex + u(0.1)} ${ey - u(0.02)}`} fill="none" stroke={ink} strokeWidth={u(0.06)} strokeLinecap="round" />;
        // focus: narrowed, determined eyes (a lid line over a dot)
        if (M.focus > 0.3) return <g key={"e" + sd}><ellipse cx={ex} cy={ey + u(0.02)} rx={u(0.075)} ry={u(0.06)} fill={ink} /><path d={`M${ex - u(0.11)} ${ey - u(0.06) - sd * 0} L${ex + u(0.11)} ${ey - u(0.04)}`} stroke={ink} strokeWidth={u(0.05)} strokeLinecap="round" transform={`rotate(${sd * 10} ${ex} ${ey})`} /></g>;
        return <g key={"e" + sd}><ellipse cx={ex} cy={ey} rx={u(0.08)} ry={u(0.1)} fill={ink} /><circle cx={ex - u(0.025)} cy={ey - u(0.035)} r={u(0.028)} fill="#ffffff" /></g>;
      })}
      {[-1, 1].map((sd) => <ellipse key={"c" + sd} cx={sd * u(0.48)} cy={u(0.12)} rx={u(0.1)} ry={u(0.06)} fill={P.cheek} opacity={0.85} />)}
      {/* ALWAYS a closed mouth */}
      {M.wow > 0.3
        ? <path d={`M${u(-0.16)} ${u(0.12)} Q0 ${u(0.3)} ${u(0.16)} ${u(0.12)}`} fill="none" stroke={ink} strokeWidth={u(0.06)} strokeLinecap="round" />
        : M.focus > 0.3
          ? <path d={`M${u(-0.08)} ${u(0.16)} L${u(0.08)} ${u(0.15)}`} fill="none" stroke={ink} strokeWidth={u(0.055)} strokeLinecap="round" />
          : <path d={`M${u(-0.13)} ${u(0.11)} q${u(0.13 + 0.05 * M.smug)} ${u(0.13 + 0.02 * M.smug)} ${u(0.26)} ${u(-0.06 * M.smug)}`} fill="none" stroke={ink} strokeWidth={u(0.055)} strokeLinecap="round" />}
    </g>
  );
};
/** a small blank GREY speech puff (centre 0, 0; radius r; tail nub to the lower left) */
/** the in-bubble puff greys: a clear mid grey so the puffs read against the white cloud */
const PG = "#bcc2d0", PGD = "#8e95a8";
const GreyPuff: React.FC<{ r: number }> = ({ r }) => (
  <g>
    <circle cx={-r * 0.72} cy={r * 0.86} r={r * 0.26} fill={PG} stroke={P.thoughtRim} strokeWidth={r * 0.15} />
    <circle r={r} fill={PG} stroke={P.thoughtRim} strokeWidth={r * 0.17} />
    <ellipse cx={r * 0.1} cy={r * 0.42} rx={r * 0.6} ry={r * 0.3} fill={PGD} opacity={0.45} />
    <ellipse cx={-r * 0.32} cy={-r * 0.36} rx={r * 0.32} ry={r * 0.17} fill={P.puffHi} />
  </g>
);
/** THE GOLD CROWNED PUFF (centre 0, 0; radius r) */
const GoldPuff: React.FC<{ r: number; glow: number }> = ({ r, glow }) => (
  <g>
    {glow > 0.01 ? <><circle r={r * 2.1} fill={P.glowGold} opacity={0.22 * glow} /><circle r={r * 1.55} fill={P.goldHi} opacity={0.35 * glow} /></> : null}
    <g stroke={P.thoughtRim} strokeWidth={r * 0.13} strokeLinejoin="round">
      <path d={`M${-r * 0.62} ${-r * 0.68} L${-r * 0.7} ${-r * 1.3} L${-r * 0.32} ${-r * 1.0} L0 ${-r * 1.44} L${r * 0.32} ${-r * 1.0} L${r * 0.7} ${-r * 1.3} L${r * 0.62} ${-r * 0.68} Z`} fill={P.crown} />
      {[-0.7, 0, 0.7].map((x, i) => <circle key={i} cx={x * r} cy={(i === 1 ? -1.44 : -1.3) * r} r={r * 0.13} fill={P.goldHi} strokeWidth={r * 0.08} />)}
      <circle cx={-r * 0.72} cy={r * 0.86} r={r * 0.24} fill={P.gold} />
      <circle r={r} fill={P.gold} />
    </g>
    <ellipse cx={r * 0.12} cy={r * 0.44} rx={r * 0.6} ry={r * 0.3} fill={P.goldDk} opacity={0.3} />
    <ellipse cx={-r * 0.34} cy={-r * 0.38} rx={r * 0.32} ry={r * 0.17} fill={P.goldHi} />
  </g>
);
/** a round SPARKLE (a soft disc + a white core) */
const Spark: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill={P.sparkle} stroke={P.thoughtRim} strokeWidth={Math.max(2, r * 0.22)} /><circle cx={-r * 0.25} cy={-r * 0.25} r={r * 0.35} fill="#ffffff" /></g>
);

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t), Bn = brainAt(t), So = sorterAt(t), Bi = binAt(t), Vp = vipAt(t);
  if (T.k <= 0.001) return null;
  const L = thoughtLay(), k = snap(T.k), { A, Bh, s, bx, by } = L;
  const u = (v: number) => v * s;
  const lb = lobes(A, Bh);
  const kx = snap(Math.min(k, Math.max(1, (0.86 * OW) / (2 * A + 2 * INK_W)))), ky = k;
  const M: Mood = { focus: Bn.focus, smug: Bn.smug, wow: Bn.wow };
  const blink = (f >= 470 && f < 473) || (f >= 518 && f < 521) || (f >= 614 && f < 617) ? 1 : 0;
  // THE BRAIN's body acting: a lean-in at the pour, THE HOP, THE BONK (it butts the machine), a bounce with the shaking, a lean toward the bin
  const brainY = -u(0.42) * Bn.hop - u(0.07) * Bn.bounce + u(0.03) * Bn.focus;
  const brainX = u(0.1) * Bn.focus + u(0.22) * Bn.bonk + u(0.06) * Bn.lean;
  const rot = 9 * Bn.focus + 14 * Bn.bonk + 6 * Bn.lean - 5 * Bn.smug;
  const sqY = 1 - 0.08 * Bn.bonk + 0.04 * Bn.hop, sqX = 1 + 0.07 * Bn.bonk - 0.03 * Bn.hop;
  // THE SORTER shaking (the whole machine trembles; the sieve rattles more) + the bonk kick
  const shk = So.shake * So.rattle, mX = u(0.035) * shk + u(0.05) * Bn.bonk, mR = 1.6 * shk, sieveX = u(0.07) * shk;
  const gold = So.gold, glowS = So.glow;
  // THE GOLD PUFF's trip (s units): dropping into the bowl (0..0.3) -> squeezing THROUGH the sieve, glowing (0.3..0.6) -> dropping to the cup
  // mouth (0.6..0.83) -> settling into the cup (0.83..1)
  const gR = 0.27, gRest = CUP_T + 0.12;
  const gy = gold < 0 ? 0 : gold < 0.3 ? (RIM_Y - 0.62) + (SIEVE_Y - RIM_Y + 0.62) * Math.pow(gold / 0.3, 1.6) : gold < 0.6 ? SIEVE_Y + 0.08 * ((gold - 0.3) / 0.3) : gold < 0.83 ? SIEVE_Y + 0.08 + (gRest - 0.06 - SIEVE_Y - 0.08) * ((gold - 0.6) / 0.23) : gRest - 0.06 + 0.06 * Math.sin(Math.PI * 0.5 * Math.min(1, (gold - 0.83) / 0.17));
  const gSq = gold >= 0.3 && gold < 0.6 ? 1 - 0.18 * Math.sin(Math.PI * (gold - 0.3) / 0.3) : 1;
  const inCup = gold >= 0.72;
  // the pour: one small grey puff every 5 frames falling into the bowl (445-600)
  const pourEls: React.ReactNode[] = [];
  if (So.pour > 0.01) {
    for (let j = 0; j < 32; j++) {
      const ts = 446 + j * 5, uu = (f - ts) / 10;
      if (uu < 0 || uu > 1 || ts > 598) continue;
      const hx = (hs(j, 3) - 0.5) * 1.1, x = SX + hx * (1 - 0.35 * uu), y = (CY0 + 0.02) + (RIM_Y - 0.05 - CY0) * uu * uu;
      pourEls.push(<g key={"p" + j} transform={`translate(${u(x)} ${u(y)}) rotate(${(hs(j, 5) - 0.5) * 40})`} opacity={Math.min(1, uu * 4)}><GreyPuff r={u(0.17 + 0.03 * hs(j, 7))} /></g>);
    }
  }
  // the pile of grey puffs IN the bowl (their tops peek over the rim; jiggling with the shake)
  const pileN = So.pour > 0.01 || So.shake > 0.01 ? 5 : 0;
  const pile = Array.from({ length: pileN }, (_, i) => {
    const x = SX + (i - 2) * 0.34, y = RIM_Y + 0.08 - 0.07 * (i % 2) + 0.05 * cycSin(f, 4, i * 0.21) * So.shake;
    return <g key={"pl" + i} transform={`translate(${u(x)} ${u(y)})`} opacity={Math.max(So.pour, So.shake)}><GreyPuff r={u(0.2)} /></g>;
  });
  // THE BOINGS: a boring puff hops off the shaking sieve (9 frames before its BOING) in a round arc over into THE BIN
  const boings: React.ReactNode[] = [], boingRings: React.ReactNode[] = [];
  BOINGS.forEach((b, i) => {
    const uu = (f - (b - 9)) / 9;
    if (uu >= 0 && uu <= 1) {
      const x0 = SX + 0.45, y0 = RIM_Y - 0.05, x1 = BIN_X, y1 = BIN_T - 0.05;
      const x = x0 + (x1 - x0) * uu, y = y0 + (y1 - y0) * uu - 0.75 * Math.sin(Math.PI * uu);
      boings.push(<g key={"b" + i} transform={`translate(${u(x)} ${u(y)}) rotate(${uu * 200})`}><GreyPuff r={u(0.17)} /></g>);
    }
    const ru = (f - (b - 9)) / 5;
    if (ru >= 0 && ru <= 1) boingRings.push(<circle key={"br" + i} cx={u(SX + 0.45)} cy={u(RIM_Y - 0.08)} r={u(0.12 + 0.22 * ru)} fill="none" stroke={P.ring} strokeWidth={u(0.05) * (1 - ru)} opacity={1 - ru} />);
  });
  const tail = tailAt(f);
  const lid = Bi.lid, clunk = Bi.clunk;
  const binSq = 1 - 0.07 * clunk;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <clipPath id="cnThoughtIn"><ellipse cx={0} cy={0} rx={A - INK_W * 0.6} ry={Bh - INK_W * 0.6} /></clipPath>
        </defs>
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
            {/* a soft cool inner shade on the cloud's lower half: depth */}
            <ellipse cx={0} cy={Bh * 0.5} rx={A * 0.82} ry={Bh * 0.36} fill={P.cloudShade} opacity={0.55} />
            <g clipPath="url(#cnThoughtIn)">
            <g transform={`translate(${bx} ${by})`}>
              {/* the floor shadows (the machine + the bin stand on one soft ground line) */}
              {T.sorter > 0.001 ? <g opacity={T.sorter}><ellipse cx={u(SX)} cy={u(CUP_B + 0.02)} rx={u(0.62)} ry={u(0.08)} fill={P.thoughtRim} opacity={0.14} /><ellipse cx={u(BIN_X)} cy={u(BIN_B + 0.02)} rx={u(0.55)} ry={u(0.08)} fill={P.thoughtRim} opacity={0.14} /></g> : null}
              {T.sorter > 0.001 ? (
                <g transform={`translate(${u(SX)} ${u(CUP_B)}) scale(${snap(T.sorter)}) translate(${-u(SX)} ${-u(CUP_B)})`}>
                  {/* ---- THE SORTER (one connected machine, trembling as a whole) ---- */}
                  <g transform={`translate(${mX} 0) rotate(${mR} ${u(SX)} ${u(CUP_B)})`}>
                    {/* THE CUP's back + inside */}
                    <ellipse cx={u(SX)} cy={u(CUP_T)} rx={u(CUP_R)} ry={u(0.11)} fill={P.capDk} stroke={P.thoughtRim} strokeWidth={INK_W * 0.7} />
                    {/* THE GOLD PUFF sitting in the cup (behind the cup's front wall: its top + crown peek out) */}
                    {gold >= 0 && inCup ? <g transform={`translate(${u(SX)} ${u(gy)})`}><GoldPuff r={u(gR)} glow={Math.max(glowS, Vp.sparkle)} /></g> : null}
                    {/* THE CUP's front: a short fat rounded cup (never a tube) + its round lip */}
                    <path d={`M${u(SX - CUP_R)} ${u(CUP_T)} C${u(SX - CUP_R)} ${u(CUP_B - 0.05)} ${u(SX - CUP_R * 0.7)} ${u(CUP_B)} ${u(SX)} ${u(CUP_B)} C${u(SX + CUP_R * 0.7)} ${u(CUP_B)} ${u(SX + CUP_R)} ${u(CUP_B - 0.05)} ${u(SX + CUP_R)} ${u(CUP_T)} A${u(CUP_R)} ${u(0.11)} 0 0 1 ${u(SX - CUP_R)} ${u(CUP_T)} Z`} fill={P.cup} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} strokeLinejoin="round" />
                    <path d={`M${u(SX - CUP_R * 0.62)} ${u(CUP_T + 0.2)} C${u(SX - CUP_R * 0.62)} ${u(CUP_B - 0.2)} ${u(SX - CUP_R * 0.4)} ${u(CUP_B - 0.12)} ${u(SX - CUP_R * 0.2)} ${u(CUP_B - 0.1)}`} fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={u(0.06)} strokeLinecap="round" />
                    <circle cx={u(SX + CUP_R * 0.45)} cy={u(CUP_T + 0.38)} r={u(0.07)} fill={P.capDk} opacity={0.45} />
                    {/* THE SIEVE: a round band under the bowl with round holes (rattling) */}
                    <g transform={`translate(${sieveX} 0)`}>
                      {glowS > 0.01 ? <ellipse cx={u(SX)} cy={u(SIEVE_Y)} rx={u(SIEVE_R + 0.32)} ry={u(0.42)} fill={P.glowGold} opacity={0.5 * glowS} /> : null}
                      <rect x={u(SX - SIEVE_R)} y={u(SIEVE_Y - 0.13)} width={u(2 * SIEVE_R)} height={u(0.26)} rx={u(0.13)} fill={glowS > 0.35 ? P.gold : P.sieve} stroke={P.thoughtRim} strokeWidth={INK_W * 0.75} />
                      {[-0.42, -0.21, 0, 0.21, 0.42].map((x, i) => <circle key={i} cx={u(SX + x)} cy={u(SIEVE_Y + 0.005)} r={u(0.055)} fill={glowS > 0.35 ? P.goldDk : P.sieveDk} stroke={P.thoughtRim} strokeWidth={2.5} />)}
                    </g>
                    {/* THE BOWL: the back of the rim (the dark inside), the pile + the pour sinking in, then the front wall + the rim's front lip */}
                    <ellipse cx={u(SX)} cy={u(RIM_Y)} rx={u(BOWL_R)} ry={u(0.2)} fill={P.sorterDk} stroke={P.thoughtRim} strokeWidth={INK_W * 0.75} />
                    {pile}
                    {pourEls}
                    {gold >= 0 && !inCup ? <g transform={`translate(${u(SX)} ${u(gy)}) scale(${2 - gSq} ${gSq})`}><GoldPuff r={u(gR)} glow={Math.max(0.5, glowS)} /></g> : null}
                    <path d={`M${u(SX - BOWL_R)} ${u(RIM_Y)} C${u(SX - BOWL_R)} ${u(BOWL_BOT - 0.2)} ${u(SX - 0.62)} ${u(BOWL_BOT)} ${u(SX - 0.48)} ${u(BOWL_BOT)} L${u(SX + 0.48)} ${u(BOWL_BOT)} C${u(SX + 0.62)} ${u(BOWL_BOT)} ${u(SX + BOWL_R)} ${u(BOWL_BOT - 0.2)} ${u(SX + BOWL_R)} ${u(RIM_Y)} A${u(BOWL_R)} ${u(0.2)} 0 0 1 ${u(SX - BOWL_R)} ${u(RIM_Y)} Z`} fill={P.sorter} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} strokeLinejoin="round" opacity={gold >= 0 && gold < 0.6 ? 0.82 : 1} />
                    <path d={`M${u(SX - BOWL_R * 0.72)} ${u(RIM_Y + 0.2)} C${u(SX - BOWL_R * 0.66)} ${u(RIM_Y + 0.46)} ${u(SX - 0.5)} ${u(BOWL_BOT - 0.08)} ${u(SX - 0.32)} ${u(BOWL_BOT - 0.06)}`} fill="none" stroke={P.sorterHi} strokeWidth={u(0.07)} strokeLinecap="round" />
                    <path d={`M${u(SX - BOWL_R)} ${u(RIM_Y)} A${u(BOWL_R)} ${u(0.2)} 0 0 0 ${u(SX + BOWL_R)} ${u(RIM_Y)}`} fill="none" stroke={P.thoughtRim} strokeWidth={INK_W * 0.75} />
                    <path d={`M${u(SX - BOWL_R + 0.06)} ${u(RIM_Y + 0.06)} A${u(BOWL_R - 0.06)} ${u(0.16)} 0 0 0 ${u(SX + BOWL_R - 0.06)} ${u(RIM_Y + 0.06)}`} fill="none" stroke={P.sorterHi} strokeWidth={u(0.05)} />
                    {boingRings}
                  </g>
                  {/* the boring puffs bouncing over into THE BIN (drawn before the bin so they drop in behind its front) */}
                  {boings}
                  {/* ---- THE BIN: a round bin, a round dome lid (hops per boing, CLUNKS on "away"), a DRAWN trash-can icon ---- */}
                  <g transform={`translate(${u(BIN_X)} ${u(BIN_B)}) scale(${2 - binSq} ${binSq}) translate(${-u(BIN_X)} ${-u(BIN_B)})`}>
                    <path d={`M${u(BIN_X - BIN_R)} ${u(BIN_T)} L${u(BIN_X + BIN_R)} ${u(BIN_T)} C${u(BIN_X + BIN_R)} ${u(BIN_B - 0.3)} ${u(BIN_X + BIN_R * 0.86)} ${u(BIN_B)} ${u(BIN_X + BIN_R * 0.72)} ${u(BIN_B)} L${u(BIN_X - BIN_R * 0.72)} ${u(BIN_B)} C${u(BIN_X - BIN_R * 0.86)} ${u(BIN_B)} ${u(BIN_X - BIN_R)} ${u(BIN_B - 0.3)} ${u(BIN_X - BIN_R)} ${u(BIN_T)} Z`} fill={P.bin} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} strokeLinejoin="round" />
                    <path d={`M${u(BIN_X - BIN_R * 0.7)} ${u(BIN_T + 0.12)} C${u(BIN_X - BIN_R * 0.7)} ${u(BIN_B - 0.3)} ${u(BIN_X - BIN_R * 0.62)} ${u(BIN_B - 0.14)} ${u(BIN_X - BIN_R * 0.5)} ${u(BIN_B - 0.12)}`} fill="none" stroke="#ffffff" strokeOpacity={0.4} strokeWidth={u(0.06)} strokeLinecap="round" />
                    {/* the drawn trash-can icon on its front (a white badge disc + a can outline; NO text) */}
                    <circle cx={u(BIN_X)} cy={u((BIN_T + BIN_B) / 2 + 0.04)} r={u(0.27)} fill={P.binDk} />
                    <g fill="none" stroke={P.binIcon} strokeWidth={u(0.045)} strokeLinejoin="round" strokeLinecap="round" transform={`translate(${u(BIN_X)} ${u((BIN_T + BIN_B) / 2 + 0.04)})`}>
                      <path d={`M${u(-0.12)} ${u(-0.08)} L${u(0.12)} ${u(-0.08)} L${u(0.095)} ${u(0.16)} Q${u(0.09)} ${u(0.18)} ${u(0.07)} ${u(0.18)} L${u(-0.07)} ${u(0.18)} Q${u(-0.09)} ${u(0.18)} ${u(-0.095)} ${u(0.16)} Z`} />
                      <path d={`M${u(-0.16)} ${u(-0.13)} L${u(0.16)} ${u(-0.13)}`} />
                      <path d={`M${u(-0.04)} ${u(-0.18)} L${u(0.04)} ${u(-0.18)}`} />
                      <path d={`M${u(-0.035)} ${u(-0.02)} L${u(-0.03)} ${u(0.11)} M${u(0.035)} ${u(-0.02)} L${u(0.03)} ${u(0.11)}`} />
                    </g>
                    {/* the round dome lid (hinged at its right: hops open per boing, slams shut ON 598) */}
                    <g transform={`rotate(${-28 * lid * (1 - Bi.fill * 0.3)} ${u(BIN_X + BIN_R)} ${u(BIN_T)}) translate(0 ${-u(0.04) * lid})`}>
                      <path d={`M${u(BIN_X - BIN_R - 0.06)} ${u(BIN_T + 0.02)} C${u(BIN_X - BIN_R - 0.04)} ${u(BIN_T - 0.3)} ${u(BIN_X + BIN_R + 0.04)} ${u(BIN_T - 0.3)} ${u(BIN_X + BIN_R + 0.06)} ${u(BIN_T + 0.02)} Z`} fill={P.binDk} stroke={P.thoughtRim} strokeWidth={INK_W * 0.75} strokeLinejoin="round" />
                      <circle cx={u(BIN_X)} cy={u(BIN_T - 0.27)} r={u(0.07)} fill={P.binDk} stroke={P.thoughtRim} strokeWidth={INK_W * 0.55} />
                    </g>
                    {/* the CLUNK: two round dust puffs off the lid's sides */}
                    {clunk > 0.05 ? [-1, 1].map((sd) => <circle key={"cl" + sd} cx={u(BIN_X + sd * (BIN_R + 0.12 + 0.18 * (1 - clunk)))} cy={u(BIN_T - 0.06)} r={u(0.07 + 0.06 * (1 - clunk))} fill={P.puffHi} stroke={P.thoughtRim} strokeWidth={3} opacity={clunk} />) : null}
                  </g>
                  {/* THE VIP STAMP slamming onto the gold puff in the cup (the ONLY text in the bubble) */}
                  {Vp.k > 0.001 ? (
                    <g transform={`translate(${u(SX + 0.86)} ${u(CUP_T + 0.4)}) rotate(-14) scale(${snap(Vp.k)})`}>
                      {Vp.stamp > 0.05 ? <circle r={u(0.62) * (1.15 + 0.7 * (1 - Vp.stamp))} fill="none" stroke={P.sparkle} strokeWidth={u(0.07) * Vp.stamp} opacity={Vp.stamp} /> : null}
                      <circle cx={u(0.04)} cy={u(0.06)} r={u(0.6)} fill={P.thoughtRim} opacity={0.25} />
                      <circle r={u(0.6)} fill={P.vipRim} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} />
                      <circle r={u(0.49)} fill={P.vip} stroke={P.thoughtRim} strokeWidth={INK_W * 0.45} />
                      <circle r={u(0.42)} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={u(0.025)} />
                      <Word s="VIP" x={-textW("VIP", fsForCap(u(0.36))) * 0.5} y={u(0.0)} cap={u(0.36)} fill={P.vipInk} stroke={P.thoughtRim} sw={u(0.05)} />
                    </g>
                  ) : null}
                  {/* round sparkles round the gold puff */}
                  {Vp.sparkle > 0.01 ? ([[-0.62, -0.42, 0], [0.42, -0.62, 0.3], [-0.6, 0.5, 0.6], [1.5, -0.36, 0.15]] as const).map(([x, y, ph], i) => (
                    <Spark key={"sp" + i} x={u(SX + x)} y={u(CUP_T + y)} r={u(0.075) * Vp.sparkle * (0.7 + 0.3 * cycSin(f, 4, ph))} />
                  )) : null}
                </g>
              ) : null}
              {/* THE BRAIN (no arms) */}
              {T.brain > 0.001 ? (
                <g transform={`translate(${brainX} ${brainY}) translate(0 ${u(0.75)}) scale(${snap(T.brain) * sqX} ${snap(T.brain) * sqY}) translate(0 ${-u(0.75)}) rotate(${rot})`}><BrainBody s={s} M={M} blink={blink} glow={Bn.wow} /></g>
              ) : null}
              {/* THE BONK: a round impact puff where the brain butts the machine (546) */}
              {Bn.bonk > 0.08 ? (
                <g transform={`translate(${u(1.12)} ${u(-0.42)})`} opacity={Math.min(1, Bn.bonk * 1.4)}>
                  <circle r={u(0.14 + 0.16 * (1 - Bn.bonk))} fill={P.sparkle} stroke={P.thoughtRim} strokeWidth={4} />
                  {[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i - 2) * 0.62, R = u(0.3 + 0.2 * (1 - Bn.bonk)); return <circle key={i} cx={Math.cos(a) * R} cy={Math.sin(a) * R} r={u(0.045)} fill={P.sparkle} stroke={P.thoughtRim} strokeWidth={3} />; })}
                </g>
              ) : null}
              {Bn.wow > 0.05 ? ([[-1.0, -0.95, 0], [0.95, -1.05, 0.33], [-1.0, 0.45, 0.66]] as const).map(([x, y, ph], i) => <Spark key={"bw" + i} x={u(x)} y={u(y)} r={u(0.07) * (0.7 + 0.3 * cycSin(f, 4, ph)) * Bn.wow} />) : null}
            </g>
            </g>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
