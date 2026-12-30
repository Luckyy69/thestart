// "You are NOT sitting still!" (RideShort). Bean Stories short, timed to words.ts. TOTAL 630 frames (21.0 s); the mix is exactly MIX_SAMPLES = 1008000 samples at 48 kHz.
//
// THE PICTURE IDEA: THE LAZIEST SPEEDWAY IN THE UNIVERSE. BEAN thinks he spends a quiet evening behind the back of his sofa. The wall of the living room drops away like a flat of scenery: behind it a cosmic speedway; Earth is a racing car with a house on
//   its helmet; landscapes slam past; his hair flies off like a rug (only in his mind); air, ocean and sofa fly along, all in goggles; finish line, 388 MILES. RUNNING JOKE: the COW has worn racing goggles from the first frame. SECOND RUNNER: the SPEED CAMERA, a flat traffic board under a square buoy.
// ONE TABLE: SHOTS / CUTS / BEAT, sofaAt, cowAt, camBoardAt, earthAt, planetsAt, palsAt, rugsAt, EVENTS, poseAt (BEAN), CAMS. Picture and sound both read it: `node out/ride/cues.mjs [out.json]`.
// PLACES (metres along x): see PL. The top edge of the sofa back is always at .735 of the height where BEAN stands (the words stand on the sofa back).
// SAFETY + gates: projects/ride-short/RIDE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 630;
export const MIX_SAMPLES = 1008000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["NOT", false]], 118], [[["SITTING STILL", true]], 100]];
export const HOOK_OUT = 74, HOOK_TOP = 0.112, HOOK_X = 0.5, HOOK_BACK = 623;
export const HOOK_PULSE = [18];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 630 frames = 60 beats of 10.5 frames; beat k starts at sample k * 16800 */
export const BEATS = 60, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  leanA: WF.not, leanB: WF.still, wallShake: 40, wallDrop: 47, wallLands: 57, swerve: [66, 78] as const,
  board: 87, boardIn: 93, tick: WF.miles, eyes3: WF.hour,
  zoom0: 128, zoom1: 147, pass1: 162, pass2: 174,
  slide0: 182, crash: WF.on, plank: [215, 218, 222] as const,
  lands: [230, 246, 263, 280] as const,
  lift: WF.hair, rip: WF.flying2, brows: 338, cowRip: WF.off, snap: 353, calm: 356,
  air: WF.air, ocean: WF.ocean, sofaWakes: WF.sofa, sofaLooks: 431, row: WF.with, nod: 456,
  flip: WF.not3, flipped: 481, puffUp: 484,
  count0: 502, count1: 534, clunk: WF.miles3, line: 551, cheer: 549,
  laurel0: 566, laurel: 571, hop16: 574, camIn: 588, flash: 600, photo: 602, jaw: 606, photoOut: 615, wall0: 613, wall1: 624, laurelOff: 612, bubble: 602, bubbleOff: 624, endF: TOTAL,
} as const;

export type Look = "room" | "space" | "petrol" | "rose";
export type Place = "home" | "drive2" | "orbit" | "bend" | "garden" | "lands" | "drive3" | "air" | "sea" | "sofa" | "row" | "room2" | "drive4" | "finish" | "drive5";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 46, "room", "home"),          // THE HOOK: a cosy evening; the whole room leans into a bend
  S(2, 46, 87, "space", "home"),        // you are flying at sixty-seven: the wall drops, the speedway
  S(3, 87, 127, "rose", "drive2"),      // thousand MILES an hour!: the speed camera
  S(4, 127, 156, "space", "orbit"),     // because Earth is racing: sofa -> house -> Earth, number 3
  S(5, 156, 182, "rose", "bend"),       // around the SUN: it overtakes two planets
  S(6, 182, 230, "petrol", "garden"),   // and you are just hanging ON!: the sofa slides over the hilltop to the fence
  S(7, 230, 296, "room", "lands"),      // eighteen miles every SECOND!: city, desert, snow, sea
  S(8, 296, 361, "petrol", "drive3"),   // why is your hair not flying OFF?
  S(9, 361, 389, "room", "air"),        // because the AIR
  S(10, 389, 412, "petrol", "sea"),     // the OCEAN
  S(11, 412, 442, "rose", "sofa"),      // even your SOFA
  S(12, 442, 466, "room", "row"),       // are flying WITH you!
  S(13, 466, 501, "room", "room2"),     // so you are not LAZY
  S(14, 501, 538, "petrol", "drive4"),  // you just travelled almost four hundred: the board counts
  S(15, 538, 565, "space", "finish"),   // MILES during: the finish line
  S(16, 565, TOTAL, "rose", "home"),    // this VIDEO!: the laurel; THE LAST LAUGH: the speeding photo; the wall slides up = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT (allowed .74 - .81): the plain back of the sofa stands there (or the calm lane of the track, the cloud deck) */
export const CAP = 0.784;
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
/** the height of the top edge of the sofa back (m) */
export const TY = 0.583;
const PN: Place[] = ["home", "drive2", "orbit", "bend", "garden", "lands", "drive3", "air", "sea", "sofa", "row", "room2", "drive4", "finish", "drive5"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 400, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
const T = k1;
/** the film's own clock over the loop: the last frames lead into the first */
const loopG = (f: number) => (f > 560 ? f - TOTAL : f);
const sn = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);

// ================================================================ THE LIVING ROOM ================================================================
/** how far the whole room leans in the bend (-1 .. 1; + = to screen-right) */
export const bendAt = (f: number): number => { const g = loopG(f); return shotAt(f).id === 1 ? T(g, [[-1, 0], [BEAT.leanA - 5, 0], [BEAT.leanA - 2, -0.18], [BEAT.leanA + 4, 1.08], [BEAT.leanA + 8, 0.95], [BEAT.leanB - 2, 1], [BEAT.leanB + 5, -0.62], [BEAT.leanB + 9, -0.5], [44, 0]]) : 0; };
/** the back wall: 0 = up, 1 = flat on its back behind the sofa; null = there is no speedway behind it */
export const wallAt = (f: number): number => { const id = shotAt(f).id; if (id === 1) return 0; if (id === 2) { const u = clamp01((f - BEAT.wallDrop) / (BEAT.wallLands - BEAT.wallDrop)); return u < 1 ? u * u * 1.0 : 1; } if (id === 16) return f < BEAT.wall0 ? 1 : 1 - T(f, [[BEAT.wall0, 0], [BEAT.wall1 - 2, 1.0], [BEAT.wall1, 0.985], [BEAT.wall1 + 2, 1]]); return 0; };
/** the little shiver of the wall before it goes */
export const wallJit = (f: number): number => (shotAt(f).id === 1 ? 0.012 * stepOf(f, BEAT.wallShake, 45) * Math.sin(f * 2.4) : 0);
/** the plaque in the room: 0 LAZY .. 1 FAST (it turns over) */
export const plaqueAt = (f: number): number => (f < BEAT.flip ? 0 : f >= BEAT.flipped + 6 ? 1 : T(f, [[BEAT.flip, 0], [BEAT.flipped, 1.0], [BEAT.flipped + 2, 0.94], [BEAT.flipped + 5, 1]]));

// ================================================================ THE SPEEDWAY ================================================================
/** metres the track has run backwards under the sofa */
export const SPEED = 0.85;
export const runAt = (f: number): number => SPEED * f;
/** how the track swings (-1 .. 1) */
export const swingAt = (f: number): number => { const id = shotAt(f).id; return id === 2 ? T(f, [[46, 0.5], [60, 0.7], [84, 0.1]]) : id === 3 ? T(f, [[87, -0.9], [127, -0.4]]) : id === 8 ? T(f, [[296, -0.2], [330, 0.9], [361, 0.4]]) : id === 14 ? T(f, [[501, 0.3], [520, -0.7], [538, -0.2]]) : id === 16 ? T(f, [[565, 0.6], [630, 0.3]]) : id === 5 ? T(f, [[156, 0.5], [170, 0.9], [182, 0.7]]) : id === 4 ? 0.4 : 0.15; };

