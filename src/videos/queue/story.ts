// OWNER: lead. "Queue" (WHY YOU ALWAYS PICK THE SLOW LINE). THE TWIST: with three lines yours is the fastest only one time in three, and the brain makes it worse: you do not notice whom you pass, only
// who passes you (Redelmeier & Tibshirani 1999, Nature: the next lane was a bit slower, most people swore it was faster).
// Bean Stories short, timed to ~/queue-short/voice/words.json (words.ts). TOTAL 846 frames (28.2 s); the mix is exactly MIX_SAMPLES = 1353600 samples at 48 kHz.
//
// THE PICTURE IDEA: three glowing CARPETS (yellow, turquoise, coral) glide through a toy space station toward three GATES WITH FACES. Glowing carpet + running lights = this line moves; dull carpet + sleeping
//   gate = it stands. The slowest creature in the universe, a round TURTLE, overtakes BEAN in every line and has the last laugh behind the glass.
// ONE TABLE (the section THE TABLE): MOVES (every line's speed), RIDERS (who stands where), ROUNDS (1 of 3), GATES, HOPS, TURTLE_BEATS, spinAt (the station turns), slowAt, trafficAt. Picture and sound both
//   read it: `node out/queue/cues.mjs [out.json]` prints it.
//
// PLACES (metres, world; + z = toward the lens = the way every line runs): HALL = the lines from z -16 to the gate plane z 0; z > 0 = the arrival side. CINE (200,0,0) = BEAN beside the round screen;
//   AUD (200,0,40) = the viewers seen from the screen. The long distance shots use the lines at z -6 (nothing between lens and BEAN), the gate shots stand at z -0.6.
// SAFETY + the gates G1-G7: /home/user/lookmatch/QUEUE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 846;
export const MIX_SAMPLES = 1353600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): solid from frame 0, gone at 58, before the cut 62; peak width .86 of the frame (outline included) */
export const HOOK_LINES = ["WHY YOU", "ALWAYS PICK", "*THE SLOW LINE*"];
export const HOOK_OUT = 58, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.285, HOOK_SIZE = 101, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [15, 31];
export const CAP_OFF: [number, number] = [0, 58];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts): every camera is framed so that the word lies on the plain sweater under the mittens, on a suitcase or on the floor */
export const CAP_Y: [number, number, number][] = [[0, 62, 0.8], [62, 89, 0.8], [89, 123, 0.775], [123, 160, 0.77], [160, 202, 0.81], [202, 233, 0.78], [233, 269, 0.765], [269, 299, 0.78], [299, 323, 0.76], [323, 376, 0.78], [376, 430, 0.765], [430, 455, 0.78], [455, 502, 0.765], [502, 554, 0.78], [554, 609, 0.765], [609, 631, 0.78], [631, 688, 0.8], [688, 716, 0.81], [716, 747, 0.78], [747, TOTAL + 1, 0.765]];
/** THE LOOP grid: 846 frames = 64 beats = 16 bars of 4/4 at 136.17 BPM (or 32 half-time beats at 68.1); beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (21150, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  other: WF.other, rush: 36, close: 62, wind: 92, hop: 101, land: 112, gateCut: 123, stop: WF.stops, river: 160, turn0: 203, turn1: 229, pal: WF.youre, gates: WF.with, pick: 299,
  brain: WF.and3, beam: 392, worse: WF.worse, cine: WF.scientists, aud: WF.showed, screen: WF.the4, slower: WF.slower, jealous: WF.but, sure: WF.faster2, blinkT: 609,
  pass0: WF.you4, slow0: WF.only2, slow1: 716, you: WF.you6, blink2: 732, end: WF.has, bubble: WF.happened, tell: WF.tell, labelsOff: 801,
  laugh: 806, shut: 815, loopBlink: 832, loopCut: 834, endF: TOTAL,
} as const;

export type Look = "day" | "night" | "cine";
export type Place = "hall" | "cinema";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 89, look: "day", place: "hall", light: "golden" },        // THE HOOK: the other line runs, the turtle overtakes
  { id: 2, a: 89, b: 202, look: "day", place: "hall", light: "golden" },      // SWITCH -> the gate falls asleep -> his old line runs like a river
  { id: 3, a: 202, b: 430, look: "day", place: "hall", light: "golden" },     // THE STATION TURNS (day -> night) -> PAL -> 1 IN 3 -> THE BRAIN
  { id: 4, a: 430, b: 631, look: "cine", place: "cinema", light: "golden" },  // THE TEST: the round screen, the viewers
  { id: 5, a: 631, b: 747, look: "night", place: "hall", light: "golden" },   // WHO YOU PASS -> the turtle passes HIM -> YOU!
  { id: 6, a: 747, b: TOTAL, look: "night", place: "hall", light: "golden" }, // HAPPENED TO YOU? -> the last laugh (night -> day) -> THE LOOP (hook run-up from 834)
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (cause: the whole station turns, spinAt) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [["day", "night", 207, 228, "hall"], ["night", "day", 806, 830, "hall"]];
export const CUTS = [62, 89, 123, 160, 202, 233, 269, 299, 323, 344, 358, 376, 430, 455, 502, 554, 587, 609, 631, 688, 716, 732, 747, 786, 806, 834];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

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
/** an impact SQUASH: -a at f0, springing back through 0 (use as sq: < 0 = squash) */
export const jolt = (f: number, f0: number, a = 0.1, decay = 3.6) => (f < f0 ? 0 : -a * Math.exp(-(f - f0) / decay) * Math.cos((f - f0) * 0.85));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
/** the hook runs on loop-wrapped frames (-12 .. 89) */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const HALL: V3 = [0, 0, 0], CINE: V3 = [200, 0, 0], AUD: V3 = [200, 0, 40];
export type Lane = 0 | 1 | 2;
/** the three carpets: 0 YELLOW, 1 TURQUOISE, 2 CORAL: centre x, width, from LANE_Z0 to LANE_Z1; the low flat dividers (floor lights in them) at DIV_X */
export const LANE_X = [-0.95, 0, 0.95], LANE_W = 0.78, LANE_Z0 = -15.5, LANE_Z1 = 2.6, DIV_X = [-1.425, -0.475, 0.475, 1.425];
export const LANE_COL = ["#ffc928", "#16cfc4", "#ff6a55"], LANE_NAME = ["yellow", "turquoise", "coral"];
/** THE GATES: one per lane in the plane z 0: opening w x h, the FACE block (centre y, size) over it */
export const GATE = { z: 0, d: 0.42, w: 0.95, open: 0.69, openH: 1.74, faceY: 2.17, faceH: 0.74, top: 2.58 } as const;
/** where BEAN waits in the distance shots / before a gate */
export const FAR_Z = -6, NEAR_Z = -0.62;
/** the end window: a glass half-round, WIN_W wide, WIN_H high (behind the lines) + the giant ringed planet */
export const WIN_Z = -17, WIN_W = 10, WIN_H = 5.9, PLANET: V3 = [3, 9, -62], PLANET_R = 12;
/** CINEMA: BEAN beside the round screen; the screen's centre + radius (a round diorama that faces + z) */
export const BEAN_CINE: V3 = at(CINE, -0.33, 0, 0), SCREEN_C: V3 = at(CINE, 0.85, 2.75, -3.6), SCREEN_R = 2.15;
/** AUDITORIUM: the viewers' stand points (two broad steps: row 0 on the floor, row 1 on STEP_H) */
export const STEP_H = 0.5, STEP_Z = -0.85;
export const AUD_AT = { pal: at(AUD, -0.42, 0, 0), ada: at(AUD, 0.42, 0, 0), kid: at(AUD, 0.82, STEP_H, -1.5), turtle: at(AUD, -0.1, STEP_H, -1.5) } as const;

