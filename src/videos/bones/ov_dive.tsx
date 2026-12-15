// OWNER: agent b (overlays). THE DIVE WIPE (shot 1 -> 2: story diveAt; global frame; wired by the lead in Bones.tsx UNDER the hook text, the
// captions and the watermark). BUILT (agent b). The spec:
//   - 141-149 (diveAt.grow): as the camera pushes into the living BONE BRICK, a round HONEYCOMB IRIS swells from the brick's spot on screen
//     (diveAt.x0 / y0 = story DIVE_SCR) out over the WHOLE frame by 149 (its centre drifting to the frame centre): warm cream HEX cells (the
//     bone-brick cream BN_PAL.brickNew, a darker cream bevel brickNewDk) with chunky ink rims, each with ONE round honey PORE (the bone brick's
//     pores: BN_PAL.pore) + a soft white highlight; a warm honey glow (BN_PAL.brickGlow) shines between them. The iris edge cells grow in
//     (scale up from 0), never pop. Cute + cosy: NEVER anatomical (no marrow, no red, no vessels).
//   - 149-151 FULL COVER (the HARD CUT to THE BONE SITE happens under it at 150): the cells gently breathe (a slow scale shimmer from the centre
//     out), never a dead frame (the hook text is long gone).
//   - 151-158 (diveAt.open): THE MATCH CUT: the hex cells shrink away OUTWARD from the centre (the middle cells first), revealing THE BONE SITE.
//     Nothing drawn from 158.
//   - Deterministic; pixel sizes at 1080 x 1920 (viewBox, scaled); no 1-frame pops (everything scales); never a full-black frame.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { diveAt, BN_PAL } from "./story";

const W = 1080, H = 1920, R = 92;   // hex circumradius (px @1080)
const DX = R * Math.sqrt(3), DY = R * 1.5;
const HEXES: { x: number; y: number; h: number }[] = (() => {
  const out: { x: number; y: number; h: number }[] = [];
  for (let j = -1; j * DY < H + R * 2; j++) for (let i = -1; i * DX < W + R * 2; i++) {
    const x = i * DX + (j % 2 ? DX / 2 : 0), y = j * DY, s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    out.push({ x, y, h: s - Math.floor(s) });
  }
  return out;
})();
const hexPath = (x: number, y: number, r: number) => {
  let d = "";
  for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; d += `${k ? "L" : "M"} ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)} `; }
  return d + "Z";
};
const cl = (x: number) => Math.max(0, Math.min(1, x));

export const DiveWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const D = diveAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  // qa fix (B8): the open runs over the FULL 151-158 (linear timing: the shrink ripples outward frame by frame, no 2-frame jump)
  const g = D.grow, o = f >= 151 ? cl((f - 151 + 0.5) / 7) : 0;
  // the iris centre drifts from the brick's spot to the frame centre while it grows
  const cx = (D.x0 + (0.5 - D.x0) * g) * W, cy = (D.y0 + (0.5 - D.y0) * g) * H;
  const rad = 30 + 1500 * g * g + 700 * g;          // the iris radius (px): slow start, fast swell, covers the corners by 149
  const maxD = Math.hypot(W, H) * 0.62;
  const ink = BN_PAL.ink;
  // the glow between the cells: a disc under the iris while it grows + covers (open: none, the cells alone shrink off the site)
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="bnDiveGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6d0" />
            <stop offset="60%" stopColor={BN_PAL.brickGlow} />
            <stop offset="100%" stopColor="#f0c070" />
          </radialGradient>
        </defs>
        {o <= 0 && <circle cx={cx} cy={cy} r={Math.max(1, rad - R * 0.6)} fill="url(#bnDiveGlow)" />}
        {HEXES.map((hx, i) => {
          const d = Math.hypot(hx.x - cx, hx.y - cy);
          let s: number;
          if (o > 0) s = cl(1 - (o * 1.3 - (d / maxD) * 0.65) / 0.7);          // open: the middle cells shrink first, the outer ones last
          else s = cl((rad - d) / (R * 2.2));                                    // grow: cells inside the iris, the rim ones growing in
          if (s < 0.03) return null;
          // breathe under full cover (149-151): a slow ripple from the centre out
          const br = D.cover >= 0.999 && o <= 0 ? 1 + 0.035 * Math.sin((f - 149) * 1.4 - d / 260) : 1;
          const r = R * s * br, px = hx.x, py = hx.y;
          const pr = r * (0.2 + 0.08 * hx.h), pa = hx.h * Math.PI * 2;
          return (
            <g key={i} opacity={o > 0 ? cl(s / 0.3) : 1}>
              <path d={hexPath(px, py, r * 0.98)} fill={BN_PAL.brickNewDk} stroke={ink} strokeWidth={9 * s} strokeLinejoin="round" />
              <path d={hexPath(px - r * 0.02, py - r * 0.05, r * 0.8)} fill={BN_PAL.brickNew} />
              <circle cx={px + Math.cos(pa) * r * 0.22} cy={py + Math.sin(pa) * r * 0.22 + r * 0.05} r={pr} fill={BN_PAL.pore} stroke={ink} strokeWidth={4 * s} />
              <ellipse cx={px - r * 0.3} cy={py - r * 0.36} rx={r * 0.22} ry={r * 0.11} fill="#ffffff" opacity={0.6} transform={`rotate(-25 ${(px - r * 0.3).toFixed(1)} ${(py - r * 0.36).toFixed(1)})`} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
