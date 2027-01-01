// "The 3000-year-old honey" (HoneyShort). Bean Stories short, timed to words.ts. TOTAL 624 frames (20.8 s); the mix is exactly MIX_SAMPLES = 998400 samples at 48 kHz.
//
// THE PICTURE IDEA: THE OLDEST BREAKFAST IN THE WORLD AND THE TWELVE HARDEST WORKERS. THE HONEY JAR = a dignified old gentleman: a broad low square clay jar with a flat lid as a hat and a wide flat white moustache, warm light inside; for 3,000 years he
//   has been waiting for somebody to bring bread. BEAN = an archaeologist who is above all hungry. THE GERMS = square teal and pink bodybuilders with tiny suitcases. THE BEE = a small boxy worker with enormous zeal; twelve of them made the honey on the toast.
//   RUNNING JOKE: in every pause the jar clears his throat and looks for a slice of toast. THE LOOP: the jar lowers his lids, the dust settles, BEAN leans in ... and the eyes are open again = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, jarAt, foodAt, germsAt, beesAt, toastAt, tilesAt, boardsAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/honey/cues.mjs [out.json]`.
// SAFETY + gates: projects/honey-short/HONEY_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 624;
export const MIX_SAMPLES = 998400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["3,000 YEAR", false]], 106], [[["OLD HONEY?!", true]], 108]];
export const HOOK_OUT = 95, HOOK_TOP = 0.108, HOOK_X = 0.5, HOOK_BACK = 617;
export const HOOK_PULSE = [WF.honey];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 624 frames = 52 beats of 12 frames (150 bpm); beat k starts at sample k * 19200 */
export const BEATS = 52, LOOP_N = 26, BPM = 150;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
/** every staged moment (frames) */
export const BEAT = {
  dustOff: 1, jerk: 4, ahem1: 15, look1: 20,
  count0: 29, count1: 57, days: [30, 37, 44, 51] as const, full: 58,
  eyes3: 67, bread: 75, plate: WF.eat, plate0: 79,
  poof: [WF.honey2, WF.never, WF.goes] as const, shine: WF.bad, never: 128, ahem4: 137,
  march: 145, water: WF.dry, flex: 174, droop: [WF.sweet, 194, 200] as const,
  pump: 212, shrink: WF.just, pop: WF.gives, closed: WF.up, leave: 250,
  dashIn: 260, salute: WF.bee, little: WF.little, empty: 313, tile2: 319,
  run: WF.her, stop: 341, retired: 345,
  drop0: 360, tip: WF.tip, life1: WF.spoon, wobble: 401,
  beam11: 418, sun11: 428, toast: WF.toast, work0: 462, work1: 488,
  rise: WF.twelve, board12: 499, hop12: WF.bees,
  caught: 529, said: WF.said, gulp: 544,
  fall0: 553, fall1: 578, askew: WF.sweet2 + 3,
  review: 598, sorry0: 596, sorry1: 610, lids: 613, lean: 615, open: 622, bubble: 596, bubbleOff: 618, endF: TOTAL,
} as const;

