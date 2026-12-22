// OWNER: lead. "Cheese" (SAY CHEESE 10 TIMES: say a word again and again and it stops meaning anything = semantic satiation; Jakobovits 1962. THE TWIST: the word is fine, your brain
// got tired; after a break the meaning is back). Bean Stories short, timed to ~/cheese-short/voice/words.json (words.ts). TOTAL 840 frames (28 s); the mix is exactly 1344000 samples.
//
// THE PICTURE IDEA: THE WORD IS A THING (six chunky cheese letters on a meadow bank above an echo valley) and THE MEANING IS A PICTURE (the wedge in BEAN's thought cloud). Same word, picture
//   gone. THE GOAT quietly eats the word, letter by letter, and has the last laugh.
// ONE TABLE drives both picture and sound: REPS (repetitions + echoes), PICS (the cloud), EATEN / BITE (letters), CELL_* (energy), NOISE (avalanche), GOAT_BEATS, LANDS (hops, thuds, bumps),
//   LOOK_RAMPS (light). `node out/cheese/cues.mjs [out.json]` prints all of it for audio/build.py.
// PLACES (metres, world): VALLEY (0,0,0): the cast on the meadow, the letters on the bank behind (-z), then the lake far below + the mountains. CAVE (200,0,0): the crystal cave (the brain).
// SAFETY + the gates G1-G7: see /home/user/lookmatch/CHEESE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";
import { Ch, wordLay } from "./glyphs";

export const FPS = 30;
export const TOTAL = 840;
export const MIX_SAMPLES = 1344000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const VALLEY: V3 = [0, 0, 0], CAVE: V3 = [200, 0, 0];

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): IT BREAKS yellow; the size keeps every line <= .86 of the width at the PEAK of its pop, outline included; it fades inside ONE framing (45-58) */
export const HOOK_LINES = ["SAY CHEESE", "10 TIMES", "*IT BREAKS*"];
export const HOOK_OUT = 58, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.325, HOOK_SIZE = 130, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.cheese, WF.cheese2];
/** captions hidden while the hook text is up */
export const CAP_OFF: [number, number] = [0, 58];
/** THE LOOP grid: 840 frames = 1344000 samples = 64 beats x 21000 samples EXACTLY (16 bars of 4/4, 137.14 BPM; beat = 13.125 frames) */
export const LOOP_N = 32;
export const BEAT_P = TOTAL / 64;
export const BPM = (60 * FPS) / BEAT_P;
export const BEAT_SAMPLES = MIX_SAMPLES / 64;

/** named beat frames (WF / WEF = the words) */
export const BEAT = {
  stop: WF.wait, stare: WF.what, nonsense: WF.cheese6, silent0: 164, silent1: 204, wrong: 166, goatCut: 183, fog0: WF.now, fog1: 226, push0: 229, cutCave: 246,
  shine: WF.fine, cells: WF.your, yawn: 311, science: 333, fly0: 366, hit1: WF.light, hit2: WF.and, hit3: WF.until, lastEye: 474, silence: 485, bump: 489, lookUs: 503, cutNoise: 518,
  avalanche: 572, avalPeak: WF.noise, label: 601, labelOut: 650, breathe: 657, open0: 657, open1: 682, wide: 667, back: WF.cheese7, wake: WF.is3, again: WF.again3, cutEnd: WF.has,
  bubble: WF.happened, tell: WF.tell, gone: 798, laugh: 800, seeGoat: 808, hiccup: 818, loopCut: 831, end: TOTAL,
} as const;

export type Look = "gold" | "dusk" | "cave" | "mist";
export type Place = "valley" | "cave";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 101, look: "gold", place: "valley", light: "golden" },      // THE HOOK + AGAIN: five "cheese", five framings, five weaker pictures
  { id: 2, a: 101, b: 246, look: "gold", place: "valley", light: "golden" },    // WAIT: stare, nonsense, the silent beat; THE TURN: fog over the sun, into the empty cloud
  { id: 3, a: 246, b: 518, look: "cave", place: "cave", light: "golden" },      // the word is fine; the tired cells; they stop answering
  { id: 4, a: 518, b: 601, look: "mist", place: "valley", light: "golden" },    // pure noise: nonsense out of the echo, the avalanche
  { id: 5, a: 601, b: 657, look: "cave", place: "cave", light: "golden" },      // SEMANTIC / SATIATION
  { id: 6, a: 657, b: 708, look: "mist", place: "valley", light: "golden" },    // the break: the fog opens; the wedge is back
  { id: 7, a: 708, b: 724, look: "cave", place: "cave", light: "golden" },      // the cells spring awake
  { id: 8, a: 724, b: TOTAL, look: "gold", place: "valley", light: "golden" },  // again! -> HAPPENED TO YOU? -> the goat's last laugh -> THE LOOP
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (each has a visible cause: the fog bank over the sun) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [["gold", "dusk", 205, 227, "valley"], ["mist", "gold", 657, 682, "valley"]];
export const CUTS = [31, 45, 58, 72, 101, 122, 150, 164, 183, 205, 246, 285, 309, 333, 357, 379, 416, 443, 466, 485, 501, 518, 541, 572, 601, 657, 667, 694, 708, 724, 740, 776, 800, 831];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];
/** the framing (cut to cut) that holds frame f: [first, next cut) */
export const cutAt = (f: number): [number, number] => { let a = 0; for (const c of CUTS) { if (f < c) return [a, c]; a = c; } return [a, TOTAL]; };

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
/** the hook runs on loop-wrapped frames (-9 .. 101) */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.05], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.06], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
/** THE LETTERS' line on the bank: LET_W = one unit of glyph width, LET_H = the height, BANK_Z behind the cast, BANK_Y above the meadow */
export const LET_W = 0.66, LET_H = 0.96, BANK_Z = -6.2, BANK_Y = 0.78;
/** the goat's two flat boulders (solid, broad): FRONT beside BEAN, BACK in the gap behind BEAN + PAL (two-shots: it looks out between them; 800: it has the middle for itself) */
export const ROCK_F: V3 = [-0.43, 0.62, -0.75], ROCK_B: V3 = [0.36, 0.74, -1.6];
export const BEAN_V: V3 = [0.205, 0, 0], BEAN_2: V3 = [0, 0, 0], PAL_2: V3 = [0.78, 0, -0.02];
/** CAVE: BEAN + PAL on the flat crystal floor, the broad dais of the proud golden letter (the goat always stands ON it: D beside the letter, C at its left end, M in the gap of the two-shot), the word's hovering line */
export const BEAN_C: V3 = at(CAVE, 0, 0, 0), BEAN_C2: V3 = at(CAVE, -0.02, 0, 0), PAL_C2: V3 = at(CAVE, 0.76, 0, -0.02), DAIS: V3 = at(CAVE, 0.08, 0.62, -1.05), GOAT_C: V3 = at(DAIS, -0.8, 0, 0.12), LETTER_C: V3 = at(DAIS, 0.12, 0, 0), WORD_C: V3 = at(CAVE, 0, 1.58, -1.25);
/** THE FIVE CELLS: the top of each crystal step (world, base centre) + the cube's size */
export const CELL_S = 0.5;
/** (per framing: a cell that would be cut by the frame edge is left out) */
const CELL_OFF: Record<number, number[]> = { 246: [4], 501: [0, 1, 3, 4], 601: [0, 4] };
export const cellOn = (i: number, f: number) => !CELL_OFF[cutAt(f)[0]]?.includes(i);
export const CELL_P: V3[] = [at(CAVE, -1.08, 0.94, -2.1), at(CAVE, -0.8, 1.92, -2.75), at(CAVE, 0, 2.5, -3.25), at(CAVE, 0.8, 1.92, -2.75), at(CAVE, 1.08, 0.94, -2.1)];
/** THE GROUND height (world) of the valley's ledge: meadow -> the letters' bank -> the edge; the right shoulder carries the dairy hut */
export const HUT: V3 = [4.3, BANK_Y + 0.1, -12.6];
export const edgeZ = (x: number) => -9.8 - 8.1 * smooth((x - 1.4) / 2.2) - 1.2 * smooth((-x - 3.5) / 4);
export const terrAt = (x: number, z: number): number => {
  const bank = BANK_Y * smooth((-3.4 - z) / 1.7), roll = 0.09 * Math.sin(x * 0.9 + 1.3) * Math.cos(z * 0.7) * smooth((Math.hypot(x, z) - 2.4) / 2), side = 0.9 * smooth((Math.abs(x) - 4.2) / 6);
  const e = edgeZ(x) - z; return bank + roll + side - (e > 0 ? 0.35 * e + 0.5 * e * e : 0);
};
/** THE SUN disc: degrees right of straight ahead (-z) + elevation + radius, seen from the lens (cheated per shot; the KEY LIGHT never moves) */
const SUN_AT: Record<number, [number, number]> = { 58: [0.885, 0.085], 72: [0.79, 0.135], 101: [0.8, 0.145], 122: [0.83, 0.14], 150: [0.83, 0.12], 164: [0.88, 0.1], 183: [0.84, 0.085], 694: [0.86, 0.16], 724: [0.84, 0.13], 740: [1.3, 0.1], 776: [1.3, 0.1], 800: [0.88, 0.1] }, SUNS = new Map<number, [number, number, number]>();
export const sunDeg = (f: number): [number, number, number] => {
  const a = cutAt(f)[0], S = SUN_AT[a]; if (!S) return sunDeg0(f); let q = SUNS.get(a); if (q) return q;   // (whole on the screen or right outside it: never a slice at the edge)
  const c = camKey(CAMS[shotAt(f).id], (a + cutAt(f)[1]) / 2), F = nrm(sub(c.look, c.pos)), R = nrm(crs(F, [0, 1, 0])), U = crs(R, F), T = Math.tan((c.fov * Math.PI) / 360), X = (S[0] - 0.5) * 2 * T * 0.5625, Y = (0.5 - S[1]) * 2 * T, d = nrm([F[0] + R[0] * X + U[0] * Y, F[1] + R[1] * X + U[1] * Y, F[2] + R[2] * X + U[2] * Y]);
  q = [(Math.atan2(d[0], -d[2]) * 180) / Math.PI, (Math.asin(d[1]) * 180) / Math.PI, 2.6]; SUNS.set(a, q); return q;
};
const sunDeg0 = (f: number): [number, number, number] => (f < 31 || f >= 831 ? [-13, 7, 2.6] : f < 45 ? [15, 7, 2.6] : f < 58 ? [-15, 7, 2.6] : f >= 657 && f < 694 ? [6, 15.5, 3.0] : [15, 14, 2.6])   // (the hook: beside the text, never behind it);

