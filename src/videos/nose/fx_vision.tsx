// OWNER: cast + fx. The full-frame overlays, drawn by Nose.tsx OVER the 3D layers (under the captions + watermark):
//   NoseView (story noseAt(f)): THE HOOK. The viewer's / BEAN's own NOSE seen from behind the eyes (fx_port nosePts outline,
//     story NOSE_PAL): a big soft translucent pink nose rising from the bottom-centre edge (out of focus: soft edges, a lighter
//     bridge, the two-eye double image `dbl`), ~36 % of the frame width at the bottom edge, its tip ~19 % above it (below the
//     caption band: captions sit at 0.66 in shot 1). On frame 0 it is ALREADY ON (the hook). ring: a hand-drawn chalk RING
//     (two loose loops) + an arrow + "YOUR NOSE" (110 px = 5.7 % of the frame height, centred, never in the watermark corner)
//     drawn on stroke by stroke on "nose" (6-16), faded out by the blink. Shot 2: the same blob, faint (k 0.42), on "Right NOW".
//   BlinkWipe (story blinkAt(f)): the viewer's own EYELIDS: an upper lid sweeping down (it does most of the travel) + a lower
//     lid sweeping up, almond-curved edges, warm skin with a soft crease + shading, a dark WET inner edge + a pale waterline, a
//     row of LASHES on each lid, a soft shadow thrown onto the view + the view dimming as they close; FULLY shut (the hard cut
//     hides there; the two lids overlap everywhere), then they open fast.
//   MirrorFrame (story mirrorAt(f).frame): THE CAMERA IS THE MIRROR in shot 6: the mirror's white-wood frame round the view with
//     a bevelled glass edge (light + dark bevel lines), two faint diagonal glass SHEEN streaks (top-right + bottom-left, never
//     over his eyes), toothpaste FLECKS + a little dawn steam in the bottom corners (never over his face, never in the
//     watermark corner). On 596-606 (k 1 -> 0) it scales outward past the frame edges + fades (the portal push).
//   Blackout (optional, for Nose.tsx's dipAt): a soft blackout DIP with a faint vignette + static grain (no words).
// Deterministic: pure functions of the frame. Plain SVG (1080 x 1920 viewBox).
import React from "react";
import { AbsoluteFill } from "remotion";
import { NOSE_PAL } from "./story";
import { nosePts } from "./fx_port";

