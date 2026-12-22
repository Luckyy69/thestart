// OWNER: agent b (overlays). THE FLASH (story FLASHES / flashK): a soft WARM bloom of max 4 frames that spreads from the flash lamp and always leaves the faces readable; never a white frame.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FLASHES, flashK, shotAt } from "./story";
import { camB, ndc } from "./fx_cam";
export const Flash: React.FC = () => {
  const f = useCurrentFrame(), k = flashK(f); if (k <= 0) return null;
  const q = FLASHES.find((x) => f >= x.f && f < x.f + 4)!, n = ndc(camB(shotAt(f).id, f), q.at), seen = n[2] > 0.3 && Math.abs(n[0]) < 1.2 && Math.abs(n[1]) < 1.2;
  // the lamp is in the picture (87): the bloom spreads from it. WE are the camera (757): warm light pours in from above the heads and lifts the colours; the faces keep their contrast
  const x = seen ? 50 + 50 * n[0] : 50, y = seen ? 50 - 50 * n[1] : -4, s = seen ? 1 : 1.25;
  return <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ mixBlendMode: "soft-light", background: `rgba(255,226,160,${Math.min(0.9, k * 1.3)})` }} />
    <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(circle at ${x}% ${y}%, rgba(255,240,205,${k * s}) 0%, rgba(255,212,140,${k * 0.66 * s}) 24%, rgba(255,160,100,${k * 0.2}) 48%, rgba(255,140,110,0) 78%)` }} />
  </AbsoluteFill>;
};
