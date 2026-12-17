// OWNER: agent b (overlays). THE LABELS (story labelsAt; global frame; wired by the lead in Laugh.tsx UNDER the stamp, the bubbles, the hook
// text, the captions and the watermark). The spec (lead):
//   - "JOKES?" (labelsAt.jokes, JOKES_SCR; shot 1): a cream tag (jokesTag, ink jokesInk) with "JOKES" + a BIG round yellow "?" (jokesQ) on
//     its right end; SETTLED exactly 1 from 265 (ON "jokes" 266), held to 292, out 292-298.
//   - "1 IN 5" (labelsAt.oneIn5, ONEIN5_SCR; shot 2): a chunky yellow tag (countTag, ink countInk) BELOW the joke-counter bubbles (ov_bubbles
//     bubbleRow keeps them apart); SETTLED from 421 (ON "one" 422), held to 486, out 486-492.
//   - "NOT FUNNY" (labelsAt.notFunny, NOTFUNNY_SCR; shot 3): a cream tag with RED letters (nopeTag / nopeInk) + a short soft pointer DOWN to
//     SCI B's flipped clipboard (the board itself only shows scribbles); SETTLED from 575 (as the flip lands 576), held to 600, out 600-606.
//   - "I LIKE YOU" (labelsAt.iLike, ILIKE_SCR; shot 3): a pink tag (likeTag / likeInk) with a tiny heart on each end; SETTLED from 671 (ON "I"
//     672), held to 700, out 700-706.
//   - Cap heights >= 6 % of the frame height (the SCR [2]); never in the watermark corner / hook band (ov_kit placeBox), never over a face
//     (cam pass). Scales about each label's own centre; SETTLED values are exactly 1, no rotation change, no blur. No partial words. Static
//     on the hold (no bob).
// BUILT (agent b): each *_SCR is the WISH (centre + cap); the label is placed ONCE per hold by ov_kit solve, clear of every face (cast
// headScr over the whole window), the caption band, and the other overlay on screen at the same time (the counter rows for "1 IN 5", THE
// MEME bubble for "NOT FUNNY"). Caps never under 6 % (a too-wide one-liner shrinks toward 6 %, "NOT FUNNY" goes on two lines).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, LG_PAL, JOKES_SCR, NOTFUNNY_SCR, ILIKE_SCR, FPS } from "./story";
import { OW, OH, OM, fsForCap, textW, snap, Word, solve, facesOver, CAP_BAND, clipScr, heartD, rectC, hits, Rect } from "./ov_kit";
import { counterLayout, memeLayout } from "./ov_bubbles";

const P = LG_PAL;
const INK_W = 11, MIN_CAP = 0.06 * OH, MAXW = OW - 2 * OM;
/** the cap (px) for a one-line label: the wish, shrunk to fit the frame width, never under 6 % */
const capFit = (want: number, emTotal: number) => Math.max(MIN_CAP, Math.min(want, MAXW / Math.max(1e-3, emTotal)));
/** a word's width per px of cap */
const emW = (s: string) => textW(s, fsForCap(1));

// ---------------- "JOKES?" ----------------
const jokesLayout = () => {
  // width per cap: pad 0.6 + JOKES + 0.45 + the "?" disc (r = 0.62 x 1.75 cap: 1.15 r inside the tag + 0.35 r past its end)
  const qrK = 0.62 * 1.75;
  const cap = capFit(JOKES_SCR[2] * OH, 0.6 + emW("JOKES") + 0.3 + 2 * qrK);
  const tw = textW("JOKES", fsForCap(cap)), bh = cap * 1.75, qr = cap * qrK, padL = cap * 0.6;
  const qc = padL + tw + cap * 0.3 + qr, bw = qc + qr * 0.1, W = qc + qr;
  const p = solve("jokes", JOKES_SCR[0] * OW, JOKES_SCR[1] * OH, W / 2, qr + 8, [...facesOver(259, 298), CAP_BAND], { up: 0.8 });
  return { p, cap, bh, qr, padL, bw, W, qc };
};
const Jokes: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const L = jokesLayout(), { cap, bh, qr, padL, bw, W, qc } = L, x0 = -W / 2, r = bh / 2;
  const qx = x0 + qc, qcap = qr * 1.0;
  return (
    <g transform={`translate(${L.p.x} ${L.p.y}) scale(${snap(k)})`}>
      <rect x={x0 + 9} y={-bh / 2 + 13} width={bw} height={bh} rx={r} fill={P.jokesInk} opacity={0.3} />
      <circle cx={qx + 9} cy={13} r={qr} fill={P.jokesInk} opacity={0.3} />
      <rect x={x0} y={-bh / 2} width={bw} height={bh} rx={r} fill={P.jokesTag} stroke={P.jokesInk} strokeWidth={INK_W} />
      <rect x={x0 + 15} y={-bh / 2 + 15} width={bw - 30} height={bh - 30} rx={r * 0.75} fill="none" stroke={P.jokesQ} strokeWidth={6} />
      <Word s="JOKES" x={x0 + padL} y={0} cap={cap} fill={P.jokesInk} />
      <circle cx={qx} cy={0} r={qr} fill={P.jokesQ} stroke={P.jokesInk} strokeWidth={INK_W} />
      <ellipse cx={qx - qr * 0.45} cy={-qr * 0.52} rx={qr * 0.2} ry={qr * 0.11} fill="#fff8d8" opacity={0.85} transform={`rotate(-35 ${qx - qr * 0.45} ${-qr * 0.52})`} />
      <Word s="?" x={qx - textW("?", fsForCap(qcap)) / 2} y={0} cap={qcap} fill={P.jokesInk} />
    </g>
  );
};

