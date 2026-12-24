// "Clock" (WHAT TIME IS IT? Attribute amnesia, Chen & Wyble 2015: people saw a letter well enough to find it, and right afterwards many could not say which one it was). Bean Stories short, timed to words.ts.
// TOTAL 856 frames (28.53 s); the mix is exactly MIX_SAMPLES = 1369600 samples at 48 kHz.
//
// THE PICTURE IDEA: A GRAND AIRPORT AT SUNRISE. BEAN's phone is a small CHARACTER: PHONE, a flat broad square buddy who hops out of its box, shows 8:43 and hops back in; every time BEAN forgets it at once.
//   Inside his head the time arrives as a priceless golden parcel with fanfare and red carpet ... and a bored WOMBAT behind a wide desk asks LATE?, stamps NO and tips it into the TRASH hatch without looking.
//   RUNNING JOKE: the wombat never looks up.   LAST LAUGH: everybody wants to know the time; confident face ... nothing; his plane rolls past behind him, the wombat at the window; PHONE sighs and hops up again = frame 0.
// ONE TABLE: SHOTS / CUTS / viewsAt, phoneAt, planeAt, numsAt, parcelsAt, plateAt, doorAt, signAt, wombAt, eyerAt, platesAt, kAt, whirlAt, lampAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/clock/cues.mjs [out.json]`.
// PLACES (metres): TERM (0): BEAN stands at x -.27, PHONE's box at + .36; the enormous windows at - z, the sun behind them; the wall board at + x. LAB (200). HALL (400) = behind his eyes. OFFICE (600) = the wombat.
// SAFETY + gates: projects/clock-short/CLOCK_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 856;
export const MIX_SAMPLES = 1369600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080]; it stands in the calm morning sky */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["WHAT TIME", false]], 116], [[["IS IT?", true]], 150]];
export const HOOK_OUT = 64, HOOK_TOP = 0.112, HOOK_X = 0.5;
export const HOOK_PULSE = [WF.time];
export const CAP_OFF: [number, number] = [-1, -1];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 69, 0.8], [69, 116, 0.8], [116, 151, 0.8], [151, 194, 0.81], [194, 230, 0.785], [230, 253, 0.79], [253, 283, 0.785], [283, 317, 0.79], [317, 367, 0.808], [367, 398, 0.8], [398, 426, 0.81], [426, 450, 0.79], [450, 484, 0.805], [484, 538, 0.808], [538, 571, 0.808], [571, 603, 0.808], [603, 633, 0.808], [633, 660, 0.808], [660, 711, 0.81], [711, 749, 0.79], [749, 786, 0.81], [786, TOTAL + 1, 0.8]];
/** the caption's middle per picture [from, to, x]: where it does not stand in the middle, there is somebody */
export const CAP_X: [number, number, number][] = [[0, 69, 0.78], [151, 194, 0.72], [194, 230, 0.44], [749, 786, 0.728]];
/** THE LOOP grid: 856 frames = 64 beats = 16 bars of 4/4 at 134.6 BPM; beat k starts at frame k * 13.375 = sample k * 21400 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  start: 0, lidShut0: 5, land0: 9, time: WF.time, phoneNods: 36, crouch: 47, away: WF.away, lidOpen1: 50, inBox: 58, lidShut1: 60,
  close: 69, no: WF.no, num1: WF.no, num2: 90, num3: 94, num4: 98, lookL: 103, lookR: 109,
  board: 116, boardPulse: WF.time2, shrug: 134,
  again0: 151, lidBang: 153, hopUp: 154, land1: 164, again: WF.again, pulse2: 177, tap: 180, eyeRoll: 184,
  weird: 194, planeIn: 194, planeStop: 214, shade: 200, shadeDone: 212, lamps: 212, dive: 223,
  hall: 230, parcelIn: 232, parcelLand: 243, hop1: 245, perfect: 253, fanfare: 254, breath: 259, gleam: 263, gleamEnd: 271, cheer: 272,
  office: 283, arrive: 300, chew1: 304, throw: 317, tip: 319, fall: 325, trash: WF.trash, gulp: 341, slam: 344, faces: 352, capSlip: 357,
  asked: 367, capFall: 372, capUp: WF.asked, wait: 398, parcel2: 403, late: WF.late, noShot: 426, noStamp: WF.no2, dull: 434,
  bye0: 450, drops: [444, 447, 450] as number[], bye: 459, bump: 465, yawn: 470,
  lab: 484, plates: [487, 490, 493, 496] as number[], scan: 500, found: 528, letter: 538, kOut: 540, kIn: 547, beam: 550,
  after: 571, sciIn: 573, sciStop: 586, blank: 580, lean: 590, many: 603, whirl: WF.couldnt, which: 633, letterFall: 648,
  sleep: 660, helpersPeek: 664, broken: WF.broken, close2: 711, eyeOpen: 717, lazy: WF.lazy, eyeShut: 738,
  ask: 749, turn: 754, bubble: WF.happened, puff: 772, tell: WF.tell, leanAll: 790, labelsOff: 813,
  last: 818, roll: 786, inhale: 822, nothing: 827, peek: 836, sigh: 841, crouch2: 848, hopOff: 850, sunBack: 838, endF: TOTAL,
} as const;

export type Look = "dawn" | "shade" | "hall" | "office" | "lab";
export type Place = "term" | "hall" | "office" | "lab";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 69, "dawn", "term"),        // THE HOOK: PHONE hops up, 8:43 ... and into its box, lid shut
  S(2, 69, 116, "dawn", "term"),      // NO idea: the numbers over his head let go one after the other
  S(3, 116, 151, "dawn", "term"),     // what time it is: he stands right under the giant wall board 8:43
  S(4, 151, 194, "dawn", "term"),     // AGAIN: PHONE bursts out, annoyed
  S(5, 194, 230, "dawn", "term"),     // NOW THE WEIRD PART: the plane rolls in and covers the sun; dive at his face
  S(6, 230, 253, "hall", "hall"),     // behind his eyes: the golden parcel falls in through the window
  S(7, 253, 283, "hall", "hall"),     // PERFECTLY: red carpet, horns, fanfare
  S(8, 283, 317, "office", "office"), // ... and arrives at the wombat's desk
  S(9, 317, 352, "office", "office"), // threw it in the TRASH: the long fall
  S(10, 352, 367, "hall", "hall"),    // the helpers' faces
  S(11, 367, 398, "office", "office"),// the wombat's portrait; its cap slips
  S(12, 398, 426, "office", "office"),// LATE? lights up over the next parcel
  S(13, 426, 450, "office", "office"),// NO
  S(14, 450, 484, "office", "office"),// BYE: a whole line of golden parcels
  S(15, 484, 538, "lab", "lab"),      // one study: four plates, three digits, one letter
  S(16, 538, 571, "lab", "lab"),      // the LETTER: K; she beams
  S(17, 571, 603, "lab", "lab"),      // right AFTER: the screen is empty, the scientist waits
  S(18, 603, 633, "lab", "lab"),      // many couldn't say ... her face goes empty
  S(19, 633, 660, "lab", "lab"),      // WHICH letter
  S(20, 660, 711, "office", "office"),// BROKEN?
  S(21, 711, 749, "office", "office"),// LAZY
  S(22, 749, 786, "shade", "term"),   // HAPPENED TO YOU? the passengers turn towards him
  S(23, 786, 818, "shade", "term"),   // TELL ME: they all want to know what time it is
  S(24, 818, TOTAL, "shade", "term"), // confident face ... nothing; the plane, the wombat, PHONE
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[5, "dawn", "shade", BEAT.shade, BEAT.shadeDone], [24, "shade", "dawn", BEAT.sunBack, 853]];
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
export const LAB: V3 = [200, 0, 0], HALL: V3 = [400, 0, 0], OFF: V3 = [600, 0, 0];
/** BEAN's place in the terminal; PHONE's box: middle, width, height, depth */
export const BEAN0: V3 = [-0.27, 0, 0], BOX: V3 = [0.355, 0, -0.04], BX = { w: 0.46, h: 0.74, d: 0.44 };
/** PHONE: width, height, depth of the body (without feet) */
export const PH = { w: 0.42, h: 0.4, d: 0.1, ft: 0.045 };
export const WIN_Z = -3.4, BOARD: V3 = [4.4, 2.93, -0.48];
/** the plane: middle of its body at rest, half length, height, half depth; the wombat's window (x from the middle) */
export const PLANE: V3 = [0, 0.1, -6.5], PL = { hl: 3.7, h: 3.4, hd: 1.6, wx: 3.0, wy: 1.62 };
/** the hall: the long low stage with the red carpet (top y, front z) */
export const STG = { y: 0.7, z: 0.5 };
/** the office: the top of the high counter, the parcel's place on the tipping plate, the wombat, its small desk */
export const CT = 2.75, SLOT: V3 = [-0.4, CT, -0.36], WOM: V3 = [0.47, CT, -0.78], DESK_H = 0.2;
export const HATCH = { x0: -0.9, x1: 0.1, y0: 1.22, y1: 1.8 }, SIGN: V3 = [0.2, 4.1, -0.7];
export const PAR = { w: 0.62, h: 0.52, d: 0.5 };

