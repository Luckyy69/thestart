// OWNER: lead. "Egg" (SAY EGG 10 TIMES: a word said again and again stops meaning anything = semantic satiation. THE TWIST: people copied one word over and over; about 70 %
// stopped because it felt peculiar; even with THE, 55 % stopped, after 27 repetitions on average. Moulin et al. 2020, Memory; Ig Nobel 2023). Bean Stories short, timed to
// ~/egg-short/voice/words.json (words.ts). TOTAL 817 frames (27.2 s); the mix is exactly MIX_SAMPLES = 1307200 samples at 48 kHz.
//
// THE PICTURE IDEA: the WORD ITSELF is a physical character. EGG = three giant glossy letters standing over a storybook hen farm like buildings; every spoken "egg" makes them
// stranger, until the meaning drains out of the world (296) and nobody, not even the hen who lays them, knows what an egg is. No thought bubble.
// ONE TABLE (ITEMS below) drives every letter, egg, chalk word and THE copy: picture (props, fx, camera bumps) and sound (audio/build.py) read the same frames:
//   `node out/egg/cues.mjs [out.json]` prints LANDS (thuds), EGGS (the eight spoken eggs), BOUNCES (the fall) and BEAT as JSON.
//
// PLACES (metres, world): FARM (0,0,0): BEAN + hen in the yard, the EGG letters on the knoll behind (-z). HILL (30,8,-44) = the hill behind the farm, in the SAME world: the
//   small THE is really there from frame 0 on. SCHOOL (200,0,0): the schoolroom.
// SAFETY + the gates G1-G7: see /home/user/lookmatch/EGG_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";
import { Ch, GLYPH_W, wordLay } from "./glyphs";

export const FPS = 30;
export const TOTAL = 817;
export const MIX_SAMPLES = 1307200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const FARM: V3 = [0, 0, 0], HILL: V3 = [30, 8, -44], SCHOOL: V3 = [200, 0, 0];

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): EGG yellow, fully visible on frame 0, punches on the first three eggs */
export const HOOK_LINES = ["SAY *EGG*", "10 TIMES"];
export const HOOK_OUT = 70, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.27, HOOK_SIZE = 150, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.egg, WF.egg2, WF.egg3];
/** captions hidden while the hook text is up */
export const CAP_OFF: [number, number] = [0, 76];
/** THE LOOP grid: 817 frames = 1307200 samples = 64 beats x 20425 samples EXACTLY (16 bars of 4/4, 141.0 BPM; beat = 12.766 frames) */
export const LOOP_N = 32;
export const BEAT_P = TOTAL / 64;
export const BPM = (60 * FPS) / BEAT_P;
export const BEAT_SAMPLES = MIX_SAMPLES / 64;

/** named beat frames (WF / WEF = the words) */
export const BEAT = {
  cut1: 93, soundsWrong: 180, tiredCut: 228, switched: 270, drain: WF.off, henCut: 306, turn: 341, tip0: 343, tipLand: 361, cutSchool: 374,
  stamp1: WF.one, stamp3: 428, wallFull: 458, freeze: WF.stopped, thaw: 499, push: 509, melt0: 536, melt1: WF.meant, cutHill: 567, arrive: 610, theLeap: 609, theLand: WF.the6,
  stack0: WF.after, stack1: WF.times, still0: 672, still1: 690, wobble: 690, fall: WF.fell, apart: WF.apart, cutEnd: WF.has, bubble: WF.happened, tell: WF.tell,
  layCut: 784, lay: 789, loopBlink: 806, loopCut: 808, end: TOTAL,
} as const;

export type Look = "gold" | "hush" | "dusk" | "school" | "violet";
export type Place = "farm" | "school" | "hill";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 93, look: "gold", place: "farm", light: "golden" },       // THE HOOK: E, G, G and the giant egg land behind BEAN + the hen
  { id: 2, a: 93, b: 374, look: "gold", place: "farm", light: "golden" },     // the word goes strange -> sounds wrong -> the meaning drains -> THE TURN
  { id: 3, a: 374, b: 567, look: "school", place: "school", light: "golden" },// one word, over and over -> PAL stops -> the wall melts into squiggles
  { id: 4, a: 567, b: 721, look: "violet", place: "hill", light: "golden" },  // the flight -> THE lands -> 27 -> stillness -> THE FALL
  { id: 5, a: 721, b: TOTAL, look: "gold", place: "farm", light: "golden" },  // HAPPENED TO YOU? -> the hen's last laugh -> THE LOOP
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (each has a visible cause) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["gold", "hush", BEAT.drain, 308, "farm"],   // the meaning is switched off: the round wave washes the colour out
  ["hush", "dusk", 347, 363, "farm"],          // the E tips over in front of the low sun: its shadow rolls over the yard
];
export const CUTS = [30, 52, 71, 93, 114, 135, 158, 180, 228, 270, 306, 341, 374, 408, 441, 466, 509, 536, 567, 641, 668, 690, 721, 749, 784, 808];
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
/** the letters' size (m) and their line: KN_Z behind the cast, KN_Y above the ground they stand on (farm knoll and hill rise share the geometry) */
export const LET_H = 2.1, KN_Z = -7.4, KN_Y = 1.9;
/** FARM: the hen's chunky hay BALE (solid, top BALE_TOP; x -1.06 .. -0.02), the hen on it, BEAN beside it, PAL beside BEAN (ending); THE REAL EGG's spot on the bale */
export const BALE_TOP = 0.62, BALE_C: V3 = [-0.56, 0, 0.1], BALE_SIZE: V3 = [1.06, BALE_TOP, 0.78];
export const HEN_FARM: V3 = [-0.36, BALE_TOP, 0.12], BEAN_FARM: V3 = [0.205, 0, 0], BEAN_END: V3 = [0.17, 0, 0], BEAN_LAST: V3 = [0.33, 0, 0], PAL_END: V3 = [0.8, 0, -0.03], HEN_END: V3 = [-0.41, BALE_TOP, 0.12], EGG_SPOT: V3 = [-0.75, BALE_TOP, 0.16];
/** THE LAST LAUGH: the hen starts right in front of the egg (it is hidden behind her from the cut on), then steps aside */
export const HEN_LAST: [number, number] = [-0.64, -0.25], LAST_EGG: V3 = [-0.66, BALE_TOP, -0.13];
/** the giant painted egg's spot; the barn; */
export const BIGEGG_P: V3 = [-1.2, 0.71, -4.2], BARN_C: V3 = [-6.4, 0.9, -17];
/** HILL: the same grouping; the hen stands on a chunky flat-topped rock */
export const HEN_HILL: V3 = at(HILL, -0.41, BALE_TOP, 0.12), BEAN_HILL: V3 = at(HILL, 0.17, 0, 0), PAL_HILL: V3 = at(HILL, 0.79, 0, -0.03);
/** THE FALL (690-721): three separate bodies with clear air between them (x, rel. HILL) */
export const FALL_X: Record<"bean" | "pal" | "hen", number> = { bean: 0.17, pal: 0.81, hen: -0.56 };
/** SCHOOL: the hen on her own bench at the left (second row), BEAN in the middle, PAL right; the writing wall's plane + board */
export const BEAN_SCH: V3 = at(SCHOOL, 0.02, 0, 0), PAL_SCH: V3 = at(SCHOOL, 0.6, 0, 0), HEN_SCH: V3 = at(SCHOOL, -0.76, 0.92, -1.25);
export const BOARD_Z = -2.75, BOARD: [number, number, number, number] = [-3.9, 3.9, 0.86, 3.5];   // x0, x1, y0, y1
/** THE GROUND height (world) of the whole outdoors: yard -> knoll -> rolling meadow -> the hill (its plateau + the rise THE stands on) */
export const terrAt = (x: number, z: number): number => {
  const roll = 0.55 + 0.5 * Math.sin(x * 0.11 + 1.3) * Math.cos(z * 0.13) + 0.25 * Math.sin(x * 0.23 + z * 0.17), far = smooth((Math.hypot(x * 0.8, z) - 9) / 12);
  const kn = KN_Y * smooth((-3.0 - z) / 2.9) * (1 - 0.75 * smooth((Math.abs(x) - 4.6) / 5)) * (1 - 0.8 * smooth((-11 - z) / 7));
  const low = kn + roll * far * 1.3;
  const hx = x - HILL[0], hz = z - HILL[2], e = Math.hypot(hx, (hz + 3.5) / 1.35), k = smooth((25 - e) / 17), rise = KN_Y * smooth((-3.0 - hz) / 2.9) * (1 - smooth((Math.abs(hx) - 6) / 5)) * (1 - smooth((-11.5 - hz) / 6));
  return low * (1 - k) + (HILL[1] + rise) * k;
};
/** THE SUN disc: degrees right of straight ahead (-z) + elevation + radius, seen from the lens (cheated per shot; the KEY LIGHT never moves) */
export const sunDeg = (f: number): [number, number, number] => (f >= 341 && f < 374 ? [-18.7, 2.9, 3.0] : f >= 180 && f < 228 ? [-3, 20, 2.6] : [15, 12.5, 2.6]);

