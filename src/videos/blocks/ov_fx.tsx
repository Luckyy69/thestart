// OWNER: agent b (overlays). THE EDGE GLOW (story glowAt.gold): a soft gold glow from the frame edges on every row pop (strongest 549), the centre clear. Never a dark
// frame, never over a face. The watermark corner stays clear of anything opaque.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { glowAt, FPS } from "./story";
export const ScreenFx: React.FC = () => {
  const G = glowAt(useCurrentFrame() / FPS);
  // the big pop: ONE soft warm lift of the whole frame, two frames long (549-550), lighter over the middle where PAL's face is
  const f = useCurrentFrame(), lift = f === 549 ? 0.85 : f === 550 ? 0.6 : f === 551 ? 0.2 : 0;
  if (G.gold <= 0.001 && !lift) return null;
  const edge = <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", background: `radial-gradient(ellipse 84% 66% at 50% 47%, rgba(255,190,60,0) 56%, rgba(255,190,60,${0.36 * G.gold}) 84%, rgba(255,175,50,${0.6 * G.gold}) 100%)` }} />;
  // (overlay, not screen: it warms + brightens but keeps the contrast and the ink)
  return <>{edge}{lift ? <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", background: `radial-gradient(ellipse 100% 80% at 50% 50%, rgba(255,226,150,${0.55 * lift}) 0%, rgba(255,204,90,${lift}) 75%)` }} /> : null}</>;
};
