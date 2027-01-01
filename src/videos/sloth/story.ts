// "Sloth beats dolphin" (SlothShort). Bean Stories short, timed to words.ts. TOTAL 612 frames (20.4 s); the mix is exactly MIX_SAMPLES = 979200 samples at 48 kHz.
//
// THE PICTURE IDEA: THE LAZIEST CHAMPION IN THE WORLD. A huge overblown sports show under water, THE BREATH CUP: a vain boxy cobalt DOLPHIN tries terribly hard (his face changes colour in clean squares), a broad mossy SLOTH does not know that he is in a contest.
//   RUNNING JOKE: a tiny fish family moves in on the sloth: looks, doormat, little windows with light, mailbox, a whole boxy house. TWIST: he did not win on purpose, he FORGOT to come up (the board TO DO: 1. GO UP). LAST LAUGH: he rises a hand's width, thinks, sinks back = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, slothAt, dolphinAt, fishAt, heartAt, lunchAt, boardsAt, clockAt, tintAt, runAt, EVENTS, poseAt (BEAN), CAMS. Picture and sound both read it: `node out/sloth/cues.mjs [out.json]`.
// PLACES: y = 0 is the floor of each place (.73 of the height); the dark strip under the caption is fixed to the lens (.735) or is the front of BEAN's desk.
// SAFETY + gates: projects/sloth-short/SLOTH_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 612;
export const MIX_SAMPLES = 979200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["HE BEATS A", false]], 92], [[["DOLPHIN?!", true]], 128]];
export const HOOK_OUT = 91, HOOK_TOP = 0.118, HOOK_X = 0.5, HOOK_BACK = 603;
export const HOOK_PULSE = [17, WF.dolphin];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 612 frames = 51 beats of 12 frames (150 bpm); beat k starts at sample k * 19200 */
export const BEATS = 51, LOOP_N = 24;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  bandPop: 8, fishCome: 6, fishStop: 18, blink0: 24, sideEye: 37, fishHop: 31,
  patch: 54, score: WF.dolphin,
  clock0: 92, clock10: 129, crouch: 127, shoot: 131,
  burst: WF.ten, peak: 143, landed: 149, relief: 152,
  roll0: 165, mat: 173, windows: 181, forty: WF.forty, mailbox: 197, settle: 203,
  hectic: [211, 219, 227, 235, 243] as const, brake: WF.heart, slow: 253, third: WF.third, beat2: 289, nod: 277,
  ferry: 305, three: WF.water, land0: 357, stop: WF.land, bench: 373, shadow: 370,
  day1: 391, lunchHop: [395, 401, WF.lunch] as const, dusk1: 411, day10: 429, day30: WF.month, picture: 461,
  prize: 473, cupGlint: 480, heads: 487, dive0: 493, dive1: 509,
  todo0: 517, todo: WF.forgot, todo2: 548, up: WF.up,
  rise0: 578, rise1: 588, fanfare: 588, sink0: 600, sink1: 609, bubble: 582, bubbleOff: 609, endF: TOTAL,
} as const;

export type Look = "gold" | "storm" | "petrol" | "peach";
export type Place = "arena" | "close" | "clock" | "raft" | "forty" | "heart" | "heartb" | "swim" | "land" | "lunch" | "prize" | "todo";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 52, "petrol", "arena"),       // A SLOTH can hold its breath...
  S(2, 52, 92, "gold", "close"),        // longer than a DOLPHIN!
  S(3, 92, 137, "petrol", "clock"),     // The dolphin needs air after
  S(4, 137, 164, "peach", "raft"),      // TEN minutes...
  S(5, 164, 209, "petrol", "forty"),    // the sloth? FORTY!
  S(6, 209, 239, "gold", "heart"),      // Because he slows his
  S(7, 239, 265, "gold", "heart"),      // HEART... to a
  S(8, 265, 305, "storm", "heartb"),    // THIRD of its speed!
  S(9, 305, 357, "petrol", "swim"),     // He is even faster in WATER...
  S(10, 357, 388, "peach", "land"),     // than on LAND!
  S(11, 388, 426, "gold", "lunch"),     // And one LUNCH...
  S(12, 426, 442, "gold", "lunch"),     // takes him a
  S(13, 442, 473, "storm", "lunch"),    // whole MONTH!
  S(14, 473, 516, "peach", "prize"),    // So how did he beat the dolphin?
  S(15, 516, 547, "petrol", "todo"),    // He just FORGOT...
  S(16, 547, 577, "petrol", "todo"),    // to come UP!
  S(17, 577, 588, "petrol", "forty"),   // he begins to rise
  S(18, 588, 599, "peach", "raft"),     // BEAN's fanfare face
  S(19, 599, TOTAL, "petrol", "arena"), // = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT (allowed .74 - .81) */
export const CAP = 0.786;
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CAP]);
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
export const C0 = 0, hookSide = (_f: number) => false;
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = (f: number) => f;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const stepOf = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** a plain jump arc from f0 (n frames, h high) with a crouch before and a squash after: [height, squash] */
export const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };

// ---------------- THE PLACES (WORLD metres) ----------------
export const HEAD_Y = 1.3;
/** the height of the top edge of BEAN's desk (m) */
export const TY = 0.583;
const PN: Place[] = ["arena", "close", "clock", "raft", "forty", "heart", "heartb", "swim", "land", "lunch", "prize", "todo"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 400, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
const T = k1;
/** the film's own clock over the loop: the last frames lead into the first */
export const loopG = (f: number) => (f >= 577 ? f - TOTAL : f);
const sn = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
const trem = (f: number, a: number) => a * (Math.sin(f * 2.3) + 0.5 * Math.sin(f * 3.7 + 1));
/** a thing that drops in from above onto f0 */
const dropIn = (f: number, f0: number, from = 1.6, d = 6) => T(f, [[f0 - d, from], [f0, -0.03], [f0 + 2, 0.018], [f0 + 4, 0]]);

// ================================================================ THE WORLD'S CLOCKS ================================================================
/** the big clock: seconds of held breath (true for what the picture shows) */
export const clockAt = (f: number): number => { const { id } = shotAt(f), B = BEAT; if (id === 3) return 60 * l1(f, [[B.clock0, 4.2], [B.clock10, 10], [140, 10]]); if (id === 4) return 600; if (id === 5 || id >= 17) return 60 * l1(f, [[B.roll0, 10], [B.forty, 40], [210, 40]]); return 2400; };
export const mmss = (s: number) => { const q = Math.round(s); return `${String(Math.floor(q / 60)).padStart(2, "0")}:${String(q % 60).padStart(2, "0")}`; };
/** the light outside: [colour, how strong (multiply)] */
export const tintAt = (f: number): [string, number] => {
  const id = shotAt(f).id, hx = (a: string, b: string, u: number) => { const A = parseInt(a.slice(1), 16), Z = parseInt(b.slice(1), 16), m = (s: number) => Math.round(((A >> s) & 255) + (((Z >> s) & 255) - ((A >> s) & 255)) * u); return "#" + ((1 << 24) + (m(16) << 16) + (m(8) << 8) + m(0)).toString(16).slice(1); };
  const run = (K: [number, string][]): [string, number] => { if (f <= K[0][0]) return [K[0][1], 1]; for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return [hx(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / (K[i + 1][0] - K[i][0]))), 1]; return [K[K.length - 1][1], 1]; };
  if (id === 5) return run([[164, "#ffffff"], [168, "#ffffff"], [173, "#ffb07a"], [178, "#a8b0f8"], [182, "#a8b0f8"], [187, "#ffd6b0"], [192, "#ffffff"]]);
  if (id === 7) return run([[239, "#ffffff"], [248, "#ffe0c4"], [265, "#e8b8d0"]]);
  if (id === 11) return run([[388, "#ffffff"], [407, "#ffffff"], [412, "#ffb890"], [417, "#9aa2f0"], [426, "#9aa2f0"]]);
  if (id === 12) return run([[426, "#ffffff"], [431, "#ffffff"], [436, "#9ca4f0"], [440, "#ffe0c0"]]);
  return ["#ffffff", 0];
};
/** daylight outside the cafeteria windows 0 night .. 1 day */
export const dayAt = (f: number): number => { const { id } = shotAt(f); return id === 11 ? T(f, [[406, 1], [416, 0]]) : id === 12 ? T(f, [[430, 1], [435, 0], [437, 0], [441, 1]]) : 0.5 + 0.5 * Math.cos((f - 442) * 0.42) * (f < 457 ? 1 : 0) + (f < 457 ? 0 : 0.5); };
/** metres the scenery has run by: in the water it rushes, on LAND it stops dead */
export const runAt = (f: number): number => { const { id } = shotAt(f); if (id === 9) return 0.085 * (f - 305); if (id === 10) return 0.085 * Math.min(f - 357, BEAT.stop - 357) + swing(f, BEAT.stop, -0.05, 3, 0.9); if (id >= 11 && id <= 13) return 0.006 * (f - 388); return 0; };
export const SPEED = 0.006;