export type Look = "sand" | "amber" | "day" | "dawn";
export type Place = "pantry" | "door" | "eat" | "bad" | "desert" | "gym" | "day1" | "tank" | "run" | "spoon" | "toast" | "tiles" | "twelve" | "said" | "sweet" | "review";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 27, "sand", "pantry"),        // This HONEY is: the dust slides off, his eyes are open, BEAN jerks back; he clears his throat and looks for toast
  S(2, 27, 65, "sand", "door"),         // THREE THOUSAND years old...: the days fly past the door behind him, 0 -> 3,000 YEARS
  S(3, 65, 97, "sand", "eat"),          // and you could still EAT it!: BEAN's hungry face, BREAD?, the empty plate slides over
  S(4, 97, 145, "sand", "bad"),         // Because honey never goes BAD!: cheese, loaf, crate turn to dust; BEST BEFORE NEVER
  S(5, 145, 208, "amber", "desert"),    // It is so dry and so SWEET...: inside the honey; 0 WATER; BEAN looks in from above, the germs pose
  S(6, 208, 258, "amber", "gym"),       // that every germ just gives UP!: GYM CLOSED
  S(7, 258, 285, "day", "day1"),        // But one BEE: DAY 1
  S(8, 285, 325, "day", "tank"),        // makes so little of it...
  S(9, 325, 359, "day", "run"),         // her whole LIFE...: RETIRED
  S(10, 359, 414, "dawn", "spoon"),     // fits on the TIP of a spoon!: 1 LIFE
  S(11, 414, 460, "dawn", "toast"),     // So the honey on your TOAST...
  S(12, 460, 493, "dawn", "tiles"),     // was the life's work of
  S(13, 493, 527, "dawn", "twelve"),    // TWELVE bees!
  S(14, 527, 551, "dawn", "said"),      // And you said...
  S(15, 551, 592, "dawn", "sweet"),     // it is too SWEET!
  S(16, 592, 611, "dawn", "review"),    // THE LAST LAUGH: REVIEWS, one star of five; BEAN slides the toast back
  S(17, 611, TOTAL, "sand", "pantry"),  // = frame 0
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
/** the height of the top edge of the shelf / table (m); it lies at .735 of the picture */
export const TY = 0.583, EY = 0.735;
const PN: Place[] = ["pantry", "door", "eat", "bad", "desert", "gym", "day1", "tank", "run", "spoon", "toast", "tiles", "twelve", "said", "sweet", "review"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 400, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const T = k1;
/** the film's own clock over the loop: the last frames lead into the first */
export const loopG = (f: number) => (f >= 611 ? f - TOTAL : f);
const sn = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
/** the width (m) every set is laid out for */
export const SETW: Record<Place, number> = { pantry: 1.3, door: 1.3, eat: 1.2, bad: 1.5, desert: 2.0, gym: 1.6, day1: 1.5, tank: 1.6, run: 1.6, spoon: 1.3, toast: 1.3, tiles: 1.5, twelve: 1.9, said: 1.12, sweet: 1.8, review: 1.5 };
/** a part of the frame [x 0..1, y 0..1 from the top] at depth z -> the place's own metres + the width of the frame there */
export const layAt = (p: Place, z: number, xf: number, yf: number): { x: number; y: number; w: number; h: number } => { const H = SETW[p] / 0.5625, d = H / (2 * Math.tan(Math.PI / 9)), hz = (H * (d - z)) / d; return { x: (xf - 0.5) * hz * 0.5625, y: TY + 0.235 * H + (0.5 - yf) * hz, w: hz * 0.5625, h: hz }; };
/** a part of the frame -> WORLD at depth z (always exactly there in the picture) */
export const PT = (p: Place, xf: number, yf: number, z = 0): V3 => { const L = layAt(p, z, xf, yf); return at(PL[p], L.x, L.y, z); };
/** a width in parts of the frame -> metres */
export const WD = (p: Place, wf: number) => wf * SETW[p];

// ================================================================ THE JAR ================================================================
/** p = the middle of his foot, s = his width (m; .74 as high); lids 0..1; mo = the moustache lifted (-1..1); dust = the layer on lid and shoulders 0..1, ds = how far it has slid off; glow = the light inside; hat = the lid lifted */
export type Jar = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lL: number; lR: number; brow: number; mo: number; mouth: "smile" | "grin" | "o" | "flat" | "wobble"; dust: number; ds: number; glow: number; hat: number; blush: number };
const ahem = (f: number, q: number) => win(f, q, q + 7, 2, 4) * Math.cos((f - q) * 1.9);
/** how full of years he is 0..1 (the door shot) */
export const yearK = (f: number) => smooth((f - BEAT.count0) / (BEAT.count1 - BEAT.count0));
/** the running number: true at every moment */
export const yearsAt = (f: number) => Math.round(3000 * yearK(f));
/** days and nights outside the door, as a phase (1 = one soft pass of the sun) */
export const dayAt = (f: number) => T(f, [[27, 0.12], [34, 0.5], [57, 4.05], [60, 4.3], [65, 4.36]]);
export const jarAt = (f: number): Jar | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, J = (xf: number, wf: number, o: Partial<Jar> = {}): Jar => ({ p: PT(pl, xf, EY, 0.08), s: WD(pl, wf), sq: 0.006 * sn(f, 0.21), roll: 0, look: [0, 0], lL: 0.22, lR: 0.22, brow: 0, mo: 0, mouth: "smile", dust: 0, ds: 0, glow: 0.5, hat: 0, blush: 0.5, ...o });
  const bl = (o: Jar, ...q: number[]) => { for (const k of q) { const e = lidEnv(f, k, 1, 1, 1); o.lL = Math.max(o.lL, e); o.lR = Math.max(o.lR, e); } };
  if (id === 1 || id === 17) { const g = loopG(f), I = B.open - TOTAL, a = ahem(g, B.ahem1), o = J(0.772, 0.415); // asleep again, one eye, both eyes ... and the dust starts to slide
    const shut = T(g, [[-13, 0.3], [B.lids - TOTAL, 0.5], [B.lids - TOTAL + 4, 1], [I - 1, 1], [I, 0.1], [0, 0.0], [9, 0.12], [26, 0.24]]); o.lL = shut; o.lR = T(g, [[I - 1, shut], [I, shut]]); if (g > 9 && g < 14) { const e = lidEnv(g, 11, 1, 1, 1); o.lL = Math.max(o.lL, e); o.lR = Math.max(o.lR, e); }
    o.look = [T(g, [[-13, -0.8], [0, -0.85], [B.ahem1 + 4, -0.85], [B.look1 + 2, 0.95], [27, 0.95]]), T(g, [[-13, 0.1], [0, 0], [B.look1 - 1, 0], [B.look1 + 2, 0.55]])]; o.brow = T(g, [[-10, 0], [I, 0], [0, 1.5], [10, 0.8], [B.look1, 1.3]]); o.mo = 0.9 * a + T(g, [[0, 0], [B.look1, 0], [B.look1 + 4, 0.6]]); o.sq += -0.05 * a + ring(g, I, 0.035, 4, 0.8); o.roll = 0.012 * a + 0.03 * stepOf(g, B.look1, B.look1 + 4);
    o.dust = T(g, [[-13, 0.3], [-4, 1], [B.dustOff, 1], [12, 1]]); o.ds = g < B.dustOff ? 0 : Math.pow((g - B.dustOff) / 11, 1.6); if (g > 13) o.dust = 0; o.glow = 0.5 + 0.5 * stepOf(g, I, 6); o.mouth = g < 0 ? "smile" : g < 8 ? "o" : "smile"; o.hat = 0.05 * win(g, 0, 9, 2, 5); o.blush = 0.6; return o; }
  if (id === 2) { const k = yearK(f), day = dayAt(f), o = J(0.5, 0.57); const look = Math.sin(day * Math.PI); // at every sunrise he looks for bread; nobody; and the dust settles on him
    o.look = [f < 58 ? 0.9 * look : T(f, [[58, 0], [60, 0], [62, -0.1]]), f < 58 ? 0.25 : 0.05]; o.brow = f < 58 ? 1.1 * Math.abs(look) - 0.3 : T(f, [[58, 0], [61, 1.7]]); o.dust = 1.0 * k; const t = T(f, [[27, 0.1], [57, 0.62], [59, 0.9], [61, 0.02], [65, 0.1]]); o.lL = t; o.lR = t; o.mo = f < 58 ? 0.35 * Math.sin(day * Math.PI * 2) - 0.5 * k : T(f, [[58, -0.5], [61, 0.6]]); o.sq += -0.03 * k + ring(f, B.full, 0.06, 4, 0.8); o.mouth = f < 58 ? "flat" : "o"; o.glow = 0.3 + 0.4 * k; B.days.forEach((q) => (o.sq += ring(f, q + 3, -0.018, 3, 0.8))); return o; }
  if (id === 3) { const o = J(0.18, 0.3); const u = T(f, [[B.plate0 - 4, 0], [B.plate0 - 1, -0.35], [B.plate0 + 3, 1], [97, 0.5]]); // the plate goes over with a bump of his belly
    o.p = at(o.p, 0.012 * u, 0, 0); o.roll = -0.05 * u; o.look = [T(f, [[65, 0.8], [B.plate0, 0.9], [90, 0.9]]), T(f, [[65, -0.15], [75, -0.15], [B.plate0, 0.5], [88, 0.4], [91, -0.2]])]; o.brow = T(f, [[65, 0.4], [B.bread, 1.5]]); o.mo = T(f, [[65, 0.3], [B.plate, 0.4], [B.plate + 3, 1]]) + 0.1 * sn(f, 0.8); o.mouth = f > B.plate ? "grin" : "smile"; o.sq += ring(f, B.plate0 + 2, -0.05, 4, 0.8) + 0.5 * hopS(f, 89, 6, 0.03)[1]; o.p = at(o.p, 0, hopS(f, 89, 6, 0.03)[0], 0); o.glow = 1; o.lL = 0.08; o.lR = 0.08; o.blush = 1; bl(o, 73, 95); return o; }
  if (id === 4) { const o = J(0.5, 0.5), s = stepOf(f, B.shine, B.shine + 4), a = ahem(f, B.ahem4); const P = B.poof; // he watches every one of them go; he stays
    o.look = [T(f, [[97, 0], [101, -0.9], [P[0] + 3, -0.9], [P[1] - 1, 0], [P[1] + 3, 0], [P[2] - 1, 0.9], [P[2] + 4, 0.9], [B.shine, 0], [B.ahem4 + 3, 0], [B.ahem4 + 6, 0.9]]), T(f, [[97, 0], [101, -0.9], [P[2] + 4, -0.9], [B.shine, 0], [B.ahem4 + 3, 0], [B.ahem4 + 6, 0.4]])]; o.brow = 1 + 0.6 * s; o.mo = 0.2 + 0.7 * s + a; o.mouth = f < B.shine ? "flat" : "grin"; o.glow = 0.5 + 0.5 * s; o.lL = f < B.shine ? 0.1 : 0.3; o.lR = o.lL; P.forEach((q) => (o.sq += ring(f, q + 1, -0.03, 2.5, 0.9))); o.sq += ring(f, B.shine, 0.07, 5, 0.7) - 0.04 * a; o.hat = 0.06 * win(f, B.shine - 1, B.shine + 8, 2, 5); o.blush = 0.5 + 0.6 * s; bl(o, 104, 124, 134); return o; }
  return null;
};
/** THE PLATE that he pushes over: p = the middle of its foot, s = its width */
export const plateAt = (f: number): { p: V3; s: number } | null => { const id = shotAt(f).id, B = BEAT; if (id === 3) return { p: PT("eat", T(f, [[B.plate0 + 1, 0.468], [B.plate, 0.41], [B.plate + 2, 0.418]]), EY + 0.006, 0.34), s: WD("eat", 0.15) }; return null; };

