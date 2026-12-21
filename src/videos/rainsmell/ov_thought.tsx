// OWNER: agent b (overlays). THE ZOOM BUBBLE = THE MEME "DOWN IN THE DIRT" (shot 3; wired by the lead in Rainsmell.tsx above the labels).
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = the wish): a big round MAGNIFIER-LENS bubble (a fat round cream rim, a thick ink outline, a
//     soft drop shadow, a round glass shine) above BEAN + PAL; its tail = 3 shrinking round dots down to THE DIRT PATCH (story dirtPt: the soil
//     at BEAN's feet). Pops 374-382, SETTLED from 382, held to 684, out 684-690. Laid out ONCE (static) as the biggest bubble clear of every face.
//   SCENE 1 THE SOIL (thoughtAt.soil 378-576; soilAt): a cozy cross-section: crumbly warm-brown layers, round pebbles, round AIR POCKETS, the
//     dry surface + a grass tuft on top; jelly wobble + the top darkens after THE SPLASH.
//     THE BACTERIA (bacteriaAt, BAC_N): tiny round green blobs, round eyes, closed smiles (never an open mouth), puffing round smell puffs that
//     collect in the air pockets (fill); a happy hop ON "dirt"; they bounce on the splash.
//     THE GIANT DROP (bigDropAt): one big round teardrop (a shine, NO face) falls like a cannonball 458-473, SPLASH ON SPLASH_F 473: a round
//     crown of round droplets; "SPLASH!" tag (labelsAt.splash: from 466, ON "smack" 473, held to 500) inside the bubble's upper half.
//     THE BUBBLE FOUNTAIN (bubblesAt, BUB_N): tiny round shiny bubbles rise out of the air pockets, each with a smell puff, popping into round
//     scent swirls; "BUBBLES!" tag (labelsAt.bubbles: from 546, ON "bubbles" 554, held to 572).
//   SCENE 2 THE SPLIT COMPARISON (thoughtAt.cmp from 568; meterAt + sharkAt): left half = a big round cartoon NOSE over its round dial (BEAN's
//     pointer swings UP + maxes ON 622, gold glow); right half = a ROUND friendly shark (blue-grey, white belly, round eyes, round fin, CLOSED
//     smile, NO TEETH EVER, no blood, no red water) in a round water blob over its own dial (pointer creeps to 0.45 + lags); impressed 644-684.
// THE COMPARISON + "BETTER THAN / A SHARK": the label (ov_labels) keeps off cmpRects (the nose + dials + shark row); when the framing leaves
// it no room below the faces it lands on the bubble's lower part, so the row sits in the bubble's upper part (compact) and the tail dots
// shrink away under the label; with room below the faces the row is drawn bigger + centred.
// Rules: never over a face; the watermark corner + the hook band stay clear; no open mouth; nothing tube-, pipe-, rope- or stick-shaped; rain
// = round drops only; the only text = "SPLASH!" + "BUBBLES!"; no teeth, no blood.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thoughtAt, soilAt, bacteriaAt, bigDropAt, bubblesAt, meterAt, sharkAt, labelsAt, sniffAt, ovOp, RN_PAL, THOUGHT_SCR, FPS, BAC_N, BUB_N, SPLASH_F, dirtPt } from "./story";
import { labelRect, LabelOnBubble } from "./ov_labels";
import { OW, OH, snap, facesOver, faceOf, bodiesOver, CAP_BAND, Rect, hits, Word, textW, fsForCap, MIN_CAP, hs } from "./ov_kit";
import { headScr } from "./cast";
import { camB, ndc } from "./fx_cam";

const P = RN_PAL;
const INK_W = 11;
const SHOT = 3, F0 = 374, F1 = 690;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
/** the bubble: half width A, half height Bh = CLOUD_AR x A (tall enough for the soil section + the fountain) */
const CLOUD_AR = 0.74;
/** the watermark corner, exactly (x < .39, y < .125 of the frame) + a hair */
const WMP: Rect = { x0: 0, x1: 0.4 * OW, y0: 0, y1: 0.128 * OH };
/** does the cloud's oval (centre x, y; half sizes A, Bh; + margin m) touch the rect? */
const ovalHits = (x: number, y: number, A: number, Bh: number, o: Rect, m: number) => {
  const px = clamp(x, o.x0, o.x1), py = clamp(y, o.y0, o.y1);
  return ((px - x) / (A + m)) ** 2 + ((py - y) / (Bh + m)) ** 2 < 1;
};
const A_MAX = 0.42, A_MIN = 0.22;

type Lay = { x: number; y: number; A: number; Bh: number; U: number; side: number };
let LAY: Lay | null = null;
/** THE BUBBLE's layout (once; static on the hold): the BIGGEST cloud clear of every face (+ every body when it can) over 374-690, its
 *  bottom no lower than BEAN's chin, clear of the watermark corner (the cloud tested as its true oval) + the caption band, inside 0.06-0.94
 *  of the width; then (a very tight framing) the least face overlap at the smallest size. */
export const thoughtLay = (): Lay => {
  if (LAY) return LAY;
  const faces = facesOver(F0, F1), bodies = bodiesOver(F0, F1), hd = faceOf("bean", F0, F1);
  const maxY = hd[1] + hd[2] * 1.1;
  const cx = THOUGHT_SCR[0] * OW, cy = THOUGHT_SCR[1] * OH;
  const top = 0.03 * OH, M = 14, XL = 0.06 * OW + INK_W;
  let pick: { x: number; y: number; A: number } | null = null;
  const tryAt = (obs: Rect[], A: number) => {
    const Bh = A * CLOUD_AR, ext = INK_W + 4;
    let best: { x: number; y: number; c: number } | null = null;
    for (let y = top + Bh; y <= Math.min(maxY, CAP_BAND.y0) - Bh - 14; y += 6) {
      for (let x = XL + A; x <= OW - XL - A; x += 8) {
        if (ovalHits(x, y, A, Bh + 8, WMP, ext + 6)) continue;
        if (obs.some((o) => ovalHits(x, y + 6, A, Bh + 8, o, ext + M))) continue;
        const c = Math.abs(y - cy) * 0.5 + Math.abs(x - cx) * 1.2;
        if (!best || c < best.c) best = { x, y, c };
      }
    }
    return best;
  };
  for (const obs of [[...faces, ...bodies], faces]) {
    for (let a = A_MAX; a >= A_MIN - 1e-6 && !pick; a -= 0.01) {
      const p = tryAt(obs, a * OW);
      if (p) pick = { x: p.x, y: p.y, A: a * OW };
    }
    if (pick) break;
  }
  if (!pick) {
    // a very tight framing: the smallest cloud at the least face overlap (the cam pass should leave room above BEAN)
    const A = A_MIN * OW, Bh = A * CLOUD_AR;
    let best = Infinity;
    const ov = (r: Rect, b: Rect) => Math.max(0, Math.min(r.x1, b.x1) - Math.max(r.x0, b.x0)) * Math.max(0, Math.min(r.y1, b.y1) - Math.max(r.y0, b.y0));
    for (let y = top + Bh; y <= OH * 0.6; y += 8) for (let x = XL + A; x <= OW - XL - A; x += 12) {
      const b = { x0: x - A, x1: x + A, y0: y - Bh, y1: y + Bh };
      const v = faces.reduce((q, o) => q + ov(b, o) * 40, 0) + ov(b, WMP) * 8 + Math.abs(y - cy) * 0.3;
      if (v < best) { best = v; pick = { x, y, A }; }
    }
    console.warn("ov thought (rainsmell): no clear spot for the bubble");
  }
  const { x, y, A } = pick!;
  LAY = { x, y, A, Bh: A * CLOUD_AR, U: A / 2.5, side: Math.sign(x - hd[0]) || 1 };
  return LAY;
};

// ---------------- THE LIVE TAIL (to THE DIRT PATCH) ----------------
type Dot = [number, number, number];
const faceBox = (h: number[]): Rect => ({ x0: h[0] - h[2] * 1.1, x1: h[0] + h[2] * 1.1, y0: h[1] - h[2] * 1.15, y1: h[1] + h[2] * 1.0 });
const okHead = (h: number[]) => isFinite(h[0] + h[1] + h[2]) && h[2] > 0 && h[2] < OW * 0.45;
/** THE DIRT PATCH on screen (px @1080 x 1920) at frame f, or null when off screen */
const dirtScr = (f: number): [number, number] | null => {
  const [x, y, d] = ndc(camB(SHOT, f), dirtPt());
  if (!(d > 0.05) || !isFinite(x + y)) return null;
  return [(x + 1) * 540, (1 - y) * 960];
};
/** the tail dots at frame f: from the bubble's rim toward THE DIRT PATCH, every dot clear of the faces (shortened when it must be) */
export const tailAt = (f: number): Dot[] => {
  const L = thoughtLay(), t = f / FPS, ds = dirtScr(f);
  if (!ds) return [];
  const faces = (["bean", "pal"] as const).map((w) => headScr(SHOT, t, w).map((v) => v * 0.75)).filter(okHead).map(faceBox);
  const [hx, hy] = ds;
  if ((hx - L.x) ** 2 / L.A ** 2 + (hy - L.y) ** 2 / L.Bh ** 2 < 1.05) return [];
  const ang = Math.atan2((hy - L.y) / L.Bh, (hx - L.x) / L.A);
  const sx = L.x + Math.cos(ang) * L.A * 0.97, sy = L.y + Math.sin(ang) * L.Bh * 0.97;
  const k = Math.max(0.8, L.A / (0.3 * OW));
  const clear = ([x, y, r]: Dot) => { const R = { x0: x - r, x1: x + r, y0: y - r, y1: y + r }; return !faces.some((o) => hits(R, o, 6)); };
  for (const reach of [0.9, 0.7, 0.5]) {
    const D = ([[0.2, 30], [0.5, 20], [0.8, 12]] as const).map(([u, r]) => [sx + (hx - sx) * u * reach, sy + (hy - sy) * u * reach, r * k] as Dot);
    if (D.every(clear)) return D;
  }
  return ([[0.2, 30], [0.5, 20]] as const).map(([u, r]) => [sx + (hx - sx) * u * 0.5, sy + (hy - sy) * u * 0.5, r * k] as Dot).filter(clear);
};

// ---------------- THE IN-BUBBLE TAGS ("SPLASH!", "BUBBLES!") ----------------
const TAG_CAP = MIN_CAP + 0.6;
/** a tag's bubble-local centre + size: straddling the bubble's top rim, inside 0.075-0.925 of the frame width */
const tagGeo = (text: string) => {
  const L = thoughtLay(), cap = TAG_CAP, fs = fsForCap(cap), tw = textW(text, fs) * 0.9, w = tw + 0.6 * cap, h = cap * 1.58;
  const hw = w / 2 + INK_W, hh = h / 2 + INK_W;
  let x = clamp(L.x, 0.075 * OW + hw, 0.925 * OW - hw) - L.x;
  let y = Math.max(L.y - L.Bh - 0.2 * h, 0.025 * OH + hh) - L.y;
  // off the watermark corner: slid right of it first, else pushed down
  if (hits({ x0: L.x + x - hw, x1: L.x + x + hw, y0: L.y + y - hh, y1: L.y + y + hh }, WMP, 4)) {
    const xr = WMP.x1 + 6 + hw;
    if (xr + hw <= 0.93 * OW) x = xr - L.x;
    else y = WMP.y1 + hh + 6 - L.y;
  }
  return { x, y, w, h, hw, hh, tw, cap };
};
/** the bubble's screen boxes (ov_labels keeps every shot-3 label off them): the bubble + the in-bubble tags (the TAIL dots instead shrink
 *  away under a label that covers them: tailK) */
let RECTS: Rect[] | null = null;
export const thoughtRects = (): Rect[] => {
  if (RECTS) return RECTS;
  const L = thoughtLay(), out: Rect[] = [{ x0: L.x - L.A - INK_W, x1: L.x + L.A + INK_W, y0: L.y - L.Bh - INK_W, y1: L.y + L.Bh + INK_W + 14 }];
  for (const tx of ["SPLASH!", "BUBBLES!"]) { const g = tagGeo(tx); out.push({ x0: L.x + g.x - g.hw, x1: L.x + g.x + g.hw, y0: L.y + g.y - g.hh, y1: L.y + g.y + g.hh }); }
  RECTS = out;
  return out;
};
const InTag: React.FC<{ text: string; k: number; tag: string; ink: string }> = ({ text, k, tag, ink }) => {
  if (k <= 0.001) return null;
  const g = tagGeo(text), rx = g.h * 0.42;
  return (
    <g transform={`translate(${g.x} ${g.y}) scale(${snap(k)})`} opacity={ovOp(k)}>
      <rect x={-g.w / 2 + 8} y={-g.h / 2 + 12} width={g.w} height={g.h} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx={rx} fill={tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <Word s={text} x={-g.tw / 2} y={2} cap={g.cap} fill={ink} sx={0.9} />
    </g>
  );
};

// ---------------- THE COMPARISON layout ----------------
/** the comparison row (bubble-local, in U): compact = in the bubble's upper part (the label covers the lower part), else bigger + centred */
type CmpLay = { y: number; s: number; xs: number; xd: number; dy: number };
const CMP_COMPACT: CmpLay = { y: -0.45, s: 0.6, xs: 1.65, xd: 0.56, dy: 0 };
const CMP_BIG: CmpLay = { y: -0.62, s: 0.6, xs: 1.18, xd: 1.18, dy: 1.32 };
/** the screen boxes of the comparison's nose + dials + shark (compact row): "BETTER THAN / A SHARK" never covers them */
export const cmpRects = (): Rect[] => {
  const L = thoughtLay(), U = L.U, c = CMP_COMPACT;
  return [{ x0: L.x - (c.xs + c.s * 1.25) * U, x1: L.x + (c.xs + c.s * 1.25) * U, y0: L.y + (c.y - c.s * 1.25) * U, y1: L.y + (c.y + c.s * 1.25) * U }];
};
let CMP: CmpLay | null = null;
const cmpLay = (): CmpLay => {
  if (CMP) return CMP;
  const L = thoughtLay(), r = labelRect("shark");
  const inBubble = !!r && hits(r, { x0: L.x - L.A, x1: L.x + L.A, y0: L.y - L.Bh, y1: L.y + L.Bh }, 0);
  CMP = inBubble ? CMP_COMPACT : CMP_BIG;
  return CMP;
};
/** the tail dots shrink away under a label that covers them ("BACTERIA!", "BETTER THAN / A SHARK": the tail runs down to the dirt at
 *  BEAN's feet, so it may cross a bottom label); per dot: 1 = shown, 0 = gone */
const TAIL_KEYS = ["bacteria", "shark"] as const;
const tailK = (x: number, y: number, r: number, Lb: Record<string, number>) => {
  let k = 1;
  for (const key of TAIL_KEYS) {
    const v = Lb[key] ?? 0, R = v > 0.001 ? labelRect(key) : null;
    if (R && hits({ x0: x - r, x1: x + r, y0: y - r, y1: y + r }, R, 10)) k = Math.min(k, clamp(1 - v * 1.6, 0, 1));
  }
  return k;
};

// ---------------- drawing kit (all round shapes; U = A / 2.5) ----------------
const ease = (x: number) => { const u = clamp(x, 0, 1); return u * u * (3 - 2 * u); };
const back = (x: number) => { const u = clamp(x, 0, 1); return 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2; };
/** a round scent SWIRL (a fat spiral curl, round caps) of radius r */
const swirlD = (r: number, turns = 1.6) => {
  const n = 26, pts: string[] = [];
  for (let i = 0; i <= n; i++) { const q = i / n, a = q * turns * 2 * Math.PI, rr = r * (0.18 + 0.82 * q); pts.push(`${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`); }
  return "M" + pts.join(" L");
};
const Swirl: React.FC<{ x: number; y: number; r: number; rot: number; op: number; sw: number }> = ({ x, y, r, rot, op, sw }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={op}>
    <path d={swirlD(r)} fill="none" stroke={P.thoughtRim} strokeWidth={sw * 2.4} strokeLinecap="round" strokeLinejoin="round" />
    <path d={swirlD(r)} fill="none" stroke={P.scent} strokeWidth={sw * 1.25} strokeLinecap="round" strokeLinejoin="round" />
    <path d={swirlD(r * 0.92, 1.3)} fill="none" stroke={P.scentHi} strokeWidth={sw * 0.4} strokeLinecap="round" opacity={0.85} />
  </g>
);
/** a little round SMELL PUFF (three round lobes, gold-green) */
const Puff: React.FC<{ x: number; y: number; r: number; op: number; sw: number }> = ({ x, y, r, op, sw }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    {[[-0.45, 0.15, 0.62], [0.42, 0.12, 0.6], [0, -0.22, 0.75]].map(([a, b, c], i) => <circle key={i} cx={a * r} cy={b * r} r={c * r} fill={P.smell} stroke={P.smellDk} strokeWidth={sw * 0.5} />)}
    {[[-0.45, 0.15, 0.5], [0.42, 0.12, 0.48], [0, -0.22, 0.63]].map(([a, b, c], i) => <circle key={i} cx={a * r} cy={b * r} r={c * r} fill={P.smell} />)}
    <circle cx={-0.15 * r} cy={-0.4 * r} r={0.2 * r} fill={P.scentHi} opacity={0.9} />
  </g>
);
/** one cute BACTERIUM: a round green blob, round eyes (shine), a CLOSED smile, rosy cheeks, round nubs; happy closed-arc eyes when cheering */
const Bac: React.FC<{ r: number; sq: number; happy: number; blink: number; sw: number; ph: number }> = ({ r, sq, happy, blink, sw, ph }) => {
  const ex = 0.33 * r, ey = -0.1 * r, er = 0.21 * r;
  return (
    <g transform={`scale(${1 + sq * 0.12} ${1 - sq * 0.12})`}>
      {[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI * (0.12 + 0.19 * i) + 0.08 * Math.sin(ph + i); return <circle key={i} cx={Math.cos(a) * r * 1.0} cy={Math.sin(a) * r * 0.86} r={r * 0.13} fill={P.bacDk} stroke={P.thoughtRim} strokeWidth={sw * 0.45} />; })}
      <ellipse cx={0} cy={r * 0.12} rx={r * 1.02} ry={r * 0.82} fill={P.thoughtRim} opacity={0.22} />
      <ellipse rx={r} ry={r * 0.86} fill={P.bac} stroke={P.thoughtRim} strokeWidth={sw * 0.75} />
      <ellipse cx={0} cy={r * 0.38} rx={r * 0.72} ry={r * 0.34} fill={P.bacDk} opacity={0.35} />
      <ellipse cx={-r * 0.38} cy={-r * 0.45} rx={r * 0.32} ry={r * 0.16} fill={P.bacHi} opacity={0.9} transform={`rotate(-20 ${-r * 0.38} ${-r * 0.45})`} />
      {happy > 0.5 ? (
        [-1, 1].map((sd) => <path key={sd} d={`M${sd * ex - er} ${ey + er * 0.3} Q${sd * ex} ${ey - er * 1.3} ${sd * ex + er} ${ey + er * 0.3}`} fill="none" stroke={P.bacEye} strokeWidth={sw * 0.7} strokeLinecap="round" />)
      ) : (
        [-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * ex} ${ey}) scale(1 ${Math.max(0.12, 1 - blink)})`}>
            <circle r={er} fill={P.bacEye} />
            <circle cx={-er * 0.3} cy={-er * 0.32} r={er * 0.38} fill="#ffffff" />
            <circle cx={er * 0.35} cy={er * 0.3} r={er * 0.15} fill="#ffffff" />
          </g>
        ))
      )}
      <ellipse cx={-r * 0.62} cy={r * 0.2} rx={r * 0.15} ry={r * 0.09} fill={P.cheek} opacity={0.75} />
      <ellipse cx={r * 0.62} cy={r * 0.2} rx={r * 0.15} ry={r * 0.09} fill={P.cheek} opacity={0.75} />
      <path d={`M${-r * 0.2} ${r * 0.2} Q0 ${r * (0.38 + 0.08 * happy)} ${r * 0.2} ${r * 0.2}`} fill="none" stroke={P.bacEye} strokeWidth={sw * 0.65} strokeLinecap="round" />
    </g>
  );
};
/** a SNIFF-O-METER: a round dial (green -> gold -> pink arc, round tick dots, ONE fat round-ended wedge pointer, a round hub; no text) */
const Dial: React.FC<{ r: number; v: number; glow: number; sw: number; f: number; id: string }> = ({ r, v, glow, sw, f, id }) => {
  const ang = Math.PI * (1 - clamp(v, 0, 1.08)), R = r * 0.7, seg = (a0: number, a1: number) => {
    const p0 = [Math.cos(Math.PI * (1 - a0)) * R, -Math.sin(Math.PI * (1 - a0)) * R], p1 = [Math.cos(Math.PI * (1 - a1)) * R, -Math.sin(Math.PI * (1 - a1)) * R];
    return `M${p0[0]} ${p0[1]} A${R} ${R} 0 0 1 ${p1[0]} ${p1[1]}`;
  };
  const tip = [Math.cos(ang) * r * 0.72, -Math.sin(ang) * r * 0.72], nx = -Math.sin(ang), ny = -Math.cos(ang), w = r * 0.13;
  return (
    <g>
      {glow > 0.01 ? (
        <g opacity={glow}>
          <circle r={r * 1.42} fill={`url(#${id}G)`} />
          {[0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * Math.PI + f * 0.05, q = 0.5 + 0.5 * Math.sin(f * 0.4 + i * 1.7); return <circle key={i} cx={Math.cos(a) * r * 1.22} cy={Math.sin(a) * r * 1.22} r={r * (0.05 + 0.05 * q)} fill={P.sparkle} stroke={P.glowGold} strokeWidth={sw * 0.4} />; })}
        </g>
      ) : null}
      <circle cx={5} cy={8} r={r} fill={P.thoughtRim} opacity={0.25} />
      <circle r={r} fill={P.dialFace} stroke={P.thoughtRim} strokeWidth={sw} />
      <circle r={r * 0.86} fill="none" stroke={P.dialB} strokeWidth={sw * 0.5} opacity={0.45} />
      <path d={seg(0.04, 0.36)} fill="none" stroke={P.dialA} strokeWidth={r * 0.17} strokeLinecap="round" />
      <path d={seg(0.38, 0.64)} fill="none" stroke={P.dialB} strokeWidth={r * 0.17} strokeLinecap="round" />
      <path d={seg(0.66, 0.96)} fill="none" stroke={P.dialC} strokeWidth={r * 0.17} strokeLinecap="round" />
      {[0.1, 0.3, 0.5, 0.7, 0.9].map((q) => <circle key={q} cx={Math.cos(Math.PI * (1 - q)) * r * 0.46} cy={-Math.sin(Math.PI * (1 - q)) * r * 0.46} r={r * 0.045} fill={P.pointer} opacity={0.5} />)}
      <path d={`M${nx * w} ${ny * w} L${tip[0]} ${tip[1]} L${-nx * w} ${-ny * w} Z`} fill={P.pointer} stroke={P.pointer} strokeWidth={r * 0.09} strokeLinejoin="round" />
      <circle r={r * 0.17} fill={P.pointer} />
      <circle cx={-r * 0.05} cy={-r * 0.05} r={r * 0.06} fill="#ffffff" opacity={0.7} />
    </g>
  );
};
/** BEAN's BIG NOSE: a round peach face patch (blissfully closed eyes, rosy cheeks, a soft smile) around his round red cartoon ball nose (a
 *  shine, two round nostrils that FLARE), wiggling on the proud sniff (the nose reads as a NOSE: it sits in a face) */
