// OWNER: agent c (cast + fx). Every EFFECT card of "Song Chills" (flat Canvas2D cards in the world), pure functions of (id, t). LEAD
// BUILT (agent c): placements tuned on the merged cast + cameras; the confetti = single seeded particle cards (squares + circles only),
// culled off the watermark corner, off both faces and out of frame; music notes drift off BEAN's ear cups (1 after the hook, 3). The spec:
//   THE SHIVER (shots 1 + 5; story chillAt.shiver / zap / wobble; cast shiverPts + neckAt): glyph drawShiver: short BLUNT ZIGZAG ticks fanning
//     OUT from both sides of BEAN's body (shoulders, sides, the neck) OUTSIDE his outline (never over his face), jittering between TWO drawings
//     (switch on cyc() phases so frame 0 == 814), flaring on the ZAP ("chills" 14), on "Goosebumps" 63 and on the WOBBLE ("shivers" 87).
//     FRAME 0: clearly visible (shiver ~0.9), below the hook band (top 12-37 %). Never long, wavy or worm-like. In shot 5 it fades out at 629
//     and creeps back 792-814 (the anticipation).
//   THE GOOSEBUMPS (shots 1 + 5; chillAt.bumps; cast forearmAt (+ a few at neckAt)): glyph drawBumps: small ROUND bumps on his bare right
//     forearm (an ellipse along forearmAt.dir) + tiny shiver ticks at its ends; they POP up on "Goosebumps" 63 (seeded, the same bumps every
//     frame); frame 0: 0.75. Never hair, never a skin-texture close-up.
//   THE HAIR POOF LINES (shot 1 114-130; hookAt.poof; cast headAt): 3-4 short blunt ticks springing out round the top of his head (drawTicks).
//   THE JACKPOT COINS (shot 2 ON 284, shot 4 ON 568; story jackpotAt.burst / pay; body machineBodyAt.chute): glyph drawCoin + drawSparkle
//     (gold stars): a FOUNTAIN of round golden sparkle-coins + stars arcing out of the payout chute (seeded ballistic arcs, spinning coins),
//     then a steady sparkling stream into the tray while pay > 0. Never drops, tubes or liquid.
//   THE MEDAL SPARKLE (shot 2 ON 193; brainyAt.medal; cast_ch_chars medalAt): one drawSparkle twinkle on the medal.
//   THE FOOD GLOW SPARKLES (shot 2 ON 360; brainyAt.glow; cast_ch_chars foodAt): 3-4 small gold drawSparkle stars round the burger + the note.
//   THE PRESS TICKS (shot 2 ~160; brainyAt.press; body machineButtonAt): a short fan of blunt ticks beside the button (drawTicks).
//   THE CONFETTI (shot 5 ON 681; brainyAt.pop; cast_ch_chars popperAt): glyph drawConfetti: round dots + flat paper bits bursting UP out of the
//     popper's mouth (681-715) + a ring of pop ticks; it falls + fades, never over BEAN's face for more than a few frames, never streamers.
//   THE POOF (shot 5 768-776; endAt.poof; cast signAt): glyph drawPoof round the shrinking FOLLOW sign.
//   ON-SCREEN TEXT (exhaustive list for the whole short): the hook "WHY SONGS / GIVE YOU / CHILLS" (HookText), "DOPAMINE" (body: the
//     marquee), "BEST PART" (body: the song screen), "BEFORE!" (body: the arrow sign), "FOLLOW" (cast: the sign), the captions. Nothing else
//     (coins, stars, notes, confetti and the reels' stars are glyphs, not words; the monitor, the posters and the trophies have NO text).
//     Correct spelling, no brands.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, CH_PAL, MARQUEE_W, MARQUEE_H, chillAt, hookAt, brainyAt, jackpotAt, endAt, memeAt, beanLieHead, cyc, hash2 } from "./story";
import { signAt, headAt, forearmAt, shiverPts, beanTopAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { F } from "./cast_tn_kit";
import { medalAt, foodAt, popperAt, chCharHead } from "./cast_ch_chars";
import { machineBodyAt, machineButtonAt } from "./body";
import { drawShiver, drawBumps, drawCoin, drawSparkle, drawTicks, drawPoof, drawNote } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- THE SHIVER + THE GOOSEBUMPS + THE POOF LINES (shots 1 + 5) ----
  if (id === 1 || id === 5) {
    const Ch = chillAt(t), k = Math.min(1, Ch.shiver + 0.5 * Ch.zap), d = cyc(f, 16) < 0.5 ? 0 : 1;
    if (k > 0.03) shiverPts(id, t).forEach((P, i) => {
      const sd = i % 2 ? 1 : -1;
      card(`shiver|${i}|${d}|${q8(k)}`, (p) => drawShiver(p.g, 256 - sd * 150, 256, 30, 130, k, d, sd > 0 ? -0.5 : Math.PI - 0.5, sd > 0 ? 0.5 : Math.PI + 0.5, 3), at(P, sd * 0.08, 0, 0.04), 0.26);
    });
    const Fa = forearmAt(id, t);
    const bk = Ch.bumps * (id === 5 ? 1 - memeAt(id, t).palm : 1);
    if (bk > 0.03) card(`bumps|${q8(bk)}|${d}`, (p) => drawBumps(p.g, 256, 256, 170, 60, 16, bk, 16, 3, Math.atan2(-Fa.dir[1], Fa.dir[0]), 0.4 + 0.6 * Ch.zap), Fa.C, 0.22);
    if (id === 1) { const H = hookAt(id, t); if (H.poof > 0.05) card(`hpoof|${q8(H.poof)}`, (p) => drawTicks(p.g, 256, 330, 150, 90, H.poof, 0, -Math.PI * 0.9, -Math.PI * 0.1, 5), at(beanTopAt(id, t), 0, 0.08, 0.06), 0.55); }
  }
  // ---- shot 2 + 4: THE JACKPOT COINS, the press ticks, the medal + food sparkles ----
  if (id === 2 || id === 4) {
    const M = machineBodyAt(id, t), J = jackpotAt(id, t), Jf = id === 2 ? 284 : 568;
    // QA A3/A2: a BIG fountain of ~32 gold coins + stars, launched 4 frames early so the burst is already high + wide ON the key word,
    // arcing UP past the marquee and falling back; shot 4 sprays a share up-left across the song bar (the early payout reads in C4before)
    if (f >= Jf - 6 && f < Jf + 62) {
      const Bc = camB(id, Math.max(0, F(t))), bh = chCharHead(id, t, "brainy"), [bx, by, bd] = ndc(Bc, bh), BX = (bx + 1) * 720, BY = (1 - by) * 1280, BRr = (0.24 / visH(Bc, bd)) * 2560;
      // the "DOPAMINE" word stays readable: coins crossing the marquee plate pass BEHIND it (skipped)
      const mq = [at(M.marquee, -MARQUEE_W / 2 - 0.06, MARQUEE_H / 2 + 0.06, 0), at(M.marquee, MARQUEE_W / 2 + 0.06, -MARQUEE_H / 2 - 0.06, 0)].map((Q) => { const [x, y] = ndc(Bc, Q); return [(x + 1) * 720, (1 - y) * 1280]; });
      for (let i = 0; i < 32; i++) {
        const dl = i < 12 ? hash2(i, 1) * 0.04 : 0.05 + hash2(i, 1) * 0.6, tau = (f - (Jf - 6)) / FPS - dl;
        if (tau <= 0 || tau > 1.5) continue;
        const left = id === 4 && i % 3 === 0 ? -1.1 : 0;
        const vx = (hash2(i, 2) - 0.6) * 2.4 + left, vy = 4.4 + 1.4 * hash2(i, 3), vz = 0.15 + 0.5 * hash2(i, 4);
        const P = at(M.chute, vx * tau, vy * tau - 5.4 * tau * tau, vz * tau + 0.08);
        const [x, y] = ndc(Bc, P), X = (x + 1) * 720, Y = (1 - y) * 1280;
        if (X < 600 && Y > 140 && Y < 360) continue; // the watermark corner
        if (Math.hypot(X - BX, Y - BY) < BRr) continue; // never over Brainy's face
        if (X > mq[0][0] && X < mq[1][0] && Y > mq[0][1] && Y < mq[1][1]) continue;
        const spin = (tau * 4 + hash2(i, 5)) % 1;
        card(`coin|${i % 4 === 3 ? 9 : i % 3}|${q8(spin)}`, (p) => (i % 4 === 3 ? drawSparkle(p.g, 256, 256, 220, 1, "#fff4c0") : drawCoin(p.g, 256, 256, 190, spin)), P, (i % 4 === 3 ? 0.2 : 0.15) * (id === 4 ? 1.25 : 1));
      }
      // the FLASH: a big gold starburst at the chute mouth ON the key frame
      const fl = Math.max(0, 1 - Math.abs(f - (Jf - 1)) / 7);
      if (fl > 0.05) card(`jflash|${q8(fl)}`, (p) => { const g = p.g, gr = g.createRadialGradient(256, 256, 0, 256, 256, 250); gr.addColorStop(0, `rgba(255,250,210,${0.95 * fl})`); gr.addColorStop(0.35, `rgba(255,215,90,${0.7 * fl})`); gr.addColorStop(1, "rgba(255,200,60,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
        g.save(); g.translate(256, 256); g.fillStyle = `rgba(255,246,200,${fl})`; for (let j = 0; j < 12; j++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(-9, 40); g.lineTo(0, 120 + 110 * (j % 2 ? 0.4 : 1) * fl); g.lineTo(9, 40); g.fill(); } g.restore(); }, at(M.chute, 0, 0.12, 0.1), 0.7);
    }
    if (J.pay > 0.05) card(`stream|${q8(J.pay)}|${cyc(f, 32) < 0.5 ? 0 : 1}`, (p) => { drawCoin(p.g, 200, 160, 70, 0.3, J.pay); drawCoin(p.g, 300, 300, 70, 0.7, J.pay); drawSparkle(p.g, 250, 420, 60, J.pay, "#fff4c0"); }, at(M.chute, 0, -0.08, 0.06), 0.18);
    const B = brainyAt(id, t);
    if (id === 2 && B.press > 0.6) card(`press|${q8(B.press)}`, (p) => drawTicks(p.g, 256, 256, 90, 80, B.press, 0, -Math.PI * 0.4, Math.PI * 0.4, 4), at(machineButtonAt(id, t), 0.08, 0, 0.04), 0.2);
    if (id === 2 && f >= 186 && f < 214) { const k = Math.sin(((f - 186) / 28) * Math.PI); card(`medal|${q8(k)}`, (p) => drawSparkle(p.g, 256, 256, 200, k, "#fff4c0"), at(medalAt(id, t), 0.05, 0.05, 0.04), 0.12); }
    if (id === 2 && B.glow > 0.05) { const Fd = foodAt(id, t); for (const [j, P] of [Fd.burger, Fd.note].entries()) card(`food|${j}|${q8(B.glow)}|${cyc(f, 16) < 0.5 ? 0 : 1}`, (p) => { drawSparkle(p.g, 140, 160, 70, B.glow, "#fff4c0"); drawSparkle(p.g, 380, 220, 55, B.glow, "#fff4c0"); drawSparkle(p.g, 260, 400, 45, B.glow, "#fff4c0"); }, at(P, 0, 0, 0.05), 0.3); }
  }
  // ---- shot 5: THE CONFETTI + THE POOF ----
  if (id === 5) {
    const E = endAt(id, t), Sg = signAt(id, t);
    if (f >= 681 && f < 724) {
      // THE CONFETTI: single seeded particles (squares + circles only) bursting UP + AWAY (screen-left) from the popper's mouth, then falling
      const B = camB(id, Math.max(0, F(t))), M = popperAt(id, 681 / FPS), u = (f - 681) / FPS;
      const R: V3 = [B.R[0], B.R[1], B.R[2]];
      const avoid = [headAt(id, t), chCharHead(id, t, "brainy")].map((H) => { const [x, y, dd] = ndc(B, H); return [(x + 1) * 720, (1 - y) * 1280, (0.2 / visH(B, dd)) * 2560]; });
      const pf = Math.max(0, 1 - Math.abs(f - 682) / 6); // QA B13: a bright burst star ON the pop, up + away from both faces
      if (pf > 0.05) card(`pflash|${q8(pf)}`, (p) => { const g = p.g, gr = g.createRadialGradient(256, 256, 0, 256, 256, 250); gr.addColorStop(0, `rgba(255,250,210,${0.95 * pf})`); gr.addColorStop(0.4, `rgba(255,210,90,${0.6 * pf})`); gr.addColorStop(1, "rgba(255,200,60,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
        g.save(); g.translate(256, 256); g.fillStyle = `rgba(255,246,200,${pf})`; for (let j = 0; j < 10; j++) { g.rotate(Math.PI / 5); g.beginPath(); g.moveTo(-10, 40); g.lineTo(0, 130 + 100 * (j % 2 ? 0.4 : 1) * pf); g.lineTo(10, 40); g.fill(); } g.restore(); }, [M[0] - R[0] * 0.1, M[1] + 0.12, M[2] - R[2] * 0.1], 0.32);
      for (let i = 0; i < 60; i++) { // QA B13: twice the confetti, bigger
        const sp = 0.9 + 0.9 * hash2(i, 11), a = -0.95 + (hash2(i, 12) - 0.5) * 1.3; // a: 0 = straight up, negative = screen-left
        const vx = Math.sin(a) * sp, vy = Math.cos(a) * sp, vz = (hash2(i, 13) - 0.5) * 0.4, drag = Math.exp(-2.2 * u), dist = (1 - drag) / 2.2;
        const P: V3 = [M[0] + R[0] * vx * dist + 0.0, M[1] + vy * dist - 0.55 * u * u, M[2] + R[2] * vx * dist + vz * dist];
        const [x, y] = ndc(B, P), X = (x + 1) * 720, Y = (1 - y) * 1280;
        if (X < 40 || X > 1400 || Y < 60 || Y > 2050) continue; // in frame, above the captions
        if (X < 600 && Y > 140 && Y < 360) continue; // the watermark corner
        if (avoid.some(([hx, hy, r]) => Math.hypot(X - hx, Y - hy) < r * 1.05)) continue; // off both faces
        const alpha = 1 - Math.max(0, (f - 712) / 12), sq = i % 3 !== 0, col = i % 4, rot = q8((hash2(i, 14) * 6 + u * 7 * (hash2(i, 15) - 0.5)) % (Math.PI * 2)) / 8;
        card(`conf|${sq ? 1 : 0}|${col}|${q8(alpha)}`, (p) => {
          const g = p.g, cols = [CH_PAL.confettiA, CH_PAL.confettiB, CH_PAL.confettiC, CH_PAL.confettiD];
          g.save(); g.globalAlpha = alpha; g.fillStyle = cols[col]; g.strokeStyle = CH_PAL.ink; g.lineWidth = 10;
          if (sq) { g.fillRect(156, 156, 200, 200); g.strokeRect(156, 156, 200, 200); } else { g.beginPath(); g.arc(256, 256, 110, 0, Math.PI * 2); g.fill(); g.stroke(); }
          g.restore();
        }, P, 0.05 + 0.02 * hash2(i, 16), 0.05 + 0.02 * hash2(i, 16), { rot });
      }
      if (f < 690) { const k = (f - 681) / 9; card(`popt|${q8(k)}`, (p) => drawTicks(p.g, 256, 256, 70, 110, 1 - k, 0, -Math.PI * 0.95, -Math.PI * 0.3, 5), M, 0.32); }
    }
    if (E.poof > 0.01 && E.poof < 0.999 && Sg) card(`poof|${q8(E.poof)}`, (p) => drawPoof(p.g, 256, 256, 220, E.poof), at(Sg, 0, 0, 0.05), 0.5);
  }
  // ---- MUSIC NOTES drifting up + out off BEAN's ear cups (shot 1 after the hook 76-150, shot 3 while he listens) ----
  if ((id === 1 && f >= 76 && f < 150) || id === 3) {
    const B = camB(id, Math.max(0, F(t))), H = id === 1 ? headAt(id, t) : beanLieHead(id, t), R: V3 = [B.R[0], B.R[1], B.R[2]];
    const f0 = id === 1 ? 76 : 400;
    for (let i = 0; i < 6; i++) {
      const per = 34, u = ((f - f0 - i * (per / 3) + 4 * per) % per) / per;
      if (f - f0 - i * (per / 3) < 0) continue;
      const sd = i % 2 ? 1 : -1, cupX = id === 1 ? 0.22 : 0.18;
      const ox = sd * (cupX + 0.12 * u), oy = 0.05 + 0.32 * u, wig = 0.03 * Math.sin(u * 6 + i);
      const P: V3 = [H[0] + R[0] * (ox + wig), H[1] + oy, H[2] + R[2] * (ox + wig) + 0.05];
      const [x, y] = ndc(B, P), X = (x + 1) * 720, Y = (1 - y) * 1280;
      if (X < 60 || X > 1380 || Y < 380 || (X < 600 && Y < 380)) continue;
      const a = Math.sin(u * Math.PI), col = [CH_PAL.note, CH_PAL.phones, CH_PAL.band][i % 3];
      card(`note|${i % 3}|${q8(a)}`, (p) => { p.g.save(); p.g.globalAlpha = a; drawNote(p.g, 240, 300, 300, col, 0); p.g.restore(); }, P, 0.11, 0.11, { rot: sd * 0.2 });
    }
  }
  void cam;
  return out;
};
