// OWNER: agent c (cast + fx). Every FX card for "Blind Spot" (Canvas2D cards in the 3D world: impact words, puffs, sparks, sweat, drips,
// sparkles, motion lines), pure functions of (id, t) keyed off story.ts state + the cast / body / props contracts.
// RULES: fx sit IN the world, anchored to their 3D thing (fx_cam geometry); impact words are placed in SCREEN space beside their anchor,
// clamped inside the frame, clear of the captions (y > 1540 of 1920) and the watermark (top-left), never over a face; >= 5 % of the
// frame height, 6-12 frames, a pop-in (squash 1 frame, overshoot, settle) + a pop-out; frame PAIRS at most (never a per-frame strobe).
// NOTHING in shot 3 (the locked test card) and nothing in 952-959 (THE LOOP converges on frame 0; frame 0's wobble ring = the touch).
// THE FX: HOOK wobble rings (0-6), PLOP! (20-25), turn swish lines (50-56), "you!" twinkle (58-62), SLAP! (99-106) + ticks + puff;
// PEAK speed lines (pairs), flying sweat drops, the BOING half-ring off the bulging eye (357-363); EYE sign glow (368-376), plug sparks
// (400-432 pairs), CHUNK! (433-442) + dust + ticks, "?" over the hero sensors (495-520); CINEMA CLACK! (540-548), patch splats
// (599-603, 628-631), SLURP lines (686-697, 699-710), drips (748-758) + the flicked drip (752-757), the chef's-kiss sparkle + the patch
// glint (764-772), the PEEL glint (836-842), the caught sweat drop (846-856), "heh" (858-864); FOLLOW wink sparkle (914-920), the patch's
// peel tick + flutter lines (936-951).
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, SHOTS, hookAt, memeAt, eyeAt, cinemaAt, painterAt, endAt, inHook, inEye, inCinema, inScreen, screenPt, PEEL_UV, SCREEN_HOLE, HOLE_R,
  BS_PAL, strokeUV, HOLE_UV, HOLE_UVR, LIFE_SLAP,
} from "./story";
import { headAt, handAt, brushTipAt, pointTipAt } from "./cast";
import { plugAt, switchGrip, HOLE_AT, HERO_SENSORS } from "./body";
import { BSSIGN_AT, patchSt } from "./props";
import { CamB, camB, ndc, fromNdc, visH } from "./fx_cam";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, HAND } from "./fx_draw";
import { dSound, dDrop } from "./fx_nose";
import { dTwinkle } from "./fx_nc";
import { dSparks } from "./fx_wt";
import { dPoof } from "./fx_pop";

const TAU = Math.PI * 2;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cl = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const sm = (x: number) => { const u = cl(x, 0, 1); return u * u * (3 - 2 * u); };

