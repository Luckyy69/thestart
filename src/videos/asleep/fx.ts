// OWNER: props/fx agent. Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat). (shot 1) floating "Z"s off the
// masked foot, the SNORE snot bubble (swells to 59, pops: "plip!"), BEAN's game sounds ("pew!" letters off the TV), the
// round X-RAY circle over his tucked leg (the portal 0 out face: centred EXACTLY at XRAY_AT, XRAY_D across: inside, a
// crisp x-ray cutaway: his thigh pressing the glowing nerve cable FLAT like a stepped-on garden hose, a "NERVE" tag with
// an arrow, "SQUISHED!"; crisp at 2048 as the camera pushes to ~0.12 m) + an opening pulse ring; (shot 2) the "DING!" at
// BRAIN HQ (212), the messengers' "gulp!" (262), the butt's dust ring + puffs + "SQUISH!" (293), "HONK!" over the jam on
// every honk pulse, a "?" over a jammed messenger, "hello?" by the operators (397), the TUMBLEWEED rolling through BRAIN HQ
// + a lone "chirp..." (417), chalk dust off the erased foot (485), "BOING!" (557), electric sparks spraying off the
// thrashing cable (575-676), the RANDOM nonsense notes flung out of the cable ("TOES ON FIRE?", "FOOT IS A BANANA?",
// "BEES??", "HOT COLD HOT", "IS THIS A SOCK?") (633-678), speed lines on the stampede ride (684-724), paper slips raining
// in BRAIN HQ + smoking operator headsets (728+); (shot 3) THE PEAK: "PINS & NEEDLES!" (two-drawing buzz) across the top
// (above BEAN's hair: never on the meme face), crackling sparks + flying needles and pins off the pincushion foot, hop dust
// puffs (811/821/831), a "?!" at the turn (848), the x-ray circle 2 over the foot (the portal 1 out face: XRAY2_AT, XRAY2_D
// across: the cable fizzing with neat sparkles round a round "IT" sticker dead centre); (shot 4) tidy little tingles
// marching along the IT room cable, the green "✓ OK" STAMP thumping onto the diagnostic monitor (924), a coffee steam
// curl (off while he sips); (shot 5) "click!" on "off" (1023) + "on" (1031), the foot's status LED (red blinking while
// offline -> green on boot), the startup CHIME notes (1038), "✓ READY", toe-wiggle motion lines, a sparkle on the
// thumbs-up (1060).
// RULES: no pops (every card scales or fades in/out with env / spring), pure functions of (id, t) (seeded; drawing
// variants on frame PAIRS: a two-drawing buzz, never a strobe), every effect is GONE before its shot's dissolve / portal
// push (except the portal faces), cards stay clear of faces and >= 0.6 m off the lens (except the x-ray portal faces).
// Drawings: fx_draw.ts. world.ts appends fxAt() to the cast's fx list.
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, BEAT, FPS, W, SHOTS, LINE, ROOM, IT, XRAY_L, XRAY_D, XRAY2_L, XRAY2_D, SQUEEZE_L, BEAN_UP_L, camAt, clamp01, smooth, hookAt, lineAt, brainAt, peakAt, itAt, endAt } from "./story";
import { BUTT_AT, cableAt, SQUEEZE_S } from "./line";
import { BRAIN_AT, HQ_SIGN_AT } from "./brain";
import { headAt, handAt, footAt } from "./cast";
import { DIAG_AT, TV_AT, CHART_FOOT_AT } from "./props";
import { IT_CABLE } from "./sets";
import * as D from "./fx_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the round X-RAY circle over BEAN's tucked leg (centre == ROOM + story XRAY_L, XRAY_D across, facing the camera): portal 0 out face */
export const XRAY_AT: V3 = at(ROOM, ...XRAY_L);
/** the round X-RAY circle over his foot in shot 3 (centre == ROOM + story XRAY2_L, XRAY2_D across): portal 1 out face */
export const XRAY2_AT: V3 = at(ROOM, ...XRAY2_L);
/** where the effects hang off the foot card (offsets from cast footAt): its snoring nose (the snot bubble), the top of
 *  the foot (Zs, chime notes, READY), the ankle LED, the toes (wiggle lines). Tell cast if the drawing moves. */
