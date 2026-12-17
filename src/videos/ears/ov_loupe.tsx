// OWNER: agent b (overlays). THE LOUPE (story loupeAt; global frame 332-388; wired by the lead in Ears.tsx UNDER the wipe, the hook text, the
// captions and the watermark). The spec (lead):
//   - A round MAGNIFIER insert (LOUPE_SCR: centre + radius as a fraction of the frame WIDTH) beside the doctor's ruler in C2ruler, never over a
//     face: a chunky dark rim (loupeRim) with a soft cream glow edge + a short stubby handle-free tab (NO stick handle), inside a cream field
//     (loupeBg) with the ruler's edge ZOOMED: big yellow ruler band (ruler) + its ink tick marks (tick), zooming in (loupeAt.zoom); then ONE
//     tiny gap between two adjacent fine ticks is HIGHLIGHTED (loupeAt.gap): two small ink arrow-heads pointing at it + a soft yellow glow =
//     "a fifth of a millimetre". NO numbers in the loupe (the "0.2 mm" label is ov_labels').
//   - Pops 332-338, SETTLED exactly 1 from 338 (before "fifth" 339), held to 382, out 382-388. Deterministic, no blur on the settled frames.
// BUILD (agent b): a drop shadow + a soft cream glow ring, the cream field, the ruler band (yellow, darker lower edge) with mm ticks (every
//   5th longer) + 4 fine ticks between each pair (= fifths of a millimetre) whose spacing grows with the zoom (mm pitch 90 -> 330 px); the
//   highlighted fifth sits ON the loupe centre: a soft white-gold glow + two ink arrow-heads (above + below) pointing INTO it (no numbers).
//   A curved glass glint top-left; the chunky rim with an ink outer line + a lighter inner ring; a short stubby round tab at the lower right
//   (no handle). Scale about the centre (loupeAt.on).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loupeAt, EA_PAL, LOUPE_SCR, FPS } from "./story";

const W = 1080, H = 1920;
export const Loupe: React.FC = () => {
  const f = useCurrentFrame(), L = loupeAt(f / FPS), P = EA_PAL;
  if (L.on <= 0.001) return null;
  const r = LOUPE_SCR[2] * W;
  const mm = 90 + 240 * L.zoom, fine = mm / 5;
  const bandTop = -r * 0.18, bandBot = r * 0.62;
  // fine tick k at x = (k - 0.5) * fine: the highlighted fifth = between k = 0 and k = 1 = [-fine / 2, fine / 2]; mm ticks at k % 5 == 3
  const ticks: React.ReactNode[] = [];
  const kMin = Math.floor(-r / fine) - 1, kMax = Math.ceil(r / fine) + 2;
  for (let k = kMin; k <= kMax; k++) {
    const x = (k - 0.5) * fine, m5 = (((k - 3) % 5) + 5) % 5, isMm = m5 === 0, isFive = isMm && ((((k - 3) / 5) % 5) + 5) % 5 === 0;
    const len = isFive ? r * 0.5 : isMm ? r * 0.36 : r * 0.2;
    ticks.push(<line key={k} x1={x} y1={bandTop} x2={x} y2={bandTop + len} stroke={P.tick} strokeWidth={isMm ? 9 : 6} strokeLinecap="round" />);
  }
  const g = L.gap, ah = Math.max(26, Math.min(44, fine * 0.7)), fineLen = r * 0.2;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <clipPath id="eaLoupeClip"><circle cx={0} cy={0} r={r} /></clipPath>
          <filter id="eaLoupeSoft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={12} /></filter>
          <linearGradient id="eaLoupeBand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe46a" /><stop offset="0.75" stopColor={P.ruler} /><stop offset="1" stopColor={P.rulerDk} />
          </linearGradient>
          <radialGradient id="eaLoupeGap" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fffbe8" stopOpacity={1} /><stop offset="1" stopColor="#fff2a8" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={`translate(${LOUPE_SCR[0] * W} ${LOUPE_SCR[1] * H}) scale(${f < 360 ? L.on : 1})`} opacity={f < 360 ? 1 : L.on}>
          <circle cx={10} cy={16} r={r + 16} fill={P.ink} opacity={0.3} />
          <circle cx={0} cy={0} r={r + 22} fill="none" stroke={P.loupeBg} strokeWidth={26} opacity={0.75} filter="url(#eaLoupeSoft)" />
          {/* the stubby tab (no handle) */}
          <g transform={`rotate(40) translate(${r + 10} 0)`}>
            <rect x={-26} y={-40} width={64} height={80} rx={30} fill={P.loupeRim} stroke={P.ink} strokeWidth={8} />
            <rect x={-6} y={-24} width={30} height={14} rx={7} fill="#ffffff" opacity={0.25} />
          </g>
          <circle cx={0} cy={0} r={r} fill={P.loupeBg} />
          <g clipPath="url(#eaLoupeClip)">
            <rect x={-r - 4} y={bandTop} width={2 * r + 8} height={bandBot - bandTop} fill="url(#eaLoupeBand)" />
            {g > 0.01 ? (
              <g opacity={g}>
                <rect x={-fine * 1.2} y={bandTop - r * 0.14} width={fine * 2.4} height={r * 0.6} fill="url(#eaLoupeGap)" />
                <rect x={-fine / 2 + 5} y={bandTop + 2} width={fine - 10} height={fineLen} rx={6} fill="#fffbe8" />
              </g>
            ) : null}
            <line x1={-r} y1={bandTop} x2={r} y2={bandTop} stroke={P.tick} strokeWidth={8} />
            {ticks}
            {g > 0.01 ? (
              <g opacity={g} transform={`translate(0 ${-(1 - g) * 18})`}>
                <path d={`M${-ah * 0.75} ${bandTop - ah * 1.4} L${ah * 0.75} ${bandTop - ah * 1.4} L0 ${bandTop - ah * 0.2} Z`} fill={P.tick} stroke={P.tick} strokeWidth={6} strokeLinejoin="round" />
                <path d={`M${-ah * 0.75} ${bandTop + fineLen + ah * 1.4} L${ah * 0.75} ${bandTop + fineLen + ah * 1.4} L0 ${bandTop + fineLen + ah * 0.2} Z`} fill={P.tick} stroke={P.tick} strokeWidth={6} strokeLinejoin="round" />
              </g>
            ) : null}
            <path d={`M${-r * 0.72} ${-r * 0.28} A${r * 0.78} ${r * 0.78} 0 0 1 ${-r * 0.22} ${-r * 0.74}`} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={18} strokeLinecap="round" />
          </g>
          <circle cx={0} cy={0} r={r} fill="none" stroke={P.loupeRim} strokeWidth={30} />
          <circle cx={0} cy={0} r={r + 15} fill="none" stroke={P.ink} strokeWidth={7} />
          <circle cx={0} cy={0} r={r - 15} fill="none" stroke="#7a7a90" strokeWidth={5} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
