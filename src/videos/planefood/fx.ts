// OWNER: agent c (cast + fx). Every EFFECT card for "Planefood" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (headAt, noseAt, mouthAt, earAt, glassAt, signHomeAt):
//   THE CLINK (biteAt.clink 8; shot 1): 3 tiny ink ticks at the fork on the meal box.
//   THE STAMP DUST (shot 2, the slam 169): a soft round dust puff on the tray between SALTY + SWEET.
//   THE DRY SPARKLES (dryAt.dry; shot 3): tiny pale crackle sparkles drifting round BEAN (dry air); THE EAR POP (dryAt.pop 266): a little
//     round "pop" ring + 3 ticks at his window-side ear.
//   THE NUMB PUFF (numbAt.nose): a soft frosty white COTTON PUFF settling ON his red nose (a round cloud, frost sparkles), melting away.
//   THE TASTE-BUD SPARKLES (numbAt.budsOn / buds): 5 little round yellow sparkle icons in an arc under his mouth, DIMMING to grey on "buds".
//   THE SOUND RINGS (ringsAt; shots 3, 4, 5): soft ROUND concentric cream rings rippling out of the engine (the window) across the cabin /
//     the giant window over the tray; a big ring ON "engine" 428 + "noise" 437 (burst); each ring arriving at the blobs ON 453 / 463 / 473 /
//     482 (hit); shot 5: the rings FLOW from the window into his cupped ears (ears). NEVER zigzag bolts, never tubes.
//   THE DIZZY STARS (flavourAt("sweet").dizzy; shot 4): 3 little stars circling SWEET's head.
//   THE POWER-UP (flavourAt("savory").flex; shot 4): warm sparkles + soft round glow rings round SAVORY, a pulse ON 548.
//   THE DELIGHT (toastAt.ahh 648; shot 5): sparkles bursting round his head; THE EAR ARROW (earsAt.arrow): a soft dotted round-headed arrow
//     from his ear down to the tray.
//   THE FOLLOW SPARKLE (followAt.sparkle 728) round the board's rim; THE POOFS (786-796): FILLED white puffs over the sign, the glass + the
//     tiny savory.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face (the nose puff sits ON the nose only); no tube / worm / bolt shapes.
// BUILT (agent c): soft rings (a cream core, a warm halo, a thin soft ink) that never cross a face (radius-limited round the engine; arcs
// on the OUTER side of his ears; round a blob outside its body); a low dust cloud for the stamp; THE POOF = one opaque round cloud over the
// board (radius >= FOLLOW_W x 0.65) that holds while the sign fades inside it, then bursts into FILLED lilac-shaded puffs.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, PF_PAL, SHOTS, TRAY, GW_C, SALTY_C, SWEET_C, FOLLOW_W, biteAt, dryAt, numbAt, ringsAt, flavourAt,
  toastAt, earsAt, followAt, enginePt, mealPt, cupRestPt, blobTrayPt,
} from "./story";
import { signHomeAt, headAt, noseAt, mouthAt, earAt, glassAt } from "./cast";
import { blobRadAt } from "./cast_pf_blobs";
import { drawSparkle } from "./glyph";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sm2 = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = PF_PAL;
const ticks = (g: G, cx: number, cy: number, r0: number, len: number, k: number, a0: number, a1: number, n: number, col = "#ffd23a") => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 1.5); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0), q0 = r0 * (1 + 0.2 * (1 - k)), q1 = q0 + len;
    for (const [w, c] of [[len * 0.3 + 8, INK], [len * 0.3, col]] as [number, string][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0); g.lineTo(cx + Math.cos(a) * q1, cy + Math.sin(a) * q1); g.stroke(); }
  }
  g.restore();
};
/** a cartoon CLOUD from round puffs: the ink rims first, then the fills (the union reads as ONE cloud), a sheen */
const cloud = (g: G, puffs: [number, number, number][], fill: string, hi: string, lw: number, a = 1, shade = "#e2d8ef") => {
  if (a < 0.02 || !puffs.length) return;
  g.save(); g.globalAlpha *= cl(a);
  g.fillStyle = INK; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + lw, 0, TAU); g.fill(); }
  g.fillStyle = shade; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.fillStyle = fill; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.06, y - r * 0.12, r * 0.92, r * 0.84, 0, 0, TAU); g.fill(); }
  g.fillStyle = hi; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.42, r * 0.34, r * 0.2, -0.4, 0, TAU); g.fill(); }
  g.restore();
};
/** a puff cloud of n round puffs round (cx, cy), size R, k = its scale */
const puffRing = (cx: number, cy: number, R: number, k: number, n = 8): [number, number, number][] => {
  const out: [number, number, number][] = [[cx, cy, R * 0.45 * k]];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU + 0.3; out.push([cx + Math.cos(a) * R * 0.55 * k, cy + Math.sin(a) * R * 0.4 * k, R * (0.26 + 0.05 * (i % 3)) * k]); }
  return out;
};
/** SOFT ROUND RINGS: n concentric rings expanding with phase ph (0..1 loops) from r0 to R: a warm soft halo, a cream core, a thin soft ink;
 *  fading in near r0 and out at R. arc = [a0, a1] draws only that arc (radians, canvas) */
