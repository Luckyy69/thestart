// OWNER: agent b (overlays). THE THOUGHT BUBBLE = THE MEME "FACE DETECTOR" (shot 3; wired by the lead in Facesee.tsx above the labels).
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = the wish): a big round cream THOUGHT BUBBLE (a thick ink outline, a soft drop shadow) above
//     BEAN + PAL; its tail = 3 shrinking round dots down to BEAN's head. Pops 238-246, SETTLED from 246, held to 560, out 560-566. Laid out
//     ONCE (static) as the biggest bubble clear of every face.
//   THE BRAIN (brainAt): a round cute pink-orange brain blob with soft folds, a tiny round blue cap, round dot eyes, a CLOSED smile, NO ARMS,
//     sitting at THE RADAR CONSOLE: idle bob, leans in to the beeps + the stopwatch, squints 392-440, THE CURIOUS HEAD TILT on "stranger",
//     THE STAMP HOPS (one squash-hop per mustache), the proud bounce on "guys".
//   THE RADAR SCREEN (radarAt): a ROUND green-glowing screen on a round console, soft round grid rings, a soft round SWEEP glow turning;
//     the four object faces ZIP on (FACE_IN 256-274: round thumbnails of the REAL faces: the outlet, the car's headlights + grille, the toast's
//     burn marks, the washer's door + dials), each gets a round GREEN detect ring with a BEEP (BEEP_F 276-282); THE TWIST: the screen tints
//     VIOLET (odd 436-444) + the faces slide into a neat row (row 446-470).
//   "FACE!" (labelsAt.face: from 277, ON "faces" 283, held to 306): a green tag INSIDE the bubble's upper rim.
//   THE STOPWATCH (stopwatchAt 306-346): a round stopwatch beside the screen (round dot marks, ONE fat round-ended hand, a round top button),
//     the hand spins + STOPS ON "second" 326; "0.17 SEC" (labelsAt.sec: from 320, ON "second" 326, held to 344): a yellow tag INSIDE the
//     bubble's upper rim.
//   THE MOOD STICKERS (moodAt 350-444): a round EXPRESSION sticker pops beside each screen face (happy / shocked / grumpy: drawn, never an
//     emoji font).
//   THE MUSTACHES (mustacheAt: outlet 524, car 531, toast 538, washer 544): a little round two-lobed brown MUSTACHE sticker STAMPED onto each
//     screen face with a boing (the brain hops each time); the last one = "GUYS!" (ov_labels).
// Rules: never over a face; the watermark corner + the hook band stay clear; no open mouth; nothing tube-, pipe- or stick-shaped; the only
// text = "FACE!" + "0.17 SEC"; no brands.
// BUILT (agent b): the cloud bubble, the armless brain, the radar screen + zip-ins + detect rings, the stopwatch (in front of the screen
// centre), the mood stickers, the mustache stamps (round stamp ring + dots).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  thoughtAt, brainAt, radarAt, stopwatchAt, moodAt, mustacheAt, labelsAt, ovOp, FC_PAL, THOUGHT_SCR, FPS, FACE_ORDER, FACE_IN, MOOD_F, MUSTACHE_F, Mood, Obj,
} from "./story";
import { OW, OH, snap, facesOver, faceOf, bodiesOver, CAP_BAND, Rect, hits, Word, textW, fsForCap, MIN_CAP } from "./ov_kit";
import { headScr } from "./cast";

const P = FC_PAL;
const INK_W = 11;
const SHOT = 3, F0 = 238, F1 = 566;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
/** the bubble: half width A, half height Bh = CLOUD_AR x A */
const CLOUD_AR = 0.78;
/** the watermark corner, exactly (x < .39, y < .125 of the frame) + a hair */
const WMP: Rect = { x0: 0, x1: 0.4 * OW, y0: 0, y1: 0.128 * OH };
const ovalHits = (x: number, y: number, A: number, Bh: number, o: Rect, m: number) => {
  const px = clamp(x, o.x0, o.x1), py = clamp(y, o.y0, o.y1);
  return ((px - x) / (A + m)) ** 2 + ((py - y) / (Bh + m)) ** 2 < 1;
};
const A_MAX = 0.39, A_MIN = 0.24;   // (cam pass) 0.39: settled 0.78 W, 0.86 W at the 1.1 pop peak

type Lay = { x: number; y: number; A: number; Bh: number; U: number };
let LAY: Lay | null = null;
/** THE BUBBLE's layout (once; static on the hold): the BIGGEST bubble clear of every face (+ every body when it can) over 238-566, its
 *  bottom no lower than BEAN's chin, clear of the watermark corner + the caption band, inside 0.06-0.94 of the width */
