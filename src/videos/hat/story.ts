// "You buy a yellow HAT and suddenly EVERYONE has one" (HatShort): the frequency illusion. Bean Stories short, timed to words.ts.
// TOTAL 654 frames (21.8 s, deliberately short and dense); the mix is exactly MIX_SAMPLES = 1046400 samples at 48 kHz.
//
// THE PICTURE IDEA: THE WORLD DID NOT CHANGE, YOUR BOUNCER DID. The hats of the hook's second shot are all really there on frame 0, in the shade (shop: LITS lights them up one by one in the rewind). Inside the head: a club whose two square
//   windows are his eyes; THE BOUNCER sends nearly everything down the BIN. RUNNING JOKE: a broad OTTER who has worn this hat for ever.
// ONE TABLE: SHOTS / CUTS / BEAT, otterAt, birdsAt, lionAt, bossAt, thingsAt, hatsAt, boardAt, binAt, lidAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/hat/cues.mjs [out.json]`.
// PLACES (metres): SHOP (0) the quay before the hat shop, BRIDGE (40), QUAY (80) nose to nose, MUSEUM (120), CLUB (160) inside the head, BURST (200), STORE (240), WALK (280), WIDE (320).
// SAFETY + gates: projects/hat-short/HAT_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 654;
export const MIX_SAMPLES = 1046400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm sky over the hat */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["SUDDENLY", false]], 104], [[["EVERYWHERE", true]], 104]];
export const HOOK_OUT = 118, HOOK_TOP = 0.128, HOOK_X = 0.5, HOOK_BACK = 647;
export const HOOK_PULSE = [55];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 654 frames = 60 beats of 10.9 frames = 165 BPM; beat k starts at sample k * 17440 */
export const BEATS = 60, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  hat: WF.hat, whip: 30, allTurn: 50, everyone: 55, tip: WF.one,
  nose: 86, otterBlink: 97, birdUp: WF.you2,
  nope: WF.nope, rewind: 122, always: WF.always, portraitLooks: WF.there, portraitBlink: 176,
  bins: [195, 208, WF.out, 223] as const, lidSlam: 231, binsClose: [241, 248, 255] as const, chain: 264, chainStep: 5.4, stuffed: 290,
  or: WF.or, peeks: [303, 307, 311, 315, 319] as const, burst: WF.overflow, burstPeak: 330,
  sees: 362, wiggle: 368, leap: 373, lands: WF.new, clap: 388,
  carpet: 399, board: 421, boardIn: 429, melt: 437,
  spot1: WF.screams, spot2: 481, alarm: [WF.time, WF.spots, WF.one2] as const,
  world: WF.world, nod: 551, turn: 584, turned: 594, did: WF.did, peep: 607,
  bow: 624, otterTurns: 630, otterFaces: 635, seesBow: 636, hatTurns: 639, bubble: 626, bubbleOff: 645, home: 645, endF: TOTAL,
} as const;
/** the rewind: when each planted hat lights up: otter, baker, birds, lion, moon sign */
export const LITS = [129, 134, 139, 144, 149] as const;

export type Look = "gold" | "early" | "blaze" | "quay" | "museum" | "club" | "vip" | "alarm" | "store" | "wide";
export type Place = "shop" | "bridge" | "quay" | "museum" | "club" | "burst" | "store" | "walk" | "wide";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 35, "gold", "shop"),        // THE HOOK: he beams under the gigantic hat (and all the others are already there, in the shade)
  S(2, 35, 83, "blaze", "bridge"),    // whip round: the whole bridge wears it
  S(3, 83, 121, "quay", "quay"),      // are they copying you?! nose to nose with the otter
  S(4, 121, 156, "early", "shop"),    // NOPE: the same place an hour earlier, hat after hat lights up
  S(5, 156, 186, "museum", "museum"), // ALWAYS there
  S(6, 186, 235, "club", "club"),     // your brain threw them out
  S(7, 235, 262, "club", "club"),     // it bins almost ...
  S(8, 262, 299, "club", "club"),     // EVERYTHING
  S(9, 299, 356, "gold", "burst"),    // or your head would OVERFLOW
  S(10, 356, 399, "store", "store"),  // but buy something new
  S(11, 399, 420, "vip", "club"),     // and it goes on
  S(12, 420, 452, "vip", "club"),     // the VIP list
  S(13, 452, 490, "blaze", "walk"),   // now your brain SCREAMS
  S(14, 490, 530, "alarm", "club"),   // every time it spots one
  S(15, 530, 576, "wide", "wide"),    // so the world didn't change
  S(16, 576, 622, "vip", "club"),     // your BOUNCER did
  S(17, 622, 645, "quay", "shop"),    // THE LAST LAUGH: a bow, unique at last
  S(18, 645, TOTAL, "gold", "shop"),  // = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (q0: number): View[] => { const f = q0 + 1e-3, s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = { 1: 0.808, 9: 0.808, 18: 0.808 };
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id] ?? 0.8]);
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
/** cheap repeatable steps */
export const stepOf = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** a plain jump arc from f0 (n frames, h high) with a crouch before and a squash after: [height, squash] */
export const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };
// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const PL: Record<Place, V3> = { shop: [0, 0, 0], bridge: [40, 0, 0], quay: [80, 0, 0], museum: [120, 0, 0], club: [160, 0, 0], burst: [200, 0, 0], store: [240, 0, 0], walk: [280, 0, 0], wide: [320, 0, 0] };
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z: number) => at(PL[p], x, y, z);
const T = k1;
/** the stone ledge in front (the calm ground of the words): its top */
export const LEDGE = { y: 0.76, z0: 0.22, z1: 0.44 };
/** the far bridge: its deck, the place of its rail */
export const DECK = { y: 1.52, z: -5, rail: 2.42 };
export const SHELF = { x: 0.4, y: 0.98, z: 0.02 };
/** the giant hat: half the brim (m) on BEAN and on the others */
export const BRIM = 0.385;

