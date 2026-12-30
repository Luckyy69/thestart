// "Two people are fighting over one cake" (BdayShort). Bean Stories short, timed to words.ts. TOTAL 624 frames (20.8 s); the mix is exactly MIX_SAMPLES = 998400 samples at 48 kHz.
//
// THE PICTURE IDEA: ONE CAKE, TWO BIRTHDAYS. BEAN (a flat square paper crown) and a tiny, very broad, very dignified old LADY (square glasses, an enormous flat lilac hat) stare at each other over ONE square cake with a sleepy face.
//   RUNNING JOKE: the cake slides on its tray toward whoever stares harder: left, right, left. The party wall falls: twenty-three guests; two boards HAPPY BIRTHDAY; the year as a hillside of 365 square doors (12 months with their real days);
//   behind the doors they always miss each other; every head turns to every head; three people make three pairs; the wall of exactly 253 pairs (11 x 23); seventy people on the stairs; the level climbs to 99.9% and squashes the cake against the beam;
//   the school; the two of them again. LAST LAUGH: the cake gets nervous and splits into two; peace; a third guest rises with the same board; the cake snaps together = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, cakeAt, crowdAt, framesAt, doorsAt, monthsAt, levelAt, labelsAt, meterAt, wallAt, EVENTS, poseAt (people), CAMS. Picture and sound both read it: `node out/bday/cues.mjs [out.json]`.
// PLACES: every place has its own origin (PL); y = 0 is the GROUND LINE of the picture: the top edge of THE RAIL (screen .735: the cobalt cloth, the ledge ...), which carries the words. Everything is written in SUBJECT-PLANE metres (z = 0) and
//   drawn at depth z along the lens ray (bd_things.ts far()).
// SAFETY + gates: projects/bday-short/BDAY_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 624;
export const MIX_SAMPLES = 998400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm party wall, later on the calm sky */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["SAME", false]], 112], [[["BIRTHDAY?!", true]], 118]];
export const HOOK_OUT = 70, HOOK_TOP = 0.128, HOOK_X = 0.5, HOOK_BACK = 616;
export const HOOK_PULSE = [WF.people];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 624 frames = 40 beats of 15.6 frames (115.4 bpm); beat k starts at sample k * 24960 */
export const BEATS = 40, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  slideL1: 5, slideR1: 12, tremble: 18, wallFalls: WF.people, wallDown: 32, crowdHops: WF.room,
  pairHops: [52, 57, 62, 66, 70, 74, 78] as const, meter: WF.probably, theTwo: WF.share, boards: WF.birthday, turnTo: 102,
  flyBack: 124, waveA: WF.three, waveB: 156,
  duck5: 178, up5: 184, days: WF.days, look5: [193, 200] as const,
  how: WF.how, tilt: WF.how, blinks: [227, 230, 233] as const,
  turns: [240, WF.everybody, 253, WF.compares, 267] as const, trio: [WF.everybody2, 284, 290] as const, allGrin: 294,
  frames9: [303, 308, 313, 318, 322, 326] as const, rows10: 335, pairs: WF.pairs, blockHop: 364,
  rows11: 379, seventy: WF.seventy, wave11: WF.people2, level: 424, hit: WF.percent, settle: 470,
  school: WF.school, dive: 492, slide14: [521, 529, 538] as const, slide15: [551, 557, 562] as const, stop: WF.cake, wink: 575,
  nervous: 586, split: 590, peace: 594, third: 599, thirdUp: 604, gulp: 605, sink: 609, snap: 613, glare: 615,
  bubble: 592, bubbleOff: 612, endF: TOTAL,
} as const;

export type Look = "gold" | "rose" | "eve";
export type Place = "deck" | "sky" | "hill" | "doors" | "how" | "stand" | "trio" | "hall" | "pairs" | "stairs" | "level" | "school" | "class" | "close";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 50, "gold", "deck"),       // THE HOOK: the stare over the cake; the party wall falls: twenty-three guests
  S(2, 50, 92, "gold", "deck"),      // two at a time hop up; the half-half meter 50%
  S(3, 92, 118, "gold", "sky"),      // two boards HAPPY BIRTHDAY
  S(4, 118, 167, "gold", "hill"),    // the year as a hillside of 365 doors
  S(5, 167, 211, "rose", "doors"),   // behind the doors they miss each other: 365 DAYS
  S(6, 211, 237, "gold", "how"),     // so how?
  S(7, 237, 273, "rose", "stand"),   // every head turns to every head
  S(8, 273, 302, "gold", "trio"),    // three people = three pairs
  S(9, 302, 335, "rose", "hall"),    // pair after pair on the wall
  S(10, 335, 378, "gold", "pairs"),  // the wall of 253 pairs
  S(11, 378, 420, "eve", "stairs"),  // seventy people
  S(12, 420, 480, "eve", "level"),   // 99.9%: the level squashes the cake against the beam
  S(13, 480, 516, "gold", "school"), // the school
  S(14, 516, 549, "gold", "class"),  // nose to nose
  S(15, 549, 585, "rose", "close"),  // the cake slides left, right, left
  S(16, 585, TOTAL, "gold", "deck"), // THE LAST LAUGH = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT (allowed .74 - .81): the dark front of the rail stands there in every shot */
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
export const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** a thing that pops up at f0 (0 .. 1.2 .. 1) */
export const pop = (f: number, f0: number, d = 5) => (f < f0 ? 0 : k1(f, [[f0 - 0.5, 0], [f0 + d * 0.5, 1.18], [f0 + d * 0.8, 0.95], [f0 + d, 1]]));
/** cheap repeatable steps */
export const stepOf = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** a plain jump arc from f0 (n frames, h high) with a crouch before and a squash after: [height, squash] */
export const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.1 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.07 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.09, 3, 0.9)]; };

