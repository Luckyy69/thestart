// "Waffle" (SAY THIS 30 TIMES). Semantic satiation: a word that is said again and again loses its meaning for a while (Severance & Washburn 1907; Lambert & Jakobovits 1960). Bean Stories short, timed to words.ts.
// TOTAL 776 frames (25.87 s); the mix is exactly MIX_SAMPLES = 1241600 samples at 48 kHz.
//
// THE PICTURE IDEA: A GAME SHOW OF ONE WORD on a golden waffle island over the morning clouds. Each time the word is said one more giant square WAFFLE drops from the sky, until BEAN stands in a canyon of waffles.
//   THE BIG VISUAL: the word wears out: its six letters grow pale and wobbly, look at each other like strangers, and the MEANING (the golden picture of the waffle) peels off like a sticker and sails down through the clouds.
//   RUNNING JOKE: the deadpan BISON, quizmaster; he does nothing, only the big square card over him turns.   LAST LAUGH = THE LOOP: his card turns once more: a new picture ... and the first waffle falls again = frame 0.
// ONE TABLE: SHOTS / CUTS, slabAt (the waffles), fadeAt + tilesAt (the letters), stickerAt (the meaning), paleAt + waveAt (the colour of the world), lampAt, lidAt, sunAt, cardAt, JUMPS / fireAt / countAt / closedAt (the brain), EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/waffle/cues.mjs [out.json]`.
// PLACES (metres): ISLE (0) = the island, HALL (200) = the brain cells, CTRL (400) = the control room, SKY (800) = the fall.
// SAFETY + gates: projects/waffle-short/WAFFLE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 776;
export const MIX_SAMPLES = 1241600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["SAY THIS", false]], 124], [[["30 TIMES", true]], 124]];
export const HOOK_OUT = 62, HOOK_TOP = 0.112, HOOK_X = 0.5;
export const HOOK_PULSE = [17];
/** no captions under the hook text; at the end the bubble and the tag say the words themselves */
export const CAP_OFF: [number, number] = [0, 62], CAP_END = 691;
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, TOTAL + 1, 0.785]];
/** the caption's middle per picture [from, to, x] */
export const CAP_X: [number, number, number][] = [[42, 65, 0.36], [114, 164, 0.68], [204, 239, 0.67], [391, 431, 0.4], [500, 546, 0.7], [586, 631, 0.29], [653, 664, 0.67], [664, 682, 0.72], [682, 700, 0.27]];
/** THE LOOP grid: 776 frames = 64 beats = 16 bars of 4/4 at 148.45 BPM; beat k starts at frame k * 12.125 = sample k * 19400 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  land1: 0, one: 4, say: WF.waffle, up: 33, land2: 46, land3: 69, three: 74, blink: 79, land4: 93, giant: 118, tip: 123, freeze: 143, resume: 164, strangers: WF.is, apart: WF.word2, stare: 196,
  dark: 207, lid: 226, lamps: 224, dive: 239, crack: 250, look: 262, hall: 282, fire: WF.fire, again: 391, tired: WF.tired, sag: 456, stop: WF.stop, shut: 484, closed: WF.caring + 1,
  board: 500, peel: 509, loose: 538, falls: 546, off: WF.off, cloud: 562, plop: 578, left: 586, funny: WF.funny, noise: WF.noise, wake: 636, awake: 643, lidOff: 653, back: WF.back, slap: 666, open: 684, home: 682,
  bubble: WF.happened, tell: WF.tell, labelsOff: 738, turnHead: 700, glance: 741, card: 745, oh: 754, upLook: 765, drop: 767, endF: TOTAL,
} as const;

export type Look = "day" | "night" | "pale" | "fall" | "hall" | "ctrl";
export type Place = "isle" | "hall" | "ctrl" | "sky";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 42, "day", "isle"),            // THE HOOK: the first giant waffle lands, he is thrown up; the bison is not
  S(2, 42, 65, "day", "isle"),           // Waffle. The second one, from the other side
  S(3, 65, 89, "day", "isle"),           // Waffle. The third one lands right behind the bison: nothing moves in his face
  S(4, 89, 114, "day", "isle"),          // Waffle... the fourth; the word is pale already
  S(5, 114, 164, "day", "isle"),         // WAAAFFLE? the giant one tips over in slow motion ... Wait: everything stops, he hangs in the air
  S(6, 164, 204, "day", "isle"),         // is that even a WORD?! the letters lean apart like strangers
  S(7, 204, 239, "day", "isle"),         // NOW THE WEIRD PART: a waffle slides in front of the sun like a lid
  S(8, 239, 249, "night", "isle"),       // into his head
  S(9, 249, 282, "ctrl", "ctrl"),        // you just BROKE your brain: one crack, five looks
  S(10, 282, 342, "hall", "hall"),       // the hall: each time the word lights up, WAFFLE-CELL must jump
  S(11, 342, 391, "hall", "hall"),       // the same brain cell
  S(12, 391, 431, "hall", "hall"),       // again and AGAIN
  S(13, 431, 469, "hall", "hall"),       // TIRED
  S(14, 469, 500, "hall", "hall"),       // CLOSED
  S(15, 500, 546, "night", "isle"),      // the MEANING peels off
  S(16, 546, 586, "fall", "sky"),        // ... and sails down through the clouds
  S(17, 586, 631, "pale", "isle"),       // an empty grey square and a funny NOISE
  S(18, 631, 653, "hall", "hall"),       // it wakes up
  S(19, 653, 664, "pale", "isle"),       // the lid slides off the sun, the meaning shoots up
  S(20, 664, 682, "day", "isle"),        // BACK! the sticker slaps on, the colour runs over the island, the canyon opens
  S(21, 682, TOTAL, "day", "isle"),      // everybody is relieved ... the card turns
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[7, "day", "night", BEAT.dark + 4, BEAT.lid + 2], [15, "night", "pale", BEAT.peel + 4, BEAT.loose], [19, "pale", "day", BEAT.lidOff + 1, 661]];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];

// ---------------- helpers ----------------
/** eased piecewise keys [frame, ...values] */
export function keys(f: number, K: number[][]): number[] {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
}
export const k1 = (f: number, K: number[][]) => keys(f, K)[0];
/** piecewise LINEAR keys */
export const l1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); } return K[K.length - 1][1]; };
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
/** the same as a swing that starts from rest */
export const swing = (f: number, f0: number, a: number, d = 6, w = 0.5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.sin((f - f0) * w));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** true in the hook (the film cuts straight back to frame 0: no run-up) */
export const C0 = 0, hookSide = (f: number) => f < SHOTS[0].b;
export const clockOf = (f: number) => f;
/** hook clock -> film frame */
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f (hook clock on the hook side) */
export const cutAt = (f: number, _id?: number): [number, number] => { if (hookSide(f)) return [C0, SHOTS[0].b]; const s = shotAt(f); return [s.a, s.b]; };
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** a move from 0 to 1 that winds up (an), whips over (d frames) and overshoots (ov), then settles */
export const whip = (f: number, f0: number, d: number, an = 0.12, ov = 0.1) => { const u = (f - f0) / d; return u <= 0 ? 0 : u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.6) * Math.cos((f - f0 - d) * 0.85); };
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** a drop from h metres that lands on frame L and bounces out */
export const dropY = (f: number, L: number, h: number, n: number, b = 0.05) => { if (f < L - n) return h; if (f < L) { const u = (f - L + n) / n; return h * (1 - u * u); } const d = f - L; return Math.abs(Math.sin(d * 0.62)) * b * Math.exp(-d / 3.2); };
/** a thing that pops up at f0 (0 .. 1.2 .. 1) */
export const pop = (f: number, f0: number, d = 5) => (f < f0 ? 0 : k1(f, [[f0 - 0.5, 0], [f0 + d * 0.5, 1.18], [f0 + d * 0.8, 0.95], [f0 + d, 1]]));

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const ISLE: V3 = [0, 0, 0], HALL: V3 = [200, 0, 0], CTRL: V3 = [400, 0, 0], SKY: V3 = [800, 0, 0];
const RAD = Math.PI / 180;
/** the island: a waffle of n x n fields, q m wide, its ridges (top = y 0) g m broad, the fields d m deep */
export const FLOOR = { q: 32, n: 14, g: 0.62, m: 0.62, d: 0.13, th: 2.2 };
const PITCH = (FLOOR.q - 2 * FLOOR.m + FLOOR.g) / FLOOR.n;
/** the height of the ground at x, z */
export const floorY = (x: number, z: number) => { const inF = (v: number) => { const u = (((v % PITCH) + PITCH) % PITCH) - PITCH / 2; return Math.abs(u) < (PITCH - FLOOR.g) / 2 + 0.04; }; return inF(x) && inF(z) ? -FLOOR.d : 0; };
/** the quizmaster's podium: middle x, z; half width, half depth, height; the card's middle over it */
export const POD = { x: -1.0, z: -2.9, w: 0.62, d: 0.55, h: 0.7 }, CARD = { y: 1.84, s: 0.62 };
/** THE GIANT WAFFLES: foot [x, z], the way they face (deg), side (m), fields per side, the WAFFLE sign on top, the frame of the landing */
export type Slab = { p: [number, number]; yaw: number; q: number; n: number; sign: boolean; F: number };
export const SLABS: Slab[] = [
  { p: [0, -8], yaw: 0, q: 3.32, n: 3, sign: true, F: BEAT.land1 },
  { p: [4.93, -6.3], yaw: -38, q: 3.3, n: 3, sign: true, F: BEAT.land2 },
  { p: [-4.64, -7.1], yaw: 38, q: 4.4, n: 3, sign: false, F: BEAT.land3 },
  { p: [7.76, -1.94], yaw: -76, q: 3.6, n: 3, sign: true, F: BEAT.land4 },
  { p: [-10.2, -9.2], yaw: 40, q: 13, n: 4, sign: false, F: BEAT.giant },
];
/** the sign on top of a waffle: width, height (m); a letter tile, its pitch */
export const SIGN = { w: 3.62, h: 0.78, tile: 0.5, pitch: 0.575 };
export const TH = 0.16;
/** a point of waffle i: l = to its right, y = up, d = in front of it (m) */
export const onSlab = (i: number, l: number, y: number, d: number): V3 => { const s = SLABS[i], a = s.yaw * RAD; return [s.p[0] + Math.cos(a) * l + Math.sin(a) * d, y, s.p[1] - Math.sin(a) * l + Math.cos(a) * d]; };
/** THE BOARD of the big visual = waffle 1 (the second one) */
export const BOARD = 1;

