// "Monday lasts four months" (VenusShort). Bean Stories short, timed to words.ts. TOTAL 624 frames (20.8 s); the mix is exactly MIX_SAMPLES = 998400 samples at 48 kHz.
//
// THE PICTURE IDEA: MONDAY MOVES IN AND WILL NOT LEAVE. MONDAY = a huge broad calendar block, dusty blue-violet, sleepy, a tiny flat hat; TUESDAY = a small bright orange block, very cheerful, who keeps looking in; BEAN = a holiday guest on Venus
//   in a square sun hat. VENUS = a half-asleep planet with a sleeping mask. THE LOOP: MONDAY hops up out of the last picture, his shadow creeps over BEAN in frame 0, he lands on the word MONDAY.
// ONE TABLE: SHOTS / CUTS / BEAT, monsAt, venusAt, satAt, sunAt, busAt, boardsAt, daysAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/venus/cues.mjs [out.json]`.
// SAFETY + gates: projects/venus-short/VENUS_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 624;
export const MIX_SAMPLES = 998400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["MONDAY =", false]], 104], [[["4 MONTHS", true]], 124]];
export const HOOK_OUT = 92, HOOK_TOP = 0.108, HOOK_X = 0.5, HOOK_BACK = 618;
export const HOOK_PULSE = [WF.months];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 624 frames = 52 beats of 12 frames (150 bpm); beat k starts at sample k * 19200 */
export const BEATS = 52, LOOP_N = 26;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  twitch: [4, 8, 24] as const, tueSees: 14, tueOut: 22, tueGone: 29,
  drop: WF.monday, land: 39, eyes0: 47, blink0: 57, count0: WF.four, count1: 90,
  spinTry: WF.spins, notch: WF.so, satIn: 100, yawn: 141, mask: 153,
  stone0: 184, stone1: 207, mateLooks: 217, nightIn: 213, nightBack: 224,
  tueIn: 234, tueHere: 248, stop: 252, rev: WF.backwards, monIn: 262, monHere: 274,
  peek: 291, rise: 301, ahem: WF.in2, west: WF.west,
  go: 341, round: 372, yearBoard: WF.year,
  day1: 383, day2: WF.two, stamp: WF.days, toLens: 412,
  hope: 439, flip1: WF.monday2, tueOut2: 476,
  look2: 503, curl: 516, no: WF.no,
  flip2: WF.monday3, sink: WF.again, mates: 576,
  bubble: 594, hopIn: 593, turn0: 598, turn1: 603, wink: 604, winkEnd: 611, jump: 613, back: 616, bubbleOff: 616, endF: TOTAL,
} as const;

