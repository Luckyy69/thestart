// OWNER: agent b (overlays). THE BUBBLE WIPE (shot 1 -> 2: story wipeAt; global frame; wired by the lead in Brainwash.tsx UNDER the hook
// text, the captions and the watermark). The spec (lead):
//   - 100-106 (wipeAt.grow): as the camera pushes into THE HEAD DOOR (the RIDE C1hook -> C1in), a soft round SKY-BLUE BUBBLE IRIS (BW_PAL
//     wipeA / wipeB, a soft glowing cream rim wipeRim) swells from the door's spot (wipeAt.x0 / y0 = story WIPE_SCR) out over the WHOLE frame
//     by 106 (its centre drifting to the frame centre); inside, round cream-white BUBBLES (wipeBubble: rings with a shine dot) of many sizes
//     drift UP + wobble, slowly swirling (spin), a few twinkles.
//   - 106-116 FULL COVER (the HARD CUT to THE BATH happens under it at 115): never a dead frame (the bubbles keep rising).
//   - 116-121 (wipeAt.open): the iris OPENS from the centre (a soft cream inner rim, a ring of bubbles popping outward). Nothing from 121.
//   - Deterministic; pixel sizes at 1080 x 1920 and scaled; no 1-frame pops; never a black frame; no tube / hose shapes. No hard light shafts.
// BUILT (agent b): the iris = a sky-blue radial disc (wipeB centre -> wipeA edge) with a soft cream glow rim, growing from WIPE_SCR (R 60 ->
//   1220 px: past every corner by 106). Inside: 34 seeded bubbles (cream rings, a faint fill, a shine dot) laid out over a 1300 x 2200 field
//   round the iris centre, rising (each its own speed, wrapping) + wobbling sideways, a slow swirl offset (spin); 6 cream 4-point twinkles.
//   Bubbles are scaled with the iris while it is small (never bigger than the iris). The opening = a growing hole from the frame centre with
//   a soft cream inner rim + a ring of 14 bubbles riding the hole's edge outward and shrinking away ("popping"). No bubble / twinkle is
//   drawn in the watermark corner (x < 440, y 100-270 + its radius): they fade out over 60 px as they drift toward it.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { wipeAt, BW_PAL } from "./story";
import { hs } from "./ov_kit";

const W = 1080, H = 1920;
const star4 = (r: number) => `M0 ${-r} Q${r * 0.16} ${-r * 0.16} ${r} 0 Q${r * 0.16} ${r * 0.16} 0 ${r} Q${-r * 0.16} ${r * 0.16} ${-r} 0 Q${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`;
const FW = 1300, FH = 2200;
/** 0 inside the watermark corner (x < 440, y 100-270, grown by the radius), fading to 1 over 60 px outside it */
const wmFade = (x: number, y: number, r: number) => {
  const dx = Math.max(0, x - (440 + r)), dy = Math.max(0, 100 - r - y, y - (270 + r));
  return Math.min(1, Math.hypot(dx, dy) / 60);
};

const Bubble: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <circle r={r} fill={c} fillOpacity={0.16} stroke={c} strokeOpacity={0.92} strokeWidth={Math.max(2, r * 0.13)} />
    <ellipse cx={-r * 0.38} cy={-r * 0.4} rx={r * 0.22} ry={r * 0.14} transform={`rotate(-35 ${-r * 0.38} ${-r * 0.4})`} fill={c} />
    <circle cx={r * 0.42} cy={r * 0.36} r={r * 0.07} fill={c} fillOpacity={0.8} />
  </g>
);

export const BubbleWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const D = wipeAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const P = BW_PAL, g = D.grow, o = D.open;
  const cx = (D.x0 + (0.5 - D.x0) * g) * W, cy = (D.y0 + (0.5 - D.y0) * g) * H;
  const R = 60 + 1160 * g, hole = 1260 * o;
  const K = Math.min(1, 0.3 + g * 1.4); // detail scale while the iris is small
  const tt = f - 100;
  const bubbles = Array.from({ length: 34 }, (_, i) => {
    const sp = 14 + 22 * hs(i, 3), r0 = 16 + 58 * hs(i, 4) * hs(i, 4);
    const bx = (hs(i, 1) - 0.5) * FW, by0 = (hs(i, 2) - 0.5) * FH;
    const by = ((((by0 - tt * sp + FH / 2) % FH) + FH) % FH) - FH / 2;
    const a = D.spin * 0.5, wx = bx * Math.cos(a) - by * Math.sin(a) * 0.15 + 18 * Math.sin(tt * 0.35 + i * 1.9);
    const r = r0 * K, x = cx + wx * K, y = cy + by * K;
    return { x, y, r, wm: wmFade(x, y, r) };
  });
  const twinkles = Array.from({ length: 6 }, (_, i) => {
    const a = i * 1.05 + D.spin * 1.2 + hs(i, 9) * 2, d = Math.min(R, 860) * (0.15 + 0.6 * hs(i, 10)), tw = 0.5 + 0.5 * Math.sin(f * 0.9 + i * 2.3);
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
    return { x, y, s: (16 + 20 * hs(i, 11)) * (0.6 + 0.4 * tw) * K, rot: f * 3 + i * 30, wm: wmFade(x, y, 20) };
  });
  const pops = o > 0 ? Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + hs(i, 12) * 0.3, d = hole + 30 + 40 * hs(i, 13);
    return { x: W / 2 + Math.cos(a) * d, y: H / 2 + Math.sin(a) * d * 1.05, r: (22 + 26 * hs(i, 14)) * (1 - o) };
  }) : [];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="bwWipeG" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={Math.max(R, 200)}>
            <stop offset="0" stopColor={P.wipeB} /><stop offset="0.7" stopColor={P.wipeA} /><stop offset="1" stopColor={P.wipeA} />
          </radialGradient>
          <filter id="bwWipeSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={10} /></filter>
          <clipPath id="bwWipeClip"><circle cx={cx} cy={cy} r={R} /></clipPath>
          <mask id="bwWipeHole" maskUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}>
            <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="white" />
            {o > 0 ? <circle cx={W / 2} cy={H / 2} r={hole} fill="black" /> : null}
          </mask>
        </defs>
        <g mask="url(#bwWipeHole)">
          <circle cx={cx} cy={cy} r={R + 10} fill="none" stroke={P.wipeRim} strokeWidth={34} opacity={0.85} filter="url(#bwWipeSoft)" />
          <circle cx={cx} cy={cy} r={R + 4} fill={P.wipeRim} />
          <circle cx={cx} cy={cy} r={R} fill="url(#bwWipeG)" />
          <g clipPath="url(#bwWipeClip)">
            {bubbles.map((b, i) => (b.wm < 0.01 ? null : <Bubble key={i} x={b.x} y={b.y} r={b.r} c={P.wipeBubble} o={b.wm} />))}
            {twinkles.map((s, i) => s.wm < 0.01 ? null : <path key={i} d={star4(s.s)} transform={`translate(${s.x} ${s.y}) rotate(${s.rot})`} fill={P.wipeBubble} opacity={s.wm} />)}
          </g>
        </g>
        {o > 0 ? <circle cx={W / 2} cy={H / 2} r={hole} fill="none" stroke={P.wipeRim} strokeWidth={18} strokeOpacity={1 - o} /> : null}
        {pops.map((b, i) => (b.r > 1 && wmFade(b.x, b.y, b.r) > 0.01 ? <Bubble key={i} x={b.x} y={b.y} r={b.r} c={P.wipeBubble} o={(1 - o * 0.6) * wmFade(b.x, b.y, b.r)} /> : null))}
      </svg>
    </AbsoluteFill>
  );
};
