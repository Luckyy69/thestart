// OWNER: agent b (overlays). THE SPEECH BUBBLES (story bubblesAt / bubbleK / BUBBLE_TEXT / STAR_I / memeAt; global frame; wired by the lead in
// Laugh.tsx). The spec (lead):
//   - THE JOKE COUNTER (shot 2, BUBBLES_SCR): FIVE round white speech bubbles in one row (or a 3 + 2 stack if they cannot fit at a readable
//     cap), popping in left -> right (bubbleK(t, i): 407 + 3i, all SETTLED exactly 1 by 420). Their words: "HI!", "OK!", THE JOKE STAR
//     (index STAR_I: a bubble holding a fat yellow star (bubbleStar), NO words), "I KNOW!", "SEE YOU LATER!". ONLY ONE bubble holds the star.
//     star (462-478): the star bubble glows (bubbleStarHi) + bounces; dim: the other four dim a little; they pop away 490-500 (bubbleK). Text
//     cap >= 6 % where it fits ("SEE YOU LATER!" may take two rows); "1 IN 5" sits BELOW the row (ov_labels; keep clear of bubbleRow).
//   - THE LONE JOKE-STAR BUBBLE (shot 3, bubblesAt.jokeIn 598-612 drifting in over the group at BUBBLES_SCR; POPS ON "jokes" 616 into a few
//     round pieces (jokePop): gone at 616).
//   - THE MEME BUBBLE (shot 3, MEME_SCR): "SEE YOU LATER!" in a white bubble, its tail toward PIP's head (cam pass sets MEME_SCR); SETTLED
//     exactly 1 from 549 (ON "see" 550), held to 584, out 584-590.
//   - Never in the watermark corner / hook band (ov_kit placeBox), never over a face. SETTLED values exactly 1, static on the hold.
// BUILT (agent b): real speech bubbles (one continuous ink outline round body + tail: strokes first, fills on top). THE COUNTER = a 3 + 2
// stack (HI! OK! [star] / I KNOW! [SEE YOU / LATER!]) whose cap is the largest that fits the frame width; the rows are placed ONCE (ov_kit
// solve) clear of every face over 406-502, "1 IN 5" right below them (or the nearest clear spot). THE MEME bubble ("SEE YOU" / "LATER!",
// cap MEME_SCR[2]) is placed near PIP's head, clear of faces, its tail aimed at PIP. The lone joke-star bubble drifts in from the right,
// holds still 612-615 and bursts ON 616 into round pieces (no lines, no sticks).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bubblesAt, bubbleK, memeAt, BUBBLE_TEXT, STAR_I, LG_PAL, BUBBLES_SCR, MEME_SCR, ONEIN5_SCR, FPS } from "./story";
import { OW, OH, OM, fsForCap, textW, snap, Word, Rect, solve, facesOver, faceOf, CAP_BAND, rectC, hits, starPts, hs, clamp, clipScr } from "./ov_kit";
import { oneIn5Size } from "./ov_labels";

const P = LG_PAL, INK_W = 10;
const emW = (s: string) => textW(s, fsForCap(1));
/** a bubble's text lines ("SEE YOU LATER!" goes on two) */
const linesOf = (s: string) => (s === "SEE YOU LATER!" ? ["SEE YOU", "LATER!"] : [s]);
const LINE_GAP = 0.36;
type Cell = { i: number; s: string; x: number; y: number; w: number; h: number; tail: [number, number] };

