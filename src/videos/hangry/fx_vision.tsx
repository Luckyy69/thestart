// OWNER: cast + fx. The full-frame overlay, drawn by Hangry.tsx OVER the 3D layers (under the captions + watermark):
//   NapkinWipe (story napkinAt(f)): the 2 NAPKIN WIPES. A giant red-and-white GINGHAM café napkin (woven checks with the darker
//   cross squares, a stitched hem + a fringe-free folded border, two soft fold shadows, a crisp ink outline) swoops in from
//   screen-RIGHT like a magician's cloth on a slight diagonal (its leading edge billows in a soft travelling wave) and COVERS
//   THE FRAME 100 % while shut = 1 (the cut hides there), then (out = true) it is WHIPPED off to screen-LEFT (the leading edge
//   now its right edge, fluttering). n = 2 is the same napkin in blue gingham. shut comes eased from story napkinAt (smooth in,
//   cubic out): this file adds NO easing of its own, so the motion is exactly that curve (no jumps). Deterministic SVG.
import React from "react";
import { AbsoluteFill } from "remotion";

const W = 1080, H = 1920;
const TILT = 0.1;          // the napkin's diagonal (radians): the edges lean like a cloth swept by a hand
const MARGIN = 260;        // how far past the frame the napkin reaches on the trailing side

/** the billowing leading edge: x offsets down the frame height (a soft travelling wave, amplitude amp px) */
const edgePts = (x: number, amp: number, ph: number, side: 1 | -1): string => {
  const pts: string[] = [];
  const n = 24;
  for (let i = 0; i <= n; i++) {
    const y = -200 + ((H + 400) * i) / n;
    const w = amp * (Math.sin(y / 260 + ph) * 0.7 + Math.sin(y / 97 + ph * 1.7) * 0.3);
    pts.push(`${(x + side * w).toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

export const NapkinWipe: React.FC<{ f: number; shut: number; n: number; out: boolean }> = ({ f, shut, n, out }) => {
  if (shut <= 0.0005) return null;
  // the cloth spans [L, R] (before the tilt). Closing: the LEFT (leading) edge sweeps from beyond the right edge to beyond the
  // left edge; opening (out): the cloth keeps its left side off-frame and its RIGHT (leading) edge sweeps back out to the left.
  const reach = W + 2 * MARGIN;                       // the leading edge travels this far between shut 0 and 1
  const lead = out ? -MARGIN + reach * shut : W + MARGIN - reach * shut;
  const L = out ? lead - (W + 3 * MARGIN) : lead, R = out ? lead : lead + (W + 3 * MARGIN);
  const amp = 30 + 60 * (1 - shut) * (shut > 0.02 ? 1 : 0);   // it billows while moving, settles flat when shut
  const ph = f * 0.55;
  const red = n === 2 ? "#2f6fd8" : "#e8302a", redDk = n === 2 ? "#1d4ea8" : "#b81e1e", cream = "#fff8ee";
  const cell = 96;
  // the gingham: two translucent stripe sets over cream (the overlap squares come out darker: the real woven look)
  const pid = `ging${n}`;
  const leading = out ? R : L, side: 1 | -1 = out ? 1 : -1;
  // the polygon: the straight trailing edge + the billowing leading edge
  const lead2 = edgePts(leading, amp, ph, side);
  const trail = out ? L : R;
  const poly = out
    ? `${trail},${-200} ${lead2} ${trail},${H + 200}`
    : `${lead2} ${trail},${H + 200} ${trail},${-200}`;
  const hemX = leading - side * 38;
  const cx = W / 2, cy = H / 2;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <pattern id={pid} width={cell * 2} height={cell * 2} patternUnits="userSpaceOnUse" patternTransform={`rotate(${(TILT * 180) / Math.PI})`}>
            <rect width={cell * 2} height={cell * 2} fill={cream} />
            <rect x={0} y={0} width={cell} height={cell * 2} fill={red} opacity={0.55} />
            <rect x={0} y={0} width={cell * 2} height={cell} fill={red} opacity={0.55} />
            <rect x={0} y={0} width={cell} height={cell} fill={redDk} opacity={0.35} />
            <line x1={cell * 0.5} y1={0} x2={cell * 0.5} y2={cell * 2} stroke="#ffffff" strokeOpacity={0.12} strokeWidth={3} />
            <line x1={0} y1={cell * 1.5} x2={cell * 2} y2={cell * 1.5} stroke="#000000" strokeOpacity={0.05} strokeWidth={3} />
          </pattern>
          <linearGradient id={`fold${n}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0} />
            <stop offset="0.45" stopColor="#000" stopOpacity={0.16} />
            <stop offset="0.5" stopColor="#fff" stopOpacity={0.18} />
            <stop offset="0.56" stopColor="#000" stopOpacity={0} />
          </linearGradient>
          <filter id={`sh${n}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22" /></filter>
        </defs>
        <g transform={`rotate(${(TILT * 180) / Math.PI} ${cx} ${cy})`}>
          {/* the soft drop shadow ahead of the leading edge */}
          <polygon points={edgePts(leading + side * 26, amp, ph, side) + (out ? ` ${leading - 400},${H + 200} ${leading - 400},${-200}` : ` ${leading + 400},${H + 200} ${leading + 400},${-200}`)} fill="#1a0a10" opacity={0.28 * Math.min(1, shut * 4) * (shut > 0.995 ? 0 : 1)} filter={`url(#sh${n})`} />
          <polygon points={poly} fill={`url(#${pid})`} />
          {/* two soft fold lines across the cloth (they travel with it) */}
          <rect x={(L + R) / 2 - 340} y={-200} width={220} height={H + 400} fill={`url(#fold${n})`} />
          <rect x={(L + R) / 2 + 260} y={-200} width={180} height={H + 400} fill={`url(#fold${n})`} />
          {/* the folded HEM along the leading edge + its running stitch */}
          <polyline points={edgePts(hemX, amp, ph, side)} fill="none" stroke={redDk} strokeOpacity={0.55} strokeWidth={40} />
          <polyline points={edgePts(hemX, amp, ph, side)} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="22 16" strokeLinecap="round" />
          {/* the crisp ink outline of the leading edge */}
          <polyline points={lead2} fill="none" stroke="#241726" strokeWidth={12} strokeLinejoin="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
