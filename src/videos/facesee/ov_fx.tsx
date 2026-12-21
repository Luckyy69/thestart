// OWNER: agent b (overlays). The screen-side EDGE EFFECTS (wired by the lead in Facesee.tsx under the labels):
//   THE FACE FLASH (story glowAt.flash, 283-296: "FACE!" as the four detect rings beep): a quick soft mint-WHITE glow flooding in from the
//     frame edges (a radial gradient; the centre clear: NEVER a dark frame, never over a face); out by 296.
//   THE GOLD GLOW (story glowAt.gold, 544-560, "GUYS!"): a soft GOLD edge glow (the same shape, warmer + slower).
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
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 92% 70% at 50% 40%, rgba(200,255,220,0) 62%, rgba(200,255,220,${0.14 * G.flash}) 86%, rgba(226,255,236,${0.24 * G.flash}) 100%)` }} />
      ) : null}
      {G.gold > 0.001 ? (
        <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(ellipse 80% 64% at 50% 47%, rgba(255,190,60,0) 56%, rgba(255,190,60,${0.42 * G.gold}) 84%, rgba(255,175,50,${0.66 * G.gold}) 100%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};