export type Look = "gold" | "space" | "night" | "dawn" | "rose" | "dusk";
export type Place = "station" | "land" | "count" | "space" | "space2" | "race" | "bus" | "back" | "dawn" | "year" | "days" | "first" | "second" | "twice";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 36, "gold", "station"),       // On Venus... one: the frozen holiday face, TUESDAY beside him, a square shadow creeps over both
  S(2, 36, 69, "gold", "land"),         // MONDAY lasts almost: he drops in like a building
  S(3, 69, 96, "rose", "count"),        // FOUR MONTHS!: DAY 1 .. DAY 117 on MONDAY's own page
  S(4, 96, 138, "space", "space"),      // Because Venus spins so: she winds up ... and turns one single notch
  S(5, 138, 162, "space", "space2"),    // SLOWLY...: a yawn, the sleeping mask drops
  S(6, 162, 212, "gold", "race"),       // you could beat the sunset in a slow: the sunset race, a stone overtakes
  S(7, 212, 231, "gold", "bus"),        // BUS!: at the window, and who is the neighbour?
  S(8, 231, 280, "gold", "back"),       // And it spins BACKWARDS...: everything runs the other way
  S(9, 280, 336, "dawn", "dawn"),       // so the sun comes up in the WEST!: the wrong sunrise
  S(10, 336, 376, "space", "year"),     // But a whole YEAR there...: once round the sun
  S(11, 376, 424, "rose", "days"),      // has not even two DAYS!: a calendar with two enormous squares
  S(12, 424, 490, "gold", "first"),     // So the first day... is MONDAY!
  S(13, 490, 544, "dusk", "second"),    // And the second day... oh NO...
  S(14, 544, 590, "rose", "twice"),     // it is MONDAY again!
  S(15, 590, TOTAL, "gold", "station"), // THE LAST LAUGH = frame 0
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
/** the height of the top edge of the counter (m) */
export const TY = 0.583;
const PN: Place[] = ["station", "land", "count", "space", "space2", "race", "bus", "back", "dawn", "year", "days", "first", "second", "twice"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 400, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
const T = k1;
/** the film's own clock over the loop: the last frames lead into the first */
export const loopG = (f: number) => (f >= 590 ? f - TOTAL : f);
const sn = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
/** a tremble */
const trem = (f: number, a: number) => a * (Math.sin(f * 2.3) + 0.5 * Math.sin(f * 3.7 + 1));

// ================================================================ THE LIGHT + THE MOVING WORLD ================================================================
/** how the light of a place changes: [the second sky 0..1, colour gain r, g, b of the land] */
export const moodAt = (f: number): [number, number, number, number] => {
  const id = shotAt(f).id;
  if (id === 9) { const k = T(f, [[290, 0], [312, 0.25], [BEAT.west, 0.35], [BEAT.west + 7, 1]]), m = (a: number) => a + (1 - a) * k; return [k, m(0.5), m(0.46), m(0.92)]; }
  if (id === 13) { const k = T(f, [[490, 0], [516, 0.45], [534, 1]]); return [k, 1 - 0.4 * k, 1 - 0.46 * k, 1 - 0.14 * k]; }
  if (id === 3) { const k = stepOf(f, 69, 90); return [k * 0.7, 1, 1 - 0.1 * k, 1 - 0.05 * k]; }
  return [0, 1, 1, 1];
};
/** metres the scenery has run by (shot 8: first to the left, then hard to the right) */
export const runAt = (f: number): number => { const id = shotAt(f).id;
  if (id === 8) { const B = BEAT, v0 = 0.05, a = Math.min(f, B.stop - 6) - 231, x0 = v0 * a, q = clamp01((f - B.stop + 6) / 6), x1 = v0 * 6 * (q - q * q / 2), t = Math.max(0, f - B.rev), x2 = t <= 0 ? 0 : 0.13 * (t - 4 * (1 - Math.exp(-t / 4))) ; return x0 + x1 - x2; }
  if (id === 6) return 0.012 * (f - 162); if (id === 7) return 0.012 * (f - 212); return 0; };
/** the night behind the bus: where its sharp border stands (m) */
export const nightAt = (f: number): number => { const id = shotAt(f).id; if (id === 6) return T(f, [[162, -0.75], [190, -0.12], [212, -0.34]]) + 0.015 * sn(f, 0.4); if (id === 7) return T(f, [[212, -0.75], [BEAT.nightBack, -0.02], [231, -0.6]]); return -9; };
/** MONDAY's square shadow over the counter: the world x of its border at head height (everything to the left is in the shade), slope */
export const shadeEdge = (f: number): number | null => { const id = shotAt(f).id, g = loopG(f); if (id !== 1 && id !== 15) return null; return T(g, [[-11, -1.5], [-3, -0.42], [0, -0.27], [12, -0.12], [22, 0.12], [30, 0.5], [35, 1.0]]); };
/** the same border seen from somebody standing at p */
export const baseShade = (f: number, p: V3): number | undefined => { const e = shadeEdge(f); return e === null ? undefined : e - (p[0] - PL.station[0]) - SHADE_SL * p[1]; };
export const SHADE_K = 0.4, SHADE_SL = 0.16;

// ================================================================ MONDAY + TUESDAY ================================================================
/** a calendar block: p = its middle (world), s = its width (m); fx = the face moved sideways on the block; num = the page number (0 = none); tn = turned round 0..1 (its back says MONDAY); sx = flat like a turning page 0..1;
 *  hat: up (m), feet: lifted (m) or none; front: a calendar square that has not been turned yet (DAY n) */
export type Mon = { id: string; k: "mon" | "tue" | "day"; p: V3; s: number; sq: number; roll: number; fx: number; look: [number, number]; lL: number; lR: number; brow: number; mouth: "flat" | "yawn" | "grin" | "smile" | "o" | "wobble" | "smug"; num: number; tn: number; sx: number; hat: number; hatR: number; feet: [number, number] | null; day: number; curl: number; blush: number; front?: boolean; torn?: boolean };
const MO = (id: string, k: Mon["k"], p: V3, s: number, o: Partial<Mon> = {}): Mon => ({ id, k, p, s, sq: 0, roll: 0, fx: 0, look: [0, 0], lL: k === "mon" ? 0.5 : 0.03, lR: k === "mon" ? 0.5 : 0.03, brow: 0, mouth: k === "mon" ? "flat" : "grin", num: 0, tn: 0, sx: 1, hat: 0, hatR: 0, feet: null, day: 0, curl: 0, blush: 1, ...o });
const blink = (o: Mon, f: number, ...q: [number, number][]) => { for (const [p, n] of q) { const e = lidEnv(f, p, n, n, n); o.lL = Math.max(o.lL, e); o.lR = Math.max(o.lR, e); } };
/** a cheerful trot: up and down, tipping from side to side */
const trot = (o: Mon, f: number, k = 1) => { const s = Math.sin(f * 0.8); o.p = at(o.p, 0, 0.035 * k * Math.abs(s), 0); o.roll += 0.06 * k * s; o.feet = [0.06 * k * Math.max(0, s), 0.06 * k * Math.max(0, -s)]; o.sq += 0.03 * k * Math.cos(f * 1.6 + Math.PI); };
const hopM = (o: Mon, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.p = at(o.p, 0, y, 0); o.sq += q; if (o.feet && y > 0.02) o.feet = [-0.01, -0.01]; };
export const monsAt = (f: number): Mon[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, out: Mon[] = [], br = 0.006 * sn(f, 0.16);
  if (id === 1 || id === 15) {
    const g = loopG(f);
    if (id === 15) { // the big one stands there, winks as slowly as only he can, and hops up out of the picture (he will land again on the word MONDAY)
      const u = Math.max(0, f - B.jump), o = MO("mon", "mon", at0(pl, 0.05, 1.55 + 0.055 * u * u, -0.55), 1.42, { fx: 0.16, hatR: 0.03 }); if (u < 9) { o.sq = br - 0.05 * win(f, B.jump - 4, B.jump + 1, 3, 1) + 0.1 * Math.min(1, u / 3); o.look = [T(f, [[590, -0.5], [595, -0.5], [599, 0.3], [606, 0], [612, 0]]), T(f, [[590, 0.4], [599, 0.8], [606, 0]])]; o.lL = Math.max(0.5, T(f, [[B.wink, 0.5], [B.wink + 2, 1], [B.winkEnd - 1, 1], [B.winkEnd + 2, 0.5]])); o.mouth = f >= B.wink ? "smug" : "flat"; o.brow = 0.6 * win(f, B.wink, 620, 3, 2); o.hat = Math.max(0, u * 0.01); out.push(o); }
    }
    if (g > -31 && g < B.tueGone + 1) { const x = g < 0 ? T(f, [[B.hopIn - 4, 1.0], [B.hopIn + 4, 0.34]]) : T(g, [[B.tueOut - 4, 0.34], [B.tueOut, 0.31], [B.tueGone, 1.02]]), o = MO("tue", "tue", at0(pl, x, 1.02 + 0.02 * Math.abs(Math.sin((g / 12) * Math.PI)), 0), 0.5);
      if (g < 0) { hopM(o, f, B.hopIn - 3, 8, 0.1); o.tn = T(f, [[B.turn0, 0], [B.turn1, 1], [B.back, 1], [B.back + 4, 2]]); o.sq += ring(f, B.turn1, 0.06, 3, 0.9); o.look = f < 600 ? [-0.6, 0] : [0, 0]; o.roll += 0.05 * sn(g, 0.52); }
      else { const see = stepOf(g, B.tueSees, B.tueSees + 3); o.roll = 0.05 * sn(g, 0.52) * (1 - see); o.look = [T(g, [[0, 0], [10, 0], [13, -0.6], [22, -0.4]]), T(g, [[0, 0], [12, 0], [15, -0.9], [22, -0.9]])]; o.mouth = see > 0.5 ? "o" : "grin"; o.brow = see * 1.2; o.sq += -0.12 * win(g, B.tueSees + 1, B.tueOut + 1, 3, 2) + 0.1 * win(g, B.tueOut, 30, 2, 2); o.roll += -0.16 * stepOf(g, B.tueOut, B.tueOut + 4); o.lL = o.lR = lidEnv(g, 6, 1, 1, 1); }
      out.push(o); }
    return out;
  }
  if (id === 2) { const y = f < B.land ? 3.2 - 1.9 * clamp01((f - 34.5) / (B.land - 34.5)) ** 1.6 : 1.3, o = MO("mon", "mon", at0(pl, 0.07, y, -0.55), 1.56, { fx: 0.15 }); o.sq = f < B.land ? 0.09 : ring(f, B.land, -0.075, 4, 0.72) + br; o.hat = f < B.land ? 0.06 : 0.035 * Math.sin(clamp01((f - B.land) / 10) * Math.PI) ; o.hatR = ring(f, B.land, 0.1, 5, 0.6); o.look = [T(f, [[36, 0], [B.eyes0, 0], [56, -0.95], [69, -0.95]]), T(f, [[36, 0], [B.eyes0, 0.1], [56, 0.55]])]; blink(o, f, [B.blink0 + 3, 3]); o.brow = 0.5 * win(f, 60, 72, 4, 4); return [o]; }
  if (id === 3) { const n = Math.max(1, Math.min(117, Math.round(1 + 116 * smooth((f - B.count0 - 1) / (B.count1 - B.count0 - 1)) ** 1.25))), o = MO("mon", "mon", at0(pl, -0.06, 1.245, -0.6), 1.45, { fx: -0.155, num: n }); o.sq = br + 0.012 * sn(f, 1.5) * (f < B.count1 ? 1 : 0) + ring(f, B.count1, 0.04, 3, 0.9); o.look = [T(f, [[69, 0], [76, 0.7], [90, 0.8]]), T(f, [[69, 0], [80, 0.2]])]; blink(o, f, [83, 2]); o.mouth = f > 80 ? "smug" : "flat"; o.hatR = 0.03 * sn(f, 0.4); return [o]; }
  if (id === 7) { const o = MO("mon", "mon", at0(pl, 0.335, 1.1, -0.12), 0.565, { hat: 0 }); o.look = [T(f, [[212, 0], [B.mateLooks, 0], [B.mateLooks + 6, -0.95], [231, -0.95]]), 0.1]; blink(o, f, [225, 2]); o.sq = br; o.mouth = f > 224 ? "smug" : "flat"; o.brow = 0.5 * stepOf(f, 222, 226); return [o]; }
  if (id === 6) { const o = MO("mon", "mon", at0(pl, -0.6, BUS_Y + 0.735 + busBob(f), -0.12), 0.56); o.look = [0.8, 0.1]; o.lL = o.lR = 0.62; blink(o, f, [176, 3], [200, 3]); return [o]; }
  if (id === 8) { // TUESDAY rides in on the moving world, is almost there ... and is carried straight out again; MONDAY arrives instead
    const run = (g: number) => -runAt(g), x0 = 0.43; if (f >= B.tueIn - 2) { const x = f < B.tueHere ? T(f, [[B.tueIn - 2, 1.15], [B.tueHere, x0]]) : f < B.rev + 1 ? x0 : x0 + 0.9 * (run(f) - run(B.rev)); if (x < 1.2) { const o = MO("tue", "tue", at0(pl, x, 0.36, 0), 0.52, { feet: [0, 0] }); if (f < B.tueHere) trot(o, f); else { o.sq += ring(f, B.tueHere, -0.08, 3, 0.9); o.roll = f < B.rev ? 0 : -0.2 * stepOf(f, B.rev, B.rev + 4); } o.look = f < B.stop ? [-0.6, -0.4] : [-0.9, 0]; o.mouth = f < B.stop ? "grin" : "o"; o.brow = f < B.stop ? 0.4 : 1.4; out.push(o); } }
    if (f >= B.monIn - 2) { const x = T(f, [[B.monIn - 2, -1.25], [B.monHere, -0.38], [280, -0.37]]), o = MO("mon", "mon", at0(pl, x, 0.42, 0), 0.72, { feet: [0, 0] }); o.look = [T(f, [[262, 0.2], [B.monHere, 0.2], [279, 0.9]]), -0.2]; o.sq = br + ring(f, B.monHere, -0.06, 3, 0.9); o.roll = 0.05 * win(f, 262, 276, 3, 3); out.push(o); }
    return out; }
  if (id === 11) { out.push(...daySquares(f, 11)); if (f > 404) { const x = T(f, [[404, 1.2], [414, 0.56]]), o = MO("tue", "tue", at0(pl, x, 0.94, 0), 0.42, { feet: [0, 0] }); trot(o, f, f < 414 ? 1 : 0.6); o.look = [-0.2, -0.9]; o.blush = 1.5; out.push(o); } return out; }
  if (id === 12) { out.push(...daySquares(f, 12)); const gone = f >= B.tueOut2, x = gone ? T(f, [[B.tueOut2, 0.44], [B.tueOut2 + 2, 0.42], [B.tueOut2 + 9, 1.15]]) : 0.44; if (x < 1.1) { const o = MO("tue", "tue", at0(pl, x, 0.95, 0), 0.46, { feet: [0, 0] }), see = stepOf(f, B.flip1 + 2, B.flip1 + 5); for (const q of [427, 435, B.hope + 5, 452, 460]) hopM(o, f, q, 6, 0.07); o.look = [T(f, [[424, -0.5], [432, -0.5], [435, -0.9], [443, -0.9], [446, 0], [454, 0], [457, -0.5]]), T(f, [[424, -0.9], [432, -0.9], [435, 0], [454, 0], [457, -0.9]])]; o.blush = 1.4; if (see > 0.5) { o.mouth = "o"; o.brow = 1.4; o.look = [-0.4, -0.9]; } o.sq += -0.14 * win(f, B.flip1 + 2, B.tueOut2 + 1, 3, 2); o.roll = 0.05 * sn(f, 0.5) * (1 - see) + (gone ? -0.14 * stepOf(f, B.tueOut2 + 1, B.tueOut2 + 4) : 0); out.push(o); } return out; }
  if (id === 13) return daySquares(f, 13);
  if (id === 14) return daySquares(f, 14);
  return out;
};
/** a page turning over at f0: [how broad it looks 0..1, has it turned] */
const flipK = (f: number, f0: number): [number, boolean] => { const u = clamp01((f - f0 + 4) / 8); return [Math.abs(Math.cos(u * Math.PI)), u >= 0.5]; };
/** THE TWO ENORMOUS DAYS */
const daySquares = (f: number, id: number): Mon[] => {
  const B = BEAT, pl = shotAt(f).place, br = 0.006 * sn(f, 0.16);
  if (id === 11) return [1, 2].filter((d) => f >= (d === 1 ? B.day1 : B.day2) - 4).map((d) => { const q = d === 1 ? B.day1 : B.day2, u = clamp01((f - q + 4) / 5), o = MO("day" + d, "day", at0(pl, (d === 1 ? -1 : 1) * (0.405 + 1.1 * (1 - u) ** 2), 1.86, -0.5), 0.74, { day: d, torn: d === 2 }); o.sq = ring(f, q + 1, -0.1, 3.5, 0.8); o.roll = ring(f, q + 1, d === 1 ? -0.05 : 0.05, 4, 0.7) + ring(f, B.stamp, d === 1 ? 0.03 : -0.03, 4, 0.8); return o; });
  if (id === 12) { const [sx, on] = flipK(f, B.flip1), o = MO(on ? "mon1" : "day1", on ? "mon" : "day", at0(pl, on ? 0.12 : 0.12, 1.86, -0.6), on ? 1.16 : 1.02, { day: 1, sx }); const a = stepOf(f, 445, 462) * (on ? 0 : 1); o.roll = a * 0.022 * sn(f, 1.3) + ring(f, B.flip1 + 3, 0.05, 4, 0.8); o.sq = on ? ring(f, B.flip1 + 3, 0.09, 4, 0.75) + br : 0.015 * a * sn(f, 1.7); if (on) { o.look = [T(f, [[472, 0], [478, 0.8], [483, 0.8], [488, -0.6]]), T(f, [[472, 0], [478, 0.8]])]; blink(o, f, [480, 3]); o.hat = 0.1 * Math.sin(clamp01((f - B.flip1 - 2) / 9) * Math.PI); o.mouth = f > 478 ? "smug" : "flat"; } return [o]; }
  if (id === 13) { const t = stepOf(f, 506, 520); return [MO("day2", "day", at0(pl, 0.35, 1.74 + 0.004 * trem(f, t), -0.5), 0.46, { day: 2, torn: true, roll: 0.012 * t * sn(f, 1.6), curl: T(f, [[B.curl, 0], [B.curl + 7, 0.8], [B.no + 1, 0.8], [B.no + 5, 1]]), look: [T(f, [[B.no - 2, 0], [B.no + 3, -0.9]]), 0.4], lL: 0.5 + 0.5 * lidEnv(f, 536, 2, 1, 2) })]; }
  // both squares: the first one is MONDAY already, the second one turns on the word
  const [sx, on] = flipK(f, B.flip2), tw = f >= B.flip2 + 3 ? stepOf(f, B.flip2 + 3, B.flip2 + 8) : 0, A = MO("mon1", "mon", at0(pl, -0.53, 2.3, -0.5), 0.98), Z = MO(on ? "mon2" : "day2", on ? "mon" : "day", at0(pl, 0.53, 2.3, -0.5), on ? 0.98 : 0.9, { day: 2, sx, torn: true });
  A.look = [T(f, [[544, 0.7], [558, 0.7], [562, 0], [B.mates - 2, 0], [B.mates + 2, 0.9], [586, 0.9]]), 0]; Z.look = [T(f, [[558, 0], [B.mates, 0], [B.mates + 4, -0.9], [586, -0.9]]), 0]; for (const o of [A, Z]) { blink(o, f, [567, 2.5]); o.sq = br; o.mouth = f > B.mates + 2 ? "smug" : "flat"; } blink(A, f, [584, 2]); blink(Z, f, [586, 2]);
  Z.sq += on ? ring(f, B.flip2 + 3, 0.09, 4, 0.75) : 0.012 * sn(f, 1.7); Z.roll = ring(f, B.flip2 + 3, 0.05, 4, 0.8); A.sq += ring(f, B.flip2 + 3, -0.05, 4, 0.8); Z.hat = A.hat = 0.08 * tw * Math.sin(clamp01((f - B.flip2 - 3) / 9) * Math.PI); return [A, Z];
};
export const DAY1_N = (f: number) => monsAt(f)[0]?.num ?? 0;

// ================================================================ VENUS, the tired planet ================================================================
/** p = her middle, s = her radius; rot = how far she has turned (rad: the face and the bands slide); mask 0 on the brow .. 1 over the eyes */
export type Ven = { p: V3; s: number; rot: number; tilt: number; sq: number; lid: number; look: [number, number]; mouth: "flat" | "yawn" | "wobble" | "smile" | "o" | "tight"; yk: number; mask: number; brow: number; cheek: number; hotel: boolean };
export const venusAt = (f: number): Ven | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, V = (p: V3, s: number, o: Partial<Ven>): Ven => ({ p, s, rot: 0, tilt: 0, sq: 0, lid: 0.55, look: [0, 0], mouth: "flat", yk: 0, mask: 0, brow: 0, cheek: 0, hotel: true, ...o });
  if (id === 4) { const w = stepOf(f, B.spinTry - 4, B.notch - 3) * (f < B.notch ? 1 : 0), st = stepOf(f, B.notch - 1, B.notch + 3), o = V(at0(pl, trem(f, 0.005) * w, 1.34 + 0.012 * sn(f, 0.12), 0), 0.8, {}); o.rot = -0.3 - 0.05 * w * (1 - st) + 0.3 * st + ring(f, B.notch + 2, 0.03, 3, 0.9); o.tilt = -0.05 * w + ring(f, B.notch, 0.05, 4, 0.8); o.sq = -0.05 * w + ring(f, B.notch, 0.04, 3, 0.9); o.lid = Math.max(T(f, [[96, 0.62], [B.spinTry - 3, 0.62], [B.spinTry, 0.2], [B.notch, 0.95], [B.notch + 4, 0.55]]), lidEnv(f, 107, 2, 2, 2)); o.look = [T(f, [[96, 0], [104, 0.8], [112, -0.6], [118, 0.9], [130, 0.9], [134, 0]]), 0]; o.mouth = f < B.spinTry - 2 ? "flat" : f < B.notch ? "tight" : f < 131 ? "o" : "flat"; o.cheek = w; o.brow = T(f, [[110, 0], [116, 1], [126, 1], [131, 0]]); return o; }
  if (id === 5) { const y = win(f, B.yawn, B.mask - 1, 5, 4), m = T(f, [[B.mask - 1, 0], [B.mask + 3, 1.08], [B.mask + 5, 1]]), o = V(at0(pl, -0.02, 1.3 - 0.02 * stepOf(f, B.mask, 160), 0), 0.9, { rot: 0.1, tilt: 0.1 + 0.05 * stepOf(f, B.mask, 160) }); o.sq = 0.045 * y - 0.03 * stepOf(f, B.mask, B.mask + 4); o.mouth = y > 0.25 ? "yawn" : f < B.mask ? "flat" : "smile"; o.yk = y; o.lid = Math.max(0.62, y); o.brow = 1.2 * y; o.mask = m; o.cheek = 0.4 * y; return o; }
  if (id === 10) { // once round the sun in one sweep
    const u = T(f, [[B.go, 0], [B.round, 1]]), e = clamp01((f - B.go) / (B.round - B.go)), a = 0.957 + 2 * Math.PI * (0.55 * u + 0.45 * e), o = V(at0(pl, 1.25 * Math.cos(a), 0.6 + 1.42 * Math.sin(a), 0), 0.3, { hotel: true }); o.rot = 0.12 * u; o.tilt = 0.16 * Math.sin(e * Math.PI * 2) + ring(f, B.round, 0.08, 4, 0.7); o.lid = f < B.go - 1 ? 0.55 : f < B.round ? 0.02 : Math.max(0.6, 0); o.mouth = f < B.go ? "flat" : f < B.round ? "wobble" : "flat"; o.brow = f > B.go && f < B.round ? 1.4 : 0; o.look = f < B.round ? [0.4 * Math.cos(a), 0] : [0, 0]; o.sq = -0.08 * win(f, B.go - 4, B.go + 1, 3, 2) + ring(f, B.round, -0.05, 3, 0.9); return o; }
  return null;
};
/** a small square satellite that whizzes past the slow planet: p = its middle */
export type Sat = { p: V3; s: number; roll: number; look: [number, number]; lid: number; mouth: "grin" | "flat" | "o" };
export const satAt = (f: number): Sat | null => {
  const id = shotAt(f).id, pl = shotAt(f).place;
  if (id === 4) { const per = 9.5, u = ((f - 96) % per) / per, n = Math.floor((f - 96) / per), sd = n % 2 ? -1 : 1; if (f > 134) return null; return { p: at0(pl, sd * (-1.7 + 3.4 * u), 2.42 + 0.16 * Math.sin(u * Math.PI) - (n % 2 ? 0.02 : 0), sd > 0 ? 0.3 : -0.3), s: 0.4, roll: sd * -0.1, look: [sd * 0.8, 0.6], lid: 0.1, mouth: "grin" }; }
  if (id === 5) { const sl = stepOf(f, 146, 153); return { p: at0(pl, 0.12, 2.5 + 0.02 * sn(f, 0.2) - 0.03 * sl, 0.2), s: 0.4, roll: 0.06 + 0.16 * sl, look: [-0.7, 0.8], lid: Math.max(0.15 + 0.85 * sl), mouth: "flat" }; }
  return null;
};

