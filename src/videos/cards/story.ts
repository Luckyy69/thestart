// "No one has ever shuffled this" (CardsShort). Bean Stories short, timed to words.ts. TOTAL 660 frames (22.0 s); the mix is exactly MIX_SAMPLES = 1056000 samples at 48 kHz.
//
// THE PICTURE IDEA: THE PILE THAT MADE HISTORY. On the sunset deck of an old riverboat BEAN plays a harmless family card game against a very smug tiger. The cards shuffle themselves; they are little living characters.
//   RUNNING JOKE: a tiny proud KING card who wants to stand on top of every pile and always ends up wrong. The messy pile becomes the most special thing in the universe: a museum opens for it, a flight through hundreds of other orders (NO MATCH),
//   52 cards on the steps, a range of card stacks past ATOMS and past the moon, everybody alive shuffling, the big bang, 0%, the lost game, and the whole sky bends down to look at it.
//   LAST LAUGH: the king finally stands on top; a tiny breeze: flop, a new order, NEW! once more, the king at the bottom; the pile jumps up neatly = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, cardsAt, stacksAt, tigerAt, skyAt (moon, planets), labelsAt, boardAt, barAt, rowsAt, EVENTS, poseAt (people), CAMS. Picture and sound both read it: `node out/cards/cues.mjs [out.json]`.
// PLACES: every place has its own origin (PL); y = 0 is the GROUND LINE of the picture: the top edge of THE RAIL (screen .735: the card table, museum step, cart ...), which carries the words. Everything is written in SUBJECT-PLANE metres (z = 0) and
//   drawn at depth z along the lens ray (cg_things.ts far()).
// SAFETY + gates: projects/cards-short/CARDS_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 660;
export const MIX_SAMPLES = 1056000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm sky under the awning */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["NEVER SEEN", false]], 108], [[["BEFORE", true]], 122]];
export const HOOK_OUT = 85, HOOK_TOP = 0.121, HOOK_X = 0.5, HOOK_BACK = 654;
export const HOOK_PULSE = [68];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 660 frames = 44 beats of 15 frames (120 bpm); beat k starts at sample k * 24000 */
export const BEATS = 44, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  tremble: 3, lift: 13, burst: WF.cards, kingFlips: 32,
  fall2: 44, land2: 47, kingLands: 60, boards: [54, 56, 58, 60, 62] as const, sign: WF.history, hop2: 76,
  marchStop: 109, giggle: 110, kingL: 114, kingR: 120, kingHuff: 126,
  ride: 132, bumps: [140, 150] as const,
  flaps: 161, nomatch: WF.existed, hop5: 176, kingHops: 193, grinDrops: 198, earDrops: 203,
  rows7: 213, label52: WF.fiftytwo, swap1: WF.cards2, swap2: 255,
  grow: [272, 281, 294, 303, 311] as const, pull8: [276, 306] as const, stamp8: WF.atoms, moon: 330, moonGulp: 334,
  waves: [WF.alive, 376, WF.second] as const, crane: [366, 392] as const,
  spark: 413, swell: WF.big, bang: WF.bang, beards: [434, 438, 442] as const, zero: WF.started, kingTrips: 474,
  grin13: 486, sinks: WF.lose, crown: WF.game, bits: 510,
  awning: [523, 535] as const, planets: [529, 531, 533, 536] as const, gasp: WF.never2, bow: WF.seen,
  wobble: WF.messy, kingPops: WF.little, cheer: WF.pile, kingTop: 606, kingSlides: 613,
  top16: 628, breeze: 634, flop: 641, flip: 643, look16: 645, jump16: 650, neat: 657,
  bubble: 630, bubbleOff: 652, endF: TOTAL,
} as const;

export type Look = "gold" | "rose" | "space";
export type Place = "deck" | "fold" | "march" | "ride" | "board" | "close" | "steps" | "scale" | "moon" | "rows" | "bang" | "bar" | "cabin" | "sky" | "macro";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 42, "gold", "deck"),       // THE HOOK: the neat pile leaps up into a big ring over the two heads
  S(2, 42, 90, "gold", "fold"),      // it lands crooked, the boat wall slides away: a museum, NEW!
  S(3, 90, 132, "gold", "march"),    // that exact order marches by; the king between two giggling twos
  S(4, 132, 161, "gold", "ride"),    // the flight through the hall of other orders
  S(5, 161, 191, "gold", "board"),   // NO MATCH
  S(6, 191, 213, "rose", "close"),   // the tiger's grin gets smaller
  S(7, 213, 265, "gold", "steps"),   // 52 cards change places on the steps
  S(8, 265, 323, "gold", "scale"),   // ATOMS against the range of card stacks
  S(9, 323, 343, "space", "moon"),   // past the moon
  S(10, 343, 410, "gold", "rows"),   // everybody alive shuffles
  S(11, 410, 447, "space", "bang"),  // the big bang, the beards
  S(12, 447, 484, "space", "bar"),   // 0%
  S(13, 484, 523, "rose", "cabin"),  // he loses the game
  S(14, 523, 572, "space", "sky"),   // the universe looks down at the table
  S(15, 572, 625, "rose", "macro"),  // the messy little pile
  S(16, 625, TOTAL, "gold", "deck"), // THE LAST LAUGH = frame 0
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
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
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
const PN: Place[] = ["deck", "fold", "march", "ride", "board", "close", "steps", "scale", "moon", "rows", "bang", "bar", "cabin", "sky", "macro"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 40, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
/** the deck's clock runs through frame 0 (-35 .. 41) */
export const gR = (f: number) => (f >= 625 ? f - TOTAL : f);
const T = k1;
const wob = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);

// ================================================================ THE CARDS ================================================================
export type Mouth = "smile" | "grin" | "o" | "flat" | "wobble" | "tight" | "frown" | "bliss";
/** 1 = one card width (s, m); p = its middle; fl = how open it stands (1 = facing us, 0 = edge on); back = its back is shown; suit: 0 red diamond, 1 blue star, 2 orange square, 3 green zigzag */
export type CardC = { key: string; p: V3; z: number; s: number; roll: number; sq: number; fl: number; back: boolean; rank: string; suit: number; look: [number, number]; lid: number; mouth: Mouth; brow: number; happy: number; blush: number; crown: number; cap: number };
export const CARD_H = 1.12;
const CC = (key: string, p: V3, s: number, rank: string, suit: number, o: Partial<CardC> = {}): CardC => ({ key, p, z: 0.2, s, roll: 0, sq: 0, fl: 1, back: false, rank, suit, look: [0, 0], lid: 0.08, mouth: "smile", brow: 0, happy: 0, blush: 1, crown: rank === "K" ? 1 : 0, cap: 0, ...o });
/** the pile's own order (the king last) */
const ORD: [string, number][] = [["4", 0], ["7", 1], ["2", 2], ["5", 3], ["8", 0], ["3", 1], ["5", 2], ["2", 3], ["7", 0], ["4", 1], ["K", 0]];
/** THE HEAP: [x, y (card widths, from the table), roll, depth]: a crooked boxy pile; the last one = the top */
type Slot = [number, number, number, number];
const HEAP: Slot[] = [[-1.42, 0.56, 1.42, 0], [1.44, 0.55, 1.72, 0], [-0.45, 0.8, -0.55, -1], [0.52, 0.86, 0.6, -1], [-0.95, 0.6, 0.24, 2], [0.95, 0.6, -0.3, 2], [0.02, 0.55, -0.12, 3], [-0.62, 1.38, -0.32, 1], [0.6, 1.4, 0.26, 1], [0.02, 1.5, 0.08, 0], [0.0, 2.32, 0.06, 1]];
const HEAP2: Slot[] = [[1.44, 0.55, -1.42, 0], [-1.4, 0.56, -1.7, 0], [0.5, 0.82, 0.5, -1], [-0.48, 0.84, -0.6, -1], [0.98, 0.6, 0.3, 2], [-0.02, 1.52, -0.2, 1], [-0.66, 1.4, 0.3, 1], [0.64, 1.36, -0.34, 1], [0.02, 2.24, 0.14, 0], [-0.98, 0.62, -0.22, 2], [0.0, 0.53, Math.PI, 3]];
const heapP = (pl: Place, x: number, s: number, q: Slot, i: number): [V3, number, number] => [at0(pl, x + q[0] * s, q[1] * s), q[2], 0.2 + 0.012 * q[3] + 0.0012 * i];
/** little signs of life in a heap: everybody blinks and breathes at his own time */
const live = (c: CardC, f: number, i: number) => { c.sq += 0.018 * wob(f, 0.28, i * 1.7); c.lid = Math.max(c.lid, lidEnv(((f + i * 13) % 47), 20, 1, 1, 1.5)); };
const heapOf = (pl: Place, x: number, s: number, H: Slot[], f: number, fn?: (c: CardC, i: number) => void, y0 = 0): CardC[] => ORD.map(([r, u], i) => { const [p, roll, z] = heapP(pl, x, s, H[i], i), c = CC("c" + i, at(p, 0, y0, 0), s, r, u, { roll, z, mouth: i % 3 === 0 ? "o" : i % 3 === 1 ? "smile" : "grin", look: [0.5 * wob(i, 2.1), 0.2] }); live(c, f, i); fn?.(c, i); return c; });

