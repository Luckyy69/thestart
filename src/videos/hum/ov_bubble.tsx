// OWNER: agent b (interior / props). THE PEAK's speech bubble "BY DOSE": a SCREEN-SPACE overlay (story BUBBLE / popAt), drawn by Hum.tsx
// OVER the 3D layer and UNDER the captions + watermark, 805-852 (gone on the HARD CUT 852: no fade-out, popAt's `out` = 0).
//   - ONE static SVG in the 1440 x 2560 viewBox inside BUBBLE.box + its tail: a white comic SPEECH bubble (a slightly wobbly hand-drawn
//     rounded outline, ink 10 px, only the outer silhouette inked so the tail joins seamlessly, a soft static shadow), a curved tail whose
//     tip is EXACTLY BUBBLE.tail (BEAN's mouth: the cam pass aligns C8meme), the text BUBBLE.lines "BY" / "DOSE" (spelled EXACTLY, heavy
//     rounded letters at cap height 152 px, a touch soggy: a slow wobble filter + a clear-blue DRIP hanging off the "Y"), dark ink with a
//     faint blue-grey drop shadow.
//   - THE POP (popAt(f, BUBBLE.f0, BUBBLE.f1, 5, 0)): scale about the tail tip 0 -> 1.12 -> 1 over 805-810, then STILL; gone on the cut.
//   - Never in the watermark corner, never over his eyes / nose / tissue; clear of the caption band (y > 2150).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BUBBLE, popAt } from "./story";

const INK = "#241726", FONT = "'Inter Display', 'Inter', 'DejaVu Sans', sans-serif";
/** the bubble outline: a wobbly superellipse (n 4) inside BUBBLE.box (deterministic), as a smooth closed path */
const blob = (cx: number, cy: number, rx: number, ry: number) => {
  const P: [number, number][] = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = 1 + 0.012 * Math.sin(a * 5 + 1) + 0.008 * Math.sin(a * 9);
    P.push([cx + rx * k * Math.sign(c) * Math.pow(Math.abs(c), 0.5), cy + ry * k * Math.sign(s) * Math.pow(Math.abs(s), 0.5)]);
  }
  let d = "";
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    d += i === 0 ? `M${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  const a = P[0], m = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2];
  return d + `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}Z`;
};

const Bubble: React.FC = () => {
  const [x0, y0, x1, y1] = BUBBLE.box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 - 8, ry = (y1 - y0) / 2 - 8, [tx, ty] = BUBBLE.tail;
  const body = blob(cx, cy, rx, ry);
  // (QA-B A5) the tail: a long curved wedge from the bubble's lower-right belly, DOWN the outside of his right cheek + ear, hooking in
  // under the eye to the tip on his MOUTH corner (BUBBLE.tail); never across an eye or the nose
  const bx0 = x1 - rx * 0.62, bx1 = x1 - rx * 0.3, by = y1 - 40;
  const tail = `M${bx0} ${by - 20} C${bx0 + 150} ${by + 380} ${tx + 420} ${ty - 90} ${tx} ${ty} C${tx + 470} ${ty - 10} ${bx1 + 90} ${by + 330} ${bx1} ${by - 20} Z`;
  const fs = 196, l1 = cy - 12, l2 = l1 + 184;
  const text = (dx: number, dy: number, fill: string, op = 1) => (
    <g opacity={op} transform={`translate(${dx} ${dy})`}>
      <text x={cx} y={l1} fontFamily={FONT} fontWeight={900} fontSize={fs} letterSpacing={-4} fill={fill} textAnchor="middle">{BUBBLE.lines[0]}</text>
      <text x={cx} y={l2} fontFamily={FONT} fontWeight={900} fontSize={fs} letterSpacing={-4} fill={fill} textAnchor="middle">{BUBBLE.lines[1]}</text>
    </g>
  );
  // the drip off the "Y" (the right glyph of "BY": its stem bottom)
  const yx = cx + 70, yb = l1 + 2;
  return (
    <g>
      <defs>
        <filter id="bb_soggy" x="-5%" y="-10%" width="110%" height="125%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={1} seed={11} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="bb_shadow" x="-10%" y="-10%" width="130%" height="130%"><feGaussianBlur stdDeviation={12} /></filter>
        <linearGradient id="bb_drip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8f2ff" /><stop offset="1" stopColor="#7ac8f0" /></linearGradient>
      </defs>
      {/* the soft static shadow */}
      <g transform="translate(14 22)" opacity={0.3} filter="url(#bb_shadow)"><path d={body} fill="#1a0e1a" /><path d={tail} fill="#1a0e1a" /></g>
      {/* the union outline: inked silhouette under, white fill over */}
      <path d={tail} fill={INK} stroke={INK} strokeWidth={20} strokeLinejoin="round" />
      <path d={body} fill={INK} stroke={INK} strokeWidth={20} strokeLinejoin="round" />
      <path d={tail} fill="#ffffff" />
      <path d={body} fill="#ffffff" />
      <path d={`M${x0 + rx * 0.35} ${y0 + 70} Q${x0 + rx * 0.2} ${y0 + 90} ${x0 + 46} ${cy - 40}`} stroke="#e8eef8" strokeWidth={16} strokeLinecap="round" fill="none" />
      {/* the words: a faint blue-grey shadow, then ink, a touch soggy */}
      <g filter="url(#bb_soggy)">
        {text(7, 9, "#8aa0c0", 0.55)}
        {text(0, 0, INK)}
        <path d={`M${yx - 13} ${yb - 6} C${yx - 14} ${yb + 22} ${yx - 22} ${yb + 38} ${yx - 22} ${yb + 52} C${yx - 22} ${yb + 76} ${yx + 18} ${yb + 76} ${yx + 18} ${yb + 52} C${yx + 18} ${yb + 38} ${yx + 10} ${yb + 22} ${yx + 9} ${yb - 6} Z`}
          fill="url(#bb_drip)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={yx - 7} cy={yb + 50} rx={5} ry={9} fill="#ffffff" opacity={0.85} />
      </g>
    </g>
  );
};

/** the overlay at global frame f (null when off) */
export const BubbleCard: React.FC<{ f: number }> = ({ f }) => {
  const s = popAt(f, BUBBLE.f0, BUBBLE.f1, 5, 0);
  if (s <= 0.001) return null;
  const [tx, ty] = BUBBLE.tail;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${BUBBLE.w} ${BUBBLE.h}`} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${tx} ${ty}) scale(${s.toFixed(4)}) translate(${-tx} ${-ty})`}><Bubble /></g>
      </svg>
    </AbsoluteFill>
  );
};
