// OWNER: props/fx agent. Every EFFECT card (unlit Canvas2D cards, camera-facing): (shot 1) the ear-pain zigzags round
// BEAN's ears, the round X-RAY CUTAWAY on his head (the portal 0 out face: centred EXACTLY 5 cm in front of EAR_AT,
// XRAY_D across, hi-res: a cross-section with the canal, the glowing drum at its centre, the tiny room + door, the dotted
// SECRET TUNNEL tracing down to THROAT, a "SECRET" tag); (shot 2) the "YOU ARE HERE" pulse rings + the THROAT twinkle on
// the map, squeeze squeak lines + "squeak!" on the tunnel mouth, "clack!" on the sign flip, "bye!" bubbles drifting off
// with the leaving outside molecules + a "brrr" on the ones left, the drum's strain lines + "BOING!" on "balloon", the
// giant "YAAAWN" letters rolling up out of the tunnel mouth, "GULP!", the "SNAP!" burst + action lines round the mouth,
// "WHEEE!" + speed lines on the slide ride; (shot 3) the giant "POP!" across the top, the CORK shooting out of BEAN's
// ear, a puff + pressure rings behind his head (two-drawing buzz, never a strobe); (shot 4) a soft "ahh" + the level's
// tick sparkle; (shot 5) "PFFF" by the doctor's cheeks, the wig POWDER PUFF, the date stone glint, the eureka "!", the
// patient's "PFFF", the comic green PUS BLOB in flight (pusAt: ear -> over the ducking doctor -> book; stretched along
// its screen velocity) + "SPLORT!" + droplets at the ear, its squash onto the page + droplets + "SPLAT!"; (shot 6) a
// "ding" twinkle on the attendant's smile, a single sweat drop on BEAN when he looks down at the pudding.
// RULES: no pops (every card scales or fades in/out with env / spring), pure functions of (id, t) (seeded; drawing
// variants on frame PAIRS), every effect is GONE before its shot's outgoing cut / dissolve / portal push, cards stay
// clear of faces (beside heads, behind BEAN's card at the peak) and >= 0.6 m off the lens (except the x-ray cutaway:
// portal 0 dives into it on purpose). Drawings: fx_draw.ts.
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, BEAT, FPS, W, SHOTS, XRAY_D, BOLOGNA, camAt, clamp01, smooth, hookAt, earAt, peakAt, balAt, bolAt, endAt } from "./story";
import { DOOR_AT, DOOR_R, DRUM_AT, DRUM_R, OPENING_AT, OUT_BOX, drumTop } from "./ear";
import { headAt, EAR_AT, PATIENT_EAR, molsAt } from "./cast";
import { MAP_AT, MAP_SIZE, SPLAT_AT, SPLAT_R, DATE_AT, DATE_SIZE, LEVEL_AT, SIGN_AT } from "./props";
import { MAP_W, MAP_H, MAP_HERE, MAP_THROAT } from "./props_tex";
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
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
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
/** P moved along its view ray to depth d (same screen position) */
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
const spark = (col: string, P: V3, s: number, rot: number) => card(`efx|spark|${col}`, 256, 256, (p) => D.fxSpark(p, col), P, s, s, { rot });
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
const word = (t: number, key: string, text: string, cols: string[], t0: number, t1: number, P: V3, w: number, rot = 0, size = 150) => {
  const k = env(t, t0, t1, 0.1, 0.18);
  if (k < 0.02) return;
  const ph = pair(t) % 2;
  card(`efx|w|${key}|${ph}`, 512, 256, (p) => D.fxWord(p, text, cols, ph * 1.3, size), fit(P, w, w / 2), w * k, w * 0.5 * k, { rot });
};
/** a burst (impact star + lettering) with action lines behind it */
const burst = (t: number, key: string, text: string, col: string, inner: string, txt: string, tb: number, hold: number, P: V3, w: number, seed: number, rot = -0.08, lines = true) => {
  const s0 = t - tb, k = env(t, tb - 0.04, tb + hold, 0.04, 0.18) * (s0 > -0.04 ? Math.min(1.12, spring(s0 + 0.06, 22, 7)) : 0);
  if (k < 0.02) return;
  const Q = fit(P, w, w);
  if (lines) card(`efx|lines|${key}`, 512, 512, (p) => D.fxLines(p, seed), toward(Q, depthOf(Q) + 0.04), w * 1.45 * k, w * 1.45 * k, { rot: 0.2 });
  card(`efx|${key}`, 512, 512, (p) => D.fxImpact(p, col, inner, text, txt, seed, text.length > 5 ? 92 : 112), Q, w * k, w * k, { rot: rot + 0.04 * Math.sin(t * 30) });
};

