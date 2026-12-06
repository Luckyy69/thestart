// OWNER: cast + fx. The full-frame overlay, drawn by Weight.tsx OVER the 3D layers (under the captions + watermark):
//   TummyIris (story irisAt(f), 495-509, after "part." 493; "When" 509 lands on the fat lab): Weight.tsx CLIPS the fat-lab layer to the
//     circle (r, cx, cy: centred on BEAN's tummy); this draws the iris RIM on that circle edge as BEAN's PYJAMA FABRIC: a soft blue band
//     with little yellow moons + stars, a stitched hem on both edges (white running stitch), gentle scalloped folds, ink on both edges, a
//     highlight, and one big pyjama BUTTON riding the rim; a warm lab-pink glow just inside (the fat lab) and the sunny bedroom's warm gold
//     just outside; + three little riders flying outward on the rim (a WATER DROPLET, a CO2 TRIO, a sparkle; frame-pair bobs). The band
//     follows r exactly (its width eases with r: no jumps; r grows <= 12 % of the frame per frame: story trap); a slow wobble phase (pure
//     function of f). Gone at 509 (r is past the corners).
// Deterministic: pure functions of the frame. Plain SVG (1080 x 1920 viewBox).
import React from "react";
import { AbsoluteFill } from "remotion";

const W = 1080, H = 1920, INK = "#241726", N = 40;
const PJ = "#86a8e6", PJ_DK = "#5a78c0", PJ_HI = "#b8ccf4", MOON = "#ffe27a";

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
/** a 5-point star path at (x, y) radius s */
const star = (x: number, y: number, s: number, rot: number) => {
  let d = "";
  for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? s * 0.45 : s; d += `${i ? "L" : "M"}${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`; }
  return d + "Z";
};

