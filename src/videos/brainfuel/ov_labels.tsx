// OWNER: agent b (overlays). THE LABELS (story labelsAt; global frame; wired by the lead in Brainfuel.tsx UNDER the wipe, the hook text,
// the captions and the watermark). The spec (lead):
//   - THE BODY GAUGE (labelsAt.gauge 20-62, GAUGE_SCR): a cream rounded card (gaugeCard, ink gaugeInk) with a cute chunky gingerbread-style
//     PERSON OUTLINE (round head, short arms out at shoulder height, no hands detail) labelled "BODY", and a tiny yellow "2%" chip (chip /
//     chipInk) on its head. Settled exactly 1 from 26, readable 27-50.
//   - THE "20%" LABEL (labelsAt.pct 100-146, PCT_SCR): a big chunky "20%" (pctBg yellow fill, pctInk ink rim) beside the pie's gap.
//   - THE "+1%" CHIP (labelsAt.plus1 = meterAt.plus1 395-424, PLUS_SCR): a small green lcd-style chip "+1%" (plusBg / plusInk) beside the
//     ENERGY meter.
//   - Cap heights >= 6 % of the frame height (the SCR [2]); never in the watermark corner, never over a face, never in the hook band 0-75.
// BUILD (agent b): every word is sized by its CAP height (ov_kit fsForCap) and measured (ov_kit textW), so nothing overflows its card or the
//   frame. THE BODY GAUGE card is 480 px wide, its centre pulled in from GAUGE_SCR x so the whole card keeps a 24 px frame margin: the "2%"
//   chip (cap = GAUGE_SCR[2], the hero word) sits ON the person's head (a little pointer down to it), the person = a gingerbread silhouette
//   (one merged ink outline, white icing squiggles) whose HEAD is lilac (= the brain), "BODY" underneath (cap >= 6 % unless the card width
//   binds). "20%" + "+1%" are clamped inside the frame (24 px margins). Scales are about each label's own centre (labelsAt pops); SETTLED
//   values are exactly 1, no rotation change, no blur.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, EN_PAL, GAUGE_SCR, PCT_SCR, PLUS_SCR, FPS } from "./story";
import { OV_FONT, fsForCap, textW, clamp } from "./ov_kit";

const W = 1080, H = 1920, M = 24;
const INK = EN_PAL.gaugeInk;

/** a chunky word: ink rim + a soft drop, centred on (x, y) by its cap height */
const Chunky: React.FC<{ text: string; cap: number; fill: string; ink: string; tw?: number }> = ({ text, cap, fill, ink, tw }) => {
  const fs = fsForCap(cap), by = cap / 2;
  const t = (dx: number, dy: number, f: string, sw: number) => (
    <text x={dx} y={by + dy} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={f} stroke={ink} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round"
      {...(tw ? { textLength: tw, lengthAdjust: "spacingAndGlyphs" } : {})}>{text}</text>
  );
  return <g>{t(0, cap * 0.07, ink, cap * 0.2)}{t(0, 0, fill, cap * 0.17)}</g>;
};