// ================================================================ THE TABLE ================================================================
export type Folk = "bean" | "bean2" | "bean3" | "pal" | "ada" | "bo" | "kid";
export type Alien = "al1" | "al2" | "al3";
export type Who = Folk | Alien | "turtle";
export const FOLKS: Folk[] = ["bean", "bean2", "bean3", "pal", "ada", "bo", "kid"], ALIENS: Alien[] = ["al1", "al2", "al3"];
export const ALL: Who[] = [...FOLKS, ...ALIENS, "turtle"];
/** the size of a whole person; aliens / turtle: [width, height, head centre y, head radius] (m) */
export const SIZE: Record<Folk, number> = { bean: 1, bean2: 1, bean3: 1, pal: 1, ada: 0.92, bo: 0.9, kid: 0.68 };
export const CRIT: Record<Alien | "turtle", [number, number, number, number]> = { al1: [0.58, 0.55, 0.32, 0.26], al2: [0.7, 0.47, 0.27, 0.24], al3: [0.68, 0.68, 0.39, 0.27], turtle: [0.68, 0.6, 0.27, 0.2] };
/** THE TURTLE stands on her own broad flat square suitcase (width, height, depth; props draw it under her): she is always near the faces, never at anybody's hips */
export const T_CASE: V3 = [0.84, 0.3, 0.6];
export const headY = (w: Who) => (w in CRIT ? CRIT[w as Alien][2] : HEAD_Y * SIZE[w as Folk]);

/** MOVES: every line's motion [lane, f0, f1, speed m / frame, ramp-out frames (default 5; 1 = a dead stop)]; ramp-in 5 frames. The hook's entries run on the wrapped clock (-12 .. 89). */
export const MOVES: [Lane, number, number, number, number?][] = [
  [0, 10, 18, 0.02], [1, -30, 130, 0.03], [1, 36, 130, 0.03], [2, 40, 130, 0.066],                                   // HOOK: his line creeps once and dies; the OTHER one runs from the very first frame and runs faster from 36
  [1, 100, 152, 0.05, 1], [0, 157, 203, 0.082], [2, 170, 203, 0.03],                                                 // SWITCH: turquoise runs ... stops DEAD at 152; 157 his OLD line starts to run like a river
  [2, 226, 300, 0.034], [0, 376, 440, 0.052], [2, 380, 440, 0.058],                                                  // PAL: coral glides behind them; THE BRAIN: both neighbours run
  [1, 622, 690, 0.084, 8], [0, 684, 726, 0.075], [1, 690, 712, 0.012],                                               // HE PASSES four people; then one passes HIM
  [0, 740, 812, 0.024],
];
const ramp = (f: number, a: number, b: number, i: number, o: number) => (f <= a || f >= b ? 0 : Math.min(1, (f - a) / i, (b - f) / o));
const rampInt = (f: number, a: number, b: number, i: number, o: number) => { const x = Math.min(f, b) - a, L = b - a; if (x <= 0) return 0; const up = x < i ? (x * x) / (2 * i) : i / 2 + (Math.min(x, L - o) - i); return x <= L - o ? up : up + (o / 2 - ((L - x) * (L - x)) / (2 * o)); };
/** THE LINE at story frame f: s = metres travelled, v = m / frame, go 0..1 = how much it glows + how fast its floor lights run (0 = dull, stopped) */
export type LaneState = { s: number; v: number; go: number };
export const laneAt = (l: Lane, f0: number): LaneState => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0; let s = 0, v = 0;
  for (const [L, a, b, sp, out] of MOVES) { if (L !== l || (hk ? a >= 95 : a < 95)) continue; s += sp * rampInt(f, a, b, 5, out ?? 5); v += sp * ramp(f, a, b, 5, out ?? 5); }
  const g = f0 >= 269 && f0 < 376 ? roundAt(f0).lit[l] : smooth(v / 0.026); return { s, v, go: g };
};

/** 1 OF 3: three rounds [cut, the gate that wakes, its frame, the end]; WHOSE BEAN stands where */
export const ROUNDS: { a: number; lane: Lane; f: number; b: number }[] = [{ a: 323, lane: 0, f: 326, b: 344 }, { a: 344, lane: 2, f: 347, b: 358 }, { a: 358, lane: 1, f: 361, b: 376 }];
export const GATE_BEAN: Folk[] = ["bean2", "bean", "bean3"];
/** the state of the game: lit[l] 0..1, go = the winner's way 0..1 */
export const roundAt = (f: number): { lit: [number, number, number]; win: Lane | -1; go: number } => {
  if (f < 299) { const w = (a: number) => 0.9 * win(f, a, 299, 3, 6); return { lit: [w(271), w(277), w(284)], win: -1, go: 0 }; }   // (all three gates wake one after the other: hope)
  const r = ROUNDS.find((q) => f >= q.a && f < q.b); if (!r) return { lit: [0, 0, 0], win: -1, go: 0 };
  const lit: [number, number, number] = [0, 0, 0]; lit[r.lane] = smooth((f - r.f + 1) / 2.5); return { lit, win: r.lane, go: smooth((f - r.f - 1) / (r.b - r.f + 1)) };
};
/** GATES: eye 0 asleep .. 1 awake; lit 0..1 lamps; door 0 open .. 1 the glass is down; pop = a happy squash when it wakes */
export type GateState = { eye: number; lit: number; door: number; pop: number };
export const gateAt = (l: Lane, f: number): GateState => {
  const L = laneAt(l, f), pop = (e: number) => (f >= e ? Math.exp(-(f - e) / 3.2) * Math.cos((f - e) * 0.9) : 0);
  if (f >= 269 && f < 299) { const q = roundAt(f).lit[l]; return { eye: q, lit: q, door: 0, pop: pop([271, 277, 284][l]) }; }
  if (f >= 299 && f < 323) return { eye: 0.55, lit: 0.25, door: 0, pop: 0 };
  if (f >= 323 && f < 376) { const r = ROUNDS.find((q) => f >= q.a && f < q.b)!, w = r.lane === l; return { eye: w ? smooth((f - r.f + 1) / 2) : 0, lit: roundAt(f).lit[l], door: 0, pop: w ? pop(r.f) : 0 }; }
  if (f >= 806 && f < BEAT.loopCut) { if (l !== 0) return { eye: 0, lit: 0, door: 0, pop: 0 }; const u = smooth((f - 811) / 4); return { eye: 1 - u, lit: 1 - u, door: smooth((f - 812) / 3.5), pop: -0.6 * pop(BEAT.shut) }; }
  if (f >= 123 && f < 160 && l === 1) { const u = smooth((f - 150) / 4); return { eye: 1 - u, lit: 1 - u, door: 0, pop: -0.5 * pop(152) }; }
  return { eye: L.go, lit: L.go, door: 0, pop: 0 };
};

