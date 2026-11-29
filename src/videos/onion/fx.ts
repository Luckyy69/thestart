// OWNER: props/fx agent. Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat): (shot 1) "tick / tock"
// letters by the onion, the onion's FUSE SPARKS + a little smoke curl, the swinging "BOMB" tag (fx owns it; cast's onion
// has the fuse sprout), BEAN's single sweat drop, the round MAGNIFIER LENS that swings in front of the onion (the portal 0
// out face: centred EXACTLY at LENS_AT, LENS_D across: inside, a crisp cartoon of onion CELLS as little apartment blocks,
// the centre one the two-room cell with its round plaque dead centre) + its wooden handle; (shot 2) "knock / knock",
// "sigh...", the BLADE's shadow band sweeping the roof + its GLINT + "SHHNK!" on "cut", dust puffs + "KRAK!" on "walls
// break", the MIX swirl (green + purple ribbons, sparkles, bubbles) on "mix"; (shot 3) THE PEAK: the onion-domed MUSHROOM
// CLOUD rising off the halves (cloudH; two-drawing buzz; its cap never rises past BEAN's chin), the giant "BOOM!" + blast
// lines BEHIND his head (his card occludes them: never over his face), then the gas trail wisps, "hehe", the POKE stars
// at the outer corners of his eyes (525) + tear beads, the IRIS close-up card over his eye (the portal 2 out face: IRIS_AT,
// EYE_D across, fades in 516-522); (shot 4) gas wisps seeping in round the window seal, ZAP bolts on the nerves (550), "RING!"
// (556+), "PANIC!" (602), sprinkler SPRAY cones, the firehose JETS from props NOZZLES (streams of water blobs) + splashes on
// the glass, "WHOOSH" (668); (shot 5) "?" over the innocent onion (786), "sniff sniff" (864), "CHOMP!" (875), the onion's
// gas POOF (880), the rabbit's twin TEAR fountains + "WAAAH!" (884+); (shot 6) "AAAH!" from the basket onions (941, held
// inside the frame edge when the basket is off frame), the KNIFE GLINT (986), BEAN's twin tear fountains in the button
// (1006+), "*sniff*" (1032).
// RULES: no pops (every card scales or fades in/out with env / spring), pure functions of (id, t) (seeded; drawing
// variants on frame PAIRS: a two-drawing buzz, never a strobe), every effect is GONE before its shot's outgoing cut /
// dissolve / portal push (except the portal faces), cards stay clear of faces (beside heads, behind BEAN's card at the
// peak) and >= 0.6 m off the lens (except the lens + iris portal faces). Drawings: fx_draw.ts. The onion-POV EYELIDS are a
// DOM overlay: fx_lids.tsx.
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, BEAT, FPS, W, SHOTS, KITCHEN, ONION_L, LENS_DZ, LENS_D, BEAN_EYE_L, EYE_D, camAt, clamp01, smooth, hookAt, cellAt, boomAt, eyeAt, fieldAt, endAt } from "./story";
import { MIX_AT, bladeY } from "./cell";
import { WINDOW_AT, WINDOW_R } from "./eyeroom";
import { headAt, handAt, gasAt, rabbitAt, ONION_AT, BEAN_EYE_AT, BASKET_ONIONS, NERVES, HERO_AT } from "./cast";
import { drawToqueCard } from "./cast_bean";
import { NOZZLES, SPRINKLERS } from "./props";
import * as D from "./fx_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the round magnifier LENS card (centre == KITCHEN + story ONION_L + (0,0,LENS_DZ), LENS_D across): portal 0 out face */
export const LENS_AT: V3 = at(KITCHEN, ONION_L[0], ONION_L[1], ONION_L[2] + LENS_DZ);
/** the IRIS close-up card over BEAN's eye (centre == KITCHEN + story BEAN_EYE_L + (0,0,0.02), EYE_D across): portal 2 out face */
export const IRIS_AT: V3 = at(KITCHEN, BEAN_EYE_L[0], BEAN_EYE_L[1], BEAN_EYE_L[2] + 0.02);
/** the mushroom cloud's base (on the board, between the halves) and its height at (id,t) (m) */
export const CLOUD_AT: V3 = at(ONION_AT, 0, -0.05, 0.02);
export const cloudH = (id: number, t: number) => 0.55 * boomAt(id, t).cloud;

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
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const pair = (t: number) => Math.floor(Math.round(t * FPS) / 2); // a new drawing every 2 frames (buzz, not strobe)

// ---------------- view (the shot's camera at this frame) ----------------
type View = { pos: THREE.Vector3; fwd: THREE.Vector3; right: THREE.Vector3; up: THREE.Vector3; th: number };
let VIEW: View = { pos: new THREE.Vector3(), fwd: new THREE.Vector3(0, 0, -1), right: new THREE.Vector3(1, 0, 0), up: new THREE.Vector3(0, 1, 0), th: 0.4 };
const setView = (id: number, t: number, cam: CamInfo) => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a - 8, Math.min(s.b + 8, Math.round(t * FPS))));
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
/** P moved along its view ray to depth d (same screen position) */
const toward = (P: V3, d: number): V3 => {
  const v = new THREE.Vector3(...P).sub(VIEW.pos), z = v.dot(VIEW.fwd);
  return z > 0.05 ? v3(VIEW.pos.clone().addScaledVector(v, d / z)) : P;
};
/** offset P in screen axes (metres) */
const sh = (P: V3, x: number, y: number): V3 => v3(new THREE.Vector3(...P).addScaledVector(VIEW.right, x).addScaledVector(VIEW.up, y));
/** screen-up distance (m, measured in P's depth plane) from P to the projection of Q */
const upTo = (P: V3, Q: V3) => new THREE.Vector3(...toward(Q, depthOf(P))).sub(new THREE.Vector3(...P)).dot(VIEW.up);
/** keep a card (centre P, w x h) inside the frame, clear of the edges, the watermark row and the captions band (the
 *  card stays above the captions: its bottom edge above sy ~0.62) */
