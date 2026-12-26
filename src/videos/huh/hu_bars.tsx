// OWNER: overlays. THE LOADING BARS: BUFFERING over BEAN's head (the whole panel, 99%), the small one over the lion's mane. Square blocks only; settled, still; only the last block fills and empties.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { barAt, FPS, shotAt } from "./story";
import { OW, OH, Word, fitLine } from "./hu_ovkit";
import { headScr } from "./hu_cast";
const INK = "#241736";
const Blocks: React.FC<{ x: number; y: number; w: number; h: number; n: number; p: number }> = ({ x, y, w, h, n, p }) => { const g = h * 0.13, bw = (w - g * (n + 1)) / n; return <g><rect x={x} y={y} width={w} height={h} fill="#2c1a4e" stroke={INK} strokeWidth={10} />{Array.from({ length: n }, (_, i) => { const u = Math.max(0, Math.min(1, p * n - i)); return u > 0.01 ? <rect key={i} x={x + g + i * (bw + g)} y={y + g} width={bw * u} height={h - 2 * g} fill={i === n - 1 && p < 1 ? "#ffb91f" : "#4fe0b0"} /> : null; })}</g>; };
export const Bars: React.FC = () => {
  const f = useCurrentFrame(), b = barAt(f); if (!b || b.on < 0.03) return null; const id = shotAt(f).id;
  if (b.big) { const W = 890, cap = 98, t = fitLine("BUFFERING", cap, W - 90), H = 292, cy = 0.2 * OH; return <AbsoluteFill><svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`}><g transform={`translate(${OW / 2} ${cy}) scale(${Math.min(b.on, 1.03)} ${b.on})`}>
    <rect x={-W / 2} y={-H / 2 + 20} width={W} height={H} fill="#1f9c8a" stroke={INK} strokeWidth={12} /><rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#fff6e2" stroke={INK} strokeWidth={12} />
    <Word s="BUFFERING" x={-t.w / 2} y={-62} cap={cap} fill="#c43a4a" sx={t.sx} /><Blocks x={-W / 2 + 40} y={34} w={556} h={80} n={10} p={b.p} /><Word s={b.pct} x={-W / 2 + 626} y={74} cap={70} fill={INK} />
  </g></svg></AbsoluteFill>; }
  const h = headScr(id, f / FPS, "lion"), x = Math.min(0.68 * OW, h[0] * 0.75), W = 500, H = 92; return <AbsoluteFill><svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`}><g transform={`translate(${x} ${0.324 * OH}) scale(${b.on})`}><rect x={-W / 2} y={-H / 2 + 12} width={W} height={H} fill="#1f9c8a" stroke={INK} strokeWidth={10} /><rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#fff6e2" stroke={INK} strokeWidth={10} /><Blocks x={-W / 2 + 18} y={-26} w={290} h={52} n={8} p={b.p} /><Word s={b.pct} x={b.pct === "100%" ? 76 : 88} y={0} cap={42} fill={INK} sx={b.pct === "100%" ? 0.92 : 1} /></g></svg></AbsoluteFill>;
};