/** the neat pile and its ring in the hook (g 0 .. 41); the heap and the new heap in the last laugh (g -35 .. -1) */
const NEAT_H = 0.18, NEAT_W = 0.44, KS = 0.2;
const RING_T = (i: number) => 13 + 1.35 * i;
const deckCards = (g: number): CardC[] => {
  const out: CardC[] = [], kr = NEAT_H + 0.5 * CARD_H * KS;
  if (g >= 0) {
    for (let i = 0; i < 10; i++) { const a = g - RING_T(i); if (a < 0) continue; const u = clamp01(a / 6.5), th = -Math.PI / 2 + 0.245 * Math.max(0, a - 5.5), y = 0.2 + 0.83 * (1 - (1 - u) ** 2), rx = 0.66, ry = 0.135; const X = u < 1 ? 0.02 * wob(i, 3) : rx * Math.cos(th), Y = u < 1 ? y : 1.165 + ry * Math.sin(th); out.push(CC("c" + i, at0("deck", X, Y), 0.19 * (0.8 + 0.2 * u) * (1 - 0.1 * Math.sin(th) * (u >= 1 ? 1 : 0)), ORD[i][0], ORD[i][1], { z: u < 1 ? 0.21 : -0.12 - 0.05 * Math.sin(th) - 0.001 * i, fl: smooth(a / 4) * 0.9 + 0.1, roll: u < 1 ? 0 : 0.25 * Math.cos(th) + 0.1 * wob(g, 0.5, i), mouth: i % 2 ? "o" : "grin", happy: i % 3 === 2 ? 1 : 0, look: [0.8 * Math.cos(th), 0.2] })); }
    // the king: proud, then thrown up into the middle of the ring, then upside down
    const b = g - BEAT.burst, up = b < 0 ? 0 : 0.86 * (1 - (1 - clamp01(b / 8)) ** 2), sh = T(g, [[0, NEAT_H], [13, NEAT_H], [28, 0.02]]), k = CC("king", at0("deck", 0.004 * wob(g, 1.9) * (g > 3 && g < 23 ? 1 : 0), (b < 0 ? sh + 0.5 * CARD_H * KS : 0.02 + 0.5 * CARD_H * KS + up)), KS + 0.03 * smooth(b / 8), "K", 0, { z: 0.22, mouth: g < 9 ? "smile" : b < 0 ? "wobble" : "o", happy: g < 7 ? 1 : 0, look: [0, g < 14 ? 0 : 0.9], brow: g > 8 ? 1.3 : 0, roll: b > 5 ? Math.PI * whip(g, 28, 9, 0.08, 0.12) : 0.05 * wob(g, 1.3) * (g > 5 && g < 23 ? 1 : 0) }); k.sq = b < 0 ? 0.05 * wob(g, 1.1) * smooth((g - 3) / 4) : ring(g, BEAT.burst, 0.18, 4, 0.8); out.push(k); return out;
  }
  const f = g + TOTAL, s = 0.2, br = f - BEAT.breeze, j = f - BEAT.jump16;
  ORD.forEach(([r, u], i) => {
    const [A, ra, za] = heapP("deck", 0, s, HEAP[i], i), [B, rb, zb] = heapP("deck", 0, s, HEAP2[i], i), K = i === 10, d = K ? 0 : 0.25 * (i % 4), w = smooth((br - d) / 6), c = CC(K ? "king" : "c" + i, [...A], s, r, u, { roll: ra, z: za, mouth: i % 2 ? "smile" : "grin", look: [0, -0.5] });
    if (K) { c.happy = br < 0 && f > 626 ? 1 : 0; c.mouth = br < 0 ? "grin" : f < 645 ? "o" : "frown"; c.brow = br > 0 ? 1.3 : 0.5; }
    if (br > -4 && br < 0) { c.roll += 0.09 * wob(f, 1.6, i) ; c.look = [-0.9, -0.2]; }
    if (br > 0) { c.p = [A[0] + (B[0] - A[0]) * w + 0.1 * Math.sin(w * Math.PI) * (1 - 2 * (i % 2)), A[1] + (B[1] - A[1]) * w + (0.14 + 0.04 * (i % 3)) * Math.sin(w * Math.PI), 0]; c.roll = ra + (rb - ra) * w; c.z = w > 0.5 ? zb : za; c.look = [0.4, 0]; if (w > 0 && w < 1 && !K) c.mouth = "o"; c.sq = ring(f, BEAT.flop - 1 + (i % 3) * 0.4, -0.12, 3, 0.9); }
    if (j > 0) { const dl = K ? 2.6 : 0.16 * i, t = clamp01((j - dl) / (K ? 4.6 : 3.8)), y1 = K ? kr : 0.03 + 0.014 * i, B1 = c.p; c.p = [B1[0] * (1 - smooth(t)), B1[1] + (y1 - B1[1]) * t + (K ? 0.42 : 0.24) * 4 * t * (1 - t) * 0.6, 0]; c.roll = rb + ((K ? 2 * Math.PI : 0) - rb) * smooth(t); c.fl = K ? 1 : 1 - 0.95 * smooth((t - 0.45) / 0.5); c.sq = K ? ring(f, BEAT.neat, -0.14, 2.2, 0.9) : 0; if (K) { c.z = 0.22; c.s = s; c.mouth = t > 0.8 ? "smile" : "o"; c.happy = f >= 657 ? 1 : 0; c.brow = 0; c.look = [0, 0]; } if (!K && t >= 1) return; }
    out.push(c);
  });
  return out;
};
export const cardsAt = (f: number): CardC[] => {
  const id = shotAt(f).id; if (id === 1 || id === 16) return deckCards(gR(f));
  if (id === 2) { const s = 0.185; return heapOf("fold", -0.3, s, HEAP, f, (c, i) => { const K = i === 10, L = K ? BEAT.kingLands : BEAT.land2 + 1.05 * i, d = L - f, sl = i === 10 ? 0.05 : 0; if (d > 0) { c.p[1] = Math.min(1.1 - 0.05 * (i % 3), c.p[1] + 0.012 * d * d + 0.05 * d); c.roll += (i % 2 ? 1 : -1) * 0.13 * d; c.mouth = "o"; } c.sq += ring(f, L, -0.2, 3, 0.9) + (f > BEAT.sign ? ring(f, BEAT.sign + 0.4 * i, 0.09, 5, 0.8) : 0); if (K) { c.roll = Math.PI + 0.16 + (d > 0 ? -0.2 * d : swing(f, L, 0.16, 7, 0.5)); c.p[1] -= sl; c.mouth = f > 72 ? "tight" : "o"; c.brow = 1; c.look = [0.6 * wob(f, 0.4), 0]; } else if (f > BEAT.sign) { c.mouth = i % 2 ? "grin" : "o"; c.look = [0, -0.9]; c.happy = i % 3 === 1 ? 1 : 0; } }); }
  if (id === 3) { const M: [string, number][] = [["7", 2], ["4", 3], ["5", 0], ["8", 1], ["2", 1], ["K", 0], ["2", 2], ["3", 3], ["7", 0], ["5", 1]], s = 0.42, dx = 0.476, x0 = T(f, [[90, 1.0], [91, 0.955], [BEAT.marchStop - 5, 0.13], [BEAT.marchStop, 0]]), X = f < 104 ? 1.02 - 0.0575 * (f - 90) : (1.02 - 0.0575 * 14) * (1 - smooth((f - 104) / 5.5)), out: CardC[] = []; void x0;
    M.forEach(([r, u], i) => { const x = (i - 5) * dx + X; if (Math.abs(x) > 1.15) return; const K = i === 5, tw = i === 4 || i === 6, go = clamp01((109 - f) / 3), h = 0.05 * Math.abs(Math.sin(f * 0.42 + i * 0.9)) * go, gg = tw && f > BEAT.giggle ? smooth((f - BEAT.giggle) / 3) : 0; const c = CC("m" + i, at0("march", x, 0.5 * CARD_H * s + h + 0.012 * gg * Math.abs(wob(f, 1.25, i))), s, r, u, { z: 0.02 + 0.002 * i, roll: 0.07 * wob(f, 0.42, i * 0.9) * go + gg * (i === 4 ? 1 : -1) * (0.05 + 0.03 * wob(f, 1.25)), mouth: tw ? "grin" : i % 3 ? "smile" : "o", look: [-0.7 * go, 0], cap: 0 }); live(c, f, i); c.sq += gg * 0.045 * wob(f, 1.25, i); if (tw && gg > 0.5) { c.happy = 1; c.blush = 1.6; } if (K) { c.mouth = f < 111 ? "smile" : f < BEAT.kingHuff ? "flat" : "frown"; c.look = [T(f, [[108, -0.5], [112, 0], [113, 0], [BEAT.kingL + 1, -0.95], [119, -0.95], [BEAT.kingR + 1, 0.95], [125, 0.95], [127, 0]]), 0]; c.brow = T(f, [[110, 0.3], [114, 1.3], [125, 1.3], [128, -0.9]]); c.lid = Math.max(c.lid, T(f, [[125, 0], [128, 0.42]])); c.sq += ring(f, BEAT.kingHuff, 0.07, 5, 0.7) - 0.035 * smooth((f - 111) / 4) * (f < 126 ? 1 : 0); } out.push(c); });
    // the upper shelf walks the other way
    for (let i = 0; i < 9; i++) { const x = (((i * 0.33 + 0.021 * (f - 90)) % 2.97) + 2.97) % 2.97 - 1.48; if (Math.abs(x) > 1.05) continue; const [r, u] = ORD[i % 10], c = CC("u" + i, at0("march", x, 0.905 + 0.5 * CARD_H * 0.25 + 0.03 * Math.abs(Math.sin(f * 0.4 + i))), 0.25, r, (u + 1) % 4, { z: -0.5, roll: 0.07 * wob(f, 0.4, i), look: [0.7, 0.3], mouth: i % 2 ? "smile" : "flat" }); live(c, f, i + 3); out.push(c); } return out; }
  if (id === 4) { const jb = cartAt(f); return heapOf("ride", 0.33, 0.16, HEAP, f, (c, i) => { const K = i === 10, h = 0.018 * Math.abs(wob(f, 0.8, i * 0.6)) + 0.5 * jb * (0.6 + 0.1 * (i % 4)); c.p[1] += h + jb; c.roll += 0.05 * wob(f, 0.75, i); c.look = [0.9 * wob(f, 0.55, i * 0.2), -0.1]; c.mouth = i % 2 ? "o" : "grin"; if (K) { c.roll = Math.PI + 0.2 * wob(f, 0.5); c.p[1] += 0.5 * jb; c.mouth = "wobble"; c.brow = 1.3; } }); }
  if (id === 5) return heapOf("board", 0.36, 0.17, HEAP2, f, (c, i) => { const h = hopS(f, BEAT.hop5 + 0.6 * (i % 4), 8, 0.05, 2); c.look = [-0.3, -0.9]; c.mouth = f < BEAT.nomatch ? (i % 2 ? "flat" : "o") : "grin"; c.brow = 0.7; if (f > BEAT.nomatch + 2) { c.p[1] += h[0] * (0.7 + 0.5 * HEAP2[i][1]); c.happy = i % 2; } if (i === 10) { c.mouth = "frown"; c.look = [0.8 * wob(f, 0.3), 0.3]; c.happy = 0; c.brow = 1.2; c.p[1] = 0.53 * 0.17; } });
  if (id === 6) { const y0 = T(f, [[191, -0.42], [BEAT.kingHops, -0.42], [198, 0.17], [201, 0]]), [h, q] = hopS(f, 204, 6, 0.06, 2); const c = CC("king", at0("close", 0.44, 0.5 * CARD_H * 0.26 + y0 + h), 0.26, "K", 0, { z: 0.2, look: [T(f, [[191, 0], [199, 0], [202, -0.9], [208, -0.9], [210, 0]]), -0.3], mouth: "grin", brow: 0.8, happy: f > 207 ? 1 : 0 }); c.sq = ring(f, 200, -0.14, 3, 0.9) + q; c.roll = -0.06 + 0.05 * wob(f, 0.6); return [c]; }
  if (id === 7) { const out: CardC[] = [], s = 0.29, R0 = ["K", "2", "3", "4", "5", "7", "8", "2", "4", "3", "7", "5", "8"]; for (let r = 0; r < 4; r++) for (let j = 0; j < 13; j++) { const row = stepRow(r, f), a = f - BEAT.rows7 - 1.5 * r - 0.35 * (12 - j), up = 1 - (1 - clamp01((a + 5) / 8)) ** 2, X = -0.565 + j * 0.0925, mv = stepMove(f), last = j === 12; const c = CC(`s${r}_${j}`, at0("steps", X + mv * (r % 2 ? 0.07 : -0.07) * (1 + 0.02 * j), row * 0.31 + 0.5 * CARD_H * s - 0.42 * (1 - up) + 0.055 * mv * Math.abs(Math.sin(j * 0.5 + r)) + 0.012 * Math.max(0, wob(f, 0.45, -j * 0.55 + r))), s, last ? ["8", "5", "7", "4"][r] : R0[j], r, { z: -0.35 - 0.12 * row + 0.004 * j, roll: 0.03 * wob(j, 1.9, r) + 0.12 * mv * (r % 2 ? 1 : -1), mouth: mv > 0.2 ? "o" : r % 2 ? "grin" : "smile", look: [-0.5, mv > 0.2 ? 0.5 : 0.1], happy: last && f > 233 && f < 240 && r % 2 ? 1 : 0 }); if (last) live(c, f, r * 5); else c.lid = 0.08; out.push(c); } return out; }
  if (id === 9) { const c = CC("king", at0("moon", -0.16, 0.2 + 0.5 * CARD_H * 0.22 + 0.02 * Math.abs(wob(f, 0.5))), 0.22, "K", 0, { z: 0.02, mouth: "grin", happy: f > 333 ? 1 : 0, look: [-0.8, -0.6], roll: 0.05 * wob(f, 0.5) }); return [c]; }
  if (id === 10) { const out: CardC[] = []; BEAT.waves.forEach((a, w) => [-0.92, -0.31, 0.3, 0.92].forEach((x, i) => { const u = (f - a - 0.6 * i) / 15; if (u <= 0 || u >= 1) return; const c = CC(`w${w}${i}`, at0("rows", x + 0.05 * wob(i, 3), 0.4 + 0.86 * 4 * u * (1 - u) - craneAt(f) * 0.05), 0.2, ORD[(i + 3 * w) % 10][0], (i + w) % 4, { z: -0.12 - 0.002 * i, roll: (i % 2 ? 1 : -1) * 0.5 * (u - 0.5), mouth: i % 2 ? "grin" : "o", happy: i % 2 }); out.push(c); })); return out; }
  if (id === 11) { const jt = f < BEAT.bang ? 0.3 * Math.abs(wob(f, 0.4)) * 0.05 : 0, s = 0.17; return heapOf("bang", 0, s, f < BEAT.bang + 4 ? HEAP : HEAP2, f, (c, i) => { const g = f - BEAT.bang, w = Math.sin(clamp01((g - 0.2 * i) / 10) * Math.PI); c.p[1] += jt + 0.17 * w * (0.4 + 0.3 * HEAP[i][1]) * 0.6; c.roll += w * (i % 2 ? 0.5 : -0.5); c.look = [0, -0.9]; c.mouth = "o"; c.brow = 0.8; if (i === 10) c.mouth = "wobble"; }, 0); }
  if (id === 12) { const b = barAt(f)!, tr = f - BEAT.kingTrips, c = CC("king", at0("bar", -0.565 + (tr > 0 ? 0.03 * tr : 0), b.p[1] + 0.13 + 0.5 * CARD_H * 0.2 + 0.02 * Math.abs(wob(f, 0.5)) + (tr > 0 ? 0.03 * Math.sin(clamp01(tr / 5) * Math.PI) : 0)), 0.2, "K", 0, { z: 0.24, mouth: tr > 0 ? "o" : "grin", look: [tr > 0 ? 0.6 : 0.2, 0.8], happy: f > 455 && f < 463 ? 1 : 0, brow: tr > 0 ? 1.4 : 0.4 }); c.roll = tr > 0 ? -0.55 * smooth(tr / 6) : 0.05 * wob(f, 0.5); const out = [c]; [-0.3, 0.3].forEach((x, i) => { const u = ((f - 447 + 8 * i) % 16) / 16; out.push(CC("z" + i + Math.floor((f - 447 + 8 * i) / 16), at0("bar", x, -0.08 + 0.27 * 4 * u * (1 - u)), 0.19, ORD[i * 3 + 1][0], i + 1, { z: 0.21, roll: (i ? 1 : -1) * 0.5 * (u - 0.5), mouth: "flat", lid: 0.5 })); }); return out; }
  if (id === 13) return heapOf("cabin", 0.0, 0.15, HEAP2, f, (c, i) => { c.look = [-0.9, -0.6]; c.mouth = f < BEAT.crown ? "flat" : "o"; c.brow = 0.8; c.sq += ring(f, BEAT.crown + 0.4 * (i % 4), -0.09, 4, 0.8); if (i === 10) { c.look = [-0.9, 0]; c.mouth = "frown"; c.brow = f > BEAT.crown ? 1.4 : 0; } });
  if (id === 14) return heapOf("sky", 0, 0.2, HEAP2, f, (c, i) => { c.look = [0.2 * wob(i, 2), -0.95]; c.mouth = f < BEAT.gasp ? "o" : i % 2 ? "smile" : "o"; c.brow = 1; c.blush = 1 + 0.8 * smooth((f - BEAT.bow) / 5); c.sq += ring(f, BEAT.bow + 0.4 * (i % 5), 0.06, 5, 0.8); if (i === 10) { c.mouth = "grin"; c.happy = f > 560 ? 1 : 0; } });
  if (id === 15) { const s = 0.235, k = f - BEAT.wobble; return heapOf("macro", 0, s, HEAP2, f, (c, i) => { const ch = hopS(f, BEAT.cheer + 0.7 * (i % 4), 8, 0.035, 2); c.roll += k > 0 ? 0.07 * Math.exp(-k / 9) * wob(f, 0.9, i) : 0; c.p[1] += ch[0] * HEAP2[i][1]; c.look = [i % 2 ? 0.4 : -0.4, T(f, [[572, -0.8], [582, -0.8], [586, 0]])]; c.mouth = f < 580 ? "o" : i % 3 ? "grin" : "smile"; c.happy = f > BEAT.cheer && f < 612 && i % 2 ? 1 : 0; c.blush = 1.4; if (i === 10) kingMacro(c, f, s); }); }
  return [];
};
/** the king in the close-up: squeezed upside down in the front -> he pops out, climbs to the very top, slides down head first on the other side */
const kingMacro = (c: CardC, f: number, s: number) => { const K = [[572, 0, 0.53, Math.PI], [BEAT.kingPops - 3, 0, 0.53, Math.PI], [BEAT.kingPops + 1, 0.0, 1.0, Math.PI * 1.3], [BEAT.cheer - 1, 0.1, 2.9, Math.PI * 2], [BEAT.cheer + 2, 0.04, 2.8, Math.PI * 2], [BEAT.kingSlides, 0.04, 2.8, Math.PI * 2 + 0.05], [BEAT.kingSlides + 3, 0.5, 2.65, Math.PI * 2 + 0.8], [BEAT.kingSlides + 8, 0.92, 1.62, Math.PI * 3 - 0.3], [625, 0.92, 1.6, Math.PI * 3 - 0.24]], q = keys(f, K); c.p = at0("macro", q[0] * s, q[1] * s); c.roll = q[2]; c.z = 0.26; c.happy = f > BEAT.cheer + 1 && f < BEAT.kingSlides - 1 ? 1 : 0; c.mouth = f < BEAT.kingPops ? "wobble" : f < BEAT.kingSlides ? "grin" : f < 620 ? "o" : "smile"; c.brow = f < BEAT.kingPops ? T(f, [[572, 0], [584, -0.9]]) : 0.9; c.look = f < 580 ? [0.7 * wob(f, 0.5), 0] : [0, 0]; c.sq = 0.03 * wob(f, 0.9) * (f > 584 && f < 592 ? 2.4 : 0.4) + ring(f, BEAT.cheer + 2, -0.12, 3, 0.9) + ring(f, BEAT.kingSlides + 8, -0.12, 3, 0.9); c.blush = 1.5; };
/** the four coloured rows on the museum steps change places */
const PERM = [[0, 1, 2, 3], [2, 0, 3, 1], [1, 3, 0, 2]];
const stepRow = (r: number, f: number) => { const a = smooth((f - BEAT.swap1) / 8), b = smooth((f - BEAT.swap2) / 8); return PERM[0][r] + (PERM[1][r] - PERM[0][r]) * a + (PERM[2][r] - PERM[1][r]) * b; };
const stepMove = (f: number) => Math.sin(clamp01((f - BEAT.swap1) / 8) * Math.PI) + Math.sin(clamp01((f - BEAT.swap2) / 8) * Math.PI);

