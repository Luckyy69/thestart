// "Dessert" (YOU ALWAYS HAVE ROOM FOR DESSERT). Sensory-specific satiety: not only the stomach gets full, the brain gets BORED of a taste; every new taste resets it. Bean Stories short, timed to words.ts.
// TOTAL 852 frames (28.4 s); the mix is exactly MIX_SAMPLES = 1363200 samples at 48 kHz.
//
// THE PICTURE IDEA: THE GRAND DINING TRAIN rushes through a moonlit mountain night. BEAN has eaten EVERYTHING; he is as round as a balloon and so heavy that the whole carriage tilts. Then a glowing dessert as big as a house glides in.
//   RUNNING JOKE: a dignified deadpan badger waiter; the trolleys drive by themselves.   LAST LAUGH: the dessert is gone too, the carriage tilts even further, silence, the badger blinks ... and a tiny square cheese rolls in.
// ONE TABLE: SHOTS / CUTS / viewsAt, tiltAt, fatAt, plateAt, crumbAt, cakeAt, tiersAt, doorsAt, tunnelAt, gaugeAt, cratesAt, slideAt, barsAt, tasteAt, buttonAt, flipAt, cheeseAt, lampAt, trainAt, badgerAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/dessert/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): CAR (0) = the dining car, LAB (200) = the test restaurant (three stations, 6 m apart), INNER (400) = stomach below, brain cinema above, CTRL (600) = the control room, OUT (800) = the train from outside, AISLE (1000) = the car seen along its aisle.
// THE HOOK CLOCK: the hook runs from c = -7 (frame 845) through frame 0 to c = 39. One continuous picture over the loop.
// SAFETY + gates: projects/dessert-short/DESSERT_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 852;
export const MIX_SAMPLES = 1363200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["YOU ALWAYS", "HAVE ROOM FOR", "*DESSERT*"];
export const HOOK_OUT = 64, HOOK_TOP = 0.122, HOOK_SIZE = 104, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [26];
export const CAP_OFF: [number, number] = [0, 39];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 57, 0.806], [57, 101, 0.79], [101, 129, 0.81], [129, 199, 0.795], [199, 239, 0.808], [239, 318, 0.8], [318, 368, 0.775], [368, 467, 0.79], [467, 531, 0.802], [531, TOTAL + 1, 0.79]];
/** THE LOOP grid: 852 frames = 64 beats = 16 bars of 4/4 at 135.2 BPM; beat k starts at frame k * 13.3125 = sample k * 21300 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  plate: 5, groan: 22, out: 39, crumbGo: 57, crumbStop: 72, warm: 88, tremble: 90, doors: 102, cakeStop: 118, eyes: 137, suck: WF.theres, room: WF.room,
  weird: WF.now, burst: WF.weird, crate1: 243, crate2: 249, crate3: 255, crate4: 262, crane: 266, craneEnd: 288, full: WF.full2, brain: WF.your2, slide1: 327, slide2: 336, bored: WF.bored, slide3: 355,
  study: WF.in, pie1: 403, pie2: 407, pie3: 411, pie4: 415, dish1: 422, dish2: WF.different, dish3: 438, dish4: WF.courses + 1, bars: WF.and2, barA: 481, barB: 493, sixty: WF.sixty,
  taste1: 533, taste2: WF.every + 1, taste3: WF.new + 1, taste4: WF.taste + 3, control: WF.hits, reset: WF.reset, so: WF.so2, second: WF.second, no2: WF.stomach2, brain2: WF.your3, wants: WF.just, flip: WF.new2, flipEnd: 736,
  has: WF.has, bubble: WF.happened, tell: WF.tell, labelsOff: 799, bite1: 787, bite2: 790, bite3: 793, bite4: 796, bite5: 799, bite6: 801, laugh: 803, blink: 813, cheese: 816, cheeseStop: 826, wet: 827, outB: 836, lights: 837, back: 845, endF: TOTAL,
} as const;

export type Look = "night" | "gold" | "blaze" | "tunnel" | "sun" | "cinema" | "lab" | "ctrl" | "out" | "morning" | "dim";
export type Place = "car" | "lab" | "inner" | "ctrl" | "out" | "aisle";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 39, "night", "car"),           // THE HOOK: the last plate lands, everything tilts: SO full!
  S(2, 39, 57, "out", "out"),            // the train in the moonlit mountains, his carriage hangs down at his end
  S(3, 57, 88, "night", "car"),          // ONE more bite: a single crumb slides over to him
  S(4, 88, 101, "night", "car"),         // but then ... warm light
  S(5, 101, 129, "blaze", "aisle"),       // DESSERT!
  S(6, 129, 162, "gold", "car"),         // and suddenly
  S(7, 162, 199, "gold", "car"),         // there's ROOM!
  S(8, 199, 239, "tunnel", "car"),       // NOW THE WEIRD PART: out of the tunnel, the giant low sun
  S(9, 239, 318, "cinema", "inner"),     // the stomach isn't the only one ... FULL (the crane up to the brain)
  S(10, 318, 368, "cinema", "inner"),    // BORED!
  S(11, 368, 402, "lab", "lab"),         // in one study
  S(12, 402, 420, "lab", "lab"),         // the same pie four times
  S(13, 420, 467, "lab", "lab"),         // four different courses
  S(14, 467, 531, "lab", "lab"),         // +60%
  S(15, 531, 577, "ctrl", "ctrl"),       // every new taste
  S(16, 577, 625, "ctrl", "ctrl"),       // the RESET button
  S(17, 625, 677, "morning", "car"),     // no second stomach
  S(18, 677, 713, "morning", "car"),     // your brain just wants something
  S(19, 713, 748, "morning", "car"),     // NEW!
  S(20, 748, 803, "morning", "car"),     // HAPPENED TO YOU? TELL ME (he eats the dessert)
  S(21, 803, 836, "dim", "car"),         // silence, a blink, a tiny cheese
  S(22, 836, 845, "out", "out"),         // all windows light up, the carriage bounces
  S(23, 845, TOTAL, "night", "car"),     // the full table again = frame 0
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [
  [4, "night", "gold", BEAT.warm, 98], [8, "tunnel", "sun", BEAT.burst - 1, BEAT.burst + 4], [20, "morning", "dim", 794, 803],
];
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
/** THE HOOK CLOCK: true in the hook and in its run-up at the end of the film */
export const C0 = -7, hookSide = (f: number) => f < SHOTS[0].b || f >= TOTAL + C0;
export const clockOf = (f: number) => (f >= TOTAL + C0 ? f - TOTAL : f);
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
export const CAR: V3 = [0, 0, 0], LAB: V3 = [200, 0, 0], INNER: V3 = [400, 0, 0], CTRL: V3 = [600, 0, 0], OUT: V3 = [800, 0, 0], AISLE: V3 = [1000, 0, 0], STATION = 6;
/** the long table in front of him; the window wall behind him (window w x h, one every WALLP metres) */
export const TABLE = { x0: -5, x1: 5, z0: 0.3, z1: 0.98, top: 0.8 }, WALLZ = -1.7, WIN = { w: 1.56, y0: 0.98, y1: 2.5, p: 2.1 };
/** the badger's place, the dessert's place in the car */
export const BADGER_P: V3 = [-1.0, 0, -0.6], CAKE_P: V3 = [0.86, 0, -0.72], CAKE_S = 0.76;
/** the house with two floors: the stomach's floor = 0, its ceiling, the rail of the brain cinema */
export const HOUSE = { ceil: 0.96, rail0: 1.04, rail1: 1.5, screen: [1.56, 3.95] as [number, number], zs: -2.3 };
/** the control room's dais with the red button (x, the height of the dais, w, h, d) */
export const DAIS = { top: 0.74, z0: 0.28, z1: 0.98 }, BUTTON = { x: 0.3, z: 0.56, w: 0.62, h: 0.34, d: 0.5 };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "lady" | "gent" | "r0" | "r1" | "t0" | "t1";
export type Who = Folk | "badger";
export const FOLKS: Folk[] = ["bean", "mini", "lady", "gent", "r0", "r1", "t0", "t1"], ALL: Who[] = [...FOLKS, "badger"];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, lady: 0.98, gent: 1.03, r0: 1, r1: 1, t0: 1, t1: 1, badger: 1 };
export const inShot = (id: number): Who[] => { switch (id) { case 2: case 22: return ["bean"]; case 3: case 21: return ["bean", "badger"]; case 5: return ["lady", "gent"]; case 9: case 10: case 15: case 16: return ["mini"]; case 11: return ["r0", "r1"]; case 12: return ["t0"]; case 13: return ["t1"]; case 14: return ["r0"]; default: return ["bean"]; } };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = hookSide(f) ? (f < 100 ? 1 : 23) : shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "badger") return BADGER_P;
  if (w === "bean") { if (id === 3 || id === 21) return [0.07, 0, 0]; if (id !== 2 && id !== 22) return [0, 0, 0]; const t = trainAt(f), x = TRAIN.bx - TRAIN.px, y = TRAIN.by, c = Math.cos(t.tilt), n = Math.sin(t.tilt); return at(OUT, TRAIN.px + x * c - y * n, t.y + x * n + y * c, -0.42); }
  if (w === "mini") return id === 9 || id === 10 ? at(INNER, 0, 0.32, 0) : at(CTRL, -0.4, 0, 0);
  if (w === "lady") return at(AISLE, -0.62, 0, 0); if (w === "gent") return at(AISLE, 0.62, 0, 0.02);
  if (w === "r0") return id === 14 ? at(LAB, STATION * 3 - 0.43, 0, 0) : at(LAB, -0.37, 0, 0); if (w === "r1") return at(LAB, 0.37, 0, 0.02);
  if (w === "t0") return at(LAB, STATION, 0, 0); return at(LAB, STATION * 2, 0, 0);
};
export const growOf = (w: Who, f: number) => { const p = shotAt(f).place; return w === "mini" && p === "inner" ? 1.4 : w === "bean" && p === "out" ? TRAIN.grow : 1; };
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n; hook = hook clock) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.plate + 1, h: 0.02, n: 6, an: 0, sq: 0.1 },
  { w: "lady", f: 107, h: 0.05, n: 8, an: 1, sq: 0.1 }, { w: "gent", f: 109, h: 0.05, n: 8, an: 1, sq: 0.1 },
  { w: "bean", f: BEAT.room, h: 0.13, n: 9, an: 7, sq: 0.15 }, { w: "bean", f: 187, h: 0.05, n: 7, an: 2, sq: 0.1 },
  { w: "mini", f: BEAT.full, h: 0.02, n: 5, an: 0, sq: 0.08 },
  { w: "r1", f: 384, h: 0.05, n: 8, an: 3, sq: 0.1 }, { w: "t1", f: BEAT.dish2, h: 0.045, n: 7, an: 1, sq: 0.1 }, { w: "t1", f: BEAT.dish4, h: 0.06, n: 8, an: 2, sq: 0.1 }, { w: "r0", f: BEAT.barB, h: 0.05, n: 8, an: 2, sq: 0.1 },
  { w: "mini", f: BEAT.taste1, h: 0.03, n: 6, an: 0, sq: 0.08 }, { w: "mini", f: BEAT.taste2, h: 0.035, n: 6, an: 0, sq: 0.08 }, { w: "mini", f: BEAT.taste3, h: 0.04, n: 6, an: 0, sq: 0.08 }, { w: "mini", f: BEAT.taste4, h: 0.05, n: 7, an: 0, sq: 0.08 },
  { w: "mini", f: BEAT.reset, h: 0.13, n: 10, an: 3, sq: 0.08 }, { w: "mini", f: 608, h: 0.06, n: 8, an: 2, sq: 0.1 },
  { w: "bean", f: BEAT.flip, h: 0.08, n: 9, an: 5, sq: 0.12 }, { w: "bean", f: 740, h: 0.04, n: 6, an: 1, sq: 0.09 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound (hook = hook clock) */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.plate, kick: 1.2, id: "LASTPLATE", in: [1] }, { f: BEAT.crumbStop, kick: 0.25, id: "crumb", in: [3] }, { f: BEAT.doors + 2, kick: 0.8, id: "DOORS", in: [5] }, { f: BEAT.cakeStop, kick: 1.1, id: "CAKE", in: [5] },
  { f: BEAT.room, kick: 1.1, id: "ROOM", in: [7] }, { f: BEAT.burst, kick: 0.7, id: "TUNNELOUT", in: [8] },
  { f: BEAT.crate1, kick: 0.6, id: "crate", in: [9] }, { f: BEAT.crate2, kick: 0.6, id: "crate", in: [9] }, { f: BEAT.crate3, kick: 0.6, id: "crate", in: [9] }, { f: BEAT.crate4, kick: 0.7, id: "crate", in: [9] }, { f: BEAT.full, kick: 0.8, id: "FULL", in: [9] },
  { f: BEAT.slide1, kick: 0.15, id: "slide", in: [10] }, { f: BEAT.slide2, kick: 0.15, id: "slide", in: [10] }, { f: BEAT.bored, kick: 0.6, id: "BORED", in: [10] }, { f: BEAT.slide3, kick: 0.15, id: "slide", in: [10] },
  ...[BEAT.pie1, BEAT.pie2, BEAT.pie3, BEAT.pie4].map((f) => ({ f, kick: 0.35, id: "samepie", in: [12] })), ...[BEAT.dish1, BEAT.dish2, BEAT.dish3, BEAT.dish4].map((f) => ({ f, kick: 0.5, id: "newdish", in: [13] })),
  { f: BEAT.barA, kick: 0.4, id: "barAstops", in: [14] }, { f: BEAT.barB, kick: 1.0, id: "SIXTY", in: [14] },
  ...[BEAT.taste1, BEAT.taste2, BEAT.taste3, BEAT.taste4].map((f) => ({ f, kick: 0.5, id: "TASTE", in: [15] })), { f: BEAT.reset, kick: 1.5, id: "RESET", in: [16] },
  { f: BEAT.second, kick: 0.5, id: "secondstomach", in: [17] }, { f: BEAT.no2, kick: 0.4, id: "folds", in: [17] }, { f: BEAT.flip, kick: 0.9, id: "NEW", in: [19] }, { f: BEAT.bubble, kick: 0.2, id: "happened", in: [20] },
  ...[BEAT.bite1, BEAT.bite2, BEAT.bite3, BEAT.bite4, BEAT.bite5, BEAT.bite6].map((f) => ({ f, kick: 0.3, id: "tier", in: [20] })), { f: BEAT.cheeseStop, kick: 0.2, id: "CHEESE", in: [21] }, { f: BEAT.lights, kick: 0.6, id: "LIGHTS", in: [22] }, { f: 842, kick: 0.6, id: "BOUNCE", in: [22] },
];

