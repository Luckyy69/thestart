// OWNER: props/fx agent. Every EFFECT card (unlit Canvas2D cards, camera-facing): (shot 1) creak squiggles in the
// windup, the CRACK! burst, the readers' "!" marks, the librarian's "SHHH!", the CUTAWAY thought panel (a cartoon bone
// SNAPS, then a red X STAMP squashes on), the MAGNIFIER lens over his knuckles + the hi-res tiny baby bubble in it (the
// DIVE target: it opens its eyes on "born"); (shot 2) the duck's skid streaks + "squee!", the DROP! arrow by the gauge,
// the lifeguard's falling whistle + "tink!", the birth SHIMMER + glow + sparkles + "bloop"; (shot 3) the giant POP!,
// bubble rings, flying books + pages (two-drawing buzz); (shot 4) banner confetti + twinkles, the timer's "tick"s,
// "Zzz" + the snore bubble; (shot 5) "TSK TSK!", the self-crack "crk!", the left hand's happy "pop!"s, the torn calendar
// pages (montage), the right hand's sulk cloud, the green CHECK stamps on the films, the fist-bump spark; (shot 6)
// confetti showers, the trophy glint, BEAN's tag "POP!". world.ts appends fxAt() to the cast's fx list. Drawings:
// fx_draw.ts.
// RULES: no pops (every card scales or fades in/out with env / spring), pure functions of (id, t) (seeded; drawing
// variants on frame PAIRS: a two-drawing buzz, never a strobe), every effect is GONE (faded / shrunk / off frame)
// before its shot's outgoing cut or dissolve, cards stay >= 0.6 m off the lens (except the magnifier lens: the DIVE
// flies into it on purpose).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, STAGE, BEAT, FPS, W, SHOTS, camAt, clamp01, smooth, hookAt, jointAt, refillAt, studyAt, stageAt, yearAt, LEFT_POPS } from "./story";
import { BUBBLE_AT, bubbleR } from "./joint";
import { headAt, handAt, KNUCKLE_AT, LEFT_HAND, READERS, LIBRARIAN_AT } from "./cast";
import { FILMS, GAUGE_AT, CAL_AT, CAL_SIZE, CASE_AT, CASE_SIZE, BANNER_J, DIAL_AT, DIAL_R, duckAt, trophyAt } from "./props";
import * as D from "./fx_draw";

const T = (f: number) => f / FPS;
const q = (v: number, n = 120) => Math.round(v * n) / n;
/** in/out envelope with a little overshoot on the way in (0 outside [t0, t1 + dout]) */
const env = (t: number, t0: number, t1: number, din = 0.15, dout = 0.2) => {
  if (t < t0 || t > t1 + dout) return 0;
  const u = clamp01((t - t0) / din);
  return Math.max(0, smooth(u) * (1 + 0.22 * Math.sin(u * Math.PI)) * (1 - smooth((t - t1) / dout)));
};
/** underdamped spring 0 -> 1 (s = seconds since the trigger) */
const spring = (s: number, w = 16, d = 6) => (s <= 0 ? 0 : 1 - Math.exp(-d * s) * Math.cos(w * s));
/** a rubber-stamp squash: big -> slightly small -> 1 (s seconds after the hit) */
const stamp = (s: number) => (s < 0 ? 0 : 1 + 0.55 * Math.exp(-14 * s) * Math.cos(18 * s));
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const pair = (t: number) => Math.floor(Math.round(t * FPS) / 2); // a new drawing every 2 frames (buzz, not strobe)

