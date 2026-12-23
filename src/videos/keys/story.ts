// "Keys" (SAY THIS WHEN YOU LOSE YOUR KEYS). Say the name of the thing out loud: the word wakes up its picture in your brain, and your eyes know what to look for.
// Bean Stories short, timed to words.ts. TOTAL 828 frames (27.6 s); the mix is exactly MIX_SAMPLES = 1324800 samples at 48 kHz.
//
// THE PICTURE IDEA: BEAN shakes a mountain of useless things out of his coat; his keys dangle on HIS OWN HAT the whole film (keysAt: "hat"), and nobody mentions it. A tiny flat-faced RED PANDA sees them at once.
//   LAST LAUGH: he is so proud of the keys ... and the panda just leans on the door: it was never locked.
// ONE TABLE: SHOTS / viewsAt (what is on screen), PILE + thingsAt (everything that falls out), keysAt, wordAt + ECHOES, pandaAct, doorAt, HOPS, EVENTS, poseAt. Picture and sound both read it:
//   `node out/keys/cues.mjs [out.json]` prints it.
// PLACES (metres; the lens looks along - z): P (0, 0, 0) = the snowy porch, S (200, 0, 0) = the study, B (400, 0, 0) = the picture library in his head. People stand at z = 0 BEHIND a long low wall / desk (z .34 .. 1.02).
// SAFETY + gates: projects/keys-short/KEYS_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 828;
export const MIX_SAMPLES = 1324800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["SAY THIS", "WHEN YOU LOSE", "*YOUR KEYS*"];
export const HOOK_OUT = 77, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.285, HOOK_SIZE = 104, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [20, 52];
export const CAP_OFF: [number, number] = [0, 83];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, TOTAL + 1, 0.8]];
/** THE LOOP grid: 828 frames = 64 beats = 16 bars of 4/4 at 139.13 BPM; beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (20700, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  panda: 50, plop: 62, flat: 66, blink0: 74, okay: WF.okay, breath: 113, shout: WF.keys2, loud: WF.loud, sounds: WF.sounds, but: 192, nod: WF.work,
  weird: 236, sky: 240, study: WF.in, glide: 329, name0: 387, name: WF.name, spot: WF.loud2, faster: 444, full: WF.faster,
  brain: WF.the3, wake: WF.wakes, picture: WF.picture2, eyes: 566, keyEyes: WF.eyes + 2, look: WF.look, up: 614, so: WF.so2, drop: WF.crazy2, see: 650, joy: 666, smart: WF.smart, hatLand: 694,
  end: WF.has, bubble: WF.happened, tell: WF.tell, labelsOff: 768, laugh: 774, hop1: 778, hop2: 787, lean: 789, creak: 793, open: 798, lens: 804, blink1: 809, loopCut: 816, endF: TOTAL,
} as const;

export type Look = "blue" | "aurora" | "joy" | "study" | "brain";
export type Place = "porch" | "study" | "brain";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 83, look: "blue", place: "porch", light: "golden" },        // THE HOOK (0 - 50 BEAN shakes, 50 - 83 the red panda's flat look)
  { id: 2, a: 83, b: 236, look: "blue", place: "porch", light: "golden" },      // DO THIS -> KEYS! -> the neighbours -> it can WORK
  { id: 3, a: 236, b: 282, look: "blue", place: "porch", light: "golden" },     // THE WEIRD PART: the northern lights unfold
  { id: 4, a: 282, b: 485, look: "study", place: "study", light: "golden" },    // THE STUDY
  { id: 5, a: 485, b: 566, look: "brain", place: "brain", light: "golden" },    // THE BRAIN: the word wakes the picture
  { id: 6, a: 566, b: 698, look: "aurora", place: "porch", light: "golden" },   // EYES -> LOOK -> there they are -> SMART!
  { id: 7, a: 698, b: TOTAL, look: "joy", place: "porch", light: "golden" },    // HAPPENED TO YOU? -> the last laugh -> THE LOOP (hook run-up from 816: hookSide)
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1]. Causes: the northern lights; the found keys light the whole village */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[3, "blue", "aurora", 241, 262], [6, "aurora", "joy", 672, 680]];
/** every hard change of picture */
export const CUTS = [50, 83, 117, 157, 192, 236, 282, 329, 365, 444, 485, 522, 566, 596, 621, 666, 698, 774, 816];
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
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
/** the hook runs on loop-wrapped frames (-13 .. 78) */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
/** the hard cuts around f */
export const cutAt = (f: number, _id?: number): [number, number] => { let a = 0, b: number = TOTAL; for (const c of CUTS) { if (c <= f) a = c; else { b = c; break; } } return [a, b]; };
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
export const PORCH: V3 = [0, 0, 0], STUDY: V3 = [200, 0, 0], BRAIN: V3 = [400, 0, 0];
/** THE LOW PORCH WALL (thick snow on top) and the two desks: x from, x to, z back, z front, top */
export const TABLE = { x0: -4.2, x1: 2.6, z0: 0.34, z1: 1.02, top: 0.72 };
export const DESK = { x0: -1.6, x1: 1.6, z0: 0.34, z1: 1.04, top: 0.72 };
/** THE CABIN: the plane of its front wall, its left end, the door (hinge on its left, opens inward) with the flat square lock plate */
export const CABIN = { z: -1.6, x0: -0.14, eave: 2.42 };
export const DOOR = { x0: 0.12, x1: 1.06, h: 1.98, lock: [0.95, 1.1] as [number, number] };
/** the RED PANDA's two seats: on the end of the snowy wall, and (the last laugh) on the snowy crate right beside the door */
export const PANDA_W: V3 = [0.87, 0.75, 0.5], PANDA_D: V3 = [1.27, 0.66, -1.24];
/** THE BOARD of the study and the DUCK's place on it; where she lands: on the desk before ADA */
export const BOARD = { z: -1.5, x0: -2.3, x1: 2.3, y0: 0.55, y1: 4.35 };
export const DUCK_B: V3 = [200.36, 2.12, -1.44], DUCK_D: V3 = [200.0, 0.735, 0.88];
/** THE PICTURES in his head: [x, y] of every square frame (z = GAL_Z); KEYPIC = the big one in the middle */
export const GAL_Z = -1.35, KEYPIC: V3 = [400, 2.2, -1.28];
export const GAL: [number, number, string][] = [
  [-1.24, 2.72, "cup"], [-0.66, 2.94, "sock"], [0.66, 2.94, "shoe"], [1.24, 2.72, "book"], [-1.3, 2.1, "clock"], [-0.72, 2.34, "duck"], [0.72, 2.34, "teapot"], [1.3, 2.1, "ball"], [-0.74, 1.74, "camera"], [0.74, 1.74, "fish"], [-1.32, 1.48, "gift"], [1.32, 1.48, "cap"], [0, 2.98, "house"],
];

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "pal" | "ada" | "mini";
export type Who = Folk | "panda";
export const FOLKS: Folk[] = ["bean", "pal", "ada", "mini"], ALL: Who[] = [...FOLKS, "panda"];
export const SIZE: Record<Who, number> = { bean: 1, pal: 1, ada: 1, mini: 1, panda: 1 };
export const inShot = (id: number): Who[] => (SHOTS[id - 1].place === "porch" ? ["bean", "panda"] : id === 4 ? ["ada", "pal"] : ["mini"]);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f0: number): V3 | undefined => {
  const f = hookSide(f0) ? clockOf(f0) : f0, porch = f < 282 || f >= 566;
  if (w === "bean") return porch && !(f >= 50 && f < 83) ? PORCH : undefined;
  if (w === "panda") return (f >= 50 && f < 83) || (f >= 117 && f < 157) || (f >= 192 && f < 236) || (f >= 666 && f < 774) ? PANDA_W : f >= 774 ? PANDA_D : undefined;
  if (w === "ada" || w === "pal") return f >= 282 && f < 485 ? at(STUDY, w === "ada" ? -0.4 : 0.4, 0, 0) : undefined;
  return f >= 485 && f < 566 ? BRAIN : undefined;
};
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.shout, h: 0.06, n: 8, an: 4, sq: 0.15 }, { w: "panda", f: BEAT.shout + 1, h: 0.05, n: 6, an: 0, sq: 0.1 },
  { w: "ada", f: BEAT.name, h: 0.05, n: 7, an: 4, sq: 0.12 }, { w: "ada", f: BEAT.full, h: 0.1, n: 9, an: 4, sq: 0.14 }, { w: "ada", f: BEAT.full + 13, h: 0.05, n: 8, an: 3, sq: 0.1 },
  { w: "mini", f: BEAT.picture, h: 0.07, n: 9, an: 4, sq: 0.13 }, { w: "mini", f: BEAT.brain + 58, h: 0.04, n: 7, an: 3, sq: 0.09 },
  { w: "bean", f: BEAT.smart, h: 0.17, n: 13, an: 6, sq: 0.12 }, { w: "panda", f: 676, h: 0.1, n: 9, an: 3, sq: 0.14 }, { w: "panda", f: 689, h: 0.04, n: 7, an: 2, sq: 0.1 },
  { w: "bean", f: 709, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "panda", f: 739, h: 0.045, n: 7, an: 3, sq: 0.12 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a thud in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0.35, id: "plop", in: [1] }, { f: 13, kick: 0.4, id: "plop", in: [1] }, { f: 26, kick: 0.4, id: "plop", in: [1] }, { f: 39, kick: 0.45, id: "plop", in: [1] }, { f: BEAT.plop, kick: 0.45, id: "plop", in: [1] },
  { f: 95, kick: 0.3, id: "do", in: [2] }, { f: BEAT.shout, kick: 1.6, id: "KEYS", in: [2] }, { f: BEAT.loud, kick: 0.6, id: "loud", in: [2] }, { f: BEAT.nod, kick: 0.45, id: "work", in: [2] },
  { f: BEAT.name, kick: 0.7, id: "name", in: [4] }, { f: BEAT.spot, kick: 0.4, id: "spot", in: [4] }, { f: BEAT.full, kick: 1.1, id: "faster", in: [4] },
  { f: 490, kick: 0.35, id: "boing", in: [5] }, { f: 498, kick: 0.35, id: "boing", in: [5] }, { f: BEAT.wake, kick: 0.6, id: "wake", in: [5] }, { f: BEAT.picture, kick: 1.0, id: "picture", in: [5] },
  { f: BEAT.keyEyes, kick: 0.4, id: "eyes", in: [6] }, { f: BEAT.drop + 3, kick: 0.5, id: "drop", in: [6] }, { f: BEAT.smart, kick: 1.6, id: "smart", in: [6] }, { f: BEAT.hatLand, kick: 0.4, id: "hatland", in: [6] },
  { f: BEAT.bubble, kick: 0.3, id: "happened", in: [7] }, { f: BEAT.creak, kick: 0.25, id: "creak", in: [7] },
];