// ---------------- drawings (local to this file) ----------------
/** a wobbly jelly ring (soft 512): two thin rings, the outer one lagging */
const dJelly = (p: Pen, v: number) => alpha(p, 1 - v, () => {
  for (const [r, w, a] of [[200, 12, 0.95], [236, 7, 0.6]] as [number, number, number][]) {
    const pts: P2[] = [];
    for (let i = 0; i <= 64; i++) { const t = (i / 64) * TAU, rr = r * (1 + 0.035 * Math.sin(5 * t + v * 9) * (1 - v)); pts.push([256 + Math.cos(t) * rr, 256 + Math.sin(t) * rr]); }
    p.stroke(pts, w, rgba("#dff4ff", a));
  }
});
/** impact TICKS (512): n inked dashes radiating from the centre over the arc [a0, a1] (rad) */
const dTicks = (p: Pen, n: number, a0: number, a1: number, v: number) => {
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * (i + 0.5)) / n, r0 = 120 + 50 * v, r1 = r0 + 90;
    const A: P2 = [256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], Bq: P2 = [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1];
    p.stroke([A, Bq], 26, INK); p.stroke([A, Bq], 12, "#fff27a");
  }
};
/** swish ARCS (512): 3 curved motion lines on the left of the centre (a turn) */
const dArcs = (p: Pen, ph: number, side: number) => {
  for (let i = 0; i < 3; i++) {
    const r = 150 + i * 44, pts: P2[] = [];
    for (let k = 0; k <= 12; k++) { const a = Math.PI + side * (-0.7 + (1.4 * k) / 12) + (ph ? 0.06 : 0); pts.push([256 + side * Math.cos(a) * r * -1, 256 + Math.sin(a) * r]); }
    p.stroke(pts, 16, INK); p.stroke(pts, 7, WHITE);
  }
};
/** the meme's radiating SPEED LINES (1024): inked wedges on a ring, two drawings (ph) */
const dRadial = (p: Pen, ph: number) => {
  const n = 36;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + (ph ? 0.04 : 0) + 0.03 * rnd(ph + 3, i), r0 = 300 + 60 * rnd(ph + 7, i), r1 = 520, w = 9 + 8 * rnd(ph + 9, i);
    if (a > 3.72 && a < 4.78) continue; // (QA fix C23) no spike toward the watermark corner (up-left of his head)
    const c = Math.cos(a), s = Math.sin(a);
    p.poly([[512 + c * r0, 512 + s * r0], [512 + c * r1 - s * w, 512 + s * r1 + c * w], [512 + c * r1 + s * w, 512 + s * r1 - c * w]], i % 3 ? INK : "#ff3a4a", 0);
  }
};
/** the BOING half-ring (512): zigzags only on the side away from the face (side -1 = left) */
const dBoingHalf = (p: Pen, v: number, side: number) => {
  for (let i = 0; i < 6; i++) {
    const a = (side < 0 ? Math.PI : 0) + (-1.1 + (2.2 * i) / 5), r0 = 150 + 40 * v, pts: P2[] = [];
    for (let j = 0; j <= 6; j++) { const r = r0 + j * 15, s = (j % 2 ? 1 : -1) * 11; pts.push([256 + Math.cos(a) * r - Math.sin(a) * s, 256 + Math.sin(a) * r + Math.cos(a) * s]); }
    p.stroke(pts, 14, INK); p.stroke(pts, 7, "#ffe0ea");
  }
};
/** a paint SPLAT (512): blobs + droplets in col round a clear centre */
const dPaintSplat = (p: Pen, v: number, col: string, seed: number) => {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + 0.4 * rnd(seed, i), r = (130 + 80 * rnd(seed, i + 4)) * (0.8 + 0.4 * v), s = 12 + 20 * rnd(seed, i + 7);
    p.ell(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, s, s * 0.85, col, 4);
  }
  for (let i = 0; i < 4; i++) { const a = 0.7 + i * 1.6; local(p, 256 + Math.cos(a) * 220, 256 + Math.sin(a) * 220, 0, () => p.poly(starPts(0, 0, 26, 4, 0.3), "#fff6a0", 4)); }
};
/** SLURP lines (512): curved suction streaks converging on the centre (the dropper tip), two drawings */
const dSlurp = (p: Pen, ph: number) => {
  for (let i = 0; i < 5; i++) {
    const a = -2.2 + i * 0.55 + (ph ? 0.12 : 0), r0 = 70, r1 = 210 - (ph ? 20 : 0), b = 0.35;
    const pts: P2[] = [];
    for (let k = 0; k <= 10; k++) { const u = k / 10, r = r0 + (r1 - r0) * u, aa = a + b * u * u; pts.push([256 + Math.cos(aa) * r, 256 + Math.sin(aa) * r]); }
    p.stroke(pts, 14, INK); p.stroke(pts, 6, "#e8f8ff");
  }
};
/** a paint DRIP (128 x 384): a run down from the top, length v */
const dDrip = (p: Pen, v: number, col: string) => {
  const L = 40 + 290 * v, pts: P2[] = [[44, 0], [84, 0], [76, L - 30]];
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI; pts.push([64 + 22 * Math.cos(a), L - 12 + 22 * Math.sin(a)]); }
  pts.push([52, L - 30]);
  p.poly(pts, col, 6); p.ell(56, L - 16, 6, 9, rgba(WHITE, 0.7), 0);
};
/** a round paint DROPLET (128) */
const dDroplet = (p: Pen, col: string) => { p.ell(64, 64, 34, 30, col, 7); p.ell(54, 52, 9, 7, rgba(WHITE, 0.8), 0); };
/** a hand-lettered small word (512 x 256) */
const dHandWord = (p: Pen, w: string, ph: number) => local(p, 256, 128, -0.08 + (ph ? 0.02 : 0), () => letter(p, w, 0, 0, 150, vgrad(p, -75, 75, ["#ffffff", "#ffe08a"]), 26, 10, 480, HAND, 900));
/** a "?" (256 x 384) */
const dQm = (p: Pen, v: number) => local(p, 128, 200, -0.12 + 0.12 * v, () => letter(p, "?", 0, 0, 300, vgrad(p, -150, 150, ["#ffffff", "#9ad8ff"]), 40, 14));
/** a 4-point glint (256) */
const dGlint = (p: Pen, v: number) => { glow(p, 128, 128, 110, "#ffffff", 0.5 * (1 - v)); p.poly(starPts(128, 128, 100 * (0.6 + 0.4 * Math.sin(v * Math.PI)), 4, 0.16), WHITE, 6); };
/** flutter lines (256): little curved strokes either side (a falling paper) */
const dFlutter = (p: Pen, ph: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const x = 128 + sd * (70 + i * 26), y = 90 + i * 50 + (ph ? 10 : 0), pts: P2[] = [[x, y], [x + sd * 16, y + 22], [x, y + 44]];
    p.stroke(pts, 12, INK); p.stroke(pts, 5, WHITE);
  }
};

