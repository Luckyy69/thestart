// OWNER: agent b (overlays). THE NEW ENDING (shot 5; wired by the lead in Eyetwitch.tsx over everything but the hook, the captions and the
// watermark). NO FOLLOW SIGN in this short. The spec (lead):
//   THE COMMENT BUBBLE (story bubbleAt; BUBBLE_SCR): a big white TikTok-like SPEECH BUBBLE (a soft rounded shape, a thick ink rim, a soft drop
//     shadow, a round tail of 2 dots toward BEAN's head below it) with "DID YOURS?" (bubbleInk, cap >= 6 %, ONE line, squeezed >= MIN_SX) +
//     a DRAWN cute EYE icon at its right end (a white almond + dark round pupil + a shine + 3 short round lashes; NEVER an emoji font glyph:
//     headless Chrome has no emoji font). Pops in 666-671 with a springy overshoot, SETTLED exactly 1 ON "yours" 672, held to 738, out
//     738-744. Clear of BEAN's face (above his head in C5ask), the watermark corner and the hook band.
//   THE CHEVRON (story arrowAt; TELL_SCR): "TELL ME" (chevronInk on a yellow chevron tag) above a ROUND yellow disc with a fat rounded DOWN
//     chevron inside (a "V" of two fat rounded strokes in a circle: never a stick arrow, never a lone shaft); SETTLED exactly 1 ON "Tell" 720
//     (from 719), the disc BOUNCES down (arrowAt.bob, from 722: the text stays still), held to 738, out 738-744. Below BEAN's chest, above the
//     caption band.
// BUILT (agent b): a comment-style bubble (one line "DID YOURS?" at the 6 % cap, squeezed to fit), the drawn EYE as a round sticker on
// its top-right corner (its lower lid flutters with THE TWITCH from 722: the bubble + text stay settled), the two-dot tail toward BEAN; the
// "TELL ME" tag + the bouncing round chevron disc. Both placed ONCE per hold clear of every face + the caption band (ov_kit solve).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bubbleAt, arrowAt, ovOp, ET_PAL, BUBBLE_SCR, TELL_SCR, FPS, cycSin, FLUTTER_MULT, k1 } from "./story";
import { OW, OH, OM, MIN_CAP, fitLine, snap, Word, solve, facesOver, faceOf, CAP_BAND } from "./ov_kit";

const P = ET_PAL;
const INK_W = 11;
/** the drawn cute EYE (centre 0, 0; half width s): a white almond, a big dark pupil + shines, three short round lashes, a skin LOWER LID that
 *  flutters (jig -1..1 x amp) with tiny round motion ticks */