// ================================================================ THE CARRIAGE ================================================================
/** how round he is: 0 = slim .. 1 = a balloon */
export const fatAt = (f: number): number => {
  if (hookSide(f)) { const c = clockOf(f), L = BEAT.plate; return c < L ? 0.93 : 1.03 + ring(c, L, -0.1, 3.4, 0.8) + 0.05 * win(c, BEAT.groan - 2, BEAT.groan + 14, 5, 8); }
  if (f < BEAT.room) return 1.03 + 0.07 * smooth((f - BEAT.room + 8) / 7) * (f >= 162 ? 1 : 0) + (f >= BEAT.crumbStop && f < 88 ? ring(f, BEAT.crumbStop + 1, 0.03, 4, 0.8) : 0); if (f < BEAT.room + 1) return 0.5; if (f < BEAT.bite1) return 0;
  if (f < 803) { const n = 6 - tiersAt(f), last = BITES[Math.max(0, n - 1)]; return 0.165 * n + (n ? ring(f, last, 0.04, 2, 1.1) : 0); }
  return 1.16 + 0.05 * win(f, BEAT.wet, 838, 4, 3);
};
/** THE TILT of the carriage (rad): + = his end (screen-left) hangs down. Never quite still: the soft sway of the ride */
export const tiltAt = (f: number): number => {
  const sway = 0.0065 * cycSin(f, 0.5, 0.1) + 0.0025 * cycSin(f, 1, 0.4), pl = shotAt(f).place; if (pl === "lab" || pl === "inner" || pl === "ctrl" || pl === "out") return 0; if (pl === "aisle") return 0.7 * sway;
  if (hookSide(f)) { const c = clockOf(f), L = BEAT.plate; return sway + 0.075 + 0.085 * smooth((c - L) / 4) + swing(c, L + 3, 0.028, 6, 0.55); }
  if (f < 88) return sway + 0.15; if (f < 101) return sway + 0.15 - 0.03 * smooth((f - 90) / 9); if (f < BEAT.room) return sway + 0.12;
  if (f < 199) return sway * smooth((f - 185) / 10) + 0.12 * (1 - smooth((f - BEAT.room) / 4)) - swing(f, BEAT.room + 3, 0.05, 6, 0.55);
  if (f < BEAT.bite1) return sway; if (f < 803) return sway + 0.02 * (6 - tiersAt(f)) ;
  return sway * 0.4 + 0.205 + swing(f, 803, 0.02, 5, 0.6) + 0.006 * win(f, BEAT.cheeseStop, 833, 1, 5);
};
/** the falling last plate over the big tower: metres above its place, its roll */
export const plateAt = (f: number): { y: number; rot: number } => { if (!hookSide(f)) return { y: 0, rot: 0 }; const c = clockOf(f), L = BEAT.plate, u = clamp01((c + 7) / (L + 7)); return { y: c < L ? 0.95 * (1 - u * u) : 0.05 * Math.abs(Math.sin((c - L) * 0.7)) * Math.exp(-(c - L) / 3), rot: c < L ? 0.35 * (1 - u) * Math.cos(c * 0.6) : ring(c, L, -0.05, 4, 0.9) }; };
/** THE PLATES: [x, z, how many, colour set] (the first = the big tower). They creep toward the heavy side */
export const PILES: [number, number, number, number][] = [[0.5, 0.56, 6, 0], [-0.46, 0.66, 4, 1], [0.98, 0.6, 9, 1], [1.5, 0.6, 5, 0], [2.05, 0.62, 10, 2], [2.7, 0.6, 7, 1], [-1.02, 0.6, 8, 0], [-1.56, 0.62, 5, 2], [-2.1, 0.6, 9, 1], [-2.7, 0.62, 6, 0]];
export const PLATE = { w: 0.33, h: 0.036, step: 0.044 };
export const pilesOn = (f: number) => hookSide(f) || (f >= 57 && f < 239);
/** how far the plates have slid (m, toward screen-left), how they lean, how they tremble / hop (m) */
export const slideOf = (f: number) => (hookSide(f) ? k1(clockOf(f), [[BEAT.plate, 0], [BEAT.plate + 10, 0.05], [39, 0.06]]) : 0.06);
export const trembleAt = (f: number) => (f >= BEAT.tremble && f < 129 ? 0.012 * smooth((f - BEAT.tremble) / 5) : 0);
/** THE CRUMB: a golden cake cube that slides across to him */
export const crumbAt = (f: number): { on: boolean; p: V3; rot: number } => { const g = BEAT.crumbGo, s = BEAT.crumbStop; return { on: f >= 57 && f < 101, p: [f < s ? 1.02 - 1.14 * Math.pow(clamp01((f - g) / (s - g)), 1.5) * 1 : -0.12 + ring(f, s, 0.012, 3, 1), TABLE.top, 0.82], rot: f < s ? 0.1 * Math.sin((f - g) * 0.9) : ring(f, s, 0.14, 3.4, 0.9) }; };
/** the double doors 0 .. 1, the light that spills through them */
export const doorsAt = (f: number) => (f < BEAT.doors ? 0 : whip(f, BEAT.doors - 1, 6, 0.04, 0.05));
export const BITES = [BEAT.bite1, BEAT.bite2, BEAT.bite3, BEAT.bite4, BEAT.bite5, BEAT.bite6];
/** how many tiers of the dessert are left */
export const tiersAt = (f: number) => (f < BEAT.bite1 ? 6 : 6 - BITES.filter((b) => f >= b).length);
/** THE DESSERT on its own trolley: p = world, s = size, sq = its jelly wobble, glow */
export const cakeAt = (f: number): { on: boolean; p: V3; s: number; sq: number; rot: number; glow: number; n: number } => {
  const off = { on: false, p: [0, -50, 0] as V3, s: 1, sq: 0, rot: 0, glow: 0, n: 6 }; if (hookSide(f)) return off; const id = shotAt(f).id;
  if (id === 5) { const u = clamp01((f - BEAT.doors - 3) / (BEAT.cakeStop - BEAT.doors - 3)), z = -7.4 + 5.75 * (1 - Math.pow(1 - u, 2.2)); return { on: true, p: at(AISLE, 0, 0, z), s: 1, sq: ring(f, BEAT.cakeStop, -0.045, 5, 0.75), rot: 0, glow: 1 + 0.6 * win(f, BEAT.cakeStop - 2, 128, 3, 10), n: 6 }; }
  if (id >= 6 && id <= 8) { return { on: true, p: CAKE_P, s: CAKE_S, sq: 0.008 * cycSin(f, 1) + ring(f, BEAT.room, 0.03, 4, 0.8), rot: 0, glow: 1, n: 6 }; }
  if (id >= 17 && id <= 20) { const n = tiersAt(f), last = BITES[Math.max(0, 5 - n)]; return { on: n > 0, p: CAKE_P, s: CAKE_S, sq: 0.008 * cycSin(f, 1) + (n < 6 ? ring(f, last, -0.05, 2, 1.1) : ring(f, BEAT.flip, 0.03, 4, 0.8)), rot: 0, glow: 0.8, n }; }
  return off;
};
/** the tunnel outside the windows: x of its bright end (everything right of it is open land) */
export const tunnelAt = (f: number): number => (f < 199 || f >= 239 ? 99 : f < BEAT.burst - 1 ? -99 : l1(f, [[BEAT.burst - 1, -9], [BEAT.burst + 3, 9]]));
/** the warm square lamps 0 .. 1.4 */
export const lampAt = (f: number): number => (hookSide(f) ? 1 : f < 803 ? 1 : f < 836 ? 0.32 + 0.9 * smooth((f - BEAT.wet) / 5) : f < 845 ? (f < BEAT.lights ? 0.15 : 1.35) : 1);
/** THE NEW TABLECLOTH: how far the wave has run (x of its crest, m; right of it all is new), 0 old .. 1 new */
export const flipAt = (f: number): { x: number; on: boolean; done: boolean } => ({ x: l1(f, [[BEAT.flip - 2, 1.9], [BEAT.flipEnd, -2.1]]), on: f >= BEAT.flip - 2 && f < BEAT.flipEnd, done: (f >= BEAT.flipEnd && f < 836) });
/** THE TINY CHEESE on its tiny trolley (x on the table) */
export const cheeseAt = (f: number): { on: boolean; p: V3; sq: number } => { const a = BEAT.cheese, s = BEAT.cheeseStop, u = clamp01((f - a) / (s - a)); return { on: f >= a && f < 836, p: [0.9 - 0.86 * (1 - Math.pow(1 - u, 1.8)), TABLE.top, 0.74], sq: ring(f, s, -0.12, 3, 0.9) }; };
/** THE SECOND STOMACH that is none: a crate marked 2 drops onto the table, its walls fall open: empty */
export const crate2At = (f: number): { on: boolean; y: number; sq: number; open: number; gone: number } => ({ on: f >= BEAT.second - 6 && f < 677, y: dropY(f, BEAT.second, 1.9, 7, 0.03), sq: ring(f, BEAT.second, -0.12, 3, 0.9), open: whip(f, BEAT.no2 - 1, 6, 0.05, 0.08), gone: 0 });

