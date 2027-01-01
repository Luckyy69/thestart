// "Never annoy a crow" (CrowShort). Bean Stories short, timed to words.ts. TOTAL 624 frames (20.8 s); the mix is exactly MIX_SAMPLES = 998400 samples at 48 kHz.
//
// THE PICTURE IDEA: THE CROW MAFIA NEVER FORGETS A FACE. Low, broad, boxy crows (the BOSS with the flat felt hat, GRANNY with square glasses, the ACCOUNTANT with a green eyeshade, three CHICKS) run a perfectly organised face archive; BEAN is a harmless picnic guest.
//   RUNNING JOKE: behind every window and hedge one more pair of eyes opens. TWIST: BEAN says sorry with a gigantic sandwich, to the wrong crow (a tourist). LAST LAUGH: the tourist rides off on the sandwich, the boss adds a second stroke to the board and sits down behind BEAN again = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, crowsAt, peepsAt, picsAt, thingsAt, boardsAt, seasonAt, yearAt, EVENTS, poseAt (people), CAMS. Picture and sound both read it: `node out/crow/cues.mjs [out.json]`.
// PLACES: y = 0 is the floor of each place (.73 of the height); the dark strip under the caption is fixed to the lens (.735).
// SAFETY + gates: projects/crow-short/CROW_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 624;
export const MIX_SAMPLES = 998400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["NEVER ANNOY", false]], 96], [[["A CROW!", true]], 130]];
export const HOOK_OUT = 108, HOOK_TOP = 0.118, HOOK_X = 0.5, HOOK_BACK = 615;
export const HOOK_PULSE = [WF.crow, 0];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 624 frames = 52 beats of 12 frames (150 bpm); beat k starts at sample k * 19200 */
export const BEATS = 52, LOOP_N = 24;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  snap: 4, crumb0: 6, plop: 14, look0: 22, peep1: 27, brow: 31, peep2: 36,
  pic0: 46, pic1: 53, label: WF.face, nod: 72,
  row1: 88, row2: 92, wave: 94, bossLook: 99,
  walk0: 111, stop: 131, lookUp: 135, roofLean: 143,
  mask: 156, year1: 162, peepA: 160, peepB: 166,
  wipes: [175, 181, 187] as const, ten: 190,
  peek0: 200, peek1: 206, oneEye: 210,
  turns: [221, 223, 225, 227, 230] as const, still: 232,
  caws: [WF.screamed, 244, 248] as const, caw2: [WF.at, 257, 261] as const,
  wig1: 278, wig2: 290, glance: 284, hatch: WF.born + 2, squint: WF.yet, notBorn: WF.yet + 1,
  nods: [334, 340, 346] as const, turnAll: WF.told + 2, nodAll: 361, hats: 367,
  nice: WF.nice, happy: 396, chew: [405, 411, 417, 423] as const, hatHop: 418,
  gift1: 440, gift2: 449, gift3: 458, forYou: 467, melt: 470,
  bow: WF.sorry, sorry: WF.sorry, bread0: 524, bread: 533,
  whip: 557, tourist: 561, blinkT: 565, looks: [570, 573, 576, 579, 582] as const,
  hopOn: 590, ride0: 592, board0: 590, bossIn: 595, stroke: 600, back0: 604, back1: 611, bubble: 592, bubbleOff: 619, endF: TOTAL,
} as const;