// ---------------- view (the shot's camera at this frame) ----------------
type View = { pos: THREE.Vector3; fwd: THREE.Vector3; right: THREE.Vector3; up: THREE.Vector3; th: number };
let VIEW: View = { pos: new THREE.Vector3(), fwd: new THREE.Vector3(0, 0, -1), right: new THREE.Vector3(1, 0, 0), up: new THREE.Vector3(0, 1, 0), th: 0.4 };
const setView = (id: number, t: number, cam: CamInfo) => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, Math.round(t * FPS))));
  const fwd = new THREE.Vector3(c.look[0] - cam.pos.x, c.look[1] - cam.pos.y, c.look[2] - cam.pos.z).normalize();
  const right = cam.right.clone().normalize(), up = new THREE.Vector3().crossVectors(right, fwd).normalize();
  VIEW = { pos: cam.pos.clone(), fwd, right, up, th: Math.tan(THREE.MathUtils.degToRad(c.fov / 2)) };
};
const v3 = (v: THREE.Vector3): V3 => [v.x, v.y, v.z];
/** a world point at screen fraction (sx 0 = left .. 1 = right, sy 0 = top .. 1 = bottom), depth d along the view */
const scr = (sx: number, sy: number, d: number): V3 => {
  const hy = VIEW.th * d, hx = hy * (9 / 16);
  return v3(VIEW.pos.clone().addScaledVector(VIEW.fwd, d).addScaledVector(VIEW.right, (sx * 2 - 1) * hx).addScaledVector(VIEW.up, (1 - sy * 2) * hy));
};
/** the frame width (m) at depth d */
const fw = (d: number) => 2 * Math.max(0.05, d) * VIEW.th * (9 / 16);
const depthOf = (P: V3) => new THREE.Vector3(...P).sub(VIEW.pos).dot(VIEW.fwd);
/** P moved along its view ray to depth d (same screen position, clear of the walls behind it) */
const toward = (P: V3, d: number): V3 => {
  const v = new THREE.Vector3(...P).sub(VIEW.pos), z = v.dot(VIEW.fwd);
  return z > 0.05 ? v3(VIEW.pos.clone().addScaledVector(v, d / z)) : P;
};
/** P pulled k metres toward the lens (never closer than ~0.65 m) */
const pull = (P: V3, k: number): V3 => {
  const v = new THREE.Vector3(...P).sub(VIEW.pos), l = v.length(), nl = Math.max(Math.min(l, 0.65), l - k);
  return v3(VIEW.pos.clone().addScaledVector(v, nl / Math.max(1e-6, l)));
};
/** offset P in screen axes (metres) */
const sh = (P: V3, x: number, y: number): V3 => v3(new THREE.Vector3(...P).addScaledVector(VIEW.right, x).addScaledVector(VIEW.up, y));
/** keep a card (centre P, w x h) inside the frame, clear of the edges, the watermark row and the captions band */
const fit = (P: V3, w: number, h: number): V3 => {
  const v = new THREE.Vector3(...P).sub(VIEW.pos), z = v.dot(VIEW.fwd);
  if (z < 0.3) return P;
  const hy = VIEW.th * z, hx = hy * (9 / 16), x = v.dot(VIEW.right), y = v.dot(VIEW.up);
  const mx = hx * 0.94 - w / 2, top = hy * 0.76 - h / 2, bot = -hy * 0.12 + h / 2;
  const nx = mx > 0 ? Math.max(-mx, Math.min(mx, x)) : 0, ny = top > bot ? Math.max(bot, Math.min(top, y)) : y;
  // the further off frame the true spot is (the camera moved on), the less we pull it in: continuous, never a jump
  const k = (1 - smooth((Math.abs(x) - hx * 0.8) / (hx * 0.2 + w))) * (1 - smooth((Math.abs(y) - hy * 0.8) / (hy * 0.2 + h)));
  return sh(P, (nx - x) * k, (ny - y) * k);
};
/** the screen-space direction (rad, card rotation) of a world velocity */
const scrAngle = (v: V3) => { const V = new THREE.Vector3(...v); return Math.atan2(V.dot(VIEW.up), V.dot(VIEW.right)); };

// ---------------- emit ----------------
let OUT: FxPlace[] = [];
const card = (key: string, cw: number, ch: number, draw: (p: Pen) => void, P: V3, w: number, h: number, o: { rot?: number; soft?: boolean; near?: boolean } = {}) => {
  if (Math.abs(w) < 0.004 || Math.abs(h) < 0.004) return;
  if (!o.near && new THREE.Vector3(...P).distanceTo(VIEW.pos) < 0.6) return; // never a card in the lens
  OUT.push({ key, cw, ch, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft });
};
const SPARK_COLS = ["#fff6a8", "#ffffff", "#9af0ff"];
const spark = (col: string, P: V3, s: number, rot: number, near = false) => card(`kfx|spark|${col}`, 256, 256, (p) => D.fxSpark(p, col), P, s, s, { rot, near });
/** twinkles round C (screen axes), living over [t0, t1] */
const twinkles = (t: number, t0: number, t1: number, C: V3, spread: number, n: number, seed: number, size: number, cols = SPARK_COLS, near = false) => {
  const g = env(t, t0, t1, 0.12, 0.2);
  if (g < 0.02) return;
  for (let j = 0; j < n; j++) {
    const ph = ((t - t0) * 1.6 + D.rnd(seed, j)) % 1, s = size * g * Math.pow(Math.sin(Math.PI * ph), 2) * (0.7 + 0.6 * D.rnd(seed, j + 20));
    spark(cols[j % cols.length], sh(C, (D.rnd(seed, j + 40) - 0.5) * 2 * spread, (D.rnd(seed, j + 60) - 0.5) * 1.6 * spread), s, t * 0.8 + j, near);
  }
};
const CONF_COLS = ["#ff5a7a", "#ffd23a", "#5ad0ff", "#7ae07a", "#c08aff", "#ffffff"];
/** a confetti shower: n bits released over [t0, t0 + release] from round C (world box half sizes bx, bz), popping up
 *  a little then fluttering down, landing at floorY (they stay there, small: never pop). life: seconds before they
 *  shrink away (0 = never) */
