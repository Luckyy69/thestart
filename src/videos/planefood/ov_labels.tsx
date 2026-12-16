// OWNER: agent b (overlays). THE LABELS (story labelsAt; global frame; wired by the lead in Planefood.tsx UNDER the wipe, the hook text, the
// captions and the watermark). The spec (lead):
//   - "YOU" (labelsAt.you, YOU_SCR; shot 1): a chunky yellow ARROW-SHAPED sign (youBg, ink youInk) pointing LEFT (tilted a touch down) at
//     BEAN's head; SETTLED exactly 1 from 51 (ON "your" 46-52 -> "taste"), held to 80, out 80-86.
//   - "SALTY" + "SWEET" (labelsAt.salty / sweet; SALTY_SCR / SWEET_SCR; shot 2): name tags above each blob (saltyTag pale blue / sweetTag
//     pink, ink labelInk), each with a short soft pointer down to its blob; SETTLED from 118 / 139 (ON "salty" / "sweet"), held to 206.
//   - "SAVORY +" (labelsAt.savory, SAVORY_SCR; shot 4): a big chunky tomato-red tag (savoryTag, ink savoryInk) with a fat round yellow "+"
//     badge stuck on its right end, a pointer down to the flexing tomato; SETTLED from 547 (ON "stronger" 548), held to 578.
//   - "EARS -> FOOD" (labelsAt.ears, EARS_SCR; shot 5): a cream label (earsBg, ink earsInk), TWO rows: "EARS" + a chunky drawn arrow that
//     bends DOWN onto "FOOD" (one row would be 1090 px wide at a 6 % cap: it cannot fit the 1032 px frame); SETTLED from 688, held to 724.
//   - Cap heights >= 6 % of the frame height (the SCR [2]; "SAVORY +" shrinks from the SCR's 7.5 % to fit the frame, never under 6 %);
//     never in the watermark corner / hook band (ov_kit placeBox: everything below TOP_Y), never over a face (cam pass). Scales about each
//     label's own centre; SETTLED values are exactly 1, no rotation change, no blur. No partial words. Static on the hold (no bob).
//   - SALTY + SWEET + "-30%" are up together 163-206: clubLayout (shared with ov_stamp) stacks them so they NEVER overlap (the stamp moves up
//     first, then the tags move down).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { labelsAt, PF_PAL, YOU_SCR, SALTY_SCR, SWEET_SCR, SAVORY_SCR, EARS_SCR, STAMP_SCR, FPS } from "./story";
import { OW, OH, OM, fsForCap, textW, snap, placeBox, tagBox, Word, clamp } from "./ov_kit";

const P = PF_PAL;
const INK_W = 11, SHADOW = { dx: 9, dy: 13, o: 0.3 };
/** a rounded box (centred on 0, 0) with an optional pointer tail at the bottom (tail px tall, at x = tx) as ONE path */
const boxPath = (bw: number, bh: number, r: number, tail = 0, tx = 0) => {
  const x0 = -bw / 2, x1 = bw / 2, y0 = -bh / 2, y1 = bh / 2, tw = tail * 1.25;
  const bottom = tail > 0 ? `H${tx + tw / 2} Q${tx + tw * 0.12} ${y1 + tail * 0.55} ${tx} ${y1 + tail} Q${tx - tw * 0.12} ${y1 + tail * 0.55} ${tx - tw / 2} ${y1} ` : "";
  return `M${x0 + r} ${y0} H${x1 - r} A${r} ${r} 0 0 1 ${x1} ${y0 + r} V${y1 - r} A${r} ${r} 0 0 1 ${x1 - r} ${y1} ${bottom}H${x0 + r} A${r} ${r} 0 0 1 ${x0} ${y1 - r} V${y0 + r} A${r} ${r} 0 0 1 ${x0 + r} ${y0} Z`;
};
/** the shared tag body: drop shadow, fill + ink outline, an inner rim line, a soft top sheen */
const Body: React.FC<{ d: string; bg: string; ink: string; rim: string; inner?: string }> = ({ d, bg, ink, rim, inner }) => (
  <>
    <path d={d} transform={`translate(${SHADOW.dx} ${SHADOW.dy})`} fill={ink} opacity={SHADOW.o} />
    <path d={d} fill={bg} stroke={ink} strokeWidth={INK_W} strokeLinejoin="round" />
    {inner ? <path d={inner} fill="none" stroke={rim} strokeWidth={7} strokeLinejoin="round" opacity={0.9} /> : null}
  </>
);

