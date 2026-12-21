// OWNER: agent b (overlays). THE LABELS of "Rainsmell" (the 2D overlay layer; Rainsmell.tsx draws it above the 3D shot): bold chunky
// NAME-TAG labels (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no
// motion) ON its key word and placed ONCE per hold clear of every face (BEAN, PAL: ov_kit solve + facesOver), the caption band and the hook band:
//   "STORM!"               (STORM_SCR; labelsAt.storm: from 104, ON "clouds" 111, held to 140) storm-violet + a drawn round STORM-CLOUD sticker
//   "SNIFF"                (SNIFF_SCR; from 160, ON "sniff" 168, held to 190) leaf green + a drawn round NOSE sticker (a red ball nose + a swirl)
//   "I KNOW!"              (KNOW_SCR; from 197, ON "know" 205, held to 236) yellow + a drawn round SPARKLE sticker (round twinkle dots only)
//   "NOT THE / RAIN"       (NOTRAIN_SCR; stacked: one line would pass 0.86 of the frame at a 6 % cap; from 338, ON "isn't" 346, held to 372) coral + a drawn round RAINDROP sticker with a soft round "no" ring
//                          (a ring, never a slash bar); top (the zoom bubble only pops at 374)
//   "BACTERIA!"            (BACTERIA_SCR; ON "bacteria" 408, held to 446) green + a drawn round BACTERIUM sticker (a round green blob, two round
//                          eyes, a closed smile); BELOW (THE ZOOM BUBBLE is up top)
//   "BETTER THAN\nA SHARK" (SHARK_SCR; ON "better" 634, held to 684) orange, STACKED, its drawn round NOSE + DIAL stickers INSIDE the tag beside
//                          "A SHARK" (<= 0.86 of the frame at the pop peak; drawn ABOVE THE ZOOM BUBBLE by ov_thought when it lands on it) (never a shark with
//                          teeth, never blood); BELOW
// ("SPLASH!" + "BUBBLES!" are INSIDE THE ZOOM BUBBLE: ov_thought's, not these.)
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / the hook band / the watermark corner;
// exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges; tag + sticker <= 0.86 of the frame width.
// Icons are DRAWN (svg paths), never an emoji font.
// Layout: solved ONCE per hold near the wish (faces + captions + hook + THE ZOOM BUBBLE incl. its rim tags = hard, bodies soft), the
// PEAK-of-pop width budget (tag + sticker + rim x scale <= 0.85 of the frame), overlapping windows never share a spot.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, ovOp, RN_PAL, shotAt, sunDiscPt, SUN_R_DEG, STORM_SCR, SNIFF_SCR, KNOW_SCR, NOTRAIN_SCR, BACTERIA_SCR, SHARK_SCR, FPS, HOOK_OUT, HOOK_BOTTOM,
} from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, bodiesOver, CAP_BAND, Rect, hits } from "./ov_kit";
import { thoughtRects, cmpRects } from "./ov_thought";
import { camB, ndc } from "./fx_cam";

