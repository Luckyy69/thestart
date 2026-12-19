// OWNER: agent b (overlays). THE SPLIT (story splitAt; shot 4 = THE MEME's POV beat; SPLIT_PANELS; wired by the lead in Eyetwitch.tsx over
// the labels + the badges): a FULL-FRAME TikTok-style takeover, two stacked rounded panels with a thick ink rim:
//   TOP    "WHAT YOU FEEL" (splitFeel tag, white splitInk): a BIG round portrait of BEAN's face (his messy brown hair with the two spikes, red
//          nose, cute DOT eyes, mustard sweater) whose LOWER LID under his left eye (screen-right) FLAPS like a flag in a storm (splitAt.flap: a
//          fat crescent lid band jumping + waving, 2 rows of chunky round motion TICKS, a dashed wobble ring, round "shake" arcs round the
//          head, a sweat drop), BEAN's brows alarmed, a tiny worried closed mouth.
//   BOTTOM "WHAT THEY SEE" (splitSee tag): the SAME portrait perfectly STILL + calm (dot eyes, a small neutral smile; one slow blink 504:
//          splitAt.calmBlink), NO ticks, NO band movement.
// splitAt.k: pops in 486-491 (the top panel slides in from the left, the bottom from the right, both scale in), SETTLED exactly 1 ON "see"
// 492, held to 516, out 516-522. Headings cap >= 6 % of the frame (SPLIT_CAP): "WHAT YOU" / "WHAT THEY" across the top of the panel, the key
// word "FEEL" / "SEE" BIG on the left, the portrait (r ~ 0.21 of the frame width) on the right. The watermark corner stays clear (the top
// panel starts below it: SPLIT_PANELS[0][1] >= 0.135). Captions are hidden while the split covers the frame (Eyetwitch.tsx).
// BUILT (agent b).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { splitAt, ET_PAL, SPLIT_PANELS, SPLIT_CAP, FPS } from "./story";
import { OW, OH, MIN_CAP, fitLine, snap, Word } from "./ov_kit";

const P = ET_PAL;
const INK_W = 10;
const SKIN = "#ffd9bd", HAIR = "#6a3a24", HAIR_HI = "#8a5236", NOSE = "#e8303a";
/** one round BEAN portrait (centre 0, 0; radius r): flap = the lid band's jiggle (-1..1), amp (0 = perfectly still .. 1 = the storm),
 *  blink 0..1, bg = the disc colour */