// ======================================================================================================== shot 1
const hookFx = (t: number) => {
  const h = hookAt(1, t), H = headAt(1, t, "bean");
  // ear-pain zigzags either side of his head while he winces (gone by "secret" 56)
  const zk = h.wince * Math.min(1.08, spring(t - T(BEAT.wince) - 0.05, 18, 7));
  if (zk > 0.03) for (const sd of [-1, 1]) {
    const v = (pair(t) + (sd > 0 ? 1 : 0)) % 2, s = (sd < 0 ? 0.15 : 0.12) * zk;
    card(`efx|zig|${v}`, 256, 256, (p) => D.fxZig(p, v), fit(add(H, [sd * 0.24, 0.07, 0.06]), s, s), sd * s, s, { rot: sd * 0.15 });
  }
  // the X-RAY CUTAWAY (58): springs open centred 5 cm in front of his ear; the tunnel traces on hookAt.tunnel
  if (h.xray > 0.003) {
    const k = Math.min(1.06, spring(t - T(BEAT.xray) + 0.02, 14, 6.5)), tn = q(h.tunnel, 24);
    card(`efx|xray|${tn}`, 2048, 2048, (p) => D.fxXray(p, tn), add(EAR_AT, [0, 0, 0.05]), XRAY_D * k, XRAY_D * k, { near: true });
  }
};

