// "Sandwich" (WHY MOM'S FOOD TASTES BETTER). While you make your own food your brain already eats it in your mind, so the real first bite is old news; mom's sandwich is brand new.
// Bean Stories short, timed to words.ts. TOTAL 828 frames (27.6 s); the mix is exactly MIX_SAMPLES = 1324800 samples at 48 kHz.
//
// THE PICTURE IDEA: the sandwiches are actors: BEAN's own one is tired and grey, MOM's identical one is a proud little star. Inside BEAN's head stands a tiny diner: MINI is its only guest, see-through ghost
//   sandwiches land on his table on every stacking beat. RUNNING GAG + LAST LAUGH: a totally calm CAPYBARA at the end of the table.
// ONE TABLE: SHOTS / viewsAt (what is on screen), LANDS (the stacking), sandsAt (every sandwich), BOWL + candiesAt, capyAt, HOPS, EVENTS, poseAt. Picture and sound both read it:
//   `node out/sandwich/cues.mjs [out.json]` prints it.
// PLACES (metres; the lens looks along - z): T (0, 0, 0) = the picnic terrace, D (200, 0, 0) = the diner in BEAN's head, L (400, 0, 0) = the candy study. People stand at z = 0 BEHIND a long table (z .32 .. 1.02).
// SAFETY + gates: projects/sandwich-short/SANDWICH_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 828;
export const MIX_SAMPLES = 1324800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["WHY MOM'S", "FOOD TASTES", "*BETTER*"];
export const HOOK_OUT = 72, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.285, HOOK_SIZE = 108, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [29, 52];
export const CAP_OFF: [number, number] = [0, 78];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 78, 0.8], [78, 137, 0.755], [137, 206, 0.81], [206, 243, 0.8], [243, 311, 0.81], [311, 339, 0.805], [339, 444, 0.81], [444, 511, 0.81], [511, 627, 0.81], [627, 681, 0.81], [681, 721, 0.805], [721, TOTAL + 1, 0.81]];
/** THE LOOP grid: 828 frames = 64 beats = 16 bars of 4/4 at 139.13 BPM (or 32 half-time beats); beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (20700, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  land0: 3, hop0: 22, bite0: 28, melt: 33, mom: WF.mom,
  same: WF.same2, bread: WF.bread, cheese: WF.cheese, twins: 126, but: WF.but, yawn: 152, boring: WF.boring, fall: 169, capy1: 189, blink1: 195,
  weird: WF.now, sunGo: 212, dusk: 228, think: WF.scientists, eye: 266, iris0: 272, iris1: 286, split0: WF.you, make: WF.make, it: WF.it3,
  study: WF.in, shut: WF.people, cloud: 371, imagined: WF.imagined, thirty: WF.thirty, burp: 424, pop: 437, bowl0: 444, bowlLand: 452, ate: WF.ate, less: WF.less, offended: 480,
  first: WF.so, rise: 524, freeze: 538, diner2: 552, ghostLast: 568, bored: WF.bored, chew: 608,
  but2: WF.but2, doors: 634, enter: 641, arrive: 670, split1: WF.brand, bite2: 693, new: WF.new,
  end: WF.has, bubble: WF.happened, tell: WF.tell, labelsOff: 776, gone: 780, turn: 787, capy2: 796, look: 801, blink2: 807, loopCut: 815, endF: TOTAL,
} as const;

export type Look = "gold" | "dusk" | "diner" | "dim" | "warm" | "lab";
export type Place = "terrace" | "diner" | "lab";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
/** the shots by id. Two of them can be on screen at once (viewsAt): 4 opens inside 3, 7 shares the picture with 9 */
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 78, look: "gold", place: "terrace", light: "golden" },      // THE HOOK
  { id: 2, a: 78, b: 206, look: "gold", place: "terrace", light: "golden" },    // SAME BREAD, SAME CHEESE -> BORING -> the capybara blinks
  { id: 3, a: 206, b: 339, look: "gold", place: "terrace", light: "golden" },   // THE WEIRD PART (gold -> dusk) -> he stacks -> into his eye
  { id: 4, a: 272, b: 339, look: "diner", place: "diner", light: "golden" },    // THE DINER in his head
  { id: 5, a: 339, b: 511, look: "lab", place: "lab", light: "golden" },        // THE STUDY
  { id: 6, a: 511, b: 627, look: "dusk", place: "terrace", light: "golden" },   // THE FIRST BITE (511 - 552, 608 - 627)
  { id: 7, a: 552, b: 721, look: "diner", place: "diner", light: "golden" },    // BORED (552 - 608) -> MOM'S SANDWICH enters (627 - 681) -> NEW (681 - 721)
  { id: 8, a: 721, b: TOTAL, look: "gold", place: "terrace", light: "golden" }, // HAPPENED TO YOU? -> the last laugh -> THE LOOP (hook run-up from 815: hookSide)
  { id: 9, a: 681, b: 721, look: "dusk", place: "terrace", light: "golden" },   // NEW, the real BEAN (dusk -> gold)
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1]. Causes: the sun goes behind the mountain; the lamps sink with BORED; the doors let the warm light in; the bite brings the sun back */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[3, "gold", "dusk", 214, 231], [7, "diner", "dim", 590, 597], [7, "dim", "warm", 634, 648], [9, "dusk", "gold", 696, 705]];
/** every hard change of picture */
export const CUTS = [46, 78, 137, 189, 206, 243, 286, 311, 339, 383, 444, 480, 511, 552, 608, 627, 681, 721, 780, 796, 815];
export type View = { id: number; clip: "full" | "iris" | "top" };
/** what is on screen, bottom -> top */
export const viewsAt = (f: number): View[] => {
  const v = (id: number, clip: View["clip"] = "full"): View => ({ id, clip });
  if (f >= TOTAL || f < 78) return [v(1)]; if (f < 206) return [v(2)]; if (f < BEAT.iris0) return [v(3)]; if (f < BEAT.iris1) return [v(3), v(4, "iris")]; if (f < BEAT.split0) return [v(4)]; if (f < 339) return [v(4), v(3, "top")];
  if (f < 511) return [v(5)]; if (f < 552) return [v(6)]; if (f < 608) return [v(7)]; if (f < 627) return [v(6)]; if (f < 681) return [v(7)]; if (f < 721) return [v(7), v(9, "top")]; return [v(8)];
};
/** the split picture's seam (fraction of the height; 0 = not there yet) */
export const seamAt = (f: number) => (f >= 311 && f < 339 ? 0.5 * whip(f, 310, 6, 0, 0.05) : f >= 681 && f < 721 ? 0.5 : 0);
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
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
/** the hook runs on loop-wrapped frames (-13 .. 78) */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
/** the hard cuts around f for shot id (4 opens at 272 and is not cut at 286) */
export const cutAt = (f: number, id?: number): [number, number] => { let a = 0, b: number = TOTAL; for (const c of CUTS) { if (id === 4 && c === 286) continue; if (c <= f) a = c; else { b = c; break; } } return id === 4 ? [Math.max(a, 272), b] : [a, b]; };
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
export const TERR: V3 = [0, 0, 0], DIN: V3 = [200, 0, 0], LAB: V3 = [400, 0, 0];
/** THE TABLES: x from, x to, z back, z front, top */
export const TABLE = { x0: -2.0, x1: 1.72, z0: 0.32, z1: 1.02, top: 0.72 };
export const DTABLE = { x0: -0.98, x1: 0.98, z0: 0.32, z1: 0.98, top: 0.72 };
export const LTABLE = { x0: -1.5, x1: 1.5, z0: 0.34, z1: 1.04, top: 0.72 };
/** where a sandwich stands (on its plate) */
export const PT = 0.752, PZ = 0.62;
/** THE CAPYBARA sits behind the right END of the long table (all through the film) */
export const CAPY: V3 = [1.2, 0.72, 0.02];
/** the double doors of the diner (centre x, z of the wall, the stage's top + front) */
export const DOOR = { x: 0.42, z: -4.4, w: 1.7, h: 2.15, stage: 0.2, front: -3.1 };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mom" | "pal" | "mini";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "mom", "pal", "mini"], ALL: Who[] = FOLKS;
export const SIZE: Record<Folk, number> = { bean: 1, mom: 1, pal: 1, mini: 1 };
export const inShot = (id: number): Who[] => (id === 1 || id === 2 || id === 8 ? ["mom", "bean"] : id === 4 || id === 7 ? ["mini"] : id === 5 ? ["pal"] : ["bean"]);
/** where everybody stands at frame f (undefined = not in the film now) */
export const placeOf = (w: Who, f0: number): V3 | undefined => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0;
  if (w === "bean") return hk ? (f < 46 ? [-0.31, 0, 0] : [-0.365, 0, -0.55]) : f < 137 ? [-0.44, 0, 0] : f < 189 ? [-0.02, 0, 0] : f < 206 ? undefined : f < 243 ? [0.36, 0, 0] : f < 339 ? [0, 0, 0] : f < 511 ? undefined : f < 721 ? [0, 0, 0] : f < 780 ? [-0.43, 0, 0] : f < 796 ? [-0.41, 0, 0] : undefined;
  if (w === "mom") return hk ? (f < 46 ? [0.45, 0, -0.62] : [0.35, 0, 0]) : f < 137 ? [0.44, 0, 0] : f >= 721 && f < 796 ? [f < 780 ? 0.43 : 0.41, 0, 0] : undefined;
  if (w === "pal") return f >= 339 && f < 511 ? LAB : undefined;
  return f >= BEAT.iris0 && f < 339 ? DIN : f >= 552 && f < 627 ? at(DIN, -0.17, 0, 0) : f >= 627 && f < 681 ? at(DIN, -0.36, 0, 0) : f >= 681 && f < 721 ? DIN : undefined;
};
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: 126, h: 0.05, n: 7, an: 2, sq: 0.1 }, { w: "mom", f: 126, h: 0.05, n: 7, an: 2, sq: 0.1 },
  { w: "bean", f: 318, h: 0.08, n: 8, an: 3, sq: 0.13 }, { w: "mini", f: 318, h: 0.05, n: 8, an: 3, sq: 0.07 },
  { w: "pal", f: BEAT.burp, h: 0.05, n: 7, an: 4, sq: 0.14 },
  { w: "bean", f: BEAT.new, h: 0.14, n: 12, an: 7, sq: 0.13 }, { w: "mini", f: BEAT.new, h: 0.07, n: 12, an: 7, sq: 0.11 },
  { w: "mom", f: 731, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "bean", f: 761, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "bean", f: 782, h: 0.045, n: 6, an: 1, sq: 0.1 }, { w: "mom", f: 783, h: 0.04, n: 6, an: 1, sq: 0.1 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a thud in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.land0, kick: 0.6, id: "land", in: [1] }, { f: BEAT.bite0, kick: 0.5, id: "bite", in: [1] }, { f: BEAT.mom, kick: 0.9, id: "mom", in: [1] },
  { f: 90, kick: 0.45, id: "bread", in: [2] }, { f: 99, kick: 0.25, id: "salad", in: [2] }, { f: 108, kick: 0.25, id: "tomato", in: [2] }, { f: 117, kick: 0.45, id: "cheese", in: [2] }, { f: 126, kick: 0.9, id: "twins", in: [2] },
  { f: BEAT.boring + 2, kick: 0.7, id: "sag", in: [2] },
  { f: 251, kick: 0.3, id: "bread", in: [3] }, { f: 259, kick: 0.3, id: "salad", in: [3] }, { f: 313, kick: 0.25, id: "cheese", in: [3, 4] }, { f: BEAT.make, kick: 1.1, id: "make", in: [3, 4] }, { f: BEAT.it, kick: 0.3, id: "it", in: [3, 4] },
  { f: 288, kick: 0.35, id: "ghost", in: [4] }, { f: 296, kick: 0.35, id: "ghost", in: [4] }, { f: 304, kick: 0.35, id: "ghost", in: [4] },
  { f: BEAT.thirty, kick: 0.9, id: "thirty", in: [5] }, { f: BEAT.bowlLand, kick: 0.6, id: "bowl", in: [5] }, { f: BEAT.less, kick: 1.0, id: "less", in: [5] },
  { f: BEAT.ghostLast, kick: 0.3, id: "ghost", in: [7] }, { f: BEAT.bored + 3, kick: 1.2, id: "bored", in: [7] }, { f: BEAT.doors + 3, kick: 0.6, id: "doors", in: [7] }, { f: BEAT.arrive, kick: 0.5, id: "arrive", in: [7] },
  { f: BEAT.new, kick: 1.6, id: "new", in: [7, 9] }, { f: 731, kick: 0.3, id: "happened", in: [8] },
];

