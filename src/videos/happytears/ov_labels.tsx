// OWNER: agent b (overlays). THE LABELS of "Happytears" (the 2D overlay layer; Happytears.tsx draws it above the 3D shot): bold chunky
// NAME-TAG labels (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no
// motion) ON its key word and placed ONCE per hold clear of every face (BEAN, PAL, THE PUPPY: ov_kit solve + facesOver), the caption band and
// the hook band:
//   "ZOOM!"           (ZOOM_SCR; labelsAt.zoom: from 97, ON "runs" 103, held to 118) yellow + a drawn round SPEED-PUFF sticker
//   "WELL UP"         (WELLUP_SCR; ON "fill" 163, held to 188) light blue + a round tear-drop sticker
//   "HAPPY?!"         (HAPPY_SCR; ON 175, held to 194) pink + a round smile sticker (BELOW: "WELL UP" is up top)
//   "WOBBLE"          (WOBBLE_SCR; ON "wobbles" 210, held to 226) lilac + a squiggle sticker
//   "BALANCE"         (BALANCE_SCR; ON "balance" 345, held to 366) green + a round seesaw sticker; BELOW (THE THOUGHT BUBBLE is up top)
//   "TOO BIG!"        (TOOBIG_SCR; ON "big" 400, held to 418) red + a round up-arrow sticker
//   "+ A LITTLE\nSAD" (SAD_SCR; ON "little" 442, held to 470) blue, STACKED on two lines + a round tear-drop sticker
//   "BRAKES!"         (BRAKES_SCR; ON "brakes" 580, held to 596) red + a round brake-dome sticker
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / the hook band / the watermark corner;
// exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges; tag + sticker <= 0.86 of the frame width.
// Icons are DRAWN (svg paths), never an emoji font.
// BUILT (agent b): Tripback's QA-fixed tag kit re-pointed (solve near the wish, faces + captions + hook hard, bodies soft); plus (Tongue A5 /
// Tripback A7) the PEAK-of-pop width budget (tag + sticker + rim x scale <= 0.85 of the width, >= 7 % from an edge at every frame); labels
// whose windows overlap never share a spot (WELL UP / HAPPY?!); shot-4 labels keep off THE THOUGHT BUBBLE (cloud + its live tail, unioned
// over the hold); the TOO BIG! sticker is a FAT filled round up-arrow.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, ovOp, HY_PAL, ZOOM_SCR, WELLUP_SCR, HAPPY_SCR, WOBBLE_SCR, BALANCE_SCR, TOOBIG_SCR, SAD_SCR, BRAKES_SCR, FPS, HOOK_OUT, HOOK_BOTTOM,
} from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, bodiesOver, CAP_BAND, Rect } from "./ov_kit";
import { thoughtRects } from "./ov_thought";

