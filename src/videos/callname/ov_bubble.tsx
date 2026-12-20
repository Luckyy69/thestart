// OWNER: agent b (overlays). THE ENDING (shot 5; wired by the lead in Callname.tsx over everything but the hook, the captions and the
// watermark). NO FOLLOW SIGN in this short. The spec (lead):
//   THE COMMENT BUBBLE (story bubbleAt; BUBBLE_SCR): a big white SPEECH BUBBLE (a soft rounded shape, a thick ink rim, a soft drop shadow, a
//     round tail of 2 dots toward BEAN's head) with "HAPPENED / TO YOU?" STACKED (bubbleInk, cap >= 6 %, squeezed >= MIN_SX) + a DRAWN
//     EAR + GOLD CROWNED PUFF icon sticker at its top-right corner (a round cartoon ear with a small gold crowned puff tucked against it:
//     never an emoji glyph). Pops in 693-700, SETTLED exactly 1 ON "happened" 701, held to 768, out 768-773. Clear of every face (BEAN, PAL),
//     the watermark corner and the hook band.
//   THE CHEVRON (story arrowAt; TELL_SCR): "TELL ME" (chevronInk on a yellow tag) beside a ROUND yellow disc with a fat rounded DOWN chevron;
//     SETTLED exactly 1 ON "Tell" 740 (from 734), the disc BOUNCES down (arrowAt.bob, from 742: the text stays still), held to 768, out 768-773.
// LEAD PLACEHOLDER (happytears' QA-fixed ending re-pointed): agent b tunes the sticker + spots.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bubbleAt, arrowAt, ovOp, CN_PAL, BUBBLE_SCR, TELL_SCR, FPS } from "./story";
import { OW, OH, MIN_CAP, fitLine, snap, Word, solve, facesOver, faceOf, bodiesOver, CAP_BAND, textW, fsForCap } from "./ov_kit";
import { headScr } from "./cast";

const P = CN_PAL;
const INK_W = 11;
/** the drawn EAR + GOLD CROWNED PUFF icon (centre 0, 0; size s): a round cartoon ear (an inner curl) with a small gold crowned puff at its
 *  upper right */
