// OWNER: agent b (overlays). THE DREAM WIPE (shot 1 -> 2: story wipeAt; global frame; wired by the lead in Dreams.tsx UNDER the hook text,
// the captions and the watermark). The spec (lead):
//   - 234-242 (wipeAt.grow): as the camera pushes into THE PANCAKE BUBBLE, a puffy cloud-edged DREAM IRIS (a ring of overlapping round
//     lilac-cream puffs DM_PAL.wipeA / wipeB, a soft warm inner glow wipeGlow, 5-8 little 4-point sparkles) swells from the bubble's spot
//     (wipeAt.x0 / y0 = story WIPE_SCR) out over the WHOLE frame by 242 (the centre drifting to the frame centre), the puffs slowly swirling.
//   - 242-248 FULL COVER (the HARD CUT to THE DREAM CINEMA happens under it at 245): the puffs keep swirling, never a dead frame.
//   - 248-252 (wipeAt.open): the iris OPENS from the centre (a round hole with a puffy edge growing out past the corners). Nothing from 252.
//   - Deterministic; pixel sizes specified at 1080 x 1920 and scaled; no 1-frame pops; never a black or dark frame (cream / lilac only).
// BUILT (agent b): the cloud = a big core disc + an outer ring of 16 round puffs (each its own size + a slow breathing wobble) + an inner ring
// of 10 smaller puffs, drawn twice: a lilac RIM layer (wipeA, a touch bigger) then the FILL layer (one shared radial gradient wipeGlow ->
// wipeB -> wipeA, so the puffs melt into one cloud with a lilac scalloped edge); a few soft cream swirl arcs drift inside it; 7 cream / gold
// 4-point sparkles twinkle (scale + rotate, staggered) all through 234-252; the opening hole has its own scalloped puff edge (a mask). The
// whole frame is covered from 242 (the core alone reaches past the corners by then).
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { wipeAt, DM_PAL } from "./story";

const W = 1080, H = 1920;
const hs = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const star4 = (r: number) => `M0 ${-r} Q${r * 0.16} ${-r * 0.16} ${r} 0 Q${r * 0.16} ${r * 0.16} 0 ${r} Q${-r * 0.16} ${r * 0.16} ${-r} 0 Q${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`;
const N_OUT = 16, N_IN = 10;

export const DreamWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const D = wipeAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const P = DM_PAL, g = D.grow, o = D.open;
  const cx = (D.x0 + (0.5 - D.x0) * g) * W, cy = (D.y0 + (0.5 - D.y0) * g) * H;
  const R = 50 + 1180 * g;
  const puffs: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < N_OUT; i++) {
    const a = D.spin + (i * Math.PI * 2) / N_OUT + 0.15 * hs(i, 1), br = 1 + 0.05 * Math.sin(f * 0.5 + i * 1.7);
    puffs.push({ x: cx + Math.cos(a) * R * 0.98, y: cy + Math.sin(a) * R * 0.98, r: R * (0.2 + 0.08 * hs(i, 2)) * br });
  }
  for (let i = 0; i < N_IN; i++) {
    const a = -D.spin * 1.3 + (i * Math.PI * 2) / N_IN + 0.3, br = 1 + 0.06 * Math.sin(f * 0.6 + i * 2.3);
    puffs.push({ x: cx + Math.cos(a) * R * 0.72, y: cy + Math.sin(a) * R * 0.72, r: R * (0.24 + 0.06 * hs(i, 3)) * br });
  }
  // the opening hole (248-252): a disc + a scalloped ring of puffs, growing out past the corners
  const hole = 1450 * o, hp = 14;
  const sparkles = Array.from({ length: 7 }, (_, i) => {
    const a = i * 0.9 + D.spin * 1.6 + hs(i, 4), d = R * (0.2 + 0.5 * hs(i, 5)), tw = 0.5 + 0.5 * Math.sin(f * 0.9 + i * 2.1);
    return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, s: (18 + 26 * hs(i, 6)) * (0.5 + 0.5 * tw) * Math.min(1, 0.3 + g * 1.5), rot: f * 4 + i * 30, gold: i % 3 === 0 };
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="dmWipeG" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={R * 1.25}>
            <stop offset="0" stopColor={P.wipeGlow} /><stop offset="0.3" stopColor={P.wipeB} /><stop offset="0.7" stopColor={P.wipeA} /><stop offset="1" stopColor="#d4c2fa" />
          </radialGradient>
          <mask id="dmWipeHole" maskUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}>
            <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="white" />
            {o > 0 ? <circle cx={W / 2} cy={H / 2} r={hole} fill="black" /> : null}
            {o > 0 ? Array.from({ length: hp }, (_, i) => { const a = (i / hp) * Math.PI * 2 - D.spin; return <circle key={i} cx={W / 2 + Math.cos(a) * hole} cy={H / 2 + Math.sin(a) * hole} r={hole * 0.2 + 10} fill="black" />; }) : null}
          </mask>
        </defs>
        <g mask="url(#dmWipeHole)">
          {/* the lilac rim layer */}
          <circle cx={cx} cy={cy} r={R * 1.04} fill={P.wipeA} />
          {puffs.map((p, i) => <circle key={`r${i}`} cx={p.x} cy={p.y} r={p.r + 9} fill="#c8b4f0" />)}
          {/* the fill layer: one shared gradient */}
          <circle cx={cx} cy={cy} r={R} fill="url(#dmWipeG)" />
          {puffs.map((p, i) => <circle key={`f${i}`} cx={p.x} cy={p.y} r={p.r} fill="url(#dmWipeG)" />)}
          {/* soft cream swirl arcs drifting inside */}
          {[0, 1, 2].map((i) => {
            const a = D.spin * 2 + i * 2.1, rr = R * (0.3 + 0.15 * i);
            const x0 = cx + Math.cos(a) * rr, y0 = cy + Math.sin(a) * rr, x1 = cx + Math.cos(a + 1.1) * rr, y1 = cy + Math.sin(a + 1.1) * rr;
            return <path key={`s${i}`} d={`M ${x0} ${y0} A ${rr} ${rr} 0 0 1 ${x1} ${y1}`} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={Math.max(4, R * 0.03)} strokeLinecap="round" />;
          })}
          {sparkles.map((s, i) => (
            <path key={`k${i}`} d={star4(s.s)} transform={`translate(${s.x} ${s.y}) rotate(${s.rot})`} fill={s.gold ? "#ffe680" : "#ffffff"} stroke="#9a84d8" strokeWidth={3} />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
