// OWNER: agent b (overlays). Two screen overlays (wired by the lead in Tongue.tsx under the labels):
//   THE GONE FLASH (story flashAt.gone, 185-202, "and it's GONE"): a soft COOL grey-blue VIGNETTE that floods in from the frame edges (a radial
//     gradient, the centre stays clear, never black, never a full-frame fill); it fades out by 202.
//   THE POP FLASH (story flashAt.pop, 557-572, "it POPS right back"): a warm golden EDGE GLOW (the same radial vignette, warm + brighter),
//     fading by 572.
// LEAD PLACEHOLDER: agent b tunes the colours + falloff.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { flashAt, FPS } from "./story";

export const ScreenFx: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const { gone, pop } = flashAt(t);
  if (gone <= 0.001 && pop <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {gone > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 78% 62% at 50% 47%, rgba(60,70,110,0) 56%, rgba(60,72,120,${0.32 * gone}) 82%, rgba(40,48,90,${0.55 * gone}) 100%)` }} />
      ) : null}
      {pop > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 64% at 50% 45%, rgba(255,214,120,0) 58%, rgba(255,206,100,${0.3 * pop}) 84%, rgba(255,180,70,${0.5 * pop}) 100%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};
