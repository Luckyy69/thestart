// "The cold side of the pillow" (PillowShort). Falling asleep goes with a fall in core body temperature; the head warms the pillow. Bean Stories short, timed to words.ts.
// TOTAL 810 frames (27 s); the mix is exactly MIX_SAMPLES = 1296000 samples at 48 kHz.
//
// THE PICTURE IDEA: YOUR PILLOW HAS TWO SIDES, AND ONE OF THEM IS ON HOLIDAY. HOT SIDE (coral, exhausted, sweatband, towel) and COLD SIDE (ice blue, square sunglasses). Every flip = shift change: the whole world (one giant tile, coral heat on one
//   face, ice-blue lagoon on the other) turns over. RUNNING JOKE: HOT SIDE gets a BREAK of 5 SEC in the snow beside the yak.
//   LAST LAUGH: COLD SIDE warms up, knocks from above; HOT SIDE turns his sign to CLOSED; the pillow flips itself, BEAN and all = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, flipAt (the pillow's turn a, the world's turn w, the height U), pillowsAt, yaksAt, foxAt, portraitAt, levelAt, lampAt, signAt ..., EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/pillow/cues.mjs [out.json]`.
// PLACES (metres): BED (0), SNOW (60) = the world beneath the pillow, RAFT (120), CTRL (180) = the control room of the body, DORM (240) = three beds.
// SAFETY + gates: projects/pillow-short/PILLOW_BRIEF.md (binding). The quilt is one flat smooth sheet; only its outer edges ever move.
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 810;
export const MIX_SAMPLES = 1296000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["THE COLD SIDE", false]], 96], [[["OF THE PILLOW", true]], 96]];
export const HOOK_OUT = 60, HOOK_TOP = 0.118, HOOK_X = 0.5;
export const HOOK_PULSE = [14];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 810 frames = 72 beats = 18 bars of 4/4 at 160 BPM; beat k starts at frame k * 11.25 = sample k * 18000 */
export const LOOP_N = 36, BEATS = 72;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  flip0: -9, edge0: 23, BOOM: WF.boom, melt: 53, cold: 67, lift: 71, wink: 79, snow: 83, hotLands: 89, hotSighs: 93,
  float: WF.why, lifts: 104, good: WF.good, weird: 152, lampOut: WF.weird, dive: 174,
  ctrl: WF.to, foxNods: 199, body: 221, steps: [227, 236, 242, 245, WF.down] as const, down: WF.down,
  head: WF.but, heater: 297, heaterOn: WF.heater, night: WF.and2, warm: 353, pink: [353, 361, 373, 381] as const, glassesOff: WF.pillow2, bandOn: 387, hotStares: 392,
  so: 404, crouch: 411, flip: 416, turns: [422, 430, 438] as const, land: 443, brain: 447, foxWakes: 449, foxThinks: 461, finally: WF.finally, leap: 499, bedtime: WF.bedtime, rows: [509, 512, 515, 518] as const, yakNods: 524,
  raft: WF.thats, wave: 552, raft2: WF.feels, jump: 607, splash: 618, picky: WF.youre, peek: 655, sucked: 663, over: WF.youre2, hotBack: 671, sign: WF.overheating,
  has: WF.has2, flipA: 709, flipB: 713, flipC: 717, bubble: WF.happened, tell: WF.tell, mist: 745, coral: 757, stares: 763, knocks: [765, 768, 771] as const, labelsOff: 772,
  hatch: 774, hatchIn: 779, closed: 782, closedOn: 786, argue: 789, rumble: 796, self: 799, launch: 801, endF: TOTAL,
} as const;

export type Look = "hot" | "cold" | "aurora" | "lamp" | "moon" | "snow" | "snowNight" | "ctrl" | "ctrlOff" | "heater" | "raft";
export type Place = "bed" | "snow" | "raft" | "ctrl" | "dorm";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 67, "hot", "bed"),              // THE HOOK: in the middle of the huge flip; BOOM: cold
  S(2, 67, 83, "cold", "bed"),            // The COLD side: he lifts his sunglasses
  S(3, 83, 101, "snow", "snow"),          // beneath the pillow: HOT SIDE drops into his break
  S(4, 101, 152, "aurora", "bed"),        // SO good: the whole bed unit floats, a small aurora
  S(5, 152, 186, "lamp", "bed"),          // the weird part: the lamp goes out by itself; under the edge
  S(6, 186, 221, "ctrl", "ctrl"),         // to fall asleep: the night watch
  S(7, 221, 273, "ctrl", "ctrl"),         // cool DOWN: the steps
  S(8, 273, 324, "moon", "bed"),          // a little HEATER
  S(9, 324, 353, "moon", "bed"),          // all night: the time lapse
  S(10, 353, 404, "moon", "bed"),         // warming up your PILLOW: COLD becomes HOT
  S(11, 404, 447, "hot", "bed"),          // THE GIANT DOUBLE FLIP through both worlds
  S(12, 447, 480, "ctrl", "ctrl"),        // your brain goes ...
  S(13, 480, 520, "ctrl", "ctrl"),        // FINALLY! BEDTIME!
  S(14, 520, 534, "snowNight", "snow"),   // the yak nods off standing
  S(15, 534, 588, "raft", "raft"),        // the pillow raft, the yak's flag
  S(16, 588, 633, "raft", "raft"),        // feels so GOOD: from the front, over a step
  S(17, 633, 668, "snow", "snow"),        // not picky: HOT SIDE has settled down perfectly ... and is sucked up
  S(18, 668, 706, "hot", "bed"),          // OVERHEATING
  S(19, 706, 743, "moon", "dorm"),        // happened to you: three beds, three flips
  S(20, 743, 772, "moon", "bed"),         // THE LAST LAUGH: COLD SIDE warms up again, knocks
  S(21, 772, 798, "snow", "snow"),        // CLOSED
  S(22, 798, TOTAL, "hot", "bed"),        // the pillow flips itself = frame 0
];
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = { 1: 0.805, 2: 0.805, 3: 0.8, 4: 0.805, 5: 0.805, 6: 0.805, 7: 0.805, 8: 0.805, 9: 0.8, 10: 0.805, 11: 0.8, 12: 0.805, 13: 0.805, 14: 0.805, 15: 0.805, 16: 0.805, 17: 0.805, 18: 0.805, 19: 0.8, 20: 0.79, 21: 0.79, 22: 0.79 };
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id]]);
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
/** a smooth curve THROUGH the keys (it never stops at a key in the middle of a move; monotone between them) */
export const spl = (f: number, K: number[][]): number => {
  const n = K.length; if (f <= K[0][0]) return K[0][1]; if (f >= K[n - 1][0]) return K[n - 1][1];
  let i = 0; while (f >= K[i + 1][0]) i++; const sl = (j: number) => (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]);
  const tg = (j: number) => { if (j === 0 || j === n - 1) return 0; const a = sl(j - 1), b = sl(j); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const h = K[i + 1][0] - K[i][0], u = (f - K[i][0]) / h, u2 = u * u, u3 = u2 * u; return K[i][1] * (2 * u3 - 3 * u2 + 1) + tg(i) * h * (u3 - 2 * u2 + u) + K[i + 1][1] * (3 * u2 - 2 * u3) + tg(i + 1) * h * (u3 - u2);
};
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
export const swing = (f: number, f0: number, a: number, d = 6, w = 0.5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.sin((f - f0) * w));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const C0 = 0, hookSide = (_f: number) => false;
/** THE LOOP CLOCK: the last shot runs on into frame 0 */
export const clockOf = (f: number) => (f >= 798 ? f - TOTAL : f);
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
export const cutAt = (f: number, _id?: number): [number, number] => { const s = shotAt(f); return [s.a, s.b]; };
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
export const whip = (f: number, f0: number, d: number, an = 0.12, ov = 0.1) => { const u = (f - f0) / d; return u <= 0 ? 0 : u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.6) * Math.cos((f - f0 - d) * 0.85); };
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const pop = (f: number, f0: number, d = 5) => (f < f0 ? 0 : k1(f, [[f0 - 0.5, 0], [f0 + d * 0.5, 1.18], [f0 + d * 0.8, 0.95], [f0 + d, 1]]));

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const BED: V3 = [0, 0, 0], SNOW: V3 = [60, 0, 0], RAFT: V3 = [120, 0, 0], CTRL: V3 = [180, 0, 0], DORM: V3 = [240, 0, 0];
export const originOf = (p: Place): V3 => ({ bed: BED, snow: SNOW, raft: RAFT, ctrl: CTRL, dorm: DORM })[p];
/** THE PILLOW: half width, half height, thickness, its middle above BEAN's base */
export const PIL = { w: 0.57, h: 0.62, t: 0.2, y: 1.57, z: -0.25 };
/** the height of the two-faced world up there */
export const PAGE_Y = 7.4;
/** the BEDTIME button in the control room (from CTRL) */
export const BTN: V3 = [6, 1.92, -0.55];

