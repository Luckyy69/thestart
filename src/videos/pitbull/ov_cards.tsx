// OWNER: agent b (overlays). THE PRIZE CARD + THE RACE of "Pitbull" (2D overlays; Pitbull.tsx draws them above the 3D shot, under THE LABELS):
//   THE PRIZE CARD (prizeAt, PRIZE_SCR; shot 2): a shiny GOLDEN card (rounded, a thick ink outline, a golden starburst behind, a cream inner
//     panel, little corner stars) with Pitbull's cartoon PORTRAIT (cast_pb pbPortraitURL, in a round frame) and a red RIBBON BANNER "WIN A
//     VISIT" across its foot (one line, cap >= 6 %); it FLIPS in (a 3/4 turn: its back shows a big heart) 434-444, SETTLED ON "Pitbull." 446,
//     a glossy shine sweeps across it after the key word (447-462), held to 482, out (swell + fade) 482-487.
//   THE RACE (raceAt, RACE_SCR; shot 5): a chunky white leaderboard card (ink outline) up top: FOUR bars, each with a little red HEART riding
//     its tip (NEVER a thumb): three mainland stores (a blue PIN icon; no names, no numbers) + KODIAK (a snowflake icon, a fat red bar with
//     "KODIAK" at >= 6 % cap written across it: dark on the card, white where the bar has reached). Kodiak starts LAST (870) and ROCKETS to
//     FIRST, overtaking the leader ON "off." 903 (the rows swap with a quick eased slide, each overtake ~5 frames); its bar glows red-hot once
//     it leads; pops 860-866, out 930-936.
// Rules: SETTLED on the key word, never over a face / the caption band, <= 0.86 of the frame width, exits swell + fade.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { prizeAt, raceAt, ovOp, PB_PAL, PRIZE_SCR, RACE_SCR, FPS, WF, k1, smooth, clamp01 } from "./story";
import { OW, OH, MIN_CAP, fitLine, textW, fsForCap, Word, snap } from "./ov_kit";
import { pbPortraitURL } from "./cast_pb";
import { Glyph, Heart, Star } from "./ov_glyphs";

const P = PB_PAL;
const INK_W = 11;

// ---------------- THE PRIZE CARD ----------------
const PZ_W = Math.min(PRIZE_SCR[2], 0.58) * OW, PZ_H = PZ_W * 1.04;
const BN_TEXT = "WIN A VISIT", BN_CAP = MIN_CAP + 2;
const BN_FIT = fitLine(BN_TEXT, BN_CAP, 0.86 * OW - 2 * INK_W - 0.5 * BN_CAP - 0.5 * BN_CAP);
const BN_W = BN_FIT.w + 0.5 * BN_CAP, BN_H = BN_CAP * 1.62;
const burst = (r0: number, r1: number, n: number) =>
  Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n, r = i % 2 ? r0 : r1; return `${(r * Math.sin(a)).toFixed(1)},${(-r * Math.cos(a)).toFixed(1)}`; }).join(" ");