const confetti = (t: number, t0: number, C: V3, bx: number, bz: number, n: number, seed: number, floorY: number, size: number, life = 0, release = 0.3) => {
  for (let j = 0; j < n; j++) {
    const s = t - t0 - release * D.rnd(seed, j);
    if (s <= 0) continue;
    const vx = (D.rnd(seed, j + 100) - 0.5) * 0.6, vy0 = 0.6 + 0.8 * D.rnd(seed, j + 200), fall = 0.55 + 0.25 * D.rnd(seed, j + 300);
    const y = C[1] + vy0 * 0.3 * (1 - Math.exp(-s / 0.3)) - fall * Math.max(0, s - 0.15) + 0.03 * Math.sin(s * 7 + j);
    const k = smooth(s / 0.12) * (life > 0 ? 1 - smooth((s - life) / 0.3) : 1);
    if (k < 0.02) continue;
    const P: V3 = [C[0] + (D.rnd(seed, j + 400) - 0.5) * 2 * bx + vx * s + 0.05 * Math.sin(s * 4 + j * 2), Math.max(floorY, y), C[2] + (D.rnd(seed, j + 500) - 0.5) * 2 * bz];
    const shape = j % 3, col = CONF_COLS[j % CONF_COLS.length], landed = y <= floorY;
    card(`kfx|conf|${col}|${shape}`, 64, 64, (p) => D.fxConfetti(p, col, shape), P, size * k, size * k * (landed ? 0.5 : 0.6 + 0.4 * Math.abs(Math.sin(s * 9 + j))), { rot: landed ? j : s * (3 + 3 * D.rnd(seed, j + 600)) + j });
  }
};

// ======================================================================================================== shot 1
const hookFx = (t: number) => {
  const h = hookAt(1, t), K = KNUCKLE_AT, dK = depthOf(K);
  // windup: creak squiggles either side of the stretching knuckles (gone before the CRACK)
  const ck = env(t, T(BEAT.windup + 2), T(BEAT.crack1 - 4), 0.1, 0.1);
  if (ck > 0.02) for (const sd of [-1, 1]) {
    const v = (pair(t) + (sd > 0 ? 1 : 0)) % 2, P = toward(sh(K, sd * 0.2, 0.08), dK - 0.15);
    card(`kfx|creak|${v}`, 256, 256, (p) => D.fxCreak(p, v), P, sd * 0.16 * ck, 0.16 * ck, { rot: sd * 0.3 });
  }
  // the CRACK! (24): springs in on the hit, holds, shrinks out
  const s0 = t - T(BEAT.crack1);
  const bk = env(t, T(BEAT.crack1) - 0.05, T(BEAT.crack1) + 0.4, 0.04, 0.2) * (s0 > -0.04 ? Math.min(1.12, spring(s0 + 0.08, 22, 7)) : 0);
  if (bk > 0.02) {
    // beside his head (screen right, clear of his face): the face is the gag
    const d = dK - 0.2, w = Math.min(0.62, fw(d) * 0.36), P = fit(toward(sh(K, 0.52, 0.26), d), w, w);
    card("kfx|lines|crack", 512, 512, (p) => D.fxLines(p, 3), toward(P, d + 0.05), w * 1.5 * bk, w * 1.5 * bk, { rot: 0.2 });
    card("kfx|crack", 512, 512, (p) => D.fxImpact(p, "#ffe14a", "#fff8c8", "CRACK!", "#ff3a4a", 2, 104), P, w * bk, w * bk, { rot: -0.1 + 0.05 * Math.sin(t * 30) });
  }
  // the readers' "!" marks (heads snap up)
  const ek = env(t, T(BEAT.crack1) + 0.05, W.isnt + 0.45, 0.1, 0.2) * Math.min(1.1, spring(s0 - 0.04, 20, 7));
  if (ek > 0.02) READERS.forEach((r, i) => {
    const P = add(r, [i ? 0.12 : -0.12, 1.2, 0.05]), v = (pair(t) + i) % 2;
    card(`kfx|bang|${v}`, 256, 384, (p) => D.fxBang(p, v), P, 0.13 * ek, 0.195 * ek, { rot: i ? 0.15 : -0.15 });
  });
  // the librarian's "SHHH!" (30)
  const sk = env(t, T(BEAT.crack1) + 0.18, T(BEAT.crack1) + 1.05, 0.12, 0.25);
  if (sk > 0.02) {
    const L = add(LIBRARIAN_AT, [0.45, 1.55, 0.1]), w = 0.85, P = fit(L, w, w / 2), ph = q((t * 5) % 6.283, 4);
    card(`kfx|shh|${ph}`, 768, 384, (p) => D.fxShh(p, ph), P, w * sk, w * 0.5 * sk, { rot: 0.05 });
  }
  // the CUTAWAY thought panel (36 -> ~80): springs open up-right of BEAN, the bone snaps (57), the X stamps (67)
  if (h.panel > 0.005) {
    const open = Math.min(1.06, spring(t - T(BEAT.panel), 15, 7)), close = smooth((t - (W.its - 0.15)) / 0.25), k = open * (1 - close);
    const w = 0.7, B = headAt(1, t), P = fit(add(B, [0.52, 0.63, 0.16]), w, w); // (qa1) smaller + 0.08 up: its bottom edge cut BEAN's hair/brow (44-66; fit() clamps the top)
    const sn = q(h.snap, 6), xs = t >= T(BEAT.xmark) - 0.02 ? q(stamp(t - T(BEAT.xmark) + 0.02), 20) : 0;
    if (k > 0.01) card(`kfx|panel|${sn}|${xs}`, 1024, 1024, (p) => D.fxPanel(p, sn, xs), P, w * k, w * k, { rot: 0.02 });
  }
  // the MAGNIFIER lens (81) over his knuckles: the DIVE flies into it (the camera ends 0.45 m off at fov 10: allowed)
  if (h.lens > 0.005) {
    const k = Math.min(1.08, spring(t - T(BEAT.lens) + 0.01, 14, 6)), born = h.born > 0.5 ? 1 : 0;
    card("kfx|lens", 1024, 1024, D.fxLens, toward(K, dK - 0.05), 0.4 * k, 0.4 * k, { near: true });
    // the tiny baby bubble (hi-res: it fills the frame at the end of the dive); eyes open on "born" (106)
    const bob = 1 + 0.03 * Math.sin(t * 5);
    card(`kfx|baby|${born}`, 1024, 1024, (p) => D.fxBaby(p, born), toward(K, dK - 0.052), 0.085 * k * bob, 0.085 * k * bob, { near: true });
    twinkles(t, W.born - 0.05, W.born + 0.25, toward(sh(K, 0.03, 0.04), dK - 0.06), 0.035, 3, 7, 0.022, SPARK_COLS, true);
  }
};