/** a little water droplet rider (centre x, y; height h; heading rot deg; bob 0/1) */
const Drop: React.FC<{ x: number; y: number; h: number; rot: number; bob: number }> = ({ x, y, h, rot, bob }) => {
  const sw = Math.max(1.5, h * 0.05), e = h * 0.09;
  return (
    <g transform={`translate(${x.toFixed(1)} ${(y - bob * h * 0.06).toFixed(1)}) rotate(${rot.toFixed(1)})`}>
      <path d={`M0,${-0.5 * h} C${0.12 * h},${-0.25 * h} ${0.34 * h},${0.02 * h} ${0.34 * h},${0.18 * h} C${0.34 * h},${0.4 * h} ${0.17 * h},${0.5 * h} 0,${0.5 * h} C${-0.17 * h},${0.5 * h} ${-0.34 * h},${0.4 * h} ${-0.34 * h},${0.18 * h} C${-0.34 * h},${0.02 * h} ${-0.12 * h},${-0.25 * h} 0,${-0.5 * h}Z`} fill="#7ad0ff" stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
      <ellipse cx={-0.14 * h} cy={-0.02 * h} rx={0.05 * h} ry={0.1 * h} fill="#ffffff" opacity={0.8} />
      <circle cx={-0.1 * h} cy={0.18 * h} r={e} fill="#ffffff" stroke={INK} strokeWidth={sw * 0.6} /><circle cx={-0.08 * h} cy={0.19 * h} r={e * 0.5} fill={INK} />
      <circle cx={0.12 * h} cy={0.18 * h} r={e} fill="#ffffff" stroke={INK} strokeWidth={sw * 0.6} /><circle cx={0.14 * h} cy={0.19 * h} r={e * 0.5} fill={INK} />
      <path d={`M${-0.07 * h},${0.32 * h} Q0,${0.38 * h} ${0.08 * h},${0.32 * h}`} fill="none" stroke={INK} strokeWidth={sw * 0.7} strokeLinecap="round" />
    </g>
  );
};
/** a little CO2 trio rider: a charcoal C ball between two red O balls (centre x, y; width w; bob 0/1) */
const Trio: React.FC<{ x: number; y: number; w: number; rot: number; bob: number }> = ({ x, y, w, rot, bob }) => {
  const r = w * 0.2, sw = Math.max(1.5, w * 0.035);
  const ball = (bx: number, by: number, rr: number, col: string, ch: string) => (
    <g key={ch + bx}>
      <circle cx={bx} cy={by} r={rr} fill={col} stroke={INK} strokeWidth={sw} />
      <circle cx={bx - rr * 0.3} cy={by - rr * 0.15} r={rr * 0.2} fill="#ffffff" /><circle cx={bx - rr * 0.26} cy={by - rr * 0.13} r={rr * 0.1} fill={INK} />
      <circle cx={bx + rr * 0.3} cy={by - rr * 0.15} r={rr * 0.2} fill="#ffffff" /><circle cx={bx + rr * 0.34} cy={by - rr * 0.13} r={rr * 0.1} fill={INK} />
      <text x={bx} y={by + rr * 0.62} fontSize={rr * 0.62} fontWeight={900} fontFamily="Arial Black, sans-serif" textAnchor="middle" fill="#ffffff">{ch}</text>
    </g>
  );
  return (
    <g transform={`translate(${x.toFixed(1)} ${(y - bob * w * 0.05).toFixed(1)}) rotate(${rot.toFixed(1)})`}>
      <path d={`M${-w * 0.36},${-r * 0.1} L${w * 0.36},${-r * 0.1}`} stroke={INK} strokeWidth={sw * 1.4} />
      {ball(-w * 0.36, bob ? -r * 0.2 : 0, r * 0.85, "#ff5a5a", "O")}
      {ball(w * 0.36, bob ? 0 : -r * 0.2, r * 0.85, "#ff5a5a", "O")}
      {ball(0, 0, r, "#3a3a4a", "C")}
    </g>
  );
};
/** a 4-point twinkle rider */
const Spark: React.FC<{ x: number; y: number; s: number; rot: number }> = ({ x, y, s, rot }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
    <path d={`M0,${-s} Q${s * 0.12},${-s * 0.12} ${s},0 Q${s * 0.12},${s * 0.12} 0,${s} Q${-s * 0.12},${s * 0.12} ${-s},0 Q${-s * 0.12},${-s * 0.12} 0,${-s}Z`} fill="#fff6a0" stroke={INK} strokeWidth={Math.max(1.5, s * 0.08)} strokeLinejoin="round" />
    <circle cx={0} cy={0} r={s * 0.14} fill="#ffffff" />
  </g>
);