// ================================================================ THE SOFA ================================================================
/** p = the point on the floor under its middle; k = size; roll; face 0..1 = its goggles are on (SOFA); laurel 0..1.. = the garland lies on it (y = how high above) */
export type Sofa = { p: V3; k: number; roll: number; sq: number; face: number; look: [number, number]; lid: number; brow: number; happy: number };
const SO = (p: V3, o: Partial<Sofa> = {}): Sofa => ({ p, k: 1, roll: 0, sq: 0, face: 0, look: [0, 0], lid: 0.3, brow: 0, happy: 0, ...o });
/** the sofa's own sway: it floats a little over the track */
const ride = (f: number) => 0.007 * sn(f, 0.55) + 0.004 * sn(f, 1.3);
export const TINY = 0.1;
export const sofaAt = (f: number): Sofa => {
  const id = shotAt(f).id, s = shotAt(f), pl = s.place;
  if (id === 1 || id === 13) return SO(at0(pl, 0, 0));
  if (id === 4) { const e = earthAt(f)!; return SO(at(e.p, 0.36, LAWN * e.s, 0.02), { k: TINY }); }
  if (id === 6) { const t = f - BEAT.crash; return SO(at0(pl, slideX(f), 0), { roll: t < 0 ? 0.012 * sn(f, 1.5) + 0.02 : ring(f, BEAT.crash, -0.045, 4, 0.8) }); }
  if (id === 7) return SO(at0(pl, 0, 0.5 * ride(f)));
  if (id === 11) { const w = stepOf(f, BEAT.sofaWakes - 1, BEAT.sofaWakes + 3), l = BEAT.sofaLooks; return SO(at0(pl, 0, 0.02 * sn(f, 0.24)), { face: f >= BEAT.sofaWakes - 6 ? T(f, [[BEAT.sofaWakes - 6, 0], [BEAT.sofaWakes - 1, 1.08], [BEAT.sofaWakes + 1, 1]]) : 0, lid: Math.max(1 - 0.72 * w, lidEnv(f, 428, 1, 1, 1)), look: [T(f, [[422, 0], [l - 4, 0], [l - 1, -0.5], [l + 3, -0.5], [l + 6, 0.5]]), T(f, [[422, 0], [l - 4, 0], [l - 1, -0.9], [l + 8, -0.9]])], brow: T(f, [[420, 0], [424, 1], [430, 0.4]]) }); }
  if (id === 12) return SO(at0(pl, 0, rowBob(f, 0)), { face: 1, lid: Math.max(0.42, lidEnv(f, 459, 1, 1, 1)), look: [0, f > BEAT.nod ? 0 : 0], happy: 0 });
  if (id === 16 && f >= BEAT.wall0) return SO(at0(pl, 0, ride(f) * (1 - stepOf(f, BEAT.wall0, BEAT.wall1))));
  return SO(at0(pl, 0, ride(f)), { sq: id === 16 ? ring(f, BEAT.laurel, -0.02, 3, 0.9) : 0 });
};
/** the four fliers of the last formation picture bob in unison, a hair apart */
export const rowBob = (f: number, i: number) => 0.035 * sn(f, 0.3, -0.22 * i);
/** the slide across the hilltop: the sofa itself hardly moves in the picture, the hill runs by; at the fence it bumps */
export const slideX = (f: number): number => (f < BEAT.crash ? 0.03 * sn(f, 0.7) : ring(f, BEAT.crash, 0.05, 4, 0.8));
/** metres the hilltop has run by (0 = the fence stands at the sofa's arm) */
export const hillAt = (f: number): number => (f >= BEAT.crash ? 0 : -0.17 * (BEAT.crash - f) * (1 + 0.012 * (BEAT.crash - f)));
/** the garland: [x, y above its rest, roll] or null */
export const laurelAt = (f: number): [number, number, number] | null => { if (shotAt(f).id !== 16 || f < BEAT.laurel0) return null; if (f < BEAT.laurel) { const u = (f - BEAT.laurel0) / (BEAT.laurel - BEAT.laurel0); return [0, 1.75 * (1 - u * u), 0.12 * (1 - u)]; } if (f < BEAT.laurelOff) return [0, ring(f, BEAT.laurel, 0.02, 3, 0.9), ring(f, BEAT.laurel, 0.03, 4, 0.8)]; const g = f - BEAT.laurelOff; if (g > 14) return null; return [0, -0.012 * g * g, 0.03 * g]; };
/** the boards of the fence: how far board i has tipped over (0..1) */
export const plankAt = (f: number, i: number): number => (i < 1 ? 0 : f < BEAT.plank[i - 1] ? 0 : T(f, [[BEAT.plank[i - 1], 0], [BEAT.plank[i - 1] + 5, 1]]));