const Prize: React.FC<{ k: number; spin: number; f: number }> = ({ k, spin, f }) => {
  const w = PZ_W, h = PZ_H, ang = spin * 1.5 * Math.PI, c = Math.cos(ang), front = c >= 0, sx = Math.max(0.02, Math.abs(c));
  const pr = w * 0.34, py = -h * 0.1, by = h / 2 - BN_H * 0.2;
  // the whole card (+ banner) stays inside the frame; centred at PRIZE_SCR
  const cx = PRIZE_SCR[0] * OW, cy = Math.max(0.1 * OH + h / 2, PRIZE_SCR[1] * OH);
  const shine = f >= WF.pitbull2 + 1 && f < WF.pitbull2 + 17 ? (f - WF.pitbull2 - 1) / 16 : -1;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${snap(k)})`} opacity={ovOp(k)}>
      <g transform={`scale(${spin > 0.001 ? sx : 1} 1)`}>
        <polygon points={burst(w * 0.62, w * 0.74, 18)} fill={P.star} stroke={P.ink} strokeWidth={8} strokeLinejoin="round" opacity={0.95} transform={`translate(0 ${-h * 0.02})`} />
        <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={44} fill={P.ink} opacity={0.3} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={44} fill={P.prize} stroke={P.ink} strokeWidth={INK_W + 1} />
        {front ? (
          <g>
            <rect x={-w / 2 + 24} y={-h / 2 + 24} width={w - 48} height={h - 48} rx={30} fill={P.labelBg} stroke={P.prizeDk} strokeWidth={6} />
            <circle cy={py} r={pr + 16} fill={P.gold} stroke={P.ink} strokeWidth={INK_W} />
            <circle cy={py} r={pr} fill="#8ad8ff" stroke={P.ink} strokeWidth={6} />
            <clipPath id="pbPrizeClip"><circle cy={py} r={pr - 3} /></clipPath>
            <g clipPath="url(#pbPrizeClip)">
              <circle cy={py + pr * 0.95} r={pr * 0.95} fill="#ffe8a8" opacity={0.9} />
              <image href={pbPortraitURL(512)} x={-pr * 1.25} y={py - pr * 1.0} width={pr * 2.5} height={pr * 2.5} />
            </g>
            {[[-1, -1], [1, -1]].map(([sx2, sy2], i) => <g key={i} transform={`translate(${sx2 * (w / 2 - 62)} ${sy2 * (h / 2 - 62)}) rotate(${12 * sx2})`}><Star r={30} /></g>)}
          </g>
        ) : (
          <g>
            <rect x={-w / 2 + 24} y={-h / 2 + 24} width={w - 48} height={h - 48} rx={30} fill={P.prizeDk} opacity={0.5} />
            <g transform={`translate(0 ${-h * 0.05})`}><Heart s={w * 0.26} /></g>
          </g>
        )}
        {front && shine >= 0 ? (
          <g clipPath="url(#pbPrizeCard)">
            <clipPath id="pbPrizeCard"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={44} /></clipPath>
            <polygon points={`${-w + 2 * w * shine},${-h / 2} ${-w + 2 * w * shine + 90},${-h / 2} ${-w + 2 * w * shine - 110},${h / 2} ${-w + 2 * w * shine - 200},${h / 2}`} fill="#ffffff" opacity={0.42 * Math.sin(Math.PI * shine)} />
          </g>
        ) : null}
      </g>
      {front ? (
        <g transform={`translate(0 ${by}) scale(${spin > 0.001 ? sx : 1} 1)`}>
          {[-1, 1].map((s) => (
            <path key={s} d={`M${s * (BN_W / 2 - 40)} ${-BN_H * 0.3} L${s * (BN_W / 2 + 46)} ${-BN_H * 0.3} L${s * (BN_W / 2 + 18)} ${BN_H * 0.12} L${s * (BN_W / 2 + 46)} ${BN_H * 0.56} L${s * (BN_W / 2 - 40)} ${BN_H * 0.56} Z`}
              fill="#b0202c" stroke={P.ink} strokeWidth={INK_W * 0.8} strokeLinejoin="round" />
          ))}
          <rect x={-BN_W / 2 + 8} y={-BN_H / 2 + 12} width={BN_W} height={BN_H} rx={18} fill={P.ink} opacity={0.3} />
          <rect x={-BN_W / 2} y={-BN_H / 2} width={BN_W} height={BN_H} rx={18} fill={P.ribbon} stroke={P.ink} strokeWidth={INK_W} />
          <rect x={-BN_W / 2 + 10} y={-BN_H / 2 + 8} width={BN_W - 20} height={BN_H * 0.3} rx={12} fill="#ffffff" opacity={0.22} />
          <Word s={BN_TEXT} x={-BN_FIT.w / 2} y={0} cap={BN_CAP} fill="#ffffff" stroke={P.ink} sw={11} sx={BN_FIT.sx} />
        </g>
      ) : null}
    </g>
  );
};

// ---------------- THE RACE ----------------
const RC_W = Math.min(RACE_SCR[2], 0.84) * OW, RC_PAD = 24, SLOT = 146, RC_H = SLOT * 4 + RC_PAD * 2 - 10;
const ICON_W = 96, BAR_X0 = -RC_W / 2 + RC_PAD + ICON_W, BAR_W = RC_W - 2 * RC_PAD - ICON_W - 16;
const KOD_TEXT = "KODIAK", KOD_CAP = MIN_CAP + 1, KOD_X = 98;
/** the word fits inside the full bar, clear of its round end */
const KOD_FIT = fitLine(KOD_TEXT, KOD_CAP, BAR_W - KOD_X - 64);
/** the three mainland stores' bar lengths (0..1 of BAR_W) at race progress u */
const OTHER = (i: number, u: number) => [0.86, 0.72, 0.6][i] + 0.04 * u;
/** Kodiak's bar: last -> first (passes the leader ~900, the swap done ON "off." 903), then a last push */
const KOD = (u: number, f: number) => 0.12 + 0.88 * u + 0.02 * k1(f, [[WF.off, 0], [WF.off + 12, 1]]);
const Race: React.FC<{ k: number; u: number; f: number }> = ({ k, u, f }) => {
  const kod = KOD(u, f), s = [0, 1, 2].map((i) => smooth(clamp01((kod - OTHER(i, u)) / 0.12 + 0.5)));
  const slotK = 3 - s.reduce((a, b) => a + b, 0), lead = s[0];
  const cx = RACE_SCR[0] * OW, cy = Math.max(0.05 * OH + RC_H / 2, RACE_SCR[1] * OH);
  const rowY = (slot: number) => -RC_H / 2 + RC_PAD + SLOT * (slot + 0.5) - 5;
  const bar = (i: number, len: number, y: number, hgt: number, kodiak: boolean) => {
    const L = Math.max(hgt, len * BAR_W);
    return (
      <g key={i}>
        <g transform={`translate(${-RC_W / 2 + RC_PAD + ICON_W / 2 - 6} ${y})`}>{kodiak ? <Glyph icon="snowflake" s={44} /> : <Glyph icon="pin" s={44} />}</g>
        {kodiak && lead > 0.01 ? <rect x={BAR_X0 - 10} y={y - hgt / 2 - 10} width={L + 20} height={hgt + 20} rx={(hgt + 20) / 2} fill={P.raceKodiak} opacity={0.35 * lead} /> : null}
        <rect x={BAR_X0} y={y - hgt / 2 + 7} width={L} height={hgt} rx={hgt / 2} fill={P.ink} opacity={0.22} />
        <rect x={BAR_X0} y={y - hgt / 2} width={L} height={hgt} rx={hgt / 2} fill={kodiak ? P.raceKodiak : P.raceBar} stroke={P.ink} strokeWidth={8} />
        <rect x={BAR_X0 + 12} y={y - hgt / 2 + 8} width={Math.max(0, L - 24)} height={hgt * 0.26} rx={hgt * 0.13} fill="#ffffff" opacity={0.3} />
        <g transform={`translate(${BAR_X0 + hgt * (kodiak ? 0.42 : 0.5)} ${y + 2})`}><Heart s={kodiak ? 28 : 24} w={5} /></g>
      </g>
    );
  };
  const ky = rowY(slotK), kh = 136, kL = Math.max(kh, kod * BAR_W);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${snap(k)})`} opacity={ovOp(k)}>
      <rect x={-RC_W / 2 + 10} y={-RC_H / 2 + 14} width={RC_W} height={RC_H} rx={40} fill={P.ink} opacity={0.3} />
      <rect x={-RC_W / 2} y={-RC_H / 2} width={RC_W} height={RC_H} rx={40} fill={P.raceBg} stroke={P.ink} strokeWidth={INK_W} />
      <rect x={-RC_W / 2 + 16} y={-RC_H / 2 + 16} width={RC_W - 32} height={RC_H - 32} rx={28} fill="none" stroke={P.labelRim} strokeWidth={6} opacity={0.8} />
      {[0, 1, 2].map((i) => bar(i, OTHER(i, u), rowY(i + s[i]), 80, false))}
      {bar(3, kod, ky, kh, true)}
      <clipPath id="pbRaceKod"><rect x={BAR_X0} y={ky - kh / 2} width={kL} height={kh} rx={kh / 2} /></clipPath>
      <Word s={KOD_TEXT} x={BAR_X0 + KOD_X} y={ky} cap={KOD_CAP} fill={P.ink} sx={KOD_FIT.sx} />
      <g clipPath="url(#pbRaceKod)"><Word s={KOD_TEXT} x={BAR_X0 + KOD_X} y={ky} cap={KOD_CAP} fill="#ffffff" sx={KOD_FIT.sx} /></g>
    </g>
  );
};

export const Cards: React.FC = () => {
  const f = useCurrentFrame(), Z = prizeAt(f / FPS), R = raceAt(f / FPS);
  if (Z.k <= 0.001 && R.k <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", inset: 0 }}>
        {Z.k > 0.001 ? <Prize k={Z.k} spin={Z.spin} f={f} /> : null}
        {R.k > 0.001 ? <Race k={R.k} u={R.u} f={f} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