// ======================================================================================================== shot 2
const spaFx = (t: number) => {
  const j = jointAt(2, t), f = t * FPS;
  // the duck SKIDS (164): white skid streaks trailing it + a "squee!"
  if (j.slip > 0.03 && j.slip < 0.97) {
    const P = duckAt(2, t), P2 = duckAt(2, t + 0.03), vel: V3 = [P2[0] - P[0], P2[1] - P[1], P2[2] - P[2]], a = scrAngle(vel);
    const k = Math.sin(Math.PI * j.slip) ** 0.5, w = 0.5 * k, v = pair(t) % 2;
    const C = sh(add(P, [0, 0.14, 0]), -Math.cos(a) * w * 0.42, -Math.sin(a) * w * 0.42);
    card(`kfx|skid|${v}`, 512, 256, (p) => D.fxSkid(p, v), pull(C, 0.1), w, w * 0.5, { rot: a });
  }
  const qk = env(t, W.slippery - 0.05, W.slippery + 0.45, 0.1, 0.2);
  if (qk > 0.02) {
    const P = duckAt(2, t), ph = pair(t) % 2;
    card(`kfx|squee|${ph}`, 512, 256, (p) => D.fxWord(p, "squee!", ["#ffffff", "#ffd23a"], ph * 1.3, 130), fit(pull(add(P, [0.1, 0.55, 0]), 0.2), 0.5, 0.25), 0.5 * qk, 0.25 * qk, { rot: 0.12 });
  }
  // the pressure DROP! arrow beside the gauge (266 -> 283)
  const dk = env(t, T(BEAT.drop) - 0.06, W.fast + 0.35, 0.1, 0.25);
  if (dk > 0.02) {
    const d = depthOf(GAUGE_AT) - 0.1, w = 0.28, g = j.gauge, ph = pair(t) % 2;
    const P = fit(toward(sh(GAUGE_AT, 0.52, 0.12 - 0.28 * g), d), w, w * 1.5);
    card(`kfx|drop|${ph}`, 512, 768, (p) => D.fxDrop(p, ph), P, w * dk, w * 1.5 * dk, { rot: 0.04 * Math.sin(t * 22) });
  }
  // the lifeguard's WHISTLE falls out of his gaping mouth (so: 276), bounces on his belly on its cord, dangles; "tink!"
  const sw = t - (W.so - 0.05);
  if (sw > 0) {
    const H = headAt(2, t, "lifeguard"), mouth = add(H, [0.02, -0.08, 0.12]), tf = 0.26;
    const drop = sw < tf ? 0.33 * (sw / tf) ** 2 : 0.33 - 0.07 * Math.abs(Math.sin((sw - tf) * 12)) * Math.exp(-(sw - tf) * 5);
    const fade = 1 - smooth((f - 300) / 12); // the camera glides off to the gap: gone by 312
    const sway = sw > tf ? 0.5 * Math.sin((sw - tf) * 6) * Math.exp(-(sw - tf) * 1.5) : sw * 6;
    if (fade > 0.02) card("kfx|whistle", 256, 256, D.fxWhistle, add(mouth, [0.02 * Math.sin(sway), -drop, 0.02]), 0.13 * fade, 0.13 * fade, { rot: sway * 0.6 });
    const tk = env(t, (W.so - 0.05) + tf, (W.so - 0.05) + tf + 0.4, 0.06, 0.15);
    if (tk > 0.02) card("kfx|tink", 512, 256, (p) => D.fxWord(p, "tink!", ["#ffffff", "#c8e0ff"], 0.4, 120), pull(add(mouth, [0.28, -0.25, 0.05]), 0.15), 0.3 * tk, 0.15 * tk, { rot: -0.15 });
  }
  // the BIRTH (324): a soft pearly glow, sparkles, a "bloop"; gone by ~370 (before the hard cut)
  if (j.birth > 0.005) {
    const R = bubbleR(2, t), B = pull(BUBBLE_AT, 0.25), gl = q(env(t, T(BEAT.birth) - 0.12, W.existence + 0.2, 0.15, 0.4), 12);
    if (gl > 0.02) card(`kfx|glow|pearl|${gl}`, 256, 256, (p) => D.fxGlow(p, "#e8fbff", 0.75 * gl), pull(BUBBLE_AT, 0.05), 1.0 + 2.2 * R, 1.0 + 2.2 * R, { soft: true });
    twinkles(t, T(BEAT.birth) - 0.08, W.existence + 0.35, B, 0.35 + R, 6, 13, 0.16);
    const bl = env(t, T(BEAT.birth) + 0.02, T(BEAT.birth) + 0.75, 0.1, 0.2);
    if (bl > 0.02) {
      const w = 0.62, ph = pair(t) % 2;
      card(`kfx|bloop|${ph}`, 512, 256, (p) => D.fxWord(p, "bloop", ["#ffffff", "#9af0ff"], ph * 1.4, 150), fit(sh(B, 0.45, R + 0.35), w, w / 2), w * bl, w * 0.5 * bl, { rot: -0.08 });
    }
  }
};

