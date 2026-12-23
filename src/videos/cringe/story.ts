// "Cringe" (WHY YOUR BRAIN REPLAYS CRINGE). The spotlight effect: we think everybody saw it ... they were all busy with themselves. Bean Stories short, timed to words.ts.
// TOTAL 828 frames (27.6 s); the mix is exactly MIX_SAMPLES = 1324800 samples at 48 kHz.
//
// THE PICTURE IDEA: years ago, at a castle garden party, BEAN waved at somebody who was not greeting him at all, slipped ... and went shoulder first through a cake the size of a house. In his MEMORY one hard cheerful pool of
//   light follows only him and the whole world stares. In the TRUTH everybody has a tiny pool of his own and looks at himself.   LAST LAUGH: one did see it. The owl. It has it on film. (Its screen grows ... and IS frame 0.)
// ONE TABLE: SHOTS / CUTS / viewsAt, crashAt, sliceAt, spotsAt, feedAt, rectAt (the picture in the picture), seatsAt, litAt, tileAt, thoughtAt, owlAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/cringe/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): P (0) = the garden party, N (200) = the bedroom, B (400) = the brain, S (600) = the lecture room, R (800) = the row of thoughts.
// THE MEMORY CLOCK: the hook runs on its own clock c (0 .. 53). The same clock is used for the picture in the picture: virtual frame VT + c (c may be negative = the run-up).
// SAFETY + gates: projects/cringe-short/CRINGE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 828;
export const MIX_SAMPLES = 1324800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["WHY YOUR BRAIN", "REPLAYS", "*CRINGE*"];
export const HOOK_OUT = 54, HOOK_TOP = 0.122, HOOK_BOTTOM = 0.285, HOOK_SIZE = 99, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [22];
export const CAP_OFF: [number, number] = [0, 54];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 250, 0.785], [250, 475, 0.8], [475, 534, 0.785], [534, 704, 0.805], [704, TOTAL + 1, 0.785]];
/** THE LOOP grid: 828 frames = 64 beats = 16 bars of 4/4 at 139.13 BPM; beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (20700, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  slip: 8, crash1: WF.embarrassing, sliceOn1: 35, stare: 33, spot: 39, shrink: WF.years, inThought: 66,
  brain: WF.your, rewind: 88, rewound: 99, jump: 93, play: WF.plays, crash2: 114, sliceOn2: 127, bed: WF.right, show: WF.sleep,
  quiet: 188, asleep: 198, peek: 205, weird: WF.now, moon: 216, silver: 232, owlTurn: 234,
  study: WF.in, enter: WF.students, entered: 300, wear: WF.wear, tshirt: WF.tshirt, dream: WF.they, lamps: 368, half: WF.half, noticed: WF.noticed,
  real: WF.but, clack1: 438, clack2: 445, clack3: 452, quarter: WF.quarter, phew: 475,
  hair: WF.everyone, nose: WF.probably, shoes: WF.busy, crowd: WF.worrying, themselves: WF.themselves,
  recap: WF.so, shame: WF.forget, truth: WF.most, crash3: 646, truth2: 657, hatHit: 668, saw: WF.saw, glance: 691, sliceOff: 693, sliceGone: 702,
  end: WF.has, bubble: WF.happened, tell: WF.tell, labelsOff: 773, laugh: 778, screenDrop: 781, screenLand: 787, flat: 799, back: 802, runUp: 810, grow: 812, endF: TOTAL,
} as const;

export type Look = "gold" | "stare" | "truth" | "night" | "silver" | "brain" | "show" | "study" | "dream" | "pop";
export type Place = "party" | "bed" | "brain" | "study" | "row";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 54, look: "gold", place: "party", light: "golden" },       // THE HOOK: he greets, slips, SMASH
  { id: 2, a: 54, b: 86, look: "night", place: "bed", light: "golden" },       // years ago: the picture shrinks into a thought; he lies awake
  { id: 3, a: 86, b: 110, look: "brain", place: "brain", light: "golden" },    // the night shift rewinds the tape and PLAYS it
  { id: 4, a: 110, b: 134, look: "gold", place: "party", light: "golden" },    // AGAIN!
  { id: 5, a: 134, b: 164, look: "night", place: "bed", light: "golden" },     // right when you try to
  { id: 6, a: 164, b: 188, look: "show", place: "brain", light: "golden" },    // SLEEP! ... BEST OF CRINGE
  { id: 7, a: 188, b: 250, look: "night", place: "bed", light: "golden" },     // the silent beat; the weird part: the moon comes out
  { id: 8, a: 250, b: 362, look: "study", place: "study", light: "golden" },   // THE T-SHIRT
  { id: 9, a: 362, b: 429, look: "dream", place: "study", light: "golden" },   // they thought HALF
  { id: 10, a: 429, b: 475, look: "study", place: "study", light: "golden" },  // only a QUARTER
  { id: 11, a: 475, b: 534, look: "pop", place: "row", light: "golden" },      // my hair? my nose? my shoes?
  { id: 12, a: 534, b: 582, look: "study", place: "study", light: "golden" },  // THEMSELVES
  { id: 13, a: 582, b: 637, look: "stare", place: "party", light: "golden" },  // the moment you can't forget
  { id: 14, a: 637, b: 704, look: "truth", place: "party", light: "golden" },  // nobody SAW it
  { id: 15, a: 704, b: TOTAL, look: "silver", place: "bed", light: "golden" }, // HAPPENED TO YOU? -> the owl has it on film
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[1, "gold", "stare", 37, 42], [4, "gold", "stare", 119, 126], [7, "night", "silver", BEAT.moon + 2, BEAT.silver]];
/** every hard change of picture */
export const CUTS = [54, 86, 110, 134, 164, 188, 213, 250, 302, 362, 429, 475, 499, 516, 534, 582, 637, 657, 677, 704, 778];
export type View = { id: number; clip: "full" };
/** THE MEMORY CLOCK as virtual frames */
export const VT = 1000;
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
/** true on the memory clock (shot 1, or the virtual frames of the picture in the picture) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= VT - 100;
export const clockOf = (f: number) => (f >= VT - 100 ? f - VT : f);
export const loopF = (f0: number) => { const f = clockOf(f0); return ((f % TOTAL) + TOTAL) % TOTAL; };
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f */
export const cutAt = (f: number, _id?: number): [number, number] => { if (f >= VT - 100) return [VT - 60, VT + 90]; let a = 0, b: number = TOTAL; for (const c of CUTS) { if (c <= f) a = c; else { b = c; break; } } return [a, b]; };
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
/** a ballistic hop from A (frame f0) to B (f1), h = the extra height */
export const jump = (f: number, f0: number, f1: number, A: V3, B: V3, h: number): V3 => { const u = clamp01((f - f0) / (f1 - f0)), q = mix(A, B, u); q[1] += 4 * h * u * (1 - u); return q; };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const PARTY: V3 = [0, 0, 0], BED: V3 = [200, 0, 0], BRAIN: V3 = [400, 0, 0], STUDY: V3 = [600, 0, 0], ROW: V3 = [800, 0, 0];
/** THE CAKE: four wide square tiers [x0, x1, y0, y1, z0, z1]; the corner that breaks (cells of CELL m) = the front left of the lowest tier */
export const TIERS: [number, number, number, number, number, number][] = [[0.52, 4.6, 0, 0.92, -3.0, 0.52], [1.0, 4.1, 0.92, 1.76, -2.8, -0.98], [1.5, 3.6, 1.76, 2.5, -2.6, -1.2], [2.0, 3.1, 2.5, 3.1, -2.4, -1.4]];
export const CELL = 0.24, BREAK = { x0: 0.52, z0: -0.92, nx: 6, ny: 4, nz: 6, h: 0.23 };
/** where BEAN greets, where he ends up (in the crater) */
export const GREET_X = -0.24, CRATER_X = 1.04;
/** the long buffet table in front of him [x0, x1, z0, z1, top] */
export const TABLE = { x0: -5.4, x1: 0.49, z0: 0.34, z1: 0.96, top: 0.6 };
/** the desk of the brain, the lectern of the study, the desk of the thinkers */
export const DESK = { x0: -1.8, x1: 1.8, z0: 0.34, z1: 1.04, top: 0.7 }, LECT = { x0: -1.6, x1: 1.6, z0: 0.34, z1: 0.92, top: 0.62 };
/** the big red PLAY button on the desk */
export const BUTTON: V3 = [400.52, 0.7, 0.68];
/** THE BED: his head's base; the shelf with the owl; the moon window */
export const OWL_BED: V3 = [200.56, 1.785, -0.58], OWL_TREE: V3 = [-1.0, 2.02, -2.95], WINB = { p: [199.42, 2.34, -0.96] as V3, w: 0.7, h: 0.7 };
/** THE AMPHITHEATRE: 3 rows x 4 seats, each in front of its own square light panel */
export const COLS = [-0.84, -0.28, 0.28, 0.84], ROWS = [0, 1, 2], ROW_H = 0.58;
export const SEATS: { x: number; y: number; z: number; r: number; c: number }[] = ROWS.flatMap((r) => COLS.map((x, c) => ({ x: x * (1 + 0.03 * r) + (r % 2 ? 0.05 : -0.05), y: 0.16 + ROW_H * r, z: -1.75 - 0.6 * r, r, c })));
export const TILE: V3 = [600, 3.5, -3.2];

