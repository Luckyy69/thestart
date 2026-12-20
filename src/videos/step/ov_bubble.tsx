// OWNER: agent b (overlays). THE ENDING (shot 5; wired by the lead in Step.tsx over everything but the hook, the captions and the watermark).
// NO FOLLOW SIGN in this short. The spec (lead):
//   THE COMMENT BUBBLE (story bubbleAt; BUBBLE_SCR): a big white SPEECH BUBBLE (a soft rounded shape, a thick ink rim, a soft drop shadow, a
//     round tail of 2 dots toward BEAN's head) with "HAPPENED / TO YOU?" STACKED (bubbleInk, cap >= 6 %, squeezed >= MIN_SX) + a DRAWN
//     SHOE-PRINT icon sticker at its top-right corner (a round sole + a round heel pad, red: never an emoji glyph). Pops in 546-559, SETTLED
//     exactly 1 ON "happened" 560, held to 612, out 612-617. Clear of every face, the watermark corner and the hook band.
//   THE CHEVRON (story arrowAt; TELL_SCR): "TELL ME" (chevronInk on a yellow tag) beside a ROUND yellow disc with a fat rounded DOWN chevron;
//     SETTLED exactly 1 ON "Tell" 590 (from 584), the disc BOUNCES down (arrowAt.bob, from 592: the text stays still), held to 612, out 612-617.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bubbleAt, arrowAt, ovOp, SP_PAL, BUBBLE_SCR, TELL_SCR, FPS } from "./story";
import { OW, OH, OM, MIN_CAP, fitLine, snap, Word, solve, facesOver, faceOf, bodiesOver, CAP_BAND, textW, fsForCap } from "./ov_kit";

const P = SP_PAL;
const INK_W = 11;
/** the drawn SHOE-PRINT icon (centre 0, 0; half length s): ONE sneaker sole seen from below (a wide round toe box, a narrow arch, a round
 *  heel; a split between the sole + the heel), with fat rounded tread bars, plus a smaller faded print behind it (a walking trail) */
