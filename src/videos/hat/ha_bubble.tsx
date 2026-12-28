// OWNER: overlays. THE COMMENT BUBBLE (story bubbleAt; BUBBLE_SCR): one calm flat board, WHAT DO YOU SEE NOW? and the round chevron, on the calm band over the last laugh; no spoken question.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bubbleAt, ovOp, HA_PAL, BUBBLE_SCR, BEAT, FPS } from "./story";
const P = HA_PAL;
export const Bubble: React.FC = () => {
  const f = useCurrentFrame(), k = bubbleAt(f / FPS); if (k <= 0.001) return null; const bob = 7 * Math.abs(Math.sin(((f - BEAT.bubble) / 10.9) * Math.PI));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(${BUBBLE_SCR[0] * 1080} ${BUBBLE_SCR[1] * 1920}) scale(${k})`} opacity={ovOp(k)}>
          <rect x={-395} y={-48} width={790} height={118} rx={30} fill={P.bubbleInk} opacity={0.25} />
          <rect x={-395} y={-44} width={790} height={104} rx={28} fill="#ff7a4a" stroke={P.bubbleRim} strokeWidth={10} />
          <rect x={-395} y={-58} width={790} height={104} rx={28} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={10} />
          <text x={-52} y={18} textAnchor="middle" fontFamily="'Inter Display', 'Inter', Arial, sans-serif" fontWeight={900} fontSize={52} letterSpacing={-1.2} fill={P.bubbleInk}>WHAT DO YOU SEE NOW?</text>
          <g transform={`translate(322 ${-6 + bob})`}><circle r={38} fill={P.chevron} stroke={P.chevronInk} strokeWidth={8} /><path d="M-15 -6 L0 10 L15 -6" fill="none" stroke={P.chevronInk} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
