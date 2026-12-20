// OWNER: agent b (overlays). THE THOUGHT BUBBLE (shot 4, THE GHOST STEP; wired by the lead in Step.tsx above the labels). The spec (lead):
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = centre x, y, radius as a fraction of the frame WIDTH): a big round fluffy THOUGHT CLOUD (round
//     lobes, white, a thick ink rim, a soft drop shadow) above BEAN's head, its tail = 3 shrinking round dots down toward his head (faceOf).
//     Pops in 323-329, SETTLED from 329 (ON "brain" 330), held to 528, out 528-534 (swell + fade: never a speck).
//   THE BRAIN (thoughtAt.brain / brainAt): a round pink-orange BRAIN blob (round lobes, curly grooves, dot eyes, a tiny CLOSED smile) in a
//     tiny round HARD HAT (a dome + a brim; never glasses), hugging a FAT ROUND rolled BLUEPRINT SCROLL (a short fat rounded roll, never a
//     stick or a pencil). build (337-360): it taps the pieces of THE BLUEPRINT STEP into place beside it (a wide cyan slab, a fat DASHED
//     outline drawn first, then the fill piece by piece, a "tink" sparkle per piece ON 341 / 346 / 350 / 355, a finished sparkle ON 350);
//     proud 358-464 (eyes closed happy, chin up); worry 464-500 (eyes WIDE, the bubble's step flickers out WITH the real one, ghostStepAt.blink);
//     shrug 506-528 (shrugAt: two short round arms up, a sheepish smile, the scroll tucked under).
// Rules: never over a face; the watermark corner + the hook band stay clear; no text inside the bubble; no open mouth.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thoughtAt, brainAt, ghostStepAt, ovOp, SP_PAL, THOUGHT_SCR, FPS, cycSin } from "./story";
import { OW, OH, snap, solve, facesOver, faceOf, bodiesOver, CAP_BAND, WM_RECT, Rect } from "./ov_kit";

const P = SP_PAL;
const INK_W = 11;
/** the bubble step's dashed outline: a deep blueprint blue (white would vanish on the white cloud) */
const BP_INK = "#2a86d4";
/** the cloud's lobes (centre 0, 0; radius R): n round lobes on an ellipse */
const lobes = (R: number, n = 9) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return { x: Math.cos(a) * R * 0.78, y: Math.sin(a) * R * 0.6, r: R * (0.34 + 0.06 * ((i * 7) % 3)) }; });
type Lay = { x: number; y: number; R: number; tail: [number, number, number][] };
let LAY: Lay | null = null;
/** the cloud's half sizes for radius R (the lobes reach ~1.24 R across, ~1.06 R down; + the ink + the drop shadow) */
const halfOf = (R: number) => ({ hw: R * 1.24 + INK_W + 8, hh: R * 1.06 + INK_W + 14 });
/** THE BUBBLE's layout (once; static on the hold): the BIGGEST cloud (THOUGHT_SCR radius down to 0.12 of the width) that sits fully clear of
 *  every face AND every body (BEAN's torso / hands / feet, PAL) over 323-534, with its bottom no lower than BEAN's chin (above or beside his
 *  head: never on his body), clear of the watermark corner + the caption band; then (a very tight framing) clear of the faces only. */
