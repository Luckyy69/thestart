// "Nobody else can see YOUR rainbow" (RainbowShort). Bean Stories short, timed to words.ts. TOTAL 642 frames (21.4 s); the mix is exactly MIX_SAMPLES = 1027200 samples at 48 kHz.
//
// THE PICTURE IDEA: YOUR RAINBOW IS A SHY PET: one very broad flat arch with two square eyes. It belongs to one pair of eyes only. RUNNING JOKE: the CHAMELEON wears the pattern of whatever rainbow is nearest, always one pattern behind and never impressed.
//   Square drops with faces are the little mirrors: a gold square of light flies in, bounces inside, flies out in seven colours. You step: a new arch is put up like a scenery flat. You run: it tiptoes away exactly as fast. No gold: it is scared of you.
// ONE TABLE: SHOTS / CUTS / BEAT, archesAt, chamAt, visAt, dropsAt, lightsAt, EVENTS, poseAt (BEAN), CAMS. Picture and sound both read it: `node out/rainbow/cues.mjs [out.json]`.
// PLACES (metres along x): see PL. ARCHES, visitors and everything far away are written in SUBJECT-PLANE metres (z = 0) and drawn at depth z along the lens ray (rq_cards.ts far()).
// SAFETY + gates: projects/rainbow-short/RAINBOW_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 642;
export const MIX_SAMPLES = 1027200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm violet rain wall */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["ONLY YOU", false]], 116], [[["SEE THIS", true]], 116]];
export const HOOK_OUT = 90, HOOK_TOP = 0.119, HOOK_X = 0.5, HOOK_BACK = 634;
export const HOOK_PULSE = [28];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 642 frames = 60 beats of 10.7 frames; beat k starts at sample k * 17120 */
export const BEATS = 60, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  looks: 7, bow: 15, hopA: 23, yours: WF.your, blushA: 38,
  pan0: 55, pan1: 71, eyeroll: 78, change1: 84, both: 91, cross: 104, close: 122, change2: 130,
  pops: [141, 145, 149, 153, 157, 160] as const, cham5: 164,
  crouch6: 186, jump6: 196, stand: 206, thing: WF.thing, sink: 210, land7: 217, change3: 222,
  dive: 229, goldIn: 239, bounce: WF.bouncing, out: WF.out, rows: [271, 277, 283, 289, 295] as const,
  fly: 300, few: WF.few, hit: WF.hit, eyesW: WF.eyes, arch11: 357,
  step1: WF.step, step2: 402, step3: 412, neu: WF.new, dance: [429, 435] as const,
  run: WF.run, rose: 458, teal: 475, away: WF.away, wind: 480,
  endLands: 511, skid0: 508, skid1: 520, lift: 525, gold: WF.gold, sign: 537,
  hide: 553, peek: WF.rainbow3, duck1: 576, close2: 581, tremble: 584, smile: WF.you3, duck2: 600, peek2: 607,
  sulk: 613, tiptoe: [615, 619, 623] as const, proud: 626, turn: 633, bubble: 616, bubbleOff: 635, endF: TOTAL,
} as const;

export type Look = "gold" | "rose" | "teal" | "eve" | "rain";
export type Place = "sq" | "pair" | "mead" | "thing" | "drop" | "rows" | "few" | "step" | "step2" | "run" | "nope" | "hide" | "hide2";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 53, "gold", "sq"),          // THE HOOK: the arch bows down and looks at him alone
  S(2, 53, 91, "gold", "sq"),         // swing to the best friend, who has an arch of his own
  S(3, 91, 122, "gold", "pair"),      // right next to you: two arches, two patterns
  S(4, 122, 141, "gold", "pair"),     // his square eyes, one up, one at us; the pattern runs over him
  S(5, 141, 169, "gold", "mead"),     // DIFFERENT: a whole meadow, everybody with an own arch
  S(6, 169, 195, "gold", "thing"),    // because a rainbow: he winds up
  S(7, 195, 229, "gold", "thing"),    // isn't a THING: straight through
  S(8, 229, 271, "rain", "drop"),     // sunlight bouncing out: one drop, one square of gold
  S(9, 271, 300, "rain", "rows"),     // RAINDROPS: whole rows fire in rhythm
  S(10, 300, 347, "rain", "few"),     // and only a few drops: everything flies past him
  S(11, 347, 366, "rain", "few"),     // hit YOUR eyes: a glow, and the arch is there
  S(12, 366, 397, "gold", "step"),    // take one step: the arch is swapped like a scenery flat
  S(13, 397, 441, "teal", "step2"),   // brand NEW one: step, step, step, small dance
  S(14, 441, 458, "gold", "run"),     // run after it
  S(15, 458, 475, "rose", "run"),     // and it
  S(16, 475, 505, "teal", "run"),     // runs AWAY, the chameleon flat in the wind
  S(17, 505, 534, "eve", "nope"),     // so you'll never find the: the end lands, and is gone again
  S(18, 534, 553, "eve", "nope"),     // GOLD: NOPE
  S(19, 553, 581, "eve", "hide"),     // your rainbow is
  S(20, 581, 613, "eve", "hide2"),    // scared of YOU
  S(21, 613, TOTAL, "gold", "sq"),    // THE LAST LAUGH: it comes back on tiptoe and settles over his head = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT (allowed .74 - .81): the dark course of the stone wall stands there in every shot */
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

