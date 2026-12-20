// OWNER: agent b (overlays). THE THOUGHT BUBBLE = THE MEME "THE DROP TEST" (shot 3; wired by the lead in Slowtime.tsx above the labels).
//   THE BUBBLE (story thoughtAt.k; THOUGHT_SCR = the wish): a big round fluffy THOUGHT CLOUD (12 round lobes, white, a thick ink rim, a soft
//     drop shadow) above BEAN + PAL, its tail = 3 shrinking round dots down toward BEAN's live head. Pops 299-305, SETTLED from 305, held to
//     657, out 657-663 (swell + fade). Laid out ONCE (static) as the biggest cloud clear of every face (thoughtLay).
//   Inside, each scene sits on its own soft backdrop (a pale sky + a round green hill for THE DROP TEST, a soft pink "mind" glow for THE
//     MEMORY) so the white coats / photo cards / magnifier read against it at phone size. All contents are laid out in U = A / 2.5 (the cloud's
//     half width / 2.5; y spans +-2.5 x CLOUD_AR U), so they scale with the cloud.
//   SCENE 1 THE DROP TEST (thoughtAt.drop 301-538): THE TOWER (a fat stack of round discs + a dome + a round platform, grows up from its base:
//     towerAt.k); THE CUSHION (a huge puffy round cushion, squash on LAND_F / LAND2_F + round boing rings; no net); THE VOLUNTEER (orange round
//     helmet, teal suit, legs together as ONE block, round shoes; nervous bob on the platform, steps off ON 316, falls with short bent arms OUT
//     at shoulder height + OPEN four-lobe palms splayed outward, cheeks puffed, a small dark "o", round hair puffs + round wind puffs streaming
//     past; BOING 350, bounce, lands 420, settles 440 standing; squints at his wrist 436-500 with ONE short bent arm at chest-side height);
//     THE WATCH INSET (378-506: a round magnifier joined to the wrist by three round dots; a wrist + strap + round watch with the flickering,
//     motion-blurred 2-digit readout = THE WRIST DIGITS LABEL); THE SCIENTISTS (5 tiny beans in white lab coats, round blank clipboards tucked
//     under the arm at shoulder height; lean in + look up 470-502; THE SHRUG 504-530: shoulders up, heads sink + tilt, brows up, flat mouths,
//     arms hanging; NO raised hands); "100 FT" (from 330, ON 340, to 372) + "7? 3? 9?" (from 384, ON 392, to 432) as tags in the cloud's
//     upper right (never over the fall), cap >= 6 % of the frame height.
//   SCENE 2 THE MEMORY (thoughtAt.mem 534-663): THE BRAIN (round pink-orange lobes, curly folds, dot eyes, rosy cheeks, a tiny round cap,
//     NO ARMS, ALWAYS a closed mouth; "nope" shake 548-570, squints on each flash, proud 604-640, WOW eyes 624-656); THE CAMERA (floating, round
//     lens + round flash bulb, a round white burst ON each PHOTO_CLICKS, round "telekinesis" twinkles from the brain); THE PHOTO CARDS (round-
//     cornered white cards with tiny drawn scenes: ball, face, sun, tower, clock; no text) flying onto a growing WOBBLY STACK; THE DIAL (a round
//     dial, green -> gold -> pink arc, a small dot "short" end + a big dot "long" end, ONE fat round-ended wedge pointer, a round hub; swings
//     622-638, settled ON 639, gold glow + round twinkles).
// Rules: never over a face; the watermark corner + the hook band stay clear; no open mouth; nothing tube-, pipe-, rope- or stick-shaped; the
// only text = the two labels ("100 FT", "7? 3? 9?") + the watch digits.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { thoughtAt, towerAt, fallAt, watchAt, scientistsAt, brainAt, photosAt, dialAt, labelsAt, ovOp, SL_PAL, THOUGHT_SCR, FPS } from "./story";
import { OW, OH, snap, facesOver, faceOf, bodiesOver, CAP_BAND, Rect, hits, Word, textW, fsForCap, MIN_CAP, hs } from "./ov_kit";
import { headScr } from "./cast";

const P = SL_PAL;
const INK_W = 11;
const SKIN = "#ffdcc0";
const SHOT = 3, F0 = 299, F1 = 663;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const sm = (x: number) => { const v = clamp(x, 0, 1); return v * v * (3 - 2 * v); };
/** the cloud: half width A, half height Bh = CLOUD_AR x A (tall enough for the tower + the fall) */
const CLOUD_AR = 0.74;
/** the cloud's 12 round lobes on an oval (outer edge = A x Bh) */
const lobes = (A: number, Bh: number) => Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 + 0.13, r = Bh * (0.27 + 0.05 * ((i * 7) % 3));
  return { x: Math.cos(a) * (A - r), y: Math.sin(a) * (Bh - r), r };
});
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
/** THE BUBBLE's layout (once; static on the hold): the BIGGEST cloud clear of every face (+ every body when it can) over 299-663, its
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
    console.warn("ov thought: no clear spot for the bubble");
  }
  const { x, y, A } = pick!;
  LAY = { x, y, A, Bh: A * CLOUD_AR, U: A / 2.5, side: Math.sign(x - hd[0]) || 1 };
  return LAY;
};

// ---------------- THE LIVE TAIL (Tripback A5) ----------------
type Dot = [number, number, number];
/** a face box (screen px, 1080 x 1920) from a live head [x, y, r] */
const faceBox = (h: number[]): Rect => ({ x0: h[0] - h[2] * 1.1, x1: h[0] + h[2] * 1.1, y0: h[1] - h[2] * 1.15, y1: h[1] + h[2] * 1.0 });
const okHead = (h: number[]) => isFinite(h[0] + h[1] + h[2]) && h[2] > 0 && h[2] < OW * 0.45;
/** the tail dots at frame f: from the cloud's rim to just off BEAN's live head-top corner (the near corner; else the far one; else shorter) */
export const tailAt = (f: number): Dot[] => {
  const L = thoughtLay(), t = f / FPS;
  const hd = headScr(SHOT, t, "bean").map((v) => v * 0.75);
  if (!okHead(hd)) return [];
  const others = (["pal"] as const).map((w) => headScr(SHOT, t, w).map((v) => v * 0.75)).filter(okHead).map(faceBox);
  const own: Rect = { x0: hd[0] - hd[2] * 1.05, x1: hd[0] + hd[2] * 1.05, y0: hd[1] - hd[2] * 1.0, y1: hd[1] + hd[2] * 1.0 };
  const k = Math.max(0.8, L.A / (0.3 * OW));
  const make = (side: number, reach: number): Dot[] => {
    const hx = hd[0] + side * hd[2] * 0.62, hy = hd[1] - hd[2] * 1.28;
    const ang = Math.atan2((hy - L.y) / L.Bh, (hx - L.x) / L.A);
    const sx = L.x + Math.cos(ang) * L.A * 0.97, sy = L.y + Math.sin(ang) * L.Bh * 0.97;
    if ((hx - L.x) ** 2 / L.A ** 2 + (hy - L.y) ** 2 / L.Bh ** 2 < 1.05) return [];
    return ([[0.2, 30], [0.5, 20], [0.8, 12]] as const).map(([u, r]) => [sx + (hx - sx) * u * reach, sy + (hy - sy) * u * reach, r * k] as Dot);
  };
  const clear = (D: Dot[]) => D.every(([x, y, r]) => { const R = { x0: x - r, x1: x + r, y0: y - r, y1: y + r }; return !hits(R, own, 6) && !others.some((o) => hits(R, o, 6)); });
  for (const [sd, reach] of [[L.side, 1], [-L.side, 1], [L.side, 0.72], [-L.side, 0.72], [L.side, 0.5]] as const) {
    const D = make(-sd, reach);
    if (D.length && clear(D)) return D;
  }
  return make(-L.side, 0.72).filter((d) => clear([d]));
};

// ---------------- the scene anchors (cloud-local, in U) ----------------
/** the floor (feet line), THE TOWER (x, half width, top), THE PLATFORM (centre x, half width), the fall column x, THE CUSHION (half width,
 *  top), THE WATCH INSET (centre, radius), THE SCIENTISTS' x's; THE MEMORY: THE BRAIN, THE CAMERA, THE STACK x, THE DIAL */