const fit = (P: V3, w: number, h: number): V3 => {
  const v = new THREE.Vector3(...P).sub(VIEW.pos), z = v.dot(VIEW.fwd);
  if (z < 0.3) return P;
  const hy = VIEW.th * z, hx = hy * (9 / 16), x = v.dot(VIEW.right), y = v.dot(VIEW.up);
  const mx = hx * 0.94 - w / 2, top = hy * 0.76 - h / 2, bot = -hy * 0.24 + h / 2;
  const nx = mx > 0 ? Math.max(-mx, Math.min(mx, x)) : 0, ny = top > bot ? Math.max(bot, Math.min(top, y)) : y;
  const k = (1 - smooth((Math.abs(x) - hx * 0.8) / (hx * 0.2 + w))) * (1 - smooth((Math.abs(y) - hy * 0.8) / (hy * 0.2 + h)));
  return sh(P, (nx - x) * k, (ny - y) * k);
};
/** hard clamp into the frame (for sound words whose source is off frame: they hug the nearest edge) */
const clampIn = (P: V3, w: number, h: number): V3 => {
  const v = new THREE.Vector3(...P).sub(VIEW.pos), z = Math.max(0.7, v.dot(VIEW.fwd)), Q = toward(P, z), u = new THREE.Vector3(...Q).sub(VIEW.pos);
  const hy = VIEW.th * z, hx = hy * (9 / 16), x = u.dot(VIEW.right), y = u.dot(VIEW.up);
  const mx = Math.max(0, hx * 0.84 - w / 2), top = hy * 0.74 - h / 2, bot = -hy * 0.24 + h / 2;
  return sh(Q, Math.max(-mx, Math.min(mx, x)) - x, Math.max(bot, Math.min(top, y)) - y);
};
/** the screen-space direction (rad, card rotation) of a world velocity */
const scrAngle = (v: V3) => { const V = new THREE.Vector3(...v); return Math.atan2(V.dot(VIEW.up), V.dot(VIEW.right)); };