// ================================================================ THE SANDWICHES ================================================================
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Face = { lid: number; look: [number, number]; happy: number; mouth: MouthK; mk: number; brow: number; worry: number; blush: number; eyeK: number };
/** p = the base centre (world), s = size, sq = squash (< 0) / stretch, lean (rad, + = screen-right), parts = [dx, dy] (m) of the five layers bread / salad / tomato / cheese / top bread (undefined = not there yet), bite 0 / 1 / 2,
 *  grey 0..1, glow 0..1 (its warm halo), ghost = see-through, fade 1 .. 0 (a ghost melts away), droop 0..1 (the top bread sags) */
export type Sand = { key: string; ghost: boolean; p: V3; s: number; sq: number; lean: number; parts: ([number, number] | undefined)[]; bite: number; grey: number; glow: number; fade: number; droop: number; face?: Face };
const FC = (o: Partial<Face> = {}): Face => ({ lid: 0.12, look: [0, 0.05], happy: 0, mouth: "grin", mk: 0.7, brow: 3, worry: 0, blush: 0.8, eyeK: 0, ...o });
/** the tired one */
const DULL = (o: Partial<Face> = {}): Face => FC({ lid: 0.58, look: [0, 0.35], mouth: "flat", mk: 0.4, brow: -1, worry: 5, blush: 0.15, ...o });
const FULL = (): ([number, number] | undefined)[] => [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]];
const SD = (key: string, p: V3, o: Partial<Sand> = {}): Sand => ({ key, ghost: false, p, s: 1, sq: 0, lean: 0, parts: FULL(), bite: 0, grey: 0, glow: 0, fade: 1, droop: 0, ...o });
/** THE STACKING: the frame each layer lands (bread, salad, tomato, cheese, top): the twins, and BEAN's own */
export const LANDS = { twins: [90, 99, 108, 117, 126], own: [251, 259, 266, 313, 318] };
/** a layer hops in from the side sd (outside the picture), n frames in the air */
const layerAt = (f: number, L: number, sd: number, far: number, n = 9, h = 0.15, tail = 0.1): [number, number] | undefined => { const u = (f - (L - n)) / n; return u <= 0 ? undefined : u >= 1 ? [0, 0] : [sd * far * (1 - u), 4 * h * u * (1 - u) + tail * (1 - u)]; };
const stackSq = (f: number, L: number[]) => L.reduce((a, l, i) => a + ring(f, l, i === 4 ? -0.14 : -0.09, 2.6, 1.0), 0);
/** a jump from A to B (f0 .. f1), h = extra height at the middle */
const jump = (f: number, f0: number, f1: number, A: V3, B: V3, h: number): V3 => { const u = clamp01((f - f0) / (f1 - f0)), q = mix(A, B, u); q[1] += 4 * h * u * (1 - u); return q; };
/** the bite place in front of a closed mouth: the sandwich's upper corner touches it (sd = the side it comes from) */
const biteP = (b: V3, sd: number): V3 => [b[0] + sd * 0.13, 0.965, b[2] + 0.34];
const G4: [number, number][] = [[288, -1], [296, 1], [304, -1], [318, 1], [328, -1]];
/** the diner's ghosts [landing, side]: they come over the table, stand for a moment, hop into MINI and melt */
export const GHOSTS = G4;
export const sandsAt = (id: number, f0: number): Sand[] => {
  const T = k1, out: Sand[] = [];
  if (id === 1 || (id === 8 && f0 >= BEAT.loopCut)) {
    const f = clockOf(f0);
    if (f < 46) {       // MOM's sandwich: over their shoulders, down between them, LANDS ... hops to his mouth ... and back, one bite poorer, prouder than before
      const P: V3 = [0.13, PT, PZ]; let p: V3 = P, sq = 0, lean = 0;
      if (f < 3) { const u = clamp01((f + 14) / 17); p = [-0.02 + 0.15 * u * u * u, PT + 1.7 * (1 - u) * (1 - u) + 0.12 * Math.sin(u * Math.PI), -2.6 + (PZ + 2.6) * (1 - Math.pow(1 - u, 1.25))]; sq = 0.1 * u; lean = 0.16 * Math.sin(u * 5); }
      else if (f < 22) sq = ring(f, 3, -0.2, 3.2, 0.9) - 0.13 * smooth((f - 18) / 3);
      else if (f < 28) { p = jump(f, 22, 28, P, biteP([-0.31, 0, 0], 1), 0.06); sq = T(f, [[22, -0.1], [23, 0.14], [27, 0.05], [28, -0.05]]); lean = -0.42 * smooth((f - 22) / 5); }
      else if (f < 38) { p = jump(f, 31, 38, biteP([-0.31, 0, 0], 1), P, 0.05); lean = -0.42 * (1 - smooth((f - 31) / 6)); sq = ring(f, 28, -0.06, 2, 1.2) + 0.08 * win(f, 32, 38, 2, 2); }
      else sq = ring(f, 38, -0.15, 3, 0.9);
      out.push(SD("star", p, { sq: sq + 0.012 * cycSin(f0, 1), lean, bite: f >= 28 ? 1 : 0, glow: 1, face: FC({ happy: f < 3 ? 0 : f < 18 ? win(f, 5, 17, 2, 2) : smooth((f - 39) / 2), look: f < 3 ? [0, 0.5] : [f < 32 ? -0.6 : -0.3, -0.5], mouth: "grin", mk: 1, eyeK: f < 3 ? 0.4 : 0.1 }) }));
    } else { const b = ring(f, 53, -0.13, 4, 0.8) + 0.02 * cycSin(f0, 1); out.push(SD("star", [-0.12, PT, PZ], { sq: b, bite: 1, glow: 1, lean: 0.05 * cycSin(f0, 0.5), face: FC({ happy: smooth((f - 51) / 2), look: [0.5, -0.8], mk: 1 }) })); }
    return out;
  }
  if (id === 2 && f0 < 189) {
    const f = f0;
    if (f < 137) for (const sd of [-1, 1]) { const up = smooth((f - 127) / 2); out.push(SD(sd < 0 ? "own" : "star", [sd * 0.27, PT, PZ], { parts: LANDS.twins.map((L, i) => (i ? layerAt(f, L, sd, 0.62) : layerAt(f, L, sd, 0.62, 9, 0.012, 0.008))), sq: stackSq(f, LANDS.twins), glow: 0, face: f >= 118 ? FC({ lid: 1 - 0.9 * up, look: [-sd * 0.8 * smooth((f - 131) / 2), 0.05], eyeK: 0.35 * win(f, 128, 137.9, 2, 1), mouth: "smile", mk: 0.7 }) : undefined })); }
    else {
      const s = smooth((f - BEAT.boring) / 5), y = win(f, BEAT.yawn, 163, 4, 3), g = T(f, [[137, 0], [150, 0.12], [164, 0.25], [171, 1]]);
      out.push(SD("own", [-0.3, PT, PZ], { sq: 0.07 * y - 0.2 * s + ring(f, BEAT.boring + 3, -0.07, 4, 0.8) + 0.014 * Math.sin(f * 0.22) * s, lean: -0.03 * y - 0.075 * s, droop: s, grey: g, face: DULL({ lid: T(f, [[137, 0.12], [146, 0.4], [156, 0.75], [164, 0.6], [170, 0.66]]), look: [0, T(f, [[137, 0], [150, 0.2], [170, 0.5]])], mouth: y > 0.3 ? "o" : s > 0.4 ? "frown" : f < 146 ? "smile" : "flat", mk: 0.6, worry: 2 + 7 * s, blush: 0.6 * (1 - g) }) }));
      const pr = win(f, 141, 156, 3, 4); out.push(SD("star", [0.29, PT, PZ], { sq: 0.05 * pr + ring(f, 168, 0.06, 4, 0.8) + 0.014 * cycSin(f, 1), lean: 0.03 * cycSin(f, 0.5), glow: smooth((f - 138) / 8), face: FC({ happy: win(f, 142, 160, 2, 2), look: [f > 164 ? -0.85 : -0.1, 0.05], mouth: f < 166 ? "grin" : "o", mk: f < 166 ? 1 : 0.3, brow: 5, eyeK: 0.3 * smooth((f - 166) / 2) }) }));
    }
    return out;
  }
  if (id === 3 && f0 >= 243) {
    const f = f0, d = smooth((f - 321) / 3); out.push(SD("own", [-0.24, PT, PZ], { parts: LANDS.own.map((L, i) => (i ? layerAt(f, L, -1, 0.66) : layerAt(f, L, -1, 0.66, 9, 0.012, 0.008))), sq: stackSq(f, LANDS.own) + 0.1 * win(f, 327, 333, 2, 2), grey: 0.35 * smooth((f - 326) / 8), face: f >= 310 ? DULL({ lid: 1 - 0.6 * d + 0.25 * smooth((f - 331) / 4), mouth: f < 330 ? "smile" : "flat", worry: 0, look: [0.4, -0.2] }) : undefined }));
    return out;
  }
  if (id === 4) {
    for (const [i, [L, sd]] of G4.entries()) {
      const f = f0, n = 11, u = (f - (L - n)) / n; if (u <= 0 || f >= L + 11) continue; const slot: V3 = at(DIN, sd * 0.27, PT, PZ), B = biteP(DIN, sd);
      let p: V3, sq = 0, lean = 0; if (u < 1) { p = [slot[0] + sd * 0.72 * (1 - u), slot[1] + 0.95 * (1 - u * u) , slot[2]]; sq = 0.06; lean = -sd * 0.25 * (1 - u); } else if (f < L + 4) { p = slot; sq = ring(f, L, -0.17, 2.4, 1.0); } else { p = jump(f, L + 4, L + 9, slot, B, 0.05); lean = -sd * 0.4 * smooth((f - L - 4) / 4); sq = 0.08; }
      out.push(SD(`gh${i}`, p, { ghost: true, s: 0.84, sq, lean, fade: 1 - smooth((f - L - 8) / 3), face: FC({ mouth: "smile", happy: u >= 1 ? 1 : 0, blush: 0.4 }) }));
    }
    return out;
  }
  if (id === 6) {       // the finished one: up for the first bite ... time slows, it hangs in the air ... later: one bite gone, nobody cares
    const f = f0, P: V3 = [0.24, PT, PZ];
    if (f < 552) { const u = f < BEAT.rise ? 0 : f < BEAT.freeze ? 0.8 * smooth((f - BEAT.rise) / (BEAT.freeze - BEAT.rise)) : 0.8 + 0.13 * (1 - Math.exp(-(f - BEAT.freeze) / 8)), q = jump(u, 0, 1, P, biteP([0, 0, 0], 1), 0.08); out.push(SD("own", q, { sq: T(f, [[511, 0], [517, 0], [522, -0.13], [525, 0.13], [538, 0.05], [552, 0.04]]) + 0.01 * cycSin(f, 1), lean: -0.36 * u + 0.015 * Math.sin(f * 0.35) * (f > 538 ? 1 : 0), grey: 0.35, face: DULL({ lid: f < 524 ? 0.55 : 0.42, look: [-0.6 * u, -0.5 * u], mouth: f < 524 ? "flat" : "wobble", worry: 6 }) })); }
    else out.push(SD("own", P, { sq: -0.13 + 0.01 * Math.sin(f * 0.25), lean: 0.05, droop: 0.8, bite: 1, grey: 0.9, face: DULL({ lid: 0.7, look: [-0.5, -0.1], mouth: "frown" }) }));
    return out;
  }
  if (id === 7) {
    const f = f0;
    if (f < 608) {      // one more ghost lands: "again?"
      const L = BEAT.ghostLast, u = (f - (L - 12)) / 12, slot = at(DIN, 0.36, PT, PZ); if (u > 0) out.push(SD("gh9", u < 1 ? [slot[0] + 0.75 * (1 - u), slot[1] + 0.95 * (1 - u * u), slot[2]] : slot, { ghost: true, sq: u < 1 ? 0.06 : ring(f, L, -0.17, 2.6, 0.9) + ring(f, BEAT.bored + 3, 0.12, 3, 0.9) - 0.08 * smooth((f - 598) / 5), lean: -0.2 * Math.max(0, 1 - u), face: f < BEAT.bored ? FC({ mouth: "smile", mk: 0.6, blush: 0.4, look: [-0.8 * smooth((f - 570) / 3), -0.3] }) : FC({ mouth: "o", mk: 0.3, look: [-0.9, 0], worry: 8, eyeK: 0.4, blush: 0.3 }) }));
    } else {            // THE STAR: through the doors, three hops down the carpet, up on the table
      const S0 = at(DIN, DOOR.x, DOOR.stage, DOOR.z - 0.5), st = [S0, at(DIN, 0.42, DOOR.stage, DOOR.z + 0.55), at(DIN, 0.42, 0.02, -2.2), at(DIN, 0.4, 0.02, -0.9), at(DIN, 0.34, PT, PZ)] as V3[], ft = [BEAT.enter, 648, 655, 662, BEAT.arrive], hh = [0.12, 0.2, 0.26, 0.42];
      if (f >= BEAT.doors) { let p = st[0], sq = 0; if (f >= ft[4]) { p = st[4]; sq = ring(f, ft[4], -0.2, 3.4, 0.85); } else for (let i = 0; i < 4; i++) if (f >= ft[i]) { p = jump(f, ft[i], ft[i + 1], st[i], st[i + 1], hh[i]); const v = clamp01((f - ft[i]) / (ft[i + 1] - ft[i])); sq = -0.16 * Math.exp(-v * 7) + 0.1 * Math.sin(v * Math.PI); }
        const j = f >= BEAT.new - 5 ? jump(f, BEAT.new, BEAT.new + 12, st[4], st[4], 0.16) : p; out.push(SD("star", j, { s: T(f, [[634, 1.45], [662, 1.3], [670, 1]]), sq: sq + 0.02 * cycSin(f, 1) + (f >= 691 ? T(f, [[691, 0], [696, -0.16], [699, 0.14], [709, 0.04], [711, -0.14], [715, 0.03], [718, 0]]) : 0), lean: 0.05 * cycSin(f, 0.5), glow: 1, face: FC({ happy: f < 672 ? 0 : win(f, 674, 722, 3, 1), mouth: "grin", mk: 1, brow: 6, look: [-0.2, -0.1], eyeK: 0.2 }) })); }
    }
    return out;
  }
  if (id === 9) {       // MOM's sandwich, for real: hop, BITE, ... NEW!
    const f = f0, P: V3 = [-0.24, PT, PZ], b = BEAT.bite2, B = biteP([0, 0, 0], -1); let p: V3 = P, sq = 0.02 * cycSin(f, 1), lean = 0;
    if (f < 686) sq -= 0.13 * smooth((f - 682) / 3); else if (f < b) { p = jump(f, 686, b - 1, P, B, 0.05); lean = 0.42 * smooth((f - 686) / 5); sq = 0.09; } else if (f < 700) { p = jump(f, b + 1, 700, B, P, 0.02); lean = 0.42 * (1 - smooth((f - b - 1) / 5)); } else sq += ring(f, 700, -0.17, 4, 0.8);
    out.push(SD("star", p, { sq, lean, glow: 1, bite: f >= b ? 1 : 0, face: FC({ happy: f < 684 ? 0 : 1, mk: 1, brow: 5 }) })); return out;
  }
  if (id === 8 && f0 < BEAT.gone) { const f = f0; out.push(SD("star", [0, PT, PZ], { bite: 1, glow: 0.9, sq: 0.018 * cycSin(f, 1) + ring(f, 731, -0.08, 4, 0.8), lean: 0.035 * cycSin(f, 0.5), face: FC({ happy: win(f, 733, 750, 2, 3), look: [0, 0.05], mk: 1 }) })); return out; }
  return out;
};
/** THE PLATES per picture (empty ones too): [x, z] (table height), place offset included */
export const platesAt = (id: number, f0: number): V3[] => {
  const f = clockOf(f0), Y = TABLE.top; if (id === 1 || (id === 8 && f0 >= BEAT.loopCut)) return [[f < 46 ? 0.13 : -0.12, Y, PZ]];
  if (id === 2) return f0 < 137 ? [[-0.27, Y, PZ], [0.27, Y, PZ]] : f0 < 189 ? [[-0.3, Y, PZ], [0.29, Y, PZ]] : [];
  if (id === 3) return f0 < 243 ? [] : [[-0.24, Y, PZ]]; if (id === 6) return [[0.24, Y, PZ]]; if (id === 9) return [[-0.24, Y, PZ]]; if (id === 8) return f0 < 796 ? [[0, Y, PZ]] : [];
  if (id === 4) return [at(DIN, -0.27, Y, PZ), at(DIN, 0.27, Y, PZ)]; if (id === 7) return f0 < 608 ? [at(DIN, 0.36, Y, PZ)] : [at(DIN, 0.34, Y, PZ)]; return [];
};
/** a plate jumps with a landing (m) */
export const plateHop = (id: number, f: number) => EVENTS.reduce((a, e) => a + (e.in.includes(id) && f >= e.f && f < e.f + 9 && !hookSide(f) ? 0.016 * e.kick * Math.abs(Math.sin((f - e.f) * 0.9)) * Math.exp(-(f - e.f) / 2.5) : 0), 0);