// ================================================================ THE COW ================================================================
/** p = the middle of her at the height of the sofa edge, s = size; fringe 1 = on her head */
export type Cow = { p: V3; s: number; sq: number; hop: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: "flat" | "smug" | "purse"; ear: number; fringe: number; blow: number; wind: number; fl: number };
export const COW_X = 0.355, COW_S = 0.88, BEAN_X = -0.33;
const CO = (p: V3, o: Partial<Cow> = {}): Cow => ({ p, s: COW_S, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0.42, brow: 0, mouth: "flat", ear: 0, fringe: 1, blow: 0, wind: 1, fl: 0, ...o });
export const cowAt = (f: number): Cow | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, br = 0.007 * sn(f, 0.21), P = (x = 0, y = 0): V3 => at0(pl, COW_X + x, TY + y, 0.02), so = sofaAt(f);
  const o = CO(P(0, so.p[1])); o.sq = br;
  if (id === 1) { const b = bendAt(f), g = loopG(f); o.roll = -0.2 * b; o.p = P(0.05 * b); o.look = [T(g, [[0, 0], [33, 0], [36, -0.8], [42, -0.8]]), 0]; o.lid = Math.max(0.42, lidEnv(g, 7, 1, 1, 1.5)); o.ear = -0.6 * b; return o; }
  if (id === 2) { const k = stepOf(f, 50, 58); o.blow = k; o.fl = f * 0.9; o.look = [T(f, [[46, -0.8], [54, -0.8], [57, 0], [74, 0], [78, -0.7]]), 0]; o.ear = 0.8 * k + 0.2 * sn(f, 0.9) * k; o.lid = Math.max(0.42, lidEnv(f, 66, 1, 1, 1.5)); o.roll = 0.03 * k * sn(f, 0.35) - ring(f, BEAT.wallLands, 0.03, 4, 0.8); o.sq += ring(f, BEAT.wallLands, -0.03, 3, 0.9); return o; }
  if (id === 3) { o.blow = 1; o.fl = f * 0.9; o.look = [T(f, [[87, 0], [96, 0], [99, -0.3], [112, -0.3], [115, 0]]), T(f, [[87, 0], [96, 0], [99, -0.9], [112, -0.9], [115, 0]])]; o.ear = 0.8 + 0.2 * sn(f, 0.9); o.mouth = f > 113 ? "smug" : "flat"; o.lid = Math.max(0.42, lidEnv(f, 104, 1, 1, 1.5)); o.roll = 0.03 * sn(f, 0.3); return o; }
  if (id === 4) { o.s = TINY * COW_S; o.p = at(so.p, COW_X * TINY, TY * TINY, -0.002); o.blow = 1; o.wind = -1; o.fl = f * 0.9; o.ear = 0.8; return o; }
  if (id === 6) { const t = f - BEAT.crash; o.p = P(so.p[0] - PL.garden[0]); o.wind = -1; o.blow = f < BEAT.crash ? 1 : Math.max(0, 1 - t / 5); o.fl = f * 0.9; o.roll = f < BEAT.crash ? T(f, [[182, -0.08], [188, -0.2], [211, -0.22]]) + 0.02 * sn(f, 1.4) : -0.22 + 0.22 * stepOf(f, BEAT.crash, BEAT.crash + 3) + ring(f, BEAT.crash + 2, 0.16, 4, 0.7); o.ear = f < BEAT.crash ? -0.9 : ring(f, BEAT.crash, 1.2, 5, 0.7); o.look = [f > 218 ? T(f, [[218, 0], [220, 0.8], [226, 0.8], [228, 0]]) : 0, 0]; o.sq += ring(f, BEAT.crash, -0.05, 3, 0.9); o.lid = Math.max(0.42, lidEnv(f, 200, 1, 1, 1.5)); return o; }
  if (id === 7) { let k = 0; BEAT.lands.forEach((q) => (k += ring(f, q, 0.05, 4, 0.7))); o.roll = -k; o.blow = 0.55; o.fl = f * 0.8; o.ear = 0.5 + 6 * k; o.look = [T(f, [[230, 0], [267, 0], [270, -0.8], [276, -0.8], [279, 0]]), 0]; o.lid = Math.max(0.42, lidEnv(f, 240, 1, 1, 1.5), lidEnv(f, 287, 1, 1, 1.5)); return o; }
  if (id === 8) { const off = f >= BEAT.cowRip && f < BEAT.snap + 1; o.fringe = off ? 0 : 1; o.blow = f >= BEAT.snap ? 0 : T(f, [[296, 0.1], [322, 0.4], [343, 1.2]]); o.fl = f * 1.1; o.look = f < BEAT.rip ? [0, 0] : f < BEAT.cowRip ? [T(f, [[333, 0], [336, -0.7]]), -0.8] : [T(f, [[345, 0.4], [350, -0.8], [357, -0.8], [359, 0]]), T(f, [[345, -0.9], [349, 0]])]; o.brow = off ? 1 : 0; o.lid = off && f < 350 ? 0.12 : Math.max(0.42, lidEnv(f, 310, 1, 1, 1.5), lidEnv(f, 357.5, 1, 1, 1.5)); o.ear = 0.6 * o.blow; o.roll = 0.03 * sn(f, 0.5) * o.blow; o.sq += ring(f, BEAT.snap, -0.05, 2.5, 0.9); return o; }
  if (id === 5 || id === 9 || id === 10 || id === 15) return null;
  if (id === 11) { o.look = [T(f, [[412, 0], [424, 0], [427, -0.6]]), T(f, [[412, 0], [424, 0], [427, 0.9]])]; o.blow = 0.35; o.fl = f * 0.6; o.lid = Math.max(0.42, lidEnv(f, 418, 1, 1, 1.5)); o.roll = 0.02 * sn(f, 0.24); o.p = P(0, so.p[1] - 0.0); return o; }
  if (id === 12) { o.p = P(0, so.p[1]); o.blow = 0.3; o.fl = f * 0.6; o.lid = Math.max(0.42, lidEnv(f, 459, 1, 1, 1)); return o; }
  if (id === 13) { o.look = [T(f, [[466, -0.6], [482, -0.6], [486, 0], [493, -0.8]]), T(f, [[466, 0.1], [472, -0.4], [477, -0.8], [484, -0.8], [486, 0]])]; o.lid = Math.max(0.42, lidEnv(f, 489, 1.5, 2, 2)); o.roll = 0.02 * sn(f, 0.2); return o; }
  if (id === 14) { o.blow = 1; o.fl = f * 0.9; o.ear = 0.8 + 0.2 * sn(f, 0.9); o.look = [T(f, [[501, 0], [508, 0], [511, -0.3], [532, -0.3], [535, 0]]), T(f, [[501, 0], [508, 0], [511, -0.9], [532, -0.9], [535, 0]])]; o.lid = Math.max(0.42, lidEnv(f, 520, 1, 1, 1.5)); o.roll = 0.03 * sn(f, 0.3); return o; }
  if (id === 16) { const k = 1 - stepOf(f, BEAT.wall0, BEAT.wall1); o.blow = 0.7 * k; o.fl = f * 0.8; o.ear = 0.5 * k + ring(f, BEAT.laurel, 0.8, 5, 0.7); o.sq += ring(f, BEAT.laurel, -0.04, 3, 0.9); // for the photo she sits perfectly: chin up, half a smile, ears level
    const ph = win(f, BEAT.camIn + 4, BEAT.photoOut + 6, 4, 6); o.mouth = f > BEAT.camIn + 4 && f < BEAT.wall1 - 2 ? "smug" : "flat"; o.look = [T(f, [[565, 0], [576, 0], [579, -0.7], [588, -0.7], [591, 0], [608, 0], [611, -0.8], [617, -0.8], [621, 0]]), 0]; o.lid = Math.max(0.42 - 0.12 * ph, lidEnv(f, 584, 1, 1, 1.5), lidEnv(f, 614, 1, 1, 1.5)); o.hop = 0.015 * ph; return o; }
  return o;
};

// ================================================================ THE SPEED CAMERA ================================================================
/** p = the middle of its board; text on the board; photo 0..1 = the board has grown into the speeding photo */
export type SpeedCam = { p: V3; s: number; roll: number; text: string; photo: number; look: [number, number]; lid: number; brow: number; lamp: number };
const SC = (p: V3, o: Partial<SpeedCam> = {}): SpeedCam => ({ p, s: 1, roll: 0, text: "", photo: 0, look: [0, 0.4], lid: 0.2, brow: 0, lamp: 0, ...o });
export const milesAt = (f: number): number => (f < BEAT.count0 ? 0 : f >= BEAT.count1 ? 388 : Math.round(388 * (1 - Math.pow(1 - (f - BEAT.count0) / (BEAT.count1 - BEAT.count0), 1.7))));
export const speedCamAt = (f: number): SpeedCam | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, bob = 0.012 * sn(f, 0.3), jet = 0.01 * sn(f, 1.7);
  if (id === 3) { const x = T(f, [[87, 1.25], [BEAT.boardIn, -0.03], [96, 0.02], [98, 0], [121, 0], [127, 0.05]]); return SC(at0(pl, x + 0.08, 1.84 + bob, 0.05), { roll: T(f, [[87, -0.12], [93, 0.05], [96, 0]]) + jet * 0.4, text: "67,000 MPH", look: [T(f, [[96, 0], [100, -0.6], [106, 0.6], [110, 0]]), 0.8], lid: Math.max(f < 98 ? 0 : f < BEAT.eyes3 ? 0.25 : 0, lidEnv(f, 103, 1, 1, 1)), brow: T(f, [[96, 0], [98, 0.6], [109, 0.3], [112, 1.4]]), lamp: f >= BEAT.eyes3 ? 0.5 + 0.5 * sn(f, 0.9) : 0, s: 0.9 + ring(f, BEAT.tick, 0.06, 3, 0.9) }); }
  if (id === 14) { const n = milesAt(f), run = f < BEAT.count1; return SC(at0(pl, 0.12, 1.86 + bob + T(f, [[501, 0.12], [505, -0.01], [507, 0]]), 0.05), { text: `${n} MILES`, look: [0, 0.85], lid: Math.max(0.12, lidEnv(f, 512, 1, 1, 1)), brow: run ? 0.4 : 1.4, roll: run ? jet * 0.8 : ring(f, BEAT.count1, 0.03, 3, 0.9), s: 0.9 + ring(f, BEAT.count1, 0.07, 3, 0.9), lamp: run ? 0 : 1 }); }
  if (id === 16 && f >= BEAT.camIn) { const x = T(f, [[BEAT.camIn, 1.3], [BEAT.camIn + 7, -0.03], [BEAT.camIn + 10, 0], [BEAT.photoOut, 0], [BEAT.photoOut + 2, -0.03], [BEAT.photoOut + 8, 1.4]]), ph = f < BEAT.photo ? 0 : T(f, [[BEAT.photo, 0], [BEAT.photo + 2, 1.05], [BEAT.photo + 4, 1]]); if (x > 1.3) return null; return SC(at0(pl, x + 0.1, 1.86 + 0.6 * bob, 0.05), { s: 0.92, text: "SMILE!", photo: ph, roll: T(f, [[BEAT.camIn, -0.12], [BEAT.camIn + 7, 0.05], [BEAT.camIn + 10, 0]]), look: [0, 0.8], lid: Math.max(f < BEAT.flash - 2 ? 0.1 : 0.45, lidEnv(f, BEAT.flash, 1, 1, 1)), brow: f < BEAT.flash ? 0.8 : 0.2, lamp: win(f, BEAT.flash - 6, BEAT.flash + 2, 1, 1) }); }
  return null;
};
/** the soft warm light of the flash 0..1 */
export const flashAt = (f: number): number => (f < BEAT.flash - 1 || f > BEAT.flash + 9 ? 0 : f < BEAT.flash + 1 ? smooth((f - BEAT.flash + 1) / 2) : 1 - smooth((f - BEAT.flash - 1) / 8));