export const thoughtLay = (): Lay => {
  if (LAY) return LAY;
  const faces = facesOver(F0, F1), bodies = bodiesOver(F0, F1), hd = faceOf("bean", F0, F1);
  const maxY = hd[1] + hd[2] * 1.1, cx = THOUGHT_SCR[0] * OW, cy = THOUGHT_SCR[1] * OH, top = 0.03 * OH, XL = 0.06 * OW + INK_W;
  let pick: { x: number; y: number; A: number } | null = null;
  const tryAt = (obs: Rect[], A: number) => {
    const Bh = A * CLOUD_AR, ext = INK_W + 4;
    let best: { x: number; y: number; c: number } | null = null;
    for (let y = top + Bh; y <= Math.min(maxY, CAP_BAND.y0) - Bh - 14; y += 6) {
      for (let x = XL + A; x <= OW - XL - A; x += 8) {
        if (ovalHits(x, y, A, Bh + 8, WMP, ext + 6)) continue;
        if (obs.some((o) => ovalHits(x, y + 6, A, Bh + 8, o, ext + 14))) continue;
        const c = Math.abs(y - cy) * 0.5 + Math.abs(x - cx) * 1.2;
        if (!best || c < best.c) best = { x, y, c };
      }
    }
    return best;
  };
  for (const obs of [[...faces, ...bodies], faces]) {
    for (let a = A_MAX; a >= A_MIN - 1e-6 && !pick; a -= 0.01) { const p = tryAt(obs, a * OW); if (p) pick = { x: p.x, y: p.y, A: a * OW }; }
    if (pick) break;
  }
  if (!pick) { pick = { x: cx, y: Math.max(top + A_MIN * OW * CLOUD_AR, cy), A: A_MIN * OW }; console.warn("ov thought (facesee): no clear spot for the bubble"); }
  LAY = { x: pick.x, y: pick.y, A: pick.A, Bh: pick.A * CLOUD_AR, U: pick.A / 2.5 };
  return LAY;
};

// ---------------- THE TAIL (to BEAN's head) ----------------
type Dot = [number, number, number];
/** the tail dots at frame f: from the bubble's rim toward the top of BEAN's head (px @1080 x 1920), shortened to stay off his face */
export const tailAt = (f: number): Dot[] => {
  const L = thoughtLay(), h = headScr(SHOT, f / FPS, "bean").map((v) => v * 0.75);
  if (!isFinite(h[0] + h[1] + h[2])) return [];
  const hx = h[0], hy = h[1] - h[2] * 1.25;
  if ((hx - L.x) ** 2 / L.A ** 2 + (hy - L.y) ** 2 / L.Bh ** 2 < 1.05) return [];
  const ang = Math.atan2((hy - L.y) / L.Bh, (hx - L.x) / L.A), sx = L.x + Math.cos(ang) * L.A * 0.97, sy = L.y + Math.sin(ang) * L.Bh * 0.97;
  const k = Math.max(0.8, L.A / (0.3 * OW));
  return ([[0.25, 26], [0.55, 18], [0.85, 11]] as const).map(([u, r]) => [sx + (hx - sx) * u, sy + (hy - sy) * u, r * k] as Dot);
};

// ---------------- THE IN-BUBBLE TAGS ("FACE!", "0.17 SEC") ----------------
const TAG_CAP = MIN_CAP + 0.6;
/** a tag's bubble-local centre + size: straddling the bubble's top rim, inside 0.075-0.925 of the frame width, off the watermark corner */
const TAGS = new Map<string, { x: number; y: number; w: number; h: number; hw: number; hh: number; tw: number; cap: number }>();
/** (agent b) the spot is the FIRST clear one of: straddling the top rim (centred), the top rim right of the watermark corner, straddling
 *  the BOTTOM rim (shifted away from the tail's side), inside the bubble's lower half; clear = off the watermark corner + every face (a wide tag like "0.17 SEC" cannot sit
 *  beside the watermark: the old fallback pushed it down onto the stopwatch) */
