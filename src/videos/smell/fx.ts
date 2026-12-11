// OWNER: agent c (cast + fx). Every EFFECT card for "Home Smell" (camera-facing cards, story state only; nothing over a face; nothing in the
// watermark corner (top-left: x < 560, y 170-320 px of 1440 x 2560) and nothing in the HOOK-TEXT BAND (C1hook 0-75: y 300-700 px); every show
// condition is a closed frame range; every colour holds >= 4 frames, never a strobe; drift phases are cyc() only, so frame 747 flows into 0).
//   THE HOUSE SMELL is NOT drawn here: every smell (stink lines + puffs, shots 1-5 incl. the HQ smell) is props_smwisp.ts ONLY.
//   THE SLEEVE TEST (1): curved sniff lines at the nose-on-shoulder contact (sleeveAt.sniffPh, 176-198).
//   THE NOSE HQ (2): the bell's BIG ding arcs (bellAt.ring: bold yellow + ink, shrinking with each feebler ding), the "BREAKING!" sparkle bursts (excite), the yawn puff, the SLAM star (419-422) + the muffle puff (421-428), snooze bubbles (436+).
//   THE FRONT DOOR (3): the doorbell's ring arcs (doorAt.bellC 463 / 471), the BLAST, falling daisy petals (turnAt.wilt, gone by 594).
//   THE MEME (4): the freeze shock
//     ticks (612-616), held-breath tremble marks (626+).
//   FOLLOW (5): THE "PAH!" GUST (endAt.exhale: a big round puff beside his mouth) the sign pop sparkle (664-674),
//     THE POOF (712-718, faded by 728).
// NO letters anywhere in here.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, SM_PAL, SMELL_SRC, HOME, NOSE, WISP_IN, WISP_PATH, smellAt, hqAt, turnAt, endAt, memeAt, hookAt, sleeveAt, along3, cyc, cycSin } from "./story";
import { noseAt, signAt, headAt, mouthAt, sleeveAtW, beanAt } from "./cast";
import { daisyAt } from "./cast_sm_chars";
import { muteAt, bellAt, doorAt } from "./body";
import { camB, CamB, ndc } from "./fx_cam";
import { glow, rgba, local, alpha, starPts, puffPts, rnd, cl01, WHITE, P2 } from "./fx_draw";

const cy = (f: number, m: number, ph = 0) => { const x = cyc(f, m) + ph; return x - Math.floor(x); };
const q = (v: number, n: number) => Math.round(v * n) / n;
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
/** P moved dx along the screen right, dy along the screen up, dz toward the lens (metres) */
const scr = (B: CamB, P: V3, dx: number, dy: number, dz = 0): V3 => add(add(add(P, B.R, dx), B.U, dy), B.F, -dz);