export type Look = "gold" | "storm" | "petrol" | "peach";
export type Place = "hook" | "archive" | "wall" | "walk" | "mask" | "years" | "peek" | "facade" | "scream" | "blown" | "nest" | "egg" | "school" | "chicks" | "nice" | "feast" | "gifts" | "melt" | "sorry" | "bread" | "wrong" | "stare" | "tally";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 45, "gold", "hook"),          // Annoy ONE crow... and
  S(2, 45, 83, "peach", "archive"),     // it remembers your FACE...
  S(3, 83, 111, "peach", "wall"),       // for YEARS!
  S(4, 111, 152, "gold", "walk"),       // Scientists tested it with
  S(5, 152, 173, "storm", "mask"),      // a MASK...
  S(6, 173, 198, "gold", "years"),      // and TEN years
  S(7, 198, 218, "gold", "peek"),       // later... the
  S(8, 218, 240, "gold", "facade"),     // crows still
  S(9, 240, 254, "storm", "scream"),    // SCREAMED
  S(10, 254, 268, "storm", "blown"),    // at it!
  S(11, 268, 302, "petrol", "nest"),    // Even crows who were not
  S(12, 302, 326, "petrol", "egg"),     // BORN yet!
  S(13, 326, 352, "gold", "school"),    // Because their parents
  S(14, 352, 376, "peach", "chicks"),   // TOLD them!
  S(15, 376, 402, "peach", "nice"),     // But be NICE
  S(16, 402, 431, "peach", "feast"),    // to them... and
  S(17, 431, 463, "peach", "gifts"),    // some even bring you
  S(18, 463, 482, "peach", "melt"),     // PRESENTS!
  S(19, 482, 519, "gold", "sorry"),     // So Bean said SORRY...
  S(20, 519, 550, "gold", "bread"),     // with a big SANDWICH...
  S(21, 550, 568, "gold", "wrong"),     // to the WRONG
  S(22, 568, 588, "gold", "stare"),     // crow!
  S(23, 588, 604, "storm", "tally"),    // (the last laugh)
  S(24, 604, TOTAL, "gold", "hook"),    // = frame 0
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
/** the top of the high wall the boss sits on (hook) */
export const WALLY = 0.58;
const PN: Place[] = ["hook", "archive", "wall", "walk", "mask", "years", "peek", "facade", "scream", "blown", "nest", "egg", "school", "chicks", "nice", "feast", "gifts", "melt", "sorry", "bread", "wrong", "stare", "tally"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 400, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
const T = k1;
/** the film's own clock over the loop: the last frames lead into the first */
export const loopG = (f: number) => (f >= 604 ? f - TOTAL : f);
const sn = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
/** a thing that drops in from above / slides in onto f0 (the distance still to go) */
const dropIn = (f: number, f0: number, from = 1.6, d = 6) => T(f, [[f0 - d, from], [f0, -0.03], [f0 + 2, 0.018], [f0 + 4, 0]]);
export const tintAt = (_f: number): [string, number] => ["#ffffff", 0];
const B = BEAT;

// ================================================================ THE YEARS ================================================================
/** the seasons behind the mask: amber, snow, spring, golden again; 1.4 = the second wipe is 40 % across */
export const SEASONS = ["amber", "snow", "spring", "gold"] as const;
export const seasonAt = (f: number): number => B.wipes.reduce((a: number, w) => a + smooth((f - w) / 5), 0);
/** the number on the year board (true for the season behind it) */
export const yearAt = (f: number): number => Math.round(l1(f, [[173, 1], [175, 1], [181, 4], [187, 7], [B.ten, 10], [200, 10]]));

// ================================================================ THE CROWS ================================================================
/** p = the floor under him; s = size (1.08 m broad, .52 high at 1); look [-1..1, + = down]; brow = [left, right] raised 0..1; grim = the brows dip inwards 0..1; turn -1..1 = the face slides round; back 0 = he faces us, 1 = his back; beak 0 closed .. 1 a dark wedge; hat = lifted (m; 9 = no hat); wing = the boards lift a little (m) */
export type Crow = { k: "boss" | "granny" | "count" | "chick" | "tour"; p: V3; s: number; look: [number, number]; lid: number; lid2: number; brow: [number, number]; grim: number; sq: number; roll: number; turn: number; back: number; beak: number; smile: number; happy: number; blush: number; hat: number; hatR: number; wing: number; crumb: boolean; snow: number; petal: boolean; plop: boolean; eye: number; pupil: number };
const LID = { boss: 0.24, granny: 0.14, count: 0.18, chick: 0.2, tour: 0 };
const CR = (f0: number, k: Crow["k"], p: V3, s: number, o: Partial<Crow> = {}): Crow => { const f = loopG(f0), n = k.length * 7 + Math.round(p[0] * 10) % 9, b = lidEnv((((f + n * 5) % 46) + 46) % 46, 20, 1, 1, 1), l = o.lid ?? LID[k]; return { k, p, s, look: [0, 0], brow: k === "boss" ? [0.9, 0.05] : [0.3, 0.3], grim: k === "tour" ? -0.5 : k === "granny" ? 0.35 : 0.65, sq: 0.01 * sn(f, 0.25, n), roll: 0, turn: 0, back: 0, beak: 0, smile: 0, happy: 0, blush: 0, hat: k === "chick" ? 9 : 0, hatR: 0, wing: 0, crumb: false, snow: 0, petal: false, plop: false, eye: 1, pupil: 1, ...o, lid: Math.max(l, b), lid2: Math.max(o.lid2 ?? l, b) }; };
/** a small jump of a crow: height + squash */
const hopC = (o: Crow, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 3); o.p = at(o.p, 0, y, 0); o.sq += 0.8 * q; if (y > 0) o.wing = Math.max(o.wing, 0.03 * (y / h)); };
const spin = (f: number, f0: number, d = 5) => 1 - stepOf(f, f0, f0 + d);
export const crowsAt = (f: number): Crow[] => {
  const { id, place: pl } = shotAt(f), g = loopG(f), P = (x: number, y: number, z = 0) => at0(pl, x, y, z), out: Crow[] = [];
  if (id === 1 || id === 24) { const o = CR(f, "boss", P(0.06 + T(g, [[-20, 1.15], [-13, -0.02], [-10, 0]]), WALLY, -0.05), 0.63); o.look = [T(g, [[-13, -0.6], [-8, -0.3], [12, -0.3], [15, 0], [20, 0], [B.look0 + 3, -0.35]]), T(g, [[-13, 0.2], [-8, 0.85], [12, 0.85], [15, -0.95], [20, -0.95], [B.look0 + 4, 0.9]])]; o.sq += ring(g, -13, -0.05, 4, 0.8) + ring(g, B.plop, -0.07, 4, 0.8); o.roll = swing(g, -13, 0.05, 4, 0.8); o.plop = g >= B.plop; o.brow = [T(g, [[B.brow - 2, 0.9], [B.brow + 2, 1.35]]), 0.05]; o.turn = T(g, [[-13, -0.3], [-8, -0.1], [17, -0.1], [24, 0.1], [32, 0.1], [40, -0.15]]); o.lid = o.lid2 = Math.max(0.24, lidEnv(g, 18, 1, 1, 2), T(g, [[24, 0.24], [30, 0.38], [45, 0.42]])); out.push(o); }
  if (id === 2) { const o = CR(f, "count", P(-0.35, 0, 0.02), 0.6); o.look = [T(f, [[45, 0.9], [54, 0.3], [62, 0.3], [66, 0.9], [71, 0.9], [75, 0]]), T(f, [[45, -0.7], [62, -0.9], [66, 0.2], [71, 0.2], [75, -0.1]])]; o.turn = T(f, [[45, 0.5], [54, 0.2], [72, 0.4], [76, 0]]); hopC(o, f, B.label, 6, 0.05); o.sq += ring(f, B.nod, -0.08, 4, 0.8) + ring(f, B.pic1, -0.04, 4, 0.8); out.push(o); }
  if (id === 3) { const X = [0, -0.68, 0.68]; (["boss", "granny", "count"] as const).forEach((k, i) => { const o = CR(f, k, P(X[i], 0, 0.02 - 0.01 * i), i ? 0.48 : 0.7); o.look = [T(f, [[83, 0.6], [90, -0.6], [B.bossLook - 1, 0], [B.bossLook + 2, 0]]), T(f, [[83, -0.9], [B.bossLook - 1, -0.9], [B.bossLook + 2, 0]])]; o.turn = T(f, [[83, 0.5], [90, -0.4], [98, 0]]); o.sq += ring(f, B.row1 + 4 * i, -0.05, 4, 0.8); if (i === 0) o.brow = [T(f, [[B.bossLook, 0.6], [B.bossLook + 3, 1.3]]), 0]; out.push(o); }); }
  if (id === 4) (["boss", "granny"] as const).forEach((k, i) => { const o = CR(f, k, P(i ? 0.36 : -0.35, 1.7, -0.4), 0.56); const x = T(f, [[111, 0.9], [131, -0.1], [138, 0]]); o.look = [x, 0.9]; o.turn = 0.6 * x; o.sq += ring(f, B.roofLean, -0.07, 5, 0.7); o.lid = o.lid2 = T(f, [[140, LID[k]], [146, 0.45]]); out.push(o); });
  if (id === 6) { const q = seasonAt(f), o = CR(f, "boss", P(0.53, 0.35, 0.02), 0.48, { turn: -0.35, look: [-0.75, -0.1] }); o.snow = clamp01(Math.min((q - 0.5) * 2, (1.9 - q) * 3)); o.petal = q > 1.75 && q < 2.9; for (const w of B.wipes) o.sq += ring(f, w + 2, -0.05, 3, 0.9); o.brow = [T(f, [[B.ten, 0.9], [B.ten + 3, 1.3]]), 0.05]; out.push(o); }
  if (id === 7) [0, 1, 2].forEach((i) => { const k = f >= B.oneEye + 2 * i ? stepOf(f, B.oneEye + 2 * i, B.oneEye + 2 * i + 2) : 0, o = CR(f, "chick", P(-0.4 + 0.4 * i, 0, 0.36), 0.35, { lid: 1 - 0.8 * k, lid2: 1, look: [(1 - i) * 0.4, -0.95] }); o.sq += 0.02 * sn(f, 0.3, i); o.lid = 1 - 0.8 * k; out.push(o); });
  if (id === 8) { const N: [Crow["k"], number, number][] = [["granny", -0.4, 0.74], ["chick", 0.4, 0.74], ["chick", -0.4, 0.1], ["count", 0.4, 0.1], ["boss", 0, 1.38]]; N.forEach(([k, x, y], i) => { const t0 = B.turns[i], o = CR(f, k, P(x, y, -0.02), i === 4 ? 0.64 : 0.5, { back: spin(f, t0, 5) }); hopC(o, f, t0, 5, 0.04); o.look = [-x * 0.6, 0.5]; o.eye = 1 + 0.1 * stepOf(f, B.still, B.still + 3); o.pupil = T(f, [[B.still, 1], [B.still + 2, 0.55]]); o.sq += ring(f, B.still, 0.05, 4, 0.8); o.lid = o.lid2 = Math.min(o.lid, T(f, [[B.still, LID[k]], [B.still + 2, 0.05]])); out.push(o); }); }
  if (id === 9) (["granny", "count", "boss"] as const).forEach((k, i) => { const big = i === 2, o = CR(f, k, P(i === 0 ? -0.42 : i === 1 ? 0.42 : 0, big ? 0 : 0.78, big ? 0.05 : -0.02), big ? 1.0 : 0.6), h = B.caws[[1, 2, 0][i]]; o.beak = f < h ? 0 : 0.55 + 0.45 * Math.abs(sn(f - h, 0.65)); o.sq += ring(f, h, 0.09, 4, 0.8) + (f >= h ? 0.02 * sn(f, 1.6) : 0); o.pupil = 0.6; o.grim = 1.1; o.lid = o.lid2 = 0.12; o.look = [0, 0.15]; o.wing = f >= h ? 0.02 + 0.015 * sn(f, 1.3) : 0; o.roll = 0.025 * sn(f, 0.9, i); out.push(o); });
  if (id === 11) { const o = CR(f, "granny", P(-0.42, 0, 0.02), 0.5); o.look = [T(f, [[268, 0.8], [B.wig2 + 3, 0.8], [B.wig2 + 7, 0]]), T(f, [[268, 0.1], [B.glance, 0.1], [B.wig2 + 7, 0]])]; o.turn = T(f, [[268, 0.5], [B.wig2 + 3, 0.5], [B.wig2 + 7, 0]]); hopC(o, f, B.wig1 + 2, 6, 0.03); o.brow = [0.3, T(f, [[B.wig2, 0.3], [B.wig2 + 4, 1.2]])]; out.push(o); }
  if (id === 13) { [0, 1, 2].forEach((i) => { const o = CR(f, "chick", P(-0.65 + 0.4 * i, 0, 0.3), 0.36, { back: 1 }); for (const n of B.nods) { o.sq += ring(f, n, -0.13, 3, 0.9); } o.roll = 0.03 * sn(f, 0.3, i); out.push(o); }); const o = CR(f, "granny", P(0.56, 0.62, 0), 0.5); o.look = [T(f, [[326, -0.8], [332, -0.8], [335, -0.2]]), T(f, [[326, 0], [332, 0], [335, 0.9]])]; o.turn = T(f, [[326, -0.6], [334, -0.15]]); for (const n of B.nods) o.sq += ring(f, n - 1, -0.06, 3, 0.9); o.beak = f > 328 && f < 350 ? 0.5 * Math.abs(sn(f, 0.55)) : 0; out.push(o); }
  if (id === 14) [0, 1, 2].forEach((i) => { const c = i === 0, x = [0, -0.38, 0.38][i], t0 = B.turnAll + i, o = CR(f, "chick", P(x, c ? 0 : 0.46, c ? 0.1 : -0.02), c ? 0.72 : 0.5, { back: spin(f, t0, 5) }); hopC(o, f, t0, 5, 0.05); o.sq += ring(f, B.nodAll, -0.1, 3, 0.9) + ring(f, B.hats + i, -0.12, 4, 0.8); o.hat = Math.max(0, dropIn(f, B.hats + i, 4, c ? 4 : 5)); o.brow = [T(f, [[B.hats + 3, 0.3], [B.hats + 6, 1.2]]), 0.1]; o.look = [-x * 0.5, 0.05]; o.eye = 1.05; out.push(o); });
  if (id === 15) { const o = CR(f, "boss", P(0.4, 0.045, 0.02), 0.56); o.look = [T(f, [[376, -0.85], [B.nice - 2, -0.85], [B.nice + 1, 0], [402, 0]]), T(f, [[376, -0.4], [B.nice - 2, -0.4], [B.nice + 1, 0.95]])]; o.turn = T(f, [[376, -0.5], [B.nice - 2, -0.5], [B.nice + 1, 0]]); o.brow = [T(f, [[B.nice, 0.9], [B.nice + 3, 1.3]]), T(f, [[B.nice, 0], [B.nice + 3, 1.2]])]; o.grim = T(f, [[B.nice, 0.65], [B.happy, -0.3]]); o.lid = o.lid2 = T(f, [[B.nice, 0.35], [B.nice + 3, 0]]); hopC(o, f, B.happy, 6, 0.05); o.smile = T(f, [[B.nice + 2, 0], [B.happy + 2, 1]]); o.blush = o.smile * 0.7; out.push(o); }
  if (id === 16) { (["granny", "count"] as const).forEach((k, i) => { const o = CR(f, k, P(i ? 0.33 : -0.33, 0.76, -0.05), 0.48); o.look = [i ? -0.4 : 0.4, 0.95]; o.grim = -0.2; o.brow = [1, 1]; o.lid = o.lid2 = 0; o.pupil = 1.25; hopC(o, f, 408 + 5 * i, 6, 0.05); hopC(o, f, 422 + 3 * i, 6, 0.05); o.smile = 0.6; o.blush = 0.5; out.push(o); }); const o = CR(f, "boss", P(0, 0.04, 0.05), 0.9); o.smile = 0.8; o.blush = 0.85; o.grim = -0.3; o.brow = [0.9, 0.6]; o.crumb = f >= B.chew[0]; for (const c of B.chew) o.sq += ring(f, c, -0.06, 3, 0.9); o.happy = f >= 406 && f < 416 ? 1 : f >= 420 ? 1 : 0; o.look = [T(f, [[402, 0], [415, 0], [417, 0.5]]), T(f, [[402, 0.9], [405, 0.9], [407, 0]])]; o.hat = 0.07 * Math.sin(clamp01((f - B.hatHop) / 8) * Math.PI); o.hatR = 0.1 * Math.sin(clamp01((f - B.hatHop) / 10) * Math.PI * 2); o.roll = 0.03 * sn(f - 402, 0.5); out.push(o); }
  if (id === 17) { const x = T(f, [[431, -0.42], [434, -0.42], [440, 0.02], [443, 0.02], [449, 0.34], [463, 0.34]]), o = CR(f, "count", P(x, 0.4, 0), 0.82); hopC(o, f, 434, 6, 0.1); hopC(o, f, 443, 6, 0.1); hopC(o, f, 452, 6, 0.06); o.grim = -0.2; o.brow = [0.8, 0.8]; o.look = [T(f, [[431, 0.6], [438, -0.6], [442, 0.5], [447, -0.6], [452, -0.2], [456, 0.2], [459, 0]]), T(f, [[431, 0], [438, 0.8], [442, 0.2], [447, 0.8], [456, 0.9], [459, -0.1]])]; o.turn = 0.5 * o.look[0]; o.smile = 0.8; o.blush = T(f, [[455, 0.2], [460, 0.9]]); o.happy = f >= 459 ? 1 : 0; out.push(o); [0, 1, 2].forEach((i) => { const q = CR(f, "chick", P(-0.5 + 0.5 * i, 1.47, -0.4), 0.34, { look: [0.3 * (1 - i), 0.95] }); hopC(q, f, [B.gift1, B.gift2, B.gift3][i], 6, 0.06); q.brow = [0.9, 0.9]; out.push(q); }); }
  if (id === 19) { const o = CR(f, "boss", P(0.49, 0, -0.1), 0.5, { back: 1 }); o.sq += ring(f, B.sorry, 0.06, 4, 0.8); o.hat = 0.03 * Math.sin(clamp01((f - B.sorry) / 7) * Math.PI); o.roll = 0.04 * sn(f - 482, 0.28); out.push(o); }
  if (id === 21) { const o = CR(f, "tour", P(0, 0.47, 0), 0.9); o.brow = [T(f, [[555, 0.2], [559, 1.1]]), T(f, [[555, 0.2], [559, 1.1]])]; o.look = [T(f, [[550, 0], [558, 0], [564, 0.5]]), T(f, [[550, 0.2], [556, 0.95], [561, 0.95], [564, 0]])]; o.eye = T(f, [[555, 1], [558, 1.12]]); o.pupil = 0.8; o.blush = 0.5; hopC(o, f, 556, 6, 0.06); o.lid = o.lid2 = lidEnv(f, B.blinkT, 1, 0, 1); out.push(o); }
  if (id === 22) { const L: [Crow["k"], number, number, number][] = [["granny", -0.53, 0.66, 0.46], ["boss", 0, 0.66, 0.5], ["count", 0.53, 0.66, 0.46], ["chick", -0.42, 1.19, 0.3], ["chick", 0, 1.19, 0.3], ["chick", 0.42, 1.19, 0.3]]; L.forEach(([k, x, y, s], i) => { const t0 = B.looks[Math.min(4, i)], u = stepOf(f, t0, t0 + 5), o = CR(f, k, P(x, y, i < 3 ? -0.05 : -0.3), s); o.look = [0.9 * (1 - u) - x * u, 0.1 + 0.85 * u]; o.turn = 0.8 * (1 - u) - 0.2 * x * u; o.sq += ring(f, t0 + 3, -0.05, 4, 0.8); o.lid = o.lid2 = T(f, [[t0, LID[k]], [t0 + 6, 0.36]]); o.brow = k === "boss" ? [0.5 + 0.8 * u, 0] : [0.2, 0.2]; out.push(o); }); }
  if (id === 23) { const x = T(f, [[B.ride0, 0], [600, -2.1]]) - 0.03, o = CR(f, "tour", P(x, 0.38, 0.02), 0.78, { happy: 1, smile: 1, blush: 0.9, brow: [1, 1] }); hopC(o, f, 588, 6, 0.06); o.roll = 0.05 * sn(f - 588, 0.8); if (x > -1.6) out.push(o); const q = CR(f, "boss", P(0.0 + T(f, [[B.bossIn - 1, 1.6], [B.bossIn + 5, -0.02], [B.bossIn + 7, 0]]), 0, 0.05), 0.86); q.look = [T(f, [[595, 0], [598, 0.2], [602, 0]]), T(f, [[595, -0.9], [601, -0.9], [603, 0.1]])]; q.sq += ring(f, B.bossIn + 5, -0.06, 4, 0.8); q.brow = [1.2, 0]; if (f >= B.bossIn) out.push(q); }
  return out;
};