// ================================================================ THE USELESS THINGS ================================================================
/** the kinds of cast_ke_things.ts (drawThing) */
export type Kind = "cup" | "sock" | "shoe" | "book" | "clock" | "duck" | "car" | "cap" | "house" | "star" | "fish" | "apple" | "gift" | "camera" | "ball" | "teapot" | "boat" | "letter" | "cake" | "radio" | "butterfly" | "flower" | "plane" | "train" | "robot" | "cheese" | "bag" | "tv" | "dice" | "crown" | "cushion" | "keys";
export type Thing = { key: string; k: Kind; p: V3; s: number; rot: number; sq: number; col: number; lit: number };
/** THE PILE on the snowy wall [kind, x, base y, z, size, rot, colour, landing frame (< 0 = it lies there already)]. One more thing plops out of his coat on every beat */
export const PILE: [Kind, number, number, number, number, number, number, number][] = [
  ["clock", -0.4, 0.74, 0.47, 0.27, -0.1, 0, -99], ["radio", 0.34, 0.74, 0.47, 0.28, 0.08, 0, -99], ["tv", -0.02, 0.73, 0.5, 0.27, 0.04, 1, -99],
  ["cup", -0.33, 0.73, 0.74, 0.2, -0.12, 0, -99], ["camera", -0.1, 0.735, 0.78, 0.2, 0.06, 0, -99], ["book", 0.15, 0.73, 0.76, 0.21, -0.06, 0, -99],
  ["shoe", 0.38, 0.73, 0.75, 0.22, 0.05, 0, 0], ["teapot", -0.41, 0.97, 0.47, 0.2, 0.12, 2, 13], ["duck", 0.42, 0.965, 0.47, 0.2, -0.1, 0, 26], ["cap", 0.4, 0.85, 0.72, 0.2, 0.1, 3, 39], ["fish", 0.51, 0.745, 0.89, 0.2, 0.15, 0, BEAT.plop],
];
/** the frames in which something lands on the pile */
export const PLOPS = PILE.map((q) => q[7]).filter((f) => f >= 0);
/** the search beam [frame, pile index]: cup, camera, book, shoe ... no ... up */
export const SWEEP: [number, number][] = [[597, 3], [602, 4], [606, 5], [610, 6]];
/** his look as a soft warm lamp (world), k = its strength */
export const lampAt = (f: number): { p: V3; k: number } => {
  if (f < BEAT.look || f >= BEAT.so) return { p: [0, -9, 0], k: 0 };
  const q = (i: number) => PILE[SWEEP[i][1]], K = [[594, -0.75, 0.9, 0.8], ...SWEEP.map(([g], i) => [g, q(i)[1], q(i)[2] + 0.1, q(i)[3] + 0.06]), [BEAT.up, 0.42, 0.95, 0.5], [619, 0.3, 1.6, 0.1]], v = keys(f, K); return { p: [v[0], v[1], v[2]], k: smooth((f - 595) / 2) * (1 - smooth((f - 616) / 4)) };
};
const N_AIR = 13;
export const thingsAt = (id: number, f0: number): Thing[] => {
  if (SHOTS[id - 1].place !== "porch") return []; const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, out: Thing[] = [];
  PILE.forEach(([k, x, y, z, s, r, col, L], i) => {
    const u = (f - (L - N_AIR)) / N_AIR; if (u <= 0 || (!hk && f >= 698 && x > 0.25)) return; let p: V3 = [x, y, z], rot = r, sq = 0, lit = 0;
    if (u < 1) {      // out of his coat BEHIND a shoulder, up in a wide arc round him, down on the pile
      const sd = x < -0.2 ? -1 : 1, ax = i === 10 ? 0.62 : 0.6, w = Math.sin(Math.PI * Math.min(1, u * 1.08)); p = [sd * 0.12 * (1 - u) + (x - sd * 0) * smooth((u - 0.7) / 0.3) + sd * (ax - 0.12 * 0) * w * (1 - 0.55 * smooth((u - 0.6) / 0.4)) * (1 - smooth((u - 0.8) / 0.2)), 1.02 + (y - 1.02) * u * u + 4 * 0.42 * u * (1 - u), -0.12 + (z + 0.12) * smooth((u - 0.35) / 0.5)];
      rot = r - sd * 2.2 * (1 - u); sq = 0.06; if (i === 10) p = [0.1 + (x - 0.1) * smooth(u * 1.1), 1.5 + (y - 1.5) * u * u + 0.5 * u * (1 - u), z - 0.3 * (1 - u)];
    } else if (L >= 0) sq = ring(f, L, -0.24, 3, 0.95);
    if (hk || f < 83) for (const q of PLOPS) if (q !== L && f >= q && f < q + 9) { const d = f - q; p = [p[0], p[1] + 0.02 * Math.abs(Math.sin(d * 0.75)) * Math.exp(-d / 3.5) * (1 + 0.6 * hash2(i, 3)), p[2]]; rot += 0.05 * Math.sin(d * 0.9 + i) * Math.exp(-d / 3.5); }
    if (!hk && f >= BEAT.shout && f < BEAT.shout + 14) { const d = f - BEAT.shout; p = [p[0], p[1] + 0.05 * Math.abs(Math.sin(d * 0.55 + 0.2 * i)) * Math.exp(-d / 5), p[2]]; rot += 0.1 * Math.sin(d * 0.8 + i) * Math.exp(-d / 5); }
    if (!hk && f >= BEAT.look && f < BEAT.so) { const w = SWEEP.findIndex(([, j]) => j === i); if (w >= 0) { const g = SWEEP[w][0]; lit = win(f, g - 3, g + 6, 2, 3); sq += ring(f, g, 0.13, 2.4, 1); rot += 0.12 * Math.sin((f - g) * 1.3) * win(f, g, g + 7, 2, 3); } }
    out.push({ key: `t${i}`, k, p, s, rot, sq, col, lit });
  });
  return out;
};

