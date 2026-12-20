// OWNER: agent b (overlays). THE LABELS of "Tongue" (the 2D overlay layer; Tongue.tsx draws it above the 3D shot): bold chunky NAME-TAG
// labels (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no motion) ON
// its key word and placed ONCE per hold clear of every face (ov_kit solve + facesOver), the caption band and the hook band:
//   "2 SYLLABLES" (SYLL_SCR; ON "syllables" 148, held to 172) orange + a two-round-dots sticker
//   "GONE!"       (GONE_SCR; ON "gone" 186, held to 210) violet + a round puff-cloud sticker
//   "SCRUNCH"     (SCRUNCH_SCR; from 222, ON "scrunches" 233, held to 252) yellow + a squeezed-arcs sticker
//   "NOTHING"     (NOTHING_SCR; from 311, ON "Nothing" 316, held to 334) white + an empty DASHED ring sticker
//   "MEANING"     (MEANING_SCR; ON "meaning" 435, held to 456) blue + a round four-hole BUTTON sticker; BELOW (THE THOUGHT BUBBLE is up top)
//   "NO SOUND"    (NOSOUND_SCR; ON "sound" 481, held to 500) red + an EMPTY speech-dots balloon sticker
//   "GIVE UP"     (GIVEUP_SCR; ON "give" 532, held to 550) cream + a round SLEEPY FACE sticker (QA B8: no flag, no pole)
//   "POP!"        (POP_SCR; ON "pops" 558, held to 578) yellow + a round-pointed starburst sticker
// (THE "B _ _" GLOW BUBBLE, the syllable dots + "BUTTON!" = ov_word.tsx.)
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / the hook band / the watermark corner;
// exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges; tag + sticker <= 0.86 of the frame width.
// Icons are DRAWN (svg paths), never an emoji font.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, ovOp, TG_PAL, SYLL_SCR, GONE_SCR, SCRUNCH_SCR, NOTHING_SCR, MEANING_SCR, NOSOUND_SCR, GIVEUP_SCR, POP_SCR, FPS, HOOK_OUT, HOOK_BOTTOM,
} from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, bodiesOver, CAP_BAND, Rect } from "./ov_kit";
import { thoughtRects } from "./ov_thought";
import { goneRect, letterRect } from "./ov_word";

const P = TG_PAL;
const INK_W = 11;
type Icon = "dots" | "puff" | "squeeze" | "ring" | "button" | "balloon" | "sleepy" | "burst";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  hard?: () => Rect[];
  /** the icon drawn INLINE after the first line (a stacked tag too wide for a corner sticker) */
  inline?: boolean;
};
/** THE THOUGHT BUBBLE (shot 3, ov_thought's own solved layout): a HARD obstacle (a label never covers the bubble) */
const thoughtRect = (): Rect[] => thoughtRects();
const SPECS: Spec[] = [
  // (QA: "2 SYLLABLES" is ~1.2 x the width budget at the 6 % cap on one line: stacked "2" + the two-dots icon / "SYLLABLES")
  { key: "syll", text: "2\nSYLLABLES", scr: SYLL_SCR, win: [142, 177], tag: P.syllTag, ink: P.syllInk, rim: P.labelBg, icon: "dots", inline: true, hard: () => [letterRect(142, 177)] },
  { key: "gone", text: "GONE!", scr: GONE_SCR, win: [186, 215], tag: P.goneTag, ink: P.goneInk, rim: P.labelBg, icon: "puff", hard: () => [goneRect()] },
  { key: "scrunch", text: "SCRUNCH", scr: SCRUNCH_SCR, win: [222, 257], tag: P.scrunchTag, ink: P.scrunchInk, rim: P.labelBg, icon: "squeeze" },
  { key: "nothing", text: "NOTHING", scr: NOTHING_SCR, win: [311, 339], tag: P.nothingTag, ink: P.nothingInk, rim: P.labelRim, icon: "ring" },
  { key: "meaning", text: "MEANING", scr: MEANING_SCR, win: [435, 461], tag: P.meaningTag, ink: P.meaningInk, rim: P.labelBg, icon: "button", hard: thoughtRect },
  { key: "nosound", text: "NO SOUND", scr: NOSOUND_SCR, win: [481, 505], tag: P.nosoundTag, ink: P.nosoundInk, rim: P.labelBg, icon: "balloon", hard: thoughtRect },
  { key: "giveup", text: "GIVE UP", scr: GIVEUP_SCR, win: [532, 555], tag: P.giveupTag, ink: P.giveupInk, rim: P.labelRim, icon: "sleepy", hard: thoughtRect },
  { key: "pop", text: "POP!", scr: POP_SCR, win: [558, 583], tag: P.popTag, ink: P.popInk, rim: P.labelBg, icon: "burst" },
];
const PADX = 0.3, PADY = 0.32, LINE = 1.32;
/** the inline icon: radius IR x cap, gap IG x cap before it */
const IR = 0.5, IG = 0.25;
/** the icon sticker: radius SR x cap, its centre SI x its radius in from the tag's top-right corner (so it overhangs by (1 - SI) x radius) */
const SR = 0.56, SI = 0.35, SPAD = 0.75;
/** the "ON" pill: height PH x cap, its centre PD x its height below the tag's bottom edge */
const PH = 1.42, PD = 0.42;