// ================================================================ THE EYES BEHIND EVERYTHING ================================================================
/** open 0 = a dark calm window, 1 = two big eyes; bush = a dark gap between the leaves instead of a window */
export type Peep = { p: V3; s: number; open: number; look: [number, number]; bush: boolean };
export const peepsAt = (f: number): Peep[] => {
  const { id, place: pl } = shotAt(f), g = loopG(f), out: Peep[] = [], q = (x: number, y: number, s: number, f0: number, look: [number, number], bush = false, blink = 15, z = -0.1) => { const u = id === 1 || id === 24 ? g : f, o = T(u, [[f0, 0], [f0 + 3, 1]]) * (1 - lidEnv(u, f0 + blink, 1, 0, 1)); out.push({ p: at0(pl, x, y, z), s, open: o, look, bush }); };
  if (id === 1 || id === 24) { q(0.39, 0.2, 0.72, B.peep1, [-0.9, 0]); q(-0.455, 0.86, 0.5, B.peep2, [0.7, 0.7], true); }
  if (id === 5) { q(0.43, 0.8, 0.66, B.peepA, [-0.8, 0.5], true, 9); q(-0.44, 0.72, 0.62, B.peepB, [0.8, 0.5], true, 30); }
  if (id === 7) { q(-0.55, 1.02, 0.52, 207, [0.6, 0], false, 30, -0.5); q(0.58, 1.02, 0.52, 212, [-0.6, 0], false, 30, -0.5); q(-0.43, 0.44, 0.66, 204, [0.4, -0.95], true, 30, 0.27); q(0.42, 0.34, 0.62, 209, [-0.5, -0.95], true, 30, 0.27); q(-0.06, 0.4, 0.58, 213, [0, -0.95], true, 30, 0.27); }
  if (id === 10) { q(-0.58, 0.08, 0.5, 200, [0.9, -0.5], true, 62); q(0.55, 0.16, 0.6, 200, [-0.9, -0.5], true, 66); }
  if (id === 11) { q(-0.5, 1.06, 0.72, B.glance, [0.7, 0.9], true, 11, -0.4); }
  if (id === 18) q(-0.5, 0.92, 0.6, 466, [0.7, 0.6], true, 9, -0.6);
  if (id === 20) { q(0.5, 1.2, 0.62, 526, [-0.7, 0.8], true, 16, -0.6); q(-0.5, 1.2, 0.62, 537, [0.7, 0.8], true, 8, -0.6); }
  if (id === 22) { q(-0.57, 0.24, 0.74, 574, [0.9, 0], false, 30); q(0.57, 0.24, 0.74, 579, [-0.9, 0], false, 30); }
  return out;
};