/** RIDERS: who stands on which line: [who, lane, z at frame ref, ref, from, to]: z(f) = z + the line's travel since ref (hook entries: wrapped clock) */
export type Rider = { w: Who; lane: Lane; z: number; ref: number; a: number; b: number };
const R = (w: Who, lane: Lane, z: number, ref: number, a: number, b: number): Rider => ({ w, lane, z, ref, a, b });
export const RIDERS: Rider[] = [
  // HOOK (wrapped clock): one after the other glides past BEAN, who stands: al1 (~36), al2 (~57), THE TURTLE (80)
  R("bean", 0, FAR_Z, 0, -12, 89), R("al1", 1, FAR_Z - 1.1, 0, -12, 89), R("al2", 1, FAR_Z - 2.2, 0, -12, 89), R("turtle", 1, FAR_Z - 3.55, 0, -12, 89), R("ada", 2, FAR_Z - 4.0, 0, -12, 89), R("bo", 2, FAR_Z - 5.0, 0, -12, 89), R("kid", 2, FAR_Z - 6.0, 0, -12, 89),
  // SWITCH (bean: beanSwitch)
  R("al3", 2, FAR_Z - 2.4, 101, 89, 123), R("al1", 0, FAR_Z - 3.2, 101, 89, 123), R("al2", 2, FAR_Z - 3.6, 101, 89, 123),
  // THE STOP: before the turquoise gate
  R("bean", 1, NEAR_Z, 152, 123, 160),
  // THE RIVER: his old yellow line
  R("bean", 1, FAR_Z, 160, 160, 233), R("al1", 0, FAR_Z - 0.35, 160, 160, 202), R("al3", 0, FAR_Z - 1.6, 160, 160, 202), R("turtle", 0, FAR_Z - 2.65, 160, 160, 202),
  // THE STATION TURNS
  R("pal", 0, FAR_Z - 1.5, 202, 202, 233),
  // PAL
  R("pal", 0, FAR_Z, 233, 233, 269), R("bean", 1, FAR_Z, 233, 233, 269), R("turtle", 2, FAR_Z - 4.25, 233, 233, 269),
  // THE BRAIN
  R("bean", 1, FAR_Z, 376, 376, 430), R("turtle", 0, FAR_Z - 4.0, 376, 376, 430),
  // WHO YOU PASS: five sad ones stand in the coral line, BEAN glides past them all
  R("bean", 1, FAR_Z, 688, 631, 747), R("ada", 2, FAR_Z - 4.1, 631, 631, 688), R("bo", 2, FAR_Z - 3.15, 631, 631, 688), R("al3", 2, FAR_Z - 1.75, 631, 631, 688), R("al2", 2, FAR_Z - 0.3, 631, 631, 688),
  R("turtle", 0, FAR_Z - 1.8, 688, 688, 747),
  // THE END: BEAN + PAL; the turtle glides by between their heads
  R("bean", 1, FAR_Z, 747, 747, 806), R("pal", 2, FAR_Z, 747, 747, 806), R("turtle", 0, FAR_Z - 4.25, 747, 747, 786),
];
/** (derived) the five frames in which BEAN passes a sad one (the z's meet) */
export const PASSES = (): { w: Who; f: number }[] => ["ada", "bo", "al3", "al2"].map((w) => { for (let f = 631; f < 700; f++) if (riderZ("bean", f)! >= riderZ(w as Who, f)!) return { w: w as Who, f }; return { w: w as Who, f: -1 }; });
export const riderOf = (w: Who, f0: number): Rider | undefined => { const hk = hookSide(f0), f = hk ? clockOf(f0) : f0; return RIDERS.find((r) => r.w === w && f >= r.a && f < r.b && (hk ? r.b <= 89 : r.a >= 89)); };
export const riderZ = (w: Who, f: number): number | undefined => { const r = riderOf(w, f); return r ? r.z + laneAt(r.lane, f).s - laneAt(r.lane, r.ref).s : undefined; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash]: the only leaps in the film (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number; quiet?: boolean };
export const HOPS: HopDef[] = [
  { w: "bean", f: 101, h: 0.42, n: 11, an: 8, sq: 0.17 }, { w: "bean", f: 139, h: 0.05, n: 7, an: 3, sq: 0.08, quiet: true },
  { w: "bean2", f: 334, h: 0.17, n: 8, an: 2, sq: 0.12 }, { w: "bean3", f: 352, h: 0.13, n: 5, an: 1, sq: 0.11 }, { w: "bean", f: 367, h: 0.17, n: 7, an: 2, sq: 0.12 },
  { w: "pal", f: 596, h: 0.06, n: 7, an: 2, sq: 0.12 }, { w: "ada", f: 597, h: 0.07, n: 7, an: 2, sq: 0.12 }, { w: "kid", f: 598, h: 0.09, n: 7, an: 2, sq: 0.13 },
  { w: "bean", f: 758, h: 0.05, n: 7, an: 3, sq: 0.09, quiet: true }, { w: "pal", f: 769, h: 0.06, n: 8, an: 3, sq: 0.09, quiet: true },
];
/** THE TURTLE'S BEATS: kind "pass" = level with BEAN's nose, "blink" = the slow polite blink [frame] (the calm motif) */
export const TURTLE_BEATS: { f: number; kind: "blink" | "pass" }[] = [
  { f: 24, kind: "blink" }, { f: 71, kind: "blink" }, { f: 80, kind: "pass" }, { f: 185, kind: "blink" }, { f: 194, kind: "pass" }, { f: 256, kind: "blink" }, { f: 416, kind: "blink" },
  { f: 617, kind: "blink" }, { f: 704, kind: "blink" }, { f: 715, kind: "pass" }, { f: 738, kind: "blink" }, { f: 776, kind: "blink" }, { f: 822, kind: "blink" },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what]: camera bump + dust + a thud in the sound */
export type Ev = { f: number; kick: number; id: string };
export const EVENTS: Ev[] = [
  { f: 112, kick: 1.3, id: "land" }, { f: 152, kick: 1.2, id: "stop" }, { f: 271, kick: 0.3, id: "wake" }, { f: 277, kick: 0.3, id: "wake" }, { f: 284, kick: 0.3, id: "wake" },
  { f: 326, kick: 0.6, id: "win" }, { f: 347, kick: 0.6, id: "win" }, { f: 361, kick: 0.6, id: "win" }, { f: 595, kick: 1.3, id: "sure" }, { f: 716, kick: 1.2, id: "you" }, { f: BEAT.shut, kick: 1.2, id: "shut" },
];
/** THE STATION TURNS: 0 = the sun stands free in the end window (warm day), 1 = the giant planet covers it (violet night, stars), 2 = once round: day again */
export const spinAt = (f: number): number => (hookSide(f) || f < BEAT.turn0 ? 0 : f < 806 ? glide((f - BEAT.turn0) / (BEAT.turn1 - BEAT.turn0)) : 1 + glide((f - 804) / 26));
/** 0 day .. 1 night */
export const nightAt = (f: number): number => { const s = spinAt(f); return smooth(((s < 1 ? s : 2 - s) - 0.25) / 0.55); };
/** THE SPOTLIGHT EYES of the brain shot 0..1 (they search left + right, then find the turtle) */
export const beamAt = (f: number): { k: number; x: number } => ({ k: f >= 376 && f < 430 ? smooth((f - BEAT.beam) / 5) : 0, x: k1(f, [[392, 0], [397, 0.8], [401, 0.8], [406, -0.85], [430, -0.85]]) });
/** SLOW MOTION 0..1 (688-716: the light goes down round the turtle's own round spot) */
export const slowAt = (f: number): number => win(f, 690, 716.5, 6, 0.5);

/** THE SCREEN: two lanes of round toy cars from above (disc units: x right, y up, radius 1; everybody drives UP, the picture rides with OUR car). own = the lane of our yellow car; the next lane is a bit
 *  SLOWER: its cars slide back (- y) all the time. scroll = the road's own travel */