const GY = 1.22, TW_X = -1.62, TW_R = 0.3, TW_TOP = -0.7, PL_X = -1.24, PL_R = 0.5, VX = -0.95, CU_R = 0.86, CU_T = 0.5;
const WI_X = 1.0, WI_Y = -0.44, WI_R = 0.72, SC_XS = [0.32, 1.0, 1.68];
/** (QA B6) three scientists, spaced wider than a coat (no overlap), each with its own look (SC_LOOK: the style index; no goggles) */
const SC_LOOK = [1, 2, 4];
const BR_X = -1.0, BR_Y = 0.28, CAM_X = 0.02, CAM_Y = -1.0, PH_X = 0.52, DL_X = 1.64, DL_Y = -0.36, DL_R = 0.6;
/** the in-bubble tags straddle the cloud's TOP rim (mostly above it: the fall + the bounce stay below their bottom edge); "100 FT"'s left
 *  edge keeps right of the fall column (TAG_L), "7? 3? 9?" centres over the inset side (TAG_C) */
const TAG_L = -0.5, TAG_C = 0.6;

// ---------------- THE IN-BUBBLE TAGS ("100 FT", "7? 3? 9?") ----------------
const TAG_CAP = MIN_CAP + 0.6;
/** per tag: the horizontal squeeze, the word gap (em) and the side padding (x cap): "7? 3? 9?" is set tight so it fits the free strip RIGHT
 *  of the watermark corner (above the cloud: the bounce + the inset stay clear below it) */
const TAG_SET: Record<string, { sx: number; gap: number; pad: number }> = { "100 FT": { sx: 0.88, gap: 0.184, pad: 0.31 }, "7? 3? 9?": { sx: 0.8, gap: 0.16, pad: 0.12 } };
/** a tag's words + their left offsets (px, from the tag's text left edge) and the text width */
const tagWords = (text: string, cap: number) => {
  const S = TAG_SET[text], fs = fsForCap(cap), out: { s: string; x: number }[] = [];
  let x = 0;
  for (const wd of text.split(" ")) { out.push({ s: wd, x }); x += textW(wd, fs) * S.sx + S.gap * fs * S.sx; }
  return { words: out, tw: x - S.gap * fs * S.sx };
};
/** a tag's cloud-local centre + half sizes: straddling the cloud's TOP rim on the right (left edge just right of the fall column), kept
 *  inside 0.075-0.925 of the frame width, below 0.025 of the height and off the watermark corner (slid right of it first, else pushed down) */
const tagGeo = (text: string) => {
  const L = thoughtLay(), U = L.U, cap = TAG_CAP, S = TAG_SET[text];
  const { tw } = tagWords(text, cap), w = tw + 2 * S.pad * cap, h = cap * 1.58;
  const hw = w / 2 + INK_W, hh = h / 2 + INK_W;
  let x = text === "100 FT" ? TAG_L * U + hw : TAG_C * U, y = -L.Bh - 0.3 * h;
  x = clamp(L.x + x, 0.075 * OW + hw, 0.925 * OW - hw) - L.x;
  y = Math.max(L.y + y, 0.025 * OH + hh) - L.y;
  const box = () => ({ x0: L.x + x - hw, x1: L.x + x + hw, y0: L.y + y - hh, y1: L.y + y + hh });
  if (hits(box(), WMP, 4)) {
    const xr = WMP.x1 + 6 + hw;
    if (xr + hw <= 0.93 * OW) x = xr - L.x;
    else y = WMP.y1 + hh + 6 - L.y;
  }
  return { x, y, w, h, hw, hh, tw, cap };
};

/** the bubble's screen boxes (ov_labels keeps every shot-3 label off them): the cloud, its tail and the two in-bubble tags */
let RECTS: Rect[] | null = null;
export const thoughtRects = (): Rect[] => {
  if (RECTS) return RECTS;
  const L = thoughtLay(), out: Rect[] = [{ x0: L.x - L.A - INK_W, x1: L.x + L.A + INK_W, y0: L.y - L.Bh - INK_W, y1: L.y + L.Bh + INK_W + 14 }];
  for (const tx of ["100 FT", "7? 3? 9?"]) { const g = tagGeo(tx); out.push({ x0: L.x + g.x - g.hw, x1: L.x + g.x + g.hw, y0: L.y + g.y - g.hh, y1: L.y + g.y + g.hh }); }
  for (let f = F0 + 6; f <= 657; f += 8) for (const [x, y, r] of tailAt(f)) out.push({ x0: x - r - 6, x1: x + r + 6, y0: y - r - 6, y1: y + r + 6 });
  RECTS = out;
  return out;
};

// ---------------- drawing helpers (px; every shape has an ink rim) ----------------
type PT = [number, number];
/** a short bent limb: an ink stroke under a colour stroke (round caps + joins) */
const Limb: React.FC<{ pts: PT[]; w: number; fill: string; sw: number }> = ({ pts, w, fill, sw }) => {
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={P.thoughtRim} strokeWidth={w + 2 * sw} />
      <path d={d} stroke={fill} strokeWidth={w} />
    </g>
  );
};
/** an OPEN four-lobe palm (a round palm + four equal round finger lobes fanned evenly toward angle `a`): never a lone digit */
const OpenPalm: React.FC<{ x: number; y: number; r: number; a: number; sw: number }> = ({ x, y, r, a, sw }) => {
  const L = [-0.95, -0.32, 0.32, 0.95].map((o) => [x + Math.cos(a + o) * r * 0.92, y + Math.sin(a + o) * r * 0.92] as PT);
  return (
    <g>
      {L.map(([px, py], i) => <circle key={"o" + i} cx={px} cy={py} r={r * 0.46} fill={SKIN} stroke={P.thoughtRim} strokeWidth={sw} />)}
      <circle cx={x} cy={y} r={r} fill={SKIN} stroke={P.thoughtRim} strokeWidth={sw} />
      {L.map(([px, py], i) => <circle key={"f" + i} cx={px + (x - px) * 0.25} cy={py + (y - py) * 0.25} r={r * 0.4} fill={SKIN} />)}
    </g>
  );
};
/** a round puff (white, ink rim) */
const Puff: React.FC<{ x: number; y: number; r: number; sw: number; op?: number; fill?: string }> = ({ x, y, r, sw, op = 1, fill = P.puff }) =>
  r > 0.5 && op > 0.01 ? <circle cx={x} cy={y} r={r} fill={fill} stroke={P.thoughtRim} strokeWidth={sw * 0.8} opacity={op} /> : null;

// ---------------- THE VOLUNTEER (origin = between the feet; units u) ----------------
type VolPose = { air: number; look: number; step: number; land: number; bob: number; nerv: number; rise: number };
/** his arm joints (u, relative to the feet) for side sd: hanging (rest) -> OUT at shoulder height, bent (air); his screen-right arm bends in
 *  at chest-side height on the wrist look */
