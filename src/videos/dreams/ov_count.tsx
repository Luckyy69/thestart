// OWNER: agent b (overlays). THE COUNTER (shot 1, 135-230: story dreamCountAt; global frame; wired by the lead in Dreams.tsx UNDER the insert,
// the wipe, the hook text, the captions and the watermark). The spec (lead):
//   - A round cream BADGE (DM_PAL.countBg, a chunky golden rim countRim, ink edge) at COUNT_SCR (x, y fractions; r = fraction of the frame
//     WIDTH) carrying ONE big chunky number (countInk, a rounded heavy font, >= 6 % of the frame height = >= 115 px @1920): "4" from 135
//     (scale settles ON "Four" 141), "5" from 154 (PUNCH settled ON "five" 160), "6" from 172 (settled ON "six" 178); a small sleepy moon
//     glyph tucked on the badge's rim (no text); a warm glow behind it ON "night" 200-212 (glow); fading 222-230 (fade). Off from 230.
//   - Never over BEAN's face or the bubbles; never in the watermark corner (top-left).
//   - Deterministic; pixel sizes specified at 1080 x 1920 and scaled; nothing pops on one frame (the digit swaps under the punch).
// BUILT (agent b): the digit's cap height ~1.2 r (~180 px @1920 = 9.4 % with COUNT_SCR r 0.14); each new digit rolls in over 3 frames right
// after its swap (154 / 172: the old digit shrinks + fades, the new one grows in) and is SETTLED (scale 1, no motion) from 157 / 175, so ON
// "five" 160 / "six" 178 the badge's punch (story k) is already back to 1; a ring of 4 little sparkles flicks out on each landing (141 / 160 /
// 178, 8 frames); a drop shadow + an ink double rim; the moon has two tiny stars. The glow ON "night" is a warm halo.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { dreamCountAt, DM_PAL, COUNT_SCR } from "./story";

const W = 1080, H = 1920;
const FONT = "'Inter Display', 'Inter', 'Arial Black', 'DejaVu Sans', sans-serif";
const cl = (x: number) => Math.max(0, Math.min(1, x));
const star4 = (r: number) => `M0 ${-r} Q${r * 0.18} ${-r * 0.18} ${r} 0 Q${r * 0.18} ${r * 0.18} 0 ${r} Q${-r * 0.18} ${r * 0.18} ${-r} 0 Q${-r * 0.18} ${-r * 0.18} 0 ${-r} Z`;
const SWAPS = [154, 172];
const LANDS = [141, 160, 178];

export const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const C = dreamCountAt(f / 30);
  if (!C.n || C.k <= 0.001) return null;
  const cx = COUNT_SCR[0] * W, cy = COUNT_SCR[1] * H, r = COUNT_SCR[2] * W, P = DM_PAL, ink = P.ink;
  const op = 1 - C.fade;
  // the digits: the new one rolls in over 3 frames after its swap; the old one shrinks out
  const digits: { n: number; s: number; a: number }[] = [];
  const sw = SWAPS.find((a) => f >= a && f < a + 3);
  if (sw !== undefined) { const u = (f - sw + 1) / 4; digits.push({ n: C.n - 1, s: 1 - 0.45 * u, a: 1 - u }, { n: C.n, s: 0.55 + 0.45 * u, a: u }); }
  else digits.push({ n: C.n, s: 1, a: 1 });
  const fs = r * 1.65, capY = fs * 0.36;
  const land = LANDS.map((a) => (f >= a - 1 && f < a + 7 ? (f - a + 1) / 8 : -1)).find((u) => u >= 0) ?? -1;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: op }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="dmCntGlow"><stop offset="0" stopColor="#fff2b0" stopOpacity="0.95" /><stop offset="0.55" stopColor={P.countRim} stopOpacity="0.5" /><stop offset="1" stopColor={P.countRim} stopOpacity="0" /></radialGradient>
          <radialGradient id="dmCntBg" cx="0.42" cy="0.36" r="0.75"><stop offset="0" stopColor="#fffdf4" /><stop offset="0.75" stopColor={P.countBg} /><stop offset="1" stopColor="#f2dcae" /></radialGradient>
        </defs>
        <g transform={`translate(${cx} ${cy}) scale(${C.k})`}>
          {C.glow > 0.01 ? <circle r={r * (1.55 + 0.2 * C.glow)} fill="url(#dmCntGlow)" opacity={C.glow} /> : null}
          <circle cx={r * 0.06} cy={r * 0.09} r={r * 1.1} fill="#1a1030" opacity={0.28} />
          <circle r={r * 1.1} fill={ink} />
          <circle r={r * 1.03} fill={P.countRim} />
          <circle r={r * 0.99} fill="none" stroke="#fff6c8" strokeWidth={r * 0.035} opacity={0.8} strokeDasharray={`${r * 0.9} ${r * 5}`} transform="rotate(200)" />
          <circle r={r * 0.88} fill={ink} />
          <circle r={r * 0.85} fill="url(#dmCntBg)" />
          {digits.map((d, i) => (
            <g key={i} opacity={d.a} transform={`scale(${d.s})`}>
              <text x={0} y={capY} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={P.countInk} stroke={P.countInk} strokeWidth={fs * 0.02} strokeLinejoin="round">{d.n}</text>
            </g>
          ))}
          {/* the sleepy moon tucked on the rim (top-right) + two tiny stars */}
          <g transform={`translate(${r * 0.8} ${-r * 0.8}) rotate(-20)`}>
            <path d={`M ${-r * 0.02} ${-r * 0.3} A ${r * 0.3} ${r * 0.3} 0 1 0 ${r * 0.26} ${r * 0.16} A ${r * 0.24} ${r * 0.24} 0 1 1 ${-r * 0.02} ${-r * 0.3} Z`} fill="#ffe46a" stroke={ink} strokeWidth={r * 0.05} strokeLinejoin="round" />
            <path d={`M ${-r * 0.13} ${r * 0.0} q ${r * 0.05} ${r * 0.05} ${r * 0.1} 0`} fill="none" stroke={ink} strokeWidth={r * 0.035} strokeLinecap="round" />
          </g>
          <path d={star4(r * 0.09)} transform={`translate(${r * 1.2} ${-r * 0.25})`} fill="#fff6c8" stroke={ink} strokeWidth={r * 0.025} />
          <path d={star4(r * 0.06)} transform={`translate(${r * 0.35} ${-r * 1.18})`} fill="#fff6c8" stroke={ink} strokeWidth={r * 0.02} />
          {land >= 0 ? [0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2 + Math.PI / 4, d = r * (1.2 + 0.35 * land), s = r * 0.13 * (1 - land) * cl(land * 4);
            return s > 0.5 ? <path key={i} d={star4(s)} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d})`} fill="#ffffff" stroke={ink} strokeWidth={r * 0.02} /> : null;
          }) : null}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
