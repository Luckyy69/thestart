// OWNER: cast + fx. The full-frame overlay, drawn by Nostril.tsx OVER the 3D layers (under the captions + watermark):
//   NoseIris (story irisAt(f), 642-656, after "side..." 630): Nostril.tsx CLIPS the tilted-HQ layer to the circle (r, cx, cy); this
//     draws the iris RIM on that circle edge: a band of soft PINK NOSTRIL WALL (a fleshy, gently lobed ring: ink on both edges, a
//     lighter inner lip, a wet highlight), a warm glow just inside (the HQ), a cool moonlit shadow just outside (the bedroom), + a ring of
//     comic NOSE HAIRS (little curly tufts rooted on the rim, bending OUTWARD more as we fly in): "we dive INTO his nostril". The band
//     follows r exactly (its width eases with r: no jumps); a slow wobble (pure function of f). Gone at 656 (r past the corners).
// Deterministic: pure functions of the frame. Plain SVG (1080 x 1920 viewBox).
import React from "react";
import { AbsoluteFill } from "remotion";

const W = 1080, H = 1920, INK = "#241726", N = 9;
const rnd = (s: number, k: number) => { const x = Math.sin(s * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
const pt = (cx: number, cy: number, r: number, a: number) => `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
/** a closed, softly lobed ring (radius r, lobe depth a, n lobes, phase ph) as an SVG path */
const lobed = (cx: number, cy: number, r: number, a: number, ph: number, n = N) => {
  let d = "";
  const M = 72;
  for (let i = 0; i <= M; i++) {
    const t = (i / M) * Math.PI * 2, rr = r + a * Math.sin(n * t + ph) + 0.5 * a * Math.sin(3 * t - 2 * ph);
    d += (i ? "L" : "M") + pt(cx, cy, rr, t);
  }
  return d + "Z";
};

export const NoseIris: React.FC<{ f: number; r: number; cx: number; cy: number }> = ({ f, r, cx, cy }) => {
  if (r <= 0.5) return null;
  const w = Math.min(72, 14 + 0.3 * r), ph = 0.35 * Math.sin(f * 0.23), lob = Math.min(7, 0.08 * w + 1.5);
  const ro = r + w / 2, ri = Math.max(0, r - w / 2);
  const outer = lobed(cx, cy, ro, lob, ph), inner = lobed(cx, cy, ri, lob * 0.7, ph + 1.1);
  const id = `ni${f}`, sw = Math.min(8, 0.08 * w + 3);
  // the NOSE HAIRS: curly tufts rooted on the outer half of the band, bending outward (more as r grows)
  const bend = Math.min(1, 0.25 + r / 700), hl = Math.min(120, 18 + 0.16 * r);
  let hairs = "";
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.35 * (rnd(5, i) - 0.5) + 0.02 * ph, L = hl * (0.7 + 0.5 * rnd(7, i)), s = i % 2 ? 1 : -1;
    for (let k = 0; k < 3; k++) {
      const a0 = a + (k - 1) * 0.035, r0 = r + w * 0.1, r1 = r0 + L * (0.55 + 0.25 * k), c = a0 + s * 0.12 * bend * (1 + k * 0.5);
      hairs += `M${pt(cx, cy, r0, a0)}Q${pt(cx, cy, (r0 + r1) / 2, c)} ${pt(cx, cy, r1, a0 + s * 0.2 * bend + 0.02 * Math.sin(f * 0.6 + i))}`;
    }
  }
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id={`${id}in`} cx={cx} cy={cy} r={Math.max(1, r)} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, 1 - 110 / Math.max(r, 1))} stopColor="#ffc890" stopOpacity={0} />
            <stop offset={1} stopColor="#ffc890" stopOpacity={0.55} />
          </radialGradient>
          <radialGradient id={`${id}out`} cx={cx} cy={cy} r={r + 170} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, r / (r + 170) - 0.001)} stopColor="#141c48" stopOpacity={0} />
            <stop offset={r / (r + 170)} stopColor="#141c48" stopOpacity={0.55} />
            <stop offset={1} stopColor="#141c48" stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${id}pk`} cx={cx} cy={cy} r={ro + lob} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, ri / (ro + lob))} stopColor="#ffd0d8" />
            <stop offset={Math.max(0, (r - w * 0.05) / (ro + lob))} stopColor="#ff9aac" />
            <stop offset={1} stopColor="#c8506a" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={Math.max(0, r)} fill={`url(#${id}in)`} />
        <circle cx={cx} cy={cy} r={r + 170} fill={`url(#${id}out)`} />
        <path d={outer + inner} fill={`url(#${id}pk)`} fillRule="evenodd" stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        <path d={lobed(cx, cy, ri + w * 0.2, lob * 0.6, ph + 1.1)} fill="none" stroke="#ffe4ea" strokeOpacity={0.7} strokeWidth={Math.min(6, 0.07 * w + 1)} />
        <circle cx={cx} cy={cy} r={r + w * 0.05} fill="none" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={Math.min(8, 0.1 * w)} strokeLinecap="round"
          strokeDasharray={`${(Math.PI * 2 * (r + w * 0.05) * 0.1).toFixed(1)} ${(Math.PI * 2 * (r + w * 0.05)).toFixed(1)}`} transform={`rotate(205 ${cx} ${cy})`} />
        {r > 30 && <path d={hairs} fill="none" stroke={INK} strokeWidth={Math.min(6, 2 + 0.012 * r)} strokeLinecap="round" />}
        {r > 30 && <path d={hairs} fill="none" stroke="#5a3a2a" strokeWidth={Math.min(3, 1 + 0.006 * r)} strokeLinecap="round" />}
      </svg>
    </AbsoluteFill>
  );
};
