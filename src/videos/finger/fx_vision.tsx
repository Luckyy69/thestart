// OWNER: cast + fx. The full-frame overlay, drawn by Finger.tsx OVER the 3D layers (under the captions + watermark):
//   ForearmIris (story irisAt(f), 204-219): Finger.tsx CLIPS the theatre layer to the circle (r, cx, cy: BEAN's rippling forearm); this
//     draws the iris RIM on that circle as an X-RAY LENS cut into his skin. From outside in: a soft warm sun-gold glow (the kitchen), a
//     band of BEAN's SKIN (shaded: lit top-left, a rosy shade bottom-right) with an ink outer edge + skin-crease ticks; a thin ink seam;
//     a glowing cyan X-RAY band (scan lines, a darker inner edge) with two ivory BONES (radius + ulna) riding round it and a fan of ivory
//     TENDON strings crossing the band INTO the theatre; ink on the inner edge + a highlight; a warm footlight glow just inside.
//     The band follows r exactly (its width eases with r: no jumps); a slow wobble phase (pure function of f). Gone at 219.
// Deterministic: pure functions of the frame. Plain SVG (1080 x 1920 viewBox).
import React from "react";
import { AbsoluteFill } from "remotion";

const W = 1080, H = 1920, INK = "#241726", SKIN = "#ffd2b0", SKIN_SH = "#e8a088", XRAY = "#5ae0ff", XRAY_DK = "#0a2a4a", BONE = "#f4f8ff", STRING = "#fff4dc";

const arcPath = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};
/** a bone riding the band: a capsule along the arc + knobbly ends */
const Bone: React.FC<{ cx: number; cy: number; r: number; a0: number; a1: number; w: number }> = ({ cx, cy, r, a0, a1, w }) => {
  const e = (a: number): [number, number] => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const ends = [e(a0), e(a1)], sw = Math.max(1.5, w * 0.16);
  const knobs = (col: string, pad: number) => ends.map(([x, y], i) => {
    const a = i ? a1 : a0, tx = -Math.sin(a), ty = Math.cos(a), nx = Math.cos(a), ny = Math.sin(a);
    void tx; void ty;
    return <g key={i}><circle cx={x + nx * w * 0.34} cy={y + ny * w * 0.34} r={w * 0.6 + pad} fill={col} /><circle cx={x - nx * w * 0.34} cy={y - ny * w * 0.34} r={w * 0.6 + pad} fill={col} /></g>;
  });
  return (
    <g>
      <path d={arcPath(cx, cy, r, a0, a1)} fill="none" stroke={INK} strokeWidth={w + sw * 2} strokeLinecap="round" />
      {knobs(INK, sw)}
      <path d={arcPath(cx, cy, r, a0, a1)} fill="none" stroke={BONE} strokeWidth={w} strokeLinecap="round" />
      {knobs(BONE, 0)}
    </g>
  );
};

