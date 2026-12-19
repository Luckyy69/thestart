// OWNER: agent b (overlays). THE LABELS of "Lemon" (the 2D overlay layer; Lemon.tsx draws it above the 3D shot): bold chunky NAME-TAG labels
// (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no motion) ON its key
// word and placed ONCE per hold clear of every face (ov_kit solve + facesOver), the caption band and the hook band:
//   "LEMON"            (LEMON_SCR; labelsAt.lemon: from 60 (the camera lands), SETTLED ON "lemon" 65, held to 84) a sunny yellow tag with a
//                      tiny DRAWN lemon icon (round-oval, ink outline, a leaf), BELOW the lemon (the hook text is still up top until 72)
//   "CUT"              (CUT_SCR; labelsAt.cut: ON "Cut" 90, held to 110) white with red ink, a little curved swoosh mark (never a knife)
//   "SOUR!"            (SOUR_SCR; labelsAt.sour: from 141, ON "sour" 149, held to 176) an acid-lime tag that SHIVERS with BEAN's shiver ONLY
//                      after it is settled (a +-2 px jitter from 151: never on the key-word frame), above his hair
//   "SPIT GLANDS: ON"  (GLANDS_SCR; labelsAt.glands: ON "glands" 233, held to 266) a blue tag + a round WATER-DROP icon (drawn: a round
//                      teardrop, never a stream); the "ON" sits in its own round PILL that is dim grey until "on," 259 (labelsAt.glandsOn)
//                      and then LIGHTS bright green with a small round flash; above THE INSIDE BUBBLE (never over it, never over a face)
//   "NO LEMON"         (NOLEMON_SCR; labelsAt.noLemon: from 399, ON "no" 406, held to 424) a hot-pink tag, a little crossed-out lemon icon (a
//                      round lemon with a round "no" ring)
//   "JUST A WORD"      (JUSTWORD_SCR; labelsAt.justWord: ON "word" 439, held to 457) a cream tag, BELOW BEAN's chest (THE THOUGHT BUBBLE is
//                      up top)
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / a mouth / the hook band / the watermark
// corner; exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges.
// BUILT (agent b): drawn icon STICKERS on the tags' top-right corners (a lemon, a round swoosh arc, a water drop, a crossed lemon: never a
// knife, never an emoji font), "SPIT GLANDS:" on ONE line + the "ON" PILL hanging off the tag's bottom edge (dim until 259, then bright green +
// a round flash ring), the SOUR! shiver (only after it is settled), and a face-safe CAP FALLBACK: each tag takes the biggest cap (>= MIN_CAP)
// that has a fully clear spot near its SCR point (faces + the caption band + the hook band hard; the lemon / the inside bubble soft).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, sourAt, ovOp, LM_PAL, LEMON_SCR, CUT_SCR, SOUR_SCR, GLANDS_SCR, NOLEMON_SCR, JUSTWORD_SCR, FPS, HOOK_OUT, HOOK_BOTTOM, insidePt,
  INSIDE_R, cycSin, SHIVER_MULT, shotAt,
} from "./story";
import { lemonScr } from "./cast";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, CAP_BAND, Rect, worldRect } from "./ov_kit";

const P = LM_PAL;
const INK_W = 11;
type Icon = "lemon" | "swoosh" | "drop" | "nolemon";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  shiver?: boolean; soft?: () => Rect[];
};
/** THE LEMON's screen box over a window (cast lemonScr; halves spread to both palms, so the box is wide): a SOFT obstacle */
const lemonRects = (a: number, b: number): Rect[] => {
  const id = shotAt(a).id;
  let R: Rect | null = null;
  for (let f = a; f <= b; f += 3) {
    const [x0, y0, r0] = lemonScr(id, f / FPS), x = x0 * 0.75, y = y0 * 0.75, r = r0 * 0.75;
    if (!isFinite(x + y + r) || r <= 0 || r > OW) continue;
    const q = { x0: x - r * 2.8, x1: x + r * 2.8, y0: y - r * 1.7, y1: y + r * 1.7 };
    R = R ? { x0: Math.min(R.x0, q.x0), x1: Math.max(R.x1, q.x1), y0: Math.min(R.y0, q.y0), y1: Math.max(R.y1, q.y1) } : q;
  }
  return R ? [R] : [];
};
const SPECS: Spec[] = [
  { key: "lemon", text: "LEMON", scr: LEMON_SCR, win: [60, 89], tag: P.lmTag, ink: P.lmInk, rim: P.labelBg, icon: "lemon" },
  { key: "cut", text: "CUT", scr: CUT_SCR, win: [84, 115], tag: P.cutTag, ink: P.cutInk, rim: P.cutInk, icon: "swoosh" },
  { key: "sour", text: "SOUR!", scr: SOUR_SCR, win: [141, 181], tag: P.sourTag, ink: P.sourInk, rim: P.labelBg, shiver: true, soft: () => lemonRects(141, 181) },
  { key: "glands", text: "SPIT\nGLANDS:", pill: "ON", scr: GLANDS_SCR, win: [227, 271], tag: P.glTag, ink: P.glInk, rim: P.labelBg, icon: "drop", soft: () => worldRect(insidePt(), INSIDE_R, 227, 271) },
  { key: "noLemon", text: "NO LEMON", scr: NOLEMON_SCR, win: [399, 429], tag: P.noTag, ink: P.noInk, rim: P.labelBg, icon: "nolemon" },
  { key: "justWord", text: "JUST A WORD", scr: JUSTWORD_SCR, win: [433, 462], tag: P.jwTag, ink: P.jwInk, rim: P.labelRim },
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
  // hard: every face over the label's whole window, the caption band, the hook band while it is up; soft: the prop the beat is about
  const faces = facesOver(S.win[0], S.win[1]);
  const hook: Rect[] = S.win[0] < HOOK_OUT ? [{ x0: 0, x1: OW, y0: 0, y1: HOOK_BOTTOM * OH + 12 }] : [];
  const hard = [...faces, CAP_BAND, ...hook], soft = S.soft ? S.soft() : [];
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
  const p = solve(S.key, cx, cy, G.hw, G.hh, hard, { up: 0.9, w: [...faces.map(() => 40), 1, ...hook.map(() => 8)] });
  return { G, x: p.x - G.ovR / 2, y: p.y + (G.ovT - G.ovB) / 2 };
};
const LAY = new Map<string, ReturnType<typeof layCalc>>();
/** (QA B6) the tag + sticker box never leaves the middle 0.86 of the frame width */
const layOf = (S: Spec) => {
  let v = LAY.get(S.key);
  if (!v) { v = layCalc(S); const hw = v.G.hw, xc = Math.max(0.07 * OW + hw, Math.min(0.93 * OW - hw, v.x + v.G.ovR / 2)); v = { ...v, x: xc - v.G.ovR / 2 }; LAY.set(S.key, v); }
  return v;
};