// ================================================================ THE TABLE ================================================================
export type Kind = "letter" | "egg" | "chalk" | "copy";
/** one item: kind; ch = the letter / the word; h = its height (m); col; p = its slot (world, BASE centre); spawn / land (land = the thud; -999 = already standing); from = where it comes
 *  in from, relative to the slot (always tossed in low from a SIDE: never down over a head, never through the watermark corner); kick = mass 0..1.6 (thud + camera bump); on = [first, last)
 *  frame it exists; change = when it is drained blank (-1 = never); leave = when it goes (fall / cut) */
export type Item = { id: string; kind: Kind; ch: string; h: number; col: string; p: V3; spawn: number; land: number; from: V3; kick: number; on: [number, number]; change: number; leave: number };
export const EC = { E: "#ffc21e", G1: "#ff4f7a", G2: "#16b8a6", T: "#ff4f8b", H: "#7a5cff", E2: "#ffb400", egg: "#fff0d2", blank: "#efe6dc", copy: ["#ff4f8b", "#7a5cff", "#ffb400", "#16b8a6", "#ff7a3c"] };
const S0 = -999, EL = wordLay("EGG"), TL = wordLay("THE");
const lx = (i: number) => EL.xs[i] * LET_H, HX = HILL[0] + 0.12;
/** the size of the small THE (seen from the farm) and of the giant it becomes (620) */
export const THE_S0 = 0.92, THE_H = 2.1;
const tx = (i: number) => HX + TL.xs[i] * THE_H;
/** THE STACK: 26 small THE copies on top of the giant (5 columns, rows from the bottom; the top rows leave the watermark side free) = 27 with the giant */
export const COPY_H = 0.41, COPY_W = 1.22, COPY_DY = 0.5;
const CELLS: [number, number][] = [...[0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2, 3, 4].map((c): [number, number] => [c, r])).filter(([c, r]) => !(r === 4 && c < 2)), [3, 5], [4, 5], [4, 6]].slice(0, 26) as [number, number][];
const copyOrder = CELLS.map((q, i) => ({ q, i })).sort((a, b) => a.q[1] - b.q[1] || [3, 1, 0, 2, 4][a.q[0]] - [3, 1, 0, 2, 4][b.q[0]]).map((o) => o.q);
/** chalk words: 7 x 5 grid; the first ON "one" 416, two more 428, then all of them, faster and faster (441-458) */
export const CHALK_H = 0.32, CHALK_DX = 1.08, CHALK_DY = 0.5, CHALK_Y = 2.2;
const CHK = [...Array(35)].map((_, i): [number, number] => [(i % 7) - 3, Math.floor(i / 7) - 2]).sort((a, b) => Math.hypot(a[0], a[1] * 1.35) - Math.hypot(b[0], b[1] * 1.35) || a[1] - b[1] || a[0] - b[0]);
const chkOrd: [number, number][] = [[0, 0], [-1, 0], [1, 0], ...CHK.filter(([c, r]) => !(r === 0 && Math.abs(c) < 2))];
export const ITEMS: Item[] = [
  // ---- EGG (hook, one per spoken word) + the giant painted egg; they stand until THE TURN, and again, whole, in the ending
  ...(["E", "G", "G"] as Ch[]).map((ch, i): Item => ({ id: ["E", "G1", "G2"][i], kind: "letter", ch, h: LET_H, col: [EC.E, EC.G1, EC.G2][i], p: [lx(i), KN_Y, KN_Z], spawn: [-9, 18, 40][i], land: [WF.egg, WF.egg2, WF.egg3][i], from: [[-3.2, 0.95, 0], [2.4, 1.1, 0.3], [3.2, 1.7, 0]][i] as V3, kick: [1, 1, 1.2][i], on: [-9, TOTAL], change: BEAT.drain, leave: i === 0 ? BEAT.tip0 : BEAT.cutSchool })),
  { id: "bigEgg", kind: "egg", ch: "o", h: 1.08, col: EC.egg, p: BIGEGG_P, spawn: 58, land: WF.egg4, from: [-2.6, 1.3, 0], kick: 1.3, on: [58, TOTAL], change: BEAT.drain, leave: BEAT.cutSchool },
  { id: "realEgg", kind: "egg", ch: "o", h: 0.26, col: "#ffe3c4", p: EGG_SPOT, spawn: S0, land: S0, from: [0, 0, 0], kick: 0.1, on: [-9, BEAT.cutSchool], change: BEAT.drain, leave: BEAT.cutSchool },
  { id: "lastEgg", kind: "egg", ch: "o", h: 0.26, col: "#ffe3c4", p: LAST_EGG, spawn: S0, land: BEAT.lay, from: [0, 0, 0], kick: 0.12, on: [BEAT.layCut, TOTAL], change: -1, leave: S0 },
  // ---- the chalk EGGs
  ...chkOrd.map(([c, r], i): Item => { const land = i === 0 ? BEAT.stamp1 : i < 3 ? BEAT.stamp3 : Math.round(WF.over + 17 * Math.pow((i - 3) / 31, 0.62)); return { id: `c${i}`, kind: "chalk", ch: "EGG", h: CHALK_H, col: ["#fff6dc", "#ffe08a", "#ffc4d6", "#bfe9ff"][i < 3 ? 0 : (c + r * 2 + 20) % 4], p: at(SCHOOL, c * CHALK_DX + (r % 2 ? 0.05 : -0.05), CHALK_Y - r * CHALK_DY - CHALK_H / 2, BOARD_Z + 0.04), spawn: land - 3, land, from: [0, 0, 0.6], kick: i === 0 ? 0.5 : i < 3 ? 0.35 : 0.12, on: [land - 3, SHOTS[2].b], change: BEAT.melt0, leave: SHOTS[2].b }; }),
  // ---- THE: it stands small on the far hill all film long, leaps on "ever", lands GIANT on "THE!" 620, falls apart 697
  ...(["T", "H", "E"] as Ch[]).map((ch, i): Item => ({ id: `the${ch}`, kind: "letter", ch, h: THE_H, col: [EC.T, EC.H, EC.E2][i], p: [tx(i), HILL[1] + KN_Y, HILL[2] + KN_Z], spawn: BEAT.theLeap, land: BEAT.theLand + (i === 1 ? 0 : 1), from: [0, 0, 0], kick: i === 1 ? 1.6 : 0.5, on: [-9, BEAT.cutEnd], change: -1, leave: BEAT.fall })),
  ...copyOrder.map(([c, r], i): Item => { const land = Math.round(BEAT.stack0 + 2 + (BEAT.stack1 - BEAT.stack0 - 2) * Math.pow(i / 25, 0.8)), s = c < 2 ? -1 : c > 2 ? 1 : i % 2 ? 1 : -1; return { id: `w${i}`, kind: "copy", ch: "THE", h: COPY_H, col: EC.copy[(c + r * 3 + 2) % 5], p: [HX + (c - 2) * COPY_W, HILL[1] + KN_Y + THE_H + 0.02 + r * COPY_DY, HILL[2] + KN_Z], spawn: land - 6, land, from: [s * 4.6, s < 0 ? 0.12 : 0.8, 0.25], kick: 0.28, on: [land - 6, BEAT.cutEnd], change: -1, leave: BEAT.fall }; }),
];
export const ITEM = Object.fromEntries(ITEMS.map((q) => [q.id, q])) as Record<string, Item>;
export const COPIES = ITEMS.filter((q) => q.kind === "copy"), CHALKS = ITEMS.filter((q) => q.kind === "chalk"), LETTERS = ITEMS.filter((q) => q.kind === "letter");
/** THE EIGHT SPOKEN EGGS: frame, k 0..7 = how far out of tune / how strange */
export const EGGS = [WF.egg, WF.egg2, WF.egg3, WF.egg4, WF.egg5, WF.egg6, WF.egg7, WF.egg8].map((f, k) => ({ f, k }));
/** THE LANDINGS, in order (the thuds) */
export type Land = { f: number; id: string; kind: Kind; p: V3; w: number; kick: number };
export const LANDS: Land[] = [...ITEMS.filter((q) => q.land !== S0).map((q): Land => ({ f: q.land, id: q.id, kind: q.kind, p: q.p, w: (q.kind === "letter" ? GLYPH_W[q.ch as Ch] : q.kind === "egg" ? 0.8 : 2.72) * q.h, kick: q.kick })),
  { f: BEAT.tipLand, id: "tip", kind: "letter", p: [lx(0), KN_Y, KN_Z], w: 1.8, kick: 1.1 } as Land].sort((a, z) => a.f - z.f);

