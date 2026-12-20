// OWNER: agent b (overlays). The screen overlays (wired by the lead in Tripback.tsx under the labels):
//   THE ZIP GLOW (story driveSpeed(t).zip, 478-510: THE ZIP HOME round the bend + the driveway swing): a soft WARM GOLDEN VIGNETTE that
//     floods in from the frame edges (a radial gradient, the centre stays clear, never black, never a full-frame fill) with a few soft round
//     streak blobs sliding out toward the edges (round, never bar speed ticks); it fades out by 510.
//   THE CLOUD-OVER HUSH (story cloudAt(t).k rising 236-252): a faint cool lilac edge vignette that breathes in as the cloud covers the sun and
//     eases off by 270 (the fields + the sky do the real change; this only sells the moment).
// BUILT (agent b): both vignettes keep the middle ~60 % untouched (STEP_QA B1: a real edge vignette, never a colour filter). THE ZIP adds 12
// soft ROUND glow blobs (radial-gradient discs, warm white -> gold, no outline) that drift OUTWARD from ~40 % to ~70 % of the half-diagonal
// toward the edges and corners, growing + fading as they go (deterministic per frame; the top-left watermark corner is skipped).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { driveSpeed, cloudAt, FPS, k1 } from "./story";
import { OW, OH } from "./ov_kit";

/** the zip's round blobs: angle (rad, screen; 0 = right, y down), speed, phase, size */
const BLOBS = Array.from({ length: 12 }, (_, i) => ({ a: (i / 12) * Math.PI * 2 + 0.35 * Math.sin(i * 2.7), sp: 0.045 + 0.02 * ((i * 5) % 3), ph: (i * 0.37) % 1, r: 34 + 14 * ((i * 7) % 4) }));

export const ScreenFx: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const zip = driveSpeed(t).zip;
  const hush = f >= 232 && f < 272 ? cloudAt(t).k * (1 - k1(f, [[252, 0], [270, 1]])) : 0;
  if (zip <= 0.001 && hush <= 0.001) return null;
  const blobs = zip > 0.001 ? BLOBS.flatMap((b, i) => {
    const u = (b.ph + (f - 478) * b.sp) % 1, rr = 0.4 + 0.3 * u, x = OW / 2 + Math.cos(b.a) * rr * OW * 0.62, y = OH / 2 + Math.sin(b.a) * rr * OH * 0.56;
    // skip the watermark corner (top-left)
    if (x < 0.45 * OW && y < 0.2 * OH) return [];
    const op = zip * Math.sin(Math.PI * u) * 0.55;
    return [<circle key={i} cx={x} cy={y} r={b.r * (0.8 + 0.7 * u)} fill="url(#tbZipBlob)" opacity={op} />];
  }) : [];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {zip > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 64% at 50% 50%, rgba(255,210,120,0) 60%, rgba(255,196,96,${0.3 * zip}) 85%, rgba(255,170,70,${0.48 * zip}) 100%)` }} />
      ) : null}
      {zip > 0.001 ? (
        <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="tbZipBlob">
              <stop offset="0%" stopColor="#fffbe8" stopOpacity={1} />
              <stop offset="55%" stopColor="#ffe08a" stopOpacity={0.7} />
              <stop offset="100%" stopColor="#ffc860" stopOpacity={0} />
            </radialGradient>
          </defs>
          {blobs}
        </svg>
      ) : null}
      {hush > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 64% at 50% 47%, rgba(120,110,220,0) 60%, rgba(110,100,210,${0.22 * hush}) 88%, rgba(90,80,190,${0.34 * hush}) 100%)` }} />
      ) : null}
    </AbsoluteFill>
  );
};
