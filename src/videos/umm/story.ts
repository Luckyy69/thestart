// "Umm" (UMMM IS A SECRET SIGNAL). Words that came right after a hesitation were remembered better (Corley, MacGregor & Donaldson 2007). Bean Stories short, timed to words.ts.
// TOTAL 816 frames (27.2 s); the mix is exactly MIX_SAMPLES = 1305600 samples at 48 kHz.
//
// THE PICTURE IDEA: THE SPEECH. A white village over a turquoise bay, a stage in low gold light. BEAN's words fly out as square blocks and line up as a proud bridge; instead of the sixth word comes THE UMM: an enormous, soft, square, deadpan creature
//   that squashes the bridge like a cushion ... and is secretly the best stage manager in the world (sun dimmer, control room, barrier, covered thing behind the hills, the waking brain).
//   RUNNING JOKE: the strict goose and her red stamp NO.   LAST LAUGH: he forgets the greatest word in the world, a tiny UMM lands on the big one; both hop out of the picture, the gold light comes back = frame 0.
// ONE TABLE: SHOTS / CUTS / viewsAt, wordsAt (the bridge), ummAt, tinyAt, clothAt, stampAt, gooseAt, signAt, sunAt, lampAt, doorAt, barAt, riseAt, helperAt, beltAt, blankAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/umm/cues.mjs [out.json]`.
// PLACES (metres): TOWN (0): the stage; BEAN at the origin looks towards + z (the crowd, the village on its hill), the bay lies behind him (- z) and at - x, where the low sun stands. LAB (200). BRAIN (400). VOID = the stage's own place without a set.
// SAFETY + gates: projects/umm-short/UMM_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 816;
export const MIX_SAMPLES = 1305600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080]; it stands in the calm sky over UMM's head */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["DON'T SAY", false]], 118], [[["UMMM", true]], 148]];
export const HOOK_OUT = 68, HOOK_TOP = 0.112, HOOK_X = 0.5;
export const HOOK_PULSE = [41];
export const CAP_OFF: [number, number] = [-1, -1];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 61, 0.775], [61, 97, 0.79], [97, 115, 0.79], [115, 158, 0.79], [158, 200, 0.79], [200, 260, 0.8], [260, 320, 0.8], [320, 368, 0.795], [368, 430, 0.81], [430, 477, 0.79], [477, 524, 0.812], [524, 589, 0.803], [589, 648, 0.79], [648, 669, 0.812], [669, 708, 0.79], [708, 746, 0.812], [746, TOTAL + 1, 0.79]];
/** the caption's middle per picture [from, to, x]: where it does not stand in the middle, there is somebody */
export const CAP_X: [number, number, number][] = [[97, 115, 0.27], [158, 200, 0.68], [691, 708, 0.27]];
/** THE LOOP grid: 816 frames = 64 beats = 16 bars of 4/4 at 141.2 BPM; beat k starts at frame k * 12.75 = sample k * 20400 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  start: 0, blankMind: 33, ummOut: 36, ummBig: WF.ummm, ummLand: 47, ummEyes: 51, beanLooks: 54,
  goose: 61, footUp: 70, stamp: WF.hate, stampUp: 88, gooseNod: 91,
  hide: 97, hideL: 99, hideR: 104, cloth: 106, clothLand: 110,
  shrink: 118, sign: WF.dumb, signSwing: 137, blinkOut: 147,
  pretend: 158, clothOff: 165, clothDown: 172, turnSun: 173, sunDown: 178, sunGone: 189, lampsOn: 186, lampsAll: 199,
  room: 200, door: 207, doorOpen: 217, crewTurn: 223, signal: WF.signal, cap: 243,
  bridge2: 260, bar: 291, wait: WF.wait, queue: 306, waitBlink: 311,
  crowd: 320, shake: 327, big: WF.big, bigUp: 356, headsTurn: 334, gooseTurn: 350,
  brain: 368, wave: 379, waveEnd: 399, attention: WF.attention, leanIn: 412,
  lab: 430, people: WF.people2, close: 477, shelf1: 486, shelf2: 494, better: WF.better, falls: 510, belt: 524, uhIn: WF.little, uhLand: 566, uh: WF.uh, gold: 577,
  blank: 589, blanks: [594, 599, 604, 609, 614, WF.blank] as number[], panic1: WF.dont, panic2: 650, panic3: 660, breathe: 671, village: 690, umm2: WF.ummm2, umm2Land: 697, lamps2: 697,
  nod: 708, bubble: WF.happened, gooseNo: 722, gooseGives: 733, last: 746, tell: WF.tell, glow: 752, lean: 766, leanAll: 769, labelsOff: 774, silence: 780, forget: 783, tinyOut: 785, tiny: 791, lookUp: 794, sheepish: 799, crouch: 804, hopOff: 807, light: 806, firstWord: 811, endF: TOTAL,
} as const;

export type Look = "gold" | "sunset" | "dusk" | "sleep" | "awake" | "lab" | "void" | "mist";
export type Place = "town" | "lab" | "brain" | "void";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 61, "gold", "town"),          // THE HOOK: words land as a bridge, plop plop plop ... and THE UMM squashes it flat
  S(2, 61, 97, "gold", "town"),         // Teachers HATE it: the goose, the stamp NO, the whole village shakes
  S(3, 97, 115, "gold", "town"),        // he tries to hide the giant behind himself; then a cloth falls over it
  S(4, 115, 158, "gold", "town"),       // DUMB: he shrinks behind his own collar; the sign with the question mark
  S(5, 158, 200, "sunset", "town"),     // NOW THE WEIRD PART: UMM turns to the sun and dims it like a lamp
  S(6, 200, 260, "dusk", "town"),       // a SIGNAL: the front opens to the side: the control room
  S(7, 260, 320, "dusk", "town"),       // WAIT: the barrier slides across the bridge of words
  S(8, 320, 368, "dusk", "town"),       // Something BIG rises behind the hills
  S(9, 368, 430, "sleep", "brain"),     // the brain helpers wake up in one wave
  S(10, 430, 477, "lab", "lab"),        // one study: two people, a belt of words
  S(11, 477, 524, "lab", "lab"),        // BETTER: the gold block goes clonk into the shelf
  S(12, 524, 589, "lab", "lab"),        // ... right after a little UH
  S(13, 589, 640, "void", "void"),      // BLANK: white emptiness
  S(14, 640, 650, "void", "void"),      // PANIC: three poses
  S(15, 650, 660, "void", "void"),
  S(16, 660, 669, "void", "void"),
  S(17, 669, 708, "mist", "town"),      // Just say ... ummm: UMM pops up at his side, the village lights up around them
  S(18, 708, 746, "dusk", "town"),      // HAPPENED TO YOU? the whole village nods; in the end even the goose
  S(19, 746, 766, "dusk", "town"),      // TELL ME: he draws himself up for the greatest word in the world
  S(20, 766, 780, "dusk", "town"),      // everybody leans forward, the goose too
  S(21, 780, TOTAL, "dusk", "town"),    // ... and he forgets it
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[5, "sunset", "dusk", BEAT.sunDown, BEAT.sunGone + 1], [9, "sleep", "awake", BEAT.wave + 4, BEAT.waveEnd + 1], [17, "mist", "dusk", BEAT.village - 1, 706], [21, "dusk", "gold", BEAT.light, TOTAL]];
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
const T = k1;
/** piecewise LINEAR keys */
export const l1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); } return K[K.length - 1][1]; };
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
/** the same as a swing that starts from rest */
export const swing = (f: number, f0: number, a: number, d = 6, w = 0.5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.sin((f - f0) * w));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** true in the hook (the film cuts straight back to frame 0: no run-up) */
export const C0 = 0, hookSide = (f: number) => f < SHOTS[0].b;
export const clockOf = (f: number) => f;
/** hook clock -> film frame */
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f (hook clock on the hook side) */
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
/** a drop from h metres that lands on frame L and bounces out */
export const dropY = (f: number, L: number, h: number, n: number, b = 0.05) => { if (f < L - n) return h; if (f < L) { const u = (f - L + n) / n; return h * (1 - u * u); } const d = f - L; return Math.abs(Math.sin(d * 0.62)) * b * Math.exp(-d / 3.2); };
/** a thing that pops up at f0 (0 .. 1.2 .. 1) */
export const pop = (f: number, f0: number, d = 5) => (f < f0 ? 0 : k1(f, [[f0 - 0.5, 0], [f0 + d * 0.5, 1.18], [f0 + d * 0.8, 0.95], [f0 + d, 1]]));

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const LAB: V3 = [200, 0, 0], BRAIN: V3 = [400, 0, 0];
/** the stage: its back wall (z), its front edge; the crowd's wall (z, height), the second row (z, floor) */
export const BACK_Z = -6.4, EDGE_Z = 1.3, WALL = { z: 2.3, h: 0.92 }, ROW2 = { z: 3.5, y: 0.98 };
/** UMM: where it stands, width / height / depth (m) */
export const UMM0: V3 = [0, 0, -4.75], UMM = { w: 2.7, h: 2.35, d: 1.6 };
/** where a word leaves (beside his head), the bridge: centre, one block's edge */
export const OUT: V3 = [0.42, 1.5, -0.35], BR = { y: 1.72, z: -4.1, s: 0.5, n: 5, gap: 0.545 };
/** the goose (on the crowd's wall) and her stamp */
export const GOOSE: V3 = [0.02, WALL.h, 2.36], STAMP: V3 = [-0.58, WALL.h, 2.4];