// ================================================================ THE SUN ================================================================
/** p = the middle of its foot on the horizon, s = its radius; face 0..1 */
export type Sun = { p: V3; s: number; sq: number; look: [number, number]; lid: number; brow: number; mouth: "grin" | "o" | "wobble" | "flat"; ph: number; blush: number; face: boolean };
export const sunAt = (f: number): Sun | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT;
  if (id === 9) { const y = T(f, [[280, -0.52], [B.peek - 3, -0.46], [B.peek + 3, -0.16], [B.rise, -0.14], [B.rise + 9, 0.17], [335, 0.27]]), a = win(f, B.ahem, B.ahem + 6, 2, 3); return { p: at0(pl, 1.0, 0.2 + y + 0.05 * a, -0.95), s: 0.36, sq: 0.06 * a + ring(f, B.west, 0.06, 4, 0.8), look: [T(f, [[290, -0.8], [B.west + 6, -0.8], [326, -0.2]]), 0], lid: Math.max(0.03, lidEnv(f, 299, 1, 1, 1), lidEnv(f, 305, 1, 1, 1)), brow: f < B.west ? 0.6 + a : 1.2, mouth: f < B.ahem ? "flat" : f < B.west ? "o" : "grin", ph: f, blush: 0.8, face: true }; }
  if (id === 10) { const v = venusAt(f)!; return { p: at0(pl, 0, 0.6, -0.6), s: 0.72, sq: 0.012 * sn(f, 0.4), look: [Math.max(-1, Math.min(1, (v.p[0] - PL[pl][0]) * 1.2)), Math.max(-1, Math.min(1, (1.45 - v.p[1]) * 1.6))], lid: Math.max(0.12, lidEnv(f, 339, 1, 1, 1), lidEnv(f, 374, 1, 1, 1)), brow: 0.8, mouth: f > B.round - 4 ? "grin" : "flat", ph: f, blush: 0.6, face: true }; }
  return null;
};

