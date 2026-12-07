// OWNER: agent c (cast + fx). Every FX card for "Nose Hum" (Canvas2D cards in the 3D world: the NOTES, impact words, puffs, motion lines,
// stars, sparkles), pure functions of (id, t) keyed off story.ts state + the cast / body / props contracts.
// RULES: fx sit IN the world, anchored to their 3D thing (fx_cam geometry); impact words are placed in SCREEN space beside their anchor,
// clamped inside the frame, clear of the captions (y > 1540 of 1920), the watermark (top-left) and the overlays' boxes (PROMPT 108-194,
// BUBBLE 803-852), never over a face; >= 5 % of the frame height, 6-12 frames, a pop-in (squash 1 frame, overshoot, settle) + a pop-out;
// frame PAIRS at most (never a per-frame strobe). CUMULATIVE things only grow. No fx 900-935 except the nose notes (THE LOOP).
// THE FX:
//   HOOK   THE NOSE NOTES (noseNotes: inked music notes with a warm halo leaving his nostrils, drifting up-right on a wobble, growing, fading;
//          periodic = THE LOOP's landing: frame 935 flows into 0); the JAM (33-44: the live notes crumple + bunch against the peg, a tiny
//          "?" note); the peg's flight trail (21-32); SNAP! (32-40, screen-right of his head) + impact ticks; the "you!" twinkle + ticks at
//          the 3D fingertip (57-67); the flick trail (78-91) + the "tick" star where the peg clips back on the line (92-97).
//   TRY    the SQUEEZED NOTES pressing at his fingers (press 115-196: squashed flat, a slow squirm), the cheek STRETCH arcs (puff > 0.5,
//          outside the balloons, only grow), the pigeon's "pff" puff (185-192).
//   DIES   THE LAST NOTE (a little note with a face): squeezes out past his fingers (198-206), SPUTTERS (206-220: coughing puffs on frame
//          pairs, its flag drooping), WILTS + flops onto the deck (220-232: X eyes, "plip"); the exhale "PAH" breath puff (226-238).
//   HEAD   CLAMP! (365-374) + ticks; the door-bang ticks (400-440 pairs); the cheek stretch arcs + "eek" (462-484); the singer's choke stars +
//          "hrk!" (502-516); the shutters' dust poof + sun sparkle (542-552); the ON AIR "ding!" rays (546-553); the megaphone speech
//          squiggles out of the nostrils (587-610, pairs); the letters' exit POP puffs (each L.f1); SPLOT! (720-728); BONK! (758-766, 770-778)
//          + the swap puffs (fb .. fb + 5) + the dizzy STARS circling B and D (764-803).
//   PEAK   only a wet "sniff" squiggle beside his head (836-843; off his face). The FLASH at 803 is Hum.tsx's.
//   FOLLOW the sign's bounce ticks (859-865), the wink sparkle (882-889); then only the nose notes (906+).
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, SHOTS, NOTE_LIFE, homeAt, houseAt, coldAt, memeAt, endAt, turnAt, noseNotes, inHome, beanNose, HEAD, CORK_L, LETTERS, letterAt,
  SHUTTER_L, PROMPT, BUBBLE, HM_PAL, NOSTRIL_L, PEG_HOME_L, HOME, DECK_Y,
} from "./story";
import { headAt, mouthAt, pointTipAt } from "./cast";
import { giantPegAt, cheekAt, nostrilDoorsAt, PILE_FRONT, corkAt } from "./body";
import { pegSt, ONAIR_AT } from "./props";
import { SHUTTER_WIN } from "./sets_layout";
import { CamB, camB, ndc, fromNdc, visH } from "./fx_cam";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, HAND } from "./fx_draw";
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
// drawings (local)
// ======================================================================================================================
/** a MUSIC NOTE (512): kind 0 eighth, 1 beamed pair, 2 sixteenth, 3 quarter; dark ink with a warm halo; crumple 0..1 (the jam) */
const dMusic = (p: Pen, kind: number, crumple: number, ph: number, col = HM_PAL.note) => {
  const g = p.g;
  g.save(); g.translate(256, 256); g.rotate(-0.12 + 0.5 * crumple * (kind % 2 ? 1 : -1)); g.scale(1 + 0.35 * crumple, 1 - 0.45 * crumple); g.translate(-256, -256);
  const heads: P2[] = kind === 1 ? [[170, 380], [345, 340]] : [[220, 370]];
  const draw = (fill: string, halo: number) => {
    const w = halo;
    for (const [hx, hy] of heads) p.ell(hx, hy, 74 + w, 56 + w, fill, 0, 0, 360, -0.42);
    for (const [hx, hy] of heads) p.poly([[hx + 50 - w / 2, hy - 30], [hx + 50 - w / 2, 110 - (kind === 1 && hx > 300 ? -40 : 0) - w], [hx + 74 + w / 2, 110 - (kind === 1 && hx > 300 ? -40 : 0) - w], [hx + 74 + w / 2, hy - 18]], fill, 0);
    if (kind === 1) p.poly([[218 - w, 92 - w], [400 + w, 52 - w], [400 + w, 108 + w], [218 - w, 148 + w]], fill, 0);
    else if (kind !== 3) {
      const fl = (y0: number) => { const pts: P2[] = [[270 - w / 2, y0 - w]]; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([270 + 120 * u + 30 * Math.sin(u * Math.PI) + w * 0.7, y0 + 150 * u * u + 60 * u - w * (1 - u)]); } pts.push([270 - w / 2, y0 + 70 + w]); p.poly(pts, fill, 0); };
      fl(110); if (kind === 2) fl(190);
    }
  };
  draw(rgba("#fff4c8", 0.95), 22); draw(col, 0);
  for (const [hx, hy] of heads) p.ell(hx - 26, hy - 18, 18, 10, rgba(WHITE, 0.55), 0, 0, 360, -0.42);
  if (crumple > 0.2) for (let i = 0; i < 3; i++) p.stroke([[150 + i * 70, 220 + (ph ? 8 : -8)], [170 + i * 70, 250]], 10, rgba("#fff4c8", 0.9));
  g.restore();
};
/** THE LAST NOTE: a little note with a face (512): droop 0..1 (the flag + stem wilt), dead (X eyes), squash, ph */
const dLastNote = (p: Pen, droop: number, dead: number, squash: number, ph: number) => {
  const g = p.g;
  g.save(); g.translate(256, 400); g.scale(1 + 0.3 * squash, 1 - 0.3 * squash); g.translate(-256, -400);
  // stem (bends over) + flag (droops)
  const top: P2 = [290 + 150 * droop, 110 + 190 * droop * droop], mid: P2 = [300 + 30 * droop, 220];
  const stem: P2[] = [[296, 350], mid, top];
  p.stroke(stem, 46, "#fff4c8"); p.stroke(stem, 26, HM_PAL.note);
  local(p, top[0], top[1], 1.4 * droop, () => { const fl: P2[] = [[0, -8]]; for (let i = 0; i <= 8; i++) { const u = i / 8; fl.push([100 * u + 20 * Math.sin(u * Math.PI), 120 * u * u + 40 * u]); } fl.push([0, 50]); p.poly(fl, HM_PAL.note, 10); });
  p.ell(236, 380, 92, 70, "#fff4c8", 0, 0, 360, -0.35); p.ell(236, 380, 76, 56, HM_PAL.note, 0, 0, 360, -0.35);
  // the face
  for (const sd of [-1, 1]) {
    const ex = 236 + sd * 28, ey = 370;
    if (dead > 0.5) { p.stroke([[ex - 11, ey - 11], [ex + 11, ey + 11]], 7, WHITE); p.stroke([[ex + 11, ey - 11], [ex - 11, ey + 11]], 7, WHITE); }
    else { p.ell(ex, ey, 13, 15 - 6 * droop, WHITE, 0); p.dot(ex + 2, ey + 3 * droop, 6, INK); }
  }
  if (dead > 0.5) p.stroke([[220, 408], [234, 402], [248, 408]], 6, WHITE);
  else p.ell(236, 410, 10, 6 + (ph ? 3 : 0), "#ff8aa0", 0);
  g.restore();
};
/** impact TICKS (512): n inked dashes radiating over the arc [a0, a1] */
const dTicks = (p: Pen, n: number, a0: number, a1: number, v: number) => {
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * (i + 0.5)) / n, r0 = 120 + 50 * v, r1 = r0 + 90;
    const A: P2 = [256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], B: P2 = [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1];
    p.stroke([A, B], 26, INK); p.stroke([A, B], 12, "#fff27a");
  }
};
/** a motion TRAIL (512): 3 parallel streaks pointing along the screen angle `an` (rad, 0 = right), their heads at the centre */
const dTrail = (p: Pen, an: number, ph: number) => local(p, 256, 256, an, () => {
  for (let i = 0; i < 3; i++) { const y = (i - 1) * 42, x0 = -230 + (i === 1 ? 0 : 50) + (ph ? 10 : 0), x1 = -40 - Math.abs(i - 1) * 30; p.stroke([[x0, y], [x1, y]], 20, INK); p.stroke([[x0, y], [x1, y]], 9, WHITE); }
});
/** a soft breath / sputter PUFF (512) */
const dPuff = (p: Pen, v: number, seed: number) => alpha(p, 1 - v, () => {
  p.poly(puffPts(256, 256, 120 + 90 * v, 100 + 60 * v, 8, seed, 1.16), rgba("#ffffff", 0.95), 8);
  p.poly(puffPts(250, 262, 70 + 40 * v, 56 + 30 * v, 6, seed + 3, 1.2), "#eef2fa", 0);
});
/** stretch ARCS (512): 3 curved strain lines on one side (side +1 = right) */
const dStretch = (p: Pen, side: number, k: number) => alpha(p, k, () => {
  for (let i = 0; i < 3; i++) {
    const r = 120 + i * 50, pts: P2[] = [];
    for (let j = 0; j <= 10; j++) { const a = -0.6 + (1.2 * j) / 10; pts.push([256 + side * Math.cos(a) * r - side * 120, 256 + Math.sin(a) * r]); }
    p.stroke(pts, 18, INK); p.stroke(pts, 7, WHITE);
  }
});
/** dizzy STARS on an orbit (512): n stars round an ellipse, phase ang */
const dStars = (p: Pen, ang: number, n = 3) => {
  p.ell(256, 256, 200, 70, null, 0);
  for (let i = 0; i < n; i++) { const a = ang + (i / n) * TAU, x = 256 + Math.cos(a) * 190, y = 256 + Math.sin(a) * 64; p.poly(starPts(x, y, 46, 5, 0.45, a), "#fff27a", 8); }
};
/** speech SQUIGGLES (512): 3 wavy lines fanning out to the right, two drawings */
const dSquiggle = (p: Pen, ph: number) => {
  for (let i = 0; i < 3; i++) {
    const a = -0.35 + i * 0.35, pts: P2[] = [];
    for (let k = 0; k <= 16; k++) { const r = 60 + k * 11, w = 16 * Math.sin(k * 1.3 + (ph ? Math.PI : 0)); pts.push([256 + Math.cos(a) * r - Math.sin(a) * w - 150, 256 + Math.sin(a) * r + Math.cos(a) * w]); }
    p.stroke(pts, 18, INK); p.stroke(pts, 8, "#fff27a");
  }
};
/** sun RAYS (512) + a ding word */
const dRays = (p: Pen, v: number) => {
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.15, r0 = 140 + 40 * v, r1 = r0 + 80; p.stroke([[256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1]], 22, INK); p.stroke([[256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1]], 10, "#ffe27a"); }
};
const dHandWord = (p: Pen, w: string, ph: number, cols: [string, string] = ["#ffffff", "#ffe08a"]) => local(p, 256, 128, -0.08 + (ph ? 0.02 : 0), () => letter(p, w, 0, 0, 150, vgrad(p, -75, 75, cols), 26, 10, 480, HAND, 900));

