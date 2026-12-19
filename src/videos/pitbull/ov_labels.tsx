// OWNER: agent b (overlays). THE LABELS + THE STAMP of "Pitbull" (the 2D overlay layer; Pitbull.tsx draws it above the 3D shot): bold
// chunky NAME-TAG labels (Inter Display Black caps, a thick ink outline, a soft drop shadow, a cream inner rim, a glossy top sheen, a small
// DRAWN icon sticker per label (ov_glyphs)), ONE hero label per beat, each SETTLED (exactly scale 1, no motion) ON its key word (story
// LABEL_WIN / labelsAt) and placed ONCE per hold clear of every face (ov_kit solve + facesOver), the caption band and the hook band (0-75):
//   "HE WENT." 158 (suitcase), "SUMMER 2012" 209 (sun), "MOST LIKES / WINS" 413 (HEART: never a thumb), "SNEAKY IDEA" 556 (lightbulb),
//   "KODIAK, / ALASKA" 714 (snowflake), "AN ISLAND!" 786 (snowy island), "TENS OF / THOUSANDS" 830 (heart), "KODIAK / WINS!" 957 (trophy),
//   "ANYWHERE / FOR MY FANS" 1060 (globe; NO quote marks), "COME ALONG!" 1175 (paper plane), "JULY 30, 2012" 1221 (plane), "COAST GUARD /
//   SHOW" 1322 (music note), "BEAR / REPELLENT!" 1390 (bear face), "KEY TO / THE CITY" 1456 (key), "EXILED?" 1505 (suitcase), "MR. /
//   WORLDWIDE" 1580 (globe).
//   THE STAMP (stampAt): a big red rubber-stamp "NOPE." (rotated -8 deg, an inked double border, distressed specks) SLAMMING onto the
//   "EXILED?" label (impact 1538, SETTLED ON "Nope." 1543; the label dips under the impact), out with it 1564-1569. The EXILED? hold reserves
//   the stamp's footprint in its face-safe solve, so the stamp never lands on a face either.
// BUILT (agent b): WIDTH: every tag + sticker (and its overshoot) stays inside 0.86 of the frame width. Each label picks the first LAYOUT
// that fits at a >= 6 % cap with little squeeze: its own lines + a corner sticker -> its own lines + a sticker on the top edge -> the words
// re-stacked on more lines (same words, same spelling; e.g. "ANYWHERE / FOR MY / FANS", "COAST / GUARD / SHOW", "SUMMER / 2012") + a top
// sticker. Then the biggest cap with a fully clear spot near its LABEL_SCR point (faces + the caption band + the hook band hard).
// Rules: every word's CAP >= 6 % of the frame height (MIN_CAP); spelling EXACT (story LABEL_TEXT); never over a face / a mouth / the hook
// band; exits swell + fade (exitK + ovOp: never a speck); overshoots stay 4 % inside the frame edges.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, stampAt, ovOp, PB_PAL, LABEL_SCR, LABEL_TEXT, LABEL_WIN, LabelKey, FPS, HOOK_OUT, HOOK_BOTTOM, WF, hash2, k1, bulbPt, kodiakPt, pkgPt } from "./story";
import { OW, OH, MIN_CAP, MIN_SX, textW, fsForCap, snap, Word, solve, facesOver, CAP_BAND, Rect, worldRect } from "./ov_kit";
import { Glyph, Icon } from "./ov_glyphs";

const P = PB_PAL;
const INK_W = 11;
/** the widest a tag + its sticker may be (px): 0.86 of the frame */
const MAX_W = 0.86 * OW;
const PADX = 0.24, PADY = 0.3, LINE = 1.3;
/** the sticker: radius SR x cap; corner mode: centre SI x r in from the top-right corner; top mode: on the top edge, right of centre */
const SR = 0.56, SI = 0.35, SPAD = 0.75;
/** the least squeeze a layout may take before the next layout is tried */
const GOOD_SX = 0.85;