// ================================================================ THE BUS ================================================================
export const BUS_Y = 0.4;
const busBob = (f: number) => 0.012 * Math.abs(sn(f, 0.42));
/** lid / look / mouth of the bus' own sleepy face; w = how far the wheels have rolled */
export type Bus = { p: V3; roll: number; lid: number; look: [number, number]; mouth: "flat" | "o" | "smug"; brow: number };
export const busAt = (f: number): Bus | null => { if (shotAt(f).id !== 6) return null; const see = stepOf(f, 193, 197); return { p: at0("race", 0, BUS_Y + busBob(f), 0), roll: 0.006 * sn(f, 0.42), lid: Math.max(0.55 - 0.4 * see, lidEnv(f, 172, 3, 3, 3), lidEnv(f, 207, 2, 1, 2)), look: [T(f, [[162, 0.6], [192, 0.6], [196, 0.2], [206, 0.95]]), T(f, [[162, 0], [192, 0], [197, 0.95], [206, 0.7]])], mouth: see > 0.5 ? "o" : "flat", brow: see }; };
/** the stone that overtakes the bus: broad, square, very proud */
export type Stone = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number };
export const stoneAt = (f: number): Stone | null => { if (shotAt(f).id !== 6 || f < 168) return null; const x = -1.6 + 3.3 * clamp01((f - 170) / 44), h = Math.abs(sn(f, 0.52)); return { p: at0("race", x, 0.1 + 0.05 * h, 0.5), s: 0.44, sq: 0.08 * (h - 0.5), roll: 0.05 * sn(f, 0.52), look: [T(f, [[170, 0.8], [188, 0.8], [192, -0.2], [202, -0.4], [206, 0.8]]), T(f, [[170, 0], [190, -0.8], [204, -0.8], [207, 0]])], lid: lidEnv(f, 199, 1, 1, 1) }; };