// ---------------- placement ----------------
const popK = (f: number, f0: number, f1: number) => { const k = f - f0, n = f1 - f0; return k <= 0 ? 0.62 : k === 1 ? 1.16 : k === 2 ? 0.95 : k >= n - 1 ? 0.78 : 1; };
const WM = { x1: 470, y0: 120, y1: 250 }, CAP_Y = 1540;

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS);
  if (id === 3 || f >= 952) return out;
  const s = SHOTS[id - 1], B0 = camB(id, Math.max(s.a, Math.min(s.b, f))), B: CamB = { ...B0, C: [cam.pos.x, cam.pos.y, cam.pos.z] };
  const ph = Math.floor(f / 2) % 2;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; soft?: boolean; rot?: number } = {}) => {
    if (w < 0.002 || h < 0.002) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, soft: o.soft, rot: o.rot });
  };
  /** a world anchor's screen px + depth */
  const scr = (P: V3): [number, number, number] => { const [x, y, d] = ndc(B, P); return [(x + 1) * 540, (1 - y) * 960, d]; };
  /** a card at screen px (x, y), depth d, height = frac of the frame height (width = aspect x height); clamped into the safe frame */
  const atScr = (key: string, draw: (p: Pen) => void, x: number, y: number, d: number, frac: number, asp: number, o: { cw?: number; ch?: number; soft?: boolean; rot?: number; clamp?: boolean } = {}) => {
    const hPx = frac * 1920, wPx = hPx * asp;
    if (o.clamp !== false) {
      x = cl(x, wPx / 2 + 16, 1080 - wPx / 2 - 16); y = cl(y, hPx / 2 + 16, CAP_Y - hPx / 2);
      if (x - wPx / 2 < WM.x1 && y - hPx / 2 < WM.y1 && y + hPx / 2 > WM.y0) y = WM.y1 + hPx / 2;
    }
    const dd = Math.max(0.25, d), P = fromNdc(B, x / 540 - 1, 1 - y / 960, dd), hM = frac * visH(B, dd);
    card(key, draw, P, hM * asp, hM, o);
  };
  /** an impact WORD (1024 x 512 burst) popping in f0..f1 beside (x, y) px */
  const word = (key: string, w: string, cols: [string, string], txt: string[], x: number, y: number, d: number, f0: number, f1: number, frac = 0.13) => {
    if (f < f0 || f >= f1) return;
    const k = popK(f, f0, f1);
    atScr(`${key}|${w}|${ph}`, (p) => dSound(p, w, ph, cols, txt), x, y, d, frac * k, 2, { cw: 1024, ch: 512 });
  };
  // ================= HOOK + CLOSE =================
  if (inHook(id)) {
    const H = hookAt(id, t);
    // the jelly wobble rings round THE HOLE on the touch (frame 0 = the loop's landing)
    // (QA-B fix 18) frame 0 shows NO ring (959 has none: a seamless loop): the rings grow out of the rim 1-8 (an impact ripple, not a pop)
    if (f >= 1 && f <= 8) {
      const v = f / 9, a = Math.sin(Math.PI * v) ** 0.8;
      card(`jelly|${f}`, (p) => alpha(p, a, () => dJelly(p, 0.35 * v)), [HOLE_AT[0], HOLE_AT[1], HOLE_AT[2] + 0.02], HOLE_R * 2 * (0.95 + 0.6 * v) * (512 / 472), undefined, { soft: true });
    }
    // PLOP! as the fingertip pulls out (beside the hole, upper left: off the hand)
    if (f >= 20 && f < 26) { const [hx, hy, hd] = scr(HOLE_AT); word("plop", "PLOP!", ["#ffffff", "#bfe8ff"], ["#ffffff", "#6ac0ff", "#2a6ad8"], hx - 270, hy - 400, hd * 0.6, 20, 26, 0.12); }
    // turn swish lines (behind his head, screen-left of the face)
    if (f >= 50 && f < 57 && H.turn > 0.02 && H.turn < 0.99) { const [x, y, d] = scr(headAt(id, t)); atScr(`swish|${ph}`, (p) => dArcs(p, ph, 1), x + 260, y - 20, d - 0.2, 0.2, 1, { clamp: false }); }
    // "you!" twinkle at the pointing fingertip (at the lens)
    // (QA fix A1) on the REAL 3D fingertip (cast pointTipAt), just past the nail toward the lens, as the point lands (61-66)
    const tip3 = f >= 61 && f < 66 ? pointTipAt(id, t) : null;
    if (tip3) { const [x, y, d] = scr(tip3); atScr(`you|${f}`, (p) => dTwinkle(p), x - 40, y + 30, d - 0.15, 0.13 * popK(f, 61, 66), 1, { soft: false }); }
    // THE SLAP: SLAP! (upper left, over the hair corner: never the face) + ticks round the hand + a squash puff; all gone by 106
    if (f >= 99 && f < 107) {
      const hd = scr(headAt(id, t)), hand = scr(handAt(id, t));
      word("slap", "SLAP!", ["#fff27a", "#ffb02a"], ["#ffffff", "#ff8a3a", "#e0242a"], 300, hd[1] - 520, hd[2] - 0.3, 99, 107, 0.12);
      if (f < 104) atScr(`slapTick|${f}`, (p) => dTicks(p, 3, -1.2, 0.2, (f - 99) / 5), hand[0] + 120, hand[1] - 40, hand[2] - 0.15, 0.2, 1, { clamp: false });
      if (f < 105) atScr(`slapPuff|${f}`, (p) => fxPuffSmall(p, (f - 99) / 6), hand[0] + 250, hand[1] + 60, hand[2] - 0.1, 0.09, 1, { soft: true, clamp: false });
    }
  }
  // ================= THE PEAK =================
  if (id === 4) {
    const M = memeAt(id, t), hd = scr(headAt(id, t));
    // speed lines BEHIND his head (a card 0.4 m deeper, frame pairs)
    atScr(`memeRad|${ph}`, (p) => dRadial(p, ph), hd[0], hd[1], hd[2] + 0.4, 1.25, 1, { cw: 1024, ch: 1024, clamp: false });
    // two sweat drops flying off (4-frame steps), outside the head outline (top corners)
    const sw = M.sweat, u = ((f - 346) % 4) / 4;
    for (const sd of [-1, 1]) atScr(`memeDrop|${sd}|${sw}`, (p) => dDrop(p), hd[0] + sd * (360 + 50 * u + 30 * sw), hd[1] - 430 - 40 * u, hd[2] - 0.2, 0.06, 128 / 192, { cw: 128, ch: 192, rot: sd * (0.5 + 0.3 * sw), clamp: false });
    // the BOING half-ring off the bulging eye (screen-left), outside the outline
    if (f >= 357 && f < 364) atScr(`boing|${f}`, (p) => dBoingHalf(p, (f - 357) / 7, -1), hd[0] - 215, hd[1] - 60, hd[2] - 0.2, 0.3, 1, { clamp: false }); // (QA fix C23) inside the frame
  }
  // ================= INSIDE THE EYE =================
  if (inEye(id)) {
    const E = eyeAt(id, t);
    // the BLIND SPOT sign's bulbs: a warm glow behind it
    if (f < 378 && E.sign > 0.01) { const a = E.sign * (1 - sm((f - 371) / 6)); card(`signGlow|${Math.round(a * 12)}`, (p) => glow(p, 256, 256, 250, "#ffd27a", 0.75 * a), [BSSIGN_AT[0], BSSIGN_AT[1], BSSIGN_AT[2] - 0.04], 2.4, 1.0, { soft: true }); }
    // little sparks at the loose plug (frame pairs)
    if (f >= 400 && f < 433 && E.loose > 0.3) { const pl = plugAt(id, t), pr = pl.prong; card(`sparks|${ph}`, (p) => dSparks(p, ph, 1), [pr[0], pr[1] + 0.06, Math.max(pr[2], pl.face[2]) + 0.06], 0.5, 0.7, { cw: 256, ch: 384 }); } // (QA fix B16) 2.5x
    // THE KICK: CHUNK! (beside the plug, below-right: off the fixer's face) + a dust poof + ticks
    if (f >= 433 && f < 443) {
      const fc = plugAt(id, t).face, [x, y, d] = scr(fc);
      word("chunk", "CHUNK!", ["#fff27a", "#ffb02a"], ["#ffffff", "#ffd23a", "#e0242a"], x - 60, y + 420, d - 0.3, 433, 443, 0.12);
      if (f < 441) card(`kickPoof|${f}`, (p) => dPoof(p, (f - 433) / 8, 4), [fc[0], fc[1], fc[2] + 0.06], 0.42, 0.42);
      if (f < 438) atScr(`kickTick|${f}`, (p) => dTicks(p, 3, -0.6, 0.9, (f - 433) / 5), x + 30, y, d - 0.25, 0.22, 1, { clamp: false });
    }
    // "?" over the peeking hero sensors
    if (f >= 495 && f < 521) HERO_SENSORS.forEach((S, i) => {
      const fi = f - 495 - i * 2; if (fi < 0) return;
      // (QA-B fix 5) beside the bean's head (toward the patch centre), inside the frame + clear of the NO SENSORS board
      const k = fi === 0 ? 0.6 : fi === 1 ? 1.15 : 1, top: V3 = i === 0 ? [S[0] + 0.19, S[1] + 0.3, S[2] + 0.08] : [S[0] - 0.02, S[1] + 0.47, S[2] + 0.08];
      card(`q${i}|${Math.round(k * 10)}|${ph}`, (p) => dQm(p, ph), top, 0.16 * k, 0.24 * k, { cw: 256, ch: 384 });
    });
  }
  // ================= THE BRAIN CINEMA =================
  if (inCinema(id)) {
    const C = cinemaAt(id, t);
    if (id === 6 && f >= 540 && f < 549) { const [x, y, d] = scr(switchGrip(id, t)); word("clack", "CLACK!", ["#fff27a", "#ffb02a"], ["#ffffff", "#ffe08a", "#ff8a3a"], x - 80, y - 380, Math.min(d - 0.5, 6), 540, 549, 0.12); }
    if (inScreen(id)) {
      const P = painterAt(id, t);
      // 7: the patch slapped on: a little paint splat
      // (QA-B fix 11) on the SLAP (LIFE_SLAP 602 / 632): a bigger splat + impact TICKS round the patch
      for (const a of LIFE_SLAP) {
        const b = a + 5;
        if (id === 7 && f >= a && f < b) {
          card(`splat|${a}|${f}`, (p) => dPaintSplat(p, (f - a) / (b - a), BS_PAL.patch, a), [SCREEN_HOLE[0], SCREEN_HOLE[1], SCREEN_HOLE[2] + 0.08], 1.1);
          if (f < a + 4) card(`slapTick|${a}|${f}`, (p) => dTicks(p, 5, -2.6, -0.5, (f - a) / 4), [SCREEN_HOLE[0], SCREEN_HOLE[1], SCREEN_HOLE[2] + 0.09], 1.3);
        }
      }
      // 8: the SLURP lines at the dropper tip (frame pairs)
      if ((f >= 686 && f < 697) || (f >= 699 && f < 710)) { const tp = brushTipAt(id, t); card(`slurp|${ph}`, (p) => dSlurp(p, ph), [tp[0], tp[1], tp[2] + 0.1], 0.42); }
      // the DRIPS run down from the strokes + the flicked drip
      if (C.drip > 0.01 && f < 759) {
        for (let i = 0; i < 3; i++) {
          const u = HOLE_UV[0] + (-0.9 + 0.9 * i) * HOLE_UVR * 1.1, v = HOLE_UV[1] + 0.06 + 0.01 * i, D = screenPt(u, v, 0.03), L = C.drip * (0.6 + 0.2 * i);
          card(`drip${i}|${Math.round(L * 12)}`, (p) => dDrip(p, L, i === 1 ? BS_PAL.sky : BS_PAL.awningA), [D[0], D[1] - 0.18 * L, D[2]], 0.06, 0.18, { cw: 128, ch: 384 });
        }
      }
      if (f >= 752 && f < 758) {
        const tp = brushTipAt(id, t), u = (f - 752) / 6;
        card(`flickDrop|${f}`, (p) => dDroplet(p, BS_PAL.sky), [tp[0] + 0.5 * u, tp[1] + 0.3 * u - 0.6 * u * u, tp[2] + 0.12], 0.07, 0.07, { cw: 128, ch: 128 });
      }
      // the chef's kiss sparkle (at his lips) + the glint on the finished patch
      if (f >= 764 && f < 773) {
        const tp = brushTipAt(id, t), k = popK(f, 764, 773);
        card(`kiss|${f}`, (p) => dTwinkle(p, "#ffd0e8"), [tp[0] - 0.12, tp[1] + 0.08, tp[2] + 0.12], 0.16 * k, 0.16 * k, { cw: 256, ch: 256 });
        card(`patchGlint|${f}`, (p) => dGlint(p, (f - 764) / 9), [SCREEN_HOLE[0] + 0.14, SCREEN_HOLE[1] + 0.14, SCREEN_HOLE[2] + 0.05], 0.3, 0.3, { cw: 256, ch: 256 });
      }
      // 9: THE PEEL glint, the caught SWEAT DROP, "heh"
      if (f >= 836 && f < 843) { const Q = screenPt(PEEL_UV[0], PEEL_UV[1], 0.03); card(`peelGlint|${f}`, (p) => dGlint(p, (f - 836) / 7), Q, 0.28, 0.28, { cw: 256, ch: 256 }); }
      if (id === 9 && f >= 846 && f < 857 && P.caught > 0.05) {
        const [x, y, d] = scr(headAt(id, t, "painter")), u = (f - 846) / 10;
        atScr(`caughtDrop|${Math.round(u * 5)}`, (p) => dDrop(p), x - 150, y - 140 + 60 * u, d - 0.2, 0.05, 128 / 192, { cw: 128, ch: 192, rot: -0.3, clamp: false });
      }
      if (id === 9 && f >= 858 && f < 865) { const [x, y, d] = scr(headAt(id, t, "painter")); atScr(`heh|${ph}|${f}`, (p) => dHandWord(p, "heh", ph), x - 440, y - 150, // (QA-B fix C25) 0.1 further left: off his beret
        d - 0.2, 0.07 * popK(f, 858, 865), 2, { cw: 512, ch: 256 }); }
    }
  }
  // ================= FOLLOW + THE LOOP =================
  if (id === 10) {
    const E = endAt(id, t);
    if (f >= 914 && f < 921 && E.wink > 0.05) { const [x, y, d] = scr(headAt(id, t)); atScr(`wink|${f}`, (p) => dTwinkle(p), x + 250, y - 150, d - 0.2, 0.07 * popK(f, 914, 921), 1, { cw: 256, ch: 256, clamp: false }); }
    if (f >= 936 && f < 952) {
      const ps = patchSt(id, t), corner: V3 = [ps.c[0] + ps.hs, ps.c[1] + ps.hs, ps.c[2] + 0.03];
      if (f < 941) card(`peelTick|${f}`, (p) => dTicks(p, 3, -1.6, 0.0, (f - 936) / 5), corner, 0.22, 0.22);
      else card(`flutter|${ph}`, (p) => dFlutter(p, ph), [ps.c[0], ps.c[1], ps.c[2] + 0.04], ps.hs * 3.2, ps.hs * 3.2, { cw: 256, ch: 256 });
    }
  }
  void sub; void strokeUV; void puffPts;
  return out;
};
/** a small white squash puff (soft 512) */
const fxPuffSmall = (p: Pen, v: number) => alpha(p, 1 - v, () => { p.poly(puffPts(256, 256, 150 + 60 * v, 120 + 40 * v, 8, 5, 1.16), "#ffffff", 0); p.poly(puffPts(250, 262, 90, 70, 6, 8, 1.2), "#f4f0fa", 0); });