// ======================================================================================================================
// THE DRAWINGS
// ======================================================================================================================
/** ring arcs (384 x 384): k = the strength 0..1 (bigger + more arcs), ph = the phase of the outward travel */
const ringArcs = (p: Pen, k: number, ph: number, col = "#fff6c0") => {
  const g = p.g; g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const u = (i + ph) / 3, r = 70 + 110 * u, a = k * (1 - u) * 1.2;
    if (a < 0.05) continue;
    for (const sd of [-1, 1]) {
      const a0 = sd < 0 ? 150 : -30, a1 = sd < 0 ? 210 : 30;
      alpha(p, a, () => { p.arc(192, 192, r, r * 0.9, a0, a1, 15, rgba(INK, 0.75)); p.arc(192, 192, r, r * 0.9, a0, a1, 9, col); });
    }
  }
};
/** THE SMELL BELL's DING (384 x 384): 3 bold yellow ink-outlined arc pairs travelling out + 4 short spark ticks above; k = strength */
const dingArcs = (p: Pen, k: number, ph: number) => {
  const g = p.g; g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const u = (i + ph) / 3, r = 62 + 112 * u, a = Math.min(1, k * (1 - u) * 1.6);
    if (a < 0.05) continue;
    for (const sd of [-1, 1]) {
      // (the screen-right arcs stay short: the reporter's face is right of the bell)
      const a0 = sd < 0 ? 145 : -35, a1 = sd < 0 ? 215 : 35, rr = sd < 0 ? r : 62 + 34 * u;
      alpha(p, a, () => { p.arc(192, 200, rr, rr * 0.95, a0, a1, 24, INK); p.arc(192, 200, rr, rr * 0.95, a0, a1, 13, "#ffd23a"); });
    }
  }
  alpha(p, Math.min(1, k * 1.5), () => {
    for (let i = 0; i < 4; i++) {
      const an = (-Math.PI / 2) + (i - 1.5) * 0.42, r0 = 92 + 10 * ph, r1 = r0 + 40 * Math.min(1, k + 0.3);
      const A: P2 = [192 + Math.cos(an) * r0, 200 + Math.sin(an) * r0], Bp: P2 = [192 + Math.cos(an) * r1, 200 + Math.sin(an) * r1];
      p.stroke([A, Bp], 20, INK); p.stroke([A, Bp], 10, "#fff27a");
    }
  });
};
/** a sparkle burst (384 x 384): 4-point stars thrown out radially, v 0..1 the outward travel */
const sparkle = (p: Pen, v: number, seed: number, col = "#fff27a") => {
  const a = v < 0.7 ? 1 : (1 - v) / 0.3;
  alpha(p, a, () => {
    for (let i = 0; i < 6; i++) {
      const an = (i / 6) * Math.PI * 2 + rnd(seed, i), r = 40 + 130 * v * (0.75 + 0.3 * rnd(seed, i + 9)), s = 22 + 18 * rnd(seed, i + 3);
      const x = 192 + Math.cos(an) * r, y = 192 + Math.sin(an) * r;
      p.poly(starPts(x, y, s, 4, 0.3, an), i % 2 ? col : WHITE, 5);
    }
  });
};
/** a soft bumpy puff (384 x 384), opacity a */
const puff = (p: Pen, a: number, seed: number, col = "#ffffff", core = "#f2fbe8") => alpha(p, a, () => {
  p.poly(puffPts(192, 196, 160, 140, 9, seed, 1.16), rgba(INK, 0.55), 0);
  p.poly(puffPts(192, 196, 152, 132, 9, seed, 1.16), col, 0);
  p.poly(puffPts(184, 206, 96, 80, 7, seed + 3, 1.2), core, 0);
  p.ell(140, 140, 34, 20, rgba(WHITE, 0.9), 0);
});
/** THE SLAM star (384 x 384): a jagged yellow star, a white core, radial impact lines; v 0..3 */
const slamStar = (p: Pen, v: number) => {
  const k = [0.75, 1.05, 0.95, 0.7][v] ?? 0.7;
  for (let i = 0; i < 10; i++) { const an = (i / 10) * Math.PI * 2 + 0.2, r0 = 120 * k, r1 = 185 * k; p.stroke([[192 + Math.cos(an) * r0, 192 + Math.sin(an) * r0], [192 + Math.cos(an) * r1, 192 + Math.sin(an) * r1]], 10, INK); }
  p.poly(starPts(192, 192, 150 * k, 9, 0.5, -0.2, 7, 0.4), "#ffe24a", 8);
  p.poly(starPts(192, 192, 80 * k, 7, 0.55, 0.1, 3, 0.3), WHITE, 0);
};
/** a snooze bubble (128 x 128) */
const bubble = (p: Pen) => {
  p.ell(64, 64, 50, 50, "rgba(220,240,255,0.35)", 5);
  p.ell(46, 44, 14, 9, rgba(WHITE, 0.95), 0, 0, 360, -35);
  p.dot(36, 66, 4, rgba(WHITE, 0.8));
};
/** sniff lines (256 x 256): three short curved arcs flowing into the centre (the nose), ph = the pulse phase */
const sniffLines = (p: Pen, ph: number) => {
  // (QA: straight dashes at the mouth read as a cigarette) short ")" ARCS in the open air up-right of the nose, closing in on it
  const g = p.g; g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const u = (ph + i / 3) % 1, r = 118 - 34 * u, c = -0.12;
    alpha(p, Math.sin(Math.PI * u), () => { p.arc(128, 128, r, r, (c - 0.32) * 57.3, (c + 0.32) * 57.3, 16, INK); p.arc(128, 128, r, r, (c - 0.32) * 57.3, (c + 0.32) * 57.3, 8, WHITE); });
  }
};
/** BOOP impact ticks (256 x 256): three short ink + yellow dashes fanning out to the LEFT from the right edge (the contact), v 0..5 */
const boopTicks = (p: Pen, v: number) => {
  const g = p.g; g.lineCap = "round";
  alpha(p, v < 3 ? 1 : (6 - v) / 3, () => {
    for (const an of [-0.6, 0, 0.6]) {
      const r0 = 40 + 14 * v, r1 = r0 + 46, c = Math.PI + an;
      const A: P2 = [200 + Math.cos(c) * r0, 128 + Math.sin(c) * r0], Bp: P2 = [200 + Math.cos(c) * r1, 128 + Math.sin(c) * r1];
      p.stroke([A, Bp], 16, INK); p.stroke([A, Bp], 7, "#fff27a");
    }
  });
};
/** shock ticks (512 x 512) round a head of radius ~0.32 of the card: short ink dashes pointing out, the face's bottom half left clear */
const shock = (p: Pen, v: number) => {
  const g = p.g; g.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    const an = Math.PI + (i / 8) * Math.PI + (i % 2 ? 0.05 : -0.05), r0 = 175 + 12 * v, r1 = r0 + 46 + (i % 2) * 18;
    p.stroke([[256 + Math.cos(an) * r0, 256 + Math.sin(an) * r0], [256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1]], 13, INK);
  }
};
/** tremble marks (512 x 256): pairs of short arcs at the head's two sides */
const tremble = (p: Pen, v: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const x = 256 + sd * (170 + i * 30 + v * 4);
    p.arc(x, 128, 36 + i * 10, 60 + i * 14, sd < 0 ? 140 : -40, sd < 0 ? 220 : 40, 9, INK);
  }
};
/** THE BLAST lines (512 x 384): bold wavy green-ink speed streaks racing screen-left past a head at the card centre; the middle band (the
 *  face) stays clear; v 0..1 the travel */
