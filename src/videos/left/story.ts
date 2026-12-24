// "Left" (WHY YOU MIX UP LEFT AND RIGHT). Up has gravity, front has your face, left and right have nothing: the body is a mirror. Bean Stories short, timed to words.ts.
// TOTAL 852 frames (28.4 s); the mix is exactly MIX_SAMPLES = 1363200 samples at 48 kHz.
//
// THE PICTURE IDEA: BEAN stands in front of an ancient temple with TWO GIGANTIC SQUARE GATES: the left one is full of gold, the right one full of green pudding. The stone face over them wants an answer: LEFT!
// RUNNING JOKE: a deadpan sloth on a wide stone block that slides through the whole film ... slowly ... to the left gate.   LAST LAUGH: BEAN knows it now, storms off ... into the pudding. The sloth stands in the gold and blinks.
// LEFT = THE VIEWER'S LEFT, in every picture. The treasure gate is always the left one (GATE.x < 0), the pudding gate always the right one.
// ONE TABLE: SHOTS / CUTS / viewsAt, gateAt, faceAt, tileAt, wallAt, liftAt, slothAt, sunAt, slabAt, fallAt, spinAt, foldAt, blockAt, drawerAt, leanAt, pudAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/left/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): T (0) = the temple, C (200) = the world of giant cubes, B (400) = the office in his brain, S (600) = the study, M (800) = the mirror room, H (1000) = the hall of the big slabs, G (1200) = right in front of the two gates.
// THE HOOK CLOCK: the hook runs from c = -9 (frame 843: the giant wall turns round) through frame 0 to c = 58. One continuous picture over the loop.
// SAFETY + gates: projects/left-short/LEFT_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 852;
export const MIX_SAMPLES = 1363200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["WHICH WAY", "IS *LEFT?*"];
export const HOOK_OUT = 58, HOOK_TOP = 0.12, HOOK_BOTTOM = 0.236, HOOK_SIZE = 118, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [39];
export const CAP_OFF: [number, number] = [0, 58];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 58, 0.79], [58, 69, 0.8], [69, 92, 0.808], [92, 138, 0.805], [138, 195, 0.8], [195, 355, 0.805], [355, 466, 0.805], [466, 570, 0.81], [570, 606, 0.8], [318, 355, 0.808], [606, 635, 0.805], [635, 662, 0.8], [662, TOTAL + 1, 0.79]];
/** THE LOOP grid: 852 frames = 64 beats = 16 bars of 4/4 at 135.21 BPM; beat k starts at frame k * 13.3125 = sample k * 21300 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  slam: 0, gatesOpen: 5, jump: 1, land: 11, eyeL: 13, eyeR: 19, tick0: 24, tickN: 6, buzz: 54, slothCut: 58, slothBlink: 60, boing: WF.slow, top: 77, down: 89,
  think: WF.think, cross: 104, weird: WF.weird, slabs: 149, slabsOpen: 166, sunIn: 154,
  upRise: 195, up: 203, letGo: 237, cube1: 243, cube2: 247, cube3: 252, pillow: 257, hat: WF.you2, slothFloats: 238,
  spin0: 278, spinEnd: 334, face: WF.face, frontSign: 279,
  left: WF.left2, right: WF.right, swap1: 416, swap1End: 432, swap2: 445, swap2End: 457,
  office: 466, tile1: 481, look1: 484, drawers1: 490, every: 518, single: 533, time: 548, crash: 551,
  study: 570, board: 582, wide: 606, lean: WF.seven, oneIn7: WF.seven, odd: 635, notice: 641,
  sunset: 662, notStupid: WF.stupid, cheer: 701, fold: WF.symmetrical, folded: 721, fountains: 721,
  end: 746, bubble: WF.happened, tell: WF.tell - 3, labelsOff: 793, windup: 789, go: 797, leap: 803, splash: 811, headUp: 818, grin: 822, whip: 829, whipEnd: 834, crownBlink: 837, wall: 843, wallStop: 851, endF: TOTAL,
} as const;

export type Look = "gold" | "thinkL" | "hallDark" | "hallSun" | "cubes" | "pinkCubes" | "mirror" | "office" | "study" | "sunset" | "gates";
export type Place = "temple" | "cubes" | "mirror" | "office" | "study" | "hall" | "gates";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 58, "gold", "temple"),            // THE HOOK: which way is LEFT?
  S(2, 58, 69, "gold", "temple"),           // too ... : the sloth
  S(3, 69, 92, "gold", "temple"),           // SLOW!: the big floor tile throws him up
  S(4, 92, 138, "thinkL", "temple"),        // you had to THINK about it
  S(5, 138, 195, "hallDark", "hall"),       // NOW THE WEIRD PART: the wall slides open, the low sun pours in
  S(6, 195, 237, "cubes", "cubes"),         // UP is easy
  S(7, 237, 278, "cubes", "cubes"),         // gravity tells you!
  S(8, 278, 318, "pinkCubes", "cubes"),     // FRONT is easy: the turntable
  S(9, 318, 355, "pinkCubes", "cubes"),     // FACE!
  S(10, 355, 395, "mirror", "mirror"),      // but LEFT and RIGHT?
  S(11, 395, 466, "mirror", "mirror"),      // the SAME on both sides: the halves change places and nothing changes
  S(12, 466, 518, "office", "office"),      // your brain has to work it out
  S(13, 518, 533, "office", "office"),      // every
  S(14, 533, 548, "office", "office"),      // single
  S(15, 548, 570, "office", "office"),      // TIME!
  S(16, 570, 606, "study", "study"),        // in one study
  S(17, 606, 635, "study", "study"),        // one in SEVEN
  S(18, 635, 662, "study", "study"),        // trouble with it
  S(19, 662, 701, "sunset", "temple"),      // you're not stupid
  S(20, 701, 746, "sunset", "temple"),      // you're just SYMMETRICAL!
  S(21, 746, 797, "gold", "temple"),        // HAPPENED TO YOU?
  S(22, 797, 843, "gates", "gates"),        // the wrong gate; the sloth
  S(23, 843, TOTAL, "gold", "temple"),      // the giant wall turns round: once more
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[5, "hallDark", "hallSun", BEAT.slabs + 1, BEAT.slabsOpen]];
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
/** piecewise LINEAR keys (rides, belts) */
export const l1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); } return K[K.length - 1][1]; };
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** THE HOOK CLOCK: true in the hook and in its run-up at the end of the film */
export const C0 = BEAT.wall - TOTAL, HOOK_END = SHOTS[0].b, hookSide = (f: number) => f < HOOK_END || f >= TOTAL + C0;
export const clockOf = (f: number) => (f >= TOTAL + C0 ? f - TOTAL : f);
/** hook clock -> film frame */
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f (hook clock on the hook side) */
export const cutAt = (f: number, _id?: number): [number, number] => { if (hookSide(f)) return [C0, HOOK_END]; const s = shotAt(f); return [s.a, s.b]; };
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

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const CUBES: V3 = [200, 0, 0], OFFICE: V3 = [400, 0, 0], STUDY: V3 = [600, 0, 0], MIRROR: V3 = [800, 0, 0], HALL: V3 = [1000, 0, 0], GATES: V3 = [1200, 0, 0];
/** the parapet in front of him on the temple terrace: its top, its front */
export const PARA = { top: 0.86, z0: 0.34, z1: 1.1 };
/** THE TEMPLE, far across the court: the court floor, the face of its wall, the two gates (centre +- x, width, height), the lintel */
export const COURT = -2.6, WALLZ = -20.5, GATE = { x: 2.62, w: 4.1, h: 4.6 }, WAY = { y: -0.63, z: -9 };
/** the ledge / desk / counter of every other place */
export const DESK = { x0: -2.4, x1: 2.4, z0: 0.34, z1: 1.02, top: 0.74 };
/** right in front of the gates: the two openings (centre +- x, width, height), the rim of the pudding bowl, the pudding's top */
export const NEAR = { x: 1.16, w: 1.42, h: 2.05, rim: 0.3, pud: 0.52, z: -0.55 };
/** the hall: the giant slabs, the turntable */
export const SLAB_Z = -7;

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "p0" | "p1" | "p2" | "p3" | "p4" | "p5" | "p6";
export type Who = Folk | "sloth";
export const PASS: Folk[] = ["p0", "p1", "p2", "p3", "p4", "p5", "p6"];
export const FOLKS: Folk[] = ["bean", "mini", ...PASS], ALL: Who[] = [...FOLKS, "sloth"];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, p0: 1.08, p1: 1.02, p2: 1.1, p3: 1.06, p4: 1.02, p5: 1.08, p6: 1.05, sloth: 1 };
/** the seven stand side by side behind the counter */
export const ROW = { x0: -1.27, d: 0.382 }, rowX = (i: number) => ROW.x0 + ROW.d * i + (i === 6 ? 0.12 : 0);
const ROW16 = 0.5;   // (the first three stand a hair further apart in their close picture)
export const inShot = (id: number): Who[] => { const s = SHOTS[id - 1]; if (id === 2) return ["sloth"]; if (id === 4 || id === 6) return ["bean"]; if (s.place === "office") return ["mini"]; if (s.place === "study") return id === 16 ? PASS.slice(0, 3) : id === 18 ? ["p6"] : PASS; if (id === 8 || id === 9) return ["bean"]; return ["bean", "sloth"]; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const s = shotAt(f), id = hookSide(f) ? 1 : s.id, pl = s.place;
  if (w === "bean") { if (pl === "office" || pl === "study" || id === 2) return undefined; if (pl === "temple") return [0, 0, 0]; if (pl === "hall") return at(HALL, 0, 0, 0); if (pl === "mirror") return at(MIRROR, 0, 0, 0); if (pl === "cubes") return at(CUBES, 0, 0, 0); return runAt(f).on ? at(GATES, ...runAt(f).p) : undefined; }
  if (w === "mini") return pl !== "office" ? undefined : at(OFFICE, 0, 0, 0);
  if (w === "sloth") { const o = slothAt(f); return o.on ? o.p : undefined; }
  if (pl !== "study") return undefined; const i = PASS.indexOf(w as Folk); return id === 16 ? (i < 3 ? at(STUDY, rowX(1) + (i - 1) * ROW16, 0, 0) : undefined) : id === 18 && i < 6 ? undefined : at(STUDY, rowX(i), 0, 0);
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 3) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n; hook = hook clock) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.jump, h: 0.15, n: 10, an: 3, sq: 0.16 }, { w: "bean", f: 39, h: 0.05, n: 7, an: 2, sq: 0.1 },
  { w: "bean", f: 204, h: 0.04, n: 8, an: 4, sq: 0.1 }, { w: "bean", f: BEAT.hat + 1, h: 0.03, n: 6, an: 0, sq: 0.1 },
  { w: "bean", f: BEAT.face + 5, h: 0.045, n: 8, an: 2, sq: 0.1 },
  { w: "mini", f: BEAT.every, h: 0.05, n: 7, an: 0, sq: 0.14 }, { w: "mini", f: BEAT.single, h: 0.06, n: 7, an: 0, sq: 0.16 }, { w: "mini", f: BEAT.time, h: 0.08, n: 9, an: 0, sq: 0.18 },
  { w: "bean", f: BEAT.fold, h: 0.09, n: 10, an: 5, sq: 0.13 }, { w: "bean", f: 731, h: 0.05, n: 8, an: 3, sq: 0.1 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound (hook = hook clock) */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.slam, kick: 1.1, id: "SLAM", in: [1] }, { f: BEAT.gatesOpen, kick: 0.6, id: "GATESOPEN", in: [1] }, ...[0, 1, 2, 3, 4].map((i) => ({ f: BEAT.tick0 + BEAT.tickN * i, kick: 0.16, id: "tick", in: [1] })), { f: BEAT.buzz, kick: 0.7, id: "BUZZ", in: [1] },
  { f: BEAT.boing, kick: 1.2, id: "BOING", in: [3] }, { f: BEAT.down, kick: 0.6, id: "tiledown", in: [3] }, { f: BEAT.think, kick: 0.5, id: "THINK", in: [4] },
  { f: BEAT.slabs, kick: 0.6, id: "SLABSGO", in: [5] }, { f: BEAT.slabsOpen, kick: 0.9, id: "SLABSOPEN", in: [5] },
  { f: BEAT.up, kick: 0.5, id: "UP", in: [6] }, { f: BEAT.cube1, kick: 0.9, id: "CUBE", in: [7] }, { f: BEAT.cube2, kick: 0.7, id: "CUBE", in: [7] }, { f: BEAT.cube3, kick: 0.8, id: "CUBE", in: [7] }, { f: BEAT.pillow, kick: 0.3, id: "pillow", in: [7] }, { f: BEAT.hat, kick: 0.3, id: "hat", in: [7] },
  { f: BEAT.face, kick: 1.0, id: "FACE", in: [9] }, { f: BEAT.left, kick: 0.3, id: "leftlabel", in: [10] }, { f: BEAT.right, kick: 0.3, id: "rightlabel", in: [10] }, { f: BEAT.swap1End, kick: 0.5, id: "SWAP", in: [11] }, { f: BEAT.swap2End, kick: 0.4, id: "SWAP", in: [11] },
  { f: BEAT.tile1, kick: 0.5, id: "question", in: [12] }, { f: BEAT.drawers1, kick: 0.3, id: "drawers", in: [12] }, { f: BEAT.every, kick: 0.9, id: "EVERY", in: [13] }, { f: BEAT.single, kick: 1.1, id: "SINGLE", in: [14] }, { f: BEAT.time, kick: 1.5, id: "TIME", in: [15] },
  { f: BEAT.board, kick: 0.4, id: "board", in: [16] }, { f: BEAT.lean, kick: 0.6, id: "LEAN", in: [17] },
  { f: BEAT.folded, kick: 0.9, id: "FOLDED", in: [20] }, { f: BEAT.bubble, kick: 0.2, id: "happened", in: [21] },
  { f: BEAT.splash, kick: 1.5, id: "SPLASH", in: [22] }, { f: BEAT.wallStop - TOTAL, kick: 0.6, id: "WALLSTOP", in: [1] },
];