// ---------------- emit ----------------
let OUT: FxPlace[] = [];
const card = (key: string, cw: number, ch: number, draw: (p: Pen) => void, P: V3, w: number, h: number, o: { rot?: number; soft?: boolean; near?: boolean; flat?: boolean } = {}) => {
  if (Math.abs(w) < 0.003 || Math.abs(h) < 0.003) return;
  if (!o.near && new THREE.Vector3(...P).distanceTo(VIEW.pos) < 0.6) return; // never a card in the lens
  OUT.push({ key, cw, ch, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft, flat: o.flat });
};
const SPARK_COLS = ["#fff6a8", "#ffffff", "#9af0ff"];
const spark = (col: string, P: V3, s: number, rot: number) => card(`ofx|spark|${col}`, 256, 256, (p) => D.fxSpark(p, col), P, s, s, { rot });
/** twinkles round C (screen axes), living over [t0, t1] */
const twinkles = (t: number, t0: number, t1: number, C: V3, spread: number, n: number, seed: number, size: number, cols = SPARK_COLS) => {
  const g = env(t, t0, t1, 0.12, 0.2);
  if (g < 0.02) return;
  for (let j = 0; j < n; j++) {
    const ph = ((t - t0) * 1.6 + D.rnd(seed, j)) % 1, s = size * g * Math.pow(Math.sin(Math.PI * ph), 2) * (0.7 + 0.6 * D.rnd(seed, j + 20));
    spark(cols[j % cols.length], sh(C, (D.rnd(seed, j + 40) - 0.5) * 2 * spread, (D.rnd(seed, j + 60) - 0.5) * 1.6 * spread), s, t * 0.8 + j);
  }
};
/** a word card (512 x 256) springing in on t0, holding to t1, shrinking out */
const word = (t: number, key: string, text: string, cols: string[], t0: number, t1: number, P: V3, w0: number, rot = 0, size = 150, o: { hand?: boolean; nofit?: boolean } = {}) => {
  const k = env(t, t0, t1, 0.1, 0.18);
  if (k < 0.02) return;
  const w = Math.min(w0, 0.45 * fw(depthOf(P))); // never more than ~half the frame wide (close cameras)
  const ph = pair(t) % 2, Q = o.nofit ? P : fit(P, w, w / 2), dq = depthOf(Q);
  card(`ofx|w|${key}|${ph}`, 512, 256, (p) => D.fxWord(p, text, cols, ph * 1.3, size, o.hand), dq > 1.0 ? toward(Q, dq - 0.15) : Q, w * k * (dq > 1.0 ? (dq - 0.15) / dq : 1), w * 0.5 * k * (dq > 1.0 ? (dq - 0.15) / dq : 1), { rot }); // pulled 15 cm toward the lens: never behind the card it labels
};
/** a burst (impact star + lettering) with action lines behind it */
const burst = (t: number, key: string, text: string, col: string, inner: string, txt: string, tb: number, hold: number, P: V3, w0: number, seed: number, rot = -0.08, lines = true) => {
  const s0 = t - tb, k = env(t, tb - 0.04, tb + hold, 0.04, 0.18) * (s0 > -0.04 ? Math.min(1.12, spring(s0 + 0.06, 22, 7)) : 0);
  if (k < 0.02) return;
  let w = Math.min(w0, 0.4 * fw(depthOf(P))); // never more than ~0.4 of the frame wide (close cameras)
  const Q0 = fit(P, w, w), d0 = depthOf(Q0), kq = d0 > 1.0 ? (d0 - 0.15) / d0 : 1, Q = d0 > 1.0 ? toward(Q0, d0 - 0.15) : Q0; // pulled toward the lens (never behind a card)
  w *= kq;
  if (lines) card(`ofx|lines|${key}`, 512, 512, (p) => D.fxLines(p, seed), toward(Q, depthOf(Q) + 0.04), w * 1.45 * k, w * 1.45 * k, { rot: 0.2 });
  card(`ofx|${key}`, 512, 512, (p) => D.fxImpact(p, col, inner, text, txt, seed, text.length > 5 ? 92 : 112), Q, w * k, w * k, { rot: rot + 0.04 * Math.sin(t * 30) });
};
/** a fountain of drops from E toward screen side sd (sd = -1 left / +1 right), strength k; seeded, continuous */
const fountain = (t: number, key: string, E: V3, sd: number, k: number, size: number, reach: number, seed: number) => {
  if (k < 0.03) return;
  const n = 9, life = 0.42;
  for (let j = 0; j < n; j++) {
    const age = ((t / life + j / n + 0.13 * D.rnd(seed, j)) % 1) * life, u = age / life;
    const vx = sd * reach * (2.2 + 0.6 * D.rnd(seed, j + 11)), vy = reach * (2.6 + 0.5 * D.rnd(seed, j + 21));
    const P = sh(E, vx * age, vy * age - 7.5 * reach * age * age);
    const a = smooth(u / 0.12) * (1 - smooth((u - 0.75) / 0.25)) * k;
    if (a > 0.05) card(`ofx|drop|${key}`, 128, 128, (p) => D.fxDrop(p), P, size * a, size * a, { rot: Math.atan2(vy - 15 * reach * age, vx) - Math.PI / 2 });
  }
};

// ======================================================================================================== shot 1
const hookFx = (t: number) => {
  const h = hookAt(1, t), f = t * FPS;
  // "tick" / "tock" by the onion (63 -> 95), alternating sides, each a quick spring (gone before the dive)
  // (qa1) 4 words (63..91): the 4th ("tock" 87) sits on the LEFT, clear of the BOMB tag swinging on the right; no 5th
  // (it was clipped by the frame edge as the dive starts)
  for (let i = 0; i < 4; i++) {
    const f0 = BEAT.tick + i * 8, k = env(t, T(f0), T(f0 + 4), 0.06, 0.12);
    if (k < 0.03) continue;
    const sd = i % 2 && i < 3 ? 1 : -1, P = add(ONION_AT, i === 3 ? [-0.125, 0.13, 0.03] : [sd * 0.12, 0.07 + 0.01 * i, 0.03]);
    card(`ofx|w|tick${i % 2}`, 512, 256, (p) => D.fxWord(p, i % 2 ? "tock" : "tick", ["#ffffff", "#ffd27a"], i * 0.7, 140), fit(P, 0.15, 0.075), 0.14 * k, 0.07 * k, { rot: sd * 0.12 });
  }
  // the FUSE (85 ->): sparks fizzing at the sprout tip + a smoke curl; fades 100 -> 108 (the lens covers the onion)
  const fk = h.fuse * (1 - smooth((f - 100) / 8));
  if (fk > 0.02) {
    const tip = add(ONION_AT, [0.018, 0.128, 0.02]), v = pair(t) % 2, s = (0.045 + 0.01 * Math.sin(t * 40)) * fk;
    card(`ofx|fspark|${v}`, 256, 256, (p) => D.fxFuseSpark(p, v), tip, s, s, { rot: t * 3 });
    const sa = q(0.8 * fk, 8);
    if (sa > 0.05) card(`ofx|smoke|${sa}|${v}`, 256, 384, (p) => D.fxSmoke(p, sa, v * 1.3), sh(tip, -0.01, 0.05), 0.045, 0.0675, { soft: true });
  }
  // the BOMB tag swings on the fuse (a damped pendulum about its hang point)
  const tk = h.tag * (1 - smooth((f - 102) / 8));
  if (tk > 0.02) {
    const s = t - W.bomb - 0.02, sw = 0.55 * Math.exp(-2.6 * Math.max(0, s)) * Math.sin(9 * Math.max(0, s)), H = add(ONION_AT, [0.03, 0.11, 0.035]);
    const dx = 0.04, dy = -0.03, c = Math.cos(sw), sn = Math.sin(sw);
    card("ofx|bombtag", 512, 320, D.fxBombTag, sh(H, dx * c - dy * sn, dx * sn + dy * c), 0.09 * tk, 0.056 * tk, { rot: sw - 0.15 }); // (qa1) a touch bigger: it must read on "bomb"
  }
  // BEAN's single sweat drop (gulp, ~90 -> 108), sliding down his temple
  const sk = env(t, W.bomb + 0.15, T(102), 0.15, T(6));
  if (sk > 0.02) {
    const H = headAt(1, t, "bean"), s = Math.max(0, t - W.bomb - 0.15);
    card("ofx|sweat", 128, 192, D.fxSweat, toward(sh(H, 0.17, 0.1 - 0.04 * smooth(s / 0.6)), depthOf(H) - 0.05), 0.04 * sk, 0.06 * sk, { rot: -0.2 });
  }
  // the MAGNIFIER LENS swings in (89 -> 97) from lower right, landing EXACTLY on LENS_AT (LENS_D across) + its handle
  if (h.lens > 0.003) {
    const k = h.lens, m = 1 - k, sc = k * (1 + 0.1 * Math.sin(Math.PI * k));
    const C = sh(LENS_AT, 0.16 * m * m + 0.05 * Math.sin(Math.PI * k) * m, -0.12 * m * m);
    card("ofx|lens", 2048, 2048, D.fxLens, C, LENS_D * sc, LENS_D * sc, { near: true, rot: 0.6 * m * m });
    const a = -0.3 + 0.6 * m * m, r = LENS_D * sc * 0.5 + 0.052 * sc;
    card("ofx|lenshandle", 256, 768, D.fxLensHandle, toward(sh(C, Math.cos(a) * r, Math.sin(a) * r), depthOf(C) + 0.004), 0.036 * sc, 0.108 * sc, { near: true, rot: a + Math.PI / 2 });
  }
};

