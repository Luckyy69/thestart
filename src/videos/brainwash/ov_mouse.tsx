// OWNER: agent b (overlays). THE MOUSE STUDIES CARD (shot 3: story mouseAt; global frame; wired by the lead in Brainwash.tsx). The spec (lead):
//   - A cream rounded INDEX CARD (cardBg, a blue top rule cardRim, ink cardInk, a soft drop shadow, a slight -3 deg tilt) at MOUSE_SCR (centre
//     x, y; the title's CAP height MOUSE_SCR[2] >= 6 % of the frame height), the title "MOUSE STUDIES" (two lines "MOUSE" / "STUDIES" if one
//     line would not fit 1000 px) and under it a cute GENERIC cartoon MOUSE asleep on its side in PYJAMAS (mousePj) + a NIGHT-CAP (mouseCap),
//     round ears (mouseEar inside), closed U-lids, a little smile, a short curled tail (round, never a long tube), with a "z" bubble that
//     swells + shrinks on its snores (mouseAt.snore / z). No lab gear, no needles, no cages: a cosy sleeping mouse.
//   - Pops 290-296, SETTLED exactly 1 from 296 (readable ON "mouse studies" 297-306), held to 322, out 322-328. Never over a cell's face if
//     avoidable (cam pass), never in the watermark corner or the top band above 0.135 H.
// BUILT (agent b): an index card (ink outline, a soft drop, faint blue ruled lines, a blue top rule under the title) sized from the measured
//   title (two lines at cap MOUSE_SCR[2], no squeezing). Under the title, the art box (440 x 200 card px): a cosy round mouse asleep on its
//   side on a little pillow under a patchwork blanket: a round grey head + two round ears (pink inside), a blue night-cap flopped over with a
//   white pompom, closed U-lids, a pink nose dot, a tiny smile, blush, star pyjama sleeve + a round pink paw on the blanket, a SHORT round
//   tail curl at the far end. The "z" bubble (a drawn zig-zag glyph in a cream bubble, no font) above its head swells with mouseAt.snore and
//   bounces on mouseAt.z; the mouse's blanket rises + falls with the snore. The card is clamped below 0.135 H and inside the frame.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { mouseAt, BW_PAL, MOUSE_SCR, FPS } from "./story";
import { OV_FONT, fsForCap, textW, clamp } from "./ov_kit";

const W = 1080, H = 1920, M = 24, TOP = 0.135 * H, ROT = -3;
const snap = (k: number) => (Math.abs(k - 1) < 1e-3 ? 1 : k);