// ---------------- THE COUNTER layout (memoised) ----------------
let CL: ReturnType<typeof counterCalc> | null = null;
const counterCalc = () => {
  const rows = [[0, 1, 2], [3, 4]];
  const padK = 1.25, gapK = 0.3;
  const wK = (i: number) => (BUBBLE_TEXT[i] === "*" ? 2.5 : Math.max(...linesOf(BUBBLE_TEXT[i]).map(emW)) + padK);
  const hK = (i: number) => (BUBBLE_TEXT[i] === "*" ? 2.2 : linesOf(BUBBLE_TEXT[i]).length * (1 + LINE_GAP) - LINE_GAP + 1.15);
  const rowWK = rows.map((r) => r.reduce((a, i) => a + wK(i), 0) + gapK * (r.length - 1));
  const cap = Math.min(BUBBLES_SCR[2] * OH * 0.5, (0.95 * (OW - 2 * OM - 44)) / Math.max(...rowWK)); // (QA fix B4: an 18+ px side margin)
  const rowH = rows.map((r) => Math.max(...r.map(hK)) * cap), vgap = cap * 0.62, tailL = cap * 0.5;
  const W = Math.max(...rowWK) * cap, H = rowH[0] + vgap + rowH[1] + tailL;
  const faces = facesOver(406, 502);
  // the group's centre x (the tails lean toward it)
  const gx = (["bean", "pal", "pip"] as const).map((w) => faceOf(w, 406, 502)[0]).reduce((a, b) => a + b, 0) / 3;
  const p = solve("counter", BUBBLES_SCR[0] * OW, BUBBLES_SCR[1] * OH, W / 2, H / 2, [...faces, CAP_BAND], { up: 0.8 });
  const cells: Cell[] = [];
  let y = p.y - H / 2;
  rows.forEach((r, ri) => {
    const rw = rowWK[ri] * cap;
    let x = p.x - rw / 2;
    for (const i of r) {
      const w = wK(i) * cap, h = hK(i) * cap, cy = y + rowH[ri] / 2, cx = x + w / 2;
      const tl = ri === 0 ? vgap * 0.5 : tailL;
      cells.push({ i, s: BUBBLE_TEXT[i], x: cx, y: cy, w, h, tail: [clamp((gx - cx) * 0.12, -w * 0.18, w * 0.18), h / 2 + tl] });
      x += w + gapK * cap;
    }
    y += rowH[ri] + vgap;
  });
  const rect = rectC(p.x, p.y, W / 2, H / 2);
  // "1 IN 5": right below the rows, else the nearest clear spot
  const L = oneIn5Size(ONEIN5_SCR[2] * OH);
  const lp = solve("oneIn5", p.x, rect.y1 + 16 + L.h / 2, L.w / 2 + 6, L.h / 2 + 6, [...faces, CAP_BAND, rect], { up: 3, xw: 2 });
  return { cap, cells, rect, label: { ...L, x: lp.x, y: lp.y } };
};
/** THE COUNTER: the bubble cells, their box and the "1 IN 5" spot (ov_labels draws the label there) */
export const counterLayout = () => (CL ??= counterCalc());
/** the joke-counter rows' box (px): ov_labels keeps "1 IN 5" below it */
export const bubbleRow = (): Rect & { cap: number; cells: { x: number; w: number }[]; cy: number; h: number } => {
  const C = counterLayout();
  return { ...C.rect, cap: C.cap, cells: C.cells.map((c) => ({ x: c.x - c.w / 2, w: c.w })), cy: (C.rect.y0 + C.rect.y1) / 2, h: C.rect.y1 - C.rect.y0 };
};

