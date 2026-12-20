// OWNER: agent b (overlays). THE LABELS of "Tripback" (the 2D overlay layer; Tripback.tsx draws it above the 3D shot): bold chunky NAME-TAG
// labels (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no motion) ON
// its key word and placed ONCE per hold clear of every face (ov_kit solve + facesOver), the caption band and the hook band:
//   "SAME ROAD"  (SAMEROAD_SCR; labelsAt.sameRoad: from 64, ON "road" 71, held to 88) white + a drawn winding-road sticker
//   "SAME SPEED" (SAMESPEED_SCR; ON "speed" 130, held to 148) blue + a drawn round SPEEDOMETER sticker (needle on the same mark: sameAt.meter)
//   "WHOOSH!"    (WHOOSH_SCR; from 162, ON "flies" 169, held to 186) yellow + a round swirl (soft round arcs, never bar ticks) sticker
//   "NOPE"       (NOPE_SCR; ON "it" 364, held to 382) red + a round cross sticker; BELOW (THE THOUGHT BUBBLE is up top: hard obstacle)
//   "HOME!"      (HOME_SCR; ON "home" 508, held to 531) green + a drawn ROUND HOUSE sticker (a round cottage with a dome roof)
//   "YOUR GUESS" (GUESS_SCR; ON "guess" 593, held to 609) cream + a drawn question-mark sticker
//   ("QUICK?" + "LONG DRIVE" are THE GUESS-O-METER's own tags (ov_thought); "NOTICED / THIS?" + "TELL ME" are ov_bubble's.)
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / the hook band / the watermark corner;
// exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges; tag + sticker <= 0.86 of the frame width.
// Icons are DRAWN (svg paths), never an emoji font.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, ovOp, TB_PAL, SAMEROAD_SCR, SAMESPEED_SCR, WHOOSH_SCR, NOPE_SCR, HOME_SCR, GUESS_SCR, FPS, HOOK_OUT, HOOK_BOTTOM,
} from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, bodiesOver, CAP_BAND, Rect } from "./ov_kit";
import { thoughtRects } from "./ov_thought";

const P = TB_PAL;
const INK_W = 11;
type Icon = "road" | "speedo" | "swirl" | "cross" | "house" | "quest";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  hard?: () => Rect[];
};
/** THE THOUGHT BUBBLE (shot 4, ov_thought's own solved layout): a HARD obstacle (a label never covers the bubble) */
const thoughtRect = (): Rect[] => thoughtRects();
const SPECS: Spec[] = [
  { key: "sameRoad", text: "SAME ROAD", scr: SAMEROAD_SCR, win: [64, 93], tag: P.sameTag, ink: P.sameInk, rim: P.labelRim, icon: "road" },
  { key: "sameSpeed", text: "SAME SPEED", scr: SAMESPEED_SCR, win: [124, 153], tag: P.speedTag, ink: P.speedInk, rim: P.labelBg, icon: "speedo" },
  { key: "whoosh", text: "WHOOSH!", scr: WHOOSH_SCR, win: [162, 191], tag: P.whooshTag, ink: P.whooshInk, rim: P.labelBg, icon: "swirl" },
  { key: "nope", text: "NOPE", scr: NOPE_SCR, win: [358, 387], tag: P.nopeTag, ink: P.nopeInk, rim: P.labelBg, icon: "cross", hard: thoughtRect },
  { key: "home", text: "HOME!", scr: HOME_SCR, win: [502, 536], tag: P.homeTag, ink: P.homeInk, rim: P.labelBg, icon: "house", hard: thoughtRect },
  { key: "guess", text: "YOUR GUESS", scr: GUESS_SCR, win: [587, 614], tag: P.guessTag, ink: P.guessInk, rim: P.labelRim, icon: "quest", hard: thoughtRect },
];
const PADX = 0.3, PADY = 0.32, LINE = 1.32;
/** the icon sticker: radius SR x cap, its centre SI x its radius in from the tag's top-right corner (so it overhangs by (1 - SI) x radius) */
const SR = 0.56, SI = 0.35, SPAD = 0.75;
/** the "ON" pill: height PH x cap, its centre PD x its height below the tag's bottom edge */
const PH = 1.42, PD = 0.42;