// ================================================================ THE SLOTH ================================================================
/** p = the floor under him; s = size (1.16 high, 1.1 broad at 1); ferry = he lies on his belly and glides; lid 0..1; look [-1..1, + = down]; turn -1..1 = his face slides round; home = [doormat, windows, mailbox, house] 0..1 (how far they are there); glow = the light in the windows; leaf = the leaf hat lifts (m), flap = it flutters; paw = his paws come up a little (m) */
export type Sloth = { p: V3; s: number; ferry: boolean; look: [number, number]; lid: number; lid2: number; brow: number; sq: number; roll: number; turn: number; tilt: number; mouth: "smile" | "grin" | "flat" | "o" | "crook"; home: [number, number, number, number]; glow: number; leaf: number; flap: number; paw: number; blush: number };
const SL = (f: number, p: V3, s: number, o: Partial<Sloth> = {}): Sloth => ({ p, s, ferry: false, look: [0, 0.1], lid: 0.62, lid2: 0.62, brow: 0, sq: 0.008 * cycSin(f, 0.5), roll: 0, turn: 0, tilt: 0.012 * cycSin(f, 0.25), mouth: "smile", home: [0, 0, 0, 0], glow: 0.3, leaf: 0, flap: 0.5 * cycSin(f, 0.5), paw: 0, blush: 0.5, ...o });
const blinkL = (o: { lid: number; lid2: number }, f: number, c: number, h: number, r: number, ...q: number[]) => { const k = Math.max(0, ...q.map((a) => lidEnv(f, a, c, h, r))); o.lid = Math.max(o.lid, k); o.lid2 = Math.max(o.lid2, k); };
/** his place in the two-shot of frame 0 */
export const HOME: [number, number, number] = [-0.4, 0, 0.87];
export const slothAt = (f: number): Sloth | null => {
  const { id, place: pl } = shotAt(f), B = BEAT, g = loopG(f);
  if (id === 1 || id === 19) { const o = SL(f, at0(pl, HOME[0], HOME[1], 0), HOME[2]);
    if (id === 1) { o.look = [T(f, [[0, 0], [B.sideEye, 0], [B.sideEye + 9, 0.85]]), T(f, [[0, 0.1], [B.sideEye, 0.1], [B.sideEye + 9, -0.4]])]; o.turn = T(f, [[B.sideEye, 0], [52, 0.5]]); blinkL(o, f, 5, 3, 6, B.blink0); o.flap += win(f, 8, 20, 3, 6) * sn(f, 0.9); o.mouth = "smile"; }
    else { const y = 0.085 * T(f, [[599, 1], [B.sink0, 1], [B.sink1, 0]]); o.p[1] += y; o.sq += ring(f, B.sink1, -0.03, 3, 0.8) * (1 - stepOf(f, 608, 611.5)); o.lid = o.lid2 = T(f, [[599, 0.5], [605, 1], [608, 1], [611, 0.66], [612, 0.62]]); o.flap += 0.7 * win(f, 599, 611, 2, 3); o.paw = 0.03 * y / 0.085; }
    void g; return o; }
  if (id === 3) { const o = SL(f, at0(pl, 0.63, 0, 0), 0.91); blinkL(o, f, 5, 4, 6, 108); o.tilt += 0.07 * T(f, [[96, 0], [112, 1], [126, 0.2]]); o.leaf = 0.05 * Math.sin(clamp01((f - B.shoot) / 9) * Math.PI); o.flap += swing(f, B.shoot, 2.2, 6, 0.8); o.sq += ring(f, B.shoot + 1, -0.035, 4, 0.8); return o; }
  if (id === 5) { const o = SL(f, at0(pl, 0, 0, 0), 0.94); const k = (q: number, d = 5) => T(f, [[q - d, 0.02], [q, 1.06], [q + 3, 0.98], [q + 5, 1]]) * (f < q - d ? 0 : 1); o.home = [k(B.mat), k(B.windows, 3), k(B.mailbox), 0]; o.glow = T(f, [[175, 0.3], [180, 1], [186, 1], [193, 0.5]]); for (const q of [B.mat, B.mailbox]) o.sq += ring(f, q, -0.03, 4, 0.8); o.sq += ring(f, B.forty, -0.02, 4, 0.8); o.look = [T(f, [[196, 0], [204, 0.5]]), 0.1]; blinkL(o, f, 6, 4, 7, 176); o.brow = 0.25 * T(f, [[B.forty, 0], [194, 1]]); o.tilt += 0.03 * ring(f, B.mailbox, 1, 5, 0.6); return o; }
  if (id === 17) { const u = T(f, [[B.rise0, 0], [B.rise1, 1]]), o = SL(f, at0(pl, 0, 0.1 * u, 0), 0.94, { home: [1, 1, 0, 1] }); o.lid = o.lid2 = T(f, [[577, 0.3], [588, 0.42]]); o.look = [0, -0.7]; o.sq += 0.03 * (1 - u) - 0.02; o.paw = 0.03 * u; o.mouth = "smile"; o.glow = 0.8; o.brow = 0.5; return o; }
  if (id === 9) { const o = SL(f, at0(pl, 0, 1.02 + 0.03 * sn(f - 305, 0.14), 0), 1.06, { ferry: true }); o.roll = 0.02 * sn(f - 305, 0.14, 1); o.flap = 1.1 * sn(f, 0.95); o.leaf = 0.012 + 0.01 * sn(f, 0.8); o.look = [0.35, 0]; o.paw = 0.5 + 0.5 * sn(f - 305, 0.3); blinkL(o, f, 4, 4, 5, 326); o.mouth = f > B.three ? "grin" : "smile"; o.brow = 0.4 * stepOf(f, B.three, B.three + 5); o.sq = ring(f, B.three, 0.03, 4, 0.8); o.home = [0, 1, 0, 0]; return o; }
  if (id === 10) { const k = stepOf(f, B.stop - 3, B.stop + 1), o = SL(f, at0(pl, -0.02 + swing(f, B.stop, 0.1, 4, 0.7), 0.9 - 0.045 * k, 0), 0.98, { ferry: true }); o.roll = -0.05 * win(f, B.stop - 2, B.stop + 9, 3, 6); o.flap = f < B.stop ? sn(f, 0.95) : swing(f, B.stop, 1.4, 5, 0.8); o.leaf = 0.05 * Math.sin(clamp01((f - B.stop) / 8) * Math.PI); o.look = [T(f, [[357, 0.35], [B.bench + 2, 0.35], [B.bench + 11, 0.9]]), T(f, [[B.bench, 0], [B.bench + 8, 0.5]])]; o.paw = f < B.stop ? 0.5 + 0.5 * sn(f - 305, 0.3) : 0.1 * T(f, [[374, 0], [380, 1], [388, 0]]); o.sq = 0.008 * cycSin(f, 0.5) + ring(f, B.stop, -0.05, 4, 0.8); blinkL(o, f, 3, 2, 4, 378); o.home = [0, 1, 0, 0]; o.mouth = "smile"; return o; }
  if (id === 14) { const o = SL(f, at0(pl, 0, 0, 0), 0.94, { home: [1, 1, 0, 1], glow: 0.9 }); blinkL(o, f, 3, 3, 4, 512); return o; }
  if (id === 15) { const o = SL(f, at0(pl, -0.36, 0, 0), 0.94, { home: [1, 1, 0, 1], glow: 0.8 }); o.look = [T(f, [[524, 0], [547, 0.55]]), 0.1]; o.turn = T(f, [[530, 0], [547, 0.35]]); blinkL(o, f, 4, 3, 5, 524); o.sq += ring(f, B.todo, -0.02, 4, 0.8); return o; }
  if (id === 16) { const o = SL(f, at0(pl, 0, 0, 0), 0.94, { home: [1, 1, 0, 1], glow: 0.8 }); const u = T(f, [[548, 0], [B.up - 1, 1]]); o.look = [0.55 * (1 - u), 0.1 - 1.0 * u]; o.turn = 0.35 * (1 - u); o.lid = o.lid2 = T(f, [[547, 0.62], [B.up - 2, 0.55], [B.up + 2, 0.12], [570, 0.16], [577, 0.3]]); o.brow = 1.2 * stepOf(f, B.up - 2, B.up + 3); o.mouth = f < B.up ? "smile" : f < 571 ? "o" : "crook"; o.sq += ring(f, B.up, 0.045, 5, 0.7); o.leaf = 0.03 * Math.sin(clamp01((f - B.up) / 8) * Math.PI); blinkL(o, f, 1, 1, 2, 565); return o; }
  return null;
};

