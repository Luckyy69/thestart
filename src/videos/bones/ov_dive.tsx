// OWNER: agent b (overlays). THE DIVE WIPE (shot 1 -> 2: story diveAt; global frame; wired by the lead in Bones.tsx UNDER the hook text, the
// captions and the watermark). LEAD PLACEHOLDER (works, rough). The spec:
//   - 141-149 (diveAt.grow): as the camera pushes into the living BONE BRICK's round pore, a round HONEYCOMB IRIS swells from the brick's spot
//     on screen (diveAt.x0 / y0 = story DIVE_SCR: the cam pass aligns the brick to it) out over the WHOLE frame by 149 (the centre drifting to
//     the frame centre): warm cream HEX cells (the bone-brick cream, BN_PAL.brickNew / brickNewDk) with chunky ink rims, a warm honey glow
//     (BN_PAL.brickGlow) shining between them, a soft highlight on each cell. Cute + cosy: NEVER anatomical (no marrow, no red, no vessels).
//   - 149-151 FULL COVER (the HARD CUT to THE BONE SITE happens under it at 150): the cells gently breathe (a slow scale shimmer), never a dead
//     frame (the hook text is long gone).
//   - 151-158 (diveAt.open): THE MATCH CUT: the hex cells shrink away OUTWARD from the centre (the middle cells first), revealing THE BONE SITE
//     (whose vault is the same honeycomb): the munchers pop up in the opening (crewAt.pop from 151). Nothing drawn from 158.
//   - Deterministic; pixel sizes specified at 1080 x 1920 and scaled; no 1-frame pops (everything scales / fades); never a full-black frame.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { diveAt, BN_PAL } from "./story";

const W = 1080, H = 1920, R = 70;   // hex circumradius (px @1080)
const HEXES: { x: number; y: number }[] = (() => {
  const out: { x: number; y: number }[] = [], dx = R * Math.sqrt(3), dy = R * 1.5;
  for (let j = -1; j * dy < H + R * 2; j++) for (let i = -1; i * dx < W + R * 2; i++) out.push({ x: i * dx + (j % 2 ? dx / 2 : 0), y: j * dy });
  return out;
})();
const hexPath = (x: number, y: number, r: number) => {
  let d = "";
  for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; d += `${k ? "L" : "M"} ${x + r * Math.cos(a)} ${y + r * Math.sin(a)} `; }
  return d + "Z";
};

export const DiveWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const D = diveAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const g = D.grow, o = D.open;
  // the iris centre drifts from the brick's spot to the frame centre while it grows
  const cx = (D.x0 + (0.5 - D.x0) * g) * W, cy = (D.y0 + (0.5 - D.y0) * g) * H;
  const rad = 40 + 2300 * g;          // the iris radius (px)
  const maxD = Math.hypot(W, H) * 0.6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {HEXES.map((h, i) => {
          const d = Math.hypot(h.x - cx, h.y - cy);
          if (d > rad) return null;
          // open: the middle cells shrink first, the outer ones last
          const s = o > 0 ? Math.max(0, Math.min(1, 1 - (o * 1.6 - (d / maxD) * 0.6) / 0.6)) : Math.min(1, (rad - d) / (R * 2));
          if (s < 0.02) return null;
          return (
            <g key={i}>
              <path d={hexPath(h.x, h.y, R * 1.02 * s)} fill={BN_PAL.brickGlow} />
              <path d={hexPath(h.x, h.y, R * 0.86 * s)} fill={BN_PAL.brickNew} stroke={BN_PAL.ink} strokeWidth={7 * s} strokeLinejoin="round" />
              <path d={hexPath(h.x - R * 0.12 * s, h.y - R * 0.14 * s, R * 0.4 * s)} fill="#ffffff" opacity={0.35} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