// ---------------- "1 IN 5" (placed by the counter layout, below the bubble rows) ----------------
/** "1 IN 5"'s pill size (px) for a wished cap (the counter layout reads it) */
export const oneIn5Size = (cap: number) => {
  const c = Math.max(MIN_CAP, cap), tw = textW("1 IN 5", fsForCap(c));
  return { cap: c, w: tw + c * 2.0, h: c * 1.72 };
};
const OneIn5: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const C = counterLayout(), { cap, w: bw, h: bh, x, y } = C.label, r = bh / 2, tw = textW("1 IN 5", fsForCap(cap));
  return (
    <g transform={`translate(${x} ${y}) scale(${snap(k)})`}>
      <rect x={-bw / 2 + 9} y={-bh / 2 + 13} width={bw} height={bh} rx={r} fill={P.countInk} opacity={0.3} />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={r} fill={P.countTag} stroke={P.countInk} strokeWidth={INK_W} />
      <rect x={-bw / 2 + 15} y={-bh / 2 + 15} width={bw - 30} height={bh - 30} rx={r * 0.75} fill="none" stroke={P.labelBg} strokeWidth={6} />
      {[-1, 1].map((s) => (
        <circle key={s} cx={s * (bw / 2 - r * 0.55)} cy={0} r={cap * 0.17} fill={P.labelBg} stroke={P.countInk} strokeWidth={5} />
      ))}
      <Word s="1 IN 5" x={-tw / 2} y={0} cap={cap} fill={P.countInk} />
    </g>
  );
};

// ---------------- "NOT FUNNY" (two lines, red; a short soft pointer to the clipboard when it is clear below) ----------------
const NF = new Map<string, ReturnType<typeof nfCalc>>();
const nfCalc = () => {
  const cap = Math.max(MIN_CAP, NOTFUNNY_SCR[2] * OH), lw = textW("FUNNY", fsForCap(cap)), gap = cap * 0.4;
  const bw = lw + cap * 1.1, bh = cap * 2 + gap + cap * 1.0, ptr = cap * 0.55;
  const clip = clipScr(576);
  const want = clip ? [clip[0], clip[1] - bh / 2 - ptr - 10] : [NOTFUNNY_SCR[0] * OW, NOTFUNNY_SCR[1] * OH];
  const faces = facesOver(570, 606);
  // first: clear of THE MEME bubble too (it holds to 584); if there is no room, THE MEME bubble leaves early (567-573, right after its
  // line + the burst) and "NOT FUNNY" takes the room
  let p = solve("notFunny", want[0], want[1], bw / 2 + 8, bh / 2 + 8, [...faces, CAP_BAND, memeLayout().rect], { up: 0.9, xw: 1.1, quiet: true });
  const memeEarly = !p.ok;
  if (memeEarly) p = solve("notFunny2", want[0], want[1], bw / 2 + 8, bh / 2 + 8, [...faces, CAP_BAND], { up: 0.9, xw: 1.1 });
  // the pointer: only when the clipboard is below the tag, near, and the pointer crosses no face
  let tip: [number, number] | null = null;
  if (clip && clip[1] > p.y + bh / 2 && clip[1] - (p.y + bh / 2) < cap * 2.6 && Math.abs(clip[0] - p.x) < bw / 2 - 40) {
    const ty = Math.min(clip[1] - 18, p.y + bh / 2 + ptr * 1.6), tx = clip[0];
    const seg: Rect = { x0: Math.min(tx, p.x) - 6, x1: Math.max(tx, p.x) + 6, y0: p.y + bh / 2, y1: ty };
    if (ty > p.y + bh / 2 + 16 && !faces.some((f) => hits(seg, f, 4))) tip = [tx - p.x, ty - p.y];
  }
  return { p, cap, gap, bw, bh, tip, memeEarly, rect: rectC(p.x, p.y, bw / 2 + 8, bh / 2 + 8) };
};
/** "NOT FUNNY"'s placement (memoised; the lone joke-star bubble keeps clear of it) */
export const notFunnyLayout = () => { let v = NF.get("a"); if (!v) { v = nfCalc(); NF.set("a", v); } return v; };
const NotFunny: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const L = notFunnyLayout(), { cap, gap, bw, bh, tip } = L, r = cap * 0.55, ROT = -3;
  const l1 = textW("NOT", fsForCap(cap)), l2 = textW("FUNNY", fsForCap(cap)), y1 = -(gap / 2 + cap / 2), y2 = gap / 2 + cap / 2;
  const tail = tip ? `M${tip[0] - 30} ${bh / 2 - 8} Q${tip[0] - 8} ${(bh / 2 + tip[1]) / 2} ${tip[0]} ${tip[1]} Q${tip[0] + 10} ${(bh / 2 + tip[1]) / 2} ${tip[0] + 30} ${bh / 2 - 8} Z` : "";
  return (
    <g transform={`translate(${L.p.x} ${L.p.y}) rotate(${ROT}) scale(${snap(k)})`}>
      <rect x={-bw / 2 + 9} y={-bh / 2 + 13} width={bw} height={bh} rx={r} fill={P.labelInk} opacity={0.3} />
      {tip ? <path d={tail} fill={P.nopeTag} stroke={P.labelInk} strokeWidth={INK_W * 2} strokeLinejoin="round" /> : null}
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={r} fill={P.nopeTag} stroke={P.labelInk} strokeWidth={INK_W} />
      {tip ? <path d={tail} fill={P.nopeTag} /> : null}
      <rect x={-bw / 2 + 15} y={-bh / 2 + 15} width={bw - 30} height={bh - 30} rx={r * 0.7} fill="none" stroke={P.nopeInk} strokeWidth={6} opacity={0.85} />
      <Word s="NOT" x={-l1 / 2} y={y1} cap={cap} fill={P.nopeInk} stroke={P.labelInk} sw={cap * 0.05} />
      <Word s="FUNNY" x={-l2 / 2} y={y2} cap={cap} fill={P.nopeInk} stroke={P.labelInk} sw={cap * 0.05} />
    </g>
  );
};