/** a smooth curve through keys [frame, x, y, z, size] (no stop at the keys) */
export const crv = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1); const n = K.length; if (f >= K[n - 1][0]) return K[n - 1].slice(1); let i = 0; while (f >= K[i + 1][0]) i++;
  const A = K[i], B = K[i + 1], P = K[Math.max(0, i - 1)], Q = K[Math.min(n - 1, i + 2)], d = B[0] - A[0], u = (f - A[0]) / d;
  return A.slice(1).map((v, j) => { const b = B[j + 1], m0 = i ? ((b - P[j + 1]) / (B[0] - P[0])) * d : b - v, m1 = i < n - 2 ? ((Q[j + 1] - v) / (Q[0] - A[0])) * d : b - v, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * b + (u3 - u2) * m1; });
};
/** bounces: arcs between the hits [frame, x, y, z], h = height of the arc after each hit */
export const arcs = (f: number, K: number[][], h: number[]): V3 => { const n = K.length; if (f <= K[0][0]) return [K[0][1], K[0][2], K[0][3]]; if (f >= K[n - 1][0]) return [K[n - 1][1], K[n - 1][2], K[n - 1][3]]; let i = 0; while (f >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = (f - A[0]) / (B[0] - A[0]); return [A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 4 * h[i] * u * (1 - u), A[3] + (B[3] - A[3]) * u]; };

// ---------------- THE PLACES ----------------
export const HEAD_Y = 1.3;
const PN: Place[] = ["deck", "sky", "hill", "doors", "how", "stand", "trio", "hall", "pairs", "stairs", "level", "school", "class", "close"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 40, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
const T = k1;
const wob = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
/** the hook's clock runs through frame 0 (-39 .. 91) */
export const gR = (f: number) => (f >= 585 ? f - TOTAL : f);

// ================================================================ WHO STANDS WHERE ================================================================
export type Kind = "bean" | "lady" | "otto" | "g0" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8";
export type Folk = Kind;
export type Who = "bean" | "lady" | "otto";
export const FOLKS: Who[] = ["bean", "lady", "otto"], ALL: Who[] = ["bean", "lady", "otto"];
export const SIZE: Record<Folk, number> = { bean: 1, lady: 0.86, otto: 0.98, g0: 1, g1: 1, g2: 1, g3: 1, g4: 1, g5: 1, g6: 1, g7: 1, g8: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => (id === 8 ? ALL : id === 9 ? ["bean"] : id === 13 ? [] : ["bean", "lady"]);
/** the table hides both arms from the elbow down */
export const deskOf = (id: number) => id !== 4;
/** how far from the middle the two stand in the hook / the last laugh */
export const apart = (g: number) => T(g, [[-39, 0.4], [-28, 0.42], [-24, 0.42], [-19, 0.5], [-14, 0.5], [-3, 0.355], [0, 0.35]]);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id, L = w === "lady"; if (!inShot(id).includes(w)) return undefined; const sx = L ? 1 : -1, y0 = L ? -0.55 : -0.64;
  if (id === 1 || id === 16) { const x = apart(gR(f)); return at0("deck", sx * x, y0); }
  if (id === 2) return at0("deck", sx * 0.35, y0 + 0.02);
  if (id === 3) return at0("sky", sx * 0.36, y0 - 0.04);
  if (id === 4) return at0("hill", sx * 0.44, 0);
  if (id === 5) { const q = f < BEAT.up5 - 3 ? 0 : 1, a = L ? (q ? [-1, 1] : [1, 1]) : q ? [1, 0] : [-1, 0], up = f < 175 ? 0 : T(f, q ? [[BEAT.up5 - 3, 0.62], [BEAT.up5 + 3, 0]] : [[BEAT.duck5 - 3, 0], [BEAT.duck5 + 2, 0.66]]); return at0("doors", a[0] * 0.375, a[1] * 0.66 + (L ? -0.64 : -0.805) - up); }
  if (id === 6) return at0("how", sx * 0.345, y0 - 0.02);
  if (id === 7) return at0("stand", sx * 0.35, y0);
  if (id === 8) return w === "bean" ? at0("trio", 0, -0.6) : at0("trio", sx * (L ? 0.6 : 0.575), L ? -0.5 : -0.62);
  if (id === 9) return at0("hall", -0.41, -0.68);
  if (id === 10) return at0("pairs", sx * 0.5, y0 - 0.02);
  if (id === 11) return at0("stairs", sx * 0.42, y0);
  if (id === 12) return at0("level", sx * 0.42, y0 - 0.03);
  if (id === 14) return at0("class", sx * 0.36, y0);
  return at0("close", sx * 0.345, y0 + 0.13);
};
export const growOf = (w: Folk, f: number) => (shotAt(f).id === 5 && (w === "bean" || w === "lady") ? 0.85 : shotAt(f).id === 8 ? 0.88 : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** the top edge of the rail over the ground line (m): cake and boards stand there */
export const tableY = (f: number) => 0.031 * picW(shotAt(f).id, f);
// ================================================================ THE CAKE ================================================================
export type Mouth = "smile" | "grin" | "o" | "flat" | "wobble" | "tight" | "frown" | "bliss";
/** p = the middle of its foot; s = its width (m); split = how far each half has slid out (its own widths) */
export type Cake = { p: V3; z: number; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: Mouth; brow: number; happy: number; blush: number; split: number; tray: number; trayDx: number };
const CK0 = (p: V3, s: number, o: Partial<Cake> = {}): Cake => ({ p, z: 0.16, s, sq: 0, roll: 0, look: [0, 0], lid: 0.42, mouth: "flat", brow: 0, happy: 0, blush: 1, split: 0, tray: 1, trayDx: 0, ...o });
/** the cake's place on its tray (m, - = toward BEAN): it slides toward whoever stares harder, with a run-up and an overshoot */
export const cakeX = (f: number): number => {
  const id = shotAt(f).id, g = gR(f), go = (K: [number, number][], d: number, f1 = f) => { let v = K[0][1]; for (let i = 1; i < K.length; i++) v += (K[i][1] - K[i - 1][1]) * whip(f1, K[i][0], d, 0.1, 0.12); return v; };
  if (id === 1) return go([[0, 0], [BEAT.slideL1, -0.05], [BEAT.slideR1, 0.05], [BEAT.tremble, 0]], 6, g);
  if (id === 14) return go([[0, 0], [BEAT.slide14[0], -0.05], [BEAT.slide14[1], 0.05], [BEAT.slide14[2], -0.03]], 7);
  if (id === 15) return go([[0, 0.02], [BEAT.slide15[0], -0.075], [BEAT.slide15[1], 0.075], [BEAT.slide15[2], -0.06], [BEAT.stop - 1, 0]], 5);
  return 0;
};
export const cakeAt = (f: number): Cake | null => { const c = cake0(f); if (c && shotAt(f).id !== 12) c.p = at(c.p, 0, tableY(f), 0); return c; };
const cake0 = (f: number): Cake | null => {
  const id = shotAt(f).id, g = gR(f), x = cakeX(f), v = cakeX(f) - cakeX(Math.max(shotAt(f).a, f - 1)), bl = (...q: number[]) => Math.max(...q.map((a) => lidEnv(f, a, 1, 0.8, 1.4)));
  const slide = (c: Cake) => { c.p = at(c.p, x, 0, 0); c.trayDx = -x; c.roll = -1.6 * v; c.look = [Math.max(-0.95, Math.min(0.95, c.look[0])), c.look[1]]; return c; };
  if (id === 1) { const c = CK0(at0("deck", 0, 0), 0.4); c.look = [T(g, [[0, 0], [3, -0.95], [9, -0.95], [12, 0.95], [18, 0.95], [21, 0], [27, 0], [32, -0.7], [40, 0.7], [49, 0]]), T(g, [[0, -0.5], [22, -0.5], [28, -0.95], [49, -0.9]])]; c.lid = Math.max(T(g, [[0, 0.1], [22, 0.05], [44, 0.3]]), bl(16, 43)); c.mouth = g < 23 ? "wobble" : "o"; c.brow = 1.2; c.sq = 0.03 * wob(g, 1.9) * (g < 23 ? 1 : 0) + ring(g, BEAT.wallDown, -0.12, 4, 0.8) + ring(g, BEAT.crowdHops, 0.06, 4, 0.8); return slide(c); }
  if (id === 16) { const u = f - BEAT.split, o = T(f, [[BEAT.split, 0], [BEAT.split + 2.5, 0.3], [BEAT.split + 4, 0.26], [BEAT.third - 1, 0.27], [BEAT.third + 3, 0.5], [BEAT.sink + 1, 0.5], [BEAT.snap - 1, -0.0], [BEAT.snap, 0]]), c = CK0(at0("deck", 0, 0), 0.4, { split: Math.max(0, o) });
    c.sq = 0.035 * wob(f, 2.1) * (f < BEAT.split ? 1.4 : 0) + ring(f, BEAT.split + 2, -0.08, 3, 0.9) + ring(f, BEAT.snap, 0.14, 3, 0.9) + 0.03 * wob(g, 1.9) * smooth((f - 617) / 5); c.look = f < BEAT.split ? [0.95 * Math.sign(wob(f, 1.2)), -0.4] : [T(f, [[590, 0], [603, 0], [605, 0.0], [616, 0]]), T(f, [[590, -0.5], [600, -0.5], [604, -0.8], [612, -0.8], [616, -0.5]])]; c.lid = Math.max(T(f, [[585, 0.02], [592, 0.05], [596, 0.35], [600, 0.35], [603, 0.03], [613, 0], [618, 0.1]]), bl(607)); c.mouth = f < BEAT.split ? "wobble" : f < BEAT.thirdUp ? "smile" : f < BEAT.snap ? "o" : "wobble"; c.happy = f > BEAT.peace && f < BEAT.third + 1 ? 1 : 0; c.brow = f < 594 || f > 603 ? 1.2 : 0; void u; return c; }
  if (id === 2) { const c = CK0(at0("deck", 0, 0), 0.4); c.look = [T(f, [[50, -0.8], [56, 0.8], [62, -0.8], [68, 0.8], [74, 0], [92, 0]]), -0.9]; c.lid = Math.max(0.12, bl(59, 80)); c.mouth = f < 84 ? "smile" : "o"; c.brow = 0.8; c.sq = 0.03 * wob(f, 0.8) + ring(f, BEAT.meter, 0.07, 4, 0.8); return c; }
  if (id === 3) { const c = CK0(at0("sky", 0, 0), 0.4); c.look = [T(f, [[92, 0], [100, 0], [104, -0.9], [109, -0.9], [112, 0.9], [118, 0.9]]), T(f, [[92, -0.95], [99, -0.6], [103, 0]])]; c.lid = Math.max(0.05, bl(107)); c.mouth = f < 104 ? "o" : "wobble"; c.brow = 1.3; c.sq = ring(f, BEAT.boards, -0.2, 4, 0.8); return c; }
  if (id === 6) { const c = CK0(at0("how", 0, 0), 0.4); c.lid = Math.max(T(f, [[211, 0.45], [218, 0.45], [221, 0.02]]), bl(BEAT.blinks[1])); c.mouth = f < 219 ? "flat" : "o"; c.brow = T(f, [[217, 0], [221, 1.6]]); c.roll = -0.09 * whip(f, BEAT.tilt, 6, 0.1, 0.15); c.sq = ring(f, BEAT.how, 0.08, 4, 0.8); return c; }
  if (id === 7) { const c = CK0(at0("stand", 0, 0), 0.4); c.look = [0.95 * headTurn(f, 0), -0.4]; c.lid = Math.max(0.15, bl(256)); c.mouth = f < 260 ? "flat" : "wobble"; c.sq = 0.02 * wob(f, 0.8); return c; }
  if (id === 10) { const c = CK0(at0("pairs", 0, 0), 0.52); c.look = [T(f, [[335, -0.7], [344, 0.7], [352, 0], [378, 0]]), -0.95]; c.lid = Math.max(0.05, bl(349, 370)); c.mouth = f < 354 ? "o" : "grin"; c.brow = 1.2; c.sq = ring(f, BEAT.pairs, 0.12, 4, 0.8) + 0.025 * wob(f, 0.7); return c; }
  if (id === 11) { const c = CK0(at0("stairs", 0, 0), 0.5); c.look = [T(f, [[378, 0.7], [386, -0.7], [394, 0.7], [402, 0]]), -0.95]; c.lid = Math.max(0.05, bl(390, 412)); c.mouth = f < 401 ? "wobble" : "o"; c.brow = 1.3; c.sq = 0.03 * wob(f, 0.9) + ring(f, BEAT.wave11, 0.09, 4, 0.8); return c; }
  if (id === 12) { const y = levelAt(f), sq = crushAt(f), c = CK0(at0("level", 0, y + 0.02), 0.46, { z: -0.5 }); c.sq = -sq + 0.03 * wob(f, 0.9) * (f < 463 ? 1 : 0.2); c.look = [T(f, [[420, 0], [430, 0], [434, -0.8], [442, 0.8], [450, 0], [463, 0], [472, -0.6], [476, 0.6]]), f < 463 ? T(f, [[420, 0.4], [450, -0.9]]) : 0.2]; c.lid = f < 463 ? T(f, [[420, 0.45], [434, 0.1], [452, 0]]) : T(f, [[463, 0], [468, 0.4]]); c.mouth = f < 440 ? "smile" : f < 463 ? "wobble" : "flat"; c.brow = f < 463 ? 1.2 : -0.6; c.blush = f < 463 ? 1 : 1.7; return c; }
  if (id === 14) { const c = CK0(at0("class", 0, 0), 0.4); c.look = [0.95 * Math.sign(x || 0.01), -0.4]; c.lid = Math.max(0.06, bl(526, 543)); c.mouth = "wobble"; c.brow = 1.2; c.sq = 0.025 * wob(f, 1.6); return slide(c); }
  if (id === 15) { const st = f - BEAT.stop, c = CK0(at0("close", 0, 0), 0.54); c.look = st < 0 ? [0.95 * Math.sign(x || 0.01), -0.4] : [T(f, [[566, 0], [570, 0], [572, -0.9], [574, -0.9], [577, 0.9], [580, 0.9], [583, 0]]), T(f, [[566, -0.2], [584, -0.5]])]; c.lid = Math.max(T(f, [[549, 0.3], [553, 0]]), bl(576.5)); c.mouth = st < 0 ? "o" : st < 9 ? "flat" : "wobble"; c.brow = 1.3; c.sq = 0.02 * wob(f, 1.6) + ring(f, BEAT.stop, -0.13, 4, 0.8); return slide(c); }
  return null;
};

// ================================================================ THE GUESTS (behind broad flat steps; p = the middle of the head) ================================================================
export type Guest = { key: string; kind: Folk; p: V3; z: number; s: number; turn: number; pitch: number; look: [number, number]; lid: number; mouth: MouthK; happy: number; brow: number; eyeK: number; sq: number; tilt: number; hatY: number };
const KG: Folk[] = ["g0", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8"];
type Seat = [number, number, number];   // x, y of the head, row
const row = (y: number, r: number, xs: number[]): Seat[] => xs.map((x) => [x, y, r]);
const spread = (n: number, d: number) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * d);
/** twenty-one guests + the two in front = twenty-three */
export const LAY23: Seat[] = [...row(0.88, 0, [-0.95, 0.95]), ...row(1.18, 1, spread(6, 0.34)), ...row(1.47, 2, spread(7, 0.335)), ...row(1.76, 3, spread(6, 0.34))];
/** sixty-eight + the two in front = seventy */
export const LAY70: Seat[] = [...row(0.86, 0, [-1.24, -0.95, 0.95, 1.24]), ...row(1.13, 1, spread(10, 0.262)), ...row(1.36, 2, spread(11, 0.254)), ...row(1.59, 3, spread(10, 0.262)), ...row(1.82, 4, spread(11, 0.254)), ...row(2.05, 5, spread(11, 0.254)), ...row(2.28, 6, spread(11, 0.254))];
export const ROWS70 = [0.86, 1.13, 1.36, 1.59, 1.82, 2.05, 2.28], ROWS23 = [0.88, 1.18, 1.47, 1.76];
const seatG = (pl: Place, q: Seat, i: number, s: number): Guest => ({ key: "g" + i, kind: KG[(i * 4 + q[2] * 2) % 9], p: at0(pl, q[0], q[1]), z: -0.9 - 0.13 * q[2], s, turn: 0, pitch: 0, look: [0, 0], lid: 0, mouth: "smile", happy: 0, brow: 6, eyeK: 0.3, sq: 0, tilt: 0, hatY: 0 });
/** every head turns to every head: -1 (left) .. 1 (right), a wave that runs across the crowd; x = where the head is */
export const headTurn = (f: number, x: number): number => { const D = [1, -1, 1, -1, 1], d = 2.2 * (x + 1); let v = 0, p = 0; BEAT.turns.forEach((a, i) => { v += (D[i] - p) * whip(f, a - 2 + d, 5, 0.08, 0.1); p = D[i]; }); return v; };
const blinkG = (f: number, i: number) => lidEnv((f + i * 17) % 53, 20, 1, 1, 1.5);
export const hop1 = (f: number, a: number, n = 8, h = 0.07) => 4 * h * clamp01((f - a) / n) * (1 - clamp01((f - a) / n));
/** the lottery: which two guests hop up together at each tick */
const LOT: [number, number][] = [[3, 17], [10, 1], [14, 6], [2, 19], [8, 12], [20, 4], [16, 11]];
export const crowdAt = (f: number): Guest[] => {
  const id = shotAt(f).id, up = (g: Guest, h: number) => { g.p = at(g.p, 0, h, 0); };
  if (id === 1) { if (f < BEAT.wallFalls) return []; return LAY23.map((q, i) => { const g = seatG("deck", q, i, 0.44), h = hop1(f, BEAT.crowdHops + 2 + 0.9 * q[2] + 0.5 * (i % 3), 9, 0.08), in1 = q[2] < 2 ? 1 : k1(f, [[26 + 3 * q[2], 0], [30 + 3 * q[2], 1.12], [33 + 3 * q[2], 1]]); up(g, -0.4 * (1 - in1) + h + 0.006 * wob(f, 0.5, i)); g.hatY = 0.5 * h; g.look = [-q[0] * 0.9, T(f, [[30, 0.6], [44, 0.5]])]; g.turn = -0.28 * q[0]; g.mouth = f < 37 + (i % 4) ? "o" : i % 3 ? "grin" : "smile"; g.happy = f > 41 && i % 3 === 0 ? 1 : 0; g.lid = blinkG(f, i); return g; }); }
  if (id === 2) return LAY23.map((q, i) => { const g = seatG("deck", q, i, 0.44); let h = 0, me = 0, foc = 0; BEAT.pairHops.forEach((a, k) => { if (LOT[k].includes(i)) { h += hop1(f, a, 8, q[2] === 3 ? 0.045 : 0.1); me = Math.max(me, win(f, a - 1, a + 10, 1, 2)); } if (f >= a) foc = k; }); const two = smooth((f - BEAT.theTwo + 2) / 3), [a, b] = LOT[foc], tx = (LAY23[i % 2 ? a : b][0] - q[0]) * (1 - two) + (-q[0]) * two; up(g, h + 0.006 * wob(f, 0.5, i)); g.hatY = 0.5 * h; g.turn = Math.max(-0.42, Math.min(0.42, 0.6 * tx)); g.look = [Math.max(-0.9, Math.min(0.9, 1.6 * tx)), two * 0.7]; g.eyeK = 0.3 + 0.7 * me + 0.4 * two; g.mouth = me > 0.3 ? "o" : two > 0.5 ? (i % 2 ? "o" : "grin") : "smile"; g.lid = me > 0.2 ? 0 : blinkG(f, i); return g; });
  if (id === 7) return LAY23.map((q, i) => { const g = seatG("stand", q, i, 0.44), t = headTurn(f, q[0]) * (i % 2 ? 1 : -1); g.turn = 0.46 * t; g.look = [0.95 * t, 0]; g.lid = blinkG(f, i) * (Math.abs(t) > 0.8 ? 1 : 0); g.eyeK = 0.5; g.brow = f > 258 ? -4 : 6; g.mouth = f < 260 ? (i % 3 ? "flat" : "purse") : i % 3 === 0 ? "frown" : i % 3 === 1 ? "purse" : "grin"; g.tilt = 0.05 * t; g.sq = 0.012 * wob(f, 0.9, i); return g; });
  if (id === 11) return LAY70.map((q, i) => { const g = seatG("stairs", q, i, 0.305), a = BEAT.rows11 + 3.1 * q[2] + 0.25 * Math.abs(q[0]) * 4, u = k1(f, [[a - 1, 0], [a + 3, 1.18], [a + 5, 0.95], [a + 7, 1]]), h = hop1(f, BEAT.wave11 + 2.0 * Math.abs(q[0]) + 0.6 * q[2], 8, 0.06); up(g, -0.34 * (1 - u) + h); g.hatY = 0.6 * h; g.look = [-q[0] * 0.5, 0.4]; g.turn = -0.2 * q[0]; g.mouth = f < 400 ? "smile" : i % 3 ? "grin" : "o"; g.happy = f > 404 && i % 4 === 0 ? 1 : 0; g.lid = blinkG(f, i); return g; });
  if (id === 10) return ([[-1.13, 0.6, 0], [1.13, 0.6, 0]] as Seat[]).map((q, i) => { const g = seatG("pairs", q, i + 3, 0.62), h = hop1(f, BEAT.pairs + 1 + i, 9, 0.06); up(g, h); g.hatY = h * 0.5; g.look = [-0.5 * Math.sign(q[0]), -0.95]; g.pitch = -0.35; g.mouth = f < 354 ? "o" : "grin"; g.eyeK = 0.8; g.lid = blinkG(f, i); return g; });
  if (id === 13) { const u = win(f, 480, 517, 1, 1); if (!u) return []; return (["bean", "lady"] as Folk[]).map((k, i) => { const g = seatG("school", [(i ? 1 : -1) * 0.034, WIN13[1] + (i ? 0.0 : 0.008), 0], i, i ? 0.075 : 0.08); g.kind = k; g.key = k; g.z = -0.3; g.turn = i ? -0.42 : 0.42; g.look = [i ? -0.95 : 0.95, 0]; g.brow = -8; g.mouth = i ? "purse" : "flat"; g.sq = 0.03 * wob(f, 0.9, i * 2); return g; }); }
  if (id === 14) return spread(4, 0.357).map((x, i) => { const g = seatG("class", [x, 1.3, 0], i + 1, 0.56), t = Math.max(-1, Math.min(1, cakeX(f - 1.5) * 22)); g.z = -0.7; g.turn = 0.34 * t - 0.12 * x; g.look = [0.9 * t, 0.6]; g.tilt = 0.06 * t; g.eyeK = 0.7; g.mouth = i % 2 ? "o" : "purse"; g.lid = blinkG(f, i); g.sq = 0.012 * wob(f, 0.8, i); return g; });
  if (id === 16) { const y = T(f, [[BEAT.third - 1, -0.62], [BEAT.thirdUp - 1, 0.62], [BEAT.thirdUp + 1, 0.57], [BEAT.sink, 0.57], [BEAT.sink + 1.5, 0.6], [BEAT.snap, -0.62]]); if (f < BEAT.third - 1 || f >= BEAT.snap) return []; const g = seatG("deck", [0, y, 0], 0, 0.58); g.key = "third"; g.kind = "g4"; g.z = -0.05; g.mouth = f < BEAT.sink - 1 ? "grin" : "o"; g.happy = f > 601 && f < 606 ? 1 : 0; g.look = [f < 606 ? 0 : T(f, [[606, -0.9], [608, 0.9]]), 0]; g.eyeK = 0.9; g.sq = ring(f, BEAT.thirdUp, -0.07, 3, 0.9); g.hatY = 0.02 * Math.abs(wob(f, 0.8)); return [g]; }
  return [];
};
/** the one window the lens dives to (school) */
export const WIN13: [number, number] = [0, 1.005];

// ================================================================ PAIRS, DOORS, MONTHS, THE LEVEL ================================================================
/** a square frame with two faces: s = its width */
export type Frame = { key: string; p: V3; z: number; s: number; a: Folk; b: Folk; c: number; k: number; roll: number; look: number; f0: number };
export const framesAt = (f: number): Frame[] => {
  const id = shotAt(f).id;
  if (id === 8) return ([["lady", "bean", -0.56, 0], ["bean", "otto", 0.56, 1], ["lady", "otto", 0, 2]] as [Folk, Folk, number, number][]).map(([a, b, x, i]) => ({ key: "t" + i, p: at0("trio", x, 1.42 + 0.008 * wob(f, 0.3, i)), z: -0.3, s: 0.5, a, b, c: i, k: pop(f, BEAT.trio[i], 5), roll: (i - 1) * 0.03 + swing(f, BEAT.trio[i], 0.08, 5, 0.7), look: 1, f0: BEAT.trio[i] })).filter((q) => q.k > 0.02);
  if (id === 9) { const P: [Folk, Folk, number, number][] = [["g0", "g3", 0.11, 0.3], ["g1", "g6", 0.535, 0.3], ["g2", "g8", 0.11, 0.74], ["g5", "g4", 0.535, 0.74], ["g7", "g0", 0.11, 1.18], ["g6", "g2", 0.535, 1.18]]; return P.map(([a, b, x, y], i) => ({ key: "h" + i, p: at0("hall", x, y), z: -0.3, s: 0.385, a, b, c: i, k: pop(f, BEAT.frames9[i], 5), roll: (i % 2 ? 1 : -1) * 0.02 + swing(f, BEAT.frames9[i], 0.1, 5, 0.7), look: 1, f0: BEAT.frames9[i] })).filter((q) => q.k > 0.02); }
  return [];
};
/** how many pairs the counter shows */
export const countAt = (f: number): number => { const id = shotAt(f).id; if (id === 9) return f < 328 ? BEAT.frames9.filter((a) => f >= a).length : Math.round(6 + 34 * smooth((f - 327) / 9)); if (id === 10) return Math.min(253, Math.round(40 + 213 * clamp01((f - BEAT.rows10) / (BEAT.pairs - BEAT.rows10 - 2)))); return 0; };
/** the wall of 253 pairs: 11 rows of 23 slide in from both sides, one after the other: [dx (m), dy (m)] */
export const rowIn = (f: number, r: number): [number, number] => { const a = BEAT.rows10 - 3 + 1.35 * r, u = clamp01((f - a) / 7); return [(r % 2 ? 1 : -1) * 3.2 * (1 - (1 - (1 - u) ** 3)) + (u >= 1 ? (r % 2 ? 1 : -1) * ring(f, a + 7, 0.02, 3, 0.9) : 0), 0.05 * Math.sin(clamp01((f - BEAT.blockHop - 0.9 * r) / 8) * Math.PI)]; };
/** the big doors (2 x 3): col -1 / 1, row 0..2; open 0 (shut) .. 1 */
export type Door = { key: string; p: V3; open: number; c: number; w: number; h: number };
export const DOOR_W = 0.68, DOOR_H = 0.56;
export const doorsAt = (f: number): Door[] => { if (shotAt(f).id !== 5) return []; const A = (x: number) => 1 - smooth((f - x) / 3), B = (x: number) => smooth((f - x) / 3), O: Record<string, number> = { "-1,0": A(BEAT.duck5 + 1), "1,1": A(BEAT.duck5 + 1), "1,0": B(BEAT.up5 - 3), "-1,1": B(BEAT.up5 - 3) }, out: Door[] = []; for (let r = 0; r < 3; r++) for (const c of [-1, 1]) out.push({ key: `d${c},${r}`, p: at0("doors", c * 0.375, r * 0.66 + 0.05), open: O[`${c},${r}`] ?? 0, c: r * 2 + (c > 0 ? 1 : 0), w: DOOR_W, h: DOOR_H }); return out; };
/** the twelve months as blocks of doors on the hillside: n = their real number of days */
export type Month = { key: string; p: V3; z: number; n: number; c: number };
export const DAYS12 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const monthsAt = (f: number): Month[] => { if (shotAt(f).id !== 4) return []; return DAYS12.map((n, i) => { const r = Math.floor(i / 3), c = (i % 3) - 1, d = 1.5 * r + 0.8 * (c + 1), h = hop1(f, BEAT.waveA + d, 9, 0.09) + hop1(f, BEAT.waveB + d, 8, 0.05); return { key: "m" + i, p: at0("hill", c * (0.97 - 0.02 * r), 0.36 + r * 0.72 + h), z: -0.5 - 0.1 * r, n, c: i }; }); };
/** the level's top edge (m) and how far the cake is squashed against the beam (0..1); the beam bends up (m) */
export const levelAt = (f: number) => T(f, [[420, 0.72], [BEAT.level, 0.72], [BEAT.level + 2, 0.68], [440, 1.08], [452, 1.22], [458, 1.27], [BEAT.hit, 1.5], [BEAT.hit + 3, 1.46], [480, 1.47]]);
export const crushAt = (f: number) => (f < BEAT.hit - 2 ? 0 : 0.52 * smooth((f - BEAT.hit + 2) / 2.5) + ring(f, BEAT.hit + 1, 0.06, 4, 0.8));
export const beamAt = (f: number) => T(f, [[BEAT.hit - 1, 0], [BEAT.hit + 1, 0.1], [BEAT.hit + 4, 0.06], [480, 0.065]]) + ring(f, BEAT.hit + 1, 0.02, 5, 0.8);
export const pctAt = (f: number) => (f < BEAT.level ? 50 : f >= BEAT.hit ? 99.9 : T(f, [[BEAT.level, 50], [440, 78], [452, 90], [458, 93], [BEAT.hit, 99]]));
/** the party wall: how far it has dropped (m) */
export const wallAt = (f: number) => { const id = shotAt(f).id; if (id === 16) return 0; if (id !== 1) return 9; const u = (f - BEAT.wallFalls + 1) / 9; return u <= 0 ? 0 : u < 0.25 ? -0.04 * Math.sin((u / 0.25) * Math.PI) : 4.2 * ((u - 0.25) / 0.75) ** 2; };
/** the half-half meter: k = its size */
export const meterAt = (f: number): { p: V3; w: number; h: number; k: number; fill: number } | null => { if (shotAt(f).id !== 2 || f < BEAT.meter - 3) return null; return { p: at0("deck", 0, 2.2), w: 1.72, h: 0.3, k: pop(f, BEAT.meter - 2, 6), fill: T(f, [[70, 0.1], [77, 0.64], [81, 0.44], [84, 0.51]]) }; };

// ================================================================ LABELS ================================================================
/** k = its size (0 .. 1.1 .. 1); hw / hh = half width / height (m) */
export type Label = { key: string; p: V3; z: number; k: number; roll: number; lines: [string, number][]; hw: number; hh: number; c: string; bg: [string, string]; stand: boolean; drop: number };
const RED: [string, string] = ["#ff5a5a", "#b81e4a"], TEAL: [string, string] = ["#28b8b4", "#0e6c88"], COB: [string, string] = ["#4470f0", "#2238a4"];
const myday = (pl: Place, x: number, y: number, key: string, roll = 0): Label => ({ key, p: at0(pl, x, y + 0.09), z: 0.2, k: 1, roll, lines: [["MY DAY", 0.105]], hw: 0.19, hh: 0.085, c: "#fff6d0", bg: RED, stand: true, drop: 0 });
export const labelsAt = (f: number): Label[] => labels0(f).map((l) => (l.stand ? { ...l, p: at(l.p, 0, tableY(f), 0) } : l));
const labels0 = (f: number): Label[] => {
  const id = shotAt(f).id, g = gR(f), out: Label[] = [], hit = (a: number) => T(f, [[a - 3, 0], [a - 0.5, 1.12], [a + 2, 0.96], [a + 4, 1]]);
  if (id === 1 || id === 16) { const x = apart(g) + 0.115, j = 0.02 * Math.abs(wob(g, 1.2)) * win(g, 17, 24, 2, 2) + hop1(g, BEAT.wallDown, 8, 0.03); out.push(myday("deck", -x, j, "l1", -0.02 + ring(g, BEAT.wallDown, 0.05, 4, 0.8)), myday("deck", x, j, "l2", 0.02 - ring(g, BEAT.wallDown, 0.05, 4, 0.8))); const th = crowdAt(f).find((q) => q.key === "third"); if (th) { const q = myday("deck", 0, th.p[1] - 0.57, "l3", ring(f, BEAT.thirdUp, 0.05, 4, 0.8)); q.z = 0.05; q.hw = 0.165; q.lines = [["MY DAY", 0.09]]; q.hh = 0.075; out.push(q); } }
  if (id === 3) for (const sd of [-1, 1]) { const a = BEAT.boards, u = clamp01((f - 91.5) / (a - 91.5)), y = f < a ? 2.2 - 0.9 * u * u : 1.3 + 0.05 * Math.sin(clamp01((f - a) / 6) * Math.PI) * Math.exp(-(f - a) / 6); out.push({ key: "hb" + sd, p: at0("sky", sd * 0.35, y), z: 0.05, k: 1, roll: sd * 0.02 + swing(f, a, 0.07 * sd, 6, 0.6), lines: [["HAPPY", 0.115], ["BIRTHDAY", 0.115]], hw: 0.305, hh: 0.16, c: "#fff6d0", bg: sd < 0 ? RED : RED, stand: false, drop: 1 }); }
  if (id === 5) { const n = Math.round(T(f, [[167, 212], [186, 365]])), full = f >= BEAT.days - 1; out.push({ key: "d365" + (full ? "" : n), p: at0("doors", 0, 1.45), z: 0.4, k: full ? T(f, [[BEAT.days - 1, 1], [BEAT.days + 1, 1.08], [BEAT.days + 3, 0.98], [BEAT.days + 5, 1]]) : 1 + 0.015 * wob(f, 1.6), roll: full ? swing(f, BEAT.days, 0.05, 5, 0.7) : 0, lines: [[full ? "365 DAYS" : String(n), full ? 0.26 : 0.3]], hw: 0.58, hh: 0.145, c: "#fff6d0", bg: COB, stand: false, drop: 0 }); }
  if (id === 9) { const n = countAt(f), last = BEAT.frames9.filter((a) => f >= a).pop() ?? 302; out.push({ key: "n" + n, p: at0("hall", -0.42, 1.27), z: 0.05, k: f < 327 ? 1 + 0.12 * Math.max(0, 1 - (f - last) / 4) : 1 + 0.03 * wob(f, 1.8), roll: -0.03, lines: [[String(n), 0.26]], hw: 0.24, hh: 0.17, c: "#fff6d0", bg: TEAL, stand: false, drop: 0 }); }
  if (id === 10) { const n = countAt(f), full = f >= BEAT.pairs - 1; out.push({ key: "p" + (full ? "F" : n), p: at0("pairs", 0, 2.68), z: 0.05, k: full ? T(f, [[BEAT.pairs - 1, 1], [BEAT.pairs + 1, 1.08], [BEAT.pairs + 3, 0.98], [BEAT.pairs + 5, 1]]) : 1 + 0.015 * wob(f, 1.8), roll: full ? swing(f, BEAT.pairs, 0.04, 5, 0.7) : 0, lines: [[full ? "253 PAIRS" : String(n), 0.32]], hw: 0.96, hh: 0.2, c: "#fff6d0", bg: RED, stand: false, drop: 0 }); }
  if (id === 11 && f > BEAT.seventy - 3) out.push({ key: "s70", p: at0("stairs", 0, 2.75), z: 0.05, k: hit(BEAT.seventy), roll: swing(f, BEAT.seventy, 0.03, 6, 0.6), lines: [["70 PEOPLE", 0.28]], hw: 0.88, hh: 0.19, c: "#fff6d0", bg: TEAL, stand: false, drop: 0 });
  if (id === 12) { const v = pctAt(f), sink = smooth((f - 459) / 3.5); if (sink < 1) { const q = myday("level", 0, -0.32 * sink, "pt" + v.toFixed(1), 0.012 * wob(f, 1.8)); q.lines = [[v.toFixed(1) + "%", 0.1]]; q.hw = 0.155; q.bg = COB; out.push(q); } if (f > BEAT.hit - 3) out.push({ key: "pcF", p: at0("level", 0, 1.262), z: -0.35, k: hit(BEAT.hit), roll: swing(f, BEAT.hit, 0.05, 5, 0.7), lines: [["99.9%", 0.23]], hw: 0.44, hh: 0.14, c: "#fff6d0", bg: RED, stand: false, drop: 0 }); }
  if (id === 14) out.push(myday("class", -0.5, 0, "l1", -0.02 + 0.01 * wob(f, 0.9)), myday("class", 0.5, 0, "l2", 0.02 - 0.01 * wob(f, 0.9)));
  return out;
};

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.slideL1, 0, "cakeleft", 1), e1(BEAT.slideR1, 0, "cakeright", 1), e1(BEAT.tremble, 0, "caketrembles", 1), e1(BEAT.wallFalls, 0, "WALLFALLS", 1), e1(BEAT.wallDown, 1.1, "WALLDOWN", 1), e1(BEAT.crowdHops, 0.3, "CROWDHOPS", 1),
  ...BEAT.pairHops.map((f, i) => e1(f, 0, "pairhop" + (i + 1), 2)), e1(BEAT.meter, 0.3, "FIFTY", 2), e1(BEAT.theTwo, 0, "alllookattwo", 2), e1(BEAT.boards, 1.3, "BOARDS", 3), e1(BEAT.turnTo, 0, "turntoeachother", 3),
  e1(BEAT.flyBack, 0, "FLYBACK", 4), e1(BEAT.waveA, 0.2, "MONTHWAVE1", 4), e1(BEAT.waveB, 0, "monthwave2", 4),
  e1(BEAT.duck5, 0, "duck", 5), e1(BEAT.duck5 + 4, 0.2, "doorsshut", 5), e1(BEAT.up5, 0, "doorsopen", 5), e1(BEAT.days, 0.9, "DAYS", 5), ...BEAT.look5.map((f, i) => e1(f, 0, "miss" + (i + 1), 5)),
  e1(BEAT.how, 0.4, "HOW", 6), ...BEAT.blinks.map((f, i) => e1(f, 0, "blink" + (i + 1), 6)), ...BEAT.turns.map((f, i) => e1(f, 0, "HEADWAVE" + (i + 1), 7)),
  ...BEAT.trio.map((f, i) => e1(f, 0.35, "TRIOPAIR" + (i + 1), 8)), e1(BEAT.allGrin, 0, "grins", 8), ...BEAT.frames9.map((f, i) => e1(f, 0.25, "frame" + (i + 1), 9)),
  e1(BEAT.rows10, 0, "ROWSFLOOD", 10), e1(BEAT.pairs, 1.2, "PAIRS", 10), e1(BEAT.blockHop, 0, "wallwave", 10),
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => e1(Math.round(BEAT.rows11 + 3.1 * i), 0, "row" + (i + 1), 11)), e1(BEAT.seventy, 0.7, "SEVENTY", 11), e1(BEAT.wave11, 0.2, "crowdwave", 11),
  e1(BEAT.level, 0, "LEVELSTARTS", 12), e1(BEAT.hit, 1.5, "PERCENT", 12), e1(BEAT.settle, 0, "cakesighs", 12), e1(BEAT.dive, 0, "DIVE", 13),
  ...BEAT.slide14.map((f, i) => e1(f, 0, "slide14_" + (i + 1), 14)), ...BEAT.slide15.map((f, i) => e1(f, 0, "SLIDE" + (i + 1), 15)), e1(BEAT.stop, 1.0, "CAKE", 15), e1(BEAT.wink, 0, "cakelooks", 15),
  e1(BEAT.nervous, 0, "nervous", 16), e1(BEAT.split, 0.4, "SPLIT", 16), e1(BEAT.peace, 0, "peace", 16), e1(BEAT.third, 0, "thirdrises", 16), e1(BEAT.thirdUp, 0.5, "THIRD", 16), e1(BEAT.gulp, 0, "bothlook", 16), e1(BEAT.sink, 0, "thirdsinks", 16), e1(BEAT.snap, 0.6, "SNAP", 16), e1(BEAT.glare, 0, "glareagain", 16),
];
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return [s.look, s.look, 0]; };
export const shadeOf = (_w: Folk, _f: number): number => 0;
export const warmOf = (_w: Folk, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; /** the coloured glow on cheeks and brow */ spec: number; /** the long flat beard 0..1 */ beard: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, spec: 0, beard: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** both of them at once: sd = +1 BEAN (he stands left and looks right), -1 the lady; m = +1 toward the other one */
const act = (w: Who, f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, B = w === "bean", L = w === "lady", sd = B ? 1 : -1, g = gR(f);
  const bl = (...q: number[]) => { const k = Math.max(o.lidL, ...q.map((a) => lidEnv(f, a, 1, 0.6, 1.4))); lids(o, k); }, eyes = () => { o.pupil = 1 - 0.18 * o.eyeK; }, up = () => { o.brow = 6 + 7 * o.eyeK; };
  const stare = (k: number) => { o.turn = sd * 0.45; o.look = [sd * 0.95, 0.05]; o.brow = -9 * k; o.eyeK = B ? 1.1 : 0.55; o.mouth = B ? "frown" : "purse"; o.mk = 1; if (L) lids(o, 0.3); };
  o.sq = 0.006 * wob(id === 1 || id === 16 ? g : f, 0.27, L ? 2 : 0); if (L) { o.mouth = "flat"; lids(o, 0.22); o.blush = 0.8; }
  if (id === 1 || id === 16) {
    if (g >= 0) { // THE HOOK: the hard stare; the wall falls; twenty-three
      const st = 1 - smooth((g - BEAT.wallFalls) / 3); stare(1); const push = 0.05 * T(g, [[0, 0.7], [3, 0.2], [8, 1], [12, 0.5], [16, 1.3], [22, 1.3], [26, -0.6], [34, 0]]); o.bend = sd * push;
      o.turn = sd * T(g, [[0, 0.45], [22, 0.48], [27, 0.05], [31, -0.1], [37, L ? 0.15 : 0.1], [49, 0.02]]); o.look = [sd * T(g, [[0, 0.95], [22, 0.95], [26, 0.2], [31, -0.4], [38, 0.3], [45, 0.5]]), T(g, [[0, 0.05], [23, 0.05], [28, -0.9], [40, -0.95], [49, -0.7]])]; o.pitch = T(g, [[24, 0], [30, -0.3], [49, -0.25]]); o.brow = st * -9 + (1 - st) * (L ? 8 : 13); o.eyeK = T(g, B ? [[0, 1.15], [22, 1.25], [27, 1.35], [49, 1.05]] : [[0, 0.7], [22, 0.75], [27, 1.0], [49, 0.7]]); eyes();
      const squint = B ? 0 : 0.32; lids(o, Math.max(squint * st, lidEnv(g, B ? 14 : 9, 1, 0.5, 1.2), lidEnv(g, B ? 36 : 40, 1, 0.6, 1.4))); if (B && g > 5 && g < 21) o.lidR = Math.max(o.lidR, 0.4 * Math.max(0, wob(g, 1.7)));
      o.mouth = g < 24 ? (B ? "frown" : "purse") : g < 40 ? "o" : B ? "grin" : "flat"; o.mk = 1.15; o.cheek = B ? 0.5 * st * (0.7 + 0.3 * wob(g, 0.5)) : 0; o.tilt = sd * T(g, [[0, 0.06], [8, -0.02], [16, 0.08], [22, 0.1], [28, -0.06], [49, 0]]); o.sq += 0.01 * wob(g, 1.9) * win(g, 4, 23, 3, 2) + ring(g, BEAT.wallDown, -0.04, 4, 0.8); jmp(o, g, BEAT.wallDown, 8, B ? 0.05 : 0.035); o.hatY = 0.07 * Math.sin(clamp01((g - BEAT.wallDown - (L ? 1 : 0)) / 11) * Math.PI); o.blush = 1.1; return o; }
    // THE LAST LAUGH: the stare, peace, the third one, the stare again
    stare(1); const calm = T(f, [[BEAT.split, 0], [BEAT.peace, 1], [BEAT.third + 2, 1], [BEAT.thirdUp + 1, 0]]), third = T(f, [[BEAT.third, 0], [BEAT.thirdUp, 1], [BEAT.snap - 1, 1], [BEAT.glare + 2, 0]]); o.brow = T(f, [[587, -9], [592, 9], [609, 13], [613, 11], [617, -9]]) * (L ? 0.9 : 1); o.eyeK = T(f, B ? [[585, 1.15], [592, 0.9], [598, 0.6], [604, 1.35], [612, 1.3], [624, 1.15]] : [[585, 0.7], [592, 0.7], [598, 0.4], [604, 1.15], [612, 1.0], [624, 0.7]]); eyes();
    lids(o, L ? T(f, [[587, 0.32], [591, 0.05], [612, 0], [618, 0.32]]) : 0); bl(B ? 607 : 608.5); o.happy = calm > 0.6 && f > BEAT.peace && f < BEAT.third + 2 ? 1 : 0; o.mouth = f < BEAT.split ? (B ? "frown" : "purse") : f < BEAT.peace ? "o" : f < BEAT.third + 2 ? (B ? "grin" : "smile") : f < BEAT.glare ? "o" : B ? "frown" : "purse"; o.mk = 1.15; o.look = [sd * 0.95, T(f, [[585, 0.05], [590, 0.7], [594, 0.3], [603, 0.1], [610, 0.25], [616, 0.05]])]; o.bend = sd * T(f, [[585, 0.05], [590, 0.0], [600, 0], [604, -0.07], [611, -0.05], [618, 0.01], [624, 0.035]]); o.tilt = sd * T(f, [[585, 0.08], [592, -0.05], [598, 0.05], [604, -0.08], [611, -0.05], [624, 0.06]]); o.turn = sd * T(f, [[585, 0.45], [595, 0.3], [600, 0.35], [624, 0.45]]); o.cheek = B ? 0.5 * T(f, [[585, 1], [590, 0], [615, 0], [622, 0.7]]) : 0; o.sq += 0.01 * wob(g, 1.9) * (1 - calm) * (1 - third) * T(f, [[618, 1], [622, 0]]) + ring(f, BEAT.thirdUp, 0.04, 3, 0.9); jmp(o, f, BEAT.thirdUp, 6, 0.03); o.hatY = 0.05 * Math.sin(clamp01((f - BEAT.thirdUp) / 8) * Math.PI); o.blush = 1.1; return o;
  }
  if (id === 2) { const t = f; o.turn = sd * T(t, [[50, 0.1], [54, -0.25], [60, 0.25], [66, -0.2], [72, 0], [84, 0.1], [88, 0.1]]); o.look = [sd * T(t, [[50, 0.2], [54, -0.8], [60, 0.8], [66, -0.7], [72, 0.2], [84, 0], [92, 0.2]]), T(t, [[50, -0.9], [80, -0.95], [85, 0], [92, 0]])]; o.pitch = T(t, [[50, -0.3], [80, -0.35], [85, 0]]); o.eyeK = T(t, [[50, 0.7], [72, 1], [82, 0.8], [86, 1.3]]) * (L ? 0.8 : 1); eyes(); up(); o.mouth = t < 72 ? (B ? "grin" : "flat") : t < 84 ? "o" : B ? "wobble" : "purse"; o.mk = 1.2; if (L && t < 80) lids(o, 0.2); o.sq += BEAT.pairHops.reduce((q, a) => q + ring(f, a, 0.014, 3, 0.9), 0) - 0.04 * smooth((t - 85) / 4); o.tilt = sd * 0.05 * wob(f, 0.25); bl(B ? 64 : 69, B ? 88 : 90); return o; }
  if (id === 3) { const t = f - BEAT.boards; o.turn = sd * T(f, [[92, 0], [BEAT.turnTo, 0.02], [BEAT.turnTo + 5, 0.46], [118, 0.46]]); o.look = [sd * T(f, [[92, 0], [BEAT.turnTo - 1, 0], [BEAT.turnTo + 3, 0.95]]), T(f, [[92, -0.95], [100, -0.95], [105, 0]])]; o.pitch = T(f, [[92, -0.25], [101, -0.3], [105, 0]]); o.sq += t < 0 ? -0.02 : ring(f, BEAT.boards, L ? -0.12 : -0.09, 4, 0.8); o.eyeK = T(f, [[92, 1], [96, 1.4], [104, 1.25], [118, 1.1]]) * (L ? 0.85 : 1); eyes(); o.brow = T(f, [[104, 13], [111, 13], [115, -8]]); o.mouth = f < 111 ? "o" : B ? "frown" : "purse"; o.mk = 1.25; o.bend = sd * T(f, [[100, 0], [103, -0.04], [108, 0.03], [118, 0.05]]); o.hatY = 0.03 * Math.sin(clamp01((f - BEAT.boards) / 8) * Math.PI); if (L) lids(o, 0.32 * smooth((f - 112) / 3)); bl(B ? 99.5 : 101); return o; }
  if (id === 4) { o.turn = sd * T(f, [[118, 0.2], [124, -0.15], [140, -0.3], [150, 0.3], [160, -0.1]]); o.look = [sd * T(f, [[118, 0.7], [123, -0.3], [138, -0.8], [149, 0.8], [160, 0]]), T(f, [[118, 0], [124, -0.6], [160, -0.9]])]; o.pitch = T(f, [[118, 0], [128, -0.3], [167, -0.35]]); o.eyeK = T(f, [[118, 0.7], [128, 1.2], [167, 1.1]]) * (L ? 0.7 : 1); eyes(); up(); o.mouth = f < 124 ? (B ? "smile" : "flat") : B ? "o" : f < 147 ? "purse" : "o"; o.mk = 1.2; o.aR = [0.01 * wob(f, 0.8), 0.015]; o.aL = [-0.01 * wob(f, 0.8), 0.015]; o.hop = hop1(f, BEAT.waveA + 1 + (L ? 1 : 0), 8, 0.06) + hop1(f, BEAT.waveB + 1 + (L ? 1 : 0), 7, 0.035); o.hatY = hop1(f, BEAT.waveA + 2, 10, 0.07); o.sq += ring(f, BEAT.waveA + 9, -0.05, 4, 0.8); o.lean = sd * 0.015 * wob(f, 0.3); o.tilt = 0.05 * wob(f, 0.2, L ? 1.5 : 0); bl(B ? 131 : 135, B ? 153 : 149); return o; }
  if (id === 5) { const q = f < BEAT.up5 - 3 ? 0 : 1, s = q ? -sd : sd; // (they look for each other at the wrong door, always just missed)
    o.turn = s * (q ? T(f, [[181, -0.2], [190, -0.3], [BEAT.look5[0] + 2, 0.4], [BEAT.look5[1], 0.4], [204, 0], [211, 0]]) : T(f, [[167, -0.35], [171, -0.35], [175, 0.35]])); o.look = [s * (q ? T(f, [[181, -0.7], [191, -0.8], [BEAT.look5[0] + 1, 0.9], [BEAT.look5[1], 0.9], [203, 0], [211, 0]]) : T(f, [[167, -0.9], [171, -0.9], [174, 0.9]])), L ? T(f, [[181, 0.2], [191, 0.2], [195, 0.8], [201, 0.8], [204, 0]]) : T(f, [[181, 0], [191, 0], [195, -0.7], [201, -0.7], [204, 0]])]; o.eyeK = L ? 0.7 : 1.05; eyes(); up(); o.mouth = f < 178 ? (B ? "o" : "flat") : f < 202 ? (B ? "purse" : "flat") : B ? "frown" : "purse"; o.mk = 1.2; o.worry = f > 201 ? 5 : 0; o.tilt = s * 0.06 * wob(f, 0.35); o.sq += ring(f, BEAT.up5 + 3, -0.05, 4, 0.8) + ring(f, BEAT.days, -0.05, 4, 0.8) - (f > 201 ? 0.04 * smooth((f - 201) / 4) : 0); bl(B ? 169 : 173, B ? 203 : 205); return o; }
  if (id === 6) { const k = whip(f, BEAT.tilt, 6, 0.1, 0.15); o.turn = sd * T(f, [[211, 0.3], [216, 0.05], [237, 0.04]]); o.look = [sd * T(f, [[211, 0.9], [215, 0.05]]), T(f, [[211, 0.3], [216, 0]])]; o.tilt = (B ? -0.15 : -0.13) * k; o.bend = -0.03 * k; o.eyeK = T(f, [[211, 0.7], [218, 0.8], [222, 1.35], [237, 1.2]]) * (L ? 0.8 : 1); eyes(); up(); o.mouth = f < 219 ? (B ? "wobble" : "flat") : f < 229 ? "o" : B ? "purse" : "flat"; o.mk = 1.3; o.shrug = 0.025 * win(f, 219, 234, 3, 4); o.sq += ring(f, BEAT.how, 0.045, 4, 0.8); o.hatY = 0.035 * Math.sin(clamp01((f - 219) / 8) * Math.PI); bl(B ? BEAT.blinks[0] : BEAT.blinks[2]); return o; }
  if (id === 7) { const t = headTurn(f, p[0] - PL.stand[0]) * (B ? 1 : -1) * (f > 258 ? 1 : 1); o.turn = 0.46 * t; o.look = [0.95 * t, 0]; o.tilt = 0.05 * t; o.bend = 0.03 * t; o.eyeK = (B ? 1.1 : 0.6) + 0.1 * wob(f, 0.8); eyes(); o.brow = f > 258 ? -7 : 8; o.mouth = B ? (f < 258 ? "o" : "crook") : "purse"; o.mk = 1.2; if (L) lids(o, 0.25); o.hatR = -0.05 * t; o.sq += 0.014 * wob(f, 0.9); bl(B ? 251 : 264); return o; }
  if (id === 8) { const G = smooth((f - BEAT.allGrin) / 3), up8 = T(f, [[287, 0], [291, 1], [295, 1], [298, 0]]); if (B) { const x = T(f, [[273, -1], [281, -1], [284, 1], [289, 1], [292, 0]]); o.turn = 0.46 * x; o.look = [0.95 * x, -0.9 * up8]; o.mouth = f < BEAT.allGrin ? (f % 12 < 6 ? "o" : "purse") : "grin"; o.eyeK = 1.1; o.tilt = 0.06 * x; } else { const x = L ? T(f, [[273, 1], [283, 1], [286, 0.4], [289, 1], [294, 1], [297, 0.3]]) : T(f, [[273, -1], [289, -1], [297, -0.3]]); o.turn = 0.42 * x; o.look = [0.95 * x, -0.9 * up8]; o.mouth = G > 0.5 ? "grin" : L ? "purse" : "o"; o.eyeK = L ? 0.6 : 0.8; if (L) lids(o, 0.2 * (1 - G)); } eyes(); up(); o.mk = 1.15; o.sq += BEAT.trio.reduce((q, a, i) => q + ring(f, a, [L ? 0.06 : 0, B ? 0.05 : 0, B ? 0 : 0.05][i], 3.5, 0.9), 0) + ring(f, BEAT.trio[0], B ? 0.05 : 0, 3.5, 0.9); jmp(o, f, BEAT.allGrin, 7, 0.03); bl(B ? 287 : L ? 280 : 293); return o; }
  if (id === 9) { const F9 = BEAT.frames9, i = Math.max(0, F9.filter((a) => f >= a - 1).length - 1), Y = [0.75, 0.75, 0, 0, -0.8, -0.8], a0 = F9[i], u = smooth((f - a0 + 1) / 3), y = Y[Math.max(0, i - 1)] + (Y[i] - Y[Math.max(0, i - 1)]) * u; o.turn = T(f, [[302, 0.2], [306, 0.4], [327, 0.42], [331, -0.1]]); o.look = f < 328 ? [i % 2 ? 0.95 : 0.65, y] : [T(f, [[328, 0.8], [332, 0]]), T(f, [[328, -0.8], [332, -0.95]])]; o.pitch = 0.3 * y; o.eyeK = 0.9 + 0.08 * i; eyes(); up(); o.mouth = f < 320 ? (i % 2 ? "grin" : "o") : f < 328 ? "wobble" : "o"; o.mk = 1.25; o.sq += F9.reduce((q, a) => q + ring(f, a, 0.028, 3, 0.9), 0); o.tilt = 0.05 * (i % 2 ? 1 : -1) * u; o.bend = 0.03 * u * (i % 2 ? 1 : -1); bl(311, 330); return o; }
  if (id === 10) { const a = f - BEAT.pairs; o.turn = sd * T(f, [[335, -0.3], [342, 0.3], [350, 0], [364, 0.1], [370, 0.4], [378, 0.4]]); o.look = [sd * T(f, [[335, -0.9], [342, 0.9], [350, 0], [366, 0.1], [370, 0.95]]), T(f, [[335, -0.6], [350, -0.95], [366, -0.9], [370, 0]])]; o.pitch = T(f, [[335, -0.2], [350, -0.4], [366, -0.3], [370, 0]]); o.eyeK = T(f, [[335, 0.9], [354, 1.4], [366, 1]]) * (L ? 0.8 : 1); eyes(); up(); o.mouth = f < 366 ? "o" : B ? "crook" : "purse"; o.mk = 1.3; o.sq += ring(f, BEAT.pairs, -0.09, 4, 0.8); jmp(o, f, BEAT.pairs + 1, 8, 0.05); o.hatY = 0.07 * Math.sin(clamp01(a / 11) * Math.PI); o.tilt = 0.04 * wob(f, 0.3, L ? 1 : 0); if (L) lids(o, 0.3 * smooth((f - 368) / 3)); bl(B ? 346 : 344, B ? 373 : 367); return o; }
  if (id === 11) { o.turn = sd * T(f, [[378, 0.35], [384, -0.35], [392, 0.3], [400, 0], [420, 0.05]]); o.look = [sd * T(f, [[378, 0.8], [384, -0.9], [392, 0.8], [400, 0]]), T(f, [[378, 0], [384, -0.6], [400, -0.95], [412, -0.95], [416, 0]])]; o.pitch = T(f, [[378, 0], [396, -0.35], [412, -0.35], [416, 0]]); o.eyeK = (0.8 + 0.5 * smooth((f - 380) / 20)) * (L ? 0.8 : 1); eyes(); up(); o.mouth = f < 388 ? (B ? "smile" : "flat") : f < 413 ? "o" : "wobble"; o.mk = 1.25; o.sq += ring(f, BEAT.seventy, -0.07, 4, 0.8) + 0.012 * wob(f, 0.7); jmp(o, f, BEAT.wave11, 8, 0.045); o.hatY = 0.05 * Math.sin(clamp01((f - BEAT.wave11) / 10) * Math.PI); o.tilt = sd * 0.05 * wob(f, 0.24); bl(B ? 389 : 393, B ? 414 : 411); return o; }
  if (id === 12) { const h = f - BEAT.hit; o.turn = sd * T(f, [[420, 0.15], [426, 0.05], [462, 0.0], [472, 0.1], [476, 0.4]]); o.look = [sd * T(f, [[420, 0.5], [426, 0.4], [470, 0.35], [475, 0.9]]), T(f, [[420, 0], [426, -0.6], [440, -0.95], [470, -0.95], [475, 0]])]; o.pitch = T(f, [[420, 0], [440, -0.4], [470, -0.4], [475, 0]]); o.eyeK = T(f, [[420, 0.7], [440, 1], [462, 1.2], [465, 1.45], [480, 1.1]]) * (L ? 0.82 : 1); eyes(); up(); o.mouth = f < 430 ? (B ? "smile" : "flat") : f < 463 ? (B ? "wobble" : "purse") : f < 474 ? "o" : B ? "grin" : "flat"; o.mk = 1.3; o.sq += (h < 0 ? 0.01 * wob(f, 1.4) * smooth((f - 440) / 12) - 0.03 * smooth((f - 452) / 9) : 0) + ring(f, BEAT.hit, -0.1, 4, 0.8); jmp(o, f, BEAT.hit + 1, 8, 0.012); o.hatY = h > 0 ? 0.03 * Math.sin(clamp01(h / 11) * Math.PI) : 0; o.tilt = sd * T(f, [[420, 0], [440, -0.05], [462, -0.07], [470, 0]]); bl(B ? 433 : 437, B ? 454 : 451, B ? 473 : 471); return o; }
  if (id === 14) { stare(1); const x = cakeX(f) * 20 * sd, S14 = BEAT.slide14; o.bend = sd * (0.03 + 0.03 * wob(f, 0.38, L ? Math.PI : 0)); o.tilt = sd * (0.05 + 0.05 * wob(f, 0.38, L ? 2.6 : 0)); o.sq += 0.012 * wob(f, 1.7) + S14.reduce((q, a) => q + ring(f, a, 0.02, 3, 0.9), 0); o.cheek = B ? 0.45 + 0.3 * wob(f, 0.5) : 0; o.eyeK = (B ? 1.15 : 0.7) + 0.12 * Math.max(-1, Math.min(1, -x)); eyes(); if (B) o.lidR = 0.3 * Math.max(0, wob(f, 1.3)); bl(B ? 534 : 525); return o; }
  // the close one over the big cake
  stare(1); const S15 = BEAT.slide15; o.eyeK = (B ? 1.2 : 0.75); eyes(); const y15 = T(f, [[549, 0.05], [553, 0.75], [566, 0.75], [571, 0.75], [575, 0.05]]); o.look = [sd * T(f, [[549, 0.95], [553, 0.75], [570, 0.7], [575, 0.95]]) , y15]; o.brow = T(f, [[549, -9], [554, 6], [567, 11], [574, 11], [577, -9]]); o.bend = sd * T(f, [[549, 0.02], [556, 0.05], [566, 0.05], [569, 0.0], [577, 0.03], [585, 0.05]]); o.tilt = sd * (0.03 + 0.05 * wob(f, 0.55, L ? 2 : 0) * (f < 566 ? 1 : 0.4)); o.mouth = f < 565 ? (B ? "wobble" : "purse") : f < 575 ? "o" : B ? "frown" : "purse"; o.mk = 1.15; o.sq += S15.reduce((q, a) => q + ring(f, a, 0.02, 3, 0.9), 0) + ring(f, BEAT.stop, -0.06, 4, 0.8); lids(o, L ? T(f, [[549, 0.3], [553, 0.1], [574, 0.05], [578, 0.32]]) : 0); o.hatY = 0.03 * Math.sin(clamp01((f - BEAT.stop) / 8) * Math.PI); bl(B ? 572 : 573.5); return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Folk, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, w = who as Who, p = FOLKS.includes(w) ? placeOf(w, f) : undefined; return p ? act(w, f, p) : OFF; };
/** a guest's pose for the painter */
export const guestPose = (g: Guest): Pose => P0([0, 0, 0], { turn: g.turn, pitch: g.pitch, look: g.look, lidL: g.lid, lidR: g.lid, mouth: g.mouth, mk: 1.15, happy: g.happy, brow: g.brow, eyeK: g.eyeK, sq: g.sq, tilt: g.tilt, hatY: g.hatY, pupil: 1 - 0.15 * g.eyeK, blush: 1 });

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.19];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const BD_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  turq: "#1fb4b8", turqDk: "#0e6c80", tom: "#f0503c", tomDk: "#a82840", sun: "#ffc83a", sunDk: "#d8842a", aub: "#6a2a78", aubDk: "#3c1450", rasp: "#d82a68", raspDk: "#8a1650", lil: "#b48cf0", lilDk: "#6c48b4", pink: "#ff86a8", pinkDk: "#c84a80", shoe: "#33244c", shoeDk: "#1c1230",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** a level lens: the plane z = 0 is w metres wide in the picture, the point (x, y) of the place stands at the height fy (0 top .. 1), in the middle */
const LV = (f: number, pl: Place, x: number, w: number, ease?: CK["ease"], y = 0, fy = 0.735): CK => { const h = w / 0.5625, d = h / (2 * Math.tan((40 * Math.PI) / 360)), P = PL[pl], cy = P[1] + y + h * (fy - 0.5); return { f, pos: [P[0] + x, cy, d], look: [P[0] + x, cy, 0], fov: 40, roll: 0, ease }; };
export const CAMS: Record<number, CK[]> = {
  1: [LV(0, "deck", 0, 1.36), LV(22, "deck", 0, 1.31, "push"), LV(35, "deck", 0, 2.36, "in"), LV(50, "deck", 0, 2.33, "lin")],
  2: [LV(50, "deck", 0, 2.3), LV(84, "deck", 0, 2.24, "lin"), LV(92, "deck", 0, 2.2, "lin")],
  3: [LV(92, "sky", 0, 1.44), LV(118, "sky", 0, 1.38, "lin")],
  4: [LV(118, "hill", 0, 1.66, undefined, 0.66), LV(124, "hill", 0, 1.64, "lin", 0.66), LV(146, "hill", 0, 3.06, "in"), LV(167, "hill", 0, 3.0, "lin")],
  5: [LV(167, "doors", 0, 1.56), LV(186, "doors", 0, 1.52, "lin"), LV(211, "doors", 0, 1.5, "lin")],
  6: [LV(211, "how", 0, 1.5), LV(219, "how", 0, 1.46, "push"), LV(224, "how", 0, 1.41, "hit"), LV(237, "how", 0, 1.4, "lin")],
  7: [LV(237, "stand", 0, 2.14), LV(273, "stand", 0, 2.24, "lin")],
  8: [LV(273, "trio", 0, 1.86), LV(302, "trio", 0, 1.8, "lin")],
  9: [LV(302, "hall", 0, 1.56), LV(335, "hall", 0, 1.6, "lin")],
  10: [LV(335, "pairs", 0, 2.8), LV(352, "pairs", 0, 2.72, "push"), LV(378, "pairs", 0, 2.68, "lin")],
  11: [LV(378, "stairs", 0, 2.92), LV(420, "stairs", 0, 2.84, "lin")],
  12: [LV(420, "level", 0, 1.68), LV(458, "level", 0, 1.6, "push"), LV(480, "level", 0, 1.58, "lin")],
  13: [LV(480, "school", 0, 2.8), LV(BEAT.dive, "school", 0, 2.66, "lin"), LV(511, "school", 0, 0.222, "in", WIN13[1] - 0.128), LV(516, "school", 0, 0.212, "lin", WIN13[1] - 0.126)],
  14: [LV(516, "class", 0, 1.5), LV(549, "class", 0, 1.42, "lin")],
  15: [LV(549, "close", 0, 1.32), LV(585, "close", 0, 1.27, "push")],
  16: [LV(585, "deck", 0, 1.56), LV(598, "deck", 0, 1.54, "lin"), LV(604, "deck", 0, 1.84, "in"), LV(611, "deck", 0, 1.84, "lin"), LV(622, "deck", 0, 1.365, "in"), LV(TOTAL, "deck", 0, 1.36, "lin")],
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
/** the width of the picture at the subject plane (m) */
export const picW = (id: number, f: number) => { const c = camPlain(id, f); return 2 * Math.tan((c.fov * Math.PI) / 360) * (c.pos[2] - c.look[2]) * 0.5625; };
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 0.5, 0), grade: 0.5 });
