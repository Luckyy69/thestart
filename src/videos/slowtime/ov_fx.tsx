// OWNER: agent b (overlays). The screen-side EDGE EFFECTS (wired by the lead in Slowtime.tsx under the labels):
//   THE SLOW-MO VIGNETTE (story slowmoAt.vig: the hook (loop-wrapped, snaps off 44-47) + shot 2 168-229, off at THE DUCK 229-231): a soft
//     ROUND cool-blue vignette from the frame edges (a radial gradient, the centre clear, max ~0.35 alpha at the very corners: NEVER a dark
//     frame, never over a face) + a faint soft round dreamy glow ring; the world desaturates under it (world.ts: slowmoAt.desat).
//   THE BONK FLASH (story glowAt.flash, 241-252): a quick soft warm-WHITE glow flooding in from the frame edges; out by 252.
//   THE GOLD GLOW (story glowAt.gold, 639-655, mind blown on "longer"): a soft GOLD edge glow (the same shape, warmer + slower).
// (lightfx adds the matching world-side additive edge glow.) The watermark corner (top-left) stays clear of anything opaque.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { glowAt, slowmoAt, FPS } from "./story";

export const ScreenFx: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const G = glowAt(t), S = slowmoAt(t);
  if (G.flash <= 0.001 && G.gold <= 0.001 && S.vig <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {S.vig > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 76% 60% at 50% 50%, rgba(26,42,74,0) 58%, rgba(26,42,74,${0.18 * S.vig}) 82%, rgba(26,42,74,${0.34 * S.vig}) 100%)` }} />
      ) : null}
      {G.flash > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 78% 62% at 50% 47%, rgba(255,246,226,0) 56%, rgba(255,246,226,${0.32 * G.flash}) 82%, rgba(255,236,200,${0.55 * G.flash}) 100%)` }} />
      ) : null}
      {G.gold > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 64% at 50% 47%, rgba(255,207,90,0) 58%, rgba(255,207,90,${0.3 * G.gold}) 84%, rgba(255,190,60,${0.5 * G.gold}) 100%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};
