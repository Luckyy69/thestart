// "A tree is the new guy" (SharkShort). Bean Stories short, timed to words.ts. TOTAL 636 frames (21.2 s); the mix is exactly MIX_SAMPLES = 1017600 samples at 48 kHz.
//
// THE PICTURE IDEA: THE OLDEST REGULAR IN THE WORLD. A broad boxy slate-blue old gentleman of a SHARK (flat cap, half-closed eyes, a calm zigzag line for a mouth) swims through 450 million years at the same speed and in the SAME PLACE OF THE PICTURE
//   (sharkAt: ANCHOR), while whole ages come and go above the waterline: history on rewind, the bare planet (COMING SOON), the woods, the dinosaurs, BACK NEVER, five extinctions falling like curtains. BEAN is the museum guide and gets more excited by the minute.
//   He never looked UP. TWIST: then he stops for the first time ever and looks up: at a TREE, the new guy (badge NEW). LAST LAUGH: he pushes a board in front of it: TRY AGAIN IN 400 MILLION YEARS. BEAN's face = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, sharkAt, treesAt, dinosAt, boardsAt, curtainAt, runAt, EVENTS, poseAt (BEAN), CAMS. Picture and sound both read it: `node out/shark/cues.mjs [out.json]`.
// THE COAST: y = 0 is the waterline (.54 of the height), the shore ledge is at LEDGE; the dark strip under the caption is fixed to the lens (.735).
// SAFETY + gates: projects/shark-short/SHARK_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 636;
export const MIX_SAMPLES = 1017600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["OLDER THAN", false]], 96], [[["TREES?!", true]], 126]];
export const HOOK_OUT = 76, HOOK_TOP = 0.114, HOOK_X = 0.5, HOOK_BACK = 627;
export const HOOK_PULSE = [17, WF.trees];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 636 frames = 53 beats of 12 frames (150 bpm); beat k starts at sample k * 19200 */
export const BEATS = 53, LOOP_N = 27;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  sideEye: 9, browUp: WF.trees, years: WF.trees + 2, hatHop: 34,
  dive: 53, rewind0: 56, rewind1: 95,
  lookR: 100, lookL: 110, soon: WF.forest, soon2: 145, soon3: WF.planet, soon4: 159,
  tree1: 186, tree2: 191, woods1: WF.trees2, woods2: 200, woodsBrow: 208,
  rush: 221, dinos: WF.dinosaurs, dino3: 245, dance: [250, 256, 262, 268] as const,
  freeze: 274, flash: 284, dusk: 286,
  leave: 300, left: 321, gone: WF.gone, goneBrow: 335,
  search: [348, 356, 363] as const, passes: 350, found: 370,
  still: WF.still, notes: [383, 392, 401, 410] as const, still2: WF.swimming2,
  c: [420, 428, WF.five, 445, 453] as const, stamp: 463,
  drama: 480, up: WF.up,
  stop: WF.shark2, looksUp: 533,
  shy: 550, drop: 552,
  badge: WF.new, proud: WF.guy, push0: 580, push1: 595, gulp: 597,
  brow: 607, droop: 612, back: 624, bubble: 607, bubbleOff: 634, endF: TOTAL,
} as const;