// ================================================================ EARTH + THE PLANETS ================================================================
/** foot middle = p, s = its width; the lawn on its helmet = LAWN * s above the foot */
export const LAWN = 0.945;
export type Planet = { kind: number; p: V3; s: number; sq: number; hop: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: "flat" | "grin" | "o" | "wobble" | "tight"; happy: number };
const PN0 = (kind: number, p: V3, s: number, o: Partial<Planet> = {}): Planet => ({ kind, p, s, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0.1, brow: 0, mouth: "flat", happy: 0, ...o });
export const EARTH = 9;
/** how high the far-off speedway lies z metres behind the racers (ri_sets.ts draws the same line) */
export const roadRise = (u: number) => (u < 0 ? 1.0 * (1 - Math.exp(u / 12)) + 2.2 * Math.pow(-u / 44, 2.4) : 0);
const road = (z: number) => 4 * roadRise(z / 4);
export const earthAt = (f: number): Planet | null => {
  const id = shotAt(f).id, br = 0.012 * sn(f, 0.8);
  if (id === 4) return PN0(EARTH, at0("orbit", 0, 0.1 + 0.03 * sn(f, 0.5) * stepOf(f, 140, 146)), 2.9, { sq: 0.5 * br * stepOf(f, 140, 146), look: [0, 0.1], mouth: "tight", lid: Math.max(0.14, lidEnv(f, 151, 1, 1, 1)), brow: -0.6 });
  if (id === 5) { const z = T(f, [[156, -9], [166, -3.0], [182, 0.7]]); return PN0(EARTH, at0("bend", 0.14 * sn(f - 156, 0.3), 0.1 + 0.03 * sn(f, 0.7) + road(z), z), 2.35, { sq: br, roll: -0.1 * sn(f - 156, 0.3), look: [T(f, [[156, -0.8], [164, -0.8], [168, 0.8], [176, 0.8], [180, 0]]), 0], mouth: f > 176 ? "grin" : "tight", brow: f > 176 ? 0 : -1, lid: 0.12 }); }
  if (id === 15) { const L = BEAT.line, u = clamp01((f - 538) / (L - 538)); const zf = f < L ? -17 + 17.0 * Math.pow(u, 1.25) : 1.1 * (1 - Math.exp(-(f - L) / 4)); return PN0(EARTH, at0("finish", 0.12 * sn(f, 0.4) * (1 - u), 0.1 + 0.5 * hopS(f, L + 1, 9, 0.5)[0] + road(zf), zf), 2.6, { sq: br + 0.6 * hopS(f, L + 1, 9, 0.5)[1], roll: 0.05 * sn(f, 0.5), mouth: f > L ? "grin" : "tight", brow: f > L ? 0.6 : -1, happy: f > L + 2 ? 1 : 0, lid: 0.1 }); }
  return null;
};
export const planetsAt = (f: number): Planet[] => {
  const id = shotAt(f).id, br = (i: number) => 0.012 * sn(f, 0.6, i);
  if (id === 5) { const go = (f0: number) => { const g = Math.max(0, f - f0); return 0.3 - 0.022 * g * g * 0.9 - 0.12 * g; }, a = go(157), b = go(BEAT.pass2 - 9);
    const P = (kind: number, z: number, sd: number, p0: number): Planet => PN0(kind, at0("bend", sd * ((sd < 0 ? 2.05 : 2.22) + (z < 0 ? -0.075 * z : 0)), 0.1 + 0.06 * Math.abs(sn(f, 0.7, kind)) + road(z), z), 1.72, { sq: br(kind), look: [-sd * (f < p0 - 6 ? 0.1 : 0.85), 0], mouth: f < p0 ? "flat" : kind ? "wobble" : "o", brow: f < p0 ? 0 : 1.2, lid: f < p0 ? 0.35 : 0, roll: 0.05 * sn(f, 0.4, kind) }); return [P(0, a, -1, BEAT.pass1), P(1, b, 1, BEAT.pass2)]; }
  if (id === 15) return [0, 1, 2, 3].map((i) => { const go = f >= BEAT.cheer - 4 + 2 * i, ph = (f - BEAT.cheer) * 0.5 - i * 0.8, sd = i % 2 ? 1 : -1, r = i >> 1; return PN0(i, at0("finish", sd * (r ? 2.6 : 2.7), r ? 4.35 : 1.75, r ? -4.2 : -3.0), r ? 2.0 : 1.9, { hop: go ? 0.28 * Math.abs(Math.sin(ph)) : 0, sq: go ? 0.05 * Math.cos(2 * ph) : br(i), roll: go ? 0.08 * Math.sin(ph) : 0, look: [-sd * 0.5, 0.6], happy: go ? 1 : 0, mouth: go ? "grin" : "flat", brow: go ? 1 : 0, lid: go ? 0 : 0.2 }); });
  return [];
};

// ================================================================ THE LANDSCAPES ================================================================
export const LAND_W = 6.4;
/** how far the row of landscapes has run to the left (m; land i has its middle at i * LAND_W) */
export const landsX = (f: number): number => { const B = BEAT.lands, k: number[][] = []; B.forEach((q, i) => { const e = i < 3 ? B[i + 1] - 4 : 297; k.push([i ? q + 1 : 229, i * LAND_W - 0.55], [e, i * LAND_W + 0.55]); }); return l1(f, k); };
/** the mile board that hangs over land i: its x in the picture plane (m) */
export const MILE = [18, 36, 54, 72];
export const mileX = (f: number, i: number): number => { const B = BEAT.lands, a = i ? B[i] : 232, e = i < 3 ? B[i + 1] - 4 : 400; return T(f, [[a - 3, 1.5], [a + 4, 0.03], [a + 6, 0], [e - 1, -0.02], [e + 4, -1.6]]); };

// ================================================================ AIR + OCEAN ================================================================
export type Pal = { kind: "air" | "sea"; p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: "flat" | "smile"; ph: number };
export const palsAt = (f: number): Pal[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, P = (kind: Pal["kind"], x: number, y: number, s: number, o: Partial<Pal> = {}): Pal => ({ kind, p: at0(pl, x, y, -0.05), s, sq: 0.012 * sn(f, 0.33), roll: 0, look: [0, 0], lid: 0.38, brow: 0, mouth: "flat", ph: f, ...o });
  if (id === 9) { const a = BEAT.air, x = T(f, [[a - 11, 1.5], [a, 0.29], [a + 3, 0.335], [a + 6, 0.325]]), y = T(f, [[a - 11, 1.6], [a, 1.02], [a + 5, 1.06]]) + 0.02 * sn(f, 0.3); return [P("air", x, y, 0.72, { roll: T(f, [[a - 11, 0.2], [a, -0.1], [a + 5, 0]]), look: [T(f, [[a, -0.7], [379, -0.7], [382, 0]]), 0], lid: Math.max(0.38, lidEnv(f, 383, 1, 1, 1)), sq: ring(f, a, -0.08, 3, 0.8) + 0.012 * sn(f, 0.33), mouth: f > 379 ? "smile" : "flat" })]; }
  if (id === 10) { const a = BEAT.ocean, y = T(f, [[389, 0.2], [a - 1, 0.98], [a + 2, 1.12], [a + 6, 1.05]]) + 0.02 * sn(f, 0.3); return [P("sea", -0.33, y, 0.72, { look: [T(f, [[a, 0.7], [403, 0.7], [406, 0]]), 0], lid: Math.max(0.38, lidEnv(f, 407, 1, 1, 1)), sq: ring(f, a + 1, 0.08, 3, 0.8), mouth: f > 402 ? "smile" : "flat" })]; }
  if (id === 12) { const nd = 0.06 * Math.sin(clamp01((f - BEAT.nod) / 7) * Math.PI); return [P("air", -0.985, 0.98 + rowBob(f, 1), 0.56, { look: [T(f, [[442, 0], [450, 0], [453, 0.8], [460, 0.8], [463, 0]]), 0], roll: nd, mouth: "smile", lid: Math.max(0.42, lidEnv(f, 459, 1, 1, 1)) }), P("sea", 0.985, 0.98 + rowBob(f, 2), 0.56, { look: [T(f, [[442, 0], [450, 0], [453, -0.8], [460, -0.8], [463, 0]]), 0], roll: -nd, mouth: "smile", lid: Math.max(0.42, lidEnv(f, 459, 1, 1, 1)) })]; }
  return [];
};

