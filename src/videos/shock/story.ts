// "The door did not shock you, YOU shocked the DOOR" (ShockShort): static electricity. Bean Stories short, timed to words.ts.
// TOTAL 654 frames (21.8 s, deliberately short and dense); the mix is exactly MIX_SAMPLES = 1046400 samples at 48 kHz.
//
// THE PICTURE IDEA: YOU ARE THE THUNDERCLOUD. BEAN struts down the world's longest carpet; cheeky square CHARGES climb aboard like passengers on a tram and all jump off at once when he meets metal.
//   Poor DOOR: polished, friendly, innocent. RUNNING JOKE: a broad square CAT walks beside him and gets fluffier and fluffier, without ever changing her face.
// ONE TABLE: SHOTS / CUTS / BEAT, doorAt, catAt, starAt, SLOTS + CREW (who boards when), leapAt, shoeAt, rideAt, dropAt, airAt, glassAt, voltAt, flipAt, cloudAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/shock/cues.mjs [out.json]`.
// PLACES (metres): END (0) the first door, REV (20) the same door from the other side, LONG (60) the endless hall seen along the carpet, HALL (100) from the side, TUFT (140) in the pile, VOLT (160), AIR (180) outside, WIN (200) at the window,
//   GLASS (210) the window from outside, LEAP (220), TOWN (240), MAT (260) the next door.
// SAFETY + gates: projects/shock-short/SHOCK_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 654;
export const MIX_SAMPLES = 1046400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm wall over the door */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["YOU SHOCKED", false]], 94], [[["THE DOOR", true]], 118]];
export const HOOK_OUT = 105, HOOK_TOP = 0.126, HOOK_X = 0.5, HOOK_BACK = 644;
export const HOOK_PULSE = [39];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 654 frames = 60 beats of 10.9 frames = 165 BPM; beat k starts at sample k * 17440 */
export const BEATS = 60, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  zap: WF.zap, zapPeak: 41, zapFades: 54,
  glare: 59, whistle: 66, doorLooks: 76,
  wrong: WF.wrong, whip: WF.you3, flip: WF.shocked2, doorHit: 127, browsFall: 133,
  walk: WF.every, steps: [159, 170, 181, 192] as const, tuft: 193, stomp: WF.shoes, steal: WF.steal, ride: 229, rideHop: WF.charges,
  pile: 265, thousands: WF.thousands, volts: WF.volts, tenK: 337,
  dry: 348, holiday: WF.dry, dropOff: 366, winter: 385, blocks: [388, 392, 396] as const, sneak: WF.cant, squash: [424, WF.away] as const,
  then: 450, metal: WF.metal, eyes: 476, crouch: 493, jump: 500, once: WF.once,
  so: 526, sorry: 540, mean: WF.mean, cloud: 565, thunder: WF.thundercloud, spark: 598,
  mat: 617, matUp: 623, matTop: 630, bubble: 622, bubbleOff: 644, home: 638, endF: TOTAL,
} as const;

export type Look = "gold" | "late" | "monster" | "violet" | "hall" | "tuft" | "volt" | "cold" | "win" | "leap" | "rose" | "town";
export type Place = "end" | "rev" | "long" | "hall" | "tuft" | "volt" | "air" | "win" | "glass" | "leap" | "town" | "mat";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 59, "gold", "end"),        // THE HOOK: he beams at the door ... ZAP!
  S(2, 59, 90, "late", "end"),       // the DOOR shocked you?! He glares, it whistles
  S(3, 90, 110, "monster", "long"),  // WRONG! What the door saw
  S(4, 110, 149, "violet", "rev"),   // YOU shocked the DOOR: the poor door
  S(5, 149, 193, "hall", "hall"),    // every step on the carpet
  S(6, 193, 229, "tuft", "tuft"),    // the shoe is a tram; they board
  S(7, 229, 265, "tuft", "tuft"),    // tiny charges, very big faces
  S(8, 265, 306, "gold", "long"),    // they pile up
  S(9, 306, 348, "volt", "volt"),    // 10,000 VOLTS
  S(10, 348, 385, "cold", "air"),    // dry: the water drop is on holiday
  S(11, 385, 419, "win", "win"),     // winter air shuts the window
  S(12, 419, 450, "cold", "glass"),  // they can't sneak away: flat on the glass
  S(13, 450, 473, "late", "rev"),    // then you meet some ...
  S(14, 473, 491, "gold", "end"),    // METAL: all eyes light up
  S(15, 491, 526, "leap", "leap"),   // and they all JUMP at once
  S(16, 526, 565, "rose", "end"),    // the door isn't mean
  S(17, 565, 617, "town", "town"),   // you're a walking THUNDERCLOUD
  S(18, 617, 638, "late", "mat"),    // THE LAST LAUGH: the next door has a mat
  S(19, 638, TOTAL, "gold", "end"),  // the first door again = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = { 1: 0.8, 2: 0.795, 3: 0.795, 4: 0.8, 5: 0.808, 6: 0.795, 7: 0.795, 8: 0.8, 9: 0.795, 10: 0.795, 11: 0.8, 12: 0.8, 13: 0.785, 14: 0.8, 15: 0.782, 16: 0.8, 17: 0.8, 18: 0.8, 19: 0.8 };
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id]]);
export const CAP_X: [number, number, number][] = [];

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
export const C0 = 0, hookSide = (_f: number) => false;
export const clockOf = (f: number) => f;
/** hook clock -> film frame */
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f */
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
/** a thing that pops up at f0 (0 .. 1.2 .. 1) */
export const pop = (f: number, f0: number, d = 5) => (f < f0 ? 0 : k1(f, [[f0 - 0.5, 0], [f0 + d * 0.5, 1.18], [f0 + d * 0.8, 0.95], [f0 + d, 1]]));
/** cheap repeatable steps */
export const stepOf = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** a plain jump arc from f0 (n frames, h high) with a crouch before and a squash after: [height, squash] */
export const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const PL: Record<Place, V3> = { end: [0, 0, 0], rev: [20, 0, 0], long: [60, 0, 0], hall: [100, 0, 0], tuft: [140, 0, 0], volt: [160, 0, 0], air: [180, 0, 0], win: [200, 0, 0], glass: [210, 0, 0], leap: [220, 0, 0], town: [240, 0, 0], mat: [260, 0, 0] };
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z: number) => at(PL[p], x, y, z);
/** THE DOOR (local): half width, height, the face, the plate (x from the middle, y0, y1, half width) */
export const DR = { w: 0.5, h: 1.92, face: 1.5, px: 0.16, p0: 0.71, p1: 0.96, pw: 0.125, z: -0.3 };
/** the cat's own step before it */
export const STEP = { y: 0.45, z: 0.56, s: 0.52 };
/** the front of the low furniture (the calm ground of the words): its top */
export const BENCH = { y: 0.77, z0: 0.22, z1: 0.42 };
export const DESK = { y: 0.82, z0: 0.0, z1: 0.45 };
export const SILL = { y: 0.96, x0: 0.04, x1: 0.8, top: 2.0, z: -0.42 };
export const PANE = { x: 0.62, y0: 0.94, y1: 1.98 };
export const TUFT_Y = 0.52;
export const BANK = 0.09;