// ================================================================ THE TABLE ================================================================
export type Pic = "wedge" | "pale" | "blob" | "scribble" | "empty" | "shoe" | "goat" | "letter";
/** THE REPETITIONS: f = the word's frame, k = 0..4, fresh = how much meaning (and colour) is left after it, pic = the cloud after it, cents = how far its echo is out of tune, echo = the frames the
 *  mountains answer (picture: a soft round ring from the ridge; sound: the synthesized echo) */
export type Rep = { f: number; k: number; fresh: number; pic: Pic; cents: number; echo: number[] };
export const REPS: Rep[] = [
  { f: WF.cheese, k: 0, fresh: 1, pic: "wedge", cents: 0, echo: [16, 23] }, { f: WF.cheese2, k: 1, fresh: 0.82, pic: "pale", cents: -15, echo: [38, 43] }, { f: WF.cheese3, k: 2, fresh: 0.6, pic: "blob", cents: -45, echo: [51, 56] },
  { f: WF.cheese4, k: 3, fresh: 0.38, pic: "scribble", cents: -90, echo: [64, 69] }, { f: WF.cheese5, k: 4, fresh: 0.18, pic: "empty", cents: -160, echo: [81, 90] },
];
/** how much meaning is in the word (1 = golden, 0 = grey nonsense): colour + wobble of the valley's letters, brightness of the groove */
export const freshAt = (f0: number): number => {
  const f = clockOf(f0); if (f < REPS[0].f) return 1;
  if (f < 101) { let v = 1; for (const r of REPS) if (f >= r.f) v += (r.fresh - v) * smooth((f - r.f) / 5); return v; }
  return k1(f, [[101, 0.18], [150, 0.18], [155, 0], [BEAT.back - 1, 0], [BEAT.back + 5, 1]]);
};
/** THE CLOUD's picture from frame f on (hard swaps, each on a word or a cut, with a soft round pop); k2 = the pop frame */
export const PICS: [number, Pic][] = [[-10, "wedge"], ...REPS.slice(1).map((r): [number, Pic] => [r.f, r.pic]), [BEAT.wrong, "shoe"], [174, "goat"], [205, "empty"], [BEAT.back, "wedge"], [800, "empty"], [BEAT.hiccup, "letter"], [BEAT.loopCut, "wedge"]];
export const picAt = (f: number): { pic: Pic; since: number } => { let p = PICS[0]; for (const q of PICS) if (f >= q[0]) p = q; return { pic: p[1], since: f - p[0] }; };
/** WHERE THE CLOUD HANGS per framing: [cut, x, y (its centre on screen, 0..1), w (its width / the frame width), ref frame (the camera whose screen this is)] ; no row = no cloud. It is a WORLD
 *  object (cloudAt): placed once per framing, CLOUD_DZ behind BEAN, so heads always stand in front of it */
