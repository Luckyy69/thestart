// OWNER: agent b (overlays). THE LABELS (story labelsAt; global frame; wired by the lead in Mosquito.tsx UNDER the stamp, the score card, the
// wipe, the hook text, the captions and the watermark). The spec (lead):
//   - "YOU" (labelsAt.you, YOU_SCR; shot 1): a chunky yellow ARROW-SHAPED sign (youBg, ink youInk) pointing RIGHT (tilted a touch down) at
//     BEAN's head (an arrow SHAPE: never a hand, never a finger); SETTLED exactly 1 from 79 (ON "you" 80), held to 100, out 100-106.
//   - "CHEESY ACID" (labelsAt.cheese, CHEESE_SCR; shot 3): a yellow cheese-coloured tag (cheeseTag, ink cheeseInk) with a tiny cheese-wedge
//     icon on its left end, TWO rows if it cannot fit one at a 6 % cap ("CHEESY" / "ACID"); SETTLED from 449 (ON "cheesy" 450), held to 486.
//   - "YEARS" (labelsAt.years, YEARS_SCR) + "SHOWERS" (labelsAt.showers, SHOWERS_SCR; shot 3): cream tags (tagBg, ink tagInk); SETTLED from
//     599 (ON 600) / 634 (ON 635), held to 618 / 654.
//   - "MAGNET" (labelsAt.magnet, MAGNET_SCR; shot 4): a GOLD tag (magnetTag, ink magnetInk) with a short soft pointer down to the crown;
//     SETTLED from 685 (ON "magnet" 686), held to 744.
//   - Cap heights >= 6 % of the frame height (the SCR [2]); never in the watermark corner / hook band (ov_kit placeBox: everything below
//     TOP_Y), never over a face (cam pass). Scales about each label's own centre; SETTLED values are exactly 1, no rotation change, no blur.
//     No partial words. Static on the hold (no bob).
// BUILT (agent b): one chunky tag kit (a soft drop shadow, the ink rim, a light inner top band, the word(s) at the exact table width);
// "YOU" = a rounded arrow body + a wide arrow head pointing right, tilted 6 deg down; "CHEESY ACID" = two rows with a cheese wedge on the
// left end; "MAGNET" = gold with a rounded pointer under it + two tiny static glints; "YEARS" / "SHOWERS" = cream tags kept BELOW the score
// card's box (ov_kit scoreBox) whenever they would touch it (they share the spot while the card is up).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, MQ_PAL, YOU_SCR, CHEESE_SCR, YEARS_SCR, SHOWERS_SCR, MAGNET_SCR, SCORE_SCR, FPS } from "./story";
import { OW, OH, OM, fsForCap, textW, snap, placeBox, Word, scoreBox, hits, CheeseIcon } from "./ov_kit";