// ================================================================ THE STACKS (the neat pile; the range of card stacks) ================================================================
/** p = the middle of the foot; w x h (m); c = its colours */
export type Stack = { key: string; p: V3; z: number; w: number; h: number; c: number; sq: number };
/** the heights of the range: BEAN's own block first */
export const heightAt = (f: number): number[] => { const st = (h: number[]) => { let v = h[0]; BEAT.grow.forEach((a, i) => { v += (h[i + 1] - h[i]) * whip(f, a, 6, 0.05, 0.12); }); return v; }; return [st([0.2, 0.42, 0.72, 1.0, 1.26, 1.5]), st([0.1, 0.26, 0.5, 0.72, 0.95, 1.12]), st([0.05, 0.2, 0.36, 0.6, 0.72, 0.86])]; };
export const stacksAt = (f: number): Stack[] => {
  const id = shotAt(f).id, g = gR(f);
  if (id === 1 || id === 16) { const h = g >= 0 ? T(g, [[0, NEAT_H], [13, NEAT_H], [26, 0.03], [28, 0]]) : T(g, [[-10, 0], [-9, 0.02], [-4, NEAT_H]]); return h < 0.012 ? [] : [{ key: "neat", p: at0("deck", 0.005 * wob(g, 2.3) * (g > 3 && g < 24 ? 1 : 0), 0), z: 0.19, w: NEAT_W, h, c: 0, sq: g > 0 ? 0.035 * wob(g, 1.1) * smooth((g - 3) / 4) * (g < 13 ? 1 : 0.5) : ring(g, BEAT.neat - TOTAL, -0.1, 2.2, 0.9) }]; }
  if (id === 8) { const [a, b, c] = heightAt(f); return [{ key: "a", p: at0("scale", 0.58, 0), z: -0.04, w: 0.72, h: a, c: 0, sq: 0 }, { key: "b", p: at0("scale", 1.24, 0), z: -0.06, w: 0.58, h: b, c: 1, sq: 0 }, { key: "c", p: at0("scale", 0.02, 0), z: -0.34, w: 0.56, h: c, c: 2, sq: 0 }]; }
  if (id === 9) { const q = f - 323, up = (k: number, d: number) => k * whip(f, 325 + d, 7, 0.05, 0.12); return [{ key: "a", p: at0("moon", 0.32, -0.3), z: -0.02, w: 0.78, h: 0.44, c: 0, sq: 0 }, { key: "b", p: at0("moon", -0.2, -0.3), z: -0.04, w: 0.42, h: 0.5, c: 1, sq: 0 }, { key: "c", p: at0("moon", -0.66, -0.3), z: -0.06, w: 0.56, h: 0.34 + up(0.12, 6) + 0 * q, c: 2, sq: 0 }]; }
  return [];
};
/** how high the lens has craned over the rows 0..1 */
export const craneAt = (f: number) => smooth((f - BEAT.crane[0]) / (BEAT.crane[1] - BEAT.crane[0]));
/** the rows of people behind (r = 1 ..): [line of their table (m), scale] */
export const rowAt = (f: number, r: number): [number, number] => { const s = [1, 0.6, 0.44, 0.34, 0.275, 0.23, 0.2][r], H = 1.62 + 0.4 * craneAt(f); return [H * (1 - s), s]; };
/** how high the cards of row r leap (0..1): three waves run from the front to the horizon */
export const rowHop = (f: number, r: number) => BEAT.waves.reduce((q, a) => { const u = (f - a - 2.4 * r) / 12; return q + (u > 0 && u < 1 ? 4 * u * (1 - u) : 0); }, 0);
/** the museum cart jumps over the joints of the floor (m) */
export const cartAt = (f: number) => 0.012 * Math.abs(wob(f, 0.55)) + BEAT.bumps.reduce((q, a) => q + 0.075 * Math.sin(clamp01((f - a) / 7) * Math.PI), 0);
/** how far the cart has come through the hall (m) */
export const hallRun = (f: number) => 0.34 * (f - 132);