const Bean: React.FC<{ r: number; flap: number; amp: number; blink: number; id: string; bg: string }> = ({ r, flap, amp, blink, id, bg }) => {
  const ex = r * 0.23, ey = -r * 0.02, er = r * 0.085;
  const sh = amp * flap * r * 0.012;
  const lidY = ey + er * 1.55;
  // (QA A4) THE LID BAND: a crescent PINNED to the eye's lower curve (concentric, its span capped at the eye's width, never past the nose);
  // FEEL = it thickens / thins fast + tilts at most 15 deg about the eye + motion arcs + the ring; SEE = a faint calm crease
  const n = 16, ery = er * 1.25, g = r * 0.012, sp = 0.28, th = r * (0.014 + 0.042 * amp) * (1 + 0.45 * amp * flap), dy = amp * flap * r * 0.006;
  const topE = Array.from({ length: n + 1 }, (_, i) => { const a = (0.5 - sp + (2 * sp * i) / n) * Math.PI; return [ex + (er + g) * Math.cos(a), ey + dy + (ery + g) * Math.sin(a)] as const; });
  const botE = Array.from({ length: n + 1 }, (_, i) => { const a = (0.5 - sp + (2 * sp * i) / n) * Math.PI, tp = Math.pow(Math.sin((Math.PI * i) / n), 0.8); return [ex + (er + g + th * tp * 0.5) * Math.cos(a), ey + dy + (ery + g + th * tp) * Math.sin(a)] as const; });
  const band = `M${topE.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")} L${[...botE].reverse().map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")} Z`;
  const tiltDeg = 15 * amp * flap;
  const browUp = 0.7 * amp;
  return (
    <g transform={`translate(${sh} ${-sh * 0.6})`}>
      <defs><clipPath id={`sp_${id}`}><circle r={r - INK_W / 2} /></clipPath></defs>
      <circle cx={8} cy={12} r={r} fill={P.splitRim} opacity={0.3} />
      <circle r={r} fill={bg} stroke={P.splitRim} strokeWidth={INK_W} />
      <g clipPath={`url(#sp_${id})`}>
        {/* the mustard knit sweater + cream collar */}
        <ellipse cx={0} cy={r * 1.02} rx={r * 0.9} ry={r * 0.42} fill={P.shirt} stroke={P.splitRim} strokeWidth={6} />
        {[-0.5, -0.25, 0, 0.25, 0.5].map((u, i) => <path key={i} d={`M${u * r} ${r * 0.72} Q${u * r + r * 0.04} ${r * 0.85} ${u * r} ${r * 0.98}`} fill="none" stroke={P.shirtDk} strokeWidth={4} strokeLinecap="round" opacity={0.6} />)}
        <ellipse cx={0} cy={r * 0.6} rx={r * 0.26} ry={r * 0.08} fill={P.cuff} stroke={P.splitRim} strokeWidth={5} />
        {/* ears + head */}
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * r * 0.6} cy={r * 0.02} rx={r * 0.09} ry={r * 0.12} fill={SKIN} stroke={P.splitRim} strokeWidth={6} />)}
        <ellipse cx={0} cy={r * 0.02} rx={r * 0.6} ry={r * 0.56} fill={SKIN} stroke={P.splitRim} strokeWidth={6} />
        {/* the messy brown hair cap + the two spikes */}
        <path d={`M${-r * 0.62} ${-r * 0.02} Q${-r * 0.66} ${-r * 0.6} ${-r * 0.1} ${-r * 0.6} L${-r * 0.02} ${-r * 0.86} L${r * 0.06} ${-r * 0.6} L${r * 0.16} ${-r * 0.6} L${r * 0.3} ${-r * 0.8} L${r * 0.3} ${-r * 0.57} Q${r * 0.66} ${-r * 0.52} ${r * 0.62} ${-r * 0.02} L${r * 0.5} ${-r * 0.24} L${r * 0.32} ${-r * 0.3} L${r * 0.14} ${-r * 0.24} L${-r * 0.04} ${-r * 0.32} L${-r * 0.22} ${-r * 0.24} L${-r * 0.4} ${-r * 0.3} L${-r * 0.52} ${-r * 0.2} Z`} fill={HAIR} stroke={P.splitRim} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${-r * 0.36} ${-r * 0.46} Q${-r * 0.2} ${-r * 0.54} ${-r * 0.04} ${-r * 0.48}`} fill="none" stroke={HAIR_HI} strokeWidth={6} strokeLinecap="round" />
        {/* cheeks */}
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * r * 0.36} cy={r * 0.17} rx={r * 0.1} ry={r * 0.06} fill={P.cheek} opacity={0.75} />)}
        {/* eyes + brows */}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            {blink > 0.5
              ? <path d={`M${sd * ex - er * 1.1} ${ey} Q${sd * ex} ${ey + er * 0.8} ${sd * ex + er * 1.1} ${ey}`} fill="none" stroke={P.splitRim} strokeWidth={7} strokeLinecap="round" />
              : <g>
                  <ellipse cx={sd * ex} cy={ey} rx={er} ry={er * 1.25} fill={P.pupil} />
                  <circle cx={sd * ex - er * 0.32} cy={ey - er * 0.42} r={er * 0.34} fill="#ffffff" />
                </g>}
            <path d={`M${sd * ex - er * 1.4} ${ey - er * (2.2 + browUp) + sd * er * 0.2 * amp} Q${sd * ex} ${ey - er * (2.9 + 1.2 * browUp)} ${sd * ex + er * 1.4} ${ey - er * (2.2 + browUp) - sd * er * 0.2 * amp}`} fill="none" stroke={HAIR} strokeWidth={9} strokeLinecap="round" />
          </g>
        ))}
        {/* THE LID BAND (BEAN's left eye = screen-right): a fat crescent; calm = a faint still crease */}
        <g transform={`rotate(${tiltDeg.toFixed(2)} ${ex} ${ey})`}>
          <path d={band} fill="#ffc6b0" stroke="none" opacity={0.35 + 0.65 * Math.min(1, amp + 0.15)} />
          <path d={`M${botE.slice(1, n).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")}`} fill="none" stroke={P.splitRim} strokeWidth={amp > 0.01 ? 5 : 3.5} strokeLinecap="round" strokeLinejoin="round" opacity={amp > 0.01 ? 1 : 0.6} />
        </g>
        {/* the red nose + shine */}
        <ellipse cx={0} cy={r * 0.14} rx={r * 0.1} ry={r * 0.08} fill={NOSE} stroke={P.splitRim} strokeWidth={5} />
        <ellipse cx={-r * 0.03} cy={r * 0.11} rx={r * 0.03} ry={r * 0.018} fill="#ffffff" opacity={0.85} />
        {/* the mouth: worried small wobble (FEEL) / a small calm smile (SEE); closed curves only */}
        {amp > 0.01
          ? <path d={`M${-r * 0.1} ${r * 0.34} Q${-r * 0.05} ${r * 0.3} 0 ${r * 0.34} Q${r * 0.05} ${r * 0.38} ${r * 0.1} ${r * 0.34}`} fill="none" stroke={P.splitRim} strokeWidth={6} strokeLinecap="round" />
          : <path d={`M${-r * 0.11} ${r * 0.31} Q0 ${r * 0.39} ${r * 0.11} ${r * 0.31}`} fill="none" stroke={P.splitRim} strokeWidth={6} strokeLinecap="round" />}
        {/* a sweat drop (FEEL) */}
        {amp > 0.01 ? <path d={`M${-r * 0.42} ${-r * 0.2} Q${-r * 0.48} ${-r * 0.08} ${-r * 0.42} ${-r * 0.05} Q${-r * 0.36} ${-r * 0.08} ${-r * 0.42} ${-r * 0.2} Z`} fill={P.sweat} stroke={P.splitRim} strokeWidth={4} /> : null}
      </g>
      {/* the wobble ring + 2 rows of round motion TICKS + shake arcs round the head (FEEL only) */}
      {amp > 0.01 ? (
        <g opacity={Math.min(1, amp)}>
          {/* the wobble ring: dashes round the eye, OPEN on the nose side (never over the nose) */}
          {Array.from({ length: 12 }, (_, i) => {
            const R = r * (0.2 + 0.008 * flap), a0 = (i / 12) * Math.PI * 2 + 0.2, a1 = a0 + 0.3, cy0 = ey + er * 0.2;
            if (ex + Math.min(Math.cos(a0), Math.cos(a1), Math.cos((a0 + a1) / 2)) * R < r * 0.13) return null;
            return <path key={`d${i}`} d={`M${ex + Math.cos(a0) * R} ${cy0 + Math.sin(a0) * R} A${R} ${R} 0 0 1 ${ex + Math.cos(a1) * R} ${cy0 + Math.sin(a1) * R}`} fill="none" stroke={P.ring} strokeWidth={6} strokeLinecap="round" />;
          })}
          {/* round motion ARCS at the lid's outer corner (2 rows, vibrating with the flap) */}
          {[0, 1, 2].map((i) => {
            const R = r * (0.07 + 0.045 * i), cx0 = ex + er * 1.15 + flap * r * 0.006, cy0 = lidY - er * 0.2;
            const a0 = -0.75, a1 = 0.75;
            return <path key={`t${i}`} d={`M${cx0 + Math.cos(a0) * R} ${cy0 + Math.sin(a0) * R} A${R} ${R} 0 0 1 ${cx0 + Math.cos(a1) * R} ${cy0 + Math.sin(a1) * R}`} fill="none" stroke={P.tick} strokeWidth={7 - i} strokeLinecap="round" />;
          })}
          {[-1, 1].map((sd) => [0, 1].map((j) => (
            <path key={`${sd}${j}`} d={`M${sd * r * (0.78 + 0.08 * j)} ${-r * (0.2 - 0.02 * j)} Q${sd * r * (0.86 + 0.08 * j) + sd * flap * 3} 0 ${sd * r * (0.78 + 0.08 * j)} ${r * (0.2 - 0.02 * j)}`} fill="none" stroke={P.splitRim} strokeWidth={7} strokeLinecap="round" />
          )))}
        </g>
      ) : null}
    </g>
  );
};
type Pan = { head: string; key: string; tag: string; disc: string; amp: number; id: string; from: number };
const PANELS: Pan[] = [
  { head: "WHAT YOU", key: "FEEL", tag: P.splitFeel, disc: "#fff0d8", amp: 1, id: "feel", from: -1 },
  { head: "WHAT THEY", key: "SEE", tag: P.splitSee, disc: "#effff6", amp: 0, id: "see", from: 1 },
];
export const Split: React.FC = () => {
  const f = useCurrentFrame();
  const S = splitAt(f / FPS);
  if (S.k <= 0.001) return null;
  // (QA B11 / B4) a FULL-FRAME takeover: an opaque backdrop under the two panels (the 3D frame never peeks round them), and the exit is a
  // WHOOSH: both panels slide off sideways (516-521) while the backdrop fades; never mini panels shrinking over the shot
  const outU = f >= 516 ? Math.min(1, (f - 516) / 5) : 0, outE = outU * outU * (3 - 2 * outU), kIn = f >= 516 ? 1 : S.k;
  const cap = Math.max(MIN_CAP + 1.5, SPLIT_CAP * OH), kc = cap * 1.22;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={0} y={0} width={OW} height={OH} fill={P.splitRim} opacity={Math.min(1, kIn / 0.7) * (1 - outE)} />
        {PANELS.map((p, i) => {
          const [x0, y0, x1, y1] = SPLIT_PANELS[i], X0 = x0 * OW, Y0 = y0 * OH, W = (x1 - x0) * OW, H = (y1 - y0) * OH;
          const cx = X0 + W / 2, cy = Y0 + H / 2;
          const hTop = cap * 1.55, r = Math.min(W * 0.22, (H - hTop - 36) / 2);
          const pcx = W / 2 - r - 34, pcy = -H / 2 + hTop + (H - hTop) / 2 - 4;
          const hf = fitLine(p.head, cap, W - 80), kf = fitLine(p.key, kc, W - 2 * r - 120);
          const kx = (-W / 2 + (pcx - r)) / 2;
          // the top panel grows about its TOP edge (the overshoot never reaches the watermark corner), the bottom one about its centre
          const piv = i === 0 ? -H / 2 : 0;
          const k = snap(kIn), slide = (1 - Math.min(1, kIn)) * W * 0.5 * p.from + outE * (W + 60) * p.from;
          return (
            <g key={p.id} transform={`translate(${cx + slide} ${cy + piv}) scale(${k}) translate(0 ${-piv})`}>
              <rect x={-W / 2 + 10} y={-H / 2 + 14} width={W} height={H} rx={48} fill={P.splitRim} opacity={0.35} />
              <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={48} fill={p.tag} stroke={P.splitRim} strokeWidth={INK_W} />
              <rect x={-W / 2 + 16} y={-H / 2 + 16} width={W - 32} height={H - 32} rx={36} fill="none" stroke="#ffffff" strokeWidth={5} opacity={0.45} />
              <Word s={p.head} x={-hf.w / 2} y={-H / 2 + cap * 0.95} cap={cap} fill={P.splitInk} stroke={P.splitRim} sw={14} sx={hf.sx} />
              <Word s={p.key} x={kx - kf.w / 2} y={pcy} cap={kc} fill={P.splitInk} stroke={P.splitRim} sw={16} sx={kf.sx} />
              <g transform={`translate(${pcx} ${pcy})`}><Bean r={r} flap={p.amp ? S.flap : 0} amp={p.amp} blink={p.amp ? 0 : S.calmBlink} id={p.id} bg={p.disc} /></g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