/** a smooth curve through keys [frame, x, y, z, size] (no stop at the keys) */
export const crv = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1); const n = K.length; if (f >= K[n - 1][0]) return K[n - 1].slice(1); let i = 0; while (f >= K[i + 1][0]) i++;
  const A = K[i], B = K[i + 1], P = K[Math.max(0, i - 1)], Q = K[Math.min(n - 1, i + 2)], d = B[0] - A[0], u = (f - A[0]) / d;
  return A.slice(1).map((v, j) => { const b = B[j + 1], m0 = i ? ((b - P[j + 1]) / (B[0] - P[0])) * d : b - v, m1 = i < n - 2 ? ((Q[j + 1] - v) / (Q[0] - A[0])) * d : b - v, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * b + (u3 - u2) * m1; });
};
/** bounces: arcs between the hits [frame, x, y, z], h = height of the arc after each hit */
export const arcs = (f: number, K: number[][], h: number[]): V3 => { const n = K.length; if (f <= K[0][0]) return [K[0][1], K[0][2], K[0][3]]; if (f >= K[n - 1][0]) return [K[n - 1][1], K[n - 1][2], K[n - 1][3]]; let i = 0; while (f >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = (f - A[0]) / (B[0] - A[0]); return [A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 4 * h[i] * u * (1 - u), A[3] + (B[3] - A[3]) * u]; };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
const PN: Place[] = ["sq", "pair", "mead", "thing", "drop", "rows", "few", "step", "step2", "run", "nope", "hide", "hide2"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 40, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
/** g runs through frame 0 (the last frames of the film lead into the first) */
const loopG = (f: number) => (f > 600 ? f - TOTAL : f);
const T = k1;

// ================================================================ THE RAINBOWS ================================================================
export type Pat = "plain" | "check" | "wave" | "step" | "brick" | "dots";
/** p = the middle of the arch's foot line (subject plane), z = the depth it is drawn at; R = half its outer width, H = its outer height, T = how broad the band is, leg = how far the ends run on down; fa = where the face sits (rad from the top, + = to the left); hl / hr = the ends lifted; flat 1 = up .. 0 = tipped over like a scenery flat */
export type Arch = { key: string; p: V3; z: number; R: number; H: number; T: number; leg: number; pat: Pat; fa: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: "smile" | "flat" | "wobble" | "o" | "grin"; mk: number; blush: number; happy: number; dip: number; lean: number; hl: number; hr: number; flat: number; glow: number; es: number; roll: number; face: boolean; pupil: number };
const A0 = (key: string, p: V3, o: Partial<Arch> = {}): Arch => ({ key, p, z: -3.4, R: 1.05, H: 0.86, T: 0.25, leg: 0.6, pat: "plain", fa: 0, look: [0, 0], lid: 0, brow: 0, worry: 0, mouth: "smile", mk: 1, blush: 1, happy: 0, dip: 0, lean: 0, hl: 0, hr: 0, flat: 1, glow: 1, es: 1, roll: 0, face: true, pupil: 1, ...o });
/** THE HOOK as the rainbow lives it: proud above him, its eyes go down to him, it bows, it blushes */
const over = (g: number): Arch => {
  const o = A0("mine", at0("sq", 0, 1.1)), b = T(g, [[BEAT.bow - 4, 0], [BEAT.bow, -0.25], [BEAT.bow + 6, 1], [48, 0.9], [53, 0.9]]);
  o.dip = 0.05 * b * (1 - 0.8 * win(g, 21, 35, 3, 5)) + ring(g, 21, 0.02, 4, 0.9); o.H += 0.012 * Math.sin(g * 0.19); o.look = [T(g, [[-8, 0], [3, 0], [5, -0.75], [9, -0.75], [11, 0]]), T(g, [[-8, 0.5], [3, 0.5], [5, 0], [9, 0], [12, 0.95]])];
  o.lid = Math.max(lidEnv(g, 14, 1, 0.5, 1.2), lidEnv(g, 32, 1, 0.5, 1.2), 0.12 * stepOf(g, 34, 38)); o.brow = T(g, [[0, 0.35], [12, 0.35], [15, 0.9], [30, 0.8]]); o.blush = 1 + 1.1 * stepOf(g, 34, 40); o.mk = 1 + 0.35 * stepOf(g, 28, 32); o.happy = g > BEAT.blushA && g < 48 ? 1 : 0; o.hl = 0.012 * Math.sin(g * 0.4); o.hr = -o.hl; return o;
};
/** the arches of STEP: one after the other put up like scenery flats [up from, gone from, pattern, where he stands] */
export const FLATS: { f: number; to: number; pat: Pat; id: number }[] = [
  { f: 350, to: BEAT.step1, pat: "plain", id: 12 }, { f: BEAT.step1 + 3, to: 397, pat: "step", id: 12 },
  { f: 390, to: BEAT.step2, pat: "step", id: 13 }, { f: BEAT.step2 + 2, to: BEAT.step3, pat: "wave", id: 13 }, { f: BEAT.step3 + 2, to: BEAT.neu - 1, pat: "check", id: 13 }, { f: BEAT.neu, to: BEAT.dance[0], pat: "dots", id: 13 }, { f: BEAT.dance[0] + 1, to: BEAT.dance[1], pat: "brick", id: 13 }, { f: BEAT.dance[1] + 1, to: 441, pat: "plain", id: 13 },
];
const flatK = (f: number, q: { f: number; to: number }) => (f < q.f ? 0 : f < q.to ? T(f, [[q.f, 0], [q.f + 3.2, 1.1], [q.f + 5, 0.96], [q.f + 7, 1]]) : 1 - smooth((f - q.to + 0.5) / 2.6));
/** where the arch's end is while it tiptoes: two short hops per beat, left end, right end */
const tip = (f: number, n: number, h: number, ph = 0): [number, number] => { const u = (f / n + ph) % 1; return [h * Math.max(0, Math.sin(u * 2 * Math.PI)), h * Math.max(0, -Math.sin(u * 2 * Math.PI))]; };
export const archesAt = (f: number): Arch[] => {
  const id = shotAt(f).id, g = loopG(f), out: Arch[] = [];
  if (id === 1) return [over(f)];
  if (id === 2) { // his own one on the left; the friend's on the right, another pattern, a sleepier face
    const a = over(52); a.look = [0.6, 0.6]; a.happy = 0; out.push(a);
    const b = A0("friend", at0("sq", 1.72, 1.1), { pat: "check", z: -3.6, mouth: "flat", lid: 0.3, look: [T(f, [[70, 0], [76, 0], [79, -0.7], [84, -0.7], [87, 0]]), 0.9], blush: 0.6 }); b.dip = 0.03 * stepOf(f, 72, 78) + ring(f, 73, 0.03, 5, 0.7); b.lid = Math.max(0.28, lidEnv(f, 82, 1, 1, 1.5)); b.hl = 0.012 * Math.sin(f * 0.35); b.hr = -b.hl; out.push(b); return out; }
  if (id === 3) { const w = f - 91; out.push(A0("mine", at0("pair", -0.46, 1.22), { R: 1.0, H: 0.88, T: 0.24, fa: 0, look: [T(f, [[91, 0], [100, 0], [103, 0.8], [116, 0.8]]), T(f, [[91, 0.9], [100, 0.9], [103, 0.1]])], brow: 1.2, dip: 0.02 * Math.sin(w * 0.3), hl: 0.015 * Math.sin(w * 0.4), z: -3.6, mk: 1.1, lid: lidEnv(f, 109, 1, 1, 1.5), blush: 1.4 }));
    out.push(A0("friend", at0("pair", 0.56, 1.05), { R: 1.0, H: 0.85, T: 0.22, pat: "check", look: [T(f, [[91, 0], [102, 0], [105, -0.85], [118, -0.85]]), T(f, [[91, 0.9], [102, 0.9], [105, -0.3]])], lid: Math.max(0.3 * (1 - stepOf(f, 102, 105)), lidEnv(f, 112, 1, 1, 1.5)), brow: 0.6, mouth: "flat", dip: -0.02 * Math.sin(w * 0.3), hr: 0.015 * Math.sin(w * 0.45), z: -3.2, blush: 0.6 })); return out; }
  if (id === 4) { out.push(A0("friend", at0("pair", 0.47, 1.0), { R: 0.78, H: 0.72, T: 0.2, pat: "check", look: [0, 0.95], lid: Math.max(0.2, lidEnv(f, 133, 1, 1, 1)), mouth: "smile", brow: 0.8, dip: 0.02 * Math.sin((f - 122) * 0.35), z: -3.2 })); return out; }
  if (id === 5) { // THE MEADOW: everybody an own one, one after the other
    MEAD.forEach((m, i) => { const u = i < 2 ? 1 : T(f, [[m.f - 1, 0], [m.f + 3, 1.13], [m.f + 5, 0.96], [m.f + 7, 1]]); if (u < 0.02) return; const k = f - 141; out.push(A0("m" + i, at0("mead", m.x, m.top - m.H), { R: m.R, H: m.H * u, T: m.T, pat: m.pat, z: m.z, look: [T(f, [[m.f + 6, 0], [m.f + 8, i % 2 ? -0.7 : 0.7], [m.f + 12, 0]]), 0.9], lid: Math.max(i % 3 === 1 ? 0.3 : 0, lidEnv(f, m.f + 9, 1, 1, 1.5)), mouth: i % 3 === 1 ? "flat" : "smile", brow: 0.6, leg: i < 1 ? 1.4 : i < 3 ? 0.8 : 0.4, dip: 0.015 * Math.sin(k * 0.4 + i), es: 1.08, glow: 0.5, blush: 1.2 })); }); return out; }
  if (id === 6 || id === 7) { const land = f >= BEAT.sink && f < 222, o = A0("mine", at0("thing", 0.2, -0.12), { R: 1.16, H: 1.12, T: 0.34, z: -0.5, leg: 0.5, glow: 0.4, fa: id === 6 ? -0.3 : -0.42, es: 0.86 }); o.brow = 1.2; o.worry = f < 210 ? 0.8 : 0; o.look = [f < 196 ? -0.85 : T(f, [[196, -0.8], [205, -0.2], [217, 0], [220, 0.1]]), f < 196 ? -0.2 : T(f, [[196, -0.6], [207, -0.95], [213, 0], [219, 0.2]])]; o.mouth = f < 206 ? "wobble" : f < 217 ? "o" : "grin"; o.happy = f > 221 ? 1 : 0; o.dip = (f >= BEAT.stand && f < 214 ? 0.03 : 0) + ring(f, BEAT.stand, 0.03, 3, 0.9) + (f < 195 ? 0.012 * Math.sin(f * 0.8) * stepOf(f, 178, 186) : 0); o.lid = lidEnv(f, 184, 1, 1, 1); if (f > 219) o.lid = 0; void land; return [o]; }
  if (id === 11) { const d = T(f, [[BEAT.arch11 - 1, 1.7], [BEAT.arch11 + 3, 0], [BEAT.arch11 + 5, 0.06], [366, 0]]); /* it comes DOWN over him, never up past his face */ if (f >= BEAT.arch11 - 1) out.push(A0("mine", at0("few", 0, 1.1 + d), { R: 1.0, H: 0.84, T: 0.22, look: [0, 0.95], happy: f > 362 ? 1 : 0, brow: 1, blush: 1.6, z: -3 })); return out; }
  if (id === 12 || id === 13) { // THE SCENERY FLATS
    const pl: Place = id === 12 ? "step" : "step2", x = stepX(f); for (const [i, q] of FLATS.entries()) { if (q.id !== id) continue; const k = f >= q.f && f < q.to + 3 ? flatK(f, q) : 0; if (k < 0.03) continue; const n = f - q.f; out.push(A0("fl" + i, at0(pl, f < q.to ? x : stepX(q.to - 1), id === 13 ? 1.14 : 1.1), { R: 1.08, H: 0.94, T: 0.27, pat: q.pat, flat: id === 13 ? Math.min(1.03, k) : k, z: f >= q.to ? -3.5 : -3.4, look: [T(n, [[0, 0], [6, 0], [8, 0.4], [11, 0]]), 0.95], happy: i % 2 && n > 8 ? 1 : 0, brow: 1, lid: lidEnv(f, q.f + 7, 1, 0.5, 1), mouth: i % 3 === 1 ? "grin" : "smile", leg: 0.5, dip: id === 13 ? 0.02 * Math.sin(f * 0.6) : 0 })); } return out; }
  if (id >= 14 && id <= 16) { // THE CHASE: always exactly as far away; it looks back
    const n = 7, [a, b] = tip(f, n, 0.1), base = { leg: 0.24, z: -0.25, glow: 0.3, brow: 1.5, worry: 1, blush: 1 };
    if (id === 14) return [A0("mine", at0("run", 1.2, 0.3), { ...base, R: 1.12, H: 1.24, T: 0.4, fa: 0.92, look: [-0.9, 0.15], mouth: "wobble", hl: a, hr: b, lean: 0.05 + 0.04 * Math.sin(f * 0.9), lid: lidEnv(f, 449, 1, 0.5, 1), es: 0.86 })];
    if (id === 15) return [A0("mine", at0("run", 1.02, 0.3), { ...base, R: 0.94, H: 1.3, T: 0.4, fa: 0.92, look: [-0.95, 0.1], mouth: "o", hl: a, hr: b, lean: 0.08 + 0.05 * Math.sin(f * 0.9), lid: lidEnv(f, 467, 1, 0.5, 1), es: 0.66, brow: 1.4 })];
    return [A0("mine", at0("run", 1.45 + 0.1 * smooth((f - 484) / 8), 0.3), { ...base, R: 1.5, H: 1.44, T: 0.46, fa: 0.78, look: [T(f, [[475, -0.9], [488, -0.9], [491, 0.9], [496, 0.9], [498, -0.9]]), 0.2], mouth: f < BEAT.away ? "wobble" : "o", hl: a * 1.3, hr: b * 1.3, lean: 0.08 + 0.05 * Math.sin(f * 0.9), lid: lidEnv(f, 489, 1, 0.5, 1), es: 0.86 })]; }
  if (id === 17) { // its end lands on the grass square ... and lifts off again
    const d = f < BEAT.endLands ? 1.5 * (1 - ((f - 503) / 8) ** 2) : 0, l = f > BEAT.lift ? T(f, [[BEAT.lift, 0], [BEAT.lift + 6, 1.08], [534, 1.0]]) : 0, sq = ring(f, BEAT.endLands, 0.05, 3, 0.9), wk = f > 521 && f < BEAT.lift + 1 ? 0.012 * Math.sin(f * 2) : 0;
    return [A0("mine", at0("nope", 1.42 - 0.12 * l + wk, 0.17 + Math.max(0, d) + l), { R: 1.24, H: 1.35 - sq, T: 0.5, leg: 0.12, z: -0.3, fa: 0.92, es: 0.78, glow: 0.2, look: [T(f, [[505, -0.2], [513, -0.4], [517, -0.95]]), T(f, [[505, 0.9], [512, 0.9], [517, 0.1]])], mouth: f < 517 ? "smile" : "o", brow: 0.8 + stepOf(f, 517, 520), worry: stepOf(f, 517, 520), lid: lidEnv(f, 514, 1, 0.5, 1), hl: 0 })]; }
  if (id === 19) { // squeezed flat behind the hill: only its eyes above the edge
    const up = T(f, [[553, 0], [BEAT.peek - 1, 0], [BEAT.peek + 4, 1], [BEAT.duck1 - 1, 1], [BEAT.duck1 + 2, -0.35]]); return [A0("mine", at0("hide", 0.36, 0.48 + 0.33 * up), { R: 0.72, H: 0.36, T: 0.3, z: -0.55, leg: 0.5, es: 1.1, glow: 0, look: [T(f, [[562, 0], [567, 0], [569, 0.7], [571, 0.7], [573, -0.85]]), 0.05], lid: Math.max(lidEnv(f, 568, 1, 0.5, 1), 0), brow: 1.2, worry: 1, mouth: "flat", hl: 0.01 * Math.sin(f * 1.3), hr: -0.01 * Math.sin(f * 1.3) })]; }
  if (id === 20) { const up = T(f, [[581, 0.9], [586, 1], [BEAT.duck2 - 1, 1], [BEAT.duck2 + 2.5, -0.4], [BEAT.peek2, -0.4], [BEAT.peek2 + 4, 0.8], [613, 0.82]]), tr = f < BEAT.duck2 ? 0.007 * Math.sin(f * 2.3) : 0.004 * Math.sin(f * 2.3); return [A0("mine", at0("hide2", 0.37 + tr, 0.5 + 0.4 * up), { R: 0.92, H: 0.4, T: 0.36, z: -0.55, leg: 0.5, es: 1.12, glow: 0, look: [T(f, [[581, -0.9], [588, -0.9], [590, 0.5], [592, 0.5], [594, -0.95]]), T(f, [[581, 0], [596, -0.1]])], lid: Math.max(lidEnv(f, 587, 1, 0.5, 1), f > BEAT.peek2 ? T(f, [[607, 0.6], [611, 0.35]]) : 0), brow: 1.6, worry: 1.3, mouth: "wobble", pupil: f < 600 ? 0.72 : 0.9 })]; }
  if (id === 21) { // back on tiptoe, proudly over his head: exactly the arch of frame 0
    const o = over(g), K = BEAT.tiptoe, up = T(f, [[613, 0.12], [K[0] - 1, 0.12], [K[0] + 2, 0.42], [K[1], 0.42], [K[1] + 2, 0.74], [K[2], 0.74], [K[2] + 2.5, 1.07], [K[2] + 5, 0.985], [630, 1]]), t = f < 626 ? 0.03 * Math.sin((f - 613) * 0.78) : 0; o.p = [o.p[0], o.p[1] - 0.95 * (1 - up), o.p[2]]; o.hl = Math.max(0, t) * 1.5 + o.hl * smooth((f - 628) / 8); o.hr = Math.max(0, -t) * 1.5 + o.hr * smooth((f - 628) / 8); o.look = [T(f, [[613, 0], [618, 0], [620, 0.8], [622, -0.8], [625, 0]]), T(f, [[613, 0.95], [627, 0.95], [630, 0.5]])]; o.lid = Math.max(lidEnv(f, 628, 1, 0.5, 1), 0); o.happy = f > 629 && f < 636 ? 1 : 0; o.brow = T(f, [[613, 1.2], [628, 0.35]]); o.fa = T(f, [[613, -0.4], [K[2] - 1, -0.4], [K[2] + 3, 0]]); o.es = T(f, [[613, 0.86], [K[2] - 1, 0.86], [K[2] + 3, 1]]); if (f < K[2] + 2) o.look = [T(f, [[613, -0.9], [617, -0.9], [619, 0.4], [622, -0.9]]), 0.2]; return [o]; }
  return out;
};
/** the soft copy of the arch that lies OVER him while he sinks straight through it: 0..1 */
export const throughAt = (f: number): number => (shotAt(f).id === 7 ? smooth((f - 207) / 2.5) * (1 - smooth((f - 217) / 4)) : 0);
/** THE MEADOW: whose arch stands where: x, its top, half width, height, band, pattern, the frame it pops up (0, 1 = BEAN and the chameleon) */
/** (z = the depth of the arch: 0 .. 2 stand on the grass, 3 and 4 on the hill, 5 on the hill top) */
export const MEAD: { x: number; top: number; R: number; H: number; T: number; pat: Pat; f: number; z: number }[] = [
  { x: -0.86, top: 2.16, R: 0.76, H: 0.74, T: 0.23, pat: "plain", f: 130, z: -1.2 }, { x: 0.84, top: 1.44, R: 0.6, H: 0.62, T: 0.21, pat: "check", f: 130, z: -1.0 },
  { x: 0.06, top: 1.24, R: 0.52, H: 0.56, T: 0.2, pat: "dots", f: BEAT.pops[1], z: -1.1 }, { x: 0.04, top: 2.36, R: 0.52, H: 0.6, T: 0.2, pat: "wave", f: BEAT.pops[2], z: -1.95 }, { x: 0.98, top: 2.3, R: 0.5, H: 0.58, T: 0.2, pat: "brick", f: BEAT.pops[3], z: -1.9 }, { x: 0.52, top: 2.82, R: 0.46, H: 0.5, T: 0.18, pat: "step", f: BEAT.pops[4], z: -2.45 },
];

// ================================================================ THE CHAMELEON ================================================================
/** feet = p, s = scale (he is .9 m broad and .57 m high at 1); pat -> pat2 = the pattern he wears, mix 0..1 = how far the new one has run over him (in squares) */
export type Cham = { p: V3; s: number; sq: number; hop: number; roll: number; lookL: [number, number]; lookR: [number, number]; lid: number; lidR: number; pat: Pat; pat2: Pat; mix: number; mouth: "flat" | "smile" | "wobble" | "o"; brow: number; wind: number };
const C0m = (p: V3, s: number, o: Partial<Cham> = {}): Cham => ({ p, s, sq: 0, hop: 0, roll: 0, lookL: [0, 0], lookR: [0, 0], lid: 0.42, lidR: 0.42, pat: "plain", pat2: "plain", mix: 0, mouth: "flat", brow: 0, wind: 0, ...o });
const chg = (o: Cham, f: number, f0: number, a: Pat, b: Pat, d = 7) => { o.pat = a; o.pat2 = b; o.mix = clamp01((f - f0) / d); o.sq += ring(f, f0 + d, 0.05, 3, 0.9) - 0.04 * win(f, f0 - 2, f0 + d, 2, 2); };
/** the changes of the dance: [frame, from, to]: always one pattern behind */
export const CHG13: [number, Pat, Pat][] = [[399, "plain", "step"], [408, "step", "wave"], [418, "wave", "check"], [426, "check", "dots"], [432, "dots", "brick"]];
export const chamAt = (f: number): Cham | null => {
  const id = shotAt(f).id, br = 0.014 * Math.sin(f * 0.21);
  if (id === 2) { const o = C0m(at0("sq", 1.72, 0.948, 0), 0.98); o.sq = br; o.lookL = [T(f, [[60, -0.9], [76, -0.9], [79, 0]]), T(f, [[76, 0], [79, -0.9]])]; o.lookR = [T(f, [[60, -0.9], [83, -0.9], [86, 0.2]]), T(f, [[60, 0.1], [83, 0.1], [86, -0.8]])]; const bl = lidEnv(f, 74, 1, 1, 2); o.lid = Math.max(0.42, bl); o.lidR = Math.max(0.42, bl); if (f >= 82) chg(o, f, BEAT.change1, "plain", "plain"); return o; }
  if (id === 3) { const o = C0m(at0("pair", 0.47, 0.76, 0), 0.8); o.sq = br; o.lookL = [T(f, [[91, 0], [101, 0], [104, -0.9]]), T(f, [[91, -0.9], [101, -0.9], [104, 0]])]; o.lookR = [T(f, [[91, 0], [110, 0], [113, 0.8], [118, 0.8]]), T(f, [[91, -0.9], [110, -0.9], [113, 0]])]; o.lid = Math.max(0.4, lidEnv(f, 107, 1, 1, 2)); o.lidR = Math.max(0.4, lidEnv(f, 107, 1, 1, 2)); o.roll = 0.015 * Math.sin(f * 0.25); return o; }
  if (id === 4) { const o = C0m(at0("pair", 0.47, 0.76, 0), 0.8); o.sq = br; o.lookL = [T(f, [[122, -0.9], [126, -0.9], [129, 0]]), T(f, [[122, 0], [126, 0], [129, -0.9], [136, -0.9], [138, 0.9]])]; o.lookR = [T(f, [[122, 0], [128, 0.9], [134, 0.9], [138, -0.4]]), T(f, [[122, -0.9], [128, 0], [134, 0], [138, 0.9]])]; const bl = lidEnv(f, 137.5, 1, 1, 1.5); o.lid = Math.max(0.34, bl); o.lidR = Math.max(0.34, bl); chg(o, f, BEAT.change2 - 4, "plain", "check", 10); o.lid = Math.max(0.34, bl); return o; }
  if (id === 5) { const o = C0m(at0("mead", 0.88, 0.4, 0), 0.86, { pat: "check" }); o.sq = br; o.lookL = [T(f, [[141, 0], [146, -0.9], [152, -0.9], [155, 0]]), -0.8]; o.lookR = [T(f, [[141, 0], [150, 0.8], [158, 0.8], [161, -0.6]]), T(f, [[141, -0.8], [158, -0.8], [161, 0]])]; chg(o, f, 156, "check", "dots", 8); o.mouth = "flat"; return o; }
  if (id === 6 || id === 7) { const o = C0m(at0("thing", id === 6 ? 0.6 : 0.9, 0.22, 0), id === 6 ? 0.62 : 0.62, { pat: "dots", pat2: "dots" }); o.sq = br; o.lookL = id === 6 ? [-0.9, 0] : [T(f, [[195, -0.9], [204, -0.7], [213, -0.8]]), T(f, [[195, 0], [205, -0.9], [212, 0], [217, 0.4]])]; o.lookR = id === 6 ? [T(f, [[169, 0.8], [178, 0.8], [181, -0.9]]), 0.1] : o.lookL; if (f > 218) { o.lookR = [0.9, 0]; } const bl = lidEnv(f, id === 6 ? 188 : 220, 1, 1.5, 2); o.lid = Math.max(0.42, bl); o.lidR = Math.max(0.42, bl); if (id === 7) chg(o, f, BEAT.change3 - 3, "dots", "plain", 8); return o; }
  if (id === 12) { const o = C0m(at0("step", 0.62, 0.66, 0), 0.74, { pat: "dots" }); chg(o, f, 372, "dots", "plain", 6); o.sq += br; o.lookL = [T(f, [[366, -0.9], [382, -0.9], [385, -0.2]]), T(f, [[366, 0], [382, 0], [385, -0.9]])]; o.lookR = [-0.8, T(f, [[366, 0], [388, 0], [391, -0.9]])]; const bl = lidEnv(f, 379, 1, 1, 2); o.lid = o.lidR = Math.max(0.42, bl); return o; }
  if (id === 13) { const o = C0m(at0("step2", 0.72, 0.5, 0), 0.78); const c = CHG13.filter(([a]) => f >= a).pop(); if (c) chg(o, f, c[0], c[1], c[2], 4); o.sq += br; const k = Math.floor((f - 397) / 9) % 2; o.lookL = [-0.5, k ? -0.9 : 0.1]; o.lookR = [k ? 0.8 : -0.7, k ? 0 : -0.8]; o.lid = Math.max(0.38, lidEnv(f, 410, 1, 1, 1.5), lidEnv(f, 430, 1, 1, 1.5)); o.lidR = o.lid; o.roll = f > BEAT.neu ? 0.05 * Math.sin((f - BEAT.neu) * 0.52) : 0; return o; }
  if (id === 16) { const y = 0.05 * Math.sin(f * 0.6), o = C0m(at0("run", -0.12 + 0.42 * smooth((f - 474) / 24) + 0.03 * Math.sin(f * 0.37), 1.98 + y, -0.1), 0.92, { pat: "brick", pat2: "plain" }); o.roll = -0.14 + 0.05 * Math.sin(f * 0.6 + 1); o.mix = clamp01((f - 482) / 10); o.wind = 1; o.lookL = [T(f, [[475, 0.8], [486, 0.8], [489, 0]]), T(f, [[475, 0.2], [486, 0.2], [489, 0]])]; o.lookR = [T(f, [[475, 0.8], [494, 0.8], [497, 0]]), 0.1]; o.lid = Math.max(0.44, lidEnv(f, 492, 1, 1.5, 2)); o.lidR = o.lid; return o; }
  if (id === 18) { const o = C0m(at0("nope", 0.42, 0.93, -0.06), 0.72, { pat: "plain" }); o.sq = br + ring(f, BEAT.sign, 0.05, 4, 0.8); o.lookL = [T(f, [[534, -0.9], [543, -0.9], [546, 0]]), T(f, [[534, 0], [543, 0], [546, 0.9]])]; o.lookR = [-0.9, 0]; o.lid = Math.max(0.42, lidEnv(f, 541, 1, 1, 2)); o.lidR = o.lid; return o; }
  return null;
};

// ================================================================ THE VISITORS ================================================================
export type VK = "sheep" | "cow" | "puffin" | "badger";
/** feet = p, z = depth, s = its width (m); spec = the coloured glow on its cheeks */
export type Vis = { key: string; k: VK; p: V3; z: number; s: number; sq: number; hop: number; roll: number; look: [number, number]; lid: number; mouth: "smile" | "o" | "flat" | "grin"; happy: number; spec: number; brow: number };
const V0 = (key: string, k: VK, p: V3, s: number, o: Partial<Vis> = {}): Vis => ({ key, k, p, z: 0, s, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0, mouth: "smile", happy: 0, spec: 0, brow: 0, ...o });
export const visAt = (f: number): Vis[] => {
  const id = shotAt(f).id, out: Vis[] = [];
  if (id === 5) { const L: [VK, number, number, number, number][] = [["sheep", 0.06, 0.2, 0.52, -0.5], ["cow", 0.04, 1.6, 0.42, -1.6], ["badger", 0.98, 1.56, 0.4, -1.6], ["puffin", 0.52, 2.2, 0.32, -2.2]];
    L.forEach(([k, x, y, s, z], i) => { const m = MEAD[i + 2].f, a = f - m; out.push(V0("v" + i, k, at0("mead", x, y), s, { z, hop: a > 0 ? 0.07 * Math.abs(Math.sin(clamp01(a / 9) * Math.PI)) : 0, sq: 0.02 * Math.sin(f * 0.3 + i) + (a > 0 ? ring(f, m + 9, -0.12, 3, 0.9) : -0.1 * smooth((a + 3) / 3)), look: [T(f, [[141, 0.6 - 0.3 * i], [m + 1, 0], [m + 2, 0]]), T(f, [[m - 1, 0], [m + 1, -0.9]])], mouth: a > 0 ? (i % 2 ? "o" : "grin") : "smile", brow: a > 0 ? 1.4 : 0, happy: 0, lid: lidEnv(f, 143 + i * 6, 1, 1, 1.5) })); }); return out; }
  if (id === 10) { const c = (h: number[], x: number, k: VK, s: number, key: string, y: number) => { const g = h.reduce((q, a) => q + (f >= a ? Math.exp(-(f - a) / 7) : 0), 0); out.push(V0(key, k, at0("few", x, y), s, { z: -0.08, spec: Math.min(1, g), sq: h.reduce((q, a) => q + ring(f, a, -0.08, 3, 0.9), 0), look: [0, -0.7], mouth: g > 0.25 ? "grin" : "smile", happy: g > 0.6 ? 1 : 0, brow: 1, roll: 0.03 * Math.sin(f * 0.2 + x) })); }; c(HITL, -0.6, "sheep", 0.46, "sh", 0.44); c(HITR, 0.6, "cow", 0.46, "co", 0.44); return out; }
  return out;
};
export const HITL = [310, 319, 328, 337, 344], HITR = [306, 315, 324, 333, 341];

// ================================================================ THE DROPS ================================================================
/** the middle = p, z = depth, s = its width; glow 0..1 = light inside, ci = which colour (7 = gold) */
export type Drop = { key: string; p: V3; z: number; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: "smile" | "o" | "flat" | "grin" | "bliss"; happy: number; brow: number; glow: number };
const D0 = (key: string, p: V3, s: number, o: Partial<Drop> = {}): Drop => ({ key, p, z: 0, s, sq: 0, roll: 0, look: [0, 0], lid: 0, mouth: "smile", happy: 0, brow: 0, glow: 0, ...o });
/** the wall of drops (RAINDROPS): pitch, first row height; a row fires on its beat, each drop a little after its neighbour */
export const RW = { p: 0.66, q: 0.52, y0: 0.86, s: 0.45 };
export const fireAt = (i: number, j: number) => BEAT.rows[3 - j] + 0.7 * (i + 1);
/** ... and on the last beat all of them together: the last time drop (i, j) has fired / is about to */
export const fireNow = (f: number, i: number, j: number) => { const a = fireAt(i, j), b = BEAT.rows[4] + 0.2 * (i + 1); return f > b - 4 ? b : a; };
export const dropsAt = (f: number): Drop[] => {
  const id = shotAt(f).id, out: Drop[] = [], fl = (k: number) => Math.sin(f * 0.17 + k);
  if (id === 8) { const B = BEAT, hit = f - B.goldIn, b = f - B.bounce, o = f - B.out; const d = D0("big", at0("drop", 0.02, 1.42 + 0.02 * fl(0)), 1.24, { sq: ring(f, B.goldIn, -0.05, 4, 0.8) + ring(f, B.bounce, 0.07, 4, 0.85) + ring(f, B.out, -0.09, 5, 0.8), roll: 0.02 * Math.sin(f * 0.2) + ring(f, B.bounce, 0.05, 4, 0.8), glow: hit < 0 ? 0 : o < 0 ? 0.55 + 0.35 * smooth(b / 3) : 0.9 * Math.exp(-o / 10) });
    d.look = f < B.goldIn ? [T(f, [[229, 0], [233, -0.85]]), T(f, [[229, 0], [231, -0.4], [239, 0.7]])] : f < B.bounce + 1 ? [T(f, [[239, -0.8], [250, 0.85]]), 0.8] : [T(f, [[251, 0.85], [262, -0.8]]), 0.85]; d.mouth = f < B.goldIn ? "o" : f < B.out ? "wobble" as "o" : "grin"; if (f >= B.goldIn && f < B.out) d.mouth = "flat"; d.brow = 1.2; d.happy = f > B.out + 2 ? 1 : 0; d.lid = lidEnv(f, 231, 1, 1, 1); out.push(d);
    for (const [i, x, y, s, z] of [[1, 0.14, 2.5, 0.34, -1.2], [2, 0.66, 2.32, 0.42, -1], [4, 0.72, 0.64, 0.3, -1.4]] as number[][]) out.push(D0("s" + i, at0("drop", x, y + 0.03 * fl(i)), s, { z, look: [x < 0 ? 0.7 : -0.7, y > 1.4 ? 0.7 : -0.6], lid: Math.max(0.1, lidEnv(f, 236 + i * 5, 1, 1, 1.5)), glow: 0.15, roll: 0.04 * fl(i * 2), brow: 0.8, mouth: f > B.out && i % 2 ? "o" : "smile" })); return out; }
  if (id === 9) { for (let j = 0; j < 4; j++) for (let i = -1; i <= 1; i++) { const a = f - fireNow(f, i, j), x = i * RW.p, y = RW.y0 + j * RW.q; out.push(D0(`r${i}${j}`, at0("rows", x, y + 0.012 * fl(i + j * 2)), RW.s, { sq: a < 0 ? 0.1 * -smooth((a + 3) / 3) : ring(f, fireNow(f, i, j), 0.17, 3.2, 0.95), glow: a < 0 ? 0.5 * smooth((a + 4) / 4) : 0.95 * Math.exp(-a / 6), happy: a > 0 && a < 12 ? 1 : 0, mouth: a > -3 && a < 0 ? "o" : a >= 0 ? "grin" : "smile", brow: a > -4 && a < 0 ? 1.5 : 0.3, look: [a < -3 ? 0.4 * fl(i) : 0, a < -3 ? 0.6 : 0], roll: 0.02 * fl(i * 3 + j) })); } return out; }
  if (id === 10 || id === 11) { for (const [i, x, y, s, z] of (id === 11 ? [[1, 0.05, 2.2, 0.23, -2.2], [2, 0.4, 2.19, 0.27, -2]] : [[0, -0.62, 1.96, 0.36, -2], [1, -0.17, 2.1, 0.38, -2.2], [2, 0.29, 2.02, 0.38, -2], [3, 0.65, 2.3, 0.34, -2.3], [4, 0.2, 2.42, 0.3, -2.4]]) as number[][]) { const c = (f - 300 + i * 3) % 11, a = c / 11; out.push(D0("w" + i, at0("few", x, y + 0.02 * fl(i)), s, { z, look: [i === 1 && f > 318 ? 0 : x < 0 ? -0.6 : 0.6, 0.8], glow: 0.8 * Math.exp(-c / 4), sq: 0.08 * Math.exp(-c / 3) * Math.cos(c), brow: 0.6, happy: a < 0.4 && i !== 1 ? 1 : 0, lid: 0, mouth: "smile", roll: 0.03 * fl(i * 2) })); } return out; }
  return out;
};
// ================================================================ THE LIGHT: gold or coloured SQUARES in arcs ================================================================
/** c: 0..6 = red .. violet, 7 = gold */
export type Lt = { key: string; p: V3; z: number; s: number; c: number; roll: number };
export const lightsAt = (f: number): Lt[] => {
  const id = shotAt(f).id, out: Lt[] = [], put = (key: string, p: V3, s: number, c: number, roll: number, z = 0.2) => { if (s > 0.012) out.push({ key, p, z, s, c, roll }); };
  if (id === 8) { const B = BEAT;
    if (f < B.out) { const v = f < B.goldIn ? crv(f, [[228, -1.12, 2.02, 0.3], [233, -0.86, 1.66, 0.3], [B.goldIn, -0.48, 1.1, 0.25]]) : f < B.bounce ? [T(f, [[B.goldIn, -0.5], [B.bounce, 0.46]]), T(f, [[B.goldIn, 1.1], [B.bounce, 1.0]]), 0.22] : [0.46 - 0.94 * smooth((f - B.bounce) / (B.out - B.bounce)), 1.0 - 0.06 * smooth((f - B.bounce) / (B.out - B.bounce)), 0.22]; put("g", at0("drop", v[0], v[1]), v[2] * (1 + ring(f, B.bounce, 0.35, 3, 0.9)), 7, 0.12 * Math.sin(f * 0.45)); }
    else for (let c = 0; c < 7; c++) { const u = (f - B.out - 0.5 * c) / 15; if (u < 0) continue; const an = -2.62 + (c - 3) * 0.2, r = 0.52 + 1.25 * u; put("o" + c, at0("drop", 0.02 + Math.cos(an) * r * 1.0, 1.32 + Math.sin(an) * r * 0.85 + 0.3 * u * (1 - u)), 0.1 + 0.15 * smooth(u * 1.6), c, 0.25 * Math.sin(f * 0.3 + c)); }
    return out; }
  if (id === 9) { for (let j = 0; j < 4; j++) for (let i = -1; i <= 1; i++) { const t0 = fireNow(f, i, j), a = f - t0, x = i * RW.p, y = RW.y0 + j * RW.q; if (a < 0 && a > -5) { const u = (a + 5) / 5; put(`g${i}${j}`, at0("rows", x - 0.24 - 0.1 * (1 - u), y + 0.22 + 0.3 * (1 - u)), 0.13, 7, 0.3 * (1 - u)); } else if (a >= 0 && a < 11) for (let c = 0; c < 7; c++) { const u = a / 11, an = Math.PI * (0.94 - 0.147 * c), r = 1 - (1 - u) ** 2; put(`c${i}${j}${c}`, at0("rows", x + Math.cos(an) * (0.3 + 0.12 * r), y + Math.sin(an) * (0.27 + 0.1 * r) - 0.06 * u), 0.105 * Math.sin(Math.PI * Math.min(1, 0.25 + u * 0.75)) ** 0.7, c, 0.3 * u, 0.25); } } return out; }
  if (id === 10) { // nearly everything flies past him to the others
    const path = (key: string, t0: number, n: number, X0: number[], X1: number[], side: number, c: number, s1 = 0.13) => { const u = (f - t0) / n; if (u <= 0 || u >= 1) return; const e = u * u * (0.4 + 0.6 * u), x = X0[0] + (X1[0] - X0[0]) * u + side * 0.24 * Math.sin(u * Math.PI), y = X0[1] + (X1[1] - X0[1]) * e; put(key, at0("few", x, y), (0.035 + s1 * smooth(u * 1.3)) * (u > 0.86 ? 1 - smooth((u - 0.86) / 0.14) * 0.85 : 1), c, 0.4 * Math.sin(f * 0.2 + c), u > 0.35 ? 0.16 : -1.5); };
    HITL.forEach((h, k) => { for (let q = 0; q < 6; q++) path(`l${k}${q}`, h - 17 + q * 1.5, 17, [-0.05 - 0.1 * (q % 3), 1.8], [-0.42 - 0.07 * (q % 4), 0.74 + 0.03 * (q % 2)], -1, (k * 3 + q) % 7); }); HITR.forEach((h, k) => { for (let q = 0; q < 6; q++) path(`r${k}${q}`, h - 17 + q * 1.5, 17, [0.12 + 0.1 * (q % 3), 1.8], [0.42 + 0.07 * (q % 4), 0.74 + 0.03 * (q % 2)], 1, (k * 5 + q * 2) % 7); });
    return out; }
  if (id === 11) { // a few land as a glow on brow and cheeks (never at an eye: they melt away outside the face)
    ([[0, -1], [1, 1], [2, -1], [4, 1], [5, -1], [6, 1]] as [number, number][]).forEach(([c, sd], i) => { const t0 = 344 + i * 1.6, u = (f - t0) / 9; if (u <= 0 || u >= 1) return; const lo = i % 3; put("y" + c, at0("few", sd * (0.5 - 0.23 * u * u + 0.04 * lo), 2.05 - (0.62 + 0.13 * lo) * u), 0.09 * (1 - smooth((u - 0.6) / 0.4)) + 0.02, c, 0.4 * u); }); return out; }
  return out;
};
/** the coloured glow on BEAN's cheeks and brow 0..1 */
export const specAt = (f: number): number => { const id = shotAt(f).id; return id === 11 ? smooth((f - 350) / 6) : id === 7 ? 0.8 * throughAt(f) : id === 1 ? 0.22 : id === 21 ? 0.22 * smooth((f - 622) / 6) : 0; };
/** THE CHASE: how far the ground has run away under him (m) */
export const RUN_V = 0.098, runX = (f: number) => { const id = shotAt(f).id; return id >= 14 && id <= 16 ? RUN_V * (f - 441) : 0; };
/** THE SIGN flips up like a scenery flat (0 = lying in the grass .. 1) */
export const signAt = (f: number): number => (shotAt(f).id === 18 ? T(f, [[533.5, 0], [BEAT.sign, 1.1], [539, 0.95], [541, 1]]) : 0);
/** he moves over, step by step (STEP) */
export const STEPS13 = [[397, -0.62], [BEAT.step2, -0.62], [BEAT.step2 + 5, -0.3], [BEAT.step3, -0.3], [BEAT.step3 + 5, -0.62], [BEAT.neu - 5, -0.62], [BEAT.neu, -0.34], [BEAT.dance[0], -0.34], [BEAT.dance[0] + 4, -0.56], [BEAT.dance[1], -0.56], [BEAT.dance[1] + 4, -0.36]];
export const stepX = (f: number): number => (f < 397 ? T(f, [[366, -0.49], [BEAT.step1 - 3, -0.49], [BEAT.step1 + 3, -0.24]]) : T(f, STEPS13));

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([4, 8, 9].includes(id) ? [] : ["bean"]);
/** the jump at the arch (THING): from where, onto the crest, straight through to the ground: [x, y] */
export const leap = (f: number): [number, number] => { const crest = 0.985, x = T(f, [[195, -0.74], [BEAT.jump6, -0.74], [BEAT.stand, 0.1]]), u = (f - BEAT.jump6) / (BEAT.stand - BEAT.jump6); if (f < BEAT.jump6) return [x, 0]; if (f < BEAT.stand) return [-0.74 + 0.84 * u, crest * u + 4 * 0.22 * u * (1 - u)]; if (f < BEAT.sink) return [0.1, crest]; const v = (f - BEAT.sink) / (BEAT.land7 - BEAT.sink); return [0.1, crest * Math.max(0, 1 - v * v)]; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  switch (id) { case 3: return at0("pair", -0.44, 0); case 5: return at0("mead", -0.86, 0); case 6: return at0("thing", -0.4, 0); case 7: { const [x, y] = leap(f); return at0("thing", x, y); } case 10: case 11: return at0("few", 0, 0); case 12: return at0("step", stepX(f), 0); case 13: return at0("step2", stepX(f), 0); case 14: return at0("run", -0.52, 0); case 15: return at0("run", -0.36, 0); case 16: return at0("run", -0.72, 0); case 17: return at0("nope", T(f, [[BEAT.skid0 - 3, -0.66], [BEAT.skid0, -0.62], [BEAT.skid1, -0.44]]), 0); case 18: return at0("nope", -0.415, 0); case 19: return at0("hide", -0.46, 0); case 20: return at0("hide2", -0.355, 0); default: return at0("sq", 0, 0); }
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** solid stand-ins that throw the long shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => { const c = chamAt(f); return c && shotAt(f).id !== 16 && shotAt(f).id !== 2 ? [{ p: at(c.p, 0, c.hop, -0.05), w: 0.42 * c.s, h: 0.5 * c.s }] : []; };

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.looks, 0, "eyesdart", 1), e1(BEAT.bow, 0, "BOWS", 1), e1(BEAT.hopA, 0.3, "hatjumps", 1), e1(BEAT.blushA, 0, "blush", 1), e1(BEAT.pan0, 0, "swing", 2), e1(BEAT.pan1, 0.2, "FRIEND", 2), e1(BEAT.eyeroll, 0, "eyeroll", 2), e1(BEAT.cross, 0, "looksacross", 3), e1(BEAT.change2 - 4, 0, "patternruns", 4),
  ...BEAT.pops.slice(1, 5).map((f, i) => e1(f, i === 3 ? 0.7 : 0.4, "archpop" + (i + 1), 5)), e1(156, 0, "pattern5", 5), e1(BEAT.crouch6, 0, "crouch", 6), e1(BEAT.jump6, 0.2, "JUMP", 7), e1(BEAT.stand, 0.5, "STANDS", 7), e1(BEAT.sink, 0, "SINKS", 7), e1(BEAT.land7, 1.1, "LANDS", 7), e1(BEAT.change3 - 3, 0, "pattern7", 7),
  e1(BEAT.goldIn, 0.4, "GOLDIN", 8), e1(BEAT.bounce, 0.8, "BOUNCE", 8), e1(BEAT.out, 0.9, "SEVENOUT", 8), ...BEAT.rows.map((f, i) => e1(f, 0.35, "rowfires" + (i + 1), 9)), ...HITR.map((f) => e1(f, 0, "catchR", 10)), ...HITL.map((f) => e1(f, 0, "catchL", 10)), e1(BEAT.hit, 0, "glow", 11), e1(BEAT.arch11, 0.6, "MYARCH", 11),
  e1(372, 0, "pattern12", 12), e1(BEAT.step1 + 3, 0.6, "NEWARCH1", 12), e1(BEAT.step2 + 3, 0.5, "NEWARCH2", 13), e1(BEAT.step3 + 3, 0.5, "NEWARCH3", 13), e1(BEAT.neu + 2, 0.9, "NEWARCH4", 13), e1(BEAT.dance[0] + 2, 0.5, "NEWARCH5", 13), e1(BEAT.dance[1] + 2, 0.5, "NEWARCH6", 13),
  e1(BEAT.run, 0, "RUN", 14), e1(BEAT.wind, 0, "chamflies", 16), e1(BEAT.away, 0, "AWAY", 16), e1(BEAT.endLands, 1.0, "ENDLANDS", 17), e1(BEAT.skid0, 0, "skid", 17), e1(BEAT.lift, 0, "liftsoff", 17), e1(BEAT.sign, 1.0, "NOPE", 18), e1(BEAT.peek, 0, "peeks", 19), e1(BEAT.duck1, 0.3, "ducks1", 19), e1(BEAT.tremble, 0, "trembles", 20), e1(BEAT.smile, 0, "SMILE", 20), e1(BEAT.duck2, 0.5, "DUCKS", 20), e1(BEAT.peek2, 0, "peeksagain", 20),
  ...BEAT.tiptoe.map((f, i) => e1(f, 0.12, "tip" + (i + 1), 21)), e1(BEAT.proud, 0.2, "PROUD", 21), e1(BEAT.turn, 0, "looksup", 21),
];
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; /** the coloured glow on cheeks and brow */ spec: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, spec: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** THE HOOK as he lives it (g < 0 = the last frames of the film) */
const near = (o: Pose, g: number) => {
  const h = g - BEAT.hopA; o.turn = T(g, [[-8, 0], [4, 0], [9, 0.16], [30, 0.16], [36, -0.1], [53, -0.05]]); o.pitch = T(g, [[-9, 0], [-4, -0.32], [16, -0.32], [22, -0.42], [53, -0.4]]); o.eyeK = T(g, [[-9, 0.2], [-4, 0.9], [2, 0.7], [16, 0.7], [23, 1.05], [32, 0.7]]); o.pupil = 1 - 0.18 * o.eyeK; o.look = [T(g, [[-9, 0], [5, 0], [10, 0.12], [30, 0]]), T(g, [[-9, 0.1], [-4, -0.85], [53, -0.9]])];
  o.mouth = g < 31 ? "o" : "grin"; o.mk = g < 22 ? 0.95 : g < 31 ? 1.2 : 0.9; o.brow = 11 + 3 * smooth((g - 20) / 3) * (1 - smooth((g - 30) / 4)); o.worry = 2; o.blush = 1.2 + 0.4 * stepOf(g, 34, 40); lids(o, Math.max(lidEnv(g, 12, 1, 0.6, 1.2), lidEnv(g, 41, 1, 0.6, 1.4)));
  if (h >= -2) { jmp(o, g, BEAT.hopA, 8, 0.022); o.hatY = 0.022 * Math.sin(clamp01(h / 10) * Math.PI); } o.sq += T(g, [[-6, 0.03], [0, 0.02], [14, 0], [19, -0.035], [22, -0.03], [24, 0], [53, 0]]) + 0.004 * Math.sin(g * 0.27); o.tilt = T(g, [[-6, 0], [0, 0.03], [12, 0.05], [22, 0.01], [36, -0.05], [53, -0.04]]); o.spec = 0.22; };
const runner = (o: Pose, f: number, n: number, k: number) => { const a = (f / n) * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); o.lR = [0.07 * c * k, 0.12 * Math.max(0, s) * k]; o.lL = [-0.07 * c * k, 0.12 * Math.max(0, -s) * k]; o.hop = 0.045 * Math.abs(c) * k; o.sq = -0.035 * Math.abs(s) * k + 0.015; o.lean = 0.1 * k; o.aR = [0.035 * s, 0.03 * Math.abs(s)]; o.aL = [-0.035 * s, 0.03 * Math.abs(s)]; o.tilt = 0.03 * s; o.hatY = 0.018 * Math.abs(c); };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin((f * 28 * 2 * Math.PI) / TOTAL); o.spec = specAt(f);
  if (id === 1) { near(o, f); return o; }
  if (id === 2) { near(o, 52); const u = stepOf(f, 53, 57); o.turn = -0.05 + 0.4 * u; o.look = [0.9 * u, -0.9 * (1 - u)]; o.pitch = -0.4 * (1 - u); o.mouth = "smile"; return o; }
  if (id === 3) { const c = stepOf(f, 102, 105); o.turn = 0.12 + 0.24 * c; o.pitch = -0.3 * (1 - c); o.look = [T(f, [[91, 0], [101, 0], [103, 0.85], [113, 0.85], [115, 0.6]]), T(f, [[91, -0.9], [101, -0.9], [103, 0.35], [111, 0.35], [114, -0.7]])]; o.mouth = f < 102 ? "grin" : "o"; o.mk = f < 102 ? 0.8 : 0.7 + 0.35 * c; o.eyeK = 0.35 + 0.65 * c; o.brow = 8 + 5 * c; o.pupil = 1 - 0.25 * c; o.bend = 0.05 * c; jmp(o, f, BEAT.cross, 7, 0.045 * 1); o.tilt = 0.05 * c + 0.02 * Math.sin((f - 91) * 0.25); lids(o, lidEnv(f, 99, 1, 0.6, 1.4)); return o; }
  if (id === 5) { const a = f - 157; o.turn = T(f, [[141, 0.35], [148, 0.1], [154, 0.45]]); o.look = [T(f, [[141, 0.4], [145, 0.7], [150, 0.4], [156, 0.8]]), T(f, [[141, 0], [145, 0], [150, -0.6], [156, -0.5]])]; o.mouth = "o"; o.mk = 0.9; o.eyeK = 0.9; o.brow = 13; o.pupil = 0.7; jmp(o, f, 157, 8, 0.08); o.hatY = 0.07 * Math.sin(clamp01(a / 10) * Math.PI); o.lean = -0.04 * stepOf(f, 141, 147); if (a > 0) { o.aR = [0.04 * Math.exp(-a / 5), 0.04 * Math.exp(-a / 5)]; o.aL = [...o.aR]; } return o; }
  if (id === 6) { // he measures it, wiggles, crouches
    const c = stepOf(f, BEAT.crouch6 - 6, BEAT.crouch6 + 2), wg = Math.sin((f - 176) * 0.9) * stepOf(f, 175, 179) * (1 - stepOf(f, 189, 192)); o.turn = 0.34; o.look = [0.75, T(f, [[169, -0.5], [175, 0.2], [195, 0.3]])]; o.mouth = f < 176 ? "smile" : "grin"; o.mk = 0.9; o.brow = 6 + 3 * stepOf(f, 169, 174); o.bR = 6 * stepOf(f, 174, 178); o.sq = -0.13 * c + 0.012 * wg; o.lean = 0.022 * wg - 0.015 * c; o.tilt = 0.04 * wg; o.aR = [0.02 * c, 0.0]; o.aL = [0.02 * c, 0.0]; lids(o, 0.3 * stepOf(f, 176, 180)); o.lR = [0, 0.012 * Math.max(0, wg)]; o.lL = [0, 0.012 * Math.max(0, -wg)]; return o; }
  if (id === 7) { const s = f >= BEAT.stand && f < BEAT.sink, fall = f >= BEAT.sink && f < BEAT.land7, l = f - BEAT.land7; o.turn = T(f, [[195, 0.35], [206, 0.1]]); if (f < BEAT.jump6) { o.sq = -0.15; o.mouth = "grin"; } else if (f < BEAT.stand) { o.sq = 0.07; o.lean = 0.06; o.mouth = "grin"; o.lR = [-0.03, 0.03]; o.lL = [0.02, 0.05]; o.aR = [0.04, 0.04]; o.aL = [0.04, 0.04]; o.look = [0.6, 0.4]; o.hatY = 0.02; } else if (s) { o.sq = ring(f, BEAT.stand, -0.06, 2, 1); o.mouth = "smile"; o.happy = 1; } else if (fall) { o.mouth = "o"; o.mk = 1.2; o.eyeK = 1.1; o.pupil = 0.6; o.brow = 15; o.look = [0, 0.8]; o.hatY = 0.1 * smooth((f - BEAT.sink) / 4); o.sq = 0.06; o.aR = [0.05, 0.05]; o.aL = [0.05, 0.05]; } else { o.sq = ring(f, BEAT.land7, -0.2, 4, 0.8); o.hatY = 0.1 * Math.max(0, 1 - l / 3); o.mouth = l < 3 ? "o" : "wobble"; o.mk = 0.9; o.eyeK = 0.7; o.pupil = 0.7; o.brow = 11; o.worry = 6; o.look = [T(f, [[217, 0], [220, 0], [222, -0.8], [225, 0.8]]), T(f, [[217, 0.8], [221, 0.85], [227, 0.6]])]; o.tilt = 0.06 * Math.sin(l * 0.5) * Math.exp(-l / 8); } return o; }
  if (id === 10) { const a = stepOf(f, 303, 306), q = Math.floor(clamp01((f - 303) / 32) * 4) % 2; o.look = f < 334 ? [T(f, [[300, 0], [305, 0.9], [312, 0.9], [315, -0.9], [321, -0.9], [324, 0.9], [330, 0.9], [333, 0]]), T(f, [[300, -0.6], [306, 0.2], [330, 0.2], [334, 0.1]])] : [0, T(f, [[334, 0.1], [340, 0.1], [343, -0.85]])]; o.turn = 0.34 * o.look[0]; o.mouth = f < 312 ? "smile" : f < 334 ? "o" : "wobble"; o.mk = 0.8; o.brow = 7 + 3 * a; o.worry = 6 * stepOf(f, 320, 334); o.eyeK = 0.5; o.lean = 0.035 * o.look[0]; o.tilt = 0.06 * o.look[0]; o.sq += -0.04 * stepOf(f, 332, 338) + 0.012 * Math.sin(f * 0.5); o.pupil = 0.9; lids(o, Math.max(lidEnv(f, 313.5, 1, 0.5, 1), lidEnv(f, 337, 1, 1.4, 1.6))); void q; return o; }
  if (id === 11) { const h = f - BEAT.arch11; o.pitch = -0.25 * stepOf(f, 356, 359); o.look = [0, T(f, [[347, -0.7], [353, -0.4], [357, -0.9]])]; o.eyeK = 0.5 + 0.5 * stepOf(f, 356, 359); o.brow = 9 + 4 * stepOf(f, 356, 359); o.mouth = f < 357 ? "o" : "grin"; o.mk = 0.9; o.blush = 1.3; if (h > -2) { jmp(o, f, BEAT.arch11 + 1, 7, 0.012); o.hatY = 0.012 * Math.sin(clamp01(h / 9) * Math.PI); } o.sq += 0.015 * stepOf(f, 347, 352); o.tilt = 0.03 * Math.sin((f - 347) * 0.3); lids(o, lidEnv(f, 351.5, 1, 0.6, 1.2)); return o; }
  if (id === 12) { const u = clamp01((f - BEAT.step1 + 3) / 6), up = Math.sin(u * Math.PI), a = f - BEAT.step1 - 3; o.turn = T(f, [[366, 0.3], [383, 0.3], [387, 0.05]]); o.look = [T(f, [[366, 0.5], [382, 0.5], [385, 0]]), T(f, [[366, 0.8], [380, 0.8], [384, -0.9]])]; o.pitch = -0.35 * stepOf(f, 382, 386); o.mouth = f < 383 ? "smile" : "o"; o.mk = 1; o.brow = 7 + 6 * stepOf(f, 382, 385); o.eyeK = 0.3 + 0.7 * stepOf(f, 382, 385); o.lL = [0.05 * up, 0.09 * Math.sin(clamp01(u * 1.7) * Math.PI)]; o.lR = [-0.03 * up, 0.06 * Math.sin(clamp01(u * 1.7 - 0.7) * Math.PI)]; o.lean = -0.045 * stepOf(f, 370, 376) * (1 - u) + 0.03 * up; o.sq += -0.035 * stepOf(f, 370, 376) * (1 - u) + ring(f, BEAT.step1 + 3, -0.05, 3, 0.9); if (a > 0) o.hatY = 0.05 * Math.sin(clamp01(a / 9) * Math.PI); return o; }
  if (id === 13) { const L = [BEAT.step2, BEAT.step3, BEAT.neu - 5, BEAT.dance[0], BEAT.dance[1]], n = [5, 5, 5, 4, 4]; let hop = 0; L.forEach((a, i) => { const u = (f - a) / n[i]; if (u > 0 && u < 1) hop = Math.sin(u * Math.PI); o.sq += ring(f, a + n[i], -0.07, 2.6, 0.95) - 0.05 * win(f, a - 3, a + 1, 2, 1); }); const d = stepOf(f, BEAT.neu, BEAT.neu + 3), v = stepX(f + 1) - stepX(f - 1); o.hop = 0.04 * hop * (1 + 0.5 * d); o.lean = 0.6 * v + 0.05 * d * Math.sin((f - 423) * 0.52); o.tilt = 0.09 * d * Math.sin((f - 423) * 0.52 + 0.5); o.turn = 0.15 * Math.sin((f - 397) * 0.2); o.look = [T(f, [[397, 0], [404, 0], [409, 0.3], [414, 0], [419, -0.3], [424, 0]]), T(f, [[397, -0.9], [401, 0.7], [406, -0.9], [411, 0.6], [415, -0.9], [418, 0.4], [423, -0.9]])]; o.mouth = f < BEAT.neu ? "o" : "grin"; o.mk = 0.95; o.brow = 10; o.eyeK = 0.7; o.happy = f > 427 && (f - 427) % 9 < 5 ? 1 : 0; o.aR = [0.04 * hop + 0.02 * d, 0.05 * hop + 0.03 * d * Math.abs(Math.sin((f - 423) * 0.52))]; o.aL = [...o.aR]; o.hatY = 0.008 * hop; o.lR = [-0.02 * hop, 0.03 * hop]; o.lL = [0.02 * hop, 0.05 * hop]; return o; }
  if (id === 14) { runner(o, f, 9, 1); o.turn = 0.42; o.look = [0.9, -0.15]; o.mouth = "grin"; o.mk = 1; o.brow = 7; o.eyeK = 0.4; return o; }
  if (id === 15) { runner(o, f, 9, 1); o.turn = 0.4; o.look = [0.9, 0]; o.mouth = "o"; o.mk = 0.8; o.brow = 9; o.eyeK = 0.7; o.worry = 4; o.lean = 0.13; return o; }
  if (id === 16) { runner(o, f, 8, 1.05); o.turn = 0.42; o.look = [0.9, f > 487 && f < 495 ? -0.7 : 0]; o.mouth = f < BEAT.away ? "wobble" : "o"; o.mk = 0.9; o.brow = 9; o.worry = 7; o.eyeK = 0.6; o.lean = 0.12; o.ear = 0; return o; }
  if (id === 17) { const u = clamp01((f - BEAT.skid0) / (BEAT.skid1 - BEAT.skid0)), l = stepOf(f, BEAT.lift, BEAT.lift + 5); if (f < BEAT.skid0) runner(o, f, 9, 1); else { o.lean = -0.13 * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.86) * (u < 1 ? 1 : 0) + ring(f, BEAT.skid1, 0.05, 4, 0.7); o.lR = [0.05 * (1 - u), 0.02 * (1 - u)]; o.lL = [0.07 * (1 - u), 0.03 * (1 - u)]; o.sq += -0.05 * (1 - u) + ring(f, BEAT.skid1, -0.05, 4, 0.8); } o.turn = 0.36; o.look = [0.85, T(f, [[508, 0.2], [519, 0.1], [523, 0], [529, -0.9]])]; o.mouth = f < 516 ? "o" : f < BEAT.lift ? "grin" : "o"; o.mk = 1; o.brow = 8 + 5 * l; o.eyeK = 0.5 + 0.5 * l; o.happy = f > 519 && f < 524 ? 1 : 0; o.pitch = -0.3 * l; return o; }
  if (id === 18) { const a = f - BEAT.sign; o.turn = 0.34; o.look = [0.8, T(f, [[534, 0.5], [538, 0.75], [546, 0.75], [548, 0]])]; o.mouth = a < 0 ? "o" : a < 9 ? "o" : "flat"; o.mk = 1; o.brow = 12 * (1 - 0.6 * stepOf(f, 545, 548)); o.eyeK = 1 - 0.8 * stepOf(f, 545, 548); o.pupil = 0.75; if (a >= 0) { jmp(o, f, BEAT.sign, 7, 0.06); o.hatY = 0.08 * Math.sin(clamp01(a / 9) * Math.PI); } o.sq += -0.05 * stepOf(f, 546, 550); lids(o, 0.45 * stepOf(f, 545, 548)); o.tilt = 0.05 * stepOf(f, 545, 549); return o; }
  if (id === 19) { const pk = f - 572, tp = Math.sin((f - 553) * 0.7) * (1 - stepOf(f, 564, 567)); o.turn = T(f, [[553, -0.3], [559, -0.3], [565, 0.2], [570, 0.2], [574, 0.42]]); o.look = [T(f, [[553, -0.8], [560, -0.8], [564, 0], [571, -0.2], [574, 0.9]]), T(f, [[553, 0.1], [574, 0.2]])]; o.mouth = pk < 1 ? "purse" : "o"; o.mk = 0.8; o.brow = 7 + 6 * stepOf(f, 572, 574); o.eyeK = 0.3 + 0.7 * stepOf(f, 572, 575); o.lR = [0, 0.05 * Math.max(0, tp)]; o.lL = [0, 0.05 * Math.max(0, -tp)]; o.hop = 0.012 * Math.abs(tp); o.lean = 0.03 * tp; o.shrug = 0.03; if (pk > 0) { jmp(o, f, 573, 6, 0.045); } lids(o, lidEnv(f, 562, 1, 0.6, 1.2)); return o; }
  if (id === 20) { const s = stepOf(f, BEAT.smile - 2, BEAT.smile + 2), d = stepOf(f, BEAT.duck2, BEAT.duck2 + 2); o.turn = 0.34 - 0.12 * d; o.look = [T(f, [[581, 0.85], [602, 0.85], [604, 0], [607, 0], [610, 0.7]]), T(f, [[581, 0.1], [602, 0.1], [610, 0.15]])]; o.mouth = f < BEAT.smile - 1 ? (f < 590 ? "o" : "smile") : f < BEAT.duck2 + 1 ? "grin" : "purse"; o.mk = f < 595 ? 0.6 : f < 601 ? 1.5 : 0.9; o.brow = 8 + 3 * s - 2 * d; o.blush = 1 + 0.7 * s; o.bend = 0.07 * stepOf(f, 588, 594) * (1 - d) - 0.03 * d; o.tilt = 0.08 * s * (1 - d) - 0.03 * d; o.eyeK = 0.5 + 0.2 * s; o.happy = f > 596 && f < 600 ? 1 : 0; o.sq += 0.03 * s * (1 - d) + ring(f, BEAT.duck2 + 1, -0.05, 4, 0.8); o.worry = 6 * d; lids(o, lidEnv(f, 605, 1, 1, 1.5)); return o; }
  if (id === 21) { const g = f - TOTAL, k = smooth((f - BEAT.turn) / 5); if (f >= BEAT.turn) { near(o, g); o.look = [0, 0.5 + (o.look[1] - 0.5) * k]; o.pitch *= k; } else { o.turn = T(f, [[613, -0.2], [619, -0.24], [631, 0]]); o.look = [T(f, [[613, -0.5], [628, -0.4], [633, 0]]), 0.5]; o.mouth = f < 630 ? "frown" : "purse"; o.mk = 0.7; o.brow = 4; o.worry = 7; lids(o, T(f, [[613, 0.35], [628, 0.42], [630, 1], [631, 1], [633, 0]])); o.sq = T(f, [[613, -0.02], [617, 0.015], [622, -0.045], [631, -0.04], [633, -0.02]]); o.shrug = 0.03 * Math.sin(clamp01((f - 614) / 8) * Math.PI); o.tilt = -0.05 * (1 - smooth((f - 628) / 5)); o.eyeK = 0.2; } return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.182];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const RQ_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  burg: "#c0284e", burgDk: "#7e1440", petrol: "#0f7f8c", petrolDk: "#0a4a62", ochre: "#ffae2c", ochreDk: "#d0681c", plum: "#8a35a0", plumDk: "#541c70", shoe: "#33244c", shoeDk: "#1c1230",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};
