// OWNER: cast + fx. The full-frame overlay, drawn by Chili.tsx OVER the 3D layers (under the captions + watermark):
//   LeafWipe (story leafAt(f)): THE TURN. shut (0..1) big glossy JUNGLE LEAVES sweep in and close over the frame: two huge
//     banana leaves (from the left + the bottom), a giant monstera (from the right), two more from the corners, overlapping, +
//     little chili-bush sprigs with red peppers + white star flowers riding the leading edges (veins, a glossy highlight, a darker
//     underside, ink outlines; cool blue-green with a warm rim on the leading edges = the jungle's low sun arriving first). A dark
//     leafy backing fades in under them as they close, so the frame is covered 100 % during 493-500 (the hard cut at 497 hides
//     there: not one pixel of the street shows), then they PART fast (ease-out: swept off past the edges with a little
//     flutter) so the jungle shows on "Now" (502: >= 60 % open). Two-drawing flutter on frame pairs, never a per-frame strobe.
// Deterministic: pure functions of the frame. Plain SVG (1080 x 1920 viewBox).
import React from "react";
import { AbsoluteFill } from "remotion";

const W = 1080, H = 1920;
const INK = "#10261a";
type Leaf = { id: string; kind: "banana" | "monstera"; base: [number, number]; ang: number; L: number; Wd: number; from: [number, number]; spin: number; sprig?: boolean; ph: number };
// the closed layout (shut = 1): together they cover the frame; `from` = where the base sits when open (off-frame)
const LEAVES: Leaf[] = [
  { id: "tl", kind: "banana", base: [-260, -160], ang: 40, L: 1500, Wd: 760, from: [-1500, -900], spin: -25, ph: 0.3 },
  { id: "br", kind: "banana", base: [1340, 2080], ang: -140, L: 1600, Wd: 820, from: [2300, 2900], spin: 20, ph: 1.1 },
  { id: "bot", kind: "banana", base: [620, 2260], ang: -96, L: 2050, Wd: 980, from: [640, 3900], spin: -12, sprig: true, ph: 2.0 },
  { id: "left", kind: "banana", base: [-330, 1560], ang: -52, L: 2250, Wd: 1120, from: [-1900, 2500], spin: -18, sprig: true, ph: 0.7 },
  { id: "right", kind: "monstera", base: [1420, 520], ang: 172, L: 1650, Wd: 1500, from: [2900, 300], spin: 22, sprig: true, ph: 1.6 },
];
const f1 = (v: number) => Math.round(v * 10) / 10;
/** a leaf outline (local: base at 0,0, tip at L,0) */
const outline = (L: number, Wd: number, kind: Leaf["kind"]) => {
  const n = 40, top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, sh = kind === "monstera" ? Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.08)), 0.7) * (1 - 0.25 * u) : Math.pow(Math.sin(Math.PI * u), 0.85) * (1 - 0.1 * u);
    const lobe = kind === "monstera" ? 1 + 0.05 * Math.sin(u * 40) : 1;
    const y = (Wd / 2) * sh * lobe, x = L * u;
    top.push(`${f1(x)},${f1(-y)}`); bot.push(`${f1(x)},${f1(y * 0.96)}`);
  }
  return `M0,0 L${top.join(" L")} L${bot.reverse().join(" L")} Z`;
};
const halfW = (L: number, Wd: number, kind: Leaf["kind"], u: number) => (kind === "monstera" ? (Wd / 2) * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.08)), 0.7) * (1 - 0.25 * u) : (Wd / 2) * Math.pow(Math.sin(Math.PI * u), 0.85) * (1 - 0.1 * u));