export const FOOT_NOSE: V3 = [-0.035, 0.035, 0.03];
export const FOOT_LED: V3 = [-0.1, 0.06, 0.03];
export const FOOT_TOES: V3 = [0.13, 0.02, 0.03];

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
/** screen-up distance (m, in P's depth plane) from P to the projection of Q */
const upTo = (P: V3, Q: V3) => new THREE.Vector3(...toward(Q, depthOf(P))).sub(new THREE.Vector3(...P)).dot(VIEW.up);
/** offset P in screen axes (metres) */
const sh = (P: V3, x: number, y: number): V3 => v3(new THREE.Vector3(...P).addScaledVector(VIEW.right, x).addScaledVector(VIEW.up, y));
/** keep a card (centre P, w x h) inside the frame, clear of the edges and above the captions band */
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

// ---------------- emit ----------------
let OUT: FxPlace[] = [];
const card = (key: string, cw: number, ch: number, draw: (p: Pen) => void, P: V3, w: number, h: number, o: { rot?: number; soft?: boolean; near?: boolean; flat?: boolean } = {}) => {
  if (Math.abs(w) < 0.003 || Math.abs(h) < 0.003) return;
  if (!o.near && new THREE.Vector3(...P).distanceTo(VIEW.pos) < 0.6) return; // never a card in the lens
  OUT.push({ key: `afx|${key}`, cw, ch, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft, flat: o.flat });
};
const SPARK_COLS = ["#fff6a8", "#ffffff", "#9af0ff"];
const spark = (col: string, P: V3, s: number, rot: number) => card(`spark|${col}`, 256, 256, (p) => D.fxSpark(p, col), P, s, s, { rot });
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
  const w = Math.min(w0, 0.45 * fw(depthOf(P)));
  const ph = pair(t) % 2, Q = o.nofit ? P : fit(P, w, w / 2), dq = depthOf(Q), kq = dq > 1.0 ? (dq - 0.15) / dq : 1;
  card(`w|${key}|${ph}`, 512, 256, (p) => D.fxWord(p, text, cols, ph * 1.3, size, o.hand), dq > 1.0 ? toward(Q, dq - 0.15) : Q, w * k * kq, w * 0.5 * k * kq, { rot }); // pulled 15 cm toward the lens: never behind the card it labels
};
/** a burst (impact star + lettering) with action lines behind it */
const burst = (t: number, key: string, text: string, col: string, inner: string, txt: string, tb: number, hold: number, P: V3, w0: number, seed: number, rot = -0.08, lines = true, size?: number) => {
  const s0 = t - tb, k = env(t, tb - 0.04, tb + hold, 0.04, 0.18) * (s0 > -0.04 ? Math.min(1.12, spring(s0 + 0.06, 22, 7)) : 0);
  if (k < 0.02) return;
  let w = Math.min(w0, 0.4 * fw(depthOf(P)));
  const Q0 = fit(P, w, w), d0 = depthOf(Q0), kq = d0 > 1.0 ? (d0 - 0.15) / d0 : 1, Q = d0 > 1.0 ? toward(Q0, d0 - 0.15) : Q0;
  w *= kq;
  if (lines) card(`lines|${key}`, 512, 512, (p) => D.fxLines(p, seed), toward(Q, depthOf(Q) + 0.04), w * 1.45 * k, w * 1.45 * k, { rot: 0.2 });
  card(key, 512, 512, (p) => D.fxImpact(p, col, inner, text, txt, seed, size ?? (text.length > 5 ? 92 : 112)), Q, w * k, w * k, { rot: rot + 0.04 * Math.sin(t * 30) });
};
/** soft dust puffs at P (world), born at t0, spreading sideways (screen) by spread, life seconds */
const puffs = (t: number, key: string, P: V3, t0: number, n: number, spread: number, size: number, life: number, seed: number, cut = 1) => {
  for (let j = 0; j < n; j++) {
    const s = t - t0 - j * 0.03;
    if (s <= 0 || s > life) continue;
    const u = s / life, sd = j % 2 ? 1 : -1, a = q((1 - u * u) * smooth(s / 0.06) * cut, 10);
    const C = sh(P, sd * spread * (0.4 + 0.8 * u) * (0.6 + 0.5 * D.rnd(seed, j)), 0.05 * u + 0.08 * D.rnd(seed, j + 3) * u);
    const sz = size * (0.6 + 0.7 * u) * (0.8 + 0.4 * D.rnd(seed, j + 6));
    if (a > 0.05) card(`dust|${j % 3}|${a}`, 512, 512, (p) => D.fxPuff(p, a, 5 + (j % 3), "#eadcc6", "#f8f0e2"), C, sz, sz * 0.8, { soft: true, rot: sd * u * 0.5 });
  }
};

