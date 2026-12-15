// OWNER: agent b (overlays). THE CLOUD WIPE (shot 1 -> 2: story cloudAt; global frame; wired by the lead in Stomach.tsx UNDER the hook text,
// the captions and the watermark). BUILT (agent b):
//   - 9-16 (cloudAt.grow): BEAN's THOUGHT BUBBLE swells into a big soft white CLOUD (the SAME lobed outline as glyph cloudPts: white fill, a
//     thick ink rim, a soft lilac shade at the bottom that fades as it covers) from its spot on screen (cloudAt.x / y = THOUGHT_SCR; start
//     radius CLOUD_R0 ~ the fx bubble's on-screen radius after the push-in) out over the WHOLE frame by 16 (its centre drifting to the frame
//     centre; the radius eased so the rim sweeps off every edge).
//   - 16-20 FULL COVER (the HARD CUT happens under it at 18): five small round "thought" puffs (white, lilac shade, thin ink rim) drift up
//     inside, so it is never a dead white frame.
//   - 20-27 (cloudAt.burst): it BURSTS open: the cover is re-laid as 20 overlapping round puffs (one centre + two rings; ALL ink rims drawn
//     under ALL fills, so at burst 0 it is the same flat white, no seam pops) that fly outward + off the frame edges while the centre puff
//     shrinks away, revealing THE STOMACH from the centre out; gone by 27. Every puff scales / moves; nothing pops.
//   - Never over the watermark (the watermark draws on top anyway); deterministic; sizes at 1080 x 1920 (viewBox), scaled by the SVG.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { cloudAt, SM_PAL, smooth } from "./story";
import { cloudPts } from "./glyph";

const W = 1080, H = 1920, CX = W / 2, CY = H / 2;
/** the cloud's start radius (px at 1080 x 1920: the fx thought bubble as seen at frame 9 of the push-in) + its end radius (covers every corner) */
export const CLOUD_R0 = 200, CLOUD_R1 = 1950;
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
// THE BURST layout: [dx, dy, r, ring] (covers the whole frame at burst 0: checked on a 20 px grid)
const PUFFS: [number, number, number, number][] = (() => {
  const P: [number, number, number, number][] = [[0, 0, 430, 0]];
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + 0.2; P.push([620 * Math.cos(a), 620 * Math.sin(a) * 1.2, 420, 1]); }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; P.push([1150 * Math.cos(a), 1150 * Math.sin(a) * 1.15, 560, 2]); }
  return P;
})();

