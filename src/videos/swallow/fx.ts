// OWNER: agent c (cast + fx). Every EFFECT card for "Trapdoor Throat" (camera-facing Canvas2D cards in the 3D world), pure functions of
// (id, t) keyed off story.ts state + the cast / body / props contracts. Technique = hum's FINAL fx.ts (fx_draw / fx_nose dSound / fx_pop
// dPoof / fx_cam screen placement).
// RULES: fx sit IN the world, anchored to their 3D thing; impact WORDS are placed in SCREEN space beside their anchor, clamped inside the
// frame, clear of the captions (y > 1500 of 1920), the watermark corner (top-left) and the PROMPT slate (102-246), never over a face;
// >= 6 % of the frame height on their key frame, a pop-in (squash, overshoot, settle) + a pop-out; frame PAIRS at most (never a strobe).
// THE FX:
//   PICNIC  the gulp "glug" squiggles beside his neck on the glug cycle (0-28; THE LOOP 1030-1040: period 13, identical at 1040 == 0);
//           BONK! (18-24, 172-178) + dizzy stars over air bean 0; GULP! (28-36: the big swallow); "ding!" rays at the crossing lamps
//           (33-38, 166-170, 252-258); the rush swooshes into his nostrils (37-44, 254-262); HAAH (40-52: a breath cloud + the word); the
//           "you!" twinkle + ticks at the 3D fingertip (72-84); the squirrel's gulp ripple (140-150); THE BUFFERING SPINNER over his head
//           (184-250: 8 dots, a bright lead dot + fading tail, a continuous turn, fades in 184-190) -> it POPS into a red X + a poof (250-256);
//           the sweat drop sliding down his temple (190-250); PAH! (250-258).
//   THROAT  SLAM! (455-466) + the dust ring off the trapdoor (455-470); the blob's "wheee" streaks (462-490); held-breath sweat beads over
//           the frozen pile (510-540, pairs); the relief "phew" streaks down the windpipe (546-566).
//   NURSERY the "zzz" off baby BEAN (568-578); his nose puffs (turnAt.breath 612-660); BEAN's jealous "hmph" squiggle (630-645).
//   BABY THROAT the rock's "ding!" (696-702); milk splash flecks at the split (735-790); "quack!" beside the duck (770-778).
//   PEAK    the shades GLINT (888-896); the nose puffs (memeAt.puff); the flex "boing" ring (906-912).
//   FOLLOW  the sign's bounce ticks (962-968), the wink sparkle (1000-1006); no fx 1010-1029; from 1030 only the gulp squiggles.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace, SU } from "../bridge/cast";
import {
  V3, FPS, SHOTS, THROAT, NURSERY, PROMPT, homeAt, throatAt, turnAt, memeAt, endAt, babyAt, inHome, beanNose, beanThroat, noseAir, rockAt,
  AIR_PATH, TRAP_HINGE_L, TRAP_LEN, along3, glugAt, BABY_L,
} from "./story";
import { headAt, mouthAt, pointTipAt, handAt, blobCentre, BABY_SC } from "./cast";
import { pileSlot } from "./body";
import { miniCrossingAt } from "./props";
import { duckAt } from "./body";
import { CamB, camB, ndc, fromNdc, visH } from "./fx_cam";
import { P2, WHITE, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, fxZ, fxDustRing } from "./fx_draw";
import { dSound } from "./fx_nose";
import { dTwinkle } from "./fx_nc";
import { dPoof } from "./fx_pop";

const TAU = Math.PI * 2;
const cl = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const sm = (x: number) => { const u = cl(x, 0, 1); return u * u * (3 - 2 * u); };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];

