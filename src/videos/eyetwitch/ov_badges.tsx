// OWNER: agent b (overlays). THE TRIGGER BADGES (story badgesAt; shot 2; BADGE_SCR; wired by the lead in Eyetwitch.tsx over the labels): three
// rows stacked over BEAN's chest / the table (never over a face, never in the caption band), each = a ROUND ICON BADGE (white rim, ink edge) +
// its word on a chunky plate:
//   STRESS     (stressBg): a round cartoon STORM CLOUD (fat round puffs, a tiny round CLOCK face on it, a small zig-zag bolt is fine)
//   COFFEE     (coffeeBg): a round CUP (a saucer, a round handle) with 2-3 round STEAM PUFFS above it (puffs, never wavy tubes)
//   BAD SLEEP  (sleepBg): a round crescent MOON with a little "z z z" (three round-cornered Z glyphs, small)
// Each SLAMS in (badgesAt: from 1.35, a squash, SETTLED exactly 1 one frame BEFORE its word: STRESS 278, COFFEE 292, BAD SLEEP 312) with a
// small jolt of the rows above it (badgesAt.shake), holds to 372, shrinks away 372-379. Words cap >= 6 % of the frame (BADGE_SCR [2]).
// BUILT (agent b): each row is placed ONCE (static for the whole 271-379 window) at the nearest spot to its BADGE_SCR wish that is clear of
// every face, THE INSIDE BUBBLE, the caption band and the rows placed before it (ov_kit solve), so a tighter cam pass can never put a badge
// over a face; rows keep their wish order top -> bottom whenever there is room.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { badgesAt, ovOp, ET_PAL, BADGE_SCR, FPS, insidePt, INSIDE_R } from "./story";
import { OW, OH, OM, MIN_CAP, fitLine, snap, Word, solve, facesOver, worldRect, CAP_BAND, Rect } from "./ov_kit";

