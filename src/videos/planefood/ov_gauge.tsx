// OWNER: agent b (overlays). THE GAUGE PLATE (shot 3: story dryAt; global frame; wired by the lead in Planefood.tsx). The spec (lead):
//   - A chunky cream plate (gaugeBg, ink gaugeInk, a yellow rim labelRim) at GAUGE_SCR (centre x; its TOP edge as high as the top band allows;
//     cap height GAUGE_SCR[2] >= 6 %). "LOW PRESSURE" is 1276 px wide on one line at a 6 % cap (the frame is 1032 px inside its margins), so
//     the plate has THREE centred rows: [a dry DROPLET icon] "DRY AIR" / [the round GAUGE icon] "LOW" / "PRESSURE". The droplet: an ink-rimmed
//     drop with only a little blue left in its bottom (dry); the gauge: a cream dial, a red LOW zone on the left, a fat rounded needle that
//     DROPS from upper-right to the red zone with dryAt.pressure (257-268). No text in either icon.
//   - "DRY AIR" (dryAt.dryLine: SETTLED exactly 1 from 242 = ON "air" 243) pops in with the plate (dryAt.plate = the plate's own scale, about
//     the first row's centre). The plate then GROWS DOWN (its top edge fixed) to make room as "LOW" + "PRESSURE" pop in together about their
//     own centres (dryAt.lowLine: SETTLED from 263 = ON "pressure" 264). Both held to 326, out 326-332. No partial words.
//   - Never over BEAN's face (cam pass: his head below the plate's bottom ~0.42 of the frame height 258-332), clear of the hook band + the
//     watermark corner (the top band).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { dryAt, PF_PAL, GAUGE_SCR, FPS } from "./story";
import { OW, OH, OM, TOP_Y, fsForCap, textW, clamp, snap, Word } from "./ov_kit";

const P = PF_PAL, INK_W = 11;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/** the dry droplet icon (size s = its height), centred */
const Droplet: React.FC<{ s: number }> = ({ s }) => {
  const w = s * 0.72, h = s;
  const d = `M0 ${-h / 2} C${w * 0.18} ${-h * 0.22} ${w / 2} ${-h * 0.02} ${w / 2} ${h * 0.16} A${w / 2} ${w / 2} 0 0 1 ${-w / 2} ${h * 0.16} C${-w / 2} ${-h * 0.02} ${-w * 0.18} ${-h * 0.22} 0 ${-h / 2} Z`;
  const lvl = h * 0.3;
  return (
    <g>
      <defs><clipPath id="pfDropClip"><path d={d} /></clipPath></defs>
      <path d={d} fill="#fffdf6" />
      <g clipPath="url(#pfDropClip)">
        <rect x={-w} y={lvl} width={w * 2} height={h} fill={P.frost} />
        <path d={`M${-w} ${lvl} Q${-w / 4} ${lvl - s * 0.06} 0 ${lvl} T${w} ${lvl}`} fill={P.frost} />
      </g>
      <path d={d} fill="none" stroke={P.gaugeInk} strokeWidth={INK_W * 0.85} strokeLinejoin="round" />
      <ellipse cx={-w * 0.16} cy={-h * 0.02} rx={w * 0.08} ry={h * 0.13} fill="#ffffff" opacity={0.9} transform={`rotate(18 ${-w * 0.16} ${-h * 0.02})`} />
    </g>
  );
};