// ================================================================ THE WAFFLES ================================================================
/** how a giant waffle stands: y (m over the ground), sq (< 0 squash), tip (rad, + = towards its front), rock (rad, in its own plane), open (0 upright .. 1 fallen flat on its back) */
export type SlabS = { on: boolean; y: number; sq: number; tip: number; rock: number; open: number };
const FALL_N = 9, FALL_H = 9;
export const slabAt = (i: number, f: number): SlabS => {
  const s = SLABS[i], id = shotAt(f).id, o: SlabS = { on: false, y: 0, sq: 0, tip: 0, rock: 0, open: 0 };
  if (id === 21) { if (i !== 0) return o; const e = f - BEAT.open; if (e < 9) { const u = clamp01(e / 9); return { ...o, on: true, y: 12 * u * u, sq: e < 0 ? -0.02 * smooth((e + 3) / 2) : 0.05 * smooth(e / 3) }; } if (f < BEAT.drop) return o; const u = clamp01((f - TOTAL + FALL_N) / FALL_N); return { ...o, on: true, y: FALL_H * (1 - u * u) }; }
  if (id > 6 && i === 4) return o; if (f < s.F - FALL_N) return o; const h = i === 4 ? 16 : FALL_H; o.on = true;
  if (f < s.F) { const u = (f - s.F + FALL_N) / FALL_N; o.y = h * (1 - u * u); return o; }
  const d = f - s.F, big = i === 4 ? 0.7 : 1; o.sq = (id < 3 ? -0.05 : -0.1) * big * Math.exp(-d / 2.6) * Math.cos(d * 1.15); o.y = d < 12 ? 0.05 * Math.abs(Math.sin(d * 0.75)) * Math.exp(-d / 3) : 0; o.rock = (i % 2 ? 1 : -1) * 0.02 * Math.exp(-d / 5) * Math.sin(d * 0.8);
  for (const q of SLABS) if (q.F > s.F && f >= q.F && f < q.F + 26) { const e = f - q.F; o.tip += 0.022 * Math.exp(-e / 6) * Math.sin(e * 0.7); o.y += 0.05 * Math.abs(Math.sin(clamp01(e / 6) * Math.PI)); }
  if (i === 4) { const u = clamp01((Math.min(f, BEAT.freeze) - BEAT.tip) / (BEAT.freeze - BEAT.tip)); o.tip = 0.46 * Math.pow(u, 1.8); if (f >= BEAT.freeze) o.sq = 0; }
  return o;
};