// ================================================================ THE TIGER (middle of the face; seen from the table edge up) ================================================================
export type Tiger = { p: V3; z: number; s: number; sq: number; roll: number; look: [number, number]; lid: number; grin: number; mouth: Mouth; brow: number; smug: number; worry: number; ear: number; blush: number; beard: number; crown: number; crX: number; crR: number; jaw: number };
const T0 = (p: V3, s: number, o: Partial<Tiger> = {}): Tiger => ({ p, z: -0.1, s, sq: 0, roll: 0, look: [0, 0], lid: 0.34, grin: 1, mouth: "grin", brow: 0, smug: 1, worry: 0, ear: 0, blush: 0.8, beard: 0, crown: -1, crX: 0, crR: 0, jaw: 0, ...o });
export const tigerAt = (f: number): Tiger | null => {
  const id = shotAt(f).id, g = gR(f);
  if (id === 1 || id === 16) { const o = T0(at0("deck", 0.44, 0.55 + 0.006 * wob(g, 0.26)), 0.46); 
    if (g >= 0) { o.look = [T(g, [[0, -0.75], [13, -0.75], [17, -0.5], [24, -0.5], [28, -0.3]]), T(g, [[0, 0.2], [13, 0.3], [20, -0.95], [41, -0.95]])]; o.lid = Math.max(T(g, [[0, 0.36], [16, 0.36], [21, 0.02]]), lidEnv(g, 8, 1, 1, 1.5)); o.smug = T(g, [[0, 1], [16, 1], [21, 0]]); o.brow = T(g, [[0, 0], [16, 0], [22, 1.3]]); o.grin = T(g, [[0, 1.1], [18, 1.1], [24, 0.5]]); o.mouth = g < 24 ? "grin" : "o"; o.sq = ring(g, BEAT.burst, -0.09, 4, 0.8) + T(g, [[0, 0.015], [8, 0.03], [16, 0]]); o.roll = T(g, [[0, 0.05], [10, 0.075], [18, 0], [23, -0.02]]); o.ear = ring(g, BEAT.burst, 0.8, 5, 0.7); return o; }
    o.crown = f < BEAT.breeze ? 0 : 0; const br = f - BEAT.breeze; if (br > 0) { o.crown = 0.034 * br + 0.0045 * br * br; o.crX = 0.03 * br + 0.0035 * br * br; o.crR = -0.07 * br; if (br > 15) o.crown = -1; } o.look = [T(f, [[625, -0.8], [635, -0.8], [638, 0.4], [642, 0.4], [BEAT.look16, -0.9], [652, -0.9], [656, -0.75]]), T(f, [[625, 0.35], [635, 0.35], [638, -0.9], [642, -0.9], [BEAT.look16, 0], [652, 0], [656, 0.2]])]; o.lid = Math.max(T(f, [[625, 0.42], [634, 0.42], [637, 0.02], [651, 0.05], [658, 0.36]]), lidEnv(f, 648, 1, 0.6, 1.2)); o.smug = T(f, [[625, 0.4], [634, 0.4], [637, 0], [651, 0], [658, 1]]); o.brow = T(f, [[625, 0], [634, 0], [638, 1.2], [651, 0.8], [658, 0]]); o.worry = T(f, [[625, 0.7], [651, 0.6], [656, 0]]); o.grin = T(f, [[625, 0.2], [651, 0.2], [658, 1.1]]); o.mouth = f < 634 ? "frown" : f < 651 ? "flat" : "grin"; o.roll = T(f, [[625, -0.05], [634, -0.07], [638, 0.05], [648, 0], [659, 0.05]]); o.sq = ring(f, BEAT.breeze + 1, -0.06, 4, 0.8) + T(f, [[650, 0], [659, 0.015]]); o.ear = ring(f, BEAT.breeze, 1, 6, 0.8); return o; }
  if (id === 6) { const o = T0(at0("close", -0.14, 0.62 + 0.006 * wob(f, 0.3)), 0.55, { z: -0.1 }), k = smooth((f - BEAT.grinDrops) / 4); o.look = [T(f, [[191, -0.1], [195, -0.1], [198, 0.9], [207, 0.9], [210, 0]]), T(f, [[191, 0], [198, 0.75], [207, 0.75], [210, 0]])]; o.grin = 1.15 - 0.85 * k; o.mouth = f < BEAT.earDrops ? "grin" : "tight"; o.lid = Math.max(T(f, [[191, 0.36], [197, 0.12], [205, 0.12], [209, 0.5]]), lidEnv(f, 207, 1, 1, 1.4)); o.smug = 1 - k; o.brow = T(f, [[191, 0], [198, 1.3], [206, 1.1], [210, -0.3]]); o.ear = -0.9 * smooth((f - BEAT.earDrops) / 4); o.roll = T(f, [[191, -0.05], [197, 0.05], [205, 0.06], [212, 0]]); o.sq = ring(f, BEAT.grinDrops, -0.05, 4, 0.8) - 0.03 * k; return o; }
  if (id === 8) { const st = BEAT.grow.filter((a) => f >= a + 3).length, o = T0(at0("scale", -0.68, 0.94 + 0.005 * wob(f, 0.25)), 0.52, { z: -0.5 }); o.grin = T(f, [[265, 1.15], [283, 1.1], [286, 0.75], [296, 0.75], [299, 0.42], [305, 0.42], [308, 0.12]]); o.mouth = st > 4 ? "frown" : st > 3 ? "tight" : "grin"; o.look = [T(f, [[265, 0.9], [323, 0.9]]), T(f, [[265, 0.1], [284, -0.1], [297, -0.7], [310, -0.95]])]; o.lid = Math.max(T(f, [[265, 0.38], [283, 0.36], [298, 0.05]]), lidEnv(f, 291, 1, 1, 1.4), lidEnv(f, 315, 1, 1, 1.4)); o.smug = T(f, [[265, 1], [284, 0.9], [299, 0]]); o.brow = T(f, [[265, 0], [284, 0.4], [299, 1.3]]); o.worry = T(f, [[299, 0], [311, 1]]); o.sq = BEAT.grow.reduce((q, a, i) => q + ring(f, a + 4, -0.02 - 0.012 * i, 4, 0.8), 0) - 0.05 * smooth((f - 306) / 6); o.ear = -0.9 * smooth((f - 309) / 5); o.roll = 0.05 * T(f, [[265, -0.6], [284, 0.4], [310, 1]]); return o; }
  if (id === 11) { const o = T0(at0("bang", 0.44, 0.55 + 0.006 * wob(f, 0.26)), 0.46), g2 = f - BEAT.bang; o.look = [g2 > 9 ? T(f, [[438, -0.5], [443, 0]]) : -0.6, T(f, [[410, -0.7], [436, -0.9], [440, 0.6], [445, 0.9]])]; o.lid = Math.max(T(f, [[410, 0.2], [421, 0.05], [428, 0.05], [430, 0.85], [433, 0.7], [436, 0.1]]), lidEnv(f, 418, 1, 1, 1.4)); o.smug = 0; o.brow = T(f, [[410, 0.6], [422, 1.3]]); o.mouth = f < 421 ? "flat" : f < 441 ? "o" : "wobble"; o.grin = 0.4; o.sq = 0.01 * wob(f, 1.3) * smooth((f - 415) / 8) * (g2 < 0 ? 1.6 : 0) + ring(f, BEAT.bang, -0.12, 5, 0.7); o.roll = g2 > 0 ? swing(f, BEAT.bang, 0.12, 8, 0.4) : 0; o.ear = ring(f, BEAT.bang, -1, 6, 0.6); o.beard = beardAt(f); return o; }
  if (id === 13) { const o = T0(at0("cabin", -0.4, 0.6 + 0.008 * wob(f, 0.3)), 0.52), d = f - BEAT.crown, gr = smooth((f - BEAT.grin13) / 4); o.grin = 0.7 + 0.6 * gr; o.look = [T(f, [[484, 0.8], [500, 0.8], [505, 0], [508, 0], [512, 0], [517, 0.8]]), T(f, [[484, 0.1], [500, 0.1], [505, -0.95], [508, -0.95], [512, 0], [523, 0.1]])]; o.lid = Math.max(T(f, [[484, 0.3], [500, 0.4], [505, 0.1], [511, 0.44]]), lidEnv(f, 494, 1, 1, 1.4)); o.crown = f < 500 ? -1 : d < 0 ? 0.0075 * d * d + 0.045 * -d : 0; o.crR = d < 0 ? 0.04 * d : swing(f, BEAT.crown, 0.09, 5, 0.7); o.sq = ring(f, BEAT.crown, -0.13, 4, 0.8) + 0.02 * wob(f, 0.45) * gr; o.roll = T(f, [[484, 0], [490, -0.06], [498, 0.05], [505, 0], [523, 0.03]]); o.ear = ring(f, BEAT.crown, 0.6, 5, 0.8); o.blush = 0.8 + 0.6 * smooth((f - 510) / 5); return o; }
  if (id === 14) { const o = T0(at0("sky", 0.53, 0.55 + 0.006 * wob(f, 0.26)), 0.47); o.crown = 0; o.look = [T(f, [[523, -0.6], [530, -0.1], [545, -0.1], [552, -0.5], [560, -0.85]]), T(f, [[523, -0.3], [530, -0.95], [552, -0.95], [560, 0.35]])]; o.lid = Math.max(T(f, [[523, 0.4], [530, 0.02]]), lidEnv(f, 541, 1, 1, 1.4), lidEnv(f, 566, 1, 1, 1.4)); o.smug = T(f, [[523, 0.8], [531, 0]]); o.brow = T(f, [[523, 0], [532, 1.3]]); o.mouth = f < 529 ? "smile" : f < 559 ? "o" : "frown"; o.grin = 0.3; o.worry = smooth((f - 556) / 5); o.sq = ring(f, 531, -0.07, 4, 0.8) - 0.05 * smooth((f - 556) / 6); o.crR = ring(f, 531, 0.06, 4, 0.8); o.ear = -0.9 * smooth((f - 557) / 5); o.roll = T(f, [[523, 0], [533, -0.05], [560, 0.04]]); return o; }
  return null;
};
/** everybody's beard grows in three jerks 0..1 */
export const beardAt = (f: number) => { const id = shotAt(f).id; return id === 12 ? 1 + 0.05 * wob(f, 0.3) : id === 11 ? BEAT.beards.reduce((q, a, i) => q + [0.38, 0.32, 0.3][i] * whip(f, a, 4, 0, 0.18), 0) : 0; };