// ================================================================ PHONE ================================================================
/** y = base above the lid (m; < 0 inside the box), sq, r (rad), lid = the box lid 0 shut .. 1 wide open, eye = its eyelids 0..1, look, brow (< 0 = cross), num 0..1 the numbers, big = their pulse, mad 0..1 the screen goes red, foot = the tapping foot up (m) */
export type PhoneS = { y: number; sq: number; r: number; lid: number; eye: number; look: [number, number]; brow: number; num: number; big: number; mad: number; foot: number; in: boolean };
const PH0 = (o: Partial<PhoneS> = {}): PhoneS => ({ y: -0.62, sq: 0, r: 0, lid: 0, eye: 0, look: [0, 0], brow: 0, num: 0, big: 0, mad: 0, foot: 0, in: true, ...o });
export const phoneAt = (f: number): PhoneS => {
  const id = shotAt(f).id, o = PH0();
  if (id === 24 || id === 1) {
    const g = id === 24 ? f - TOTAL : f, T0 = BEAT.hopOff - TOTAL, L = BEAT.land0, P = BEAT.peek - TOTAL, C = BEAT.crouch2 - TOTAL;
    if (g < P) return o; o.in = false;
    if (g < T0) { // the lid goes up a hand's width: two tired eyes; a long sigh
      const k = smooth((g - P) / 4), s = win(f, BEAT.sigh, BEAT.crouch2 + 1, 2, 4); o.y = -0.62 + 0.42 * k - 0.05 * s - 0.05 * smooth((g - C) / 2); o.lid = 0.5 * k + 0.5 * smooth((g - C) / 2); o.eye = 0.55 + 0.3 * s - 0.5 * smooth((g - C) / 2); o.look = [T(g, [[P, -0.9], [P + 5, -0.9], [P + 7, 0], [C, 0]]), 0.1]; o.brow = -3; o.sq = 0.05 * k - 0.1 * s - 0.1 * smooth((g - C) / 2); return o; }
    const u = (g - T0) / (L - T0), up = 0.5; o.y = u < 1 ? -0.3 * (1 - u) + 4 * (up + 0.1) * u * (1 - u) : 0; o.lid = g < 0 ? 1 : 1 - smooth(g / BEAT.lidShut0); o.num = smooth((g + 5) / 3); o.r = u < 1 ? 0.1 * Math.sin(u * Math.PI * 2) : ring(g, L, 0.03, 4, 0.8);
    o.sq = u < 1 ? 0.12 * Math.cos(u * Math.PI) ** 2 * (u < 0.5 ? smooth((u + 0.02) * 8) : 0.6) : ring(g, L, -0.2, 4.5, 0.8); o.eye = g < 0 ? 0.35 * (1 - smooth((g + 6) / 5)) : 0; o.brow = 4; o.look = [T(g, [[-6, 0], [0, 0], [6, -0.75], [29, -0.75], [33, 0], [40, 0], [44, -0.6], [52, -0.3]]), 0];
    { const p = ring(g, BEAT.time - 1, 1, 5, 0.75); o.big = p; if (g >= BEAT.time - 1) o.sq += 0.05 * p; }
    if (g > 20) { o.sq += 0.02 * Math.max(0, Math.sin((g - 20) * 0.47)) * (g < BEAT.crouch ? 1 : 0); o.eye = Math.max(lidEnv(g, 27, 1, 1, 1), 0.75 * win(g, 35, 46, 3, 3)); }
    if (g >= BEAT.crouch) { const A = BEAT.away; if (g < A) o.sq -= 0.18 * smooth((g - BEAT.crouch) / 3); else { const v = (g - A) / (BEAT.inBox - A); o.y = v < 1 ? 4 * 0.3 * v * (1 - v) - 0.0 * v : -0.62; if (v > 0.5) o.y = v < 1.4 ? 0.3 - 1.1 * Math.pow((v - 0.5), 1.7) * 1.75 : -0.62; o.y = Math.max(-0.62, o.y); o.sq = 0.1 * (1 - clamp01(v)); if (o.y <= -0.61) o.in = true; } o.lid = whip(g, BEAT.lidOpen1, 4, 0, 0.04) * (1 - smooth((g - BEAT.inBox + 1) / (BEAT.lidShut1 - BEAT.inBox + 1))) + Math.max(0, ring(g, BEAT.lidShut1, 0.05, 2, 1.1)); if (g >= BEAT.lidShut1) o.lid = 0.05 * Math.abs(Math.sin((g - BEAT.lidShut1) * 0.9)) * Math.exp(-(g - BEAT.lidShut1) / 2.5); }
    return o;
  }
  if (id === 4) {
    const A = BEAT.hopUp, L = BEAT.land1, u = (f - A) / (L - A); if (f < BEAT.lidBang - 1) return o; o.in = f < A; o.lid = f < A + 4 ? clamp01((f - BEAT.lidBang + 1) / 2) * 1.0 : 1 - smooth((f - A - 4) / 4); if (f < A) return o;
    o.y = u < 1 ? -0.62 * Math.pow(1 - u, 2) + 4 * 0.42 * u * (1 - u) : 0; o.sq = u < 1 ? 0.14 * Math.cos(u * Math.PI) ** 2 : ring(f, L, -0.24, 4.5, 0.8); o.num = smooth((f - A - 1) / 2); o.mad = smooth((f - L) / 7); o.brow = 2 - 12 * smooth((f - L + 1) / 4); o.eye = 0.42 * smooth((f - L) / 4);
    const p = ring(f, BEAT.again, 1, 5, 0.75) + 0.6 * ring(f, BEAT.pulse2, 1, 4, 0.8); o.big = p; o.sq += 0.05 * p; o.look = [T(f, [[A, 0], [L, -0.85], [BEAT.eyeRoll - 2, -0.85], [BEAT.eyeRoll + 2, -0.2], [BEAT.eyeRoll + 5, 0.55], [194, 0.6]]), T(f, [[A, 0], [BEAT.eyeRoll - 2, -0.1], [BEAT.eyeRoll + 2, -0.95], [BEAT.eyeRoll + 6, -0.2]])]; if (f >= BEAT.tap) o.foot = 0.018 * Math.max(0, Math.sin((f - BEAT.tap) * 1.25)); o.r = ring(f, L, 0.04, 4, 0.8); return o;
  }
  if (id === 5) { const k = smooth((f - 204) / 4); o.in = false; o.y = 0; o.num = 1; o.mad = 1 - 0.75 * k; o.brow = -10 + 16 * k; o.eye = 0.42 * (1 - k); o.look = [T(f, [[194, -0.8], [203, -0.8], [208, 0.55], [215, 0.2]]), T(f, [[194, 0], [203, 0], [208, -0.9]])]; o.sq = 0.012 * Math.sin(f * 0.5) + ring(f, BEAT.planeStop, 0.04, 4, 0.9); return o; }
  return o;
};
/** THE NUMBERS over his head: 8, :, 4, 3 as flat plates; they let go one after the other and tumble down behind his shoulders in a wide arc */
export type NumS = { p: V3; r: number; ry: number; s: number; ch: number };
export const numsAt = (f: number): NumS[] => { if (shotAt(f).id !== 2) return []; const X4 = [-0.39, -0.13, 0.13, 0.39], out: NumS[] = []; for (let i = 0; i < 4; i++) { const D = [BEAT.num1, BEAT.num2, BEAT.num4, BEAT.num3][i], sd = i < 2 ? -1 : 1, g = f - D, XE = [-0.41, -0.38, 0.38, 0.41][i]; let x = X4[i], y = 1.93 + 0.012 * Math.sin(f * 0.25 + i * 1.3), r = 0.02 * Math.sin(f * 0.2 + i), z = -0.12; if (g > -5) r += 0.12 * Math.sin(g * 1.7) * smooth((g + 5) / 5) * (g < 0 ? 1 : 0); if (g >= 0) { x += (XE - x) * smooth(g / 7); y += 0.035 * g - 0.0088 * g * g; r = sd * -0.09 * g; z = -0.12 - 0.33 * smooth(g / 5); if (y < -0.2) continue; } const a = Math.PI / 6; out.push({ p: [BEAN0[0] + x * Math.cos(a) + z * Math.sin(a), y, BEAN0[2] - x * Math.sin(a) + z * Math.cos(a)], r, ry: 0, s: 1, ch: i }); } return out; };
/** the wall board clears its throat: it hops on its hooks (m) */
export const boardY = (f: number) => (shotAt(f).id === 3 ? 0.13 * Math.max(0, Math.sin(clamp01((f - 125) / 7) * Math.PI)) + 0.09 * Math.max(0, Math.sin(clamp01((f - 141) / 6) * Math.PI)) + ring(f, 132, -0.02, 3, 1.2) + ring(f, 147, -0.015, 3, 1.2) : 0);
/** the wall board: how bright its numbers burn */
export const boardAt = (f: number) => 1 + 0.5 * Math.max(0, ring(f, BEAT.boardPulse, 1, 6, 0.6));

