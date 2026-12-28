// "Say TOAST too many times" (ToastShort): semantic satiation. The word gets in, its meaning stays at home. Bean Stories short, timed to words.ts.
// TOTAL 660 frames (22.0 s); the mix is exactly MIX_SAMPLES = 1056000 samples at 48 kHz.
//
// THE PICTURE IDEA: THE WORD BREAKS BECAUSE THE WORKER WHO FETCHES ITS MEANING IS WORN OUT. BEAN says TOAST, a big board TOAST slams up, a golden slice lands on his plate ... until the last board is followed by an empty plate.
//   Inside his cap: the enormous WAREHOUSE OF MEANINGS and one tiny mint-green WORKER. The same order again and again: he wears a trench into the floor, goes flat like a pancake and falls asleep standing. After a rest: toast is toast.
//   RUNNING JOKE: the PIG in the breakfast waistcoat serves without a word and without a face. LAST LAUGH: the next order is BEAN himself.
// ONE TABLE: SHOTS / CUTS / BEAT, wordsAt (every board), toastsAt (every slice), plateAt, tilesAt (the letters that fall), workerAt, trolleyAt, trenchAt, shutterAt, sunAt, clockAt, capLitAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/toast/cues.mjs [out.json]`.
// PLACES (metres): VER (0) the breakfast veranda, HALL (60) the enormous warehouse, DESK (100) the speaker, AISLE (140) the race, HATCH (180), LANE (220) the worn floor, NOOK (260) his shelf, SPLIT (300) two storeys.
// SAFETY + gates: projects/toast-short/TOAST_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 660;
export const MIX_SAMPLES = 1056000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm morning sky */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["SAY THIS WORD", false]], 82], [[["TOO MANY TIMES", true]], 82]];
export const HOOK_OUT = 89, HOOK_TOP = 0.128, HOOK_X = 0.5;
export const HOOK_PULSE = [9];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 660 frames = 55 beats of 12 frames = 150 BPM; beat k starts at frame k * 12 = sample k * 19200 */
export const LOOP_N = 27, BEATS = 55;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  slam: WF.toast, land1: 10,
  t2: WF.toast2, pop2: 31, land2: 42,
  t3: WF.toast3, pile: [50, 52, 55, 57, 60, 62, 65] as const,
  t4: WF.toast4, pigToast: 79, pigLooks: 82,
  t5: WF.toast5, towerOut: 94, plateIn: 99, plateStops: 106,
  stop: WF.now, nothing: 119, wrong: WF.wrong, squint: 138,
  flip: 153, breakIt: WF.break, falls: [159, 161, 163, 165, 167] as const, thuds: [166, 168, 170, 172, 174] as const, pigRises: 164, guilty: 171,
  no: WF.no, capLights: 184, dive: 187,
  hall: 195, seen: 208, hop1: 210, worker: WF.worker, trolleyComes: 229, bump: 233,
  hears: WF.hears, word: WF.word, windUp: 266, spin: 268,
  fetch: WF.and, meaning: WF.meaning, deliver: 303, given: 309, joy: 311,
  same: 320, laps: [328, 336, 344, 352] as const, orders: [324, 330, 336, 341, 346, 350] as const,
  again: WF.again, stack: [354, 361, 367, 373] as const, again2: WF.again2,
  he2: WF.he2, tired: WF.tired, flat: 404, leans: 413, asleep: 419,
  sound: WF.the4, boards: [426, 432, 439, 446, 452] as const, but: WF.but2, meaningHops: WF.meaning2, shutter: 484, shut: 488, home: WF.home,
  rest: WF.let, ticks: [512, 517, 522, 527, 532] as const, eyeOpens: 533,
  wakes: WF.and3, shutterUp: 538, hop2: 543, launch: 550,
  falls2: 556, TOAST: WF.toast7, sun: WF.toast7, again3: WF.again3, joyHops: [574, 584] as const,
  now2: WF.now2, badgeOut: 597, badgeLands: 604, badgeTurns: 609, name: WF.name, faceFalls: 621,
  face: 636, faces: [637, 642, 647] as const, ohNo: 641, bubble: 641, bubbleOff: 659,
  loop: 652, tossed: 653, endF: TOTAL,
} as const;

export type Look = "gold" | "glory" | "hall" | "desk" | "hatch" | "tired" | "night";
export type Place = "ver" | "hall" | "desk" | "aisle" | "hatch" | "lane" | "nook" | "split";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 28, "gold", "ver"),        // THE HOOK: Say TOAST! the board slams, the slice lands
  S(2, 28, 47, "gold", "ver"),       // toast: the pig serves
  S(3, 47, 69, "gold", "ver"),       // toast: the tower grows, the board hangs askew
  S(4, 69, 90, "gold", "ver"),       // toast: rubber letters; one lands on the pig
  S(5, 90, 112, "gold", "ver"),      // toast: the letters dance, the full plate leaves, an empty one comes
  S(6, 112, 150, "gold", "ver"),     // it sounds WRONG: dead stop, nose to nose with a word
  S(7, 150, 178, "gold", "ver"),     // did you BREAK it: the letters fall down as blocks
  S(8, 178, 195, "gold", "ver"),     // no! and into his cap
  S(9, 195, 220, "hall", "hall"),    // the enormous warehouse, the tiny worker
  S(10, 220, 241, "hall", "hall"),   // a WORKER!
  S(11, 241, 276, "desk", "desk"),   // he hears the word
  S(12, 276, 302, "hall", "aisle"),  // and fetches
  S(13, 302, 320, "hatch", "hatch"), // the MEANING: through the hatch to BEAN
  S(14, 320, 352, "hall", "lane"),   // the SAME order: the floor wears down
  S(15, 352, 390, "hall", "aisle"),  // again and AGAIN: up to his cap in the trench
  S(16, 390, 423, "tired", "nook"),  // TIRED: flat like a pancake
  S(17, 423, 462, "desk", "split"),  // the sound comes IN
  S(18, 462, 510, "tired", "split"), // the meaning stays HOME
  S(19, 510, 537, "night", "nook"),  // let him REST
  S(20, 537, 556, "hatch", "hatch"), // awake!
  S(21, 556, 572, "glory", "ver"),   // toast is TOAST
  S(22, 572, 592, "glory", "ver"),   // again! the sun goes up
  S(23, 592, 636, "desk", "desk"),   // your own NAME
  S(24, 636, 652, "desk", "desk"),   // THE LAST LAUGH: the next order is BEAN
  S(25, 652, TOTAL, "gold", "ver"),  // = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = {};
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id] ?? 0.79]);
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


// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const VER: V3 = [0, 0, 0], HALL: V3 = [60, 0, 0], DESK: V3 = [100, 0, 0], AISLE: V3 = [140, 0, 0], HATCH: V3 = [180, 0, 0], LANE: V3 = [220, 0, 0], NOOK: V3 = [260, 0, 0], SPLIT: V3 = [300, 0, 0];
export const originOf = (p: Place): V3 => ({ ver: VER, hall: HALL, desk: DESK, aisle: AISLE, hatch: HATCH, lane: LANE, nook: NOOK, split: SPLIT })[p];
/** the breakfast table (its front = the calm ground of the captions) */
export const TAB = { y: 0.8, z0: 0.34, z1: 0.98 };
/** the counter in his head */
export const CNT = { y: 0.8, z0: -0.45, z1: 0.42 };
/** the square speaker: middle, half size, plane (in DESK and SPLIT) */
export const SPK = { x: -0.42, y: 2.02, h: 0.42, z: -0.42 }, SPK2 = { x: -0.62, y: 2.86, h: 0.4, z: -0.5 };
/** the hatch: the opening */
export const HOLE = { x0: -0.12, x1: 0.94, y0: 1.02, y1: 2.08, z: -0.3 };
/** the shutter's place in SPLIT (the opening of his shelf) */
export const SHUT = { x0: 0.12, x1: 0.92, y0: 0.42, y1: 1.24, z: -0.28 };
export const FL2 = 1.92;
/** the shots at the table / on the open porch */
export const atTable = (id: number) => [1, 2, 3, 4, 5, 6, 8, 21, 25].includes(id);
export const isVer = (id: number) => shotAt(SHOTS[id - 1].a).place === "ver";
export const barAtF = (_f: number): number => -1, barK = (_f: number): number => 0;

