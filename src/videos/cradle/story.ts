// "Cradle" (WHY CARS MAKE YOU SLEEPY). Slow, steady rocking entrains the brain waves of sleep (Perrault et al. 2019); a moving car might do the same. Bean Stories short, timed to words.ts.
// TOTAL 816 frames (27.2 s); the mix is exactly MIX_SAMPLES = 1305600 samples at 48 kHz.
//
// THE PICTURE IDEA: THE PLAY-CARPET WORLD. BEAN rides through a toy land: a road = a broad band on a huge carpet, houses of building blocks, hills = folded quilts. The whole horizon tips gently from side to side, a carved wooden edge closes it.
//   THE TWIST at "giant CRADLE!": the lens rises out of the car and the whole land lies INSIDE one gigantic wooden cradle under a huge moon.
//   RUNNING JOKE: a dead serious sheep drives; a square panel on the dashboard counts every time BEAN's eyes fall shut.   LAST LAUGH: the car STOPS and in a dead-still beat later he is WIDE awake; it rolls again = frame 0.
// ONE TABLE: SHOTS / CUTS / viewsAt, rockAt, speedOf + landX, carAt, sheepAt, countAt, TH (thumps), SIGNS, tunnelAt, meterAt, bedRock, sinkAt, PICS, LOCK + waveY, raftAt, tfAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/cradle/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): LAND (0) = the car stands at the origin, the land runs past, LAB (200) = the sleep lab, DEEP (400) = the shaft of deep sleep, SEA (600) = inside the head.
// THE ROCK: ONE rhythm for everything: a full swing = 102 frames (8 beats), its right-hand turning points at 28 + 102 n (232 = ROCKED!), the left-hand ones at 79 + 102 n (691 = the landing on the cradle).
// THE HOOK CLOCK: the hook runs from c = -12 (frame 804) through frame 0 to c = 40. One continuous picture over the loop.
// SAFETY + gates: projects/cradle-short/CRADLE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 816;
export const MIX_SAMPLES = 1305600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line, size px at 1080, key word]; it stands in the calm evening sky over his head */
export const HOOK_LINES: [string, number, boolean][] = [["WHY CARS", 119, false], ["MAKE YOU", 119, false], ["SLEEPY", 141, true]];
export const HOOK_OUT = 62, HOOK_TOP = 0.136, HOOK_X = 0.57;
export const HOOK_PULSE = [22];
export const CAP_OFF: [number, number] = [0, 40];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 70, 0.81], [70, 210, 0.785], [210, 246, 0.805], [246, 285, 0.785], [285, 347, 0.81], [347, 407, 0.81], [407, 478, 0.785], [478, 584, 0.805], [584, 638, 0.785], [638, 715, 0.8], [715, TOTAL + 1, 0.742]];
/** THE LOOP grid: 816 frames = 64 beats = 16 bars of 4/4 at 141.2 BPM; beat k starts at frame k * 12.75 = sample k * 20400 (exact); one full swing of the cradle = 8 beats = 102 frames */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;
export const ROCK_P = 102, ROCK_PEAK = 28;

/** named beat frames (WF = the words) */
export const BEAT = {
  drop: 40, land: WF.car, one: 73, other: 79, nod: 85, jump: 88, drift: 91, fall: 97, gone: WF.gone, cheek: 104, tick1: 108,
  tunIn: 126, dark: 131, lamp1: 134, lamp2: 139, tunOut: 143, night: 152, meter: 163, full: WF.tired, peek: 188, shut2: 201, rock: WF.rocked, rockPeak: 232,
  res: WF.scientists, adults: WF.adults, bedGo: 289, half: 303, asleep: 311, side: 322, back: 334, sink: 347, bottom: WF.faster, morning: WF.they2, pic: 415, both: WF.more, wrong1: 447, wrong2: 459, wrong3: 470,
  sea: WF.because, raft: 490, lock0: 527, lockEnd: 561, rhythm: WF.rhythm, cosy: WF.so, eye3: 593, shut3: 610, car: WF.car2, up: 641, edge: 664, giant: WF.giant, cradle: WF.cradle,
  has: WF.has, bubble: WF.happened, eye4: 726, shut4: 742, tell: WF.tell, labelsOff: 771, stop: 781, awake: 786, panel: 791, him: 795, us: 800, go: 804, endF: TOTAL,
} as const;

export type Look = "gold" | "tunnel" | "night" | "moon" | "lab" | "deep" | "morning" | "sea" | "calm";
export type Place = "land" | "lab" | "deep" | "sea";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 40, "gold", "land"),            // THE HOOK: WIDE awake, almost trembling with energy
  S(2, 40, 70, "gold", "land"),           // in the CAR: the toy car lands on the road with weight
  S(3, 70, 101, "gold", "land"),          // five minutes later: the fight against the eyelids, sign after sign, thump after thump
  S(4, 101, 123, "gold", "land"),         // GONE! the cheek lands flat on the window frame; the panel ticks to 1
  S(5, 123, 159, "gold", "land"),         // NOW THE WEIRD PART: into the tunnel of blocks ... out into the night
  S(6, 159, 210, "night", "land"),        // not even TIRED: the energy meter is full
  S(7, 210, 246, "night", "land"),        // you're being ROCKED!
  S(8, 246, 285, "lab", "lab"),           // the researcher + two beds
  S(9, 285, 347, "lab", "lab"),           // one bed stands still, one rocks
  S(10, 347, 407, "deep", "deep"),        // DEEP ... FASTER!
  S(11, 407, 439, "morning", "lab"),      // REMEMBERED: the picture cards turn round, all right
  S(12, 439, 478, "morning", "lab"),      // MORE: the other one still looks for the first
  S(13, 478, 525, "sea", "sea"),          // the sea of paper waves inside the head: chaos
  S(14, 525, 584, "sea", "sea"),          // in RHYTHM! wave after wave falls in step
  S(15, 584, 638, "night", "land"),       // to YOU it's a car
  S(16, 638, 715, "night", "land"),       // but to your brain ... a giant CRADLE!
  S(17, 715, 777, "gold", "land"),        // HAPPENED TO YOU? TELL ME
  S(18, 777, 804, "gold", "land"),        // the car STOPS: WIDE awake. panel ... him ... us
  S(19, 804, TOTAL, "gold", "land"),      // the car rolls again = the run-up of frame 0
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[5, "gold", "tunnel", BEAT.tunIn, 136], [5, "tunnel", "night", BEAT.tunOut, 153], [14, "sea", "calm", 536, BEAT.lockEnd], [16, "night", "moon", 648, 690]];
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
/** piecewise LINEAR keys */
export const l1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); } return K[K.length - 1][1]; };
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
/** the same as a swing that starts from rest */
export const swing = (f: number, f0: number, a: number, d = 6, w = 0.5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.sin((f - f0) * w));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** THE HOOK CLOCK: true in the hook and in its run-up at the end of the film */
export const C0 = -12, hookSide = (f: number) => f < SHOTS[0].b || f >= TOTAL + C0;
export const clockOf = (f: number) => (f >= TOTAL + C0 ? f - TOTAL : f);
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
export const LAND: V3 = [0, 0, 0], LAB: V3 = [200, 0, 0], DEEP: V3 = [400, 0, 0], SEA: V3 = [600, 0, 0];
/** THE CAR (its own metres; it drives to the right): the body x0..x1, the open window line (sill .. top), the inner edges of the window frame, the side towards us at z = side */
export const CAR = { x0: -0.84, x1: 1.0, sill: 0.97, top: 2.66, wl: -0.66, wr: 0.88, side: 0.5, bean: -0.42, sheep: 0.22, panel: 0.53, wheel: 0.2 };
/** THE CRADLE: half length, the back + front side (z), the top of the back side (= the ridge on the horizon), the floor it rocks on, the radius of its rockers */
export const CRADLE = { hx: 24, HX: 16.5, zb: -20, zf: 9.5, ridge: 4.5, lip: 0.45, base: -4.4, floor: -9.4, R: 38 };
/** the land repeats every P metres; the road band */
export const LANDP = 48, ROAD = { z0: -1.15, z1: 1.7 };
/** the beds: x of the two, their depth, how far the pivot of the rocking lies under the floor */
export const BEDS = { still: -0.47, rock: 0.47, off: 0.2, moon: 0, z: -2.4, piv: -0.35 };