// ======================================================================================================== shot 2
const cellFx = (t: number) => {
  const c = cellAt(2, t), f = t * FPS;
  // "knock" "knock" (274 / 280), one on each side of the wall over each neighbour's head; tiny knock ticks at the wall
  word(t, "knockL", "knock", ["#ffffff", "#ffd8a0"], W.meet - 0.05, W.meet + 0.4, at(MIX_AT, -0.13, 1.2, 0.93), 0.26, 0.12, 140); // (qa1) on the wall's cut face (in front of it: never cut by it)
  word(t, "knockR", "knock", ["#ffffff", "#ffd8a0"], W.meet + 0.15, W.meet + 0.5, at(MIX_AT, 0.13, 1.0, 0.93), 0.26, -0.12, 140);
  if (c.knock > 0.5) { const v = pair(t) % 2; card(`ofx|knock|${v}`, 256, 256, (p) => D.fxKnock(p, v), at(MIX_AT, f % 16 < 8 ? -0.2 : 0.2, 0.85, 0.92), 0.1, 0.1); }
  // "sigh..." (290 -> 306), drifting up from both, gone before the pull wide (300 -> 318) gets going
  for (const sd of [-1, 1]) {
    const k = env(t, T(288), T(300), 0.15, T(6)), s = Math.max(0, t - T(288));
    if (k > 0.02) card(`ofx|w|sigh|${sd}`, 512, 256, (p) => D.fxWord(p, "sigh...", ["#ffffff", "#c8d8ff"], sd, 120, true), at(MIX_AT, sd * 0.36, 1.3 + 0.12 * s, 0.93), 0.24 * k, 0.12 * k, { rot: sd * 0.08 });
  }
  // the blade's SHADOW band sweeping over the roof (312 -> 325), soft, flat, fading as the blade arrives (325 -> 334)
  const sa = q(c.shadow * (1 - smooth((f - BEAT.cut) / 9)), 10);
  if (sa > 0.05) {
    const x = -2.6 * (1 - c.shadow), wB = 0.9 - 0.65 * c.shadow;
    card(`ofx|shadow|${sa}`, 512, 512, (p) => D.alpha(p, sa, () => D.fxShadow(p)), at(MIX_AT, x, 2.668, -0.25), wB, 2.6, { soft: true, flat: true });
  }
  // the blade's GLINT + "SHHNK!" (325)
  const gk = env(t, W.cut - 0.06, W.cut + 0.12, 0.05, 0.15);
  if (gk > 0.02) { const v = pair(t) % 2; card(`ofx|glint|${v}`, 256, 256, (p) => D.fxGlint(p, v), at(MIX_AT, 0.02, Math.min(3.6, bladeY(2, t) + 0.35), 0.95), 0.45 * gk, 0.45 * gk, { rot: t * 2 }); }
  burst(t, "shnk", "SHHNK!", "#e8f0ff", "#ffffff", "#3a6ad8", W.cut, 0.45, at(MIX_AT, -0.95, 3.0, 0.9), 0.75, 21, -0.1);
  // the wall breaks (346 -> 367): "KRAK!" upper left + dust puffs billowing off the cut face
  burst(t, "krak", "KRAK!", "#ffe0b0", "#fff6e4", "#c8501a", W.walls, 0.5, at(MIX_AT, 0.42, 2.02, 0.9), 0.62, 23, -0.1);
  for (let j = 0; j < 6; j++) {
    const t0 = W.walls + 0.02 + j * 0.09, s = t - t0, life = 0.9;
    if (s <= 0 || s > life || f > 384) continue;
    const u = s / life, a = q((1 - u * u) * smooth(s / 0.08) * (1 - smooth((f - 376) / 8)), 10), sd = j % 2 ? 1 : -1;
    const P = at(MIX_AT, sd * (0.15 + 0.35 * u) * (0.6 + 0.5 * D.rnd(41, j)), 0.25 + 1.3 * D.rnd(42, j) + 0.25 * u, 0.95);
    const sz = (0.35 + 0.45 * u) * (0.8 + 0.4 * D.rnd(43, j));
    if (a > 0.05) card(`ofx|dust|${j % 3}|${a}`, 512, 512, (p) => D.fxDust(p, a, 5 + (j % 3)), P, sz, sz * 0.8, { soft: true, rot: sd * u * 0.5 });
  }
  // the MIX (396): the swirl round the pair (behind them: its empty centre frames them), sparkles + bubbles; gone by 414
  const mk = c.mix * (1 - smooth((f - 406) / 8));
  if (mk > 0.02) {
    const v = pair(t) % 2, S = (1.25 + 0.1 * Math.sin(t * 6)) * mk * Math.min(1.1, spring(t - W.mix + 0.05, 14, 6));
    card(`ofx|swirl|${v}`, 512, 512, (p) => D.fxSwirl(p, v), at(MIX_AT, 0, 0.62, -0.3), S, S, { rot: -t * 4 });
    for (let j = 0; j < 3; j++) {
      const s = ((t - W.mix) * 0.8 + j / 3) % 1, P = at(MIX_AT, (j - 1) * 0.35 + 0.05 * Math.sin(t * 5 + j), 0.9 + 0.8 * s, 0.25);
      const k = mk * Math.sin(Math.PI * s);
      if (k > 0.05) card(`ofx|bub|${j}`, 256, 256, (p) => D.fxBubbles(p, 60 + j), P, 0.2 * k, 0.2 * k);
    }
  }
  twinkles(t, W.mix - 0.02, T(404), at(MIX_AT, 0, 0.75, 0.35), 0.45, 5, 31, 0.14, ["#f6ffb0", "#ffd6ff", "#ffffff"]);
};

