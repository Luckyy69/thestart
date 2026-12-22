// OWNER: lead. "Lost" (YOU CAN'T WALK STRAIGHT: without anything to look at people drift into circles. THE TWIST: people walked for hours in a big forest; with the sun out they did
// fine, under clouds they walked in circles and crossed their own path without noticing. Souman et al. 2009, Current Biology). Bean Stories short, timed to
// ~/lost-short/voice/words.json (words.ts). TOTAL 826 frames (27.5 s); the mix is exactly MIX_SAMPLES = 1321600 samples at 48 kHz.
//
// THE PICTURE IDEA: BEAN marches off proudly and keeps coming back to the SAME deadpan OWL. From high above, his glowing trail + two ponds + a bed of red flowers = a giant SMILEY.
// ONE TABLE (WALKS below) drives every step, trail dot, step puff, camera bump and owl pass: picture and sound (audio/build.py) read the same frames:
//   `node out/lost/cues.mjs [out.json]` prints STEPS, BURSTS, PASSES, LIGHT and BEAT as JSON.
//
// THE GROUND PLAN (metres, one world; x = right, -z = away / north, the overhead picture has north up):
//   THE START = the origin (0, 0, 0), at the south end of THE RING (centre RING_C = (0, -13), radius RING_R 13). Walkers go +x at the origin (counterclockwise from above): out of the
//   frame to the RIGHT, back in from the LEFT. The owl's STUMP stands just inside the ring at the origin. Inside the ring lies the golden glade: two PONDS (the eyes, north), the curved bed
//   of red flowers (the mouth, south, right behind the owl). Outside: the tall red forest. DEEP = the straight line of the sun experiment, far east of it.
// SAFETY + the gates G1-G7: see /home/user/lookmatch/LOST_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 826;
export const MIX_SAMPLES = 1321600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): STRAIGHT yellow, fully visible on frame 0 */
export const HOOK_LINES = ["YOU CAN'T", "WALK", "*STRAIGHT*"];
export const HOOK_OUT = 71, HOOK_TOP = 0.125, HOOK_SIZE = 138, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.walk, WF.straight];
/** captions hidden while the hook text is up */
export const CAP_OFF: [number, number] = [0, 71];
/** THE LOOP grid: 826 frames = 1321600 samples = 80 beats x 16520 samples EXACTLY (20 bars of 4/4, 174.3 BPM; beat = 10.325 frames). ONE BEAT = ONE STEP of the march */
export const LOOP_N = 40;
export const BEAT_P = TOTAL / 80;
export const BPM = (60 * FPS) / BEAT_P;
export const BEAT_SAMPLES = MIX_SAMPLES / 80;

/** named beat frames (WF = the words) */
export const BEAT = {
  eyesShut: WF.eyes, hookB: 31, bump: WF.cant, oneEye: 77, driftCut: WF.you2, drift1: WF.drift, drift2: WF.drift2, popCut: WF.end, pop: WF.up, popLand: WF.back, tada: WF.where, sameOwl: WF.started, silent0: 185, lookOwl: 187,
  owlBlink: 196, lookTrail: 208, lookUs: 219, turn: WF.now, owlSpin0: 232, owlSpin1: 241, lift: 238, vista: 262, cutDeep: WF.scientists, deepCut: WF.deep, giant: WF.huge, sunCut: WF.with, sun: WF.sun, straightCut: WF.out, fineCut: WF.fine,
  cloudCut: WF.then, cloud0: WF.clouds, cloud1: WF.came, ringCut: WF.came, crossCut: WF.they2, cross: WF.own, pass1Cut: WF.again, pass1: 527, pass2Cut: WF.again2, pass2: 563, closeCut: WF.never, silent1: WF.noticed, noSun: WF.no, noMark: WF.landmark,
  rise0: 664, circle: WF.circle, wink: 712, cutEnd: WF.has, bubble: WF.happened, tellCut: 757, tell: WF.tell, lastCut: 788, exit0: 789, exit1: 798, back0: 800, back1: 814, owlUs: 811, loopCut: 817, end: TOTAL,
} as const;

export type Look = "gold" | "sun" | "cloud" | "glow";
export type Place = "forest";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 87, look: "gold", place: "forest", light: "golden" },       // THE HOOK: eyes shut, marching ... into a giant leaf pile
  { id: 2, a: 87, b: 268, look: "gold", place: "forest", light: "golden" },     // drift, drift, the SAME owl, the silent beat, THE TURN over the huge forest
  { id: 3, a: 268, b: 431, look: "sun", place: "forest", light: "golden" },     // the experiment: BEAN the scientist, PAL walks straight with the sun
  { id: 4, a: 431, b: 722, look: "sun", place: "forest", light: "golden" },     // the clouds; crossing his own path; the owl again and again; THE REVEAL
  { id: 5, a: 722, b: TOTAL, look: "gold", place: "forest", light: "golden" },  // HAPPENED TO YOU? -> the last laugh -> THE LOOP
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (each has a visible cause) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["sun", "cloud", BEAT.cloud0, BEAT.cloud1, "forest"],   // the sleepy cloud slides over the sun
  ["cloud", "glow", 698, 707, "forest"],                  // the trail lights up: the whole circle glows
];
export const CUTS = [31, 87, 112, 135, 196, 208, 229, 268, 308, 327, 362, 381, 407, 431, 457, 475, 512, 546, 581, 613, 647, 722, 757, 788, 817];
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

// ---------------- THE GROUND PLAN (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
/** THE RING: the walked circle. The angle phi (deg) counts from the start (0 = the origin, south; 90 = east; 180 = north); s = metres walked */
export const RING_C: [number, number] = [0, -13], RING_R = 13, RING_L = 2 * Math.PI * RING_R;
/** half width of the free, mossy walking lane left and right of the ring line (no trunk, no bush, no stone inside) */
export const LANE = 1.6;
/** the owl's STUMP: very wide, low, mossy; centre, top height, radii. It stands just inside the ring, beside the start */
export const STUMP_P: V3 = [-0.42, 0, -0.74], STUMP_TOP = 0.5, STUMP_R: [number, number] = [0.66, 0.5], OWL_P: V3 = [-0.42, STUMP_TOP, -0.74], OWL_H = 0.8, OWL_FACE = 0.53;
/** THE SMILEY (north up): the ponds = the eyes [x, z, radius]; the flower bed = the mouth: an arc round (MOUTH.x, MOUTH.z), radius r, half width hw, from -a to +a degrees round south */
export const PONDS: [number, number, number][] = [[-4.5, -17.6, 2.05], [4.5, -17.6, 2.05]];
export const MOUTH = { x: 0, z: -12.4, r: 7.3, hw: 0.95, a: 64 };
/** DEEP: the sun experiment's straight line runs along +x from here (flat ground) */
export const DEEP: V3 = [80, 2.6, -50];
/** the three landmarks PAL passes on the line (x along it, z behind it): a round stone stack, a pink tree, a round stone arch */
export const LANDMARKS: { kind: "stones" | "pink" | "arch"; x: number; z: number; s: number }[] = [{ kind: "stones", x: 1.5, z: -3.4, s: 1 }, { kind: "pink", x: 4.0, z: -4.2, s: 0.8 }, { kind: "arch", x: 7.0, z: -3.9, s: 1 }];
/** THE GROUND height (world): the start is level, the glade climbs softly northwards (so the ponds show), far hills roll higher and higher; level round DEEP */
export const terrAt = (x: number, z: number): number => {
  const d = Math.hypot(x - RING_C[0], z - RING_C[1]), far = smooth((d - 32) / 70), y = 2.6 * smooth((-z - 2.5) / 23) + far * (5.5 + 4.5 * Math.sin(x * 0.045 + 1.1) * Math.cos(z * 0.05) + 2.2 * Math.sin(x * 0.09 + z * 0.06) + 0.05 * Math.max(0, d - 60));
  const e = Math.hypot(Math.max(0, Math.abs(x - DEEP[0] - 5) - 12), z - DEEP[2]), k = smooth((e - 13) / 16); return DEEP[1] + (y - DEEP[1]) * k;
};
const RAD = Math.PI / 180;
export type PathK = "ring" | "line" | "cross";
/** the angle (deg) where PAL walks out of the glade ACROSS the ring (481-503) */
export const CROSS_PHI = 24;
/** a path point: s metres along it -> world + the heading as a lens bearing (deg: a lens standing at this yaw looks him straight in the face; 0 = the lens at +z, 90 = at +x) */
export const pathAt = (k: PathK, s: number): { p: V3; yaw: number } => {
  if (k === "line") return { p: [DEEP[0] + s, terrAt(DEEP[0] + s, DEEP[2]), DEEP[2]], yaw: 90 };
  const phi = k === "ring" ? s / RING_R : CROSS_PHI * RAD, r = k === "ring" ? RING_R : RING_R + s, x = RING_C[0] + r * Math.sin(phi), z = RING_C[1] + r * Math.cos(phi);
  return { p: [x, terrAt(x, z), z], yaw: k === "ring" ? 90 + phi / RAD : CROSS_PHI };
};
/** ring metres at an angle */
export const phiS = (deg: number) => deg * RAD * RING_R;