// ======================================================================================================== shot 3
const peakFx = (t: number) => {
  const s0 = t - T(BEAT.peak), v = pair(t) % 2, f = t * FPS;
  if (s0 < -0.01 || f >= 400) return;
  // everything is gone by 400 (the pop dissolve out starts there): out-ramp 393 -> 399
  const out = 1 - smooth((f - 393) / 6), kin = Math.min(1.1, spring(s0 + 0.03, 22, 6)) * out;
  const K = KNUCKLE_AT, dK = depthOf(K);
  // concentric bubble rings expanding off his knuckles (soft)
  for (let r = 0; r < 3; r++) {
    const s = s0 - r * 0.12;
    if (s <= 0) continue;
    const u = clamp01(s / 0.55), a = q((1 - u) * out, 10), sz = 0.12 + 1.1 * u;
    if (a > 0.03) card(`kfx|ring|${a}`, 512, 512, (p) => D.fxRing(p, a), toward(K, dK + 0.2), sz, sz, { soft: true, rot: r }); // BEHIND his card: they ring him, never cross his face
  }
  // POP! across the top (below the watermark row), springs in on the cut, two drawings
  const zw = fw(1.0) * 0.9;
  card(`kfx|pop|${v}`, 1600, 640, (p) => D.fxPop(p, v), scr(0.5, 0.22, 1.0), zw * kin, zw * 0.4 * kin, { rot: -0.05 + (v ? 0.015 : -0.015) });
  // books + pages blast up off the table and out of frame (tumbling)
  for (let j = 0; j < 7; j++) {
    const s = s0 - 0.02 * j;
    if (s <= 0 || s > 0.75) continue;
    const sd = j % 2 ? 1 : -1, x = 0.5 + sd * (0.2 + 0.05 * j) + sd * (0.55 + 0.3 * D.rnd(8, j)) * s, y = 0.88 - (2.1 + 0.5 * D.rnd(9, j)) * s + 1.3 * s * s;
    const k = smooth(s / 0.06) * out, sz = fw(1.15) * (j < 4 ? 0.24 : 0.12);
    if (j < 4) card(`kfx|book|${j}|${(v + j) % 2}`, 256, 256, (p) => D.fxBook(p, j, (v + j) % 2), scr(x, y, 1.15 - 0.02 * j), sz * k, sz * k, { rot: sd * s * 7 + j });
    else card(`kfx|page|${j}`, 128, 160, (p) => D.fxPage(p, j), scr(x, y, 1.15 - 0.02 * j), sz * k, sz * 1.25 * k, { rot: sd * s * 12 + j });
  }
  // pop lines round his knuckles
  const lk = env(t, T(BEAT.peak) - 0.01, T(392), 0.04, 0.15) * out;
  if (lk > 0.02) card(`kfx|lines|pop${v}`, 512, 512, (p) => D.fxLines(p, 5 + v, "#ffffff"), toward(K, dK + 0.15), 0.75 * lk, 0.75 * lk, { rot: 0.3 }); // behind his card: radiating out from him
};