// ================================================================ THE TRAIN FROM OUTSIDE ================================================================
/** the carriage: its left bogie = the pivot px; BEAN's window at bx; by = his feet; grow = his size */
export const TRAIN = { L: 4.1, px: -1.25, bx: -1.24, by: 0.34, grow: 0.8, y0: 0.5, y1: 2.5 };
export const trainAt = (f: number): { tilt: number; y: number; light: number } => { if (f >= 836 && f < 845) return { tilt: 0.17 - 0.05 * smooth((f - 836) / 2) + 0.03 * Math.sin((f - 837) * 1.05), y: 0.2 * Math.abs(Math.sin(((f - 837) / 5) * Math.PI)) * (f >= 837 ? 1 : 0) * (f < 842 ? 1 : 0.5), light: lampAt(f) }; return { tilt: 0.135 + 0.012 * Math.sin(f * 0.55), y: 0.012 * Math.sin(f * 0.9), light: 1 }; };
/** the landscape's way (periods of each layer over the whole film: whole numbers = no seam) */
export const wayOf = (n: number, f: number) => (loopF(f) / TOTAL) * n;

// ================================================================ INSIDE ================================================================
/** the crates of the stomach: [column, row, landing frame] (row 0 = the floor; frames < 239 = already there) */
export const CRATES: [number, number, number][] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [4, 0, 0], [0, 1, 0], [4, 1, 0], [1, 1, BEAT.crate1], [3, 1, BEAT.crate2], [2, 1, BEAT.crate3], [0, 2, BEAT.crate2 + 2], [4, 2, BEAT.crate3 + 2], [1, 2, BEAT.crate4 - 2], [3, 2, BEAT.crate4], [2, 2, BEAT.crate4 + 4]];
export const CRATE = { s: 0.29, p: 0.31 };
/** THE GAUGE: k = how full 0..1, word = what the board says */
export const gaugeAt = (f: number): { k: number; word: "FULL" | "EMPTY" | ""; sq: number } => {
  const id = shotAt(f).id;
  if (id === 9 || id === 10) { const k = f < 243 ? 0.4 : k1(f, [[243, 0.4], [250, 0.6], [264, 0.8], [BEAT.full - 3, 0.8], [BEAT.full, 1]]); return { k, word: f >= BEAT.full - 1 ? "FULL" : "", sq: ring(f, BEAT.full, 0.16, 4, 0.8) }; }
  const T = [BEAT.taste1, BEAT.taste2, BEAT.taste3, BEAT.taste4], i = T.filter((q) => f >= q).length - 1; if (id === 16) return f < BEAT.reset ? { k: 1, word: "FULL", sq: 0 } : { k: 0, word: "EMPTY", sq: ring(f, BEAT.reset, 0.2, 4, 0.8) };
  if (i < 0) return { k: 1, word: "FULL", sq: 0 }; const g = f - T[i], n = (T[i + 1] ?? 577) - T[i]; const k = g < 2 ? 1 - g / 2 : g < n - 3 || i === 3 ? 0 : (g - n + 3) / 2.5; return { k: clamp01(k), word: g < 2 ? "FULL" : clamp01(k) > 0.6 ? "FULL" : "EMPTY", sq: ring(f, T[i] + 1, 0.12, 3, 0.9) };
};
/** the cinema: which slide (they are all the same), the push between two 0..1 */
export const SLIDES = [250, 262, 274, 288, 303, BEAT.slide1, BEAT.slide2, 346, BEAT.slide3];
export const slideAt = (f: number): number => { let n = 0; for (const s of SLIDES) n += smooth((f - s) / 4); return n; };

