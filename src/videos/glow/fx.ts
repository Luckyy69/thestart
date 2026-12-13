// OWNER: agent c (cast + fx). Every EFFECT card for "Face Glow" (camera-facing cards, story state only; nothing over a face except where
// named, nothing in the watermark corner (top-left: x < 560, y 170-320 px of 1440 x 2560) and nothing in the HOOK-TEXT BAND (C1hook 0-70:
// y 300-720 px of 2560, the whole width); every show condition is a closed frame range; every colour holds >= 4 frames, never a strobe).
// THE PHOTONS from the chimneys are NOT yours (props_glphoton.ts, agent b); the false-colour screen is body's. LEAD PLACEHOLDER: a few
// glows at the right spots. BUILD (the six FINAL fx.ts + fx_draw.ts are your kit):
//   THE GLOW AURA (1, 3, 4, 5; glowAt): a soft ROUND warm aura round BEAN's face (GL_PAL.glow -> glowHi, additive, behind the head card AND
//     a faint veil-free rim in front at the cheeks; strength glowAt.face, a gentle shimmer on glowAt.pulse (loop-safe), a swell on "glowing"
//     18 (glowAt.swell)); never a dark disc, never a hard edge, never under the hook text (it fades out above his hair line 0-70). A few tiny
//     ROUND sparkles twinkle off his cheeks on 18 and on "four" 533. In "dark" it is faint (the eye can't see it: that is the point).
//   THE CHEEK BULBS (4, 585+; glowAt.cheeks > 1): a bright star-glint + a soft bloom halo on each cheek bulb (cast cheekAt "R" / "L"), a
//     4-point sparkle on the spring (585-590).
//   THE MIRROR (3): a little magnifier glint (210), "too weak" a tiny deflate puff (258).
//   THE SUPER CAMERA (3): the CLICK on "darkness" 347: a small click-star at the wall switch (body switchAt.C); "camera" 374: a white FLASH
//     burst at the lens (body camRigAt.lens: a quick round flash + a soft room flash 374-378, never a full white frame), BEAN's startled
//     blink stars.
//   THE TURN (4): the clock's DING 466: little round stars + ring ripples off the clock face (body clockAt.C, outside the "4 PM" window);
//     the blind snap: a dust puff + speed ticks off the roller (466-474: never over the sun disc).
//   THE CELL (2): the ROAR 119: a warm flash puff at the furnace mouth (body furnaceAt.mouth) + round embers (dots, never streaks); the
//     crew's cheer sparkles (121-140); the apple's flare as it drops in (141).
//   FOLLOW (5): the sign pop sparkle (636-646), THE POOF (endAt.poof 690-696: soft white puffs where the sign was; it shrinks to 0 inside
//     them; faded by 706; never over his face).
// THE ON-SCREEN TEXT LIST (exhaustive, spelled exactly): the hook text "YOUR FACE" / "IS GLOWING" (lead overlay, 0-70), "×1000" (body: the
// gauge label), "4 PM" + the clock numerals 12 / 3 / 4 / 6 / 9 (body: the clock), "FOLLOW" (cast: the sign). Nothing else carries letters,
// numbers or marks that read as text (no "!" / "?" / "CLICK" / "ZZZ" / "DING").
// BUILT (agent c): every effect is a camera-facing card (soft = alpha-blended light; the cut-out cards are the inked stars + puffs), placed
// from story / body / cast contracts, gated by a screen guard (never in the watermark corner, never in the hook-text band 0-70, never on
// the caption line, never on BEAN's face except the cheek-bulb bloom that IS his face's light). Periodic twinkles use cyc (loop-safe).
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, glowAt, cellAt, superCamAt, turnAt, endAt, lightsOutAt, memeAt, cyc, hash2, GL_PAL, BLIND_TOP, BLIND_X, WIN_C, HOME } from "./story";
import { headAt, headScr, signAt, cheekAt, magAt, bulbK } from "./cast";
import { camRigAt, clockAt, furnaceAt, switchAt } from "./body";
import { camB, CamB, ndc, visH } from "./fx_cam";
import { glow, starPts, puffPts, rgba, local, alpha, WHITE, rnd } from "./fx_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const bump = (f: number, f0: number, d: number) => (f <= f0 || f >= f0 + d ? 0 : Math.sin((Math.PI * (f - f0)) / d));
const q = (v: number, n = 20) => Math.round(v * n) / n;
const CAP_Y: [number, number, number][] = [[0, 86, 0.9], [86, 207, 0.9], [207, 420, 0.92], [420, 578, 0.92], [578, 634, 0.88], [634, 724, 0.92]];
const capY = (f: number) => { for (const [a, b, y] of CAP_Y) if (f >= a && f < b) return y * 2560; return 0.9 * 2560; };
/** the screen guard: [x, y] px (1440 x 2560) of P + its radius r px; false = keep it out */
const scr = (B: CamB, P: V3, wm: number): [number, number, number, number] => { const [x, y, d] = ndc(B, P); return [(x + 1) * 720, (1 - y) * 1280, (wm / visH(B, d)) * 2560, d]; };
const okAt = (B: CamB, f: number, P: V3, wm: number, face = true): boolean => {
  const [x, y, r, d] = scr(B, P, wm);
  if (d < 0.2) return false;
  if (x - r < 24 || x + r > 1416 || y - r < 24 || y + r > 2536) return false;          // fully inside the frame
  if (x - r < 600 && y + r > 140 && y - r < 350) return false;                         // the watermark corner (+ margin)
  if (f < 72 && y - r < 760) return false;                                             // the hook-text band
  const cy = capY(f); if (y + r > cy - 80 && y - r < cy + 80) return false;           // the caption line
  if (face && (f < 86 || f >= 207)) { const [hx, hy, hr] = headScr(shotId(f), f / FPS); if (Math.hypot(x - hx, y - hy) < hr * 1.05 + r * 0.6) return false; }
  return true;
};
const shotId = (f: number) => (f < 86 ? 1 : f < 207 ? 2 : f < 420 ? 3 : f < 634 ? 4 : 5);