// ================================================================ THE PLANE ================================================================
/** x = how far its middle has rolled past the windows (m; + = still to the right), bob; undefined = not there */
export const planeAt = (f: number): { x: number; y: number; womb: boolean } | undefined => {
  const id = shotAt(f).id; if (id === 5) { const u = clamp01((f - BEAT.planeIn) / (BEAT.planeStop - BEAT.planeIn)); return { x: 9.4 * Math.pow(1 - u, 1.7) + 2.42, y: ring(f, BEAT.planeStop - 1, -0.05, 4, 0.8), womb: false }; }
  if (id === 22 || id === 23) return { x: 0.05 - 0.008 * (f - BEAT.ask), y: 0, womb: false };
  if (id === 24) { const g = f - BEAT.last, x = -2.0 - 0.02 * g - 0.0155 * Math.max(0, g - 20) ** 2; return x < -5.7 ? undefined : { x, y: 0.02 * Math.sin(f * 0.6), womb: true }; }
  return undefined;
};
/** the square lamps on the window posts */
export const lampAt = (f: number): number => { const id = shotAt(f).id; if (id === 5) { const g = f - BEAT.lamps; return g < 0 ? 0 : 1 + 0.6 * Math.exp(-g / 3); } if (id === 22 || id === 23) return 1; if (id === 24) return 1 - smooth((f - BEAT.sunBack) / 12); return 0; };

// ================================================================ THE GOLDEN PARCEL ================================================================
/** p = the middle of its bottom (world), rx = tipped forward, r = roll, sq; no 0..1 the NO plate on its front (and how far off it still is, m), dull 0..1 the gold has gone out, gleam 0..1 the light that runs over it (-1 = none), k = glow */
export type ParS = { p: V3; rx: number; r: number; sq: number; no: number; noZ: number; dull: number; gleam: number; k: number; on: boolean };
const PA = (p: V3, o: Partial<ParS> = {}): ParS => ({ p, rx: 0, r: 0, sq: 0, no: 0, noZ: 0, dull: 0, gleam: -1, k: 1, on: true, ...o });
const HL = (x: number, y: number, z: number): V3 => at(HALL, x, y, z), OF = (x: number, y: number, z: number): V3 => at(OFF, x, y, z);
/** the fall from the tipping plate into the hatch: t = frames since the plate began to tip, n = frames of the free fall */
const fallP = (t: number, tip: number, n: number): ParS => {
  const a = smooth(t / tip), u = clamp01((t - tip) / n), y0 = CT, yH = HATCH.y0 + 0.12, g = t - tip - n; const yT = y0 + 0.17 * a; const o = PA(OF(SLOT[0], yT, SLOT[2]), { rx: 0.62 * a });
  if (t > tip * 0.35) o.p[2] = OFF[2] + SLOT[2] + 0.72 * smooth((t - tip * 0.35) / (tip * 0.9)); if (u > 0) { o.p[1] = yT + (yH - yT) * Math.pow(u, 1.8); o.rx = 0.62 - 0.4 * u; o.r = 0.2 * Math.sin(u * 2.6); o.sq = 0.06 * u; }
  if (g >= 0) { o.p[1] = yH; o.sq = -0.2 * Math.exp(-g / 2); o.rx = 0.22 - 0.3 * smooth(g / 3); o.r = 0.2 * Math.sin(2.6) * (1 - smooth(g / 3)); o.p[2] = OFF[2] + SLOT[2] + 0.72 - 1.35 * smooth((g - 1) / 4); o.on = g < 6; } return o;
};
export const LINE_DX = 0.74;
/** BYE: how far each of the three NO parcels has fallen below the counter top (m), from frame 450 until it lands in the hatch */
const DROP_Y = [[-1.3, -1.36], [-0.66, -0.72, -0.82, -0.96, -1.16], [0, -0.03, -0.12, -0.28, -0.5, -0.75, -0.98, -1.2]];
export const parcelsAt = (f: number): ParS[] => {
  const id = shotAt(f).id;
  if (id === 6) { if (f < BEAT.parcelIn) return []; const L = BEAT.parcelLand, u = clamp01((f - BEAT.parcelIn) / (L - BEAT.parcelIn)), e = u; return [PA(HL(0.84 * (1 - smooth(e * 1.25)), u < 1 ? 2.2 + (STG.y - 2.2) * e * e * e + 0.3 * Math.sin(e * Math.PI) : STG.y, -2.05 + 2.05 * smooth(e * 1.15)), { r: (1 - u) * 1.1, rx: 0.5 * Math.sin(u * Math.PI), sq: u < 1 ? 0.05 : ring(f, L, -0.24, 4.5, 0.75) })]; }
  if (id === 7) { const b = Math.max(0, Math.sin((f - BEAT.fanfare) * 0.47)); return [PA(HL(-0.03 + 0.002 * (f - 253), STG.y + 0.035 * b, 0), { sq: 0.05 * b - 0.02 + ring(f, BEAT.cheer, 0.1, 4, 0.8), gleam: f < BEAT.gleam ? -1 : f > BEAT.gleamEnd ? -1 : (f - BEAT.gleam) / (BEAT.gleamEnd - BEAT.gleam), k: 1 + 0.6 * smooth((f - BEAT.gleam) / 8) })]; }
  if (id === 8) { const u = clamp01((f - 283) / (BEAT.arrive - 283)); return [PA(OF(SLOT[0] - 0.13 * Math.pow(1 - u, 1.6), CT, SLOT[2]), { sq: ring(f, BEAT.arrive, 0.05, 5, 0.7) + 0.012 * Math.sin(f * 0.4), r: ring(f, BEAT.arrive, -0.05, 5, 0.7), k: 1.2 })]; }
  if (id === 9) return [fallP(f - BEAT.tip, BEAT.fall - BEAT.tip, BEAT.trash - BEAT.fall)];
  if (id === 12) { const u = clamp01((f - 398) / (BEAT.parcel2 - 398)); const j = f < BEAT.late ? 0 : 0.05 * Math.abs(Math.sin((f - BEAT.late) * 0.42)); return [PA(OF(SLOT[0] - 0.12 * (1 - u) * (1 - u), CT + j, SLOT[2]), { sq: ring(f, BEAT.late, 0.08, 4, 0.8) + (j ? 0.6 * j : 0), k: 1.1 })]; }
  if (id === 13) { const L = BEAT.noStamp, z = f < L ? 0.16 * Math.pow((L - f) / 4, 1.0) : 0; return [PA(OF(...SLOT), { no: f < 426.5 ? 0 : 1, noZ: z, sq: f < L ? 0.03 : ring(f, L, -0.22, 4.5, 0.75) - 0.05 * smooth((f - L) / 4), dull: 0.75 * smooth((f - BEAT.dull) / 8), k: 1 - 0.95 * smooth((f - BEAT.dull) / 6), r: ring(f, L, 0.05, 4, 0.9) })]; }
  if (id === 14) { const out: ParS[] = [], D = BEAT.drops;
    // three in a row, always more than one parcel height apart: no NO ever covers the next one
    for (let k = 0; k < 3; k++) { const t = f - D[k] - 8, i = f - 450; if (t > 1 && k < 2) continue; if (t > 5) continue; const y = t === 1 && k < 2 ? -1.85 : t >= 0 ? HATCH.y0 + 0.12 - CT : DROP_Y[k][i], z = t < 0 ? 0.72 * (k < 2 ? 1 : smooth((i + 1) / 2)) : 0.72 - (k < 2 ? 1.1 * clamp01(t) : 1.35 * smooth((t - 1) / 4)); out.push(PA([OFF[0] + SLOT[0], CT + y, OFF[2] + SLOT[2] + z], { rx: t < 0 ? 0.16 : 0.1, r: (k === 1 ? -0.09 : 0.09) * (t < 0 ? 1 : 0.4), sq: t >= 0 ? -0.2 * Math.exp(-t / 2) : 0.04, no: 1, dull: 0.4, k: 0.2 })); }
    // the queue is two deep: the front one steps into the slot, the one behind it steps forward into its place
    const w = f; for (let k = 0; k < 2; k++) { const u = clamp01((f - 451) / 4), adv = k ? 1 : u * u * (2 - u), back = k ? -0.62 * (1 - smooth((f - 453) / 4)) : 0; const bmp = f > BEAT.bump ? 0.06 * Math.max(0, Math.sin(clamp01((f - BEAT.bump - k * 3) / 7) * Math.PI)) : 0; out.push(PA(OF(SLOT[0] - LINE_DX * (k + 1 - adv) , CT + bmp, SLOT[2] + back), { sq: (w > 455 ? ring(f, 455 + k, 0.08, 3.5, 0.9) : 0) + 0.8 * bmp, k: 0.7 })); } return out; }
  return [];
};
/** the tipping plate (rad) */
export const plateAt = (f: number): number => { const id = shotAt(f).id; if (id === 9) return 0.62 * smooth((f - BEAT.tip) / (BEAT.fall - BEAT.tip)) * (1 - smooth((f - 330) / 7)); if (id === 14) return f < 453 ? 0.62 * (1 - smooth((f - 450) / 3)) : 0; return 0; };
/** the hatch: 0 shut .. 1 wide open; the shake of the whole counter (m) */
export const doorAt = (f: number): number => { const id = shotAt(f).id; if (id === 9) return whip(f, BEAT.throw + 1, 6, 0, 0.08) * (1 - smooth((f - BEAT.slam + 2) / 2)) + (f > BEAT.slam ? 0.1 * Math.abs(Math.sin((f - BEAT.slam) * 0.8)) * Math.exp(-(f - BEAT.slam) / 3) : 0); if (id === 14) return f < BEAT.bye - 2 ? 1 : f < BEAT.bye ? 0.5 : 0.07 * Math.abs(Math.sin((f - BEAT.bye) * 0.9)) * Math.exp(-(f - BEAT.bye) / 2.2); return 0; };
export const quakeAt = (f: number): number => { const id = shotAt(f).id; if (id === 9) return ring(f, BEAT.trash, 0.045, 5, 1.7); if (id === 14) return ring(f, BEAT.bye, 0.03, 4, 1.7); if (id === 13) return ring(f, BEAT.noStamp, 0.02, 4, 1.7); return 0; };
export const trashAt = (f: number) => { const id = shotAt(f).id; return id === 9 ? (f < BEAT.trash ? 0.25 : 1 + 0.5 * Math.exp(-(f - BEAT.trash) / 4)) : id === 14 ? 0.9 : 0.25; };
/** THE SIGN over the desk: word 0 dark, 1 LATE?, 2 BROKEN, 3 LAZY; turn = how far it is still turned away (rad), k = its light */
export const signAt = (f: number): { w: number; turn: number; k: number; sq: number } => { const id = shotAt(f).id, on = (f0: number, w: number, w0: number) => { const g = f - f0; if (g < -3) return { w: w0, turn: 0, k: w0 ? 1 : 0, sq: 0 }; if (g < 0) return { w: 0, turn: (Math.PI / 2) * ((g + 3) / 3), k: 0.3, sq: 0 }; return { w, turn: (g < 2 ? -0.5 * (1 - g / 2) : 0) + ring(f, f0 + 2, 0.1, 4, 0.8), k: 1 + 0.6 * Math.exp(-g / 3), sq: ring(f, f0, 0.08, 4, 0.8) }; }; if (id === 12) return f < BEAT.late ? { w: 0, turn: 0, k: 0, sq: 0 } : on(BEAT.late, 1, 0); if (id === 20) return on(BEAT.broken, 2, 0); if (id === 21) return on(BEAT.lazy, 3, 2); return { w: 0, turn: 0, k: 0, sq: 0 }; };