// ================================================================ THE SKY PEOPLE (the moon, planets, a star) ================================================================
export type Orb = { key: string; k: "belt" | "star" | "moon" | "red" | "green"; p: V3; z: number; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: Mouth; brow: number; happy: number; blush: number };
const O0 = (key: string, k: Orb["k"], p: V3, s: number, o: Partial<Orb> = {}): Orb => ({ key, k, p, z: -1, s, sq: 0, roll: 0, look: [0, 0.8], lid: 0.05, mouth: "o", brow: 1, happy: 0, blush: 1, ...o });
/** the big bang's glowing block: size (m) */
export const sparkAt = (f: number) => (f >= BEAT.bang ? 0 : T(f, [[410, 0.06], [BEAT.spark, 0.1], [418, 0.09], [BEAT.swell, 0.13], [425, 0.2], [428, 0.05]]));
export const orbsAt = (f: number): Orb[] => {
  const id = shotAt(f).id, out: Orb[] = [];
  if (id === 9) { const y = 1.38 - 0.55 * (1 - (1 - clamp01((f - 323) / 10)) ** 2), o = O0("moon", "moon", at0("moon", -0.44, y + 0.01 * wob(f, 0.2)), 0.52, { z: -0.6 }); o.look = [0.75, T(f, [[323, -0.2], [329, 0], [335, -0.75]])]; o.mouth = f < BEAT.moon ? "smile" : f < 339 ? "o" : "wobble"; o.brow = T(f, [[326, 0.2], [331, 1.4]]); o.lid = T(f, [[323, 0.45], [328, 0.45], [331, 0]]); o.sq = ring(f, BEAT.moon, -0.12, 4, 0.8); o.roll = -0.05 + 0.03 * wob(f, 0.4); return [o]; }
  if (id === 11 && f > BEAT.bang + 1) { const g = f - BEAT.bang - 1; ([["belt", -0.4, 0.27, 0.32, 0], ["green", 0.5, 0.3, 0.27, 1], ["star", 0.1, 0.5, 0.26, 2]] as [Orb["k"], number, number, number, number][]).forEach(([k, x, y, s, i]) => { const u = 1 - Math.exp(-g / 7), o = O0("b" + i, k, at0("bang", x * u + 0.004 * g * Math.sign(x), 1.16 + y * u - 0.12 * (1 - u) + 0.003 * g), s * smooth(g / 5 + 0.15), { z: -1.2 - 0.05 * i, roll: 0.5 * (1 - u) * (i ? 1 : -1) + 0.08 * wob(f, 0.3, i), mouth: "grin", happy: i === 1 ? 1 : 0, look: [0, 0.5], brow: 0.4 }); out.push(o); }); return out; }
  if (id === 15) { ([["star", -0.385, 0.95, 0.19], ["moon", 0.42, 1.04, 0.155]] as [Orb["k"], number, number, number][]).forEach(([k, x, y, s], i) => { const h = hopS(f, BEAT.cheer + 1 + 2 * i, 9, 0.03, 2), o = O0("m" + i, k, at0("macro", x + 0.006 * wob(f, 0.21, i), y + 0.01 * wob(f, 0.26, i * 2) + h[0]), s, { roll: (i ? 1 : -1) * 0.07 + 0.04 * wob(f, 0.2, i) }); o.look = [-x * 1.6, 0.95]; o.mouth = f < BEAT.kingPops ? "smile" : f < BEAT.cheer + 8 ? "o" : "grin"; o.happy = f > BEAT.cheer + 8 && f < BEAT.kingSlides ? 1 : 0; o.lid = Math.max(o.lid, lidEnv(f, 584 + 4 * i, 1, 1, 1.4)); o.blush = 1.4; out.push(o); }); return out; }
  if (id === 14) { ([["belt", -0.4, 1.36, 0.48, -0.08], ["star", 0.1, 1.7, 0.42, 0], ["moon", 0.55, 1.3, 0.46, 0.08], ["red", 0.17, 1.03, 0.26, 0]] as [Orb["k"], number, number, number, number][]).forEach(([k, x, y, s, r], i) => { const a = f - BEAT.planets[i], u = clamp01(a / 11), e = 1 - (1 - u) ** 3, bw = smooth((f - BEAT.bow - 1.2 * i) / 7), o = O0("p" + i, k, at0("sky", (x + 0.4 * (k === "belt" ? 1 : k === "red" ? 2.4 : 0) * (1 - e)) + 0.008 * wob(f, 0.2, i), y + (k === "red" ? 0.1 : 1.5) * (1 - e) + 0.012 * wob(f, 0.23, i * 2) - 0.1 * bw), s * (1 + 0.1 * bw), { z: -1 - 0.06 * i - (k === "star" ? 0.5 : 0) }); if (a < -1) return; o.roll = r + 0.03 * wob(f, 0.17, i) + r * 1.2 * bw; o.look = [-x * 1.3, 0.9]; o.mouth = f < BEAT.gasp + i ? "smile" : f < BEAT.bow + 4 ? "o" : i % 2 ? "o" : "smile"; o.brow = f > BEAT.gasp ? 1.4 : 0.3; o.lid = lidEnv(f, 543 + 3 * i, 1, 1, 1.5); o.sq = ring(f, BEAT.gasp + i, 0.1, 4, 0.8) + ring(f, BEAT.planets[i] + 11, -0.05, 4, 0.8); o.blush = 1 + 0.8 * bw; out.push(o); }); return out; }
  return out;
};

// ================================================================ LABELS, THE BOARD, THE BAR ================================================================
/** k = its size (0 .. 1.1 .. 1); hw / hh = half width / height (m); fy = its height while it flips over (1 = open) */
export type Label = { key: string; p: V3; z: number; k: number; roll: number; lines: [string, number][]; hw: number; hh: number; c: string; bg: [string, string]; fy: number };
const RED: [string, string] = ["#ff5a4a", "#b81e4a"], CRM: [string, string] = ["#fff4dc", "#ffd0a0"];
export const labelsAt = (f: number): Label[] => { const id = shotAt(f).id, out: Label[] = [], hit = (a: number) => T(f, [[a - 3, 0], [a - 0.5, 1.12], [a + 2, 0.96], [a + 4, 1]]);
  if (id === 2 && f > BEAT.sign - 3) out.push({ key: "new", p: at0("fold", -0.31, 1.0), z: 0.05, k: hit(BEAT.sign), roll: -0.04 + ring(f, BEAT.sign, 0.05, 6, 0.6), lines: [["NEW!", 0.2]], hw: 0.29, hh: 0.125, c: "#fff6b0", bg: RED, fy: 1 });
  if (id === 5 && f > BEAT.nomatch - 3) out.push({ key: "nomatch", p: at0("board", 0, 1.22), z: 0.05, k: hit(BEAT.nomatch), roll: -0.035, lines: [["NO MATCH", 0.19]], hw: 0.56, hh: 0.135, c: "#fff6b0", bg: RED, fy: 1 });
  if (id === 7 && f > BEAT.label52 - 3) out.push({ key: "c52", p: at0("steps", 0, 1.5), z: 0.05, k: hit(BEAT.label52), roll: ring(f, BEAT.swap1, 0.03, 5, 0.7), lines: [["52 CARDS", 0.18]], hw: 0.5, hh: 0.125, c: "#c81e5a", bg: CRM, fy: 1 });
  if (id === 8 && f > BEAT.stamp8 - 3) out.push({ key: "atoms", p: at0("scale", -0.72, 0.27), z: 0.05, k: hit(BEAT.stamp8), roll: -0.03, lines: [["ATOMS", 0.24]], hw: 0.5, hh: 0.17, c: "#1c4a9c", bg: CRM, fy: 1 });
  if (id === 15 && f > BEAT.cheer - 3) out.push({ key: "new", p: at0("macro", 0.03, 1.0), z: 0.05, k: hit(BEAT.cheer), roll: -0.03 + 0.02 * wob(f, 0.4), lines: [["NEW!", 0.17]], hw: 0.25, hh: 0.105, c: "#fff6b0", bg: RED, fy: 1 });
  if (id === 16) { const h = f - BEAT.flip, up = smooth((f - 649.5) / 5), fl = h < -3 || h > 3 ? 1 : Math.abs(h) / 3; if (up < 0.99) out.push({ key: "new", p: at0("deck", 0, 1.11 + 1.1 * up * up), z: 0.05, k: 1 + ring(f, BEAT.flip + 3, 0.1, 4, 0.8), roll: 0.02 * wob(f, 0.3), lines: [["NEW!", 0.17]], hw: 0.25, hh: 0.105, c: "#fff6b0", bg: RED, fy: Math.max(0.06, fl) }); }
  return out; };