/** THE TRUTH (637 - 677) is played square to a lens that looks at the cake from the left: C1 = its middle on the lawn; TR(s, u) = s m to the right, u m toward the lens */
const TYAW = -33, TA = (TYAW * Math.PI) / 180, C1: [number, number] = [-0.3, 1.75], TR = (s: number, u: number): [number, number] => [C1[0] + Math.cos(TA) * s + Math.sin(TA) * u, C1[1] - Math.sin(TA) * s + Math.cos(TA) * u];
/** its front hedge, the lady's square mirror, the shoe that somebody is looking for (both stand on the hedge) */
export const HEDGE = { x: TR(0, 0.44)[0], z: TR(0, 0.44)[1], yaw: TA, top: 0.7, d: 0.36 };
export const MIRROR: V3 = [TR(0.59, 0.42)[0], 0.7, TR(0.59, 0.42)[1]], SHOE: V3 = [TR(0.66, 0.44)[0], 0.7, TR(0.66, 0.44)[1]];

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "pal" | "ada" | "g0" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "g9" | "g10" | "g11";
export type Who = Folk | "owl";
export const GUESTS: Folk[] = ["g0", "g1", "g2", "g3", "g4", "g5", "g6", "g7"];
export const STUDENTS: Folk[] = ["g9", "g3", "g11", "g1", "g6", "ada", "g5", "g4", "g8", "g2", "g10", "g7"];
export const FOLKS: Folk[] = ["bean", "mini", "pal", "ada", "g0", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "g10", "g11"], ALL: Who[] = [...FOLKS, "owl"];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, pal: 1.02, ada: 0.97, g0: 0.98, g1: 1.05, g2: 1, g3: 1.02, g4: 0.95, g5: 1.03, g6: 0.98, g7: 1, g8: 1.02, g9: 0.93, g10: 1, g11: 0.97, owl: 1 };
/** the guests' spots [x, z]: MEMORY = the hook + the replay, STARE = the nightmare (they loom), TRUTH = what really happened */
const MEM: Partial<Record<Folk, [number, number]>> = { g0: [0.31, -1.45], g2: [0.0, -2.3], g1: [-0.54, -3.3] };
const STARE: Partial<Record<Folk, [number, number, number, number]>> = { g0: [0.46, -1.5, 0.16, 1.3], g1: [1.64, -1.45, 0.5, 1.3], g2: [0.5, -2.35, 0.76, 1.45], g3: [1.62, -2.4, 1.16, 1.45], g4: [1.06, -3.0, 1.72, 1.5] };
const TRUTH: Partial<Record<Folk, [number, number]>> = { g1: TR(-0.5, 0), g2: TR(0.24, 0.02), g0: TR(-0.42, 0), g3: TR(0.28, 0.02) };
/** slots of the SAW picture: s = m from the middle of the frame (in the plane of BEAN), D = m behind him (yaw 25, 4.05 m) */
const SV = (s: number, D: number): [number, number] => { const L = (s * (4.05 + D)) / 4.05; return [CRATER_X + 0.906 * L - 0.423 * D, -0.423 * L - 0.906 * D]; };
const SAWP: Partial<Record<Folk, [number, number]>> = { g3: SV(-0.79, 0.3), g1: SV(-0.44, 1.9) };
export const inShot = (id: number): Who[] => { const s = SHOTS[id - 1]; if (id === 1) return ["g1", "g2", "g0", "bean"]; if (id === 4) return ["bean"]; if (id === 13) return ["g4", "g3", "g2", "g0", "g1", "bean"]; if (id === 14) return ["g2", "g1", "g0", "g3", "bean", "owl"]; if (s.place === "bed") return ["bean", "owl"]; if (s.place === "brain") return ["mini"]; if (s.place === "row") return ["ada", "g5", "g7"]; return [...STUDENTS, "pal"]; };
/** where BEAN stands d frames after the impact */
const beanX = (d: number) => k1(d, [[-13, GREET_X], [-9, GREET_X - 0.07], [0, -0.12], [6, CRATER_X - 0.1], [11, CRATER_X + 0.02], [15, CRATER_X]]);
/** frames since the crash of this picture (NaN = none) */
export const crashD = (f: number): number => { if (hookSide(f)) return clockOf(f) - BEAT.crash1; if (f >= 110 && f < 134) return f - BEAT.crash2; if (f >= 582 && f < 637) return 200; if (f >= 637 && f < 704) return Math.max(-7, f - BEAT.crash3); return NaN; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const hk = hookSide(f), pl = hk ? "party" : shotAt(f).place, s = hk ? 1 : shotAt(f).id;
  if (w === "bean") return pl === "party" ? [beanX(crashD(f)), 0, 0] : pl === "bed" ? [BED[0], 0, 0] : undefined;
  if (w === "mini") return pl === "brain" ? BRAIN : undefined;
  if (w === "owl") return pl === "bed" ? OWL_BED : s === 14 && f >= 677 ? OWL_TREE : undefined;
  if (pl === "row") { const i = ["ada", "g5", "g7"].indexOf(w); return i === (f < 499 ? 0 : f < 516 ? 1 : 2) ? [ROW[0] + 4 * i, 0, 0] : undefined; }
  if (pl === "study") {
    if (w === "pal") { if (s === 9 || (s === 10 && f < BEAT.phew)) return undefined; return [STUDY[0] + (s === 8 ? palX(f) : 0), 0, 0]; }
    const i = STUDENTS.indexOf(w as Folk); return i < 0 || (s === 12 && SEATS[i].r === 1) ? undefined : [STUDY[0] + SEATS[i].x, SEATS[i].y, SEATS[i].z];
  }
  if (pl !== "party") return undefined; if (s === 13) { const q = STARE[w as Folk]; return q && [q[0], q[2], q[1]]; }
  const q = s === 14 ? (f < 677 ? (f < 657 ? (w === "g1" || w === "g2") : (w === "g0" || w === "g3")) ? TRUTH[w as Folk] : undefined : SAWP[w as Folk]) : MEM[w as Folk]; return q && [q[0], 0, q[1]];
};
/** in the nightmare they are giants */
export const growOf = (w: Who, f: number) => (!hookSide(f) && f >= 582 && f < 637 ? STARE[w as Folk]?.[3] ?? 1 : 1);
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "mini", f: BEAT.jump, h: 0.16, n: 8, an: 4, sq: 0.18 }, { w: "mini", f: 166, h: 0.09, n: 9, an: 2, sq: 0.14 }, { w: "mini", f: 177, h: 0.09, n: 9, an: 2, sq: 0.14 },
  { w: "pal", f: 283, h: 0.07, n: 6, an: 2, sq: 0.1 }, { w: "pal", f: 290, h: 0.07, n: 6, an: 1, sq: 0.1 }, { w: "pal", f: 297, h: 0.03, n: 4, an: 1, sq: 0.08 }, { w: "pal", f: 338, h: 0.03, n: 6, an: 2, sq: 0.1 }, { w: "pal", f: BEAT.themselves, h: 0.05, n: 8, an: 3, sq: 0.1 },
  { w: "ada", f: 481, h: 0.05, n: 8, an: 3, sq: 0.12 }, { w: "g5", f: 503, h: 0.05, n: 7, an: 2, sq: 0.12 }, { w: "g7", f: 520, h: 0.05, n: 7, an: 2, sq: 0.12 },
  { w: "g0", f: BEAT.hatHit, h: 0.02, n: 5, an: 0, sq: 0.16 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.slip, kick: 0.2, id: "slip", in: [1] }, { f: BEAT.crash1, kick: 1.6, id: "CRASH", in: [1] }, { f: BEAT.sliceOn1, kick: 0.6, id: "slice", in: [1] }, { f: BEAT.spot, kick: 0.5, id: "spotlight", in: [1] },
  { f: BEAT.play, kick: 1.2, id: "PLAY", in: [3] }, { f: BEAT.crash2, kick: 1.6, id: "CRASH", in: [4] }, { f: BEAT.sliceOn2, kick: 0.4, id: "slice", in: [4] }, { f: BEAT.show + 2, kick: 0.9, id: "showsign", in: [6] },
  { f: BEAT.tshirt + 2, kick: 1.0, id: "TSHIRT", in: [8] }, { f: BEAT.half, kick: 0.8, id: "HALF", in: [9] },
  { f: BEAT.clack1, kick: 0.3, id: "clack", in: [10] }, { f: BEAT.clack2, kick: 0.35, id: "clack", in: [10] }, { f: BEAT.clack3, kick: 0.4, id: "clack", in: [10] }, { f: BEAT.quarter, kick: 0.9, id: "QUARTER", in: [10] },
  { f: BEAT.hair + 6, kick: 0.35, id: "thought", in: [11] }, { f: BEAT.nose + 5, kick: 0.35, id: "thought", in: [11] }, { f: BEAT.shoes + 5, kick: 0.35, id: "thought", in: [11] }, { f: BEAT.themselves, kick: 0.8, id: "THEMSELVES", in: [12] },
  { f: BEAT.crash3, kick: 0.9, id: "farcrash", in: [14] }, { f: BEAT.hatHit, kick: 0.25, id: "hathit", in: [14] }, { f: BEAT.sliceGone, kick: 0.2, id: "sliceplop", in: [14] },
  { f: BEAT.bubble, kick: 0.3, id: "happened", in: [15] }, { f: BEAT.screenLand, kick: 0.6, id: "screen", in: [15] },
];