// ================================================================ THE BOARDS ================================================================
export type Board = { id: string; text: string; p: V3; w: number; h: number; size: number; roll: number; s: number; style: "gold" | "teal" | "rasp" | "sky" | "orange" | "plum"; arrow?: number };
const BD = (id: string, text: string, p: V3, w: number, h: number, size: number, style: Board["style"], o: Partial<Board> = {}): Board => ({ id, text, p, w, h, size, style, roll: 0, s: 1, ...o });
/** a board that slides in onto f0 */
const dropIn = (f: number, f0: number, from = 1.6, d = 6) => T(f, [[f0 - d, from], [f0, -0.03], [f0 + 2, 0.018], [f0 + 4, 0]]);
export const boardsAt = (f: number): Board[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, out: Board[] = [];
  if (id === 6) out.push(BD("deg", "465°C", at0(pl, 0.62 - runAt(f) * 0.4, 2.42, -3.2), 0.44, 0.17, 0.25, "rasp", { roll: 0.01 * sn(f, 0.2) }));
  if (id === 8) { const k = T(f, [[B.stop, 1], [B.rev + 3, -1.1], [B.rev + 6, -1]]); out.push(BD("arrow", "", at0(pl, 0.42, 2.0 + ring(f, B.rev, 0.05, 4, 0.8), -0.4), 0.34, 0.125, 0, k > 0 ? "teal" : "rasp", { arrow: k, roll: ring(f, B.rev, 0.08, 5, 0.6) + 0.01 * sn(f, 0.3) })); }
  if (id === 9) { out.push(BD("east", "EAST", at0(pl, -0.66, 2.02, -0.7), 0.36, 0.135, 0.21, "sky", { roll: 0.008 * sn(f, 0.2) })); out.push(BD("west", "WEST", at0(pl, 0.74, 2.02, -0.96), 0.4, 0.15, 0.24, f >= B.west ? "gold" : "plum", { roll: 0.008 * sn(f, 0.22, 1) + ring(f, B.west, 0.08, 4, 0.8), s: 1 + 0.12 * win(f, B.west - 1, B.west + 9, 3, 6) })); }
  if (id === 10 && f >= B.yearBoard - 6) out.push(BD("year", "1 YEAR", at0(pl, dropIn(f, B.yearBoard, 2.4), 2.5, 0), 0.62, 0.19, 0.31, "gold", { roll: ring(f, B.yearBoard, 0.04, 4, 0.8) + ring(f, B.round, 0.05, 4, 0.8) }));
  if (id === 11) { out.push(BD("cal", "", at0(pl, 0, 1.98, -0.62), 0.84, 0.46, 0, "plum")); out.push(BD("yr", "1 YEAR =", at0(pl, -0.42, 2.31, -0.55), 0.37, 0.09, 0.15, "gold")); if (f >= B.stamp - 3) { const u = stepOf(f, B.stamp - 3, B.stamp); out.push(BD("stamp", "1.9 DAYS", at0(pl, 0.445, 2.315, -0.3), 0.36, 0.11, 0.16, "rasp", { s: 1 + 0.9 * (1 - u) + ring(f, B.stamp, 0.08, 3, 0.9), roll: 0.06 + ring(f, B.stamp, 0.05, 3, 0.9) })); } }
  return out;
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "g0" | "g1";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "g0", "g1"], ALL: Who[] = ["bean", "g0", "g1"];
export const SIZE: Record<Who, number> = { bean: 1, g0: 0.7, g1: 0.7 };
export const partOf = (_w: Who, id: number): "all" | "head" => (id === 6 ? "head" : "all");
export const inShot = (id: number): Who[] => (id === 9 ? ["bean", "g0"] : id === 14 ? ALL : [1, 2, 3, 6, 7, 8, 11, 12, 13, 15].includes(id) ? ["bean"] : []);
/** shots over a counter / a sill: the arms hang close */
export const deskOf = (id: number) => id !== 8 && id !== 9;
export const BEAN_X = -0.272;
/** where he stands at frame f */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id, pl = shotAt(f).place, q = w === "bean" ? 0 : w === "g0" ? 1 : 2; if (!inShot(id).includes(w)) return undefined; const B = BEAT;
  switch (id) {
    case 1: return at0(pl, BEAN_X, -0.13); case 15: return at0(pl, T(f, [[590, -0.42], [611, -0.41], [621, BEAN_X]]), -0.13); case 2: return at0(pl, -0.48, -0.13); case 3: return at0(pl, 0.38, -0.13);
    case 6: return at0(pl, 0.21, BUS_Y + 0.715 - HEAD_Y + busBob(f), -0.12); case 7: return at0(pl, -0.315, -0.17, -0.12); case 8: return at0(pl, T(f, [[231, -0.32], [B.rev + 2, -0.32], [B.rev + 13, 0.34], [280, 0.34]]), 0);
    case 9: return at0(pl, [-0.03, -0.74, -1.3][q], 0, 0); case 11: return at0(pl, -0.13, -0.15); case 12: return at0(pl, -0.4, -0.13); case 13: return at0(pl, -0.22, -0.13); case 14: return at0(pl, [0, -0.68, 0.68][q], [-0.04, 0.02, 0.02][q], 0);
  } return undefined;
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.tueSees, 0, "tuesdaylooksup", 1), e1(BEAT.tueOut, 0, "TUESDAYOUT", 1), e1(BEAT.land, 1.6, "MONDAYLANDS", 2), e1(BEAT.eyes0, 0, "slowlook", 2), e1(BEAT.count0, 0, "COUNTER", 3), e1(BEAT.count1, 0.7, "DAY117", 3),
  e1(BEAT.spinTry, 0, "WINDUP", 4), e1(BEAT.notch, 1.0, "NOTCH", 4), e1(BEAT.yawn, 0, "YAWN", 5), e1(BEAT.mask + 3, 0.3, "MASK", 5),
  e1(BEAT.stone0, 0, "STONE", 6), e1(BEAT.mateLooks, 0, "NEIGHBOUR", 7), e1(BEAT.tueHere, 0.2, "tuesdayhere", 8), e1(BEAT.rev, 0.9, "BACKWARDS", 8), e1(BEAT.monHere, 0.6, "MONDAYHERE", 8),
  e1(BEAT.peek, 0, "SUNPEEKS", 9), e1(BEAT.ahem, 0, "AHEM", 9), e1(BEAT.west, 0.8, "WEST", 9), e1(BEAT.go, 0, "ROUND", 10), e1(BEAT.yearBoard, 0.4, "YEARBOARD", 10), e1(BEAT.round, 0.4, "ROUNDDONE", 10),
  e1(BEAT.day1 + 1, 0.6, "DAYONE", 11), e1(BEAT.day2 + 1, 0.6, "DAYTWO", 11), e1(BEAT.stamp, 1.2, "STAMP", 11), e1(BEAT.flip1, 0, "FLIPONE", 12), e1(BEAT.flip1 + 3, 1.2, "MONDAYONE", 12), e1(BEAT.tueOut2, 0, "TUESDAYOUT2", 12),
  e1(BEAT.look2, 0, "EYESWANDER", 13), e1(BEAT.curl, 0, "CURL", 13), e1(BEAT.no, 0, "NO", 13), e1(BEAT.flip2, 0, "FLIPTWO", 14), e1(BEAT.flip2 + 3, 1.4, "MONDAYTWO", 14), e1(BEAT.sink, 0, "CROWDSINKS", 14), e1(BEAT.mates, 0, "matesnod", 14),
  e1(BEAT.hopIn + 5, 0.2, "TUESDAYHOPSIN", 15), e1(BEAT.turn0, 0, "TURNSROUND", 15), e1(BEAT.wink, 0, "WINK", 15), e1(BEAT.jump, 0.3, "MONDAYHOPS", 15),
];
/** the soft brightening of the picture 0..1 */
export const flashAt = (f: number): number => { let k = 0; for (const [q, a, d] of [[BEAT.west, 0.12, 10]]) if (f >= q - 1 && f < q + d) k = Math.max(k, a * (f < q + 1 ? smooth((f - q + 1) / 2) : 1 - smooth((f - q - 1) / (d - 1)))); return k; };
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); if (s.id === 9) return ["dawn", "gold", moodAt(f)[0]]; if (s.id === 13) return ["gold", "dusk", moodAt(f)[0]]; return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id; return id === 9 ? 0.42 * (1 - moodAt(f)[0]) : id === 13 ? 0.3 * moodAt(f)[0] : id === 2 ? 0.16 : 0; };
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; /** the coloured glow on cheeks and brow */ spec: number; /** the long flat beard 0..1 */ beard: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, spec: 0, beard: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = Math.max(o.lidL, k); o.lidR = Math.max(o.lidR, k); };
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
const blinks = (o: Pose, f: number, ...q: number[]) => q.forEach((p) => lids(o, lidEnv(f, p, 1, 1, 1)));
/** THE FROZEN HOLIDAY FACE of frame 0 (and how the film ends): a grin that is much too big, small pupils */
const frozen = (o: Pose) => { o.mouth = "grin"; o.mk = 1.5; o.brow = 11; o.eyeK = 1.1; o.pupil = 0.62; o.blush = 1.5; o.turn = 0.12; o.look = [0, 0]; o.tilt = -0.05; o.shrug = 0.02; };
const FZ = ["turn", "eyeK", "brow", "tilt", "blush", "pupil", "shrug"] as const;
const act = (w: Who, f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, g = loopG(f), B = BEAT, q = w === "bean" ? 0 : w === "g0" ? 1 : 2; o.sq = 0.005 * Math.sin((f * 26 * 2 * Math.PI) / TOTAL + q); o.fl = f * 0.9;
  if (id === 1) { frozen(o); // only one eye twitches; then his eyes follow TUESDAY out, and go up
    for (const t of B.twitch) o.lidL = Math.max(o.lidL, 0.62 * lidEnv(f, t, 1, 0.5, 1.2)); const up = stepOf(f, 27, 32); o.look = [T(f, [[0, 0], [11, 0], [14, 0.8], [22, 0.8], [27, 0.95], [31, 0.1]]), T(f, [[0, 0], [27, 0], [31, -0.95]])]; o.turn = T(f, [[0, 0.12], [11, 0.12], [15, 0.24], [26, 0.34], [31, 0.05]]); o.pitch = -0.14 * up; o.mk = 1.5 - 0.5 * up; o.brow = 11 + 4 * up; o.sq += -0.05 * stepOf(f, 28, 35); o.neck = 0.02 * up; o.tilt += 0.012 * Math.sin((g / 12) * Math.PI); o.bL = 4 * lidEnv(f, 6, 2, 3, 2); return o; }
  if (id === 2) { const h = f - B.land; o.turn = T(f, [[36, 0.05], [44, 0.05], [54, 0.4], [69, 0.44]]); o.look = [T(f, [[36, 0], [46, 0], [52, 0.9], [69, 0.95]]), T(f, [[36, -0.6], [40, 0], [50, 0], [57, -0.4]])]; o.mouth = f < 41 ? "o" : f < 60 ? "grin" : "wobble"; o.mk = 1.35; o.eyeK = 1.15; o.pupil = 0.58; o.brow = 14; o.blush = 1.3; jmp(o, f, B.land, 9, 0.05); o.sq += h > 9 ? ring(f, B.land + 9, -0.07, 3, 0.9) : 0; o.hatY = h > 0 ? 0.045 * Math.sin(clamp01((h - 1) / 13) * Math.PI) : 0; o.hatR = h > 0 ? 0.12 * Math.sin(clamp01(h / 13) * Math.PI * 2) + 0.05 * stepOf(h, 10, 14) : 0; o.shrug = 0.05 * stepOf(f, 50, 58); o.lean = -0.02 * stepOf(f, 52, 60); o.tilt = -0.05; blinks(o, f, 48); return o; }
  if (id === 3) { const u = stepOf(f, 70, 90); o.turn = T(f, [[69, -0.3], [76, -0.25], [84, -0.12], [92, 0]]); o.look = [T(f, [[69, -0.9], [84, -0.9], [89, 0]]), T(f, [[69, 0.1], [84, 0.3], [90, 0]])]; o.mouth = f < 75 ? "grin" : f < 80 ? "smile" : f < 85 ? "flat" : "wobble"; o.mk = 1.4 - 0.5 * u; o.eyeK = 1 - 0.3 * u + 0.4 * stepOf(f, 89, 92); o.pupil = 0.65 + 0.1 * u; o.brow = 12 - 6 * u; o.worry = 26 * u; o.sq += -0.07 * u; o.neck = 0.035 * u; o.shrug = -0.03 * u; o.hatY = -0.012 * u; o.hatR = 0.05 + 0.13 * u; o.beard = 0.72 * stepOf(f, 74, 90); o.lidR = 0.3 * u; o.lidL = 0.34 * u; o.tilt = 0.1 * u; o.blush = 1.2 - 0.6 * u; o.lean = 0.02 * sn(f, 0.9) * (1 - u); blinks(o, f, 79, 87); return o; }
  if (id === 6) { o.turn = T(f, [[162, 0.3], [170, 0.05], [186, 0.1], [192, -0.35], [200, -0.35], [205, 0.3]]); o.look = [T(f, [[162, 0.6], [170, 0], [184, 0], [190, -0.9], [200, -0.7], [205, 0.8]]), T(f, [[162, 0], [188, 0], [192, 0.4], [204, 0.7]])]; o.mouth = f < 192 ? "grin" : "o"; o.mk = 1.2; o.brow = 6 + 8 * stepOf(f, 190, 194); o.eyeK = 0.4 + 0.5 * stepOf(f, 190, 194); o.tilt = 0.04 * sn(f, 0.21); blinks(o, f, 178, 203); return o; }
  if (id === 7) { const s = stepOf(f, B.mateLooks + 1, B.mateLooks + 5); o.mouth = f < B.mateLooks + 2 ? "grin" : f < 225 ? "wobble" : "grin"; o.mk = 1.4; o.eyeK = 0.5 + 0.65 * s; o.pupil = 1 - 0.4 * s; o.brow = 7 + 6 * s; o.turn = T(f, [[212, -0.15], [216, 0], [221, 0.4], [225, 0.4], [229, 0.05]]); o.look = [T(f, [[212, 0], [215, 0], [219, 0.95], [225, 0.95], [228, 0]]), 0]; o.blush = 1.4; jmp(o, f, 212, 6, 0.05); o.tilt = -0.06 * s; blinks(o, f, 215, 226); return o; }
  if (id === 8) { // the ground runs: he walks on the spot; then it runs the other way and takes him along
    const r = stepOf(f, B.rev, B.rev + 4), h = stepOf(f, B.rev + 12, B.rev + 17), wk = f < B.stop ? 1 : f < B.rev ? 0 : f < B.rev + 14 ? 1.5 : 0, ph = f * (f < B.rev ? 0.55 : 0.95), s = Math.sin(ph); o.lR = [0, 0.055 * wk * Math.max(0, s)]; o.lL = [0, 0.055 * wk * Math.max(0, -s)]; o.hop = 0.012 * wk * Math.abs(s); o.aR = [0.02 * wk * s, 0.03 * wk]; o.aL = [-0.02 * wk * s, 0.03 * wk];
    o.lean = -0.03 * (1 - r) + 0.15 * win(f, B.stop, B.rev + 2, 2, 3) - 0.17 * win(f, B.rev, B.rev + 15, 3, 6) + ring(f, B.rev + 14, 0.05, 4, 0.7); o.turn = T(f, [[231, 0.2], [B.tueIn, 0.35], [B.stop, 0.35], [B.rev + 2, 0.5], [262, 0.5], [269, -0.4], [280, -0.42]]); o.look = [T(f, [[231, 0], [236, 0.8], [262, 0.95], [268, -0.9], [276, -0.9], [279, 0]]), T(f, [[231, 0], [240, 0.5], [262, 0.4], [272, 0.3], [279, 0]])];
    o.mouth = f < B.stop ? "grin" : f < 266 ? "o" : "wobble"; o.mk = 1.25; o.eyeK = 0.4 + 0.7 * r; o.pupil = 1 - 0.35 * r; o.brow = 6 + 8 * r; o.hatX = 0.05 * win(f, B.rev, B.rev + 12, 3, 6); o.hatY = 0.12 * win(f, B.rev, B.rev + 14, 4, 6); o.hatR = 0.2 * win(f, B.rev, B.rev + 14, 4, 6); o.blow = 0.8 * win(f, B.rev, B.rev + 16, 3, 8); o.wind = -1; o.shrug = 0.04 * h; blinks(o, f, 243, 271); return o; }
  if (id === 9) { // everybody waits for the sun in the EAST; it comes up behind them; they turn round in a wave
    const k0 = [B.west - 1, B.west + 3, B.west + 7][q], k = stepOf(f, k0, k0 + 4), T1 = -0.62; o.turn = T1 + (0.62 + 0.42) * k; o.look = [-0.85 + (0.85 + 0.85) * k, k > 0.5 ? 0.1 : -0.12]; o.mouth = k > 0.5 ? "o" : q === 1 ? "flat" : "smile"; o.mk = 0.9; o.eyeK = 0.15 + 0.9 * k; o.pupil = 1 - 0.32 * k; o.brow = 3 + 11 * k; o.shR = o.shL = 0; jmp(o, f, k0 - 1, 7, 0.09); const m = stepOf(f, 327 + q, 332 + q); if (m > 0.5) { o.mouth = q ? "wobble" : "half"; } o.tilt = 0.03 * sn(f, 0.18, q * 2) * (1 - k); o.pitch = 0; o.sq += 0.02 * Math.max(0, sn(f, 0.36, q)) * (1 - k); if (!k) { const c = win(f, 300 + 3 * q, 312 + 2 * q, 3, 3); o.neck = -0.02 * c; o.sq += 0.025 * c; o.brow += 4 * c; } blinks(o, f, 287 + 5 * q, 304 + 4 * q, 330 + q); o.lL = [0, 0.05 * Math.max(0, sn(f, 0.6)) * (q === 1 && f < 312 ? 1 : 0)]; return o; }
  if (id === 11) { o.turn = T(f, [[376, 0], [380, -0.22], [390, -0.22], [395, 0.26], [402, 0.2], [408, 0]]); o.look = [T(f, [[376, 0], [380, -0.6], [390, -0.6], [394, 0.7], [401, 0.7], [404, 0.4], [B.toLens - 2, 0.4], [B.toLens + 1, 0]]), T(f, [[376, -0.8], [B.toLens - 2, -0.85], [B.toLens + 1, 0]])]; o.pitch = -0.12 * (1 - stepOf(f, 408, 412)); o.mouth = f < 392 ? "smile" : f < 404 ? "o" : "flat"; o.mk = 0.9; o.eyeK = 0.4 + 0.4 * win(f, 393, 412, 3, 3); o.brow = 7; o.bR = 9 * stepOf(f, B.toLens, B.toLens + 3); jmp(o, f, B.day1, 6, 0.04); jmp(o, f, B.day2, 6, 0.04); jmp(o, f, B.stamp, 8, 0.02); o.hatY += 0.03 * Math.sin(clamp01((f - B.stamp - 1) / 9) * Math.PI); o.lidL = 0.35 * stepOf(f, B.toLens, B.toLens + 3); o.lidR = 0.2 * stepOf(f, B.toLens, B.toLens + 3); blinks(o, f, 387, 417); o.tilt = 0.06 * stepOf(f, B.toLens, B.toLens + 4); return o; }
  if (id === 12) { const s = stepOf(f, B.flip1 + 1, B.flip1 + 5), h = f < 462 ? 1 : 0; [429, 437, 446, 454].forEach((t) => jmp(o, f, t, 6, 0.045 * h + 0.0)); o.turn = T(f, [[424, 0.2], [434, 0.3], [440, 0.42], [446, 0.42], [452, 0.18], [476, 0.2], [481, 0.42], [486, 0]]); o.look = [T(f, [[424, 0.4], [434, 0.4], [438, 0.95], [446, 0.95], [450, 0.4], [474, 0.4], [479, 0.95], [484, 0.9], [487, 0]]), T(f, [[424, -0.9], [434, -0.9], [438, 0.2], [446, 0.2], [450, -0.9], [474, -0.8], [479, 0.2], [487, 0]])]; o.mouth = s < 0.5 ? (f < 460 ? "grin" : "smile") : f < 476 ? "o" : "wobble"; o.mk = 1.3; o.wet = 0.7 * (1 - s); o.eyeK = 0.6 + 0.5 * s; o.pupil = 1.1 - 0.5 * s; o.brow = 9 + 5 * s; o.pitch = -0.1; o.blush = 1.5 - 0.5 * s; jmp(o, f, B.flip1 + 2, 7, 0.07); o.hatY += 0.13 * Math.sin(clamp01((f - B.flip1 - 2) / 10) * Math.PI); o.hatR = 0.1 * s; o.sq += -0.06 * stepOf(f, 479, 486); o.shrug = 0.03 * win(f, 455, 468, 6, 2); blinks(o, f, 442, 473, 485); return o; }
  if (id === 13) { const n = stepOf(f, B.no - 1, B.no + 3), l = stepOf(f, B.look2, B.look2 + 8); o.turn = T(f, [[490, -0.05], [B.look2, 0], [B.look2 + 9, 0.24], [B.no, 0.26], [B.no + 4, 0.14]]); o.look = [T(f, [[490, 0], [B.look2 - 6, 0], [B.look2, 0.5], [B.look2 + 5, 0.5], [B.look2 + 10, 0.9], [544, 0.9]]), T(f, [[490, 0], [B.look2, 0], [B.look2 + 5, -0.3], [B.look2 + 10, -0.8]])]; o.mouth = f < 500 ? "flat" : f < B.no - 2 ? "purse" : "wobble"; o.mk = 1; o.eyeK = 0.35 + 0.35 * l + 0.45 * n; o.pupil = 1 - 0.15 * l - 0.32 * n; o.brow = 4 + 4 * l + 7 * n; o.worry = 20 * n; o.neck = 0.012 * l + 0.03 * n; o.shrug = 0.03 * l + 0.02 * n; o.sq += -0.05 * n; o.hatY = 0.05 * Math.sin(clamp01((f - B.no) / 6) * Math.PI); o.hatR = 0.03 * l + 0.06 * n; o.p = at(p, trem(f, 0.0035) * n, 0, 0); o.cheek = 0.35 * win(f, 506, 522, 4, 3); o.tilt = -0.04 * n; o.blush = 1.1; blinks(o, f, 497, 500, 519); return o; }
  if (id === 14) { const k0 = B.sink + 2 * q, s = stepOf(f, k0, k0 + 8), z = stepOf(f, B.flip2 + 2, B.flip2 + 5); o.turn = [0.08, 0.3, -0.3][q]; o.look = [T(f, [[544, 0.6], [562, [0.4, 0.8, -0.2][q]], [B.sink + 8, [0, 0.5, -0.5][q]]]), T(f, [[544, -0.95], [B.sink, -0.95], [B.sink + 8, 0.55]])]; o.mouth = z < 0.5 ? "flat" : s < 0.5 ? "o" : "frown"; o.mk = 1; o.eyeK = 0.5 + 0.5 * z * (1 - s); o.pupil = 1 - 0.35 * z * (1 - s); o.brow = 7 + 7 * z - 10 * s; o.worry = 24 * s; jmp(o, f, B.flip2 + 2 + q, 7, 0.07); o.sq += -0.1 * s + 0.03 * win(f, k0 - 5, k0 + 1, 3, 2); o.neck = 0.045 * s; o.shrug = -0.045 * s; o.lidL = o.lidR = 0.42 * s; o.tilt = [0.05, -0.09, 0.09][q] * s; o.pitch = 0.12 * s; o.hatY = 0.07 * Math.sin(clamp01((f - B.flip2 - 3 - q) / 9) * Math.PI) - 0.01 * s; o.hatR = [0.06, -0.05, 0.05][q] * s; o.lean = [0.02, 0.03, -0.03][q] * s * sn(f, 0.16); blinks(o, f, 549 + q, 581 + 2 * q); return o; }
  if (id === 15) { // full of hope ... and the frozen holiday face is back
    const h = stepOf(f, B.turn1 - 1, B.turn1 + 3), m = stepOf(f, 611, 618); o.turn = T(f, [[590, 0.3], [600, 0.34], [612, 0.26]]); o.look = [T(f, [[590, 0.6], [594, 0.9], [612, 0.85]]), T(f, [[590, 0.1], [600, 0.15], [608, 0.1]])]; o.mouth = h < 0.5 ? "grin" : "smile"; o.mk = h < 0.5 ? 1.3 : 0.3; o.wet = 0.9 * (1 - h); o.eyeK = 0.7 + 0.35 * h; o.pupil = 1.15 - 0.5 * h; o.brow = 9 + 3 * h; o.blush = 1.5; o.tilt = 0.05 * (1 - h); jmp(o, f, B.hopIn + 1, 6, 0.04); blinks(o, f, 591, 608);
    if (m > 0) { const c = P0(p); frozen(c); for (const k of FZ) o[k] = o[k] + (c[k] - o[k]) * m; o.look = [o.look[0] * (1 - m), o.look[1] * (1 - m)]; if (m > 0.35) { o.mouth = "grin"; o.mk = 0.7 + 0.8 * m; } o.tilt += 0.012 * Math.sin((g / 12) * Math.PI) * m; } return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? act(who, f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.806];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const VN_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  coral: "#ff5d4e", coralDk: "#c8344a", mint: "#4fd8ae", mintDk: "#1f9a8c", mid: "#27357c", midDk: "#161c50", petrol: "#0f7f8e", petrolDk: "#0a5068", shoe: "#2b2350", shoeDk: "#17112f",
  mon: "#8f97e2", monDk: "#5a5cb4", monBand: "#2f2b78", monLo: "#46459a", monHi: "#b9c0fa", tue: "#ff9a24", tueDk: "#ec5a1c", tueBand: "#c8285c", yolk: "#ffd23a", yolkDk: "#f08a1e", cream: "#fff2cf",
  plum: "#6c1f58", plumDk: "#3c1244", wood: "#f08a50", woodDk: "#a83e44",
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
/** whole figures: the floor (y = 0) at .735 of the height; cy = the height of the lens */
const FLO = (f: number, p: Place, w: number, x = 0, ease?: CK["ease"], cy?: number): CK => FR(f, at(PL[p], x, 0, 0), w, 0.735, 40, 0, { hy: 0, ease, cy });
export const CAMS: Record<number, CK[]> = {
  1: [TAB(0, "station", 1.29), TAB(36, "station", 1.26, 0, "push")],
  2: [TAB(36, "land", 1.7), TAB(BEAT.land, "land", 1.7, 0, "lin"), TAB(69, "land", 1.63, 0, "push")],
  3: [TAB(69, "count", 1.5), TAB(96, "count", 1.42, 0.0, "push")],
  4: [TAB(96, "space", 2.05), TAB(138, "space", 1.95, 0, "push")],
  5: [TAB(138, "space2", 1.9), TAB(162, "space2", 1.8, 0, "push")],
  6: [FLO(162, "race", 2.44, 0.02), FLO(212, "race", 2.38, 0.02, "push")],
  7: [TAB(212, "bus", 1.3, 0, undefined, 0.71), TAB(231, "bus", 1.26, 0, "push", 0.71)],
  8: [FLO(231, "back", 1.62, 0), FLO(BEAT.stop, "back", 1.62, 0.02, "in"), FLO(BEAT.rev + 12, "back", 1.6, -0.02, "in"), FLO(280, "back", 1.57, 0, "push")],
  9: [FLO(280, "dawn", 2.5, -0.13), FLO(BEAT.west, "dawn", 2.46, -0.13, "push"), FLO(336, "dawn", 2.4, -0.13, "push")],
  10: [TAB(336, "year", 2.3), TAB(376, "year", 2.2, 0, "push")],
  11: [TAB(376, "days", 1.76), TAB(424, "days", 1.7, 0, "push")],
  12: [TAB(424, "first", 1.6), TAB(490, "first", 1.48, 0, "push")],
  13: [TAB(490, "second", 1.24), TAB(544, "second", 1.13, 0.02, "push")],
  14: [TAB(544, "twice", 2.24), TAB(590, "twice", 2.14, 0, "push")],
  15: [TAB(590, "station", 1.52), TAB(609, "station", 1.48, 0, "push"), TAB(620, "station", 1.29, 0, "in"), TAB(TOTAL, "station", 1.29, 0, "lin")],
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
export const rollAt = (f: number): number => { const id = shotAt(f).id; return id === 8 ? 0.02 * win(f, 233, BEAT.stop, 8, 4) - 0.045 * win(f, BEAT.rev, BEAT.rev + 18, 4, 9) : id === 5 ? 0.02 : 0; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25) * smooth((TOTAL - 1 - f) / 4); }   // (still again on the last frame) CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