// ================================================================ THE FLIPS ================================================================
/** a = the pillow's half turns (even = COLD SIDE in front, odd = HOT SIDE in front), w = the same for the giant tile of the world, U = how high the pillow, BEAN and the quilt are (m), air 0..1 */
export type Flip = { a: number; w: number; U: number; air: number };
const hookFlip = (c: number): Flip => ({
  a: spl(c, [[-9, -1], [-5, -0.985], [0, -0.87], [12, -0.72], [23, -0.5], [31, -0.27], [39, -0.07], [45, 0]]) + (c > 45 ? ring(c, 45, 0.018, 3, 1.1) : 0),
  w: spl(c, [[-6, -1], [0, -0.93], [10, -0.78], [20, -0.48], [29, -0.14], [36, 0]]),
  U: spl(c, [[-10, 0], [-9, -0.03], [-8, 0], [-4, 3.6], [0, 5.5], [12, 6.1], [26, 5.9], [35, 4.2], [41, 1.4], [45, 0]]),
  air: smooth((c + 9) / 5) * (1 - smooth((c - 40) / 5)),
});
export const flipAt = (f: number): Flip => {
  const id = shotAt(f).id;
  if (id === 1 || id === 22) return hookFlip(clockOf(f));
  if (id === 11) { const c = f; return {
    a: spl(c, [[411, -1], [415, -1.05], [418, -0.95], [424, -0.2], [431, 0.95], [438, 1.88], [443, 2]]) + (c > 443 ? ring(c, 443, 0.018, 3, 1.1) : 0),
    w: spl(c, [[417, -1], [421, -0.9], [426, 0], [432, 1], [438, 2]]),
    U: spl(c, [[411, 0], [415, -0.03], [416, 0], [420, 3.0], [425, 6.0], [431, 6.6], [436, 5.4], [440, 2.2], [443, 0]]), air: smooth((c - 415) / 4) * (1 - smooth((c - 439) / 4)) }; }
  if (id === 4) { const u = smooth((f - 102) / 12); return { a: 0, w: 0, U: 0.3 * u + 0.035 * Math.sin((f - 108) * 0.17) * smooth((f - 112) / 10) + ring(f, 114, 0.03, 6, 0.4), air: 0.45 * u }; }
  if (id === 18) return { a: -1, w: 0, U: 0.1 * Math.max(0, Math.sin(clamp01((f - 668) / 4) * Math.PI)) , air: 0 };
  if (id === 9 || id === 10) return { a: 0, w: 0, U: 0, air: 0 };
  if (id === 20) return { a: 0, w: 0, U: BEAT.knocks.reduce((s, k) => s + 0.028 * Math.abs(Math.sin(clamp01((f - k) / 3) * Math.PI)), 0), air: 0 };
  return { a: 0, w: 0, U: 0, air: 0 };
};
/** how hot the world looks 0 (ice blue) .. 1 (coral) */
export const heatAt = (f: number): number => {
  const id = shotAt(f).id, F0 = flipAt(f);
  if (id === 1 || id === 22) return 1 - smooth((F0.w + 0.72) / 0.44);
  if (id === 11) return 0.5 - 0.5 * Math.cos(F0.w * Math.PI);
  if (id === 9) return 0.16 * smooth((f - 324) / 29); if (id === 10) return spl(f, [[353, 0.16], [361, 0.3], [373, 0.55], [383, 1]]);
  if (id === 18) return smooth((f - 667) / 5); if (id === 20) return 0.72 * smooth((f - 745) / 24); return 0;
};
/** the bedside lamp 0..1 (it goes out by itself in one dip and a click) */
export const lampAt = (f: number): number => { const id = shotAt(f).id; return id === 5 ? k1(f, [[158, 1], [159.5, 0.45], [161, 0.8], [162.5, 0.7], [164, 0]]) : 0; };
export const lookMix = (f: number): [Look, Look, number] => {
  const s = shotAt(f), id = s.id;
  if (id === 1 || id === 11 || id === 22) return ["cold", "hot", heatAt(f)]; if (id === 5) return ["moon", "lamp", lampAt(f)]; if (id === 8) return ["moon", "heater", heaterAt(f).k]; if (id === 9 || id === 10 || id === 20) return ["moon", "hot", heatAt(f)];
  if (id === 13) return ["ctrl", "ctrlOff", rowsOff(f)]; if (id === 18) return ["cold", "hot", heatAt(f)]; return [s.look, s.look, 0];
};
export const duskAt = (f: number): number => (["moon", "snowNight", "ctrlOff"].includes(shotAt(f).look) ? 1 : 0);

