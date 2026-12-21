// OWNER: agent b (overlays). THE LABELS of "Facesee" (the 2D overlay layer; Facesee.tsx draws it above the 3D shot): bold chunky NAME-TAG
// labels (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no motion) ON
// its key word and placed ONCE per hold clear of every face (BEAN, PAL: ov_kit solve + facesOver), the caption band and the hook band:
//   "OUTLET?"         (OUTLET_SCR; labelsAt.outlet: from 46, ON "outlet" 52, held to 70) aqua + a drawn round OUTLET-FACE sticker; BOTTOM (the
//                     hook text is on top)
//   "SMILING!"        (SMILING_SCR; from 84, ON "smiling" 90, held to 110) yellow + a drawn round CAR-FACE sticker (two headlights + a grille
//                     smile); top, never over the sun disc
//   "SHOCKED!"        (SHOCKED_SCR; from 136, ON "shocked" 142, held to 168) coral + a drawn round TOAST-FACE sticker (two burn dots + a
//                     round "o"); top
//   "MOOD: / SHOCKED" (MOOD_SCR; stacked: one line would pass 0.86 of the frame at a 6 % cap; from 351, ON "reads" 357, held to 386) pink + a
//                     drawn round SHOCKED-FACE sticker; BELOW THE THOUGHT BUBBLE (never on it)
//   "GUYS!"           (GUYS_SCR; from 538, ON "guys" 544, held to 562) violet + a drawn round MUSTACHE sticker; BELOW THE THOUGHT BUBBLE
// ("FACE!" + "0.17 SEC" are INSIDE THE THOUGHT BUBBLE: ov_thought's, not these.)
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / the hook band / the watermark corner /
// the sun disc; exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges; tag + sticker <= 0.86 of the
// frame width. Icons are DRAWN (svg paths), never an emoji font.
// Layout: solved ONCE per hold near the wish (faces + captions + hook + THE THOUGHT BUBBLE incl. its in-bubble tags = hard, bodies soft), the
// PEAK-of-pop width budget (tag + sticker + rim x scale <= 0.85 of the frame), overlapping windows never share a spot.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, ovOp, FC_PAL, shotAt, sunDiscPt, SUN_R_DEG, OUTLET_SCR, SMILING_SCR, SHOCKED_SCR, MOOD_SCR, GUYS_SCR, FPS, HOOK_OUT, HOOK_BOTTOM,
  faceAt, FACE_R, TOAST_LAND_F, Obj,
} from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, snap, Word, solve, facesOver, bodiesOver, CAP_BAND, Rect, worldRect } from "./ov_kit";
import { thoughtRects } from "./ov_thought";
import { camB, ndc } from "./fx_cam";

const P = FC_PAL;
const INK_W = 11;
type Icon = "outlet" | "car" | "toast" | "shock" | "stache";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  hard?: () => Rect[]; soft?: () => Rect[];
  minSx?: number; padx?: number; pady?: number; line?: number;
};
/** THE SUN DISC (+ its bright halo) on screen while it is up (shots 1-3 until it slips behind the house at 228): a HARD obstacle for every label */
const SUN_HALO = 2.1;
const sunRects = (a: number, b: number): Rect[] => {
  if (a >= 228) return [];
  const out: Rect[] = [];
  for (let f = a; f <= Math.min(b, 228); f += 3) {
    const B = camB(shotAt(f).id, f), [x, y, d] = ndc(B, sunDiscPt(f / FPS));
    if (!(d > 0.05) || !isFinite(x + y)) continue;
    const sx = (x + 1) * 540, sy = (1 - y) * 960, r = (Math.tan((SUN_R_DEG * Math.PI) / 180) / B.th) * 960 * SUN_HALO;
    if (sx < -r || sx > OW + r || sy < -r || sy > OH + r) continue;
    out.push({ x0: sx - r, x1: sx + r, y0: sy - r, y1: sy + r });
  }
  return out;
};
/** THE THOUGHT BUBBLE (shot 3, ov_thought's own solved layout): a HARD obstacle (a label never covers the bubble) */
const thoughtRect = (): Rect[] => thoughtRects();
/** THE OBJECT FACE a label is about (+ its face-detect ring, FACE_R): a HARD obstacle (the subject's face is never covered). The toast is
 *  taken where it stands from TOAST_LAND_F (its flight 126-137 lies above the toaster: covered by the plate-side box with a taller reach) */