// ======================================================================================================== shot 2
const mapPt = (px: number, py: number, dz = 0.03): V3 => [MAP_AT[0] + (px / MAP_W - 0.5) * MAP_SIZE[0], MAP_AT[1] + (0.5 - py / MAP_H) * MAP_SIZE[1], MAP_AT[2] + dz];
const earFx = (t: number) => {
  const e = earAt(2, t), f = t * FPS;
  // the YOU ARE HERE pulse rings (142 -> ~196), the THROAT twinkle when the route arrives (170)
  for (let r = 0; r < 4; r++) {
    const t0 = T(BEAT.land) + 0.1 + r * 0.42, s = t - t0, life = 0.7;
    if (s <= 0 || s > life || f > 198) continue;
    const u = s / life, a = q(0.9 * (1 - u) * (1 - smooth((f - 192) / 6)), 10), sz = 0.07 + 0.22 * u;
    if (a > 0.03) card(`efx|pulse|${a}`, 256, 256, (p) => D.fxPulse(p, a), mapPt(MAP_HERE[0], MAP_HERE[1]), sz, sz, { soft: true });
  }
  twinkles(t, W.throat - 0.05, W.throat + 0.45, mapPt(MAP_THROAT[0] + 40, MAP_THROAT[1] - 10, 0.05), 0.1, 4, 5, 0.09);
  // the squeeze (228): squeak lines on the mouth's left side + a "squeak!"
  const sq = env(t, W.squeezed - 0.08, W.squeezed + 0.5, 0.08, 0.18);
  if (sq > 0.02) {
    const v = pair(t) % 2, P = fit(add(DOOR_AT, [-DOOR_R + 0.02, 0.06, 0.1]), 0.26, 0.26);
    card(`efx|squeak|${v}`, 256, 256, (p) => D.fxSqueak(p, v), P, 0.26 * sq, 0.26 * sq, { rot: 0.05 });
  }
  word(t, "squeak", "squeak!", ["#ffffff", "#ffb0c8"], W.squeezed - 0.03, W.squeezed + 0.22, add(DOOR_AT, [-0.3, 0.9, 0.15]), 0.42, 0.1, 140);
  // the sign flips CLOSED (239): "clack!" (gone before the camera leaves at 252)
  word(t, "clack", "clack!", ["#ffffff", "#ffd27a"], W.shut + 0.02, W.shut + 0.28, add(SIGN_AT, [0.36, 0.2, 0.08]), 0.34, -0.1, 140);
  // "bye!" bubbles: three, each born on a leaving OUTSIDE molecule, drifting up toward the opening as it fades
  for (let j = 0; j < 3; j++) {
    const t0 = W.outside - 0.05 + j * 0.38, life = 0.75, s = t - t0;
    if (s <= 0 || s > life + 0.2) continue;
    const ms = molsAt(2, t0).filter((m) => m.side === "out");
    const m = ms.length ? ms.reduce((a, b) => (b.a < a.a || (b.a === a.a && b.i > a.i) ? b : a)) : null;
    const P0: V3 = m ? m.p : [(OUT_BOX.x0 + OUT_BOX.x1) / 2, (OUT_BOX.y0 + OUT_BOX.y1) / 2, (OUT_BOX.z0 + OUT_BOX.z1) / 2];
    const P = lerp3(add(P0, [0.08, 0.2, 0.05]), OPENING_AT, 0.3 * smooth(s / (life + 0.2)));
    const k = env(t, t0, t0 + life, 0.1, 0.2), ph = pair(t) % 2;
    if (k > 0.02) card(`efx|bye|${ph}`, 512, 320, (p) => D.fxBubble(p, "bye!", ph * 1.4), P, 0.3 * k, 0.1875 * k, { rot: 0.08 * (j % 2 ? 1 : -1) });
  }
  // "brrr" on the few left behind (once thinned; gone before the camera leaves the canal at 356)
  const bk = env(t, W.thinner - 0.1, T(352), 0.15, 0.15);
  if (bk > 0.02) {
    const left = molsAt(2, t).filter((m) => m.side === "out" && m.a > 0.99).sort((a, b) => Math.abs(a.p[0] - DRUM_AT[0]) - Math.abs(b.p[0] - DRUM_AT[0])).slice(0, 2); // (qa1) the two nearest the frame centre (the edge one cut its "brrr" in half)
    left.forEach((m, i) => {
      const ph = q((t * 9 + i * 2) % 6.283, 4), jit = 0.006 * Math.sin(t * 80 + i);
      card(`efx|brr|${ph}`, 512, 256, (p) => D.fxBrr(p, ph), add(m.p, [(m.p[0] > DRUM_AT[0] ? -0.2 : 0.2) + jit, 0.14, 0.05]), 0.26 * bk, 0.13 * bk, { rot: 0.05 });
    });
  }
  // the drum STRAINS (455 -> 492): white creak lines at the hoop's sides; "BOING!" on "balloon" (492)
  const ck = env(t, W.eardrum2, W.balloon - 0.05, 0.2, 0.15) * clamp01(e.bulge * 2);
  if (ck > 0.02) for (const sd of [-1, 1]) {
    const v = (pair(t) + (sd > 0 ? 1 : 0)) % 2, P: V3 = [DRUM_AT[0] + sd * (DRUM_R + 0.18), DRUM_AT[1] + 0.12 + 0.2 * e.bulge, DRUM_AT[2] + 0.5];
    card(`efx|strain|${v}`, 256, 256, (p) => D.fxStrain(p, v), P, sd * 0.3 * ck, 0.3 * ck, { rot: sd * (0.5 + 0.05 * Math.sin(t * 40)) });
  }
  const top = drumTop(2, t);
  burst(t, "boing", "BOING!", "#ffb0d8", "#ffe8f4", "#e8247a", W.balloon - 0.02, 0.45, add(top, [0.75, 0.3, 0.4]), 0.55, 3, -0.12);
  // the YAAAWN (527 -> 548): letters roll up out of the tunnel mouth one by one, wobbling, into a row
  "YAAAWN".split("").forEach((ch, i) => {
    const t0 = W.yawn - 0.12 + i * 0.05, s = t - t0, life = Math.min(0.95 - i * 0.04, W.swallow - 0.25 - t0); // (cam) all out before GULP! (548)
    if (s <= 0 || s > life + 0.2) return;
    const u = clamp01(s / life), k = env(t, t0, t0 + life, 0.12, 0.2);
    if (k < 0.02) return;
    // (qa1) each letter rises out of the mouth into its own slot of a word row ABOVE the stencil and BELOW the
    // top-left watermark (it used to drift up-left into the watermark, the letters piled on one another)
    const go = smooth(u / 0.6);
    const P: V3 = [DOOR_AT[0] + ((i - 2.5) * 0.16 - 0.02) * go + 0.02 * Math.sin(u * 7 + i), DOOR_AT[1] + 0.05 + 1.0 * go + 0.03 * Math.sin(s * 5 + i), DOOR_AT[2] + 0.35 + 0.4 * go];
    const sz = (0.1 + 0.13 * smooth(u / 0.5)) * k;
    card(`efx|yawn|${ch}`, 256, 320, (p) => D.fxLetter(p, ch, ["#ffffff", "#d8b8ff", "#9a6ae0"]), P, sz, sz * 1.25, { rot: 0.25 * Math.sin(s * 6 + i * 1.3) });
  });
  // GULP! (548): a burst up-left of the mouth
  burst(t, "gulp", "GULP!", "#ffd8a0", "#fff4dc", "#d86a1a", W.swallow, 0.4, add(DOOR_AT, [0.28, 1.05, 0.3]), 0.5, 5, 0.08);
  // SNAP! (584): action lines round the mouth (its centre stays clear) + the lettering up-left
  const sn = env(t, T(BEAT.snap) - 0.03, T(BEAT.snap) + 0.4, 0.04, 0.2) * Math.min(1.1, spring(t - T(BEAT.snap) + 0.05, 20, 7));
  if (sn > 0.02) card(`efx|lines|snapring|${pair(t) % 2}`, 512, 512, (p) => D.fxLines(p, 11 + (pair(t) % 2), "#ffffff", 175), add(DOOR_AT, [0, 0, 0.12]), 1.5 * sn, 1.5 * sn, { rot: 0.1 });
  burst(t, "snap", "SNAP!", "#ffe14a", "#fff8c8", "#ff3a4a", T(BEAT.snap), 0.4, add(DOOR_AT, [-0.2, 0.98, 0.3]), 0.52, 7, -0.1, false);
  // WHEEE! (612 -> 632) by the mouth as the crowd streams in; then the ride: speed lines + a little "wheee!" (gone 651)
  word(t, "wheee", "WHEEE!", ["#ffffff", "#9af0ff"], W.air3 - 0.05, W.through - 0.15, add(DOOR_AT, [-0.15, 0.98, 0.35]), 0.6, -0.08, 130);
  const rk = env(t, T(628), T(646), 0.2, T(5));
  if (rk > 0.02 && f < 652) {
    const a = q(rk * 0.8, 10), v = pair(t) % 3;
    card(`efx|speed|${v}|${a}`, 1024, 1024, (p) => D.fxSpeed(p, v, a), scr(0.5, 0.48, 0.8), fw(0.8) * 1.35, fw(0.8) * 1.35, { soft: true, rot: t * 0.6 });
    const wk = env(t, T(634), T(645), 0.1, T(5));
    if (wk > 0.02) { const ph = pair(t) % 2; card(`efx|w|wheee2|${ph}`, 512, 256, (p) => D.fxWord(p, "wheee!", ["#ffffff", "#ffe08a"], ph * 1.3, 130), scr(0.66, 0.3, 0.9), fw(0.9) * 0.42 * wk, fw(0.9) * 0.21 * wk, { rot: -0.15 }); }
  }
};

