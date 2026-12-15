// OWNER: agent b (overlays). THE LENS WIPE (shot 1 -> 2: story lensAt; global frame; wired by the lead in Upside.tsx UNDER the hook text, the
// captions and the watermark). BUILT (agent b). The spec:
//   - 70-79 (lensAt.grow): as the camera pushes into BEAN's CUTE CARTOON eye, a round cartoon LENS swells from his eye's spot on screen
//     (lensAt.x0 / y0 = story EYE_SCR) out over the WHOLE frame by 79 (the centre drifting to the frame centre): a chunky warm BRASS-GOLD
//     RING with an ink rim + rivets (the SAME look as THE LENS WINDOW's ring in body.ts), filled with warm glassy light (a cream-gold radial
//     gradient), a big white HIGHLIGHT crescent + two round glints. NEVER an anatomical eye: no veins, no iris fibres, no black pupil.
//   - 79-82 FULL COVER (the HARD CUT at 80 happens under it): the glass gently shimmers (two soft round glints drift, a warm sheen pulses).
//   - 82-88 (lensAt.shrink): THE MATCH CUT: the disc SHRINKS onto THE LENS WINDOW's ring: its centre + radius are PROJECTED from the real
//     ring (body WIN_RING_R on LENSWIN_C) through the shot-2 camera at 88 (story camBase(2, 88)), so it lands on the brass ring whatever the
//     cam pass does; its glass fades to clear so the cinema shows through. At 88 nothing is drawn (the real ring is there).
//   - Deterministic; sizes at 1080 x 1920 and scaled; no 1-frame pops (everything scales / fades).
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { lensAt, camBase, EYE, LENSWIN_C, UD_PAL, V3 } from "./story";
import { WIN_RING_R, WIN_RING_T, WIN_RING_Z } from "./body";

const W = 1080, H = 1920;
/** THE LENS WINDOW's ring on screen in the shot-2 camera at 88: centre (px) + centre-line radius + tube width (px at 1080 x 1920) */
const ringOnScreen = (() => {
  let memo: { x: number; y: number; r: number; w: number } | null = null;
  return () => {
    if (memo) return memo;
    const c = camBase(2, 88), P: V3 = [EYE[0] + LENSWIN_C[0], EYE[1] + LENSWIN_C[1], EYE[2] + WIN_RING_Z];
    const f = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], fl = Math.hypot(f[0], f[1], f[2]);
    const F = f.map((v) => v / fl), Rr = [-F[2], 0, F[0]], rl = Math.hypot(Rr[0], Rr[2]) || 1, R = Rr.map((v) => v / rl);
    const U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]];
    const d = [P[0] - c.pos[0], P[1] - c.pos[1], P[2] - c.pos[2]], z = d[0] * F[0] + d[1] * F[1] + d[2] * F[2];
    const tv = Math.tan((c.fov * Math.PI) / 360), th = tv * (W / H);
    const x = (d[0] * R[0] + d[1] * R[1] + d[2] * R[2]) / (z * th), y = (d[0] * U[0] + d[1] * U[1] + d[2] * U[2]) / (z * tv);
    const pxPerM = H / (2 * z * tv);
    memo = { x: (0.5 + x / 2) * W, y: (0.5 - y / 2) * H, r: WIN_RING_R * pxPerM, w: 2 * WIN_RING_T * pxPerM };
    return memo;
  };
})();
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export const LensWipe: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const L = lensAt(f);
  if (!L.on || L.cover <= 0.001) return null;
  const ink = UD_PAL.ink, T = ringOnScreen();
  const g = L.grow, s = L.shrink;
  // grow: from the eye's spot to the frame centre, radius 46 -> 1260 (its inner edge clears the frame corners by 79)
  const gx = (L.x0 + (0.5 - L.x0) * sm(g * 1.15)) * W, gy = (L.y0 + (0.5 - L.y0) * sm(g * 1.15)) * H;
  const rG = 46 + (1260 - 46) * g * g * (0.35 + 0.65 * g) / 1;
  const cx = gx + (T.x - gx) * s, cy = gy + (T.y - gy) * s;
  const r = rG + (T.r - rG) * s;
  const bw = Math.max(10, r * 0.16 + (T.w - r * 0.16) * s);   // the brass band width (lands on the real ring's tube)
  const glass = 1 - s;
  // full-cover shimmer (79-82) + a glint drift through the whole wipe
  const sh = Math.sin((f - 70) * 0.9) * 0.5 + 0.5, drift = (f - 70) / 18;
  const rc = Math.min(r, 640);   // the highlight + glints stay inside the frame (and clear of the watermark corner) at full cover
  const riv = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2 + 0.1);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="udLensGlass" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fffaf0" /><stop offset="55%" stopColor={UD_PAL.lensGlass} /><stop offset="100%" stopColor={UD_PAL.lensGlassDk} />
          </radialGradient>
          <radialGradient id="udLensSheen" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.55} /><stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={Math.max(1, r - bw * 0.4)} fill="url(#udLensGlass)" opacity={glass} />
        {/* the soft warm sheen + two round glints drifting (never a dead frame) */}
        <circle cx={cx - rc * (0.2 - 0.15 * drift)} cy={cy - rc * (0.1 - 0.1 * drift)} r={rc * 0.6} fill="url(#udLensSheen)" opacity={glass * (0.5 + 0.3 * sh)} />
        <circle cx={cx + rc * (0.4 - 0.08 * drift)} cy={cy - rc * (0.3 - 0.06 * drift)} r={rc * 0.06} fill="#ffffff" opacity={0.85 * glass} />
        <circle cx={cx + rc * (0.52 - 0.08 * drift)} cy={cy - rc * (0.18 - 0.06 * drift)} r={rc * 0.03} fill="#ffffff" opacity={0.8 * glass} />
        <path d={`M ${cx - rc * 0.66} ${cy - rc * 0.08} A ${rc * 0.7} ${rc * 0.7} 0 0 1 ${cx - rc * 0.22} ${cy - rc * 0.6}`} fill="none" stroke="#ffffff" strokeWidth={rc * 0.075} strokeLinecap="round" opacity={0.85 * glass} />
        {/* the chunky brass ring: ink rim, brass band, a darker inner lip, a light top bevel, rivets */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth={bw + Math.max(6, bw * 0.16)} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={UD_PAL.brass} strokeWidth={bw} />
        <circle cx={cx} cy={cy} r={r - bw * 0.36} fill="none" stroke={UD_PAL.brassDk} strokeWidth={bw * 0.2} />
        <path d={`M ${cx - r * 0.94} ${cy - r * 0.34} A ${r} ${r} 0 0 1 ${cx + r * 0.34} ${cy - r * 0.94}`} fill="none" stroke="#fff0b8" strokeWidth={bw * 0.18} strokeLinecap="round" opacity={0.75} />
        {riv.map((a, i) => <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={bw * 0.16} fill={UD_PAL.goldDk} stroke={ink} strokeWidth={Math.max(1.5, bw * 0.04)} />)}
      </svg>
    </AbsoluteFill>
  );
};