// ================================================================ THE TEMPLE ================================================================
/** both gates: 0 shut .. 1 open (the slabs shoot up). Shut at sunset and while the wall turns. */
export const gateAt = (f: number): number => { if (hookSide(f)) { const c = clockOf(f); return c < -2 ? 0 : Math.min(1.04, whip(c, -2, 7, 0, 0.06)); } const id = shotAt(f).id; return id === 19 || id === 20 ? 0 : 1; };
/** the stone face: brow (0 up .. 1 slammed down), lid 0 .. 1, look [x, y], how far it leans out (m) */
export const faceAt = (f: number): { brow: number; lid: number; look: [number, number]; out: number } => {
  if (hookSide(f)) { const c = clockOf(f); return { brow: c < -4 ? 0 : k1(c, [[-4, 0], [-3, -0.2], [1, 1.25], [4, 0.95], [20, 0.9], [BEAT.buzz - 3, 0.75], [BEAT.buzz, 1.3], [57, 1.05]]), lid: lidEnv(c, 31, 1.5, 1, 2), look: [k1(c, [[-9, 0], [12, 0], [15, 0]]), 0.7], out: 0.5 * win(c, -2, 14, 3, 10) + 0.4 * win(c, BEAT.buzz - 2, 70, 3, 5) }; }
  const id = shotAt(f).id; if (id === 3) return { brow: 1.05, lid: 0, look: [0, k1(f, [[69, 0.7], [77, 0.1], [84, 0.1], [90, 0.8]])], out: 0.3 };
  if (id === 19 || id === 20) return { brow: k1(f, [[662, 0.5], [690, 0.25], [708, 0.1], [716, -0.25]]), lid: Math.max(lidEnv(f, 684, 2, 1, 3), f > 722 ? 0 : 0), look: [0, 0.6], out: 0 };
  if (id === 21) return { brow: k1(f, [[746, 0.1], [786, 0.1], [792, 0.55]]), lid: lidEnv(f, 770, 2, 1, 3), look: [k1(f, [[746, 0], [786, 0], [792, 0]]), 0.7], out: 0 };
  return { brow: 0.7, lid: 0, look: [0, 0.7], out: 0 };
};
/** the five stone tiles in the parapet light up: 0 .. 1 (+ the pop); red = the time is up */
export const tileAt = (i: number, f: number): { k: number; red: number } => { if (hookSide(f)) { const c = clockOf(f), t = BEAT.tick0 + BEAT.tickN * i; return { k: c < t - 1 ? 0 : whip(c, t - 1.5, 3, 0, 0.3), red: smooth((c - BEAT.buzz + 1) / 2) }; } const id = shotAt(f).id; return id === 3 ? { k: 1, red: 1 } : { k: 0, red: 0 }; };
/** the whole temple turns round once: yaw (rad), 0 = its front */
export const wallAt = (f: number): number => { if (f < BEAT.wall) return 0; const u = clamp01((f - BEAT.wall + 1.5) / (BEAT.wallStop - BEAT.wall)); return -2.15 * Math.pow(1 - u, 1.7) + ring(f, BEAT.wallStop - 1, 0.02, 3, 1); };
/** the floor tile under him: how high it stands over the terrace (m) */
export const LIFT = 1.3;
export const liftAt = (f: number): number => (f >= 69 && f < 92 ? k1(f, [[69, 0.0], [70, 0.3], [73, LIFT * 1.05], [76, LIFT], [82, LIFT], [BEAT.down - 1, 0.0]]) : 0);
/** the way he flies over the tile (m over the terrace) */
export const flyAt = (f: number): number => { if (f < 69 || f >= 92) return 0; const l = liftAt(f), g = f - 72.5; return Math.max(l, f > 71 && f < 86 ? LIFT + 0.2 * (1 - Math.pow((g - 4.5) / 4.5, 2)) : 0, 0); };

