// "Petvoice" (WHY YOU TALK LIKE THIS TO DOGS). The silly high voice melts even the scariest person in the world. Bean Stories short, timed to words.ts.
// TOTAL 840 frames (28 s); the mix is exactly MIX_SAMPLES = 1344000 samples at 48 kHz.
//
// THE PICTURE IDEA: BEAN is the most FEARED KNIGHT KING there is. One tiny puppy on a cushion ... and he melts; from him a wave of candy colours runs through the whole black castle (story flipAt), and his voice climbs as a stair of coloured squares.
//   RUNNING JOKE: the ancient, enormous DOG on the top step is impressed by nothing.   LAST LAUGH: the enemy's giant knight ... sees the puppy ... and does exactly the same face. The old dog closes his eyes, the storm comes back, somebody stomps in: frame 0.
// ONE TABLE: SHOTS / CUTS / viewsAt, flipAt, crownAt, beastsAt, speakersAt, pictureAt, pressAt, frameAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/petvoice/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): K1 (0) = the throne hall, K2 (3.6) = the gate bay of the same hall, Y (600 / 606) = the sunny courtyard (the desk / the bench), B (400) = the brain.
// THE LOOP: frames below zero are the hook's run-up (his stomps -26, -16, -6 are heard in the last picture: 834).   SAFETY + gates: projects/petvoice-short/PETVOICE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 840;
export const MIX_SAMPLES = 1344000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["WHY YOU TALK", "LIKE THIS", "*TO DOGS*"];
export const HOOK_OUT = 74, HOOK_TOP = 0.122, HOOK_BOTTOM = 0.285, HOOK_SIZE = 104, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [41];
export const CAP_OFF: [number, number] = [0, 74];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, TOTAL + 1, 0.8]];
/** THE LOOP grid: 840 frames = 64 beats = 16 bars of 4/4 at 137.14 BPM; beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (21000, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  stomp1: 4, stomp2: 14, see: 16, melt: WF.this, flipFull: 46, up0: WF.up, crownUp: 90, crownDown: 102, notice: 106, still: WF.ridiculous, helm: 143,
  weird: WF.now, fix: 164, part0: 164, sun: 186, study: WF.in, scientists: WF.scientists, power: 249, spkLand: 211, oldRise: 69, played: WF.played, silly: WF.silly,
  puppies: WF.puppies, earsUp: 306, loved: WF.loved, dogs: WF.but, blast2: 377, care: WF.care, which: WF.which, slide: 474, slideOff: 484,
  why: WF.so, burst: WF.do3, brain: WF.because, picIn: WF.sees, picStop: 558, thinks: WF.and2, q1: 582, q2: 588, q3: 594, press0: 602, baby: WF.baby, pressUp: 613, bonnet: 611,
  notWeird: WF.so2, brows: WF.weird2, parentCut: WF.youre2, frameLand: 687, parent: WF.parent, dogCrown: 700,
  end: WF.has, bubble: WF.happened, tell: WF.tell, thud1: 757, thud2: 765, thud3: 773, labelsOff: 770,
  knight: 776, knightLand: 779, glance: 786, breath: 790, visor: 801, melt2: 803, both: 810, dog: 826, close0: 829, closed: 836, loopStomp: 834, endF: TOTAL,
} as const;

export type Look = "storm" | "pastel" | "gold" | "yard" | "brain" | "dusk";
export type Place = "hall" | "gate" | "yard" | "bench" | "brain";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const SH = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  SH(1, 0, 61, "storm", "hall"),       // THE HOOK: the feared king storms in ... the puppy ... he melts, the castle turns to candy
  SH(2, 61, 96, "pastel", "hall"),     // his voice goes UP: the stair of squares lifts his crown
  SH(3, 96, 121, "pastel", "hall"),    // the crown is back, crooked; he notices that he is not alone
  SH(4, 121, 160, "storm", "hall"),    // RIDICULOUS! dead still: the whole army stares
  SH(5, 160, 203, "storm", "gate"),    // the weird part: the clouds part, low gold
  SH(6, 203, 259, "yard", "yard"),     // the court scientists
  SH(7, 259, 300, "yard", "yard"),     // the speaker plays that silly voice
  SH(8, 300, 371, "yard", "bench"),    // the puppies LOVED it
  SH(9, 371, 411, "yard", "bench"),    // the grown-up dogs
  SH(10, 411, 443, "yard", "bench"),   // they did not care
  SH(11, 443, 487, "yard", "bench"),   // WHICH voice
  SH(12, 487, 528, "gold", "hall"),    // he tries not to
  SH(13, 528, 574, "brain", "brain"),  // the sorting desk: a pet
  SH(14, 574, 600, "brain", "brain"),  // and thinks ...
  SH(15, 600, 634, "brain", "brain"),  // BABY!
  SH(16, 634, 677, "gold", "gate"),    // so you're not being weird
  SH(17, 677, 716, "pastel", "hall"),  // a PARENT: the family portrait
  SH(18, 716, 776, "pastel", "gate"),  // HAPPENED TO YOU? ... thud. thud. thud.
  SH(19, 776, 810, "dusk", "hall"),    // the enemy's giant knight
  SH(20, 810, 826, "pastel", "hall"),  // both armies melt
  SH(21, 826, TOTAL, "pastel", "hall"),// the old dog closes his eyes; the storm comes back
];
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[1, "storm", "pastel", 26, 42], [3, "pastel", "storm", 104, 119], [5, "storm", "gold", 166, 186], [12, "gold", "pastel", 514, 526], [18, "pastel", "dusk", 757, 775], [19, "dusk", "pastel", 804, 810], [21, "pastel", "storm", 829, 838]];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s && f >= 0 ? s.id : 1, clip: "full" }]; };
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
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** true in the hook and on its run-up below frame 0 */
export const hookSide = (f: number) => f < SHOTS[0].b;
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f */
export const cutAt = (f: number, _id?: number): [number, number] => { if (hookSide(f)) return [-60, SHOTS[0].b]; let a = 0, b: number = TOTAL; for (const c of CUTS) { if (c <= f) a = c; else { b = c; break; } } return [a, b]; };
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

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const K1: V3 = [0, 0, 0], K2: V3 = [3.6, 0, 0], BRAIN: V3 = [400, 0, 0], YARD: V3 = [600, 0, 0], BENCH: V3 = [606, 0, 0];
/** THE BALUSTRADE in front of the king: his trousers never show; its top + front are the calm strip under the words */
export const RAIL = { z0: 0.34, z1: 0.94, top: 0.86 };
/** THE WALL LEDGE at the right (x0 .. x1), the puppy's own place on it */
export const LEDGE = { x0: 0.57, x1: 1.75, z0: -0.24, z1: 0.24, top: 0.98 };
export const PUP: V3 = [0.77, 1.05, 0];
/** the tiers of the army: base height, depth, the wall in front (its top + depth) */
export const TIER = [{ y: 0.55, z: -1.7, wt: 1.2, wz: -1.38 }, { y: 0.99, z: -2.35, wt: 1.66, wz: -2.04 }];
const TX0 = [-1.0, -0.58, 0.58, 1.0], TX1 = [-1.14, -0.7, -0.25, 0.25, 0.7, 1.14];
/** THE TOP STEP with the old dog */
export const DAIS: V3 = [0, 2.5, -3.0];
export const DESK = { x0: -1.8, x1: 1.8, z0: 0.34, z1: 1.04, top: 0.77 };
/** the bench: front step, back step */
export const STEP = [{ y: 0.84, z: 0 }, { y: 1.2, z: -0.46 }];

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "pal" | "ada" | "knight" | "s0" | "s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "s7" | "s8" | "s9" | "e0" | "e1" | "e2" | "e3" | "e4" | "e5";
export type Who = Folk;
export const ARMY: Folk[] = ["s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"], ENEMY: Folk[] = ["e0", "e1", "e2", "e3", "e4", "e5"];
export const FOLKS: Folk[] = ["bean", "mini", "pal", "ada", "knight", ...ARMY, ...ENEMY], ALL: Who[] = FOLKS;
export const isSol = (w: Who) => w[0] === "s" || (w[0] === "e" && w.length === 2);
export const SIZE: Record<Who, number> = { bean: 1.15, mini: 1, pal: 1.02, ada: 0.97, knight: 1.5, s0: 0.92, s1: 0.9, s2: 0.93, s3: 0.9, s4: 0.93, s5: 0.9, s6: 0.92, s7: 0.9, s8: 0.93, s9: 0.91, e0: 0.93, e1: 0.92, e2: 0.94, e3: 0.92, e4: 0.94, e5: 0.93 };
/** the enemy's men have taken the upper tier from the moment their knight is here */
export const enemyHere = (id: number) => id >= 19;
export const inShot = (id: number): Who[] => {
  const s = SHOTS[id - 1]; if (s.place === "yard") return id === 6 ? ["pal", "ada"] : []; if (s.place === "bench") return []; if (s.place === "brain") return ["mini"];
  const A: Who[] = enemyHere(id) ? ["s0", "s1", "s2", "s3", ...ENEMY] : [...ARMY]; if (id === 21) return A; if (id === 19) return [...A, "knight"]; if (id === 20) return [...A, "bean", "knight"]; if (id === 18) return [...A, "knight", "bean"]; return [...A, "bean"];
};
/** how far he is into the picture: the stomps of the hook hit at -26, -16, -6, 4, 14 */
export const STOMP = 10, stompU = (f: number) => (((f + 6) % STOMP) + STOMP) % STOMP / STOMP;
const kingIn = (f: number): V3 => { const u = clamp01((f + 26) / 40), e = 1 - Math.pow(1 - u, 1.6); return [-0.3 * (1 - e), 0, -1.0 * (1 - e)]; };
/** the enemy knight far outside the gate: he comes closer with every thud (shot 18) */
const farKnight = (f: number): V3 => { const S = [BEAT.thud1, BEAT.thud2, BEAT.thud3], P: V3[] = [[1.5, 0.75, -13], [1.35, 1.1, -10.4], [1.2, 1.1, -7.9], [1.06, 1.1, -5.9]]; let q = P[0]; S.forEach((s, i) => { q = mix(q, P[i + 1], smooth((f - s + 6) / 6)); }); return at(K2, q[0], q[1], q[2]); };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const S = hookSide(f) ? SHOTS[0] : shotAt(f), id = S.id; if (!inShot(id).includes(w)) return undefined; const O = S.place === "gate" ? K2 : S.place === "hall" ? K1 : S.place === "brain" ? BRAIN : S.place === "yard" ? YARD : BENCH;
  if (w === "bean") return id === 1 ? kingIn(f) : id === 20 ? [-0.55, 0, 0.14] : O;
  if (w === "knight") return id === 18 ? farKnight(f) : id === 20 ? [0.52, 0, -0.06] : [-0.2, 0, -0.5 * (1 - smooth((f - 774) / 6))];
  if (w === "mini") return O; if (w === "pal") return at(O, -0.4, 0, 0); if (w === "ada") return at(O, 0.4, 0, 0);
  const n = +w.slice(1), T = w[0] === "e" ? TIER[1] : TIER[n < 4 ? 0 : 1], x = w[0] === "e" ? TX1[n] : n < 4 ? TX0[n] : TX1[n - 4]; return at(O, id === 21 ? x * 1.36 : x, T.y, T.z);
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.fix, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "pal", f: BEAT.spkLand + 1, h: 0.07, n: 7, an: 0, sq: 0.15 }, { w: "ada", f: BEAT.spkLand + 2, h: 0.07, n: 7, an: 0, sq: 0.15 }, { w: "ada", f: BEAT.scientists, h: 0.05, n: 8, an: 4, sq: 0.13 }, { w: "pal", f: BEAT.scientists + 5, h: 0.05, n: 8, an: 4, sq: 0.13 },
  { w: "mini", f: 551, h: 0.05, n: 8, an: 3, sq: 0.12 }, { w: "mini", f: BEAT.baby + 3, h: 0.12, n: 10, an: 0, sq: 0.18 }, { w: "mini", f: 623, h: 0.05, n: 8, an: 2, sq: 0.12 }, { w: "bean", f: 728, h: 0.04, n: 7, an: 3, sq: 0.1 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: -6, kick: 0.9, id: "stomp", in: [1] }, { f: BEAT.stomp1, kick: 1.0, id: "stomp", in: [1] }, { f: BEAT.stomp2, kick: 1.5, id: "STOMP", in: [1] }, { f: BEAT.melt, kick: 0.5, id: "MELT", in: [1] },
  { f: BEAT.up0, kick: 0.5, id: "UP", in: [2] }, { f: BEAT.crownDown, kick: 0.6, id: "crownland", in: [3] }, { f: BEAT.still, kick: 0, id: "RIDICULOUS", in: [4] }, { f: BEAT.helm, kick: 0, id: "helmclank", in: [4] },
  { f: BEAT.fix + 7, kick: 0.3, id: "dignity", in: [5] }, { f: BEAT.spkLand, kick: 1.2, id: "speakerland", in: [6] }, { f: BEAT.power, kick: 0.3, id: "power", in: [6] }, { f: BEAT.played + 1, kick: 0.8, id: "BLAST", in: [7] }, { f: BEAT.silly, kick: 0.6, id: "BLAST", in: [7] }, { f: 286, kick: 0.5, id: "BLAST", in: [7] },
  { f: BEAT.earsUp, kick: 0.2, id: "earsup", in: [8] }, { f: BEAT.loved, kick: 1.3, id: "LOVED", in: [8] }, { f: BEAT.blast2, kick: 0.9, id: "BLAST", in: [9] }, { f: 398, kick: 0.6, id: "BLASTNORMAL", in: [9] },
  { f: 415, kick: 0.4, id: "BLASTNORMAL", in: [10] }, { f: BEAT.care, kick: 0.6, id: "BLAST", in: [10] }, { f: BEAT.slideOff, kick: 0, id: "squareplop", in: [11] },
  { f: BEAT.burst, kick: 0.9, id: "BURST", in: [12] }, { f: BEAT.picStop, kick: 0.4, id: "picture", in: [13] }, { f: BEAT.q1, kick: 0, id: "tick", in: [14] }, { f: BEAT.q2, kick: 0, id: "tick", in: [14] }, { f: BEAT.q3, kick: 0, id: "tick", in: [14] },
  { f: BEAT.baby, kick: 1.6, id: "BABY", in: [15] }, { f: BEAT.brows, kick: 0, id: "brows", in: [16] }, { f: BEAT.frameLand, kick: 1.1, id: "frame", in: [17] }, { f: BEAT.dogCrown, kick: 0, id: "dogcrown", in: [17] },
  { f: BEAT.bubble, kick: 0.2, id: "happened", in: [18] }, { f: BEAT.thud1, kick: 0.6, id: "thud", in: [18] }, { f: BEAT.thud2, kick: 1.0, id: "thud", in: [18] }, { f: BEAT.thud3, kick: 1.4, id: "THUD", in: [18] },
  { f: BEAT.knightLand, kick: 1.6, id: "THUD", in: [19] }, { f: BEAT.visor, kick: 0.9, id: "VISOR", in: [19] }, { f: BEAT.both, kick: 0.5, id: "BOTH", in: [20] }, { f: BEAT.loopStomp, kick: 0.5, id: "stomp", in: [21] },
];

