// OWNER: agent b (overlays). THE CLOUD WIPE (shot 1 -> 2: story wipeAt; global frame; wired by the lead in Planefood.tsx UNDER the hook text,
// the captions and the watermark). The spec (lead):
//   - 92-98 (wipeAt.grow): as the camera pushes into THE MEAL (RIDE C1hook -> C1in), ONE soft round cream-white CARTOON CLOUD (PF_PAL wipeA,
//     scalloped puffy edge, a warm golden rim wipeRim, a soft lilac underside wipeShade below every scallop) billows out from the meal's spot
//     (wipeAt.x0 / y0 = WIPE_SCR) over the WHOLE frame by 98 (its radius passes the farthest corner + the scallops).
//   - 98-106 FULL COVER (the HARD CUT to THE FLAVOUR CLUB happens under it at 102): never a dead frame: round puffs (wipeB / white / a pale
//     lilac shade) keep billowing slowly inside the cover (drift), a few soft golden glints.
//   - 106-112 (wipeAt.open): the clouds PART from the frame centre: a scalloped HOLE (gold rim + lilac lip, like the cloud's own edge) opens
//     and grows past the corners by 112. Nothing from 112.
//   - Deterministic (seeded); coverage is guaranteed by construction (a mask, not loose puffs); never black, never storm grey; no tube shapes,
//     no hard light shafts; nothing new in the watermark corner (the watermark draws on top).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { wipeAt, PF_PAL } from "./story";
import { OW, OH, hs } from "./ov_kit";

const P = PF_PAL;
/** the scallop centres round a circle (cx, cy, R): n bumps of radius b, a slow per-bump billow */
const scallops = (cx: number, cy: number, R: number, n: number, b: number, drift: number, seed: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((i + 0.5 * hs(i, seed)) / n) * Math.PI * 2 + seed * 0.37, rr = b * (0.82 + 0.36 * hs(i, seed + 1)) * (1 + 0.05 * Math.sin(drift * 2 + i * 1.7));
    return { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R, r: rr };
  });
/** the cloud shape (a disc + its scallops) as circles, grown by `e` px (for the rim / the lip) */
const Shape: React.FC<{ cx: number; cy: number; R: number; S: { x: number; y: number; r: number }[]; e: number; fill: string; dy?: number }> = ({ cx, cy, R, S, e, fill, dy = 0 }) => (
  <g fill={fill}>
    <circle cx={cx} cy={cy + dy} r={Math.max(0, R + e)} />
    {S.map((s, i) => <circle key={i} cx={s.x} cy={s.y + dy} r={Math.max(0, s.r + e)} />)}
  </g>
);
/** the puffs that billow inside the cover */
const Billow: React.FC<{ drift: number }> = ({ drift }) => (
  <g>
    {Array.from({ length: 26 }, (_, i) => {
      const x = hs(i, 11) * OW, y = hs(i, 12) * OH, r = 120 + 170 * hs(i, 13);
      const bx = x + 26 * Math.sin(drift * 1.3 + i), by = y + 18 * Math.cos(drift * 1.1 + i * 1.9), rr = r * (1 + 0.06 * Math.sin(drift * 1.7 + i * 0.7));
      return (
        <g key={i}>
          <circle cx={bx} cy={by + rr * 0.16} r={rr} fill={P.wipeShade} opacity={0.32} />
          <circle cx={bx} cy={by} r={rr} fill={i % 3 === 0 ? "#ffffff" : P.wipeB} opacity={0.55} />
          <circle cx={bx - rr * 0.25} cy={by - rr * 0.3} r={rr * 0.42} fill="#ffffff" opacity={0.45} />
        </g>
      );
    })}
    {Array.from({ length: 9 }, (_, i) => {
      const x = (0.08 + 0.84 * hs(i, 21)) * OW, y = (0.2 + 0.7 * hs(i, 22)) * OH, s = 14 + 18 * hs(i, 23), tw = 0.5 + 0.5 * Math.sin(drift * 3 + i * 2.1);
      return <path key={i} d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`} fill={P.wipeRim} opacity={0.35 + 0.45 * tw} />;
    })}
  </g>
);

export const CloudWipe: React.FC = () => {
  const f = useCurrentFrame();
  const D = wipeAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const g = D.grow, o = D.open, drift = D.drift;
  const far = Math.hypot(OW, OH);
  const RIM = 12, LIP = 22;
  if (o <= 0) {
    // THE GROW (92-98) + THE FULL COVER (98-106): one big cloud from the meal
    const cx = D.x0 * OW, cy = D.y0 * OH, R = 40 + (far + 260) * g, b = 70 + 150 * g, n = Math.round(14 + 10 * g);
    const S = scallops(cx, cy, R, n, b, drift, 3);
    const full = g >= 1;
    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <clipPath id="pfWipeIn">{full ? <rect x={0} y={0} width={OW} height={OH} /> : <>
              <circle cx={cx} cy={cy} r={R} />{S.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} />)}
            </>}</clipPath>
          </defs>
          {full ? <rect x={0} y={0} width={OW} height={OH} fill={P.wipeA} /> : <>
            <Shape cx={cx} cy={cy} R={R} S={S} e={RIM} fill={P.wipeRim} />
            <Shape cx={cx} cy={cy} R={R} S={S} e={0} fill={P.wipeShade} dy={LIP * 0.6} />
            <Shape cx={cx} cy={cy} R={R} S={S} e={-LIP * 0.35} fill={P.wipeA} dy={-LIP * 0.2} />
          </>}
          <g clipPath="url(#pfWipeIn)"><Billow drift={drift} /></g>
        </svg>
      </AbsoluteFill>
    );
  }
  // THE PARTING (106-112): a scalloped hole opens from the frame centre
  const cx = OW / 2, cy = OH * 0.5, R = 30 + (far * 0.62 + 300) * o, b = 60 + 140 * o, n = Math.round(14 + 10 * o);
  const S = scallops(cx, cy, R, n, b, drift, 7);
  const hole = (e: number, dy = 0) => <><circle cx={cx} cy={cy + dy} r={Math.max(0, R + e)} fill="black" />{S.map((s, i) => <circle key={i} cx={s.x} cy={s.y + dy} r={Math.max(0, s.r + e)} fill="black" />)}</>;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <mask id="pfWipeRim" maskUnits="userSpaceOnUse" x={0} y={0} width={OW} height={OH}><rect width={OW} height={OH} fill="white" />{hole(0)}</mask>
          <mask id="pfWipeLip" maskUnits="userSpaceOnUse" x={0} y={0} width={OW} height={OH}><rect width={OW} height={OH} fill="white" />{hole(RIM)}</mask>
          <mask id="pfWipeFill" maskUnits="userSpaceOnUse" x={0} y={0} width={OW} height={OH}><rect width={OW} height={OH} fill="white" />{hole(RIM + LIP, LIP * 0.5)}</mask>
        </defs>
        <rect width={OW} height={OH} fill={P.wipeRim} mask="url(#pfWipeRim)" />
        <rect width={OW} height={OH} fill={P.wipeShade} mask="url(#pfWipeLip)" />
        <g mask="url(#pfWipeFill)">
          <rect width={OW} height={OH} fill={P.wipeA} />
          <Billow drift={drift} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
