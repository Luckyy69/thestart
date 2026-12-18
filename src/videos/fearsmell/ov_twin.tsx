// OWNER: agent b (overlays). THE TWIN CARD (story twinAt; shot 3; TWIN_SCR; wired by the lead in Fearsmell.tsx over the labels): a cream
// rounded card (twinBg, ink rim twinRim) with TWO round portraits side by side: PAL's cute scared face ("MOVIE WATCHER") = BEAN's cute scared
// face ("SNIFFER"), a big yellow "=" disc (twinEq) between them; each portrait = a simple flat SVG head (skin, the hair: PAL's ginger curls /
// BEAN's messy brown hair + his red nose), BIG ROUND WIDE eyes (white + dark pupil + shine), raised brows, a tiny closed "o" mouth, one
// light-blue forehead sweat drop. Plates under each portrait (twinInk, caps >= 6 % of the frame where it fits; the two words on two
// lines when needed). SETTLED exactly 1 from 406 (ON "face" 407), held to 438, out 438-444. Never over BEAN's face (cam pass frames C3close
// with room below his chin), never in the caption band.
// LEAD PLACEHOLDER: agent b BUILDS + tunes the portraits and the plates.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { twinAt, FS_PAL, TWIN_SCR, FPS } from "./story";
import { OW, OH, OM, MIN_CAP, fitLine, snap, Word, solve, facesOver, CAP_BAND, rectC } from "./ov_kit";

const P = FS_PAL;
const INK_W = 10;
// THE CARD = a vertical "equation" (every plate word >= 6 % of the frame height cannot sit side by side in a 1080-wide frame):
//   [PAL's scared face]  MOVIE / WATCHER
//          (=)
//   [BEAN's scared face] SNIFFER
const CAP = MIN_CAP + 1.5, R = 108, PAD = 30, GX = 30, LG = 0.3 * CAP, RG = 24;
const TEXT_MAX = OW - 2 * OM - 2 * PAD - 2 * R - GX - INK_W;
const SX = Math.min(...["MOVIE", "WATCHER", "SNIFFER"].map((s) => fitLine(s, CAP, TEXT_MAX).sx));
const TW = Math.max(...["MOVIE", "WATCHER", "SNIFFER"].map((s) => fitLine(s, CAP, TEXT_MAX).w * (SX / fitLine(s, CAP, TEXT_MAX).sx)));
const ROW1 = Math.max(2 * R, 2 * CAP + LG), ROW2 = Math.max(2 * R, CAP);
export const TWIN_W = PAD + 2 * R + GX + TW + PAD, TWIN_H = PAD + ROW1 + RG + ROW2 + PAD;
/** the card's settled centre (px @1080 x 1920): wanted at TWIN_SCR, clear of every face over its window + the caption band */
export const twinPos = () => solve("twin", TWIN_SCR[0] * OW, TWIN_SCR[1] * OH, TWIN_W / 2 + 6, TWIN_H / 2 + 6, [...facesOver(400, 444), CAP_BAND], { minY: 0.42 * OH, w: [...facesOver(400, 444).map(() => 40), 1] });
/** the card's box (px): "SCARED FACE" keeps clear of it */
export const twinBox = () => { const p = twinPos(); return rectC(p.x, p.y, TWIN_W / 2 + 6, TWIN_H / 2 + 6); };

/** one round cute SCARED portrait (centre 0, 0; radius r): BIG ROUND WIDE eyes (white + small dark pupil + shine), high raised brows, a tiny
 *  closed dark "o" mouth, a light-blue forehead sweat drop */