const P = HY_PAL;
const INK_W = 11;
type Icon = "puff" | "tear" | "smile" | "squiggle" | "seesaw" | "up" | "brake";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  hard?: () => Rect[];
};
/** THE THOUGHT BUBBLE (shot 4, ov_thought's own solved layout): a HARD obstacle (a label never covers the bubble) */
const thoughtRect = (): Rect[] => thoughtRects();
const SPECS: Spec[] = [
  { key: "zoom", text: "ZOOM!", scr: ZOOM_SCR, win: [97, 123], tag: P.zoomTag, ink: P.zoomInk, rim: P.labelBg, icon: "puff" },
  { key: "wellup", text: "WELL UP", scr: WELLUP_SCR, win: [157, 193], tag: P.wellTag, ink: P.wellInk, rim: P.labelBg, icon: "tear" },
  { key: "happy", text: "HAPPY?!", scr: HAPPY_SCR, win: [169, 199], tag: P.happyTag, ink: P.happyInk, rim: P.labelBg, icon: "smile" },
  { key: "wobble", text: "WOBBLE", scr: WOBBLE_SCR, win: [204, 231], tag: P.wobbleTag, ink: P.wobbleInk, rim: P.labelBg, icon: "squiggle" },
  { key: "balance", text: "BALANCE", scr: BALANCE_SCR, win: [339, 371], tag: P.balanceTag, ink: P.balanceInk, rim: P.labelBg, icon: "seesaw", hard: thoughtRect },
  { key: "toobig", text: "TOO BIG!", scr: TOOBIG_SCR, win: [394, 423], tag: P.bigTag, ink: P.bigInk, rim: P.labelBg, icon: "up", hard: thoughtRect },
  { key: "sad", text: "+ A LITTLE\nSAD", scr: SAD_SCR, win: [436, 475], tag: P.sadTag, ink: P.sadInk, rim: P.labelBg, icon: "tear", hard: thoughtRect },
  { key: "brakes", text: "BRAKES!", scr: BRAKES_SCR, win: [574, 601], tag: P.brakesTag, ink: P.brakesInk, rim: P.labelBg, icon: "brake", hard: thoughtRect },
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
  // (agent b) a label never lands on an EARLIER label whose window overlaps its own ("HAPPY?!" pops while "WELL UP" is still held)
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
/** the round sticker disc behind an icon (radius r) + the drawn icon */
const Sticker: React.FC<{ icon: Icon; r: number }> = ({ icon, r }) => {
  const sw = INK_W * 0.6, ink = P.labelInk;
  return (
    <g transform="rotate(12)">
      <circle cx={7} cy={10} r={r} fill={ink} opacity={0.3} />
      <circle r={r} fill={P.labelBg} stroke={ink} strokeWidth={INK_W * 0.85} />
      {icon === "puff" ? (
        <g fill="#ffffff" stroke={ink} strokeWidth={sw * 0.8}>
          <circle cx={r * 0.18} cy={r * 0.05} r={r * 0.36} /><circle cx={-r * 0.3} cy={r * 0.12} r={r * 0.24} /><circle cx={-r * 0.56} cy={r * 0.2} r={r * 0.13} />
        </g>
      ) : null}
      {icon === "tear" ? (
        <g>
          <path d={`M0 ${-r * 0.62} C${r * 0.24} ${-r * 0.28} ${r * 0.4} ${-r * 0.04} ${r * 0.4} ${r * 0.18} A${r * 0.4} ${r * 0.4} 0 1 1 ${-r * 0.4} ${r * 0.18} C${-r * 0.4} ${-r * 0.04} ${-r * 0.24} ${-r * 0.28} 0 ${-r * 0.62} Z`} fill={P.tearIcon} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
          <ellipse cx={-r * 0.14} cy={r * 0.12} rx={r * 0.08} ry={r * 0.14} fill="#ffffff" opacity={0.8} />
        </g>
      ) : null}
      {icon === "smile" ? (
        <g>
          <circle r={r * 0.58} fill={P.star} stroke={ink} strokeWidth={sw} />
          <circle cx={-r * 0.2} cy={-r * 0.12} r={r * 0.07} fill={ink} /><circle cx={r * 0.2} cy={-r * 0.12} r={r * 0.07} fill={ink} />
          <path d={`M${-r * 0.26} ${r * 0.12} Q0 ${r * 0.38} ${r * 0.26} ${r * 0.12}`} fill="none" stroke={ink} strokeWidth={sw * 0.8} strokeLinecap="round" />
        </g>
      ) : null}
      {icon === "squiggle" ? <path d={`M${-r * 0.55} 0 Q${-r * 0.35} ${-r * 0.3} ${-r * 0.18} 0 T${r * 0.18} 0 T${r * 0.55} 0`} fill="none" stroke={P.wobbleTag} strokeWidth={r * 0.18} strokeLinecap="round" /> : null}
      {icon === "seesaw" ? (
        <g>
          <path d={`M${-r * 0.2} ${r * 0.42} L0 ${r * 0.08} L${r * 0.2} ${r * 0.42} Z`} fill={P.balanceTag} stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round" />
          <rect x={-r * 0.62} y={-r * 0.02} width={r * 1.24} height={r * 0.12} rx={r * 0.06} fill={P.labelBg} stroke={ink} strokeWidth={sw * 0.7} />
          <circle cx={-r * 0.42} cy={-r * 0.2} r={r * 0.16} fill={P.heart} stroke={ink} strokeWidth={sw * 0.6} />
          <circle cx={r * 0.42} cy={-r * 0.2} r={r * 0.16} fill={P.tearIcon} stroke={ink} strokeWidth={sw * 0.6} />
        </g>
      ) : null}
      {icon === "up" ? (
        // a FAT ROUNDED up-arrow (a filled shape: a round-cornered head on a short fat stem), never thin strokes
        <path d={`M0 ${-r * 0.62} L${r * 0.46} ${-r * 0.08} Q${r * 0.52} ${r * 0.02} ${r * 0.4} ${r * 0.02} L${r * 0.18} ${r * 0.02} L${r * 0.18} ${r * 0.4} Q${r * 0.18} ${r * 0.52} ${r * 0.06} ${r * 0.52} L${-r * 0.06} ${r * 0.52} Q${-r * 0.18} ${r * 0.52} ${-r * 0.18} ${r * 0.4} L${-r * 0.18} ${r * 0.02} L${-r * 0.4} ${r * 0.02} Q${-r * 0.52} ${r * 0.02} ${-r * 0.46} ${-r * 0.08} Z`} fill={P.bigTag} stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round" />
      ) : null}
      {icon === "brake" ? (
        <g>
          <rect x={-r * 0.5} y={r * 0.14} width={r} height={r * 0.24} rx={r * 0.1} fill={P.brakeBase} stroke={ink} strokeWidth={sw * 0.7} />
          <path d={`M${-r * 0.4} ${r * 0.16} A${r * 0.4} ${r * 0.44} 0 0 1 ${r * 0.4} ${r * 0.16} Z`} fill={P.brake} stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round" />
          <ellipse cx={-r * 0.14} cy={-r * 0.1} rx={r * 0.1} ry={r * 0.06} fill="#ffffff" opacity={0.75} />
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