const rings = (g: G, cx: number, cy: number, R: number, ph: number, k: number, n = 3, sy = 1, r0 = 0.12, arc: [number, number] = [0, TAU]) => {
  if (k < 0.02) return;
  g.save(); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const q = (ph + i / n) % 1, r = R * (r0 + (1 - r0) * q), a = cl(k) * Math.sin(Math.PI * q) ** 0.8;
    if (a < 0.02) continue;
    const w = R * 0.07;
    const path = () => { g.beginPath(); g.ellipse(cx, cy, r, r * sy, 0, arc[0], arc[1]); };
    g.globalAlpha = a * 0.35; g.lineWidth = w * 3.2; g.strokeStyle = P.ringHi; path(); g.stroke();
    g.globalAlpha = a * 0.8; g.lineWidth = w + 6; g.strokeStyle = INK; path(); g.stroke();
    g.globalAlpha = a; g.lineWidth = w; g.strokeStyle = P.ring; path(); g.stroke();
    g.globalAlpha = a * 0.8; g.lineWidth = w * 0.35; g.strokeStyle = P.ringHi; g.beginPath(); g.ellipse(cx, cy - w * 0.15, r, r * sy, 0, arc[0] === 0 && arc[1] === TAU ? Math.PI * 1.05 : arc[0], arc[0] === 0 && arc[1] === TAU ? Math.PI * 1.7 : arc[1]); g.stroke();
  }
  g.restore();
};
/** FILLED round puffs flying out (the poof): white with a soft lilac underside + an ink rim (never hollow rings) */
const burst = (g: G, cx: number, cy: number, r: number, k: number, n = 7) => {
  if (k <= 0.001 || k >= 0.999) return;
  g.save();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.35, d = r * (0.25 + 0.6 * Math.sqrt(k)), q = r * 0.3 * (1 - k) ** 0.8, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.9;
    if (q < 1) continue;
    g.globalAlpha = Math.min(1, 2.5 * (1 - k));
    g.fillStyle = INK; g.beginPath(); g.arc(x, y, q + Math.max(2, r * 0.03), 0, TAU); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill();
    g.fillStyle = "#ddd2ec"; g.beginPath(); g.ellipse(x + q * 0.1, y + q * 0.42, q * 0.8, q * 0.45, 0, 0, TAU); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(x - q * 0.1, y - q * 0.05, q * 0.82, q * 0.62, 0, 0, TAU); g.fill();
  }
  g.restore();
};
/** a LOW DUST CLOUD (the stamp slam): soft cream puffs spreading sideways along the floor, shrinking + fading */
const dust = (g: G, cx: number, cy: number, R: number, u: number) => {
  if (u <= 0 || u >= 1) return;
  const pf: [number, number, number][] = [];
  for (let i = 0; i < 7; i++) { const s = (i - 3) / 3, d = R * (0.2 + 0.8 * Math.sqrt(u)) * s, q = R * (0.13 + 0.12 * (1 - s * s)) * (1 - 0.55 * u); pf.push([cx + d, cy - q * 0.5 - R * 0.12 * (1 - s * s) * Math.sqrt(u), q]); }
  cloud(g, pf, "#fff6ea", "#ffffff", 0, 1 - sm2((u - 0.35) / 0.65), "#f6e8d0");
};
export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C, place = SHOTS[id - 1].place;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  if (place === "cabin") {
    // THE CLINK (shot 1): 3 little ticks over the fork on the meal box
    const Bt = biteAt(t);
    if (Bt.clink > 0.05) card(`pfClink|${q8(Bt.clink)}`, (p) => ticks(p.g, 256, 330, 110, 70, Bt.clink, -Math.PI * 0.85, -Math.PI * 0.15, 3), at(mealPt(), -0.06, 0.05, 0), 0.25, 0.25, 0.15);
    // THE DRY SPARKLES (beside him, never on his face) + THE EAR POP (a small ring + ticks OUTSIDE his window-side ear)
    const Dr = dryAt(t);
    if (Dr.dry > 0.02) {
      const H = headAt(id, t);
      card(`pfDry|${q8(Dr.dry)}|${Math.round(f / 2)}`, (p) => { for (let i = 0; i < 7; i++) { const a = i * 0.9 + f * 0.02; drawSparkle(p.g, 256 + Math.cos(a) * (190 + 30 * (i % 2)), 256 + Math.sin(a) * 200, 16 + 6 * (i % 3), Dr.dry * (0.6 + 0.4 * Math.sin(f * 0.3 + i)), P.frost); } }, H, 0.95, 0.95, -0.05);
    }
    if (Dr.pop > 0.05) { const E = earAt(id, t, "L"); card(`pfPop|${q8(Dr.pop)}`, (p) => { rings(p.g, 200, 256, 200, 1 - Dr.pop, Dr.pop, 1, 1, 0.3, [-Math.PI * 0.5, Math.PI * 0.5]); ticks(p.g, 200, 256, 120, 55, Dr.pop, -Math.PI * 0.45, Math.PI * 0.45, 3); }, at(E, 0.04, 0, 0), 0.24, 0.24, 0.1); }
    // THE NUMB PUFF (on the nose only: a small frosty cotton puff) + THE TASTE-BUD SPARKLES (an arc under his mouth)
    const Nb = numbAt(t);
    if (Nb.nose > 0.02) { const N = noseAt(id, t); card(`pfNumb|${q8(Nb.nose)}`, (p) => { cloud(p.g, puffRing(256, 256, 200, 0.6 + 0.4 * Nb.nose, 7), P.numb, "#ffffff", 6, Math.min(1, Nb.nose * 1.5), P.numbDk); drawSparkle(p.g, 390, 150, 34, Nb.nose, P.frost); drawSparkle(p.g, 120, 140, 22, Nb.nose, P.frost); }, N, 0.12, 0.12, 0.08); }
    if (Nb.budsOn > 0.02) {
      const Mo = mouthAt(id, t);
      card(`pfBuds|${q8(Nb.budsOn)}|${q8(Nb.buds)}`, (p) => { for (let i = 0; i < 5; i++) { const a = Math.PI * (0.15 + 0.7 * (i / 4)); drawSparkle(p.g, 256 + Math.cos(a) * 200, 120 + Math.sin(a) * 200, 34, Nb.budsOn * (0.45 + 0.55 * Nb.buds), Nb.buds > 0.6 ? P.bud : P.budDim); } }, at(Mo, 0, -0.06, 0), 0.4, 0.4, 0.2);
    }
    // THE SOUND RINGS out of the engine in the window (radius-limited: they never reach his face)
    const Rg = ringsAt(t);
    if (Rg.on > 0.02) {
      const E = enginePt(), k = Math.min(1, Rg.on + 0.6 * Rg.burst), ph = id === 5 ? Rg.ph : (t * 0.9) % 1;
      card(`pfRings|${q8(k)}|${Math.round(ph * 40)}`, (p) => rings(p.g, 256, 256, 240, ph, k, 3, 1, 0.1), E, 0.9 + 0.1 * Rg.burst, 0.9 + 0.1 * Rg.burst, 0.3);
    }
    // shot 5: the rings flow into his cupped ears: arcs on the OUTER side of each ear, converging into it
    if (Rg.ears > 0.02) for (const sd of ["R", "L"] as const) {
      const E = earAt(id, t, sd), ph = 1 - ((f / 16) % 1), outer: [number, number] = sd === "R" ? [Math.PI * 0.62, Math.PI * 1.38] : [-Math.PI * 0.38, Math.PI * 0.38];
      card(`pfEarRing|${sd}|${q8(Rg.ears)}|${Math.round((f % 16) * 2)}`, (p) => rings(p.g, 256, 256, 250, ph, Rg.ears, 3, 1, 0.3, outer), at(E, sd === "R" ? -0.05 : 0.05, 0, 0), 0.34, 0.34, 0.14);
    }
    // THE DELIGHT (sparkles round his head, outside it) + THE EAR ARROW (a soft dotted arrow from his ear down to the glass on the tray)
    const To = toastAt(t), Ea = earsAt(t);
    if (To.ahh > 0.05) { const H = headAt(id, t); card(`pfAhh|${q8(To.ahh)}`, (p) => { for (const [x, y, r] of [[60, 120, 58], [450, 100, 52], [480, 330, 40], [40, 360, 42]] as [number, number, number][]) drawSparkle(p.g, x, y, r * (0.7 + 0.3 * To.ahh), To.ahh, P.spark); }, H, 0.9, 0.9, 0.16); }
    if (Ea.arrow > 0.02) {
      const E = earAt(id, t, "L"), T = at(cupRestPt(), 0, 0.15, 0), mid: V3 = [(E[0] + T[0]) / 2 + 0.12, (E[1] + T[1]) / 2, (E[2] + T[2]) / 2];
      card(`pfArrow|${q8(Ea.arrow)}`, (p) => {
        const g = p.g, n = Math.round(6 * Ea.arrow);
        for (let i = 0; i < n; i++) { const u = i / 5, x = 220 + 90 * Math.sin(u * Math.PI), y = 50 + u * 360; g.fillStyle = INK; g.beginPath(); g.arc(x, y, 21, 0, TAU); g.fill(); g.fillStyle = P.labelBg; g.beginPath(); g.arc(x, y, 14, 0, TAU); g.fill(); }
        const ah = cl((Ea.arrow - 0.85) / 0.15);
        if (ah > 0) { g.save(); g.translate(220, 455); g.scale(ah, ah); g.fillStyle = P.labelBg; g.strokeStyle = INK; g.lineWidth = 8; g.lineJoin = "round"; g.beginPath(); g.moveTo(-48, -20); g.lineTo(48, -20); g.lineTo(0, 36); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      }, mid, 0.5, 0.5, 0.2);
    }
    // THE FOLLOW SPARKLE + THE POOFS
    const Fo = followAt(t);
    if (Fo.sparkle > 0.03) { const sh = signHomeAt(id, t); card(`pfSpark|${q8(Fo.sparkle)}`, (p) => ticks(p.g, 512, 256, 300, 60, Fo.sparkle, -Math.PI, 0, 6, "#fff4c8"), sh, FOLLOW_W * 1.6, FOLLOW_W * 0.8, 0.05, { cw: 1024, ch: 512 }); }
    if (id === 5 && f >= 785 && f < 797) {
      // the sign: ONE round opaque cloud over the board (radius ~ FOLLOW_W x 0.68): grows 785-787 (covers the board before the sign fades
      // 787-789), holds, then bursts into filled puffs 790-797
      const sh = signHomeAt(id, 784 / FPS), gr = f >= 786 ? 1 : 0, br = cl((f - 790) / 7);
      card(`pfPoof|${Math.round(f * 2)}`, (p) => {
        if (br <= 0) { if (gr > 0) cloud(p.g, puffRing(256, 256, 236, 1, 9), "#ffffff", "#ffffff", 9, 1); }
        else { cloud(p.g, puffRing(256, 256, 236, 1 - 0.75 * sm2(br * 1.6), 9), "#ffffff", "#ffffff", 9, 1 - sm2(br * 1.6)); burst(p.g, 256, 256, 250, br, 8); }
      }, sh, FOLLOW_W * 1.45, FOLLOW_W * 1.45, 0.1);
      // the glass + the tiny savory: small clouds 788-796
      const q = (f - 788) / 8;
      if (q > -0.3) {
        const gl = glassAt(id, 787 / FPS) ?? at(cupRestPt(), 0, 0.07, 0);
        for (const [k, Pt] of [["g", gl], ["s", at(blobTrayPt(), 0, 0.06, 0)]] as [string, V3][]) card(`pfPoof${k}|${Math.round(q * 20)}`, (p) => { const u = cl(q); if (u < 0.5) cloud(p.g, puffRing(256, 256, 220, sm2(cl((q + 0.3) / 0.4)) * (1 - 0.5 * sm2(u * 2)), 7), "#ffffff", "#ffffff", 8, 1); burst(p.g, 256, 256, 230, cl((q - 0.4) / 0.6), 6); }, Pt, 0.26, 0.26, 0.1);
      }
    }
  }
  if (place === "tray") {
    // THE STAMP DUST (the slam 169): a low soft dust cloud on the tray between SALTY + SWEET
    if (f >= 166 && f < 184) { const u = (f - 166) / 18; card(`pfDust|${Math.round(u * 36)}`, (p) => dust(p.g, 256, 330, 240, u), [TRAY[0] + (SALTY_C[0] + SWEET_C[0]) / 2, TRAY[1] + 0.3, TRAY[2] + SALTY_C[2] + 0.1], 1.5, 1.5, 0.2); }
    // THE SOUND RINGS rolling in through the giant window (shot 4; they fade before the blobs) + the hits: a ring round each blob, outside it
    const Rg = ringsAt(t);
    if (id === 4 && Rg.on > 0.02) {
      const W: V3 = [TRAY[0] + GW_C[0], TRAY[1] + GW_C[1] + 0.1, TRAY[2] + GW_C[2] + 0.2];
      card(`pfTrayRings|${Math.round((t * 30) % 30)}`, (p) => rings(p.g, 256, 256, 250, (t * 0.75) % 1, 1, 4, 1, 0.15), W, 3.0, 3.0, 0.4);
      if (Rg.hit > 0.05) for (const who of ["salty", "sweet"] as const) {
        const H = headAt(id, t, who), r = blobRadAt(id, t, who);
        card(`pfHit|${who}|${q8(Rg.hit)}`, (p) => rings(p.g, 256, 256, 250, 1 - Rg.hit, Rg.hit, 1, 0.92, 0.74), H, r * 3.1, r * 3.1, 0.25);
      }
    }
    // THE DIZZY STARS circling above SWEET's head
    const Sw = flavourAt(t, "sweet");
    if (Sw.dizzy > 0.02) { const H = headAt(id, t, "sweet"), r = blobRadAt(id, t, "sweet"); card(`pfDizzy|${q8(Sw.dizzy)}|${Math.round(f % 24)}`, (p) => { for (let i = 0; i < 3; i++) { const a = (f / 24) * TAU + (i / 3) * TAU; drawSparkle(p.g, 256 + Math.cos(a) * 200, 256 + Math.sin(a) * 50, 40, Sw.dizzy * (0.75 + 0.25 * Math.sin(a)), P.star); } }, at(H, 0, r * 1.25, 0), r * 3, r * 3, 0.2); }
    // THE POWER-UP round SAVORY: soft rings + gold sparkles OUTSIDE its body, a pulse ON 548
    const Sv = flavourAt(t, "savory");
    if (Sv.flex > 0.02) {
      const H = headAt(id, t, "savory"), r = blobRadAt(id, t, "savory");
      card(`pfPower|${q8(Math.min(1, Sv.flex))}|${Math.round(f % 14)}`, (p) => { rings(p.g, 256, 256, 250, (f / 14) % 1, Math.min(1, Sv.flex) * 0.8, 2, 0.9, 0.62); for (let i = 0; i < 6; i++) { const a = i * 1.05 + f * 0.05; drawSparkle(p.g, 256 + Math.cos(a) * 205, 256 + Math.sin(a) * 190, 30, Math.min(1, Sv.flex), P.sparkGold); } }, H, r * 3.6, r * 3.6, 0.3);
    }
  }
  return out;
};
