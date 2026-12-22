// OWNER: agent b (overlays). THE ONE LABEL (601-650): "SEMANTIC / SATIATION" on one clean yellow plate (story labelAt, LABEL_SCR). Each word settles exactly on its spoken frame (616 / 634). Never wider than .86 at the
// peak of its pop, clear of faces, the watermark corner and the captions.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelAt, LABEL_SCR, CE_PAL as P, FPS, ovOp } from "./story";
import { OW, OH, Word, fitLine, snap } from "./ov_kit";
const INK_W = 11, L1 = "SEMANTIC", L2 = "SATIATION", MAXW = 0.855 * OW;
export const Label: React.FC = () => {
  const f = useCurrentFrame(), S = labelAt(f / FPS); if (S.plate <= 0.001) return null;
  const cap = LABEL_SCR[2] * OH, pad = cap * 0.42, room = MAXW / 1.06 - 2 * pad - 2 * INK_W, a = fitLine(L1, cap, room), b = fitLine(L2, cap, room), w = Math.max(a.w, b.w) + 2 * pad, h = cap * 2.9, line = cap * 1.2;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(${LABEL_SCR[0] * OW} ${LABEL_SCR[1] * OH})`}>
          <g transform={`scale(${snap(S.plate)})`} opacity={ovOp(S.plate)}>
            <rect x={-w / 2 + 8} y={-h / 2 + 14} width={w} height={h} rx={cap * 0.6} fill={P.labelInk} opacity={0.3} />
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={cap * 0.6} fill={P.labelBg} stroke={P.labelInk} strokeWidth={INK_W} />
          </g>
          {([[L1, a, S.a, -0.5], [L2, b, S.b, 0.5]] as const).map(([s, t, k, d]) => (k > 0.001 ? <g key={s} transform={`translate(0 ${d * line}) scale(${snap(k)})`} opacity={ovOp(k)}><Word s={s} x={-t.w / 2} y={0} cap={cap} fill={P.labelInk} sx={t.sx} /></g> : null))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