const Face: React.FC<{ r: number; who: "pal" | "bean" }> = ({ r, who }) => {
  const hair = who === "pal" ? P.palHair : "#6a3a24", hairDk = who === "pal" ? P.palHairDk : "#3e2014";
  return (
    <g>
      <circle r={r} fill={who === "pal" ? "#d8f4e8" : "#ffe2d6"} stroke={P.twinRim} strokeWidth={INK_W} />
      <defs><clipPath id={`twc_${who}`}><circle r={r - INK_W / 2} /></clipPath></defs>
      <g clipPath={`url(#twc_${who})`}>
        {/* the shirt at the bottom (PAL mint, BEAN coral with his roll collar) */}
        <ellipse cx={0} cy={r * 1.02} rx={r * 0.8} ry={r * 0.36} fill={who === "pal" ? P.palShirt : P.shirt} stroke={P.twinRim} strokeWidth={5} />
        {who === "bean" ? <ellipse cx={0} cy={r * 0.74} rx={r * 0.34} ry={r * 0.1} fill={P.collar} stroke={P.twinRim} strokeWidth={4} /> : null}
        <ellipse cx={0} cy={r * 0.02} rx={r * 0.62} ry={r * 0.66} fill="#ffd9bd" stroke={P.twinRim} strokeWidth={5} />
        {who === "pal"
          ? Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.02 + (0.96 * i) / 8); return <circle key={i} cx={Math.cos(a) * r * 0.6} cy={Math.sin(a) * r * 0.58 - r * 0.06} r={r * 0.17} fill={hair} stroke={hairDk} strokeWidth={4} />; })
          : <path d={`M${-r * 0.66} ${-r * 0.12} Q${-r * 0.7} ${-r * 0.74} 0 ${-r * 0.7} Q${r * 0.7} ${-r * 0.74} ${r * 0.66} ${-r * 0.12} L${r * 0.4} ${-r * 0.36} L${r * 0.2} ${-r * 0.24} L0 ${-r * 0.38} L${-r * 0.22} ${-r * 0.26} L${-r * 0.42} ${-r * 0.36} Z`} fill={hair} stroke={P.twinRim} strokeWidth={5} strokeLinejoin="round" />}
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * r * 0.25} ${r * 0.02})`}>
            <path d={`M${-r * 0.13} ${-r * 0.27} Q0 ${-r * 0.37} ${r * 0.13} ${-r * 0.27}`} fill="none" stroke={P.twinRim} strokeWidth={6} strokeLinecap="round" />
            <circle r={r * 0.17} fill={P.eyeWhite} stroke={P.twinRim} strokeWidth={5} />
            <circle r={r * 0.065} fill={P.pupil} />
            <circle cx={-r * 0.03} cy={-r * 0.035} r={r * 0.025} fill={P.shine} />
          </g>
        ))}
        {[-1, 1].map((sd) => <ellipse key={"c" + sd} cx={sd * r * 0.4} cy={r * 0.26} rx={r * 0.1} ry={r * 0.06} fill={P.cheek} opacity={0.75} />)}
        {who === "bean"
          ? <ellipse cx={0} cy={r * 0.2} rx={r * 0.11} ry={r * 0.085} fill="#e8303a" stroke={P.twinRim} strokeWidth={4} />
          : <ellipse cx={0} cy={r * 0.2} rx={r * 0.06} ry={r * 0.045} fill="#f0a888" />}
        <ellipse cx={0} cy={r * 0.42} rx={r * 0.065} ry={r * 0.085} fill={P.oMouth} stroke={P.twinRim} strokeWidth={3} />
        <path d={`M${r * 0.36} ${-r * 0.52} q${r * 0.07} ${r * 0.12} 0 ${r * 0.17} q${-r * 0.07} ${-r * 0.05} 0 ${-r * 0.17} Z`} fill={P.sweat} stroke={P.twinRim} strokeWidth={3} />
      </g>
    </g>
  );
};
export const Twin: React.FC = () => {
  const f = useCurrentFrame();
  const k = twinAt(f / FPS).card;
  if (k <= 0.001) return null;
  const p = twinPos(), x0 = -TWIN_W / 2, y0 = -TWIN_H / 2;
  const fx = x0 + PAD + R, tx = x0 + PAD + 2 * R + GX;
  const y1 = y0 + PAD + ROW1 / 2, y2 = y0 + PAD + ROW1 + RG + ROW2 / 2;
  const eqY = (y1 + R + y2 - R) / 2, eqR = 44;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(${p.x} ${p.y}) scale(${snap(k)})`}>
          <rect x={x0 + 9} y={y0 + 13} width={TWIN_W} height={TWIN_H} rx={46} fill={P.twinRim} opacity={0.3} />
          <rect x={x0} y={y0} width={TWIN_W} height={TWIN_H} rx={46} fill={P.twinBg} stroke={P.twinRim} strokeWidth={INK_W} />
          <g transform={`translate(${fx} ${y1})`}><Face r={R} who="pal" /></g>
          <g transform={`translate(${fx} ${y2})`}><Face r={R} who="bean" /></g>
          <circle cx={fx} cy={eqY} r={eqR} fill={P.twinEq} stroke={P.twinRim} strokeWidth={INK_W - 2} />
          {[-1, 1].map((sd) => <rect key={sd} x={fx - eqR * 0.5} y={eqY + sd * eqR * 0.22 - eqR * 0.09} width={eqR} height={eqR * 0.18} rx={eqR * 0.09} fill={P.twinInk} />)}
          <Word s="MOVIE" x={tx} y={y1 - (CAP + LG) / 2} cap={CAP} fill={P.twinInk} sx={SX} />
          <Word s="WATCHER" x={tx} y={y1 + (CAP + LG) / 2} cap={CAP} fill={P.twinInk} sx={SX} />
          <Word s="SNIFFER" x={tx} y={y2} cap={CAP} fill={P.twinInk} sx={SX} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
