// OWNER: agent b (interior / props). THE PROMPTS: three try-it chalk slates, a SCREEN-SPACE overlay (story PROMPTS / PROMPT.box / popAt),
// drawn by Ruler.tsx OVER the 3D layer and UNDER the captions + watermark, one per PAUSE: "FOOT / = FOREARM?" (140-197), "ARMS / OUT WIDE!"
// (312-372), "MAKE / A FIST!" (642-692): the viewer's cue to TRY IT.
// BUILT on eigengrau's FINAL chalk slate, re-lettered (glyphs F = ? D ! K added), with drawn chalk icons (a forearm over a sock foot, a
// T-pose bean with arrows, a fist); the contract:
//   - ONE static SVG in the 1440 x 2560 viewBox (= the final-output pixels: exact at every render scale), inside PROMPT.box only.
//   - A hand-lettered CHALK SLATE (dark slate, pine frame, ink 8 px, a soft static drop shadow), tilted by its PROMPTS[i].tilt; cream
//     CHALK capitals, the two lines spelled EXACTLY as PROMPTS[i].lines (cap heights >= 150 px = 6 % of the frame height), a DRAWN icon
//     (PROMPTS[i].icon: "foot" = a sock foot with an arm laid on it + a little tape; "span" = a bean figure with two arrows out; "fist" = a
//     chunky fist) - never typed emoji, no words beyond the two lines.
//   - THE POP (popAt(f, f0, f1)): 0 -> 1.06 cap over f0..f0+6, held perfectly STILL through the pause, a quick shrink + tilt over the last
//     6 frames (each slate is gone BEFORE the next key word: "Same" 201, "Fingertip" 375, "That's" 689).
//   - Never in the watermark corner (x < 560, y 190-300), clear of the caption band, never over BEAN's face / hands / the foot + forearm
//     stack / the T-pose fingertips / the fist (the cam pass frames those BELOW the box: y > 830).
import React from "react";
import { AbsoluteFill } from "remotion";
import { PROMPT, PROMPTS, popAt } from "./story";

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
  S: ["M0.58 -0.86 C0.48 -1.04 0.04 -1.06 0.04 -0.76 C0.04 -0.46 0.6 -0.56 0.6 -0.24 C0.6 0.06 0.1 0.04 0 -0.14", 0.6],
  W: ["M0 -1 L0.2 0 L0.42 -0.7 L0.64 0 L0.84 -1", 0.84],
  A: ["M0 0 L0.32 -1 L0.64 0 M0.12 -0.36 H0.52", 0.64],
  L: ["M0 -1 V0 H0.52", 0.52],
  O: ["M0.34 -1 C-0.1 -1 -0.1 0 0.34 0 C0.78 0 0.78 -1 0.34 -1", 0.68],
  B: ["M0 0 V-1 H0.32 C0.76 -1 0.76 -0.54 0.32 -0.54 H0 M0.32 -0.54 C0.84 -0.54 0.84 0 0.32 0 H0", 0.64],
  R: ["M0 0 V-1 H0.36 C0.86 -1 0.86 -0.47 0.36 -0.47 H0 M0.3 -0.47 L0.62 0", 0.62],
  E: ["M0.56 -1 H0 V0 H0.56 M0 -0.52 H0.44", 0.56],
  T: ["M0 -1 H0.64 M0.32 -1 V0", 0.64],
  V: ["M0 -1 L0.32 0 L0.64 -1", 0.64],
  F: ["M0.56 -1 H0 V0 M0 -0.52 H0.44", 0.56],
  "=": ["M0 -0.66 H0.56 M0 -0.34 H0.56", 0.56],
  "?": ["M0.04 -0.8 C0.1 -1.08 0.62 -1.06 0.6 -0.78 C0.58 -0.56 0.3 -0.5 0.3 -0.3 M0.3 -0.04 V0", 0.6],
  D: ["M0 0 V-1 H0.28 C0.82 -1 0.82 0 0.28 0 Z", 0.66],
  "!": ["M0.06 -1 V-0.3 M0.06 -0.04 V0", 0.12],
  K: ["M0 -1 V0 M0.56 -1 L0 -0.42 M0.18 -0.58 L0.58 0", 0.58],
  " ": ["", 0.3],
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