// ================================================================ THE WOMBAT (it never looks up) ================================================================
/** lidL / lidR 0 open .. 1 shut (L = screen-left), look, chew -1..1, paw = the working paw up (m), drop 0..1 = the head flat on the desk, tilt, sq, cap [x, y, turn] (slipped), hop, puff = blowing cheek 0..1, brow */
export type WomS = { lidL: number; lidR: number; look: [number, number]; chew: number; paw: number; drop: number; tilt: number; sq: number; cap: V3; puff: number; brow: number };
export const wombAt = (f: number): WomS => {
  const id = shotAt(f).id, ch = Math.sin(f * 0.42), o: WomS = { lidL: 0.6, lidR: 0.6, look: [0, 0.8], chew: ch, paw: 0, drop: 0, tilt: 0.012 * Math.sin(f * 0.21), sq: 0.006 * Math.sin(f * 0.2), cap: [0, 0, 0], puff: 0, brow: 0 };
  const press = (f0: number) => { o.paw = f < f0 ? 0.075 * smooth((f - f0 + 7) / 5) * (f > f0 - 2 ? (f0 - f) / 2 : 1) : f < f0 + 4 ? -0.02 : -0.02 * (1 - smooth((f - f0 - 4) / 3)); o.sq += ring(f, f0, -0.04, 3.5, 0.9); };
  const blink = (p: number, h = 3) => { const b = lidEnv(f, p, 2, h, 3); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); };
  if (id === 8) { blink(BEAT.chew1, 4); if (f > 312) press(BEAT.tip); }
  if (id === 9) { press(BEAT.tip); blink(330, 3); o.sq += ring(f, BEAT.trash, 0.03, 4, 1); o.cap[1] = 0.04 * Math.max(0, ring(f, BEAT.trash, 1, 4, 0.9)); }
  if (id === 11) { const s = smooth((f - BEAT.capFall) / 5), U = BEAT.capUp + 2, b = smooth((f - U) / 3); o.cap = [-0.13 * s * (1 - b), -0.012 * s * (1 - b) + 0.12 * Math.max(0, Math.sin(clamp01((f - U) / 7) * Math.PI)), -0.32 * s * (1 - b)]; o.puff = win(f, U - 5, U + 3, 4, 2); o.chew *= 1 - o.puff; o.sq += 0.04 * o.puff + ring(f, U + 7, -0.03, 3, 0.9); blink(391, 3); }
  if (id === 12) { blink(415, 2); o.chew *= 1; if (f > 418) press(429); }
  if (id === 13) { press(429); blink(440, 2); }
  if (id === 14) { const y = win(f, BEAT.yawn, 483, 4, 4); o.lidL = o.lidR = 0.6 + 0.4 * y; o.puff = 0.7 * y; o.sq += 0.05 * y + ring(f, BEAT.bye, 0.03, 4, 1); o.chew *= 1 - y; o.tilt += 0.05 * y; }
  if (id === 20 || id === 21) { const E = BEAT.eyeOpen, k = id === 21 ? smooth((f - E) / 4) * (1 - smooth((f - BEAT.eyeShut) / 4)) : 0; o.drop = 1; o.chew = 0; o.lidL = 1; o.lidR = 1 - 0.55 * k; o.look = [T(f, [[E, 0], [E + 5, -0.6], [BEAT.lazy + 3, -0.6], [BEAT.lazy + 6, 0.2]]), 0.35]; o.sq = 0.03 * Math.sin((f * 2 * Math.PI) / 26); o.puff = 0.3 * Math.max(0, Math.sin((f * 2 * Math.PI) / 26)); o.tilt = -0.03; o.cap = [0.02, 0.01 * Math.sin((f * 2 * Math.PI) / 26), 0.1]; if (id === 20) o.cap[1] += 0.03 * Math.max(0, ring(f, BEAT.broken, 1, 4, 0.9)); }
  if (id === 24) { blink(824, 4); o.lidL = o.lidR = Math.max(o.lidL, 0.55); }
  return o;
};