// ================================================================ THE FLYING HAIR (only in his mind) ================================================================
/** [what, x, y (m, subject plane), roll, how much it waves, phase] */
export type Rug = { kind: "hair" | "browL" | "browR" | "fringe"; x: number; y: number; roll: number; wave: number; ph: number };
export const rugsAt = (f: number): Rug[] => {
  if (shotAt(f).id !== 8 || f < BEAT.rip || f >= BEAT.snap) return []; const out: Rug[] = [];
  const bk = (f0: number) => { const u = clamp01((f - f0) / (BEAT.snap - f0)), o = Math.sin(Math.pow(u, 0.72) * Math.PI); return [u, o]; };   // (out in a wide arc and straight back on: never lost behind the edge)
  { const [u, o] = bk(BEAT.rip); out.push({ kind: "hair", x: BEAN_X + 0.62 * o, y: HEAD_Y + 0.5 * o, roll: -0.22 * Math.sin(u * 2 * Math.PI) * 0.9, wave: 1.1 * o, ph: f * 0.75 }); }
  if (f >= BEAT.brows) [-1, 1].forEach((sd) => { const [, o] = bk(BEAT.brows + (sd > 0 ? 2 : 0)); if (f >= BEAT.brows + (sd > 0 ? 2 : 0)) out.push({ kind: sd < 0 ? "browL" : "browR", x: BEAN_X + sd * 0.075 + (sd < 0 ? -0.14 : 0.02) * o, y: 1.40 + (sd < 0 ? 0.28 : 0.2) * o, roll: 0.35 * sd * o + 0.1 * sn(f, 0.8), wave: o, ph: f }); });
  if (f >= BEAT.cowRip) { const [u, o] = bk(BEAT.cowRip); out.push({ kind: "fringe", x: COW_X + 0.1 * o, y: TY + 0.71 * COW_S + 0.24 * o, roll: 0.25 * Math.sin(u * 2 * Math.PI), wave: 0.9 * o, ph: f * 0.8 }); }
  return out;
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([5, 15].includes(id) ? [] : ["bean"]);
/** where he stands at frame f */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id, s = sofaAt(f); if (!inShot(id).includes(w)) return undefined;
  if (id === 4) return at(s.p, BEAN_X * TINY, 0, -0.004); if (id === 9) return at(s.p, -0.36, 0, 0); if (id === 10) return at(s.p, 0.36, 0, 0); return at(s.p, BEAN_X, 0, 0);
};
export const growOf = (_w: Who, f: number) => (shotAt(f).id === 4 ? TINY : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.leanA, 0, "LEANRIGHT", 1), e1(BEAT.leanB, 0, "LEANLEFT", 1), e1(BEAT.wallShake, 0, "wallshivers", 1), e1(BEAT.wallDrop, 0, "WALLDROPS", 2), e1(BEAT.wallLands, 1.4, "WALLLANDS", 2), ...BEAT.swerve.map((f, i) => e1(f, 0, "swerve" + (i + 1), 2)),
  e1(BEAT.board, 0, "speedcamflies", 3), e1(BEAT.boardIn, 0.5, "SPEEDCAM", 3), e1(BEAT.tick, 0.3, "MILES", 3), e1(BEAT.eyes3, 0, "camstares", 3),
  e1(BEAT.zoom0, 0, "ZOOMOUT", 4), e1(BEAT.zoom1, 0.3, "EARTH3", 4), e1(BEAT.pass1, 0, "OVERTAKE1", 5), e1(BEAT.pass2, 0, "OVERTAKE2", 5),
  e1(BEAT.slide0, 0, "SLIDE", 6), e1(BEAT.crash, 1.5, "FENCE", 6), ...BEAT.plank.map((f, i) => e1(f + 5, 0.15, "plank" + (i + 1), 6)),
  ...BEAT.lands.map((f, i) => e1(f, i ? 0.4 : 0, ["CITY", "DESERT", "SNOW", "SEA"][i], 7)),
  e1(BEAT.lift, 0, "hairlifts", 8), e1(BEAT.rip, 0.4, "HAIRFLIES", 8), e1(BEAT.brows, 0, "browsfly", 8), e1(BEAT.cowRip, 0.3, "COWFRINGE", 8), e1(BEAT.snap, 0.9, "SNAPBACK", 8), e1(BEAT.calm, 0, "deadcalm", 8),
  e1(BEAT.air, 0.3, "AIR", 9), e1(BEAT.ocean, 0.4, "OCEAN", 10), e1(BEAT.sofaWakes, 0.3, "SOFAWAKES", 11), e1(BEAT.sofaLooks, 0, "sofalooksup", 11), e1(BEAT.row, 0.2, "FORMATION", 12), e1(BEAT.nod, 0, "allnod", 12),
  e1(BEAT.flip, 0, "plaqueturns", 13), e1(BEAT.flipped, 0.4, "FAST", 13), e1(BEAT.count0, 0, "COUNTS", 14), e1(BEAT.count1, 0.8, "N388", 14),
  e1(BEAT.line, 0.9, "FINISH", 15), e1(BEAT.cheer, 0, "CHEER", 15), e1(BEAT.laurel, 0.8, "LAUREL", 16), e1(BEAT.camIn, 0, "camfliesin", 16), e1(BEAT.flash, 0.3, "FLASH", 16), e1(BEAT.photo, 0, "PHOTO", 16), e1(BEAT.jaw, 0, "JAW", 16), e1(BEAT.laurelOff, 0, "laurelslips", 16), e1(BEAT.wall0, 0, "WALLUP", 16), e1(BEAT.wall1, 0.6, "WALLSHUT", 16),
];
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); if (s.id === 16) return ["rose", "room", stepOf(f, BEAT.wall0, BEAT.wall1)]; if (s.id === 2) return ["room", "space", stepOf(f, 48, 58)]; return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; /** hair gone, brows gone (1) */ bald: number; nob: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, bald: 0, nob: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** the cosy evening: how he looks at frame 0 (and how the film ends) */
const cosy = (o: Pose, g: number) => { o.mouth = "grin"; o.mk = 0.62; lids(o, 0.46); o.brow = 6; o.blush = 1.4; o.tilt = -0.07 + 0.02 * sn(g, 0.2); o.turn = 0.1; o.look = [0.25, 0.1]; o.pitch = 0.04; o.eyeK = 0.35; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, g = loopG(f); o.sq = 0.005 * Math.sin((f * 30 * 2 * Math.PI) / TOTAL); o.fl = f * 0.9; o.wind = 1;
  if (id === 1) { cosy(o, g); const b = bendAt(f), w = stepOf(f, BEAT.leanA - 1, BEAT.leanA + 3), c = 1 - stepOf(f, 38, 44) * 0.6; o.lean = 0.2 * b; o.tilt = o.tilt * (1 - w) + 0.12 * b; lids(o, Math.max(0.46 * (1 - w), lidEnv(f, 25, 1, 1, 1))); o.eyeK = 0.35 + 0.75 * w * c; o.pupil = 1 - 0.3 * w; o.brow = 6 + 8 * w * c; if (w > 0.4) { o.mouth = "wobble"; o.mk = 1.2; } if (f > 40) { o.mouth = "o"; o.mk = 0.8; } o.look = [T(f, [[8, 0.25], [13, 0.8], [27, 0.8], [32, -0.8], [38, -0.8], [41, 0.7]]), T(f, [[8, 0.1], [13, 0.2], [40, 0], [43, -0.4]])]; o.aR = [0.05 * Math.max(0, -b), 0.04 * Math.abs(b)]; o.aL = [0.05 * Math.max(0, b), 0.04 * Math.abs(b)]; o.shrug = 0.03 * w * c; o.p = [p[0] + 0.02 * b, p[1], p[2]]; return o; }
  if (id === 2) { const k = stepOf(f, 50, 57), t = f - BEAT.wallLands; o.turn = T(f, [[46, 0.3], [49, 0.42], [56, 0.42], [61, 0], [72, -0.12], [82, 0.12]]); o.look = [T(f, [[46, 0.9], [55, 0.9], [60, 0], [66, -0.6], [74, 0.6], [80, 0]]), T(f, [[46, -0.3], [52, -0.5], [60, 0.05]])]; o.mouth = f < 58 ? "o" : "wobble"; o.mk = 1.25; o.eyeK = 1.1; o.pupil = 0.62; o.brow = 14; o.blow = 1.05 * k; o.lean = T(f, [[46, 0], [53, 0.05], [BEAT.swerve[0], -0.05], [BEAT.swerve[0] + 5, 0.09], [BEAT.swerve[1], 0.06], [BEAT.swerve[1] + 5, -0.09], [87, -0.05]]) + 0.008 * sn(f, 1.9) * k; o.tilt = -0.5 * o.lean + 0.05 * k; if (t >= 0) jmp(o, f, BEAT.wallLands, 8, 0.06); o.aR = [0.03, 0.05 * k]; o.aL = [0.03, 0.05 * k]; lids(o, lidEnv(f, 71, 1, 1, 1)); return o; }
  if (id === 3) { const w = f >= BEAT.boardIn, e = f >= BEAT.eyes3; o.turn = T(f, [[87, -0.1], [92, 0.3], [97, 0.08], [111, 0.05], [116, 0.36], [127, 0.36]]); o.look = [T(f, [[87, 0], [91, 0.9], [97, 0.2], [112, 0.2], [115, 0.9]]), T(f, [[87, 0], [91, -0.7], [97, -0.95], [111, -0.95], [115, 0.05]])]; o.pitch = T(f, [[87, 0], [96, -0.22], [111, -0.22], [116, 0.05]]); o.mouth = e ? "flat" : "o"; o.mk = 1.2; o.eyeK = e ? 0.6 : 1.1; o.pupil = 0.7; o.brow = w ? 14 : 9; o.bR = e ? 7 * stepOf(f, 114, 118) : 0; o.blow = 1; o.lean = 0.04 * sn(f - 87, 0.2) + 0.007 * sn(f, 1.9); o.tilt = T(f, [[87, 0.06], [98, -0.05], [112, -0.05], [117, 0.1]]); jmp(o, f, BEAT.boardIn, 7, 0.03); return o; }
  if (id === 4) { o.blow = 1; o.wind = -1; o.mouth = "o"; o.mk = 1.2; o.eyeK = 1; o.pupil = 0.7; o.brow = 13; o.lean = -0.06 + 0.02 * sn(f, 1.4); return o; }
  if (id === 6) { const c = BEAT.crash, t = f - c; if (t < 0) { o.lean = T(f, [[182, -0.08], [188, -0.22], [211, -0.25]]) + 0.014 * sn(f, 1.7); o.blow = 1.1; o.wind = -1; o.mouth = "wobble"; o.mk = 1.3; o.eyeK = 1.1; o.pupil = 0.6; o.brow = 14; o.tilt = -0.1 + 0.03 * sn(f, 1.1); o.turn = 0.2; o.look = [T(f, [[182, 0], [186, 0.9], [198, 0.9], [201, -0.6], [205, 0.9]]), 0]; o.aL = [0.06, 0.07]; o.aR = [0.02, 0.06]; o.sq += 0.012 * sn(f, 2.1); } else { o.lean = -0.25 + 0.25 * stepOf(f, c, c + 3) + ring(f, c + 2, 0.2, 4, 0.7); o.tilt = ring(f, c + 1, 0.16, 5, 0.7); o.blow = Math.max(0, 1.1 - t / 4); o.wind = -1; o.sq += ring(f, c, -0.07, 3, 0.9); o.mouth = t < 6 ? "o" : f < 222 ? "wobble" : "half"; o.mk = 1; o.eyeK = 1.1 - 0.7 * stepOf(f, 219, 224); o.pupil = 0.7; o.brow = 12 - 4 * stepOf(f, 219, 224); o.turn = T(f, [[213, 0.1], [217, 0.36], [230, 0.4]]); o.look = [T(f, [[213, 0.2], [217, 0.9], [225, 0.9], [227, 0]]), T(f, [[213, 0], [218, 0.6], [225, 0.6], [227, 0]])]; lids(o, lidEnv(f, 226, 1, 1, 1)); } return o; }
  if (id === 7) { // calm as a post; only his head follows what goes by
    let k = 0, i = 0; BEAT.lands.forEach((q, j) => { k += ring(f, q, 0.05, 4, 0.7); if (f >= q) i = j; }); const a = f - BEAT.lands[i], bl = [0, 0.55, 0.55, 0.55][i]; o.lean = 0.9 * k; o.blow = 0.45 + 2 * Math.abs(k); o.turn = T(f, [[230, 0.1], [240, -0.15], [252, 0.3], [262, 0], [270, -0.25], [282, 0.25], [296, 0.05]]); o.look = [T(f, [[230, 0.4], [236, 0.9], [243, -0.8], [247, 0.9], [259, -0.8], [264, 0.9], [276, -0.8], [281, 0.9], [294, 0]]), -0.15]; o.mouth = i === 0 ? "smile" : i === 1 ? "flat" : i === 2 ? "purse" : "o"; o.mk = 0.7; o.brow = 5 + 2.5 * i; o.eyeK = 0.2 + 0.25 * i; lids(o, Math.max(0.26 - 0.08 * i, lidEnv(f, BEAT.lands[i] + 8, 1, 1, 1))); o.tilt = 0.05 * sn(f - 230, 0.17) + ring(f, BEAT.lands[i], 0.08, 4, 0.7); o.sq += 0.02 * Math.exp(-a / 3) + 0 * bl; if (i === 2) o.sq += 0.012 * sn(f, 2.2); return o; }
  if (id === 8) { const h = stepOf(f, BEAT.lift, BEAT.lift + 8), r = f >= BEAT.rip && f < BEAT.snap, nb = f >= BEAT.brows && f < BEAT.snap, s = f - BEAT.snap; o.bald = r ? 1 : 0; o.nob = nb ? 1 : 0; o.turn = T(f, [[296, -0.15], [304, 0.2], [312, 0.05], [333, 0], [340, 0.16], [352, 0.05]]); o.pitch = T(f, [[296, 0], [312, -0.1], [326, -0.24], [333, -0.2], [341, -0.3], [348, -0.05], [353, 0.1], [356, 0]]); o.look = [T(f, [[296, -0.3], [304, 0.7], [312, 0], [335, 0.2], [341, 0.6], [346, 0.4], [349, 0]]), T(f, [[296, 0], [306, 0], [314, -0.8], [346, -0.95], [349, 0], [353, 0]])]; o.brow = 7 + 6 * h; o.bR = 5 * win(f, 303, 318, 4, 4); o.mouth = f < 312 ? "purse" : f < BEAT.rip ? "o" : f < 347 ? "o" : s < 0 ? "wobble" : s < 3 ? "wobble" : "flat"; o.mk = 0.7 + 0.5 * h; o.eyeK = 0.3 + 0.7 * h; o.pupil = 1 - 0.35 * h; o.blow = s >= 0 ? 0 : T(f, [[296, 0.15], [312, 0.3], [BEAT.lift, 0.5], [BEAT.rip - 1, 1.35]]); o.fl = f * 1.3; o.hatY = 0; o.tilt = 0.05 * sn(f - 296, 0.16) + 0.02 * h * sn(f, 1.5) * (s < 0 ? 1 : 0); o.lean = s < 0 ? -0.03 * h + 0.008 * h * sn(f, 1.9) : 0; o.sq += s >= 0 ? ring(f, BEAT.snap, -0.09, 2.5, 0.9) : 0.02 * h; o.shrug = r ? 0.02 : 0; if (s >= 3) { o.eyeK = 0.35; o.pupil = 0.9; o.brow = 6; lids(o, lidEnv(f, 358, 1, 1, 1)); } else lids(o, Math.max(lidEnv(f, 309, 1, 1, 1), lidEnv(f, 347, 0.8, 0.6, 0.8))); if (f >= BEAT.rip) jmp(o, f, BEAT.rip, 6, 0.03); return o; }
  if (id === 9) { const t = f - BEAT.air; o.turn = T(f, [[361, 0], [366, 0.36], [389, 0.3]]); o.look = [T(f, [[361, 0], [365, 0.9], [382, 0.9], [385, 0]]), T(f, [[361, 0], [366, -0.6], [374, 0], [389, 0]])]; o.mouth = t < 7 ? "o" : "half"; o.mk = 1; o.eyeK = 0.9 - 0.5 * stepOf(f, 380, 384); o.pupil = 0.8; o.brow = 11 - 4 * stepOf(f, 380, 384); o.bR = 5 * stepOf(f, 380, 384); o.lean = -0.05 * win(f, 366, 384, 4, 6); o.tilt = T(f, [[361, 0], [372, -0.07], [382, 0.06]]); o.blow = 0.35; o.fl = f * 0.6; jmp(o, f, BEAT.air, 7, 0.025); lids(o, lidEnv(f, 378, 1, 1, 1)); return o; }
  if (id === 10) { const t = f - BEAT.ocean; o.turn = T(f, [[389, 0.1], [393, -0.36], [412, -0.3]]); o.look = [T(f, [[389, 0], [392, -0.9], [405, -0.9], [408, 0]]), T(f, [[389, 0.2], [393, 0.5], [398, 0], [412, 0]])]; o.mouth = t < 7 ? "o" : "flat"; o.mk = 1.1; o.eyeK = 1 - 0.4 * stepOf(f, 402, 406); o.pupil = 0.75; o.brow = 13 - 4 * stepOf(f, 402, 406); o.lean = 0.06 * win(f, 392, 409, 3, 5); o.tilt = T(f, [[389, 0], [396, 0.08], [408, -0.04]]); o.blow = 0.35; o.wind = 1; o.fl = f * 0.6; jmp(o, f, BEAT.ocean, 7, 0.03); lids(o, lidEnv(f, 403, 1, 1, 1)); return o; }
  if (id === 11) { const w = f >= BEAT.sofaWakes; o.turn = T(f, [[412, 0], [418, 0.2], [424, 0.05]]); o.pitch = T(f, [[412, 0], [420, 0.1], [425, 0.34], [442, 0.3]]); o.look = [T(f, [[412, 0], [416, -0.6], [420, 0.6], [424, 0.2]]), T(f, [[412, 0], [420, 0.3], [424, 0.95]])]; o.mouth = w ? "o" : "smile"; o.mk = 1.1; o.eyeK = w ? 1.1 : 0.4; o.pupil = w ? 0.7 : 0.95; o.brow = w ? 14 : 6; o.blow = 0.35; o.fl = f * 0.6; jmp(o, f, BEAT.sofaWakes, 9, 0.09); o.tilt = T(f, [[412, 0.05], [424, -0.05], [432, 0.05], [442, 0.06]]); o.lean = 0.02 * sn(f, 0.24); o.aR = [0.03, 0.05]; o.aL = [0.03, 0.05]; lids(o, lidEnv(f, 436, 1, 1, 1)); return o; }
  if (id === 12) { o.turn = T(f, [[442, 0], [447, -0.36], [450, -0.36], [454, 0.36], [457, 0.36], [460, 0]]); o.look = [T(f, [[442, 0], [445, -0.9], [450, -0.9], [453, 0.9], [457, 0.9], [460, 0]]), 0]; o.mouth = f < 458 ? "flat" : "half"; o.mk = 0.9; o.eyeK = 0.5; o.brow = 9; o.bR = 5 * stepOf(f, 459, 462); o.blow = 0.3; o.fl = f * 0.6; o.shrug = 0.05 * win(f, 457, 466, 3, 3); o.aR = [0.02, 0.04 * stepOf(f, 457, 460)]; o.aL = [0.02, 0.04 * stepOf(f, 457, 460)]; o.tilt = 0.05 * stepOf(f, 458, 461); return o; }
  if (id === 13) { const u = stepOf(f, BEAT.puffUp, BEAT.puffUp + 6); o.turn = T(f, [[466, -0.2], [474, 0.1], [479, 0.2], [485, 0], [492, -0.14], [501, 0.1]]); o.pitch = T(f, [[466, 0.12], [474, -0.1], [480, -0.26], [486, -0.1], [501, -0.06]]); o.look = [T(f, [[466, -0.2], [474, 0], [480, 0.25], [485, 0], [493, 0.8], [498, 0]]), T(f, [[466, 0.3], [473, 0], [477, -0.95], [483, -0.95], [486, 0]])]; o.mouth = f < 476 ? "flat" : u < 0.4 ? "o" : "grin"; o.mk = 1; o.brow = 6 + 5 * u; o.bL = 4 * u; o.blush = 0.9 + 0.7 * u; lids(o, Math.max(0.3 * u, lidEnv(f, 470, 1, 1, 1))); o.sq += -0.02 * win(f, 480, 486, 3, 3) + 0.05 * u; o.shrug = 0.03 * u; o.tilt = T(f, [[466, -0.06], [480, 0.02], [488, -0.04]]) + 0.04 * u * sn(f - 486, 0.35); o.lean = 0.03 * u * sn(f - 486, 0.35); o.eyeK = 0.35 + 0.4 * win(f, 477, 486, 2, 3); o.aR = [0.03 * u, 0.03 * u]; o.aL = [0.03 * u, 0.03 * u]; jmp(o, f, BEAT.puffUp + 2, 7, 0.03); return o; }
  if (id === 14) { const n = milesAt(f) / 388, d = f >= BEAT.count1; o.turn = T(f, [[501, 0], [508, 0.12], [520, -0.1], [532, 0.05]]); o.pitch = -0.1 - 0.16 * n; o.look = [T(f, [[501, 0], [506, 0.3], [516, -0.1], [530, 0.2]]), -0.95]; o.mouth = d ? "grin" : "o"; o.mk = 0.8 + 0.5 * n; o.eyeK = 0.5 + 0.6 * n; o.pupil = 0.95 - 0.3 * n; o.brow = 9 + 6 * n; o.blow = 1; o.sq += 0.02 * n + 0.014 * n * sn(f, 2.0); o.lean = 0.05 * sn(f - 501, 0.24); o.tilt = -0.04 * sn(f - 501, 0.24); o.aR = [0.02, 0.05 * n]; o.aL = [0.02, 0.05 * n]; if (d) jmp(o, f, BEAT.count1, 7, 0.05); lids(o, lidEnv(f, 514, 1, 1, 1)); return o; }
  if (id === 16) { const k = stepOf(f, BEAT.wall0 + 2, BEAT.wall1), j = f - BEAT.jaw; o.blow = 0.75 * (1 - k);
    if (f < BEAT.camIn + 2) { const y = (f - 574) * 0.42, a = stepOf(f, 573, 577); o.mouth = f < BEAT.laurel ? "o" : "grin"; o.mk = f < BEAT.laurel ? 1.1 : 1.35; o.look = [0, T(f, [[565, -0.95], [571, 0.8], [575, 0]])]; o.pitch = T(f, [[565, -0.3], [571, 0.25], [576, -0.08]]); o.eyeK = 1 - 0.5 * a; o.pupil = 0.8; o.brow = 11; o.happy = f > 575 ? 1 : 0; o.blush = 1.5; o.sq += ring(f, BEAT.laurel, -0.05, 3, 0.9); jmp(o, f, BEAT.hop16, 8, 0.05); jmp(o, f, BEAT.hop16 + 10, 7, 0.035); o.tilt = 0.08 * Math.sin(y) * a; o.lean = 0.035 * Math.sin(y) * a; o.aR = [0.03 * a, 0.04 * a]; o.aL = [0.03 * a, 0.04 * a]; return o; }
    if (f < BEAT.jaw) { // he sees the camera and tries to pose: too late (the photo catches the face in between)
      const u = f - BEAT.camIn - 2; o.turn = T(f, [[590, 0.1], [594, 0.3], [598, 0]]); o.look = [T(f, [[590, 0.6], [595, 0.5], [598, 0]]), T(f, [[590, -0.4], [595, -0.9], [602, -0.9]])]; o.pitch = -0.12; o.mouth = u < 6 ? "o" : "wobble"; o.mk = 1.1; o.eyeK = 0.8; o.pupil = 0.8; o.brow = 11; o.blush = 1.3; o.lidL = f >= BEAT.flash - 1 && f < BEAT.flash + 3 ? 0.95 : 0; o.lidR = o.lidL ? 0.4 : 0; o.tilt = T(f, [[590, 0], [597, 0.12], [604, 0.08]]); o.sq += 0.02 * win(f, 594, 602, 3, 3); return o; }
    { o.look = [T(f, [[606, 0.1], [616, 0.2], [619, 0]]), T(f, [[606, -0.95], [614, -0.9], [618, 0], [622, 0.1]])]; o.pitch = -0.1 * (1 - k); o.mouth = "flat"; o.mk = 0.5; o.eyeK = 1.15; o.pupil = 0.55; o.brow = 15; o.sq += ring(f, BEAT.jaw, -0.06, 3, 0.9); o.blush = 1.6; o.tilt = 0; o.turn = 0.02 * sn(j, 0.5); const m = stepOf(f, 619, 628); if (m > 0) { const c = P0(p); cosy(c, g); for (const q of ["turn", "pitch", "eyeK", "brow", "tilt", "blush", "lidL", "lidR", "pupil"] as const) o[q] = o[q] + (c[q] - o[q]) * m; o.look = [o.look[0] + (c.look[0] - o.look[0]) * m, o.look[1] + (c.look[1] - o.look[1]) * m]; if (m > 0.55) { o.mouth = c.mouth; o.mk = c.mk; } } return o; } }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, (0.79 + 0.014)];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const RI_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  petrol: "#12909c", petrolDk: "#0a5870", gold: "#ffb52e", goldDk: "#dc7420", rasp: "#d8305e", raspDk: "#981c4c", green: "#2f9a4a", greenDk: "#1a6440", shoe: "#2b2350", shoeDk: "#17112f",
  sofa: "#b8265a", sofaDk: "#7c1546", sofaHi: "#e0507c",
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


