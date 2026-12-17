// OWNER: agent b (overlays). THE "x30" STAMP (shot 1: story stampAt; global frame; wired by the lead in Laugh.tsx). The spec (lead):
//   - "x30" in a chunky red rubber-STAMP style (stampRed fill / stampInk letters, a bold double rim, a slight tilt, an ink-speckle texture)
//     at STAMP_SCR (centre x, y, cap height >= 6 % of the frame height) over the friends' side, under their HA pile (never over a face, never
//     over BEAN's tiny "ha"); slams in 62-68 (scale 1.35 -> 0.96 -> 1.02 -> 1), SETTLED exactly 1 from 68 (ON "thirty" 69), held to 130,
//     shrinking away 130-136. Never in the watermark corner or the hook band (it lands while the hook text is still easing out 62-75: keep it
//     BELOW HOOK_CLEAR_Y). (fx: a soft dust puff + HA letters jumping.)
// BUILT (agent b): STAMP_SCR is the WISH; the stamp is placed ONCE for its whole window (62-136) clear of every face (incl. room beside
// BEAN's head for his tiny "ha"), the caption band and the hook band (ov_kit solve): static + settled on "thirty".
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { stampAt, LG_PAL, STAMP_SCR, FPS, HOOK_CLEAR_Y } from "./story";
import { OW, OH, fsForCap, textW, snap, Word, hs, solve, facesOver, faceOf, CAP_BAND, rectC } from "./ov_kit";

const TXT = "x30", ROT = -5, INK = "#241726";
export const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  const k = snap(stampAt(f / FPS)), P = LG_PAL;
  if (k <= 0.001) return null;
  const cap = STAMP_SCR[2] * OH, tw = textW(TXT, fsForCap(cap)), bw = tw + cap * 0.85, bh = cap * 1.55, r = cap * 0.3;
  const [bx, by, br] = faceOf("bean", 62, 136);
  const obs = [...facesOver(62, 136), rectC(bx, by, br * 3.2, br * 1.8), CAP_BAND];
  const p = solve("x30", STAMP_SCR[0] * OW, STAMP_SCR[1] * OH, bw / 2 + 22, bh / 2 + 22, obs, { minY: HOOK_CLEAR_Y * OH + 6, xw: 1.2 });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <mask id="lgStampWear" maskUnits="userSpaceOnUse" x={-bw} y={-bh} width={bw * 2} height={bh * 2}>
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
          <g mask="url(#lgStampWear)">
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
