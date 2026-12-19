// OWNER: agent b (overlays). THE LABELS (story labelsAt; global frame; wired by the lead in Fearsmell.tsx UNDER the twin card, the hook
// text, the captions and the watermark). The spec (lead):
//   - "LITERALLY" (labelsAt.literally, LITERALLY_SCR; shot 1): a chunky yellow tag (litTag / litInk) low in the frame (clear of the hook
//     band); SETTLED exactly 1 from 45 (ON "literally" 46), held to 72, out 72-78.
//   - "STRANGERS" (labelsAt.strangers, STRANGERS_SCR; shot 2): a cream tag (strTag / strInk) above the sniff station; from 207, ON 208, to 236.
//   - "SPOOKY MODE" (labelsAt.spooky, SPOOKY_SCR; shot 2): a purple tag (spookyTag, white spookyInk) near THE LAMP (never over it); from 288,
//     ON "the" 289, held to 318.
//   - "SCARED FACE" (labelsAt.scared, SCARED_SCR; shot 3): a cream tag with RED letters (scaredTag / scaredInk) above BEAN's head; from 397,
//     ON "scared" 398, held to 438.
//   - "NO IDEA WHY" (labelsAt.noIdea, NOIDEA_SCR; shot 3): a cream tag (noTag / noInk) + a BIG round yellow "?" disc (noQ) on its right end
//     popping ON "idea" 515-516 (labelsAt.noIdeaQ); from 509, ON 510, held to 540.
//   - Cap heights >= 6 % of the frame height (the SCR [2]); never in the watermark corner / hook band (ov_kit placeBox / solve), never over a
//     face (ov_kit facesOver over the label's whole window). Scales about each label's own centre; SETTLED values are exactly 1, no rotation
//     change, no blur. No partial words. Static on the hold (no bob).
// LEAD PLACEHOLDER: agent b BUILDS + tunes (colours, the "?" disc, placements against the merged cast).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, FS_PAL, LITERALLY_SCR, STRANGERS_SCR, SPOOKY_SCR, SCARED_SCR, NOIDEA_SCR, HOLD_SCR, FPS, HOOK_OUT, HOOK_BOTTOM, lampPt, LAMP_R, jarPt, JAR_H } from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, CAP_BAND, Rect, worldRect } from "./ov_kit";
import { twinBox } from "./ov_twin";

const P = FS_PAL;
const INK_W = 11;
/** THE TWIN CARD's box (ov_twin; shot 3 401-444): "SCARED FACE" keeps clear of it */
export const twinRect = () => twinBox();

// Every word's CAP height >= 6 % of the frame (MIN_CAP); a line too wide for the frame is squeezed horizontally (>= MIN_SX) and, if it
// still does not fit, split into two lines (SPOOKY / MODE, NO IDEA / WHY): the specs below are already split where needed.
type Spec = { key: string; lines: string[]; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; q?: boolean; extra?: () => Rect[]; soft?: () => Rect[]; maxY?: number };
const SPECS: Spec[] = [
  { key: "literally", lines: ["LITERALLY"], scr: LITERALLY_SCR, win: [40, 78], tag: P.litTag, ink: P.litInk, rim: P.labelBg, soft: () => worldRect(jarPt(1), JAR_H * 0.8, 40, 78) },
  { key: "strangers", lines: ["STRANGERS"], scr: STRANGERS_SCR, win: [202, 242], tag: P.strTag, ink: P.strInk, rim: P.labelRim, soft: () => worldRect(jarPt(2), JAR_H * 0.8, 202, 242) },
  { key: "spooky", lines: ["SPOOKY", "MODE"], scr: SPOOKY_SCR, win: [283, 324], tag: P.spookyTag, ink: P.spookyInk, rim: P.labelBg, soft: () => worldRect(lampPt(), LAMP_R * 1.05, 283, 324) },
  { key: "scared", lines: ["SCARED FACE"], scr: SCARED_SCR, win: [392, 444], tag: P.scaredTag, ink: P.scaredInk, rim: P.scaredInk, extra: () => [twinRect()], maxY: 0.5 },
  { key: "noIdea", lines: ["NO IDEA", "WHY"], scr: NOIDEA_SCR, win: [504, 546], tag: P.noTag, ink: P.noInk, rim: P.noQ, q: true, maxY: 0.5 },
  // "HOLD BREATH" (shot 4, 598-632): a round cream tag above the row (never over a face), BEAN's cheeks puffed below it
  { key: "hold", lines: ["HOLD BREATH"], scr: HOLD_SCR, win: [598, 631], tag: P.labelBg, ink: P.labelInk, rim: P.labelRim, maxY: 0.5 },
];
const PADX = 0.3, PADY = 0.32, LGAP = 0.28;
/** the "?" disc (NO IDEA / WHY + (?)): its glyph's cap = the label cap (>= 6 %), the disc radius QR x cap, sitting at the right end of the
 *  LAST line (after a QG x cap gap), QD x cap below the line's centre (a sticker that may overhang the tag's bottom edge) */