// ================================================================ THE WORDS ================================================================
/** one block in the air: icon 0 star, 1 house, 2 boat, 3 cake, 4 sun; -1 = blank */
export type Blk = { p: V3; s: [number, number, number]; r: number; ry: number; icon: number; gold?: number; grey?: number; blank?: number };
/** THE BRIDGE: the frame block i lands (on its word) */
export const LANDS = [5, 11, 17, 22, 29];
const FLY = 8;
const brX = (i: number) => (i - 2) * BR.gap;
/** THE BRIDGE OF THE HOOK (it starts with the last frames of the film: the first word is already on its way) */
export const wordsAt = (f: number): Blk[] => {
  const g = f >= BEAT.firstWord - 9 ? f - TOTAL : f, out: Blk[] = []; if (g > 60) return out;
  for (let i = 0; i < BR.n; i++) {
    const L = LANDS[i], u = clamp01((g - L + FLY) / FLY); if (g < L - FLY) continue;
    const e = 1 - Math.pow(1 - u, 1.6), T: V3 = [brX(i), BR.y + 0.03 * Math.cos((i - 2) * 1.1), BR.z], p: V3 = [OUT[0] + (T[0] - OUT[0]) * Math.pow(u, 1.1), OUT[1] + (T[1] - OUT[1]) * e + 0.3 * Math.sin(u * Math.PI) * (1 - 0.3 * u), OUT[2] + (T[2] - OUT[2]) * Math.pow(u, 1.25)];
    let sy = 1, sx = 1, k = 0.42 + 0.58 * smooth(u * 1.15); const a = u < 1 ? 0 : ring(g, L, -0.2, 3, 0.95); sy += a; sx -= 0.5 * a;
    if (u >= 1) for (let j = i + 1; j < BR.n; j++) if (Math.abs(j - i) === 1) p[1] += -0.05 * (g >= LANDS[j] ? Math.exp(-(g - LANDS[j]) / 3) * Math.cos((g - LANDS[j]) * 0.9) * clamp01(g - LANDS[j] + 0.5) : 0);
    // UMM comes down: the whole bridge goes flat like a cushion
    const w = f >= BEAT.ummLand - 3 && f < 100 ? Math.pow(clamp01((f - BEAT.ummLand + 3) / 3), 1.4) : 0; if (w > 0) { p[1] = p[1] * (1 - w) + 0.0 * w; p[0] *= 1 + 0.16 * w; sy *= 1 - 0.72 * w; sx *= 1 + 0.16 * w; if (w >= 1) { const q = ring(f, BEAT.ummLand, 0.1, 5, 0.8); sy += q; } p[2] += 0.45 * w; }
    out.push({ p, s: [BR.s * sx * k, BR.s * sy * k, BR.s * k * 0.9], r: (1 - u) * (i % 2 ? 2.4 : -2.4) + ring(g, L, 0.1, 3, 1), ry: 0, icon: i });
  }
  return out;
};
/** the same flat blocks stay under him as long as the gold evening lasts */
export const flatAt = (f: number) => { const id = shotAt(f).id; return id === 1 ? f >= BEAT.ummLand : id >= 2 && id <= 6; };

// ================================================================ THE UMM ================================================================
/** p = the middle of its foot, s = size, sq (< 0 squash), sh = shear (m at the top, + x), yaw (rad), tw = the upper half turns (rad), lid 0..1, look, mouth 0 flat .. 1 a tiny o, cap: m above the head (undefined = none), door 0..1 */
export type UmmS = { on: boolean; p: V3; s: number; sq: number; sh: number; yaw: number; tw: number; lid: number; look: [number, number]; mouth: number; cap?: number; capR?: number; door: number; open: boolean; glow: number };
const U0 = (o: Partial<UmmS> = {}): UmmS => ({ on: true, p: [...UMM0], s: 1, sq: 0, sh: 0, yaw: 0, tw: 0, lid: 0.46, look: [0, 0.1], mouth: 0, door: 0, open: false, glow: 0, ...o });
const breath = (f: number) => 0.012 * Math.sin((f * 2 * Math.PI) / 51);
export const ummAt = (f: number): UmmS => {
  const id = shotAt(f).id, o = U0({ sq: breath(f) });
  if (id === 1) {
    if (f < BEAT.ummOut) return { ...o, on: false }; const B = BEAT.ummBig, L = BEAT.ummLand;
    const u = clamp01((f - BEAT.ummOut) / (B - BEAT.ummOut)), k = f < B ? 0.07 + 0.07 * smooth(u) : 0.14 + 0.86 * k1(f, [[B, 0], [B + 2, 0.72], [B + 4, 1.1], [B + 6, 1]]); o.s = k;
    const top = 2.15; o.p = f < B ? [OUT[0] + (0 - OUT[0]) * u, OUT[1] + (top - OUT[1]) * u + 0.35 * Math.sin(u * Math.PI), OUT[2] + (UMM0[2] - OUT[2]) * u] : [0, f < L ? top * (1 - Math.pow(clamp01((f - B) / (L - B)), 2)) : 0, UMM0[2]];
    o.sq = f < B ? 0.12 * Math.sin(f * 1.4) : f < L ? 0.1 * smooth((f - B - 2) / 3) : ring(f, L, -0.3, 5.5, 0.72); o.lid = T(f, [[B, 1], [BEAT.ummEyes, 1], [BEAT.ummEyes + 3, 0.42], [61, 0.46]]); o.look = [0, T(f, [[BEAT.ummEyes, 0.1], [56, 0.1], [59, 0.55]])]; return o;
  }
  if (id === 3) { o.look = [T(f, [[97, 0.1], [99, 0.1], [102, -0.5], [104, -0.5], [107, 0.5]]), 0.5]; o.sq += ring(f, BEAT.clothLand, -0.06, 4, 0.8); o.sh = 0.02 * Math.sin(f * 0.3); return o; }
  if (id === 5) { // it looks at the sun; as it sinks down with a sigh, the sun sinks with it
    const n = smooth((f - BEAT.sunDown) / (BEAT.sunGone - BEAT.sunDown)), r = smooth((f - BEAT.sunGone - 2) / 5), tn = whip(f, BEAT.turnSun, 6, 0.1, 0.06) * (1 - smooth((f - BEAT.sunGone - 1) / 5)); o.yaw = 0.35 - 0.18 * tn; o.tw = -0.45 * tn; o.look = [-0.9 * tn, 0.05 + 0.5 * n * (1 - r)]; o.lid = T(f, [[158, 0.5], [173, 0.5], [178, 0.2], [189, 0.9], [192, 0.9], [196, 0.44]]); for (const b of [170]) o.lid = Math.max(o.lid, lidEnv(f, b, 1.5, 1, 2)); o.sq += -0.2 * n * (1 - r) + ring(f, BEAT.sunGone + 7, 0.05, 4, 0.8); return o;
  }
  if (id === 6) { o.open = true; o.door = whip(f, BEAT.door, BEAT.doorOpen - BEAT.door, 0.02, 0.05); o.look = [T(f, [[200, 0], [204, 0], [209, -0.75], [219, -0.75], [224, 0]]), T(f, [[200, 0.1], [209, 0.6], [219, 0.6], [224, 0.05], [241, 0.05], [244, -0.7], [250, -0.7], [254, 0.05]])]; o.sq += ring(f, BEAT.doorOpen, 0.02, 3, 0.9) + ring(f, BEAT.signal, 0.035, 4, 0.8) + ring(f, BEAT.cap, -0.05, 4, 0.8); o.lid = Math.max(0.42, lidEnv(f, 230, 2, 1, 2), lidEnv(f, 256, 1.5, 1, 2)); o.cap = f < BEAT.cap - 7 ? undefined : dropY(f, BEAT.cap, 1.6, 7, 0.1); o.capR = ring(f, BEAT.cap, 0.12, 4, 0.8); o.glow = 0.5 * smooth((f - BEAT.door) / 10) + 0.5 * smooth((f - BEAT.signal + 1) / 3); return o; }
  if (id === 7) { o.cap = 0; o.look = [T(f, [[260, -0.8], [289, -0.35], [293, 0.75], [299, 0.0], [303, -0.6], [309, -0.6], [314, 0]]), T(f, [[260, 0.75], [299, 0.7], [311, 0.6], [314, 0.05]])]; o.lid = Math.max(0.42, lidEnv(f, BEAT.waitBlink, 2, 1, 2)); o.sq += ring(f, BEAT.wait, -0.035, 4, 0.8); return o; }
  if (id === 17) { const L = BEAT.umm2Land, k = clamp01((f - BEAT.umm2 + 2) / (L - BEAT.umm2 + 2)); if (f < BEAT.umm2 - 2) return { ...o, on: false }; o.s = 1; o.sq = f < L ? -0.96 + 1.1 * smooth(k) : ring(f, L, 0.14, 5, 0.6); o.lid = T(f, [[L, 0.9], [L + 3, 0.42]]); o.look = [T(f, [[L, 0], [701, 0.7]]), T(f, [[L, 0], [701, 0.5]])]; return o; }
  if (id === 19) { o.lid = Math.max(0.42, lidEnv(f, 757, 2, 1, 2)); o.look = [0, T(f, [[746, 0.5], [766, 0.6]])]; return o; }
  if (id === 21) { const L = BEAT.tiny, H = BEAT.hopOff; o.look = [0, T(f, [[780, 0.6], [L, 0.6], [L + 3, -0.85], [799, -0.85], [802, 0.1]])]; o.lid = Math.max(T(f, [[780, 0.42], [L - 1, 0.42], [L + 2, 0.2], [798, 0.24], [802, 0.42]]), lidEnv(f, 801, 1.5, 1, 1.5)); o.sq += ring(f, L, -0.05, 4, 0.8) - 0.22 * smooth((f - BEAT.crouch) / 2.5) * (f < H ? 1 : 0) + (f >= H ? 0.16 : 0); if (f >= H) { const u = f - H; o.p[1] = 0.62 * u + 0.09 * u * u; o.on = f < 814; } return o; }
  if ([2, 4, 8, 18, 20].includes(id)) return { ...o, on: false };   // (behind the lens)
  return { ...o, on: false };
};
/** THE TINY UMM of the last laugh: it leaves beside his head like a word and lands on the big one's head */
export const tinyAt = (f: number): UmmS => {
  const s = 0.25, L = BEAT.tiny; if (f < BEAT.tinyOut || f >= TOTAL) return U0({ on: false }); const u = clamp01((f - BEAT.tinyOut) / (L - BEAT.tinyOut)), b = ummAt(f), top: V3 = [0, b.p[1] + UMM.h * (1 + b.sq) - 0.01, UMM0[2] + 0.35], o = U0({ s: s * (0.45 + 0.55 * smooth(u)), sq: f < L ? 0.12 : ring(f, L, -0.3, 4, 0.8) + breath(f), lid: 0.46, look: [0, 0.1] });
  o.p = u < 1 ? [OUT[0] + (top[0] - OUT[0]) * u, OUT[1] + (top[1] - OUT[1]) * u + 0.42 * Math.sin(u * Math.PI), OUT[2] + (top[2] - OUT[2]) * Math.pow(u, 1.2)] : top; if (f >= L) { o.look = [0, T(f, [[L, 0.1], [L + 3, 0.9], [798, 0.9], [801, 0.1]])]; o.lid = Math.max(o.lid, lidEnv(f, 801, 1.5, 1, 1.5)); if (f >= BEAT.hopOff) { o.p[1] += 0.12 * (f - BEAT.hopOff); o.sq = 0.1; } else o.sq -= 0.2 * smooth((f - BEAT.crouch) / 2.5); } o.on = b.on; return o;
};
/** THE CLOTH over UMM: metres it still hangs above (> 0) or has slid down (< 0); undefined = none */
export const clothAt = (f: number): { y: number; sq: number } | undefined => { const id = shotAt(f).id; if (id === 3) return f < BEAT.cloth - 1 ? undefined : { y: f < BEAT.clothLand ? 4.2 * (1 - Math.pow((f - BEAT.cloth + 1) / (BEAT.clothLand - BEAT.cloth + 1), 2)) : 0, sq: ring(f, BEAT.clothLand, -0.08, 4, 0.8) }; if (id === 5) return { y: -2.42 * Math.pow(clamp01((f - BEAT.clothOff) / (BEAT.clothDown - BEAT.clothOff)), 1.7) * 1.0, sq: 0 }; return undefined; };

