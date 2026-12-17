// OWNER: agent b (overlays). THE SMELL-PUFF WIPE (shot 2 -> 3: story wipeAt; global frame; wired by the lead in Mosquito.tsx UNDER the hook
// text, the captions and the watermark). The spec (lead):
//   - 352-358 (wipeAt.grow): ONE soft round cream-yellow cartoon SMELL-PUFF cloud (MQ_PAL wipeA cream, wipeB yellow puffs, a warm golden rim
//     wipeRim, a soft peach underside wipeShade below every scallop) billows out from the left sleeve's spot (wipeAt.x0 / y0 = WIPE_SCR) over
//     the WHOLE frame by 358.
//   - 358-365 FULL COVER (the HARD CUT to THE YARD happens under it at 361): never a dead frame: round puffs keep billowing slowly (drift), a
//     few soft golden glints (agent b: a couple of tiny cheese-wedge glints are welcome; no text).
//   - 365-371 (wipeAt.open): the puffs PART from the frame centre onto BEAN's shoulder in the yard (C3skin). Nothing from 371.
//   - Deterministic (seeded); coverage guaranteed by construction (a mask, not loose puffs); never black, never grey; no tube / wavy-line
//     shapes, no hard light shafts; nothing new in the watermark corner (the watermark draws on top).
// BUILT (agent b): the grow = one scalloped cloud (gold rim, peach lip, cream body) from WIPE_SCR; the cover = a cream base + 24 opaque
// layered cloud puffs billowing slowly + gold cheese-wedge glints; the parting = a scalloped hole from the centre with the same rim + lip.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { wipeAt, MQ_PAL } from "./story";
import { OW, OH, hs, CheeseIcon } from "./ov_kit";

const P = MQ_PAL;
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
/** ONE cloud puff (a flat-bottomed cluster of round lobes): its lobes (cx, cy, r) */
const lobes = (x: number, y: number, r: number, seed: number, drift: number) =>
  [[-0.62, 0.18, 0.56], [0.62, 0.2, 0.54], [-0.22, -0.22, 0.7], [0.3, -0.12, 0.62], [0, 0.26, 0.66]].map(([dx, dy, k], j) => ({
    x: x + dx * r, y: y + dy * r, r: r * k * (0.92 + 0.16 * hs(seed, j)) * (1 + 0.04 * Math.sin(drift * 1.6 + j * 1.3 + seed)),
  }));
/** the puffs that billow inside the cover: opaque layered cloud puffs (peach shade under, a gold rim, cream / yellow body, a white shine),
 *  back to front by y; tiny gold cheese-wedge glints + 4-point sparkles twinkle between them (none in the watermark corner) */
