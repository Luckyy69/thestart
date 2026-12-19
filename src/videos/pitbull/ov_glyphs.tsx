// OWNER: agent b (overlays). Small DRAWN SVG icons for "Pitbull"'s overlays (the label stickers, the race rows, the prize card): every icon is
// a chunky cartoon glyph with an ink outline, centred on (0, 0), sized by `s` (about its half size). NO emoji fonts, NO brand marks, NO
// thumbs (the like symbol is always a round HEART), no sticks: the music note and the key are short + fat.
import React from "react";
import { PB_PAL } from "./story";

const P = PB_PAL;
export type Icon = "suitcase" | "sun" | "heart" | "bulb" | "snowflake" | "island" | "trophy" | "globe" | "paperPlane" | "plane" | "music" | "bear" | "key" | "pin";
const sw = (s: number) => Math.max(3, s * 0.13);

/** a round chunky heart (the LIKE symbol: NEVER a thumb); s = half width */
export const heartPath = (s: number) =>
  `M0 ${s * 0.86} C${-s * 0.35} ${s * 0.6} ${-s * 1.08} ${s * 0.12} ${-s * 0.98} ${-s * 0.36} C${-s * 0.9} ${-s * 0.86} ${-s * 0.25} ${-s * 0.98} 0 ${-s * 0.5} C${s * 0.25} ${-s * 0.98} ${s * 0.9} ${-s * 0.86} ${s * 0.98} ${-s * 0.36} C${s * 1.08} ${s * 0.12} ${s * 0.35} ${s * 0.6} 0 ${s * 0.86} Z`;
