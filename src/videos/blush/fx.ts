// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat); drawings in fx_blush.ts +
// fx_port.ts. By shot:
//   portals: the CHEEKPORT card (fx_port drawCheekFace) on story CHEEKP_L for portals 1 (out) + 3 (inn); the SKETCHPORT card
//     (the crisp paper + pencil sketch round the sketch's cheek, on story SKETCH_L) for portal 1's pull-back (176-206); the
//     LENSPORT card (drawLensFace: his magnified eye + the blink) on story LENS_L for portal 2.
//   1  the "SQUEAK!" burst (above-right of his head, scaled by hookAt.squeak), heat shimmer over his head as he flushes, the
//      dog's scratch dust.
//   2  sparkles round "MOST HUMAN!" as he taps it.
//   3  "!" RED ALERT signs, the FIRE "POW!", JOLT's sparks, the capsule's speed lines, the ZAP lightning to the 7 valves, the ear
//      lamp "CLUNK!", the lever "SNAP!" + the sprung coil (gone by the portal push at 612).
//   4  "YOU'RE BLUSHING!" (its tail ends at the teaser's mouth; it scales in from there), shimmer, the first ear-steam wisps.
//   5  THE MEME: the pop-art ring BEHIND his head, two kettle STEAM jets up-and-out of his ears (doubling on "harder").
//   6  bump stars, the volcano's pink FOAM, PIP's foot-tap dust + an anger scribble, THE TRUST-O-METER (+ ding sparkles, the
//      FAKE! stamp), hearts on the melt, BEAN's glow rays (behind him) + sparkles, the wink twinkle.
// RULES: nothing pops (hard cards scale in/out, soft ones fade), pure functions of (id, t), two-drawing alternations on frame
// pairs, everything off faces and clear of the watermark corner + the caption band, fully inside the frame.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, SHOTS, CHEEKP_D, LENS_D, STUDY, HEAD, LENS_L, NOTE_L, SKETCH_L, FIRE_L, MANIFOLD_L, VALVE_N, valvePoint, EARR_L, PORTAL_SPANS, BEAT,
  hookAt, natAt, hqAt, capsuleAt, joltAt, veinAt, leverAt, leverHandleAt, actsAt, teaseAt, peakAt, blushAt, turnAt, meterAt, endAt, smooth, clamp01,
} from "./story";
import { CHEEKPORT_AT, headAt, beanAt, volcAt, pipAt } from "./cast";
import { drawCheekFace, drawLensFace } from "./fx_port";
import { sketchPatch } from "./cast_nat";
import * as X from "./fx_blush";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pulseF = (f: number, f0: number, up: number, hold: number, down: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, down));
const qq = (v: number, n = 20) => Math.round(v * n) / n;
const q2 = (v: number) => Math.round(v * 32) / 32;

