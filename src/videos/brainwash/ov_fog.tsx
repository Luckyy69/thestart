// OWNER: agent b (overlays). THE FOG WIPE (shot 4 -> 5: story fogAt.wipe; global frame; wired by the lead in Brainwash.tsx UNDER the hook text,
// the captions and the watermark). The spec (lead):
//   - 590-596: soft GREY CARTOON FOG (BW_PAL fogWipe / fogWipeDk / fog / fogHi: big round cloud puffs with a soft ink-free edge, a few lighter
//     highlight puffs) rolls in from BEAN's head (FOGWIPE_SCR) and the frame edges until it covers the WHOLE frame by 596 (puffs grow, drift,
//     overlap: opaque, never a thin veil at full cover).
//   - 596-600 FULL COVER (the HARD CUT to THE NEXT MORNING happens under it at 598): the puffs keep drifting slowly (never a dead frame).
//   - 600-606: the fog PARTS from the centre outward (the puffs slide off to the edges + thin out), revealing THE MEME with the fog CLOUD
//     still wrapped round BEAN's head (that one is cast / fx's, not this overlay). Nothing from 606.
//   - Deterministic; never black, never smoke-like (round cartoon puffs, cool grey, a little lilac in the shade). No hard edges at cover.
// BUILT (agent b): 30 round cloud PUFFS (each a cluster of overlapping circles: a lilac-grey shade offset down-right, the grey body, a
//   pale highlight lobe up-left) on a jittered grid that tiles the frame, all drawn over a scalloped cloud BODY (every puff's silhouette
//   x 1.22 in fogWipe, so neighbours merge into one cartoon cloud; no blur, no haze). Rolling in (590-596) each puff travels from BEAN's
//   head spot (the inner ones) or from its nearest frame edge (the outer ones) to its home, growing 0.25 -> 1 (staggered by distance):
//   opaque edge-to-edge by 596 (+ a flat fogWipe backing at full cover). Full cover: a slow drift + breathing. Parting (600-606): every
//   puff slides outward from the frame centre (the centre ones first) and shrinks, so the fog peels off to the edges; gone by 606.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fogAt, BW_PAL, FOGWIPE_SCR, FPS } from "./story";
import { hs, clamp } from "./ov_kit";

const W = 1080, H = 1920;
const sm = (x: number) => { const u = clamp(x, 0, 1); return u * u * (3 - 2 * u); };
const COLS = 5, ROWS = 6;

const Puff: React.FC<{ x: number; y: number; r: number; P: typeof BW_PAL; seed: number }> = ({ x, y, r, P, seed }) => {
  const a = hs(seed, 7) * 0.6 - 0.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a * 57})`}>
      <circle cx={r * 0.12} cy={r * 0.16} r={r} fill={P.fogWipeDk} />
      <circle cx={-r * 0.55} cy={r * 0.08} r={r * 0.62} fill={P.fogWipeDk} />
      <circle cx={0} cy={0} r={r * 0.96} fill={P.fogWipe} />
      <circle cx={-r * 0.58} cy={r * 0.02} r={r * 0.58} fill={P.fogWipe} />
      <circle cx={r * 0.62} cy={r * 0.12} r={r * 0.5} fill={P.fogWipe} />
      <circle cx={-r * 0.28} cy={-r * 0.36} r={r * 0.42} fill={P.fogHi} opacity={0.85} />
    </g>
  );
};

export const FogWipe: React.FC = () => {
  const f = useCurrentFrame();
  const k = fogAt(f / FPS).wipe, P = BW_PAL;
  if (k <= 0.001) return null;
  const parting = f >= 600;
  const ox = FOGWIPE_SCR[0] * W, oy = FOGWIPE_SCR[1] * H, tt = f - 590;
  const inK = parting ? 1 : k, outK = parting ? 1 - k : 0; // 0..1 roll-in / parting progress
  const puffs = Array.from({ length: COLS * ROWS }, (_, n) => {
    const i = n % COLS, j = Math.floor(n / COLS);
    const hx = ((i + 0.5) / COLS) * W + (hs(n, 1) - 0.5) * 120, hy = ((j + 0.5) / ROWS) * H + (hs(n, 2) - 0.5) * 140;
    const drift = 14 * Math.sin(tt * 0.12 + n), dy = 8 * Math.cos(tt * 0.1 + n * 1.3);
    // roll-in: from the head (inner) or the nearest edge (outer)
    const dHead = Math.hypot(hx - ox, hy - oy), inner = dHead < 640;
    let sx = ox, sy = oy;
    if (!inner) {
      const dl = hx, dr = W - hx, dt = hy, db = H - hy, m = Math.min(dl, dr, dt, db);
      sx = m === dl ? -260 : m === dr ? W + 260 : hx; sy = m === dt ? -260 : m === db ? H + 260 : hy;
    }
    const delay = inner ? (dHead / 640) * 0.35 : 0.15 * hs(n, 3);
    const u = sm((inK - delay) / (1 - delay));
    let x = sx + (hx - sx) * u + drift, y = sy + (hy - sy) * u + dy;
    let r = (250 + 70 * hs(n, 4)) * (0.25 + 0.75 * u) * (1 + 0.03 * Math.sin(tt * 0.2 + n));
    if (outK > 0) {
      const cxp = W / 2, cyp = H / 2, dx = hx - cxp, dyy = hy - cyp, d = Math.hypot(dx, dyy) || 1;
      const v = sm((outK - Math.min(1, d / 1100) * 0.3) / 0.7);
      x += (dx / d) * v * 900; y += (dyy / d) * v * 900; r *= 1 - 0.45 * v;
    }
    return { x, y, r, n, show: u > 0.001 };
  });
  const live = puffs.filter((p) => p.show && p.r > 2);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {k >= 0.999 ? <rect x={0} y={0} width={W} height={H} fill={P.fogWipe} /> : null}
        {/* the scalloped cloud body: every puff's enlarged silhouette (so neighbours merge into one cartoon cloud) */}
        {live.map((p) => <circle key={"b" + p.n} cx={p.x} cy={p.y} r={p.r * 1.22} fill={P.fogWipe} />)}
        {live.map((p) => <Puff key={p.n} x={p.x} y={p.y} r={p.r} P={P} seed={p.n} />)}
      </svg>
    </AbsoluteFill>
  );
};