const Pepper: React.FC<{ x: number; y: number; r: number; s: number }> = ({ x, y, r, s }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d="M-16,0 C-22,50 -8,100 22,128 C26,131 26,124 22,118 C6,92 14,46 16,0 Q0,-6 -16,0 Z" fill="#e8241e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-9,10 C-13,45 -5,80 8,100" stroke="#ffb0a0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
    <path d="M-20,2 L-12,12 L-4,4 L4,13 L12,4 L20,12 L22,0 Q0,-12 -20,2 Z" fill="#4aa83a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M0,-4 Q2,-20 12,-26" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M0,-4 Q2,-20 12,-26" stroke="#4aa83a" strokeWidth={4.5} fill="none" strokeLinecap="round" />
  </g>
);
const Flower: React.FC<{ x: number; y: number; s: number; r: number }> = ({ x, y, s, r }) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? 9 : 26; pts.push(`${f1(Math.cos(a) * rr)},${f1(Math.sin(a) * rr)}`); }
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
      <polygon points={pts.join(" ")} fill="#fffaf2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <circle r={7} fill="#ffd23a" stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** a little chili-bush sprig (small glossy leaves, two red peppers, two white star flowers) at the leaf tip (local coords) */
const Sprig: React.FC<{ x: number; y: number; ph: number }> = ({ x, y, ph }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(ph ? 4 : -3)})`}>
    <path d="M-60,0 Q40,-10 150,-40" stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M-60,0 Q40,-10 150,-40" stroke="#3a7a2a" strokeWidth={8} fill="none" strokeLinecap="round" />
    {[[10, -10, -40], [70, -24, 30], [120, -36, -55], [150, -42, 15]].map(([px, py, r], i) => (
      <g key={i} transform={`translate(${px} ${py}) rotate(${r})`}>
        <path d="M0,0 C20,-20 60,-22 90,0 C60,22 20,20 0,0 Z" fill={i % 2 ? "#2f8a4a" : "#3aa85a"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M6,0 L80,0" stroke="#9ae0a8" strokeWidth={3} />
      </g>
    ))}
    <Pepper x={30} y={-6} r={-8} s={1.0} />
    <Pepper x={96} y={-30} r={12} s={0.85} />
    <Flower x={60} y={-46} s={1.1} r={ph ? 8 : 0} />
    <Flower x={150} y={-70} s={0.9} r={ph ? -6 : 4} />
  </g>
);

const LeafG: React.FC<{ L: Leaf; shut: number; f: number }> = ({ L: lf, shut, f }) => {
  // closing: eased in; parting: story leafAt's cubic ease-out alone (27 % open at 500, 49 % at 501, 66 % on "Now" 502)
  const open = 1 - shut, ph = Math.floor(f / 2) % 2;
  const bx = lf.base[0] + (lf.from[0] - lf.base[0]) * open, by = lf.base[1] + (lf.from[1] - lf.base[1]) * open;
  const flutter = (ph ? 1.2 : -1.2) * Math.sin(lf.ph * 3) * Math.min(1, 4 * shut * open);
  const ang = lf.ang + lf.spin * open + flutter;
  const Lh = lf.L, Wd = lf.Wd, d = outline(Lh, Wd, lf.kind), gid = `lg_${lf.id}`;
  // side veins (curving out from the midrib toward the tip), banana tears, monstera slits
  const veins: string[] = [], tears: string[] = [];
  const nv = lf.kind === "monstera" ? 9 : 16;
  for (let i = 1; i < nv; i++) {
    const u = i / nv, x0 = Lh * u, hw = halfW(Lh, Wd, lf.kind, Math.min(1, u + 0.06)) * 0.92;
    for (const sd of [-1, 1]) veins.push(`M${f1(x0)},0 Q${f1(x0 + hw * 0.35)},${f1(sd * hw * 0.5)} ${f1(x0 + hw * 0.55)},${f1(sd * hw)}`);
  }
  if (lf.kind === "banana") for (const [u, sd] of [[0.32, -1], [0.55, 1], [0.7, -1], [0.43, 1]] as const) { const x0 = Lh * u, hw = halfW(Lh, Wd, "banana", u + 0.04); tears.push(`M${f1(x0 + hw * 0.55)},${f1(sd * hw * 0.98)} L${f1(x0 + hw * 0.32)},${f1(sd * hw * 0.55)}`); }
  else for (let i = 1; i < 7; i++) { const u = 0.15 + i * 0.11, x0 = Lh * u, hw = halfW(Lh, Wd, "monstera", u + 0.05); for (const sd of [-1, 1]) tears.push(`M${f1(x0 + hw * 0.42)},${f1(sd * hw * 0.97)} Q${f1(x0 + hw * 0.22)},${f1(sd * hw * 0.62)} ${f1(x0 + hw * 0.05)},${f1(sd * hw * 0.38)}`); }
  return (
    <g transform={`translate(${f1(bx)} ${f1(by)}) rotate(${f1(ang)})`}>
      <defs>
        <linearGradient id={gid} x1="0" y1={-Wd / 2} x2="0" y2={Wd / 2} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7ad89a" />
          <stop offset="0.38" stopColor="#3a9a64" />
          <stop offset="0.72" stopColor="#24704c" />
          <stop offset="1" stopColor="#123e30" />
        </linearGradient>
      </defs>
      {/* a soft drop shadow on what is under it */}
      <path d={d} transform="translate(26 30)" fill="#06140e" opacity={0.35} />
      <path d={d} fill={`url(#${gid})`} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {/* the warm low-sun rim on the leading edge (the tip half) */}
      <path d={d} fill="none" stroke="#ffd27a" strokeWidth={7} opacity={0.75} strokeDasharray={`0 ${f1(Lh * 0.55)} ${f1(Lh * 1.3)} 99999`} />
      <path d={veins.join(" ")} stroke="#a8f0b8" strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />
      <path d={tears.join(" ")} stroke={lf.kind === "monstera" ? "#164832" : "#1c5a3c"} strokeWidth={lf.kind === "monstera" ? 15 : 6} opacity={0.85} fill="none" strokeLinecap="round" />
      <path d={`M0,0 L${f1(Lh * 0.97)},0`} stroke="#c8f4c8" strokeWidth={16} strokeLinecap="round" />
      <path d={`M0,0 L${f1(Lh * 0.97)},0`} stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      {/* a glossy highlight streak */}
      <path d={`M${f1(Lh * 0.18)},${f1(-Wd * 0.2)} Q${f1(Lh * 0.45)},${f1(-Wd * 0.3)} ${f1(Lh * 0.72)},${f1(-Wd * 0.16)}`} stroke="#ffffff" strokeWidth={22} opacity={0.22} fill="none" strokeLinecap="round" />
      {lf.sprig && <Sprig x={Lh * 0.86} y={-Wd * 0.05} ph={ph} />}
    </g>
  );
};

export const LeafWipe: React.FC<{ f: number; shut: number }> = ({ f, shut }) => {
  if (shut <= 0.001) return null;
  // the leafy backing (under the leaves) fades in as they close: the frame is fully covered from shut 0.97
  const back = Math.max(0, Math.min(1, (shut - 0.82) / 0.15));
  const ph = Math.floor(f / 2) % 2;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        {back > 0 && (
          <g opacity={back}>
            <rect x={0} y={0} width={W} height={H} fill="#163e2c" />
            {Array.from({ length: 14 }, (_, i) => {
              const x = ((i * 397) % 1180) - 50, y = ((i * 613) % 2020) - 50, r = (i * 37) % 360;
              return <path key={i} transform={`translate(${x} ${y}) rotate(${r + (ph ? 2 : 0)})`} d="M0,0 C120,-140 380,-150 520,0 C380,150 120,140 0,0 Z" fill={i % 2 ? "#1f5a3c" : "#24684a"} stroke={INK} strokeWidth={8} />;
            })}
          </g>
        )}
        {LEAVES.map((lf) => <LeafG key={lf.id} L={lf} shut={shut} f={f} />)}
      </svg>
    </AbsoluteFill>
  );
};