// ======================================================================================================== shot 3
const peakFx = (t: number) => {
  const b = boomAt(3, t), f = t * FPS, v = pair(t) % 2, s0 = t - T(BEAT.peak);
  const H = headAt(3, t, "bean"), dH = depthOf(H);
  // ---- the MUSHROOM CLOUD (418 -> 458): rises off the halves; drawn just in front of BEAN, its cap never above his chin
  if (f >= BEAT.peak && f < 462) {
    const out = 1 - smooth((f - 444) / 16), a = q(out, 10);
    const base = toward(CLOUD_AT, Math.max(0.65, Math.min(dH - 0.2, depthOf(CLOUD_AT)))), want = 0.12 + cloudH(3, t) * 1.1;
    const hMax = upTo(base, add(H, [0, -0.22, 0])) - 0.01, // (qa1) up to just under his chin (was -0.27: it stalled at the apron)
      h = Math.max(0, Math.min(want, hMax)) * Math.min(1.08, spring(s0 + 0.03, 12, 6));
    if (a > 0.05 && h > 0.01) card(`ofx|mush|${v}|${a}`, 768, 1024, (p) => D.fxMushroom(p, v, a), sh(base, 0, h / 2), h * 0.75, h, { rot: v ? 0.015 : -0.015 });
  }
  // ---- (qa1) the launched TOQUE: blasts off his head on the cut, spinning up + right OUT of the frame top by ~434
  if (f >= BEAT.peak && f < 440) {
    const s = s0, P = sh(H, 0.06 + 0.5 * s, 0.42 + 2.0 * s), w = 0.36 * Math.min(1, 0.6 + 4 * s);
    card(`ofx|toque|${v}`, 512, 512, (p) => drawToqueCard(p, v), toward(P, dH - 0.03), w, w, { rot: 0.35 + 5 * s });
  }
  // ---- BOOM! across the very top (over his blown-back hair, under the watermark row, above his brows) + blast lines
  // and pressure rings BEHIND his card (his head occludes them: never over the meme face)
  const kin = Math.min(1.1, spring(s0 + 0.04, 22, 6)) * (1 - smooth((f - 440) / 10));
  if (s0 >= -0.01 && kin > 0.02) {
    const dB = Math.max(0.65, dH - 0.3), zw = fw(dB) * 0.62;
    card(`ofx|boom|${v}`, 1600, 560, (p) => D.fxBoom(p, v), scr(0.67, 0.112, dB), zw * kin, zw * 0.35 * kin, { rot: -0.06 + (v ? 0.012 : -0.012) });
    card(`ofx|lines|boom${v}`, 512, 512, (p) => D.fxLines(p, 5 + v, "#ffffff"), toward(H, dH + 0.25), 1.1 * kin, 1.1 * kin, { rot: 0.3 });
    for (let r = 0; r < 2; r++) {
      const s = s0 - r * 0.12;
      if (s <= 0) continue;
      const u = clamp01(s / 0.5), ra = q((1 - u) * (1 - smooth((f - 440) / 10)), 10), sz = 0.3 + 1.2 * u;
      if (ra > 0.05) card(`ofx|ring|${ra}`, 512, 512, (p) => D.fxRing(p, ra, "#fff2c0", 14), toward(H, dH + 0.32), sz, sz, { soft: true, rot: r });
    }
  }
  // ---- the GAS: a trail of wisps behind the sneaky cloud (462 -> 518) + "hehe" (464 -> 488)
  const G = gasAt(3, t);
  if (G) {
    const wk = clamp01(b.gas * 6) * (1 - smooth((f - 512) / 8));
    for (let j = 1; j <= 3; j++) {
      const Gp = gasAt(3, t - 0.14 * j);
      if (!Gp) continue;
      const a = q(wk * (1 - j / 4), 10);
      if (a > 0.05) card(`ofx|wisp|${(pair(t) + j) % 2}|${a}`, 384, 256, (p) => D.fxWisp(p, a, (pair(t) + j) % 2), toward(Gp, depthOf(Gp) + 0.03), 0.1, 0.067, { soft: true, rot: scrAngle([G[0] - Gp[0], G[1] - Gp[1], G[2] - Gp[2]]) + Math.PI });
    }
    word(t, "hehe", "hehe", ["#f6ffd0", "#a8d040"], W.gas - 0.15, W.that + 0.1, sh(G, 0.13, 0.08), 0.15, 0.1, 150, { hand: true });
  }
  // ---- the POKE (525): stars at the OUTER corners of both eyes (the iris card stays clear) + tear beads; gone by 532
  const E1 = BEAN_EYE_AT, E2: V3 = [2 * H[0] - E1[0], E1[1], E1[2]], pk = env(t, W.eyes - 0.05, T(527), 0.04, T(4)) * Math.min(1.12, spring(t - W.eyes + 0.06, 22, 7));
  if (pk > 0.02) for (const [E, sd] of [[E1, -1], [E2, 1]] as [V3, number][]) {
    card(`ofx|poke|${(pair(t) + (sd > 0 ? 1 : 0)) % 2}`, 256, 256, (p) => D.fxPokeStar(p, (pair(t) + (sd > 0 ? 1 : 0)) % 2), toward(sh(E, sd * 0.075, 0.035), depthOf(E) - 0.05), 0.05 * pk, 0.05 * pk, { rot: sd * 0.3 });
  }
  if (f >= W.eyes * FPS && f < 532) {
    const k = 1 - smooth((f - 527) / 5);
    for (const [E, sd] of [[E1, -1], [E2, 1]] as [V3, number][]) fountain(t, sd > 0 ? "b3r" : "b3l", toward(sh(E, sd * 0.05, -0.01), depthOf(E) - 0.04), sd, k, 0.016, 0.05, sd > 0 ? 3 : 4);
  }
  // ---- the IRIS close-up (516 ->): fades in over his eye, EXACTLY on IRIS_AT, EYE_D across (the portal 2 out face)
  // (qa1) NOT over the open cartoon eyes (516-524: it made his two eyes mismatch) nor the squeezed "OW" face (525-528):
  // it fades in 529 -> 532 as the finger pries the stinging eye open and the dive gets going (full long before 537)
  if (f >= 529) {
    const a = q(clamp01((f - 528) / 4), 6);
    card(`ofx|iris|${a}`, 2048, 2048, (p) => D.fxIris(p, a), IRIS_AT, EYE_D, EYE_D, { near: true, soft: true });
  }
};