// ================================================================ THE PILLOW ================================================================
export type PMouth = "smile" | "grin" | "o" | "flat" | "wobble" | "frown" | "half" | "tight";
/** heat 0..1 (ice .. coral); gl = the sunglasses 0 / 1, gy / gx / gr where they are (units; + up), mist 0..1; band = the sweatband 0..1 (it drops on), towel; cy = the middle of the face (units), fs = its size */
export type Face = { heat: number; gl: number; gy: number; gr: number; mist: number; band: number; towel: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: PMouth; mk: number; cheek: number; sweat: number; happy: number; eyeK: number; pupil: number; cy: number; fs: number; turn: number };
const FC = (o: Partial<Face> = {}): Face => ({ heat: 0, gl: 1, gy: 0, gr: 0, mist: 0, band: 0, towel: 0, look: [0, 0], lid: 0.3, brow: 0, worry: 0, mouth: "smile", mk: 0.8, cheek: 0, sweat: 0, happy: 0, eyeK: 0, pupil: 1, cy: 0.375, fs: 1, turn: 0, ...o });
const FH = (o: Partial<Face> = {}): Face => FC({ heat: 1, gl: 0, band: 1, towel: 1, lid: 0.45, sweat: 1, mouth: "flat", worry: 0.6, ...o });
/** p = its middle (world); s; a = half turns; tilt = leaning back (rad, + = the top away from us); ry, rz; sq */
export type Pil = { p: V3; s: number; a: number; tilt: number; ry: number; rz: number; sq: number; hot: Face; cold: Face };
const SOLO = { cy: 0.05, fs: 1.42 };
/** the tired breath of HOT SIDE */
const puffy = (o: Face, f: number, k = 1) => { const p = 0.5 + 0.5 * Math.sin(f * 0.42); o.cheek = 0.75 * p * k; };
export const pillowsAt = (f: number): Pil[] => {
  const id = shotAt(f).id, F0 = flipAt(f), P = shotAt(f).place, base = (o: Partial<Pil> = {}): Pil => { const back = 0.66 * Math.abs(Math.sin(F0.a * Math.PI)); return { p: [0, PIL.y + F0.U, PIL.z - back], s: 1, a: F0.a, tilt: 0.1, ry: 0, rz: 0, sq: 0, hot: FH(), cold: FC(), ...o }; };
  if (id === 1 || id === 22) {
    const c = clockOf(f), q = base({ rz: 0.05 * Math.sin((c + 4) * 0.13) * F0.air }), hot = q.hot, cold = q.cold; hot.cy = 0.38; puffy(hot, c);
    hot.look = [k1(c, [[-12, 0], [-6, 0], [0, -0.5], [8, -0.5], [11, 0.6], [30, 0.6]]), k1(c, [[-12, 0], [-9, 0], [-4, 0.8], [30, 0.8]])]; hot.eyeK = 0.7 * smooth((c + 9) / 3); hot.lid = c < -9 ? 0.45 : 0.12; hot.mouth = c < -9 ? "flat" : "wobble"; hot.brow = 0.8 * smooth((c + 9) / 3); if (c > 6) { hot.mouth = "grin"; hot.worry = 0; }
    cold.brow = c > 45 ? 0.6 * smooth((c - 50) / 4) : 0.2; cold.mouth = c > 45 && c < 49 ? "tight" : "half"; q.sq = ring(c, 45, -0.1, 4, 0.9); return [q];
  }
  if (id === 2) { const q = base(), o = q.cold, u = whip(f, BEAT.lift, 6, 0.05, 0.12); o.gy = 0.17 * u; o.gr = -0.05 * u; o.lid = 0.32 + 0.6 * lidEnv(f, BEAT.wink, 1, 2, 1) * 0; o.look = [k1(f, [[67, 0], [73, -0.6], [77, 0]]), 0]; o.brow = 0.9 * u; o.mouth = "half"; o.mk = 1.1; o.eyeK = 0.2 * u; q.sq = ring(f, 67, 0.03, 4, 1) + ring(f, BEAT.lift + 4, 0.04, 4, 1); o.turn = 0.15 * Math.sin((f - 67) * 0.3); return [q]; }
  if (id === 4) { const q = base({ rz: 0.03 * Math.sin((f - 101) * 0.14) }), o = q.cold; o.mouth = f > 134 ? "grin" : "smile"; o.brow = 0.5 + 0.5 * win(f, 133, 146, 2, 4); o.gy = 0.05 * win(f, 120, 131, 3, 3); return [q]; }
  if (id === 5) { const q = base(), o = q.cold, e = smooth((f - BEAT.lampOut) / 2); o.brow = 1.1 * e; o.mouth = e > 0.5 ? "o" : "smile"; o.gy = -0.075 * smooth((f - 165) / 4); o.look = [0.85, 0]; o.lid = 0.1; o.eyeK = 0.3; q.sq = ring(f, BEAT.lampOut, 0.03, 4, 1); return [q]; }
  if (id === 8) { const h = heaterAt(f).k, q = base(), o = q.cold; o.heat = 0.14 * h; o.gy = -0.1 * smooth((f - 299) / 4); o.look = [k1(f, [[300, 0], [309, 0], [311, 0], [324, 0]]), 0.85]; o.lid = 0.1; o.eyeK = 0.6 * h; o.worry = h; o.brow = 0.4 + 0.6 * h; o.mouth = f > 303 ? "wobble" : "smile"; o.sweat = f > 312 ? 1 : 0; q.sq = ring(f, BEAT.heaterOn, 0.04, 4, 1); return [q]; }
  if (id === 9) { const q = base(), o = q.cold; o.heat = 0.14 + 0.2 * smooth((f - 324) / 29); o.mouth = f > 340 ? "flat" : "smile"; o.sweat = 1; o.gy = -0.035 * smooth((f - 338) / 10); o.worry = 0.5; q.rz = 0.02 * Math.sin(f * 0.4); return [q]; }
  if (id === 10) {
    const q = base(), o = q.cold, off = f - BEAT.glassesOff; o.heat = spl(f, [[353, 0.34], [361, 0.48], [373, 0.7], [383, 1]]); o.sweat = 1; o.worry = 0.9; o.mist = 0.75 * smooth((f - 356) / 8);
    o.gy = -0.035 - 0.12 * smooth((f - 359) / 5) - 0.04 * smooth((f - 370) / 4); o.gr = 0.08 * smooth((f - 362) / 6); o.look = [k1(f, [[353, 0], [364, 0], [366, -0.7], [371, -0.7], [373, 0]]), k1(f, [[353, 0], [364, 0.6], [372, 0.6], [376, 0], [404, 0]])]; o.eyeK = 0.5 * win(f, 372, 386, 3, 3); o.lid = f < 384 ? 0.2 + 0.25 * smooth((f - 361) / 8) : 0.35 + 0.17 * smooth((f - 392) / 8) - 0.0; o.brow = 0.6 * win(f, 372, 386, 3, 3);
    if (off >= 0) { o.gy -= 0.09 * off * off * 0.2; o.gr += 0.06 * off; if (off > 9) o.gl = 0; } o.mouth = f < 372 ? "wobble" : f < 384 ? "o" : "flat"; o.mk = 1; const b = clamp01((f - 384) / 3); o.band = b; o.towel = f > 389 ? 1 : 0; puffy(o, f, smooth((f - 384) / 6)); q.sq = ring(f, BEAT.bandOn, 0.06, 4, 0.95) + ring(f, BEAT.glassesOff, 0.04, 3, 1) + 0.012 * Math.sin(f * 0.42) - 0.03 * smooth((f - 390) / 8); return [q];
  }
  if (id === 11) { const q = base({ rz: 0.12 * Math.sin((f - 416) * 0.23) * F0.air }), o = q.hot; puffy(o, f, 0.6); const h = smooth((f - 407) / 3); o.lid = 0.5 * (1 - h); o.eyeK = 0.7 * h; o.brow = h; o.worry = 0.6 * (1 - h); o.mouth = h > 0.5 ? "grin" : "flat"; o.mk = 1; o.look = [0, k1(f, [[404, 0], [409, 0], [412, 0.7]])]; q.cold.mouth = "grin"; q.cold.brow = 0.8; q.sq = -0.06 * win(f, 411, 417, 3, 1) + ring(f, 443, -0.1, 3, 0.9); return [q]; }
  if (id === 18) { const q = base({ p: [0, PIL.y + F0.U - 0.4 * (1 - smooth((f - 667) / 3)), PIL.z] }), o = q.hot; puffy(o, f); o.look = [k1(f, [[668, 0], [676, 0], [679, 0], [690, 0], [692, 0]]), k1(f, [[668, 0.7], [674, 0.7], [677, -0.85], [686, -0.85], [689, 0]])]; o.eyeK = 0.7 * win(f, 667, 688, 1, 3); o.lid = 0.1 + 0.42 * smooth((f - 686) / 4); o.mouth = f < 690 ? "wobble" : "flat"; o.brow = 0.7 * win(f, 667, 688, 1, 3); q.sq = ring(f, BEAT.hotBack, -0.09, 4, 0.9); return [q]; }
  if (P === "dorm") return DORMS.map((d, i) => { const t = [BEAT.flipB, BEAT.flipA, BEAT.flipC][i], a = -1 + smooth((f - t) / 8), back = 0.62 * Math.abs(Math.sin(a * Math.PI)); const q: Pil = { p: at(DORM, d.p[0], d.p[1] + (PIL.y + 0.16 * Math.sin(clamp01((f - t) / 8) * Math.PI)) * d.s, d.p[2] + (PIL.z - back) * d.s), s: d.s, a, tilt: 0.1, ry: 0, rz: 0, sq: ring(f, t + 8, -0.08, 3, 0.9), hot: FH(), cold: FC({ mouth: "smile", brow: 0.3 }) }; puffy(q.hot, f + i * 4); if (i === 0) { q.cold.heat = 0.1 * smooth((f - 730) / 12); q.cold.mist = 0.2 * smooth((f - 732) / 10); } return q; });
  if (id === 20) { const q = base(), o = q.cold, k = smooth((f - BEAT.mist) / 9); o.heat = 0.1 + 0.8 * smooth((f - 746) / 20); o.mist = 0.2 + 0.75 * k; o.sweat = f > 752 ? 1 : 0; o.worry = 0.8 * smooth((f - 752) / 4); o.mouth = f < 750 ? "smile" : f < 762 ? "wobble" : "tight"; o.mk = 1; o.gy = -0.11 * smooth((f - 757) / 4); o.look = [0, 0]; o.lid = 0.18; o.eyeK = 0.35 * smooth((f - 760) / 3); o.brow = -0.6 * smooth((f - 762) / 2); o.cheek = 0.6 * smooth((f - 762) / 3); q.sq = BEAT.knocks.reduce((s, n) => s + ring(f, n, -0.035, 1.8, 1.3), 0); return [q]; }
  // ---- THE HOLIDAY: HOT SIDE in the snow
  if (id === 3) { const y = f < BEAT.hotLands ? 0.6 + 0.62 * (BEAT.hotLands - f) : 0.6, o = FH(SOLO), e = f - BEAT.hotLands, bl = smooth((f - BEAT.hotSighs) / 3); o.eyeK = 0.8 * (1 - bl); o.lid = 0.05; o.happy = bl > 0.5 ? 1 : 0; o.mouth = bl > 0.5 ? "grin" : "wobble"; o.worry = 1 - bl; o.brow = 0.8; o.sweat = bl > 0.5 ? 0 : 1; o.heat = 1 - 0.12 * bl; return [{ p: at(SNOW, -0.42, y + 0.06 * Math.abs(Math.sin(clamp01(e / 7) * Math.PI)) * (e > 0 ? 1 : 0), 0.1), s: 0.96, a: -1, tilt: 0.16, ry: 0.12, rz: 0.12 * (1 - smooth((f - 86) / 4)) - 0.04, sq: e < 0 ? 0.06 : ring(f, BEAT.hotLands, -0.17, 3.5, 0.85), hot: o, cold: FC() }]; }
  if (id === 14) { const o = FH({ ...SOLO, heat: 0.86, sweat: 0, lid: 1, happy: 0, mouth: "smile", mk: 1, worry: 0 }); return [{ p: at(SNOW, -0.62, 0.55, 0.15), s: 0.84, a: -1, tilt: 0.2, ry: 0.2, rz: -0.05, sq: 0.02 * Math.sin(f * 0.3), hot: o, cold: FC() }]; }
  if (id === 17) { const o = FH({ ...SOLO, heat: 0.84, sweat: 0, worry: 0 }), pk = smooth((f - BEAT.peek) / 2), up = Math.max(0, f - BEAT.sucked); o.happy = pk < 0.5 ? 1 : 0; o.lid = pk < 0.5 ? 0 : 0.0; o.mouth = pk < 0.5 ? "grin" : "wobble"; o.eyeK = pk; o.pupil = 1 - 0.3 * pk; o.look = [0, k1(f, [[655, 0], [658, 0], [660, -0.9]])]; o.brow = 0.3 + 0.7 * pk; o.worry = pk; o.turn = 0.35 * Math.sin((f - 633) * 0.2) * (1 - pk);
    return [{ p: at(SNOW, 0.0 + 0.012 * up * up, 0.59 - 0.05 * win(f, 659, 664, 3, 1) + 0.16 * up * up, 0.15), s: 0.96, a: -1, tilt: 0.22 * (1 - pk), ry: 0.12, rz: -0.06 + 0.04 * Math.sin((f - 633) * 0.2) * (1 - pk), sq: 0.025 * Math.sin((f - 633) * 0.4) * (1 - pk) + 0.12 * smooth(up / 2), hot: o, cold: FC() }]; }
  if (id === 21) {
    const o = FH({ ...SOLO, heat: 0.84, sweat: 0, worry: 0, happy: 0 }), n = smooth((f - 787) / 2), rb = smooth((f - BEAT.rumble) / 1.5); o.lid = f < 780 ? 0.05 : rb > 0.5 ? 0 : 0.55; o.eyeK = f < 779 ? 0.6 : 0.6 * rb; o.look = [k1(f, [[772, 0.6], [780, 0.6], [783, 0], [789, 0]]), k1(f, [[772, -0.8], [780, -0.8], [783, 0], [795, 0], [797, -0.9]])]; o.mouth = f < 780 ? "tight" : rb > 0.5 ? "o" : "half"; o.mk = 1.1; o.brow = 0.6; o.turn = 0.8 * Math.sin((f - 787) * 0.75) * n * (1 - rb);
    const c = FC({ ...SOLO, heat: 0.96, mist: 0.9, sweat: 1, gy: -0.17, look: [-0.5, 0.75], lid: 0.05, eyeK: 0.55, brow: -0.7, worry: 0, mouth: "tight" }), u = whip(f, 771, 7, 0, 0.1); c.cheek = f > 783 ? 0.9 : 0.3; c.brow = f > 783 ? 0.9 : -0.7; c.mouth = f > 783 && f < 788 ? "o" : "frown"; c.mk = 1; c.look = [k1(f, [[772, -0.6], [782, -0.5], [784, -0.7], [798, -0.7]]), 0.75]; c.turn = 0.35 * Math.sin((f - 789) * 0.9) * smooth((f - 789) / 2);
    return [{ p: at(SNOW, -0.5, 0.57, 0.15), s: 0.92, a: -1, tilt: 0.2, ry: 0.12, rz: -0.06, sq: 0.02 * Math.sin(f * 0.4) + ring(f, 787, 0.03, 4, 1), hot: o, cold: FC() }, { p: at(SNOW, 0.42, 2.6 + 1.15 * (1 - u) + 0.03 * Math.sin(f * 0.9) * smooth((f - 784) / 2), -1.08), s: 0.78, a: 0, tilt: -0.12, ry: -0.1, rz: 0.05 * Math.sin((f - 789) * 0.9) * smooth((f - 789) / 2), sq: ring(f, 778, 0.08, 3, 1), hot: FH(), cold: c }];
  }
  if (P === "raft") { const r = raftAt(f), o = FC({ cy: -0.2, fs: 1.3, mouth: "grin", brow: 0.6 }); return [{ p: at(RAFT, r.x, r.y, 0), s: 1.0, a: 0, tilt: 1.02, ry: r.ry, rz: r.rz, sq: r.sq, hot: FH(), cold: o }]; }
  return [];
};
/** the three beds [BEAN, left, right] (from DORM) */
export const DORMS: { p: V3; s: number; w: Folk }[] = [{ p: [0, 0, 0], s: 1, w: "bean" }, { p: [-0.97, 1.12, -1.95], s: 0.8, w: "mia" }, { p: [0.97, 1.12, -1.95], s: 0.8, w: "otto" }];
/** the pillow raft: x, y of its middle, roll, how far it has slid (m) */
export const raftAt = (f: number): { x: number; y: number; rz: number; ry: number; sq: number; run: number; hop: number } => {
  if (shotAt(f).id === 15) { const g = f - 534; return { x: -0.42 + 0.05 * Math.sin(g * 0.12), y: 0.34 + 0.05 * Math.sin(g * 0.24), rz: 0.05 * Math.sin(g * 0.24 + 1), ry: 0.22, sq: 0, run: 0.1 * g + 0.0004 * g * g, hop: 0 }; }
  const g = f - 588, u = clamp01((f - BEAT.jump) / (BEAT.splash - BEAT.jump)), h = 0.18 * 4 * u * (1 - u); return { x: 0.05 * Math.sin(g * 0.15), y: 0.34 + 0.03 * Math.sin(g * 0.3) * (1 - clamp01(h * 9)) + h, rz: 0.045 * Math.sin(g * 0.15 + 0.6), ry: 0, sq: ring(f, BEAT.splash, -0.08, 4, 0.9), run: 0.12 * g, hop: h };
};