// ================================================================ THE WORDS ================================================================
/** one letter: lifted (m), turned, stretched */
export type Let = [number, number, number, number];
export type Brd = { k: "word" | "badge" | "face"; p: V3; s: number; rot: number; st: number; L: Let[]; sq: number; /** 0 = its front, 1 = its back (it turns like a door) */ turn: number; /** the letters flipped to their plain backs 0..1; how many tiles have left */ flip: number; gone: number; legs: number };
const L0 = (): Let[] => [[0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1]];
const BD = (p: V3, s: number, st: number, o: Partial<Brd> = {}): Brd => ({ k: "word", p, s, rot: 0, st, L: L0(), sq: 0, turn: 0, flip: 0, gone: 0, legs: 0, ...o });
/** the letters hop in a wave after a hit */
const wave = (f: number, f0: number, a: number): Let[] => L0().map((_l, i) => { const g = f - f0 - i * 0.9, u = clamp01(g / 7), k = g < 0 || g > 14 ? 0 : 1; return [a * Math.sin(u * Math.PI) * k, 0.12 * a * 10 * Math.sin(g * 0.8) * Math.exp(-Math.max(0, g) / 4) * k * 0.5, 1 - 0.1 * Math.sin(u * Math.PI) * k, 1 + 0.16 * Math.sin(u * Math.PI) * k]; });
/** a board that slams down onto its place at f0: how high over it, its squash */
const slam = (f: number, f0: number, from: number, d = 4): [number, number] => { const g = f - f0; if (g < 0) { const u = clamp01((g + d) / d); return [from * (1 - u * u), 0.05]; } return [0.07 * Math.abs(Math.sin(g * 0.6)) * Math.exp(-g / 2.8), -0.1 * Math.exp(-g / 2.6) * Math.cos(g * 0.95)]; };
export const wordsAt = (f: number): Brd[] => {
  const id = shotAt(f).id, o: Brd[] = [];
  if (id === 1 || id === 25) { const g = id === 25 ? f - TOTAL : f, wind = g > 3 && g < 9 ? 0.13 * Math.sin(clamp01((g - 3) / 6) * Math.PI) : 0, [, sq] = slam(g, 9, 0, 1), q = g >= 9 ? sq * 1.5 : 0.04 * Math.sin(clamp01((g - 3) / 6) * Math.PI); o.push(BD([-0.105, TAB.y + wind, 0.52], 0.77, 0, { sq: q, rot: 0.012 * Math.sin((g / 24) * Math.PI * 2) + (g >= 9 ? 0.03 * Math.exp(-(g - 9) / 4) * Math.sin(g * 1.1) : 0), L: wave(g, 9, 0.05), legs: 1 })); }
  if (id === 2) { const [y, sq] = slam(f, 30, 1.6, 3); o.push(BD([-0.36, TAB.y + y, 0.5], 0.74, 1, { sq, L: wave(f, 30, 0.05), rot: 0.02, legs: 1 })); }
  if (id === 3) { const [y, sq] = slam(f, 49, 1.7, 3), L = wave(f, 49, 0.03).map((l, i): Let => [l[0] + [0.02, -0.012, 0.024, -0.016, 0.01][i], l[1] + [0.16, -0.12, 0.1, -0.16, 0.2][i], l[2], l[3]]); o.push(BD([0.2, TAB.y + 0.035 + y, 0.5], 0.76, 2, { sq, L, rot: -0.1 + ring(f, 49, 0.12, 5, 0.7), legs: 1 })); }
  if (id === 4) { const [y, sq] = slam(f, 71, 1.7, 3); o.push(BD([0, TAB.y + y, 0.5], 1.12, 3, { sq, legs: 1, L: L0().map((_l, i): Let => { const w = Math.sin((f - 69) * 0.5 - i * 1.25), k = smooth((f - 72) / 4); return [0, 0.05 * k * Math.cos((f - 69) * 0.5 - i * 1.25), 1 - 0.16 * w * k, 1 + 0.42 * w * k]; }) })); }
  if (id === 5) { const [y, sq] = slam(f, 92, 1.0, 3), k = smooth((f - 95) / 4) * (f < 109 ? 1 : 0.9); o.push(BD([0, 1.73 + y, 0.1], 0.92, 4, { sq, rot: 0.03 * Math.sin(f * 0.3), L: L0().map((_l, i): Let => { const p = (f - 90) * 0.42 + i * 2.2; return [0.03 * k * Math.sin(p), 0.3 * k * Math.sin(p * 0.8 + i), 1 - 0.3 * k * Math.max(0, Math.sin(p + 1)), 1 - 0.36 * k * Math.max(0, Math.sin(p + 1))]; }) })); }
  if (id === 6) { // a word from outer space: every letter another size; it even twitches by itself
    const A: Let[] = [[0.02, -0.1, 0.72, 0.62], [-0.03, 0.12, 1.16, 1.3], [0.05, -0.2, 0.8, 0.72], [-0.02, 0.16, 1.06, 1.42], [0.03, 0.2, 0.66, 0.6]], B: Let[] = [[-0.04, 0.2, 1.1, 1.36], [0.05, -0.16, 0.74, 0.66], [-0.02, 0.12, 1.14, 1.28], [0.05, -0.22, 0.7, 0.62], [-0.03, -0.14, 1.06, 1.4]];
    const u = whip(f, BEAT.wrong - 2, 5, 0.1, 0.22), tw = f > 119 && f < 126 ? 0.16 * Math.sin((f - 119) * 1.1) * (1 - (f - 119) / 7) : 0, t2 = f > 141 && f < 149 ? 0.2 * Math.sin((f - 141) * 1.0) * (1 - (f - 141) / 8) : 0; o.push(BD([0.33, 1.06, -0.02], 0.72, 0, { rot: 0.03 + ring(f, 112, 0.05, 4, 0.9) + ring(f, BEAT.wrong, 0.05, 4, 0.8), sq: ring(f, BEAT.wrong, -0.08, 3, 0.9), L: A.map((a, i): Let => [a[0] + (B[i][0] - a[0]) * u, a[1] + (B[i][1] - a[1]) * u + (i === 1 ? tw : 0) + (i === 3 ? t2 : 0), a[2] + (B[i][2] - a[2]) * u, a[3] + (B[i][3] - a[3]) * u]) })); }
  if (id === 7) { const e = smooth((f - BEAT.flip) / 5); o.push(BD([0.36, 1.32, -0.1], 0.74, 0, { flip: e, gone: BEAT.falls.filter((q) => f >= q).length, rot: 0.02 * Math.sin(f * 0.4) + BEAT.falls.reduce((a, q, i) => a + ring(f, q, 0.03 * (i % 2 ? 1 : -1), 3, 0.9), 0), sq: 0 })); }
  if (id === 11) { const u = smooth((f - BEAT.word + 6) / 6), [y, sq] = slam(f, BEAT.word + 1, 0, 1); if (f >= BEAT.word - 6) o.push(BD([DESK[0] + SPK.x, SPK.y - 0.5 + (CNT.y + 0.02 - SPK.y + 0.5) * u * u + (f > BEAT.word ? y : 0), 0.05 + 0.15 * u], 0.86 * (0.3 + 0.7 * u), 0, { sq: f > BEAT.word ? sq : 0, L: wave(f, BEAT.word, 0.05), legs: u > 0.95 ? 1 : 0 })); }
  if (id === 14) BEAT.orders.forEach((e, i) => { if (f < e) return; const u = smooth((f - e) / 5), c = i % 2, r = Math.floor(i / 2), T = at(LANE, 0.02 + (c ? 0.6 : -0.6), 2.72 - r * 0.5, -0.38), P0 = at(LANE, 0, 3.5, -0.3); o.push(BD([P0[0] + (T[0] - P0[0]) * u, P0[1] + (T[1] - P0[1]) * u, T[2]], 1.06 * (0.15 + 0.85 * u), 0, { rot: ring(f, e + 5, 0.05 * (c ? 1 : -1), 4, 0.8), sq: ring(f, e + 5, -0.1, 3, 0.9) })); });
  if (id === 15) { const T = trolleyAt(f)!; BEAT.stack.forEach((e, i) => { if (f < e - 5) return; const [y, sq] = slam(f, e, 1.9 - i * 0.24, 5); o.push(BD([T.p[0] + 0.02 * (i % 2 ? 1 : -1), T.p[1] + 0.2 + i * 0.262 + y, 0.06], 0.72, 0, { sq, rot: (i % 2 ? 0.025 : -0.025) + 0.012 * Math.sin(f * 0.5 + i) })); }); }
  if (id === 17) BEAT.boards.forEach((e, i) => { if (f < e - 6) return; const u = clamp01((f - e + 6) / 6), P0: V3 = at(SPLIT, SPK2.x + 0.34, SPK2.y - 0.12, -0.3), T = at(SPLIT, 0.5 + 0.03 * (i % 2 ? 1 : -1), FL2 + i * 0.3, 0.02 + 0.004 * i), h = 0.35 * Math.sin(u * Math.PI); o.push(BD([P0[0] + (T[0] - P0[0]) * smooth(u), P0[1] + (T[1] - P0[1]) * u + h, T[2]], 0.82 * (0.2 + 0.8 * smooth(u)), 0, { rot: 0.4 * (1 - u) * (1 - u) + (i % 2 ? 0.02 : -0.025), sq: ring(f, e, -0.14, 3, 0.9) })); });
  if (id === 21) { const [y, sq] = slam(f, BEAT.TOAST, 0, 1); o.push(BD([0, 1.735 + (f >= 560 ? y * 0.4 : 0), 0.05], 0.9, 1, { sq: f >= 560 ? sq : 0, L: wave(f, 560, 0.06) })); }
  if (id === 22) o.push(BD([0, 1.86, -0.3], 1.02, 1, { rot: 0.015 * Math.sin(f * 0.26), L: wave(f, BEAT.again3, 0.06) }));
  if (id === 23) { const e = BEAT.badgeLands, u = smooth((f - BEAT.badgeOut) / (e - BEAT.badgeOut)), [, sq] = slam(f, e, 0, 1), t = whip(f, BEAT.badgeTurns, BEAT.name - BEAT.badgeTurns, 0.06, 0.05); if (f >= BEAT.badgeOut) o.push(BD([DESK[0] + SPK.x, SPK.y - 0.5 + (CNT.y + 0.02 - SPK.y + 0.5) * u * u, 0.05 + 0.15 * u], 0.96 * (0.3 + 0.7 * u), 0, { k: "badge", turn: 1 - t, sq: (f > e ? sq : 0) + ring(f, BEAT.name, 0.1, 4, 0.9), legs: u > 0.95 ? 1 : 0 })); }
  if (id === 24) BEAT.faces.forEach((e, i) => { if (f < e - 3) return; const u = smooth((f - e + 3) / 4), T = [[-0.42, 0.82, 0.3], [-0.68, 1.36, 0.06], [-0.14, 1.36, 0.02]][i]; o.push(BD([DESK[0] + SPK.x + (T[0] - SPK.x) * u, SPK.y - 0.4 + (T[1] - SPK.y + 0.4) * u, T[2]], (i ? 0.52 : 0.8) * (0.3 + 0.7 * u), i, { k: "face", sq: ring(f, e + 1, 0.12, 3, 0.9), rot: i ? (i > 1 ? -0.05 : 0.05) : 0, legs: 0 })); });
  return o;
};
/** THE FIVE BLOCKS: plain on every side before the first one falls (no letter is ever seen missing) */
export type Tile = { p: V3; rot: number; s: number; c: number; sq: number };
export const tilesAt = (f: number): Tile[] => { if (shotAt(f).id !== 7) return []; const B = wordsAt(f)[0]; return BEAT.falls.flatMap((e, i) => { if (f < e) return []; const x0 = B.p[0] + (i - 2) * 0.128, u = clamp01((f - e) / 7), g = f - e - 7, X = [-0.17, 0.12, 0.42, 0.28, 0.6][i], Y = [0, 0, 0, 0.17, 0][i], y = 1.4 + (Y - 1.4) * u * u, b = g > 0 ? 0.09 * Math.abs(Math.sin(g * 0.5)) * Math.exp(-g / 4) : 0; return [{ p: [x0 + (X - x0) * smooth(u), y + b, 0.16 + 0.03 * i + (i === 3 ? -0.05 : 0)] as V3, rot: [1.62, -1.5, 3.2, 0.1, -1.66][i] * smooth(u) + (g > 0 ? 0.12 * Math.exp(-g / 3) * Math.sin(g) : 0), s: 0.166, c: i, sq: g > 0 ? ring(f, e + 7, -0.16, 3, 0.9) : 0 }]; }); };