/** the seven colours of every arch */
export const SEVEN = ["#f2304a", "#ff8628", "#ffd834", "#38c65a", "#22b4e6", "#3a58ea", "#a03ee0"];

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

/** a full figure with his feet at .728 (just above the rail) */
const FULL = (f: number, p: V3, w: number, yaw = 0, o: { sx?: number; ease?: CK["ease"]; cy?: number; fy?: number } = {}) => FR(f, p, w, o.fy ?? 0.722, 40, yaw, { hy: 0, cy: o.cy ?? 1.0, sx: o.sx, ease: o.ease });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, yaw1 = yaw): CK[] => [FR(a, o, w0, fy, 40, yaw, r), FR(b, o, w1, fy, 40, yaw1, { ...r, ease: "push" })];
/** level lens on BEAN's face: fy = where his face stands */
const FACE = (f: number, p: V3, w: number, fy: number, ease?: CK["ease"], yaw = 0, sx = 0) => FR(f, p, w, fy, 40, yaw, { hy: 1.3, ease, sx });
export const CAMS: Record<number, CK[]> = {
  1: [FACE(0, PL.sq, 1.2, 0.56), FACE(53, PL.sq, 1.17, 0.56, "push")],
  2: [FACE(53, PL.sq, 1.17, 0.56), FACE(BEAT.pan0, at(PL.sq, -0.015, 0, 0), 1.17, 0.56, "in"), FACE(BEAT.pan1, at(PL.sq, 1.74, 0, 0), 1.2, 0.56, "in"), FACE(91, at(PL.sq, 1.72, 0, 0), 1.13, 0.56, "lin")],
  3: Q2(91, 122, PL.pair, 1.72, 1.64, 0.425, 0, { hy: 1.3 }),
  4: Q2(122, 141, at(PL.pair, 0.46, 0, 0), 0.98, 0.92, 0.535, 0, { hy: 1.12 }),
  5: [FULL(141, PL.mead, 2.62, 0, { cy: 1.25 }), FULL(169, PL.mead, 2.74, 0, { cy: 1.25, ease: "lin" })],
  6: Q2(169, 195, PL.thing, 1.72, 1.64, 0.41, 0, { hy: 1.3 }),
  7: [FULL(195, at(PL.thing, 0.08, 0, 0), 2.44, 0, { cy: 1.1 }), FULL(229, at(PL.thing, 0.08, 0, 0), 2.32, 0, { cy: 1.1, ease: "push" })],
  8: Q2(229, 271, PL.drop, 1.86, 1.76, 0.44, 0, { hy: 1.42 }),
  9: Q2(271, 300, PL.rows, 1.94, 2.1, 0.44, 0, { hy: 1.72 }),
  10: Q2(300, 347, PL.few, 1.8, 1.72, 0.435, 0, { hy: 1.3 }),
  11: Q2(347, 366, PL.few, 1.2, 1.16, 0.51, 0, { hy: 1.3 }),
  12: Q2(366, 397, PL.step, 1.86, 1.78, 0.44, 0, { hy: 1.3 }),
  13: [FULL(397, PL.step2, 2.12, 0, { cy: 0.95 }), FULL(441, PL.step2, 2.02, 0, { cy: 0.95, ease: "push" })],
  14: [FULL(441, PL.run, 2.0, 0, { cy: 1.0 }), FULL(458, PL.run, 1.94, 0, { cy: 1.0, ease: "lin" })],
  15: Q2(458, 475, PL.run, 1.52, 1.48, 0.45, 0, { hy: 1.3 }),
  16: [FULL(475, PL.run, 2.44, 0, { cy: 1.1 }), FULL(505, PL.run, 2.5, 0, { cy: 1.1, ease: "lin" })],
  17: [FULL(505, PL.nope, 2.04, 0, { cy: 1.0 }), FULL(534, PL.nope, 1.98, 0, { cy: 1.0, ease: "lin" })],
  18: Q2(534, 553, PL.nope, 1.6, 1.54, 0.4, 0, { hy: 1.3 }),
  19: Q2(553, 581, PL.hide, 1.8, 1.72, 0.41, 0, { hy: 1.3 }),
  20: Q2(581, 613, PL.hide2, 1.5, 1.42, 0.45, 0, { hy: 1.3 }),
  21: [FACE(613, PL.sq, 1.3, 0.56), FACE(TOTAL, PL.sq, 1.2, 0.56, "push")],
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
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
