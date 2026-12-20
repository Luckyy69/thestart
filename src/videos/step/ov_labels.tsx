// OWNER: agent b (overlays). THE LABELS of "Step" (the 2D overlay layer; Step.tsx draws it above the 3D shot): bold chunky NAME-TAG labels
// (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no motion) ON its key
// word and placed ONCE per hold clear of every face (ov_kit solve + facesOver), the caption band and the hook band:
//   "JOLT!"     (JOLT_SCR; labelsAt.jolt: from 70, ON "jolt" 76, held to 100) yellow + a drawn zig-zag BOLT sticker
//   "NOTHING"   (NOTHING_SCR; ON "nothing" 156, held to 168) white + an empty DASHED ring sticker
//   "LURCH"     (LURCH_SCR; from 186, ON "lurches" 195, held to 211) orange + a tilted round arrow sticker
//   "BA-DUM!"   (BADUM_SCR; ON "heart" 222, held to 248) red + a round heart sticker (the HEART ICON over BEAN's head is ov_fx)
//   "PRE-BUILT" (PREBUILT_SCR; ON "built" 350, held to 372) blue + a tiny round hard-hat sticker; BELOW (THE THOUGHT BUBBLE is up top: soft)
//   "WRONG!"    (WRONG_SCR; ON "wrong" 475, held to 492) red + a round cross sticker
//   "A GUESS"   (GUESS_SCR; ON "guess" 518, held to 534) cream + a drawn question-mark sticker
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / the hook band / the watermark corner;
// exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges; tag + sticker <= 0.86 of the frame width.
// Icons are DRAWN (svg paths), never an emoji font.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, ovOp, SP_PAL, JOLT_SCR, NOTHING_SCR, LURCH_SCR, BADUM_SCR, PREBUILT_SCR, WRONG_SCR, GUESS_SCR, FPS, HOOK_OUT, HOOK_BOTTOM,
} from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, bodiesOver, CAP_BAND, Rect } from "./ov_kit";
import { thoughtRects } from "./ov_thought";

const P = SP_PAL;
const INK_W = 11;
type Icon = "bolt" | "ring" | "arrow" | "heart" | "hat" | "cross" | "quest";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  hard?: () => Rect[];
};
/** THE THOUGHT BUBBLE (shot 4, ov_thought's own solved layout): a HARD obstacle (a label never covers the bubble) */
const thoughtRect = (): Rect[] => thoughtRects();
const SPECS: Spec[] = [
  { key: "jolt", text: "JOLT!", scr: JOLT_SCR, win: [75, 105], tag: P.joltTag, ink: P.joltInk, rim: P.labelBg, icon: "bolt" },
  { key: "nothing", text: "NOTHING", scr: NOTHING_SCR, win: [150, 173], tag: P.nothingTag, ink: P.nothingInk, rim: P.labelRim, icon: "ring" },
  { key: "lurch", text: "LURCH", scr: LURCH_SCR, win: [186, 216], tag: P.lurchTag, ink: P.lurchInk, rim: P.labelBg, icon: "arrow" },
  { key: "badum", text: "BA-DUM!", scr: BADUM_SCR, win: [216, 246], tag: P.badumTag, ink: P.badumInk, rim: P.labelBg, icon: "heart" },
  { key: "prebuilt", text: "PRE-BUILT", scr: PREBUILT_SCR, win: [344, 378], tag: P.preTag, ink: P.preInk, rim: P.labelBg, icon: "hat", hard: thoughtRect },
  { key: "wrong", text: "WRONG!", scr: WRONG_SCR, win: [469, 498], tag: P.wrongTag, ink: P.wrongInk, rim: P.labelBg, icon: "cross", hard: thoughtRect },
  { key: "guess", text: "A GUESS", scr: GUESS_SCR, win: [512, 539], tag: P.guessTag, ink: P.guessInk, rim: P.labelRim, icon: "quest", hard: thoughtRect },
];
const PADX = 0.3, PADY = 0.32, LINE = 1.32;
/** the icon sticker: radius SR x cap, its centre SI x its radius in from the tag's top-right corner (so it overhangs by (1 - SI) x radius) */
const SR = 0.56, SI = 0.35, SPAD = 0.75;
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
  const hard = [...faces, CAP_BAND, ...hook, ...(S.hard ? S.hard() : [])], soft = bodiesOver(S.win[0], S.win[1]);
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
  const p = solve(S.key, cx, cy, G.hw, G.hh, hard, { up: 0.9, w: [...faces.map(() => 40), 1, ...hook.map(() => 8), ...hard.slice(faces.length + 1 + hook.length).map(() => 20)] });
  return { G, x: p.x - G.ovR / 2, y: p.y + (G.ovT - G.ovB) / 2 };
};
const LAY = new Map<string, ReturnType<typeof layCalc>>();
/** (QA B6) the tag + sticker box never leaves the middle 0.86 of the frame width */
const layOf = (S: Spec) => {
  let v = LAY.get(S.key);
  if (!v) { v = layCalc(S); const hw = v.G.hw, xc = Math.max(0.07 * OW + hw, Math.min(0.93 * OW - hw, v.x + v.G.ovR / 2)); v = { ...v, x: xc - v.G.ovR / 2 }; LAY.set(S.key, v); }
  return v;
};