/** a shot over the sofa: w = the visible width (m); the top edge of the sofa back (TY) at `ey` (.735) of the height; x = the middle of the picture */
const TAB = (f: number, p: Place, w: number, x = 0, ease?: CK["ease"], ey = 0.735, k = 1, base: V3 = PL[p]): CK => FR(f, at(base, x, 0, 0), w, ey - ((HEAD_Y - TY) * k * 0.5625) / w, 40, 0, { hy: HEAD_Y * k, ease });
const T2 = (a: number, b: number, p: Place, w0: number, w1: number, x0 = 0, x1 = x0): CK[] => [TAB(a, p, w0, x0), TAB(b, p, w1, x1, "push")];
const E4 = earthAt(127)!, S4: V3 = at(E4.p, 0.36, LAWN * E4.s, 0);
export const CAMS: Record<number, CK[]> = {
  1: [TAB(0, "home", 1.32), TAB(46, "home", 1.34, 0, "push")],
  2: [TAB(46, "home", 1.34), TAB(57, "home", 1.62, 0, "in"), TAB(87, "home", 1.5, 0, "push")],
  3: T2(87, 127, "drive2", 1.48, 1.38),
  4: [TAB(127, "orbit", 0.146, 0, undefined, 0.735, TINY, S4), TAB(129, "orbit", 0.15, 0, "lin", 0.735, TINY, S4), FR(BEAT.zoom1, PL.orbit, 6.3, 0.55, 40, 0, { hy: 1.25, cy: 3.7, ease: "in" }), FR(156, PL.orbit, 6.0, 0.55, 40, 0, { hy: 1.25, cy: 3.7, ease: "lin" })],
  5: [FR(156, PL.bend, 6.2, 0.6, 40, 0, { hy: 1.2, cy: 3.0 }), FR(182, PL.bend, 5.7, 0.58, 40, 0, { hy: 1.2, cy: 2.8, ease: "lin" })],
  6: [TAB(182, "garden", 1.74, -0.2), TAB(210, "garden", 1.84, -0.22, "lin"), TAB(218, "garden", 2.08, 0.31, "push"), TAB(230, "garden", 2.02, 0.32, "lin")],
  7: [TAB(230, "lands", 1.56), TAB(296, "lands", 1.42, 0, "lin")],
  8: [TAB(296, "drive3", 1.42), TAB(332, "drive3", 1.36, 0, "push"), TAB(342, "drive3", 1.44, 0.0, "in"), TAB(361, "drive3", 1.36, 0, "push")],
  9: T2(361, 389, "air", 1.48, 1.42),
  10: T2(389, 412, "sea", 1.48, 1.42),
  11: [TAB(412, "sofa", 1.82, 0, undefined, 0.5), TAB(442, "sofa", 1.74, 0, "push", 0.5)],
  12: [TAB(442, "row", 2.62, 0, undefined, 0.545), TAB(466, "row", 2.56, 0, "push", 0.545)],
  13: T2(466, 501, "room2", 1.4, 1.34, 0),
  14: T2(501, 538, "drive4", 1.46, 1.4),
  15: [FR(538, PL.finish, 7.0, 0.6, 40, 0, { hy: 1.2, cy: 3.2 }), FR(565, PL.finish, 6.7, 0.6, 40, 0, { hy: 1.2, cy: 3.2, ease: "lin" })],
  16: [TAB(565, "home", 1.44), TAB(BEAT.wall0, "home", 1.36, 0, "push"), TAB(TOTAL, "home", 1.32, 0, "push")],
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
/** the lens leans against the bend of the room */
export const rollAt = (f: number): number => { const id = shotAt(f).id; return id === 1 ? 0.075 * bendAt(f) : id === 2 ? T(f, [[46, 0], [BEAT.swerve[0], -0.0], [BEAT.swerve[0] + 6, 0.035], [BEAT.swerve[1], 0.03], [BEAT.swerve[1] + 6, -0.035], [87, -0.02]]) : id === 5 ? T(f, [[156, 0.03], [168, -0.05], [182, 0.03]]) : id === 3 ? 0.02 * sn(f - 87, 0.16) : id === 14 ? 0.025 * sn(f - 501, 0.2) : 0; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => { const c = camKey(CAMS[id], f); if (id === 1) { const x = 0.16 * bendAt(f); c.pos = at(c.pos, x, 0, 0); c.look = at(c.look, x, 0, 0); } return { ...c, roll: rollAt(f) }; };
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25) * smooth((TOTAL - 1 - f) / 4); }   // (still again on the last frame) CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
