// OWNER: agent b (interior / props). THE PROMPT "PINCH + HUM": a SCREEN-SPACE overlay (story PROMPT / popAt), drawn by Hum.tsx OVER the
// 3D layer and UNDER the captions + watermark, 108-194 (the viewer's cue to TRY IT during the pause 128-188).
//   - ONE static SVG in the 1440 x 2560 viewBox (= the final-output pixels: exact at every render scale), inside PROMPT.box only.
//   - A hand-lettered CHALK SLATE: a dark green-black slate with old erased-chalk smudges, in a chunky pine frame (grain, corner pegs,
//     ink outline 8 px, a soft static drop shadow), tilted PROMPT.tilt deg; cream CHALK letters (hand-drawn stroke paths, slightly
//     uneven per letter, a chalk-grain filter: rough edges + speckles), two lines PROMPT.lines = "PINCH +" / "HUM" (cap heights 160 / 170
//     px >= 150), a DRAWN pinching-fingers-on-a-nose icon left of HUM and a drawn note + hum squiggle right of it (never typed emoji).
//   - THE POP (popAt(f, PROMPT.f0, PROMPT.f1)): scale about the box centre 0 -> 1.12 -> 1 over 108-114, held perfectly STILL 114-188, a
//     quick shrink + a little tilt 188-194. Nothing else changes per frame.
//   - Never in the watermark corner (x < 560, y 190-300), clear of the caption band (y > 2150): the box is upper right.
import React from "react";
import { AbsoluteFill } from "remotion";
import { PROMPT, popAt } from "./story";

