// OWNER: cast + fx. The full-frame overlay, drawn by Blush.tsx OVER the 3D layers (under the captions + watermark):
//   CurtainWipe (story curtainAt(f)): shut (0..1) THE TURN: the hall's red velvet STAGE CURTAINS swoosh in from both sides
//     (716-729), FULLY shut 729-732 (the hard cut to the corridor at 731 hides there), part again 732-750. Each half: heavy
//     pleated velvet (a fold gradient that bunches as the half is drawn open and spreads as it closes), a top + bottom shade, a
//     wavy LEADING EDGE that trails the motion (the cloth lags, a pure function of f), a deep shadow where the halves meet, a
//     gold bullion FRINGE along the hem and a swinging gold rope tassel. Deterministic: a pure function of the frame.
import React from "react";
import { AbsoluteFill } from "remotion";

const W = 1080, H = 1920, FOLDS = 9;
// (cam) the hall velvet (sets_paint): base #b3172c, folds #5c0814, highlight #e2404e, gold #e8b040
const VEL = ["#5c0814", "#8a1020", "#b3172c", "#e2404e", "#b3172c", "#6e0c1a"];

const Half: React.FC<{ side: 1 | -1; e: number; sway: number; id: string }> = ({ side, e, sway, id }) => {
  const pts: string[] = [];
  const n = 24;
  for (let i = 0; i <= n; i++) {
    const y = (i / n) * H, u = i / n;
    const wob = sway * (18 * Math.sin(u * 5.5 + 0.8) + 10 * Math.sin(u * 13 + 2.1)) * (0.4 + 0.6 * u);
    pts.push(`${(side > 0 ? e + wob : W - e - wob).toFixed(1)},${y.toFixed(1)}`);
  }
  const x0 = side > 0 ? 0 : W;
  const d = `M ${x0},0 L ${pts.join(" L ")} L ${x0},${H} Z`;
  const gx1 = side > 0 ? 0 : W, gx2 = side > 0 ? Math.max(40, e) : W - Math.max(40, e);
  const stops: React.ReactNode[] = [];
  for (let k = 0; k < FOLDS; k++) for (let j = 0; j < VEL.length; j++) stops.push(<stop key={`${k}-${j}`} offset={((k + j / VEL.length) / FOLDS).toFixed(4)} stopColor={VEL[j]} />);
  const fx = side > 0 ? 0 : W - e;
  return (
    <g>
      <defs>
        <linearGradient id={`fold${id}`} gradientUnits="userSpaceOnUse" x1={gx1} y1={0} x2={gx2} y2={0}>{stops}</linearGradient>
        <linearGradient id={`shade${id}`} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={H}>
          <stop offset="0" stopColor="#000" stopOpacity={0.4} /><stop offset="0.22" stopColor="#000" stopOpacity={0} /><stop offset="0.8" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={`edge${id}`} gradientUnits="userSpaceOnUse" x1={side > 0 ? e - 90 : W - e + 90} y1={0} x2={side > 0 ? e : W - e} y2={0}>
          <stop offset="0" stopColor="#1a0006" stopOpacity={0} /><stop offset="1" stopColor="#1a0006" stopOpacity={0.55} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#fold${id})`} />
      <path d={d} fill={`url(#shade${id})`} />
      <path d={d} fill={`url(#edge${id})`} />
      <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#2a0208" strokeWidth={6} />
      <rect x={fx} y={H - 96} width={Math.max(0, e)} height={34} fill="#e8b040" />
      <rect x={fx} y={H - 96} width={Math.max(0, e)} height={8} fill="#fff0a0" opacity={0.8} />
      {Array.from({ length: Math.ceil(e / 16) }, (_, i) => <rect key={i} x={fx + i * 16 + 4} y={H - 62} width={9} height={52 + (i % 3) * 6} rx={4} fill={i % 2 ? "#d49a2a" : "#f2c850"} />)}
    </g>
  );
};

