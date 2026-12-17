// OWNER: agent b (overlays). THE "x100" STAMP (shot 2: story stampAt; global frame; wired by the lead in Mosquito.tsx). The spec (lead):
//   - "x100" in a chunky red rubber-STAMP style (stampRed fill / stampInk letters, a bold double rim, a slight tilt, an ink-speckle texture)
//     at STAMP_SCR (centre x, y, cap height >= 6 % of the frame height) above the two round windows (the pile vs the lonely sleeve); slams in
//     282-288 (scale 1.35 -> 0.96 -> 1.02 -> 1), SETTLED exactly 1 from 288 (ON "hundred" 289), held to 340, shrinking away 340-346. Never
//     over a face (DOC's), never in the watermark corner, clear of THE TALLY BOARD's lamps if possible (cam pass). (fx: a soft dust puff.)
// BUILT (agent b): a red plate with a bold ink rim + a cream inner rim, "X100" in cream with an ink edge, a deterministic rubber-stamp
// speckle (tiny round gaps punched through the plate + the letters, never in the letter cores enough to break a glyph) + three faint worn
// streaks; settled + static from 288.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { stampAt, MQ_PAL, STAMP_SCR, FPS } from "./story";
import { OW, OH, fsForCap, textW, snap, placeBox, Word, hs } from "./ov_kit";

const TXT = "X100", ROT = -5, INK = "#241726";
export const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  const k = snap(stampAt(f / FPS)), P = MQ_PAL;
  if (k <= 0.001) return null;
  const cap = STAMP_SCR[2] * OH, tw = textW(TXT, fsForCap(cap)), bw = tw + cap * 0.85, bh = cap * 1.55, r = cap * 0.3;
  const p = placeBox(STAMP_SCR[0] * OW, STAMP_SCR[1] * OH, bw / 2 + 20, bh / 2 + 20);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <mask id="mqStampWear" maskUnits="userSpaceOnUse" x={-bw} y={-bh} width={bw * 2} height={bh * 2}>
            <rect x={-bw} y={-bh} width={bw * 2} height={bh * 2} fill="white" />
            {Array.from({ length: 70 }, (_, i) => (
              <circle key={i} cx={(hs(i, 1) - 0.5) * bw * 0.98} cy={(hs(i, 2) - 0.5) * bh * 0.96} r={1.5 + 3.5 * hs(i, 3) ** 2} fill="black" opacity={0.55 + 0.45 * hs(i, 4)} />
            ))}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={(hs(i, 7) - 0.62) * bw * 0.8} y={(hs(i, 8) - 0.5) * bh * 0.7} width={bw * (0.12 + 0.12 * hs(i, 9))} height={3} rx={1.5} fill="black" opacity={0.35} transform={`rotate(${-8 + 16 * hs(i, 10)})`} />
            ))}
          </mask>
        </defs>
        <g transform={`translate(${p.x} ${p.y}) rotate(${ROT}) scale(${k})`}>
          <rect x={-bw / 2 + 10} y={-bh / 2 + 14} width={bw} height={bh} rx={r} fill={INK} opacity={0.32} />
          <g mask="url(#mqStampWear)">
            <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={r} fill={P.stampRed} stroke={INK} strokeWidth={12} />
            <rect x={-bw / 2 + 18} y={-bh / 2 + 18} width={bw - 36} height={bh - 36} rx={r * 0.7} fill="none" stroke={P.stampInk} strokeWidth={8} />
            <rect x={-bw / 2 + 30} y={-bh / 2 + 30} width={bw - 60} height={bh - 60} rx={r * 0.55} fill="none" stroke={P.stampInk} strokeWidth={3} opacity={0.7} />
            <Word s={TXT} x={-tw / 2} y={0} cap={cap} fill={P.stampInk} stroke={INK} sw={cap * 0.07} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