// ======================================================================================================== shot 4
const refillFx = (t: number) => {
  const r = refillAt(4, t), f = t * FPS;
  // the banner unfurls (414): party twinkles + a confetti burst along its hem (all gone by ~490)
  if (r.banner > 0.05) {
    const hem: V3 = [BANNER_J[0], BANNER_J[1] - 0.25, BANNER_J[2] + 0.1];
    twinkles(t, T(BEAT.banner) + 0.15, T(BEAT.banner) + 0.9, pull(add(BANNER_J, [0, 0.05, 0]), 0.2), 1.1, 6, 17, 0.16, ["#ffffff", "#fff6a8", "#ffc0d8"]);
    confetti(t, T(BEAT.banner) + 0.1, hem, 1.1, 0.25, 36, 3, 0.05, 0.08, 1.7, 0.35);
  }
  // the timer: little "tick" words hop off the dial on the countdown, alternating sides (gone before the portal 506)
  if (r.tick > 0) for (let i = 0; i < 6; i++) {
    const t0 = W.minutes + 0.05 + i * 0.5, k = env(t, t0, t0 + 0.18, 0.06, 0.12) * (f < 503 ? 1 : 0);
    if (k < 0.02) continue;
    const sd = i % 2 ? 1 : -1, s = t - t0;
    card("kfx|tick", 512, 256, (p) => D.fxWord(p, "tick", ["#ffffff", "#ffb0a0"], 0.7, 130), sh(add(DIAL_AT, [0, 0, 0.06]), sd * (DIAL_R + 0.17), 0.1 + 0.12 * s), 0.24 * k, 0.12 * k, { rot: sd * 0.25 });
  }
  // asleep: "Zzz" rising + a snore bubble breathing at its mouth (fade out 506 -> 514: the portal dissolve now starts 516)
  const zk = env(t, W.it2 - 0.05, T(506), 0.25, T(8));
  if (zk > 0.02) {
    const R = bubbleR(4, t), B = BUBBLE_AT, ph = q((t * 3) % 6.283, 4);
    card(`kfx|zzz|${ph}`, 512, 512, (p) => D.fxZzz(p, ph), pull(add(B, [R * 0.9 + 0.15, R * 0.8 + 0.18 + 0.05 * Math.sin(t * 2), 0.1]), 0.3), 0.42 * zk, 0.42 * zk);
    const br = 0.5 + 0.5 * Math.sin((t - W.it2) * 4.2 - 1.2), a = q(zk * (0.6 + 0.4 * br), 10), sz = (0.06 + 0.1 * br) * zk;
    if (a > 0.03) card(`kfx|snore|${a}`, 256, 256, (p) => D.fxSnore(p, a), pull(add(B, [R * 0.38, -R * 0.3, R * 0.9]), 0.1), sz, sz, { soft: true });
  }
};