/** THE BODY GAUGE card (centred on 0, 0; cw x ch) */
const Gauge: React.FC<{ cw: number; ch: number; chipCap: number; bodyCap: number }> = ({ cw, ch, chipCap, bodyCap }) => {
  const P = EN_PAL;
  // person geometry (card space)
  const hy = -ch / 2 + 300, hr = 56; // head centre / radius
  const sw = 9;
  const shapes = (fill: string | null, stroke: number) => {
    const st = stroke ? { stroke: INK, strokeWidth: stroke, strokeLinejoin: "round" as const } : {};
    const f = fill ?? "none";
    return (
      <g>
        <rect x={-136} y={hy + hr + 2} width={272} height={58} rx={29} fill={fill === null ? f : P.pieCrust} {...st} />
        <rect x={-70} y={hy + hr - 14} width={140} height={150} rx={46} fill={fill === null ? f : P.pieCrust} {...st} />
        <rect x={-66} y={hy + hr + 96} width={58} height={92} rx={29} fill={fill === null ? f : P.pieCrust} {...st} />
        <rect x={8} y={hy + hr + 96} width={58} height={92} rx={29} fill={fill === null ? f : P.pieCrust} {...st} />
        <circle cx={0} cy={hy} r={hr} fill={fill === null ? f : P.gaugeFill} {...st} />
      </g>
    );
  };
  const chipW = textW("2%", fsForCap(chipCap)) + chipCap * 0.9, chipH = chipCap * 1.62, chipY = hy - hr - 26 - chipH / 2;
  const bodyFs = fsForCap(bodyCap), bodyW = textW("BODY", bodyFs);
  return (
    <g>
      <rect x={-cw / 2 + 10} y={-ch / 2 + 14} width={cw} height={ch} rx={48} fill={INK} opacity={0.28} />
      <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} rx={48} fill={P.gaugeCard} stroke={INK} strokeWidth={10} />
      {/* the gingerbread person: one merged ink outline (strokes under, fills over) */}
      {shapes(null, sw * 2)}
      {shapes("x", 0)}
      {/* icing squiggles + buttons + the brain squiggle on the lilac head */}
      <path d={`M-118 ${hy + hr + 31} q8 -12 16 0 t16 0 M86 ${hy + hr + 31} q8 -12 16 0 t16 0 M-52 ${hy + hr + 170} q6 -10 12 0 t12 0 M16 ${hy + hr + 170} q6 -10 12 0 t12 0`} fill="none" stroke="#fff8ec" strokeWidth={7} strokeLinecap="round" />
      <circle cx={0} cy={hy + hr + 26} r={9} fill="#e8403a" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={hy + hr + 62} r={9} fill="#7cc04a" stroke={INK} strokeWidth={4} />
      <path d={`M-30 ${hy - 14} q10 -16 20 0 t20 0 t20 0 M-22 ${hy + 12} q9 -13 18 0 t18 0`} fill="none" stroke={P.brainySq} strokeWidth={7} strokeLinecap="round" />
      {/* the "2%" chip ON the head (a pointer down to it) */}
      <path d={`M-18 ${chipY + chipH / 2 - 4} L0 ${hy - hr + 4} L18 ${chipY + chipH / 2 - 4} Z`} fill={P.chip} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-chipW / 2} y={chipY - chipH / 2} width={chipW} height={chipH} rx={chipH * 0.3} fill={P.chip} stroke={INK} strokeWidth={9} />
      <text x={0} y={chipY + chipCap / 2} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fsForCap(chipCap)} fill={P.chipInk}>2%</text>
      {/* "BODY" */}
      <text x={0} y={ch / 2 - 34} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={bodyFs} fill={INK}
        {...(bodyW > cw - 44 ? { textLength: cw - 44, lengthAdjust: "spacingAndGlyphs" } : {})}>BODY</text>
    </g>
  );
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS), P = EN_PAL;
  // THE "MAX" POP CHIP (on "hard" 383, the dial's MAX: up-left of the dial, clear of Brainy's face + the THINK insert)
  const mxK = f < 383 || f > 404 ? 0 : f < 386 ? [0, 0.7, 1.1, 1][f - 383] : f < 400 ? 1 : 1 - (f - 400) / 4;
  if (L.gauge <= 0.001 && L.pct <= 0.001 && L.plus1 <= 0.001 && mxK <= 0.001) return null;
  const mcap = 0.062 * H, mw = textW("MAX", fsForCap(mcap)) + mcap * 0.9, mh = mcap * 1.62, mx = clamp(0.17 * W, M + mw / 2, W - M - mw / 2), my = 0.355 * H;
  // THE BODY GAUGE
  const chipCap = GAUGE_SCR[2] * H, bodyCap = Math.max(0.06 * H, chipCap * 0.86);
  const cw = 480, ch = 300 + 56 + 2 + 190 + bodyCap + 60;
  // a COMPACT card (drawn at GS): the "2%" chip cap stays >= 6 % after the scale; clear of Brainy's face (lower right, on the sofa)
  const GS = 0.78, gx = clamp(GAUGE_SCR[0] * W, M + (cw * GS) / 2, W - M - (cw * GS) / 2), gy = GAUGE_SCR[1] * H;
  // "20%"
  const pcap = PCT_SCR[2] * H, pw = textW("20%", fsForCap(pcap)) + pcap * 0.3;
  const px = clamp(PCT_SCR[0] * W, M + pw / 2, W - M - pw / 2);
  // "+1%"
  const qcap = PLUS_SCR[2] * H, qw = textW("+1%", fsForCap(qcap)) + qcap * 0.9, qh = qcap * 1.62;
  const qx = clamp(PLUS_SCR[0] * W, M + qw / 2, W - M - qw / 2);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {L.gauge > 0.001 ? <g transform={`translate(${gx} ${gy}) scale(${L.gauge * GS})`}><Gauge cw={cw} ch={ch} chipCap={chipCap} bodyCap={bodyCap} /></g> : null}
        {L.pct > 0.001 ? (
          <g transform={`translate(${px} ${PCT_SCR[1] * H}) scale(${L.pct}) rotate(-4)`}>
            <Chunky text="20%" cap={pcap} fill={P.pctBg} ink={P.pctInk} />
          </g>
        ) : null}
        {mxK > 0.001 ? (
          <g transform={`translate(${mx} ${my}) scale(${mxK}) rotate(-5)`}>
            <rect x={-mw / 2 + 8} y={-mh / 2 + 10} width={mw} height={mh} rx={mh * 0.3} fill={INK} opacity={0.35} />
            <rect x={-mw / 2} y={-mh / 2} width={mw} height={mh} rx={mh * 0.3} fill={P.dialMax} stroke="#7a1018" strokeWidth={10} />
            <text x={0} y={mcap / 2} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fsForCap(mcap)} fill="#fff8ec">MAX</text>
          </g>
        ) : null}
        {L.plus1 > 0.001 ? (
          <g transform={`translate(${qx} ${PLUS_SCR[1] * H}) scale(${L.plus1})`}>
            <rect x={-qw / 2 + 8} y={-qh / 2 + 10} width={qw} height={qh} rx={qh * 0.26} fill={P.plusInk} opacity={0.35} />
            <rect x={-qw / 2} y={-qh / 2} width={qw} height={qh} rx={qh * 0.26} fill={P.plusBg} stroke={P.plusInk} strokeWidth={10} />
            <rect x={-qw / 2 + 14} y={-qh / 2 + 12} width={qw - 28} height={qh * 0.26} rx={qh * 0.12} fill="#ffffff" opacity={0.3} />
            <text x={0} y={qcap / 2} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fsForCap(qcap)} fill={P.plusInk}>+1%</text>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
