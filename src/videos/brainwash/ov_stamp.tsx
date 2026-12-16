// OWNER: agent b (overlays). THE "PILES UP" STAMP (shot 4: story trashAt.stamp; global frame; wired by the lead in Brainwash.tsx). The spec
// (lead):
//   - Two words "PILES UP" (one line, or "PILES" / "UP" stacked) in a chunky red rubber-STAMP style (stampRed fill / stampInk letters, a bold
//     rim, a slight tilt, a little ink-speckle texture) at STAMP_SCR (centre x, y, cap height >= 6 % of the frame height), above the trash pile;
//     slams in 556-562 (scale 1.35 -> 1), SETTLED exactly 1 from 562 (ON "piles" 563), held to 590, shrinking away 590-596 (under the fog
//     wipe's start). Never over a face (BEAN sitting up, Brainy in the head door), never in the watermark corner.
// BUILT (agent b): the brainfuel stamp re-fit: "PILES" / "UP" stacked at cap STAMP_SCR[2] (>= 6 %), a red rounded plate with an ink rim, a
//   white inner rule, a seeded ink-speckle mask, a soft drop; -5 deg tilt; clamped inside the frame and below 0.135 H; the slam overshoot
//   is damped (1.35 -> 1.09 visual); values within 1e-3 of 1 snap to exactly 1 (settled 562-590).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { trashAt, BW_PAL, STAMP_SCR, FPS } from "./story";
import { OV_FONT, fsForCap, textW, hs, clamp } from "./ov_kit";

const W = 1080, H = 1920, M = 24, ROT = -5;
export const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  const k0 = trashAt(f / FPS).stamp, k = Math.abs(k0 - 1) < 1e-3 ? 1 : k0, P = BW_PAL;
  if (k <= 0.001) return null;
  const red = P.stampRed;
  let cap = STAMP_SCR[2] * H;
  const fit = 820 / textW("UP", fsForCap(cap));
  if (fit < 1) cap = Math.max(0.06 * H, cap * fit);
  const fs = fsForCap(cap), w1 = textW("PILES", fs), w2 = textW("UP", fs);
  const bw = Math.max(w1, w2) + cap * 0.9, gap = cap * 0.42, bh = cap * 2 + gap + cap * 0.9;
  // rotated half-extents (for the frame + watermark clamps)
  const rr = (Math.abs(ROT) * Math.PI) / 180, ex = (bw / 2) * Math.cos(rr) + (bh / 2) * Math.sin(rr), ey = (bw / 2) * Math.sin(rr) + (bh / 2) * Math.cos(rr);
  const cx = clamp(STAMP_SCR[0] * W, M + ex, W - M - ex), cy = Math.max(STAMP_SCR[1] * H, 0.135 * H + ey);
  const vis = k > 1 ? 1 + 0.25 * (k - 1) : k;
  const specks = Array.from({ length: 70 }, (_, i) => ({ x: (hs(i, 1) - 0.5) * bw, y: (hs(i, 2) - 0.5) * bh, r: 2 + 6 * hs(i, 3) * hs(i, 3) }));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <mask id="bwStampSpeck" maskUnits="userSpaceOnUse" x={-bw} y={-bh} width={bw * 2} height={bh * 2}>
            <rect x={-bw} y={-bh} width={bw * 2} height={bh * 2} fill="white" />
            {specks.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="black" opacity={0.55} />)}
          </mask>
        </defs>
        <g transform={`translate(${cx} ${cy}) rotate(${ROT}) scale(${vis})`}>
          <rect x={-bw / 2 + 10} y={-bh / 2 + 14} width={bw} height={bh} rx={cap * 0.32} fill="#241726" opacity={0.35} />
          <g mask="url(#bwStampSpeck)">
            <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={cap * 0.32} fill={red} stroke="#241726" strokeWidth={12} />
            <rect x={-bw / 2 + 18} y={-bh / 2 + 18} width={bw - 36} height={bh - 36} rx={cap * 0.22} fill="none" stroke={P.stampInk} strokeWidth={7} />
            <text x={0} y={-gap / 2} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={P.stampInk}>PILES</text>
            <text x={0} y={gap / 2 + cap} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={P.stampInk}>UP</text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
