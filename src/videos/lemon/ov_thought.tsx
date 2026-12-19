// OWNER: agent b (overlays). THE THOUGHT BUBBLE (shot 4, THE PHANTOM LEMON; wired by the lead in Lemon.tsx above the labels). The spec (lead):
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = centre x, y, radius as a fraction of the frame WIDTH): a big round fluffy THOUGHT CLOUD (round
//     lobes, white, a thick ink rim, a soft drop shadow) above BEAN's head, its tail = 3 shrinking round dots down toward his head (faceOf).
//     Pops in 431-436 with a springy overshoot, SETTLED from 437 (ON "word" 439), held to 541, out 541-547 (swell + fade: never a speck).
//   THE WORD (thoughtAt.word): ONLY the word "LEMON" in big YELLOW letters (wordInk, a thick ink outline, cap >= 6 %) inside the cloud: the
//     joke is that it is JUST A WORD (no lemon picture). Swapped out 459-463 (a quick shrink).
//   THE BRAIN (thoughtAt.brain / brainAt): a round cute pink-orange BRAIN blob (soft round lobes + a few curly groove lines, big happy dot eyes,
//     a tiny smile) wearing TINY ROUND GLASSES (two round ink rims + a bridge; a glint ON 470 = brainAt.glint), swapping in 461-468, SETTLED ON
//     "brain" 469; PROUD 476-541 (brainAt.proud: chin up, eyes closed happy). THE BEAM (brainAt.beam 476-488 in, held to 541, out 541-546): a
//     trail of ROUND sparkles + little round dots drifting from the cloud's bottom DOWN to the HOLOGRAM LEMON over BEAN's palms (cast
//     lemonScr): never a solid light shaft, never a hard line, never over BEAN's face (it curves round his cheek on the open side).
// Rules: everything >= 6 % where it is text; never over a face; the watermark corner + the hook band stay clear; the word spelled "LEMON".
// BUILT (agent b): a bigger brain (fills the cloud), THE BEAM = round sparkle dots + tiny 4-point twinkles flowing along a curve that bends
// round BEAN's cheek on the side toward the frame centre (every dot pushed out of a 1.6 x head-radius circle), revealed from the cloud down.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thoughtAt, brainAt, ovOp, LM_PAL, THOUGHT_SCR, FPS, cycSin } from "./story";
import { lemonScr } from "./cast";
import { OW, OH, MIN_CAP, fitLine, snap, Word, solve, facesOver, faceOf, CAP_BAND } from "./ov_kit";

const P = LM_PAL;
const INK_W = 11;
/** the cloud's lobes (centre 0, 0; radius R): n round lobes on an ellipse + a central body */
const lobes = (R: number, n = 9) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return { x: Math.cos(a) * R * 0.78, y: Math.sin(a) * R * 0.6, r: R * (0.34 + 0.06 * ((i * 7) % 3)) }; });
type Lay = { x: number; y: number; R: number; cap: number; sx: number; w: number; tail: [number, number][] };
let LAY: Lay | null = null;
const lay = (): Lay => {
  if (LAY) return LAY;
  const R = THOUGHT_SCR[2] * OW, faces = facesOver(431, 547), hd = faceOf("bean", 431, 547);
  const p = solve("thought", THOUGHT_SCR[0] * OW, THOUGHT_SCR[1] * OH, R * 1.15 + INK_W, R * 0.95 + INK_W, [...faces, CAP_BAND], { up: 0.6, w: [...faces.map(() => 40), 1] });
  const cap = Math.max(MIN_CAP + 1.5, R * 0.42), fit = fitLine("LEMON", cap, R * 1.7);
  const tail: [number, number][] = [0.25, 0.55, 0.8].map((u) => [p.x + (hd[0] - p.x) * u, p.y + R * 0.7 + (hd[1] - hd[2] * 1.3 - p.y - R * 0.7) * u]);
  LAY = { x: p.x, y: p.y, R, cap, sx: fit.sx, w: fit.w, tail };
  return LAY;
};
/** the cute brain with tiny round glasses (centre 0, 0; half width s) */
const Brain: React.FC<{ s: number; proud: number; glint: number }> = ({ s, proud, glint }) => (
  <g transform={`rotate(${-6 * proud})`}>
    {[[-0.45, -0.2, 0.5], [0.0, -0.38, 0.52], [0.45, -0.2, 0.5], [-0.3, 0.22, 0.5], [0.3, 0.22, 0.5]].map(([x, y, r], i) => <circle key={i} cx={x * s} cy={y * s} r={r * s} fill={P.brain} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} />)}
    {[[-0.45, -0.2, 0.5], [0.0, -0.38, 0.52], [0.45, -0.2, 0.5], [-0.3, 0.22, 0.5], [0.3, 0.22, 0.5]].map(([x, y, r], i) => <circle key={"f" + i} cx={x * s} cy={y * s} r={r * s - INK_W * 0.4} fill={P.brain} />)}
    <ellipse cx={-0.5 * s} cy={-0.5 * s} rx={0.16 * s} ry={0.07 * s} fill={P.brainHi} transform={`rotate(-30 ${-0.5 * s} ${-0.5 * s})`} />
    <path d={`M${-0.6 * s} ${-0.35 * s} q${0.15 * s} ${-0.15 * s} ${0.3 * s} 0 M${0.25 * s} ${-0.55 * s} q${0.15 * s} ${-0.12 * s} ${0.3 * s} 0 M${0.42 * s} ${-0.2 * s} q${0.12 * s} ${0.1 * s} ${0.24 * s} 0`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.07} strokeLinecap="round" />
    {[-1, 1].map((sd) => <circle key={sd} cx={sd * 0.3 * s} cy={0.08 * s} r={0.2 * s} fill="#ffffff" fillOpacity={0.35} stroke={P.glasses} strokeWidth={s * 0.07} />)}
    <path d={`M${-0.1 * s} ${0.06 * s} q${0.1 * s} ${-0.08 * s} ${0.2 * s} 0`} fill="none" stroke={P.glasses} strokeWidth={s * 0.06} strokeLinecap="round" />
    {[-1, 1].map((sd) => proud > 0.5
      ? <path key={"e" + sd} d={`M${sd * 0.3 * s - 0.09 * s} ${0.1 * s} q${0.09 * s} ${-0.09 * s} ${0.18 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.06} strokeLinecap="round" />
      : <circle key={"e" + sd} cx={sd * 0.3 * s} cy={0.08 * s} r={0.07 * s} fill={P.ink} />)}
    <path d={`M${-0.14 * s} ${0.42 * s} q${0.14 * s} ${0.12 * s} ${0.28 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.06} strokeLinecap="round" />
    {glint > 0.02 ? <circle cx={-0.38 * s} cy={-0.02 * s} r={0.06 * s * (1 + glint)} fill="#ffffff" opacity={glint} /> : null}
  </g>
);

/** THE BEAM's path (memoised): from the cloud's bottom (on the open side) round BEAN's cheek to the hologram; the head held over 476-541 */
type BeamGeo = { side: number; hx: number; hy: number; hr: number };
let BG: BeamGeo | null = null;
const beamGeo = (): BeamGeo => {
  if (BG) return BG;
  const hd = faceOf("bean", 476, 541);
  BG = { side: hd[0] < OW / 2 ? 1 : -1, hx: hd[0], hy: hd[1], hr: hd[2] };
  return BG;
};
const bez = (a: number, b: number, c: number, d: number, u: number) => { const v = 1 - u; return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d; };
/** a tiny 4-point twinkle (centre x, y; radius r) */
const twinkle = (x: number, y: number, r: number) => `M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z`;

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t), Bn = brainAt(t);
  if (T.k <= 0.001) return null;
  const L = lay(), k = snap(T.k);
  // THE BEAM: round sparkles flowing from the cloud's bottom, round BEAN's cheek (the open side), down to the hologram lemon (cast lemonScr,
  // 1440 x 2560 px -> 1080 x 1920); never a solid shaft, never over his face
  const beam: { x: number; y: number; r: number; tw: boolean; o: number }[] = [];
  if (Bn.beam > 0.01) {
    const G = beamGeo(), ls = lemonScr(4, t), lx = ls[0] * 0.75, ly = ls[1] * 0.75 - ls[2] * 0.75 * 0.4;
    const sx = G.side, x0 = L.x + sx * L.R * 0.45, y0 = L.y + L.R * 0.55;
    const cxA = G.hx + sx * G.hr * 2.5, cyA = G.hy - G.hr * 0.9, cxB = G.hx + sx * G.hr * 2.3, cyB = G.hy + G.hr * 1.6;
    const N = 16, flow = ((f - 476) / 30) % 1;
    for (let i = 0; i < N; i++) {
      const u = (i + flow) / N;
      if (u > Bn.beam * 1.05) continue;
      let x = bez(x0, cxA, cxB, lx, u), y = bez(y0, cyA, cyB, ly, u);
      const dx = x - G.hx, dy = y - G.hy, d = Math.hypot(dx, dy), clr = G.hr * 1.6;
      if (d < clr) { x = G.hx + (dx / Math.max(1e-3, d)) * clr; y = G.hy + (dy / Math.max(1e-3, d)) * clr; }
      const pulse = 0.5 + 0.5 * cycSin(f, 4, u);
      const edge = Math.min(1, (Bn.beam * 1.05 - u) * 6, u * 8);
      beam.push({ x, y, r: (8 + 7 * pulse) * Math.max(0, edge), tw: i % 3 === 1, o: Math.max(0, edge) });
    }
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {beam.map((d, i) => (d.tw
          ? <path key={i} d={twinkle(d.x, d.y, d.r * 1.9)} fill={P.holoHi} stroke={P.holo} strokeWidth={3} opacity={0.95 * Bn.beam * d.o} />
          : <g key={i} opacity={0.9 * Bn.beam * d.o}><circle cx={d.x} cy={d.y} r={d.r * 1.6} fill={P.holo} opacity={0.35} /><circle cx={d.x} cy={d.y} r={d.r} fill={P.holo} /><circle cx={d.x - d.r * 0.3} cy={d.y - d.r * 0.3} r={d.r * 0.38} fill={P.holoHi} /></g>))}
        <g opacity={ovOp(T.k)}>
          {L.tail.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={(24 - 6 * i) * Math.min(1, k)} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W - 3} />)}
          <g transform={`translate(${L.x} ${L.y}) scale(${k})`}>
            {lobes(L.R).map((l, i) => <circle key={"s" + i} cx={l.x + 8} cy={l.y + 14} r={l.r} fill={P.thoughtRim} opacity={0.25} />)}
            {lobes(L.R).map((l, i) => <circle key={"o" + i} cx={l.x} cy={l.y} r={l.r} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W} />)}
            <ellipse rx={L.R * 0.86} ry={L.R * 0.62} fill={P.thought} />
            {lobes(L.R).map((l, i) => <circle key={"i" + i} cx={l.x} cy={l.y} r={l.r - INK_W / 2} fill={P.thought} />)}
            {T.word > 0.001 ? (
              <g transform={`scale(${snap(T.word)})`}>
                <Word s="LEMON" x={-L.w / 2} y={0} cap={L.cap} fill={P.wordInk} stroke={P.thoughtRim} sw={14} sx={L.sx} />
              </g>
            ) : null}
            {T.brain > 0.001 ? <g transform={`scale(${snap(T.brain)})`}><Brain s={L.R * 0.66} proud={Bn.proud} glint={Bn.glint} /></g> : null}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