const objRect = (w: Obj, a: number, b: number, grow = 1.12): (() => Rect[]) => () => {
  const f = w === "toast" ? Math.max(a, TOAST_LAND_F) : a;
  return worldRect(faceAt(w, f / FPS), FACE_R[w] * grow, f, b, 2);
};
const SPECS: Spec[] = [
  { key: "outlet", text: "OUTLET?", scr: OUTLET_SCR, win: [44, 75], tag: P.outletTag, ink: P.outletInk, rim: P.labelBg, icon: "outlet", hard: objRect("outlet", 46, 75) },
  { key: "smiling", text: "SMILING!", scr: SMILING_SCR, win: [80, 115], tag: P.smileTag, ink: P.smileInk, rim: P.labelBg, icon: "car", hard: objRect("car", 84, 115) },
  { key: "shocked", text: "SHOCKED!", scr: SHOCKED_SCR, win: [132, 173], tag: P.shockTag, ink: P.shockInk, rim: P.labelBg, icon: "toast", hard: objRect("toast", 132, 173, 1.4) },
  { key: "mood", text: "MOOD:\nSHOCKED", scr: MOOD_SCR, win: [349, 391], tag: P.moodTag, ink: P.moodInk2, rim: P.labelBg, icon: "shock", hard: thoughtRect },
  { key: "guys", text: "GUYS!", scr: GUYS_SCR, win: [536, 567], tag: P.guysTag, ink: P.guysInk, rim: P.labelBg, icon: "stache", hard: thoughtRect },
];
const PADX = 0.3, PADY = 0.32, LINE = 1.32;
/** the icon sticker: radius SR x cap, its centre SI x its radius in from the tag's top-right corner (so it overhangs by (1 - SI) x radius) */
const SR = 0.64, SI = 0.38, SPAD = 0.75;
/** the "ON" pill: height PH x cap, its centre PD x its height below the tag's bottom edge */
const PH = 1.42, PD = 0.42;
/** the frame-width budget of a tag at the PEAK of its pop (tag + stickers + ink) */
const BUDGET = 0.855 * OW;