const CLOUD: Record<number, [number, number, number]> = { 0: [0.745, 0.392, 0.37], 31: [0.29, 0.39, 0.37], 45: [0.725, 0.392, 0.38], 58: [0.5, 0.228, 0.58], 72: [0.62, 0.25, 0.6], 101: [0.36, 0.24, 0.54], 164: [0.6, 0.235, 0.58], 205: [0.42, 0.245, 0.58], 518: [0.6, 0.238, 0.56], 694: [0.56, 0.222, 0.58], 800: [0.5, 0.215, 0.56], 831: [0.745, 0.392, 0.37] };
export const CLOUD_DZ = 0.75, CLOUD_AR = 0.62;
/** THE LETTERS (valley): C H E E S E on the bank, a soft arc; eaten = the frame it is gone for good; bites = the frames of stage 1, 2, 3 (ALL ON CUTS: the goat is never seen biting, nothing blinks) */
const LAY = wordLay("CHEESE");
/** TWO ROUNDS: 0-694 bites / eaten (three are gone by 246, a fourth is nibbled); at 694 THE WORD IS BACK, all six golden letters; then bites2 / eaten2: 5 left at 724, 3 at 740, 1 at 776, none at 800 */
export type Letter = { i: number; ch: Ch; n: Ch; p: V3; bites: number[]; eaten: number; bites2: number[]; eaten2: number };
const BT: [number[], number, number[], number][] = [[[], 694, [776, 776], 800], [[], 694, [740], 776], [[541, 657], 694, [740, 740], 776], [[183, 205], 246, [724], 740], [[122, 150], 164, [724, 724], 740], [[45, 58, 72], 101, [708], 724]];
export const LETTERS: Letter[] = ([..."CHEESE"] as Ch[]).map((ch, i) => ({ i, ch, n: `N${i}` as Ch, p: [LAY.xs[i] * LET_W, BANK_Y, BANK_Z + 0.1 * Math.pow(LAY.xs[i], 2) * 0.5], bites: BT[i][0], eaten: BT[i][1], bites2: BT[i][2], eaten2: BT[i][3] }));
const round2 = (f: number) => f >= BEAT.back && f < BEAT.loopCut;
/** how many letters are left (the goat's belly grows with every one it has: goatFat) */
export const lettersLeft = (f: number) => LETTERS.filter((q) => (round2(f) ? f < q.eaten2 : clockOf(f) < q.eaten)).length;
export const goatFat = (f: number) => (round2(f) ? 0.62 + (0.38 * (6 - lettersLeft(f))) / 6 : (6 - lettersLeft(f)) / 6);   // (round 2: it stays round, and gets rounder)
/** THE LETTER HOPS: every spoken cheese lifts the whole word; [take-off, frames in the air, height, tiredness 0..1] ; it LANDS at f + n (LANDS) */
export const HOPS: [number, number, number, number][] = [[WF.cheese, 9, 0.34, 0], [WF.cheese2, 8, 0.27, 0.2], [WF.cheese3, 7, 0.2, 0.45], [WF.cheese4, 7, 0.13, 0.7], [WF.cheese5, 9, 0.07, 1], [WF.cheese7, 9, 0.32, 0], [WF.again3, 8, 0.3, 0]];
export type LState = { on: boolean; ch: Ch; stage: number; fresh: number; p: V3; sx: number; sy: number; rz: number; ry: number; air: number };
/** a letter turns into its nonsense twin (and back): a SWING to the side, at most 46 deg, never edge-on, never mirrored; the swap (g = 3) hides in a deep crouch, then it springs up */
const SWING = (g: number, n: number) => (g <= 0 || g > n + 9 ? 0 : g < 3 ? 0.75 * smooth(g / 3) : g < n ? 0.75 * Math.pow(1 - (g - 3) / (n - 3), 2.4) : -0.14 * Math.sin(((g - n) / 9) * Math.PI));
const flip = (g: number) => (g < 0.4 || g > 7 ? 0 : g < 3 ? -0.3 * smooth((g - 0.4) / 2) : k1(g, [[3, -0.3], [5, 0.16], [7, 0]]));
/** THE ONE POSE FUNCTION of the valley's letters: p = the BASE centre (world) */
export const letterAt = (q: Letter, f0: number): LState => {
  const f = clockOf(f0), id = shotAt(f0).id, place = shotAt(f0).place, r2 = round2(f0), on = place === "valley" && f < (r2 ? q.eaten2 : q.eaten), stage = (r2 ? q.bites2 : q.bites).filter((b) => f >= b).length, fresh = freshAt(f0), p: V3 = [...q.p]; let sq = 0, rz = 0, ry = 0, air = 0;
  for (const [a, n, h, tired] of HOPS) {   // a hop: crouch, a stretched arc (each letter a hair later), a soft landing that rings out
    const g = f - a - 0.35 * q.i; if (g < -3 || g > n + 14) continue; const t = 1 - 0.4 * tired;
    if (g < 0) sq -= 0.14 * t * smooth((g + 3) / 3); else if (g < n) { const u = g / n; p[1] += 4 * h * u * (1 - u) * (1 - 0.3 * tired * hash2(q.i, 3)); sq += 0.13 * t * Math.pow(Math.cos(u * Math.PI), 2) * smooth(g / 2); rz += (q.i % 2 ? 1 : -1) * 0.1 * tired * Math.sin(u * Math.PI); air = 1; } else sq += jolt(g, n, 0.2 * t, 3.4);
  }
  const odd = 1 - fresh, s = q.i % 2 ? 1 : -1;
  if (f < 101) { rz += s * 0.26 * smooth(odd) + 0.03 * odd * Math.sin(f * 0.35 + q.i * 1.7); ry += s * 0.5 * smooth((odd - 0.35) / 0.6); p[1] += 0; }
  else if (id === 2) {
    const fr = k1(f, [[101, 1], [122, 1], [150, 0.6]]); rz += s * (f < BEAT.nonsense ? 0.26 : 0.1) * fr; ry += s * (f < BEAT.nonsense ? 0.5 : 0.12) * fr;            // 101 frozen mid-wobble; 150 the nonsense
    if (f >= BEAT.nonsense) { const g = f - BEAT.nonsense - q.i * 0.5; if (g > 0) { ry += SWING(g, 7) * s; sq += flip(g) + jolt(g, 7, 0.14, 3); } rz += 0.035 * Math.sin(f * 0.16 + q.i * 2); }
  } else if (id === 4) { rz += s * 0.08 + 0.035 * Math.sin(f * 0.2 + q.i * 2) + 0.07 * win(f, BEAT.avalanche, 601, 5, 5) * Math.sin(f * 1.3 + q.i); }
  else if (id === 6) { const g = f - BEAT.back - q.i * 0.6; rz += s * 0.08 * (1 - smooth(g / 5)); if (g > 0) { ry += SWING(g, 8) * s; sq += flip(g); } }
  else if (id === 8 && f0 < BEAT.loopCut) sq += 0.012 * cycSin(f, 1, q.i * 0.2);
  const nons = f >= BEAT.nonsense + 3 + q.i * 0.5 && f < BEAT.back + 3 + q.i * 0.6; sq = Math.max(-0.32, sq);
  return { on, ch: nons ? q.n : q.ch, stage, fresh, p, sx: 1 - 0.6 * sq, sy: 1 + sq, rz, ry, air };
};
/** CAVE: THE GOLDEN WORD. mode "one" = the big proud C on its dais (246-333), "word" = the whole CHEESE flying in (366-443, 485-518, 700-724), each letter with a face. p = BASE centre */
export type WState = { on: boolean; p: V3; h: number; sx: number; sy: number; rz: number; ry: number; lid: number; look: [number, number]; mk: number; o: number; eye: number };
export const WORD_H = 0.36;
export const wordAt = (i: number, f: number): WState => {
  const off: WState = { on: false, p: [0, -50, 0], h: 1, sx: 1, sy: 1, rz: 0, ry: 0, lid: 0, look: [0, 0], mk: 1, o: 0, eye: 1 }, id = shotAt(f).id;
  if (id === 3 && f < BEAT.science) {
    if (i) return off; const g = f - BEAT.shine, sq = jolt(f, 252, 0.1) + (g > -4 && g < 0 ? -0.12 * smooth((g + 4) / 3) : 0) + (g >= 0 && g < 6 ? 0.12 * Math.sin((g / 6) * Math.PI) : 0) + jolt(f, BEAT.shine + 6, 0.12);
    return { ...off, on: true, p: at(LETTER_C, 0.1, g >= 0 && g < 6 ? 0.12 * Math.sin((g / 6) * Math.PI) : 0, 0), h: 0.774, sx: 1 - 0.6 * sq, sy: 1 + sq, rz: 0.05 * Math.sin(f * 0.11), ry: k1(f, [[246, -0.4], [258, 0]]), lid: lidEnv(f, 274), look: [k1(f, [[262, 0], [268, 0.5], [276, -0.4], [282, 0]]), 0], mk: 1 };
  }
  const L = wordLay("CHEESE"), x = L.xs[i] * WORD_H; let d: V3 | null = null, sq = 0, rz = 0; const F = { lid: 0, look: [0, 0.1] as [number, number], mk: 1, o: 0, eye: 1 };
  if (id === 3) {
    // 1st: a bright swoop, everybody jumps ON "light" 388; 2nd 416 lower + slower; it leaves over the lake while the cells go out; 3rd: it drifts in, BUMPS softly into the silence 489, looks at us
    const fly = (a: number, b: number, e: number, o: number, side: number, hang: number) => { const j = side < 0 ? 5 - i : i, g = f - j * 0.9; if (g < a || f >= o + 3) return; const u = clamp01((g - a) / (b - a)), v = clamp01((f - j * 0.5 - e) / (o - e)),   // (j: the letter at the FRONT of the flight leads, in and out: they never run into each other)
      w = 1 - Math.pow(1 - u, 2.4); d = [side * 3.4 * (1 - w) - side * 3.6 * v * v, hang + 0.6 * Math.sin(u * Math.PI) * (1 - u) + 0.5 * v + 0.035 * Math.sin(f * 0.24 + i), -1.6 * (1 - w) * 0]; sq = jolt(g, b, 0.16) + 0.1 * Math.sin(u * Math.PI); rz = -side * 0.3 * (1 - w); };
    if (f < 416) fly(BEAT.fly0, BEAT.hit1 - 2, 399, 407.5, -1, 0); else if (f < 443) { fly(411, 421, 431.5, 440, 1, -0.04); F.mk = 0.6; }   // (both flights end OUTSIDE the frame: 410 and 442)
    else if (f >= BEAT.silence) { const g = f - BEAT.silence - i * 0.25, u = clamp01(g / 4), b = f - BEAT.bump; d = [0.9 * (1 - u) * (1 - u) + (b >= 0 ? 0.2 * (1 - Math.exp(-b / 4)) * 1 : 0), 0.025 * Math.sin(f * 0.2 + i), 0]; sq = b >= 0 ? jolt(b - i * 0.4, 0, 0.12) : 0; F.mk = k1(f, [[487, 0.8], [496, 0], [506, -0.35]]); F.o = win(f, 490, 499, 2, 3) * 0.8; F.look = [k1(f, [[491, 0], [494, -0.9], [498, -0.9], [502, 0.8], [506, 0.8], [510, 0]]), k1(f, [[491, 0], [494, -0.5], [506, -0.4], [510, 0.05]])]; F.lid = Math.max(lidEnv(f, 499), lidEnv(f, 508 + (i ? 1 : 0), 1, 0, 1)); }
  } else if (id === 7) { d = [0, 0.05 + 0.12 * Math.abs(Math.sin((f - 708) * 0.4 + i * 0.3)), 0]; }
  if (!d) return off; if (id === 3 && f >= 501 && f < 518) { F.eye = 1.16; if (i > 1) d = [(d as V3)[0] + 0.5, (d as V3)[1], (d as V3)[2]]; }   // (THE CLOSE-UP: C and H alone, huddled, the biggest eyes of the film)
  const D = d as V3; F.lid = Math.max(F.lid, lidEnv(f, 392 + i, 1, 1, 1), lidEnv(f, 429 + i, 1, 1, 1));
  const K = f >= 501 && f < 518 ? 1 : f >= 485 && f < 501 ? 0.9 : 0.86, dx = f >= 485 && f < 501 ? -0.12 : 0, up = id === 7 ? -0.04 : f < 379 ? -0.2 : f < 416 ? 0.01 : 0;   // (per framing: the outer cells stay visible, the last E stays whole)
  return { on: true, p: at(WORD_C, (x + D[0]) * K + dx, D[1] * K + up, D[2] + 0.12 * L.xs[i] * L.xs[i] * WORD_H), h: WORD_H * K, sx: 1 - 0.6 * sq, sy: 1 + sq, rz, ry: F.eye > 1 ? (i ? -0.16 : 0.16) : 0, ...F };
};
/** THE CELLS (0..4 = left to right; 2 = the top one, the LAST to sleep). Each arrival [frame, strength 0..1]; OUT = the frame each one stops answering (dims, shuts its eyes) */
export const CELL_HITS: [number, number][] = [[BEAT.hit1, 1], [WF.again, 0.95], [BEAT.hit2 + 1, 0.55], [WF.again2 + 5, 0.4], [BEAT.wake, 1], [WF.cheese8, 1]];
export const CELL_OUT = [450, 463, 471, 457, 446];
export type CState = { e: number; hop: number; sq: number; lidL: number; lidR: number; mk: number; o: number; look: [number, number]; tilt: number; happy: number };
export const cellAt = (i: number, f: number): CState => {
  const id = shotAt(f).id, late = [1, 3, 0, 4, 2][i] * 0.9; let e = 0.4, hop = 0, sq = 0.018 * Math.sin(f * 0.12 + i * 1.9), lid = 0.35, mk = 0.4, o = 0, tilt = 0, happy = 0; const look: [number, number] = [0, 0];
  const awake = id === 7 ? 1 : f < 285 ? 0.7 : f < BEAT.science ? 0.3 : f < 416 ? 1 : f < 443 ? 0.55 : 0.35, out = id === 5 || (id === 3 && f >= CELL_OUT[i]);
  if (id === 3 && f >= 285 && f < BEAT.science) { lid = 0.62; mk = -0.1; tilt = (i % 2 ? 1 : -1) * 0.14; sq -= 0.09; e = 0.3; const y = i === 1 || i === 2 ? win(f, BEAT.yawn + (i === 2 ? 5 : 0), 330 + (i === 2 ? 3 : 0), 6, 5) : 0; if (y > 0) { o = y; lid = Math.max(lid, y); sq += 0.13 * y; tilt *= 1 - y; } }   // (THE YAWN: closed eyes, a small round "o")
  else { lid = 0.55 * (1 - awake); mk = awake; e = 0.18 + 0.32 * awake; }
  for (const [a, s] of CELL_HITS) { const g = f - a - late * (2 - s); if (g < -4 || g > 26 || out) continue; const n = 9 + 2 * (1 - s); if (g < 0) sq -= 0.13 * s * smooth((g + 4) / 3.5); else if (g < n) { const u = g / n; hop += 4 * 0.34 * s * s * u * (1 - u); sq += 0.12 * s * Math.pow(Math.cos(u * Math.PI), 2); } else sq += jolt(g, n, 0.17 * s); if (g >= 0) { const q = Math.exp(-g / 16); e = Math.max(e, 0.25 + 0.95 * s * q); if (s > 0.8) happy = Math.max(happy, win(g, 1, 16, 2, 4)); lid = Math.min(lid, 0.6 * (1 - s)); mk = Math.max(mk, s); } }
  if (id === 3 && f >= 366 && f < 443) look[1] = -0.1; if (id === 3 && f >= 366 && f < 388) look[0] = k1(f, [[366, -0.8], [386, 0]]) * 0.8;
  if (id === 3 && f >= 443) lid = Math.max(lid, k1(f, [[443, 0.45], [CELL_OUT[i], 1]]));
  if (out) { const g = id === 5 ? 99 : f - CELL_OUT[i]; e = 0.5 * Math.exp(-g / 4) * (g < 90 ? 1 : 0) + 0.05; lid = 1; mk = 0.3; o = 0; sq = -0.12 * smooth(g / 6) + 0.02 * Math.sin(f * 0.13 + i); tilt = (i % 2 ? 1 : -1) * 0.13 * smooth(g / 8); }
  let lidR = lid; if (i === 2 && id === 3) { const w = win(f, BEAT.lastEye, 483, 2, 3); lidR = lid * (1 - 0.85 * w); e = Math.max(e, 0.3 * w); }   // (the last one opens ONE eye ... and closes it)
  return { e, hop, sq: Math.max(-0.3, sq), lidL: lid, lidR, mk, o, look, tilt, happy };
};
/** THE NOISE (518-601): grey nonsense shapes. The first few tumble out of the echo (from the right ridge), then THE AVALANCHE rolls past BEHIND the letters' bank edge, right -> left (safe distance: always z < NOISE_Z,
 *  in two lanes: smaller shapes in FRONT of the letters, big ones BEHIND them: nothing passes through a letter). f0 = its start, v = m / frame */
