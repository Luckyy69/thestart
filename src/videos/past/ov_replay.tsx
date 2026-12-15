// OWNER: agent b (overlays). THE REPLAY FRAME (shot 1, 111-144 on the still C1flower: story replayAt; global frame; wired by the lead in
// Past.tsx UNDER the reel wipe, the hook text, the captions and the watermark). BUILT (agent b). The spec:
//   - frame (111-114 in, 138-144 out): four chunky white VIEWFINDER CORNER brackets (ink-edged, round caps) inset from the frame edges (never in
//     the watermark corner: the top brackets sit at y >= 0.2 of the height), + a small red REWIND icon (two left-pointing triangles, ink
//     rims, no text) under the top-right bracket that pulses (scale) while the butterfly rewinds (rew 112-118), then rests.
//   - THE STAMP: "ALREADY / HAPPENED" (glyph drawStamp, two lines, stamp red, tilted -0.1 rad, drawn 1.18x tall so EACH line's capitals are
//     >= 6 % of the frame height (~120 px @1920)) slams down (replayAt.stamp = story stampAt 123: lands from 116 with a 2-frame fade-in,
//     SETTLED 122: ON "happened" 123 no scaling, no motion) at REPLAY_STAMP (the cam pass may move it: never over BEAN's face, the butterfly
//     or the flower), held to 138, fading 138-144.
//   - Deterministic; sizes at 1080 x 1920 and scaled; nothing pops on one frame. Redraws only when its quantised state changes.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { replayAt, PS_PAL } from "./story";
import { drawStamp } from "./glyph";

const W = 1080, H = 1920, PX = 4 / 3;   // drawn at the 1440 x 2560 render size (crisp)
/** the stamp's centre (fraction of the frame) + size (px @1080 x 1920, before the 1.18x vertical stretch): the cam pass may move it */
export const REPLAY_STAMP = { x: 0.4, y: 0.25, w: 720, h: 316, rot: -0.1, stretch: 1.18 };   // cam pass: above BEAN's face in C1flower, below the watermark band
const cl = (x: number) => Math.max(0, Math.min(1, x));
export const ReplayFrame: React.FC = () => {
  const f = useCurrentFrame();
  const R = replayAt(f);
  const sk = cl((f - 115) / 2);                                       // the stamp's 2-frame fade-in under the slam
  const rp = R.rew ? 1 + 0.18 * Math.abs(Math.sin((f - 112) * 1.3)) : 1;
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current; if (!c) return;
    const g = c.getContext("2d"); if (!g) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W * PX, H * PX);
    if (!R.on) return;
    g.save(); g.scale(PX, PX); g.globalAlpha = R.k; g.lineCap = "round"; g.lineJoin = "round";
    // the viewfinder corners (chunky white, ink-edged)
    const m = 70, L = 130, y0 = Math.round(H * 0.2), y1 = H - 300;
    for (const [x, y, sx, sy] of [[m, y0, 1, 1], [W - m, y0, -1, 1], [m, y1, 1, -1], [W - m, y1, -1, -1]]) {
      g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y);
      g.strokeStyle = PS_PAL.ink; g.lineWidth = 26; g.stroke(); g.strokeStyle = "#ffffff"; g.lineWidth = 15; g.stroke();
    }
    // the red REWIND icon (two left-pointing triangles) under the top-right bracket
    g.save(); g.translate(W - m - 95, y0 + 75); g.scale(rp, rp);
    for (const ox of [-26, 18]) {
      g.beginPath(); g.moveTo(ox - 26, 0); g.lineTo(ox + 18, -28); g.lineTo(ox + 18, 28); g.closePath();
      g.fillStyle = "#ff3a3a"; g.fill(); g.lineWidth = 6; g.strokeStyle = PS_PAL.ink; g.stroke();
    }
    g.restore();
    if (R.stamp > 0.01 && sk > 0) {
      const s = REPLAY_STAMP; g.translate(s.x * W, s.y * H); g.scale(R.stamp, R.stamp * s.stretch);
      drawStamp(g, "ALREADY|HAPPENED", 0, 0, s.w, s.h, s.rot, PS_PAL.stampRed, sk);
    }
    g.restore();
  }, [R.on, R.k, R.stamp, sk, rp]);
  if (!R.on) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <canvas ref={ref} width={W * PX} height={H * PX} style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};