// ======================================================================================================== shot 3
const peakFx = (t: number) => {
  const s0 = t - T(BEAT.peak), v = pair(t) % 2, f = t * FPS;
  if (s0 < -0.01 || f >= 676) return;
  // everything is gone by 676 (the dissolve out starts there): out-ramp 668 -> 675
  const out = 1 - smooth((f - 668) / 7), kin = Math.min(1.1, spring(s0 + 0.04, 22, 6)) * out;
  const K = EAR_AT, dK = depthOf(K), pk = peakAt(3, t);
  void pk;
  // pressure rings expanding off his ear, BEHIND his card (they ring him, never cross his face)
  for (let r = 0; r < 3; r++) {
    const s = s0 - r * 0.1;
    if (s <= 0) continue;
    const u = clamp01(s / 0.5), a = q((1 - u) * out, 10), sz = 0.1 + 1.0 * u;
    if (a > 0.03) card(`efx|ring|${a}`, 512, 512, (p) => D.fxRing(p, a), toward(K, dK + 0.3), sz, sz, { soft: true, rot: r });
  }
  // action lines at the ear, well behind his card (they poke out round his head)
  const lk = env(t, T(BEAT.peak) - 0.01, T(666), 0.04, 0.15) * out;
  if (lk > 0.02) {
    card(`efx|lines|pop${v}`, 512, 512, (p) => D.fxLines(p, 5 + v, "#ffffff"), toward(K, dK + 0.3), 0.8 * lk, 0.8 * lk, { rot: 0.3 });
  }
  // the CORK: shoots out of his ear to screen right + up, spinning (off frame in ~7 frames)
  const sc = s0 + 0.05;
  if (sc > 0 && sc < 0.45) {
    const P = sh(toward(K, dK - 0.05), 1.45 * sc, 0.55 * sc - 0.6 * sc * sc), k = smooth(sc / 0.05);
    card(`efx|cork|${v}`, 256, 256, (p) => D.fxCork(p, v), P, 0.09 * k, 0.09 * k, { rot: 0.4 + sc * 14 });
  }
  // POP! across the top (below the watermark row, above his blown-up hair), springs in on the cut, two drawings
  const zw = fw(1.0) * 0.74;
  card(`efx|pop|${v}`, 1600, 560, (p) => D.fxPop(p, v), scr(0.58, 0.2, 1.0), zw * kin, zw * 0.35 * kin, { rot: -0.05 + (v ? 0.015 : -0.015) });
};