type Geo = { cap: number; sx: number; tw: number; bw: number; bh: number; sr: number; ph: number; pw: number; ovR: number; ovT: number; ovB: number; hw: number; hh: number; padx: number; line: number };
const geoAt = (S: Spec, wish: number): Geo => {
  const padx = S.padx ?? PADX, pady = S.pady ?? PADY, line = S.line ?? LINE, minSx = S.minSx ?? MIN_SX;
  const sr0 = (c: number) => (S.icon ? SR * c : 0);
  // (QA B5 / B6) every tag + its sticker (and their overshoot) stays inside ~0.86 of the frame width
  const room = (c: number) => Math.min(OW - 2 * OM, BUDGET) - 2 * padx * c - 2 * INK_W - sr0(c) * (1 - SI) - sr0(c) * SPAD;
  // (QA B6) a tag may stack its words on lines ("\n"): every line at the same cap + squeeze, centred
  const lines = S.text.split("\n"), longest = lines.reduce((a, b) => (textW(b, 1) > textW(a, 1) ? b : a));
  let cap = wish;
  while (cap > MIN_CAP + 0.4 && textW(longest, fsForCap(cap)) * minSx > room(cap)) cap -= 0.5;
  const w0 = textW(longest, fsForCap(cap)), sx = Math.max(minSx, Math.min(1, room(cap) / w0)), tw = w0 * sx;
  if (w0 * sx > room(cap) + 1) console.warn("ov labels (facesee): too wide for the 0.86 budget:", S.key);
  const sr = sr0(cap), bw = tw + 2 * padx * cap + sr * SPAD, bh = cap * (1 + line * (lines.length - 1)) + 2 * pady * cap;
  const ph = S.pill ? PH * cap : 0, pw = S.pill ? textW(S.pill, fsForCap(cap)) + 0.95 * cap : 0;
  const ovR = sr * (1 - SI), ovT = sr * 0.9, ovB = S.pill ? ph * (0.5 + PD) : 0;
  // the bbox half sizes; the TAG's centre sits (-ovR / 2, (ovT - ovB) / 2) from the bbox centre
  return { cap, sx, tw, bw, bh, sr, ph, pw, ovR, ovT, ovB, hw: (bw + ovR) / 2 + INK_W, hh: (bh + ovT + ovB) / 2 + INK_W, padx, line };
};
const layCalc = (S: Spec) => {
  const faces = facesOver(S.win[0], S.win[1]);
  const hook: Rect[] = S.win[0] < HOOK_OUT ? [{ x0: 0, x1: OW, y0: 0, y1: HOOK_BOTTOM * OH + 12 }] : [];
  // hard: the faces, the captions, the hook, THE SUN DISC (while it is up), THE THOUGHT BUBBLE (shot 3); soft: the bodies (torso, hands,
  // feet: kept clear when the framing allows, never at the cost of a face)
  // a label never lands on an EARLIER label whose window overlaps its own
  const prior = SPECS.slice(0, SPECS.indexOf(S)).filter((O) => O.win[0] < S.win[1] && S.win[0] < O.win[1]).map(rectOf);
  const extra = S.hard ? S.hard() : [], sun = sunRects(S.win[0], S.win[1]);
  const hard = [...faces, CAP_BAND, ...hook, ...prior, ...sun, ...extra], soft = [...bodiesOver(S.win[0], S.win[1]), ...(S.soft ? S.soft() : [])];
  const wish = Math.max(MIN_CAP + 1.5, S.scr[2] * OH), cx = S.scr[0] * OW, cy = S.scr[1] * OH;
  const caps: number[] = [];
  for (let c = wish; c > MIN_CAP + 1.5; c -= 6) caps.push(c);
  caps.push(MIN_CAP + 1.5, MIN_CAP + 0.4);
  // the biggest cap with a FULLY clear spot NEAR the wish (within NEAR of its y: the tag keeps its place in the layout), then anywhere (soft
  // kept clear first, then hard only); else the least-overlap spot at the minimum cap
  const NEAR = 0.16 * OH;
  for (const near of [true, false]) {
    for (const obs of soft.length ? [[...hard, ...soft], hard] : [hard]) {
      for (const c of caps) {
        const G = geoAt(S, c), p = solve(`${S.key}|${obs.length}|${c.toFixed(1)}`, cx, cy, G.hw, G.hh, obs, { up: 0.9, quiet: true });
        if (p.ok && (!near || Math.abs(p.y - cy) < NEAR)) return { G, x: p.x - G.ovR / 2, y: p.y + (G.ovT - G.ovB) / 2 };
      }
    }
  }
  const G = geoAt(S, MIN_CAP + 0.4);
  const p = solve(S.key, cx, cy, G.hw, G.hh, hard, { up: 0.9, w: [...faces.map(() => 40), 300, ...hook.map(() => 8), ...prior.map(() => 400), ...sun.map(() => 30), ...extra.map(() => 20)] });
  return { G, x: p.x - G.ovR / 2, y: p.y + (G.ovT - G.ovB) / 2 };
};
const LAY = new Map<string, ReturnType<typeof layCalc>>();
/** (QA B6) the tag + sticker box never leaves the middle 0.86 of the frame width */
const layOf = (S: Spec) => {
  let v = LAY.get(S.key);
  if (!v) { v = layCalc(S); const hw = v.G.hw, xc = Math.max(0.07 * OW + hw, Math.min(0.93 * OW - hw, v.x + v.G.ovR / 2)); v = { ...v, x: xc - v.G.ovR / 2 }; LAY.set(S.key, v); }
  return v;
};
/** a laid label's screen box (tag + sticker + rim, with a 10 % pop margin) */
const rectOf = (S: Spec): Rect => {
  const v = layOf(S), cx = v.x + v.G.ovR / 2, cy = v.y - (v.G.ovT - v.G.ovB) / 2, hw = v.G.hw * 1.1, hh = v.G.hh * 1.1;
  return { x0: cx - hw, x1: cx + hw, y0: cy - hh, y1: cy + hh };
};
/** the round sticker disc behind an icon (radius r) + the drawn icon (filling the disc: it must read at phone size) */
const Sticker: React.FC<{ icon: Icon; r: number; flat?: boolean }> = ({ icon, r, flat }) => {
  const sw = INK_W * 0.55, ink = P.labelInk;
  return (
    <g transform={flat ? undefined : "rotate(10)"}>
      <circle cx={flat ? 4 : 7} cy={flat ? 6 : 10} r={r} fill={ink} opacity={flat ? 0.22 : 0.3} />
      <circle r={r} fill={P.labelBg} stroke={ink} strokeWidth={INK_W * (flat ? 0.7 : 0.85)} />
      {icon === "outlet" ? (
        <g stroke={ink} strokeWidth={sw}>
          <circle r={r * 0.6} fill={P.outlet} />
          <circle cx={-r * 0.2} cy={-r * 0.12} r={r * 0.09} fill={P.hole} stroke="none" />
          <circle cx={r * 0.2} cy={-r * 0.12} r={r * 0.09} fill={P.hole} stroke="none" />
          <circle cx={0} cy={r * 0.24} r={r * 0.12} fill={P.hole} stroke="none" />
        </g>
      ) : null}
      {icon === "car" ? (
        <g stroke={ink} strokeWidth={sw}>
          <rect x={-r * 0.62} y={-r * 0.42} width={r * 1.24} height={r * 0.84} rx={r * 0.3} fill={P.car} />
          <circle cx={-r * 0.3} cy={-r * 0.08} r={r * 0.15} fill={P.headlight} />
          <circle cx={r * 0.3} cy={-r * 0.08} r={r * 0.15} fill={P.headlight} />
          <path d={`M${-r * 0.26} ${r * 0.16} Q0 ${r * 0.38} ${r * 0.26} ${r * 0.16}`} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      {icon === "toast" ? (
        <g stroke={ink} strokeWidth={sw}>
          <rect x={-r * 0.46} y={-r * 0.52} width={r * 0.92} height={r * 1.0} rx={r * 0.26} fill={P.toast} />
          <circle cx={-r * 0.18} cy={-r * 0.12} r={r * 0.08} fill={P.burn} stroke="none" />
          <circle cx={r * 0.18} cy={-r * 0.12} r={r * 0.08} fill={P.burn} stroke="none" />
          <ellipse cx={0} cy={r * 0.2} rx={r * 0.1} ry={r * 0.13} fill={P.burn} stroke="none" />
        </g>
      ) : null}
      {icon === "shock" ? (
        <g stroke={ink} strokeWidth={sw}>
          <circle r={r * 0.6} fill={P.moodShock} />
          <circle cx={-r * 0.2} cy={-r * 0.12} r={r * 0.08} fill={ink} stroke="none" />
          <circle cx={r * 0.2} cy={-r * 0.12} r={r * 0.08} fill={ink} stroke="none" />
          <ellipse cx={0} cy={r * 0.24} rx={r * 0.1} ry={r * 0.13} fill={ink} stroke="none" />
        </g>
      ) : null}
      {icon === "stache" ? (
        <g stroke={ink} strokeWidth={sw * 0.8}>
          <ellipse cx={-r * 0.26} cy={0} rx={r * 0.32} ry={r * 0.17} fill={P.stache} transform={`rotate(12 ${-r * 0.26} 0)`} />
          <ellipse cx={r * 0.26} cy={0} rx={r * 0.32} ry={r * 0.17} fill={P.stache} transform={`rotate(-12 ${r * 0.26} 0)`} />
          <ellipse cx={-r * 0.32} cy={-r * 0.05} rx={r * 0.1} ry={r * 0.04} fill={P.stacheHi} stroke="none" />
        </g>
      ) : null}
    </g>
  );
};
const Tag: React.FC<{ S: Spec; k: number }> = ({ S, k }) => {
  if (k <= 0.001) return null;
  const L = layOf(S), G = L.G, { cap, bw, bh, sr } = G;
  const x0 = -bw / 2, y0 = -bh / 2, rx = Math.min(bh / 2, 0.62 * cap);
  // (QA B4) the exit fades (ovOp): never a speck. (Tongue A5 / Tripback A7) the PEAK of the pop is budgeted: (tag + sticker + rim) x scale
  // <= 0.85 of the frame width at every frame and never closer than 7 % to an edge (the overshoot is capped for a wide tag; a narrow one
  // keeps its full bounce)
  const xc = L.x + G.ovR / 2, half = (bw + G.ovR) / 2 + INK_W;
  const sc = snap(Math.min(k, Math.max(1, Math.min(Math.min(xc - 0.07 * OW, 0.93 * OW - xc) / half, BUDGET / (2 * half)))));
  return (
    <g transform={`translate(${L.x} ${L.y}) scale(${sc})`} opacity={ovOp(k)}>
      <rect x={x0 + 9} y={y0 + 13} width={bw} height={bh} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={x0} y={y0} width={bw} height={bh} rx={rx} fill={S.tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <rect x={x0 + 15} y={y0 + 15} width={bw - 30} height={bh - 30} rx={rx * 0.75} fill="none" stroke={S.rim} strokeWidth={6} opacity={0.85} />
      {S.text.split("\n").map((ln, i, A) => { const lw = textW(ln, fsForCap(cap)) * G.sx; return <Word key={i} s={ln} x={-lw / 2 - (sr * SPAD) / 2} y={(i - (A.length - 1) / 2) * G.line * cap} cap={cap} fill={S.ink} sx={G.sx} />; })}
      {S.icon ? <g transform={`translate(${bw / 2 - SI * sr} ${-bh / 2 + 0.1 * sr})`}><Sticker icon={S.icon} r={sr} /></g> : null}
    </g>
  );
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS) as Record<string, number>;
  if (SPECS.every((S) => (L[S.key] ?? 0) <= 0.001)) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {SPECS.map((S) => <Tag key={S.key} S={S} k={L[S.key] ?? 0} />)}
      </svg>
    </AbsoluteFill>
  );
};