export const NOISE_N = 46, NOISE_Z = -4.5;
export type Noise = { j: number; ch: Ch; f0: number; x0: number; v: number; z: number; h: number; bounce: number; ph: number; tone: number };
export const NOISES: Noise[] = Array.from({ length: NOISE_N }, (_, j): Noise => { const early = j < 7, front = !early && j % 2 === 0, h = early ? 0.46 + 0.18 * hash2(j, 1) : front ? 0.36 + 0.3 * hash2(j, 1) : 1.0 + 0.9 * hash2(j, 1); return { j, ch: `N${j % 6}` as Ch, f0: early ? 519 + j * 7 : 560 + 26 * Math.pow(hash2(j, 2), 0.9), x0: early ? 3.6 : 4.8 + 2.2 * hash2(j, 3), v: early ? 0.11 + 0.03 * hash2(j, 4) : 0.25 + 0.09 * hash2(j, 4), z: early ? -4.7 - 0.28 * (j % 3) : front ? -4.6 - 0.75 * hash2(j, 5) : -7.7 - 1.3 * hash2(j, 5), h, bounce: 9 + 5 * h, ph: hash2(j, 6), tone: hash2(j, 7) }; });
export type NState = { on: boolean; c: V3; r: V3; s: number; sq: number };
export const noiseAt = (q: Noise, f: number): NState => {
  const g = f - q.f0; if (f < 518 || f >= 601 || g < 0) return { on: false, c: [0, -50, 0], r: [0, 0, 0], s: 0, sq: 0 };
  const x = q.x0 - q.v * g, z = q.z, n = g / q.bounce + q.ph, u = n - Math.floor(n), H = 0.62 * q.h + 0.25, y = terrAt(x, z) + 0.42 * q.h + 4 * H * u * (1 - u), sq = -0.2 * Math.exp(-Math.min(u, 1 - u) * q.bounce / 1.2);
  return { on: x > -6.5, c: [x, y, z], r: [0.35 * Math.sin(g * 0.2 + q.j), 0.5 * Math.sin(g * 0.13 + q.j * 2), (g * q.v) / (0.5 * q.h) * 0.72 + q.j], s: q.h * smooth(g / 5), sq };
};
/** THE LANDINGS (thuds, bumps): camera bumps, dust and sound. kick = mass 0..1.6 */
export type Land = { f: number; kind: "letters" | "noise" | "bump" | "goat" | "cells"; p: V3; w: number; kick: number };
export const LANDS: Land[] = [
  ...HOPS.map(([a, n, h]): Land => ({ f: a + n, kind: "letters", p: [0, BANK_Y, BANK_Z], w: LAY.w * LET_W, kick: 0.25 + 2.2 * h })),
  ...NOISES.filter((q) => q.h > 0.62 || q.j < 7).flatMap((q): Land[] => { const out: Land[] = []; for (let n = Math.ceil(q.ph + 0.01); n < 9; n++) { const f = q.f0 + (n - q.ph) * q.bounce, x = q.x0 - q.v * (f - q.f0); if (f < 600 && x > -3 && x < 3.2) out.push({ f: Math.round(f), kind: "noise", p: [x, terrAt(x, q.z), q.z], w: q.h * 0.8, kick: 0.25 + 0.6 * q.h }); } return out; }),
  { f: BEAT.bump, kind: "bump", p: WORD_C, w: 0.5, kick: 0.35 } as Land, { f: BEAT.hiccup + 5, kind: "goat", p: ROCK_F, w: 0.5, kick: 0.5 } as Land,
  ...CELL_HITS.map(([a, s]): Land => ({ f: a + 10, kind: "cells", p: CELL_P[2], w: 2, kick: 0.45 * s })),
].sort((a, b) => a.f - b.f);
/** THE GOAT'S BEATS (sound + acting): chew = a slow round chew window [a, b], look = it looks at us, innocent, gulp, hiccup */
export const GOAT_BEATS = { chew: [[31, 45], [60, 100], [122, 149], [165, 204], [518, 541], [601, 655], [724, 799]] as [number, number][], gulp: [98, 200, 240, 538, 738, 797], look: [186, 640, 806], hiccup: BEAT.hiccup };

// ---------------- story state ----------------
/** THE FOG (cloud sea) in the valley 0..1: rolls in with THE TURN, lies over the noise, opens 657-682 */
export const fogAt = (f: number) => (f >= 205 && f < 246 ? k1(f, [[205, 0], [227, 1]]) : f >= 518 && f < 657 ? 0.8 : f >= 657 && f < 724 ? k1(f, [[657, 0.5], [682, 0]]) : 0);

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this + follow-through) ----------------
export type Who = "bean" | "pal" | "goat";
export type Costume = "alp" | "labcoat" | "day" | "goat";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the feet); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck (m); shrug (m); arm (m, mittens further out); armUp (m); tuck 0..1.
 *  THE GOAT uses: p, hop, sq, lean, turn, tilt, lids, look, wide, brow, happy, pitch + chew (0..1), cheek (0..1 full cheeks), fat (0..1 = letters inside) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; arm: number; armUp: number; tuck: number; chew: number; cheek: number; fat: number; bend: number; costume: Costume };