// ================================================================ THE COLOURS TURN OVER ================================================================
/** THE WAVE: inside radius r (m) round c the castle is candy, outside it is storm (r = 0 all storm, 30 all candy) */
export const flipAt = (f: number): { c: V3; r: number } => {
  const A: V3 = [0.1, 1.35, 0]; if (f < 61) return { c: A, r: f < BEAT.melt + 1 ? 0 : f > 50 ? 30 : 0.3 + 7.4 * Math.pow((f - 25) / 24, 1.5) };
  if (f < 96) return { c: A, r: 30 }; if (f < 121) return { c: [0.3, 1.2, 0], r: f < 104 ? 30 : k1(f, [[104, 6.4], [112, 2.3], [119, 1.0]]) }; if (f < 160) return { c: [0.3, 1.2, 0], r: 1.0 };
  if (f >= 487 && f < 528) return { c: A, r: f < BEAT.burst + 1 ? 0 : 0.3 + 6 * Math.pow((f - 514) / 13, 1.3) };
  if (f >= 677 && f < 716) return { c: A, r: f > 696 ? 30 : 0.4 + 7 * Math.pow((f - 676) / 20, 1.2) };
  if (f >= 716 && f < 776) { const c: V3 = [K2[0], 1.3, 0.1]; return { c, r: f < BEAT.thud1 ? 30 : k1(f, [[BEAT.thud1, 9], [BEAT.thud1 + 4, 4.2], [BEAT.thud2, 4.2], [BEAT.thud2 + 4, 2.0], [BEAT.thud3, 2.0], [BEAT.thud3 + 3, 0.75]]) }; }
  if (f >= 776 && f < 810) return { c: [-0.16, 1.9, 0], r: f < BEAT.melt2 ? 0 : 0.4 + 4.4 * Math.pow((f - BEAT.melt2) / 7, 1.2) };
  if (f >= 810 && f < 826) return { c: [0, 1.6, 0], r: f > 818 ? 30 : 4 + 0.7 * (f - 810) };
  if (f >= 826) return { c: [0, 3.0, -3], r: f < BEAT.close0 ? 30 : f >= 838 ? 0 : k1(f, [[BEAT.close0, 6], [838, 0.2]]) };
  return { c: A, r: 0 };
};
/** how far a point has turned: 0 storm .. 1 candy */
export const flipK = (p: V3, f: number): number => { const w = flipAt(f); return smooth((w.r - Math.hypot(p[0] - w.c[0], (p[1] - w.c[1]) * 0.9, (p[2] - w.c[2]) * 0.8)) / 0.5 + 0.5); };
/** the banners turn over when the wave reaches them */
export const bannerK = (x: number, y: number, z: number, f: number) => flipK([x, y, z], f);
/** the storm clouds in the big windows part 0..1 (the low sun comes in) */
export const partAt = (f: number) => (f < 160 ? 0 : f < 203 ? smooth((f - BEAT.part0) / (BEAT.sun - BEAT.part0)) : f >= 487 && f < 756 ? 1 : 0);