// ================================================================ THE KEYS (one flat gold key + a square red tag) ================================================================
/** hat: they hang on the snowflake patch of BEAN's own hat (drawn with his head: strap 0 = the short loop .. 1 = the loop has slipped, they dangle beside his nose); free: an actor of their own (world, s = length m) */
export type KeyS = { mode: "hat" | "free" | "none"; strap: number; p: V3; s: number; rot: number; sq: number; glow: number };
const jump = (f: number, f0: number, f1: number, A: V3, B: V3, h: number): V3 => { const u = clamp01((f - f0) / (f1 - f0)), q = mix(A, B, u); q[1] += 4 * h * u * (1 - u); return q; };
/** where they lie on the snow between the two (698 - 774), and the hops along the wall towards the lock */
export const KEY_LIE: V3 = [0.55, 0.8, 0.6];
const LIE = -1.12;
export const keysAt = (f0: number): KeyS => {
  const o = (q: Partial<KeyS>): KeyS => ({ mode: "free", strap: 0, p: [0, 0, 0], s: 0.3, rot: LIE, sq: 0, glow: 0, ...q }), f = hookSide(f0) ? clockOf(f0) : f0;
  if (hookSide(f0) || f < 282) return o({ mode: "hat" }); if (f < 566) return o({ mode: "none" });
  if (f < BEAT.smart) return o({ mode: "hat", strap: f < 621 ? 0 : whip(f, BEAT.drop - 1, 7, 0.02, 0.22), glow: smooth((f - BEAT.drop) / 6) });
  if (f < BEAT.end) {               // up they jump, as big as the sky, a wobble, and down on the flat top of his hat
    const A: V3 = [0.46, 1.3, 0.12], T0: V3 = [0.56, 2.08, 0.16], B: V3 = [0.02, 1.71, 0.12]; if (f < 684) { const u = clamp01((f - 673) / 8), e = 1 - (1 - u) * (1 - u); return o({ p: mix(A, T0, e), s: 0.3 + 0.5 * whip(f, 672, 7, 0, 0.18), rot: -0.75 + 0.3 * Math.sin((f - 673) * 0.42) * Math.exp(-(f - 673) / 9), sq: 0.08 * (1 - u), glow: 1 }); }
    const u = clamp01((f - 684) / (BEAT.hatLand - 684)); return o({ p: jump(f, 684, BEAT.hatLand, T0, B, 0.06), s: 0.8 - 0.48 * smooth(u), rot: -0.75 + (LIE + 0.75) * smooth(u), sq: f < BEAT.hatLand ? 0.05 : ring(f, BEAT.hatLand, -0.22, 2.6, 0.95), glow: 1 });
  }
  if (f < 708) { const u = clamp01((f - 698) / 10); return o({ p: [0.14 + (KEY_LIE[0] - 0.14) * (1 - (1 - u) * (1 - u)), jump(f, 698, 708, [0.14, 1.7, 0.4], KEY_LIE, 0.24)[1], 0.4 + (KEY_LIE[2] - 0.4) * u], s: 0.32, glow: 0.9, sq: 0.06 * (1 - u), rot: LIE + 0.5 * Math.sin(u * Math.PI) }); } // they slide off the hat and down beside him
  if (f < BEAT.laugh) return o({ p: at(KEY_LIE, 0, 0.012 * Math.abs(cycSin(f, 0.5)), 0), s: 0.32, glow: 0.8, sq: ring(f, 709, -0.12, 3, 0.9) + ring(f, 739, -0.12, 3, 0.9) + 0.015 * cycSin(f, 1), rot: LIE + 0.05 * cycSin(f, 0.5) });
  // the last laugh: hop ... hop ... (that was the door) ... and they fall flat
  const K0: V3 = [0.57, 0.8, 0.6], K1: V3 = [0.67, 0.8, 0.56], K2: V3 = [0.75, 0.8, 0.52], a = BEAT.hop1, b = BEAT.hop2, L1 = a + 7, L2 = b + 7, sg = smooth((f - BEAT.open - 1) / 5);
  const p = f < a ? K0 : f < L1 ? jump(f, a, L1, K0, K1, 0.13) : f < b ? K1 : f < L2 ? jump(f, b, L2, K1, K2, 0.15) : K2, air = (f > a && f < L1) || (f > b && f < L2);
  return o({ p: [p[0], p[1] - 0.03 * sg, p[2]], s: 0.32, glow: 0.8 - 0.5 * sg, sq: (air ? 0.12 : 0) - 0.16 * win(f, a - 4, a + 0.5, 3, 1) - 0.18 * win(f, b - 4, b + 0.5, 3, 1) + ring(f, L1, -0.16, 2, 1) + ring(f, L2, -0.18, 2.4, 0.95) - 0.06 * sg, rot: LIE + (air ? 0.35 : 0) + 0.12 * win(f, b - 3, b + 1, 2, 1) - 0.3 * sg });
};

// ================================================================ THE WORD ================================================================
/** KEYS as a big gold 3D word: p = its middle (world), s = scale (1 = 1.2 m wide), rot [x, y, z], sq; glow */
export type WordS = { on: boolean; p: V3; s: number; r: V3; sq: number; glow: number };
/** THE ECHOES of the mountains [frame, x, y, z, scale] */
export const ECHOES: [number, number, number, number, number][] = [[131, -1.83, 1.5, -2.2, 0.48], [139, 0.48, 1.6, -1.2, 0.42], [146, -2.29, 2.12, -3.2, 0.5]];
/** the word's bounces from picture to picture [frame, x, y] (library place) */
export const BOUNCE: [number, number, number][] = [[483, -1.9, 2.12], [490, -0.72, 2.24], [498, 0.72, 2.3], [BEAT.wake, 0, 2.42]];
export const wordAt = (f: number): WordS => {
  const off: WordS = { on: false, p: [0, -20, 0], s: 1, r: [0, 0, 0], sq: 0, glow: 0 };
  if (f >= BEAT.shout - 1 && f < 157) {
    const g = f - BEAT.shout, u = clamp01((g + 1) / 6), e = 1 - Math.pow(1 - u, 2.2), out = smooth((f - 149) / 7), p: V3 = [0.42 - 0.01 * e - 0.62 * out, 1.22 + 0.93 * e + 0.12 * out, 0.34 - 0.2 * e - 0.5 * out];
    return { on: out < 0.98, p, s: (0.1 + 0.87 * whip(f, BEAT.shout - 2, 7, 0, 0.14)) * (1 + ring(f, BEAT.loud, 0.09, 4, 0.8)) * (1 - 0.95 * out), r: [0, 0.16 + 0.1 * Math.sin(g * 0.25), 0.03 * Math.sin(g * 0.4) + ring(f, BEAT.loud, 0.04, 4, 0.9)], sq: ring(f, BEAT.shout + 6, -0.1, 3, 0.9), glow: 1 };
  }
  if (f >= BEAT.brain && f < BEAT.picture) {
    let i = 0; while (i < BOUNCE.length - 2 && f >= BOUNCE[i + 1][0]) i++; const [a, x0, y0] = BOUNCE[i], [b, x1, y1] = BOUNCE[i + 1], u = clamp01((f - a) / (b - a)), h = i === 2 ? 0.34 : 0.16, s1 = smooth((f - BEAT.wake - 7) / 9), land = f >= BEAT.wake;
    return { on: s1 < 0.97, p: [400 + x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + 4 * h * u * (1 - u) - 0.2 * s1, GAL_Z + 0.42 - 0.24 * s1], s: 0.62 * (1 - 0.9 * s1), r: [0.1, 0.25 * Math.cos(u * Math.PI) * (land ? 0 : 1), land ? 0 : -0.16 * Math.cos(u * Math.PI) * (i % 2 ? 1 : -1)], sq: (i > 0 ? ring(f, a, -0.24, 2.2, 1) : 0) + (land ? ring(f, BEAT.wake, -0.26, 3, 0.9) : 0.06 * Math.sin(u * Math.PI)), glow: 1 };
  }
  return off;
};
export const echoAt = (i: number, f: number): number => { const F0 = ECHOES[i][0]; return f < F0 || f >= 157 ? 0 : whip(f, F0 - 1, 6, 0, 0.16) * (1 - smooth((f - F0 - 9) / 8)); };