// ================================================================ THE STAGE MACHINERY ================================================================
/** THE SUN: bearing (deg from - z towards - x), elevation, radius (deg), on */
export const sunAt = (f: number): { az: number; el: number; r: number; k: number } => { const id = shotAt(f).id; if (id === 5) { const n = smooth((f - BEAT.sunDown) / (BEAT.sunGone - BEAT.sunDown)); return { az: 26, el: 7.6 - 12.6 * n, r: 3.5, k: 1 }; } return { az: 52, el: 7, r: 3.4, k: 0 }; };
/** the lamps + windows: u = 0..1 their place in the wave */
export const lampAt = (f: number, u: number): number => { const id = shotAt(f).id; const P = (f0: number, n: number) => { const g = f - f0 - u * n; return g < 0 ? 0 : 1 + 0.9 * Math.exp(-g / 2.2) * (g < 0.5 ? 0.4 : 1); }; if (id === 5) return P(BEAT.lampsOn, 11); if (id === 17) return P(BEAT.lamps2 - 4, 11); if (id === 21) return 1 - smooth((f - BEAT.light) / 8); if (shotAt(f).look === "dusk") return 1; return 0; };
/** the whole village shakes (m, up) */
export const quakeAt = (f: number): number => { const id = shotAt(f).id; if (id === 2) return ring(f, BEAT.stamp, 0.07, 4.5, 1.7); if (id === 1) return ring(f, BEAT.ummLand, 0.05, 4, 1.7); if (id === 8) return 0.02 * Math.sin(f * 2.1) * win(f, BEAT.shake, BEAT.bigUp + 4, 6, 8); return 0; };
/** THE STAMP: 1 = up, 0 = down on its plate; the pedal under her foot */
export const stampAt = (f: number): { y: number; sq: number; pedal: number } => { const id = shotAt(f).id; if (id === 2) { const S0 = BEAT.stamp; const y = f < S0 - 2 ? 1 + 0.12 * smooth((f - BEAT.footUp) / 5) : f < S0 ? 1.12 * (1 - Math.pow((f - S0 + 2) / 2, 2)) : f < BEAT.stampUp ? 0.12 * Math.abs(Math.sin((f - S0) * 0.8)) * Math.exp(-(f - S0) / 2.5) : smooth((f - BEAT.stampUp) / 6); return { y, sq: f >= S0 ? ring(f, S0, -0.16, 3, 0.9) : 0, pedal: f < S0 - 1 ? 0 : f < BEAT.stampUp ? 1 : 1 - smooth((f - BEAT.stampUp) / 4) }; } if (id === 18) return { y: 1 - 0.12 * win(f, BEAT.gooseNo, BEAT.gooseGives + 1, 4, 4), sq: 0, pedal: 0.3 * win(f, BEAT.gooseNo, BEAT.gooseGives + 1, 4, 4) }; return { y: 1, sq: 0, pedal: 0 }; };
/** THE SIGN with the question mark: metres above its place, its swing (rad) */
export const signAt = (f: number): { on: boolean; y: number; r: number; s: number } => { const id = shotAt(f).id; if (id !== 4 || f < BEAT.sign - 6) return { on: false, y: 0, r: 0, s: 1 }; return { on: true, y: dropY(f, BEAT.sign, 1.9, 6, 0.06), r: swing(f, BEAT.sign, 0.12, 9, 0.42), s: 1 + ring(f, BEAT.sign, 0.06, 3, 0.9) }; };
export const SIGN: V3 = [0, 1.92, -0.05];
/** THE CONTROL ROOM: the word lights up 0..1.. (a small flash), the crew looks up */
export const roomAt = (f: number) => ({ k: f < BEAT.signal - 1 ? 0 : 1 + 0.6 * Math.exp(-(f - BEAT.signal) / 3), crew: smooth((f - BEAT.crewTurn) / 4), hop: (i: number) => 0.05 * Math.max(0, Math.sin(clamp01((f - BEAT.signal - i) / 6) * Math.PI)) });
/** THE BARRIER slides in from the right (m still to go); the word blocks on their bridge hop along and queue up */
export const barAt = (f: number) => 3.2 * Math.pow(1 - clamp01((f - BEAT.bar) / (BEAT.wait - 1 - BEAT.bar)), 1.8) - ring(f, BEAT.wait - 1, 0.04, 3, 0.9);
export const BRIDGE2 = { y: 0.66, z: -2.9, s: 0.38 };
export const QUEUE_X = [-0.46, -0.86, -1.26, -1.66];
export const hoppersAt = (f: number): Blk[] => {
  // they come hopping one behind the other; the first two are over already when the barrier shuts, the rest bump into each other
  const out: Blk[] = [], s = BRIDGE2.s, V = 0.043, P = 8; for (let i = 0; i < 6; i++) { const lead = i < 2, x0 = 0.5 - i * 0.44 - V * 0 , free = x0 + V * (f - 260) - 0.35; let x = free, stop = 1e9; if (!lead) { x = Math.min(free, QUEUE_X[i - 2]); stop = 260 + (QUEUE_X[i - 2] + 0.35 - x0) / V; }
    const st = f >= stop, ph = ((f + i * 3) % P) / P, h = st ? 0 : 0.17 * Math.sin(ph * Math.PI), land = st ? ring(f, stop, -0.16, 3.5, 0.9) : 0.1 * (0.5 - Math.sin(ph * Math.PI)) * -1; const w = st && f > stop + 8 ? 0.025 * Math.max(0, Math.sin((f + i * 5) * 0.5)) : 0; if (Math.abs(x) > 2.4) continue;
    out.push({ p: [x, BRIDGE2.y + 0.1 + h + w, BRIDGE2.z - 0.05], s: [s * (1 - 0.5 * land), s * (1 + land), s * 0.8], r: st ? ring(f, stop, -0.16, 3.5, 0.85) : -0.06 + 0.12 * ph, ry: 0, icon: (i * 2 + 1) % 5 }); } return out;
};
/** SOMETHING BIG behind the hills: 0 = hidden .. 1 = up */
export const riseAt = (f: number): number => { const id = shotAt(f).id; if (id === 8) return 0.86 * smooth((f - BEAT.shake - 2) / (BEAT.bigUp - BEAT.shake)) + 0.14 * whip(f, BEAT.bigUp - 4, 6, 0.0, 0.3); if (id === 18 || id === 20) return 1; return 0; };

