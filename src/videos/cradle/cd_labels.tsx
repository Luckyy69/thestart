// OWNER: overlays. THE BIG LABELS of the middle (story LABELS): one word each, off every face, settled and still while it is spoken.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LABELS, labelFrom, ovOp, METER_WIN, meterAt, rollAt } from "./story";
import { OW, OH, Word, fsForCap, textW, snap } from "./cd_ovkit";
/** THE ENERGY METER: a broad board with five square lights; it leans with the land */
const Meter: React.FC<{ f: number }> = ({ f }) => {
  const { k, n, hot } = meterAt(f); if (k <= 0.01) return null; const W = 700, H = 246, sz = 100, gap = 24, x0 = -(5 * sz + 4 * gap) / 2, full = n === 5, cap = 46, w0 = textW("ENERGY", fsForCap(cap));
  return (
    <g transform={`translate(${0.5 * OW} ${0.228 * OH}) rotate(${(rollAt(f) * 180) / Math.PI}) scale(${snap(Math.min(k, 1.06) * (1 + 0.05 * hot))} ${snap(k * (1 + 0.05 * hot))})`} opacity={ovOp(k)}>
      <rect x={-W / 2 + 6} y={-H / 2 + 16} width={W} height={H} rx={48} fill="#120a2c" opacity={0.4} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={48} fill="#2a1f78" stroke="#120a2c" strokeWidth={12} />
      <rect x={-W / 2 + 14} y={-H / 2 + 14} width={W - 28} height={H - 28} rx={36} fill="#3c2f9c" />
      <Word s="ENERGY" x={-w0 / 2} y={-62} cap={cap} fill={full ? "#ffe25a" : "#ffffff"} />
      {[0, 1, 2, 3, 4].map((i) => { const on = i < n; return (
        <g key={i} transform={`translate(${x0 + i * (sz + gap) + sz / 2} 44)`}>
          <rect x={-sz / 2} y={-sz / 2} width={sz} height={sz} rx={22} fill={on ? "#5cf07a" : "#1c1458"} stroke="#120a2c" strokeWidth={9} />
          {on ? <rect x={-sz / 2 + 14} y={-sz / 2 + 13} width={sz - 28} height={20} rx={10} fill="#d8ffd0" opacity={0.95} /> : null}
        </g>); })}
    </g>
  );
};
export const Labels: React.FC = () => {
  const f = useCurrentFrame(), L = LABELS.filter((l) => f >= l.f0 && f < l.hold); const M = f >= METER_WIN[0] && f < METER_WIN[1] + 3; if (!L.length && !M) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {M ? <Meter f={f} /> : null}
        {L.map((l, i) => { const k = labelFrom(f, l.f0, l.key, l.hold + 9), cap = l.cap * OH, w0 = textW(l.s, fsForCap(cap)), sx = Math.min(1, (0.72 * OW) / w0), w = w0 * sx, x = l.x * OW, y = l.y * OH; if (k <= 0.01) return null;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${l.rot}) scale(${snap(Math.min(k, 1.08))} ${snap(k)})`} opacity={ovOp(k)}>
              <Word s={l.s} x={-w / 2} y={cap * 0.07} cap={cap} fill="#1d1424" stroke="#1d1424" sw={cap * 0.54} sx={sx} />
              <Word s={l.s} x={-w / 2} y={cap * 0.09} cap={cap} fill={l.edge} stroke={l.edge} sw={cap * 0.36} sx={sx} />
              <Word s={l.s} x={-w / 2} y={0} cap={cap} fill={l.fill} stroke="#1d1424" sw={cap * 0.13} sx={sx} />
            </g>
          ); })}
      </svg>
    </AbsoluteFill>
  );
};