// ================================================================ THE SLOTH ================================================================
/** p = the foot of its wide stone block; s = size; crown 0 / 1 */
export type Sloth = { on: boolean; p: V3; s: number; lid: number; look: [number, number]; sq: number; tilt: number; hop: number; crown: number; blockless: boolean };
/** the slowest walk in the world: from the right end of the causeway (frame 0) to the left gate (797) */
export const slothWalk = (f: number) => k1(f, [[0, 1.52], [58, 1.46], [92, 1.4], [662, -1.3], [746, -1.62], [797, -1.98]]);
export const slothAt = (f0: number): Sloth => {
  const hk = hookSide(f0), id = hk ? 1 : shotAt(f0).id, f = clockOf(f0), o: Sloth = { on: false, p: [0, -50, 0], s: 1.12, lid: 0.5, look: [0, 0.05], sq: 0.008 * cycSin(f0, 0.5, 0.3), tilt: 0, hop: 0, crown: 0, blockless: false }; const S0 = (p: V3) => { o.on = true; o.p = p; };
  if (hk) { S0([slothWalk(Math.max(0, f)), WAY.y, WAY.z]); o.lid = k1(f, [[-9, 0.5], [8, 0.5], [24, 1], [30, 1], [46, 0.5]]); o.look = [k1(f, [[0, 0], [58, 0]]), 0.1]; return o; }
  if (id === 2) { S0([slothWalk(f), WAY.y, WAY.z]); o.lid = k1(f, [[58, 0.42], [68, 0.86]]); o.look = [0, 0.05]; o.tilt = k1(f, [[58, 0], [69, 0.05]]); return o; }
  if (id === 3) { S0([slothWalk(f), WAY.y, WAY.z]); o.lid = 0.5; o.look = [-0.5, k1(f, [[74, 0], [92, -0.7]])]; return o; }
  if (id === 5) { S0(at(HALL, -0.76, 0.72, -1.9)); o.s = 1.0; o.lid = k1(f, [[138, 0.5], [170, 0.5], [184, 0.95], [195, 0.7]]); o.look = [k1(f, [[150, 0], [185, 0.4]]), 0]; return o; }
  if (id === 7) { const u = clamp01((f - BEAT.slothFloats) / 40); S0(at(CUBES, 0.62, 2.0 - 0.8 * u, -0.7)); o.s = 0.8; o.lid = k1(f, [[237, 0.5], [262, 0.5], [270, 1], [274, 1], [278, 0.8]]); o.tilt = 0.09 * Math.sin((f - 237) * 0.13); o.look = [k1(f, [[245, 0], [268, -0.6]]), 0.1]; return o; }
  if (id === 10 || id === 11) { S0(at(MIRROR, -0.62, 0.62, -1.0)); o.s = 0.74; o.lid = Math.max(k1(f, [[355, 0.5], [380, 0.5], [390, 1], [394, 0.6], [395, 0.5], [432, 0.5], [440, 1], [446, 1], [458, 0.45]]), 0); o.look = [k1(f, [[355, 0], [400, 0], [414, 0.8], [440, 0.8], [448, 0]]), 0.05]; return o; }
  if (id === 19 || id === 20 || id === 21) { S0([slothWalk(f), WAY.y, WAY.z]); o.s = 1.2; o.lid = id === 21 ? k1(f, [[746, 0.5], [760, 0.5], [776, 1], [782, 1], [796, 0.5]]) : k1(f, [[662, 0.5], [676, 1], [682, 1], [696, 0.5], [728, 0.5], [738, 1], [746, 1]]); o.look = [id === 21 ? -0.7 : 0, 0.05]; return o; }
  if (id === 22) { S0(at(GATES, -NEAR.x, 0.24, -0.5)); o.s = 1.42; o.crown = 1; o.lid = k1(f, [[797, 0.48], [835, 0.48], [838.5, 1], [840, 1], [843, 0.6]]); return o; }
  return o;
};

// ================================================================ THE HALL: the slabs and the low sun ================================================================
/** how far each giant slab has slid to its side (0 .. 1) */
export const slabAt = (f: number) => (f < 138 || f >= 195 ? 0 : k1(f, [[BEAT.slabs - 3, 0], [BEAT.slabs, 0.02], [BEAT.slabsOpen, 1.02], [BEAT.slabsOpen + 5, 1]]));