export const CurtainWipe: React.FC<{ f: number; shut: number }> = ({ f, shut }) => {
  if (shut <= 0.001) return null;
  const e = (W / 2 + 36) * shut;
  const moving = shut < 0.999 ? 1 : 0.25;
  const sway = moving * Math.sin(f * 0.45) * (0.6 + 0.4 * (1 - shut));
  const tassel = (x: number, y: number, k: number) => (
    <g transform={`translate(${x.toFixed(1)},${y}) rotate(${(6 * Math.sin(f * 0.5 + k)).toFixed(2)})`}>
      <path d="M 0,0 C 30,40 -30,80 0,120" fill="none" stroke="#c8902a" strokeWidth={14} strokeLinecap="round" />
      <path d="M 0,0 C 30,40 -30,80 0,120" fill="none" stroke="#ffe08a" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={0} cy={136} rx={22} ry={20} fill="#e8b040" stroke="#5a3a10" strokeWidth={4} />
      <path d="M -24,150 L -30,230 L 30,230 L 24,150 Z" fill="#e8b040" stroke="#5a3a10" strokeWidth={4} />
      {[-18, -6, 6, 18].map((dx) => <line key={dx} x1={dx} y1={160} x2={dx * 1.2} y2={226} stroke="#a8781a" strokeWidth={3} />)}
    </g>
  );
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <Half side={1} e={e} sway={sway} id="L" />
        <Half side={-1} e={e} sway={-sway} id="R" />
        {shut > 0.5 && <rect x={W / 2 - 40} y={0} width={80} height={H - 96} fill="#1a0006" opacity={0.25 * (shut - 0.5) * 2} />}
        {/* (qa B) the tassels ride ON the cloth (no clamp to the frame edge) and fade in with it: never pop in */}
        <g opacity={Math.min(1, shut * 4) ** 2 * (3 - 2 * Math.min(1, shut * 4))}>
          {tassel(e - 70, 1180, 0)}
          {tassel(W - e + 70, 1180, 1.7)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** (qa A) PORTAL 3's whoosh: cartoon ZOOM LINES streaming out of the portal face's screen point (story PORTAL3_UV) + a warm core
 *  bloom, over the deepest frames of the bounce (story portal3Zoom): the push through the cheek window reads as a deliberate
 *  flight, never as a flat red frame. Deterministic (a pure function of f). */
const sr = (i: number, s: number) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export const PortalZoom: React.FC<{ f: number; k: number; uv: [number, number] }> = ({ f, k, uv }) => {
  if (k <= 0.01) return null;
  const cx = uv[0] * W, cy = uv[1] * H, N = 56, R = 2300, lines: React.ReactNode[] = [];
  for (let i = 0; i < N; i++) {
    const an = (i / N) * Math.PI * 2 + (sr(i, 1) - 0.5) * 0.09, sp = 0.6 + 0.8 * sr(i, 2);
    const ph = ((f * 0.11 * sp + sr(i, 3)) % 1), r0 = 260 + ph * 1100, r1 = r0 + 260 + 420 * sr(i, 4), w = 7 + 12 * sr(i, 5);
    const c = Math.cos(an), s = Math.sin(an), n = -s, m = c;
    const pts = [[cx + c * r0, cy + s * r0], [cx + c * r1 + n * w, cy + s * r1 + m * w], [cx + c * r1 - n * w, cy + s * r1 - m * w]];
    lines.push(<polygon key={i} points={pts.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" ")} fill={i % 3 ? "#ffffff" : "#ffd2c8"} opacity={(0.5 + 0.35 * sr(i, 6)) * Math.min(1, ph * 4) * (1 - ph * 0.6)} />);
  }
  return (
    <AbsoluteFill style={{ opacity: k }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <radialGradient id="pzv" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={R}>
            <stop offset="0" stopColor="#fff2e0" stopOpacity={0.35} /><stop offset="0.12" stopColor="#ffd8c8" stopOpacity={0} />
            <stop offset="0.55" stopColor="#3a0010" stopOpacity={0} /><stop offset="1" stopColor="#3a0010" stopOpacity={0.55} />
          </radialGradient>
        </defs>
        <rect x={0} y={0} width={W} height={H} fill="url(#pzv)" />
        {lines}
      </svg>
    </AbsoluteFill>
  );
};