export const thoughtLay = (): Lay => {
  if (LAY) return LAY;
  const A = 323, B = 534, faces = facesOver(A, B), bodies = bodiesOver(A, B), hd = faceOf("bean", A, B);
  const cx = THOUGHT_SCR[0] * OW, cy = THOUGHT_SCR[1] * OH, maxY = hd[1] + hd[2] * 1.1;
  const ladder: number[] = [];
  for (let r = THOUGHT_SCR[2]; r >= 0.12 - 1e-6; r -= 0.01) ladder.push(r * OW);
  let pick: { x: number; y: number; R: number } | null = null;
  for (const obs of [[...faces, ...bodies, CAP_BAND, WM_RECT], [...faces, CAP_BAND, WM_RECT]]) {
    for (const R of ladder) {
      const { hw, hh } = halfOf(R), p = solve(`thought|${obs.length}|${R.toFixed(0)}`, cx, cy, hw, hh, obs, { up: 0.5, quiet: true, top: 0.035, maxY, m: 16 });
      if (p.ok) { pick = { x: p.x, y: p.y, R }; break; }
    }
    if (pick) break;
  }
  if (!pick) {
    const R = 0.12 * OW, { hw, hh } = halfOf(R);
    const p = solve("thought|fallback", cx, cy, hw, hh, [...faces, CAP_BAND, WM_RECT], { up: 0.5, top: 0.035, w: [...faces.map(() => 40), 1, 8] });
    pick = { x: p.x, y: p.y, R };
  }
  const { x, y, R } = pick;
  // the tail: 3 shrinking dots from the cloud's rim (toward BEAN's head) to just off his head's top corner
  const hx = hd[0] + Math.sign(x - hd[0] || 1) * hd[2] * 0.95, hy = hd[1] - hd[2] * 1.05;
  const ang = Math.atan2(hy - y, hx - x), sx = x + Math.cos(ang) * R * 1.12, sy = y + Math.sin(ang) * R * 0.95;
  const tail: [number, number, number][] = [[0.22, 0, 26], [0.55, 1, 18], [0.86, 2, 11]].map(([u, , r]) => [sx + (hx - sx) * u, sy + (hy - sy) * u, r * Math.max(0.8, R / (0.18 * OW))]);
  LAY = { x, y, R, tail };
  return LAY;
};
/** the bubble's screen box (ov_labels keeps every shot-4 label off it) */
export const thoughtRects = (): Rect[] => {
  const L = thoughtLay(), { hw, hh } = halfOf(L.R);
  return [{ x0: L.x - hw, x1: L.x + hw, y0: L.y - hh, y1: L.y + hh }, ...L.tail.map(([x, y, r]) => ({ x0: x - r - 6, x1: x + r + 6, y0: y - r - 6, y1: y + r + 6 }))];
};
const LOBES: [number, number, number][] = [[-0.45, -0.2, 0.5], [0.0, -0.38, 0.52], [0.45, -0.2, 0.5], [-0.3, 0.22, 0.5], [0.3, 0.22, 0.5]];
/** the cute brain in a tiny round hard hat with a fat round blueprint scroll (centre 0, 0; half width s) */
const Brain: React.FC<{ s: number; proud: number; worry: number; shrug: number; tap: number }> = ({ s, proud, worry, shrug, tap }) => {
  const arm = (sd: number) => {
    // (QA B5) short round arms: down at its sides (building: one taps), or THE SHRUG: both elbows bent out + down, both round open palms
    // turned UP out beside the head (a symmetric "dunno", never a lone raised mitten)
    const ax = sd * 0.62 * s, ay = 0.25 * s, ex = ax + sd * (0.22 + 0.42 * shrug) * s, ey = ay + (0.12 - 0.3 * shrug) * s - (sd > 0 ? 0.06 * tap * s : 0);
    const cx = ax + sd * (0.14 + 0.2 * shrug) * s, cy = ay + (0.1 + 0.3 * shrug) * s;
    return (
      <g key={"a" + sd}>
        <path d={`M${ax} ${ay} Q${cx} ${cy} ${ex} ${ey}`} fill="none" stroke={P.thoughtRim} strokeWidth={s * 0.2} strokeLinecap="round" />
        <path d={`M${ax} ${ay} Q${cx} ${cy} ${ex} ${ey}`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.13} strokeLinecap="round" />
        {/* a round mitten; in THE SHRUG an open palm turned UP (a wide flat oval: a "dunno" palm, never a fist) */}
        <ellipse cx={ex} cy={ey - 0.02 * shrug * s} rx={(0.12 + 0.05 * shrug) * s} ry={(0.12 - 0.05 * shrug) * s} fill={P.brain} stroke={P.thoughtRim} strokeWidth={s * 0.04} />
      </g>
    );
  };
  const eyeR = 0.07 * s * (1 + 0.7 * worry);
  return (
    <g transform={`rotate(${-6 * proud + 9 * shrug}) translate(0 ${-0.1 * shrug * s})`}>
      {[-1, 1].map(arm)}
      {LOBES.map(([x, y, r], i) => <circle key={i} cx={x * s} cy={y * s} r={r * s} fill={P.brain} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} />)}
      {LOBES.map(([x, y, r], i) => <circle key={"f" + i} cx={x * s} cy={y * s} r={r * s - INK_W * 0.4} fill={P.brain} />)}
      <ellipse cx={-0.5 * s} cy={-0.35 * s} rx={0.16 * s} ry={0.07 * s} fill={P.brainHi} transform={`rotate(-30 ${-0.5 * s} ${-0.35 * s})`} />
      <path d={`M${-0.62 * s} ${-0.1 * s} q${0.15 * s} ${-0.15 * s} ${0.3 * s} 0 M${0.38 * s} ${-0.12 * s} q${0.12 * s} ${0.1 * s} ${0.24 * s} 0`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.07} strokeLinecap="round" />
      {/* (QA B5) brain folds: a wavy centre fissure between the hemispheres + curly grooves on every lobe */}
      <path d={`M0 ${-0.6 * s} q${0.07 * s} ${0.07 * s} 0 ${0.14 * s} q${-0.07 * s} ${0.07 * s} 0 ${0.14 * s}`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.07} strokeLinecap="round" />
      <path d={`M${-0.82 * s} ${0.2 * s} q${0.1 * s} ${-0.12 * s} ${0.2 * s} ${-0.02 * s} M${0.62 * s} ${0.22 * s} q${0.1 * s} ${-0.12 * s} ${0.2 * s} 0 M${-0.5 * s} ${0.52 * s} q${0.12 * s} ${-0.1 * s} ${0.24 * s} 0 M${0.28 * s} ${0.54 * s} q${0.12 * s} ${-0.1 * s} ${0.22 * s} ${0.02 * s} M${-0.3 * s} ${-0.5 * s} q${0.08 * s} ${0.1 * s} ${0.18 * s} ${0.04 * s} M${0.16 * s} ${-0.48 * s} q${0.1 * s} ${-0.04 * s} ${0.18 * s} ${0.06 * s}`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.06} strokeLinecap="round" />
      {/* the tiny round HARD HAT: a dome + a round brim + a centre ridge */}
      <g transform={`translate(0 ${-0.78 * s})`}>
        <ellipse cx={0} cy={0.16 * s} rx={0.56 * s} ry={0.12 * s} fill={P.hardHatDk} stroke={P.thoughtRim} strokeWidth={s * 0.05} />
        <path d={`M${-0.4 * s} ${0.14 * s} A${0.4 * s} ${0.42 * s} 0 0 1 ${0.4 * s} ${0.14 * s} Z`} fill={P.hardHat} stroke={P.thoughtRim} strokeWidth={s * 0.05} strokeLinejoin="round" />
        <path d={`M0 ${-0.26 * s} L0 ${0.1 * s}`} stroke={P.hardHatDk} strokeWidth={s * 0.08} strokeLinecap="round" />
        <ellipse cx={-0.18 * s} cy={-0.06 * s} rx={0.08 * s} ry={0.05 * s} fill="#ffffff" opacity={0.7} />
      </g>
      {/* the eyes: happy closed arcs (proud), dots, or WIDE (worry) */}
      {[-1, 1].map((sd) => proud > 0.5 && worry < 0.5
        ? <path key={"e" + sd} d={`M${sd * 0.26 * s - 0.09 * s} ${0.04 * s} q${0.09 * s} ${-0.09 * s} ${0.18 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.06} strokeLinecap="round" />
        : <g key={"e" + sd}>{worry > 0.05 ? <circle cx={sd * 0.26 * s} cy={0.02 * s} r={eyeR * 1.9} fill="#ffffff" stroke={P.ink} strokeWidth={s * 0.035} /> : null}<circle cx={sd * 0.26 * s} cy={0.02 * s} r={eyeR} fill={P.ink} /></g>)}
      {/* a tiny CLOSED mouth: a smile, flat when worried, a lopsided wavy "dunno" in the shrug; raised brows in the shrug */}
      {shrug > 0.3
        ? <path d={`M${-0.14 * s} ${0.3 * s} q${0.07 * s} ${-0.06 * s} ${0.14 * s} 0 q${0.07 * s} ${0.06 * s} ${0.14 * s} ${-0.03 * s}`} fill="none" stroke={P.ink} strokeWidth={s * 0.06} strokeLinecap="round" />
        : <path d={`M${-0.12 * s} ${0.3 * s} q${0.12 * s} ${(0.1 - 0.12 * worry) * s} ${0.24 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.06} strokeLinecap="round" />}
      {shrug > 0.3 ? [-1, 1].map((sd) => <path key={"b" + sd} d={`M${sd * 0.36 * s} ${-0.2 * s} q${-sd * 0.1 * s} ${-0.08 * s} ${-sd * 0.2 * s} ${-0.02 * s}`} fill="none" stroke={P.ink} strokeWidth={s * 0.05} strokeLinecap="round" opacity={Math.min(1, (shrug - 0.3) * 3)} />) : null}
      {/* (QA B5) no scroll under the chin any more (it read as a pacifier) */}
    </g>
  );
};
/** a tiny 4-point twinkle (centre x, y; radius r) */
const twinkle = (x: number, y: number, r: number) => `M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z`;
/** THE BLUEPRINT STEP inside the bubble (a wide slab seen from the front-top; w wide): outline drawn first (build 0..0.35), then 4 fill
 *  pieces (0.35..1); vis = its visibility (the blink-out) */
const BlueStep: React.FC<{ w: number; build: number; vis: number; shim: number }> = ({ w, build, vis, shim }) => {
  if (build <= 0.001 || vis <= 0.001) return null;
  const h = w * 0.22, top = w * 0.16, out = Math.min(1, build / 0.35), per = 2 * (w + h) + 2 * top;
  const pieces = [0, 1, 2, 3].map((i) => Math.max(0, Math.min(1, (build - 0.35 - i * 0.15) / 0.12)));
  return (
    <g opacity={vis}>
      <ellipse cx={0} cy={h * 0.7} rx={w * 0.62} ry={h * 0.5} fill={P.ghost} opacity={0.18 + 0.06 * shim} />
      {pieces.map((k, i) => k > 0.001 ? (
        <g key={i} opacity={k}>
          <rect x={-w / 2 + (i * w) / 4} y={-top} width={w / 4} height={top} fill={P.ghost} opacity={0.5} />
          <rect x={-w / 2 + (i * w) / 4} y={0} width={w / 4} height={h} fill={P.ghost} opacity={0.9} />
        </g>
      ) : null)}
      {pieces[3] > 0.5 ? <path d={`M${-w / 2} 0 L${w / 2} 0 M${-w / 4} ${-top} L${-w / 4} ${h} M0 ${-top} L0 ${h} M${w / 4} ${-top} L${w / 4} ${h}`} stroke={BP_INK} strokeWidth={3} opacity={0.45} /> : null}
      <rect x={-w / 2} y={-top} width={w} height={top + h} rx={10} fill="none" stroke={BP_INK} strokeWidth={8} strokeDasharray={`20 13`} strokeLinecap="round" pathLength={per} strokeDashoffset={0} opacity={out} />
      <rect x={-w / 2} y={-top} width={w} height={top + h} rx={10} fill="none" stroke={P.ghost} strokeWidth={4} opacity={out} />
    </g>
  );
};

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t), Bn = brainAt(t), G = ghostStepAt(t);
  if (T.k <= 0.001) return null;
  const L = thoughtLay(), k = snap(T.k);
  // the bubble's step blinks out WITH the real one (ghostStepAt.blink 464-470) and stays gone
  const vis = f < 464 ? 1 : Math.max(0, 1 - G.blink) * (f < 470 ? 1 : 0);
  const shim = 0.5 + 0.5 * cycSin(f, 3);
  const sx = -L.R * 0.42, sy = L.R * 0.24, bx = L.R * 0.4, by = -L.R * 0.06;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={ovOp(T.k)}>
          {L.tail.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * Math.min(1, k)} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W - 3 - i} />)}
          <g transform={`translate(${L.x} ${L.y}) scale(${k})`}>
            {lobes(L.R).map((l, i) => <circle key={"s" + i} cx={l.x + 8} cy={l.y + 14} r={l.r} fill={P.thoughtRim} opacity={0.25} />)}
            {lobes(L.R).map((l, i) => <circle key={"o" + i} cx={l.x} cy={l.y} r={l.r} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W} />)}
            <ellipse rx={L.R * 0.86} ry={L.R * 0.62} fill={P.thought} />
            {lobes(L.R).map((l, i) => <circle key={"i" + i} cx={l.x} cy={l.y} r={l.r - INK_W / 2} fill={P.thought} />)}
            <g transform={`translate(${sx} ${sy})`}>
              <BlueStep w={L.R * 0.86} build={T.build} vis={vis} shim={shim} />
              {T.tink > 0.02 ? <path d={twinkle(L.R * 0.3, -L.R * 0.12, 16 + 20 * T.tink)} fill={P.ghostHi} stroke={P.ghost} strokeWidth={3} opacity={T.tink} /> : null}
              {T.done > 0.02 ? [[-0.42, -0.3], [0.1, -0.4], [0.46, -0.22]].map(([x, y], i) => <path key={i} d={twinkle(x * L.R, y * L.R, 14 + 16 * T.done)} fill={P.ghostHi} stroke={P.ghost} strokeWidth={3} opacity={T.done} />) : null}
            </g>
            {T.brain > 0.001 ? <g transform={`translate(${bx} ${by}) scale(${snap(T.brain)})`}><Brain s={L.R * 0.42} proud={Bn.proud} worry={Bn.worry} shrug={Bn.shrug} tap={Bn.build > 0 && Bn.build < 1 ? T.tink : 0} /></g> : null}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