// ================================================================ THE EYE HELPERS ================================================================
/** p = the feet (world), sq, hop, r (lean), yaw, lid, look, mouth -1 sad line .. 0 flat .. 1 proud smile, o 0..1 = a small round mouth, cap [y, turn], brow */
export type EyeS = { on: boolean; p: V3; sq: number; r: number; yaw: number; lid: number; look: [number, number]; mouth: number; o: number; cap: [number, number]; happy: number };
export const eyerAt = (f: number, i: 0 | 1): EyeS => {
  const id = shotAt(f).id, sd = i ? 1 : -1, o: EyeS = { on: true, p: HL(sd * 0.66, STG.y, 0.06), sq: 0.012 * Math.sin(f * 0.3 + i * 1.5), r: 0, yaw: 0, lid: 0, look: [0, 0], mouth: 0.6, o: 0, cap: [0, 0], happy: 0 };
  const hop = (f0: number, h: number, n: number) => { const q = hopA(f, f0, h, n, 3, 0.14); o.p[1] += q.y; o.sq += q.sq; if (f >= f0) o.cap[0] = Math.max(o.cap[0], 0.4 * h * Math.sin(clamp01((f - f0) / (n + 3)) * Math.PI)); };
  if (id === 6) { o.p = HL(sd * 0.86, STG.y, 0); const u = clamp01((f - 232) / 11); o.look = [T(f, [[230, 0.75], [243, i ? -0.75 : 0.75]]), -0.9 + 0.95 * smooth(u)]; o.o = f < 243 ? 1 : 0; o.mouth = 1; hop(BEAT.hop1 + i * 2, 0.16, 8); return o; }
  if (id === 7) { // they breathe on it, it gleams, they swell with pride
    const b = win(f, BEAT.breath - 3, BEAT.breath + 5, 3, 2), pr = smooth((f - BEAT.gleamEnd + 1) / 4); o.p = HL(sd * 0.69, STG.y, 0.12); o.look = [-sd * 0.8 * (1 - pr), 0.1 * (1 - pr)]; o.o = b; o.sq += 0.05 * b + 0.05 * pr; o.r = sd * (-0.07 * b + 0.05 * pr); o.happy = pr; o.mouth = 1; if (f < 258) { hop(253 - 3 + i, 0.08, 6); } hop(BEAT.cheer + i, 0.13, 8); return o; }
  if (id === 10) { const c = smooth((f - BEAT.capSlip) / 4); o.p = HL(sd * 0.29, STG.y, 0.1); o.look = [sd * -0.1, T(f, [[352, 0.85], [360, 0.85], [364, 0.1]])]; o.mouth = -0.6; o.lid = lidEnv(f, 362 + i, 1, 0.5, 1); o.sq = -0.05 * smooth((f - 352) / 8); if (i) o.cap = [-0.02 * c, -0.3 * c]; else o.cap = [0, 0.05]; return o; }
  if (id === 20) { const k = whip(f, BEAT.helpersPeek + i * 3, 7, 0, 0.05); o.p = OF(-0.3 - i * 0.51, CT, SLOT[2] + 0.02); o.yaw = 0.25; o.look = [0.85, 0.15]; o.mouth = -0.5; o.r = -0.05 * k; o.sq += 0.05 * k + ring(f, BEAT.broken, -0.12, 4, 0.8); if (f >= BEAT.broken) { o.o = 1; o.look = [T(f, [[688, 0.85], [691, 0.5], [698 + i * 2, 0.5], [701 + i * 2, i ? 0.85 : -0.85]]), T(f, [[688, 0.15], [691, -0.9], [698 + i * 2, -0.9], [701 + i * 2, 0.05]])]; } o.lid = lidEnv(f, 677 + 3 * i, 1, 0.6, 1); return o; }
  return { ...o, on: false };
};
/** the square horns' fanfare: how far each one swells */
export const hornAt = (f: number, i: number): number => { if (shotAt(f).id !== 7) return 0; let k = 0; for (const p of [254, 259, 263, 267, 272, 277]) k += Math.max(0, Math.sin(clamp01((f - p - (i % 2) * 1) / 5) * Math.PI)); return k; };
/** a few broad squares of paper sail down */
export const confAt = (f: number, i: number): { p: V3; r: V3 } | undefined => { const id = shotAt(f).id; if (id !== 7 && id !== 10) return undefined; if (id === 10 && i > 2) return undefined; const g = id === 7 ? f - 254 - (i % 5) * 1.5 : f - 352 + 24, h = hash2(i, 3), v = hash2(i, 7); if (g < 0) return undefined; const x = (h - 0.5) * 2.5, y = id === 7 ? 1.6 + 0.9 * Math.min(1, g / 6) + 0.6 * v - 0.028 * Math.max(0, g - 5) : 2.05 - 0.018 * (f - 352) - 0.12 * i; return { p: HL(x + 0.06 * Math.sin(g * 0.3 + i), y, id === 7 ? -0.5 - 0.5 * v : 0.05), r: [g * 0.14 + i, g * 0.1 + i * 2, 0.3 * Math.sin(g * 0.2 + i)] }; };