// ================================================================ THE TOAST ================================================================
/** one golden slice: p = its middle, s = its width (m), lay 0 = it shows its face .. 1 = it lies flat, glow = a light of its own */
export type Tst = { p: V3; s: number; rot: number; lay: number; sq: number; glow: number };
const TS = (p: V3, s: number, o: Partial<Tst> = {}): Tst => ({ p, s, rot: 0, lay: 0, sq: 0, glow: 0, ...o });
const LAY = 0.86, STEP = 0.052;
/** a throw: from A to B, h high, land at f1 */
const thrown = (f: number, f0: number, f1: number, A: V3, B: V3, h: number, turns: number, s: number): Tst => { const u = clamp01((f - f0) / (f1 - f0)), g = f - f1, e = smooth((u - 0.68) / 0.32); return TS([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + 4 * h * u * (1 - u), A[2] + (B[2] - A[2]) * u], s, { rot: turns * Math.PI * 2 * (1 - u) * (1 - e * 0.0) + (g > 0 ? 0.04 * Math.sin(g) * Math.exp(-g / 3) : 0), lay: LAY * e, sq: g >= 0 ? ring(f, f1, -0.3, 3, 0.9) : 0 }); };
export const PLATE1: V3 = [0.372, TAB.y + 0.03, 0.7];
export const toastsAt = (f: number): Tst[] => {
  const id = shotAt(f).id, o: Tst[] = [];
  if (id === 1 || id === 25) { const g = id === 25 ? f - TOTAL : f, P: V3 = [PLATE1[0], PLATE1[1] + 0.025, PLATE1[2]]; o.push(g < BEAT.tossed - TOTAL ? TS(P, 0.2, { lay: LAY }) : thrown(g, BEAT.tossed - TOTAL, BEAT.land1, P, P, 0.66, 0.25, 0.2)); if (g < 2) o[0].lay = LAY * (1 - smooth((g + 8) / 3)); }
  if (id === 2) { const P: V3 = [0.13, TAB.y + 0.055, 0.78]; o.push(TS(P, 0.2, { lay: LAY, sq: ring(f, BEAT.land2, -0.2, 3, 0.9) })); if (f >= BEAT.pop2) o.push(thrown(f, BEAT.pop2, BEAT.land2, [0.46, 1.0, 0.6], [P[0], P[1] + STEP, P[2] + 0.01], 0.42, 0.5, 0.2)); }
  if (id === 3) { const P: V3 = [-0.4, TAB.y + 0.055, 0.7], S = ring(f, 69, 0, 1), n0 = 2; for (let i = 0; i < n0; i++) o.push(TS([P[0], P[1] + i * STEP, P[2] + 0.004 * i], 0.23, { lay: LAY })); BEAT.pile.forEach((e, i) => { const d = 6; if (f < e - d) return; const u = clamp01((f - e + d) / d), k = n0 + i, sway = 0.0035 * k * k * 0.5 * Math.sin((f - 47) * 0.45) * (f > e ? 1 : 0) + S; o.push(TS([P[0] + (k % 2 ? 0.012 : -0.012) + sway, P[1] + k * STEP + 1.5 * (1 - u * u), P[2] + 0.004 * k], 0.23, { lay: LAY * smooth((u - 0.5) / 0.5), rot: 0.6 * (1 - u), sq: ring(f, e, -0.3, 3, 0.9) })); }); }
  if (id === 4) { const H = headTop("pig", f), e = BEAT.pigToast, u = clamp01((f - e + 9) / 9); if (f >= e - 9) o.push(TS([H[0], H[1] + 0.02 + 1.2 * (1 - u * u), 0.04], 0.27, { lay: LAY * smooth((u - 0.6) / 0.4), rot: 0.9 * (1 - u) + (f > e ? 0.05 * Math.sin((f - e) * 0.9) * Math.exp(-(f - e) / 5) : 0), sq: ring(f, e, -0.3, 3, 0.9) })); for (let i = 0; i < 5; i++) { const y = 2.75 - ((f - 69) * 0.085 + i * 0.52) % 2.6; o.push(TS([[-0.78, 0.02, 0.8, -0.05, -0.74][i], y, -0.42], 0.17, { rot: i + f * 0.09 })); } }
  if (id === 5) { const p = plateAt(f); for (const q of p) if (q.n) for (let i = 0; i < q.n; i++) o.push(TS([q.p[0] + (i % 2 ? 0.012 : -0.012) - 0.0012 * i * i * smooth((f - BEAT.towerOut) / 4), q.p[1] + 0.025 + i * STEP, q.p[2] + 0.004 * i], 0.25, { lay: LAY })); }
  if (id === 13) { const u = smooth((f - BEAT.deliver) / (BEAT.given - BEAT.deliver)), a = at(HATCH, -0.62, CNT.y + 0.42, 0.02), b = at(HATCH, 0.4, HOLE.y0 + 0.13, -0.1); void a; o.push(TS([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 0.32 * Math.sin(u * Math.PI), b[2] + 0.12], 0.3, { glow: 1, rot: 0.5 * Math.sin(u * Math.PI) + ring(f, BEAT.given, 0.08, 4, 0.8), sq: ring(f, BEAT.given, -0.2, 3, 0.9) + 0.02 * Math.sin(f * 0.6) })); }
  if (id === 18) { const h = f < BEAT.shutter ? 0.07 * Math.abs(Math.sin((f - 462) * 0.3)) : 0.012 * Math.abs(Math.sin((f - 484) * 0.2)); o.push(TS(at(SPLIT, 0.52, 0.68 + h, -0.5), 0.42, { glow: 1, rot: 0.06 * Math.sin(f * 0.3) * (f < BEAT.shutter ? 1 : 0.4) })); }
  if (id === 17) o.push(TS(at(SPLIT, 0.52, 0.68, -0.5), 0.42, { glow: 1 }));
  if (id === 20) { const g = f - BEAT.launch, k = smooth(g / 5); const W = trolleyAt(f)!; o.push(TS([W.p[0] + (HATCH[0] + 0.42 - W.p[0]) * k, W.p[1] + 0.32 + (1.52 - W.p[1] - 0.32) * k + 0.3 * Math.sin(k * Math.PI), 0.1 - 0.75 * k], 0.36 * (1 + 0.3 * k), { glow: 1, rot: 0.05 * Math.sin(f * 0.7) + k * 0.5 })); }
  if (id === 21) { const u = clamp01((f - 552) / (BEAT.TOAST - 552)), P = plateAt(f)[0].p; o.push(TS([P[0], P[1] + 0.2 + 1.25 * (1 - u * u), P[2]], 0.4, { glow: 1, rot: 0.5 * (1 - u) + ring(f, 560, 0.05, 4, 0.8), sq: ring(f, 560, -0.26, 3, 0.85), lay: 0 })); }
  if (id === 22) { const h = (e: number) => 0.12 * Math.sin(clamp01((f - e) / 8) * Math.PI); o.push(TS([0.04, 0.62 + h(574) + h(584), 0.3], 0.4, { glow: 1, rot: 0.06 * Math.sin(f * 0.5) })); }
  return o;
};
/** the plates: p = the middle of the bottom, n = slices painted as one stack on it */
export const plateAt = (f: number): { p: V3; s: number; n: number }[] => {
  const id = shotAt(f).id;
  if (id === 1 || id === 25) return [{ p: PLATE1, s: 0.27, n: 0 }]; if (id === 2) return [{ p: [0.13, TAB.y + 0.03, 0.78], s: 0.3, n: 0 }]; if (id === 3) return [{ p: [-0.4, TAB.y + 0.03, 0.7], s: 0.33, n: 0 }];
  if (id === 5) { const a = smooth((f - BEAT.towerOut) / 7), u = clamp01((f - BEAT.plateIn) / (BEAT.plateStops - BEAT.plateIn)), e = 1 - (1 - u) * (1 - u); const o = [{ p: [-1.15 * a * a - 0.0, TAB.y + 0.03, 0.66] as V3, s: 0.38, n: 9 }]; if (a >= 1) o.pop(); if (f >= BEAT.plateIn) o.push({ p: [1.0 * (1 - e) + ring(f, 106, 0.02, 3, 0.9), TAB.y + 0.03, 0.66], s: 0.38, n: 0 }); return o; }
  if (id === 6) return [{ p: [0.0, TAB.y + 0.03, 0.66], s: 0.38, n: 0 }]; if (id === 21) return [{ p: [0, TAB.y + 0.03, 0.62], s: 0.5, n: 0 }]; if (id === 22) return [{ p: [0.04, 0.37, 0.3], s: 0.46, n: 0 }]; return [];
};
/** the boxy toaster: p, a hop when it throws */
export const toasterAt = (f: number): { p: V3; sq: number } | null => (shotAt(f).id === 2 ? { p: [0.46, TAB.y, 0.56], sq: f < BEAT.pop2 ? -0.1 * smooth((f - 28) / 3) : ring(f, BEAT.pop2, 0.22, 3, 0.9) } : null);
/** how many orders stand on the pig's square slate */
export const slateAt = (f: number): number => (shotAt(f).id === 2 ? (f < 34 ? 1 : 2) : 0);

