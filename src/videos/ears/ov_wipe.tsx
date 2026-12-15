// OWNER: agent b (overlays). THE TICK WIPE (shot 1 -> 2 and shot 3 -> 4: story wipeAt; global frame; wired by the lead in Ears.tsx UNDER the
// hook text, the captions and the watermark). The spec (lead):
//   - grow (wipe 1: 206-212, wipe 2: 694-700): as the camera pushes toward the ear, a soft round RULER-YELLOW IRIS (EA_PAL.wipeA -> wipeB
//     centre, a soft glowing cream rim wipeRim) swells from the ear's screen spot (wipeAt.x0 / y0 = story WIPE_SCR[i]) out over the WHOLE
//     frame, its centre drifting to the frame centre; round its rim a ring of INK TICK MARKS like a round tape measure (wipeTick, long every
//     5th), slowly turning (spin); inside, a few soft cream sparkles (wipeStar) + 3-4 faint cute round C-ear doodles twinkling.
//   - cover (wipe 1: 212-220 (HARD CUT 216 under it), wipe 2: 700-708 (CUT 704)): never a dead frame (the ticks + sparkles keep moving).
//   - open (wipe 1: 220-225, wipe 2: 708-713): the iris OPENS from the centre (a growing hole with a soft cream inner rim). Nothing after.
//   - Deterministic; pixel sizes at 1080 x 1920 and scaled; no 1-frame pops; never a black frame; no text. No hard light shafts.
// BUILD (agent b): the iris = a yellow radial disc (wipeB centre -> wipeA edge) with a soft blurred cream glow rim, growing from WIPE_SCR
//   (R 60 -> 1220 px: past every corner by the cover); TWO tick rings like a round tape measure: one riding the iris rim (ticks pointing
//   inward, long every 5th) while it grows, and an inner dial ring (r = min(0.82 R, 430 px), the frame centre at full cover) that keeps
//   turning through the cover, so the cover never reads as a dead frame; 9 cream 4-point sparkles + 4 faint round C-ear doodles (an ink-soft
//   rim + one inner C curl, a uniform scale) twinkling + drifting round the centre (spin). The opening = a growing hole from the frame
//   centre with a soft cream inner rim + its own short tick ring that fades as it opens. Detail sizes scale with the iris while it is small.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { wipeAt, EA_PAL } from "./story";
import { hs } from "./ov_kit";

const W = 1080, H = 1920;
const star4 = (r: number) => `M0 ${-r} Q${r * 0.16} ${-r * 0.16} ${r} 0 Q${r * 0.16} ${r * 0.16} 0 ${r} Q${-r * 0.16} ${r * 0.16} ${-r} 0 Q${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`;
/** a ring of n tick marks (round tape measure) about (cx, cy), radius r, inward length L (long every 5th), turned by `spin` */
const tickRing = (key: string, cx: number, cy: number, r: number, n: number, L: number, spin: number, col: string, w: number, op: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + spin, l = i % 5 ? L : L * 1.9, c = Math.cos(a), s = Math.sin(a);
    return <line key={`${key}${i}`} x1={cx + c * r} y1={cy + s * r} x2={cx + c * (r - l)} y2={cy + s * (r - l)} stroke={col} strokeWidth={i % 5 ? w : w * 1.3} strokeLinecap="round" opacity={op} />;
  });
/** a faint cute round C-ear doodle (side +1 = opens left) */
const EarDoodle: React.FC<{ s: number; col: string; fill: string }> = ({ s, col, fill }) => {
  // a D-shaped cartoon ear: the flat side (attachment) on the left, the round outer rim on the right, a soft inner curl hugging the rim
  const outer = `M${-s * 0.35} ${-s * 0.9} C${s * 0.55} ${-s * 1.15} ${s * 0.95} ${-s * 0.35} ${s * 0.7} ${s * 0.35} C${s * 0.5} ${s * 0.95} ${-s * 0.05} ${s * 1.05} ${-s * 0.35} ${s * 0.8} C${-s * 0.5} ${s * 0.3} ${-s * 0.5} ${-s * 0.4} ${-s * 0.35} ${-s * 0.9} Z`;
  const curl = `M${-s * 0.05} ${-s * 0.5} C${s * 0.45} ${-s * 0.62} ${s * 0.62} ${-s * 0.1} ${s * 0.4} ${s * 0.28} C${s * 0.28} ${s * 0.5} ${s * 0.05} ${s * 0.52} ${-s * 0.06} ${s * 0.42}`;
  return (
    <g>
      <path d={outer} fill={fill} stroke={col} strokeWidth={s * 0.13} strokeLinejoin="round" />
      <path d={curl} fill="none" stroke={col} strokeWidth={s * 0.12} strokeLinecap="round" />
    </g>
  );
};