export type TCar = { i: number; own: boolean; x: number; y: number; col: string; me?: boolean };
export const TRAFFIC_V = 0.0085;
const T_COL = ["#ff6a55", "#5a8cff", "#ff9ad0", "#9be04a", "#b98aff"];
export const trafficAt = (f: number): { cars: TCar[]; scroll: number } => {
  const g = f - 430, L = 3.1, wr = (y: number) => ((((y + L / 2) % L) + L) % L) - L / 2, cars: TCar[] = [{ i: 0, own: true, x: -0.36, y: -0.06, col: "#ffc928", me: true }, { i: 1, own: true, x: -0.36, y: 0.68, col: "#ff9ad0" }, { i: 2, own: true, x: -0.36, y: -0.8, col: "#5a8cff" }];
  for (let i = 0; i < 5; i++) cars.push({ i: 3 + i, own: false, x: 0.36, y: wr(-0.45 + i * (L / 5) - TRAFFIC_V * g), col: T_COL[i] }); return { cars, scroll: g * 0.03 };
};

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this + follow-through) ----------------
export type Costume = "bean" | "labcoat" | "pal" | "ada" | "bo" | "kid";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); arm, armUp (m);
 *  worry (px); ear 0..1; blow 0..1; eyeK 0..1 (the eyes GROW), pupil (1 = normal), cheek 0..1 */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; arm: number; armUp: number; worry: number; ear: number; blow: number; eyeK: number; pupil: number; cheek: number; costume: Costume };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, arm: 0, armUp: 0, worry: 0, ear: 0, blow: 0, eyeK: 0, pupil: 1, cheek: 0, costume: "bean", ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a MOVE track: from v0, each [f0, frames, to, anticipation, overshoot] winds up the other way, whips over, overshoots, settles */
