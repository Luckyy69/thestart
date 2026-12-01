// OWNER: cast + fx. The full-frame overlay, drawn by Floaters.tsx OVER the 3D layers (under the captions + watermark):
//   IrisWipe (story irisAt(f)): shut (0..1) THE TURN: BEAN's own hazel IRIS (the fx_eye drawIrisFace look: radial fibres,
//     gold flecks, a dark limbal rim; story IRIS_PAL) closes in over the frame like a pupil constricting in bright light: the
//     round "window" (the PUPIL, a soft dark rim) shrinks to nothing (642-656), FULLY covered 656-658 (the hard cut to the noon
//     hill at 657 hides there), then dilates open again (659-674) on the clear blue noon. The gold collarette ring hugs the
//     pupil, the fibres swirl a little as it closes, darker crypts sit in the iris, and a big soft CATCH-LIGHT (upper left)
//     sells it as a wet, living EYE (not a generic wipe).
// Deterministic: a pure function of the frame (seeded detail).
import React from "react";
import { AbsoluteFill } from "remotion";
import { IRIS_PAL } from "./story";

const W = 1080, H = 1920;
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

export const IrisWipe: React.FC<{ f: number; shut: number }> = ({ f, shut }) => {
  if (shut <= 0.001) return null;
  const R0 = Math.hypot(W, H) / 2 + 40, r = Math.max(0, R0 * (1 - shut) ** 1.15), cx = W / 2, cy = H / 2, tw = 0.22 * shut + 0.002 * f;
  const fib: React.ReactNode[] = [];
  for (let i = 0; i < 150; i++) {
    const a = (i / 150) * Math.PI * 2 + 0.01 * hh(i), r1 = r + 30 + 60 * hh(i, 2), r2 = R0, a2 = a + tw * (0.6 + 0.4 * hh(i, 3));
    const light = i % 3 === 0;
    fib.push(<line key={`f${i}`} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a2) * r2} y2={cy + Math.sin(a2) * r2}
      stroke={light ? IRIS_PAL.fleck : IRIS_PAL.rim} strokeOpacity={light ? 0.28 : 0.32} strokeWidth={light ? 5 : 7} />);
  }
  // crypts: darker almond pits scattered round the middle of the iris
  const crypt: React.ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const a = hh(i, 5) * Math.PI * 2 + tw * 0.8, d = r + 140 + (R0 - r - 200) * (0.15 + 0.6 * hh(i, 6));
    crypt.push(<ellipse key={`c${i}`} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} rx={34 + 30 * hh(i, 7)} ry={12 + 8 * hh(i, 8)} transform={`rotate(${(a * 180) / Math.PI} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d})`} fill={IRIS_PAL.rim} fillOpacity={0.3} />);
  }
  // the gold collarette: a zigzag ring hugging the pupil
  const col: string[] = [], rc = r + 70, rz = 36;
  for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2 + tw, rr = rc + (i % 2 ? rz : -rz * 0.5); col.push(`${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`); }
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <mask id="irisHole">
            <rect x={0} y={0} width={W} height={H} fill="white" />
            {r > 0.5 && <circle cx={cx} cy={cy} r={r} fill="black" />}
          </mask>
          <radialGradient id="irisGrad" cx={cx} cy={cy} r={R0} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={IRIS_PAL.iris} />
            <stop offset={`${Math.min(95, (100 * (r + 200)) / R0)}%`} stopColor={IRIS_PAL.iris} />
            <stop offset="100%" stopColor={IRIS_PAL.rim} />
          </radialGradient>
          <radialGradient id="irisPupilRim" cx={cx} cy={cy} r={r + 60} gradientUnits="userSpaceOnUse">
            <stop offset={`${r > 1 ? (100 * r) / (r + 60) : 0}%`} stopColor={IRIS_PAL.pupil} stopOpacity={0.95} />
            <stop offset="100%" stopColor={IRIS_PAL.pupil} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="irisShine" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g mask="url(#irisHole)">
          <rect x={0} y={0} width={W} height={H} fill="url(#irisGrad)" />
          {crypt}
          {fib}
          <polygon points={col.join(" ")} fill="none" stroke={IRIS_PAL.fleck} strokeOpacity={0.7} strokeWidth={10} strokeLinejoin="round" />
          {r > 0.5 && <circle cx={cx} cy={cy} r={r + 60} fill="url(#irisPupilRim)" />}
          <ellipse cx={W * 0.3} cy={H * 0.3} rx={190} ry={140} transform={`rotate(-30 ${W * 0.3} ${H * 0.3})`} fill="url(#irisShine)" />
          <ellipse cx={W * 0.3} cy={H * 0.3} rx={70} ry={50} transform={`rotate(-30 ${W * 0.3} ${H * 0.3})`} fill="#ffffff" fillOpacity={0.55} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