/** a drawn lemon (centre 0, 0; half length s): a round-oval with two soft tip nubs, an ink outline, a shine, a little leaf */
export const LemonGlyph: React.FC<{ s: number; ink?: string }> = ({ s, ink = P.labelInk }) => {
  const sw = Math.max(3, s * 0.12);
  return (
    <g transform="rotate(-18)">
      <path d={`M${s * 0.05} ${-s * 0.6} Q${s * 0.5} ${-s * 1.08} ${s * 0.78} ${-s * 0.74} Q${s * 0.42} ${-s * 0.5} ${s * 0.05} ${-s * 0.6} Z`} fill={P.leaf} stroke={ink} strokeWidth={sw * 0.8} strokeLinejoin="round" />
      <path d={`M${-s} 0 Q${-s * 0.9} ${-s * 0.66} 0 ${-s * 0.66} Q${s * 0.9} ${-s * 0.66} ${s} 0 Q${s * 0.9} ${s * 0.66} 0 ${s * 0.66} Q${-s * 0.9} ${s * 0.66} ${-s} 0 Z`} fill={P.lemon} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
      <path d={`M${s * 0.2} ${s * 0.6} Q${s * 0.75} ${s * 0.5} ${s * 0.9} ${s * 0.08}`} fill="none" stroke={P.lemonDk} strokeWidth={sw * 0.7} strokeLinecap="round" opacity={0.7} />
      <ellipse cx={-s * 0.36} cy={-s * 0.26} rx={s * 0.3} ry={s * 0.13} fill={P.lemonHi} transform={`rotate(-12 ${-s * 0.36} ${-s * 0.26})`} />
    </g>
  );
};
/** the round sticker disc behind an icon (radius r) + the icon itself */
const Sticker: React.FC<{ icon: Icon; r: number }> = ({ icon, r }) => {
  const bg = icon === "swoosh" ? P.cutInk : P.labelBg;
  return (
    <g transform="rotate(12)">
      <circle cx={7} cy={10} r={r} fill={P.labelInk} opacity={0.3} />
      <circle r={r} fill={bg} stroke={P.labelInk} strokeWidth={INK_W * 0.85} />
      {icon === "lemon" ? <LemonGlyph s={r * 0.66} /> : null}
      {icon === "swoosh" ? (
        <g>
          <path d={`M${-r * 0.62} ${r * 0.42} A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.62} ${-r * 0.46} A${r * 1.05} ${r * 1.05} 0 0 0 ${-r * 0.62} ${r * 0.42} Z`} fill="#ffffff" stroke="#ffffff" strokeWidth={r * 0.06} strokeLinejoin="round" />
          <circle cx={r * 0.2} cy={r * 0.3} r={r * 0.12} fill={P.lemon} stroke="#ffffff" strokeWidth={r * 0.04} />
          <circle cx={r * 0.48} cy={r * 0.1} r={r * 0.08} fill={P.lemon} stroke="#ffffff" strokeWidth={r * 0.04} />
        </g>
      ) : null}
      {icon === "drop" ? (
        <g>
          <path d={`M0 ${-r * 0.66} C${r * 0.18} ${-r * 0.36} ${r * 0.48} ${-r * 0.06} ${r * 0.48} ${r * 0.2} A${r * 0.48} ${r * 0.48} 0 0 1 ${-r * 0.48} ${r * 0.2} C${-r * 0.48} ${-r * 0.06} ${-r * 0.18} ${-r * 0.36} 0 ${-r * 0.66} Z`} fill={P.drop} stroke={P.labelInk} strokeWidth={INK_W * 0.6} strokeLinejoin="round" />
          <ellipse cx={-r * 0.18} cy={r * 0.12} rx={r * 0.1} ry={r * 0.17} fill={P.dropHi} opacity={0.9} />
        </g>
      ) : null}
      {icon === "nolemon" ? (
        <g>
          <LemonGlyph s={r * 0.5} />
          <circle r={r * 0.72} fill="none" stroke={P.crossRed} strokeWidth={r * 0.16} />
          <path d={`M${-r * 0.5} ${r * 0.5} L${r * 0.5} ${-r * 0.5}`} stroke={P.crossRed} strokeWidth={r * 0.16} strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixHex = (a: string, b: string, u: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, u)))).join(",")})`;
};

const Tag: React.FC<{ S: Spec; k: number; f: number; on: number }> = ({ S, k, f, on }) => {
  if (k <= 0.001) return null;
  const L = layOf(S), G = L.G, { cap, bw, bh, sr, ph, pw } = G;
  const x0 = -bw / 2, y0 = -bh / 2, rx = Math.min(bh / 2, 0.62 * cap);
  // the SOUR! shiver: only once SETTLED (k exactly 1) and after the key word (from 151): +-2 px, loop-safe (cycSin)
  const sh = S.shiver && k === 1 && f >= 151 ? sourAt(f / FPS).shiver : 0;
  const jx = 2 * sh * cycSin(f, SHIVER_MULT), jy = 1.5 * sh * cycSin(f, SHIVER_MULT, 0.25);
  // (QA B5) the overshoot never pushes the tag (+ sticker) past 4 % from either edge; (QA B4) the exit fades (ovOp): never a speck
  const xc = L.x + G.ovR / 2, half = (bw + G.ovR) / 2 + INK_W;
  const sc = snap(Math.min(k, Math.max(1, Math.min(xc - 0.04 * OW, 0.96 * OW - xc) / half)));
  const pc = mixHex(P.onOff, P.onOn, on), pt = mixHex("#c4ccd4", "#ffffff", on), ring = f >= 259 && f < 268 && on > 0.99 ? (f - 259) / 9 : -1;
  return (
    <g transform={`translate(${L.x + jx} ${L.y + jy}) scale(${sc})`} opacity={ovOp(k)}>
      <rect x={x0 + 9} y={y0 + 13} width={bw} height={bh} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={x0} y={y0} width={bw} height={bh} rx={rx} fill={S.tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <rect x={x0 + 15} y={y0 + 15} width={bw - 30} height={bh - 30} rx={rx * 0.75} fill="none" stroke={S.rim} strokeWidth={6} opacity={0.85} />
      {S.text.split("\n").map((ln, i, A) => { const lw = textW(ln, fsForCap(cap)) * G.sx; return <Word key={i} s={ln} x={-lw / 2 - (sr * SPAD) / 2} y={(i - (A.length - 1) / 2) * LINE * cap} cap={cap} fill={S.ink} sx={G.sx} />; })}
      {S.pill ? (
        <g transform={`translate(0 ${bh / 2 + PD * ph})`}>
          {on > 0.01 ? <circle r={ph * 0.95} fill={P.onOn} opacity={0.28 * on} /> : null}
          {ring >= 0 ? <circle r={ph * (0.6 + 0.9 * ring)} fill="none" stroke={P.onOn} strokeWidth={10 * (1 - ring)} opacity={1 - ring} /> : null}
          <rect x={-pw / 2 + 8} y={-ph / 2 + 12} width={pw} height={ph} rx={ph / 2} fill={P.labelInk} opacity={0.3} />
          <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} rx={ph / 2} fill={pc} stroke={P.labelInk} strokeWidth={INK_W} />
          <ellipse cx={-pw * 0.22} cy={-ph * 0.26} rx={pw * 0.16} ry={ph * 0.08} fill="#ffffff" opacity={0.25 + 0.45 * on} />
          <Word s={S.pill} x={-textW(S.pill, fsForCap(cap)) / 2} y={0} cap={cap} fill={pt} />
        </g>
      ) : null}
      {S.icon ? <g transform={`translate(${bw / 2 - SI * sr} ${-bh / 2 + 0.1 * sr})`}><Sticker icon={S.icon} r={sr} /></g> : null}
    </g>
  );
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS);
  const ks: Record<string, number> = { lemon: L.lemon, cut: L.cut, sour: L.sour, glands: L.glands, noLemon: L.noLemon, justWord: L.justWord };
  if (Object.values(ks).every((k) => k <= 0.001)) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {SPECS.map((S) => <Tag key={S.key} S={S} k={ks[S.key]} f={f} on={L.glandsOn} />)}
      </svg>
    </AbsoluteFill>
  );
};