// ================================================================ THE OTTER ================================================================
export type OMouth = "flat" | "smile" | "grin" | "o" | "smug" | "wobble";
/** feet = p; turn -1..1 = which way the broad head looks; back = we see his back; dim = the shade he stands in 0..1; bow = the purple bow on the hat's front */
export type Otter = { p: V3; s: number; sq: number; hop: number; roll: number; turn: number; back: boolean; thin: number; look: [number, number]; lid: number; mouth: OMouth; dim: number; bow: number; ruff: boolean; brow: number; hatY: number; lit: number };
const O0 = (p: V3, s: number, o: Partial<Otter> = {}): Otter => ({ p, s, sq: 0, hop: 0, roll: 0, turn: 0, back: false, thin: 1, look: [0, 0], lid: 0.46, mouth: "flat", dim: 0, bow: 0, ruff: false, brow: 0, hatY: 0, lit: 0, ...o });
/** the shade over the planted hats: they are there from the first frame, just not lit */
export const SHADE = 0.6;
const litK = (f: number, i: number) => { const id = shotAt(f).id; return id === 4 ? smooth((f - LITS[i]) / 2.5) : 0; };
const shadeAt = (f: number, i: number) => { const id = shotAt(f).id; return id === 4 ? SHADE - SHADE * litK(f, i) : id === 17 ? 0.3 : SHADE; };
/** the little jump of a planted hat when the light finds it (and all together at the end) */
const litHop = (f: number, i: number): [number, number] => { if (shotAt(f).id !== 4) return [0, 0]; const [h, q] = hopS(f, LITS[i], 7, 0.055, 0); return [h, q]; };
const OT: V3 = [0.685, 0.43, -1.1];
export const otterAt = (f: number): Otter | null => {
  const id = shotAt(f).id, br = 0.008 * Math.sin((f / BEAT_P) * Math.PI);
  if (id === 1 || id === 18) { const g = id === 18 ? f - TOTAL : f; return O0(at0("shop", ...OT), 0.57, { sq: 0.008 * Math.sin((g / BEAT_P) * Math.PI), turn: -0.55, look: [T(g, [[4, 0], [8, -0.85], [24, -0.85], [28, 0.7]]), 0], lid: Math.max(0.46, lidEnv(f, 16, 1.5, 2, 2)), dim: SHADE }); }
  if (id === 2) { const k = stepOf(f, BEAT.allTurn - 1, BEAT.allTurn + 2); return O0(at0("bridge", 0.7, 0.6, -0.25), 0.78, { sq: br, turn: 0.75 * (1 - k), look: [T(f, [[46, 0.8], [51, 0], [64, 0], [67, -0.85], [76, -0.85], [79, 0]]), 0], lid: Math.max(0.46, lidEnv(f, 61, 1.5, 2, 2)) }); }
  if (id === 3) { const w = smooth((f - 83) / 5); return O0(at0("quay", 0.37, LEDGE.y, 0.27), 0.8, { sq: br, turn: -0.75, look: [T(f, [[83, -0.85], [104, -0.85], [107, 0.0], [113, 0.0], [116, -0.85]]), T(f, [[103, 0], [107, -0.85], [113, -0.85], [116, 0]])], lid: Math.max(0.44, lidEnv(f, BEAT.otterBlink, 3, 3, 4)), brow: win(f, 107, 121, 2, 2), roll: 0.02 * w, mouth: "flat" }); }
  if (id === 4) { const [h, q] = litHop(f, 0); return O0(at0("shop", ...OT), 0.57, { sq: br + q, hop: h, turn: -0.55 + 0.55 * litK(f, 0), look: [0, 0], lid: Math.max(0.46, lidEnv(f, 152, 1.5, 2, 2)), dim: shadeAt(f, 0), lit: litK(f, 0) }); }
  if (id === 5) { const k = stepOf(f, BEAT.portraitLooks - 1, BEAT.portraitLooks + 2); return O0(at0("museum", 0, 0.72, -0.3), 1.12, { ruff: true, turn: -0.5 * (1 - k), look: [-0.85 * (1 - k), 0], lid: Math.max(0.42, lidEnv(f, BEAT.portraitBlink, 2.5, 2, 3)), sq: ring(f, BEAT.portraitLooks, 0.02, 4, 0.9) }); }
  if (id === 15) return O0(at0("wide", 0.8, LEDGE.y - 0.02, -0.06), 0.88, { sq: br, turn: -0.4, look: [T(f, [[530, -0.5], [552, -0.5], [555, 0], [576, 0]]), 0], lid: Math.max(0.46, lidEnv(f, 545, 2, 3, 3), lidEnv(f, 566, 2, 2, 3)), hatY: nodAt(f) });
  if (id === 17) { const u = clamp01((f - BEAT.otterTurns) / 5), c = Math.cos(u * Math.PI), back = c > 0; return O0(at0("shop", 0.42, LEDGE.y - 0.12, -0.12), 0.92, { back, thin: Math.max(0.55, Math.abs(c)), turn: back ? 0 : -0.35 * smooth((f - 636) / 3), bow: 1, look: [-0.75 * smooth((f - 636) / 3), 0], lid: f < 636 ? 0.46 : Math.max(0.46, lidEnv(f, 641, 1.5, 2, 2)), sq: ring(f, BEAT.otterFaces, 0.05, 4, 0.85), mouth: f > 637 ? "smug" : "flat" }); }
  return null;
};
/** everything as always: all the hats nod softly, in one long wave (WIDE) */
export const nodAt = (f: number, i = 0) => (shotAt(f).id === 15 ? 0.085 * Math.abs(Math.sin(((f - 551 - i * 2) / 12) * Math.PI)) * smooth((f - 551 - i * 2) / 2) * (1 - 0.35 * smooth((f - 563) / 4)) : 0);

// ================================================================ BIRDS, LION, MOON ================================================================
export type Bird = { p: V3; s: number; sq: number; hop: number; roll: number; look: [number, number]; lid: number; dim: number; turn: number; tone: number; lit: number };
const B0 = (p: V3, s: number, tone: number, o: Partial<Bird> = {}): Bird => ({ p, s, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0.12, dim: 0, turn: 0, tone, lit: 0, ...o });
export const birdsAt = (f: number): Bird[] => {
  const id = shotAt(f).id, nod = (i: number) => 0.03 * Math.max(0, Math.sin((f / BEAT_P) * Math.PI + i * 1.4));
  if (id === 1 || id === 4 || id === 18) { const [h, q] = litHop(f, 2); return [0, 1].map((i) => B0(at0("shop", -0.7 + i * 0.26, 1.76, -1.0), 0.82, i, { sq: nod(i) + q, hop: h * (1 + 0.4 * i), dim: shadeAt(f, 2), lit: litK(f, 2), turn: id === 4 ? 0 : i ? -0.6 : 0.5, look: [id === 4 ? 0 : i ? -0.5 : 0.5, 0], lid: lidEnv(f, 146 + i * 3, 1, 1, 1.5) })); }
  if (id === 2) return [[1.02, 0], [1.46, 1]].map(([x, i]) => { const [h, q] = hopS(f, BEAT.allTurn + 3 + i * 2, 8, 0.1, 2); return B0(at0("bridge", x, 1.42, -3.4), 1.25, i, { sq: nod(i) + q, hop: h, turn: (i ? 0.8 : -0.8) * (1 - stepOf(f, 50, 53)), look: [0, 0], lid: lidEnv(f, 68 + 4 * i, 1, 1, 1.5) }); });
  if (id === 3) { const u = pop(f, BEAT.birdUp, 6); return f < BEAT.birdUp ? [] : [B0(at0("quay", 0.38, 1.53 - 0.42 * (1 - Math.min(1.08, u)), 0.2), 0.95, 1, { sq: ring(f, BEAT.birdUp + 4, 0.08, 3, 0.9), look: [T(f, [[108, 0], [111, -0.8]]), 0], lid: Math.max(0.35, lidEnv(f, 115, 1, 1, 1.5)) })]; }
  if (id === 5) { const [h, q] = hopS(f, BEAT.portraitLooks, 8, 0.06, 2); return [B0(at0("museum", 0.46, 2.02, -0.26), 0.9, 0, { sq: nod(0) + q, hop: h, look: [T(f, [[160, 0], [163, -0.7], [171, -0.7], [174, 0]]), T(f, [[160, 0], [163, 0.7], [171, 0.7], [174, 0]])] })]; }
  if (id === 13) { const x = -0.785 - 0.001 * (f - 452); return [0, 1].map((i) => B0(at0("walk", x + i * 0.26, 1.0, -0.62), 0.74, i, { sq: nod(i), look: [0.7, 0], lid: lidEnv(f, 476 + i * 2, 1, 1, 1.5) })); }
  if (id === 15) return [0, 1].map((i) => B0(at0("wide", -0.02 + i * 0.3, LEDGE.y, 0.3), 0.8, i % 2, { sq: nod(i), hop: nodAt(f, i) * 0.6, look: [i ? -0.6 : 0.6, 0], lid: lidEnv(f, 540 + i * 9, 1, 1, 1.5) }));
  return [];
};
/** the stone lion lies on his plinth: broad and low */
export type Lion = { p: V3; s: number; sq: number; hop: number; dim: number; lid: number; look: [number, number]; lit: number };
export const lionAt = (f: number): Lion | null => {
  const id = shotAt(f).id, L = (p: V3, s: number, o: Partial<Lion> = {}): Lion => ({ p, s, sq: 0, hop: 0, dim: 0, lid: 0.3, look: [0, 0], lit: 0, ...o });
  if (id === 1 || id === 4 || id === 18) { const [h, q] = litHop(f, 3); return L(at0("shop", 1.24, 0.98, -3.6), 0.85, { hop: h * 1.6, sq: q, dim: shadeAt(f, 3), lit: litK(f, 3), lid: Math.max(0.3, lidEnv(f, 153, 1.5, 1, 2)) }); }
  if (id === 2) { const [h, q] = hopS(f, BEAT.allTurn + 1, 8, 0.06, 2); return L(at0("bridge", -0.57, 0.6, -0.3), 0.58, { sq: q, hop: h, lid: Math.max(0.3 * (1 - win(f, 51, 62, 1, 3)), lidEnv(f, 70, 1.5, 1, 2)), look: [f > 60 ? 0.5 : 0, 0] }); }
  if (id === 13) return L(at0("walk", 0.855 - 0.001 * (f - 452), 0.62, -0.62), 0.54, { lid: Math.max(0.3, lidEnv(f, 474, 1.5, 1, 2)), look: [-0.7, 0], sq: ring(f, BEAT.spot1, 0.06, 4, 0.9) });
  return null;
};
/** hats without a wearer of their own: on the moon sign, on the barge, in the air (STORE), beyond the eye windows */
export type LooseHat = { p: V3; k: number; roll: number; sq: number; dim: number; old: number; key: string; lit: number };
export const bargeX = (f: number): number => { const id = shotAt(f).id; return id === 2 ? -1.2 + 0.005 * (f - 35) : id === 15 ? -0.3 + 0.012 * (f - 530) : 0; };
export const hatsAt = (f: number): LooseHat[] => {
  const id = shotAt(f).id, out: LooseHat[] = [], H = (key: string, p: V3, k: number, o: Partial<LooseHat> = {}) => out.push({ key, p, k, roll: 0, sq: 0, dim: 0, old: 0, lit: 0, ...o });
  if (id === 1 || id === 4 || id === 18) { const [h, q] = litHop(f, 4); H("moon", at0("shop", 0.77, 2.15 + h, -1.9), 0.21, { dim: shadeAt(f, 4), lit: litK(f, 4), sq: q, roll: -0.08 }); }
  if (id === 2) H("barge", at0("bridge", bargeX(f) + 0.02, 1.13 + 0.012 * Math.sin(f * 0.14), -3.1), 0.5, { sq: ring(f, BEAT.allTurn + 2, 0.12, 5, 0.8) });
  if (id === 15) H("barge", at0("wide", bargeX(f) + 0.02, 0.98 + 0.012 * Math.sin(f * 0.14) + nodAt(f, 2), -3.1), 0.56);
  if (id === 10 && f < BEAT.lands) { const S0 = at0("store", SHELF.x, SHELF.y + 0.02, SHELF.z), g = f - BEAT.leap, w = win(f, BEAT.wiggle - 2, BEAT.leap + 1, 2, 1); if (g < 0) H("new", at(S0, 0, 0.035 * w * Math.abs(Math.sin((f - 366) * 0.9)), 0), BRIM, { roll: 0.09 * w * Math.sin((f - 366) * 0.9), sq: -0.12 * smooth((f - BEAT.leap + 4) / 3) }); else { const u = clamp01(g / (BEAT.lands - BEAT.leap)), e = 0.4 * u + 0.6 * smooth(u), P1 = at0("store", -0.375, 1.52, 0.04), C: V3 = at0("store", -0.06, 2.62, 0.04); H("new", [0, 1, 2].map((i) => (1 - e) * (1 - e) * S0[i] + 2 * e * (1 - e) * C[i] + e * e * P1[i]) as V3, BRIM, { roll: 0.5 * Math.sin(u * Math.PI), sq: 0.12 * Math.cos(u * Math.PI * 2) }); } }
  if (id === 14) for (const [b, sd, n] of [[BEAT.alarm[0], 1, 9], [BEAT.alarm[1], -1, 11], [BEAT.alarm[2], 1, 20], [BEAT.alarm[2] + 1, -1, 20]]) { const u = f < b - 3 || f > b + n ? 0 : k1(f, [[b - 3, 0], [b, 1.12], [b + 2, 0.94], [b + 4, 1], [b + n - 3, 1], [b + n, 0]]); if (u > 0) H("eye" + b, at0("club", sd * 1.06, 0.98 + 0.54 * u, -2.0), 0.31, { roll: 0.06 * Math.sin(f * 0.7), sq: ring(f, b, 0.1, 3, 0.9) }); }
  return out;
};