// ================================================================ THE STUDY: thirty imagined candies, one real bowl ================================================================
/** the counter's value: rolls up from 1 (384) to 30 on "thirty" (409) */
export const countAt = (f: number) => (f < 384 ? 0 : 30 * Math.min(1, 0.6 * clamp01((f - 384) / 24.5) + 0.4 * smooth((f - 384) / 24.5)));
/** the thought cloud 0..1 (it pops up over his head; it bursts) */
export const cloudK = (f: number) => (f < BEAT.cloud - 1 || f >= BEAT.pop + 5 ? 0 : f < BEAT.pop ? whip(f, BEAT.cloud - 2, 8, 0, 0.12) : k1(f, [[BEAT.pop, 1], [BEAT.pop + 2, 1.1], [BEAT.pop + 5, 0]]));
/** how full PAL feels 0..1 (belly, cheeks) */
export const fullAt = (f: number) => k1(f, [[384, 0], [396, 0.3], [409, 0.72], [418, 0.9], [424, 0.78], [430, 1], [511, 0.95]]);
export const CANDY_COL = ["#ff6f91", "#ffc93c", "#4fc3f7", "#7ed957", "#b388ff", "#ff9a4a", "#2ed1b8"];
/** THE BOWL (wide, square, low): where its base stands */
export const bowlAt = (f: number): { on: boolean; p: V3; sq: number } => {
  const P = at(LAB, 0, LTABLE.top, 0.68); if (f < BEAT.bowl0) return { on: false, p: P, sq: 0 };
  if (f < BEAT.bowlLand) { const u = (f - 443) / 9; return { on: true, p: [P[0] + 1.15 * (1 - u), P[1] + 4 * 0.2 * u * (1 - u) + 0.02, P[2]], sq: 0.06 }; }
  return { on: true, p: P, sq: ring(f, BEAT.bowlLand, -0.2, 3, 0.9) + ring(f, BEAT.less, -0.08, 3, 0.9) };
};
export type CandyS = { i: number; c: string; p: V3; s: number; rot: number; sq: number; face: Face };
/** the seven real candies [x, y, z] in the bowl; no. 3 is the one he eats */
const CB: [number, number, number, number][] = [[-0.2, 0.1, -0.06, 0.12], [-0.02, 0.115, -0.08, -0.08], [0.17, 0.1, -0.06, 0.1], [0.05, 0.19, -0.03, 0.15], [-0.15, 0.06, 0.07, -0.1], [0.02, 0.055, 0.09, 0.06], [0.19, 0.06, 0.07, -0.12]];
export const candiesAt = (f: number): CandyS[] => {
  const b = bowlAt(f); if (!b.on) return []; const T = k1;
  return CB.flatMap(([x, y, z, r], i) => {
    const d = i * 0.4, lift = f < BEAT.bowlLand ? 0.03 : 0.16 * Math.abs(Math.sin(clamp01((f - BEAT.bowlLand - d) / 8) * Math.PI)) + 0.07 * Math.abs(Math.sin(clamp01((f - BEAT.bowlLand - 8 - d) / 5) * Math.PI)); let p = at(b.p, x, y + lift, z), sq = ring(f, BEAT.bowlLand + 8 + d, -0.16, 3, 0.9), rot = r;
    const e = f >= BEAT.less + 3 + d ? 1 : 0, sad = smooth((f - BEAT.less - 3 - d) / 4), nb = i % 2 ? -1 : 1, lk = f >= BEAT.offended ? T(f, [[480, 0], [485 + d, nb], [493 + d, nb], [497 + d, 0]]) : 0, up = f >= BEAT.offended ? smooth((f - 497 - d) / 3) : 0;
    let face = FC({ mouth: "grin", mk: 0.9, look: [0, -0.7], happy: win(f, BEAT.bowlLand + 6, 462, 2, 2), blush: 0.7 });
    if (e) face = FC({ mouth: f >= BEAT.offended ? (f < 493 ? "o" : "frown") : "wobble", mk: f < 493 ? 0.35 : 0.7, look: [0.95 * lk, -0.75 * (1 - Math.abs(lk)) * (f < BEAT.offended ? 1 : up)], brow: f < 497 ? 5 * sad : 5 - 13 * up, worry: 8 * sad * (1 - up), lid: 0.3 * up, blush: 0.5 + 0.4 * up, eyeK: 0.3 * sad * (1 - up) });
    if (f >= BEAT.offended) { sq += ring(f, 484 + d, 0.09, 3, 0.9) + ring(f, 498 + d, -0.1, 3, 0.9); rot += 0.12 * lk; } else sq -= 0.07 * sad;
    if (i === 3) { if (f >= BEAT.ate + 3) return []; if (f >= BEAT.ate - 4) { const u = (f - BEAT.ate + 4) / 6, q = biteP(LAB, 0); p = jump(u, 0, 1, p, [q[0] + 0.01, 1.13, 0.36], 0.05); rot = r + u; sq = 0.08; } }
    return [{ i, c: CANDY_COL[i % CANDY_COL.length], p, s: 1, rot, sq, face }];
  });
};

