// OWNER: agent b (overlays). THE ENDING (shot 4; wired by the lead in Tongue.tsx over everything but the hook, the captions and the watermark).
// NO FOLLOW SIGN in this short. The spec (lead):
//   THE COMMENT BUBBLE (story bubbleAt; BUBBLE_SCR): a big white SPEECH BUBBLE (a soft rounded shape, a thick ink rim, a soft drop shadow, a
//     round tail of 2 dots toward BEAN's head) with "WHAT WORD / DID YOU LOSE?" STACKED (bubbleInk, cap >= 6 %, squeezed >= MIN_SX) + a DRAWN
//     round SPEECH-DOTS icon sticker at its top-right corner (a round teal speech balloon with three white dots: never an emoji glyph). Pops in
//     590-597, SETTLED exactly 1 ON "word" 598, held to 656, out 656-661. Clear of every face, the watermark corner and the hook band.
//   THE CHEVRON (story arrowAt; TELL_SCR): "TELL ME" (chevronInk on a yellow tag) beside a ROUND yellow disc with a fat rounded DOWN chevron;
//     SETTLED exactly 1 ON "Tell" 638 (from 632), the disc BOUNCES down (arrowAt.bob, from 640: the text stays still), held to 656, out 656-661.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bubbleAt, arrowAt, ovOp, TG_PAL, BUBBLE_SCR, TELL_SCR, FPS } from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, fitLine, snap, Word, solve, facesOver, faceOf, bodiesOver, CAP_BAND, textW, fsForCap } from "./ov_kit";