// ================================================================ THE TABLE ================================================================
export type Who = "bean" | "pal" | "owl";
/** one march: who walks frames [a, b) on which path, from s0 (m) at frame a, v (m / frame), rate = steps per beat. Feet land ON the beat grid (frame k * BEAT_P / rate); even k = the
 *  screen-left foot. A walk with a < 0 belongs to the hook and also runs in the run-up after THE LOOP cut (817). leaps = [from, to, metres]: one quick bouncy extra leap along the path (PAL
 *  never creeps over the edge of the frame: he is in / out within 4 frames) */
export type Walk = { id: string; who: "bean" | "pal"; a: number; b: number; path: PathK; s0: number; v: number; rate: number; leaps?: [number, number, number][]; vs?: [number, number][] };
/** where PAL stands before he walks off (m on the ring) */
const PAL_LAST = 0.83;
export const WALKS: Walk[] = [
  { id: "hook", who: "bean", a: -9, b: 68, path: "ring", s0: -0.72, v: 0.0415, rate: 1 },
  { id: "drift1", who: "bean", a: 87, b: 112, path: "ring", s0: phiS(146), v: 0.045, rate: 1 },
  { id: "drift2", who: "bean", a: 112, b: 135, path: "ring", s0: phiS(236), v: 0.045, rate: 1 },
  { id: "tada", who: "bean", a: 154, b: 172, path: "ring", s0: RING_L + 0.3, v: 0.004, rate: 1 },            // (marching on the spot, proud)
  { id: "straight", who: "pal", a: 381, b: 407, path: "line", s0: 0, v: 0.15, rate: 2 },
  { id: "fine", who: "pal", a: 407, b: 431, path: "line", s0: 5.4, v: 0.075, rate: 1 },
  { id: "shade", who: "pal", a: 431, b: 457, path: "line", s0: -0.8, v: 0.05, rate: 1 },
  { id: "mist", who: "pal", a: 457, b: 475, path: "ring", s0: phiS(52), v: 0.045, rate: 1 },
  { id: "cross", who: "pal", a: 475, b: 512, path: "cross", s0: -1.1, v: 0.047, rate: 1 },
  { id: "pass1", who: "pal", a: 512, b: 546, path: "ring", s0: -1.98, v: 0.13, rate: 2, vs: [[512, 0.13], [527, 0.13], [536, 0.006]] },
  { id: "pass2", who: "pal", a: 546, b: 581, path: "ring", s0: -1.85, v: 0.022, rate: 1 },
  { id: "proud", who: "pal", a: 581, b: 613, path: "ring", s0: phiS(70), v: 0.045, rate: 1 },
  { id: "lone", who: "pal", a: 613, b: 647, path: "ring", s0: phiS(262), v: 0.04, rate: 1 },
  { id: "around", who: "pal", a: 647, b: 722, path: "ring", s0: phiS(270), v: 0.04, rate: 1 },
  { id: "exit", who: "pal", a: 789, b: 800, path: "ring", s0: PAL_LAST, v: 0.12, rate: 2, vs: [[789, 0.05], [791, 0.1]] },
  { id: "return", who: "pal", a: 800, b: 814, path: "ring", s0: -1.96, v: 0.1, rate: 2, vs: [[800, 0.1], [808, 0.1], [812, 0.01]] },
];
const clockOf = (f: number) => (f >= BEAT.loopCut ? f - TOTAL : f);
export const walkOf = (who: Who, f0: number): Walk | null => { const f = clockOf(f0); return WALKS.find((w) => w.who === who && f >= w.a && f < w.b) ?? null; };
/** metres at frame f WITHOUT the leaps: a march surges: fast while a foot is in the air, nearly still as it lands (no sliding feet); softer in the quick double-time steps (no shaking) */
/** a walk with vs = [frame, m / frame] keys changes its pace smoothly (PAL slows down to marching on the spot): its pace + its metres since w.a */
const paceAt = (w: Walk, f: number): number => k1(f, w.vs as [number, number][]), runAt = (w: Walk, f: number) => { let m = 0; const F = [w.a, ...(w.vs as [number, number][]).map((q) => q[0]).filter((x) => x > w.a && x < f), f]; for (let i = 1; i < F.length; i++) for (let j = 0; j < 8; j++) m += (paceAt(w, F[i - 1] + ((F[i] - F[i - 1]) * (j + 0.5)) / 8) * (F[i] - F[i - 1])) / 8; return f < w.a ? (f - w.a) * paceAt(w, w.a) : m; };
export const bodyS = (w: Walk, f0: number) => { if (w.vs) { const f = Math.min(w.b, Math.max(w.a, clockOf(f0))), P = BEAT_P / w.rate; return w.s0 + runAt(w, f) - 0.3 * paceAt(w, f) * (0.75 / (2 * Math.PI)) * P * Math.sin((2 * Math.PI * f) / P); } const f = Math.min(w.b, Math.max(w.a, clockOf(f0))), P = BEAT_P / w.rate, K = (0.75 / (2 * Math.PI)) * P, z = (2 * Math.PI) / P; return w.s0 + w.v * (f - w.a - (w.rate > 1 ? 0.3 : 1) * K * Math.sin(z * f) + K * Math.sin(z * w.a)); };
/** the leaps at clock f: m = metres so far, air = 0..1 height, land = frames since the last landing, out = this leap leaves the frame */
export const leapOf = (w: Walk, f: number) => { let m = 0, air = 0, land = 99, out = 0; for (const [a, b, d] of w.leaps ?? []) { const u = clamp01((f - a) / (b - a)); m += d * smooth(0.12 + 0.88 * u) * (u > 0 ? 1 : 0); if (f > a && f < b) air = Math.sin(Math.PI * u); if (f >= b) land = Math.min(land, f - b); if (f >= b - 2 && d > 1.4) out = 1; } return { m, air, land, out }; };
/** metres walked, incl. the leaps */
export const walkS = (w: Walk, f0: number) => bodyS(w, f0) + leapOf(w, clockOf(f0)).m;
/** the planted place of step k (m, without leaps): half a stride ahead of the body at its landing */
export const plantS = (w: Walk, k: number) => { const P = BEAT_P / w.rate; if (w.vs) return w.s0 + runAt(w, k * P) + 0.5 * paceAt(w, (k + 0.5) * P) * P; return w.s0 + w.v * (k * P - w.a + (0.75 / (2 * Math.PI)) * P * Math.sin((2 * Math.PI * w.a) / P)) + 0.5 * w.v * P; };
/** THE STEPS (every foot that lands, exactly as it is drawn): frame, who, foot (0 = screen-left, 1 = right), place, kick; leap = the landing of a bouncy leap (both feet, louder) */
export type Step = { f: number; k: number; who: "bean" | "pal"; foot: number; p: V3; walk: string; kick: number; leap?: boolean };
export const STEPS: Step[] = WALKS.flatMap((w) => {
  const P = BEAT_P / w.rate, o: Step[] = [], fr = (f: number) => { const r = Math.round(f); return r < 0 ? r + TOTAL : r; };
  for (let k = Math.ceil(w.a / P); k * P < w.b; k++) { const x = k * P, f = Math.round(x); if (f < w.a || f >= w.b || (w.leaps ?? []).some(([a, b, d]) => x > a && (x < b + 3 || d > 1.4))) continue; const q = pathAt(w.path, plantS(w, k) + leapOf(w, x).m), a = q.yaw * RAD, sd = k % 2 === 0 ? -1 : 1; o.push({ f: fr(x), k, who: w.who, foot: k % 2 === 0 ? 0 : 1, p: [q.p[0] + 0.1 * sd * Math.cos(a), q.p[1], q.p[2] - 0.1 * sd * Math.sin(a)], walk: w.id, kick: w.rate > 1 ? 0.35 : 0.5 }); }
  for (const [, b, d] of w.leaps ?? []) if (d < 1.4) o.push({ f: fr(b), k: 1000 + Math.round(b), who: w.who, foot: 0, p: pathAt(w.path, walkS(w, b)).p, walk: w.id, kick: 0.9, leap: true });
  return o;
}).sort((a, z) => a.f - z.f);
/** THE GAIT at frame f for a walk: lift R / L (m, screen-left / right foot), body bob (m), sway (-1..1: the weight over the planted foot), land = frames since the last landing */
export const gaitAt = (w: Walk, f0: number) => { const P = BEAT_P / w.rate, x = clockOf(f0) / P, k = Math.floor(x), u = x - k, air = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.02)), 0.85), next = (((k + 1) % 2) + 2) % 2, sd = next === 0 ? 1 : -1, k0 = smooth(u / 0.45); return { liftR: next === 0 ? 0.17 * air : 0, liftL: next === 1 ? 0.17 * air : 0, bob: 0.05 * air, sway: sd * (2 * k0 - 1), land: u * P }; };