// ================================================================ THE QUILT, THE HEATER, THE SIGNS ================================================================
/** how much the outer edges of the quilt move 0..1 */
export const flutterAt = (f: number): number => { const F0 = flipAt(f), id = shotAt(f).id; return id === 4 ? 0.3 * smooth((f - 104) / 8) : F0.air; };
/** BEAN's head is a little HEATER: pop 0..1, glow k 0..1, the dial 0..1 */
export const heaterAt = (f: number): { on: boolean; pop: number; k: number; dial: number } => ({ on: shotAt(f).id === 8, pop: pop(f, BEAT.heater, 7), k: smooth((f - BEAT.heaterOn + 1) / 4), dial: spl(f, [[299, 0], [306, 0.72], [309, 0.62], [324, 0.8]]) });
/** the OVERHEATING board: how far it has come up 0..1, lit 0..1, the segments of its gauge 0..8 */
export const overAt = (f: number): { on: boolean; up: number; lit: number; seg: number; k: number } => ({ on: shotAt(f).id === 18, up: whip(f, 666, 8, 0, 0.08), lit: f < BEAT.sign ? 0 : f < 678 ? 1 : 0.86 + 0.14 * Math.cos((f - 678) * 0.5), seg: Math.max(1, Math.min(8, Math.floor(1 + (f - 668) * 0.95))), k: 1 + 0.07 * Math.exp(-Math.max(0, f - BEAT.sign) / 3) * (f >= BEAT.sign ? 1 : 0) });
/** the board in the snow: 0 = BREAK 5 SEC, 1 = CLOSED (it turns over) */
export const signAt = (f: number): number => (shotAt(f).id === 21 ? clamp01(whip(f, 779, 7, 0, 0)) : 0);
/** the time lapse in the window: 0 (midnight) .. 1 (morning) */
export const nightAt = (f: number): number => { const id = shotAt(f).id; return id === 9 ? 0.05 + 0.6 * ((f - 324) / 29) : id === 10 ? 0.65 + 0.35 * smooth((f - 353) / 26) : id === 20 ? 0.3 + 0.4 * smooth((f - 743) / 29) : id === 5 || id === 8 ? 0.2 : id === 11 || id === 18 || id === 22 ? 1 : 0.32; };