export const TickWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const D = wipeAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const P = EA_PAL, g = D.grow, o = D.open;
  const cx = (D.x0 + (0.5 - D.x0) * g) * W, cy = (D.y0 + (0.5 - D.y0) * g) * H;
  const R = 60 + 1160 * g, hole = 1260 * o;
  const K = Math.min(1, 0.3 + g * 1.4); // detail scale while the iris is small
  const rimTicks = Math.max(20, Math.min(72, Math.round(R / 9)));
  const dialR = Math.min(R * 0.82, 430);
  const stars = Array.from({ length: 9 }, (_, i) => {
    const a = i * 0.7 + D.spin * 1.3 + hs(i, 4) * 2, d = Math.min(R, 880) * (0.1 + 0.66 * hs(i, 5)), tw = 0.5 + 0.5 * Math.sin(f * 0.9 + i * 2.1);
    return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, s: (18 + 22 * hs(i, 6)) * (0.55 + 0.45 * tw) * K, rot: f * 3 + i * 30 };
  });
  const ears = Array.from({ length: 4 }, (_, i) => {
    const a = i * 1.57 + 0.6 - D.spin * 0.8, d = Math.min(R, 900) * (0.3 + 0.28 * hs(i, 8)), tw = 0.5 + 0.5 * Math.sin(f * 0.55 + i * 1.9);
    return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, s: (46 + 18 * hs(i, 9)) * K, op: 0.22 + 0.18 * tw, flip: i % 2 ? -1 : 1, rot: 12 * Math.sin(f * 0.2 + i) };
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="eaWipeG" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={Math.max(R, 200)}>
            <stop offset="0" stopColor={P.wipeB} /><stop offset="0.55" stopColor={P.wipeA} /><stop offset="1" stopColor={P.wipeA} />
          </radialGradient>
          <filter id="eaWipeSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={10} /></filter>
          <mask id="eaWipeHole" maskUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}>
            <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="white" />
            {o > 0 ? <circle cx={W / 2} cy={H / 2} r={hole} fill="black" /> : null}
          </mask>
        </defs>
        <g mask="url(#eaWipeHole)">
          <circle cx={cx} cy={cy} r={R + 10} fill="none" stroke={P.wipeRim} strokeWidth={34} opacity={0.85} filter="url(#eaWipeSoft)" />
          <circle cx={cx} cy={cy} r={R + 5} fill={P.wipeRim} />
          <circle cx={cx} cy={cy} r={R} fill="url(#eaWipeG)" />
          {/* the tape-measure ring on the iris rim (while it is on screen) */}
          {R < 1150 ? tickRing("r", cx, cy, R - 6, rimTicks, 26 * K, D.spin, P.wipeTick, 7 * K, 0.75) : null}
          {/* the inner dial ring: keeps turning through the cover */}
          {g > 0.25 ? tickRing("d", cx, cy, dialR, 60, 30, -D.spin * 1.4, P.wipeTick, 7, 0.45 * Math.min(1, (g - 0.25) / 0.4)) : null}
          {g > 0.25 ? <circle cx={cx} cy={cy} r={dialR + 10} fill="none" stroke={P.wipeTick} strokeWidth={6} opacity={0.3 * Math.min(1, (g - 0.25) / 0.4)} /> : null}
          {ears.map((e, i) => (
            <g key={`e${i}`} transform={`translate(${e.x} ${e.y}) rotate(${e.rot}) scale(${e.flip} 1)`} opacity={e.op}><EarDoodle s={e.s} col={P.wipeTick} fill={P.wipeB} /></g>
          ))}
          {stars.map((s, i) => <path key={`s${i}`} d={star4(s.s)} transform={`translate(${s.x} ${s.y}) rotate(${s.rot})`} fill={P.wipeStar} />)}
        </g>
        {o > 0 ? (
          <g opacity={1 - o}>
            <circle cx={W / 2} cy={H / 2} r={hole} fill="none" stroke={P.wipeRim} strokeWidth={22} />
            {tickRing("h", W / 2, H / 2, hole + 34, 48, 22, D.spin, P.wipeTick, 6, 0.6)}
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