// ================================================================ THE FILE PICTURES ================================================================
/** .76 x .85 m at 1; tag = the words on the little plate; v = the colour of the ground */
export type Pic = { p: V3; s: number; roll: number; v: number; tag: string; lid: number; look: [number, number]; mouth: string; worry: boolean };
const PI = (p: V3, s: number, v: number, tag: string, o: Partial<Pic> = {}): Pic => ({ p, s, v, tag, roll: 0, lid: 0, look: [0.3, -0.3], mouth: "wobble", worry: true, ...o });
export const picsAt = (f: number): Pic[] => {
  const { id, place: pl } = shotAt(f);
  if (id === 2) { const k = ring(f, B.pic1, 0.06, 5, 0.7) + ring(f, B.label, 0.04, 4, 0.8); return [PI(at0(pl, T(f, [[45, 1.35], [B.pic0, 1.2], [B.pic1, -0.02], [B.pic1 + 3, 0]]), 0.775, -0.1), 1, 0, "BEAN", { roll: k, look: [T(f, [[60, 0.3], [66, 0.8], [74, 0.8], [77, -0.7]]), T(f, [[60, -0.3], [66, 0.7], [77, 0.9]])], lid: Math.max(lidEnv(f, 58, 1, 0, 1), lidEnv(f, 75, 1, 0, 1)) })]; }
  if (id === 3) { const M = ["wobble", "flat", "o", "frown", "crook", "wobble"]; return [0, 1, 2, 3, 4, 5].map((i) => { const r = i < 3 ? 0 : 1, c = i % 3, f0 = [B.row1, B.row2][r] - 2 + 2 * c, x = -0.62 + 0.62 * c, off = T(f, [[f0 - 9, 2.4], [f0, -0.02], [f0 + 2, 0]]); return PI(at0(pl, x + (r ? -off : off), r ? 0.775 : 1.385, -0.1 - 0.01 * i), 0.655, i, `YEAR ${i + 1}`, { roll: ring(f, B.wave + 3 + i, 0.06, 4, 0.8), mouth: M[i], look: [[0.6, 0.5], [0, 0.7], [-0.6, 0.5], [0.6, 0.9], [0, 0.9], [-0.6, 0.9]][i] as [number, number], lid: lidEnv(f, 100 + i, 1, 0, 1) }); }); }
  if (id === 11) return [PI(at0(pl, 0.33, 1.1, -0.3), 0.86, 2, "FACE #1", { look: [0, 0.9], roll: 0.02 * sn(f, 0.2) })];
  if (id === 13) return [PI(at0(pl, -0.17, 1.3, -0.15), 0.92, 0, "FACE #1", { look: [0, 0.9], roll: B.nods.reduce((a, n) => a + ring(f, n, 0.03, 3, 0.9), 0), lid: lidEnv(f, 343, 1, 0, 1) })];
  return [];
};