// ---------------- the shot-2 layout (SALTY, SWEET and the "-30%" stamp never overlap) ----------------
const STAMP_TXT = "-30%", STAMP_ROT = -4;
const tagTail = (cap: number) => cap * 0.42;
const tagIw = (s: string, cap: number) => textW(s, fsForCap(cap));
/** the stamp's on-screen box (unscaled, rotated bbox) at centre y */
const stampGeom = () => {
  const cap = STAMP_SCR[2] * OH, tw = textW(STAMP_TXT, fsForCap(cap)), bw = tw + cap * 0.85, bh = cap * 1.55;
  const rr = (Math.abs(STAMP_ROT) * Math.PI) / 180, ex = (bw / 2) * Math.cos(rr) + (bh / 2) * Math.sin(rr), ey = (bw / 2) * Math.sin(rr) + (bh / 2) * Math.cos(rr);
  return { cap, tw, bw, bh, ex, ey };
};
type Box = { cx: number; cy: number; x0: number; x1: number; y0: number; y1: number };
const overlapX = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1;
const shiftY = <B extends Box>(b: B, dy: number): B => ({ ...b, cy: b.cy + dy, y0: b.y0 + dy, y1: b.y1 + dy });
const GAP = 18;
/** THE CLUB LAYOUT (static: the same on every frame of shot 2): the stamp's centre + the two tag boxes */
export const clubLayout = () => {
  const G = stampGeom();
  const sp = placeBox(STAMP_SCR[0] * OW, STAMP_SCR[1] * OH, G.ex, G.ey);
  let stamp: Box = { cx: sp.x, cy: sp.y, x0: sp.x - G.ex, x1: sp.x + G.ex, y0: sp.y - G.ey, y1: sp.y + G.ey };
  const sc = SALTY_SCR[2] * OH, wc = SWEET_SCR[2] * OH;
  let salty = tagBox(SALTY_SCR, tagIw("SALTY", sc), tagTail(sc)), sweet = tagBox(SWEET_SCR, tagIw("SWEET", wc), tagTail(wc));
  // 1 the tags never overlap each other: the lower one moves down
  const sepTags = () => {
    if (!overlapX(salty, sweet)) return;
    if (salty.cy <= sweet.cy) { if (sweet.y0 < salty.y1 + GAP) sweet = shiftY(sweet, salty.y1 + GAP - sweet.y0); }
    else if (salty.y0 < sweet.y1 + GAP) salty = shiftY(salty, sweet.y1 + GAP - salty.y0);
  };
  sepTags();
  // 2 the stamp clears both: it moves UP first (to the top band), then the tags move down
  for (const t of [salty, sweet]) {
    if (overlapX(stamp, t) && stamp.y1 + GAP > t.y0) {
      const up = Math.min(stamp.y1 + GAP - t.y0, stamp.y0 - (OH * 0.135));
      if (up > 0) stamp = shiftY(stamp, -up);
    }
  }
  for (const k of ["salty", "sweet"] as const) {
    const t = k === "salty" ? salty : sweet;
    if (overlapX(stamp, t) && stamp.y1 + GAP > t.y0) { const s = shiftY(t, stamp.y1 + GAP - t.y0); if (k === "salty") salty = s; else sweet = s; sepTags(); }
  }
  return { stamp, G, salty, sweet };
};

// ---------------- the labels ----------------
/** a name tag (box + pointer + word), scaled by k about the box centre */
const NameTag: React.FC<{ b: ReturnType<typeof tagBox>; k: number; s: string; bg: string; ink: string; rim: string }> = ({ b, k, s, bg, ink, rim }) => {
  if (k <= 0.001) return null;
  const tail = b.y1 - b.y0 - b.bh, r = b.bh * 0.32, tw = tagIw(s, b.cap);
  return (
    <g transform={`translate(${b.cx} ${b.cy}) scale(${k})`}>
      <Body d={boxPath(b.bw, b.bh, r, tail)} bg={bg} ink={ink} rim={rim} inner={boxPath(b.bw - 30, b.bh - 30, r * 0.7)} />
      <path d={boxPath(b.bw - 44, b.bh * 0.34, b.bh * 0.17)} transform={`translate(0 ${-b.bh * 0.22})`} fill="#ffffff" opacity={0.28} />
      <Word s={s} x={-tw / 2} y={0} cap={b.cap} fill={ink} />
    </g>
  );
};

