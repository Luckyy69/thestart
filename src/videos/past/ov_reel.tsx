// OWNER: agent b (overlays). THE REEL WIPE (shot 1 -> 2: story reelAt; global frame; wired by the lead in Past.tsx UNDER the hook text, the
// captions and the watermark). BUILT (agent b). The spec:
//   - 191-197 (reelAt.grow): as the camera pushes into BEAN's cute cartoon eye, a round golden FILM REEL swells from the eye's spot on screen
//     (reelAt.x0 / y0 = story EYE_SCR: the cam pass aligns the eye to it) out over the WHOLE frame by 197 (the centre drifting to the frame
//     centre), turning slowly (reelAt.spin): a warm gold disc (PS_PAL.reelGold / reelGoldDk) with chunky ink rims, an inner groove ring, a hub,
//     6 big round holes glowing warm (reelGlow: NEVER dark), a soft highlight arc. Cute + cosy: NEVER an anatomical eye.
//   - 197-201 FULL COVER (the HARD CUT to THE PICTURE BAY happens under it at 199): the reel keeps turning, its holes glow: never a dead frame.
//   - 201-207 (reelAt.open): the holes' glow fades + the holes WIDEN + the hub opens until the gold breaks apart outward, revealing THE
//     PICTURE BAY (the crew pop up in the opening). Nothing drawn from 207.
//   - Deterministic; sizes at 1080 x 1920 and scaled; no 1-frame pops (everything scales / fades); never a full-black frame.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { reelAt, PS_PAL } from "./story";

const W = 1080, H = 1920;
export const ReelWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const D = reelAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const g = D.grow, o = D.open;
  const cx = (D.x0 + (0.5 - D.x0) * g) * W, cy = (D.y0 + (0.5 - D.y0) * g) * H;
  const R = 30 + 1250 * g;                                   // the reel radius (px)
  const hole = R * (0.19 + 1.1 * o * o + 0.25 * o);          // the holes widen while it opens
  const hr = R * 0.56;                                       // the holes' ring radius
  const glowK = Math.max(0, 1 - o * 1.6);                    // the holes' warm glow (fades as it opens)
  const hub = R * 0.15 + R * 1.5 * o * o;                    // the hub opens last
  const ink = Math.max(4, Math.min(16, R * 0.022));
  const holes = [0, 1, 2, 3, 4, 5].map((i) => { const a = D.spin + (i * Math.PI) / 3; return [cx + Math.cos(a) * hr, cy + Math.sin(a) * hr] as [number, number]; });
  const id = `rw${f}`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <mask id={`${id}m`}>
            <rect x={0} y={0} width={W} height={H} fill="black" />
            <circle cx={cx} cy={cy} r={R} fill="white" />
            {holes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={hole} fill="black" />)}
            {o > 0 ? <circle cx={cx} cy={cy} r={hub} fill="black" /> : null}
          </mask>
          <mask id={`${id}h`}>
            <rect x={0} y={0} width={W} height={H} fill="black" />
            <circle cx={cx} cy={cy} r={R} fill="white" />
          </mask>
          <radialGradient id={`${id}g`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6d8" />
            <stop offset="100%" stopColor={PS_PAL.reelGlow} />
          </radialGradient>
          <radialGradient id={`${id}d`} cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#ffd878" />
            <stop offset="55%" stopColor={PS_PAL.reelGold} />
            <stop offset="100%" stopColor={PS_PAL.reelGoldDk} />
          </radialGradient>
        </defs>
        {/* the warm glow behind the holes (never dark), fading as the reel opens */}
        {glowK > 0 ? (
          <g mask={`url(#${id}h)`} opacity={glowK}>
            {holes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={hole} fill={`url(#${id}g)`} />)}
            {o > 0 ? <circle cx={cx} cy={cy} r={hub} fill={`url(#${id}g)`} /> : null}
          </g>
        ) : null}
        <g mask={`url(#${id}m)`}>
          <circle cx={cx} cy={cy} r={R} fill={`url(#${id}d)`} />
          <circle cx={cx} cy={cy} r={R * 0.86} fill="none" stroke={PS_PAL.reelGoldDk} strokeWidth={ink * 0.8} opacity={0.7} />
          <circle cx={cx} cy={cy} r={R * 0.3} fill={PS_PAL.reelGoldDk} stroke={PS_PAL.ink} strokeWidth={ink * 0.8} />
          <circle cx={cx} cy={cy} r={R * 0.24} fill={PS_PAL.reelGold} />
          {/* the soft highlight arc (top-left) */}
          <path d={`M ${cx - R * 0.78} ${cy - R * 0.2} A ${R * 0.8} ${R * 0.8} 0 0 1 ${cx - R * 0.2} ${cy - R * 0.78}`} fill="none" stroke="#fff4c8" strokeWidth={R * 0.05} strokeLinecap="round" opacity={0.55} />
          {holes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={hole} fill="none" stroke={PS_PAL.ink} strokeWidth={ink * 1.6} />)}
          {o > 0 ? <circle cx={cx} cy={cy} r={hub} fill="none" stroke={PS_PAL.ink} strokeWidth={ink * 1.6} /> : <circle cx={cx} cy={cy} r={R * 0.07} fill={PS_PAL.reelGoldDk} stroke={PS_PAL.ink} strokeWidth={ink * 0.7} />}
          <circle cx={cx} cy={cy} r={R - ink * 0.5} fill="none" stroke={PS_PAL.ink} strokeWidth={ink * 1.6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