// ================================================================ THE THINGS ================================================================
export type Thing = { k: "bread" | "tray" | "crumb" | "button" | "tag" | "pebble" | "cloth" | "hedge" | "pier" | "nest" | "egg" | "school" | "tally"; p: V3; s: number; roll?: number; sq?: number; a?: number; b?: number; n?: number; look?: [number, number] };
/** how far the sandwich still has to go / has gone (m) */
export const breadAt = (f: number): number | null => { const { id } = shotAt(f); return id === 20 ? T(f, [[B.bread0, 1.75], [B.bread, -0.03], [B.bread + 3, 0]]) : id === 21 ? 0 : id === 23 ? T(f, [[B.ride0, 0], [600, -2.1]]) : null; };
export const thingsAt = (f: number): Thing[] => {
  const { id, place: pl } = shotAt(f), out: Thing[] = [], P = (x: number, y: number, z = 0) => at0(pl, x, y, z), br = breadAt(f);
  if (id === 1 || id === 24) { out.push({ k: "cloth", p: P(0, 0.02, 0.25), s: 0.92, a: id === 1 ? Math.max(0, Math.sin(clamp01((f - B.snap + 2) / 12) * Math.PI)) : 0, b: -f * 0.9 }); if (id === 1 && f >= B.crumb0 - 1 && f < B.plop) { const u = clamp01((f - B.crumb0 + 1) / (B.plop - B.crumb0 + 1)); out.push({ k: "crumb", p: P(0.47 + 0.1 * Math.sin(u * Math.PI) - 0.42 * u * u * u, 0.02 + 0.95 * Math.pow(u, 0.75) + 0.05 * Math.sin(u * Math.PI), 0.15), s: 0.8, roll: f * 0.5 }); } }
  if (id === 6) out.push({ k: "pier", p: P(0.53, 0.35, -0.05), s: 0.88 });
  if (id === 7) out.push({ k: "hedge", p: P(0, 0.33, 0.24), s: 0.95 });
  if (id === 11 || id === 12) { const e = id === 12, x = e ? 0 : 0.28, s = e ? 1 : 0.8, w = (q: number) => swing(f, q, 0.16, 5, 0.9); out.push({ k: "egg", p: P(x, (e ? 0.15 : 0.12) + 0.03 * Math.max(0, Math.sin(clamp01((f - B.wig1) / 7) * Math.PI)) + 0.03 * Math.max(0, Math.sin(clamp01((f - B.wig2) / 7) * Math.PI)), 0), s: e ? 1.06 : 0.86, roll: e ? 0.02 * sn(f - 302, 0.35) + swing(f, B.squint + 2, 0.06, 5, 0.7) : w(B.wig1) + w(B.wig2), a: e ? T(f, [[B.hatch - 1, 0], [B.hatch + 3, 1]]) * (1 - lidEnv(f, 317, 1, 0, 1)) : 0, b: T(f, [[B.squint, 0], [B.squint + 3, 1]]), look: [T(f, [[305, -0.8], [308, -0.8], [311, 0.8], [313, 0.8], [316, 0]]), T(f, [[313, 0], [316, 0.1]])] }, { k: "nest", p: P(x, 0, 0.1), s: e ? 1 : s }); }
  if (id === 13) out.push({ k: "school", p: P(-0.17, 1.32, -0.25), s: 1 }, { k: "pier", p: P(0.56, 0.62, -0.05), s: 0.95 });
  if (id === 15) out.push({ k: "tray", p: P(0.4, 0, 0.1), s: 0.9 });
  if (id === 16) out.push({ k: "tray", p: P(0, 0, 0.16), s: 1.25, n: 5 - B.chew.filter((c) => f >= c - 2).length });
  if (id === 17) ([["button", -0.5, B.gift1], ["pebble", -0.12, B.gift2], ["tag", 0.46, B.gift3]] as const).forEach(([k, x, f1], i) => { const f0 = f1 - 6; if (f < f0) return; const u = clamp01((f - f0) / 6), x0 = [-0.3, 0.05, 0.34][i]; out.push({ k, p: P(x0 + (x - x0) * u + (i === 2 ? 0.5 * Math.sin(u * Math.PI) : -0.34 * Math.sin(u * Math.PI)), 0.55 * (1 - u) + 1.1 * u * (1 - u), u < 0.35 ? -0.06 : 0.12), s: 1.1, roll: (1 - u) * 1.2 * (i === 2 ? -1 : 1), sq: ring(f, f1, -0.14, 3, 0.9) }); });
  if (id === 18) ([["button", -0.56], ["pebble", -0.38], ["tag", 0.495]] as const).forEach(([k, x], i) => { const [y, q] = hopS(f, B.melt + 2 * i, 6, 0.04); out.push({ k, p: P(x, y + 0.035, 0.2), s: 0.57, sq: q }); });
  if (br !== null) { const [y, q] = id === 20 ? hopS(f, B.bread + 1, 5, 0.02) : [0, 0]; out.push({ k: "bread", p: P(br - (id === 23 ? 0.03 : 0), y, id === 23 ? 0.01 : 0.28), s: 0.86, sq: 0.6 * q + ring(f, id === 23 ? 594 : B.bread, -0.04, 4, 0.8) }); }
  if (id === 23) out.push({ k: "tally", p: P(T(f, [[587, 1.6], [B.board0 + 5, -0.02], [B.board0 + 7, 0]]), 1.27, -0.1), s: 1.08, a: T(f, [[B.stroke - 2, 0], [B.stroke, 1]]), roll: ring(f, B.stroke, 0.05, 4, 0.8) });
  return out;
};

// ================================================================ THE BOARDS ================================================================
/** a flat board: p = its middle, w x h (half sizes, m); lines = [text, letters (m), y (m), colour] */
export type Board = { id: string; lines: [string, number, number, string?][]; p: V3; w: number; h: number; roll: number; s: number; style: "gold" | "teal" | "rasp" | "sky" | "orange" | "navy"; feet?: number; lamps?: number };
const BD = (id: string, lines: Board["lines"], p: V3, w: number, h: number, style: Board["style"], o: Partial<Board> = {}): Board => ({ id, lines, p, w, h, style, roll: 0, s: 1, ...o });
export const boardsAt = (f: number): Board[] => {
  const { id, place: pl } = shotAt(f), out: Board[] = [], P = (x: number, y: number, z = 0) => at0(pl, x, y, z), caw = (k: number, x: number, y: number, h: number, sd: number, f0: number, st: Board["style"]) => { const u = 0 * sd, pop = l1(f, [[f0 - 2, 0.25], [f0, 1.14], [f0 + 2, 0.96], [f0 + 4, 1]]); if (f >= f0 - 1.5) out.push(BD("caw" + k, [["CAW!", h * 1.5, 0]], P(x + sd * u, y, -0.04 + 0.01 * k), h * 2.0, h, st, { roll: 0.05 * sn(f, 1.5, k) + 0.04 * (k - 1), s: pop * (1 + 0.04 * Math.abs(sn(f, 1.1, k))) })); };
  if (id === 2) out.push(BD("face", [["FACE #1", 0.122, 0]], P(0.35 + dropIn(f, B.label, 1.0, 5), 0.16, 0.05), 0.25, 0.095, "rasp", { roll: ring(f, B.label, 0.06, 4, 0.8) }));
  if (id === 5) out.push(BD("y1", [["YEAR 1", 0.2, 0]], P(0.02 + dropIn(f, B.year1, 1.3, 5), 1.06, -0.05), 0.42, 0.13, "gold", { roll: ring(f, B.year1, 0.05, 4, 0.8) }));
  if (id === 6) { const y = yearAt(f), d = y === 10; out.push(BD("yr", [[`YEAR ${y}`, 0.25, 0]], P(0, 1.5, 0.05), 0.56, 0.155, d ? "rasp" : "gold", { roll: d ? ring(f, B.ten, 0.06, 4, 0.8) : 0.012 * sn(f, 1.4), s: 1 + Math.max(0, ring(f, B.ten, 0.1, 4, 0.7)) })); }
  if (id === 9) { caw(0, 0.04, 1.55, 0.17, 1, B.caws[0], "rasp"); caw(1, -0.43, 1.25, 0.105, -1, B.caws[1], "gold"); caw(2, 0.45, 1.24, 0.105, 1, B.caws[2], "orange"); }
  if (id === 10) { caw(0, 0.02, 1.07, 0.165, 1, B.caw2[0], "rasp"); caw(1, -0.48, 0.77, 0.09, -1, B.caw2[1], "gold"); caw(2, 0.465, 0.75, 0.09, 1, B.caw2[2], "orange"); }
  if (id === 12) out.push(BD("nb", [["NOT BORN YET", 0.105, 0]], P(dropIn(f, B.notBorn, 1.2, 5), 1.0, -0.1), 0.42, 0.095, "rasp", { roll: ring(f, B.notBorn, 0.05, 4, 0.8) }));
  if (id === 18) out.push(BD("fy", [["FOR YOU!", 0.17, 0]], P(0.02 + dropIn(f, B.forYou, 1.4, 5), 1.13, -0.1), 0.45, 0.115, "gold", { roll: ring(f, B.forYou, 0.05, 4, 0.8) + 0.008 * sn(f, 0.4) }));
  if (id === 19) out.push(BD("so", [["SORRY!", 0.165, 0]], P(0.43 + dropIn(f, B.sorry, 1.3, 6), 0.98, -0.05), 0.315, 0.12, "rasp", { roll: ring(f, B.sorry, 0.06, 4, 0.8) + 0.01 * sn(f, 0.3) }));
  if (id === 21 && f >= B.tourist - 5) out.push(BD("to", [["TOURIST", 0.17, 0]], P(0.02 + dropIn(f, B.tourist, 1.3, 5), 1.27, -0.1), 0.4, 0.115, "teal", { roll: ring(f, B.tourist, 0.06, 4, 0.8) }));
  return out;
};