// ================================================================ THE BOUNCER ================================================================
export type BMouth = "flat" | "stern" | "melt" | "grin" | "o" | "wobble";
export type Boss = { p: V3; s: number; sq: number; hop: number; lean: number; back: boolean; thin: number; look: [number, number]; lid: number; brow: number; mouth: BMouth; blush: number; arm: number; hat: number; hatY: number; dim: number; eyeK: number; happy: number; step: number };
/** the step he stands on, per shot */
export const STEP_Y: Record<number, number> = { 6: 0.5, 7: 0.3, 8: 0.36, 12: 0.34, 14: 0.34, 16: 0.34 };
/** where the bin stands, per shot (x) */
export const BIN_X: Record<number, number> = { 6: -0.66, 7: -0.58, 8: -0.53, 16: -0.57 };
const G0 = (p: V3, s = 1, o: Partial<Boss> = {}): Boss => ({ p, s, sq: 0, hop: 0, lean: 0, back: false, thin: 1, look: [0, 0], lid: 0.4, brow: 0, mouth: "stern", blush: 0, arm: 0, hat: 0, hatY: 0, dim: 0, eyeK: 0, happy: 0, step: 0, ...o });
export const bossAt = (f: number): Boss | null => {
  const id = shotAt(f).id, br = 0.007 * Math.sin((f / BEAT_P) * Math.PI);
  /** the bump: he leans away, then swings his whole broad self towards the bin */
  const bump = (H: readonly number[], k: number): [number, number] => { let l = 0, q = 0; for (const h of H) { l += k * (0.5 * win(f, h - 6, h, 3, 2) - 1.0 * win(f, h - 1, h + 9, 2, 6)); q += ring(f, h, -0.05 * k * 10, 3, 0.95) * 0.9; } return [l, q]; };
  if (id === 6) { const [l, q] = bump([BEAT.bins[0], BEAT.bins[1], BEAT.bins[2]], 0.075); return G0(at0("club", 0.12, STEP_Y[6], -0.55), 1, { lean: l, sq: br + q, look: [T(f, [[186, 0.8], [193, 0.6], [196, -0.8], [201, -0.8], [204, 0.6], [207, 0.5], [209, -0.8], [214, -0.8], [217, 0.7], [220, 0.5], [222, -0.8], [230, -0.8], [233, 0]]), 0.6], lid: Math.max(0.38, lidEnv(f, 203, 1, 1, 1.5)), arm: win(f, 219, 230, 2, 5), brow: -1 }); }
  if (id === 7) { const [l, q] = bump(BEAT.binsClose, 0.06); return G0(at0("club", 0.3, STEP_Y[7], -0.55), 1, { lean: l, sq: br + q, look: [T(f, [[235, 0.8], [239, 0.6], [242, -0.8], [245, -0.8], [247, 0.6], [249, -0.8], [252, -0.8], [254, 0.6], [256, -0.8], [260, -0.8]]), 0.7], lid: 0.42, brow: -1 }); }
  if (id === 8) { const g = (f - BEAT.chain) / BEAT.chainStep, w = Math.sin(g * Math.PI * 2), p = smooth((f - BEAT.stuffed + 3) / 5); return G0(at0("club", 0.5, STEP_Y[8], -0.55), 0.9, { lean: -0.035 + 0.04 * w * (1 - p), sq: br - 0.03 * Math.max(0, w) * (1 - p) + ring(f, BEAT.stuffed, 0.05, 4, 0.9), look: [-0.8, 0.5], lid: 0.42 - 0.3 * p, brow: -1 + 2.4 * p, mouth: p > 0.5 ? "wobble" : "stern", arm: 0.3 * p }); }
  if (id === 12) { const m = smooth((f - BEAT.melt) / 5), w = Math.sin((f - 437) * 0.4) * m; return G0(at0("club", -0.4, STEP_Y[12], -0.55), 1, { lean: 0.035 * w, sq: br + ring(f, 429, 0.04, 4, 0.9) - 0.05 * m + 0.02 * Math.abs(w), look: [f < 437 ? 0.8 : 0.8 - 0.8 * smooth((f - 443) / 3), f < 437 ? 0 : 0.1], lid: 0.42 * (1 - m), brow: 1.6 * m - (1 - m), mouth: f < 431 ? "stern" : f < 438 ? "wobble" : "melt", blush: m, eyeK: 0.5 * m, arm: 0.25 * m, happy: f > 442 && f < 449 ? 1 : 0 }); }
  if (id === 13) { const u = Math.max(popUp(f, BEAT.spot1, 9), 1.12 * popUp(f, BEAT.spot2, 9)); return u < 0.02 ? null : G0([0, 0, 0], 0.41, { step: u, sq: 0.12 * Math.sin(f * 1.1) * u, mouth: "o", lid: 0, eyeK: 1, brow: 2.4, look: [f < 479 ? 0.8 : 0.8, 0.1], arm: 1, blush: 0.6 }); }
  if (id === 14) { let h = 0, q = 0, up = 0; BEAT.alarm.forEach((b, i) => { const n = 9 + i, [a, c] = hopS(f, b, n, 0.13 + 0.09 * i, 3); h += a; q += c; up = Math.max(up, win(f, b - 1, b + n + 2, 2, 3)); }); return G0(at0("club", 0, STEP_Y[14], -0.55), 1, { hop: h, sq: q * 0.8 + br, lean: 0.03 * Math.sin(f * 0.9) * up, look: [T(f, [[490, 0.85], [497, 0.85], [501, -0.5], [504, 0.85], [507, 0.85], [512, -0.5], [515, 0.85], [519, 0.85], [526, -0.85]]), 0.05], lid: 0, eyeK: 0.5 + 0.7 * up, brow: 1.4 + 1.2 * up, mouth: "o", arm: 0.3 + 0.7 * up, blush: 0.8 }); }
  if (id === 16) { const u = clamp01((f - BEAT.turn) / (BEAT.turned - BEAT.turn)), c = Math.cos(smooth(u) * Math.PI), back = c > 0, k = smooth((f - 592) / 4), d = ring(f, BEAT.did, 0.1, 5, 0.85), sw = Math.sin(((f - 601) / BEAT_P) * Math.PI) * smooth((f - 604) / 5); const [h] = hopS(f, BEAT.did, 9, 0.09, 3); return G0(at0("club", 0.2, STEP_Y[16], -0.55), 1, { back, thin: Math.max(0.6, Math.abs(c)), hat: 1, dim: 0.62 * (1 - smooth((f - 588) / 5)), sq: br + d - 0.05 * win(f, 580, 586, 2, 2), hop: h, lean: 0.045 * sw, look: [T(f, [[592, 0], [607, 0], [610, -0.8], [615, -0.8], [618, 0]]), T(f, [[607, 0], [610, 0.5], [615, 0.5], [618, 0]])], lid: 0.42 * (1 - k), brow: -1 + 2.4 * k, mouth: f < 599 ? "melt" : "grin", blush: k, eyeK: 0.5 * k, arm: 0.25 * k + 0.5 * win(f, 601, 612, 2, 4), hatY: 0.1 * Math.sin(clamp01((f - 602) / 10) * Math.PI) }); }
  return null;
};
/** the little one shoots up out of the hat: up in 3, a trembling stand, down in 3 */
export const popUp = (f: number, b: number, n: number) => (f < b || f > b + n + 3 ? 0 : k1(f, [[b, 0], [b + 2.5, 1.1], [b + 4.5, 0.96], [b + n, 1], [b + n + 3, 0]]));