// ================================================================ THE DOLPHIN ================================================================
/** p = his middle; s = size (1.26 m long, .55 high at 1); dir 1 = heads to the right; eyeK = his eyes grow 0..1; patch = the squares of his face change colour (one unit = one colour); puff = full cheeks; sweat = frames of sweating */
export type Dolphin = { p: V3; s: number; dir: 1 | -1; look: [number, number]; lid: number; lid2: number; brow: number; worry: number; tw: number; roll: number; sq: number; eyeK: number; pupil: number; patch: number; puff: number; mouth: "grin" | "tight" | "wobble" | "o" | "smug" | "relief" | "flat"; band: number; sweat: number; happy: number; tail: number };
const DO = (f: number, p: V3, s: number, o: Partial<Dolphin> = {}): Dolphin => ({ p, s, dir: -1, look: [0.5, 0], lid: 0, lid2: 0, brow: 0.4, worry: 0, tw: cycSin(f, 1), roll: 0, sq: 0, eyeK: 1, pupil: 1, patch: 0, puff: 0, mouth: "tight", band: 0, sweat: 0, happy: 0, tail: 1, ...o });
export const dolphinAt = (f: number): Dolphin | null => {
  const { id, place: pl } = shotAt(f), B = BEAT, g = loopG(f);
  if (id === 1 || id === 19) { const o = DO(f, at0(pl, 0.31 + trem(g, 0.006), 1.37 + 0.02 * sn(g, 0.25) + trem(g + 7, 0.005), -0.02), 0.96); o.puff = 0.75 + 0.1 * sn(g, 0.5); o.pupil = 0.6; o.brow = 1; o.worry = 0.6; o.mouth = "tight"; o.roll = -0.05 + 0.02 * sn(g, 0.2); o.tw = sn(g, 0.9);
    o.look = [T(g, [[-13, 0.5], [9, 0.5], [12, 0], [21, 0], [25, 0.5]]), T(g, [[-13, 0.75], [9, 0.75], [12, 0], [21, 0], [25, 0.75]])]; o.band = id === 1 ? 0.07 * Math.sin(clamp01((f - B.bandPop) / 9) * Math.PI) : 0; o.sq = id === 1 ? ring(f, B.bandPop, 0.05, 4, 0.8) : 0; o.sweat = id === 1 ? Math.max(0, f - 16) : 0; o.patch = id === 1 ? l1(f, [[0, 1.7], [52, 3.0]]) : l1(f, [[599, 1.45], [612, 1.7]]);
    const tw = Math.max(lidEnv(g, -3, 1, 0, 1), lidEnv(g, 2, 1, 0, 1)); o.lid = 0.55 * tw; if (id === 1) { o.lid = Math.max(o.lid, lidEnv(f, 12, 1, 1, 1)); o.lid2 = lidEnv(f, 12, 1, 1, 1); } return o; }
  if (id === 2) { const u = f - 52, o = DO(f, at0(pl, 0.0 + trem(f, 0.006 + 0.00022 * u), 0.42 + trem(f + 5, 0.006), 0.02), 1.0); o.patch = 3.0 + l1(f, [[52, 0], [B.score, 2.6], [92, 5.2]]); o.puff = T(f, [[52, 0.75], [92, 1.15]]); o.eyeK = T(f, [[52, 1], [92, 1.3]]); o.pupil = 0.55; o.brow = 1.2; o.worry = 0.8; o.sweat = f - 40; o.sq = ring(f, B.score, -0.09, 4, 0.8) + 0.01 * sn(f, 1.4); o.look = [T(f, [[52, 0.5], [64, 0.5], [B.score, 0], [75, 0], [78, 0.1], [88, 0]]), T(f, [[52, 0.3], [64, 0.3], [B.score + 1, -0.9], [75, -0.9], [79, 0]])]; o.band = 0.08 * Math.sin(clamp01((f - B.score) / 9) * Math.PI); const b = lidEnv(f, 77, 1, 1, 1); o.lid = o.lid2 = b; o.roll = 0.03 * sn(f, 0.5); o.tw = sn(f, 1.2); return o; }
  if (id === 3) { const o = DO(f, at0(pl, -0.62 - 0.05 * smooth((f - 131) / 3) + trem(f, 0.006 + 0.0002 * (f - 92)), 0.62 + 0.03 * sn(f, 0.25), 0.02), 1.0, { dir: 1, tail: 0.6 }); o.patch = l1(f, [[92, 0.4], [B.clock10, 4.6]]); o.puff = 1; o.pupil = 0.6; o.brow = 1; o.worry = 0.8; o.sweat = f - 85; o.tw = sn(f, 1.1); o.look = [T(f, [[92, 0.3], [97, 0.3], [100, 0.5], [107, 0.5], [110, 0.6], [118, 0.6], [121, 0]]), T(f, [[92, 0], [97, 0], [100, -0.9], [107, -0.9], [110, 0.3], [118, 0.3], [121, -0.9]])]; const c = T(f, [[B.crouch - 3, 0], [B.shoot - 1, 1], [B.shoot + 1, -0.6], [137, -0.6]]); o.sq = -0.16 * c; o.p[1] -= 0.16 * Math.max(0, c); const u = Math.max(0, f - B.shoot + 0.5); o.p[1] += 0.055 * u * u + 0.1 * u; o.roll = 0.55 * smooth(u / 4); o.eyeK = 1.15; const b = lidEnv(f, 113, 1, 1, 1); o.lid = o.lid2 = b; return o; }
  if (id === 4) { const u = (f - B.burst - 0.0) / (B.landed - B.burst), a = clamp01(u), x = 0.36 + 0.05 * a, y = f < B.landed ? 0.75 + (TY + 0.2 - 0.75) * a + 4 * 1.0 * a * (1 - a) : TY + 0.2, o = DO(f, at0(pl, x, y, -0.05), 0.67); o.patch = f < B.landed ? 4.6 : T(f, [[B.landed, 4.6], [B.relief + 4, 6]]); o.roll = f < B.landed ? T(f, [[137, -0.5], [143, -0.1], [B.landed, 0.25]]) : ring(f, B.landed, 0.1, 4, 0.7); o.sq = ring(f, B.landed, -0.16, 4, 0.8); o.eyeK = f < B.landed ? 1.2 : T(f, [[B.landed, 1.2], [B.relief, 0.35]]); o.pupil = f < B.landed ? 0.6 : 1; o.mouth = f < B.landed ? "tight" : "relief"; o.puff = f < B.landed ? 1 : T(f, [[B.landed, 1], [B.relief + 2, 0]]); o.look = f < B.landed ? [0.4, 0] : [T(f, [[149, 0.4], [158, 0]]), -0.1]; o.lid = o.lid2 = f < B.landed ? 0 : T(f, [[B.landed, 0], [B.relief, 0.55]]); o.happy = f >= 153 && f < 160 ? 1 : 0; o.worry = f < B.landed ? 0.8 : 1; o.tw = sn(f, 0.8); o.sq += f > B.relief ? 0.02 * sn(f - 152, 0.5) : 0; o.band = f > B.landed ? 0 : 0.03; return o; }
  if (id === 14) { const o = DO(f, at0(pl, 0.4, DECK + 0.15, 0.03), 0.54, { dir: 1, tail: 0.75 }); o.eyeK = T(f, [[473, 0.4], [B.heads, 0.4], [491, 1]]); o.mouth = f < 479 ? "smug" : f < B.heads ? "flat" : "wobble"; o.look = [T(f, [[473, 0.1], [480, 0.1], [483, -0.75], [B.heads - 1, -0.75], [B.heads + 2, 0.1]]), T(f, [[473, -0.9], [480, -0.9], [483, 0], [B.heads - 1, 0], [B.heads + 2, 0.95]])]; o.lid = o.lid2 = f < 479 ? 0.3 : 0.05; o.roll = T(f, [[B.heads - 1, 0], [B.heads + 3, 0.06]]); o.brow = f < B.heads ? 0.3 : 1.2; o.worry = f < B.heads ? 0 : 0.8; return o; }
  return null;
};
/** the deck of the pontoon above the water (prize giving) and the surface */
export const DECK = 3.75, SURF = 3.6;