// ---------------- THE MEME bubble layout (memoised) ----------------
let ML: ReturnType<typeof memeCalc> | null = null;
const memeCalc = () => {
  const cap = Math.max(0.06 * OH, MEME_SCR[2] * OH), lines = ["SEE YOU", "LATER!"];
  const w = Math.max(...lines.map(emW)) * cap + cap * 1.35, h = cap * (2 + LINE_GAP) + cap * 1.15;
  const faces = facesOver(544, 578), [px, py, pr] = faceOf("pip", 544, 578);
  const tailL = cap * 0.9;
  // up-LEFT of PIP (the sky over the friends): the scientist + THE SIGN-BOARD own the right side of the frame
  const want: [number, number] = [px - w * 0.55, py - pr * 1.55 - tailL - h / 2];
  // SCI B peeks over the bush right beside PIP: its whole head + headphones (with room) is an obstacle too
  const [sx, sy, sr] = faceOf("sciB", 544, 566), sciR = rectC(sx, sy - sr * 0.3, sr * 1.9, sr * 1.9);
  const p = solve("meme", want[0], want[1], w / 2 + 6, h / 2 + 6, [...faces, CAP_BAND, sciR], { up: 0.7, xw: 0.8 });
  // the tail: from the bubble's bottom toward the top of PIP's head; never across a face (shortened until clear)
  const top: [number, number] = [px, py - pr * 1.6];
  let tail: [number, number] = [clamp(top[0] - p.x, -w * 0.3, w * 0.3), h / 2 + tailL * 0.6];
  for (let L = 1.6; L >= 0.5; L -= 0.1) {
    const dx = top[0] - p.x, dy = top[1] - p.y - h / 2, d = Math.hypot(dx, dy) || 1, ll = Math.min(d - 6, tailL * L);
    if (dy <= 0) break;
    const tip: [number, number] = [clamp(dx * 0.5, -w * 0.32, w * 0.32) + (dx / d) * ll * 0.5, h / 2 + (dy / d) * ll];
    const seg: Rect = { x0: p.x + Math.min(0, tip[0]) - 4, x1: p.x + Math.max(0, tip[0]) + 4, y0: p.y + h / 2, y1: p.y + tip[1] };
    if (!faces.some((f) => hits(seg, f, 2))) { tail = tip; break; }
  }
  return { cap, lines, w, h, p, tail, rect: rectC(p.x, p.y, w / 2 + 6, h / 2 + 6 + Math.max(0, tail[1] - h / 2)) };
};
/** THE MEME bubble's spot (ov_labels keeps "NOT FUNNY" clear of it) */
export const memeLayout = () => (ML ??= memeCalc());

// ---------------- THE LONE JOKE-STAR bubble layout (memoised) ----------------
let JL: ReturnType<typeof jokeCalc> | null = null;
const jokeCalc = () => {
  const d = BUBBLES_SCR[2] * OH * 1.45, w = d * 1.12, h = d;
  // clear of the faces + SCI B's big "NOT FUNNY" board (still up until 604, folding away by 614)
  const cb = clipScr(600), board: Rect[] = cb ? [rectC(cb[0], cb[1], OW * 0.16, OH * 0.075)] : [];
  const obs = [...facesOver(598, 616), CAP_BAND, ...board];
  const p = solve("jokeStar", BUBBLES_SCR[0] * OW, BUBBLES_SCR[1] * OH, w / 2 + 6, h / 2 + d * 0.35, obs, { up: 0.8 });
  return { w, h, d, p };
};

