// OWNER: agent b (overlays). THE LABELS (story labelsAt; global frame; wired by the lead in Brainwash.tsx UNDER the wipes, the hook text, the
// captions and the watermark). The spec (lead):
//   - "JUNK" (labelsAt.junk, JUNK_SCR; shot 2): a chunky cream tag-label (labelBg, ink labelInk, a yellow rim labelRim) with a short soft
//     pointer toward the drifting junk; SETTLED exactly 1 from 165, readable ON "junk" 166, held to 196, out 196-202.
//   - "+60%" (labelsAt.pct, PCT_SCR; shot 3): a big chunky "+60%" (pctBg aqua fill, pctInk ink rim) above the widened gaps, with two little
//     soft "<- ->" arrows either side (the gap widening); SETTLED exactly 1 from 375, held to 414, out 414-420.
//   - Cap heights >= 6 % of the frame height (the SCR [2]); never in the watermark corner, never over a face, never in the hook band 0-75.
//     Scales about each label's own centre; SETTLED values are exactly 1, no rotation change, no blur.
// BUILT (agent b): every word is sized by its CAP height (ov_kit fsForCap) and measured (ov_kit textW). "JUNK" = a cream luggage TAG (a
//   rounded card, a yellow inner rim, a punched round eyelet at its left end, an ink outline + a soft drop) tilted -4 deg, the word at
//   JUNK_SCR[2] cap, a short rounded POINTER from its lower-left corner toward the junk (down-left: the arch / tub). "+60%" = the chunky
//   aqua word (ink rim + drop) flanked by two chunky rounded arrows pointing OUT (aqua, ink rim): the arrows shrink to fit 1032 px. Both are
//   clamped inside the frame (24 px margins) and below the watermark band; scale values within 1e-3 of 1 snap to exactly 1.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, BW_PAL, JUNK_SCR, PCT_SCR, FPS } from "./story";
import { OV_FONT, fsForCap, textW, clamp } from "./ov_kit";

const W = 1080, H = 1920, M = 24, TOP = 0.135 * H;
const snap = (k: number) => (Math.abs(k - 1) < 1e-3 ? 1 : k);

/** a chunky word: ink rim + a soft drop, centred on (0, 0) by its cap height */
const Chunky: React.FC<{ text: string; cap: number; fill: string; ink: string }> = ({ text, cap, fill, ink }) => {
  const fs = fsForCap(cap), by = cap / 2;
  const t = (dy: number, f: string, sw: number) => (
    <text x={0} y={by + dy} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={f} stroke={ink} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round">{text}</text>
  );
  return <g>{t(cap * 0.08, ink, cap * 0.22)}{t(0, fill, cap * 0.17)}</g>;
};
/** a chunky rounded arrow pointing +x (length L, half-thickness h), centred on 0 */
const arrow = (L: number, h: number) => {
  const hw = h * 1.05, sh = h * 0.42, x0 = -L / 2, xh = L / 2 - hw * 0.95;
  return `M${x0 + sh} ${-sh} L${xh} ${-sh} L${xh} ${-hw} L${L / 2} 0 L${xh} ${hw} L${xh} ${sh} L${x0 + sh} ${sh} A${sh} ${sh} 0 0 1 ${x0 + sh} ${-sh} Z`;
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS), P = BW_PAL;
  const jk = snap(L.junk), pk = snap(L.pct);
  if (jk <= 0.001 && pk <= 0.001) return null;
  // ---- "JUNK" tag ----
  const jcap = JUNK_SCR[2] * H, jfs = fsForCap(jcap), jtw = textW("JUNK", jfs);
  const eye = jcap * 0.62, tw = jtw + jcap * 0.9 + eye, th = jcap * 1.75, jr = -4;
  const rr = (Math.abs(jr) * Math.PI) / 180, jex = (tw / 2) * Math.cos(rr) + (th / 2) * Math.sin(rr) + 10, jey = (tw / 2) * Math.sin(rr) + (th / 2) * Math.cos(rr) + 60;
  const jx = clamp(JUNK_SCR[0] * W, M + jex, W - M - jex), jy = clamp(JUNK_SCR[1] * H, TOP + jey, H - M - jey);
  const tx0 = -tw / 2, ty0 = -th / 2, txc = tx0 + eye + (tw - eye) / 2 - jcap * 0.1;
  const ptr = `M${tx0 + 46} ${th / 2 - 6} Q${tx0 + 20} ${th / 2 + 40} ${tx0 - 26} ${th / 2 + 70} Q${tx0 + 46} ${th / 2 + 52} ${tx0 + 104} ${th / 2 - 6} Z`;
  // ---- "+60%" ----
  const pcap = PCT_SCR[2] * H, pfs = fsForCap(pcap), ptw = textW("+60%", pfs) + pcap * 0.25;
  const gapA = pcap * 0.16;
  let aL = pcap * 0.95;
  const avail = W - 2 * M - ptw - 2 * gapA;
  if (2 * aL > avail) aL = Math.max(pcap * 0.45, avail / 2);
  const ah = Math.min(pcap * 0.3, aL * 0.36), tot = ptw + 2 * (gapA + aL);
  const px = clamp(PCT_SCR[0] * W, M + tot / 2, W - M - tot / 2), py = Math.max(PCT_SCR[1] * H, TOP + pcap * 0.75);
  const ax = ptw / 2 + gapA + aL / 2;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {jk > 0.001 ? (
          <g transform={`translate(${jx} ${jy}) scale(${jk}) rotate(${jr})`}>
            <rect x={tx0 + 9} y={ty0 + 13} width={tw} height={th} rx={th * 0.24} fill={P.labelInk} opacity={0.32} />
            <path d={ptr} fill={P.labelBg} stroke={P.labelInk} strokeWidth={10} strokeLinejoin="round" />
            <rect x={tx0} y={ty0} width={tw} height={th} rx={th * 0.24} fill={P.labelBg} stroke={P.labelInk} strokeWidth={11} />
            <rect x={tx0 + 16} y={ty0 + 16} width={tw - 32} height={th - 32} rx={th * 0.17} fill="none" stroke={P.labelRim} strokeWidth={9} />
            <circle cx={tx0 + eye * 0.62} cy={0} r={eye * 0.24} fill={P.labelRim} stroke={P.labelInk} strokeWidth={7} />
            <circle cx={tx0 + eye * 0.62} cy={0} r={eye * 0.1} fill={P.labelInk} />
            <text x={txc} y={jcap / 2} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={jfs} fill={P.labelInk}>JUNK</text>
          </g>
        ) : null}
        {pk > 0.001 ? (
          <g transform={`translate(${px} ${py}) scale(${pk})`}>
            {[-1, 1].map((s) => (
              <g key={s} transform={`translate(${s * ax} ${pcap * 0.04}) scale(${s} 1)`}>
                <path d={arrow(aL, ah)} transform="translate(0 9)" fill={P.pctInk} opacity={0.9} />
                <path d={arrow(aL, ah)} fill={P.pctBg} stroke={P.pctInk} strokeWidth={pcap * 0.11} strokeLinejoin="round" paintOrder="stroke" />
              </g>
            ))}
            <Chunky text="+60%" cap={pcap} fill={P.pctBg} ink={P.pctInk} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