// ================================================================ THE STUDY ================================================================
export const PIES = [BEAT.pie1, BEAT.pie2, BEAT.pie3, BEAT.pie4], DISHES = [BEAT.dish1, BEAT.dish2, BEAT.dish3, BEAT.dish4];
/** the bars of plates: ten plates = the same food, sixteen = four different courses (exactly + 60 %) */
export const BAR = { a: 10, b: 16, xa: 0.08, xb: 0.45, w: 0.33, h: 0.07, step: 0.08, y: 0.8, z: 0.42 };
/** when plate i lands */
export const barLand = (which: 0 | 1, i: number) => 468 + (i + 1) * 1.3 + (which && i >= BAR.a ? 1.3 * (0.6 * (i - BAR.a)) - 1.3 * (i - BAR.a) + 0.8 * (i - BAR.a) + 1.4 : 0);

// ================================================================ THE CONTROL ROOM ================================================================
/** the four tastes thunder past the big window [frame, colour] */
export const TASTES: [number, string][] = [[BEAT.taste1, "#ff3b4e"], [BEAT.taste2, "#2fd45a"], [BEAT.taste3, "#2f8dff"], [BEAT.taste4, "#ffd02e"]];
/** taste i now: x across the window (m), undefined = not there */
export const tasteX = (i: number, f: number): number | undefined => { const g = f - TASTES[i][0]; return g < -5 || g > 5 ? undefined : 0.018 * g * g * g + 0.05 * g; };
export const flashAt = (f: number): [string, number] => { if (f < 531 || f >= 625) return ["#ffffff", 0]; if (f >= BEAT.reset) return ["#ffd23c", 1 - 0.5 * smooth((f - BEAT.reset) / 20)]; let c = "#ffffff", k = 0; for (const [q, col] of TASTES) if (f >= q - 1) { c = col; k = 1 - smooth((f - q - 1) / 12); } return [c, k]; };
/** the red button: how far it is pressed (m), the cake that falls on it (m above) */
export const buttonAt = (f: number) => ({ down: f < BEAT.reset ? 0 : 0.085 * (1 - 0.2 * smooth((f - 612) / 8)) + ring(f, BEAT.reset, 0.02, 3, 1), cake: dropY(f, BEAT.reset, 2.1, 14, 0.02), sq: ring(f, BEAT.reset, -0.17, 3.6, 0.85) });

// ================================================================ THE BADGER ================================================================
export type Badger = { on: boolean; p: V3; lid: number; look: [number, number]; sq: number; tilt: number; brow: number };
export const badgerAt = (f: number): Badger => {
  const p = placeOf("badger", f), id = shotAt(f).id, o: Badger = { on: !!p, p: p ?? [0, -50, 0], lid: 0.42, look: [0, 0.05], sq: 0.008 * cycSin(f, 1, 0.3), tilt: 0, brow: 0 }; if (!p) return o;
  if (id === 3) { o.look = [k1(f, [[57, 0], [62, 0.85], [72, 0.7], [82, 0.7], [86, 0]]), k1(f, [[57, 0], [62, 0.35], [72, 0.6], [82, 0.6], [86, 0.05]])]; o.lid = 0.42 + 0.5 * lidEnv(f, 78, 1, 2, 2); }
  if (id === 21) { const B = BEAT.blink; o.lid = Math.max(0.36, lidEnv(f, B, 2, 2, 2)); o.look = [k1(f, [[B + 5, 0], [B + 8, 0.8], [830, 0.8], [833, 0]]), k1(f, [[B + 5, 0.05], [B + 8, 0.4], [830, 0.4], [833, 0]])]; o.sq += ring(f, B, -0.015, 3, 0.8); }
  return o;
};

