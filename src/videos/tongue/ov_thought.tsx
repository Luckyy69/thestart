// OWNER: agent b (overlays). THE THOUGHT BUBBLE = THE LOST SOUND meme (shot 3; wired by the lead in Tongue.tsx above the labels). The spec
// (lead):
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = centre x, y, radius as a fraction of the frame WIDTH): a big round fluffy THOUGHT CLOUD (round
//     lobes, white, a thick ink rim, a soft drop shadow) above BEAN's head, its tail = 3 shrinking round dots down toward his head (faceOf).
//     Pops in 409-415, SETTLED from 416 (ON "brain" 417), held to 534, DEFLATES away 534-544 (swell + fade: never a speck).
//   THE BRAIN LIBRARIAN (thoughtAt.brain / brainAt): a round pink-orange BRAIN blob (round lobes, curly folds, dot eyes, a tiny CLOSED smile)
//     wearing tiny ROUND READING GLASSES (two round lenses + a bridge), short round arms with round mittens, beside its round-topped wooden
//     CARD DRAWER (cardAt.drawer slides open 419-426). riffle 419-427; proud 430-466 holding THE MEANING CARD up (cardAt: a round-cornered
//     index card with a drawn ROUND BUTTON icon: a round button with four holes; NO text); THE SOUND SLOT beside the card: a little round
//     SPEECH BALLOON with only THREE EMPTY DOTS (soundBalloonAt.slot 438-444); ON "lost" 469 the balloon LIFTS OFF and FLOATS AWAY (away: up
//     out of the bubble, drifting toward the WINDOW (windowPt on screen), shrinking out by 487); worry 469-492 (eyes WIDE behind the glasses);
//     THE FRANTIC SEARCH 485-530 (searchAt: both mittens rummaging in the drawer, round-cornered CARDS FLYING out over its head, one every
//     SEARCH_EVERY frames, + round dust puffs); slump 527-540 (it droops with BEAN). THE RETURN (soundBalloonAt.back 541-557, AFTER the bubble
//     is gone): the balloon floats back in from the window to just over BEAN's head (headScr), where it POPS into "BUTTON!" ON 558 (ov_word).
// Rules: never over a face; the watermark corner + the hook band stay clear; no text inside the bubble or on the cards; no open mouth.
// LEAD PLACEHOLDER: agent b BUILDS + tunes every piece (the librarian's poses, the drawer, the card flight paths, the balloon's float).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thoughtAt, brainAt, cardAt, searchAt, soundBalloonAt, ovOp, TG_PAL, THOUGHT_SCR, FPS, cycSin, windowPt, shotAt, SEARCH_EVERY } from "./story";
import { OW, OH, snap, solve, facesOver, faceOf, bodiesOver, CAP_BAND, WM_RECT, Rect } from "./ov_kit";
import { headScr } from "./cast";
import { camB, ndc } from "./fx_cam";
import { wordLay } from "./ov_word";

const P = TG_PAL;
const INK_W = 11;
/** the cloud's lobes (centre 0, 0; radius R): n round lobes on an ellipse */
const lobes = (R: number, n = 9) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return { x: Math.cos(a) * R * 0.78, y: Math.sin(a) * R * 0.6, r: R * (0.34 + 0.06 * ((i * 7) % 3)) }; });
type Lay = { x: number; y: number; R: number; tail: [number, number, number][] };
let LAY: Lay | null = null;
/** the cloud's half sizes for radius R (the lobes reach ~1.24 R across, ~1.06 R down; + the ink + the drop shadow) */
const halfOf = (R: number) => ({ hw: R * 1.24 + INK_W + 8, hh: R * 1.06 + INK_W + 14 });
/** THE BUBBLE's layout (once; static on the hold): the BIGGEST cloud (THOUGHT_SCR radius down to 0.12 of the width) that sits fully clear of
 *  every face AND every body (BEAN's torso / hands / feet, PAL) over 409-544, with its bottom no lower than BEAN's chin (above or beside his
 *  head: never on his body), clear of the watermark corner + the caption band; then (a very tight framing) clear of the faces only. */
