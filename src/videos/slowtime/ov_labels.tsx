// OWNER: agent b (overlays). THE LABELS of "Slowtime" (the 2D overlay layer; Slowtime.tsx draws it above the 3D shot): bold chunky
// NAME-TAG labels (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim), each SETTLED (exactly scale 1, no
// motion) ON its key word and placed ONCE per hold clear of every face (BEAN, PAL: ov_kit solve + facesOver), the caption band and the hook band:
//   "SCARY!"           (SCARY_SCR; labelsAt.scary: from 64, ON "scary" 69, held to 96) red + a drawn round SWEAT-DROP sticker
//   "INCOMING!"        (INCOMING_SCR; from 108, ON "flies" 116, held to 148) orange + a drawn round BALL sticker
//   "SLOW MO"          (SLOWMO_SCR; from 172, ON "slow" 195, held to 226) sky blue + a drawn round CLOCK sticker (no numerals: hour dots)
//   "NOBODY!"          (NOBODY_SCR; ON "Nobody" 508, held to 532) lilac + a drawn round blank WATCH sticker; BELOW (THE THOUGHT BUBBLE is up top)
//   "EXTRA\nMEMORIES"  (MEMORIES_SCR; ON "extra" 592, held to 616) teal, STACKED + a drawn round CAMERA sticker (a round lens); BELOW
//   "FEELS\nLONGER"    (LONGER_SCR; ON "longer" 639, held to 656) pink, STACKED + a drawn round PHOTO-STACK sticker; BELOW
// ("100 FT" + "7? 3? 9?" are INSIDE THE THOUGHT BUBBLE: ov_thought's, not these.)
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT; never over a face / the hook band / the watermark corner;
// exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges; tag + sticker <= 0.86 of the frame width.
// Icons are DRAWN (svg paths), never an emoji font.
// Layout: solved ONCE per hold near the wish (faces + captions + hook + THE THOUGHT BUBBLE incl. its rim tags = hard, bodies soft), the
// PEAK-of-pop width budget (tag + sticker + rim x scale <= 0.85 of the frame), overlapping windows never share a spot.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  labelsAt, ovOp, SL_PAL, SCARY_SCR, INCOMING_SCR, SLOWMO_SCR, NOBODY_SCR, MEMORIES_SCR, LONGER_SCR, FPS, HOOK_OUT, HOOK_BOTTOM,
} from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, bodiesOver, CAP_BAND, Rect } from "./ov_kit";
import { thoughtRects } from "./ov_thought";

