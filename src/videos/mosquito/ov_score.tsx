// OWNER: agent b (overlays). THE "MAGNET SCORE: 100" CARD (shot 3: story scoreAt; global frame; wired by the lead in Mosquito.tsx). The spec:
//   - A chunky cream card (scoreBg, ink scoreInk, a pink rim scoreRim) at SCORE_SCR (centre x, y; cap height SCORE_SCR[2] >= 6 %): TWO rows:
//     "MAGNET SCORE" (one row would not fit at a 6 % cap: "MAGNET" / "SCORE" + the number, agent b picks the layout that fits the 1032 px
//     frame) + a BIG slot-machine number window "100" (scoreNum red, the window like a little odometer: three digit drums).
//   - scoreAt.card: SETTLED exactly 1 from 548 (ON "score" 549), held to 660, out 660-664. THE STUCK ROLL (scoreAt.roll 555-565): the three
//     digit drums TRY to roll (the digits blur-slide up and down a little, never landing on another number: always readable as 1-0-0 again by
//     565), THE CLUNK ON "change" 565 (scoreAt.clunk: a tiny shake of the card + the digits snapping back), stuck ticks ON 604 (years) + 644
//     (showers) (scoreAt.tick: a tiny jolt). The value NEVER changes (100). No partial words.
//   - Never over BEAN's face (cam pass: his head below the card 543-664), clear of the hook band + the watermark corner, clear of "YEARS" /
//     "SHOWERS" (they sit screen-right).
// BUILT (agent b): row 1 "MAGNET", row 2 "SCORE" + a 3-drum odometer window (each drum a white cylinder strip: its neighbour digits above /
// below, a soft cylinder shade top + bottom); THE STUCK ROLL wobbles each drum < half a digit (never lands on another number), back to
// 1-0-0 exactly ON 565; THE CLUNK = a decaying sideways shake that STARTS at 0 on 565 (so 565 is crisp) + a tiny drum bounce; the ticks = a
// tiny vertical jolt (0 on the tick frame). Compact (~21 % of the frame height: ov_kit scoreBox) so BEAN's head stays clear below it; ov_labels
// keeps "YEARS" / "SHOWERS" below this box.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { scoreAt, MQ_PAL, SCORE_SCR, FPS } from "./story";
import { OW, OH, textW, snap, Word, scoreBox } from "./ov_kit";

const P = MQ_PAL, INK_W = 11;
const DIGITS = ["1", "0", "0"];
/** the neighbour digits on each drum strip (above, below) */
const NB: Record<string, [string, string]> = { "1": ["0", "2"], "0": ["9", "1"] };
/** a decaying wobble that is exactly 0 ON its start frame */
const after = (d: number, len: number, a: number, w: number, decay: number, ph = 0) => (d > 0 && d < len ? a * Math.sin(d * w + ph) * Math.exp(-d / decay) : 0);

export const Score: React.FC = () => {
  const f = useCurrentFrame();
  const S = scoreAt(f / FPS), k = snap(S.card);
  if (k <= 0.001) return null;
  const G = scoreBox(SCORE_SCR), { cap, dcap, cell, winW, winH, bw, bh } = G;
  const dc = f - 565, shake = after(dc, 14, 9, 2.3, 4), rot = after(dc, 14, 0.8, 2.3, 4, 0.6) - after(dc, 14, 0.8, 0, 4, 0.6);
  const jolt = after(f - 604, 12, -7, 2.6, 3.5) + after(f - 644, 12, -7, 2.6, 3.5);
  const pitch = dcap * 1.32;
  const rowY = -bh / 2 + G.padT + cap / 2, winY = -bh / 2 + G.padT + cap + G.rowGap + winH / 2;
  const r2x0 = -G.row2 / 2, winX0 = r2x0 + G.wS + G.gap, inX = winX0 + cap * 0.06;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <clipPath id="mqScoreWin"><rect x={inX} y={winY - winH / 2 + 6} width={cell * 3} height={winH - 12} rx={cap * 0.14} /></clipPath>
          <linearGradient id="mqDrumShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={P.scoreInk} stopOpacity={0.45} /><stop offset="0.27" stopColor={P.scoreInk} stopOpacity={0} />
            <stop offset="0.73" stopColor={P.scoreInk} stopOpacity={0} /><stop offset="1" stopColor={P.scoreInk} stopOpacity={0.45} />
          </linearGradient>
        </defs>
        <g transform={`translate(${G.cx + shake} ${G.cy + jolt}) rotate(${rot}) scale(${k})`}>
          <rect x={-bw / 2 + 9} y={-bh / 2 + 13} width={bw} height={bh} rx={cap * 0.5} fill={P.scoreInk} opacity={0.3} />
          <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={cap * 0.5} fill={P.scoreBg} stroke={P.scoreInk} strokeWidth={INK_W} />
          <rect x={-bw / 2 + 17} y={-bh / 2 + 17} width={bw - 34} height={bh - 34} rx={cap * 0.38} fill="none" stroke={P.scoreRim} strokeWidth={7} />
          <Word s="MAGNET" x={-G.wM / 2} y={rowY} cap={cap} fill={P.scoreInk} />
          <Word s="SCORE" x={r2x0} y={winY} cap={cap} fill={P.scoreInk} />
          <rect x={winX0} y={winY - winH / 2} width={winW} height={winH} rx={cap * 0.2} fill={P.scoreInk} />
          <g clipPath="url(#mqScoreWin)">
            {DIGITS.map((d, i) => {
              const x0 = inX + i * cell, cx = x0 + cell / 2;
              const oy = S.roll * 0.42 * pitch * Math.sin(f * (1.7 + 0.45 * i) + i * 2.1) + after(dc, 10, -0.08 * pitch, 1.9, 2.5, Math.PI / 2 + i);
              return (
                <g key={i}>
                  <rect x={x0 + 3} y={winY - winH / 2} width={cell - 6} height={winH} fill="#ffffff" />
                  {[-1, 0, 1].map((n) => {
                    const s = n === 0 ? d : NB[d][n < 0 ? 0 : 1], w = textW(s, G.fsd);
                    return <Word key={n} s={s} x={cx - w / 2} y={winY + oy + n * pitch} cap={dcap} fill={P.scoreNum} />;
                  })}
                  <rect x={x0 + 3} y={winY - winH / 2} width={cell - 6} height={winH} fill="url(#mqDrumShade)" />
                </g>
              );
            })}
          </g>
          <rect x={winX0} y={winY - winH / 2} width={winW} height={winH} rx={cap * 0.2} fill="none" stroke={P.scoreInk} strokeWidth={9} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