export const TummyIris: React.FC<{ f: number; r: number; cx: number; cy: number }> = ({ f, r, cx, cy }) => {
  if (r <= 0.5) return null;
  const w = Math.min(64, 0.42 * r), ph = 0.25 * Math.sin(f * 0.21), ro = r + w / 2, ri = Math.max(0, r - w / 2), lob = Math.min(12, 0.22 * w);
  const outer = scallop(cx, cy, ro - lob * 0.4, lob, ph), inner = scallop(cx, cy, ri + lob * 0.4, -lob, ph + 0.5);
  const id = `ti${f}`, P = (rr: number, aa: number): [number, number] => [cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr];
  // the pyjama print: little moons + stars on the band (they turn slowly with the wobble)
  const nPrint = Math.max(6, Math.min(36, Math.round((Math.PI * 2 * r) / 90))), ps = Math.min(15, 0.2 * w), print: React.ReactNode[] = [];
  if (w > 10) for (let i = 0; i < nPrint; i++) {
    const a = ((i + 0.3 + ph * 0.5) / nPrint) * Math.PI * 2, [x, y] = P(r + (i % 2 ? -0.05 : 0.08) * w, a);
    if (i % 2) print.push(<path key={i} d={star(x, y, ps * 0.8, a)} fill={MOON} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />);
    else print.push(<g key={i}><circle cx={x} cy={y} r={ps * 0.7} fill={MOON} stroke={INK} strokeWidth={1.5} /><circle cx={x + ps * 0.32 * Math.cos(a + 0.8)} cy={y + ps * 0.32 * Math.sin(a + 0.8)} r={ps * 0.58} fill={PJ} /></g>);
  }
  // the running stitch along both hems
  const stitch = (rr: number) => <circle cx={cx} cy={cy} r={Math.max(0, rr)} fill="none" stroke="#ffffff" strokeOpacity={0.85} strokeWidth={Math.min(4, 0.06 * w + 1)} strokeDasharray="10 9" strokeLinecap="round" />;
  // the big pyjama BUTTON riding the rim (upper right)
  const ba = -0.75 + 0.01 * (f - 495), [bx, by] = P(r, ba), br = Math.min(30, 0.4 * w);
  // the riders: a droplet, a CO2 trio, a sparkle, flying outward just outside the rim (frame-pair bobs)
  const rid = (i: number) => { const a = -2.4 + i * 2.05 + 0.012 * (f - 495), rr = r + w * 0.55 + 30 + 6 * Math.sin(f * 0.5 + i); const [x, y] = P(rr, a); return { x, y, rot: (a * 180) / Math.PI + 90, bob: Math.floor((f + i) / 2) % 2 }; };
  const rh = Math.min(84, 30 + 0.12 * r), R0 = rid(0), R1 = rid(1), R2 = rid(2);
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id={`${id}in`} cx={cx} cy={cy} r={Math.max(1, r)} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, 1 - 110 / Math.max(r, 1))} stopColor="#ff9ab0" stopOpacity={0} />
            <stop offset={1} stopColor="#ffb0a0" stopOpacity={0.6} />
          </radialGradient>
          <radialGradient id={`${id}out`} cx={cx} cy={cy} r={r + 160} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, r / (r + 160) - 0.001)} stopColor="#ffd88a" stopOpacity={0} />
            <stop offset={r / (r + 160)} stopColor="#ffd88a" stopOpacity={0.55} />
            <stop offset={1} stopColor="#ffd88a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${id}pj`} cx={cx} cy={cy} r={ro + lob} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, ri / (ro + lob))} stopColor={PJ_DK} />
            <stop offset={Math.max(0, (r - w * 0.1) / (ro + lob))} stopColor={PJ} />
            <stop offset={1} stopColor={PJ_HI} />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={Math.max(0, r)} fill={`url(#${id}in)`} />
        <circle cx={cx} cy={cy} r={r + 160} fill={`url(#${id}out)`} />
        <path d={outer + inner} fill={`url(#${id}pj)`} fillRule="evenodd" stroke={INK} strokeWidth={Math.min(8, 0.08 * w + 3)} strokeLinejoin="round" />
        {w > 10 && stitch(ri + w * 0.16)}
        {w > 10 && stitch(ro - w * 0.16)}
        {print}
        <circle cx={cx} cy={cy} r={r + w * 0.22} fill="none" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={Math.min(7, 0.1 * w)} strokeLinecap="round"
          strokeDasharray={`${(Math.PI * 2 * (r + w * 0.22) * 0.1).toFixed(1)} ${(Math.PI * 2 * (r + w * 0.22)).toFixed(1)}`} transform={`rotate(200 ${cx} ${cy})`} />
        {br > 6 && (
          <g>
            <circle cx={bx} cy={by} r={br} fill="#f8f4ff" stroke={INK} strokeWidth={Math.min(6, 0.15 * br + 1.5)} />
            {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <circle key={i} cx={bx + sx * br * 0.28} cy={by + sy * br * 0.28} r={br * 0.13} fill={INK} />)}
          </g>
        )}
        {r > 40 && <Drop x={R0.x} y={R0.y} h={rh} rot={0} bob={R0.bob} />}
        {r > 40 && <Trio x={R1.x} y={R1.y} w={rh * 1.5} rot={0} bob={R1.bob} />}
        {r > 40 && <Spark x={R2.x} y={R2.y} s={rh * 0.45} rot={R2.bob ? 20 : 0} />}
      </svg>
    </AbsoluteFill>
  );
};
