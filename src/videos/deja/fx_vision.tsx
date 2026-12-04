// OWNER: cast + fx. The full-frame overlays, drawn by Deja.tsx OVER the 3D layers (under the captions + watermark):
//   BrainIris (story irisAt(f), 29-43): Deja.tsx CLIPS the Brain HQ layer to the circle (r, cx, cy); this draws the iris RIM on that
//     circle edge: a band of soft PINK BRAIN FOLDS (48 scalloped gyri with an ink outline on both sides, fold squiggles, a highlight),
//     a warm glow just inside (toward HQ) and a cool shadow just outside (toward the street): "we dive INTO his brain". The band
//     follows r exactly (its width eases with r: no jumps); a slow wobble phase (pure function of f).
//   ScanWipe (story scanAt(f)): a HOT disc (white-gold core -> the scan's orange) bursts from the frontal lobe (cx, cy) with a bright
//     rim, two scan rings + sparks; COVERS THE FRAME at cover = 1; then (out) a hole of radius r opens and the hot ring sweeps out.
//     A faint film grain over the glow kills gradient banding at 1440 x 2560.
// Deterministic: pure functions of the frame. Plain SVG (1080 x 1920 viewBox).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SCANWIPE } from "./story";

const W = 1080, H = 1920, INK = "#241726", N = 48;

/** a closed scalloped ring path (radius r, lobe depth a, phase ph), as an SVG path string */
const scallop = (cx: number, cy: number, r: number, a: number, ph: number, n = N) => {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a0 = ((i + ph) / n) * Math.PI * 2, a1 = ((i + 1 + ph) / n) * Math.PI * 2, am = (a0 + a1) / 2;
    const P0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r], P1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r];
    const C = [cx + Math.cos(am) * (r + a), cy + Math.sin(am) * (r + a)];
    d += (i ? "" : `M${P0[0].toFixed(1)},${P0[1].toFixed(1)}`) + `Q${C[0].toFixed(1)},${C[1].toFixed(1)} ${P1[0].toFixed(1)},${P1[1].toFixed(1)}`;
  }
  return d + "Z";
};

export const BrainIris: React.FC<{ f: number; r: number; cx: number; cy: number }> = ({ f, r, cx, cy }) => {
  if (r <= 0.5) return null;
  const w = Math.min(58, 0.4 * r), ph = 0.25 * Math.sin(f * 0.21), ro = r + w / 2, ri = Math.max(0, r - w / 2), lob = Math.min(16, 0.3 * w);
  const outer = scallop(cx, cy, ro - lob * 0.4, lob, ph), inner = scallop(cx, cy, ri + lob * 0.4, -lob, ph + 0.5);
  // the fold squiggles: one curved fold per lobe, from the inner edge into the band
  let folds = "";
  for (let i = 0; i < N; i++) {
    const am = ((i + 0.5 + ph) / N) * Math.PI * 2, s = i % 2 ? 1 : -1, r0 = ri + w * 0.18, r1 = ri + w * 0.7, b = (Math.PI * 2 * 0.22) / N;
    const p = (rr: number, aa: number) => `${(cx + Math.cos(aa) * rr).toFixed(1)},${(cy + Math.sin(aa) * rr).toFixed(1)}`;
    folds += `M${p(r0, am)}Q${p((r0 + r1) / 2, am + s * b)} ${p(r1, am - s * b * 0.5)}`;
  }
  const id = `bi${f}`;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id={`${id}in`} cx={cx} cy={cy} r={Math.max(1, r)} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, 1 - 90 / Math.max(r, 1))} stopColor="#ffb070" stopOpacity={0} />
            <stop offset={1} stopColor="#ffb070" stopOpacity={0.55} />
          </radialGradient>
          <radialGradient id={`${id}out`} cx={cx} cy={cy} r={r + 140} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, r / (r + 140) - 0.001)} stopColor="#1a2450" stopOpacity={0} />
            <stop offset={r / (r + 140)} stopColor="#1a2450" stopOpacity={0.5} />
            <stop offset={1} stopColor="#1a2450" stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${id}pk`} cx={cx} cy={cy} r={ro + lob} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, ri / (ro + lob))} stopColor="#ffc2d6" />
            <stop offset={Math.max(0, (r + w * 0.1) / (ro + lob))} stopColor="#ff94b8" />
            <stop offset={1} stopColor="#e2678f" />
          </radialGradient>
        </defs>
        {/* the warm glow inside (HQ) + the cool shadow outside (street) */}
        <circle cx={cx} cy={cy} r={Math.max(0, r)} fill={`url(#${id}in)`} />
        <circle cx={cx} cy={cy} r={r + 140} fill={`url(#${id}out)`} />
        {/* the pink band: outer scallop minus inner scallop (evenodd), with ink on both edges */}
        <path d={outer + inner} fill={`url(#${id}pk)`} fillRule="evenodd" stroke={INK} strokeWidth={Math.min(8, 0.08 * w + 3)} strokeLinejoin="round" />
        <path d={folds} fill="none" stroke="#c24f78" strokeWidth={Math.min(5, 0.06 * w + 1.5)} strokeLinecap="round" />
        {/* a soft highlight arc on the band's upper-left */}
        <circle cx={cx} cy={cy} r={r + w * 0.12} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={Math.min(7, 0.1 * w)} strokeLinecap="round"
          strokeDasharray={`${(Math.PI * 2 * (r + w * 0.12) * 0.12).toFixed(1)} ${(Math.PI * 2 * (r + w * 0.12)).toFixed(1)}`} transform={`rotate(196 ${cx} ${cy})`} />
      </svg>
    </AbsoluteFill>
  );
};