// ================================================================ THE WORLD OF GIANT CUBES ================================================================
/** UP: the big sign cube (its centre over the ground, m) */
export const upAt = (f: number): number => (f < 195 || f >= 278 ? -9 : f < 237 ? k1(f, [[195, 0.2], [BEAT.up - 1, 2.52], [BEAT.up + 3, 2.38]]) + 0.03 * Math.sin((f - 203) * 0.16) * smooth((f - 206) / 8) : 2.4 + ring(f, BEAT.cube1, 0.02, 4, 0.9));
/** what is let go: [x, z, size, floor y, landing frame, colour, kind (0 cube, 1 pillow), drop m] */
export const FALL: { x: number; z: number; s: number; y: number; L: number; c: number; kind: 0 | 1; h: number }[] = [
  { x: -0.56, z: -0.75, s: 0.52, y: 0.62, L: BEAT.cube1, c: 0, kind: 0, h: 0.5 }, { x: 0.68, z: -1.5, s: 0.5, y: 0.5, L: BEAT.cube2, c: 1, kind: 0, h: 1.25 }, { x: -0.6, z: -0.75, s: 0.4, y: 1.14, L: BEAT.cube3, c: 2, kind: 0, h: 0.58 }, { x: -0.57, z: -0.72, s: 0.46, y: 1.54, L: BEAT.pillow, c: 3, kind: 1, h: 0.64 },
];
/** a thing at frame f: its height over its landing place (m), its squash */
export const fallAt = (i: number, f: number): { dy: number; sq: number; rot: number } => { const q = FALL[i]; if (f < 237) return { dy: q.h + 0.05 * Math.sin((f - 195) * 0.12 + i * 1.9), sq: 0, rot: 0.1 * Math.sin((f - 195) * 0.09 + i * 2.2) }; const n = 8, dy = q.kind ? dropY(f, q.L, q.h, 14, 0) : dropY(f, q.L, q.h, n, 0.06); return { dy: Math.max(0, dy), sq: ring(f, q.L, q.kind ? -0.3 : -0.12, q.kind ? 5 : 3, q.kind ? 0.6 : 0.9), rot: f < q.L ? 0.1 * Math.sin((f - 195) * 0.09 + i * 2.2) * clamp01((q.L - f) / 6) : 0 }; };
/** BEAN's hat over his head (head radii): it floats, then it falls back on his head */
export const hatAt = (f: number): number => { if (f < 195 || f >= 278) return 0; if (f < 237) return k1(f, [[195, 0], [201, 0], [212, 0.95]]) + 0.06 * Math.sin((f - 212) * 0.17) * smooth((f - 210) / 6); const L = BEAT.hat; return f < L - 11 ? 1.05 : f < L ? 1.05 * (1 - Math.pow((f - L + 11) / 11, 2)) : 0.1 * Math.abs(Math.sin((f - L) * 0.7)) * Math.exp(-(f - L) / 3); };
/** THE TURNTABLE: BEAN's whole turn (rad; 0 = he faces us), always the same way round; it stops with his FACE to us on "face" */
export const spinAt = (f: number): number => { if (f < 278 || f >= 355) return 0; const T0 = 2 * Math.PI, E = BEAT.face + 2; if (f < 318) return T0 * k1f(f, [[278, 0], [286, 0.12], [318, 2.42]]); return f < E ? T0 * (3 - 0.5 * Math.pow(1 - clamp01((f - 318) / (E - 318)), 0.8) * (1 - 0.0) ) : ring(f, E, 0.16, 4, 0.7); };
const k1f = (f: number, K: number[][]) => { if (f < K[1][0]) { const u = (f - K[0][0]) / (K[1][0] - K[0][0]); return K[1][1] * u * u; } const u = clamp01((f - K[1][0]) / (K[2][0] - K[1][0])); return K[1][1] + (K[2][1] - K[1][1]) * u; };
/** the sign FRONT pops up behind him: 0 .. 1 */
export const frontAt = (f: number) => (f >= 278 && f < 355 ? whip(f, BEAT.spin0 + 1, 7, 0, 0.12) + 0.1 * ring(f, BEAT.face, 1, 4, 0.8) : 0);

// ================================================================ THE MIRROR ================================================================
/** the picture as a mirror: on; turn = the two halves change places (0 .. 1, a half turn about the middle), gap = they part (share of the width); fold = the left half closes over the right one like a page (0 .. 1) */
export const foldAt = (f: number): { mode: 0 | 1 | 2; turn: number; gap: number; fold: number } => {
  if (f >= 355 && f < 466) { const tn = (a: number, b: number) => smooth((f - a) / (b - a)), w1 = win(f, BEAT.swap1 - 3, BEAT.swap1End + 2, 3, 3), w2 = win(f, BEAT.swap2 - 2, BEAT.swap2End + 2, 2, 3); return { mode: 1, turn: f < BEAT.swap2 ? tn(BEAT.swap1, BEAT.swap1End) % 1 : tn(BEAT.swap2, BEAT.swap2End) % 1, gap: 0.035 * Math.max(w1, w2), fold: 0 }; }
  if (f >= BEAT.fold && f < 746) return { mode: 2, turn: 0, gap: 0, fold: smooth((f - BEAT.fold) / (BEAT.folded - BEAT.fold)) }; return { mode: 0, turn: 0, gap: 0, fold: 0 };
};
/** the gold confetti fountains 0 .. (frames since they started) */
export const fountAt = (f: number) => (f >= BEAT.fold - 2 && f < 746 ? f - BEAT.fold + 2 : -1);

// ================================================================ THE OFFICE IN HIS BRAIN ================================================================
/** THE QUESTION BLOCKS: how many already lie in the piles (left, right) */
export const QB = 0.22;
export const pileAt = (f: number): number => (f < 518 ? 0 : f < 533 ? 2 : f < 548 ? 4 : 8);
/** the block that arrives on the desk: its height over the desk (m), its squash */
export const blockAt = (f: number): { on: boolean; dx: number; dy: number; sq: number } => { if (f < 466 || f >= 570) return { on: false, dx: 0, dy: 0, sq: 0 }; const L = f < 518 ? BEAT.tile1 : f < 533 ? BEAT.every : f < 548 ? BEAT.single : BEAT.time, m = L - f; /* the first one drops past his shoulder and swings in under the chin: it never crosses the face */ return { on: m < 9, dx: m > 0 ? k1(m, [[0, 0], [1, 0.4], [2, 0.54], [3, 0.54]]) : 0, dy: m > 0 ? k1(m, [[0, 0], [1, 0.16], [2, 0.5], [8, 2.2]]) : dropY(f, L, 2.0, 8, 0.05), sq: ring(f, L, -0.2, 3, 0.9) }; };
/** the drawers of the archive: grid; how far drawer (i, j) stands open (0 .. 1) */
export const DRAW = { nx: 6, ny: 9, w: 0.74, h: 0.5, z: -2.7, y0: 0.55 };
export const drawerAt = (i: number, j: number, f: number): number => { if (f < 466 || f >= 570) return 0; const h = hash2(i * 3.1 + 1, j * 5.7), L = f < 518 ? BEAT.drawers1 : f < 533 ? BEAT.every : f < 548 ? BEAT.single : BEAT.time, n = f < 518 ? 0.4 : f < 533 ? 0.5 : f < 548 ? 0.62 : 0.85, calm = i >= 2 && i <= 3 && j >= 1 && j <= 3; if (h > n || calm) return 0; const o = whip(f, L + 6 * hash2(i, j + 9) * (f < 518 ? 2 : 0.5), 6, 0, 0.25); return (0.35 + 0.65 * hash2(i + 7, j)) * (f < 518 ? o * (1 - smooth((f - 506) / 6)) : o); };
/** the two signs glow while he thinks of them: [left, right] */
export const signAt = (f: number): [number, number] => { const o: [number, number] = [0, 0]; for (const [a, b, k] of [[490, 497, 0], [497, 504, 1], [504, 510, 0], [510, 518, 1], [519, 526, 0], [526, 533, 1], [534, 541, 0], [541, 548, 1], [549, 553, 0], [553, 557, 1], [557, 561, 0], [561, 565, 1], [565, 570, 0]]) if (f >= a - 1 && f < b + 2) o[k] = Math.max(o[k], win(f, a - 1, b + 2, 2, 3)); return o; };

// ================================================================ THE STUDY ================================================================
/** LEFT! everybody leans: + = to the viewer's right (rad) */
export const leanAt = (i: number, f: number): number => { if (f < BEAT.lean - 6 || f >= 662) return 0; const t = BEAT.lean - 4 + (i === 6 ? 1 : 0.7 * hash2(i, 3)); return (i === 6 ? 0.19 : -(0.125 + 0.02 * hash2(i, 4))) * whip(f, t, 8, 0.35, 0.18); };
/** the lamps under everybody: 0 off .. 1 lit */
export const lampAt = (i: number, f: number) => (f < BEAT.lean ? 0 : whip(f, BEAT.lean + (i === 6 ? 4 : 0.5 * i), 4, 0, 0.3));