const INK = "#241726", CHALK = "#f6efdc", SLATE = "#24302a";
/** the chalk capitals as centre-line stroke paths: [path, width] (origin = baseline-left, cap height = 1, y up = negative) */
const GL: Record<string, [string, number]> = {
  P: ["M0 0 V-1 H0.36 C0.86 -1 0.86 -0.47 0.36 -0.47 H0", 0.62],
  I: ["M0 0 V-1", 0],
  N: ["M0 0 V-1 L0.6 0 V-1", 0.6],
  C: ["M0.6 -0.84 C0.47 -1.06 0 -1.07 0 -0.5 C0 0.07 0.47 0.06 0.6 -0.16", 0.6],
  H: ["M0 -1 V0 M0.6 -1 V0 M0 -0.52 H0.6", 0.6],
  "+": ["M0.3 -0.76 V-0.24 M0 -0.5 H0.6", 0.6],
  U: ["M0 -1 V-0.34 C0 0.08 0.62 0.08 0.62 -0.34 V-1", 0.62],
  M: ["M0 0 V-1 L0.38 -0.36 L0.76 -1 V0", 0.76],
  " ": ["", 0.12],
};
const jit = (i: number, k: number) => { const s = Math.sin(i * 91.7 + k * 47.3) * 31871.519; return s - Math.floor(s) - 0.5; };
/** one chalk line of capitals, centred on cx at baseline y (fits maxW by condensing x only) */
const ChalkLine: React.FC<{ s: string; cx: number; y: number; cap: number; sw: number; maxW: number; seed: number }> = ({ s, cx, y, cap, sw, maxW, seed }) => {
  const gap = 0.12 * cap, adv = s.split("").map((c) => GL[c][1] * cap + (c === " " ? 0 : sw) + gap);
  const total = adv.reduce((a, b) => a + b, 0) - gap, kx = Math.min(1, maxW / total);
  let x = -total / 2;
  return (
    <g transform={`translate(${cx} ${y}) scale(${kx.toFixed(4)} 1)`}>
      {s.split("").map((c, i) => {
        const [d, w] = GL[c], x0 = x + sw / 2; x += adv[i];
        if (!d) return null;
        const r = 2.2 * jit(i, seed), dy = 4 * jit(i, seed + 3);
        return (
          <g key={i} transform={`translate(${x0.toFixed(1)} ${dy.toFixed(1)}) rotate(${r.toFixed(2)} ${(w * cap) / 2} ${-cap / 2}) scale(${cap} ${cap})`}>
            <path d={d} fill="none" stroke={CHALK} strokeWidth={sw / cap} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
};

const Slate: React.FC = () => {
  const [x0, y0, x1, y1] = PROMPT.box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, W = x1 - x0, H = y1 - y0, fr = 30;
  const ix0 = x0 + fr, iy0 = y0 + fr, iw = W - 2 * fr, ih = H - 2 * fr;
  const l1y = iy0 + 26 + 160, l2y = l1y + 30 + 170;
  return (
    <g transform={`rotate(${PROMPT.tilt} ${cx} ${cy})`}>
      <defs>
        <filter id="pr_chalk" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={6} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={1} seed={3} result="n2" />
          <feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.2 0 0 0 2.75" result="m" />
          <feComposite in="d" in2="m" operator="in" />
        </filter>
        <filter id="pr_soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={18} /></filter>
        <filter id="pr_shadow" x="-10%" y="-10%" width="130%" height="130%"><feGaussianBlur stdDeviation={10} /></filter>
        <linearGradient id="pr_wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8a868" /><stop offset="0.5" stopColor="#c8945a" /><stop offset="1" stopColor="#b07a42" /></linearGradient>
        <radialGradient id="pr_slate" cx="0.42" cy="0.38" r="0.8"><stop offset="0" stopColor="#2e3c34" /><stop offset="1" stopColor={SLATE} /></radialGradient>
        <clipPath id="pr_in"><rect x={ix0} y={iy0} width={iw} height={ih} rx={14} /></clipPath>
      </defs>
      {/* the soft static drop shadow */}
      <rect x={x0 + 14} y={y0 + 22} width={W} height={H} rx={36} fill="#1a0e1a" opacity={0.38} filter="url(#pr_shadow)" />
      {/* the pine frame (grain lines, corner pegs) */}
      <rect x={x0} y={y0} width={W} height={H} rx={34} fill="url(#pr_wood)" stroke={INK} strokeWidth={8} />
      {[0.18, 0.42, 0.7].map((k, i) => <path key={i} d={`M${x0 + 20} ${y0 + 8 + k * 14} Q${cx} ${y0 + 2 + k * 22} ${x1 - 20} ${y0 + 10 + k * 12}`} stroke="#8a5a2a" strokeWidth={3} fill="none" opacity={0.45} />)}
      {[0.3, 0.65].map((k, i) => <path key={"b" + i} d={`M${x0 + 24} ${y1 - 10 - k * 12} Q${cx} ${y1 - 4 - k * 18} ${x1 - 24} ${y1 - 12 - k * 10}`} stroke="#8a5a2a" strokeWidth={3} fill="none" opacity={0.45} />)}
      {[[x0 + 16, y0 + 16], [x1 - 16, y0 + 16], [x0 + 16, y1 - 16], [x1 - 16, y1 - 16]].map(([x, y], i) => <circle key={"p" + i} cx={x} cy={y} r={7} fill="#8a5a2a" stroke={INK} strokeWidth={3} />)}
      {/* the slate + old erased chalk */}
      <rect x={ix0} y={iy0} width={iw} height={ih} rx={14} fill="url(#pr_slate)" stroke={INK} strokeWidth={5} />
      <g clipPath="url(#pr_in)" opacity={0.12} filter="url(#pr_soft)">
        <ellipse cx={ix0 + iw * 0.28} cy={iy0 + ih * 0.3} rx={150} ry={50} fill={CHALK} transform={`rotate(-12 ${ix0 + iw * 0.28} ${iy0 + ih * 0.3})`} />
        <ellipse cx={ix0 + iw * 0.72} cy={iy0 + ih * 0.78} rx={170} ry={44} fill={CHALK} />
      </g>
      {/* the chalk words + the drawn icons */}
      <g filter="url(#pr_chalk)">
        <ChalkLine s={PROMPT.lines[0]} cx={cx} y={l1y} cap={160} sw={29} maxW={iw - 34} seed={1} />
        <ChalkLine s={PROMPT.lines[1]} cx={cx + 4} y={l2y} cap={170} sw={32} maxW={iw - 230} seed={5} />
        {/* left of HUM: a hand (thumb + index) pinching a little red nose */}
        <g transform={`translate(${ix0 + 74} ${l2y - 84})`} fill="none" stroke={CHALK} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={6} cy={0} r={21} fill="#ff8a9a" stroke="#ff8a9a" strokeWidth={6} />
          <path d="M-58 -46 C-44 -40 -22 -32 -10 -24" strokeWidth={20} />
          <path d="M-58 46 C-44 40 -22 32 -10 24" strokeWidth={20} />
          <path d="M-58 -46 C-86 -30 -86 30 -58 46" strokeWidth={14} />
          <path d="M30 -30 l12 -10 M34 0 h16 M30 30 l12 10" strokeWidth={6} />
        </g>
        {/* right of HUM: a note + a hum squiggle */}
        <g transform={`translate(${x1 - fr - 70} ${l2y - 40})`} fill="none" stroke={CHALK} strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx={-6} cy={0} rx={17} ry={12} transform="rotate(-24 -6 0)" fill={CHALK} strokeWidth={4} />
          <path d="M9 -4 V-96 C30 -84 40 -70 34 -46" strokeWidth={9} />
          <path d="M-40 -110 q10 -12 20 0 t20 0 t20 0" strokeWidth={6} />
        </g>
      </g>
    </g>
  );
};

/** the overlay at global frame f (null when off) */
export const PromptCard: React.FC<{ f: number }> = ({ f }) => {
  const s = Math.min(1.06, popAt(f, PROMPT.f0, PROMPT.f1)); // a capped overshoot: never touches the frame edge (QA C20)
  if (s <= 0.001) return null;
  const [x0, y0, x1, y1] = PROMPT.box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const tilt = f >= PROMPT.f1 - 6 ? (1 - Math.min(1, s)) * 14 : 0;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${PROMPT.w} ${PROMPT.h}`} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${cx} ${cy}) rotate(${tilt.toFixed(3)}) scale(${s.toFixed(4)}) translate(${-cx} ${-cy})`}><Slate /></g>
      </svg>
    </AbsoluteFill>
  );
};