// ======================================================================================================== shot 4
const eyeFx = (t: number) => {
  const e = eyeAt(4, t), f = t * FPS;
  // gas wisps seeping in round the lower window seal (536 -> 578), drifting down toward the desk + fading
  for (let j = 0; j < 5; j++) {
    const t0 = T(538) + j * 0.12, s = t - t0, life = 0.9;
    if (s <= 0 || s > life || f > 580) continue;
    const u = s / life, ang = Math.PI * (0.15 + 0.7 * (j / 4)), a = q(e.seep * smooth(u / 0.15) * (1 - smooth((u - 0.6) / 0.4)), 10);
    const P = at(WINDOW_AT, Math.cos(ang) * WINDOW_R * (1 - 0.2 * u), -Math.sin(ang) * WINDOW_R * 0.92 - 0.25 * u, 0.12 + 0.3 * u);
    if (a > 0.05) card(`ofx|seep|${j % 2}|${a}`, 256, 256, (p) => D.fxSeep(p, a, j % 2), P, 0.18 + 0.12 * u, 0.18 + 0.12 * u, { soft: true, rot: u * (j % 2 ? 1 : -1) });
  }
  // ZAP (550): a bolt over each nerve guy (beside the head, not on it) + a "ZAP!" burst over the middle; gone by 574
  const zk = env(t, W.nerves - 0.04, T(568), 0.05, T(5)) * Math.min(1.1, spring(t - W.nerves + 0.04, 20, 7));
  if (zk > 0.02) NERVES.forEach((_, i) => {
    const Hn = headAt(4, t, `nerve${i}`), vv = (pair(t) + i) % 2;
    card(`ofx|zap|${vv}`, 256, 256, (p) => D.fxZap(p, vv), sh(Hn, (i - 1) * 0.06 + 0.12, 0.2), 0.16 * zk, 0.16 * zk, { rot: (i - 1) * 0.3 });
  });
  burst(t, "zap", "ZAP!", "#fff04a", "#fffbd0", "#2a8ae8", W.nerves, 0.5, at(NERVES[1], -0.32, 1.0, 0.25), 0.36, 27, 0.08); // (qa2) low-left, between the nerves' heads: off the gas cloud's face
  // RING! RING! (556 -> 600): alternating top corners (the bells are on the side walls, off the frame edges)
  for (let i = 0; i < 5; i++) {
    const f0 = BEAT.alarm + i * 9, sd = i % 2 ? 1 : -1;
    word(t, `ring${i % 2}`, "RING!", ["#fff6a0", "#ffb020"], T(f0), T(f0 + 6), scr(sd > 0 ? 0.78 : 0.24, 0.24 + 0.02 * (i % 3), 2.4), fw(2.4) * 0.3, sd * 0.15, 150, { nofit: true });
  }
  // PANIC! (602): a big red burst above the window (gone before the glide to the valve 616)
  burst(t, "panic", "PANIC!", "#ff6050", "#ffd0c0", "#c8101a", W.panic, 0.4, at(WINDOW_AT, 0, 0.98, 0.35), 0.85, 29, -0.06);
  // the SPRINKLERS (629 -> 698): spray cones hanging from each head
  const spk = clamp01((f - 627) / 7) * (1 - smooth((f - 688) / 10));
  if (spk > 0.02) SPRINKLERS.forEach((S, i) => {
    const a = q(spk * 0.9, 8), vv = (pair(t) + i) % 2;
    card(`ofx|spray|${vv}|${a}`, 512, 512, (p) => D.fxSpray(p, vv, a), add(S, [0, -0.62, 0]), 0.95, 1.2, { soft: true });
  });
  // the FIREHOSE JETS (629 -> 696): streams of water blobs from each nozzle along its aim, hitting the glass + splashes
  const grow = smooth((f - 628) / 7), tail = smooth((f - 686) / 9);
  if (e.hoses > 0.01 && grow > 0.01 && tail < 0.99) NOZZLES.forEach((N, i) => {
    const d = new THREE.Vector3(...N.dir).normalize(), L = Math.max(0.3, (WINDOW_AT[2] + 0.05 - N.at[2]) / Math.min(-0.2, d.z));
    const pt = (s: number): V3 => add(N.at, [d.x * L * s, d.y * L * s + 0.12 * Math.sin(Math.PI * s), d.z * L * s]);
    const n = 14, flow = (t * 5) % 1;
    for (let j = 0; j < n; j++) {
      const s = (j + flow) / n;
      if (s > grow || s < tail) continue;
      const sz = (0.1 + 0.12 * s) * (1 + 0.15 * Math.sin(t * 20 + j)), vv = (pair(t) + j) % 2;
      card(`ofx|water|${vv}`, 256, 256, (p) => D.fxWater(p, vv), pt(s), sz, sz * 0.85, { rot: j * 1.7 + t * 2 });
    }
    const hk = clamp01((grow - 0.95) / 0.05) * (1 - tail);
    if (hk > 0.02) { const vv = (pair(t) + i) % 2, ss = 0.42 * hk * (1 + 0.08 * Math.sin(t * 25)); card(`ofx|splash|${vv}`, 512, 512, (p) => D.fxSplash(p, vv), add(pt(1), [0, 0, 0.1]), ss, ss, { rot: i * 1.3 + vv * 0.2 }); }
  });
  // WHOOSH (668 -> 690): the gas cloud hosed out of the window
  word(t, "whoosh", "WHOOSH!", ["#ffffff", "#7ad8ff"], W.wash - 0.03, T(684), at(WINDOW_AT, -0.25, 0.5, 0.3), 0.8, -0.1, 112);
  twinkles(t, W.out + 0.1, T(694), at(WINDOW_AT, 0, 0, 0.2), 0.45, 4, 33, 0.14, ["#ffffff", "#c8f4ff"]);
};