export const ForearmIris: React.FC<{ f: number; r: number; cx: number; cy: number }> = ({ f, r, cx, cy }) => {
  if (r <= 0.5 || f >= 219) return null;
  const band = Math.min(120, 18 + r * 0.16), ink = Math.max(3, band * 0.075);
  const rX0 = r, rX1 = r + band * 0.45, rS1 = r + band; // the x-ray band [rX0, rX1], the skin band [rX1, rS1]
  const rot = f * 0.035 + Math.sin(f * 0.21) * 0.04;
  const tendons = Array.from({ length: 12 }, (_, i) => rot * 0.6 + (i / 12) * Math.PI * 2);
  const creases = Array.from({ length: 18 }, (_, i) => -rot * 0.4 + (i / 18) * Math.PI * 2 + 0.09 * Math.sin(i * 2.3));
  const pt = (rr: number, a: number) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="fiSkin" gradientUnits="userSpaceOnUse" cx={cx - rS1 * 0.4} cy={cy - rS1 * 0.4} r={rS1 * 1.9}>
            <stop offset="0" stopColor="#ffe6d2" /><stop offset="0.55" stopColor={SKIN} /><stop offset="1" stopColor={SKIN_SH} />
          </radialGradient>
          <radialGradient id="fiGold" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={rS1 + band * 1.4}>
            <stop offset={(rS1 / (rS1 + band * 1.4)).toFixed(3)} stopColor="#ffd27a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="fiFoot" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={rX0}>
            <stop offset={Math.max(0, 1 - (band * 1.2) / Math.max(1, rX0)).toFixed(3)} stopColor="#ffb84a" stopOpacity="0" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        {/* the kitchen's gold glow just outside + the warm footlight glow just inside */}
        <circle cx={cx} cy={cy} r={rS1 + band * 0.7} fill="none" stroke="url(#fiGold)" strokeWidth={band * 1.4} />
        <circle cx={cx} cy={cy} r={rX0} fill="url(#fiFoot)" />
        {/* the SKIN band + creases + a dashed sheen */}
        <circle cx={cx} cy={cy} r={(rX1 + rS1) / 2} fill="none" stroke="url(#fiSkin)" strokeWidth={rS1 - rX1} />
        {creases.map((a, i) => {
          const r0 = rX1 + (rS1 - rX1) * 0.3, r1 = rX1 + (rS1 - rX1) * (0.62 + 0.15 * Math.sin(i));
          return <path key={i} d={`M ${pt(r0, a)} Q ${pt((r0 + r1) / 2, a + 0.05)} ${pt(r1, a)}`} fill="none" stroke={SKIN_SH} strokeWidth={ink * 0.8} strokeLinecap="round" opacity={0.7} />;
        })}
        <circle cx={cx} cy={cy} r={rS1 - ink * 0.9} fill="none" stroke="#fff4ea" strokeWidth={ink * 0.8} opacity={0.5} strokeDasharray={`${band * 1.2} ${band * 2.2}`} transform={`rotate(${(-rot * 57).toFixed(1)} ${cx} ${cy})`} />
        {/* the X-RAY band: cyan, a darker inner edge, scan texture */}
        <circle cx={cx} cy={cy} r={(rX0 + rX1) / 2} fill="none" stroke={XRAY} strokeWidth={rX1 - rX0} />
        <circle cx={cx} cy={cy} r={rX0 + (rX1 - rX0) * 0.18} fill="none" stroke="#2a9ad0" strokeWidth={(rX1 - rX0) * 0.36} opacity={0.6} />
        <circle cx={cx} cy={cy} r={(rX0 + rX1) / 2} fill="none" stroke="#e8fcff" strokeWidth={rX1 - rX0} opacity={0.22} strokeDasharray={`${Math.max(2, ink * 0.6)} ${Math.max(4, ink * 1.4)}`} />
        {/* the tendons: ivory strings fanning across the band into the theatre */}
        {tendons.map((a, i) => {
          const a2 = a + 0.06 * Math.sin(f * 0.3 + i), r0 = rX0 - band * 0.35, r1 = rX1 + (rS1 - rX1) * 0.2;
          return (
            <g key={i}>
              <path d={`M ${pt(r0, a2)} L ${pt(r1, a)}`} stroke={XRAY_DK} strokeWidth={ink * 1.1} strokeLinecap="round" opacity={0.6} />
              <path d={`M ${pt(r0, a2)} L ${pt(r1, a)}`} stroke={STRING} strokeWidth={ink * 0.55} strokeLinecap="round" />
            </g>
          );
        })}
        {/* the BONES riding the band (radius + ulna) */}
        <Bone cx={cx} cy={cy} r={(rX0 + rX1) / 2} a0={rot - 2.6} a1={rot - 1.5} w={(rX1 - rX0) * 0.34} />
        <Bone cx={cx} cy={cy} r={(rX0 + rX1) / 2} a0={rot + 0.5} a1={rot + 1.7} w={(rX1 - rX0) * 0.3} />
        {/* the inks: the outer skin edge, the skin / x-ray seam, the inner lens edge + a highlight */}
        <circle cx={cx} cy={cy} r={rS1} fill="none" stroke={INK} strokeWidth={ink * 1.3} />
        <circle cx={cx} cy={cy} r={rX1} fill="none" stroke={INK} strokeWidth={ink * 0.7} />
        <circle cx={cx} cy={cy} r={rX0} fill="none" stroke={INK} strokeWidth={ink * 1.3} />
        <path d={arcPath(cx, cy, rX0 + (rX1 - rX0) * 0.7, Math.PI * 1.08, Math.PI * 1.42)} fill="none" stroke="#ffffff" strokeWidth={ink * 0.9} strokeLinecap="round" opacity={0.8} />
      </svg>
    </AbsoluteFill>
  );
};
