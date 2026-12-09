// OWNER: agent b (interior / props). THE PASSPORT-PHOTO FRAME (shot 6, THE MEME): a SCREEN-SPACE overlay (story PHOTO: f0 873, f1 925, the
// inner window box), drawn by TwoNose.tsx OVER the 3D layer and UNDER the flash, captions + watermark.
// ONE static SVG in the 1440 x 2560 viewBox: a slightly warm white photo-print BORDER around PHOTO.box (a faint paper grain, a thin grey
// inner keyline, a soft inner shadow on the photo's edge, a whisper of gloss), tiny drawn corner crop marks; NO words, NO numbers, NO logos.
// ON for exactly [f0, f1) (a STEP with the two hard cuts: never a fade, never a double exposure). The border never covers his face, his two
// noses or the "1 NOSE?" placard (the cam pass frames them inside PHOTO.box); the caption sits in the bottom band, the watermark over the
// top band stays readable (the top band is plain paper there).
import React from "react";
import { AbsoluteFill } from "remotion";
import { PHOTO } from "./story";

export const PhotoFrame: React.FC<{ f: number }> = ({ f }) => {
  if (f < PHOTO.f0 || f >= PHOTO.f1) return null;
  const [x0, y0, x1, y1] = PHOTO.box, w = x1 - x0, h = y1 - y0;
  const hole = `M0 0 H1440 V2560 H0 Z M${x0} ${y0} V${y1} H${x1} V${y0} Z`;
  // the corner crop marks (in the border, just outside each photo corner)
  const marks: [number, number, number, number][] = [[x0, y0, -1, -1], [x1, y0, 1, -1], [x0, y1, -1, 1], [x1, y1, 1, 1]];
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox="0 0 1440 2560" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="ph_grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={5} result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0 0.32  0 0 0 0.09 0" />
          </filter>
          <filter id="ph_in" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={14} /></filter>
          <clipPath id="ph_border"><path clipRule="evenodd" d={hole} /></clipPath>
          <clipPath id="ph_win"><rect x={x0} y={y0} width={w} height={h} /></clipPath>
          <linearGradient id="ph_paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdfbf4" /><stop offset="1" stopColor="#f3efe4" /></linearGradient>
          <linearGradient id="ph_gloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity={0.12} /><stop offset="0.35" stopColor="#ffffff" stopOpacity={0} /></linearGradient>
        </defs>
        {/* a soft inner shadow on the photo's edge (inside the window) + a faint gloss */}
        <g clipPath="url(#ph_win)">
          <rect x={x0 - 30} y={y0 - 30} width={w + 60} height={h + 60} fill="none" stroke="#2a2030" strokeWidth={44} opacity={0.32} filter="url(#ph_in)" />
          <rect x={x0} y={y0} width={w} height={h} fill="url(#ph_gloss)" />
        </g>
        {/* the white border (paper + grain) */}
        <path fillRule="evenodd" fill="url(#ph_paper)" d={hole} />
        <rect x={0} y={0} width={1440} height={2560} filter="url(#ph_grain)" clipPath="url(#ph_border)" />
        {/* the grey keyline round the photo + a hairline bevel */}
        <rect x={x0 - 3} y={y0 - 3} width={w + 6} height={h + 6} fill="none" stroke="#a8a49c" strokeWidth={5} />
        <rect x={x0 - 12} y={y0 - 12} width={w + 24} height={h + 24} fill="none" stroke="#e2ded4" strokeWidth={2} />
        {/* the crop marks */}
        {marks.map(([x, y, sx, sy], i) => (
          <g key={i} stroke="#8a867e" strokeWidth={4} strokeLinecap="round">
            <line x1={x + sx * 30} y1={y} x2={x + sx * 62} y2={y} />
            <line x1={x} y1={y + sy * 30} x2={x} y2={y + sy * 62} />
          </g>
        ))}
        {/* the print's outer edge: a soft shade at the very frame edge (it reads as a photo print, not a UI box) */}
        <rect x={6} y={6} width={1428} height={2548} fill="none" stroke="#d8d2c4" strokeWidth={12} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