const QR = 0.9, QG = 0.25, QD = 0.12;
const layCalc = (S: Spec) => {
  // the biggest cap <= the wish (never under MIN_CAP) whose widest line fits at >= MIN_SX
  const room = (cap: number) => OW - 2 * OM - 2 * PADX * cap - INK_W;
  let cap = Math.max(MIN_CAP + 1.5, S.scr[2] * OH);
  while (cap > MIN_CAP + 1.5 && S.lines.some((l) => textW(l, fsForCap(cap)) * MIN_SX > room(cap))) cap -= 1;
  const fits = S.lines.map((l) => fitLine(l, cap, room(cap)));
  const sx = Math.min(...fits.map((v) => v.sx));
  const lw = S.lines.map((l) => textW(l, fsForCap(cap)) * sx);
  const qr = S.q ? QR * cap : 0, n = S.lines.length;
  // the last line's run includes the "?" disc when there is one
  const run = lw.map((w, i) => (S.q && i === n - 1 ? w + QG * cap + 2 * qr : w));
  const tw = Math.max(...run);
  const bw = tw + 2 * PADX * cap, bh = n * cap + (n - 1) * LGAP * cap + 2 * PADY * cap;
  const over = S.q ? Math.max(0, ((n - 1) / 2) * cap * (1 + LGAP) + QD * cap + qr - bh / 2) : 0;
  const W = bw, H = bh + 2 * over;
  // hard obstacles: every face over the label's whole window, the caption band, another overlay on screen at the same time; soft: the
  // prop the beat is about (the jar, THE LAMP): kept clear when there is room, dropped (never the faces) when there is not
  const faces = facesOver(S.win[0], S.win[1]), ex = S.extra ? S.extra() : [];
  const hook: Rect[] = S.win[0] < HOOK_OUT ? [{ x0: 0, x1: OW, y0: 0, y1: HOOK_BOTTOM * OH + 12 }] : [];
  const hard = [...faces, CAP_BAND, ...ex, ...hook];
  const w = [...faces.map(() => 40), 1, ...ex.map(() => 4), ...hook.map(() => 8)];
  const soft = S.soft ? S.soft() : [];
  const maxY = S.maxY !== undefined ? S.maxY * OH : undefined;
  let p = solve(S.key + "|soft", S.scr[0] * OW, S.scr[1] * OH, W / 2 + INK_W, H / 2 + INK_W, [...hard, ...soft], { up: 0.9, maxY, quiet: soft.length > 0 });
  if (!p.ok) p = solve(S.key, S.scr[0] * OW, S.scr[1] * OH, W / 2 + INK_W, H / 2 + INK_W, hard, { up: 0.9, maxY, w });
  return { p, cap, sx, lw, run, bw, bh, qr, W, H };
};
const LAY = new Map<string, ReturnType<typeof layCalc>>();
const layOf = (S: Spec) => { let v = LAY.get(S.key); if (!v) { v = layCalc(S); LAY.set(S.key, v); } return v; };

const Tag: React.FC<{ S: Spec; k: number; qk?: number; op?: number }> = ({ S, k, qk = 0, op = 1 }) => {
  if (k <= 0.001 || op <= 0.001) return null;
  const L = layOf(S), { cap, sx, lw, run, bw, bh, qr, W } = L;
  const x0 = -W / 2, y0 = -bh / 2, rx = Math.min(bh / 2, 0.62 * cap), n = S.lines.length;
  const tcx = x0 + bw / 2, ly = (i: number) => (i - (n - 1) / 2) * cap * (1 + LGAP);
  const qx = tcx + run[n - 1] / 2 - qr, qy = ly(n - 1) + QD * cap;
  return (
    <g transform={`translate(${L.p.x} ${L.p.y}) scale(${snap(k)})`} opacity={op}>
      <rect x={x0 + 9} y={y0 + 13} width={bw} height={bh} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={x0} y={y0} width={bw} height={bh} rx={rx} fill={S.tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <rect x={x0 + 15} y={y0 + 15} width={bw - 30} height={bh - 30} rx={rx * 0.75} fill="none" stroke={S.rim} strokeWidth={6} opacity={0.85} />
      {S.lines.map((l, i) => <Word key={l} s={l} x={tcx - run[i] / 2} y={ly(i)} cap={cap} fill={S.ink} sx={sx} />)}
      {S.q && qk > 0.001 ? (
        <g transform={`translate(${qx} ${qy}) scale(${snap(qk)})`}>
          <circle cx={9} cy={13} r={qr} fill={P.labelInk} opacity={0.3} />
          <circle cx={0} cy={0} r={qr} fill={P.noQ} stroke={P.labelInk} strokeWidth={INK_W} />
          <ellipse cx={-qr * 0.45} cy={-qr * 0.52} rx={qr * 0.2} ry={qr * 0.11} fill="#fff8d8" opacity={0.85} transform={`rotate(-35 ${-qr * 0.45} ${-qr * 0.52})`} />
          <Word s="?" x={-textW("?", fsForCap(cap)) / 2} y={0} cap={cap} fill={P.noInk} />
        </g>
      ) : null}
    </g>
  );
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS);
  const ks: Record<string, number> = { literally: L.literally, strangers: L.strangers, spooky: L.spooky, scared: L.scared, noIdea: L.noIdea, hold: L.hold };
  const ops: Record<string, number> = { noIdea: L.noIdeaA, hold: L.holdA };
  if (Object.values(ks).every((k) => k <= 0.001)) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {SPECS.map((S) => <Tag key={S.key} S={S} k={ks[S.key]} qk={S.q ? L.noIdeaQ : 0} op={ops[S.key] ?? 1} />)}
      </svg>
    </AbsoluteFill>
  );
};