// ================================================================ THE CAPYBARA ================================================================
/** nothing moves but its cheeks (and its lids): chew -1..1, full = one cheek packed 0..1, lid, look (x), crumbs */
export const capyAt = (f0: number): { on: boolean; chew: number; full: number; lid: number; look: [number, number]; crumbs: boolean } => {
  const f = hookSide(f0) ? 0 : f0, end = f >= BEAT.gone, T = k1;
  const lid = end ? Math.max(T(f, [[796, 0.52], [800, 0.52], [803, 0.36], [815, 0.36]]), lidEnv(f, BEAT.blink2, 2.5, 2, 2.5)) : Math.max(0.5, lidEnv(f, BEAT.blink1, 3, 2.5, 3), lidEnv(f, 222, 2, 2, 2));
  return { on: !hookSide(f0) && f0 >= 189 && (f0 < 243 || f0 >= 721), chew: end ? Math.sin((f - 780) * 0.62) : f < 206 ? 0.4 * Math.sin((f - 189) * 0.45) : 0, full: end ? 1 : 0, lid, look: [end ? T(f, [[796, -0.75], [800, -0.75], [803, 0]]) : 0, 0.05], crumbs: end };
};

// ---------------- the light + the weather ----------------
/** 0 = morning gold .. 1 = teal dusk, per shot */
export const duskAt = (id: number, f: number): number => (hookSide(f) || id === 2 || id === 8 ? 0 : id === 3 ? smooth((f - 214) / 17) : id === 6 ? 1 : id === 9 ? 1 - smooth((f - 696) / 9) : 0);
/** the sun's elevation (deg); it slides behind the mountain at 212 - 226 and jumps back up with the bite */
export const sunEl = (id: number, f: number): number => (id === 3 ? 11.6 - 9.5 * smooth((f - BEAT.sunGo) / 15) : id === 6 ? 1 : id === 9 ? 2 + 9.6 * whip(f, 695, 9, 0, 0.12) : 11.6);
/** THE SQUARE LANTERNS go on one by one [frame of lantern i] */
export const LANT_F = Array.from({ length: 12 }, (_, i) => Math.round(221 + i * (BEAT_P / 5)));
export const lantAt = (i: number, id: number, f: number): number => (id === 3 ? 0.12 + 0.88 * smooth((f - LANT_F[i % 12]) / 3) + ring(f, LANT_F[i % 12], 0.35, 4, 0.7) : id === 6 ? 1 : id === 9 ? 1 - 0.75 * smooth((f - 698) / 8) : 0.12);
/** the petals' clock 0..1 over the loop: time nearly stands still at the first bite (538 - 552) */
const petSpeed = (f: number) => 1 - 0.93 * smooth((f - 534) / 5) * (1 - smooth((f - 552) / 1));
const PET = (() => { const a = [0]; for (let f = 0; f < TOTAL; f++) a.push(a[f] + petSpeed(f)); return a.map((v) => v / a[TOTAL]); })();
export const petalT = (f: number) => { const g = loopF(f), i = Math.floor(g); return PET[i] + (PET[i + 1] - PET[i]) * (g - i); };
/** the diner: doors 0 shut .. 1 open; the lamps 0..1; the confetti's age (frames, < 0 = none) */
export const doorsAt = (f: number) => (f < 627 ? 0 : whip(f, BEAT.doors - 1, 8, 0, 0.14));
export const lampsAt = (id: number, f: number) => (id === 4 ? 1 : f < 627 ? 1 - 0.62 * (f < 590 ? 0 : f < 593 ? smooth((f - 590) / 2) : f < 594.5 ? 0.55 : 1) : 0.38 + 0.62 * smooth((f - 634) / 10));
export const confettiAt = (id: number, f: number): [number, number][] => (id === 7 && f >= 627 ? [[f - BEAT.doors - 1, 0], [f - BEAT.new, 1]] : id === 9 ? [[f - BEAT.new, 1]] : []);