// ======================================================================================================== shot 1
const hookFx = (t: number) => {
  const h = hookAt(1, t), f = t * FPS, F = footAt(1, t);
  // "pew!" letters popping off the TV while he games (2 -> 64): anchored at the TV's left edge (off frame = unseen)
  const gk = 1 - smooth((f - 60) / 8);
  for (let i = 0; i < 8; i++) {
    const f0 = 2 + i * 8, k = env(t, T(f0), T(f0 + 4), 0.06, 0.12) * gk;
    if (k < 0.03) continue;
    const s = t - T(f0), P = sh(at(TV_AT, -0.34, 0.06 + 0.07 * (i % 3), 0.06), -0.12 * s, 0.1 * s);
    card(`w|pew${i % 2}`, 512, 256, (p) => D.fxWord(p, i % 3 === 2 ? "pew pew!" : "pew!", i % 2 ? ["#ffffff", "#7affc8"] : ["#ffffff", "#ff8ad8"], i * 0.7, 140), P, 0.16 * k, 0.08 * k, { rot: 0.15 - 0.1 * (i % 2) });
  }
  // the floating "Z"s off the masked foot (22 -> 86): one every 0.55 s, drifting up-right, growing, shrinking away
  const zk = smooth((f - 20) / 6) * (1 - smooth((f - 78) / 8));
  if (zk > 0.01) for (let j = 0; j < 8; j++) {
    const s = t - (T(14) + j * 0.55), u = s / 1.6;
    if (u <= 0 || u >= 1) continue;
    const k = Math.sin(Math.PI * Math.min(1, u * 1.6)) * (u > 0.62 ? 1 - smooth((u - 0.62) / 0.38) : 1) * zk, sz = (0.04 + 0.04 * u) * k;
    if (sz > 0.004) card(`z|${j % 2}`, 256, 256, (p) => D.fxZ(p, j % 2), add(F, [0.03 + 0.1 * u + 0.015 * Math.sin(s * 5 + j), 0.1 + 0.24 * u, 0.04]), sz, sz, { rot: -0.15 + 0.1 * Math.sin(s * 3) });
  }
  // the SNOT BUBBLE: swells with the snore (44 -> 59), wobbling with the breath, POPS on "asleep." (59) + "plip!"
  const N = add(F, FOOT_NOSE);
  if (f >= 42 && f < BEAT.snore) {
    const g = smooth((f - 42) / (BEAT.snore - 42)), r = 0.008 + 0.042 * g * (1 + 0.05 * Math.sin(t * 14));
    card("bubble", 256, 256, D.fxBubble, add(N, [-r * 0.75, r * 0.35, 0.01]), 2 * r, 2 * r, { soft: true });
  }
  // (qa1) the pop starts 0.6 frame early so frame 59 itself (the bubble's last frame was 58) already shows the burst
  const pk = env(t, T(BEAT.snore) - 0.02, T(BEAT.snore + 3), 0.03, T(4)) * Math.min(1.1, spring(t - T(BEAT.snore) + 0.05, 22, 7));
  if (pk > 0.02) { const v = pair(t) % 2; card(`pop|${v}`, 256, 256, (p) => D.fxPop(p, v), add(N, [-0.035, 0.015, 0.012]), 0.1 * pk, 0.1 * pk, { rot: v * 0.3 }); }
  word(t, "plip", "plip!", ["#ffffff", "#bff0d8"], T(BEAT.snore + 1), T(BEAT.snore + 9), add(N, [-0.13, 0.1, 0.02]), 0.11, -0.12, 140, { hand: true, nofit: true });
  // the X-RAY circle opens (85 -> 94) EXACTLY on XRAY_AT, XRAY_D across (a little overshoot), + an opening pulse ring
  if (h.xray > 0.003) {
    const k = h.xray, sc = k * (1 + 0.1 * Math.sin(Math.PI * k)), fl = q(h.flat, 8);
    card(`xray|${fl}`, 2048, 2048, (p) => D.fxXray(p, fl), XRAY_AT, XRAY_D * sc, XRAY_D * sc, { near: true, rot: -0.35 * (1 - k) * (1 - k) });
    const s = t - (W.squished - 0.12), u = clamp01(s / 0.4), ra = q((1 - u) * smooth(s / 0.06), 10);
    if (ra > 0.05 && f < 100) card(`ring|${ra}`, 512, 512, (p) => D.fxRing(p, ra, "#bfe8ff", 14), toward(XRAY_AT, depthOf(XRAY_AT) + 0.01), XRAY_D * (1.05 + 0.4 * u), XRAY_D * (1.05 + 0.4 * u), { soft: true, near: true });
  }
};