// ======================================================================================================== shot 4
const balFx = (t: number) => {
  const b = balAt(4, t);
  // a soft "ahh" under the calm drum (gone before the portal push carries it off frame)
  const ak = env(t, W.balanced + 0.05, T(694), 0.2, 0.25); // (cam) out before the portal 1 dissolve (706)
  if (ak > 0.02) {
    const ph = q((t * 2.5) % 6.283, 4), P = fit(add(DRUM_AT, [-0.25, -0.55, 0.75]), 0.44, 0.22);
    card(`efx|ahh|${ph}`, 512, 256, (p) => D.fxWord(p, "ahh", ["#ffffff", "#ffd8b0"], ph, 150), P, 0.44 * ak, 0.22 * ak, { rot: -0.06 });
  }
  // the level's tick: a sparkle on the bubble as it centres
  if (b.level > 0.5) twinkles(t, W.balanced + 0.2, W.balanced + 0.6, add(LEVEL_AT, [0, 0.02, 0.08]), 0.08, 3, 9, 0.09, ["#ffffff", "#c8ffb0"]);
};

// ======================================================================================================== shot 5
/** the pus blob's centre in flight at (id,t): a cartoon arc from the patient's ear up + over the ducking doctor's head
 *  and down onto the book page (quadratic bezier, bolAt.pus 0..1); null when not flying */
