// OWNER: agent b (overlays). THE THINK INSERT (shot 2: story thinkDialAt.insert 354-422 / sweat; global frame; wired by the lead in
// Brainfuel.tsx). The spec (lead):
//   - A round PORTHOLE top-right (THINK_SCR: centre x, y, radius as a fraction of the frame WIDTH): a soft cream rim (thinkRim), inside on a
//     warm background (thinkBg) BEAN chest-up (his hoodie, the same face as cast's) holding a WORKSHEET (paper / paperInk: "2+2=?") in BOTH
//     mittens at chest height, SWEATING (2-3 blue drops leaping off his head, sweat), brows knotted. Puffs in 354-360 (after the iris has
//     opened), pops away 416-422. Never over Brainy's face; never in the watermark corner.
// BUILD (agent b): an SVG porthole (a cream rim with 8 brass rivets + a merged ink outline), inside a warm sunburst; BEAN drawn on-model with
//   cast's colours (skin #ffdcc0, messy brown hair #6a3b22, red nose #ff5a4a, EN_PAL hoodie / hoodieDk / hoodCuff): a bean-shaped head, CUTE
//   round cartoon eyes (white, big dark pupils looking down at the sheet, gloss dots; never half-lids), KNOTTED brows (inner ends low), a
//   wobbly worried mouth line (no open mouth, no tongue), blush; short sleeved arms bent at his sides, round MITTENS (no thumb bump) gripping
//   the sheet's two edges at CHEST height; the worksheet "2+2=?" (cap ~ 50 px) tilted a touch. Sweat: 3 blue drops leaping up + out of his
//   head in a loop (sweat > 0), a gentle tremble of the sheet. Everything inside the circle (the sheet's corners clear the clip). The whole
//   porthole scales about its centre (thinkDialAt.insert).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thinkDialAt, EN_PAL, THINK_SCR, FPS } from "./story";
import { OV_FONT, fsForCap } from "./ov_kit";

const W = 1080, H = 1920;
const INK = "#241726", SKIN = "#ffdcc0", HAIR = "#6a3b22", NOSE = "#ff5a4a";
/** the insert is drawn in a 216-px-radius design space and scaled to THINK_SCR */
const R0 = 216;

const Drop: React.FC<{ x: number; y: number; s: number; rot: number }> = ({ x, y, s, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -24 Q17 2 0 15 Q-17 2 0 -24 Z" fill="#8ad0ff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={-4} cy={2} rx={3} ry={5} fill="#ffffff" opacity={0.85} />
  </g>
);

const Bean: React.FC<{ f: number; sweat: number }> = ({ f, sweat }) => {
  const P = EN_PAL;
  const shake = sweat * 1.6 * Math.sin(f * 1.9);
  const hy = -72; // head centre
  const eye = (x: number) => (
    <g>
      <ellipse cx={x} cy={hy + 2} rx={27} ry={33} fill="#ffffff" stroke={INK} strokeWidth={6} />
      <circle cx={x + 2} cy={hy + 14} r={15} fill="#2a1a14" />
      <circle cx={x + 7} cy={hy + 8} r={5} fill="#ffffff" />
    </g>
  );
  return (
    <g>
      {/* hoodie torso (shoulders, hood collar) */}
      <path d="M-170 230 L-168 70 Q-160 22 -92 12 L92 12 Q160 22 168 70 L170 230 Z" fill={P.hoodie} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-74 16 Q0 62 74 16 Q60 2 0 4 Q-60 2 -74 16 Z" fill={P.hoodieDk} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* head: ears, the bean head, hair */}
      <circle cx={-92} cy={hy + 6} r={20} fill={SKIN} stroke={INK} strokeWidth={6} />
      <circle cx={92} cy={hy + 6} r={20} fill={SKIN} stroke={INK} strokeWidth={6} />
      <path d={`M0 ${hy - 104} C70 ${hy - 104} 98 ${hy - 50} 96 ${hy + 10} C94 ${hy + 74} 52 ${hy + 100} 0 ${hy + 100} C-52 ${hy + 100} -94 ${hy + 74} -96 ${hy + 10} C-98 ${hy - 50} -70 ${hy - 104} 0 ${hy - 104} Z`} fill={SKIN} stroke={INK} strokeWidth={7} />
      <path d={`M-94 ${hy - 22} C-104 ${hy - 70} -80 ${hy - 112} -40 ${hy - 118} L-30 ${hy - 140} L-12 ${hy - 116} L8 ${hy - 142} L22 ${hy - 114} L46 ${hy - 132} L52 ${hy - 106} C86 ${hy - 96} 104 ${hy - 64} 94 ${hy - 22} C80 ${hy - 50} 56 ${hy - 70} 30 ${hy - 66} C14 ${hy - 52} -10 ${hy - 54} -20 ${hy - 66} C-50 ${hy - 70} -78 ${hy - 52} -94 ${hy - 22} Z`} fill={HAIR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* cute eyes + KNOTTED brows */}
      {eye(-38)}{eye(38)}
      <path d={`M-66 ${hy - 44} L-20 ${hy - 30}`} stroke={HAIR} strokeWidth={11} strokeLinecap="round" />
      <path d={`M66 ${hy - 44} L20 ${hy - 30}`} stroke={HAIR} strokeWidth={11} strokeLinecap="round" />
      {/* blush, nose, worried wobbly mouth */}
      <ellipse cx={-62} cy={hy + 46} rx={16} ry={9} fill="#ff9a9a" opacity={0.55} />
      <ellipse cx={62} cy={hy + 46} rx={16} ry={9} fill="#ff9a9a" opacity={0.55} />
      <ellipse cx={0} cy={hy + 36} rx={15} ry={12} fill={NOSE} stroke={INK} strokeWidth={5} />
      <path d={`M-26 ${hy + 72} q6.5 -8 13 0 t13 0 t13 0 t13 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      {/* sleeves (short, bent at his sides) with cuffs, round mittens gripping the sheet's edges at chest height */}
      <g transform={`translate(0 ${shake})`}>
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M${s * 150} 60 Q${s * 176} 140 ${s * 138} 164`} fill="none" stroke={INK} strokeWidth={66} strokeLinecap="round" />
            <path d={`M${s * 150} 60 Q${s * 176} 140 ${s * 138} 164`} fill="none" stroke={P.hoodie} strokeWidth={52} strokeLinecap="round" />
          </g>
        ))}
        <g transform="rotate(-4)">
          <rect x={-120} y={56} width={240} height={128} rx={8} fill={P.paper} stroke={INK} strokeWidth={6} />
          <path d="M-70 156 L70 156" stroke="#b8c8e8" strokeWidth={4} />
          <text x={0} y={112 + 23} textAnchor="middle" fontFamily={OV_FONT} fontWeight={900} fontSize={fsForCap(46)} fill={P.paperInk}>2+2=?</text>
        </g>
        {[-1, 1].map((s) => (
          <g key={s}>
            <ellipse cx={s * 130} cy={158} rx={20} ry={17} transform={`rotate(${s * 60} ${s * 130} 158)`} fill={P.hoodCuff} stroke={INK} strokeWidth={5} />
            <circle cx={s * 114} cy={166} r={24} fill={SKIN} stroke={INK} strokeWidth={6} />
          </g>
        ))}
      </g>
    </g>
  );
};