// ================================================================ THE DOOR ================================================================
export type DMouth = "smile" | "grin" | "flat" | "o" | "wobble" | "purse" | "sad" | "bliss";
export type Door = { p: V3; mir: 1 | -1; sq: number; roll: number; look: [number, number]; lid: number; brow: number; crook: number; worry: number; singe: number; mouth: DMouth; happy: number; pupil: number; blush: number; mat: number; glint: number; next: boolean };
const D0 = (p: V3, mir: 1 | -1, o: Partial<Door> = {}): Door => ({ p, mir, sq: 0, roll: 0, look: [0, 0], lid: 0, brow: 0, crook: 0, worry: 0, singe: 0, mouth: "smile", happy: 0, pupil: 1, blush: 0.6, mat: 0, glint: 0, next: false, ...o });
/** mir 1 = he stands at its left, the plate is on that side */
export const doorAt = (f: number): Door | null => {
  const id = shotAt(f).id;
  if (id === 1 || id === 19) { const g = id === 19 ? f - TOTAL : f, z = f >= BEAT.zap && id === 1, o = D0(at0("end", 0.345, 0, DR.z), 1); o.sq = 0.006 * Math.sin((g / BEAT_P) * Math.PI); o.look = z ? [0, 0] : [T(g, [[-16, 0.2], [-9, -0.8], [0, -0.75], [14, -0.75], [17, 0.1], [22, 0.1], [25, -0.8], [38, -0.85]]), T(g, [[24, 0.1], [30, 0.35], [38, 0.35]])]; o.mouth = z ? "o" : "smile"; o.brow = 0.6 + 0.8 * stepOf(g, 24, 32); o.worry = 0.5 * stepOf(g, 26, 34);
    o.lid = Math.max(lidEnv(f, 15, 1.5, 1, 1.5), id === 19 ? 1 - smooth((f - 638) / 5) : 0); if (z) { const a = f - BEAT.zap; o.lid = 0; o.pupil = 0.55; o.brow = 2; o.worry = 1; o.roll = 0.05 * Math.exp(-a / 7) * Math.cos(a * 0.9) * clamp01(a / 2); o.sq = ring(f, BEAT.zap + 1, 0.07, 5, 0.9); o.p = at(o.p, 0.015 * Math.exp(-a / 8), 0, 0); } return o; }
  if (id === 2) { // innocent: it looks everywhere but at him, then gives itself away
    const o = D0(at0("end", 0.44, 0, DR.z), 1, { singe: 0.6 }), l = stepOf(f, 74, 77); o.look = [T(f, [[59, -0.8], [62, -0.8], [65, 0.75], [73, 0.75], [76, -0.85], [82, -0.85], [84.5, 0.8]]), T(f, [[62, 0], [65, -0.8], [73, -0.8], [76, 0.1], [82, 0.1], [84.5, -0.7]])]; o.mouth = f < 63 ? "flat" : l > 0.5 && f < 83 ? "wobble" : "purse"; o.brow = 1.3; o.worry = 0.5 * l; o.sq = 0.015 * Math.sin((f - 62) * 0.58); o.roll = 0.015 * Math.sin((f - 62) * 0.29); o.blush = 0.9; return o; }
  if (id === 4) { // the victim
    const o = D0(at0("rev", -0.4, 0, DR.z), -1, { singe: 1, crook: 1 }), h = f - BEAT.doorHit; o.look = [f < 117 ? 0.8 : f < 131 ? 0.85 : T(f, [[131, 0.85], [134, 0], [142, 0], [145, 0.7]]), f < 131 ? 0 : T(f, [[133, 0], [136, 0.05]])]; o.mouth = f < BEAT.doorHit ? "wobble" : f < 131 ? "o" : "sad"; o.brow = f < BEAT.doorHit ? 1 : 1.8 - 1.2 * stepOf(f, 131, 137); o.worry = 1; o.pupil = 0.72; o.sq = ring(f, BEAT.doorHit, 0.08, 5, 0.9) - 0.02 * stepOf(f, 134, 140); o.roll = h >= 0 ? -0.06 * Math.exp(-h / 6) * Math.cos(h * 0.8) : 0.01 * Math.sin(f * 1.1); o.lid = Math.max(0.22 * stepOf(f, 133, 138), lidEnv(f, 140, 1.2, 1, 1.5)); return o; }
  if (id === 13) { const o = D0(at0("rev", -0.42, 0, DR.z), -1), n = stepOf(f, 455, 460); o.look = [T(f, [[450, 0], [454, 0], [456, 0.85]]), 0]; o.mouth = f < 456 ? "smile" : "wobble"; o.brow = 0.5 + 1.2 * n; o.worry = n; o.pupil = 1 - 0.3 * n; o.sq = -0.03 * n + 0.012 * n * Math.sin(f * 1.6); o.glint = win(f, 460, 473, 5, 3); return o; }
  if (id === 14) return D0(at0("end", 0.6, 0, DR.z), 1, { look: [-0.85, 0], mouth: "wobble", worry: 1, brow: 1.6, glint: 1 });
  if (id === 15) { const o = D0(at0("leap", 0.56, 0, DR.z), 1), a = f - BEAT.once; o.look = f < BEAT.jump ? [-0.85, 0] : a < 0 ? [-0.7, -0.6] : [0, 0]; o.mouth = f < BEAT.jump ? "wobble" : a < 4 ? "o" : "wobble"; o.brow = 1.8; o.worry = 1; o.pupil = 0.65; o.lid = a >= 0 && a < 4 ? 1 : 0; o.sq = a < 0 ? -0.05 * stepOf(f, 494, 503) : ring(f, BEAT.once, 0.14, 5, 0.85); o.roll = a >= 0 ? 0.09 * Math.exp(-a / 6) * Math.cos(a * 0.8) : 0; o.glint = f < BEAT.once ? 0.6 : 0; o.crook = a >= 2 ? 1 : 0; o.singe = a >= 2 ? 1 : 0; return o; }
  if (id === 16) { const o = D0(at0("end", 0.4, 0, DR.z), 1, { singe: 0.7, crook: 0.5 }), m = stepOf(f, 545, 550); o.look = [T(f, [[526, 0], [530, -0.8], [556, -0.8], [558, -0.8]]), 0.1 * (1 - m)]; o.mouth = f < 545 ? "sad" : "bliss"; o.worry = 1 - 0.6 * m; o.brow = 0.8; o.blush = 0.7 + 0.8 * m; o.lid = Math.max(0.2 * (1 - m), lidEnv(f, 552, 1.2, 1, 1.5)); o.roll = -0.022 * m + 0.012 * Math.sin((f - 526) * 0.29) * m; o.sq = ring(f, 546, 0.03, 4, 0.8); return o; }
  if (id === 18) { const o = D0(at0("mat", 0.44, 0, DR.z), 1, { next: true }), a = stepOf(f, 618, 621); o.look = [T(f, [[617, 0.2], [619, -0.85], [629, -0.85], [632, 0.7], [638, 0.7]]), f > 630 ? -0.5 * stepOf(f, 630, 632) : 0]; o.pupil = 1 - 0.35 * a * (1 - stepOf(f, 629, 632)); o.brow = 0.5 + 1.4 * a * (1 - stepOf(f, 629, 632)); o.worry = a * (1 - stepOf(f, 629, 632)); o.mouth = f < 630 ? "wobble" : "purse"; const u = clamp01((f - BEAT.matUp) / (BEAT.matTop - BEAT.matUp)); o.mat = smooth(u) + ring(f, BEAT.matTop, 0.03, 3, 0.9) * (f >= BEAT.matTop ? 1 : 0); o.sq = ring(f, BEAT.matTop, 0.03, 4, 0.9) + (f > 631 ? 0.012 * Math.sin((f - 631) * 0.58) : 0); return o; }
  return null;
};
/** the plate's middle (world) */
export const plateOf = (d: Door): V3 => at(d.p, -d.mir * DR.px, (DR.p0 + DR.p1) / 2, 0.02);