/** the museum's search board: n = its clock (every tile flips to a new colour), stop = the pile's own row stays */
export const boardAt = (f: number): { p: V3; w: number; h: number; n: number; q: number; sq: number } | null => (shotAt(f).id !== 5 ? null : { p: at0("board", 0, 1.03), w: 1.3, h: 0.58, n: f < BEAT.nomatch - 2 ? Math.floor((f - 161) / 2) : 5, q: f < BEAT.nomatch - 2 ? ((f - 161) % 2) / 2 : 1, sq: ring(f, BEAT.nomatch, -0.05, 4, 0.8) });
/** the huge progress bar: one tiny block */
export const barAt = (f: number): { p: V3; w: number; h: number; k: number; pct: number } | null => (shotAt(f).id !== 12 ? null : { p: at0("bar", 0, 1.22 + 0.006 * wob(f, 0.25) - 0.05 * Math.exp(-(f - 447) / 3)), w: 1.42, h: 0.25, k: T(f, [[452, 0], [455, 1.25], [458, 1]]), pct: f < BEAT.zero - 3 ? 0 : T(f, [[BEAT.zero - 3, 0], [BEAT.zero - 0.5, 1.14], [BEAT.zero + 2, 0.96], [BEAT.zero + 4, 1]]) });
/** big flat square paper bits for the winner */
export const bitsAt = (f: number): { key: string; p: V3; z: number; s: number; roll: number; c: number }[] => { const id = shotAt(f).id, out: { key: string; p: V3; z: number; s: number; roll: number; c: number }[] = []; if (id !== 13) return out; for (let i = 0; i < 12; i++) { const a = f - BEAT.bits - 0.5 * (i % 5); if (a < 0) continue; const x = -0.12 + 0.075 * i + 0.02 * wob(f, 0.3, i), y = 1.95 - 0.055 * a - 0.12 * (i % 4); if (y < 1.12 + 0.1 * (i % 2) && x < 0.02) continue; if (y < 0.95) continue; out.push({ key: "bit" + i, p: at0("cabin", x, y), z: -0.4, s: 0.055 + 0.015 * (i % 3), roll: 0.3 * wob(f, 0.25, i * 2), c: i % 4 }); } return out; };