export const mv = (f: number, v0: number, M: number[][]): number => {
  let v = v0;
  for (const [f0, d, to, an = 0.12, ov = 0.1] of M) { if (f < f0) break; const u = (f - f0) / d, D = to - v; v += D * (u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.4) * Math.cos((f - f0 - d) * 0.9)); }
  return v;
};
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft two-frame landing squash that rings out */
const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
/** where everybody stands at frame f (undefined = not in the film now) */
export const placeOf = (w: Who, f: number): V3 | undefined => { const p = groundOf(w, f); return p && w === "turtle" ? [p[0], p[1] + T_CASE[1], p[2]] : p; };
const groundOf = (w: Who, f: number): V3 | undefined => {
  if (shotAt(f).place === "cinema") {
    if (w === "bean") return f < BEAT.aud ? BEAN_CINE : undefined;
    if (f < BEAT.aud || (f >= BEAT.screen && f < BEAT.jealous)) return undefined;
    if (w === "turtle") return AUD_AT.turtle; if (f >= BEAT.blinkT) return undefined; return w in AUD_AT ? AUD_AT[w as "pal"] : undefined;
  }
  if (w === "bean" && f >= 89 && f < 123) { const u = clamp01((f - BEAT.hop) / 11); return [LANE_X[0] + (LANE_X[1] - LANE_X[0]) * (0.35 * u + 0.65 * smooth(u)), 0, FAR_Z + (f > BEAT.land ? laneAt(1, f).s - laneAt(1, BEAT.land).s : 0)]; }
  if (f >= 269 && f < 376) {
    const l = GATE_BEAN.indexOf(w as Folk), r = roundAt(f);
    if (l >= 0) { const g = r.win === l ? r.go : 0; return [LANE_X[l] * (1 - 0.45 * g), 0, NEAR_Z + 2.2 * g]; }
    if (w === "turtle" && f >= 358) return [-0.92, 0, 1.0 + 0.7 * smooth((f - 356) / 20)]; return undefined;   // (she was through long ago)
  }
  if (f >= 806 && f < BEAT.loopCut) { if (w === "bean") return [LANE_X[0], 0, NEAR_Z - 1.0 * (1 - smooth((f - 803) / 10))]; if (w === "turtle") return [LANE_X[0] + 0.86, 0, 0.75]; if (w === "ada") return [LANE_X[2] + 0.1, 0, NEAR_Z - 1.2]; return undefined; }
  const r = riderOf(w, f), z = riderZ(w, f); return r && z !== undefined && z < LANE_Z1 ? [LANE_X[r.lane], 0, z] : undefined;
};
const beanAct = (f0: number): Pose => {
  const f = hookSide(f0) ? clockOf(f0) : f0, p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p);
  const T = (g: number, k: number[][]) => k1(g, k);
  if (hookSide(f0)) {             // HOPEFUL ... the eyes follow each one that glides past ... the turtle!
    o.turn = T(f, [[-12, 0.12], [18, 0.12], [24, 0.35], [34, 0.35], [40, 0.6], [50, 0.75], [54, 0.45], [60, 0.75], [64, 0.45], [74, 0.7], [82, 0.95], [89, 0.95]]);
    o.look = [T(f, [[-12, 0.2], [16, 0.2], [21, 0.7], [30, 0.7], [38, 0.5], [46, 1], [51, 0.4], [58, 1], [62, 0.4], [80, 1], [89, 1]]), T(f, [[-12, -0.05], [38, 0.1], [62, 0.35], [89, 0.55]])];
    o.brow = T(f, [[-12, 7], [30, 7], [42, 2], [62, 9], [89, 12]]); o.wide = T(f, [[-12, 0.35], [36, 0.35], [44, 0.75], [89, 1]]); o.eyeK = T(f, [[42, 0], [62, 0.2], [80, 0.55]]);
    o.mouth = f < 38 ? "grin" : f < 62 ? "flat" : f < 74 ? "o" : "wobble"; o.mk = f < 38 ? 0.7 : 0.5; o.lean = T(f, [[-12, -0.02], [10, 0.03], [36, 0.02], [44, -0.05], [89, -0.02]]); o.neck = 0.014 * smooth((f - 40) / 8); o.tilt = T(f, [[-12, 0.03], [14, -0.04], [34, 0.05], [44, -0.05], [62, 0.05], [78, -0.07]]); return o;
  }
  if (f < 123) {                  // SWITCH: a look, the chest swells, down ... one proud hop
    o.turn = T(f, [[89, 0.6], [94, 0.75], [110, 0.6], [117, 0.05]]); o.look = [T(f, [[89, 0.9], [110, 0.6], [117, 0]]), 0.1]; o.brow = T(f, [[89, -4], [99, -6], [104, 10], [123, 6]]); o.lean = T(f, [[89, 0], [95, -0.1], [100, -0.12], [104, 0.13], [111, 0.05], [117, -0.03], [123, 0]]); o.arm = 0.03 * win(f, 99, 116, 4, 5); o.armUp = 0.05 * win(f, 101, 113, 3, 3);
    o.mouth = f < 101 ? "flat" : f < 112 ? "o" : "grin"; o.mk = f < 112 ? 0.5 : 1; o.wide = win(f, 99, 114, 3, 3); o.happy = smooth((f - 115) / 3); return o;
  }
  if (f < 160) {                  // the smile STAYS while the rest of the face dies
    const d = smooth((f - 153) / 5); o.lean = f < 152 ? 0.03 * Math.sin((f - 123) * 0.32) : 0.08 * Math.exp(-(f - 152) / 3.5) * Math.cos((f - 152) * 0.8); o.sq += jolt(f, 152, 0.07); o.happy = 1 - smooth((f - 151) / 1.5); o.brow = T(f, [[123, 6], [151, 8], [154, 12], [159, -2]]); o.mouth = "grin"; o.mk = 1; o.wide = 0.9 * smooth((f - 151) / 2); o.pitch = -0.35 * smooth((f - 152) / 5); o.look = [0, -0.55 * d]; o.eyeK = 0.25 * d; o.pupil = 1 - 0.3 * d; o.tilt = 0.05 * d; return o;
  }
  if (f < 202) {                  // SILENCE: frozen smile, only the eyes ride along with his old line; the turtle; the smile falls
    const e = smooth((f - 176) / 6); o.mouth = f < 178 ? "grin" : f < 188 ? "flat" : "wobble"; o.mk = f < 178 ? 0.9 : 0.6; o.wide = 1; o.eyeK = 0.35 + 0.3 * smooth((f - 184) / 6); o.pupil = 0.8; o.turn = -T(f, [[160, 0.1], [164, 0.25], [176, 0.4], [184, 0.75], [198, 0.95]]);
    o.look = [-T(f, [[160, 0], [165, 0.5], [170, 1], [173, 0.4], [179, 1], [183, 0.5], [196, 1]]), T(f, [[160, 0], [176, 0.05], [196, 0.55]])]; o.brow = T(f, [[160, 4], [184, 12]]); o.lean = 0.05 * e; o.tilt = -0.08 * e; o.sq = -0.03 * smooth((f - 188) / 8); return o;
  }
  if (f < 233) { const k = win(f, 204, 233, 6, 3); o.turn = T(f, [[202, -0.4], [212, 0.45], [226, 0.3]]); o.look = [T(f, [[202, -0.7], [214, 0.7], [230, 0.3]]), -0.7 * k]; o.pitch = -0.5 * k; o.wide = 0.8; o.mouth = "o"; o.mk = 0.3 * k; o.brow = 8; o.lean = T(f, [[202, 0], [210, -0.09], [224, 0.07], [232, 0]]); o.tilt = o.lean * 0.7; return o; }
  if (f < 269) {                  // PAL: it is not you. BEAN: sulky ... a sideways look ... oh?
    const h = smooth((f - 246) / 5); o.turn = T(f, [[233, 0.35], [240, -0.45], [252, -0.45], [258, -0.6]]); o.look = [T(f, [[233, 0.5], [239, -0.8], [269, -0.8]]), 0.05]; o.mouth = h > 0.5 ? "half" : "frown"; o.mk = 0.7; o.brow = T(f, [[233, -9], [246, -8], [251, 9]]); o.worry = 9 * (1 - h); o.lean = T(f, [[233, 0.07], [246, 0.05], [252, -0.04]]); o.sq = -0.03 * (1 - h); return o;
  }
  if (f < 376) return gateBean("bean", f)!;
  if (f < 430) {                  // THE BRAIN: the eyes grow into two searchlights
    const b = beamAt(f), k = smooth((f - 382) / 10); o.eyeK = 0.3 * k + 0.7 * b.k; o.wide = 1; o.turn = T(f, [[376, 0], [386, 0.1], [392, 0], [397, 0.42], [401, 0.42], [406, -0.45], [430, -0.45]]); o.look = [b.x, 0.12]; o.brow = 4 + 8 * k; o.mouth = f < 404 ? "o" : "wobble"; o.mk = 0.35; o.lean = -0.05 * Math.sign(b.x) * b.k; o.neck = 0.02 * b.k; o.sq = 0.04 * win(f, 389, 397, 3, 3); o.tilt = 0.04 * b.x; return o;
  }
  if (f < 455) { o.costume = "labcoat"; o.turn = T(f, [[430, 0.1], [437, 0.6], [444, 0.6], [449, 0]]); o.look = [T(f, [[430, 0.2], [435, 0.8], [443, 0.8], [447, 0]]), T(f, [[430, 0], [436, -0.35], [443, -0.35], [447, 0]])]; o.mouth = "grin"; o.mk = 0.8; o.brow = T(f, [[430, 3], [438, 11], [449, 6]]); o.lean = T(f, [[430, -0.04], [438, 0.06], [449, -0.02]]); o.tilt = o.lean; o.armUp = 0.03 * win(f, 434, 448, 4, 4); o.happy = win(f, 449, 456, 2, 0.5); return o; }
  if (f < 688) {                  // DREAMY: he glides past five sad people and sees nobody
    o.happy = win(f, 636, 676, 4, 4); o.mouth = "smile"; o.mk = 0.9; o.turn = T(f, [[631, -0.1], [650, -0.3], [676, -0.2]]); o.pitch = -0.4; o.look = [-0.2, -0.4]; o.lean = 0.05 * Math.sin((f - 631) * 0.17); o.tilt = -0.06 + 0.05 * Math.sin((f - 631) * 0.17 + 0.6); o.brow = 6; o.blush = 0.9; return o;
  }
  if (f < 747) {                  // the turtle passes HIM: slow ... slow ... YOU!
    const y = smooth((f - 716) / 2.5); o.turn = f < 716 ? -T(f, [[688, 0.1], [698, 0.45], [714, 0.9]]) : -0.25 * (1 - y); o.look = f < 716 ? [-T(f, [[688, 0.2], [694, 0.9], [714, 1]]), T(f, [[688, 0.1], [714, 0.6]])] : [-0.3 * (1 - y), 0.05]; o.wide = 1; o.eyeK = T(f, [[688, 0.1], [700, 0.5], [715, 0.6], [718, 1.15], [722, 1]]); o.pupil = f < 716 ? 0.9 : 0.62; o.brow = f < 716 ? 8 : T(f, [[716, 14], [724, -10]]); o.mouth = f < 700 ? "smile" : f < 716 ? "o" : "wobble"; o.mk = 0.5; o.cheek = 0.8 * y; o.blush = 1; o.neck = 0.03 * y; o.sq = 0.06 * win(f, 716, 724, 2, 4); o.tilt = f < 716 ? -0.05 * smooth((f - 700) / 8) : 0.02 * Math.sin(f * 1.8) * y; return o;
  }
  if (f < 806) { o.turn = T(f, [[747, 0.45], [754, 0.45], [760, 0], [790, 0.05], [800, 0.3]]); o.look = [T(f, [[747, 0.6], [753, 0.6], [757, 0]]), 0.03]; o.mouth = "crook"; o.mk = 0.8; o.brow = T(f, [[747, 2], [758, 11], [770, 5], [786, 10]]); o.lean = T(f, [[747, 0.05], [758, -0.05], [769, 0.03], [786, -0.05], [800, 0.02]]); o.tilt = o.lean * 1.2; o.shrug = 0.03 * win(f, 757, 770, 4, 5); return o; }
  // THE LAST LAUGH: first at the gate, chest out, eyes shut with pride ... the glass; one eye; the turtle
  const s = smooth((f - 815) / 2); o.happy = 1 - smooth((f - 814) / 1.5); o.lean = f < 815 ? T(f, [[806, 0.09], [811, -0.07]]) : -0.07 + 0.13 * Math.exp(-(f - 815) / 3) * Math.cos((f - 815) * 0.8); o.sq = 0.05 * win(f, 807, 816, 4, 1) + jolt(f, 815, 0.09); o.mouth = f < 815 ? "grin" : f < 822 ? "o" : "wobble"; o.mk = f < 815 ? 1 : 0.4; o.wide = s; o.eyeK = 0.5 * s; o.brow = T(f, [[806, 9], [815, 12], [828, 8]]); o.turn = T(f, [[806, 0], [817, 0], [821, 0.45]]); o.look = [T(f, [[815, 0], [817, 0.9]]), T(f, [[815, -0.3], [818, 0.65]])]; o.pitch = T(f, [[806, -0.4], [815, -0.2], [820, 0.35]]); return o;
};
/** 1 OF 3: the three versions of BEAN */
const gateBean = (w: Folk, f: number): Pose | null => {
  const l = GATE_BEAN.indexOf(w); if (l < 0 || f < 269 || f >= 376) return null; const o = P0(placeOf(w, f)!), r = roundAt(f), R0 = ROUNDS.find((q) => f >= q.a && f < q.b);
  if (!R0) {                      // hope: each one bounces when his gate wakes; 299 the eyes run from gate to gate
    const wk = [271, 277, 284][l], u = f < 299 ? win(f, wk, wk + 14, 2, 6) : 0; o.mouth = "grin"; o.mk = 0.6 + 0.4 * u; o.brow = 6 + 6 * u; o.wide = 0.6; o.sq = 0.05 * u; o.pitch = -0.4 * u; o.look = [0, -0.4 * u]; o.tilt = 0.05 * (l - 1);
    if (f >= 299) { o.look = [k1(f, [[299, 0], [303, -1], [308, -1], [311, 0.2], [313, 1], [319, 1], [322, 0]]), -0.25]; o.turn = 0.35 * o.look[0]; o.mouth = "purse"; o.wide = 0.85; o.eyeK = 0.25; } return o;
  }
  if (R0.lane === l) { const g = smooth((f - R0.f) / 3); o.happy = g; o.mouth = "grin"; o.mk = 1; o.brow = 6 + 8 * g; o.lean = 0.09 * Math.sin((f - R0.f) * 0.45) * g; o.tilt = o.lean; o.arm = 0.04 * g; o.armUp = 0.05 * g; o.hop = 0.1 * smooth((r.go - 0.55) / 0.3); return o; }   // (the winner FLOATS out: first under the arch, then up)
  const d = smooth((f - R0.f - 2) / 5), sd = Math.sign(R0.lane - l); o.turn = 0.7 * sd * smooth((f - R0.f) / 3); o.look = [0.9 * sd * smooth((f - R0.f + 1) / 2), 0.2]; o.mouth = "frown"; o.mk = d; o.brow = -4 * d; o.worry = 10 * d; o.sq = -0.05 * d; o.lean = -0.05 * sd * d; o.wide = 0.5; o.pitch = 0.3 * d; return o;
};
const palAct = (f: number): Pose => {
  const p = placeOf("pal", f); if (!p) return OFF; const o = P0(p, { costume: "pal", mouth: "smile", mk: 0.4 });
  if (f < 233) { o.look = [0.4, -0.5]; o.turn = 0.3; o.wide = 0.5; o.pitch = -0.4; o.mouth = "o"; o.mk = 0.2; return o; }
  if (f < 269) { o.turn = k1(f, [[233, 0], [238, 0.5], [256, 0.5], [262, 0.15]]); o.look = [k1(f, [[233, 0.2], [237, 0.8], [256, 0.8], [260, 0]]), 0.03]; o.brow = k1(f, [[233, 0], [240, 8], [246, 3]]); o.tilt = -0.06 * win(f, 240, 262, 4, 5); o.lean = 0.04 * win(f, 238, 262, 5, 5); o.lidL = o.lidR = 0.2; o.happy = win(f, 247, 256, 2, 2); return o; }
  if (f < 631) return viewer("pal", f, o);
  o.turn = k1(f, [[747, -0.5], [757, -0.5], [765, 0], [800, -0.2]]); o.look = [k1(f, [[747, -0.7], [757, -0.7], [762, 0]]), 0.03]; o.brow = k1(f, [[747, 3], [766, 10], [780, 4]]); o.happy = win(f, 766, 779, 2, 3); o.mouth = f < 764 ? "half" : "grin"; o.mk = 0.7; o.lean = k1(f, [[747, -0.03], [768, 0.05], [786, -0.03], [798, 0.04]]); o.tilt = o.lean; return o;
};
/** THE VIEWERS: calm ... then more and more jealous of the next lane. It is on the RIGHT of the disc = on THEIR right = SCREEN-LEFT for us, who look at them from the screen: everybody leans to screen-left */
const viewer = (w: Who, f: number, o: Pose): Pose => {
  const i = ["pal", "ada", "kid"].indexOf(w), j = f < 502 ? 0 : k1(f, [[554 + i, 0.05], [563 + i, 0.35], [571, 0.35], [578 + i, 0.65], [587, 0.7], [594, 0.7], [597, 1.1], [602, 1], [609, 1]]);
  const w0 = win(f, 455, 520, 6, 2), g = Math.sin((f - 459 - 1.5 * i) * 0.224), s0 = Math.sign(g) * Math.pow(Math.abs(g), 0.6) * w0;   // (the test: all heads follow the cars left, right, left, like at a tennis match)
  o.wide = 0.5 + 0.5 * j; o.eyeK = 0.65 * j; o.lean = f < 502 ? 0.045 * s0 : -0.2 * j; o.tilt = f < 502 ? 0.05 * s0 : -0.14 * j; o.turn = f < 502 ? 0.55 * s0 : -0.65 * j; o.look = f < 502 ? [0.9 * s0, 0.08] : [-0.95 * j, 0.05]; o.mouth = f < 502 ? (i % 2 ? "smile" : "flat") : j < 0.5 ? "flat" : j < 0.95 ? "wobble" : "o"; o.mk = 0.5; o.brow = f < 502 ? 4 : j < 0.95 ? -8 * j : 12; o.cheek = 0.5 * j; o.blush = 0.6 + 0.4 * j; return o;
};
const familyAct = (w: "ada" | "bo" | "kid", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p, { costume: w, mouth: "smile", mk: 0.4 }); if (shotAt(f).id === 4) return viewer(w, f, o);
  const i = w === "ada" ? 0 : w === "bo" ? 1 : 2, r = riderOf(w, f), go = r ? laneAt(r.lane, f).go : 0;
  if (f >= 631 && f < 747) { o.mouth = "frown"; o.mk = 0.7; o.worry = 9; o.lidL = o.lidR = 0.3; o.pitch = 0.25; const u = PASS_F[w] ?? 0, s = win(f, u - 6, u + 26, 6, 6); o.turn = -0.75 * s; o.look = [-0.9 * s, 0.05]; o.sq = -0.03; o.brow = 7 * s; return o; }   // (sad; the heads turn after BEAN)
  o.lidL = o.lidR = go > 0.5 ? 0.12 : 0.38; o.mouth = go > 0.5 ? "smile" : "flat"; o.lean = -0.04 * go + 0.03 * Math.sin(f * 0.16 + i * 2); o.tilt = 0.04 * Math.sin(f * 0.13 + i); o.turn = -0.25 * go; o.look = [-0.5 * go, 0.05]; return o;
};
const alienAct = (w: Alien, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p, { mouth: "smile", mk: 0.6, wide: 0.7 }); 
  const i = ALIENS.indexOf(w), r = riderOf(w, f), go = r ? laneAt(r.lane, f).go : 0;
  if (f >= 631 && f < 747) { o.mouth = "frown"; o.lidL = o.lidR = 0.35; const u = PASS_F[w] ?? 0, s = win(f, u - 6, u + 26, 6, 6); o.turn = -0.8 * s; o.look = [-0.9 * s, 0]; o.sq = -0.05; return o; }
  o.lean = 0.06 * Math.sin(f * 0.2 + i * 2) * (0.4 + 0.6 * go); o.sq = 0.03 * Math.sin(f * 0.4 + i) * go; o.turn = -0.3 * go; o.look = [-0.4 * go, 0]; if (go < 0.3) { o.lidL = o.lidR = 0.3; o.mouth = "flat"; } return o;
};
/** THE TURTLE: calm, polite, never in a hurry; she looks at BEAN when she is level with him, blinks slowly, looks ahead again */
const turtleAct = (f: number): Pose => {
  const p = placeOf("turtle", f); if (!p) return OFF; const o = P0(p, { mouth: "smile", mk: 0.6, wide: 0.55, lidL: 0.16, lidR: 0.16 }), g = hookSide(f) ? clockOf(f) : f, b = placeOf("bean", f), sd = b ? Math.sign(b[0] - p[0]) : 0;
  let near = 0, lid = 0; for (const e of TURTLE_BEATS) { if (e.kind !== "blink" || hookSide(f) !== e.f < 89) continue; near = Math.max(near, win(g, e.f - 10, e.f + 13, 6, 6)); lid = Math.max(lid, lidEnv(g, e.f, 3, 3, 4)); }
  const cam = (g >= 609 && g < 631) || (g >= 732 && g < 747) || (g >= 816 && g < 834); o.turn = cam ? 0 : 0.6 * sd * near; o.look = cam ? [0, 0] : [0.8 * sd * near, -0.35 * near]; o.lidL = Math.max(o.lidL, lid); o.lidR = Math.max(o.lidR, lid);
  if (g >= 806 && g < 834) { o.turn = -0.5 * (1 - smooth((g - 815) / 4)); o.look = [-0.7 * (1 - smooth((g - 814) / 3)), -0.2 * (1 - smooth((g - 814) / 3))]; }
  o.hop = 0.012 * Math.abs(cycSin(f, 1)); o.lean = 0.03 * cycSin(f, 0.5); o.tilt = 0.05 * near; o.mk = 0.6 + 0.4 * lid; return o;
};
const PASS_F: Partial<Record<Who, number>> = Object.fromEntries(PASSES().map((q) => [q.w, q.f]));
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [8, 34, 95, 126, 220, 262, 304, 380, 433, 694, 752, 774, 792], pal: [216, 243, 266, 462, 484, 557, 575, 752, 784, 797], ada: [40, 75, 130, 468, 492, 560, 640, 663], bo: [55, 175, 474, 495, 640, 660], kid: [48, 80, 470, 499, 650], al1: [18, 47, 170, 384], al2: [28, 58, 100, 210, 478, 390, 648], al3: [96, 118, 140, 398, 656] };
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000; let o: Pose;
  if (who === "bean") o = beanAct(f); else if (who === "bean2" || who === "bean3") o = gateBean(who, f) ?? OFF; else if (who === "pal") o = palAct(f); else if (who === "turtle") o = turtleAct(f); else if (who === "ada" || who === "bo" || who === "kid") o = familyAct(who, f); else o = alienAct(who, f);
  if (!o.on) return o;
  if (!hookSide(f)) for (const h of HOPS) if (h.w === who) { const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += q.sq; }
  const lb = (b: number) => { o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); };
  if (hookSide(f) && who === "bean") lb(lidEnv(clockOf(f), wrapF(BEAT.loopBlink) + 4, 2, 2, 2));
  if (o.happy < 0.1) for (const p of BL[who] ?? []) lb(lidEnv(f, p));
  // everybody RIDES: a start pushes them back, a stop tips them forward
  const r = riderOf(who, f); if (r) { const v = laneAt(r.lane, f).v, v0 = laneAt(r.lane, Math.max(hookSide(f) ? -1e9 : r.a, f - 3)).v, d = hookSide(f) ? 0 : Math.max(-0.05, Math.min(0.05, v - v0)); o.sq += 0.5 * Math.min(0, -Math.abs(d)); }
  o.sq += 0.007 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};
