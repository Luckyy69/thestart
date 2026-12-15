// OWNER: agent b (overlays). THE CLOUD WIPE (shot 1 -> 2: story cloudAt; global frame; wired by the lead in Stomach.tsx UNDER the hook text,
// the captions and the watermark). LEAD PLACEHOLDER (works, rough). The spec:
//   - 9-16 (cloudAt.grow): BEAN's THOUGHT BUBBLE swells into a big soft white CLOUD (the SAME lobed outline as glyph cloudPts: white fill, a
//     thick ink rim, a soft lilac shade at the bottom) from its spot on screen (cloudAt.x / y = story THOUGHT_SCR: the cam pass aligns the fx
//     bubble to it; start radius = the fx bubble's on-screen radius) out over the WHOLE frame by 16 (the centre drifting to the frame centre).
//   - 16-20 FULL COVER (the HARD CUT to THE STOMACH happens under it at 18); a few small round "thought" puffs drift inside so it is never a
//     dead white frame (+ the hook text stays on top, readable).
//   - 20-27 (cloudAt.burst): it BURSTS open: the lobes fly outward + off the frame edges as round puffs (each with its ink rim), revealing THE
//     STOMACH (C2pool) from the centre out; gone by 27. No 1-frame pops: every puff scales / moves; a soft "whoosh" is the sound agent's.
//   - Never in front of the watermark (the watermark draws on top anyway); deterministic; pixel sizes specified at 1080 x 1920 and scaled.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { cloudAt, SM_PAL } from "./story";
import { cloudPts } from "./glyph";

export const CloudWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const C = cloudAt(f);
  if (!C.on || C.cover <= 0.001) return null;
  const k = width / 1080, W = 1080, H = 1920;
  // the cloud centre drifts from the bubble's spot to the frame centre; its radius grows from the bubble size to over-cover the frame
  const g = C.grow, cx = (C.x + (0.5 - C.x) * g) * W, cy = (C.y + (0.5 - C.y) * g) * H, r = 110 + (1500 - 110) * g;
  const pts = cloudPts(cx, cy, r, 9);
  const burst = C.burst, ink = SM_PAL.ink;
  const lobes = pts.map((p, i) => {
    const dx = p.x - cx, dy = p.y - cy, n = Math.hypot(dx, dy) || 1, d = burst * 900;
    return { x: p.x + (dx / n) * d, y: p.y + (dy / n) * d, q: p.q * (1 + 0.3 * burst), key: i };
  });
  const coreR = burst > 0 ? 0 : 1;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={1 - 0.6 * burst}>
          {lobes.map((p) => <circle key={`o${p.key}`} cx={p.x} cy={p.y} r={p.q + 12} fill={ink} />)}
          {coreR ? <ellipse cx={cx} cy={cy} rx={r * 0.8 + 12} ry={r * 0.64 + 12} fill={ink} /> : null}
          {lobes.map((p) => <circle key={`i${p.key}`} cx={p.x} cy={p.y} r={p.q} fill={SM_PAL.cloud} />)}
          {coreR ? <ellipse cx={cx} cy={cy} rx={r * 0.8} ry={r * 0.64} fill={SM_PAL.cloud} /> : null}
        </g>
      </svg>
      {void k}
    </AbsoluteFill>
  );
};