// ======================================================================================================== shot 5
const fieldFx = (t: number) => {
  const s = fieldAt(5, t), f = t * FPS;
  // "?" over the innocent onion ("attacking" 786 -> 810)
  const qk = env(t, W.attacking - 0.1, W.its - 0.3, 0.1, 0.2) * Math.min(1.1, spring(t - W.attacking + 0.12, 16, 7));
  if (qk > 0.02) { const v = pair(t) % 2; card(`ofx|q|${v}`, 256, 384, (p) => D.fxQuestion(p, v), sh(HERO_AT, 0.085, 0.12), 0.06 * qk, 0.09 * qk, { rot: 0.08 }); }
  // "sniff sniff" (864 -> 874), on the rabbit's far side (screen left of its head)
  const R = rabbitAt(5, t), Rh = headAt(5, t, "rabbit");
  if (R) word(t, "sniff", "sniff sniff", ["#ffffff", "#ffd0e0"], W.trying - 0.05, W.eat - 0.12, sh(Rh, -0.3, 0.12), 0.36, 0.1, 120, { hand: true });
  // CHOMP! (875): to the right of the bite, between the rabbit and the camera's right edge
  burst(t, "chomp", "CHOMP!", "#ffe0c0", "#fff6ea", "#e8401a", W.eat, 0.32, clampIn(sh(HERO_AT, 0.3, 0.3), 0.36, 0.36), 0.32, 35, 0.12);
  // the onion's gas POOF (880 -> 896): soft yellow-green puffs billowing up off it
  for (let j = 0; j < 3; j++) {
    const t0 = W.eat + 0.1 + j * 0.06, u = clamp01((t - t0) / 0.55);
    if (t <= t0 || f > 897) continue;
    const a = q(smooth(u / 0.1) * (1 - smooth((u - 0.5) / 0.5)) * (1 - smooth((f - 890) / 7)), 10), sz = 0.1 + 0.2 * u;
    if (a > 0.05) card(`ofx|poof|${j}|${a}`, 512, 512, (p) => D.fxPoof(p, a, 70 + j), toward(sh(HERO_AT, (j - 1) * 0.06, 0.08 + 0.2 * u), depthOf(HERO_AT) - 0.04), sz, sz * 0.8, { soft: true, rot: (j - 1) * 0.3 * u });
  }
  // the rabbit's twin TEAR fountains + "WAAAH!" (884 -> 896, gone before the dissolve 897)
  if (R && s.cry > 0.02) {
    const k = s.cry * (1 - smooth((f - 888) / 8));
    for (const sd of [-1, 1]) fountain(t, `rab${sd}`, toward(sh(Rh, sd * 0.05, 0.03), depthOf(Rh) - 0.03), sd, k, 0.03, 0.12, sd > 0 ? 7 : 8);
    word(t, "waah", "WAAAH!", ["#ffffff", "#8ad0ff"], W.it3 + 0.05, T(890), clampIn(sh(Rh, 0.05, 0.3), 0.44, 0.22), 0.42, -0.06, 120, { nofit: true });
  }
};