type Spec = { key: LabelKey; tag: string; ink: string; text: string; rim: string; icon: Icon; reserve?: [number, number]; soft?: () => Rect[] };
const DARK = new Set<LabelKey>(["mostLikes", "tens"]);
const TAG: Record<LabelKey, [string, Icon]> = {
  went: [P.tagWent, "suitcase"], summer: [P.tagSummer, "sun"], mostLikes: [P.tagLikes, "heart"], sneaky: [P.tagSneaky, "bulb"], kodiak: [P.tagKodiak, "snowflake"],
  island: [P.tagIsland, "island"], tens: [P.tagTens, "heart"], wins: [P.tagWins, "trophy"], anywhere: [P.tagAnywhere, "globe"], along: [P.tagAlong, "paperPlane"],
  july: [P.tagJuly, "plane"], show: [P.tagShow, "music"], bear: [P.tagBear, "bear"], key: [P.tagKey, "key"], exiled: [P.tagExiled, "suitcase"], worldwide: [P.tagWorld, "globe"],
};

/** SOFT obstacles: the prop the beat is about (kept clear when there is room; faces stay hard) */
const winOf = (k: LabelKey): [number, number] => [LABEL_WIN[k][0], LABEL_WIN[k][2] + 5];
const SOFT: Partial<Record<LabelKey, () => Rect[]>> = {
  sneaky: () => worldRect(bulbPt(), 0.09, ...winOf("sneaky")),
  kodiak: () => worldRect(kodiakPt(), 1.0, ...winOf("kodiak")),
  island: () => worldRect(kodiakPt(), 1.0, ...winOf("island")),
  wins: () => worldRect([kodiakPt()[0], kodiakPt()[1] + 1.8, kodiakPt()[2]], 0.55, ...winOf("wins")),
  bear: () => worldRect([pkgPt()[0], pkgPt()[1] + 0.35, pkgPt()[2]], 0.35, ...winOf("bear")),
};

// ---------------- THE STAMP geometry ("NOPE.", rotated) ----------------
const ST_TEXT = "NOPE.", ST_CAP = 132, ST_ROT = -8;
const ST_TW = textW(ST_TEXT, fsForCap(ST_CAP)), ST_W = ST_TW + ST_CAP * 0.9, ST_H = ST_CAP * 1.95;
const stRad = (Math.abs(ST_ROT) * Math.PI) / 180;
/** the rotated stamp's half box (px) */
const ST_HW = (ST_W * Math.cos(stRad) + ST_H * Math.sin(stRad)) / 2 + 10, ST_HH = (ST_W * Math.sin(stRad) + ST_H * Math.cos(stRad)) / 2 + 10;
/** the stamp's centre offset from the EXILED? tag's centre (x its height / width): it lands across the tag's lower edge, so "EXILED?" still reads */
const ST_DY = 0.78, ST_DX = 0.14;

const SPECS: Spec[] = (Object.keys(LABEL_TEXT) as LabelKey[]).map((k) => ({
  key: k, tag: TAG[k][0], icon: TAG[k][1], ink: P.labelInk, text: LABEL_TEXT[k],
  rim: DARK.has(k) ? "#ffd0d8" : k === "kodiak" || k === "anywhere" || k === "july" || k === "exiled" ? P.labelRim : "#ffffff",
  ...(k === "exiled" ? { reserve: [ST_HW, ST_HH] as [number, number] } : {}),
  ...(SOFT[k] ? { soft: SOFT[k] } : {}),
}));