// ================================================================ THE LAST LAUGH ================================================================
/** BEAN's way into the pudding (local to GATES): p, his turn (rad: PI = his back to us) */
export const runAt = (f: number): { on: boolean; p: V3; back: boolean } => {
  if (f < BEAT.go || f >= BEAT.wall) return { on: false, p: [0, -50, 0], back: false }; const X = NEAR.x, L = BEAT.leap, Sp = BEAT.splash;
  if (f < L) { const u = (f - BEAT.go) / (L - BEAT.go); return { on: true, p: [X - 0.36 * (1 - u), 0.05 * Math.abs(Math.sin((f - BEAT.go) * 1.05)), 1.0 - 0.45 * u], back: true }; }
  if (f < Sp) { const u = (f - L) / (Sp - L), y = 0.05 + 1.2 * u * (1 - u) - 0.34 * u * u; return { on: true, p: [X, y, 0.55 - 1.0 * smooth(u * 1.25)], back: true }; }
  const y = k1(f, [[Sp, -1.4], [BEAT.headUp - 3, -1.5], [BEAT.headUp + 1, -0.42], [BEAT.headUp + 4, -0.54], [BEAT.headUp + 7, -0.51]]); return { on: true, p: [X, y - 0.02 + 0.012 * Math.sin((f - 818) * 0.5) * smooth((f - 824) / 4), -0.45], back: false };
};
/** how hard the pudding wobbles (m at its top): far = the one in the temple, near = the one he falls into; how deep it is pressed down (m) */
export const pudAt = (f: number): { a: number; ph: number; dent: number } => { const hk = hookSide(f), c = clockOf(f); if (hk) return { a: 0.13 + 0.3 * Math.exp(-Math.max(0, c) / 14), ph: c * 0.42, dent: 0 }; const base = { a: 0.13, ph: f * 0.42, dent: 0 }; if (shotAt(f).id !== 22) return base; const d = f - BEAT.splash; return d < 0 ? { a: 0.016, ph: f * 0.42, dent: 0 } : { a: 0.016 + 0.085 * Math.exp(-d / 9), ph: f * 0.7, dent: 0.14 * Math.exp(-d / 5) * Math.cos(d * 0.55) }; };