// ================================================================ THE THINGS HE SEES ================================================================
export const KINDS = ["hat", "lamp", "bike", "cloud", "sofa", "clock", "case", "radio", "parcel", "book", "plant"] as const;
export type Kind = (typeof KINDS)[number];
export type Thing = { kind: Kind; p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: OMouth; happy: number; hat: number; step: number };
/** the side podiums of the carpet */
export const POD_Y = 1.06;
const Q0 = (kind: Kind, p: V3, s: number, o: Partial<Thing> = {}): Thing => ({ kind, p, s, sq: 0, roll: 0, look: [0, 0], lid: 0, mouth: "smile", happy: 0, hat: 0, step: 0, ...o });
const BINQ = 0.24;
/** a passenger of the belt: rides left, then hops in one round arc into the bin */
const rider = (f: number, kind: Kind, H: number, v: number, x0: number, extra: number, s: number, binX: number, n = 9): Thing | null => {
  const g = f - H; if (g > n + 1) return null; const x = x0 + extra + v * Math.max(0, -g); if (g < 0) return Q0(kind, at0("club", x, 0.006 * Math.abs(Math.sin(f * 0.8 + H)), 0.0), s, { sq: g > -4 ? -0.14 * smooth((g + 4) / 3) : 0.012 * Math.sin(f * 0.9 + H), look: g > -5 ? [-0.8, 0] : [x < 0.4 ? -0.6 : 0, g > -12 ? -0.6 : 0], mouth: "smile", lid: lidEnv(f, H - 16, 1, 1, 1.5) });
  const u = clamp01(g / n), X = x0 + extra + (binX - x0 - extra) * u, y = 4 * ((shotAt(f).id === 6 ? 0.46 : 0.36) + 0.25 * Math.abs(extra)) * u * (1 - u) + BINQ * u * (u > 0.6 ? 1 : u / 0.6); return Q0(kind, at0("club", X, u >= 1 ? 0.02 : y, 0.0 + 0.16 * smooth(u * 1.5)), s * (1 - 0.16 * u), { sq: 0.12 * Math.cos(u * Math.PI * 2), roll: 0.5 * Math.sin(u * Math.PI), look: [-0.7, -0.4], happy: u > 0.25 ? 1 : 0, mouth: "grin" });
};
const CHAIN: Kind[] = ["sofa", "clock", "bike", "case", "cloud", "radio", "plant", "lamp"];
export const chainN = 5;
const BURST: Kind[] = ["sofa", "cloud", "clock", "case", "lamp", "bike", "radio", "parcel", "plant", "book"];
export const BURST_N = 58;
export const thingsAt = (f: number): Thing[] => {
  const id = shotAt(f).id, out: Thing[] = [], add = (q: Thing | null) => { if (q) out.push(q); };
  if (id === 6) BEAT.bins.forEach((H, i) => add(rider(f, "hat", H, 0.037, -0.27, i === 3 ? 0.44 : 0, 0.46, BIN_X[6], i === 3 ? 10 : 9)));
  if (id === 7) { BEAT.binsClose.forEach((H, i) => add(rider(f, (["lamp", "bike", "cloud"] as Kind[])[i], H, 0.066, -0.06, 0, 0.42, BIN_X[7]))); add(rider(f, "sofa", 262, 0.066, -0.06, 0, 0.42, BIN_X[7])); add(rider(f, "clock", 269, 0.066, -0.06, 0, 0.42, BIN_X[7])); }
  if (id === 8) { for (let i = 0; i < 9; i++) { const H = BEAT.chain + i * BEAT.chainStep; if (i < chainN) add(rider(f, CHAIN[i], H, 0.105, 0.1, 0, 0.44, BIN_X[8], 8)); else { const x = 0.1 + (i - chainN) * 0.46 + 0.105 * Math.max(0, BEAT.stuffed + 5 - f) + 0.105 * 1.2; out.push(Q0(CHAIN[(i + 4) % 8], at0("club", x, 0, 0), 0.44, { look: [-0.8, -0.4], mouth: f > 291 ? "o" : "smile", sq: ring(f, BEAT.stuffed + 5 + (i - chainN) * 2, -0.12, 3, 0.9) })); } }
    const up = smooth((f - 274) / 14); (["cloud", "case", "clock"] as Kind[]).forEach((k, i) => out.push(Q0(k, at0("club", BIN_X[8] - 0.08 + i * 0.08, -0.45 + 0.65 * up * (1 + 0.07 * (i % 2)) + ring(f, BEAT.stuffed, 0.03, 3, 0.9), 0.1 + 0.02 * (i % 2)), 0.27, { roll: [0.16, -0.05, -0.18][i], look: [0, f < 291 ? 0 : -0.3], mouth: f > 288 ? "wobble" : "smile", sq: 0.03 * Math.sin(f * 0.9 + i) }))); }
  if (id === 9) {
    const X = placeOf("bean", f)!; if (f < BEAT.burst + 3) BEAT.peeks.forEach((b, i) => { const u = Math.min(1.1, pop(f, b, 5)), sd = i % 2 ? 1 : -1, a = [0.98, 1.0, 0.36, 0.42, 1.6][i] * sd, r = 0.13 + 0.25 * u + (f >= BEAT.burst ? 0.1 * (f - BEAT.burst) : 0); if (f >= b) out.push(Q0(BURST[i], at(X, Math.sin(a) * r * 1.25, 1.42 + Math.cos(a) * r - 0.13, -0.09 - 0.012 * i), 0.24, { roll: -a * 0.3 + 0.05 * Math.sin(f * 1.3 + i), look: [0.6 * sd * (f % 9 < 5 ? 1 : 0), 0], mouth: "o" })); });
    for (let i = 0; i < BURST_N; i++) { const b = BEAT.burst - 1 + (i < 24 ? 0.3 * i : 7 + 0.75 * (i - 24)), life = 26, u = (f - b) / life; if (u < 0 || u > 1) continue; const h = hash2(i, 1), a = ((i * 0.618034) % 1 - 0.5) * 2, e = 1 - Math.pow(1 - u, 2.2), rx = 1.32 * a, ry = (0.62 + 0.42 * h) * Math.sqrt(Math.max(0.12, 1 - 0.75 * a * a)); const y = 1.36 + ry * Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.62) - 1.5 * Math.max(0, u - 0.42) ** 2 * 2.2; out.push(Q0(BURST[i % 10], at(X, rx * e, y - 0.15, -0.14 - 0.011 * (i % 23)), 0.17 + 0.25 * smooth(u * 2.2), { roll: a * 1.1 * u + 0.2 * (h - 0.5), look: [a > 0 ? 0.4 : -0.4, -0.2], mouth: i % 3 ? "grin" : "o", happy: i % 3 === 1 ? 1 : 0, sq: 0.1 * Math.sin(u * 9 + i) * (1 - u) })); } }
  if (id === 11) { const g = f - 399, w = (g / 5.45) * Math.PI; out.push(Q0("hat", at0("club", 0.016 * Math.sin(w), 0.025 + 0.03 * Math.abs(Math.sin(w)), -0.32 + 0.32 * smooth(g / 20)), 1.26, { roll: 0.045 * Math.sin(w), sq: 0.03 * Math.cos(w * 2), happy: g > 9 && g < 16 ? 1 : 0, mouth: "grin", look: [0, 0], step: f, lid: g < 9 ? 0.25 : 0 })); (["lamp", "cloud"] as Kind[]).forEach((k, i) => out.push(Q0(k, at0("club", i ? 0.6 : -0.6, POD_Y, -0.62), 0.52, { look: [i ? -0.8 : 0.8, 0.1], mouth: g < 8 ? "flat" : "o", lid: lidEnv(f, 411 + i * 2, 1, 1, 1.5), sq: ring(f, 407 + i, -0.08, 4, 0.9) }))); }
  if (id === 12) { const [h, q] = hopS(f, BEAT.boardIn, 9, 0.1, 3), [h2, q2] = hopS(f, 440, 8, 0.06, 2); out.push(Q0("hat", at0("club", 0.52, 0.022 + h + h2, 0.02), 0.66, { sq: q + q2 + 0.012 * Math.sin(f * 0.5), look: [T(f, [[420, 0], [423, 0.1], [430, 0.1], [436, -0.8], [446, -0.8], [448, 0]]), T(f, [[420, 0], [422, -0.8], [431, -0.8], [435, -0.3], [446, -0.3], [448, 0]])], mouth: "grin", happy: f > 431 && f < 437 ? 1 : 0 })); }
  if (id === 16) (["lamp", "cloud", "clock"] as Kind[]).forEach((k, i) => { const u = Math.min(1.1, pop(f, BEAT.peep + i * 2, 6)); if (u <= 0) return; out.push(Q0(k, at0("club", BIN_X[16] + [-0.1, 0.0, 0.1][i], -0.45 + (0.66 + 0.24 * (i % 2)) * u + 0.012 * Math.sin((f / BEAT_P) * Math.PI * 2 + i), 0.12 - 0.05 * (i % 2)), 0.25, { roll: [0.1, 0, -0.1][i], hat: 1, look: [0.6 * win(f, 612, 618, 2, 2), 0], mouth: "grin", happy: f > 618 ? 1 : 0 })); });
  return out;
};