/** the round sticker disc behind an icon (radius r) + the drawn icon */
const Sticker: React.FC<{ icon: Icon; r: number }> = ({ icon, r }) => {
  const sw = INK_W * 0.6, ink = P.labelInk;
  return (
    <g transform="rotate(12)">
      <circle cx={7} cy={10} r={r} fill={ink} opacity={0.3} />
      <circle r={r} fill={P.labelBg} stroke={ink} strokeWidth={INK_W * 0.85} />
      {icon === "bolt" ? (
        <path d={`M${r * 0.12} ${-r * 0.68} L${-r * 0.4} ${r * 0.08} L${-r * 0.02} ${r * 0.08} L${-r * 0.16} ${r * 0.68} L${r * 0.42} ${-r * 0.12} L${r * 0.04} ${-r * 0.12} Z`} fill={P.jolt} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
      ) : null}
      {icon === "ring" ? <circle r={r * 0.52} fill="none" stroke={P.ghost} strokeWidth={r * 0.16} strokeDasharray={`${r * 0.28} ${r * 0.2}`} strokeLinecap="round" /> : null}
      {icon === "arrow" ? (
        <g>
          <path d={`M${-r * 0.5} ${r * 0.25} A${r * 0.55} ${r * 0.55} 0 0 1 ${r * 0.3} ${-r * 0.4}`} fill="none" stroke={P.lurchTag} strokeWidth={r * 0.2} strokeLinecap="round" />
          <circle cx={r * 0.38} cy={-r * 0.34} r={r * 0.2} fill={P.lurchTag} stroke={ink} strokeWidth={sw * 0.6} />
        </g>
      ) : null}
      {icon === "heart" ? (
        <path d={`M0 ${r * 0.55} C${-r * 0.75} ${r * 0.05} ${-r * 0.62} ${-r * 0.62} 0 ${-r * 0.3} C${r * 0.62} ${-r * 0.62} ${r * 0.75} ${r * 0.05} 0 ${r * 0.55} Z`} fill={P.heart} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
      ) : null}
      {icon === "hat" ? (
        <g>
          <ellipse cx={0} cy={r * 0.22} rx={r * 0.66} ry={r * 0.16} fill={P.hardHatDk} stroke={ink} strokeWidth={sw * 0.8} />
          <path d={`M${-r * 0.46} ${r * 0.18} A${r * 0.46} ${r * 0.5} 0 0 1 ${r * 0.46} ${r * 0.18} Z`} fill={P.hardHat} stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round" />
          <ellipse cx={-r * 0.16} cy={-r * 0.12} rx={r * 0.12} ry={r * 0.07} fill="#ffffff" opacity={0.7} />
        </g>
      ) : null}
      {icon === "cross" ? (
        <g stroke={P.crossRed} strokeWidth={r * 0.2} strokeLinecap="round">
          <path d={`M${-r * 0.4} ${-r * 0.4} L${r * 0.4} ${r * 0.4}`} />
          <path d={`M${r * 0.4} ${-r * 0.4} L${-r * 0.4} ${r * 0.4}`} />
        </g>
      ) : null}
      {icon === "quest" ? (
        <g>
          <path d={`M${-r * 0.3} ${-r * 0.24} A${r * 0.3} ${r * 0.3} 0 1 1 ${r * 0.08} ${r * 0.04} Q0 ${r * 0.1} 0 ${r * 0.24}`} fill="none" stroke={ink} strokeWidth={r * 0.18} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={0} cy={r * 0.5} r={r * 0.11} fill={ink} />
        </g>
      ) : null}
    </g>
  );
};
const Tag: React.FC<{ S: Spec; k: number }> = ({ S, k }) => {
  if (k <= 0.001) return null;
  const L = layOf(S), G = L.G, { cap, bw, bh, sr } = G;
  const x0 = -bw / 2, y0 = -bh / 2, rx = Math.min(bh / 2, 0.62 * cap);
  // (QA B5) the overshoot never pushes the tag (+ sticker) past 4 % from either edge; (QA B4) the exit fades (ovOp): never a speck
  const xc = L.x + G.ovR / 2, half = (bw + G.ovR) / 2 + INK_W;
  const sc = snap(Math.min(k, Math.max(1, Math.min(xc - 0.04 * OW, 0.96 * OW - xc) / half)));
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