const armOf = (sd: number, air: number, look: number) => {
  const kk = sd > 0 ? look * (1 - air) : 0;
  const sh: PT = [sd * 0.15, -0.47];
  const mix = (a: PT, b: PT, c: PT): PT => [a[0] + (b[0] - a[0]) * air + (c[0] - a[0]) * kk, a[1] + (b[1] - a[1]) * air + (c[1] - a[1]) * kk];
  // (QA A3) airborne: SHORT + BENT, the elbow dipping below the shoulder, the hand back up AT shoulder height and out to the side
  const el = mix([sd * 0.21, -0.38], [sd * 0.27, -0.39], [sd * 0.27, -0.36]);
  const hd = mix([sd * 0.22, -0.27], [sd * 0.37, -0.5], [sd * 0.2, -0.45]);
  const wr: PT = [el[0] + (hd[0] - el[0]) * 0.72, el[1] + (hd[1] - el[1]) * 0.72];
  return { sh, el, hd, wr, open: air > 0.5 };
};
const Volunteer: React.FC<{ x: number; y: number; U: number; sw: number; p: VolPose }> = ({ x, y, U, sw, p }) => {
  const u = (v: number) => v * U;
  const sq = 1 - 0.22 * p.land, lean = 9 * p.step;
  const air = p.air, look = p.look;
  const arms = [armOf(-1, air, look), armOf(1, air, look)];
  const hy = -0.72;
  const eyesWide = air > 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${1 + 0.12 * p.land} ${sq})`}>
      {/* round hair puffs under the helmet: streaming UP while airborne */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <circle cx={u(sd * 0.17)} cy={u(hy - 0.02 - 0.1 * air)} r={u(0.06)} fill={P.palHair} stroke={P.thoughtRim} strokeWidth={sw * 0.8} />
          {air > 0.5 ? <circle cx={u(sd * 0.2)} cy={u(hy - 0.17 - 0.03 * Math.sin(p.bob * 3))} r={u(0.045)} fill={P.palHair} stroke={P.thoughtRim} strokeWidth={sw * 0.8} /> : null}
        </g>
      ))}
      {/* round shoes + the legs (ONE flat block: legs together) */}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={u(sd * 0.07)} cy={u(-0.035)} rx={u(0.08)} ry={u(0.048)} fill={P.helmetDk} stroke={P.thoughtRim} strokeWidth={sw} />)}
      <rect x={u(-0.12)} y={u(-0.25)} width={u(0.24)} height={u(0.2)} rx={u(0.05)} fill={P.suitDk} stroke={P.thoughtRim} strokeWidth={sw} />
      {/* the arms behind the body */}
      {arms.map((a, i) => <Limb key={i} pts={[a.sh, a.el, a.hd].map(([px, py]) => [u(px), u(py)] as PT)} w={u(0.085)} fill={P.suit} sw={sw} />)}
      {/* the suit body + a round badge */}
      <rect x={u(-0.165)} y={u(-0.56)} width={u(0.33)} height={u(0.36)} rx={u(0.12)} fill={P.suit} stroke={P.thoughtRim} strokeWidth={sw} />
      <circle cx={u(0.06)} cy={u(-0.43)} r={u(0.045)} fill={P.towerB} stroke={P.thoughtRim} strokeWidth={sw * 0.7} />
      {/* the hands: open four-lobe palms splayed OUTWARD in the air; round paddles otherwise; the round watch on his screen-right wrist */}
      {arms.map((a, i) => {
        const sd = i ? 1 : -1;
        return a.open
          ? <OpenPalm key={i} x={u(a.hd[0] + sd * 0.05)} y={u(a.hd[1] - 0.01)} r={u(0.075)} a={sd > 0 ? -0.55 : Math.PI + 0.55} sw={sw * 0.8} />
          : <circle key={i} cx={u(a.hd[0])} cy={u(a.hd[1] + 0.02)} r={u(0.055)} fill={SKIN} stroke={P.thoughtRim} strokeWidth={sw * 0.8} />;
      })}
      <circle cx={u(arms[1].wr[0])} cy={u(arms[1].wr[1])} r={u(0.042)} fill={P.watch} stroke={P.thoughtRim} strokeWidth={sw * 0.6} />
      {/* the head (tilts down to the wrist on the look) */}
      <g transform={`rotate(${14 * look} 0 ${u(-0.56)})`}>
        <circle cx={0} cy={u(hy)} r={u(0.17)} fill={SKIN} stroke={P.thoughtRim} strokeWidth={sw} />
        {/* the round helmet (above the brows: the face stays whole) */}
        <path d={`M${u(-0.19)} ${u(hy - 0.05)} C${u(-0.2)} ${u(hy - 0.3)} ${u(0.2)} ${u(hy - 0.3)} ${u(0.19)} ${u(hy - 0.05)} Q0 ${u(hy - 0.1)} ${u(-0.19)} ${u(hy - 0.05)} Z`} fill={P.helmet} stroke={P.thoughtRim} strokeWidth={sw} strokeLinejoin="round" />
        <ellipse cx={u(-0.07)} cy={u(hy - 0.19)} rx={u(0.05)} ry={u(0.025)} fill="#ffffff" opacity={0.75} transform={`rotate(-20 ${u(-0.07)} ${u(hy - 0.19)})`} />
        <path d={`M${u(-0.02)} ${u(hy - 0.235)} Q${u(0.06)} ${u(hy - 0.23)} ${u(0.12)} ${u(hy - 0.17)}`} fill="none" stroke={P.helmetDk} strokeWidth={u(0.035)} strokeLinecap="round" />
        {/* cheeks (PUFFED while falling) */}
        {[-1, 1].map((sd) => <circle key={sd} cx={u(sd * 0.105)} cy={u(hy + 0.06)} r={u(0.04 + 0.022 * air)} fill={P.cheek} opacity={0.75} />)}
        {/* eyes: happy arcs on a landing, wide round in the air, squint on the look, dots on the platform */}
        {[-1, 1].map((sd) => {
          const ex = u(sd * 0.06 + 0.02 * look), ey = u(hy + 0.015 * look);
          if (p.land > 0.35) return <path key={sd} d={`M${ex - u(0.03)} ${ey + u(0.01)} Q${ex} ${ey - u(0.03)} ${ex + u(0.03)} ${ey + u(0.01)}`} fill="none" stroke={P.thoughtRim} strokeWidth={sw} strokeLinecap="round" />;
          if (eyesWide) return <g key={sd}><circle cx={ex} cy={ey} r={u(0.042)} fill="#ffffff" stroke={P.thoughtRim} strokeWidth={sw * 0.7} /><circle cx={ex} cy={ey + u(0.005)} r={u(0.022)} fill={P.thoughtRim} /><circle cx={ex - u(0.01)} cy={ey - u(0.008)} r={u(0.008)} fill="#ffffff" /></g>;
          if (look > 0.5) return <path key={sd} d={`M${ex - u(0.028)} ${ey} L${ex + u(0.028)} ${ey}`} stroke={P.thoughtRim} strokeWidth={sw * 1.2} strokeLinecap="round" />;
          return <g key={sd}><circle cx={ex} cy={ey} r={u(0.024)} fill={P.thoughtRim} /><circle cx={ex - u(0.008)} cy={ey - u(0.008)} r={u(0.007)} fill="#ffffff" /></g>;
        })}
        {/* worried brows on the platform */}
        {p.nerv > 0.05 ? [-1, 1].map((sd) => <path key={sd} d={`M${u(sd * 0.09)} ${u(hy - 0.045)} L${u(sd * 0.035)} ${u(hy - 0.07)}`} stroke={P.thoughtRim} strokeWidth={sw * 0.9} strokeLinecap="round" opacity={p.nerv} />) : null}
        {/* the mouth: a small dark "o" in the air; a wobbly worried line on the platform; flat on the look; a relieved smile otherwise */}
        {air > 0.5 && p.land < 0.35 ? <ellipse cx={0} cy={u(hy + 0.088)} rx={u(0.026)} ry={u(0.033)} fill={P.oMouth} stroke={P.thoughtRim} strokeWidth={sw * 0.6} />
          : p.nerv > 0.5 ? <path d={`M${u(-0.045)} ${u(hy + 0.09)} q${u(0.022)} ${u(-0.02)} ${u(0.045)} 0 q${u(0.022)} ${u(0.02)} ${u(0.045)} 0`} fill="none" stroke={P.thoughtRim} strokeWidth={sw * 0.9} strokeLinecap="round" />
          : look > 0.5 ? <path d={`M${u(-0.03)} ${u(hy + 0.09)} L${u(0.035)} ${u(hy + 0.085)}`} stroke={P.thoughtRim} strokeWidth={sw * 0.9} strokeLinecap="round" />
          : <path d={`M${u(-0.045)} ${u(hy + 0.07)} Q0 ${u(hy + 0.115)} ${u(0.045)} ${u(hy + 0.07)}`} fill="none" stroke={P.thoughtRim} strokeWidth={sw * 0.9} strokeLinecap="round" />}
        {/* a nervous sweat drop on the platform */}
        {p.nerv > 0.05 ? <path d={`M${u(0.21)} ${u(hy - 0.09)} q${u(0.035)} ${u(0.05)} 0 ${u(0.07)} q${u(-0.035)} ${u(-0.02)} 0 ${u(-0.07)} Z`} fill={P.sweat} stroke={P.thoughtRim} strokeWidth={sw * 0.6} opacity={p.nerv} /> : null}
      </g>
    </g>
  );
};

// ---------------- THE SCIENTISTS (origin = feet; units u x 0.92) ----------------
const HAIR = ["#c8c8d0", "#6a3a24", "#2a1c2a", "#f0c860", "#d0602a"];
const Scientist: React.FC<{ x: number; y: number; U: number; sw: number; i: number; lean: number; shrug: number; dir: number }> = ({ x, y, U, sw, i, lean, shrug, dir }) => {
  const u = (v: number) => v * U * 1.02;
  // (QA B5) a BIG shrug: shoulders right up, the head sinking between them
  const lift = 0.17 * shrug, sink = 0.08 * shrug;
  const tilt = (i % 2 ? 1 : -1) * 18 * shrug + dir * 10 * lean;
  const clip = i === 1 || i === 3;
  const hy = -0.66 + sink;
  const glasses = false;
  const ho = 0.215 + 0.025 * shrug;
  const arm = (sd: number) => <Limb key={sd} pts={[[u(sd * 0.13), u(-0.45 - lift)], [u(sd * 0.2), u(-0.36 - lift * 0.5)], [u(sd * ho), u(-0.27)]]} w={u(0.075)} fill={P.coat} sw={sw * 0.8} />;
  const R = P.thoughtRim;
  return (
    <g transform={`translate(${x} ${y - u(0.03) * shrug}) rotate(${dir * 12 * lean})`}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={u(sd * 0.07)} cy={u(-0.035)} rx={u(0.075)} ry={u(0.045)} fill="#4a3a5a" stroke={R} strokeWidth={sw * 0.8} />)}
      <rect x={u(-0.11)} y={u(-0.2)} width={u(0.22)} height={u(0.16)} rx={u(0.03)} fill="#6a7a9a" stroke={R} strokeWidth={sw * 0.8} />
      {/* the round clipboard tucked under the arm at shoulder height (blank) */}
      {clip ? (
        <g transform={`translate(${u(0.19)} ${u(-0.47 - lift)})`}>
          <circle r={u(0.09)} fill={P.clip} stroke={R} strokeWidth={sw * 0.8} />
          <circle r={u(0.062)} fill="#ffffff" />
          <rect x={u(-0.03)} y={u(-0.11)} width={u(0.06)} height={u(0.04)} rx={u(0.015)} fill={P.clipDk} stroke={R} strokeWidth={sw * 0.6} />
        </g>
      ) : null}
      {/* the coat (shoulders lift on the shrug) */}
      <rect x={u(-0.16)} y={u(-0.53 - lift)} width={u(0.32)} height={u(0.37 + lift)} rx={u(0.11)} fill={P.coat} stroke={R} strokeWidth={sw * 0.8} />
      <path d={`M${u(-0.06)} ${u(-0.5 - lift)} L0 ${u(-0.37)} L${u(0.06)} ${u(-0.5 - lift)}`} fill="none" stroke={P.coatDk} strokeWidth={sw * 0.9} strokeLinejoin="round" strokeLinecap="round" />
      {[-0.31, -0.23].map((yy) => <circle key={yy} cx={0} cy={u(yy)} r={u(0.016)} fill={P.coatDk} />)}
      {arm(-1)}{arm(1)}
      {[-1, 1].map((sd) => <circle key={sd} cx={u(sd * ho)} cy={u(-0.255)} r={u(0.042)} fill={SKIN} stroke={R} strokeWidth={sw * 0.7} />)}
      {/* the head: sinks between the shoulders + tilts on the shrug; tips toward the inset on the lean */}
      <g transform={`rotate(${tilt} 0 ${u(-0.53)})`}>
        {i === 0 ? [-1, 1].map((sd) => <circle key={sd} cx={u(sd * 0.13)} cy={u(hy - 0.02)} r={u(0.055)} fill={HAIR[0]} stroke={R} strokeWidth={sw * 0.7} />) : null}
        {i === 2 ? [-0.09, 0, 0.09].map((dx) => <circle key={dx} cx={u(dx)} cy={u(hy - 0.12)} r={u(0.065)} fill={HAIR[2]} stroke={R} strokeWidth={sw * 0.7} />) : null}
        {i === 1 ? <circle cx={u(0.02)} cy={u(hy - 0.17)} r={u(0.055)} fill={HAIR[1]} stroke={R} strokeWidth={sw * 0.7} /> : null}
        <circle cx={0} cy={u(hy)} r={u(0.14)} fill={SKIN} stroke={R} strokeWidth={sw * 0.8} />
        {i === 1 ? <path d={`M${u(-0.14)} ${u(hy - 0.01)} C${u(-0.15)} ${u(hy - 0.19)} ${u(0.15)} ${u(hy - 0.19)} ${u(0.14)} ${u(hy - 0.01)} Q${u(0.06)} ${u(hy - 0.09)} ${u(-0.14)} ${u(hy - 0.01)} Z`} fill={HAIR[1]} stroke={R} strokeWidth={sw * 0.7} strokeLinejoin="round" /> : null}
        {i === 3 ? <path d={`M${u(-0.15)} ${u(hy + 0.04)} C${u(-0.17)} ${u(hy - 0.2)} ${u(0.17)} ${u(hy - 0.2)} ${u(0.15)} ${u(hy + 0.04)} L${u(0.11)} ${u(hy - 0.03)} Q0 ${u(hy - 0.1)} ${u(-0.11)} ${u(hy - 0.03)} Z`} fill={HAIR[3]} stroke={R} strokeWidth={sw * 0.7} strokeLinejoin="round" /> : null}
        {i === 4 ? <path d={`M${u(-0.13)} ${u(hy - 0.04)} C${u(-0.12)} ${u(hy - 0.2)} ${u(0.12)} ${u(hy - 0.2)} ${u(0.13)} ${u(hy - 0.04)} Q${u(0.04)} ${u(hy - 0.13)} ${u(-0.02)} ${u(hy - 0.08)} Q${u(-0.08)} ${u(hy - 0.12)} ${u(-0.13)} ${u(hy - 0.04)} Z`} fill={HAIR[4]} stroke={R} strokeWidth={sw * 0.7} strokeLinejoin="round" /> : null}
        {[-1, 1].map((sd) => <circle key={sd} cx={u(sd * 0.085)} cy={u(hy + 0.05)} r={u(0.03)} fill={P.cheek} opacity={0.6} />)}
        {[-1, 1].map((sd) => {
          const ex = u(sd * 0.05), ey = u(hy + 0.005);
          return (
            <g key={sd}>
              {shrug > 0.5
                ? <path d={`M${ex - u(0.025)} ${ey} L${ex + u(0.025)} ${ey}`} stroke={R} strokeWidth={sw} strokeLinecap="round" />
                : <circle cx={ex + u(0.01 * dir * lean)} cy={ey - u(0.016 * lean)} r={u(0.021)} fill={R} />}
              {glasses ? <circle cx={ex} cy={ey} r={u(0.045)} fill="#ffffff" fillOpacity={0.25} stroke={R} strokeWidth={sw * 0.6} /> : null}
              {/* brows: way up on the shrug */}
              <path d={`M${ex - u(0.03)} ${ey - u(0.06 + 0.035 * shrug)} Q${ex} ${ey - u(0.08 + 0.04 * shrug)} ${ex + u(0.03)} ${ey - u(0.06 + 0.035 * shrug)}`} fill="none" stroke={R} strokeWidth={sw * 0.8} strokeLinecap="round" />
            </g>
          );
        })}
        {glasses ? <path d={`M${u(-0.007)} ${u(hy)} L${u(0.007)} ${u(hy)}`} stroke={R} strokeWidth={sw * 0.6} /> : null}
        {shrug > 0.3
          ? <path d={`M${u(-0.04)} ${u(hy + 0.075)} L${u(0.04)} ${u(hy + 0.075)}`} stroke={R} strokeWidth={sw * 0.9} strokeLinecap="round" />
          : lean > 0.3
            ? <ellipse cx={0} cy={u(hy + 0.075)} rx={u(0.018)} ry={u(0.022)} fill={P.oMouth} />
            : <path d={`M${u(-0.035)} ${u(hy + 0.06)} Q0 ${u(hy + 0.095)} ${u(0.035)} ${u(hy + 0.06)}`} fill="none" stroke={R} strokeWidth={sw * 0.8} strokeLinecap="round" />}
      </g>
    </g>
  );
};

// ---------------- THE BRAIN (centre = body centre; units u; NO ARMS, closed mouth) ----------------
const BRAIN_LOBES: [number, number, number][] = [[-0.55, -0.12, 0.42], [-0.28, -0.42, 0.42], [0.12, -0.5, 0.42], [0.48, -0.32, 0.42], [0.62, 0.05, 0.38], [0.36, 0.3, 0.42], [-0.05, 0.36, 0.44], [-0.44, 0.26, 0.42]];
const Brain: React.FC<{ U: number; sw: number; no: number; squint: number; proud: number; wow: number; bob: number }> = ({ U, sw, no, squint, proud, wow, bob }) => {
  const u = (v: number) => v * U;
  const stern = Math.min(1, Math.abs(no) * 3) * (1 - squint);
  const R = P.thoughtRim;
  return (
    <g transform={`translate(${u(0.06 * no)} ${u(-0.03 * proud - 0.02 * bob)}) rotate(${9 * no} 0 ${u(0.75)}) scale(${1 - 0.02 * proud} ${1 + 0.05 * proud})`}>
      {BRAIN_LOBES.map(([x, y, r], i) => <circle key={"o" + i} cx={u(x)} cy={u(y)} r={u(r)} fill={P.brain} stroke={R} strokeWidth={sw * 1.2} />)}
      <ellipse cx={0} cy={u(-0.02)} rx={u(0.75)} ry={u(0.55)} fill={P.brain} />
      {BRAIN_LOBES.map(([x, y, r], i) => <circle key={"f" + i} cx={u(x)} cy={u(y)} r={u(r) - sw * 0.6} fill={P.brain} />)}
      {/* the soft top light + the curly folds (round-ended curves) */}
      <ellipse cx={u(-0.25)} cy={u(-0.5)} rx={u(0.28)} ry={u(0.12)} fill={P.brainHi} opacity={0.8} transform={`rotate(-14 ${u(-0.25)} ${u(-0.5)})`} />
      <g fill="none" stroke={P.brainDk} strokeWidth={sw * 1.1} strokeLinecap="round">
        <path d={`M${u(0.04)} ${u(-0.78)} q${u(-0.1)} ${u(0.16)} 0 ${u(0.3)} q${u(0.08)} ${u(0.12)} ${u(-0.02)} ${u(0.22)}`} />
        <path d={`M${u(-0.62)} ${u(-0.2)} q${u(0.14)} ${u(-0.1)} ${u(0.22)} ${u(0.02)} q${u(0.1)} ${u(0.12)} ${u(0.22)} 0`} />
        <path d={`M${u(-0.36)} ${u(-0.62)} q${u(0.06)} ${u(0.14)} ${u(0.2)} ${u(0.12)}`} />
        <path d={`M${u(0.3)} ${u(-0.68)} q${u(0.02)} ${u(0.16)} ${u(0.18)} ${u(0.18)} q${u(0.12)} 0 ${u(0.16)} ${u(0.14)}`} />
        <path d={`M${u(0.56)} ${u(-0.1)} q${u(-0.14)} ${u(-0.02)} ${u(-0.18)} ${u(0.12)}`} />
        <path d={`M${u(-0.7)} ${u(0.24)} q${u(0.1)} ${u(-0.12)} ${u(0.24)} ${u(-0.06)}`} />
      </g>
      {/* THE TINY ROUND CAP (tilted, a round pom) */}
      <g transform={`rotate(14 ${u(0.32)} ${u(-0.82)})`}>
        <path d={`M${u(0.04)} ${u(-0.76)} C${u(0.04)} ${u(-1.06)} ${u(0.6)} ${u(-1.06)} ${u(0.6)} ${u(-0.76)} Z`} fill={P.cap} stroke={R} strokeWidth={sw} strokeLinejoin="round" />
        <ellipse cx={u(0.32)} cy={u(-0.76)} rx={u(0.34)} ry={u(0.06)} fill={P.capDk} stroke={R} strokeWidth={sw} />
        <circle cx={u(0.32)} cy={u(-1.0)} r={u(0.07)} fill={P.towerB} stroke={R} strokeWidth={sw * 0.9} />
        <ellipse cx={u(0.2)} cy={u(-0.9)} rx={u(0.06)} ry={u(0.03)} fill="#ffffff" opacity={0.6} />
      </g>
      {/* the face (low on the body): cheeks, eyes, brows, ALWAYS a closed mouth */}
      {[-1, 1].map((sd) => <circle key={"c" + sd} cx={u(sd * 0.34)} cy={u(0.28)} r={u(0.09 + 0.03 * proud)} fill={P.cheek} opacity={0.8} />)}
      {[-1, 1].map((sd) => {
        const ex = u(sd * 0.2), ey = u(0.12);
        if (squint > 0.3) return <path key={sd} d={`M${ex - u(0.07)} ${ey + u(0.02)} Q${ex} ${ey - u(0.07)} ${ex + u(0.07)} ${ey + u(0.02)}`} fill="none" stroke={R} strokeWidth={sw * 1.3} strokeLinecap="round" />;
        const r = u(0.075 + 0.05 * wow);
        return (
          <g key={sd}>
            <circle cx={ex} cy={ey} r={r} fill={R} />
            <circle cx={ex - r * 0.35} cy={ey - r * 0.35} r={r * 0.36} fill="#ffffff" />
            {wow > 0.2 ? <circle cx={ex + r * 0.35} cy={ey + r * 0.3} r={r * 0.17} fill="#ffffff" /> : null}
          </g>
        );
      })}
      {stern > 0.05 ? [-1, 1].map((sd) => <path key={"b" + sd} d={`M${u(sd * 0.3)} ${u(-0.04)} L${u(sd * 0.11)} 0`} stroke={R} strokeWidth={sw * 1.2} strokeLinecap="round" opacity={stern} />) : null}
      {stern > 0.5
        ? <path d={`M${u(-0.08)} ${u(0.32)} L${u(0.08)} ${u(0.32)}`} stroke={R} strokeWidth={sw * 1.2} strokeLinecap="round" />
        : <path d={`M${u(-0.09 - 0.04 * proud)} ${u(0.28)} Q0 ${u(0.38 + 0.06 * proud)} ${u(0.09 + 0.04 * proud)} ${u(0.28)}`} fill="none" stroke={R} strokeWidth={sw * 1.2} strokeLinecap="round" />}
    </g>
  );
};

// ---------------- THE CAMERA (centre; units u; lens toward the viewer) ----------------
const Camera: React.FC<{ U: number; sw: number; flash: number }> = ({ U, sw, flash }) => {
  const u = (v: number) => v * U, R = P.thoughtRim;
  return (
    <g>
      <rect x={u(-0.12)} y={u(-0.32)} width={u(0.24)} height={u(0.12)} rx={u(0.05)} fill={P.camDk} stroke={R} strokeWidth={sw} />
      <circle cx={u(0.24)} cy={u(-0.24)} r={u(0.05)} fill={P.ballRed} stroke={R} strokeWidth={sw * 0.8} />
      <rect x={u(-0.38)} y={u(-0.24)} width={u(0.76)} height={u(0.48)} rx={u(0.13)} fill={P.camBody} stroke={R} strokeWidth={sw} />
      <circle cx={u(-0.25)} cy={u(-0.13)} r={u(0.06)} fill={P.camFlash} stroke={R} strokeWidth={sw * 0.8} />
      <circle cx={0} cy={u(0.01)} r={u(0.2)} fill={P.camDk} stroke={R} strokeWidth={sw} />
      <circle cx={0} cy={u(0.01)} r={u(0.13)} fill={P.camLens} stroke={R} strokeWidth={sw * 0.8} />
      <circle cx={u(-0.045)} cy={u(-0.035)} r={u(0.04)} fill="#ffffff" opacity={0.9} />
      {/* THE FLASH: a round white burst + a round ring (no rays) */}
      {flash > 0.02 ? (
        <g>
          <circle cx={u(-0.25)} cy={u(-0.13)} r={u(0.12 + 0.5 * flash)} fill={P.camFlash} opacity={0.85 * flash} />
          <circle cx={u(-0.25)} cy={u(-0.13)} r={u(0.06 + 0.22 * flash)} fill="#ffffff" opacity={flash} />
          <circle cx={u(-0.25)} cy={u(-0.13)} r={u(0.3 + 0.55 * (1 - flash))} fill="none" stroke={P.camFlash} strokeWidth={sw * 1.4} opacity={0.8 * flash} />
        </g>
      ) : null}
    </g>
  );
};

// ---------------- THE PHOTO CARD (centre; a tiny drawn scene, no text) ----------------
const CARD_W = 0.68, CARD_H = 0.54;
const Card: React.FC<{ U: number; sw: number; kind: number; rot: number; x: number; y: number; sc?: number; id: string }> = ({ U, sw, kind, rot, x, y, sc = 1, id }) => {
  const u = (v: number) => v * U, w = u(CARD_W), h = u(CARD_H), iw = w - u(0.08), ih = h - u(0.12);
  const ix = -iw / 2, iy = -h / 2 + u(0.04), cx = 0, cy = iy + ih / 2, R = P.thoughtRim, s5 = sw * 0.5;
  const scene = () => {
    switch (kind % 5) {
      case 0: return <g><rect x={ix} y={cy + ih * 0.18} width={iw} height={ih * 0.32} fill={P.lawn} /><circle cx={cx} cy={cy} r={ih * 0.26} fill={P.ballWhite} stroke={R} strokeWidth={s5} /><path d={`M${cx - ih * 0.26} ${cy} A${ih * 0.26} ${ih * 0.26} 0 0 1 ${cx + ih * 0.26} ${cy} Z`} fill={P.ballRed} stroke={R} strokeWidth={s5} /></g>;
      case 1: return <g><circle cx={cx} cy={cy + ih * 0.12} r={ih * 0.34} fill={SKIN} stroke={R} strokeWidth={s5} /><path d={`M${cx - ih * 0.34} ${cy + ih * 0.04} C${cx - ih * 0.36} ${cy - ih * 0.36} ${cx + ih * 0.36} ${cy - ih * 0.36} ${cx + ih * 0.34} ${cy + ih * 0.04} Q${cx} ${cy - ih * 0.08} ${cx - ih * 0.34} ${cy + ih * 0.04} Z`} fill="#6a3a24" /><circle cx={cx - ih * 0.12} cy={cy + ih * 0.12} r={ih * 0.07} fill={R} /><circle cx={cx + ih * 0.12} cy={cy + ih * 0.12} r={ih * 0.07} fill={R} /><circle cx={cx} cy={cy + ih * 0.27} r={ih * 0.06} fill={P.oMouth} /></g>;
      case 2: return <g><circle cx={cx + iw * 0.18} cy={cy - ih * 0.08} r={ih * 0.2} fill={P.towerB} stroke={R} strokeWidth={s5} /><ellipse cx={cx - iw * 0.1} cy={cy + ih * 0.5} rx={iw * 0.55} ry={ih * 0.32} fill={P.lawn} /></g>;
      case 3: return <g><rect x={cx - iw * 0.3} y={cy - ih * 0.36} width={iw * 0.16} height={ih * 0.76} rx={iw * 0.04} fill={P.towerA} /><ellipse cx={cx + iw * 0.12} cy={cy + ih * 0.32} rx={iw * 0.26} ry={ih * 0.12} fill={P.cushion} /><circle cx={cx + iw * 0.1} cy={cy - ih * 0.08} r={ih * 0.1} fill={P.helmet} /></g>;
      default: return <g><circle cx={cx} cy={cy} r={ih * 0.36} fill={P.clockFace} stroke={R} strokeWidth={s5} /><path d={`M${cx} ${cy} L${cx} ${cy - ih * 0.24} M${cx} ${cy} L${cx + ih * 0.16} ${cy + ih * 0.05}`} stroke={R} strokeWidth={sw * 0.6} strokeLinecap="round" /></g>;
    }
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
      <defs><clipPath id={id}><rect x={ix} y={iy} width={iw} height={ih} rx={u(0.02)} /></clipPath></defs>
      <rect x={-w / 2 + u(0.025)} y={-h / 2 + u(0.035)} width={w} height={h} rx={u(0.05)} fill={R} opacity={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={u(0.05)} fill={P.photo} stroke={R} strokeWidth={sw} />
      <g clipPath={`url(#${id})`}>
        <rect x={ix} y={iy} width={iw} height={ih} fill={P.photoSky} />
        {scene()}
      </g>
      <rect x={ix} y={iy} width={iw} height={ih} rx={u(0.02)} fill="none" stroke={R} strokeWidth={s5} />
    </g>
  );
};
/** card i's resting spot on the stack (u) + its tilt (deg): the higher, the more it sways with the wobble */
const stackSpot = (i: number, wob: number): [number, number, number] => [PH_X + (hs(i, 3) - 0.5) * 0.1 + wob * 0.012 * i, GY - CARD_H / 2 - 0.02 - i * 0.125, (hs(i, 7) - 0.5) * 16 + wob * 1.2 * i];

