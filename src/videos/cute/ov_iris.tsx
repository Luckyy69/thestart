// OWNER: lead. THE DIVE through BEAN's forehead (342-356 in, 584-597 out): soft coloured round discs grow from the middle, cover the frame ON the cut, and open again as a round hole. Never black,
// never a flat single colour: coral, gold, rose, plum rings. Story irisAt.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { irisAt, HOOK_BOTTOM } from "./story";
const RING = ["#6a2467", "#ff6f5e", "#ffc23a", "#ff9ab8", "#fff0d8"];
export const Iris: React.FC = () => {
  const f = useCurrentFrame(), { cover, open } = irisAt(f); if (cover <= 0 || open >= 1) return null; void HOOK_BOTTOM;
  const R = 1180, back = f >= 584, C = back ? [...RING].reverse() : RING, cx = 540, cy = 940;
  return (
    <AbsoluteFill><svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <defs><mask id="cuIris"><rect width={1080} height={1920} fill="#fff" /><circle cx={cx} cy={cy} r={R * open} fill="#000" /></mask></defs>
      <g mask={open > 0 ? "url(#cuIris)" : undefined}>{C.map((c, i) => <circle key={i} cx={cx} cy={cy} r={Math.max(0, open > 0 ? R * (1 - 0.0 * i) * (i === 0 ? 1 : Math.min(1, open + 0.42 - 0.1 * i)) : R * cover * (1 - 0.17 * i))} fill={c} />)}</g>
    </svg></AbsoluteFill>
  );
};