const W = 1080, H = 1920;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const d = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + " Z";
const rnd = (s: number, k: number) => { const x = Math.sin(s * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
const INK = "#241726";

/** the chalk ring geometry (shared by the ring + arrow + text placement) */
const RING = { cx: W / 2, cy: H - 335, rx: 330, ry: 205 };   // (QA A#4/B#5/C#22) round the (bigger) nose's tip, fully inside the frame
/** a loose hand-drawn loop (1.15 turns, wobbling radius) as an SVG path */
const TY = RING.cy - RING.ry - 50;   // the "YOUR NOSE" baseline, just above the ring
const loopD = (seed: number) => {
  const pts: string[] = [];
  const N = 90, a0 = -Math.PI * 0.62;
  for (let i = 0; i <= N; i++) {
    const u = i / N, a = a0 + u * Math.PI * 2 * 1.12, r = 1 + 0.035 * Math.sin(u * 9 + seed) + 0.05 * (u - 0.5);
    pts.push(`${i ? "L" : "M"}${(RING.cx + Math.cos(a) * RING.rx * r).toFixed(1)} ${(RING.cy + Math.sin(a) * RING.ry * r).toFixed(1)}`);
  }
  return pts.join(" ");
};

export const NoseView: React.FC<{ f: number; k: number; s: number; ring: number; bob: [number, number]; dbl: number }> = ({ f, k, s, ring, bob, dbl }) => {
  if (k <= 0.001) return null;
  const w = 0.5 * W * s, cx = W / 2 + bob[0], cy = H - 0.06 * w + bob[1];   // (QA B#5) the wide base + wings + nostrils show at the bottom edge
  const lobes = dbl > 0.01 ? [-1, 1] : [0];
  // the ring draws on 6-11, the arrow 11-13, the words write on 12-16; it fades with noseAt.ring (38-46)
  const pr = cl((f - 6) / 5), pa = cl((f - 11) / 2.5), pt = cl((f - 12) / 4), op = f < 26 ? (ring > 0.001 || f >= 6 ? 1 : 0) : ring;
  const showRing = op > 0.001 && f >= 6;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="nsSide" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={NOSE_PAL.rim} /><stop offset="0.25" stopColor={NOSE_PAL.shade} /><stop offset="0.45" stopColor={NOSE_PAL.fill} />
            <stop offset="0.55" stopColor={NOSE_PAL.fill} /><stop offset="0.8" stopColor={NOSE_PAL.shade} /><stop offset="1" stopColor={NOSE_PAL.rim} />
          </linearGradient>
          <linearGradient id="nsHi" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={NOSE_PAL.hi} stopOpacity={0} /><stop offset="0.5" stopColor={NOSE_PAL.hi} stopOpacity={0.8} /><stop offset="1" stopColor={NOSE_PAL.hi} stopOpacity={0} />
          </linearGradient>
          {/* the bridge melts away upward (between the eyes: no fingertip) */}
          <linearGradient id="nsFadeG" x1="0" x2="0" y1={cy - 0.95 * w - 0.08 * w} y2={cy - 0.5 * w} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#fff" stopOpacity={1} />
          </linearGradient>
          <radialGradient id="nsBulb" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor={NOSE_PAL.hi} /><stop offset="0.5" stopColor={NOSE_PAL.fill} /><stop offset="1" stopColor={NOSE_PAL.shade} /></radialGradient>
          <filter id="nsSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={0.006 * w} /></filter>
          <filter id="nsChalk" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={7} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <clipPath id="nsWrite"><rect x={W / 2 - 450} y={TY - 160} width={900 * pt} height={230} /></clipPath>
        </defs>
        <mask id="nsFade"><rect x={0} y={0} width={W} height={H} fill="url(#nsFadeG)" /></mask>
        <g opacity={k} filter="url(#nsSoft)" mask="url(#nsFade)">
          {lobes.map((sd) => {
            const x = cx + sd * w * 0.07 * dbl, P = nosePts(x, cy, w), pd = d(P);
            return (
              <g key={sd} opacity={sd < 0 ? 0.96 : sd > 0 ? 0.22 : 0.96}>
                <clipPath id={`nsC${sd + 1}`}><path d={pd} /></clipPath>
                <path d={pd} fill="url(#nsSide)" />
                <g clipPath={`url(#nsC${sd + 1})`}>
                  <rect x={x - w * 0.1} y={cy - w * 0.97} width={w * 0.2} height={w * 0.5} fill="url(#nsHi)" />
                </g>
                <path d={pd} fill="none" stroke={NOSE_PAL.rim} strokeWidth={w * 0.02} opacity={0.8} />
                {/* (QA B#5) the same cartoon parts as the screens' noses: two nostril WINGS + the round BULB over them, each
                    with a rim line + a glossy highlight: it reads as a NOSE at phone size, not a finger or a cone */}
                {[-1, 1].map((n) => <ellipse key={"w" + n} cx={x + n * w * 0.3} cy={cy - w * 0.07} rx={w * 0.18} ry={w * 0.15} fill="url(#nsBulb)" stroke={NOSE_PAL.rim} strokeWidth={w * 0.02} />)}
                <ellipse cx={x} cy={cy - w * 0.24} rx={w * 0.3} ry={w * 0.27} fill="url(#nsBulb)" stroke={NOSE_PAL.rim} strokeWidth={w * 0.022} />
                <ellipse cx={x - w * 0.1} cy={cy - w * 0.35} rx={w * 0.08} ry={w * 0.055} fill={NOSE_PAL.hi} opacity={0.9} transform={`rotate(-28 ${x - w * 0.1} ${cy - w * 0.35})`} />
              </g>
            );
          })}
        </g>
        {showRing && (
          <g opacity={op} filter="url(#nsChalk)">
            {/* an ink halo under the chalk so it reads on the bright park, then the chalk lines */}
            {[0, 1].map((i) => <path key={"h" + i} d={loopD(i * 2.3)} fill="none" stroke={INK} strokeOpacity={0.55} strokeWidth={22 - 6 * i} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr * (1 - 0.15 * i)} 2`} transform={i ? `rotate(-4 ${RING.cx} ${RING.cy})` : undefined} />)}
            {[0, 1].map((i) => <path key={"c" + i} d={loopD(i * 2.3)} fill="none" stroke="#fff8e6" strokeWidth={12 - 4 * i} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr * (1 - 0.15 * i)} 2`} transform={i ? `rotate(-4 ${RING.cx} ${RING.cy})` : undefined} />)}
            {pa > 0 && (
              <g>
                <path d={`M${W / 2 + 18} ${TY + 22} Q${W / 2 + 40} ${TY + 50} ${W / 2 + 10} ${RING.cy - RING.ry - 8}`} fill="none" stroke={INK} strokeOpacity={0.55} strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={`${pa} 2`} />
                <path d={`M${W / 2 + 18} ${TY + 22} Q${W / 2 + 40} ${TY + 50} ${W / 2 + 10} ${RING.cy - RING.ry - 8}`} fill="none" stroke="#fff8e6" strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={`${pa} 2`} />
                {pa > 0.95 && <path d={`M${W / 2 - 22} ${RING.cy - RING.ry - 40} L${W / 2 + 10} ${RING.cy - RING.ry - 6} L${W / 2 + 40} ${RING.cy - RING.ry - 44}`} fill="none" stroke="#fff8e6" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />}
              </g>
            )}
            {pt > 0 && (
              <g clipPath="url(#nsWrite)">
                <text x={W / 2} y={TY} textAnchor="middle" fontSize={110} fontWeight={900} fontFamily="'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif"
                  fill="#fff8e6" stroke={INK} strokeOpacity={0.7} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-4 ${W / 2} ${TY - 40})`}>YOUR NOSE</text>
              </g>
            )}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** the lid edge curves at shut s: the upper lid's edge (bulging DOWN in the middle) + the lower lid's (bulging UP) */
const lidEdges = (s: number) => {
  const b = 150, meet = 0.56 * H;
  const cu = -b - 90 + (meet + 50 + b + 90) * s;        // upper lid: side height of the edge (off-screen above at s 0)
  const cl2 = H + b + 90 - (H + b + 90 - (meet - 50)) * s; // lower lid: side height of its edge
  const up = (x: number) => cu + b * (1 - Math.pow((2 * x) / W - 1, 2));
  const lo = (x: number) => cl2 - 0.7 * b * (1 - Math.pow((2 * x) / W - 1, 2));
  return { up, lo };
};
const curve = (fn: (x: number) => number, x0 = -40, x1 = W + 40, n = 24): [number, number][] => { const o: [number, number][] = []; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; o.push([x, fn(x)]); } return o; };
const pl = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

export const BlinkWipe: React.FC<{ f: number; shut: number }> = ({ shut }) => {
  if (shut <= 0.001) return null;
  const s = shut, { up, lo } = lidEdges(s);
  const U = curve(up), L = curve(lo);
  const upper = `M-40 -60 L${W + 40} -60 ` + pl([...U].reverse()).replace(/^M/, "L") + " Z";
  const lower = `M-40 ${H + 60} L${W + 40} ${H + 60} ` + pl([...L].reverse()).replace(/^M/, "L") + " Z";
  const crease = pl(curve((x) => up(x) - 95 - 10 * (1 - Math.pow((2 * x) / W - 1, 2)), 60, W - 60));
  const crease2 = pl(curve((x) => lo(x) + 70, 90, W - 90));
  // lashes: curved strokes hanging off the upper lid edge (pointing down + out), shorter ones on the lower lid (pointing up)
  const lashes: string[] = [], lashesL: string[] = [];
  for (let i = 0; i < 34; i++) {
    const x = 30 + ((W - 60) * (i + 0.5)) / 34 + 10 * (rnd(3, i) - 0.5), y = up(x), out = ((2 * x) / W - 1), L0 = 70 + 40 * rnd(5, i) - 30 * Math.abs(out);
    lashes.push(`M${x.toFixed(1)} ${(y - 6).toFixed(1)} Q${(x + out * 18).toFixed(1)} ${(y + L0 * 0.7).toFixed(1)} ${(x + out * 42 + 8 * (rnd(7, i) - 0.5)).toFixed(1)} ${(y + L0).toFixed(1)}`);
  }
  for (let i = 0; i < 26; i++) {
    const x = 70 + ((W - 140) * (i + 0.5)) / 26 + 8 * (rnd(9, i) - 0.5), y = lo(x), out = ((2 * x) / W - 1), L0 = 34 + 18 * rnd(11, i);
    lashesL.push(`M${x.toFixed(1)} ${(y + 4).toFixed(1)} Q${(x + out * 10).toFixed(1)} ${(y - L0 * 0.7).toFixed(1)} ${(x + out * 24).toFixed(1)} ${(y - L0).toFixed(1)}`);
  }
  const yU = up(W / 2), yL = lo(W / 2);
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="blU" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={yU - 520} y2={yU}>
            <stop offset="0" stopColor="#f2bea4" /><stop offset="0.62" stopColor="#eaa890" /><stop offset="0.86" stopColor="#d88a7a" /><stop offset="1" stopColor="#b8645c" />
          </linearGradient>
          <linearGradient id="blL" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={yL + 420} y2={yL}>
            <stop offset="0" stopColor="#eeb49c" /><stop offset="0.7" stopColor="#e4a08a" /><stop offset="1" stopColor="#c0706a" />
          </linearGradient>
          <linearGradient id="blShU" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={yU} y2={yU + 150}>
            <stop offset="0" stopColor="#1a0a10" stopOpacity={0.55} /><stop offset="1" stopColor="#1a0a10" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="blShL" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={yL} y2={yL - 110}>
            <stop offset="0" stopColor="#1a0a10" stopOpacity={0.45} /><stop offset="1" stopColor="#1a0a10" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="blVig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient>
          <filter id="blSoft" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={2.2} /></filter>
        </defs>
        {/* the view dims + vignettes as the lids close */}
        <rect x={0} y={0} width={W} height={H} fill="#000" opacity={0.3 * s * s} />
        <rect x={0} y={0} width={W} height={H} fill="url(#blVig)" opacity={sm(s * 1.5)} />
        {/* the lids' soft shadows on the view */}
        <path d={pl(U) + ` L${W + 40} ${(up(W) + 150).toFixed(1)} ` + pl(curve((x) => up(x) + 150).reverse()).replace(/^M/, "L") + " Z"} fill="url(#blShU)" />
        <path d={pl(L) + ` L${W + 40} ${(lo(W) - 110).toFixed(1)} ` + pl(curve((x) => lo(x) - 110).reverse()).replace(/^M/, "L") + " Z"} fill="url(#blShL)" />
        <g filter="url(#blSoft)">
          {/* lower lid first (the upper one closes over it) */}
          <path d={lower} fill="url(#blL)" />
          <path d={crease2} fill="none" stroke="#b86a62" strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />
          <path d={pl(L)} fill="none" stroke="#5a1a22" strokeWidth={16} />
          <path d={pl(curve((x) => lo(x) + 10))} fill="none" stroke="#ffd6cc" strokeOpacity={0.6} strokeWidth={4} />
          <g stroke="#2a141a" strokeWidth={5} fill="none" strokeLinecap="round">{lashesL.map((p, i) => <path key={i} d={p} />)}</g>
          <path d={upper} fill="url(#blU)" />
          <path d={crease} fill="none" stroke="#b0605a" strokeOpacity={0.55} strokeWidth={8} strokeLinecap="round" />
          <path d={pl(curve((x) => up(x) - 60, 120, W - 120))} fill="none" stroke="#ffe0d0" strokeOpacity={0.35} strokeWidth={22} strokeLinecap="round" />
          <path d={pl(U)} fill="none" stroke="#4a121c" strokeWidth={20} />
          <path d={pl(curve((x) => up(x) - 12))} fill="none" stroke="#ffd2c8" strokeOpacity={0.55} strokeWidth={5} />
          <g stroke="#1e0e14" strokeWidth={7} fill="none" strokeLinecap="round">{lashes.map((p, i) => <path key={i} d={p} />)}</g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const MirrorFrame: React.FC<{ f: number; k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const s = 1 + 0.3 * (1 - k), ins = 0.035 * W, R = 70;
  const fr = `M-200 -200 H${W + 200} V${H + 200} H-200 Z M${ins + R} ${ins} H${W - ins - R} Q${W - ins} ${ins} ${W - ins} ${ins + R} V${H - ins - R} Q${W - ins} ${H - ins} ${W - ins - R} ${H - ins} H${ins + R} Q${ins} ${H - ins} ${ins} ${H - ins - R} V${ins + R} Q${ins} ${ins} ${ins + R} ${ins} Z`;
  const flecks: [number, number, number][] = [];
  for (let i = 0; i < 22; i++) { const right = i % 2, x = right ? W - 70 - 220 * rnd(1, i) : 70 + 220 * rnd(1, i), y = H - 80 - 260 * Math.pow(rnd(2, i), 1.6); flecks.push([x, y, 3 + 7 * rnd(3, i)]); }
  return (
    <AbsoluteFill style={{ opacity: sm(k * 1.4) }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="mfWood" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fbf6ec" /><stop offset="0.5" stopColor="#ece2d2" /><stop offset="1" stopColor="#d8cab4" /></linearGradient>
          <linearGradient id="mfSheen" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="0.5" stopColor="#fff" stopOpacity={0.16} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient>
          <radialGradient id="mfSteam"><stop offset="0" stopColor="#eef4ff" stopOpacity={0.5} /><stop offset="1" stopColor="#eef4ff" stopOpacity={0} /></radialGradient>
          <filter id="mfBlur"><feGaussianBlur stdDeviation={18} /></filter>
        </defs>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${s}) translate(${-W / 2} ${-H / 2})`}>
          {/* glass sheen streaks (top-right corner + bottom-left), dawn steam + toothpaste flecks low in the corners */}
          <g opacity={0.9}>
            <path d={`M${W - 360} ${ins} L${W - 250} ${ins} L${W - ins} ${ins + 330} L${W - ins} ${ins + 470} Z`} fill="url(#mfSheen)" />
            <path d={`M${W - 200} ${ins} L${W - 165} ${ins} L${W - ins} ${ins + 150} L${W - ins} ${ins + 200} Z`} fill="url(#mfSheen)" />
            <path d={`M${ins} ${H - 640} L${ins} ${H - 540} L${ins + 330} ${H - ins} L${ins + 430} ${H - ins} Z`} fill="url(#mfSheen)" />
          </g>
          <g filter="url(#mfBlur)">
            <ellipse cx={120} cy={H - 90} rx={260} ry={150} fill="url(#mfSteam)" />
            <ellipse cx={W - 120} cy={H - 80} rx={280} ry={160} fill="url(#mfSteam)" />
          </g>
          {flecks.map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#f4fbff" opacity={0.85} /><circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.4} fill="#cfeee6" opacity={0.7} /></g>)}
          {/* the frame + its bevelled glass edge */}
          <path d={fr} fill="url(#mfWood)" fillRule="evenodd" />
          <rect x={ins} y={ins} width={W - 2 * ins} height={H - 2 * ins} rx={R} fill="none" stroke="#c8d8e6" strokeWidth={14} opacity={0.75} />
          <rect x={ins + 7} y={ins + 7} width={W - 2 * ins - 14} height={H - 2 * ins - 14} rx={R - 6} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.8} />
          <rect x={ins - 3} y={ins - 3} width={W - 2 * ins + 6} height={H - 2 * ins + 6} rx={R + 2} fill="none" stroke={INK} strokeWidth={6} />
          <rect x={ins - 16} y={ins - 16} width={W - 2 * ins + 32} height={H - 2 * ins + 32} rx={R + 14} fill="none" stroke="#b8a888" strokeWidth={4} opacity={0.6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** (optional, for Nose.tsx) a soft blackout DIP over the 3D: k 0..1 (story dipAt), black at 0.3 k with a faint vignette and a
 *  static grain that changes every 2 frames (no strobe, no words) */
export const Blackout: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  if (k <= 0.001) return null;
  const seed = Math.floor(f / 2) % 7;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <filter id="boGrain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={seed} /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.12 0" /></filter>
          <radialGradient id="boVig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.4" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.5} /></radialGradient>
        </defs>
        <rect x={0} y={0} width={W} height={H} fill="#000" opacity={0.3 * k} />
        <rect x={0} y={0} width={W} height={H} fill="url(#boVig)" opacity={k} />
        <rect x={0} y={0} width={W} height={H} filter="url(#boGrain)" opacity={0.6 * k} />
      </svg>
    </AbsoluteFill>
  );
};