/** "YOU": an arrow-shaped sign pointing left (tilted a touch down toward his face) */
const YouSign: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const cap = YOU_SCR[2] * OH, tw = tagIw("YOU", cap), bh = cap * 1.6, hl = bh * 0.62, fl = bh * 0.16, pad = cap * 0.5;
  const bw = hl + pad * 0.5 + tw + pad, r = bh * 0.3, rot = -10;
  const p = placeBox(YOU_SCR[0] * OW, YOU_SCR[1] * OH, bw / 2 + 12, bh / 2 + fl + 40);
  const x0 = -bw / 2, x1 = bw / 2, y0 = -bh / 2, y1 = bh / 2, xh = x0 + hl;
  const d = `M${x0} 0 L${xh} ${y0 - fl} L${xh} ${y0} H${x1 - r} A${r} ${r} 0 0 1 ${x1} ${y0 + r} V${y1 - r} A${r} ${r} 0 0 1 ${x1 - r} ${y1} H${xh} L${xh} ${y1 + fl} Z`;
  const di = `M${x0 + 26} 0 L${xh + 6} ${y0 - fl + 26} L${xh + 6} ${y0 + 15} H${x1 - r} A${r - 15} ${r - 15} 0 0 1 ${x1 - 15} ${y0 + r} V${y1 - r} A${r - 15} ${r - 15} 0 0 1 ${x1 - r} ${y1 - 15} H${xh + 6} L${xh + 6} ${y1 + fl - 26} Z`;
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${rot}) scale(${k})`}>
      <Body d={d} bg={P.youBg} ink={P.youInk} rim="#fff6c0" inner={di} />
      <Word s="YOU" x={xh + pad * 0.5 + (x1 - xh - pad * 0.5 - tw) / 2 - pad * 0.25} y={0} cap={cap} fill={P.youInk} />
    </g>
  );
};

/** "SAVORY +": a tomato-red tag + a round yellow "+" badge stuck on its right end, a pointer down to the tomato */
const SavoryTag: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  // the widest cap (<= the SCR's) that fits the frame, never under 6 %
  let cap = SAVORY_SCR[2] * OH;
  const need = (c: number) => tagIw("SAVORY", c) + c * 1.15 + c * 1.35;
  if (need(cap) > OW - 2 * OM) cap = Math.max(0.06 * OH, cap * (OW - 2 * OM) / need(cap));
  const tw = tagIw("SAVORY", cap), badge = cap * 1.35, bw = tw + cap * 1.15 + badge * 0.5, bh = cap * 1.75, tail = cap * 0.42, r = bh * 0.32;
  const p = placeBox(SAVORY_SCR[0] * OW, SAVORY_SCR[1] * OH, (bw + badge * 0.5) / 2, bh / 2 + tail);
  const cx = p.x - badge * 0.25, bx = bw / 2, by = -bh * 0.18, br = badge / 2, pl = br * 0.62, pt = br * 0.2;
  const plus = `M${-pt} ${-pl + pt} A${pt} ${pt} 0 0 1 ${pt} ${-pl + pt} V${-pt} H${pl - pt} A${pt} ${pt} 0 0 1 ${pl - pt} ${pt} H${pt} V${pl - pt} A${pt} ${pt} 0 0 1 ${-pt} ${pl - pt} V${pt} H${-pl + pt} A${pt} ${pt} 0 0 1 ${-pl + pt} ${-pt} H${-pt} Z`;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${k}) translate(${cx - p.x} 0)`}>
      <Body d={boxPath(bw, bh, r, tail, badge * 0.25)} bg={P.savoryTag} ink={P.labelInk} rim="#ffb09a" inner={boxPath(bw - 30, bh - 30, r * 0.7)} />
      <path d={boxPath(bw - 44, bh * 0.34, bh * 0.17)} transform={`translate(0 ${-bh * 0.22})`} fill="#ffffff" opacity={0.22} />
      <Word s="SAVORY" x={-bw / 2 + cap * 0.55} y={0} cap={cap} fill={P.savoryInk} stroke={P.labelInk} sw={cap * 0.09} />
      <g transform={`translate(${bx} ${by})`}>
        <circle cx={SHADOW.dx * 0.8} cy={SHADOW.dy * 0.8} r={br} fill={P.labelInk} opacity={SHADOW.o} />
        <circle r={br} fill={P.labelRim} stroke={P.labelInk} strokeWidth={INK_W} />
        <circle r={br - 15} fill="none" stroke="#fff2a8" strokeWidth={6} />
        <path d={plus} fill={P.labelInk} stroke={P.labelInk} strokeWidth={4} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/** "EARS -> FOOD": two rows, the drawn arrow from EARS bends down onto FOOD */