const BigNose: React.FC<{ r: number; flare: number; wig: number; sw: number; joy: number }> = ({ r, flare, wig, sw, joy }) => {
  // (QA fix B3) BEAN's head in SIDE PROFILE facing the shark (screen-right): a round peach head, a round red ball nose poking out front (a
  // shine, NO nostrils: never a pig snout), a closed blissful eye arc, a rosy cheek, a small closed smile, his brown hair cap; the nose
  // bumps forward on the sniff (flare) and the head tilts nose-up on the proud sniff (wig)
  const nr = r * 0.27, nx = r * 0.86 + nr * 0.25 * flare, ny = -r * 0.02;
  return (
    <g transform={`rotate(${-6 - wig * 4})`}>
      <circle cx={5} cy={9} r={r * 0.9} fill={P.thoughtRim} opacity={0.22} />
      <circle cx={-r * 0.08} cy={0} r={r * 0.9 + sw} fill={P.thoughtRim} />
      <circle cx={nx} cy={ny} r={nr + sw * 0.85} fill={P.thoughtRim} />
      <circle cx={-r * 0.08} cy={0} r={r * 0.9} fill="#ffe2c8" />
      <path d={`M${-r * 0.96} ${r * 0.1} A${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.5} ${-r * 0.72} Q${r * 0.1} ${-r * 0.5} ${-r * 0.3} ${-r * 0.42} Q${-r * 0.55} ${-r * 0.2} ${-r * 0.96} ${r * 0.1} Z`} fill="#6a3a1e" stroke={P.thoughtRim} strokeWidth={sw * 0.6} strokeLinejoin="round" />
      <circle cx={-r * 0.36} cy={r * 0.08} r={r * 0.17} fill="#ffd2b0" stroke={P.thoughtRim} strokeWidth={sw * 0.55} />
      <path d={`M${r * 0.3} ${-r * 0.2} Q${r * 0.45} ${-r * (0.3 + 0.05 * joy)} ${r * 0.6} ${-r * 0.2}`} fill="none" stroke={P.thoughtRim} strokeWidth={sw * 0.65} strokeLinecap="round" />
      <ellipse cx={r * 0.42} cy={r * 0.2} rx={r * 0.15} ry={r * 0.1} fill={P.cheek} opacity={0.85} />
      <path d={`M${r * 0.5} ${r * 0.48} Q${r * 0.62} ${r * (0.56 + 0.05 * joy)} ${r * 0.74} ${r * 0.44}`} fill="none" stroke={P.thoughtRim} strokeWidth={sw * 0.6} strokeLinecap="round" />
      <circle cx={nx} cy={ny} r={nr} fill={P.noseBig} />
      <ellipse cx={nx - nr * 0.3} cy={ny - nr * 0.35} rx={nr * 0.3} ry={nr * 0.2} fill="#ffffff" opacity={0.88} transform={`rotate(-28 ${nx - nr * 0.3} ${ny - nr * 0.35})`} />
    </g>
  );
};
/** THE SHARK: round + friendly (a fat blue-grey torpedo, white belly, a BIG round-tipped dorsal fin poking up out of its round water blob,
 *  round crescent tail lobes, a big round eye, a CLOSED smile, NO TEETH, never open), facing LEFT (toward the nose); impressed = eyes wide
 *  + sparkle + brows up + a fin flap */