// ======================================================================================================== shot 5
/** the moment the calendar shows year index k+1 (the page for year 1938+k tears off), seconds; sampled once */
let TEAR: number[] | null = null;
const tearTimes = () => {
  if (TEAR) return TEAR;
  const out: number[] = [];
  let k = 0;
  for (let fr = 700; fr <= 820 && k < 60; fr += 0.125) { while (k < 60 && yearAt(5, T(fr)) > 1938 + k) { out.push(T(fr)); k++; } }
  while (out.length < 60) out.push(99);
  return (TEAR = out);
};
const studyFx = (t: number) => {
  const s = studyAt(5, t), f = t * FPS;
  // MOM's "TSK TSK!" by her wagging finger (601)
  const tk = env(t, W.gives - 0.1, W.arthritis + 0.6, 0.12, 0.2);
  if (tk > 0.02) {
    const H = headAt(5, t, "mom"), w = 0.62, ph = pair(t) % 3;
    card(`kfx|tsk|${ph}`, 1024, 384, (p) => D.fxTsk(p, ph * 1.4), fit(pull(add(H, [0.42, 0.32, 0.1]), 0.2), w, w * 0.375), w * tk, w * 0.375 * tk, { rot: 0.08 * Math.sin(t * 25) });
  }
  // the doctor cracks his LEFT hand at us (700): a small "crk!" burst
  const s1 = t - T(BEAT.selfCrack), ck = env(t, T(BEAT.selfCrack) - 0.03, T(BEAT.selfCrack) + 0.35, 0.04, 0.18) * (s1 > -0.03 ? Math.min(1.1, spring(s1 + 0.03, 22, 7)) : 0);
  if (ck > 0.02) {
    const P = pull(add(LEFT_HAND, [0.1, 0.2, 0.05]), 0.15), w = 0.34;
    card("kfx|lines|crk", 512, 512, (p) => D.fxLines(p, 7), P, w * 1.4 * ck, w * 1.4 * ck, { rot: 0.4 });
    card("kfx|crk", 512, 512, (p) => D.fxImpact(p, "#ffe14a", "#fff8c8", "crk!", "#ff3a4a", 4, 130), P, w * ck, w * ck, { rot: 0.12 });
  }
  // the CALENDAR montage (740 -> 800): each year's page tears off the pad and flutters away (shrinks out by 0.7 s)
  if (f > 735 && f < 830) {
    const TT = tearTimes();
    // (qa2) every FOURTH page flies, quicker + further sideways, smaller: the pad's year stays readable (was a clump of
    // ~9 full-size pages covering the pad)
    for (let k = 0; k < 60; k += 4) {
      const s2 = t - TT[k], life = 0.45;
      if (s2 < 0 || s2 > life) continue;
      const sd = D.rnd(19, k) > 0.4 ? 1 : -0.8, u = s2 / life, kk = 1 - smooth((u - 0.55) / 0.45), vx = 1.6 + 0.8 * D.rnd(20, k), vy = 0.5 + 0.6 * D.rnd(21, k);
      const P: V3 = [CAL_AT[0] + sd * (vx * s2 + 0.4 * s2 * s2) + 0.04 * Math.sin(s2 * 14 + k), CAL_AT[1] + vy * s2 - 2.2 * s2 * s2, CAL_AT[2] + 0.04 + 0.5 * s2];
      const y = 1938 + k, sc = (1 - 0.5 * u) * kk;
      card(`kfx|cal|${y}`, 256, 352, (p) => D.fxCalPage(p, y), P, CAL_SIZE[0] * 0.98 * sc * (0.75 + 0.25 * Math.cos(s2 * 11 + k)), CAL_SIZE[1] * 0.98 * sc, { rot: sd * (s2 * 3.5 + 0.4 * Math.sin(s2 * 9)) });
    }
  }
  // the happy LEFT hand pops: "pop!" puffs + bubbles on each LEFT_POPS frame
  LEFT_POPS.forEach((pf, i) => {
    const s2 = t - T(pf);
    if (s2 < -0.04 || s2 > 0.6) return;
    const k = env(t, T(pf) - 0.03, T(pf) + 0.28, 0.05, 0.2) * Math.min(1.1, spring(s2 + 0.04, 20, 7));
    if (k < 0.02) return;
    const sd = i % 2 ? 1 : -1, w = 0.15 + 0.02 * i, P = fit(pull(add(LEFT_HAND, [sd * 0.1 + 0.02, 0.2 + 0.12 * s2, 0.04]), 0.1), w, w); // (qa2) bigger (they read from the medium shot, rising like the pitch), kept inside the frame
    card(`kfx|lpop|${i % 3}`, 256, 256, (p) => D.fxPopPuff(p, i % 3), P, w * k, w * k, { rot: sd * 0.25 });
  });
  // the RIGHT hand's sulk cloud INSIDE its glass case ("never his right": 855 -> clears on the fist-bump 966..976)
  const sk = env(t, W.never + 0.25, W.hand2 - 0.35, 0.3, 0.3);
  if (sk > 0.02) {
    const v = pair(t) % 3, P: V3 = [CASE_AT[0], CASE_AT[1] + CASE_SIZE[1] - 0.075 + 0.006 * Math.sin(t * 3), CASE_AT[2]];
    card(`kfx|sulk|${v}`, 384, 384, (p) => D.fxSulk(p, v), P, 0.11 * sk, 0.11 * sk);
  }
  // the green CHECK stamps on the films (934 / 970); they fade out 976 -> 986 as the camera pushes into the lightbox
  const fo = 1 - smooth((f - 976) / 10);
  ([[s.check1, BEAT.check1], [s.check2, BEAT.check2]] as const).forEach(([c, bf], i) => {
    if (c <= 0.001 || fo < 0.02) return;
    const sc = stamp(t - T(bf) + 0.03), P = toward(FILMS[i], depthOf(FILMS[i]) - 0.02), w = 0.3 * sc;
    if (fo > 0.99) card("kfx|check|1", 512, 512, (p) => D.fxCheck(p, 1), P, w, w, { rot: i ? 0.1 : -0.05 });
    else { const a = q(fo, 10); card(`kfx|check|${a}`, 512, 512, (p) => D.fxCheck(p, a), P, w, w, { rot: i ? 0.1 : -0.05, soft: true }); }
  });
  // the fist-bump spark through the glass (976), over before the dissolve (980)
  const bk = env(t, W.hand2 - 0.05, W.hand2 + 0.12, 0.04, 0.1); // (qa2) the spark fires as the fists meet, holds 4 frames, gone by 983
  if (bk > 0.02) card("kfx|bump", 512, 512, (p) => D.fxImpact(p, "#fff6a8", "#ffffff", "", "", 9), [CASE_AT[0] + CASE_SIZE[0] / 2 + 0.03, CASE_AT[1] + 0.12, CASE_AT[2] + 0.05], 0.16 * bk, 0.16 * bk, { rot: t * 3 });
};

