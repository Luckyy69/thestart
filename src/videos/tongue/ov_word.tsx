// OWNER: agent b (overlays). THE WORD ITSELF (wired by the lead in Tongue.tsx under the labels):
//   THE "B _ _" GLOW BUBBLE (story letterBubbleAt; LETTER_SCR = its letters' cap): a soft glowing word-shaped PILL (letterBg + a warm glow
//     halo letterGlow, a thick ink rim) FOLLOWING BEAN's head (cast headScr: just above it + toward screen-centre, drifting UP out of reach with
//     letterBubbleAt.reach), flickering (flick), swelling bright on "right there" (glow). Inside: "B" (letterInk; a blurry shimmer until 94,
//     CRISP by 108: sharp; pops in with a bounce b, SETTLED 1 from 108) + two soft blank dashes "_ _" (blank: they stay blurry). On screen ON
//     frame 0 (the loop), POPS ON "gone" 186.
//   THE SYLLABLE DOTS (syllablesAt): two ROUND orange dots popping in under the two blanks (d1 ON 142, d2 ON 148), gone with the bubble.
//   THE POP PUFFS (goneAt.puffs / grow): the bubble bursts into 6 ROUND white puffs spreading out from where it was 186-206 (never smoke).
//   THE WORD BUBBLE "BUTTON!" (popAt.word; WORD_SCR): ON "pops" 558 the returning sound balloon (ov_thought) POPS into a big round-cornered
//     YELLOW word bubble (wordBg, a thick ink rim, a round tail toward BEAN's head) with "BUTTON!" (wordInk), springy pop 557-566, SETTLED
//     exactly 1 from 566, held to 582, out 582-586; a ring of round confetti puffs ON the pop.
// Rules: never over a face (the bubble sits ABOVE the head: clamped below the hook band + clear of the watermark corner); spelling EXACT; caps
// >= MIN_CAP for "BUTTON!"; no emoji.
// BUILT (agent b): the bubble = a warm glowing pill with THREE slots (the "B" slot + two blank dashes), a soft halo + round twinkles
// flickering on its rim; before "B" the first slot holds a heavily BLURRED shimmering smudge of the letter (the word is RIGHT THERE but out of
// focus); the crisp "B" springs in 103-108. Placed above BEAN's head (hair clear) and, while the hook shows (0-75), below HOOK_CLEAR_Y; the
// pop puffs burst exactly where the bubble was at 185. "BUTTON!" is solved ONCE (557-586) clear of both faces, over BEAN's head where the
// sound balloon pops (ov_thought brings it there), its tail toward his head.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { letterBubbleAt, syllablesAt, goneAt, popAt, ovOp, TG_PAL, LETTER_SCR, WORD_SCR, FPS, shotAt, WF, HOOK_CLEAR_Y, smooth, cycSin, wrapF } from "./story";
import { headScr } from "./cast";
import { OW, OH, MIN_CAP, snap, Word, textW, fsForCap, fitLine, TOP_Y, solve, facesOver, faceOf, CAP_BAND, clamp } from "./ov_kit";

const P = TG_PAL;
const INK_W = 10;
const TAU = Math.PI * 2;
/** the glow bubble's letter cap (>= MIN_CAP: the "B" is a key read ON 109) and its geometry (x cap): slot pitch, pill size */
const LCAP = Math.max(MIN_CAP + 1.5, Math.min(LETTER_SCR[2], 0.066) * OH);
const PITCH = 1.0, BW = 3 * PITCH + 1.0, BH = 1.55;
/** the slot centres (x cap, from the pill centre): the "B" slot, dash 1, dash 2 */
const SLOT = [-PITCH, 0, PITCH];
/** the spring's peak scale of "BUTTON!" (story popAt.word keys: 1.18) */
const WORD_PEAK = 1.18;

/** THE GLOW BUBBLE's centre (px @1080 x 1920) at frame f: above BEAN's head (its hair + strain puffs clear), a touch toward screen-centre,
 *  raised by `reach`; while the hook text shows its top stays below HOOK_CLEAR_Y (eased off 60-80) */