// ================================================================ THE CRASH ================================================================
/** seconds of the cake's flight since the impact (< 0 = whole): real speed first, then the memory slows down until everything hangs in the air */
export const crashAt = (f: number): number => { const d = crashD(f); if (!(d >= 0)) return -1; if (d >= 100) return 9; if (f >= 637 && f < 704) return d / 30; const n = hookSide(f) ? 9 : 8; return d < n ? d / 30 : n / 30 + ((d - n) / 30) * (hookSide(f) ? 0.12 : 0.2); };
/** the cake trembles before he hits it (rad) */
export const trembleAt = (f: number) => { const d = crashD(f); return !(d < 0) ? 0 : 0.012 * Math.sin(d * 0.9) * smooth((d + 16) / 12); };
/** THE SLICE: on = drawn; fall = m above his head (0 = it sits there); slip 0..1 = it slides off to the right */
export const sliceAt = (f: number): { on: boolean; fall: number; slip: number; rot: number } => {
  const no = { on: false, fall: 0, slip: 0, rot: 0 }, d = crashD(f); if (!(d === d)) return no; if (f >= 582 && f < 637) return { on: true, fall: 0, slip: 0, rot: 0.03 * Math.sin(f * 0.14) };
  if (f >= 677 && f < 704) { const u = clamp01((f - BEAT.sliceOff) / (BEAT.sliceGone - BEAT.sliceOff)); return { on: true, fall: 0, slip: u * u, rot: 0.02 * Math.sin(f * 0.2) }; }
  if (f >= 637 && f < 677) return { on: d > 13, fall: 0, slip: 0, rot: 0 };
  const L = hookSide(f) ? BEAT.sliceOn1 - BEAT.crash1 : BEAT.sliceOn2 - BEAT.crash2, u = (d - L + 9) / 9; if (d < L - 9) return no; return { on: true, fall: u < 1 ? 1.15 * (1 - u * u) : 0, slip: 0, rot: u < 1 ? -0.5 * (1 - u) : ring(d, L, 0.1, 4, 0.8) };
};

// ================================================================ THE LIGHT ================================================================
/** how much of the memory's stage light is on 0..1 (the hook, the replay, the nightmare) */
export const stareAt = (f: number): number => { if (hookSide(f)) return smooth((clockOf(f) - BEAT.spot + 1) / 4); if (f >= 110 && f < 134) return smooth((f - 119) / 5); if (f >= 582 && f < 637) return 1; return 0; };
/** THE POOLS OF LIGHT on the ground [x, z, radius, strength]; dim = the world outside them */
export const spotsAt = (f: number): { s: [number, number, number, number][]; dim: V3 } => {
  const k = stareAt(f), hk = hookSide(f), p = hk ? "party" : shotAt(f).place; if (p !== "party") return { s: [], dim: [1, 1, 1] }; const b = placeOf("bean", f)![0];
  if (!hk && f >= 637) { const o: [number, number, number, number][] = [[b, 0, 0.62, 1]]; for (const g of GUESTS) { const q = placeOf(g, f); if (q) o.push([q[0], q[2], 0.6, 1]); } return { s: o, dim: [0.66, 0.68, 0.86] }; }
  const d = f >= 582 && !hk ? 0.62 : 0.5; return { s: [[b, 0, 0.8, k]], dim: [1 - (1 - 0.6 * d) * k, 1 - (1 - 0.5 * d) * k, 1 - (1 - 0.95 * d) * k] };
};
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (w: Who, f: number): number => { if (w === "bean") return 0; if (!hookSide(f) && f >= 362 && f < 475) { const i = STUDENTS.indexOf(w as Folk); return i < 0 ? 0 : (f < 429 ? 0.5 : 0.4) * (1 - clamp01(litAt(i, f))) * (f < 429 ? smooth((f - 361) / 5) : 1); } const k = stareAt(f); return (f >= 582 && f < 637 ? 0.42 : 0.36) * k; };
/** the moon: 0 behind the cloud .. 1 out */
export const moonAt = (f: number) => (f >= 704 && f < VT - 100 ? 1 : f < 213 || f >= 250 ? 0 : smooth((f - BEAT.moon) / (BEAT.silver - BEAT.moon)));

// ================================================================ THE PICTURE IN THE PICTURE ================================================================
/** the memory clock shown on the screens at frame f (null = no screen in this picture) */
export const feedAt = (f: number): number | null => {
  if (f >= 54 && f < 86) return 54 + 0.12 * (f - 54);
  if (f >= 86 && f < 110) return f < BEAT.rewind ? 54 : f < BEAT.play ? k1(f, [[BEAT.rewind, 54], [BEAT.rewound, -8]]) : -8 + (f - BEAT.play) * 1.3;
  if (f >= 164 && f < 188) return 15 + (f - 164) * 1.15;
  if (f >= BEAT.screenDrop && f < TOTAL) return f < BEAT.back ? 16 + (f - BEAT.screenDrop) * 0.72 : f < BEAT.runUp ? k1(f, [[BEAT.back, 16 + 21 * 0.72], [BEAT.runUp, BEAT.runUp - TOTAL]]) : f - TOTAL;
  return null;
};
export type Rect4 = { x: number; y: number; w: number; h: number; r: number; k: number; kind: "thought" | "screen"; full: number };
const THO = { x: 238, y: 262, w: 604, h: 604 }, SCR = { x: 70, y: 292, w: 578, h: 578 };
/** the big flat picture over the bed, 1080 x 1920 px: a square thought (54-86) / the owl's screen (781-828, which grows until it IS the frame) */
export const rectAt = (f: number): Rect4 | null => {
  const L = (A: { x: number; y: number; w: number; h: number }, u: number) => ({ x: A.x * (1 - u), y: A.y * (1 - u), w: A.w + (1080 - A.w) * u, h: A.h + (1920 - A.h) * u });
  if (f >= 54 && f < 86) { const u = 1 - smooth((f - 53) / (BEAT.inThought - 53)), o = ring(f, BEAT.inThought, 0.02, 4, 0.8), R = L(THO, u); return { ...R, x: R.x - (R.w * o) / 2, y: R.y - (R.h * o) / 2 + 5 * Math.sin((f - 54) * 0.16) * (1 - u), w: R.w * (1 + o), h: R.h * (1 + o), r: 92 * (1 - u), k: 1, kind: "thought", full: u }; }
  if (f >= BEAT.screenDrop && f < TOTAL) { const v = clamp01((f - BEAT.screenDrop) / (BEAT.screenLand - BEAT.screenDrop)), y = f < BEAT.screenLand ? -1000 * (1 - v * v) : ring(f, BEAT.screenLand, -26, 2.6, 0.9), u = Math.pow(clamp01((f - BEAT.grow) / (TOTAL - BEAT.grow)), 1.8), R = L(SCR, u); return { ...R, y: R.y + y, r: 26 * (1 - u), k: 1, kind: "screen", full: u }; }
  return null;
};