// ================================================================ THE STUDY ================================================================
/** the search bars 0..1 (they fill while they search): ADA's is full on "FASTER", PAL's crawls */
export const barsAt = (f: number): { ada: number; pal: number } => ({ ada: f < 396 ? 0 : f < BEAT.full ? 0.9 * Math.pow((f - 396) / (BEAT.full - 396), 1.15) : 1, pal: f < 396 ? 0 : 0.3 * clamp01((f - 396) / 88) });
/** ADA's speech bubble with the thing's picture 0..1.1 */
export const bubbleKAt = (f: number) => (f < BEAT.name - 5 || f >= 444 ? 0 : whip(f, BEAT.name - 5, 6, 0, 0.12));
/** THE DUCK: hidden in the mess ... named: she glows, grows, hops down to ADA */
export const duckAt = (f: number): { p: V3; s: number; rot: number; sq: number; glow: number } => {
  const g = smooth((f - BEAT.spot + 3) / 5), J0 = 446, J1 = BEAT.full; if (f < J0) return { p: DUCK_B, s: 0.3 + 0.17 * whip(f, BEAT.spot - 3, 8, 0.1, 0.2), rot: -0.16 + 0.12 * Math.sin((f - BEAT.spot) * 0.7) * g * Math.exp(-Math.max(0, f - BEAT.spot) / 9), sq: ring(f, BEAT.spot, 0.12, 3, 0.9) - 0.1 * smooth((f - 442) / 3), glow: g };
  if (f < J1) { const u = (f - J0) / (J1 - J0); const q = jump(f, J0, J1, DUCK_B, DUCK_D, 0.12), sx = smooth(u * 2.4); q[0] = DUCK_B[0] + (DUCK_D[0] - DUCK_B[0]) * sx + 0.07 * Math.sin(Math.PI * u); q[2] = DUCK_B[2] + (DUCK_D[2] - DUCK_B[2]) * smooth(u * 1.7); return { p: q, s: 0.47 - 0.24 * smooth(u * 1.9), rot: -0.16 * (1 - u), sq: 0.08, glow: 1 }; }
  return { p: at(DUCK_D, 0, 0.05 * Math.abs(Math.sin(clamp01((f - BEAT.full - 9) / 8) * Math.PI)), 0), s: 0.23, rot: 0.05 * Math.sin(f * 0.35), sq: ring(f, J1, -0.24, 3, 0.9) + ring(f, BEAT.full + 17, -0.12, 3, 0.9), glow: 0.8 };
};

// ================================================================ THE LIBRARY ================================================================
/** the KEYS picture 0 = asleep + grey .. 1 = awake: colour, face, light */
export const wakeAt = (f: number) => smooth((f - BEAT.picture + 3) / 5);
/** a picture's wobble when the word bounces off it (rad) */
export const galWob = (i: number, f: number) => { const H: Record<number, number> = { 5: 490, 6: 498 }, g = H[i]; return g ? ring(f, g, 0.2 * (i === 5 ? 1 : -1), 5, 0.7) : 0; };