const P = MQ_PAL;
const INK_W = 11;
type Kind = "plain" | "arrow" | "cheese" | "pointer";
/** the tag's unscaled geometry at its SCR (the rows' cap = scr[2]) */
const tagGeo = (rows: string[], scr: [number, number, number], kind: Kind) => {
  const cap = scr[2] * OH, fs = fsForCap(cap), lh = cap * 1.32, iw = Math.max(...rows.map((r) => textW(r, fs)));
  const icon = kind === "cheese" ? cap * 1.25 : 0, head = kind === "arrow" ? cap * 1.0 : 0, tail = kind === "pointer" ? cap * 0.42 : 0;
  const bw = iw + cap * 1.0 + icon + head, bh = cap * 0.64 + lh * (rows.length - 1) + cap;
  const p = placeBox(scr[0] * OW, scr[1] * OH, bw / 2, bh / 2 + tail / 2);
  const cy = p.y - tail / 2;
  return { cap, fs, lh, iw, icon, head, tail, bw, bh, cx: p.x, cy, x0: p.x - bw / 2, x1: p.x + bw / 2, y0: cy - bh / 2, y1: cy + bh / 2 + tail };
};
type Geo = ReturnType<typeof tagGeo>;
/** the outline path (local, centred on the box) */
const outline = (G: Geo, kind: Kind) => {
  const { bw, bh, cap } = G, r = Math.min(bh / 2, cap * 0.5), x0 = -bw / 2, x1 = bw / 2, y0 = -bh / 2, y1 = bh / 2;
  if (kind === "arrow") {
    const hx = x1 - G.head, hy = bh * 0.2;
    return `M${x0 + r} ${y0} H${hx} V${y0 - hy} L${x1} 0 L${hx} ${y1 + hy} V${y1} H${x0 + r} A${r} ${r} 0 0 1 ${x0} ${y1 - r} V${y0 + r} A${r} ${r} 0 0 1 ${x0 + r} ${y0} Z`;
  }
  const t = G.tail, tw = cap * 0.42;
  const bottom = kind === "pointer" ? `H${tw} Q${tw * 0.35} ${y1 + t * 0.55} 0 ${y1 + t} Q${-tw * 0.35} ${y1 + t * 0.55} ${-tw} ${y1} H${x0 + r}` : `H${x0 + r}`;
  return `M${x0 + r} ${y0} H${x1 - r} A${r} ${r} 0 0 1 ${x1} ${y0 + r} V${y1 - r} A${r} ${r} 0 0 1 ${x1 - r} ${y1} ${bottom} A${r} ${r} 0 0 1 ${x0} ${y1 - r} V${y0 + r} A${r} ${r} 0 0 1 ${x0 + r} ${y0} Z`;
};
const Tag: React.FC<{ rows: string[]; G: Geo; k: number; bg: string; ink: string; kind: Kind; rot?: number }> = ({ rows, G, k, bg, ink, kind, rot = 0 }) => {
  if (k <= 0.001) return null;
  const d = outline(G, kind), { cap, bw, bh } = G;
  const tx = (G.icon - G.head) / 2;
  return (
    <g transform={`translate(${G.cx} ${G.cy}) rotate(${rot}) scale(${snap(k)})`}>
      <path d={d} transform="translate(9 13)" fill={ink} opacity={0.3} />
      <path d={d} fill={bg} />
      <path d={`M${-bw / 2 + cap * 0.5} ${-bh / 2 + 16} H${bw / 2 - G.head - cap * 0.5}`} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={cap * 0.12} strokeLinecap="round" />
      <path d={d} fill="none" stroke={ink} strokeWidth={INK_W} strokeLinejoin="round" />
      {kind === "cheese" ? <g transform={`translate(${-bw / 2 + cap * 0.5 + G.icon / 2} 0) rotate(-8)`}><CheeseIcon s={G.icon * 0.98} ink={ink} /></g> : null}
      {kind === "pointer" ? [[-1, -0.28], [1, 0.3]].map(([s, dy], i) => {
        const x = s * (bw / 2 + cap * 0.32), y = dy * bh, r = cap * 0.2;
        return <path key={i} d={`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`} fill="#fff6c8" stroke={ink} strokeWidth={5} strokeLinejoin="round" />;
      }) : null}
      {rows.map((s, i) => <Word key={i} s={s} x={tx - textW(s, G.fs) / 2} y={(i - (rows.length - 1) / 2) * G.lh} cap={cap} fill={ink} />)}
    </g>
  );
};
/** keep a tag clear of the score card: if it would touch the card's box, drop it just below the card (or lift above when no room) */
const clearOfScore = (G: Geo): Geo => {
  const C = scoreBox(SCORE_SCR), m = 18;
  if (!hits(G, C, m)) return G;
  let cy = C.y1 + m + G.bh / 2;
  if (cy + G.bh / 2 + G.tail > OH - OM) cy = C.y0 - m - G.bh / 2;
  return { ...G, cy, y0: cy - G.bh / 2, y1: cy + G.bh / 2 + G.tail };
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS);
  if (L.you + L.cheese + L.years + L.showers + L.magnet <= 0.001) return null;
  const scoreUp = L.score > 0.001;
  const yearsG = tagGeo(["YEARS"], YEARS_SCR, "plain"), showersG = tagGeo(["SHOWERS"], SHOWERS_SCR, "plain");
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <Tag rows={["YOU"]} G={tagGeo(["YOU"], YOU_SCR, "arrow")} k={L.you} bg={P.youBg} ink={P.youInk} kind="arrow" rot={6} />
        <Tag rows={["CHEESY", "ACID"]} G={tagGeo(["CHEESY", "ACID"], CHEESE_SCR, "cheese")} k={L.cheese} bg={P.cheeseTag} ink={P.cheeseInk} kind="cheese" />
        <Tag rows={["YEARS"]} G={scoreUp || f < 664 ? clearOfScore(yearsG) : yearsG} k={L.years} bg={P.tagBg} ink={P.tagInk} kind="plain" />
        <Tag rows={["SHOWERS"]} G={scoreUp || f < 664 ? clearOfScore(showersG) : showersG} k={L.showers} bg={P.tagBg} ink={P.tagInk} kind="plain" />
        <Tag rows={["MAGNET"]} G={tagGeo(["MAGNET"], MAGNET_SCR, "pointer")} k={L.magnet} bg={P.magnetTag} ink={P.magnetInk} kind="pointer" />
      </svg>
    </AbsoluteFill>
  );
};
