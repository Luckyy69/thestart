// OWNER: agent b (overlays). THE LABELS (story labelsAt; global frame; wired by the lead in Eyetwitch.tsx UNDER the badges, the split, the
// bubble, the hook text, the captions and the watermark). The spec (lead):
//   - "FLUTTER" (labelsAt.flutter, FLUTTER_SCR; shot 1 C1eye): a chunky yellow tag (flTag / flInk) BELOW BEAN's chin (his face fills the
//     frame: never over the eye / the lid band); SETTLED exactly 1 from 79 (ON "flutter" 80), held to 118, out 118-124.
//   - "NOT YOU" (labelsAt.notYou, NOTYOU_SCR; shot 1): a cream tag with RED letters (nyTag / nyInk) above his head (a small round "no"
//     slash disc on its left end is fine: round, never a stick); from 137, ON "not" 138, held to 170.
//   - "LID MUSCLE" (labelsAt.lidMuscle, LIDMUSCLE_SCR; shot 2): an orange name tag (lmTag, white lmInk) ABOVE the inside bubble with a short
//     round-dot pointer toward THE LID MUSCLE (never a stick arrow); from 189, ON "muscle" 190, held to 270.
//   - "FEELS HUGE" (labelsAt.feelsHuge, FEELS_SCR; shot 3 C3huge): a hot pink tag (fhTag, white fhInk) above his head, a little wobbly
//     shake allowed ONLY before 442 and after 466 (SETTLED + still on "huge" 443); from 442, held to 466.
//   - Cap heights >= 6 % of the frame height (the SCR [2]); never in the watermark corner / hook band (ov_kit placeBox / solve), never over a
//     face (ov_kit facesOver over the label's whole window). Scales about each label's own centre; SETTLED values are exactly 1, no rotation
//     change, no blur. No partial words. Static on the hold (no bob).
// LEAD PLACEHOLDER: agent b BUILDS + tunes (colours, placements against the merged cast).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, ovOp, ET_PAL, FLUTTER_SCR, NOTYOU_SCR, LIDMUSCLE_SCR, FEELS_SCR, FPS, HOOK_OUT, HOOK_BOTTOM, insidePt, INSIDE_R } from "./story";
import { OW, OH, OM, MIN_CAP, MIN_SX, textW, fsForCap, fitLine, snap, Word, solve, facesOver, CAP_BAND, Rect, worldRect } from "./ov_kit";

const P = ET_PAL;
const INK_W = 11;

// Every word's CAP height >= 6 % of the frame (MIN_CAP); a line too wide for the frame is squeezed horizontally (>= MIN_SX) and, if it
// still does not fit, split into two lines.
type Spec = { key: string; lines: string[]; scr: [number, number, number]; win: [number, number]; tag: string; ink: string; rim: string; q?: boolean; extra?: () => Rect[]; soft?: () => Rect[]; maxY?: number };
const SPECS: Spec[] = [
  { key: "flutter", lines: ["FLUTTER"], scr: FLUTTER_SCR, win: [75, 123], tag: P.flTag, ink: P.flInk, rim: P.labelBg },
  { key: "notYou", lines: ["NOT YOU"], scr: NOTYOU_SCR, win: [131, 175], tag: P.nyTag, ink: P.nyInk, rim: P.nyInk },
  { key: "lidMuscle", lines: ["LID MUSCLE"], scr: LIDMUSCLE_SCR, win: [183, 275], tag: P.lmTag, ink: P.lmInk, rim: P.labelBg, soft: () => worldRect(insidePt(), INSIDE_R, 183, 275) },
  { key: "feelsHuge", lines: ["FEELS HUGE"], scr: FEELS_SCR, win: [436, 471], tag: P.fhTag, ink: P.fhInk, rim: P.labelBg, maxY: 0.5 },
];
const PADX = 0.3, PADY = 0.32, LGAP = 0.28;
/** the "?" disc (NO IDEA / WHY + (?)): its glyph's cap = the label cap (>= 6 %), the disc radius QR x cap, sitting at the right end of the
 *  LAST line (after a QG x cap gap), QD x cap below the line's centre (a sticker that may overhang the tag's bottom edge) */
const QR = 0.9, QG = 0.25, QD = 0.12;
const layCalc = (S: Spec) => {
  // the biggest cap <= the wish (never under MIN_CAP) whose widest line fits at >= MIN_SX
  // (QA B5) every tag (and its overshoot) stays inside 0.92 of the frame width
  const room = (cap: number) => Math.min(OW - 2 * OM, 0.9 * OW) - 2 * PADX * cap - 2 * INK_W;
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

const Tag: React.FC<{ S: Spec; k: number; qk?: number }> = ({ S, k, qk = 0 }) => {
  if (k <= 0.001) return null;
  const L = layOf(S), { cap, sx, lw, run, bw, bh, qr, W } = L;
  const x0 = -W / 2, y0 = -bh / 2, rx = Math.min(bh / 2, 0.62 * cap), n = S.lines.length;
  const tcx = x0 + bw / 2, ly = (i: number) => (i - (n - 1) / 2) * cap * (1 + LGAP);
  const qx = tcx + run[n - 1] / 2 - qr, qy = ly(n - 1) + QD * cap;
  return (
    // (QA B5) the overshoot never pushes the tag past 4 % from either edge; (QA B4) the exit fades (ovOp): never a lingering speck
    <g transform={`translate(${L.p.x} ${L.p.y}) scale(${snap(Math.min(k, Math.max(1, Math.min(L.p.x - 0.04 * OW, 0.96 * OW - L.p.x) / (W / 2 + INK_W))))})`} opacity={ovOp(k)}>
      <rect x={x0 + 9} y={y0 + 13} width={bw} height={bh} rx={rx} fill={P.labelInk} opacity={0.3} />
      <rect x={x0} y={y0} width={bw} height={bh} rx={rx} fill={S.tag} stroke={P.labelInk} strokeWidth={INK_W} />
      <rect x={x0 + 15} y={y0 + 15} width={bw - 30} height={bh - 30} rx={rx * 0.75} fill="none" stroke={S.rim} strokeWidth={6} opacity={0.85} />
      {S.lines.map((l, i) => <Word key={l} s={l} x={tcx - run[i] / 2} y={ly(i)} cap={cap} fill={S.ink} sx={sx} />)}
      {S.q && qk > 0.001 ? (
        <g transform={`translate(${qx} ${qy}) scale(${snap(qk)})`}>
          <circle cx={9} cy={13} r={qr} fill={P.labelInk} opacity={0.3} />
          <circle cx={0} cy={0} r={qr} fill={P.labelRim} stroke={P.labelInk} strokeWidth={INK_W} />
          <ellipse cx={-qr * 0.45} cy={-qr * 0.52} rx={qr * 0.2} ry={qr * 0.11} fill="#fff8d8" opacity={0.85} transform={`rotate(-35 ${-qr * 0.45} ${-qr * 0.52})`} />
          <Word s="?" x={-textW("?", fsForCap(cap)) / 2} y={0} cap={cap} fill={P.labelInk} />
        </g>
      ) : null}
    </g>
  );
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS);
  const ks: Record<string, number> = { flutter: L.flutter, notYou: L.notYou, lidMuscle: L.lidMuscle, feelsHuge: L.feelsHuge };
  if (Object.values(ks).every((k) => k <= 0.001)) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {SPECS.map((S) => <Tag key={S.key} S={S} k={ks[S.key]} />)}
      </svg>
    </AbsoluteFill>
  );
};