// ======================================================================================================== shot 6
const endFx = (t: number) => {
  const e = endAt(6, t), f = t * FPS;
  // "AAAH!" from the basket onions (941 -> 972): over each when in frame, else hugging the nearest frame edge
  if (e.scream > 0.02) BASKET_ONIONS.forEach((B, i) => {
    const k = e.scream * Math.min(1.1, spring(t - W.onion4 + 0.06 - i * 0.05, 18, 7)), v = (pair(t) + i) % 2, w = 0.15;
    if (k < 0.03) return;
    const P = clampIn(sh(BASKET_ONIONS[1], 0, 0.14), w * 1.4, w * 1.6);
    card(`ofx|w|aah|${v}`, 512, 256, (p) => D.fxWord(p, "AAAH!", ["#ffffff", "#ff9a8a"], v * 1.3 + i, 150), toward(sh(P, [0.0, -0.06, 0.02][i], [0.08, 0.0, -0.08][i]), depthOf(P) - 0.01 * i), w * k * (1 - 0.15 * i), w * 0.5 * k * (1 - 0.15 * i), { rot: (i - 1) * 0.14 });
  });
  // the KNIFE GLINT on "monster" (986 -> 1000): a flare at the blade tip
  const gk = env(t, W.monster - 0.05, T(994), 0.06, T(6));
  if (gk > 0.02) { const K = add(handAt(6, t, "bean"), [0.19, 0.3, 0.03]) /* (qa2) ON the blade tip (palm -> tip = (92, -148) bean units); was 0.2 m above the palm, beside the blade */, v = pair(t) % 2, s = 0.16 * gk; card(`ofx|glint|${v}`, 256, 256, (p) => D.fxGlint(p, v), K, s, s, { rot: 0.4 + t }); }
  // BEAN's twin tear FOUNTAINS (sobbing, 1007 ->), easing off as he dabs his eyes (1032 -> 1040)
  const fk = e.sob * (1 - 0.85 * smooth((f - 1030) / 10));
  if (fk > 0.03) {
    const H = headAt(6, t, "bean"), E1 = BEAN_EYE_AT, E2: V3 = [2 * H[0] - E1[0], E1[1], E1[2]];
    for (const [E, sd] of [[E1, -1], [E2, 1]] as [V3, number][]) fountain(t, `bean${sd}`, toward(sh(E, sd * 0.05, 0), depthOf(E) - 0.04), sd, fk, 0.05, 0.21, sd > 0 ? 9 : 10); // (qa2) bigger arcs: "sobbing buckets"
  }
  // (qa2) "HONK!" on the audio's nose-blow (1007 -> 1017), then a small "*sniff*" after the flag (1032 -> end)
  if (f >= BEAT.sniff - 2 && f < 1020) { const H = headAt(6, t, "bean"); word(t, "bhonk", "HONK!", ["#ffffff", "#ffd27a"], T(BEAT.sniff + 1), T(1017), clampIn(sh(H, 0.22, 0.2), 0.3, 0.16), 0.24, -0.1, 120, { nofit: true }); }
  if (f >= 1030) { const H = headAt(6, t, "bean"); word(t, "bsniff", "*sniff*", ["#ffffff", "#bfe6ff"], T(1032), T(1060), clampIn(sh(H, 0.2, 0.22), 0.3, 0.16), 0.22, -0.08, 120, { hand: true, nofit: true }); }
  void lerp3;
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  OUT = [];
  setView(id, t, cam);
  if (id === 1) hookFx(t);
  else if (id === 2) cellFx(t);
  else if (id === 3) peakFx(t);
  else if (id === 4) eyeFx(t);
  else if (id === 5) fieldFx(t);
  else if (id === 6) endFx(t);
  return OUT;
};
