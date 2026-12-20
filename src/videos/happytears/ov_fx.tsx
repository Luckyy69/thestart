// OWNER: agent b (overlays). The screen-side EDGE GLOWS (wired by the lead in Happytears.tsx under the labels):
//   THE TOO-BIG FLASH (story glowAt.flash, 396-414, "too big"): a soft warm PINK glow flooding in from the frame edges (a radial gradient, the
//     centre stays clear, never a full-frame fill, never dark) + a faint warm tint; out by 414.
//   THE BRAKES PULSE (story glowAt.bonk, 577-588, "brakes"): a soft cool-BLUE edge pulse (the same shape, cooler + quicker).
// (lightfx adds the matching world-side additive edge glow; nothing here may darken the frame.)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { glowAt, FPS } from "./story";

export const ScreenFx: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const G = glowAt(t);
  if (G.flash <= 0.001 && G.bonk <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {G.flash > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 78% 62% at 50% 47%, rgba(255,138,176,0) 56%, rgba(255,138,176,${0.32 * G.flash}) 82%, rgba(255,110,160,${0.55 * G.flash}) 100%)` }} />
      ) : null}
      {G.bonk > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 64% at 50% 47%, rgba(122,168,255,0) 58%, rgba(122,168,255,${0.3 * G.bonk}) 84%, rgba(96,140,255,${0.5 * G.bonk}) 100%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};
