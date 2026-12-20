// OWNER: agent b (overlays). Two screen overlays (wired by the lead in Step.tsx under the labels):
//   THE BLUE FLASH (story joltAt.flash, 84-104, "in the dark?"): a soft BLUE VIGNETTE that floods in from the frame edges (a radial gradient,
//     the centre stays clear, never black, never a full-frame fill) + a faint cool tint; it fades out by 104.
//   THE HEART ICON (story heartAt, shot 3, 216-256): a cute round cartoon HEART (two round lobes + a round point, an ink rim, a shine) ABOVE
//     BEAN's head (cast headScr; never on the chest), popping up from the head top (rise), SETTLED ON "heart" 222, PULSING on each beat (BA 222,
//     DUM 230, softer 240 / 250) with short round motion ticks round it; out 250-256 (swell + fade: never a speck). Clear of the labels'
//     "BA-DUM!" (BADUM_SCR is above it: the heart sits just over the head).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { joltAt, heartAt, ovOp, SP_PAL, FPS, shotAt, WF } from "./story";
import { headScr } from "./cast";
import { OW, OH, snap, TOP_Y, WM_X } from "./ov_kit";

const P = SP_PAL;
const INK_W = 10;
const heartPath = (s: number) => `M0 ${s * 0.9} C${-s * 1.25} ${s * 0.1} ${-s * 1.05} ${-s * 1.05} 0 ${-s * 0.5} C${s * 1.05} ${-s * 1.05} ${s * 1.25} ${s * 0.1} 0 ${s * 0.9} Z`;

export const ScreenFx: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const J = joltAt(t), H = heartAt(t);
  const flash = J.flash;
  let heart: React.ReactNode = null;
  if (H.k > 0.001 && shotAt(f).id === 3) {
    const [x0, y0, r0] = headScr(3, t, "bean");
    let x = x0 * 0.75;
    const r = r0 * 0.75;
    let y = y0 * 0.75 - r * (1.9 + 0.5 * H.rise);
    const s = Math.max(48, Math.min(100, r * 0.75)) * (1 + 0.16 * H.beat), k = snap(H.k);
    // (watermark) ONE decision for the whole hold (from the head on "heart" 222, so the heart never jumps): a heart that would rise into the
    // top band caps its rise just under the band when it still clears the hair, else slides right of the watermark corner
    const [, yK, rK0] = headScr(3, WF.heart / FPS, "bean"), rK = rK0 * 0.75, sMax = Math.max(48, Math.min(100, rK * 0.75)) * 1.16;
    const yMin = TOP_Y * OH + sMax * 1.05;
    if (yK * 0.75 - rK * 2.4 - sMax * 1.2 < TOP_Y * OH) {
      if (yK * 0.75 - rK * 1.2 - sMax * 0.7 >= yMin) y = Math.max(y, yMin);
      else x = Math.max(x, WM_X * OW + sMax * 2.1);
    }
    heart = (
      <g transform={`translate(${x} ${y}) scale(${k})`} opacity={ovOp(H.k)}>
        {H.ticks > 0.05 ? [-1, 1].map((sd) => (
          <g key={sd} stroke={P.ink} strokeWidth={9} strokeLinecap="round" opacity={H.ticks}>
            <path d={`M${sd * s * 1.35} ${-s * 0.55} L${sd * s * (1.35 + 0.35 * H.ticks)} ${-s * 0.8}`} />
            <path d={`M${sd * s * 1.45} ${s * 0.05} L${sd * s * (1.45 + 0.4 * H.ticks)} ${s * 0.05}`} />
          </g>
        )) : null}
        <path d={heartPath(s)} transform="translate(8 12)" fill={P.ink} opacity={0.28} />
        <path d={heartPath(s)} fill={P.heart} stroke={P.ink} strokeWidth={INK_W} strokeLinejoin="round" />
        <path d={`M${s * 0.25} ${s * 0.55} Q${s * 0.7} ${s * 0.2} ${s * 0.72} ${-s * 0.15}`} fill="none" stroke={P.heartDk} strokeWidth={s * 0.1} strokeLinecap="round" opacity={0.6} />
        <ellipse cx={-s * 0.45} cy={-s * 0.35} rx={s * 0.22} ry={s * 0.12} fill={P.heartHi} transform={`rotate(-30 ${-s * 0.45} ${-s * 0.35})`} />
      </g>
    );
  }
  if (flash <= 0.001 && !heart) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {flash > 0.001 ? (
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 62% 48% at 50% 48%, rgba(58,106,255,0) 30%, rgba(40,80,220,${0.55 * flash}) 75%, rgba(30,60,200,${0.8 * flash}) 100%)` }} />
      ) : null}
      {heart ? <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>{heart}</svg> : null}
    </AbsoluteFill>
  );
};