// ================================================================ THE ROCK ================================================================
/** how far everything leans (rad) in the land */
const rockAmp = (f: number): number => { const g = loopF(f); if (g < 123 || g >= 715) return 0.03; if (g < 246) return k1(g, [[123, 0.03], [150, 0.03], [181, 0.075], [212, 0.12], [226, 0.18], [246, 0.18]]); if (g < 638) return 0.05; return k1(g, [[638, 0.05], [672, 0.085], [715, 0.095]]); };
/** THE ROCK of the whole land: rad, + = everything leans to screen-right */
/** THE DEAD-STILL BEAT of the last laugh: from the stop to his eyes nothing moves at all; then the rock catches up until the car rolls again */
const holdF = (g: number) => { if (g < BEAT.stop || g >= BEAT.go) return g; if (g < BEAT.awake) return BEAT.stop; const n = BEAT.go - BEAT.stop, m = BEAT.go - BEAT.awake, u = (g - BEAT.awake) / m, e = m / n; return BEAT.stop + n * ((3 - e) * u * u + (e - 2) * u * u * u); };
export const rockAt = (f: number): number => { const g = holdF(loopF(f)), p = shotAt(g).place; return p !== "land" ? 0 : rockAmp(g) * Math.cos((2 * Math.PI * (g - ROCK_PEAK)) / ROCK_P); };
/** shot 16: how much of the rock has gone over from the lens to the cradle itself 0..1 */
export const tfK = (f: number) => (shotAt(f).id === 16 ? smooth((f - 652) / 22) : 0);
/** the cradle rolls on its rockers: a land point -> the world, + the angle it is turned by (rad, + = to screen-right) */
export const tfAt = (f: number): { a: number; dx: number; dy: number } => { const a = rockAt(f) * tfK(f), R = CRADLE.R, cy = CRADLE.floor + R; return { a, dx: R * a - Math.sin(a) * cy, dy: cy - Math.cos(a) * cy }; };
export const tfPt = (f: number, p: V3): V3 => { const t = tfAt(f); if (!t.a) return p; const c = Math.cos(t.a), s = Math.sin(t.a); return [p[0] * c + p[1] * s + t.dx, -p[0] * s + p[1] * c + t.dy, p[2]]; };
/** the rocking bed (rad): its own clear rhythm, two swings of the same calm */
export const BED_P = 51;
export const bedRock = (f: number): number => { const id = shotAt(f).id; if (id === 9) return 0.072 * smooth((f - BEAT.bedGo) / 12) * Math.sin((2 * Math.PI * (f - BEAT.bedGo)) / BED_P); if (id === 10) return 0.055 * Math.sin((2 * Math.PI * (f - BEAT.bedGo)) / BED_P); return 0; };