const tagGeo = (text: string) => {
  const hit0 = TAGS.get(text);
  if (hit0) return hit0;
  const L = thoughtLay(), cap = TAG_CAP, tw = textW(text, fsForCap(cap)) * 0.9, w = tw + 0.6 * cap, h = cap * 1.58;
  const hw = w / 2 + INK_W, hh = h / 2 + INK_W, faces = facesOver(F0, F1);
  const xc = clamp(L.x, 0.075 * OW + hw, 0.925 * OW - hw), xr = WMP.x1 + 6 + hw;
  const cands: [number, number][] = [
    [xc, Math.max(L.y - L.Bh - 0.2 * h, 0.025 * OH + hh)],
    ...(xr + hw <= 0.93 * OW ? [[Math.max(xc, xr), Math.max(L.y - L.Bh - 0.2 * h, 0.025 * OH + hh)] as [number, number]] : []),
    [clamp(L.x - Math.sign(faceOf("bean", F0, F1)[0] - L.x || 1) * 0.3 * L.A, 0.075 * OW + hw, 0.925 * OW - hw), L.y + L.Bh + 0.12 * h],
    [xc, L.y + L.Bh * 0.55],
  ];
  const ok = ([x, y]: [number, number]) => { const r = { x0: x - hw, x1: x + hw, y0: y - hh, y1: y + hh }; return !hits(r, WMP, 4) && !faces.some((o) => hits(r, o, 6)) && !hits(r, CAP_BAND, 0); };
  const pick = cands.find(ok) ?? [xc, WMP.y1 + hh + 6];
  const out = { x: pick[0] - L.x, y: pick[1] - L.y, w, h, hw, hh, tw, cap };
  TAGS.set(text, out);
  return out;
};
/** the bubble's screen boxes (ov_labels keeps every shot-3 label off them): the bubble + the in-bubble tags */
let RECTS: Rect[] | null = null;
export const thoughtRects = (): Rect[] => {
  if (RECTS) return RECTS;
  const L = thoughtLay(), out: Rect[] = [{ x0: L.x - L.A - INK_W, x1: L.x + L.A + INK_W, y0: L.y - L.Bh - INK_W, y1: L.y + L.Bh + INK_W + 14 }];
  for (const tx of ["FACE!", "0.17 SEC"]) { const g = tagGeo(tx); out.push({ x0: L.x + g.x - g.hw, x1: L.x + g.x + g.hw, y0: L.y + g.y - g.hh, y1: L.y + g.y + g.hh }); }
  RECTS = out;
  return out;
};
const InTag: React.FC<{ text: string; k: number; tag: string; ink: string }> = ({ text, k, tag, ink }) => {
  if (k <= 0.001) return null;
  const g = tagGeo(text), rx = g.h * 0.42;
  return (
    <g transform={`translate(${g.x} ${g.y}) scale(${snap(k)})`} opacity={ovOp(k)}>
      <rect x={-g.w / 2 + 8} y={-g.h / 2 + 12} width={g.w} height={g.h} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx={rx} fill={tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <Word s={text} x={-g.tw / 2} y={2} cap={g.cap} fill={ink} sx={0.9} />
    </g>
  );
};

// ---------------- the drawn pieces (all round shapes; r = radius in px) ----------------
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = (u: number) => { const v = clamp(u, 0, 1); return v * v * (3 - 2 * v); };
/** where the mustache sits on each screen face (y in face radii: between the eyes and the mouth) */
const STACHE_Y: Record<string, number> = { outlet: 0.03, car: 0.12, toast: 0.04, washer: -0.24 };
/** a round thumbnail of an object's REAL face (no painted-on cartoon faces: the parts ARE the face) */
const FaceThumb: React.FC<{ w: Obj; r: number; sw: number }> = ({ w, r, sw }) => {
  const ink = P.thoughtRim;
  const base = w === "car" ? P.car : w === "toast" ? P.toastCrust : w === "washer" ? P.washer : P.outlet;
  return (
    <g>
      <circle r={r} fill={base} stroke={ink} strokeWidth={sw} />
      {w === "outlet" ? (
        <g>
          <circle r={r * 0.82} fill="none" stroke={P.outletDk} strokeWidth={sw * 0.5} />
          {[-1, 1].map((s) => <circle key={s} cx={s * 0.3 * r} cy={-0.2 * r} r={0.15 * r} fill={P.hole} stroke={P.outletDk} strokeWidth={sw * 0.35} />)}
          <circle cx={0} cy={0.36 * r} r={0.19 * r} fill={P.hole} stroke={P.outletDk} strokeWidth={sw * 0.35} />
        </g>
      ) : null}
      {w === "car" ? (
        <g stroke={ink} strokeWidth={sw * 0.55}>
          <path d={`M${-0.62 * r} ${-0.42 * r} Q0 ${-0.78 * r} ${0.62 * r} ${-0.42 * r}`} fill={P.carHi} />
          {[-1, 1].map((s) => <circle key={s} cx={s * 0.42 * r} cy={-0.06 * r} r={0.2 * r} fill={P.headlight} />)}
          {[-1, 1].map((s) => <circle key={`h${s}`} cx={s * 0.42 * r - 0.06 * r} cy={-0.12 * r} r={0.06 * r} fill="#ffffff" stroke="none" />)}
          <path d={`M${-0.36 * r} ${0.3 * r} Q0 ${0.66 * r} ${0.36 * r} ${0.3 * r} Q0 ${0.44 * r} ${-0.36 * r} ${0.3 * r} Z`} fill={P.grille} strokeLinejoin="round" />
        </g>
      ) : null}
      {w === "toast" ? (
        <g>
          <circle r={r * 0.78} fill={P.toast} />
          {[-1, 1].map((s) => <circle key={s} cx={s * 0.3 * r} cy={-0.18 * r} r={0.15 * r} fill={P.burn} />)}
          <ellipse cx={0} cy={0.32 * r} rx={0.17 * r} ry={0.21 * r} fill={P.burn} />
        </g>
      ) : null}
      {w === "washer" ? (
        <g stroke={ink} strokeWidth={sw * 0.5}>
          {[-1, 1].map((s) => <circle key={s} cx={s * 0.3 * r} cy={-0.54 * r} r={0.13 * r} fill={P.dial} />)}
          <circle cx={0} cy={0.18 * r} r={0.5 * r} fill={P.door} />
          <circle cx={0} cy={0.18 * r} r={0.37 * r} fill={P.doorGlass} />
          <circle cx={-0.13 * r} cy={0.05 * r} r={0.08 * r} fill="#e8f6ff" stroke="none" />
        </g>
      ) : null}
    </g>
  );
};
/** a round MOOD sticker (drawn): happy = closed smile arc, shocked = a small round "o", grumpy = a down-turned arc + flat brows */
const MoodSticker: React.FC<{ m: Mood; r: number; sw: number }> = ({ m, r, sw }) => {
  const fill = m === "happy" ? P.moodHappy : m === "shocked" ? P.moodShock : P.moodGrump, ink = P.moodInk;
  return (
    <g>
      <circle cx={r * 0.12} cy={r * 0.16} r={r} fill={ink} opacity={0.28} />
      <circle r={r} fill={fill} stroke={ink} strokeWidth={sw} />
      <circle cx={-0.36 * r} cy={-0.42 * r} r={0.16 * r} fill="#ffffff" opacity={0.55} />
      {m === "grumpy"
        ? [-1, 1].map((s) => <path key={`b${s}`} d={`M${s * 0.52 * r} ${-0.46 * r} Q${s * 0.32 * r} ${-0.3 * r} ${s * 0.12 * r} ${-0.36 * r}`} fill="none" stroke={ink} strokeWidth={sw * 0.9} strokeLinecap="round" />)
        : null}
      {[-1, 1].map((s) => <circle key={s} cx={s * 0.32 * r} cy={-0.12 * r} r={(m === "shocked" ? 0.14 : 0.12) * r} fill={ink} />)}
      {m === "happy" ? <path d={`M${-0.38 * r} ${0.2 * r} Q0 ${0.62 * r} ${0.38 * r} ${0.2 * r}`} fill="none" stroke={ink} strokeWidth={sw} strokeLinecap="round" /> : null}
      {m === "shocked" ? <ellipse cx={0} cy={0.38 * r} rx={0.15 * r} ry={0.19 * r} fill={ink} /> : null}
      {m === "grumpy" ? <path d={`M${-0.3 * r} ${0.46 * r} Q0 ${0.22 * r} ${0.3 * r} ${0.46 * r}`} fill="none" stroke={ink} strokeWidth={sw} strokeLinecap="round" /> : null}
    </g>
  );
};
/** a round, cute two-lobed MUSTACHE sticker (width ~2 r): puffy lobes, curled round tips, a soft shine */
const Stache: React.FC<{ r: number; sw: number }> = ({ r, sw }) => (
  <g stroke={P.thoughtRim} strokeWidth={sw * 0.55} strokeLinejoin="round">
    {[-1, 1].map((s) => (
      <g key={s}>
        <circle cx={s * 0.86 * r} cy={-0.2 * r} r={0.2 * r} fill={P.stache} />
        <ellipse cx={s * 0.44 * r} cy={0} rx={0.5 * r} ry={0.28 * r} fill={P.stache} transform={`rotate(${s * -14} ${s * 0.44 * r} 0)`} />
      </g>
    ))}
    <circle cx={0} cy={0.02 * r} r={0.17 * r} fill={P.stache} />
    {[-1, 1].map((s) => <ellipse key={`h${s}`} cx={s * 0.46 * r} cy={-0.1 * r} rx={0.2 * r} ry={0.07 * r} fill={P.stacheHi} stroke="none" transform={`rotate(${s * -14} ${s * 0.46 * r} ${-0.1 * r})`} />)}
  </g>
);
/** THE BRAIN (armless): a round cute pink-orange brain (two puffy hemispheres of round lobes, a soft centre groove, round folds), a tiny
 *  round blue cap, round dot eyes with shines (squinting = closed arcs), soft cheeks, a CLOSED smile. It faces the screen (+x). u = 1 unit. */
const Brain: React.FC<{ u: number; sw: number; squint: number; proud: number }> = ({ u, sw, squint, proud }) => {
  const ink = P.thoughtRim;
  // the lobes (x, y, r) in units: an outline of round puffs + a filled core
  const LOBES: [number, number, number][] = [[-0.5, -0.32, 0.36], [-0.14, -0.48, 0.36], [0.24, -0.46, 0.36], [0.56, -0.22, 0.34], [0.6, 0.16, 0.34], [0.32, 0.4, 0.34], [-0.06, 0.44, 0.34], [-0.44, 0.34, 0.34], [-0.66, 0.02, 0.34]];
  const ey = 0.06, eq = clamp(squint, 0, 1);
  return (
    <g>
      <ellipse cx={u * 0.08} cy={u * 0.14} rx={u * 0.9} ry={u * 0.74} fill={ink} opacity={0.22} />
      {LOBES.map(([x, y, r], i) => <circle key={i} cx={u * x} cy={u * y} r={u * r} fill={P.brain} stroke={ink} strokeWidth={sw} />)}
      {LOBES.map(([x, y, r], i) => <circle key={`f${i}`} cx={u * x} cy={u * y} r={u * r - sw / 2} fill={P.brain} />)}
      <ellipse cx={0} cy={0} rx={u * 0.66} ry={u * 0.56} fill={P.brain} />
      {/* soft shading + shine */}
      <ellipse cx={-u * 0.28} cy={-u * 0.42} rx={u * 0.2} ry={u * 0.09} fill={P.brainHi} opacity={0.85} transform={`rotate(-18 ${-u * 0.28} ${-u * 0.42})`} />
      {/* the round folds (soft arcs) + the centre groove */}
      <path d={`M${-u * 0.05} ${-u * 0.74} Q${-u * 0.18} ${-u * 0.5} ${-u * 0.05} ${-u * 0.3}`} fill="none" stroke={P.brainFold} strokeWidth={sw * 0.8} strokeLinecap="round" />
      <path d={`M${-u * 0.6} ${-u * 0.1} Q${-u * 0.46} ${-u * 0.24} ${-u * 0.32} ${-u * 0.1}`} fill="none" stroke={P.brainFold} strokeWidth={sw * 0.75} strokeLinecap="round" />
      <path d={`M${-u * 0.52} ${u * 0.26} Q${-u * 0.36} ${u * 0.12} ${-u * 0.22} ${u * 0.28}`} fill="none" stroke={P.brainFold} strokeWidth={sw * 0.75} strokeLinecap="round" />
      <path d={`M${u * 0.2} ${-u * 0.56} Q${u * 0.34} ${-u * 0.38} ${u * 0.5} ${-u * 0.5}`} fill="none" stroke={P.brainFold} strokeWidth={sw * 0.75} strokeLinecap="round" />
      {/* the tiny round cap (dome + round brim + a round button) */}
      <g transform={`translate(${-u * 0.02} ${-u * 0.8}) rotate(-8)`}>
        <ellipse cx={u * 0.1} cy={u * 0.06} rx={u * 0.3} ry={u * 0.08} fill={P.capDk} stroke={ink} strokeWidth={sw * 0.8} />
        <path d={`M${-u * 0.22} ${u * 0.05} Q${-u * 0.22} ${-u * 0.22} 0 ${-u * 0.22} Q${u * 0.22} ${-u * 0.22} ${u * 0.22} ${u * 0.05} Z`} fill={P.cap} stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round" />
        <circle cx={0} cy={-u * 0.24} r={u * 0.05} fill={P.capDk} stroke={ink} strokeWidth={sw * 0.5} />
      </g>
      {/* the face (toward the screen: +x) */}
      {[-1, 1].map((s) => <ellipse key={`c${s}`} cx={u * (0.3 + 0.3 * s)} cy={u * (ey + 0.2)} rx={u * 0.09} ry={u * 0.055} fill={P.cheek} opacity={0.7} />)}
      {[0, 1].map((i) => {
        const x = u * (0.16 + 0.28 * i), y = u * ey, ry = u * 0.085 * (1 - eq);
        return eq > 0.6 ? (
          <path key={i} d={`M${x - u * 0.07} ${y} Q${x} ${y + u * 0.06} ${x + u * 0.07} ${y}`} fill="none" stroke={ink} strokeWidth={sw * 0.9} strokeLinecap="round" />
        ) : (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={u * 0.065} ry={Math.max(u * 0.03, ry)} fill={ink} />
            <circle cx={x - u * 0.02} cy={y - u * 0.03} r={u * 0.022} fill="#ffffff" />
          </g>
        );
      })}
      <path d={`M${u * 0.22} ${u * (ey + 0.17)} Q${u * 0.32} ${u * (ey + 0.27 + 0.06 * proud)} ${u * 0.44} ${u * (ey + 0.15)}`} fill="none" stroke={ink} strokeWidth={sw * 0.85} strokeLinecap="round" />
    </g>
  );
};
/** THE STOPWATCH (round face, round dot marks (no numerals, no bar ticks), ONE fat round-ended hand, a round top button + two round ears) */
const Stopwatch: React.FC<{ R: number; sw: number; hand: number; stop: number }> = ({ R, sw, hand, stop }) => {
  const ink = P.thoughtRim, a = hand * Math.PI * 2, hl = R * 0.62;
  return (
    <g>
      <circle cx={R * 0.08} cy={R * 0.12} r={R * 1.04} fill={ink} opacity={0.28} />
      <circle cx={0} cy={-R * 1.12 + R * 0.06 * stop} r={R * 0.17} fill={P.watchDk} stroke={ink} strokeWidth={sw} />
      {[-1, 1].map((s) => <circle key={s} cx={s * R * 0.72} cy={-R * 0.78} r={R * 0.12} fill={P.watchDk} stroke={ink} strokeWidth={sw * 0.8} />)}
      <circle r={R} fill={P.watch} stroke={ink} strokeWidth={sw} />
      <circle r={R * 0.8} fill={P.watchFace} stroke={P.watchDk} strokeWidth={sw * 0.6} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.sin((i * Math.PI) / 6) * R * 0.64} cy={-Math.cos((i * Math.PI) / 6) * R * 0.64} r={R * (i % 3 ? 0.035 : 0.06)} fill={P.watchHand} />)}
      {/* the 0.17 wedge glows soft green once it stops */}
      {stop > 0.01 || hand >= 2.17 ? <path d={`M0 0 L0 ${-R * 0.54} A${R * 0.54} ${R * 0.54} 0 0 1 ${Math.sin(0.17 * Math.PI * 2) * R * 0.54} ${-Math.cos(0.17 * Math.PI * 2) * R * 0.54} Z`} fill={P.detect} opacity={0.45} /> : null}
      <path d={`M0 0 L${Math.sin(a) * hl} ${-Math.cos(a) * hl}`} stroke={P.watchHand} strokeWidth={R * 0.11} strokeLinecap="round" />
      <circle r={R * 0.1} fill={P.watchHand} />
      <circle cx={-R * 0.38} cy={-R * 0.42} r={R * 0.12} fill="#ffffff" opacity={0.6} />
    </g>
  );
};
/** the cloud outline: round bumps around an ellipse (A x Bh), bump radius rb; returns the bump centres */
const cloudBumps = (A: number, Bh: number) => {
  const rb = Bh * 0.24, n = 18;
  return { rb, pts: Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.09; return [Math.cos(a) * (A - rb * 0.92), Math.sin(a) * (Bh - rb * 0.92)] as [number, number]; }) };
};

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t);
  if (T.k <= 0.001) return null;
  const Br = brainAt(t), Rd = radarAt(t), Sw = stopwatchAt(t), Md = moodAt(t), Lb = labelsAt(t);
  const L = thoughtLay(), k = snap(T.k), { A, Bh, U } = L;
  const u = (v: number) => v * U, sw = clamp(U * 0.045, 4, 9), tail = tailAt(f);
  const cb = cloudBumps(A, Bh);
  // THE SCREEN (right) + THE BRAIN (left, in front of the bezel's edge)
  const sx = u(0.62), sy = u(-0.05), sr = u(1.3);
  /** face i's spot on the screen: a 2 x 2 grid -> the neat row (446-470); thumb radius grows a hair in the grid, row = a touch smaller */
  const slot = (i: number): [number, number, number] => {
    const gx = (i % 2 ? 1 : -1) * sr * 0.37, gy = (i < 2 ? -1 : 1) * sr * 0.37, rx = (i - 1.5) * sr * 0.54, e = ease(Rd.row);
    return [lerp(gx, rx + sr * 0.1, e), lerp(gy, 0, e), sr * lerp(0.27, 0.255, e)];
  };
  const bx = u(-1.28 - 0.16 * ease(Rd.row)), by = u(0.24) + u(0.05) * Br.bob - u(0.3) * Br.hop + u(0.06) * Br.proud * Math.sin(f * 0.9);
  const hopSq = Br.hop;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={OW} height={OH} viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="fcThClip"><ellipse cx={0} cy={0} rx={A * 0.94} ry={Bh * 0.93} /></clipPath>
          <radialGradient id="fcScreen" cx="0.5" cy="0.45" r="0.55"><stop offset="0" stopColor={P.screenGlow} stopOpacity="0.5" /><stop offset="0.55" stopColor={P.screen} /><stop offset="1" stopColor={P.screenDk} /></radialGradient>
          <radialGradient id="fcSweep" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={P.sweep} stopOpacity="0.75" /><stop offset="1" stopColor={P.sweep} stopOpacity="0" /></radialGradient>
          <radialGradient id="fcBubble" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#f4f0ff" /></radialGradient>
        </defs>
        <g opacity={ovOp(T.k)}>
          {tail.map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x + 5} cy={y + 8} r={r * k} fill={P.thoughtRim} opacity={0.22} />
              <circle cx={x} cy={y} r={r * k} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8} />
            </g>
          ))}
          <g transform={`translate(${L.x} ${L.y}) scale(${k})`}>
            {/* THE CLOUD (shadow, ink bumps, then the fill over the inner strokes) */}
            <g transform="translate(9 14)" opacity={0.22}>{cb.pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={cb.rb} fill={P.thoughtRim} />)}<ellipse rx={A - cb.rb * 0.6} ry={Bh - cb.rb * 0.6} fill={P.thoughtRim} /></g>
            {cb.pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={cb.rb} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W} />)}
            {cb.pts.map(([x, y], i) => <circle key={`f${i}`} cx={x} cy={y} r={cb.rb - INK_W / 2} fill={P.thought} />)}
            <ellipse rx={A - cb.rb * 0.6} ry={Bh - cb.rb * 0.6} fill="url(#fcBubble)" />
            <g clipPath="url(#fcThClip)">
              {/* THE CONSOLE: a round desk under the screen + its round lights */}
              <ellipse cx={sx - u(0.2)} cy={sy + sr * 0.98} rx={sr * 1.45} ry={sr * 0.32} fill={P.consoleDk} stroke={P.thoughtRim} strokeWidth={sw} />
              <ellipse cx={sx - u(0.2)} cy={sy + sr * 0.92} rx={sr * 1.4} ry={sr * 0.26} fill={P.console} />
              {[0, 1, 2].map((i) => <circle key={i} cx={sx - sr * 1.05 + i * sr * 0.22} cy={sy + sr * 0.95} r={sr * 0.05} fill={i === 0 ? P.detect : i === 1 ? P.watch : P.moodGrump} stroke={P.thoughtRim} strokeWidth={sw * 0.5} opacity={0.55 + 0.45 * (Math.sin(f * 0.4 + i * 2) > 0 ? 1 : 0.4)} />)}
              {/* THE ROUND RADAR SCREEN (bezel, glow, rings, sweep) */}
              <circle cx={sx} cy={sy} r={sr * 1.1} fill={P.console} stroke={P.thoughtRim} strokeWidth={sw} />
              <circle cx={sx - sr * 0.5} cy={sy - sr * 0.72} r={sr * 0.08} fill="#ffffff" opacity={0.45} />
              <g transform={`translate(${sx} ${sy})`}>
                <circle r={sr} fill={P.screenDk} stroke={P.thoughtRim} strokeWidth={sw} />
                <g opacity={0.2 + 0.8 * Rd.k}>
                  <circle r={sr} fill="url(#fcScreen)" />
                  {[0.33, 0.66].map((q, i) => <circle key={i} r={sr * q} fill="none" stroke={P.sweep} strokeWidth={sw * 0.45} opacity={0.35} />)}
                  <circle r={sr * 0.05} fill={P.sweep} opacity={0.6} />
                  <g transform={`rotate(${(Rd.sweep * 360) % 360})`}><ellipse cx={sr * 0.48} cy={0} rx={sr * 0.5} ry={sr * 0.2} fill="url(#fcSweep)" opacity={0.7 * Rd.k} /></g>
                  {Rd.odd > 0.01 ? <circle r={sr} fill={P.screenOdd} opacity={0.5 * Rd.odd} /> : null}
                  {Rd.odd > 0.01 ? [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.7 + f * 0.05) * sr * 0.8} cy={Math.sin(i * 2.3 + f * 0.04) * sr * 0.8} r={sr * 0.035} fill="#e8d8ff" opacity={0.6 * Rd.odd} />) : null}
                </g>
              </g>
              {/* THE BRAIN (no arms; leans + tilts toward the screen, squash-hops on each stamp) */}
              {Br.k > 0.001 ? (
                <g transform={`translate(${bx} ${by}) rotate(${-16 * Br.tilt + 7 * Br.lean}) scale(${Br.k * (1 + 0.1 * hopSq)} ${Br.k * (1 - 0.1 * hopSq)})`}>
                  <Brain u={U} sw={sw} squint={Br.squint} proud={Br.proud} />
                </g>
              ) : null}
              <g transform={`translate(${sx} ${sy})`}>
                {FACE_ORDER.map((w, i) => {
                  const z = Rd.inAt(i);
                  if (z <= 0.001) return null;
                  const [x0, y0, r] = slot(i), zu = ease((f - FACE_IN[i]) / 4), len = Math.hypot(x0, y0) || 1;
                  // THE ZIP: in from beyond the screen rim along the face's own direction, trailing 3 round puffs
                  const dxu = (x0 / len) * sr * 0.75 * (1 - zu), dyu = (y0 / len) * sr * 0.75 * (1 - zu), x = x0 + dxu, y = y0 + dyu;
                  const rg = Rd.ring(i), bp = Rd.beep(i), mk = w as "outlet" | "car" | "toast" | "washer", ms = mustacheAt(t, mk);
                  const mp = Math.min(Md.pop(i), clamp((f - (MOOD_F[i] - 5)) / 3, 0, 1)), mf = MUSTACHE_F[mk], st = f >= mf - 2 && f < mf + 8 ? (f - mf + 2) / 10 : -1;
                  return (
                    <g key={w}>
                      {zu < 1 ? [1, 2, 3].map((q) => <circle key={q} cx={x + (x0 / len) * r * 0.75 * q} cy={y + (y0 / len) * r * 0.75 * q} r={r * (0.42 - q * 0.1)} fill={P.sweep} opacity={(1 - zu) * 0.7} />) : null}
                      <g transform={`translate(${x} ${y}) scale(${z})`}>
                        {bp > 0.02 ? <circle r={r * (1.25 + 0.6 * (1 - bp))} fill="none" stroke={P.detectHi} strokeWidth={sw * 1.4} opacity={bp} /> : null}
                        {rg > 0.01 ? (
                          <g transform={`scale(${rg})`}>
                            <circle r={r * 1.22} fill="none" stroke={P.detect} strokeWidth={sw * (1.15 + 0.8 * bp)} />
                            {[0, 1, 2, 3].map((q) => <circle key={q} cx={Math.cos(Math.PI / 4 + (q * Math.PI) / 2) * r * 1.22} cy={Math.sin(Math.PI / 4 + (q * Math.PI) / 2) * r * 1.22} r={sw * 1.1} fill={P.detectHi} stroke={P.detect} strokeWidth={sw * 0.6} />)}
                          </g>
                        ) : null}
                        <FaceThumb w={w} r={r} sw={sw * 0.75} />
                        {st >= 0 && st <= 1 ? <circle r={r * (1.05 + 0.55 * st)} fill="none" stroke={P.watch} strokeWidth={sw * 1.3 * (1 - st)} opacity={1 - st} /> : null}
                        {st >= 0 && st <= 1 ? [0, 1, 2, 3, 4, 5].map((q) => <circle key={q} cx={Math.cos(q * 1.047 + 0.3) * r * (1.0 + 0.6 * st)} cy={Math.sin(q * 1.047 + 0.3) * r * (1.0 + 0.6 * st)} r={r * 0.09 * (1 - st)} fill={P.watch} />) : null}
                        {ms > 0.01 ? <g transform={`translate(0 ${r * STACHE_Y[w]}) scale(${ms} ${ms * (1 - 0.3 * (ms - 1))})`}><Stache r={r * 0.6} sw={sw} /></g> : null}
                        {mp > 0.01 ? <g transform={`translate(${r * 0.82} ${-r * 0.82}) scale(${mp})`}><MoodSticker m={Md.mood(i)} r={r * 0.5} sw={sw * 0.6} /></g> : null}
                      </g>
                    </g>
                  );
                })}
              </g>
              {/* THE STOPWATCH (in front of the screen centre: "in a split second") */}
              {Sw.k > 0.001 ? (
                <g transform={`translate(${sx} ${sy + u(0.08)}) scale(${Sw.k * (1 + 0.06 * Sw.stop)}) rotate(${4 * Sw.stop * Math.sin(f * 2.1)})`}>
                  <Stopwatch R={u(0.74)} sw={sw} hand={Sw.hand} stop={Sw.stop} />
                </g>
              ) : null}
            </g>
            <InTag text="FACE!" k={Lb.face} tag={P.faceTag} ink={P.faceInk} />
            <InTag text="0.17 SEC" k={Lb.sec} tag={P.secTag} ink={P.secInk} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