/** the pools of light (none in this film: contract of the material kit) */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => (f >= 199 && f < 215 ? 0.4 * (1 - smooth((f - BEAT.burst + 1) / 3)) : f >= 803 && f < 836 ? 0.16 * (1 - smooth((f - BEAT.wet) / 5)) : 0);
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "dine" | "inner" | "lab";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; fat = how round he is (0 .. 1.2) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "dine", blow: 0, wet: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const T = k1;
const arms = (o: Pose, out: number, up: number) => { o.aR = [out, up]; o.aL = [out, up]; };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
const beanAct = (f0: number): Pose => {
  const p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p), f = clockOf(f0), hk = hookSide(f0), id = hk ? 1 : shotAt(f0).id, ti = tiltAt(f0); o.fat = fatAt(f0); o.lean = 0.35 * ti;   // (he hangs back against the slope)
  if (hk) {                           // what is still coming? ... THUNK ... ohhh ... so full
    const L = BEAT.plate, z = smooth((f - L) / 2), g = smooth((f - 13) / 5);
    o.look = [T(f, [[-7, 0.75], [L, 0.8], [11, 0.7], [16, 0]]), T(f, [[-7, -0.7], [L - 2, 0.35], [L, 0.6], [11, 0.5], [16, 0.05]])]; o.turn = T(f, [[-7, 0.24], [L, 0.26], [11, 0.18], [17, -0.02]]); o.pitch = T(f, [[-7, -0.2], [L, 0.15], [16, 0.1], [22, -0.12], [39, -0.05]]);
    lids(o, 0.16 + 0.36 * g); o.brow = 6 + 7 * z * (1 - g) - 2 * g; o.worry = 7 + 4 * g; o.mouth = f < 14 ? "o" : "wobble"; o.mk = f < 14 ? 0.35 + 0.4 * z : 1; o.eyeK = 0.35 * z * (1 - g) + 0.12; o.cheek = 0.75; o.blush = 1.5;
    o.tilt = T(f, [[-7, 0.02], [L, 0.03], [L + 4, -0.09], [22, 0.08], [30, -0.06], [39, -0.02]]); o.shrug = 0.03 * z * (1 - g); o.sq = ring(f, BEAT.groan, 0.03, 5, 0.6); return o;
  }
  if (id === 2 || id === 22) { o.cheek = 0.7; o.blush = 1.4; if (id === 2) { lids(o, 0.45); o.mouth = "wobble"; o.mk = 1; o.worry = 9; o.tilt = 0.06 * Math.sin(f * 0.5); o.look = [0.3, 0.1]; } else { o.eyeK = 0.8; o.wet = 1; o.pupil = 1.2; o.mouth = "grin"; o.mk = 1; o.brow = 12; } return o; }
  if (id === 3) {                     // a crumb. NO. NO!
    const x = crumbAt(f).p[0], st = smooth((f - BEAT.crumbStop) / 3), se = smooth((f - 59) / 4); o.cheek = 0.7; o.blush = 1.4;
    o.look = [Math.max(-0.2, Math.min(0.9, x * 1.1)) * se, T(f, [[57, 0], [62, 0.6], [72, 0.9], [88, 0.9]])]; o.turn = 0.34 * clamp01(x) * se - 0.06 * st; o.pitch = 0.3 * se; lids(o, 0.5 * (1 - se)); o.eyeK = 0.35 * se + 0.55 * st; o.pupil = 1 - 0.3 * st; o.brow = 3 + 9 * se + 3 * st; o.worry = 9 * se; o.mouth = f < 60 ? "wobble" : f < BEAT.crumbStop ? "o" : "wobble"; o.mk = 0.85;
    o.lean += -0.05 * st; o.tilt = T(f, [[57, -0.02], [66, 0.06], [BEAT.crumbStop, 0.02], [77, -0.09], [88, -0.07]]); o.shrug = 0.045 * st; o.sq = ring(f, BEAT.crumbStop + 1, 0.055, 4, 0.8); if (f > 79) { o.turn += 0.12 * Math.sin((f - 79) * 1.1) * win(f, 79, 88, 2, 2); } arms(o, 0.02, 0.02 * st); return o;
  }
  if (id === 4) {                     // but then ... one eye, then the other: warm light
    const w = smooth((f - 90) / 4); lids(o, 0); o.lidL = 0.55 * (1 - w); o.lidR = 0.55 * (1 - smooth((f - 88.5) / 3)); o.look = [0.9 * w, -0.15 * w]; o.turn = 0.38 * smooth((f - 90) / 6); o.eyeK = 0.2 + 0.6 * smooth((f - 92) / 6); o.brow = 3 + 10 * w; o.bR = 7 * (1 - w); o.worry = 5 * (1 - w); o.mouth = f < 92 ? "wobble" : "o"; o.mk = 0.5 + 0.4 * w; o.cheek = 0.7; o.blush = 1.3; o.sq = ring(f, 92, 0.03, 4, 0.8); o.tilt = 0.05 * w; return o;
  }
  if (id === 6) {                     // and suddenly: the eyes grow
    const e = smooth((f - BEAT.eyes) / 9); o.look = [T(f, [[129, 0.85], [162, 0.75]]), T(f, [[129, -0.35], [150, -0.35], [162, -0.2]])]; o.turn = 0.3; o.pitch = -0.12; o.eyeK = 0.5 + 0.95 * e; o.pupil = 0.95 + 0.4 * e; o.wet = e; o.brow = 10 + 5 * e; o.worry = 6 * e; o.mouth = f < 141 ? "o" : "grin"; o.mk = f < 141 ? 0.6 : 0.95; o.cheek = 0.65; o.blush = 1.4 + 0.5 * e; o.lean += T(f, [[129, 0], [150, 0.05], [162, 0.06]]); o.tilt = 0.08 + 0.05 * Math.sin((f - 129) * 0.2); o.sq = ring(f, 141, 0.04, 4, 0.8) + 0.008 * Math.sin(f * 0.5) * e; o.shrug = 0.02 * e; return o;
  }
  if (id === 7) {                     // there's ... (he pulls himself in) ... ROOM!
    const R = BEAT.room, a = smooth((f - 164) / 7) * (f < R ? 1 : 0); o.wet = f < R ? 1 - a : 0.7; o.look = f < R ? [0.6 * (1 - a), 0] : [T(f, [[R + 10, 0], [R + 14, 0.8], [R + 26, 0.8]]), T(f, [[R, 0], [R + 14, -0.3]])]; o.turn = f < R ? 0.25 * (1 - a) : T(f, [[R + 10, 0], [R + 15, 0.3]]); o.cheek = f < R ? 0.65 + 0.35 * a : 0; lids(o, 0.9 * a); o.eyeK = f < R ? 0.9 * (1 - a) : 1.25; o.pupil = 1.2; o.brow = f < R ? 8 - 8 * a : 14; o.mouth = f < R ? "purse" : f < R + 5 ? "o" : "grin"; o.mk = 1; o.blush = 1.4; o.fly = f >= R && f < R + 6 ? 1 : 0;
    o.sq = f === R ? 0.16 : f === R + 1 ? 0.12 : 0; if (f >= R) { o.lean = 0; arms(o, 0.05 * win(f, R - 1, R + 14, 1, 7), 0.05 * win(f, R - 1, R + 14, 1, 7)); } o.shrug = 0.03 * a; o.tilt = f < R ? -0.06 * a : T(f, [[R + 8, 0], [R + 16, -0.08], [199, -0.05]]); return o;
  }
  if (id === 8) {                     // NOW ... the weird part: one eyebrow, closer
    const w = smooth((f - 213) / 5); o.look = [T(f, [[199, 0.7], [205, -0.6], [212, 0]]), 0.03]; o.turn = T(f, [[199, 0.3], [206, -0.3], [213, 0.06], [239, 0.02]]); o.eyeK = 0.5 * win(f, 206, 218, 2, 6); o.lidL = 0.4 * w; o.lidR = 0.1 * w; o.bR = 13 * w; o.brow = T(f, [[199, 7], [213, 2]]); o.mouth = f < 212 ? "o" : "crook"; o.mk = f < 212 ? 0.5 : 1; o.tilt = T(f, [[199, 0], [214, -0.1], [224, -0.05], [234, -0.11]]); o.sq = ring(f, BEAT.burst, 0.05, 4, 0.8); o.shrug = 0.025 * w; return o;
  }
  if (id === 17) {                    // a second stomach? ... no
    const D = BEAT.second, N = BEAT.no2, sh = win(f, 634, 645, 2, 2) * Math.sin((f - 634) * 0.95), c = smooth((f - D + 5) / 3), e = smooth((f - N - 2) / 4);
    o.look = [T(f, [[625, 0], [D - 5, 0], [D - 2, -0.5], [N + 5, -0.4], [N + 9, 0]]), T(f, [[D - 6, 0], [D - 4, -0.8], [D, 0.75], [N + 5, 0.75], [N + 9, 0.02]])]; o.turn = 0.42 * sh + T(f, [[D - 5, 0], [D, -0.22], [N + 5, -0.2], [N + 10, 0]]); o.pitch = T(f, [[D - 5, 0], [D - 3, -0.2], [D, 0.3], [N + 5, 0.3], [N + 9, 0]]); o.eyeK = 0.55 * c * (1 - 0.7 * e); o.brow = 4 + 9 * c - 3 * e; o.worry = 7 * e; o.mouth = f < D - 5 ? "flat" : f < N ? "o" : "frown"; o.mk = 0.8; o.sq = ring(f, D + 1, 0.05, 4, 0.8) - 0.03 * e; o.tilt = 0.06 * c - 0.1 * e; o.shrug = 0.03 * c * (1 - e); return o;
  }
  if (id === 18) {                    // your brain just wants something ...
    const e = smooth((f - 690) / 9); o.look = [T(f, [[677, 0], [686, 0], [691, 0.85], [713, 0.85]]), T(f, [[686, 0], [692, -0.45]])]; o.turn = T(f, [[677, -0.05], [686, -0.05], [693, 0.32]]); o.eyeK = 0.2 + 1.1 * e; o.pupil = 1 + 0.35 * e; o.wet = e; o.brow = 5 + 9 * e; o.worry = 5 * e; o.mouth = f < 688 ? "half" : "grin"; o.mk = 0.9; o.blush = 1 + 0.8 * e; o.tilt = T(f, [[677, -0.05], [688, -0.05], [698, 0.1], [713, 0.06]]); o.lean = 0.05 * e; o.sq = ring(f, 690, 0.04, 4, 0.8) + 0.01 * Math.sin(f * 0.5) * e; return o;
  }
  if (id === 19) { const F0 = BEAT.flip, z = smooth((f - F0) / 3); o.look = [T(f, [[713, 0.8], [722, 0.7], [F0 + 1, 0.4], [736, -0.5], [741, 0]]), T(f, [[713, -0.3], [F0 - 1, 0.4], [736, 0.7], [741, 0.03]])]; o.turn = T(f, [[713, 0.3], [F0, 0.2], [736, -0.2], [742, 0]]); o.eyeK = 0.5 + 0.7 * z; o.pupil = 1.1; o.brow = 8 + 6 * z; o.mouth = f < F0 ? "smile" : f < 734 ? "o" : "grin"; o.mk = 1; o.blush = 1.4; o.tilt = T(f, [[713, 0.05], [724, 0.02], [738, -0.08]]); arms(o, 0.04 * win(f, F0, 742, 2, 6), 0.05 * win(f, F0, 742, 2, 6)); return o; }
  if (id === 20) {                    // happened to you? ... (pf, pf, pf)
    const b = BITES.filter((q) => f >= q).length, ea = smooth((f - 784) / 3); o.mouth = "grin"; o.mk = 0.85; o.brow = T(f, [[748, 5], [756, 12], [766, 6], [776, 11], [787, 8]]); o.tilt = T(f, [[748, 0], [757, -0.09], [768, 0.06], [778, -0.05], [786, 0.03]]); o.sq = 0.012 * cycSin(f, 1) + ring(f, 760, 0.035, 4, 0.8); o.eyeK = 0.2 + 0.5 * ea; o.look = [0.7 * ea, -0.2 * ea]; o.turn = 0.22 * ea; if (b) { o.sq += ring(f, BITES[b - 1], 0.07, 2, 1.2); o.cheek = 0.3 + 0.1 * b; if (f > 797) { lids(o, 0.35); o.mouth = "smile"; } } o.blush = 1.1 + 0.1 * b; return o;
  }
  if (id === 21) {                    // even rounder. silence. ... a cheese?! ... the eyes grow again
    const C = BEAT.cheeseStop, W0 = BEAT.wet, e = smooth((f - W0) / 6), s = smooth((f - BEAT.cheese) / 3); o.cheek = 0.8; o.blush = 1.5 + 0.4 * e; o.look = [T(f, [[815, 0], [819, 0.85], [C, 0.15]]), T(f, [[815, 0.1], [819, 0.5], [C, 0.85], [836, 0.7]])]; o.turn = T(f, [[815, 0], [820, 0.26], [C, 0.05]]); o.pitch = 0.25 * s; lids(o, 0.52 * (1 - 0.6 * s) * (1 - e)); o.eyeK = 0.15 * s + 1.35 * e; o.pupil = 1 + 0.4 * e; o.wet = e; o.brow = 2 + 4 * s + 9 * e; o.worry = 8 * (1 - e) + 6 * e; o.mouth = f < 816 ? "wobble" : f < W0 ? "flat" : "grin"; o.mk = 0.95; o.tilt = T(f, [[803, -0.06], [812, 0.04], [824, 0.03], [836, 0.1]]); o.sq = ring(f, 803, -0.05, 4, 0.7) + ring(f, W0 + 1, 0.045, 4, 0.8); o.shrug = 0.03 * e; return o;
  }
  return o;
};
/** MINI-BEAN: the only one in the audience / at the controls */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "inner" }), id = shotAt(f).id; o.blush = 0.8;
  if (id === 9 || id === 10) {
    const n = SLIDES.filter((s) => f >= s).length, last = SLIDES[Math.max(0, n - 1)], B = BEAT.bored, dz = Math.min(0.78, 0.3 + 0.07 * n), nod = Math.max(0, Math.sin((f - 318) * 0.13)) * (f < B ? 1 : 0);
    lids(o, dz + 0.1 * nod); o.brow = 1 + 6 * win(f, last, last + 6, 1, 4); o.look = [0, 0.25]; o.mouth = f < 330 ? "flat" : "wobble"; o.mk = 0.8; o.worry = 6; o.pitch = 0.2 + 0.35 * nod; o.tilt = T(f, [[239, 0], [290, -0.05], [318, -0.08], [334, 0.09], [342, 0.12]]); o.neck = 0.02 * nod; o.sq = -0.02 - 0.03 * nod + ring(f, last, 0.02, 3, 0.9); o.lean = 0.03 * Math.sin((f - 318) * 0.1);
    if (f >= B) { const g = f - B; lids(o, T(f, [[B, 0], [B + 5, 0.55], [B + 12, 0.62]])); o.eyeK = 0.4 * (1 - smooth(g / 5)); o.mouth = "frown"; o.mk = 1; o.brow = T(f, [[B, 12], [B + 6, -1]]); o.worry = 10; o.pitch = T(f, [[B, -0.2], [B + 6, 0.15]]); o.tilt = T(f, [[B, 0], [B + 7, -0.14], [B + 16, -0.1]]); o.sq = ring(f, B, 0.08, 4, 0.8) - 0.05 * smooth((g - 4) / 6); o.shrug = 0.02; o.lean = -0.04 * smooth(g / 6); } return o;
  }
  if (id === 15) { const Tn = TASTES.map((q) => q[0]), i = Tn.filter((q) => f >= q - 2).length - 1, g = i < 0 ? 9 : f - Tn[i], n = i + 1; o.look = [i < 0 ? 0.6 : T(g, [[-2, 0.4], [1, 0.3], [6, 0.9], [9, 0.6]]), -0.5]; o.turn = i < 0 ? 0.25 : T(g, [[-2, 0.1], [2, 0.1], [7, 0.34], [10, 0.22]]); o.pitch = -0.2; lids(o, i < 0 ? 0.6 : 0); o.eyeK = i < 0 ? 0 : 0.3 + 0.2 * n; o.pupil = 1 + 0.06 * n; o.brow = i < 0 ? 0 : 6 + 2.5 * n; o.mouth = i < 0 ? "frown" : i < 1 ? "o" : "grin"; o.mk = 0.75 + 0.06 * n; o.blush = 0.8 + 0.2 * n; o.tilt = 0.06 * Math.sin(g * 0.4) * (i % 2 ? 1 : -1); o.lean = 0.03 * (i % 2 ? 1 : -1); arms(o, 0.012 * n, 0.012 * n); return o; }
  // the button!
  const R = BEAT.reset, up = win(f, 580, R, 3, 1); o.look = [0.75, f < R ? T(f, [[577, 0.4], [582, -0.9], [R, 0.3]]) : T(f, [[R, 0.4], [606, 0.4], [611, 0.03]])]; if (f > 610) o.look[0] = 0; o.turn = T(f, [[577, 0.3], [R, 0.32], [606, 0.25], [612, 0]]); o.pitch = -0.35 * up; o.eyeK = f < R ? 0.4 + 0.3 * up : T(f, [[R, 1.1], [606, 0.7], [614, 0.4]]); o.brow = f < R ? 9 : 14; o.mouth = f < R ? "o" : f < R + 6 ? "o" : "grin"; o.mk = 1; o.blush = 1.3; o.fly = f >= R && f < R + 8 ? 0.8 : 0; if (f > 612) o.happy = 1; o.tilt = T(f, [[R + 8, 0], [606, 0.08], [614, -0.09]]); arms(o, 0.05 * win(f, R - 1, 604, 1, 6), 0.05 * win(f, R - 1, 604, 1, 6)); return o;
};
const partAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p, { costume: w === "lady" || w === "gent" ? "dine" : "lab" }), sd = w === "lady" ? 1 : -1;
  if (w === "lady" || w === "gent") { const g = f - (w === "lady" ? 103 : 105), z = smooth(g / 3), e = smooth((f - 114) / 5); o.turn = sd * 0.42 * z; o.look = [sd * 0.75 * z, T(f, [[104, 0], [110, -0.6], [120, -0.9]])]; o.pitch = -0.35 * e; o.eyeK = 0.5 * z + 0.6 * e; o.brow = 14 * z; o.mouth = z > 0.3 ? "o" : "flat"; o.mk = 0.6 + 0.4 * e; o.lean = -sd * 0.05 * z; o.blush = 1; o.shrug = 0.03 * z; o.tilt = -sd * 0.05 * e; return o; }
  if (w === "r0" && f < 402) { o.look = [T(f, [[368, 0], [378, 0], [382, 0.8], [393, 0.8], [396, 0]]), 0.03]; o.turn = T(f, [[368, 0], [378, 0], [384, 0.34], [393, 0.34], [398, 0]]); o.mouth = "smile"; o.mk = 0.9; o.brow = T(f, [[368, 4], [380, 9]]); o.tilt = T(f, [[368, 0.04], [384, -0.06], [398, 0.03]]); o.lean = 0.03 * smooth((f - 378) / 6); o.sq = ring(f, 372, 0.03, 4, 0.8); return o; }
  if (w === "r1") { o.look = [T(f, [[368, -0.7], [376, -0.7], [380, 0]]), 0.03]; o.turn = T(f, [[368, -0.3], [376, -0.3], [382, 0]]); o.mouth = f < 384 ? "half" : "grin"; o.mk = 0.9; o.brow = 7; o.bR = 8 * win(f, 370, 383, 3, 3); o.tilt = T(f, [[368, -0.04], [386, 0.07]]); o.blush = 1; return o; }
  if (w === "t0") { const n = PIES.filter((q) => f >= q).length; lids(o, 0.14 * n); o.look = [0, 0.8]; o.pitch = 0.3; o.brow = 7 - 2 * n; o.worry = 2.2 * n; o.mouth = n < 2 ? "smile" : n < 3 ? "flat" : "frown"; o.mk = 0.8; o.sq = -0.012 * n + (n ? ring(f, PIES[n - 1], 0.03, 2, 1.1) : 0); o.tilt = 0.03 * n; return o; }
  if (w === "t1") { const n = DISHES.filter((q) => f >= q - 1).length, X0 = [-0.54, -0.18, 0.18, 0.54][Math.max(0, n - 1)]; o.eyeK = 0.15 + 0.26 * n; o.pupil = 1 + 0.06 * n; o.wet = n > 3 ? 1 : 0; o.look = [f > 453 ? T(f, [[453, 0.7], [458, 0]]) : 1.3 * X0, f > 453 ? T(f, [[453, 0.7], [458, 0]]) : 0.8]; o.turn = f > 453 ? 0 : 0.5 * X0; o.pitch = f > 453 ? 0 : 0.25; o.brow = 5 + 2.2 * n; o.mouth = n < 2 ? "smile" : "grin"; o.mk = 0.6 + 0.1 * n; o.blush = 0.8 + 0.25 * n; o.sq = n ? ring(f, DISHES[n - 1], 0.04, 3, 1) : 0; o.tilt = 0.07 * Math.sin((f - 420) * 0.3); o.lean = 0.03 * Math.sin((f - 420) * 0.3 - 0.5); arms(o, 0.01 * n, 0.012 * n); return o; }
  // r0 at the bars
  { const B = BEAT.barB, z = smooth((f - B + 4) / 4); o.look = [0.8, T(f, [[467, 0.4], [480, -0.1], [B, -0.9], [512, -0.9], [517, 0]])]; if (f > 512) o.look[0] = T(f, [[512, 0.8], [517, 0]]); o.turn = T(f, [[467, 0.3], [512, 0.36], [519, 0]]); o.pitch = T(f, [[480, 0], [B, -0.35], [512, -0.35], [518, 0]]); o.eyeK = 0.2 + 0.7 * z * (1 - 0.5 * smooth((f - 512) / 6)); o.brow = 5 + 9 * z; o.mouth = f < 480 ? "smile" : f < 512 ? "o" : "grin"; o.mk = 0.9; o.lean = -0.015 * z * (1 - smooth((f - 510) / 6)); o.shrug = 0.03 * z; o.tilt = T(f, [[467, 0.04], [B, -0.06], [518, 0.06]]); return o; }
};
/** ordinary blinks (hook = hook clock) */
const BL: Partial<Record<Who, number[]>> = { bean: [19, 34, 63, 148, 186, 195, 220, 233, 631, 672, 682, 703, 720, 744, 764, 779], mini: [574, 600], r0: [374, 391, 473, 523], r1: [388, 397], t0: [405], t1: [428, 456], lady: [126], gent: [122] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000; if (who === "badger") return OFF; const o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : partAct(who, f); if (!o.on) return o;
  const g = clockOf(f), hk = hookSide(f);
  for (const h of HOPS) if (h.w === who && (hk ? h.f < 39 : h.f >= 39)) { const [a, b] = hk ? [C0, 39] : cutAt(h.f + h.n); if (g < a || g >= b) continue; const q = hopA(g, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { if (hk !== p < 39) continue; const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += 0.006 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.205, 0.056], TELL_SCR: [number, number, number] = [0.5, 0.8, 0.056];
export const BUB_WIN: [number, number] = [749, 803], TELL_WIN: [number, number] = [778, 803];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 2, BEAT.labelsOff, 4), bob: f > 785 && f < 803 ? Math.abs(Math.sin(((f - 785) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };
/** the big labels of the middle [text, from, settled, hold until, x, y (centre, share of the frame), cap height share, fill] */
export const LABELS: { s: string; f0: number; key: number; hold: number; x: number; y: number; cap: number; fill: string; edge: string }[] = [
  { s: "BORED!", f0: BEAT.bored - 3, key: BEAT.bored + 1, hold: 368, x: 0.5, y: 0.2, cap: 0.075, fill: "#ffffff", edge: "#7a2fd0" },
  { s: "+60%", f0: BEAT.sixty + 3, key: BEAT.barB + 1, hold: 531, x: 0.335, y: 0.215, cap: 0.074, fill: "#ffffff", edge: "#e0245e" },
];

// ---------------- palette ----------------
export const DS_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  emerald: "#0f7a5c", emeraldDk: "#0a4f48", emeraldHi: "#1fa074", gold: "#ffdc4a", goldDk: "#f2a42c", cloth: "#d81e55", clothDk: "#97103f", cloth2: "#12b8c8", cloth2Dk: "#0a7f9c",
  tiers: ["#ff4f8a", "#ff8a2e", "#ffd23c", "#5ad86a", "#38c0f0", "#b06cf4"], iced: ["#ffb0cc", "#ffc98a", "#fff0a0", "#c4f7b0", "#b4ecff", "#e0c4ff"],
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
const X = (x: number, z = 0): V3 => [x, 0, z], IN = (x: number, y = 0): V3 => at(INNER, x, y, 0), CT = (x: number): V3 => at(CTRL, x, 0, 0), LX = (i: number, x = 0): V3 => at(LAB, STATION * i + x, 0, 0), AI = (x: number): V3 => at(AISLE, x, 0, 0), OU = (x: number): V3 => at(OUT, x, 0, 0);
const FY = 1.42;   // (the face of a round BEAN stands higher)
/** THE HOOK camera (the hook clock) */
const HOOK_K: CK[] = [FR(C0, X(0.0), 1.18, 0.5, 40, -2, { cy: 1.42, hy: FY }), FR(39, X(0.0), 1.13, 0.5, 40, 1, { cy: 1.4, hy: FY, ease: "push" })];
/** the stomach alone -> the whole house with its two floors: a hard cut */
export const UP = 276;
export const CAMS: Record<number, CK[]> = {
  2: [FR(39, OU(-0.15), 4.9, 0.6, 40, 0, { cy: 1.7, hy: 1.5 }), FR(57, OU(-0.15), 4.6, 0.6, 40, 0, { cy: 1.7, hy: 1.5, ease: "push" })],
  3: [FR(57, X(-0.33), 1.6, 0.45, 40, 0, { cy: 1.5, hy: FY }), FR(88, X(-0.33), 1.57, 0.45, 40, 0, { cy: 1.5, hy: FY, ease: "push" })],
  4: [FR(88, X(0.02), 1.158, 0.47, 40, 0, { cy: 1.4, hy: FY }), FR(101, X(0.04), 1.12, 0.47, 40, 0, { cy: 1.4, hy: FY, ease: "push" })],
  5: [FR(101, AI(0), 2.1, 0.575, 44, 0, { cy: 1.45 }), FR(129, AI(0), 1.95, 0.575, 44, 0, { cy: 1.45, ease: "push" })],
  6: [FR(129, X(0.18), 1.57, 0.45, 40, 0, { cy: 1.45, hy: FY }), FR(162, X(0.16), 1.47, 0.45, 40, 0, { cy: 1.45, hy: FY, ease: "push" })],
  7: [FR(162, X(0.2), 1.57, 0.45, 40, 0, { cy: 1.45, hy: 1.36 }), FR(199, X(0.2), 1.52, 0.45, 40, 0, { cy: 1.45, hy: 1.36, ease: "push" })],
  8: [FR(199, X(0.16), 1.57, 0.43, 40, 0, { cy: 2.0 }), FR(239, X(0.1), 1.48, 0.43, 40, 0, { cy: 2.0, ease: "push" })],
  9: [FR(239, IN(0), 1.2, 0.6, 40, 0, { cy: 0.5, hy: 0 }), FR(UP - 1, IN(0), 1.14, 0.6, 40, 0, { cy: 0.5, hy: 0, ease: "push" }), FR(UP, IN(0), 2.36, 0.745, 40, 0, { cy: 1.6, hy: 0 }), FR(318, IN(0), 2.24, 0.75, 40, 0, { cy: 1.6, hy: 0, ease: "push" })],
  10: [FR(318, IN(0, 0.32), 1.95, 0.53, 40, 0, { cy: 1.95, hy: 1.86 }), FR(368, IN(0, 0.32), 1.85, 0.53, 40, 0, { cy: 1.95, hy: 1.86, ease: "push" })],
  11: [FR(368, LX(0), 1.57, 0.47, 40, -3, { cy: 1.42 }), FR(402, LX(0), 1.52, 0.47, 40, 0, { cy: 1.42, ease: "push" })],
  12: [FR(402, LX(1), 1.57, 0.44, 40, 0, { cy: 1.75 }), FR(420, LX(1), 1.52, 0.44, 40, 0, { cy: 1.75, ease: "push" })],
  13: [FR(420, LX(2), 1.57, 0.44, 40, 0, { cy: 1.75 }), FR(467, LX(2), 1.49, 0.44, 40, 0, { cy: 1.75, ease: "push" })],
  14: [FR(467, LX(3, 0), 1.55, 0.5, 40, 0, { cy: 1.42 }), FR(484, LX(3, 0), 1.55, 0.5, 40, 0, { cy: 1.42, ease: "lin" }), FR(495, LX(3, 0), 1.6, 0.545, 40, 0, { cy: 1.42, ease: "hit" }), FR(531, LX(3, 0), 1.58, 0.545, 40, 0, { cy: 1.42, ease: "lin" })],
  15: [FR(531, CT(0), 1.57, 0.47, 40, 0, { cy: 1.45 }), FR(577, CT(0), 1.52, 0.47, 40, 0, { cy: 1.45, ease: "push" })],
  16: [FR(577, CT(0), 1.57, 0.47, 40, 0, { cy: 1.5 }), FR(625, CT(0), 1.52, 0.47, 40, 0, { cy: 1.5, ease: "push" })],
  17: [FR(625, X(0.0), 1.57, 0.46, 40, 0, { cy: 1.5 }), FR(677, X(0.0), 1.52, 0.46, 40, 0, { cy: 1.5, ease: "push" })],
  18: [FR(677, X(0.08), 1.2, 0.47, 40, 0, { cy: 1.4 }), FR(713, X(0.1), 1.12, 0.47, 40, 0, { cy: 1.4, ease: "push" })],
  19: [FR(713, X(0.03), 1.57, 0.46, 40, 0, { cy: 1.75 }), FR(748, X(0.03), 1.53, 0.46, 40, 0, { cy: 1.75, ease: "push" })],
  20: [FR(748, X(0.03), 1.57, 0.495, 40, 0, { cy: 1.6 }), FR(786, X(0.03), 1.54, 0.495, 40, 0, { cy: 1.6, ease: "push" }), FR(803, X(0.03), 1.68, 0.507, 40, 0, { cy: 1.6, ease: "in" })],
  21: [FR(803, X(-0.33), 1.6, 0.46, 40, 0, { cy: 1.5, hy: FY }), FR(836, X(-0.33), 1.57, 0.46, 40, 0, { cy: 1.5, hy: FY, ease: "push" })],
  22: [FR(836, OU(-0.15), 4.7, 0.6, 40, 0, { cy: 1.7, hy: 1.5 }), FR(845, OU(-0.15), 4.6, 0.6, 40, 0, { cy: 1.7, hy: 1.5, ease: "lin" })],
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
/** the camera without bumps; its roll = the tilt of the carriage (the landscape outside is turned back: it stays level) */
export const camPlain = (id: number, f: number): Cam => ({ ...(hookSide(f) ? camKey(HOOK_K, clockOf(f)) : camKey(CAMS[id], f)), roll: -tiltAt(f) });
export const camAt = (id: number, f0: number): Cam => {
  let c = camPlain(id, f0); const hk = hookSide(f0), f = clockOf(f0), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(hk ? 1 : id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  if (hookSide(f)) return { cInf: 0.0007, focus: [0, HEAD_Y, 0.1] }; const s = SHOTS[id - 1];
  if (s.place === "lab") return { cInf: 0.0006, focus: [200, HEAD_Y, 0.1] }; if (s.place === "inner") return { cInf: 0.0003, focus: [400, HEAD_Y, 0] }; if (s.place === "ctrl") return { cInf: 0.0004, focus: [600, HEAD_Y, 0.2] };
  if (s.place === "out") return { cInf: 0.0001, focus: [800, 2, 0] }; if (s.place === "aisle") return { cInf: 0.0002, focus: [1000, HEAD_Y, 0] }; return { cInf: 0.0007, focus: [0, HEAD_Y, 0.1] };
};