// ======================================================================================================== shot 2
const NOTES = ["TOES ON FIRE?", "FOOT IS A BANANA?", "BEES??", "HOT COLD HOT", "IS THIS A SOCK?"];
const NOTE_AT: [number, number][] = [[0.27, 0.2], [0.72, 0.15], [0.3, 0.58], [0.76, 0.36], [0.5, 0.27]]; // (QA2) BEES?? moved under the flung messengers (it hid behind ITCHY at 656)
const lineFx = (t: number) => {
  const L = lineAt(2, t), b = brainAt(2, t), f = t * FPS, Sq = at(LINE, ...SQUEEZE_L);
  // "DING!" at BRAIN HQ as the lead messenger arrives (212 -> 230) + twinkles round the sign
  // (qa1) the DING sits up-left of the BRAIN HQ sign, over the dome's shoulder: centred on the sign, fit() pulled it down ONTO
  // the sign (unreadable) and past the right edge (212-232)
  word(t, "ding", "DING!", ["#ffffff", "#ffe060"], W.brain - 0.05, W.brain + 0.5, scr(0.56, 0.19, Math.max(3, depthOf(HQ_SIGN_AT) - 2)), 1.4, -0.08, 150, { nofit: true });
  twinkles(t, W.brain - 0.05, W.brain + 0.5, at(HQ_SIGN_AT, 0, 0.1, 0.3), 1.1, 5, 51, 0.45, ["#fff6a8", "#ffffff"]);
  // "gulp!" (262) as the messengers see the shadow
  // (qa1) the messengers are off frame left in the low look-up (254-272): the gulp hugs the left edge, whole (it was cut to "lp!")
  { const G = sh(headAt(2, t, "msg2"), 0.12, 0.22); word(t, "gulp", "gulp!", ["#ffffff", "#bfe0ff"], T(259), T(276), clampIn(G, Math.min(0.3, 0.45 * fw(depthOf(G))), 0.15), 0.3, 0.1, 130, { hand: true, nofit: true }); }
  // SQUISH (293): a burst up left, a dust ring spreading on the ground, puffs out both sides; gone by 318
  burst(t, "squish", "SQUISH!", "#ffd8a8", "#fff4e4", "#e8401a", W.crush, 0.55, at(BUTT_AT, -0.2, 1.45, 1.3), 0.8, 61, -0.1);
  if (f >= BEAT.crush && f < 320) {
    const s = t - W.crush, u = clamp01(s / 0.7), a = q((1 - u) * smooth(s / 0.05), 10), r = 2.2 + 2.6 * Math.sqrt(u);
    if (a > 0.05) card(`dring|${a}`, 512, 512, (p) => D.fxDustRing(p, a, 71), [BUTT_AT[0], LINE[1] + 0.03, BUTT_AT[2] + 0.1], r, r * 0.8, { soft: true, flat: true });
    for (const sd of [-1, 1]) puffs(t, `sq${sd}`, [BUTT_AT[0] + sd * 1.25, LINE[1] + 0.18, BUTT_AT[2] + 0.7], W.crush + 0.02, 4, 0.5, 0.5, 0.75, sd > 0 ? 73 : 74, 1 - smooth((f - 312) / 7));
  }
  // HONK! on each honk pulse over the jam (alternating sides): each springs in + shrinks out; the last is gone by 358
  const hb = W.stop - 0.2;
  for (let n = Math.floor((t - hb) * 6) - 2; n <= Math.floor((t - hb) * 6); n++) {
    const t0 = hb + n / 6;
    if (n < 0 || n % 2 || t0 > W.your6 || t0 + 0.2 > T(358)) continue;
    const sd = (n >> 1) % 2 ? 1 : -1, k = env(t, t0, t0 + 0.08, 0.04, 0.1) * Math.min(1.1, spring(t - t0 + 0.02, 24, 8));
    if (k < 0.03) continue;
    const P = sh(at(cableAt(SQUEEZE_S - 0.04, 2, t), 0, 0.72, 0.25), sd * 0.32, 0.05 * ((n >> 1) % 3));
    card(`honk|${(n >> 1) % 2}`, 512, 512, (p) => D.fxImpact(p, "#fff4b0", "#fffbe4", "HONK!", "#e8402a", 81 + ((n >> 1) % 2), 100), P, 0.32 * k, 0.32 * k, { rot: sd * 0.15 });
  }
  // "?" over a jammed messenger (338 -> 358)
  const qk = env(t, T(336), T(354), 0.1, 0.15) * Math.min(1.1, spring(t - T(336), 16, 7));
  if (qk > 0.02) { const v = pair(t) % 2; card(`q|${v}`, 256, 384, (p) => D.fxQuestion(p, v), sh(headAt(2, t, "msg3"), 0.1, 0.2), 0.09 * qk, 0.135 * qk, { rot: 0.08 }); }
  // BRAIN HQ, the dead line: "hello?" by each operator (397 -> 426), the TUMBLEWEED rolling across (394 -> 459), "chirp..."
  for (let i = 0; i < 2; i++) word(t, `hello${i}`, "hello?", ["#ffffff", "#ffe0f0"], T(397 + 9 * i), T(424 + 4 * i), sh(headAt(2, t, `op${i}`), i ? -0.12 : 0.12, 0.36), 0.34, i ? 0.08 : -0.08, 130, { hand: true });
  // (qa1) r 0.15 -> 0.23: the 'nothing' gag read as a tiny scribble on the dark floor (394-459)
  if (b.tumble > 0 && b.tumble < 1) {
    const x = -1.75 + 3.5 * b.tumble, r = 0.23, hop = 0.09 * Math.abs(Math.sin(b.tumble * Math.PI * 6));
    card(`tumble|${pair(t) % 2}`, 256, 256, (p) => D.fxTumble(p, pair(t) % 2), at(BRAIN_AT, x, r + hop, 0.35), 2 * r, 2 * r, { rot: -(x + 1.75) / r });
  }
  word(t, "chirp", "chirp...", ["#ffffff", "#c8f0a0"], T(424), T(440), at(BRAIN_AT, 1.15, 0.45, 0.5), 0.32, 0.06, 120, { hand: true, nofit: true });
  // chalk dust where the sponge wipes the foot off the body map (474 -> 492)
  for (let j = 0; j < 5; j++) {
    const t0 = W.dont + j * 0.1, s = t - t0, life = 0.6;
    if (s <= 0 || s > life || f > 493) continue;
    const u = s / life, a = q((1 - u) * smooth(s / 0.06) * (1 - smooth((f - 487) / 6)), 10), sz = 0.16 + 0.16 * u;
    if (a > 0.05) card(`chalk|${j % 3}|${a}`, 512, 512, (p) => D.fxPuff(p, a, 91 + (j % 3), "#f4f4f0", "#ffffff"), at(CHART_FOOT_AT, (D.rnd(93, j) - 0.5) * 0.2 + 0.08 * u, -0.05 - 0.12 * u, 0.06), sz, sz * 0.8, { soft: true, rot: u });
  }
  // BOING! (557) as the cable springs back round; gone by 580
  burst(t, "boing", "BOING!", "#c8ffd0", "#f0fff2", "#1a9a4a", W.gone, 0.5, at(Sq, 0.55, 0.85, 0.4), 0.7, 63, 0.1);
  // electric SPARKS spraying off the thrashing cable (575 -> 676)
  const ek = Math.max(L.freak, 0.7 * L.random) * (1 - smooth((f - 666) / 10));
  if (ek > 0.03) for (let j = 0; j < 8; j++) {
    const life = 0.4, ph = (t / life + j / 8 + 0.17 * D.rnd(101, j)) % 1, cyc = Math.floor(t / life + j / 8 + 0.17 * D.rnd(101, j)), age = ph * life;
    const s0 = SQUEEZE_S + (D.rnd(102 + cyc, j) - 0.5) * 0.1, P0 = cableAt(s0, 2, t - age), an = (0.15 + 0.7 * D.rnd(103 + cyc, j)) * Math.PI;
    const v: V3 = [Math.cos(an) * 1.6, Math.sin(an) * 1.9, 0.5], P = add(P0, [v[0] * age, v[1] * age - 4 * age * age, v[2] * age + 0.15]);
    const a = Math.sin(Math.PI * ph) * ek, sz = 0.2 * a;
    if (sz > 0.01) card(`elec|${(pair(t) + j) % 2}`, 256, 256, (p) => D.fxElec(p, (pair(t) + j) % 2), P, sz, sz, { rot: an + j });
  }
  // the RANDOM nonsense NOTES: flung out of the cable to the upper frame (633 -> 678), spinning gently
  for (let i = 0; i < NOTES.length; i++) {
    const t0 = W.random - 0.35 + 0.2 * i, k = env(t, t0, T(666), 0.12, T(9));
    if (k < 0.02) continue;
    const u = smooth((t - t0) / 0.45), src = cableAt(SQUEEZE_S - 0.03 + 0.015 * i, 2, t), d = 1.6; // (QA2) was 2.6: in front of the flung messengers
    const P = lerp3(toward(src, Math.min(d, depthOf(src))), scr(NOTE_AT[i][0], NOTE_AT[i][1], d), u), w = Math.min(0.44, 0.29 * fw(d));
    card(`note|${i}`, 512, 256, (p) => D.fxNote(p, NOTES[i], 111 + i), P, w * k, w * 0.5 * k, { rot: (i % 2 ? 0.12 : -0.1) + 0.06 * Math.sin(t * 2.2 + i) + 1.5 * (1 - u) });
  }
  // speed lines on the stampede ride (684 -> 724)
  const spk = q(smooth((f - 684) / 8) * (1 - smooth((f - 714) / 10)), 8);
  if (spk > 0.05 && f < 726) { const v = pair(t) % 2, d = 1.0; card(`speed|${v}|${spk}`, 1024, 1024, (p) => D.alpha(p, spk, () => D.fxSpeed(p, v)), scr(0.5, 0.5, d), fw(d) * 1.5, fw(d) * (16 / 9) * 1.2, { soft: true, near: true }); }
  // BRAIN HQ in chaos: paper slips raining (728 -> the cut) in lanes clear of the operators' faces, smoking headsets
  const rk = smooth((f - 726) / 12);
  if (rk > 0.01) {
    const lanes = [-1.75, -1.5, -0.45, -0.15, 0.15, 0.45, 0.7, 1.55, 1.8];
    for (let j = 0; j < 14; j++) {
      const per = 1.3 + 0.5 * D.rnd(121, j), u = ((t / per) + D.rnd(122, j)) % 1, x = lanes[j % lanes.length] + 0.12 * Math.sin(t * 3 + j), z = -0.6 + 1.6 * D.rnd(123, j);
      const y = 2.9 - 2.9 * u, s = 0.15 * rk * Math.min(1, (1 - u) * 8, u * 8) * (0.8 + 0.4 * D.rnd(124, j));
      if (s > 0.01) card(`slip|${j % 3}`, 128, 96, (p) => D.fxSlip(p, j % 3), at(BRAIN_AT, x, y, z), s, s * 0.75, { rot: Math.sin(t * 5 + j * 2) * 0.8 });
    }
    for (let i = 0; i < 2; i++) {
      const a = q(0.85 * smooth((f - 736) / 10), 8), v = pair(t + i * 0.07) % 2;
      if (a > 0.05) card(`smoke|${v}|${a}`, 256, 384, (p) => D.fxSmoke(p, a, v * 1.3, "#c8c0c8"), sh(headAt(2, t, `op${i}`), i ? 0.15 : -0.15, 0.34), 0.16, 0.24, { soft: true });
    }
  }
};