const EarIcon: React.FC<{ s: number }> = ({ s }) => {
  const sw = Math.max(4, s * 0.1);
  return (
    <g strokeLinejoin="round">
      <g transform={`translate(${-s * 0.24} ${s * 0.12})`}>
        {/* a round cartoon ear: the shell, a soft shade, the inner curl, a highlight */}
        <path d={`M${s * 0.1} ${-s * 0.72} C${-s * 0.5} ${-s * 0.74} ${-s * 0.62} ${-s * 0.1} ${-s * 0.4} ${s * 0.3} C${-s * 0.26} ${s * 0.58} ${-s * 0.2} ${s * 0.78} ${s * 0.08} ${s * 0.72} C${s * 0.34} ${s * 0.66} ${s * 0.26} ${s * 0.36} ${s * 0.4} ${s * 0.12} C${s * 0.56} ${-s * 0.14} ${s * 0.58} ${-s * 0.7} ${s * 0.1} ${-s * 0.72} Z`} fill={P.earIcon} stroke={P.bubbleInk} strokeWidth={sw} />
        <path d={`M${s * 0.14} ${-s * 0.38} C${-s * 0.22} ${-s * 0.44} ${-s * 0.26} ${s * 0.04} ${-s * 0.04} ${s * 0.12} C${s * 0.1} ${s * 0.18} ${s * 0.06} ${s * 0.34} ${-s * 0.06} ${s * 0.4}`} fill="none" stroke={P.earDk} strokeWidth={sw * 1.2} strokeLinecap="round" />
        <ellipse cx={-s * 0.2} cy={-s * 0.4} rx={s * 0.1} ry={s * 0.06} fill="#ffffff" opacity={0.75} transform={`rotate(-40 ${-s * 0.2} ${-s * 0.4})`} />
      </g>
      {/* the gold crowned puff tucked against it (+ a round sparkle) */}
      <g transform={`translate(${s * 0.5} ${-s * 0.3})`} stroke={P.bubbleInk} strokeWidth={sw * 0.8}>
        <path d={`M${-s * 0.2} ${-s * 0.18} L${-s * 0.25} ${-s * 0.48} L${-s * 0.1} ${-s * 0.33} L0 ${-s * 0.54} L${s * 0.1} ${-s * 0.33} L${s * 0.25} ${-s * 0.48} L${s * 0.2} ${-s * 0.18} Z`} fill={P.crown} />
        <circle cx={-s * 0.22} cy={s * 0.26} r={s * 0.08} fill={P.goldIcon} />
        <circle r={s * 0.3} fill={P.goldIcon} />
        <ellipse cx={-s * 0.1} cy={-s * 0.1} rx={s * 0.09} ry={s * 0.05} fill="#ffffff" stroke="none" opacity={0.85} />
      </g>
      <circle cx={s * 0.62} cy={s * 0.42} r={s * 0.08} fill={P.sparkle} stroke={P.bubbleInk} strokeWidth={sw * 0.5} />
    </g>
  );
};
/** the chevron's fat rounded down "V" in its round disc (radius dr) */
const Chevron: React.FC<{ dr: number }> = ({ dr }) => (
  <g>
    <circle cx={6} cy={10} r={dr} fill={P.bubbleInk} opacity={0.3} />
    <circle r={dr} fill={P.chevron} stroke={P.chevronInk} strokeWidth={INK_W} />
    <circle cx={-dr * 0.42} cy={-dr * 0.45} r={dr * 0.16} fill="#fff8d8" opacity={0.8} />
    <path d={`M${-dr * 0.42} ${-dr * 0.12} L0 ${dr * 0.3} L${dr * 0.42} ${-dr * 0.12}`} fill="none" stroke={P.chevronInk} strokeWidth={dr * 0.25} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
// layout (memoised once: static on the hold). The bubble = the rounded box (bw x bh) + the ear sticker overhanging its top-right corner
// (centre (bw / 2 - SX * es, -bh / 2 - SY * es), radius SR * es) + the tail dots below.
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const SX = 0.62, SY = 0.42, SR = 1.2, PADL = 0.42, PADR = 0.62;
const Q_LINES = ["HAPPENED", "TO YOU?"], Q_LONG = "HAPPENED", Q_LINE = 1.3;
type Lay = { dx: number; bob: number; up: boolean; tailX: number; cap: number; sx: number; tw: number; bw: number; bh: number; es: number; bx: number; by: number; tc: number; tsx: number; ttw: number; tx: number; ty: number; dr: number };
let LAY: Lay | null = null;
/** (Tongue A5 / Tripback A7) every overlay's width budget at the PEAK of its pop: 0.85 of the frame (outline + sticker included) */
const BUDGET = 0.85 * OW;
/** the bubble's top (sticker included) never above this (the watermark band on the left; a hair of sky on the right) */
const BUB_TOP = 0.03 * OH;
const lay = (): Lay => {
  if (LAY) return LAY;
  const faces = facesOver(693, 773), bodies = bodiesOver(693, 773), hard = [...faces, CAP_BAND], w = [...faces.map(() => 40), 1];
  // the bubble at cap c: "HAPPENED" (the longest line) as big as fits (>= MIN_CAP), squeezed >= MIN_SX, the whole bubble + its sticker
  // inside BUDGET (x 0.075 .. 0.925)
  const geo = (cap: number) => {
    const es = cap * 0.55, over = (SR - SX) * es, room = BUDGET - over - INK_W * 2 - (PADL + PADR) * cap;
    let c = cap;
    while (c > MIN_CAP + 1.5 && fitLine(Q_LONG, c, room - (PADL + PADR) * (c - cap)).sx < 0.9) c -= 1;
    const fit = fitLine(Q_LONG, c, room - (PADL + PADR) * (c - cap));
    const bw = fit.w + (PADL + PADR) * c, bh = c * (1.5 + Q_LINE);
    const top = Math.max(0, SY * es + SR * es - bh / 2), bot = 56;
    return { c, es, over, fit, bw, bh, top, bot, hw: (bw + over) / 2 + INK_W, hh: (bh + top + bot) / 2 + INK_W };
  };
  // the biggest cap with a clear spot (bodies kept clear first, then the faces only), above the watermark band on the left (the solver's
  // own top limit) or anywhere below BUB_TOP on the right; a tight framing: the least face overlap at the minimum cap
  const caps = [Math.max(MIN_CAP + 1.5, BUBBLE_SCR[2] * OH), MIN_CAP + 1.5];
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
  const bx = clamp(pb.x, 0.075 * OW + G.hw, 0.925 * OW - G.hw) - over / 2, by = Math.max(BUB_TOP + top + bh / 2 + INK_W, pb.y - (bot - top) / 2);
  // "TELL ME" (a yellow tag) + the round chevron disc on its RIGHT (bobbing down; the tag stays still): sized so tag + chevron + rims fit
  // BUDGET at the peak of its pop
  const tc = Math.max(MIN_CAP + 1.5, TELL_SCR[2] * OH), dr = tc * 0.74, GAP = 22, BOB = 28;
  const tf = fitLine("TELL ME", tc, BUDGET - tc * 0.9 - GAP - 2 * dr - 2 * INK_W);
  const tagW = tf.w + tc * 0.9, tw2 = tagW + GAP + 2 * dr, th = Math.max(tc * 1.6, 2 * dr + BOB);
  const bubR = { x0: bx - bw / 2, x1: bx + bw / 2 + over, y0: by - bh / 2 - top, y1: by + bh / 2 + bot };
  const tq = solve("tell|body", TELL_SCR[0] * OW, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hard, bubR, ...bodies], { down: 0.8, quiet: true });
  const pt = tq.ok ? { ...tq } : { ...solve("tell", TELL_SCR[0] * OW, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hard, bubR], { down: 0.8, w: [...w, 40] }) };
  pt.x = clamp(pt.x, 0.075 * OW + tw2 / 2 + INK_W, 0.925 * OW - tw2 / 2 - INK_W);
  // the tail points AT BEAN's head: down when the bubble sits above it (the plan), up when a tight framing pushed it below (its x is
  // re-aimed live per frame: tailXAt)
  const hd = faceOf("bean", 693, 773), up = by > hd[1];
  const tailX = clamp(hd[0] - bx, -bw * 0.3, bw * 0.3);
  LAY = { up, tailX, cap: c, sx: fit.sx, tw: fit.w, bw, bh, es, bx, by, tc, tsx: tf.sx, ttw: tf.w, tx: pt.x - tw2 / 2 + tagW / 2, ty: pt.y - (th - tc * 1.6) / 2, dr, dx: tagW / 2 + GAP + dr, bob: BOB };
  return LAY;
};
/** (Tripback A5) the tail's x re-aimed every frame at BEAN's live head (he turns to the lens 691-699), within the bubble's middle 0.6 */
const tailXAt = (L: Lay, f: number) => {
  const h = headScr(5, f / FPS, "bean").map((v) => v * 0.75);
  return isFinite(h[0]) && h[2] > 0 ? clamp(h[0] - L.bx, -L.bw * 0.3, L.bw * 0.3) : L.tailX;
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
          // (Tongue A5 / Tripback A7) the pop is a VERTICAL squash-bounce when the bubble is at its width budget: sx never takes the outline +
          // sticker past 0.85 of the width (or within 7 % of an edge), sy never lifts its top (sticker included) above BUB_TOP
          <g transform={`translate(${bx} ${by}) scale(${snap(Math.min(k, Math.max(1, Math.min(BUDGET / (bw + (SR - SX) * es + 2 * INK_W), (bx - 0.07 * OW) / (bw / 2 + INK_W), (0.93 * OW - bx) / (bw / 2 + (SR - SX) * es + INK_W)))))} ${snap(Math.min(k, Math.max(1, (by - BUB_TOP) / (bh / 2 + Math.max(0, SY * es + SR * es - bh / 2) + INK_W))))})`} opacity={ovOp(k)}>
            {/* the soft drop shadow */}
            <rect x={-bw / 2 + 10} y={-bh / 2 + 16} width={bw} height={bh} rx={bh * 0.42} fill={P.bubbleInk} opacity={0.28} />
            {/* the tail: a round nub + two dots toward BEAN's head (below the bubble, or above it when a tight framing put it under his face) */}
            {(() => {
              const tX = tailXAt(L, f), sg = L.up ? -1 : 1, x0 = tX, ys = sg * (bh / 2 + 6), dx = Math.sign(tX || -1) * 0.04 * bw;
              return (
                <g>
                  <circle cx={x0} cy={ys} r={30} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
                  <circle cx={x0 + dx} cy={ys + sg * 46} r={17} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W - 2} />
                  <circle cx={x0 + dx * 1.8} cy={ys + sg * 78} r={9} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W - 4} />
                  <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh * 0.42} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
                  <circle cx={x0} cy={ys} r={30 - INK_W / 2} fill={P.bubbleBg} />
                  <rect x={x0 - 40} y={L.up ? -bh / 2 + INK_W / 2 : bh / 2 - 40} width={80} height={40 - INK_W / 2} fill={P.bubbleBg} />
                </g>
              );
            })()}
            {Q_LINES.map((ln, i) => { const lw = textW(ln, fsForCap(cap)) * L.sx; return <Word key={i} s={ln} x={-lw / 2 + ((PADL - PADR) / 2) * cap} y={4 + (i - 0.5) * Q_LINE * cap} cap={cap} fill={P.bubbleInk} sx={L.sx} />; })}
            {/* the EAR + GOLD PUFF sticker on the top-right corner */}
            <g transform={`translate(${bw / 2 - SX * es} ${-bh / 2 - SY * es}) rotate(10)`}>
              <circle cx={6} cy={10} r={SR * es} fill={P.bubbleInk} opacity={0.28} />
              <circle r={SR * es} fill={P.labelBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
              <EarIcon s={es * 0.92} />
            </g>
          </g>
        ) : null}
        {A.k > 0.001 ? (
          // (Tongue A5 / Tripback A7) the tag + chevron's PEAK width <= 0.85 of the frame, never within 7 % of an edge (x squash capped; the y
          // bounce stays)
          <g transform={`translate(${tx} ${ty}) scale(${snap(Math.min(A.k, Math.max(1, Math.min((tx - 0.07 * OW) / (L.ttw / 2 + tc * 0.45 + INK_W), (0.93 * OW - tx) / (L.dx + dr + INK_W), BUDGET / (L.ttw / 2 + tc * 0.45 + L.dx + dr + 2 * INK_W)))))} ${snap(A.k)})`} opacity={ovOp(A.k)}>
            <rect x={-L.ttw / 2 - tc * 0.45 + 8} y={-tc * 0.8 + 12} width={L.ttw + tc * 0.9} height={tc * 1.6} rx={tc * 0.8} fill={P.bubbleInk} opacity={0.28} />
            <rect x={-L.ttw / 2 - tc * 0.45} y={-tc * 0.8} width={L.ttw + tc * 0.9} height={tc * 1.6} rx={tc * 0.8} fill={P.chevron} stroke={P.chevronInk} strokeWidth={INK_W} />
            <Word s="TELL ME" x={-L.ttw / 2} y={0} cap={tc} fill={P.chevronInk} sx={L.tsx} />
            <g transform={`translate(${L.dx} ${A.bob * L.bob})`}><Chevron dr={dr} /></g>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