// ================================================================ THE FISH FAMILY ================================================================
/** v 0 = father (flat cap), 1 = mother, 2 = the little one; s = length (m); carry = the thing he brings */
export type Fish = { v: 0 | 1 | 2; p: V3; s: number; dir: 1 | -1; look: [number, number]; lid: number; wag: number; roll: number; mouth: "smile" | "o" | "grin"; carry?: "house" };
const FI = (f: number, v: 0 | 1 | 2, p: V3, s: number, dir: 1 | -1, o: Partial<Fish> = {}): Fish => ({ v, p, s, dir, look: [0.4, 0], lid: lidEnv((f + v * 13) % 47, 20, 1, 1, 1), wag: sn(f, 0.8, v * 2), roll: 0.05 * sn(f, 0.3, v), mouth: "smile", ...o });
const FS = [0.3, 0.27, 0.19];
export const fishAt = (f: number): Fish[] => {
  const { id, place: pl } = shotAt(f), B = BEAT, V = [0, 1, 2] as const;
  if (id === 1) return V.map((v) => { const u = T(f, [[B.fishCome + 3 * v, 0], [B.fishStop + 2 * v, 1]]), x = [0.5, 0.78, 0.42][v], y = [0.66, 0.42, 0.3][v]; const o = FI(f, v, at0(pl, x + 0.95 * (1 - u), y + 0.014 * sn(f, 0.28, v * 2), 0.04), FS[v], -1); o.p[1] += 0.06 * Math.max(0, Math.sin(clamp01((f - B.fishHop - 3 * v) / 7) * Math.PI)); o.mouth = f > B.fishHop ? "grin" : "o"; o.look = [0.6, -0.2]; return o; });
  if (id === 19) { const u = T(f, [[597, 0], [609, 1]]); return V.map((v) => { const x = [0.5, 0.86, 0.28][v] + 1.15 * u, y = [0.36, 0.3, 0.3][v] + 0.02 * sn(f, 0.9, v); return FI(f, v, at0(pl, x, y, 0.04), FS[v], 1, { mouth: "o", carry: v === 0 ? "house" : undefined }); }); }
  if (id === 5) { const o: Fish[] = []; const fa = FI(f, 0, [0, 0, 0], 0.23, -1), mo = FI(f, 1, [0, 0, 0], 0.24, 1), ki = FI(f, 2, [0, 0, 0], 0.17, -1);
    fa.p = at0(pl, T(f, [[164, 0.95], [172, 0.34], [176, 0.34], [186, 0.72], [209, 0.72]]), T(f, [[164, 1.3], [172, 1.28], [176, 1.24], [186, 0.95], [209, 0.95]]) + 0.012 * sn(f, 0.3), 0.05); fa.look = [0.5, 0.5]; fa.mouth = f > 198 ? "grin" : "smile"; if (f < 191) o.push(fa); else { fa.p = at0(pl, 0.72, 0.95 + 0.012 * sn(f, 0.3), 0.05); o.push(fa); }
    mo.p = at0(pl, T(f, [[166, -1.0], [180, -0.69]]), 0.86 + 0.014 * sn(f, 0.26, 1), 0.05); o.push(mo); ki.p = at0(pl, T(f, [[170, 1.0], [182, 0.68], [200, 0.68]]), T(f, [[182, 0.3], [200, 0.3]]) + 0.02 * sn(f, 0.4, 2) + 0.07 * Math.max(0, Math.sin(clamp01((f - B.forty) / 8) * Math.PI)), 0.05); ki.mouth = "grin"; o.push(ki); return o; }
  if (id === 9) return V.map((v) => { const s = slothAt(f)!; const o = FI(f, v, at(s.p, [-0.34, -0.64, -0.5][v], [0.345, 0.335, 0.485][v] + 0.012 * sn(f, 0.5, v), 0.03), [0.25, 0.23, 0.16][v], 1, { mouth: f > B.three ? "grin" : "smile" }); if (v === 2) { const u = T(f, [[314, 0], [322, 1]]); o.p[1] += 0.045 * Math.abs(sn(f, 0.22)) * u; } return o; });
  if (id === 15) { const q = todoAt(f); return q ? [FI(f, 0, at(q, 0.0, 0.33, 0.05), 0.27, -1, { look: [0.6, 0.3], mouth: "smile" }), FI(f, 2, at0(pl, T(f, [[518, 1.3], [534, 0.72], [547, 0.68]]), 0.24 + 0.02 * sn(f, 0.4), 0.05), 0.18, -1, { look: [0.6, -0.5], mouth: f > 536 ? "o" : "smile" })] : []; }
  if (id === 17) return V.map((v) => FI(f, v, at0(pl, [0.66, -0.7, 0.72][v] + 0.03 * sn(f, 0.4, v), [1.0, 0.95, 0.5][v] + 0.1 * T(f, [[577, 0], [588, 1]]), 0.05), [0.27, 0.24, 0.17][v], (v === 1 ? 1 : -1), { mouth: "o", look: [0.3, -0.3] }));
  if (id === 14 && f > B.dive0) return V.map((v) => FI(f, v, at0(pl, [0.68, -0.7, 0.7][v], [0.95, 0.86, 0.42][v] + 0.014 * sn(f, 0.3, v), 0.05), [0.27, 0.24, 0.17][v], v === 1 ? 1 : -1, { mouth: "grin", look: [-0.2, 0] }));
  return [];
};