// ---------------- THE STRANGENESS (one jump per spoken egg) ----------------
/** per letter: [frame, lean rz, turn ry, sx, sy, dx]: jumps with an overshoot on 93 / 114 / 135 / 158, droops "tired" 248, shuts off 270-296 */
const ODD: Record<string, number[][]> = {
  E: [[93, 0.14, 0, 1, 1, 0], [114, 0.05, -0.35, 1.14, 0.84, -0.1], [135, -0.1, 0, 0.9, 1.16, 0], [158, 0.3, 0.3, 1.05, 0.92, -0.15], [248, 0.16, 0.1, 1.12, 0.84, -0.1], [270, 0, 0, 1, 1, 0]],
  G1: [[93, -0.14, 0, 1.06, 0.96, 0], [114, -0.2, 0, 1, 1.02, 0], [135, 0.1, Math.PI, 1, 1, 0], [158, -0.3, Math.PI, 1.06, 0.95, 0], [248, -0.1, Math.PI, 1.1, 0.86, 0], [270, 0, Math.PI, 1, 1, 0]],
  G2: [[93, -0.12, 0, 1.06, 0.94, 0], [114, 0, Math.PI, 1, 1, 0.05], [135, -0.2, Math.PI, 1, 1.02, 0.1], [158, -0.34, Math.PI, 1.1, 0.9, 0.15], [248, -0.2, Math.PI, 1.12, 0.84, 0.1], [270, 0, Math.PI, 1, 1, 0]],
};
const oddAt = (id: string, f: number) => {
  const K = ODD[id]; let v = [0, 0, 1, 1, 0]; if (!K || f < 93 || f >= SHOTS[1].b) return v;
  for (const [f0, ...to] of K) { if (f < f0) break; const d = f - f0, u = d < 8 ? smooth(d / 6) * (1 + 0.25 * Math.sin(Math.min(1, d / 8) * Math.PI)) : 1 + 0.1 * Math.exp(-(d - 8) / 4) * Math.cos((d - 8) * 0.8) - 0.1 * Math.exp(-(d - 8) / 1.5); v = v.map((a, i) => a + (to[i] - a) * u); }
  return v;
};
/** THE DRAIN: a soft round wave (radius m at frame f) from DRAIN_C: what it has passed loses colour, face and shape */
export const DRAIN_C: V3 = [0, 2.9, KN_Z];
export const drainR = (f: number) => (f < BEAT.drain ? -1 : 11 * Math.pow(clamp01((f - BEAT.drain) / 13), 1.25));
/** is anything drained at frame f (farm shots only; the ending is whole again) */
export const drained = (f: number) => f >= BEAT.drain && f < SHOTS[1].b;
/** the letter / egg FACE: lid 0..1, look x / y, mk (-1 worried .. 1 happy), o (the round mouth), k (0 = no face) */
export type LFace = { lid: number; look: [number, number]; mk: number; o: number; k: number };
export type IState = { on: boolean; p: V3; s: number; sx: number; sy: number; rz: number; ry: number; rx: number; fall: number; blank: number; face: LFace };
/** gravity toss from item.from to 0 (u 0..1) */
const tossed = (q: Item, u: number): V3 => [q.from[0] * (q.id === "E" ? (1 - u) * (1 - u) : 1 - Math.pow(u, 1.15)), q.from[1] * (1 - Math.pow(u, 2.3)) + 0.45 * q.from[1] * 4 * u * (1 - u) * 0.5, q.from[2] * (1 - u)];
/** the clock of the farm letters: the hook runs on loop-wrapped frames */
const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
/** THE ONE POSE FUNCTION of every letter / egg / copy at frame f (chalk: chalkAt). p = its BASE centre (world), rotations about the base, blank 0..1 = drained (props bends the per-vertex
 *  wave itself from drainR) */
export const itemAt = (q: Item, f0: number): IState => {
  const f = clockOf(f0), id = shotAt(f0).id, off: IState = { on: false, p: q.p, s: 1, sx: 1, sy: 1, rz: 0, ry: 0, rx: 0, fall: 0, blank: 0, face: { lid: 0, look: [0, 0], mk: 0.6, o: 0, k: 1 } };
  if (f < q.on[0] || f >= q.on[1]) return off;
  const farm = ["E", "G1", "G2", "bigEgg"].includes(q.id), end = id === 5 && f0 < BEAT.loopCut, the = q.id.startsWith("the");
  if (id === 3 && q.kind !== "chalk") return off;
  if (farm && !end && f < q.spawn) return off;
  if (q.id === "realEgg" && id === 5 && f0 < BEAT.loopCut) return off;
  let p: V3 = [...q.p], sq = 0, rz = 0, ry = 0, rx = 0, s = 1, sx = 1, sy = 1, fall = 0;
  const F: LFace = { lid: 0, look: [0, 0.1], mk: 0.7, o: 0, k: 1 };
  if (!end && !the && q.land !== S0 && q.id !== "lastEgg") {
    if (f < q.land) { const u = clamp01((f - q.spawn) / (q.land - q.spawn)); fall = 1; const d = tossed(q, u); p = at(p, ...d); rz = -Math.sign(q.from[0] || 1) * 0.35 * (1 - u); sq = 0.1 * u; F.o = 0.7; F.mk = 0; }
    else { sq = jolt(f, q.land, 0.07 + 0.13 * Math.min(1.3, q.kick), 3.8); F.lid = win(f, q.land - 1, q.land + 6, 1, 3); }
  }
  // the neighbours JIGGLE on every thud near them
  if (!fall && f0 < BEAT.fall) for (const L of LANDS) {
    if (L.id === q.id || L.kind === "chalk" || L.id === "lastEgg") continue; const d = Math.hypot(L.p[0] - q.p[0], (L.p[1] - q.p[1]) * 0.6, L.p[2] - q.p[2]) / 2.3, g = f - L.f - d * 0.8; if (d > 4 || g < 0 || g > 16) continue;
    const a = 0.055 * Math.min(1.4, L.kick) * Math.exp(-g / 3.6) * Math.max(0.2, 1 - d * 0.25); sq -= a * Math.cos(g * 1.05); rz += 0.5 * a * Math.sin(g * 1.05) * Math.sign(q.p[0] - L.p[0] || 1);
  }
  if (farm) {
    if (end) { F.mk = 1; F.look = f0 >= BEAT.lay ? [-0.3, 0.8] : [0, 0.2]; F.lid = Math.max(lidEnv(f0, 742 + q.id.length * 3), lidEnv(f0, 773 + q.id.length * 4)); sq += 0.012 * cycSin(f0, 1, q.p[0] * 0.2); }
    else if (id === 4) { F.lid = 1; F.mk = 0.5; sq += 0.02 * cycSin(f0, 0.5, q.p[0] * 0.2); }   // (the flight: evening, EGG stands whole again and sleeps)
    else if (id === 2) {
      if (ODD[q.id]) { const o = oddAt(q.id, f); rz += o[0]; ry += o[1]; sx *= o[2]; sy *= o[3]; p[0] += o[4]; }
      for (const [k, e] of [93, 114, 135, 158].entries()) sq += jolt(f, e, 0.05 + 0.015 * k);
      F.mk = k1(f, [[93, 0.5], [135, -0.2], [180, -0.6]]); F.look = [k1(f, [[93, 0], [118, 0.8], [140, -0.8], [165, 0], [184, 0.5], [205, 0.3], [228, 0]]), k1(f, [[180, 0.1], [186, 0.9], [226, 0.9], [232, 0.1]])];
      F.lid = Math.max(q.id === "E" ? lidEnv(f, 138, 2, 2, 2) : 0, q.id === "E" ? lidEnv(f, 146, 2, 2, 2) : 0, k1(f, [[158, 0.35], [180, 0], [242, 0], [252, 0.55], [266, 0.5], [272, 0.9], [290, 0.9]]));
      sq += k1(f, [[244, 0], [252, -0.05], [262, 0.05], [270, 0]]);
    }
    if (drained(f0)) { const d = Math.hypot(q.p[0] - DRAIN_C[0], q.p[1] + q.h / 2 - DRAIN_C[1]), k = smooth((drainR(f0) - d) / 3.6); off.blank = k; F.k = 1 - smooth(k * 2.2); sq += 0.03 * k * Math.sin(f0 * 0.12 + q.p[0]); }
    // THE TURN: the empty E sways, gives way and flops down flat where it stood (the low red sun comes out over it)
    if (q.id === "E" && id === 2 && f0 >= BEAT.tip0) { const u = clamp01((f0 - BEAT.tip0) / (BEAT.tipLand - BEAT.tip0)), a = Math.pow(u, 2.6); rz += 0.13 * Math.sin(u * 7.5) * (1 - a); sy *= 1 - 0.16 * a; sx *= 1 + 0.05 * a; sq += jolt(f0, BEAT.tipLand, 0.26, 3.4); }
  }
  if (q.id === "realEgg" && drained(f0)) off.blank = smooth((f0 - 303) / 6);
  if (q.id === "realEgg" || q.id === "lastEgg") { F.k = 0; if (q.id === "lastEgg" && f0 >= BEAT.lay + 6) rz += 0.16 * Math.exp(-(f0 - BEAT.lay - 6) / 3) * Math.sin((f0 - BEAT.lay - 6) * 1.1);   /* (it rocks once as she lands beside it) */ }
  if (the) {
    // small + far until 604; a crouch, one huge leap (growing), THE SLAM; then it trembles before the fall
    const u = clamp01((f0 - q.spawn) / (q.land - q.spawn)), c = q.id === "theH" ? 0 : Math.sign(q.p[0] - HX), g = f0 < q.spawn ? THE_S0 : THE_S0 + (1 - THE_S0) * smooth(u * 1.6);
    s = g; p[0] = HX + (q.p[0] - HX) * g;
    if (f0 >= q.spawn - 5 && f0 < q.spawn) sq = -0.22 * smooth((f0 - q.spawn + 5) / 4.5);
    else if (f0 >= q.spawn && f0 < q.land) { p[1] += 1.25 * 4 * Math.pow(u, 1.15) * (1 - Math.pow(u, 1.7)) * 0.62; sq = 0.16 * Math.abs(2 * u - 1); fall = 1; rz = -c * 0.08 * Math.sin(u * Math.PI); }
    else if (f0 >= q.land) sq += jolt(f0, q.land, 0.24, 4.2);
    if (id === 4) { F.look = [k1(f0, [[604, 0], [620, 0], [636, 0], [642, 0.2], [668, 0]]), k1(f0, [[600, 0.4], [622, 0.3], [641, 0.3], [646, -0.9], [668, -0.9], [672, 0.2]])]; F.mk = k1(f0, [[620, 1], [641, 1], [656, -0.3], [672, -0.6]]); F.lid = Math.max(win(f0, BEAT.theLand, 626, 1, 3), lidEnv(f0, 633)); F.o = win(f0, 688, 900, 3, 3) * 0.8; sq -= 0.0016 * (1 + COPIES.filter((c2) => c2.land <= f0).length) * (f0 >= BEAT.stack0 ? 1 : 0); }
  }
  if ((the || q.kind === "copy") && id === 4 && f0 >= BEAT.wobble && f0 < BEAT.fall + 3) { const k = smooth((f0 - BEAT.wobble) / 9), up = (q.p[1] - HILL[1] - KN_Y) / 5; p[0] += k * (0.05 + 0.34 * up * up) * Math.sin((f0 - BEAT.wobble) * 0.72 + up * 1.4); rz += k * 0.07 * Math.sin((f0 - BEAT.wobble) * 0.9 + up * 3 + q.p[0]); }
  if (id === 1) { F.look = [0.15, 0.6]; }
  sq = Math.max(-0.34, sq);
  return { on: true, p, s, sx: sx * (1 - 0.7 * sq), sy: sy * (1 + sq), rz, ry, rx, fall, blank: off.blank, face: F };
};
/** a chalk word: k = its stamp scale (0 = not there), melt 0..1 = how far its strokes have curled into squiggles, wob = the soft wobble */
export const chalkAt = (q: Item, f: number): { k: number; melt: number; wob: number } => {
  if (f < q.spawn || f >= q.on[1]) return { k: 0, melt: 0, wob: 0 };
  if (f >= BEAT.freeze - 22 && f < BEAT.push && Math.abs(q.p[0] - SCHOOL[0] - 0.05) < 0.01 && q.p[1] > CHALK_Y - CHALK_H / 2 + 0.4 && q.p[1] < CHALK_Y - CHALK_H / 2 + 0.6) return { k: 0, melt: 0, wob: 0 };   // (one free slot behind the watermark in PAL's full shot)
  const k = f < q.land ? 1.1 - 0.1 * smooth((f - q.spawn) / 3) : 1 + 0.07 * Math.exp(-(f - q.land) / 2.4) * Math.cos((f - q.land) * 1.1), h = hash2(q.p[0] * 3.1, q.p[1] * 7.7);
  return { k, melt: smooth((f - BEAT.melt0 - 1 - 6 * h) / (BEAT.melt1 - BEAT.melt0 - 8)), wob: k1(f, [[509, 0], [536, 0.5], [556, 1]]) };
};