/** the sleeping mouse (local box 440 x 200, origin = the box centre) */
const Mouse: React.FC<{ snore: number; z: number }> = ({ snore, z }) => {
  const P = BW_PAL, INK = P.cardInk, sw = 6;
  const br = 1 + 0.05 * snore; // breathing
  const zs = 0.75 + 0.35 * snore + 0.12 * z;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* the pillow */}
      <ellipse cx={-120} cy={58} rx={110} ry={36} fill="#ffffff" stroke={INK} strokeWidth={sw} />
      {/* the short round tail curl (far end) */}
      <path d="M176 52 q34 -6 30 -34 q-4 -20 -22 -12 q-12 8 0 18" fill="none" stroke={P.mouseDk} strokeWidth={9} />
      {/* the body under the blanket (breathing) */}
      <g transform={`translate(60 62) scale(1 ${br}) translate(-60 -62)`}>
        <path d="M-70 78 Q-80 8 10 -2 Q120 -14 178 40 Q196 66 176 82 Z" fill={P.mousePj} stroke={INK} strokeWidth={sw} />
        {/* the patchwork blanket over it */}
        <path d="M-40 82 Q-30 30 40 22 Q130 14 184 56 Q190 74 178 84 Z" fill={P.quilt} stroke={INK} strokeWidth={sw} />
        <path d="M10 76 Q20 46 60 40 M100 78 Q110 46 140 40" fill="none" stroke={P.quiltDk} strokeWidth={4} strokeDasharray="10 8" />
        <rect x={52} y={52} width={30} height={22} rx={6} fill={P.quiltB} opacity={0.8} />
        <rect x={128} y={56} width={24} height={18} rx={5} fill={P.quiltC} opacity={0.8} />
      </g>
      {/* a pyjama sleeve + a round paw on the blanket */}
      <path d="M-46 40 Q-10 30 14 44 Q4 58 -40 60 Z" fill={P.mousePj} stroke={INK} strokeWidth={sw} />
      <circle cx={20} cy={48} r={12} fill={P.mouseEar} stroke={INK} strokeWidth={5} />
      <circle cx={-20} cy={46} r={4} fill="#fff4c8" /><circle cx={-2} cy={40} r={3.5} fill="#fff4c8" />
      {/* the head */}
      <circle cx={-150} cy={-48} r={30} fill={P.mouse} stroke={INK} strokeWidth={sw} />
      <circle cx={-150} cy={-48} r={16} fill={P.mouseEar} />
      <circle cx={-92} cy={-56} r={28} fill={P.mouse} stroke={INK} strokeWidth={sw} />
      <circle cx={-92} cy={-56} r={15} fill={P.mouseEar} />
      <path d="M-196 12 Q-206 -46 -130 -40 Q-62 -36 -64 6 Q-72 40 -132 42 Q-186 42 -196 12 Z" fill={P.mouse} stroke={INK} strokeWidth={sw} />
      {/* the snout + nose dot (pointing screen-left on the pillow) */}
      <ellipse cx={-196} cy={18} rx={22} ry={16} fill={P.mouse} stroke={INK} strokeWidth={sw} />
      <circle cx={-214} cy={14} r={8} fill="#ff7a9a" stroke={INK} strokeWidth={4} />
      {/* closed U-lids, blush, a tiny smile */}
      <path d="M-170 -2 q10 10 20 0 M-126 -4 q10 10 20 0" fill="none" stroke={INK} strokeWidth={6} />
      <ellipse cx={-168} cy={14} rx={10} ry={6} fill="#ff9aaa" opacity={0.7} />
      <ellipse cx={-104} cy={12} rx={10} ry={6} fill="#ff9aaa" opacity={0.7} />
      <path d="M-148 18 q8 8 16 0" fill="none" stroke={INK} strokeWidth={5} />
      {/* the night-cap: a floppy blue cap over the crown, flopping over toward the back, a white pompom */}
      <path d="M-182 -22 Q-176 -84 -110 -80 Q-56 -74 -40 -40 Q-28 -14 -4 -26 Q-26 4 -60 -14 Q-100 -40 -182 -22 Z" fill={P.mouseCap} stroke={INK} strokeWidth={sw} />
      <path d="M-184 -22 Q-130 -40 -76 -26" fill="none" stroke="#ffffff" strokeWidth={10} />
      <circle cx={-4} cy={-26} r={13} fill="#ffffff" stroke={INK} strokeWidth={5} />
      {/* the "z" bubble */}
      <g transform={`translate(-30 -104) scale(${zs})`}>
        <circle cx={0} cy={0} r={30} fill="#ffffff" stroke={INK} strokeWidth={5} />
        <path d="M-12 -12 L12 -12 L-12 12 L12 12" fill="none" stroke={P.cardRim} strokeWidth={7} />
      </g>
      <circle cx={-78} cy={-74} r={6} fill="#ffffff" stroke={INK} strokeWidth={3} opacity={0.6 + 0.4 * snore} />
    </g>
  );
};

export const MouseCard: React.FC = () => {
  const f = useCurrentFrame();
  const S = mouseAt(f / FPS), k = snap(S.card), P = BW_PAL;
  if (k <= 0.001) return null;
  const cap = MOUSE_SCR[2] * H, fs = fsForCap(cap), w1 = textW("MOUSE", fs), w2 = textW("STUDIES", fs);
  const ART_W = 520, ART_H = 250, gap = cap * 0.42;
  const cw = Math.max(w1, w2, ART_W) + cap * 1.0, ch = cap * 0.55 + cap * 2 + gap + cap * 0.55 + ART_H + cap * 0.4;
  const rr = (Math.abs(ROT) * Math.PI) / 180, ex = (cw / 2) * Math.cos(rr) + (ch / 2) * Math.sin(rr) + 14, ey = (cw / 2) * Math.sin(rr) + (ch / 2) * Math.cos(rr) + 16;
  const cx = clamp(MOUSE_SCR[0] * W, M + ex, W - M - ex), cy = clamp(MOUSE_SCR[1] * H, TOP + ey, H - M - ey);
  const y0 = -ch / 2, t1 = y0 + cap * 0.55 + cap, t2 = t1 + gap + cap, rule = t2 + cap * 0.3, artY = rule + cap * 0.25 + ART_H / 2;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(${cx} ${cy}) scale(${k}) rotate(${ROT})`}>
          <rect x={-cw / 2 + 10} y={y0 + 14} width={cw} height={ch} rx={34} fill={P.ink} opacity={0.3} />
          <rect x={-cw / 2} y={y0} width={cw} height={ch} rx={34} fill={P.cardBg} stroke={P.ink} strokeWidth={10} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={-cw / 2 + 34} x2={cw / 2 - 34} y1={rule + 50 + i * 52} y2={rule + 50 + i * 52} stroke={P.cardRim} strokeOpacity={0.14} strokeWidth={4} />)}
          <rect x={-cw / 2 + 30} y={rule} width={cw - 60} height={9} rx={4.5} fill={P.cardRim} />
          <text x={0} y={t1} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={P.cardInk}>MOUSE</text>
          <text x={0} y={t2} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fs} fill={P.cardInk}>STUDIES</text>
          <g transform={`translate(${12} ${artY + 6}) scale(1.18)`}><Mouse snore={S.snore} z={S.z} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
