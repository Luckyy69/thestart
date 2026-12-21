// OWNER: agent b (overlays). The screen-side EDGE EFFECTS (wired by the lead in Rainsmell.tsx under the labels):
//   THE SPLASH FLASH (story glowAt.flash, 473-486: the giant drop lands in the zoom bubble ON "smack"): a quick soft cool-WHITE glow flooding
//     in from the frame edges (a radial gradient, light enough never to grey the dark soil in the corners; the centre clear: NEVER a dark frame, never over a face); out by 486.
//   THE GOLD GLOW (story glowAt.gold, 634-652, "better than a shark"): a soft GOLD edge glow (the same shape, warmer + slower).
// (lightfx adds the matching world-side additive edge glow.) The watermark corner (top-left) stays clear of anything opaque.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { glowAt, FPS } from "./story";

export const ScreenFx: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const G = glowAt(t);
  if (G.flash <= 0.001 && G.gold <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {G.flash > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 92% 70% at 50% 40%, rgba(190,232,255,0) 62%, rgba(190,232,255,${0.14 * G.flash}) 86%, rgba(214,240,255,${0.24 * G.flash}) 100%)` }} />
      ) : null}
      {G.gold > 0.001 ? (
        <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(ellipse 80% 64% at 50% 47%, rgba(255,190,60,0) 56%, rgba(255,190,60,${0.42 * G.gold}) 84%, rgba(255,175,50,${0.66 * G.gold}) 100%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};
