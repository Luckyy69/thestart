// OWNER: agent b (overlays). THE JOLT's SPEED LINES + THE "FASTER" STAMP (shot 3: story jumpAt; global frame; wired by the lead in
// Hotel.tsx UNDER the insert, the wipe, the hook text, the captions and the watermark). The spec (lead):
//   - SPEED LINES (jumpAt.lines 474-492): short bold white lines with ink rims bursting OUT round BEAN's head (cast headScr(3, t)), never over
//     his face, two drawings (frame pairs), fading 484-492. No tubes / worms.
//   - THE "FASTER" STAMP (jumpAt.faster): one word "FASTER" in chunky yellow capitals (HT_PAL.fast / fastDk, ink fastInk), a slight tilt, a
//     bold ink outline + a soft drop shadow, at FASTER_SCR (centre x, y fractions; cap height = FASTER_SCR[2] of the frame height, >= 6 %);
//     slams in from 484 (scale 1.35 -> 1), SETTLED exactly 1 from 490 (ON "faster" 491), held to 506, shrinking away 506-512. Never in the
//     watermark corner, never over his face, never under the captions band.
// BUILT (agent b): a gradient-yellow stamp with a thick ink edge + a soft drop shadow + two sparkle glints; the speed lines in 2-frame
// drawings round headScr.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { jumpAt, HT_PAL, FASTER_SCR, FPS } from "./story";
import { headScr } from "./cast";

const W = 1080, H = 1920;
const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
export const Faster: React.FC = () => {
  const f = useCurrentFrame();
  const J = jumpAt(f / FPS), P = HT_PAL;
  if (J.lines <= 0.01 && J.faster <= 0.01) return null;
  const [hx, hy, hr] = f >= 472 ? headScr(3, f / FPS) : [W / 2, H / 2, 100];
  const sx = (hx / 1440) * W, sy = (hy / 2560) * H, r = (hr / 1440) * W;
  const d = Math.floor(f / 2) % 2;
  const lines = J.lines > 0.01 ? Array.from({ length: 7 }, (_, i) => {
    // (fix B10) the upper half only, round the head: never across his arms / fists
    const a = -Math.PI * (0.92 - (i / 6) * 0.84) + d * 0.08, q0 = r * (1.5 + 0.3 * (1 - J.lines)), q1 = q0 + r * 0.8 * J.lines;
    return { x0: sx + Math.cos(a) * q0, y0: sy + Math.sin(a) * q0, x1: sx + Math.cos(a) * q1, y1: sy + Math.sin(a) * q1 };
  }) : [];
  const cap = FASTER_SCR[2] * H;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {lines.map((l, i) => (
          <g key={i} opacity={Math.min(1, J.lines * 1.5)}>
            <line x1={l.x0} y1={l.y0} x2={l.x1} y2={l.y1} stroke={P.fastInk} strokeWidth={22} strokeLinecap="round" />
            <line x1={l.x0} y1={l.y0} x2={l.x1} y2={l.y1} stroke={P.speed} strokeWidth={12} strokeLinecap="round" />
          </g>
        ))}
        <defs>
          <linearGradient id="htFastG" x1={0} y1={-cap * 0.6} x2={0} y2={cap * 0.6} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff2a0" /><stop offset="0.45" stopColor={P.fast} /><stop offset="1" stopColor={P.fastDk} />
          </linearGradient>
        </defs>
        {J.faster > 0.01 ? (
          <g transform={`translate(${FASTER_SCR[0] * W} ${FASTER_SCR[1] * H}) rotate(-6) scale(${J.faster})`}>
            <text x={7} y={12} textAnchor="middle" dominantBaseline="middle" fontFamily={FONT} fontWeight={900} fontSize={cap * 1.38} fill="rgba(20,10,30,0.35)" stroke="rgba(20,10,30,0.35)" strokeWidth={18} strokeLinejoin="round">FASTER</text>
            <text x={0} y={0} textAnchor="middle" dominantBaseline="middle" fontFamily={FONT} fontWeight={900} fontSize={cap * 1.38} fill="url(#htFastG)" stroke={P.fastInk} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">FASTER</text>
            {[[-1, -0.62], [1, 0.55]].map(([sx, sy], i) => (
              <path key={i} d={`M0 -1 Q.16 -.16 1 0 Q.16 .16 0 1 Q-.16 .16 -1 0 Q-.16 -.16 0 -1 Z`} transform={`translate(${sx * cap * 2.05} ${sy * cap}) scale(${cap * 0.22 * Math.min(1, J.faster)})`} fill="#fffbe0" stroke={P.fastInk} strokeWidth={0.1} />
            ))}
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
