// OWNER: agent b (overlays). THE LABELS (G7: only these): "DAY 1" / "DAY 2" / "DAY 3" (a round-cornered crate-shaped tag stamped down with each jump, SETTLED ON 279 /
// 303 / 325) and "NEW GAME?" (coral, ON "game!" 367). Cap >= 6 % of the frame height, exact spelling, solved ONCE per hold clear of the faces + the captions, <= 0.86
// of the frame width at the PEAK of the pop, never in the watermark corner. (HAPPENED / TO YOU? + TELL ME = ov_bubble.)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, ovOp, BX_PAL as P, DAY_SCR, NEW_SCR, BEAT, FPS } from "./story";
import { OW, OH, MIN_CAP, Word, snap, solve, facesOver, CAP_BAND, fitLine } from "./ov_kit";
const INK_W = 11;
type Spec = { key: "day1" | "day2" | "day3" | "newGame"; text: string; scr: [number, number, number]; win: [number, number]; bg: string; ink: string };
const SPECS: Spec[] = [
  { key: "day1", text: "DAY 1", scr: DAY_SCR, win: [BEAT.day1, 299], bg: P.dayTag, ink: P.labelInk }, { key: "day2", text: "DAY 2", scr: DAY_SCR, win: [BEAT.day2, 321], bg: P.dayTag, ink: P.labelInk },
  { key: "day3", text: "DAY 3", scr: DAY_SCR, win: [BEAT.day3, 339], bg: P.dayTag, ink: P.labelInk }, { key: "newGame", text: "NEW GAME?", scr: NEW_SCR, win: [362, 383], bg: P.newTag, ink: "#ffffff" },
];
const LAY = new Map<string, { x: number; y: number; cap: number; w: number; sx: number }>();
const layOf = (s: Spec) => {
  let L = LAY.get(s.key);
  if (!L) { const cap = Math.max(MIN_CAP + 1.5, Math.min(0.071, s.scr[2]) * OH), fit = fitLine(s.text, cap, 0.7 * OW), hw = fit.w / 2 + cap * 0.42, q = solve(s.key, s.scr[0] * OW, s.scr[1] * OH, hw + INK_W, cap * 0.85 + INK_W, [...facesOver(s.win[0], s.win[1]), CAP_BAND], { m: 8 }); L = { x: q.x, y: q.y, cap, w: fit.w, sx: fit.sx }; LAY.set(s.key, L); }
  return L;
};
export const Labels: React.FC = () => {
  const t = useCurrentFrame() / FPS, K = labelsAt(t);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {SPECS.map((s) => {
          const k = K[s.key]; if (k <= 0.001) return null;
          const L = layOf(s), w = L.w + L.cap * 0.84, h = L.cap * 1.7;
          return (
            <g key={s.key} transform={`translate(${L.x} ${L.y}) scale(${snap(Math.min(k, (0.86 * OW) / (w + 2 * INK_W)))} ${snap(k)})`} opacity={ovOp(k)}>
              <rect x={-w / 2 + 8} y={-h / 2 + 14} width={w} height={h} rx={h * 0.32} fill={P.labelInk} opacity={0.3} />
              <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.32} fill={s.bg} stroke={P.labelInk} strokeWidth={INK_W} />
              {/* the crate read: a darker foot band, a gloss sweep + a dot (inside the rim, clear of the letters) */}
              <path d={`M${-w / 2 + INK_W / 2} ${h * 0.16} v${h * 0.02} a${h * 0.29} ${h * 0.29} 0 0 0 ${h * 0.29} ${h * 0.29} h${w - INK_W - h * 0.58} a${h * 0.29} ${h * 0.29} 0 0 0 ${h * 0.29} ${-h * 0.29} v${-h * 0.02} a${h * 0.29} ${h * 0.24} 0 0 1 ${-h * 0.29} ${h * 0.24} h${-(w - INK_W - h * 0.58)} a${h * 0.29} ${h * 0.24} 0 0 1 ${-h * 0.29} ${-h * 0.24} z`} fill={P.labelInk} opacity={0.16} />
              <path d={`M${-w / 2 + h * 0.12} ${-h * 0.12} v${-h * 0.06} a${h * 0.2} ${h * 0.2} 0 0 1 ${h * 0.2} ${-h * 0.2} h${w * 0.16}`} fill="none" stroke="#ffffff" strokeWidth={h * 0.055} strokeLinecap="round" opacity={0.8} />
              <circle cx={-w / 2 + h * 0.32 + w * 0.16 + h * 0.11} cy={-h * 0.38} r={h * 0.03} fill="#ffffff" opacity={0.8} />
              <Word s={s.text} x={-L.w / 2} y={0} cap={L.cap} fill={s.ink} sx={L.sx} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