const Shark: React.FC<{ r: number; imp: number; f: number; sw: number }> = ({ r, imp, f, sw }) => {
  const flap = imp * Math.sin(f * 0.6) * 14, ex = -r * 0.42, ey = -r * 0.1, er = r * (0.15 + 0.04 * imp);
  return (
    <g>
      <circle cy={r * 0.12} r={r * 0.98} fill={P.water} stroke={P.thoughtRim} strokeWidth={sw * 0.8} />
      <ellipse cx={-r * 0.3} cy={-r * 0.45} rx={r * 0.42} ry={r * 0.16} fill={P.waterHi} opacity={0.7} />
      {[0, 1, 2].map((i) => { const q = ((f * 0.02 + i * 0.33) % 1); return <circle key={i} cx={r * (0.5 + 0.18 * i - 0.3)} cy={r * (0.85 - q * 1.3)} r={r * (0.045 + 0.02 * i)} fill="#ffffff" stroke={P.thoughtRim} strokeWidth={sw * 0.3} opacity={q < 0.85 ? 0.9 : (1 - q) * 6} />; })}
      {/* the crescent tail: two round lobes on the right */}
      <g transform={`rotate(${Math.sin(f * 0.25) * 7} ${r * 0.7} 0)`}>
        <ellipse cx={r * 0.98} cy={-r * 0.24} rx={r * 0.26} ry={r * 0.13} transform={`rotate(-45 ${r * 0.98} ${-r * 0.24})`} fill={P.shark} stroke={P.thoughtRim} strokeWidth={sw * 0.8} />
        <ellipse cx={r * 0.96} cy={r * 0.2} rx={r * 0.22} ry={r * 0.12} transform={`rotate(40 ${r * 0.96} ${r * 0.2})`} fill={P.shark} stroke={P.thoughtRim} strokeWidth={sw * 0.8} />
      </g>
      {/* THE DORSAL FIN: big, leaning back, a ROUND tip (poking up out of the water blob: it reads as a shark) */}
      <path d={`M${-r * 0.3} ${-r * 0.3} C${-r * 0.1} ${-r * 0.75} ${r * 0.05} ${-r * 1.05} ${r * 0.28} ${-r * 1.12} C${r * 0.4} ${-r * 1.15} ${r * 0.42} ${-r * 1.04} ${r * 0.38} ${-r * 0.92} C${r * 0.3} ${-r * 0.65} ${r * 0.32} ${-r * 0.45} ${r * 0.4} ${-r * 0.28} Z`} fill={P.shark} stroke={P.thoughtRim} strokeWidth={sw * 0.85} strokeLinejoin="round" />
      <path d={`M${-r * 0.12} ${-r * 0.42} C${0} ${-r * 0.7} ${r * 0.12} ${-r * 0.9} ${r * 0.26} ${-r * 0.98}`} fill="none" stroke="#ffffff" strokeWidth={sw * 0.5} strokeLinecap="round" opacity={0.45} />
      {/* the body: a fat round torpedo, a rounded snout on the left */}
      <path d={`M${-r * 0.9} ${r * 0.02} C${-r * 0.9} ${-r * 0.32} ${-r * 0.5} ${-r * 0.46} ${-r * 0.05} ${-r * 0.44} C${r * 0.45} ${-r * 0.42} ${r * 0.78} ${-r * 0.2} ${r * 0.86} ${0} C${r * 0.78} ${r * 0.22} ${r * 0.45} ${r * 0.42} ${-r * 0.05} ${r * 0.42} C${-r * 0.5} ${r * 0.42} ${-r * 0.9} ${r * 0.32} ${-r * 0.9} ${r * 0.02} Z`} fill={P.shark} stroke={P.thoughtRim} strokeWidth={sw} strokeLinejoin="round" />
      <path d={`M${-r * 0.82} ${r * 0.14} C${-r * 0.6} ${r * 0.36} ${-r * 0.1} ${r * 0.4} ${r * 0.35} ${r * 0.28} C${r * 0.1} ${r * 0.12} ${-r * 0.4} ${r * 0.08} ${-r * 0.82} ${r * 0.14} Z`} fill={P.sharkBelly} />
      <ellipse cx={-r * 0.15} cy={-r * 0.28} rx={r * 0.3} ry={r * 0.07} fill="#ffffff" opacity={0.45} />
      {/* the side fin (round), flapping when impressed */}
      <ellipse cx={r * 0.02} cy={r * 0.3} rx={r * 0.2} ry={r * 0.1} transform={`rotate(${28 + flap} ${r * 0.02} ${r * 0.3})`} fill={P.sharkDk} stroke={P.thoughtRim} strokeWidth={sw * 0.6} />
      {/* the eye (round, a shine; wider + sparkly when impressed) + a brow */}
      <circle cx={ex} cy={ey} r={er * 1.3} fill="#ffffff" stroke={P.thoughtRim} strokeWidth={sw * 0.5} />
      <circle cx={ex - er * 0.12} cy={ey + er * 0.06} r={er * 0.88} fill={P.eyeInk} />
      <circle cx={ex - er * 0.4} cy={ey - er * 0.3} r={er * 0.34} fill="#ffffff" />
      <circle cx={ex + er * 0.22} cy={ey + er * 0.32} r={er * 0.14} fill="#ffffff" />
      <path d={`M${ex - er * 1.1} ${ey - er * (1.6 + 0.6 * imp)} Q${ex} ${ey - er * (2.1 + 0.7 * imp)} ${ex + er * 1.1} ${ey - er * (1.55 + 0.5 * imp)}`} fill="none" stroke={P.thoughtRim} strokeWidth={sw * 0.6} strokeLinecap="round" />
      {/* the cheek + the CLOSED smile (no teeth, never open) */}
      <ellipse cx={-r * 0.2} cy={r * 0.1} rx={r * 0.1} ry={r * 0.06} fill={P.cheek} opacity={0.8} />
      <path d={`M${-r * 0.78} ${r * 0.14} Q${-r * 0.64} ${r * 0.28} ${-r * 0.48} ${r * 0.17}`} fill="none" stroke={P.thoughtRim} strokeWidth={sw * 0.6} strokeLinecap="round" />
      {imp > 0.05 ? [[-1.0, -0.5], [-0.55, -0.85], [-1.05, 0.2]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * 0.06 * imp * (0.7 + 0.3 * Math.sin(f * 0.5 + i * 2))} fill={P.sparkle} stroke={P.glowGold} strokeWidth={sw * 0.35} />) : null}
    </g>
  );
};

