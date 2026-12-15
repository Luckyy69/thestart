// OWNER: agent b (interior / props + overlays). THE EYELID SHUTTERS overlay of "Blink Blackout" (story shutterAt; see the props.ts header).
// Two cartoon eyelids (top + bottom) slide in from the frame edges on every SHUTTERS blink (11, 85, 128; shutterAt.k, 5 frames): deep NAVY
// (BL_PAL.lid) with a soft lighter inner shade toward the lid edge, a thin darker rim line, an ALMOND curve (deepest at the centre), 6 cute ink
// LASHES per lid fringing the slit and curling toward the sides (fanning out with shutterAt.lash). Together the lids cover at most
// MAX_COVER (0.88) of the frame height at the centre, so a warm bright SLIT always remains (a soft warm glow in it): NEVER a full-black frame.
// SVG in 1080 x 1920 comp units (scale-independent). Blink.tsx draws it ABOVE the 3D layer and UNDER the hook text, captions and watermark.
import React from "react";
import { AbsoluteFill } from "remotion";
import { shutterAt, BL_PAL, FPS } from "./story";

const W = 1080, H = 1920;
/** the hard safety cap: whatever shutterAt returns, the lids never cover more than this fraction of the frame height together */
const MAX_COVER = 0.88;

/** one lid: top (dir 1) or bottom (dir -1); `reach` px into the frame at its centre; the almond edge recedes toward the frame sides */
const Lid: React.FC<{ dir: 1 | -1; reach: number; lash: number; id: string }> = ({ dir, reach, lash, id }) => {
  const sag = Math.min(0.42 * reach, 150);
  const y0 = dir > 0 ? -20 : H + 20;
  const yC = dir > 0 ? reach : H - reach;                           // the edge at the centre (the deepest point)
  const yK = yC - dir * sag;                                        // the edge at the frame sides
  const ctrlY = 2 * yC - yK;                                        // a quadratic whose middle lands exactly on yC
  const edge = `M-20 ${yK} Q${W / 2} ${ctrlY} ${W + 20} ${yK}`;
  const d = `M-20 ${y0} L-20 ${yK} Q${W / 2} ${ctrlY} ${W + 20} ${yK} L${W + 20} ${y0} Z`;
  const edgeY = (u: number) => (1 - u) * (1 - u) * yK + 2 * u * (1 - u) * ctrlY + u * u * yK;
  const lashes: React.ReactNode[] = [];
  const n = 6;
  for (let i = 0; i < n; i++) {
    const u = 0.2 + (i / (n - 1)) * 0.6, x = -20 + u * (W + 40), ey = edgeY(u);
    const side = u - 0.5, L = (40 + 16 * (1 - Math.abs(side) * 2)) * lash;
    if (L < 2) continue;
    const tipX = x + side * 1.4 * L, tipY = ey + dir * L;
    const cX = x + side * 0.2 * L, cY = ey + dir * L * 0.9;
    lashes.push(<path key={i} d={`M${x.toFixed(1)} ${(ey - dir * 4).toFixed(1)} Q${cX.toFixed(1)} ${cY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`}
      stroke={BL_PAL.lash} strokeWidth={10} strokeLinecap="round" fill="none" />);
  }
  return (
    <g>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={dir > 0 ? 0 : H} x2="0" y2={yC}>
          <stop offset="0" stopColor={BL_PAL.lidDk} />
          <stop offset="0.7" stopColor={BL_PAL.lid} />
          <stop offset="1" stopColor={BL_PAL.lidShade} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} />
      {/* a soft highlight band just inside the lid edge: a rounded lid, never a flat black slab */}
      <path d={edge} transform={`translate(0 ${-dir * 26})`} stroke="rgba(120,140,220,0.28)" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={edge} stroke={BL_PAL.lidDk} strokeWidth={12} fill="none" strokeLinecap="round" />
      {lashes}
    </g>
  );
};

export const Shutter: React.FC<{ f: number }> = ({ f }) => {
  const S = shutterAt(f / FPS);
  if (S.k < 0.01) return null;
  const cover = Math.min(MAX_COVER, Math.max(0, S.cover));
  const reach = (cover / 2) * H;
  const slit = H - 2 * reach;                                       // >= 12 % of the frame height
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <radialGradient id="blSlitGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={BL_PAL.slit} stopOpacity={0.35 * S.k} />
            <stop offset="1" stopColor={BL_PAL.slit} stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx={W / 2} cy={H / 2} rx={W * 0.55} ry={Math.max(40, slit * 0.75)} fill="url(#blSlitGlow)" />
        <Lid dir={1} reach={reach} lash={S.lash} id="blLidT" />
        <Lid dir={-1} reach={reach} lash={S.lash} id="blLidB" />
      </svg>
    </AbsoluteFill>
  );
};