// ================================================================ THE CROWN ================================================================
/** the king's crown: up = m above his head, rot = crooked, sq = its own squash */
export const crownAt = (f: number): { up: number; rot: number; sq: number } => {
  if (f >= 61 && f < 96) { const k = whip(f, BEAT.up0 + 4, 8, 0, 0.1); return { up: 0.72 * Math.max(0, k), rot: 0.09 * Math.sin((f - 82) * 0.9) * smooth((f - 86) / 3), sq: 0 }; }
  if (f >= 96 && f < 121) { const u = clamp01((f - 96) / (BEAT.crownDown - 96)); return { up: 0.68 * (1 - u * u), rot: f < 102 ? -0.2 + 0.36 * u : 0.16 + ring(f, 102, 0.16, 3.4, 0.9), sq: ring(f, 102, -0.16, 2.6, 1) }; }
  if (f >= 121 && f < 160) return { up: 0, rot: 0.16, sq: 0 }; if (f >= 160 && f < 203) { const k = whip(f, BEAT.fix, 6, 0.1, 0.3); return { up: 0.03 * win(f, BEAT.fix, BEAT.fix + 7, 3, 3), rot: 0.16 * (1 - k), sq: 0 }; }
  if (f >= 24 && f < 61) return { up: 0.05 * win(f, 23, 32, 2, 4), rot: 0.07 * Math.sin((f - 24) * 0.5) * smooth((f - 24) / 3), sq: ring(f, 27, -0.1, 3, 0.9) }; if (f >= BEAT.burst && f < 528) return { up: 0.07 * win(f, 513, 521, 2, 4), rot: 0.08 * Math.sin((f - 513) * 0.6), sq: 0 };
  if (f >= 810 && f < 826) return { up: 0.03 * Math.abs(Math.sin((f - 810) * 0.4)), rot: 0.06 * Math.sin((f - 810) * 0.4), sq: 0 }; return { up: 0, rot: 0, sq: 0 };
};

/** THE STAIR of coloured squares under the crown (shot 2): how many steps, the frame step i pops up; restAt = a square comes to rest on this grown-up dog's head */
export const STAIR_N = 6, stairBorn = (i: number) => 71 + 2.2 * i;
export const restAt: Record<"old" | "dogA" | "dogB" | "dogC", number> = { old: 395.5, dogA: 388, dogB: 390.5, dogC: 393 };

// ================================================================ THE ANIMALS ================================================================
export type Beast = "puppy" | "pupB" | "pupC" | "pupD" | "pupE" | "old" | "dogA" | "dogB" | "dogC";
/** st: p = its foot (world), s = height (m); ear -1 .. 1 (0 = flat on the head, 1 = lifted), eyeK 0..1 (they grow), lid 0..1, look, happy 0..1, tilt, sq, hop, turn, hat = the tiny crown (m above; null = none), jig = the jowls wobble */
export type BeastSt = { w: Beast; p: V3; s: number; ear: number; eyeK: number; lid: number; look: [number, number]; happy: number; tilt: number; sq: number; hop: number; turn: number; hat: number | null; jig: number; k: number };
const B0 = (w: Beast, p: V3, s: number, o: Partial<BeastSt> = {}): BeastSt => ({ w, p, s, ear: 0, eyeK: 0.3, lid: 0, look: [0, 0], happy: 0, tilt: 0, sq: 0, hop: 0, turn: 0, hat: null, jig: 0, k: 1, ...o });
const PBL = [38, 70, 112, 150, 180, 495, 522, 690, 712, 795, 820];
/** THE PUPPY on its cushion */
const pupAt = (f: number, id: number): BeastSt => {
  const o = B0("puppy", at(PUP, 0, id === 17 ? 0.22 : 0, 0), 0.31), bl = PBL.reduce((a, q) => Math.max(a, lidEnv(f, q, 1, 1, 1)), 0); o.lid = bl; o.sq = 0.014 * cycSin(f, 1, 0.2); o.look = [-0.75, -0.35]; o.turn = -0.35;
  if (id === 1) { o.ear = -0.2 + 1.0 * win(f, 23, 36, 3, 6); o.tilt = k1(f, [[14, 0], [20, -0.16], [30, -0.16], [36, 0.16], [47, 0.16], [53, -0.08]]); o.hop = 0.05 * Math.abs(Math.sin((f - 40) * 0.3)) * smooth((f - 40) / 4); o.sq += -0.05 * win(f, 2, 8, 2, 4) - 0.06 * win(f, 13, 20, 1, 5); o.eyeK = 0.35 + 0.4 * smooth((f - 24) / 4); return o; }
  if (id === 2) { o.look = [-0.6, k1(f, [[61, -0.3], [82, -0.3], [90, -0.95]])]; o.tilt = 0.14 * Math.sin((f - 61) * 0.3); o.hop = 0.05 * Math.abs(Math.sin((f - 61) * 0.36)); o.ear = 0.3 + 0.7 * smooth((f - 82) / 4); o.eyeK = 0.7; return o; }
  if (id === 3 || id === 4) { o.look = [id === 4 ? k1(f, [[126, -0.7], [130, 0]]) : -0.7, id === 4 ? 0 : -0.2]; o.turn = id === 4 ? k1(f, [[126, -0.35], [130, 0]]) : -0.35; o.tilt = id === 4 ? 0.1 : k1(f, [[106, 0], [112, 0.14]]); o.sq = 0; return o; }
  if (id === 12) { const g = f - 487; o.look = [-0.8, -0.1]; o.eyeK = 0.4 + 0.6 * smooth(g / 20); o.tilt = k1(f, [[492, 0], [498, 0.2], [506, 0.2], [512, -0.18]]); o.ear = 0.3 + 0.7 * win(f, 512, 524, 2, 4); o.hop = 0.05 * Math.abs(Math.sin((f - 513) * 0.4)) * smooth((f - 512) / 2); return o; }
  if (id === 17) { o.look = [0, 0]; o.turn = 0; o.happy = f > 692 ? 1 : 0; o.tilt = -0.1 * smooth((f - 686) / 4); o.sq += ring(f, BEAT.frameLand, -0.08, 3, 0.9); o.ear = 0.4 * win(f, 686, 696, 2, 5); return o; }
  if (id === 19) { o.look = [-0.7, -0.75]; o.turn = -0.3; o.eyeK = 0.8; o.sq += ring(f, BEAT.knightLand, -0.1, 3, 0.8); o.tilt = k1(f, [[787, 0], [794, -0.2]]); o.ear = -0.2 + 1.1 * win(f, 801, 812, 2, 4); o.hop = 0.05 * Math.abs(Math.sin((f - 803) * 0.42)) * smooth((f - 803) / 2); return o; }
  return o;
};
/** the tiny crown that lands on the old dog in the family portrait (m above his head; null = none): he does not notice */
export const dogHat = (f: number): number | null => { if (f < 692 || hookSide(f)) return null; const L = BEAT.dogCrown; if (f < L) { const u = (f - 691) / (L - 691); return 1.5 * (1 - u * u); } return f < 716 ? 0.012 * Math.abs(ring(f, L, 1, 2, 1.1)) : 0; };
/** THE OLD DOG: ancient, enormous, half asleep. He sleeps behind his step under the hook text (nothing of his face behind the words); the silly voice wakes him: he rises, unimpressed */
export const oldUp = (f: number) => (hookSide(f) || f < BEAT.oldRise ? 0 : f < BEAT.oldRise + 9 ? 1.05 * smooth((f - BEAT.oldRise) / 9) : 1 + 0.05 * Math.cos(Math.min(1, (f - BEAT.oldRise - 9) / 6) * Math.PI / 2));
const oldAt = (f: number, id: number): BeastSt => {
  const o = B0("old", DAIS, 0.86, { lid: 0.52, hat: dogHat(f), k: flipK(DAIS, f) }); o.sq = 0.01 * cycSin(f, 0.5, 0.6); o.look = [0, 0.35];
  for (const e of EVENTS) if (e.kick >= 0.5 && e.in.includes(id) && f >= e.f && f < e.f + 14) o.jig += ring(f, e.f, 0.8 * e.kick, 4, 0.9);
  if (id === 1) o.look = [k1(f, [[24, 0], [34, 0.4]]), 0.5]; if (id === 4) { o.lid = 0.55 + 0.45 * lidEnv(f, 136, 3, 2, 4); o.sq = 0; } if (id === 17) o.lid = 0.55 + 0.45 * lidEnv(f, 708, 2, 2, 3);
  if (f < 96 || hookSide(f)) { const u = oldUp(f); o.p = at(DAIS, 0, -0.72 * (1 - u), 0); if (f < 84) o.lid = 1 - 0.48 * smooth((f - 77) / 6); }
  if (id === 19) o.look = [0, 0.7]; if (id === 21) { o.look = [0, k1(f, [[826, 0.5], [830, 0]])]; o.lid = k1(f, [[826, 0.5], [BEAT.close0, 0.5], [BEAT.closed, 1]]); o.sq += -0.03 * smooth((f - 829) / 8); }
  return o;
};
/** THE BENCH: five puppies / three grown-up dogs + the old one */
const PB: [Beast, number, 0 | 1, number][] = [["puppy", 0, 0, 0.42], ["pupB", -0.44, 0, 0.4], ["pupC", 0.44, 0, 0.41], ["pupD", -0.23, 1, 0.38], ["pupE", 0.24, 1, 0.39]], DB: [Beast, number, 0 | 1, number][] = [["old", 0, 1, 0.8], ["dogA", -0.6, 0, 0.44], ["dogB", 0.02, 0, 0.36], ["dogC", 0.6, 0, 0.47]];
export const beastsAt = (id: number, f: number): BeastSt[] => {
  const s = SHOTS[id - 1]; if (s.place === "hall") return id === 21 ? [oldAt(f, id)] : id === 20 ? [oldAt(f, id)] : [oldAt(f, id), pupAt(f, id)]; if (s.place !== "bench") return [];
  if (id === 8) return PB.map(([w, x, r, z], i) => {
    const T = STEP[r], o = B0(w, at(BENCH, x, T.y + 0.035, T.z), z), h = (q: number) => hash2(i + 2, q), E = BEAT.earsUp + 3 * h(1), L = BEAT.loved, g = f - L, e = whip(f, E, 5, 0.1, 0.25), sl = 1 - smooth((f - E) / 3);
    o.lid = Math.max(0.42 * sl * (h(2) > 0.3 ? 1 : 0.3), lidEnv(f, 322 + 3 * i, 1, 1, 1)); o.look = [(h(3) - 0.5) * 0.8 * sl, -0.6 * (1 - sl) * (1 - smooth(g / 3))]; o.ear = -0.15 * sl + 0.9 * e * (g < 0 ? 0.75 : 0.6 + 0.5 * Math.sin(g * 0.8 + i * 1.3)); o.eyeK = 0.15 + 0.85 * smooth((f - E - 1) / 4); o.tilt = (i % 2 ? 1 : -1) * 0.16 * (win(f, 312 + 2 * i, 334, 4, 4) + 0.9 * smooth(g / 3) * Math.sin(g * 0.45 + i)); o.happy = g > 1 ? 1 : 0;
    o.sq = 0.012 * cycSin(f, 1, h(4)); if (g < 0) { const q = hopA(f, Math.round(E), 0.07, 7, 2, 0.14), q2 = hopA(f, 326 + i, 0.05, 6, 2, 0.1); o.hop = q.y + q2.y; o.sq += q.sq + q2.sq - 0.12 * smooth((f - 339) / 4); } else { const P = 8 + (i % 3) * 0.8, u = ((g + 0.3 * i) % P) / P; o.hop = (0.12 + 0.06 * h(5)) * 4 * u * (1 - u); o.sq += 0.13 * Math.cos(u * 2 * Math.PI + Math.PI) + 0.04; }
    return o;
  });
  return DB.filter((q) => id !== 11 || q[0] === "old" || q[0] === "dogB").map(([w, x, r, z]) => { const i = ["old", "dogA", "dogB", "dogC"].indexOf(w); const T = STEP[r], o = B0(w, at(BENCH, x, T.y + (w === "old" ? 0 : 0.03), T.z - (w === "old" ? 0.1 : 0)), z); o.lid = [0.52, 0.34, 0.42, 0.4][i]; o.look = [0, 0.05]; if (id !== 11) { o.sq = 0.006 * cycSin(f, 0.5, i * 0.3); o.look = [k1(f, id === 9 ? [[371, 0], [410, 0]] : [[411, 0], [414, -0.55], [421, -0.55], [426, 0.55], [434, 0.55], [438, 0]]), 0.05]; } if (w === "old") o.lid = Math.max(o.lid, lidEnv(f, 434, 3, 2, 3)); else o.lid = Math.max(o.lid, lidEnv(f, 384 + 9 * i, 1, 1, 1)); return o; });
};