export type Look = "gold" | "storm" | "petrol" | "peach";
export type Place = "aqua" | "rewind" | "bare" | "space" | "woods" | "dino" | "gone" | "search" | "under" | "five" | "up" | "now";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 53, "petrol", "aqua"),        // Sharks are OLDER than TREES!
  S(2, 53, 98, "gold", "rewind"),       // When sharks started swimming: history on rewind behind him
  S(3, 98, 138, "peach", "bare"),       // there was not one FOREST: bare rock, COMING SOON
  S(4, 138, 175, "storm", "space"),     // on the whole PLANET!
  S(5, 175, 219, "petrol", "woods"),    // Then came the TREES...
  S(6, 219, 270, "gold", "dino"),       // then came the DINOSAURS!
  S(7, 270, 299, "gold", "dino"),       // And then...: stillness, a warm flash far away
  S(8, 299, 346, "storm", "gone"),      // the dinosaurs were GONE!: BACK NEVER
  S(9, 346, 379, "peach", "search"),    // But the shark?
  S(10, 379, 415, "petrol", "under"),   // STILL swimming!
  S(11, 415, 480, "storm", "five"),     // He survived FIVE mass extinctions
  S(12, 480, 515, "gold", "up"),        // and he never even looked UP!
  S(13, 515, 543, "peach", "now"),      // So to a shark...: he stops
  S(14, 543, 564, "peach", "now"),      // a tree...
  S(15, 564, 603, "peach", "now"),      // is the NEW GUY!
  S(16, 603, 624, "peach", "now"),      // TRY AGAIN IN 400 MILLION YEARS
  S(17, 624, TOTAL, "petrol", "aqua"),  // = frame 0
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
/** the top of the shore ledge over the waterline (m) */
export const LEDGE = 0.06;
const PN: Place[] = ["aqua", "rewind", "bare", "space", "woods", "dino", "gone", "search", "under", "five", "up", "now"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 400, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
const T = k1;
/** the film's own clock over the loop: the last frames lead into the first */
export const loopG = (f: number) => (f >= 624 ? f - TOTAL : f);
const sn = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
const trem = (f: number, a: number) => a * (Math.sin(f * 2.3) + 0.5 * Math.sin(f * 3.7 + 1));

// ================================================================ HOW FAST THE WORLD GOES BY ================================================================
/** the shark's one speed: metres of land per frame */
export const SPEED = 0.004;
/** metres the scenery has run by (land); in the beach shots he stops for the first time ever */
export const runAt = (f: number): number => { const s = BEAT.stop + 4; return f < 515 ? SPEED * f : f < 624 ? 515 * SPEED + T(f, [[515, 0], [s, 0.42]]) : SPEED * f; };
/** how far the history boards of the rewind have run (0 .. 5 boards) */
export const rewindAt = (f: number): number => 5 * l1(f, [[BEAT.rewind0 - 4, 0], [BEAT.rewind0, 0.05], [BEAT.rewind1 - 7, 0.89], [BEAT.rewind1 - 3, 0.97], [BEAT.rewind1, 1]]);
/** the running counter: years ago */
/** the board follows what stands above the water: city 0, castle ~900, step pyramid ~4,600, ice ~20,000, rock layers ~120 million, bare planet 450 million years (between them it runs on a log scale) */
const AGES: [number, number][] = [[0, 1], [0.2, 900], [0.4, 4600], [0.6, 20000], [0.8, 120e6], [1, 450e6]];
export const yearsAt = (f: number): number => { const u = clamp01(rewindAt(f) / 5); if (u > 0.999) return 450e6; let i = 0; while (i < 4 && u >= AGES[i + 1][0]) i++; const [a, x] = AGES[i], [b, y] = AGES[i + 1]; return Math.round(Math.exp(Math.log(x) + ((u - a) / (b - a)) * (Math.log(y) - Math.log(x)))); };
/** the frame of the aquarium window that flies past the lens: scale */
export const diveAt = (f: number): number => (shotAt(f).id === 2 && f < 63 ? 0.86 + 0.02 * (f - 53) + 0.03 * (f - 53) ** 2 : 0);
/** the woods shoot up: [back, front] 0..1+ */
export const woodsAt = (f: number): [number, number] => { const g = (f0: number) => (f < f0 ? 0 : T(f, [[f0, 0.04], [f0 + 4, 1.14], [f0 + 7, 0.95], [f0 + 10, 1]])); return [g(BEAT.woods1), g(BEAT.woods2)]; };
/** the evening after the flash: 0 day .. 1 dusk */
export const duskAt = (f: number): number => { const id = shotAt(f).id; return id === 7 ? 0.9 * stepOf(f, BEAT.dusk, 297) : 0; };
/** the five curtains: height above their place (m), undefined = not there yet */
export const curtainAt = (f: number, i: number): number | undefined => { const c = BEAT.c[i]; return f < c - 5 ? undefined : T(f, [[c - 5, 3.0], [c, 0], [c + 2, 0.07], [c + 4, 0]]); };

// ================================================================ THE SHARK ================================================================
/** p = his middle; s = size (1.7 m long at 1); dir 1 = swims to the right; look: + = towards his snout, + = down; brow 0..1.4 = his one eyebrow; lid 0..1; tw = the tail -1..1; hat = the cap lifts (m) */
export type Shark = { p: V3; s: number; dir: 1 | -1; look: [number, number]; lid: number; lid2: number; brow: number; brow2: number; tw: number; roll: number; sq: number; hat: number; blush: number };
const SH = (f: number, p: V3, s: number, o: Partial<Shark> = {}): Shark => ({ p, s, dir: 1, look: [0.35, 0], lid: 0.5, lid2: 0.5, brow: 0, brow2: 0, tw: cycSin(f, 1), roll: 0.012 * cycSin(f, 0.5185, 0.2), sq: 0, hat: 0, blush: 0.4, ...o });
/** HIS PLACE IN THE PICTURE in every age (coast metres) */
export const ANCHOR: [number, number, number] = [0.13, -0.465, 1.17];
const bob = (f: number) => 0.011 * cycSin(f, 0.5185);
/** one eyebrow goes up at f0 and comes down at f1 */
const br = (f: number, f0: number, f1: number) => T(f, [[f0 - 2, 0], [f0, -0.12], [f0 + 4, 1.12], [f0 + 6, 1], [f1, 1], [f1 + 6, 0]]);
const blinkS = (o: Shark, f: number, ...q: number[]) => { const k = Math.max(0, ...q.map((a) => lidEnv(f, a, 2, 2, 3))); o.lid = Math.max(o.lid, k); o.lid2 = Math.max(o.lid2, k); };
export const sharkAt = (f: number): Shark | null => {
  const { id, place: pl } = shotAt(f), B = BEAT, A = ANCHOR, home = (o: Partial<Shark> = {}) => SH(f, at0(pl, A[0], A[1] + bob(f), 0), A[2], o);
  if (id === 1 || id === 17) { const g = loopG(f), b = br(f, B.browUp, 60), o = SH(f, at0(pl, 0.745, 1.075 + bob(f), -0.5), 1.0, { dir: -1 }); o.brow = id === 1 ? b : 0; o.lid -= 0.36 * o.brow; o.look = [T(g, [[-12, 0.75], [6, 0.75], [B.sideEye, 0.1], [20, 0.1], [23, 0.8], [36, 0.8], [40, 0]]), T(g, [[-12, 0], [36, 0], [40, 0.1]])]; if (id === 1) blinkS(o, f, B.sideEye - 1, 45); return o; }
  if (id === 2) { const o = home(); o.look = [0.5, 0]; blinkS(o, f, 74); o.brow = 0.6 * br(f, 84, 92); o.lid -= 0.2 * o.brow; return o; }
  if (id === 3) { const o = home(); blinkS(o, f, 112); o.look = [T(f, [[98, 0.5], [120, 0.5], [128, 0.1]]), 0]; return o; }
  if (id === 4) { const o = home(); blinkS(o, f, 164); return o; }
  if (id === 5) { const o = home(); o.brow = br(f, B.woodsBrow, 230); o.lid -= 0.36 * o.brow; blinkS(o, f, 180); o.sq = ring(f, B.woods1, 0.03, 4, 0.8); return o; }
  if (id === 6) { const o = home(); let k = ring(f, B.dinos, -0.03, 5, 0.7); B.dance.forEach((q) => (k += ring(f, q, -0.012, 4, 0.8))); o.p[1] += k; o.hat = Math.max(0, 0.07 * Math.sin(clamp01((f - B.dinos) / 9) * Math.PI)); blinkS(o, f, 230, 257); o.look = [T(f, [[219, 0.4], [246, 0.4], [249, -0.2], [256, -0.2], [260, 0.4]]), 0]; return o; }
  if (id === 8) { const o = home(); o.brow = br(f, B.goneBrow, 352); o.lid -= 0.36 * o.brow; blinkS(o, f, 312, 329); return o; }
  if (id === 9) { const u = T(f, [[B.passes, 0], [B.found + 2, 1], [379, 1.12]]); return SH(f, at0(pl, -1.13 + 0.61 * u, 0.815 + 0.5 * bob(f), -0.4), 0.42, { look: [0.4, 0] }); }
  if (id === 10) { const bt = Math.abs(sn(f - 379, Math.PI / 12)); const o = SH(f, at0(pl, -0.38, 0.0 + 0.03 * bt, 0), 1.42, { look: [T(f, [[379, 0.4], [391, 0.4], [395, 0], [408, 0], [412, 0.5]]), 0] }); o.roll = 0.03 * sn(f - 379, Math.PI / 12); o.lid = o.lid2 = 0.56; o.sq = -0.025 * Math.cos((f - 379) * (Math.PI / 6)); blinkS(o, f, 387, 404); o.blush = 0.9; o.hat = 0.02 * bt; o.brow = 0.7 * br(f, 391, 412); return o; }
  if (id === 11) { const o = home(); BEAT.c.forEach((c) => { o.p[1] += ring(f, c, -0.018, 4, 0.8); o.hat += Math.max(0, 0.03 * Math.sin(clamp01((f - c) / 6) * Math.PI)); }); blinkS(o, f, 433, 457); o.brow = br(f, B.stamp + 2, 490); o.lid -= 0.36 * o.brow; o.look = [T(f, [[415, 0.4], [463, 0.4], [467, 0]]), 0]; return o; }
  if (id === 12) { const o = SH(f, at0(pl, 0.13, -0.47 + bob(f), 0), 1.18, { look: [0.45, 0.1] }); o.lid = o.lid2 = T(f, [[480, 0.5], [500, 0.55], [B.up, 1], [515, 1]]); return o; }
  if (id === 13) { const o = home(); const k = stepOf(f, B.stop - 1, B.stop + 5); o.tw *= 1 - k; o.roll = o.roll * (1 - k) + ring(f, B.stop + 1, -0.025, 5, 0.6); o.p[0] += ring(f, B.stop + 1, -0.03, 5, 0.5); o.look = [T(f, [[515, 0.4], [B.stop + 2, 0.4], [B.looksUp, 0.75]]), T(f, [[515, 0], [B.stop + 2, 0], [B.looksUp, -0.95]])]; o.lid = T(f, [[515, 0.5], [B.looksUp - 3, 0.5], [B.looksUp + 1, 0.3]]); o.lid2 = o.lid; return o; }
  if (id === 15 || id === 16) { if (f < B.push0 - 6) return null; const u = T(f, [[B.push0 - 6, 0], [B.push1, 1]]), o = SH(f, at0(pl, SX - 1.45 * (1 - u), -0.375 + bob(f), 0), 1.0); o.look = [T(f, [[585, 0.5], [599, 0.5], [602, 0.75]]), T(f, [[585, 0], [599, 0], [602, -0.95]])]; o.brow = br(f, B.brow, 640); o.lid = 0.44; o.lid -= 0.36 * o.brow; if (f > B.push1) o.tw *= 0.4; blinkS(o, f, 603); return o; }
  return null;
};
/** where he ends up beside the board in the last laugh */
const SX = -0.5;

// ================================================================ THE TREES ================================================================
/** p = the ground under its trunk; s = size (1.2 m broad, 1 m high at 1); g = how far it has grown; v = its colours; droop 0..1 = one leaf hangs */
export type Tree = { i: number; p: V3; s: number; v: number; g: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: "smile" | "grin" | "wobble" | "o" | "flat"; blush: number; brow: number; droop: number; sweat: number; flap: number; flip: boolean };
const TR = (i: number, p: V3, s: number, o: Partial<Tree> = {}): Tree => ({ i, p, s, v: i % 3, g: 1, sq: 0, roll: 0, look: [0, 0], lid: 0.05, mouth: "smile", blush: 0.7, brow: 0.4, droop: 0, sweat: 0, flap: 0, flip: false, ...o });
const grow = (f: number, f0: number) => T(f, [[f0 - 1, 0.03], [f0 + 3, 1.2], [f0 + 6, 0.92], [f0 + 9, 1]]);
export const NEWGUY: [number, number] = [0.42, 1.0];
export const treesAt = (f: number): Tree[] => {
  const { id, place: pl } = shotAt(f), B = BEAT, out: Tree[] = [], run = SPEED * (f - B.tree1);
  if (id === 5) { ([[B.tree1, -0.86, 0.78, 0], [B.tree2, 1.03, 0.8, 1]] as [number, number, number, number][]).forEach(([q, x, s, v]) => { if (f < q - 1) return; const o = TR(v, at0(pl, x - run, LEDGE, -0.04), s, { g: grow(f, q), flip: x < 0 }); o.look = [T(f, [[q + 4, 0], [q + 7, x < 0 ? 0.8 : -0.8], [206, x < 0 ? 0.8 : -0.8], [210, 0]]), T(f, [[q + 4, 0], [q + 7, -0.3], [210, 0]])]; o.lid = Math.max(f < q + 5 ? 1 : 0.1, lidEnv(f, 204 + v * 3, 1, 1, 1)); o.mouth = f < 206 ? "smile" : "grin"; o.roll = 0.035 * sn(f, 0.26, v * 2) * stepOf(f, q + 6, q + 12); o.sq = ring(f, B.woods1, 0.04, 4, 0.9); out.push(o); }); }
  if (id >= 13 && id <= 16) { const x = NEWGUY[0] + (id === 13 ? 0.62 - (runAt(f) - 515 * SPEED) : 0), o = TR(3, at0(pl, x, LEDGE, -0.04), NEWGUY[1], { v: 3 }); o.flap = sn(f, 0.35);
    if (id === 13) { o.look = [T(f, [[515, 0.1], [530, 0.1], [535, -0.8]]), T(f, [[530, 0], [535, 0.75]])]; o.roll = 0.03 * sn(f, 0.3); o.mouth = f < 534 ? "smile" : "wobble"; o.lid = Math.max(0.1, lidEnv(f, 522, 1, 1, 1)); o.sq = ring(f, 535, 0.05, 4, 0.8); o.sweat = Math.max(0, f - 536); }
    if (id === 14) { o.look = [T(f, [[543, -0.75], [548, -0.75], [B.shy, 0.6], [554, 0.6], [557, 0], [564, 0]]), T(f, [[543, 0.7], [548, 0.7], [B.shy, 0.2], [557, 0]])]; o.mouth = f < 555 ? "wobble" : "smile"; o.blush = 0.8 + 0.6 * stepOf(f, 552, 557); o.sweat = f - 540; o.roll = trem(f, 0.006) + 0.05 * T(f, [[543, 0], [550, 1], [557, -0.6], [564, 0]]); o.sq = 0.02 * sn(f, 0.5) + ring(f, 556, 0.05, 4, 0.9); o.lid = Math.max(0.05, lidEnv(f, 546, 1, 1, 1), lidEnv(f, 555, 1, 1, 1)); o.brow = 1; }
    if (id === 15) { const [y, q] = hopS(f, B.badge + 4, 9, 0.12, 2); o.p[1] += y; o.sq = 0.7 * q + ring(f, B.badge, -0.07, 3, 0.9); o.look = [T(f, [[564, 0], [570, 0.3], [576, 0.3], [580, 0], [590, 0], [594, -0.8]]), T(f, [[564, 0], [570, -0.7], [576, -0.7], [580, 0], [590, 0], [594, 0.8]])]; o.mouth = f < B.badge ? "o" : f < B.push1 - 3 ? "grin" : "flat"; o.blush = 1.3; o.brow = f < 590 ? 0.8 : 1.3; o.lid = Math.max(0.05, lidEnv(f, 568, 1, 1, 1), lidEnv(f, 585, 1, 1, 1), lidEnv(f, 597, 1, 1, 1)); o.roll = 0.05 * win(f, 578, 594, 4, 4) * sn(f - 578, 0.5); }
    if (id === 16) { const d = stepOf(f, B.droop, B.droop + 6); o.droop = d + ring(f, B.droop + 5, 0.12, 4, 0.8); o.look = [T(f, [[603, -0.2], [609, 0.3], [613, -0.6], [624, -0.6]]), 0.9]; o.mouth = f < B.droop - 2 ? "flat" : "wobble"; o.lid = Math.max(0.05 + 0.28 * d, lidEnv(f, 610, 1, 1, 1)); o.brow = 1.5; o.sq = -0.035 * d + 0.008 * sn(f, 0.4); o.roll = -0.03 * d; o.blush = 1.1; o.flap *= 1 - d; }
    out.push(o); }
  return out;
};

// ================================================================ THE DINOSAURS ================================================================
/** p = the ground under its middle; s = size (1.6 m long, 1 m high at 1); kind 0 = broad collar and short horns, 1 = plates; ph = steps; tail = wag; dark 0..1 */
export type Dino = { i: number; kind: 0 | 1; v: number; p: V3; s: number; dir: 1 | -1; ph: number; tail: number; hop: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: "smile" | "grin" | "wobble" | "o" | "flat"; brow: number; dark: number; happy: number };
const DN = (i: number, kind: 0 | 1, p: V3, s: number, dir: 1 | -1, o: Partial<Dino> = {}): Dino => ({ i, kind, v: i, p, s, dir, ph: 0, tail: 0, hop: 0, sq: 0, roll: 0, look: [0, 0], lid: 0.05, mouth: "smile", brow: 0.3, dark: 0, happy: 0, ...o });
export const MESA = 1.0;
export const dinosAt = (f: number): Dino[] => {
  const { id, place: pl } = shotAt(f), B = BEAT;
  if (id === 6 || id === 7) { const D: [number, 0 | 1, number, number, number, 1 | -1, number, number][] = [[0, 0, -0.575, LEDGE, 0.78, 1, B.rush, B.dinos], [1, 1, 0.595, LEDGE, 0.78, -1, B.rush + 2, B.dinos + 1], [2, 0, -0.03, MESA + 0.01, 0.56, 1, B.dino3 - 9, B.dino3]];
    return D.flatMap(([i, k, x, y, s, dir, a, b]) => { if (f < a) return []; const u = clamp01((f - a) / (b - a)), e = 1 - Math.pow(1 - u, 1.7), o = DN(i, k, at0(pl, x - dir * 2.1 * (1 - e), y, i === 2 ? -0.12 : -0.05), s, dir);
      o.ph = u < 1 ? (f - a) * 0.5 : 0; o.roll = u < 1 ? -0.05 : ring(f, b, 0.09, 4, 0.7); o.sq = ring(f, b, -0.08, 4, 0.8); o.hop = u < 1 ? 0.05 * Math.abs(sn(f, 0.8, i)) : 0; o.mouth = "grin"; o.tail = 0.5 * sn(f, 0.7, i); o.look = [0.3, 0];
      if (id === 6) { B.dance.forEach((q, j) => { const [h, z] = hopS(f, q - 5, 5, 0.12, 2); if (f >= q - 7 && f < q + 6) { o.hop += h; o.sq += 0.5 * z; } o.roll += (j % 2 ? 1 : -1) * 0.1 * win(f, q - 6, q + 4, 3, 3); }); o.happy = f > 249 && f < 266 && i !== 2 ? 1 : 0; if (i === 2) { o.tail = 1.2 * sn(f, 0.62); o.look = [0, 0]; o.lid = lidEnv(f, 258, 1, 1, 1); } }
      else { const z = f < B.freeze; o.happy = 0; o.tail = z ? 0.8 * sn(f, 0.62) : 0; o.roll = z ? 0.07 * sn(f - 270, 0.7) : 0; o.hop = z ? 0.04 * Math.abs(sn(f - 270, 0.7)) : 0; o.mouth = z ? "grin" : f < B.flash ? "flat" : "o"; o.brow = z ? 0.3 : 1.4; const lk = (q: number) => T(f, [[B.freeze + q, 0], [B.freeze + q + 3, 1]]); o.look = f < B.flash ? [0.7 * lk(i), 0] : [T(f, [[B.flash, 0.7], [B.flash + 3, 0.2]]), T(f, [[B.flash, 0], [B.flash + 3, -0.9]])]; o.lid = Math.max(0.03, lidEnv(f, 278 + 2 * i, 1, 1, 1), lidEnv(f, 293 + i, 1, 1, 1)); o.sq = 0.012 * sn(f, 0.3, i) + ring(f, B.flash + 1, 0.05, 4, 0.8); o.p[0] += f > B.flash + 6 ? trem(f + 5 * i, 0.004) : 0; }
      return [o]; }); }
  if (id === 8) return [0, 1, 2].flatMap((i): Dino[] => { const x = 0.55 - 0.72 * i + 0.088 * (f - 299); if (x > 1.75) return []; const o = DN(i, (i === 1 ? 1 : 0) as 0 | 1, at0(pl, x, MESA + 0.01, -0.1), 0.42, 1, { ph: f * 0.42 + i, dark: 0.55 }); o.hop = 0.05 * Math.abs(sn(f, 0.66, i)); o.roll = 0.05 * sn(f, 0.66, i); o.tail = 0.6 * sn(f, 0.6, i); o.mouth = "flat"; o.brow = 1; o.look = [0.4, 0]; return [o]; });
  if (id === 12) return [0, 1, 2].map((i): Dino => { const L = 3.9, x = ((((f - 480) * 0.09 + i * 1.3 + 0.7) % L) + L) % L - L / 2, o = DN(i, (i === 1 ? 1 : 0) as 0 | 1, at0(pl, x, LEDGE, -0.05), 0.6, 1, { ph: f * 0.6 + i, dark: 0.18 }); o.hop = 0.09 * Math.abs(sn(f, 0.8, i)); o.roll = 0.09 * sn(f, 0.8, i); o.mouth = "o"; o.brow = 1.5; o.look = [0.5, -0.6]; o.tail = sn(f, 0.9, i); return o; });
  return [];
};

// ================================================================ THE BOARDS ================================================================
/** a flat board: p = its middle, w x h (half sizes, m); lines = [text, letters (m), y (m), colour]; feet = two broad flat blocks it stands on */
export type Board = { id: string; lines: [string, number, number, string?][]; p: V3; w: number; h: number; roll: number; s: number; style: "gold" | "teal" | "rasp" | "sky" | "orange" | "navy"; feet?: number };
const BD = (id: string, lines: Board["lines"], p: V3, w: number, h: number, style: Board["style"], o: Partial<Board> = {}): Board => ({ id, lines, p, w, h, style, roll: 0, s: 1, ...o });
/** a board that drops in from above onto f0 */
const dropIn = (f: number, f0: number, from = 1.6, d = 6) => T(f, [[f0 - d, from], [f0, -0.03], [f0 + 2, 0.018], [f0 + 4, 0]]);
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ",");
export const boardsAt = (f: number): Board[] => {
  const { id, place: pl } = shotAt(f), B = BEAT, out: Board[] = [];
  if (id === 1 && f >= B.years - 6) out.push(BD("years", [["450,000,000", 0.092, 0.043], ["YEARS", 0.078, -0.05, "#ffffff"]], at0(pl, 0.335 + dropIn(f, B.years, 1.1), 1.59, -0.15), 0.282, 0.107, "rasp", { roll: ring(f, B.years, 0.05, 4, 0.8) + 0.008 * sn(f, 0.3) }));
  if (id === 2) out.push(BD("count", [[fmt(yearsAt(f)), 0.24, 0.07, "#ffd23a"], ["YEARS AGO", 0.13, -0.115, "#ffffff"]], at0(pl, dropIn(f, 58, 2.4, 5), 1.12, 0.02), 0.84, 0.215, "navy", { roll: 0.012 * sn(f, 0.8) }));
  if (id === 3 && f >= B.soon - 6) out.push(BD("soon", [["FOREST", 0.185, 0.085], ["COMING SOON", 0.112, -0.09, "#a81a58"]], at0(pl, 0.6 - SPEED * (f - B.soon), LEDGE + 0.09 + 0.215 + dropIn(f, B.soon, 2.4), -0.03), 0.42, 0.205, "gold", { feet: 0.09, roll: ring(f, B.soon, 0.05, 4, 0.8) }));
  if (id === 4) { const G = globeAt(f); ([["soon2", B.soon2, 0.0, 0.62, 0.56, 0.12, 0.17, "gold"], ["soon3", B.soon3, -0.6, 0.02, 0.38, 0.082, 0.112, "sky"], ["soon4", B.soon4, 0.62, 0.05, 0.38, 0.082, 0.112, "rasp"]] as [string, number, number, number, number, number, number, Board["style"]][]).forEach(([k, q, x, y, w, h, z, st]) => { if (f >= q - 6) out.push(BD(k, [["COMING SOON", z, 0]], [G.p[0] + x + 0.03 * sn(f, 0.05) + (x ? Math.sign(x) * dropIn(f, q, 1.7) : 0), G.p[1] + y + (x ? 0 : dropIn(f, q, 2.2)), G.p[2] + 0.1], w, h, st, { feet: 0.05, roll: ring(f, q, 0.06, 4, 0.8) })); }); }
  if (id === 8 && f >= B.gone - 6) out.push(BD("back", [["BACK", 0.2, 0.115], ["NEVER", 0.27, -0.115, "#ffd23a"]], at0(pl, 0.03 - SPEED * (f - B.gone), LEDGE + 0.1 + 0.27 + dropIn(f, B.gone, 2.3), -0.03), 0.56, 0.265, "rasp", { feet: 0.1, roll: ring(f, B.gone, 0.06, 5, 0.7) + 0.02 * sn(f, 0.2) * stepOf(f, 330, 338) }));
  if (id === 10 && f >= B.still2 - 6) out.push(BD("day", [["STILL HERE", 0.2, 0.075], ["DAY 164,000,000,000", 0.108, -0.095, "#ffd23a"]], at0(pl, 0, 0.98 + dropIn(f, B.still2, 1.6), 0.02), 0.7, 0.2, "teal", { roll: ring(f, B.still2, 0.04, 4, 0.8) + 0.012 * sn(f, 0.26) }));
  if (id === 11 && f >= B.stamp - 5) { const k = T(f, [[B.stamp - 4, 1.06], [B.stamp, 0.95], [B.stamp + 2, 1.03], [B.stamp + 4, 1]]); out.push(BD("stamp", [["SURVIVED", 0.36, 0]], at0(pl, dropIn(f, B.stamp, 2.5, 5), 0.84, 0.03), 0.98, 0.235, "rasp", { s: k, roll: 0.06 + ring(f, B.stamp, 0.03, 4, 0.8) })); }
  if (id === 12) [0, 1, 2, 3, 4].forEach((i) => { const u = (((f - 480) * 0.028 + i * 0.2 + 0.05) % 1 + 1) % 1, x = 1.7 - 3.4 * u; out.push(BD("d" + (i + 1), [[String(i + 1), 0.26, 0]], at0(pl, x, 1.06 + 0.03 * Math.sin(u * 9 + i), -0.3), 0.165, 0.165, (["sky", "navy", "rasp", "teal", "orange"] as const)[i], { roll: 0.25 * sn(f, 0.3, i * 2) })); });
  if (id === 15 && f >= B.badge - 5 || id === 16) { const t = treesAt(f)[0], k = T(f, [[B.badge - 5, 2.0], [B.badge, 0.94], [B.badge + 2, 1.05], [B.badge + 4, 1]]); out.push(BD("new", [["NEW", 0.17, 0]], [t.p[0] + 0.2 + 0.85 * (k - 1), t.p[1] + (0.845 + 0.9 * t.sq) * t.s + 0.6 * (k - 1), 0.03], 0.225, 0.105, "rasp", { roll: -0.13 + ring(f, B.badge, 0.12, 4, 0.8) - 0.12 * Math.min(1, t.droop) + t.roll })); }
  if ((id === 15 && f >= B.push0 - 6) || id === 16) { const s = sharkAt(f); if (s) out.push(BD("again", [["TRY AGAIN IN", 0.098, 0.118], ["400 MILLION", 0.122, 0.002, "#a81a58"], ["YEARS", 0.112, -0.118]], [s.p[0] + 0.7 * s.s + 0.035 + 0.4, PL.now[1] - 0.31 + 0.008 * sn(f, 0.35), 0.02], 0.385, 0.2, "gold", { roll: 0.02 * sn(f, 0.35) + ring(f, B.push1, 0.05, 4, 0.7) })); }
  return out;
};
/** THE BARE PLANET: its middle, radius, how far it has turned (rad) */
export const globeAt = (f: number): { p: V3; r: number; turn: number } => ({ p: at0("space", 0, 0.62 - 0.05 * T(f, [[138, 0], [175, 1]]), -0.6), r: T(f, [[138, 0.7], [146, 1.17], [175, 1.21]]), turn: 0.013 * (f - 138) });
/** the flat square notes he whistles: [x, y, scale, turn] */
export const notesAt = (f: number): [number, number, number, number][] => (shotAt(f).id !== 10 ? [] : BEAT.notes.flatMap((q, i): [number, number, number, number][] => { const g = f - q; if (g < 0 || g > 20) return []; const u = g / 20; return [[0.76 + 0.035 * Math.sin(g * 0.4) - 0.03 * u, 0.02 + 0.6 * u, Math.min(1, g / 3) * (1 - smooth((u - 0.75) / 0.25)), 0.25 * Math.sin(g * 0.35 + i)]]; }));

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([1, 3, 5, 9, 15, 17].includes(id) ? ["bean"] : []);
export const BEAN_X = -0.335;
/** where he stands at frame f */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const { id, place: pl } = shotAt(f); if (!inShot(id).includes(w)) return undefined;
  if (id === 3) return at0(pl, -0.5, LEDGE - 0.005, -0.02); if (id === 5) return at0(pl, 0.07, LEDGE - 0.005, -0.02); if (id === 9) return at0(pl, 0.24, 0, -0.1); if (id === 15 || id === 16) return at0(pl, -0.6, LEDGE - 0.005, -0.02); return at0(pl, BEAN_X, 0, -0.13);
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.sideEye, 0, "sideeye", 1), e1(BEAT.browUp, 0, "EYEBROW", 1), e1(BEAT.years, 0.7, "YEARSBOARD", 1), e1(BEAT.hatHop, 0, "caphops", 1),
  e1(BEAT.dive, 0, "DIVE", 2), e1(BEAT.rewind0, 0, "REWIND", 2), e1(BEAT.rewind1, 0.7, "REWINDSTOPS", 2),
  e1(BEAT.soon, 0.8, "COMINGSOON", 3), e1(BEAT.soon2, 0.6, "SIGN2", 4), e1(BEAT.soon3, 0.5, "SIGN3", 4), e1(BEAT.soon4, 0.5, "SIGN4", 4),
  e1(BEAT.tree1, 0.4, "POP1", 5), e1(BEAT.tree2, 0.5, "POP2", 5), e1(BEAT.woods1, 1.0, "WOODS", 5), e1(BEAT.woods2, 0.5, "WOODS2", 5), e1(BEAT.woodsBrow, 0, "eyebrow2", 5),
  e1(BEAT.rush, 0, "RUSHIN", 6), e1(BEAT.dinos, 1.4, "DINOSAURS", 6), e1(BEAT.dino3, 0.5, "DINO3", 6), ...BEAT.dance.slice(0, 3).map((f, i) => e1(f, 0.4, "dance" + (i + 1), 6)),
  e1(BEAT.freeze, 0, "FREEZE", 7), e1(BEAT.flash, 0, "FLASH", 7), e1(BEAT.leave, 0, "LEAVING", 8), e1(BEAT.gone, 1.2, "BACKNEVER", 8), e1(BEAT.goneBrow, 0, "eyebrow3", 8),
  e1(BEAT.search[0], 0, "searchR", 9), e1(BEAT.search[1], 0, "searchUp", 9), e1(BEAT.search[2], 0, "searchDown", 9), e1(BEAT.found, 0, "SEESHIM", 9),
  e1(BEAT.still, 0, "STILL", 10), ...BEAT.notes.map((f, i) => e1(f, 0, "note" + (i + 1), 10)), e1(BEAT.still2, 0.7, "STILLHERE", 10),
  ...BEAT.c.map((f, i) => e1(f, 0.7 + 0.12 * i, "CURTAIN" + (i + 1), 11)), e1(BEAT.stamp, 1.4, "SURVIVED", 11),
  e1(BEAT.drama, 0, "DRAMA", 12), e1(BEAT.up, 0, "EYESSHUT", 12),
  e1(BEAT.stop, 0, "STOPS", 13), e1(BEAT.looksUp, 0, "LOOKSUP", 13), e1(BEAT.shy, 0, "shy", 14),
  e1(BEAT.badge, 1.0, "NEWBADGE", 15), e1(BEAT.badge + 4, 0, "treehops", 15), e1(BEAT.push0, 0, "PUSH", 15), e1(BEAT.push1, 0.5, "TRYAGAIN", 15), e1(BEAT.gulp, 0, "gulp", 15),
  e1(BEAT.brow, 0, "EYEBROW4", 16), e1(BEAT.droop, 0, "DROOP", 16), e1(BEAT.back, 0, "BACKHOME", 17),
];
/** the soft brightening of the picture 0..1 (never more than one a second) */
export const flashAt = (f: number): number => { let k = 0; for (const [q, a, d] of [[BEAT.flash, 0.6, 14]]) if (f >= q - 1 && f < q + d) k = Math.max(k, a * (f < q + 3 ? smooth((f - q + 1) / 4) : 1 - smooth((f - q - 3) / (d - 3)))); return k; };
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return s.id === 7 ? ["gold", "storm", duskAt(f)] : [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; bald: number; nob: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, bald: 0, nob: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** the speechless face of frame 0 (and how the film ends) */
const startled = (o: Pose, g: number) => { o.mouth = "wobble"; o.mk = 1.35; o.brow = 15; o.eyeK = 1.15; o.pupil = 0.62; o.blush = 1.3; o.turn = 0.2; o.look = [0.75, 0]; o.tilt = -0.07 + 0.012 * Math.sin((g / 12) * Math.PI); o.shrug = 0.02; };
/** little steps on the spot: he walks along with the shark */
const walk = (o: Pose, f: number, k = 1) => { const u = f * 0.42, s = Math.sin(u); o.lR = [0.03 * k * Math.cos(u), 0.05 * k * Math.max(0, s)]; o.lL = [-0.03 * k * Math.cos(u), 0.05 * k * Math.max(0, -s)]; o.hop += 0.014 * k * Math.abs(s); o.lean += 0.02 * k * s; o.aR = [0.01, 0.03 * k * Math.max(0, s)]; o.aL = [0.01, 0.03 * k * Math.max(0, -s)]; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, g = loopG(f), B = BEAT; o.sq = 0.005 * Math.sin((f * 27 * 2 * Math.PI) / TOTAL); o.fl = f * 0.9;
  if (id === 1 || id === 17) { startled(o, g); if (id === 17) { o.sq += ring(f, 624, -0.05, 4, 0.8) * (1 - stepOf(f, 630, 635)); lids(o, lidEnv(f, 629, 1, 1, 1)); return o; }
    // he stares; a look into the lens; the shark; on TREES! he jumps, his cap too
    o.turn = T(f, [[0, 0.2], [10, 0.2], [14, 0], [20, 0], [24, 0.32], [31, 0.32], [35, 0.12], [44, 0.12], [48, 0.3]]); o.look = [T(f, [[0, 0.75], [10, 0.75], [12, 0], [20, 0], [23, 0.9], [34, 0.9], [37, 0.7], [46, 0.7]]), T(f, [[0, 0], [33, 0], [36, -0.85], [44, -0.85], [47, 0]])]; o.mouth = f < 22 ? "wobble" : f < 44 ? "o" : "wobble"; o.lean = 0.04 * stepOf(f, 22, 28) - 0.05 * stepOf(f, 31, 35) + 0.01 * stepOf(f, 42, 50); o.tilt += 0.07 * stepOf(f, 12, 16) - 0.07 * stepOf(f, 22, 26);
    jmp(o, f, 32, 8, 0.035); o.hatY = 0.05 * Math.sin(clamp01((f - B.hatHop) / 10) * Math.PI); o.hatR = 0.12 * Math.sin(clamp01((f - B.hatHop) / 10) * Math.PI * 2); lids(o, Math.max(lidEnv(f, 11, 1, 1, 1), lidEnv(f, 43, 1, 1, 1))); o.aR = [0.02, 0.05 * win(f, 32, 42)]; o.aL = [0.02, 0.05 * win(f, 32, 42)]; return o; }
  if (id === 3) { walk(o, f, f < 112 ? 1 : 1 - stepOf(f, 112, 115)); o.turn = T(f, [[98, 0.1], [B.lookR + 3, 0.42], [107, 0.42], [B.lookL + 2, -0.42], [116, -0.42], [120, 0.1], [126, 0.42], [132, 0.36]]); o.look = [T(f, [[98, 0], [B.lookR + 2, 0.9], [107, 0.9], [B.lookL + 1, -0.9], [116, -0.9], [119, 0], [122, 0.2], [125, 0.8], [132, 0.8], [135, 0]]), T(f, [[116, 0], [119, -0.6], [124, -0.6], [126, 0.7], [132, 0.7], [135, 0]])]; o.mouth = f < 119 ? "flat" : f < 130 ? "o" : "crook"; o.mk = 1; o.brow = 8 + 6 * win(f, 118, 132, 3, 3); o.eyeK = 0.45 + 0.5 * win(f, 122, 133, 2, 3); jmp(o, f, B.soon, 8, 0.07); o.hatY = 0.05 * Math.sin(clamp01((f - B.soon - 1) / 10) * Math.PI); o.lean += -0.06 * win(f, 114, 124, 3, 3); lids(o, Math.max(lidEnv(f, 108, 1, 1, 1), lidEnv(f, 134, 1, 1, 1))); return o; }
  if (id === 5) { walk(o, f, 0.7); o.turn = T(f, [[175, 0], [184, 0], [188, -0.4], [190, -0.4], [194, 0.4], [198, 0.2], [204, -0.25], [212, 0.2]]); o.look = [T(f, [[175, 0], [184, 0], [187, -0.9], [190, -0.9], [193, 0.9], [196, 0.6], [203, -0.6], [208, 0.6], [212, 0]]), T(f, [[175, 0], [186, 0.5], [195, 0.4], [198, -0.9], [208, -0.9], [212, 0]])]; for (const [q, h] of [[B.tree1, 0.06], [B.tree2 + 1, 0.06], [B.woods1 + 2, 0.1], [208, 0.06]]) { jmp(o, f, q, q === B.woods1 + 2 ? 9 : 5, h); o.hatY += (h * 0.7) * Math.sin(clamp01((f - q - 1) / 8) * Math.PI); } o.mouth = f < B.tree1 ? "crook" : f < 206 ? "o" : "grin"; o.mk = f > 205 ? 1.3 : 1; o.eyeK = 0.4 + 0.6 * win(f, 186, 208, 3, 4); o.brow = 8 + 5 * win(f, 186, 208, 3, 4); o.lean += 0.05 * sn(f - 206, 0.45) * stepOf(f, 206, 210); lids(o, Math.max(lidEnv(f, 181, 1, 1, 1), lidEnv(f, 215, 1, 1, 1))); return o; }
  if (id === 9) { const s = B.search; o.turn = T(f, [[346, 0], [s[0], 0.1], [s[0] + 4, 0.48], [s[1] - 1, 0.48], [s[1] + 3, 0.1], [s[2] - 1, 0.1], [s[2] + 2, 0.3], [B.found - 2, 0.3], [B.found + 3, -0.45]]); o.look = [T(f, [[346, 0], [s[0] + 2, 0.9], [s[1] - 1, 0.9], [s[1] + 2, 0.2], [s[2], 0.3], [B.found - 3, 0.5], [B.found, -0.95]]), T(f, [[s[1] - 1, 0], [s[1] + 2, -0.95], [s[2] - 1, -0.95], [s[2] + 2, 0.7], [B.found - 3, 0.7], [B.found, 0.55]])]; o.pitch = T(f, [[s[1] - 1, 0], [s[1] + 3, -0.14], [s[2] - 1, -0.14], [s[2] + 3, 0.12], [B.found + 2, 0.06]]); o.lean = T(f, [[346, 0], [352, 0.07], [357, 0], [363, 0.04], [368, 0.04], [373, -0.03]]); o.mouth = f < B.found ? "wobble" : "o"; o.mk = 1.2; o.brow = f < B.found ? 9 : 15; o.worry = f < B.found ? 9 : 0; o.eyeK = 0.5 + 0.65 * stepOf(f, B.found, B.found + 3); o.pupil = 1 - 0.35 * stepOf(f, B.found, B.found + 3); o.tilt = 0.06 * sn(f - 346, 0.3); jmp(o, f, B.found + 1, 7, 0.05); o.hatY = 0.08 * Math.sin(clamp01((f - B.found - 2) / 8) * Math.PI); lids(o, Math.max(lidEnv(f, 355, 1, 1, 1), lidEnv(f, 367, 1, 1, 1))); return o; }
  if (id === 15 || id === 16) { const k = stepOf(f, 594, 600); if (k < 0.5) { o.mouth = f < B.badge ? "smile" : "grin"; o.mk = 1.2; o.turn = 0.3; o.look = [T(f, [[564, 0.8], [585, 0.8], [588, 0], [592, 0], [595, 0.2]]), T(f, [[564, 0], [570, -0.2], [576, 0], [592, 0], [595, 0.9]])]; o.brow = 9; o.eyeK = 0.45; jmp(o, f, B.badge + 3, 8, 0.09); o.hatY = 0.07 * Math.sin(clamp01((f - B.badge - 4) / 9) * Math.PI); o.tilt = 0.06 * sn(f - 564, 0.32); o.lean = 0.03 * sn(f - 564, 0.32); lids(o, Math.max(lidEnv(f, 570, 1, 1, 1), lidEnv(f, 587, 1, 1, 1))); } else { startled(o, g); o.look = [T(f, [[599, 0.6], [606, 0.6], [609, 0.9], [617, 0.9], [620, 0]]), T(f, [[599, 0.9], [606, 0.9], [609, 0.1], [620, 0]])]; o.turn = 0.28; o.mouth = f < 606 ? "o" : "wobble"; o.sq += ring(f, 599, -0.05, 4, 0.8); lids(o, Math.max(lidEnv(f, 607, 1, 1, 1), lidEnv(f, 618, 1, 1, 1))); } return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.806];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const SK_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  lime: "#a4dc2c", limeDk: "#5c9c1c", lilac: "#b388ff", lilacDk: "#7448cc", orange: "#ff8c28", orangeDk: "#d4541c", cobalt: "#2456e0", cobaltDk: "#1734a0", shoe: "#2b2350", shoeDk: "#17112f",
  cap: "#e8306c", capDk: "#9c1650", capHi: "#ff7a9c", visor: "#2a2260", glove: "#e8306c",
  slate: "#5f86b8", slateDk: "#34507e", slateHi: "#9cc0e4", slateLo: "#243a66", belly: "#b4d2ea", tweed: "#d89a34", tweedDk: "#8a5020",
  navy: "#1c2a78", navyDk: "#101844", wood: "#ff6a5a", woodDk: "#b42c4c",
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
/** a shot of the coast: w = the visible width, wl = the screen height of the waterline, x = the middle of the picture */
const CO = (f: number, p: Place, w = 2.6, wl = 0.54, x = 0, ease?: CK["ease"]): CK => FR(f, at(PL[p], x, 0, 0), w, wl, 40, 0, { hy: 0, ease });
export const CAMS: Record<number, CK[]> = {
  1: [TAB(0, "aqua", 1.36), TAB(53, "aqua", 1.33, 0, "push")],
  2: [CO(53, "rewind")], 3: [CO(98, "bare")], 4: [CO(138, "space")], 5: [CO(175, "woods")], 6: [CO(219, "dino")],
  7: [CO(270, "dino", 1.62, 0.7, 0.01), CO(299, "dino", 1.5, 0.7, 0.01, "push")],
  8: [CO(299, "gone")],
  9: [TAB(346, "search", 1.46), TAB(379, "search", 1.38, 0, "push")],
  10: [CO(379, "under", 1.9, 0.54), CO(415, "under", 1.8, 0.54, 0, "push")],
  11: [CO(415, "five")],
  12: [CO(480, "up", 2.2, 0.47), CO(515, "up", 2.1, 0.47, 0, "push")],
  13: [CO(515, "now"), CO(527, "now", 2.6, 0.54, 0, "lin"), CO(543, "now", 2.5, 0.54, 0.04, "push")],
  14: [CO(543, "now", 1.36, 0.71, NEWGUY[0]), CO(564, "now", 1.26, 0.71, NEWGUY[0], "push")],
  15: [CO(564, "now", 2.42, 0.555, 0.05), CO(603, "now", 2.38, 0.555, 0.05, "push")],
  16: [CO(603, "now", 1.8, 0.51, 0.23), CO(624, "now", 1.75, 0.51, 0.23, "push")],
  17: [TAB(624, "aqua", 1.4), TAB(TOTAL, "aqua", 1.36, 0, "push")],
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
export const rollAt = (f: number): number => (shotAt(f).id === 12 ? 0.012 * sn(f - 480, 0.35) : 0);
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