// ================================================================ INSIDE HIS HEAD ================================================================
export type FMouth = "smile" | "bliss" | "flat" | "o" | "grin" | "wobble" | "tight";
export type Guy = { p: V3; s: number; hop: number; sq: number; roll: number; turn: number; look: [number, number]; lid: number; lid2: number; brow: number; worry: number; mouth: FMouth; happy: number; eyeK: number; pupil: number; cap: number; capR: number; /** the legs: -1 = he stands, else the phase of his run (rad) */ run: number; puff: number };
const G0 = (p: V3, s: number, o: Partial<Guy> = {}): Guy => ({ p, s, hop: 0, sq: 0, roll: 0, turn: 0, look: [0, 0], lid: 0, lid2: 0, brow: 0.4, worry: 0, mouth: "smile", happy: 0, eyeK: 0, pupil: 1, cap: 0, capR: 0, run: -1, puff: 0, ...o });
const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };
/** the worn floor (m) */
export const trenchAt = (f: number): number => { const id = shotAt(f).id; return id === 14 ? k1(f, [[320, 0], [328, 0.0], [330, 0.07], [336, 0.07], [338, 0.14], [344, 0.14], [346, 0.21], [352, 0.24]]) : id === 15 ? k1(f, [[352, 0.03], [373, 0.1], [376, 0.17], [390, 0.2]]) : 0; };
/** metres run in the aisle */
const aisleX = (f: number): number => (shotAt(f).id === 12 ? 0.13 * (f - 276) : 6 + l1(f, [[352, 0], [362, 1.05], [373, 1.95], [382, 2.35], [390, 2.55]]));
const lapX = (f: number): number => k1(f, [[320, -0.55], [327, 0.5], [329, 0.5], [335, -0.5], [337, -0.5], [343, 0.5], [345, 0.5], [352, -0.4]]);
export const workerAt = (f: number): Guy | null => {
  const id = shotAt(f).id;
  if (id === 9) { const o = G0(at(HALL, 0, 0, 0), 0.86), [h, q] = hopS(f, BEAT.hop1, 7, 0.24, 3); o.turn = -0.8 * (1 - smooth((f - 206) / 2)); o.look = f < 206 ? [-0.8, -0.3] : [0, 0]; o.hop = h; o.sq = q; o.eyeK = f >= 206 ? 0.7 : 0.1; o.mouth = f < 206 ? "smile" : f < 212 ? "o" : "grin"; o.brow = f < 206 ? 0.3 : 1.2; o.capR = 0.04 * Math.sin(f * 0.4); return o; }
  if (id === 10) { const o = G0(at(HALL, 0, 0, 0), 0.86), [h, q] = hopS(f, 221, 8, 0.3, 1), n = f - BEAT.bump; o.hop = h; o.sq = q + (n >= 0 ? ring(f, BEAT.bump, -0.08, 3, 0.9) : 0) + 0.02 * Math.sin(f * 0.5); o.mouth = "grin"; o.eyeK = 0.4; o.brow = 1.2; o.cap = -0.9 * Math.sin(clamp01((f - 222) / 9) * Math.PI); o.capR = 0.12 * Math.sin((f - 220) * 0.5) * Math.exp(-(f - 220) / 8); o.look = f > 230 && f < 236 ? [-0.8, 0.1] : [0, 0]; o.turn = f > 230 && f < 236 ? -0.5 : 0; o.roll = 0.04 * Math.sin((f - 220) * 0.4); return o; }
  if (id === 11) { const o = G0(at(DESK, 0.5, CNT.y, 0.0), 0.72), w = f >= BEAT.word, r = f >= BEAT.spin; o.look = f < 250 ? [-0.3, -0.2] : f < 254 ? [-0.8, -0.7] : r ? [0.8, 0] : [-0.85, w ? 0.2 : -0.6]; o.turn = f < 250 ? 0 : r ? 0.8 : -0.6; o.eyeK = w ? 0.8 : f >= 246 ? 0.5 : 0.1; o.mouth = f < 246 ? "smile" : w && !r ? "grin" : r ? "tight" : "o"; o.brow = 0.6 + 0.8 * (f >= 246 ? 1 : 0); const [h, q] = hopS(f, BEAT.word + 1, 6, 0.14, 2); o.hop = h; o.sq = q + ring(f, 246, 0.12, 3, 0.9) + (r ? -0.1 + 0.03 * Math.sin(f * 2) : 0); o.roll = r ? -0.16 * smooth((f - 268) / 3) : 0.03 * Math.sin(f * 0.3); o.cap = -0.5 * (w ? Math.exp(-(f - BEAT.word) / 4) : 0) - 0.35 * (f >= 246 ? Math.exp(-(f - 246) / 3) : 0); o.run = r ? (f - 268) * 1.35 : -1; return o; }
  if (id === 12) { const x = aisleX(f), g = f - 276, b = Math.abs(Math.sin(g * 0.62)), o = G0(at(AISLE, x + 0.36, 0, 0.02), 0.8); o.run = g * 1.24; o.hop = 0.09 * b; o.sq = 0.05 - 0.09 * b * 0; o.roll = -0.13 + 0.03 * Math.sin(g * 0.62); o.turn = 0.75; o.look = g < 12 ? [0.8, -0.2] : g < 20 ? [0.6, -0.85] : [0.9, 0]; o.mouth = "grin"; o.eyeK = 0.55; o.brow = 1; o.capR = 0.14 + 0.05 * Math.sin(g * 1.2); o.cap = -0.2 * b; o.puff = 1; return o; }
  if (id === 13) { const o = G0(at(HATCH, -0.6, CNT.y, 0.0), 0.66), [h, q] = hopS(f, BEAT.given, 7, 0.16, 2); o.turn = 0.55; o.look = f > 315 ? [0, 0] : [0.8, -0.2]; o.mouth = "grin"; o.happy = f > 314 ? 1 : 0; o.eyeK = 0.4; o.brow = 1.2; o.hop = h; o.sq = q + 0.05 * (f < 306 ? 1 : 0); o.roll = 0.09 * smooth((f - 302) / 4) * (1 - smooth((f - 310) / 4)); return o; }
  if (id === 14) { const x = lapX(f), v = lapX(f + 0.5) - lapX(f - 0.5), n = BEAT.laps.filter((e) => f >= e).length, tired = n / 4, o = G0(at(LANE, x, -trenchAt(f), 0.02), 0.72); const d = Math.sign(v) * smooth(Math.abs(v) / 0.06); o.run = f * 1.25; o.turn = 0.85 * d; o.look = [0.8 * d, 0.1 * n]; o.roll = -0.15 * d; o.hop = 0.07 * (1 - 0.5 * tired) * Math.abs(Math.sin(f * 0.62)); o.sq = -0.14 * (1 - Math.abs(d)); o.mouth = n < 1 ? "grin" : n < 2 ? "tight" : "wobble"; o.brow = 1 - 0.8 * tired; o.worry = tired; o.lid = 0.42 * tired * (n > 1 ? 1 : 0); o.eyeK = 0.5 - 0.3 * tired; o.cap = 0.3 * tired; o.capR = -0.12 * d; o.puff = 1; return o; }
  if (id === 15) { const x = aisleX(f), t = smooth((f - 356) / 26), o = G0(at(AISLE, x + 0.42, -trenchAt(f), 0.02), 0.84), v = aisleX(f + 0.5) - aisleX(f - 0.5); o.run = x * 9.5; o.hop = 0.06 * (1 - 0.7 * t) * Math.abs(Math.sin(x * 4.8)); o.roll = -0.12 * (1 - t) + 0.13 * t * Math.sin(f * 0.24) + 0 * v; o.turn = 0.7 - 0.7 * smooth((f - 376) / 3); o.look = f > 377 ? [0, 0.1] : [0.7, 0]; o.mouth = f < 362 ? "tight" : "wobble"; o.lid = 0.12 + 0.44 * t + 0.35 * lidEnv(f, 384, 2, 1, 2); o.worry = 1.2 * t; o.brow = 0.9 - 0.8 * t; o.cap = 0.1 + 0.55 * t; o.capR = 0.06 * Math.sin(f * 0.3); o.sq = BEAT.stack.reduce((a, e) => a + ring(f, e, -0.1, 3, 0.9), 0) - 0.04 * t; o.eyeK = 0.35 * (1 - t); o.puff = 1; return o; }
  if (id === 16) { // PFFF: flat like a pancake, then he hangs himself up against his shelf and is gone
    const u = smooth((f - 390) / 9), o = G0(at(NOOK, -0.5 + 0.38 * u, 0, 0.05), 0.86), F = BEAT.flat, L = BEAT.leans; o.run = f < 399 ? (f - 390) * 0.8 : -1; o.hop = f < 399 ? 0.03 * Math.abs(Math.sin((f - 390) * 0.7)) : 0; o.turn = 0.4 * (1 - smooth((f - 397) / 3)); const D = k1(f, [[399, 0], [402, 0.09], [F + 2, -0.62], [F + 4, -0.53], [F + 6, -0.57], [L, -0.56], [L + 5, -0.02], [L + 7, -0.1], [L + 10, -0.05]]); o.sq = D; o.lid = f < 402 ? 0.5 : f < L ? 0.56 + 0.3 * lidEnv(f, 409, 1.5, 1, 1.5) : 0.6 + 0.4 * smooth((f - 415) / 4); o.lid2 = f > 414 && f < 418 ? -0.25 : 0; o.mouth = f < 402 ? "wobble" : f < F + 3 ? "o" : f < L ? "flat" : "bliss"; o.worry = 1.3 * (1 - smooth((f - L) / 5)); o.brow = 0.2; o.look = f < L ? [0, 0] : [0, 0.4]; o.roll = 0.17 * smooth((f - L - 1) / 5); o.p = at(NOOK, -0.5 + 0.38 * u + 0.12 * smooth((f - L) / 6), 0, 0.05); o.cap = 0.5 + 0.35 * smooth((f - L - 2) / 6); o.capR = 0.05 + 0.1 * smooth((f - L) / 7); return o; }
  if (id === 17 || id === 18) { const br = Math.sin(f * 0.17), o = G0(at(SPLIT, -0.42, 0, 0.05), id === 17 ? 0.84 : 0.8), n = BEAT.boards.reduce((a, e) => a + ring(f, e, -0.045, 3, 0.9), 0), j = id === 18 ? ring(f, BEAT.shut, 0.1, 3, 0.9) + ring(f, BEAT.home, 0.05, 3, 0.9) : 0; o.roll = -0.1 + 0.012 * br + (id === 18 ? 0.05 * swing(f, BEAT.shut, 1, 6, 0.5) : 0); o.sq = 0.028 * br + n + j - 0.02; o.lid = 1; o.lid2 = id === 18 ? (f > 474 && f < 482 ? -0.45 * win(f, 474, 482, 2, 2) : f > 488 && f < 494 ? -0.5 * win(f, 488, 494, 1.5, 2) : 0) : 0; o.look = [0.8, 0]; o.mouth = "bliss"; o.cap = 0.72; o.capR = -0.1; o.brow = 0.2 + 0.8 * -o.lid2; o.turn = 0.15; return o; }
  if (id === 19) { const br = Math.sin((f - 510) * 0.26), k = smooth((f - BEAT.eyeOpens) / 2), o = G0(at(NOOK, 0.0, 0, 0.05), 0.86); o.roll = 0.1 * (1 - k) + 0.01 * br; o.sq = 0.045 * br + 0.06 * k; o.lid = 1 - 0.95 * k; o.lid2 = 0; o.mouth = "bliss"; o.cap = 0.75 - 0.7 * k; o.capR = 0.1 * (1 - k); o.brow = 0.2 + k; o.eyeK = 0.5 * k; return o; }
  if (id === 20) { const o = G0(at(HATCH, -0.56, CNT.y, 0.0), 0.7), [h, q] = hopS(f, BEAT.hop2, 6, 0.24, 3), g = f - BEAT.launch; o.hop = h; o.sq = q + ring(f, BEAT.launch, 0.14, 3, 0.9) + 0.04; o.turn = f < 541 ? 0 : 0.5; o.look = f < 542 ? [0, 0] : [0.7, -0.3]; o.mouth = "grin"; o.eyeK = 0.6; o.brow = 1.3; o.happy = g > 2 ? 1 : 0; o.roll = 0.1 * smooth((f - 547) / 3) - 0.04 * smooth(g / 3); o.cap = -0.3 * Math.sin(clamp01((f - 543) / 7) * Math.PI); return o; }
  if (id === 23) { const o = G0(at(DESK, 0.5, CNT.y, 0.0), 0.74), k = smooth((f - BEAT.faceFalls) / 6), n = f >= BEAT.name, t = f >= 599; o.mouth = !t ? "grin" : !n ? "smile" : f < 621 ? "o" : "wobble"; o.happy = f < 597 ? 1 : 0; o.look = !t ? [0, 0] : f < 612 ? [-0.8, -0.2 + 0.4 * smooth((f - 599) / 5)] : f < 626 ? [-0.85, 0.2] : [0, 0]; o.turn = !t ? 0 : f < 626 ? -0.5 : -0.1; o.eyeK = n ? 0.8 : t ? 0.4 : 0.2; o.brow = n ? 1.4 - 0.7 * k : 0.9; o.worry = 1.4 * k; o.pupil = 1 - 0.3 * k; o.sq = 0.04 * Math.abs(Math.sin((f - 592) * 0.26)) * (n ? 0 : 1) + ring(f, BEAT.badgeLands, -0.09, 3, 0.9) - 0.07 * k + 0.012 * Math.sin(f * 0.3); o.hop = n ? 0 : 0.05 * Math.abs(Math.sin(((f - 592) / 12) * Math.PI)) * (t ? 0 : 1); o.cap = 0.3 * k; o.lid2 = f > 628 && f < 632 ? 0.9 * win(f, 627, 633, 1.5, 1.5) : 0; return o; }
  if (id === 24) { const o = G0(at(DESK, 0.5, CNT.y, 0.0), 0.74), l = f >= BEAT.ohNo, k = smooth((f - 645) / 5); o.mouth = l ? "wobble" : "o"; o.look = l ? [0, 0] : [-0.85, 0]; o.turn = l ? 0 : -0.5; o.eyeK = 1; o.pupil = 0.6; o.worry = 1.6; o.brow = 1.2; o.sq = ring(f, 637, 0.12, 3, 0.9) + BEAT.faces.slice(1).reduce((a, e) => a + ring(f, e, -0.07, 3, 0.9), 0) - 0.09 * k; o.cap = 0.1 + 0.3 * k; o.roll = 0.05 * k; o.lid = 0.3 * k; return o; }
  return null;
};
/** his flat trolley, rolling by itself: crate = what stands on it (0 nothing, 1 a crate) */
export type Trl = { p: V3; s: number; rot: number; crate: number; wheel: number; stack: number };
export const trolleyAt = (f: number): Trl | null => {
  const id = shotAt(f).id, T = (p: V3, o: Partial<Trl> = {}): Trl => ({ p, s: 1, rot: 0, crate: 0, wheel: 0, stack: 0, ...o });
  if (id === 10) { const u = clamp01((f - 223) / (BEAT.bump - 223)), x = -1.9 + 1.06 * (1 - (1 - u) * (1 - u)); return f < 223 ? null : T(at(HALL, x + ring(f, BEAT.bump, -0.03, 3, 0.8), 0, 0.12), { wheel: x * 8, rot: ring(f, BEAT.bump, 0.05, 3, 0.9), s: 0.9 }); }
  if (id === 12) { const x = aisleX(f), g = f - 276, c = f >= 291; return T(at(AISLE, x - 0.56, 0.02 * Math.abs(Math.sin(g * 1.1)), 0.12), { wheel: x * 8, rot: -0.03 + 0.03 * Math.sin(g * 0.8) + (c ? ring(f, 295, -0.06, 3, 0.9) : 0), s: 0.95 }); }
  if (id === 14) { const g = f, x = lapX(f - 1.6); void g; const v = lapX(f) - lapX(f - 3), d = Math.sign(v) || 1; return T(at(LANE, Math.max(-1.0, Math.min(1.0, x - 0.0)) + 0, -trenchAt(f), -0.24), { wheel: x * 8, rot: -0.03 * d, s: 0.0 }); }
  if (id === 15) { const x = aisleX(f), n = BEAT.stack.filter((e) => f >= e).length; return T(at(AISLE, x - 0.56, -trenchAt(f) * 0.6 - 0.006 * n, 0.06), { wheel: x * 8, rot: BEAT.stack.reduce((a, e) => a + ring(f, e, 0.03, 3, 0.9), 0), s: 0.9 }); }
  if (id === 20) return T(at(HATCH, -0.02 + 0.0 * f, CNT.y, 0.14), { s: 0.62, rot: f >= BEAT.launch ? ring(f, BEAT.launch, -0.14, 3, 0.9) : ring(f, 539, 0.05, 3, 0.9) });
  return null;
};
/** the shutter: 1 = shut, 0 = up (SPLIT; HATCH in shot 20) */
export const shutterAt = (f: number): number => { const id = shotAt(f).id; if (id === 17) return 0; if (id === 18) return f < BEAT.shutter ? 0.06 * smooth((f - 481) / 3) : f < BEAT.shut ? 0.06 + 0.94 * ((f - BEAT.shutter) / 4) ** 2 : 1 - 0.06 * Math.abs(Math.sin((f - BEAT.shut) * 0.8)) * Math.exp(-(f - BEAT.shut) / 2.6); if (id === 20) return f < BEAT.shutterUp ? 1 : 1 - k1(f, [[538, 0], [542, 1.06], [544, 0.97], [546, 1]]); return 0; };
/** the speaker shouts: 0..1 */
export const speakAt = (f: number): number => { const id = shotAt(f).id, h = (e: number, d = 4) => (f < e - 1 ? 0 : Math.exp(-Math.max(0, f - e) / d)); if (id === 11) return Math.max(h(246, 3), h(BEAT.word, 5), h(251, 3)); if (id === 17) return Math.max(...BEAT.boards.map((e) => h(e - 5, 3))); if (id === 23) return Math.max(h(597, 4), h(603, 3)); if (id === 24) return Math.max(...BEAT.faces.map((e) => h(e - 2, 3))); return 0; };
/** the sun over the wheat: its size */
export const sunAt = (f: number): number => { const id = shotAt(f).id; return id === 21 ? k1(f, [[556, 0.62], [559, 0.55], [564, 1.32], [567, 1.2], [572, 1.26]]) : id === 22 ? k1(f, [[572, 1.0], [578, 1.24], [581, 1.17], [592, 1.24]]) : 1; };
/** the wall clock: the second hand jumps (rad) */
export const clockAt = (f: number): number => BEAT.ticks.reduce((a, e) => a + (Math.PI / 6) * (f < e ? 0 : 1 + 0.35 * Math.exp(-(f - e) / 1.4) * Math.cos((f - e) * 1.8) - 0.35 * (f === e ? 1 : 0)), 0);
/** the little door in his cap lights up 0..1 */
export const capLitAt = (f: number): number => (shotAt(f).id === 8 ? pop(f, BEAT.capLights, 5) : 0);

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "pig";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "pig"], ALL: Who[] = ["pig", "bean"];
export const SIZE: Record<Who, number> = { bean: 1, pig: 1.06 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([2, 4, 7, 22].includes(id) ? ["bean", "pig"] : [1, 3, 5, 6, 8, 13, 21, 25].includes(id) ? ["bean"] : []);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "pig") return id === 7 ? [0.4, -0.98 + 0.62 * smooth((f - BEAT.pigRises) / 7), -1.05] : id === 22 ? [0.43, 0, -0.35] : id === 4 ? [0.4, -0.06, -0.12] : [0.43, -0.08, -0.12];
  if (id === 2) return [-0.36, 0, 0]; if (id === 3) return [0.17, 0, 0]; if (id === 4) return [-0.38, 0, 0]; if (id === 6) return [-0.32, 0, 0]; if (id === 7) return [-0.36, 0, 0]; if (id === 13) return at(HATCH, 0.41, 1.6 - HEAD_Y * 1.32, -0.62); if (id === 22) return [-0.4, 0, 0]; return [0, 0, 0];
};
export const growOf = (_w: Who, f: number) => (shotAt(f).id === 13 ? 1.32 : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** the top of a hat (a slice lands there) */
export const headTop = (w: Who, f: number): V3 => { const p = placeOf(w, f)!, o = poseAt(w, f / FPS); return [p[0] + 1.6 * SIZE[w] * o.lean, p[1] + o.hop + 1.645 * SIZE[w] * (1 + o.sq), p[2]]; };
/** solid stand-ins that throw the long shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => { const out: { p: V3; w: number; h: number }[] = [], g = workerAt(f), t = trolleyAt(f); if (g) out.push({ p: at(g.p, 0, g.hop, -0.05), w: 0.5 * g.s * (1 - 0.7 * g.sq), h: 1.05 * g.s * (1 + g.sq) }); if (t && t.s > 0.1) out.push({ p: at(t.p, 0, 0, -0.06), w: 0.42 * t.s, h: 0.3 * t.s }); return out; };

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.slam, kick: 1.2, id: "BOARD1", in: [1] }, { f: BEAT.land1, kick: 0, id: "toastlands", in: [1] }, { f: 30, kick: 0.8, id: "BOARD2", in: [2] }, { f: BEAT.pop2, kick: 0, id: "toasterpops", in: [2] }, { f: BEAT.land2, kick: 0.2, id: "toastlands2", in: [2] },
  { f: 49, kick: 1, id: "BOARD3", in: [3] }, ...BEAT.pile.map((f, i) => ({ f, kick: 0.12, id: "pile" + (i + 1), in: [3] })), { f: 71, kick: 1.1, id: "BOARD4", in: [4] }, { f: BEAT.pigToast, kick: 0.3, id: "toastonpig", in: [4] },
  { f: 92, kick: 0.9, id: "BOARD5", in: [5] }, { f: BEAT.towerOut, kick: 0, id: "towerleaves", in: [5] }, { f: BEAT.plateStops, kick: 0.25, id: "emptyplate", in: [5] }, { f: BEAT.stop, kick: 0, id: "DEADSTOP", in: [6] }, { f: BEAT.wrong, kick: 1.2, id: "WRONG", in: [6] },
  ...BEAT.thuds.map((f, i) => ({ f, kick: 0.35, id: "blockfalls" + (i + 1), in: [7] })), { f: BEAT.no, kick: 0.4, id: "NO", in: [8] }, { f: BEAT.capLights, kick: 0, id: "caplights", in: [8] }, { f: BEAT.dive, kick: 0, id: "dive", in: [8] },
  { f: BEAT.hall, kick: 0, id: "HALLREVEAL", in: [9] }, { f: BEAT.worker, kick: 0, id: "WORKER", in: [10] }, { f: 229, kick: 0.8, id: "workerlands", in: [10] }, { f: BEAT.bump, kick: 0.3, id: "trolleybumps", in: [10] },
  { f: BEAT.hears, kick: 0.2, id: "speakercrackles", in: [11] }, { f: BEAT.word, kick: 1, id: "WORDLANDS", in: [11] }, { f: BEAT.spin, kick: 0, id: "legsspin", in: [11] }, { f: BEAT.fetch, kick: 0, id: "RACE", in: [12] }, { f: BEAT.given, kick: 0.8, id: "MEANING", in: [13] },
  ...BEAT.orders.map((f, i) => ({ f: f + 5, kick: 0.25, id: "order" + (i + 1), in: [14] })), ...BEAT.stack.map((f, i) => ({ f, kick: i === 3 ? 1.2 : 0.5, id: "load" + (i + 1), in: [15] })), { f: BEAT.flat + 2, kick: 0.6, id: "PFFFLAT", in: [16] }, { f: BEAT.asleep, kick: 0, id: "asleep", in: [16] },
  ...BEAT.boards.map((f, i) => ({ f, kick: 0.5, id: "soundin" + (i + 1), in: [17] })), { f: BEAT.meaningHops, kick: 0, id: "meaninghops", in: [18] }, { f: BEAT.shut, kick: 1.3, id: "SHUTTER", in: [18] }, { f: BEAT.home, kick: 0.4, id: "HOME", in: [18] },
  ...BEAT.ticks.map((f, i) => ({ f, kick: 0, id: "tick" + (i + 1), in: [19] })), { f: BEAT.eyeOpens, kick: 0, id: "eyeopens", in: [19] }, { f: BEAT.shutterUp, kick: 0.5, id: "SHUTTERUP", in: [20] }, { f: BEAT.launch, kick: 0.6, id: "LAUNCH", in: [20] },
  { f: BEAT.TOAST, kick: 1.6, id: "TOASTISTOAST", in: [21] }, { f: BEAT.again3, kick: 0, id: "SUNRISE", in: [22] }, ...BEAT.joyHops.map((f, i) => ({ f: f + 8, kick: 0.4, id: "joyhop" + (i + 1), in: [22] })),
  { f: BEAT.badgeLands, kick: 0.7, id: "badgelands", in: [23] }, { f: BEAT.name, kick: 0.5, id: "NAME", in: [23] }, { f: BEAT.faceFalls, kick: 0, id: "facefalls", in: [23] }, ...BEAT.faces.map((f, i) => ({ f, kick: i ? 0.3 : 0.8, id: "beanface" + (i + 1), in: [24] })), { f: BEAT.tossed, kick: 0, id: "toasttossed", in: [25] },
];
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
export const lookMix = (f: number): [Look, Look, number] => { const l = shotAt(f).look; return l === "night" ? ["tired", "night", smooth((f - 510) / 8) * (1 - 0.8 * smooth((f - 533) / 4))] : [l, l, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatch: number; hush: number; hatY: number; hatX: number; hatR: number; hwin: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatch: 0, hush: 0, hatY: 0, hatX: 0, hatR: 0, hwin: 0, ...o });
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
/** THE HOOK as he lives it (g < 0 = the last frames of the film): roaring with fun, his whole body says the word */
const say = (o: Pose, f: number, a: number, b: number, big = 1) => { if (f >= a && f < b) { o.mouth = "o"; o.mk = 0.75 + 0.6 * big * Math.abs(Math.sin((f - a) * 0.42 + 0.7)); } };
const ride = (o: Pose, g: number) => {
  const b = Math.abs(Math.sin((g / 12) * Math.PI)), h = hopA(g, 3, 0.09, 6, 3); o.hop += 0.03 * b + h.y; o.sq += 0.02 * Math.cos((g / 6) * Math.PI) + h.sq; o.tilt = -0.09 + 0.07 * Math.sin((g / 24) * Math.PI * 2 + 0.3); o.lean = 0.035 * Math.sin((g / 24) * Math.PI * 2 + 0.6);
  o.mouth = "grin"; o.mk = 1.6; o.brow = 12 + 2 * b; o.blush = 1.4; o.eyeK = 0.55; o.pupil = 1.08; o.turn = 0.16 + 0.08 * Math.sin(g * 0.13 + 0.4); o.hatY = 0.02 * b + 0.05 * h.y * 8; o.cheek = 0.12; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273); o.hwin = capLitAt(f);
  if (id === 1 || id === 25) { const g = id === 25 ? f - TOTAL : f; ride(o, g); say(o, g, 9, 19); o.look = [T(g, [[-8, 0.3], [-3, 0.5], [0, 0], [4, 0], [7, 0.55], [11, 0.8], [18, 0.8], [21, 0], [28, 0]]), T(g, [[-8, 0.4], [-4, -0.3], [0, 0], [6, 0], [10, 0.7], [18, 0.7], [21, 0]])]; o.happy = g > 20 ? 1 : 0; return o; }
  if (id === 2) { const h = hopA(f, 30, 0.08, 7, 2); o.hop = h.y; o.sq += h.sq; o.turn = 0.35; o.tilt = 0.08 * Math.sin((f - 28) * 0.3); o.lean = 0.05 * smooth((f - 31) / 4); o.mouth = "grin"; o.mk = 1.5; say(o, f, 28, 37); o.brow = 12; o.eyeK = 0.5; o.look = [T(f, [[28, 0], [31, 0.85], [38, 0.7], [42, 0.75]]), T(f, [[28, 0], [32, -0.3], [36, -0.5], [42, 0.8]])]; o.blush = 1.3; return o; }
  if (id === 3) { const h = hopA(f, 49, 0.07, 7, 2); o.hop = h.y; o.sq += h.sq + 0.02 * Math.sin((f - 47) * 0.8); o.turn = -0.42; o.lean = -0.05 + 0.04 * Math.sin((f - 47) * 0.4); o.tilt = -0.1; o.mouth = "grin"; o.mk = 1.5; say(o, f, 47, 57); o.brow = 13; o.eyeK = 0.6; o.look = [-0.8, T(f, [[47, 0.8], [66, -0.35]])]; o.happy = f > 65 ? 1 : 0; return o; }
  if (id === 4) { const w = Math.sin((f - 69) * 0.5), k = smooth((f - 71) / 4); o.sq += 0.11 * w * k; o.tilt = 0.14 * Math.sin((f - 69) * 0.25) * k; o.lean = 0.05 * Math.cos((f - 69) * 0.25) * k; o.turn = 0.1; o.mouth = f > 82 ? "wobble" : "grin"; o.mk = 1.3; say(o, f, 69, 81, 1.3); o.brow = 12; o.eyeK = 0.6; o.look = [T(f, [[69, 0], [80, 0], [83, 0.9], [90, 0.9]]), T(f, [[80, 0], [83, -0.3]])]; return o; }
  if (id === 5) { const d = smooth((f - 97) / 6); o.mouth = "grin"; o.mk = 1.1; say(o, f, 90, 99); if (f > 102) { o.mouth = "crook"; o.mk = 0.8; } o.eyeK = 0.5; o.brow = 10 - 3 * d; o.bL = 9 * d; o.look = [T(f, [[90, 0], [93, -0.6], [98, -0.7], [101, 0.6], [106, 0.1], [109, 0]]), T(f, [[90, 0], [94, 0.5], [105, 0.7], [109, -0.85]])]; o.tilt = 0.12 * d; o.turn = T(f, [[90, 0], [96, -0.3], [103, 0.25], [109, 0]]); o.pitch = -0.4 * smooth((f - 106) / 4); o.sq += ring(f, 92, -0.08, 4, 0.9) + 0.02 * Math.sin(f * 0.5) * (1 - d); o.lean = 0.04 * Math.sin(f * 0.25); return o; }
  if (id === 6) { // the smile is the last to know; then nose to nose with a word
    const c = smooth((f - 118) / 8), r = ring(f, BEAT.wrong, 1, 5, 0.6), q = smooth((f - 135) / 6); o.turn = 0.5; o.lean = 0.02 + 0.06 * c - 0.13 * Math.max(0, r) * (f < 137 ? 1 : 0) + 0.02 * q; o.tilt = 0.1 * c - 0.18 * smooth((f - 137) / 5) * (1 - smooth((f - 146) / 4)); o.look = [0.85, T(f, [[112, 0], [119, 0], [122, 0.7], [126, 0.7], [129, 0], [150, -0.1]])]; o.mouth = f < 118 ? "grin" : f < BEAT.wrong ? "crook" : f < 137 ? "wobble" : "purse"; o.mk = 0.9; o.eyeK = 0.5 + 0.4 * (f >= 130 && f < 137 ? 1 : 0); o.pupil = f < 130 ? 0.9 : 0.68; o.brow = 11; o.bL = 10 * q; o.bR = -14 * q; o.lidR = 0.42 * q; o.lidL = lidEnv(f, 125, 1.5, 1, 1.5); o.sq += ring(f, 112, 0.05, 3, 0.9) + ring(f, 130, 0.09, 4, 0.8) - 0.02 * q; o.hatY = 0.1 * Math.sin(clamp01((f - 130) / 7) * Math.PI); o.worry = f > 118 ? 4 : 0; o.shrug = 0.03 * c; return o; }
  if (id === 7) { // it was like that when I got here
    const g = smooth((f - 168) / 3); o.turn = f < 168 ? 0.45 : -0.1; o.look = f < 153 ? [0.85, -0.2] : [T(f, [[153, 0.85], [167, 0.9], [170, 0], [172, 0], [174, -0.9], [178, -0.9]]), T(f, [[153, -0.5], [160, -0.4], [168, 0.7], [170, 0], [173, -0.4]])]; o.eyeK = 0.7; o.pupil = 0.72; o.mouth = f < 157 ? "o" : f < 169 ? "wobble" : "purse"; o.mk = 0.8; o.brow = 12; o.worry = 8; BEAT.thuds.forEach((e) => { o.sq += ring(f, e, -0.035, 2.5, 1); o.hop += 0.028 * Math.sin(clamp01((f - e) / 3) * Math.PI); }); o.shrug = 0.045 * g + 0.02 * win(f, 158, 170, 2, 3); o.lean = -0.05 * win(f, 157, 172, 3, 4) - 0.03 * g; o.lL = [0.02 * g, 0]; o.lR = [-0.04, 0]; o.tilt = -0.08 * g; o.neck = -0.03 * g; return o; }
  if (id === 8) { const k = 1 - smooth((f - 186) / 2), s = Math.sin((f - 178) * 1.15); o.turn = 0.42 * s * (1 - smooth((f - 184) / 3)); o.tilt = 0.04 * s * k; o.mouth = f < 184 ? "o" : "smile"; o.mk = 0.9; o.look = [0, T(f, [[178, 0], [183, 0], [185, -0.9]])]; o.eyeK = 0.55; o.brow = 11; o.sq += ring(f, 178, 0.07, 3, 0.9); return o; }
  if (id === 13) { const j = f >= BEAT.joy; o.look = j ? [0, 0] : [T(f, [[302, -0.8], [308, -0.2]]), 0.6]; o.happy = f > 313 ? 1 : 0; o.mouth = j ? "grin" : "o"; o.mk = j ? 1.5 : 0.7; o.eyeK = 0.7; o.wet = 1; o.brow = 13; o.blush = 1.5; o.sq += ring(f, BEAT.given, 0.05, 4, 0.8); o.tilt = 0.07 * Math.sin((f - 302) * 0.4); o.turn = -0.25 * (j ? 0.3 : 1); o.hatY = 0.05 * Math.sin(clamp01((f - 309) / 7) * Math.PI); return o; }
  if (id === 21) { const g = f - 560, h = hopA(f, 561, 0.07, 7, 1); o.hop = h.y; o.sq += h.sq + (g < 0 ? 0.05 * smooth((f - 556) / 3) : 0); o.look = [0, T(f, [[556, -0.95], [558, -0.6], [561, 0.75], [567, 0.75], [569, 0]])]; o.pitch = -0.4 * (1 - smooth((f - 557) / 3)); o.mouth = g < 0 ? "o" : "grin"; o.mk = g < 0 ? 0.8 : 1.6; o.eyeK = 0.75; o.wet = 1; o.brow = 14; o.blush = 1.6; o.tilt = 0.06 * Math.sin(g * 0.35); o.happy = f > 568 ? 1 : 0; o.cheek = 0.15; o.hatY = 0.07 * Math.sin(clamp01(g / 8) * Math.PI); return o; }
  if (id === 22) { const h = hopA(f, 574, 0.2, 8, 2), i = hopA(f, 584, 0.17, 8, 2); o.hop = h.y + i.y; o.sq += h.sq + i.sq; const a = clamp01((f - 574) / 8), b = clamp01((f - 584) / 8), u = Math.sin(a * Math.PI) + Math.sin(b * Math.PI); o.lR = [-0.05 * u, 0.09 * u * (a > 0 && b <= 0 ? 1 : 0.2)]; o.lL = [0.05 * u, 0.09 * u * (b > 0 ? 1 : 0.2)]; o.lean = -0.06 * Math.sin(a * Math.PI) + 0.06 * Math.sin(b * Math.PI); o.tilt = 0.1 * Math.sin((f - 572) * 0.35); o.aR = [0.05 * u, 0.09 * u]; o.aL = [0.05 * u, 0.09 * u]; o.mouth = "grin"; o.mk = 1.6; o.happy = 1; o.brow = 13; o.blush = 1.5; o.turn = 0.12; o.hatY = 0.05 * u; o.fly = 0; return o; }
  return o;
};
/** THE PIG: he serves; nothing on earth moves his face */
const pigAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.006 * Math.sin(f * 0.17); o.mouth = "flat"; o.mk = 0.5; o.blush = 0.25; o.brow = -2; lids(o, 0.4); o.look = [0, 0];
  if (id === 2) { o.look = [T(f, [[28, 0], [33, 0], [35, 0.6], [39, 0.6], [41, -0.6]]), T(f, [[33, 0], [35, 0.7], [39, 0.7], [41, 0.5]])]; o.turn = -0.12; o.sq += ring(f, BEAT.pop2, 0.04, 3, 0.9); }
  if (id === 4) { const e = BEAT.pigToast; o.sq += ring(f, e, -0.09, 3, 0.9); lids(o, Math.max(0.4 - 0.2 * smooth((f - 82) / 2), lidEnv(f, e, 0.5, 1, 1.5))); o.look = [T(f, [[69, -0.7], [77, -0.7], [79, 0]]), T(f, [[80, 0], [83, -0.95]])]; o.bR = 8 * smooth((f - 84) / 2); }
  if (id === 7) { o.look = [-0.8, -0.1]; o.turn = -0.3; lids(o, Math.max(0.42, lidEnv(f, 173, 1, 1, 1.5))); o.bL = 9 * smooth((f - 173) / 2); }
  if (id === 22) { const h = hopA(f, 577, 0.03, 5, 2), i = hopA(f, 587, 0.03, 5, 2); o.hop = h.y + i.y; o.sq += h.sq * 0.7 + i.sq * 0.7; o.look = [T(f, [[572, 0], [576, -0.8], [582, -0.8], [585, 0]]), 0]; lids(o, 0.4 + 0.3 * lidEnv(f, 583, 1, 1, 1)); o.mouth = f > 585 ? "half" : "flat"; o.mk = 0.6; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? (who === "bean" ? beanAct(f, p) : pigAct(f, p)) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.79];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 4, BEAT.bubble + 3, BEAT.bubbleOff - 4, 4);