// ================================================================ THE DRIVE ================================================================
/** metres per frame */
export const speedOf = (f: number): number => { const g = loopF(f); if (g >= 804) return 0.13 * smooth((g - 804) / 9); if (g >= 777) return g < BEAT.stop ? 0.12 * (1 - smooth((g - 777) / (BEAT.stop - 777))) : 0; if (g < 70) return 0.13; if (g < 101) return 0.2; if (g < 123) return 0.15; if (g < 159) return 0.17; if (g < 584) return 0.11; if (g < 638) return 0.1; if (g < 715) return 0; return 0.12; };
/** where the road is at the start of the pictures that begin anew [frame, m] */
const X0: Record<number, number> = { 40: 9, 70: 0, 101: 14, 123: 20, 159: 27, 210: 33, 584: 3, 638: 0, 715: 21 }, H0 = 5;
const LX: number[] = []; for (let f = 0, x = H0; f < 777; f++) { if (X0[f] !== undefined) x = X0[f]; LX.push(x); x += speedOf(f); } { let x = H0; const B: number[] = []; for (let f = TOTAL - 1; f >= 777; f--) { x -= speedOf(f); B.push(x); } LX.push(...B.reverse()); }
/** how far the car has driven (m): the land stands at - landX */
export const landX = (f: number): number => { const g = loopF(f), i = Math.floor(g); return LX[i] + speedOf(i) * (g - i); };
/** THE THUMPS of the road seams in the eyelid fight */
export const TH: number[] = [BEAT.one, BEAT.other, BEAT.nod, BEAT.drift, BEAT.fall];
/** the road signs of the fight: sign i passes his head on thump i; its picture = i + 1 fifths of a clock face are full */
export const SIGNS = TH.map((t, i) => ({ t, k: (i + 1) / 5 }));
export const signX = (f: number, i: number) => CAR.bean + 0.1 + 0.2 * (TH[i] - f) * 1.0;
/** THE TUNNEL of building blocks: its first edge + its last edge (m from the car's middle) */
export const TUN = { L: 3.0, v: 0.17 };
export const tunnelAt = (f: number): { on: boolean; x0: number; x1: number } => { const x = 1.25 - TUN.v * (f - BEAT.tunIn); return { on: f >= 123 && f < 159, x0: x, x1: x + TUN.L }; };
/** the lamps of the tunnel light the faces */
export const tunLamp = (f: number) => win(f, BEAT.lamp1 - 3, BEAT.lamp1 + 3, 3, 3) + win(f, BEAT.lamp2 - 3, BEAT.lamp2 + 3, 3, 3);
/** THE CAR: y (m over the road), rot (rad, + = nose down), sq, x (it drives on in the last pull-out), wheel = how far the wheels have rolled (rad) */
export const carAt = (f: number): { x: number; y: number; rot: number; sq: number; wheel: number } => {
  const g = loopF(f), id = shotAt(g).id, o = { x: 0, y: 0, rot: 0, sq: 0, wheel: landX(g) / 0.2 };
  if (id === 2) { o.y = dropY(g, BEAT.land, 1.5, 15, 0.07); o.rot = g < BEAT.land ? -0.06 * (1 - (g - 40) / 15) : swing(g, BEAT.land, 0.035, 5, 0.7); o.sq = ring(g, BEAT.land, -0.07, 4, 0.75); return o; }
  if (id === 3) { for (const t of TH) { o.y += Math.max(0, swing(g, t, 0.034, 2.4, 0.75)); o.rot += swing(g, t, 0.012, 3, 0.8); } return o; }
  if (id === 7) { o.rot = 0.35 * rockAt(g - 5); o.y = 0.54 * Math.abs(Math.sin(o.rot)); return o; }
  if (id === 16) { o.x = 0.02 * Math.max(0, g - 655); o.wheel = o.x / 0.2; return o; }
  if (id === 18) { o.rot = 0.035 * win(g, 776, BEAT.stop, 3, 2); o.y = 0.006 * Math.abs(Math.sin(g * 0.8)) * (1 - smooth((g - 777) / 4)); return o; }
  if (hookSide(g)) { const c = clockOf(g); o.rot = -0.03 * win(c, -12, -1, 4, 7); o.y = 0.012 * Math.abs(Math.sin(((c + 12) * Math.PI) / 13)) * smooth((c + 12) / 6); return o; }
  o.y = 0.01 * Math.abs(Math.sin(g * 0.24)); return o;
};
/** a point of the car -> the land */
export const inCar = (f: number, p: V3): V3 => { const c = carAt(f), a = c.rot, px = 0.08, py = 0.2, x = p[0] - px, y = p[1] - py; return [c.x + px + x * Math.cos(a) + y * Math.sin(a), c.y + py - x * Math.sin(a) + y * Math.cos(a), p[2]]; };
/** THE PANEL counts BEANs: the frames of the ticks */
export const TICKS: number[] = [BEAT.tick1, BEAT.shut2, BEAT.shut3, BEAT.shut4];
export const countAt = (f: number): number => (hookSide(f) || (shotAt(f).id === 18 && f >= BEAT.panel) ? 0 : TICKS.filter((t) => f >= t).length);
/** ... and at BEAT.panel it falls back to 0: he is awake, the count starts again (= frame 0) */
/** the flap of the panel: 0 = settled; 1 .. 0 while the new number falls */
export const flapAt = (f: number): number => { for (const t of [...TICKS, BEAT.panel]) if (f >= t && f < t + 5) return 1 - (f - t + 1) / 5; return 0; };
/** THE SHEEP: yaw (0 = it faces us, + = the road ahead), nod, tilt, the pupils, squash, brow (one lid up) */
export const sheepAt = (f: number): { yaw: number; pitch: number; roll: number; look: [number, number]; sq: number; lid: number } => {
  const g = loopF(f), o = { yaw: 0.6, pitch: 0, roll: 0, look: [0.55, 0] as [number, number], sq: 0.006 * cycSin(g, 1), lid: 0.16 }, id = shotAt(g).id; o.roll = -0.35 * rockAt(g - 4);
  if (id === 2) o.sq += ring(g, BEAT.land, -0.12, 3.5, 0.85); if (id === 3) for (const t of TH) o.sq += ring(g, t, -0.03, 2.5, 0.9);
  if (id === 4) { o.sq += ring(g, BEAT.tick1, 0.03, 3, 0.9); o.lid = 0.16 - 0.1 * win(g, 109, 121, 3, 3); }
  if (id === 18) { // it stops. the panel ... him ... us
    const a = whip(g, BEAT.panel - 1, 3, 0.05, 0.06), b = whip(g, BEAT.him - 1, 3, 0.03, 0.06), c = whip(g, BEAT.us - 1, 3, 0.03, 0.05); o.yaw = 0.6 + 0.15 * a - 1.5 * b + 0.77 * c; o.pitch = 0.16 * a - 0.16 * b; o.look = [0.55 + 0.3 * a - 1.6 * b + 0.75 * c, 0.6 * a - 0.6 * b]; o.lid = 0.16 + 0.12 * c; o.sq = -0.03 * win(g, 777, BEAT.stop, 2, 2); o.roll = 0;
  }
  return o;
};
/** THE ENERGY METER [frame, light] : five square lights go on one after the other; it is on from .. to */
export const METER_WIN: [number, number] = [160, 208], METER_L = [165, 170, 175, 180, 185];
export const meterAt = (f: number) => ({ k: labelFrom(f, METER_WIN[0], BEAT.meter + 2, 205, 4), n: METER_L.filter((t) => f >= t).length, hot: Math.exp(-Math.max(0, f - BEAT.full) / 5) * (f >= BEAT.full ? 1 : 0) });
/** is it night (the windows are lit, the moon is up) 0..1 */
export const nightAt = (f: number): number => { const g = loopF(f); return g < 123 || g >= 715 ? 0 : g < 159 ? smooth((g - BEAT.tunIn - 6) / 8) : 1; };
/** THE MOON: bearing (deg to the right of the lens' own axis -z), elevation (deg), radius (deg); it never rocks */
export const moonAt = (f: number): { az: number; el: number; r: number } => { const id = shotAt(f).id; if (id === 6) return { az: 7.2, el: 14.5, r: 3.2 }; if (id === 16) { const u = smooth((f - 646) / 46); return { az: 5.4 - 2.2 * u, el: 15.5 - 23.6 * u, r: 3.4 + 2.5 * u }; } return { az: 5.4, el: 15.5, r: 3.4 }; };

// ================================================================ THE STUDY ================================================================
/** the shaft of deep sleep: how deep the bed has sunk (m): slowly over the edge, faster and faster, on the ground at FASTER! */
export const FLOORS = 6, FLOOR_H = 2.7;
export const sinkAt = (f: number): number => { const D = FLOORS * FLOOR_H; if (f < BEAT.sink) return 0; if (f >= BEAT.bottom) return D - dropY(f, BEAT.bottom, 0, 1, 0.09); const u = (f - BEAT.sink) / (BEAT.bottom - BEAT.sink); return D * (0.25 * u + 0.75 * u * u); };
/** the picture cards: which picture, x (m from him), y, the frame it has turned round, its tilt */
export const PICS = (["house", "star", "fish", "boat"] as const).map((k, i) => ({ k, x: [-0.375, -0.125, 0.125, 0.375][i], y: [1.8, 1.9, 1.9, 1.8][i], f: BEAT.pic + 5 * i, rz: [0.12, 0.04, -0.04, -0.12][i] }));
/** her one card turns and turns: blank, never a picture */
export const WRONG: number[] = [BEAT.wrong1, BEAT.wrong2, BEAT.wrong3];

