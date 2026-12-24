// OWNER: lead (overlays). The one flat label over the picture: +12%, a boxy sign plate over the two rafts.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { moreLabel, ovOp, BA_PAL } from "./story";
import { OW, OH, Word, textW, fsForCap, snap } from "./ba_ovkit";
const INK = BA_PAL.ink;
const Plate: React.FC<{ s: string; x: number; y: number; cap: number; bg: string; lo: string; k: number }> = ({ s, x, y, cap, bg, lo, k }) => {
  if (k <= 0.001) return null; const w = textW(s, fsForCap(cap)), bw = w + cap * 0.8, h = cap * 1.62, r = cap * 0.16;
  return (
    <g transform={`translate(${x} ${y}) scale(${snap(Math.min(1.08, k))} ${snap(k)})`} opacity={ovOp(k)} strokeLinejoin="round">
      <rect x={-bw / 2 + 6} y={-h / 2 + 34} width={bw} height={h} rx={r} fill={INK} stroke={INK} strokeWidth={22} opacity={0.24} />
      <rect x={-bw / 2} y={-h / 2 + 20} width={bw} height={h} rx={r} fill={lo} stroke={INK} strokeWidth={26} /><rect x={-bw / 2} y={-h / 2 + 20} width={bw} height={h} rx={r} fill={lo} stroke={lo} strokeWidth={6} />
      <rect x={-bw / 2} y={-h / 2} width={bw} height={h} rx={r} fill={bg} stroke={INK} strokeWidth={26} /><rect x={-bw / 2} y={-h / 2} width={bw} height={h} rx={r} fill={bg} stroke={bg} strokeWidth={8} />
      <Word s={s} x={-w / 2} y={0} cap={cap} fill="#ffffff" stroke={INK} sw={18} />
    </g>
  );
};
export const Labels: React.FC = () => {
  const f = useCurrentFrame(), k = moreLabel(f); if (k <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <Plate s="+12%" x={0.295 * OW} y={0.196 * OH} cap={106} bg="#ff2f7a" lo="#a81a50" k={k} />
      </svg>
    </AbsoluteFill>
  );
};