const GRAIN = (id: string) => (
  <filter id={id} x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={3} result="n" />
    <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.9  0 0 0 0 0.7  0 0 0 0.06 0" />
  </filter>
);

export const ScanWipe: React.FC<{ f: number; cover: number; out: boolean; r: number; cx: number; cy: number }> = ({ f, cover, out, r, cx, cy }) => {
  if (cover <= 0.001) return null;
  const id = `sw${f}`, full = r >= 5000, R = Math.min(r, 2600), GR = full ? 1500 : Math.max(60, R);
  // QA-B: the opening starts on the full cover's own white-gold gradient and eases to the orange over 586-593 (it popped at 586)
  const hold = out ? 1 - Math.min(1, Math.max(0, (f - SCANWIPE.shut1) / 7)) ** 2 * (3 - 2 * Math.min(1, Math.max(0, (f - SCANWIPE.shut1) / 7))) : 0;
  const hx = SCANWIPE.c0[0] * W, hy = SCANWIPE.c0[1] * H;
  // spark positions round the rim (seeded, turning slowly)
  const sparks = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + f * 0.05 + Math.sin(i * 7.1) * 0.3, rr = R + (out ? 30 : -30) + 30 * Math.sin(i * 3.3 + f * 0.4), s = 14 + 10 * ((i * 37) % 5) / 4;
    return { x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr, s };
  });
  const star = (x: number, y: number, s: number) => `M${x},${y - s}L${x + s * 0.22},${y - s * 0.22}L${x + s},${y}L${x + s * 0.22},${y + s * 0.22}L${x},${y + s}L${x - s * 0.22},${y + s * 0.22}L${x - s},${y}L${x - s * 0.22},${y - s * 0.22}Z`;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          {/* closing: hot white-gold at the burst's centre -> orange at its rim; opening: bright at the hole's edge -> deep orange out */}
          <radialGradient id={`${id}g`} cx={cx} cy={cy} r={GR} gradientUnits="userSpaceOnUse">
            {out ? <>
              <stop offset={0} stopColor="#fff6d0" />
              <stop offset={Math.min(0.98, R / GR)} stopColor="#fff2a8" />
              <stop offset={Math.min(0.99, R / GR + 0.02)} stopColor="#ffc24a" />
              <stop offset={1} stopColor="#ff8a1a" />
            </> : <>
              <stop offset={0} stopColor="#fffbe8" />
              <stop offset={0.35} stopColor="#fff2a8" />
              <stop offset={0.75} stopColor="#ffb02a" />
              <stop offset={1} stopColor="#ff7a1a" />
            </>}
          </radialGradient>
          {out && <radialGradient id={`${id}o`} cx={cx} cy={cy} r={R + 900} gradientUnits="userSpaceOnUse">
            <stop offset={R / (R + 900)} stopColor="#fff2a8" />
            <stop offset={Math.min(0.999, (R + 120) / (R + 900))} stopColor="#ffb02a" />
            <stop offset={1} stopColor="#ff6a10" />
          </radialGradient>}
          {out && hold > 0.001 && <radialGradient id={`${id}h`} cx={hx} cy={hy} r={1500} gradientUnits="userSpaceOnUse">
            <stop offset={0} stopColor="#fffbe8" />
            <stop offset={0.35} stopColor="#fff2a8" />
            <stop offset={0.75} stopColor="#ffb02a" />
            <stop offset={1} stopColor="#ff7a1a" />
          </radialGradient>}
          <mask id={`${id}m`}><rect x={0} y={0} width={W} height={H} fill="#fff" /><circle cx={cx} cy={cy} r={R} fill="#000" /></mask>
          <clipPath id={`${id}c`}>{out ? <rect x={0} y={0} width={W} height={H} /> : <circle cx={cx} cy={cy} r={full ? 1e4 : R} />}</clipPath>
          {GRAIN(`${id}n`)}
          <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={18} /></filter>
        </defs>
        {out
          ? <>
            <rect x={0} y={0} width={W} height={H} fill={`url(#${id}o)`} mask={`url(#${id}m)`} />
            {hold > 0.001 && <rect x={0} y={0} width={W} height={H} fill={`url(#${id}h)`} opacity={hold} mask={`url(#${id}m)`} />}
          </>
          : full ? <rect x={0} y={0} width={W} height={H} fill={`url(#${id}g)`} /> : <circle cx={cx} cy={cy} r={R} fill={`url(#${id}g)`} />}
        {/* the scan rings inside the hot area (closing) */}
        {!out && !full && [0.55, 0.8].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke="#fffbe0" strokeOpacity={0.5} strokeWidth={6} />)}
        {/* the hot rim: a soft glow + a crisp bright line */}
        {!full && <circle cx={cx} cy={cy} r={R} fill="none" stroke="#ffd860" strokeWidth={60} strokeOpacity={0.75} filter={`url(#${id}b)`} />}
        {!full && <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fffbe8" strokeWidth={10} />}
        {!full && sparks.map((s, i) => <path key={i} d={star(s.x, s.y, s.s)} fill="#ffffff" opacity={0.9} />)}
        {/* film grain over the glow (kills banding) */}
        <rect x={0} y={0} width={W} height={H} filter={`url(#${id}n)`} clipPath={`url(#${id}c)`} mask={out ? `url(#${id}m)` : undefined} />
      </svg>
    </AbsoluteFill>
  );
};