const solePath = (s: number) => {
  const q = (x: number, y: number) => `${(x * s).toFixed(1)} ${(y * s).toFixed(1)}`;
  return `M${q(0, -1)} C${q(0.4, -1)} ${q(0.5, -0.62)} ${q(0.44, -0.3)} C${q(0.4, -0.08)} ${q(0.26, 0.02)} ${q(0.24, 0.16)} L${q(-0.3, 0.16)} C${q(-0.34, 0.0)} ${q(-0.46, -0.16)} ${q(-0.46, -0.4)} C${q(-0.46, -0.76)} ${q(-0.32, -1)} ${q(0, -1)} Z`;
};
const heelPath = (s: number) => {
  const q = (x: number, y: number) => `${(x * s).toFixed(1)} ${(y * s).toFixed(1)}`;
  return `M${q(-0.28, 0.32)} L${q(0.26, 0.32)} C${q(0.3, 0.62)} ${q(0.22, 1)} ${q(-0.01, 1)} C${q(-0.24, 1)} ${q(-0.32, 0.62)} ${q(-0.28, 0.32)} Z`;
};
const Print: React.FC<{ s: number; fill: string; ink: string; tread: boolean }> = ({ s, fill, ink, tread }) => {
  const sw = Math.max(3, s * 0.08);
  return (
    <g>
      <path d={solePath(s)} fill={fill} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
      <path d={heelPath(s)} fill={fill} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
      {tread ? (
        <g stroke="#ffffff" strokeWidth={s * 0.09} strokeLinecap="round" opacity={0.75}>
          <path d={`M${-0.24 * s} ${-0.72 * s} L${0.22 * s} ${-0.72 * s}`} />
          <path d={`M${-0.3 * s} ${-0.46 * s} L${0.26 * s} ${-0.46 * s}`} />
          <path d={`M${-0.24 * s} ${-0.2 * s} L${0.18 * s} ${-0.2 * s}`} />
          <path d={`M${-0.14 * s} ${0.56 * s} L${0.12 * s} ${0.56 * s}`} />
          <path d={`M${-0.14 * s} ${0.78 * s} L${0.12 * s} ${0.78 * s}`} />
        </g>
      ) : null}
    </g>
  );
};
const PrintIcon: React.FC<{ s: number }> = ({ s }) => (
  <g>
    <g transform={`translate(${-s * 0.42} ${s * 0.3}) rotate(-8) scale(0.62)`} opacity={0.45}><Print s={s} fill={P.printIcon} ink={P.bubbleInk} tread={false} /></g>
    <g transform={`translate(${s * 0.2} ${-s * 0.06}) rotate(14)`}><Print s={s} fill={P.printIcon} ink={P.bubbleInk} tread /></g>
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
// layout (memoised once: static on the hold). The bubble = the rounded box (bw x bh) + the eye sticker overhanging its top-right corner
// (centre (bw / 2 - SX * es, -bh / 2 - SY * es), radius SR * es) + the tail dots below.
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const SX = 0.62, SY = 0.42, SR = 1.2, PADL = 0.42, PADR = 0.62;
const Q_LINES = ["HAPPENED", "TO YOU?"], Q_LONG = "HAPPENED", Q_LINE = 1.3;
type Lay = { dx: number; bob: number; up: boolean; tailX: number; cap: number; sx: number; tw: number; bw: number; bh: number; es: number; bx: number; by: number; tc: number; tsx: number; ttw: number; tx: number; ty: number; dr: number };
let LAY: Lay | null = null;
const lay = (): Lay => {
  if (LAY) return LAY;
  const cap = Math.max(MIN_CAP + 1.5, BUBBLE_SCR[2] * OH), es = cap * 0.55, over = (SR - SX) * es;
  // "HAPPENED" (the longest line): as big as fits (>= MIN_CAP), squeezed >= MIN_SX
  // (QA B12) the whole bubble + its shoe-print sticker stays inside the middle 0.86 of the frame width (x 0.07 .. 0.93)
  const room = Math.min(OW - 2 * OM, 0.86 * OW) - over - INK_W * 2 - (PADL + PADR) * cap;
    let c = cap;
  while (c > MIN_CAP + 1.5 && fitLine(Q_LONG, c, room - (PADL + PADR) * (c - cap)).sx < 0.9) c -= 1;
  const fit = fitLine(Q_LONG, c, room - (PADL + PADR) * (c - cap));
  const bw = fit.w + (PADL + PADR) * c, bh = c * (1.5 + Q_LINE);
  const faces = facesOver(546, 617), hard = [...faces, CAP_BAND], w = [...faces.map(() => 40), 1];
  const top = SY * es + SR * es - bh / 2 > 0 ? SY * es + SR * es - bh / 2 : 0, bot = 56;
  const hw = (bw + over) / 2 + INK_W, hh = (bh + top + bot) / 2 + INK_W;
  const bx0 = BUBBLE_SCR[0] * OW + over / 2, by0 = BUBBLE_SCR[1] * OH + (bot - top) / 2, bodies = bodiesOver(546, 617);
  const pq = solve("bubble|body", bx0, by0, hw, hh, [...hard, ...bodies], { up: 0.6, m: 6, quiet: true });
  const pb = pq.ok ? pq : solve("bubble", bx0, by0, hw, hh, hard, { up: 0.6, w, m: 6 });
  const bx = clamp(pb.x, 0.07 * OW + hw, 0.93 * OW - hw) - over / 2, by = pb.y - (bot - top) / 2;
  // "TELL ME" (a yellow tag) + the round chevron disc on its RIGHT (bobbing down; the tag stays still)
  const tc = Math.max(MIN_CAP + 1.5, TELL_SCR[2] * OH), dr = tc * 0.74, GAP = 22, BOB = 28;
  const tf = fitLine("TELL ME", tc, Math.min(OW - 2 * OM, 0.86 * OW) - tc * 0.9 - GAP - 2 * dr - 2 * INK_W);
  const tagW = tf.w + tc * 0.9, tw2 = tagW + GAP + 2 * dr, th = Math.max(tc * 1.6, 2 * dr + BOB);
  const bubR = { x0: bx - bw / 2, x1: bx + bw / 2 + over, y0: by - bh / 2 - top, y1: by + bh / 2 + bot };
  const tq = solve("tell|body", TELL_SCR[0] * OW, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hard, bubR, ...bodies], { down: 0.8, quiet: true });
  const pt = tq.ok ? { ...tq } : { ...solve("tell", TELL_SCR[0] * OW, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hard, bubR], { down: 0.8, w: [...w, 40] }) };
  pt.x = clamp(pt.x, 0.07 * OW + tw2 / 2 + INK_W, 0.93 * OW - tw2 / 2 - INK_W);
  // the tail points AT BEAN's head: down when the bubble sits above it (the plan), up when a tight framing pushed it below
  const hd = faceOf("bean", 546, 617), up = by > hd[1];
  const tailX = clamp(hd[0] - bx, -bw * 0.3, bw * 0.3);
  LAY = { up, tailX, cap: c, sx: fit.sx, tw: fit.w, bw, bh, es, bx, by, tc, tsx: tf.sx, ttw: tf.w, tx: pt.x - tw2 / 2 + tagW / 2, ty: pt.y - (th - tc * 1.6) / 2, dr, dx: tagW / 2 + GAP + dr, bob: BOB };
  return LAY;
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
          <g transform={`translate(${bx} ${by}) scale(${snap(Math.min(k, Math.max(1, Math.min(bx - 0.04 * OW, 0.96 * OW - bx) / (bw / 2 + (SR + 0.2) * es + INK_W))))})`} opacity={ovOp(k)}>
            {/* the soft drop shadow */}
            <rect x={-bw / 2 + 10} y={-bh / 2 + 16} width={bw} height={bh} rx={bh * 0.42} fill={P.bubbleInk} opacity={0.28} />
            {/* the tail: a round nub + two dots toward BEAN's head (below the bubble, or above it when a tight framing put it under his face) */}
            {(() => {
              const sg = L.up ? -1 : 1, x0 = L.tailX, ys = sg * (bh / 2 + 6), dx = Math.sign(L.tailX || -1) * 0.04 * bw;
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
            {/* the SHOE-PRINT sticker on the top-right corner */}
            <g transform={`translate(${bw / 2 - SX * es} ${-bh / 2 - SY * es}) rotate(10)`}>
              <circle cx={6} cy={10} r={SR * es} fill={P.bubbleInk} opacity={0.28} />
              <circle r={SR * es} fill={P.labelBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
              <PrintIcon s={es * 0.8} />
            </g>
          </g>
        ) : null}
        {A.k > 0.001 ? (
          <g transform={`translate(${tx} ${ty}) scale(${snap(Math.min(A.k, Math.max(1, Math.min((tx - 0.04 * OW) / (L.ttw / 2 + tc * 0.45 + INK_W), (0.96 * OW - tx) / (L.dx + dr + INK_W)))))})`} opacity={ovOp(A.k)}>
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