type Geo = { cap: number; sx: number; tw: number; bw: number; bh: number; sr: number; ph: number; pw: number; ovR: number; ovT: number; ovB: number; hw: number; hh: number };
const geoAt = (S: Spec, wish: number): Geo => {
  const sr0 = (c: number) => (S.icon && !S.inline ? SR * c : 0);
  // (QA B5 / B6) every tag + its sticker (and their overshoot) stays inside ~0.86 of the frame width
  const room = (c: number) => Math.min(OW - 2 * OM, 0.84 * OW) - 2 * PADX * c - 2 * INK_W - sr0(c) * (1 - SI) - sr0(c) * SPAD;
  // (QA B6) a tag may stack its words on lines ("\n"): every line at the same cap + squeeze, centred
  const lines = S.text.split("\n"), longest = lines.reduce((a, b) => (textW(b, 1) > textW(a, 1) ? b : a));
  let cap = wish;
  while (cap > MIN_CAP + 1.5 && textW(longest, fsForCap(cap)) * MIN_SX > room(cap)) cap -= 1;
  const fit0 = fitLine(longest, cap, room(cap));
  // an inline icon (radius IR x cap) after line 0: that line may not be wider than the room either
  const inl = S.inline && S.icon ? (2 * IR + IG) * cap : 0, w0 = textW(lines[0], fsForCap(cap)) * fit0.sx + inl;
  const fit = { sx: fit0.sx, w: Math.max(fit0.w, w0) };
  const sr = sr0(cap), bw = fit.w + 2 * PADX * cap + sr * SPAD, bh = cap * (1 + LINE * (lines.length - 1)) + 2 * PADY * cap;
  const ph = S.pill ? PH * cap : 0, pw = S.pill ? textW(S.pill, fsForCap(cap)) + 0.95 * cap : 0;
  const ovR = sr * (1 - SI), ovT = sr * 0.9, ovB = S.pill ? ph * (0.5 + PD) : 0;
  // the bbox half sizes; the TAG's centre sits (-ovR / 2, (ovT - ovB) / 2) from the bbox centre
  return { cap, sx: fit.sx, tw: fit.w, bw, bh, sr, ph, pw, ovR, ovT, ovB, hw: (bw + ovR) / 2 + INK_W, hh: (bh + ovT + ovB) / 2 + INK_W };
};
const layCalc = (S: Spec) => {
  const faces = facesOver(S.win[0], S.win[1]);
  const hook: Rect[] = S.win[0] < HOOK_OUT ? [{ x0: 0, x1: OW, y0: 0, y1: HOOK_BOTTOM * OH + 12 }] : [];
  // hard: the faces, the captions, the hook, the thought bubble (shot 3); soft: the bodies (torso, hands, feet: kept clear when the framing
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
      {icon === "dots" ? <g>{[-1, 1].map((sd) => <circle key={sd} cx={sd * r * 0.3} cy={0} r={r * 0.22} fill={P.syllDot} stroke={ink} strokeWidth={sw * 0.7} />)}</g> : null}
      {icon === "puff" ? <g fill={P.puff} stroke={ink} strokeWidth={sw * 0.7}>{[[-0.28, 0.1, 0.28], [0.28, 0.1, 0.28], [0, -0.14, 0.34]].map(([x, y, q], i) => <circle key={i} cx={x * r} cy={y * r} r={q * r} />)}</g> : null}
      {icon === "squeeze" ? (
        <g fill="none" stroke={ink} strokeWidth={r * 0.14} strokeLinecap="round">
          <path d={`M${-r * 0.5} ${-r * 0.05} Q${-r * 0.3} ${-r * 0.3} ${-r * 0.1} ${-r * 0.05}`} />
          <path d={`M${r * 0.1} ${-r * 0.05} Q${r * 0.3} ${-r * 0.3} ${r * 0.5} ${-r * 0.05}`} />
          <path d={`M${-r * 0.3} ${r * 0.35} Q0 ${r * 0.22} ${r * 0.3} ${r * 0.35}`} />
        </g>
      ) : null}
      {icon === "ring" ? <circle r={r * 0.52} fill="none" stroke={ink} strokeWidth={r * 0.14} strokeDasharray={`${r * 0.28} ${r * 0.2}`} strokeLinecap="round" /> : null}
      {icon === "button" ? (
        <g>
          <circle r={r * 0.55} fill={P.buttonIcon} stroke={ink} strokeWidth={sw * 0.8} />
          <circle r={r * 0.4} fill="none" stroke={P.buttonDk} strokeWidth={r * 0.06} />
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => <circle key={i} cx={x * r * 0.13} cy={y * r * 0.13} r={r * 0.08} fill={ink} />)}
        </g>
      ) : null}
      {icon === "balloon" ? (
        <g>
          <path d={`M${-r * 0.55} ${-r * 0.1} A${r * 0.55} ${r * 0.42} 0 1 1 ${-r * 0.1} ${r * 0.3} L${-r * 0.42} ${r * 0.5} L${-r * 0.36} ${r * 0.18} A${r * 0.55} ${r * 0.42} 0 0 1 ${-r * 0.55} ${-r * 0.1} Z`} fill={P.balloon} stroke={ink} strokeWidth={sw * 0.7} strokeLinejoin="round" />
          {[-1, 0, 1].map((i) => <circle key={i} cx={i * r * 0.2} cy={-r * 0.1} r={r * 0.06} fill="none" stroke={P.blank} strokeWidth={r * 0.04} />)}
        </g>
      ) : null}
      {icon === "sleepy" ? (
        <g>
          {/* (QA B8) a round SLEEPY FACE: a soft yellow disc, two droopy closed arcs, a small sighing round mouth, a rosy cheek pair (no pole, no flag) */}
          <circle r={r * 0.62} fill="#ffd86a" stroke={ink} strokeWidth={sw * 0.8} />
          {[-1, 1].map((sd) => <path key={sd} d={`M${sd * r * 0.3 - r * 0.13} ${-r * 0.06} Q${sd * r * 0.3} ${r * 0.06} ${sd * r * 0.3 + r * 0.13} ${-r * 0.06}`} fill="none" stroke={ink} strokeWidth={r * 0.09} strokeLinecap="round" />)}
          <ellipse cx={0} cy={r * 0.28} rx={r * 0.09} ry={r * 0.07} fill={ink} />
          {[-1, 1].map((sd) => <ellipse key={"c" + sd} cx={sd * r * 0.4} cy={r * 0.16} rx={r * 0.1} ry={r * 0.06} fill="#ff8a9a" opacity={0.7} />)}
        </g>
      ) : null}
      {icon === "burst" ? (
        <g>
          {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * r * 0.42} cy={Math.sin(a) * r * 0.42} r={r * 0.16} fill={P.wordBg} stroke={ink} strokeWidth={sw * 0.6} />; })}
          <circle r={r * 0.34} fill={P.wordBg} stroke={ink} strokeWidth={sw * 0.7} />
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
  // (QA A5) the PEAK of the pop is budgeted too: (tag + sticker + rim) x scale <= 0.85 of the frame width at every frame (the overshoot is
  // capped for a wide tag; a narrow one keeps its full bounce), and never closer than 7 % to an edge
  const sc = snap(Math.min(k, Math.max(1, Math.min(Math.min(xc - 0.07 * OW, 0.93 * OW - xc) / half, (0.85 * OW) / (2 * half)))));
  return (
    <g transform={`translate(${L.x} ${L.y}) scale(${sc})`} opacity={ovOp(k)}>
      <rect x={x0 + 9} y={y0 + 13} width={bw} height={bh} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={x0} y={y0} width={bw} height={bh} rx={rx} fill={S.tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <rect x={x0 + 15} y={y0 + 15} width={bw - 30} height={bh - 30} rx={rx * 0.75} fill="none" stroke={S.rim} strokeWidth={6} opacity={0.85} />
      {S.text.split("\n").map((ln, i, A) => {
        const inl = S.inline && S.icon && i === 0 ? (2 * IR + IG) * cap : 0, lw = textW(ln, fsForCap(cap)) * G.sx, x0 = -(lw + inl) / 2 - (sr * SPAD) / 2, y = (i - (A.length - 1) / 2) * LINE * cap;
        return (
          <g key={i}>
            <Word s={ln} x={x0} y={y} cap={cap} fill={S.ink} sx={G.sx} />
            {inl ? <g transform={`translate(${x0 + lw + (IG + IR) * cap} ${y}) scale(${IR / SR})`}><Sticker icon={S.icon!} r={SR * cap} /></g> : null}
          </g>
        );
      })}
      {S.icon && !S.inline ? <g transform={`translate(${bw / 2 - SI * sr} ${-bh / 2 + 0.1 * sr})`}><Sticker icon={S.icon} r={sr} /></g> : null}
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
