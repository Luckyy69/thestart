// OWNER: cast + fx. The full-frame overlays, drawn by Butterfly.tsx OVER the 3D layers (under the captions + watermark):
//   TummyIris (story irisAt(f), 26-40, "stomach" 24): Butterfly.tsx CLIPS the gut-town layer to the circle (r, cx, cy); this draws the
//     iris RIM on that circle edge: a band of soft PINK TUMMY WALL (deja's BrainIris scallops re-coloured: rounded folds = rugae, ink on
//     both edges, fold squiggles, a highlight), a warm peach glow just inside (gut town's sun lamp) and a cool blue shadow just outside
//     (backstage), + 3 little butterflies riding the rim outward (frame-pair flaps): "we dive INTO his tummy". The band follows r
//     exactly (its width eases with r: no jumps); a slow wobble phase (pure function of f). Gone at 40 (r is past the corners).
//   NerveWipe (story wipeAt(f): cover, out, r, cx, cy; NERVEWIPE 474-498, the cut at 486): a burst of glowing CYAN NERVE FIBRES out of
//     the manhole: ONE fixed fibre picture anchored at NERVEWIPE.c0 (branching dendrites with synapse dots at the forks over a deep-blue
//     -> cyan radial glow) revealed inside a disc of radius r (closing), the WHOLE frame at cover = 1 (484-486), then a hole of radius r
//     opens from c1 (out) onto the nerve city. The picture + its colours never change at the hand-offs (483 -> 484 -> 486: no colour
//     flash, deja QA B#14); a glowing rim ring + sparks ride the edge; edges follow r exactly. A faint film grain kills banding.
// Deterministic: pure functions of the frame. Plain SVG (1080 x 1920 viewBox).
import React from "react";
import { AbsoluteFill } from "remotion";
import { NERVEWIPE } from "./story";

const W = 1080, H = 1920, INK = "#241726", N = 44;
const rnd = (s: number, k: number) => { const x = Math.sin(s * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };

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

/** a little SVG butterfly (centre x, y; height h; heading rot deg; flap 0/1; colours) */
const Bfly: React.FC<{ x: number; y: number; h: number; rot: number; flap: number; col: string }> = ({ x, y, h, rot, flap, col }) => {
  const sx = flap ? 1 : 0.4;
  const up = `M${0.03 * h},${-0.06 * h} C${0.1 * h},${-0.5 * h} ${0.48 * h},${-0.66 * h} ${0.62 * h},${-0.46 * h} C${0.74 * h},${-0.28 * h} ${0.6 * h},${-0.02 * h} ${0.36 * h},${0.02 * h} C${0.2 * h},${0.04 * h} ${0.08 * h},${0.02 * h} ${0.03 * h},${-0.06 * h}Z`;
  const lo = `M${0.03 * h},${0.02 * h} C${0.16 * h},0 ${0.46 * h},${0.06 * h} ${0.46 * h},${0.26 * h} C${0.46 * h},${0.44 * h} ${0.22 * h},${0.5 * h} ${0.12 * h},${0.4 * h} C${0.04 * h},${0.32 * h} ${0.02 * h},${0.14 * h} ${0.03 * h},${0.02 * h}Z`;
  const sw = Math.max(1.5, h * 0.045);
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`scale(${sd * sx} 1)`}>
          <path d={lo} fill={col} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
          <path d={up} fill={col} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={0.52 * h} cy={-0.4 * h} r={0.05 * h} fill="#ffffff" opacity={0.9} />
        </g>
      ))}
      <ellipse cx={0} cy={0.08 * h} rx={0.065 * h} ry={0.26 * h} fill="#3a2a3a" stroke={INK} strokeWidth={sw * 0.8} />
      <circle cx={0} cy={-0.17 * h} r={0.085 * h} fill="#3a2a3a" stroke={INK} strokeWidth={sw * 0.8} />
      <path d={`M${0.03 * h},${-0.2 * h} C${0.06 * h},${-0.36 * h} ${0.16 * h},${-0.42 * h} ${0.2 * h},${-0.4 * h} M${-0.03 * h},${-0.2 * h} C${-0.06 * h},${-0.36 * h} ${-0.16 * h},${-0.42 * h} ${-0.2 * h},${-0.4 * h}`} fill="none" stroke={INK} strokeWidth={Math.max(1.2, h * 0.03)} strokeLinecap="round" />
    </g>
  );
};