const blastLines = (p: Pen, v: number) => {
  const g = p.g; g.lineCap = "round";
  // rows ABOVE his hair (full width) + rows BEHIND him (screen-left of his head only): the face, hair + pot stay clear
  const rows: [number, number, number, number][] = [[22, 0.0, 512, 1], [62, 0.3, 470, 0.85], [170, 0.15, 150, 0.9], [230, 0.45, 140, 0.8], [290, 0.6, 150, 0.7]];
  alpha(p, v < 0.75 ? 1 : (1 - v) / 0.25, () => {
    for (const [y, ph, xmax, on] of rows) {
      const x1 = xmax - (xmax * 0.45) * ((v + ph) % 1), x0 = x1 - Math.min(x1 - 4, 200 * on), pts: P2[] = [];
      if (x1 - x0 < 20) continue;
      for (let i = 0; i <= 10; i++) { const x = x0 + (x1 - x0) * (i / 10); pts.push([x, y + 8 * Math.sin(i * 1.3 + v * 8)]); }
      p.stroke(pts, 20, INK); p.stroke(pts, 10, "#b8e04a");
    }
  });
};
/** a white daisy petal (64 x 64) */
const petal = (p: Pen) => { p.ell(32, 32, 10, 24, SM_PAL.daisy, 3.5); p.stroke([[32, 16], [32, 44]], 2, rgba(INK, 0.25)); };