export const CloudWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const C = cloudAt(f);
  if (!C.on || C.cover <= 0.001) return null;
  const ink = SM_PAL.ink, white = SM_PAL.cloud, shade = SM_PAL.cloudShade, lw = 16;
  const b = C.burst;
  // ---- the growing cloud (9-20) ----
  // (qa B2) the radius by frame: the scene stays PARTLY visible through 16 (never a near-blank frame before the 2-frame cover 17-18)
  const RK: [number, number][] = [[9, CLOUD_R0], [12, 400], [14, 580], [15, 690], [16, 840], [17, CLOUD_R1]];
  let rr = CLOUD_R1;
  for (let i = 0; i < RK.length - 1; i++) if (f >= RK[i][0] && f < RK[i + 1][0]) { const u = (f - RK[i][0]) / (RK[i + 1][0] - RK[i][0]); rr = RK[i][1] + (RK[i + 1][1] - RK[i][1]) * u; }
  if (f < 9) rr = CLOUD_R0;
  const gq = (rr - CLOUD_R0) / (CLOUD_R1 - CLOUD_R0), gm = Math.min(1, gq * 1.6);
  const cx = (C.x + (0.5 - C.x) * gm) * W, cy = (C.y + (0.5 - C.y) * gm) * H, r = rr;
  const pts = cloudPts(cx, cy, r, 9);
  const shadeK = 1 - smooth((gq - 0.55) / 0.45);
  // (qa B2) soft inner PUFF rims (lilac, drifting outward) so the cover is never a flat white frame
  const inner = r > 1200 ? [0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2 + 0.5, d = 430 + 60 * (f - 17); return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * 1.3, q: 150 + 40 * hs(i, 7), key: i }; }) : [];
  // ---- the drifting thought puffs (14-24) ----
  const dk = smooth((f - 14) / 3) * (1 - smooth((f - 20) / 4));
  const drift = [0, 1, 2, 3, 4].map((i) => {
    const x0 = 180 + 720 * hs(i, 1), y0 = 620 + 900 * hs(i, 2), q = (28 + 30 * hs(i, 3)) * dk;
    return { x: x0 + 14 * Math.sin((f + i * 3) * 0.4), y: y0 - (f - 14) * (6 + 4 * hs(i, 4)), q, key: i };
  });
  // ---- the burst (20-27) ----
  const bursting = f >= 19;
  const ease = 1 - Math.pow(1 - b, 2);
  const puffs = PUFFS.map(([dx, dy, pr, ring], i) => {
    const k = ring === 0 ? Math.pow(Math.max(0, 1 - 1.8 * b), 2) : 1 - 0.15 * b, out = ring === 0 ? 0 : 1 + (ring === 1 ? 2.4 : 1.8) * ease;
    const wob = 1 + 0.04 * Math.sin(i * 2.1 + f * 0.9) * b;
    return { x: CX + dx * out, y: CY + dy * out, q: pr * k * wob, key: i };
  });
  const pShade = smooth(b / 0.4);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <linearGradient id="cwShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.45" stopColor={shade} stopOpacity="0" />
            <stop offset="1" stopColor={shade} stopOpacity="1" />
          </linearGradient>
          <linearGradient id="cwShadeBig" gradientUnits="userSpaceOnUse" x1="0" y1={cy} x2="0" y2={cy + r * 0.95}>
            <stop offset="0" stopColor={shade} stopOpacity="0" />
            <stop offset="1" stopColor={shade} stopOpacity="1" />
          </linearGradient>
          <clipPath id="cwClip">
            {pts.map((p, i) => <circle key={`c${i}`} cx={p.x} cy={p.y} r={p.q} />)}
            <ellipse cx={cx} cy={cy} rx={r * 0.8} ry={r * 0.64} />
          </clipPath>
        </defs>
        {!bursting ? (
          <g>
            {pts.map((p, i) => <circle key={`o${i}`} cx={p.x} cy={p.y} r={p.q + lw} fill={ink} />)}
            <ellipse cx={cx} cy={cy} rx={r * 0.8 + lw} ry={r * 0.64 + lw} fill={ink} />
            {pts.map((p, i) => <circle key={`i${i}`} cx={p.x} cy={p.y} r={p.q} fill={white} />)}
            <ellipse cx={cx} cy={cy} rx={r * 0.8} ry={r * 0.64} fill={white} />
            {shadeK > 0.01 ? <rect x={0} y={0} width={W} height={H} fill="url(#cwShadeBig)" opacity={0.85 * shadeK} clipPath="url(#cwClip)" /> : null}
            <g clipPath="url(#cwClip)">
              {inner.map((p) => <circle key={`ip${p.key}`} cx={p.x} cy={p.y} r={p.q} fill="url(#cwShade)" opacity={0.55} />)}
              {inner.map((p) => <circle key={`ir${p.key}`} cx={p.x} cy={p.y} r={p.q} fill="none" stroke={ink} strokeOpacity={0.35} strokeWidth={9} />)}
            </g>
          </g>
        ) : (
          <g>
            {puffs.map((p) => (p.q > 1 ? <circle key={`po${p.key}`} cx={p.x} cy={p.y} r={p.q + lw} fill={ink} /> : null))}
            {puffs.map((p) => (p.q > 1 ? <circle key={`pi${p.key}`} cx={p.x} cy={p.y} r={p.q} fill={white} /> : null))}
            {pShade > 0.01 ? puffs.map((p) => (p.q > 1 ? <circle key={`ps${p.key}`} cx={p.x} cy={p.y} r={p.q} fill="url(#cwShade)" opacity={0.8 * pShade} /> : null)) : null}
          </g>
        )}
        {dk > 0.01 ? (
          <g>
            {drift.map((p) => <circle key={`do${p.key}`} cx={p.x} cy={p.y} r={p.q + 6} fill={ink} />)}
            {drift.map((p) => <circle key={`di${p.key}`} cx={p.x} cy={p.y} r={p.q} fill="#ffc9dc" />)}
            {drift.map((p) => <circle key={`dh${p.key}`} cx={p.x - p.q * 0.3} cy={p.y - p.q * 0.3} r={p.q * 0.28} fill={white} opacity={0.85} />)}
            {drift.map((p) => <circle key={`ds${p.key}`} cx={p.x} cy={p.y} r={p.q} fill="url(#cwShade)" opacity={0.9} />)}
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
