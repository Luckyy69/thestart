// OWNER: agent b (overlays). THE LABELS of "Callname" (the 2D overlay layer; Callname.tsx draws it above the 3D shot): bold chunky
// NAME-TAG labels (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no
// motion) ON its key word and placed ONCE per hold clear of every face (BEAN, PAL: ov_kit solve + facesOver), the caption band and the hook band:
//   "ROARING"           (ROARING_SCR; labelsAt.roaring: ON "roaring" 107, held to 126) orange-red + a drawn round PUFF-STACK sticker
//   "100 VOICES"        (VOICES_SCR; ON "hundred" 134, held to 164) blue + the puff-stack sticker (never shares a spot with "ROARING")
//   "NOT\nLISTENING"    (NOTLISTEN_SCR; from 174, ON "listening" 184, held to 212) lilac, STACKED on two lines + a round SHIELD-bubble sticker
//   "BEAN!"             (BEAN_SCR; ON "your" 250, held to 276) gold, on PAL's side (top right) + a gold CROWNED-PUFF sticker
//   "SNAP!"             (SNAP_SCR; from 324, ON "snaps" 331, held to 352) pink + a round WHOOSH-puff sticker
//   "STILL\nLISTENING"  (STILL_SCR; ON "still" 453, held to 490) teal, STACKED + a drawn round EAR sticker; BELOW (THE THOUGHT BUBBLE is up top)
//   "BORING"            (BORING_SCR; ON "boring" 583, held to 604) grey + a drawn BIN sticker (round lid); BELOW
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / the hook band / the watermark corner;
// exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges; tag + sticker <= 0.86 of the frame width.
// Icons are DRAWN (svg paths), never an emoji font.
// LEAD PLACEHOLDER (happytears' QA-fixed tag kit re-pointed: solve near the wish, faces + captions + hook hard, bodies soft, the PEAK-of-pop
// width budget, overlapping windows never share a spot, shot-4 labels keep off THE THOUGHT BUBBLE): agent b tunes the stickers + spots.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, ovOp, CN_PAL, ROARING_SCR, VOICES_SCR, NOTLISTEN_SCR, BEAN_SCR, SNAP_SCR, STILL_SCR, BORING_SCR, FPS, HOOK_OUT, HOOK_BOTTOM,
} from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, bodiesOver, CAP_BAND, Rect } from "./ov_kit";
import { thoughtRects } from "./ov_thought";

const P = CN_PAL;
const INK_W = 11;
type Icon = "puffs" | "shield" | "crown" | "whoosh" | "ear" | "bin";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  hard?: () => Rect[];
};
/** THE THOUGHT BUBBLE (shot 4, ov_thought's own solved layout): a HARD obstacle (a label never covers the bubble) */
const thoughtRect = (): Rect[] => thoughtRects();
const SPECS: Spec[] = [
  { key: "roaring", text: "ROARING", scr: ROARING_SCR, win: [101, 131], tag: P.roarTag, ink: P.roarInk, rim: P.labelBg, icon: "puffs" },
  { key: "voices", text: "100 VOICES", scr: VOICES_SCR, win: [128, 169], tag: P.voicesTag, ink: P.voicesInk, rim: P.labelBg, icon: "puffs" },
  { key: "notlisten", text: "NOT\nLISTENING", scr: NOTLISTEN_SCR, win: [174, 217], tag: P.notTag, ink: P.notInk, rim: P.labelBg, icon: "shield" },
  { key: "bean", text: "BEAN!", scr: BEAN_SCR, win: [244, 281], tag: P.beanTag, ink: P.beanInk, rim: P.labelBg, icon: "crown" },
  { key: "snap", text: "SNAP!", scr: SNAP_SCR, win: [324, 357], tag: P.snapTag, ink: P.snapInk, rim: P.labelBg, icon: "whoosh" },
  { key: "still", text: "STILL\nLISTENING", scr: STILL_SCR, win: [447, 495], tag: P.stillTag, ink: P.stillInk, rim: P.labelBg, icon: "ear", hard: thoughtRect },
  { key: "boring", text: "BORING", scr: BORING_SCR, win: [577, 609], tag: P.boringTag, ink: P.boringInk, rim: P.labelBg, icon: "bin", hard: thoughtRect },
];
const PADX = 0.3, PADY = 0.32, LINE = 1.32;
/** the icon sticker: radius SR x cap, its centre SI x its radius in from the tag's top-right corner (so it overhangs by (1 - SI) x radius) */
const SR = 0.64, SI = 0.38, SPAD = 0.75;
/** the "ON" pill: height PH x cap, its centre PD x its height below the tag's bottom edge */
const PH = 1.42, PD = 0.42;