// ================================================================ THE CAT ================================================================
/** feet = p; fl 0..1 = how charged her fur is */
export type Cat = { p: V3; s: number; fl: number; sq: number; hop: number; roll: number; look: [number, number]; lid: number; step: number; loaf: boolean; brow: number };
const K0 = (p: V3, fl: number, o: Partial<Cat> = {}): Cat => ({ p, s: 1, fl, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0.42, step: -1, loaf: true, brow: 0, ...o });
export const catAt = (f: number): Cat | null => {
  const id = shotAt(f).id;
  if (id === 1 || id === 19) { const g = id === 19 ? f - TOTAL : f, z = f - BEAT.zap, o = K0(at0("end", 0.33, STEP.y, STEP.z), id < 3 && z >= 0 ? 0.1 + 0.16 * smooth(z / 4) : 0.1, { s: STEP.s }); o.sq = 0.012 * Math.sin((g / BEAT_P) * Math.PI * 0.5); o.look = id === 1 && z > 6 ? [-0.1, -0.7] : [0, T(g, [[8, 0], [11, -0.8], [22, -0.8], [25, 0]])]; if (id === 1 && z >= 0) { const [h, q] = hopS(f, BEAT.zap, 8, 0.02, 0); o.hop = h; o.sq += q; o.lid = z < 5 ? 0.1 : Math.max(0.42, lidEnv(f, 49, 1.5, 2, 2)); } return o; }
  if (id === 5) { const w = (f - 149) / (BEAT_P * 1), u = clamp01((f - 149) / 44); return K0(at0("hall", hallX(f) - 0.8, 0, 0.1), 0.15 + 0.22 * u, { loaf: false, step: f, hop: 0.018 * Math.abs(Math.sin(w * Math.PI)), roll: 0.03 * Math.sin(w * Math.PI), look: [f < 166 ? 0 : 0.8, 0], lid: Math.max(0.42, lidEnv(f, 163, 1.5, 1, 1.5)) }); }
  if (id === 8) { const w = (f - 265) / BEAT_P, u = smooth((f - 265) / 38); return K0(at0("long", -0.42, 0, 0.12), 0.42 + 0.22 * u + ring(f, 284, 0.05, 4, 0.9), { loaf: false, step: f, hop: 0.018 * Math.abs(Math.sin(w * Math.PI)), roll: 0.025 * Math.sin(w * Math.PI), look: [T(f, [[265, 0], [278, 0], [281, 0.85], [292, 0.85], [295, 0]]), 0], lid: Math.max(0.42, lidEnv(f, 296, 1.5, 1, 1.5)) }); }
  if (id === 9) { const u = smooth((f - 306) / 30); return K0(at0("volt", -0.48, DESK.y, 0.12), 0.45 + 0.1 * u + 0.012 * Math.sin(f * 1.7) * u + ring(f, BEAT.tenK, 0.08, 4, 0.9), { sq: ring(f, BEAT.tenK, 0.08, 4, 0.9), look: [0, T(f, [[306, 0], [312, 0], [315, -0.8], [333, -0.8], [336, 0]])], lid: Math.max(0.42, lidEnv(f, 342, 1.5, 1, 2)), brow: win(f, 338, 348, 2, 3) }); }
  if (id === 16) { const o = K0(at0("end", -0.98, 0, 0.2), 0.75 - 0.5 * smooth((f - 530) / 8)); void o; return null; }
  if (id === 17) { const u = smooth((f - 572) / 14); return K0(at0("town", 0.58 + 0.1 * (1 - u), 1.36 + 0.025 * Math.sin(f * 0.16), 0.1), 1, { s: 0.58, sq: 0.02 * Math.sin(f * 0.21), look: [T(f, [[565, 0], [588, 0], [591, -0.85], [600, -0.85], [603, 0]]), 0], lid: Math.max(0.42, lidEnv(f, 581, 1.5, 1, 1.5), lidEnv(f, 609, 1.5, 2, 2)), roll: 0.03 * Math.sin(f * 0.13) }); }
  if (id === 18) return K0(at0("mat", 0.36, STEP.y, STEP.z), 0.26 - 0.12 * smooth((f - 617) / 20), { s: STEP.s, look: [T(f, [[617, 0], [624, 0], [627, 0.8], [633, 0.8], [635, 0]]), T(f, [[624, 0], [627, -0.7], [633, -0.7], [635, 0]])], sq: 0.012 * Math.sin(f * 0.3) });
  return null;
};

// ================================================================ THE CHARGES ================================================================
export type CMouth = "grin" | "smile" | "o" | "flat" | "wobble" | "bliss";
/** one passenger: p = its feet (world), s = its size (m), hat 0..4 */
export type Charge = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; happy: number; mouth: CMouth; eyeK: number; glint: number; hat: number; flat: number };
export const Q0 = (p: V3, s: number, hat: number, o: Partial<Charge> = {}): Charge => ({ p, s, sq: 0, roll: 0, look: [0, 0], lid: 0, happy: 0, mouth: "grin", eyeK: 0, glint: 0, hat, flat: 0, ...o });
/** the seats on BEAN: on = "hat" (metres from the middle of the crown's top) or a shoulder (metres from his feet, x outward); z = depth */
export type Slot = { on: "hat" | "L" | "R"; x: number; y: number; z: number; s: number };
const H = (x: number, y: number, z = 0.05, s = 0.13): Slot => ({ on: "hat", x, y, z, s }), SH = (on: "L" | "R", x: number, y: number, z = 0.2, s = 0.125): Slot => ({ on, x, y, z, s });
export const SLOTS: Slot[] = [H(0.0, 0), SH("L", 0.33, 0.95), H(-0.14, 0), SH("R", 0.33, 0.95), H(0.14, 0), H(-0.07, 0.115), SH("R", 0.345, 1.065, 0.18), H(0.07, 0.115), SH("L", 0.345, 1.065, 0.18), H(-0.27, -0.12, 0.06), H(0.27, -0.12, 0.06), H(-0.2, 0.11, -0.05), H(0.21, 0.11, -0.05), H(0.0, 0.225), H(-0.26, 0.0, -0.04), H(0.27, 0.0, -0.04), H(-0.13, 0.22, 0.02), H(0.14, 0.22, 0.02)];
export const CREW = SLOTS.length;
/** when passenger i lands on his seat (a frame of the film) */
export const BOARD: number[] = [171, 182, 187, 276, 279, 283, 286, 289, 292, 295, 298, 301, 304, 318, 321, 325, 329, 333];
/** how many ride on him in the shot of f (all of them from the volts on) */
export const aboard = (i: number, f: number): "no" | "yes" | "hop" => { const id = shotAt(f).id; if ([11, 13, 14].includes(id)) return "yes"; if (id === 15) return f < BEAT.jump ? "yes" : "no"; if (![5, 8, 9].includes(id)) return "no"; const b = BOARD[i], a = SHOTS[id - 1].a; return f >= b ? "yes" : f >= b - 11 && b - 11 >= a ? "hop" : "no"; };
/** THE LEAP: passenger i takes off at JUMP + a hair, flies over in one gigantic arc and lands on the plate's side of the door exactly at ONCE; u 0..1 */
export const leapU = (i: number, f: number): number => clamp01((f - (BEAT.jump - 1 + 0.35 * (i % 5))) / (BEAT.once - BEAT.jump + 1 - 0.35 * (i % 5)));