// ================================================================ THE SEA IN THE HEAD ================================================================
/** the paper waves, back (0) to front: depth z, base height, colour is the set's business; LOCK = the frame wave i falls in step */
export const WAVES = 9, WZ = (i: number) => -3.6 + i * 0.52, WY = (i: number) => 1.16 - i * 0.092 - (i === 8 ? 0.3 : 0);
export const RAFT_I = 7, LOCK = Array.from({ length: WAVES }, (_, i) => BEAT.lock0 + i * 4);
export const WAVE_P = 34;
/** a wave with broad flat tops: -1..1 */
const sqw = (p: number) => { const s = Math.sin(p); return Math.tanh(2.6 * s) / Math.tanh(2.6); };
export const lockK = (f: number, i: number) => (f < LOCK[i] ? 0 : whip(f, LOCK[i] - 1, 7, 0.0, 0.07));
/** the height of paper wave i at x (m from the middle), frame f */
export const waveY = (f: number, i: number, x: number): number => {
  const h = (q: number) => hash2(i + 1.3, q), k = lockK(f, i), dir = i % 2 ? 1 : -1, wild = 0.17 * sqw(x * (2.3 + 1.7 * h(1)) + dir * f * (0.1 + 0.1 * h(2)) + 6.28 * h(3)) + 0.07 * Math.sin(x * 1.1 - dir * f * 0.13 + 5 * h(4));
  const one = 0.115 * sqw(x * 2.6 - 0.9) * Math.cos((2 * Math.PI * (f - BEAT.rhythm - 4)) / WAVE_P) + 0.1 * Math.cos((2 * Math.PI * (f - BEAT.rhythm - 4)) / WAVE_P);
  return WY(i) + (i === 8 ? 0.5 : i === 7 ? 0.65 : 1) * wild * (1 - k) + one * k;
};
/** the raft: height + slope */
export const raftAt = (f: number): { y: number; a: number } => { const g = (x: number) => { let s = 0; for (let j = -3; j <= 3; j++) s += waveY(f, RAFT_I, x + 0.09 * j); return s / 7; }, a = g(-0.34), b = g(0.34), m = (a + b + g(0)) / 3; return { y: m, a: Math.max(-0.2, Math.min(0.2, -0.55 * (b - a) / 0.68)) }; };
/** the room in the head tips with the rock */
export const seaTip = (f: number): number => (shotAt(f).place === "sea" ? 0.065 * Math.cos((2 * Math.PI * (f - ROCK_PEAK)) / ROCK_P) : 0);
/** the roll of the picture (rad, + = the picture turns clockwise) */
export const rollAt = (f: number): number => { const s = shotAt(f); return s.place === "sea" ? seaTip(f) : rockAt(f) * (1 - tfK(f)); };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "gran" | "biz" | "res";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "mini", "gran", "biz", "res"], ALL: Who[] = [...FOLKS];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, gran: 1.1, biz: 1.1, res: 1 };
/** how much of him is drawn: the whole person, no hands + legs (the door hides them), only the head (in bed) */
export const partOf = (w: Who, id: number): "all" | "car" | "head" => (w === "bean" ? "car" : id === 8 && w !== "res" ? "head" : id === 9 || id === 10 ? "head" : "all");
export const inShot = (id: number): Who[] => { if (id === 8) return ["gran", "biz", "res"]; if (id === 9 || id === 12) return ["gran", "biz"]; if (id === 10 || id === 11) return ["gran"]; if (id === 13 || id === 14) return ["mini"]; return ["bean"]; };
/** asleep on the window frame 0..1 (the hook side: awake) */
export const leanK = (f: number): number => { const id = shotAt(f).id; if (hookSide(f) || id < 4) return 0; if (id === 4) return f < 101 ? 0 : 0.35 + 0.65 * Math.pow(clamp01((f - 100) / (BEAT.cheek - 100)), 1.5) + ring(f, BEAT.cheek, 0.05, 3, 1.1) - (f >= BEAT.cheek ? 0.05 * Math.exp(-(f - BEAT.cheek) / 3) : 0); if (id === 18 && f >= BEAT.awake) return 1 - whip(f, BEAT.awake - 1, 4, 0, 0.12); return 1; };
/** the inner edge of the window frame as the lens sees it on his own plane (m) */
const frameX = (f: number): number => { const c = camPlain(shotAt(f).id, f), x = CAR.wl + 0.02, D = shotAt(f).id === 16 ? Math.hypot(c.pos[1] - c.look[1], c.pos[2]) : c.pos[2]; return c.pos[0] + ((x - c.pos[0]) * D) / Math.max(0.6, D - CAR.side); };
/** the side sway of the sleeper / the lean he rests with */
export const REST = -0.075, SWAY = (f: number) => (shotAt(f).id === 16 ? 0 : 0.42 * rockAt(f - 6));
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = hookSide(f) ? 1 : shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "mini") return at(SEA, 0, raftAt(f).y + 0.118, WZ(RAFT_I) + 0.25);
  if (w === "res") return at(LAB, 0, 0, RES_Z);
  if (w === "gran" || w === "biz") { const x = w === "gran" ? BEDS.rock : BEDS.still; if (id === 8 || id === 9) return at(LAB, x, BEDS.piv, BEDS.z); if (id === 10) return at(DEEP, 0, BEDS.piv, 0); return at(LAB, w === "gran" ? 0.42 : -0.42, 0, -1.2); }
  let x = CAR.bean; const k = leanK(f); if (k > 0) x += k * (frameX(f) + 0.176 - (CAR.bean + 1.28 * REST)); if (id === 16) x = Math.min(x, -0.42); return tfPt(f, inCar(f, [x, 0, 0]));
};
/** the researcher stands in front of the two beds */
export const RES_Z = -0.25;
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n; hook = hook clock) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
/** THE HOOK BOUNCE: up and down, one bounce every 13 frames, through the seam */
export const BOUNCE = { p: 13, h: 0.04 };
export const HOPS: HopDef[] = [
  { w: "res", f: 268, h: 0.05, n: 7, an: 3, sq: 0.09 }, { w: "gran", f: 430, h: 0.06, n: 8, an: 3, sq: 0.1 }, { w: "gran", f: 462, h: 0.03, n: 8, an: 3, sq: 0.09 }, { w: "mini", f: BEAT.rhythm, h: 0.06, n: 10, an: 3, sq: 0.1 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound (hook = hook clock) */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.land, kick: 1.5, id: "CARLANDS", in: [2] }, ...TH.map((f, i) => ({ f, kick: 0.45, id: "thump" + (i + 1), in: [3] })), { f: BEAT.cheek, kick: 1.0, id: "CHEEK", in: [4] }, { f: BEAT.full, kick: 0.4, id: "METERFULL", in: [6] },
  { f: BEAT.res, kick: 0.2, id: "lab", in: [8] }, { f: BEAT.bottom, kick: 1.3, id: "FASTER", in: [10] }, { f: BEAT.rhythm, kick: 0.6, id: "RHYTHM", in: [14] }, { f: BEAT.cradle, kick: 1.2, id: "CRADLE", in: [16] },
  { f: BEAT.bubble, kick: 0.2, id: "happened", in: [17] }, { f: BEAT.stop, kick: 1.0, id: "CARSTOPS", in: [18] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id; if (id === 5) return Math.max(0, 0.34 * smooth((f - BEAT.tunIn) / 9) * (1 - smooth((f - BEAT.tunOut) / 9)) + 0.12 * smooth((f - BEAT.tunOut) / 9) - 0.26 * tunLamp(f)); return id === 6 || id === 7 || id === 15 || id === 16 ? 0.12 : 0; };
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "ring" | "inner" | "kit";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; press = the screen-left cheek is squashed flat 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number; press: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "ring", blow: 0, wet: 0, press: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const T = k1;
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** fast asleep on the frame: a small blissful mouth, everything in time with the swing */
const asleep = (o: Pose, f: number, k = 1) => { const r = SWAY(f); lids(o, 1); o.press = k; o.lean = k * REST; o.tilt = -0.1 * k + 0.25 * r; o.mouth = "smile"; o.mk = 0.35; o.brow = 4; o.blush = 1.1; o.turn = 0.02; o.sq = 0.014 * Math.sin((2 * Math.PI * f) / 51); o.pitch = 0.05; };
const beanAct = (f0: number): Pose => {
  const p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p), f = clockOf(f0), hk = hookSide(f0), id = hk ? 1 : shotAt(f0).id, c = carAt(f0);
  const car = () => { o.lean += c.rot; if (id === 16) o.lean += tfAt(f0).a; return o; };
  if (hk) {                           // WIDE awake: up and down, eyes like plates, he cannot keep still
    const b = (f + 12) / BOUNCE.p, u = b - Math.floor(b), go = 1; o.hop = go * BOUNCE.h * 4 * u * (1 - u); o.sq = go * (0.055 * Math.cos(2 * Math.PI * u + Math.PI) * -1 - 0.012); o.sq = -0.05 * Math.exp(-u / 0.12) - 0.05 * Math.exp(-(1 - u) / 0.1) + 0.03 * Math.sin(Math.PI * u);
    o.eyeK = 0.72; o.pupil = 0.92; o.wet = 0.35; o.mouth = "grin"; o.mk = 1; o.blush = 1.2; o.brow = 11 + 3 * Math.sin(2 * Math.PI * u); o.look = [T(f, [[-12, 0], [6, 0], [9, 0.75], [17, 0.75], [20, -0.75], [28, -0.75], [31, 0], [40, 0]]), 0.02]; o.turn = T(f, [[-12, 0], [5, 0], [11, 0.24], [17, 0.24], [22, -0.24], [28, -0.24], [34, 0], [40, 0]]); o.tilt = 0.07 * Math.sin(Math.PI * b); o.lean = 0.012 * Math.sin(f * 1.9) * (f % 2 ? 1 : 0.6) * 0.4; o.shrug = 0.02 + 0.02 * u; return car();
  }
  if (id === 2) {                     // up in the air with it ... WHUMP ... yes!
    const L = BEAT.land, a = clamp01((f - 40) / (L - 40)); o.eyeK = 0.65; o.pupil = 0.85; o.brow = 12; o.mouth = f < L ? "o" : "grin"; o.mk = f < L ? 0.8 : 1; o.hop = f < L ? 0 : 0.03 * Math.max(0, Math.exp(-(f - L) / 2.5) * Math.cos((f - L) * 0.9)); o.fly = f < L ? 0.25 * a : 0; o.neck = -0.03; /* (his hair stays clear of the text) */ o.sq = f < L ? 0.015 * a : ring(f, L, -0.12, 4, 0.7); o.look = [T(f, [[60, 0], [63, 0.7], [70, 0.7]]), 0]; o.turn = T(f, [[60, 0], [65, 0.2]]); o.blush = 1.1; o.tilt = swing(f, L, 0.07, 5, 0.6); return car();
  }
  if (id === 3) {                     // THE FIGHT: thump = a lid falls; the other eye pushes with its whole brow; the head sinks, jumps up again ... and goes
    const [A, B, C, D, E] = TH, J = BEAT.jump; o.eyeK = T(f, [[70, 0.25], [A, 0.25], [A + 3, 0.45], [C, 0.4], [C + 2, 0.15], [J, 0.15], [J + 2, 0.95], [D, 0.9], [D + 5, 0.3], [E, 0.2]]); o.pupil = T(f, [[J, 1], [J + 2, 0.62], [D, 0.7], [E, 1]]);
    o.lidL = T(f, [[70, 0.42], [A - 1, 0.52], [A + 1.5, 1], [B - 2.5, 1], [B, 0.3], [C - 1, 0.42], [C + 1.5, 1], [J - 0.5, 1], [J + 1.2, 0], [D, 0.06], [D + 4, 0.62], [E - 1, 0.68], [E + 2, 1]]); o.lidR = T(f, [[70, 0.4], [A, 0.5], [A + 2, 0.12], [B - 0.5, 0.2], [B + 1.5, 1], [C - 2, 0.98], [C - 0.5, 0.55], [C + 1.5, 0.74], [J - 0.5, 0.76], [J + 1.2, 0], [D, 0.06], [D + 3, 0.5], [E - 1, 0.55], [E + 2, 0.76]]);
    o.bR = 15 * win(f, A, B + 1, 3, 2); o.bL = 15 * win(f, B, C + 1, 3, 2); o.brow = T(f, [[70, 4], [C, 4], [C + 2, -2], [J, -2], [J + 2, 15], [D, 14], [E, 5]]); o.worry = 5;
    o.pitch = T(f, [[70, 0], [C - 1, 0.05], [C + 2, 0.5], [J, 0.5], [J + 2, -0.28], [D, -0.1], [E, 0.15], [101, 0.4]]); o.neck = T(f, [[C - 1, 0], [C + 2, -0.05], [J, -0.055], [J + 2, 0.05], [D, 0.035], [E, 0], [101, -0.02]]); o.sq = ring(f, J + 1, 0.05, 3, 0.9) + ring(f, A, -0.02, 2, 0.9) + ring(f, B, -0.02, 2, 0.9);
    o.tilt = T(f, [[70, 0.02], [A, 0.02], [A + 3, -0.09], [B, -0.07], [B + 3, 0.1], [C, 0.08], [C + 3, 0.02], [J, 0.02], [J + 2, 0], [D, 0], [E, -0.07], [101, -0.17]]); o.lean = T(f, [[E - 1, 0], [101, -0.035]]); o.look = [0, T(f, [[70, 0.1], [C + 2, 0.5], [J, 0.4], [J + 2, 0]])]; o.mouth = f < C ? "crook" : f < J ? "flat" : f < D + 2 ? "o" : "wobble"; o.mk = f >= J && f < D + 2 ? 0.7 : 1; o.blush = 0.9; o.turn = T(f, [[70, 0.04], [E, 0], [101, -0.1]]); return car();
  }
  if (id === 4) {                     // GONE
    const L = BEAT.cheek; asleep(o, f, smooth((f - L + 2) / 3)); o.lean = REST * leanK(f); o.press = f < L - 1 ? 0 : clamp01((f - L + 1) / 2) + ring(f, L + 1, 0.3, 3, 0.9); o.tilt = f < L ? -0.17 - 0.05 * (f - 101) / 3 : -0.1 + ring(f, L, -0.08, 4, 0.8); o.sq += ring(f, L, -0.05, 4, 0.8); o.mouth = f < L ? "wobble" : f < 113 ? "crook" : "smile"; o.mk = f < L ? 1 : f < 113 ? 0.6 : 0.35; return car();
  }
  if (id === 6) {                     // one eye: FULL? ... and shut again
    asleep(o, f); const k = win(f, BEAT.peek, BEAT.shut2, 3, 5); o.lidR = 1 - 0.92 * k; o.eyeK = 0.5 * k; o.bR = 13 * k; o.look = [0.1 * k, -0.9 * k]; if (k > 0.3) { o.mouth = "flat"; o.mk = 0.7; } o.lean += SWAY(f); return car();
  }
  if (id === 7) { asleep(o, f); o.lean += SWAY(f); o.tilt += 0.5 * rockAt(f - 7); o.mk = 0.7; return car(); }
  if (id === 15) {                    // cosy: a look at the road with half an eye ... good night
    asleep(o, f); const k = win(f, BEAT.eye3, BEAT.shut3, 5, 8); o.lidL = 1 - 0.42 * k; o.lidR = 1 - 0.55 * k; o.look = [0.8 * k, 0.05]; o.mk = 0.4 + 0.5 * k; o.brow = 4 + 4 * k; o.lean += SWAY(f); return car();
  }
  if (id === 17) {                    // you too? ... and he is off again
    asleep(o, f); const k = win(f, BEAT.eye4 - 2, BEAT.shut4, 4, 7); o.lidL = 1 - 0.8 * k; o.lidR = 1 - 0.92 * k; o.eyeK = 0.25 * k; o.bR = 9 * k; o.brow = 4 + 5 * k; o.look = [0.12 * k, 0]; if (k > 0.3) { o.mouth = "half"; o.mk = 1; } o.lean += SWAY(f); return car();
  }
  if (id === 18) {                    // it stops: PING
    if (f < BEAT.awake) { asleep(o, Math.min(f, BEAT.stop)); return car(); } const g = f - BEAT.awake, k = clamp01((g + 1) / 2); o.lean = REST * leanK(f); o.eyeK = 0.2 + 0.72 * k; o.pupil = 0.8 + 0.12 * clamp01(g / 8); o.wet = 0.35; o.brow = 13; o.mouth = g < 5 ? "o" : "grin"; o.mk = g < 5 ? 0.7 : 1; o.sq = ring(f, BEAT.awake + 1, 0.09, 4, 0.8); o.hop = 0.05 * Math.max(0, Math.sin(Math.min(Math.PI, (g / 7) * Math.PI))); o.neck = 0.02 * k; o.shrug = 0.02; o.blush = 1.2; o.look = [T(f, [[793, 0], [795, 0.8], [799, 0.8], [802, 0]]), 0]; o.turn = T(f, [[792, 0], [796, 0.22], [799, 0.22], [803, 0]]); o.fly = 0.7 * win(f, BEAT.awake - 1, BEAT.awake + 7, 1, 5); return car();
  }
  asleep(o, f); if (id !== 16) o.lean += SWAY(f); return car();
};
/** MINI-BEAN on his raft: thrown about ... then the smoothest ride of his life */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "inner" }), r = raftAt(f), k = smooth((f - 540) / 18), L = LOCK[RAFT_I]; o.lean = 0.6 * r.a; o.tilt = -0.5 * r.a; o.eyeK = 0.6 * (1 - k) + 0.1; o.pupil = 0.8 + 0.2 * k; o.brow = 11 * (1 - k) + 6; o.worry = 9 * (1 - k); o.mouth = f < L ? "wobble" : f < BEAT.rhythm ? "o" : "grin"; o.mk = f >= L && f < BEAT.rhythm ? 0.5 : 1; o.blush = 0.8 + 0.4 * k;
  o.look = [T(f, [[478, 0], [488, 0.8], [496, 0.8], [501, -0.8], [512, -0.8], [517, 0.7], [530, 0.7], [540, -0.5], [550, 0], [584, 0]]), T(f, [[478, 0], [488, 0.4], [540, 0.4], [548, 0]])]; o.turn = 0.28 * o.look[0]; o.aR = o.aL = [0.03 * (1 - k) + 0.01, 0.045 * (1 - k)]; if (f > BEAT.rhythm + 4) { o.happy = 1; o.lidL = o.lidR = 0; } o.sq = 0.03 * (1 - k) * Math.sin(f * 0.7); return o;
};
/** the two sleepers, the researcher */
const labAct = (w: "gran" | "biz" | "res", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id;
  if (w === "res") { o.mouth = "smile"; o.mk = 0.9; o.brow = 6; o.look = [T(f, [[246, 0], [252, 0], [255, -0.85], [262, -0.85], [265, 0.85], [272, 0.85], [276, 0]]), 0.02]; o.turn = 0.32 * T(f, [[246, 0], [251, 0], [257, -1], [262, -1], [267, 1], [272, 1], [278, 0]]); o.tilt = T(f, [[246, 0.03], [257, -0.05], [267, 0.06], [280, 0]]); if (f > 275) { o.mouth = "grin"; o.brow = 10; } o.lean = 0.02 * Math.sin((f - 246) * 0.17); return o; }
  if (id === 8) { o.look = [w === "gran" ? -0.5 : 0.5, -0.05]; o.brow = 7 + 5 * win(f, BEAT.adults, 285, 3, 2); o.mouth = f < BEAT.adults ? "flat" : "grin"; o.mk = 0.9; o.look = f < BEAT.adults ? o.look : [0, 0]; o.tilt = 0.04 * Math.sin(f * 0.15 + (w === "gran" ? 1 : 0)); return o; }
  if (id === 9 && w === "biz") { // the bed stands still: wide awake, she stares at the ceiling ... a look across ... back to the ceiling
    const s = win(f, BEAT.side, BEAT.back, 3, 3); o.eyeK = 0.5; o.pupil = 0.72; o.look = [0.9 * s, -0.92 * (1 - s) + 0.05 * s]; o.turn = 0.3 * s; o.pitch = -0.14 * (1 - s); o.brow = 7 + 3 * s; o.worry = 5; o.mouth = f < BEAT.side ? "flat" : "wobble"; o.mk = 1; o.blush = 0.3; o.tilt = 0.05 * s; return o; }
  if (id === 9) { const r = bedRock(f), a = T(f, [[285, 0.05], [293, 0.05], [BEAT.half, 0.55], [BEAT.asleep - 3, 0.6], [BEAT.asleep, 1]]); o.lean = r; o.tilt = 0.5 * bedRock(f - 4); lids(o, a); o.eyeK = 0.3 * (1 - a); o.brow = 9 - 6 * a; o.look = [0, -0.2]; o.mouth = f < 294 ? "o" : f < BEAT.asleep ? "half" : "smile"; o.mk = f < 294 ? 0.5 : 0.7; o.blush = 0.8 + 0.5 * a; o.sq = f > BEAT.asleep ? 0.012 * Math.sin((f - BEAT.asleep) * 0.123) : 0; return o; }
  if (id === 10) { const r = bedRock(f); o.lean = r; o.tilt = 0.5 * bedRock(f - 4) + swing(f, BEAT.bottom, 0.05, 5, 0.6); lids(o, 1); o.brow = 5; o.mouth = "smile"; o.mk = 0.7; o.blush = 1.3; o.fly = f < BEAT.bottom ? 0.5 * smooth((f - 352) / 20) : 0; o.sq = f < BEAT.bottom ? 0.02 * smooth((f - 352) / 20) : ring(f, BEAT.bottom, -0.07, 4, 0.7); return o; }
  if (w === "gran") { // fresh as the morning: he knows them all
    if (id === 11) { const i = Math.max(0, Math.min(3, Math.floor((f - BEAT.pic + 1) / 5))), sd = [-0.8, -0.35, 0.35, 0.8][i]; o.look = [f < BEAT.pic - 2 ? 0 : f < 432 ? sd : 0, f < BEAT.pic - 2 || f > 432 ? 0 : -0.75]; o.turn = f > 432 ? 0 : 0.2 * sd; o.pitch = f < 412 || f > 433 ? 0 : -0.16; o.brow = 10; o.eyeK = 0.25; o.mouth = f < 414 ? "smile" : "grin"; o.mk = 1; o.blush = 1.2; o.tilt = 0.05 * sd; if (f > 433) o.happy = 1; return o; }
    o.mouth = "grin"; o.mk = 1; o.brow = 8; o.blush = 1.2; const s = win(f, 448, 458, 3, 3); o.look = [-0.85 * s, 0]; o.turn = -0.22 * s; o.happy = f > 459 ? 1 : 0; o.tilt = 0.04 * Math.sin((f - 439) * 0.3); o.sq = 0.01 * Math.sin((f - 439) * 0.45); return o; }
  // she turns the one card round and round
  const n = WRONG.filter((t) => f >= t).length; o.eyeK = 0.35; o.pupil = 0.8; o.lidL = 0.4; o.lidR = 0.34; o.worry = 9; o.brow = 4; o.blush = 0.2; o.look = [T(f, [[439, 0.1], [446, 0.1], [449, -0.3], [457, 0.2], [462, -0.2], [472, 0], [478, 0]]), T(f, [[439, -0.8], [470, -0.8], [474, 0.1]])]; o.pitch = -0.12; o.tilt = [0.04, -0.09, 0.09, -0.06][n]; o.mouth = n < 3 ? "wobble" : "frown"; o.mk = 1; for (const t of WRONG) o.sq += ring(f, t + 5, -0.02, 3, 0.8); return o;
};
/** ordinary blinks (hook = hook clock) */
const BL: Partial<Record<Who, number[]>> = { res: [250, 263, 279], gran: [276, 409, 441, 452], biz: [281, 292, 336, 442, 465], mini: [484, 498, 514, 536] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : labAct(who, f); if (!o.on) return o;
  const g = clockOf(f), hk = hookSide(f), E = SHOTS[0].b;
  for (const h of HOPS) if (h.w === who && (hk ? h.f < E : h.f >= E)) { const [a, b] = hk ? [C0, E] : cutAt(h.f + h.n); if (g < a || g >= b) continue; const q = hopA(g, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { if (hk !== p < E) continue; const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.205, 0.056], TELL_SCR: [number, number, number] = [0.5, 0.8, 0.056];
export const BUB_WIN: [number, number] = [718, 776], TELL_WIN: [number, number] = [747, 776];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 3, BEAT.labelsOff, 4), bob: f > 754 && f < 776 ? Math.abs(Math.sin(((f - 754) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };
/** the big labels of the middle [text, from, settled, hold until, x, y (centre, share of the frame), cap height share, fill] */
export const LABELS: { s: string; f0: number; key: number; hold: number; x: number; y: number; cap: number; fill: string; edge: string; rot: number }[] = [
  { s: "FASTER!", f0: BEAT.bottom - 3, key: BEAT.bottom + 1, hold: 407, x: 0.52, y: 0.151, cap: 0.05, fill: "#ffffff", edge: "#ff5a6a", rot: -4 },
];

// ---------------- palette ----------------
export const CD_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  red: "#e8203a", redDk: "#a8123c", cream: "#fff0cf", creamDk: "#f0c890", gold: "#ffd23c", goldDk: "#f2a42c", wood: "#c8743a", woodHi: "#e89a54", woodDk: "#8a4326", mint: "#8fe6c8", coral: "#ff7d6a",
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
const X = (x: number): V3 => [x, 0, 0], LB = (x: number, z: number, y = 0): V3 => at(LAB, x, y, z), SE = (x: number): V3 => at(SEA, x, 0, 0);
/** THE HOOK camera (the hook clock): enormous, a little from below */
const HOOK_K: CK[] = [FR(C0, X(-0.35), 1.12, 0.625, 40, 0, { cy: 1.22 }), FR(40, X(-0.35), 1.08, 0.627, 40, 0, { cy: 1.22, ease: "push" })];
const DUO = -0.05;
export const CAMS: Record<number, CK[]> = {
  2: [FR(40, X(-0.03), 2.07, 0.443, 44, 0, { cy: 0.95 }), FR(70, X(-0.03), 2.0, 0.438, 44, 0, { cy: 0.95, ease: "push" })],
  3: [FR(70, X(-0.44), 1.08, 0.48, 40, 0, { cy: 1.2 }), FR(101, X(-0.45), 1.0, 0.48, 40, 0, { cy: 1.2, ease: "push" })],
  4: [FR(101, X(DUO), 1.72, 0.46, 40, 0, { cy: 1.2 }), FR(105, X(DUO), 1.66, 0.46, 40, 0, { cy: 1.2, ease: "hit" }), FR(123, X(DUO), 1.64, 0.46, 40, 0, { cy: 1.2, ease: "lin" })],
  5: [FR(123, X(DUO), 1.74, 0.49, 40, 0, { cy: 1.1 }), FR(159, X(DUO), 1.64, 0.46, 40, 0, { cy: 1.1, ease: "push" })],
  6: [FR(159, X(-0.5), 1.12, 0.52, 40, 0, { cy: 1.2 }), FR(210, X(-0.5), 1.04, 0.52, 40, 0, { cy: 1.2, ease: "push" })],
  7: [FR(210, X(-0.02), 1.74, 0.4, 44, 0, { cy: 1.0 }), FR(246, X(-0.02), 1.74, 0.4, 44, 0, { cy: 1.0, ease: "push" })],
  8: [FR(246, LB(0, RES_Z), 1.6, 0.42, 40, 0, { cy: 2.6 }), FR(285, LB(0, RES_Z), 1.54, 0.42, 40, 0, { cy: 2.6, ease: "push" })],
  9: [FR(285, LB(0, BEDS.z, BEDS.piv), 1.78, 0.325, 30, 0, { cy: 3.7, hy: 1.41 }), FR(347, LB(0, BEDS.z, BEDS.piv), 1.74, 0.325, 30, 0, { cy: 3.7, hy: 1.41, ease: "push" })],
  10: [FR(347, at(DEEP, 0, BEDS.piv, 0), 1.44, 0.505, 30, 0, { cy: 3.2, hy: 1.41 }), FR(407, at(DEEP, 0, BEDS.piv, 0), 1.36, 0.505, 30, 0, { cy: 3.1, hy: 1.41, ease: "push" })],
  11: [FR(407, LB(0.42, -1.2), 1.26, 0.465, 40, 0, { cy: 1.3, hy: 1.41 }), FR(439, LB(0.42, -1.2), 1.2, 0.465, 40, 0, { cy: 1.3, hy: 1.41, ease: "push" })],
  12: [FR(439, LB(0, -1.2), 1.66, 0.475, 40, 0, { cy: 1.3, hy: 1.41 }), FR(478, LB(0, -1.2), 1.6, 0.475, 40, 0, { cy: 1.3, hy: 1.41, ease: "push" })],
  13: [FR(478, SE(0), 1.86, 0.31, 40, 0, { cy: 2.2, hy: 1.75 }), FR(525, SE(0), 1.78, 0.31, 40, 0, { cy: 2.2, hy: 1.75, ease: "push" })],
  14: [FR(525, SE(0), 1.82, 0.31, 40, 0, { cy: 2.2, hy: 1.75 }), FR(584, SE(0), 1.88, 0.31, 40, 0, { cy: 2.3, hy: 1.75, ease: "push" })],
  15: [FR(584, X(DUO), 1.67, 0.46, 40, 0, { cy: 1.2 }), FR(638, X(DUO), 1.63, 0.46, 40, 0, { cy: 1.2, ease: "push" })],
  17: [FR(715, X(DUO), 1.67, 0.51, 40, 0, { cy: 1.2 }), FR(777, X(DUO), 1.63, 0.51, 40, 0, { cy: 1.2, ease: "push" })],
  18: [FR(777, X(DUO), 1.66, 0.47, 40, 0, { cy: 1.2 }), FR(BEAT.awake, X(DUO), 1.66, 0.47, 40, 0, { cy: 1.2, ease: "lin" }), FR(804, X(DUO), 1.62, 0.47, 40, 0, { cy: 1.2, ease: "push" })],
};
/** THE PULL-OUT (shot 16): up through the roof, back and back, the wooden edge ... LANDING on the whole cradle at BEAT.cradle, then a breath of drift */
export const PULL = { d1: 119, el1: 0.36, look: [-0.9, 2.6, -5] as V3 };
const pullCam = (f: number): Cam => {
  const A = FR(638, X(DUO), 1.63, 0.46, 40, 0, { cy: 1.2 }), d0 = A.pos[2], v = clamp01((f - 639) / (BEAT.cradle - 639)), u = v * v * v * (v * (6 * v - 15) + 10), e = 0.35 * smooth(v) + 0.65 * u, d = Math.exp(Math.log(d0) + (Math.log(PULL.d1) - Math.log(d0)) * e) * (1 - 0.02 * smooth((f - BEAT.cradle) / 21));
  const el = T(f, [[638, 0], [644, 0.02], [660, 0.42], [674, 0.54], [BEAT.cradle, PULL.el1], [715, PULL.el1]]), w = clamp01((d - d0) / (PULL.d1 - d0)), lk: V3 = [DUO + (PULL.look[0] - DUO) * Math.sqrt(w), A.look[1] + (PULL.look[1] - A.look[1]) * w + 0.5 * win(f, 640, 668, 10, 14), PULL.look[2] * Math.pow(w, 0.7)];
  return { pos: [lk[0], lk[1] + (A.pos[1] - A.look[1]) * (1 - w) + Math.sin(el) * d, lk[2] + Math.cos(el) * d], look: lk, fov: 40, roll: 0 };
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
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...(hookSide(f) ? camKey(HOOK_K, clockOf(f)) : id === 16 ? pullCam(f) : camKey(CAMS[id], f)), roll: rollAt(f) });
export const camAt = (id: number, f0: number): Cam => {
  let c = camPlain(id, f0); const hk = hookSide(f0), f = clockOf(f0), dist = len(sub(c.look, c.pos)); let s = 0; if (id === 2 && !hk && f < BEAT.land) { const y = carAt(f).y; c = { ...c, pos: at(c.pos, 0, y, 0), look: at(c.look, 0, y, 0) }; }   // the lens falls with the car
  for (const e of EVENTS) { const d = f - e.f; if (e.id !== "CARSTOPS" && e.in.includes(hk ? 1 : id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.2, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = SHOTS[id - 1]; if (s.place === "land") return id === 16 ? { cInf: 0.0002 * (1 - smooth((f - 645) / 15)), focus: f < 660 ? [0, HEAD_Y, 0] : [0, 0, -5] } : { cInf: 0.00045, focus: [0, HEAD_Y, 0] };
  if (s.place === "lab") return { cInf: 0.0003, focus: id === 9 ? at(LAB, 0, 1.2, BEDS.z) : at(LAB, 0, 1.3, id === 8 ? RES_Z : -1.25) }; if (s.place === "deep") return { cInf: 0.0003, focus: at(DEEP, 0, 1.2, 0) }; return { cInf: 0.0002, focus: at(SEA, 0, 1.7, WZ(RAFT_I) - 0.26) };
};
