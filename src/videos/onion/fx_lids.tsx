// OWNER: props/fx agent. The onion-POV EYELIDS (shot 6, a DOM overlay drawn over the 3D frame by Onion.tsx from 893): the
// hero onion squeezes its eyes SHUT (893 -> 905, `open` 1 -> 0, under the shot 5 -> 6 dissolve), then they OPEN (906 ->
// 918, `open` 0 -> 1) onto BEAN looming over us. Two papery onion-skin lids (purple-brown, translucent-lit near the
// edge, fine parallel veins following the lid line, a cartoon lash line + lashes), curved like a real eye opening (the
// edges arch away from the middle, the corners part last); every edge is soft (an SVG blur + a soft inner shadow), so
// nothing reads as a hard matte. While `pov` > 0 a soft dark EYE-SHAPED vignette hugs the frame edges (faded in from
// 893, out with pov at 1004 -> 1010), plus ONE quick nervous half-blink at ~948 (to 0.6 open: the frame centre stays
// clear). Once fully open the lids sit entirely off frame. Pure function of the frame; no state.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const VW = 1080, VH = 1920, CY = VH * 0.47;
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** the lid line (upper: sgn -1, lower: +1) at opening o (0 shut .. 1 fully off frame): a cubic from beyond the left
 *  edge to beyond the right edge; the corners part less than the middle (an eye shape) */
const lidLine = (o: number, sgn: number, d = 0) => {
  const mid = CY + sgn * (o * (sgn < 0 ? 1350 : 1500) + d), corner = CY + sgn * (o * (sgn < 0 ? 1150 : 1250) + d * 0.9);
  const c = (4 * mid - corner) / 3; // control y so the curve passes through `mid` at x = CX
  return { x0: -80, x1: VW + 80, corner, c, mid };
};
const linePath = (L: ReturnType<typeof lidLine>) => `M ${L.x0} ${L.corner} C ${L.x0 + 380} ${L.c}, ${L.x1 - 380} ${L.c}, ${L.x1} ${L.corner}`;
/** the closed lid shape: the lid line + back round the frame edge (top or bottom) */
const lidPath = (L: ReturnType<typeof lidLine>, sgn: number) => {
  const far = sgn < 0 ? -400 : VH + 400;
  return `${linePath(L)} L ${L.x1} ${far} L ${L.x0} ${far} Z`;
};

const Lid: React.FC<{ o: number; sgn: number; id: string }> = ({ o, sgn, id }) => {
  const L = lidLine(o, sgn);
  if ((sgn < 0 && L.mid < -260 && L.corner < -260) || (sgn > 0 && L.mid > VH + 260 && L.corner > VH + 260)) return null;
  // veins: the lid line shifted away from the opening, thinner + fainter further out
  const veins = [24, 58, 104, 166, 244, 340, 460].map((d, i) => ({ d: linePath(lidLine(o * (1 + 0.03 * Math.sin(i * 2.1)), sgn, d)), w: 4.5 - i * 0.45, a: 0.3 - i * 0.03 }));
  // lashes: short curved strokes off the lid line, pointing out into the opening
  const lashes: string[] = [];
  const n = sgn < 0 ? 11 : 7;
  for (let i = 0; i < n; i++) {
    const u = 0.12 + (0.76 * i) / (n - 1), s = 1 - u, x = s * s * s * L.x0 + 3 * s * s * u * (L.x0 + 380) + 3 * s * u * u * (L.x1 - 380) + u * u * u * L.x1;
    const y = s * s * s * L.corner + 3 * s * s * u * L.c + 3 * s * u * u * L.c + u * u * u * L.corner;
    const len = (sgn < 0 ? 48 : 30) * (0.75 + 0.25 * Math.sin(u * Math.PI)), lean = (u - 0.5) * 60;
    lashes.push(`M ${x} ${y} q ${lean * 0.3} ${-sgn * len * 0.6} ${lean} ${-sgn * len}`);
  }
  const g0 = sgn < 0 ? L.mid - 520 : L.mid + 520;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" y1={g0} x2="0" y2={L.mid}>
          <stop offset="0" stopColor="#24101c" />
          <stop offset="0.55" stopColor="#4a2234" />
          <stop offset="0.88" stopColor="#74384a" />
          <stop offset="1" stopColor="#9a5a62" />
        </linearGradient>
      </defs>
      {/* the soft shadow the lid casts into the opening */}
      <path d={linePath(lidLine(o, sgn, -10))} stroke="rgba(20,6,16,0.55)" strokeWidth={90} fill="none" filter="url(#lidSoft)" />
      <g filter="url(#lidEdge)">
        <path d={lidPath(L, sgn)} fill={`url(#${id}g)`} />
        {veins.map((v, i) => <path key={i} d={v.d} stroke={`rgba(226,170,170,${v.a})`} strokeWidth={v.w} fill="none" />)}
        <path d={linePath(L)} stroke="#2a1420" strokeWidth={14} fill="none" strokeLinecap="round" />
        {lashes.map((d, i) => <path key={`l${i}`} d={d} stroke="#2a1420" strokeWidth={8} fill="none" strokeLinecap="round" />)}
      </g>
    </g>
  );
};

export const PovLids: React.FC<{ open: number; pov: number }> = ({ open, pov }) => {
  const f = useCurrentFrame();
  if (pov <= 0.001) return null;
  // one quick nervous half-blink (944 -> 954), a pure bump on the opening
  const blink = 0.4 * Math.sin(Math.PI * Math.max(0, Math.min(1, (f - 944) / 10))) ** 2;
  const o = Math.max(0, Math.min(1, open)) * (1 - blink);
  // the eye-shaped vignette: fades in as the lids start closing (893 -> 903), out with pov
  const vig = pov * sm((f - 893) / 10);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="lidSoft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
          <filter id="lidEdge" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.6" /></filter>
          <radialGradient id="vigG" cx="50%" cy="47%" r="62%" fx="50%" fy="47%" gradientTransform={`translate(0.5 0.47) scale(1 0.78) translate(-0.5 -0.47)`}>
            <stop offset="0.58" stopColor="rgba(18,6,16,0)" />
            <stop offset="0.82" stopColor="rgba(18,6,16,0.38)" />
            <stop offset="1" stopColor="rgba(14,4,12,0.72)" />
          </radialGradient>
        </defs>
        {vig > 0.002 && <rect x={0} y={0} width={VW} height={VH} fill="url(#vigG)" opacity={vig} />}
        <g opacity={Math.min(1, pov * 1.5)}>
          <Lid o={o} sgn={-1} id="lidU" />
          <Lid o={o} sgn={1} id="lidL" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