const bubbleC = (f: number, reach: number): [number, number] => {
  const id = shotAt(f).id, [x0, y0, r0] = headScr(id, f / FPS, "bean").map((v) => v * 0.75);
  const r = Math.max(30, r0), bw = BW * LCAP, bh = BH * LCAP;
  const x = clamp(x0 + (OW / 2 - x0) * 0.3, 0.06 * OW + bw / 2, 0.94 * OW - bw / 2);
  let y = y0 - r * (1.55 + 0.45 * reach) - bh / 2;
  const w = wrapF(f), hookK = w < 60 ? 1 : 1 - smooth((w - 60) / 20);
  const top = (TOP_Y + (HOOK_CLEAR_Y - TOP_Y) * hookK) * OH + bh / 2 + 8;
  y = Math.max(y, top);
  return [x, y];
};
/** the glow bubble's box at the pop (185) incl. the puffs' first spread (ov_labels keeps "GONE!" off it) */
export const goneRect = () => { const [x, y] = bubbleC(WF.gone - 1, 1), bw = BW * LCAP, bh = BH * LCAP; return { x0: x - bw * 0.62, x1: x + bw * 0.62, y0: y - bh * 0.7, y1: y + bh * 0.7 }; };
/** the glow bubble's box (+ the syllable dots under it) over frames [a, b] (ov_labels keeps "2 SYLLABLES" off it: QA B5) */
export const letterRect = (a: number, b: number) => {
  const bw = BW * LCAP, bh = BH * LCAP; let r = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 };
  for (let f = a; f <= b; f += 3) { const [x, y] = bubbleC(f, letterBubbleAt(f / FPS).reach); r = { x0: Math.min(r.x0, x - bw * 0.62), x1: Math.max(r.x1, x + bw * 0.62), y0: Math.min(r.y0, y - bh * 0.7), y1: Math.max(r.y1, y + bh / 2 + LCAP * 0.75) }; }
  return r;
};
/** THE WORD BUBBLE "BUTTON!" layout (once): clear of both faces over its hold, over BEAN's head */
type WLay = { x: number; y: number; wc: number; sx: number; tw: number; bw: number; bh: number; hx: number; hy: number };
let WL: WLay | null = null;
export const wordLay = (): WLay => {
  if (WL) return WL;
  // the cap: WORD_SCR's, but small enough that the bubble (text squeezed >= 0.92 + 0.45 cap pads each side + the outline) stays inside 0.86 of
  // the width (QA: at the wish cap "BUTTON!" was wider than the frame)
  // (QA A5) the width is budgeted for the PEAK of the spring (popAt.word overshoots to WORD_PEAK): bubble + rim <= 0.85 of the width at
  // every frame, so "BUTTON!" never clips
  const em = textW("BUTTON!", fsForCap(1)), maxW = (0.85 * OW) / WORD_PEAK - INK_W;
  const wc = Math.max(MIN_CAP + 1.5, Math.min(WORD_SCR[2] * OH, maxW / (em * 0.92 + 0.9)));
  const fit = fitLine("BUTTON!", wc, maxW - wc * 0.9), bw = fit.w + wc * 0.9, bh = wc * 1.6;
  const [hx, hy, hr] = faceOf("bean", WF.pops, 585), faces = facesOver(557, 585);
  const want = hy - hr * 1.6 - bh / 2 - 60;
  const p = solve("word|button", clamp(hx + (OW / 2 - hx) * 0.4, 0.07 * OW + bw / 2, 0.93 * OW - bw / 2), Math.min(WORD_SCR[1] * OH, want), bw / 2 + INK_W + 20, bh / 2 + INK_W + 40, [...faces, CAP_BAND], { up: 0.7, w: [...faces.map(() => 40), 1] });
  const hp = (bw / 2 + INK_W / 2) * WORD_PEAK;
  WL = { x: clamp(p.x, 0.075 * OW + hp, 0.925 * OW - hp), y: p.y, wc, sx: fit.sx, tw: fit.w, bw, bh, hx, hy: hy - hr };
  return WL;
};
/** a soft round twinkle (radius r) */
const Twinkle: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 1.9} fill={P.letterGlow} opacity={0.45} /><circle cx={x} cy={y} r={r} fill="#ffffff" /></g>
);

