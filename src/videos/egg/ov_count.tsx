// OWNER: agent b (overlays). THE COUNTER (story countAt, COUNT_SCR): a round yellow badge that runs 1 .. 27 as the THEs stack up (641-666), a big squash-pop on "27", held to 686.
// Placed once, low, clear of every face; never over the captions (they sit below it).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { countAt, ovOp, COUNT_SCR, EG_PAL as P, FPS } from "./story";
import { OW, OH, Word, textW, fsForCap, snap } from "./ov_kit";
export const Counter: React.FC = () => {
  const f = useCurrentFrame(), C = countAt(f / FPS); if (C.k <= 0.001) return null;
  const cap = COUNT_SCR[2] * OH, s = String(C.n), w = textW(s, fsForCap(cap * 0.84)), r = cap, x = COUNT_SCR[0] * OW, y = COUNT_SCR[1] * OH, sx = C.k * (1 + 0.5 * C.pop), sy = C.k * (1 + C.pop);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(${x} ${y}) scale(${snap(sx)} ${snap(sy)})`} opacity={ovOp(C.k)}>
          <circle cx={8} cy={13} r={r} fill={P.labelInk} opacity={0.3} /><circle r={r} fill={P.countBg} stroke={P.ink} strokeWidth={12} /><ellipse cx={-r * 0.48} cy={-r * 0.62} rx={r * 0.2} ry={r * 0.12} fill="#fff8d8" opacity={0.85} transform="rotate(-24)" />
          <Word s={s} x={-w / 2} y={0} cap={cap * 0.84} fill={P.labelInk} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
