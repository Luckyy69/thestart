// OWNER: cast + fx. The full-frame overlays, drawn by Tall.tsx OVER the 3D layers (under the captions + watermark), as crisp
// SVG in a 1080 x 1920 viewBox (vectors: sharp at 1440 x 2560):
//   LightsOut (story lightsAt(f)): dark (0..1) THE MEME'S EXIT. 474-478 the lamp CLICKS off: the dark closes in from the
//     edges toward a warm afterglow over the meme that shrinks to a point (an iris, fast ease-in), FULLY black 478-481 (the
//     hard cut to the night at 479 hides there: NO double exposure), then 481-492 the MOONLIGHT lifts: a cold blue-black that
//     opens from the window side (upper middle) outward. Reads as "lights out", paired with the sound's switch "click".
//   CloudWipe (story cloudAt(f)): k (0..1) THE FALL HOME. 862-872 three layers of painted pink-gold dawn CLOUD walls billow UP
//     from the bottom (parallax: the back layer leads, the front layer is fastest), FULLY covered 872-880 (the hard cut to the
//     dawn garden at 878 hides there), 880-892 they keep rising + part to the sides, their puffy UNDERSIDES passing up and out.
//     Each cloud: a lit cream-gold crown, pink body, lavender-blue shade below, soft inner highlights, a warm rim.
// Deterministic: a pure function of the frame.
import React from "react";
import { AbsoluteFill } from "remotion";

