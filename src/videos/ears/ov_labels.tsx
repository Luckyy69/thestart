// OWNER: agent b (overlays). THE LABELS (story labelsAt; global frame; wired by the lead in Ears.tsx UNDER the loupe, the wipe, the hook text,
// the captions and the watermark). The spec (lead):
//   - THE LONGER TAPE (labelsAt.longer 24-58, TAPE_SCR): a short FLAT yellow measuring-tape strip (tape / tapeDk, ink ticks along both edges,
//     a little metal-free cream end tab) running from BEAN's ear (its tab pinned at his ear's screen spot, cam pass) outward screen-right,
//     "LONGER" printed big on it (tapeInk). A FLAT STRIP (never a tube, never curling like a worm), level or a slight tilt, never over a face.
//     Settled exactly 1 from 30 (on "longer" 31).
//   - "0.2 mm" + "a year" (labelsAt.mm 332-386, MM_SCR): a chunky cream rounded plate (labelBg, ink labelInk): "0.2 mm" big (the cap = MM_SCR[2])
//     + "a year" smaller under it. Settled from 338 (on "fifth" 339 .. "year" 366).
//   - "+1 cm" (labelsAt.cm 452-500, CM_SCR): a chunky yellow word (labelAccent fill, ink rim) beside grandpa's ear + the ear ruler. Settled from
//     458 (on "whole" 460 .. "longer" 481).
//   - "GRAVITY" (labelsAt.gravity 563-632, GRAVITY_SCR): a big chunky cream word with an ink rim + a soft ROUNDED DOWN ARROW under it (a fat
//     chevron arrow, labelAccent), above grandpa's head. Settled from 569 (on "gravity" 571).
//   - Cap heights >= 6 % of the frame height (the SCR [2]); never in the watermark corner, never over a face, never in the hook band 0-75.
// BUILD (agent b): every word sized by its CAP height (ov_kit fsForCap) and measured (ov_kit textW); every label's box is clamped inside the
//   frame (24 px margins) and pushed BELOW the watermark corner (x < 430, y < 256 at 1080 x 1920) when it would touch it. Scales are about
//   each label's own anchor (labelsAt pops); SETTLED values are exactly 1, no rotation change, no blur.
//   THE LONGER TAPE: TAPE_SCR = the strip's CENTRE; its cream end tab on the LEFT end (= at his ear: the cam pass puts TAPE_SCR so the tab
//     lands on the ear: tab centre x = TAPE_SCR x - TAPE_LEN / 2); a -3 deg tilt; ink ticks along both long edges (long every 5th: no
//     numbers); "LONGER" (cap TAPE_SCR[2]) on a clean band right of the tab; a soft drop shadow; it grows OUT of the ear (scale about the tab).
//   "0.2 mm" / "a year": one cream plate (ink rim + drop shadow), "0.2 mm" in ink (cap MM_SCR[2]) over a yellow highlight swash, "a year"
//     under it (cap >= 6 % too). Scale about its centre.
//   "+1 cm": the chunky yellow word with a thick ink rim + a drop shadow. Scale about its centre.
//   "GRAVITY": the chunky cream word (ink rim + drop) + a fat rounded yellow down chevron under it. Scale about the word's centre.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, EA_PAL, TAPE_SCR, MM_SCR, CM_SCR, GRAVITY_SCR, FPS } from "./story";
import { OV_FONT, fsForCap, textW, clamp } from "./ov_kit";

const W = 1080, H = 1920, M = 24;
const P = EA_PAL;
const INK = P.labelInk;
/** the watermark corner (1080 x 1920 units): nothing of ours may touch it */
const WM = { x1: 430, y1: 256 };

/** clamp a box (centre cx, cy; size w x h) inside the frame + below the watermark corner; returns the new centre */
const place = (cx: number, cy: number, w: number, h: number): [number, number] => {
  const x = clamp(cx, M + w / 2, W - M - w / 2);
  let y = clamp(cy, M + h / 2, H - M - h / 2);
  if (x - w / 2 < WM.x1 && y - h / 2 < WM.y1) y = WM.y1 + h / 2;
  return [x, y];
};