// ---------------- THE DIAL (centre; units u) ----------------
const Dial: React.FC<{ U: number; sw: number; a: number; glow: number }> = ({ U, sw, a, glow }) => {
  const u = (v: number) => v * U, R = u(DL_R), rt = R * 0.68, tw = R * 0.2, K = P.thoughtRim;
  const pt = (q: number) => [Math.sin(q) * rt, -Math.cos(q) * rt];
  const arc = (a0: number, a1: number) => { const [x0, y0] = pt(a0), [x1, y1] = pt(a1); return `M${x0} ${y0} A${rt} ${rt} 0 0 1 ${x1} ${y1}`; };
  const A0 = (-80 * Math.PI) / 180, A1 = (80 * Math.PI) / 180, seg = (A1 - A0) / 3;
  return (
    <g>
      {glow > 0.01 ? <circle r={R * 1.35} fill={P.glowGold} opacity={0.45 * glow} /> : null}
      {glow > 0.01 ? [0, 1, 2, 3, 4, 5].map((i) => { const q = (i / 6) * Math.PI * 2 + 0.3, rr = R * (1.25 + 0.12 * Math.sin(i * 2.1)); return <circle key={i} cx={Math.cos(q) * rr} cy={Math.sin(q) * rr} r={u(0.05) * glow} fill="#ffffff" stroke={K} strokeWidth={sw * 0.5} />; }) : null}
      <circle cx={u(0.03)} cy={u(0.05)} r={R} fill={K} opacity={0.22} />
      <circle r={R} fill={P.dialFace} stroke={K} strokeWidth={sw * 1.3} />
      {/* the track: ink under, then green -> gold -> pink (round caps) */}
      <path d={arc(A0, A1)} fill="none" stroke={K} strokeWidth={tw + 2 * sw} strokeLinecap="round" />
      <path d={arc(A0, A0 + seg)} fill="none" stroke={P.dialA} strokeWidth={tw} strokeLinecap="round" />
      <path d={arc(A1 - seg, A1)} fill="none" stroke={P.dialC} strokeWidth={tw} strokeLinecap="round" />
      <path d={arc(A0 + seg - 0.02, A1 - seg + 0.02)} fill="none" stroke={P.dialB} strokeWidth={tw} />
      {/* the ends: a small dot ("short") + a big dot ("long") */}
      <circle cx={-R * 0.5} cy={R * 0.4} r={R * 0.07} fill={P.dialA} stroke={K} strokeWidth={sw * 0.7} />
      <circle cx={R * 0.5} cy={R * 0.4} r={R * 0.14} fill={P.dialC} stroke={K} strokeWidth={sw * 0.7} />
      {/* ONE fat round-ended wedge pointer + the round hub */}
      <g transform={`rotate(${-80 + 160 * a})`}>
        <path d={`M${-R * 0.13} 0 L${-R * 0.06} ${-R * 0.6} A${R * 0.06} ${R * 0.06} 0 0 1 ${R * 0.06} ${-R * 0.6} L${R * 0.13} 0 Z`} fill={P.pointer} stroke={K} strokeWidth={sw * 0.6} strokeLinejoin="round" />
      </g>
      <circle r={R * 0.17} fill={P.pointer} stroke={K} strokeWidth={sw * 0.6} />
      <circle cx={-R * 0.05} cy={-R * 0.05} r={R * 0.05} fill="#ffffff" opacity={0.7} />
    </g>
  );
};

