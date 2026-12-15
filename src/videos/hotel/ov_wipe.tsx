// OWNER: agent b (overlays). THE HEAD WIPE (shot 1 -> 2: story wipeAt; global frame; wired by the lead in Hotel.tsx UNDER the hook text,
// the captions and the watermark). The spec (lead):
//   - 234-240 (wipeAt.grow): as the camera pushes into BEAN's head (C1in), a soft round NIGHT-BLUE IRIS (HT_PAL.wipeA / wipeB, a soft
//     glowing cream rim wipeRim, 6-9 little cream 4-point stars wipeStar twinkling inside) swells from his head's spot (wipeAt.x0 / y0 =
//     story WIPE_SCR) out over the WHOLE frame by 240 (its centre drifting to the frame centre), the stars slowly swirling (spin).
//   - 240-247 FULL COVER (the HARD CUT to THE BRAIN HOUSE happens under it at 244): the stars keep swirling, never a dead frame.
//   - 247-251 (wipeAt.open): the iris OPENS from the centre (a round hole with the soft cream rim growing out past the corners). Nothing
//     from 251.
//   - Deterministic; pixel sizes at 1080 x 1920 and scaled; no 1-frame pops; never a black frame (night-blue with stars, never darker than
//     wipeA). No hard light shafts.
// LEAD PLACEHOLDER below (a disc + a rim + stars); polish freely.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { wipeAt, HT_PAL } from "./story";

const W = 1080, H = 1920;
const hs = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const star4 = (r: number) => `M0 ${-r} Q${r * 0.16} ${-r * 0.16} ${r} 0 Q${r * 0.16} ${r * 0.16} 0 ${r} Q${-r * 0.16} ${r * 0.16} ${-r} 0 Q${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`;

export const HeadWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const D = wipeAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const P = HT_PAL, g = D.grow, o = D.open;
  const cx = (D.x0 + (0.5 - D.x0) * g) * W, cy = (D.y0 + (0.5 - D.y0) * g) * H;
  const R = 60 + 1150 * g, hole = 1250 * o;
  const stars = Array.from({ length: 8 }, (_, i) => {
    const a = i * 0.8 + D.spin * 1.4 + hs(i, 4), d = R * (0.15 + 0.6 * hs(i, 5)), tw = 0.5 + 0.5 * Math.sin(f * 0.9 + i * 2.1);
    return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, s: (16 + 22 * hs(i, 6)) * (0.6 + 0.4 * tw) * Math.min(1, 0.3 + g * 1.5), rot: f * 3 + i * 30 };
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="htWipeG" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={R}>
            <stop offset="0" stopColor={P.wipeB} /><stop offset="1" stopColor={P.wipeA} />
          </radialGradient>
          <mask id="htWipeHole" maskUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}>
            <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="white" />
            {o > 0 ? <circle cx={W / 2} cy={H / 2} r={hole} fill="black" /> : null}
          </mask>
        </defs>
        <g mask="url(#htWipeHole)">
          <circle cx={cx} cy={cy} r={R + 14} fill={P.wipeRim} />
          <circle cx={cx} cy={cy} r={R} fill="url(#htWipeG)" />
          {stars.map((s, i) => <path key={i} d={star4(s.s)} transform={`translate(${s.x} ${s.y}) rotate(${s.rot})`} fill={P.wipeStar} />)}
        </g>
        {o > 0 ? <circle cx={W / 2} cy={H / 2} r={hole} fill="none" stroke={P.wipeRim} strokeWidth={14} strokeOpacity={1 - o} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