/** a chunky word centred on (0, 0) by its cap height: a soft drop, an ink rim, the fill */
const Chunky: React.FC<{ text: string; cap: number; fill: string; rim?: number }> = ({ text, cap, fill, rim = 0.18 }) => {
  const fs = fsForCap(cap), by = cap / 2;
  const t = (dx: number, dy: number, f: string, sw: number, op = 1) => (
    <text x={dx} y={by + dy} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={f} stroke={INK} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round" opacity={op}>{text}</text>
  );
  return <g>{t(cap * 0.04, cap * 0.09, INK, cap * rim, 0.45)}{t(0, 0, fill, cap * rim)}</g>;
};
/** a plain word (no rim) centred on (0, 0) by its cap height */
const Plain: React.FC<{ text: string; cap: number; fill: string }> = ({ text, cap, fill }) => (
  <text x={0} y={cap / 2} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fsForCap(cap)} fill={fill}>{text}</text>
);

/** THE LONGER TAPE, drawn with its tab end's centre at (0, 0), running to +x (len x h) */
const Tape: React.FC<{ len: number; h: number; cap: number; tab: number }> = ({ len, h, cap, tab }) => {
  const ticks: React.ReactNode[] = [];
  const step = h * 0.22, x0 = tab + step * 0.6;
  for (let k = 0, x = x0; x < len - step * 0.4; k++, x += step) {
    const L = k % 5 === 0 ? h * 0.2 : h * 0.11;
    ticks.push(<line key={`t${k}`} x1={x} y1={-h / 2 + 5} x2={x} y2={-h / 2 + 5 + L} stroke={P.tapeInk} strokeWidth={5} strokeLinecap="round" />);
    ticks.push(<line key={`b${k}`} x1={x} y1={h / 2 - 5} x2={x} y2={h / 2 - 5 - L} stroke={P.tapeInk} strokeWidth={5} strokeLinecap="round" />);
  }
  const tw = textW("LONGER", fsForCap(cap)), textCx = tab + (len - tab) / 2;
  return (
    <g>
      <rect x={6} y={-h / 2 + 12} width={len} height={h} rx={h * 0.16} fill={INK} opacity={0.3} />
      <rect x={0} y={-h / 2} width={len} height={h} rx={h * 0.16} fill={P.tape} stroke={INK} strokeWidth={9} />
      <rect x={10} y={-h / 2 + 8} width={len - 20} height={h * 0.12} rx={h * 0.06} fill="#ffffff" opacity={0.28} />
      {ticks}
      <rect x={textCx - tw / 2 - cap * 0.22} y={-cap * 0.78} width={tw + cap * 0.44} height={cap * 1.56} rx={cap * 0.3} fill={P.tape} />
      {/* the cream end tab (at the ear) */}
      <rect x={-tab * 0.25} y={-h * 0.62} width={tab * 1.15} height={h * 1.24} rx={tab * 0.4} fill={P.labelBg} stroke={INK} strokeWidth={9} />
      <circle cx={tab * 0.32} cy={0} r={h * 0.11} fill={P.tapeDk} stroke={INK} strokeWidth={5} />
      <g transform={`translate(${textCx} 0)`}><Plain text="LONGER" cap={cap} fill={P.tapeInk} /></g>
    </g>
  );
};