// ---------------- layouts ----------------
type Lay = { lines: string[]; top: boolean };
/** split one line at its spaces into n balanced pieces (the widest piece as narrow as possible) */
const splitBal = (s: string, n: number): string[] => {
  const w = s.split(" ");
  if (n <= 1 || w.length < 2) return [s];
  let best: string[] = [s], bw = Infinity;
  const rec = (i: number, acc: string[]) => {
    if (acc.length === n - 1) { const r = [...acc, w.slice(i).join(" ")]; if (r.some((x) => !x)) return; const m = Math.max(...r.map((x) => textW(x, 1))); if (m < bw) { bw = m; best = r; } return; }
    for (let j = i + 1; j < w.length; j++) rec(j, [...acc, w.slice(i, j).join(" ")]);
  };
  rec(0, []);
  return best;
};
const layoutsOf = (text: string): Lay[] => {
  const given = text.split("\n"), wmax = Math.max(...given.map((x) => textW(x, 1)));
  const out: Lay[] = [{ lines: given, top: false }, { lines: given, top: true }];
  // re-stack: split the widest line into 2 pieces, then every line into 2 pieces
  const two = given.flatMap((l) => (textW(l, 1) === wmax ? splitBal(l, 2) : [l]));
  if (two.length > given.length) out.push({ lines: two, top: false }, { lines: two, top: true });
  const all = given.flatMap((l) => splitBal(l, 2));
  if (all.length > two.length) out.push({ lines: all, top: true });
  return out;
};
const longestOf = (ls: string[]) => ls.reduce((a, b) => (textW(b, 1) > textW(a, 1) ? b : a));

type Geo = { cap: number; sx: number; lines: string[]; top: boolean; bw: number; bh: number; sr: number; ovR: number; ovT: number; hw: number; hh: number };
const roomOf = (c: number, top: boolean) => {
  const sr = SR * c;
  return MAX_W - 2 * INK_W - 2 * PADX * c - (top ? 0 : sr * SPAD + sr * (1 - SI));
};
/** the squeeze a layout needs at cap c */
const sxOf = (L: Lay, c: number) => Math.min(1, roomOf(c, L.top) / textW(longestOf(L.lines), fsForCap(c)));
const LAYOUT = new Map<string, Lay>();
/** the label's layout: the first that fits at the minimum cap with little squeeze (else the least squeezed) */
export const layoutOf = (key: LabelKey): Lay => {
  let v = LAYOUT.get(key);
  if (v) return v;
  const Ls = layoutsOf(LABEL_TEXT[key]), c = MIN_CAP + 1.5;
  v = Ls.find((L) => sxOf(L, c) >= GOOD_SX) ?? Ls.reduce((a, b) => (sxOf(b, c) > sxOf(a, c) ? b : a));
  LAYOUT.set(key, v);
  return v;
};
const geoAt = (S: Spec, wish: number): Geo => {
  const L = layoutOf(S.key);
  let cap = wish;
  // the biggest cap <= wish whose squeeze stays >= GOOD_SX (never below the minimum cap; never squeezed below MIN_SX)
  while (cap > MIN_CAP + 1.5 && sxOf(L, cap) < GOOD_SX) cap -= 1;
  const sx = Math.max(MIN_SX, sxOf(L, cap)), tw = textW(longestOf(L.lines), fsForCap(cap)) * sx;
  const sr = SR * cap, bw = tw + 2 * PADX * cap + (L.top ? 0 : sr * SPAD), bh = cap * (1 + LINE * (L.lines.length - 1)) + 2 * PADY * cap;
  const ovR = L.top ? 0 : sr * (1 - SI), ovT = sr * (L.top ? 1.6 : 0.9);
  let hw = (bw + ovR) / 2 + INK_W, hh = (bh + ovT) / 2 + INK_W;
  if (S.reserve) { hw = Math.max(hw, S.reserve[0] + Math.abs(ST_DX * bw)); hh = Math.max(hh, S.reserve[1] + Math.abs(ST_DY * bh)); }
  return { cap, sx, lines: L.lines, top: L.top, bw, bh, sr, ovR, ovT, hw, hh };
};
const layCalc = (S: Spec) => {
  const [a, , b] = LABEL_WIN[S.key], win: [number, number] = [a, b + 5];
  const faces = facesOver(win[0], win[1]);
  const hook: Rect[] = win[0] < HOOK_OUT ? [{ x0: 0, x1: OW, y0: 0, y1: HOOK_BOTTOM * OH + 12 }] : [];
  const hard = [...faces, CAP_BAND, ...hook];
  const scr = LABEL_SCR[S.key], wish = Math.max(MIN_CAP + 1.5, scr[2] * OH), cx = scr[0] * OW, cy = scr[1] * OH;
  const caps: number[] = [];
  for (let c = wish; c > MIN_CAP + 1.5; c -= 6) caps.push(c);
  caps.push(MIN_CAP + 1.5);
  const NEAR = 0.16 * OH, soft = S.soft ? S.soft() : [];
  for (const obs of soft.length ? [[...hard, ...soft], hard] : [hard]) {
    for (const near of [true, false]) {
      for (const c of caps) {
        const G = geoAt(S, c), p = solve(`pb|${S.key}|${obs.length}|${c.toFixed(1)}`, cx, cy, G.hw, G.hh, obs, { up: 0.9, quiet: true });
        if (p.ok && (!near || Math.abs(p.y - cy) < NEAR)) return { G, x: p.x - G.ovR / 2, y: p.y + G.ovT / 2 };
      }
    }
  }
  const G = geoAt(S, MIN_CAP + 1.5);
  const p = solve(`pb|${S.key}`, cx, cy, G.hw, G.hh, hard, { up: 0.9, w: [...faces.map(() => 40), 1, ...hook.map(() => 8)] });
  return { G, x: p.x - G.ovR / 2, y: p.y + G.ovT / 2 };
};
const LAY = new Map<string, ReturnType<typeof layCalc>>();
/** the tag (+ sticker) box never leaves the middle 0.86 of the frame width */
const layOf = (S: Spec) => {
  let v = LAY.get(S.key);
  if (!v) {
    v = layCalc(S);
    const hw = v.G.hw, lo = (OW - MAX_W) / 2 + hw, hi = OW - (OW - MAX_W) / 2 - hw;
    const xc = lo <= hi ? Math.max(lo, Math.min(hi, v.x + v.G.ovR / 2)) : OW / 2;
    v = { ...v, x: xc - v.G.ovR / 2 };
    LAY.set(S.key, v);
  }
  return v;
};
/** (debug / QA) a label's laid-out box (px @1080 x 1920): x0, x1, y0, y1 incl. the sticker */
export const labelBox = (key: LabelKey) => {
  const S = SPECS.find((s) => s.key === key)!, L = layOf(S), xc = L.x + L.G.ovR / 2, yc = L.y - L.G.ovT / 2;
  return { x0: xc - L.G.hw, x1: xc + L.G.hw, y0: yc - L.G.hh, y1: yc + L.G.hh, cap: L.G.cap, lines: L.G.lines };
};