/** LEAF BURSTS: BEAN walks into the giant pile (bump 66), pops out of a second one (140). p = the pile centre, r = radius, h = height, on = the frames it exists as a heap */
export type Pile = { id: string; p: V3; r: number; h: number; on: [number, number]; burst: number; n: number; kick: number };
export const PILES: Pile[] = [
  { id: "pile1", p: pathAt("ring", 2.62).p, r: 1.05, h: 0.98, on: [31, 87], burst: BEAT.bump, n: 90, kick: 1.3 },
  { id: "pile2", p: [0.46, 0, 0.06], r: 0.86, h: 0.98, on: [135, 229], burst: BEAT.pop, n: 110, kick: 1.1 },
];
/** PASSES of the owl (the melody always lands on the same note here): frame, n = how often she / he has been passed, tired 0..1 */
export const PASSES = [{ f: 0, n: 0, tired: 0 }, { f: BEAT.sameOwl, n: 1, tired: 0.2 }, { f: BEAT.pass1, n: 2, tired: 0.5 }, { f: BEAT.pass2, n: 3, tired: 0.8 }, { f: 807, n: 4, tired: 1 }];
/** LIGHT changes (sound: the filter / the detune follow these) */
export const LIGHT = [{ f: BEAT.sun, id: "sunOpens" }, { f: BEAT.cloud0, id: "cloudIn" }, { f: BEAT.cloud1, id: "cloudShut" }, { f: 698, id: "trailRuns" }, { f: BEAT.circle, id: "trailFull" }, { f: BEAT.wink, id: "wink" }];

// ---------------- THE TRAIL (small round glowing footprint dots) ----------------
/** every ring dot: s (m), its foot side; DOT_GAP metres apart */
export const DOT_N = 132, DOT_GAP = RING_L / DOT_N;
export const RING_DOTS = Array.from({ length: DOT_N }, (_, i) => { const s = i * DOT_GAP, q = pathAt("ring", s), r = i % 2 ? 0.12 : -0.12, phi = s / RING_R; return { s, p: [q.p[0] + r * Math.sin(phi), q.p[1], q.p[2] + r * Math.cos(phi)] as V3 }; });
/** how much of the ring is lit behind the walker (m) */
const cover = (f: number) => { const g = clockOf(f); return g < 87 ? 9 : g < 112 ? 40 : g < 135 ? 54 : RING_L; };
/** a ring dot at frame f: k 0..1 = there, glow (0.5 normal .. 1.6 lit up), r = its radius (m; it swells for the view from above) */
export const dotAt = (i: number, f: number): { k: number; glow: number; r: number } => {
  const d = RING_DOTS[i], g = clockOf(f), w = g < 135 ? walkOf("bean", Math.min(g < 87 ? 67 : 134, g)) : null, up = smooth((g - 676) / 24) * (g < BEAT.cutEnd ? 1 : 0); let k = 1;
  if (w) { const e = (((walkS(w, g) - d.s) % RING_L) + RING_L) % RING_L; k = e < cover(g) ? Math.min(1, e / 0.25) * smooth((cover(g) - e) / 2.5) : 0; }
  // 696-703: the light runs round both ways from the south and closes at the top ON "circle!"
  const phi = Math.min(d.s, RING_L - d.s) / (RING_L / 2), run = g >= 696 && g < BEAT.cutEnd ? smooth((g - 696 - 6 * phi) / 1.6) : 0, pop = run > 0 ? 0.35 * Math.exp(-(g - 698 - 6 * phi) / 3) : 0;
  return { k, glow: 0.55 + 0.35 * up + 1.0 * run, r: (0.105 + 0.11 * up) * (1 + 0.35 * run + Math.max(0, pop)) };
};
/** dots left by the walks that are NOT on the ring (the straight line, the crossing): each is born with its step; the line has a tail already */
export const LINE_DOTS: { f0: number; f1: number; p: V3 }[] = [
  ...WALKS.filter((w) => w.path !== "ring").flatMap((w) => { const end = w.path === "line" ? 457 : w.b, a = w.id === "straight" ? 381 : w.a, pre = w.path === "line" ? 14 : 4; const o: { f0: number; f1: number; p: V3 }[] = []; for (let i = 1; i <= pre; i++) { const q = pathAt(w.path, w.s0 - i * DOT_GAP), n = q.yaw * RAD, sd = i % 2 ? 1 : -1; if (w.id === "straight" && i > 5) break; o.push({ f0: a, f1: Math.min(end, w.b), p: [q.p[0] + 0.12 * sd * Math.cos(n), q.p[1], q.p[2] - 0.12 * sd * Math.sin(n)] }); } return o; }),
  ...STEPS.filter((s) => WALKS.find((w) => w.id === s.walk)?.path !== "ring").map((s) => ({ f0: s.f, f1: WALKS.find((w) => w.id === s.walk)?.b ?? 0, p: s.p })),
];
/** THE SMILEY lights up: eyes / mouth 0..1, wink 0..1 (the pond on the screen right closes and opens) */
export const smileAt = (f: number) => (f < 700 || f >= BEAT.cutEnd ? { eyes: 0, mouth: 0, wink: 0 } : { eyes: k1(f, [[701, 0], [704, 1.15], [706, 1]]), mouth: k1(f, [[703, 0], [706, 1.12], [708, 1]]), wink: win(f, 710, 718.5, 2.5, 3) });

// ---------------- the sky: sun + THE SLEEPY CLOUD ----------------
/** THE SUN disc: world bearing (deg right of north, seen from the lens) + elevation + radius */
export const sunDeg = (f: number): [number, number, number] => (f >= 268 && f < 457 ? [5, f < 431 ? 27 : 31, k1(f, [[362, 4.2], [373, 5.8], [431, 5.6]])] : [24, 15, 3.4]);
/** the big sleepy CLOUD: bearing, elevation, width (deg), k 0..1; it slides over the sun 445-457; it is the closed sky over the lone PAL 613-647 */
export const cloudDeg = (f: number): { az: number; el: number; w: number; k: number } => (f >= 431 && f < 457 ? { az: 5 + k1(f, [[431, 52], [440, 38], [456, 1]]), el: 31, w: 36, k: 1 } : f >= 613 && f < 647 ? { az: -(pathAt("ring", phiS(262)).yaw - 18) + k1(f, [[613, 5], [647, -3]]), el: 42, w: 58, k: 1 } : { az: 0, el: 60, w: 1, k: 0 });
/** how thick the mist is (0..1) */
export const mistAt = (f: number) => (f < 448 || f >= BEAT.cutEnd ? 0 : k1(f, [[448, 0], [466, 1], [674, 1], [694, 0]]));

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this + follow-through) ----------------
export type Costume = "forest" | "labcoat" | "day" | "owl";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the feet); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR
 *  (0 open .. 1 shut); look [x, y] (y + = down); wide 0..1; brow (up +, px); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck (m); shrug (m); arm (m, mittens further
 *  out); armUp (m). THE MARCH: liftR / liftL (m, screen-left / right shoe), swing (-1..1: the arms swing against the legs), march 0..1. leaves 0..1 = hair full of leaves.
 *  THE OWL uses: p, hop, sq, lean, turn, tilt, lids, look, wide, brow, pitch, puffed, spin (rad: her head alone, PI = we see the back of her head), tired 0..1 */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; arm: number; armUp: number; liftR: number; liftL: number; swing: number; march: number; leaves: number; puffed: number; spin: number; tired: number; costume: Costume };
const P0 = (p: V3, costume: Costume): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0, brow: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, arm: 0, armUp: 0, liftR: 0, liftL: 0, swing: 0, march: 0, leaves: 0, puffed: 0, spin: 0, tired: 0, costume });
const OFF: Pose = { ...P0([0, -50, 0], "forest"), on: false };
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
const shut = (o: Pose, k: number) => { o.lidL = Math.max(o.lidL, k); o.lidR = Math.max(o.lidR, k); };
/** THE MARCH on top of a pose: position from the table, knees up, a bouncy body, the head swaying against the hips; a = how big */
const march = (o: Pose, f: number, a = 1): Walk | null => {
  const who = o.costume === "day" ? "pal" : "bean", w = walkOf(who, f); if (!w) return null; const g = gaitAt(w, f), q = pathAt(w.path, walkS(w, f));
  o.p = q.p; o.march = 1; o.liftR += (g.liftR - g.bob) * a; o.liftL += (g.liftL - g.bob) * a; o.hop += g.bob * a; o.sq += 0.05 * a * (g.bob / 0.05) - 0.075 * a * Math.exp(-g.land / 1.7) * smooth((g.land + 0.35) / 1.1); o.lean += 0.05 * a * g.sway; o.tilt -= 0.085 * a * g.sway; o.swing = g.sway * a; o.arm += 0.012; return w;
};