// ================================================================ THE SPEAKERS ================================================================
/** THE GIANT SQUARE SPEAKERS: silly = the king's goo-goo face on it, else his stern one; p = the middle of its box, s = its size (1 = 1.3 m wide); k = how loud right now 0..1 */
export type Spk = { p: V3; s: number; silly: boolean; k: number; on: number };
export const BLASTS: { f: number; silly: boolean; n: number; id: number }[] = [
  { f: 259, silly: true, n: 14, id: 7 }, { f: 274, silly: true, n: 13, id: 7 }, { f: 286, silly: true, n: 14, id: 7 }, { f: 300, silly: true, n: 20, id: 8 }, { f: 322, silly: true, n: 16, id: 8 }, { f: 343, silly: true, n: 28, id: 8 },
  { f: BEAT.blast2, silly: true, n: 18, id: 9 }, { f: 398, silly: false, n: 13, id: 9 }, { f: 414, silly: false, n: 10, id: 10 }, { f: 425, silly: true, n: 16, id: 10 }, { f: 447, silly: false, n: 11, id: 11 }, { f: 460, silly: true, n: 12, id: 11 },
];
/** shot 6: THE GIANT SPEAKER drops onto its block (lands at BEAT.spkLand, two small bounces) */
export const spkDrop = (f: number) => { const L = BEAT.spkLand; if (f < L) { const u = clamp01((f - 201) / (L - 201)); return 2.5 * (1 - u * u); } const a = (f - L) / 6, b = (f - L - 6) / 4; return a < 1 ? 0.5 * a * (1 - a) : b < 1 ? 0.14 * b * (1 - b) : 0; };
const loud = (f: number, id: number, silly: boolean) => BLASTS.reduce((a, b) => (b.id === id && b.silly === silly ? Math.max(a, win(f, b.f - 1, b.f + b.n, 2, 5)) : a), 0);
export const speakersAt = (id: number, f: number): Spk[] => {
  if (id === 6 || id === 7) return [{ p: at(YARD, 0, 2.3 + (id === 6 ? spkDrop(f) : 0), -1.1), s: 1, silly: true, k: id === 6 ? 0.25 * win(f, BEAT.power, 259, 2, 3) : loud(f, 7, true), on: id === 6 ? smooth((f - BEAT.power + 1) / 2) : 1 }];
  if (id === 8) return [{ p: at(BENCH, 0, 2.2, -1.3), s: 0.74, silly: true, k: loud(f, 8, true), on: 1 }];
  if (id >= 9 && id <= 11) return [{ p: at(BENCH, -0.6, 2.74, -1.3), s: 0.7, silly: false, k: loud(f, id, false), on: 1 }, { p: at(BENCH, 0.6, 2.74, -1.3), s: 0.7, silly: true, k: loud(f, id, true), on: 1 }]; return [];
};

// ================================================================ THE BRAIN ================================================================
/** the picture on its rail: x (m from the middle), its swing; bonnet 0..1; the press: y = m above the picture; the label */
export const PIC = { y: 2.3, z: -0.5, s: 0.8 };
export const pictureAt = (f: number) => { const u = clamp01((f - BEAT.picIn) / (BEAT.picStop - BEAT.picIn)); return { x: f < 574 ? 1.9 * (1 - (1 - Math.pow(1 - u, 2.2))) : 0, rot: f < 574 ? 0.16 * smooth((f - 549) / 3) * (1 - smooth((f - 556) / 3)) + ring(f, BEAT.picStop, -0.14, 5, 0.6) : f < BEAT.baby ? 0 : ring(f, BEAT.baby, 0.03, 4, 0.9), sq: ring(f, BEAT.baby, -0.1, 3, 0.9), bonnet: whip(f, BEAT.bonnet - 2, 7, 0, 0.22) }; };
export const pressAt = (f: number) => (f < BEAT.press0 ? 1 : f < BEAT.baby ? k1(f, [[BEAT.press0, 1], [605, 1.12], [605.5, 1.1]]) * (f < 605 ? 1 : 1 - Math.pow((f - 605) / 3, 2)) : f < BEAT.pressUp ? 0 : k1(f, [[BEAT.pressUp, 0], [BEAT.pressUp + 9, 1]]));
export const labelAt = (f: number) => (f < BEAT.baby - 1 || f >= 634 ? 0 : k1(f, [[607, 0.4], [609, 1.16], [612, 0.95], [615, 1]]));
/** three square question lamps */
export const lampAt = (i: number, f: number) => (f < 574 || f >= 634 ? 0 : f < BEAT.baby ? whip(f, [BEAT.q1, BEAT.q2, BEAT.q3][i] - 1, 4, 0, 0.3) : 1);
/** THE GOLDEN FRAME of the family portrait: it closes in from outside the picture (scale k about its middle), so no bar ever crosses a face; m above its place while it settles */
export const frameAt = (f: number): { on: boolean; y: number; rot: number; k: number } => { if (f < 677 || f >= 716) return { on: false, y: 9, rot: 0, k: 1 }; const L = BEAT.frameLand, u = clamp01((f - 677) / (L - 677)); return { on: true, y: f < L ? 0 : Math.abs(ring(f, L, 0.03, 2.4, 1.1)), rot: f < L ? 0.04 * (1 - u) : ring(f, L, 0.012, 3, 1), k: f < L ? 1 + 1.5 * (1 - Math.pow(u, 1.6)) : 1 - 0.02 * Math.abs(ring(f, L, 1, 2.4, 1.1)) }; };

