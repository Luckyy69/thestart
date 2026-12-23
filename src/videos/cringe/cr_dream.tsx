// OWNER: overlays. THE SOFT DREAM FRAME round his imagination (362 - 429): a bank of round pale clouds along all four edges, one calm outline; it breathes slowly, opens at the cut and never touches a face, the number or the words.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { hash2, smooth } from "./story";
const PTS = (() => { const L: [number, number, number][] = []; const push = (x: number, y: number, i: number) => L.push([x, y, 62 + 42 * hash2(i, 3)]); let i = 0; for (let x = -10; x <= 1090; x += 92) { push(x, -22, i++); push(x, 1942, i++); } for (let y = 60; y <= 1870; y += 92) { push(-34, y, i++); push(1114, y, i++); } return L; })();
export const Dream: React.FC = () => {
  const f = useCurrentFrame(); if (f < 362 || f >= 429) return null; const k = 1.5 - 0.5 * smooth((f - 361) / 9), r = (i: number, q: number) => q * k * (1 + 0.05 * Math.sin(f * 0.09 + i * 1.7));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        {PTS.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={r(i, q) + 9} fill="#8a4ad0" />)}
        {PTS.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={r(i, q)} fill="#e0b8ff" />)}
        {PTS.map(([x, y, q], i) => <circle key={i} cx={x + (x < 540 ? -14 : 14)} cy={y - 14} r={r(i, q) * 0.72} fill="#fbeaff" />)}
      </svg>
    </AbsoluteFill>
  );
};