// ================================================================ THE BRAIN THEATRE ================================================================
/** rows of helpers (row 0 = in front): n, z, y; the glow runs from the back row to the front */
export const HELP = { rows: 6, z: (r: number) => -r * 0.62, y: (r: number) => r * 0.36, n: (r: number) => 5 + (r % 2 ? 1 : 0) + 2 * Math.floor(r / 2), s: 0.4, gap: 0.5 };
/** the frame in which the wave reaches helper (row, x) */
export const wakeF = (r: number, x: number) => BEAT.wave + 2 + (HELP.rows - 1 - r) * 3.0 + 0.8 * Math.abs(x);
/** one helper: eyes open 0..1, hop (m), stretch, lean (rad), light 0..1 */
export const helperAt = (f: number, r: number, x: number, h: number) => { const g = f - wakeF(r, x), o = smooth(g / 3), z = 1 - o; return { o: o * (1 + 0.0 * h), hop: 0.2 * Math.max(0, Math.sin(clamp01(g / 8) * Math.PI)) + 0.05 * Math.max(0, Math.sin(clamp01((f - BEAT.leanIn - 3 * h) / 8) * Math.PI)), sq: z * (0.03 * Math.sin(f * 0.14 + h * 6) - 0.08) + (g > 0 ? 0.16 * Math.exp(-g / 4) * Math.cos(g * 0.7) : 0), lean: z * (h - 0.5) * 0.34 + z * 0.03 * Math.sin(f * 0.14 + h * 6), k: clamp01(g / 2) * (1 + 0.8 * Math.exp(-Math.max(0, g) / 3)) }; };
/** the big window (the listener's own two eyes): how far its lids are up */
export const lidsAt = (f: number) => 0.14 + 0.86 * smooth((f - BEAT.wave + 3) / 8) - 0.7 * lidEnv(f, 422, 1.5, 0.5, 2);

// ================================================================ THE LAB ================================================================
export const SUBJ_Z = -1.35, BELT = { y: 0.8, z: -0.35, s: 0.27 };
/** the belt: metres it has run; it stops for the little UH */
export const beltAt = (f: number): number => { const v = 0.0125, a = BEAT.uhIn - 6; if (shotAt(f).id !== 12) return v * (f - 430); return v * (Math.min(f, a) - 524) + (f > a ? v * 6 * (1 - Math.exp(-(f - a) / 6)) : 0); };
/** the blocks of the belt */
export const UH0 = 0.425;
export const beltBlocks = (f: number): Blk[] => {
  const id = shotAt(f).id, s = BELT.s, out: Blk[] = [], d = beltAt(f); if (id === 11) return out;
  if (id === 10) { for (let i = -4; i < 9; i++) { const x = -1.3 + i * 0.42 + d; if (Math.abs(x) > 1.5) continue; out.push({ p: [x, BELT.y, BELT.z], s: [s, s, s], r: 0, ry: 0, icon: ((i % 4) + 4) % 4 }); } return out; }
  // the replay: grey words ... then the little UH ... and the word right after it turns gold (they run to the left: the UH comes first, its word follows on the right)
  for (let i = 0; i < 6; i++) { const x = UH0 + (i ? 0.44 - i * 0.44 : 0.4) - d; const g = i === 0; const k = g ? smooth((f - BEAT.gold) / 3) : 0; if (i === 1 || i === 2) continue; if (x < -1.1) continue; const a = g ? ring(f, BEAT.gold, 0.22, 4, 0.8) : ring(f, BEAT.uhLand, 0.06, 3, 0.9); out.push({ p: [x, BELT.y + (g ? 0.12 * Math.max(0, Math.sin(clamp01((f - BEAT.gold) / 7) * Math.PI)) : 0), BELT.z], s: [s * (1 - 0.4 * a), s * (1 + a), s], r: 0, ry: 0, icon: [0, 1, 3, 2, 1, 3][i], grey: g ? 1 - k : smooth((f - 532 - (4 - i) * 5) / 5), gold: k }); } return out;
};
/** the little UH creature */
export const uhAt = (f: number): UmmS => { const x = UH0 - beltAt(f), L = BEAT.uhLand, u = clamp01((f - BEAT.uhIn + 1) / (L - BEAT.uhIn + 1)); return U0({ on: shotAt(f).id === 12 && f >= BEAT.uhIn - 1, p: [LAB[0] + x, BELT.y - 1.15 * (1 - u) + 2.2 * u * (1 - u), BELT.z + 0.5 * (1 - smooth((u - 0.55) / 0.45))], s: 0.125, sq: f < L ? 0.12 : ring(f, L, -0.28, 4, 0.8) + ring(f, BEAT.uh, 0.12, 4, 0.8), lid: T(f, [[L, 0.8], [L + 3, 0.35], [589, 0.35]]), look: [T(f, [[572, 0], [577, 0.7], [589, 0.7]]), 0.1], mouth: win(f, BEAT.uh - 1, 584, 2, 3) }); };
/** THE HEAD PICTURE in the close shot: which blocks come up to the shelf [icon, frame it lands, x on the shelf, gold, frame it slips off] */
export const SHELF: { icon: number; L: number; x: number; gold: boolean; off: number }[] = [{ icon: 1, L: BEAT.shelf1, x: -0.24, gold: false, off: 508 }, { icon: 2, L: BEAT.shelf2, x: 0.24, gold: false, off: 513 }, { icon: 0, L: BEAT.better, x: 0, gold: true, off: 1e9 }];
export const shelfGlow = (f: number) => (f < BEAT.better ? 0 : 1 + 0.8 * Math.exp(-(f - BEAT.better) / 4));