// ======================================================================================================================
// drawings (512 x 512 unless noted)
// ======================================================================================================================
/** impact TICKS: n inked dashes radiating over the arc [a0, a1] */
const dTicks = (p: Pen, n: number, a0: number, a1: number, v: number) => {
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * (i + 0.5)) / n, r0 = 120 + 50 * v, r1 = r0 + 90;
    const A: P2 = [256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], B: P2 = [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1];
    p.stroke([A, B], 26, INK); p.stroke([A, B], 12, "#fff27a");
  }
};
/** motion STREAKS: 3 parallel streaks pointing along the screen angle `an` (rad, 0 = right), their heads at the centre */
const dTrail = (p: Pen, an: number, ph: number, col = WHITE) => local(p, 256, 256, an, () => {
  for (let i = 0; i < 3; i++) { const y = (i - 1) * 42, x0 = -230 + (i === 1 ? 0 : 50) + (ph ? 10 : 0), x1 = -40 - Math.abs(i - 1) * 30; p.stroke([[x0, y], [x1, y]], 20, INK); p.stroke([[x0, y], [x1, y]], 9, col); }
});
/** a soft breath PUFF (v 0..1 the expansion; fades out) */
const dPuff = (p: Pen, v: number, seed: number, col = "#ffffff") => alpha(p, 1 - v * v, () => {
  p.poly(puffPts(256, 256, 120 + 90 * v, 100 + 60 * v, 8, seed, 1.16), rgba(col, 0.95), 8);
  p.poly(puffPts(250, 262, 70 + 40 * v, 56 + 30 * v, 6, seed + 3, 1.2), "#eef2fa", 0);
});
/** the GLUG squiggles (512): 3 curved gulp lines + 2 bubbles, phase u 0..1 (the glug cycle: they ripple outward) */
const dGlug = (p: Pen, u: number) => {
  for (let i = 0; i < 3; i++) {
    const r = 90 + 60 * i + 50 * u, a = 1 - Math.abs(u - 0.5) * 1.2, pts: P2[] = [];
    for (let k = 0; k <= 12; k++) { const t = -0.7 + (1.4 * k) / 12; pts.push([120 + Math.cos(t) * r, 256 + Math.sin(t) * r * 0.9]); }
    alpha(p, a * (1 - 0.25 * i), () => { p.stroke(pts, 22, INK); p.stroke(pts, 10, "#fff2c0"); });
  }
  for (const [x, y, r] of [[380, 170, 22], [420, 300, 15]] as [number, number, number][]) { const yy = y - 60 * u; alpha(p, 1 - u, () => { p.ell(x, yy, r, r, rgba(WHITE, 0.6), 6); p.ell(x - r * 0.3, yy - r * 0.3, r * 0.3, r * 0.25, WHITE, 0); }); }
};
/** dizzy STARS on an orbit (n stars round an ellipse, phase ang) */
const dStars = (p: Pen, ang: number, n = 3) => {
  for (let i = 0; i < n; i++) { const a = ang + (i / n) * TAU, x = 256 + Math.cos(a) * 190, y = 256 + Math.sin(a) * 64; p.poly(starPts(x, y, 46, 5, 0.45, a), "#fff27a", 8); }
};
/** sun-RAYS ring (the "ding") */
const dRays = (p: Pen, v: number, col = "#ffe27a") => {
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU + 0.15, r0 = 130 + 50 * v, r1 = r0 + 70;
    const A: P2 = [256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], B: P2 = [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1];
    p.stroke([A, B], 22, INK); p.stroke([A, B], 10, col);
  }
};
/** THE BUFFERING SPINNER: 8 dots on a ring, the lead dot bright, the tail fading; ang = the continuous turn */
const dSpinner = (p: Pen, ang: number, a: number) => alpha(p, a, () => {
  glow(p, 256, 256, 230, "#1a1a2a", 0.35);
  for (let k = 0; k < 8; k++) {
    const an = ang - (k * TAU) / 8, x = 256 + 160 * Math.cos(an), y = 256 + 160 * Math.sin(an), r = 40 - 2.5 * k;
    p.ell(x, y, r + 7, r + 7, rgba(INK, 0.55), 0);
    p.ell(x, y, r, r, rgba("#ffffff", 1 - k * 0.11), 0);
  }
});
/** the red "X" the spinner pops into (k = the pop scale) */
const dX = (p: Pen, k: number) => local(p, 256, 256, 0.08, () => {
  p.ell(0, 0, 190, 190, "#e0242a", 14); p.ell(-50, -70, 60, 34, rgba(WHITE, 0.35), 0, 0, 360, -0.5);
  for (const s of [-1, 1]) { p.stroke([[-90, -90 * s], [90, 90 * s]], 64, INK); p.stroke([[-90, -90 * s], [90, 90 * s]], 40, WHITE); }
}, k);
/** a sweat drop */
const dSweat = (p: Pen) => { p.poly([[256, 60], [356, 300], [256, 452], [156, 300]], "#bfe8ff", 18); p.ell(222, 300, 30, 52, rgba(WHITE, 0.9), 0); };
/** a curly "hmph" squiggle (a cross-hatched grumble scribble) */
const dHmph = (p: Pen, ph: number) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * TAU * 3.2 + (ph ? 0.4 : 0); pts.push([90 + 330 * u + 46 * Math.cos(a), 256 + 60 * Math.sin(a) - 40 * Math.sin(u * Math.PI)]); }
  p.stroke(pts, 24, INK); p.stroke(pts, 10, "#ff8a7a");
};
/** a splash: n milk flecks flung up in a fan (v 0..1) */
const dSplash = (p: Pen, v: number, seed: number) => alpha(p, 1 - v * v, () => {
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.42 + 0.1 * Math.sin(seed + i), r = 70 + 220 * v, x = 256 + Math.cos(a) * r, y = 330 + Math.sin(a) * r + 260 * v * v, s = 30 - 2 * i;
    p.ell(x, y, s, s * 1.15, "#fffdf6", 7); p.ell(x - s * 0.3, y - s * 0.35, s * 0.3, s * 0.22, WHITE, 0);
  }
});
/** a 4-point GLINT star */
const dGlint = (p: Pen) => { glow(p, 256, 256, 220, "#ffffff", 0.55); p.poly(starPts(256, 256, 230, 4, 0.14), "#ffffff", 0); p.poly(starPts(256, 256, 120, 4, 0.2, Math.PI / 4), "#fff6c0", 0); p.dot(256, 256, 26, WHITE); };
/** a springy BOING ring (v 0..1) */
const dBoing = (p: Pen, v: number) => alpha(p, 1 - v, () => {
  for (let i = 0; i < 2; i++) { const r = 100 + 110 * v + 46 * i; p.ell(256, 256, r, r * 0.8, null, 0); p.arc(256, 256, r, r * 0.8, 0, 360, 30 - 8 * i, INK); p.arc(256, 256, r, r * 0.8, 0, 360, 16 - 4 * i, "#ffe83a"); } // (QA-B B12) thicker + brighter
});

