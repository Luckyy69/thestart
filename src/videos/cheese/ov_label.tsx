// OWNER: agent b (overlays). THE ONE LABEL (601-650): "SEMANTIC / SATIATION" on one clean yellow plate (story labelAt, LABEL_SCR). Each word settles exactly on its spoken frame (616 / 634). Never wider than .86 at the
// peak of its pop, clear of faces, the watermark corner and the captions.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BEAT, labelAt, LABEL_SCR, CE_PAL as P, FPS, ovOp } from "./story";
import { OW, OH, MIN_CAP, Word, fitLine, snap } from "./ov_kit";
const INK_W = 11, TOP = 0.12, L1 = "SEMANTIC", L2 = "SATIATION", MAXW = 0.855 * OW;
export const Label: React.FC = () => {
  const f = useCurrentFrame(), S0 = labelAt(f / FPS); if (S0.plate <= 0.001) return null;
  const out = f >= BEAT.labelOut, S = out ? { plate: 1, a: 1, b: 1 } : S0, ex = out ? S0.plate : 1;   // (it leaves as ONE piece)
  const cap = Math.max(MIN_CAP, LABEL_SCR[2] * 0.92 * OH), pad = cap * 0.42, room = MAXW / 1.06 - 2 * pad - 2 * INK_W, a = fitLine(L1, cap, room), b = fitLine(L2, cap, room), w = Math.max(a.w, b.w) + 2 * pad, line = cap * 1.15, h2 = cap * 2.72, h1 = h2 - line, kb = S.b <= 0.001 ? 0 : S.b > 1 ? 1 + (S.b - 1) * 0.8 : ovOp(S.b) * S.b, h = h1 + (h2 - h1) * kb, top = TOP * OH - LABEL_SCR[1] * OH, mid = top + h2 / 2 - cap * 0.03, r = cap * 0.55;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs><linearGradient id="ceLab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe56a" /><stop offset="1" stopColor="#ffc826" /></linearGradient></defs>
        <g transform={`translate(${LABEL_SCR[0] * OW} ${LABEL_SCR[1] * OH}) translate(0 ${mid}) scale(${snap(ex)}) translate(0 ${-mid})`} opacity={ovOp(ex)}>
          {/* the plate: one line high until SATIATION, then it grows downwards with it (its top never moves) */}
          <g transform={`translate(0 ${top}) scale(${snap(S.plate)}) translate(0 ${-top})`} opacity={ovOp(S.plate)}>
            <rect x={-w / 2 + 6} y={top + 18} width={w - 4} height={h} rx={r} fill={P.labelInk} opacity={0.34} />
            <rect x={-w / 2} y={top} width={w} height={h} rx={r} fill="#f7a916" stroke={P.labelInk} strokeWidth={INK_W} />
            <rect x={-w / 2 + INK_W / 2} y={top + INK_W / 2} width={w - INK_W} height={h - INK_W - cap * 0.11} rx={r - 5} fill="url(#ceLab)" />
            <rect x={-w / 2 + r} y={top + INK_W / 2 + 7} width={w * 0.34} height={9} rx={4.5} fill="#fffbe0" opacity={0.95} />
            <circle cx={-w / 2 + r + w * 0.34 + 20} cy={top + INK_W / 2 + 11.5} r={4.5} fill="#fffbe0" opacity={0.95} />
          </g>
          {([[L1, a, S.plate, -0.5], [L2, b, S.b, 0.5]] as const).map(([s, t, k, d]) => (k > 0.001 ? <g key={s} transform={d < 0 ? `translate(0 ${top}) scale(${snap(k)}) translate(0 ${mid + d * line - top})` : `translate(0 ${mid + d * line}) scale(${snap(k)})`} opacity={ovOp(k)}><Word s={s} x={-t.w / 2} y={0} cap={cap} fill={P.labelInk} sx={t.sx} /></g> : null))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