// ---------------- drawing ----------------
const tailPath = (w: number, h: number, tail: [number, number]) => {
  const bx = clamp(tail[0] * 0.4, -w / 2 + h * 0.45, w / 2 - h * 0.45), b = Math.min(w * 0.11, h * 0.28) + 8, y0 = h / 2 - 10;
  const [tx, ty] = tail;
  return `M${bx - b} ${y0} Q${bx - b * 0.2 + (tx - bx) * 0.35} ${(y0 + ty) / 2 + 4} ${tx} ${ty} Q${bx + b * 0.5 + (tx - bx) * 0.5} ${(y0 + ty) / 2 - 2} ${bx + b} ${y0} Z`;
};
/** one speech bubble centred on (0, 0): one continuous ink outline (all strokes, then all fills) */
const BubbleBody: React.FC<{ w: number; h: number; tail?: [number, number] | null; fill: string; rx?: number }> = ({ w, h, tail, fill, rx }) => {
  const r = rx ?? Math.min(h / 2, w / 2), tp = tail ? tailPath(w, h, tail) : "";
  return (
    <>
      <rect x={-w / 2 + 7} y={-h / 2 + 10} width={w} height={h} rx={r} fill={P.bubbleInk} opacity={0.25} />
      {tail ? <path d={tp} fill={P.bubbleInk} stroke={P.bubbleRim} strokeWidth={INK_W * 2} strokeLinejoin="round" /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={fill} stroke={P.bubbleRim} strokeWidth={INK_W * 2} />
      {tail ? <path d={tp} fill={fill} /> : null}
      <rect x={-w / 2 + INK_W * 0.5} y={-h / 2 + INK_W * 0.5} width={w - INK_W} height={h - INK_W} rx={Math.max(1, r - INK_W * 0.5)} fill={fill} />
      <ellipse cx={-w / 2 + Math.min(w, h) * 0.32} cy={-h / 2 + Math.min(w, h) * 0.24} rx={Math.min(w, h) * 0.11} ry={Math.min(w, h) * 0.06} fill="#ffffff" opacity={0.9}
        transform={`rotate(-30 ${-w / 2 + Math.min(w, h) * 0.32} ${-h / 2 + Math.min(w, h) * 0.24})`} />
    </>
  );
};
const Lines: React.FC<{ lines: string[]; cap: number; fill: string }> = ({ lines, cap, fill }) => {
  const n = lines.length, H = n * cap + (n - 1) * cap * LINE_GAP;
  return (
    <>
      {lines.map((l, j) => (
        <Word key={j} s={l} x={-textW(l, fsForCap(cap)) / 2} y={-H / 2 + cap / 2 + j * cap * (1 + LINE_GAP)} cap={cap} fill={fill} />
      ))}
    </>
  );
};
const Star: React.FC<{ r: number; glow: number }> = ({ r, glow }) => (
  <>
    {glow > 0.01 ? <circle cx={0} cy={0} r={r * 1.35} fill={P.bubbleStar} opacity={0.35 * glow} /> : null}
    <polygon points={starPts(r, 0.52)} fill={P.bubbleStar} stroke={P.bubbleInk} strokeWidth={Math.max(5, r * 0.1)} strokeLinejoin="round" />
    <ellipse cx={-r * 0.22} cy={-r * 0.25} rx={r * 0.16} ry={r * 0.09} fill="#fffbe0" opacity={0.9} transform={`rotate(-30 ${-r * 0.22} ${-r * 0.25})`} />
  </>
);
/** round pop pieces flying out from (0, 0) (u 0..1 = the burst's life) */
const Pieces: React.FC<{ R: number; u: number; n?: number; seed: number; star?: boolean }> = ({ R, u, n = 8, seed, star }) => {
  if (u <= 0 || u >= 1) return null;
  const e = 1 - (1 - u) * (1 - u);
  return (
    <>
      {Array.from({ length: n }, (_, j) => {
        const a = (j / n) * Math.PI * 2 + hs(j, seed) * 0.6, rr = R * (0.45 + 0.5 * e) * (0.85 + 0.3 * hs(j, seed + 1));
        const s = R * (0.13 + 0.07 * hs(j, seed + 2)) * (1 - u * 0.85);
        const isStar = star && j % 2 === 0;
        return isStar
          ? <polygon key={j} points={starPts(s * 1.3, 0.5)} transform={`translate(${rr * Math.cos(a)} ${rr * Math.sin(a)})`} fill={P.bubbleStar} stroke={P.bubbleInk} strokeWidth={3} opacity={1 - u * u} />
          : <circle key={j} cx={rr * Math.cos(a)} cy={rr * Math.sin(a)} r={s} fill={P.bubbleBg} stroke={P.bubbleRim} strokeWidth={4} opacity={1 - u * u} />;
      })}
    </>
  );
};

/** THE MEME bubble's scale: memeAt.bubble, or (when "NOT FUNNY" needs its room) out early 567-573 */
const memeK = (f: number, k: number) => {
  void f;
  return k;
};
export const Bubbles: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const B = bubblesAt(t), M0 = memeAt(t), M = { ...M0, bubble: memeK(f, M0.bubble) };
  const counterOn = f >= 405 && f < 502;
  const jokeOn = f >= 598 && f < 640 && (B.jokeIn > 0.001 || B.jokePop > 0.001);
  if (!counterOn && !jokeOn && M.bubble <= 0.001) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {counterOn ? <Counter f={f} t={t} /> : null}
        {jokeOn ? <LoneStar f={f} jokeIn={B.jokeIn} /> : null}
        {M.bubble > 0.001 ? <Meme k={M.bubble} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

const Counter: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const C = counterLayout(), B = bubblesAt(t);
  return (
    <>
      {C.cells.map((c) => {
        const k = bubbleK(t, c.i), isStar = c.i === STAR_I, f0 = 490 + c.i, pu = (f - f0) / 8;
        const lift = isStar ? B.star * C.cap * 0.22 : 0;
        return (
          <g key={c.i} transform={`translate(${c.x} ${c.y - lift})`}>
            {k > 0.001 ? (
              <g transform={`scale(${snap(k)})`} opacity={isStar ? 1 : 1 - 0.42 * B.dim}>
                <BubbleBody w={c.w} h={c.h} tail={c.tail} fill={isStar && B.star > 0.01 ? mixHex(P.bubbleBg, P.bubbleStarHi, B.star) : P.bubbleBg}
                  rx={Math.min(c.h / 2, C.cap * 1.0 + (linesOf(c.s).length > 1 ? 0 : c.h))} />
                {isStar ? <g transform={`scale(${1 + 0.14 * B.star})`}><Star r={C.cap * 0.88} glow={B.star} /></g> : <Lines lines={linesOf(c.s)} cap={C.cap} fill={P.bubbleInk} />}
              </g>
            ) : null}
            {f >= f0 + 2 ? <Pieces R={Math.min(c.w, c.h) * 0.62} u={pu} seed={c.i * 3 + 1} star={isStar} /> : null}
          </g>
        );
      })}
    </>
  );
};

const LoneStar: React.FC<{ f: number; jokeIn: number }> = ({ f, jokeIn }) => {
  const J = jokeCalcMemo(), u = clamp(jokeIn, 0, 1), e = 1 - Math.pow(1 - u, 3);
  if (f < 616) {
    if (u <= 0.001) return null;
    // drifts in from the side away from "NOT FUNNY" (out 600-606) + a little below, a gentle sway that dies out as it lands (still from 612)
    const side = J.p.x < OW * 0.75 ? -1 : 1, dx = side * (1 - e) * OW * 0.34, dy = (1 - e) * J.d * 0.6 + Math.sin(u * Math.PI * 2) * (1 - e) * 18, s = snap(0.55 + 0.45 * e);
    return (
      <g transform={`translate(${J.p.x + dx} ${J.p.y + dy}) scale(${s})`} opacity={Math.min(1, u * 3)}>
        <BubbleBody w={J.w} h={J.h} tail={[J.w * 0.12, J.h / 2 + J.d * 0.3]} fill={P.bubbleBg} />
        <Star r={J.d * 0.36} glow={0} />
      </g>
    );
  }
  // POP ON 616: gone, round pieces + star bits fly out
  return (
    <g transform={`translate(${J.p.x} ${J.p.y})`}>
      <Pieces R={J.d * 0.62} u={(f - 615) / 9} n={10} seed={77} star />
    </g>
  );
};
const jokeCalcMemo = () => (JL ??= jokeCalc());

const Meme: React.FC<{ k: number }> = ({ k }) => {
  const L = memeLayout();
  return (
    <g transform={`translate(${L.p.x} ${L.p.y}) scale(${snap(k)})`}>
      <BubbleBody w={L.w} h={L.h} tail={L.tail} fill={P.bubbleBg} rx={L.cap * 0.95} />
      <Lines lines={L.lines} cap={L.cap} fill={P.bubbleInk} />
    </g>
  );
};

const mixHex = (a: string, b: string, u: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(u, 0, 1)).toString(16).padStart(2, "0")).join("");
};