/** the round gauge icon (diameter s), the needle at u (0 = upper-right .. 1 = down in the red LOW zone) */
const GaugeIcon: React.FC<{ s: number; u: number }> = ({ s, u }) => {
  const R = s / 2, a = lerp(-45, -160, u) * (Math.PI / 180), nl = R * 0.66, nw = R * 0.17;
  const arc = (a0: number, a1: number, rr: number) => { const p0 = [Math.cos(a0) * rr, Math.sin(a0) * rr], p1 = [Math.cos(a1) * rr, Math.sin(a1) * rr]; return `M${p0[0]} ${p0[1]} A${rr} ${rr} 0 0 1 ${p1[0]} ${p1[1]}`; };
  const D = Math.PI / 180;
  // the needle: a fat rounded wedge from the hub (drawn in the needle's own frame: along +x)
  const nd = `M0 ${-nw} L${nl} ${-nw * 0.35} Q${nl + nw * 0.45} 0 ${nl} ${nw * 0.35} L0 ${nw} Z`;
  return (
    <g>
      <circle r={R} fill={P.gaugeFace} stroke={P.gaugeInk} strokeWidth={INK_W * 0.85} />
      <path d={arc(-200 * D, -150 * D, R * 0.7)} fill="none" stroke={P.gaugeRed} strokeWidth={R * 0.2} strokeLinecap="round" />
      <path d={arc(-128 * D, -60 * D, R * 0.7)} fill="none" stroke={P.labelRim} strokeWidth={R * 0.2} strokeLinecap="round" />
      <path d={arc(-38 * D, 20 * D, R * 0.7)} fill="none" stroke="#8fd27a" strokeWidth={R * 0.2} strokeLinecap="round" />
      <g transform={`rotate(${(a * 180) / Math.PI})`}><path d={nd} fill={P.needle} stroke={P.needle} strokeWidth={4} strokeLinejoin="round" /></g>
      <circle r={R * 0.17} fill={P.needle} />
      <circle r={R * 0.07} cx={-R * 0.04} cy={-R * 0.04} fill="#ffffff" opacity={0.55} />
    </g>
  );
};

export const Gauge: React.FC = () => {
  const f = useCurrentFrame();
  const D = dryAt(f / FPS);
  const pk = snap(D.plate), k1 = snap(D.dryLine), k2 = snap(D.lowLine);
  if (pk <= 0.001) return null;
  const cap = GAUGE_SCR[2] * OH, fs = fsForCap(cap), pad = cap * 0.5, gap = cap * 0.4, ig = cap * 0.3;
  const wDry = textW("DRY AIR", fs), wLow = textW("LOW", fs), wPr = textW("PRESSURE", fs);
  const dropS = cap * 1.25, gS = cap * 1.3;
  const r1 = dropS * 0.72 + ig + wDry, r2 = gS + ig + wLow, r3 = wPr;
  const bw = Math.min(OW - 2 * OM, Math.max(r1, r2, r3) + pad * 2.2);
  const h1 = cap + pad * 2, h3 = cap * 3 + gap * 2 + pad * 2;
  const grow = clamp(k2, 0, 1), bh = lerp(h1, h3, grow);
  const cx = clamp(GAUGE_SCR[0] * OW, OM + bw / 2, OW - OM - bw / 2), top = Math.max(TOP_Y * OH, GAUGE_SCR[1] * OH - h3 / 2);
  const y1 = top + pad + cap / 2, y2 = y1 + cap + gap, y3 = y2 + cap + gap;
  const rr = Math.min(bh * 0.22, cap * 0.55);
  const row = (k: number, y: number, w: number, kids: React.ReactNode) => k <= 0.001 ? null : (
    <g transform={`translate(${cx} ${y}) scale(${k}) translate(${-w / 2} 0)`}>{kids}</g>
  );
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${OW} ${OH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(${cx} ${y1}) scale(${pk}) translate(${-cx} ${-y1})`}>
          <rect x={cx - bw / 2 + 9} y={top + 13} width={bw} height={bh} rx={rr} fill={P.gaugeInk} opacity={0.3} />
          <rect x={cx - bw / 2} y={top} width={bw} height={bh} rx={rr} fill={P.gaugeBg} stroke={P.gaugeInk} strokeWidth={INK_W} />
          <rect x={cx - bw / 2 + 16} y={top + 16} width={bw - 32} height={bh - 32} rx={rr * 0.75} fill="none" stroke={P.labelRim} strokeWidth={8} />
          {row(k1, y1, r1, <>
            <g transform={`translate(${dropS * 0.36} 0)`}><Droplet s={dropS} /></g>
            <Word s="DRY AIR" x={dropS * 0.72 + ig} y={0} cap={cap} fill={P.gaugeInk} />
          </>)}
          {grow > 0.02 ? <path d={`M${cx - bw / 2 + 40} ${(y1 + y2) / 2} H${cx + bw / 2 - 40}`} stroke={P.gaugeInk} strokeOpacity={0.18 * grow} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 18" /> : null}
          {row(k2, y2, r2, <>
            <g transform={`translate(${gS / 2} 0)`}><GaugeIcon s={gS} u={D.pressure} /></g>
            <Word s="LOW" x={gS + ig} y={0} cap={cap} fill={P.gaugeInk} />
          </>)}
          {row(k2, y3, r3, <Word s="PRESSURE" x={0} y={0} cap={cap} fill={P.gaugeInk} />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