// ---------------- THE SOIL SCENE (bubble-local, in U) ----------------
const SURF = -0.15;
/** the soil's depth squeeze (the section below the surface fits the oval) */
const DS = 0.8;
/** the air pockets: x, depth below the surface, radius */
const POCKETS: [number, number, number][] = ([[-1.45, 0.5, 0.3], [0.2, 0.55, 0.3], [1.6, 0.5, 0.28], [-0.7, 1.3, 0.3], [0.95, 1.3, 0.3]] as [number, number, number][]).map(([x, d, r]) => [x, d * DS, r]);
/** the bacteria: x, depth, the pocket they puff into */
const BACS: [number, number, number][] = ([[-2.08, 0.78, 0], [-0.68, 0.45, 0], [0.95, 0.5, 2], [1.95, 1.02, 2], [-1.6, 1.35, 3], [0.15, 1.42, 4], [1.72, 1.45, 4]] as [number, number, number][]).map(([x, d, q]) => [x, d * DS, q]);
const PEBBLES: [number, number, number][] = ([[-1.95, 0.3, 0.1], [-0.95, 0.95, 0.08], [0.62, 0.95, 0.11], [1.25, 0.15, 0.07], [-0.25, 1.75, 0.1], [1.45, 1.85, 0.09], [-1.3, 1.9, 0.07], [2.15, 0.45, 0.06], [-0.2, 0.15, 0.06]] as [number, number, number][]).map(([x, d, r]) => [x, d * DS, r]);
const wave = (y0: number, amp: number, ph: number, A: number, U: number, down: number) => {
  const n = 16, pts: string[] = [];
  for (let i = 0; i <= n; i++) { const x = -A + (2 * A * i) / n; pts.push(`${x.toFixed(1)} ${(y0 * U + amp * U * Math.sin(i * 1.3 + ph)).toFixed(1)}`); }
  return `M${pts.join(" L")} L${A} ${down} L${-A} ${down} Z`;
};

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t);
  if (T.k <= 0.001) return null;
  const So = soilAt(t), Ba = bacteriaAt(t), Dr = bigDropAt(t), Bu = bubblesAt(t), Me = meterAt(t), Sh = sharkAt(t), Lb = labelsAt(t), Sn = sniffAt(t);
  const L = thoughtLay(), k = snap(T.k), { A, Bh, U } = L;
  const u = (v: number) => v * U;
  const sw = clamp(U * 0.042, 4, 8);
  const tail = tailAt(f);
  // THE SPLASH's jelly wobble: a squash about the surface
  const wq = So.wob * 0.05;
  // THE SWAP (566-578): the comparison slides in from the right pushing the soil out to the left (edge to edge: no gap)
  const cl = cmpLay(), cmpX = (1 - clamp(T.cmp, 0, 1.2)) * 2 * A, soilX = f >= 560 ? Math.min(0, cmpX - 2 * A) : 0;
  const showSoil = So.k > 0.001, showCmp = T.cmp > 0.001;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={OW} height={OH} viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="rnThClip"><ellipse cx={0} cy={0} rx={A * 0.955} ry={Bh * 0.945} /></clipPath>
          <linearGradient id="rnThSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fa6e8" /><stop offset="0.6" stopColor="#c8c4f4" /><stop offset="1" stopColor="#f0dcf0" />
          </linearGradient>
          <radialGradient id="rnThPocket" cx="0.45" cy="0.4" r="0.6">
            <stop offset="0" stopColor="#2e1c12" /><stop offset="0.75" stopColor={P.pocket} /><stop offset="1" stopColor="#6a4630" />
          </radialGradient>
          <radialGradient id="rnThSmell" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={P.scentHi} /><stop offset="0.55" stopColor={P.smell} /><stop offset="1" stopColor={P.smellDk} stopOpacity="0.6" />
          </radialGradient>
          <linearGradient id="rnThDrop" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#c8ecff" /><stop offset="0.5" stopColor={P.bigDrop} /><stop offset="1" stopColor={P.bigDropDk} />
          </linearGradient>
          <radialGradient id="rnThBub" cx="0.35" cy="0.35" r="0.7">
            <stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor={P.bubble} /><stop offset="1" stopColor="#a8dcf4" />
          </radialGradient>
          <radialGradient id="rnThCmpL" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff4c8" /><stop offset="1" stopColor="#ffd8a0" /></radialGradient>
          <radialGradient id="rnThCmpR" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#e0f8ff" /><stop offset="1" stopColor="#a8dcf0" /></radialGradient>
          <radialGradient id="rnDialBG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.45" stopColor={P.glowGold} stopOpacity="0.95" /><stop offset="1" stopColor={P.glowGold} stopOpacity="0" /></radialGradient>
          <radialGradient id="rnDialSG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.45" stopColor={P.glowGold} stopOpacity="0" /><stop offset="1" stopColor={P.glowGold} stopOpacity="0" /></radialGradient>
        </defs>
        <g opacity={ovOp(T.k)}>
          {tail.map(([x, y, r], i) => { const tk = tailK(x, y, r, Lb as Record<string, number>); return tk > 0.02 ? <circle key={i} cx={x} cy={y} r={r * k * tk} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W * 0.8 * Math.min(1, tk * 1.5)} /> : null; })}
          <g transform={`translate(${L.x} ${L.y}) scale(${k})`}>
            <ellipse cx={10} cy={16} rx={A} ry={Bh} fill={P.labelInk} opacity={0.25} />
            <ellipse rx={A} ry={Bh} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W} />
            <g clipPath="url(#rnThClip)">
              <rect x={-A} y={-Bh} width={2 * A} height={2 * Bh} fill="#f4eee4" />
              {/* ---- SCENE 1: THE SOIL ---- */}
              {showSoil ? (
                <g transform={`translate(${soilX} 0)`} opacity={f >= 560 ? 1 : clamp(So.k * 1.6, 0, 1)}>
                  {/* the rainy sky band + its soft round drops */}
                  <rect x={-A} y={-Bh} width={2 * A} height={Bh + u(SURF) + 4} fill="url(#rnThSky)" />
                  {[-1.7, -0.6, 0.6, 1.7].map((x, i) => <circle key={i} cx={u(x)} cy={-Bh + u(0.05)} r={u(0.5 + 0.1 * (i % 2))} fill="#b4b0ec" opacity={0.7} />)}
                  {Array.from({ length: 9 }, (_, i) => {
                    const x = -2.1 + 4.2 * hs(i, 21), sp = 0.09 + 0.03 * hs(i, 22), y = -1.85 + (((f * sp + hs(i, 23) * 2) % 1.45) + 1.45) % 1.45;
                    if (Math.abs(x) < 0.5 && Dr.k > 0.01) return null;
                    return <g key={i}><circle cx={u(x)} cy={u(y)} r={u(0.045)} fill={P.rain} stroke={P.thoughtRim} strokeWidth={sw * 0.3} /><circle cx={u(x - 0.012)} cy={u(y - 0.012)} r={u(0.015)} fill="#ffffff" /></g>;
                  })}
                  {/* the soil (jelly-wobbles about the surface after THE SPLASH) */}
                  <g transform={`translate(0 ${u(SURF)}) scale(${1 + wq} ${1 - wq}) translate(0 ${-u(SURF)})`}>
                    <path d={wave(SURF, 0.05, 0.3, A, U, Bh + 10)} fill={P.soilTop} />
                    <path d={wave(SURF + 0.12, 0.05, 1.1, A, U, Bh + 10)} fill={P.soilA} />
                    <path d={wave(SURF + 0.92 * DS, 0.07, 2.2, A, U, Bh + 10)} fill={P.soilB} />
                    <path d={wave(SURF + 1.72 * DS, 0.07, 0.7, A, U, Bh + 10)} fill={P.soilC} />
                    {So.damp > 0.01 ? <path d={wave(SURF, 0.05, 0.3, A, U, u(SURF + 0.5))} fill={P.soilDamp} opacity={0.55 * So.damp} /> : null}
                    {/* crumbs */}
                    {Array.from({ length: 46 }, (_, i) => <circle key={i} cx={u(-2.4 + 4.8 * hs(i, 31))} cy={u(SURF + 0.15 + 1.85 * hs(i, 32))} r={u(0.018 + 0.025 * hs(i, 33))} fill={hs(i, 34) > 0.5 ? P.soilHi : P.soilDk} opacity={0.55} />)}
                    {/* the round grass tufts on the surface (round lobes; clear of the impact spot) */}
                    {[-2.05, -1.25, 1.15, 1.95].map((x, i) => (
                      <g key={i} transform={`translate(${u(x)} ${u(SURF)}) rotate(${4 * Math.sin(f * 0.12 + i)})`}>
                        {[[-0.14, -0.08, 0.12], [0.13, -0.09, 0.11], [0, -0.17, 0.14]].map(([a, b, c], j) => <circle key={j} cx={u(a)} cy={u(b)} r={u(c)} fill={j === 2 ? P.grass : P.grassDk} stroke={P.thoughtRim} strokeWidth={sw * 0.5} />)}
                        <circle cx={u(-0.03)} cy={u(-0.22)} r={u(0.04)} fill={P.grassHi} />
                      </g>
                    ))}
                    {/* the surface lip */}
                    <path d={wave(SURF, 0.05, 0.3, A, U, u(SURF) + 1).replace(/ L[-\d.]+ [-\d.]+ L[-\d.]+ [-\d.]+ Z$/, "")} fill="none" stroke={P.thoughtRim} strokeWidth={sw * 0.8} strokeLinecap="round" />
                    {PEBBLES.map(([x, d, r], i) => (
                      <g key={i}>
                        <ellipse cx={u(x)} cy={u(SURF + d)} rx={u(r * 1.25)} ry={u(r)} fill={P.pebble} stroke={P.thoughtRim} strokeWidth={sw * 0.45} />
                        <ellipse cx={u(x - r * 0.35)} cy={u(SURF + d - r * 0.35)} rx={u(r * 0.4)} ry={u(r * 0.22)} fill="#ffffff" opacity={0.6} />
                      </g>
                    ))}
                    {/* THE AIR POCKETS (they fill up with smell) */}
                    {POCKETS.map(([x, d, r], i) => {
                      const fl = clamp(Ba.fill * 1.15 - i * 0.04, 0, 1) * (Bu.k > 0.01 ? 1 - 0.6 * clamp(Bu.n / BUB_N, 0, 1) : 1);
                      return (
                        <g key={i} transform={`translate(${u(x)} ${u(SURF + d)})`}>
                          <ellipse rx={u(r * 1.08)} ry={u(r)} fill="url(#rnThPocket)" stroke={P.thoughtRim} strokeWidth={sw * 0.6} />
                          <path d={`M${-u(r * 0.8)} ${u(r * 0.45)} Q0 ${u(r * 1.05)} ${u(r * 0.8)} ${u(r * 0.45)}`} fill="none" stroke={P.soilHi} strokeWidth={sw * 0.5} opacity={0.5} />
                          {fl > 0.01 ? (
                            <g>
                              <circle r={u(r * 0.88 * Math.sqrt(fl))} fill="url(#rnThSmell)" opacity={0.95} />
                              <g transform={`rotate(${f * 4 + i * 60})`} opacity={fl}><path d={swirlD(u(r * 0.45))} fill="none" stroke={P.smellDk} strokeWidth={sw * 0.55} strokeLinecap="round" /></g>
                            </g>
                          ) : null}
                        </g>
                      );
                    })}
                    {/* THE SMELL PUFFS: from each bacterium into its pocket */}
                    {Ba.puff > 0.01 ? BACS.map(([x, d, pk], i) => {
                      const q = (((Ba.ph * 0.5 + i * 0.37) % 1) + 1) % 1, [px, pd] = POCKETS[pk];
                      const bx = x + (px > x ? 0.2 : -0.2), by = SURF + d - 0.25;
                      const cx = bx + (px - bx) * ease(q), cy = by + (SURF + pd - by) * ease(q) - 0.25 * Math.sin(q * Math.PI);
                      return <Puff key={i} x={u(cx)} y={u(cy)} r={u(0.09 * (0.6 + 0.6 * Math.sin(q * Math.PI)))} op={Ba.puff * Math.min(1, Math.sin(q * Math.PI) * 2.5)} sw={sw} />;
                    }) : null}
                    {/* THE BACTERIA */}
                    {Ba.k > 0.001 ? BACS.map(([x, d], i) => {
                      const kk = back((f - (392 + 1.6 * i)) / 6);
                      if (f < 392 + 1.6 * i) return null;
                      const hop = Ba.cheer * Math.abs(Math.sin((f - 428 + i * 1.3) * 0.42)) * 0.2 + Ba.bounce * Math.abs(Math.sin((f - SPLASH_F + i) * 0.55)) * 0.16;
                      const sq = 0.5 * Math.sin(f * 0.22 + i * 1.9) * 0.5 - (Ba.bounce > 0.2 ? 0.5 * Ba.bounce * Math.cos((f - SPLASH_F) * 0.55) : 0);
                      const blink = (f + i * 23) % 97 < 4 ? 1 : 0;
                      return <g key={i} transform={`translate(${u(x)} ${u(SURF + d - hop)}) scale(${kk})`}><Bac r={u(0.29)} sq={sq} happy={Ba.cheer} blink={blink} sw={sw} ph={f * 0.2 + i} /></g>;
                    }) : null}
                  </g>
                  {/* THE BUBBLE FOUNTAIN: round shiny bubbles rise out of the pockets + the splash, then POP into round scent swirls */}
                  {Bu.k > 0.001 ? Array.from({ length: BUB_N }, (_, i) => {
                    const a = Bu.age(i);
                    if (a < 0 || a > 60) return null;
                    const src = i % 3 === 0 ? [0.25 * (hs(i, 51) - 0.5), SURF] : [POCKETS[i % 5][0], SURF + POCKETS[i % 5][1]];
                    const yPop = -0.55 - 0.45 * hs(i, 52), POP = 30, q = ease(Math.min(1, a / POP));
                    const x = src[0] * (1 - 0.35 * q) + 0.12 * Math.sin(a * 0.35 + i), y = src[1] + (yPop - src[1]) * q;
                    if (a < POP) {
                      const r = 0.16 + 0.06 * hs(i, 53);
                      return (
                        <g key={i} opacity={Bu.k} transform={`translate(${u(x)} ${u(y)}) scale(${back(a / 5)})`}>
                          {/* (QA fix B2) a glossy SOAP BUBBLE: see-through, a pale-blue rim with a pink-teal sheen, a curved white glint + a dot */}
                          <circle r={u(r)} fill="#dff3ff" fillOpacity={0.22} stroke="#5aa8e0" strokeWidth={sw * 0.5} />
                          <circle r={u(r * 0.86)} fill="none" stroke="#ffffff" strokeWidth={sw * 0.35} opacity={0.55} />
                          <path d={`M${u(r * 0.62)} ${u(r * 0.5)} A${u(r * 0.8)} ${u(r * 0.8)} 0 0 1 ${-u(r * 0.5)} ${u(r * 0.62)}`} fill="none" stroke="#ff9ad8" strokeWidth={sw * 0.4} strokeLinecap="round" opacity={0.6} />
                          <path d={`M${-u(r * 0.62)} ${-u(r * 0.12)} A${u(r * 0.64)} ${u(r * 0.64)} 0 0 1 ${-u(r * 0.12)} ${-u(r * 0.62)}`} fill="none" stroke="#ffffff" strokeWidth={sw * 0.75} strokeLinecap="round" />
                          <circle cx={u(r * 0.38)} cy={u(r * 0.3)} r={u(r * 0.1)} fill="#ffffff" opacity={0.9} />
                        </g>
                      );
                    }
                    const p = (a - POP) / 28, sx = x + 0.25 * p * (hs(i, 54) - 0.5) * 2, sy = yPop - 0.55 * p;
                    return (
                      <g key={i} opacity={Bu.k}>
                        {p < 0.3 ? [0, 1, 2, 3, 4, 5].map((j) => { const aa = (j / 6) * 2 * Math.PI; return <circle key={j} cx={u(x + Math.cos(aa) * (0.12 + p * 0.8))} cy={u(yPop + Math.sin(aa) * (0.12 + p * 0.8))} r={u(0.035 * (1 - p / 0.3))} fill="#ffffff" stroke={P.thoughtRim} strokeWidth={sw * 0.3} />; }) : null}
                        <Swirl x={u(sx)} y={u(sy)} r={u(0.13 + 0.13 * Math.min(1, p * 3))} rot={a * 9 + i * 40} op={clamp(p * 6, 0, 1) * clamp((1 - p) * 3, 0, 1)} sw={sw * 0.75} />
                      </g>
                    );
                  }) : null}
                </g>
              ) : null}
              {/* ---- SCENE 2: THE SPLIT COMPARISON ---- */}
              {showCmp ? (
                <g transform={`translate(${cmpX} 0)`}>
                  <rect x={-A} y={-Bh} width={A} height={2 * Bh} fill="url(#rnThCmpL)" />
                  <rect x={0} y={-Bh} width={A} height={2 * Bh} fill="url(#rnThCmpR)" />
                  {/* the lower part: soft round water lobes under the shark, soft round scent puffs under the nose (gentle bob) */}
                  <g stroke={P.thoughtRim} strokeWidth={sw * 0.6}>
                    {Array.from({ length: 7 }, (_, i) => <circle key={"w" + i} cx={u(0.2 + i * 0.42)} cy={u(1.0 + 0.04 * Math.sin(f * 0.15 + i))} r={u(0.3)} fill={P.water} />)}
                    {Array.from({ length: 7 }, (_, i) => <circle key={"p" + i} cx={-u(0.2 + i * 0.42)} cy={u(1.05 + 0.04 * Math.sin(f * 0.13 + i * 2))} r={u(0.3)} fill="#ffe0a8" />)}
                  </g>
                  <rect x={0} y={u(1.05)} width={A} height={Bh} fill={P.water} />
                  <rect x={-A} y={u(1.1)} width={A} height={Bh} fill="#ffe0a8" />
                  {Array.from({ length: 4 }, (_, i) => <circle key={"b" + i} cx={u(0.5 + i * 0.5)} cy={u(1.35 + 0.1 * (i % 2))} r={u(0.05)} fill={P.waterHi} />)}
                  {/* the nose side (+ its scent swirls on the proud sniff) */}
                  <g transform={`translate(${-u(cl.xs)} ${u(cl.y)}) scale(${snap(Me.k)})`}>
                    {Sn.up > 0.01 ? [0, 1, 2].map((j) => { const q = ((f * 0.045 + j / 3) % 1); return <Swirl key={j} x={u(cl.s * (1.75 - 0.6 * q))} y={u(cl.s * (-0.55 + 0.42 * q))} r={u(cl.s * 0.2 * (1 - 0.5 * q))} rot={f * 8 + j * 90} op={Sn.up * Math.sin(q * Math.PI)} sw={sw * 0.5} />; }) : null}
                    <BigNose r={u(cl.s * 0.98)} flare={Sn.up > 0.01 ? Sn.flare : 0} wig={Sn.up > 0.01 ? Sn.wig : 0} sw={sw} joy={Me.max} />
                  </g>
                  <g transform={`translate(${-u(cl.xd)} ${u(cl.y + cl.dy)}) scale(${snap(Me.k)})`}><Dial r={u(cl.s * 0.92)} v={Me.bean} glow={Me.max} sw={sw} f={f} id="rnDialB" /></g>
                  <g transform={`translate(${u(cl.xd)} ${u(cl.y + cl.dy)}) scale(${snap(Me.k)})`}><Dial r={u(cl.s * 0.92)} v={Me.shark} glow={0} sw={sw} f={f} id="rnDialS" /></g>
                  <g transform={`translate(${u(cl.xs)} ${u(cl.y) + u(0.04) * Sh.bob}) scale(${snap(Sh.k)})`}><Shark r={u(cl.s * 0.98)} imp={Sh.impressed} f={f} sw={sw} /></g>
                </g>
              ) : null}
            </g>
            <ellipse rx={A * 0.965} ry={Bh * 0.955} fill="none" stroke={P.thoughtRim} strokeWidth={INK_W * 0.6} opacity={0.5} />
            <ellipse cx={-A * 0.55} cy={-Bh * 0.62} rx={A * 0.16} ry={Bh * 0.07} fill="#ffffff" opacity={0.55} transform={`rotate(-28 ${-A * 0.55} ${-Bh * 0.62})`} />
            {/* THE GIANT DROP + THE SPLASH are drawn OVER the "SPLASH!" tag (still inside the lens): the drop never hides behind it */}
            {showSoil && (Dr.k > 0.001 || Dr.splash > 0.01) ? (
              <g clipPath="url(#rnThClip)">
                  {/* THE GIANT DROP (falls like a cannonball) */}
                  {Dr.k > 0.001 ? (() => {
                    const R = 0.52, cy = SURF - R + (Dr.y * (-1.62 - (SURF - R))), st = Math.max(0, Dr.sq), wobl = f < 458 ? 0.05 * Math.sin((f - 452) * 1.4) : 0;
                    return (
                      <g>
                        {Dr.y < 0.95 ? [1, 2, 3].map((j) => <circle key={j} cx={u(0.02 * j)} cy={u(cy - R * 1.6 - j * 0.2)} r={u(0.07 - 0.015 * j)} fill={P.bigDrop} stroke={P.thoughtRim} strokeWidth={sw * 0.35} opacity={0.8 - 0.2 * j} />) : null}
                        <g transform={`translate(0 ${u(cy)}) scale(${Dr.k * (1 - st * 0.45 + wobl)} ${Dr.k * (1 + st * 0.7 - wobl)})`}>
                          <path d={`M0 ${-u(R * 1.75)} C${u(R * 0.5)} ${-u(R * 0.95)} ${u(R)} ${-u(R * 0.5)} ${u(R)} 0 A${u(R)} ${u(R)} 0 0 1 ${-u(R)} 0 C${-u(R)} ${-u(R * 0.5)} ${-u(R * 0.5)} ${-u(R * 0.95)} 0 ${-u(R * 1.75)} Z`} fill="url(#rnThDrop)" stroke={P.thoughtRim} strokeWidth={sw * 1.1} strokeLinejoin="round" />
                          <ellipse cx={-u(R * 0.42)} cy={-u(R * 0.15)} rx={u(R * 0.17)} ry={u(R * 0.36)} fill="#ffffff" opacity={0.9} transform={`rotate(18 ${-u(R * 0.42)} ${-u(R * 0.15)})`} />
                          <circle cx={-u(R * 0.36)} cy={u(R * 0.38)} r={u(R * 0.08)} fill="#ffffff" opacity={0.85} />
                          <ellipse cx={u(R * 0.2)} cy={u(R * 0.55)} rx={u(R * 0.5)} ry={u(R * 0.2)} fill={P.bigDropDk} opacity={0.3} />
                        </g>
                      </g>
                    );
                  })() : null}
                  {/* THE SPLASH: a round water CROWN (round bulbs on a cup) bursting up, a flat round splat, a ring and round droplets flying out
                      sideways (kept low: the "SPLASH!" tag sits on the bubble's top rim) */}
                  {Dr.splash > 0.01 ? (() => {
                    const q = (f - SPLASH_F) / 16, e = Dr.splash, c = clamp((f - SPLASH_F + 1) / 5, 0, 1), cw = 0.45 + 0.75 * ease(c) + 0.25 * Math.min(1, q), ch = 0.66 * Math.sin(Math.PI * clamp((f - SPLASH_F + 1) / 16, 0, 1));
                    const crown = clamp(1.4 - q, 0, 1);
                    return (
                      <g>
                        {f - SPLASH_F < 3 ? <ellipse cx={0} cy={u(SURF - 0.1)} rx={u(0.7 + 0.45 * (f - SPLASH_F))} ry={u(0.32 + 0.18 * (f - SPLASH_F))} fill="none" stroke="#ffffff" strokeWidth={sw * (2.2 - 0.6 * (f - SPLASH_F))} opacity={1 - 0.3 * (f - SPLASH_F)} /> : null}
                        <ellipse cx={0} cy={u(SURF)} rx={u(0.5 + 1.0 * Math.min(1, q))} ry={u(0.11 + 0.08 * Math.min(1, q))} fill="none" stroke={P.splashRing} strokeWidth={sw * 1.4 * e} opacity={e} />
                        {crown > 0.01 ? (
                          <g opacity={crown}>
                            <path d={`M${-u(cw)} ${u(SURF)} Q${-u(cw * 0.9)} ${u(SURF - ch)} ${-u(cw * 0.78)} ${u(SURF - ch)} L${u(cw * 0.78)} ${u(SURF - ch)} Q${u(cw * 0.9)} ${u(SURF - ch)} ${u(cw)} ${u(SURF)} Z`} fill={P.bigDrop} stroke={P.thoughtRim} strokeWidth={sw * 0.8} strokeLinejoin="round" />
                            {[-0.78, -0.4, 0, 0.4, 0.78].map((x, i) => <g key={i}><circle cx={u(x * cw)} cy={u(SURF - ch - 0.06 - (i % 2) * 0.08)} r={u(0.085 + 0.02 * (i % 2))} fill={P.bigDrop} stroke={P.thoughtRim} strokeWidth={sw * 0.55} /><circle cx={u(x * cw - 0.03)} cy={u(SURF - ch - 0.09 - (i % 2) * 0.08)} r={u(0.03)} fill="#ffffff" /></g>)}
                            <ellipse cx={-u(cw * 0.45)} cy={u(SURF - ch * 0.45)} rx={u(0.06)} ry={u(ch * 0.22 + 0.02)} fill="#ffffff" opacity={0.7} />
                          </g>
                        ) : null}
                        <ellipse cx={0} cy={u(SURF - 0.02)} rx={u(0.4 + 0.35 * Math.min(1, q))} ry={u(0.1)} fill={P.bigDrop} stroke={P.thoughtRim} strokeWidth={sw * 0.7} opacity={clamp(e * 1.4, 0, 1)} />
                        {Array.from({ length: 10 }, (_, i) => {
                          const sd = i % 2 ? 1 : -1, j = Math.floor(i / 2), v = 1.1 + 0.45 * hs(i, 41), qq = Math.min(q, 1.25);
                          const x = sd * (0.3 + (0.9 + 0.35 * j) * v * qq), y = SURF - 0.1 - (0.85 - 0.12 * j) * v * qq + 1.2 * qq * qq;
                          const rr = (0.08 + 0.05 * hs(i, 42)) * (1 - 0.45 * Math.min(1, q));
                          return <g key={i} opacity={clamp(e * 1.6, 0, 1)}><circle cx={u(x)} cy={u(y)} r={u(rr)} fill={P.bigDrop} stroke={P.thoughtRim} strokeWidth={sw * 0.45} /><circle cx={u(x - rr * 0.3)} cy={u(y - rr * 0.3)} r={u(rr * 0.3)} fill="#ffffff" /></g>;
                        })}
                      </g>
                    );
                  })() : null}
              </g>
            ) : null}
            {/* (QA fix A4) the in-bubble tags are drawn OVER the giant drop + its splash: the drop emerges from under "SPLASH!" and never
                covers a letter */}
            <InTag text="SPLASH!" k={Lb.splash} tag={P.splashTag} ink={P.splashInk} />
            <InTag text="BUBBLES!" k={Lb.bubbles} tag={P.bubblesTag} ink={P.bubblesInk} />
          </g>
        </g>
      </svg>
      <LabelOnBubble id="shark" />
    </AbsoluteFill>
  );
};