export const TummyIris: React.FC<{ f: number; r: number; cx: number; cy: number }> = ({ f, r, cx, cy }) => {
  if (r <= 0.5) return null;
  const w = Math.min(60, 0.42 * r), ph = 0.25 * Math.sin(f * 0.21), ro = r + w / 2, ri = Math.max(0, r - w / 2), lob = Math.min(15, 0.28 * w);
  const outer = scallop(cx, cy, ro - lob * 0.4, lob, ph), inner = scallop(cx, cy, ri + lob * 0.4, -lob, ph + 0.5);
  // the rugae (soft fold squiggles across the band, one per lobe)
  let folds = "";
  for (let i = 0; i < N; i++) {
    const am = ((i + 0.5 + ph) / N) * Math.PI * 2, s = i % 2 ? 1 : -1, r0 = ri + w * 0.2, r1 = ri + w * 0.75, b = (Math.PI * 2 * 0.25) / N;
    const p = (rr: number, aa: number) => `${(cx + Math.cos(aa) * rr).toFixed(1)},${(cy + Math.sin(aa) * rr).toFixed(1)}`;
    folds += `M${p(r0, am - s * b * 0.4)}Q${p((r0 + r1) / 2, am + s * b)} ${p(r1, am - s * b * 0.3)}`;
  }
  const id = `ti${f}`;
  // 3 butterflies riding the rim outward (they ride just outside it and flap on frame pairs)
  const flies = [0, 1, 2].map((i) => {
    const a = (-0.62 + i * 2.15 + 0.012 * (f - 26)) , rr = r + w * 0.55 + 22 + 6 * Math.sin(f * 0.5 + i);
    return { x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr, rot: (a * 180) / Math.PI + 90 + 12 * Math.sin(f * 0.6 + i), flap: Math.floor((f + i) / 2) % 2, col: ["#ffb23a", "#ff6aa8", "#7ad0ff"][i] };
  });
  const fh = Math.min(70, 24 + 0.12 * r);
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id={`${id}in`} cx={cx} cy={cy} r={Math.max(1, r)} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, 1 - 100 / Math.max(r, 1))} stopColor="#ffb878" stopOpacity={0} />
            <stop offset={1} stopColor="#ffb878" stopOpacity={0.6} />
          </radialGradient>
          <radialGradient id={`${id}out`} cx={cx} cy={cy} r={r + 150} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, r / (r + 150) - 0.001)} stopColor="#1a2450" stopOpacity={0} />
            <stop offset={r / (r + 150)} stopColor="#1a2450" stopOpacity={0.5} />
            <stop offset={1} stopColor="#1a2450" stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${id}pk`} cx={cx} cy={cy} r={ro + lob} gradientUnits="userSpaceOnUse">
            <stop offset={Math.max(0, ri / (ro + lob))} stopColor="#ffc6d2" />
            <stop offset={Math.max(0, (r + w * 0.1) / (ro + lob))} stopColor="#ff9ab0" />
            <stop offset={1} stopColor="#e0607e" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={Math.max(0, r)} fill={`url(#${id}in)`} />
        <circle cx={cx} cy={cy} r={r + 150} fill={`url(#${id}out)`} />
        <path d={outer + inner} fill={`url(#${id}pk)`} fillRule="evenodd" stroke={INK} strokeWidth={Math.min(8, 0.08 * w + 3)} strokeLinejoin="round" />
        <path d={folds} fill="none" stroke="#c84a70" strokeWidth={Math.min(5, 0.06 * w + 1.5)} strokeLinecap="round" opacity={0.85} />
        <circle cx={cx} cy={cy} r={r + w * 0.12} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={Math.min(7, 0.1 * w)} strokeLinecap="round"
          strokeDasharray={`${(Math.PI * 2 * (r + w * 0.12) * 0.12).toFixed(1)} ${(Math.PI * 2 * (r + w * 0.12)).toFixed(1)}`} transform={`rotate(196 ${cx} ${cy})`} />
        {r > 40 && flies.map((b, i) => <Bfly key={i} x={b.x} y={b.y} h={fh} rot={b.rot} flap={b.flap} col={b.col} />)}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------- THE NERVE WIPE ----------------
/** the fixed fibre picture (anchored at NERVEWIPE.c0): main fibres radiating out with forks; returns path strings + synapse dots */
const FIBRES = (() => {
  const cx = NERVEWIPE.c0[0] * W, cy = NERVEWIPE.c0[1] * H, RMAX = 1250;
  const main: string[] = [], thin: string[] = [], dots: { x: number; y: number; r: number; k: number }[] = [];
  const NM = 16;
  for (let i = 0; i < NM; i++) {
    const a0 = (i / NM) * Math.PI * 2 + 0.3 * (rnd(3, i) - 0.5);
    let x = cx + Math.cos(a0) * 30, y = cy + Math.sin(a0) * 30, a = a0, d = `M${x.toFixed(1)},${y.toFixed(1)}`, rr = 30;
    let seg = 0;
    while (rr < RMAX) {
      const L = 60 + 40 * rnd(7, i * 31 + seg);
      a += 0.5 * (rnd(11, i * 17 + seg) - 0.5);
      const nx = x + Math.cos(a) * L, ny = y + Math.sin(a) * L, mx = (x + nx) / 2 + Math.cos(a + Math.PI / 2) * 14 * (rnd(13, i + seg) - 0.5), my = (y + ny) / 2 + Math.sin(a + Math.PI / 2) * 14 * (rnd(13, i + seg) - 0.5);
      d += `Q${mx.toFixed(1)},${my.toFixed(1)} ${nx.toFixed(1)},${ny.toFixed(1)}`;
      x = nx; y = ny; rr = Math.hypot(x - cx, y - cy); seg++;
      // a fork every other segment: a short thin dendrite (+ a synapse dot at the fork)
      if (seg % 2 === 0) {
        const sd = rnd(17, i * 7 + seg) > 0.5 ? 1 : -1, ba = a + sd * (0.5 + 0.4 * rnd(19, i + seg)), bl = 50 + 60 * rnd(23, i * 3 + seg);
        const bx = x + Math.cos(ba) * bl, by = y + Math.sin(ba) * bl, b2a = ba + sd * 0.5, bx2 = bx + Math.cos(b2a) * bl * 0.6, by2 = by + Math.sin(b2a) * bl * 0.6;
        thin.push(`M${x.toFixed(1)},${y.toFixed(1)}Q${((x + bx) / 2 + 6).toFixed(1)},${((y + by) / 2 - 6).toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}L${bx2.toFixed(1)},${by2.toFixed(1)}`);
        dots.push({ x, y, r: 7 + 5 * rnd(29, i + seg), k: rnd(31, i * 5 + seg) });
        dots.push({ x: bx2, y: by2, r: 4 + 3 * rnd(37, i + seg), k: rnd(41, i * 3 + seg) });
      }
    }
    main.push(d);
  }
  return { main: main.join(""), thin: thin.join(""), dots };
})();
const GRAIN = (id: string) => (
  <filter id={id} x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={5} result="n" />
    <feColorMatrix type="matrix" values="0 0 0 0 0.7  0 0 0 0 0.95  0 0 0 0 1  0 0 0 0.06 0" />
  </filter>
);

export const NerveWipe: React.FC<{ f: number; cover: number; out: boolean; r: number; cx: number; cy: number }> = ({ f, cover, out, r, cx, cy }) => {
  if (cover <= 0.001) return null;
  const id = `nw${f}`, full = !out && r >= 5000, R = Math.min(r, 2600);
  const ax = NERVEWIPE.c0[0] * W, ay = NERVEWIPE.c0[1] * H;
  // the region the picture shows in: the growing disc (closing), the whole frame (full), the frame minus the hole (opening)
  const region = out ? `url(#${id}m)` : undefined;
  const pulse = (k: number) => 0.55 + 0.45 * Math.sin(f * 0.7 + k * 9);
  const sparks = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + f * 0.04 + Math.sin(i * 7.1) * 0.3, rr = R + (out ? 26 : -26) + 22 * Math.sin(i * 3.3 + f * 0.4), s = 12 + 10 * ((i * 37) % 5) / 4;
    return { x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr, s };
  });
  const star = (x: number, y: number, s: number) => `M${x},${y - s}L${x + s * 0.22},${y - s * 0.22}L${x + s},${y}L${x + s * 0.22},${y + s * 0.22}L${x},${y + s}L${x - s * 0.22},${y + s * 0.22}L${x - s},${y}L${x - s * 0.22},${y - s * 0.22}Z`;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <defs>
          {/* ONE glow anchored at c0 for every phase (closing / full / opening): no colour change at the hand-offs */}
          <radialGradient id={`${id}g`} cx={ax} cy={ay} r={1250} gradientUnits="userSpaceOnUse">
            <stop offset={0} stopColor="#bff6ff" />
            <stop offset={0.16} stopColor="#3ad8ff" />
            <stop offset={0.5} stopColor="#1250b0" />
            <stop offset={1} stopColor="#06143e" />
          </radialGradient>
          <mask id={`${id}m`}><rect x={0} y={0} width={W} height={H} fill="#fff" /><circle cx={cx} cy={cy} r={R} fill="#000" /></mask>
          <clipPath id={`${id}c`}>{out || full ? <rect x={0} y={0} width={W} height={H} /> : <circle cx={cx} cy={cy} r={R} />}</clipPath>
          <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={9} /></filter>
          <filter id={`${id}b2`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={22} /></filter>
          {GRAIN(`${id}n`)}
        </defs>
        <g clipPath={`url(#${id}c)`} mask={region}>
          <rect x={0} y={0} width={W} height={H} fill={`url(#${id}g)`} />
          {/* the fibres: a soft cyan glow under a crisp bright core */}
          <path d={FIBRES.main} fill="none" stroke="#5ae8ff" strokeWidth={22} strokeOpacity={0.55} strokeLinecap="round" filter={`url(#${id}b)`} />
          <path d={FIBRES.thin} fill="none" stroke="#5ae8ff" strokeWidth={12} strokeOpacity={0.45} strokeLinecap="round" filter={`url(#${id}b)`} />
          <path d={FIBRES.main} fill="none" stroke="#e8fdff" strokeWidth={6} strokeLinecap="round" />
          <path d={FIBRES.thin} fill="none" stroke="#c8f8ff" strokeWidth={3.5} strokeLinecap="round" />
          {FIBRES.dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r * (0.8 + 0.4 * pulse(d.k))} fill="#fff6b8" opacity={0.6 + 0.4 * pulse(d.k)} />)}
          <rect x={0} y={0} width={W} height={H} filter={`url(#${id}n)`} />
        </g>
        {/* the glowing rim ring + sparks on the moving edge (none at full cover) */}
        {!full && R > 1 && <circle cx={cx} cy={cy} r={R} fill="none" stroke="#3ae0ff" strokeWidth={70} strokeOpacity={0.6} filter={`url(#${id}b2)`} />}
        {!full && R > 1 && <circle cx={cx} cy={cy} r={R} fill="none" stroke="#e8fdff" strokeWidth={9} />}
        {!full && R > 8 && sparks.map((s, i) => <path key={i} d={star(s.x, s.y, s.s)} fill="#ffffff" opacity={0.9} />)}
      </svg>
    </AbsoluteFill>
  );
};