// ================================================================ THE LECTURE ROOM ================================================================
/** PAL shuffles in behind his folding screen */
export const palX = (f: number) => k1(f, [[281, -1.75], [289, -1.05], [290, -1.05], [296, -0.3], [297, -0.3], [301, 0]]);
/** the folding screen: its top (m; 1.03 = up to his chin), its tilt */
export const paraAt = (f: number): { x: number; top: number; rot: number } => ({ x: palX(f), top: f < BEAT.tshirt - 4 ? 1.035 : 1.035 - 1.1 * Math.pow(clamp01((f - BEAT.tshirt + 4) / 5), 1.7), rot: 0.035 * Math.sin((f - 281) * 0.9) * (f < 303 ? smooth((303 - f) / 6) : 0) + ring(f, BEAT.wear + 20, 0.03, 4, 1.1) });
const HALF = [0, 2, 5, 7, 8, 10], KEEP = [0, 5, 10], HON = [368, 370, 372, 374, 376, 378];
/** the square light behind head i: 0 off .. 1 on (1.3 = the pop) */
export const litAt = (i: number, f: number): number => { if (f < 362 || f >= 475 || f >= VT - 100) return 0; const h = HALF.indexOf(i); if (h < 0) return 0; if (f < 429) return whip(f, HON[h] - 1, 4, 0, 0.35); const q = [7, 2, 8].indexOf(i); if (q < 0) return 1; const F = [BEAT.clack1, BEAT.clack2, BEAT.clack3][q]; return f < F ? 1 : f < F + 1 ? 0.45 : 0; };
void KEEP;
/** THE NUMBER over the crowd: y = m above its place, n = 0: 1/2, 1: 1/4, flip 0..1 */
export const tileAt = (f: number): { on: boolean; y: number; n: 0 | 1; flip: number; sq: number } => { if (f < 370 || f >= 475) return { on: false, y: 9, n: 0, flip: 0, sq: 0 }; const L = BEAT.half, u = clamp01((f - L + 8) / 8); return { on: true, y: f < L ? 2.2 * (1 - u * u) : 0, n: f >= 454 ? 1 : 0, flip: win(f, 450, 458, 4, 4), sq: f < 429 ? ring(f, L, -0.16, 3, 0.9) : ring(f, BEAT.quarter, -0.12, 3, 0.9) }; };

// ================================================================ THE THOUGHTS ================================================================
/** a square thought bubble: k = its size 0..1; what it shows */
export type Think = "hair" | "nose" | "shoes" | "hat" | "teeth" | "ear" | "brow" | "glasses";
export const THINK: Partial<Record<Folk, Think>> = { ada: "hair", g5: "nose", g7: "shoes", g9: "hair", g3: "brow", g11: "ear", g1: "nose", g6: "glasses", g4: "hair", g8: "shoes", g2: "nose", g10: "ear" };
const pop = (f: number, f0: number) => (f < f0 ? 0 : whip(f, f0 - 1.5, 6, 0, 0.14));
export const thoughtAt = (w: Folk, f: number): number => { if (f >= VT - 100) return 0; if (f >= 475 && f < 534) return pop(f, w === "ada" ? BEAT.hair + 3 : w === "g5" ? BEAT.nose + 2 : BEAT.shoes + 2); if (f >= 534 && f < 582) { const i = STUDENTS.indexOf(w); if (i < 0) return 0; return pop(f, 537 + 1.25 * ((i * 5) % 12)) * (1 + ring(f, BEAT.themselves + (i % 3), 0.13, 4, 0.8)); } return 0; };

// ================================================================ THE OWL ================================================================
export type Owl = { on: boolean; p: V3; s: number; turn: number; lid: number; look: [number, number]; sq: number; tilt: number; hop: number };
export const owlAt = (f: number): Owl => {
  const p = placeOf("owl", f), o: Owl = { on: !!p, p: p ?? [0, -50, 0], s: 0.42, turn: 0, lid: 0.5, look: [0, 0], sq: 0.012 * cycSin(f, 1, 0.3), tilt: 0, hop: 0 }; if (!p || hookSide(f)) return { ...o, on: false };
  if (f < 86) { o.turn = -0.35; o.look = [-0.7, 0.1]; return o; }
  if (f < 213) { o.turn = -0.5; o.look = [-0.6, 0.45]; return o; }
  if (f < 250) { const u = whip(f, BEAT.owlTurn, 7, 0.08, 0.06); o.turn = -0.8 * (1 - u); o.look = [-0.7 * (1 - u), 0.1]; o.lid = 0.5 + 0.35 * lidEnv(f, 244, 1, 1, 1); return o; }
  if (f < 704) { o.s = 0.62; o.turn = k1(f, [[677, 0.55], [689, 0.55], [694, 0]]); o.look = [k1(f, [[677, 0.7], [689, 0.7], [694, 0]]), k1(f, [[677, 0.5], [689, 0.5], [694, 0.1]])]; o.lid = 0.45; return o; }
  o.turn = k1(f, [[704, -0.1], [728, -0.1], [733, -0.55], [752, -0.55], [757, 0]]); o.look = [k1(f, [[704, 0], [728, 0], [733, -0.7], [752, -0.7], [757, 0]]), k1(f, [[728, 0], [733, 0.4], [752, 0.4], [757, 0.05]])];
  if (f >= 778) { const D = BEAT.screenDrop; o.turn = k1(f, [[778, 0], [781, -0.1], [787, -0.6], [797, -0.6], [801, 0]]); o.look = [k1(f, [[778, 0], [787, -0.8], [797, -0.8], [801, 0]]), 0.05]; o.sq += -0.12 * win(f, D - 2, D + 3, 2, 3) + ring(f, BEAT.screenLand, 0.07, 3, 0.9); o.lid = 0.5 + 0.12 * smooth((f - 801) / 3); o.tilt = 0.05 * smooth((f - 801) / 4); }
  return o;
};