// ---------------- the light + the weather + the village ----------------
/** 0 = blue hour .. 1 = the northern lights stand over the village */
export const auroraAt = (id: number, f: number): number => (hookSide(f) || id <= 2 ? 0 : id === 3 ? smooth((f - BEAT.sky) / 24) : 1);
/** the village is all lit up 0..1 (the found keys) */
export const joyAt = (id: number, f: number): number => (hookSide(f) ? 0 : id === 6 ? smooth((f - BEAT.smart) / 6) : id === 7 ? 1 : 0);
/** THE NEIGHBOURS' windows light up one by one [frame of window i], and eyes peep out */
export const NEIGH_F = [160, 164, 168, 172, 176, 180, 184, 188];
export const neighAt = (i: number, id: number, f: number) => (hookSide(f) || f < NEIGH_F[i % 8] ? 0 : id === 2 && f < 236 ? smooth((f - NEIGH_F[i % 8]) / 2) + ring(f, NEIGH_F[i % 8], 0.3, 3, 0.9) : 1);
export const peepAt = (i: number, f: number) => (f < 157 || f >= 192 ? 0 : whip(f, NEIGH_F[i % 8] + 3, 7, 0, 0.12));
/** snow on the near bushes and the eave: blown off by the shout */
export const capSnow = (f: number) => (hookSide(f) || f < BEAT.shout + 1 ? 1 : 0);
/** the falling snow's clock 0..1 over the loop */
export const snowT = (f: number) => loopF(f) / TOTAL;
/** THE DOOR 0 shut .. 1 wide open: first a crack (creak), then it swings by itself */
export const doorAt = (f: number) => (hookSide(f) || f < BEAT.creak - 1 ? 0 : f < BEAT.open ? 0.1 * whip(f, BEAT.creak - 1, 4, 0, 0.2) : 0.1 + 0.9 * whip(f, BEAT.open - 2, 11, 0, 0.07));
/** confetti / gold chips [age, kind] */
export const confettiAt = (id: number, f: number): [number, number][] => (id === 4 ? [[f - BEAT.full, 0]] : id === 5 ? [[f - BEAT.picture, 1]] : id === 6 ? [[f - BEAT.smart, 2]] : []);

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "bean" | "pal" | "ada" | "mini" | "panda";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (px); eyeK 0..1 (the eyes GROW), pupil (1 = normal), cheek 0..1 (full of air); fly 0..1 the hair stands up; blow 0..1 (the shout blows the panda's fur back); keyEye 0..1 (the pupils become little gold keys); spin 0..1 (dizzy pupils) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; keyEye: number; spin: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "bean", blow: 0, keyEye: 0, spin: 0, ...o });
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
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p);
  if (hk) {                         // he shakes the whole coat out: on every beat a crouch, a big shake, one more thing flies out ... not the keys
    let g = -13; for (const q of [0, 13, 26, 39]) if (f >= q - 9) g = q - 9; const d = f - g, bu = win(d, 1, 12.9, 3, 4), w = Math.sin(f * 0.93), w2 = Math.sin(f * 0.93 - 1.1), sd = [0, 13, 26, 39].indexOf(g + 9) % 2 ? -1 : 1, E = 0.35 + 0.65 * bu;
    o.lean = 0.03 * w * E; o.bend = 0.055 * w2 * E; o.turn = 0.24 * w2 * E + 0.1 * sd * bu; o.tilt = -0.1 * w * E; o.sq = -0.05 * win(d, -1, 4, 2, 2) + 0.045 * win(d, 3, 10, 2, 4) + 0.012 * Math.sin(f * 1.86); o.shrug = 0.03 + 0.012 * w; o.aR = [0.025 + 0.03 * w, 0.03 + 0.05 * w]; o.aL = [0.025 - 0.03 * w, 0.03 - 0.05 * w];
    o.mouth = "wobble"; o.mk = 0.6 + 0.4 * Math.sin(f * 1.9); o.worry = 7 + 2 * w; o.brow = 4; o.eyeK = 0.25 + 0.2 * bu; o.look = [T(f, [[-13, -0.5], [-6, 0.7], [0, 0.75], [6, -0.7], [13, -0.75], [19, 0.7], [27, 0.75], [32, -0.1], [39, -0.1], [44, 0.1], [50, 0.1]]), T(f, [[-13, 0.5], [-6, -0.3], [0, 0.75], [6, -0.3], [13, 0.6], [19, -0.3], [27, 0.6], [32, -0.4], [39, 0.75], [45, 0.1]])]; o.pitch = 0.25 * o.look[1]; o.blush = 1; return o;
  }
  if (f < 117) {                    // "Okay, do THIS": he plants himself, comes close: a secret
    o.turn = T(f, [[83, -0.35], [89, 0.05], [104, 0.05], [112, 0]]); o.look = [T(f, [[83, -0.7], [88, 0]]), 0.02]; o.brow = T(f, [[83, 2], [90, 10], [94, 6], [97, 12], [110, 9], [116, 14]]); o.eyeK = T(f, [[83, 0.1], [96, 0.35], [112, 0.2], [117, 0.5]]); o.mouth = f < 95 ? "half" : f < 111 ? "grin" : "purse"; o.mk = 0.9;
    o.sq = T(f, [[83, -0.045], [89, 0.03], [93, -0.05], [97, 0.035], [106, 0], [112, -0.03], [117, -0.05]]); o.lean = T(f, [[83, -0.035], [90, 0.045], [95, 0.055], [102, -0.02], [112, -0.01], [117, 0]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[83, -0.07], [91, 0.08], [102, -0.05], [113, 0]]); o.shrug = 0.02 * win(f, 86, 104, 4, 6); o.pitch = T(f, [[83, 0], [91, -0.1], [95, 0.35], [99, -0.05]]); return o;
  }
  if (f < 157) {                    // the huge breath ... KEYS! ... and after it: whoa
    const S = BEAT.shout, i = smooth((f - 116) / 4) * (1 - smooth((f - S) / 1.5)), s = smooth((f - S) / 2) * (1 - smooth((f - 150) / 4)), v = Math.sin(f * 1.5) * s;
    o.turn = 0.12 + 0.1 * s; o.cheek = i; o.brow = 6 + 8 * i + 4 * s; o.eyeK = 0.5 * i + 0.15 * s; o.lidL = o.lidR = 0; o.happy = s > 0.5 && f < 137 ? win(f, 124, 138, 1, 2) : 0; o.mouth = f < S ? "purse" : f < 151 ? "o" : "grin"; o.mk = f < S ? 0.6 : f < 151 ? 1.0 : 0.8; o.look = [0.15, -0.35]; o.pitch = -0.3 * i - 0.55 * s; o.shrug = 0.04 * i + 0.02 * s; o.sq = 0.05 * i + 0.055 * s + 0.006 * v; o.lean = -0.05 * i + 0.05 * s + 0.005 * v + ring(f, BEAT.loud, 0.03, 4, 0.8); o.bend = 0.9 * o.lean; o.tilt = -0.04 * i + 0.07 * s; arms(o, 0.02 * i + 0.05 * s, 0.05 * i + 0.07 * s); o.blush = 1; return o;
  }
  if (f < 192) {                    // "sounds crazy": light after light goes on behind him ... he sinks into his scarf
    const k = smooth((f - 158) / 8); o.turn = T(f, [[157, 0], [162, -0.42], [173, -0.42], [178, 0.4], [185, 0.4], [189, 0.02]]); o.look = [T(f, [[157, 0], [161, -0.9], [173, -0.9], [177, 0.9], [185, 0.9], [189, 0]]), T(f, [[157, 0], [185, -0.1], [189, 0.05]])]; o.mouth = f < 164 ? "grin" : "crook"; o.mk = 0.75; o.brow = T(f, [[157, 8], [166, 3], [178, 7], [189, 9]]); o.worry = 7 * k; o.neck = -0.028 * k; o.shrug = 0.045 * k; o.eyeK = 0.35 * k; o.sq = -0.035 * k + ring(f, 164, 0.015, 4, 0.9); o.lean = T(f, [[157, 0.02], [164, -0.03], [174, -0.035], [180, 0.03], [192, 0]]); o.bend = 0.7 * o.lean; o.tilt = T(f, [[157, 0], [164, -0.07], [179, 0.08], [190, 0.03]]); o.blush = 0.7 + 0.5 * k; return o;
  }
  if (f < 236) {                    // "but it can WORK": one slow, very sure nod
    const N = BEAT.nod; o.look = [T(f, [[192, 0.2], [197, 0], [218, 0], [223, 0.0]]), 0]; o.turn = T(f, [[192, 0.15], [198, 0.05], [236, 0.04]]); o.pitch = T(f, [[192, 0], [198, -0.35], [N - 2, -0.45], [N + 3, 0.6], [N + 8, -0.1], [N + 13, 0.35], [N + 18, 0]]); o.sq = T(f, [[192, 0], [N - 3, 0.04], [N + 3, -0.07], [N + 8, 0.015], [N + 13, -0.03], [N + 18, 0]]); o.brow = T(f, [[192, 4], [N - 2, 10], [N + 4, -3], [N + 10, 8], [236, 5]]); o.mouth = f < N ? "half" : "grin"; o.mk = 0.95; o.lidL = o.lidR = 0.35 * win(f, N - 1, N + 16, 3, 5); o.lean = T(f, [[192, 0.02], [N - 2, -0.035], [N + 5, 0.03], [N + 20, 0]]); o.bend = 0.7 * o.lean; o.tilt = T(f, [[192, 0.05], [N, -0.05], [N + 8, 0.06], [236, 0.04]]); o.shrug = 0.02 * win(f, 194, N + 4, 4, 6); return o;
  }
  if (f < 282) {                    // green light runs over the snow: he looks up, and up
    const u = smooth((f - 241) / 8); o.turn = T(f, [[236, 0.1], [242, -0.38], [256, -0.3], [266, 0.32], [282, 0.26]]); o.look = [T(f, [[236, 0], [241, -0.7], [256, -0.6], [265, 0.65], [282, 0.5]]), T(f, [[236, 0], [241, -0.7], [282, -0.95]])]; o.pitch = -0.75 * u; o.eyeK = 0.15 + 0.65 * u; o.brow = 3 + 10 * u; o.mouth = f < 242 ? "half" : "o"; o.mk = 0.45 + 0.2 * u; o.lean = T(f, [[236, 0], [244, 0.04], [256, 0.03], [268, -0.04], [282, -0.03]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[236, 0], [245, 0.08], [256, 0.06], [268, -0.09], [282, -0.07]]); o.shrug = 0.03 * win(f, 243, 270, 4, 10); o.sq = 0.03 * u + ring(f, 243, 0.025, 4, 0.8); return o;
  }
  if (f < 596) {                    // the close-up: a blink ... and his pupils are two little gold keys
    const k = smooth((f - BEAT.keyEyes) / 2) * (1 - smooth((f - 592) / 3)); o.keyEye = k; o.eyeK = 0.45 + 0.6 * k; o.brow = T(f, [[566, 3], [574, 5], [579, 15], [590, 12]]); o.mouth = f < 577 ? "purse" : "o"; o.mk = 0.6; o.look = [0, 0]; o.sq = T(f, [[566, 0], [574, -0.03], [579, 0.035], [588, 0.015]]); o.lean = T(f, [[566, -0.02], [575, 0.02], [596, 0]]); o.tilt = T(f, [[566, 0.05], [575, -0.03], [580, 0.05], [596, 0]]); o.shrug = 0.025 * smooth((f - 577) / 3); return o;
  }
  if (f < 621) {                    // LOOK: his look runs along the things: no ... no ... no ... up?
    const L = lampAt(Math.min(619, Math.max(595, f))).p; o.look = [T(f, [[596, -0.95], [599, -0.9], [603, -0.4], [607, 0.35], [611, 0.95], [BEAT.up, 0.7], [618, 0.3]]), T(f, [[596, 0.9], [611, 0.85], [BEAT.up, 0.1], [618, -0.95]])]; o.turn = 0.4 * o.look[0] + 0.05 * Math.sin(f * 1.25) * win(f, 598, 613, 2, 2); o.pitch = T(f, [[596, 0.55], [611, 0.5], [618, -0.6]]); o.eyeK = 0.45; o.brow = T(f, [[596, 2], [611, 4], [617, 12]]); o.mouth = f < 613 ? "purse" : "o"; o.mk = 0.5; o.lean = 0.05 * o.look[0]; o.bend = 0.7 * o.lean; o.tilt = 0.08 * o.look[0]; void L; return o;
  }
  if (f < 666) {                    // up ... nothing ... BOING: something golden beside his nose
    const D = BEAT.drop, h = smooth((f - 644) / 4), y = smooth((f - 655) / 5); o.look = [T(f, [[621, 0], [628, 0.35], [D, 0.3], [641, 0.35], [645, 1], [655, 1], [660, 0.4]]), T(f, [[621, -1], [D, -0.95], [641, -0.4], [645, 0.25], [655, 0.3], [660, 0.05]])]; o.turn = T(f, [[621, -0.05], [628, 0.12], [D, 0.1], [642, 0.12], [647, 0.36], [656, 0.36], [661, 0.1]]); o.pitch = T(f, [[621, -0.6], [D, -0.55], [645, 0]]); o.eyeK = 0.35 + 0.75 * h * (1 - y) + 0.3 * y; o.brow = T(f, [[621, 7], [D, 8], [646, 15], [656, 13], [661, 9]]); o.mouth = f < 657 ? "o" : "grin"; o.mk = f < 644 ? 0.3 : 0.9; o.lidL = o.lidR = 0.9 * win(f, D, 641, 1.5, 2); o.lean = T(f, [[621, 0], [D, 0.02], [639, -0.035], [647, -0.04], [656, 0.02], [666, 0.01]]); o.bend = 0.7 * o.lean; o.tilt = T(f, [[621, 0.05], [D, -0.04], [640, -0.09], [648, -0.04], [658, 0.06]]); o.sq = ring(f, D + 2, -0.045, 3, 0.9) + 0.03 * h - 0.05 * smooth((f - 660) / 4); o.shrug = 0.03 * h * (1 - y); o.happy = 0; o.blush = 0.7 + 0.5 * y; return o;
  }
  if (f < 698) {                    // FOUND: he explodes with joy
    const N = BEAT.smart, e = smooth((f - N) / 2), d = smooth((f - N - 13) / 4); o.eyeK = 0.4 * (1 - e); o.happy = e * (1 - win(f, 690, 698.9, 2, 1)); o.brow = 6 + 7 * e; o.mouth = "grin"; o.mk = 1; o.blush = 1.1; o.look = [0.1, f < N ? 0 : -0.9]; arms(o, 0.04 * e, 0.07 * e * (1 - 0.6 * d)); o.lean += 0.045 * Math.sin((f - N) * 0.5) * e; o.bend = 0.7 * o.lean; o.tilt = -0.09 * Math.sin((f - N) * 0.5 + 0.4) * e; o.pitch = -0.5 * e; o.sq = -0.02 * (1 - e) + ring(f, BEAT.hatLand, -0.05, 3, 0.9); return o;
  }
  if (f < BEAT.laugh) {             // happened to you?
    o.turn = T(f, [[698, 0.3], [704, 0.3], [708, 0.03], [751, 0.04], [756, 0.28], [774, 0.26]]); o.look = [T(f, [[698, 0.7], [704, 0.6], [707, 0], [750, 0], [754, 0.75]]), T(f, [[698, 0.3], [707, 0.03], [750, 0.03], [755, 0.4]])]; o.mouth = "grin"; o.mk = 0.9; o.brow = T(f, [[698, 6], [708, 12], [720, 5], [736, 5], [741, 11], [754, 6]]); o.lean = T(f, [[698, 0.03], [708, -0.05], [722, 0.03], [734, 0.03], [741, -0.045], [752, 0.02], [774, 0.02]]); o.bend = -0.7 * o.lean; o.tilt = 1.4 * o.lean; o.shrug = 0.025 * win(f, 706, 720, 4, 6) + 0.025 * win(f, 736, 749, 3, 7); o.eyeK = 0.2; o.sq = 0.012 * cycSin(f, 1); return o;
  }
  // THE LAST LAUGH: chest out, to the door ... which opens by itself ... he looks at us
  const a = smooth((f - 775) / 5), sw = smooth((f - BEAT.creak - 1) / 3), us = smooth((f - BEAT.lens) / 4); o.turn = 0.5 * a * (1 - us) + 0.02; o.look = [0.95 * a * (1 - us), T(f, [[774, 0.2], [780, 0.35], [792, 0.3], [796, -0.1], [804, -0.1], [808, 0.02]])]; o.sq = T(f, [[774, 0], [777, -0.03], [782, 0.045], [792, 0.04], [796, 0.0], [801, 0.02], [810, -0.035], [816, -0.03]]); o.neck = 0.014 * win(f, 778, 795, 4, 3); o.pitch = T(f, [[774, 0], [782, -0.35], [792, -0.35], [797, 0], [816, 0.05]]); o.mouth = f < BEAT.creak + 1 ? "grin" : f < BEAT.lens + 1 ? "o" : "flat"; o.mk = f < BEAT.creak + 1 ? 1 : 0.5; o.lidL = o.lidR = 0.28 * win(f, 778, 793, 4, 2) + 0.42 * us; o.eyeK = 0.75 * sw * (1 - us); o.brow = T(f, [[774, 6], [782, 9], [792, 8], [797, 14], [804, 12], [809, 0]]); o.lean = T(f, [[774, 0.0], [782, 0.035], [792, 0.03], [797, -0.04], [804, -0.03], [811, 0]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[774, 0], [782, -0.06], [792, -0.05], [798, 0.05], [809, 0.08]]); o.shrug = 0.03 * sw * (1 - us) - 0.015 * us; o.blush = 0.9 + 0.3 * us; return o;
};
/** THE RED PANDA: nearly nothing moves. Flat lids. She looks at the keys, at the lens, at the keys */
const pandaAct = (f0: number): Pose => {
  const f = hookSide(f0) ? clockOf(f0) : f0, p = placeOf("panda", f0); if (!p) return OFF; const o = P0(p, { costume: "panda", mouth: "flat", mk: 0.5, blush: 0.4 }), fl = 0.5; o.lidL = o.lidR = fl; o.sq = 0.008 * cycSin(f0, 1, 0.3);
  if (f < 83) {                     // up at the hat ... down at the fish that plops beside her ... and very slowly: into the lens
    o.turn = T(f, [[50, -0.5], [58, -0.5], [61, -0.45], [64, -0.3], [68, 0]]); o.look = [T(f, [[50, -0.9], [57, -0.9], [60, -0.75], [64, -0.75], [68, 0]]), T(f, [[50, -0.75], [57, -0.75], [60, 0.75], [64, 0.7], [68, 0.02]])]; const L = T(f, [[50, 0.32], [58, 0.32], [66, 0.42], [69, 0.56]]); o.lidL = L; o.lidR = L; o.brow = T(f, [[50, 3], [62, 5], [69, -2]]); o.tilt = T(f, [[50, -0.06], [62, -0.02], [70, 0.03]]); o.sq += ring(f, BEAT.plop, -0.05, 3, 0.95); return o;
  }
  if (f < 157) {                    // KEYS!: all her fur goes back
    const g = f - BEAT.shout, k = g < 0 ? 0 : smooth(g / 2) * (1 - 0.25 * smooth((g - 10) / 8)) * (1 - smooth((f - 148) / 6)); o.blow = k; o.turn = T(f, [[117, -0.4], [122, -0.4], [126, -0.15], [150, -0.15], [156, 0]]); o.look = [T(f, [[117, -0.9], [150, -0.6], [155, 0]]), -0.1]; o.lidL = o.lidR = g < 0 ? 0.35 : g < 4 ? 0 : k > 0.3 ? 1 : 0.55; o.eyeK = 0.7 * win(g, -0.5, 5, 1, 2); o.brow = g < 0 ? 2 : 8 * k; o.lean = 0.07 * k + 0.008 * Math.sin(f * 1.4) * k; o.tilt = 0.12 * k; o.sq += -0.05 * k; o.mouth = k > 0.3 ? "wobble" : "flat"; return o;
  }
  if (f < 236) {                    // the keys ... us ... the keys ... us
    const u = T(f, [[192, 1], [205, 1], [209, 0], [216, 0], [220, 1], [226, 1], [230, 0]]); o.turn = -0.45 * u; o.look = [-0.95 * u, -0.7 * u + 0.03]; o.lidL = o.lidR = 0.3 + 0.26 * (1 - u); o.brow = 5 * u - 2; o.tilt = -0.05 * u + 0.03; return o;
  }
  if (f < 698) { const e = smooth((f - 675) / 2) * (1 - smooth((f - 692) / 3)); o.turn = -0.35; o.look = [-0.8, -0.8]; o.happy = e; o.lidL = o.lidR = f < 674 ? 0.4 : 0.5 * (1 - e); o.mouth = f < 674 ? "flat" : "smile"; o.mk = 0.8; o.blush = 0.5 + 0.6 * e; o.tilt = 0.08 * Math.sin((f - 676) * 0.5) * e; o.brow = 6 * e; return o; }
  if (f < 774) { o.turn = T(f, [[698, -0.35], [705, -0.35], [710, 0], [755, 0], [760, -0.35]]); o.look = [T(f, [[698, -0.8], [705, -0.8], [709, 0], [754, 0], [759, -0.8]]), T(f, [[698, 0.4], [709, 0.03], [754, 0.03], [759, 0.6]])]; o.lidL = o.lidR = 0.45; o.mouth = f < 736 ? "smile" : "half"; o.mk = 0.6; o.brow = T(f, [[698, 0], [712, 3], [738, 6], [750, 0]]); o.tilt = T(f, [[698, -0.03], [712, 0.05], [738, -0.04], [752, 0.03]]); return o; }
  // the door: one long look at the proud man ... a sigh ... she leans her head on it
  const L = BEAT.lean, k = T(f, [[L - 3, 0], [L - 1, -0.12], [L + 3, 1], [L + 6, 1.05], [L + 11, 0.1], [L + 14, 0]]), us = smooth((f - 802) / 4); o.lean = -0.24 * k; o.tilt = -0.16 * k + 0.03 * us; o.hop = 0; o.turn = T(f, [[774, -0.45], [784, -0.45], [787, -0.3], [800, -0.35], [805, 0]]); o.look = [T(f, [[774, -0.9], [783, -0.9], [787, -0.5], [800, -0.6], [804, 0]]), T(f, [[774, 0.0], [787, 0.1], [804, 0.03]])]; const li = T(f, [[774, 0.45], [782, 0.55], [786, 1], [796, 1], [799, 0.5], [816, 0.52]]); o.lidL = o.lidR = li; o.sq += T(f, [[781, 0], [784, 0.03], [787, -0.03], [792, 0]]); o.mouth = f < 806 ? "flat" : "half"; o.mk = 0.6; return o;
};
/** ADA + PAL search the mess: ADA says the name out loud; PAL searches in silence */
const adaAct = (f: number): Pose => {
  const p = placeOf("ada", f); if (!p) return OFF; const o = P0(p, { costume: "ada" });
  if (f < 387) { o.turn = T(f, [[282, 0.2], [288, 0.2], [293, -0.4], [303, -0.35], [309, 0.35], [320, 0.3], [329, -0.3], [360, 0.35], [372, -0.3], [387, -0.2]]); o.look = [T(f, [[282, 0.3], [288, 0.3], [292, -0.8], [303, -0.6], [308, 0.8], [320, 0.6], [329, -0.7], [360, 0.8], [372, -0.8]]), T(f, [[282, 0], [290, 0], [294, -0.85], [387, -0.8]])]; o.pitch = T(f, [[282, 0], [294, -0.5], [387, -0.45]]); o.brow = 6; o.eyeK = 0.25; o.mouth = "smile"; o.mk = 0.5; o.lean = T(f, [[282, 0.02], [294, -0.04], [309, 0.04], [329, -0.02], [387, 0]]); o.bend = 0.7 * o.lean; o.tilt = 1.5 * o.lean; o.sq = ring(f, 293, 0.02, 4, 0.8); return o; }
  if (f < 444) { const N = BEAT.name, i = win(f, 398, N, 6, 2), s = smooth((f - N) / 2) * (1 - smooth((f - 436) / 4)), g = smooth((f - BEAT.spot) / 4); o.cheek = 0.7 * i; o.sq = 0.045 * i + 0.02 * s; o.brow = 5 + 7 * i + 5 * s; o.eyeK = 0.3 + 0.3 * i + 0.3 * g; o.turn = T(f, [[387, -0.25], [396, 0], [421, 0.02], [427, 0.42]]); o.look = [T(f, [[387, -0.7], [395, 0], [421, 0], [425, 0.85]]), T(f, [[387, -0.8], [395, 0], [421, 0], [425, -0.85]])]; o.pitch = -0.2 * i - 0.4 * g; o.mouth = f < N - 8 ? "smile" : f < N ? "purse" : f < BEAT.spot + 6 ? "o" : "grin"; o.mk = 0.9; o.lean = T(f, [[387, 0], [402, -0.04], [N, 0.03], [420, 0], [428, 0.045], [444, 0.03]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[387, -0.05], [N - 2, -0.04], [N + 4, 0.08], [428, 0.07]]); arms(o, 0.02 * s, 0.03 * s); return o; }
  const N = BEAT.full, e = smooth((f - N) / 2); o.happy = e; o.brow = 8 + 4 * e; o.eyeK = 0.5 * (1 - e); o.mouth = "grin"; o.mk = 1; o.look = [0.3, T(f, [[444, -0.6], [N, 0.7]])]; o.turn = 0.12 * (1 - e); arms(o, 0.04 * e, 0.07 * e); o.lean = 0.045 * Math.sin((f - N) * 0.48) * e; o.bend = 0.7 * o.lean; o.tilt = -0.09 * Math.sin((f - N) * 0.48 + 0.5) * e; o.blush = 1; o.sq = 0; return o;
};
const palAct = (f: number): Pose => {
  const p = placeOf("pal", f); if (!p) return OFF; const o = P0(p, { costume: "pal" });
  if (f < 387) { o.turn = T(f, [[282, -0.2], [287, -0.2], [294, 0.4], [306, 0.35], [313, -0.35], [329, 0.35], [362, -0.35], [374, 0.35], [387, 0.3]]); o.look = [T(f, [[282, -0.3], [287, -0.3], [293, 0.85], [306, 0.6], [312, -0.8], [329, 0.8], [362, -0.8], [374, 0.8]]), T(f, [[282, 0], [288, 0], [294, -0.9], [387, -0.7]])]; o.pitch = T(f, [[282, 0], [294, -0.5], [387, -0.3]]); o.brow = 7; o.eyeK = 0.35; o.mouth = "o"; o.mk = 0.3; o.lean = T(f, [[282, -0.02], [295, 0.04], [313, -0.04], [329, 0.03], [387, 0.02]]); o.bend = 0.7 * o.lean; o.tilt = 1.5 * o.lean; return o; }
  if (f < 444) {                    // left, right, up, down: faster and faster, never a word
    const w = f * 0.3, k = smooth((f - 387) / 10); o.look = [0.9 * Math.sin(w), 0.75 * Math.sin(w * 0.53 + 1)]; o.turn = 0.34 * Math.sin(w - 0.5); o.pitch = 0.3 * Math.sin(w * 0.53 + 0.7); o.brow = 3; o.worry = 7 * k; o.eyeK = 0.5; o.mouth = f < 418 ? "purse" : "wobble"; o.mk = 0.6; o.lean = 0.04 * Math.sin(w - 0.8); o.bend = 0.8 * o.lean; o.tilt = 0.07 * Math.sin(w - 0.8); return o;
  }
  // his eyes spin ... he falls asleep where he stands, tips, jerks up, tips again
  const S = BEAT.full, n = smooth((f - S) / 8), j = win(f, 473, 480, 1.5, 4); o.spin = f < S + 2 ? 1 : 0; o.look = [0.55 * Math.cos(f * 0.75) * (1 - n), 0.55 * Math.sin(f * 0.75) * (1 - n)]; o.eyeK = 0.5 * (1 - n); o.lidL = o.lidR = f < S + 2 ? 0 : Math.max(0, T(f, [[S + 2, 0.4], [S + 8, 1]]) - 0.55 * j); o.brow = 6 - 7 * n + 10 * j; o.worry = 6; o.mouth = f < S ? "wobble" : j > 0.4 ? "o" : "flat"; o.mk = 0.4; o.lean = T(f, [[444, 0], [S, 0.02], [472, 0.1], [475, 0.02], [485, 0.09]]); o.bend = 0.6 * o.lean; o.tilt = T(f, [[444, 0.05], [S, -0.04], [471, 0.24], [475, -0.02], [485, 0.2]]); o.sq = -0.045 * n + 0.04 * j; o.shrug = -0.02 * n; return o;
};
/** MINI, the librarian of the pictures */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "mini" });
  if (f < 522) { const W = wordAt(f), dx = (W.p[0] - BRAIN[0]) / 1.3, d = W.on ? 1 : 0; o.look = [Math.max(-0.95, Math.min(0.95, dx * 1.3)), -0.9 * d]; o.turn = 0.42 * Math.max(-1, Math.min(1, dx)); o.pitch = -0.6; o.eyeK = 0.65; o.brow = 12; o.mouth = "o"; o.mk = 0.55; o.lean = 0.03 * dx; o.bend = 0.8 * o.lean; o.tilt = 0.06 * dx; o.sq = -0.05 * win(f, 487, 493, 3, 3) - 0.05 * win(f, 495, 501, 3, 3) + ring(f, BEAT.wake, -0.05, 3, 0.9) + 0.02; o.shrug = 0.03; return o; }
  const P = BEAT.picture, e = smooth((f - P) / 2), l = smooth((f - 552) / 4); o.look = [T(f, [[522, 0], [552, 0.1], [556, 0]]), -0.95 * (1 - l) + 0.02]; o.pitch = -0.7 * (1 - l); o.eyeK = 0.7 * (1 - 0.5 * l); o.brow = 10 + 4 * e - 5 * l; o.happy = win(f, P + 9, 550, 3, 3); o.mouth = f < P ? "o" : "grin"; o.mk = f < P ? 0.6 : 1; arms(o, 0.035 * e * (1 - l), 0.06 * e * (1 - l)); o.lean = 0.04 * Math.sin((f - P) * 0.4) * e; o.bend = 0.7 * o.lean; o.tilt = -0.08 * Math.sin((f - P) * 0.4 + 0.4) * e; o.blush = 1; return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [6, 31, 101, 170, 196, 234, 239, 262, 573, 700, 716, 733, 764], ada: [285, 316, 367, 392, 447], pal: [290, 325, 378, 404, 431], mini: [494, 556], panda: [56, 74, 202, 212, 224, 233, 704, 727, 751, 777, 809] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "panda" ? pandaAct(f) : who === "ada" ? adaAct(f) : who === "pal" ? palAct(f) : miniAct(f); if (!o.on) return o;
  if (!hookSide(f)) for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n), q = f >= a && f < b ? hopA(f, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(hookSide(f) ? clockOf(f) : f, p, who === "panda" ? 2.5 : 1, who === "panda" ? 1.5 : 1, who === "panda" ? 3 : 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += 0.007 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.232, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.795, 0.06];
export const BUB_WIN: [number, number] = [702, 772], TELL_WIN: [number, number] = [734, 772];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 4, BEAT.labelsOff, 4), bob: f > 742 && f < 772 ? Math.abs(Math.sin(((f - 742) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const KE_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", gold: "#ffc62e", goldHi: "#fff0a0", goldDk: "#d98518", tag: "#e2343f", tagDk: "#9c1a34",
  hat: "#ea3a3f", hatDk: "#a81c3a", hatHi: "#ff7a64", scarf: "#22c3b0", scarfDk: "#128a86", panda: "#d9582c", pandaHi: "#f58a48", pandaDk: "#8a2c26", pandaLeg: "#4a2030", cream: "#fff0dc",
  snowLo: "#7f9fe0", snowHi: "#f4f8ff", grassLo: "#2a5a7e", grassHi: "#8fc0e0", petals: ["#ffffff"], bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
  lights: ["#ff5a5a", "#ffd23a", "#4fe08a", "#4fb8ff", "#ff8ad0"],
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
const X = (x: number): V3 => [x, 0, 0], SX = (x: number): V3 => at(STUDY, x, 0, 0), BX = (x: number): V3 => at(BRAIN, x, 0, 0);
/** THE HOOK camera (wrapped clock -12 .. 83; cut at 50) */
const HOOK_A: CK[] = [FR(-12, X(0.04), 1.32, 0.485, 34, 8, { cy: 1.5 }), FR(50, X(0.04), 1.24, 0.495, 34, 5, { cy: 1.5, ease: "push" })];
const HOOK_B: CK[] = [FR(50, at(PANDA_W, 0.02, 0, 0), 0.98, 0.56, 36, -5, { hy: 0.36, cy: 0.52 }), FR(83, at(PANDA_W, 0.0, 0, 0), 0.88, 0.555, 36, -3, { hy: 0.36, cy: 0.5, ease: "push" })];
const CB = 0.435, CV = 0.3;
export const CAMS: Record<number, CK[]> = {
  2: [FR(83, X(0), 1.36, 0.45, 36, 8, { cy: 1.5 }), FR(95, X(0), 1.26, 0.45, 36, 7, { cy: 1.48 }), FR(117, X(0), 1.2, 0.45, 36, 5, { cy: 1.46, ease: "push" }),
    FR(117, X(CV), 1.64, 0.535, 38, 26, { cy: 1.42 }), FR(157, X(CV), 1.6, 0.535, 38, 24, { cy: 1.42, ease: "push" }),
    FR(157, X(0.0), 1.57, 0.5, 38, 27, { cy: 1.5 }), FR(192, X(0.0), 1.52, 0.5, 38, 25, { cy: 1.5, ease: "push" }),
    FR(192, X(CB), 1.62, 0.46, 36, -5, { cy: 1.5 }), FR(236, X(CB), 1.58, 0.46, 36, -4, { cy: 1.5, ease: "push" })],
  3: [FR(236, X(-0.16), 1.57, 0.505, 40, 34, { cy: 1.35 }), FR(262, X(-0.16), 1.57, 0.505, 40, 32, { cy: 1.32, ease: "push" }), FR(282, X(-0.16), 1.55, 0.505, 40, 31, { cy: 1.28, ease: "push" })],
  4: [FR(282, SX(0), 1.6, 0.52, 40, 6, { cy: 1.5 }), FR(329, SX(0), 1.57, 0.53, 40, 2, { cy: 1.5, ease: "push" }),
    { f: 329, pos: [198.75, 3.05, 1.2], look: [198.9, 3.0, -1.5], fov: 40 }, { f: 365, pos: [200.65, 2.75, 1.6], look: [200.55, 2.6, -1.5], fov: 40, ease: "in" },
    FR(365, SX(0), 1.6, 0.545, 40, -4, { cy: 1.5 }), FR(444, SX(0), 1.55, 0.545, 40, -1, { cy: 1.5, ease: "push" }), FR(444, SX(0.02), 1.62, 0.47, 38, 3, { cy: 1.55 }), FR(485, SX(0.02), 1.6, 0.47, 38, 1, { cy: 1.52, ease: "push" })],
  5: [FR(485, BX(0), 1.6, 0.555, 42, -4, { cy: 1.56 }), FR(522, BX(0), 1.55, 0.55, 42, 0, { cy: 1.56, ease: "push" }), FR(522, BX(0), 1.5, 0.535, 42, 3, { cy: 1.56 }), FR(566, BX(0), 1.43, 0.525, 42, 0, { cy: 1.55, ease: "push" })],
  6: [FR(566, X(0), 1.12, 0.405, 34, 4, { cy: 1.36 }), FR(596, X(0), 1.05, 0.4, 34, 2, { cy: 1.34, ease: "push" }), FR(596, X(0), 1.36, 0.33, 36, -2, { cy: 1.62 }), FR(621, X(0), 1.32, 0.34, 36, 0, { cy: 1.6, ease: "push" }),
    FR(621, X(0.05), 1.18, 0.405, 34, 3, { cy: 1.42 }), FR(666, X(0.06), 1.12, 0.4, 34, 1, { cy: 1.4, ease: "push" }), FR(666, X(CV), 1.64, 0.55, 40, 28, { cy: 1.36 }), FR(698, X(CV), 1.6, 0.55, 40, 26, { cy: 1.36, ease: "push" })],
  7: [FR(698, X(CB), 1.66, 0.53, 38, -3, { cy: 1.5 }), FR(710, X(CB), 1.63, 0.53, 38, -3.5, { cy: 1.48 }), FR(774, X(CB), 1.6, 0.53, 38, -5, { cy: 1.48, ease: "push" }), FR(774, X(0.45), 1.7, 0.44, 38, -5, { cy: 1.62 }), FR(816, X(0.45), 1.68, 0.44, 38, -4.5, { cy: 1.6, ease: "push" })],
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
export const camPlain = (id: number, f: number): Cam => { if (id === 1 || (id === 7 && f >= BEAT.loopCut)) { const g = clockOf(f); return camKey(g < 50 ? HOOK_A : HOOK_B, g); } return camKey(segKeys(id, f), f); };
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)), [a, b] = cutAt(f, id); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10 && e.f >= a && e.f < b) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const g = hookSide(f) ? clockOf(f) : f; if (id === 1 && g >= 50) return { cInf: 0.0022, focus: at(PANDA_W, 0, 0.36, 0) }; if (f >= 329 && f < 365) return { cInf: 0.0006, focus: [200, 2.4, BOARD.z] }; if (f >= 774 && f < 816) return { cInf: 0.0006, focus: [0.4, 1.2, -0.6] };
  const pl = SHOTS[id - 1].place, p = pl === "study" ? STUDY : pl === "brain" ? BRAIN : PORCH; return { cInf: pl === "porch" ? 0.0012 : 0.001, focus: at(p, 0, HEAD_Y, 0) };
};