const P = ET_PAL;
const INK_W = 10;
type Icon = "stress" | "coffee" | "sleep";
const IconArt: React.FC<{ kind: Icon; r: number }> = ({ kind, r }) => {
  if (kind === "stress") return (
    <g>
      {[[-0.35, 0.05, 0.38], [0, -0.18, 0.46], [0.36, 0.04, 0.36], [0, 0.18, 0.4]].map(([x, y, rr], i) => <circle key={i} cx={x * r} cy={y * r} r={rr * r} fill="#e8ecf8" stroke={P.ink} strokeWidth={5} />)}
      <circle cx={0.05 * r} cy={-0.02 * r} r={0.24 * r} fill="#ffffff" stroke={P.ink} strokeWidth={5} />
      <path d={`M${0.05 * r} ${-0.02 * r} L${0.05 * r} ${-0.16 * r} M${0.05 * r} ${-0.02 * r} L${0.16 * r} ${0.04 * r}`} stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
  if (kind === "coffee") return (
    <g>
      {[[-0.18, -0.55, 0.13], [0.06, -0.72, 0.15], [0.26, -0.52, 0.11]].map(([x, y, rr], i) => <circle key={i} cx={x * r} cy={y * r} r={rr * r} fill="#ffffff" stroke={P.ink} strokeWidth={4} />)}
      <ellipse cx={0} cy={0.45 * r} rx={0.6 * r} ry={0.12 * r} fill="#ffffff" stroke={P.ink} strokeWidth={5} />
      <circle cx={0.42 * r} cy={0.05 * r} r={0.16 * r} fill="none" stroke={P.ink} strokeWidth={9} />
      <circle cx={0.42 * r} cy={0.05 * r} r={0.16 * r} fill="none" stroke={P.cup} strokeWidth={4} />
      <path d={`M${-0.42 * r} ${-0.25 * r} L${0.42 * r} ${-0.25 * r} Q${0.4 * r} ${0.42 * r} 0 ${0.42 * r} Q${-0.4 * r} ${0.42 * r} ${-0.42 * r} ${-0.25 * r} Z`} fill={P.cup} stroke={P.ink} strokeWidth={5} />
      <ellipse cx={0} cy={-0.25 * r} rx={0.42 * r} ry={0.08 * r} fill={P.coffee} stroke={P.ink} strokeWidth={4} />
    </g>
  );
  return (
    <g>
      <path d={`M${0.1 * r} ${-0.55 * r} A${0.55 * r} ${0.55 * r} 0 1 0 ${0.45 * r} ${0.3 * r} A${0.42 * r} ${0.42 * r} 0 1 1 ${0.1 * r} ${-0.55 * r} Z`} fill="#ffe27a" stroke={P.ink} strokeWidth={5} />
      {[[0.3, -0.3, 0.16], [0.48, -0.55, 0.12], [0.62, -0.76, 0.09]].map(([x, y, s], i) => (
        <path key={i} d={`M${(x - s) * r} ${(y - s) * r} L${(x + s) * r} ${(y - s) * r} L${(x - s) * r} ${(y + s) * r} L${(x + s) * r} ${(y + s) * r}`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      ))}
    </g>
  );
};
const ROWS: { kind: Icon; word: string; bg: string }[] = [
  { kind: "stress", word: "STRESS", bg: P.stressBg },
  { kind: "coffee", word: "COFFEE", bg: P.coffeeBg },
  { kind: "sleep", word: "BAD SLEEP", bg: P.sleepBg },
];
type RowLay = { cap: number; r: number; sx: number; fw: number; pw: number; ph: number; x0: number; y: number; cx: number };
let ROWLAY: RowLay[] | null = null;
/** try one plan: the rows' wished centres (y px) in order; each row clear of the faces / THE INSIDE BUBBLE / the captions / the rows before
 *  it (never above the previous row); quiet = report failure instead of falling back to the least overlap */
const plan = (tag: string, wish: number[], quiet: boolean) => {
  const faces = facesOver(271, 379), bub = worldRect(insidePt(), INSIDE_R * 1.05, 271, 379);
  const placed: Rect[] = [];
  let ok = true;
  const rows = ROWS.map((R, i) => {
    const [sx0, , sc] = BADGE_SCR[i], cap = Math.max(MIN_CAP + 1.5, sc * OH), r = cap * 0.7;
    const fit = fitLine(R.word, cap, OW - 2 * OM - 2 * r - 24 - cap * 0.8 - 2 * INK_W - 14);
    const pw = fit.w + cap * 0.8, ph = cap * 1.45, tw = 2 * r + 24 + pw, hh = r + 8;
    const hard = [...faces, ...bub, CAP_BAND, ...placed];
    const w = [...faces.map(() => 40), ...bub.map(() => 20), 2, ...placed.map(() => 30)];
    const minY = placed.length ? placed[placed.length - 1].y1 - 4 : 0;
    const p = solve(`badge${tag}${i}`, sx0 * OW, wish[i], tw / 2 + INK_W, hh + INK_W, hard, { minY, w, m: 8, quiet });
    ok = ok && p.ok;
    // (QA B5) never closer than 4 % to either edge (the icon disc + its ring included)
    p.x = Math.max(0.04 * OW + tw / 2 + 7 + INK_W, Math.min(0.96 * OW - tw / 2 - INK_W, p.x));
    placed.push({ x0: p.x - tw / 2, x1: p.x + tw / 2, y0: p.y - hh, y1: p.y + hh });
    return { cap, r, sx: fit.sx, fw: fit.w, pw, ph, x0: p.x - tw / 2, y: p.y, cx: p.x };
  });
  return { ok, rows };
};
const rowLay = (): RowLay[] => {
  if (ROWLAY) return ROWLAY;
  // A: the stack as wished (BADGE_SCR rows); B: STRESS up in the calm top band (above THE INSIDE BUBBLE + his head), the other two stacked
  // below his face; C: the least-overlap fallback of A (never over a face if any spot avoids it)
  const A = plan("A", BADGE_SCR.map((b) => b[1] * OH), true);
  if (A.ok) return (ROWLAY = A.rows);
  const B = plan("B", [0, BADGE_SCR[1][1] * OH, BADGE_SCR[2][1] * OH], true);
  if (B.ok) return (ROWLAY = B.rows);
  return (ROWLAY = plan("C", BADGE_SCR.map((b) => b[1] * OH), false).rows);
};
export const Badges: React.FC = () => {
  const f = useCurrentFrame();
  const B = badgesAt(f / FPS);
  const ks = [B.stress, B.coffee, B.sleep];
  if (ks.every((k) => k <= 0.001)) return null;
  const L = rowLay();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {ROWS.map((R, i) => {
          const k = ks[i];
          if (k <= 0.001) return null;
          const { cap, r, sx, pw, ph, x0, y, cx } = L[i];
          // the rows already on screen get a small jolt from each new slam (badgesAt.shake)
          const later = ks.slice(i + 1).some((v) => v > 0.001);
          const jolt = later ? B.shake * 8 : 0;
          // (QA B5) the slam overshoot is capped so the row never reaches past 4 % from either edge; (QA B4) the exit fades (ovOp)
          const lx = cx - (x0 - 7 - INK_W), rx2 = x0 + 2 * r + 24 + pw + cap * 0.3 + 10 + INK_W - cx;
          const kc = Math.min(k, Math.max(1, Math.min((cx - 0.04 * OW) / lx, (0.96 * OW - cx) / rx2)));
          return (
            <g key={R.kind} transform={`translate(${cx} ${y + jolt}) scale(${snap(kc)}) translate(${-cx} ${-y})`} opacity={ovOp(k)}>
              <rect x={x0 + 2 * r + 24 - cap * 0.3 + 8} y={y - ph / 2 + 12} width={pw + cap * 0.3} height={ph} rx={ph / 2} fill={P.ink} opacity={0.3} />
              <rect x={x0 + 2 * r + 24 - cap * 0.3} y={y - ph / 2} width={pw + cap * 0.3} height={ph} rx={ph / 2} fill={R.bg} stroke={P.ink} strokeWidth={INK_W} />
              <Word s={R.word} x={x0 + 2 * r + 24 + cap * 0.25} y={y} cap={cap} fill="#ffffff" stroke={P.ink} sw={10} sx={sx} />
              <circle cx={x0 + r + 8} cy={y + 12} r={r + 7} fill={P.ink} opacity={0.3} />
              <circle cx={x0 + r} cy={y} r={r} fill={R.bg} stroke={P.badgeEdge} strokeWidth={14} />
              <circle cx={x0 + r} cy={y} r={r + 7} fill="none" stroke={P.ink} strokeWidth={INK_W - 2} />
              <g transform={`translate(${x0 + r} ${y})`}><IconArt kind={R.kind} r={r * 0.78} /></g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
