// OWNER: cast + fx. The full-frame overlays, drawn by Dizzy.tsx OVER the 3D layers (under the captions + watermark):
//   SwirlOverlay (story swirlAt(f)): swirl (0..1) curly SPIRAL motion lines (inked white curls) + soft swooshes circling round
//     the frame EDGES (the face zone in the middle stays clear, the watermark corner + the caption band are skipped), rotating
//     with ang; a faint lavender vignette (scales with swirl: a light touch over the shot-1 spin, strong at the peak). Every curl
//     orbits continuously (no per-frame re-roll), so nothing strobes; the whole layer fades with swirl.
//   SpinWipe (story wipeAt(f)): k (0..1) a radial ring of speed lines + soft swirl arcs at the frame edges, rotating with the
//     camera roll ang, peaking at the middle of the dissolve so the place change reads as ONE big spin.
// Deterministic: a pure function of the props. Plain SVG (1080 x 1920 viewBox).
import React from "react";
import { AbsoluteFill } from "remotion";

const W = 1080, H = 1920, CX = W / 2, CY = H / 2;
const rnd = (i: number, k: number) => { const x = Math.sin(i * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
/** an inked spiral curl: a path spiralling out of (cx, cy), rot radians, size r px, `turns` turns */
const curl = (cx: number, cy: number, rot: number, r: number, turns: number, dir: number) => {
  let d = "";
  const n = 34;
  for (let i = 0; i <= n; i++) {
    const u = i / n, a = rot + dir * u * turns * Math.PI * 2, rr = r * (0.12 + 0.88 * u);
    d += `${i ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} `;
  }
  return d;
};
const skip = (x: number, y: number) => (x < 520 && y < 330) || (x > 140 && x < 940 && y > 1380 && y < 1860) || (Math.abs(x - CX) < 330 && Math.abs(y - 780) < 560);

export const SwirlOverlay: React.FC<{ f: number; swirl: number; ang: number }> = ({ swirl, ang }) => {
  if (swirl <= 0.001) return null;
  const items: React.ReactNode[] = [];
  const N = 18;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + ang * 0.35 + rnd(i, 1) * 0.3, rx = 505 + 20 * rnd(i, 2), ry = 905 + 25 * rnd(i, 3);
    const x = CX + Math.cos(a) * rx, y = CY + Math.sin(a) * ry;
    if (skip(x, y)) continue;
    const r = 52 + 46 * rnd(i, 4), rot = ang * (i % 2 ? 1.4 : -1.2) + i, dir = i % 2 ? 1 : -1, d = curl(x, y, rot, r, 1.45 + 0.4 * rnd(i, 5), dir);
    items.push(<g key={i} opacity={Math.min(1, swirl * 1.15) * (0.7 + 0.3 * rnd(i, 6))}>
      <path d={d} stroke="#241726" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={i % 3 === 0 ? "#ffe9ff" : "#ffffff"} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>);
  }
  // soft swooshes: long low arcs circling the edge ellipse
  const swooshes: React.ReactNode[] = [];
  for (let i = 0; i < 7; i++) {
    const a0 = ang * 0.6 + (i / 7) * Math.PI * 2, a1 = a0 + 0.55, rx = 478 + 10 * i % 3 * 6, ry = 880;
    const p0 = [CX + Math.cos(a0) * rx, CY + Math.sin(a0) * ry], p1 = [CX + Math.cos(a1) * rx, CY + Math.sin(a1) * ry];
    if (skip(p0[0], p0[1]) && skip(p1[0], p1[1])) continue;
    swooshes.push(<path key={i} d={`M${p0[0]} ${p0[1]} A${rx} ${ry} 0 0 1 ${p1[0]} ${p1[1]}`} stroke="#fff3ff" strokeWidth={22 - (i % 3) * 5} fill="none" strokeLinecap="round" opacity={0.3 * swirl} />);
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="dzv" cx="50%" cy="50%" r="72%">
            <stop offset="55%" stopColor="#b48cf0" stopOpacity="0" />
            <stop offset="100%" stopColor="#8a5ad8" stopOpacity="0.5" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#dzv)" opacity={Math.min(1, swirl * 1.1)} />
        {swooshes}
        {items}
      </svg>
    </AbsoluteFill>
  );
};

export const SpinWipe: React.FC<{ f: number; k: number; ang: number }> = ({ k, ang }) => {
  if (k <= 0.001) return null;
  const lines: React.ReactNode[] = [];
  const N = 44;
  for (let i = 0; i < N; i++) {
    const a = ang * 0.5 + (i / N) * Math.PI * 2 + 0.08 * rnd(i, 7), r0 = 0.66 + 0.1 * rnd(i, 8), r1 = r0 + 0.16 + 0.22 * rnd(i, 9), cs = Math.cos(a), sn = Math.sin(a);
    // a slightly curved streak (a short arc along the rotation direction)
    const a1 = a + 0.1 + 0.08 * rnd(i, 10), x0 = CX + cs * 560 * r0, y0 = CY + sn * 990 * r0, x1 = CX + Math.cos(a1) * 560 * r1, y1 = CY + Math.sin(a1) * 990 * r1;
    lines.push(<path key={i} d={`M${x0.toFixed(0)} ${y0.toFixed(0)} L${x1.toFixed(0)} ${y1.toFixed(0)}`} stroke={i % 3 ? "#fff6dc" : "#ffffff"} strokeWidth={9 + 12 * rnd(i, 11)} strokeLinecap="round" opacity={(0.55 + 0.35 * rnd(i, 12)) * k} />);
  }
  const arcs: React.ReactNode[] = [];
  for (let i = 0; i < 5; i++) {
    const a0 = ang * 1.0 + (i / 5) * Math.PI * 2, a1 = a0 + 0.9, rx = 500 - 12 * i, ry = 890 - 20 * i;
    arcs.push(<path key={i} d={`M${CX + Math.cos(a0) * rx} ${CY + Math.sin(a0) * ry} A${rx} ${ry} 0 0 1 ${CX + Math.cos(a1) * rx} ${CY + Math.sin(a1) * ry}`} stroke="#fff3d8" strokeWidth={34 - 4 * i} fill="none" strokeLinecap="round" opacity={0.3 * k} />);
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="dzw" cx="50%" cy="50%" r="70%">
            <stop offset="45%" stopColor="#fff2d0" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffe9b8" stopOpacity="0.55" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#dzw)" opacity={k} />
        {arcs}
        {lines}
      </svg>
    </AbsoluteFill>
  );
};