// ================================================================ THE CONTROL ROOM ================================================================
/** how many of the 8 rows of BODY HEAT are lit */
export const levelAt = (f: number): number => { let n = 8; BEAT.steps.forEach((s, i) => { if (f >= s) n = [7, 6, 5, 4, 2][i]; }); return shotAt(f).id === 6 ? 8 : shotAt(f).id >= 12 ? 2 : n; };
/** the rows of lamps 0..4 gone, as 0..1 */
export const rowsOff = (f: number): number => (shotAt(f).id === 13 ? BEAT.rows.reduce((s, r) => s + 0.25 * smooth((f - r + 1) / 2), 0) : 0);
export const buttonAt = (f: number): { in: number; lit: number } => ({ in: shotAt(f).id === 13 ? smooth((f - BEAT.bedtime + 1) / 1.5) - 0.7 * smooth((f - BEAT.bedtime - 3) / 5) : 0, lit: shotAt(f).id === 13 ? smooth((f - BEAT.bedtime + 1) / 2) : 0 });
export type Beast = { p: V3; s: number; hop: number; sq: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: PMouth; mk: number; happy: number; turn: number; eyeK: number; nod: number; chew: number };
const BS = (p: V3, s: number, o: Partial<Beast> = {}): Beast => ({ p, s, hop: 0, sq: 0, roll: 0, look: [0, 0], lid: 0.45, brow: 0, mouth: "flat", mk: 0.8, happy: 0, turn: 0, eyeK: 0, nod: 0, chew: 0, ...o });
/** THE POLAR FOX, the night watch */
export const foxAt = (f: number): Beast | null => {
  const id = shotAt(f).id; if (shotAt(f).place !== "ctrl") return null; const o = BS(at(CTRL, 0.5, 0, 0), 1.0); o.sq = 0.012 * Math.sin(f * 0.22);
  if (id === 6) { o.lid = 0.6 + 0.3 * Math.sin((f - 186) * 0.16) * 0.6; o.nod = 0.35 + 0.35 * Math.sin((f - 186) * 0.16 - 0.6); const j = smooth((f - 209) / 2); o.nod *= 1 - j; o.lid = o.lid * (1 - j) + 0.18 * j; o.eyeK = 0.4 * win(f, 208, 216, 1, 4); o.look = [-0.7 * j, -0.5 * j]; o.brow = 0.6 * j; o.sq += ring(f, 209, 0.05, 4, 0.9); return o; }
  if (id === 7) { let n = 0; for (const s of BEAT.steps) n += Math.sin(clamp01((f - s) / 7) * Math.PI); o.nod = 0.85 * n + 0.1; o.lid = 0.38 + 0.09 * (8 - levelAt(f)) / 2; o.look = [-0.6, -0.5]; for (const s of BEAT.steps) o.sq += ring(f, s, s === BEAT.down ? -0.09 : -0.045, 3, 1); o.mouth = f > 256 ? "smile" : "flat"; return o; }
  if (id === 12) { const w = smooth((f - BEAT.foxWakes) / 2); o.p = at(CTRL, 0, 0, 0); o.nod = 0.6 * (1 - w); o.lid = 0.95 * (1 - w); o.eyeK = w * (0.9 - 0.4 * smooth((f - 456) / 4)); o.look = [k1(f, [[450, 0], [452, -0.8], [455, -0.8], [458, 0.8], [462, 0.8], [465, 0], [470, 0], [473, 0.85]]), k1(f, [[462, 0], [465, 0], [470, 0], [473, -0.7]])]; o.brow = w; o.mouth = f < 463 ? "o" : f < 470 ? "wobble" : "grin"; o.mk = 1; o.hop = 0.16 * Math.sin(clamp01((f - 449) / 8) * Math.PI); o.sq += ring(f, 457, -0.1, 3, 0.9); o.turn = k1(f, [[450, 0], [452, -0.7], [455, -0.7], [458, 0.7], [462, 0.7], [465, 0], [470, 0], [474, 0.8]]); return o; }
  // FINALLY!: hops for joy, takes a run-up, leaps against the button from below
  o.p = at(CTRL, BTN[0], 0, 0); const j1 = Math.sin(clamp01((f - 482) / 8) * Math.PI) * 0.16, L = clamp01((f - BEAT.leap) / 14), hit = BEAT.bedtime; o.hop = j1 + (L > 0 && L < 1 ? 0.62 * 4 * L * (1 - L) : 0); o.sq += -0.1 * win(f, 492, 500, 5, 1) + (L > 0 && L < 1 ? 0.07 * Math.cos(L * Math.PI) : 0) + ring(f, 490, -0.07, 3, 1) * (f < 493 ? 1 : 0) + ring(f, 513, -0.13, 4, 0.8);
  o.happy = f < 491 ? 1 : 0; o.mouth = f < 492 || f > 506 ? "grin" : "tight"; o.mk = 1; o.lid = f < 507 ? 0 : 0.95 * smooth((f - 513) / 5); o.look = [0, f < 492 ? 0 : -0.9 * (1 - smooth((f - 508) / 4))]; o.eyeK = f < hit + 4 ? 0.5 : 0; o.brow = 0.8 * (1 - smooth((f - 512) / 4)); o.nod = 0.7 * smooth((f - 515) / 5); return o;
};
/** BEAN on the monitor: lids, mouth */
export const portraitAt = (f: number): { lid: number; smile: number; look: [number, number]; nod: number } => { const n = 8 - levelAt(f), id = shotAt(f).id; return { lid: id === 6 ? lidEnv(f, 196, 1, 1, 1) * 1 : id >= 12 ? 1 : [0, 0.2, 0.36, 0.5, 0.62, 0.7, 1][n] ?? 1, smile: id === 7 && f >= BEAT.down ? 1 : 0, look: [id === 6 ? k1(f, [[186, 0], [190, 0.8], [196, 0.8], [200, -0.8], [208, -0.8], [212, 0]]) : 0, 0], nod: id === 7 ? BEAT.steps.reduce((s, q) => s + ring(f, q, 0.05, 4, 0.8), 0) : 0 }; };