// ======================================================================================================================
// placement
// ======================================================================================================================
const popK = (f: number, f0: number, f1: number) => { const k = f - f0, n = f1 - f0; return k <= 0 ? 0.62 : k === 1 ? 1.16 : k === 2 ? 0.95 : k >= n - 1 ? 0.78 : 1; };
/** screen boxes (1080 x 1920 px) fx must avoid: the watermark corner; the overlays while they are up */
const WM = { x1: 470, y0: 120, y1: 250 }, CAP_Y = 1540;
const ovBox = (f: number): [number, number, number, number] | null => {
  const k = 1080 / 1440;
  if (f >= PROMPT.f0 && f < PROMPT.f1) return PROMPT.box.map((v) => v * k) as [number, number, number, number];
  if (f >= BUBBLE.f0 - 2 && f < BUBBLE.f1) return BUBBLE.box.map((v) => v * k) as [number, number, number, number];
  return null;
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS);
  const s = SHOTS[id - 1], B0 = camB(id, Math.max(s.a, Math.min(s.b, f))), B: CamB = { ...B0, C: [cam.pos.x, cam.pos.y, cam.pos.z] };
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
      x = cl(x, wPx / 2 + 16, 1080 - wPx / 2 - 16); y = cl(y, hPx / 2 + 16, CAP_Y - hPx / 2);
      if (x - wPx / 2 < WM.x1 && y - hPx / 2 < WM.y1 && y + hPx / 2 > WM.y0) y = WM.y1 + hPx / 2;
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

  // ================= THE BALCONY: the nose NOTES (the hook + THE LOOP) =================
  if (id === 1 || id === 9) {
    const N0 = beanNose(id, t), tc = toC(N0), pegP = id === 1 ? pegSt(id, t).P : N0;
    for (const n of noseNotes(id, t)) {
      const u = n.age / NOTE_LIFE, a = Math.min(1, n.age / 4) * (1 - Math.max(0, (u - 0.7) / 0.3)) * (1 - sm((n.jam - 0.55) / 0.45));
      if (a <= 0.01) continue;
      const wob = 0.035 * Math.sin(n.age * 0.35 + n.k * 1.7);
      // HOOK FIX: big, readable notes climbing steeply up-right off his nostrils into the open sky (above the laundry line)
      let P = add(add(add(N0, mul(B.R, 0.07 + 0.5 * u + 0.4 * wob)), mul(B.U, 0.03 + 0.72 * u + wob)), mul(tc, 0.03));
      const jk = sm(n.jam / 0.6);
      if (jk > 0) P = add(mul(P, 1 - jk * 0.8), mul(add(add(pegP, mul(B.R, 0.06 + 0.03 * (n.k % 3))), mul(B.U, 0.02 * ((n.k % 3) - 1))), jk * 0.8));
      const sz = 0.23 * (0.36 + 0.64 * Math.min(1, u * 2.5)) * (1 - 0.45 * jk), kind = n.k % 4;
      card(`note|${kind}|${Math.round(a * 10)}|${Math.round(jk * 6)}|${jk > 0 ? ph : 0}`, (p) => alpha(p, a, () => dMusic(p, kind, jk, ph)), P, sz, sz);
    }
    if (id === 1 && f >= 35 && f < 46) {
      const k = sm((f - 35) / 3) * (1 - sm((f - 42) / 4)), Pq = add(add(beanNose(id, t), mul(B.R, 0.16)), mul(B.U, 0.14));
      card(`jamQ|${Math.round(k * 6)}|${ph}`, (p) => alpha(p, k, () => local(p, 256, 270, ph ? 0.12 : -0.08, () => letter(p, "?", 0, 0, 300, vgrad(p, -150, 150, ["#ffffff", "#ffe08a"]), 40, 14))), Pq, 0.07, 0.07);
    }
  }
  // ================= THE BALCONY: hook / try / dies =================
  if (inHome(id)) {
    const H = homeAt(id, t), nose = beanNose(id, t), [nx, ny, nd] = scr(nose);
    // the peg's flight trail (21-32) + the flick back (79-91)
    if ((f >= 21 && f < 32) || (f >= 79 && f < 91)) {
      const P0 = pegSt(id, t).P, P1 = pegSt(id, t - 2 / FPS).P, [x0, y0, d0] = scr(P0), [x1, y1] = scr(P1), an = Math.atan2(y0 - y1, x0 - x1);
      if (Math.hypot(x0 - x1, y0 - y1) > 6) atScr(`trail|${Math.round(an * 20)}|${ph}`, (p) => dTrail(p, an, ph), x0, y0, d0 + 0.05, 0.1, 1, { clamp: false });
    }
    // SNAP! (screen-right of his head, up) + ticks at the nose
    word("snap", "SNAP!", ["#fff27a", "#ffb02a"], ["#ffffff", "#ffd23a", "#e0242a"], nx + 330, ny - 330, nd - 0.3, 32, 40, 0.11);
    if (f >= 32 && f < 37) atScr(`snapTick|${f}`, (p) => dTicks(p, 3, -1.5, 0.3, (f - 32) / 5), nx + 40, ny - 20, nd - 0.15, 0.13, 1, { clamp: false });
    // the "you!" twinkle + ticks at the 3D fingertip (57-67)
    if (f >= 57 && f < 70) {
      const tip = pointTipAt(id, t);
      if (tip) {
        const [x, y, d] = scr(tip);
        atScr(`you|${f}`, (p) => dTwinkle(p), x - 30, y - 10, d - 0.1, 0.1 * popK(f, 57, 70), 1, { cw: 256, ch: 256, clamp: false });
        if (f < 70) atScr(`youTick|${f}`, (p) => dTicks(p, 5, -2.9, -0.2, Math.min(1, (f - 57) / 6)), x, y, d - 0.08, 0.2, 1, { clamp: false });
      }
    }
    // the peg clips back onto the line (92): a tick star
    if (f >= 92 && f < 98) { const [x, y, d] = scr(at(HOME, ...PEG_HOME_L)); atScr(`clip|${f}`, (p) => dTwinkle(p, "#ffffff"), x + 40, y - 40, d - 0.1, 0.06 * popK(f, 92, 98), 1, { cw: 256, ch: 256 }); }
    // the SQUEEZED NOTES at his pinching fingers (press: slow squirm, never a strobe)
    if (H.press > 0.01 && f < 198) {
      for (let i = 0; i < 2; i++) {
        const sd = i ? 1 : -1, sq = Math.sin(((f - 115) / 40) * TAU + i * 2.1), P = add(add(add(nose, mul(B.R, sd * 0.085)), mul(B.U, 0.035 + 0.006 * sq)), mul(toC(nose), 0.14));
        const k = H.press;
        card(`sqz${i}|${Math.round(sq * 4)}|${Math.round(k * 6)}`, (p) => alpha(p, k, () => local(p, 256, 256, sd * (0.5 + 0.08 * sq), () => dMusic(p, i ? 2 : 0, 0.75 + 0.1 * sq, 0), 1, 1)), P, 0.055, 0.055);
      }
    }
    // the cheek STRETCH arcs (puff > 0.5, grow only while puffing; gone on the exhale)
    if (f >= 150 && f < 228) {
      const k = sm((H.puff - 0.5) / 0.4), hd = headAt(id, t);
      for (const sd of [-1, 1]) card(`stretch${sd}|${Math.round(k * 8)}`, (p) => dStretch(p, sd, k), add(add(hd, mul(B.R, sd * 0.33)), add(mul(B.U, -0.07), mul(toC(hd), 0.1))), 0.16, 0.16);
    }
    // the pigeon's "pff" (185-192)
    if (f >= 185 && f < 192) { const [x, y, d] = scr(headAt(id, t, "pigeon")); atScr(`pff|${f}`, (p) => dPuff(p, (f - 185) / 7, 3), x + 90, y - 10, d - 0.1, 0.1, 1, { soft: true }); }
    // THE LAST NOTE: squeeze out (198-206), sputter (206-220), wilt + flop to the deck (220-232), lying there (232-251)
    if (f >= 198) {
      // (QA A5) BIG + in clear view: it squeezes out past his fingers, rises into the clear sky above his head (the prompt slate is gone at
      // 194), sputters there, then dies and flops onto the TOP OF HIS HEAD ("plip"), in frame until the push carries it out the top
      const tc = toC(nose), out0 = add(add(nose, mul(B.R, 0.07)), mul(tc, 0.16)), hover = add(add(add(nose, mul(B.R, 0.17)), mul(B.U, 0.5)), mul(tc, 0.12));
      const land: V3 = add(add([nose[0], nose[1] + 0.43, nose[2]], mul(B.R, 0.06)), mul(tc, 0.08));
      let P: V3, droop = 0, dead = 0, sq = 0, k = 1;
      if (f < 206) { const u = sm((f - 198) / 8); P = add(out0, add(mul(B.R, 0.08 * u), mul(B.U, 0.06 * u))); k = 0.45 + 0.4 * u; sq = 0.6 * (1 - u); }
      else if (f < 220) {
        const u = sm((f - 206) / 7), w = (f - 206) / 14, base = add(out0, add(mul(B.R, 0.08), mul(B.U, 0.06)));
        P = add(add(mul(base, 1 - u), mul(hover, u)), mul(B.U, 0.025 * Math.sin(w * 9))); k = 0.85 + 0.15 * u; droop = 0.45 * w; sq = ph ? 0.18 : 0;
      } else {
        const u = sm((f - 220) / 12);
        P = [lerpN(hover[0], land[0], u), lerpN(hover[1], land[1], u * u), lerpN(hover[2], land[2], u)]; droop = 0.45 + 0.55 * u; dead = f >= 226 ? 1 : 0; sq = f >= 232 && f < 235 ? 0.5 : 0;
      }
      const sz = 0.3 * k;
      card(`last|${Math.round(droop * 10)}|${dead}|${Math.round(sq * 10)}|${ph}`, (p) => dLastNote(p, droop, dead, sq, ph), P, sz, sz);
      // the sputter coughs (pairs)
      if (f >= 206 && f < 220 && ph) card(`cough|${f}`, (p) => dPuff(p, ((f - 206) % 4) / 4, f), add(add(P, mul(B.R, 0.1)), mul(B.U, 0.08)), 0.09, 0.09, { soft: true });
      if (f >= 232 && f < 239) { const [x, y, d] = scr(P); atScr(`plip|${f}`, (p) => dHandWord(p, "plip", ph), x + 140, y - 70, d - 0.1, 0.06 * popK(f, 232, 239), 2, { cw: 512, ch: 256 }); }
    }
    // the exhale "PAH" breath puff (226-238): out of his mouth, drifting screen-right, off his face
    if (f >= 226 && f < 239) { const m = mouthAt(id, t), u = (f - 226) / 13; card(`pah|${f}`, (p) => dPuff(p, u, 7), add(add(m, mul(B.R, 0.14 + 0.12 * u)), add(mul(B.U, -0.02), mul(toC(m), 0.12))), 0.14 + 0.08 * u, 0.12 + 0.06 * u, { soft: true }); }
  }
  // ================= THE HEAD HOUSE =================
  if (id === 4) {
    const Hh = houseAt(id, t);
    // CLAMP! beside the giant peg (up-right, off the studio window) + ticks
    if (f >= 365 && f < 375) {
      const [x, y, d] = scr(giantPegAt(id, t).tip);
      word("clamp", "CLAMP!", ["#fff27a", "#ffb02a"], ["#ffffff", "#ffd23a", "#e0242a"], x + 170, y - 300, Math.min(d - 0.5, 6), 365, 375, 0.12);
      if (f < 370) atScr(`clampTick|${f}`, (p) => dTicks(p, 5, -2.6, 0.6, (f - 365) / 5), x, y, Math.min(d - 0.3, 6), 0.16, 1, { clamp: false });
    }
    // the door-bang ticks (pairs)
    if (Hh.bang) { const P = nostrilDoorsAt(id, t).c[0], Q: V3 = [(P[0] + PILE_FRONT[0]) / 2 + 0.12, P[1] + 0.12, P[2] + 0.5]; card(`bang|${ph}`, (p) => dTicks(p, 4, -1.4 + (ph ? 0.2 : 0), 1.2, ph ? 0.3 : 0), Q, 0.34); }
    // the cheek stretch arcs (462-484) + "eek" (476-484)
    if (f >= 462 && f < 486) {
      const ck = cheekAt(id, t), k = sm((f - 462) / 8) * (1 - sm((f - 480) / 6));
      card(`cheekArc|${Math.round(k * 8)}`, (p) => dStretch(p, -1, k), [ck.c[0] - ck.r * 0.9, ck.c[1], ck.c[2] + ck.r + 0.1], 0.4, 0.4);
      if (f >= 476) { const [x, y, d] = scr([ck.c[0] + ck.r * 0.55, ck.c[1] + 0.41, ck.c[2] + ck.r]); atScr(`eek|${f}`, (p) => dHandWord(p, "eek!", ph), x + 60, y - 60, Math.min(d - 0.3, 6), 0.1 * popK(f, 476, 486), 2, { cw: 512, ch: 256 }); } // (QA-B B2) on the balloon's top-right rim, >= 5 %
    }
    // the singer's choke: stars + "hrk!" (up-right of his head)
    if (f >= 500 && f < 517) {
      const [x, y, d] = scr(headAt(id, t, "singer"));
      atScr(`chokeStars|${Math.floor(f / 2)}`, (p) => dStars(p, f * 0.5, 3), x, y - 90, d - 0.2, 0.09, 2, { clamp: false });
      // (QA-B B1) his last note, CRUSHED flat + wilting in front of his mouth (500-516)
      { const u = sm((f - 502) / 12), hs = headAt(id, t, "singer"); card(`crush|${Math.round(u * 8)}|${ph}`, (p) => dLastNote(p, 0.3 + 0.6 * u, 0, 0.75, ph), [hs[0] + 0.22, hs[1] - 0.04 - 0.06 * u, hs[2] + 0.45], 0.3, 0.3); }
      if (f >= 504) atScr(`hrk|${f >= 506 ? 1 : 0}|${ph}`, (p) => dHandWord(p, "hrk!", ph, ["#ffffff", "#ffb0a0"]), x + 190, y - 150, d - 0.2, 0.1 * popK(f, 504, 517), 2, { cw: 512, ch: 256 }); // (QA-B B1) >= 5 %
    }
  }
  if (id === 5) {
    const Tn = turnAt(id, t);
    // the shutters' dust poof + a sun sparkle (542-552)
    if (f >= 542 && f < 552) SHUTTER_WIN.forEach((w, i) => { const S = at(HEAD, w.x, w.y0 + w.h * 0.5, -1.02); card(`shutDust${i}|${f}`, (p) => dPoof(p, (f - 542) / 10, 5 + i), S, 0.36, 0.36); }); // (QA-B A4) the poof AT the shutters
    void SHUTTER_L;
    // the ON AIR "ding!" rays (546-553)
    if (f >= 545 && f < 554 && Tn.onAir > 0.1) {
      // (QA-B B15) the rays sit OUTSIDE the sign box (a ring bigger than the sign), the word in clear space to its right
      const [x, y, d] = scr(ONAIR_AT), [xr] = scr([ONAIR_AT[0] + 0.25, ONAIR_AT[1], ONAIR_AT[2]]), half = Math.abs(xr - x);
      atScr(`airRays|${f}`, (p) => dRays(p, (f - 545) / 9), x, y, d - 0.05, Math.max(0.16, (half * 2.6) / 1920), 1, { clamp: false });
      atScr(`ding|${f}`, (p) => dHandWord(p, "ding!", ph, ["#fffbd0", "#ffc830"]), x - half - 60, y - 150, Math.min(d - 0.1, 1.2), 0.08 * popK(f, 545, 554), 2, { cw: 512, ch: 256 });
    }
  }
  if (id === 6 || id === 7) {
    const Cd = coldAt(id, t);
    // the megaphone squiggles out of the nostrils (pairs)
    if (Cd.speak > 0.2) { const N = at(HEAD, NOSTRIL_L[0] + 0.55, NOSTRIL_L[1] - 0.05, NOSTRIL_L[2] + 0.75); card(`squig|${ph}`, (p) => alpha(p, Cd.speak, () => dSquiggle(p, ph)), N, 0.95); } // (QA-B B5) big, in front of the shell
    // the letters' exit POP puffs + THE BONKS
    LETTERS.forEach((L, i) => {
      const Ls = letterAt(id, t, i);
      if (!Ls.on) return;
      if (L.to === "nose") { if (f >= L.f1 - 3 && f < L.f1 + 5) card(`npop${i}|${f}`, (p) => dPoof(p, (f - L.f1 + 3) / 8, 3 + i), at(HEAD, NOSTRIL_L[0] + 0.15, NOSTRIL_L[1] - 0.1, 0.25), 0.55, 0.55); } // (QA-B A1) the burst AT the nostril doors
      else if (L.to === "mouth" && f >= L.f1 && f < L.f1 + 6) card(`lpop${i}|${f}`, (p) => dPoof(p, (f - L.f1) / 6, 3 + i), at(HEAD, 1.6, 2.42, 0.35), 0.4, 0.4);
      if (L.fb !== undefined) {
        // the swap puff (hides the M -> B / N -> D glyph change)
        if (f >= L.fb && f < L.fb + 6) card(`swap${i}|${f}`, (p) => dPoof(p, (f - L.fb!) / 6, 9 + i), [Ls.P[0], Ls.P[1], Ls.P[2] + 0.3], 0.55, 0.55);
        // dizzy stars over B / D after their exit
        if (f >= L.f1 - 2 && f < 803) { const top: V3 = [Ls.P[0], Ls.P[1] + 0.32, Ls.P[2] + 0.15]; card(`dizzy${i}|${Math.floor(f / 2)}`, (p) => dStars(p, f * 0.4 + i, 3), top, 0.42, 0.21, { cw: 512, ch: 512 }); }
      }
    });
    if (id === 7) {
      const ck = corkAt(id, t), [x, y, d] = scr(ck.c);
      word("splot", "SPLOT!", ["#c8f070", "#7ac83a"], ["#ffffff", "#c8f070", "#3a7a1a"], x + 200, y - 300, Math.min(d - 0.5, 6), 720, 728, 0.11);
      const C0 = at(HEAD, CORK_L[0], CORK_L[1], CORK_L[2]), [cx, cy, cd] = scr(C0);
      word("bonk1", "BONK!", ["#fff27a", "#ffb02a"], ["#ffffff", "#ffd23a", "#e0242a"], cx + 220, cy - 330, Math.min(cd - 0.5, 6), 758, 766, 0.11);
      word("bonk2", "BONK!", ["#fff27a", "#ffb02a"], ["#ffffff", "#ffd23a", "#e0242a"], cx + 220, cy - 330, Math.min(cd - 0.5, 6), 770, 778, 0.11);
      if ((f >= 758 && f < 762) || (f >= 770 && f < 774)) { const f0 = f >= 770 ? 770 : 758; atScr(`bonkTick|${f}`, (p) => dTicks(p, 5, -3.0, -0.2, (f - f0) / 4), cx - 60, cy, Math.min(cd - 0.3, 6), 0.14, 1, { clamp: false }); }
    }
  }
  // ================= THE PEAK: only the wet "sniff" squiggle (off his face) =================
  if (id === 8) {
    const M = memeAt(id, t);
    if (f >= 836 && f < 844 && M.sniff > 0.02) {
      const [x, y, d] = scr(headAt(id, t));
      atScr(`sniff|${f}`, (p) => dHandWord(p, "sniff", ph, ["#ffffff", "#bfe8ff"]), 210, 300, Math.min(d - 0.2, 1.0), 0.1 * popK(f, 836, 844), 2, { cw: 512, ch: 256 }); // (QA-B B10) outside his head outline (frame left), >= 5 %
    }
  }
  // ================= FOLLOW (no fx after 900 except the notes) =================
  if (id === 9 && f < 900) {
    const E = endAt(id, t), hd = headAt(id, t), [x, y, d] = scr(hd);
    if (f >= 859 && f < 866) atScr(`signTick|${f}`, (p) => dTicks(p, 4, -2.4, -0.6, (f - 859) / 7), x + 420, y - 470, d - 0.2, 0.12, 1, { clamp: false }); // (QA-B C4) above the pill, clear of FOLLOW
    if (f >= 882 && f < 890 && E.wink > 0.05) atScr(`wink|${f}`, (p) => dTwinkle(p), x + 215, y - 150, d - 0.2, 0.06 * popK(f, 882, 890), 1, { cw: 256, ch: 256, clamp: false });
  }
  void glow; void rnd; void Math; void HM_PAL;
  return out;
};
const lerpN = (a: number, b: number, u: number) => a + (b - a) * u;