// ================================================================ THE PEOPLE ================================================================
export type Folk = "bean" | "sa" | "sb" | "sc";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "sa", "sb", "sc"], ALL: Who[] = FOLKS;
export const SIZE: Record<Who, number> = { bean: 1, sa: 1, sb: 1, sc: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([1, 15, 18, 19, 20, 22, 24].includes(id) ? ["bean"] : id === 4 ? ["sa", "sb", "sc"] : [5, 6, 7, 10].includes(id) ? ["sb"] : []);
/** how far the lens and the three scientists still have to walk (m) */
export const WALKX = 0.85;
/** where somebody stands at frame f */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const { id, place: pl } = shotAt(f); if (!inShot(id).includes(w)) return undefined; const P = (x: number, y: number, z = 0) => at0(pl, x, y, z);
  if (id === 4) { const i = ["sa", "sb", "sc"].indexOf(w); return P([-0.75, 0, 0.75][i] + WALKX * (1 - l1(f, [[111, 0.0], [B.stop, 1]])), 0, 0.01 * i); }
  switch (id) { case 1: case 24: return P(-0.1, -1.07, 0.12); case 5: return P(0, -0.96); case 6: return P(-0.14, -0.36, 0.04); case 7: return P(0.01, T(f, [[B.peek0, -0.95], [B.peek1 - 1, -0.3], [B.peek1 + 2, -0.33]]), 0.02); case 10: return P(0, -0.95); case 15: return P(-0.34, -0.61); case 18: return P(0.05, -0.89); case 19: return P(-0.32, 0); case 20: return P(0, -0.56); case 22: return P(0, -1.05, 0.12); }
  return undefined;
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(B.snap, 0, "CLOTHSNAP", 1), e1(B.plop, 0.3, "PLOP", 1), e1(B.look0, 0, "SLOWLOOK", 1), e1(B.peep1, 0, "EYES1", 1), e1(B.brow, 0, "brow", 1), e1(B.peep2, 0, "EYES2", 1),
  e1(B.pic1, 0.8, "FILED", 2), e1(B.label, 1.3, "STAMPFACE", 2), e1(B.nod, 0, "nod", 2), e1(B.row1, 0.6, "ROW1", 3), e1(B.row2 + 2, 0.7, "ROW2", 3), e1(B.bossLook, 0, "BOSSLOOKS", 3),
  e1(B.stop, 0.3, "STOP", 4), e1(B.lookUp, 0, "lookup", 4), e1(B.roofLean, 0, "roofcrowslean", 4), e1(B.mask, 1.1, "MASKON", 5), e1(B.peepA, 0, "EYES3", 5), e1(B.year1, 0.5, "YEAR1", 5), e1(B.peepB, 0, "EYES4", 5),
  ...B.wipes.map((f, i) => e1(f, 0, ["SNOW", "SPRING", "AUTUMN"][i], 6)), e1(B.ten, 1.0, "YEAR10", 6), e1(B.peek1, 0, "PEEKS", 7), e1(B.oneEye, 0, "ONEEYE", 7),
  ...B.turns.map((f, i) => e1(f + 3, 0.2, "turn" + (i + 1), 8)), e1(B.still, 0.6, "ALLSTARE", 8), ...B.caws.map((f, i) => e1(f, [1.3, 0.8, 0.8][i], "CAW" + (i + 1), 9)), ...B.caw2.map((f, i) => e1(f, [1.2, 0.7, 0.7][i], "CAWB" + (i + 1), 10)),
  e1(B.wig1, 0, "WIGGLE1", 11), e1(B.glance, 0, "EYES5", 11), e1(B.wig2, 0, "WIGGLE2", 11), e1(B.hatch, 0.5, "EGGEYE", 12), e1(B.notBorn, 0.5, "NOTBORN", 12), e1(B.squint, 0, "squint", 12),
  ...B.nods.map((f, i) => e1(f, 0.3, "nod" + (i + 1), 13)), e1(B.turnAll + 3, 0.5, "CHICKSTURN", 14), e1(B.nodAll, 0.3, "nodall", 14), e1(B.hats, 0.8, "HATSON", 14),
  e1(B.nice, 0, "CRUMBSSEEN", 15), e1(B.happy, 0, "HAPPYHOP", 15), ...B.chew.map((f, i) => e1(f, 0, "munch" + (i + 1), 16)), e1(B.hatHop, 0, "hathop", 16),
  e1(B.gift1, 0.3, "BUTTON", 17), e1(B.gift2, 0.3, "PEBBLE", 17), e1(B.gift3, 0.3, "KEYTAG", 17), e1(B.forYou, 0.4, "FORYOU", 18), e1(B.melt, 0, "MELT", 18),
  e1(B.bow, 0.3, "BOW", 19), e1(B.bread, 1.3, "SANDWICH", 20), e1(B.whip, 0.8, "WHIP", 21), e1(B.tourist, 0.4, "TOURIST", 21), e1(B.blinkT, 0, "blinktourist", 21), ...B.looks.map((f, i) => e1(f + 3, 0, "stare" + (i + 1), 22)),
  e1(B.ride0, 0, "RIDESOFF", 23), e1(B.bossIn + 5, 0.4, "BOSSIN", 23), e1(B.stroke, 1.0, "SECONDSTROKE", 23), e1(B.back1, 0.3, "BOSSSITS", 24),
];
/** the soft brightening of the picture 0..1 */
export const flashAt = (_f: number): number => 0;
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; mask: number; bald: number; nob: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, mask: -1, bald: 0, nob: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** the speechless face */
const startled = (o: Pose, g: number) => { o.mouth = "wobble"; o.mk = 1.35; o.brow = 15; o.eyeK = 1.15; o.pupil = 0.62; o.blush = 1.3; o.turn = 0.2; o.look = [0.75, 0]; o.tilt = -0.07 + 0.012 * Math.sin((g / 12) * Math.PI); o.shrug = 0.02; };
/** little steps on the spot: he walks */
const walk = (o: Pose, f: number, k = 1) => { const u = f * 0.42, s = Math.sin(u); o.lR = [0.03 * k * Math.cos(u), 0.05 * k * Math.max(0, s)]; o.lL = [-0.03 * k * Math.cos(u), 0.05 * k * Math.max(0, -s)]; o.hop += 0.014 * k * Math.abs(s); o.lean += 0.02 * k * s; o.aR = [0.01, 0.03 * k * Math.max(0, s)]; o.aL = [0.01, 0.03 * k * Math.max(0, -s)]; };
/** the mask: metres above its place, -1 = not there */
export const maskAt = (f: number): number => { const { id } = shotAt(f); return id === 5 ? Math.max(0, T(f, [[152, 1.0], [B.mask, 0]])) : id === 6 || id === 7 || id === 10 ? 0 : -1; };
const beanAct = (who: Who, f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, g = loopG(f); o.sq = 0.005 * Math.sin((f * 24 * 2 * Math.PI) / TOTAL); o.fl = f * 0.9; if (who === "sb") o.mask = maskAt(f);
  if (id === 1 || id === 24) { startled(o, g + 24); o.turn = T(g, [[-20, 0.1], [-12, 0.22], [B.snap, 0.22], [B.plop, 0.05], [20, 0.05], [27, 0.3], [36, 0.3], [44, 0.18]]); o.look = [T(g, [[-20, 0], [-12, 0.55], [B.snap, 0.55], [8, 0.9], [B.plop + 1, 0.4], [20, 0], [27, 0.8], [34, 0.8], [38, -0.6]]), T(g, [[-20, 0], [-12, -0.85], [B.snap, -0.85], [8, 0.2], [B.plop + 1, -0.95], [20, 0.1], [27, -0.7], [34, -0.7], [38, 0]])]; o.tilt = -0.05 + 0.03 * sn(g + 20, 0.28); o.sq += ring(g, B.snap, 0.035, 4, 0.8) + ring(g, B.plop, -0.04, 4, 0.8); o.hatY = 0.05 * Math.sin(clamp01((g - B.snap) / 9) * Math.PI); o.pupil = T(g, [[B.plop, 0.66], [B.plop + 2, 0.5], [45, 0.5]]); if (g < 0) o.pupil = 0.66; o.cheek = 0.5 * win(g, 20, 30, 2, 3); o.shrug = 0.02 + 0.03 * stepOf(g, B.look0, B.look0 + 5); o.mouth = g >= B.plop && g < 20 ? "o" : "wobble"; lids(o, Math.max(lidEnv(g, -15, 1, 1, 1), lidEnv(g, 20, 1, 0, 1), lidEnv(g, 33, 1, 0, 1))); return o; }
  if (id === 4) { const i = ["sa", "sb", "sc"].indexOf(who), st = B.stop + 2 * i - 2; if (f < st) walk(o, f + 4 * i, 1.2); else jmp(o, f, st, 6, 0.03); o.turn = f < st ? -0.35 : T(f, [[st, -0.35], [st + 4, [0.3, 0, -0.3][i]]]); o.look = f < st ? [-0.6, 0] : [T(f, [[st, -0.6], [B.lookUp + 2, [0.5, 0, -0.5][i]]]), T(f, [[st, 0], [B.lookUp + 2, -0.95]])]; o.pitch = T(f, [[B.lookUp - 2, 0], [B.lookUp + 3, -0.12]]); o.mouth = f < B.lookUp + 2 ? (["grin", "smile", "half"] as const)[i] : (["o", "wobble", "flat"] as const)[i]; o.brow = f < B.lookUp ? 5 : 14; o.eyeK = T(f, [[B.lookUp, 0.3], [B.lookUp + 3, 1]]); o.shrug = 0.03 * win(f, B.roofLean, 152, 2, 9); lids(o, lidEnv(f, 121 + 3 * i, 1, 1, 1)); return o; }
  if (id === 5) { o.look = [T(f, [[152, 0], [158, 0], [161, 0.8], [164, 0.8], [167, -0.8]]), T(f, [[152, -0.95], [156, -0.2], [159, 0], [166, -0.5]])]; o.mouth = "grin"; o.mk = 1; o.brow = f < 156 ? 14 : 4; o.eyeK = f < 156 ? 1 : 0.2; o.sq += ring(f, B.mask, -0.09, 4, 0.8); o.tilt = swing(f, B.mask, 0.12, 5, 0.7); o.turn = T(f, [[158, 0], [161, 0.25], [164, 0.25], [168, -0.25]]); o.shrug = 0.03 * stepOf(f, 166, 169); lids(o, lidEnv(f, 158, 1, 0, 1)); return o; }
  if (id === 6) { walk(o, f, 1.3); o.turn = 0.12 + 0.14 * sn(f, 0.35); o.look = [T(f, [[173, 0], [178, 0.8], [185, 0.8], [189, 0], [194, 0.8]]), -0.1]; o.tilt = 0.06 * sn(f, 0.42); o.sq += B.wipes.reduce((a, w) => a + ring(f, w + 2, -0.04, 3, 0.9), 0); o.blow = 0.5; lids(o, lidEnv(f, 183, 1, 0, 1)); return o; }
  if (id === 7) { o.look = [T(f, [[200, 0], [207, -0.9], [210, -0.9], [213, 0.9]]), T(f, [[200, 0], [213, 0], [216, 0.8]])]; o.turn = T(f, [[205, 0], [208, -0.25], [210, -0.25], [214, 0.25]]); o.tilt = 0.08 * sn(f - 198, 0.35); o.pupil = f > 213 ? 0.6 : 0.9; o.brow = f > 213 ? 15 : 4; return o; }
  if (id === 10) { const d = f - 254; o.blow = 1; o.wind = -1; o.lean = -0.06 + 0.03 * sn(d, 1.3); o.tilt = -0.06 + 0.06 * sn(d, 1.5); o.brow = 15; o.pupil = 0.5; o.look = [T(f, [[254, 0], [257, -0.9], [261, 0.9], [265, 0]]), -0.4]; o.sq += 0.02 * sn(d, 1.9) + B.caw2.reduce((a, w) => a + ring(f, w, -0.06, 3, 0.9), 0); o.shrug = 0.05; o.turn = T(f, [[254, 0], [257, -0.25], [261, 0.25]]); return o; }
  if (id === 15) { o.mouth = "grin"; o.mk = 1.3; o.brow = 8; o.eyeK = 0.4; o.turn = T(f, [[376, 0.1], [381, 0.35]]); o.look = [T(f, [[376, 0], [381, 0.85]]), 0.25]; o.lean = 0.03 * sn(f - 376, 0.3); jmp(o, f, B.happy, 7, 0.04); o.tilt = 0.05 * sn(f, 0.22); o.blush = 1.2; o.happy = f >= B.happy + 1 ? 1 : 0; lids(o, lidEnv(f, 386, 1, 1, 1)); return o; }
  if (id === 18) { o.mouth = f < B.melt ? "o" : "grin"; o.mk = 1.5; o.wet = 1; o.eyeK = 1.1; o.pupil = 1.25; o.brow = 13; o.blush = 1.6; o.look = [T(f, [[463, -0.7], [467, 0.7], [470, 0]]), T(f, [[463, 0.9], [467, 0.9], [470, -0.05]])]; o.tilt = T(f, [[466, 0], [472, 0.12], [482, 0.08]]); o.pitch = T(f, [[463, 0.1], [470, 0]]); o.sq += ring(f, B.melt, -0.07, 5, 0.6); o.hatY = 0.05 * Math.sin(clamp01((f - B.melt) / 9) * Math.PI); lids(o, lidEnv(f, 476, 1, 1, 1)); return o; }
  if (id === 19) { if (f < 496) { walk(o, f, 1); } o.turn = T(f, [[482, 0.3], [499, 0.3], [504, 0.15]]); o.look = [T(f, [[482, 0.9], [499, 0.9], [504, 0.3], [510, 0.9]]), T(f, [[482, 0.3], [499, 0.3], [504, 0.95], [510, 0.95], [514, 0.1]])]; const u = T(f, [[B.bow - 5, 0], [B.bow - 2, -0.25], [B.bow + 2, 1], [B.bow + 7, 1], [B.bow + 12, 0.1]]); o.lean = 0.06 * u; o.pitch = 0.5 * u; o.sq += -0.07 * u; o.hatY = 0.03 * Math.max(0, u); o.hatR = 0.12 * u; o.mouth = f < 500 ? "wobble" : "crook"; o.mk = 1.2; o.brow = 14; o.worry = 14; o.eyeK = 0.7; o.wet = 0.7; lids(o, Math.max(lidEnv(f, 491, 1, 0, 1), lidEnv(f, B.bow + 4, 2, 2, 2))); return o; }
  if (id === 20) { o.turn = T(f, [[519, 0.1], [523, 0.35], [B.bread, 0.1], [B.bread + 4, 0]]); o.look = [T(f, [[519, 0.3], [523, 0.95], [B.bread - 1, 0.2], [B.bread + 3, 0]]), T(f, [[519, 0], [B.bread - 2, 0.5], [B.bread + 1, 0.9], [540, 0.9], [543, 0]])]; o.mouth = f < B.bread - 2 ? "smile" : f < B.bread + 4 ? "o" : "grin"; o.mk = 1.5; o.brow = f > B.bread - 3 ? 13 : 7; o.eyeK = f > B.bread - 3 ? 0.9 : 0.3; jmp(o, f, B.bread, 7, 0.06); o.hatY = 0.08 * Math.sin(clamp01((f - B.bread) / 10) * Math.PI); o.blush = 1.3; o.tilt = 0.05 * sn(f - 536, 0.35) * (f > 536 ? 1 : 0); o.happy = f > 544 ? 1 : 0; lids(o, lidEnv(f, 530, 1, 0, 1)); return o; }
  if (id === 22) { o.mouth = f < 575 ? "grin" : f < 580 ? "crook" : "wobble"; o.mk = 1.4; o.brow = T(f, [[572, 6], [580, 15]]); o.eyeK = T(f, [[572, 0.5], [580, 1.15]]); o.pupil = T(f, [[575, 1], [582, 0.6]]); o.look = [T(f, [[568, 0], [574, -0.8], [577, -0.8], [580, 0.8], [583, 0.8], [586, 0]]), T(f, [[568, 0], [574, 0], [583, 0], [586, -0.95]])]; o.sq += ring(f, 582, -0.05, 4, 0.8); o.shrug = 0.04 * stepOf(f, 576, 582); o.turn = T(f, [[570, 0], [574, -0.2], [580, 0.2], [586, 0]]); lids(o, lidEnv(f, 571, 1, 1, 1)); return o; }
  return o;
};
void [startled, walk, win, jmp];
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(who, f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.806];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const KR_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  must: "#ffbe2e", mustDk: "#e08a1c", forest: "#1f8a50", forestDk: "#125c3c", sky: "#58bcf4", skyDk: "#2c84cc", violet: "#7a3cd8", violetDk: "#4c1f98", shoe: "#2b2350", shoeDk: "#17112f",
  hat: "#3cb858", hatDk: "#1c7c48", hatHi: "#a8f08c", glove: "#7a3cd8",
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
/** a shot of the coast: w = the visible width, wl = the screen height of the waterline, x = the middle of the picture */
const CO = (f: number, p: Place, w = 2.6, wl = 0.54, x = 0, ease?: CK["ease"]): CK => FR(f, at(PL[p], x, 0, 0), w, wl, 40, 0, { hy: 0, ease });
/** one floor camera for every place: the floor (y = 0) at .73 of the height */
const FL = 0.73;
export const CAMS: Record<number, CK[]> = {
  1: [CO(0, "hook", 1.2, FL), CO(45, "hook", 1.16, FL, 0, "push")],
  2: [CO(45, "archive", 1.42, FL), CO(83, "archive", 1.38, FL, 0, "push")],
  3: [CO(83, "wall", 1.9, FL), CO(111, "wall", 2.02, FL, 0, "push")],
  4: [CO(111, "walk", 2.28, FL, WALKX), CO(B.stop, "walk", 2.28, FL, 0, "lin"), CO(152, "walk", 2.24, FL, 0, "push")],
  5: [CO(152, "mask", 1.22, FL), CO(173, "mask", 1.17, FL, 0, "push")],
  6: [CO(173, "years", 1.7, FL), CO(198, "years", 1.66, FL, 0, "push")],
  7: [CO(198, "peek", 1.5, FL), CO(218, "peek", 1.44, FL, 0, "push")],
  8: [CO(218, "facade", 1.72, FL), CO(240, "facade", 1.64, FL, 0, "push")],
  9: [CO(240, "scream", 1.72, FL), CO(254, "scream", 1.66, FL, 0, "push")],
  10: [CO(254, "blown", 1.46, FL), CO(268, "blown", 1.4, FL, 0, "push")],
  11: [CO(268, "nest", 1.54, FL), CO(302, "nest", 1.48, FL, 0, "push")],
  12: [CO(302, "egg", 1.08, FL), CO(326, "egg", 1.0, FL, 0, "push")],
  13: [CO(326, "school", 1.8, FL), CO(352, "school", 1.74, FL, 0, "push")],
  14: [CO(352, "chicks", 1.36, FL), CO(376, "chicks", 1.31, FL, 0, "push")],
  15: [CO(376, "nice", 1.5, FL), CO(402, "nice", 1.46, FL, 0, "push")],
  16: [CO(402, "feast", 1.27, FL), CO(431, "feast", 1.22, FL, 0, "push")],
  17: [CO(431, "gifts", 1.72, FL), CO(463, "gifts", 1.66, FL, 0, "push")],
  18: [CO(463, "melt", 1.42, FL), CO(482, "melt", 1.38, FL, 0, "push")],
  19: [CO(482, "sorry", 1.64, FL), CO(519, "sorry", 1.58, FL, 0, "push")],
  20: [CO(519, "bread", 1.38, FL), CO(550, "bread", 1.33, FL, 0, "push")],
  21: [CO(550, "wrong", 1.35, FL, 1.1), CO(B.whip, "wrong", 1.35, FL, 0, "hit"), CO(568, "wrong", 1.3, FL, 0, "push")],
  22: [CO(568, "stare", 1.68, FL), CO(588, "stare", 1.62, FL, 0, "push")],
  23: [CO(588, "tally", 1.5, FL), CO(604, "tally", 1.46, FL, 0, "push")],
  24: [CO(604, "hook", 1.23, FL), CO(TOTAL, "hook", 1.2, FL, 0, "push")],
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