export const Heart: React.FC<{ s: number; fill?: string; ink?: string; w?: number }> = ({ s, fill = P.heart, ink = P.ink, w }) => (
  <g>
    <path d={heartPath(s)} fill={fill} stroke={ink} strokeWidth={w ?? sw(s)} strokeLinejoin="round" />
    <ellipse cx={-s * 0.45} cy={-s * 0.4} rx={s * 0.2} ry={s * 0.13} fill="#ffffff" opacity={0.75} transform={`rotate(-30 ${-s * 0.45} ${-s * 0.4})`} />
  </g>
);
/** a fat teardrop map pin (round head, a short rounded point), the tip at (0, s) */
export const Pin: React.FC<{ s: number; fill?: string; dot?: string }> = ({ s, fill = P.pin, dot = "#ffffff" }) => (
  <g>
    <path d={`M0 ${s} C${-s * 0.25} ${s * 0.55} ${-s * 0.7} ${s * 0.15} ${-s * 0.7} ${-s * 0.3} A${s * 0.7} ${s * 0.7} 0 1 1 ${s * 0.7} ${-s * 0.3} C${s * 0.7} ${s * 0.15} ${s * 0.25} ${s * 0.55} 0 ${s} Z`} fill={fill} stroke={P.ink} strokeWidth={sw(s)} strokeLinejoin="round" />
    <circle cy={-s * 0.3} r={s * 0.3} fill={dot} stroke={P.ink} strokeWidth={sw(s) * 0.6} />
  </g>
);
export const Star: React.FC<{ r: number; fill?: string; ink?: string }> = ({ r, fill = P.star, ink = P.ink }) => {
  const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.5 : r; return `${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`; }).join(" ");
  return <polygon points={pts} fill={fill} stroke={ink} strokeWidth={sw(r)} strokeLinejoin="round" />;
};
export const Glyph: React.FC<{ icon: Icon; s: number }> = ({ icon, s }) => {
  const w = sw(s), ink = P.ink;
  switch (icon) {
    case "heart": return <Heart s={s * 0.78} />;
    case "pin": return <Pin s={s * 0.85} />;
    case "suitcase": return (
      <g>
        <path d={`M${-s * 0.32} ${-s * 0.42} Q${-s * 0.32} ${-s * 0.72} 0 ${-s * 0.72} Q${s * 0.32} ${-s * 0.72} ${s * 0.32} ${-s * 0.42}`} fill="none" stroke={ink} strokeWidth={w * 1.6} strokeLinecap="round" />
        <rect x={-s * 0.82} y={-s * 0.48} width={s * 1.64} height={s * 1.1} rx={s * 0.22} fill={P.case} stroke={ink} strokeWidth={w} />
        <rect x={-s * 0.82} y={-s * 0.02} width={s * 1.64} height={s * 0.2} fill={P.caseBand} stroke={ink} strokeWidth={w * 0.6} />
        <ellipse cx={-s * 0.45} cy={-s * 0.3} rx={s * 0.22} ry={s * 0.08} fill="#ffffff" opacity={0.5} />
      </g>
    );
    case "sun": return (
      <g>
        {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <circle key={i} cx={Math.cos(a) * s * 0.78} cy={Math.sin(a) * s * 0.78} r={s * 0.13} fill={P.star} stroke={ink} strokeWidth={w * 0.6} />; })}
        <circle r={s * 0.5} fill={P.star} stroke={ink} strokeWidth={w} />
        <ellipse cx={-s * 0.17} cy={-s * 0.2} rx={s * 0.15} ry={s * 0.09} fill="#ffffff" opacity={0.7} />
      </g>
    );
    case "bulb": return (
      <g>
        <rect x={-s * 0.26} y={s * 0.32} width={s * 0.52} height={s * 0.42} rx={s * 0.1} fill={P.bulbBase} stroke={ink} strokeWidth={w} />
        <circle cy={-s * 0.18} r={s * 0.6} fill={P.bulbGlow} stroke={ink} strokeWidth={w} />
        <path d={`M${-s * 0.18} ${s * 0.02} Q0 ${-s * 0.3} ${s * 0.18} ${s * 0.02}`} fill="none" stroke="#e8902a" strokeWidth={w * 0.8} strokeLinecap="round" />
        <ellipse cx={-s * 0.25} cy={-s * 0.42} rx={s * 0.14} ry={s * 0.09} fill="#ffffff" opacity={0.8} />
      </g>
    );
    case "snowflake": return (
      <g stroke={ink} strokeLinecap="round">
        {[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><line x1={0} y1={-s * 0.82} x2={0} y2={s * 0.82} strokeWidth={w * 2.1} /><line x1={0} y1={-s * 0.82} x2={0} y2={s * 0.82} stroke={P.iceSky} strokeWidth={w * 0.9} /></g>)}
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 3) * s * 0.82} cy={Math.sin((i * Math.PI) / 3) * s * 0.82} r={s * 0.14} fill="#ffffff" strokeWidth={w * 0.6} />)}
        <circle r={s * 0.2} fill="#ffffff" strokeWidth={w * 0.6} />
      </g>
    );
    case "island": return (
      <g>
        <ellipse cy={s * 0.36} rx={s * 0.86} ry={s * 0.3} fill={P.sea} stroke={ink} strokeWidth={w} />
        <path d={`M${-s * 0.62} ${s * 0.34} Q${-s * 0.4} ${-s * 0.3} 0 ${-s * 0.32} Q${s * 0.42} ${-s * 0.3} ${s * 0.62} ${s * 0.34} Z`} fill="#ffffff" stroke={ink} strokeWidth={w} strokeLinejoin="round" />
        <rect x={-s * 0.2} y={-s * 0.56} width={s * 0.42} height={s * 0.3} rx={s * 0.04} fill={P.store} stroke={ink} strokeWidth={w * 0.7} />
      </g>
    );
    case "trophy": return (
      <g>
        <path d={`M${-s * 0.5} ${-s * 0.46} Q${-s * 0.95} ${-s * 0.5} ${-s * 0.78} ${-s * 0.1} Q${-s * 0.62} ${s * 0.12} ${-s * 0.36} ${s * 0.08}`} fill="none" stroke={ink} strokeWidth={w * 1.7} strokeLinecap="round" />
        <path d={`M${s * 0.5} ${-s * 0.46} Q${s * 0.95} ${-s * 0.5} ${s * 0.78} ${-s * 0.1} Q${s * 0.62} ${s * 0.12} ${s * 0.36} ${s * 0.08}`} fill="none" stroke={ink} strokeWidth={w * 1.7} strokeLinecap="round" />
        <path d={`M${-s * 0.56} ${-s * 0.66} L${s * 0.56} ${-s * 0.66} Q${s * 0.56} ${s * 0.3} 0 ${s * 0.34} Q${-s * 0.56} ${s * 0.3} ${-s * 0.56} ${-s * 0.66} Z`} fill={P.trophy} stroke={ink} strokeWidth={w} strokeLinejoin="round" />
        <rect x={-s * 0.4} y={s * 0.42} width={s * 0.8} height={s * 0.3} rx={s * 0.08} fill={P.trophyDk} stroke={ink} strokeWidth={w} />
        <g transform={`translate(0 ${-s * 0.2})`}><Star r={s * 0.24} fill="#fff6c8" /></g>
      </g>
    );
    case "globe": return (
      <g>
        <circle r={s * 0.82} fill={P.ocean} stroke={ink} strokeWidth={w} />
        <path d={`M${-s * 0.55} ${-s * 0.5} Q${-s * 0.1} ${-s * 0.75} ${-s * 0.05} ${-s * 0.3} Q${-s * 0.35} ${-s * 0.05} ${-s * 0.25} ${s * 0.3} Q${-s * 0.6} ${s * 0.2} ${-s * 0.7} ${-s * 0.1} Z`} fill={P.mapLand} stroke={ink} strokeWidth={w * 0.6} strokeLinejoin="round" />
        <path d={`M${s * 0.15} ${-s * 0.6} Q${s * 0.6} ${-s * 0.55} ${s * 0.7} ${-s * 0.1} Q${s * 0.45} ${s * 0.1} ${s * 0.3} ${s * 0.55} Q${s * 0.1} ${s * 0.2} ${s * 0.2} ${-s * 0.15} Z`} fill={P.mapLand} stroke={ink} strokeWidth={w * 0.6} strokeLinejoin="round" />
        <ellipse rx={s * 0.82} ry={s * 0.22} fill="none" stroke={P.gold} strokeWidth={w * 0.8} />
        <ellipse cx={-s * 0.35} cy={-s * 0.45} rx={s * 0.18} ry={s * 0.1} fill="#ffffff" opacity={0.6} transform={`rotate(-35 ${-s * 0.35} ${-s * 0.45})`} />
      </g>
    );
    case "paperPlane": return (
      <g strokeLinejoin="round">
        <path d={`M${-s * 0.85} ${-s * 0.05} L${s * 0.85} ${-s * 0.6} L${s * 0.1} ${s * 0.65} L${-s * 0.1} ${s * 0.12} Z`} fill={P.ticket} stroke={ink} strokeWidth={w} />
        <path d={`M${-s * 0.1} ${s * 0.12} L${s * 0.85} ${-s * 0.6} L${-s * 0.05} ${s * 0.45} Z`} fill={P.ticketStripe} stroke={ink} strokeWidth={w * 0.8} />
      </g>
    );
    case "plane": return (
      <g strokeLinejoin="round">
        <path d={`M${s * 0.15} ${-s * 0.05} L${s * 0.42} ${-s * 0.72} L${s * 0.6} ${-s * 0.72} L${s * 0.5} ${-s * 0.05} Z`} fill={P.plane} stroke={ink} strokeWidth={w * 0.8} />
        <rect x={-s * 0.9} y={-s * 0.22} width={s * 1.7} height={s * 0.46} rx={s * 0.23} fill={P.plane} stroke={ink} strokeWidth={w} />
        <rect x={-s * 0.6} y={-s * 0.04} width={s * 1.3} height={s * 0.1} fill={P.planeStripe} />
        <path d={`M${-s * 0.25} ${s * 0.02} L${s * 0.1} ${s * 0.62} L${s * 0.3} ${s * 0.62} L${s * 0.1} ${s * 0.02} Z`} fill={P.plane} stroke={ink} strokeWidth={w * 0.8} />
        {[-0.5, -0.25, 0].map((x) => <circle key={x} cx={x * s} cy={-s * 0.1} r={s * 0.06} fill={P.planeWin} />)}
      </g>
    );
    case "music": return (
      <g>
        <path d={`M${-s * 0.28} ${s * 0.42} L${-s * 0.28} ${-s * 0.52} L${s * 0.5} ${-s * 0.7} L${s * 0.5} ${s * 0.25}`} fill="none" stroke={ink} strokeWidth={w * 1.7} strokeLinejoin="round" />
        <path d={`M${-s * 0.28} ${-s * 0.52} L${s * 0.5} ${-s * 0.7} L${s * 0.5} ${-s * 0.42} L${-s * 0.28} ${-s * 0.24} Z`} fill={ink} />
        <ellipse cx={-s * 0.46} cy={s * 0.45} rx={s * 0.26} ry={s * 0.2} fill={P.stageA} stroke={ink} strokeWidth={w} />
        <ellipse cx={s * 0.32} cy={s * 0.28} rx={s * 0.26} ry={s * 0.2} fill={P.stageA} stroke={ink} strokeWidth={w} />
      </g>
    );
    case "bear": return (
      <g>
        <circle cx={-s * 0.55} cy={-s * 0.5} r={s * 0.26} fill={P.bear} stroke={ink} strokeWidth={w} />
        <circle cx={s * 0.55} cy={-s * 0.5} r={s * 0.26} fill={P.bear} stroke={ink} strokeWidth={w} />
        <circle cx={-s * 0.55} cy={-s * 0.5} r={s * 0.11} fill={P.bearMuzzle} />
        <circle cx={s * 0.55} cy={-s * 0.5} r={s * 0.11} fill={P.bearMuzzle} />
        <ellipse rx={s * 0.78} ry={s * 0.7} fill={P.bear} stroke={ink} strokeWidth={w} />
        <ellipse cy={s * 0.22} rx={s * 0.36} ry={s * 0.27} fill={P.bearMuzzle} stroke={ink} strokeWidth={w * 0.6} />
        <ellipse cy={s * 0.12} rx={s * 0.13} ry={s * 0.09} fill={P.bearNose} />
        <circle cx={-s * 0.28} cy={-s * 0.14} r={s * 0.09} fill={ink} />
        <circle cx={s * 0.28} cy={-s * 0.14} r={s * 0.09} fill={ink} />
        <circle cx={-s * 0.25} cy={-s * 0.17} r={s * 0.03} fill="#ffffff" />
        <circle cx={s * 0.31} cy={-s * 0.17} r={s * 0.03} fill="#ffffff" />
        <path d={`M${-s * 0.1} ${s * 0.3} Q0 ${s * 0.38} ${s * 0.1} ${s * 0.3}`} fill="none" stroke={ink} strokeWidth={w * 0.6} strokeLinecap="round" />
      </g>
    );
    case "key": return (
      <g transform="rotate(-30)">
        <rect x={-s * 0.1} y={-s * 0.15} width={s * 0.95} height={s * 0.3} rx={s * 0.1} fill={P.gold} stroke={ink} strokeWidth={w} />
        <path d={`M${s * 0.5} ${s * 0.1} L${s * 0.5} ${s * 0.42} L${s * 0.66} ${s * 0.42} L${s * 0.66} ${s * 0.3} L${s * 0.82} ${s * 0.3} L${s * 0.82} ${s * 0.1} Z`} fill={P.gold} stroke={ink} strokeWidth={w} strokeLinejoin="round" />
        <circle cx={-s * 0.45} r={s * 0.45} fill={P.gold} stroke={ink} strokeWidth={w} />
        <circle cx={-s * 0.45} r={s * 0.17} fill={P.goldDk} stroke={ink} strokeWidth={w * 0.6} />
        <ellipse cx={-s * 0.6} cy={-s * 0.22} rx={s * 0.12} ry={s * 0.07} fill={P.goldHi} />
      </g>
    );
  }
  return null;
};