type Geo = { cap: number; sx: number; tw: number; bw: number; bh: number; sr: number; ph: number; pw: number; ovR: number; ovT: number; ovB: number; hw: number; hh: number };
const geoAt = (S: Spec, wish: number): Geo => {
  const sr0 = (c: number) => (S.icon ? SR * c : 0);
  // (QA B5 / B6) every tag + its sticker (and their overshoot) stays inside ~0.86 of the frame width
  const room = (c: number) => Math.min(OW - 2 * OM, 0.84 * OW) - 2 * PADX * c - 2 * INK_W - sr0(c) * (1 - SI) - sr0(c) * SPAD;
  // (QA B6) a tag may stack its words on lines ("\n"): every line at the same cap + squeeze, centred
  const lines = S.text.split("\n"), longest = lines.reduce((a, b) => (textW(b, 1) > textW(a, 1) ? b : a));
  let cap = wish;
  while (cap > MIN_CAP + 1.5 && textW(longest, fsForCap(cap)) * MIN_SX > room(cap)) cap -= 1;
  const fit = fitLine(longest, cap, room(cap));
  const sr = sr0(cap), bw = fit.w + 2 * PADX * cap + sr * SPAD, bh = cap * (1 + LINE * (lines.length - 1)) + 2 * PADY * cap;
  const ph = S.pill ? PH * cap : 0, pw = S.pill ? textW(S.pill, fsForCap(cap)) + 0.95 * cap : 0;
  const ovR = sr * (1 - SI), ovT = sr * 0.9, ovB = S.pill ? ph * (0.5 + PD) : 0;
  // the bbox half sizes; the TAG's centre sits (-ovR / 2, (ovT - ovB) / 2) from the bbox centre
  return { cap, sx: fit.sx, tw: fit.w, bw, bh, sr, ph, pw, ovR, ovT, ovB, hw: (bw + ovR) / 2 + INK_W, hh: (bh + ovT + ovB) / 2 + INK_W };
};
const layCalc = (S: Spec) => {
  const faces = facesOver(S.win[0], S.win[1]);
  const hook: Rect[] = S.win[0] < HOOK_OUT ? [{ x0: 0, x1: OW, y0: 0, y1: HOOK_BOTTOM * OH + 12 }] : [];
  // hard: the faces, the captions, the hook, the thought bubble (shot 4); soft: the bodies (torso, hands, feet: kept clear when the framing
  // allows, never at the cost of a face)
  // a label never lands on an EARLIER label whose window overlaps its own ("100 VOICES" pops while "ROARING" is still leaving)
  const prior = SPECS.slice(0, SPECS.indexOf(S)).filter((O) => O.win[0] < S.win[1] && S.win[0] < O.win[1]).map(rectOf);
  const hard = [...faces, CAP_BAND, ...hook, ...prior, ...(S.hard ? S.hard() : [])], soft = bodiesOver(S.win[0], S.win[1]);
  const wish = Math.max(MIN_CAP + 1.5, S.scr[2] * OH), cx = S.scr[0] * OW, cy = S.scr[1] * OH;
  const caps: number[] = [];
  for (let c = wish; c > MIN_CAP + 1.5; c -= 6) caps.push(c);
  caps.push(MIN_CAP + 1.5);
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
  const G = geoAt(S, MIN_CAP + 1.5);
  const p = solve(S.key, cx, cy, G.hw, G.hh, hard, { up: 0.9, w: [...faces.map(() => 40), 1, ...hook.map(() => 8), ...prior.map(() => 400), ...hard.slice(faces.length + 1 + hook.length + prior.length).map(() => 20)] });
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
/** a small speech puff for the stickers (centre 0, 0; radius r; a round tail nub lower left) */
const SPuff: React.FC<{ x: number; y: number; r: number; fill: string; sw: number }> = ({ x, y, r, fill, sw }) => (
  <g transform={`translate(${x} ${y})`} stroke={P.labelInk} strokeWidth={sw}>
    <circle cx={-r * 0.74} cy={r * 0.84} r={r * 0.27} fill={fill} />
    <circle r={r} fill={fill} />
    <ellipse cx={-r * 0.32} cy={-r * 0.36} rx={r * 0.3} ry={r * 0.16} fill="#ffffff" opacity={0.85} stroke="none" />
  </g>
);
/** the round sticker disc behind an icon (radius r) + the drawn icon (filling the disc: it must read at phone size) */
const Sticker: React.FC<{ icon: Icon; r: number }> = ({ icon, r }) => {
  const sw = INK_W * 0.55, ink = P.labelInk, grey = "#bcc2d0";
  return (
    <g transform="rotate(10)">
      <circle cx={7} cy={10} r={r} fill={ink} opacity={0.3} />
      <circle r={r} fill={P.labelBg} stroke={ink} strokeWidth={INK_W * 0.85} />
      {icon === "puffs" ? (
        <g>
          <SPuff x={-r * 0.3} y={r * 0.12} r={r * 0.3} fill={grey} sw={sw} />
          <SPuff x={r * 0.3} y={r * 0.2} r={r * 0.27} fill={grey} sw={sw} />
          <SPuff x={r * 0.02} y={-r * 0.3} r={r * 0.32} fill={grey} sw={sw} />
        </g>
      ) : null}
      {icon === "shield" ? (
        <g>
          {/* a round shield bubble with a grey puff bouncing off it */}
          <circle cx={-r * 0.1} cy={r * 0.06} r={r * 0.5} fill={P.shield} opacity={0.75} stroke={ink} strokeWidth={sw} />
          <ellipse cx={-r * 0.3} cy={-r * 0.18} rx={r * 0.14} ry={r * 0.08} fill="#ffffff" opacity={0.9} transform={`rotate(-35 ${-r * 0.3} ${-r * 0.18})`} />
          <circle cx={-r * 0.1} cy={r * 0.1} r={r * 0.18} fill={P.ear} stroke={ink} strokeWidth={sw * 0.8} />
          <SPuff x={r * 0.52} y={-r * 0.42} r={r * 0.2} fill={grey} sw={sw * 0.8} />
        </g>
      ) : null}
      {icon === "crown" ? (
        <g transform={`translate(0 ${r * 0.12})`} stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round">
          <path d={`M${-r * 0.36} ${-r * 0.24} L${-r * 0.42} ${-r * 0.66} L${-r * 0.17} ${-r * 0.44} L0 ${-r * 0.74} L${r * 0.17} ${-r * 0.44} L${r * 0.42} ${-r * 0.66} L${r * 0.36} ${-r * 0.24} Z`} fill={P.crown} />
          <circle cx={-r * 0.36} cy={r * 0.38} r={r * 0.12} fill={P.gold} />
          <circle cx={0} cy={r * 0.05} r={r * 0.42} fill={P.gold} />
          <ellipse cx={-r * 0.16} cy={-r * 0.1} rx={r * 0.13} ry={r * 0.07} fill="#ffffff" opacity={0.85} stroke="none" />
        </g>
      ) : null}
      {icon === "whoosh" ? (
        <g fill={P.whoosh} stroke={ink} strokeWidth={sw * 0.8}>
          <circle cx={-r * 0.55} cy={r * 0.16} r={r * 0.11} /><circle cx={-r * 0.28} cy={r * 0.1} r={r * 0.19} /><circle cx={r * 0.18} cy={-r * 0.02} r={r * 0.34} />
          <ellipse cx={r * 0.06} cy={-r * 0.14} rx={r * 0.12} ry={r * 0.07} fill="#ffffff" stroke="none" />
        </g>
      ) : null}
      {icon === "ear" ? (
        <g stroke={ink} strokeWidth={sw * 0.8}>
          {/* a round cartoon ear + two round sound rings */}
          <circle cx={r * 0.04} cy={0} r={r * 0.7} fill="none" stroke={P.stillTag} strokeWidth={sw * 0.9} opacity={0.8} />
          <circle cx={r * 0.04} cy={0} r={r * 0.53} fill="none" stroke={P.stillTag} strokeWidth={sw * 0.9} />
          <ellipse cx={0} cy={0} rx={r * 0.3} ry={r * 0.4} fill={P.earIcon} />
          <path d={`M${r * 0.1} ${-r * 0.2} C${-r * 0.18} ${-r * 0.24} ${-r * 0.16} ${r * 0.14} ${r * 0.02} ${r * 0.12}`} fill="none" stroke={P.earDk} strokeWidth={sw * 1.1} strokeLinecap="round" />
        </g>
      ) : null}
      {icon === "bin" ? (
        <g stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round">
          <path d={`M${-r * 0.36} ${-r * 0.2} L${r * 0.36} ${-r * 0.2} C${r * 0.36} ${r * 0.3} ${r * 0.3} ${r * 0.52} ${r * 0.22} ${r * 0.52} L${-r * 0.22} ${r * 0.52} C${-r * 0.3} ${r * 0.52} ${-r * 0.36} ${r * 0.3} ${-r * 0.36} ${-r * 0.2} Z`} fill={P.bin} />
          <path d={`M${-r * 0.44} ${-r * 0.2} C${-r * 0.42} ${-r * 0.48} ${r * 0.42} ${-r * 0.48} ${r * 0.44} ${-r * 0.2} Z`} fill={P.binDk} />
          <circle cx={0} cy={-r * 0.46} r={r * 0.07} fill={P.binDk} />
          <SPuff x={r * 0.42} y={-r * 0.56} r={r * 0.16} fill={grey} sw={sw * 0.7} />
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
  const sc = snap(Math.min(k, Math.max(1, Math.min(Math.min(xc - 0.07 * OW, 0.93 * OW - xc) / half, (0.85 * OW) / (2 * half)))));
  return (
    <g transform={`translate(${L.x} ${L.y}) scale(${sc})`} opacity={ovOp(k)}>
      <rect x={x0 + 9} y={y0 + 13} width={bw} height={bh} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={x0} y={y0} width={bw} height={bh} rx={rx} fill={S.tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <rect x={x0 + 15} y={y0 + 15} width={bw - 30} height={bh - 30} rx={rx * 0.75} fill="none" stroke={S.rim} strokeWidth={6} opacity={0.85} />
      {S.text.split("\n").map((ln, i, A) => { const lw = textW(ln, fsForCap(cap)) * G.sx; return <Word key={i} s={ln} x={-lw / 2 - (sr * SPAD) / 2} y={(i - (A.length - 1) / 2) * LINE * cap} cap={cap} fill={S.ink} sx={G.sx} />; })}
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