// ================================================================ THE WORD ================================================================
export const WORD = "WAFFLE";
/** how worn out the word is: 0 = crisp and golden .. 1 = grey */
export const fadeAt = (f: number) => k1(f, [[0, 0], [44, 0], [48, 0.2], [89, 0.32], [95, 0.5], [118, 0.56], [140, 0.66], [204, 0.72], [500, 0.82], [540, 1], [BEAT.slap, 1], [BEAT.slap + 5, 0], [TOTAL, 0]]);
/** how wobbly it stands 0..1 */
const wobAt = (f: number) => k1(f, [[0, 0], [44, 0], [48, 0.16], [89, 0.22], [95, 0.5], [118, 0.6], [140, 1], [164, 0.75], [182, 0.75], [204, 0.9], [500, 0.8], [586, 0.8], [BEAT.slap, 0.8], [BEAT.slap + 4, 0], [TOTAL, 0]]);
/** the silly order of the funny noise: letter k of the word goes to place NOISE_TO[k] (F-A-W-L-E-F; every letter is a block of its own) */
export const NOISE_TO = [2, 1, 0, 5, 3, 4];
/** when each letter jumps */
export const NOISE_F = [608, 612, 605, 617, 614, 620], NOISE_N = 10;
export type Tile = { x: number; y: number; z: number; r: number; sq: number; eyes: boolean; look: [number, number]; lid: number };
export const tilesAt = (f0: number): Tile[] => {
  const id = shotAt(f0).id, f = id === 5 ? Math.min(f0, BEAT.freeze) : f0, w = wobAt(f);
  return [...WORD].map((_, i): Tile => {
    const h = (n: number) => hash2(i * 3.7, n), t: Tile = { x: (i - 2.5) * SIGN.pitch, y: 0, z: 0, r: w * (0.13 * (h(1) - 0.5) * 2 + 0.07 * Math.sin(f * 0.23 + i * 2.1)), sq: 0, eyes: false, look: [0, 0], lid: 0 };
    t.y = w * 0.045 * Math.sin(f * 0.19 + i * 1.7);
    if (id === 1) { const e = f - BEAT.say - i * 1.6; if (e > 0 && e < 14) { t.y += 0.07 * Math.abs(Math.sin(clamp01(e / 8) * Math.PI)); t.sq = 0.1 * Math.sin(clamp01(e / 8) * Math.PI * 2) * -1; } t.y += 0.09 * Math.abs(Math.sin(clamp01((f + 0.5) / 7) * Math.PI)) * (f < 7 ? 1 : 0); }
    if (id >= 2 && id <= 4) { const F = [BEAT.land2, BEAT.land3, BEAT.land4][id - 2], e = f - F; if (e >= 0 && e < 8) t.y += 0.09 * Math.sin((e / 8) * Math.PI); }
    if (id === 6) { // strangers: first a look to the side, then they lean apart, then they all look at us
      t.eyes = true; const sd = i % 2 ? -1 : 1, k = whip(f, BEAT.apart - 1 + 0.5 * (i % 3), 7, 0.06, 0.12), g = win(f, 166 + (i % 3) * 2, BEAT.apart - 1, 3, 2), c = smooth((f - BEAT.stare - (i % 2)) / 3); t.r = t.r * (1 - k) + k * -sd * (0.17 + 0.05 * h(4)); t.x += -sd * 0.05 * k + (i - 2.5) * 0.012 * k; t.y += 0.03 * k * Math.sin(f * 0.5 + i) * (1 - c);
      t.look = [(sd * 0.95 * g + -sd * 0.9 * smooth((f - BEAT.apart) / 4)) * (1 - c), 0.25 * g * (1 - c) + 0.35 * c]; t.lid = Math.max(lidEnv(f, 172 + i, 1, 1, 1), lidEnv(f, 190 + ((i * 3) % 5), 1, 0, 1), 0.28 * k * (1 - c));
    }
    if (id === 17) { // the funny noise: they jump out of the word, one over the other
      const F = NOISE_F[i], u = clamp01((f - F) / NOISE_N), a = clamp01((f - F + 4) / 4) * (f < F ? 1 : 0), X1 = (NOISE_TO[i] - 2.5) * SIGN.pitch; t.x += (X1 - t.x) * smooth(u); t.y += (0.34 + 0.13 * (i % 3)) * 4 * u * (1 - u); t.z = 0.08 + 0.11 * (i % 3) * Math.sin(u * Math.PI); t.sq = -0.16 * a + 0.12 * Math.sin(u * Math.PI); t.r += (NOISE_TO[i] > i ? -1 : 1) * 0.5 * Math.sin(u * Math.PI);
      const e = f - F - NOISE_N; if (e >= 0) { t.sq = -0.2 * Math.exp(-e / 3) * Math.cos(e * 1.1); t.r += 0.16 * Math.exp(-e / 7) * Math.sin(e * 0.9 + i) + 0.09 * (h(5) - 0.5); t.y += 0.05 * Math.abs(Math.sin(e * 0.55)) * Math.exp(-e / 8); } if (f < F - 4) { const g = f - 596 - i; if (g > 0) t.r += 0.06 * Math.sin(g * 0.8); }
    }
    if (id === 20) { const u = clamp01((f - BEAT.slap - 0.4 * i) / 6), X1 = (NOISE_TO[i] - 2.5) * SIGN.pitch; t.x = X1 + ((i - 2.5) * SIGN.pitch - X1) * smooth(u); t.y += 0.3 * 4 * u * (1 - u) * (1 + 0.4 * (i % 2)); t.z = 0.1 * (i % 3) * Math.sin(u * Math.PI); t.r *= 1 - u; const e = f - BEAT.slap - 6 - 0.4 * i; if (e >= 0) t.sq = -0.2 * Math.exp(-e / 2.5) * Math.cos(e * 1.2); }
    return t;
  });
};

// ================================================================ THE MEANING ================================================================
/** the golden picture on the board: L = how far it has peeled (m along the diagonal from its top right corner), at = where its middle is relative to its seat [right, up, front] (m) or in the world; rot (rad), bend (1 / m) */
export type Stick = { on: boolean; space: "board" | "sky" | "world"; L: number; at: V3; rot: V3; bend: number; s: number };
export const SKY_FOV = 46;
/** THE FALL on the screen: the middle of the meaning (0..1); at BEAT.plop it is behind the edge of the sea of clouds */
export const fallXY = (f: number): [number, number] => { const t = f - BEAT.falls, u = t / (BEAT.plop - BEAT.falls); return [0.5 + 0.085 * Math.sin(u * 7.4 + 0.3) * (1 - 0.25 * u), 0.37 + 0.05 * u + 0.255 * Math.pow(clamp01(u), 4)]; };
/** how far the lens itself has sunk 0 .. 0.75 (fast, then calm) */
export const sinkAt = (f: number) => 0.75 * (1 - Math.pow(1 - clamp01((f - BEAT.falls) / 40), 1.8));
/** (for the sound) the depth and the sway of the fall, in metres */
export const fallDeep = (f: number): [number, number] => { const u = (f - BEAT.falls) / (BEAT.plop - BEAT.falls), d = 10.5 * Math.exp(Math.min(1.02, u) * Math.log(7.4)); return [d, (0.085 * Math.sin(u * 7.4 + 0.3) - 0.005) * d]; };
export const stickerAt = (f: number): Stick => {
  const id = shotAt(f).id, o: Stick = { on: false, space: "board", L: 0, at: [0, 0, 0], rot: [0, 0, 0], bend: 0, s: 1 };
  if (id === 15) { // it tears off slowly, corner first, hangs by the last corner ... and slides away
    const u = clamp01((f - BEAT.peel) / (BEAT.loose - BEAT.peel)), e = Math.max(0, f - BEAT.loose + 2); o.on = true; o.L = 0.5 * smooth((f - BEAT.peel + 3) / 7) + 2.5 * Math.pow(smooth(u), 1.3) + 0.04 * Math.sin(f * 0.9) * u; o.at = [-0.012 * e * e, -0.03 * e * e, 0.03 * e]; o.rot = [0, 0, 0.009 * e * e]; return o;
  }
  if (id === 16) { // THE FALL: from the lens down to the lowest clouds, swinging like a leaf
    // (big and near until about 560, then it sinks away; the picture is SKY_FOV high, x / y = where its middle stands on the screen)
    const t = f - BEAT.falls, u = t / (BEAT.plop - BEAT.falls), a = u * 7.4 + 0.3, d = 11 * Math.exp(0.0093 * t + 0.0045 * Math.max(0, t - 12) ** 2), [x, y] = fallXY(f), h = 2 * d * Math.tan((SKY_FOV * RAD) / 2);
    o.on = f < BEAT.plop + 2; o.space = "sky"; o.at = [(x - 0.5) * h * 0.5625, (0.5 - y) * h, -d]; o.rot = [-0.22 + 0.34 * Math.cos(a), 0.42 * Math.cos(a), 0.22 + 1.1 * u]; o.bend = 0.13 * Math.sin(a + 0.9); return o;
  }
  if (id === 19) { const u = (f - 653) / 11; o.on = f >= 655; o.space = "world"; const e = Math.pow(clamp01((f - 655) / 8), 1.1); o.at = [-17.4, -7 + 25 * e, 7.8]; o.rot = [-0.1, 1.9 + 0.5 * u, 0.5 - 0.9 * u]; o.bend = 0.1; o.s = 1.15; return o; }
  if (id === 20) { const u = clamp01((f - 663) / (BEAT.slap - 663)), d = 1 - u; o.on = true; o.at = [-0.5 * d, 0.9 * d, 3.4 * d]; o.rot = [0.5 * d, -0.35 * d, 0.45 * d]; o.bend = 0.16 * d; return o; }
  return o;
};
/** the board without its meaning: a flat grey square */
export const blankAt = (f: number) => { const id = shotAt(f).id; return id === 15 || id === 17 || id === 19 || id === 20; };
/** the colour of the world: 0 = full .. 1 = washed out; the golden wave that brings it back (radius, m, around the board) */
export const paleAt = (f: number) => { const id = shotAt(f).id; return id === 15 ? 0.85 * smooth((f - BEAT.peel - 3) / 28) : id === 16 || id === 17 || id === 19 || id === 20 ? 0.85 : 0; };
export const waveAt = (f: number) => (shotAt(f).id === 20 && f >= BEAT.slap ? 0.6 + 1.9 * (f - BEAT.slap) + 0.05 * (f - BEAT.slap) ** 2 : 0);
/** the warm square lamps = the fields of the waffles 0..1 */
export const lampAt = (f: number) => { const id = shotAt(f).id; return id === 7 ? smooth((f - BEAT.lamps) / 9) : id === 8 ? 1 : id === 15 ? 1 - smooth((f - BEAT.peel - 4) / 24) : 0; };
/** THE LID: how far (deg) the last waffle still is from the sun's middle: sideways, up, turn (rad) */
export const lidAt = (f: number): { on: boolean; x: number; y: number; r: number } => { const id = shotAt(f).id; if (id === 7) { const u = clamp01((f - 203) / (BEAT.lid - 203)), e = 1 - Math.pow(1 - u, 2.6); return { on: true, x: 25 * (1 - e) + swing(f, BEAT.lid - 3, 0.35, 4, 0.8), y: 5 * (1 - e), r: 0.35 * (1 - e) }; } if (id === 19) { const e = Math.pow(clamp01((f - BEAT.lidOff) / 9), 1.7); return { on: true, x: 26 * e, y: 3 * e, r: 0.3 * e }; } return { on: id === 8, x: 0, y: 0, r: 0 }; };
/** THE SUN: bearing (deg from + z towards + x), elevation, radius (deg), strength: low, from the left */
export const SUN = { az: -60, el: 15, r: 5.2 };
export const sunAt = (f: number): { az: number; el: number; r: number; k: number } => { const p = shotAt(f).place, id = shotAt(f).id; return p === "isle" ? { ...SUN, k: id === 8 || id === 15 || id === 17 ? 0 : 1 } : { ...SUN, k: 0 }; };