// ---------------- THE FALL (697-721): the pieces + their bounces = props_fall.ts fallNow() (picture = dust = sound) ----------------
export type Bounce = { f: number; p: V3; h: number; v: number; ch: Ch };
/** is THE in pieces at frame f (props draws props_fall fallNow().pieces instead of the standing items)? */
export const fallen = (f: number) => f >= BEAT.fall + 3 && f < BEAT.cutEnd;

// ---------------- story state (t = seconds) ----------------
/** THE DUSK SHADOW rolling over the yard (0..1) as the E tips in front of the sun */
export const shadeAt = (t: number) => k1(t * FPS, [[346, 0], [363, 1]]) * (t * FPS < 374 ? 1 : 0);
/** THE COUNTER: n (1..27 = how many THEs stand), k (its label scale), pop (a squash on every step, the big one on 27) */
export const countAt = (t: number) => {
  const f = Math.round(t * FPS * 100) / 100, n = 1 + COPIES.filter((c) => c.land <= f).length, k = f < BEAT.stack0 ? 0 : f < 685 ? 1 : exitK(f, 685, 689); let last = 641; for (const c of COPIES) if (c.land <= f) last = Math.max(last, c.land);
  return { n, k, pop: (n >= 27 ? 0.3 : 0.1) * Math.exp(-(f - last) / 3) * Math.cos((f - last) * 0.8) };
};

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this + follow-through) ----------------
export type Who = "bean" | "pal" | "hen";
export type Costume = "farm" | "labcoat" | "day" | "hen";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the feet); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR
 *  (0 open .. 1 shut); look [x, y] (y + = down); wide 0..1; brow (up +, px); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck (m); shrug (m); arm (m, mittens further
 *  out); armUp (m); tuck 0..1. THE HEN uses: p, hop, sq, lean, turn, tilt, lids, look, wide, brow, happy, pitch, puffed (0..1, her feathers stand out) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; arm: number; armUp: number; tuck: number; puffed: number; costume: Costume };
const P0 = (p: V3, costume: Costume): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0, brow: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, arm: 0, armUp: 0, tuck: 0, puffed: 0, costume });
const OFF: Pose = { ...P0([0, -50, 0], "farm"), on: false };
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