// ---------------- palette ----------------
export const WO_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  red: "#e23a2c", redDk: "#9a1c30", cream: "#ffeccb", creamDk: "#e0b488", navy: "#24357e", navyDk: "#141c50", petrol: "#0f7280", petrolDk: "#074553", mustard: "#ffbe32", mustardDk: "#d8821c", shoe: "#3a2348", shoeDk: "#1e1230",
  plum: "#6a2f9a", plumDk: "#3a1662", pig: "#ff9ba6", pigDk: "#d8586e", green: "#1f8a5c", greenDk: "#0f4a3c",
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
/** the camera of the hook = the end of the film */
const CAM1 = (f: number, w: number, yaw = 0, ease?: CK["ease"]) => FR(f, C(0), w, 0.42, 40, yaw, { hy: 1.3, cy: 1.36, sx: -0.06, ease });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, yaw1 = yaw): CK[] => [FR(a, o, w0, fy, 40, yaw, r), FR(b, o, w1, fy, 40, yaw1, { ...r, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.28, -3), CAM1(28, 1.22, 1, "push")],
  2: Q2(28, 47, C(0.02), 1.6, 1.54, 0.42, 7, { hy: 1.3, cy: 1.5 }, 5),
  3: Q2(47, 69, C(0), 1.3, 1.22, 0.44, -8, { hy: 1.3, cy: 1.22 }, -5),
  4: Q2(69, 90, C(0), 1.62, 1.56, 0.42, 0, { hy: 1.3, cy: 1.32 }),
  5: Q2(90, 112, C(0), 1.22, 1.14, 0.485, 5, { hy: 1.3, cy: 1.62 }, 2),
  6: [FR(112, C(0), 1.42, 0.45, 40, -3, { hy: 1.3, cy: 1.4 }), FR(128, C(0), 1.36, 0.45, 40, -2, { hy: 1.3, cy: 1.4, ease: "lin" }), FR(150, C(0), 1.28, 0.45, 40, 0, { hy: 1.3, cy: 1.4, ease: "push" })],
  7: Q2(150, 178, C(0.0), 1.62, 1.56, 0.725, 6, { hy: 0, cy: 1.1 }, 3),
  8: [FR(178, C(0), 1.2, 0.47, 40, 0, { hy: 1.3, cy: 1.3 }), FR(187, C(0), 1.16, 0.48, 40, 0, { hy: 1.3, cy: 1.3, ease: "push" }), FR(191, C(-0.02), 0.62, 0.5, 40, 0, { hy: 1.55, cy: 1.55, ease: "in" }), FR(195, C(-0.02), 0.08, 0.5, 40, 0, { hy: 1.55, cy: 1.55, ease: "lin" })],
  9: [FR(195, at(HALL, 0, 0, 0), 4.0, 0.42, 40, 0, { hy: 4.05, cy: 4.4 }), FR(209, at(HALL, 0, 0, 0), 4.6, 0.695, 40, 0, { hy: 0, cy: 1.5, ease: "in" }), FR(220, at(HALL, 0, 0, 0), 4.45, 0.695, 40, 0, { hy: 0, cy: 1.5, ease: "lin" })],
  10: Q2(220, 241, at(HALL, -0.2, 0, 0), 2.5, 2.3, 0.7, 10, { hy: 0, cy: 0.62 }, 7),
  11: Q2(241, 276, at(DESK, 0, 0, 0), 2.14, 2.0, 0.44, -4, { hy: 1.45, cy: 1.5 }, 2),
  12: [FR(276, at(AISLE, 0, 0, 0), 2.44, 0.685, 40, 0, { hy: 0, cy: 1.0 }), FR(302, at(AISLE, 0.13 * 26, 0, 0), 2.36, 0.685, 40, 0, { hy: 0, cy: 1.0, ease: "lin" })],
  13: Q2(302, 320, at(HATCH, 0, 0, 0), 2.16, 2.06, 0.45, 3, { hy: 1.45, cy: 1.45 }, 0),
  14: Q2(320, 352, at(LANE, 0, 0, 0), 2.62, 2.5, 0.68, 0, { hy: 0, cy: 1.15 }),
  15: [], 16: Q2(390, 423, at(NOOK, 0, 0, 0), 2.1, 1.96, 0.7, 5, { hy: 0, cy: 0.9 }, 2),
  17: Q2(423, 462, at(SPLIT, 0, 0, 0), 2.5, 2.4, 0.71, 0, { hy: 0, cy: 1.7 }), 18: Q2(462, 510, at(SPLIT, 0.05, 0, 0), 2.04, 1.88, 0.69, 3, { hy: 0, cy: 0.9 }, 0),
  19: Q2(510, 537, at(NOOK, 0, 0, 0), 2.2, 2.04, 0.7, -7, { hy: 0, cy: 1.2 }, -4), 20: Q2(537, 556, at(HATCH, 0.02, 0, 0), 2.0, 1.94, 0.46, -5, { hy: 1.45, cy: 1.3 }, -3),
  21: Q2(556, 572, C(0), 1.26, 1.16, 0.47, 0, { hy: 1.3, cy: 1.4 }), 22: Q2(572, 592, C(0.02), 1.64, 1.58, 0.72, -4, { hy: 0, cy: 1.0 }, 0),
  23: Q2(592, 636, at(DESK, 0, 0, 0), 2.2, 2.02, 0.45, 5, { hy: 1.45, cy: 1.35 }, 0), 24: Q2(636, 652, at(DESK, 0.02, 0, 0), 1.96, 1.86, 0.47, 0, { hy: 1.45, cy: 1.45 }),
  25: [CAM1(652, 1.34, -4), CAM1(TOTAL, 1.28, -3, "push")],
};
for (const f of [352, 362, 373, 382, 390]) CAMS[15].push(FR(f, at(AISLE, aisleX(Math.min(389.99, f)) , 0, 0), 2.36 - 0.14 * ((f - 352) / 38), 0.7, 40, 0, { hy: 0, cy: 1.0, ease: "lin" }));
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
/** the roll of the picture (rad): only when the word goes wild */
export const rollAt = (f: number): number => { const id = shotAt(f).id; return id === 4 ? 0.03 * Math.sin((f - 69) * 0.3) : id === 5 ? 0.035 * Math.sin((f - 90) * 0.3) * (1 - smooth((f - 104) / 7)) : id === 3 ? -0.025 : 0; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1], O = originOf(s.place); return { cInf: 0, focus: at(O, 0, 1.2, 0), grade: s.place === "ver" ? 0.66 : 0.55 }; };
void WEF;