const P = TG_PAL;
const INK_W = 11;
/** the drawn SPEECH-DOTS icon (centre 0, 0; half size s): a round teal speech balloon (+ a round tail nub) with three round white dots */
const DotsIcon: React.FC<{ s: number }> = ({ s }) => (
  <g>
    <path d={`M${-s * 0.45} ${s * 0.5} L${-s * 0.7} ${s * 0.95} L${-s * 0.05} ${s * 0.62} Z`} fill={P.dotsIcon} stroke={P.bubbleInk} strokeWidth={Math.max(3, s * 0.08)} strokeLinejoin="round" />
    <ellipse rx={s * 0.95} ry={s * 0.72} fill={P.dotsIcon} stroke={P.bubbleInk} strokeWidth={Math.max(3, s * 0.08)} />
    {[-1, 0, 1].map((i) => <circle key={i} cx={i * s * 0.42} cy={0} r={s * 0.14} fill="#ffffff" />)}
  </g>
);
/** the chevron's fat rounded down "V" in its round disc (radius dr) */
const Chevron: React.FC<{ dr: number }> = ({ dr }) => (
  <g>
    <circle cx={6} cy={10} r={dr} fill={P.bubbleInk} opacity={0.3} />
    <circle r={dr} fill={P.chevron} stroke={P.chevronInk} strokeWidth={INK_W} />
    <circle cx={-dr * 0.42} cy={-dr * 0.45} r={dr * 0.16} fill="#fff8d8" opacity={0.8} />
    <path d={`M${-dr * 0.42} ${-dr * 0.12} L0 ${dr * 0.3} L${dr * 0.42} ${-dr * 0.12}`} fill="none" stroke={P.chevronInk} strokeWidth={dr * 0.25} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
// layout (memoised once: static on the hold). (QA: at 620 the two-line bubble ran off the right edge: "DID YOU LOSE?" is ~1.2 x the frame
// width at the 6 % cap, it can never fit on one line.) Now THREE stacked lines "WHAT WORD" / "DID YOU" / "LOSE?" (one cap, one squeeze, set
// by the widest line "WHAT WORD"), the drawn speech-dots icon INLINE after "LOSE?" (no corner overhang), the box (bw x bh) + its outline +
// its drop shadow (straight down) inside x 0.07 .. 0.93 of the frame (<= 0.86 of the width), the tail dots below toward BEAN's head.
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const Q_LINES = ["WHAT WORD", "DID YOU", "LOSE?"], Q_LINE = 1.2, PADX = 0.16, PADY = 0.3, ICON_GAP = 0.22, ICON_D = 1.2, TAIL = 76, SH_Y = 16;
const Q_LONG = Q_LINES.reduce((a, b) => (textW(b, 1) > textW(a, 1) ? b : a));
/** the bubble's outer width budget (px): 0.86 of the frame minus the outline */
const BUDGET = 0.85 * OW - INK_W;
/** (QA A5) the bubble's top edge (incl. the rim) never above BUB_TOP of the frame height: clear of the watermark band at every frame */
const BUB_TOP = 0.165;
type Lay = { bob: number; up: boolean; tailX: number; cap: number; sx: number; bw: number; bh: number; bx: number; by: number; tc: number; tsx: number; ttw: number; tx: number; ty: number; dr: number; dx: number };
let LAY: Lay | null = null;
const lay = (): Lay => {
  if (LAY) return LAY;
  // the biggest cap (>= MIN_CAP) whose widest line fits the budget at a squeeze >= MIN_SX; at the minimum cap: the squeeze that fits
  let c = Math.max(MIN_CAP + 1.5, BUBBLE_SCR[2] * OH);
  const room = (q: number) => BUDGET - 2 * PADX * q;
  while (c > MIN_CAP + 1.5 && textW(Q_LONG, fsForCap(c)) * MIN_SX > room(c)) c -= 0.5;
  const sx = Math.min(1, room(c) / textW(Q_LONG, fsForCap(c)));
  const lineW = (s: string, i: number) => textW(s, fsForCap(c)) * sx + (i === Q_LINES.length - 1 ? (ICON_GAP + ICON_D) * c : 0);
  const tw = Math.max(...Q_LINES.map(lineW)), bw = tw + 2 * PADX * c, bh = c * (1 + Q_LINE * (Q_LINES.length - 1)) + 2 * PADY * c;
  const faces = facesOver(590, 661), hard = [...faces, CAP_BAND], w = [...faces.map(() => 40), 1];
  const hw = bw / 2 + INK_W / 2, hh = (bh + SH_Y) / 2 + INK_W;
  const bx0 = BUBBLE_SCR[0] * OW, by0 = BUBBLE_SCR[1] * OH + SH_Y / 2, bodies = bodiesOver(590, 661);
  const topY = BUB_TOP * OH, cMin = topY + bh / 2 + INK_W / 2;
  const pq = solve("bubble|body", bx0, Math.max(by0, cMin + SH_Y / 2), hw, hh, [...hard, ...bodies], { up: 0.6, m: 6, quiet: true, minY: topY });
  const pb = pq.ok ? pq : solve("bubble", bx0, Math.max(by0, cMin + SH_Y / 2), hw, hh, hard, { up: 0.6, w, m: 6, minY: topY });
  const bx = clamp(pb.x, 0.075 * OW + hw, 0.925 * OW - hw), by = Math.max(cMin, pb.y - SH_Y / 2);
  // "TELL ME" (a yellow tag) + the round chevron disc on its RIGHT (bobbing down; the tag stays still)
  const tc = Math.max(MIN_CAP + 1.5, TELL_SCR[2] * OH), dr = tc * 0.74, GAP = 22, BOB = 28;
  const tf = fitLine("TELL ME", tc, Math.min(OW - 2 * OM, 0.85 * OW) - tc * 0.9 - GAP - 2 * dr - 2 * INK_W);
  const tagW = tf.w + tc * 0.9, tw2 = tagW + GAP + 2 * dr, th = Math.max(tc * 1.6, 2 * dr + BOB);
  const bubR = { x0: bx - bw / 2, x1: bx + bw / 2, y0: by - bh / 2, y1: by + bh / 2 + TAIL };
  const tq = solve("tell|body", TELL_SCR[0] * OW, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hard, bubR, ...bodies], { down: 0.8, quiet: true });
  const pt = tq.ok ? { ...tq } : { ...solve("tell", TELL_SCR[0] * OW, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hard, bubR], { down: 0.8, w: [...w, 40] }) };
  pt.x = clamp(pt.x, 0.075 * OW + tw2 / 2 + INK_W, 0.925 * OW - tw2 / 2 - INK_W);
  // the tail points AT BEAN's head: down when the bubble sits above it (the plan), up when a tight framing pushed it below
  const hd = faceOf("bean", 590, 661), up = by > hd[1];
  const tailX = clamp(hd[0] - bx, -bw * 0.3, bw * 0.3);
  LAY = { up, tailX, cap: c, sx, bw, bh, bx, by, tc, tsx: tf.sx, ttw: tf.w, tx: pt.x - tw2 / 2 + tagW / 2, ty: pt.y - (th - tc * 1.6) / 2, dr, dx: tagW / 2 + GAP + dr, bob: BOB };
  return LAY;
};
export const Bubble: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const k = bubbleAt(t), A = arrowAt(t);
  if (k <= 0.001 && A.k <= 0.001) return null;
  const L = lay(), { cap, bw, bh, bx, by, tc, tx, ty, dr } = L;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {k > 0.001 ? (
          // (QA A5) the pop is a VERTICAL squash-bounce when the bubble is at its width budget: sx never takes the outline past 0.85 of the width,
          // sy never lifts its top above BUB_TOP
          <g transform={`translate(${bx} ${by}) scale(${snap(Math.min(k, Math.max(1, (0.85 * OW) / (bw + INK_W))))} ${snap(Math.min(k, Math.max(1, (by - BUB_TOP * OH) / (bh / 2 + INK_W / 2))))})`} opacity={ovOp(k)}>
            {/* the soft drop shadow (straight down: it never widens the bubble) */}
            <rect x={-bw / 2} y={-bh / 2 + SH_Y} width={bw} height={bh} rx={cap * 0.5} fill={P.bubbleInk} opacity={0.28} />
            {/* the tail: a round nub + two dots toward BEAN's head (below the bubble, or above it when a tight framing put it under his face) */}
            {(() => {
              const sg = L.up ? -1 : 1, x0 = L.tailX, ys = sg * (bh / 2 + 6), dx = Math.sign(L.tailX || -1) * 0.04 * bw;
              return (
                <g>
                  <circle cx={x0} cy={ys} r={30} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
                  <circle cx={x0 + dx} cy={ys + sg * 44} r={16} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W - 2} />
                  <circle cx={x0 + dx * 1.8} cy={ys + sg * 70} r={9} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W - 4} />
                  <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={cap * 0.5} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
                  <circle cx={x0} cy={ys} r={30 - INK_W / 2} fill={P.bubbleBg} />
                  <rect x={x0 - 40} y={L.up ? -bh / 2 + INK_W / 2 : bh / 2 - 40} width={80} height={40 - INK_W / 2} fill={P.bubbleBg} />
                </g>
              );
            })()}
            {Q_LINES.map((ln, i) => {
              const last = i === Q_LINES.length - 1, lw = textW(ln, fsForCap(cap)) * L.sx, iw = last ? (ICON_GAP + ICON_D) * cap : 0, x0 = -(lw + iw) / 2;
              const y = (i - (Q_LINES.length - 1) / 2) * Q_LINE * cap;
              return (
                <g key={i}>
                  <Word s={ln} x={x0} y={y} cap={cap} fill={P.bubbleInk} sx={L.sx} />
                  {last ? <g transform={`translate(${x0 + lw + (ICON_GAP + ICON_D / 2) * cap} ${y + cap * 0.02}) rotate(-6)`}><DotsIcon s={cap * ICON_D * 0.48} /></g> : null}
                </g>
              );
            })}
          </g>
        ) : null}
        {A.k > 0.001 ? (
          // (QA A5) the tag + chevron's PEAK width <= 0.85 of the frame (x squash capped; the y bounce stays)
          <g transform={`translate(${tx} ${ty}) scale(${snap(Math.min(A.k, Math.max(1, Math.min((tx - 0.075 * OW) / (L.ttw / 2 + tc * 0.45 + INK_W), (0.925 * OW - tx) / (L.dx + dr + INK_W), (0.85 * OW) / (L.ttw / 2 + tc * 0.45 + L.dx + dr + 2 * INK_W)))))} ${snap(A.k)})`} opacity={ovOp(A.k)}>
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