export const thoughtLay = (): Lay => {
  if (LAY) return LAY;
  const A = 409, B = 544, faces = facesOver(A, B), bodies = bodiesOver(A, B), hd = faceOf("bean", A, B);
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
/** the bubble's screen box (ov_labels keeps every shot-3 label off it) */
export const thoughtRects = (): Rect[] => {
  const L = thoughtLay(), { hw, hh } = halfOf(L.R);
  return [{ x0: L.x - hw, x1: L.x + hw, y0: L.y - hh, y1: L.y + hh }, ...L.tail.map(([x, y, r]) => ({ x0: x - r - 6, x1: x + r + 6, y0: y - r - 6, y1: y + r + 6 }))];
};
const LOBES: [number, number, number][] = [[-0.45, -0.2, 0.5], [0.0, -0.38, 0.52], [0.45, -0.2, 0.5], [-0.3, 0.22, 0.5], [0.3, 0.22, 0.5]];
/** the cute brain librarian with round reading glasses (centre 0, 0; half width s) */
const Brain: React.FC<{ s: number; proud: number; worry: number; frantic: number; slump: number; f: number }> = ({ s, proud, worry, frantic, slump, f }) => {
  const arm = (sd: number) => {
    // (QA A3) SHORT FAT ROUND arms kept HIGH on the brain's upper sides (never a thin stick at its belly): a stubby round sleeve blob + a
    // round FOUR-LOBE open palm. Frantic = a quick loop-safe alternating flap (up / out, still high), proud = the card side lifted.
    const dig = frantic * (0.5 + 0.5 * cycSin(f, 10, sd > 0 ? 0 : 0.5));
    const ax = sd * 0.86 * s, ay = -0.08 * s, ang = sd * (0.85 + 0.3 * dig + 0.2 * proud * (sd < 0 ? 1 : 0)), L = 0.24 * s;
    const hx = ax + Math.sin(ang) * L, hy = ay - Math.cos(ang) * L - 0.05 * s * dig;
    const deg = (ang * 180) / Math.PI, pr = 0.13 * s;
    return (
      <g key={"a" + sd}>
        <ellipse cx={(ax + hx) / 2} cy={(ay + hy) / 2} rx={0.13 * s} ry={0.17 * s} transform={`rotate(${deg} ${(ax + hx) / 2} ${(ay + hy) / 2})`} fill={P.brainDk} stroke={P.thoughtRim} strokeWidth={s * 0.045} />
        <g transform={`translate(${hx} ${hy}) rotate(${deg})`}>
          {[-1.5, -0.5, 0.5, 1.5].map((i) => <circle key={i} cx={i * pr * 0.48} cy={-pr * 0.95} r={pr * 0.3} fill={P.brain} stroke={P.thoughtRim} strokeWidth={s * 0.035} />)}
          <ellipse cx={0} cy={-pr * 0.35} rx={pr * 0.98} ry={pr * 0.8} fill={P.brain} stroke={P.thoughtRim} strokeWidth={s * 0.04} />
          {[-1.5, -0.5, 0.5, 1.5].map((i) => <circle key={"m" + i} cx={i * pr * 0.48} cy={-pr * 0.92} r={pr * 0.3 - s * 0.02} fill={P.brain} />)}
        </g>
      </g>
    );
  };
  const eyeR = 0.06 * s * (1 + 0.6 * worry);
  return (
    <g transform={`rotate(${-6 * proud + 8 * slump}) translate(0 ${0.12 * slump * s})`}>
      {[-1, 1].map(arm)}
      {LOBES.map(([x, y, r], i) => <circle key={i} cx={x * s} cy={y * s} r={r * s} fill={P.brain} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} />)}
      {LOBES.map(([x, y, r], i) => <circle key={"f" + i} cx={x * s} cy={y * s} r={r * s - INK_W * 0.4} fill={P.brain} />)}
      <ellipse cx={-0.5 * s} cy={-0.35 * s} rx={0.16 * s} ry={0.07 * s} fill={P.brainHi} transform={`rotate(-30 ${-0.5 * s} ${-0.35 * s})`} />
      <path d={`M0 ${-0.6 * s} q${0.07 * s} ${0.07 * s} 0 ${0.14 * s} q${-0.07 * s} ${0.07 * s} 0 ${0.14 * s} M${-0.62 * s} ${-0.12 * s} q${0.15 * s} ${-0.15 * s} ${0.3 * s} 0 M${0.38 * s} ${-0.14 * s} q${0.12 * s} ${0.1 * s} ${0.24 * s} 0`} fill="none" stroke={P.brainDk} strokeWidth={s * 0.06} strokeLinecap="round" />
      {/* the eyes (happy closed arcs when proud, dots, WIDE when worried) behind round READING GLASSES */}
      {[-1, 1].map((sd) => proud > 0.5 && worry < 0.5
        ? <path key={"e" + sd} d={`M${sd * 0.26 * s - 0.08 * s} ${0.06 * s} q${0.08 * s} ${-0.08 * s} ${0.16 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.055} strokeLinecap="round" />
        : <g key={"e" + sd}>{worry > 0.05 ? <circle cx={sd * 0.26 * s} cy={0.04 * s} r={eyeR * 1.8} fill="#ffffff" /> : null}<circle cx={sd * 0.26 * s} cy={0.04 * s} r={eyeR} fill={P.ink} /></g>)}
      {[-1, 1].map((sd) => <circle key={"g" + sd} cx={sd * 0.26 * s} cy={0.04 * s} r={0.17 * s} fill={P.glassLens} fillOpacity={0.25} stroke={P.glasses} strokeWidth={s * 0.05} />)}
      <path d={`M${-0.09 * s} ${0.02 * s} q${0.09 * s} ${-0.06 * s} ${0.18 * s} 0`} fill="none" stroke={P.glasses} strokeWidth={s * 0.045} strokeLinecap="round" />
      <path d={`M${-0.12 * s} ${0.34 * s} q${0.12 * s} ${(0.1 - 0.14 * Math.max(worry, slump)) * s} ${0.24 * s} 0`} fill="none" stroke={P.ink} strokeWidth={s * 0.055} strokeLinecap="round" />
    </g>
  );
};
/** the round-topped wooden CARD DRAWER (w wide; open 0..1 slides the drawer out toward the viewer: a lower front band) */
const Drawer: React.FC<{ w: number; open: number }> = ({ w, open }) => {
  const h = w * 0.62, dy = open * w * 0.12;
  return (
    <g>
      <path d={`M${-w / 2} ${h / 2} L${-w / 2} ${-h * 0.2} A${w / 2} ${h * 0.3} 0 0 1 ${w / 2} ${-h * 0.2} L${w / 2} ${h / 2} Z`} fill={P.drawer} stroke={P.thoughtRim} strokeWidth={INK_W * 0.7} strokeLinejoin="round" />
      <rect x={-w * 0.44} y={-h * 0.05 + dy} width={w * 0.88} height={h * 0.42} rx={w * 0.08} fill={P.drawerDk} stroke={P.thoughtRim} strokeWidth={INK_W * 0.6} />
      <circle cx={0} cy={h * 0.16 + dy} r={w * 0.06} fill={P.drawerKnob} stroke={P.thoughtRim} strokeWidth={4} />
    </g>
  );
};
/** an index card (w wide) with the drawn ROUND BUTTON icon (icon = true) or blank lines; NO text */
const IdxCard: React.FC<{ w: number; icon?: boolean; rot?: number }> = ({ w, icon, rot = 0 }) => {
  const h = w * 0.68;
  return (
    <g transform={`rotate(${rot})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.1} fill={P.idxCard} stroke={P.thoughtRim} strokeWidth={INK_W * 0.6} />
      {icon ? (
        <g>
          <circle r={h * 0.3} fill={P.buttonIcon} stroke={P.thoughtRim} strokeWidth={5} />
          <circle r={h * 0.22} fill="none" stroke={P.buttonDk} strokeWidth={3} />
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => <circle key={i} cx={x * h * 0.07} cy={y * h * 0.07} r={h * 0.04} fill={P.ink} />)}
        </g>
      ) : [-0.15, 0.05, 0.25].map((y, i) => <path key={i} d={`M${-w * 0.34} ${y * h} L${w * 0.34} ${y * h}`} stroke={P.idxLine} strokeWidth={4} strokeLinecap="round" />)}
    </g>
  );
};
/** THE SOUND BALLOON: a little round speech balloon (radius r) with THREE EMPTY dots (no sound) */
export const SoundBalloon: React.FC<{ r: number }> = ({ r }) => (
  <g>
    <path d={`M${-r * 0.35} ${r * 0.82} L${-r * 0.55} ${r * 1.2} L${-r * 0.05} ${r * 0.9} Z`} fill={P.balloon} stroke={P.thoughtRim} strokeWidth={6} strokeLinejoin="round" />
    <ellipse rx={r * 1.15} ry={r * 0.92} fill={P.balloon} stroke={P.thoughtRim} strokeWidth={INK_W * 0.7} />
    {[-1, 0, 1].map((i) => <circle key={i} cx={i * r * 0.42} cy={0} r={r * 0.13} fill="none" stroke={P.blank} strokeWidth={r * 0.08} strokeDasharray={`${r * 0.12} ${r * 0.08}`} />)}
  </g>
);
/** a world point -> overlay px (1080 x 1920) for shot id at frame f */
const scr = (id: number, f: number, Pt: [number, number, number]): [number, number] => { const B = camB(id, f), [x, y] = ndc(B, Pt); return [(x + 1) * 540, (1 - y) * 960]; };

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t), Bn = brainAt(t), Cd = cardAt(t), Sr = searchAt(t), Sb = soundBalloonAt(t);
  if (T.k <= 0.001 && Sb.k <= 0.001) return null;
  const L = thoughtLay(), k = snap(T.k), id = shotAt(f).id;
  // inside the bubble (local, R = radius): the drawer screen-left, the brain screen-right, the card held up between, the sound slot beside
  // (built: the contents fill the cloud so the meme reads at phone size)
  const R = L.R, dx = -R * 0.46, dy = R * 0.3, bx = R * 0.42, by = R * 0.08;
  const cx = lerpN(dx, -R * 0.06, Cd.lift), cy = lerpN(dy - R * 0.22, -R * 0.46, Cd.lift), sx = R * 0.62, sy = -R * 0.72;
  // the sound balloon: in its slot (local) until "lost", then free on screen toward the window; back from the window to over BEAN's head
  const slotScr: [number, number] = [L.x + sx, L.y + sy], rB = R * 0.34;   // (QA B3) about 1.7 x bigger: the empty balloon reads
  let ball: React.ReactNode = null;
  if (Sb.k > 0.001 && (Sb.away > 0 || Sb.back > 0)) {
    const W = scr(id, f, windowPt());
    let x: number, y: number, sc: number;
    // (QA B3) it floats clearly UP out of the bubble first (a balloon), then drifts off over to the window, shrinking into the distance
    if (f < 541) { const u = Sb.away, c: [number, number] = [slotScr[0] + R * 0.55, slotScr[1] - R * 1.1], q = (a: number, b: number, m: number) => (1 - u) * (1 - u) * a + 2 * u * (1 - u) * m + u * u * b; x = q(slotScr[0], W[0], c[0]); y = q(slotScr[1], W[1] - R * 0.2, c[1]); sc = 1 - 0.6 * u * u; }
    else { const Wd = wordLay(), u = Sb.back; x = lerpN(W[0], Wd.x, u); y = lerpN(W[1], Wd.y, u) - Math.sin(Math.PI * u) * R * 0.3; sc = 0.4 + 0.5 * u; }
    const bob = 6 * cycSin(f, 3);
    ball = <g transform={`translate(${x} ${y + bob}) scale(${sc})`} opacity={Sb.k}><SoundBalloon r={rB} /></g>;
  }
  // THE FRANTIC SEARCH: n cards already flown (each on its own arc from the drawer up + out, fading), + the newest one rising
  const flying: React.ReactNode[] = [];
  if (Sr.k > 0.001) for (let i = 0; i <= Sr.n; i++) {
    const age = (f - 485 - i * SEARCH_EVERY) / 14;
    if (age < 0 || age > 1) continue;
    const sd = i % 2 ? 1 : -1, ax = dx + sd * R * (0.15 + 0.45 * age), ay = dy - R * (0.25 + 1.0 * age) + R * 0.85 * age * age;
    flying.push(<g key={i} transform={`translate(${ax} ${ay})`} opacity={1 - age}><IdxCard w={R * 0.32} rot={sd * 200 * age} /></g>);
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {T.k > 0.001 ? (
          <g opacity={ovOp(T.k)}>
            {L.tail.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * Math.min(1, k)} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W - 3 - i} />)}
            <g transform={`translate(${L.x} ${L.y}) scale(${k})`}>
              {lobes(R).map((l, i) => <circle key={"s" + i} cx={l.x + 8} cy={l.y + 14} r={l.r} fill={P.thoughtRim} opacity={0.25} />)}
              {lobes(R).map((l, i) => <circle key={"o" + i} cx={l.x} cy={l.y} r={l.r} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W} />)}
              <ellipse rx={R * 0.86} ry={R * 0.62} fill={P.thought} />
              {lobes(R).map((l, i) => <circle key={"i" + i} cx={l.x} cy={l.y} r={l.r - INK_W / 2} fill={P.thought} />)}
              <g transform={`translate(${dx} ${dy})`}><Drawer w={R * 0.62} open={Cd.drawer} /></g>
              {flying}
              {Cd.k > 0.001 ? <g transform={`translate(${cx} ${cy}) scale(${snap(Cd.k)})`}><IdxCard w={R * 0.52} icon /></g> : null}
              {Sb.slot > 0.001 && Sb.away <= 0 ? <g transform={`translate(${sx} ${sy}) scale(${snap(Sb.slot)})`}><SoundBalloon r={rB} /></g> : null}
              {T.brain > 0.001 ? <g transform={`translate(${bx} ${by}) scale(${snap(T.brain)})`}><Brain s={R * 0.44} proud={Bn.proud} worry={Bn.worry} frantic={Bn.frantic} slump={Bn.slump} f={f} /></g> : null}
            </g>
          </g>
        ) : null}
        {ball}
      </svg>
    </AbsoluteFill>
  );
};
const lerpN = (a: number, b: number, u: number) => a + (b - a) * u;