const InTag: React.FC<{ text: string; k: number; tag: string; ink: string; nub?: PT; sw: number }> = ({ text, k, tag, ink, nub, sw }) => {
  if (k <= 0.001) return null;
  const g = tagGeo(text), tight = TAG_SET[text].pad < 0.25, rx = g.h * (tight ? 0.3 : 0.42);
  return (
    <g transform={`translate(${g.x} ${g.y}) scale(${snap(k)})`} opacity={ovOp(k)}>
      {/* a round pointer: two round dots toward what it names */}
      {nub ? [0.5, 0.78].map((q, i) => <circle key={i} cx={(nub[0] - g.x) * q} cy={(nub[1] - g.y) * q} r={(1 - q) * 34 + 7} fill={tag} stroke={P.labelInk} strokeWidth={sw * 1.1} />) : null}
      <rect x={-g.w / 2 + 8} y={-g.h / 2 + 12} width={g.w} height={g.h} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx={rx} fill={tag} stroke={P.labelInk} strokeWidth={INK_W} />
      {tight ? null : <rect x={-g.w / 2 + 13} y={-g.h / 2 + 13} width={g.w - 26} height={g.h - 26} rx={rx * 0.75} fill="none" stroke={P.labelBg} strokeWidth={5} opacity={0.7} />}
      {tagWords(text, g.cap).words.map((wd, i) => <Word key={i} s={wd.s} x={-g.tw / 2 + wd.x} y={2} cap={g.cap} fill={ink} sx={TAG_SET[text].sx} />)}
    </g>
  );
};