/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "party" | "day" | "night";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1 (both eyes to the nose); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (px); eyeK 0..1 (the eyes GROW), pupil (1 = normal); sweat 0..1; hatY = the hat has slid down (0..1) + its wobble hatR; slice = a piece of cake sits on the head; mask = the sleep mask; goo = green cream on the nose */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; sweat: number; hatY: number; hatR: number; slice: number; sliceR: number; goo: number; wink: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "day", blow: 0, sweat: 0, hatY: 0, hatR: 0, slice: 0, sliceR: 0, goo: 0, wink: 0, ...o });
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
/** THE FALL, d frames after the impact: he slips, sails sideways, goes in with the shoulder, pops up again */
const fall = (o: Pose, d: number) => {
  o.lean = T(d, [[-14, 0.02], [-10, -0.2], [-6, 0.12], [0, 0.76], [3, 0.7], [9, -0.12], [14, 0.03], [18, 0]]); o.hop = 0.17 * Math.sin(Math.PI * clamp01((d + 12) / 14)) * (d < 2 ? 1 : 0); o.sq += d > 3 ? ring(d, 9, 0.07, 3, 0.8) : 0.05 * win(d, -11, 1, 3, 3);
  const z = smooth((d + 13) / 3); o.eyeK = 0.95 * z; o.pupil = 1 - 0.28 * z; o.brow = 4 + 12 * z; o.mouth = d < -12 ? "grin" : d < 4 ? "o" : "wobble"; o.mk = 0.95; o.happy = 0; o.look = [0.75 * win(d, -13, 6, 2, 5), 0.15 * z]; o.turn = 0.3 * win(d, -12, 8, 3, 5); arms(o, 0.09 * win(d, -12, 10, 3, 6), 0.05 * win(d, -12, 8, 3, 5)); o.shrug = 0.035 * z; o.blush = 0.8 + 0.5 * smooth((d - 14) / 6);
};
const beanAct = (f0: number): Pose => {
  const p = placeOf("bean", f0), hk = hookSide(f0), f = clockOf(f0); if (!p) return OFF; const o = P0(p, { costume: "party" }), sl = sliceAt(f0), d = crashD(f0); o.slice = sl.on && sl.fall <= 0 && sl.slip <= 0 ? 1 : 0; o.sliceR = sl.rot;
  if (hk || (f0 >= 110 && f0 < 134) || (f0 >= 637 && f0 < 677)) {
    if (d < -13) {                  // HELLO! the whole BEAN greets: hop, hop, beaming
      const c = d + 22, w = (c * Math.PI) / 11, h = Math.abs(Math.sin(w)); o.hop = 0.055 * h; o.sq = 0.05 * (h - 0.55); o.lean = 0.075 * Math.cos(w); o.bend = 0.05 * Math.cos(w - 0.6); o.tilt = 0.12 * Math.cos(w - 0.8); o.happy = 1; o.mouth = "grin"; o.mk = 1; o.brow = 9; o.blush = 1.1; o.turn = -0.12; arms(o, 0.05 + 0.03 * h, 0.05 * h); o.shrug = 0.02 * h; return o;
    }
    fall(o, d); const L = hk ? BEAT.sliceOn1 - BEAT.crash1 : BEAT.sliceOn2 - BEAT.crash2;
    if (d > 12) { o.sq += ring(d, L, -0.11, 3, 0.85); o.neck = -0.012 * smooth((d - L) / 2); o.look = [T(d, [[13, 0], [18, 0], [21, -0.85], [27, -0.85], [30, 0]]), T(d, [[12, -0.5], [14, 0], [40, 0.03]])]; o.turn = T(d, [[17, 0], [22, -0.12], [27, -0.1], [31, 0]]); o.mouth = "wobble"; }
    return o;
  }
  if (f < 637 && f >= 582) {        // the nightmare: he shrinks under all those eyes
    const s = smooth((f - 612) / 7); o.eyeK = 0.7 - 0.2 * s; o.pupil = 0.74; o.brow = 12; o.worry = 9; o.mouth = "wobble"; o.mk = 0.8; o.look = [T(f, [[582, 0], [587, 0], [591, -0.9], [598, -0.9], [602, 0.9], [609, 0.9], [613, 0], [637, 0]]), T(f, [[587, 0.05], [591, -0.4], [609, -0.4], [613, 0.1]])]; o.turn = 0.28 * o.look[0]; o.sq = -0.035 - 0.05 * s + 0.004 * Math.sin(f * 1.3); o.shrug = 0.03 + 0.03 * s; o.neck = -0.02 * s; o.blush = 1.4; o.lean = 0.012 * Math.sin(f * 0.22); o.lidL = o.lidR = 0; return o;
  }
  if (f < 704 && f >= 677) {        // ... he looks round. Nobody. NOBODY? ... oh.
    const G = BEAT.glance, r = smooth((f - G) / 5); o.eyeK = 0.65 * (1 - r); o.pupil = 0.8 + 0.2 * r; o.brow = T(f, [[677, 14], [G - 1, 12], [G + 3, 5], [704, 4]]); o.bL = 7 * r; o.look = [T(f, [[677, 0], [679, -0.92], [683, -0.92], [686, 0.92], [689, 0.92], [G, 0]]), 0.03]; o.turn = 0.3 * o.look[0]; o.mouth = f < G ? "wobble" : "half"; o.mk = 0.9; o.shrug = 0.04 * (1 - r) ; o.sq = -0.02 * (1 - r) + ring(f, G, 0.05, 4, 0.7); o.tilt = T(f, [[G, 0], [G + 5, 0.13], [704, 0.1]]); o.blush = 1; o.lidL = o.lidR = 0.22 * r; return o;
  }
  // ---------------- IN BED (only his head)
  o.costume = "night"; o.blush = 0.9;
  if (f < 86) { const k = smooth((f - 71) / 4); o.eyeK = 0.75; o.pupil = 0.78; o.brow = 13; o.worry = 6; o.look = [0, T(f, [[54, -0.9], [70, -0.9], [75, 0]])]; o.pitch = -0.4 * (1 - k); o.mouth = "wobble"; o.mk = 0.7; o.sq = 0.01 * Math.sin(f * 0.3); o.tilt = T(f, [[54, 0.03], [74, -0.05], [86, -0.05]]); return o; }
  if (f < 164) { const g = smooth((f - 134) / 4); o.eyeK = 0.55 + 0.13 * [142, 152, 159].reduce((a, q) => a + smooth((f - q) / 2), 0); o.pupil = 0.72; o.brow = 11 + 2 * o.eyeK; o.look = [T(f, [[134, 0], [139, 0], [142, -0.7], [148, -0.7], [152, 0.7], [157, 0.7], [160, 0]]), T(f, [[134, -0.3], [142, 0.1], [160, 0]])]; o.turn = 0.12 * o.look[0]; o.tilt = 0.06 * o.look[0]; o.mouth = "flat"; o.mk = 0.9; o.lidL = 0.24 * lidEnv(f, 146, 1, 0, 1); o.lidR = 0.3 * Math.max(lidEnv(f, 155, 1, 0, 1), lidEnv(f, 158, 1, 0, 1)); o.sq = 0.006 * Math.sin(f * 0.5) * g; return o; }
  if (f < 213) { // nearly asleep ... one eye
    const c = smooth((f - 189) / 8), k = whip(f, BEAT.peek, 4, 0, 0.1); o.lidL = o.lidR = 0.35 + 0.65 * c; o.lidR = Math.max(0, o.lidR - k); o.brow = 6 * (1 - c); o.bR = 13 * k; o.eyeK = 0.35 * k; o.mouth = f < BEAT.peek ? "smile" : "flat"; o.mk = 0.4; o.tilt = 0.07 * c - 0.04 * k; o.sq = 0.014 * Math.sin((f - 189) * 0.32) * (1 - k); o.look = [T(f, [[205, 0], [208, 0.8], [213, 0.8]]), -0.25]; o.blush = 1; return o;
  }
  if (f < 250) { o.lidL = 1 - smooth((f - 214) / 4); o.turn = T(f, [[213, 0], [221, -0.3], [235, -0.3], [241, 0]]); o.look = [T(f, [[213, 0.3], [220, -0.85], [235, -0.8], [240, 0]]), T(f, [[213, 0], [220, -0.7], [235, -0.6], [240, 0.02]])]; o.brow = T(f, [[213, 5], [222, 11], [236, 8], [243, 13], [250, 13]]); o.bL = 5 * smooth((f - 239) / 4); o.eyeK = 0.35; o.mouth = f < 218 ? "flat" : f < 238 ? "o" : "half"; o.mk = 0.55; o.tilt = T(f, [[213, 0.02], [222, -0.05], [240, 0.05], [250, 0.06]]); return o; }
  if (f < 778) { o.mouth = "grin"; o.mk = 0.85; o.brow = T(f, [[704, 5], [711, 12], [722, 6], [739, 6], [745, 12], [758, 7]]); o.tilt = T(f, [[704, 0], [712, -0.09], [726, 0.05], [738, 0.05], [746, -0.08], [760, 0.03]]); o.sq = 0.012 * cycSin(f, 1) + ring(f, 712, 0.03, 4, 0.8) + ring(f, 744, 0.03, 4, 0.8); o.eyeK = 0.15; o.look = [T(f, [[704, 0], [765, 0], [769, 0.8], [778, 0.8]]), T(f, [[765, 0.02], [769, -0.35]])]; o.turn = T(f, [[704, 0], [765, 0], [770, 0.25]]); return o; }
  // the owl's film: oh no ... (up at the screen) ... (us: flat)
  const L = BEAT.screenLand, z = smooth((f - L + 2) / 3), us = smooth((f - BEAT.flat) / 3); o.look = [T(f, [[778, 0.8], [782, 0.8], [L, -0.25], [BEAT.flat, -0.25], [BEAT.flat + 3, 0]]), T(f, [[778, -0.3], [L, -0.9], [BEAT.flat, -0.9], [BEAT.flat + 3, 0.02]])]; o.pitch = -0.35 * z * (1 - us); o.turn = T(f, [[778, 0.25], [L, -0.05], [806, 0]]); o.eyeK = 0.15 + 0.7 * z * (1 - 0.9 * us); o.pupil = 1 - 0.2 * z * (1 - us); o.brow = T(f, [[778, 6], [L, 15], [BEAT.flat, 14], [BEAT.flat + 4, -1]]); o.lidL = o.lidR = 0.46 * us; o.mouth = f < L - 1 ? "half" : f < BEAT.flat ? "o" : "flat"; o.mk = 0.8; o.tilt = T(f, [[778, 0.03], [L, -0.03], [BEAT.flat + 5, 0.05]]); o.sq = ring(f, L, 0.025, 3, 0.9) - 0.012 * us; return o;
};
/** MINI, director of the night shift: this is his favourite film */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p); o.blush = 1;
  if (f < 110) { const P = BEAT.play, up = win(f, BEAT.jump, P, 2, 2); o.mouth = "grin"; o.mk = 1; o.brow = T(f, [[86, 10], [92, 4], [96, 14], [110, 9]]); o.look = [T(f, [[86, 0], [90, 0.5], [P - 1, 0.6], [P + 4, 0]]), T(f, [[86, -0.2], [90, 0.5], [P, 0.7], [P + 4, 0]])]; o.turn = T(f, [[86, 0], [90, 0.2], [P, 0.2], [P + 4, 0]]); o.happy = f > P + 1 ? 1 : 0; o.lean = 0.05 * Math.sin((f - 86) * 0.5) * (f > P ? 1 : 0.4); o.tilt = -1.2 * o.lean; arms(o, 0.05 * up, 0.05 * up); o.eyeK = 0.25; return o; }
  const w = Math.sin((f - 164) * 0.57); o.happy = 1; o.mouth = "grin"; o.mk = 1; o.lean = 0.09 * w; o.bend = 0.08 * Math.sin((f - 164) * 0.57 - 0.7); o.tilt = -0.14 * Math.sin((f - 164) * 0.57 - 0.4); o.brow = 11; arms(o, 0.05 + 0.04 * Math.abs(w), 0.05 * Math.abs(w)); o.shrug = 0.03 * Math.abs(w); return o;
};
/** PAL and the shirt */
const palAct = (f: number): Pose => {
  const p = placeOf("pal", f); if (!p) return OFF; const o = P0(p); o.blush = 1.1;
  if (f < BEAT.wear) { o.brow = 9; o.worry = 7; o.mouth = "wobble"; o.mk = 0.6; o.eyeK = 0.3; o.look = [T(f, [[283, 0.8], [298, 0.6], [302, 0]]), 0.1]; o.turn = T(f, [[283, 0.3], [297, 0.25], [302, 0]]); o.lean = 0.05 * Math.sin((f - 281) * 0.45) * (1 - smooth((f - 297) / 4)); return o; }
  if (f < 362) { const S = BEAT.tshirt + 1, z = smooth((f - S) / 3); o.worry = 9; o.brow = T(f, [[302, 9], [312, 12], [S, 8], [S + 3, 15]]); o.mouth = f < 324 ? "wobble" : f < S ? "purse" : f < 346 ? "wobble" : "half"; o.mk = 0.8; o.eyeK = 0.3 + 0.55 * z; o.pupil = 1 - 0.25 * z; o.look = [T(f, [[302, 0], [306, 0], [309, 0], [318, 0], [322, -0.8], [327, -0.8], [330, 0.8], [334, 0.8], [S, 0], [346, 0], [349, 0], [362, 0]]), T(f, [[302, 0], [307, 0.9], [317, 0.9], [321, 0.05], [S + 6, 0.02], [348, 0.9], [355, 0.9], [358, 0]])]; o.pitch = 0.6 * Math.max(0, o.look[1]); o.turn = 0.25 * o.look[0]; o.shrug = 0.04 * z; o.sq = 0.03 * z - 0.03 * win(f, S - 5, S, 3, 1); o.tilt = T(f, [[S, 0], [350, 0.05]]); return o; }
  if (f < 475) { const F = BEAT.phew; o.lidL = o.lidR = T(f, [[F, 0], [F + 2, 1], [F + 7, 1], [F + 9, 0.1]]); o.cheek = 0.7 * win(f, F, F + 7, 1, 3); o.mouth = f < F + 6 ? "o" : "smile"; o.mk = 0.5; o.sq = T(f, [[F, 0.05], [F + 4, 0.05], [F + 8, -0.04], [475, -0.02]]); o.shrug = 0.05 * (1 - smooth((f - F - 4) / 4)); o.brow = 7; o.blush = 0.9; return o; }
  o.mouth = "smile"; o.mk = 0.9; o.look = [T(f, [[534, 0], [538, -0.8], [545, -0.8], [549, 0.8], [553, 0.8], [558, 0]]), T(f, [[534, 0], [538, -0.6], [553, -0.6], [558, 0]])]; o.turn = 0.3 * o.look[0]; o.brow = T(f, [[534, 6], [540, 13], [556, 12], [562, 5]]); o.eyeK = 0.35 * win(f, 536, 560, 3, 5); o.happy = f >= 562 ? 1 : 0; o.mouth = f < 558 ? "o" : "grin"; o.mk = f < 558 ? 0.5 : 0.95; o.tilt = T(f, [[556, 0], [564, 0.07]]); return o;
};
const guestAct = (w: Folk, f0: number): Pose => {
  const p = placeOf(w, f0); if (!p) return OFF; const hk = hookSide(f0), f = clockOf(f0), n = FOLKS.indexOf(w), h = (q: number) => hash2(n + 3, q), s = hk ? 1 : shotAt(f0).id, o = P0(p); o.lean = 0.018 * cycSin(f0, 0.5, h(1)); o.tilt = 0.04 * cycSin(f0, 0.5, h(2)); o.sq = 0.008 * cycSin(f0, 1, h(3));
  if (s === 1 || s === 4) {         // small talk ... SMASH ... all heads whip round
    o.costume = "party"; const F = (s === 1 ? BEAT.stare : BEAT.crash2 + 2) + 4 * h(4), k = whip(f, F, 5, 0.1, 0.12), sd = h(5) > 0.5 ? 1 : -1, b = placeOf("bean", f0)!, dir = Math.max(-1, Math.min(1, (b[0] - p[0]) / 0.9)); o.turn = 0.3 * sd * (1 - k) + 0.42 * dir * k; o.look = [0.6 * sd * (1 - k) + 0.85 * dir * k, 0.05]; o.eyeK = 0.55 * smooth((f - F) / 3); o.brow = 4 + 9 * k; o.mouth = k > 0.5 ? "o" : "smile"; o.mk = 0.7; o.happy = f < F - 1 && h(6) > 0.6 ? 1 : 0; o.hop = 0.045 * Math.sin(Math.PI * clamp01((f - F) / 7)); o.pupil = 1 - 0.15 * k; return o;
  }
  if (s === 13) { o.costume = "party"; const b = placeOf("bean", f0)!, dir = Math.max(-1, Math.min(1, (b[0] - p[0]) / 0.9)); o.turn = 0.3 * dir; o.look = [0.75 * dir, 0.62]; o.pitch = 0.35; o.lidL = o.lidR = 0.36 + 0.08 * h(7); o.brow = -2 + 5 * h(8); o.bL = h(9) > 0.5 ? 9 : 0; o.mouth = h(4) > 0.6 ? "crook" : "flat"; o.mk = 0.8; o.tilt = 0.09 * (h(5) - 0.5) + 0.03 * Math.sin(f * 0.12 + n); o.eyeK = 0.3; o.lean = 0.03 * dir * smooth((f - 582) / 40); return o; }
  if (s === 14) {                   // THE TRUTH: every one of them has a problem of his own
    o.costume = "party"; const q = f - 637;
    if (w === "g1") { o.goo = 1; o.cross = 1; o.look = [0, 0.75]; o.brow = 8; o.worry = 7; o.mouth = "wobble"; o.mk = 0.7; o.tilt = 0.13 * Math.sin(q * 0.4); o.lean = 0.04 * Math.sin(q * 0.4 - 0.5); o.eyeK = 0.35; return o; }
    if (w === "g2") { o.turn = 0.42; o.lidL = o.lidR = 0.42; o.look = [0.75, 0.25]; o.mouth = "half"; o.mk = 1; o.brow = 7; o.tilt = 0.1 + 0.07 * Math.sin(q * 0.3); o.blush = 1.4; o.lean = 0.05 * Math.sin(q * 0.3 - 0.4); if (f >= 677) { o.turn = -0.5; o.look = [-0.8, 0.2]; o.tilt = -o.tilt; } return o; }
    if (w === "g0") { const r = Math.sin(q * 0.85), H = BEAT.hatHit; o.hatY = 0.85 + 0.12 * Math.sin(q * 0.5); o.hatR = 0.12 * r; o.lean = 0.06 * r; o.tilt = -0.08 * r; o.mouth = "wobble"; o.mk = 1; o.brow = 0; o.sq += 0.02 * Math.abs(r) + ring(f, H, -0.12, 3, 0.9); arms(o, 0.05, 0.03 + 0.03 * Math.abs(r)); return o; }
    if (w === "g3") { const d = Math.sin(q * 0.34); o.look = [0.9 * d, 0.7]; o.turn = 0.35 * d; o.pitch = 0.5; o.worry = 9; o.brow = 9; o.mouth = "frown"; o.mk = 0.7; o.eyeK = 0.35; o.lean = 0.05 * d; o.hop = 0.025 * Math.abs(Math.sin(q * 0.34)); return o; }
    if (w === "g4") { o.happy = 1; o.mouth = "grin"; o.turn = -0.4; o.lean = 0.08 * Math.sin(q * 0.45); o.tilt = -0.1 * Math.sin(q * 0.45 - 0.5); o.hop = 0.03 * Math.abs(Math.sin(q * 0.45)); return o; }
    o.lidL = o.lidR = 1; o.mouth = "flat"; o.tilt = 0.2; o.sq = 0.02 * Math.sin(q * 0.2); o.pitch = 0.5; return o;   // (this one is asleep)
  }
  if (s === 11) { const F = w === "ada" ? 475 : w === "g5" ? 499 : 516, d = f - F; o.brow = 11; o.worry = 8; o.eyeK = 0.45; o.mouth = d < 5 ? "flat" : "wobble"; o.mk = 0.8; o.look = w === "g5" ? [0, 0.6] : [T(d, [[0, 0], [4, 0], [7, w === "ada" ? 0.3 : -0.3]]), w === "ada" ? -0.95 : T(d, [[2, 0], [5, 0.95]])]; o.cross = w === "g5" ? 1 : 0; o.pitch = 0.4 * o.look[1]; o.tilt = 0.09 * Math.sin(d * 0.35); o.lean = 0.04 * Math.sin(d * 0.35 - 0.4); o.blush = 1.1; return o; }
  // ---------------- the lecture room
  const i = STUDENTS.indexOf(w), e = SEATS[i], c = -e.x / 0.92; o.hop = 0;
  if (f < 362) { const S = BEAT.tshirt + 1 + 3 * h(4), z = whip(f, S, 5, 0.05, 0.1), a = smooth((f - 283) / 6); o.turn = 0.25 * (h(5) - 0.5) * (1 - a) + 0.28 * c * a; o.look = [(h(6) - 0.5) * (1 - a) + 0.7 * c * a, 0.35 * a + 0.12 * e.r * a]; o.eyeK = 0.5 * smooth((f - S) / 3); o.brow = 2 + 8 * h(7) * a + 5 * z; o.mouth = f < S ? (h(8) > 0.5 ? "smile" : "flat") : h(8) > 0.55 ? "o" : "grin"; o.mk = 0.75; o.hop = 0.05 * Math.sin(Math.PI * clamp01((f - S) / 7)); o.lidL = o.lidR = f < 283 && h(9) > 0.65 ? 0.45 : 0; return o; }
  if (f < 475) { const l = clamp01(litAt(i, f)); o.turn = 0.4 * (h(5) > 0.5 ? 1 : -1) * (1 - l); o.look = [0.8 * (h(5) > 0.5 ? 1 : -1) * (1 - l), 0.05 * l + 0.2 * (1 - l)]; o.eyeK = 0.75 * l; o.pupil = 1 - 0.2 * l; o.brow = 12 * l; o.mouth = l > 0.5 ? (h(8) > 0.5 ? "o" : "grin") : "flat"; o.mk = 0.8; o.lidL = o.lidR = 0.42 * (1 - l); if (f < 429) { const j = HALF.indexOf(i); if (j >= 0) o.hop = 0.05 * Math.sin(Math.PI * clamp01((f - HON[j]) / 7)); if (l > 0.5) { o.lean += 0.03 * c * smooth((f - BEAT.noticed) / 6); o.sq += ring(f, BEAT.noticed, 0.04, 4, 0.7); } } return o; }
  const t = THINK[w], K = clamp01(thoughtAt(w, f)); o.look = [(h(5) - 0.5) * 0.8 * K, t === "shoes" ? 0.9 * K : t === "nose" ? 0.6 * K : -0.85 * K]; o.cross = t === "nose" ? K : 0; o.brow = 4 + 8 * K; o.worry = 7 * K; o.eyeK = 0.4 * K; o.mouth = K > 0.5 ? (h(8) > 0.4 ? "wobble" : "o") : "flat"; o.mk = 0.7; o.hop = 0.045 * Math.sin(Math.PI * clamp01((f - BEAT.themselves - (i % 3)) / 8)); o.tilt += 0.05 * K * Math.sin(f * 0.3 + n); return o;
};
/** ordinary blinks (real frames; the memory's own clock below zero never blinks) */
const BL: Partial<Record<Who, number[]>> = { bean: [82, 141, 223, 236, 247, 585, 612, 687, 716, 735, 755, 768, 792], pal: [287, 296, 312, 345, 353, 541, 551], mini: [89] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000; if (who === "owl") return OFF; const o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : who === "pal" ? palAct(f) : guestAct(who, f); if (!o.on) return o;
  if (!hookSide(f)) {
    for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n), q = f >= a && f < b ? hopA(f, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += q.sq; }
    if (o.happy < 0.1) for (const p of BL[who] ?? [40 + 7 * FOLKS.indexOf(who), 300 + 5 * FOLKS.indexOf(who), 270 + 3 * FOLKS.indexOf(who), 408 + 2 * FOLKS.indexOf(who), 566 + FOLKS.indexOf(who)]) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  }
  o.sq += 0.006 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.215, 0.058], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [706, 777], TELL_WIN: [number, number] = [738, 777];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 4, BEAT.labelsOff, 4), bob: f > 747 && f < 777 ? Math.abs(Math.sin(((f - 747) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const CR_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  rasp: "#e8246c", raspDk: "#a01058", raspHi: "#ff6fa4", turq: "#17c4c0", turqDk: "#0a8496", turqHi: "#7af0e2", lemon: "#ffd23c", lemonDk: "#e8962a", lemonHi: "#fff08a",
  owl: "#6a4a86", owlDk: "#40285e", owlHi: "#9a78b8", beak: "#ffa72e",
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
const X = (x: number, z = 0): V3 => [x, 0, z], NX = (x: number): V3 => at(BED, x, 0, 0), BX = (x: number): V3 => at(BRAIN, x, 0, 0), SX = (x: number, y = 0, z = 0): V3 => at(STUDY, x, y, z), RX = (i: number): V3 => at(ROW, 4 * i, 0, 0);
/** THE HOOK camera (the memory clock) */
const HOOK_K: CK[] = [FR(-40, X(-0.06), 1.13, 0.5, 40, -20, { cy: 1.36 }), FR(9, X(-0.1), 1.13, 0.5, 40, -20, { cy: 1.36, ease: "lin" }), FR(16, X(-0.13), 1.15, 0.5, 40, -18, { cy: 1.38, ease: "in" }), FR(25, X(0.9), 1.24, 0.5, 40, 4, { cy: 1.42, ease: "in" }), FR(33, X(0.86), 1.16, 0.53, 40, 10, { cy: 1.46, ease: "hit" }), FR(90, X(0.86), 1.06, 0.53, 40, 13, { cy: 1.46, ease: "lin" })];
export const CAMS: Record<number, CK[]> = {
  2: [FR(54, NX(0), 1.56, 0.6, 40, 0, { cy: 2.05 }), FR(86, NX(0), 1.5, 0.6, 40, 0, { cy: 2.02, ease: "push" })],
  3: [FR(86, BX(0.06), 1.62, 0.55, 42, -4, { cy: 1.5 }), FR(110, BX(0.06), 1.56, 0.55, 42, -2, { cy: 1.48, ease: "push" })],
  4: [FR(110, X(0.72), 1.95, 0.5, 46, -26, { cy: 0.95 }), FR(134, X(0.92), 1.6, 0.47, 46, -20, { cy: 1.0, ease: "hit" })],
  5: [FR(134, NX(0.06), 1.4, 0.55, 40, 0, { cy: 1.9 }), FR(164, NX(0.06), 1.34, 0.55, 40, 0, { cy: 1.88, ease: "push" })],
  6: [FR(164, BX(0), 1.62, 0.56, 42, 5, { cy: 1.42 }), FR(188, BX(0), 1.56, 0.56, 42, 2, { cy: 1.42, ease: "push" })],
  7: [FR(188, NX(0.04), 1.4, 0.55, 40, 3, { cy: 1.86 }), FR(213, NX(0.04), 1.32, 0.55, 40, 2, { cy: 1.84, ease: "push" }), FR(213, NX(0.02), 1.66, 0.62, 42, -3, { cy: 1.9 }), FR(250, NX(0.02), 1.6, 0.62, 42, -2, { cy: 1.88, ease: "push" })],
  8: [FR(250, SX(0), 1.8, 0.52, 42, -5, { cy: 1.62 }), FR(302, SX(0), 1.7, 0.52, 42, 0, { cy: 1.6, ease: "push" }), FR(302, SX(0), 1.42, 0.52, 40, 3, { cy: 1.42 }), FR(335, SX(0), 1.37, 0.52, 40, 1, { cy: 1.42, ease: "push" }), FR(341, SX(0), 1.6, 0.47, 42, -2, { cy: 1.36, ease: "hit" }), FR(362, SX(0), 1.55, 0.47, 42, 0, { cy: 1.36, ease: "push" })],
  9: [FR(362, SX(0, 0, -1.9), 2.62, 0.485, 40, 0, { hy: 2.0, cy: 2.2 }), FR(429, SX(0, 0, -1.9), 2.54, 0.485, 40, 0, { hy: 2.0, cy: 2.2, ease: "push" })],
  10: [FR(429, SX(0, 0, -1.9), 2.4, 0.49, 40, -4, { hy: 2.0, cy: 2.2 }), FR(475, SX(0, 0, -1.9), 2.3, 0.49, 40, -1, { hy: 2.0, cy: 2.2, ease: "push" })],
  11: [FR(475, RX(0), 1.56, 0.525, 40, -3, { cy: 1.36 }), FR(499, RX(0), 1.48, 0.525, 40, 0, { cy: 1.36, ease: "push" }), FR(499, RX(1), 1.56, 0.525, 40, 3, { cy: 1.36 }), FR(516, RX(1), 1.48, 0.525, 40, 1, { cy: 1.36, ease: "push" }), FR(516, RX(2), 1.56, 0.525, 40, -3, { cy: 1.36 }), FR(534, RX(2), 1.48, 0.525, 40, -1, { cy: 1.36, ease: "push" })],
  12: [FR(534, SX(0), 1.72, 0.55, 42, 3, { cy: 1.2 }), FR(582, SX(0), 1.64, 0.55, 42, 0, { cy: 1.2, ease: "push" })],
  13: [FR(582, X(CRATER_X), 1.46, 0.57, 42, 0, { cy: 1.2 }), FR(637, X(CRATER_X), 1.3, 0.57, 42, 0, { cy: 1.2, ease: "push" })],
  14: [FR(637, X(C1[0], C1[1]), 1.76, 0.56, 40, TYAW, { cy: 2.4 }), FR(657, X(C1[0], C1[1]), 1.7, 0.56, 40, TYAW + 1, { cy: 2.38, ease: "push" }), FR(657, X(C1[0], C1[1]), 1.76, 0.56, 40, TYAW, { cy: 2.4 }), FR(677, X(C1[0], C1[1]), 1.7, 0.56, 40, TYAW + 1, { cy: 2.38, ease: "push" }), FR(677, X(CRATER_X - 0.31), 1.86, 0.53, 40, 25, { cy: 1.78 }), FR(704, X(CRATER_X - 0.29), 1.78, 0.53, 40, 24, { cy: 1.76, ease: "push" })],
  15: [FR(704, NX(0.1), 1.62, 0.615, 40, 0, { cy: 1.95 }), FR(778, NX(0.1), 1.54, 0.615, 40, 0, { cy: 1.92, ease: "push" }), FR(778, NX(0.14), 1.6, 0.625, 40, 0, { cy: 2.0 }), FR(828, NX(0.14), 1.56, 0.625, 40, 0, { cy: 2.0, ease: "push" })],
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
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, Z.ease === "dive" ? smooth(u * 1.5) : g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** a shot's keys inside the picture between two hard cuts (so that a key pair never blends across a cut) */
const segKeys = (id: number, f: number): CK[] => { const [a, b] = cutAt(f, id), K = CAMS[id], q = K.filter((k) => k.f >= a && k.f <= b); const i0 = q.findIndex((k, i) => k.f === a && !(q[i + 1] && q[i + 1].f === a)); let j = q.length; if (q.length > 1 && q[j - 1].f === b && q[j - 2].f === b) j--; const r = q.slice(Math.max(0, i0), j); return r.length > 1 ? r : K; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => (hookSide(f) ? camKey(HOOK_K, clockOf(f)) : camKey(segKeys(id, f), f));
/** THE CAMERAMAN keeps BEAN's face inside the picture while he slides, falls and pops up: a sideways step (share of the picture's width) per frame of the hook / of the second crash */
const STEP1 = [0, -0.014, -0.026, -0.039, -0.051, -0.063, -0.076, -0.089, -0.102, -0.115, -0.129, -0.141, -0.142, -0.125, -0.097, -0.067, -0.037, -0.008, 0.022, 0.051, 0.08, 0.11, 0.139, 0.169, 0.2, 0.231, 0.261, 0.278, 0.274, 0.257, 0.237, 0.217, 0.196, 0.173, 0.147, 0.12, 0.094, 0.069, 0.047, 0.029, 0.015, 0.006, 0.0], STEP2 = [-0.038, -0.011, 0.015, 0.039, 0.064, 0.089, 0.114, 0.139, 0.162, 0.176, 0.179, 0.175, 0.17, 0.166, 0.163, 0.16, 0.157, 0.154, 0.152, 0.151, 0.149, 0.148, 0.147, 0.147];
export const camAt = (id: number, f0: number): Cam => {
  let c = camPlain(id, f0); const hk = hookSide(f0), f = clockOf(f0), dist = len(sub(c.look, c.pos)), [a, b] = hk ? [-60, 90] : cutAt(f0, id); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(hk ? 1 : id) && d >= 0 && d < 10 && e.f >= a && e.f < b) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  { const T0 = hk ? STEP1 : id === 4 ? STEP2 : null, q = hk ? f : f0 - 110; if (T0 && q > 0 && (id === 4 || q < T0.length)) { const i = Math.min(T0.length - 1, Math.floor(q)), k = T0[i] + ((T0[i + 1] ?? T0[i]) - T0[i]) * (q - i), F = sub(c.look, c.pos), hl = Math.hypot(F[0], F[2]), m = (2 * k * dist * Math.tan((c.fov * Math.PI) / 360) * 0.5625) / hl; c = { ...c, look: at(c.look, -F[2] * m, 0, F[0] * m), pos: at(c.pos, -F[2] * m, 0, F[0] * m) }; } }
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  if (hookSide(f)) return { cInf: 0.0009, focus: [placeOf("bean", f)![0], HEAD_Y, 0] }; const s = SHOTS[id - 1];
  if (s.place === "party") return id === 14 && f < 677 ? { cInf: 0.0006, focus: [C1[0], HEAD_Y, C1[1]] } : { cInf: id === 13 ? 0.0004 : 0.0006, focus: [CRATER_X, HEAD_Y, 0] };
  if (s.place === "bed") return { cInf: 0.0007, focus: [200, HEAD_Y, 0] }; if (s.place === "brain") return { cInf: 0.0006, focus: [400, HEAD_Y, 0] };
  if (s.place === "row") return { cInf: 0.0008, focus: [ROW[0] + (f < 499 ? 0 : f < 516 ? 4 : 8), HEAD_Y, 0] }; if (id === 9 || (id === 10 && f < BEAT.phew)) return { cInf: 0.0003, focus: [600, 2.1, -2] };
  return { cInf: f >= 302 && f < 362 ? 0.0013 : 0.0006, focus: [600, HEAD_Y, 0] };
};