// ================================================================ THE YAK ================================================================
/** very broad, very calm, chews all the time */
export const yakAt = (f: number): Beast | null => {
  const id = shotAt(f).id, P = shotAt(f).place, chew = f * 0.36;
  if (id === 3) return BS(at(SNOW, 0.62, 0, -0.75), 0.98, { chew, lid: 0.45, look: [k1(f, [[83, 0], [88, 0], [91, -0.9]]), 0.2], hop: 0.1 * Math.sin(clamp01((f - BEAT.hotLands) / 6) * Math.PI), sq: ring(f, 95, -0.05, 3, 1), brow: 0.5 * win(f, 88, 96, 1, 3), mouth: "smile" });
  if (id === 14) { const n = smooth((f - 522) / 4); return BS(at(SNOW, 0.42, 0, -0.55), 1.0, { chew: chew * (1 - n), lid: 0.5 + 0.5 * smooth((f - 521) / 3), nod: 0.9 * n - 0.25 * ring(f, 527, 1, 3, 0.9), mouth: "smile", sq: 0.02 * Math.sin(f * 0.3) }); }
  if (id === 21) return BS(at(SNOW, 0.7, 0, -0.55), 0.87, { chew, lid: 0.4, look: [k1(f, [[772, 0], [775, 0], [777, 0], [783, -0.9], [787, -0.9], [790, 0], [798, 0]]), k1(f, [[772, 0], [774, -0.9], [781, -0.9], [784, 0.2], [788, 0.2], [791, -0.9], [798, -0.9]])], mouth: "smile", brow: 0.4 });
  if (P === "raft" && id === 15) { const g = f - 534, h = Math.abs(Math.sin(clamp01((f - BEAT.wave) / 9) * Math.PI)); return BS(at(RAFT, 0.98 - 0.0015 * g, 0.42, -2.1), 0.94, { chew, lid: 0.4, look: [-0.8, 0], mouth: "grin", mk: 0.8, happy: f > 550 && f < 572 ? 1 : 0, hop: 0.08 * h, turn: -0.3 }); }
  return null;
};
/** the square flag on its own block (from RAFT): x, y, z, how it sways */
export const flagAt = (f: number): { on: boolean; p: V3; sway: number } => { const y = yakAt(f), id = shotAt(f).id; return { on: id === 15, p: y && id === 15 ? [y.p[0] - RAFT[0] - 0.02, 1.62, -2.5] : [0, 0, 0], sway: Math.sin((f - 534) * 0.4) }; };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mia" | "otto";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "mia", "otto"], ALL: Who[] = ["mia", "otto", "bean"];
export const SIZE: Record<Who, number> = { bean: 1, mia: 0.8, otto: 0.8 };
/** in bed only the shoulders + the head are ever drawn */
export const partOf = (_w: Who, id: number): "all" | "top" => (SHOTS[id - 1].place === "raft" ? "all" : "top");
export const inShot = (id: number): Who[] => { const p = SHOTS[id - 1].place; return p === "bed" || p === "raft" ? ["bean"] : p === "dorm" ? ["bean", "mia", "otto"] : []; };
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const s = shotAt(f); if (!inShot(s.id).includes(w)) return undefined;
  if (s.place === "bed") return [0, flipAt(f).U - 0.02, 0.08]; if (s.place === "dorm") { const d = DORMS.find((q) => q.w === w)!; return at(DORM, ...d.p); }
  const r = raftAt(f); return at(RAFT, r.x, r.y + 0.275, -0.24);
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.edge0, kick: 0, id: "WORLDEDGE", in: [1] }, { f: BEAT.BOOM, kick: 1.6, id: "BOOM", in: [1] }, { f: BEAT.lift + 4, kick: 0.4, id: "GLASSESUP", in: [2] }, { f: BEAT.hotLands, kick: 1.0, id: "PLOP", in: [3] }, { f: BEAT.lifts, kick: 0, id: "FLOAT", in: [4] },
  { f: BEAT.lampOut, kick: 0.5, id: "LAMPOUT", in: [5] }, { f: BEAT.dive, kick: 0, id: "DIVE", in: [5] }, ...BEAT.steps.map((f, i) => ({ f, kick: i === 4 ? 1.3 : 0.4, id: i === 4 ? "DOWN" : "step" + (i + 1), in: [7] })),
  { f: BEAT.heater + 3, kick: 0.5, id: "heaterpops", in: [8] }, { f: BEAT.heaterOn, kick: 1.0, id: "HEATER", in: [8] }, ...BEAT.pink.slice(1, 3).map((f, i) => ({ f, kick: 0.3, id: "pink" + (i + 1), in: [10] })), { f: BEAT.glassesOff, kick: 0.6, id: "GLASSESOFF", in: [10] }, { f: BEAT.bandOn, kick: 0.9, id: "SWEATBAND", in: [10] },
  { f: BEAT.flip, kick: 0.4, id: "LAUNCH", in: [11] }, ...BEAT.turns.map((f, i) => ({ f, kick: 0, id: "turn" + (i + 1), in: [11] })), { f: BEAT.land, kick: 1.6, id: "BOOM2", in: [11] }, { f: 457, kick: 0.6, id: "foxlands", in: [12] }, { f: 490, kick: 0.4, id: "foxhop", in: [13] }, { f: BEAT.bedtime, kick: 1.2, id: "BEDTIME", in: [13] }, ...BEAT.rows.map((f, i) => ({ f, kick: 0.25, id: "rowoff" + (i + 1), in: [13] })), { f: BEAT.yakNods, kick: 0.4, id: "YAKNOD", in: [14] },
  { f: BEAT.wave, kick: 0, id: "FLAG", in: [15] }, { f: BEAT.jump, kick: 0, id: "jump", in: [16] }, { f: BEAT.splash, kick: 1.1, id: "SPLASH", in: [16] }, { f: BEAT.peek, kick: 0, id: "peek", in: [17] }, { f: BEAT.sucked, kick: 0.5, id: "SUCKED", in: [17] }, { f: BEAT.hotBack, kick: 0.9, id: "HOTBACK", in: [18] }, { f: BEAT.sign, kick: 1.3, id: "OVERHEATING", in: [18] },
  { f: BEAT.flipA + 8, kick: 0.3, id: "flipA", in: [19] }, { f: BEAT.flipB + 8, kick: 0.6, id: "flipB", in: [19] }, { f: BEAT.flipC + 8, kick: 0.3, id: "flipC", in: [19] }, ...BEAT.knocks.map((f, i) => ({ f, kick: 0.5, id: "knock" + (i + 1), in: [20] })), { f: BEAT.hatchIn, kick: 0.5, id: "HATCH", in: [21] }, { f: BEAT.closedOn, kick: 1.0, id: "CLOSED", in: [21] }, { f: BEAT.rumble, kick: 0.8, id: "RUMBLE", in: [21] }, { f: BEAT.launch, kick: 0.4, id: "SELFFLIP", in: [22] },
];
/** the wash over a figure: how much, blue (night) or coral (heat) */
export const shadeOf = (_w: Who, f: number): number => { const l = lookMix(f), night = (q: Look) => (q === "moon" ? 0.17 : 0); return night(l[0]) * (1 - l[2]) + night(l[1]) * l[2]; };
export const warmOf = (_w: Who, f: number): number => { const id = shotAt(f).id; return id === 5 ? 0.7 * lampAt(f) : id === 8 ? 0.55 * heaterAt(f).k : 0; };
/** the coral heat over his face 0..1 */
export const flushOf = (_w: Who, f: number): number => (shotAt(f).place === "bed" ? 0.24 * heatAt(f) : 0);
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
/** p = base (world); hop (m up); sq (squash); lean (rad, + = screen-right); turn (-1..1); tilt; lids; look; brow; mouth + mk; blush; happy; pitch; neck, shrug; bend; aR / aL arms [out, up]; lR / lL legs [out, up]; spin; worry; eyeK; pupil; wet; sweat 0..1 = flat drops on the brow */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatch: number; hush: number; hatY: number; hatX: number; hatR: number; sweat: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatch: 0, hush: 0, hatY: 0, hatX: 0, hatR: 0, sweat: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
export const hopA = (_f: number, _f0: number, _h = 0.1, _n = 9, _an = 4, _sq = 0.13) => ({ y: 0, sq: 0 });
const T = k1;
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** BLISS = quiet closed eyes and a small smile */
const bliss = (o: Pose) => { lids(o, 1); o.mouth = "smile"; o.mk = 0.75; o.brow = 4; o.blush = 1.15; o.eyeK = 0; o.worry = 0; o.sweat = 0; };
const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.sq = 0.006 * Math.sin(f * 0.273);
  if (id === 1 || id === 22) { // asleep ... flung up, eyes like plates ... looks round ... braces ... BOOM: squashed ... pure bliss
    const c = clockOf(f), F0 = flipAt(f), up = smooth((c + 8) / 4), dn = smooth((c - 45) / 1), m = smooth((c - 52) / 4); if (c < -8) { bliss(o); o.sweat = 1; o.mouth = "flat"; return o; }
    o.sweat = 1 - smooth((c - 30) / 8); o.fly = F0.air; o.eyeK = 0.95 * up * (1 - smooth((c - 38) / 4)); o.pupil = 0.72; o.brow = 12 * up; o.worry = 7 * (1 - smooth((c - 20) / 8)); o.look = [T(c, [[-6, 0], [0, 0], [3, 0], [6, -0.85], [12, -0.85], [16, 0.85], [22, 0.85], [26, 0]]), T(c, [[-6, 0], [-3, -0.75], [1, -0.75], [5, 0], [24, 0], [28, 0.75]])];
    o.mouth = c < 22 ? "wobble" : "o"; o.mk = 1; o.cheek = 0.55 * (1 - smooth((c - 20) / 10)) + 0.85 * win(c, 44, 54, 1, 6); o.tilt = 0.09 * Math.sin((c + 2) * 0.17) * F0.air; o.turn = 0.18 * Math.sin((c - 1) * 0.17) * F0.air; o.sq += 0.05 * F0.air * (1 - dn) + ring(c, 45, -0.17, 5, 0.75); if (c >= 38) lids(o, smooth((c - 38) / 2)); if (c >= 45) { o.mouth = "flat"; o.brow = 2; }
    if (m > 0) { bliss(o); o.mk = 0.9 * m; o.brow = 4 * m; o.tilt = 0.06 * m; o.cheek = 0; } o.blush = 1.4 - 0.4 * dn; return o; }
  if (id === 2) { bliss(o); o.tilt = 0.06 + 0.02 * Math.sin((f - 67) * 0.3); o.sq += 0.03 * win(f, 68, 80, 5, 5); return o; }
  if (id === 4) { // floating ... he notices ... looks round ... why does it feel SO good?!
    const n = smooth((f - 124) / 3); bliss(o); o.fly = 0.3 * smooth((f - 104) / 6); o.tilt = 0.07 * Math.sin((f - 101) * 0.13); if (n > 0) { lids(o, 1 - n); o.eyeK = 0.55 * n; o.look = [T(f, [[125, 0], [128, 0.8], [132, 0.8], [135, 0], [139, 0], [142, -0.8], [147, -0.8]]), T(f, [[125, 0.7], [128, 0.4], [133, 0], [139, -0.6], [148, -0.6]])]; o.mouth = f < 133 ? "o" : "grin"; o.mk = 1; o.brow = 11 * n; } o.sq += ring(f, 135, 0.05, 4, 0.9); return o; }
  if (id === 5) { const e = smooth((f - BEAT.lampOut - 1) / 2); bliss(o); o.lidL = 1 - 0 * e; if (e > 0) { lids(o, 1 - e); o.look = [T(f, [[164, 0.9], [170, 0.9], [173, 0], [186, 0]]), 0]; o.eyeK = 0.5 * e; o.brow = 9 * e; o.mouth = "crook"; o.mk = 0.9; } o.turn = 0.26 * win(f, 163, 173, 2, 3); o.sq += ring(f, BEAT.lampOut, 0.04, 4, 0.9); return o; }
  if (id === 8) { const on = f >= BEAT.heater, h = heaterAt(f); lids(o, on ? 0 : 0.5); o.look = [T(f, [[273, 0], [283, 0], [285, 0], [297, 0], [300, 0.85], [305, 0.85], [308, 0]]), T(f, [[273, 0], [283, 0], [286, -0.8], [294, -0.8], [297, 0]])]; o.eyeK = on ? 0.75 * (1 - 0.6 * smooth((f - 311) / 4)) : 0.1; o.brow = on ? 11 : 4 + 5 * win(f, 284, 296, 2, 3); o.mouth = f < 297 ? "flat" : f < 309 ? "o" : "crook"; o.mk = 1; o.blush = 1 + 0.6 * h.k; o.sq += ring(f, BEAT.heater + 3, 0.06, 4, 0.9) + ring(f, BEAT.heaterOn, 0.07, 4, 0.9) + 0.012 * Math.sin(f * 1.3) * h.k; o.sweat = 0; return o; }
  if (id === 9) { bliss(o); const s = [324, 331, 338, 345].reduce((q, t, i) => q + (i % 2 ? -1 : 1) * (smooth((f - t) / 3) - smooth((f - t - 7) / 3)), 0); o.turn = 0.4 * s; o.tilt = 0.13 * s; o.sq += [331, 338, 345].reduce((q, t) => q + ring(f, t, 0.03, 2.5, 1.1), 0); o.sweat = f > 341 ? 1 : 0; o.mouth = f > 341 ? "flat" : "smile"; return o; }
  if (id === 10) { bliss(o); o.mouth = f < 384 ? "flat" : "wobble"; o.sweat = 1; o.worry = 5; o.blush = 1 + 0.5 * heatAt(f); o.tilt = -0.05 + 0.04 * Math.sin(f * 0.16); o.sq += ring(f, BEAT.bandOn, 0.03, 3, 1); return o; }
  if (id === 11) { const F0 = flipAt(f), wk = smooth((f - 405) / 2), fl = f >= 416, m = smooth((f - 444) / 2); lids(o, 1 - wk); o.sweat = 1 - smooth((f - 421) / 4); o.eyeK = fl ? 0.8 : 0.35; o.look = [T(f, [[404, 0], [416, 0], [421, -0.8], [428, 0.8], [434, 0]]), T(f, [[404, 0], [407, -0.85], [413, -0.85], [416, 0]])]; o.brow = fl ? 12 : 5; o.worry = fl ? 0 : 6; o.mouth = fl ? "grin" : "flat"; o.mk = 1.1; o.fly = F0.air; o.tilt = 0.2 * Math.sin((f - 416) * 0.24) * F0.air; o.sq += -0.07 * win(f, 411, 417, 3, 1) + 0.05 * F0.air + ring(f, 443, -0.17, 4, 0.8); if (f >= 440) lids(o, 1); if (m > 0) { bliss(o); } return o; }
  if (id === 15) { o.turn = 0.38; o.happy = win(f, 545, 575, 1, 1) > 0.5 ? 1 : 0; o.look = [T(f, [[534, 0.8], [588, 0.8]]), 0]; o.mouth = "grin"; o.mk = 1; o.brow = 7; o.blow = 0.6; o.wind = -1; o.fl = f * 0.55; o.lean = 0.05 * Math.sin((f - 534) * 0.24 + 1.4) + 0.03; o.sq += 0.02 * Math.sin((f - 534) * 0.48); o.aR = [0.02, 0.02]; o.aL = [0.02, 0.02]; o.blush = 1.2; return o; }
  if (id === 16) { const r = raftAt(f), air = r.hop > 0.01; o.look = [0, air ? 0.4 : 0]; o.mouth = "grin"; o.mk = 1.1; o.fly = 0.25 + 0.7 * smooth(r.hop / 0.2); o.eyeK = air ? 0.75 : 0; o.brow = air ? 12 : 6; if (!air) o.happy = f < BEAT.jump - 2 && f > 592 ? 1 : 0; if (f > BEAT.splash) { bliss(o); o.mk = 1; } o.lean = 0.055 * Math.sin((f - 588) * 0.15 + 0.6); o.sq += ring(f, BEAT.splash, -0.13, 4, 0.8) - 0.05 * win(f, 602, 608, 4, 1) + 0.05 * smooth(r.hop / 0.2); o.aR = [0.02 + 0.03 * smooth(r.hop / 0.2), 0.03 * smooth(r.hop / 0.2)]; o.aL = o.aR; o.blush = 1.2; return o; }
  if (id === 18) { const w = smooth((f - 669) / 2); lids(o, (1 - w) + 0.45 * smooth((f - 690) / 5) * w); o.sweat = 1; o.look = [T(f, [[668, 0], [690, 0], [692, -0.7], [697, -0.7], [700, 0]]), T(f, [[668, 0], [676, 0], [679, -0.9], [686, -0.9], [689, 0]])]; o.eyeK = 0.7 * w * (1 - smooth((f - 688) / 4)); o.brow = 9 - 5 * smooth((f - 688) / 4); o.worry = 7; o.mouth = f < 690 ? "wobble" : "flat"; o.mk = 1; o.blush = 1.7; o.cheek = 0.5 * win(f, 676, 700, 3, 6) * (0.5 + 0.5 * Math.sin(f * 0.6)); o.sq += ring(f, BEAT.hotBack, -0.1, 4, 0.85) + ring(f, BEAT.sign, 0.05, 4, 1); return o; }
  if (id === 19) return sleeper(o, f, BEAT.flipB);
  if (id === 20) { bliss(o); o.tilt = 0.05 * Math.sin((f - 743) * 0.11); o.sq += 0.02 * Math.sin((f - 743) * 0.2) + BEAT.knocks.reduce((s, k) => s + ring(f, k, 0.03, 2, 1.2), 0); o.sweat = f > 760 ? 1 : 0; o.brow = 4 + 4 * win(f, 765, 772, 1, 1); return o; }
  return o;
};
/** one of the three: hot, flips, bliss */
const sleeper = (o: Pose, f: number, t: number): Pose => { const u = clamp01((f - t) / 8), a = f >= t - 1; if (f < t + 9) { lids(o, a ? 0 : 0.5); o.eyeK = a ? 0.5 : 0; o.sweat = f < t + 3 ? 1 : 0; o.mouth = a ? "o" : "flat"; o.worry = 5; o.brow = a ? 10 : 2; } else bliss(o); o.fly = Math.sin(u * Math.PI); o.hop = 0.12 * Math.sin(u * Math.PI); o.sq += ring(f, t + 8, -0.11, 4, 0.85) + (f > t + 14 ? 0.014 * Math.sin((f - t) * 0.24) : 0); o.tilt = 0.05 * smooth((f - t - 10) / 5); return o; };
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [279, 541, 584] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000; if (who !== "bean") { const p = placeOf(who, f); return p ? sleeper({ ...P0(p), sq: 0.006 * Math.sin(f * 0.273 + (who === "mia" ? 1 : 2)) }, f, who === "mia" ? BEAT.flipA : BEAT.flipC) : OFF; }
  const o = beanAct(f); if (!o.on) return o;
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.2, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.054];
export const BUB_WIN: [number, number] = [BEAT.bubble - 4, BEAT.tell], TELL_WIN: [number, number] = [BEAT.tell - 3, BEAT.labelsOff + 2];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], BEAT.bubble + 4, 739, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, BEAT.tell, BEAT.tell + 6, BEAT.labelsOff - 4, 4), bob: f > 751 && f < 772 ? Math.abs(Math.sin(((f - 751) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const PL_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  coral: "#ff6f52", coralDk: "#c4335a", ice: "#a9e2ff", iceDk: "#5a9cf0", turq: "#1fb5b2", turqDk: "#0c6a86", plum: "#7a3a9e", plumDk: "#44206e", cream: "#ffeccb", navy: "#26357e", gold: "#ffcf3a",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level); sx = the subject's place across the picture (- .5 .. .5) */
const FR = (f: number, p: V3, w: number, fy: number, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"]; sx?: number; fov?: number } = {}): CK => {
  const fov = o.fov ?? 40, h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy), sx = (o.sx ?? 0) * w;
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d - Math.cos(a) * sx, p[1] + cy, p[2] + Math.cos(a) * d + Math.sin(a) * sx];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const B: V3 = BED, N = (x: number, y = 0, z = 0): V3 => at(SNOW, x, y, z), R = (x: number, y = 0, z = 0): V3 => at(RAFT, x, y, z), Q = (x: number, y = 0, z = 0): V3 => at(CTRL, x, y, z);
export const CAMS: Record<number, CK[]> = {
  1: [FR(-12, B, 1.38, 0.6, 0, { cy: 1.45 }), FR(0, B, 1.3, 0.6, 0, { cy: 1.45, ease: "lin" }), FR(30, B, 1.26, 0.6, 0, { cy: 1.45, ease: "push" }), FR(45, B, 1.34, 0.6, 0, { cy: 1.45 }), FR(67, B, 1.27, 0.6, 0, { cy: 1.45, ease: "push" })],
  2: [FR(67, B, 1.2, 0.612, 12, { cy: 1.55 }), FR(83, B, 1.14, 0.615, 12, { cy: 1.55, ease: "push" })],
  3: [FR(83, N(0.05), 2.56, 0.63, 0, { hy: 0.45, cy: 1.15 }), FR(101, N(0.05), 2.44, 0.63, 0, { hy: 0.45, cy: 1.15, ease: "push" })],
  4: [FR(101, B, 1.66, 0.585, -21, { cy: 1.5 }), FR(152, B, 1.46, 0.585, -14, { cy: 1.55, ease: "push" })],
  5: [FR(152, B, 1.64, 0.58, 14, { cy: 1.6, sx: -0.1 }), FR(174, B, 1.58, 0.58, 14, { cy: 1.6, sx: -0.1, ease: "push" }), FR(186, B, 1.6, 0.43, 14, { cy: 1.75, sx: -0.13, ease: "dive" })],
  6: [FR(186, Q(0), 2.2, 0.8, 0, { hy: 0, cy: 1.7 }), FR(193, Q(0), 2.72, 0.71, 0, { hy: 0, cy: 1.5 }), FR(221, Q(0), 2.62, 0.71, 0, { hy: 0, cy: 1.5, ease: "push" })],
  7: [FR(221, Q(0.13), 2.56, 0.72, 5, { hy: 0, cy: 1.1 }), FR(273, Q(0.12), 2.5, 0.72, 5, { hy: 0, cy: 1.1, ease: "push" })],
  8: [FR(273, B, 1.42, 0.59, 9, { cy: 1.4 }), FR(297, B, 1.34, 0.595, 9, { cy: 1.4, ease: "push" }), FR(306, B, 1.27, 0.6, 6, { cy: 1.4 }), FR(324, B, 1.22, 0.605, 6, { cy: 1.4, ease: "push" })],
  9: [FR(324, B, 1.96, 0.61, -9, { cy: 1.7, sx: 0.07 }), FR(353, B, 1.86, 0.61, -9, { cy: 1.7, sx: 0.07, ease: "push" })],
  10: [FR(353, B, 1.28, 0.63, 12, { cy: 1.5 }), FR(381, B, 1.2, 0.635, 6, { cy: 1.5, ease: "push" }), FR(404, B, 1.17, 0.64, 2, { cy: 1.5, ease: "push" })],
  11: [FR(404, B, 1.45, 0.585, 0, { cy: 1.4 }), FR(414, B, 1.4, 0.585, 0, { cy: 1.4, ease: "push" }), FR(424, B, 2.3, 0.46, 0, { cy: 1.3 }), FR(435, B, 2.2, 0.455, 0, { cy: 1.3, ease: "lin" }), FR(443, B, 1.36, 0.6, 0, { cy: 1.4, ease: "in" }), FR(447, B, 1.32, 0.6, 0, { cy: 1.4, ease: "push" })],
  12: [FR(447, Q(0), 1.86, 0.68, -6, { hy: 0, cy: 0.85 }), FR(480, Q(0), 1.74, 0.68, -6, { hy: 0, cy: 0.85, ease: "push" })],
  13: [FR(480, Q(BTN[0]), 2.3, 0.7, 0, { hy: 0, cy: 1.2 }), FR(520, Q(BTN[0]), 2.22, 0.7, 0, { hy: 0, cy: 1.2, ease: "push" })],
  14: [FR(520, N(0.02), 2.7, 0.64, 24, { hy: 0.45, cy: 1.25 }), FR(534, N(0.02), 2.6, 0.64, 24, { hy: 0.45, cy: 1.25, ease: "push" })],
  15: [FR(534, R(0.04), 2.5, 0.32, 0, { hy: 1.75, cy: 1.6 }), FR(588, R(0.04), 2.36, 0.32, 0, { hy: 1.75, cy: 1.6, ease: "push" })],
  16: [FR(588, R(0), 2.2, 0.24, 0, { hy: 1.8, cy: 2.0 }), FR(633, R(0), 2.1, 0.24, 0, { hy: 1.8, cy: 2.0, ease: "push" })],
  17: [FR(633, N(-0.35), 2.3, 0.585, -18, { hy: 0.5, cy: 0.8 }), FR(668, N(-0.35), 2.22, 0.585, -18, { hy: 0.5, cy: 0.8, ease: "push" })],
  18: [FR(668, B, 1.58, 0.63, 0, { cy: 1.5 }), FR(706, B, 1.52, 0.63, 0, { cy: 1.5, ease: "push" })],
  19: [FR(706, DORM, 2.2, 0.675, 0, { cy: 1.75 }), FR(743, DORM, 2.12, 0.675, 0, { cy: 1.75, ease: "push" })],
  20: [FR(743, B, 1.32, 0.59, -9, { cy: 1.5 }), FR(772, B, 1.2, 0.595, -9, { cy: 1.5, ease: "push" })],
  21: [FR(772, N(0.05), 2.5, 0.69, 5, { hy: 0.45, cy: 1.35 }), FR(798, N(0.05), 2.42, 0.69, 5, { hy: 0.45, cy: 1.35, ease: "push" })],
  22: [],
};
CAMS[22] = CAMS[1];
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
/** the camera without bumps (it flies along with the pillow) */
export const camPlain = (id: number, f: number): Cam => { const c = { ...camKey(CAMS[id], id === 22 ? clockOf(f) : f), roll: rollAt(f) }; if (id === 1 || id === 11 || id === 22) { const u = flipAt(f).U; return { ...c, pos: at(c.pos, 0, u, 0), look: at(c.look, 0, u, 0) }; } return c; };
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