// ---------------- the drawings (canvas units) ----------------
const dStar = (p: Pen, col: string, ink = true) => { p.poly(starPts(128, 128, 116, 4, 0.24), col, ink ? 8 : 0); p.dot(128, 128, 14, WHITE); };
const dDot = (p: Pen, col: string) => { glow(p, 128, 128, 126, col, 0.9); glow(p, 128, 128, 60, "#ffffff", 0.95); };
const dAura = (p: Pen, a: number, hot: number, fadeY: [number, number] | null) => {
  // QA fix A2: three nested rings (a wide warm halo ~2.9x the head radius, a peach body, a hot cream core just past the head edge) so the
  // halo reads round the head at phone size against the dim dusk room
  glow(p, 256, 256, 254, "#ffa070", Math.min(0.6, 0.5 * a), 0.4);
  glow(p, 256, 256, 200, GL_PAL.glow, Math.min(0.95, 0.95 * a), 0.55);
  glow(p, 256, 256, 140, GL_PAL.glowHi, Math.min(0.95, (0.8 + 0.3 * hot) * a), 0.65);
  if (fadeY) {
    // (the hook) the aura fades out ABOVE his hair line: nothing glows under the hook letters
    const g = p.g, gr = g.createLinearGradient(0, fadeY[0], 0, fadeY[1]);
    gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,1)");
    g.save(); g.globalCompositeOperation = "destination-in"; g.fillStyle = gr; g.fillRect(0, 0, 512, 512); g.restore();
  }
};
const dRing = (p: Pen, v: number, col: string) => alpha(p, 1 - v, () => { p.arc(256, 256, 236, 236, 0, 360, 16 - 8 * v, col); p.arc(256, 256, 224, 224, 200, 260, 10, rgba(WHITE, 0.9)); });
const dPuff = (p: Pen, v: number, seed: number) => {
  const k = 0.55 + 0.45 * (1 - (1 - v) * (1 - v)), a = 1 - Math.max(0, (v - 0.5) / 0.5);
  alpha(p, a, () => {
    for (let i = 0; i < 7; i++) {
      const an = (i / 7) * Math.PI * 2 + rnd(seed, i), d = 100 * k * (0.7 + 0.5 * rnd(seed + 1, i)), r = (62 + 30 * rnd(seed + 2, i)) * k;
      p.poly(puffPts(256 + Math.cos(an) * d, 256 + Math.sin(an) * d * 0.85, r, r * 0.9, 7, seed + i, 1.16), i % 2 ? "#eef0f8" : "#ffffff", 8);
    }
    p.poly(puffPts(256, 256, 84 * k, 76 * k, 7, seed + 20, 1.16), "#ffffff", 8);
  });
};
const dTick = (p: Pen) => { p.g.lineCap = "round"; p.stroke([[128, 40], [128, 216]], 34, INK); p.stroke([[128, 52], [128, 204]], 18, "#fffbe8"); };
const dEmber = (p: Pen) => { glow(p, 128, 128, 126, GL_PAL.fire, 0.9); p.ell(128, 128, 46, 46, GL_PAL.fireHi, 0); p.dot(118, 118, 16, WHITE); };

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, fi = Math.round(f), B = camB(id, Math.max(0, fi));
  const C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 256, ch: o.ch ?? 256, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft });
  };
  /** a point moved d m toward (+) / away from (-) the lens */
  const toCam = (X: V3, d: number): V3 => { const v: V3 = [C[0] - X[0], C[1] - X[1], C[2] - X[2]], n = Math.hypot(v[0], v[1], v[2]) || 1; return [X[0] + (v[0] / n) * d, X[1] + (v[1] / n) * d, X[2] + (v[2] / n) * d]; };
  const Rv = B.R, Uv = B.U;
  const offs = (X: V3, x: number, y: number): V3 => [X[0] + Rv[0] * x + Uv[0] * y, X[1] + Rv[1] * x + Uv[1] * y, X[2] + Rv[2] * x + Uv[2] * y];
  const sparkle = (key: string, P: V3, s: number, a: number, col: string, star: boolean, rot = 0, face = true) => {
    if (a < 0.03 || !okAt(B, fi, P, s * 0.5, face)) return;
    card(`${star ? "st" : "dt"}|${col}|${q(a, 10)}`, (p) => alpha(p, a, () => (star ? dStar(p, col) : dDot(p, col))), toCam(P, 0.04), s, s, { soft: true, rot });
  };

  if (id === 1 || id === 3 || id === 4 || id === 5) {
    const G = glowAt(id, t), Lo = lightsOutAt(id, t), H = headAt(id, t);
    // ---- THE GLOW AURA: a soft round warm light behind his head (+ a swell on "glowing", brighter at 4 pm, faint in the dark) ----
    // (cam pass: x (1 + 0.9 dark): the dark room needs the glow to READ)
    const a = G.face * (1 + 0.07 * G.pulse) * (1 + 0.9 * Lo.dark) + 0.35 * G.swell, w = 1.15 * (1 + 0.18 * G.bright + 0.12 * G.swell + 0.03 * G.pulse);
    if (a > 0.02) {
      const P = toCam(H, -0.12);
      let fade: [number, number] | null = null;
      if (fi < 72) {
        // the canvas row of the screen line y px: the aura card spans w m (512 rows) around P
        const [, py, pr] = scr(B, P, w / 2), row = (y: number) => 256 + ((y - py) / Math.max(1, pr)) * 256;
        fade = [row(760), row(880)];
      }
      card(`aura|${q(a, 24)}|${q(G.bright, 10)}|${fade ? fade.map((v) => Math.round(v)).join(",") : ""}`, (p) => dAura(p, a, G.bright, fade), P, w, w, { cw: 512, ch: 512, soft: true });
      // QA fix A2: THE RIM: a warm light ring hugging the head's edge IN FRONT of the head card (clear in the middle: the face stays clean),
      // so the head itself reads as the light source, not just a patch behind it
      const Hs0 = headScr(id, t), rH = (Hs0[2] / 2560) * visH(B, ndc(B, H)[2]), Pr = toCam(H, 0.06), wr = rH * 3.0, ar = Math.min(1, a);
      let rfade: [number, number] | null = null;
      if (fi < 72) { const [, py, pr] = scr(B, Pr, wr / 2), row = (y: number) => 256 + ((y - py) / Math.max(1, pr)) * 256; rfade = [row(760), row(880)]; }
      if (ar > 0.03) card(`rim|${q(ar, 24)}|${rfade ? rfade.map((v) => Math.round(v)).join(",") : ""}`, (p) => {
        const g = p.g, gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
        gr.addColorStop(0, rgba(GL_PAL.glowHi, 0)); gr.addColorStop(0.56, rgba(GL_PAL.glowHi, 0)); gr.addColorStop(0.66, rgba(GL_PAL.glowHi, 0.42 * ar));
        gr.addColorStop(0.78, rgba(GL_PAL.glow, 0.22 * ar)); gr.addColorStop(1, rgba(GL_PAL.glow, 0));
        g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
        if (rfade) { const gf = g.createLinearGradient(0, rfade[0], 0, rfade[1]); gf.addColorStop(0, "rgba(0,0,0,0)"); gf.addColorStop(1, "rgba(0,0,0,1)"); g.save(); g.globalCompositeOperation = "destination-in"; g.fillStyle = gf; g.fillRect(0, 0, 512, 512); g.restore(); }
      }, Pr, wr, wr, { cw: 512, ch: 512, soft: true });
    }
    // ---- THE CHEEK LIGHT: a small bloom over each cheek (the rosy glow; the BULBS' bloom from 585; it carries the face in the dark) ----
    const kb = bulbK(G.cheeks), ck = Math.min(1, 0.4 + 0.4 * Lo.dark) * Math.min(1, G.cheeks * 1.6) * (1 - kb) + 0.75 * kb;
    if (ck > 0.03) for (const sd of ["R", "L"] as const) {
      const X = toCam(cheekAt(id, t, sd), 0.05), s = 0.13 + 0.17 * kb;
      card(`cheek|${q(ck, 20)}|${q(kb, 10)}`, (p) => { glow(p, 128, 128, 126, kb > 0.5 ? GL_PAL.glowHi : "#ffb890", 0.7 * ck, 0.3); if (kb > 0.05) glow(p, 128, 128, 60, "#ffffff", 0.6 * kb); }, X, s, s, { soft: true });
    }
    // ---- the cheek-bulb GLINTS: a 4-point star springs on each bulb (585-592) + a slow twinkle while they burn ----
    if (kb > 0.05) for (const sd of ["R", "L"] as const) {
      const X = cheekAt(id, t, sd), sp = bump(f, 584, 9), tw = 0.35 + 0.35 * Math.sin(f * 0.3 + (sd === "R" ? 0 : 2));
      const s = 0.06 + 0.1 * sp + 0.02 * tw;
      card(`bulbStar|${q(kb * (0.5 + sp + 0.3 * tw), 10)}`, (p) => alpha(p, Math.min(1, kb * (0.5 + sp + 0.3 * tw)), () => dStar(p, "#fff6c0")), toCam(offs(X, (sd === "R" ? -1 : 1) * 0.03, 0.035), 0.07), s, s, { soft: true, rot: 0.2 * Math.sin(f * 0.1) });
    }
    // ---- SPARKLES: round dots + little 4-point stars drift OFF his cheeks on "glowing" 18 and "four" 533; an ambient twinkle round the aura ----
    const Hs = headScr(id, t), rM = (Hs[2] / 2560) * visH(B, ndc(B, H)[2]) * 1.0;
    for (const [f0, n, col] of [[18, 7, GL_PAL.photon], [533, 9, GL_PAL.photon], [585, 8, GL_PAL.glowHi]] as [number, number, string][]) {
      if (f < f0 || f > f0 + 26) continue;
      for (let i = 0; i < n; i++) {
        const an = -0.3 - 2.55 * (i / (n - 1)), u = (f - f0) / 26, d = rM * (1.25 + 0.95 * sm(u) * (0.7 + 0.5 * hash2(i, f0)));
        const P = offs(H, Math.cos(an) * d * (i % 2 ? 1 : 0.92), -Math.sin(an) * d * 0.95 + 0.04);
        sparkle(`sp${f0}`, P, 0.05 + 0.03 * hash2(i + 3, f0), Math.sin(Math.PI * u) * (0.75 + 0.25 * hash2(i, 7)), col, i % 3 === 0, 0.3 * i);
      }
    }
    if (id === 1 || id === 5 || (id === 4 && f >= 490)) {
      for (let i = 0; i < 5; i++) {
        const ph = cyc(f, 2) + i / 5, tw = Math.max(0, Math.sin(2 * Math.PI * ph)), an = 0.5 + i * 1.25;
        const P = offs(H, Math.cos(an) * rM * 1.55, Math.sin(an) * rM * 1.4);
        sparkle(`amb`, P, 0.035 + 0.015 * (i % 2), 0.85 * tw * tw * Math.min(1, G.face * 1.6), GL_PAL.photonHi, i % 2 === 0, 0.4 * i);
      }
    }
  }
  if (id === 3) {
    // ---- the magnifier glint (209-216) + the "too weak" deflate puff (257-272, beside his head) ----
    const L = magAt(id, t);
    if (L && f >= 208 && f < 218) { const s = 0.05 + 0.09 * bump(f, 208, 10); card(`magGlint|${q(bump(f, 208, 10), 10)}`, (p) => dStar(p, "#ffffff"), toCam(offs(L, -0.04, 0.05), 0.08), s, s, { soft: true, rot: 0.3 }); }
    if (f >= 257 && f < 274) {
      const v = (f - 257) / 17, P = offs(headAt(id, t), 0.33 + 0.08 * v, -0.06 + 0.06 * v);
      if (okAt(B, fi, P, 0.08, true)) card(`deflate|${q(v, 17)}`, (p) => dPuff(p, v, 5), toCam(P, 0.05), 0.14 + 0.08 * v, 0.14 + 0.08 * v, { cw: 512, ch: 512, soft: true });
    }
    // ---- the CLICK on "darkness" 347: a little star + ring at the wall switch ----
    if (f >= 346 && f < 356) { const v = (f - 346) / 10, X = toCam(switchAt(id, t).C, 0.08); card(`clickRing|${q(v, 10)}`, (p) => dRing(p, v, "#fff6c0"), X, 0.12 + 0.16 * v, 0.12 + 0.16 * v, { cw: 512, ch: 512, soft: true }); card(`clickStar|${q(1 - v, 10)}`, (p) => alpha(p, 1 - v, () => dStar(p, "#fff6c0")), offs(X, 0.06, 0.07), 0.07, 0.07, { soft: true }); }
    // ---- "camera" 374: THE FLASH at the lens (a round white burst) + a soft room flash (never a full white frame) + BEAN's blink stars ----
    const S = superCamAt(id, t);
    if (S.click > 0.03) {
      const Ln = toCam(camRigAt(id, t).lens, 0.12);
      card(`flash|${q(S.click, 16)}`, (p) => { glow(p, 256, 256, 254, "#ffffff", Math.min(1, S.click), 0.35); glow(p, 256, 256, 120, "#ffffff", 1); }, Ln, 0.35 + 0.9 * S.click, 0.35 + 0.9 * S.click, { cw: 512, ch: 512, soft: true });
      const Fp: V3 = [C[0] + B.F[0] * 0.6, C[1] + B.F[1] * 0.6, C[2] + B.F[2] * 0.6], hv = visH(B, 0.6) * 1.15;
      card(`roomFlash|${q(S.click, 16)}`, (p) => { p.g.fillStyle = rgba("#f4f8ff", 0.22 * S.click * S.click); p.g.fillRect(0, 0, 64, 64); }, Fp, hv * 0.62, hv, { cw: 64, ch: 64, soft: true });
    }
    if (f >= 375 && f < 388) {
      const v = (f - 375) / 13, H = headAt(id, t);
      for (let i = 0; i < 3; i++) { const an = 0.6 + i * 1.0; sparkle(`blinkSt`, offs(H, -Math.cos(an) * 0.3 * (1 + 0.3 * v), Math.sin(an) * 0.26 + 0.05), 0.06, Math.sin(Math.PI * v), "#ffffff", true, i); }
    }
  }
  if (id === 4) {
    const Tn = turnAt(id, t);
    // ---- THE DING (466): little stars + a ring ripple off the clock face (the stars sit round the top half, clear of the "4 PM" window) ----
    if (f >= 466 && f < 486) {
      const v = (f - 466) / 20, K = clockAt(id, t).C, X = toCam(K, 0.06);
      card(`dingRing|${q(v, 20)}`, (p) => dRing(p, v, "#fff4a0"), X, 0.62 + 0.4 * v, 0.62 + 0.4 * v, { cw: 512, ch: 512, soft: true });
      for (let i = 0; i < 6; i++) { const an = Math.PI * (0.05 + 0.9 * (i / 5)), d = 0.36 + 0.14 * sm(v * 1.6); sparkle(`ding`, offs(X, Math.cos(an) * d, Math.sin(an) * d), 0.06 + 0.02 * (i % 2), Math.sin(Math.PI * Math.min(1, v * 1.3)), "#fff4a0", i % 2 === 0, i, false); }
    }
    // ---- the blind's SNAP (466-476): a dust puff + three speed ticks off the roller ----
    if (f >= 466 && f < 480) {
      const v = (f - 466) / 14, R: V3 = at(HOME, BLIND_X - 0.06, BLIND_TOP - 0.02, WIN_C[2]);
      if (okAt(B, fi, R, 0.1, false)) card(`snapPuff|${q(v, 14)}`, (p) => dPuff(p, v, 9), toCam(R, 0.05), 0.2 + 0.15 * v, 0.2 + 0.15 * v, { cw: 512, ch: 512, soft: true });
      if (f < 474) for (let i = 0; i < 3; i++) { const X = offs(R, -0.12 + 0.12 * i, 0.12 + 0.04 * v); if (okAt(B, fi, X, 0.05, false)) card(`snapTick|${q(1 - v, 10)}`, (p) => alpha(p, 1 - v, () => dTick(p)), toCam(X, 0.06), 0.03, 0.09, { soft: true, rot: (i - 1) * 0.35 }); }
    }
    void Tn; void memeAt;
  }
  if (id === 2) {
    const Cl = cellAt(id, t), Fu = furnaceAt(id, t), M = toCam(Fu.mouth, 0.1);
    // ---- THE ROAR (119): a warm flash puff at the furnace mouth + round EMBERS (dots, never streaks); the apple's flare (141) ----
    if (Cl.roar > 0.04) card(`roar|${q(Cl.roar, 16)}`, (p) => { glow(p, 256, 256, 254, GL_PAL.fire, 0.85 * Cl.roar, 0.4); glow(p, 256, 256, 130, GL_PAL.fireHi, Cl.roar); }, M, 0.7 + 0.6 * Cl.roar, 0.7 + 0.6 * Cl.roar, { cw: 512, ch: 512, soft: true });
    for (const [f0, n, sp] of [[119, 12, 1], [141, 7, 0.7]] as [number, number, number][]) {
      if (f < f0 || f > f0 + 22) continue;
      const u = (f - f0) / 22;
      if (f0 === 141) card(`flare|${q(1 - u, 12)}`, (p) => glow(p, 256, 256, 254, GL_PAL.fireHi, 0.8 * (1 - u), 0.3), M, 0.5, 0.5, { cw: 512, ch: 512, soft: true });
      for (let i = 0; i < n; i++) {
        const an = Math.PI * (0.15 + 0.7 * hash2(i, f0)), v0 = sp * (0.5 + 0.6 * hash2(i + 9, f0)), tt = u * 0.9;
        const X = offs(M, Math.cos(an) * v0 * tt * (i % 2 ? 1 : -1), Math.sin(an) * v0 * tt - 1.2 * tt * tt);
        const a = (1 - u) * (0.8 + 0.2 * hash2(i, 3));
        if (a > 0.04 && okAt(B, fi, X, 0.02, false)) card(`ember|${q(a, 10)}`, (p) => alpha(p, a, () => dEmber(p)), toCam(X, 0.05), 0.035 + 0.02 * hash2(i, 5), 0.035 + 0.02 * hash2(i, 5), { soft: true });
      }
    }
    // ---- the crew's CHEER sparkles (121-140) above their hard hats ----
    if (f >= 121 && f < 140) {
      const v = (f - 121) / 19;
      for (const who of ["workerA", "workerB"] as const) {
        const Hh = headAt(id, t, who);
        for (let i = 0; i < 3; i++) { const an = Math.PI * (0.25 + 0.25 * i); sparkle(`cheer`, offs(Hh, Math.cos(an) * (0.2 + 0.1 * v), 0.22 + Math.sin(an) * (0.1 + 0.08 * v)), 0.06, Math.sin(Math.PI * v), "#fff27a", true, i, false); }
      }
    }
  }
  if (id === 5) {
    const E = endAt(id, t);
    // ---- the sign POP sparkles (636-648) + THE POOF (690-706) where the sign was ----
    const Sg = signAt(id, t) ?? signAt(id, 689 / FPS);
    if (Sg && f >= 636 && f < 650) { const v = (f - 636) / 14; for (let i = 0; i < 5; i++) { const an = 0.3 + i * 1.25, d = 0.3 + 0.18 * sm(v); sparkle(`signPop`, offs(Sg, Math.cos(an) * d * 1.3, Math.sin(an) * d * 0.7), 0.07, Math.sin(Math.PI * v), "#fff6c0", i % 2 === 0, i); } }
    if (Sg && f >= 689 && f < 708) {
      const v = (f - 689) / 19;
      for (let i = 0; i < 3; i++) { const X = offs(Sg, (i - 1) * 0.2, (i === 1 ? 0.04 : -0.03)); card(`poof${i}|${q(v, 19)}`, (p) => dPuff(p, v, 3 + i), toCam(X, 0.12), 0.32 + 0.12 * v, 0.32 + 0.12 * v, { cw: 512, ch: 512, soft: true }); }
    }
    void E;
  }
  return out;
};