export const ThinkInsert: React.FC = () => {
  const f = useCurrentFrame();
  const T = thinkDialAt(f / FPS), P = EN_PAL;
  if (T.insert <= 0.001) return null;
  const r = THINK_SCR[2] * W, k = r / R0;
  // 3 sweat drops leaping up + out of his head (a looping 10-frame hop each, staggered)
  const drops = [0, 1, 2].map((i) => {
    const u = (((f - 362) / 10 + i / 3) % 1 + 1) % 1, side = i === 1 ? 1 : -1, x0 = i === 2 ? 30 : side * 78;
    return { x: x0 + side * 34 * u, y: -168 + 30 - 70 * Math.sin(Math.PI * u) + 40 * u, s: T.sweat * (u < 0.85 ? 1 : (1 - u) / 0.15), rot: side * 25 * u };
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <clipPath id="enThinkC"><circle cx={0} cy={0} r={R0} /></clipPath>
          <radialGradient id="enThinkBg" cx={0} cy={-40} r={R0} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor={P.thinkBg} />
          </radialGradient>
        </defs>
        <g transform={`translate(${THINK_SCR[0] * W} ${THINK_SCR[1] * H}) scale(${T.insert * k})`}>
          <circle cx={6} cy={10} r={R0 + 24} fill={INK} opacity={0.3} />
          <circle cx={0} cy={0} r={R0 + 24} fill={P.thinkRim} stroke={INK} strokeWidth={9} />
          <g clipPath="url(#enThinkC)">
            <circle cx={0} cy={0} r={R0} fill="url(#enThinkBg)" />
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 -40 L${Math.cos((i / 12) * Math.PI * 2) * 300} ${-40 + Math.sin((i / 12) * Math.PI * 2) * 300} L${Math.cos(((i + 0.45) / 12) * Math.PI * 2) * 300} ${-40 + Math.sin(((i + 0.45) / 12) * Math.PI * 2) * 300} Z`} fill="#ffe8b8" opacity={0.45} />)}
            <Bean f={f} sweat={T.sweat} />
            {drops.map((d, i) => (d.s > 0.02 ? <Drop key={i} x={d.x} y={d.y} s={d.s * 1.15} rot={d.rot} /> : null))}
          </g>
          <circle cx={0} cy={0} r={R0} fill="none" stroke={INK} strokeWidth={7} />
          {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; return <circle key={i} cx={Math.cos(a) * (R0 + 12)} cy={Math.sin(a) * (R0 + 12)} r={5.5} fill="#d8a83a" stroke={INK} strokeWidth={3} />; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