/** the watch readout (two digits from the flick count; never "69") */
const digitsAt = (flick: number) => {
  const s = `${Math.floor(hs(flick, 1) * 10)}${Math.floor(hs(flick, 2) * 10)}`;
  return s === "69" ? "64" : s;
};

export const Thought: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const T = thoughtAt(t);
  if (T.k <= 0.001) return null;
  const Tw = towerAt(t), Fa = fallAt(t), Wa = watchAt(t), Sc = scientistsAt(t), Bn = brainAt(t), Ph = photosAt(t), Dl = dialAt(t), Lb = labelsAt(t);
  const L = thoughtLay(), k = snap(T.k), { A, Bh, U } = L;
  const u = (v: number) => v * U;
  const sw = clamp(U * 0.042, 4, 8);
  const lb = lobes(A, Bh);
  const kx = snap(Math.min(k, Math.max(1, (0.86 * OW) / (2 * A + 2 * INK_W)))), ky = k;
  const tail = tailAt(f);
  // ---- the drop-test geometry this frame ----
  const towK = Tw.k, platY = GY - (GY - TW_TOP) * towK;
  const cuK = Tw.cushion, cuSy = cuK * (1 + Tw.sq), cuSx = cuK * (1 - 0.5 * Tw.sq);
  const cuTop = GY - (GY - CU_T) * Math.max(0.3, cuSy);
  const feetY = cuTop + 0.04 + (platY - cuTop - 0.04) * Fa.h;
  const vel = fallAt(t + 1 / FPS).h - fallAt(t - 1 / FPS).h;
  const nerv = Fa.stand * sm((f - 305) / 4);
  const vp: VolPose = { air: Fa.air, look: Fa.look, step: Fa.step, land: Fa.land, bob: f / 4, nerv, rise: vel };
  const bobY = Fa.stand ? -0.015 * Math.abs(Math.sin(f * 0.55)) : 0;
  const wr = armOf(1, Fa.air, Fa.look).wr;
  const wx = VX + wr[0], wy = feetY + bobY + wr[1];
  const digits = digitsAt(Wa.flick), digitsPrev = digitsAt(Wa.flick - 1), dCap = u(0.24);
  const scDir = (i: number) => Math.sign(WI_X - SC_XS[i]) || 0;
  // ---- the memory scene ----
  const camBob = Math.sin(f * 0.18) * 0.04;
  const squint = Bn.flash > 0.3 ? 1 : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <clipPath id="slThoughtIn"><ellipse cx={0} cy={0} rx={A - Bh * 0.3} ry={Bh * 0.72} />{lb.map((l, i) => <circle key={i} cx={l.x} cy={l.y} r={l.r - INK_W / 2} />)}</clipPath>
          <clipPath id="slThInset"><circle cx={0} cy={0} r={u(WI_R) - sw * 0.75} /></clipPath>
          <radialGradient id="slThSky" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="#d6eeff" /><stop offset="74%" stopColor="#cbe6ff" /><stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="slThMind" cx="45%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffdde8" /><stop offset="72%" stopColor="#ffe8f0" /><stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </radialGradient>
          <filter id="slThBlur" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation={`${(0.6 + 1.2 * Wa.blur).toFixed(2)} ${(2 + 5 * Wa.blur).toFixed(2)}`} /></filter>
        </defs>
        <g opacity={ovOp(T.k)}>
          {tail.map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x + 5} cy={y + 8} r={r * Math.min(1, k)} fill={P.thoughtRim} opacity={0.22} />
              <circle cx={x} cy={y} r={r * Math.min(1, k)} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W - 2 - i * 2} />
            </g>
          ))}
          <g transform={`translate(${L.x} ${L.y}) scale(${kx} ${ky})`}>
            {lb.map((l, i) => <circle key={"s" + i} cx={l.x + 9} cy={l.y + 15} r={l.r} fill={P.thoughtRim} opacity={0.22} />)}
            {lb.map((l, i) => <circle key={"o" + i} cx={l.x} cy={l.y} r={l.r} fill={P.thought} stroke={P.thoughtRim} strokeWidth={INK_W} />)}
            <ellipse rx={A - Bh * 0.3} ry={Bh * 0.72} fill={P.thought} />
            {lb.map((l, i) => <circle key={"i" + i} cx={l.x} cy={l.y} r={l.r - INK_W / 2} fill={P.thought} />)}
            <g clipPath="url(#slThoughtIn)">
              {/* ---- SCENE 1: THE DROP TEST ---- */}
              {T.drop > 0.001 ? (
                <g opacity={clamp(T.drop * 1.5, 0, 1)} transform={`scale(${f < 530 ? 1 : 0.85 + 0.15 * T.drop})`}>
                  <ellipse cx={0} cy={0} rx={A * 0.98} ry={Bh * 0.96} fill="url(#slThSky)" />
                  {/* the round green hill (the floor) */}
                  <ellipse cx={0} cy={u(GY + 0.62)} rx={u(2.7)} ry={u(0.72)} fill={P.lawn} stroke={P.thoughtRim} strokeWidth={sw} />
                  <ellipse cx={u(-0.3)} cy={u(GY + 0.18)} rx={u(1.6)} ry={u(0.12)} fill={P.lawnHi} opacity={0.6} />
                  {/* THE TOWER (grows up from its base): a fat stack of round discs, a dome, the round platform */}
                  {towK > 0.01 ? (
                    <g transform={`translate(${u(TW_X)} ${u(GY)}) scale(1 ${snap(towK)}) translate(${-u(TW_X)} ${-u(GY)})`}>
                      <ellipse cx={u(TW_X + 0.05)} cy={u(GY)} rx={u(TW_R * 1.5)} ry={u(0.07)} fill={P.thoughtRim} opacity={0.18} />
                      {Array.from({ length: 6 }, (_, i) => {
                        const hgt = (GY - TW_TOP) / 6, y0 = GY - (i + 1) * hgt, r = TW_R * (i % 2 ? 0.9 : 1);
                        return (
                          <g key={i}>
                            <rect x={u(TW_X - r)} y={u(y0)} width={u(2 * r)} height={u(hgt)} rx={u(0.11)} fill={i % 2 ? P.towerB : P.towerA} stroke={P.thoughtRim} strokeWidth={sw} />
                            <ellipse cx={u(TW_X - r * 0.5)} cy={u(y0 + hgt * 0.5)} rx={u(0.055)} ry={u(hgt * 0.26)} fill="#ffffff" opacity={0.45} />
                          </g>
                        );
                      })}
                    </g>
                  ) : null}
                  {towK > 0.01 ? (
                    <g>
                      <path d={`M${u(TW_X - TW_R * 0.8)} ${u(platY)} C${u(TW_X - TW_R * 0.8)} ${u(platY - 0.3)} ${u(TW_X + TW_R * 0.8)} ${u(platY - 0.3)} ${u(TW_X + TW_R * 0.8)} ${u(platY)} Z`} fill={P.towerDk} stroke={P.thoughtRim} strokeWidth={sw} strokeLinejoin="round" />
                      <ellipse cx={u(PL_X)} cy={u(platY + 0.03)} rx={u(PL_R)} ry={u(0.08)} fill={P.platform} stroke={P.thoughtRim} strokeWidth={sw} />
                      <ellipse cx={u(PL_X - 0.12)} cy={u(platY + 0.01)} rx={u(0.22)} ry={u(0.025)} fill="#ffffff" opacity={0.5} />
                    </g>
                  ) : null}
                  {/* THE CUSHION (a huge puffy round cushion: squash + round boing rings on each landing) */}
                  {cuK > 0.01 ? (
                    <g>
                      <g transform={`translate(${u(VX)} ${u(GY)}) scale(${cuSx} ${Math.max(0.01, cuSy)}) translate(${-u(VX)} ${-u(GY)})`}>
                        <ellipse cx={u(VX)} cy={u(GY - 0.02)} rx={u(CU_R * 1.02)} ry={u(0.1)} fill={P.thoughtRim} opacity={0.2} />
                        <ellipse cx={u(VX)} cy={u((CU_T + GY) / 2 + 0.03)} rx={u(CU_R)} ry={u((GY - CU_T) / 2)} fill={P.cushionDk} stroke={P.thoughtRim} strokeWidth={sw} />
                        <ellipse cx={u(VX)} cy={u((CU_T + GY) / 2 - 0.04)} rx={u(CU_R * 0.94)} ry={u((GY - CU_T) / 2 - 0.06)} fill={P.cushion} />
                        <ellipse cx={u(VX)} cy={u(CU_T + 0.17)} rx={u(CU_R * 0.62)} ry={u(0.12)} fill={P.cushionHi} opacity={0.7} />
                        <circle cx={u(VX)} cy={u((CU_T + GY) / 2 + 0.04)} r={u(0.05)} fill={P.cushionDk} stroke={P.thoughtRim} strokeWidth={sw * 0.7} />
                        <ellipse cx={u(VX - CU_R * 0.55)} cy={u(CU_T + 0.24)} rx={u(0.1)} ry={u(0.05)} fill="#ffffff" opacity={0.85} transform={`rotate(-24 ${u(VX - CU_R * 0.55)} ${u(CU_T + 0.24)})`} />
                      </g>
                      {Tw.boing > 0.05 ? [0, 1].map((j) => { const q = 1 - Tw.boing; return <ellipse key={j} cx={u(VX)} cy={u(cuTop + 0.06)} rx={u(CU_R * (0.8 + 0.5 * q + 0.25 * j))} ry={u(0.13 * (1 + q + 0.4 * j))} fill="none" stroke="#ffffff" strokeWidth={sw * 1.6} opacity={Tw.boing * (1 - 0.4 * j)} />; }) : null}
                    </g>
                  ) : null}
                  {/* THE SCIENTISTS (on the hill, screen-right) */}
                  {Sc.k > 0.001 ? SC_XS.map((sx, i) => (
                    <g key={i} transform={`translate(${u(sx)} ${u(GY + 0.02)}) scale(${snap(Sc.k)}) translate(${-u(sx)} ${-u(GY + 0.02)})`}>
                      <Scientist x={u(sx)} y={u(GY + 0.02 - 0.03 * Math.abs(Math.sin(f * 0.3 + i)) * Sc.lean)} U={U} sw={sw} i={SC_LOOK[i]} lean={Sc.lean} shrug={Sc.shrug} dir={scDir(i)} />
                    </g>
                  )) : null}
                  {/* round wind puffs streaming past the volunteer (above him on the way down, below on the way up) */}
                  {Fa.air && Math.abs(vel) > 0.004 ? [0, 1, 2].map((j) => {
                    const side = j === 1 ? 0.3 : -0.3, ph = (f * 0.22 + j * 0.37) % 1, dir = vel < 0 ? -1 : 1;
                    const py = feetY - 0.5 + dir * (0.6 + 0.45 * ph);
                    return <Puff key={j} x={u(VX + side + (j - 1) * 0.05)} y={u(py)} r={u(0.07 * (1 - ph) + 0.02)} sw={sw} op={0.9 * (1 - ph)} />;
                  }) : null}
                  {/* THE VOLUNTEER */}
                  {towK > 0.3 ? <Volunteer x={u(VX)} y={u(feetY + bobY)} U={U} sw={sw} p={vp} /> : null}
                  {/* THE WATCH INSET: three round dots from his wrist + the round magnifier with the wrist, strap, watch + flickering digits */}
                  {Wa.k > 0.001 ? (
                    <g>
                      {[0.3, 0.55, 0.78].map((q, i) => {
                        const d = Math.max(1e-3, Math.hypot(wx - WI_X, wy - WI_Y)), ux = (wx - WI_X) / d, uy = (wy - WI_Y) / d;
                        const r0 = WI_R + (d - WI_R) * q;
                        return <circle key={i} cx={u(WI_X + ux * r0)} cy={u(WI_Y + uy * r0)} r={u(0.075 - i * 0.017) * snap(Wa.k)} fill={P.inset} stroke={P.thoughtRim} strokeWidth={sw} />;
                      })}
                      <g transform={`translate(${u(WI_X)} ${u(WI_Y)}) scale(${snap(Wa.k)})`}>
                        <circle cx={u(0.04)} cy={u(0.06)} r={u(WI_R)} fill={P.thoughtRim} opacity={0.22} />
                        <circle r={u(WI_R)} fill="#eaf6ff" stroke={P.thoughtRim} strokeWidth={sw * 1.5} />
                        <g clipPath="url(#slThInset)">
                          {/* the wrist (a skin band out of a teal cuff) + the strap */}
                          <g transform="rotate(-28)">
                            <rect x={u(-1.0)} y={u(-0.2)} width={u(2.0)} height={u(0.4)} fill={SKIN} stroke={P.thoughtRim} strokeWidth={sw} />
                            <rect x={u(-1.0)} y={u(-0.24)} width={u(0.5)} height={u(0.48)} rx={u(0.06)} fill={P.suit} stroke={P.thoughtRim} strokeWidth={sw} />
                            <rect x={u(-0.13)} y={u(-0.75)} width={u(0.26)} height={u(1.5)} fill={P.watch} stroke={P.thoughtRim} strokeWidth={sw} />
                          </g>
                          <circle r={u(0.36)} fill={P.watch} stroke={P.thoughtRim} strokeWidth={sw} />
                          <rect x={u(-0.27)} y={u(-0.2)} width={u(0.54)} height={u(0.4)} rx={u(0.1)} fill={P.watchFace} stroke={P.thoughtRim} strokeWidth={sw * 0.8} />
                          {/* THE WRIST DIGITS: a new pair every 2 frames, motion-blurred (the previous pair a ghost above): never readable */}
                          <g filter="url(#slThBlur)">
                            <g opacity={0.35 * Wa.blur}><Word s={digitsPrev} x={-textW(digitsPrev, fsForCap(dCap)) / 2} y={u(-0.12)} cap={dCap} fill={P.watchDigit} /></g>
                            <g opacity={1 - 0.45 * Wa.blur}><Word s={digits} x={-textW(digits, fsForCap(dCap)) / 2} y={0} cap={dCap} fill={P.watchDigit} /></g>
                          </g>
                        </g>
                        {/* the magnifier glass: a soft round shine */}
                        <path d={`M${-u(WI_R * 0.72)} ${-u(WI_R * 0.12)} A${u(WI_R * 0.73)} ${u(WI_R * 0.73)} 0 0 1 ${-u(WI_R * 0.12)} ${-u(WI_R * 0.72)}`} fill="none" stroke="#ffffff" strokeWidth={u(0.07)} strokeLinecap="round" opacity={0.85} />
                      </g>
                    </g>
                  ) : null}
                </g>
              ) : null}
              {/* ---- SCENE 2: THE MEMORY ---- */}
              {T.mem > 0.001 ? (
                <g opacity={clamp(T.mem * 1.5, 0, 1)}>
                  <ellipse cx={0} cy={0} rx={A * 0.98} ry={Bh * 0.96} fill="url(#slThMind)" />
                  <ellipse cx={u(-0.25)} cy={u(GY + 0.04)} rx={u(1.9)} ry={u(0.1)} fill={P.brainDk} opacity={0.18} />
                  {/* THE BRAIN */}
                  <g transform={`translate(${u(BR_X)} ${u(BR_Y + 0.75)}) scale(${snap(Bn.k)}) translate(0 ${-u(0.75)})`}>
                    <Brain U={U} sw={sw} no={Bn.no} squint={squint} proud={Bn.proud} wow={Bn.wow} bob={Math.sin(f * 0.2)} />
                  </g>
                  {/* "telekinesis" twinkles from the brain to the camera (round dots, while it shoots) */}
                  {Bn.cam > 0.5 && f < 616 ? [0, 1, 2].map((j) => {
                    const q = (f * 0.06 + j / 3) % 1, x0 = BR_X + 0.5, y0 = BR_Y - 0.6, x1 = CAM_X - 0.42, y1 = CAM_Y + camBob + 0.08;
                    return <circle key={j} cx={u(x0 + (x1 - x0) * q)} cy={u(y0 + (y1 - y0) * q - 0.18 * Math.sin(q * Math.PI))} r={u(0.035 + 0.02 * Math.sin(q * Math.PI))} fill={P.sparkle} stroke={P.thoughtRim} strokeWidth={sw * 0.5} opacity={Math.sin(q * Math.PI)} />;
                  }) : null}
                  {/* THE PHOTO STACK (settled cards, bottom up) + the newest card flying in from the camera */}
                  {Array.from({ length: Ph.n }, (_, i) => { const [x, y, r] = stackSpot(i, Ph.wob); return <Card key={i} id={`slThC${i}`} U={U} sw={sw} kind={i} rot={r} x={u(x)} y={u(y)} />; })}
                  {Ph.fly >= 0 ? (() => {
                    const i = Ph.n, [x1, y1, r1] = stackSpot(i, Ph.wob), q = sm(Ph.fly);
                    const x = CAM_X + (x1 - CAM_X) * q, y = CAM_Y + camBob + (y1 - CAM_Y - camBob) * q - 0.35 * Math.sin(q * Math.PI);
                    return <Card id="slThCfly" U={U} sw={sw} kind={i} rot={r1 - (1 - q) * 40} x={u(x)} y={u(y)} sc={0.45 + 0.55 * q} />;
                  })() : null}
                  {/* THE CAMERA */}
                  {Bn.cam > 0.001 ? (
                    <g transform={`translate(${u(CAM_X)} ${u(CAM_Y + camBob)}) rotate(${-8 + 4 * Math.sin(f * 0.13)}) scale(${1.3 * snap(Bn.cam)})`}>
                      <Camera U={U} sw={sw} flash={Bn.flash} />
                    </g>
                  ) : null}
                  {/* THE DIAL */}
                  {Dl.k > 0.001 ? (
                    <g transform={`translate(${u(DL_X)} ${u(DL_Y)}) scale(${snap(Dl.k)})`}>
                      <Dial U={U} sw={sw} a={Dl.a} glow={Dl.glow} />
                    </g>
                  ) : null}
                </g>
              ) : null}
            </g>
            {/* the two in-bubble labels (unclipped; cap >= 6 % of the frame height) */}
            <InTag text="100 FT" k={Lb.ft} tag={P.ftTag} ink={P.ftInk} sw={sw} />
            <InTag text="7? 3? 9?" k={Lb.digits} tag={P.digitsTag} ink={P.digitsInk} sw={sw} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
