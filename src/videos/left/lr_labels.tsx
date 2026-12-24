// OWNER: lead (overlays). The flat labels: LEFT? always on the viewer's left, RIGHT? always on the right (sign plates that point outward to their own side), 1 IN 7. Drawn over the picture, never mirrored.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { lrLabel, sevenAt, ovOp, LR_PAL } from "./story";
import { OW, OH, Word, textW, fsForCap, snap } from "./lr_ovkit";
const INK = LR_PAL.ink;
/** a plate with a blunt point on its outer side; (x, y) = its centre */
const Plate: React.FC<{ s: string; x: number; y: number; cap: number; dir: -1 | 0 | 1; bg: string; lo: string; k: number }> = ({ s, x, y, cap, dir, bg, lo, k }) => {
  if (k <= 0.001) return null; const w = textW(s, fsForCap(cap)), bw = w + cap * 0.9, h = cap * 1.62, t = dir ? cap * 0.55 : 0, x0 = -bw / 2, x1 = bw / 2, d = dir < 0 ? `M${x0 - t} 0 L${x0} ${-h / 2} L${x1} ${-h / 2} L${x1} ${h / 2} L${x0} ${h / 2} Z` : dir > 0 ? `M${x1 + t} 0 L${x1} ${-h / 2} L${x0} ${-h / 2} L${x0} ${h / 2} L${x1} ${h / 2} Z` : `M${x0} ${-h / 2} L${x1} ${-h / 2} L${x1} ${h / 2} L${x0} ${h / 2} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${snap(Math.min(1.06, k))} ${snap(k)})`} opacity={ovOp(k)} strokeLinejoin="round">
      <path d={d} transform="translate(6 34)" fill={INK} stroke={INK} strokeWidth={22} opacity={0.24} />
      <path d={d} transform="translate(0 20)" fill={lo} stroke={INK} strokeWidth={26} /><path d={d} transform="translate(0 20)" fill={lo} stroke={lo} strokeWidth={6} />
      <path d={d} fill={bg} stroke={INK} strokeWidth={26} /><path d={d} fill={bg} stroke={bg} strokeWidth={8} />
      <Word s={s} x={-w / 2} y={0} cap={cap} fill="#ffffff" stroke={INK} sw={16} />
    </g>
  );
};
export const Labels: React.FC = () => {
  const f = useCurrentFrame(), [a, b] = lrLabel(f), c = sevenAt(f); if (a <= 0.001 && b <= 0.001 && c <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <Plate s="LEFT?" x={0.335 * OW} y={0.178 * OH} cap={98} dir={-1} bg="#ff9a1e" lo="#c8541a" k={a} />
        <Plate s="RIGHT?" x={0.64 * OW} y={0.282 * OH} cap={98} dir={1} bg="#14b090" lo="#0c6a68" k={b} />
        <Plate s={"1\u00a0 IN\u00a0 7"} x={0.64 * OW} y={0.19 * OH} cap={118} dir={0} bg="#ff3f6e" lo="#a81a50" k={c} />
      </svg>
    </AbsoluteFill>
  );
};
