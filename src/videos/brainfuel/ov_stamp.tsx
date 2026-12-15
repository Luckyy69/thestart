// OWNER: agent b (overlays). THE "NEVER UNPLUGS" STAMP (shot 3 meme: story freezeAt.stamp; global frame; wired by the lead in
// Brainfuel.tsx). The spec (lead):
//   - Two words "NEVER UNPLUGS" (one line, or two stacked) in a chunky red rubber-STAMP style (stampRed fill / stampInk letters, a bold rim,
//     a slight tilt, a little ink-speckle texture) at STAMP_SCR (centre x, y, cap height >= 6 % of the frame height); slams in 650-656
//     (scale 1.35 -> 1), SETTLED exactly 1 from 656 (ON "never" 657), held to 690, shrinking away 690-696. Never over a face, never over the
//     battery icon, never in the watermark corner.
// BUILD (agent b): TWO stacked lines "NEVER" / "UNPLUGS" (one line would need ~1450 px at a 6 % cap). The cap is STAMP_SCR[2] unless the
//   width binds (UNPLUGS fits 820 px; never below 6 %). The block is clamped inside the frame and BELOW the watermark band (its rotated top
//   >= 0.135 H), so its centre may sit a little lower than STAMP_SCR y (reported to the lead). The slam's overshoot is softened on screen
//   (1 + 0.25 x (k - 1): max 1.09) so the slam never crosses a frame edge; SETTLED = exactly 1. A double rim (dark outer, cream inner line),
//   deterministic ink speckles knocked out of the red (a mask), a soft drop shadow.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { freezeAt, EN_PAL, STAMP_SCR, FPS } from "./story";
import { OV_FONT, fsForCap, textW, hs, clamp } from "./ov_kit";

const W = 1080, H = 1920, M = 24, ROT = -5;
export const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  const k = freezeAt(f / FPS).stamp, P = EN_PAL;
  if (k <= 0.001) return null;
  const red = (P as { stampRed?: string }).stampRed ?? "#e8303a";
  let cap = STAMP_SCR[2] * H;
  const fit = 820 / textW("UNPLUGS", fsForCap(cap));
  if (fit < 1) cap = Math.max(0.06 * H, cap * fit);
  const fs = fsForCap(cap), w1 = textW("NEVER", fs), w2 = textW("UNPLUGS", fs);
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
          <mask id="enStampSpeck" maskUnits="userSpaceOnUse" x={-bw} y={-bh} width={bw * 2} height={bh * 2}>
            <rect x={-bw} y={-bh} width={bw * 2} height={bh * 2} fill="white" />
            {specks.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="black" opacity={0.55} />)}
          </mask>
        </defs>
        <g transform={`translate(${cx} ${cy}) rotate(${ROT}) scale(${vis})`}>
          <rect x={-bw / 2 + 10} y={-bh / 2 + 14} width={bw} height={bh} rx={cap * 0.32} fill="#241726" opacity={0.35} />
          <g mask="url(#enStampSpeck)">
            <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={cap * 0.32} fill={red} stroke="#241726" strokeWidth={12} />
            <rect x={-bw / 2 + 18} y={-bh / 2 + 18} width={bw - 36} height={bh - 36} rx={cap * 0.22} fill="none" stroke={P.stampInk} strokeWidth={7} />
            <text x={0} y={-gap / 2} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={P.stampInk}>NEVER</text>
            <text x={0} y={gap / 2 + cap} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={P.stampInk}>UNPLUGS</text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