const W = 1080, H = 1920;
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const rnd = (s: number, k: number) => { const x = Math.sin(s * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };

export const LightsOut: React.FC<{ f: number; dark: number }> = ({ f, dark }) => {
  if (dark <= 0.001) return null;
  const off = f < 479; // the click-off (warm) | the moonlight lifting (cold)
  if (dark >= 0.999) return <AbsoluteFill style={{ background: "#04050b" }} />;
  // an iris: transparent centre radius r0, black by r1 (in % of the frame diagonal)
  const cx = off ? 50 : 46, cy = off ? 52 : 34;
  const r1 = (1 - dark) * 95 + 4, r0 = Math.max(0, r1 - (off ? 28 : 46));
  const col = off ? "4,5,11" : "6,10,26";
  const glow = off ? `radial-gradient(circle at ${cx}% ${cy}%, rgba(255,214,150,${0.22 * dark}) 0%, rgba(255,214,150,0) ${r1 * 0.7}%), ` : "";
  return (
    <AbsoluteFill style={{
      background: `${glow}radial-gradient(circle at ${cx}% ${cy}%, rgba(${col},${off ? 0.25 * dark : 0.35 * dark}) ${r0}%, rgba(${col},1) ${r1}%)`,
    }} />
  );
};

/** a puffy cloud mass: a row of overlapping domes on a body (x0..x1, crown y), shaded by gradients */
type Mass = { x0: number; x1: number; crown: number; under: number; seed: number; bumps: number };
const massPath = (m: Mass, flip: boolean) => {
  // top edge: domes; bottom edge: domes (flip = puffy UNDERSIDE) or a straight base far below
  let d = "";
  const n = m.bumps, w = (m.x1 - m.x0) / n;
  d += `M ${m.x0} ${m.under}`;
  d += ` L ${m.x0} ${m.crown + 60}`;
  for (let i = 0; i < n; i++) {
    const a = m.x0 + i * w, b = a + w, h = 70 + 90 * rnd(m.seed, i), y = m.crown + 50 * rnd(m.seed + 3, i);
    d += ` C ${a} ${y - h}, ${b} ${y - h}, ${b} ${y + 10 * rnd(m.seed + 5, i)}`;
  }
  d += ` L ${m.x1} ${m.under}`;
  if (flip) for (let i = n - 1; i >= 0; i--) {
    const a = m.x0 + (i + 1) * w, b = a - w, h = 50 + 70 * rnd(m.seed + 9, i);
    d += ` C ${a} ${m.under + h}, ${b} ${m.under + h}, ${b} ${m.under}`;
  }
  return d + " Z";
};

export const CloudWipe: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  if (k <= 0.001) return null;
  const exit = f >= 876;
  // the wall's travel: enter = the crown rises from below the frame to above it; exit = it keeps rising, the underside passes
  const layers = [
    { lead: 0.0, speed: 1.0, tone: 0, seed: 11, bumps: 5, spread: 0 },
    { lead: 0.08, speed: 1.12, tone: 1, seed: 23, bumps: 4, spread: 1 },
    { lead: 0.16, speed: 1.26, tone: 2, seed: 37, bumps: 3, spread: 2 },
  ];
  const TONES = [
    { top: "#fff4e4", mid: "#ffc2b4", bot: "#c4a4d8", rim: "#ffe2a4" },   // back: soft + lilac shade
    { top: "#fff2dc", mid: "#ffb8a4", bot: "#b8a0d8", rim: "#ffd894" },
    { top: "#fffaf0", mid: "#ffcab0", bot: "#c8a8dc", rim: "#ffe0a0" },   // front: brightest
  ];
  const masses: React.ReactNode[] = [], defs: React.ReactNode[] = [], unders: number[] = [];
  layers.forEach((L, li) => {
    const T = TONES[L.tone];
    // crown y: enter k 0 -> 1: from H + 260 to -(380 + 160 li); exit (k 1 -> 0): the crown goes on up, the underside rises out
    // (qa) one easing only (cloudAt's): the cover builds steadily over ~864-870 (no 2-frame jump)
    const e = Math.max(0, Math.min(1, (k - L.lead) / (1 - L.lead))) ** (1 / L.speed);
    const crown = exit ? -(380 + 160 * li) - (1 - k) * 1600 * L.speed : H + 260 - e * (H + 640 + 160 * li);
    const under = exit ? H + 260 - sm((1 - k) * L.speed) * (H + 700) : H + 900;
    unders.push(under);
    // the colour runs from the lit crown down into the lavender shade over ~900 px, then stays (never one flat fill)
    defs.push(
      <linearGradient key={`g${li}`} id={`cw${li}`} gradientUnits="userSpaceOnUse" x1="0" y1={crown - 120} x2="0" y2={crown + 900}>
        <stop offset="0" stopColor={T.top} /><stop offset="0.16" stopColor={T.rim} /><stop offset="0.5" stopColor={T.mid} /><stop offset="1" stopColor={T.bot} />
      </linearGradient>,
    );
    const part = 0;
    const clipId = `cwc${li}`;
    const paths: string[] = [];
    for (const side of [-1, 1]) {
      const m: Mass = { x0: side < 0 ? -200 : W / 2 - 160, x1: side < 0 ? W / 2 + 160 : W + 200, crown: crown + (side > 0 ? 70 : 0) + 30 * li, under, seed: L.seed + (side > 0 ? 50 : 0), bumps: L.bumps };
      paths.push(massPath(m, exit));
    }
    defs.push(<clipPath key={`c${li}`} id={clipId}>{paths.map((d, i) => <path key={i} d={d} />)}</clipPath>);
    paths.forEach((d, i) => masses.push(<path key={`m${li}${i}`} d={d} fill={`url(#cw${li})`} />));
    // the billows inside the wall: stacked rows of scalloped cumulus bands (each: a lit crown, a warm body, a lavender
    // shade at its foot), the lower rows in front, clipped to the wall and moving with it
    const rows: React.ReactNode[] = [];
    const rowH = 250 - 30 * li;
    // (qa) the billows keep rolling UP inside the wall the whole time (parallax per layer): never a static wallpaper hold
    const drift = Math.max(0, f - 862) * (12 + 9 * li);
    for (let r = 0; r < 60; r++) {
      const y = crown + 150 + r * rowH - drift;
      if (y + rowH * 2 < -100) continue;
      if (y > Math.min(under, H) + 200) break;
      const gid = `cwr${li}_${r}`;
      defs.push(
        <linearGradient key={gid} id={gid} gradientUnits="userSpaceOnUse" x1="0" y1={y - 130} x2="0" y2={y + rowH * 1.25}>
          <stop offset="0" stopColor={T.top} /><stop offset="0.22" stopColor={T.rim} /><stop offset="0.55" stopColor={T.mid} /><stop offset="1" stopColor={T.bot} />
        </linearGradient>,
      );
      const nb = 4 + ((r + li) % 2), w = (W + 400) / nb, x0 = -200 - (rnd(L.seed + 3, r) * w) / 2;
      let d = `M ${x0} ${y + rowH * 2.2} L ${x0} ${y + 40}`;
      for (let i = 0; i <= nb; i++) {
        const a = x0 + i * w, bb = a + w, h = 90 + 80 * rnd(L.seed + r, i), yy = y + 40 * rnd(L.seed + 9, r * 7 + i);
        d += ` C ${a} ${yy - h}, ${bb} ${yy - h}, ${bb} ${yy + 20 * rnd(L.seed + 5, i + r)}`;
      }
      d += ` L ${x0 + (nb + 1) * w} ${y + rowH * 2.2} Z`;
      rows.push(<path key={gid} d={d} fill={`url(#${gid})`} />);
    }
    masses.push(<g key={`L${li}`} clipPath={`url(#${clipId})`}>{rows}</g>);
  });
  // a pink-gold sky glow under the clouds while they cover (so no gap ever shows the 3D cut)
  const cover = exit ? 1 : sm((k - 0.7) / 0.3), skyH = exit ? Math.max(0, Math.min(...unders) + 40) : H;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          {defs}
          <linearGradient id="cwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd8c8" /><stop offset="0.6" stopColor="#ffb8b0" /><stop offset="1" stopColor="#e8a8c8" /></linearGradient>
        </defs>
        {cover > 0.001 ? <rect x={0} y={0} width={W} height={skyH} fill="url(#cwSky)" opacity={cover} /> : null}
        {masses}
      </svg>
    </AbsoluteFill>
  );
};