// ======================================================================================================================
// placement
// ======================================================================================================================
const popK = (f: number, f0: number, f1: number) => { const k = f - f0, n = f1 - f0; return k <= 0 ? 0.62 : k === 1 ? 1.16 : k === 2 ? 0.95 : k >= n - 1 ? 0.78 : 1; };
/** screen boxes (1080 x 1920 px) fx must avoid: the watermark corner; the PROMPT slate while it is up; the captions */
const WM = { x1: 470, y0: 120, y1: 250 }, CAP_TOP = 1500;
const ovBox = (f: number): [number, number, number, number] | null => (f >= PROMPT.f0 - 1 && f < PROMPT.f1 ? (PROMPT.box.map((v) => v * 0.75) as [number, number, number, number]) : null);

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS);
  const s = SHOTS[id - 1], B0 = camB(id, Math.max(s.a, Math.min(s.b - 1, f))), B: CamB = { ...B0, C: [cam.pos.x, cam.pos.y, cam.pos.z] };
  const ph = Math.floor(f / 2) % 2;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; soft?: boolean; rot?: number } = {}) => {
    if (w < 0.002 || h < 0.002) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, soft: o.soft, rot: o.rot });
  };
  const scr = (P: V3): [number, number, number] => { const [x, y, d] = ndc(B, P); return [(x + 1) * 540, (1 - y) * 960, d]; };
  /** a card at screen px (x, y), depth d, height = frac of the frame height (width = asp x height); clamped into the safe frame */
  const atScr = (key: string, draw: (p: Pen) => void, x: number, y: number, d: number, frac: number, asp: number, o: { cw?: number; ch?: number; soft?: boolean; clamp?: boolean } = {}) => {
    const hPx = frac * 1920, wPx = hPx * asp;
    if (o.clamp !== false) {
      x = cl(x, wPx / 2 + 20, 1080 - wPx / 2 - 20); y = cl(y, hPx / 2 + 20, CAP_TOP - hPx / 2);
      if (x - wPx / 2 < WM.x1 && y - hPx / 2 < WM.y1 && y + hPx / 2 > WM.y0) y = WM.y1 + hPx / 2 + 6;
      const ob = ovBox(f);
      if (ob && x + wPx / 2 > ob[0] && x - wPx / 2 < ob[2] && y + hPx / 2 > ob[1] && y - hPx / 2 < ob[3]) y = ob[3] + hPx / 2 + 10;
    }
    const dd = Math.max(0.25, d), P = fromNdc(B, x / 540 - 1, 1 - y / 960, dd), hM = frac * visH(B, dd);
    card(key, draw, P, hM * asp, hM, o);
  };
  /** an impact WORD (1024 x 512 burst) popping in f0..f1 at (x, y) px */
  const word = (key: string, w: string, cols: [string, string], txt: string[], x: number, y: number, d: number, f0: number, f1: number, frac = 0.12) => {
    if (f < f0 || f >= f1) return;
    atScr(`${key}|${w}|${ph}`, (p) => dSound(p, w, ph, cols, txt), x, y, d, frac * popK(f, f0, f1), 2, { cw: 1024, ch: 512 });
  };
  const toC = (P: V3): V3 => { const v: V3 = [B.C[0] - P[0], B.C[1] - P[1], B.C[2] - P[2]], l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const RED: [string, string] = ["#fff27a", "#ffb02a"], RTXT = ["#ffffff", "#ffd23a", "#e0242a"];
  const BLUE: [string, string] = ["#e8f6ff", "#9ad8ff"], BTXT = ["#ffffff", "#bfe8ff", "#2a5ad8"];

  // ================= THE PICNIC (shots 1-2 + THE LOOP tail of 7) =================
  const glugOn = (inHome(id) && f < 28) || (id === 7 && f >= 1030);
  if (glugOn) {
    // the gulp squiggles beside his neck (front side), rippling on the glug cycle: a pure function of (f mod 13) + the camera = frame 0
    const T3 = beanThroat(id, t), u = glugAt(f), [x, y, d] = scr(T3.P);
    atScr(`glug|${Math.round(u * 13)}`, (p) => dGlug(p, u), x + 120, y + 10, d - 0.05, 0.075, 1, { clamp: false });
  }
  if (inHome(id)) {
    const H = homeAt(id, t), nose = beanNose(id, t), [nx, ny, nd] = scr(nose);
    // BONK! (beside the barrier, up-right; off his face) + the dizzy stars over air bean 0
    // (QA-A B14) BONK! just above-right of the bumped air bean (the slate clamp keeps the 172 one below the slate band)
    { const [bx, by, bd] = scr(noseAir(id, t, 0).P); word("bonk", "BONK!", RED, RTXT, bx + 150, by - 150, bd - 0.2, 18, 25, 0.09); word("bonk2", "BONK!", RED, RTXT, bx + 150, by - 150, bd - 0.2, 172, 179, 0.09); }
    for (const f0 of [18, 172]) if (f >= f0 && f < f0 + 10) {
      const A = noseAir(id, t, 0), [x, y, d] = scr(A.P);
      atScr(`bstar|${f}`, (p) => dStars(p, (f - f0) * 0.7), x, y - 70, d - 0.05, 0.05, 2.2, { clamp: false });
    }
    // GULP! (the big swallow 28-36): below-right of the lump, clear of his face + the glass
    // (QA-A B13) right beside his throat: just below the glass, its left edge at the neck
    { const [x, y, d] = scr(beanThroat(id, t).P); word("gulp", "GULP!", ["#ffe8a0", "#ffa21e"], ["#ffffff", "#ffd27a", "#d8661a"], x + 215, y + 150, d - 0.2, 28, 37, 0.085); }
    // "ding!" rays at the mini crossing's lamps (the barrier lifts / drops)
    for (const [a, b] of [[33, 39], [166, 171], [252, 259]]) if (f >= a && f < b) {
      const M = miniCrossingAt(id, t), [x, y, d] = scr(at(M.armPivot, 0, 0.06, 0));
      atScr(`dingR|${f - a}`, (p) => dRays(p, (f - a) / (b - a)), x, y, d - 0.04, 0.06, 1, { clamp: false });
      if (a !== 252) word(`ding${a}`, "ding!", ["#fff6c0", "#ffd23a"], ["#ffffff", "#fff27a", "#c8302a"], x + 150, y - 120, d - 0.1, a, b, 0.06);
    }
    // the rush swooshes into his nostrils
    for (const [a, b] of [[37, 45], [254, 263]]) if (f >= a && f < b) for (const i of [0, 1]) {
      const A = noseAir(id, t, i); if (A.s < 0.05) continue;
      const [x0, y0, d0] = scr(A.P), an = Math.atan2(ny - y0, nx - x0);
      atScr(`rush${i}|${Math.round(an * 10)}|${ph}`, (p) => dTrail(p, an, ph), x0 - Math.cos(an) * 40, y0 - Math.sin(an) * 40, d0 - 0.03, 0.07, 1, { clamp: false });
    }
    // HAAH: a breath cloud from his mouth (forward, off his face) + the word
    if (f >= 40 && f < 54) {
      const v = (f - 40) / 14, M = mouthAt(id, t), [x, y, d] = scr(M);
      atScr(`haahP|${f}`, (p) => dPuff(p, v, 5), x + 90 + 120 * v, y - 10, d - 0.05, 0.06 + 0.05 * v, 1.2, { soft: true, clamp: false });
      word("haah", "HAAH!", BLUE, BTXT, x + 330, y - 120, d - 0.2, 41, 53, 0.09); // (QA-A B13) at mouth height, off his face
    }
    // the "you!" twinkle + ticks at the 3D fingertip (72-84)
    if (f >= 72 && f < 85) {
      const tip = pointTipAt(id, t);
      if (tip) {
        const [x, y, d] = scr(tip);
        atScr(`you|${f}`, (p) => dTwinkle(p), x, y + 10, d - 0.1, 0.07 * popK(f, 72, 85), 1, { cw: 256, ch: 256, clamp: false });
        // (QA-A fix 3) the ticks fan out BELOW + beside the fingertip only (never up over his face)
        atScr(`youTick|${Math.min(6, f - 72)}`, (p) => dTicks(p, 5, 0.3, Math.PI - 0.3, Math.min(1, (f - 72) / 6)), x, y + 30, d - 0.08, 0.2, 1, { clamp: false });
      }
    }
    // the squirrel's gulp ripple (140-150)
    if (f >= 140 && f < 150) { const [x, y, d] = scr(headAt(id, t, "squirrel")); atScr(`sqG|${f >> 1}`, (p) => dGlug(p, (f - 140) / 10), x - 50, y + 110, d - 0.03, 0.07, 1, { clamp: false }); }
    // THE BUFFERING SPINNER (184-250): (QA-A fix 8) the classic frozen-video wheel CENTRED on his chest (clean of the slate, the crossbuck +
    // the air beans, big + dark-backed), a continuous turn -> it POPS into a red X, shown ALONE (250-256), then a poof BEHIND it (255-262)
    // (final fix) moved off his belly: UPPER RIGHT beside his head, below the slate (the clamp keeps it under the slate box), clear of his
    // face, the lowered barrier + the air beans and the caption band
    const spinS = (): [number, number, number] => { const [hx, hy, hd] = scr(headAt(id, t)); return [hx + 375, hy - 165, hd]; };
    if (H.buffer > 0.01 && f < 250) {
      const [x, y, d] = spinS();
      atScr(`spin|${Math.round(H.buffer * 8)}|${Math.round(H.spin * 40)}`, (p) => dSpinner(p, H.spin, H.buffer), x, y, d - 0.05, 0.105, 1);
    }
    if (f >= 250 && f < 262) {
      const [x, y, d0] = spinS();
      if (f < 258) atScr(`spinX|${f}`, (p) => { dX(p, (f < 252 ? 1.22 : 1) * (1 - sm((f - 256) / 2))); }, x, y, d0 - 0.06, 0.095, 1);
      if (f >= 255) atScr(`spinP|${f}`, (p) => dPoof(p, (f - 255) / 7, 4), x, y, d0 - 0.02, 0.11, 1, { soft: true });
    }
    // the single sweat drop sliding slowly down his temple (190-250; outside the face outline)
    if (H.sweat > 0 && f < 250) {
      const hd = headAt(id, t), P = add(add(add(hd, mul(B.R, -0.275)), mul(B.U, 0.1 - 0.14 * H.sweat)), mul(toC(hd), 0.08));
      card(`sweat|${Math.round(H.sweat * 30)}`, (p) => dSweat(p), P, 0.045, 0.06);
    }
    // PAH! (250-258)
    { const [x, y, d] = scr(mouthAt(id, t)); word("pah", "PAH!", BLUE, BTXT, x + 330, y + 30, d - 0.2, 250, 259, 0.09); } // (QA-A B13) at his mouth
    if (f >= 250 && f < 262) { const v = (f - 250) / 12, [x, y, d] = scr(mouthAt(id, t)); atScr(`pahP|${f}`, (p) => dPuff(p, v, 9), x + 150 * v + 60, y + 40, d - 0.05, 0.05 + 0.06 * v, 1.2, { soft: true, clamp: false }); }
  }

  // ================= THE THROAT =================
  if (id === 3) {
    const S = throatAt(id, t), hinge = at(THROAT, ...TRAP_HINGE_L), [hx, hy, hd] = scr(hinge);
    word("slam", "SLAM!", RED, RTXT, hx - 20, hy - 390, 1.4, 455, 467, 0.14); // (QA-A B15) centred above the shut trapdoor, clear of the pile + the guard
    if (f >= 455 && f < 471) {
      const v = (f - 455) / 16;
      for (const k of [0, 0.5, 1]) {
        const P = at(hinge, -TRAP_LEN * k, 0.04, 0.05);
        card(`dust${k}|${f}`, (p) => fxDustRing(p, 1 - v * v, 3 + k * 4), P, 0.35 + 0.35 * v, (0.35 + 0.35 * v) * 0.5, { soft: true });
      }
      if (f < 461) { const [x, y, d] = scr(at(hinge, -TRAP_LEN * 0.5, 0, 0)); atScr(`slamTk|${f}`, (p) => dTicks(p, 7, -Math.PI, 0, (f - 455) / 6), x, y - 20, d - 0.1, 0.12, 1, { clamp: false }); }
    }
    // (QA-A fix 6) "and they CROSS" (352-392): two BIG route arrows draw on over the crossing, the blue AIR arrow (back wall -> the
    // windpipe, FRONT) and the orange FOOD arrow (the tongue -> the food pipe, BACK), visibly X-ing; a white flash star where they cross
    // on the word (358-366); they fade as the camera glides in (382-394)
    if (f >= 352 && f < 388) {
      const AIRW: [number, number][] = [[-0.45, 2.78], [-0.4, 2.42], [-0.06, 2.0], [0.1, 1.62], [0.16, 1.3]];
      const FOODW: [number, number][] = [[0.9, 2.4], [0.46, 2.16], [0.0, 1.98], [-0.45, 1.86], [-0.7, 1.62], [-0.76, 1.3]];
      const pr = (q: [number, number]) => scr(at(THROAT, q[0], q[1], 0.06));
      const A = AIRW.map(pr), Fo = FOODW.map(pr), X0 = pr([-0.03, 1.98]);
      const all = [...A, ...Fo];
      const x0 = Math.min(...all.map((v) => v[0])) - 90, x1 = Math.max(...all.map((v) => v[0])) + 90, y0 = Math.min(...all.map((v) => v[1])) - 90, y1 = Math.max(...all.map((v) => v[1])) + 90;
      const wPx = x1 - x0, hPx = y1 - y0, CH = 1024, CW = Math.min(2048, Math.round((CH * wPx) / hPx));
      const kA = sm((f - 352) / 7), kF = sm((f - 355) / 7), fade = 1 - sm((f - 378) / 10), flash = f >= 358 && f < 367 ? Math.sin(((f - 358) / 9) * Math.PI) : 0;
      const toC2 = (v: number[]): P2 => [((v[0] - x0) / wPx) * CW, ((v[1] - y0) / hPx) * CH];
      const arrow = (p: Pen, P: number[][], k: number, col: string) => {
        if (k < 0.01) return;
        const Q = P.map(toC2), L: number[] = [0];
        for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
        const end = k * L[L.length - 1], pts: P2[] = [Q[0]];
        for (let i = 1; i < Q.length; i++) {
          if (L[i] <= end) { pts.push(Q[i]); continue; }
          const u = (end - L[i - 1]) / (L[i] - L[i - 1]); pts.push([Q[i - 1][0] + (Q[i][0] - Q[i - 1][0]) * u, Q[i - 1][1] + (Q[i][1] - Q[i - 1][1]) * u]); break;
        }
        const e = pts[pts.length - 1], b0 = pts[Math.max(0, pts.length - 2)], an = Math.atan2(e[1] - b0[1], e[0] - b0[0]), W = CH * 0.05;
        const head: P2[] = [[e[0] + Math.cos(an) * W * 1.6, e[1] + Math.sin(an) * W * 1.6], [e[0] + Math.cos(an + 2.2) * W * 1.5, e[1] + Math.sin(an + 2.2) * W * 1.5], [e[0] + Math.cos(an - 2.2) * W * 1.5, e[1] + Math.sin(an - 2.2) * W * 1.5]];
        p.stroke(pts, W + 22, INK); p.poly(head, INK, 22);
        p.stroke(pts, W, col); p.poly(head, col, 0);
        p.stroke(pts.map((v) => [v[0] - 0.18 * W, v[1] - 0.18 * W] as P2), W * 0.22, rgba(WHITE, 0.7));
      };
      atScr(`crossX|${f}`, (p) => alpha(p, fade, () => {
        arrow(p, A, kA, "#3a8af0"); arrow(p, Fo, kF, "#ff7a2a");
        if (flash > 0) { const c = toC2(X0); glow(p, c[0], c[1], CH * 0.16 * (0.6 + flash), "#ffffff", 0.8 * flash); p.poly(starPts(c[0], c[1], CH * 0.12 * (0.5 + flash), 4, 0.18), "#ffffff", 10); }
      }), (x0 + x1) / 2, (y0 + y1) / 2, X0[2] - 0.2, hPx / 1920, wPx / hPx, { cw: CW, ch: CH, clamp: false });
    }
    // the juice blob's "wheee" streaks (it slides over the shut trapdoor + down the food pipe)
    if (f >= 462 && f < 490) {
      const Pc = blobCentre(id, t), Pb = blobCentre(id, t - 2 / FPS), [x0, y0, d0] = scr(Pc), [x1, y1] = scr(Pb), an = Math.atan2(y0 - y1, x0 - x1);
      if (Math.hypot(x0 - x1, y0 - y1) > 4) atScr(`wheeT|${Math.round(an * 10)}|${ph}`, (p) => dTrail(p, an, ph, "#ffd27a"), x0 - Math.cos(an) * 90, y0 - Math.sin(an) * 90, d0 + 0.02, 0.07, 1, { clamp: false });
    }
    // the held breath: sweat beads popping over the frozen pile (frame pairs: two drawings, never a strobe)
    if (S.hold > 0.3 && f < 541) for (let i = 0; i < 3; i++) {
      const P = at(pileSlot(i), 0.13, 0.24 + (ph ? 0.012 : 0), 0.12);
      card(`hbead${i}|${ph}`, (p) => local(p, 256, 256, ph ? 0.2 : -0.2, () => dSweat(p), 0.8), P, 0.07, 0.07);
    }
    // the relief "phew" streaks down the windpipe (546-566)
    if (f >= 546 && f < 566) {
      const u = 0.62 + 0.3 * sm((f - 546) / 20), P0 = along3(AIR_PATH, u), P1 = along3(AIR_PATH, u + 0.05), [x0, y0, d0] = scr(P0), [x1, y1] = scr(P1), an = Math.atan2(y1 - y0, x1 - x0);
      // (QA-A fix 7) the streaks trail BEHIND the rushing beans (opposite the travel, deeper than them): never over a face
      atScr(`phew|${Math.round(an * 10)}|${ph}`, (p) => dTrail(p, an, ph, "#bfe8ff"), x0 - Math.cos(an) * 150, y0 - Math.sin(an) * 150, d0 + 0.08, 0.1, 1, { clamp: false });
      // (QA-A B12) PHEW! near the lens (never cut by the trapdoor plank or the floor), above the floor line, between the trapdoor + the guard
      const [hx2, hy2] = scr(hinge);
      // (QA-B fix 8) PHEW! on the calm wall RIGHT of the windpipe mouth, under the crossing floor (never cut by the striped trapdoor pole,
      // never over a bean's face), in front of the lens; the caption clamp keeps it above the words
      word("phew", "PHEW!", BLUE, BTXT, hx2 + 250, hy2 - 30, 0.8, 548, 562, 0.085);
    }
  }

  // ================= THE NURSERY (4) =================
  if (id === 4) {
    const Tn = turnAt(id, t), hb = headAt(id, t, "baby");
    if (f < 579) for (let i = 0; i < 2; i++) {
      const v = ((f - 568 + i * 6) % 12) / 12, P = add(add(hb, mul(B.R, 0.12 + 0.08 * v + 0.04 * i)), mul(B.U, 0.14 + 0.12 * v));
      card(`zzz${i}|${Math.round(v * 12)}`, (p) => alpha(p, Math.sin(v * Math.PI), () => fxZ(p, v)), P, 0.06 + 0.03 * v, 0.06 + 0.03 * v, { cw: 256, ch: 256 });
    }
    // (QA-B fix 2) the baby's nose puffs are drawn IN his card now (cast_swb nosePuff: out of the nostrils, away from the bottle)
    void Tn;
    // (QA-B fix 17) "hmph" to the RIGHT of BEAN's peeking head, clamped inside the frame
    if (f >= 630 && f < 646) {
      const hp = headAt(id, t), [x, y, d] = scr(hp);
      atScr(`hmph|${ph}`, (p) => dHmph(p, ph), x + 300, y - 210, d - 0.05, 0.05, 2);
    }
  }

  // ================= THE BABY THROAT (5) =================
  if (id === 5) {
    const Bb = babyAt(id, t), R = rockAt(id, t);
    if (f >= 696 && f < 703) {
      const [x, y, d] = scr(R.top);
      atScr(`rockR|${f}`, (p) => dRays(p, (f - 696) / 7), x, y, d - 0.05, 0.08, 1, { clamp: false });
      word("rockD", "ding!", ["#fff6c0", "#ffd23a"], ["#ffffff", "#fff27a", "#c8302a"], x + 220, y - 60, d - 0.2, 696, 703, 0.07);
    }
    if (f >= 735 && f < 790 && Bb.milk > 0.5) {
      const k = (f - 735) % 16, side = Math.floor((f - 735) / 16) % 2;
      if (k < 10) { const P = at(R.c, 0.3, -0.3, side ? -0.5 : 0.48); card(`spl${side}|${k}`, (p) => dSplash(p, k / 10, side), P, 0.42, 0.42); } // (QA-B C21) 2x
    }
    if (f >= 770 && f < 779) { const D = duckAt(id, t); if (D.on) { const [x, y, d] = scr(D.P); word("quack", "quack!", ["#fff6c0", "#ffd83a"], ["#ffffff", "#ffe27a", "#ff8a2a"], x + 170, y - 180, d - 0.2, 770, 779, 0.07); } }
  }

  // ================= THE PEAK (6) =================
  if (id === 6) {
    const M = memeAt(id, t), hb = headAt(id, t, "baby"), BU = SU * BABY_SC;
    if (M.glint > 0) {
      const P = add(add(add(hb, mul(B.R, (-0.06 + 0.12 * M.glint))), mul(B.U, 0.0)), mul(toC(hb), 0.06));
      // (QA-B B12) a BIG glint sweeping across the chunky shades
      const k = 0.1 + 0.05 * Math.sin(M.glint * Math.PI);
      card(`glint|${f}`, (p) => dGlint(p), add(P, mul(B.U, 0.0)), k, k);
    }
    // (QA-B fix 2) the meme nose puffs are drawn IN baby BEAN's card (cast_swb nosePuff: out of the nostrils, away from the bottle)
    if (f >= 906 && f < 913) {
      const P = add(at(NURSERY, BABY_L[0] + (130 - 300) * BU, BABY_L[1] + (975 - 640) * BU, BABY_L[2]), mul(toC(hb), 0.08));
      card(`boing|${f}`, (p) => dBoing(p, (f - 906) / 7), P, 0.13, 0.13);
      const [x, y, d] = scr(P);
      word("boing", "boing!", ["#fff6c0", "#ffd23a"], ["#ffffff", "#fff27a", "#e0242a"], x - 60, y - 280, d - 0.1, 906, 914, 0.05);
    }
  }

  // ================= FOLLOW (7) =================
  if (id === 7) {
    const E = endAt(id, t);
    if (f >= 962 && f < 969) {
      const g = handAt(id, t), c = add(g, mul(B.U, 0.47));
      for (const sd of [-1, 1]) { const P = add(add(c, mul(B.R, sd * 0.64)), mul(toC(c), 0.05)); card(`stk${sd}|${f}`, (p) => dTicks(p, 3, sd < 0 ? Math.PI - 0.6 : -0.6, sd < 0 ? Math.PI + 0.6 : 0.6, (f - 962) / 7), P, 0.22, 0.22); }
    }
    if (f >= 1000 && f < 1007 && E.wink > 0.3) {
      const h = headAt(id, t), P = add(add(add(h, mul(B.R, 0.17)), mul(B.U, 0.06)), mul(toC(h), 0.05)); // (QA-B C20) at the winking eye's outer corner
      card(`wink|${f}`, (p) => dTwinkle(p), P, 0.11 * popK(f, 1000, 1007), 0.11 * popK(f, 1000, 1007), { cw: 256, ch: 256 });
    }
  }
  return out;
};
void letter; void vgrad; void TRAP_LEN;
