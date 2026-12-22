// OWNER: lead. THE DIVE into BEAN's head (343-352) and the way out (584-593): ONE chunky six-pointed SNOW STAR, deep violet with a gold edge and small gold sparkles. It grows and turns out of his brow;
// a second star of the same shape opens inside it and simply goes on growing and turning over the cut: before it, night violet; after it, the next place. Story irisAt.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { irisAt, poseAt, BEAT, FPS } from "./story";
import { camB, ndc } from "./fx_cam";
const VIO = "#34186b", VIO2 = "#4a2690", GOLD = "#ffc23a", INK = "#241726";
/** the star: six broad rounded points (R = to a tip) */
const star = (cx: number, cy: number, R: number, a: number) => { let d = ""; for (let i = 0; i < 180; i++) { const t = (i / 180) * Math.PI * 2, r = R * (0.83 + 0.17 * Math.cos(6 * t)), b = t + (a * Math.PI) / 180; d += `${i ? "L" : "M"}${(cx + r * Math.cos(b)).toFixed(1)} ${(cy + r * Math.sin(b)).toFixed(1)}`; } return d + "Z"; };
const spark = (x: number, y: number, r: number) => `M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z`;
export const Iris: React.FC = () => {
  const f = useCurrentFrame(), q = irisAt(f); if (!q) return null;
  const g = f - (q.back ? BEAT.out : BEAT.room), k = Math.min(1, Math.max(0, (g + 6) / 3)); let c0 = [540, 1000];
  if (!q.back) { const o = poseAt("bean", Math.min(f, BEAT.room - 1) / FPS), n = ndc(camB(3, Math.min(f, BEAT.room - 1)), [o.p[0] + 0.04 * o.turn, 1.44, o.p[2]]); c0 = [540 + 540 * n[0], 960 - 960 * n[1]]; }
  const cx = c0[0] + (540 - c0[0]) * k, cy = c0[1] + (980 - c0[1]) * k, hole = g >= 0;
  // sparkles: they fly outward round the inner star, turning with it
  const sp = g >= -5 ? Array.from({ length: 12 }, (_, i) => { const a = ((i * 30 + 15 + q.a * 0.6) * Math.PI) / 180, base = q.I > 0 ? q.I : q.R * 0.42, r = base * 1.12 + 90 + 70 * (i % 3) + 26 * (g + 6), z = (i % 3 === 0 ? 34 : i % 3 === 1 ? 22 : 15) * (0.8 + 0.2 * Math.sin(i * 2 + f)); return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, z, on: (q.R > 2000 || r + z < q.R * 0.6) && !(cx + Math.cos(a) * r < 540 && cy + Math.sin(a) * r < 330) }; }) : [];
  return (
    <AbsoluteFill><svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <path d={star(cx, cy, q.R, q.a) + (hole ? star(cx, cy, q.I, q.a) : "")} fillRule="evenodd" fill={VIO} />
      {q.R < 3000 ? <><path d={star(cx, cy, q.R, q.a)} fill="none" stroke={INK} strokeWidth={34} strokeLinejoin="round" /><path d={star(cx, cy, q.R, q.a)} fill="none" stroke={GOLD} strokeWidth={22} strokeLinejoin="round" /></> : null}
      {q.I > 0 ? <><path d={star(cx, cy, q.I, q.a)} fill={hole ? "none" : VIO2} stroke={INK} strokeWidth={42} strokeLinejoin="round" /><path d={star(cx, cy, q.I, q.a)} fill="none" stroke={GOLD} strokeWidth={28} strokeLinejoin="round" /></> : null}
      {sp.filter((p) => p.on).map((p, i) => <path key={i} d={spark(p.x, p.y, p.z)} fill={i % 2 ? "#ffe9a8" : GOLD} />)}
    </svg></AbsoluteFill>
  );
};