/** THE LONGER TAPE's geometry (1080 x 1920 units): strip length + height + tab width; export for the cam pass (tab = the ear spot) */
export const tapeGeom = () => {
  const cap = TAPE_SCR[2] * H, h = cap * 1.85, tab = h * 0.55, len = tab + textW("LONGER", fsForCap(cap)) + cap * 1.3;
  return { cap, h, tab, len };
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame(), L = labelsAt(f / FPS);
  if (L.longer <= 0.001 && L.mm <= 0.001 && L.cm <= 0.001 && L.gravity <= 0.001) return null;
  // ---- THE LONGER TAPE ----
  const T = tapeGeom();
  const [tcx, tcy] = place(TAPE_SCR[0] * W, TAPE_SCR[1] * H, T.len + 20, T.h * 1.3);
  const tabX = tcx - T.len / 2 + 10, tabY = tcy;
  // ---- "0.2 mm" / "a year" ----
  const capM = MM_SCR[2] * H, capY = Math.max(0.06 * H, capM * 0.8);
  const twM = textW("0.2 mm", fsForCap(capM));
  const mmW = Math.max(twM, textW("a year", fsForCap(capY))) + capM * 1.5;
  const gapM = capM * 0.6, mmH = capM + capY + gapM + capM * 1.1;
  const [mx, my] = place(MM_SCR[0] * W, MM_SCR[1] * H, mmW + 12, mmH + 14);
  const y1 = -mmH / 2 + capM * 0.55 + capM / 2, y2 = y1 + capM / 2 + gapM + capY / 2;
  // ---- "+1 cm" ----
  const capC = CM_SCR[2] * H, cmW = textW("+1 cm", fsForCap(capC)) + capC * 0.4;
  const [cx, cy] = place(CM_SCR[0] * W, CM_SCR[1] * H, cmW, capC * 1.9);
  // ---- "GRAVITY" ----
  const capG = GRAVITY_SCR[2] * H, gW = textW("GRAVITY", fsForCap(capG)) + capG * 0.4, arH = capG * 0.95, arW = capG * 1.25;
  const gH = capG + capG * 0.35 + arH;
  const [gx, gy0] = place(GRAVITY_SCR[0] * W, GRAVITY_SCR[1] * H + (gH - capG) / 2, gW, gH + capG * 0.3);
  const gy = gy0 - (gH - capG) / 2; // the word's centre
  const arTop = capG / 2 + capG * 0.35, chev = `M${-arW / 2} 0 L0 ${arH * 0.62} L${arW / 2} 0`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {L.longer > 0.001 ? (
          <g transform={`translate(${tabX} ${tabY}) rotate(-3) scale(${L.longer})`}><Tape len={T.len} h={T.h} cap={T.cap} tab={T.tab} /></g>
        ) : null}
        {L.mm > 0.001 ? (
          <g transform={`translate(${mx} ${my}) scale(${L.mm})`}>
            <rect x={-mmW / 2 + 8} y={-mmH / 2 + 12} width={mmW} height={mmH} rx={capM * 0.45} fill={INK} opacity={0.3} />
            <rect x={-mmW / 2} y={-mmH / 2} width={mmW} height={mmH} rx={capM * 0.45} fill={P.labelBg} stroke={INK} strokeWidth={10} />
            <rect x={-twM / 2 - capM * 0.18} y={y1 - capM * 0.05} width={twM + capM * 0.36} height={capM * 0.7} rx={capM * 0.3} fill={P.labelAccent} />
            <g transform={`translate(0 ${y1})`}><Plain text="0.2 mm" cap={capM} fill={INK} /></g>
            <g transform={`translate(0 ${y2})`}><Plain text="a year" cap={capY} fill={INK} /></g>
          </g>
        ) : null}
        {L.cm > 0.001 ? (
          <g transform={`translate(${cx} ${cy}) scale(${L.cm})`}><Chunky text="+1 cm" cap={capC} fill={P.labelAccent} /></g>
        ) : null}
        {L.gravity > 0.001 ? (
          <g transform={`translate(${gx} ${gy}) scale(${L.gravity})`}>
            <Chunky text="GRAVITY" cap={capG} fill={P.labelBg} />
            <g transform={`translate(0 ${arTop})`}>
              <path d={chev} fill="none" stroke={INK} strokeOpacity={0.45} strokeWidth={capG * 0.5} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${capG * 0.04} ${capG * 0.09})`} />
              <path d={chev} fill="none" stroke={INK} strokeWidth={capG * 0.5} strokeLinecap="round" strokeLinejoin="round" />
              <path d={chev} fill="none" stroke={P.labelAccent} strokeWidth={capG * 0.32} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