// ================================================================ THE LAB ================================================================
export const SCR = { y: 2.24, z: -1.6, s: 0.4, gap: 0.47 }, CHARS = ["7", "4", "K", "9"], KI = 2;
/** a plate of the screen: 0 = dark, 1 = shown; lit = the found letter; pop = size */
export const platesAt = (f: number, i: number): { on: number; lit: number; s: number; y: number } => { const id = shotAt(f).id, P = BEAT.plates[i]; if (id === 15) { const k = pop(f, P, 5); return { on: clamp01(k), lit: i === KI ? 0.35 * smooth((f - BEAT.found) / 3) : 0, s: k * (i === KI ? 1 + 0.08 * Math.max(0, ring(f, BEAT.found, 1, 4, 0.8)) : 1), y: 0 }; } if (id === 16) return { on: i === KI ? 0 : 1, lit: 0, s: 1, y: 0 }; if (id === 17) { if (i === KI) return { on: 0, lit: 0, s: 0, y: 0 }; const u = clamp01((f - BEAT.blank - i * 0.5) / 3); return { on: 1 - u, lit: 0, s: 1 - u, y: 0 }; } return { on: 0, lit: 0, s: 0, y: 0 }; };
/** THE LETTER K comes out of the screen to her side */
export const kAt = (f: number): { on: boolean; p: V3; s: number; r: number } => { if (shotAt(f).id !== 16) return { on: false, p: [0, -9, 0], s: 1, r: 0 }; const u = smooth((f - BEAT.kOut) / (BEAT.kIn - BEAT.kOut)), x0 = (KI - 1.5) * SCR.gap; return { on: true, p: at(LAB, x0 + (0.63 - x0) * u, SCR.y + (1.42 - SCR.y) * u + 0.1 * Math.sin(u * Math.PI) + 0.012 * Math.sin(f * 0.3) * u, SCR.z + 0.05 + (-0.15 - SCR.z - 0.05) * u), s: SCR.s + (0.5 - SCR.s) * u + 0.5 * ring(f, BEAT.kIn, 0.12, 4, 0.8), r: 0.5 * Math.sin(u * Math.PI) + 0.06 * Math.sin(f * 0.2) * u }; };
/** the letters whirling over her head (A, K, R, M: never a word); 0..1 = how much of each is there */
export const LETT = ["A", "K", "R", "M"];
export const whirlAt = (f: number, i: number): { on: boolean; p: V3; s: number; r: number } => { const id = shotAt(f).id; if (id !== 18 && id !== 19) return { on: false, p: [0, -9, 0], s: 1, r: 0 }; const g = f - BEAT.whirl - i * 2, k = id === 18 ? pop(f, BEAT.whirl + i * 2, 6) : 1; if (g < 0) return { on: false, p: [0, -9, 0], s: 1, r: 0 }; const a = 0.05 * (f - BEAT.whirl) + 0.0011 * Math.max(0, f - 620) ** 1.8 * 0.6 + (i * Math.PI) / 2; let y = 1.93 - 0.165 * Math.sin(a), x = 0.4 * Math.cos(a), z = -0.16 + 0.03 * Math.sin(a), r = 0.12 * Math.sin(f * 0.2 + i * 1.7); const F0 = BEAT.letterFall + i * 1.5; if (f > F0) { const h = f - F0; x += Math.sign(x || 1) * 0.012 * h; y += 0.03 * h - 0.012 * h * h; r += 0.1 * h * (x > 0 ? -1 : 1); z = Math.min(z, -0.3); } return { on: y > -0.3, p: at(LAB, x, y, z), s: 0.2 * k * (0.94 + 0.12 * (0.5 + 0.5 * Math.sin(a))), r }; };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "pa" | "pb" | "pc" | "pd" | "pe" | "t1" | "sci";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "pa", "pb", "pc", "pd", "pe", "t1", "sci"], ALL: Who[] = ["pe", "pb", "pa", "pd", "pc", "sci", "t1", "bean"];
export const SIZE: Record<Who, number> = { bean: 1, pa: 1, pb: 1.02, pc: 1, pd: 1, pe: 1, t1: 1, sci: 1.02 };
export const partOf = (_w: Who, _id: number): "all" | "top" | "head" => "all";
export const inShot = (id: number): Who[] => { if (id === 5) return ["bean", "pc"]; if (id <= 4 || id === 24) return ["bean"]; if (id === 22) return ["pa", "pb", "bean"]; if (id === 23) return ["pc", "pd", "pe"]; if (id === 15 || id === 16 || id === 18) return ["t1"]; if (id === 17 || id === 19) return ["t1", "sci"]; return []; };
/** in shot 23 the lens stands where BEAN stands and looks at them (+ x = screen-left) */
export const STEP: V3 = [0, 0.1, 3.9];
const SEATS: Partial<Record<Who, V3>> = { pa: [0.255, 0, -2.5], pb: [0.965, 0, -2.48], pc: [0.445, 0, 2.4], pd: [-0.445, 0, 2.4], pe: [0, STEP[1], STEP[2]] };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "bean") return [...BEAN0]; if (w === "t1") return [...LAB]; if (w === "sci") { const e = id === 17 ? smooth((f - BEAT.sciIn) / 13) + 0.04 * Math.max(0, ring(f, BEAT.sciIn + 13, 1, 3, 0.9)) : 1; return at(LAB, 0.8, -1.12 * (1 - e), 0); }
  if (id === 5) return [1.28, 0, -2.3]; return SEATS[w];
};
export const growOf = (w: Who, _f: number) => (w === "pa" || w === "pb" ? 0.92 : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.time - 1, h: 0.05, n: 7, an: 2, sq: 0.1 }, { w: "bean", f: BEAT.again - 1, h: 0.05, n: 7, an: 2, sq: 0.1 }, { w: "t1", f: BEAT.letter + 4, h: 0.07, n: 8, an: 2, sq: 0.12 }, { w: "t1", f: BEAT.letter + 18, h: 0.04, n: 7, an: 2, sq: 0.08 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.land0, kick: 0.3, id: "PHONEUP", in: [1] }, { f: BEAT.time, kick: 0.25, id: "TIME", in: [1] }, { f: BEAT.lidShut1, kick: 0.7, id: "LIDSHUT", in: [1] }, ...[BEAT.num1, BEAT.num2, BEAT.num3, BEAT.num4].map((f, i) => ({ f, kick: 0.12, id: "num" + (i + 1), in: [2] })), { f: BEAT.boardPulse, kick: 0.15, id: "board", in: [3] },
  { f: BEAT.lidBang, kick: 0.6, id: "LIDBANG", in: [4] }, { f: BEAT.land1, kick: 0.5, id: "PHONEAGAIN", in: [4] }, { f: BEAT.again, kick: 0.35, id: "AGAIN", in: [4] }, { f: BEAT.planeStop, kick: 0.5, id: "PLANESTOP", in: [5] }, { f: BEAT.lamps, kick: 0.05, id: "lamps", in: [5] },
  { f: BEAT.parcelLand, kick: 0.9, id: "PARCEL", in: [6] }, { f: BEAT.fanfare, kick: 0.25, id: "FANFARE", in: [7] }, { f: BEAT.cheer, kick: 0.3, id: "cheer", in: [7] }, { f: BEAT.arrive, kick: 0.2, id: "arrive", in: [8] }, { f: BEAT.tip, kick: 0.15, id: "button", in: [9] }, { f: BEAT.trash, kick: 1.6, id: "TRASH", in: [9] }, { f: BEAT.slam, kick: 0.6, id: "SLAM", in: [9] },
  { f: BEAT.capUp + 2, kick: 0.1, id: "cappuff", in: [11] }, { f: BEAT.late, kick: 0.6, id: "LATE", in: [12] }, { f: BEAT.noStamp, kick: 1.1, id: "NO", in: [13] }, ...BEAT.drops.map((d, i) => ({ f: d + 8, kick: 0.35, id: "gulp" + (i + 1), in: [14] })), { f: BEAT.bye, kick: 1.1, id: "BYE", in: [14] },
  ...BEAT.plates.map((f, i) => ({ f: f + 2, kick: 0.1, id: "plate" + (i + 1), in: [15] })), { f: BEAT.found, kick: 0.1, id: "found", in: [15] }, { f: BEAT.kIn, kick: 0.4, id: "K", in: [16] }, { f: BEAT.blank, kick: 0.2, id: "blank", in: [17] }, { f: BEAT.broken, kick: 0.7, id: "BROKEN", in: [20] }, { f: BEAT.lazy, kick: 0.6, id: "LAZY", in: [21] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id, D = 0.13; if (id === 5) return D * smooth((f - BEAT.shade) / 12); if (id === 22 || id === 23) return 0.6 * D; if (id === 24) return 0.6 * D * (1 - smooth((f - BEAT.sunBack) / 14)); return 0; };
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "west";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad); hat [up m, turn rad] */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number; press: number; hat: [number, number]; tuft: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "west", blow: 0, wet: 0, press: 0, hat: [0, 0], tuft: 0, ...o });
const OFFP: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** PHONE has the time! His whole face lights up (the SAME face every single time); k = how much */
const delight = (o: Pose, k: number, g: number) => { o.turn = 0.24 * k; o.look = [0.85 * k, 0.06 * k]; o.eyeK = 0.55 * k; o.brow = 4 + 12 * k; o.mouth = k > 0.4 ? "grin" : "smile"; o.mk = 0.9; o.blush = 0.7 + 0.4 * k; o.wet = 0.7 * k; o.tilt = 0.05 * k * Math.sin(g * 0.3 + 0.6); o.aR = o.aL = [0.012 * k, 0.012 * k]; };
/** the empty face: huge eyes, tiny pupils, a flat mouth */
const empty = (o: Pose, k: number) => { o.eyeK = 0.95 * k; o.pupil = 1 - 0.45 * k; o.brow = 4 + 10 * k; o.worry = 5 * k; o.mouth = "flat"; o.mk = 0.7; o.blush = 0.7 - 0.45 * k; };
const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFFP; const o = P0(p), id = shotAt(f).id; o.sq = 0.007 * Math.sin((f * 2 * Math.PI) / 26.75);
  if (id === 1) {
    const d = 1 - smooth((f - 29) / 5), n = smooth((f - 30) / 5), B = BEAT.lidShut1; delight(o, d, f); if (n > 0) { // ... thank you, good to know. Away with it
      lids(o, 0.34 * n * (f < 48 ? 1 : 1 - smooth((f - 48) / 3))); o.pitch = 0.1 * n * Math.max(0, Math.sin((f - 31) * 0.55)) * (f < 48 ? 1 : 0); o.mouth = "smile"; o.mk = 1; const w = smooth((f - 47) / 4) * (1 - smooth((f - B - 1) / 4)); o.look = [0.85 * d + 0.85 * w, 0.06 * d + 0.55 * w]; o.turn = 0.24 * d + 0.2 * w; if (f > B + 3) { o.happy = 0; lids(o, 0.42 * smooth((f - B - 3) / 3)); o.pitch = -0.1; } }
    o.sq += ring(f, B, -0.03, 3.5, 0.9); o.hat = [0.03 * Math.max(0, ring(f, B, 1, 3, 0.9)), 0]; return o;
  }
  if (id === 2) { // ... and there it goes
    const N = BEAT.no, k = smooth((f - N) / 4), h = smooth((f - 76) / 5); lids(o, 0.42 * (1 - h)); empty(o, k); if (k < 0.4) { o.mouth = "smile"; o.mk = 1 - 0.6 * h; } o.pitch = -0.1 * (1 - h) - 0.12 * win(f, N, 101, 3, 4); o.look = [T(f, [[69, 0], [76, 0], [79, -0.3], [N, -0.3], [90, -0.4], [94, 0.4], [98, 0.5], [102, 0], [BEAT.lookL, -0.8], [107, -0.8], [BEAT.lookR + 1, 0.8], [116, 0.8]]), T(f, [[69, 0], [76, -0.2], [79, -0.95], [98, -0.95], [102, 0]])]; o.turn = 0.1 * o.look[0]; o.neck = -0.012 * k; o.sq += ring(f, N, -0.06, 4, 0.8); o.tilt = 0.05 * smooth((f - 102) / 4); return o;
  }
  if (id === 3) { // the biggest clock in the world hangs right over him
    const s = smooth((f - BEAT.shrug + 3) / 4); empty(o, 0.75); o.look = [T(f, [[116, 0.8], [121, 0.8], [125, -0.85], [130, -0.85], [134, 0]]), T(f, [[116, 0], [134, 0]])]; o.turn = 0.3 * o.look[0]; o.lean = 0.03 * o.look[0]; o.shrug = 0.05 * s; o.neck = -0.03 * s; o.mouth = s > 0.5 ? "crook" : "flat"; o.mk = 0.9; o.brow = 12 + 4 * s; o.worry = 7 + 5 * s; o.tilt = 0.09 * s; o.eyeK = 0.7 - 0.3 * s; o.pupil = 0.65 + 0.2 * s; o.aR = o.aL = [0.04 * s, 0.03 * s]; { const b = lidEnv(f, 143, 1, 1, 1.5); lids(o, b); } return o;
  }
  if (id === 4) { const k = smooth((f - 160) / 5), e = smooth((f - 184) / 4); if (k < 0.05) { empty(o, 0.7); o.look = [T(f, [[151, 0], [153, 0], [155, 0.8]]), T(f, [[151, 0], [153, 0], [155, 0.4]])]; o.turn = 0.25 * smooth((f - 153) / 3); o.hop = 0.03 * Math.max(0, Math.sin(clamp01((f - 153) / 5) * Math.PI)); return o; } delight(o, k, f); o.pitch = 0.1 * e * Math.max(0, Math.sin((f - 184) * 0.6)); if (e > 0) { lids(o, 0.36 * e); o.mouth = "smile"; o.mk = 1; o.eyeK *= 1 - 0.7 * e; } return o; }
  if (id === 5) { // the shadow comes over him
    const k = smooth((f - 202) / 5), z = smooth((f - 219) / 4); lids(o, 0.36 * (1 - k)); o.pitch = -0.08 * (1 - k); o.mk = 0.9; o.mouth = k > 0.4 ? "o" : "smile"; if (k > 0.4) o.mk = 0.3 + 0.3 * k; o.eyeK = 0.65 * k + 0.35 * z; o.brow = 4 + 12 * k; o.look = [0.8 * k * (1 - z), -0.6 * k * (1 - z)]; o.turn = 0.28 * k * (1 - z); o.wet = 0.4 * z; o.sq += ring(f, BEAT.planeStop, 0.03, 4, 0.8); return o; }
  if (id === 22) { // they are all looking at me? They want to know something? I know everything
    const n = smooth((f - 760) / 4), c = smooth((f - BEAT.puff) / 6); o.mouth = f < 760 ? "smile" : c > 0.4 ? "smile" : "o"; o.mk = c > 0.4 ? 1 : f < 760 ? 0.7 : 0.25; o.look = [T(f, [[749, 0], [759, 0], [762, 0.45], [766, 0.45], [770, 0.95], [773, 0.95], [777, 0]]), 0]; o.turn = 0.2 * o.look[0]; o.eyeK = 0.4 * n * (1 - c); o.brow = 4 + 8 * n; lids(o, 0.38 * c); o.pitch = -0.08 * c; o.sq += 0.012 * c; o.shrug = 0.012 * c; o.blush = 0.8; return o; }
  if (id === 24) { // the time? Of course. It is ... it is ...
    const N = BEAT.nothing, k = smooth((f - N) / 4), r = smooth((f - 849) / 5), i = smooth((f - 818) / 5); const inh = win(f, BEAT.inhale - 1, N + 2, 3, 3); empty(o, k); lids(o, 0.42 * (1 - k)); o.pitch = -0.17 * (1 - k); o.sq += 0.05 * i * (1 - k) + 0.035 * inh + ring(f, N, -0.06, 4, 0.8); o.shrug = 0.015 * (1 - k) + 0.012 * inh; if (f < N) { o.mouth = f < BEAT.inhale ? "smile" : "o"; o.mk = f < BEAT.inhale ? 1 : 0.75; o.brow = 7; o.blush = 0.9; } else { o.mouth = f < 834 ? "o" : f < 846 ? "flat" : "wobble"; o.mk = f < 834 ? 0.2 : 0.9; }
    o.look = [T(f, [[N, 0], [830, 0], [833, -0.7], [837, -0.7], [840, 0], [BEAT.sigh, 0], [848, 0], [852, 0.85]]), T(f, [[N, 0], [830, -0.5], [837, -0.8], [840, 0], [856, 0.06]])]; { const b = Math.max(lidEnv(f, 841, 1, 0.5, 1), lidEnv(f, 845, 1, 0.5, 1)); if (k > 0.9) lids(o, b); }
    if (r > 0) { const q = P0(p); delight(q, 1, f - TOTAL); const L = (a: number, b: number) => a + (b - a) * r; o.turn = L(o.turn, q.turn); o.eyeK = L(o.eyeK, q.eyeK); o.pupil = L(o.pupil, 1); o.brow = L(o.brow, q.brow); o.worry = L(o.worry, 0); o.blush = L(o.blush, q.blush); o.wet = q.wet * r; o.tilt = L(o.tilt, q.tilt); o.aR = o.aL = [0.012 * r, 0.012 * r]; if (r > 0.5) { o.mouth = q.mouth; o.mk = q.mk; } } return o; }
  return o;
};
/** the passengers: they watch the plane, turn round to him, lean in */
const VI: Partial<Record<Who, number>> = { pa: 0, pb: 1, pc: 2, pd: 3, pe: 4 };
const folkAct = (w: Who, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFFP; const o = P0(p), id = shotAt(f).id, i = VI[w] ?? 0; o.sq = 0.008 * Math.sin(f * 0.2 + i * 1.7); o.blush = 0.6; o.mk = 0.5;
  if (id === 5) { o.spin = Math.PI; o.hop = 0.03 * Math.max(0, Math.sin((f - 200 - i * 2) * 0.5)) * win(f, 200, 222, 2, 2); return o; }
  if (id === 22) { const t0 = BEAT.turn + i * 4, t = whip(f, t0, 7, 0.05, 0.05); o.spin = Math.PI * (1 - t) * (i ? -1 : 1); o.look = [-0.75 * t, 0]; o.turn = -0.16 * t; o.brow = 6 + 6 * t; o.eyeK = 0.25 * t; o.mouth = i ? "o" : "smile"; o.mk = i ? 0.25 : 0.7; o.lean = -0.04 * smooth((f - 770) / 5); return o; }
  // 23: they all lean in: well?
  const k = whip(f, BEAT.leanAll + (i % 3) * 2, 6, 0.12, 0.05); o.eyeK = 0.35 + 0.35 * k; o.wet = 0.6; o.brow = 8 + 7 * k; o.mouth = i % 2 ? "o" : "smile"; o.mk = i % 2 ? 0.25 : 0.7; o.sq += 0.07 * k; o.neck = 0.03 * k; o.pitch = -0.06 * k; o.look = [0, 0]; o.tilt = [0, 0, 0.05, -0.05, 0.03][i] * k * Math.cos((f - 796) * 0.24); return o;
};
/** the lab: the test person and the scientist */
const labAct = (w: "t1" | "sci", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFFP; const o = P0(p), id = shotAt(f).id; o.blush = 0.5; o.sq = 0.007 * Math.sin(f * 0.22 + (w === "sci" ? 1.4 : 0));
  if (w === "sci") { const L = BEAT.lean; if (id === 17) { const k = smooth((f - L) / 5); o.look = [T(f, [[571, -0.6], [BEAT.sciStop, -0.6], [L, -0.8]]), 0]; o.turn = -0.22; o.brow = 4 + 8 * k; o.mouth = k > 0.5 ? "purse" : "smile"; o.mk = 0.8; o.lean = -0.045 * k; o.neck = 0.015 * k; o.eyeK = 0.2 * k; return o; } o.look = [-0.8, -0.05]; o.turn = -0.24; o.brow = 14; o.bR = 6 * win(f, 641, 659, 3, 3); o.mouth = "purse"; o.mk = 0.9; lids(o, 0.3); o.lean = -0.05; o.lL = [0, 0.035 * Math.max(0, Math.sin((f - 633) * 0.8))]; o.tilt = -0.05; return o; }
  if (id === 15) { const F0 = BEAT.found, k = smooth((f - F0) / 3); o.pitch = -0.16; o.look = [T(f, [[484, -0.1], [488, -0.8], [494, -0.8], [500, 0.8], [507, 0.8], [511, -0.75], [517, -0.75], [521, 0.1], [F0, 0.3]]), -0.75]; o.turn = 0.22 * o.look[0]; o.brow = 3 + 11 * k; o.worry = 0; lids(o, 0.3 * smooth((f - 500) / 4) * (1 - k)); o.mouth = k > 0.4 ? "o" : "flat"; o.mk = k > 0.4 ? 0.35 : 0.7; o.eyeK = 0.6 * k; o.lean = 0.03 * o.look[0]; o.sq += ring(f, F0, 0.05, 4, 0.8); return o; }
  if (id === 16) { const k = smooth((f - BEAT.kIn + 3) / 3), h = smooth((f - 560) / 3); o.eyeK = 0.55; o.wet = 0.7; o.brow = 13; o.mouth = "grin"; o.mk = 0.95; o.blush = 1; o.look = [T(f, [[538, 0.3], [547, 0.85]]), T(f, [[538, -0.8], [547, 0.02]])]; o.turn = 0.12 + 0.12 * k; o.pitch = -0.1 * (1 - k); o.tilt = 0.05 * Math.sin((f - 548) * 0.35) * k; o.happy = h; o.aR = o.aL = [0.012 * k, 0.012 * k]; return o; }
  if (id === 17) { const B = BEAT.blank + 1, k = smooth((f - B) / 4), s = smooth((f - 588) / 4); o.pitch = -0.14 * (1 - s); o.look = [T(f, [[571, 0.3], [588, 0.2], [592, 0.85]]), T(f, [[571, -0.8], [588, -0.8], [592, 0]])]; o.turn = 0.2 * s; o.mouth = k < 0.5 ? "grin" : s > 0.5 ? "smile" : "o"; o.mk = k < 0.5 ? 0.8 : s > 0.5 ? 0.9 : 0.25; o.brow = 6 + 7 * k; o.eyeK = 0.35 * k; return o; }
  if (id === 18) { const k = smooth((f - 608) / 5); empty(o, k); if (k < 0.4) { o.mouth = "smile"; o.mk = 0.9; } const a = 0.05 * (f - BEAT.whirl); o.look = [f < 614 ? 0.2 : 0.75 * Math.cos(a * 2.4), f < 612 ? 0 : T(f, [[612, 0], [617, -0.85]])]; o.turn = 0.1 * o.look[0]; o.tilt = 0.05 * Math.sin(f * 0.16) * k; o.neck = -0.012 * k; return o; }
  { const s = smooth((f - BEAT.letterFall - 2) / 4); empty(o, 1); const a = f * 0.42; o.look = [0.7 * Math.cos(a) * (1 - s) + 0.6 * s, -0.75 * (1 - s)]; o.turn = 0.1 * o.look[0]; o.tilt = 0.07 * Math.sin(f * 0.3) * (1 - s) - 0.05 * s; o.mouth = s > 0.5 ? "crook" : "wobble"; o.mk = 1; o.worry = 8 + 5 * s; o.shrug = 0.035 * s; o.eyeK = 0.9 - 0.5 * s; return o; }
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [27, 73, 199, 753, 779], pa: [770], pb: [775], pc: [797, 811], pd: [798, 812], pe: [799, 813], t1: [492, 515, 556, 584, 629], sci: [581, 600, 645] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "t1" || who === "sci" ? labAct(who, f) : folkAct(who, f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.19, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.054];
export const BUB_WIN: [number, number] = [756, 786], TELL_WIN: [number, number] = [786, BEAT.labelsOff + 4];
export const bubbleAt = (t: number) => (t * FPS >= 786 ? 0 : labelFrom(t * FPS, 755, WF.happened + 3, 790, 4));
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 818 ? 0 : labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 5, BEAT.labelsOff, 4), bob: f > 793 && f < BEAT.labelsOff ? Math.abs(Math.sin(((f - 793) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };
/** the passengers' question: a big soft bubble with a clock (8:43) and a question mark */
export const askAt = (f: number) => (shotAt(f).id === 23 ? pop(f, 788, 6) * (1 + 0.04 * Math.sin((f - 794) * 0.35)) : 0);

// ---------------- palette ----------------
export const CK_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  jacket: "#ffc51f", jacketDk: "#d9801a", sweater: "#8a2f86", sweaterDk: "#5c1a68", trousers: "#0f6b4a", trousersDk: "#0a4438",
  phone: "#2f5cff", phoneDk: "#1a34b8", screen: "#131a52", mad: "#a8123e", num: "#ffffff",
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
const X = (x: number, z = 0): V3 => [x, 0, z], LB = (x: number, z = 0): V3 => at(LAB, x, 0, z), HA = (x: number, z = 0): V3 => at(HALL, x, 0, z), OX = (x: number, z = 0): V3 => at(OFF, x, 0, z);
const HK = { cy: 1.5 }, WZ = WOM[2] + 0.1, WY = CT + 0.56;
export const CAMS: Record<number, CK[]> = {
  1: [FR(0, X(-0.005), 1.255, 0.48, 40, 0, HK), FR(69, X(-0.005), 1.235, 0.48, 40, 0, { ...HK, ease: "lin" })],
  2: [FR(69, X(-0.27), 1.158, 0.57, 40, 30, { cy: 1.4 }), FR(116, X(-0.27), 1.1, 0.57, 40, 30, { cy: 1.4, ease: "push" })],
  3: [FR(116, X(-0.27), 1.42, 0.575, 40, -84, { cy: 1.2 }), FR(151, X(-0.27), 1.36, 0.575, 40, -84, { cy: 1.2, ease: "push" })],
  4: [FR(151, X(0.04, 0.06), 1.27, 0.45, 40, 13, { cy: 1.12 }), FR(194, X(0.04, 0.06), 1.21, 0.45, 40, 13, { cy: 1.12, ease: "push" })],
  5: [FR(194, X(0.47), 2.2, 0.6, 40, 5, { cy: 1.3 }), FR(BEAT.dive, X(0.47), 2.16, 0.6, 40, 5, { cy: 1.3, ease: "push" }), FR(230, X(-0.27), 0.98, 0.5, 40, 0, { cy: 1.28, ease: "dive" })],
  6: [FR(230, HA(0, -2), 2.0, 0.5, 40, 0, { hy: 2.45, cy: 2.2 }), FR(237, HA(0, 0), 2.5, 0.6, 40, 0, { hy: 1.0, cy: 1.9 }), FR(253, HA(0, 0), 2.4, 0.6, 40, 0, { hy: 1.0, cy: 1.9, ease: "lin" })],
  7: [FR(253, HA(0, 0), 2.02, 0.6, 40, 0, { hy: 0.95, cy: 0.8 }), FR(283, HA(0, 0), 1.92, 0.6, 40, 0, { hy: 0.95, cy: 0.8, ease: "push" })],
  8: [FR(283, OX(0.035, WZ), 2.0, 0.55, 40, 0, { hy: WY, cy: WY + 0.1 }), FR(317, OX(0.035, WZ), 1.92, 0.55, 40, 0, { hy: WY, cy: WY + 0.1, ease: "push" })],
  9: [FR(317, OX(0.03, WZ), 2.5, 0.23, 40, 0, { hy: WY, cy: 2.5 }), FR(352, OX(0.03, WZ), 2.44, 0.23, 40, 0, { hy: WY, cy: 2.5, ease: "lin" })],
  10: [FR(352, HA(0, 0.1), 1.34, 0.52, 40, 0, { hy: 0.98, cy: 1.1 }), FR(367, HA(0, 0.1), 1.28, 0.52, 40, 0, { hy: 0.98, cy: 1.1, ease: "lin" })],
  11: [FR(367, OX(0.47, WZ), 1.24, 0.445, 40, 17, { hy: WY, cy: WY + 0.12 }), FR(398, OX(0.47, WZ), 1.16, 0.445, 40, 17, { hy: WY, cy: WY + 0.12, ease: "push" })],
  12: [FR(398, OX(0.06, WZ), 1.94, 0.53, 40, -9, { hy: WY, cy: WY - 0.35 }), FR(426, OX(0.06, WZ), 1.88, 0.53, 40, -9, { hy: WY, cy: WY - 0.35, ease: "push" })],
  13: [FR(426, OX(0.04, -0.4), 1.76, 0.585, 40, 15, { hy: CT + 0.3, cy: CT + 0.75 }), FR(450, OX(0.04, -0.4), 1.68, 0.585, 40, 15, { hy: CT + 0.3, cy: CT + 0.75, ease: "push" })],
  14: [FR(450, OX(-0.17, WZ), 2.86, 0.24, 40, 0, { hy: WY, cy: 2.7 }), FR(484, OX(-0.17, WZ), 2.8, 0.24, 40, 0, { hy: WY, cy: 2.7, ease: "lin" })],
  15: [FR(484, LB(0), 1.57, 0.55, 40, 0, { cy: 1.5 }), FR(538, LB(0), 1.48, 0.55, 40, 0, { cy: 1.5, ease: "push" })],
  16: [FR(538, LB(0.29), 1.5, 0.53, 40, 11, { cy: 1.45 }), FR(571, LB(0.29), 1.44, 0.53, 40, 11, { cy: 1.45, ease: "push" })],
  17: [FR(571, LB(0.4), 1.68, 0.585, 40, 15, { cy: 1.5 }), FR(603, LB(0.4), 1.62, 0.56, 40, 15, { cy: 1.5, ease: "push" })],
  18: [FR(603, LB(0), 1.158, 0.58, 40, 8, { cy: 1.35 }), FR(633, LB(0), 1.13, 0.58, 40, 8, { cy: 1.35, ease: "push" })],
  19: [FR(633, LB(0.3), 1.73, 0.55, 40, -14, { cy: 1.2 }), FR(660, LB(0.3), 1.7, 0.55, 40, -14, { cy: 1.2, ease: "push" })],
  20: [FR(660, OX(-0.06, WZ), 2.14, 0.6, 40, 0, { hy: CT + 0.42, cy: WY + 0.1 }), FR(711, OX(-0.06, WZ), 2.1, 0.6, 40, 0, { hy: CT + 0.42, cy: WY + 0.1, ease: "push" })],
  21: [FR(711, OX(0.28, WZ), 1.64, 0.565, 40, 9, { hy: CT + 0.42, cy: WY }), FR(749, OX(0.28, WZ), 1.58, 0.565, 40, 9, { hy: CT + 0.42, cy: WY, ease: "push" })],
  22: [FR(749, X(0.053), 1.41, 0.508, 40, 0, { cy: 1.5 }), FR(786, X(0.05), 1.385, 0.505, 40, 0, { cy: 1.5, ease: "push" })],
  23: [FR(786, X(0, 2.4), 1.66, 0.57, 40, 180, { cy: 1.5 }), FR(818, X(0, 2.4), 1.62, 0.57, 40, 180, { cy: 1.5, ease: "push" })],
  24: [FR(818, X(-0.005), 1.235, 0.48, 40, 0, HK), FR(TOTAL, X(-0.005), 1.255, 0.48, 40, 0, { ...HK, ease: "lin" })],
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
/** the focus point (world) + the lens blur */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => { void f; const s = SHOTS[id - 1]; if (s.place === "hall") return { cInf: 0, focus: at(HALL, 0, 1, 0) }; if (s.place === "office") return { cInf: 0, focus: at(OFF, 0, 3, -0.5) }; if (s.place === "lab") return { cInf: 0.0001, focus: at(LAB, 0, 1.4, 0) }; return { cInf: 0, focus: [0, 1, 0] }; };