/** the round sticker disc + its icon (radius r) */
const Sticker: React.FC<{ icon: Icon; r: number; bg?: string }> = ({ icon, r, bg = P.labelBg }) => (
  <g transform="rotate(10)">
    <circle cx={6} cy={9} r={r} fill={P.labelInk} opacity={0.3} />
    <circle r={r} fill={bg} stroke={P.labelInk} strokeWidth={INK_W * 0.85} />
    <Glyph icon={icon} s={r * 0.68} />
  </g>
);

const Tag: React.FC<{ S: Spec; k: number; dip?: number }> = ({ S, k, dip = 0 }) => {
  if (k <= 0.001) return null;
  const L = layOf(S), G = L.G, { cap, bw, bh, sr } = G;
  const x0 = -bw / 2, y0 = -bh / 2, rx = Math.min(bh / 2, 0.55 * cap);
  // the overshoot never pushes the tag (+ sticker) past 4 % from either edge; the exit fades (ovOp): never a speck
  const xc = L.x + G.ovR / 2, half = (bw + G.ovR) / 2 + INK_W;
  const sc = snap(Math.min(k, Math.max(1, Math.min(xc - 0.04 * OW, 0.96 * OW - xc) / half))) * (1 - 0.05 * dip);
  const dark = DARK.has(S.key), fill = dark ? "#ffffff" : S.ink;
  const tx = G.top ? 0 : -(sr * SPAD) / 2;
  const stick = G.top ? [bw / 2 - sr * 1.05, -bh / 2 - 0.58 * sr] : [bw / 2 - SI * sr, -bh / 2 + 0.1 * sr];
  return (
    <g transform={`translate(${L.x} ${L.y + 10 * dip}) scale(${sc})`} opacity={ovOp(k)}>
      <rect x={x0 + 9} y={y0 + 13} width={bw} height={bh} rx={rx} fill={P.labelInk} opacity={0.32} />
      <rect x={x0} y={y0} width={bw} height={bh} rx={rx} fill={S.tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <rect x={x0 + 10} y={y0 + 9} width={bw - 20} height={Math.min(bh * 0.4, cap * 0.62)} rx={rx * 0.8} fill="#ffffff" opacity={0.2} />
      <rect x={x0 + 15} y={y0 + 15} width={bw - 30} height={bh - 30} rx={rx * 0.75} fill="none" stroke={S.rim} strokeWidth={6} opacity={0.85} />
      {G.lines.map((ln, i, A) => {
        const lw = textW(ln, fsForCap(cap)) * G.sx;
        return <Word key={i} s={ln} x={tx - lw / 2} y={(i - (A.length - 1) / 2) * LINE * cap} cap={cap} fill={fill} sx={G.sx} {...(dark ? { stroke: P.labelInk, sw: 10 } : {})} />;
      })}
      <g transform={`translate(${stick[0]} ${stick[1]})`}><Sticker icon={S.icon} r={sr} /></g>
    </g>
  );
};

// ---------------- THE STAMP ----------------
/** distressed specks (deterministic) knocked out of the stamp ink */
const SPECKS = Array.from({ length: 70 }, (_, i) => ({ x: (hash2(i, 1) - 0.5) * ST_W, y: (hash2(i, 2) - 0.5) * ST_H, r: 2 + 7 * hash2(i, 3) ** 2 }));
const Stamp: React.FC<{ k: number; x: number; y: number; f: number }> = ({ k, x, y, f }) => {
  const w = ST_W, h = ST_H, f0 = WF.nope - 5, ring = f >= f0 && f < f0 + 11 ? (f - f0) / 11 : -1;
  return (
    <g transform={`translate(${x} ${y})`}>
      {ring >= 0 ? <ellipse rx={w * (0.5 + 0.3 * ring)} ry={h * (0.5 + 0.45 * ring)} fill="none" stroke={P.stampRed} strokeWidth={14 * (1 - ring)} opacity={0.7 * (1 - ring)} transform={`rotate(${ST_ROT})`} /> : null}
      <g transform={`rotate(${ST_ROT}) scale(${snap(k)})`} opacity={ovOp(Math.min(1, k))}>
        <defs>
          <mask id="pbStampMask" maskUnits="userSpaceOnUse" x={-w} y={-h} width={2 * w} height={2 * h}>
            <rect x={-w} y={-h} width={2 * w} height={2 * h} fill="#ffffff" />
            {SPECKS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#000000" />)}
          </mask>
        </defs>
        <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={26} fill={P.labelInk} opacity={0.2} />
        <g mask="url(#pbStampMask)">
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#fff4ec" opacity={0.9} />
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="none" stroke={P.stampRed} strokeWidth={16} />
          <rect x={-w / 2 + 24} y={-h / 2 + 24} width={w - 48} height={h - 48} rx={14} fill="none" stroke={P.stampRed} strokeWidth={6} />
          <Word s={ST_TEXT} x={-ST_TW / 2} y={0} cap={ST_CAP} fill={P.stampRed} />
        </g>
      </g>
    </g>
  );
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame(), L = labelsAt(f / FPS), st = stampAt(f / FPS);
  if (Object.values(L).every((k) => k <= 0.001) && st <= 0.001) return null;
  const ex = SPECS.find((S) => S.key === "exiled")!;
  // the EXILED? tag dips under the stamp's impact (1538) and is back at rest by 1541 (before "Nope." 1543)
  const dip = f >= WF.nope - 5 && f < WF.nope - 2 ? k1(f, [[WF.nope - 5, 1], [WF.nope - 2, 0]]) : 0;
  const E = layOf(ex);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {SPECS.map((S) => <Tag key={S.key} S={S} k={L[S.key]} dip={S.key === "exiled" ? dip : 0} />)}
        {st > 0.001 ? <Stamp k={st} x={E.x + ST_DX * E.G.bw} y={E.y + ST_DY * E.G.bh} f={f} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