// ---------------- THE ACTING ----------------
export type Costume = "bean" | "pal" | "mom" | "mini";
/** on; p = base (world); hop (m up; < 0 = he sinks behind the table); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (px); eyeK 0..1 (the eyes GROW), pupil (1 = normal), cheek 0..1 (full); fat 0..1 (the belly feels full); fly 0..1 the hair stands up. */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "bean", ...o });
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
/** chewing: the closed mouth works, the cheeks roll, the head nods a hair (r = speed, k = joy) */
const chew = (o: Pose, f: number, r: number, k: number) => { const s = Math.sin(f * r), q = Math.abs(s); o.mouth = q > 0.55 ? "purse" : "flat"; o.mk = 0.4 + 0.5 * q; o.cheek = Math.max(o.cheek, 0.7 + 0.25 * s); o.sq += 0.008 * k * s; o.pitch += 0.16 * s; };
/** BEAN's joy: melted, swaying, eyes shut */
const bliss = (o: Pose, f: number, k: number) => { o.happy = k; o.blush = 0.6 + 0.6 * k; o.tilt += 0.09 * k * Math.sin(f * 0.23); o.lean += 0.03 * k * Math.sin(f * 0.23 + 0.6); o.brow = Math.max(o.brow, 7 * k); };
/** THE EXPLOSION OF JOY (698), the same for both BEANs: a held breath, a deep crouch, up like a spring, hair flying, landing, dancing */
const joy = (o: Pose, f: number) => {
  const N = BEAT.new, h = smooth((f - 684) / 6) * (1 - smooth((f - N) / 2)), e = smooth((f - N) / 2), d = smooth((f - N - 13) / 4);
  o.eyeK = 0.35 + 0.75 * h * smooth((f - 690) / 3); o.brow = 5 + 9 * h + 5 * e; o.cheek = Math.max(o.cheek, 0.55 * h * (1 - e)); o.shrug = 0.03 * h + 0.03 * e * (1 - d); o.look = [0, -0.1]; o.happy = e; o.blush = 0.7 + 0.5 * e; if (f >= N) { o.mouth = "grin"; o.mk = 1; o.cheek = 0; } else { o.mouth = "flat"; o.mk = 0.3; }
  arms(o, 0.03 * e, 0.05 * e * (1 - 0.6 * d)); o.lean += 0.05 * Math.sin((f - N) * 0.55) * e; o.tilt += -0.1 * Math.sin((f - N) * 0.55 + 0.4) * e; o.fly = 0.7 * e * (1 - smooth((f - N - 8) / 6)); return o;
};
const beanAct = (f0: number): Pose => {
  const f = hookSide(f0) ? clockOf(f0) : f0, p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p);
  if (hookSide(f0)) {
    if (f < 46) {                 // he sees it come over his shoulder ... it LANDS ... BITE ... he melts
      const m = smooth((f - 33) / 6), b = smooth((f - 27) / 2); o.turn = T(f, [[-13, 0.5], [-4, 0.42], [3, 0.26], [22, 0.24], [27, 0.12], [34, 0]]); o.look = [T(f, [[-13, 0.9], [2, 0.6], [22, 0.6], [28, 0.4]]), T(f, [[-13, -0.95], [-5, -0.8], [2, 0.8], [18, 0.75], [27, 0.3]])]; o.pitch = T(f, [[-13, -0.7], [-3, -0.2], [3, 0.45], [20, 0.35], [27, 0]]);
      o.eyeK = T(f, [[-13, 0.3], [0, 0.5], [4, 1.0], [14, 0.5], [24, 0.3]]); o.brow = T(f, [[-13, 5], [3, 13], [14, 7], [24, 9]]); o.mouth = f < -2 ? "smile" : f < 13 ? "o" : f < 28 ? "purse" : "smile"; o.mk = 0.8; o.shrug = 0.03 * win(f, 2, 16, 2, 6);
      o.lean = T(f, [[-13, 0.02], [0, 0.0], [4, -0.075], [12, 0.045], [20, 0.06], [24, -0.02], [28, 0.045], [38, -0.03], [46, 0.02]]); o.bend = 0.8 * o.lean; o.sq = T(f, [[-13, 0], [0, 0.02], [4, 0.045], [9, -0.03], [16, 0], [22, -0.05], [27, 0.05], [31, -0.03], [39, -0.12], [46, -0.1]]); o.tilt = T(f, [[-13, 0.05], [4, -0.08], [14, 0.06], [28, 0.02], [38, -0.13], [46, -0.02]]);
      if (f >= 28) { o.cheek = 0.95 * b; chew(o, f, 0.8, 1); bliss(o, f, m); } else o.neck = 0.018 * win(f, 22, 30, 3, 3); return o;
    }
    // MOM's beat: he floats behind her, chewing, eyes shut; up on his toes with her
    o.cheek = 0.85; chew(o, f, 0.62, 1); o.turn = 0.1; bliss(o, f, 1); const s = hopA(f, 53, 0.05, 8, 3, 0.1); o.hop = s.y; o.sq += s.sq + T(f, [[46, -0.09], [51, -0.05], [56, 0.03], [78, 0.02]]); o.lean += -0.02; return o;
  }
  if (f < 137) {                  // THE TWINS (mirror pictures of each other): eyes on the stack, a nod on every landing, then: hey, the same!
    return twin(o, f, -1);
  }
  if (f < 189) {                  // his own one: proud of it ... it sags ... his face follows
    const s = smooth((f - BEAT.fall) / 5), l = smooth((f - 180) / 3); o.turn = T(f, [[137, -0.3], [156, -0.34], [162, -0.4], [178, -0.3], [183, 0]]); o.look = [T(f, [[137, -0.75], [178, -0.75], [182, 0]]), T(f, [[137, 0.75], [178, 0.8], [182, 0.03]])]; o.pitch = 0.4 * (1 - l) + 0.1; o.mouth = f < 150 ? "grin" : f < 160 ? "half" : f < BEAT.fall ? "o" : "flat"; o.mk = f < 150 ? 1 : 0.4; o.brow = T(f, [[137, 8], [152, 4], [160, 10], [167, 11], [173, -1]]); o.bR = 7 * l; o.eyeK = 0.55 * win(f, 158, 171, 4, 3); o.lidL = o.lidR = 0.5 * s; o.blush = 0.8 - 0.4 * s;
    o.lean = T(f, [[137, -0.05], [147, -0.02], [156, -0.06], [165, -0.08], [170, -0.02], [189, -0.015]]); o.bend = 0.7 * o.lean; o.sq = T(f, [[137, 0.03], [150, 0.02], [164, 0.03], [172, -0.075], [178, -0.05], [189, -0.055]]); o.tilt = T(f, [[137, -0.09], [150, -0.02], [160, -0.1], [173, 0.05], [189, 0.1]]); o.shrug = T(f, [[137, 0.01], [162, 0.03], [172, -0.02], [189, -0.02]]); return o;
  }
  if (f < 243) {                  // the light goes out behind him: he looks over at it, then at the lanterns, then at the capybara: nothing
    o.turn = T(f, [[206, 0.05], [212, 0.4], [226, 0.3], [231, -0.4], [237, -0.42], [241, 0.4]]); o.look = [T(f, [[206, 0], [211, 0.7], [225, 0.6], [230, -0.8], [237, -0.7], [241, 0.85]]), T(f, [[206, 0], [211, -0.85], [225, -0.5], [230, -0.85], [237, -0.7], [241, 0]])]; o.pitch = T(f, [[206, 0], [212, -0.6], [236, -0.55], [241, 0]]); o.eyeK = T(f, [[206, 0.1], [214, 0.3], [222, 0.75], [240, 0.5]]); o.brow = T(f, [[206, 3], [214, 7], [222, 13], [243, 9]]); o.mouth = f < 212 ? "crook" : f < 238 ? "o" : "crook"; o.mk = 0.55;
    o.lean = T(f, [[206, 0], [214, 0.05], [224, -0.03], [232, -0.05], [243, 0.02]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[206, 0], [214, 0.09], [224, -0.02], [232, -0.09], [243, 0.04]]); o.shrug = 0.034 * win(f, 217, 236, 4, 8); o.sq = ring(f, 220, 0.03, 4, 0.7); return o;
  }
  if (f < 339) {                  // THE BUILDER: total focus; every layer lands with a nod. 266: eyes to us, wide: into his head. Then MAKE
    const S = LANDS.own.reduce((a, l) => a + ring(f, l, -0.045, 3, 0.9), 0), up = smooth((f - 262) / 5) * (1 - smooth((f - 306) / 4)), e = smooth((f - 318) / 3); o.sq = S; o.turn = (1 - up) * -0.26; o.look = [(1 - up) * -0.7, (1 - up) * 0.85]; o.pitch = (1 - up) * 0.4 + S * 3; o.eyeK = 0.15 + 0.6 * up + 0.4 * win(f, 312, 330, 3, 6); o.brow = f < 262 ? -5 : f < 306 ? 7 : -4 + 14 * e; o.mouth = f < 262 ? "purse" : f < 306 ? "o" : f < 319 ? "purse" : "grin"; o.mk = up > 0.5 ? 0.4 : 0.9;
    o.lean = -0.035 * (1 - up) + (f > 311 ? 0.05 * win(f, 311, 319, 4, 2) : 0); o.bend = o.lean; o.tilt = T(f, [[243, -0.1], [262, -0.08], [268, 0], [306, 0], [314, -0.1], [322, 0.07], [339, 0.04]]); o.shrug = 0.024 * win(f, 243, 262, 4, 4) + 0.02 * win(f, 311, 319, 3, 2); if (f >= 319) { o.happy = win(f, 320, 331, 2, 3); o.look = [f < 331 ? 0 : -0.7, f < 331 ? 0 : 0.7]; o.turn = f < 329 ? 0 : -0.25 * smooth((f - 329) / 4); } return o;
  }
  if (f < 552) {                  // finally: the first bite. It rises ... time slows down
    const u = smooth((f - 524) / 12); o.turn = T(f, [[511, 0], [516, 0.28], [538, 0.12]]); o.look = [T(f, [[511, 0], [515, 0.7], [530, 0.65], [552, 0.5]]), T(f, [[511, 0], [515, 0.85], [524, 0.8], [536, 0.55], [552, 0.5]])]; o.pitch = 0.4 - 0.25 * u; o.mouth = f < 524 ? "grin" : "o"; o.mk = f < 524 ? 1 : 0.35; o.eyeK = 0.2 + 0.7 * u; o.brow = 5 + 8 * u; o.lean = T(f, [[511, -0.03], [518, 0.05], [524, 0.055], [536, -0.035], [552, -0.045]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[511, 0], [518, 0.08], [536, -0.04], [552, -0.07]]); o.shrug = 0.03 * u; o.sq = T(f, [[511, 0], [519, -0.03], [526, 0.035], [552, 0.045]]); o.neck = 0.012 * u; return o;
  }
  if (f < 627) {                  // the real one chews, dead inside
    o.cheek = 0.75; chew(o, f, 0.42, 0.6); o.lidL = o.lidR = 0.56; o.look = [0, 0.05]; o.brow = -1; o.bL = 0; o.sq += -0.055; o.shrug = -0.022; o.tilt = 0.09 + 0.02 * Math.sin(f * 0.21); o.lean = -0.015; o.blush = 0.2; return o;
  }
  if (f < 721) {                  // MOM's sandwich: a bite ... wait ... NEW!
    const b = smooth((f - BEAT.bite2 + 2) / 2); o.turn = T(f, [[681, -0.3], [690, -0.15], [694, 0]]); o.look = [-0.7, 0.6]; o.pitch = 0.3 * (1 - b); joy(o, f); if (f < 690) { o.look = [-0.7, 0.5]; o.eyeK = 0.5; } o.cheek = f < 698 ? 0.9 * b : 0; o.sq += T(f, [[681, 0], [686, -0.03], [691, 0.04], [694, -0.02], [698, 0]]); return o;
  }
  if (f < BEAT.gone) {            // happened to you?
    o.turn = T(f, [[721, 0.3], [727, 0.3], [731, 0.03]]); o.look = [T(f, [[721, 0.7], [727, 0.6], [730, 0]]), 0.03]; o.mouth = "grin"; o.mk = 0.9; o.brow = T(f, [[721, 6], [731, 11], [742, 5], [759, 5], [764, 11], [776, 6]]); o.lean = T(f, [[721, 0.05], [731, -0.05], [744, 0.03], [757, 0.03], [764, -0.05], [774, 0.02]]); o.bend = -0.7 * o.lean; o.tilt = 1.4 * o.lean; o.shrug = 0.025 * win(f, 729, 743, 4, 6) + 0.025 * win(f, 759, 772, 3, 7); o.eyeK = 0.2; return o;
  }
  return laughBody(o, f, 0);
};
/** THE TWINS (78 - 137): BEAN and MOM move like one picture and its mirror (sd = -1: he stands screen-left) */
const twin = (o: Pose, f: number, sd: number): Pose => {
  const S = LANDS.twins.reduce((a, l, i) => a + ring(f, l, i === 4 ? -0.03 : -0.045, 3, 0.9), 0), e = smooth((f - 128) / 3), a = T(f, [[78, 0], [82, 1], [127, 1], [130, 1]]);
  o.sq = S; o.turn = -sd * (0.3 * a + 0.06 * e); o.look = [-sd * (0.72 * a), T(f, [[78, 0.1], [82, 0.75], [127, 0.8], [130, 0.0]])]; o.pitch = 0.35 * a * (1 - e) + 4 * S; o.brow = T(f, [[78, 4], [86, 6], [126, 5], [130, 13]]); o.eyeK = 0.15 + 0.5 * e; o.mouth = f < 127 ? "smile" : "grin"; o.mk = f < 127 ? 0.5 : 0.9; o.lean = -sd * T(f, [[78, -0.02], [86, 0.045], [124, 0.05], [130, -0.02], [137, 0]]); o.bend = 0.8 * o.lean; o.tilt = -sd * T(f, [[78, 0], [86, 0.07], [124, 0.08], [131, -0.07], [137, -0.05]]); return o;
};
/** THE LAST LAUGH: the empty plate ... each other ... and slowly: the end of the table */
const laughBody = (o: Pose, f0: number, d: number): Pose => {
  const f = f0 - d, sd = d ? -1 : 1, a = smooth((f - 787) / 6); o.turn = T(f, [[780, sd * 0.3], [785, sd * 0.3], [789, sd * 0.2], [795, 0.55]]); o.look = [T(f, [[780, sd * 0.8], [786, sd * 0.8], [790, 0.3], [794, 0.95]]), T(f, [[780, 0.8], [786, 0.8], [792, 0.1]])]; o.pitch = 0.4 * (1 - a); o.eyeK = 0.7 - 0.2 * a; o.brow = 12 - 5 * a; o.bR = 5 * a; o.mouth = "o"; o.mk = 0.6 - 0.3 * a; o.lean = T(f, [[780, sd * 0.05], [783, -sd * 0.03], [789, 0.01], [796, 0.06]]); o.bend = 0.7 * o.lean; o.tilt = T(f, [[780, sd * 0.09], [788, 0.02], [796, 0.09]]); o.shrug = 0.03; return o;
};
const momAct = (f0: number): Pose => {
  const f = hookSide(f0) ? clockOf(f0) : f0, p = placeOf("mom", f0); if (!p) return OFF; const o = P0(p, { costume: "mom", mouth: "smile", mk: 0.8, blush: 0.8 });
  if (hookSide(f0)) {
    if (f < 46) {                 // she knows exactly what will happen
      o.turn = T(f, [[-13, 0.1], [-3, -0.2], [6, -0.45], [46, -0.42]]); o.look = [T(f, [[-13, 0], [0, -0.4], [8, -0.8], [46, -0.8]]), T(f, [[-13, -0.7], [0, 0.4], [8, 0.05]])]; o.brow = T(f, [[-13, 6], [4, 9], [16, 4], [30, 11], [46, 8]]); o.happy = win(f, 31, 46.9, 3, 1); o.mouth = f < 28 ? "half" : "grin"; o.lean = T(f, [[-13, 0], [6, -0.03], [26, -0.055], [32, 0.03], [46, 0]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[-13, 0.05], [8, -0.08], [26, -0.11], [34, 0.07], [46, 0.02]]); o.sq = 0.012 * cycSin(f0, 1) + ring(f, 28, 0.03, 4, 0.8); o.shrug = 0.02 * win(f, 28, 42, 3, 8); return o;
    }
    // "when MOM makes it": the breath, the crouch, UP: chest out, chin up, the proudest woman of the lake
    const s = hopA(f, 52, 0.065, 9, 5, 0.17), k = smooth((f - 51) / 3); o.hop = s.y; o.sq = s.sq + 0.03 * k * (1 - smooth((f - 70) / 8)); o.turn = T(f, [[46, -0.25], [51, 0], [66, 0.02], [71, -0.35]]); o.look = [T(f, [[46, -0.6], [51, 0], [66, 0], [70, -0.8]]), 0]; o.happy = win(f, 54, 67, 2, 2); o.brow = 3 + 9 * k; o.mouth = f < 51 ? "half" : "grin"; o.mk = 1; o.pitch = -0.45 * k; o.neck = 0.015 * k; arms(o, 0.03 * k, 0.035 * k); o.shrug = 0.02 * k; o.lean = T(f, [[46, 0.02], [50, 0.03], [55, -0.035], [62, 0.03], [70, -0.03], [78, 0]]); o.bend = -0.6 * o.lean; o.tilt = T(f, [[46, 0.04], [55, -0.08], [63, 0.07], [71, -0.06], [78, -0.04]]); o.blush = 1; return o;
  }
  if (f < 137) return twin(o, f, 1);
  if (f < BEAT.gone) { o.turn = T(f, [[721, -0.3], [727, -0.3], [732, 0]]); o.look = [T(f, [[721, -0.7], [727, -0.6], [731, 0]]), 0.03]; o.happy = win(f, 733, 746, 2, 3) + win(f, 764, 774, 2, 3); o.mouth = "grin"; o.mk = 0.85; o.brow = T(f, [[721, 5], [733, 11], [747, 5], [766, 10], [776, 5]]); o.lean = T(f, [[721, -0.03], [733, 0.05], [747, -0.02], [760, 0.0], [768, -0.045], [776, 0.02]]); o.bend = -0.7 * o.lean; o.tilt = 1.3 * o.lean; o.shrug = 0.022 * win(f, 731, 744, 3, 6); return o; }
  return laughBody(o, f, 1.5);
};
const palAct = (f: number): Pose => {
  const p = placeOf("pal", f); if (!p) return OFF; const o = P0(p, { costume: "pal", mk: 0.7 }), F = fullAt(f); o.fat = F; o.cheek = 0.95 * F;
  if (f < BEAT.bowl0) {           // he shuts his eyes ... and eats, and eats, and eats, in his mind
    const sh = smooth((f - 368) / 5), n = f >= 384 && f < 418 ? Math.abs(Math.sin((f - 384) * 0.42)) : 0; o.turn = T(f, [[339, 0.25], [345, 0.25], [351, -0.2], [360, -0.1], [366, 0]]); o.look = [T(f, [[339, 0.7], [346, 0.7], [351, -0.6], [362, 0]]), T(f, [[339, -0.4], [352, -0.3], [362, 0.03]])]; o.lidL = o.lidR = sh; o.brow = T(f, [[339, 6], [351, 9], [366, 3], [373, 9], [383, 6], [409, 12], [418, 4], [430, 8]]); o.mouth = f < 351 ? "smile" : f < 367 ? "o" : f < 384 ? "smile" : f < 418 ? (n > 0.5 ? "purse" : "flat") : f < BEAT.burp ? "wobble" : f < 434 ? "o" : "smile"; o.mk = 0.6; if (f >= 384) o.blush = 0.7 + 0.3 * F;
    o.lean = T(f, [[339, 0.03], [351, -0.04], [366, 0.0], [371, 0.04], [376, -0.03], [409, -0.015], [424, 0.0], [444, -0.04]]) + 0.012 * Math.sin(f * 0.42) * (f >= 384 ? 1 : 0); o.bend = 0.6 * o.lean; o.pitch = -0.5 * sh + 0.18 * n; o.tilt = T(f, [[339, 0.06], [351, -0.08], [368, 0], [376, -0.09], [392, 0.04], [409, -0.03], [430, 0.08], [444, 0.05]]); o.sq = 0.022 * n * (f < 410 ? 1 : 0) + T(f, [[366, 0], [370, -0.05], [375, 0.045], [382, 0], [407, 0], [410, 0.06], [416, -0.02], [420, -0.03]]); o.shrug = 0.02 * win(f, 368, 380, 3, 6) + 0.028 * smooth((f - 405) / 6); o.fly = 0.5 * win(f, 409, 418, 2, 6); return o;
  }
  // the real bowl: one ... and no more
  const e = smooth((f - BEAT.less + 2) / 5), k = whip(f, BEAT.less - 3, 7, 0.25, 0.14); o.lidL = o.lidR = T(f, [[444, 0.9], [448, 0.2], [460, 0.25], [467, 0.75], [511, 0.8]]); o.eyeK = 0.3 * win(f, 446, 458, 3, 4); o.look = [f < 462 ? 0 : 0.8, f < 462 ? 0.85 : -0.2]; o.pitch = T(f, [[444, 0], [450, 0.35], [462, 0.2], [469, -0.35]]); o.turn = 0.62 * k; o.mouth = f < 454 ? "smile" : f < 464 ? (Math.floor(f / 3) % 2 ? "purse" : "flat") : "wobble"; o.mk = 0.5; o.brow = T(f, [[444, 7], [456, 4], [466, -3], [480, 2]]); o.worry = 9 * e; o.lean = T(f, [[444, -0.03], [452, 0.0], [457, -0.03], [462, -0.045], [469, 0.085], [476, 0.06], [511, 0.065]]); o.bend = 0.9 * o.lean; o.tilt = T(f, [[444, 0.05], [457, -0.05], [462, -0.08], [469, 0.16], [477, 0.11], [511, 0.12]]); o.sq = ring(f, BEAT.bowlLand, 0.03, 3, 0.9) + ring(f, BEAT.less + 4, 0.03, 4, 0.8) - 0.03 * e + 0.01 * Math.sin(f * 0.2); arms(o, 0.02 * e, 0.02 * e); return o;
};
/** MINI, the only guest of the diner */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "mini" });
  if (f < 339) {                  // a ghost lands ... hop, gone ... the next one
    let g = G4[0]; for (const q of G4) if (f >= q[0] - 6) g = q; const [L, sd] = g, k = win(f, L - 5, L + 9, 4, 3), S = G4.reduce((a, q) => a + ring(f, q[0], 0.035, 3, 0.9) + ring(f, q[0] + 9, -0.05, 3, 0.9), 0), eaten = G4.filter((q) => f >= q[0] + 8).length, u = smooth((f - 274) / 4);
    o.turn = 0.32 * sd * k; o.look = [0.75 * sd * k, 0.7 * k]; o.pitch = 0.3 * k; o.sq = S; o.fat = 0.09 * eaten; o.cheek = eaten ? 0.35 + 0.13 * eaten : 0; o.eyeK = 0.25 + 0.35 * k; o.brow = 4 + 6 * k; o.mouth = f < 295 ? (f < 286 ? "grin" : "o") : f < L + 8 ? "purse" : "flat"; o.mk = 0.6; o.lean = 0.045 * sd * k + 0.02 * Math.sin(f * 0.3) * u; o.bend = 0.7 * o.lean; o.tilt = 0.08 * sd * k; o.shrug = 0.018 * k; return o;
  }
  if (f < 627) {                  // among the empty plates ... one more ... BORED: down goes the cheek on the table
    const B = BEAT.bored, w = T(f, [[552, 0], [588, 1]]), d = f < B - 3 ? 0 : f < B + 3 ? 1.06 * Math.pow((f - B + 3) / 6, 1.7) : 1 + ring(f, B + 3, -0.1, 3, 0.9); o.lidL = o.lidR = T(f, [[552, 0.42], [566, 0.42], [570, 0.25], [576, 0.55], [588, 0.64], [595, 0.7]]); o.look = [T(f, [[552, -0.5], [562, 0.5], [568, 0.8], [578, 0.6], [584, 0]]), T(f, [[552, 0.1], [566, 0.4], [580, 0.3], [586, 0.05]])]; o.turn = T(f, [[552, -0.3], [561, 0.1], [568, 0.32], [580, 0.25], [586, 0]]) * (1 - clamp01(d)); o.mouth = f < 566 ? "flat" : f < 574 ? "crook" : "flat"; o.mk = 0.4; o.brow = T(f, [[552, 0], [568, 5], [576, -2]]); o.blush = 0.25; o.cheek = 0.12 + 0.3 * smooth((f - B) / 3); o.fat = 0.45;
    o.lean = T(f, [[552, -0.04], [562, 0.04], [574, -0.03], [585, 0.02], [591, 0.03]]) + 0.05 * clamp01(d); o.bend = 0.6 * o.lean * (1 - clamp01(d)); o.tilt = T(f, [[552, -0.1], [564, 0.08], [575, -0.09], [586, -0.12], [590, -0.16]]) * (1 - clamp01(d)) + 1.2 * d; o.shrug = -0.02 * w; o.sq = -0.04 * w + 0.02 * win(f, 585, 590, 3, 2) + ring(f, B + 3, -0.07, 3, 0.9); o.hop = -0.4 * d; return o;
  }
  if (f < 681) {                  // "But ...": one eye ... up he comes ... what is THAT?
    const r = whip(f, 640, 16, 0.02, 0.05), k = 1 - clamp01(r); o.hop = -0.4 * k; o.tilt = 1.2 * k + 0.08 * (1 - k); o.lean = 0.05 * k + T(f, [[627, 0], [655, 0], [663, 0.05], [670, -0.03], [681, 0]]); o.bend = 0.6 * o.lean * (1 - k); o.lidL = T(f, [[627, 0.7], [634, 0.7], [638, 0.15], [645, 0]]); o.lidR = T(f, [[627, 0.7], [637, 0.7], [641, 0.2], [646, 0]]); o.turn = 0.46 * (1 - k) + 0.1 * k; o.look = [0.85, T(f, [[627, 0.05], [640, -0.3], [655, -0.15], [664, 0.3], [670, 0.8]])]; o.eyeK = T(f, [[640, 0], [652, 0.6], [662, 0.7], [670, 1.1], [681, 0.8]]); o.pupil = T(f, [[645, 1], [660, 1.12]]); o.brow = T(f, [[627, 0], [640, 6], [656, 11], [681, 12]]); o.mouth = f < 641 ? "flat" : "o"; o.mk = T(f, [[641, 0.2], [656, 0.7], [681, 0.8]]); o.fat = 0.3; o.cheek = 0.2 * k; o.blush = 0.25 + 0.5 * (1 - k); o.shrug = 0.026 * smooth((f - 650) / 6); o.sq = ring(f, 670, 0.05, 4, 0.8); return o;
  }
  o.turn = T(f, [[681, 0.3], [692, 0.2], [698, 0]]); joy(o, f); if (f < 690) { o.look = [0.7, 0.4]; o.mouth = "o"; o.mk = 0.7; } o.fat = 0.2; return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [10, 86, 121, 142, 184, 209, 229, 247, 332, 513, 725, 748, 770, 789], mom: [2, 22, 48, 86, 121, 725, 751, 762, 790], pal: [342, 356, 449], mini: [283, 334, 556, 582] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "mom" ? momAct(f) : who === "pal" ? palAct(f) : miniAct(f); if (!o.on) return o;
  if (!hookSide(f)) for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n), q = f >= a && f < b ? hopA(f, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(hookSide(f) ? clockOf(f) : f, p); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += 0.007 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [725, 780], TELL_WIN: [number, number] = [757, 780];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 4, BEAT.labelsOff, 4), bob: f > 765 && f < 780 ? Math.abs(Math.sin(((f - 765) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const SA_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  crust: "#c97a35", crustDk: "#8f4d24", crumb: "#ffe3a6", crumbHi: "#fff3cf", toast: "#f3bb68", salad: "#6cc644", saladDk: "#2f8a3a", tomato: "#f2513f", cheese: "#ffc72e", cheeseDk: "#e8941e",
  bushDk: "#1f6a5c", bushHi: "#9adf72", grassLo: "#2a7a5e", grassHi: "#a8dc62", petals: ["#ffb3cf", "#ff8fb8", "#ffd6e4", "#fff0f4"],
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736", capy: "#cf9258", capyHi: "#f2bf80", capyDk: "#8a5434", capyMuz: "#ecbd84", orange: "#ff9a24",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const EYE3: V3 = [0.073, 1.33, 0];
const CAPF: V3 = [CAPY[0], 0, CAPY[2]];
/** THE HOOK camera (wrapped clock -13 .. 78; cut at 46) */
const HOOK_A: CK[] = [FR(-13, [0.0, 0, 0], 1.36, 0.5, 46, 1.5, { cy: 1.5 }), FR(28, [-0.02, 0, 0], 1.31, 0.5, 46, 0, { cy: 1.48, ease: "push" }), FR(46, [-0.03, 0, 0], 1.28, 0.5, 46, -1, { cy: 1.48, ease: "push" })];
const HOOK_B: CK[] = [FR(46, [0.04, 0, 0], 1.4, 0.52, 46, -3, { cy: 1.42 }), FR(52, [0.035, 0, 0], 1.29, 0.545, 46, -2, { cy: 1.4, ease: "in" }), FR(78, [0.035, 0, 0], 1.26, 0.54, 46, -1, { cy: 1.4, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  2: [FR(78, [0, 0, 0], 1.6, 0.44, 42, 0, { cy: 1.5 }), FR(88, [0, 0, 0], 1.54, 0.44, 42, 0, { cy: 1.48 }), FR(137, [0, 0, 0], 1.51, 0.44, 42, 0, { cy: 1.46, ease: "push" }),
    FR(137, [-0.02, 0, 0], 1.3, 0.4, 44, 4, { cy: 1.5 }), FR(150, [-0.02, 0, 0], 1.25, 0.4, 44, 3, { cy: 1.5 }), FR(189, [-0.02, 0, 0], 1.19, 0.4, 44, 1, { cy: 1.48, ease: "push" }),
    FR(189, CAPF, 0.92, 0.5, 40, -3, { hy: 1.12, cy: 1.22 }), FR(206, CAPF, 0.88, 0.5, 40, -2, { hy: 1.12, cy: 1.22, ease: "push" })],
  3: [FR(206, [0.77, 0, 0], 1.6, 0.5, 42, 2, { cy: 1.4 }), FR(243, [0.77, 0, 0], 1.55, 0.5, 42, 0, { cy: 1.38, ease: "push" }),
    FR(243, [-0.06, 0, 0], 1.28, 0.4, 44, -5, { cy: 1.52 }), FR(252, [-0.06, 0, 0], 1.22, 0.4, 44, -4, { cy: 1.5 }), FR(264, [-0.05, 0, 0], 1.17, 0.4, 44, -2, { cy: 1.48, ease: "push" }), FR(286, [EYE3[0], 0, 0], 0.09, 0.5, 44, 0, { hy: EYE3[1], cy: EYE3[1], ease: "dive" }),
    FR(311, [-0.12, 0, 0], 1.56, 0.25, 44, -2, { cy: 1.5 }), FR(339, [-0.12, 0, 0], 1.51, 0.25, 44, -1, { cy: 1.5, ease: "push" })],
  4: [FR(272, DIN, 0.86, 0.47, 46, 5, { cy: 1.4 }), FR(290, DIN, 1.34, 0.42, 46, 2, { cy: 1.55 }), FR(311, DIN, 1.28, 0.42, 46, 0, { cy: 1.55, ease: "push" }), FR(311, DIN, 1.53, 0.66, 44, 0, { cy: 1.5 }), FR(339, at(DIN, 0, 0, 0), 1.49, 0.66, 44, 1, { cy: 1.5, ease: "push" })],
  5: [FR(339, LAB, 1.56, 0.5, 42, 5, { cy: 1.5 }), FR(383, LAB, 1.46, 0.57, 42, 1, { cy: 1.45 }), FR(383, LAB, 1.34, 0.585, 44, 0, { cy: 1.42 }), FR(444, LAB, 1.28, 0.585, 44, 0, { cy: 1.42, ease: "push" }),
    FR(444, at(LAB, 0.02, 0, 0), 1.5, 0.42, 44, -3, { cy: 1.55 }), FR(480, at(LAB, 0.02, 0, 0), 1.42, 0.42, 44, -2, { cy: 1.55, ease: "push" }), FR(480, at(LAB, 0.03, 0, 0), 1.12, 0.33, 44, 1, { cy: 1.45 }), FR(511, at(LAB, 0.03, 0, 0), 1.06, 0.33, 44, 0, { cy: 1.43, ease: "push" })],
  6: [FR(511, [0.05, 0, 0], 1.32, 0.4, 44, 4, { cy: 1.5 }), FR(538, [0.05, 0, 0], 1.2, 0.41, 44, 2, { cy: 1.48 }), FR(552, [0.05, 0, 0], 1.1, 0.42, 44, 1, { cy: 1.46, ease: "push" }), FR(608, [0.05, 0, 0], 1.16, 0.4, 44, -1, { cy: 1.48 }), FR(627, [0.05, 0, 0], 1.12, 0.4, 44, 0, { cy: 1.48, ease: "push" })],
  7: [FR(552, DIN, 1.6, 0.42, 46, -4, { cy: 1.6 }), FR(588, DIN, 1.46, 0.42, 46, -1, { cy: 1.55, ease: "push" }), FR(598, at(DIN, 0.03, 0, 0), 1.26, 0.52, 46, 0, { cy: 1.4, hy: 1.0, ease: "in" }), FR(608, at(DIN, 0.03, 0, 0), 1.23, 0.52, 46, 0, { cy: 1.4, hy: 1.0, ease: "push" }),
    FR(627, at(DIN, 0.03, 0, 0), 1.6, 0.47, 46, 3, { cy: 1.75 }), FR(645, at(DIN, 0.03, 0, 0), 1.56, 0.46, 46, 2, { cy: 1.75 }), FR(681, at(DIN, 0.02, 0, 0), 1.44, 0.43, 46, 0, { cy: 1.62, ease: "push" }),
    FR(681, at(DIN, 0.1, 0, 0), 1.56, 0.665, 44, 1, { cy: 1.5 }), FR(696, at(DIN, 0.1, 0, 0), 1.52, 0.665, 44, 1, { cy: 1.5 }), FR(721, at(DIN, 0.1, 0, 0), 1.5, 0.665, 44, 0, { cy: 1.5, ease: "push" })],
  8: [FR(721, [0, 0, 0], 1.6, 0.5, 42, -4, { cy: 1.5 }), FR(733, [0, 0, 0], 1.55, 0.5, 42, -2, { cy: 1.48 }), FR(780, [0, 0, 0], 1.53, 0.5, 42, 0, { cy: 1.48, ease: "push" }),
    FR(780, [0.02, 0, 0], 1.55, 0.42, 42, 3, { cy: 1.62 }), FR(796, [0.04, 0, 0], 1.53, 0.42, 42, 2, { cy: 1.6, ease: "push" }), FR(796, CAPF, 0.9, 0.5, 40, -3, { hy: 1.12, cy: 1.22 }), FR(815, CAPF, 0.84, 0.5, 40, -2, { hy: 1.12, cy: 1.22, ease: "push" })],
  9: [FR(681, [-0.12, 0, 0], 1.56, 0.26, 44, -1, { cy: 1.5 }), FR(696, [-0.12, 0, 0], 1.52, 0.265, 44, -1, { cy: 1.5 }), FR(721, [-0.12, 0, 0], 1.5, 0.265, 44, 0, { cy: 1.5, ease: "push" })],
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
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, Z.ease === "dive" ? smooth(u * 1.5) : g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** a shot's keys inside the picture between two hard cuts (so that a key pair never blends across a cut) */
const segKeys = (id: number, f: number): CK[] => { const [a, b] = cutAt(f, id), K = CAMS[id], q = K.filter((k) => k.f >= a && k.f <= b); const i0 = q.findIndex((k, i) => k.f === a && !(q[i + 1] && q[i + 1].f === a)); let j = q.length; if (q.length > 1 && q[j - 1].f === b && q[j - 2].f === b) j--; const r = q.slice(Math.max(0, i0), j); return r.length > 1 ? r : K; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => { if (id === 1 || (id === 8 && f >= BEAT.loopCut)) { const g = clockOf(f); return camKey(g < 46 ? HOOK_A : HOOK_B, g); } if (id === 3 && f >= 286 && f < 311) return camKey(CAMS[3], f); return camKey(segKeys(id, f), f); };
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)), [a, b] = cutAt(f, id); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10 && e.f >= a && e.f < b) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const pl = SHOTS[id - 1].place; if (pl === "terrace" && ((f >= 189 && f < 206) || (f >= 796 && f < 815))) return { cInf: 0.003, focus: at(CAPF, 0, 1.12, 0.2) };
  const p = placeOf(pl === "diner" ? "mini" : pl === "lab" ? "pal" : "bean", f) ?? [0, 0, 0]; return { cInf: pl === "terrace" ? 0.0014 : 0.002, focus: at(p, 0, HEAD_Y, 0) };
};
/** his screen-right pupil in shot 3 (world): the lens dives into it, the iris of the diner opens in it (radius = a fraction of the width) */
export const irisAt = (f: number): { p: V3; r: number } => { const u = clamp01((f - BEAT.iris0) / (BEAT.iris1 - BEAT.iris0)); return { p: EYE3, r: 0.035 + 1.2 * Math.pow(u, 2.3) }; };