const P = SL_PAL;
const INK_W = 11;
type Icon = "drop" | "ball" | "clock" | "watch" | "camera" | "photos";
type Spec = {
  key: string; text: string; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; icon?: Icon; pill?: string;
  hard?: () => Rect[];
};
/** THE THOUGHT BUBBLE (shot 3, ov_thought's own solved layout): a HARD obstacle (a label never covers the bubble) */
const thoughtRect = (): Rect[] => thoughtRects();
const SPECS: Spec[] = [
  { key: "scary", text: "SCARY!", scr: SCARY_SCR, win: [60, 101], tag: P.scaryTag, ink: P.scaryInk, rim: P.labelBg, icon: "drop" },
  { key: "incoming", text: "INCOMING!", scr: INCOMING_SCR, win: [104, 153], tag: P.incomingTag, ink: P.incomingInk, rim: P.labelBg, icon: "ball" },
  { key: "slowmo", text: "SLOW MO", scr: SLOWMO_SCR, win: [168, 231], tag: P.slowTag, ink: P.slowInk, rim: P.labelBg, icon: "clock" },
  { key: "nobody", text: "NOBODY!", scr: NOBODY_SCR, win: [502, 537], tag: P.nobodyTag, ink: P.nobodyInk, rim: P.labelBg, icon: "watch", hard: thoughtRect },
  { key: "memories", text: "EXTRA\nMEMORIES", scr: MEMORIES_SCR, win: [586, 621], tag: P.memTag, ink: P.memInk, rim: P.labelBg, icon: "camera", hard: thoughtRect },
  { key: "longer", text: "FEELS\nLONGER", scr: LONGER_SCR, win: [633, 661], tag: P.longerTag, ink: P.longerInk, rim: P.labelBg, icon: "photos", hard: thoughtRect },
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
  // hard: the faces, the captions, the hook, the thought bubble (shot 3); soft: the bodies (torso, hands, feet: kept clear when the framing
  // allows, never at the cost of a face)
  // a label never lands on an EARLIER label whose window overlaps its own ("SLOW MO" pops while "INCOMING!" may still be leaving)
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
/** the round sticker disc behind an icon (radius r) + the drawn icon (filling the disc: it must read at phone size) */
const Sticker: React.FC<{ icon: Icon; r: number }> = ({ icon, r }) => {
  const sw = INK_W * 0.55, ink = P.labelInk;
  return (
    <g transform="rotate(10)">
      <circle cx={7} cy={10} r={r} fill={ink} opacity={0.3} />
      <circle r={r} fill={P.labelBg} stroke={ink} strokeWidth={INK_W * 0.85} />
      {icon === "drop" ? (
        <g stroke={ink} strokeWidth={sw}>
          <path d={`M0 ${-r * 0.6} C${r * 0.36} ${-r * 0.12} ${r * 0.44} ${r * 0.1} ${r * 0.44} ${r * 0.22} A${r * 0.44} ${r * 0.44} 0 0 1 ${-r * 0.44} ${r * 0.22} C${-r * 0.44} ${r * 0.1} ${-r * 0.36} ${-r * 0.12} 0 ${-r * 0.6} Z`} fill={P.sweat} />
          <ellipse cx={-r * 0.14} cy={r * 0.12} rx={r * 0.1} ry={r * 0.14} fill="#ffffff" stroke="none" />
        </g>
      ) : null}
      {icon === "ball" ? (
        <g stroke={ink} strokeWidth={sw}>
          <circle r={r * 0.58} fill={P.ballWhite} />
          <path d={`M${-r * 0.58} 0 A${r * 0.58} ${r * 0.58} 0 0 1 ${r * 0.58} 0 Z`} fill={P.ballRed} />
          <ellipse cx={-r * 0.2} cy={-r * 0.3} rx={r * 0.14} ry={r * 0.07} fill="#ffffff" stroke="none" />
        </g>
      ) : null}
      {icon === "clock" ? (
        <g stroke={ink} strokeWidth={sw}>
          <circle r={r * 0.6} fill={P.clockIcon} />
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos((i / 6) * Math.PI) * r * 0.45} cy={Math.sin((i / 6) * Math.PI) * r * 0.45} r={r * 0.035} fill={ink} stroke="none" />)}
          <path d={`M0 0 L0 ${-r * 0.36} M0 0 L${r * 0.24} ${r * 0.06}`} strokeLinecap="round" fill="none" />
        </g>
      ) : null}
      {icon === "watch" ? (
        <g stroke={ink} strokeWidth={sw}>
          <rect x={-r * 0.26} y={-r * 0.72} width={r * 0.52} height={r * 1.44} rx={r * 0.2} fill={P.watch} />
          <circle r={r * 0.42} fill={P.watchFace} />
          <circle cx={-r * 0.12} cy={-r * 0.12} r={r * 0.08} fill="#ffffff" stroke="none" />
        </g>
      ) : null}
      {icon === "camera" ? (
        <g stroke={ink} strokeWidth={sw} strokeLinejoin="round">
          <rect x={-r * 0.6} y={-r * 0.34} width={r * 1.2} height={r * 0.78} rx={r * 0.18} fill={P.camBody} />
          <circle cx={0} cy={r * 0.05} r={r * 0.3} fill={P.camLens} />
          <circle cx={r * 0.38} cy={-r * 0.2} r={r * 0.08} fill={P.camFlash} />
        </g>
      ) : null}
      {icon === "photos" ? (
        <g stroke={ink} strokeWidth={sw} strokeLinejoin="round">
          <rect x={-r * 0.44} y={-r * 0.44} width={r * 0.8} height={r * 0.8} rx={r * 0.08} fill={P.photo} transform="rotate(-12)" />
          <rect x={-r * 0.36} y={-r * 0.36} width={r * 0.8} height={r * 0.8} rx={r * 0.08} fill={P.photo} transform="rotate(8)" />
          <circle cx={r * 0.04} cy={r * 0.04} r={r * 0.2} fill={P.photoSky} stroke="none" />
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
