// OWNER: agent b (overlays). THE CLOUD WIPE (shot 3 -> 4: story cloudAt; global frame; wired by the lead in BabyMem.tsx UNDER the hook
// text, the captions and the watermark). BUILT (agent b):
//   - 348-356 (cloudAt.grow): baby BEAN's DREAM BUBBLE swells into a big soft white CLOUD (the SAME lobed outline as glyph cloudPts: white
//     fill, a thick ink rim, a soft lilac shade at the bottom that fades as it covers, a few tiny gold dream-stars twinkling on it) from its
//     spot on screen (cloudAt.x / y = DREAM_SCR; start radius CLOUD_R0 ~ the fx dream bubble's on-screen radius at the end of the push) out
//     over the WHOLE frame by 356 (its centre drifting to the frame centre; the radius eased so the rim sweeps off every edge).
//   - 356-362 FULL COVER (the HARD CUT to THE MEMORY LIBRARY happens under it at 360): five small round lilac dream puffs drift up inside +
//     the gold stars keep twinkling, so it is never a dead white frame.
//   - 362-369 (cloudAt.burst): it BURSTS open: the cover is re-laid as 20 overlapping round puffs (one centre + two rings; ALL ink rims drawn
//     under ALL fills, so at burst 0 it is the same flat white, no seam pops) that fly outward + off the frame edges while the centre puff
//     shrinks away, revealing THE LIBRARY (C4lib, "dim") from the centre out; gone by 369 (the lamps clunk on at 371, after it is gone).
//     Every puff scales / moves; nothing pops.
//   - Never over the watermark (the watermark draws on top anyway); deterministic; sizes at 1080 x 1920 (viewBox), scaled by the SVG.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { cloudAt, BM_PAL, smooth } from "./story";
import { cloudPts } from "./glyph";

const W = 1080, H = 1920, CX = W / 2, CY = H / 2;
/** the cloud's start radius (px at 1080 x 1920: the fx dream bubble as seen at frame 348 of the push) + its end radius (covers every corner) */
export const CLOUD_R0 = 170, CLOUD_R1 = 1950;   // cam pass: R0 = the dream bubble's on-screen radius in C3in
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
// THE BURST layout: [dx, dy, r, ring] (covers the whole frame at burst 0)
const PUFFS: [number, number, number, number][] = (() => {
  const P: [number, number, number, number][] = [[0, 0, 430, 0]];
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + 0.2; P.push([620 * Math.cos(a), 620 * Math.sin(a) * 1.2, 420, 1]); }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; P.push([1150 * Math.cos(a), 1150 * Math.sin(a) * 1.15, 560, 2]); }
  return P;
})();
/** a 4-point sparkle path centred on (x, y), radius r */
const sparkD = (x: number, y: number, r: number) => {
  let d = "";
  for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.32 : r; d += `${j ? "L" : "M"}${(x + Math.cos(a) * q).toFixed(1)},${(y + Math.sin(a) * q).toFixed(1)}`; }
  return d + "Z";
};

export const CloudWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const C = cloudAt(f);
  if (!C.on || C.cover <= 0.001) return null;
  const ink = BM_PAL.ink, white = BM_PAL.cloud, shade = BM_PAL.cloudShade, lw = 16;
  const g = C.grow, b = C.burst;
  // ---- the growing cloud (348-362) ----
  const gg = Math.pow(g, 1.15), cx = (C.x + (0.5 - C.x) * g) * W, cy = (C.y + (0.5 - C.y) * g) * H, r = CLOUD_R0 + (CLOUD_R1 - CLOUD_R0) * gg;
  const pts = cloudPts(cx, cy, r, 9);
  const shadeK = 1 - smooth((g - 0.55) / 0.45);
  // ---- the drifting dream puffs (354-364) ----
  const dk = smooth((f - 354) / 3) * (1 - smooth((f - 360) / 4));
  const drift = [0, 1, 2, 3, 4].map((i) => {
    const x0 = 180 + 720 * hs(i, 1), y0 = 620 + 900 * hs(i, 2), q = (28 + 30 * hs(i, 3)) * dk;
    return { x: x0 + 14 * Math.sin((f + i * 3) * 0.4), y: y0 - (f - 354) * (6 + 4 * hs(i, 4)), q, key: i };
  });
  // ---- the gold dream-stars (on the cloud, 349-364): each scales in, twinkles, scales out ----
  const sk = smooth((f - 349) / 4) * (1 - smooth((f - 361) / 3));
  const stars = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = hs(i, 11) * Math.PI * 2, d = 0.25 + 0.4 * hs(i, 12);
    const x = cx + Math.cos(a) * r * 0.62 * d, y = cy + Math.sin(a) * r * 0.5 * d;
    const q = (20 + 14 * hs(i, 13)) * (Math.min(1, 0.4 + 0.6 * gg) * 1.6) * sk * (1 + 0.18 * Math.sin(f * 0.8 + i * 2));
    return { x, y, q, key: i };
  });
  // ---- the burst (362-369) ----
  const bursting = f >= 362;
  const ease = 1 - Math.pow(1 - b, 2);
  const puffs = PUFFS.map(([dx, dy, pr, ring], i) => {
    const k = ring === 0 ? Math.pow(Math.max(0, 1 - 2.3 * b), 2) : 1 - 0.15 * b, out = ring === 0 ? 0 : 1 + (ring === 1 ? 2.4 : 1.8) * ease;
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
            {drift.map((p) => <circle key={`di${p.key}`} cx={p.x} cy={p.y} r={p.q} fill="#e4d4ff" />)}
            {drift.map((p) => <circle key={`dh${p.key}`} cx={p.x - p.q * 0.3} cy={p.y - p.q * 0.3} r={p.q * 0.28} fill={white} opacity={0.85} />)}
            {drift.map((p) => <circle key={`ds${p.key}`} cx={p.x} cy={p.y} r={p.q} fill="url(#cwShade)" opacity={0.9} />)}
          </g>
        ) : null}
        {sk > 0.01 ? (
          <g>
            {stars.map((s) => (s.q > 0.5 ? <path key={`st${s.key}`} d={sparkD(s.x, s.y, s.q)} fill={BM_PAL.sparkGold} stroke={ink} strokeWidth={Math.max(2, s.q * 0.14)} strokeLinejoin="round" /> : null))}
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