const P = RN_PAL;
const INK_W = 11;
type Icon = "storm" | "nose" | "sparkle" | "drop" | "bac" | "dial";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  hard?: () => Rect[]; soft?: () => Rect[];
  /** a WIDE stacked tag (the shark): its stickers sit INSIDE the tag, either side of the short second line (no corner overhang), a tighter
   *  padding + line pitch and a deeper squeeze (minSx) so the whole tag stays <= 0.86 of the frame width at a >= 6 % cap */
  inner?: [Icon, Icon]; minSx?: number; padx?: number; pady?: number; line?: number;
};
/** THE SUN DISC (+ its bright halo) on screen while it is up (shots 1-3 before the bank swallows it at 284): a HARD obstacle for every label */
const SUN_HALO = 2.1;
const sunRects = (a: number, b: number): Rect[] => {
  if (a >= 284) return [];
  const out: Rect[] = [];
  for (let f = a; f <= Math.min(b, 284); f += 3) {
    const B = camB(shotAt(f).id, f), [x, y, d] = ndc(B, sunDiscPt(f / FPS));
    if (!(d > 0.05) || !isFinite(x + y)) continue;
    const sx = (x + 1) * 540, sy = (1 - y) * 960, r = (Math.tan((SUN_R_DEG * Math.PI) / 180) / B.th) * 960 * SUN_HALO;
    if (sx < -r || sx > OW + r || sy < -r || sy > OH + r) continue;
    out.push({ x0: sx - r, x1: sx + r, y0: sy - r, y1: sy + r });
  }
  return out;
};
/** THE ZOOM BUBBLE (shot 3, ov_thought's own solved layout): a HARD obstacle (a label never covers the bubble) */
const thoughtRect = (): Rect[] => thoughtRects();
const SPECS: Spec[] = [
  { key: "storm", text: "STORM!", scr: STORM_SCR, win: [100, 145], tag: P.stormTag, ink: P.stormInk, rim: P.labelBg, icon: "storm" },
  { key: "sniff", text: "SNIFF", scr: SNIFF_SCR, win: [156, 195], tag: P.sniffTag, ink: P.sniffInk, rim: P.labelBg, icon: "nose" },
  { key: "know", text: "I KNOW!", scr: KNOW_SCR, win: [196, 241], tag: P.knowTag, ink: P.knowInk, rim: P.labelBg, icon: "sparkle" },
  { key: "notrain", text: "NOT THE\nRAIN", scr: NOTRAIN_SCR, win: [336, 377], tag: P.notTag, ink: P.notInk, rim: P.labelBg, icon: "drop" },
  { key: "bacteria", text: "BACTERIA!", scr: BACTERIA_SCR, win: [402, 451], tag: P.bacTag, ink: P.bacInk, rim: P.labelBg, icon: "bac", hard: thoughtRect },
  // (architect) "BETTER THAN / A SHARK": stacked on two lines, its NOSE + DIAL stickers INSIDE the tag beside "A SHARK" (nothing overhangs
  // the right edge), <= 0.86 of the frame at the pop peak; it keeps off the faces, the captions and the comparison's nose / shark / dials
  // (ov_thought cmpRects: it may cover the bubble's empty lower part when the framing leaves no room below the faces); the bubble's tail
  // dots shrink away under it (ov_thought)
  { key: "shark", text: "BETTER THAN\nA SHARK", scr: SHARK_SCR, win: [628, 689], tag: P.sharkTag, ink: P.sharkInk, rim: P.labelBg, inner: ["nose", "dial"], minSx: 0.77, padx: 0.15, pady: 0.2, line: 1.17, hard: () => cmpRects(), soft: thoughtRect },
];
const PADX = 0.3, PADY = 0.32, LINE = 1.32;
/** the icon sticker: radius SR x cap, its centre SI x its radius in from the tag's top-right corner (so it overhangs by (1 - SI) x radius) */
const SR = 0.64, SI = 0.38, SPAD = 0.75;
/** the "ON" pill: height PH x cap, its centre PD x its height below the tag's bottom edge */
const PH = 1.42, PD = 0.42;
/** the frame-width budget of a tag at the PEAK of its pop (tag + stickers + ink) */
const BUDGET = 0.855 * OW;

