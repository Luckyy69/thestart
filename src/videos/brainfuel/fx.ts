// OWNER: agent c (cast + fx). Every EFFECT card for "Brainfuel" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (signHomeAt, brainy via cast_en_brainy) + body contracts (pieSliceAt, puckTopAt, readoutAt):
//   THE CRUNCH (biteAt.chomp ON 3 + 27): golden crumbs + yellow pop ticks off the sandwich top at Brainy's mouth.
//   THE GULP (pieAt.gulp): a few crumbs tumbling off Brainy's mouth; THE REFILL (pieAt.refill 157 / 167 / 177): a cream 4-point sparkle at
//     the refilled slice (pieSliceAt(0)).
//   THE KA-CHING (tagAt.ka 223): gold ticks + 2 sparkles round the price tag (no coins, no money, no symbols).
//   THE LAMP CLICK (lampAt.click 314 / 758): yellow ticks round the puck (puckTopAt).
//   THE DIAL SWEAT (thinkDialAt.sweat 362-418): 3 cute blue sweat drops leaping off Brainy's head (beside it, never over its eyes).
//   THE METER BIP (meterAt.bip 397): tiny green ticks round the readout (readoutAt).
//   THE BATTERY ICON (batteryAt, shot 3 meme): a FLOATING battery (shell, FULL green fill, a yellow LIGHTNING BOLT glowing by .bolt) above
//     Brainy, bobbing on the beat; NO cable, NO plug, ever.
//   THE FOLLOW SPARKLE (followAt.sparkle 692): sparkles round the board's rim (never over its letters); THE POOF (745-753): FILLED white puffs.
//   THE FRESH SANDWICH (biteAt.fresh 758): a sparkle on the plate.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept): never hidden behind a prop.
// Rules: nothing pops on one frame; no words; nothing in the watermark corner; nothing over a face; no tube / worm shapes; never a cable.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, EN_PAL, biteAt, lampAt, batteryAt, followAt, pieAt, tagAt, thinkDialAt, meterAt, beatPh, pair, FOLLOW_W, FOLLOW_H, platePt } from "./story";
import { signHomeAt, handAt } from "./cast";
import { brainyHead, brainyMouth, tagCenterAt } from "./cast_en_brainy";
import { cloudPts, drawSparkle, drawSweat } from "./glyph";
import { puckTopAt, pieSliceAt, readoutAt } from "./body";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = EN_PAL;
const ticks = (g: G, cx: number, cy: number, r0: number, len: number, k: number, a0: number, a1: number, n: number, d = 0, col = "#ffd23a") => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 1.5); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0) + d * 0.05, q0 = r0 * (1 + 0.2 * (1 - k)), q1 = q0 + len * (0.75 + 0.25 * ((i * 7) % 3) / 2);
    for (const [w, c] of [[len * 0.3 + 8, INK], [len * 0.3, col]] as [number, string][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0); g.lineTo(cx + Math.cos(a) * q1, cy + Math.sin(a) * q1); g.stroke(); }
  }
  g.restore();
};
/** crumbs: n filled golden bits flying out (k 0..1), falling a little */
const crumbs = (g: G, cx: number, cy: number, r: number, k: number, n = 7, a0 = -Math.PI, a1 = 0) => {
  if (k <= 0.001 || k >= 0.999) return;
  g.save(); g.lineWidth = Math.max(2, r * 0.04); g.strokeStyle = INK;
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0), d = r * (0.25 + 0.65 * Math.sqrt(k)), q = r * 0.12 * (0.8 + 0.4 * ((i * 37) % 10) / 10) * (1 - 0.5 * k);
    g.globalAlpha = Math.min(1, 3 * (1 - k)); g.fillStyle = i % 3 === 0 ? P.lettuce : P.crumb;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d + r * 0.5 * k * k;
    g.beginPath(); g.ellipse(x, y, q, q * 0.8, i, 0, TAU); g.fill(); g.stroke();
  }
  g.restore();
};
/** FILLED round puffs flying out (the poof) */
const burst = (g: G, cx: number, cy: number, r: number, k: number, n = 7) => {
  if (k <= 0.001 || k >= 0.999) return;
  g.save(); g.lineWidth = Math.max(2, r * 0.045); g.strokeStyle = INK; g.fillStyle = "#ffffff";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.35, d = r * (0.2 + 0.6 * Math.sqrt(k)), q = r * 0.26 * (1 - k) * (0.85 + 0.3 * ((i * 37) % 10) / 10);
    g.globalAlpha = Math.min(1, 3 * (1 - k));
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, q, 0, TAU); g.fill(); g.stroke();
  }
  g.restore();
};
/** THE BATTERY ICON: a rounded battery shell, a FULL green fill, a yellow lightning bolt (glow g) */
const battery = (g: G, lvl: number, glow: number) => {
  g.save(); g.lineJoin = "round";
  const rr = (x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  if (glow > 0.01) { g.globalAlpha = 0.5 * glow; g.fillStyle = P.boltGlow; g.beginPath(); g.ellipse(250, 256, 235, 150 + 20 * glow, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
  rr(60, 150, 360, 212, 40); g.fillStyle = P.battery; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  rr(420, 210, 34, 92, 12); g.fillStyle = P.batteryDk; g.fill(); g.stroke();
  rr(86, 176, 308 * lvl, 160, 24); g.fillStyle = P.batteryFill; g.fill();
  g.fillStyle = "rgba(255,255,255,0.3)"; rr(100, 188, 280 * lvl, 34, 14); g.fill();
  g.beginPath(); g.moveTo(262, 160); g.lineTo(180, 268); g.lineTo(240, 268); g.lineTo(216, 352); g.lineTo(304, 236); g.lineTo(244, 236); g.closePath();
  g.fillStyle = P.bolt; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  if (id === 1 || id === 3) {
    const B = biteAt(t);
    // THE CRUNCH: crumbs + pop ticks at Brainy's mouth on the sandwich (in front of the sandwich)
    if (f < 342) {
      const f0 = f < 20 ? 3 : 27, k = cl((f - f0) / 10);
      if (k > 0 && k < 1) card(`enCrunch|${f0}|${q8(k)}|${pair(f)}`, (p) => { crumbs(p.g, 256, 256, 230, k, 4, -Math.PI * 0.04, Math.PI * 0.26); crumbs(p.g, 256, 256, 230, k, 4, Math.PI * 0.74, Math.PI * 1.04); ticks(p.g, 256, 256, 120, 60, 1 - k, Math.PI * 0.15, Math.PI * 0.85, 5, pair(f)); }, (() => { const a = handAt(id, f0 / FPS, "R"), b = handAt(id, f0 / FPS, "L"); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.09, Math.max(a[2], b[2]) + 0.02] as V3; })(), 0.32, 0.32, 0.5);
    }
    // THE GULP: crumbs tumbling off Brainy's mouth while it gulps a slice
    const Pi = pieAt(t);
    if (Pi.gulp > 0.02 && Pi.gulp < 0.98 && f < 342) { const k = (Pi.gulp * 3) % 1; card(`enGulp|${q8(k)}`, (p) => crumbs(p.g, 256, 200, 160, k, 4, Math.PI * 0.15, Math.PI * 0.85), brainyMouth(id, t), 0.2, 0.2, 0.3); }
    // THE REFILL sparkle on the refilled slice
    if (Pi.refill > 0.03 && f < 342) card(`enRefill|${q8(Pi.refill)}`, (p) => { drawSparkle(p.g, 256, 256, 150 * (0.5 + 0.5 * Pi.refill), Pi.refill, P.pieBolt); drawSparkle(p.g, 380, 150, 60, Pi.refill, "#fff6c8"); }, pieSliceAt(0), 0.2, 0.2, 0.15);
    // THE KA-CHING round the price tag
    const Tg = tagAt(t);
    if (Tg.ka > 0.03 && f < 342) card(`enKa|${q8(Tg.ka)}|${pair(f)}`, (p) => { ticks(p.g, 256, 256, 170, 60, Tg.ka, -Math.PI * 0.6, Math.PI * 0.35, 6, pair(f), "#ffd23a"); drawSparkle(p.g, 470, 90, 40, Tg.ka, "#fff6c8"); drawSparkle(p.g, 455, 420, 38, Tg.ka, "#fff6c8"); }, tagCenterAt(id, t), 0.6, 0.6, 0.2);
    // THE LAMP CLICK
    const L = lampAt(t);
    if (L.click > 0.01) card(`enClick|${q8(L.click)}|${pair(f)}`, (p) => ticks(p.g, 256, 256, 90, 70, L.click, -Math.PI * 0.95, -Math.PI * 0.05, 5, pair(f)), at(puckTopAt(t), 0, 0.05, 0), 0.3, 0.3, 0.5);
    // THE FRESH SANDWICH sparkle on the plate
    if (id === 3 && B.fresh > 0.03) card(`enFresh|${q8(B.fresh)}`, (p) => { drawSparkle(p.g, 200, 220, 120 * (0.6 + 0.4 * B.fresh), B.fresh, "#fff6c8"); drawSparkle(p.g, 360, 140, 60, B.fresh, "#fff6c8"); }, at(platePt(), 0, 0.08, 0), 0.28, 0.28, 0.6);
  }
  if (id === 2) {
    // THE DIAL SWEAT: 3 cute drops leaping off Brainy's head (beside its crown, never over its eyes)
    const Td = thinkDialAt(t);
    if (Td.sweat > 0.01) {
      const H = brainyHead(id, t);
      for (let i = 0; i < 3; i++) {
        const ph = (((f - 362) / 14 + i / 3) % 1 + 1) % 1, sd = i === 1 ? 1 : -1, k = Td.sweat * Math.sin(Math.PI * ph);
        if (k < 0.03) continue;
        const x = sd * (0.38 + 0.2 * ph), y = 0.28 + 0.16 * Math.sin(Math.PI * ph) - 0.1 * ph * ph;
        card(`enSweat|${i}|${q8(k)}|${Math.round(ph * 12)}`, (p) => drawSweat(p.g, 256, 256, 300, k), at(H, x, y, 0), 0.14, 0.14, 0.15, { rot: -sd * (0.3 + 0.5 * ph) });
      }
    }
    // THE METER BIP: tiny green ticks round the readout
    const M = meterAt(t);
    if (M.bip > 0.03) card(`enBip|${q8(M.bip)}`, (p) => ticks(p.g, 256, 256, 160, 55, M.bip, 0, TAU, 8, 0, "#7aff9a"), readoutAt(), 0.4, 0.4, 0.1);
  }
  if (id === 3) {
    // THE BATTERY ICON (floating above Brainy, bobbing on the beat)
    const Bt = batteryAt(t);
    if (Bt.on > 0.01) { const bob = 0.012 * Math.sin(beatPh(f) * TAU), pulse = 1 + 0.08 * Bt.charge; card(`enBatt|${q8(Bt.on)}|${q8(Bt.bolt)}|${q8(Bt.charge)}`, (p) => battery(p.g, Bt.level, Bt.bolt), at(brainyHead(id, t), 0.02, 0.26 + bob, 0), 0.4 * Bt.on * pulse, 0.4 * Bt.on * pulse, 0.1); }
    // THE FOLLOW SPARKLE: round the board's rim (an ellipse the board's size), never over its letters
    const Fo = followAt(t);
    if (Fo.sparkle > 0.03 || (f >= 744 && f < 753)) {
      const sh = signHomeAt(id, t);
      if (Fo.sparkle > 0.03) card(`enSpark|${q8(Fo.sparkle)}`, (p) => {
        const g = p.g, k = Fo.sparkle; g.save(); g.lineCap = "round";
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * TAU + 0.3, ex = Math.cos(a), ey = Math.sin(a), l = 60 * (0.6 + 0.4 * k);
          const x0 = 512 + ex * (370 + 20 * (1 - k)), y0 = 256 + ey * (150 + 20 * (1 - k));
          for (const [w, c] of [[26, INK], [16, "#fff4c8"]] as [number, string][]) { g.globalAlpha = cl(k * 1.5); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + ex * l, y0 + ey * l); g.stroke(); }
        }
        g.restore();
      }, sh, FOLLOW_W * 1.6, FOLLOW_W * 0.8, 0.05, { cw: 1024, ch: 512 });
      // THE POOF (744-753): ONE round fluffy cloud at BOARD height (above his head) bursts over the shrinking sign (cast: board + pole shrink
      // together toward the board centre 743.5-745.5, inside it), holds, then dissolves into a few round puffs drifting OUT + UP. Nothing
      // vertical, nothing below the cloud's bottom (his head top): his fist is simply left empty.
      if (f >= 744 && f < 753) {
        const hc = signHomeAt(id, 743 / FPS), S = 1.5, q = f - 744;
        card(`enPoof|${q8(q / 9)}`, (p) => {
          const g = p.g, sx = 512 / S, cx = 256, cy = 256, rx = FOLLOW_W * 0.44 * sx, ry = FOLLOW_H * 0.95 * sx;
          const grow = q < 1 ? 0.88 + 0.12 * q : 1, br = q < 2.5 ? 0 : Math.min(1, (q - 2.5) / 6.5);
          const puffs: [number, number, number][] = [];
          for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU + 0.15; puffs.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, (0.12 + 0.04 * ((i * 5) % 3) / 2) * sx]); }
          g.save(); g.lineJoin = "round";
          if (br <= 0) {
            const path = () => { g.beginPath(); for (const [x, y, r] of puffs) { const R = r * grow, X = cx + (x - cx) * grow, Y = cy + (y - cy) * grow; g.moveTo(X + R, Y); g.arc(X, Y, R, 0, TAU); } };
            path(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#ffffff"; g.fill();
            g.beginPath(); g.ellipse(cx, cy, rx * grow, ry * grow, 0, 0, TAU); g.fill();
            g.save(); path(); g.ellipse(cx, cy, rx * grow, ry * grow, 0, 0, TAU); g.clip();
            g.fillStyle = "rgba(170,150,205,0.18)"; g.beginPath(); g.ellipse(cx, cy + ry * 0.75, rx * 1.1, ry * 0.55, 0, 0, TAU); g.fill(); g.restore();
          } else {
            // the dissolve: 6 round puffs (filled white, ink rims) drifting outward + UPWARD, shrinking away
            const SP: [number, number, number][] = [[-0.06, 1.25, 0.13], [-0.3, 0.75, 0.15], [-0.52, 1.35, 0.11], [-0.72, 0.8, 0.14], [-0.95, 1.2, 0.12]];
            for (const [an, dm, r0] of SP) {
              const a = Math.PI * an, d = (0.2 + 0.26 * br) * dm * sx, R = r0 * sx * (1 - br) * (1 - 0.3 * br);
              if (R < 2) continue;
              const X = cx + Math.cos(a) * d * 1.35, Y = cy + Math.sin(a) * d * 0.45 - 0.04 * br * sx;
              g.beginPath(); g.arc(X, Y, R, 0, TAU); g.lineWidth = 10 * (1 - 0.5 * br); g.strokeStyle = INK; g.stroke(); g.fillStyle = "#ffffff"; g.fill();
              g.fillStyle = "rgba(170,150,205,0.22)"; g.beginPath(); g.arc(X, Y + R * 0.25, R * 0.7, 0, Math.PI); g.fill();
            }
          }
          g.restore();
        }, hc, S, S, 0.08);
      }
    }
  }
  void FOLLOW_H;
  return out;
};