// ======================================================================================================== shot 3
const peakFx = (t: number) => {
  const k = peakAt(3, t), f = t * FPS, v = pair(t) % 2, s0 = t - T(BEAT.peak);
  const H = headAt(3, t, "bean"), dH = depthOf(H), F = footAt(3, t);
  // "PINS & NEEDLES!" BELOW his head, across his torso, left of the pincushion foot (clear of the meme face, the static
  // hair + its lightning, and the foot); its top edge kept under his chin
  const pk = Math.min(1.1, spring(s0 + 0.05, 20, 6)) * (1 - smooth((f - 826) / 9));
  if (s0 >= -0.01 && pk > 0.02) {
    const d = Math.max(0.7, dH - 0.25), zw = fw(d) * 0.56, zh = zw * 0.475;
    const C0 = scr(0.36, 0.64, d), chin = upTo(C0, add(H, [0, -0.36, 0])), C = sh(C0, 0, Math.min(0, chin - zh / 2));
    card(`pins|${v}`, 1600, 760, (p) => D.fxPins(p, v), C, zw * pk, zh * pk, { rot: -0.05 + (v ? 0.012 : -0.012) });
  }
  // crackling sparks round the pincushion foot (787 -> 848, easing off from the settle)
  const ck = (f < BEAT.peak ? 0 : 1) * (1 - 0.5 * smooth((f - 826) / 6)) * (1 - smooth((f - 836) / 12));
  if (ck > 0.03) for (let j = 0; j < 6; j++) {
    const n = pair(t) + j * 7, a = D.rnd(131, n) * Math.PI * 2, r = 0.09 + 0.06 * D.rnd(132, n), sz = (0.06 + 0.04 * D.rnd(133, n)) * ck;
    card(`elec|${(n + j) % 2}`, 256, 256, (p) => D.fxElec(p, (n + j) % 2), toward(sh(F, Math.cos(a) * r * 1.2, Math.sin(a) * r * 0.8), depthOf(F) - 0.05), sz, sz, { rot: a });
  }
  // needles + pins flying off the foot (788 -> 840)
  for (let j = 0; j < 8; j++) {
    const t0 = T(788) + j * 0.17, s = t - t0, life = 0.4;
    if (s <= 0 || s > life || f > 842) continue;
    const u = s / life, sd = j % 2 ? 1 : -1, an = sd > 0 ? -0.9 + 1.4 * D.rnd(141, j) : Math.PI + 0.6 - 1.0 * D.rnd(141, j);
    const vx = Math.cos(an) * 0.9, vy = Math.sin(an) * 0.9 + 0.5, P = sh(F, vx * s, vy * s - 2.2 * s * s), sc = Math.sin(Math.PI * Math.min(1, u * 1.3)) * (u > 0.7 ? 1 - smooth((u - 0.7) / 0.3) : 1);
    const ang = Math.atan2(vy - 4.4 * s, vx) + 2.5 * s * sd;
    if (sc > 0.03) card(j % 3 === 1 ? "pin" : "needle", 256, 64, j % 3 === 1 ? (p) => D.fxPin(p) : D.fxNeedle, toward(P, depthOf(F) - 0.06), 0.1 * sc, 0.025 * sc, { rot: ang });
  }
  // hop dust puffs at each landing (811 / 821 / 831)
  for (const fl of [811, 821, 831]) puffs(t, `hop${fl}`, at(ROOM, BEAN_UP_L[0], 0.05, BEAN_UP_L[2] + 0.12), T(fl), 2, 0.12, 0.16, 0.3, fl, 1 - smooth((f - 838) / 4));
  // "?!" at THE TURN (846 -> 856), beside his head (clamped into the frame as the camera slides down to the foot)
  const qk = env(t, W.now - 0.08, T(853), 0.08, T(4)) * Math.min(1.1, spring(t - W.now + 0.1, 18, 7));
  if (qk > 0.02) card(`qex|${v}`, 384, 384, (p) => D.fxQEx(p, v), clampIn(sh(H, 0.36, 0.1), 0.18, 0.18), 0.16 * qk, 0.16 * qk, { rot: 0.1 });
  // the X-RAY circle 2 opens (858 -> 866) EXACTLY on XRAY2_AT, XRAY2_D across; the cable inside fizzes (4 drawings, 3-frame holds)
  if (k.xray > 0.003) {
    const sc = k.xray * (1 + 0.08 * Math.sin(Math.PI * k.xray)), ph = Math.floor(f / 3) % 4;
    card(`xray2|${ph}`, 2048, 2048, (p) => D.fxXray2(p, ph), XRAY2_AT, XRAY2_D * sc, XRAY2_D * sc, { near: true, rot: -0.3 * (1 - k.xray) * (1 - k.xray) });
  }
};