const EarsLabel: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const cap = EARS_SCR[2] * OH, wE = tagIw("EARS", cap), wF = tagIw("FOOD", cap), th = cap * 0.17;
  const g1 = cap * 0.28, run = cap * 0.62, ax = wE + g1 + run;            // the arrow's vertical x (content coords from EARS' left)
  const fx0 = ax - wF / 2, cx0 = Math.min(0, fx0), cx1 = Math.max(ax + th * 2.2, fx0 + wF), iw = cx1 - cx0;
  const rowGap = cap * 0.85, pad = cap * 0.55, bw = iw + pad * 2, bh = cap * 2 + rowGap + pad * 1.6, r = cap * 0.5;
  const p = placeBox(EARS_SCR[0] * OW, EARS_SCR[1] * OH, bw / 2, bh / 2);
  const ox = -iw / 2 - cx0, y1 = -bh / 2 + pad * 0.8 + cap / 2, y2 = y1 + cap + rowGap;
  // the arrow: from EARS' right edge (row 1 middle) right, a round bend, down to a fat head just above FOOD's cap
  const sx = ox + wE + g1, vx = ox + ax, rb = cap * 0.4, tipY = y2 - cap / 2 - cap * 0.1, hh = cap * 0.42, hw = cap * 0.4;
  const shaft = `M${sx} ${y1} H${vx - rb} Q${vx} ${y1} ${vx} ${y1 + rb} V${tipY - hh}`;
  const head = `M${vx - hw} ${tipY - hh} L${vx + hw} ${tipY - hh} L${vx} ${tipY} Z`;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${k})`}>
      <Body d={boxPath(bw, bh, r)} bg={P.earsBg} ink={P.earsInk} rim={P.labelRim} inner={boxPath(bw - 30, bh - 30, r * 0.7)} />
      <Word s="EARS" x={ox} y={y1} cap={cap} fill={P.earsInk} />
      <path d={shaft} fill="none" stroke={P.earsInk} strokeWidth={th * 2} strokeLinecap="round" strokeLinejoin="round" />
      <path d={head} fill={P.earsInk} stroke={P.earsInk} strokeWidth={th * 0.9} strokeLinejoin="round" />
      <Word s="FOOD" x={ox + fx0} y={y2} cap={cap} fill={P.earsInk} />
    </g>
  );
};

export const Labels: React.FC = () => {
  const f = useCurrentFrame();
  const L = labelsAt(f / FPS);
  const you = snap(L.you), salty = snap(L.salty), sweet = snap(L.sweet), savory = snap(L.savory), ears = snap(L.ears);
  if (Math.max(you, salty, sweet, savory, ears) <= 0.001) return null;
  const C = salty > 0.001 || sweet > 0.001 ? clubLayout() : null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <YouSign k={clamp(you, 0, 2)} />
        {C ? <NameTag b={C.salty} k={salty} s="SALTY" bg={P.saltyTag} ink={P.labelInk} rim="#ffffff" /> : null}
        {C ? <NameTag b={C.sweet} k={sweet} s="SWEET" bg={P.sweetTag} ink={P.labelInk} rim="#ffffff" /> : null}
        <SavoryTag k={savory} />
        <EarsLabel k={ears} />
      </svg>
    </AbsoluteFill>
  );
};