const PUS_C: V3 = [BOLOGNA[0] - 0.35, BOLOGNA[1] + 2.05, BOLOGNA[2] - 1.385];
const pusPt = (u: number): V3 => {
  const A = PATIENT_EAR, B = SPLAT_AT, s = 1 - u;
  return [s * s * A[0] + 2 * s * u * PUS_C[0] + u * u * B[0], s * s * A[1] + 2 * s * u * PUS_C[1] + u * u * B[1], s * s * A[2] + 2 * s * u * PUS_C[2] + u * u * B[2]];
};
export const pusAt = (id: number, t: number): V3 | null => {
  const u = bolAt(id, t).pus;
  if (u <= 0.001 || u >= 0.999) return null;
  return pusPt(u);
};
const bolFx = (t: number) => {
  const b = bolAt(5, t), f = t * FPS;
  const Hd = headAt(5, t, "doctor"), Hp = headAt(5, t, "patient");
  // the doctor's BLOW (822): "PFFF" beside his ballooned cheeks (screen right of his head, left of the patient)
  word(t, "pfff", "PFFF", ["#ffffff", "#ff9a8a"], W.blow + 0.02, W.its2 - 0.25, sh(Hd, 0.36, 0.08), 0.4, 0.12, 150);
  // the WIG POWDER PUFF (822 -> 845): soft white puffs bursting up round the popped wig, drifting + fading
  for (let j = 0; j < 4; j++) {
    const t0 = W.blow + 0.08 + j * 0.05, s = t - t0, life = 0.75;
    if (s <= 0 || s > life) continue;
    const u = s / life, a = q((1 - u * u) * smooth(s / 0.06), 10), sd = j % 2 ? 1 : -1;
    const P = sh(add(Hd, [0, 0.16, 0.06]), sd * (0.08 + 0.18 * u) * (0.6 + 0.4 * D.rnd(3, j)), 0.05 + 0.22 * u * (0.7 + 0.5 * D.rnd(4, j)));
    const sz = (0.16 + 0.22 * u) * (0.8 + 0.4 * D.rnd(5, j));
    if (a > 0.03) card(`efx|puff|${j % 2}|${a}`, 512, 512, (p) => D.fxPuff(p, a, 3 + (j % 2)), pull(P, 0.05), sz, sz * 0.85, { soft: true, rot: sd * u * 0.6 });
  }
  // the date stone GLINT (907): a twinkle on its upper right corner + one in the middle
  twinkles(t, T(BEAT.date) - 0.05, T(BEAT.date) + 0.55, add(DATE_AT, [DATE_SIZE[0] * 0.4, DATE_SIZE[1] * 0.35, 0.05]), 0.12, 3, 11, 0.16, ["#ffffff", "#fff6a8"]);
  // the eureka "!" over the doctor (954)
  const ek = env(t, W.invented - 0.05, W.to2 - 0.25, 0.08, 0.2) * Math.min(1.1, spring(t - W.invented + 0.05, 18, 7));
  if (ek > 0.02) { const v = pair(t) % 2; card(`efx|bang|${v}`, 256, 384, (p) => D.fxBang(p, v), fit(add(Hd, [0.04, 0.32, 0.05]), 0.13, 0.2), 0.13 * ek, 0.195 * ek, { rot: 0.1 }); }
  // the PATIENT's PFFF (983): screen right of his head, away from the doctor
  word(t, "pfff2", "PFFF", ["#ffffff", "#ffb0a0"], W.blow2 + 0.02, T(BEAT.pus) - 0.12, sh(Hp, 0.36, 0.1), 0.36, -0.12, 150);
  // SPLORT! (990) up-right of his sore ear + green droplets spraying from it
  burst(t, "splort", "SPLORT!", "#c8f080", "#f4ffe0", "#3aa828", T(BEAT.pus), 0.28, sh(PATIENT_EAR, 0.3, 0.38), 0.4, 9, 0.12);
  const spray = (t0: number, C: V3, n: number, seed: number, up: number, size: number, life = 0.4) => {
    for (let j = 0; j < n; j++) {
      const s = t - t0 - 0.02 * j;
      if (s <= 0 || s > life) continue;
      const a = Math.PI * (0.15 + 0.7 * D.rnd(seed, j)), vx = Math.cos(a) * (0.5 + 0.4 * D.rnd(seed, j + 9)), vy = Math.sin(a) * up;
      const k = smooth(s / 0.05) * (1 - smooth((s - 0.625 * life) / (0.375 * life)));
      const P = sh(C, vx * s, vy * s - 2.2 * s * s);
      if (k > 0.03) card("efx|drop", 128, 128, (p) => D.fxDrop(p), P, size * k, size * k, { rot: Math.atan2(vy - 4.4 * s, vx) - Math.PI / 2 });
    }
  };
  spray(T(BEAT.pus), toward(PATIENT_EAR, depthOf(PATIENT_EAR) - 0.05), 5, 13, 1.0, 0.04);
  // the BLOB in flight: stretched along its screen velocity
  const P = pusAt(5, t);
  if (P) {
    const P2 = pusPt(Math.min(1, b.pus + 0.04)), P1 = pusPt(Math.max(0, b.pus - 0.04)), vel: V3 = [P2[0] - P1[0], P2[1] - P1[1], P2[2] - P1[2]];
    const st = q(1 + Math.min(0.9, 6 * Math.hypot(...vel)), 10), k = smooth(b.pus / 0.12);
    card(`efx|pus|${st}`, 512, 512, (p) => D.fxPus(p, st), P, 0.14 * k, 0.14 * k, { rot: scrAngle(vel) });
  }
  // ...then it SQUASHES onto the page (999 -> 1002) as the decal spreads, droplets, "SPLAT!" (gone by 1010)
  const sq = t - T(BEAT.splat);
  if (sq >= -0.01 && sq < 0.12) {
    const k = 1 - smooth(sq / 0.12);
    card("efx|pus|squash", 512, 512, (p) => D.fxPus(p, 1.9), add(SPLAT_AT, [0, 0.015, 0]), 0.2 * k + 0.05, 0.07 * k + 0.01);
  }
  spray(T(BEAT.splat), toward(SPLAT_AT, depthOf(SPLAT_AT) - 0.05), 4, 17, 0.8, 0.035, 0.06); // (cam) out before the portal 2 dissolve (1002)
  // SPLAT! sits just BELOW + right of the splat on screen (under the caption band, clear of every face), (cam) a quick
  // punch gone by the portal 2 dissolve (1002)
  const pk = env(t, T(BEAT.splat) - 0.03, T(BEAT.splat) + 0.02, 0.03, 0.06) * Math.min(1.12, spring(t - T(BEAT.splat) + 0.05, 22, 7));
  if (pk > 0.02 && f < BEAT.portal2 + 8) card("efx|splat", 512, 512, (p) => D.fxImpact(p, "#a8e060", "#eaffd0", "SPLAT!", "#2a9a1a", 15, 112), toward(sh(SPLAT_AT, 0.06, -0.24), depthOf(SPLAT_AT) - 0.1), 0.3 * pk, 0.3 * pk, { rot: -0.12 });
};