/** the CHEEKPORT card's world centre (== HALL + story CHEEKP_L, nudged 1 cm toward the lens so it sits over the head card) */
export const CHEEKPORT_C: V3 = at(CHEEKPORT_AT, 0, 0, 0.01);
/** the LENSPORT card's world centre (== STUDY + story LENS_L, 1 cm toward the lens) */
export const LENSPORT_C: V3 = at(STUDY, LENS_L[0], LENS_L[1], LENS_L[2] + 0.01);
/** is a portal card on at frame f of shot id (and its alpha): "cheek" (portals 1 out + 3 inn, shots 1 + 4), "lens" (portal 2 out, shot 2) */
export const portK = (id: number, f: number, face: "cheek" | "lens") => {
  let k = 0;
  const pl = SHOTS[id - 1].place;
  if ((face === "cheek" && pl !== "hall") || (face === "lens" && pl !== "study")) return 0;
  for (const P of PORTAL_SPANS) {
    if (P.out === id && (face === "cheek" ? pl === "hall" : true)) k = Math.max(k, Math.min(1, Math.max(0, (f - (P.f0 - 8)) / 6)));
    if (P.inn === id && face === "cheek") k = Math.max(k, f <= P.f1 ? 1 : Math.max(0, 1 - (f - P.f1) / 6));
  }
  return k;
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), ph = Math.floor(f / 2) % 2;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- the portal faces ----
  const ck = portK(id, f, "cheek");
  const vn = id === 4 ? 1 : 0;   // (qa) portal 3's inn face carries the window's capillaries
  if (ck > 0.01) card(`cheekport|${Math.round(ck * 8)}|${vn}`, (p) => { p.g.globalAlpha = ck; drawCheekFace(p.g, 1024, 1024, 1000, { veins: vn }); p.g.globalAlpha = 1; }, CHEEKPORT_C, CHEEKP_D * 1.02, CHEEKP_D * 1.02, { cw: 2048, ch: 2048 });
  const lk = portK(id, f, "lens");
  if (lk > 0.01) { const N = natAt(id, t); card(`lensport|${Math.round(lk * 8)}|${Math.round(N.blink * 8)}|${Math.round(N.peer * 8)}`, (p) => { p.g.globalAlpha = lk; drawLensFace(p.g, 1024, 1024, 880, { eye: N.peer, blink: N.blink }); p.g.globalAlpha = 1; }, LENSPORT_C, LENS_D * 1.2, LENS_D * 1.2, { cw: 2048, ch: 2048 });
  }
  if (id === 2 && f < 207) {
    // the crisp paper + sketch round the sketch's cheek while the camera is close (fades as it pulls back)
    const k = f <= 200 ? 1 : 1 - (f - 200) / 6, S = 80; // mm across
    card(`sketchport|${Math.round(k * 12)}`, (p) => {
      const g = p.g, cx = (SKETCH_L[0] - NOTE_L[0]) * 1000, cy = -(SKETCH_L[1] - NOTE_L[1]) * 1000;
      g.save(); g.translate(1024, 1024); g.scale(2048 / S, 2048 / S); g.translate(-cx, -cy);
      sketchPatch(p, cx - S / 2, cy - S / 2, cx + S / 2, cy + S / 2);
      g.restore();
      const m = g.createRadialGradient(1024, 1024, 560, 1024, 1024, 1024);
      m.addColorStop(0, `rgba(0,0,0,${k})`); m.addColorStop(1, "rgba(0,0,0,0)");
      g.save(); g.globalCompositeOperation = "destination-in"; g.fillStyle = m; g.fillRect(0, 0, 2048, 2048); g.restore();
    }, at(STUDY, SKETCH_L[0], SKETCH_L[1], SKETCH_L[2] + 0.003), S / 1000, S / 1000, { cw: 2048, ch: 2048, soft: true });
  }
  if (id === 1) {
    const H = hookAt(id, t), hd = headAt(id, t);
    const sq = pulseF(f, BEAT.squeak, 2, 8, 6);   // (qa) the burst stays ON the audio squeak (the body take now winds up from 33)
    if (sq > 0.03) card(`squeak${ph}`, (p) => X.fxSqueak(p, ph), at(hd, 0.3, 0.47, 0.12), 0.62 * sq);
    const sh = rmp(f, 46, 6) * (1 - rmp(f, 70, 10));
    if (sh > 0.02) card(`shim|${qq(sh, 10)}|${Math.floor(f / 3) % 4}`, (p) => X.fxShimmer(p, sh, Math.floor(f / 3) % 4), at(hd, 0, 0.62, 0.05), 0.22, 0.44, { cw: 256, ch: 512, soft: true });
    const A = actsAt(id, t);
    if (A.dogScratch > 0.4) { const dh = headAt(id, t, "dog"), v = (f % 6) / 6; card(`dust|${qq(v, 6)}`, (p) => X.fxTapDust(p, v), at(dh, 0.2, -0.06, 0.06), 0.34, 0.17, { cw: 256, ch: 128, soft: true }); card(`spk${ph}`, (p) => X.fxSparks(p, ph), at(dh, 0.18, 0.04, 0.05), 0.22); }   // (qa) a bigger fur/dust puff
  }
  if (id === 2) {
    const N = natAt(id, t);
    if (N.tap > 0.03) for (let i = 0; i < 3; i++) { const a = i * 2.1 + f * 0.12; card(`tw${i % 2}`, (p) => X.fxTwinkle(p, i % 2 ? "#fff6b0" : "#ffffff"), at(STUDY, 0.02 + 0.2 * Math.cos(a) + 0.03 * i, 1.12 + 0.07 * Math.sin(a), NOTE_L[2] + 0.03), 0.05 * N.tap * (0.8 + 0.3 * ((f + i * 3) % 4 < 2 ? 1 : 0))); }
  }
  if (id === 3) {
    const Q = hqAt(id, t), J = joltAt(id, t);
    // RED ALERT "!" signs flashing round the room (gone by the drop)
    const al = Q.alarm * (1 - rmp(f, 372, 8)), fl = Math.floor(f / 4) % 2;
    if (al > 0.02) for (const [x, y, z, s] of [[-0.55, 7.95, -1.2, 0.5], [0.75, 7.75, -1.1, 0.45]] as [number, number, number, number][]) card(`bang${fl}`, (p) => X.fxBang(p, fl), at(HEAD, x, y, z), s * al * (fl ? 1.06 : 1));
    if (Q.press > 0.03) card(`pow${ph}`, (p) => X.fxWordBurst(p, "POW!", ph), at(HEAD, FIRE_L[0] + 0.24, FIRE_L[1] + 0.08, FIRE_L[2] + 0.2), 0.4 * Q.press);
    if (J.k > 0.1 && (f < 366 || (f >= 412 && f < 470))) card(`jspk${ph}`, (p) => X.fxSparks(p, ph), at(f < 412 ? J.p : J.p, 0, 0.02, 0.05), 0.3 * J.k);
    const C = capsuleAt(id, t);
    if (f > 374 && f < 410) { const a = Math.sin(Math.PI * (f - 374) / 36); card(`speed|${ph}|${qq(a, 8)}`, (p) => X.fxSpeed(p, ph, a), at(C.p, 0, 0.42, 0.3), 0.3, 0.6, { cw: 256, ch: 512, soft: true }); }
    if (J.zap > 0.03) {
      const xs: number[] = []; for (let i = 0; i < VALVE_N; i++) xs.push((valvePoint(i)[0] - HEAD[0] - MANIFOLD_L[0] + 2.3) / 4.6);
      card(`zap|${ph}|${qq(J.zap, 8)}`, (p) => X.fxZap(p, ph, xs, J.zap), at(HEAD, MANIFOLD_L[0], 0.86, MANIFOLD_L[2] + 0.25), 4.6, 0.56, { cw: 2048, ch: 256, soft: true });
    }
    const V = veinAt(id, t), cl = pulseF(f, 552, 3, 8, 4);
    if (cl > 0.03 && V.ears > 0) card(`clunk${ph}`, (p) => X.fxWordBurst(p, "CLUNK!", ph, "#ffe04a", "#ff2a2a", 7), at(HEAD, EARR_L[0] - 0.75, EARR_L[1] + 0.55, EARR_L[2] + 0.75), 0.5 * cl);
    const L = leverAt(id, t);
    if (L.snap && f < 622) {
      // (qa B) anchored at the break (the handle's place AT the snap), out to the open side of the frame (+x, clear of the worker), held 10+ frames
      const sk = pulseF(f, BEAT.snap, 2, 8, 4), H0 = leverHandleAt(id, BEAT.snap / FPS).p, Hp = leverHandleAt(id, t).p;
      if (sk > 0.03) card(`snap${ph}`, (p) => X.fxWordBurst(p, "SNAP!", ph, "#ffffff", "#ffb02a", 11), at(H0, 0.42, 0.34, 0.1), 0.62 * sk);
      const u = (f - BEAT.snap) / 6;
      if (f < 612) card(`coil${ph}`, (p) => X.fxCoil(p, ph), at(Hp, 0.1 + 0.4 * u, 0.1 + 0.5 * u - 0.6 * u * u, 0.1), 0.2 * (1 - u * 0.5), 0.2 * (1 - u * 0.5), { cw: 256, ch: 256, rot: u * 4 });
    }
  }
  if (id === 4) {
    const E = teaseAt(id, t), hd = headAt(id, t), th = headAt(id, t, "teaser");
    if (E.bubble > 0.02) {
      // the bubble's canvas: 1024 x 1820 for 0.45 x 0.8 m; the bubble itself near the top, its tail down to the teaser's mouth
      const W = 0.45, Hh = 0.8, B: V3 = at(th, 0.12, 0.62, 0.05), M: V3 = at(th, -0.09, -0.04, 0.05);   // (cam) up-RIGHT of his head: clear of BEAN (upper left in C4tease)
      const c: V3 = [B[0] - (48 / 1024) * W, B[1] + ((250 - 910) / 1820) * Hh, B[2]];
      const tx = Math.round(512 + ((M[0] - c[0]) / W) * 1024), ty = Math.round(910 - ((M[1] - c[1]) / Hh) * 1820);
      const s = E.bubble, C2: V3 = [M[0] + (c[0] - M[0]) * s, M[1] + (c[1] - M[1]) * s, c[2]];
      card(`speech|${tx}|${ty}|${ph}`, (p) => { p.g.save(); p.g.scale(1, 1); X.fxSpeech(p, tx, ty, ph); p.g.restore(); }, C2, W * s, Hh * s, { cw: 1024, ch: 1820 });
    }
    const sh = rmp(f, 656, 6);
    if (sh > 0.02) card(`shim|${qq(sh, 10)}|${Math.floor(f / 3) % 4}`, (p) => X.fxShimmer(p, sh, Math.floor(f / 3) % 4), at(hd, 0, 0.62, 0.05), 0.22, 0.44, { cw: 256, ch: 512, soft: true });
    const st = blushAt(id, t).steam;
    if (st > 0.02) for (const sd of [-1, 1]) card(`jet|${sd}|${ph}|${qq(st, 10)}`, (p) => X.fxSteamJet(p, ph, st), at(hd, sd * 0.27, 0.2, 0.06), 0.1 * Math.sqrt(st), 0.3 * Math.sqrt(st), { cw: 256, ch: 768, soft: true, rot: -sd * 0.3 });
  }
  if (id === 5) {
    const P = peakAt(id, t), hd = headAt(id, t);
    // (qa A) the meme exit: an opaque steam "PSSHT!" cloud bursts over his whole head 714-716, holds while the meme face swaps off
    // underneath (story MEME_OFF 717), then thins + drifts up off the stunned red face (720-729)
    if (f >= 712 && f < 728) {
      const grow = rmp(f, 711, 5), thin = rmp(f, 719, 7), v = q2(clamp01((f - 712) / 16)), S = (0.15 + 0.85 * grow + 0.2 * thin) * 0.7;
      card(`pssht|${v}|${ph}`, (p) => X.fxPssht(p, v, ph, 1 - thin), at(hd, 0, 0.02 + 0.12 * thin, 0.16), S, S, { cw: 1024, ch: 1024 });
    }
    if (P.meme > 0.01) card(`ring|${P.buzz}|${qq(P.meme, 10)}`, (p) => X.fxPopRing(p, P.meme, P.buzz), at(hd, 0, 0.02, -0.14), 0.76, 0.76, { cw: 1024, ch: 1024, soft: true });
    if (P.steam > 0.02) for (const sd of [-1, 1]) {
      const L = (sd < 0 ? 0.26 : 0.27) * (1 + 0.45 * P.harder), w = L * (0.34 + 0.12 * P.harder)   /* (qa B) both jets ~1.5x longer on "harder" */, rot = sd < 0 ? 0.1 : -0.18, k = P.steam;
      const base = at(hd, sd * 0.235, 0.07, 0.06), c: V3 = [base[0] - Math.sin(rot) * L * k / 2, base[1] + Math.cos(rot) * L * k / 2, base[2]];
      card(`jet|${sd}|${P.buzz}|${qq(k, 10)}|${qq(P.harder, 4)}`, (p) => X.fxSteamJet(p, P.buzz, 0.6 + 0.4 * P.harder), c, w * k, L * k, { cw: 256, ch: 768, soft: true, rot });
    }
  }
  if (id === 6) {
    const U = turnAt(id, t), M = meterAt(id, t), E = endAt(id, t), B = blushAt(id, t), bh = headAt(id, t), pp = pipAt(id, t), phd = headAt(id, t, "pip");
    const bk = pulseF(f, BEAT.bump - 1, 2, 6, 4);
    if (bk > 0.03) { const ct: V3 = [(bh[0] + phd[0]) / 2, (bh[1] + phd[1]) / 2 - 0.42, Math.max(bh[2], phd[2]) + 0.12]; card(`bonk${ph}`, (p) => X.fxWordBurst(p, "BONK!", ph, "#fff04a", "#ff6a2a", 5), ct, 0.36 * bk); }   // (qa A) the contact point
    if (U.bump > 0.03) { const mid: V3 = [(bh[0] + phd[0]) / 2, Math.max(bh[1], phd[1]) + 0.3, Math.max(bh[2], phd[2]) + 0.1]; card(`stars|${qq((f % 12) / 12, 12)}`, (p) => X.fxBumpStars(p, (f % 12) / 12), mid, 0.6 * U.bump, 0.3 * U.bump, { cw: 512, ch: 256 }); }
    const V = volcAt(id, t), fk = f >= 778 ? U.foam : 0;
    if (fk > 0.01) { const crater = at(V.p, 0, 0.285, 0.03); card(`foam|${qq(fk, 20)}|${ph}`, (p) => X.fxFoam(p, fk, ph), at(crater, 0, ((700 - 384) / 768) * 0.75 - 0.0, 0), 0.5, 0.75, { cw: 512, ch: 768 }); }
    if (U.glare > 0.5 && f < 836) {
      const v = (f % 4) / 4;
      card(`tdust|${qq(v, 4)}`, (p) => X.fxTapDust(p, v), at(pp, 0.12, 0.04, 0.08), 0.18, 0.09, { cw: 256, ch: 128, soft: true });
      card(`anger${Math.floor(f / 3) % 2}`, (p) => X.fxAnger(p, Math.floor(f / 3) % 2), at(phd, 0.2, 0.2, 0.05), 0.13 * U.glare);
    }
    if (M.k > 0.01) {
      const ding = pulseF(f, 840, 3, 6, 6), stamp = M.fake > 0 ? Math.min(1, M.fake) * (1 + 0.2 * Math.sin(Math.PI * clamp01((f - 902) / 4))) : 0;
      card(`meter|${qq(M.v, 60)}|${qq(ding, 6)}|${qq(stamp, 10)}|${ph}`, (p) => X.fxMeter(p, M.v, ding, stamp, ph), at(phd, 0.5, 0.86, 0.05), 1.18 * M.k, 1.18 * M.k, { cw: 1024, ch: 1024 });   // (qa B) 1.37x: >= 35 % of the frame width
    }
    for (let i = 0; i < 3; i++) {
      const age = (f - 842 - i * 6) / 22;
      if (age > 0 && age < 1 && U.melt > 0.3) card(`heart${ph}`, (p) => X.fxHeart(p, ph), at(phd, 0.08 + 0.07 * i, 0.2 + 0.22 * age, 0.06), 0.09 * Math.sin(Math.PI * age));
    }
    if (B.glow > 0.01) card(`halo|${qq(B.glow, 12)}`, (p) => X.fxHalo(p, B.glow), at(bh, 0, -0.02, -0.1), 1.25, 1.25, { soft: true });   // (qa B) he glows like a LAMP
    if (B.glow > 0.01) { const bb = beanAt(id, t); card(`rays|${Math.floor(f / 3) % 2}|${qq(B.glow, 10)}`, (p) => X.fxRays(p, 0.9 * B.glow, Math.floor(f / 3) % 2), at(bb, 0, 1.05, -0.2), 1.5, 1.5, { cw: 1024, ch: 1024, soft: true }); }
    for (let i = 0; i < 4; i++) {
      const s = pulseF(f, 962 + i * 3, 3, 4, 4);
      if (s > 0.03) { const a = i * 1.7 + 0.6; card(`tw${i % 2}`, (p) => X.fxTwinkle(p, i % 2 ? "#fff6b0" : "#ffffff"), at(bh, 0.42 * Math.cos(a), 0.05 + 0.34 * Math.sin(a), 0.08), 0.1 * s); }
    }
    if (E.wink > 0.03) card("wink", (p) => X.fxTwinkle(p, "#ffffff"), at(bh, -0.34, 0.12, 0.08), 0.12 * E.wink);
  }
  void cam;
  return out;
};