// ================================================================ THE WHITE EMPTINESS ================================================================
/** the blank blocks round him: [x, y, z, size, turn]; their picture goes out one after the other */
export const BLANKS: [number, number, number, number, number][] = [[-1.25, 0.2, -1.2, 0.62, 0.2], [1.2, 0.16, -0.9, 0.56, -0.25], [-0.98, 1.66, -1.7, 0.54, -0.12], [1.02, 1.85, -1.6, 0.58, 0.14], [-2.5, 0.9, -2.8, 0.75, 0.3], [2.4, 1.1, -3.0, 0.7, -0.2], [-0.2, 2.55, -2.6, 0.62, 0.1], [2.1, 2.9, -4, 0.7, -0.3], [-2.4, 2.9, -4, 0.75, 0.25]];
export const blankAt = (f: number): Blk[] => BLANKS.map(([x, y, z, s, r], i) => { const id = shotAt(f).id, b = BEAT.blanks[Math.min(5, i % 6)], pn = id >= 14, j = pn ? 0.05 * Math.sin(f * 2.3 + i * 2) : 0, a = ring(f, b, 0.16, 4, 0.8), fall = f < 603 ? 0 : 0; return { p: [x + j, y + 0.06 * Math.sin(f * 0.12 + i * 1.7) + fall + (pn ? 0.05 * Math.abs(Math.sin(f * 0.9 + i)) : 0) + (id === 16 && i === 6 ? 1 : 0), z] as V3, s: [s * (1 - 0.4 * a), s * (1 + a), s] as V3, r: r + 0.05 * Math.sin(f * 0.09 + i) + (pn ? 0.12 * Math.sin(f * 1.1 + i) : 0), ry: 0, icon: (i * 2) % 5, blank: smooth((f - b + 1) / 2) }; });

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "v1" | "v2" | "v3" | "v4" | "v5" | "v6" | "t1" | "t2";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "v1", "v2", "v3", "v4", "v5", "v6", "t1", "t2"], ALL: Who[] = ["v6", "v4", "v3", "v2", "v5", "v1", "t1", "t2", "bean"];
export const SIZE: Record<Who, number> = { bean: 1, v1: 1, v2: 1.02, v3: 0.98, v4: 1.03, v5: 1, v6: 1, t1: 1, t2: 1 };
export const partOf = (_w: Who, _id: number): "all" | "top" | "head" => (_w[0] === "v" || _w[0] === "t" ? "top" : "all");
const CROWD = [2, 8, 18, 20];
export const inShot = (id: number): Who[] => { if (id === 2) return ["v3", "v4"]; if (CROWD.includes(id)) return ["v1", "v2", "v3", "v4"]; if (id >= 10 && id <= 12) return id === 11 ? ["t1"] : ["t1", "t2"]; if ([1, 3, 4, 5, 13, 14, 15, 16, 17, 19, 21].includes(id)) return ["bean"]; return []; };
/** the crowd's places (+ x = screen-left for them: the lens stands on the stage) */
const SEATS: Partial<Record<Who, V3>> = { v1: [0.655, 0, 2.95], v2: [0.78, ROW2.y, ROW2.z + 0.45], v3: [0.1, ROW2.y, ROW2.z + 0.45], v4: [-0.6, ROW2.y, ROW2.z + 0.45], v5: [1.35, 0, 2.95], v6: [-1.4, ROW2.y, ROW2.z + 0.45] };
/** BEAN's place in the picture with the sun; behind his giant */
export const SUNP: V3 = [0.28, 0, 0.25];
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "bean") { if (id === 3) return [T(f, [[97, 0], [BEAT.hideL, 0], [BEAT.hideL + 4, -0.2], [BEAT.hideR, -0.2], [BEAT.hideR + 4, 0.06]]), 0, 0]; if (id === 5) return [...SUNP]; if (id === 15) return [0.12 * Math.sin((f - 650) * 0.75), 0, 0]; return [0, 0, 0]; }
  if (w === "t1" || w === "t2") return at(LAB, (w === "t1" ? -1 : 1) * (id === 11 ? 0.0 : id === 12 ? 0.37 : 0.39), 0, SUBJ_Z);
  return SEATS[w];
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  ...(["v1", "v2", "v3", "v4", "v5", "v6"] as Who[]).map((w, i) => ({ w, f: BEAT.stamp + (i % 3), h: 0.12, n: 8, an: 0, sq: 0.1 })),
  { w: "bean", f: BEAT.hideL, h: 0.05, n: 5, an: 1, sq: 0.08 }, { w: "bean", f: BEAT.hideR, h: 0.05, n: 5, an: 1, sq: 0.08 }, { w: "t1", f: BEAT.better + 1, h: 0.05, n: 7, an: 2, sq: 0.1 }, { w: "t1", f: BEAT.gold + 1, h: 0.05, n: 6, an: 0, sq: 0.08 }, { w: "t2", f: BEAT.gold + 2, h: 0.05, n: 6, an: 0, sq: 0.08 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  ...LANDS.map((f, i) => ({ f, kick: 0.22, id: "word" + (i + 1), in: [1] })), { f: BEAT.ummLand, kick: 1.6, id: "UMMLANDS", in: [1] }, { f: BEAT.stamp, kick: 1.4, id: "STAMP", in: [2] }, { f: BEAT.clothLand, kick: 0.5, id: "cloth", in: [3] }, { f: BEAT.sign, kick: 0.8, id: "SIGN", in: [4] }, { f: BEAT.sunGone, kick: 0.2, id: "sunclick", in: [5] },
  { f: BEAT.doorOpen, kick: 0.4, id: "door", in: [6] }, { f: BEAT.signal, kick: 0.6, id: "SIGNAL", in: [6] }, { f: BEAT.cap, kick: 0.2, id: "cap", in: [6] }, { f: BEAT.wait - 1, kick: 0.9, id: "WAIT", in: [7] }, { f: BEAT.shake, kick: 0.3, id: "rumble", in: [8] }, { f: BEAT.big, kick: 0.8, id: "BIG", in: [8] }, { f: BEAT.bigUp, kick: 0.9, id: "BIGUP", in: [8] },
  { f: BEAT.attention, kick: 0.8, id: "ATTENTION", in: [9] }, { f: BEAT.shelf1, kick: 0.15, id: "grey1", in: [11] }, { f: BEAT.shelf2, kick: 0.15, id: "grey2", in: [11] }, { f: BEAT.better, kick: 0.9, id: "CLONK", in: [11] }, { f: BEAT.uhLand, kick: 0.35, id: "UH", in: [12] }, { f: BEAT.gold, kick: 0.4, id: "gold", in: [12] },
  { f: BEAT.umm2Land, kick: 0.3, id: "UMM2", in: [17] }, { f: BEAT.tiny, kick: 0.25, id: "TINY", in: [21] }, { f: BEAT.hopOff, kick: 0.6, id: "HOPOFF", in: [21] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id; if (id === 5) return 0.2 * smooth((f - BEAT.sunDown) / 11) * (1 - 0.45 * smooth((f - BEAT.lampsOn - 4) / 8)); if (id === 8 || id === 18 || id === 20) return 0.1; if (id === 17) return 0.1 * smooth((f - BEAT.village) / 12); if (id === 19) return 0.1 - 0.08 * smooth((f - BEAT.glow) / 12); if (id === 21) return 0.02; return 0; };
/** the soft glow that gathers behind him for the greatest word in the world */
export const haloAt = (f: number): number => { const id = shotAt(f).id; if (id === 19) return smooth((f - BEAT.glow) / 13); if (id === 21) return 1 - smooth((f - BEAT.forget) / 7); return 0; };
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE GOOSE ----------------
/** turn -1..1 (+ = screen-right), lids, look, brow (< 0 = strict), foot = the stamping foot up (m), lean (rad), sq, hop, neck (m), beak 0 shut */
export type GooseS = { turn: number; lid: number; look: [number, number]; brow: number; foot: number; lean: number; sq: number; hop: number; neck: number; pitch: number; tilt: number };
export const gooseAt = (f: number): GooseS => {
  const id = shotAt(f).id, o: GooseS = { turn: 0.15, lid: 0.34, look: [0, 0], brow: -7, foot: 0, lean: 0, sq: 0.008 * Math.sin(f * 0.2), hop: 0, neck: 0, pitch: 0, tilt: 0 }, S0 = BEAT.stamp;
  if (id === 2) { const up = f < S0 ? smooth((f - BEAT.footUp) / 4) : 0; o.look = [T(f, [[61, 0], [66, 0], [69, 0.8], [S0, 0.8], [83, 0.8], [87, 0]]), T(f, [[61, 0], [S0, 0.35], [87, 0]])]; o.turn = T(f, [[61, 0], [67, 0], [71, 0.42], [83, 0.42], [88, 0]]); o.foot = 0.16 * up * (f < S0 - 1 ? 1 : 0.3); o.neck = 0.05 * up - 0.05 * win(f, S0, 86, 1, 5); o.sq += 0.06 * up + ring(f, S0, -0.14, 4, 0.8); o.lean = -0.06 * up + 0.03 * win(f, S0, 86, 1, 6); o.brow = -7 - 6 * win(f, S0 - 3, 90, 2, 4); o.lid = T(f, [[61, 0.34], [74, 0.3], [S0, 0.55], [84, 0.5], [87, 0.34]]); o.pitch = 0.25 * win(f, BEAT.gooseNod, 97, 2, 3); if (f > 91) o.lid = 0.5; return o; }
  if (id === 8) { const k = win(f, BEAT.shake, 340, 3, 5), t = whip(f, BEAT.gooseTurn, 6, 0.05, 0.08); o.hop = 0.02 * Math.abs(Math.sin(f * 1.05)) * win(f, BEAT.shake, BEAT.bigUp + 4, 4, 6); o.look = [0.7 * k * Math.sin((f - 327) * 0.5) - 0.9 * t, -0.5 * t]; o.turn = -0.75 * t; o.neck = 0.05 * t; o.lid = 0.34 - 0.34 * Math.max(k * 0.6, t); o.brow = -7 + 13 * t; o.pitch = -0.25 * t; return o; }
  if (id === 18) { // everybody nods; she wants to say NO ... her foot is up ... and gives in
    const n = win(f, BEAT.gooseNo, BEAT.gooseGives + 2, 4, 4), y = smooth((f - BEAT.gooseGives - 2) / 3); o.look = [T(f, [[708, 0], [713, -0.8], [718, -0.8], [722, 0.7], [732, 0.7], [736, 0]]), 0.15 * n]; o.turn = T(f, [[708, 0.1], [714, -0.3], [719, -0.3], [724, 0.3], [732, 0.3], [737, 0.05]]); o.foot = 0.1 * n; o.lid = 0.34 + 0.25 * y; o.brow = -7 + 6 * y; o.pitch = y * (0.22 + 0.22 * Math.sin((f - 736) * 0.62)); o.neck = 0.03 * n; return o; }
  if (id === 20) { const k = whip(f, BEAT.leanAll + 3, 5, 0.12, 0.06); o.lid = 0.34 - 0.34 * k; o.neck = 0.07 * k; o.sq += 0.09 * k; o.brow = -7 + 14 * k; o.look = [0, 0]; o.pitch = -0.05 * k; o.turn = 0; return o; }
  return o;
};

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "west";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad); collar = the raised collar over his face 0..1; tuft = the one combed strand springs up 0..1 */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number; press: number; collar: number; tuft: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "west", blow: 0, wet: 0, press: 0, collar: 0, tuft: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** the proud speaker: chin up, half-closed eyes, a small bounce on every word */
const speak = (o: Pose, f: number, g: number) => { o.pitch = -0.14; lids(o, 0.3); o.brow = 7; o.blush = 0.8; let q = 0; for (const L of LANDS) q += Math.max(0, Math.sin(clamp01((g - L + FLY + 1) / 6) * Math.PI)); o.sq += 0.055 * q; o.mouth = q > 0.45 ? "o" : "smile"; o.mk = q > 0.45 ? 0.45 : 0.9; o.look = [0.25, -0.25]; o.turn = 0.16; o.aR = o.aL = [0.016 * q, 0.02 * q]; o.tilt = 0.035 * Math.sin(g * 0.5); void f; };
const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.sq = 0.007 * Math.sin((f * 2 * Math.PI) / 25.5);
  if (id === 1) {
    speak(o, f, f); const b = smooth((f - BEAT.blankMind) / 3), L = BEAT.ummLand, U = BEAT.ummBig; if (b <= 0) return o;
    // ... and then: nothing there
    lids(o, 0.3 * (1 - b)); o.pitch = -0.14 * (1 - b); o.eyeK = T(f, [[33, 0], [37, 0.5], [U, 0.6], [L, 0.7], [L + 2, 1.15], [61, 1.0]]); o.pupil = T(f, [[33, 1], [38, 0.75], [L, 0.7], [L + 2, 0.5]]); o.mouth = f < U ? "o" : f < L ? "o" : f < 55 ? "wobble" : "flat"; o.mk = f < U ? 0.2 : f < L ? 0.5 : 1; o.look = [T(f, [[33, 0.25], [37, 0], [U, 0], [U + 2, 0.1], [L, 0], [55, 0], [58, 0]]), T(f, [[33, -0.25], [37, 0.05], [U, 0], [U + 2, -0.95], [L + 1, -0.95], [L + 4, 0.0]])]; o.turn = 0.16 * (1 - b); o.brow = 7 + 11 * b; o.worry = 7 * b; o.sq += ring(f, L, -0.1, 4.5, 0.8) + 0.02 * b; o.hop = 0.06 * Math.max(0, Math.sin(clamp01((f - L) / 6) * Math.PI)); o.neck = -0.035 * smooth((f - L + 1) / 2); o.tuft = smooth((f - L) / 2) * (1 + ring(f, L + 2, 0.5, 5, 0.9)); o.shrug = 0.02 * smooth((f - L + 1) / 2); return o;
  }
  if (id === 3) { // nothing to see here: he makes himself broad in front of the giant
    o.tuft = 1; o.eyeK = 0.45; o.brow = 12; o.worry = 7; const s = T(f, [[97, 0], [99, -1], [103, -1], [106, 1], [115, 1]]); o.lean = 0.07 * s; o.mouth = f < 110 ? "grin" : "purse"; o.mk = 0.6; o.look = [T(f, [[97, 0], [100, 0.7], [103, 0.7], [106, -0.7], [109, -0.7], [111, 0]]), f > 109 ? T(f, [[109, 0], [111, -0.6], [114, -0.6]]) : 0]; o.turn = 0.12 * s; o.aR = o.aL = [0.05, 0.03]; o.lR = [-0.06, 0]; o.lL = [0.06, 0]; o.sq += ring(f, BEAT.clothLand, -0.05, 3, 0.9); return o;
  }
  if (id === 4) { // smaller and smaller, until only two eyes look over the collar
    const k = whip(f, BEAT.shrink, 12, 0.08, 0.05), S0 = BEAT.sign; o.tuft = 1 - 0.3 * k; o.collar = clamp01(k); o.neck = -0.1 * k; o.shrug = 0.03 * k; o.sq += -0.1 * k + ring(f, S0, -0.07, 4, 0.8); o.brow = 6 + 6 * k; o.worry = 13; o.wet = 0.8 * k; o.eyeK = 0.35 + 0.3 * k; o.mouth = "wobble"; o.mk = 1; o.look = [T(f, [[115, 0.5], [120, 0], [S0 + 1, 0], [S0 + 3, 0], [150, 0], [153, 0.6]]), T(f, [[115, 0], [S0 - 3, 0], [S0 + 1, -0.9], [144, -0.9], [148, 0.1]])]; o.blush = 0.7 + 0.7 * k; o.tilt = 0.02 * Math.sin(f * 0.5); { const b = Math.max(lidEnv(f, BEAT.blinkOut, 1, 1, 1.5), lidEnv(f, BEAT.blinkOut + 5, 1, 0.5, 1.5)); lids(o, b); } return o;
  }
  if (id === 5) { // whistling: what giant?
    const w = f < BEAT.turnSun; o.tuft = 0.6; o.mouth = w ? "purse" : f < 186 ? "o" : "o"; o.mk = w ? 0.8 : 0.35; o.look = w ? [-0.8, -0.35] : [T(f, [[173, 0.4], [178, -0.5], [186, -0.5], [191, 0.2], [195, 0.8]]), T(f, [[173, 0], [178, -0.7], [189, 0.0], [195, -0.3]])]; o.turn = w ? -0.16 : T(f, [[173, 0], [178, -0.2], [190, -0.2], [195, 0.24]]); o.brow = w ? 8 : 13; o.eyeK = w ? 0 : T(f, [[173, 0.2], [186, 0.6], [192, 0.95]]); lids(o, w ? 0.2 : 0); o.lean = w ? 0.03 * Math.sin((f - 158) * 0.55) : 0; o.hop = w ? 0.018 * Math.abs(Math.sin((f - 158) * 0.55)) : 0; o.sq += ring(f, BEAT.sunGone, 0.04, 4, 0.8); return o;
  }
  if (id === 13) { const L = WF.blank; o.eyeK = T(f, [[589, 0.3], [L, 0.55], [L + 3, 1.0]]); o.pupil = T(f, [[589, 0.9], [L, 0.75], [L + 3, 0.5]]); o.tuft = 0.6 + 0.4 * smooth((f - L) / 3); o.brow = 8 + 8 * smooth((f - L) / 3); o.worry = 6; o.mouth = f < L ? "flat" : "o"; o.mk = f < L ? 0.8 : 0.35; const s = Math.sin((f - 589) * 0.21); o.look = [f < 632 ? 0.85 * s : 0, f < 616 ? -0.3 : 0]; o.turn = f < 632 ? 0.28 * s : 0; o.sq += ring(f, L, 0.05, 4, 0.8); return o; }
  if (id === 14) { const g = f - 640; o.spin = 2 * Math.PI * smooth((g + 1) / 9); o.eyeK = 1.1; o.pupil = 0.45; o.brow = 18; o.worry = 9; o.mouth = "o"; o.mk = 1; o.tuft = 1; o.aR = [0.05, 0.06]; o.aL = [0.05, 0.06]; o.hop = 0.05 + 0.03 * Math.sin(g * 1.2); o.sq = 0.05 * Math.sin(g * 1.4); o.lR = [-0.05, 0.06 * Math.max(0, Math.sin(g * 1.3))]; o.lL = [0.05, 0.06 * Math.max(0, -Math.sin(g * 1.3))]; return o; }
  if (id === 15) { const g = f - 650, s = Math.sin(g * 0.75); o.lean = -0.2 * s; o.bend = 0.12 * s; o.hop = 0.1 * Math.abs(Math.cos(g * 0.75)); o.lR = [-0.08 - 0.05 * Math.max(0, -s), 0.12 * Math.max(0, -s)]; o.lL = [0.08 + 0.05 * Math.max(0, s), 0.12 * Math.max(0, s)]; o.aR = [0.05, 0.06 * Math.abs(s)]; o.aL = [0.05, 0.06 * Math.abs(s)]; o.eyeK = 1.0; o.pupil = 0.6; o.look = [-0.8 * s, 0]; o.brow = 16; o.worry = 14; o.mouth = "wobble"; o.mk = 1; o.tuft = 1; o.tilt = -0.14 * s; o.cheek = 0.4; return o; }
  if (id === 16) { const g = f - 660; o.sq = 0.1 * smooth((g + 1) / 2) + 0.012 * Math.sin(f * 2.4); o.lean = 0.012 * Math.sin(f * 2.1); o.eyeK = 1.25; o.pupil = 0.35; o.brow = 21; o.worry = 4; o.mouth = "flat"; o.mk = 0.6; o.tuft = 1.2; o.neck = 0.02; o.blush = 0.1; o.shrug = 0.03; return o; }
  if (id === 17) { // out with the breath ... and there it is, an old friend
    const e = smooth((f - 670) / 12), L = BEAT.umm2Land, n = smooth((f - L) / 5); o.tuft = 1 - e; o.eyeK = 0.7 * (1 - e); o.pupil = 0.6 + 0.4 * e; o.cheek = 0.8 * win(f, 670, 686, 3, 6); o.sq += 0.05 * win(f, 669, 677, 3, 4) - 0.05 * win(f, 677, 692, 5, 6) - 0.02 * n; o.shrug = 0.03 * win(f, 669, 678, 3, 4) - 0.012 * e; lids(o, Math.max(0.9 * win(f, 676, 689, 4, 3), 0.1)); o.mouth = f < 676 ? "purse" : f < 688 ? "o" : f < L ? "o" : "smile"; o.mk = f < 676 ? 0.8 : f < 688 ? 0.2 : f < L ? 0.45 : 1; o.brow = 8 * (1 - e) + 5 * n; o.worry = 8 * (1 - e); o.look = [T(f, [[688, 0], [L, 0], [L + 4, -0.75]]), T(f, [[L, 0], [L + 4, -0.5]])]; o.turn = -0.26 * n; o.tilt = -0.05 * n; o.blush = 0.8; return o; }
  if (id === 19) { const k = smooth((f - 748) / 14); o.sq += 0.07 * k; o.pitch = -0.2 * k; o.shrug = 0.02 * k; o.cheek = 0.5 * k; lids(o, 0.3 * (1 - k) + 0.55 * k); o.brow = 8 * k; o.mouth = "smile"; o.mk = 0.8; o.look = [0, -0.3 * k]; o.aR = o.aL = [0.03 * k, 0.02 * k]; o.neck = 0.015 * k; o.blush = 0.9; return o; }
  if (id === 21) { // the greatest word in the world is ... is ...
    const F0 = BEAT.forget, k = smooth((f - F0) / 3), L = BEAT.tiny, c = smooth((f - BEAT.sheepish) / 3), r = smooth((f - 807) / 5); o.sq += 0.08 * (1 - k) + ring(f, F0 + 2, -0.05, 4, 0.8); o.pitch = -0.2 * (1 - k) - 0.14 * r; lids(o, 0.5 * (1 - k) + 0.3 * r); o.mouth = f < F0 + 1 ? "o" : f < L + 3 ? "o" : f < BEAT.sheepish ? "flat" : f < 808 ? "crook" : "smile"; o.mk = f < F0 + 1 ? 0.9 : f < L + 3 ? 0.25 : 0.9; o.eyeK = (T(f, [[F0, 0], [F0 + 3, 0.9], [L + 3, 0.8], [BEAT.sheepish, 0.5], [803, 0.25]])) * (1 - r); o.pupil = 1 - 0.4 * k * (1 - c); o.brow = 8 + 9 * k * (1 - c); o.worry = 8 * k * (1 - r); o.look = [T(f, [[F0, 0], [F0 + 3, 0.3], [F0 + 5, 0.8], [L - 1, 0.2], [L + 5, 0], [808, 0], [815, 0.22]]), T(f, [[780, -0.3], [F0 + 3, -0.6], [L, -0.95], [L + 6, -0.95], [L + 8, 0], [808, 0], [815, -0.23]])]; o.tuft = smooth((f - L) / 2) * (1 - smooth((f - 806) / 7)); o.tilt = 0.07 * c * (1 - r) + ring(f, L + 1, 0.04, 4, 0.9) * (1 - r); o.shrug = 0.025 * c * (1 - r); o.turn = 0.15 * r; o.blush = 0.8 + 0.5 * c * (1 - r); if (f >= 809) { const q = Math.max(0, Math.sin(clamp01((f - TOTAL - LANDS[0] + FLY + 1) / 6) * Math.PI)); o.sq += 0.055 * q; o.aR = o.aL = [0.016 * q, 0.02 * q]; if (q > 0.45) { o.mouth = "o"; o.mk = 0.45; } o.tilt += 0.035 * Math.sin((f - TOTAL) * 0.5) * r; } return o;
  }
  return o;
};
/** the crowd: they shake, stare, turn round, nod, lean in */
const VI: Partial<Record<Who, number>> = { v1: 0, v2: 1, v3: 2, v4: 3, v5: 4, v6: 5 };
const folkAct = (w: Who, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id, i = VI[w] ?? 0; o.sq = 0.008 * Math.sin(f * 0.2 + i * 1.7); o.blush = 0.6; o.mouth = "smile"; o.mk = 0.5;
  if (id === 2) { const S0 = BEAT.stamp, k = smooth((f - S0 + 1) / 2); o.look = [f < S0 ? [0.4, -0.6, 0.1, 0.7, -0.4, 0.5][i] * -1 : -0.2, 0.3 * k + 0.1]; o.eyeK = 0.9 * k * Math.exp(-Math.max(0, f - S0 - 9) / 8); o.brow = 4 + 12 * k; o.worry = 7 * k; o.mouth = f < S0 ? (i % 2 ? "flat" : "smile") : f < S0 + 11 ? "o" : "flat"; o.mk = f < S0 ? 0.5 : f < S0 + 11 ? 0.45 : 0.9; o.neck = -0.03 * smooth((f - S0 - 8) / 3); return o; }
  if (id === 8) { // the ground shakes; one after the other turns round
    const sh = win(f, BEAT.shake, BEAT.bigUp + 5, 3, 6), t0 = BEAT.headsTurn + [6, 0, 3, 8, 3, 5][i], t = whip(f, t0, 6, 0.06, 0.03); o.hop = 0.022 * Math.abs(Math.sin(f * 1.05 + i)) * sh; o.eyeK = 0.7 * smooth((f - BEAT.shake) / 3); o.brow = 12 * smooth((f - BEAT.shake) / 3); o.worry = 6; o.mouth = f < BEAT.shake + 1 ? "smile" : "o"; o.mk = 0.4; o.look = [f < BEAT.shake + 2 ? 0 : 0.8 * (i % 2 ? 1 : -1) * (f < t0 ? 1 : 0.3), f < t0 ? 0.35 : -0.5]; o.spin = (i % 2 ? 1 : -1) * Math.PI * t; o.pitch = -0.2 * t; return o; }
  if (id === 18) { const n = f > 712 ? smooth((f - 712 - i) / 4) : 0; o.pitch = n * (0.12 + 0.24 * Math.sin((f - 713 - i * 0.7) * 0.62)); o.happy = f > 722 && i !== 2 ? 1 : 0; o.mouth = i % 2 ? "grin" : "smile"; o.mk = 0.8; o.look = [0, 0]; o.brow = 5; o.blush = 0.9; if (f > 736 && f < 743 && i < 4) { o.happy = 0; o.look = [[-0.8, -0.4, 0, 0.6][i] * -1, 0.5]; } return o; }
  // 20: everybody leans forward; not a sound
  const k = whip(f, BEAT.leanAll + (i % 3), 5, 0.12, 0.05); o.eyeK = 0.5 + 0.4 * k; o.pupil = 1; o.wet = 0.6; o.brow = 8 + 7 * k; o.mouth = i % 2 ? "o" : "purse"; o.mk = 0.25; o.sq += 0.1 * k; o.neck = 0.045 * k; o.pitch = -0.08 * k; o.look = [0, 0]; o.tilt = [0.04, -0.03, 0, 0.04, -0.04, 0.03][i] * k; return o;
};
/** the two test people: earnest listeners */
const testAct = (w: "t1" | "t2", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id, sd = w === "t1" ? 1 : -1; o.mouth = "smile"; o.mk = 0.4; o.blush = 0.5; o.sq = 0.007 * Math.sin(f * 0.22 + (sd > 0 ? 0 : 1.4));
  if (id === 10) { const c = ((beltAt(f) / 0.42) % 1 + 1) % 1; o.look = [T(f, [[430, 0], [437, 0], [442, -0.7]]) * 1 + (f > 442 ? 1.4 * smooth(c * 1.2) * 1 : 0), f < 438 ? 0 : 0.75]; o.pitch = f < 438 ? 0 : 0.14; o.turn = 0.16 * o.look[0]; o.brow = 4; const n = 0.02 * Math.max(0, Math.sin(f * 0.493)); o.hop = n; o.tilt = 0.035 * sd * Math.sin(f * 0.246); return o; }
  if (id === 11) { const B = BEAT.better, k = smooth((f - B + 1) / 2); o.look = [T(f, [[477, 0], [482, 0.25], [507, 0.0], [511, 0.8], [519, 0.8]]), T(f, [[477, -0.5], [507, -0.95], [511, 0.4], [519, 0.7]])]; o.pitch = -0.18; o.eyeK = 0.15 + 0.7 * k * Math.exp(-Math.max(0, f - B - 10) / 10); o.brow = 4 + 10 * k; o.mouth = k > 0.5 ? "grin" : "flat"; o.mk = 0.9; o.wet = 0.6 * k; o.happy = 0; return o; }
  const L = BEAT.uhLand, u = smooth((f - L + 1) / 3), G = BEAT.gold, k = smooth((f - G) / 2); o.look = [f < L - 6 ? T(f, [[524, 0.5 * sd], [540, -0.4], [556, 0.2 * sd]]) : T(f, [[L - 6, 0.6 * sd], [G, 0.62 * sd], [G + 3, sd > 0 ? 0.85 : 0.1]]), 0.8]; o.pitch = 0.16; o.brow = 3 + 9 * u + 3 * k; o.eyeK = 0.35 * u + 0.45 * k; o.mouth = f < L ? "flat" : f < G ? "o" : "grin"; o.mk = f < L ? 0.7 : f < G ? 0.3 : 0.8; lids(o, f < L - 4 ? 0.42 : 0); o.sq += ring(f, L, 0.03, 4, 0.8); o.turn = 0.12 * o.look[0]; return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [20, 113, 167, 610, 628, 755], v1: [66, 324, 714], v2: [70, 326, 717], v3: [65, 323, 719, 739], v4: [92, 325, 715], v5: [90, 713], v6: [94, 716], t1: [434, 459, 480, 500, 531, 549, 584], t2: [436, 455, 472, 536, 552, 586] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "t1" || who === "t2" ? testAct(who, f) : folkAct(who, f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.19, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.054];
export const BUB_WIN: [number, number] = [716, BEAT.labelsOff], TELL_WIN: [number, number] = [746, BEAT.labelsOff];
export const bubbleAt = (t: number) => labelFrom(t * FPS, 715, WF.happened + 3, 742, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 4, BEAT.labelsOff - 4, 4), bob: f > 753 && f < 774 ? Math.abs(Math.sin(((f - 753) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const UM_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  jacket: "#d81e5c", jacketDk: "#8a0f4c", sweater: "#f5b32a", sweaterDk: "#c4741a", trousers: "#0f6a7c", trousersDk: "#0a3f58",
  umm: "#bda4f6", ummDk: "#7b62d8", ummHi: "#dccbff",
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
const X = (x: number, z = 0): V3 => [x, 0, z], LB = (x: number, z: number, y = 0): V3 => at(LAB, x, y, z), BN = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z);
const HK = { cy: 1.75 }, UF: V3 = [0, 0, UMM0[2] + UMM.d / 2];
export const CAMS: Record<number, CK[]> = {
  1: [FR(0, X(0), 1.2, 0.6, 40, 0, HK), FR(BEAT.ummLand, X(0), 1.18, 0.6, 40, 0, { ...HK, ease: "lin" }), FR(61, X(0), 1.16, 0.6, 40, 0, { ...HK, ease: "lin" })],
  2: [FR(61, X(-0.29, 2.4), 1.5, 0.535, 40, 180, { hy: 1.38, cy: 1.62 }), FR(97, X(-0.29, 2.4), 1.42, 0.535, 40, 180, { hy: 1.38, cy: 1.62, ease: "push" })],
  3: [FR(97, X(-0.37), 1.62, 0.6, 40, -15.5, { cy: 1.95 }), FR(115, X(-0.37), 1.58, 0.6, 40, -15.5, { cy: 1.95, ease: "push" })],
  4: [FR(115, X(0), 1.26, 0.52, 40, -58, { cy: 1.3 }), FR(BEAT.sign, X(0), 1.2, 0.56, 40, -58, { cy: 1.3, ease: "in" }), FR(158, X(0), 1.18, 0.56, 40, -58, { cy: 1.3, ease: "push" })],
  5: [FR(158, [0.67, 0, 0.11], 1.6, 0.61, 60, 20, { cy: 1.78 }), FR(200, [0.67, 0, 0.11], 1.57, 0.61, 60, 20, { cy: 1.78, ease: "push" })],
  6: [FR(200, UF, 3.4, 0.42, 40, 0, { hy: 1.62, cy: 1.2 }), FR(222, UF, 2.95, 0.43, 40, 0, { hy: 1.62, cy: 1.2 }), FR(260, UF, 2.84, 0.43, 40, 0, { hy: 1.62, cy: 1.2, ease: "push" })],
  7: [FR(260, UF, 3.1, 0.38, 40, 0, { hy: 1.62, cy: 1.75 }), FR(320, UF, 2.92, 0.38, 40, 0, { hy: 1.62, cy: 1.75, ease: "push" })],
  8: [FR(320, X(-0.03, 2.6), 1.86, 0.61, 44, 180, { hy: 1.28, cy: 1.72 }), FR(BEAT.bigUp, X(-0.03, 2.6), 1.92, 0.61, 44, 180, { hy: 1.28, cy: 1.72, ease: "in" }), FR(368, X(-0.03, 2.6), 1.88, 0.61, 44, 180, { hy: 1.28, cy: 1.72, ease: "push" })],
  9: [FR(368, BN(0, 0, 0.2), 1.32, 0.66, 44, 0, { hy: 0.24, cy: 0.62 }), FR(BEAT.wave, BN(0, 0, 0.2), 1.38, 0.66, 44, 0, { hy: 0.24, cy: 0.62, ease: "lin" }), FR(BEAT.attention, BN(0, 0, 0.2), 1.72, 0.7, 48, 0, { hy: 0.24, cy: 0.9 }), FR(430, BN(0, 0, 0.2), 1.58, 0.7, 48, 0, { hy: 0.24, cy: 0.8, ease: "push" })],
  10: [FR(430, LB(0, SUBJ_Z), 1.66, 0.43, 40, 0, { cy: 1.5 }), FR(477, LB(0, SUBJ_Z), 1.58, 0.43, 40, 0, { cy: 1.5, ease: "push" })],
  11: [FR(477, LB(0, SUBJ_Z), 1.42, 0.57, 40, 5, { cy: 1.3 }), FR(524, LB(0, SUBJ_Z), 1.36, 0.57, 40, 5, { cy: 1.3, ease: "push" })],
  12: [FR(524, LB(0, SUBJ_Z), 1.74, 0.36, 40, 0, { cy: 1.62 }), FR(589, LB(0, SUBJ_Z), 1.64, 0.36, 40, 0, { cy: 1.62, ease: "push" })],
  13: [FR(589, X(0), 9, 0.55, 40, 0, { hy: 0.8, cy: 1.2 }), FR(617, X(0), 5.4, 0.55, 40, 0, { hy: 0.8, cy: 1.2, ease: "lin" }), FR(623, X(0), 1.42, 0.58, 40, 0, { cy: 1.2 }), FR(640, X(0), 1.28, 0.58, 40, 0, { cy: 1.2, ease: "lin" })],
  14: [FR(640, X(0), 1.44, 0.58, 40, 0, { cy: 1.0 }), FR(650, X(0), 1.38, 0.58, 40, 0, { cy: 1.0, ease: "lin" })],
  15: [FR(650, X(0), 1.8, 0.35, 48, 16, { cy: 0.7 }), FR(660, X(0), 1.76, 0.35, 48, 16, { cy: 0.5, ease: "lin" })],
  16: [FR(660, X(0), 1.0, 0.52, 40, 0, { cy: 1.25 }), FR(669, X(0), 0.94, 0.52, 40, 0, { cy: 1.25, ease: "lin" })],
  17: [FR(669, X(0), 1.5, 0.6, 40, -12, { cy: 1.75 }), FR(682, X(0), 1.48, 0.6, 40, -12, { cy: 1.75, ease: "lin" }), FR(697, X(-0.3), 1.54, 0.6, 40, -12, { cy: 1.75, ease: "in" }), FR(708, X(-0.3), 1.52, 0.6, 40, -12, { cy: 1.75, ease: "lin" })],
  18: [FR(708, X(-0.03, 2.6), 1.96, 0.665, 44, 180, { hy: 1.28, cy: 1.72 }), FR(746, X(-0.03, 2.6), 1.89, 0.665, 44, 180, { hy: 1.28, cy: 1.72, ease: "push" })],
  19: [FR(746, X(0), 1.28, 0.525, 40, 0, HK), FR(766, X(0), 1.2, 0.525, 40, 0, { ...HK, ease: "push" })],
  20: [FR(766, X(0, 2.6), 1.84, 0.64, 40, 186, { hy: 1.28, cy: 1.4 }), FR(780, X(0, 2.6), 1.78, 0.64, 40, 186, { hy: 1.28, cy: 1.4, ease: "push" })],
  21: [FR(780, X(0), 1.18, 0.6, 40, 0, HK), FR(TOTAL, X(0), 1.2, 0.6, 40, 0, { ...HK, ease: "lin" })],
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
/** the roll of the picture (rad) */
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
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1]; if (s.place === "brain" || s.place === "void") return { cInf: 0, focus: s.place === "brain" ? BRAIN : [0, 1, 0] }; if (s.place === "lab") return { cInf: 0.0001, focus: at(LAB, 0, 1.4, SUBJ_Z) }; void f; return { cInf: 0, focus: [0, 1, 0] }; };
