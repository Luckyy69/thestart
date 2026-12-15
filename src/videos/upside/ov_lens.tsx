// OWNER: agent b (overlays). THE LENS WIPE (shot 1 -> 2: story lensAt; global frame; wired by the lead in Upside.tsx UNDER the hook text, the
// captions and the watermark). LEAD PLACEHOLDER (works, rough). The spec:
//   - 70-79 (lensAt.grow): as the camera pushes into BEAN's CUTE CARTOON eye, a round cartoon LENS swells from his eye's spot on screen
//     (lensAt.x0 / y0 = story EYE_SCR: the cam pass aligns BEAN's eye to it; start radius ~ his iris on screen) out over the WHOLE frame by 79
//     (the centre drifting to the frame centre): a chunky warm BRASS-GOLD RING with an ink rim (the SAME ring look as THE LENS WINDOW in the
//     cinema: a's sets_eye), filled with warm glassy light (a soft cream-gold radial gradient), a big white HIGHLIGHT crescent + a couple of
//     small round glints. NEVER an anatomical eye: no veins, no iris fibres, no black pupil filling the frame (no full-black frames).
//   - 79-82 FULL COVER (the HARD CUT to THE EYE CINEMA happens under it at 80): the glass field gently shimmers (two soft round glints drift),
//     never a dead frame (+ the hook text is already gone by 74).
//   - 82-88 (lensAt.shrink): THE MATCH CUT: the lens disc SHRINKS onto THE LENS WINDOW's spot (lensAt.x1 / y1 = LENSWIN_SCR, radius = the
//     window's on-screen radius in C2lens) while its glass fill fades to clear, so the cinema shows all round it and the ring lands exactly on
//     the window's real brass ring by 88 (then nothing is drawn). The "LENS" plate pops 82-87 (body): never covered by the ring at 88.
//   - Deterministic; pixel sizes specified at 1080 x 1920 and scaled; no 1-frame pops (everything scales / fades).
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { lensAt, UD_PAL } from "./story";

export const LensWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const L = lensAt(f);
  if (!L.on || L.cover <= 0.001) return null;
  const W = 1080, H = 1920, ink = UD_PAL.ink;
  // grow: from the eye's spot to the frame centre, radius 60 -> 1250 (over-covers the frame); shrink: from the centre onto the lens window
  const g = L.grow, s = L.shrink;
  const gx = L.x0 + (0.5 - L.x0) * g, gy = L.y0 + (0.5 - L.y0) * g;
  const cx = (gx + (L.x1 - gx) * s) * W, cy = (gy + (L.y1 - gy) * s) * H;
  const r = (60 + (1250 - 60) * g) * (1 - s) + 300 * s;
  const glass = s > 0 ? 1 - s : 1;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="udLensGlass" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fffaf0" /><stop offset="60%" stopColor={UD_PAL.lensGlass} /><stop offset="100%" stopColor={UD_PAL.lensGlassDk} />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill="url(#udLensGlass)" opacity={glass} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth={r * 0.16 + 10} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={UD_PAL.brass} strokeWidth={r * 0.16} />
        <path d={`M ${cx - r * 0.55} ${cy - r * 0.2} A ${r * 0.62} ${r * 0.62} 0 0 1 ${cx - r * 0.1} ${cy - r * 0.6}`} fill="none" stroke="#ffffff" strokeWidth={r * 0.07} strokeLinecap="round" opacity={0.85 * glass} />
      </svg>
    </AbsoluteFill>
  );
};