type Geo = { lines: string[]; cap: number; sx: number; tw: number; bw: number; bh: number; sr: number; ph: number; pw: number; ovR: number; ovT: number; ovB: number; hw: number; hh: number };
const geoAt = (S: Spec, wish: number): Geo => {
  const sr0 = (c: number) => (S.icon ? SR * c : 0);
  // (QA B5 / B6) every tag + its sticker (and their overshoot) stays inside ~0.86 of the frame width
  const room = (c: number) => Math.min(OW - 2 * OM, 0.84 * OW) - 2 * PADX * c - 2 * INK_W - sr0(c) * (1 - SI) - sr0(c) * SPAD;
  // (QA B6) a tag may stack its words on lines ("\n"): every line at the same cap + squeeze, centred
  // (QA B6, auto) a one-line tag that cannot fit at the minimum cap + the narrowest squeeze is stacked at its middle space
  let lines = S.text.split("\n");
  if (lines.length === 1 && S.text.includes(" ") && textW(S.text, fsForCap(MIN_CAP + 1.5)) * MIN_SX > room(MIN_CAP + 1.5)) {
    const sp = [...S.text].map((c, i) => (c === " " ? i : -1)).filter((i) => i > 0), mid = sp.reduce((a, b) => (Math.abs(b - S.text.length / 2) < Math.abs(a - S.text.length / 2) ? b : a));
    lines = [S.text.slice(0, mid), S.text.slice(mid + 1)];
  }
  const longest = lines.reduce((a, b) => (textW(b, 1) > textW(a, 1) ? b : a));
  let cap = wish;
  while (cap > MIN_CAP + 1.5 && textW(longest, fsForCap(cap)) * MIN_SX > room(cap)) cap -= 1;
  const fit = fitLine(longest, cap, room(cap));
  const sr = sr0(cap), bw = fit.w + 2 * PADX * cap + sr * SPAD, bh = cap * (1 + LINE * (lines.length - 1)) + 2 * PADY * cap;
  const ph = S.pill ? PH * cap : 0, pw = S.pill ? textW(S.pill, fsForCap(cap)) + 0.95 * cap : 0;
  const ovR = sr * (1 - SI), ovT = sr * 0.9, ovB = S.pill ? ph * (0.5 + PD) : 0;
  // the bbox half sizes; the TAG's centre sits (-ovR / 2, (ovT - ovB) / 2) from the bbox centre
  return { lines, cap, sx: fit.sx, tw: fit.w, bw, bh, sr, ph, pw, ovR, ovT, ovB, hw: (bw + ovR) / 2 + INK_W, hh: (bh + ovT + ovB) / 2 + INK_W };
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
      {icon === "road" ? (
        <g fill="none" strokeLinecap="round">
          <path d={`M${-r * 0.2} ${r * 0.7} C${r * 0.6} ${r * 0.3} ${-r * 0.6} ${-r * 0.1} ${r * 0.15} ${-r * 0.65}`} stroke={P.road} strokeWidth={r * 0.36} />
          <path d={`M${-r * 0.2} ${r * 0.7} C${r * 0.6} ${r * 0.3} ${-r * 0.6} ${-r * 0.1} ${r * 0.15} ${-r * 0.65}`} stroke={P.roadLine} strokeWidth={r * 0.06} strokeDasharray={`${r * 0.12} ${r * 0.12}`} />
        </g>
      ) : null}
      {icon === "speedo" ? (
        <g>
          <path d={`M${-r * 0.6} ${r * 0.2} A${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.6} ${r * 0.2}`} fill="none" stroke={ink} strokeWidth={r * 0.14} strokeLinecap="round" />
          <path d={`M0 ${r * 0.2} L${r * 0.3} ${-r * 0.28}`} stroke={P.speedoNeedle} strokeWidth={r * 0.13} strokeLinecap="round" />
          <circle cx={0} cy={r * 0.2} r={r * 0.11} fill={ink} />
        </g>
      ) : null}
      {icon === "swirl" ? (
        <g fill="none" stroke={P.whooshTag} strokeLinecap="round">
          <path d={`M${-r * 0.55} ${r * 0.1} A${r * 0.45} ${r * 0.45} 0 1 1 ${r * 0.2} ${r * 0.4}`} strokeWidth={r * 0.17} />
          <path d={`M${-r * 0.25} ${r * 0.05} A${r * 0.2} ${r * 0.2} 0 1 1 ${r * 0.1} ${r * 0.2}`} strokeWidth={r * 0.12} stroke={ink} />
        </g>
      ) : null}
      {icon === "house" ? (
        <g>
          <rect x={-r * 0.45} y={-r * 0.05} width={r * 0.9} height={r * 0.6} rx={r * 0.2} fill={P.houseWall} stroke={ink} strokeWidth={sw * 0.8} />
          <path d={`M${-r * 0.58} ${r * 0.02} A${r * 0.58} ${r * 0.55} 0 0 1 ${r * 0.58} ${r * 0.02} Z`} fill={P.houseRoof} stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round" />
          <circle cx={0} cy={r * 0.32} r={r * 0.16} fill={P.houseDoor} stroke={ink} strokeWidth={sw * 0.5} />
        </g>
      ) : null}
      {icon === "cross" ? (
        <g stroke={P.nopeTag} strokeWidth={r * 0.2} strokeLinecap="round">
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
  // (fix) ... and never pushes it past 0.07 / 0.93 of the width nor down into the caption band (YOUR GUESS sits just above the captions)
  const sc = snap(Math.min(k, Math.max(1, Math.min(Math.min(xc - 0.07 * OW, 0.93 * OW - xc) / half, (CAP_BAND.y0 - 6 - L.y) / (bh / 2 + INK_W + 13)))));
  return (
    <g transform={`translate(${L.x} ${L.y}) scale(${sc})`} opacity={ovOp(k)}>
      <rect x={x0 + 9} y={y0 + 13} width={bw} height={bh} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={x0} y={y0} width={bw} height={bh} rx={rx} fill={S.tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <rect x={x0 + 15} y={y0 + 15} width={bw - 30} height={bh - 30} rx={rx * 0.75} fill="none" stroke={S.rim} strokeWidth={6} opacity={0.85} />
      {G.lines.map((ln, i, A) => { const lw = textW(ln, fsForCap(cap)) * G.sx; return <Word key={i} s={ln} x={-lw / 2 - (sr * SPAD) / 2} y={(i - (A.length - 1) / 2) * LINE * cap} cap={cap} fill={S.ink} sx={G.sx} />; })}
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