// ======================================================================================================================
// THE PLACEMENTS
// ======================================================================================================================
export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), B = camB(id, f);
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 384, ch: o.ch ?? 384, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---------------- SHOT 1 ----------------
  if (id === 1) {
    const N = noseAt(id, t);
    // THE BOOP (25-30): three short impact ticks flying off the contact (screen-left of the nose, off the face)
    if (f >= 25 && f < 31) { const v = f - 25; card(`boopT|${v}`, (p) => boopTicks(p, v), scr(B, N, -0.33, -0.03, 0.08), 0.22, 0.22, { cw: 256, ch: 256 }); }
    // THE SLEEVE TEST: sniff lines at the nose-on-shoulder contact (two pulses)
    const Sl = sleeveAt(id, t);
    if (f >= 176 && f < 198) {
      const ph = q(Sl.sniffPh, 11);
      card(`sniff|${ph}`, (p) => sniffLines(p, ph), scr(B, N, 0, 0, 0.06), 0.62, 0.62, { cw: 256, ch: 256 });
    }
  }
  // ---------------- SHOT 2: THE NOSE HQ ----------------
  if (id === 2) {
    const Hq = hqAt(id, t), Be = bellAt(id, t), M = muteAt(id, t), rep = headAt(id, t, "reporter");
    if (Be.ring > 0.04) { const k = q(Be.ring, 10), ph = q(cyc(f, 6), 8) % 1; const z = 0.45 + 0.45 * k; card(`bellR|${k}|${ph}`, (p) => dingArcs(p, k, ph), add(Be.C, [-0.03, 0.02 + 0.06 * k, 0.05]), z, z, { soft: true }); }
    // "BREAKING!": sparkle bursts round the thrilled reporter (two waves)
    for (const [f0, dx] of [[257, -0.32], [268, 0.32], [282, -0.3]] as [number, number][]) if (f >= f0 && f < f0 + 12) {
      const v = q((f - f0) / 12, 12); card(`spk|${f0}|${v}`, (p) => sparkle(p, v, f0), scr(B, rep, dx, 0.12, 0.05), 0.4);
    }
    // the yawn puff (370-384): a small soft puff drifting up beside his mouth
    if (f >= 370 && f < 386) { const u = (f - 370) / 16, a = q(Math.sin(Math.PI * u) * 0.8, 10); card(`yawn|${a}`, (p) => puff(p, a, 5, "#f4f8ff", "#ffffff"), scr(B, rep, 0.2 + 0.05 * u, -0.02 + 0.1 * u, 0.06), 0.16 + 0.08 * u, undefined, { soft: true }); }
    // THE SLAM star at the MUTE cap (419-422) + the muffle puff over the bell (421-428)
    if (f >= 419 && f < 423) card(`slam|${f - 419}`, (p) => slamStar(p, f - 419), scr(B, M.C, 0.12, 0.04, -0.06), 0.18);   // (QA-B #9) small, BEHIND + beside the palm: the flat palm ON the cap reads
    if (f >= 421 && f < 429) { const a = q(1 - (f - 421) / 8, 8); card(`muf|${a}`, (p) => puff(p, a, 9, "#fdf6ee", "#ffffff"), add(Be.C, [0, 0.02, 0.06]), 0.28 + 0.03 * (f - 421)); }
    // snooze bubbles rising off his head (436-460), each fading as it rises
    if (f >= 436) for (let i = 0; i < 3; i++) {
      const u = (((f - 436) / 24 + i / 3) % 1);
      if (f - 436 < i * 8) continue;
      card("bub", bubble, scr(B, rep, 0.2 + 0.06 * u + 0.02 * Math.sin(u * 7), 0.18 + 0.32 * u, 0.04), (0.035 + 0.06 * u) * (u > 0.85 ? (1 - u) / 0.15 : 1), undefined, { cw: 128, ch: 128, soft: true });
    }
  }
  // ---------------- SHOT 3: THE FRONT DOOR + THE BLAST ----------------
  if (id === 3) {
    const Tn = turnAt(id, t), D = doorAt(id, t);
    if (Tn.bell > 0.05 && f < 484) { const k = q(Tn.bell, 10), ph = q(cyc(f, 6), 8) % 1; card(`dbell|${k}|${ph}`, (p) => ringArcs(p, k, ph), scr(B, D.handle, -0.3, 0.55, 0.1), 0.5, 0.5, { soft: true }); }
    const fr = headAt(id, t, "friend");
    // (QA-B #10) THE BLAST: bold wavy speed streaks race past him to screen-left (568-582), the face band clear
    if (f >= 568 && f < 583) { const v = q((f - 568) / 15, 15); card(`blastL|${v}`, (p) => blastLines(p, v), scr(B, fr, -0.02, 0.0, 0.12), 1.4, 1.05, { cw: 512, ch: 384 }); }
    // falling daisy petals (572-594): each tumbles down + away
    if (f >= 572 && f < 595) {
      const Dz = daisyAt(id, t);
      for (let i = 0; i < 5; i++) {
        const f0 = 572 + i * 3, u = (f - f0) / 16;
        if (u <= 0 || u >= 1) continue;
        card("petal", petal, scr(B, Dz, 0.08 * i - 0.12 + 0.1 * u * Math.sin(i * 2 + u * 5), -0.55 * u * u - 0.05 * u, 0.1), 0.085, 0.085, { cw: 64, ch: 64, rot: i * 0.9 + u * 6 });
      }
    }
  }
  // ---------------- SHOT 4: THE MEME ----------------
  if (id === 4) {
    const Me = memeAt(id, t), hd = headAt(id, t);
    if (f >= 612 && f < 617) { const v = f - 612; card(`shock|${v}`, (p) => shock(p, v), scr(B, hd, 0, 0, 0.08), 0.75, 0.75, { cw: 512, ch: 512 }); }
    if (f >= 626 && f < 660) { const v = (f >> 1) % 2; card(`trem|${v}`, (p) => tremble(p, v), scr(B, hd, 0, 0.02, 0.06), 0.95 + 0.06 * Me.puff, 0.475, { cw: 512, ch: 256 }); }
  }
  // ---------------- SHOT 5: PAH + THE SIGN + THE POOF ----------------
  if (id === 5) {
    const E = endAt(id, t), mo = mouthAt(id, t);
    // THE "PAH!" GUST: a big round puff bursting out beside his mouth (screen-left, away from his eyes)
    if (f >= 660 && f < 674) {
      const u = (f - 660) / 14, a = q(f < 664 ? 1 : 1 - (f - 664) / 10, 10);
      card(`pah|${a}`, (p) => puff(p, a, 13, "#f6fff0", "#ffffff"), scr(B, mo, 0.2 + 0.1 * u, -0.11 - 0.02 * u, 0.16), 0.18 + 0.14 * sm(u * 2));   // (QA-B #16) out toward the lens + screen-right, below his eyes
      if (f < 668) { const v = q((f - 660) / 8, 8); card(`pahS|${v}`, (p) => sparkle(p, v, 21, SM_PAL.wispHi), scr(B, mo, 0.26, -0.12, 0.12), 0.42); }
    }
    const Sg = signAt(id, t);
    if (f >= 669 && f < 679 && Sg) { const v = q(0.62 + 0.38 * (f - 669) / 10, 12); card(`sgS|${v}`, (p) => sparkle(p, v, 31), add(Sg, [0, 0, 0.05]), 0.8); }   // (QA-B C17) the stars start outside the board
    // THE POOF where the sign was (712-728)
    if (f >= 712 && f < 729) {
      const P0 = signAt(id, t) ?? signAt(id, 717 / FPS);
      if (P0) for (let i = 0; i < 3; i++) {
        const u = (f - 712) / 16, a = q(Math.min(1, (1 - u) * 1.6), 10), dx = [0.0, 0.1, 0.05][i] * (1 + u), dy = [0.05, 0.0, 0.14][i] * (1 + u);   // (up + out, away from his face)
        card(`poof${i}|${a}`, (p) => puff(p, a, 40 + i, "#ffffff", "#f6f2ff"), scr(B, P0, dx, dy, 0.06), 0.13 + 0.1 * sm(u * 2), undefined, { soft: true });
      }
    }
    void E;
  }
  void cam;
  return out;
};
void [smellAt, hookAt, beanAt, SMELL_SRC, HOME, cycSin, ndc, WISP_IN, WISP_PATH, along3, NOSE];