// ================================================================ BIN, BOARDS, EYELIDS ================================================================
/** the bin's lid 0 shut .. 1 open + its squash */
export const binAt = (f: number): { lid: number; sq: number } => {
  const id = shotAt(f).id; let lid = 0, sq = 0; const go = (H: number, n: number) => { lid = Math.max(lid, win(f, H + 2, H + n + 3, 3, 2.5)); sq += ring(f, H + n, -0.09, 3, 0.9); };
  if (id === 6) BEAT.bins.forEach((H, i) => go(H, i === 3 ? 10 : 9)); if (id === 7) [...BEAT.binsClose, 262].forEach((H) => go(H, 9)); if (id === 8) { lid = f < BEAT.stuffed ? 0.75 + 0.2 * Math.sin((f - 264) * 1.4) : 0.8 + 0.12 * Math.sin((f - 288) * 1.1) * Math.exp(-(f - 288) / 8); for (let i = 0; i < chainN; i++) sq += ring(f, BEAT.chain + i * BEAT.chainStep + 8, -0.05, 3, 0.9); }
  if (id === 16) { lid = smooth((f - BEAT.peep + 2) / 4); sq = ring(f, BEAT.peep, 0.08, 4, 0.9); } return { lid, sq };
};
/** the two eye windows of the club: the lids 0 open .. 1 shut */
export const lidAt = (f: number): number => { const id = shotAt(f).id; return id === 6 ? Math.max(1 - smooth((f - 187) / 6), lidEnv(f, 216, 2, 1, 2.5)) : id === 7 ? lidEnv(f, 252, 2, 1, 2.5) : id === 8 ? lidEnv(f, 281, 2, 1, 2.5) : id === 14 ? -0.0 : id === 16 ? Math.max(0.0, lidEnv(f, 612, 2, 1, 2.5)) : 0; };
/** the VIP board: 0 = the old side (VIP LIST / NOBODY), 1 = turned round (VIP LIST / YELLOW HAT) */
export const boardAt = (f: number): number => (shotAt(f).id === 12 ? clamp01(whip(f, BEAT.board, 9, 0.05, 0.05)) : 1);
export const boardSwing = (f: number): number => (shotAt(f).id === 12 ? 0.05 * Math.exp(-Math.max(0, f - 424) / 9) * Math.sin((f - 424) * 0.55) * (f > 424 ? 1 : 0) : 0);
/** the board ONE HOUR EARLIER */
export const hourAt = (f: number): number => (shotAt(f).id === 4 ? 1 + 1.15 * (1 - (f < 121 ? 0 : 1 - Math.pow(1 - clamp01((f - 119.5) / 5), 2))) - 0.05 * ring(f, 125, 1, 4, 0.8) : 9);
/** the light sweeping over the hat of the hook -0.2..1.2, off = -9 */
export const sheenAt = (f: number): number => { const id = shotAt(f).id; return id === 1 && f > 1 && f < 17 ? -0.2 + (f - 1) / 11.4 : id === 10 && f > 384 && f < 397 ? -0.2 + (f - 384) / 9 : -9; };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "baker" | "rosa" | "opa" | "nils" | "mimi";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "baker", "rosa", "opa", "nils", "mimi"], ALL: Who[] = FOLKS;
export const SIZE: Record<Who, number> = { bean: 1, baker: 0.96, rosa: 0.96, opa: 0.95, nils: 0.92, mimi: 0.97 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id;
  if (w === "bean") switch (id) {
    case 1: case 18: return at0("shop", 0, 0, 0); case 2: return at0("bridge", 0, 0, 0); case 3: return at0("quay", -0.46 + 0.02 * smooth((f - 83) / 6), 0, 0); case 4: return at0("shop", 0.0, 0, 0);
    case 9: return at0("burst", 0, 0, 0); case 10: return at0("store", -0.375, 0, 0); case 13: return at0("walk", 0, 0, 0); case 15: return at0("wide", -0.62, 0, -0.2); case 17: return at0("shop", -0.36, 0, 0); default: return undefined;
  }
  if (w === "baker" && [1, 4, 18].includes(id)) return at0("shop", -0.66, 0.2, -1.66);
  if (id === 2) { const i = ["mimi", "opa", "baker", "rosa", "nils"].indexOf(w); return at0("bridge", (i - 2) * 0.77, DECK.y, DECK.z); }
  if (id === 15) { const q: Partial<Record<Who, V3>> = { rosa: [0.1, 1.46, -7.4], opa: [-1.15, 1.46, -7.4], nils: [1.35, 1.46, -7.4] }; const v = q[w]; return v ? at0("wide", ...v) : undefined; }
  return undefined;
};
export const inShot = (id: number): Who[] => FOLKS.filter((w) => placeOf(w, SHOTS[id - 1].a) !== undefined);
/** who wears the hat */
export const hatOn = (w: Who, f: number): number => { const id = shotAt(f).id; return w === "bean" && (id === 4 || (id === 10 && f < BEAT.lands)) ? 0 : 1; };
export const growOf = (w: Who, f: number) => (w === "baker" && shotAt(Math.max(0, Math.min(TOTAL - 1, Math.floor(f + 1e-3)))).place === "shop" ? 0.77 : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** solid stand-ins that throw the long shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => { const out: { p: V3; w: number; h: number }[] = [], o = otterAt(f), b = bossAt(f); if (o && shotAt(f).id !== 5) out.push({ p: at(o.p, 0, o.hop, -0.05), w: 0.26 * o.s, h: 0.8 * o.s }); if (b && b.s > 0.9) out.push({ p: at(b.p, 0, b.hop, -0.05), w: 0.42, h: 1.4 }); return out; };
const EV_LIT = ["LIGHTotter", "LIGHTbaker", "LIGHTbirds", "LIGHTlion", "LIGHTmoon"];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.hat, kick: 0.3, id: "hatbounce", in: [1] }, { f: BEAT.whip, kick: 0, id: "whip", in: [1] }, { f: BEAT.allTurn, kick: 0, id: "allturn", in: [2] }, { f: BEAT.everyone, kick: 1.3, id: "EVERYONE", in: [2] }, { f: BEAT.tip, kick: 0.3, id: "hatstip", in: [2] },
  { f: BEAT.nose, kick: 0, id: "nosetonose", in: [3] }, { f: BEAT.otterBlink, kick: 0, id: "otterblink", in: [3] }, { f: BEAT.birdUp, kick: 0.5, id: "BIRDPOPS", in: [3] },
  { f: BEAT.nope, kick: 0.9, id: "NOPE", in: [4] }, { f: BEAT.rewind, kick: 0, id: "rewind", in: [4] }, ...LITS.map((f, i) => ({ f, kick: 0.3, id: EV_LIT[i], in: [4] })),
  { f: BEAT.always, kick: 0.7, id: "ALWAYS", in: [5] }, { f: BEAT.portraitLooks, kick: 0.2, id: "portraitlooks", in: [5] }, { f: BEAT.portraitBlink, kick: 0, id: "portraitblink", in: [5] },
  ...BEAT.bins.map((f, i) => ({ f, kick: i === 2 ? 1.1 : 0.4, id: "BUMP" + (i + 1), in: [6] })), { f: BEAT.lidSlam, kick: 0.5, id: "LIDSLAM", in: [6] }, ...BEAT.binsClose.map((f, i) => ({ f, kick: 0.45, id: "BINS" + (i + 1), in: [7] })),
  ...Array.from({ length: chainN }, (_, i) => ({ f: Math.round(BEAT.chain + i * BEAT.chainStep), kick: 0.25, id: "chain" + (i + 1), in: [8] })), { f: BEAT.stuffed, kick: 0.7, id: "STUFFED", in: [8] },
  ...BEAT.peeks.map((f, i) => ({ f, kick: 0.1, id: "peek" + (i + 1), in: [9] })), { f: BEAT.burst, kick: 1.9, id: "OVERFLOW", in: [9] },
  { f: BEAT.sees, kick: 0, id: "seeshat", in: [10] }, { f: BEAT.wiggle, kick: 0, id: "hatwiggles", in: [10] }, { f: BEAT.leap, kick: 0, id: "hatleaps", in: [10] }, { f: BEAT.lands, kick: 0.9, id: "HATLANDS", in: [10] }, { f: BEAT.clap, kick: 0, id: "hatsclap", in: [10] },
  { f: BEAT.carpet, kick: 0, id: "carpet", in: [11] }, { f: BEAT.board, kick: 0, id: "boardturns", in: [12] }, { f: BEAT.boardIn, kick: 0.8, id: "VIP", in: [12] }, { f: BEAT.melt, kick: 0, id: "MELT", in: [12] },
  { f: BEAT.spot1, kick: 1.0, id: "SCREAM1", in: [13] }, { f: BEAT.spot2, kick: 0.9, id: "SCREAM2", in: [13] }, ...BEAT.alarm.map((f, i) => ({ f, kick: 0.6 + 0.4 * i, id: "ALARM" + (i + 1), in: [14] })),
  { f: BEAT.world, kick: 0, id: "world", in: [15] }, { f: BEAT.nod, kick: 0, id: "hatsnod", in: [15] }, { f: BEAT.turn, kick: 0, id: "bossturns", in: [16] }, { f: BEAT.turned, kick: 0.5, id: "BOSSHAT", in: [16] }, { f: BEAT.did, kick: 1.2, id: "DID", in: [16] }, { f: BEAT.peep, kick: 0.2, id: "binpeeps", in: [16] },
  { f: BEAT.bow, kick: 0.2, id: "bow", in: [17] }, { f: BEAT.otterTurns, kick: 0, id: "otterturns", in: [17] }, { f: BEAT.otterFaces, kick: 0.6, id: "OTTERBOW", in: [17] }, { f: BEAT.hatTurns, kick: 0, id: "hatturns", in: [17] }, { f: BEAT.home, kick: 0, id: "home", in: [18] },
];
export const lookMix = (f: number): [Look, Look, number] => [shotAt(f).look, shotAt(f).look, 0];
export const shadeOf = (w: Who, f: number): number => { const id = shotAt(f).id; return w === "baker" && [1, 4, 18].includes(id) ? shadeAt(f, 1) : 0; };
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; /** hat on 0 / 1, its light sweep, the bow 0..1 and where it sits round the crown (rad, 0 = the front) */ hat: number; sheen: number; bow: number; bowA: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, hat: 1, sheen: -9, bow: 0, bowA: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** THE STRUT: chest out, chin up, eyes half closed with pride; one step a beat; k = how big */
const strut = (o: Pose, f: number, f0: number, k = 1, lift = 0.075) => { const w = (f - f0) / BEAT_P, s = Math.sin(w * Math.PI), c = Math.abs(Math.sin(w * Math.PI)); o.lR = [0, lift * Math.max(0, s) * k]; o.lL = [0, lift * Math.max(0, -s) * k]; o.hop += 0.026 * c * k; o.lean += 0.055 * Math.sin(w * Math.PI + 0.35) * k; o.tilt += -0.05 * s * k; o.sq += (0.03 - 0.055 * Math.pow(1 - c, 3)) * k; o.aR = [0.04 * Math.max(0, s) * k, 0.03 * Math.max(0, s) * k]; o.aL = [0.04 * Math.max(0, -s) * k, 0.03 * Math.max(0, -s) * k]; o.hatR += 0.03 * s * k; };
/** THE HOOK as he lives it (g < 0 = the last frames of the film): beaming, rocking with pride */
const proud = (o: Pose, g: number) => { const b = Math.abs(Math.sin((g / (2 * BEAT_P)) * Math.PI)), w = Math.sin((g / (2 * BEAT_P)) * Math.PI); o.hop = 0.014 * b; o.sq = 0.014 + 0.022 * b; o.lean = 0.035 * w; o.tilt = -0.05 - 0.045 * w; o.turn = 0.1 + 0.1 * w; o.hatR = 0.03 * w; o.mouth = "grin"; o.mk = 1.6; o.brow = 6; o.blush = 1.5; o.eyeK = 0.5; o.wet = 0.5; o.pupil = 1.12; o.look = [0, -0.06]; o.shrug = 0.02 * b; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273); o.hat = hatOn("bean", f); o.sheen = sheenAt(f);
  if (id === 1) { proud(o, f); const g = f - BEAT.hat, c = smooth((f - 14) / 4) * (g < 0 ? 1 : 0), n = smooth((f - 28) / 3); o.look = [T(f, [[0, 0], [3, 0], [6, 0], [28, 0], [31, 0.85]]), T(f, [[0, -0.06], [4, -0.06], [7, -0.9], [13, -0.9], [16, 0], [31, 0]])]; o.sq += -0.07 * c + (g >= 0 ? ring(f, BEAT.hat, 0.09, 5, 0.8) : 0); o.hop += g >= 0 ? 0.03 * Math.sin(clamp01(g / 9) * Math.PI) : 0; o.hatY = g >= 0 ? 0.03 * Math.sin(clamp01((g - 1) / 9) * Math.PI) : 0; o.hatR += g >= 0 ? 0.05 * Math.exp(-g / 6) * Math.sin(g * 0.8) : 0; o.happy = f > 19 && f < 27 ? 1 : 0; if (n > 0) { o.mouth = "smile"; o.mk = 0.8; o.brow = 6 + 5 * n; o.turn = 0.1 + 0.5 * n; o.happy = 0; } lids(o, lidEnv(f, 14.5, 1.2, 0.6, 1.2)); return o; }
  if (id === 2) { const g = f - BEAT.everyone, a = smooth((f - 40) / 5); o.turn = T(f, [[35, 0.6], [40, 0.6], [44, -0.62], [50, -0.62], [54, 0.0], [64, 0], [67, 0.62], [71, 0.62], [74, -0.5], [79, -0.5], [82, 0]]); o.look = [T(f, [[35, 0.8], [40, 0.8], [44, -0.9], [50, -0.9], [54, 0], [64, 0], [67, 0.9], [71, 0.9], [74, -0.9], [79, -0.9], [82, 0]]), T(f, [[40, 0], [44, -0.35], [50, -0.35], [54, 0], [64, 0], [67, -0.3], [79, -0.3], [82, 0]])]; o.mouth = f < 42 ? "smile" : f < 53 ? "flat" : f < 66 ? "o" : "wobble"; o.mk = 1; o.brow = 6 + 7 * a + (g > 0 ? 2 : 0); o.eyeK = 0.3 + (g >= -1 ? 0.75 : 0.2 * a); o.pupil = g >= -1 ? 0.62 : 0.9; o.hop = g >= 0 ? 0.085 * Math.sin(clamp01(g / 9) * Math.PI) : 0; o.sq = -0.08 * smooth((f - 51) / 3) * (g < 0 ? 1 : 0) + (g >= 0 ? 0.12 * Math.exp(-g / 6) * Math.cos(g * 0.75) : 0); o.hatY = g >= 0 ? 0.13 * Math.sin(clamp01((g - 1) / 10) * Math.PI) : 0; o.hatR = g >= 0 ? 0.12 * Math.exp(-g / 7) * Math.sin(g * 0.7) : 0; o.aR = o.aL = [0.1 * (g >= 0 ? Math.exp(-g / 12) : 0), 0.06 * (g >= 0 ? Math.exp(-g / 12) : 0)]; o.worry = 5 * smooth(g / 3); o.tilt = 0.04 * Math.sin(f * 0.3) * smooth((f - 64) / 4); o.shrug = 0.03 * smooth((f - 64) / 4); return o; }
  if (id === 3) { const a = smooth((f - 83) / 5), b = smooth((f - 92) / 4), c = smooth((f - 106) / 3); o.turn = 0.72; o.lean = 0.015 * a + 0.03 * b - 0.05 * c + 0.006 * Math.sin(f * 0.7); o.bend = 0.03 * a - 0.03 * c; o.tilt = 0.02 + 0.05 * b - 0.05 * c; o.look = [0.92, T(f, [[104, 0], [107, -0.7], [113, -0.7], [116, 0]])]; lids(o, 0.36 * (1 - c)); o.lidL = 0.5 * (1 - c); o.bL = -8 * (1 - c); o.bR = 10; o.brow = -5 + 14 * c; o.mouth = f < 105 ? "crook" : "o"; o.mk = f < 105 ? 0.95 : 0.8; o.sq = -0.03 * a + ring(f, 93, 0.05, 4, 0.85) + ring(f, 106, 0.08, 4, 0.85); o.blush = 1.3; o.shrug = 0.03 * b * (1 - c); o.hatY = 0.06 * Math.sin(clamp01((f - 106) / 9) * Math.PI); o.eyeK = 0.7 * c; o.pupil = 1 - 0.3 * c; return o; }
  if (id === 4) { strut(o, f, 121, 1, 0.05); o.pitch = -0.55; o.happy = f > 126 && f < 148 ? 1 : 0; lids(o, 0.45); o.brow = 9; o.mouth = "purse"; o.mk = 1; o.turn = 0.28 * Math.sin((f - 121) * 0.16); if (f >= 148) { lids(o, lidEnv(f, 148, 1, 1, 1.5)); o.look = [0, 0]; o.mouth = "smile"; o.mk = 0.9; } return o; }
  if (id === 9) {
    const g = f - BEAT.burst, a = smooth((f - 299) / 22), j = 0.016 * a * Math.sin(f * 1.5) * (g < 0 ? 1 : 0); if (g < 0) { o.cheek = a; o.eyeK = 0.4 + 0.7 * a; o.pupil = 1 - 0.4 * a; o.cross = 0; o.look = [T(f, [[299, 0], [303, -0.8], [306, -0.8], [308, 0.8], [311, 0.8], [313, 0], [323, 0]]), T(f, [[299, 0], [303, -0.7], [311, -0.7], [314, 0]])]; o.mouth = "purse"; o.mk = 0.7; o.brow = 8 + 6 * a; o.worry = 8 * a; o.lean = j; o.tilt = -1.5 * j; o.sq = 0.05 * a - 0.07 * smooth((f - 317) / 5); o.hatY = 0.05 * a + 0.03 * a * Math.abs(Math.sin(f * 1.1)); o.hatR = 0.05 * a * Math.sin(f * 1.1); o.shrug = 0.04 * a; o.blush = 1.2 + 0.8 * a; return o; }
    const e = Math.exp(-g / 9); o.eyeK = 1.05; o.pupil = 0.55; o.mouth = f < 342 ? "o" : "wobble"; o.mk = 1; o.brow = 14; o.worry = 7; o.look = [T(f, [[336, 0], [339, -0.8], [344, -0.8], [347, 0.8], [351, 0.8], [354, 0]]), T(f, [[336, 0], [339, -0.6], [351, -0.6], [354, 0]])]; o.hatY = T(f, [[323, 0.05], [327, 0.5], [331, 0.38], [337, 0.47], [343, 0.4], [349, 0.46], [356, 0.41]]); o.hatR = 0.13 * Math.sin(g * 0.5) * (0.5 + 0.5 * e); o.sq = 0.15 * e * Math.cos(g * 0.7) + 0.01 * Math.sin(f * 1.4); o.hop = 0.05 * Math.sin(clamp01(g / 9) * Math.PI); o.aR = o.aL = [0.1, 0.08]; o.shrug = 0.03; o.lean = 0.012 * Math.sin(f * 1.1); o.blush = 1.2; return o; }
  if (id === 10) { const g = f - BEAT.lands, k = smooth((f - 360) / 3); if (g < 0) { o.turn = 0.62 - 0.45 * smooth((f - 374) / 5); o.look = [T(f, [[356, 0], [360, 0], [363, 0.92], [374, 0.92], [379, 0.3]]), T(f, [[363, 0], [373, 0], [378, -0.9]])]; o.mouth = f < 362 ? "smile" : "o"; o.mk = 0.55; o.eyeK = 0.3 + 0.6 * k; o.wet = k; o.pupil = 1.2; o.brow = 7 + 5 * k; o.lean = 0.05 * k * (1 - smooth((f - 374) / 4)); o.sq = ring(f, 362, 0.05, 4, 0.85) - 0.07 * smooth((f - 377) / 4); o.blush = 1.3; o.hop = 0.02 * Math.abs(Math.sin((f - 362) * 0.5)) * k * (f < 374 ? 1 : 0); return o; }
    proud(o, f - 382); o.sq += ring(f, BEAT.lands, -0.15, 4, 0.8); o.hatR += 0.06 * Math.exp(-g / 5) * Math.sin(g * 0.9); o.look = [0, T(f, [[382, -0.8], [387, -0.8], [390, 0]])]; o.happy = f > 391 ? 1 : 0; lids(o, g < 2 ? 0.9 : 0); return o; }
  if (id === 13) { strut(o, f, 452, 1 - 0.75 * Math.max(win(f, 468, 480, 2, 3), win(f, 480, 490, 1, 3)), 0.09); o.pitch = -0.2; const s1 = win(f, 468, 479, 2, 3), s2 = smooth((f - 480) / 2); o.brow = 8 + 5 * Math.max(s1, s2); lids(o, 0.4 * (1 - Math.max(s1, s2))); o.mouth = f < 469 ? "grin" : f < 478 ? "o" : f < 481 ? "smile" : "o"; o.mk = 1; o.turn = 0.3 + 0.2 * s1 - 0.85 * s2; o.look = [f < 466 ? 0.4 : f < 479 ? 0.9 : -0.9, 0.05]; o.eyeK = 0.8 * Math.max(s1, s2); o.pupil = 1 - 0.35 * Math.max(s1, s2); o.sq += ring(f, BEAT.spot1, 0.07, 4, 0.85) + ring(f, BEAT.spot2, 0.07, 4, 0.85); return o; }
  if (id === 15) { const w = Math.sin((f - 530) * 0.145); o.turn = 0.42; o.look = [T(f, [[530, 0.8], [544, 0.8], [547, 0], [560, 0], [563, 0.8]]), 0]; o.mouth = f < 546 ? "crook" : "smile"; o.mk = 0.9; o.brow = 6; o.lean = 0.015 * w; o.tilt = 0.03 * w; o.hatY = nodAt(f); lids(o, Math.max(0.15, lidEnv(f, 546, 1.2, 1, 1.5), lidEnv(f, 568, 1.2, 1, 1.5))); o.shrug = 0.035 * win(f, 549, 562, 3, 4); return o; }
  if (id === 17) { const g = f - 622, a = smooth((f - 636) / 2.5), h = smooth((f - BEAT.hatTurns) / 5); proud(o, f - 622); o.turn = 0.12 + 0.55 * a; o.tilt = -0.06 - 0.03 * Math.sin(g * 0.3); lids(o, 0.42 * (1 - a)); o.brow = 9 + 5 * a; o.look = [0.9 * a, 0]; o.happy = f > 625 && f < 634 ? 1 : 0; o.eyeK = 0.3 + 0.6 * a; o.pupil = 1.1 - 0.4 * a; if (a > 0.3) { o.mouth = f < 642 ? "o" : "crook"; o.mk = 0.7; } o.sq += ring(f, BEAT.bow, 0.06, 4, 0.85) + ring(f, 636, 0.06, 4, 0.85); o.bow = 1; o.bowA = -Math.PI * h; o.hatR += 0.05 * Math.sin(h * Math.PI); o.hatY = 0.05 * Math.sin(h * Math.PI); return o; }
  if (id === 18) { const g = f - TOTAL, k = smooth((f - 645) / 8), q = P0(p); proud(q, g); Object.assign(o, q, { p: [...p] as V3 }); o.sheen = -9; const w = Math.sin(clamp01((f - 645) / 7) * Math.PI); o.hop += 0.05 * w; o.sq += ring(f, 651, -0.04, 2, 1) * (1 - smooth((f - 651) / 3)) - 0.05 * (1 - k); o.happy = f < 650 ? 1 : 0; o.hatY = 0.04 * w; return o; }
  return o;
};
/** the people of the town: they go about their day, then all at once they look round */
const folkAct = (w: Who, f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, i = FOLKS.indexOf(w), br = Math.sin((f / BEAT_P) * Math.PI + i * 1.1); o.sq = 0.012 * br; o.lean = 0.012 * br; o.mouth = "smile"; o.mk = 0.8; o.brow = 2; lids(o, lidEnv(f, 20 + 40 * Math.round((f - 20) / 40) + (i * 7) % 20, 1, 1, 1.5));
  if (id === 2) { const d = BEAT.allTurn + Math.abs(i % 5 - 2) * 0.8, k = smooth((f - d) / 2.5), s = [1, -1, 1, -1, 1, -1][i], [h, q] = hopS(f, d, 7, 0.09, 2), [h2, q2] = hopS(f, BEAT.tip + (i % 5), 7, 0.05, 2); o.turn = 0.8 * s * (1 - k); o.look = [0.85 * s * (1 - k), 0]; o.hop = h + h2; o.sq += q + q2; o.eyeK = 0.6 * k * (1 - smooth((f - 64) / 5)); o.brow = 2 + 7 * k * (1 - 0.5 * smooth((f - 64) / 5)); o.mouth = f < d ? "flat" : "grin"; o.mk = 1.2; o.hatY = 0.12 * Math.sin(clamp01((f - d - 1) / 9) * Math.PI) + 0.11 * Math.sin(clamp01((f - BEAT.tip - (i % 5) - 1) / 8) * Math.PI); return o; }
  if (id === 1 || id === 18) { o.turn = 0.6; o.look = [0.7, 0]; lids(o, 0.35); return o; }
  if (id === 4) { const k = litK(f, 1), [h, q] = litHop(f, 1); o.turn = 0.6 * (1 - k); o.look = [0.7 * (1 - k), 0]; o.hop = h; o.sq += q; o.hatY = h; o.mouth = k > 0.5 ? "grin" : "smile"; o.brow = 2 + 5 * k; return o; }
  if (id === 15) { o.turn = [0, 0.6, -0.5, 0.5, -0.4, 0][i]; o.look = [o.turn > 0 ? 0.7 : -0.7, 0]; o.hatY = nodAt(f, i); return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? (who === "bean" ? beanAct(f, p) : folkAct(who, f, p)) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.19];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 3, 3);