// ================================================================ THE PEOPLE ================================================================
export type Folk = "bean" | "mia" | "tom";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "mia", "tom"], ALL: Who[] = ["bean", "mia", "tom"];
export const SIZE: Record<Who, number> = { bean: 1, mia: 1, tom: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => (id === 10 || id === 12 ? ALL : [1, 2, 4, 5, 7, 8, 9, 11, 13, 14, 16].includes(id) ? ["bean"] : []);
/** the table hides both arms from the elbow down */
export const deskOf = (id: number) => ![8, 9].includes(id);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => { const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined; if (id === 10 || id === 12) return at0(id === 10 ? "rows" : "bar", w === "bean" ? 0 : w === "mia" ? -0.6 : 0.6, (w === "bean" ? -0.74 : -0.79) - (id === 10 ? 0.04 * craneAt(f) : 0.03)); if (id === 8) return at0("scale", 0.58, heightAt(f)[0]); if (id === 9) return at0("moon", 0.32, 0.14);
  const X: Record<number, [Place, number, number]> = { 1: ["deck", -0.44, -0.75], 16: ["deck", -0.44, -0.75], 2: ["fold", 0.4, -0.73], 4: ["ride", -0.35, -0.74], 5: ["board", -0.42, -0.8], 7: ["steps", -0.04, -0.99], 11: ["bang", -0.44, -0.75], 13: ["cabin", 0.37, -0.72], 14: ["sky", -0.53, -0.76] }, q = X[id]; return at0(q[0], q[1], q[2]); };
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.tremble, 0, "piletrembles", 1), e1(BEAT.lift, 0, "firstcardup", 1), e1(BEAT.burst, 0.9, "PILELEAPS", 1), e1(BEAT.kingFlips, 0, "kingflips", 1),
  ...[0, 3, 6, 9].map((i) => e1(Math.round(BEAT.land2 + 1.05 * i), 0.3, "cardlands" + (i + 1), 2)), ...BEAT.boards.map((f, i) => e1(f, 0, "boardslides" + (i + 1), 2)), e1(BEAT.kingLands, 0.3, "kinglandsupsidedown", 2), e1(BEAT.sign, 1.0, "NEW", 2), e1(BEAT.hop2, 0, "beanhops2", 2),
  e1(BEAT.marchStop, 0.3, "marchstops", 3), e1(BEAT.giggle, 0, "twosgiggle", 3), e1(BEAT.kingL, 0, "kinglooksleft", 3), e1(BEAT.kingR, 0, "kinglooksright", 3), e1(BEAT.kingHuff, 0, "kinghuffs", 3),
  e1(BEAT.ride, 0, "RIDE", 4), ...BEAT.bumps.map((f, i) => e1(f + 7, 0.6, "cartbump" + (i + 1), 4)),
  ...[161, 163, 165, 167, 169].map((f, i) => e1(f, 0, "flap" + (i + 1), 5)), e1(BEAT.nomatch, 1.1, "NOMATCH", 5), e1(BEAT.hop5, 0, "allhop", 5),
  e1(BEAT.kingHops, 0, "kinghopsup", 6), e1(200, 0.25, "kingstands", 6), e1(BEAT.grinDrops, 0, "grinshrinks", 6), e1(BEAT.earDrops, 0, "eardrops", 6),
  ...[0, 1, 2, 3].map((i) => e1(BEAT.rows7 + 2 * i, 0, "rowup" + (i + 1), 7)), e1(BEAT.label52, 0.7, "FIFTYTWO", 7), e1(BEAT.swap1, 0.3, "SWAP1", 7), e1(BEAT.swap2, 0.3, "SWAP2", 7),
  ...BEAT.grow.map((f, i) => e1(f + 5, 0.35 + 0.1 * i, "GROW" + (i + 1), 8)), e1(BEAT.stamp8, 0.8, "ATOMS", 8), e1(BEAT.moon, 0.4, "PASTMOON", 9), e1(BEAT.moonGulp, 0, "moongulps", 9),
  ...BEAT.waves.map((f, i) => e1(f, 0.3, "WAVE" + (i + 1), 10)), e1(BEAT.crane[0], 0, "crane", 10),
  e1(BEAT.spark, 0, "spark", 11), e1(BEAT.swell, 0, "swells", 11), e1(BEAT.bang, 1.6, "BIGBANG", 11), ...BEAT.beards.map((f, i) => e1(f, 0, "beard" + (i + 1), 11)),
  e1(455, 0.3, "ONEBLOCK", 12), e1(BEAT.zero, 0.9, "ZERO", 12), e1(BEAT.kingTrips, 0, "kingtrips", 12),
  e1(BEAT.grin13, 0, "tigergrins", 13), e1(BEAT.sinks, 0, "beansinks", 13), e1(BEAT.crown, 1.0, "CROWN", 13), e1(BEAT.bits, 0, "paperbits", 13),
  e1(BEAT.awning[0], 0, "AWNING", 14), ...BEAT.planets.map((f, i) => e1(f + 8, 0.25, "planet" + (i + 1), 14)), e1(BEAT.gasp, 0, "gasp", 14), e1(BEAT.bow, 0, "ALLBOW", 14),
  e1(BEAT.wobble, 0, "pilewobbles", 15), e1(BEAT.kingPops, 0.2, "kingpops", 15), e1(BEAT.cheer, 0.9, "PILE", 15), e1(BEAT.kingSlides, 0, "kingslides", 15), e1(BEAT.kingSlides + 8, 0.3, "kingstuck", 15),
  e1(BEAT.top16, 0, "kingontop", 16), e1(BEAT.breeze, 0, "BREEZE", 16), e1(BEAT.flop, 0.6, "FLOP", 16), e1(BEAT.flip, 0.3, "NEWAGAIN", 16), e1(BEAT.look16, 0, "lookateachother", 16), e1(BEAT.jump16, 0, "pilejumps", 16), e1(BEAT.neat, 0.4, "NEATPILE", 16),
];
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); if (s.id === 11) return ["space", "gold", smooth((f - BEAT.bang) / 3)]; return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, f: number): number => (shotAt(f).id === 11 && f < BEAT.bang ? 0.18 : 0);
export const warmOf = (_w: Who, _f: number): number => 0;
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
/** THE HOOK (g 0 .. 41) and THE LAST LAUGH (g -35 .. -1) as he lives them */
const hookBean = (o: Pose, g: number) => {
  o.turn = T(g, [[-35, 0.32], [-25, 0.32], [-21, 0.1], [-17, 0.12], [-14, 0.42], [-9, 0.42], [-5, 0.32], [12, 0.34], [18, 0.22], [24, 0.12], [41, 0.2]]); o.pitch = T(g, [[-35, 0.15], [-26, 0.15], [-22, -0.3], [-18, 0.05], [-5, 0.12], [12, 0.14], [22, -0.25], [28, -0.5], [41, -0.5]]);
  o.look = [T(g, [[-35, 0.85], [-25, 0.85], [-22, 0.1], [-18, 0.8], [-15, 0.95], [-9, 0.95], [-6, 0.8], [15, 0.85], [22, 0.5], [30, 0.45], [36, 0.8], [41, 0.7]]), T(g, [[-35, 0.4], [-25, 0.4], [-22, -0.6], [-18, 0.4], [-15, 0], [-9, 0], [-6, 0.45], [14, 0.5], [21, -0.7], [28, -0.95], [41, -0.95]])];
  o.eyeK = T(g, [[-35, 0.5], [-26, 0.5], [-23, 1], [-15, 0.7], [-9, 0.7], [-5, 1.05], [0, 1.05], [11, 1], [20, 1.05], [24, 1.3], [41, 1]]); o.pupil = 1 - 0.18 * o.eyeK; o.mouth = g < -26 ? "smile" : g < -15 ? "o" : g < -9 ? "wobble" : g < 17 ? "grin" : "o"; o.mk = g >= -9 && g < 17 ? 1.35 : g > 22 && g < 33 ? 1.5 : 1.05; o.brow = 7 + 7 * o.eyeK; o.worry = T(g, [[-26, 0], [-22, 4], [-9, 4], [-5, 0]]); o.blush = 1.15;
  o.bend = T(g, [[-35, 0.02], [-26, 0.03], [-23, -0.05], [-16, 0], [-6, 0.02], [0, 0.03], [12, 0.045], [20, 0.01], [25, -0.06], [32, -0.02], [41, -0.02]]); o.tilt = T(g, [[-35, 0.04], [-26, 0.05], [-22, -0.06], [-16, 0.02], [-6, -0.02], [0, -0.05], [12, -0.06], [20, 0], [25, -0.07], [41, 0.02]]); lids(o, Math.max(lidEnv(g, 7, 1, 0.5, 1.2), lidEnv(g, 36, 1, 0.6, 1.4), lidEnv(g, -12, 1, 0.5, 1.2), lidEnv(g, -29, 1, 0.5, 1.2)));
  if (g > 0) jmp(o, g, BEAT.burst, 9, 0.045); if (g > 21) o.hatY = 0.06 * Math.sin(clamp01((g - 23) / 11) * Math.PI); if (g < 0) { const b = g + 26; if (b > 0) { o.hatY = 0.05 * Math.sin(clamp01(b / 9) * Math.PI); o.hatR = 0.14 * Math.sin(clamp01(b / 9) * Math.PI); } jmp(o, g, -11, 7, 0.02); }
  o.sq += 0.012 * Math.sin(g * 1.2) * win(g, 1, 14, 2, 3) + T(g, [[-6, 0], [0, -0.015], [12, -0.035], [19, 0.03], [24, 0]]) + 0.004 * Math.sin(g * 0.27); o.shrug = 0.025 * win(g, 1, 20, 3, 5) + 0.015 * win(g, 22, 34, 3, 6);
};
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; if (id === 1 || id === 16) { hookBean(o, gR(f)); return o; }
  const bl = (...q: number[]) => lids(o, Math.max(...q.map((a) => lidEnv(f, a, 1, 0.6, 1.4)))), eyes = () => { o.pupil = 1 - 0.18 * o.eyeK; o.brow = 6 + 7 * o.eyeK; };
  o.sq = 0.006 * wob(f, 0.27);
  if (id === 2) { o.turn = T(f, [[42, -0.38], [64, -0.36], [68, -0.2], [80, -0.05], [90, -0.15]]); o.look = [T(f, [[42, -0.8], [64, -0.85], [67, -0.6], [74, -0.6], [78, 0.3], [86, 0.3]]), T(f, [[42, -0.9], [47, 0.4], [62, 0.5], [67, -0.7], [74, -0.6], [80, -0.5]])]; o.eyeK = T(f, [[42, 0.8], [52, 0.7], [66, 1], [70, 1.25], [84, 0.9]]); eyes(); o.mouth = f < 50 ? "o" : f < 62 ? "wobble" : f < 72 ? "o" : "grin"; o.mk = f > 71 ? 1.4 : 1.1; o.worry = T(f, [[42, 0], [50, 5], [66, 0]]); o.bend = T(f, [[42, 0.05], [52, -0.04], [64, -0.05], [68, 0.05], [80, 0]]); o.tilt = T(f, [[42, 0], [52, -0.05], [68, 0.05], [80, -0.03]]); o.sq += ring(f, 48, -0.03, 5, 0.9); jmp(o, f, BEAT.sign, 8, 0.05); jmp(o, f, BEAT.hop2 + 2, 8, 0.04); if (f > BEAT.sign) o.hatY = 0.06 * Math.sin(clamp01((f - BEAT.sign) / 11) * Math.PI); o.shrug = 0.02 * win(f, 68, 88, 3, 6); bl(57, 82); return o; }
  if (id === 4) { const b = cartAt(f); o.hop = b; o.turn = T(f, [[132, -0.3], [138, -0.35], [142, 0.25], [149, 0.3], [153, -0.3], [161, -0.2]]); o.look = [T(f, [[132, -0.9], [138, -0.9], [142, 0.9], [149, 0.9], [153, -0.9], [161, -0.7]]), T(f, [[132, -0.3], [161, -0.25]])]; o.eyeK = 1 + 0.15 * wob(f, 0.6); eyes(); o.mouth = f < 141 ? "grin" : f < 151 ? "o" : "grin"; o.mk = 1.35; o.lean = 0.035 * wob(f, 0.4); o.tilt = -0.06 * wob(f, 0.4, 0.5); o.sq += BEAT.bumps.reduce((q, a) => q + ring(f, a + 7, -0.06, 4, 0.9), 0); o.hatY = 0.045 * BEAT.bumps.reduce((q, a) => q + Math.sin(clamp01((f - a - 3) / 8) * Math.PI), 0) + 0.008 * Math.abs(wob(f, 1.1)); bl(146); return o; }
  if (id === 5) { const n = f - BEAT.nomatch; o.turn = T(f, [[161, 0.1], [171, 0.12], [175, 0], [184, 0.3], [191, 0.3]]); o.pitch = T(f, [[161, -0.4], [180, -0.4], [185, 0]]); o.look = [T(f, [[161, 0.3], [180, 0.35], [184, 0.9], [191, 0.9]]), T(f, [[161, -0.95], [179, -0.95], [184, 0.4]])]; o.eyeK = T(f, [[161, 0.8], [171, 0.9], [174, 1.3], [186, 1]]); eyes(); o.mouth = n < 0 ? "purse" : f < 181 ? "o" : "grin"; o.mk = 1.35; o.sq += -0.03 * smooth((f - 163) / 6) * (n < 0 ? 1 : 0) + 0.01 * wob(f, 1.2) * (n < 0 ? 1 : 0); jmp(o, f, BEAT.nomatch, 8, 0.05); jmp(o, f, 183, 7, 0.03); if (n > 0) o.hatY = 0.055 * Math.sin(clamp01(n / 11) * Math.PI); o.tilt = T(f, [[161, 0.04], [172, 0.06], [175, -0.05], [186, 0.03]]); bl(168, 188); return o; }
  if (id === 7) { const m = stepMove(f); o.turn = T(f, [[213, 0.3], [222, 0.3], [226, 0.05], [243, 0.1], [247, 0.35], [265, 0.3]]); o.look = [T(f, [[213, 0.8], [222, 0.8], [226, 0.3], [242, 0.3], [247, 0.9], [265, 0.8]]) , T(f, [[213, 0.4], [221, -0.6], [227, -0.95], [240, -0.95], [246, 0], [252, -0.5], [258, 0.2], [265, -0.3]])]; o.pitch = T(f, [[213, 0], [224, -0.35], [241, -0.35], [246, 0]]); o.eyeK = T(f, [[213, 0.7], [224, 1.1], [240, 0.7], [246, 1.25], [265, 1.05]]); eyes(); o.mouth = f < 222 ? "smile" : f < 234 ? "o" : f < 244 ? "grin" : "o"; o.mk = 1.25; o.sq += ring(f, BEAT.label52, -0.05, 4, 0.8) - 0.045 * m; o.lean = 0.02 * m; o.tilt = 0.05 * wob(f, 0.2) ; jmp(o, f, BEAT.label52, 7, 0.03); o.hatY = 0.035 * Math.min(1, m); o.shrug = 0.02 * m; bl(219, 238, 262); return o; }
  if (id === 8) { const i = BEAT.grow.filter((a) => f >= a - 2).length; o.turn = T(f, [[265, -0.25], [278, -0.2], [282, 0], [300, -0.2], [311, -0.35]]); o.look = [T(f, [[265, -0.8], [276, -0.7], [282, -0.2], [300, -0.6], [323, -0.8]]), T(f, [[265, 0], [276, 0.3], [288, 0.6], [323, 0.9]])]; o.eyeK = 0.7 + 0.1 * i; eyes(); o.mouth = f < 275 ? "smile" : i % 2 ? "o" : "grin"; o.mk = 1.3; o.sq += BEAT.grow.reduce((q, a) => q + ring(f, a + 5, -0.07, 4, 0.8), 0); o.hop = BEAT.grow.reduce((q, a) => q + 0.05 * Math.sin(clamp01((f - a - 3) / 6) * Math.PI), 0); o.hatY = BEAT.grow.reduce((q, a) => q + 0.05 * Math.sin(clamp01((f - a - 4) / 8) * Math.PI), 0); o.aR = [0.012 * wob(f, 0.8), 0.02]; o.aL = [-0.012 * wob(f, 0.8), 0.02]; o.lean = 0.02 * wob(f, 0.33); bl(270, 300, 317); return o; }
  if (id === 9) { o.turn = T(f, [[323, -0.1], [328, -0.3], [343, -0.32]]); o.look = [T(f, [[323, 0], [328, -0.85], [343, -0.85]]), T(f, [[323, 0.7], [329, 0.1], [343, 0.15]])]; o.eyeK = 1; eyes(); o.mouth = f < 331 ? "o" : "grin"; o.mk = 1.35; jmp(o, f, 331, 8, 0.05); o.hatY = 0.05 * Math.sin(clamp01((f - 332) / 9) * Math.PI); o.aR = [0.01, 0.02]; o.aL = [0.01, 0.02]; o.sq += ring(f, 324, -0.05, 4, 0.8); bl(326); return o; }
  if (id === 10) { const w = BEAT.waves.reduce((q, a) => q + ring(f, a, -0.05, 3.5, 0.8), 0); o.turn = T(f, [[343, -0.05], [349, -0.3], [355, 0.3], [361, 0.1], [380, 0], [398, -0.2]]); o.look = [T(f, [[343, 0], [349, -0.9], [354, -0.9], [358, 0.9], [361, 0.3], [380, 0]]), T(f, [[343, 0.1], [360, 0], [366, -0.9], [380, -0.9], [386, -0.3], [394, -0.95], [404, -0.6]])]; o.eyeK = T(f, [[343, 0.5], [360, 0.7], [365, 1.1], [410, 0.95]]); eyes(); o.mouth = f < 361 ? "smile" : (f - 361) % 15 < 8 ? "o" : "grin"; o.mk = 1.25; o.sq += w; o.shrug = 0.025 * BEAT.waves.reduce((q, a) => q + win(f, a - 2, a + 9, 2, 5), 0); BEAT.waves.forEach((a) => jmp(o, f, a, 7, 0.025)); o.tilt = 0.04 * wob(f, 0.21); bl(352, 371, 398); return o; }
  if (id === 11) { const g = f - BEAT.bang; o.turn = T(f, [[410, 0.2], [428, 0.22], [433, -0.05], [440, 0.05], [447, 0.3]]); o.pitch = T(f, [[410, -0.4], [430, -0.45], [438, 0]]); o.look = [T(f, [[410, 0.7], [428, 0.7], [434, 0], [441, 0], [445, 0.8]]), T(f, [[410, -0.8], [433, -0.95], [437, 0.9], [442, 0.9], [446, 0.2]])]; o.eyeK = T(f, [[410, 0.5], [421, 0.9], [427, 1.1], [430, 0.6], [435, 1.2]]); eyes(); o.mouth = f < 420 ? "purse" : f < 441 ? "o" : "wobble"; o.mk = 1.25; lids(o, Math.max(T(f, [[428, 0], [430, 0.9], [433, 0.85], [436, 0]]), lidEnv(f, 416, 1, 0.6, 1.4))); o.sq += 0.012 * wob(f, 1.4) * smooth((f - 416) / 8) * (g < 0 ? 1 : 0) + ring(f, BEAT.bang, -0.1, 5, 0.7) + BEAT.beards.reduce((q, a) => q + ring(f, a + 2, 0.03, 3, 0.9), 0); o.bend = g < 0 ? T(f, [[410, 0], [427, 0.05]]) : T(f, [[429, 0.05], [433, -0.11], [442, -0.02]]); o.blow = g > 0 ? 0.9 * Math.exp(-g / 7) : 0; o.wind = -1; o.fl = f * 0.9; o.hatY = g > 0 ? 0.07 * Math.sin(clamp01(g / 10) * Math.PI) : 0; o.beard = beardAt(f); return o; }
  if (id === 12) { o.beard = beardAt(f); o.turn = T(f, [[447, 0], [455, 0], [463, 0], [470, -0.1], [476, -0.25]]); o.pitch = T(f, [[447, 0], [452, -0.35], [468, -0.4], [474, 0]]); o.look = [T(f, [[447, 0], [451, -0.5], [464, -0.4], [467, 0], [473, 0], [476, -0.8]]), T(f, [[447, 0.2], [452, -0.95], [470, -0.95], [474, 0], [484, 0]])]; o.eyeK = T(f, [[447, 0.3], [453, 0.7], [465, 1.2], [474, 0.5]]); eyes(); o.mouth = f < 463 ? "purse" : f < 473 ? "o" : "wobble"; o.mk = 1.1; o.worry = 6 * smooth((f - 468) / 5); o.sq += ring(f, BEAT.zero, -0.07, 5, 0.7) - 0.04 * smooth((f - 473) / 6); o.hatY = 0.04 * Math.sin(clamp01((f - BEAT.zero) / 9) * Math.PI); lids(o, Math.max(lidEnv(f, 450, 1, 0.6, 1.4), lidEnv(f, 473, 1, 0.8, 1.4), 0.38 * smooth((f - 474) / 4))); return o; }
  if (id === 13) { const s = smooth((f - BEAT.sinks) / 8); o.turn = T(f, [[484, -0.3], [497, -0.25], [505, -0.1], [512, -0.34], [523, -0.3]]); o.look = [T(f, [[484, -0.85], [496, -0.6], [502, 0], [510, 0], [514, -0.85], [523, -0.8]]), T(f, [[484, 0.1], [496, 0.6], [503, 0.9], [510, 0.9], [514, -0.5]])]; o.eyeK = T(f, [[484, 0.8], [497, 0.7], [505, 0.35], [511, 0.75]]); eyes(); o.brow = 4; o.worry = T(f, [[484, 1], [500, 8]]); o.mouth = f < 495 ? "wobble" : "frown"; o.mk = 1.1; lids(o, Math.max(lidEnv(f, 491, 1, 0.6, 1.4), 0.4 * s - 0.15 * smooth((f - 511) / 3))); o.sq += -0.075 * s; o.neck = -0.03 * s; o.bend = -0.06 * s; o.tilt = 0.12 * s; o.hatR = 0.12 * s; o.hatY = -0.012 * s; o.blush = 0.5; o.sq += ring(f, BEAT.crown, -0.035, 4, 0.8); return o; }
  if (id === 14) { o.turn = T(f, [[523, 0.05], [530, 0.12], [545, -0.05], [552, 0.12], [559, 0.28], [572, 0.28]]); o.pitch = T(f, [[523, 0.1], [530, -0.4], [553, -0.4], [560, 0]]); o.look = [T(f, [[523, 0], [530, 0.4], [542, -0.1], [550, 0.3], [560, 0.85]]), T(f, [[523, 0.7], [529, -0.95], [553, -0.95], [560, 0.35]])]; o.eyeK = T(f, [[523, 0.35], [530, 1.2], [550, 1.25], [560, 1.05]]); eyes(); o.mouth = f < 527 ? "frown" : f < 556 ? "o" : "grin"; o.mk = f > 555 ? 1.3 : 1.15; o.sq += T(f, [[523, -0.06], [528, -0.06], [532, 0]]) + ring(f, 531, 0.05, 4, 0.8) + ring(f, BEAT.gasp, 0.03, 4, 0.8); o.tilt = T(f, [[523, 0.1], [531, -0.04], [550, 0.02], [562, -0.04]]); o.blush = 1.1; o.hatY = 0.03 * Math.sin(clamp01((f - 529) / 8) * Math.PI); bl(526, 546, 567); return o; }
  return o;
};
/** the two beside him at the long table: they shuffle too; later with long beards */
const folkAct = (w: Folk, f: number, p: V3): Pose => { const o = P0(p), k = w === "mia" ? 0 : 1, sd = k ? 1 : -1, id = shotAt(f).id; o.sq = 0.007 * wob(f, 0.24, k * 2);
  if (id === 10) { const wv = BEAT.waves.reduce((q, a) => q + ring(f, a + 0.8, -0.05, 3.5, 0.8), 0); o.turn = T(f, [[343, -sd * 0.3], [350 + 4 * k, -sd * 0.3], [355 + 4 * k, 0], [376, -sd * 0.1], [396, sd * 0.2]]); o.look = [T(f, [[343, -sd * 0.9], [351 + 4 * k, -sd * 0.9], [356 + 4 * k, 0], [384, 0], [388, -sd * 0.8], [396, 0]]), T(f, [[343, 0], [360, 0], [366, -0.9], [384, -0.8], [388, 0], [398, -0.8]])]; o.mouth = f < 361 ? "smile" : (f - 361 + 5 * k) % 15 < 8 ? "o" : k ? "grin" : "smile"; o.mk = 1.1; o.eyeK = T(f, [[343, 0.2], [361, 0.4], [366, 0.8]]); o.brow = 6 + 5 * o.eyeK; o.sq += wv; BEAT.waves.forEach((a) => jmp(o, f, a + 1 + k, 7, 0.02)); lids(o, Math.max(lidEnv(f, 348 + 9 * k, 1, 0.8, 1.4), lidEnv(f, 381 + 6 * k, 1, 0.8, 1.4))); o.tilt = 0.04 * wob(f, 0.23, 1 + 2 * k); return o; }
  o.beard = beardAt(f); o.turn = -sd * 0.12; o.look = [T(f, [[447, 0], [452 + k, -0.5], [465, -0.4], [474, 0], [478, -sd * 0.8]]), T(f, [[447, 0.3], [453 + k, -0.9], [471, -0.9], [476, 0]])]; o.mouth = f < 464 ? "flat" : f < 474 ? "o" : "frown"; o.eyeK = T(f, [[447, 0.1], [464, 0.3], [468, 0.8], [476, 0.3]]); o.brow = 4 + 6 * o.eyeK; lids(o, Math.max(T(f, [[447, 0.4], [463, 0.35], [467, 0], [474, 0], [479, 0.42]]), lidEnv(f, 456 + 5 * k, 1, 0.8, 1.4))); o.sq += ring(f, BEAT.zero + 1 + k, -0.05, 5, 0.7) - 0.03 * smooth((f - 475) / 6); o.tilt = sd * 0.04 * smooth((f - 475) / 5) + 0.02 * wob(f, 0.2, k); return o; };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? (who === "bean" ? beanAct(f, p) : folkAct(who, f, p)) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.182];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const CG_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  plum: "#9a3ca8", plumDk: "#5a1c70", mint: "#48cfa6", mintDk: "#1a8478", apr: "#ffa04e", aprDk: "#d85a2c", royal: "#2a5ce4", royalDk: "#17329c", green: "#2faa5c", greenDk: "#126a46", shoe: "#33244c", shoeDk: "#1c1230",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** a level lens: the plane z = 0 is w metres wide in the picture, the point (x, y) of the place stands at the height fy (0 top .. 1), in the middle */