// ---- the shoe = a tram (TUFT)
export const shoeAt = (f: number): { p: V3; rot: number; sq: number } | null => { const id = shotAt(f).id; if (id !== 6) return null; const y = f < BEAT.stomp ? k1(f, [[193, 0.62], [195, 0.66], [201, 0]]) : f < 220 ? 0 : 0.3 * smooth((f - 220) / 9); return { p: at0("tuft", 0.08 - 0.22 * (1 - smooth((f - 193) / 8)), TUFT_Y + y, 0), rot: f < BEAT.stomp ? -0.09 * smooth((201 - f) / 6) : 0.05 * smooth((f - 220) / 6), sq: ring(f, BEAT.stomp, -0.06, 4, 0.9) }; };
/** the little crowd in the carpet: they wait, bounce off the ground when he lands, hop on to the sole's broad edge */
export const crowdAt = (f: number): Charge[] => {
  const id = shotAt(f).id, out: Charge[] = [];
  if (id === 6) { const sh = shoeAt(f)!; for (let i = 0; i < 6; i++) { const x0 = -0.62 + i * 0.245, z0 = 0.34, x1 = -0.56 + i * 0.235, b = 209 + [2, 0, 4, 1, 5, 3][i] * 1.8, u = clamp01((f - b) / 8), g0 = TUFT_Y - 0.06, [h] = hopS(f, BEAT.stomp + 1, 6, 0.09 + 0.03 * (i % 3), 0), idle = f < 200 ? 0.03 * Math.abs(Math.sin(((f - 193) / 5.45 + i * 0.33) * Math.PI)) : 0;
    const y1 = sh.p[1] - PL.tuft[1] + 0.155 + (x1 - 0.08) * -Math.sin(sh.rot) * 0, y = u <= 0 ? g0 + h + idle : g0 + (y1 - g0) * smooth(u) + 0.2 * Math.sin(u * Math.PI); const on = u >= 1; out.push(Q0(at0("tuft", x0 + (x1 - x0) * smooth(u), y, z0 + (0.3 - z0) * u), 0.205, i % 5, { sq: u <= 0 ? ring(f, 208, -0.12, 3, 0.9) + (f >= b - 3 ? -0.18 * smooth((f - b + 3) / 3) : 0) : on ? ring(f, b + 8, -0.16, 3, 0.9) : 0.1, roll: u > 0 && !on ? 0.25 * Math.sin(u * Math.PI) * (i % 2 ? 1 : -1) : 0, look: f < 200 ? [0.15, -0.9] : f < 206 ? [0, 0] : on ? (f > 222 ? [0, 0] : [i % 2 ? -0.7 : 0.7, 0]) : [0, -0.8], eyeK: f < 206 ? 0.7 : 0.2, mouth: f < 200 ? "grin" : f < 206 ? "o" : "grin", happy: on && f > 223 ? 1 : 0 })); } }
  if (id === 7) { // three passengers, very pleased with themselves
    for (let i = 0; i < 3; i++) { const b = 229 + [3, 0, 6][i], [h, q] = hopS(f, b, 7, 0.16, 0), [h2, q2] = hopS(f, BEAT.rideHop + [2, 0, 2][i], 8, 0.09, 3), sw = Math.sin(((f - 229) / BEAT_P) * Math.PI + i * 0.5), u = clamp01((f - b + 4) / 4); if (u <= 0) continue; const nx = i === 1 ? T(f, [[236, 0], [240, 0], [250, 0], [253, 0]]) : 0;
      out.push(Q0(at0("tuft", (-0.35 + i * 0.35), TUFT_Y + 0.12 + rideAt(f) + (f < b ? -0.45 * (1 - u) : h) + h2, 0.5), 0.315, [1, 0, 3][i], { sq: (f < b ? 0.1 : q) + q2 + 0.02 * sw, roll: 0.045 * sw, look: [T(f, [[229, 0], [241, 0], [243.5, i === 0 ? 0.85 : i === 2 ? -0.85 : nx], [250, i === 0 ? 0.85 : i === 2 ? -0.85 : nx], [252, 0]]), i === 1 ? T(f, [[250, 0], [253, -0.8], [259, -0.8], [261, 0]]) : 0], happy: f >= BEAT.rideHop + 11 && i !== 1 ? 1 : 0, lid: i === 1 ? lidEnv(f, 247, 1.2, 1, 1.5) : 0, mouth: i === 1 && f > 252 ? "bliss" : "grin", eyeK: 0.4 })); } }
  if (id === 16) for (let i = 0; i < 4; i++) out.push(Q0(at0("end", [0.21, 0.355, 0.56, 0.72][i], [DR.p1, DR.p1, 0.55, 0.55][i] + 0.012 + 0.025 * Math.abs(Math.sin(((f - 526) / BEAT_P + i * 0.25) * Math.PI)), -0.18), 0.135, i, { look: [i < 2 ? -0.6 : 0, f < 545 ? 0.5 : 0], happy: f > 548 ? 1 : 0, mouth: f < 545 ? "flat" : "grin", sq: 0.03 * Math.sin(f * 0.58 + i) }));
  if (id === 11) { // three of them sneak along the sill to the window
    for (let i = 0; i < 3; i++) { const g = f - 385, x = 0.22 + i * 0.17 + 0.04 * smooth((g - 20) / 8), tip = Math.abs(Math.sin(((f - 385) / 4 + i * 0.5) * Math.PI)); const mv = f > 402 && f < 416 ? 1 : 0; out.push(Q0(at0("win", x, SILL.y + 0.012 + 0.03 * tip * mv, SILL.z + 0.3), 0.135, [2, 0, 4][i], { look: f < 389 ? [0.2, -0.7] : f < 402 ? [0, -0.8] : f < 412 ? [i === 2 ? 0 : 0.8, 0] : [0, -0.9], mouth: f < 389 ? "grin" : f < 402 ? "o" : f < 412 ? "flat" : "wobble", eyeK: 0.5, roll: 0.07 * mv * Math.sin((f / 4) * Math.PI + i), sq: BEAT.blocks.reduce((a, e) => a + ring(f, e + 5, -0.06, 3, 0.9), 0) })); } }
  if (id === 12) { // flat on the glass, one after the other; slowly they slide down
    const P: [number, number, number, number][] = [[-0.41, 1.44, 421, 0], [0.41, 1.4, 424, 2], [-0.4, 1.12, 427, 3], [0.4, 1.09, 429, 1]];
    P.forEach(([x, y, b, hat], i) => { const u = clamp01((f - b + 6) / 6); if (f < b - 6) return; const on = f >= b, sl = on ? 0.05 * smooth((f - b - 6) / 18) : 0; out.push(Q0(at0("glass", x * (0.86 + 0.14 * u), y - sl - 0.25 * (1 - u), on ? -0.04 : -0.45 + 0.4 * u), on ? 0.27 : 0.16 + 0.1 * u, hat, { flat: on ? 1 : 0, sq: on ? ring(f, b, -0.14, 4, 0.9) : 0.12, look: on ? [T(f, [[b + 5, 0], [b + 8, i % 2 ? -0.8 : 0.8], [b + 14, i % 2 ? -0.8 : 0.8], [b + 16, 0]]), 0] : [0, 0], mouth: on ? "wobble" : "o", eyeK: 0.6, lid: on ? lidEnv(f, b + 11, 1.2, 1, 1.5) : 0, roll: 0.05 * (i % 2 ? 1 : -1) })); }); }
  return out;
};
/** the ride: how the tram's step sways up and down (m) */
export const rideAt = (f: number): number => (shotAt(f).id === 7 ? 0.035 * Math.sin(((f - 229) / BEAT_P) * Math.PI) : 0);