// ======================================================================================================== shot 4
const itFx = (t: number) => {
  const s = itAt(4, t), f = t * FPS;
  // tidy tingles marching along the cable on the back wall (902 -> 978)
  const tk = s.tingle * (1 - smooth((f - 968) / 10));
  if (tk > 0.03) for (let i = 0; i < 12; i++) {
    const x = -2.2 + ((i * 0.37 + 0.55 * t) % 4.4), tw = 0.75 + 0.25 * Math.sin(t * 9 + i * 1.7), sz = 0.085 * tk * tw;
    card(`tingle|${(pair(t) + i) % 2}`, 256, 256, (p) => D.fxSpark(p, (pair(t) + i) % 2 ? "#ffe880" : "#fff8d0"), at(IT, x, IT_CABLE.y + 0.01, IT_CABLE.z + IT_CABLE.r + 0.03), sz, sz, { rot: 0.4 * ((pair(t) + i) % 2) });
  }
  // the green "✓ OK" STAMP thumps onto the diagnostic monitor's corner (924 -> 950)
  const sk = env(t, W.damage - 0.04, T(944), 0.05, T(8)), sb = t - W.damage + 0.04, big = 1 + 0.7 * Math.exp(-14 * Math.max(0, sb)) * (sb > 0 ? 1 : 0);
  if (sk > 0.02) card("stamp", 512, 512, D.fxStamp, at(DIAG_AT, 0.17, 0.12, 0.06), 0.17 * sk * big, 0.17 * sk * big, { rot: -0.25 });
  // coffee steam off his mug (893 -> 975), gone while he sips
  const ck = q(smooth((f - 893) / 8) * (1 - smooth((f - 966) / 9)) * (1 - s.sip), 8);
  if (ck > 0.05) { const v = pair(t) % 2; card(`steam|${v}|${ck}`, 256, 384, (p) => D.fxSteam(p, ck, v * 1.4), add(handAt(4, t, "it"), [0.0, 0.13, 0.02]), 0.08, 0.12, { soft: true }); }
};