/** shots 1 + 2 + the loop run-up, clock w (-9 .. 374): BEAN's cheer sinks step by step into doubt; the hen answers every beat a hair later */
const farmBean = (w: number): Pose => {
  const o = P0(BEAN_FARM, "farm"), T = (g: number) => mv(g, 0.05, [[93, 6, 0.12], [120, 6, -0.25], [140, 6, 0.2], [158, 5, 0, 0.1, 0.05], [186, 7, -0.55], [204, 6, -0.2], [214, 6, -0.6], [228, 6, 0], [243, 8, 0.12], [292, 7, -0.42], [341, 5, -0.5, 0.12, 0.06], [364, 6, 0]]);
  o.turn = T(w); o.look = [w < 93 ? 0 : lead(T, w), k1(w, [[180, 0.03], [196, 0.05], [200, 0.85], [212, 0.85], [216, 0.05], [294, 0.05], [299, -0.5], [341, -0.4], [364, 0.05]])];
  for (const [f0, h] of [[4, 0.08], [25, 0.1], [47, 0.1], [66, 0.12]]) hop(o, w, f0, h, 6, 4, 0.13);          // each hop LANDS a frame after the word's thud
  for (const [f0, a] of [[93, 0.08], [114, 0.07], [135, 0.06], [158, 0.05], [361, 0.07]]) o.sq += jolt(w, f0, a);
  o.mouth = w < 93 ? "grin" : w < 114 ? "smile" : w < 135 ? "flat" : w < 158 ? "wobble" : w < 180 ? "flat" : w < 228 ? "wobble" : w < 270 ? "flat" : w < 296 ? "wobble" : "o"; o.mk = w < 93 ? 1 : w < 114 ? 0.45 : w < 296 ? 0.6 : 0.5;
  o.happy = Math.max(win(w, 32, 44), win(w, 73, 86)); o.brow = k1(w, [[-9, 6], [80, 6], [95, 2], [114, 10], [135, -3], [158, -11], [178, -9], [182, 8], [226, 6], [233, 10], [248, 0], [270, 4], [296, 16], [340, 12], [361, 9]]);
  o.wide = k1(w, [[-9, 0.15], [60, 0.2], [93, 0.1], [112, 0.1], [116, 0.55], [134, 0.4], [157, 0.3], [160, 0], [182, 0.2], [214, 0.6], [228, 0.2], [262, 0], [272, 0.4], [294, 0.6], [298, 1], [341, 0.9], [366, 0.6]]);
  const sq = win(w, 158, 180, 3, 1); o.lidL = 0.5 * sq + 0.5 * win(w, 246, 268, 6, 3); o.lidR = 0.58 * sq + 0.56 * win(w, 246, 268, 6, 3);
  o.tilt = k1(w, [[-9, -0.03], [9, 0.05], [30, -0.06], [52, 0.06], [71, -0.05], [93, 0.02], [118, 0.12], [140, -0.12], [162, 0.13], [180, 0.04], [200, -0.08], [214, 0.1], [228, 0], [252, 0.13], [266, 0.1], [272, -0.05], [298, 0]]);
  o.lean = k1(w, [[0, 0.0], [93, 0.01], [116, 0.04], [138, -0.02], [160, 0.0], [190, -0.02], [214, -0.035], [230, 0.01], [252, 0.03], [272, 0], [297, 0.03], [343, 0.02], [361, 0.045]]);
  o.sq += k1(w, [[180, 0], [246, 0], [256, -0.06], [268, -0.05], [272, 0.02], [296, 0]]) - 0.03 * win(w, 160, 180); o.shrug = 0.03 * win(w, 212, 226) + 0.022 * win(w, 296, 330, 2, 8); o.pitch = k1(w, [[158, 0], [162, 0.3], [180, 0], [196, 0], [201, 0.5], [212, 0.5], [216, 0], [250, 0.45], [268, 0.3], [272, 0], [296, -0.35], [341, -0.2], [364, 0]]);
  if (w >= 306 && w < 341) o.on = false;     // THE HEN's single
  return o;
};
const farmHen = (w: number): Pose => {
  const o = P0(HEN_FARM, "hen"), T = (g: number) => mv(g, 0.08, [[95, 6, 0.3], [116, 6, -0.3], [142, 5, 0.35], [160, 5, 0], [188, 7, 0.6], [203, 6, -0.6], [216, 6, 0.6], [229, 5, 0], [272, 6, 0.25], [294, 6, 0], [306, 7, -0.62, 0.05, 0.03], [328, 5, 0.02, 0.05, 0.03], [343, 5, 0.35], [364, 6, 0]]);
  o.turn = T(w); o.look = [w < 93 ? 0 : lead(T, w), k1(w, [[198, 0.05], [203, 0.7], [212, 0.7], [217, 0.05], [306, 0.05], [310, 0.75], [327, 0.75], [330, 0.05]])];
  for (const [f0, h] of [[6, 0.07], [27, 0.09], [49, 0.09], [68, 0.11]]) hop(o, w, f0, h, 5, 3, 0.16);
  for (const [f0, a] of [[93, 0.1], [114, 0.1], [135, 0.1], [158, 0.07], [296, 0.12], [361, 0.12]]) o.sq += jolt(w, f0 + 1, a);
  const sus = Math.max(win(w, 159, 180, 3, 1), win(w, 312, 341, 5, 2)); o.lidL = 0.5 * sus; o.lidR = 0.62 * sus; o.brow = k1(w, [[93, 0], [116, 6], [158, -8], [180, -6], [184, 5], [228, 4], [296, 14], [306, 8], [313, -10], [340, -8], [343, 10]]);
  o.wide = k1(w, [[-9, 0.5], [93, 0.5], [158, 0.6], [162, 0], [182, 0.4], [294, 0.4], [297, 1], [308, 0.6], [313, 0.1], [341, 0.1], [344, 1], [366, 0.7]]); o.puffed = Math.max(win(w, 296, 312, 2, 8), win(w, 344, 374, 4, 4));
  o.tilt = k1(w, [[0, 0.05], [30, -0.06], [60, 0.06], [93, 0], [118, -0.14], [140, 0.14], [164, -0.12], [186, 0], [206, -0.1], [218, 0.12], [230, 0], [312, 0], [320, -0.2], [328, 0.05], [334, 0.16], [342, 0]]); o.lean = k1(w, [[200, 0], [206, -0.06], [214, 0], [306, 0], [314, -0.1], [326, -0.1], [330, 0]]); o.neck = 0.02 * win(w, 184, 226, 4, 4) + 0.03 * win(w, 311, 328, 4, 3);
  if (w >= 180 && w < 228) o.p = at(HEN_FARM, -0.12, 0, -0.2);     // (the long side angle: a clear gap between her and BEAN's face)
  hop(o, w, 246, 0.02, 4, 3, 0.1); if (w >= 135 && w < 158) o.on = false;   // (BEAN's single)
  return o;
};
/** SCHOOL: hops land ON the stamps */
const STAMPS: [number, number][] = [[BEAT.stamp1, 0.12], [BEAT.stamp3, 0.12], [441, 0.09], [446, 0.05], [450, 0.05], [454, 0.05], [458, 0.13]];
const schoolPal = (f: number): Pose => {
  if (f >= 536) return OFF;
  const o = P0(PAL_SCH, "day"), T = (g: number) => mv(g, -0.35, [[384, 6, 0.1], [398, 6, -0.4], [406, 5, 0.1], [420, 5, -0.25], [432, 5, 0.25], [462, 5, 0]]); o.turn = f < 466 ? T(f) : 0; o.look = [f < 466 ? lead(T, f) : 0, 0.03];
  for (const [L, h] of STAMPS) { const n = h > 0.08 ? 7 : 3; hop(o, f, L - n, h, n, h > 0.08 ? 4 : 1, h > 0.08 ? 0.15 : 0.09); }
  o.mouth = f < 458 ? "grin" : f < 482 ? "smile" : f < 509 ? (f < 488 ? "smile" : "flat") : f < 524 ? "flat" : "wobble"; o.mk = f < 441 ? 1 : f < 458 ? 0.85 : f < 488 ? 0.2 : 0.35; o.happy = Math.max(win(f, 417, 424), win(f, 429, 437)); o.brow = k1(f, [[374, 6], [408, 9], [450, 12], [466, 4], [484, 10], [488, 14], [499, 14], [503, -2], [524, 2], [532, 8]]);
  o.wide = k1(f, [[374, 0.2], [441, 0.3], [456, 0.7], [470, 0.3], [486, 0.4], [488, 1], [499, 1], [503, 0.15], [518, 0.2], [534, 0.9]]); o.tilt = k1(f, [[374, -0.05], [400, 0.06], [440, -0.05], [450, 0.08], [458, -0.04], [474, 0.07], [486, 0], [509, 0], [534, 0.09]]); o.lean = k1(f, [[374, 0], [400, 0.01], [420, 0.02], [436, 0.01], [450, 0.02], [470, 0]]);
  // "just" 482: he takes off as always ... and STOPS in mid-air on "stopped!" 488; hangs; drops 499; deadpan
  if (f >= 466) { hop(o, f, 471, 0.05, 6, 3, 0.1); if (f >= 478 && f < BEAT.freeze) { o.sq += f < 482 ? -0.12 * smooth((f - 478) / 3) : 0.1 * (1 - smooth((f - 482) / 6)); if (f >= 482) o.hop += 0.27 * Math.sin((clamp01((f - 482) / 6) * Math.PI) / 2); } else if (f < BEAT.thaw && f >= BEAT.freeze) { o.hop = 0.27; o.sq = 0; o.arm += 0.05; o.armUp += 0.05; } else if (f >= BEAT.thaw && f < 502) { const u = (f - BEAT.thaw) / 3; o.hop = 0.27 * (1 - u * u); } else if (f >= 502) o.sq += 0.17 * k1(f - 502, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]); }
  o.lidL = o.lidR = f >= 502 ? 0.32 * (1 - smooth((f - 512) / 10)) : 0; if (f >= 505) o.blush = 0.3; return o;
};
const schoolBean = (f: number): Pose => {
  if (f >= 466) return OFF;
  const o = P0(BEAN_SCH, "labcoat"), T = (g: number) => mv(g, 0, [[390, 6, 0.45], [405, 5, 0], [417, 5, 0.4], [430, 5, 0.1], [442, 5, 0.5]]); o.turn = T(f); o.look = [lead(T, f), 0.03]; o.mouth = f < 441 ? "grin" : f < 452 ? "smile" : "o"; o.mk = f < 441 ? 0.9 : 0.5; o.happy = win(f, 378, 390);
  o.brow = k1(f, [[374, 7], [400, 4], [416, 11], [440, 8], [456, 16]]); o.wide = k1(f, [[412, 0], [417, 0.5], [440, 0.3], [452, 0.8], [458, 1]]); hop(o, f, 379, 0.08, 8, 4, 0.13); hop(o, f, 409, 0.05, 7, 3, 0.1); hop(o, f, 429, 0.06, 6, 3, 0.1); for (const L of [441, 446, 450, 454, 458]) o.sq += jolt(f, L, 0.04); o.sq += 0.03 * win(f, 374, 392, 2, 5);
  o.tilt = k1(f, [[374, -0.05], [384, 0.05], [396, 0], [417, -0.08], [430, 0.06], [446, -0.05], [458, 0]]); o.lean = k1(f, [[374, -0.01], [394, 0], [416, 0], [436, 0], [456, 0]]); return o;
};
const schoolHen = (f: number): Pose => {
  if (f >= 509 && f < 536) return OFF;   // (PAL's single)
  const view = f >= 536, o = P0(view ? at(SCHOOL, 0.12, 0.92, -1.1) : f >= 466 ? at(SCHOOL, -0.05, 0.92, -1.1) : HEN_SCH, "hen"), T = (g: number) => mv(g, 0.1, [[392, 6, -0.4], [412, 5, 0.4], [430, 5, -0.4], [442, 4, 0.4], [450, 4, -0.4], [459, 5, 0], [486, 5, 0.55], [512, 6, 0.4], [537, 7, -0.55], [548, 6, 0.55], [557, 5, 0]]);
  o.turn = T(f); o.look = [lead(T, f), view && f < 556 ? -0.8 : 0.03]; o.pitch = view && f < 556 ? -0.8 : 0; for (const [L, h] of STAMPS) if (h > 0.08) hop(o, f, L - 4, 0.07, 5, 3, 0.14); for (const L of [446, 450, 454]) o.sq += jolt(f, L, 0.08);
  o.wide = k1(f, [[374, 0.4], [441, 0.5], [458, 1], [486, 0.5], [489, 1], [540, 0.8], [558, 1]]); o.tilt = k1(f, [[374, 0.05], [400, -0.08], [430, 0.08], [488, -0.12], [509, 0.05], [540, -0.1], [550, 0.12], [558, 0]]); o.brow = k1(f, [[440, 2], [458, 12], [536, 6], [556, 14]]); o.sq += jolt(f, 557, 0.12) + jolt(f, 502, 0.08); return o;
};
/** HILL: three heads that move together: up with the leap, a jolt at the slam, following the stack, holding their breath, THE FALL */
const hillAct = (who: Who, f: number): Pose => {
  if (who === "hen" && f < 584) { const o = P0(HEN_FARM, "hen"); o.turn = mv(f, 0, [[569, 6, 0.6]]); o.look = [0.8, -0.3]; o.wide = 0.6; o.sq = jolt(f, 570, 0.06); o.pitch = -0.4; hop(o, f, 573, 0.08, 7, 3, 0.15); return o; }
  if (f < 584) return OFF;
  const o = P0(who === "bean" ? BEAN_HILL : who === "pal" ? PAL_HILL : HEN_HILL, who === "bean" ? "labcoat" : who === "pal" ? "day" : "hen"), L = who === "bean" ? 0 : who === "pal" ? 1.5 : 3, s = who === "bean" ? 1 : -1, g = f - L;
  if (f >= 690) o.p[0] = HILL[0] + FALL_X[who]; else if (f >= 668) o.p[0] = HILL[0] + { bean: 0.18, pal: 0.76, hen: -0.39 }[who];   // (the held breath: three faces close together)
  const T = (x: number) => mv(x, 0, [[600, 6, 0.25 * s], [611, 5, 0.1 * s], [624, 6, 0.4 * s], [634, 5, 0], [642, 6, -0.4], [650, 6, 0.4], [658, 6, -0.25], [668, 6, 0], [698, 4, 0.45 * s], [706, 5, -0.4 * s], [714, 5, 0]]);
  o.turn = T(g); o.look = [lead(T, g), k1(f, [[607, 0.03], [611, -0.9], [619, -0.7], [622, 0.03], [641, 0.03], [645, -0.7], [664, -0.95], [670, 0.03], [692, 0.03], [695, -0.8], [702, -0.5], [710, 0.4], [716, 0.03]])]; o.pitch = k1(g, [[607, 0], [612, -0.7], [619, -0.5], [622, 0.1], [641, 0], [648, -0.4], [664, -0.8], [670, 0], [692, 0], [697, -0.5], [704, 0]]);
  hop(o, f, 621 + L * 0.3, 0.13, 8, 1, 0.15); hop(o, f, 649 + L, 0.05, 6, 3, 0.1); hop(o, f, 658 + L, 0.05, 6, 3, 0.1); hop(o, f, 704 + L * 0.4, 0.16, 8, 1, 0.17); hop(o, f, 714 + L * 0.5, 0.05, 5, 2, 0.1);
  o.mouth = f < 611 ? "grin" : f < 632 ? "o" : f < 650 ? "grin" : f < 668 ? "smile" : f < 697 ? "flat" : "o"; o.mk = f < 632 ? 0.8 : f < 650 ? 0.9 : f < 668 ? 0.3 : f < 697 ? 0.1 : 1; o.happy = win(g, 632, 641); o.wide = k1(g, [[606, 0.1], [611, 0.7], [620, 1], [630, 0.4], [650, 0.5], [666, 0.9], [696, 1], [721, 0.9]]); o.brow = k1(g, [[606, 5], [612, 12], [621, 17], [632, 6], [650, 8], [668, 14], [690, 10], [698, 17]]);
  o.tilt = s * k1(g, [[600, 0.05], [612, -0.05], [624, 0.06], [644, -0.07], [652, 0.07], [662, -0.05], [670, 0], [690, 0], [700, 0.09], [714, -0.04]]); o.lean = s * k1(f, [[618, 0], [623, -0.03], [636, 0], [697, 0], [706, -0.04], [716, -0.02]]);
  // 672-690 total stillness: cheeks full of held breath, shoulders up; only the hen takes ONE tiny step (681-685)
  o.shrug = 0.03 * win(f, 668, 698, 4, 2); o.sq += 0.02 * win(f, 668, 698, 4, 2); if (who === "hen") { const u = smooth((f - 681) / 4); o.p = at(o.p, 0.05 * u, 0, 0); o.hop += f > 681 && f < 685 ? 0.018 * Math.sin(((f - 681) / 4) * Math.PI) : 0; o.look = f > 672 && f < 690 ? [k1(f, [[676, 0], [679, 0.8], [686, 0.8], [689, 0]]), 0.03] : o.look; o.puffed = win(f, 700, 722, 2, 2); }
  return o;
};
const endAct = (who: Who, f: number): Pose => {
  const bean = who === "bean", hen = who === "hen", o = P0(bean ? (f < BEAT.layCut ? BEAN_END : BEAN_LAST) : hen ? (f < BEAT.layCut ? HEN_END : HEN_FARM) : PAL_END, bean ? "farm" : hen ? "hen" : "day"), s = bean ? 1 : -1, L = bean ? 0 : hen ? 3 : 1.6;
  if (who === "pal" && f >= BEAT.layCut) return OFF;
  if (!hen) {
    const T = (x: number) => mv(x, 0.4 * s, [[726 + L, 5, 0], [743 + L, 5, 0.3 * s], [750 + L, 5, 0], [768 + L, 5, 0.35 * s], [776 + L, 5, 0], [795, 5, -0.55], [802, 5, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[758, 0.03], [762, 0.8], [768, 0.8], [771, 0.03], [794, 0.03], [797, 0.7], [801, 0.7], [804, 0.03]])];
    o.mouth = f < 784 ? "grin" : f < 789 ? "smile" : f < 802 ? "o" : "grin"; o.mk = f < 784 ? 1 : f < 802 ? 0.5 : 0.8; hop(o, f, 729 + L, 0.1, 8, 4, 0.14); hop(o, f, 755 + L, 0.07, 7, 3, 0.12); o.happy = Math.max(win(f, 730 + L, 739 + L), win(f, 756 + L, 763 + L)); o.brow = k1(f, [[721, 4], [731, 9], [742, 4], [746, 10], [755, 9], [766, 4], [788, 4], [792, 14], [802, 6]]); o.wide = win(f, 789, 806, 2, 4) * 0.8;
    o.tilt = s * k1(f, [[721, 0.02], [733, 0.08], [744, 0], [757, -0.07], [768, 0.06], [780, 0], [793, -0.06], [803, 0]]); o.lean = s * k1(f, [[721, 0], [735, 0.01], [757, -0.015], [770, 0], [792, -0.02], [803, 0]]); o.pitch = k1(f, [[757, -0.1], [763, 0.55], [769, 0], [790, 0], [794, 0.35], [802, 0]]); o.blush = 0.95;
  } else {
    // THE LAST LAUGH: she puffs up and strains (784-789), PUFF (789) behind her, one hop aside (790-795): THERE it lies. She looks down at it, freezes ... and slowly looks at us
    const T = (x: number) => mv(x, 0.4, [[728, 5, 0], [746, 5, 0.35], [754, 5, 0], [793, 4, -0.72, 0.03, 0.04], [799, 6, 0.02, 0.02, 0.03]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[792, 0.03], [795, 0.8], [798, 0.8], [802, 0.03]])];
    hop(o, f, 733, 0.07, 6, 3, 0.16); hop(o, f, 758, 0.06, 6, 3, 0.14); hop(o, f, 790, 0.11, 5, 1, 0.15); o.happy = win(f, 734, 743); o.wide = k1(f, [[721, 0.5], [786, 0.4], [790, 1], [801, 0.9]]); o.brow = k1(f, [[786, 0], [790, 15], [800, 13]]); o.tilt = k1(f, [[721, 0.05], [736, -0.08], [750, 0.08], [782, 0], [794, 0], [796, -0.15], [799, -0.15], [804, 0.05]]); o.lean = k1(f, [[789, 0], [792, 0.05], [795, 0], [797, -0.05], [799, -0.05], [803, 0]]); if (f >= BEAT.layCut) o.p = [HEN_LAST[0] + (HEN_LAST[1] - HEN_LAST[0]) * smooth((f - 790) / 5), BALE_TOP, 0.12];
  }
  const b = lidEnv(f, BEAT.loopBlink + 1, 1, 2, 2); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); return o;
};
const BL: Record<Who, number[]> = { bean: [20, 60, 104, 126, 193, 222, 238, 388, 404, 436, 600, 616, 645, 747, 774], pal: [391, 415, 438, 474, 507, 517, 603, 638, 748, 776], hen: [16, 40, 62, 101, 122, 150, 196, 221, 240, 262, 300, 334, 396, 422, 470, 505, 545, 602, 630, 656, 678, 727, 750, 779] };
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, id = shotAt(f).id; let o: Pose;
  if (hookSide(f) || id === 2) o = who === "pal" ? OFF : who === "bean" ? farmBean(clockOf(f)) : farmHen(clockOf(f));
  else if (id === 3) o = who === "bean" ? schoolBean(f) : who === "pal" ? schoolPal(f) : schoolHen(f);
  else if (id === 4) o = hillAct(who, f);
  else o = endAct(who, f);
  if (!o.on) return o;
  if (hookSide(f)) { const b = lidEnv(wrapF(f), wrapF(BEAT.loopBlink), 2, 2, 2); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  if (o.happy < 0.1 && o.wide < 0.95) for (const p of BL[who]) { const b = lidEnv(f, p); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += (who === "hen" ? 0.012 : 0.007) * cycSin(f, 1, who === "bean" ? 0 : who === "pal" ? 0.4 : 0.7) * (id === 4 && f > 668 && f < 697 ? 0 : 1); return o;
};
/** who CAN be in shot id (overlays keep off their faces) */
export const inShot = (id: number): Who[] => (id < 3 ? ["bean", "hen"] : ["bean", "pal", "hen"]);
export const seatAt = (who: Who, id: number): V3 => (id === 3 ? { bean: BEAN_SCH, pal: PAL_SCH, hen: HEN_SCH }[who] : id === 4 ? { bean: BEAN_HILL, pal: PAL_HILL, hen: HEN_HILL }[who] : { bean: id === 5 ? BEAN_END : BEAN_FARM, pal: PAL_END, hen: id === 5 ? HEN_END : HEN_FARM }[who]);

// ---------------- labels + ending ----------------
export const COUNT_SCR: [number, number, number] = [0.21, 0.235, 0.075], BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.82, 0.06];
export const bubbleAt = (t: number) => labelFrom(t * FPS, 725, WF.happened, 778);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, 749, WF.tell, 779), bob: f > 757 && f < 784 ? Math.abs(Math.sin(((f - 757) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const EG_PAL = {
  ink: "#241726", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", puff: "#fff2e0", puffDk: "#e8c8a8", puffVio: "#e2d2ff", puffChalk: "#f4fff0",
  // farm
  yard: "#e8913c", yardDk: "#c46a34", grass: "#6cc644", grassHi: "#b4e05a", grassLo: "#2f9a58", far: "#4a9a8a", barn: "#e23a35", barnDk: "#a81f33", roof: "#7a3a9c", trim: "#fff3dc", bale: "#ffc63c", baleDk: "#d98a22", fence: "#fff0dc", fenceDk: "#c79a8a",
  petal: "#ffc21e", petalDk: "#f08a1e", seed: "#7a3a22", leaf: "#2f9a4e", sunCore: "#fffbe0", sunRim: "#ff9a3a", tree: "#2f9a5c", treeHi: "#8fd64e",
  // hen
  hen: "#fff6ea", henDk: "#e6b8a8", henWing: "#ffd9a8", comb: "#ff3f3f", beak: "#ffab1f", foot: "#ff9a2a",
  // school
  wood: "#b5622f", woodDk: "#74351f", woodHi: "#e29a50", board: "#17614c", boardHi: "#238067", plaster: "#3f6fb0", plasterDk: "#2a4a8c", floor: "#8a4a2e", globe: "#2aa0d8", globeLand: "#7fcf5a", brass: "#f0b43c",
  // hill
  hillGrass: "#3f7fb0", rock: "#8a78c8", rockHi: "#c0a8f0", star: "#fff3c8", moon: "#ffe9b8",
  // overlays
  countBg: "#ffd23a", labelInk: "#2a1c3a", bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- CAMERAS (first pass: every character shot is framed by HEAD WIDTH so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right: what stands behind slides screen-right); cy = the lens height above the base (default: level,
 *  no pitch; lower = the far things sink behind the heads, higher = they rise over them) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, T = Math.tan((fov * Math.PI) / 360), d = h / (2 * T), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * T), pt = phi - psi, C: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: C, look: [C[0] - Math.sin(a) * Math.cos(pt) * d, C[1] + Math.sin(pt) * d, C[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const FA = (x: number): V3 => [x, 0, 0], HI = (x: number): V3 => at(HILL, x, 0, 0), SC = (x: number, z = 0): V3 => at(SCHOOL, x, 0, z);
/** THE HOOK MOVE spans the loop seam (the push-in is under way on frame 0): the same two keys, 817 frames apart */
const HK0 = (f: number) => FR(f, FA(-0.09), 1.24, 0.6, 36, 17, { cy: 0.72 }), HK1 = (f: number) => FR(f, FA(-0.09), 1.13, 0.6, 36, 10, { cy: 0.72, ease: "push" });
/** the flight (over the farm to the hill): leaves the ground, lands */
export const FLY: [number, number] = [570, 612];
export const CAMS: Record<number, CK[]> = {
  1: [HK0(-9), HK1(30),
    FR(30, FA(-0.06), 1.158, 0.6, 36, -14, { cy: 0.7, roll: -0.03 }), FR(52, FA(-0.06), 1.12, 0.6, 36, -6, { cy: 0.74 }),
    FR(52, FA(-0.04), 1.6, 0.73, 62, 5, { cy: 1.95 }), FR(71, FA(-0.04), 1.56, 0.73, 62, 0, { cy: 2.0 }),                                  // one clean, whole EGG over the two of them
    FR(71, FA(-0.09), 1.158, 0.73, 38, 4, { cy: 1.8 }), FR(93, FA(-0.09), 1.12, 0.73, 38, 7, { cy: 1.82 })],
  2: [FR(93, FA(-0.08), 1.56, 0.78, 38, 9, { cy: 2.05, roll: 0.05 }), FR(114, FA(-0.08), 1.52, 0.78, 38, 6, { cy: 2.1, roll: 0.03 }),        // E and G, huge
    FR(114, FA(-0.22), 1.5, 0.69, 30, -13, { roll: -0.03, cy: 1.62 }), FR(135, FA(-0.22), 1.45, 0.69, 30, -9, { cy: 1.66 }),                   // the hen + her egg, BEAN beside
    FR(135, FA(0.1), 1.02, 0.7, 34, -8, { cy: 1.45 }), FR(158, FA(0.11), 0.94, 0.7, 34, -4, { cy: 1.45 }),                                     // BEAN alone, close
    FR(158, FA(-0.09), 1.158, 0.62, 60, 6, { roll: 0.03, cy: 1.75 }), FR(180, FA(-0.07), 1.04, 0.62, 60, 3, { roll: 0.015, cy: 1.75, ease: "push" }),
    FR(180, FA(-0.2), 1.48, 0.62, 40, -29), FR(204, FA(-0.2), 1.45, 0.62, 40, -31), FR(228, FA(-0.24), 1.3, 0.6, 40, -32, { ease: "in" }),
    FR(228, FA(-0.08), 1.52, 0.68, 46, 16, { cy: 1.85, roll: -0.02 }), FR(270, FA(-0.08), 1.46, 0.68, 46, 11.5, { cy: 1.9 }),                    // from the other side: the barn, the tired E
    FR(270, FA(-0.06), 1.54, 0.68, 66, -6, { roll: 0.02, cy: 2.2 }), FR(296, FA(-0.06), 1.5, 0.68, 66, 0.5, { cy: 2.2 }), FR(306, FA(-0.06), 1.55, 0.68, 66, 0.5, { cy: 2.2, ease: "in" }),
    FR(306, at(HEN_FARM, -0.2, 0, 0), 0.98, 0.6, 42, -37, { hy: 0.42 }), FR(341, at(HEN_FARM, -0.18, 0, 0), 0.88, 0.6, 42, -34, { hy: 0.42, ease: "push" }),
    FR(341, FA(-0.06), 1.54, 0.68, 62, 9, { cy: 2.05 }), FR(374, FA(-0.06), 1.48, 0.68, 62, 7, { cy: 2.05, ease: "push" })],
  3: [FR(374, SC(0.09), 1.58, 0.42, 60, -3, { cy: 1.15 }), FR(408, SC(0.09), 1.57, 0.42, 60, 0, { cy: 1.15 }),
    FR(408, SC(0.09), 1.59, 0.68, 62, 3, { cy: 1.7 }), FR(441, SC(0.09), 1.57, 0.68, 62, 0, { cy: 1.7 }),
    FR(441, SC(0.09), 1.6, 0.68, 70, -5, { cy: 1.6 }), FR(466, SC(0.09), 1.58, 0.68, 70, -1, { cy: 1.6, ease: "push" }),
    FR(466, SC(0.4), 1.44, 0.31, 44, -9, { cy: 0.95 }), FR(509, SC(0.4), 1.42, 0.31, 44, -5, { cy: 0.95 }),                                  // head to toe: his feet, the floor, the gap
    FR(509, SC(0.57), 1.1, 0.76, 50, 3, { cy: 1.3 }), FR(536, SC(0.57), 0.6, 0.68, 50, 0, { cy: 1.28, ease: "in" }),
    FR(536, SC(0.05, -1.1), 1.35, 0.74, 60, 0, { hy: 1.32, cy: 1.9 }), FR(567, SC(0.05, -1.1), 1.27, 0.74, 60, 0, { hy: 1.32, cy: 1.8, ease: "push" })],
  4: [FR(567, at(HEN_FARM, 0.15, 0, 0), 1.0, 0.72, 48, -22, { hy: 0.42 }), FR(570, at(HEN_FARM, 0.2, 0, 0), 1.1, 0.74, 48, -26, { hy: 0.42 }),
    FR(612, HI(0.19), 1.83, 0.71, 60, -3, { cy: 1.9 }), FR(641, HI(0.19), 1.83, 0.71, 60, 0, { cy: 1.9 }),
    FR(641, HI(0.19), 1.85, 0.72, 68, 6, { cy: 1.45 }), FR(668, HI(0.19), 1.83, 0.72, 68, 1, { cy: 1.45 }),
    FR(668, HI(0.17), 1.74, 0.7, 70, -6, { cy: 1.42 }), FR(690, HI(0.17), 1.72, 0.7, 70, -2, { cy: 1.42 }),                                    // the three puffed faces
    FR(690, HI(0.125), 2.12, 0.76, 66, 5, { cy: 1.5 }), FR(701, HI(0.125), 2.16, 0.76, 66, 4, { cy: 1.55 }), FR(714, HI(0.125), 2.4, 0.62, 66, 1, { cy: 2.1 }), FR(721, HI(0.125), 2.4, 0.62, 66, 1, { cy: 2.1 })],
  5: [FR(721, FA(0.185), 1.83, 0.71, 62, 9, { cy: 1.9 }), FR(749, FA(0.185), 1.82, 0.71, 62, 3, { cy: 1.9 }),
    FR(749, FA(0.18), 1.87, 0.69, 66, -3, { roll: -0.015, cy: 1.8 }), FR(784, FA(0.18), 1.86, 0.69, 66, 0, { cy: 1.8 }),
    FR(784, FA(-0.155), 1.53, 0.66, 40, 9, { cy: 1.95 }), FR(808, FA(-0.155), 1.51, 0.665, 40, 5, { cy: 1.95 }),
    HK0(BEAT.loopCut), HK1(TOTAL + 30)],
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
/** THE FLIGHT: a joy ride. Straight up from the hen (she drops out under the frame), over the sleeping letters, past the barn on its right side, low over the flowery meadow, a long bank to the
 *  right and straight up the hill (the whole THE is in frame from 596 on). One smooth curve for the lens [u, x, y, z], one for what it looks at, one for the bank; it lands softly at 612. */
const RIDE: number[][] = [[0.09, -0.75, 2.7, 2.2], [0.24, 0.5, 5.0, -2.4], [0.38, 1.6, 5.8, -10.5], [0.52, 8.5, 6.6, -19], [0.64, 20.5, 10.0, -26.5], [0.76, 27.6, 10.7, -32.5], [0.88, 29.9, 10.2, -38.3]];
const AIMS: number[][] = [[0.09, 1.6, 2.6, -4], [0.24, -2.4, 3.4, -12], [0.38, -2.6, 4.0, -23], [0.52, 20, 6.4, -36], [0.64, 29.0, 10.2, -47], [0.76, 30.1, 10.4, -51], [0.88, 30.1, 9.9, -50]];
const BANK: number[][] = [[0, 0], [0.24, 0.07], [0.38, 0.1], [0.54, -0.2], [0.72, -0.08], [0.9, 0], [1, 0]];
const spline = (K: number[][], u: number): number[] => {
  let i = 0; while (i < K.length - 2 && u >= K[i + 1][0]) i++; const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], h = c[0] - b[0], x = clamp01((u - b[0]) / h), end0 = i === 0, end1 = i + 2 > K.length - 1;
  return b.slice(1).map((_, k) => { const j = k + 1, m0 = end0 ? 0 : ((c[j] - a[j]) / (c[0] - a[0])) * h, m1 = end1 ? 0 : ((d[j] - b[j]) / (d[0] - b[0])) * h, x2 = x * x, x3 = x2 * x; return (2 * x3 - 3 * x2 + 1) * b[j] + (x3 - 2 * x2 + x) * m0 + (3 * x2 - 2 * x3) * c[j] + (x3 - x2) * m1; });
};
const camFly = (ks: CK[], f: number): Cam | null => {
  const [a, b] = FLY; if (f <= a || f >= b) return null; const A = ks.find((k) => k.f === a) as CK, Z = ks.find((k) => k.f === b) as CK, u = (f - a) / (b - a);
  const p = spline([[0, ...A.pos], ...RIDE, [1, ...Z.pos]], u) as V3, l = spline([[0, ...A.look], ...AIMS, [1, ...Z.look]], u) as V3;
  return { pos: p, look: l, fov: A.fov + (Z.fov - A.fov) * smooth(u) + 9 * Math.sin(Math.PI * u), roll: spline(BANK, u)[0] };
};
/** CAMERA BUMPS: straight from the landing table (+ the fall) */
const KICKS = [...LANDS.filter((L) => L.kind !== "copy").map((L) => ({ f: L.f, a: 0.007 * L.kick, wrap: L.f < 93 })), ...COPIES.map((c) => ({ f: c.land, a: 0.0018, wrap: false })), { f: 706, a: 0.024, wrap: false }, { f: 708, a: 0.014, wrap: false }, { f: 713, a: 0.007, wrap: false }];
export const camAt = (id: number, f: number): Cam => {
  const c: Cam = (id === 4 ? camFly(CAMS[4], f) : null) ?? camKey(CAMS[id], f), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const k of KICKS) { const d = (k.wrap ? (hookSide(f) ? wrapF(f) : -1) : f) - k.f; if (d >= 0 && d < 10 && (k.wrap || shotAt(k.f).id === id)) s -= k.a * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }
  return s ? { ...c, look: [c.look[0], c.look[1] - s * dist, c.look[2]], pos: [c.pos[0], c.pos[1] - s * dist * 0.35, c.pos[2]] } : c;
};
/** the focus point (world) + the lens blur per shot: the hero is always the sharp thing; the letters stay readable */
export const dofAt = (f: number): { cInf: number; focus: V3; grade?: number } => {
  const id = shotAt(f).id, t = f / FPS;
  if (id === 4 && f > FLY[0] + 1 && f < FLY[1] - 4) return { cInf: 0, focus: at(HILL, 0, 2, KN_Z) };
  if (id === 3 && f >= 536) return { cInf: 0, focus: at(SCHOOL, 0, 2, BOARD_Z) };
  const w: Who = (f >= 306 && f < 341) || (id === 4 && f < 584) ? "hen" : id === 3 && f >= 466 ? "pal" : "bean", o = poseAt(w, t), y = w === "hen" ? 0.5 : HEAD_Y, focus = at(o.p, 0, y, 0);
  return { grade: id === 2 && f >= 296 && f < 346 ? k1(f, [[296, 1], [308, 0.45], [341, 0.45], [346, 1]]) : 1, cInf: f >= 158 && f < 180 ? 0.016 : id === 3 && f >= 509 ? 0.014 : id === 1 ? 0.012 : 0.006, focus };
};
