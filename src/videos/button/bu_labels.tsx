// OWNER: overlays. THE BIG LABELS of the middle (story LABELS): one word each, off every face, settled and still while it is spoken.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LABELS, labelFrom, ovOp } from "./story";
import { OW, OH, Word, fsForCap, textW, snap } from "./bu_ovkit";
export const Labels: React.FC = () => {
  const f = useCurrentFrame(), L = LABELS.filter((l) => f >= l.f0 && f < l.hold); if (!L.length) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {L.map((l, i) => { const k = labelFrom(f, l.f0, l.key, l.hold + 9), cap = l.cap * OH, w0 = textW(l.s, fsForCap(cap)), sx = Math.min(1, (0.72 * OW) / w0), w = w0 * sx, x = l.x * OW, y = l.y * OH; if (k <= 0.01) return null;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${l.rot}) scale(${snap(Math.min(k, 1.08))} ${snap(k)})`} opacity={ovOp(k)}>
              <Word s={l.s} x={-w / 2} y={cap * 0.07} cap={cap} fill="#1d1424" stroke="#1d1424" sw={cap * 0.54} sx={sx} />
              <Word s={l.s} x={-w / 2} y={cap * 0.09} cap={cap} fill={l.edge} stroke={l.edge} sw={cap * 0.36} sx={sx} />
              <Word s={l.s} x={-w / 2} y={0} cap={cap} fill={l.fill} stroke="#1d1424" sw={cap * 0.085} sx={sx} />
            </g>
          ); })}
      </svg>
    </AbsoluteFill>
  );
};