/** the light comes a little more from the lens side where a shot looks straight into the shade (deg, world bearing of the key light; undefined = the look decides) */
export const keyAz = (id: number): number | undefined => (id === 3 ? 100 : id === 5 ? 112 : undefined);
/** THE CARD over the bison: what it shows, its turn (rad; 0 = flat to us) */
export type Face = "1" | "2" | "3" | "4" | "?" | "pillow";
const FLIPS: [number, Face][] = [[BEAT.one, "1"], [50, "2"], [BEAT.three, "3"], [97, "4"], [126, "?"], [BEAT.card, "pillow"]];
export const FLIP_N = 8;
export const cardAt = (f: number): { face: Face; ry: number; bob: number } => {
  let face: Face = "pillow", ry = 0; for (const [F, k] of FLIPS) { if (f < F) break; const u = clamp01((f - F) / FLIP_N), a = u < 1 ? smooth(u) * Math.PI : Math.PI; if (u < 0.5) { ry = a; } else { face = k; ry = a - Math.PI; } if (u >= 1) ry = 0.12 * Math.exp(-(f - F - FLIP_N) / 3) * Math.sin((f - F - FLIP_N) * 1.1); }
  return { face, ry, bob: 0.018 * cycSin(f, 0.25) };
};

// ================================================================ THE BRAIN ================================================================
/** the hall: WAFFLE-CELL's square stage (its top is y 0), the balcony of the others (top y, front z), the sign on the wall, the counter */
export const HB = { y: 1.12, z: -1.7, w: 3.1 }, WALLZ = -3.2, HSIGN = { x: -0.42, y: 2.42, s: 0.62 }, COUNT = { x: 1.05, y: 2.42, s: 0.56 };
/** the bearing (deg) the close pictures of the hall look from (the calm side wall behind it): the sign CLOSED faces them */
export const HYAW = 82;
/** THE JUMPS [take-off, height m, frames in the air] : the word lights up, it has to jump */
export const JUMPS: [number, number, number][] = [[286, 0.46, 12], [302, 0.48, 12], [320, 0.5, 13], [352, 0.4, 12], [373, 0.46, 12], [392, 0.36, 9], [402, 0.36, 8], [411, 0.38, 8], [420, 0.36, 8], [434, 0.12, 8], [445, 0.035, 6]];
/** the counter: the last tiny jump is number 30 */
export const countAt = (f: number) => { let n = 30 - JUMPS.length; for (const [F] of JUMPS) if (f >= F) n++; return shotAt(f).id === 18 ? 30 : n; };
/** its light 0..1.3 */
export const fireAt = (f: number): number => {
  const id = shotAt(f).id; if (id === 9) return 0.55 - 0.3 * smooth((f - BEAT.crack) / 4); if (id === 18) return f < BEAT.awake - 2 ? 0 : 0.55 + 0.75 * Math.exp(-(f - BEAT.awake + 2) / 7); if (id === 14) return 0.0;
  let k = 0; JUMPS.forEach(([F], j) => { if (f >= F) k = Math.max(k, (j > 8 ? 0.5 - 0.2 * (j - 9) : 1.25) * Math.exp(-(f - F) / (j > 8 ? 9 : 8))); }); const base = 0.3 * (1 - smooth((f - 431) / 22)); return Math.max(base, k) * (id === 13 ? 1 - 0.85 * smooth((f - BEAT.tired) / 14) : 1);
};
/** the word on the wall lights up just before each jump */
export const signAt = (f: number): number => { let k = 0; for (const [F] of JUMPS) if (f >= F - 3) k = Math.max(k, Math.exp(-Math.max(0, f - F) / 7)); return k; };
/** the light that runs over the wall panels from WAFFLE-CELL: the frames of the rings */
export const RINGS = [...JUMPS.slice(0, 9).map((j) => j[0]), BEAT.awake - 2], RING_V = 0.34;
/** the sign CLOSED: 0 = flat on the floor behind it .. 1 = up */
export const closedAt = (f: number) => { const id = shotAt(f).id; if (id === 14) return whip(f, BEAT.closed - 5, 6, 0, 0.1); if (id === 18) return 1 - smooth((f - BEAT.wake) / 5); return 0; };
/** the control room: the desk's front z and top; the picture on the wall: 0 = smiles, 1 = cracked */
export const CONS = { y: 0.42, z: 0.35 };
export const crackAt = (f: number) => clamp01((f - BEAT.crack + 1) / 2);

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk | "bison" | "wc" | "c1" | "c2" | "c3" | "c4";
export const FOLKS: Folk[] = ["bean"], CELLS: Who[] = ["c1", "c2", "wc", "c3", "c4"], ALL: Who[] = ["bean", "bison", ...CELLS];
export const isCell = (w: Who) => w[0] === "c" || w === "wc";
export const SIZE: Record<Who, number> = { bean: 1, bison: 0.72, wc: 1, c1: 0.98, c2: 1, c3: 1, c4: 0.98 };
export const partOf = (_w: Who, _id: number): "all" | "car" | "head" => "all";
export const inShot = (id: number): Who[] => { const p = SHOTS[id - 1].place; if (p === "sky") return []; if (p === "ctrl" || id === 10 || id === 12) return CELLS; if (p === "hall") return ["wc"]; if (id === 3) return ["bison"]; if (id === 1 || id === 5 || id === 21) return ["bean", "bison"]; return ["bean"]; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "bean") { if (id === 15) return onSlab(BOARD, -0.39, floorOn(-0.39, 5.3), 5.3); if (id === 17) return onSlab(BOARD, 0.39, floorOn(0.39, 5.3), 5.3); if (id === 20) return onSlab(BOARD, -0.39, floorOn(-0.39, 5.3), 5.3); return [0, 0, 0]; }
  if (w === "bison") return [POD.x, POD.h, POD.z];
  const i = CELLS.indexOf(w);
  if (id === 9) return at(CTRL, (i - 2) * 0.52, CONS.y + 0.02, -0.35);
  if (w === "wc") return at(HALL, 0, 0, 0);
  return at(HALL, [-0.93, -0.31, 0, 0.31, 0.93][i], HB.y, HB.z - 0.35);
};
const floorOn = (l: number, d: number) => { const p = onSlab(BOARD, l, 0, d); return floorY(p[0], p[2]); };
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.land1, h: 0.075, n: 9, an: 0, sq: 0.16 }, { w: "bean", f: BEAT.say, h: 0.05, n: 7, an: 3, sq: 0.1 }, { w: "bean", f: BEAT.land2, h: 0.06, n: 8, an: 0, sq: 0.14 }, { w: "bean", f: BEAT.land4, h: 0.07, n: 8, an: 0, sq: 0.13 }, { w: "bean", f: BEAT.giant, h: 0.14, n: 9, an: 0, sq: 0.16 }, { w: "bean", f: BEAT.slap, h: 0.12, n: 9, an: 0, sq: 0.13 },
  { w: "bison", f: BEAT.land1, h: 0.035, n: 6, an: 0, sq: 0 }, { w: "bison", f: BEAT.land3, h: 0.06, n: 7, an: 0, sq: 0 }, { w: "bison", f: BEAT.giant, h: 0.05, n: 7, an: 0, sq: 0 },
  ...JUMPS.map(([f, h, n]): HopDef => ({ w: "wc", f, h, n, an: 3, sq: h > 0.2 ? 0.2 : 0.1 })), { w: "wc", f: BEAT.awake + 1, h: 0.3, n: 8, an: 0, sq: 0.18 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.land1, kick: 0.9, id: "WAFFLE1", in: [1] }, { f: BEAT.land2, kick: 0.9, id: "WAFFLE2", in: [2] }, { f: BEAT.land3, kick: 1.4, id: "WAFFLE3", in: [3] }, { f: BEAT.land4, kick: 1.4, id: "WAFFLE4", in: [4] }, { f: BEAT.giant, kick: 1.6, id: "GIANT", in: [5] },
  { f: BEAT.crack, kick: 0.6, id: "CRACK", in: [9] }, ...JUMPS.map(([f, , n], i) => ({ f: f + n, kick: i > 8 ? 0.1 : 0.35, id: "jump" + (i + 1), in: [10, 11, 12, 13] })), { f: BEAT.closed, kick: 0.5, id: "CLOSED", in: [14] }, { f: BEAT.slap, kick: 1.3, id: "SLAP", in: [20] }, { f: BEAT.open, kick: 0.5, id: "LIFTOFF", in: [21] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id; if (id === 7) return 0.22 * smooth((f - BEAT.dark - 4) / 14); if (id === 8) return 0.2 * (1 - smooth((f - BEAT.dive) / 4)); if (id === 15) return 0.2 - 0.08 * smooth((f - BEAT.peel) / 28); if (id === 17) return 0.12; if (id === 19) return 0.12 * (1 - smooth((f - 654) / 6)); return 0; };
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "show";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad); blow = the wind */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number; press: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "show", blow: 0, wet: 0, press: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const T = k1;
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };

const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.sq = 0.008 * Math.sin(f * 0.3);
  if (id === 1) { // BOOM: thrown up; what was THAT?; the show goes on: WAFFLE!
    const g = smooth((f - 13) / 4), u = win(f, 32, 44, 4, 1); o.eyeK = T(f, [[0, 1.0], [8, 1.05], [13, 0.6], [17, 0.35], [32, 0.3], [38, 0.55]]); o.pupil = T(f, [[0, 0.62], [10, 0.7], [16, 1]]); o.brow = T(f, [[0, 17], [10, 14], [17, 11], [28, 8], [36, 13]]); o.mouth = f < 13 ? "o" : f < 34 ? "grin" : "half"; o.mk = 1; o.worry = 5 * (1 - g);
    o.turn = T(f, [[0, 0.05], [3, 0.05], [7, -0.28], [11, -0.26], [16, 0], [32, 0], [38, -0.1]]); o.look = [T(f, [[0, 0], [3, 0], [7, -0.8], [11, -0.75], [15, 0], [33, 0], [38, -0.2]]), T(f, [[0, -0.15], [6, -0.7], [11, -0.7], [15, 0], [33, 0], [38, -0.75]])]; o.fly = win(f, -4, 11, 1, 6); o.shrug = 0.03 * win(f, -4, 12, 1, 6); o.aR = o.aL = [0.02 * win(f, -4, 12, 1, 6), 0.05 * win(f, -4, 12, 1, 6)];
    o.lean = T(f, [[0, 0], [6, 0.05], [13, 0], [17, -0.03], [23, 0.03], [30, 0]]); o.tilt = 0.05 * Math.sin((f - 15) * 0.4) * win(f, 16, 34, 3, 5); o.blush = 1; o.pitch = -0.1 * u; o.sq += 0.02 * u; return o;
  }
  if (id === 2) { // Waffle. (louder than he thought)
    const L = BEAT.land2, e = win(f, L - 1, L + 11, 1, 5); o.turn = T(f, [[42, 0.1], [L, 0.1], [L + 4, 0.32], [L + 9, 0.3], [59, 0.02]]); o.look = [T(f, [[42, 0.3], [L, 0.2], [L + 4, 0.85], [L + 9, 0.8], [58, 0]]), T(f, [[42, -0.8], [L, -0.6], [L + 4, -0.6], [58, 0]])]; o.eyeK = 0.45 + 0.55 * e; o.pupil = 1 - 0.35 * e; o.brow = 9 + 7 * e; o.mouth = f < L ? "half" : f < L + 11 ? "o" : "crook"; o.mk = 0.95; o.fly = 0.5 * win(f, L - 1, L + 9, 2, 6); o.aR = o.aL = [0.04 * e, 0.04 * e]; o.tilt = -0.04 * smooth((f - 57) / 4); o.blush = 0.9; return o;
  }
  if (id === 4) { // Waffle... he listens to the word
    const L = BEAT.land4, e = win(f, L - 1, L + 8, 1, 4), k = smooth((f - L - 7) / 5); o.turn = T(f, [[89, 0], [L, 0], [L + 3, -0.12], [104, 0.05]]); o.look = [T(f, [[89, 0], [L + 2, -0.3], [103, 0.5], [109, 0.5], [112, 0]]), T(f, [[89, 0], [L + 2, -0.7], [103, -0.7], [109, -0.7], [113, 0]])]; o.eyeK = 0.35 + 0.45 * e; o.pupil = 1 - 0.25 * e; o.brow = 8 + 6 * e - 4 * k; o.bR = 9 * k; o.mouth = f < L ? "flat" : f < L + 7 ? "o" : "crook"; o.mk = 0.9; o.tilt = 0.1 * k; o.lean = 0.03 * k; o.fly = 0.7 * win(f, L - 1, L + 8, 1, 6); return o;
  }
  if (id === 5) { // WAAAFFLE? his whole body says it ... Wait: he hangs in the air, only his eyes still move
    const s = win(f, 116, 136, 6, 6), z = f >= BEAT.freeze, k = smooth((f - 145) / 4); o.sq = 0.17 * s; o.lean = 0.12 * Math.sin(clamp01((f - 118) / 20) * Math.PI) - 0.05 * smooth((f - 134) / 8); o.tilt = -0.1 * s - 0.06 * smooth((f - 134) / 8); o.mouth = f < 138 ? "o" : f < 146 ? "o" : "wobble"; o.mk = f < 138 ? 1 : 0.6; o.eyeK = 0.35 + 0.3 * smooth((f - 132) / 6); o.brow = 12; o.worry = 5 * smooth((f - 130) / 6);
    o.hop = 0.34 * (1 - Math.pow(1 - clamp01((Math.min(f, BEAT.freeze) - 133) / 10), 2.2)); o.fly = z ? 0.85 : 0.85 * smooth((f - 134) / 5); o.aR = o.aL = [0.06 * smooth((f - 134) / 6), 0.06 * smooth((f - 134) / 6)]; o.lR = [-0.03 * smooth((f - 134) / 6), 0]; o.lL = [0.03 * smooth((f - 134) / 6), 0.03 * smooth((f - 134) / 6)]; o.turn = 0;
    o.look = [T(f, [[114, 0], [145, 0], [147, -0.85], [151, -0.85], [153, 0.85], [157, 0.85], [159, 0]]), T(f, [[114, -0.2], [134, -0.3], [145, 0], [159, 0], [161, 0.7]])]; o.pupil = 1 - 0.25 * k; return o;
  }
  if (id === 6) { // is that even a WORD?!
    const k = smooth((f - BEAT.apart + 1) / 4), g = win(f, BEAT.apart - 1, 192, 3, 5); o.look = [T(f, [[164, 0], [168, -0.6], [173, -0.6], [177, 0.6], [180, 0.55], [184, 0]]), T(f, [[164, 0], [168, -0.95], [179, -0.95], [184, 0]])]; o.pitch = -0.2 * (1 - k); o.eyeK = 0.35 + 0.55 * k; o.pupil = 1 - 0.3 * k; o.brow = 8 + 7 * k; o.worry = 6 + 3 * k; o.mouth = f < 173 ? "flat" : k > 0.4 ? "o" : "wobble"; o.mk = 0.9; if (f > 192) { o.mouth = "wobble"; } o.sq += -0.03 * win(f, 178, 183, 3, 2) + 0.05 * g + ring(f, 164, -0.06, 3, 0.9); o.shrug = 0.025 * g; o.aR = o.aL = [0.03 * g, 0.03 * g]; o.lean = 0.03 * Math.sin((f - 164) * 0.2); o.tilt = -0.07 * k + 0.05 * (1 - k); return o;
  }
  if (id === 7) { // the light goes ... he looks round
    const k = smooth((f - BEAT.dark - 3) / 6); o.turn = T(f, [[204, 0], [208, 0], [214, 0.42], [226, 0.42], [232, 0.05]]); o.look = [T(f, [[204, 0], [209, 0.9], [226, 0.85], [231, 0]]), T(f, [[204, 0], [210, -0.85], [226, -0.8], [231, 0]])]; o.eyeK = 0.35 + 0.4 * k; o.brow = 7 + 6 * k; o.worry = 7 * k; o.mouth = f < 210 ? "flat" : f < 230 ? "o" : "wobble"; o.mk = 0.7; o.lean = -0.05 * win(f, 209, 229, 5, 5); o.sq += -0.025 * k; o.shrug = 0.014 * k; o.blush = 0.8; return o;
  }
  if (id === 8) { o.look = [0, 0]; o.eyeK = 0.7; o.brow = 13; o.worry = 9; o.mouth = "wobble"; o.mk = 1; o.pupil = 0.75; o.sq += 0.012 * Math.sin(f * 1.9); return o; }
  if (id === 15) { // but ... that is the MEANING
    const k = smooth((f - BEAT.peel) / 6), m = smooth((f - 530) / 8); o.turn = T(f, [[500, 0.1], [508, 0.3], [536, 0.36], [546, 0.3]]); o.look = [T(f, [[500, 0.3], [507, 0.75], [530, 0.85], [540, 0.6], [546, 0.4]]), T(f, [[500, -0.4], [507, -0.95], [528, -0.85], [540, -0.3], [546, 0.3]])]; o.pitch = -0.2 + 0.2 * m; o.eyeK = 0.3 + 0.6 * k; o.pupil = 1 - 0.25 * k; o.brow = 6 + 10 * k; o.worry = 8 * k; o.mouth = f < BEAT.peel ? "flat" : m > 0.4 ? "wobble" : "o"; o.mk = 0.8; o.lean = 0.05 * k + 0.03 * m; o.sq += 0.02 * k; o.aR = o.aL = [0.02 * k, 0.03 * k]; return o;
  }
  if (id === 17) { // ...? and the word is only a funny noise
    const n = smooth((f - 604) / 3) * (1 - smooth((f - 627) / 4)), q = f - 604; o.look = [T(f, [[586, -0.5], [592, -0.5], [596, 0], [603, 0], [608, -0.6], [622, -0.3], [627, 0]]), T(f, [[586, -0.5], [592, -0.5], [596, 0.05], [603, 0.05], [608, -0.95], [622, -0.95], [627, 0]])]; o.turn = T(f, [[586, -0.3], [592, -0.28], [597, 0], [631, 0]]); lids(o, 0.36 * (1 - smooth((f - 602) / 3))); o.brow = 2 + 11 * n; o.worry = 7; o.eyeK = 0.1 + 0.55 * n; o.mouth = f < 604 ? "flat" : f > 627 ? "wobble" : (q >> 2) % 2 ? "o" : "wobble"; o.mk = 1; o.tilt = 0.07 * smooth((f - 594) / 4) * (1 - n) + 0.09 * n * Math.sin(q * 0.55); o.sq += 0.05 * n * Math.sin(q * 1.1); o.lean = 0.035 * n * Math.sin(q * 0.55 + 0.6); o.cheek = 0.3 * n; return o;
  }
  if (id === 19) { const k = smooth((f - 655) / 5); o.turn = 0.35 - 0.2 * k; o.look = [0.8 - 0.5 * k, T(f, [[653, -0.6], [656, 0.6], [663, -0.95]])]; o.eyeK = 0.4 + 0.5 * k; o.brow = 6 + 10 * k; o.mouth = k > 0.5 ? "grin" : "o"; o.mk = 1; o.sq += 0.03 * k; o.worry = 7 * (1 - k); return o; }
  if (id === 20) { const k = f >= BEAT.slap, e = win(f, BEAT.slap - 1, 676, 1, 5); o.mouth = k ? "grin" : "o"; o.mk = 1; o.eyeK = 0.7 - 0.2 * smooth((f - 672) / 5); o.brow = 15; o.turn = T(f, [[664, 0.25], [668, 0.25], [674, 0]]); o.look = [T(f, [[664, 0.8], [668, 0.6], [674, 0]]), T(f, [[664, -0.7], [668, -0.5], [674, 0]])]; o.fly = 0.7 * e; o.happy = f > 675 ? 1 : 0; o.blush = 1.1; o.aR = o.aL = [0.05 * e, 0.05 * e]; o.tilt = 0.04 * Math.sin(f * 0.6); return o; }
  // 21: relief ... and then the card turns
  const b = 1 - smooth((f - BEAT.glance) / 3), G = smooth((f - BEAT.glance) / 4) * (1 - smooth((f - BEAT.oh + 1) / 3)), h = smooth((f - BEAT.oh) / 4), sh = smooth((f - BEAT.upLook) / 4), z = win(f, 684, 698, 4, 5);
  o.happy = f > 685 && f < BEAT.glance - 1 && !(f > 712 && f < 726) ? 1 : 0; o.mouth = f < BEAT.oh - 3 ? "grin" : f < BEAT.oh ? "flat" : f < BEAT.upLook ? "wobble" : "o"; o.mk = f < BEAT.glance ? 0.9 : 1; o.blush = 0.8 + 0.3 * b; o.sq += 0.016 * Math.sin((f - 682) * 0.22) * b + 0.04 * z + ring(f, 698, -0.03, 4, 0.8) - 0.035 * h - 0.05 * smooth((f - 770) / 5); o.shrug = 0.018 * z + 0.025 * sh; o.lean = 0.03 * Math.sin((f - 682) * 0.11) * b - 0.02 * G; o.tilt = 0.06 * Math.sin((f - 682) * 0.11 + 0.5) * b;
  o.turn = T(f, [[682, 0], [BEAT.glance, 0], [BEAT.glance + 4, -0.36], [BEAT.oh, -0.34], [BEAT.oh + 4, 0], [TOTAL, 0.04]]); o.look = [T(f, [[682, 0], [BEAT.glance, 0], [BEAT.glance + 3, -0.9], [BEAT.oh, -0.9], [BEAT.oh + 3, 0], [TOTAL, 0]]), T(f, [[BEAT.glance, 0], [BEAT.glance + 3, -0.35], [BEAT.oh, -0.35], [BEAT.oh + 3, 0.05], [BEAT.upLook, 0.05], [BEAT.upLook + 3, -0.95], [772, -0.95], [775, -0.4]])]; o.brow = 7 * b + 5 * G + 13 * h; o.worry = 9 * h; o.eyeK = T(f, [[BEAT.glance, 0.2], [BEAT.oh, 0.35], [BEAT.oh + 4, 0.8], [TOTAL, 1]]); o.pupil = 1 - 0.36 * h; o.pitch = -0.1 * sh; o.aR = o.aL = [0.03 * sh, 0.03 * sh]; return o;
};
/** THE BISON: nothing moves in this face, whatever lands behind him */
const bisonAct = (f: number): Pose => {
  const p = placeOf("bison", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; lids(o, 0.44); o.mouth = "flat"; o.brow = 0; o.sq = 0.006 * Math.sin(f * 0.21); o.look = [0, 0];
  if (id === 1) { o.turn = 0.35; o.look = [0.6, 0]; }
  if (id === 3) { const b = Math.max(lidEnv(f, BEAT.blink, 2, 3, 3)); o.turn = 0.1; lids(o, 0.44 + 0.56 * b); }
  if (id === 5) { o.turn = 0.4; o.look = [0.7, 0]; }
  if (id === 21) { const k = smooth((f - BEAT.turnHead) / 12); o.turn = 0.62 * (1 - k); o.look = [0.75 * (1 - k), 0]; lids(o, 0.46 - 0.12 * smooth((f - BEAT.card - 3) / 4)); o.brow = 6 * smooth((f - BEAT.card - 8) / 3); }
  return o;
};
/** WAFFLE-CELL: must jump every time */
const wcAct = (f: number): Pose => {
  const p = placeOf("wc", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.sq = 0.012 * Math.sin(f * 0.27); o.mouth = "smile"; o.mk = 1;
  if (id === 9) { o.press = 1; const k = smooth((f - BEAT.look - 2) / 3); o.look = [0, T(f, [[249, 0], [252, -0.95], [260, -0.95], [264, 0.05]])]; o.eyeK = 0.5 - 0.2 * k; o.brow = 8 - 6 * k; o.mouth = f < 252 ? "smile" : k > 0.5 ? "flat" : "o"; o.sq += ring(f, BEAT.crack, 0.06, 3, 1); lids(o, 0.3 * k); return o; }
  if (id === 10) { o.mouth = "grin"; o.look = [0, T(f, [[282, 0], [298, 0], [300, -0.7], [302, 0], [316, 0], [318, -0.7], [321, 0]])]; o.eyeK = 0.3; o.brow = 8; o.tilt = 0.05 * Math.sin(f * 0.4); return o; }
  if (id === 11) { o.mouth = f < 366 ? "smile" : "crook"; o.eyeK = 0.25; o.brow = 6; o.look = [T(f, [[342, 0], [347, -0.5], [350, 0], [367, 0], [370, 0.4], [373, 0]]), T(f, [[342, 0], [347, -0.8], [351, 0], [367, 0], [370, -0.9], [373, 0]])]; lids(o, 0.18 * smooth((f - 366) / 4)); return o; }
  if (id === 12) { o.mouth = "wobble"; o.eyeK = 0.35; o.brow = 7; o.worry = 7; o.look = [0.2, -0.2]; o.lean = 0.05 * Math.sin(f * 0.7); return o; }
  if (id === 13) { // it can not any more
    const k = smooth((f - BEAT.tired) / 7), s = smooth((f - BEAT.sag) / 6); o.mouth = f < BEAT.tired ? "wobble" : "flat"; lids(o, T(f, [[431, 0.3], [440, 0.4], [451, 0.5], [458, 0.72], [469, 0.74]])); o.worry = 8; o.brow = 2; o.sq += -0.14 * k - 0.4 * s + swing(f, BEAT.sag + 4, 0.08, 5, 0.8) + 0.03 * Math.sin(f * 0.9) * (1 - s); o.lean = 0.05 * Math.sin(f * 0.35) * (1 - s); o.tilt = 0; o.look = [0, 0.4 * k]; return o;
  }
  if (id === 14) { o.sq = -0.5 + 0.012 * Math.sin(f * 0.3) - 0.03 * win(f, 487, 494, 1, 4); lids(o, T(f, [[469, 0.56], [474, 0.5], [BEAT.shut, 1], [500, 1]])); o.mouth = "flat"; o.look = [0, T(f, [[469, 0.4], [474, 0]])]; return o; }
  // 18: hm? ... oh! ... there I am again
  const k = whip(f, BEAT.awake - 2, 5, 0.06, 0.12); o.sq = -0.5 + 0.5 * k + 0.02 * Math.sin(f * 0.5); lids(o, f < BEAT.wake ? 1 : T(f, [[BEAT.wake, 1], [BEAT.wake + 3, 0.45], [BEAT.awake - 2, 0.4], [BEAT.awake + 1, 0]])); o.mouth = f < BEAT.awake - 1 ? "flat" : "grin"; o.eyeK = 0.5 * clamp01(k); o.brow = 10 * clamp01(k); o.look = [T(f, [[631, 0], [638, -0.7], [641, 0.7], [644, 0]]), 0]; return o;
};
/** the four others watch, bored, and follow every jump */
const cellAct = (w: Who, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id, i = CELLS.indexOf(w), ph = i * 1.9; o.sq = 0.01 * Math.sin(f * 0.22 + ph); o.mouth = "flat"; o.mk = 1; o.press = 1; lids(o, 0.36);
  if (id === 9) { o.press = 1; const k = smooth((f - BEAT.look - Math.abs(i - 2) * 0.8) / 4), cx = (2 - i) * 0.22; o.look = [cx * 1.6 * (1 - k) * smooth((f - 250) / 2), T(f, [[249, 0], [252, -0.95], [261, -0.95], [265, 0.05]])]; o.eyeK = 0.45 - 0.35 * k; lids(o, 0.34 * k); o.mouth = f < 251 ? "smile" : k > 0.5 ? (i % 2 ? "flat" : "frown") : "o"; o.brow = 8 * (1 - k); o.sq += ring(f, BEAT.crack, 0.05, 3, 1); return o; }
  let y = 0; for (const [F, h, n] of JUMPS) if (f >= F && f < F + n) { const u = (f - F) / n; y = (4 * u * (1 - u) * h) / 0.5; }
  o.look = [-Math.sign(p[0] - HALL[0]) * (0.35 + 0.35 * Math.min(1, Math.abs(p[0] - HALL[0]))) * (1 - 0.3 * y), 0.9 - 0.75 * y]; o.pitch = 0; o.mouth = i === 3 ? "purse" : i === 0 ? "frown" : "flat"; if (w === "c3") lids(o, 0.36 + 0.3 * win(f, 310, 318, 3, 3)); if (id === 12) lids(o, 0.46); o.tilt = 0.03 * Math.sin(f * 0.1 + ph); return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [28, 58, 105, 155, 170, 234, 590, 600, 716, 760], bison: [26, 130, 690, 726, 757], wc: [294, 311, 333, 361, 381, 429], c1: [291, 330, 405], c2: [297, 336, 397], c3: [301, 325, 416], c4: [288, 316, 424] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "bison" ? bisonAct(f) : who === "wc" ? wcAct(f) : cellAct(who, f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.52, 0.19, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.054];
export const BUB_WIN: [number, number] = [688, BEAT.labelsOff], TELL_WIN: [number, number] = [710, BEAT.labelsOff];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened + 3, BEAT.labelsOff - 4, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0], WF.tell + 3, BEAT.labelsOff - 4, 4), bob: f > 718 && f < 733 ? Math.abs(Math.sin(((f - 718) / (BEAT_P / 1.6)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const WF_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  jacket: "#2f6af0", jacketDk: "#1a3aa8", white: "#ffffff", whiteDk: "#b8c4ec", red: "#f2503e", redDk: "#b8203c", turn: "#ffe08a",
  gold: "#ffbe2e", goldHi: "#ffd75a", goldDk: "#d97a16", field: "#e08a1c", plum: "#5a2378", plumDk: "#3a1458", mint: "#5fdcc0", coral: "#ff7a66", butter: "#ffdf7a",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
/** a point moved sideways as the lens sees it (yaw a, deg): u = where p itself lands on the screen (0 .. 1) in a picture w m wide */
const off = (p: V3, a: number, w: number, u: number): V3 => { const l = (0.5 - u) * w; return [p[0] + Math.cos(a * RAD) * l, p[1], p[2] - Math.sin(a * RAD) * l]; };
/** FR with p at the screen place (u, fy) */
const FU = (f: number, p: V3, w: number, u: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; ease?: CK["ease"] } = {}): CK => FR(f, off(p, yaw, w, u), w, fy, fov, yaw, o);
const B0: V3 = [0, 0, 0], H0 = (x: number, y: number, z: number): V3 => at(HALL, x, y, z), C0L = (x: number, y: number, z: number): V3 => at(CTRL, x, y, z);
/** the picture of frame 775 = the picture of frame 0 */
const HOOK_CAM = (f: number, ease?: CK["ease"]): CK => FU(f, B0, 1.32, 0.668, 0.575, 40, 0, { cy: 1.2, ease });
/** the middle of his hair: the dive ends in calm brown */
const HAIR_Y = 1.486;
const P15 = onSlab(BOARD, -0.39, 0, 5.3), P17 = onSlab(BOARD, 0.39, 0, 5.3), P20 = P15, YB = SLABS[BOARD].yaw;
export const CAMS: Record<number, CK[]> = {
  1: [HOOK_CAM(0), HOOK_CAM(6, "lin"), FU(42, B0, 1.26, 0.675, 0.575, 40, 0, { cy: 1.2, ease: "push" })],
  2: [FU(42, B0, 1.2, 0.36, 0.605, 40, -38, { cy: 1.2 }), FU(65, B0, 1.16, 0.36, 0.605, 40, -38, { cy: 1.2, ease: "push" })],
  3: [FR(65, [POD.x, POD.h, POD.z], 1.42, 0.585, 40, 38, { hy: 0.42, cy: 0.42 }), FR(89, [POD.x, POD.h, POD.z], 1.34, 0.585, 40, 38, { hy: 0.42, cy: 0.42, ease: "push" })],
  4: [FU(89, B0, 1.06, 0.56, 0.53, 40, -76, { cy: 1.25 }), FU(114, B0, 0.99, 0.56, 0.535, 40, -76, { cy: 1.25, ease: "push" })],
  5: [FU(114, B0, 2.45, 0.33, 0.6, 60, 45, { cy: 0.85 }), FU(BEAT.freeze, B0, 2.3, 0.33, 0.6, 60, 45, { cy: 0.85, ease: "lin" }), FU(164, B0, 2.2, 0.33, 0.6, 60, 45, { cy: 0.85, ease: "push" })],
  6: [FU(164, B0, 1.18, 0.5, 0.58, 40, 0, { cy: 1.25 }), FU(204, B0, 1.15, 0.5, 0.58, 40, 0, { cy: 1.25, ease: "push" })],
  7: [FU(204, B0, 1.56, 0.3, 0.56, 40, 122, { cy: 1.05 }), FU(239, B0, 1.48, 0.3, 0.55, 40, 122, { cy: 1.05, ease: "push" })],
  8: [FU(239, B0, 1.1, 0.5, 0.56, 40, 122, { hy: 1.34, cy: 1.25 }), FU(243, B0, 0.034, 0.5, 0.5, 40, 122, { hy: HAIR_Y, cy: HAIR_Y, ease: "in" }), FU(249, B0, 0.03, 0.5, 0.5, 40, 122, { hy: HAIR_Y, cy: HAIR_Y, ease: "lin" })],
  9: [FR(249, C0L(0, 0, -0.35), 2.8, 0.675, 40, 0, { hy: 0.75, cy: 1.0 }), FR(282, C0L(0, 0, -0.35), 2.68, 0.68, 40, 0, { hy: 0.75, cy: 1.0, ease: "push" })],
  10: [FR(282, H0(0, 0, 0), 2.0, 0.66, 44, 0, { hy: 0.35, cy: 1.35 }), FR(342, H0(0, 0, 0), 1.92, 0.66, 44, 0, { hy: 0.35, cy: 1.35, ease: "push" })],
  11: [FR(342, H0(0, 0, 0), 1.36, 0.565, 40, -HYAW, { hy: 0.42, cy: 0.6 }), FR(391, H0(0, 0, 0), 1.24, 0.565, 40, -HYAW, { hy: 0.42, cy: 0.6, ease: "push" })],
  12: [FU(391, H0(0, 0, 0), 2.05, 0.35, 0.66, 46, 8, { hy: 0.35, cy: 1.2 }), FU(431, H0(0, 0, 0), 1.97, 0.35, 0.66, 46, 8, { hy: 0.35, cy: 1.2, ease: "push" })],
  13: [FR(431, H0(0, 0, 0), 1.3, 0.57, 40, HYAW, { hy: 0.36, cy: 0.75 }), FR(469, H0(0, 0, 0), 1.16, 0.6, 40, HYAW, { hy: 0.2, cy: 0.6, ease: "push" })],
  14: [FR(469, H0(0, 0, 0), 1.62, 0.6, 40, HYAW, { hy: 0.2, cy: 0.8 }), FR(500, H0(0, 0, 0), 1.5, 0.6, 40, HYAW, { hy: 0.2, cy: 0.8, ease: "push" })],
  15: [FU(500, P15, 1.56, 0.262, 0.6, 48, YB, { cy: 1.5 }), FU(546, P15, 1.5, 0.26, 0.605, 48, YB, { cy: 1.5, ease: "push" })],
  16: [{ f: 546, pos: at(SKY, 0, 0, 0), look: at(SKY, 0, 0, -20), fov: SKY_FOV }, { f: 586, pos: at(SKY, 0, 0, 0), look: at(SKY, 0, 0, -20), fov: SKY_FOV, ease: "lin" }],
  17: [FU(586, P17, 1.56, 0.722, 0.6, 48, YB, { cy: 1.5 }), FU(631, P17, 1.5, 0.72, 0.605, 48, YB, { cy: 1.5, ease: "push" })],
  18: [FR(631, H0(0, 0, 0), 1.6, 0.62, 40, HYAW, { hy: 0.2, cy: 0.8 }), FR(653, H0(0, 0, 0), 1.45, 0.6, 40, HYAW, { hy: 0.3, cy: 0.5, ease: "push" })],
  19: [FU(653, B0, 1.56, 0.29, 0.6, 40, 118, { cy: 0.9 }), FU(664, B0, 1.54, 0.29, 0.6, 40, 118, { cy: 0.9, ease: "lin" })],
  20: [FU(664, P20, 1.5, 0.29, 0.605, 48, YB, { cy: 1.5 }), FU(682, P20, 1.56, 0.285, 0.6, 48, YB, { cy: 1.5, ease: "hit" })],
  21: [FU(682, B0, 1.44, 0.675, 0.58, 40, 0, { cy: 1.2 }), FU(BEAT.card - 8, B0, 1.38, 0.675, 0.576, 40, 0, { cy: 1.2, ease: "push" }), FU(BEAT.card + 6, B0, 1.33, 0.665, 0.505, 40, 0, { cy: 1.2, ease: "push" }), FU(BEAT.upLook - 1, B0, 1.31, 0.665, 0.5, 40, 0, { cy: 1.2, ease: "lin" }), HOOK_CAM(TOTAL - 1, "push"), HOOK_CAM(TOTAL, "lin")],
};
const mix3 = mix;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** the roll of the picture (rad) */
export const rollAt = (_f: number): number => 0;
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s && f < TOTAL) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const w = inShot(id)[0], p = w ? placeOf(w, f) : undefined; return { cInf: 0, focus: p ? at(p, 0, 1, 0) : [0, 1, 0] };
};