const P0 = (p: V3, costume: Costume): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0, brow: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, arm: 0, armUp: 0, tuck: 0, chew: 0, cheek: 0, fat: 0, bend: 0, costume });
const OFF: Pose = { ...P0([0, -50, 0], "alp"), on: false };
/** a MOVE track: from v0, each [f0, frames, to, anticipation, overshoot] winds up the other way, whips over, overshoots, settles */
export const mv = (f: number, v0: number, M: number[][]): number => {
  let v = v0;
  for (const [f0, d, to, an = 0.12, ov = 0.1] of M) { if (f < f0) break; const u = (f - f0) / d, D = to - v; v += D * (u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.4) * Math.cos((f - f0 - d) * 0.9)); }
  return v;
};
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft two-frame landing squash that rings out */
const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0, air: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)), air: 0 };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))), air: Math.sin(u * Math.PI) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]), air: 0 };
};
const hop = (o: Pose, f: number, f0: number, h?: number, n?: number, an?: number, sq?: number) => { const q = hopA(f, f0, h, n, an, sq); o.hop += q.y; o.sq += q.sq; o.arm += 0.035 * q.air; o.armUp += 0.03 * q.air; };
/** the eyes run ahead of the head by 2 frames */
const lead = (T: (f: number) => number, f: number, k = 1.9) => Math.max(-1, Math.min(1, k * T(f + 2)));
/** a CALL: a deep breath (chest out, 5 frames), then the whole body throws the word out ON f0; s = strength 1 -> 0 (each repetition is flatter) */
const call = (o: Pose, f: number, f0: number, s: number, n = 14) => {
  if (f < f0 - 7 || f > f0 + n + 6) return; const b = win(f, f0 - 7, f0 + 1, 5, 1.5), g = f - f0;
  o.sq += 0.07 * s * b; o.bend -= 0.07 * s * b; o.shrug += 0.03 * s * b; o.pitch -= 0.25 * s * b;
  if (g >= 0 && g < n) { const k = win(g, -0.5, n, 1.5, 5); o.mouth = "o"; o.mk = (0.45 + 0.5 * s) * k; o.sq += jolt(f, f0, 0.1 * s + 0.02); o.bend += 0.08 * s * k; o.arm += 0.05 * s * k; o.armUp += 0.08 * s * k; o.pitch -= 0.15 * s * k; o.wide = Math.max(o.wide, 0.3 * s * k); }
};
/** AGAIN (clock w = -9 .. 101): the cheer sinks step by step into doubt */
const beanAgain = (w: number): Pose => {
  const o = P0(BEAN_V, "alp"), T = (g: number) => mv(g, -0.1, [[16, 7, 0.2], [27, 5, 0], [36, 5, 0.45], [46, 6, -0.3], [58, 6, 0], [75, 9, 0.12], [88, 8, -0.2]]); o.turn = T(w); o.look = [lead(T, w), k1(w, [[14, 0.03], [18, -0.4], [28, 0.03], [33, -0.45], [44, -0.4], [48, -0.5], [58, -0.6], [71, -0.5], [76, -0.7], [98, -0.6]])];
  o.mouth = w < 31 ? "grin" : w < 45 ? "smile" : w < 58 ? "flat" : "wobble"; o.mk = w < 31 ? 1 : w < 45 ? 0.4 : 0.6; o.happy = win(w, 17, 27);
  o.brow = k1(w, [[-9, 6], [28, 7], [36, 12], [47, 2], [60, -9], [74, -6], [90, 9]]); o.wide = k1(w, [[-9, 0.2], [30, 0.2], [40, 0.45], [50, 0.2], [60, 0.1], [82, 0.5]]); const sq = win(w, 60, 74, 3, 3); o.lidL = 0.5 * sq; o.lidR = 0.3 * sq;
  o.tilt = k1(w, [[-9, -0.03], [12, 0.05], [28, -0.04], [36, 0.1], [48, -0.11], [62, 0.14], [74, 0.02], [92, -0.12]]); o.lean = k1(w, [[0, 0], [38, 0.02], [50, -0.02], [64, 0.03], [90, -0.02]]);
  for (const r of REPS) call(o, w, r.f, [1, 0.8, 0.55, 0.35, 0.22][r.k], r.k === 4 ? 26 : 12); hop(o, w, 13, 0.08, 7, 3, 0.12); return o;
};
const beanWait = (f: number): Pose => {
  const two = f >= 122 && f < 164, o = P0(two ? BEAN_2 : BEAN_V, "alp"), T = (g: number) => mv(g, 0, [[103, 7, 0.15], [124, 6, -0.45], [136, 5, 0.5], [151, 5, 0], [156, 5, 0.42], [166, 6, 0], [208, 7, 0.4], [220, 7, -0.3], [229, 6, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[101, 0.03], [122, -0.2], [126, -0.85], [148, -0.8], [152, 0.03], [166, -0.3], [170, -0.85], [183, -0.85], [207, -0.3], [226, -0.3], [231, -0.9]])];
  o.sq += jolt(f, 101, 0.08) + jolt(f, 150, 0.12); o.mouth = f < 110 ? "o" : f < 122 ? "flat" : f < 150 ? "wobble" : f < 164 ? "o" : f < 183 ? "wobble" : "flat"; o.mk = f < 110 ? 0.25 : f < 150 ? 0.7 : f < 164 ? 0.7 : 0.6; o.wide = k1(f, [[101, 0.9], [120, 0.3], [128, 0.8], [149, 0.6], [152, 1], [164, 0.9], [172, 0.5], [176, 0.9], [204, 0.6], [212, 0.8], [240, 0.7]]);
  o.brow = k1(f, [[101, 14], [118, 2], [127, 12], [140, -8], [149, -6], [152, 16], [164, 12], [168, -8], [175, 13], [205, 4], [215, 10]]); o.tilt = k1(f, [[101, 0], [112, 0.1], [122, 0.04], [130, -0.1], [142, 0.12], [152, 0], [160, -0.08], [168, 0.12], [178, -0.1], [205, 0], [220, 0.08]]); o.lean = k1(f, [[122, 0], [132, -0.02], [146, 0.02], [152, -0.02], [207, 0], [218, -0.03], [232, 0.02]]); o.pitch = k1(f, [[122, 0], [127, -0.4], [148, -0.35], [152, 0], [168, 0], [172, -0.4], [183, -0.4], [228, 0], [233, -0.5]]);
  o.shrug = 0.03 * win(f, 150, 166, 2, 5) + 0.03 * win(f, 172, 184, 3, 2) + 0.02 * win(f, 212, 246, 5, 2); return o;
};
const palWait = (f: number): Pose => {
  if (f < 122 || f >= 164) return OFF; const o = P0(PAL_2, "day"), T = (g: number) => mv(g, 0, [[126, 6, 0.4], [138, 5, -0.5], [152, 5, 0], [158, 5, -0.42]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[122, 0.03], [128, -0.85], [148, -0.8], [153, 0.03]])]; o.sq += jolt(f, 151, 0.12); o.mouth = f < 136 ? "flat" : f < 151 ? "wobble" : "o"; o.mk = 0.6;
  o.wide = k1(f, [[122, 0.3], [130, 0.8], [150, 0.5], [153, 1]]); o.brow = k1(f, [[122, 0], [130, 11], [141, -10], [151, -4], [154, 16]]); o.tilt = k1(f, [[122, 0], [131, 0.11], [144, -0.12], [153, 0], [161, 0.1]]); o.lean = k1(f, [[122, 0], [132, 0.02], [146, -0.02], [153, 0.02]]); o.pitch = k1(f, [[122, 0], [128, -0.4], [148, -0.35], [152, 0]]); o.shrug = 0.03 * win(f, 151, 166, 2, 5); return o;
};
/** CAVE: BEAN as the scientist (hands empty) */
const beanCave = (f: number): Pose => {
  if (f < BEAT.science || (f >= 416 && f < 443) || (f >= 466 && f < 601)) return OFF; const o = P0(f < 601 ? BEAN_C : BEAN_C2, "labcoat");
  if (f >= 443 && f < 601) {   // UNTIL THEY JUST...: one light after the other goes out around him (right 446, left 450, right 457, left 463); he whips round to each one, too late
    const T = (g: number) => mv(g, 0, [[445, 4, 0.5, 0.1, 0.12], [450, 4, -0.5, 0.08, 0.12], [456, 4, 0.42, 0.08, 0.12], [461, 5, -0.3, 0.08, 0.1]]); o.turn = T(f); o.bend = -0.05 * T(f - 1); o.sq += jolt(f, 446, 0.05) + jolt(f, 451, 0.05) + jolt(f, 457, 0.04) - 0.03 * smooth((f - 456) / 8); o.shrug = 0.03 * smooth((f - 446) / 12); o.tilt = k1(f, [[443, 0], [448, 0.07], [453, -0.08], [459, 0.07], [465, -0.05]]); return o; }
  if (f < 601) { const T = (g: number) => mv(g, 0, [[338, 7, -0.4], [351, 5, 0.1], [362, 6, 0.4], [370, 6, -0.55], [382, 6, 0], [396, 6, 0.3], [406, 6, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[336, 0.03], [340, -0.6], [350, 0.03], [361, -0.4], [380, -0.5], [398, -0.9], [410, 0.03]])]; o.mouth = f < 379 ? "smile" : f < 392 ? "o" : "grin"; o.mk = f < 379 ? 0.7 : 0.8; hop(o, f, 334, 0.07, 7, 3, 0.12); hop(o, f, WF.up, 0.06, 8, 4, 0.12); hop(o, f, 407, 0.06, 6, 3, 0.1);
    o.brow = k1(f, [[333, 6], [348, 12], [360, 2], [372, 8], [388, 16], [404, 8]]); o.wide = k1(f, [[333, 0.1], [370, 0.3], [386, 1], [402, 0.4]]); o.happy = win(f, 400, 412); o.tilt = k1(f, [[333, 0], [342, -0.08], [354, 0.05], [364, 0.09], [378, -0.05], [392, 0.03], [406, -0.05]]); o.bend = mv(f, 0, [[340, 6, -0.05], [352, 5, 0.03], [364, 6, 0.06], [382, 5, -0.04], [398, 6, 0]]); o.pitch = k1(f, [[338, 0], [342, -0.3], [350, 0], [386, -0.2], [396, -0.35], [408, 0]]); return o; }
  const T = (g: number) => mv(g, 0.3, [[610, 6, -0.4], [622, 5, 0], [638, 6, 0.42], [650, 5, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[601, 0.03], [608, 0.03], [612, -0.6], [622, -0.5], [626, 0.03]])]; o.mouth = f < 616 ? "smile" : "flat"; o.mk = 0.5; o.brow = k1(f, [[601, 4], [612, 10], [636, 2], [642, 12]]); o.wide = k1(f, [[601, 0.2], [614, 0.5], [640, 0.4]]); o.tilt = k1(f, [[601, 0.03], [614, -0.08], [628, 0.02], [642, 0.08], [654, 0]]); hop(o, f, WF.semantic - 1, 0.05, 6, 3, 0.1); hop(o, f, WF.satiation - 1, 0.05, 6, 3, 0.1); return o;
};
const palCave = (f: number): Pose => { if (f < 601 || f >= 657) return OFF; const o = P0(PAL_C2, "day"), T = (g: number) => mv(g, -0.35, [[612, 6, 0], [625, 6, -0.45], [642, 6, 0]]); o.turn = T(f); o.look = [lead(T, f), 0.03]; o.mouth = f < 634 ? "flat" : "o"; o.mk = f < 634 ? 0.6 : 0.35; o.brow = k1(f, [[601, 2], [616, 12], [630, -4], [640, 13]]); o.wide = k1(f, [[601, 0.2], [618, 0.6], [636, 0.8]]); o.tilt = k1(f, [[601, -0.04], [618, 0.09], [630, -0.06], [644, 0.06]]); hop(o, f, WF.satiation, 0.05, 6, 3, 0.1); o.bend = mv(f, 0, [[616, 6, 0.04], [636, 6, -0.03]]); return o; };
/** NOISE: BEAN calls, only nonsense answers; then both duck as the avalanche passes far behind */
const noiseAct = (who: "bean" | "pal", f: number): Pose => {
  if (who === "pal" && f < 541) return OFF; const bean = who === "bean", o = P0(f < 541 ? BEAN_V : bean ? BEAN_2 : PAL_2, bean ? "alp" : "day"), s = bean ? 1 : -1, L = bean ? 0 : 1.6, T = (g: number) => mv(g, bean ? 0 : -0.3, [[525, 6, 0.4], [543 + L, 6, 0.5], [556 + L, 6, 0.4 * s], [566, 5, 0], [574 + L, 5, 0.6], [584, 9, -0.4], [594, 6, 0]]);
  o.turn = T(f); o.look = [lead(T, f), k1(f, [[522, 0.03], [527, -0.4], [541, -0.3], [570, -0.3], [580, -0.2]])]; if (bean) call(o, f, 520, 0.6, 9); if (f >= 529 || !bean) { o.mouth = f < 541 ? "flat" : f < 572 ? "wobble" : "o"; o.mk = 0.7; }
  o.wide = k1(f, [[522, 0.2], [530, 0.8], [552, 0.5], [570, 0.6], [576, 1]]); o.brow = k1(f, [[520, 6], [530, 13], [548, -6], [560, 9], [575, 16]]); o.tilt = s * k1(f, [[520, 0], [534, 0.09], [548, -0.1], [562, 0.07], [576, -0.03], [592, 0.05]]); o.sq += jolt(f, 574, 0.1) - 0.05 * win(f, 574, 601, 4, 2) + 0.012 * win(f, 574, 601, 4, 4) * Math.sin(f * 2.1); o.shrug = 0.035 * win(f, 572, 606, 3, 2); o.lean = s * k1(f, [[572, 0], [578, -0.02], [596, 0]]); hop(o, f, WF.noise - 1, 0.09, 7, 2, 0.13); return o;
};
/** A BREAK: one long slow breath with closed eyes ... and the picture is back */
const breakAct = (who: "bean" | "pal", f: number): Pose => {
  const bean = who === "bean"; if (!bean && f >= BEAT.back) return OFF; const o = P0(f < BEAT.back ? (bean ? BEAN_2 : PAL_2) : BEAN_V, bean ? "alp" : "day"), L = bean ? 0 : 3, b = k1(f - L, [[657, 0], [670, 1], [676, 1], [690, 0]]);
  if (f < BEAT.back) { const shut = win(f, 656 + L * 0.5, 720, 3, 1); o.lidL = o.lidR = shut; o.sq = 0.05 * b; o.shrug = 0.035 * b; o.arm = 0.02 * b; o.armUp = 0.03 * b; o.pitch = -0.35 * b; o.mk = 0.6; o.blush = 0.95; o.tilt = (bean ? 1 : -1) * k1(f, [[657, 0], [674, 0.05], [690, 0.02]]); o.bend = (bean ? -1 : 1) * 0.02 * b; o.brow = 5; return o; }
  const g = f - BEAT.back; o.mouth = g < 4 ? "o" : "grin"; o.mk = g < 4 ? 0.5 : 1; o.wide = k1(g, [[0, 0.4], [3, 1], [10, 0.6]]); o.brow = k1(g, [[0, 4], [3, 17], [12, 9]]); o.look = [0, k1(g, [[0, -0.6], [8, -0.9], [12, -0.4]])]; o.pitch = -0.3; hop(o, f, 697, 0.07, 8, 3, 0.13); o.blush = 0.9; o.tilt = k1(g, [[0, 0], [6, 0.07], [12, -0.04]]); return o;
};
const endAct = (who: "bean" | "pal", f: number): Pose => {
  const bean = who === "bean", lau = f >= BEAT.laugh, o = P0(lau ? (bean ? [-0.03, 0, 0] : [0.81, 0, 0]) : bean ? BEAN_2 : PAL_2, bean ? "alp" : "day"), s = bean ? 1 : -1, L = bean ? 0 : 1.6;
  const T = (x: number) => mv(x, 0.4 * s, [[741 + L, 5, 0], [756 + L, 5, 0.35 * s], [764 + L, 5, 0], [784 + L, 5, 0.32 * s], [792 + L, 5, 0], [800 + L, 5, 0.5 * s], [806 + L, 6, 0.62 * s], [819 + L, 5, 0.3 * s], [825 + L, 4, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[776, 0.03], [780, 0.8], [787, 0.8], [790, 0.03], [799, 0.03], [802, -0.7], [806, -0.6], [810, 0.45], [817, 0.4], [820, 0.03]])];
  o.mouth = f < 806 ? "grin" : f < 820 ? "o" : "smile"; o.mk = f < 806 ? 1 : f < 820 ? 0.4 : 0.6; for (const a of [726, 746, 765, 777]) hop(o, f, a + L, 0.09, 8, 4, 0.13); o.happy = Math.max(win(f, 727 + L, 737 + L), win(f, 747 + L, 755 + L), win(f, 801, 806)); o.brow = k1(f, [[724, 8], [742, 4], [750, 10], [762, 4], [768, 9], [780, 5], [800, 8], [808, 16], [822, 4]]); o.wide = win(f, 806, 826, 3, 4) * 0.9;
  o.tilt = s * k1(f, [[724, 0.02], [732, 0.07], [745, -0.03], [757, 0.06], [770, -0.06], [784, 0.05], [800, 0], [811, -0.09], [822, 0.03]]); o.bend = s * k1(f, [[724, 0], [734, -0.03], [748, 0.02], [764, -0.02], [780, 0.02], [811, -0.03], [824, 0]]); o.sq += jolt(f, 807 + L, 0.09); o.blush = 0.95; o.pitch = k1(f, [[776, 0], [781, 0.45], [788, 0], [808, 0], [811, 0.3], [820, 0]]); return o;
};
/** where THE GOAT stands per framing: F = the front boulder, B = the back boulder, L = on the letters' bank, C = the cave's slab; X = not in this framing. Never closer than half a mitten to anybody */
const GSPOT: Record<string, V3> = { F: ROCK_F, B: ROCK_B, L: [2.04, BANK_Y, BANK_Z + 0.35], C: GOAT_C, D: at(DAIS, -0.56, 0, 0.05), Z: at(ROCK_B, -0.02, 0, 0), V: at(ROCK_B, -0.13, 0, 0), Y: at(ROCK_B, -0.05, 0, 0), W: at(ROCK_B, -0.04, 0, 0), M: at(DAIS, 0.2, 0, 0), H: at(CAVE, -0.44, 0.76, -1.12) };   // (H: right under C + H, only its hungry face is in the frame)
const GCUT: Record<number, string> = { 0: "F", 31: "L", 45: "F", 58: "X", 72: "F", 101: "L", 122: "B", 150: "B", 164: "F", 183: "F", 205: "F", 246: "D", 285: "X", 309: "X", 333: "C", 357: "X", 379: "C", 416: "X", 443: "X", 466: "X", 485: "X", 501: "H", 518: "F", 541: "B", 572: "B", 601: "M", 657: "B", 667: "B", 694: "F", 708: "X", 724: "V", 740: "W", 776: "Y", 800: "Z", 831: "F" };
export const goatSpot = (f: number): V3 | null => { const k = GCUT[cutAt(f)[0]]; return k === "X" ? null : GSPOT[k]; };
const goatAct = (f0: number): Pose => {
  const P = goatSpot(f0); if (!P) return OFF; const w = clockOf(f0), f = f0 >= BEAT.loopCut ? w : f0, o = P0(P, "goat"), T = (g: number) => mv(g, 0.12, [[14, 6, 0.4], [26, 5, 0], [50, 6, -0.4], [75, 7, 0.4], [92, 6, 0], [104, 6, 0.4], [118, 5, 0], [130, 6, 0.45], [146, 5, 0], [172, 6, 0.4], [184, 6, 0.15], [196, 6, 0], [212, 6, 0.45], [226, 6, 0], [250, 7, 0.5], [280, 6, 0], [340, 6, 0.4], [352, 6, 0], [368, 6, -0.4], [382, 6, 0.4], [404, 6, 0], [526, 6, 0.5], [546, 6, 0], [575, 5, 0.5], [588, 7, -0.4], [606, 6, 0.35], [636, 6, 0], [672, 8, 0], [698, 5, 0.4], [729, 6, 0], [752, 6, 0.4], [766, 6, 0], [786, 6, 0.4], [798, 3, 0.1], [806, 6, 0], [820, 4, 0]]);
  o.turn = T(f); o.look = [lead(T, f), 0.03]; o.fat = goatFat(f0); o.wide = 0.45; for (const [a, b] of GOAT_BEATS.chew) if (f >= a && f < b) { o.chew = win(f, a - 1, b + 1, 3, 3); o.cheek = Math.max(o.cheek, o.chew); }
  for (const r of REPS) hop(o, f, r.f + 2, 0.08 - 0.012 * r.k, 6, 3, 0.15); for (const [a, h] of [[390, 0.09], [579, 0.1], [699, 0.09], [727, 0.08], [751, 0.06], [778, 0.05]]) hop(o, f, a, h, 6, 3, 0.15); o.sq += jolt(f, 101, 0.1) + jolt(f, 151, 0.1);
  o.brow = k1(f, [[0, 4], [101, 12], [118, 4], [150, 12], [164, 2], [190, 8], [205, 2], [574, 14], [600, 4], [806, 2], [812, 10], [818, 16], [828, 6]]); o.tilt = k1(f, [[0, 0.04], [20, -0.06], [40, 0.06], [80, -0.08], [104, 0.1], [130, -0.08], [172, 0.09], [186, -0.04], [196, 0.07], [215, -0.06], [260, 0.08], [350, -0.07], [390, 0.06], [530, 0.1], [560, -0.07], [610, 0.06], [645, -0.06], [676, 0.05], [700, -0.06], [735, 0.07], [760, -0.06], [790, 0.05], [806, 0], [814, 0.06], [826, 0]]);
  if (f >= 657 && f < BEAT.back) { const b = k1(f, [[659, 0], [673, 1], [679, 1], [691, 0]]); o.lidL = o.lidR = win(f, 658, 720, 4, 1); o.sq += 0.05 * b; o.turn = 0; }
  if (f >= 183 && f < 205) { const s = Math.max(lidEnv(f, 191, 4, 3, 4), 0.3); o.lidL = o.lidR = s; o.sq += 0.015 * Math.sin(f * 0.5); o.wide = 0.3; }                       // (THE CHEW: slow, content, total innocence)
  if (f0 >= BEAT.laugh && f0 < BEAT.loopCut) { o.cheek = k1(f, [[800, 1], [815, 0.8], [819, 0.2]]); o.wide = k1(f, [[800, 0.4], [806, 0.7], [817, 0.6], [819, 1], [828, 0.8]]); o.happy = win(f, 823, 836, 2, 3); hop(o, f, BEAT.hiccup, 0.07, 5, 2, 0.2); }   // (round as a ball; one tiny hiccup)
  return o;
};
const BL: Record<Who, number[]> = { bean: [24, 52, 84, 118, 134, 222, 344, 374, 454, 536, 558, 606, 628, 704, 743, 773, 797], pal: [128, 146, 553, 568, 620, 648, 744, 772, 798], goat: [18, 35, 54, 80, 110, 128, 145, 176, 216, 256, 276, 348, 376, 400, 530, 550, 594, 614, 636, 702, 731, 760, 783, 804, 815] };
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, id = shotAt(f).id; let o: Pose;
  if (who === "goat") o = goatAct(f);
  else if (hookSide(f)) o = who === "bean" ? beanAgain(clockOf(f)) : OFF;
  else if (id === 2) o = who === "bean" ? (f >= 183 && f < 205 ? OFF : beanWait(f)) : palWait(f);
  else if (id === 3 || id === 5) o = who === "bean" ? beanCave(f) : palCave(f);
  else if (id === 7) o = OFF;
  else if (id === 4) o = noiseAct(who, f);
  else if (id === 6) o = breakAct(who, f);
  else o = endAct(who, f);
  if (!o.on) return o; o = { ...o, p: [...o.p], look: [...o.look] };
  if (hookSide(f)) { const b = lidEnv(wrapF(f), wrapF(BEAT.loopCut) + 4, 2, 1, 2); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  if (o.happy < 0.1 && o.wide < 0.95) for (const p of BL[who]) { const b = lidEnv(f, p); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += (who === "goat" ? 0.012 : 0.007) * cycSin(f, 1, who === "bean" ? 0 : who === "pal" ? 0.4 : 0.7); return o;
};
/** who CAN be in shot id (overlays keep off their faces) */
export const inShot = (id: number): Who[] => (id === 1 ? ["bean", "goat"] : id === 3 ? ["bean", "goat"] : id === 7 ? [] : ["bean", "pal", "goat"]);
/** are BEAN and PAL both on (the inner arms hug the bodies: a clear gap between the two mittens) */
export const duoAt = (f: number) => (f >= 122 && f < 164) || (f >= 541 && f < BEAT.back) || (f >= 724 && f < BEAT.loopCut);
export const seatAt = (who: Who, id: number): V3 => { const c = id === 3 || id === 5 || id === 7; return who === "goat" ? (c ? GOAT_C : ROCK_F) : who === "pal" ? (c ? PAL_C2 : PAL_2) : c ? BEAN_C : BEAN_V; };

// ---------------- labels + ending ----------------
/** THE LABEL (601-650): SEMANTIC settles on its word 616, SATIATION on 634; y = its centre, cap = the cap height (fractions of the height) */
export const LABEL_SCR: [number, number, number] = [0.5, 0.205, 0.066], BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.377, 0.0605];
export const labelAt = (t: number) => { const f = t * FPS; return { plate: labelFrom(f, WF.semantic - 9, WF.semantic - 1, BEAT.labelOut), a: labelFrom(f, WF.semantic - 5, WF.semantic + 1, BEAT.labelOut), b: labelFrom(f, WF.satiation - 5, WF.satiation + 1, BEAT.labelOut) }; };
export const bubbleAt = (t: number) => labelFrom(t * FPS, 743, WF.happened, 793);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, 776, WF.tell + 5, 793), bob: f > 782 && f < 798 ? Math.abs(Math.sin(((f - 782) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const CE_PAL = {
  ink: "#241726", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", puff: "#fff2e0", puffDk: "#e8c8a8", puffCave: "#e2d2ff", puffMist: "#eef0fa",
  // valley
  grass: "#5cbf4a", grassHi: "#b8e45c", grassLo: "#23864e", leaf: "#2f9a4e", rock: "#8f86a6", rockHi: "#d9cfe0", rockLo: "#5f5880", lake: "#19c3c9", lakeHi: "#8ff0e4", lakeLo: "#0c7ea6", snow: "#fff4ee", mtA: "#6f8fd8", mtB: "#4f6fc0", mtC: "#3c7f8a", mtLit: "#ffc49a",
  wood: "#a8562c", woodDk: "#6a3020", woodHi: "#dd924e", stone: "#a79fb4", stoneDk: "#756d8c", sunCore: "#fffbe0", sunRim: "#ff9a3a", petals: ["#fff8f0", "#ff7ab0", "#ffd23a", "#a98cff", "#5ab4ff"],
  // the word
  cheese: "#ffc21a", cheeseHi: "#ffe27a", cheeseDk: "#e88a12", grey: "#b3aeca",
  // cave
  violet: "#7a3cf0", violetDk: "#34167a", teal: "#17c8c0", tealDk: "#0a5f86", amber: "#ffab2e", caveFloor: "#5a34b8", cells: ["#ff6fae", "#36d6c4", "#ffb52e", "#7aa2ff", "#b478ff"],
  // goat
  goat: "#fffdf8", goatDk: "#cfc6e2", goatFace: "#fff1df", horn: "#c9a27c", hornDk: "#8f6a56", scarf: "#ff4a4a", scarfDk: "#c4283c", hoof: "#5b4458", nose: "#e88a98",
  // overlays
  cloud: "#ffffff", cloudDk: "#c9d2f4", labelBg: "#ffd23a", labelInk: "#2a1c3a", bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- CAMERAS (first pass: every character shot is framed by HEAD WIDTH so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" };
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the base; default
 *  the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right: what stands behind slides screen-right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, T = Math.tan((fov * Math.PI) / 360), d = h / (2 * T), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * T), pt = phi - psi, C: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: C, look: [C[0] - Math.sin(a) * Math.cos(pt) * d, C[1] + Math.sin(pt) * d, C[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const VA = (x: number, z = 0): V3 => [x, 0, z], CV = (x: number, z = 0): V3 => at(CAVE, x, 0, z);
const scr = (k: CK, P: V3): [number, number] => { const F = nrm(sub(k.look, k.pos)), R = nrm(crs(F, [0, 1, 0])), U = crs(R, F), T = Math.tan((k.fov * Math.PI) / 360), v = sub(P, k.pos), D = (a: V3) => v[0] * a[0] + v[1] * a[1] + v[2] * a[2], d = D(F); return [0.5 + D(R) / (2 * T * 0.5625 * d), 0.5 - D(U) / (2 * T * d)]; };
/** FR + THE BACKDROP PINNED: the lens height + swing are SOLVED so that the world point `B` behind the cast stands at the screen point (bx, by). FL = the foot of the whole word (its centre); FC = the foot of the top cell */
const FB = (B: V3) => (f: number, p: V3, w: number, fy: number, fov: number, bx: number, by: number, o: { roll?: number; ease?: CK["ease"] } = {}): CK => {
  let cy = 1.7, yaw = 0; for (let n = 0; n < 7; n++) { let a = 0.5, b = 3.4; for (let i = 0; i < 18; i++) { cy = (a + b) / 2; if (scr(FR(f, p, w, fy, fov, yaw, { cy }), B)[1] > by) a = cy; else b = cy; } a = -28; b = 28; for (let i = 0; i < 18; i++) { yaw = (a + b) / 2; if (scr(FR(f, p, w, fy, fov, yaw, { cy }), B)[0] > bx) b = yaw; else a = yaw; } } return FR(f, p, w, fy, fov, yaw, { cy, ...o });
};
const FL = FB([0, BANK_Y, BANK_Z]), FC = FB(CELL_P[2]);
/** THE HOOK MOVE spans the loop seam: the same two keys, 840 frames apart */
const HK0 = (f: number) => FL(f, VA(-0.02), 1.26, 0.774, 50, 0.455, 0.59), HK1 = (f: number) => FL(f, VA(0.02), 1.16, 0.776, 50, 0.48, 0.587, { ease: "push" });
/** THE PUSH INTO THE EMPTY CLOUD (229-246) ends inside it */
export const PUSH: [number, number] = [229, 246];
export const CAMS: Record<number, CK[]> = {
  // (captions sit at y .78, always BETWEEN chin and mittens: on the sweater of one, on the open meadow between two; with the white coat (333-466, 601-657) the cast stands higher and the caption lies on the dark
  //  trousers. The word hangs clear ABOVE the hair, the cloud above the word)
  1: [HK0(-9), HK1(31),
    FL(31, VA(0.4), 1.18, 0.778, 56, 0.52, 0.591, { roll: -0.02 }), FL(45, VA(0.4), 1.13, 0.782, 56, 0.48, 0.588),
    FL(45, VA(0), 1.2, 0.776, 64, 0.4, 0.591, { roll: 0.03 }), FL(58, VA(0), 1.15, 0.778, 64, 0.43, 0.588),
    FL(58, VA(0.2), 1.13, 0.645, 56, 0.54, 0.455), FL(72, VA(0.2), 1.07, 0.645, 56, 0.5, 0.452),
    FL(72, VA(-0.02), 1.5, 0.676, 64, 0.4, 0.475, { roll: -0.02 }), FL(101, VA(0), 1.4, 0.668, 64, 0.44, 0.47, { roll: 0.03, ease: "push" })],
  2: [FL(101, VA(0.38), 1.18, 0.645, 58, 0.49, 0.455), FL(122, VA(0.38), 1.15, 0.645, 58, 0.48, 0.455),
    FL(122, VA(0.39), 1.55, 0.672, 66, 0.4, 0.475), FL(150, VA(0.39), 1.51, 0.672, 66, 0.42, 0.475),
    FL(150, VA(0.39), 1.5, 0.68, 60, 0.41, 0.475, { roll: 0.03 }), FL(164, VA(0.39), 1.45, 0.682, 60, 0.4, 0.475, { ease: "push" }),
    FL(164, VA(0.02), 1.5, 0.655, 54, 0.42, 0.47), FL(183, VA(0.02), 1.46, 0.655, 54, 0.44, 0.47),
    FR(183, ROCK_F, 1.0, 0.6, 50, -4, { hy: 0.46, cy: 1.02 }), FR(205, ROCK_F, 0.93, 0.6, 50, -2, { hy: 0.46, cy: 1.02, ease: "push" }),
    FL(205, VA(-0.06), 1.5, 0.655, 60, 0.5, 0.485), FL(229, VA(-0.05), 1.46, 0.655, 60, 0.52, 0.485)],
  3: [FR(246, at(LETTER_C, -0.31, 0, 0), 2.1, 0.56, 46, -3, { hy: 0.42, cy: 0.9 }), FR(260, at(LETTER_C, -0.33, 0, 0), 1.92, 0.52, 46, 2, { hy: 0.42, cy: 0.8, ease: "in" }), FR(285, at(LETTER_C, -0.33, 0, 0), 1.86, 0.52, 46, 1, { hy: 0.42, cy: 0.8, ease: "push" }),
    FR(285, CV(0, -2.6), 3.05, 0.36, 44, 7, { hy: 1.98, cy: 2.2 }), FR(309, CV(0, -2.6), 2.84, 0.35, 44, 1, { hy: 1.98, cy: 2.2 }),
    FR(309, CV(-0.4, -2.9), 1.62, 0.5, 40, -10, { hy: 2.46, cy: 2.65 }), FR(333, CV(-0.4, -2.9), 1.5, 0.5, 40, -7, { hy: 2.46, cy: 2.65, ease: "push" }),
    FC(333, CV(-0.14), 1.52, 0.482, 62, 0.55, 0.165), FC(357, CV(-0.14), 1.47, 0.476, 62, 0.52, 0.165),
    FC(357, CV(0), 1.17, 0.418, 66, 0.52, 0.125), FC(379, CV(0), 1.14, 0.412, 66, 0.5, 0.125),
    FC(379, CV(-0.03), 1.5, 0.496, 66, 0.5, 0.17), FC(416, CV(-0.03), 1.45, 0.492, 66, 0.5, 0.17, { ease: "push" }),
    FR(416, CV(0, -2.5), 3.0, 0.46, 50, -9, { hy: 1.9, cy: 2.1 }), FR(443, CV(0, -2.5), 2.95, 0.46, 50, -5, { hy: 1.9, cy: 2.1 }),
    FC(443, CV(0.02), 1.26, 0.436, 66, 0.52, 0.13), FC(466, CV(0.02), 1.18, 0.42, 66, 0.5, 0.125, { ease: "push" }),
    FR(466, CELL_P[2], 1.3, 0.5, 40, 6, { hy: 0.24, cy: 0.35 }), FR(485, CELL_P[2], 1.18, 0.5, 40, 3, { hy: 0.24, cy: 0.35, ease: "push" }),
    FR(485, CV(0, -1.25), 2.3, 0.54, 56, 5, { hy: 1.7, cy: 1.9 }), FR(501, CV(0, -1.25), 2.25, 0.54, 56, 2, { hy: 1.7, cy: 1.9 }),
    FR(501, CV(-0.42, -1.25), 0.84, 0.43, 46, -6, { hy: 1.76, cy: 1.66 }), FR(518, CV(-0.42, -1.25), 0.76, 0.43, 46, -3, { hy: 1.76, cy: 1.66, ease: "push" })],
  4: [FL(518, VA(0), 1.52, 0.665, 58, 0.5, 0.485), FL(541, VA(0), 1.48, 0.665, 58, 0.52, 0.485),
    FL(541, VA(0.39), 1.54, 0.678, 60, 0.42, 0.48, { roll: -0.02 }), FL(572, VA(0.39), 1.5, 0.678, 60, 0.44, 0.48),
    FL(572, VA(0.39), 1.54, 0.68, 72, 0.52, 0.52, { roll: 0.02 }), FL(601, VA(0.39), 1.5, 0.68, 72, 0.5, 0.52, { ease: "push" })],
  5: [FR(601, CV(0.37), 1.62, 0.5, 66, 7, { cy: 1.42 }), FR(657, CV(0.37), 1.55, 0.495, 66, 5, { cy: 1.42, ease: "push" })],
  6: [FL(657, VA(0.39), 1.52, 0.682, 46, 0.46, 0.485), FL(667, VA(0.39), 1.5, 0.682, 46, 0.47, 0.485),
    FL(667, VA(0.39), 1.68, 0.69, 60, 0.36, 0.5), FL(694, VA(0.39), 1.56, 0.69, 60, 0.38, 0.5, { ease: "push" }),
    FL(694, VA(0.02), 1.22, 0.672, 60, 0.45, 0.477), FL(708, VA(0.02), 1.18, 0.672, 60, 0.48, 0.477)],
  7: [FR(708, CV(0, -2.5), 3.05, 0.46, 48, 7, { hy: 2.0, cy: 2.1 }), FR(724, CV(0, -2.5), 2.8, 0.46, 48, 2, { hy: 2.0, cy: 2.1 })],
  8: [FL(724, VA(0.39), 1.56, 0.688, 66, 0.5, 0.478), FL(740, VA(0.39), 1.52, 0.688, 66, 0.49, 0.478),
    FL(740, VA(0.39), 1.52, 0.702, 52, 0.45, 0.472), FL(776, VA(0.39), 1.48, 0.702, 52, 0.46, 0.472),
    FL(776, VA(0.39), 1.48, 0.69, 56, 0.47, 0.54, { roll: 0.015 }), FL(800, VA(0.39), 1.46, 0.69, 56, 0.45, 0.54),
    FL(800, VA(0.39), 1.6, 0.6, 44, 0.42, 0.5), FL(831, VA(0.39), 1.54, 0.6, 44, 0.42, 0.5, { ease: "push" }),
    HK0(BEAT.loopCut), HK1(TOTAL + 31)],
};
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
/** THE THOUGHT CLOUD: a WORLD object that is placed ONCE per framing (screen table CLOUD, seen by that framing's camera in its middle), CLOUD_DZ behind BEAN's plane. c = centre, w / h = its size (m),
 *  k = its scale (pops in with the first word of a framing it did not hang in before, breathes), pic + since = the picture; to = BEAN's head (the little puffs lead there) */
export type CloudS = { on: boolean; c: V3; right: V3; up: V3; w: number; h: number; k: number; pic: Pic; since: number; to: V3 };
const CM = new Map<number, { c: V3; right: V3; up: V3; w: number }>();
export const cloudAt = (f: number): CloudS => {
  const [a, b] = cutAt(f), R = CLOUD[a], P = picAt(f); if (!R) return { on: false, c: [0, -50, 0], right: [1, 0, 0], up: [0, 1, 0], w: 1, h: 1, k: 0, ...P, to: [0, 0, 0] };
  let q = CM.get(a); if (!q) {
    const end = a === 205 ? PUSH[0] : b, C = camKey(CAMS[shotAt(a).id], a === 0 ? 20 : a === 831 ? TOTAL + 20 : (a + end) / 2 + 4), F = nrm(sub(C.look, C.pos)), r = nrm(crs(F, [0, 1, 0])), u = crs(r, F), T = Math.tan((C.fov * Math.PI) / 360);
    const d = (C.pos[2] + CLOUD_DZ) / Math.max(0.2, -F[2]), X = (R[0] - 0.5) * 2 * T * 0.5625 * d, Y = (0.5 - R[1]) * 2 * T * d; q = { c: [C.pos[0] + F[0] * d + r[0] * X + u[0] * Y, C.pos[1] + F[1] * d + r[1] * X + u[1] * Y, C.pos[2] + F[2] * d + r[2] * X + u[2] * Y], right: r, up: u, w: R[2] * 2 * T * 0.5625 * d }; CM.set(a, q);
  }
  const pop = a === 164 ? k1(f, [[164, 0.6], [167, 1.05], [170, 1]]) : a === 694 ? k1(f, [[694, 0.75], [697, 1.08], [701, 1]]) : a === 800 ? k1(f, [[815, 0], [819, 1.05], [822, 1]]) : a === 101 ? k1(f, [[103, 1], [114, 0.8], [121, 0.72]]) : 1, rep = REPS.reduce((s, r) => s + (hookSide(f) && clockOf(f) >= r.f ? 0.07 * Math.exp(-(clockOf(f) - r.f) / 3) * Math.cos((clockOf(f) - r.f) * 0.9) : 0), 0);
  const o = poseAt("bean", f / FPS); return { on: pop > 0.02, ...q, h: q.w * CLOUD_AR, k: pop + rep + 0.008 * cycSin(f, 0.5), ...P, to: at(o.p, 0, HEAD_Y + 0.25 + o.hop, 0) };
};
/** CAMERA BUMPS: straight from the landing table */
const KICKS = LANDS.filter((L) => L.kick > 0.3).map((L) => ({ f: L.f, a: (L.kind === "noise" ? 0.0035 : 0.006) * L.kick }));
const camPush = (f: number): Cam | null => {
  if (f < PUSH[0] || f >= PUSH[1]) return null; const A = camKey(CAMS[2], PUSH[0]), c = cloudAt(PUSH[0] - 1), u = (f - PUSH[0]) / (PUSH[1] - PUSH[0]), g = Math.pow(u, 1.7) * (0.35 + 0.65 * smooth(u)), n = nrm(crs(c.right, c.up)), end: V3 = [c.c[0] + n[0] * 0.3, c.c[1] + n[1] * 0.3, c.c[2] + n[2] * 0.3], pos = mix3(A.pos, end, g), look = mix3(A.look, c.c, smooth(u * 1.4)); return { pos, look, fov: A.fov, roll: 0.05 * g };
};
export const camAt = (id: number, f: number): Cam => {
  const c: Cam = (id === 2 ? camPush(f) : null) ?? camKey(CAMS[id], f), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const k of KICKS) { const d = f - k.f; if (d >= 0 && d < 10 && shotAt(k.f).id === id) s -= k.a * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }
  return s ? { ...c, look: [c.look[0], c.look[1] - s * dist, c.look[2]], pos: [c.pos[0], c.pos[1] - s * dist * 0.35, c.pos[2]] } : c;
};
/** the focus point (world) + the lens blur per shot: the hero is always the sharp thing; the letters stay readable */
export const dofAt = (f: number): { cInf: number; focus: V3; grade?: number } => {
  const cave = shotAt(f).place === "cave", b = poseAt("bean", f / FPS), g = poseAt("goat", f / FPS);
  if (f >= PUSH[0] && f < PUSH[1]) return { cInf: 0, focus: cloudAt(PUSH[0] - 1).c };
  if (cave && !b.on) return { cInf: 0.004, focus: f < 285 ? at(LETTER_C, 0, 0.4, 0) : f >= 501 && f < 518 ? WORD_C : CELL_P[2] };
  if (!b.on && g.on) return { cInf: 0.012, focus: at(g.p, 0, 0.45, 0) };
  return { cInf: f < 31 || (f >= 58 && f < 72) ? 0.008 : 0.005, focus: at(b.p, 0, HEAD_Y, 0) };
};