/** who CAN be in shot id (overlays keep off their faces) */
export const inShot = (id: number): Who[] => (id === 4 ? ["bean", "pal", "ada", "kid", "turtle"] : id === 3 ? ["bean", "bean2", "bean3", "pal", "al1", "al2", "al3", "turtle"] : id === 6 ? ["bean", "pal", "ada", "al1", "turtle", "al2", "bo", "kid"] : ["bean", "ada", "bo", "kid", "al1", "al2", "al3", "turtle"]);
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
/** the ending's windows: the bubble 752-801 (settled on "happened" 758), TELL ME 786-801 (it pops ON the cut + the word "Tell" 786, settled at 790: the picture before has the sweaters there), all gone at 806 */
export const BUB_WIN: [number, number] = [752, 805], TELL_WIN: [number, number] = [786, 805];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 5, BEAT.labelsOff, 4), bob: f > 791 && f < 805 ? Math.abs(Math.sin(((f - 791) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const QU_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  // hall
  floor: "#7a5cc8", floorHi: "#a98af0", shell: "#ffe9d2", shellDk: "#e8b9a8", rib: "#ff9c6a", trimC: "#fff6e6", wallA: "#ff8f7a", wallB: "#8a6ae8", lampW: "#ffd98a", planter: "#ff7fa6", planterDk: "#c94a80", leaf: "#2fc48a", leafHi: "#8df0a0", leafDk: "#148a78",
  planetA: "#ff9a6a", planetB: "#ff6f9a", planetC: "#ffd28a", ring: "#ffe6b0", star: "#fff3c8", shuttle: ["#ffd23a", "#5ad8e8", "#ff8ab0"],
  yellow: "#ffc928", turq: "#16cfc4", coral: "#ff6a55", yellowDk: "#b8862a", turqDk: "#2a8a94", coralDk: "#a84a5a",
  gateWhite: "#fff4e2", glass: "#bff4ff",
  // cinema
  dome: "#2c1f78", domeHi: "#4a36b0", screenRim: "#ffb52a", roadA: "#4a4aa8", roadB: "#3a3a90", dash: "#fff0c8", step: "#7a3fb8", stepHi: "#c06ae0",
  // turtle
  tSkin: "#7fe08a", tSkinDk: "#3fae72", tShell: "#5a4ae0", tShellDk: "#3a2ab0", tStar: "#ffe27a", tCase: "#ff7a4a", tCaseDk: "#c94a3a", tBlush: "#ff9a8a",
  // aliens [body, shade, belly / light]
  al1: ["#ff9ad0", "#d85aa8", "#ffd6ee"], al2: ["#6ac8ff", "#3a8ae0", "#d2f1ff"], al3: ["#ffb03a", "#e07a28", "#ffe6a8"],
  // overlays
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH, so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, T = Math.tan((fov * Math.PI) / 360), d = h / (2 * T), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * T), pt = phi - psi, C: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: C, look: [C[0] - Math.sin(a) * Math.cos(pt) * d, C[1] + Math.sin(pt) * d, C[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
/** a point on a line, x offset from its centre (screen-right) */
const LN = (l: Lane, x = 0, z = FAR_Z): V3 => [LANE_X[l] + x, 0, z];
/** THE HOOK camera (wrapped clock -12 .. 89) */
const HOOK_CAM: CK[] = [FR(-12, LN(0, 0.36), 1.27, 0.56, 50, 4, { cy: 2.1 }), FR(12, LN(0, 0.37), 1.28, 0.56, 50, 4, { cy: 2.1 }), FR(33, LN(0, 0.45), 1.44, 0.53, 50, 2, { cy: 2.15, ease: "in" }), FR(62, LN(0, 0.45), 1.42, 0.53, 50, 1, { cy: 2.15 }),
  FR(62, LN(0, 0.42), 1.57, 0.4, 46, -25, { cy: 2.15 }), FR(89, LN(0, 0.44), 1.54, 0.4, 46, -27, { cy: 2.1 })];
export const CAMS: Record<number, CK[]> = {
  2: [FR(89, LN(0, 0.12), 1.54, 0.5, 50, 12, { cy: 1.75 }), FR(101, LN(0, 0.16), 1.5, 0.5, 50, 10, { cy: 1.72 }), FR(113, LN(1, 0), 1.5, 0.5, 50, 6, { cy: 1.7, ease: "in" }), FR(123, LN(1, 0), 1.46, 0.5, 50, 5, { cy: 1.7 }),
    FR(123, LN(1, 0, NEAR_Z), 1.68, 0.615, 34, 0, { cy: 1.42 }), FR(152, LN(1, 0, NEAR_Z), 1.6, 0.63, 34, 0, { cy: 1.42, ease: "push" }), FR(160, LN(1, 0, NEAR_Z), 1.58, 0.63, 34, 0, { cy: 1.42 }),   // THE GATE over him falls asleep
    FR(160, LN(1, -0.44), 1.57, 0.5, 46, 13, { cy: 2.0 }), FR(202, LN(1, -0.42), 1.48, 0.5, 46, 16, { cy: 2.0, ease: "push" })],                                             // THE RIVER
  3: [FR(202, LN(1, -0.2), 1.56, 0.67, 36, 9, { cy: 0.8 }), FR(233, LN(1, -0.24), 1.54, 0.67, 36, 1, { cy: 0.8, ease: "push" }),                                   // THE PLANET slides over the sun
    FR(233, LN(1, -0.475), 1.6, 0.5, 44, -21, { cy: 1.65 }), FR(269, LN(1, -0.475), 1.56, 0.5, 44, -23, { cy: 1.65 }),                                               // PAL + BEAN, the turtle between them
    FR(269, LN(1, 0, NEAR_Z), 3.3, 0.42, 40, -5, { cy: 2.4 }), FR(287, LN(1, 0, NEAR_Z), 3.2, 0.42, 40, -2, { cy: 2.4 }), FR(299, LN(1, 0, NEAR_Z), 1.6, 0.6, 40, 0, { cy: 1.6, ease: "in" }),                          // three gates wake, one BEAN before each
    FR(299, LN(1, 0, NEAR_Z), 1.16, 0.485, 60, 8, { cy: 1.45 }), FR(323, LN(1, 0, NEAR_Z), 1.1, 0.48, 60, 4, { cy: 1.45, ease: "push" }),
    FR(323, LN(1, 0, NEAR_Z), 3.24, 0.42, 40, 7, { cy: 2.7 }), FR(344, LN(1, 0, NEAR_Z), 3.18, 0.42, 40, 6, { cy: 2.7, ease: "push" }),                             // 1 of 3, three times
    FR(344, LN(1, 0.0, NEAR_Z), 3.24, 0.42, 40, -4, { cy: 2.5 }), FR(358, LN(1, 0.0, NEAR_Z), 3.18, 0.42, 40, -3, { cy: 2.7, ease: "push" }),
    FR(358, LN(1, 0.0, NEAR_Z), 3.24, 0.42, 40, -7, { cy: 2.7 }), FR(376, LN(1, 0.0, NEAR_Z), 3.18, 0.42, 40, -5, { cy: 2.7, ease: "push" }),
    FR(376, LN(1, -0.16), 1.3, 0.64, 48, 6, { cy: 1.75 }), FR(430, LN(1, -0.13), 1.04, 0.61, 48, 11, { cy: 1.8, ease: "push" })],                                         // THE BRAIN: the push
  4: [FR(430, at(BEAN_CINE, 0.2, 0, 0), 1.2, 0.62, 56, -6, { cy: 1.42 }), FR(455, at(BEAN_CINE, 0.2, 0, 0), 1.12, 0.62, 56, -1, { cy: 1.42 }),
    FR(455, at(AUD, 0.03, 0, 0), 1.6, 0.5, 48, 0, { cy: 2.15 }), FR(502, at(AUD, 0.03, 0, 0), 1.54, 0.5, 48, 3, { cy: 2.15 }),
    FR(502, SCREEN_C, 4.0, 0.47, 34, -7, { hy: 0, cy: 0.5 }), FR(527, SCREEN_C, 3.3, 0.47, 34, -2, { hy: 0, cy: 0.35, ease: "in" }), FR(554, SCREEN_C, 3.2, 0.47, 34, -1, { hy: 0, cy: 0.33, ease: "push" }),
    FR(554, at(AUD, 0, 0, 0), 1.57, 0.5, 44, 3, { cy: 2.15 }), FR(587, at(AUD, -0.08, 0, 0), 1.55, 0.5, 44, 0, { cy: 2.15, ease: "push" }),
    FR(587, at(AUD, -0.14, 0, 0), 1.6, 0.5, 58, 0, { cy: 2.2 }), FR(609, at(AUD, -0.18, 0, 0), 1.58, 0.5, 58, 2, { cy: 2.2 }),
    FR(609, at(AUD_AT.turtle, 0, T_CASE[1], 0), 1.04, 0.58, 40, 8, { hy: 0.28, cy: 0.5 }), FR(631, at(AUD_AT.turtle, 0, T_CASE[1], 0), 0.92, 0.57, 40, 3, { hy: 0.28, cy: 0.45, ease: "push" })],
  // (631 .. 732: the camera RIDES with BEAN: rideZ)
  5: [FR(631, LN(1, 0.41, 0), 1.6, 0.5, 48, 4, { cy: 2.3 }), FR(688, LN(1, 0.41, 0), 1.55, 0.5, 48, 3, { cy: 2.25, ease: "push" }),
    FR(688, LN(1, -0.42, 0), 1.5, 0.41, 46, 12, { cy: 2.0 }), FR(716, LN(1, -0.38, 0), 1.38, 0.39, 46, 16, { cy: 1.95, ease: "push" }),
    FR(716, LN(1, 0, 0), 0.98, 0.58, 62, 0, { cy: 1.3 }), FR(732, LN(1, 0, 0), 0.86, 0.575, 62, 0, { cy: 1.3, ease: "push" }),
    FR(732, [0, 0, 0], 1.12, 0.57, 40, 17, { hy: 0.28, cy: 0.6 }), FR(747, [0, 0, 0], 1.02, 0.57, 40, 13, { hy: 0.28, cy: 0.6, ease: "push" })],
  6: [FR(747, LN(1, 0.475), 1.6, 0.5, 44, 20, { cy: 1.95 }), FR(786, LN(1, 0.475), 1.56, 0.5, 44, 23, { cy: 1.95 }),
    FR(786, LN(1, 0.425), 1.62, 0.45, 56, -10, { cy: 1.6 }), FR(806, LN(1, 0.475), 1.6, 0.45, 56, -7, { cy: 1.6 }),
    FR(806, LN(0, 0.42, NEAR_Z), 2.0, 0.5, 23, -1, { cy: 1.9 }), FR(834, LN(0, 0.42, NEAR_Z), 1.9, 0.5, 23, -1, { cy: 1.9, ease: "push" })],                           // THE LAST LAUGH
};
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** TRAVEL, LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - A.f, u = (f - A.f) / n, g = Z.ease === "in" ? smooth(u) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(A.look, Z.look, g), dA = sub(A.pos, A.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Z.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Z.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** the riding cameras of shot 5: with BEAN (631-732), then at the turtle (732-747) */
const rideZ = (f: number): V3 => (f >= 631 && f < 732 ? [0, 0, riderZ("bean", f) ?? 0] : f >= 732 && f < 747 ? placeOf("turtle", f) ?? [0, 0, 0] : [0, 0, 0]);
export const camAt = (id: number, f: number): Cam => {
  const hk = id === 1 || (id === 6 && f >= BEAT.loopCut); let c = hk ? camKey(HOOK_CAM, clockOf(f)) : camKey(CAMS[id], f); const r = rideZ(f); if (id === 5) c = { ...c, pos: at(c.pos, ...r), look: at(c.look, ...r) };
  if (f >= BEAT.hop && f < BEAT.land) { const y = 0.9 * poseAt("bean", f / FPS).hop; c = { ...c, pos: at(c.pos, 0, y, 0), look: at(c.look, 0, y, 0) }; }   // (the lens goes up with THE HOP)
  const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (!hk && d >= 0 && d < 10 && shotAt(e.f).id === id) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  return s ? { ...c, look: at(c.look, 0, -s * dist, 0), pos: at(c.pos, 0, -s * dist * 0.35, 0) } : c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing; the turtle stays readable */
export const dofAt = (f: number): { cInf: number; focus: V3; grade?: number } => {
  if (f >= 502 && f < 554) return { cInf: 0, focus: SCREEN_C };
  const g = hookSide(f) ? clockOf(f) : f, w: Who = (g >= 609 && g < 631) || (g >= 732 && g < 747) ? "turtle" : g >= 455 && g < 609 ? "pal" : "bean", p = placeOf(w, f) ?? [0, 0, FAR_Z];
  return { cInf: w === "turtle" ? 0.008 : g >= 269 && g < 376 ? 0.001 : g >= 716 && g < 732 ? 0.008 : 0.003, focus: at(p, 0, headY(w), 0) };
};
