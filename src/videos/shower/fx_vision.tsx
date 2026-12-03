// OWNER: cast + fx. The full-frame overlay, drawn by Shower.tsx OVER the 3D layers (under the captions + watermark):
//   CurtainWipe (story curtainAt(f)): THE CURTAIN WIPE (THE TURN). A giant SHOWER CURTAIN (BEAN's own: little rubber ducks +
//   bubbles on pale aqua), chrome RINGS on a rail along the frame top, soft vertical FOLDS, a weighted hem, a crisp ink outline,
//   a billowing edge (its sway dies to 0 as shut -> 1, so the frame is covered 100 % at shut = 1). Closing: the leading (left)
//   edge x = W + 60 - 1200 * shut; opening (out): the trailing (right) edge x = -60 + 1200 * shut. No easing of our own.
// Deterministic: pure functions of the frame. Plain SVG (1080 x 1920 viewBox).
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { Pen } from "../bridge/toon";
import { fxBanner, fxPlus, fxWord } from "./fx_sh";
import { bathAt, clamp01, smooth } from "./story";

const W = 1080, H = 1920, CW = W + 120, INK = "#241726";

/** a wavy vertical edge (top -> bottom) at x, amplitude a, phase ph; pinned by the rings at the top, freer lower down */
const edgePts = (x: number, a: number, ph: number, dir: 1 | -1) => {
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const y = -40 + (i / 24) * (H + 80), k = Math.min(1, (y + 40) / 500);
    pts.push(`${(x + dir * a * k * Math.sin(y / 230 + ph)).toFixed(1)},${y.toFixed(1)}`);
  }
  return pts;
};

const Duck: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-30,4 C-32,-14 -14,-18 2,-10 C6,-26 30,-28 32,-10 C34,0 26,4 20,6 C26,18 10,30 -8,28 C-24,26 -32,18 -30,4 Z" fill="#ffd23a" stroke="#c78a1a" strokeWidth={3} />
    <path d="M31,-12 L44,-8 L31,-3 Z" fill="#ff8a3a" stroke="#c75a1a" strokeWidth={2} />
    <circle cx={22} cy={-15} r={3.4} fill={INK} />
    <path d="M-12,6 C-4,14 8,12 12,4" fill="none" stroke="#e8a92a" strokeWidth={3} strokeLinecap="round" />
  </g>
);

const BUBS: [number, number, number][] = [[200, 60, 18], [232, 92, 10], [40, 220, 16], [70, 250, 9], [150, 170, 12], [282, 160, 8]];

