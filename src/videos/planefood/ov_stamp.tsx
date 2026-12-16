// OWNER: agent b (overlays). THE "-30%" STAMP (shot 2: story stampAt; global frame; wired by the lead in Planefood.tsx). The spec (lead):
//   - "-30%" in a chunky red rubber-STAMP style (stampRed fill / stampInk letters, a bold double rim, a slight tilt, an ink-speckle texture +
//     a few worn streaks) at STAMP_SCR (centre x, y, cap height >= 6 % of the frame height), above the drooping SALTY + SWEET blobs; slams in
//     163-169 (scale 1.35 -> 0.96 -> 1.02 -> 1), SETTLED exactly 1 from 169 (ON "thirty" 170), held to 222, shrinking away 222-228. Never over
//     a face, never in the watermark corner. Its place comes from ov_labels clubLayout (it never overlaps the SALTY / SWEET tags: it moves up
//     toward the top band first). (fx: a soft dust puff on the tray on the slam.)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { stampAt, PF_PAL, FPS } from "./story";
import { OW, OH, hs, snap, Word } from "./ov_kit";
import { clubLayout } from "./ov_labels";

const TXT = "-30%", ROT = -4, INK = "#241726";
export const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  const k = snap(stampAt(f / FPS)), P = PF_PAL;
  if (k <= 0.001) return null;
  const { stamp, G } = clubLayout();
  const { cap, tw, bw, bh } = G, r = cap * 0.3;
  // the first slam frame comes in at half opacity (no 1-frame pop of a full giant stamp)
  const op = f < 164 ? 0.55 : 1;
  const specks = Array.from({ length: 70 }, (_, i) => ({ x: (hs(i, 1) - 0.5) * bw, y: (hs(i, 2) - 0.5) * bh, r: 2 + 7 * hs(i, 3) * hs(i, 3) }));
  const streaks = Array.from({ length: 5 }, (_, i) => ({ x: (hs(i, 4) - 0.5) * bw * 0.8, y: (hs(i, 5) - 0.5) * bh * 0.8, w: bw * (0.12 + 0.18 * hs(i, 6)) }));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <mask id="pfStampSpeck" maskUnits="userSpaceOnUse" x={-bw} y={-bh} width={bw * 2} height={bh * 2}>
            <rect x={-bw} y={-bh} width={bw * 2} height={bh * 2} fill="white" />
            {specks.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="black" opacity={0.5} />)}
            {streaks.map((s, i) => <rect key={i} x={s.x - s.w / 2} y={s.y - 3} width={s.w} height={6} rx={3} fill="black" opacity={0.28} transform={`rotate(-12 ${s.x} ${s.y})`} />)}
          </mask>
        </defs>
        <g transform={`translate(${stamp.cx} ${stamp.cy}) rotate(${ROT}) scale(${k})`} opacity={op}>
          <rect x={-bw / 2 + 10} y={-bh / 2 + 14} width={bw} height={bh} rx={r} fill={INK} opacity={0.32} />
          <g mask="url(#pfStampSpeck)">
            <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={r} fill={P.stampRed} stroke={INK} strokeWidth={12} />
            <rect x={-bw / 2 + 17} y={-bh / 2 + 17} width={bw - 34} height={bh - 34} rx={r * 0.7} fill="none" stroke={P.stampInk} strokeWidth={8} />
            <rect x={-bw / 2 + 31} y={-bh / 2 + 31} width={bw - 62} height={bh - 62} rx={r * 0.55} fill="none" stroke={P.stampInk} strokeWidth={3} opacity={0.7} />
            <Word s={TXT} x={-tw / 2} y={0} cap={cap} fill={P.stampInk} stroke={INK} sw={cap * 0.07} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