// ================================================================ EFFECTS, BOARDS ================================================================
/** THE STAR: a broad flat board (never a line): middle, radius, turn */
export type Star = { p: V3; r: number; rot: number; big: boolean };
const burst = (f: number, f0: number, f1: number) => (f < f0 || f >= f1 ? 0 : k1(f, [[f0, 0.42], [f0 + 1.5, 1.16], [f0 + 3.5, 0.95], [f0 + 6, 1.02], [f1 - 6, 1], [f1, 0.62]]));
export const starsAt = (f: number): Star[] => {
  const id = shotAt(f).id, out: Star[] = [];
  if (id === 1) { const k = burst(f, BEAT.zap, 62); if (k > 0) { out.push({ p: at0("end", 0.04, 1.02, -0.2), r: 0.94 * k, rot: 0.1 + 0.03 * Math.sin((f - 38) * 0.32), big: true }); } }
  if (id === 3) { const g = f - 90; out.push({ p: at0("long", 0, 1.22, -0.3), r: 0.84 * k1(g, [[0, 0.7], [3, 1.08], [6, 1], [20, 1.03]]), rot: 0.05 * Math.sin(g * 0.29), big: true }); }
  if (id === 4) { const k = burst(f, BEAT.doorHit, 146); if (k > 0) out.push({ p: at0("rev", -0.17, 0.84, -0.06), r: 0.21 * k, rot: 0.05 * Math.sin((f - 127) * 0.4), big: false }); }
  if (id === 15) { const k = burst(f, BEAT.once, 540); if (k > 0) out.push({ p: at0("leap", 0.42, 1.15, -0.42), r: 1.42 * k, rot: 0.12 + 0.03 * Math.sin((f - 511) * 0.3), big: true }); }
  if (id === 17) for (const [b, x, y, r] of [[BEAT.thunder + 2, -0.68, 0.5, 0.2], [BEAT.spark + 2, 0.62, 0.55, 0.18]] as number[][]) { const g = f - b; if (g >= 0 && g < 17) out.push({ p: at0("town", x, y, 0.24), r: r * k1(g, [[0, 0.3], [2, 1.15], [4, 1], [12, 1], [17, 0.1]]), rot: 0.06 * Math.sin(g * 0.4), big: false }); }
  return out;
};
/** the counter */
export const voltAt = (f: number): number => { const n = Math.round(k1(f, [[306, 1200], [312, 2300], [322, 5200], [331, 8600], [BEAT.tenK, 10000]]) / 10) * 10; return f >= BEAT.tenK ? 10000 : Math.min(9990, n); };
export const voltPop = (f: number): number => 1 + ring(f, BEAT.tenK, 0.09, 4, 0.85);
/** the arrow over the two: 0 = door > you, 1 = turned round: you > door */
export const flipAt = (f: number): number => clamp01(whip(f, BEAT.flip - 2, 11, 0.08, 0.06)) + (f > BEAT.flip + 9 ? 0 : 0);
/** THE DROP (AIR): the water drop leaves for his holiday; the sign swings down */
export type Drop = { p: V3; s: number; hop: number; sq: number; roll: number; shades: number; look: [number, number]; mouth: CMouth; turn: number };
export const dropAt = (f: number): Drop | null => { if (shotAt(f).id !== 10) return null; const g = f - BEAT.dropOff, n = 6.5, k = Math.floor(Math.max(0, g) / n), u = (Math.max(0, g) % n) / n, w = clamp01(g / 19), go = g >= 0; const [h0, q0] = hopS(f, 351, 7, 0.1, 2); return { p: at0("air", -0.12 + 0.66 * w, 0.62 + 0.24 * w, 0.1 - 2.6 * w), s: 0.92, hop: go ? 4 * 0.2 * u * (1 - u) : h0, sq: go ? 0.1 * Math.cos(u * Math.PI * 2) - 0.04 : q0 - 0.14 * smooth((f - 361) / 5) * (go ? 0 : 1), roll: go ? 0.07 * (k % 2 ? 1 : -1) : 0.03 * Math.sin((f - 348) * 0.3), shades: smooth((f - 354) / 3.5), look: [0, 0], mouth: f < 354 ? "smile" : "grin", turn: 0 }; };
export const signAt = (f: number): number => (shotAt(f).id === 10 ? (f < BEAT.holiday - 4 ? 1 : f < BEAT.holiday ? 1 - ((f - BEAT.holiday + 4) / 4) ** 2 : 0.09 * Math.abs(Math.sin((f - BEAT.holiday) * 0.6)) * Math.exp(-(f - BEAT.holiday) / 3.5)) : 1);
/** THE WINTER AIR (WIN): three big square blocks shut the window: [x, y, height over the place, squash] */
export const airAt = (f: number): { x: number; y: number; s: number; dy: number; sq: number; lid: number }[] => (shotAt(f).id !== 11 ? [] : BEAT.blocks.map((b, i) => { const u = clamp01((f - b + 1) / 6), [x, y, s] = [[0.235, 0, 0.36], [0.6, 0, 0.36], [0.42, 0.365, 0.5]][i]; return { x, s, y: SILL.y + 0.02 + y, dy: 1.5 * (1 - u * u), sq: ring(f, b + 5, -0.09, 4, 0.9), lid: Math.max(0.5, lidEnv(f, 407 + i * 3, 1.5, 2, 2)) }; }));
/** THE STORM CLOUD: how far it has grown 0..1 (TOWN), as a leftover crown (MAT) */
export const cloudAt = (f: number): number => { const id = shotAt(f).id; return id === 17 ? 0.62 + 0.38 * k1(f, [[565, 0], [582, 0], [586, 1.1], [589, 0.97], [592, 1]]) : id === 18 ? 0.5 : 0; };

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([6, 7, 10].includes(id) ? [] : ["bean"]);
/** the strut along the hall: his x at f (local) */
export const VW = 0.036;
export const hallX = (f: number) => 0.36 + VW * (f - 171);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  switch (id) {
    case 2: return at0("end", -0.44, 0, 0); case 3: return at0("long", 0, 0, 0); case 4: return at0("rev", 0.37, 0, 0); case 5: return at0("hall", hallX(f), 0, 0); case 8: return at0("long", 0.42, 0, 0); case 9: return at0("volt", 0.46, 0, 0);
    case 11: return at0("win", -0.32, 0, 0); case 12: return at0("glass", 0, -0.02, -0.5); case 13: return at0("rev", 0.45 + 0.1 * (1 - smooth((f - 450) / 15)), 0, 0); case 14: return at0("end", -0.3, 0, 0); case 15: return at0("leap", -0.68, 0, 0); case 16: return at0("end", -0.47, 0, 0);
    case 17: return at0("town", -0.3, 0, 0); case 18: return at0("mat", -0.38 - 0.03 * (1 - smooth((f - 617) / 13)), 0, 0); case 19: return at0("end", -0.3 - 0.06 * (1 - smooth((f - 638) / 9)), 0, 0); default: return at0("end", -0.3, 0, 0);
  }
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** solid stand-ins that throw the long shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => { const out: { p: V3; w: number; h: number }[] = [], c = catAt(f); if (c) out.push({ p: at(c.p, 0, c.hop, -0.05), w: 0.25 + 0.2 * c.fl, h: 0.3 + 0.3 * c.fl }); return out; };

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.zap, kick: 1.7, id: "ZAP", in: [1] }, { f: BEAT.glare, kick: 0, id: "glare", in: [2] }, { f: BEAT.whistle, kick: 0, id: "doorwhistles", in: [2] }, { f: BEAT.doorLooks, kick: 0, id: "doorpeeks", in: [2] },
  { f: BEAT.wrong, kick: 1.1, id: "WRONG", in: [3] }, { f: BEAT.whip, kick: 0.4, id: "whip", in: [4] }, { f: BEAT.flip, kick: 0, id: "arrowturns", in: [4] }, { f: BEAT.doorHit, kick: 0.9, id: "DOORHIT", in: [4] }, { f: BEAT.browsFall, kick: 0, id: "browsfall", in: [4] },
  ...BEAT.steps.map((f, i) => ({ f, kick: 0.12, id: "step" + (i + 1), in: [5] })), { f: BEAT.stomp, kick: 1.4, id: "STOMP", in: [6] }, { f: BEAT.steal, kick: 0, id: "STEAL", in: [6] }, { f: BEAT.ride, kick: 0, id: "ride", in: [7] }, { f: BEAT.rideHop + 8, kick: 0.4, id: "RIDEHOP", in: [7] },
  ...BOARD.filter((b) => b > 265 && b < 306).map((f, i) => ({ f, kick: 0.05, id: "board" + (i + 1), in: [8] })), { f: BEAT.tenK, kick: 1.1, id: "TENTHOUSAND", in: [9] },
  { f: BEAT.holiday, kick: 0.3, id: "signdrops", in: [10] }, { f: BEAT.dropOff, kick: 0, id: "dropleaves", in: [10] }, ...BEAT.blocks.map((f, i) => ({ f: f + 5, kick: 0.45, id: "airblock" + (i + 1), in: [11] })), ...[421, 424, 427, 429].map((f, i) => ({ f, kick: 0.35, id: "SQUASH" + (i + 1), in: [12] })),
  { f: BEAT.metal, kick: 0.3, id: "METAL", in: [14] }, { f: BEAT.eyes, kick: 0, id: "eyeslightup", in: [14] }, { f: BEAT.jump, kick: 0.5, id: "JUMP", in: [15] }, { f: BEAT.once, kick: 1.9, id: "ONCE", in: [15] },
  { f: BEAT.sorry, kick: 0, id: "sorry", in: [16] }, { f: BEAT.mean, kick: 0, id: "friends", in: [16] }, { f: BEAT.thunder, kick: 1.3, id: "THUNDERCLOUD", in: [17] }, { f: BEAT.spark, kick: 0.2, id: "spark", in: [17] }, { f: BEAT.matUp, kick: 0, id: "matup", in: [18] }, { f: BEAT.matTop, kick: 0.25, id: "matstops", in: [18] }, { f: BEAT.home, kick: 0, id: "home", in: [19] },
];
export const lookMix = (f: number): [Look, Look, number] => [shotAt(f).look, shotAt(f).look, 0];
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; /** his hair stands up in broad flat planes 0..1 */ zap: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const T = k1;
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** THE STRUT: chest out, chin up, eyes half closed with pride; one step a beat; k = how big */
const strut = (o: Pose, f: number, f0: number, k = 1, lift = 0.075) => { const w = (f - f0) / BEAT_P, s = Math.sin(w * Math.PI), c = Math.abs(Math.sin(w * Math.PI)); o.lR = [0, lift * Math.max(0, s) * k]; o.lL = [0, lift * Math.max(0, -s) * k]; o.hop += 0.026 * c * k; o.lean += 0.055 * Math.sin(w * Math.PI + 0.35) * k; o.tilt += -0.05 * s * k; o.sq += (0.03 - 0.055 * Math.pow(1 - c, 3)) * k; o.aR = [0.04 * Math.max(0, s) * k, 0.03 * Math.max(0, s) * k]; o.aL = [0.04 * Math.max(0, -s) * k, 0.03 * Math.max(0, -s) * k]; o.hatR += 0.03 * s * k; };
/** THE HOOK as he lives it (g < 0 = the last frames of the film): beaming, closer and closer, his hair slowly rising in flat planes */
const near = (o: Pose, g: number) => {
  const b = Math.abs(Math.sin((g / (2 * BEAT_P)) * Math.PI)), w = Math.sin((g / (2 * BEAT_P)) * Math.PI); o.hop = 0.012 * b; o.sq = 0.012 + 0.018 * b; o.lean = 0.028 + 0.012 * w; o.bend = 0.02; o.tilt = 0.075 + 0.03 * w; o.turn = 0.34; o.zap = 0.2; o.hatR = 0.02 * w; o.mouth = "grin"; o.mk = 1.55; o.brow = 11 + b; o.blush = 1.4; o.eyeK = 0.55; o.wet = 0.6; o.pupil = 1.12; o.look = [0.55, 0.05]; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273);
  if (id === 1) {
    if (f < BEAT.zap) { near(o, f); const a = smooth((f - 21) / 15); o.zap = 0.2 + 0.2 * smooth(f / 36); o.lean += 0.06 * a; o.sq -= 0.03 * smooth((f - 32) / 5); o.look = [T(f, [[0, 0.55], [9, 0.55], [12, 0], [17, 0], [20, 0.85]]), T(f, [[20, 0.05], [24, 0.5]])]; o.happy = 0; lids(o, lidEnv(f, 14, 1.4, 1, 1.4)); o.shrug = 0.02 * a; o.eyeK = 0.55 + 0.25 * a; return o; }
    const g = f - BEAT.zap, k = Math.exp(-g / 7); o.zap = T(f, [[38, 0.4], [40, 1.18], [43, 0.94], [46, 1.02], [59, 0.97]]); o.hop = 0.1 * Math.sin(clamp01(g / 9) * Math.PI); o.sq = 0.13 * k * Math.cos(g * 0.75); o.lean = T(f, [[38, 0.09], [41, -0.05], [47, -0.02], [59, -0.02]]); o.bend = -0.05; o.tilt = -0.08 + 0.05 * k * Math.sin(g * 1.0); o.turn = T(f, [[38, 0.34], [41, 0.05], [59, 0.16]]); o.look = [T(f, [[38, 0], [50, 0], [53, 0.85]]), 0]; o.mouth = "o"; o.mk = f < 52 ? 1 : 0.6; o.eyeK = 1.1; o.pupil = 0.5; o.brow = 15; o.worry = 7; o.hatY = 0.1 * Math.sin(clamp01(g / 10) * Math.PI); o.hatR = 0.14 * k * Math.sin(g * 0.7); o.aR = [0.12, 0.1]; o.aL = [0.03, 0.02]; o.shrug = 0.04 * k; return o; }
  if (id === 2) { // who, me? HIM! leaning in, one brow up
    const a = smooth((f - 59) / 5), b = smooth((f - 70) / 4); o.zap = 0.92; o.hatR = -0.13; o.turn = 0.62; o.lean = -0.03 + 0.06 * a + 0.03 * b + 0.01 * Math.sin(f * 0.6); o.bend = 0.05 * a; o.tilt = 0.06 * a + 0.05 * b; o.look = [f > 82 ? T(f, [[82, 0.95], [84, 0], [90, 0]]) : 0.95, 0.02]; lids(o, 0.36); o.lidL = 0.48; o.bL = -9; o.bR = 11 * b; o.brow = -4; o.mouth = "crook"; o.mk = 0.9; o.sq = -0.03 * a + ring(f, 70, 0.05, 4, 0.85); o.blush = 1.3; o.shrug = 0.03 * b; o.hop = 0; return o; }
  if (id === 3) { // what the door saw
    const g = f - 90; o.zap = 1.12 + 0.05 * Math.sin(f * 0.7); o.look = [0, 0]; lids(o, 0.3); o.brow = -9; o.mouth = "grin"; o.mk = 1.5; o.eyeK = 0.7; o.pupil = 0.62; o.sq = 0.05 * smooth(g / 5) + ring(f, 92, 0.05, 4, 0.8); o.tilt = 0.06 * Math.sin(g * 0.29); o.lean = 0.05 * Math.sin(g * 0.29); o.shrug = 0.045; o.hatR = 0.05 * Math.sin(g * 0.29 + 1); o.aR = [0.09, 0.05]; o.aL = [0.09, 0.05]; o.blush = 0.5; o.hop = 0.015 * Math.abs(Math.sin(g * 0.29)); return o; }
  if (id === 4) { // me?!
    const h = f - BEAT.doorHit, k = smooth((f - 117) / 5); o.zap = 0.95; o.hatR = 0.1; o.turn = f < 134 ? -0.42 : -0.42 + 0.3 * smooth((f - 134) / 4); o.look = [T(f, [[110, -0.9], [115, -0.9], [117, -0.2], [125, -0.4], [128, -0.95], [136, -0.95], [139, 0]]), T(f, [[115, 0], [117.5, -0.9], [125, -0.9], [128, 0]])]; o.brow = 4 + 9 * k; o.worry = 8 * smooth((f - 127) / 3); o.mouth = f < 117 ? "crook" : h < 0 ? "smile" : f < 134 ? "o" : "wobble"; o.mk = 0.85; o.eyeK = 0.4 + 0.5 * k; o.pupil = 1 - 0.35 * k; o.lean = 0.02 + (h >= 0 ? 0.05 * smooth(h / 4) : -0.03 * k); o.sq = ring(f, 127, 0.06, 4, 0.9) - 0.03 * smooth((f - 134) / 5); o.tilt = -0.05 + 0.1 * smooth((f - 134) / 5); o.shrug = 0.035 * smooth((f - 134) / 4); o.blush = 1.2; return o; }
  if (id === 5) { strut(o, f, 149 - 0.9, 1); o.zap = 0.12 + 0.3 * smooth((f - 160) / 30); o.turn = 0.26; o.pitch = -0.5; lids(o, 0.42); o.brow = 9; o.mouth = "grin"; o.mk = 1.1; o.look = [0.3, 0]; if (f > 172 && f < 182) o.look = [0, -0.9]; o.sq += ring(f, 171, -0.05, 4, 0.9) + ring(f, 187, -0.05, 4, 0.9); return o; }
  if (id === 8) { strut(o, f, 265, 1, 0.06); const n = BOARD.filter((b) => b > 265 && f >= b).length; o.zap = 0.4 + 0.02 * n; o.pitch = -0.25; o.mouth = f < 284 ? "grin" : "wobble"; o.mk = 1.1; lids(o, 0.4 * (1 - smooth((f - 281) / 4))); o.brow = 8 + 4 * smooth((f - 282) / 4); o.worry = 5 * smooth((f - 284) / 5); o.look = [T(f, [[265, 0], [282, 0], [285, 0.6], [291, -0.6], [297, 0]]), T(f, [[282, 0], [285, -0.85], [294, -0.85], [297, 0]])]; o.eyeK = 0.5 * smooth((f - 283) / 4); o.pupil = 1 - 0.25 * smooth((f - 283) / 4); o.sq += -0.035 * smooth((f - 280) / 20) + BOARD.reduce((a, b) => a + (b > 265 ? ring(f, b, -0.03, 3, 0.9) : 0), 0); return o; }
  if (id === 9) { const g = f - BEAT.tenK, e = smooth((f - 306) / 26), j = 0.012 * e * Math.sin(f * 1.35); o.zap = 0.75 + 0.4 * e + ring(f, BEAT.tenK, 0.12, 4, 0.9); o.lean = j; o.tilt = -1.6 * j + 0.03 * Math.sin(f * 0.2); o.look = [T(f, [[306, 0], [311, 0], [314, -0.55], [333, -0.55], [336, 0]]), T(f, [[311, 0], [314, -0.9], [333, -0.9], [336, 0]])]; o.mouth = g < 0 ? "wobble" : "o"; o.mk = 0.9; o.eyeK = 0.6 + 0.4 * e; o.pupil = 1 - 0.45 * e; o.brow = 11 + 3 * e; o.worry = 7; o.sq = -0.04 + ring(f, BEAT.tenK, 0.1, 5, 0.85); o.shrug = 0.03 * e; o.hop = 0.05 * Math.sin(clamp01(g / 7) * Math.PI); o.blush = 1.3; return o; }
  if (id === 11) { o.zap = 0.8; o.turn = 0.4; o.look = [f < 401 ? 0.9 : T(f, [[401, 0.9], [404, 0], [409, 0], [412, 0.9]]), T(f, [[385, -0.2], [398, 0.1]])]; o.brow = 7 + 4 * win(f, 388, 402, 3, 3); o.mouth = f < 402 ? "o" : "crook"; o.mk = f < 402 ? 0.5 : 0.9; o.lean = 0.02 * Math.sin(f * 0.2) + 0.03; o.sq = BEAT.blocks.reduce((a, e) => a + ring(f, e + 5, -0.035, 3, 0.9), 0); o.tilt = 0.05 + 0.05 * smooth((f - 403) / 5); o.eyeK = 0.35; lids(o, lidEnv(f, 403, 1.2, 1, 1.5)); return o; }
  if (id === 12) { o.zap = 0.8; o.look = [T(f, [[419, 0], [421, -0.85], [423.5, 0.85], [426.5, -0.85], [429, 0.85], [435, 0.85], [438, 0]]), 0]; o.turn = 0.25 * o.look[0]; o.mouth = f < 438 ? "o" : "crook"; o.mk = 0.6; o.eyeK = 0.6; o.pupil = 0.78; o.brow = 10; o.tilt = 0.05 * o.look[0]; o.sq = [421, 424, 427, 429].reduce((a, e) => a + ring(f, e, -0.03, 3, 0.9), 0); o.worry = 4; lids(o, lidEnv(f, 441, 1.2, 1, 1.5)); return o; }
  if (id === 13) { const k = 1 - smooth((f - 463) / 4); strut(o, f, 451, k); o.zap = 0.75; o.turn = -0.35; o.pitch = -0.3; lids(o, 0.38 * k); o.brow = 9; o.mouth = "grin"; o.mk = 1.2; o.look = [-0.6, 0.1]; o.sq += ring(f, 466, -0.05, 4, 0.9); return o; }
  if (id === 14) { const k = smooth((f - 476) / 3); o.zap = 0.7; o.turn = 0.12; o.mouth = f < 477 ? "grin" : "wobble"; o.mk = 1.1; o.look = [0, -0.95 * k]; o.brow = 8 + 6 * k; o.eyeK = 0.3 + 0.5 * k; o.pupil = 1 - 0.25 * k; o.worry = 7 * k; o.sq = -0.02 * k + ring(f, 477, -0.05, 4, 0.9); o.tilt = 0.02 * Math.sin(f * 0.4); return o; }
  if (id === 15) { const c = smooth((f - 493) / 7) * (f < BEAT.jump ? 1 : 0), g = f - BEAT.jump; o.zap = g < 0 ? 0.7 : 0.7 + 0.45 * Math.exp(-g / 9); o.look = [0.75, f < 503 ? -0.7 : f < 511 ? -0.6 : 0]; if (f > 517) o.look = [T(f, [[517, 0.75], [520, 0]]), 0]; o.mouth = "o"; o.mk = 0.95; o.eyeK = 0.95; o.pupil = 0.6; o.brow = 13; o.worry = 6; o.sq = -0.13 * c + (g >= 0 ? 0.16 * Math.exp(-g / 5) * Math.cos(g * 0.7) : 0); o.hop = g >= 0 ? 0.1 * Math.sin(clamp01(g / 9) * Math.PI) : 0; o.lean = g >= 0 ? -0.1 * Math.exp(-g / 9) : 0.05 * c; o.turn = 0.3; o.hatY = g >= 0 ? 0.13 * Math.sin(clamp01(g / 11) * Math.PI) : 0; o.hatR = g >= 0 ? -0.12 * Math.exp(-g / 7) * Math.sin(g * 0.6) : 0; o.shrug = 0.04 * c; return o; }
  if (id === 16) { // two who mean no harm
    const m = smooth((f - 545) / 5), b = smooth((f - 536) / 5); o.zap = 0.3 * (1 - smooth((f - 527) / 14)) + 0.05; o.turn = 0.5 - 0.1 * m; o.look = [T(f, [[526, 0.9], [531, 0.9], [534, 0.4], [541, 0.4], [544, 0.9]]), T(f, [[531, 0], [534, 0.8], [541, 0.8], [544, 0.1]])]; o.worry = 9 * (1 - 0.8 * m); o.brow = 8; o.mouth = f < 545 ? "wobble" : "grin"; o.mk = 1.2; o.pitch = 0.4 * b * (1 - m); o.sq = -0.045 * b * (1 - m) + ring(f, 546, 0.05, 4, 0.8); o.lean = 0.02 + 0.06 * m + 0.012 * Math.sin((f - 526) * 0.29); o.tilt = 0.1 * m - 0.05 * b * (1 - m); o.blush = 1.2 + 0.4 * m; o.shrug = 0.04 * b * (1 - m); lids(o, lidEnv(f, 552, 1.2, 1, 1.5)); o.eyeK = 0.3; o.wet = 0.5; o.happy = f > 556 ? 1 : 0; return o; }
  if (id === 17) { strut(o, f, 565, 1, 0.11); const g = f - BEAT.thunder, m = smooth((f - 582) / 4); o.zap = 0.45 + 0.35 * m; o.pitch = -0.35; lids(o, 0.42 * (1 - win(f, 583, 594, 2, 4))); o.brow = 9 + 4 * win(f, 583, 594, 2, 4); o.mouth = "grin"; o.mk = 1.3; o.look = [T(f, [[565, 0], [594, 0], [599, 0.8], [606, 0.8], [609, 0]]), 0]; o.sq += g >= 0 ? ring(f, BEAT.thunder, 0.08, 5, 0.85) : 0; o.turn = 0.12 * Math.sin((f - 565) * 0.1); o.happy = f > 609 ? 1 : 0; o.eyeK = 0.2; return o; }
  if (id === 18) { const k = 1 - smooth((f - 629) / 4); strut(o, f, 617, k); o.zap = 0.5; o.turn = 0.3; o.pitch = -0.35 * k; lids(o, 0.42 * k); o.brow = 9; o.mouth = f < 631 ? "grin" : "crook"; o.mk = 1.2; o.look = [f < 630 ? 0.3 : 0.9, f < 630 ? 0 : 0.35]; o.eyeK = 0.35 * (1 - k); return o; }
  if (id === 19) { const g = f - TOTAL, k = smooth((f - 638) / 9), q = P0(p); near(q, g); const w = Math.abs(Math.sin(((f - 638) / 9) * Math.PI)) * (1 - k); Object.assign(o, q, { p: [...p] as V3 }); o.hop += 0.05 * w; o.lR = [0, 0.06 * w]; o.lean *= k; o.zap = 0.2 + 0.2 * (1 - k); o.wet = 0.6 * k; o.sq += ring(f, 645, -0.05, 3, 0.9) * (1 - smooth((f - 649) / 4)); o.look = [0.55 + 0.3 * (1 - k), 0.05]; return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.2];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 4, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const ZP_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  emer: "#12805c", emerDk: "#0a4a48", saff: "#ffb62a", saffDk: "#d8761c", navy: "#2c3f94", navyDk: "#182258", brick: "#c23a2a", brickDk: "#7e1f24", cream: "#ffeccb", creamDk: "#e0b488", shoe: "#33244c", shoeDk: "#1c1230", coral: "#ff6f52", coralDk: "#c43a40",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level); sx = the subject's place across the picture (- .5 .. .5) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"]; sx?: number } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy), sx = (o.sx ?? 0) * w;
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d - Math.cos(a) * sx, p[1] + cy, p[2] + Math.cos(a) * d + Math.sin(a) * sx];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const C = (x: number, y = 0, z = 0): V3 => [x, y, z];
/** a full figure with his feet at .74 */
const FULL = (f: number, p: V3, w: number, yaw = 0, o: { sx?: number; ease?: CK["ease"]; cy?: number; fy?: number } = {}) => FR(f, p, w, o.fy ?? 0.742, 40, yaw, { hy: 0, cy: o.cy ?? 1.0, sx: o.sx, ease: o.ease });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, yaw1 = yaw): CK[] => [FR(a, o, w0, fy, 40, yaw, r), FR(b, o, w1, fy, 40, yaw1, { ...r, ease: "push" })];
/** the camera of the hook = the end of the film */
const CAM1 = (f: number, w: number, yaw = 0, ease?: CK["ease"]) => FR(f, C(0), w, 0.5, 40, yaw, { hy: 1.3, cy: 1.2, ease });
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.27, 0), CAM1(37, 1.24, 0, "push"), CAM1(40, 1.42, 0, "hit"), CAM1(59, 1.38, 0, "lin")],
  2: [FR(59, C(0.0), 1.62, 0.49, 40, -15, { hy: 1.3, cy: 1.15 }), FR(90, C(0.0), 1.52, 0.49, 40, -10, { hy: 1.3, cy: 1.15, ease: "push" })],
  3: [FR(90, PL.long, 0.98, 0.52, 40, 0, { hy: 1.3, cy: 0.85 }), FR(94, PL.long, 1.28, 0.5, 40, 0, { hy: 1.3, cy: 0.85, ease: "hit" }), FR(110, PL.long, 1.2, 0.505, 40, 0, { hy: 1.3, cy: 0.85, ease: "lin" })],
  4: [FR(110, at(PL.rev, 0.1, 0, 0), 1.62, 0.49, 40, -13, { hy: 1.3, cy: 1.35 }), FR(114, PL.rev, 1.47, 0.49, 40, 4, { hy: 1.3, cy: 1.35, ease: "hit" }), FR(149, PL.rev, 1.42, 0.49, 40, 6, { hy: 1.3, cy: 1.35, ease: "lin" })],
  5: [FULL(149, at(PL.hall, hallX(149) - 0.36, 0, 0), 1.72, 0, { cy: 1.45 }), FULL(193, at(PL.hall, hallX(193) - 0.36, 0, 0), 1.62, 0, { cy: 1.45, ease: "lin" })],
  6: Q2(193, 229, PL.tuft, 1.72, 1.6, 0.52, 0, { hy: 0.95, cy: 1.1 }),
  7: Q2(229, 265, PL.tuft, 1.22, 1.16, 0.5, 0, { hy: 1.0, cy: 1.05 }),
  8: [FULL(265, PL.long, 1.66, 0, { cy: 1.05 }), FULL(306, PL.long, 1.58, 0, { cy: 1.05, ease: "push" })],
  9: Q2(306, 348, PL.volt, 1.88, 1.8, 0.565, 0, { hy: 1.3, cy: 1.3 }),
  10: Q2(348, 385, PL.air, 1.62, 1.56, 0.5, 0, { hy: 1.15, cy: 1.2 }),
  11: Q2(385, 419, at(PL.win, 0.0, 0, 0), 1.48, 1.42, 0.52, 0, { hy: 1.3, cy: 1.4 }),
  12: Q2(419, 450, PL.glass, 1.34, 1.26, 0.51, 0, { hy: 1.3, cy: 1.2 }),
  13: [FULL(450, at(PL.rev, 0.04, 0, 0), 1.84, 9, { cy: 0.95 }), FULL(473, at(PL.rev, 0.04, 0, 0), 1.72, 5, { cy: 0.95, ease: "push" })],
  14: [FR(473, C(-0.27), 0.98, 0.585, 40, 0, { hy: 1.3, cy: 1.55 }), FR(478, C(-0.27), 0.92, 0.59, 40, 0, { hy: 1.3, cy: 1.55, ease: "hit" }), FR(491, C(-0.27), 0.9, 0.59, 40, 0, { hy: 1.3, cy: 1.55, ease: "lin" })],
  15: [FULL(491, at(PL.leap, -0.04, 0, 0), 2.18, 0, { cy: 1.1 }), FULL(503, at(PL.leap, -0.04, 0, 0), 2.28, 0, { cy: 1.1, ease: "lin" }), FULL(511, at(PL.leap, -0.04, 0, 0), 2.32, 0, { cy: 1.1, ease: "in" }), FULL(526, at(PL.leap, -0.04, 0, 0), 2.22, 0, { cy: 1.1, ease: "lin" })],
  16: [FULL(526, C(0.0), 1.8, 9, { cy: 1.05 }), FULL(565, C(0.0), 1.7, 5, { cy: 1.05, ease: "push" })],
  17: [FR(565, PL.town, 1.86, 0.36, 40, 0, { hy: 1.3, cy: 0.8 }), FR(582, PL.town, 1.8, 0.36, 40, 0, { hy: 1.3, cy: 0.8, ease: "lin" }), FR(588, PL.town, 2.0, 0.375, 40, 0, { hy: 1.3, cy: 0.8, ease: "hit" }), FR(617, PL.town, 1.92, 0.37, 40, 0, { hy: 1.3, cy: 0.8, ease: "lin" })],
  18: [FR(617, PL.mat, 1.6, 0.49, 40, -8, { hy: 1.3, cy: 1.2 }), FR(638, PL.mat, 1.52, 0.49, 40, -5, { hy: 1.3, cy: 1.2, ease: "push" })],
  19: [CAM1(638, 1.34, 0), CAM1(TOTAL, 1.27, 0, "push")],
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
export const rollAt = (f: number): number => { const id = shotAt(f).id; return id === 3 ? 0.035 * Math.sin((f - 90) * 0.29 + 0.6) : 0; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1], O = originOf(s.place); return { cInf: 0, focus: at(O, 0, 1.2, 0), grade: ["volt", "leap", "town"].includes(s.place) ? 0.55 : 0.66 }; };
