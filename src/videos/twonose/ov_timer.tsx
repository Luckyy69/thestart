// OWNER: agent b (interior / props). THE STOPWATCH: a SCREEN-SPACE overlay (story TIMER: f0 280, f1 357, box, sweep 284-354), drawn by
// TwoNose.tsx OVER the 3D layer and UNDER the captions + watermark, BESIDE BEAN's head (screen-right) during THE PAUSE.
// ONE static SVG in the 1440 x 2560 viewBox, entirely inside TIMER.box (pop overshoot aside): a chunky cartoon STOPWATCH (ink 8 px, a cream
// face with a soft inner shade, a red crown button on a brass stem + a side button, 60 small + 12 big tick marks, NO numbers, NO words), its
// single red hand sweeping ONE full lap on crossAt(2, t).timer (284-354, linear, smooth) with a pale pie wedge trailing it; THE POP via
// popAt (overshoot in, still, shrink out before "Two noses" 361); the "ding" at 354: a 4-frame scale bump + three drawn ring lines by
// the crown. Never over his face, the slate (PROMPT.box), the caption band or the watermark corner.
import React from "react";
import { AbsoluteFill } from "remotion";
import { TIMER, popAt, crossAt, FPS } from "./story";

const INK = "#241726";
export const TimerCard: React.FC<{ f: number }> = ({ f }) => {
  const s0 = popAt(f, TIMER.f0, TIMER.f1);
  if (s0 <= 0.001) return null;
  const [x0, y0, x1, y1] = TIMER.box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 22, r = 124;
  const u = crossAt(2, f / FPS).timer, a = u * Math.PI * 2;
  // THE DING (354): a short bump (4 frames) + ring lines
  const dd = f - TIMER.sweep[1], ding = dd >= 0 && dd < 8 ? Math.sin((Math.min(dd, 4) / 4) * Math.PI) * (dd < 4 ? 1 : 0) : 0, lines = dd >= 0 && dd < 8 ? 1 - dd / 8 : 0;
  const s = s0 * (1 + 0.07 * ding);
  const hx = Math.sin(a) * r * 0.8, hy = -Math.cos(a) * r * 0.8;
  const wedge = u <= 0.001 ? "" : u >= 0.999 ? `M0 ${-r * 0.86} A${r * 0.86} ${r * 0.86} 0 1 1 0 ${r * 0.86} A${r * 0.86} ${r * 0.86} 0 1 1 0 ${-r * 0.86} Z`
    : `M0 0 L0 ${-r * 0.86} A${r * 0.86} ${r * 0.86} 0 ${u > 0.5 ? 1 : 0} 1 ${(Math.sin(a) * r * 0.86).toFixed(2)} ${(-Math.cos(a) * r * 0.86).toFixed(2)} Z`;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox="0 0 1440 2560" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="tm_face" cx="0.42" cy="0.36" r="0.72"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.75" stopColor="#fff1d6" /><stop offset="1" stopColor="#ecd8b0" /></radialGradient>
          <linearGradient id="tm_case" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd86a" /><stop offset="0.55" stopColor="#e8a83a" /><stop offset="1" stopColor="#b8782a" /></linearGradient>
          <filter id="tm_sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={9} /></filter>
        </defs>
        <g transform={`translate(${cx} ${cy}) scale(${s.toFixed(4)})`}>
          {/* the soft static drop shadow */}
          <circle cx={10} cy={16} r={r + 16} fill="#1a0e1a" opacity={0.32} filter="url(#tm_sh)" />
          {/* the stem + crown button, the side button */}
          <rect x={-13} y={-r - 34} width={26} height={30} rx={5} fill="url(#tm_case)" stroke={INK} strokeWidth={7} />
          <rect x={-30} y={-r - 58} width={60} height={30} rx={11} fill="#e8403a" stroke={INK} strokeWidth={8} />
          <rect x={-20} y={-r - 52} width={22} height={7} rx={3.5} fill="#ff9a8a" />
          <g transform={`rotate(42)`}>
            <rect x={-11} y={-r - 26} width={22} height={24} rx={5} fill="#e8403a" stroke={INK} strokeWidth={7} />
          </g>
          {/* the case + the face */}
          <circle r={r + 12} fill="url(#tm_case)" stroke={INK} strokeWidth={8} />
          <circle r={r - 4} fill="url(#tm_face)" stroke={INK} strokeWidth={5} />
          {/* the trailing wedge */}
          {wedge && <path d={wedge} fill="#ff8a7a" opacity={0.32} />}
          {/* 60 small + 12 big ticks (no numbers) */}
          {Array.from({ length: 60 }, (_, i) => {
            const big = i % 5 === 0, t = (i / 60) * Math.PI * 2, ra = r - 14, rb = r - (big ? 40 : 24);
            return <line key={i} x1={Math.sin(t) * ra} y1={-Math.cos(t) * ra} x2={Math.sin(t) * rb} y2={-Math.cos(t) * rb} stroke={INK} strokeWidth={big ? 7 : 3} strokeLinecap="round" opacity={big ? 1 : 0.55} />;
          })}
          {/* the hand (red, with a short tail) + the hub */}
          <line x1={-hx * 0.22} y1={-hy * 0.22} x2={hx} y2={hy} stroke={INK} strokeWidth={15} strokeLinecap="round" />
          <line x1={-hx * 0.22} y1={-hy * 0.22} x2={hx} y2={hy} stroke="#e8403a" strokeWidth={7} strokeLinecap="round" />
          <circle r={14} fill="#e8403a" stroke={INK} strokeWidth={6} />
          {/* the glass glint */}
          <path d={`M${-r * 0.62} ${-r * 0.3} A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.24} ${-r * 0.66}`} fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
          {/* THE DING: three ring lines by the crown */}
          {lines > 0 && [-1, 0, 1].map((k) => {
            const t = (k * 0.5 - Math.PI / 2), d0 = r + 70 + (1 - lines) * 16, d1 = d0 + 26;
            return <line key={k} x1={Math.cos(t) * d0 + k * 40} y1={Math.sin(t) * d0} x2={Math.cos(t) * d1 + k * 52} y2={Math.sin(t) * d1} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={lines} />;
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
