// OWNER: agent b (overlays). The screen-side EDGE GLOWS (wired by the lead in Callname.tsx under the labels):
//   THE SNAP FLASH (story glowAt.flash, 330-342, "snaps"): a quick soft warm-WHITE glow flooding in from the frame edges (a radial gradient,
//     the centre stays clear, never a full-frame fill, never dark); out by 342.
//   THE GOLD GLOW (story glowAt.gold, 640-662, "gets through"): a soft GOLD edge glow (the same shape, warmer + slower).
// (lightfx adds the matching world-side additive edge glow; nothing here may darken the frame.)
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
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 78% 62% at 50% 47%, rgba(255,246,226,0) 56%, rgba(255,246,226,${0.32 * G.flash}) 82%, rgba(255,236,200,${0.55 * G.flash}) 100%)` }} />
      ) : null}
      {G.gold > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 64% at 50% 47%, rgba(255,207,90,0) 58%, rgba(255,207,90,${0.3 * G.gold}) 84%, rgba(255,190,60,${0.5 * G.gold}) 100%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};