/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, _f: number): number => 0;
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "jungle" | "office" | "study";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross -1 (both eyes outward) .. 1 (to the nose); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); spin = the whole figure turned about its axis (rad, PI = his back); hat = how high the hat hangs over the head (head radii); pud = the square green pudding hat (its wobble, 0 = none); sym = drawn exactly symmetrical */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; spin: number; hat: number; pud: number; sym: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "jungle", blow: 0, spin: 0, hat: 0, pud: 0, sym: 0, ...o });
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
const beanAct = (f0: number): Pose => {
  const p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p), f = clockOf(f0), id = hookSide(f0) ? 1 : shotAt(f0).id;
  if (id === 1) {                     // LEFT! ... which one is ... that one? that one? THAT one? ... time is up
    const J = BEAT.jump, z = smooth((f + 2) / 3), B = BEAT.buzz, E = [[-9, 0], [BEAT.eyeL - 2, 0], [BEAT.eyeL + 1, -1], [BEAT.eyeR - 2, -1], [BEAT.eyeR + 1, 1], [25, 1], [28, -1], [31, -1], [33, 1], [36, 1], [38, 0], [42, 0], [44, -1], [46, -1], [48, 1], [50, 1], [52, -0.2], [57, 0]], e = T(f, E), e2 = T(f - 1.5, E);
    o.look = [0.95 * e, f < 38 ? -0.1 : 0.03]; o.turn = 0.34 * e2; o.lean = 0.035 * e2; o.tilt = 0.05 * e2; o.eyeK = 0.25 + 0.7 * z; o.pupil = 1 - 0.24 * z; o.brow = 6 + 10 * z; o.worry = 5 * z + 4 * smooth((f - 40) / 4); o.mouth = f < -1 ? "smile" : f < 21 ? "o" : f < B ? "wobble" : "frown"; o.mk = f < 21 ? 0.95 : 0.9;
    o.shrug = 0.035 * z; o.sq += 0.016 * Math.sin(f * 1.3) * win(f, 22, B, 6, 2) + ring(f, B, -0.1, 4, 0.85); const u = 0.05 * win(f, J - 1, J + 12, 2, 6); arms(o, u, u); if (f >= B) { o.look = [0, -0.75 * smooth((f - B) / 2)]; o.pitch = -0.3 * smooth((f - B) / 3); } return o;
  }
  if (id === 3) {                     // BOING
    const F0 = flyAt(f), z = smooth((f - 69) / 2), d = smooth((f - 82) / 4); o.hop = F0; o.sq = T(f, [[69, -0.1], [70, -0.16], [72, 0.12], [75, 0.05], [79, 0], [83, 0.05], [BEAT.down, 0.06]]) + ring(f, BEAT.down, -0.16, 3, 0.9); o.eyeK = 0.9 * z; o.pupil = 0.72; o.brow = 16; o.worry = 6; o.mouth = "o"; o.mk = 1; o.look = [0, T(f, [[69, 0.2], [73, 0.9], [80, 0.9], [84, 0.95], [91, 0]])]; o.lean = 0.05 * Math.sin((f - 69) * 0.33); o.tilt = -0.09 * Math.sin((f - 69) * 0.33); o.shrug = 0.04 * z; const a = 0.06 * win(f, 69, 89, 3, 3); arms(o, a, a); void d; return o;
  }
  if (id === 4) {                     // you had to THINK
    const K = BEAT.think, c = smooth((f - BEAT.cross) / 8), q = f - 92; o.look = [T(f, [[92, -0.6], [97, -0.6], [100, 0.6], [103, 0.6], [106, 0]]), T(f, [[92, -0.6], [103, -0.7], [110, -0.15], [138, -0.05]])]; o.cross = 0.9 * c; o.turn = T(f, [[92, -0.22], [97, -0.22], [102, 0.2], [107, 0]]); o.brow = T(f, [[92, 10], [K, 13], [K + 4, 2], [138, 5]]); o.bL = 9 * c; o.mouth = f < K ? "o" : "wobble"; o.mk = f < K ? 0.5 : 1; o.tilt = 0.07 * Math.sin(q * 0.17) * (0.4 + 0.6 * c); o.lean = 0.02 * Math.sin(q * 0.17 - 0.6); o.eyeK = 0.55 + 0.25 * c; o.pupil = 0.95; o.sq = ring(f, K, 0.05, 4, 0.8) - 0.02 * c; o.cheek = 0.35 * c; o.shrug = 0.02 * c; return o;
  }
  if (id === 5) {                     // NOW ... what is that noise ... oh
    const G = BEAT.slabs, w = smooth((f - G + 1) / 5), z = smooth((f - 168) / 5); o.look = [T(f, [[138, 0], [142, 0], [145, 0.85], [152, 0.9], [158, -0.85], [164, -0.85], [170, 0]]), T(f, [[138, 0.03], [170, 0.03]])]; o.turn = T(f, [[142, 0], [147, 0.5], [153, 0.55], [159, -0.5], [165, -0.5], [171, 0]]); o.brow = 5 + 8 * w; o.bR = 9 * z; o.eyeK = 0.3 * w; o.mouth = f < G ? "flat" : f < 168 ? "o" : "crook"; o.mk = 0.9; o.lidL = 0.36 * z; o.lidR = 0.12 * z; o.tilt = T(f, [[142, 0], [166, 0], [174, -0.1], [184, -0.06], [195, -0.1]]); o.shrug = 0.03 * w * (1 - z); o.sq = 0.012 * Math.sin(f * 1.7) * win(f, G, BEAT.slabsOpen, 3, 2) + ring(f, BEAT.slabsOpen + 1, -0.05, 4, 0.8) + ring(f, 172, 0.035, 4, 0.8); return o;
  }
  if (id === 6) { const z = smooth((f - 199) / 5); o.look = [0, -0.85 * z]; o.pitch = -0.6 * z; o.brow = 4 + 8 * z; o.mouth = f < 201 ? "o" : f < 218 ? "smile" : "grin"; o.mk = 0.9; o.tilt = T(f, [[195, 0], [206, -0.06], [218, 0.06], [230, -0.05], [237, 0]]); o.sq = 0.035 * z; o.shrug = 0.02 * z; o.eyeK = 0.25 * z; o.hat = hatAt(f); o.blush = 1; if (f >= 222 && f < 233) o.happy = 1; return o; }
  if (id === 7) { const L = BEAT.hat, z = smooth((f - 238) / 3), h = smooth((f - L) / 2); o.hat = hatAt(f); o.look = [T(f, [[237, 0], [241, -0.85], [246, -0.8], [249, 0.85], [252, 0.8], [255, -0.7], [259, 0]]), T(f, [[237, -0.8], [241, -0.4], [244, 0.3], [256, 0.2], [259, -0.95], [L, -0.95], [L + 4, 0]])]; o.turn = 0.3 * o.look[0]; o.pitch = -0.4 * (1 - z) - 0.35 * win(f, 256, L + 1, 3, 2); o.eyeK = 0.65 * z * (1 - 0.6 * h); o.pupil = 1 - 0.2 * z; o.brow = 13 - 5 * h; o.mouth = f < L ? "o" : "grin"; o.mk = 0.9; o.sq = ring(f, BEAT.cube1, -0.05, 3, 0.9) + ring(f, BEAT.cube3, -0.04, 3, 0.9) + ring(f, L, -0.14, 3.4, 0.85); o.tilt = -0.05 * o.look[0] + 0.07 * h; if (f > L + 6) o.happy = 1; return o; }
  if (id === 8) { o.spin = spinAt(f); o.mouth = "grin"; o.mk = 0.9; o.brow = 8; o.eyeK = 0.2; o.sq = 0.02 * Math.sin(o.spin * 2); o.lean = 0.02 * Math.sin(o.spin); arms(o, 0.02, 0.015); o.look = [0, 0]; return o; }
  if (id === 9) { const K = BEAT.face + 2; o.spin = spinAt(f); o.mouth = "grin"; o.mk = 1; o.brow = T(f, [[318, 8], [K, 16], [K + 8, 9]]); o.eyeK = T(f, [[318, 0.3], [K - 2, 0.3], [K + 1, 1], [K + 10, 0.45]]); o.blush = 1.2; o.sq = ring(f, K, 0.09, 4, 0.8); o.tilt = T(f, [[K, 0], [K + 8, 0.07], [355, 0.04]]); if (f > K + 9 && f < K + 19) o.happy = 1; return o; }
  if (id === 10) { o.sym = 1; o.cross = T(f, [[355, 0], [360, 0], [WF.left2, -0.95], [WF.left2 + 7, -0.95], [WF.right, 0.9], [WF.right + 9, 0.9], [392, 0]]); o.brow = T(f, [[355, 4], [363, 13], [372, 12], [377, 3], [388, 10]]); o.worry = 5; o.mouth = f < 376 ? "o" : "wobble"; o.mk = 0.7; o.eyeK = 0.5; o.sq = ring(f, WF.left2, 0.05, 4, 0.8) + ring(f, WF.right, -0.05, 4, 0.8); o.shrug = 0.03 * smooth((f - 385) / 4); return o; }
  if (id === 11) {                    // the halves change places: everything is exactly as before
    o.sym = 1; const A = BEAT.swap1End, B = BEAT.swap2End; o.cross = T(f, [[395, 0], [403, 0], [407, -0.95], [414, -0.95], [417, 0], [A + 2, 0], [A + 4, 0.95], [A + 8, 0.95], [A + 11, 0], [B, 0], [B + 2, -0.7], [466, -0.7]]); o.look = [0, T(f, [[395, 0.03], [399, 0.75], [404, 0.75], [408, 0.03]])]; o.pitch = T(f, [[395, 0], [399, 0.4], [404, 0.4], [408, 0]]); o.brow = T(f, [[395, 4], [407, 12], [417, 8], [A + 3, 15], [446, 9], [B + 2, 14]]); o.mouth = f < 416 ? "smile" : f < A + 1 ? "o" : f < B ? "flat" : "frown"; o.mk = 0.8; o.eyeK = 0.35 + 0.4 * win(f, A, 446, 3, 3); o.worry = f > A ? 6 : 0; o.sq = ring(f, A, -0.09, 4, 0.8) + ring(f, B, -0.09, 4, 0.8); o.shrug = 0.05 * smooth((f - B) / 3); arms(o, 0.035 * smooth((f - B) / 3), 0.03 * smooth((f - B) / 3)); return o;
  }
  if (id === 19) { const S0 = WF.stupid, z = smooth((f - S0 - 2) / 5); o.look = [T(f, [[662, -0.3], [672, 0.2], [S0, 0]]), T(f, [[662, 0.75], [S0 - 3, 0.7], [S0 + 3, 0.02]])]; o.pitch = 0.4 * (1 - z); o.brow = 3 + 9 * z; o.worry = 10 * (1 - z) + 2; o.mouth = f < S0 + 3 ? "frown" : f < 690 ? "o" : "smile"; o.mk = 0.7; o.sq = -0.04 * (1 - z) + ring(f, S0 + 3, 0.06, 4, 0.8); o.tilt = T(f, [[662, -0.09], [S0, -0.07], [S0 + 7, 0.05], [701, 0.03]]); o.lean = -0.02 * (1 - z); o.eyeK = 0.3 * z; o.turn = T(f, [[662, -0.25], [674, 0.12], [S0 + 4, 0]]); return o; }
  if (id === 20) { const K = BEAT.fold, E = BEAT.folded, s = f >= K - 1; o.sym = s ? 1 : 0; o.look = [f < 709 ? 0.6 * win(f, 701, 710, 1, 3) : 0, 0.03]; o.tilt = s ? 0 : T(f, [[701, 0.08], [711, 0]]); o.turn = s ? 0 : T(f, [[701, 0.2], [710, 0]]); o.mouth = "grin"; o.mk = 1; o.brow = 9 + 5 * smooth((f - K) / 3); o.blush = 1.2; o.eyeK = 0.35 + 0.5 * win(f, K - 1, E + 8, 3, 5); if (f > 729) o.happy = 1; o.sq = 0.045 * smooth((f - E) / 5) + 0.012 * Math.sin((f - 701) * 0.4); o.shrug = 0.03; arms(o, 0.03, 0.02); return o; }
  if (id === 21) {                    // happened to you? ... and now: proud as a king, off he goes
    const W0 = BEAT.windup, w = smooth((f - W0) / 4); o.mouth = f < W0 ? "grin" : "half"; o.mk = 0.95; o.brow = T(f, [[746, 5], [754, 12], [766, 6], [778, 6], [785, 11], [797, 9]]); o.tilt = T(f, [[746, 0], [755, -0.08], [768, 0.05], [780, 0.05], [787, -0.06], [797, 0.05]]); o.sq = 0.012 * cycSin(f, 1) + ring(f, 756, 0.035, 4, 0.8) + ring(f, 783, 0.03, 4, 0.8) + 0.05 * w; o.eyeK = 0.15; o.lidL = o.lidR = 0.4 * w; o.look = [0.85 * w, 0]; o.turn = 0.42 * w; o.lean = -0.05 * win(f, W0 - 1, 795, 4, 3) + 0.06 * smooth((f - 793) / 4); o.shrug = 0.02 * w; return o;
  }
  if (id === 22) {
    const Sp = BEAT.splash, U = BEAT.headUp; if (f < Sp) { o.spin = Math.PI; o.lean = f < BEAT.leap ? 0.06 * Math.sin((f - BEAT.go) * 1.05) : 0.05; o.sq = f < BEAT.leap ? -0.07 * smooth((f - BEAT.leap + 3) / 3) : 0.09 * (1 - (f - BEAT.leap) / 9); const a = f < BEAT.leap ? 0.01 : 0.07; arms(o, a, a); return o; }
    const z = smooth((f - BEAT.grin) / 3); o.pud = 1; o.mouth = f < BEAT.grin ? "flat" : "grin"; o.mk = 1; o.eyeK = T(f, [[U - 2, 0.6], [BEAT.grin, 0.6], [BEAT.grin + 3, 0.15]]); o.brow = T(f, [[U - 2, 4], [BEAT.grin, 5], [BEAT.grin + 3, 11]]); o.lidL = o.lidR = 0.95 * lidEnv(f, U + 1, 2, 0, 2); if (f > BEAT.grin + 3) o.happy = 1; o.blush = 1.2 * z + 0.6; o.tilt = T(f, [[U, 0], [BEAT.grin + 2, 0.1], [BEAT.grin + 8, -0.06], [835, 0.02]]); o.sq = ring(f, U + 1, -0.08, 4, 0.8); return o;
  }
  return o;
};
/** MINI, the official: every question from the very beginning, every time */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "office" }), id = shotAt(f).id; o.blush = 0.8; const s = signAt(f), e = s[1] - s[0];
  if (id === 12) { const K = BEAT.tile1, z = smooth((f - K) / 2), u = smooth((f - 487) / 4); o.look = [f < K - 7 ? T(f, [[466, 0], [470, 0], [473, 0]]) : f < 487 ? 0 : 0.95 * e, f < K - 6 ? 0.03 : f < K ? -0.9 : T(f, [[K, 0.9], [486, 0.9], [490, -0.75]])]; o.pitch = f < K - 6 ? 0 : f < K ? -0.35 : T(f, [[K, 0.4], [486, 0.4], [490, -0.3]]); o.turn = 0.36 * e * u; o.tilt = 0.07 * e * u; o.lean = 0.02 * e; o.brow = 3 + 8 * z; o.eyeK = 0.4 * z; o.lidL = o.lidR = 0.42 * (1 - smooth((f - K + 6) / 3)); o.mouth = f < K - 6 ? "flat" : f < 488 ? "o" : "purse"; o.mk = 0.8; o.worry = 4 * u; o.sq = ring(f, K, -0.06, 3, 0.9); return o; }
  const L = id === 13 ? BEAT.every : id === 14 ? BEAT.single : BEAT.time, n = id - 13, d = f - L, z = smooth((d - 2) / 3); o.look = [0.95 * e, T(d, [[0, 0.9], [3, 0.8], [6, -0.55]])]; o.turn = (0.36 + 0.06 * n) * e; o.tilt = (0.07 + 0.03 * n) * e; o.lean = (0.02 + 0.015 * n) * e; o.eyeK = 0.55 + 0.22 * n; o.pupil = 1 - 0.12 * (n + 1); o.brow = 9 + 3 * n; o.worry = 5 + 3 * n; o.mouth = d < 4 ? "o" : n === 0 ? "flat" : n === 1 ? "wobble" : "wobble"; o.mk = 0.9; o.shrug = 0.02 + 0.015 * n; o.sq = 0.014 * Math.sin(d * 1.4) * (n + 1) * z; o.blush = 0.8 + 0.3 * n;
  if (id === 15 && f > 556) { o.cross = 0.9 * smooth((f - 557) / 4); o.look = [0, 0]; o.turn = 0.1 * Math.sin((f - 557) * 0.5); o.tilt = 0.12 * Math.sin((f - 557) * 0.5); o.lidL = 0.3; o.cheek = 0.5; }
  return o;
};
/** THE SEVEN: serious, wide awake, LEFT! ... and one of them */
const passAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const n = PASS.indexOf(w), h = (q: number) => hash2(n + 3, q), o = P0(p, { costume: "study" }), id = shotAt(f).id, B = BEAT.board, L = leanAt(n, f);
  o.lean = L; o.bend = 0.35 * L; o.tilt = 0.7 * L; o.brow = 4; o.mouth = "flat"; o.mk = 0.7; o.blush = 0.9;
  if (id === 16) { const z = smooth((f - B - 2 * h(1)) / 4); o.look = [T(f, [[570, 0.4 * (h(2) - 0.5)], [B, 0]]), -0.9 * z]; o.pitch = -0.4 * z; o.eyeK = 0.35 * z; o.brow = 3 + 9 * z; o.mouth = z > 0.5 ? (h(4) > 0.6 ? "smile" : "o") : "smile"; o.mk = 0.6; o.sq = ring(f, B + 1 + 2 * h(1), 0.045, 4, 0.8); o.tilt = 0.05 * Math.sin((f - 570) * 0.12 + n * 2) * (1 - z) + 0.04 * (h(3) - 0.5); return o; }
  if (id === 17) { const z = smooth((f - BEAT.lean + 3) / 4), sd = n === 6 ? 1 : -1; o.look = [0.85 * sd * z, T(f, [[606, -0.8], [610, 0.03]])]; o.turn = 0.32 * sd * z; o.mouth = z > 0.5 ? "grin" : "o"; o.mk = 0.85; o.brow = 8 + 4 * z; o.eyeK = 0.25; o.sq = -0.04 * win(f, BEAT.lean - 6, BEAT.lean, 3, 2); const a = 0.03 * z; arms(o, a, a); return o; }
  const N = BEAT.notice, z = smooth((f - N) / 3), y = smooth((f - 650) / 3); o.look = [T(f, [[635, 0.85], [N - 1, 0.85], [N + 3, -0.95], [648, -0.95], [651, 0]]), 0.03]; o.turn = T(f, [[635, 0.32], [N - 1, 0.32], [N + 4, -0.36], [648, -0.36], [652, 0]]); o.mouth = f < N + 1 ? "grin" : f < 651 ? "o" : "wobble"; o.mk = 0.9; o.eyeK = 0.25 + 0.6 * z * (1 - 0.4 * y); o.pupil = 1 - 0.2 * z; o.brow = 10 + 5 * z; o.worry = 8 * y; o.sq = ring(f, N + 2, 0.05, 4, 0.8) - 0.035 * y; o.shrug = 0.03 * y; o.blush = 0.9 + 0.7 * y; return o;
};
/** ordinary blinks (hook = hook clock) */
const BL: Partial<Record<Who, number[]>> = { bean: [-6, 10, 26, 41, 98, 116, 131, 141, 156, 178, 189, 210, 246, 269, 362, 385, 402, 437, 460, 668, 677, 706, 750, 763, 776], mini: [476, 494, 514, 526, 541, 555], p0: [575, 598, 628], p1: [579, 602, 631], p2: [573, 594, 630], p3: [633], p4: [629], p5: [631], p6: [628, 654] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000; if (who === "sloth") return OFF; const o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : passAct(who, f); if (!o.on) return o;
  const g = clockOf(f), hk = hookSide(f);
  for (const h of HOPS) if (h.w === who && (hk ? h.f < 60 : h.f >= 60)) { const [a, b] = hk ? [C0, HOOK_END] : cutAt(h.f + h.n), q = g >= a && g < b ? hopA(g, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += 0.006 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.215, 0.058], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [748, 797], TELL_WIN: [number, number] = [774, 797];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, 792, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, BEAT.tell, BEAT.labelsOff, 4), bob: f > 783 && f < 806 ? Math.abs(Math.sin(((f - 783) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };
/** the flat labels over the picture: LEFT? and RIGHT? (each on its own side), 1 IN 7 */
export const lrLabel = (f: number): [number, number] => (f < 355 || f >= 396 ? [0, 0] : [labelFrom(f, WF.left2 - 3, WF.left2 + 2, 390, 4), labelFrom(f, WF.right - 3, WF.right + 2, 390, 4)]);
export const sevenAt = (f: number) => (f < 600 || f >= 662 ? 0 : labelFrom(f, WF.seven - 3, WF.seven + 3, 657, 4));

// ---------------- palette ----------------
export const LR_PAL = {
  ink: "#241736", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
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
const X = (x: number, z = 0): V3 => [x, 0, z], CX = (x = 0): V3 => at(CUBES, x, 0, 0), OX = (x = 0): V3 => at(OFFICE, x, 0, 0), SX = (x = 0): V3 => at(STUDY, x, 0, 0), MX: V3 = MIRROR, HX: V3 = HALL, GX = (x: number): V3 => at(GATES, x, 0, 0);
/** THE HOOK camera (the hook clock) */
const HK = (f: number, w: number, fy: number, ease?: CK["ease"]) => FR(f, X(0), w, fy, 40, 0, { cy: 1.5, ease });
const HOOK_K: CK[] = [HK(C0, 1.16, 0.545), HK(18, 1.158, 0.545, "lin"), HK(HOOK_END, 1.11, 0.545, "push")];
const TW = (f: number, w: number, fy: number, ease?: CK["ease"]) => FR(f, X(0), w, fy, 40, 0, { cy: 1.42, ease });
export const CAMS: Record<number, CK[]> = {
  2: [FR(58, [1.46, WAY.y, WAY.z], 1.42, 0.49, 40, 0, { hy: 0.62, cy: 0.75 }), FR(69, [1.455, WAY.y, WAY.z], 1.3, 0.49, 40, 0, { hy: 0.62, cy: 0.74, ease: "push" })],
  3: [TW(69, 1.57, 0.595), TW(74, 1.57, 0.785), TW(83, 1.57, 0.785, "lin"), TW(87, 1.56, 0.545), TW(92, 1.55, 0.54, "push")],
  4: [FR(92, X(0), 1.0, 0.475, 40, 0, { cy: 1.45 }), FR(138, X(0), 0.93, 0.475, 40, 0, { cy: 1.45, ease: "push" })],
  5: [FR(138, HX, 1.5, 0.285, 40, 0, { cy: 1.15 }), FR(195, HX, 1.57, 0.285, 40, 0, { cy: 1.15, ease: "push" })],
  6: [FR(195, CX(), 1.56, 0.545, 42, -4, { cy: 1.36 }), FR(237, CX(), 1.5, 0.545, 42, -2, { cy: 1.36, ease: "push" })],
  7: [FR(237, CX(), 1.57, 0.555, 42, 3, { cy: 1.36 }), FR(278, CX(), 1.52, 0.555, 42, 1, { cy: 1.36, ease: "push" })],
  8: [FR(278, CX(), 1.56, 0.515, 40, 0, { cy: 1.5 }), FR(318, CX(), 1.36, 0.51, 40, 0, { cy: 1.5, ease: "push" })],
  9: [FR(318, CX(), 1.15, 0.48, 40, 0, { cy: 1.5 }), FR(355, CX(), 1.1, 0.48, 40, 0, { cy: 1.5, ease: "push" })],
  10: [FR(355, MX, 1.56, 0.515, 40, 0, { cy: 1.45 }), FR(395, MX, 1.48, 0.515, 40, 0, { cy: 1.45, ease: "push" })],
  11: [FR(395, MX, 1.32, 0.49, 40, 0, { cy: 1.45 }), FR(466, MX, 1.2, 0.485, 40, 0, { cy: 1.45, ease: "push" })],
  12: [FR(466, OX(), 1.57, 0.5, 40, -3, { cy: 1.5 }), FR(518, OX(), 1.48, 0.5, 40, 0, { cy: 1.5, ease: "push" })],
  13: [FR(518, OX(), 1.52, 0.5, 40, 0, { cy: 1.5 }), FR(533, OX(), 1.49, 0.5, 40, 0, { cy: 1.5, ease: "push" })],
  14: [FR(533, OX(), 1.45, 0.5, 40, 0, { cy: 1.5 }), FR(548, OX(), 1.42, 0.5, 40, 0, { cy: 1.5, ease: "push" })],
  15: [FR(548, OX(), 1.38, 0.49, 40, 0, { cy: 1.5 }), FR(570, OX(), 1.33, 0.49, 40, 0, { cy: 1.5, ease: "push" })],
  16: [FR(570, SX(rowX(1)), 1.86, 0.55, 40, 0, { cy: 1.42 }), FR(606, SX(rowX(1)), 1.78, 0.55, 40, 0, { cy: 1.42, ease: "push" })],
  17: [FR(606, SX(0), 3.76, 0.565, 34, 0, { cy: 1.6 }), FR(635, SX(0), 3.66, 0.565, 34, 0, { cy: 1.6, ease: "push" })],
  18: [FR(635, SX(rowX(6) + 0.36), 1.56, 0.585, 40, 0, { cy: 1.42 }), FR(662, SX(rowX(6) + 0.33), 1.48, 0.585, 40, 0, { cy: 1.42, ease: "push" })],
  19: [TW(662, 1.57, 0.585), TW(701, 1.48, 0.58, "push")],
  20: [TW(701, 1.57, 0.6), TW(746, 1.5, 0.595, "push")],
  21: [TW(746, 1.57, 0.585), TW(797, 1.5, 0.585, "push")],
  22: [FR(797, GX(NEAR.x), 1.6, 0.5, 40, 0, { cy: 1.3 }), FR(808, GX(NEAR.x), 1.6, 0.5, 40, 0, { cy: 1.3, ease: "push" }), FR(BEAT.whip, GX(NEAR.x), 1.56, 0.505, 40, 0, { cy: 1.3, ease: "push" }), FR(BEAT.whipEnd, GX(-NEAR.x), 1.58, 0.51, 40, 0, { cy: 1.3, ease: "in" }), FR(843, GX(-NEAR.x), 1.54, 0.515, 40, 0, { cy: 1.3, ease: "push" })],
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
export const camPlain = (id: number, f: number): Cam => (hookSide(f) ? camKey(HOOK_K, clockOf(f)) : camKey(CAMS[id], f));
export const camAt = (id: number, f0: number): Cam => {
  let c = camPlain(id, f0); const hk = hookSide(f0), f = clockOf(f0), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(hk ? 1 : id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (!hk && id === 5) s += 0.0016 * Math.sin(f * 2.1) * win(f, BEAT.slabs, BEAT.slabsOpen, 2, 2); if (hk && f < -1) s += 0.0022 * Math.sin(f * 2.3) * win(f, C0 - 1, 0, 1, 2);   // (stone rumbles)
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = SHOTS[id - 1], o: V3 = { temple: [0, 0, 0], cubes: CUBES, mirror: MIRROR, office: OFFICE, study: STUDY, hall: HALL, gates: GATES }[s.place] as V3;
  if (id === 2) return { cInf: 0.0008, focus: [1.46, 0, WAY.z] }; if (id === 22) return { cInf: 0.0002, focus: at(o, 0, 1, -0.3) };
  return { cInf: hookSide(f) ? 0.0003 : id === 4 ? 0.0014 : s.place === "temple" ? 0.0003 : id === 17 ? 0.0001 : id === 5 ? 0.0003 : 0.0006, focus: at(o, 0, HEAD_Y, 0) };
};