const LV = (f: number, pl: Place, x: number, w: number, ease?: CK["ease"], y = 0, fy = 0.735): CK => { const h = w / 0.5625, d = h / (2 * Math.tan((40 * Math.PI) / 360)), P = PL[pl], cy = P[1] + y + h * (fy - 0.5); return { f, pos: [P[0] + x, cy, d], look: [P[0] + x, cy, 0], fov: 40, roll: 0, ease }; };
export const CAMS: Record<number, CK[]> = {
  1: [LV(0, "deck", 0, 1.46), LV(20, "deck", 0, 1.44, "push"), LV(30, "deck", 0, 1.62, "in"), LV(42, "deck", 0, 1.62, "lin")],
  2: [LV(42, "fold", 0, 1.44), LV(68, "fold", 0, 1.38, "push"), LV(72, "fold", 0, 1.46, "hit"), LV(90, "fold", 0, 1.42, "lin")],
  3: [LV(90, "march", 0, 1.5), LV(110, "march", 0, 1.46, "lin"), LV(132, "march", 0, 1.38, "push")],
  4: [LV(132, "ride", 0, 1.42), LV(161, "ride", 0, 1.36, "lin")],
  5: [LV(161, "board", 0, 1.5), LV(172, "board", 0, 1.46, "push"), LV(177, "board", 0, 1.52, "hit"), LV(191, "board", 0, 1.48, "lin")],
  6: [LV(191, "close", 0, 1.34), LV(213, "close", 0, 1.24, "push")],
  7: [LV(213, "steps", 0, 1.6), LV(265, "steps", 0, 1.5, "push")],
  8: [LV(265, "scale", -0.06, 1.86), LV(BEAT.pull8[0], "scale", -0.06, 1.84, "lin"), LV(BEAT.pull8[1], "scale", -0.04, 2.72, "in"), LV(323, "scale", -0.04, 2.68, "lin")],
  9: [LV(323, "moon", 0, 1.56), LV(343, "moon", 0, 1.48, "push")],
  10: [LV(343, "rows", 0, 1.86), LV(BEAT.crane[0], "rows", 0, 1.84, "lin"), LV(BEAT.crane[1], "rows", 0, 1.98, "in"), LV(410, "rows", 0, 1.94, "lin")],
  11: [LV(410, "bang", 0, 1.52), LV(428, "bang", 0, 1.44, "push"), LV(433, "bang", 0, 1.6, "hit"), LV(447, "bang", 0, 1.56, "lin")],
  12: [LV(447, "bar", 0, 1.82), LV(484, "bar", 0, 1.76, "push")],
  13: [LV(484, "cabin", 0, 1.46), LV(523, "cabin", 0, 1.38, "push")],
  14: [LV(523, "sky", 0, 1.7), LV(572, "sky", 0, 1.68, "push")],
  15: [LV(572, "macro", 0, 1.12), LV(598, "macro", 0, 1.02, "push"), LV(603, "macro", 0, 1.1, "hit"), LV(625, "macro", 0, 1.07, "lin")],
  16: [LV(625, "deck", 0, 1.54), LV(640, "deck", 0, 1.53, "lin"), LV(TOTAL, "deck", 0, 1.46, "in")],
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