export const Words: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const Lb = letterBubbleAt(t), Sy = syllablesAt(t), Go = goneAt(t), Po = popAt(t);
  if (Lb.k <= 0.001 && Go.puffs <= 0.001 && Po.word <= 0.001) return null;
  const cap = LCAP, bw = BW * cap, bh = BH * cap;
  const items: React.ReactNode[] = [];
  // ---- THE "B _ _" GLOW BUBBLE ----
  if (Lb.k > 0.001) {
    const [x, y] = bubbleC(f, Lb.reach), k = snap(Lb.k), gl = Lb.glow, fl = Lb.flick;
    const bFs = fsForCap(cap), bW = textW("B", bFs);
    // the smudge (before the crisp "B"): the letter, heavily blurred, shimmering (its opacity + a tiny drift wobble)
    const smudge = Lb.b < 1 ? (1 - Lb.b) * (0.5 + 0.3 * (0.5 + 0.5 * cycSin(f, 6))) : 0;
    items.push(
      <g key="lb" transform={`translate(${x} ${y}) scale(${k})`} opacity={ovOp(Lb.k)}>
        {/* (QA B9) the glow stays up + around the pill (it never spills a murky wash onto the hair below), the drop shadow is light + short */}
        <ellipse cy={-bh * 0.12} rx={bw * 0.66 * gl} ry={bh * 0.7 * gl} fill={P.letterGlow} opacity={0.42 + 0.25 * fl} filter="url(#tgGlow)" />
        <rect x={-bw / 2 + 5} y={-bh / 2 + 7} width={bw} height={bh} rx={bh / 2} fill={P.ink} opacity={0.12} />
        <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh / 2} fill={P.letterBg} stroke={P.ink} strokeWidth={INK_W} />
        <rect x={-bw / 2 + 14} y={-bh / 2 + 12} width={bw - 28} height={bh * 0.3} rx={bh * 0.15} fill="#ffffff" opacity={0.7} />
        {smudge > 0.01 ? (
          <g filter="url(#tgSmudge)" opacity={smudge} transform={`translate(${SLOT[0] * cap + 3 * cycSin(f, 5)} ${2 * cycSin(f, 4, 0.25)})`}>
            <Word s="B" x={-bW / 2} y={0} cap={cap} fill={P.letterInk} />
          </g>
        ) : null}
        {Lb.b > 0.001 ? (
          <g transform={`translate(${SLOT[0] * cap} 0) scale(${snap(Lb.b)})`} filter={Lb.sharp < 0.97 ? "url(#tgBlur)" : undefined}>
            <Word s="B" x={-bW / 2} y={0} cap={cap} fill={P.letterInk} />
          </g>
        ) : null}
        {[1, 2].map((i) => <rect key={i} x={SLOT[i] * cap - cap * 0.32} y={cap * 0.36} width={cap * 0.64} height={cap * 0.15} rx={cap * 0.075} fill={P.blank} filter="url(#tgSoft)" />)}
        {[1, 2].map((i) => { const d = i === 1 ? Sy.d1 : Sy.d2; return d > 0.001 ? <circle key={"d" + i} cx={SLOT[i] * cap} cy={bh / 2 + cap * 0.36} r={cap * 0.2 * snap(d)} fill={P.syllDot} stroke={P.ink} strokeWidth={6} /> : null; })}
        {[[-0.5, -0.55, 0], [0.46, -0.6, 0.33], [0.56, 0.42, 0.66], [-0.56, 0.4, 0.5]].map(([u, v, ph], i) => (
          <Twinkle key={"t" + i} x={u * bw} y={v * bh} r={i % 2 ? 10 : 7} o={(0.35 + 0.65 * Math.max(0, cycSin(f, 4, ph))) * (0.4 + 0.6 * fl)} />
        ))}
      </g>,
    );
  }
  // ---- THE POP PUFFS (GONE): round white puffs bursting from where the bubble was at 185 ----
  if (Go.puffs > 0.001) {
    const [x, y] = bubbleC(WF.gone - 1, 1), u = Go.grow;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU + 0.35, d = bw * (0.22 + 0.45 * u), r = cap * (0.42 - 0.18 * u) * (i % 2 ? 0.8 : 1);
      const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.5 - 30 * u;
      items.push(
        <g key={"p" + i} opacity={Go.puffs}>
          <circle cx={px} cy={py} r={r + INK_W * 0.6} fill={P.ink} />
          <circle cx={px} cy={py} r={r} fill={P.puff} />
          <circle cx={px - r * 0.3} cy={py - r * 0.3} r={r * 0.3} fill="#ffffff" />
        </g>,
      );
    }
  }
  // ---- THE POP BURST ON "pops" 558 (where the balloon pops: round puffs + a soft ring, before the word bubble springs up) ----
  if (Po.k > 0.12) {
    const W = wordLay(), u = 1 - Po.k;
    items.push(
      <g key="burst" transform={`translate(${W.x} ${W.y})`} opacity={Math.min(1, (Po.k - 0.12) * 2)}>
        <ellipse rx={W.bw * (0.3 + 0.3 * u)} ry={W.bh * (0.55 + 0.4 * u)} fill="none" stroke="#ffffff" strokeWidth={16 * Po.k} opacity={Po.k} />
        {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * TAU + 0.2, d = W.bw * (0.25 + 0.45 * u); return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.45} r={W.wc * 0.22 * Po.k + 4} fill={P.puff} stroke={P.ink} strokeWidth={5} />; })}
      </g>,
    );
  }
  // ---- THE WORD BUBBLE "BUTTON!" ----
  if (Po.word > 0.001) {
    const W = wordLay(), { wc, bw: ww, bh: wh, x, y } = W, k = snap(Po.word);
    const tx = clamp(W.hx - x, -ww * 0.3, ww * 0.3), below = W.hy > y;
    items.push(
      <g key="w" transform={`translate(${x} ${y}) scale(${k})`} opacity={ovOp(Po.word)}>
        {Po.k > 0.05 ? Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, d = ww * (0.44 + 0.1 * (1 - Po.k)); return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.5} r={wc * 0.15 * Po.k} fill={[P.shapeA, P.shapeB, P.shapeC][i % 3]} stroke={P.ink} strokeWidth={4} />; }) : null}
        <rect x={-ww / 2} y={-wh / 2 + 14} width={ww} height={wh} rx={wh * 0.4} fill={P.ink} opacity={0.28} />
        <path d={below ? `M${tx - wc * 0.3} ${wh / 2 - 6} L${tx * 1.15} ${wh / 2 + wc * 0.55} L${tx + wc * 0.3} ${wh / 2 - 6} Z` : `M${tx - wc * 0.3} ${-wh / 2 + 6} L${tx * 1.15} ${-wh / 2 - wc * 0.55} L${tx + wc * 0.3} ${-wh / 2 + 6} Z`} fill={P.wordBg} stroke={P.wordRim} strokeWidth={INK_W} strokeLinejoin="round" />
        <rect x={-ww / 2} y={-wh / 2} width={ww} height={wh} rx={wh * 0.4} fill={P.wordBg} stroke={P.wordRim} strokeWidth={INK_W} />
        <rect x={tx - wc * 0.3 + 2} y={below ? wh / 2 - 12 : -wh / 2 + 1} width={wc * 0.6 - 4} height={11} fill={P.wordBg} />
        <rect x={-ww / 2 + 16} y={-wh / 2 + 12} width={ww - 32} height={wh * 0.22} rx={wh * 0.11} fill="#fff4b0" opacity={0.75} />
        <Word s="BUTTON!" x={-W.tw / 2} y={2} cap={wc} fill={P.wordInk} sx={W.sx} />
      </g>,
    );
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <filter id="tgGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={22} /></filter>
          <filter id="tgBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={Math.max(0.01, (1 - Lb.sharp) * 7)} /></filter>
          <filter id="tgSmudge" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={21} /></filter>
          <filter id="tgSoft" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation={3} /></filter>
        </defs>
        {items}
      </svg>
    </AbsoluteFill>
  );
};