const Billow: React.FC<{ drift: number }> = ({ drift }) => {
  const puffs = Array.from({ length: 24 }, (_, i) => {
    const x = (-0.08 + 1.16 * hs(i, 11)) * OW, y = (-0.05 + 1.1 * hs(i, 12)) * OH, r = 150 + 130 * hs(i, 13);
    return { i, x: x + 24 * Math.sin(drift * 1.3 + i), y: y + 16 * Math.cos(drift * 1.1 + i * 1.9), r };
  }).sort((a, b) => a.y - b.y);
  const safe = (x: number, y: number) => !(x < 0.45 * OW && y < 0.15 * OH);
  return (
    <g>
      {puffs.map(({ i, x, y, r }) => {
        const L = lobes(x, y, r, i, drift);
        return (
          <g key={i}>
            {L.map((l, j) => <circle key={"s" + j} cx={l.x} cy={l.y + r * 0.14} r={l.r} fill={P.wipeShade} />)}
            {L.map((l, j) => <circle key={"r" + j} cx={l.x} cy={l.y} r={l.r + 7} fill={P.wipeRim} />)}
            {L.map((l, j) => <circle key={"b" + j} cx={l.x} cy={l.y} r={l.r} fill={i % 3 === 0 ? P.wipeB : P.wipeA} />)}
            <circle cx={L[2].x - L[2].r * 0.28} cy={L[2].y - L[2].r * 0.3} r={L[2].r * 0.34} fill="#ffffff" opacity={0.7} />
          </g>
        );
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const x = (0.12 + 0.76 * hs(i, 31)) * OW, y = (0.2 + 0.7 * hs(i, 32)) * OH, tw = 0.5 + 0.5 * Math.sin(drift * 3 + i * 2.1);
        if (!safe(x, y)) return null;
        return <g key={"c" + i} transform={`translate(${x} ${y}) rotate(${-14 + 28 * hs(i, 33)}) scale(${0.85 + 0.2 * tw})`} opacity={0.55 + 0.45 * tw}><CheeseIcon s={58} ink={P.wipeRim} sw={6} /></g>;
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const x = (0.08 + 0.84 * hs(i, 21)) * OW, y = (0.2 + 0.7 * hs(i, 22)) * OH, s = 14 + 18 * hs(i, 23), tw = 0.5 + 0.5 * Math.sin(drift * 3 + i * 2.1);
        if (!safe(x, y)) return null;
        return <path key={i} d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`} fill={P.wipeRim} opacity={0.35 + 0.45 * tw} />;
      })}
    </g>
  );
};

export const SmellWipe: React.FC = () => {
  const f = useCurrentFrame();
  const D = wipeAt(f);
  if (!D.on || D.cover <= 0.001) return null;
  const g = D.grow, o = D.open, drift = D.drift;
  const far = Math.hypot(OW, OH);
  const RIM = 12, LIP = 22;
  if (o <= 0) {
    // THE GROW (352-358) + THE FULL COVER (358-365): one big puff cloud from the sleeve
    const cx = D.x0 * OW, cy = D.y0 * OH, R = 40 + (far + 260) * g, b = 70 + 150 * g, n = Math.round(14 + 10 * g);
    const S = scallops(cx, cy, R, n, b, drift, 3);
    const full = g >= 1;
    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <clipPath id="mqWipeIn">{full ? <rect x={0} y={0} width={OW} height={OH} /> : <>
              <circle cx={cx} cy={cy} r={R} />{S.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} />)}
            </>}</clipPath>
          </defs>
          {full ? <rect x={0} y={0} width={OW} height={OH} fill={P.wipeA} /> : <>
            <Shape cx={cx} cy={cy} R={R} S={S} e={RIM} fill={P.wipeRim} />
            <Shape cx={cx} cy={cy} R={R} S={S} e={0} fill={P.wipeShade} dy={LIP * 0.6} />
            <Shape cx={cx} cy={cy} R={R} S={S} e={-LIP * 0.35} fill={P.wipeA} dy={-LIP * 0.2} />
          </>}
          <g clipPath="url(#mqWipeIn)"><Billow drift={drift} /></g>
        </svg>
      </AbsoluteFill>
    );
  }
  // THE PARTING (365-371): a scalloped hole opens from the frame centre
  const cx = OW / 2, cy = OH * 0.5, R = 30 + (far * 0.62 + 300) * o, b = 60 + 140 * o, n = Math.round(14 + 10 * o);
  const S = scallops(cx, cy, R, n, b, drift, 7);
  const hole = (e: number, dy = 0) => <><circle cx={cx} cy={cy + dy} r={Math.max(0, R + e)} fill="black" />{S.map((s, i) => <circle key={i} cx={s.x} cy={s.y + dy} r={Math.max(0, s.r + e)} fill="black" />)}</>;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <mask id="mqWipeRim" maskUnits="userSpaceOnUse" x={0} y={0} width={OW} height={OH}><rect width={OW} height={OH} fill="white" />{hole(0)}</mask>
          <mask id="mqWipeLip" maskUnits="userSpaceOnUse" x={0} y={0} width={OW} height={OH}><rect width={OW} height={OH} fill="white" />{hole(RIM)}</mask>
          <mask id="mqWipeFill" maskUnits="userSpaceOnUse" x={0} y={0} width={OW} height={OH}><rect width={OW} height={OH} fill="white" />{hole(RIM + LIP, LIP * 0.5)}</mask>
        </defs>
        <rect width={OW} height={OH} fill={P.wipeRim} mask="url(#mqWipeRim)" />
        <rect width={OW} height={OH} fill={P.wipeShade} mask="url(#mqWipeLip)" />
        <g mask="url(#mqWipeFill)">
          <rect width={OW} height={OH} fill={P.wipeA} />
          <Billow drift={drift} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