const EyeIcon: React.FC<{ s: number; jig: number; amp: number }> = ({ s, jig, amp }) => {
  const ly = s * 0.36 + jig * amp * s * 0.07;
  return (
    <g>
      {[-0.55, 0, 0.55].map((a, i) => <line key={i} x1={Math.sin(a) * s * 0.62} y1={-s * 0.5 - Math.cos(a) * s * 0.02} x2={Math.sin(a) * s * 0.86} y2={-s * 0.5 - Math.cos(a) * s * 0.26} stroke={P.bubbleInk} strokeWidth={s * 0.12} strokeLinecap="round" />)}
      <path d={`M${-s} 0 Q0 ${-s * 1.05} ${s} 0 Q0 ${s * 1.05} ${-s} 0 Z`} fill="#ffffff" stroke={P.bubbleInk} strokeWidth={s * 0.11} strokeLinejoin="round" />
      <circle r={s * 0.38} fill={P.pupil} />
      <circle cx={-s * 0.13} cy={-s * 0.14} r={s * 0.12} fill="#ffffff" />
      <circle cx={s * 0.13} cy={s * 0.13} r={s * 0.055} fill="#ffffff" />
      {/* the lower lid band (a short soft crescent, never a worm) */}
      <path d={`M${-s * 0.52} ${ly - s * 0.04} Q0 ${ly + s * 0.2} ${s * 0.52} ${ly - s * 0.04}`} fill="none" stroke={P.lidBandDk} strokeWidth={s * 0.16} strokeLinecap="round" opacity={0.25 + 0.75 * amp} />
      {amp > 0.01 ? [[-1.18, 0.42], [1.18, 0.42], [0, 1.0]].map(([x, y], i) => <circle key={i} cx={x * s + (i < 2 ? Math.sign(x) * jig * s * 0.06 : 0)} cy={y * s} r={s * 0.07} fill={P.tick} opacity={amp} />) : null}
    </g>
  );
};
/** the chevron's fat rounded down "V" in its round disc (radius dr) */
const Chevron: React.FC<{ dr: number }> = ({ dr }) => (
  <g>
    <circle cx={6} cy={10} r={dr} fill={P.bubbleInk} opacity={0.3} />
    <circle r={dr} fill={P.chevron} stroke={P.chevronInk} strokeWidth={INK_W} />
    <circle cx={-dr * 0.42} cy={-dr * 0.45} r={dr * 0.16} fill="#fff8d8" opacity={0.8} />
    <path d={`M${-dr * 0.42} ${-dr * 0.12} L0 ${dr * 0.3} L${dr * 0.42} ${-dr * 0.12}`} fill="none" stroke={P.chevronInk} strokeWidth={dr * 0.25} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
// layout (memoised once: static on the hold). The bubble = the rounded box (bw x bh) + the eye sticker overhanging its top-right corner
// (centre (bw / 2 - SX * es, -bh / 2 - SY * es), radius SR * es) + the tail dots below.
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const SX = 0.3, SY = 0.42, SR = 1.2, PADL = 0.42, PADR = 0.62;
type Lay = { dx: number; bob: number; up: boolean; tailX: number; cap: number; sx: number; tw: number; bw: number; bh: number; es: number; bx: number; by: number; tc: number; tsx: number; ttw: number; tx: number; ty: number; dr: number };
let LAY: Lay | null = null;
const lay = (): Lay => {
  if (LAY) return LAY;
  const cap = Math.max(MIN_CAP + 1.5, BUBBLE_SCR[2] * OH), es = cap * 0.55, over = (SR - SX) * es;
  // "DID YOURS?" on ONE line: as big as fits (>= MIN_CAP), squeezed >= MIN_SX
  const room = OW - 2 * OM - over - INK_W * 2 - (PADL + PADR) * cap;
  let c = cap;
  while (c > MIN_CAP + 1.5 && fitLine("DID YOURS?", c, room - (PADL + PADR) * (c - cap)).sx < 0.86) c -= 1;
  const fit = fitLine("DID YOURS?", c, room - (PADL + PADR) * (c - cap));
  const bw = fit.w + (PADL + PADR) * c, bh = c * 1.8;
  const faces = facesOver(666, 744), hard = [...faces, CAP_BAND], w = [...faces.map(() => 40), 1];
  const top = SY * es + SR * es - bh / 2 > 0 ? SY * es + SR * es - bh / 2 : 0, bot = 56;
  const hw = (bw + over) / 2 + INK_W, hh = (bh + top + bot) / 2 + INK_W;
  const pb = solve("bubble", BUBBLE_SCR[0] * OW + over / 2, BUBBLE_SCR[1] * OH + (bot - top) / 2, hw, hh, hard, { up: 0.6, w, m: 6 });
  const bx = pb.x - over / 2, by = pb.y - (bot - top) / 2;
  // "TELL ME" (a yellow tag) + the round chevron disc on its RIGHT (bobbing down; the tag stays still)
  const tc = Math.max(MIN_CAP + 1.5, TELL_SCR[2] * OH), dr = tc * 0.62, GAP = 22, BOB = 26;
  const tf = fitLine("TELL ME", tc, OW - 2 * OM - tc * 0.9 - GAP - 2 * dr - 2 * INK_W);
  const tagW = tf.w + tc * 0.9, tw2 = tagW + GAP + 2 * dr, th = Math.max(tc * 1.6, 2 * dr + BOB);
  const bubR = { x0: bx - bw / 2, x1: bx + bw / 2 + over, y0: by - bh / 2 - top, y1: by + bh / 2 + bot };
  const pt = solve("tell", TELL_SCR[0] * OW, TELL_SCR[1] * OH, tw2 / 2 + INK_W, th / 2 + INK_W, [...hard, bubR], { down: 0.8, w: [...w, 40] });
  // the tail points AT BEAN's head: down when the bubble sits above it (the plan), up when a tight framing pushed it below
  const hd = faceOf("bean", 666, 744), up = by > hd[1];
  const tailX = clamp(hd[0] - bx, -bw * 0.3, bw * 0.3);
  LAY = { up, tailX, cap: c, sx: fit.sx, tw: fit.w, bw, bh, es, bx, by, tc, tsx: tf.sx, ttw: tf.w, tx: pt.x - tw2 / 2 + tagW / 2, ty: pt.y - (th - tc * 1.6) / 2, dr, dx: tagW / 2 + GAP + dr, bob: BOB };
  return LAY;
};
export const Bubble: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const k = bubbleAt(t), A = arrowAt(t);
  if (k <= 0.001 && A.k <= 0.001) return null;
  const L = lay(), { cap, bw, bh, es, bx, by, tc, tx, ty, dr } = L;
  // the eye sticker's lid flutters ONE LAST TIME with BEAN's (722-742); a gentle wink of life before
  const amp = k1(f, [[720, 0], [724, 1], [738, 1], [742, 0]]), jig = cycSin(f, FLUTTER_MULT);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {k > 0.001 ? (
          <g transform={`translate(${bx} ${by}) scale(${snap(Math.min(k, Math.max(1, Math.min(bx - 0.04 * OW, 0.96 * OW - bx) / (bw / 2 + (SR + 0.2) * es + INK_W))))})`} opacity={ovOp(k)}>
            {/* the soft drop shadow */}
            <rect x={-bw / 2 + 10} y={-bh / 2 + 16} width={bw} height={bh} rx={bh * 0.42} fill={P.bubbleInk} opacity={0.28} />
            {/* the tail: a round nub + two dots toward BEAN's head (below the bubble, or above it when a tight framing put it under his face) */}
            {(() => {
              const sg = L.up ? -1 : 1, x0 = L.tailX, ys = sg * (bh / 2 + 6), dx = Math.sign(L.tailX || -1) * 0.04 * bw;
              return (
                <g>
                  <circle cx={x0} cy={ys} r={30} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
                  <circle cx={x0 + dx} cy={ys + sg * 46} r={17} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W - 2} />
                  <circle cx={x0 + dx * 1.8} cy={ys + sg * 78} r={9} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W - 4} />
                  <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh * 0.42} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={INK_W} />
                  <circle cx={x0} cy={ys} r={30 - INK_W / 2} fill={P.bubbleBg} />
                  <rect x={x0 - 40} y={L.up ? -bh / 2 + INK_W / 2 : bh / 2 - 40} width={80} height={40 - INK_W / 2} fill={P.bubbleBg} />
                </g>
              );
            })()}
            <Word s="DID YOURS?" x={-bw / 2 + PADL * cap} y={4} cap={cap} fill={P.bubbleInk} sx={L.sx} />
            {/* the EYE sticker on the top-right corner */}
            <g transform={`translate(${bw / 2 - SX * es} ${-bh / 2 - SY * es}) rotate(10)`}>
              <circle cx={6} cy={10} r={SR * es} fill={P.bubbleInk} opacity={0.28} />
              <circle r={SR * es} fill={P.chevron} stroke={P.bubbleRim} strokeWidth={INK_W} />
              <EyeIcon s={es * 0.82} jig={jig} amp={amp} />
            </g>
          </g>
        ) : null}
        {A.k > 0.001 ? (
          <g transform={`translate(${tx} ${ty}) scale(${snap(Math.min(A.k, Math.max(1, Math.min((tx - 0.04 * OW) / (L.ttw / 2 + tc * 0.45 + INK_W), (0.96 * OW - tx) / (L.dx + dr + INK_W)))))})`} opacity={ovOp(A.k)}>
            <rect x={-L.ttw / 2 - tc * 0.45 + 8} y={-tc * 0.8 + 12} width={L.ttw + tc * 0.9} height={tc * 1.6} rx={tc * 0.8} fill={P.bubbleInk} opacity={0.28} />
            <rect x={-L.ttw / 2 - tc * 0.45} y={-tc * 0.8} width={L.ttw + tc * 0.9} height={tc * 1.6} rx={tc * 0.8} fill={P.chevron} stroke={P.chevronInk} strokeWidth={INK_W} />
            <Word s="TELL ME" x={-L.ttw / 2} y={0} cap={tc} fill={P.chevronInk} sx={L.tsx} />
            <g transform={`translate(${L.dx} ${A.bob * L.bob})`}><Chevron dr={dr} /></g>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