// ================================================================ THE HEART ================================================================
/** p = the floor under his shoes; s = size (.9 broad, .72 high at 1); hit = frames since his last landing; flash = the lit pads */
export type Heart = { p: V3; s: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: "grin" | "tight" | "smile" | "wobble" | "relief" | "o"; sq: number; roll: number; cap: number; sweat: number; blush: number; happy: number };
/** every beat of the heart: hectic every 8 frames, then the brake, then a third of it: every 24 */
export const HEARTS = [203, 211, 219, 227, 235, 243, 253, 265, 289, 313];
export const DRUM = 0.34;
export const heartAt = (f: number): Heart | null => {
  const { id, place: pl } = shotAt(f), B = BEAT; if (id < 6 || id > 8) return null;
  let i = 0; while (i < HEARTS.length - 2 && f >= HEARTS[i + 1]) i++; const a = HEARTS[i], n = HEARTS[i + 1], air = id === 8 ? 9 : Math.min(n - a - 1, 9), t0 = n - air, u = clamp01((f - t0) / air), h = id === 8 ? 0.12 : id === 7 ? 0.13 : 0.17, hop = f >= t0 ? 4 * h * u * (1 - u) : 0;
  const o: Heart = { p: at0(pl, id === 8 ? -0.3 : 0, DRUM + hop, 0), s: 1, look: [0, 0], lid: 0, brow: 1, worry: 0.7, mouth: "tight", sq: ring(f, a, -0.15, 3, 0.9) + (f < t0 && f > t0 - 4 ? -0.05 * smooth((f - t0 + 4) / 4) : 0) + (hop ? 0.06 : 0), roll: 0, cap: 0.3 * hop + Math.max(0, ring(f, a, 0.04, 3, 0.7)), sweat: Math.max(0, f - 205), blush: 0.9, happy: 0 };
  if (id === 6) { o.roll = 0.09 * (i % 2 ? 1 : -1) * Math.sin(u * Math.PI); o.look = [0.5 * (i % 2 ? 1 : -1), -0.3]; o.mouth = "wobble"; }
  if (id === 7) { o.look = [T(f, [[239, 0], [245, 0.3], [250, 0], [265, 0]]), T(f, [[239, -0.8], [246, -0.8], [250, 0]])]; o.lid = Math.max(T(f, [[246, 0], [260, 0.45]]), lidEnv(f, 255, 2, 2, 2)); o.mouth = f < 247 ? "o" : f < 256 ? "flat" as never : "relief"; if (f >= 247 && f < 256) o.mouth = "wobble"; o.worry = T(f, [[246, 0.7], [258, 0]]); o.brow = T(f, [[246, 1], [258, 0.4]]); o.roll = swing(f, B.brake, 0.07, 5, 0.6); o.sweat = f < 256 ? o.sweat : 0; }
  if (id === 8) { o.sweat = 0; o.worry = 0; o.brow = 0.3; o.mouth = f < 272 ? "smile" : "grin"; o.lid = T(f, [[265, 0.4], [272, 0.4], [B.nod, 0.9], [283, 0.9], [288, 0.35], [294, 0.35], [303, 0.95]]); o.roll = 0.05 * sn(f - 265, 0.13); o.look = [T(f, [[265, 0.7], [272, 0.7], [276, 0]]), T(f, [[265, -0.7], [272, -0.7], [276, 0.1]])]; o.blush = 0.5; }
  return o;
};
/** how many of the nine speed lamps are lit */
export const lampsAt = (f: number): number => { const { id } = shotAt(f); return id === 6 ? 9 : id === 7 ? Math.round(l1(f, [[BEAT.brake, 9], [262, 3]])) : 3; };
/** the drum's pads light up with every beat 0..1 */
export const drumAt = (f: number): number => { let k = 0; for (const h of HEARTS) if (f >= h) k = Math.exp(-(f - h) / 3.2); return k; };

// ================================================================ THE LONGEST LUNCH ================================================================
/** the leaf sandwich: stage 0 fresh, 1 bored + rug, 2 moved in (rug, picture, lamp) */
export type Lunch = { p: V3; s: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: "grin" | "smile" | "flat" | "wobble" | "o" | "relief"; sq: number; roll: number; stage: 0 | 1 | 2; hop: number; lamp: number; frame: number };
export const lunchAt = (f: number): Lunch | null => {
  const { id, place: pl } = shotAt(f), B = BEAT; if (id < 11 || id > 13) return null; const stage = (id - 11) as 0 | 1 | 2;
  const x = id === 11 ? -0.12 + 0.005 * (f - 388) : id === 12 ? -0.05 + 0.006 * (f - 426) : -0.1 + 0.002 * (f - 442), o: Lunch = { p: at0(pl, x, 0, 0), s: 1, look: [0, 0], lid: 0.02, brow: 0.6, worry: 0, mouth: "grin", sq: 0.01 * sn(f, 0.3), roll: 0, stage, hop: 0, lamp: 1, frame: 0 };
  if (id === 11) { for (const q of B.lunchHop) { const [y, z] = hopS(f, q - 3, 6, 0.1, 2); if (f >= q - 5 && f < q + 8) { o.hop += y; o.sq += 0.6 * z; } } o.look = [T(f, [[388, 0.8], [402, 0.8], [406, 0], [413, 0], [418, -0.7]]), T(f, [[388, -0.4], [402, -0.4], [406, 0], [413, 0], [418, -0.6]])]; o.mouth = f < 412 ? "grin" : f < 418 ? "smile" : "flat"; o.lid = Math.max(lidEnv(f, 399, 1, 1, 1), lidEnv(f, 410, 1, 1, 1), T(f, [[412, 0], [424, 0.3]])); o.roll = 0.05 * sn(f - 388, 0.45) * (1 - stepOf(f, 408, 413)); }
  if (id === 12) { o.look = [T(f, [[426, -0.5], [433, -0.5], [437, 0.6]]), 0.1]; o.mouth = "flat"; o.lid = Math.max(0.5, lidEnv(f, 433, 1, 1, 2)); o.brow = 0; o.roll = 0.04 * sn(f, 0.3); o.sq = -0.03; }
  if (id === 13) { o.look = [T(f, [[442, 0], [452, 0], [456, 0.7], [463, 0.7], [466, 0]]), T(f, [[452, 0.1], [456, -0.6], [463, -0.6], [466, 0.1]])]; o.mouth = f < 463 ? "flat" : "relief"; o.lid = Math.max(0.42, lidEnv(f, 448, 1, 2, 2), lidEnv(f, 465, 1, 2, 2)); o.brow = f < 453 ? 0 : 0.5; o.sq += ring(f, B.day30, -0.05, 4, 0.8); o.frame = 0.14 * ring(f, B.picture, 1, 6, 0.6); o.lamp = 1; }
  return o;
};

