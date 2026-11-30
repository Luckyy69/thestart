// OWNER: cast + fx. The full-frame VISION overlay ("everything goes grey and sparkly" / the pilot's black-out), drawn by
// Headrush.tsx OVER the 3D layers (under the captions + watermark) from story visionAt(f):
//   grey  (0..1) Headrush.tsx desaturates the 3D layers with a CSS filter
//   stars (0..1) THIS overlay: the "seeing stars" field: glowing 4-point twinkles in three sizes (white / ice-blue / gold, a few
//                with a cross flare), big soft BOKEH floaters drifting slowly, denser toward the edges; every sparkle lives
//                >= 10 frames and fades in + out (never a strobe, never a pop)
//   black (0..1) THIS overlay: the tunnel: a soft-edged black vignette closing from the edges (0.12 = a dark ring; 1 = black)
// The face zone (the middle of the frame) stays clear of sparkles. Deterministic: a pure function of the frame.
import React from "react";
import { AbsoluteFill } from "remotion";

const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const COLS = ["#ffffff", "#cfe6ff", "#fff0b0"];
const star = (x: number, y: number, r: number, k = 0.2) => `M ${x} ${y - r} L ${x + r * k} ${y - r * k} L ${x + r} ${y} L ${x + r * k} ${y + r * k} L ${x} ${y + r} L ${x - r * k} ${y + r * k} L ${x - r} ${y} L ${x - r * k} ${y - r * k} Z`;

export const VisionOverlay: React.FC<{ f: number; stars: number; black: number }> = ({ f, stars, black }) => {
  if (stars <= 0.001 && black <= 0.001) return null;
  const sp: React.ReactNode[] = [], bk: React.ReactNode[] = [];
  if (stars > 0.001) {
    // soft bokeh floaters: large, low alpha, drifting up + sideways, wrapping smoothly (each fades in/out over its life)
    for (let i = 0; i < 16; i++) {
      const life = 70 + Math.floor(hh(i, 11) * 50), off = Math.floor(hh(i, 12) * life), cyc = Math.floor((f + off) / life), ph = ((f + off) % life) / life, a = Math.sin(ph * Math.PI) ** 1.5;
      const ex = hh(i, cyc + 13) < 0.5 ? -1 : 1, x = 540 + ex * (330 + 330 * hh(i, cyc + 14)) + (ph - 0.5) * 80 * (hh(i, 15) - 0.5), y = 160 + hh(i, cyc + 16) * 1600 - ph * 160, r = 46 + 70 * hh(i, 17);
      bk.push(<circle key={`b${i}`} cx={x} cy={y} r={r} fill={i % 3 === 0 ? "url(#hrG)" : i % 3 === 1 ? "url(#hrB)" : "url(#hrW)"} opacity={a * stars * 0.8} />);
    }
    for (let i = 0; i < 64; i++) {
      const life = 12 + Math.floor(hh(i, 1) * 14), off = Math.floor(hh(i, 2) * life), cyc = Math.floor((f + off) / life), ph = ((f + off) % life) / life, a = Math.sin(ph * Math.PI) ** 0.8;
      let x = hh(i, cyc + 3) * 1080, y = hh(i, cyc + 7) * 1920;
      // keep the face zone clear: push anything inside the central ellipse out to its rim, then favour the edges
      const dx = (x - 540) / 300, dy = (y - 900) / 560, d = Math.hypot(dx, dy);
      if (d < 1) { const k = 1.05 / Math.max(0.2, d); x = 540 + (x - 540) * k; y = 900 + (y - 900) * k; }
      x = Math.max(24, Math.min(1056, x)); y = Math.max(24, Math.min(1896, y));
      const big = hh(i, 5), r = big < 0.12 ? 44 + 18 * hh(i, 6) : big < 0.4 ? 24 + 10 * hh(i, 6) : 10 + 9 * hh(i, 6), col = COLS[i % 3], spin = (ph - 0.5) * 0.5;
      sp.push(
        <g key={i} opacity={Math.max(0, a * stars)} transform={`rotate(${(spin * 180) / Math.PI} ${x} ${y})`}>
          <circle cx={x} cy={y} r={r * 1.5} fill="url(#hrW)" opacity={0.55} />
          <path d={star(x, y, r, 0.16)} fill={col} />
          {big < 0.4 && <path d={star(x, y, r * 0.55, 0.45)} fill="#ffffff" transform={`rotate(45 ${x} ${y})`} />}
        </g>,
      );
    }
  }
  const inner = Math.max(0, 62 - 62 * black), outer = Math.max(inner + 1, 100 - 30 * black);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="hrW"><stop offset="0" stopColor="#ffffff" stopOpacity="0.9" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
          <radialGradient id="hrB"><stop offset="0" stopColor="#bfe0ff" stopOpacity="0.7" /><stop offset="1" stopColor="#bfe0ff" stopOpacity="0" /></radialGradient>
          <radialGradient id="hrG"><stop offset="0" stopColor="#fff0b0" stopOpacity="0.7" /><stop offset="1" stopColor="#fff0b0" stopOpacity="0" /></radialGradient>
        </defs>
        {bk}{sp}
      </svg>
      {black > 0.001 && <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) ${inner}%, rgba(4,6,14,${Math.min(1, 0.6 + black)}) ${outer}%)`, opacity: Math.min(1, black * 3) }} />}
      {black > 0.85 && <AbsoluteFill style={{ background: "#000", opacity: (black - 0.85) / 0.15 }} />}
    </AbsoluteFill>
  );
};

/** (cam) the CLOUD punch-through (shot 5, story cloudAt): big sunlit cumulus puffs rush in from the edges and drift across,
 *  closing to a solid soft white at cover 1 (the camera re-frames underneath), then tear open again. Deterministic. */
export const CloudWipe: React.FC<{ f: number; cover: number }> = ({ f, cover }) => {
  if (cover <= 0.001) return null;
  const puffs: React.ReactNode[] = [];
  for (let i = 0; i < 22; i++) {
    const bx = hh(i, 11) * 1300 - 110, by = hh(i, 13) * 2100 - 90, r0 = 170 + 230 * hh(i, 17);
    const side = bx < 540 ? -1 : 1, x = bx + side * (1 - cover) * 700 + (f - 900) * (6 + 6 * hh(i, 19)), r = r0 * (0.55 + 0.75 * cover);
    const shade = i % 3 === 0 ? "#dfe8f6" : i % 3 === 1 ? "#ffffff" : "#fff4e6";
    puffs.push(<circle key={i} cx={x} cy={by} r={r} fill={shade} />);
    puffs.push(<circle key={`h${i}`} cx={x - r * 0.25} cy={by - r * 0.3} r={r * 0.55} fill="#ffffff" opacity={0.9} />);
  }
  const solid = Math.max(0, Math.min(1, (cover - 0.55) / 0.4));
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, cover * 1.8) }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", filter: "blur(6px)" }}>{puffs}</svg>
      {solid > 0 && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 35%, #ffffff 0%, #f2f4fa 55%, #dde6f4 100%)", opacity: solid }} />}
    </AbsoluteFill>
  );
};