/** THE HOOK (clock w -9 .. 87): eyes shut proudly ON "eyes"; a big confident smile; "can't!" 66: into the leaf pile, hair full of leaves, ONE eye opens */
const hookBean = (w: number): Pose => {
  const o = P0(pathAt("ring", walkS(WALKS[0], Math.min(w, 68) + (w < 0 ? TOTAL : 0))).p, "forest");
  if (w < 68) march(o, w < 0 ? w + TOTAL : w, w < 62 ? 1 : 1 - 0.6 * smooth((w - 62) / 5));
  o.mouth = w < 66 ? "grin" : w < 74 ? "o" : "wobble"; o.mk = w < 66 ? 1 : 0.35; o.blush = 0.95; o.turn = mv(w, 0.12, [[20, 6, -0.05], [38, 6, 0.1], [62, 4, 0], [78, 5, 0.18], [83, 4, -0.1]]);
  o.brow = k1(w, [[-9, 5], [16, 9], [22, 14], [60, 13], [65, 14], [68, 2], [76, 0], [80, 10]]); o.pitch = k1(w, [[14, 0], [22, -0.45], [60, -0.4], [66, 0.2], [70, 0.35], [77, 0]]);
  shut(o, w < 77 ? smooth((w - 17) / 3.5) : 1); if (w >= 77) o.lidR = 1 - smooth((w - 77) / 3); if (w >= 77) o.wide = 0.7 * smooth((w - 77) / 3); o.look = [k1(w, [[80, 0], [82, 0.6], [84, 0.6], [86, -0.5]]), 0.05];
  o.sq += jolt(w, 66, 0.16, 3.6); o.leaves = w >= 67 ? 1 : 0; o.tilt += w >= 66 ? 0.13 * smooth((w - 70) / 6) : 0; o.shrug = 0.03 * win(w, 66, 78, 2, 5); return o;
};
/** DRIFT: the eyes shut again; each "drift" tips him further over; he notices nothing */
const driftBean = (f: number): Pose => {
  const o = P0([0, 0, 0], "forest"); march(o, f, 1.1); shut(o, 1); o.mouth = "smile"; o.mk = 1; o.brow = 11; o.pitch = -0.3; o.blush = 0.9; o.leaves = f < 112 ? 0.6 : 0.35;
  o.lean += k1(f, [[90, 0], [97, 0.1], [111, 0.07], [112, 0.06], [118, 0.19], [134, 0.15]]); o.tilt += k1(f, [[90, 0], [98, 0.09], [111, 0.06], [113, 0.05], [119, 0.16], [134, 0.12]]); o.turn = k1(f, [[90, 0], [99, 0.32], [112, 0.3], [120, 0.5], [134, 0.45]]); return o;
};
/** THE START AGAIN: a rustling pile, POP (140), lands 153, "ta-da!"; the owl is right there (170). Silent beat: owl, trail, us */
const tadaBean = (f: number): Pose => {
  const L: V3 = pathAt("ring", 0.3).p, S = PILES[1].p, u = smooth((f - 140) / 13), o = P0([S[0] + (L[0] - S[0]) * u, 0, S[2] + (L[2] - S[2]) * u], "forest");
  if (f < 140) { o.hop = -0.62 + 0.05 * Math.sin((f - 135) * 2); o.sq = -0.1; } else if (f < 153) { const x = (f - 140) / 13; o.hop = -0.62 * (1 - smooth(x / 0.35)) + 0.34 * Math.sin(Math.PI * Math.min(1, x)); o.sq = 0.14 * Math.cos(x * Math.PI) ** 2 * (x < 0.8 ? 1 : 0); }
  o.sq += jolt(f, 153, 0.17, 3.2); if (f >= 154 && f < 172) { const p = o.p; march(o, f, 0.8); if (f >= 154) o.p = p; }
  const T = (g: number) => mv(g, 0, [[158, 6, 0.15], [174, 7, -0.42], [187, 7, -0.6], [208, 7, 0.55], [219, 7, 0]]); o.turn = T(f); o.look = [f < 172 ? 0 : lead(T, f), k1(f, [[172, 0.03], [186, 0.1], [207, 0.1], [211, 0.85], [217, 0.8], [221, 0.03]])];
  o.mouth = f < 172 ? "grin" : f < 208 ? "smile" : f < 219 ? "flat" : "half"; o.mk = f < 172 ? 1 : f < 208 ? 0.35 : 0.7; o.happy = win(f, 154, 169, 2, 3); o.brow = k1(f, [[140, 12], [170, 10], [178, 4], [186, 11], [205, 6], [212, 2], [222, 13]]); o.arm += 0.07 * win(f, 154, 174, 3, 5); o.armUp += 0.09 * win(f, 154, 174, 3, 5);
  o.pitch = k1(f, [[153, -0.2], [170, -0.1], [208, 0], [212, 0.45], [218, 0.4], [222, 0]]); o.wide = k1(f, [[140, 0.6], [150, 0.2], [172, 0.2], [187, 0.4], [208, 0.4], [213, 0.8], [226, 0.5]]); o.shrug = 0.035 * win(f, 220, 232, 3, 2); o.tilt += k1(f, [[170, 0], [180, -0.08], [206, -0.05], [212, 0.1], [222, -0.06]]); o.leaves = 0.8; o.blush = 0.8; return o;
};
const DP = (x: number, z = 0): V3 => [DEEP[0] + x, DEEP[1], DEEP[2] + z];
/** DEEP: BEAN the scientist */
export const BEAN_DEEP = DP(-0.34), PAL_DEEP = DP(0.36);
const deepBean = (f: number): Pose => {
  if (f >= 362) return OFF;
  const o = P0(BEAN_DEEP, "labcoat"), T = (g: number) => mv(g, 0, [[288, 6, 0.5], [306, 6, -0.35], [316, 6, 0.3], [329, 7, -0.25], [344, 7, 0.3], [354, 5, 0.1]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[306, 0.03], [310, -0.3], [328, -0.9], [355, -0.9]])]; hop(o, f, 270, 0.09, 8, 3, 0.14); hop(o, f, 308, 0.05, 7, 3, 0.11);
  o.mouth = f < 308 ? "grin" : f < 327 ? "smile" : "o"; o.mk = f < 308 ? 0.9 : f < 327 ? 0.8 : 0.5; o.happy = win(f, 274, 287); o.brow = k1(f, [[268, 7], [290, 10], [308, 6], [327, 8], [334, 16]]); o.pitch = k1(f, [[324, 0], [331, -0.9], [360, -0.8]]); o.wide = k1(f, [[308, 0], [326, 0.3], [332, 1]]); o.neck = 0.03 * win(f, 328, 370, 5, 1); o.tilt = k1(f, [[268, -0.05], [280, 0.05], [294, -0.06], [312, 0.05], [330, -0.05], [346, 0.06]]); o.lean = k1(f, [[288, 0], [296, 0.04], [308, 0], [330, -0.03], [350, 0.02]]); return o;
};
/** PAL the volunteer: brave, then a little small in the huge forest; the sun: joy, and OFF he goes */
const deepPal = (f: number): Pose => {
  const w = walkOf("pal", f), o = P0(PAL_DEEP, "day");
  if (f < 362) {
    const T = (g: number) => mv(g, -0.3, [[284, 6, 0], [298, 6, -0.4], [309, 6, 0.4], [320, 6, -0.3], [331, 6, 0.25], [346, 7, -0.25]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[327, 0.03], [331, -0.9]])]; hop(o, f, 297, 0.11, 8, 4, 0.15); hop(o, f, 311, 0.05, 6, 3, 0.1); o.mouth = f < 327 ? "grin" : "o"; o.mk = f < 327 ? 0.9 : 0.35; o.happy = win(f, 298, 307); o.brow = k1(f, [[268, 5], [297, 11], [327, 9], [334, 17]]); o.pitch = k1(f, [[324, 0], [332, -0.9]]); o.wide = k1(f, [[305, 0.1], [320, 0.3], [332, 1]]); o.tilt = k1(f, [[268, 0.05], [288, -0.04], [300, 0.06], [316, -0.05], [334, 0.07], [350, -0.05]]); o.lean = k1(f, [[327, 0], [336, 0.04], [352, -0.02]]); o.shrug = 0.03 * win(f, 330, 370, 5, 1); return o;
  }
  if (f < 381) { o.p = DP(-0.2); const T = (g: number) => mv(g, -0.1, [[364, 6, 0.62], [376, 4, 0.4]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[362, 0], [367, -0.7]])]; o.mouth = f < 372 ? "o" : "grin"; o.mk = f < 372 ? 0.3 : 1; o.happy = win(f, 373, 381, 2, 0.5); o.brow = k1(f, [[362, 2], [371, 12]]); o.pitch = k1(f, [[362, 0], [369, -0.5]]); o.wide = 0.7 * win(f, 364, 374, 3, 2); hop(o, f, 373, 0.09, 6, 4, 0.14); o.tilt = -0.06; return o; }
  if (!w) return OFF; march(o, f, w.rate > 1 ? 1.15 : 1); o.mouth = "grin"; o.mk = 1; o.brow = 10; o.blush = 0.95;
  if (f < 407) { o.turn = 0.6; o.look = [0.9, -0.2]; o.lean += 0.06; o.pitch = -0.2; } else if (f < 431) { o.turn = 0.12; o.happy = win(f, 408, 426, 3, 3); o.pitch = -0.2; }
  else { o.turn = k1(f, [[431, 0.2], [444, 0.2], [452, 0.45]]); o.pitch = -0.25; o.look = [0.3, -0.3]; o.mk = 0.9; o.happy = win(f, 431, 442, 1, 3); }   // (he never looks up: only the light on him changes)
  return o;
};
/** UNDER THE CLOUDS: just as confident; he notices nothing at all */
const cloudPal = (f: number): Pose => {
  const o = P0([0, 0, 0], "day"); if (!march(o, f, f >= 591 && f < 613 ? 0.55 : 1)) return OFF; o.mouth = "grin"; o.mk = 0.95; o.brow = 9; o.pitch = -0.28; o.blush = 0.9;
  if (f < 475) o.turn = 0.1; else if (f < 512) { o.turn = k1(f, [[475, -0.12], [492, 0.12], [508, 0]]); o.look = [0, -0.35]; } else if (f < 546) { o.turn = 0.2; o.look = [0.2, -0.3]; } else if (f < 581) { o.turn = -0.62; o.look = [-0.9, -0.2]; }
  else if (f < 613) { shut(o, 1 - 0.0 * f); o.happy = win(f, 583, 596, 3, 3); o.mk = 1; o.brow = 15; o.pitch = -0.45; o.tilt += 0.04 * Math.sin((f - 581) * 0.2); }
  else if (f < 647) { o.turn = mv(f, 0, [[616, 6, 0.3], [632, 6, -0.25]]); o.look = [2 * o.turn, -0.2]; o.mouth = f < 630 ? "smile" : "half"; o.mk = 0.7; }
  else { o.turn = mv(f, -0.2, [[649, 6, 0.55, 0.05], [660, 7, -0.55, 0.05], [672, 6, 0]]); o.look = [Math.max(-1, Math.min(1, 1.8 * o.turn)), 0]; o.mouth = "smile"; o.mk = 0.6; o.brow = k1(f, [[647, 6], [662, 12], [676, 7]]); }
  return o;
};
/** BEAN the scientist beside the owl: the same tired look as she has */
export const BEAN_WATCH: V3 = [0.95, 0, -1.0], BEAN_WATCH2: V3 = [0.142, 0, 0.23];
const watchBean = (f: number): Pose => { const b = f >= 546, o = P0(b ? BEAN_WATCH2 : BEAN_WATCH, "labcoat"); o.turn = b ? mv(f, 0.05, [[554, 6, 0.4], [566, 9, 0.02, 0.05, 0.05]]) : mv(f, -0.55, [[526, 10, 0.1, 0.05, 0.05], [534, 6, 0]]); o.look = [Math.max(-1, Math.min(1, 1.8 * o.turn)), 0.05]; o.mouth = "flat"; o.mk = 0.4; shut(o, b ? 0.55 : 0.4); o.brow = b ? -3 : 0; o.blush = 0.3; o.sq = b ? -0.05 : -0.02; o.shrug = -0.01; o.tilt = b ? 0.08 * smooth((f - 552) / 10) : k1(f, [[512, -0.04], [530, 0.04]]); return o; };
/** THE ENDING + the last laugh */
export const BEAN_END: V3 = [0.27, 0, 0.2], PAL_END: V3 = [0.99, 0, 0.1], PAL_NEAR: V3 = [1.03, 0, 0.2], BEAN_LAST: V3 = [0.23, 0, -0.08];
const endBean = (f: number): Pose => {
  const o = P0(f < BEAT.lastCut ? BEAN_END : BEAN_LAST, "forest"), T = (x: number) => mv(x, 0.3, [[727, 5, 0], [745, 5, 0.32], [751, 5, 0], [768, 5, 0.3], [777, 5, 0], [790, 6, 0.6], [801, 6, 0.1], [805, 6, -0.6]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[758, 0.03], [763, 0.75], [769, 0.75], [772, 0.03]])];
  o.mouth = f < 788 ? "grin" : f < 800 ? "smile" : f < 806 ? "o" : "flat"; o.mk = f < 788 ? 1 : 0.4; hop(o, f, 727, 0.1, 8, 4, 0.14); hop(o, f, 752, 0.07, 8, 3, 0.12); o.happy = Math.max(win(f, 730, 739), win(f, 758, 765)); o.brow = k1(f, [[722, 4], [733, 10], [746, 5], [760, 10], [786, 4], [799, 4], [806, 14]]); o.wide = 0.8 * win(f, 803, 822, 3, 3); o.tilt = k1(f, [[722, 0.02], [734, 0.08], [748, -0.04], [760, -0.07], [772, 0.06], [784, 0], [806, -0.07]]); o.pitch = k1(f, [[757, -0.1], [763, 0.5], [770, 0]]); o.blush = 0.95; return o;
};
const endPal = (f: number): Pose => {
  const o = P0(f >= BEAT.tellCut ? PAL_NEAR : PAL_END, "day"); if (f < BEAT.lastCut) { const T = (x: number) => mv(x, -0.35, [[729, 5, 0], [746, 5, -0.32], [753, 5, 0], [770, 5, -0.3], [778, 5, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[759, 0.03], [764, 0.75], [770, 0.75], [773, 0.03]])]; o.mouth = "grin"; o.mk = 1; hop(o, f, 729, 0.1, 8, 4, 0.14); hop(o, f, 754, 0.07, 7, 3, 0.12); o.happy = Math.max(win(f, 732, 741), win(f, 760, 767)); o.brow = k1(f, [[722, 5], [734, 10], [748, 5], [762, 10]]); o.tilt = -k1(f, [[722, 0.02], [735, 0.08], [748, 0], [761, -0.06], [772, 0.05]]); o.pitch = k1(f, [[758, -0.1], [764, 0.5], [771, 0]]); o.blush = 0.95; return o; }
  // off to the right, a beat, and in again from the LEFT, prouder than ever; he settles with a small hop
  o.mouth = "grin"; o.mk = 1; o.brow = 12; o.blush = 0.95; if (f < 789) { o.p = pathAt("ring", PAL_LAST).p; o.turn = 0.4; o.sq = -0.06; return o; } if (f < 814) { if (!march(o, f, 1.1)) return OFF; o.turn = 0.55; o.lean += 0.05; o.look = [0.9, -0.1]; return o; }
  o.p = pathAt("ring", walkS(WALKS.find((w) => w.id === "return") as Walk, 813.99)).p; o.sq = jolt(f, 814, 0.08); o.turn = 0.3; o.happy = 1; return o;
};
/** THE OWL: deadpan; every pass makes her a little more tired. She never leaves her stump */
const owlAct = (f0: number): Pose => {
  const f = clockOf(f0), id = shotAt(f0).id, o = P0(OWL_P, "owl"); if (id === 3 || (f >= 66 && f < 135) || (f >= 431 && f < 512) || (f >= 581 && f < 722) || (f >= 245 && f < 268)) return OFF;
  const T = (g: number) => (g < 66 ? mv(g, -0.45, [[5, 16, 0.55, 0.02, 0.04]]) : g < 229 ? mv(g, 0.3, [[171, 6, 0.45], [188, 9, 0.1, 0.02, 0.03], [216, 8, 0.35, 0.02, 0.03]]) : g < 268 ? 0 : g < 546 ? mv(g, -0.45, [[522, 12, 0.35, 0.02, 0.04], [536, 6, 0, 0.02, 0.03]]) : g < 581 ? mv(g, 0.4, [[555, 14, -0.3, 0.02, 0.03], [570, 7, 0, 0.02, 0.03]]) : g < 788 ? mv(g, 0.35, [[731, 6, 0], [748, 6, 0.3], [756, 6, 0]]) : mv(g, 0.2, [[789, 8, 0.6, 0.02, 0.03], [801, 5, -0.5, 0.02, 0.03], [811, 5, 0, 0.02, 0.03]])); o.turn = T(f); o.look = [lead(T, f, 1.6), 0.03];
  o.tired = f < 66 ? 0.08 : f < 268 ? 0.22 : f < 546 ? 0.55 : f < 581 ? 0.82 : f < 788 ? 0.3 : 1; const t0 = 0.12 + 0.46 * o.tired; shut(o, t0); o.brow = -4 * o.tired; o.sq = -0.05 * o.tired; o.tilt = k1(f, [[0, 0.04], [30, -0.04], [170, -0.03], [186, 0.05], [206, 0.05], [218, -0.06], [512, -0.03], [534, 0.07], [546, 0.04], [574, 0.14], [722, 0], [788, 0], [812, 0.1]]);
  for (const [p, c, h, e] of [[36, 3, 2, 4], [177, 3, 2, 4], [BEAT.owlBlink + 1, 6, 3, 7], [540, 5, 3, 5], [577, 4, 9, 4], [741, 2, 1, 3], [779, 3, 2, 4], [815, 2, 1, 3]]) shut(o, lidEnv(f, p, c, h, e));
  o.sq += jolt(f, BEAT.pop + 1, 0.07) + jolt(f, 154, 0.05); if (f >= 229 && f < 268) { o.spin = Math.PI * mv(f, 0, [[BEAT.owlSpin0, 9, 1, 0.05, 0.03]]); o.wide = 0.5; } o.wide = Math.max(o.wide, 0.8 * win(f, 140, 158, 2, 6)); return o;
};
const BL: Record<"bean" | "pal", number[]> = { bean: [8, 180, 203, 226, 284, 302, 322, 351, 520, 556, 744, 775, 796], pal: [280, 304, 324, 357, 366, 440, 468, 488, 522, 566, 622, 640, 657, 746, 777] };
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, g = clockOf(f), id = shotAt(f).id; let o: Pose;
  if (who === "owl") o = owlAct(f);
  else if (who === "bean") o = g < 87 ? hookBean(g) : g < 135 ? driftBean(g) : g < 229 ? tadaBean(g) : g < 268 ? OFF : id === 3 ? deepBean(g) : id === 4 ? (g >= 512 && g < 581 ? watchBean(g) : OFF) : endBean(g);
  else o = id < 3 || g < 87 ? OFF : id === 3 || g < 457 ? deepPal(g) : id === 4 ? cloudPal(g) : endPal(g);
  if (!o.on) return o; if (o === OFF) return o;
  if (who !== "owl" && o.happy < 0.1 && o.wide < 0.95 && o.lidL < 0.5) for (const p of BL[who]) { const b = lidEnv(g, p); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += (who === "owl" ? 0.01 : 0.006) * cycSin(f, 0.5, who === "bean" ? 0 : who === "pal" ? 0.4 : 0.7); return o;
};
/** who CAN be in shot id (overlays keep off their faces) */
export const inShot = (id: number): Who[] => (id < 3 ? ["bean", "owl"] : id === 3 ? ["bean", "pal"] : ["bean", "pal", "owl"]);
export const seatAt = (who: Who, id: number): V3 => (who === "owl" ? OWL_P : id === 3 ? (who === "bean" ? BEAN_DEEP : PAL_DEEP) : id === 5 ? (who === "bean" ? BEAN_END : PAL_END) : who === "bean" && id === 4 ? BEAN_WATCH : [0, 0, 0]);

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.82, 0.06];
export const bubbleAt = (t: number) => labelFrom(t * FPS, 729, WF.happened, 783);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, 757, WF.tell, 783, 4), bob: f > 761 && f < 788 ? Math.abs(Math.sin(((f - 761) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const LO_PAL = {
  ink: "#241726", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  puff: "#ffe6c0", puffDk: "#d99a5c", puffMist: "#d8d4ff", puffMistDk: "#9a90d8",
  // the forest: outside the ring fiery, inside golden; teal shadows + moss
  tree: ["#ff4b22", "#ff7a18", "#e6262c", "#ffa01c", "#d61f48"], gold: ["#ffc61e", "#ffb014", "#ffd84a"], trunk: "#8a4a3a", trunkDk: "#3a2a4a",
  moss: "#3f9a5c", mossHi: "#9ed04a", mossDk: "#17605a", litter: "#d8542a", litterDk: "#8a2c3a", goldLeaf: "#ffbe2a", goldLeafDk: "#e88a1c",
  water: "#2fb4e6", waterHi: "#c4f4ff", waterDk: "#1668b8", stone: "#9a94b4", stoneDk: "#5a5478", flower: "#ff2f52", flowerHi: "#ff8a9a", flowerDk: "#b01242",
  leaves: ["#ff5a26", "#ffb01e", "#e8302c", "#ffd23a", "#ff8a1e"], dot: "#ffe98a", dotHot: "#fff6c0",
  // the owl
  owl: "#8a5fae", owlDk: "#5a3a86", owlHi: "#b48ad4", owlBelly: "#ffe8cc", owlEye: "#ffc21e", beak: "#ff9a2a", foot: "#ff9a2a",
  // overlays
  labelInk: "#2a1c3a", bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a framing round an anchor point (feet, world): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  anchor; default the face 1.28); yaw (deg) = the lens bearing: 0 = straight on; for a walker it is relative to his heading (+ = the lens on HIS left... the ring's inside is at -90);
 *  cy = the lens height above the anchor (default level); dx (m) = the lens slides screen-right */
export type FR = { w: number; fy: number; fov: number; yaw: number; cy?: number; hy?: number; roll?: number; dx?: number };
export type Anchor = "bean" | "pal" | "owl" | V3;
export type Seg = { a: number; b: number; at: Anchor; rel?: boolean; K: [number, FR][]; ease?: "in" | "push" | "land" };
const G = (w: number, fy: number, fov: number, yaw: number, o: Partial<FR> = {}): FR => ({ w, fy, fov, yaw, ...o });
const O: V3 = [0, 0, -0.4];
export const SEGS: Seg[] = [
  // ---- 1 THE HOOK (-9 .. 87): the push-in is under way on frame 0 (the run-up 817-826 is the same move)
  { a: -9, b: 31, at: "bean", rel: true, ease: "push", K: [[-9, G(1.5, 0.645, 36, -14, { cy: 0.95, dx: 0.35 })], [31, G(1.32, 0.63, 36, 0, { cy: 0.85, dx: 0.2 })]] },
  { a: 31, b: 87, at: "bean", rel: true, K: [[31, G(1.13, 0.62, 44, 38, { cy: 0.75, roll: 0.03 })], [60, G(1.08, 0.62, 44, 14, { cy: 0.9, roll: -0.01 })], [67, G(1.1, 0.61, 44, 9, { cy: 1.2 })], [76, G(1.02, 0.56, 44, 4, { cy: 1.4 })], [87, G(0.98, 0.55, 44, 0, { cy: 1.42 })]] },
  // ---- 2 DRIFT: the lens hangs lower / higher and tips over with him, more each time
  { a: 87, b: 112, at: "bean", rel: true, ease: "push", K: [[87, G(1.42, 0.7, 46, 80, { cy: 1.6, roll: 0 })], [92, G(1.42, 0.7, 46, 74, { cy: 1.7, roll: 0.02 })], [101, G(1.36, 0.7, 46, 54, { cy: 2.0, roll: 0.15 })], [112, G(1.34, 0.69, 46, 44, { cy: 2.1, roll: 0.12 })]] },
  { a: 112, b: 135, at: "bean", rel: true, ease: "push", K: [[112, G(1.42, 0.5, 52, 4, { cy: 3.0, roll: -0.04, dx: 0.05 })], [121, G(1.4, 0.5, 52, 26, { cy: 3.1, roll: -0.21, dx: 0.17 })], [135, G(1.36, 0.5, 52, 44, { cy: 3.2, roll: -0.18, dx: 0.1 })]] },
  // the owl is OUT of the frame until the lens slides over, ON "started!" 170
  { a: 135, b: 196, at: [0.38, 0, 0], K: [[135, G(1.34, 0.52, 40, -30, { cy: 1.15, dx: 0.1 })], [153, G(1.3, 0.455, 40, -28, { cy: 1.15, dx: 0.1 })], [162, G(1.3, 0.455, 40, -27, { cy: 1.15, dx: 0.1 })], [169, G(1.5, 0.5, 40, 1, { cy: 1.35, dx: -0.44 })], [196, G(1.44, 0.5, 40, -1, { cy: 1.35, dx: -0.46 })]] },
  // SILENCE: she blinks, very slowly | he sees his own bent trail behind him
  { a: 196, b: 208, at: "owl", ease: "push", K: [[196, G(0.98, 0.47, 38, -20, { hy: 0.53, cy: 0.62 })], [208, G(0.9, 0.47, 38, -18, { hy: 0.53, cy: 0.64 })]] },
  { a: 208, b: 229, at: [0.3, 0, 0], ease: "push", K: [[208, G(1.6, 0.6, 50, 84, { cy: 2.9, dx: 0.36 })], [229, G(1.5, 0.59, 50, 88, { cy: 2.8, dx: 0.34 })]] },
  { a: 229, b: 238, at: "owl", K: [[229, G(1.0, 0.56, 42, 10, { hy: 0.53, cy: 0.75 })], [238, G(0.94, 0.58, 42, 6, { hy: 0.53, cy: 0.8 })]] },   // (then camFly)
  // ---- 3 THE SUN
  { a: 268, b: 308, at: DEEP, K: [[268, G(1.5, 0.68, 46, -22, { cy: 1.2, dx: -0.045 })], [308, G(1.44, 0.7, 46, -14, { cy: 1.2, dx: 0.01 })]] },
  { a: 308, b: 327, at: DEEP, K: [[308, G(1.5, 0.725, 50, 24, { cy: 1.95, roll: 0.02, dx: 0.01 })], [327, G(1.44, 0.71, 50, 30, { cy: 2.0, dx: 0.02 })]] },
  // THE SCALE SHOCK: the lens drops back + down: two dots under giants
  { a: 327, b: 362, at: DEEP, K: [[327, G(1.7, 0.72, 64, 6, { cy: 0.8 })], [339, G(3.0, 0.8, 74, 0, { cy: 0.55 })], [362, G(3.25, 0.8, 74, -4, { cy: 0.55 })]] },
  { a: 362, b: 381, at: [DEEP[0] - 0.2, DEEP[1], DEEP[2]], K: [[362, G(1.32, 0.7, 52, -8, { cy: 1.2, dx: 0.2 })], [381, G(1.24, 0.7, 52, -11, { cy: 1.2, dx: 0.18 })]] },
  { a: 381, b: 407, at: "pal", K: [[381, G(1.5, 0.71, 52, 8, { cy: 1.25, dx: 0.1 })], [407, G(1.46, 0.71, 52, 2, { cy: 1.25, dx: 0.2 })]] },
  { a: 407, b: 431, at: "pal", rel: true, ease: "push", K: [[407, G(1.22, 0.62, 40, -34, { cy: 0.8 })], [431, G(1.08, 0.61, 40, -24, { cy: 0.85 })]] },
  // ---- 4 THE CLOUDS
  { a: 431, b: 457, at: "pal", K: [[431, G(1.5, 0.75, 62, -15, { cy: 0.8, dx: -0.17 })], [457, G(1.46, 0.75, 62, -12, { cy: 0.78, dx: -0.17 })]] },
  { a: 457, b: 475, at: "pal", rel: true, ease: "push", K: [[457, G(1.28, 0.65, 42, 20, { cy: 1.0 })], [475, G(1.16, 0.64, 42, 10, { cy: 1.0 })]] },
  // THE CROSSING, from low over the glowing dots
  { a: 475, b: 512, at: pathAt("cross", 0).p, ease: "push", K: [[475, G(1.2, 0.36, 50, 44, { cy: 0.85, dx: 0.07 })], [512, G(1.6, 0.35, 50, 36, { cy: 0.8, dx: -0.02 })]] },
  { a: 512, b: 546, at: O, ease: "push", K: [[512, G(2.22, 0.5, 46, 5, { cy: 1.6, dx: 0.09 })], [524, G(2.19, 0.5, 46, 7, { cy: 1.6, dx: 0.1 })], [537, G(1.95, 0.5, 46, 22, { cy: 1.6, dx: 0.42 })], [546, G(1.92, 0.5, 46, 23, { cy: 1.6, dx: 0.42 })]] },
  { a: 546, b: 581, at: [-0.045, 0, -0.256], ease: "push", K: [[546, G(1.74, 0.52, 50, 95, { cy: 1.8 })], [581, G(1.66, 0.52, 50, 95, { cy: 1.7 })]] },
  { a: 581, b: 613, at: "pal", rel: true, ease: "push", K: [[581, G(1.06, 0.58, 36, 14, { cy: 1.15 })], [613, G(0.88, 0.54, 36, 4, { cy: 1.2 })]] },
  { a: 613, b: 647, at: "pal", rel: true, K: [[613, G(1.56, 0.77, 66, -18, { cy: 0.5 })], [647, G(1.44, 0.79, 66, -20, { cy: 0.45 })]] },
  { a: 647, b: 664, at: "pal", ease: "push", K: [[647, G(1.36, 0.7, 52, 150, { cy: 1.6 })], [664, G(1.38, 0.74, 52, 104, { cy: 1.9 })]] },   // (then THE RISE)
  // ---- 5 THE END
  { a: 722, b: 757, at: O, K: [[722, G(2.16, 0.545, 48, 5, { cy: 1.75, dx: 0.33 })], [757, G(2.12, 0.545, 48, 1, { cy: 1.75, dx: 0.33 })]] },
  // a real close-up of the two (the owl is out of the picture), TELL ME below the chests
  { a: 757, b: 788, at: [0.645, 0, 0.2], K: [[757, G(1.42, 0.57, 40, -20, { cy: 1.25 })], [788, G(1.36, 0.57, 40, -21, { cy: 1.25 })]] },
  { a: 788, b: 817, at: O, K: [[788, G(2.1, 0.5, 42, 2, { cy: 1.15, dx: 0.4 })], [795, G(2.08, 0.5, 42, 1, { cy: 1.15, dx: 0.39 })], [804, G(2.09, 0.5, 42, -1, { cy: 1.15, dx: -0.43 })], [809, G(2.08, 0.5, 42, -1.4, { cy: 1.15, dx: -0.42 })], [817, G(2.04, 0.5, 42, -2, { cy: 1.15, dx: -0.36 })]] },
];
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** a framing -> the lens */
const frame = (p: V3, q: FR, yaw0: number): Cam => {
  const h = q.w / 0.5625, T = Math.tan((q.fov * Math.PI) / 360), d = h / (2 * T), a = (q.yaw + yaw0) * RAD, hy = q.hy ?? HEAD_Y, cy = q.cy ?? hy - h * (0.5 - q.fy), phi = Math.atan((hy - cy) / d), pt = phi - Math.atan((0.5 - q.fy) * 2 * T), x = q.dx ?? 0;
  const C: V3 = [p[0] + Math.sin(a) * d + Math.cos(a) * x, p[1] + cy, p[2] + Math.cos(a) * d - Math.sin(a) * x]; return { pos: C, look: [C[0] - Math.sin(a) * Math.cos(pt) * d, C[1] + Math.sin(pt) * d, C[2] - Math.cos(a) * Math.cos(pt) * d], fov: q.fov, roll: q.roll ?? 0 };
};
/** TRAVEL, LAND: a move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const anchorAt = (s: Seg, f: number): { p: V3; yaw: number } => {
  if (typeof s.at !== "string") return { p: s.at, yaw: 0 }; if (s.at === "owl") return { p: OWL_P, yaw: 0 };
  // the lens follows the EVEN pace of the walk (the surge of each step stays visible on him)
  const w = walkOf(s.at, Math.max(s.a, Math.min(s.b - 1e-3, f))) ?? WALKS[0], g = Math.min(w.b, clockOf(f)), q = pathAt(w.path, w.s0 + w.v * (g - w.a)); return { p: q.p, yaw: s.rel ? q.yaw : 0 };
};
const segCam = (s: Seg, f: number): Cam => {
  const K = s.K, A = anchorAt(s, f); let i = 0; while (i < K.length - 2 && f >= K[i + 1][0]) i++; const [f0, a] = K[i], [f1, b] = K[i + 1], n = f1 - f0, u = clamp01((f - f0) / n), g = s.ease === "in" ? smooth(u) : s.ease === "push" ? (K.length > 2 ? smooth(u) : 0.45 * smooth(u) + 0.55 * u) : K.length > 2 ? smooth(u) : land(u, n), m = (k: keyof FR, d: number) => (a[k] ?? d) + ((b[k] ?? d) - (a[k] ?? d)) * g;
  return frame(A.p, { w: Math.exp(Math.log(a.w) + (Math.log(b.w) - Math.log(a.w)) * g), fy: m("fy", 0.5), fov: m("fov", 40), yaw: m("yaw", 0), cy: m("cy", HEAD_Y), hy: m("hy", HEAD_Y), roll: m("roll", 0), dx: m("dx", 0) }, A.yaw);
};
export const segAt = (f0: number): Seg => { const f = clockOf(f0); let r = SEGS[0]; for (const s of SEGS) if (f >= s.a) r = s; return r; };
/** THE TURN (238-268): over the owl's turned head, up over the glade, into the wide view of an endless forest. One smooth curve for the lens [u, x, y, z], one for what it looks at */
const RIDE: number[][] = [[0.3, -0.3, 2.7, 0.4], [0.62, 0.2, 8.0, -7], [1, 0.8, 13.5, -16]], AIMS: number[][] = [[0.3, -0.35, 2.1, -8], [0.62, -0.2, 5.6, -28], [1, 0, 8.2, -60]];
const spline = (K: number[][], u: number): number[] => {
  let i = 0; while (i < K.length - 2 && u >= K[i + 1][0]) i++; const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], h = c[0] - b[0], x = clamp01((u - b[0]) / h), end0 = i === 0, end1 = i + 2 > K.length - 1;
  return b.slice(1).map((_, k) => { const j = k + 1, m0 = end0 ? 0 : ((c[j] - a[j]) / (c[0] - a[0])) * h, m1 = end1 ? 0 : ((d[j] - b[j]) / (d[0] - b[0])) * h, x2 = x * x, x3 = x2 * x; return (2 * x3 - 3 * x2 + 1) * b[j] + (x3 - 2 * x2 + x) * m0 + (3 * x2 - 2 * x3) * c[j] + (x3 - x2) * m1; });
};
/** THE REVEAL: one continuous rise 664-701 from PAL to high above the ring: bearing, pitch, distance and fov all glide on ONE smootherstep (the whole circle is in the picture from ~695); the
 *  look point slides from him to the centre in step with the DISTANCE, so he stays in the picture all the way; it lands softly and stands still */
export const RISE: [number, number] = [664, 701], TOP = { look: [0, 1.6, -13.2] as V3, yaw: 0, pitch: 83, dist: 78, fov: 40 };
const riseG = (f: number) => { const x = clamp01((f - RISE[0]) / (RISE[1] - RISE[0])); return x * x * x * (x * (6 * x - 15) + 10); };
/** seen from high above a standing card would be a sliver: 0 = it stands .. 1 = it lies back and faces the lens (pt = how steeply the lens looks down, rad) */
export const layK = (f: number, pt: number) => (f >= RISE[0] && f < BEAT.cutEnd ? smooth((pt - 0.22) / 0.4) : 0);
/** the flower bed of the mouth is closed while the lens climbs, and blooms from the middle outwards once the face lies level: 0..1 along the arc (u = |place on the arc| 0..1) */
export const bedAt = (f: number, u: number) => (f < 647 || f >= BEAT.cutEnd ? 1 : smooth((f - 692.5 - 6 * u) / 3));
/** seen from high above he gets smaller and is gone before the lens stands steep (675-682) */
export const palK = (f: number) => (f < 675 || f >= BEAT.cutEnd ? 1 : 1 - smooth((f - 675) / 7));
const camAir = (f: number): Cam | null => {
  if (f >= BEAT.lift && f < 268) { const A = segCam(segAt(BEAT.lift - 1), BEAT.lift), u = 1 - Math.pow(1 - (f - BEAT.lift) / (268 - BEAT.lift), 1.7); return { pos: spline([[0, ...A.pos], ...RIDE], smooth(u * 0.5) * 0.4 + u * 0.8) as V3, look: spline([[0, ...A.look], ...AIMS], smooth(u * 0.5) * 0.4 + u * 0.8) as V3, fov: A.fov + 16 * smooth(u), roll: 0 }; }
  if (f >= RISE[0] && f < BEAT.cutEnd) {
    const A = segCam(segAt(RISE[0] - 1), RISE[0]), d = sub(A.pos, A.look), L0 = len(d), y0 = Math.atan2(d[0], d[2]) / RAD, p0 = Math.asin(d[1] / L0) / RAD, g = riseG(f);
    const e = (a: number, b: number, k = 1) => a + (b - a) * Math.pow(g, k), yaw = e(y0, TOP.yaw, 0.62) * RAD, pt = e(p0, TOP.pitch, 0.8) * RAD, D = Math.exp(e(Math.log(L0), Math.log(TOP.dist))), l = mix3(A.look, TOP.look, Math.pow(clamp01((D - L0) / (TOP.dist - L0)), 0.8)); return { pos: [l[0] + Math.sin(yaw) * Math.cos(pt) * D, l[1] + Math.sin(pt) * D, l[2] + Math.cos(yaw) * Math.cos(pt) * D], look: l, fov: e(A.fov, TOP.fov), roll: 0 };
  }
  return null;
};
/** is the lens up in the air (the fog opens, the far forest is drawn)? 0..1 */
export const airAt = (f: number) => (f >= BEAT.lift && f < 268 ? smooth((f - BEAT.lift) / 14) : f >= RISE[0] && f < BEAT.cutEnd ? smooth((f - RISE[0] - 6) / 20) : 0);
/** CAMERA BUMPS: a hair per step, a real one per burst / landing, a soft one as the smiley lights up */
const KICKS = [...STEPS.map((s) => ({ f: s.f >= BEAT.loopCut ? s.f - TOTAL : s.f, a: 0.0022 * (s.kick / 0.5), seg: s.walk })).filter((s) => s.seg !== "around" && s.seg !== "exit" && s.seg !== "return"), ...PILES.map((p) => ({ f: p.burst, a: 0.013 * p.kick, seg: "" })), { f: BEAT.popLand, a: 0.013, seg: "" }, { f: BEAT.circle, a: 0.006, seg: "" }];
/** MARCH SHOTS breathe: a tiny handheld sway, one swing per two steps, one dip per step (always on the beat grid: it runs through THE LOOP) */
const handheld = (c: Cam, s: Seg, f: number): Cam => {
  if (typeof s.at !== "string" || s.at === "owl" || airAt(f) > 0) return c; const w = walkOf(s.at, f); if (!w) return c; const P = BEAT_P / (w.rate > 1 ? 1 : w.rate), g = clockOf(f), k = 1 - smooth((g - 58) / 8) * (g < 87 ? 1 : 0), x = (Math.PI * g) / P, d = len(sub(c.look, c.pos)), sx = 0.0035 * k * d * Math.sin(x), sy = 0.0028 * k * d * Math.cos(2 * x), a = Math.atan2(c.pos[0] - c.look[0], c.pos[2] - c.look[2]);
  const m = (p: V3): V3 => [p[0] + sx * Math.cos(a), p[1] + sy, p[2] - sx * Math.sin(a)]; return { ...c, pos: m(c.pos), look: m(c.look), roll: c.roll + 0.0055 * k * Math.sin(x) };
};
export const camAt = (_id: number, f: number): Cam => {
  const s = segAt(f), c0 = camAir(f) ?? segCam(s, clockOf(f)), c = handheld(c0, s, f), dist = len(sub(c.look, c.pos)), g = clockOf(f); let y = 0; for (const k of KICKS) { const d = g - k.f; if (d >= 0 && d < 10 && k.f >= s.a - 1) y -= k.a * Math.exp(-d / 2.4) * Math.cos(d * 1.25); }
  return y ? { ...c, look: [c.look[0], c.look[1] - y * dist, c.look[2]], pos: [c.pos[0], c.pos[1] - y * dist * 0.35, c.pos[2]] } : c;
};
/** the focus point (world) + the lens blur per shot: the hero is always the sharp thing */
export const dofAt = (f0: number): { cInf: number; focus: V3; grade?: number } => {
  const f = clockOf(f0); if (airAt(f) > 0 || (f >= BEAT.lift && f < 268)) return { cInf: 0, focus: [0, 0, -13] };
  const w: Who = f >= 229 && f < 268 ? "owl" : f >= 362 && f < 722 && !(f >= 546 && f < 581) ? "pal" : "bean", o = poseAt(w, f0 / FPS), c = camAt(0, f0), y = w === "owl" ? OWL_FACE : HEAD_Y, focus: V3 = o.on ? at(o.p, 0, y, 0) : c.look;
  return { cInf: f < 87 ? 0.011 : (f >= 581 && f < 613) || (f >= 229 && f < 238) ? 0.014 : (f >= 327 && f < 381) || (f >= 431 && f < 457) || (f >= 613 && f < 647) ? 0.002 : 0.006, focus };
};