export const CurtainWipe: React.FC<{ f: number; shut: number; n: number; out: boolean }> = ({ f, shut, out }) => {
  if (shut <= 0.001) return null;
  const x0 = out ? -60 + 1200 * shut - CW : W + 60 - 1200 * shut;
  const amp = 26 * Math.min(1, (1 - shut) * 5), ph = f * 0.35;
  const Lp = edgePts(0, amp, ph, 1), Rp = edgePts(CW, amp, ph + 1.3, -1).reverse();
  const body = `M${Lp.join(" L")} L${Rp.join(" L")} Z`;
  const fold = 92;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="cwFold" x1="0" x2={fold} y1="0" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat">
            <stop offset="0" stopColor="#7fc2c9" stopOpacity={0.55} />
            <stop offset="0.35" stopColor="#ffffff" stopOpacity={0.28} />
            <stop offset="0.6" stopColor="#ffffff" stopOpacity={0} />
            <stop offset="1" stopColor="#7fc2c9" stopOpacity={0.55} />
          </linearGradient>
          <linearGradient id="cwShade" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity={0.18} />
            <stop offset="0.75" stopColor="#000000" stopOpacity={0} />
            <stop offset="1" stopColor="#1d4a5a" stopOpacity={0.22} />
          </linearGradient>
          <pattern id="cwPat" width={300} height={300} patternUnits="userSpaceOnUse">
            <Duck x={78} y={86} s={1.25} />
            <Duck x={228} y={236} s={1.25} flip />
            {BUBS.map(([cx, cy, r], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r} fill="#ffffff" fillOpacity={0.55} stroke="#7fbfd0" strokeWidth={2.5} />
                <path d={`M${cx - r * 0.5},${cy - r * 0.2} A${r * 0.55},${r * 0.55} 0 0 1 ${cx - r * 0.1},${cy - r * 0.55}`} fill="none" stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" />
              </g>
            ))}
          </pattern>
          <clipPath id="cwClip"><path d={body} /></clipPath>
        </defs>
        <g transform={`translate(${x0.toFixed(2)} 0)`}>
          <path d={body} fill="#cdeef0" />
          <g clipPath="url(#cwClip)">
            <rect x={-40} y={-40} width={CW + 80} height={H + 80} fill="url(#cwPat)" />
            <rect x={-40} y={-40} width={CW + 80} height={H + 80} fill="url(#cwFold)" />
            <rect x={-40} y={-40} width={CW + 80} height={H + 80} fill="url(#cwShade)" />
            <rect x={-40} y={H - 70} width={CW + 80} height={110} fill="#8fd0d8" />
            <rect x={-40} y={H - 70} width={CW + 80} height={8} fill="#5fa8b4" />
            {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={46 + i * fold} cy={H - 28} r={9} fill="#5fa8b4" />)}
          </g>
          <path d={body} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={-40} y={46} width={CW + 80} height={16} rx={8} fill="#d9dde6" stroke={INK} strokeWidth={5} />
          <rect x={-40} y={49} width={CW + 80} height={4} fill="#ffffff" opacity={0.8} />
          {Array.from({ length: 13 }, (_, i) => {
            const cx = 46 + i * fold;
            return (
              <g key={`r${i}`}>
                <circle cx={cx} cy={76} r={28} fill="none" stroke={INK} strokeWidth={16} />
                <circle cx={cx} cy={76} r={28} fill="none" stroke="#cfd4e0" strokeWidth={9} />
                <path d={`M${cx - 18},60 A24,24 0 0 1 ${cx + 8},52`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------- THE HOOK SIGNS (shot 1): "LA LA LAAA!", THE ARCADE BANNER "CHEAT CODE ACTIVATED", "+100 SINGING" ----------------
// (QA A#2) drawn as a 2D overlay OVER the 3D frame: as 3D soft cards they wrote no depth, so the ink pass drew the curtain rail,
// its rings + the curtain's leading edge THROUGH the letters. Same drawings (fx_sh), same frame placement as before (pinned at
// NDC x, y; width = a fraction of the frame width), canvas at the final 1440 x 2560.
type Sign = { key: string; cw: number; ch: number; x: number; y: number; fw: number; draw: (p: Pen) => void };
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pls = (f: number, f0: number, up: number, hold: number, dn: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, dn));
const signsAt = (f: number): Sign[] => {
  if (f >= 70) return [];
  const out: Sign[] = [], B = bathAt(1, f / 30), pair = Math.floor(f / 2) % 2;
  const la = pls(f, -4, 4, 15, 5);
  if (la > 0.02) out.push({ key: "la", cw: 1024, ch: 384, x: 0.05, y: 0.5, fw: 0.86 * (0.85 + 0.15 * la), draw: (p) => { p.g.globalAlpha = la; fxWord(p, "LA LA LAAA!", ["#ffffff", "#ffd8f8"], { ph: pair, tilt: -0.08, size: 170 }); } });
  if (B.cheat > 0.01) {
    const k = B.cheat, s = (0.35 + 0.65 * k) * (1 + 0.16 * Math.sin(Math.PI * Math.min(1, k)) * (f < 40 ? 1 : 0)), ph = Math.floor(f / 3) % 2;
    out.push({ key: "banner", cw: 1024, ch: 440, x: 0, y: 0.52, fw: 0.8 * s, draw: (p) => { p.g.globalAlpha = Math.min(1, k * 1.6); fxBanner(p, ph); } });
  }
  // "+100 SINGING": screen-LEFT over the curtain cloth (screen-right is where his hand grabs + rides the curtain's edge 44-60)
  if (B.plus > 0.01) {
    const u = clamp01((f - 44) / 22), k = B.plus, s = 0.6 + 0.4 * k + 0.12 * Math.sin(Math.PI * clamp01((f - 44) / 6));
    out.push({ key: "plus", cw: 512, ch: 320, x: -0.56, y: -0.3 + 0.08 * u, fw: 0.38 * s, draw: (p) => { p.g.globalAlpha = k; fxPlus(p); } });
  }
  return out;
};
const OW = 1440, OH = 2560;
export const HookSigns: React.FC<{ f: number }> = ({ f }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const signs = signsAt(f);
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return;
    const g = cv.getContext("2d"); if (!g) return;
    g.clearRect(0, 0, OW, OH);
    for (const S of signsAt(f)) {
      const off = document.createElement("canvas"); off.width = S.cw * 1.5; off.height = S.ch * 1.5;
      const og = off.getContext("2d"); if (!og) continue;
      og.scale(1.5, 1.5);
      S.draw(new Pen(og));
      const w = S.fw * OW, h = (w * S.ch) / S.cw, cx = ((S.x + 1) / 2) * OW, cy = ((1 - S.y) / 2) * OH;
      g.drawImage(off, cx - w / 2, cy - h / 2, w, h);
    }
  }, [f]);
  if (!signs.length) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <canvas ref={ref} width={OW} height={OH} style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};