/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook" | "goo";
export type Costume = "day";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m); worry (px); eyeK 0..1 (the eyes GROW), pupil;
 *  mad 0..1 = the feared stare; goo 0..1 = MELTED (huge wet eyes, soft cheeks); hs = the head swells (1 = normal); visor 0 shut .. 1 open; hatY = a helmet slides down; duck (m) = down behind the wall; k = candy colours 0..1 */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; costume: Costume; mad: number; goo: number; hs: number; visor: number; hatY: number; k: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, costume: "day", mad: 0, goo: 0, hs: 1, visor: 0, hatY: 0, k: 0, ...o });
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
/** THE GOO-GOO FACE, d frames after the melt (< 0 = not yet): the same for the king and for his enemy. dir = the side the puppy sits on; talk = he babbles */
export const gooFace = (o: Pose, d: number, dir: number, talk = true) => {
  if (d < 0) return; const e = whip(d, -0.6, 5, 0, 0.28), g = smooth(d / 4), w = Math.sin(d * 0.36), b = Math.sin(d * 0.72);
  o.goo = Math.max(0, Math.min(1.15, e)); o.mad = 0; o.hs = 1 + 0.13 * e; o.brow = 6 + 11 * g; o.worry = 13 * g; o.bL = o.bR = 0; o.blush = 0.8 + 0.8 * g; o.cheek = 0.55 * g; o.lidL = o.lidR = 0; o.pupil = 1; o.eyeK = g;
  o.mouth = talk && Math.floor(d / 4) % 2 ? "o" : "goo"; o.mk = talk ? 0.75 : 1; o.look = [dir * 0.62 * g, 0.42 * g]; o.turn = dir * 0.26 * g; o.tilt = dir * (0.1 + 0.1 * w) * g; o.lean = dir * (0.05 + 0.035 * w) * g; o.bend = dir * 0.05 * Math.sin(d * 0.36 - 0.6) * g;
  o.sq += ring(d, 0, -0.17, 3.6, 0.7) + 0.028 * b * smooth((d - 6) / 4); o.shrug = 0.035 * g + 0.014 * b; o.pitch = 0.2 * g; arms(o, 0.04 * g, 0.05 * g + 0.02 * b); o.happy = 0;
};
const king = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = hookSide(f) ? 1 : shotAt(f).id; o.k = 0;
  if (id === 1) {
    const u = stompU(f), odd = Math.floor((f + 6) / STOMP) % 2 ? 1 : -1; o.mad = 1; o.brow = -13; o.mouth = "frown"; o.mk = 0.9; o.blush = 0.1; o.wide = 0.95; o.look = [0, 0.12]; o.pitch = 0.15;
    if (f < BEAT.stomp2) { const h = Math.sin(Math.PI * u); o.hop = 0.1 * h; o.lean = 0.085 * odd * Math.cos(Math.PI * u) * -1; o.sq = -0.1 * Math.exp(-u * 7) + 0.045 * h - 0.05 * smooth((u - 0.85) / 0.15); o.tilt = -0.5 * o.lean; o.bend = 0.05 * odd; arms(o, 0.04 + 0.03 * h, 0.05 * h); o.shrug = 0.02; return o; }
    const g = f - BEAT.stomp2; o.sq = ring(f, BEAT.stomp2, -0.13, 3, 0.8) + 0.07 * win(f, 19, 25, 2, 1); o.shrug = 0.05 * win(f, 18, 25, 3, 1); arms(o, 0.06 * Math.exp(-g / 4), 0);
    const s = smooth((f - BEAT.see) / 2); o.look = [0.92 * s, 0.12 + 0.5 * s]; o.turn = 0.16 * smooth((f - 17) / 3); o.mad = 1 - smooth((f - 19) / 3); o.brow = T(f, [[17, -13], [21, 13]]); o.bR = 9 * win(f, 16, 22, 1, 2); o.eyeK = 0.6 * smooth((f - 19) / 2); o.pupil = 1 - 0.45 * win(f, 18, 25, 2, 1); o.mouth = f < 19 ? "frown" : "wobble"; o.mk = 0.8;
    gooFace(o, f - BEAT.melt, 1); return o;
  }
  if (id === 2) { gooFace(o, 30 + f - 61, 1); const U = BEAT.up0, c = win(f, U - 6, U + 1, 4, 1), z = smooth((f - U) / 3); o.sq += -0.12 * c + 0.13 * z * (1 - smooth((f - U - 8) / 8)) + ring(f, U + 3, 0.04, 4, 0.9); o.neck = 0.05 * z; o.look = [T(f, [[U, 0.62], [U + 4, 0.35], [U + 9, 0.1]]), T(f, [[U, 0.42], [U + 5, -0.5], [U + 9, -0.9]])]; o.pitch = T(f, [[U, 0.2], [U + 5, -0.5]]); o.tilt *= 1 - z; o.lean *= 1 - 0.8 * z; if (f >= U) { o.mouth = "o"; o.mk = 1; o.happy = 0; } o.shrug += 0.03 * z; return o; }
  if (id === 3) {
    gooFace(o, 60 + f - 96, 1); const n = smooth((f - BEAT.notice) / 5); o.sq = ring(f, BEAT.crownDown, -0.12, 3, 0.85); o.goo = 1 - 0.3 * n; o.hs = 1.13 - 0.05 * n; o.lean = T(f, [[96, 0.07], [106, 0.07], [112, 0]]); o.tilt = T(f, [[96, 0.16], [108, 0.16], [114, 0.03]]); o.mouth = f < BEAT.notice ? "goo" : "flat"; o.mk = 0.8;
    o.look = [T(f, [[104, 0.62], [108, -0.85], [112, -0.85], [115, 0.85], [118, 0.85], [120, 0]]), T(f, [[102, 0.42], [108, -0.15], [118, -0.15], [120, 0]])]; o.turn = 0.2 * o.look[0]; o.shrug = 0.03 + 0.05 * n; o.worry = 13 - 3 * n; return o;
  }
  if (id === 4) { o.goo = 0.7; o.hs = 1.08; o.eyeK = 1; o.brow = 15; o.worry = 10; o.cheek = 0.4; o.blush = 1.6; o.shrug = 0.08; o.mouth = "flat"; o.mk = 0.7; o.tilt = 0.03; o.look = [T(f, [[128, 0], [130, -0.85], [138, -0.85], [140, 0.85], [149, 0.85], [151, 0]]), T(f, [[128, 0], [130, -0.3], [149, -0.3], [151, 0]])]; return o; }
  if (id === 5) {
    const F0 = BEAT.fix, k = smooth((f - F0) / 4); o.goo = 0.7 * (1 - k); o.hs = 1.08 - 0.08 * k; o.eyeK = 1 - 0.85 * k; o.blush = 1.6 - 0.9 * smooth((f - F0) / 20); o.brow = T(f, [[160, 15], [168, 2], [178, 6], [184, 9]]); o.worry = 10 * (1 - k); o.shrug = 0.08 * (1 - k); o.sq = 0.035 * k; o.mouth = f < 172 ? "flat" : "half"; o.mk = 0.9;
    o.look = [T(f, [[160, -0.6], [164, 0], [171, 0], [174, -0.6], [181, -0.6], [184, 0]]), T(f, [[171, 0], [174, -0.7], [181, -0.7], [184, 0.03]])]; o.turn = T(f, [[171, 0], [175, -0.3], [181, -0.3], [186, 0.05]]); o.bL = 13 * smooth((f - 184) / 4); o.tilt = T(f, [[182, 0], [188, 0.12], [203, 0.1]]); o.lidL = o.lidR = 0.12 * smooth((f - 184) / 4); o.lean = 0.03 * smooth((f - 184) / 6); return o;
  }
  if (id === 12) {
    const B = BEAT.burst, g = clamp01((f - 487) / (B - 487)), q = 0.012 * g * Math.sin(f * 2.1); o.mad = 1 - 0.35 * win(f, 500, 505, 1, 1); o.brow = -12 + 8 * win(f, 500, 512, 1, 3); o.mouth = f < 505 ? "frown" : "purse"; o.mk = 0.9; o.blush = 0.2 + 1.2 * g; o.look = [T(f, [[498, 0], [500, 0.9], [503, 0.9], [505, 0], [507, 0], [508, 0.9]]), T(f, [[498, 0.05], [500, 0.45], [503, 0.45], [505, 0.05], [507, 0.05], [508, 0.45]])]; o.tilt = q; o.lean = 0.5 * q; o.cheek = 0.8 * smooth((f - 503) / 7); o.shrug = 0.07 * g; o.sq = 0.045 * g - 0.09 * win(f, 508, 514, 4, 1); o.eyeK = 0.35 * g; o.turn = 0.1 * o.look[0]; o.hs = 1 + 0.03 * g;
    gooFace(o, f - B, 1); return o;
  }
  if (id === 16) { const s = smooth((f - 640) / 7), r = smooth((f - 666) / 5); o.eyeK = 0.55; o.pupil = 0.85; o.brow = 11; o.worry = 9; o.mouth = "wobble"; o.mk = 0.8; o.blush = 1.4; o.look = [T(f, [[634, 0], [638, -0.85], [645, -0.85], [649, 0.85], [657, 0.85], [661, 0]]), T(f, [[634, 0], [638, -0.35], [657, -0.35], [661, 0]])]; o.turn = 0.26 * o.look[0]; o.shrug = 0.03 + 0.05 * s * (1 - r); o.sq = -0.04 * s * (1 - r) + 0.03 * r; o.neck = -0.02 * s * (1 - r); o.lean = 0.012 * Math.sin(f * 0.3); if (f > 663) { o.mouth = "half"; o.worry = 9 * (1 - r); o.bL = 7 * r; } return o; }
  if (id === 17) { const L = BEAT.frameLand, z = smooth((f - L) / 5); o.happy = f > L + 2 ? 1 : 0; o.eyeK = 0.5 * (1 - z); o.brow = T(f, [[677, 13], [L, 14], [L + 5, 8]]); o.mouth = f < L ? "o" : "grin"; o.mk = f < L ? 0.6 : 1; o.look = [0, T(f, [[677, -0.9], [L - 1, -0.6], [L + 1, 0]])]; o.pitch = T(f, [[677, -0.4], [L, -0.25], [L + 4, -0.1]]); o.sq = 0.045 * z + ring(f, L, -0.1, 3, 0.85) + ring(f, BEAT.parent, 0.05, 4, 0.8); o.shrug = 0.02 * z; o.tilt = T(f, [[L, 0], [L + 6, 0.05]]); o.blush = 1.2; o.k = 0; return o; }
  if (id === 18) {
    const A = BEAT.thud1, q = smooth((f - A) / 3); o.mouth = f < A ? "grin" : f < BEAT.thud3 ? "wobble" : "o"; o.mk = 0.85; o.brow = T(f, [[716, 5], [724, 12], [734, 6], [752, 6], [A, 6], [A + 4, 14]]); o.tilt = T(f, [[716, 0], [725, -0.1], [738, 0.07], [750, 0.05], [A, 0.05], [A + 4, 0]]); o.sq = 0.012 * cycSin(f, 1) + ring(f, A, -0.05, 3, 0.9) + ring(f, BEAT.thud2, -0.08, 3, 0.9) + ring(f, BEAT.thud3, -0.12, 3, 0.9); o.eyeK = 0.12 + 0.75 * q; o.pupil = 1 - 0.25 * q; o.worry = 9 * q; o.shrug = 0.07 * q;
    o.look = [T(f, [[A, 0], [A + 3, -0.8], [BEAT.thud2, -0.8], [BEAT.thud2 + 3, 0.9]]), T(f, [[A, 0.02], [A + 3, -0.2], [BEAT.thud2 + 3, -0.75]])]; o.turn = 0.3 * o.look[0] * q; o.hop = 0.04 * Math.abs(ring(f, BEAT.thud3 + 1, 1, 3, 0.9)); return o;
  }
  if (id === 20) { gooFace(o, 24 + f - 810, 1); const b = (f - 810) * 0.4; o.look = [0, 0.3]; o.turn = 0.08; o.tilt = 0.13 * Math.sin(b); o.lean = 0.05 * Math.sin(b); o.hop = 0.035 * Math.abs(Math.sin(b)); return o; }
  return o;
};
const knight = (f: number): Pose => {
  const p = placeOf("knight", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.mad = 1; o.brow = -12; o.blush = 0.2; o.mouth = "frown"; o.wide = 0.95;
  if (id === 18) { for (const s of [BEAT.thud1, BEAT.thud2, BEAT.thud3]) { o.hop += 0.16 * Math.sin(Math.PI * clamp01((f - s + 6) / 6)); o.sq += ring(f, s, -0.1, 3, 0.9); } o.lean = 0.07 * (f < BEAT.thud1 ? 1 : f < BEAT.thud2 ? -1 : 1) * Math.sin(Math.PI * clamp01((((f - BEAT.thud1 + 6) % 8) + 8) % 8 / 8)); return o; }
  if (id === 20) { gooFace(o, 24 + f - 810, -1); const b = (f - 810) * 0.4; o.visor = 1; o.look = [0, 0.3]; o.turn = -0.08; o.tilt = -0.13 * Math.sin(b); o.lean = -0.05 * Math.sin(b); o.hop = 0.035 * Math.abs(Math.cos(b)); return o; }
  const L = BEAT.knightLand, V = BEAT.visor; o.hop = 0.13 * Math.sin((Math.PI * clamp01((f - L + 7) / 7)) * 1); o.sq = ring(f, L, -0.14, 3.2, 0.8) + 0.012 * Math.sin((f - 782) * 0.5) * win(f, 782, 790, 2, 2); o.lean = f < L ? -0.06 * (1 - smooth((f - 774) / 5)) : ring(f, L, 0.03, 4, 0.7); arms(o, 0.05 * win(f, 775, 786, 1, 5), 0.03 * win(f, 775, 784, 1, 5)); o.shrug = 0.03;
  o.look = [T(f, [[BEAT.glance, 0], [BEAT.glance + 3, 0.9]]), T(f, [[BEAT.glance, 0.05], [BEAT.glance + 3, 0.65]])]; o.turn = T(f, [[BEAT.glance + 1, 0], [BEAT.glance + 5, 0.14]]); o.sq += -0.1 * win(f, V - 5, V + 1, 4, 1) + 0.1 * win(f, V, V + 5, 2, 3); const j = win(f, V - 6, V, 3, 1); o.tilt = 0.022 * j * Math.sin(f * 2.4); o.visor = Math.max(0, whip(f, V - 1, 4, 0, 0.12)); if (f >= V) { o.mad = 0; o.eyeK = 0.8; o.brow = 12; o.mouth = "wobble"; }
  gooFace(o, f - BEAT.melt2, 1); return o;
};
/** MINI at the sorting desk */
const mini = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p); o.blush = 0.9;
  if (f < 574) { const S = BEAT.picIn, c = f - 528; if (f < S - 2) { o.mouth = "smile"; o.look = [T(f, [[528, -0.7], [536, -0.7], [541, 0.7], [548, 0.9]]), T(f, [[528, 0.7], [541, 0.7], [546, -0.4]])]; o.turn = 0.25 * o.look[0]; o.lean = 0.05 * Math.sin(c * 0.5); o.tilt = -0.05 * Math.sin(c * 0.5 - 0.5); o.brow = 5; return o; }
    const z = smooth((f - 561) / 4); o.look = [T(f, [[547, 0.9], [558, 0]]), T(f, [[547, -0.5], [558, -0.9]])]; o.turn = T(f, [[547, 0.25], [558, 0]]); o.pitch = -0.4; o.brow = T(f, [[547, 8], [552, 13], [561, 10], [566, 0]]); o.eyeK = 0.35 * (1 - z); o.lidL = o.lidR = 0.42 * z; o.mouth = z > 0.5 ? "purse" : "o"; o.mk = 0.7; o.tilt = 0.12 * z; o.lean = 0.05 * z; return o; }
  if (f < 600) { const s = f - 574; o.lidL = 0.46; o.lidR = 0.34; o.bL = -4; o.bR = 9; o.look = [T(f, [[574, 0], [581, 0], [584, -0.75], [588, -0.75], [591, 0.75], [595, 0.75], [598, 0]]), T(f, [[574, -0.85], [581, -0.85], [584, -0.3], [595, -0.3], [598, -0.85]])]; o.mouth = "purse"; o.mk = 0.7 + 0.3 * Math.sin(s * 0.5); o.tilt = T(f, [[574, 0.12], [584, 0.12], [591, -0.12], [598, -0.02]]); o.turn = 0.2 * o.look[0]; o.lean = 0.3 * o.tilt; o.cheek = 0.25; return o; }
  const B = BEAT.baby; o.look = [0, T(f, [[600, -0.85], [B + 4, -0.9], [B + 12, 0]])]; o.pitch = -0.35 * (1 - smooth((f - B - 8) / 4)); o.lidL = o.lidR = f < B ? 0.4 * (1 - smooth((f - 602) / 3)) : 0; o.eyeK = f < B ? 0.6 * smooth((f - 602) / 3) : 0.8 * (1 - smooth((f - B - 12) / 4)); o.brow = T(f, [[600, 2], [605, 12], [B + 2, 16], [B + 14, 9]]); o.mouth = f < B ? "wobble" : f < B + 9 ? "o" : "grin"; o.mk = f < B + 9 ? 0.9 : 1; o.shrug = 0.05 * win(f, 603, B + 3, 2, 4); o.happy = f > B + 13 ? 1 : 0; o.tilt = 0.09 * Math.sin((f - 621) * 0.4) * smooth((f - 621) / 3); o.lean = 0.05 * Math.sin((f - 621) * 0.4 - 0.4) * smooth((f - 621) / 3); return o;
};
/** the court scientists */
const sci = (w: "pal" | "ada", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), sd = w === "pal" ? 1 : -1, d = w === "pal" ? 0 : 2; o.blush = 0.9; o.brow = T(f, [[203, 4], [212 + d, 11], [226 + d, 6], [238 + d, 12], [250, 7]]); o.look = [T(f, [[203, 0.5 * sd], [218 + d, 0.5 * sd], [222 + d, 0.8 * sd], [232 + d, 0.8 * sd], [236 + d, 0], [246, 0], [250, 0.55 * sd]]), T(f, [[203, -0.85], [218 + d, -0.85], [222 + d, 0], [246, 0], [250, -0.8]])]; o.turn = 0.32 * o.look[0]; o.pitch = 0.4 * Math.min(0, o.look[1]); o.tilt = T(f, [[203, 0], [220 + d, 0.09 * sd], [234 + d, 0.07 * sd], [240 + d, -0.07 * sd], [259, 0.03 * sd]]);
  o.mouth = f < 219 ? "o" : f < 234 ? "half" : "grin"; o.mk = f < 219 ? 0.4 : 0.9; o.lean = 0.025 * Math.sin(f * 0.2 + d); o.eyeK = 0.3 * (1 - smooth((f - 216) / 4)) + 0.3 * smooth((f - 248) / 3); if (f > 247) o.mouth = "o"; o.sq = 0.01 * cycSin(f, 1, d * 0.2); return o;
};
/** the two armies: they tremble before him, stare at him, duck, melt */
const soldier = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const id = hookSide(f) ? 1 : shotAt(f).id, n = FOLKS.indexOf(w), h = (q: number) => hash2(n + 3, q), o = P0(p), O = shotAt(Math.max(0, f)).place === "gate" ? K2[0] : 0, dir = Math.max(-1, Math.min(1, (O - p[0]) / 0.9)), foe = w[0] === "e", row = foe ? 1 : +w.slice(1) < 4 ? 0 : 1; o.lean = 0.014 * cycSin(f, 0.5, h(1)); o.tilt = 0.03 * cycSin(f, 0.5, h(2)); o.sq = 0.007 * cycSin(f, 1, h(3)); o.k = flipK(p, f); o.blush = 0.5;
  const duck = (d: number) => { o.p[1] -= d; };
  if (id === 1) {                   // fear ... then: what?
    const M = BEAT.melt + 5 + 5 * h(4), z = smooth((f - M) / 3), q = 1 - z; for (const s of [BEAT.stomp1, BEAT.stomp2, -6]) o.hop += 0.035 * Math.max(0, Math.sin(Math.PI * clamp01((f - s) / 7))); o.lean = 0.016 * q * Math.sin(f * 1.5 + n) + 0.03 * dir * z; o.look = [0.75 * dir, 0.35]; o.turn = 0.3 * dir; o.eyeK = 0.55 * q + 0.35 * z; o.pupil = 1 - 0.28 * q; o.brow = 11 - 3 * z; o.worry = 10 * q; o.mouth = q > 0.5 ? "wobble" : f < M + 9 ? "o" : h(5) > 0.5 ? "flat" : "crook"; o.mk = 0.8; o.shrug = 0.05 * q; o.tilt += 0.1 * z * (h(6) - 0.5) * 2; return o;
  }
  if (id === 2) { const z = smooth((f - 84 - 3 * h(4)) / 4); o.look = [0.75 * dir * (1 - 0.4 * z), 0.3 - 1.1 * z]; o.turn = 0.28 * dir; o.pitch = -0.3 * z; o.eyeK = 0.3 + 0.3 * z; o.brow = 6 + 7 * z; o.mouth = z > 0.5 ? "o" : h(5) > 0.5 ? "flat" : "crook"; o.mk = 0.7; return o; }
  if (id === 3 || id === 4 || id === 16) {   // the stare
    o.look = [0.78 * dir, 0.45]; o.turn = 0.3 * dir; o.lidL = o.lidR = 0.3 + 0.14 * h(7); o.eyeK = 0.2; o.brow = 1 + 4 * h(8); o.mouth = h(4) > 0.55 ? "crook" : "flat"; o.mk = 0.7; o.pitch = 0.2; if (h(9) > 0.6) o.bL = 7;
    if (id === 4) { o.lean = o.tilt = o.sq = 0; o.tilt = 0.05 * (h(5) - 0.5); if (w === "s8") o.hatY = whip(f, BEAT.helm - 3, 4, 0, 0.12); }
    if (id === 16) { const z = whip(f, BEAT.brows + 2 * h(6), 5, 0.1, 0.3); o.bL = (h(9) > 0.5 ? 12 : 0) * z; o.bR = (h(9) > 0.5 ? 0 : 12) * z; o.tilt = dir * 0.12 * smooth((f - 640) / 8); o.lean = dir * 0.06 * smooth((f - 638) / 10); } return o;
  }
  if (id === 5) { const z = smooth((f - 168 - 4 * h(4)) / 5); o.look = [0.3 * (h(5) - 0.5), 0.1 - 0.9 * z * (1 - smooth((f - 192) / 4))]; o.eyeK = 0.4 * z; o.brow = 3 + 7 * z; o.mouth = z > 0.5 ? "o" : "flat"; o.mk = 0.5; return o; }
  if (id === 12) { const z = smooth((f - BEAT.burst - 2 - 2 * h(4)) / 3); o.look = [0.75 * dir, 0.35]; o.turn = 0.25 * dir; o.eyeK = 0.2 + 0.3 * z; o.lidL = o.lidR = 0.25 * (1 - z); o.brow = 3 + 8 * z; o.mouth = z > 0.5 ? "o" : "flat"; o.mk = 0.6; return o; }
  if (id === 17) { const z = smooth((f - 686 - 6 * h(4)) / 4); o.happy = z > 0.5 ? 1 : 0; o.mouth = z > 0.5 ? "grin" : "smile"; o.mk = 0.8; o.brow = 8; o.tilt = 0.12 * (h(6) - 0.5) * 2 * z; o.look = [0.6 * dir, 0.3]; o.hop = 0.04 * Math.abs(Math.sin((f - 690) * 0.26 + h(5) * 3)) * z; o.blush = 1.1; return o; }
  if (id === 18) { const A = BEAT.thud1, q = smooth((f - A - 2 * h(4)) / 3), D = BEAT.thud2 + 3 * h(6), dn = smooth((f - D) / 4); o.happy = q < 0.5 && h(5) > 0.4 ? 1 : 0; o.mouth = q < 0.5 ? "smile" : "wobble"; o.mk = 0.7; o.look = [(h(7) > 0.5 ? 0.7 : -0.7) * q, -0.4 * q]; o.turn = 0.35 * (h(7) > 0.5 ? 1 : -1) * q; o.eyeK = 0.7 * q; o.pupil = 1 - 0.25 * q; o.brow = 5 + 8 * q; o.worry = 9 * q; o.lean += 0.014 * q * Math.sin(f * 1.6 + n); duck((row ? 0.3 : 0.27) * dn); return o; }
  // ---- the enemy is here
  const M = BEAT.melt2 + 2 + 3 * h(4);
  if (id === 19 && !foe) { const z = smooth((f - M) / 3); duck(0.27 * (1 - z)); o.eyeK = 0.8; o.pupil = 0.72 + 0.2 * z; o.look = [0.6 * dir, 0.1]; o.turn = 0.2 * dir; o.brow = 12; o.worry = 10 * (1 - z); o.mouth = z > 0.5 ? "o" : "wobble"; o.mk = 0.8; o.lean += 0.013 * (1 - z) * Math.sin(f * 1.7 + n) * (f < 790 ? 1 : 0.2); return o; }
  if (id === 19) { const z = smooth((f - M) / 3); o.mad = 0.8 * (1 - z); o.brow = -9 + 20 * z; o.mouth = z > 0.5 ? "o" : "frown"; o.mk = 0.7; o.eyeK = 0.5 * z; o.look = [0.6 * dir * z, 0.3 * z]; o.sq = 0; o.lean = 0; return o; }
  const g = f - 810 - 5 * h(4), z = smooth(g / 4); if (id >= 20) { const zz = id === 21 ? 1 : z; gooFace(o, id === 21 ? 20 : g, h(5) > 0.5 ? 0.4 : -0.4, false); o.hs = 1 + 0.06 * zz; o.sq = 0.03 * Math.sin(f * 0.4 + n); o.hop = 0.045 * zz * Math.abs(Math.sin(f * 0.3 + h(6) * 3)); o.happy = h(7) > 0.55 && zz > 0.6 ? 1 : 0; if (o.happy) { o.goo = 0; o.mouth = "grin"; } if (z < 0.4 && id === 20) { o.mouth = "o"; o.eyeK = 0.6; o.brow = 10; } } return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [111, 146, 176, 198, 641, 670, 721, 735, 751], pal: [214, 240], ada: [217, 244], mini: [533, 556, 569, 590] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? king(f) : who === "knight" ? knight(f) : who === "mini" ? mini(f) : who === "pal" || who === "ada" ? sci(who, f) : soldier(who, f); if (!o.on) return o;
  if (!hookSide(f)) for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f), q = f >= a && f < b ? hopA(f, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? [33 + 3 * (FOLKS.indexOf(who) % 7), 68 + 4 * (FOLKS.indexOf(who) % 5), 129 + 6 * (FOLKS.indexOf(who) % 4), 176 + 5 * (FOLKS.indexOf(who) % 5), 494 + 3 * (FOLKS.indexOf(who) % 5), 646 + 5 * (FOLKS.indexOf(who) % 4), 727 + 3 * (FOLKS.indexOf(who) % 6)]) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  if (shotAt(Math.max(0, f)).id !== 4) o.sq += 0.006 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.215, 0.058], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [719, 774], TELL_WIN: [number, number] = [750, 774];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 3, BEAT.labelsOff, 4), bob: f > 757 && f < 774 ? Math.abs(Math.sin(((f - 757) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const PV_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  gold: "#ffc23a", goldDk: "#c87a1e", goldHi: "#fff0a0", crimson: "#c01838",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};
/** the colours of the voice */
export const VOICE = ["#ff4f86", "#ff8a3a", "#ffd23c", "#5fd86a", "#2fd0d8", "#5a8cff", "#b06aff", "#ff7ad0"];

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; the king's head = 0.506 m: 1.8 = 28 %, 1.33 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const KY = HEAD_Y * SIZE.bean, NY = HEAD_Y * SIZE.knight, H = (x: number): V3 => at(K1, x, 0, 0), G = (x: number): V3 => at(K2, x, 0, 0), Yd = (x: number, z = 0): V3 => at(YARD, x, 0, z), Bn = (x: number, z = 0): V3 => at(BENCH, x, 0, z), Bx = (x: number): V3 => at(BRAIN, x, 0, 0);
export const CAMS: Record<number, CK[]> = {
  1: [FR(-30, H(0.23), 1.5, 0.565, 40, 0, { hy: KY, cy: 1.42 }), FR(14, H(0.23), 1.47, 0.57, 40, 0, { hy: KY, cy: 1.42, ease: "lin" }), FR(24, H(0.23), 1.47, 0.57, 40, 0, { hy: KY, cy: 1.44, ease: "lin" }), FR(61, H(0.24), 1.44, 0.57, 40, 0, { hy: KY, cy: 1.46, ease: "push" })],
  2: [FR(61, H(0.12), 1.82, 0.55, 40, -4, { hy: KY, cy: 1.5 }), FR(96, H(0.12), 1.76, 0.55, 40, -2, { hy: KY, cy: 1.5, ease: "push" })],
  3: [FR(96, H(0.22), 1.5, 0.485, 40, 5, { hy: KY, cy: 1.5 }), FR(121, H(0.23), 1.44, 0.485, 40, 3, { hy: KY, cy: 1.5, ease: "push" })],
  4: [FR(121, H(0.05), 1.84, 0.545, 40, 0, { hy: KY, cy: 1.5 }), FR(160, H(0.05), 1.78, 0.545, 40, 0, { hy: KY, cy: 1.5, ease: "push" })],
  5: [FR(160, G(0), 1.82, 0.54, 42, -5, { hy: KY, cy: 1.35 }), FR(203, G(0), 1.62, 0.525, 42, -2, { hy: KY, cy: 1.35, ease: "push" })],
  6: [FR(203, Yd(0), 1.68, 0.555, 40, -5, { cy: 1.42 }), FR(259, Yd(0), 1.6, 0.555, 40, 0, { cy: 1.42, ease: "push" })],
  7: [FR(259, Yd(0, -1.1), 1.86, 0.36, 40, 9, { hy: 2.5, cy: 2.0 }), FR(274, Yd(0, -1.1), 1.72, 0.355, 40, 6, { hy: 2.5, cy: 2.0, ease: "push" }), FR(286, Yd(0, -1.1), 1.6, 0.35, 40, 2, { hy: 2.5, cy: 2.0, ease: "push" }), FR(300, Yd(0, -1.1), 1.48, 0.345, 40, 0, { hy: 2.5, cy: 2.0, ease: "push" })],
  8: [FR(300, Bn(0), 1.5, 0.53, 40, -2, { cy: 1.5 }), FR(338, Bn(0), 1.44, 0.53, 40, 0, { cy: 1.5, ease: "push" }), FR(345, Bn(0), 1.58, 0.53, 40, 0, { cy: 1.46, ease: "hit" }), FR(371, Bn(0), 1.54, 0.53, 40, 2, { cy: 1.46, ease: "push" })],
  9: [FR(371, Bn(0), 1.96, 0.55, 40, 4, { hy: 1.5, cy: 1.5 }), FR(411, Bn(0), 1.88, 0.55, 40, 0, { hy: 1.5, cy: 1.5, ease: "push" })],
  10: [FR(411, Bn(0), 1.68, 0.525, 42, 5, { hy: 1.3, cy: 1.02 }), FR(443, Bn(0), 1.62, 0.525, 42, 1, { hy: 1.3, cy: 1.02, ease: "push" })],
  11: [FR(443, Bn(0, -0.46), 1.44, 0.375, 40, 0, { hy: 1.6, cy: 1.6 }), FR(487, Bn(0, -0.46), 1.34, 0.37, 40, 0, { hy: 1.6, cy: 1.6, ease: "push" })],
  12: [FR(487, H(0.22), 1.5, 0.485, 40, -4, { hy: KY, cy: 1.5 }), FR(528, H(0.23), 1.44, 0.485, 40, -2, { hy: KY, cy: 1.5, ease: "push" })],
  13: [FR(528, Bx(0), 1.72, 0.565, 42, 4, { cy: 1.45 }), FR(574, Bx(0), 1.62, 0.56, 42, 1, { cy: 1.45, ease: "push" })],
  14: [FR(574, Bx(0), 1.56, 0.562, 40, -5, { cy: 1.42 }), FR(600, Bx(0), 1.5, 0.562, 40, -3, { cy: 1.42, ease: "push" })],
  15: [FR(600, Bx(0), 1.7, 0.585, 42, 0, { cy: 1.45 }), FR(634, Bx(0), 1.64, 0.585, 42, 0, { cy: 1.45, ease: "push" })],
  16: [FR(634, G(0), 1.72, 0.55, 40, 5, { hy: KY, cy: 1.5 }), FR(677, G(0), 1.6, 0.535, 40, 2, { hy: KY, cy: 1.5, ease: "push" })],
  17: [FR(677, H(0.13), 2.02, 0.57, 40, 0, { hy: KY, cy: 1.5 }), FR(716, H(0.13), 1.95, 0.57, 40, 0, { hy: KY, cy: 1.5, ease: "push" })],
  18: [FR(716, G(0), 1.72, 0.565, 40, -3, { hy: KY, cy: 1.35 }), FR(757, G(0), 1.66, 0.565, 40, -1, { hy: KY, cy: 1.35, ease: "push" }), FR(776, G(0.06), 1.72, 0.565, 40, 0, { hy: KY, cy: 1.35, ease: "push" })],
  19: [FR(776, H(0.1), 2.04, 0.47, 42, 3, { hy: NY, cy: 1.5 }), FR(796, H(0.1), 1.96, 0.47, 42, 1, { hy: NY, cy: 1.5, ease: "push" }), FR(810, H(0.1), 2.0, 0.48, 42, 0, { hy: NY, cy: 1.55, ease: "push" })],
  20: [FR(810, H(0.035), 2.52, 0.5, 42, 0, { hy: 1.72, cy: 1.5 }), FR(826, H(0.035), 2.46, 0.5, 42, 0, { hy: 1.72, cy: 1.5, ease: "push" })],
  21: [FR(826, DAIS, 1.86, 0.47, 38, 0, { hy: 0.44, cy: 0.62 }), FR(840, DAIS, 1.76, 0.47, 38, 0, { hy: 0.44, cy: 0.62, ease: "push" })],
};
const mix3 = mix;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => camKey(CAMS[id], f);
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)), [a, b] = id === 1 ? [-60, 61] : [SHOTS[id - 1].a, SHOTS[id - 1].b]; let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.kick && e.in.includes(id) && d >= 0 && d < 10 && e.f >= a && e.f < b) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = SHOTS[id - 1]; if (id === 21) return { cInf: 0.0008, focus: at(DAIS, 0, 0.4, 0) }; if (id === 7) return { cInf: 0.0008, focus: at(YARD, 0, 2.4, -1) }; if (id === 11) return { cInf: 0.0012, focus: at(BENCH, 0, 1.6, -0.46) }; if (id === 4 || id === 9 || id === 10) return { cInf: 0.0003, focus: at(s.place === "hall" ? K1 : BENCH, 0, 1.4, 0) };
  if (id === 19) return { cInf: 0.0006, focus: [-0.16, NY, 0] }; const p = placeOf("bean", f) ?? (s.place === "brain" ? BRAIN : s.place === "bench" ? BENCH : YARD); return { cInf: s.place === "gate" ? 0.0007 : 0.0006, focus: [p[0], 1.4, 0] };
};