// ======================================================================================================== shot 6
const endFx = (t: number) => {
  const e = endAt(6, t);
  // the attendant's smile "ding": a twinkle at the corner of her frozen smile on "Enjoy" and "flight"
  if (e.attendant > 0.9) {
    const A = headAt(6, t, "attendant");
    for (const [tb, j] of [[W.enjoy + 0.05, 0], [W.flight + 0.1, 1]] as const) {
      const k = env(t, tb, tb + 0.25, 0.08, 0.2);
      if (k > 0.02) spark(j ? "#ffffff" : "#fff6a8", fit(toward(sh(A, -0.07, -0.07), depthOf(A) - 0.08), 0.08, 0.08), 0.08 * k, t * 2 + j);
    }
  }
  // the single sweat drop on BEAN's temple when he looks down (1064), sliding a little, gone by the end
  const sk = env(t, T(BEAT.lookDown) + 0.1, T(1086), 0.15, 0.25);
  if (sk > 0.02) {
    const H = headAt(6, t, "bean"), s = Math.max(0, t - T(BEAT.lookDown) - 0.1);
    card("efx|sweat", 128, 192, D.fxSweat, toward(sh(H, 0.17, 0.12 - 0.03 * smooth(s / 0.6)), depthOf(H) - 0.06), 0.045 * sk, 0.0675 * sk, { rot: -0.2 });
  }
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  OUT = [];
  setView(id, t, cam);
  if (id === 1) hookFx(t);
  else if (id === 2) earFx(t);
  else if (id === 3) peakFx(t);
  else if (id === 4) balFx(t);
  else if (id === 5) bolFx(t);
  else if (id === 6) endFx(t);
  return OUT;
};