// ================================================================ THE LAND ================================================================
/** the garden bench hops by: [x, height, squash], undefined = not there */
export const benchAt = (f: number): [number, number, number] | undefined => { const q = BEAT.bench; if (f < q || shotAt(f).id !== 10) return undefined; const g = f - q, u = (g % 5) / 5; return [-1.6 + 0.19 * g, 0.13 * 4 * u * (1 - u), u < 0.15 || u > 0.9 ? -0.08 : 0.03]; };
/** how far his own shadow has run ahead (m) */
export const shadowAt = (f: number): number => { const q = BEAT.stop; return f < q ? 0.02 * sn(f, 0.8) : 0.1 * (f - q) + 0.004 * (f - q) ** 2; };

// ================================================================ THE BOARDS ================================================================
/** a flat board: p = its middle, w x h (half sizes, m); lines = [text, letters (m), y (m), colour]; feet = two broad flat blocks it stands on */
export type Board = { id: string; lines: [string, number, number, string?][]; p: V3; w: number; h: number; roll: number; s: number; style: "gold" | "teal" | "rasp" | "sky" | "orange" | "navy"; feet?: number; lamps?: number };
const BD = (id: string, lines: Board["lines"], p: V3, w: number, h: number, style: Board["style"], o: Partial<Board> = {}): Board => ({ id, lines, p, w, h, style, roll: 0, s: 1, ...o });
/** the to-do board's middle */
export const todoAt = (f: number): V3 | null => { const { id } = shotAt(f), B = BEAT; return id === 15 ? at0("todo", T(f, [[B.todo0, 1.5], [B.todo + 6, 0.57], [547, 0.53]]), 0.62 + 0.02 * sn(f, 0.25), 0.03) : id === 16 ? at0("todo", dropIn(f, B.todo2 + 4, 1.4, 6), 1.42 + 0.012 * sn(f, 0.25), 0.06) : null; };
/** the big leaves that rush past above the ferry: [x, y, scale, roll] */
export const rushAt = (f: number): [number, number, number, number][] => (shotAt(f).id === 9 ? ([[0.55, 1.95, 2.7, 0.1], [1.75, 1.8, 2.2, -0.12], [2.9, 1.98, 2.5, 0.08]] as const).map(([x, y, s, r], i) => [x - 0.17 * (f - 305), y + 0.03 * sn(f, 0.35, i * 2), s, r + 0.05 * sn(f, 0.3, i)]) : []);
export const boardsAt = (f: number): Board[] => {
  const { id, place: pl } = shotAt(f), B = BEAT, out: Board[] = [];
  if (id === 2 && f >= B.score - 6) out.push(BD("score", [["BREATH CUP", 0.1, 0.075, "#ffd23a"], ["SLOTH 1 : 0", 0.15, -0.05]], at0(pl, dropIn(f, B.score, 1.4), 1.05, -0.03), 0.47, 0.155, "rasp", { roll: ring(f, B.score, 0.05, 4, 0.8) + 0.008 * sn(f, 0.3) }));
  if (id === 3) { const d = f >= B.clock10; out.push(BD("clock", [[mmss(clockAt(f)), 0.36, 0.06, d ? "#ffd23a" : "#ffffff"], [d ? "AIR, PLEASE!" : "MINUTES", 0.13, -0.2, d ? "#ffffff" : "#ffd23a"]], at0(pl, 0.57, 1.85, -0.06), 0.53, 0.29, d ? "rasp" : "navy", { roll: ring(f, B.clock10, 0.04, 4, 0.8) + 0.006 * sn(f, 0.5), s: 1 + Math.max(0, ring(f, B.clock10, 0.06, 4, 0.7)) })); }
  if (id === 4) out.push(BD("ten", [["10:00", 0.27, 0]], at0(pl, -0.42, 2.07 + 0.01 * sn(f, 0.4), -0.2), 0.36, 0.14, "rasp", { roll: -0.03 + ring(f, B.landed, 0.05, 4, 0.8) }));
  if (id === 5) { const d = f >= B.forty; out.push(BD("clock5", [[mmss(clockAt(f)), 0.34, 0, d ? "#7a1a50" : "#ffffff"]], at0(pl, 0, 1.66, -0.06), 0.52, 0.17, d ? "gold" : "navy", { roll: ring(f, B.forty, 0.05, 4, 0.8), s: 1 + Math.max(0, ring(f, B.forty, 0.12, 4, 0.7)) })); }
  if (id === 6) out.push(BD("gauge", [["HEART SPEED", 0.115, 0.075, "#ffd23a"]], at0(pl, 0, 1.67, -0.1), 0.56, 0.16, "navy", { lamps: 9, roll: 0.012 * sn(f, 1.6) })); if (id === 7) out.push(BD("gauge7", [], at0(pl, 0, 1.5, -0.1), 0.5, 0.08, "navy", { lamps: lampsAt(f) }));
  if (id === 8) { out.push(BD("third", [["1/3", 0.44, 0.06, "#7a1a50"], ["SPEED", 0.14, -0.2, "#7a1a50"]], at0(pl, 0.45, 1.64 + dropIn(f, B.third + 1, 1.5, 4), -0.05), 0.39, 0.32, "gold", { roll: 0.03 + ring(f, B.third + 1, 0.05, 4, 0.8) + 0.008 * sn(f, 0.2) })); out.push(BD("gaugeb", [], at0(pl, -0.45, 1.66, -0.1), 0.34, 0.075, "navy", { lamps: 3 })); }
  if (id === 9 && f >= 321 && f < 340) out.push(BD("water", [["WATER", 0.25, 0]], at0(pl, T(f, [[321, 1.6], [326, 0.1], [333, -0.12], [339, -1.7]]), 1.86 + 0.015 * sn(f, 0.4), -0.06), 0.52, 0.16, "navy", { roll: -0.03 + 0.02 * sn(f, 0.4) }));
  if (id === 9 && f >= B.three - 7) out.push(BD("three", [["3x FASTER", 0.235, 0]], at0(pl, 0.06 + dropIn(f, B.three, 2.3, 7), 1.84 + 0.015 * sn(f, 0.4), -0.05), 0.68, 0.16, "gold", { roll: 0.03 * sn(f, 0.4) + ring(f, B.three, 0.05, 4, 0.8) }));
  if (id === 10) out.push(BD("land", [["LAND", 0.26, 0]], at0(pl, 0.06, 1.86 + dropIn(f, B.stop, 1.6, 6), -0.05), 0.44, 0.16, "rasp", { roll: 0.05 + ring(f, B.stop, 0.07, 5, 0.7) }));
  if (id === 11) out.push(BD("day", [["DAY 1", 0.3, 0]], at0(pl, dropIn(f, B.day1, 1.5, 4), 1.38, -0.05), 0.5, 0.18, "gold", { roll: ring(f, B.day1, 0.05, 4, 0.8) + 0.01 * sn(f, 0.25) }));
  if (id === 12) out.push(BD("day", [["DAY 10", 0.25, 0]], at0(pl, dropIn(f, B.day10, 1.4, 4), 1.06, -0.05), 0.47, 0.155, "orange", { roll: ring(f, B.day10, 0.05, 4, 0.8) }));
  if (id === 13) { const d = f < 446 ? 11 : Math.min(30, 11 + Math.round(((f - 446) / 7) * 19)); out.push(BD("day", [[`DAY ${d}`, 0.36, 0]], at0(pl, 0, 1.5, -0.05), 0.68, 0.22, d === 30 ? "rasp" : "orange", { roll: ring(f, B.day30, 0.05, 4, 0.8) + 0.008 * sn(f, 0.25), s: 1 + Math.max(0, ring(f, B.day30, 0.1, 4, 0.7)) })); }
  if (id === 15 || id === 16) { const q = todoAt(f)!; out.push(BD("todo", [["TO DO:", 0.13, 0.095, "#a81a58"], ["1. GO UP", 0.155, -0.065]], q, id === 15 ? 0.35 : 0.45, 0.2, "gold", { s: id === 15 ? 1 : 1, roll: 0.02 * sn(f, 0.25) + (id === 16 ? ring(f, B.todo2 + 4, 0.05, 4, 0.8) : 0) })); }
  return out;
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([4, 14, 18].includes(id) ? ["bean"] : []);
/** where he stands at frame f */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const { id, place: pl } = shotAt(f); if (!inShot(id).includes(w)) return undefined;
  return id === 4 ? at0(pl, -0.4, 0, -0.13) : id === 18 ? at0(pl, 0, 0, -0.13) : at0(pl, -0.4, DECK, -0.02);
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.fishCome, 0, "FISHCOME", 1), e1(BEAT.bandPop, 0, "bandpops", 1), e1(BEAT.blink0, 0, "SLOWBLINK", 1), e1(BEAT.fishHop, 0, "fishhop", 1), e1(BEAT.sideEye, 0, "slowlook", 1),
  e1(BEAT.patch, 0, "PATCHES", 2), e1(BEAT.score, 1.3, "SCOREBOARD", 2),
  e1(BEAT.clock0, 0, "CLOCKRUNS", 3), e1(BEAT.clock10, 0.6, "TENOCLOCK", 3), e1(BEAT.shoot, 1.0, "SHOOTSUP", 3),
  e1(BEAT.burst + 1, 0.7, "BURST", 4), e1(BEAT.landed, 1.1, "LANDS", 4), e1(BEAT.relief, 0, "PHEW", 4),
  e1(BEAT.roll0, 0, "CLOCKROLLS", 5), e1(BEAT.mat, 0.3, "DOORMAT", 5), e1(BEAT.windows, 0, "WINDOWS", 5), e1(BEAT.forty, 1.2, "FORTY", 5), e1(BEAT.mailbox, 0.3, "MAILBOX", 5),
  ...[211, 219, 227, 235].map((f, i) => e1(f, 0.9, "beat" + (i + 1), 6)), e1(BEAT.brake, 0, "BRAKE", 7), e1(243, 0.6, "beat5", 7), e1(253, 0.5, "beat6", 7), e1(BEAT.third, 0.9, "BEATTHIRD", 8), e1(BEAT.third + 1, 0.3, "THIRDBOARD", 8), e1(BEAT.beat2, 0.7, "BEATSLOW", 8),
  e1(BEAT.ferry, 0, "GLIDE", 9), e1(BEAT.three, 0.6, "THREEX", 9), e1(BEAT.stop, 1.4, "STOPDEAD", 10), e1(BEAT.bench, 0, "BENCH", 10), e1(BEAT.shadow, 0, "SHADOW", 10),
  e1(BEAT.day1, 0.5, "DAY1", 11), ...BEAT.lunchHop.map((f, i) => e1(f + 3, 0.2, "lunchhop" + (i + 1), 11)), e1(BEAT.dusk1, 0, "nightfalls", 11), e1(BEAT.day10, 0.5, "DAY10", 12), e1(BEAT.day30, 1.0, "DAY30", 13), e1(BEAT.picture, 0, "picturecrooked", 13),
  e1(BEAT.prize, 0, "CONFETTI", 14), e1(BEAT.cupGlint, 0, "CUP", 14), e1(BEAT.heads, 0, "HEADSDOWN", 14), e1(BEAT.dive0, 0, "DIVE", 14), e1(BEAT.dive1, 0, "SILENCE", 14),
  e1(BEAT.todo0, 0, "TODOSWIMSIN", 15), e1(BEAT.todo, 0.3, "FORGOT", 15), e1(BEAT.todo2 + 4, 0.4, "GOUP", 16), e1(BEAT.up, 0.5, "EYESARRIVE", 16),
  e1(BEAT.rise0, 0, "RISES", 17), e1(BEAT.fanfare, 0.4, "FANFARE", 18), e1(BEAT.sink0, 0, "SINKS", 19), e1(BEAT.sink1, 0, "eyetwitch", 19),
];
/** the soft brightening of the picture 0..1 (never more than one a second) */
export const flashAt = (_f: number): number => 0;
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; bald: number; nob: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, bald: 0, nob: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** the speechless face */
const startled = (o: Pose, g: number) => { o.mouth = "wobble"; o.mk = 1.35; o.brow = 15; o.eyeK = 1.15; o.pupil = 0.62; o.blush = 1.3; o.turn = 0.2; o.look = [0.75, 0]; o.tilt = -0.07 + 0.012 * Math.sin((g / 12) * Math.PI); o.shrug = 0.02; };
/** little steps on the spot: he walks along with the shark */
const walk = (o: Pose, f: number, k = 1) => { const u = f * 0.42, s = Math.sin(u); o.lR = [0.03 * k * Math.cos(u), 0.05 * k * Math.max(0, s)]; o.lL = [-0.03 * k * Math.cos(u), 0.05 * k * Math.max(0, -s)]; o.hop += 0.014 * k * Math.abs(s); o.lean += 0.02 * k * s; o.aR = [0.01, 0.03 * k * Math.max(0, s)]; o.aL = [0.01, 0.03 * k * Math.max(0, -s)]; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, B = BEAT; o.sq = 0.005 * Math.sin((f * 24 * 2 * Math.PI) / TOTAL); o.fl = f * 0.9;
  if (id === 4) { o.turn = T(f, [[137, 0.3], [141, 0.42], [149, 0.42], [154, 0.3], [158, 0.05]]); o.look = [T(f, [[137, 0.7], [149, 0.9], [156, 0.8], [159, 0]]), T(f, [[137, 0], [142, -0.95], [146, -0.3], [149, 0.3], [156, 0], [164, 0]])]; o.mouth = f < 150 ? "o" : f < 157 ? "wobble" : "crook"; o.mk = 1.1; o.brow = 14; o.eyeK = T(f, [[137, 0.7], [142, 1.1], [156, 1], [161, 0.5]]); o.pupil = 0.75; o.lean = T(f, [[137, 0], [143, -0.05], [149, -0.07], [155, 0.02], [164, 0]]); jmp(o, f, B.landed, 7, 0.07); o.hatY = 0.1 * Math.sin(clamp01((f - B.landed) / 10) * Math.PI); o.hatR = 0.14 * Math.sin(clamp01((f - B.landed) / 12) * Math.PI * 2); o.shrug = 0.03 * win(f, 149, 160, 2, 5); lids(o, Math.max(lidEnv(f, 151, 1, 2, 1), lidEnv(f, 160, 1, 1, 1))); return o; }
  if (id === 14) { o.mouth = f < B.heads ? "grin" : f < 490 ? "o" : "wobble"; o.mk = 1.5; o.turn = T(f, [[473, 0.1], [477, 0.35], [483, 0.35], [B.heads - 1, 0.3], [B.heads + 3, 0.2]]); o.look = [T(f, [[473, 0], [477, 0.9], [483, 0.9], [B.heads - 1, 0.7], [B.heads + 2, 0.3]]), T(f, [[473, 0], [478, -0.3], [B.heads - 1, -0.2], [B.heads + 2, 0.98]])]; o.pitch = T(f, [[B.heads - 1, 0], [B.heads + 4, 0.16]]); o.brow = f < B.heads ? 9 : 15; o.eyeK = f < B.heads ? 0.5 : 1.1; jmp(o, f, 475, 8, 0.035); o.hatY = 0.02 * Math.sin(clamp01((f - 476) / 9) * Math.PI); o.lean = 0.04 * sn(f - 473, 0.4) * (f < B.heads ? 1 : 0) + 0.05 * stepOf(f, B.heads, B.heads + 4); lids(o, lidEnv(f, 485, 1, 1, 1)); return o; }
  if (id === 18) { o.mouth = "grin"; o.mk = 1.6; o.brow = 15; o.eyeK = 1.2; o.pupil = 1; o.wet = 0.5; o.look = [0, -0.15]; o.blush = 1.4; o.tilt = 0.07 * sn(f - 588, 0.75); o.lean = 0.03 * sn(f - 588, 0.75); jmp(o, f, 589, 8, 0.08); o.hatY = 0.11 * Math.sin(clamp01((f - 589) / 10) * Math.PI); o.hatR = 0.1 * sn(f - 588, 0.7); o.shrug = 0.03; return o; }
  return o;
};
void [startled, walk, trem, win];
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.806];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const SD_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  pink: "#ff3f98", pinkDk: "#c01e70", navy: "#26349a", navyDk: "#161f66", lemon: "#ffdc3a", lemonDk: "#eda21e", emerald: "#0fa868", emeraldDk: "#08744c", shoe: "#2b2350", shoeDk: "#17112f",
  cap: "#ff8a1e", capDk: "#d8500e", capHi: "#ffc468", visor: "#26349a", glove: "#26349a",
  desk: "#1a2a78", deskDk: "#101a50", wood: "#ffb02e", woodDk: "#d8641c",
  fur: "#a87440", furDk: "#74482c", furHi: "#c8954c", moss: "#8cb83a", mossDk: "#4c7c30", mask: "#ffe09a", maskDk: "#f0b45c", patch: "#6c4030", nose: "#3c2030",
  cobalt: "#2f62ee", cobaltDk: "#1a35a4", cobaltHi: "#7aa6ff", belly: "#ff8fc0", bellyDk: "#e0559a", band: "#e82c44",
  heart: "#f0344c", heartDk: "#b01448", heartHi: "#ff7c84",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m); fy = the screen height (0 top .. 1) of the point hy (m above the base); yaw (deg) = the lens swings round the subject;
 *  cy = the lens height above the base (default: level); sx = the subject's place across the picture (- .5 .. .5) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"]; sx?: number } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy), sx = (o.sx ?? 0) * w;
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d - Math.cos(a) * sx, p[1] + cy, p[2] + Math.cos(a) * d + Math.sin(a) * sx];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
/** a shot over the counter: w = the visible width (m); the top edge of the counter (TY) at `ey` (.735) of the height; x = the middle of the picture */
const TAB = (f: number, p: Place, w: number, x = 0, ease?: CK["ease"], ey = 0.735): CK => FR(f, at(PL[p], x, 0, 0), w, ey - ((HEAD_Y - TY) * 0.5625) / w, 40, 0, { hy: HEAD_Y, ease });
/** a shot of the coast: w = the visible width, wl = the screen height of the waterline, x = the middle of the picture */
const CO = (f: number, p: Place, w = 2.6, wl = 0.54, x = 0, ease?: CK["ease"]): CK => FR(f, at(PL[p], x, 0, 0), w, wl, 40, 0, { hy: 0, ease });
/** one floor camera for every place: the floor (y = 0) at .73 of the height */
const FL = 0.73;
export const CAMS: Record<number, CK[]> = {
  1: [CO(0, "arena", 2.0, FL), CO(52, "arena", 1.94, FL, 0, "push")],
  2: [CO(52, "close", 1.52, FL), CO(92, "close", 1.42, FL, 0, "push")],
  3: [CO(92, "clock", 2.42, FL), CO(137, "clock", 2.34, FL, 0, "push")],
  4: [TAB(137, "raft", 1.7), TAB(164, "raft", 1.62, 0, "push")],
  5: [CO(164, "forty", 1.74, FL), CO(209, "forty", 1.66, FL, 0, "push")],
  6: [CO(209, "heart", 1.72, FL), CO(239, "heart", 1.6, FL, 0, "push")],
  7: [CO(239, "heart", 1.46, FL + 0.03), CO(265, "heart", 1.36, FL + 0.03, 0, "push")],
  8: [CO(265, "heartb", 1.9, FL), CO(305, "heartb", 1.8, FL, 0, "push")],
  9: [CO(305, "swim", 2.06, FL), CO(357, "swim", 2.0, FL, 0, "push")],
  10: [CO(357, "land", 2.06, FL), CO(388, "land", 2.0, FL, 0, "push")],
  11: [CO(388, "lunch", 1.56, FL), CO(426, "lunch", 1.48, FL, 0, "push")],
  12: [CO(426, "lunch", 1.34, FL, 0.0), CO(442, "lunch", 1.3, FL, 0.0, "push")],
  13: [CO(442, "lunch", 1.86, FL), CO(473, "lunch", 1.76, FL, 0, "push")],
  14: [FR(473, at(PL.prize, 0, DECK, 0), 1.6, 0.715, 40, 0, { hy: 0 }), FR(493, at(PL.prize, 0, DECK, 0), 1.54, 0.715, 40, 0, { hy: 0, ease: "push" }), FR(509, at(PL.prize, 0, 0, 0), 1.9, FL, 40, 0, { hy: 0, ease: "push" }), FR(516, at(PL.prize, 0, 0, 0), 1.86, FL, 40, 0, { hy: 0, ease: "push" })],
  15: [CO(516, "todo", 1.96, FL), CO(547, "todo", 1.9, FL, 0, "push")],
  16: [CO(547, "todo", 1.34, 0.9), CO(577, "todo", 1.26, 0.9, 0, "push")],
  17: [CO(577, "forty", 1.9, FL), CO(588, "forty", 1.86, FL, 0, "push")],
  18: [TAB(588, "raft", 1.16), TAB(599, "raft", 1.1, 0, "push")],
  19: [CO(599, "arena", 2.06, FL), CO(TOTAL, "arena", 2.0, FL, 0, "push")],
};
const mix3 = mix;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (ks.length < 2 || f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
export const rollAt = (f: number): number => (0 * f);
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25) * smooth((TOTAL - 1 - f) / 4); }   // (still again on the last frame) CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