// ================================================================ OTHER OLD FOOD ================================================================
/** k = the kind; gone: 0 fresh .. 1 a flat drift of dust; yawn; p = the middle of its foot, s = its width */
export type Food = { id: number; k: "cheese" | "loaf" | "crate"; p: V3; s: number; sq: number; roll: number; lid: number; gone: number; look: [number, number]; mouth: "smile" | "o" | "yawn" | "flat" };
export const SHELF_Y = 0.405;
export const foodAt = (f: number): Food[] => { if (shotAt(f).id !== 4) return []; return (["cheese", "loaf", "crate"] as const).map((k, i) => { const q = BEAT.poof[i], y = win(f, q - 8, q + 1, 4, 1), g = stepOf(f, q - 0.5, q + 3); return { id: i, k, p: PT("bad", [0.2, 0.5, 0.8][i], SHELF_Y, -0.12), s: WD("bad", 0.27), sq: 0.1 * y - 0.06 * win(f, q - 2, q + 1, 1.5, 1) + 0.01 * sn(f, 0.3, i), roll: 0.02 * sn(f, 0.25, i * 2), lid: Math.max(0.25, 0.95 * win(f, q - 7, q + 9, 4, 1)), gone: g, look: [[0.5, 0, -0.5][i], 0.8], mouth: y > 0.3 ? "yawn" : "smile" }; }); };

// ================================================================ THE GERMS ================================================================
/** p = the middle of the feet, s = the width of the body (m); mus = the muscles 1 .. 0; dir = which way he faces; case = where his little suitcase stands (units beside him; 0 = none) */
export type Germ = { id: number; v: number; p: V3; s: number; sq: number; roll: number; mus: number; look: [number, number]; lid: number; brow: number; mouth: "smug" | "grin" | "flat" | "wobble" | "o" | "frown"; dir: number; kase: number; kh: number; sad: number };
export const germsAt = (f: number): Germ[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, out: Germ[] = [], G = (i: number, p: V3, s: number, o: Partial<Germ>): Germ => ({ id: i, v: i, p, s, sq: 0, roll: 0, mus: 1, look: [0, 0], lid: 0.2, brow: 0, mouth: "smug", dir: 1, kase: 0, kh: 0, sad: 0, ...o });
  if (id === 5) [2, 1, 0].forEach((i) => { const dx = T(f, [[140 + 3 * (2 - i), -0.62], [160 + 2 * (2 - i), 0]]), run = dx < -0.01 ? 1 : 0, st = Math.abs(sn(f, 0.55, i)), q = B.droop[2 - i], d = stepOf(f, q, q + 9), pose = f > B.flex - 3 ? 1 : 0, beat = Math.floor((f - B.flex) / 7) % 2 ? 1 : -1;
    const o = G(i, PT(pl, [0.172, 0.5, 0.828][i] + dx, EY - 0.004 - 0.02 * run * st, 0.1), WD(pl, 0.215), { roll: run ? 0.06 * sn(f, 0.55, i) : 0.05 * beat * pose * (1 - d), sq: run ? 0.05 * (st - 0.5) : pose * (1 - d) * 0.05 * Math.abs(sn(f, 0.45, 0)) - 0.13 * d, mus: 0.5 - 0.2 * d, kase: -0.56, kh: 0.1 * run * Math.abs(sn(f, 0.55, i + 1.2)), sad: 0.5 * d });
    o.look = f < B.water ? [0.8, 0] : f < B.flex ? [[0.75, 0.3, 0][i], -0.9] : d > 0.3 ? [0.1, 0.8] : [0, 0]; o.mouth = f < B.water ? "smug" : f < B.flex ? "o" : d > 0.4 ? "wobble" : "grin"; o.brow = f < B.flex && f > B.water ? 1.3 : d > 0.4 ? -0.2 : 0.3; o.lid = Math.max(0.2, 0.5 * d, lidEnv(f, 170 + i * 2, 1, 1, 1)); o.sq += ring(f, B.water, -0.07, 3, 0.9); out.push(o); });
  if (id === 6) { const d = T(f, [[208, 0.42], [B.pump, 0.42], [B.pump + 6, 0.16], [B.shrink, 0.12], [B.pop, 1]]), lv = stepOf(f, B.leave, B.leave + 5), go = T(f, [[B.leave, 0], [258, 0.16]]), st = Math.abs(sn(f, 0.8)) * lv, tr = win(f, B.pump + 4, B.shrink + 4, 4, 3); // one last time he pumps himself up ... pfff ... suitcase
    const big = G(0, PT(pl, 0.5 - go * 0.9, EY - 0.004 - 0.016 * st, 0.12), WD(pl, 0.48), { mus: 1 - d, kase: f < B.leave ? 0.8 : -0.78, kh: 0.05 * st, dir: lv > 0.5 ? -1 : 1, sad: stepOf(f, B.pop - 3, B.pop + 3), roll: 0.018 * tr * sn(f, 2.4) + (lv > 0 ? 0.04 * sn(f, 0.8) : 0) });
    big.sq = 0.07 * win(f, B.pump, B.pop, 6, 3) + ring(f, B.pop, -0.16, 5, 0.6) - 0.05 * stepOf(f, B.pop, B.pop + 5); big.mouth = f < B.pump ? "wobble" : f < B.pop - 2 ? "flat" : f < B.leave ? "o" : "frown"; big.brow = f < B.pop ? -0.9 * tr : 0.9; big.lid = f < B.pop ? 0.25 : 0.34; big.look = [T(f, [[208, 0], [B.pop, 0], [B.pop + 3, 0.1], [B.closed - 2, 0.4], [B.closed + 2, 0.5], [B.leave + 2, -0.6]]), T(f, [[208, 0.1], [B.pop + 2, 0.7], [B.closed - 3, 0.1], [B.closed + 1, -0.9], [B.leave + 2, 0.5]])]; big.lid = Math.max(big.lid, lidEnv(f, 242, 1, 1, 1));
    for (const i of [1, 2]) { const q = i === 1 ? 219 : 228, e = stepOf(f, q, q + 5), g2 = T(f, [[q + 7, 0], [q + 26, 1]]), s2 = Math.abs(sn(f, 0.7, i)) * (g2 > 0 && g2 < 1 ? 1 : 0); out.push(G(i, PT(pl, (i === 1 ? 0.125 : 0.875) + (i === 1 ? -0.34 : 0.34) * g2, 0.548 - 0.01 * s2, -0.56), WD(pl, 0.145), { mus: 0.55 * (1 - e), sad: e, sq: ring(f, q + 1, -0.1, 4, 0.7), mouth: e > 0.5 ? "frown" : "wobble", look: [i === 1 ? -0.7 : 0.7, 0.5 * e], dir: i === 1 ? -1 : 1, kase: i === 1 ? 0.72 : -0.72, kh: 0.05 * s2, lid: 0.35, roll: 0.04 * sn(f, 0.7, i) * (g2 > 0 ? 1 : 0), brow: -0.3 })); } out.push(big); }
  return out;
};