// ---------------- "I LIKE YOU" (a pink tag, a tiny heart on each end) ----------------
const iLikeLayout = () => {
  const hk = 0.27, ek = 0.12 + 2 * hk + 0.25; // heart size / cap; each end: a gap, the heart, the pill's round end
  const cap = capFit(ILIKE_SCR[2] * OH, emW("I LIKE YOU") + 2 * ek);
  const tw = textW("I LIKE YOU", fsForCap(cap)), bw = tw + 2 * ek * cap, bh = cap * 1.72;
  const p = solve("iLike", ILIKE_SCR[0] * OW, ILIKE_SCR[1] * OH, bw / 2 + 4, bh / 2 + 4, [...facesOver(666, 706), CAP_BAND], { up: 0.9 });
  return { p, cap, tw, bw, bh, hs: cap * hk };
};
const ILike: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const L = iLikeLayout(), { cap, tw, bw, bh, hs } = L, r = bh / 2;
  return (
    <g transform={`translate(${L.p.x} ${L.p.y}) scale(${snap(k)})`}>
      <rect x={-bw / 2 + 9} y={-bh / 2 + 13} width={bw} height={bh} rx={r} fill={P.likeInk} opacity={0.3} />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={r} fill={P.likeTag} stroke={P.likeInk} strokeWidth={INK_W} />
      <rect x={-bw / 2 + 15} y={-bh / 2 + 15} width={bw - 30} height={bh - 30} rx={r * 0.75} fill="none" stroke={P.labelBg} strokeWidth={6} />
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * (tw / 2 + cap * 0.12 + hs)} ${cap * 0.04}) rotate(${s * 10})`}>
          <path d={heartD(hs)} fill={P.heartFx} stroke={P.likeInk} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={-hs * 0.42} cy={-hs * 0.38} rx={hs * 0.22} ry={hs * 0.13} fill="#ffffff" opacity={0.8} transform={`rotate(-35 ${-hs * 0.42} ${-hs * 0.38})`} />
        </g>
      ))}
      <Word s="I LIKE YOU" x={-tw / 2} y={0} cap={cap} fill={P.likeInk} />
    </g>
  );
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS);
  if (L.jokes + L.oneIn5 + L.notFunny + L.iLike <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <Jokes k={L.jokes} />
        <OneIn5 k={L.oneIn5} />
        {/* (QA fix A5) "NOT FUNNY" is written ON SCI B's big flipped board now (cast_lg_sci): no floating sky tag */}
        <NotFunny k={0} />
        <ILike k={L.iLike} />
      </svg>
    </AbsoluteFill>
  );
};
