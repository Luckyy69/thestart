// OWNER: agent b (overlays). THE BRAINY WIPE (shot 1 -> 2: story wipeAt; global frame; wired by the lead in Brainfuel.tsx UNDER the hook
// text, the captions and the watermark). The spec (lead):
//   - 330-336 (wipeAt.grow): as the camera pushes into BEAN's head (the RIDE C1turn -> C1in), a soft round LILAC IRIS (EN_PAL.wipeA / wipeB,
//     a soft glowing cream rim wipeRim, a few soft brain-squiggle curls wipeSq + 6-9 little cream 4-point stars wipeStar twinkling inside)
//     swells from Brainy / BEAN's head spot (wipeAt.x0 / y0 = story WIPE_SCR) out over the WHOLE frame by 336 (its centre drifting to the
//     frame centre), the squiggles + stars slowly swirling (spin).
//   - 336-346 FULL COVER (the HARD CUT to THE CONTROL ROOM happens under it at 342): never a dead frame.
//   - 346-351 (wipeAt.open): the iris OPENS from the centre. Nothing from 351.
//   - Deterministic; pixel sizes at 1080 x 1920 and scaled; no 1-frame pops; never a black frame; never pink. No hard light shafts.
// BUILD (agent b): the iris = a lilac radial disc (wipeB centre -> wipeA edge) with a soft cream glow rim (a blurred stroke) that grows
//   from WIPE_SCR (R 60 -> 1220 px: past every corner by 336); inside, 7 soft brain-squiggle curls (wavy round-capped strokes, wipeSq at
//   0.5) + 8 cream 4-point stars, all swirling about the iris centre (spin) and twinkling; the full cover keeps them moving (never a dead
//   frame). The opening is a growing hole from the frame centre with a soft cream inner rim that fades as it opens.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { wipeAt, EN_PAL } from "./story";
import { hs } from "./ov_kit";

const W = 1080, H = 1920;
const star4 = (r: number) => `M0 ${-r} Q${r * 0.16} ${-r * 0.16} ${r} 0 Q${r * 0.16} ${r * 0.16} 0 ${r} Q${-r * 0.16} ${r * 0.16} ${-r} 0 Q${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`;
/** a soft brain-squiggle: a wavy curl of n bumps, length L, centred on 0 */
const squiggle = (L: number, n: number, amp: number) => {
  const s = L / n;
  let d = `M${-L / 2} 0`;
  for (let i = 0; i < n; i++) d += ` q${s / 2} ${(i % 2 ? 1 : -1) * amp * 2} ${s} 0`;
  return d;
};

export const HeadWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const D = wipeAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const P = EN_PAL, g = D.grow, o = D.open;
  const cx = (D.x0 + (0.5 - D.x0) * g) * W, cy = (D.y0 + (0.5 - D.y0) * g) * H;
  const R = 60 + 1160 * g, hole = 1260 * o;
  const K = Math.min(1, 0.35 + g * 1.3); // detail scale while the iris is small
  const stars = Array.from({ length: 8 }, (_, i) => {
    const a = i * 0.8 + D.spin * 1.4 + hs(i, 4) * 2, d = Math.min(R, 900) * (0.12 + 0.62 * hs(i, 5)), tw = 0.5 + 0.5 * Math.sin(f * 0.9 + i * 2.1);
    return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, s: (18 + 24 * hs(i, 6)) * (0.6 + 0.4 * tw) * K, rot: f * 3 + i * 30 };
  });
  const curls = Array.from({ length: 7 }, (_, i) => {
    const a = i * 0.9 + D.spin * (i % 2 ? 1.0 : -0.8) + hs(i, 7) * 3, d = Math.min(R, 900) * (0.18 + 0.58 * hs(i, 8));
    return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, rot: (a * 180) / Math.PI + 90 + 20 * Math.sin(f * 0.2 + i), L: (150 + 110 * hs(i, 9)) * K, n: 3 + (i % 2) };
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="enWipeG" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={Math.max(R, 200)}>
            <stop offset="0" stopColor={P.wipeB} /><stop offset="0.7" stopColor={P.wipeA} /><stop offset="1" stopColor={P.wipeA} />
          </radialGradient>
          <filter id="enWipeSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={10} /></filter>
          <mask id="enWipeHole" maskUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}>
            <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="white" />
            {o > 0 ? <circle cx={W / 2} cy={H / 2} r={hole} fill="black" /> : null}
          </mask>
        </defs>
        <g mask="url(#enWipeHole)">
          <circle cx={cx} cy={cy} r={R + 10} fill="none" stroke={P.wipeRim} strokeWidth={34} opacity={0.85} filter="url(#enWipeSoft)" />
          <circle cx={cx} cy={cy} r={R + 4} fill={P.wipeRim} />
          <circle cx={cx} cy={cy} r={R} fill="url(#enWipeG)" />
          {curls.map((c, i) => (
            <path key={i} d={squiggle(c.L, c.n, c.L / c.n / 3.2)} transform={`translate(${c.x} ${c.y}) rotate(${c.rot})`} fill="none" stroke={P.wipeSq} strokeOpacity={0.5} strokeWidth={14 * K} strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {stars.map((s, i) => <path key={i} d={star4(s.s)} transform={`translate(${s.x} ${s.y}) rotate(${s.rot})`} fill={P.wipeStar} />)}
        </g>
        {o > 0 ? <circle cx={W / 2} cy={H / 2} r={hole} fill="none" stroke={P.wipeRim} strokeWidth={18} strokeOpacity={1 - o} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