// ================================================================ THE BEES ================================================================
/** p = the middle of the body, s = the width (m; side view 1 x .62, front view 1 x .86); wing = the beat of the wings 0..1; cap = lifted; old = grey brows; prop: worn at the party */
export type Bee = { id: string; v: number; p: V3; s: number; view: "side" | "front"; dir: number; sq: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: "smile" | "grin" | "o" | "flat" | "wobble" | "smug" | "frown" | "tight"; wing: number; cap: number; old: number; shine: number };
/** the twelve: [x, foot y, width] in parts of the frame, the front row last */
/** the three rows come up; on the very first frame of the shot the front row is already on its way, its faces in view */
const riseK = (f: number, row: number) => T(f, [[BEAT.rise - 2, [0.11, 0.3, 0.42][row]], [BEAT.rise + 3 + row * 2.5, -0.018], [BEAT.rise + 6 + row * 2.5, 0]]);
export const TRIB: [number, number, number][] = [[0.115, 0.43, 0.158], [0.3075, 0.43, 0.158], [0.5, 0.43, 0.158], [0.6925, 0.43, 0.158], [0.885, 0.43, 0.158], [0.15, 0.563, 0.19], [0.3833, 0.563, 0.19], [0.6167, 0.563, 0.19], [0.85, 0.563, 0.19], [0.19, 0.733, 0.27], [0.5, 0.733, 0.27], [0.81, 0.733, 0.27]];
/** the order in which the smiles drop (the middle one of the front row last) */
export const FALL = [2, 6, 0, 9, 4, 7, 1, 11, 5, 3, 8, 10].reduce((a, b, k) => { a[b] = BEAT.fall0 + ((BEAT.fall1 - BEAT.fall0) * k) / 11; return a; }, [] as number[]);
export const beesAt = (f: number): Bee[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, out: Bee[] = [], E = (n: string, p: V3, s: number, o: Partial<Bee>): Bee => ({ id: n, v: 0, p, s, view: "side", dir: 1, sq: 0, roll: 0, look: [0, 0], lid: 0.04, brow: 0.6, mouth: "grin", wing: 0.5 + 0.5 * sn(f, 2.1), cap: 0, old: 0, shine: 0, ...o });
  if (id === 7) { const u = T(f, [[255, -0.75], [263, 0.05], [266, 0]]), j = hopS(f, B.salute, 9, 0.06, 3), z = sn(f, 2.6) * 0.004 * (f > 265 ? 1 : 0); out.push(E("main", PT(pl, 0.5 + u + z, 0.535 - 0.008 * sn(f, 0.5), 0.1), WD(pl, 0.66), { roll: 0.12 * win(f, 256, 267, 1, 4) + 0.03 * sn(f, 0.6), sq: 0.6 * j[1] + ring(f, 264, -0.05, 3, 0.9), cap: 0.06 * Math.max(0, j[0] / 0.06) + 0.03 * win(f, 263, 269, 2, 3), brow: 1.2 + 0.4 * sn(f, 0.7), shine: 1, lid: lidEnv(f, 270, 1, 1, 1) })); out[0].p[1] += Math.max(0, j[0]); return out; }
  if (id === 8) { const d = f - B.little, u = T(f, [[285, 0], [290, 0.02], [294, 0.02]]); out.push(E("main", PT(pl, 0.27 + u, 0.56 - 0.01 * sn(f, 0.4), 0.1), WD(pl, 0.36), { roll: 0.03 * sn(f, 0.4) - 0.07 * win(f, B.little - 5, B.little + 2, 3, 2), sq: ring(f, B.little + 3, 0.08, 4, 0.8), cap: 0.1 * win(f, B.little + 2, B.little + 9, 2, 4), look: [0.9, T(f, [[285, 0], [292, -0.6], [B.little - 1, -0.6], [B.little + 3, 0.7], [B.empty - 1, 0.7], [B.empty + 2, -0.95], [B.tile2, -0.95], [324, 0.5]])], mouth: d < 0 ? "smile" : f < B.empty ? "grin" : f < B.tile2 ? "o" : "grin", brow: f < B.empty ? 1 : 1.7, shine: 0.6, lid: lidEnv(f, 298, 1, 1, 1) })); return out; }
  if (id === 9) { const u = clamp01((f - 325) / 16), st = f >= B.stop, h = hopS(f, B.retired, 8, 0.05, 2); const o = E("main", PT(pl, T(f, [[325, 0.43], [B.stop - 2, 0.55], [B.stop + 2, 0.5]]), 0.57 - 0.016 * Math.abs(sn(f, st ? 0.4 : 0.9)) - h[0] * 0.3, 0.1), WD(pl, 0.52), { roll: st ? 0.02 * sn(f, 0.4) : 0.11, sq: st ? ring(f, B.stop, -0.06, 4, 0.8) + 0.4 * h[1] : 0.03, old: stepOf(f, 331, 342), look: st ? [0, 0] : [0.9, 0], mouth: st ? "grin" : u > 0.5 ? "tight" : "grin", brow: st ? 1 : 0.2, lid: st ? 0.26 : 0.1 }); if (st) o.lid = Math.max(o.lid, lidEnv(f, 352, 1, 2, 1)); return [o]; }
  if (id === 10) { const t = T(f, [[372, 0], [B.tip + 5, 1]]), w = win(f, B.wobble - 1, 411, 2, 3); return [E("main", PT(pl, 0.748, 0.535 - 0.008 * sn(f, 0.3), 0.1), WD(pl, 0.305), { dir: -1, look: [-0.9, T(f, [[359, -0.9], [B.tip, 0.5], [386, 0.5], [389, 0], [B.wobble, 0], [B.wobble + 2, 0.4]])], sq: 0.06 * t * (1 - w) + ring(f, B.tip, -0.05, 3, 0.9), roll: -0.05 * t, mouth: f < B.tip ? "o" : w > 0.3 ? "wobble" : "grin", brow: w > 0.3 ? 1.8 : f < B.tip ? 1.5 : 1.0, lid: Math.max(f > 384 && f < B.wobble ? 0.3 : 0.04, lidEnv(f, 392, 1, 2, 1)), shine: 0.7, cap: 0.08 * win(f, B.tip, B.tip + 8, 2, 4) })]; }
  if (id === 13 || id === 15) { TRIB.forEach(([x, y, w], i) => { const row = i < 5 ? 2 : i < 9 ? 1 : 0, lead = id === 15 && i === 10 ? T(f, [[B.fall1 - 1, 0], [B.fall1 + 5, 1]]) : 0; const s = WD(pl, w) * (1 + 0.1 * lead), z = [0.12, -0.12, -0.36][row], k = id === 13 ? riseK(f, row) : 0, j = id === 13 ? hopS(f, B.hop12 + ((i * 5) % 6), 7, 0.045, 2) : [0, 0], p = PT(pl, x, y + k, 0), L = farP(pl, p, z); // (each row stands a little further back, drawn bigger, so the faces never slide over each other)
      const q = FALL[i], dn = id === 15 ? stepOf(f, q, q + 3) : 0, o = E("t" + i, at(L[0], 0, 0.43 * s * L[1] + Math.max(0, j[0]), 0), s * L[1], { view: "front", v: i, sq: 0.01 * sn(f, 0.25, i) + 0.6 * j[1] + (id === 15 ? ring(f, q, -0.07, 3, 0.9) : 0), roll: 0.02 * sn(f, 0.25, i * 1.7) * (1 - dn), wing: 0.5 + 0.5 * sn(f, 0.5, i), cap: 0.1 * Math.max(0, j[0]) / 0.045, brow: 1.1 - 1.5 * dn, shine: 0.4 * (1 - dn), mouth: dn > 0.5 ? (i % 3 === 0 ? "frown" : "flat") : "grin", lid: Math.max(0.3 * dn, lidEnv(f, (id === 13 ? 514 : 556) + ((i * 7) % 11), 1, 1, 1)), look: [0, id === 15 ? 0.05 : 0] }); if (o.id === "t10" && dn > 0.5) { o.mouth = "flat"; o.lid = Math.max(o.lid, 0.42); } out.push(o); }); return out; }
  if (id === 16) { const u = T(f, [[592, 0.3], [B.review, 0], [B.review + 2, 0.01], [B.review + 4, 0]]), d = T(f, [[592, 1], [B.review + 2, 1], [B.review + 6, 1]]); void d; const l = T(f, [[592, 0.3], [600, 0.4]]); // she pushes the board over with her belly; not a word
    for (const [i, x, y] of [[0, 0.56, 0.27], [1, 0.9, 0.275]] as [number, number, number][]) out.push(E("s" + i, PT(pl, x, y - 0.006 * sn(f, 0.35, i * 2), -0.1), WD(pl, 0.155), { view: "front", v: i + 3, mouth: "flat", brow: -0.5, lid: Math.max(0.34, lidEnv(f, 604 + 2 * i, 1, 1, 1)), look: [-0.85, 0.25] }));
    out.push(E("main", PT(pl, 0.75 + u * 1.0, 0.475 - 0.006 * sn(f, 0.35), -0.02), WD(pl, 0.3), { view: "front", v: 1, roll: -0.05 * win(f, 592, B.review, 2, 3), sq: ring(f, B.review, -0.05, 3, 0.9), mouth: "flat", brow: -0.6, lid: Math.max(l, lidEnv(f, 606, 1, 1, 1)), look: [-0.9, 0.1] })); return out; }
  return out;
};
/** a point of the subject plane pushed to depth z along the ray of the set's own lens: [where, how much bigger things are there] */
export const farP = (p: Place, P: V3, z: number): [V3, number] => { const H = SETW[p] / 0.5625, d = H / (2 * Math.tan(Math.PI / 9)), r = (d - z) / d, cy = TY + 0.235 * H; return [[PL[p][0] + (P[0] - PL[p][0]) * r, cy + (P[1] - cy) * r, z], r]; };
/** the steps of the tribune (foot line of each row, rising with the row): [y, half width, z, row] in parts of the frame */
export const stepsAt = (f: number): { y: number; z: number; row: number }[] => { const id = shotAt(f).id; if (id !== 13 && id !== 15) return []; return [2, 1].map((row) => ({ row, y: [0, 0.563, 0.43][row] + (id === 13 ? riseK(f, row) : 0), z: [0, -0.16, -0.4][row] })); };