// ======================================================================================================== shot 6
const stageFx = (t: number) => {
  const st = stageAt(6, t);
  // confetti showers on the handover (1012) and the raise (1059): they settle on the deck (small, never pop)
  if (st.hand > 0) confetti(t, T(BEAT.handover) - 0.1, add(STAGE, [0.1, 3.6, -0.5]), 1.6, 0.8, 40, 21, STAGE[1] + 0.82, 0.07, 0, 0.8);
  if (st.raise > 0) confetti(t, T(BEAT.raise) - 0.05, add(STAGE, [0.15, 3.7, -0.4]), 1.4, 0.7, 40, 23, STAGE[1] + 0.82, 0.07, 0, 0.6);
  // the trophy GLINT as it goes up (1059)
  if (st.raise > 0.3) { const P = trophyAt(6, t); twinkles(t, T(BEAT.raise) + 0.1, T(BEAT.raise) + 0.9, pull(add(P, [0.03, 0.34, 0.05]), 0.1), 0.09, 3, 29, 0.14, ["#ffffff", "#fff6a8"]); }
  // (qa2) the doctor's LEFT-hand thumbs up (1094, the tiny "ding"): a twinkle on the thumb so it reads from the house
  if (st.thumbs > 0.3) { const Th = handAt(6, t, "docLeft"); twinkles(t, T(BEAT.thumbs), T(BEAT.thumbs) + 0.6, pull(add(Th, [0.1, 0.17, 0.05]), 0.1), 0.06, 3, 31, 0.13, ["#ffffff", "#fff6a8"]); }
  // BEAN's tag: his front-row knuckle "POP!" (1084), gone by ~1105
  const s0 = t - T(BEAT.tagCrack), pk = env(t, T(BEAT.tagCrack) - 0.03, T(BEAT.tagCrack) + 0.45, 0.04, 0.25) * (s0 > -0.03 ? Math.min(1.12, spring(s0 + 0.03, 22, 7)) : 0);
  if (pk > 0.02) {
    // (qa2) up-right of his head, over the red curtain: never on his face, and clear of the doctor (was screen-left of
    // BEAN, right over the doctor + his thumbs up at 1094) and of the captions
    const H = headAt(6, t, "bean"), w = 0.26, P = fit(pull(sh(H, 0.07, 0.43), 0.15), w * 1.12, w * 1.12);
    card("kfx|lines|tag", 512, 512, (p) => D.fxLines(p, 11), P, w * 1.4 * pk, w * 1.4 * pk, { rot: 0.1 });
    card("kfx|tagpop", 512, 512, (p) => D.fxImpact(p, "#7ae8ff", "#e8fdff", "POP!", "#2a9aff", 6, 140), P, w * pk, w * pk, { rot: -0.12 });
  }
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  OUT = [];
  setView(id, t, cam);
  if (id === 1) hookFx(t);
  else if (id === 2) spaFx(t);
  else if (id === 3) peakFx(t);
  else if (id === 4) refillFx(t);
  else if (id === 5) studyFx(t);
  else if (id === 6) stageFx(t);
  return OUT;
};