// ======================================================================================================== shot 5
const endFx = (t: number) => {
  const e = endAt(5, t), f = t * FPS, F = footAt(5, t);
  // "click!" on "off" (1023) and on "on" (1031): upper right, away from BEAN's face and the TV
  for (const [f0, f1, key] of [[BEAT.off - 0.5, BEAT.off + 4, "click1"], [BEAT.on - 0.5, BEAT.on + 5, "click2"]] as [number, number, string][]) {
    const k = env(t, T(f0), T(f1), 0.05, 0.12);
    if (k > 0.02) card(`w|${key}`, 512, 256, (p) => D.fxWord(p, "click!", ["#ffffff", key === "click1" ? "#9ab8ff" : "#ffe08a"], key === "click1" ? 0 : 1.3, 150), scr(0.8, 0.2, 1.6), fw(1.6) * 0.3 * k, fw(1.6) * 0.15 * k, { rot: key === "click1" ? -0.1 : 0.1 });
  }
  // the foot's status LED on the ankle: blinking red while offline, steady green from the boot
  const boot = e.boot, red = Math.floor(f / 15) % 2 ? 0.55 : 1, led = q(boot > 0.5 ? 1 : red, 4), col = boot > 0.5 ? "#4aff7a" : "#ff3a3a";
  if (f >= 1006) card(`led|${col}|${led}`, 128, 128, (p) => D.fxLed(p, col, led), add(F, FOOT_LED), 0.05, 0.05, { soft: true });
  // the startup CHIME: four notes rising off the foot (1037 -> 1072)
  for (let i = 0; i < 4; i++) {
    const t0 = W.again + 0.08 + 0.14 * i, s = t - t0, life = 1.2;
    if (s <= 0 || s > life) continue;
    const u = s / life, k = Math.min(1.1, spring(s, 18, 7)) * (1 - smooth((u - 0.65) / 0.35)), sd = i % 2 ? 1 : -1;
    const col = ["#ffd23a", "#7ad8ff", "#ff8ad8", "#8aff9a"][i];
    if (k > 0.03) card(`music|${i}`, 256, 256, (p) => D.fxMusic(p, col, i % 2), add(F, [0.04 + sd * 0.07 + 0.05 * u + 0.012 * Math.sin(s * 8), 0.12 + 0.3 * u, 0.05]), 0.075 * k, 0.075 * k, { rot: sd * 0.15 });
  }
  // "✓ READY" over the foot (1046 -> 1074)
  const rk = env(t, T(1046), T(1066), 0.12, T(8)) * Math.min(1.1, spring(t - T(1046), 16, 7));
  if (rk > 0.02) card("ready", 512, 192, D.fxReady, toward(add(F, [0.06, 0.2, 0.04]), depthOf(F) - 0.08), 0.24 * rk, 0.09 * rk, { rot: -0.06 });
  // toe-wiggle motion lines (1046 -> 1076), two drawings at ~4 Hz
  const wk = env(t, T(1046), T(1072), 0.1, T(5));
  if (wk > 0.03) { const v = Math.floor(f / 4) % 2; card(`wig|${v}`, 256, 256, (p) => D.fxWiggle(p, v), add(F, FOOT_TOES), 0.09 * wk, 0.09 * wk, { rot: -0.3 }); }
  // a sparkle on the thumbs-up (1060 -> 1074)
  twinkles(t, T(BEAT.thumbs), T(1070), add(handAt(5, t, "bean"), [0, 0.08, 0.06]), 0.07, 4, 151, 0.07, ["#ffffff", "#fff6a8"]);
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  OUT = [];
  setView(id, t, cam);
  if (id === 1) hookFx(t);
  else if (id === 2) lineFx(t);
  else if (id === 3) peakFx(t);
  else if (id === 4) itFx(t);
  else if (id === 5) endFx(t);
  void IT; void XRAY_L;
  return OUT;
};