// ================================================================ THE HONEY ================================================================
/** one small flat golden square: p = its middle, s = its width */
export type Tile = { p: V3; s: number; sq: number; roll: number; shine: number };
export const TANK = { x: 0.685, w: 0.53, y0: 0.722, y1: 0.205 };
export const tilesAt = (f: number): Tile[] => {
  const id = shotAt(f).id, B = BEAT;
  if (id === 8) { const one = (q: number, x: number): Tile | null => { const u = (f - (q - 7)) / 9; if (u < 0) return null; const e = clamp01(u), b = f > q + 2 ? 0.035 * Math.abs(Math.sin((f - q - 2) * 0.62)) * Math.exp(-(f - q - 2) / 4) : 0, s = WD("tank", 0.062); return { p: at(PT("tank", x, 0.16 + (TANK.y0 - 0.16) * e * e - b, 0.02), 0, s / 2, 0), s, sq: ring(f, q + 2, -0.2, 3, 0.9), roll: (1 - e) * 0.5, shine: 1 }; }; return [one(B.little, 0.64), one(B.tile2, 0.575)].filter((q): q is Tile => !!q); }
  if (id === 10) { const u = T(f, [[B.drop0, 0], [B.tip, 1]]), s = WD("spoon", 0.078), w = win(f, B.wobble, 411, 3, 4); return [{ p: at(PT("spoon", 0.5 + 0.2 * (1 - u), 0.24 + (SPOON_Y - 0.24) * u, 0.3), 0, s / 2, 0), s, sq: ring(f, B.tip, -0.22, 3, 0.9), roll: 0.35 * (1 - u) * Math.sin(u * 8) + 0.13 * w * sn(f, 1.5), shine: 1 }]; }
  return [];
};
export const SPOON_Y = 0.6;
/** THE TOAST: lying on its plate (kind lie) or standing up as the photo wall of its twelve squares (kind up); n = how many squares are lit, hop */
export type Toast = { kind: "lie" | "up"; p: V3; s: number; sq: number; roll: number; n: number; shine: number; plate: boolean; sun: number; glow: number };
export const toastAt = (f: number): Toast | null => {
  const id = shotAt(f).id, B = BEAT;
  if (id === 11) { const j = hopS(f, B.toast, 9, 0.06, 3); return { kind: "lie", p: at(PT("toast", 0.686, EY + 0.008, 0.36), 0, Math.max(0, j[0]), 0), s: WD("toast", 0.375), sq: 0.5 * j[1], roll: 0, n: 0, shine: 0.25 + 0.75 * stepOf(f, B.sun11, B.sun11 + 5), plate: true, sun: clamp01((f - B.sun11 + 2) / 9), glow: 0.8 * win(f, B.sun11 + 2, 441, 4, 5) + win(f, B.toast, 460, 3, 30) }; }
  if (id === 12) return { kind: "up", p: PT("tiles", 0.5, EY + 0.004, 0.2), s: WD("tiles", 0.66), sq: f < B.work0 ? 0.03 : 0, roll: 0.008 * sn(f, 0.3), n: clamp01((f - B.work0) / (B.work1 - B.work0)) * 12, shine: 0, plate: false, sun: 0, glow: 0 };
  if (id === 14) return { kind: "lie", p: PT("said", 0.77, EY + 0.002, 0.14), s: WD("said", 0.37), sq: 0, roll: 0, n: 0, shine: 0.2, plate: true, sun: 0, glow: 0 };
  if (id === 16) { const x = T(f, [[B.sorry0, -0.25], [B.sorry1, 0.235]]); return { kind: "lie", p: PT("review", x, EY + 0.014, 0.36), s: WD("review", 0.3), sq: 0, roll: 0, n: 0, shine: 0.1, plate: true, sun: 0, glow: 0 }; }
  return null;
};

