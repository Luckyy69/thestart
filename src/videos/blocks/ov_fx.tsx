// OWNER: agent b (overlays). THE EDGE GLOW (story glowAt.gold): a soft gold glow from the frame edges on every row pop (strongest 549), the centre clear. Never a dark
// frame, never over a face. The watermark corner stays clear of anything opaque.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { glowAt, FPS } from "./story";
export const ScreenFx: React.FC = () => {
  const G = glowAt(useCurrentFrame() / FPS);
  if (G.gold <= 0.001) return null;
  return <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen", background: `radial-gradient(ellipse 84% 66% at 50% 47%, rgba(255,190,60,0) 56%, rgba(255,190,60,${0.36 * G.gold}) 84%, rgba(255,175,50,${0.6 * G.gold}) 100%)` }} />;
};