/** (QA-A B11) the slate is DESIGNED in this box and scaled onto PROMPT.box (a smaller slate: his hair stays clear below it) */
const DESIGN_BOX: [number, number, number, number] = [120, 330, 1380, 830];
type PromptDef = (typeof PROMPTS)[number];
const Slate: React.FC<{ P: PromptDef }> = ({ P }) => {
  const k = (PROMPT.box[2] - PROMPT.box[0]) / (DESIGN_BOX[2] - DESIGN_BOX[0]);
  return <g transform={`translate(${PROMPT.box[0]} ${PROMPT.box[1]}) scale(${k.toFixed(4)}) translate(${-DESIGN_BOX[0]} ${-DESIGN_BOX[1]})`}><SlateD P={P} /></g>;
};
const SlateD: React.FC<{ P: PromptDef }> = ({ P }) => {
  const [x0, y0, x1, y1] = DESIGN_BOX, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, W = x1 - x0, H = y1 - y0, fr = 30;
  const ix0 = x0 + fr, iy0 = y0 + fr, iw = W - 2 * fr, ih = H - 2 * fr;
  const l1y = iy0 + 40 + 155, l2y = l1y + 50 + 155;
  return (
    <g transform={`rotate(${P.tilt} ${cx} ${cy})`}>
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
        <ChalkLine s={P.lines[0]} cx={cx} y={l1y} cap={155} sw={28} maxW={iw - 40} seed={1} />
        <ChalkLine s={P.lines[1]} cx={cx + 4} y={l2y} cap={155} sw={28} maxW={iw - 70} seed={5} />
        {/* the drawn chalk icon (never a typed emoji) */}
        <g transform={`translate(${x1 - fr - 118} ${l1y - 72}) scale(1.12)`} fill="none" stroke={CHALK} strokeLinecap="round" strokeLinejoin="round" strokeWidth={9}>
          {P.icon === "foot" && (
            <>
              {/* the forearm (elbow right, a mitten hand left) laid over the sock foot (heel right, toes left), both ends lined up */}
              <path d="M-78 -72 H52 C80 -72 80 -40 52 -40 H-78" />
              <path d="M-78 -72 C-100 -76 -114 -64 -108 -56 C-122 -52 -118 -40 -100 -40 H-78" />
              <path d="M-96 32 C-112 30 -112 8 -94 4 C-60 -4 -10 -8 40 -10 C64 -11 78 4 78 18 C78 30 70 34 56 34 Z" />
              <circle cx={-96} cy={12} r={9} strokeWidth={7} />
              <path d="M-118 -94 V54 M84 -94 V54" strokeWidth={6} strokeDasharray="10 14" />
            </>
          )}
          {P.icon === "span" && (
            <>
              {/* a bean in the T-pose, arrows out to both fingertips */}
              <circle cx={0} cy={-52} r={22} />
              <path d="M-16 -28 C-26 -6 -24 26 -14 40 H14 C24 26 26 -6 16 -28" />
              <path d="M-16 -22 H-84 M16 -22 H84 M-10 40 L-20 78 M10 40 L20 78" />
              <path d="M-84 -22 L-64 -38 M-84 -22 L-64 -6 M84 -22 L64 -38 M84 -22 L64 -6" strokeWidth={7} />
              <path d="M-100 -74 V30 M100 -74 V30" strokeWidth={6} strokeDasharray="10 14" />
            </>
          )}
          {P.icon === "fist" && (
            <>
              {/* a chunky fist, knuckles up, the thumb wrapped across, a little squeeze burst */}
              <path d="M-56 -14 C-58 -50 -26 -50 -26 -24 C-26 -54 6 -54 6 -24 C6 -54 38 -54 38 -24 C38 -50 66 -46 64 -14 L60 30 C58 52 -52 52 -56 30 Z" />
              <path d="M-26 -24 V-2 M6 -24 V-2 M38 -24 V-4" strokeWidth={7} />
              <path d="M-56 6 C-30 -6 12 4 28 16 C36 24 24 32 12 28" />
              <path d="M-38 48 V78 M44 46 V78" />
              <path d="M84 -58 L100 -72 M92 -30 L114 -34 M74 -78 L80 -98" strokeWidth={7} />
            </>
          )}
        </g>
      </g>
    </g>
  );
};

/** the overlay at global frame f (null when off) */
export const PromptCard: React.FC<{ f: number }> = ({ f }) => {
  const P = PROMPTS.find((p) => f >= p.f0 && f < p.f1);
  if (!P) return null;
  const s = Math.min(1.06, popAt(f, P.f0, P.f1)); // a capped overshoot: never touches the frame edge (eigengrau QA C20)
  if (s <= 0.001) return null;
  const [x0, y0, x1, y1] = PROMPT.box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const tilt = f >= P.f1 - 6 ? (1 - Math.min(1, s)) * 14 : 0;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${PROMPT.w} ${PROMPT.h}`} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${cx} ${cy}) rotate(${tilt.toFixed(3)}) scale(${s.toFixed(4)}) translate(${-cx} ${-cy})`}><Slate P={P} /></g>
      </svg>
    </AbsoluteFill>
  );
};
