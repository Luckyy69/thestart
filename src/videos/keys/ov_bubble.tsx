// OWNER: agent b (overlays). THE ENDING (shot 7, 702 - 772). NO FOLLOW SIGN.
//   THE COMMENT BUBBLE (story bubbleAt; BUBBLE_SCR): white speech bubble, thick ink rim, a tail toward BEAN's head, "HAPPENED / TO YOU?" stacked + a DRAWN round RED PANDA sticker on its top-right corner. SETTLED ON "happened".
//   THE CHEVRON (story arrowAt; TELL_SCR): "TELL ME" on a yellow tag + a ROUND disc with a fat rounded down chevron, bouncing on the beat.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bubbleAt, arrowAt, ovOp, KE_PAL, BUBBLE_SCR, TELL_SCR, BUB_WIN, TELL_WIN, FPS } from "./story";
import { OW, OH, MIN_CAP, fitLine, snap, Word, solve, facesOver, faceOf, bodiesOver, CAP_BAND, textW, fsForCap } from "./ov_kit";
import { headScr } from "./cast";

const P = KE_PAL;
const INK_W = 11;
/** the drawn RED PANDA icon (centre 0, 0; size s): round head, white cheeks + brow spots, two wide ears, flat lids */
const PandaIcon: React.FC<{ s: number }> = ({ s }) => (
  <g strokeLinecap="round" strokeLinejoin="round" stroke={P.bubbleInk} strokeWidth={Math.max(4, s * 0.1)}>
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 0.56 * s} ${-0.52 * s}) rotate(${d * 24})`}><rect x={-0.27 * s} y={-0.26 * s} width={0.54 * s} height={0.56 * s} rx={0.24 * s} fill={P.cream} /><rect x={-0.13 * s} y={-0.1 * s} width={0.26 * s} height={0.32 * s} rx={0.12 * s} fill={P.pandaDk} stroke="none" /></g>)}
    <rect x={-0.86 * s} y={-0.56 * s} width={1.72 * s} height={1.3 * s} rx={0.6 * s} fill={P.panda} />
    {[-1, 1].map((d) => <g key={d} stroke="none"><ellipse cx={d * 0.6 * s} cy={0.26 * s} rx={0.2 * s} ry={0.27 * s} fill={P.cream} /><ellipse cx={d * 0.36 * s} cy={-0.34 * s} rx={0.17 * s} ry={0.09 * s} fill={P.cream} /></g>)}
    <ellipse cx={0} cy={0.36 * s} rx={0.36 * s} ry={0.29 * s} fill={P.cream} stroke="none" />
    <rect x={-0.13 * s} y={0.14 * s} width={0.26 * s} height={0.15 * s} rx={0.07 * s} fill={P.bubbleInk} stroke="none" />
    {[-1, 1].map((d) => <g key={d}><circle cx={d * 0.38 * s} cy={0.02 * s} r={0.11 * s} fill={P.bubbleInk} stroke="none" /><path d={`M${d * 0.38 * s - 0.17 * s} ${-0.05 * s} L${d * 0.38 * s + 0.17 * s} ${-0.05 * s}`} fill="none" /></g>)}
    <path d={`M${-0.13 * s} ${0.45 * s} L ${0.13 * s} ${0.45 * s}`} fill="none" />
  </g>
);
const Chevron: React.FC<{ dr: number }> = ({ dr }) => (
  <g>
    <circle cx={5} cy={30} r={dr} fill={P.bubbleInk} opacity={0.26} />
    <circle cy={19} r={dr} fill="#ff8a2a" stroke={P.chevronInk} strokeWidth={INK_W} />
    <circle r={dr} fill={P.chevron} stroke={P.chevronInk} strokeWidth={INK_W} />
    <circle cx={-dr * 0.42} cy={-dr * 0.45} r={dr * 0.16} fill="#fff8d8" opacity={0.8} />
    <path d={`M${-dr * 0.42} ${-dr * 0.12} L0 ${dr * 0.3} L${dr * 0.42} ${-dr * 0.12}`} fill="none" stroke={P.chevronInk} strokeWidth={dr * 0.25} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
// layout (memoised once: static on the hold). The bubble = the rounded box (bw x bh) + the ear sticker overhanging its top-right corner
// (centre (bw / 2 - SX * es, -bh / 2 - SY * es), radius SR * es) + the tail dots below.
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const SX = 0.62, SY = 0.42, SR = 1.2, PADL = 0.42, PADR = 0.62;
const Q_LINES = ["HAPPENED", "TO YOU?"], Q_LONG = "HAPPENED", Q_LINE = 1.1;
type Lay = { dx: number; bob: number; up: boolean; tailX: number; cap: number; sx: number; tw: number; bw: number; bh: number; es: number; bx: number; by: number; tc: number; tsx: number; ttw: number; tx: number; ty: number; dr: number };
let LAY: Lay | null = null;
/** every overlay's width budget at the PEAK of its pop: 0.85 of the frame (outline + sticker included) */
const BUDGET = 0.85 * OW;
/** the bubble's top (sticker included) never above this (the watermark band on the left; a hair of sky on the right) */
const BUB_TOP = 0.03 * OH;
/** TELL ME stays under the chins (it takes the captions' place: they are off while it stands), clear of the phone app's own text below .85 */
const TELL_MIN = 0.745 * OH;
const lay = (): Lay => {
  if (LAY) return LAY;
  // the faces are sampled over each piece's OWN window
  const B0 = BUB_WIN[0], T0 = TELL_WIN[0], E1 = 735, E2 = BUB_WIN[1];
  const faces = [...facesOver(B0, E1), ...facesOver(736, E2)], bodies = [...bodiesOver(B0, E1), ...bodiesOver(736, E2)], hard = [...faces, CAP_BAND], w = [...faces.map(() => 40), 1];
  const facesT = [...facesOver(T0, E1), ...facesOver(736, E2)], bodiesT = bodiesOver(736, E2), hardT = [...facesT], wT = facesT.map(() => 40);   // (no caption while the tag says the words)
  // the bubble at cap c: "HAPPENED" (the longest line) as big as fits (>= MIN_CAP), squeezed >= MIN_SX, the whole bubble + its sticker
  // inside BUDGET (x 0.075 .. 0.925)
  const geo = (cap: number) => {
    const es = cap * 0.55, over = (SR - SX) * es, room = BUDGET - over - INK_W * 2 - (PADL + PADR) * cap;
    let c = cap;
    while (c > MIN_CAP + 1.5 && fitLine(Q_LONG, c, room - (PADL + PADR) * (c - cap)).sx < 0.9) c -= 1;
    const fit = fitLine(Q_LONG, c, room - (PADL + PADR) * (c - cap));
    const bw = fit.w + (PADL + PADR) * c, bh = c * (1.58 + Q_LINE);
    const top = Math.max(0, SY * es + SR * es - bh / 2), bot = 46;
    return { c, es, over, fit, bw, bh, top, bot, hw: (bw + over) / 2 + INK_W, hh: (bh + top + bot) / 2 + INK_W };
  };
  // the biggest cap with a clear spot (bodies kept clear first, then the faces only), above the watermark band on the left (the solver's
  // own top limit) or anywhere below BUB_TOP on the right; a tight framing: the least face overlap at the minimum cap
  const caps = [MIN_CAP + 1.5, MIN_CAP + 1];   // (kept low + flat)
  let G = geo(caps[0]), pb = { x: 0, y: 0, ok: false };
  for (const obs of [[...hard, ...bodies], hard]) {
    for (const c of caps) {
      const g = geo(c), bx0 = BUBBLE_SCR[0] * OW + g.over / 2, by0 = BUBBLE_SCR[1] * OH + (g.bot - g.top) / 2;
      const p = solve(`bubble|${obs.length}|${c.toFixed(1)}`, bx0, by0, g.hw, g.hh, obs, { up: 0.6, m: 6, quiet: true });
      if (p.ok) { G = g; pb = p; break; }
    }
    if (pb.ok) break;
  }
  if (!pb.ok) { G = geo(caps[1]); pb = solve("bubble", BUBBLE_SCR[0] * OW + G.over / 2, BUBBLE_SCR[1] * OH + (G.bot - G.top) / 2, G.hw, G.hh, hard, { up: 0.6, w, m: 6 }); }
  const { c, es, over, fit, bw, bh, top, bot } = G;
  const bx = clamp(pb.x, 0.075 * OW + G.hw, 0.925 * OW - G.hw) - over / 2, by = Math.max(BUB_TOP + top + bh / 2 + INK_W, Math.min(0.232 * OH, pb.y - (bot - top) / 2));   // (always in the free band over the heads)
  // "TELL ME" (a yellow tag) + the round chevron disc on its RIGHT (bobbing down; the tag stays still): sized so tag + chevron + rims fit
  // BUDGET at the peak of its pop
  const tc = Math.max(MIN_CAP + 1.5, TELL_SCR[2] * OH), dr = tc * 0.74, GAP = 22, BOB = 28;
  const tf = fitLine("TELL ME", tc, BUDGET - tc * 0.9 - GAP - 2 * dr - 2 * INK_W);
  const tagW = tf.w + tc * 0.9, tw2 = tagW + GAP + 2 * dr, th = Math.max(tc * 1.6, 2 * dr + BOB);
  const bubR = { x0: bx - bw / 2, x1: bx + bw / 2 + over, y0: by - bh / 2 - top, y1: by + bh / 2 + bot };
  // "TELL ME" (agent b): the LOW band between the chins and the caption band, over the two bodies (soft: a two-shot leaves no body-free
  // lane 0.8 of the frame wide), never on a face or the comment bubble; centred under the gap between the two heads
  const hb = faceOf("bean", 736, E2), hp = faceOf("panda", 736, E2), tcx = isFinite(hb[0] + hp[0]) ? (hb[0] + hp[0]) / 2 : TELL_SCR[0] * OW;
  const tq = solve("tell|body", tcx, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hardT, bubR, ...bodiesT], { minY: TELL_MIN, down: 0.8, quiet: true });
  const pt = tq.ok ? { ...tq } : { ...solve("tell", tcx, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hardT, bubR], { minY: TELL_MIN, down: 0.8, w: [...wT, 40] }) };
  pt.y = Math.min(pt.y, 0.8 * OH);
  pt.x = clamp(pt.x, 0.075 * OW + tw2 / 2 + INK_W, 0.925 * OW - tw2 / 2 - INK_W);
  // the tail points AT BEAN's head: down when the bubble sits above it (the plan), up when a tight framing pushed it below (its x is
  // re-aimed live per frame: tailXAt)
  const hd = faceOf("bean", B0, E1), up = by > hd[1];
  const tailX = clamp(hd[0] - bx, -bw * 0.3, bw * 0.3);
  LAY = { up, tailX, cap: c, sx: fit.sx, tw: fit.w, bw, bh, es, bx, by, tc, tsx: tf.sx, ttw: tf.w, tx: pt.x - tw2 / 2 + tagW / 2, ty: pt.y - (th - tc * 1.6) / 2, dr, dx: tagW / 2 + GAP + dr, bob: BOB };
  return LAY;
};
/** the tail's foot, re-aimed every frame just left of BEAN's live head, its tip slanting back to him */
const tailXAt = (L: Lay, f: number) => {
  const h = headScr(7, f / FPS, "bean").map((v) => v * 0.75);
  return isFinite(h[0]) && h[2] > 0 ? clamp(h[0] - 0.11 * OW - L.bx, -L.bw * 0.3, L.bw * 0.3) : L.tailX;
};
export const Bubble: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const k = bubbleAt(t), A = arrowAt(t);
  if (k <= 0.001 && A.k <= 0.001) return null;
  const L = lay(), { cap, bw, bh, es, bx, by, tc, tx, ty, dr } = L;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {k > 0.001 ? (
          // the pop is a VERTICAL squash-bounce when the bubble is at its width budget: sx never takes the outline +
          // sticker past 0.85 of the width (or within 7 % of an edge), sy never lifts its top (sticker included) above BUB_TOP
          <g transform={`translate(${bx} ${by}) scale(${snap(Math.min(k, Math.max(1, Math.min(BUDGET / (bw + (SR - SX) * es + 2 * INK_W), (bx - 0.07 * OW) / (bw / 2 + INK_W), (0.93 * OW - bx) / (bw / 2 + (SR - SX) * es + INK_W)))))} ${snap(Math.min(k, Math.max(1, (by - BUB_TOP) / (bh / 2 + Math.max(0, SY * es + SR * es - bh / 2) + INK_W))))})`} opacity={ovOp(k)}>
            {/* the soft drop shadow */}
            <rect x={-bw / 2 + 8} y={-bh / 2 + 40} width={bw} height={bh} rx={bh * 0.42} fill={P.bubbleInk} opacity={0.26} />
            {/* a neon-pink underside: the bubble is a thick glossy sticker */}
            <rect x={-bw / 2} y={-bh / 2 + 24} width={bw} height={bh} rx={bh * 0.42} fill="#ff4fa0" stroke={P.bubbleRim} strokeWidth={INK_W} />
            {/* the tail: a round nub + two dots toward BEAN's head (below the bubble, or above it when a tight framing put it under his face) */}
            {(() => {
              const tX = tailXAt(L, f), sg = L.up ? -1 : 1, x0 = tX, ys = sg * (bh / 2 + 6), dx = 0.05 * bw;
              return (
                <g>
                  <path d={`M${x0 - 38} ${sg * (bh / 2 - 12)} L${x0 + dx * 1.3} ${ys + sg * 34} L${x0 + 38} ${sg * (bh / 2 - 12)} Z`} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W * 2 + 8} strokeLinejoin="round" />
                  <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh * 0.42} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
                  <path d={`M${x0 - 38} ${sg * (bh / 2 - 12)} L${x0 + dx * 1.3} ${ys + sg * 34} L${x0 + 38} ${sg * (bh / 2 - 12)} Z`} fill={P.bubbleBg} stroke={P.bubbleBg} strokeWidth={8} strokeLinejoin="round" />
                </g>
              );
            })()}
            {Q_LINES.map((ln, i) => { const lw = textW(ln, fsForCap(cap)) * L.sx; return <Word key={i} s={ln} x={-lw / 2 + ((PADL - PADR) / 2) * cap} y={4 + (i - 0.5) * Q_LINE * cap} cap={cap} fill={P.bubbleInk} sx={L.sx} />; })}
            {/* the drawn RED PANDA sticker on the top-right corner */}
            <g transform={`translate(${bw / 2 - SX * es} ${-bh / 2 - SY * es}) rotate(10)`}>
              <circle cx={6} cy={10} r={SR * es} fill={P.bubbleInk} opacity={0.28} />
              <circle r={SR * es} fill="#ffd23a" stroke={P.bubbleRim} strokeWidth={INK_W} />
              <PandaIcon s={es * 0.9} />
            </g>
          </g>
        ) : null}
        {A.k > 0.001 ? (
          // the tag + chevron's PEAK width <= 0.85 of the frame, never within 7 % of an edge (x squash capped; the y
          // bounce stays)
          <g transform={`translate(${tx} ${ty}) scale(${snap(Math.min(A.k, Math.max(1, Math.min((tx - 0.07 * OW) / (L.ttw / 2 + tc * 0.45 + INK_W), (0.93 * OW - tx) / (L.dx + dr + INK_W), BUDGET / (L.ttw / 2 + tc * 0.45 + L.dx + dr + 2 * INK_W)))))} ${snap(A.k)})`} opacity={ovOp(A.k)}>
            <rect x={-L.ttw / 2 - tc * 0.45 + 6} y={-tc * 0.8 + 32} width={L.ttw + tc * 0.9} height={tc * 1.6} rx={tc * 0.8} fill={P.bubbleInk} opacity={0.26} />
            <rect x={-L.ttw / 2 - tc * 0.45} y={-tc * 0.8 + 20} width={L.ttw + tc * 0.9} height={tc * 1.6} rx={tc * 0.8} fill="#ff8a2a" stroke={P.chevronInk} strokeWidth={INK_W} />
            <rect x={-L.ttw / 2 - tc * 0.45} y={-tc * 0.8} width={L.ttw + tc * 0.9} height={tc * 1.6} rx={tc * 0.8} fill={P.chevron} stroke={P.chevronInk} strokeWidth={INK_W} />
            <rect x={-L.ttw / 2 - tc * 0.08} y={-tc * 0.7} width={L.ttw * 0.42} height={tc * 0.1} rx={tc * 0.05} fill="#fff3b8" opacity={0.85} />
            <Word s="TELL ME" x={-L.ttw / 2} y={0} cap={tc} fill={P.chevronInk} sx={L.tsx} />
            <g transform={`translate(${L.dx} ${A.bob * L.bob})`}><Chevron dr={dr} /></g>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