// ---------------- palette ----------------
export const HA_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  hat: "#ffdc1e", hatHi: "#fff08c", hatDk: "#ffb41c", band: "#2b4fd0", bandDk: "#1a2f8c", bow: "#8d3ee0", bowDk: "#5a1fa4", bowHi: "#c08af8",
  cobalt: "#2b4fd0", cobaltDk: "#1b3190", coral: "#ff6a4e", coralDk: "#c23c3c", green: "#12805c", greenDk: "#0a4a48", rust: "#b8402a", rustDk: "#742224", shoe: "#33244c", shoeDk: "#1c1230", teal: "#1a9a9a", tealDk: "#0e5a68", plum: "#7a3a94", plumDk: "#4a2064", pink: "#f07a9a", pinkDk: "#b44470", sky: "#5a9ae8", skyDk: "#345eb0",
  suit: "#26357e", suitDk: "#141c50", skinB: "#f8c8a8",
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
/** a full figure with his feet at .74 */
const FULL = (f: number, p: V3, w: number, yaw = 0, o: { sx?: number; ease?: CK["ease"]; cy?: number; fy?: number } = {}) => FR(f, p, w, o.fy ?? 0.742, 40, yaw, { hy: 0, cy: o.cy ?? 1.0, sx: o.sx, ease: o.ease });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, yaw1 = yaw): CK[] => [FR(a, o, w0, fy, 40, yaw, r), FR(b, o, w1, fy, 40, yaw1, { ...r, ease: "push" })];
/** the camera of the hook = the end of the film */
/** the camera of the hook = the end of the film */
const CAM1 = (f: number, w: number, yaw = 0, ease?: CK["ease"]) => FR(f, C(0), w, 0.525, 40, yaw, { hy: 1.3, cy: 1.2, ease });
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.21, 0), CAM1(29, 1.18, 0, "push"), CAM1(35, 1.24, -24, "dive")],
  2: [FR(35, PL.bridge, 1.7, 0.585, 40, 24, { hy: 1.3, cy: 1.5 }), FR(42, PL.bridge, 2.05, 0.6, 40, 0, { hy: 1.3, cy: 1.5, ease: "hit" }), FR(83, PL.bridge, 1.98, 0.6, 40, 0, { hy: 1.3, cy: 1.5, ease: "lin" })],
  3: Q2(83, 121, at(PL.quay, -0.05, 0, 0), 1.6, 1.55, 0.5, 0, { hy: 1.3, cy: 1.25 }),
  4: Q2(121, 156, C(0), 1.62, 1.58, 0.525, 3, { hy: 1.3, cy: 1.45 }, -3),
  5: Q2(156, 186, PL.museum, 1.62, 1.5, 0.45, 0, { hy: 1.3, cy: 1.3 }),
  6: [FULL(186, PL.club, 1.72, 0, { cy: 1.3, fy: 0.728 }), FULL(194, PL.club, 1.98, 0, { cy: 1.3, fy: 0.728, ease: "hit" }), FULL(235, PL.club, 1.94, 0, { cy: 1.3, fy: 0.728, ease: "lin" })],
  7: [FULL(235, PL.club, 1.92, 8, { cy: 1.0, fy: 0.728 }), FULL(262, PL.club, 1.86, 5, { cy: 1.0, fy: 0.728, ease: "push" })],
  8: [FULL(262, PL.club, 1.95, -20, { cy: 1.45, fy: 0.728 }), FULL(299, PL.club, 1.84, -14, { cy: 1.45, fy: 0.728, ease: "push" })],
  9: [FR(299, PL.burst, 1.3, 0.52, 40, 0, { hy: 1.3, cy: 1.1 }), FR(322, PL.burst, 1.22, 0.53, 40, 0, { hy: 1.3, cy: 1.1, ease: "push" }), FR(329, PL.burst, 1.78, 0.55, 40, 0, { hy: 1.3, cy: 1.1, ease: "hit" }), FR(356, PL.burst, 1.7, 0.55, 40, 0, { hy: 1.3, cy: 1.1, ease: "lin" })],
  10: Q2(356, 399, PL.store, 1.62, 1.54, 0.525, -7, { hy: 1.3, cy: 1.25 }, -3),
  11: [FULL(399, PL.club, 1.75, 0, { cy: 0.75, fy: 0.72 }), FULL(420, PL.club, 1.6, 0, { cy: 0.75, fy: 0.72, ease: "push" })],
  12: [FULL(420, PL.club, 2.02, 6, { cy: 1.05, fy: 0.728 }), FULL(452, PL.club, 1.96, 3, { cy: 1.05, fy: 0.728, ease: "push" })],
  13: Q2(452, 490, PL.walk, 1.74, 1.68, 0.49, 6, { hy: 1.3, cy: 1.2 }, 2),
  14: [FULL(490, PL.club, 2.05, 0, { cy: 0.85, fy: 0.728 }), FULL(530, PL.club, 1.98, 0, { cy: 0.85, fy: 0.728, ease: "lin" })],
  15: [FR(530, at(PL.wide, 0.05, 0, 0), 2.5, 0.545, 40, 0, { hy: 1.3, cy: 1.75 }), FR(576, at(PL.wide, 0.05, 0, 0), 2.38, 0.545, 40, 0, { hy: 1.3, cy: 1.75, ease: "push" })],
  16: [FULL(576, PL.club, 1.95, 7, { cy: 1.0, fy: 0.728 }), FULL(622, PL.club, 1.82, 3, { cy: 1.0, fy: 0.728, ease: "push" })],
  17: Q2(622, 645, C(0.02), 1.6, 1.54, 0.525, -8, { hy: 1.3, cy: 1.15 }, -5),
  18: [CAM1(645, 1.27, 0), CAM1(TOTAL, 1.21, 0, "push")],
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
export const rollAt = (_f: number): number => 0;
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1], O = originOf(s.place); return { cInf: 0, focus: at(O, 0, 1.2, 0), grade: s.place === "club" ? 0.5 : 0.62 }; };