// ================================================================ THE BOARDS ================================================================
export type Board = { id: string; text: string; text2?: string; p: V3; w: number; h: number; size: number; roll: number; s: number; fl: number; style: "clay" | "gold" | "teal" | "rasp" | "sky" | "plum"; stars?: number; k2?: number };
/** a board at a place of the frame: xf, yf = its middle, wf = its width, hf = its height (parts of the frame's WIDTH); size in the same parts */
const BD = (id: string, pl: Place, text: string, xf: number, yf: number, wf: number, hf: number, size: number, style: Board["style"], o: Partial<Board> = {}, z = -0.05): Board => ({ id, text, p: PT(pl, xf, yf, z), w: WD(pl, wf) / 2, h: WD(pl, hf) / 2, size: WD(pl, size), style, roll: 0, s: 1, fl: 1, ...o });
/** how far a board that slides in from the right still has to go (parts of the frame) */
const slide = (f: number, f0: number, from = 0.9, d = 6) => T(f, [[f0 - d, from], [f0, -0.018], [f0 + 2, 0.01], [f0 + 4, 0]]);
const fmt = (n: number) => (n >= 1000 ? `${Math.floor(n / 1000)},${String(n % 1000).padStart(3, "0")}` : String(n));
export const boardsAt = (f: number): Board[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, out: Board[] = [];
  if (id === 2) out.push(BD("years", pl, fmt(yearsAt(f)) + " YEARS", 0.5, 0.315, 0.74, 0.17, 0.118, "plum", { roll: 0.008 * sn(f, 0.9) * (f < 58 ? 1 : 0) + ring(f, B.full, 0.035, 4, 0.8), s: 1 + 0.08 * win(f, B.full - 1, B.full + 7, 2, 5) }));
  if (id === 3 && f >= B.bread - 3) out.push(BD("bread", pl, "BREAD?", 0.235, 0.375, 0.32, 0.125, 0.079, "clay", { s: labelFrom(f, B.bread - 3, B.bread + 3, 200), roll: -0.03 + ring(f, B.bread, 0.05, 4, 0.8) }));
  if (id === 4 && f >= B.never - 6) out.push(BD("never", pl, "BEST BEFORE", 0.5 + slide(f, B.never), 0.3, 0.66, 0.27, 0.09, "teal", { text2: "NEVER", k2: 1.42, roll: ring(f, B.never, 0.04, 5, 0.7) - 0.02 }, 0.25));
  if (id === 5 && f >= B.water - 7) out.push(BD("water", pl, "0", 0.735 + slide(f, B.water), 0.3, 0.4, 0.33, 0.19, "sky", { text2: "WATER", k2: 0.55, roll: ring(f, B.water, 0.05, 5, 0.7) + 0.02 }));
  if (id === 6) { const u = clamp01((f - B.closed + 3) / 6), cl = u >= 0.5; out.push(BD(cl ? "closed" : "open", pl, "GYM", 0.5, 0.272, 0.66, 0.36, 0.15, cl ? "rasp" : "teal", { text2: cl ? "CLOSED" : "OPEN", fl: Math.max(0.05, Math.abs(Math.cos(u * Math.PI))), roll: ring(f, B.closed + 2, 0.05, 5, 0.7) - 0.02 + 0.008 * sn(f, 0.25) * (u > 0 ? 0 : 1), s: 1 + 0.06 * win(f, B.closed, B.closed + 9, 2, 6) })); } // the sign turns over
  if (id === 7) out.push(BD("day1", pl, "DAY 1", 0.712 + slide(f, 266), 0.19, 0.46, 0.18, 0.13, "gold", { roll: 0.03 + ring(f, 266, 0.05, 4, 0.8) + 0.03 * win(f, B.salute, B.salute + 8, 2, 5) }));
  if (id === 9 && f >= B.retired - 5) out.push(BD("retired", pl, "RETIRED", 0.5 + slide(f, B.retired, 0.9, 5), 0.285, 0.7, 0.2, 0.135, "rasp", { roll: ring(f, B.retired, 0.045, 4, 0.8) - 0.02 }));
  if (id === 10 && f >= B.life1 - 6) out.push(BD("life1", pl, "1 LIFE", 0.747 + slide(f, B.life1, 0.6), 0.315, 0.35, 0.15, 0.104, "plum", { roll: ring(f, B.life1, 0.05, 4, 0.8) + 0.02 }));
  if (id === 13 && f >= B.board12 - 6) out.push(BD("lives", pl, "12 LIVES", 0.5 + slide(f, B.board12), 0.225, 0.62, 0.19, 0.13, "plum", { roll: ring(f, B.board12, 0.04, 5, 0.7), s: 1 + 0.07 * win(f, B.hop12 - 1, B.hop12 + 8, 3, 5) }, -0.5));
  if (id === 15) { const a = T(f, [[B.askew, 0], [B.askew + 4, 0.17], [B.askew + 7, 0.11], [B.askew + 10, 0.135]]); out.push(BD("lives", pl, "12 LIVES", 0.5, 0.222 + 0.1 * a, 0.62, 0.19, 0.13, "plum", { roll: -a }, -0.5)); }
  if (id === 14 && f >= B.said - 6) out.push(BD("said", pl, "TOO", 0.752 + slide(f, B.said, 0.6), 0.315, 0.345, 0.24, 0.095, "gold", { text2: "SWEET!", roll: ring(f, B.said, 0.05, 4, 0.8) + 0.03 }));
  if (id === 16) { const u = T(f, [[592, 0.3], [B.review, 0], [B.review + 2, 0.01], [B.review + 4, 0]]); out.push(BD("review", pl, "REVIEWS", 0.738 + u, 0.647, 0.45, 0.265, 0.088, "plum", { stars: 1, roll: ring(f, B.review, 0.03, 3, 0.9) }, 0.1)); }
  return out;
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
/** where BEAN's head is in the picture: [x, y of the middle of the head (parts of the frame), his size, depth] */
const SPOT: Partial<Record<number, [number, number, number, number]>> = { 1: [0.243, 0.478, 1.0, 0], 17: [0.243, 0.478, 1.0, 0], 3: [0.752, 0.53, 0.9, 0], 5: [0.28, 0.325, 1.58, -1.0], 10: [0.29, 0.375, 1.14, -0.15], 11: [0.322, 0.515, 1.07, 0], 12: [0.5, 0.29, 1.0, 0], 14: [0.298, 0.482, 0.92, 0], 16: [0.235, 0.515, 1.12, 0] };
export const inShot = (id: number): Who[] => (SPOT[id] ? ["bean"] : []);
/** shots over a table: the arms hang close */
export const deskOf = (_id: number) => true;
export const growOf = (_w: Who, f: number) => { const id = shotAt(f).id, q = SPOT[id]; return (q ? q[2] : 1) * (id === 3 ? 1 + 0.03 * stepOf(f, 78, 90) : 1); };
/** where he stands at frame f */
export const placeOf = (_w: Who, f: number): V3 | undefined => { const s = shotAt(f), q = SPOT[s.id]; if (!q) return undefined; const g = growOf("bean", f), B = BEAT; let [x, y] = q;
  if (s.id === 5) y += T(f, [[145, 0.13], [156, -0.006], [160, 0]]); if (s.id === 17 || s.id === 1) { const h = loopG(f); x += T(h, [[-13, -0.03], [B.lean - TOTAL, -0.03], [B.open - TOTAL - 1, 0.012], [0, 0.006], [3, 0.01], [B.jerk + 3, -0.006], [14, -0.004]]); }
  const [P] = farP(s.place, PT(s.place, x, y), q[3]); return [P[0], P[1] - HEAD_Y * g, q[3]]; };
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(0, 0, "JAREYESOPEN", 1), e1(BEAT.dustOff, 0, "dustslides", 1), e1(BEAT.jerk, 0.5, "JERKBACK", 1), e1(BEAT.ahem1, 0, "AHEM", 1), e1(BEAT.look1, 0, "looksfortoast", 1),
  e1(BEAT.count0, 0, "COUNTSTART", 2), ...BEAT.days.map((f) => e1(f, 0, "daypasses", 2)), e1(BEAT.full, 1.0, "3000YEARS", 2), e1(BEAT.bread, 0.3, "BREADQ", 3), e1(BEAT.plate0, 0, "plateslides", 3), e1(BEAT.plate, 0.6, "PLATE", 3),
  ...BEAT.poof.map((f) => e1(f, 0.45, "FOODDUST", 4)), e1(BEAT.shine, 1.0, "SHINE", 4), e1(BEAT.never, 0.7, "BESTBEFORENEVER", 4), e1(BEAT.ahem4, 0, "AHEM", 4),
  e1(BEAT.march, 0, "GERMSMARCH", 5), e1(BEAT.water, 1.2, "0WATER", 5), ...[BEAT.flex, 181].map((f) => e1(f, 0.25, "flexpose", 5)), ...BEAT.droop.map((f) => e1(f, 0.25, "germdroops", 5)), e1(BEAT.pump, 0, "PUMPUP", 6), e1(BEAT.pop, 0.7, "DEFLATE", 6), e1(BEAT.closed - 3, 0, "signturns", 6), e1(BEAT.closed, 1.3, "GYMCLOSED", 6), e1(BEAT.leave, 0, "germsleave", 6),
  e1(BEAT.dashIn, 0, "BEEDASHESIN", 7), e1(266, 0.4, "DAY1", 7), e1(BEAT.salute, 0.4, "beejumps", 7), e1(BEAT.little + 2, 0.5, "TINYTILE", 8), e1(BEAT.empty, 0, "looksupatfull", 8), e1(BEAT.tile2 + 2, 0.3, "tinytile", 8),
  e1(BEAT.run, 0, "LIFERUN", 9), e1(BEAT.stop, 0.4, "STOP", 9), e1(BEAT.retired, 1.1, "RETIRED", 9), e1(BEAT.tip, 1.0, "TIP", 10), e1(BEAT.life1, 0.8, "1LIFE", 10), e1(BEAT.wobble, 0, "wobbles", 10),
  e1(BEAT.toast, 0.8, "TOAST", 11), ...Array.from({ length: 12 }, (_, i) => e1(Math.round(BEAT.work0 + ((BEAT.work1 - BEAT.work0) * i) / 12 + 1), 0.12, "tile", 12)), e1(BEAT.rise, 1.3, "TWELVERISE", 13), e1(BEAT.board12, 0.8, "12LIVES", 13), e1(BEAT.hop12, 0.5, "beeshop", 13),
  e1(BEAT.caught, 0, "CAUGHT", 14), e1(BEAT.said, 0.8, "TOOSWEET", 14), e1(BEAT.gulp, 0, "GULP", 14), ...FALL.map((f) => e1(Math.round(f), 0.15, "smiledrops", 15)), e1(BEAT.askew, 0.3, "BOARDASKEW", 15),
  e1(BEAT.review, 0.5, "REVIEWS", 16), e1(BEAT.sorry0, 0, "TOASTSLIDESBACK", 16), e1(BEAT.lids, 0, "LIDSCLOSE", 17), e1(BEAT.open, 0.3, "EYESOPEN", 17),
];
/** the soft brightening of the picture 0..1 */
export const flashAt = (f: number): number => { const q = BEAT.shine; return f >= q - 1 && f < q + 12 ? 0.3 * (f < q + 1 ? smooth((f - q + 1) / 2) : 1 - smooth((f - q - 1) / 11)) : 0; };
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; /** the coloured glow on cheeks and brow */ spec: number; /** the long flat beard 0..1 */ beard: number; /** sunglasses on, pushed up (head radii), the tan with its two clean squares */ shade: number; shY: number; tan: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, spec: 0, beard: 0, shade: 0, shY: 0, tan: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = Math.max(o.lidL, k); o.lidR = Math.max(o.lidR, k); };
const blinks = (o: Pose, f: number, ...q: number[]) => q.forEach((p) => lids(o, lidEnv(f, p, 1, 1, 1)));
/** the huge astonished face of frame 0 */
const amazed = (o: Pose) => { o.mouth = "o"; o.mk = 1.15; o.eyeK = 1.3; o.pupil = 0.6; o.brow = 15; o.blush = 1.1; };
const beam = (o: Pose) => { o.mouth = "grin"; o.mk = 1.5; o.brow = 9; o.eyeK = 0.75; o.blush = 1.5; };
const act = (w: Who, f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, g = loopG(f), B = BEAT; void w; o.sq = 0.005 * Math.sin((f * 26 * 2 * Math.PI) / TOTAL); o.fl = f * 0.9;
  if (id === 1 || id === 17) { // closer, closer ... and the jar looks back
    const op = B.open - TOTAL; if (g < op) { o.mouth = "purse"; o.mk = 0.9; o.eyeK = 0.45; o.brow = 5; o.bR = 5; o.look = [0.9, 0.15]; o.turn = 0.32; o.tilt = 0.1 * stepOf(g, B.lean - TOTAL, op); o.pitch = 0.05; blinks(o, f, B.lean); return o; }
    amazed(o); const k = stepOf(g, op, 0), j = hopS(g, B.jerk, 8, 0.045, 3); o.turn = T(g, [[op, 0.32], [0, 0.26], [B.jerk + 2, 0.34], [B.look1, 0.3], [25, 0.2]]); o.look = [T(g, [[op, 0.9], [18, 0.9], [22, 0.55], [26, 0.55]]), T(g, [[op, 0.1], [18, 0.15], [22, 0.95], [26, 0.95]])]; o.hop = Math.max(0, j[0]) + 0.012 * k; o.sq += 0.5 * j[1] + 0.03 * k; o.lean = T(g, [[op, 0], [B.jerk, 0.01], [B.jerk + 4, -0.045], [14, -0.025], [26, -0.02]]); o.hatY = 0.028 * k * (g < B.jerk ? 1 : 0) + 0.045 * Math.sin(clamp01((g - B.jerk) / 10) * Math.PI); o.hatR = -0.05 * k * (g < B.jerk ? 1 : 0) - 0.1 * Math.sin(clamp01((g - B.jerk) / 10) * Math.PI); o.tilt = -0.06 * k; o.shrug = 0.03 * k;
    if (g > 15) { const c = stepOf(g, 15, 20); o.eyeK = 1.3 - 0.6 * c; o.pupil = 0.6 + 0.35 * c; o.brow = 15 - 7 * c; o.mouth = g > 20 ? "crook" : "o"; } blinks(o, f, 17); return o; }
  if (id === 3) { // hungry to the tips of his hat
    const u = stepOf(f, B.plate0, B.plate + 1), j = hopS(f, B.plate + 1, 8, 0.02, 2); beam(o); o.mouth = u < 0.5 ? "half" : "grin"; o.mk = 1.2 + 0.4 * u; o.wet = T(f, [[65, 0.2], [B.eyes3 + 8, 0.7], [B.plate, 1]]); o.eyeK = 0.7 + 0.5 * u; o.pupil = 1.1; o.brow = 8 + 5 * u; o.turn = -0.3 + 0.12 * u; o.look = [T(f, [[65, -0.9], [B.plate0, -0.9], [B.plate, -0.2]]), T(f, [[65, 0], [B.plate0 - 2, 0.2], [B.plate, 0.95]])]; o.pitch = 0.1 * u; o.hop = Math.max(0, j[0]); o.sq += 0.5 * j[1] + 0.02 * sn(f, 0.9) * u; o.tilt = 0.05 * sn(f, 0.3) + 0.04; o.hatY = 0.05 * Math.sin(clamp01((f - B.plate - 1) / 10) * Math.PI); blinks(o, f, 69, 82); return o; }
  if (id === 5) { // he looks down into the jar from above
    const d = stepOf(f, B.water - 1, B.water + 3); o.mouth = f < B.water ? "smile" : f < B.flex ? "o" : f < B.droop[0] ? "crook" : "grin"; o.mk = 1.0; o.eyeK = 0.7 + 0.4 * d * (1 - stepOf(f, B.flex, B.flex + 4)); o.brow = 8 + 4 * d; o.look = [T(f, [[145, -0.3], [157, 0.3], [B.water, 0.9], [B.flex - 2, 0.9], [B.flex + 2, 0.2], [185, 0.35], [B.droop[0] + 2, 0.6], [200, -0.2]]), T(f, [[145, 0.9], [B.water - 1, 0.9], [B.water + 2, 0.0], [B.flex - 2, 0.0], [B.flex + 2, 0.95]])]; o.turn = T(f, [[145, 0.05], [B.water, 0.28], [B.flex, 0.25], [B.flex + 6, 0.05]]); o.pitch = 0.1; o.tilt = 0.05 * sn(f, 0.16); o.sq += ring(f, B.water, 0.03, 4, 0.8); o.hatY = 0.04 * win(f, B.water, B.water + 9, 2, 6); blinks(o, f, 154, 178, 199); o.blush = 1.2; return o; }
  if (id === 10) { // cross-eyed at one tiny square; he must not breathe
    const u = T(f, [[359, 0], [B.tip, 1]]), wb = win(f, B.wobble - 5, 411, 4, 2); o.mouth = f < B.tip ? "o" : wb > 0.4 ? "wobble" : f < 384 ? "o" : "crook"; o.mk = 0.9; o.eyeK = 0.9 + 0.2 * u; o.pupil = 0.85; o.brow = 11 + 3 * wb; o.look = [T(f, [[359, 0.5], [B.tip, 0.72], [B.life1 - 2, 0.72], [B.life1 + 2, 0.95], [B.wobble - 3, 0.95], [B.wobble, 0.72]]), T(f, [[359, -0.6], [B.tip, 0.95], [B.life1 - 2, 0.95], [B.life1 + 2, -0.2], [B.wobble - 3, -0.2], [B.wobble, 0.95]])]; o.turn = 0.16 + 0.08 * u; o.pitch = 0.1 * u; o.tilt = 0.06 * u + 0.012 * wb * sn(f, 2.2); o.cheek = 0.55 * wb; o.sq += ring(f, B.tip, 0.03, 3, 0.9); blinks(o, f, 366, 385); return o; }
  if (id === 11) { beam(o); const u = stepOf(f, B.toast - 8, B.toast), j = hopS(f, B.toast + 1, 9, 0.01, 3); o.turn = 0.28; o.look = [0.85, T(f, [[414, 0.1], [B.beam11, 0.7], [B.sun11 - 4, 0.7], [B.sun11, 0.95]])]; o.wet = 0.6 + 0.4 * u; o.eyeK = 0.7 + 0.4 * u; o.brow = 8 + 5 * u; o.hop = Math.max(0, j[0]); o.sq += 0.5 * j[1] - 0.035 * win(f, 434, B.toast + 1, 5, 2); o.tilt = 0.04 * sn(f, 0.3); o.hatY = 0.07 * Math.sin(clamp01((f - B.toast - 1) / 11) * Math.PI); o.happy = f > 452 ? 1 : 0; if (f < 430) { o.mouth = "half"; o.mk = 1.1; } o.shrug = 0.03 * win(f, B.toast, 460, 3, 20); blinks(o, f, 422, 436); return o; }
  if (id === 12) { const u = clamp01((f - B.work0) / (B.work1 - B.work0)), n = Math.floor(u * 12), c = n % 4; o.mouth = u < 0.3 ? "smile" : u < 0.7 ? "o" : "wobble"; o.mk = 1; o.eyeK = 0.5 + 0.7 * u; o.pupil = 1 - 0.3 * u; o.brow = 7 + 7 * u; o.look = [[-0.75, -0.25, 0.25, 0.75][c] * (1 - 0.3 * u), 0.95]; o.pitch = 0.1; o.turn = 0.12 * [-1, -0.3, 0.3, 1][c]; o.tilt = 0.03 * sn(f, 0.25); o.blush = 1.2; o.worry = 8 * u; o.hatR = 0.03 * u; o.hatY = 0.02 * u; blinks(o, f, 474); return o; }
  if (id === 14) { // caught: nobody breathes
    const s = stepOf(f, B.said - 2, B.said + 2), q = win(f, B.gulp - 2, B.gulp + 5, 2, 3); amazed(o); o.mouth = f < B.said ? "o" : "wobble"; o.mk = 1; o.eyeK = 1.1 - 0.25 * s; o.pupil = 0.62; o.brow = 14; o.worry = 8 * s; o.turn = T(f, [[527, 0.2], [B.said - 3, 0.05], [B.said, 0.25], [B.gulp, 0.1], [550, -0.1]]); o.look = [T(f, [[527, 0], [531, 0], [B.said - 2, 0.2], [B.said + 1, 0.9], [B.gulp - 2, 0.9], [B.gulp, 0], [549, -0.1]]), T(f, [[527, 0], [B.said - 2, 0], [B.said + 1, -0.35], [B.gulp - 2, -0.35], [B.gulp, 0]])]; o.shrug = 0.05 * s + 0.02 * q; o.neck = -0.035 * s - 0.02 * q; o.sq += ring(f, B.caught, 0.05, 3, 0.9) - 0.035 * s; o.hatY = 0.06 * Math.sin(clamp01((f - B.caught) / 7) * Math.PI); o.hatR = 0.07 * s; o.blush = 1 + 0.6 * s; o.tilt = 0.04 * s; blinks(o, f, 533, 548); return o; }
  if (id === 16) { // very slowly: the toast, please
    const u = T(f, [[B.sorry0, 0], [B.sorry1, 1]]); o.mouth = "crook"; o.mk = 0.7; if (f < 598) o.mouth = "wobble"; o.eyeK = 0.55; o.pupil = 0.85; o.brow = 9; o.worry = 10; o.turn = 0.22; o.look = [T(f, [[592, 0.9], [599, 0.9], [602, 0.3], [606, 0.3], [609, 0.95]]), T(f, [[592, 0.3], [599, 0.5], [602, 0.95], [606, 0.95], [609, 0]])]; o.shrug = 0.05; o.neck = -0.02; o.lean = 0.03 * u; o.hatR = 0.06; o.blush = 1.7; o.tilt = 0.05 + 0.04 * u; o.aR = [0.02 * u, 0]; blinks(o, f, 605); return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? act(who, f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.806];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 1, 4);

// ---------------- palette ----------------
export const HB_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", shoe: "#2b2350", shoeDk: "#17112f",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m); fy = the screen height (0 top .. 1) of the point hy (m above the base); yaw (deg) = the lens swings round the subject;
 *  cy = the lens height above the base (default: level); sx = the subject's place across the picture (- .5 .. .5) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"]; sx?: number } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy), sx = (o.sx ?? 0) * w;
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d - Math.cos(a) * sx, p[1] + cy, p[2] + Math.cos(a) * d + Math.sin(a) * sx];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
/** a shot over the counter: the whole width of the set times k; the top edge of the counter (TY) at EY of the height; x = the middle of the picture (m) */
const TAB = (f: number, p: Place, k = 1, x = 0, ease?: CK["ease"]): CK => { const w = SETW[p] * k; return FR(f, at(PL[p], x, 0, 0), w, EY - ((HEAD_Y - TY) * 0.5625) / w, 40, 0, { hy: HEAD_Y, ease }); };
export const CAMS: Record<number, CK[]> = {
  1: [TAB(0, "pantry", 1), TAB(27, "pantry", 0.985, 0, "push")],
  2: [TAB(27, "door", 1.04), TAB(BEAT.full, "door", 1, 0, "push"), TAB(65, "door", 0.985, 0, "push")],
  3: [TAB(65, "eat", 1.03), TAB(97, "eat", 0.99, 0, "push")],
  4: [TAB(97, "bad", 1.02), TAB(145, "bad", 0.97, 0, "push")],
  5: [TAB(145, "desert", 1.03), TAB(208, "desert", 0.98, 0, "push")],
  6: [TAB(208, "gym", 0.96), TAB(BEAT.pop, "gym", 0.95, 0, "push"), TAB(258, "gym", 1, 0, "push")],
  7: [TAB(258, "day1", 1.02), TAB(285, "day1", 0.98, 0, "push")],
  8: [TAB(285, "tank", 1.01), TAB(325, "tank", 0.97, 0, "push")],
  9: [TAB(325, "run", 1), TAB(359, "run", 0.98, 0, "push")],
  10: [TAB(359, "spoon", 1.06), TAB(BEAT.tip, "spoon", 1, 0, "push"), TAB(414, "spoon", 0.97, 0, "push")],
  11: [TAB(414, "toast", 0.92), TAB(460, "toast", 0.885, 0, "push")],
  12: [TAB(460, "tiles", 1.02), TAB(493, "tiles", 0.98, 0, "push")],
  13: [TAB(493, "twelve", 1.03), TAB(527, "twelve", 1, 0, "push")],
  14: [TAB(527, "said", 1.01), TAB(551, "said", 0.98, 0, "push")],
  15: [TAB(551, "sweet", 1.02), TAB(592, "sweet", 0.985, 0, "push")],
  16: [TAB(592, "review", 1.01), TAB(611, "review", 0.99, 0, "push")],
  17: [TAB(611, "pantry", 1.05), TAB(TOTAL, "pantry", 1, 0, "push")],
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
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25) * smooth((TOTAL - 1 - f) / 4); }   // (still again on the last frame) CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.5 });