type Geo = { cap: number; sx: number; tw: number; bw: number; bh: number; sr: number; ph: number; pw: number; ovR: number; ovT: number; ovB: number; hw: number; hh: number; ir: number; ix: number; padx: number; line: number };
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
  if (w0 * sx > room(cap) + 1) console.warn("ov labels (rainsmell): too wide for the 0.86 budget:", S.key);
  const sr = sr0(cap), bw = tw + 2 * padx * cap + sr * SPAD, bh = cap * (1 + line * (lines.length - 1)) + 2 * pady * cap;
  // the INNER stickers: centred in the room either side of the shortest line
  const shortest = lines.reduce((a, b) => (textW(b, 1) < textW(a, 1) ? b : a)), ls = textW(shortest, fsForCap(cap)) * sx;
  const side = bw / 2 - INK_W / 2 - ls / 2, ir = S.inner ? Math.min(0.62 * cap, side / 2 - 8) : 0, ix = ls / 2 + side / 2 - 2;
  const ph = S.pill ? PH * cap : 0, pw = S.pill ? textW(S.pill, fsForCap(cap)) + 0.95 * cap : 0;
  const ovR = sr * (1 - SI), ovT = sr * 0.9, ovB = S.pill ? ph * (0.5 + PD) : 0;
  // the bbox half sizes; the TAG's centre sits (-ovR / 2, (ovT - ovB) / 2) from the bbox centre
  return { cap, sx, tw, bw, bh, sr, ph, pw, ovR, ovT, ovB, hw: (bw + ovR) / 2 + INK_W, hh: (bh + ovT + ovB) / 2 + INK_W, ir, ix, padx, line };
};
const layCalc = (S: Spec) => {
  const faces = facesOver(S.win[0], S.win[1]);
  const hook: Rect[] = S.win[0] < HOOK_OUT ? [{ x0: 0, x1: OW, y0: 0, y1: HOOK_BOTTOM * OH + 12 }] : [];
  // hard: the faces, the captions, the hook, THE SUN DISC (while it is up), the thought bubble (shot 3); soft: the bodies (torso, hands,
  // feet: kept clear when the framing allows, never at the cost of a face)
  // a label never lands on an EARLIER label whose window overlaps its own ("SNIFF" pops while "STORM!" may still be leaving)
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
/** a label's settled screen box (tag + stickers + ink), or null (ov_thought: the shark label over its bubble / tail) */
export const labelRect = (key: string): Rect | null => {
  const S = SPECS.find((q) => q.key === key);
  if (!S) return null;
  const v = layOf(S), cx = v.x + v.G.ovR / 2, cy = v.y - (v.G.ovT - v.G.ovB) / 2;
  return { x0: cx - v.G.hw, x1: cx + v.G.hw, y0: cy - v.G.hh, y1: cy + v.G.hh };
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
      {icon === "storm" ? (
        <g stroke={ink} strokeWidth={sw} strokeLinejoin="round">
          {[[-0.28, 0.08, 0.3], [0.06, -0.12, 0.36], [0.34, 0.1, 0.26]].map(([x, y, rr], i) => <circle key={i} cx={x * r} cy={y * r} r={rr * r} fill={P.stormMid} />)}
          <ellipse cx={-r * 0.08} cy={-r * 0.28} rx={r * 0.2} ry={r * 0.08} fill={P.stormGold} stroke="none" />
          {[-0.22, 0.04, 0.3].map((x, i) => <circle key={i} cx={x * r} cy={r * 0.56} r={r * 0.07} fill={P.rain} />)}
        </g>
      ) : null}
      {icon === "nose" ? (
        // (QA fix B3) a cute SIDE-PROFILE head (facing right) with a round red ball nose + golden scent puffs flowing into it (no nostrils)
        <g>
          <circle cx={-r * 0.2} cy={r * 0.1} r={r * 0.42 + sw} fill={ink} />
          <circle cx={r * 0.24} cy={r * 0.06} r={r * 0.15 + sw} fill={ink} />
          <circle cx={-r * 0.2} cy={r * 0.1} r={r * 0.42} fill="#ffe2c8" />
          <path d={`M${-r * 0.62} ${r * 0.14} A${r * 0.42} ${r * 0.42} 0 0 1 ${r * 0.06} ${-r * 0.26} Q${-r * 0.2} ${-r * 0.16} ${-r * 0.62} ${r * 0.14} Z`} fill="#6a3a1e" />
          <path d={`M${-r * 0.02} ${-r * 0.02} Q${r * 0.06} ${-r * 0.08} ${r * 0.12} ${-r * 0.02}`} fill="none" stroke={ink} strokeWidth={sw * 0.7} strokeLinecap="round" />
          <circle cx={r * 0.24} cy={r * 0.06} r={r * 0.15} fill={P.noseBig} />
          <circle cx={r * 0.2} cy={r * 0.01} r={r * 0.05} fill="#ffffff" />
          {[[0.62, -0.3, 0.13], [0.5, -0.12, 0.09]].map(([x, y, rr], i) => <circle key={i} cx={x * r} cy={y * r} r={rr * r} fill={P.scent} stroke={P.scentDk} strokeWidth={sw * 0.6} />)}
        </g>
      ) : null}
      {icon === "sparkle" ? (
        <g stroke={ink} strokeWidth={sw}>
          <circle r={r * 0.34} fill={P.sparkle} />
          <circle cx={-r * 0.1} cy={-r * 0.1} r={r * 0.12} fill="#ffffff" stroke="none" />
          {[[0.46, -0.36, 0.1], [-0.46, 0.34, 0.08], [0.42, 0.42, 0.07]].map(([x, y, rr], i) => <circle key={i} cx={x * r} cy={y * r} r={rr * r} fill={P.knowTag} />)}
        </g>
      ) : null}
      {icon === "drop" ? (
        <g stroke={ink} strokeWidth={sw}>
          <path d={`M0 ${-r * 0.5} C${r * 0.3} ${-r * 0.1} ${r * 0.36} ${r * 0.08} ${r * 0.36} ${r * 0.18} A${r * 0.36} ${r * 0.36} 0 0 1 ${-r * 0.36} ${r * 0.18} C${-r * 0.36} ${r * 0.08} ${-r * 0.3} ${-r * 0.1} 0 ${-r * 0.5} Z`} fill={P.dropIcon} />
          <ellipse cx={-r * 0.12} cy={r * 0.1} rx={r * 0.08} ry={r * 0.12} fill="#ffffff" stroke="none" />
          <circle r={r * 0.72} fill="none" stroke={P.notTag} strokeWidth={sw * 1.3} />
        </g>
      ) : null}
      {icon === "bac" ? (
        <g stroke={ink} strokeWidth={sw}>
          <ellipse rx={r * 0.56} ry={r * 0.44} fill={P.bac} />
          <ellipse cx={-r * 0.18} cy={-r * 0.2} rx={r * 0.16} ry={r * 0.08} fill={P.bacHi} stroke="none" />
          <circle cx={-r * 0.18} cy={-r * 0.02} r={r * 0.07} fill={ink} stroke="none" />
          <circle cx={r * 0.18} cy={-r * 0.02} r={r * 0.07} fill={ink} stroke="none" />
          <path d={`M${-r * 0.16} ${r * 0.16} Q0 ${r * 0.3} ${r * 0.16} ${r * 0.16}`} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      {icon === "dial" ? (
        <g stroke={ink} strokeWidth={sw} strokeLinejoin="round">
          <circle r={r * 0.6} fill={P.dialFace} />
          <path d={`M${-r * 0.42} ${r * 0.12} A${r * 0.44} ${r * 0.44} 0 0 1 ${r * 0.42} ${r * 0.12}`} fill="none" stroke={P.dialC} strokeWidth={sw * 1.4} strokeLinecap="round" />
          <path d={`M0 ${r * 0.12} L${r * 0.3} ${-r * 0.2}`} fill="none" strokeWidth={sw * 1.6} strokeLinecap="round" />
          <circle cx={0} cy={r * 0.12} r={r * 0.1} fill={P.pointer} stroke="none" />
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
      {S.inner ? S.inner.map((ic, i) => {
        // the inner stickers ride the SHORTEST line (the last one) on either side
        const ly = (S.text.split("\n").length - 1) / 2 * G.line * cap;
        return <g key={ic} transform={`translate(${(i ? 1 : -1) * G.ix} ${ly}) rotate(${i ? 8 : -8})`}><Sticker icon={ic} r={G.ir} flat /></g>;
      }) : null}
    </g>
  );
};

/** a label that lands ON THE ZOOM BUBBLE (the shark label when the framing leaves no room below the faces) is drawn by ov_thought ABOVE
 *  the bubble (Rainsmell.tsx layers the bubble over the labels), never under it */
const ON_TOP = new Map<string, boolean>();
export const labelOnBubble = (key: string) => {
  let v = ON_TOP.get(key);
  if (v === undefined) { const r = key === "shark" ? labelRect(key) : null, b = thoughtRects()[0]; v = !!r && !!b && hits(r, b, 0); ON_TOP.set(key, v); }
  return v;
};
/** ov_thought draws this ABOVE the bubble (labelOnBubble) */
export const LabelOnBubble: React.FC<{ id: string }> = ({ id }) => {
  const f = useCurrentFrame(), S = SPECS.find((q) => q.key === id), k = ((labelsAt(f / FPS) as Record<string, number>)[id] ?? 0);
  if (!S || k <= 0.001 || !labelOnBubble(id)) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}><Tag S={S} k={k} /></svg>
    </AbsoluteFill>
  );
};
export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS) as Record<string, number>;
  if (SPECS.every((S) => (L[S.key] ?? 0) <= 0.001 || labelOnBubble(S.key))) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {SPECS.map((S) => (labelOnBubble(S.key) ? null : <Tag key={S.key} S={S} k={L[S.key] ?? 0} />))}
      </svg>
    </AbsoluteFill>
  );
};
