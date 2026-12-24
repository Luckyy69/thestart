// "Watched" (EASY UNTIL SOMEONE WATCHES). Explicit monitoring: a skill that runs by itself gets worse the moment we watch ourselves doing it. Bean Stories short, timed to words.ts.
// TOTAL 812 frames (27.07 s); the mix is exactly MIX_SAMPLES = 1299200 samples at 48 kHz.
//
// THE PICTURE IDEA: THE EMPTY CIRCUS. BEAN balances a tower of twelve gift boxes on his cap, bored, eyes shut. ONE square pigeon sits down on the front row and stares. The tower IS his nerves: as soon as somebody looks it sways, box by box.
//   RUNNING JOKE: the pigeon only stares.   LAST LAUGH: it leaves, he breathes out, the tower is perfect again ... and the whole circus is full of pigeons, all heads turn to him in one movement; the tower tips, and out of the falling boxes we are back at frame 0.
// ONE TABLE: SHOTS / CUTS / viewsAt, nerveAt, swayAt, BOXES, dropOf, tipAt, CUBES, FALLS, BACK, pigeonAt, seatAtK, crowdAt, lidAt, lampAt, ballAt, conesAt, signAt, paradeAt, wheelAt, alarmAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/watched/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): CIRCUS (0) = the ring, STUDY (200) = the soccer pitch, COCK (400) = the cockpit inside the head.
// THE HOOK CLOCK: the hook runs from c = -9 (frame 803) through frame 0 to c = 43. One continuous picture over the loop.
// SAFETY + gates: projects/watched-short/WATCHED_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 812;
export const MIX_SAMPLES = 1299200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line, size px at 1080, key word]; a left block on the calm red cloth, beside the tower */
export const HOOK_LINES: [string, number, boolean][] = [["EASY UNTIL", 88, false], ["SOMEONE", 105, false], ["WATCHES", 107, true]];
export const HOOK_OUT = 64, HOOK_TOP = 0.128, HOOK_X = 0.273;
export const HOOK_PULSE = [26];
export const CAP_OFF: [number, number] = [0, 43];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 717, 0.795], [717, 753, 0.772], [753, TOTAL + 1, 0.795]];
/** THE LOOP grid: 812 frames = 64 beats = 16 bars of 4/4 at 141.9 BPM; beat k starts at frame k * 12.6875 = sample k * 20300 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  last: 4, toss: 15, tossEnd: 34, blink: 9, out: 43, spin: 49, spinEnd: 58, empty: 65, birdGo: 71, birdSit: 98, seat: WF.someone, eyes: WF.watches, birdBlink: 121, birdTilt: 128,
  peek: 141, look: WF.suddenly, wob: 151, walk: 183, back: 200, freeze: 211, human: WF.human, blinkL: 222, blinkR: 228, on1: 233, off1: 238, on2: 242, off2: 247,
  weird: WF.now, lid: 254, lidShut: 266, lamps: 264, lampsEnd: 286, brow: WF.weird,
  study: WF.in, ballHop: 300, skilled: WF.skilled, sign: WF.think, gaze: 381, feet: WF.feet, cone1: 408, cone2: 413, worse: WF.worse, cone3: 418, cone4: 424, cone5: 430, parade: 448, notice: 458, better: WF.better,
  cock: WF.because, auto: WF.autopilot, alarm: WF.until, wheelGo: 597, wheel: WF.wheel, so: WF.so, slide: WF.not, slideBack: 653, cubes: 669, bump: 686, too: WF.too, tip: 694, much: WF.much, boom: 706,
  has: WF.has, bubble: WF.happened, tell: WF.tell, turn: 759, leave: 764, seatOff: 765, labelsOff: 767, rise: 768, breathe: 773, perfect: 780, full: 784, heads: 790, headsEnd: 793, gulp: 794, over: 797, endF: TOTAL,
} as const;

export type Look = "gold" | "violet" | "pitch" | "cock" | "alarm" | "full";
export type Place = "circus" | "study" | "cock";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 43, "gold", "circus"),          // THE HOOK: the last box lands on the tower, he does not even look: PERFECTLY!
  S(2, 43, 65, "gold", "circus"),         // Easy! a stroll, a spin; the boxes follow a moment later
  S(3, 65, 111, "gold", "circus"),        // but then ... something hops down the empty benches; SOMEONE: the seat light goes on
  S(4, 111, 137, "gold", "circus"),       // WATCHES! the pigeon's eyes
  S(5, 137, 183, "gold", "circus"),       // and suddenly ... he sees it; the tower begins to sway
  S(6, 183, 216, "gold", "circus"),       // you forget how to be ... (left leg and left shoulder together, backwards, the feet cross)
  S(7, 216, 252, "gold", "circus"),       // HUMAN! one eye after the other, the smile on and off, the tower = a snake
  S(8, 252, 290, "gold", "circus"),       // NOW THE WEIRD PART: the roof shuts like a lid, the lamps go on one after another
  S(9, 290, 324, "pitch", "study"),       // in one study
  S(10, 324, 364, "pitch", "study"),      // skilled soccer players: the slalom
  S(11, 364, 404, "pitch", "study"),      // LOOK AT YOUR FEET
  S(12, 404, 448, "pitch", "study"),      // WORSE!
  S(13, 448, 498, "pitch", "study"),      // DISTRACTED? the parade
  S(14, 498, 523, "pitch", "study"),      // BETTER!
  S(15, 523, 577, "cock", "cock"),        // AUTOPILOT
  S(16, 577, 628, "cock", "cock"),        // the WHEEL!
  S(17, 628, 668, "violet", "circus"),    // so you're not clumsy
  S(18, 668, 691, "violet", "circus"),    // you're just thinking ... (thought cubes up to the roof and through it)
  S(19, 691, 717, "violet", "circus"),    // TOO MUCH! everything comes down round him
  S(20, 717, 753, "violet", "circus"),    // HAPPENED TO YOU?
  S(21, 753, 780, "violet", "circus"),    // TELL ME; the pigeon turns round and leaves; the boxes come back
  S(22, 780, 803, "violet", "circus"),    // perfect ... FULL ... all heads turn
  S(23, 803, TOTAL, "gold", "circus"),    // the boxes come down = the run-up of frame 0
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[8, "gold", "violet", BEAT.lid + 2, BEAT.lidShut], [16, "cock", "alarm", BEAT.alarm + 2, BEAT.alarm + 12], [22, "violet", "full", BEAT.full - 1, BEAT.full + 6]];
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
export const C0 = -9, hookSide = (f: number) => f < SHOTS[0].b || f >= TOTAL + C0;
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
export const CIRCUS: V3 = [0, 0, 0], STUDY: V3 = [200, 0, 0], COCK: V3 = [400, 0, 0];
/** THE RING (eight straight sides; r = the distance of a side from the middle): the padded barrier r0..r1, its top; the benches: row i starts at b0 + i * bd, its seat at y0 + i * bh; the cloth wall, the roof with its square hole */
export const RING = { r0: 2.0, r1: 2.42, top: 0.78, b0: 2.9, bd: 0.98, y0: 0.95, bh: 0.44, rows: 6, wall: 9.0, wallY: 8.2, hole: 2.0, holeY: 10.4 };
/** where he stands right behind the front barrier; the pigeon's seat on the front row */
export const BZ = 1.5, BY = 0.07, SEAT: V3 = [0.92, RING.y0, -3.3];
/** the pitch: the front boards, the lane of the slalom (x runs), the flip board */
export const PITCH = { board: 0.8, z0: 0.42, z1: 0.82, laneX: 12, laneZ: -2.4, gap: 0.8, weave: 0.14, blk: 0.52, blkZ: -0.5, sign: [0, 4.5, -7.2] as V3 };
/** the cockpit's desk + window */
export const DESK = { top: 0.8, z0: 0.3, z1: 1.0 }, WINDOW = { w: 3.5, y0: 1.0, y1: 2.02, z: -1.5 };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "p0" | "p1";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "mini", "p0", "p1"], ALL: Who[] = [...FOLKS];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, p0: 1, p1: 1 };
export const inShot = (id: number): Who[] => { if (id === 4) return []; if (id >= 9 && id <= 14) return id === 11 ? ["p0"] : ["p0", "p1"]; if (id === 15 || id === 16) return ["mini"]; return ["bean"]; };
/** the slalom: how far along (m) runner w is at f, its speed */
export const runAt = (w: Who, f: number): number => {
  const id = shotAt(f).id, d = w === "p1" ? -1.02 : 0;
  if (id === 10) return PITCH.laneX + d + 0.05 * (f - 324); if (id === 12) return PITCH.laneX + 4 + d + k1(f, [[404, 0], [421, 0.42], [436, 0.62], [448, 0.66]]);
  if (id === 13) return PITCH.laneX + 8 + d + 0.034 * (f - 448) + 0.012 * Math.max(0, f - 470); return PITCH.laneX + 14 + d + 0.066 * (f - 498);
};
export const weaveZ = (x: number, w: Who) => PITCH.laneZ + (w === "p1" ? -1.5 : 0) + PITCH.weave * Math.cos((Math.PI * (x - PITCH.laneX)) / PITCH.gap);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = hookSide(f) ? 1 : shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "mini") return at(COCK, 0, 0.15, 0);
  if (w === "p0" || w === "p1") { if (id === 9) return at(STUDY, w === "p0" ? -0.38 : 0.38, 0, w === "p0" ? 0 : 0.02); if (id === 11) return at(STUDY, 0, 0, 0); const x = runAt(w, f); return at(STUDY, x, 0, weaveZ(x, w)); }
  if (id === 2) return [k1(f, [[43, -0.62], [47, -0.34], [BEAT.spin, -0.2], [BEAT.spinEnd, 0.1], [65, 0.2]]), 0, -0.9];
  if (id === 3) return [-0.55 + 0.0085 * (f - 65), BY, BZ];
  if (id === 6) return [l1(f, [[183, -0.5], [BEAT.back - 2, 0.02], [BEAT.back + 1, 0.02], [BEAT.freeze, -0.26], [216, -0.26]]), 0, -0.9];
  return [0, BY, BZ];
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n; hook = hook clock) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.toss, h: 0.085, n: 8, an: 3, sq: 0.08 }, { w: "bean", f: BEAT.spin, h: 0.1, n: 8, an: 2, sq: 0.09 },
  { w: "bean", f: BEAT.wob - 3, h: 0.03, n: 5, an: 0, sq: 0.08 },
  { w: "p0", f: BEAT.ballHop, h: 0.07, n: 8, an: 3, sq: 0.1 }, { w: "p1", f: 308, h: 0.07, n: 8, an: 3, sq: 0.1 }, { w: "p0", f: BEAT.sign, h: 0.03, n: 5, an: 0, sq: 0.08 }, { w: "p0", f: BEAT.worse, h: 0.05, n: 7, an: 0, sq: 0.12 },
  { w: "p0", f: BEAT.better, h: 0.1, n: 9, an: 2, sq: 0.1 }, { w: "p1", f: BEAT.better + 2, h: 0.1, n: 9, an: 2, sq: 0.1 },
  { w: "mini", f: BEAT.alarm + 1, h: 0.05, n: 6, an: 0, sq: 0.1 }, { w: "mini", f: BEAT.wheel, h: 0.05, n: 7, an: 0, sq: 0.12 },
  { w: "bean", f: BEAT.boom, h: 0.03, n: 5, an: 0, sq: 0.09 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound (hook = hook clock) */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.last, kick: 1.1, id: "LASTBOX", in: [1] }, { f: BEAT.toss, kick: 0.5, id: "TOSS", in: [1] }, { f: BEAT.tossEnd, kick: 0.7, id: "TOSSLANDS", in: [1] }, { f: BEAT.spin + 8, kick: 0.4, id: "spinlands", in: [2] }, { f: BEAT.birdSit, kick: 0.35, id: "BIRDSITS", in: [3] }, { f: BEAT.seat, kick: 0.6, id: "SEATLIGHT", in: [3] }, { f: BEAT.look, kick: 0.5, id: "HESEES", in: [5] },
  { f: BEAT.human, kick: 0.7, id: "HUMAN", in: [7] }, { f: BEAT.lidShut, kick: 1.3, id: "LIDSHUT", in: [8] },
  { f: BEAT.sign + 5, kick: 1.0, id: "SIGNFLIP", in: [11] }, { f: BEAT.worse, kick: 1.0, id: "WORSE", in: [12] }, { f: BEAT.better, kick: 1.1, id: "BETTER", in: [14] },
  { f: BEAT.auto, kick: 0.4, id: "AUTOPILOT", in: [15] }, { f: BEAT.wheel, kick: 1.5, id: "WHEEL", in: [16] }, { f: BEAT.bump, kick: 0.9, id: "ROOFBUMP", in: [18] }, { f: BEAT.boom, kick: 1.6, id: "COLLAPSE", in: [19] },
  { f: BEAT.bubble, kick: 0.2, id: "happened", in: [20] }, { f: BEAT.heads, kick: 0.5, id: "ALLHEADS", in: [22] },
];

// ================================================================ THE TOWER ================================================================
/** [width, height, depth, colour, ribbon, resting turn (rad), resting offset x] from the cap upward */
export type Box = { w: number; h: number; d: number; c: string; r: string; ry: number; ox: number };
const B = (w: number, h: number, d: number, c: string, r: string, ry: number, ox: number): Box => ({ w, h, d, c, r, ry, ox });
export const BOXES: Box[] = [
  B(0.46, 0.17, 0.4, "#ff2f4e", "#ffd83a", 0.05, 0), B(0.36, 0.2, 0.34, "#ffc928", "#ff4f9a", -0.16, 0.02), B(0.48, 0.14, 0.4, "#2a74ff", "#ffffff", 0.1, -0.015), B(0.33, 0.19, 0.32, "#ff5fae", "#fff0a0", 0.22, -0.03),
  B(0.43, 0.16, 0.38, "#1fc26a", "#ffe23a", -0.08, 0.02), B(0.3, 0.19, 0.3, "#ff7d1e", "#ffffff", 0.16, 0.0), B(0.42, 0.13, 0.36, "#8f45f0", "#ffd23a", -0.12, -0.02), B(0.31, 0.19, 0.3, "#14bfd8", "#ff4f7a", 0.2, 0.025),
  B(0.38, 0.14, 0.34, "#ff2f4e", "#ffffff", -0.1, 0), B(0.26, 0.17, 0.26, "#ffc928", "#2a74ff", 0.24, -0.02), B(0.34, 0.13, 0.3, "#2a74ff", "#ffe23a", -0.06, 0.02), B(0.25, 0.18, 0.25, "#ff5fae", "#ffffff", 0.14, 0),
];
export const BN = BOXES.length;
/** the bottom of box i above the cap */
export const BASE_Y = BOXES.map((_, i) => BOXES.slice(0, i).reduce((a, b) => a + b.h, 0)), TOWER_H = BASE_Y[BN - 1] + BOXES[BN - 1].h;
/** HOW NERVOUS he is: 0 = the tower stands like a rock .. 1 = a snake .. */
export const nerveAt = (f: number): number => {
  if (hookSide(f) || f < BEAT.look) return 0; if (f < 183) return k1(f, [[BEAT.look, 0], [BEAT.wob, 0.16], [165, 0.34], [183, 0.5]]); if (f < 216) return k1(f, [[183, 0.5], [216, 0.72]]); if (f < 252) return k1(f, [[216, 0.8], [252, 1]]);
  if (f < 290) return k1(f, [[252, 0.75], [264, 0.4], [290, 0.3]]); if (f < 668) return k1(f, [[628, 0.34], [640, 0.26], [668, 0.4]]); if (f < 697) return k1(f, [[668, 0.35], [693, 0.7]]); return f >= BEAT.gulp ? 0.3 * smooth((f - BEAT.gulp) / 4) : 0;
};
/** the sideways swing of the tower at height s (m above the cap): a wave that runs upward, bigger and bigger */
export const swayAt = (f: number, s: number): number => { const n = nerveAt(f); if (n <= 0) return 0; const w = 0.3 + 0.05 * n; return n * (0.075 * s + 0.05 * s * s) * Math.sin(f * w - 1.75 * s) + 0.02 * n * s * Math.sin(f * 0.71 - 2.6 * s + 1); };
/** how late box i follows the cap (frames) */
export const lagOf = (i: number) => 0.62 * (i + 1);
/** the hook's stacking: box i lands at hook clock c */
export const landOf = (i: number) => (i === BN - 1 ? BEAT.last : -8.5 + i * 0.98);
/** THE TOSS (hook clock): he hops once, the whole tower opens in the air; box i is back on the stack at tossL(i), bottom first; TURNS[i] = half turns on the way */
export const tossL = (i: number) => BEAT.toss + 9 + (i * (BEAT.tossEnd - BEAT.toss - 9)) / (BN - 1);
export const TURNS = [0, 1, 0, -1, 0, 1, 0, -1, 1, 0, -1, 0];
/** how high box i flies above its place at c (m) */
export const tossY = (i: number, c: number) => { const T = tossL(i) - BEAT.toss, u = clamp01((c - BEAT.toss) / T); return 4 * (0.4 + 0.62 * i) * u * (1 - u); };
/** THE SHY BOX (shot 17): box SHY slides half out of the tower, waits, and slides back when he looks up (m) */
export const SHY = 2;
export const shyAt = (f: number) => (f < BEAT.slide || f >= 668 ? 0 : k1(f, [[BEAT.slide, 0], [BEAT.slide + 9, 0.25], [BEAT.slideBack, 0.25], [BEAT.slideBack + 5, -0.02], [BEAT.slideBack + 8, 0]]));
/** the last fall (shot 22): the tower tips over toward the lens 0 .. 1 */
export const tipAt = (f: number) => (f < BEAT.over || f >= 803 ? 0 : Math.pow((f - BEAT.over + 0.6) / 6.6, 1.7));
/** THOUGHT CUBES: size, the frame they land on top */
export const CUBES = Array.from({ length: 13 }, (_, i) => ({ s: 0.46 + 0.05 * ((i * 7) % 4), land: BEAT.cubes + 1 + i * 1.5, ry: 0.3 * Math.sin(i * 2.3), ox: 0.05 * Math.sin(i * 1.9) }));
export const CUBE_Y = CUBES.map((_, i) => TOWER_H + CUBES.slice(0, i).reduce((a, b) => a + b.s, 0));
/** THE COLLAPSE: where box i comes to rest [x, y, z, turn], when it lets go, when it lands (the pigeon gets the last cube on its head) */
export type Rest = { p: V3; ry: number; t0: number; L: number };
const TB = RING.top, YB = RING.y0;
const R = (x: number, y: number, z: number, ry: number, t0: number, L: number): Rest => ({ p: [x, y, z], ry, t0: 695 + t0, L });
export const FALLS: Rest[] = [
  R(-0.75, TB, 2.2, 0.12, 0, 703), R(0.76, TB, 2.2, -0.14, 0.4, 704), R(-1.42, YB, -3.25, 0.2, 0.8, 708), R(-0.74, TB + BOXES[0].h, 2.2, -0.2, 1.2, 707), R(0.76, TB + BOXES[1].h, 2.2, 0.16, 1.4, 708), R(-0.92, YB, -3.25, -0.16, 1.8, 710),
  R(-1.4, YB + BOXES[2].h, -3.25, -0.1, 2.0, 712), R(-0.98, TB, -2.2, 0.3, 2.2, 711), R(1.44, YB, -3.3, 0.1, 2.4, 713), R(-0.75, TB + BOXES[0].h + BOXES[3].h, 2.2, 0.3, 2.6, 712), R(0.77, TB + BOXES[1].h + BOXES[4].h, 2.2, -0.3, 2.8, 713), R(1.0, TB, -2.2, -0.2, 3.0, 714),
];
/** the cubes burst into soft puffs where they come down [x, y, z, frame] */
export const CFALL: [number, number, number, number][] = [[-1.1, 1.2, 1.1, 702], [1.15, 1.1, 1.2, 703], [-0.7, 1.9, 0.7, 704], [0.85, 1.8, 0.8, 705], [-1.4, 1.6, 0, 706], [1.4, 1.7, 0.2, 707], [-0.9, 2.4, 0.4, 708], [0.95, 2.3, 0.2, 708], [-1.7, 1.1, 0.6, 709], [1.8, 1.0, 0.4, 710], [-0.3, 2.9, -1, 711], [0.5, 3, -1.4, 712], [SEAT[0], YB + 0.8, SEAT[2], 709]];
/** the way back: box i hops up from its place onto the cap (take-off, landing) */
export const BACK = BOXES.map((_, i) => ({ t0: BEAT.rise + i * 0.55, L: BEAT.rise + 5.5 + i * 0.6 }));

// ================================================================ THE PIGEON, THE CROWD, THE LIGHTS ================================================================
/** p = its place, yaw (0 = it faces us), hy / hp / hr = the head's turn, nod and tilt, lid 0..1, sq, cube = the thought cube on its head (m above it), seen */
export type Pigeon = { on: boolean; p: V3; yaw: number; hy: number; hp: number; hr: number; lid: number; sq: number; cube: number; pupil: number };
/** the hops down the empty benches: one row every HOPN frames */
const ROW = (i: number): V3 => [SEAT[0] + 0.05 * Math.sin(i * 2) * i, RING.y0 + i * RING.bh, SEAT[2] - i * RING.bd];
export const pigeonAt = (f: number): Pigeon => {
  const o: Pigeon = { on: !hookSide(f) && f >= 65 && shotAt(f).place === "circus", p: [...SEAT], yaw: 0, hy: 0, hp: 0, hr: 0, lid: 0.3, sq: 0.008 * cycSin(f, 1), cube: -1, pupil: 1 }; if (!o.on) return o;
  if (f < BEAT.birdSit) { const n = 5, L = (BEAT.birdSit - BEAT.birdGo) / n, u = Math.max(0, (f - BEAT.birdGo) / L), i = Math.min(n - 1, Math.floor(u)), v = clamp01(u - i), A = ROW(n - i), Z = ROW(n - i - 1), e = smooth(clamp01((v - 0.2) / 0.8)); o.p = mix(A, Z, e); o.p[1] = A[1] + (Z[1] - A[1]) * e * e + 0.3 * 4 * e * (1 - e) * 0.55; o.sq = v < 0.2 && f > BEAT.birdGo ? -0.14 * Math.sin((v / 0.2) * Math.PI) : 0.08 * Math.sin(e * Math.PI); return o; }
  o.sq += ring(f, BEAT.birdSit, -0.16, 3, 0.9);
  if (f < 137) { o.lid = Math.max(k1(f, [[111, 0.3], [116, 0.3], [119, 0.2]]), lidEnv(f, BEAT.birdBlink, 2, 1, 2)); o.hr = f < BEAT.birdTilt ? 0 : 0.2 * whip(f, BEAT.birdTilt, 4, 0, 0.12); return o; }
  o.lid = 0.26; if (f < 252) o.hr = 0.2 * win(f, 192, 212, 3, 3); if (f >= 252 && f < 290) { o.hp = -0.35 * win(f, BEAT.lid, 276, 4, 5); }
  if (f >= 628) {
    o.lid = Math.max(0.3, lidEnv(f, 663, 2, 1, 2), lidEnv(f, 735, 2, 2, 2)); const L = CFALL[12][3]; if (f >= L) { o.cube = 0; o.sq += ring(f, L, -0.13, 3, 0.9); }
    { const q = smooth((f - BEAT.slide - 3) / 5) * (1 - smooth((f - BEAT.slideBack - 1) / 5)); if (f < 668) { o.hp = -0.32 * q; o.hy = (-0.42 + 0.9 * shyAt(f)) * q; o.hr = 0.12 * q; } } const T0 = BEAT.turn; if (f >= T0) { o.yaw = Math.PI * whip(f, T0, 6, 0.03, 0.03); if (f >= BEAT.leave + 1) { const u = (f - BEAT.leave - 1) / 5, i = Math.min(2, Math.floor(u)), v = clamp01(u - i), A = ROW(i), Z = ROW(i + 1), e = smooth(clamp01((v - 0.15) / 0.85)); o.p = mix(A, Z, e); o.p[1] = A[1] + (Z[1] - A[1]) * Math.min(1, e * 1.3) + 0.12 * Math.sin(Math.PI * e); o.sq = v < 0.15 ? -0.12 : 0.05 * Math.sin(e * Math.PI); } }
    if (f >= 780) { o.p = ROW(3); o.sq = 0; o.lid = 0.26; o.yaw = Math.PI * (1 - headsAt(f, 0.4)); }
  }
  return o;
};
/** the warm square seat light of the front row 0..1 */
export const seatK2 = (f: number): number => (hookSide(f) || f < BEAT.seat || shotAt(f).place !== "circus" ? 0 : f < BEAT.seatOff ? Math.min(1, 0.5 + 0.5 * smooth((f - BEAT.seat) / 3)) : 1 - smooth((f - BEAT.seatOff) / 4));
/** the thousand heads: 0 = everybody looks somewhere, 1 = at him (u = a tiny delay 0..1) */
export const headsAt = (f: number, u = 0) => (f < BEAT.heads ? 0 : 1 + 0.08 * Math.exp(-(f - BEAT.headsEnd) / 2) * Math.sin((f - BEAT.headsEnd) * 1.3) * (f >= BEAT.headsEnd ? 1 : 0) - (f < BEAT.headsEnd + 1 ? 1 - smooth((f - BEAT.heads - 0.7 * u) / 3) : 0));
/** the crowd: on, how bright row i is 0..1 */
export const crowdAt = (f: number): { on: boolean; row: (i: number) => number } => ({ on: f >= 780 && f < 803, row: (i) => smooth((f - BEAT.full - 0.75 * i) / 2.4) });
/** the roof's lid + the curtain of the open side: 0 = open .. 1 = shut (< 1 again when the thought cubes push it up) */
export const lidOf = (f: number): number => (hookSide(f) || f < BEAT.lid ? 0 : f < 290 ? Math.min(1, Math.pow(clamp01((f - BEAT.lid) / (BEAT.lidShut - BEAT.lid)), 1.6)) + ring(f, BEAT.lidShut, -0.02, 2, 1.2) : 1);
export const lidUp = (f: number): number => (f < BEAT.bump || f >= 717 ? 0 : 0.9 * (1 - Math.exp(-(f - BEAT.bump) / 3)));
/** the lamps of the ring: lamp u (0..1 round the ring) 0..1.3 */
export const lampAt = (f: number, u: number): number => { if (hookSide(f) || f < BEAT.lamps) return 0; if (f < 290) { const L = BEAT.lamps + (BEAT.lampsEnd - BEAT.lamps) * u; return f < L ? 0 : 1 + 0.5 * Math.exp(-(f - L) / 2.5); } if (f >= 768 && f < BEAT.full) return 1 - 0.75 * smooth((f - 768) / 6); if (f >= BEAT.full) return 0.25 + 1.0 * smooth((f - BEAT.full) / 4); return 1; };

// ================================================================ THE STUDY ================================================================
/** the slalom blocks: index k stands at x = laneX + k * gap; the fall of the five round him in shot 12 [k, frame, direction] */
export const CONEF: [number, number, number][] = [[7, BEAT.cone1, -1], [8, BEAT.cone2, -1], [9, BEAT.cone3, 1], [10, BEAT.cone4, 1], [6, BEAT.cone5, -1]];
/** the low square blocks along the near edge of the lane: block k [slide x, hop, turn, rock] (they jump and slide apart in shot 12, never near a leg) */
export const blockAt = (k: number, f: number): { x: number; y: number; ry: number; rz: number } => { const q = shotAt(f).id === 12 ? CONEF.find((c) => c[0] === k) : undefined, g = q ? f - q[1] : -1; if (!q || g < 0) return { x: 0, y: 0, ry: 0, rz: 0 }; const u = clamp01(g / 9), e = 1 - (1 - u) * (1 - u), far = k === 8 || k === 9 ? 0.03 : 0.26; return { x: q[2] * far * e, y: 0.09 * 4 * u * (1 - u) + (g > 9 ? 0.03 * Math.abs(Math.sin((g - 9) * 0.6)) * Math.exp(-(g - 9) / 3) : 0), ry: q[2] * 0.55 * e, rz: 0.22 * q[2] * Math.sin(Math.PI * u) * (1 - 0.3 * u) }; };
/** the big soft square ball of runner w: place, how far it has rolled (rad) */
export const ballAt = (w: Who, f: number): { on: boolean; p: V3; rot: number; sq: number } => {
  const id = shotAt(f).id, off = { on: false, p: [0, -50, 0] as V3, rot: 0, sq: 0 }; if (id === 9) return w === "p0" ? { on: true, p: [0, 0, -1.2], rot: 0, sq: ring(f, BEAT.ballHop, -0.05, 4, 0.8) } : off;
  if (id === 11 || (id !== 10 && id !== 12 && id !== 13 && id !== 14)) return off; const x0 = runAt(w, f), run = id === 12 ? smooth((f - 409) / 22) * 1.0 : 0, x = x0 + 0.52 + run;
  return { on: true, p: [x, 0, weaveZ(id === 12 ? x0 + 0.4 : x, w) + 0.03], rot: x / 0.17, sq: 0.03 * Math.sin(f * 0.8) };
};
/** the flip board: 0 = its picture side .. 1 = LOOK AT YOUR FEET */
export const signAt = (f: number): number => (f < BEAT.sign ? 0 : f < 404 ? whip(f, BEAT.sign, 6, 0.04, 0.06) : 1);
/** the parade: how far it has marched (m) */
export const paradeAt = (f: number): { on: boolean; x: number } => ({ on: f >= 448 && f < 523, x: 0.075 * (f - 448) });

// ================================================================ THE COCKPIT ================================================================
export const alarmAt = (f: number): number => (f < BEAT.alarm || f >= 628 ? 0 : smooth((f - BEAT.alarm) / 5) * (0.8 + 0.2 * Math.sin(((f - BEAT.alarm) / 18) * 2 * Math.PI)));
export const autoAt = (f: number): number => (f < BEAT.auto - 1 ? 0 : f < BEAT.wheelGo ? 1 + 0.4 * Math.exp(-(f - BEAT.auto + 1) / 3) : 1 - smooth((f - BEAT.wheelGo) / 5));
/** the wheel panel: metres above its place, its turn (rad), its squash */
export const wheelAt = (f: number) => ({ on: f >= 577 && f < 628, y: dropY(f, BEAT.wheel, 2.6, 11, 0.05), rot: f < BEAT.wheel + 2 ? 0 : -1.1 * worldTilt(f), sq: ring(f, BEAT.wheel, -0.12, 3, 0.9) });
/** the world outside + the whole cockpit tilt (rad) */
export const worldTilt = (f: number): number => (f < BEAT.wheel || f >= 628 ? (f >= 577 && f < 628 ? 0.02 * smooth((f - 584) / 12) * Math.sin((f - 584) * 0.35) : 0) : k1(f, [[BEAT.wheel, 0], [BEAT.wheel + 2, 0.02], [616, 0.2], [628, -0.13]]));
/** the clouds outside the window (m) */
export const skyX = (f: number) => 0.02 * (f - 523) + (f > BEAT.wheel ? 0.03 * (f - BEAT.wheel) : 0);
/** the roll of the picture (rad, + = the picture turns clockwise) */
export const rollAt = (f: number): number => (hookSide(f) ? 0.1 : shotAt(f).id === 16 ? 0.75 * worldTilt(f) : 0);

/** the pools of light (contract of the material kit): none, the lamps do it */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => (f >= 768 && f < 803 ? 0.14 * smooth((f - 768) / 6) * (1 - smooth((f - BEAT.full) / 4)) : 0);
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "ring" | "inner" | "kit";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "ring", blow: 0, wet: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const T = k1;
const arms = (o: Pose, out: number, up: number) => { o.aR = [out, up]; o.aL = [out, up]; };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a walk: phase ph (rad, 2 PI = two steps), stride a (m), foot lift l (m), dir +1 = to the right; the body rises over each standing leg, the arms swing a little against the legs */
const walk = (o: Pose, ph: number, a: number, l: number, dir: number, k = 1) => {
  const leg = (q: number): [number, number] => [dir * a * Math.cos(q) * k, l * Math.max(0, -Math.sin(q)) * k]; o.lR = leg(ph); o.lL = leg(ph + Math.PI);
  o.hop += 0.022 * k * Math.abs(Math.sin(ph)); o.sq += 0.012 * k * Math.cos(2 * ph); o.lean += 0.02 * k * Math.sin(ph); const s = Math.cos(ph) * k; o.aR = [0.018 * s, 0.022 * Math.max(0, s)]; o.aL = [-0.018 * s, 0.022 * Math.max(0, -s)];
};
const beanAct = (f0: number): Pose => {
  const p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p), f = clockOf(f0), hk = hookSide(f0), id = hk ? 1 : shotAt(f0).id;
  if (hk) {                           // bored. A box lands on his tower ... he does not even look
    const L = BEAT.last; lids(o, T(f, [[-9, 0.5], [L, 0.55], [L + 2, 0.42], [12, 0.52], [43, 0.6]])); o.look = [T(f, [[-9, -0.5], [10, -0.55], [17, 0.1], [43, 0.2]]), T(f, [[-9, 0.05], [43, 0.12]])]; o.turn = T(f, [[-9, -0.16], [10, -0.18], [20, 0.06], [43, 0.1]]); o.brow = T(f, [[-9, 3], [L, 3], [L + 3, 7], [14, 3], [43, 4]]); o.bR = 5 * win(f, 33, 46, 3, 3);
    o.mouth = f < 35 ? "flat" : "half"; o.mk = f < 35 ? 0.8 : 0.75; o.sq = ring(f, L, -0.035, 4, 0.8) + ring(f, BEAT.tossEnd, -0.022, 4, 0.8) + 0.006 * Math.sin(f * 0.5); o.tilt = T(f, [[-9, 0.03], [L, 0.03], [22, -0.045], [43, -0.02]]); o.blush = 0.6; return o;
  }
  if (id === 2) {                     // a stroll, one spin: nothing to it
    const S0 = BEAT.spin, u = clamp01((f - S0) / (BEAT.spinEnd - S0)); if (f < S0) walk(o, (f - 43) * 0.62 + 0.4, 0.12, 0.09, 1, 1 - smooth((f - S0 + 2) / 3)); o.spin = 2 * Math.PI * smooth(u); o.happy = f > 45 ? 1 : 0; lids(o, 0.6); o.brow = 6; o.mouth = "smile"; o.mk = 0.9; o.turn = f < S0 ? 0.25 : 0.1 * (1 - u); arms(o, 0.035 * win(f, S0, 61, 2, 4), 0.045 * win(f, S0, 61, 2, 4)); o.tilt = T(f, [[43, 0.03], [S0, -0.04], [58, 0.05], [65, 0]]); if (f > 58) o.sq += ring(f, 60, 0.02, 3, 0.8); return o;
  }
  if (id === 3) {                     // eyes shut, humming, strolling along the barrier; nobody there ... somebody there
    const g = smooth((f - 100) / 3); walk(o, (f - 65) * 0.36, 0.05, 0.05, 1, 1 - 0.7 * g); o.happy = 1; o.lidL = o.lidR = 0; o.brow = 5 + 3 * Math.sin((f - 65) * 0.36); o.mouth = f < 101 ? "smile" : "flat"; o.mk = 0.8; o.turn = -0.12; o.tilt = 0.05 * Math.sin((f - 65) * 0.18); if (f >= 102) { o.happy = 0; lids(o, 1); o.bR = 7 * smooth((f - 102) / 3); } return o;
  }
  if (id === 5) {                     // one eye ... the other ... oh. The tower!
    const a = smooth((f - BEAT.peek) / 3), b = smooth((f - BEAT.look + 1) / 2), w = smooth((f - BEAT.wob - 3) / 5); o.lidL = 0.95 * (1 - b); o.lidR = 0.95 * (1 - a); o.look = [T(f, [[137, 0], [BEAT.peek + 1, 0.9], [BEAT.wob + 3, 0.9], [BEAT.wob + 6, 0], [170, 0], [173, 0.9], [183, 0.9]]), T(f, [[BEAT.look, 0], [BEAT.wob + 4, 0], [BEAT.wob + 7, -0.95], [169, -0.95], [173, 0.05]])]; o.turn = T(f, [[137, 0], [BEAT.peek + 4, 0.2], [BEAT.wob + 2, 0.24], [BEAT.wob + 8, 0], [170, 0], [175, 0.2]]);
    o.eyeK = 0.15 * a + 0.55 * b + 0.12 * w; o.pupil = 1 - 0.36 * b; o.brow = 2 + 11 * b; o.bR = 6 * a * (1 - b); o.worry = 9 * w; o.mouth = f < BEAT.look ? "flat" : f < 166 ? "o" : "wobble"; o.mk = f < 166 ? 0.45 : 1; o.sq = ring(f, BEAT.look, 0.045, 4, 0.8); o.shrug = 0.03 * b; o.neck = -0.01 * w; o.blush = 0.8 + 0.5 * w; o.pitch = -0.18 * w * (1 - smooth((f - 170) / 4)); o.tilt = T(f, [[137, 0], [BEAT.wob + 6, -0.03], [165, 0.04], [174, -0.05], [183, 0.03]]); o.lean = 0.02 * Math.sin((f - BEAT.wob) * 0.36) * w; return o;
  }
  if (id === 6) {                     // left leg AND left shoulder; then backwards; then the feet cross, stuck
    const B0 = BEAT.back, Z = BEAT.freeze, q = (f - 183) / 5.6, i = Math.floor(q), v = q - i, up = Math.sin(Math.PI * smooth(v)); o.eyeK = 0.5; o.pupil = 0.75; o.brow = 11; o.worry = 8; o.mouth = "wobble"; o.mk = 1; o.blush = 1.2;
    if (f < B0) { const sd = i % 2 ? 1 : -1, leg: [number, number] = [0.05 * up * sd, 0.19 * up]; if (sd < 0) { o.lR = leg; o.shR = 0.075 * up; o.aR = [0.03 * up, 0.05 * up]; } else { o.lL = leg; o.shL = 0.075 * up; o.aL = [0.03 * up, 0.05 * up]; } o.lean = -sd * 0.07 * up; o.tilt = sd * 0.1 * up; o.look = [sd * 0.6 * up, 0.75]; o.turn = 0.1; o.sq = -0.03 * (1 - up); }
    else if (f < Z) { const r = (f - B0) / 3.7, j = Math.floor(r), k = Math.sin(Math.PI * (r - j)); if (j % 2) o.lL = [-0.13 * k, 0.1 * k]; else o.lR = [-0.13 * k, 0.1 * k]; o.lean = -0.09; o.turn = 0.34; o.look = [0.9, 0]; o.sq = -0.03 * k; o.tilt = 0.06; o.shR = o.shL = 0.03; }
    else { const g = f - Z; o.lR = [0.15, 0]; o.lL = [-0.15, 0]; o.lean = 0.05 * Math.sin(g * 0.9) * Math.exp(-g / 6); o.look = [0, 0.95]; o.turn = 0; o.pitch = 0.25; o.shR = 0.05; o.shL = 0.05; o.sq = -0.02; o.mouth = "flat"; o.tilt = -0.05; } return o;
  }
  if (id === 7) {                     // how does one blink? one eye ... the other. How does one smile? on. off. on. off.
    const bl = (p: number) => lidEnv(f, p, 2, 3, 2); o.lidR = bl(BEAT.blinkL); o.lidL = bl(BEAT.blinkR); const on = win(f, BEAT.on1, BEAT.off1, 1, 1) + win(f, BEAT.on2, BEAT.off2, 1, 1); o.eyeK = 0.62; o.pupil = 0.72; o.brow = 8 + 5 * on; o.bL = 6 * o.lidR; o.bR = 6 * o.lidL; o.worry = 8 * (1 - on); o.mouth = on > 0.5 ? "grin" : f < BEAT.on1 ? "wobble" : "flat"; o.mk = 1; o.blush = 1.1; o.look = [0, 0.02];
    o.shrug = 0.045; o.neck = 0; o.tilt = T(f, [[216, -0.07], [BEAT.blinkL + 2, 0.07], [BEAT.blinkR + 2, -0.08], [BEAT.on1, 0], [BEAT.off1, 0.03], [BEAT.on2, -0.03], [252, 0]]); o.sq = ring(f, BEAT.human, 0.045, 3, 0.9); o.lean = 0.018 * Math.sin(f * 0.34); arms(o, 0.02, 0.03); return o;
  }
  if (id === 8) {                     // NOW ... (the roof!) ... the weird part: one eyebrow
    const w = smooth((f - 271) / 5), lk = smooth((f - 253) / 3) * (1 - w); o.look = [T(f, [[252, 0], [268, 0.1], [272, 0]]), -0.95 * lk + 0.03]; o.pitch = -0.3 * lk; o.eyeK = 0.5 * lk + 0.15; o.brow = 9 * lk + 3; o.lidL = 0.42 * w; o.lidR = 0.08 * w; o.bR = 12 * w; o.mouth = f < 270 ? "o" : "crook"; o.mk = f < 270 ? 0.55 : 1; o.sq = ring(f, BEAT.lidShut, -0.05, 4, 0.8); o.shrug = 0.03 * win(f, 264, 276, 2, 6); o.tilt = T(f, [[252, 0], [270, 0.02], [279, -0.09], [290, -0.06]]); o.turn = T(f, [[252, 0], [272, 0], [280, 0.1]]); return o;
  }
  if (id === 17) {                    // so you're not clumsy: a box slides out of the tower ... only his eyes go up ... it slides back. Phew
    const S = BEAT.slide, R0 = BEAT.slideBack, up = smooth((f - S - 5) / 3) * (1 - smooth((f - R0 - 6) / 4)), ph = smooth((f - R0 - 5) / 4); o.eyeK = 0.12 + 0.3 * up; o.pupil = 1 - 0.15 * up; o.brow = 4 + 6 * up + 3 * ph; o.look = [0.5 * up, 0.03 - 0.98 * up]; o.turn = T(f, [[628, 0], [632, -0.1], [636, 0]]); o.mouth = f < R0 + 6 ? (up > 0.5 ? "purse" : "flat") : "half"; o.mk = 0.9; o.worry = 3 + 6 * up; o.shrug = 0.03 * up; o.tilt = T(f, [[628, 0.03], [636, 0], [R0 + 5, 0], [R0 + 11, -0.05], [668, -0.03]]); o.lean = 0.012 * Math.sin(f * 0.33) * (1 - up); o.blush = 0.8 + 0.5 * ph; return o;
  }
  if (id === 18) { const n = clamp01((f - 668) / 22); o.eyeK = 0.35 + 0.4 * n; o.pupil = 0.9 - 0.2 * n; o.look = [0.35 * Math.sin(f * 0.55), -0.8]; o.brow = 8 + 5 * n; o.worry = 9; o.mouth = "wobble"; o.mk = 1; o.blush = 1 + n; o.cheek = 0.3 * n; o.shrug = 0.02 + 0.03 * n; o.sq = -0.012 - 0.02 * n + 0.01 * Math.sin(f * 1.9) * n; o.lean = 0.02 * Math.sin(f * 0.34); return o; }
  if (id === 19) {                    // TOO ... MUCH! He stands in the middle, eyes shut tight ... one eye ... unharmed
    const M = BEAT.tip, z = smooth((f - M) / 2), op = smooth((f - 711) / 3); o.look = [0, -0.6 * (1 - z)]; o.eyeK = 0.6 * (1 - z) + 0.3 * op; o.pupil = 0.8; lids(o, z); o.lidR = z * (1 - op); o.brow = 12 - 13 * z + 8 * op; o.worry = 9; o.mouth = "wobble"; o.mk = 1; o.shrug = 0.055 * z; o.sq = -0.05 * z * (1 - op) + ring(f, BEAT.boom, -0.03, 4, 0.9); o.blush = 1.2; o.tilt = -0.03 * op; o.neck = 0.02 * z * (1 - op); return o;
  }
  if (id === 20) {                    // has this happened to you? (sheepish)
    o.eyeK = 0.2; o.look = [T(f, [[717, -0.7], [721, -0.7], [724, 0.7], [727, 0.7], [730, 0]]), T(f, [[717, 0.4], [727, 0.3], [730, 0.03]])]; o.turn = T(f, [[717, -0.2], [721, -0.2], [725, 0.2], [728, 0.18], [732, 0]]); o.mouth = f < 727 ? "wobble" : "grin"; o.mk = 0.9; o.brow = T(f, [[717, 4], [728, 11], [740, 6], [748, 10]]); o.worry = 7; o.blush = 1.5; o.shrug = 0.035 * win(f, 727, 746, 4, 7); o.tilt = T(f, [[717, 0], [731, -0.08], [742, 0.05], [753, 0.03]]); o.sq = 0.01 * Math.sin(f * 0.4); return o;
  }
  if (id === 21) {                    // tell me ... (is it going?) ... ahhh
    const t = smooth((f - 762) / 4), b = smooth((f - BEAT.breathe) / 5); o.look = [0.9 * t * (1 - b), 0.03]; o.turn = 0.16 * t * (1 - b); o.eyeK = 0.15 + 0.25 * t * (1 - b); o.brow = 6 + 5 * t * (1 - b); o.mouth = f < 760 ? "grin" : f < BEAT.breathe ? "purse" : "smile"; o.mk = 0.9; o.blush = 1.1; o.worry = 5 * (1 - b); o.shrug = 0.05 * smooth((f - 765) / 5) * (1 - b); o.sq = 0.03 * smooth((f - 765) / 5) * (1 - b) - 0.035 * win(f, BEAT.breathe, 780, 4, 4); o.cheek = 0.8 * smooth((f - 765) / 4) * (1 - b); lids(o, 0.85 * b); o.tilt = T(f, [[753, 0.03], [764, -0.04], [780, 0]]); return o;
  }
  if (id === 22) {                    // perfect ... hm? ... oh no.
    const a = smooth((f - 787) / 2), h = smooth((f - BEAT.gulp + 1) / 2); lids(o, 0.75 * (1 - a)); o.happy = 0; o.mouth = f < 789 ? "smile" : f < BEAT.gulp ? "flat" : "wobble"; o.mk = 1; o.look = [T(f, [[787, 0], [790, -0.92], [792, -0.92], [BEAT.gulp, 0.92], [796, 0.92], [798, 0]]), T(f, [[796, 0.02], [798, -0.9]])]; o.eyeK = 0.15 * a + 0.85 * h; o.pupil = 1 - 0.45 * h; o.brow = 3 + 3 * a + 7 * h; o.worry = 10 * h; o.shrug = 0.05 * h; o.sq = ring(f, BEAT.gulp, 0.04, 4, 0.8); o.tilt = 0.02 * a; return o;
  }
  return o;
};
/** MINI-BEAN: the pilot */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "inner" }), id = shotAt(f).id; o.blush = 0.8;
  if (id === 15) { const a = smooth((f - BEAT.auto) / 4); lids(o, T(f, [[523, 0.45], [548, 0.55], [BEAT.auto, 0.3], [562, 0.6], [577, 0.66]])); o.happy = win(f, 560, 576, 1, 1) > 0.5 ? 1 : 0; o.brow = T(f, [[523, 3], [BEAT.auto, 9], [564, 4]]); o.mouth = f < BEAT.auto ? "smile" : "grin"; o.mk = 0.85; o.look = [T(f, [[523, 0.5], [536, -0.4], [548, 0]]), T(f, [[546, 0], [BEAT.auto, -0.8], [558, -0.6], [564, 0]])]; o.pitch = -0.2 * win(f, 548, 564, 4, 5); o.lean = 0.045 * Math.sin((f - 523) * 0.16); o.tilt = -0.05 * Math.sin((f - 523) * 0.16 - 0.5); o.turn = 0.16 * Math.sin((f - 523) * 0.1); o.sq = 0.012 * Math.sin((f - 523) * 0.32) + 0.02 * a * ring(f, BEAT.auto, 1, 4, 0.8); return o; }
  const A = BEAT.alarm, D = BEAT.wheel, tl = worldTilt(f), up = win(f, BEAT.wheelGo - 6, D, 4, 1), h = smooth((f - D) / 2); o.eyeK = T(f, [[A, 0.1], [A + 4, 0.6], [BEAT.wheelGo, 0.55], [D, 0.7], [628, 0.75]]); o.pupil = 0.8; o.brow = T(f, [[A, 2], [A + 4, 12]]); o.worry = 9 * smooth((f - A - 3) / 5); o.mouth = f < D ? "o" : "wobble"; o.mk = f < D ? 0.55 : 1;
  o.look = [f < D ? T(f, [[A, 0], [A + 3, -0.85], [586, -0.85], [590, 0.85], [595, 0]]) : 2.6 * tl, T(f, [[591, 0], [BEAT.wheelGo, -0.9], [D - 2, -0.3], [D + 1, 0.8], [613, 0]])]; o.turn = f < D ? T(f, [[A, 0], [A + 3, -0.22], [586, -0.22], [590, 0.22], [596, 0]]) : 0.9 * tl; o.pitch = -0.25 * up; o.lean = 0.9 * tl; o.tilt = -0.35 * tl; o.sq += ring(f, A + 1, 0.05, 4, 0.8); o.shrug = 0.025 + 0.02 * h; o.blush = 1.1; return o;
};
/** the two skilled players */
const playAct = (w: "p0" | "p1", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p, { costume: "kit" }), id = shotAt(f).id, sd = w === "p0" ? 1 : -1, d = w === "p0" ? 0 : 5;
  if (id === 9) { o.look = [T(f, [[290, 0], [302, 0], [306, sd * 0.85], [315, sd * 0.85], [318, 0]]), 0.03]; o.turn = T(f, [[290, 0], [302, 0], [307, sd * 0.3], [315, sd * 0.3], [320, 0]]); o.mouth = f < 304 + d ? "smile" : "grin"; o.mk = 0.9; o.brow = 7; o.bR = 7 * win(f, 303 + d, 316 + d, 3, 4); o.tilt = sd * T(f, [[290, 0.03], [308, -0.06], [322, 0.02]]); o.lean = sd * 0.025 * Math.sin((f - 290) * 0.2); o.sq = 0.01 * Math.sin((f - 290) * 0.4 + sd); return o; }
  const run = (v: number, k = 1) => { walk(o, (f - 300) * v + (w === "p1" ? 1.4 : 0), 0.15, 0.13, 1, k); o.hop += 0.012 * k; };
  if (id === 10) { run(0.62); o.turn = 0.34; o.look = [0.7, 0.05]; o.lean += 0.06; o.mouth = w === "p0" ? "half" : "smile"; o.mk = 1; o.brow = 5; o.tilt = 0.03 * Math.sin((f - 324) * 0.31); return o; }
  if (id === 11) { const s = BEAT.sign + 4, a = smooth((f - s) / 3), g = smooth((f - BEAT.gaze) / 5); walk(o, (f - 364) * 0.3, 0.02, 0.03, 1, 1 - g); o.look = [T(f, [[s, 0], [s + 3, -0.1], [BEAT.gaze, 0]]), T(f, [[s - 1, 0], [s + 2, -0.95], [BEAT.gaze, -0.95], [BEAT.gaze + 5, 0.98]])]; o.pitch = -0.3 * a * (1 - g) + 0.42 * g; o.eyeK = 0.35 * a + 0.2 * g; o.brow = 4 + 9 * a * (1 - 0.7 * g); o.worry = 8 * g; o.mouth = f < s ? "smile" : f < BEAT.gaze + 2 ? "o" : "wobble"; o.mk = 0.7; o.neck = 0.03 * g; o.tilt = T(f, [[364, 0.02], [BEAT.gaze, -0.03], [390, 0.07], [404, 0.06]]); o.bend = 0.06 * g; return o; }
  if (id === 12) {                    // watching every single step: the feet get in each other's way
    const e = f - d, W0 = BEAT.worse, ph = (e - 404) * 0.42, k = e < W0 ? 1 : 1 - smooth((e - W0) / 5); walk(o, ph, 0.1, 0.1, 1, k); o.look = [0.15, 0.95]; o.pitch = 0.36; o.eyeK = 0.4; o.brow = 7; o.worry = 9; o.mouth = "wobble"; o.mk = 1; o.turn = 0.12; o.lean += 0.13 * Math.sin((e - 404) * 0.55) * smooth((e - 404) / 6) * (e < W0 ? 1 : Math.exp(-(e - W0) / 7)); o.tilt = -0.7 * o.lean;
    if (e >= W0) { const g = smooth((e - W0) / 4) * (1 - 1.35 * smooth((e - 430) / 4)); o.lR = [0.12 * g, 0]; o.lL = [-0.12 * g, 0]; o.shrug = 0.03; o.eyeK = 0.55; if (e > 432) { o.look = [T(e, [[432, 0.15], [435, 0]]), T(e, [[432, 0.95], [435, 0.05]])]; o.pitch = 0.36 * (1 - smooth((e - 432) / 4)); o.mouth = "frown"; } } return o;
  }
  if (id === 13) { const n = smooth((f - BEAT.notice - d * 0.6) / 4); run(0.5 + 0.0, 1); o.look = [T(f, [[448, 0.1], [BEAT.notice + d * 0.6, 0.1], [BEAT.notice + 4 + d * 0.6, 0.35], [498, 0.75]]), 0.9 - 1.75 * n]; o.pitch = 0.3 * (1 - n) - 0.34 * n; o.eyeK = 0.25 + 0.55 * n; o.wet = 0.8 * n; o.pupil = 1 + 0.2 * n; o.brow = 5 + 9 * n; o.worry = 7 * (1 - n); o.mouth = n < 0.5 ? "wobble" : f < 474 + d ? "o" : "grin"; o.mk = 0.85; o.blush = 0.8 + 0.7 * n; o.turn = 0.1 + 0.18 * n; o.tilt = 0.05 * n; return o; }
  // BETTER!
  run(0.72); o.happy = f > 511 ? 1 : 0; o.look = [0.5, -0.8]; o.pitch = -0.25; o.eyeK = 0.5; o.wet = 0.6; o.brow = 11; o.mouth = "grin"; o.mk = 1; o.blush = 1.4; o.turn = 0.2; o.lean += 0.04; o.tilt = 0.06 * Math.sin((f - 498) * 0.36); return o;
};
/** ordinary blinks (hook = hook clock) */
const BL: Partial<Record<Who, number[]>> = { bean: [9, 39, 179, 262, 283, 632, 663, 724, 738, 750, 757], mini: [532, 604, 623], p0: [296, 321, 336, 354, 370, 396, 440, 452, 484], p1: [299, 318, 344, 433, 455, 490] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : playAct(who, f); if (!o.on) return o;
  const g = clockOf(f), hk = hookSide(f), E = SHOTS[0].b;
  for (const h of HOPS) if (h.w === who && (hk ? h.f < E : h.f >= E)) { const [a, b] = hk ? [C0, E] : cutAt(h.f + h.n); if (g < a || g >= b) continue; const q = hopA(g, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { if (hk !== p < E) continue; const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += 0.006 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.205, 0.056], TELL_SCR: [number, number, number] = [0.5, 0.8, 0.056];
export const BUB_WIN: [number, number] = [718, 772], TELL_WIN: [number, number] = [754, 772];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 3, BEAT.labelsOff, 4), bob: f > 758 && f < 772 ? Math.abs(Math.sin(((f - 758) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };
/** the big labels of the middle [text, from, settled, hold until, x, y (centre, share of the frame), cap height share, fill] */
export const LABELS: { s: string; f0: number; key: number; hold: number; x: number; y: number; cap: number; fill: string; edge: string; rot: number }[] = [
  { s: "WORSE!", f0: BEAT.worse - 3, key: BEAT.worse + 1, hold: 448, x: 0.5, y: 0.176, cap: 0.058, fill: "#ffffff", edge: "#e0245e", rot: -4 },
  { s: "BETTER!", f0: BEAT.better - 3, key: BEAT.better + 1, hold: 523, x: 0.5, y: 0.176, cap: 0.058, fill: "#ffffff", edge: "#12a85c", rot: 4 },
];

// ---------------- palette ----------------
export const WA_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  red: "#e8283f", redDk: "#a81440", cream: "#fff0cf", creamDk: "#f0c890", gold: "#ffd23c", goldDk: "#f2a42c", teal: "#0f9c9c", bench: "#6a3bc0", benchHi: "#9a6cf0",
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
const X = (x: number, z = BZ): V3 => [x, z === BZ ? BY : 0, z], ST = (x: number, z = 0): V3 => at(STUDY, x, 0, z), CO = (x: number): V3 => at(COCK, x, 0, 0);
/** THE HOOK camera (the hook clock): low behind the barrier, a wide lens looking up the tower */
const HOOK_K: CK[] = [FR(C0, X(-0.3), 1.22, 0.57, 72, 0, { cy: 0.68 }), FR(43, X(-0.27), 1.16, 0.57, 72, 0, { cy: 0.68, ease: "push" })];
/** the runners' camera: it travels with p0 */
const RUN = (a: number, b: number, w0: number, w1: number, fy: number, dx: number, yaw = 0, cy = 0.9): CK[] => [0, 1, 2, 3, 4].map((i) => { const f = a + ((b - 1 - a) * i) / 4; return FR(i === 4 ? b : f, ST(runAt("p0", f) + dx, PITCH.laneZ), w0 + ((w1 - w0) * i) / 4, fy, 45, yaw, { cy, ease: "lin" }); });
export const CAMS: Record<number, CK[]> = {
  2: [FR(43, X(-1.03, -0.9), 1.86, 0.36, 52, 0, { cy: 0.62 }), FR(65, X(-0.12, -0.9), 1.8, 0.36, 52, 0, { cy: 0.62, ease: "lin" })],
  3: [FR(65, X(-0.12), 1.62, 0.5, 25, 0, { cy: 0.97 }), FR(111, X(0.1), 1.5, 0.5, 25, 0, { cy: 0.97, ease: "push" })],
  4: [FR(111, SEAT, 0.6, 0.47, 30, 0, { cy: 0.62, hy: 0.62 }), FR(137, SEAT, 0.5, 0.47, 30, 0, { cy: 0.62, hy: 0.62, ease: "push" })],
  5: [FR(137, X(0.07), 1.2, 0.45, 40, 2.8, { cy: 0.97 }), FR(156, X(0.07), 1.22, 0.45, 40, 2.8, { cy: 0.97, ease: "push" }), FR(183, X(0.03), 1.57, 0.52, 46, 4.5, { cy: 0.97, ease: "push" })],
  6: [FR(183, X(0.12, -0.9), 1.9, 0.36, 50, 0, { cy: 0.6 }), FR(216, X(0.1, -0.9), 1.8, 0.36, 50, 0, { cy: 0.6, ease: "push" })],
  7: [FR(216, X(0.07), 1.26, 0.455, 40, 3, { cy: 0.97 }), FR(252, X(0.07), 1.2, 0.45, 40, 3, { cy: 0.97, ease: "push" })],
  8: [FR(252, X(0.05), 1.66, 0.52, 46, 4.5, { cy: 0.97 }), FR(290, X(0.05), 1.57, 0.515, 46, 4, { cy: 0.97, ease: "push" })],
  9: [FR(290, ST(0), 1.62, 0.5, 40, 0, { cy: 0.98 }), FR(324, ST(0), 1.54, 0.5, 40, 0, { cy: 0.98, ease: "push" })],
  10: RUN(324, 364, 1.95, 1.85, 0.35, -0.2),
  11: [FR(364, ST(0), 1.62, 0.55, 44, 0, { cy: 0.95 }), FR(404, ST(0), 1.52, 0.55, 44, 0, { cy: 0.95, ease: "push" })],
  12: [FR(404, ST(PITCH.laneX + 3.82, PITCH.laneZ), 1.95, 0.36, 45, 0, { cy: 0.9 }), FR(448, ST(PITCH.laneX + 4.4, PITCH.laneZ), 1.85, 0.36, 45, 0, { cy: 0.9, ease: "push" })],
  13: RUN(448, 498, 1.95, 1.85, 0.36, -0.25), 14: RUN(498, 523, 1.9, 1.8, 0.36, -0.15),
  15: [FR(523, CO(0), 1.6, 0.455, 40, 0, { cy: 1.3 }), FR(577, CO(0), 1.5, 0.455, 40, 0, { cy: 1.3, ease: "push" })],
  16: [FR(577, CO(0), 1.57, 0.455, 40, 0, { cy: 1.3 }), FR(628, CO(0), 1.53, 0.455, 40, 0, { cy: 1.3, ease: "push" })],
  17: [FR(628, X(0.07), 1.24, 0.455, 40, 3, { cy: 0.97 }), FR(668, X(0.07), 1.2, 0.45, 40, 3, { cy: 0.97, ease: "push" })],
  18: [FR(668, X(0), 1.57, 0.57, 88, -11, { cy: 0.68 }), FR(691, X(0), 1.66, 0.58, 88, -11, { cy: 0.68, ease: "push" })],
  19: [FR(691, X(0), 1.6, 0.5, 50, 0, { cy: 0.9 }), FR(717, X(0), 1.57, 0.5, 50, 0, { cy: 0.9, ease: "push" })],
  20: [FR(717, X(0.05), 1.57, 0.49, 28, 0, { cy: 0.97 }), FR(753, X(0.05), 1.5, 0.49, 28, 0, { cy: 0.97, ease: "push" })],
  21: [FR(753, X(0.1), 1.62, 0.5, 25, 0, { cy: 0.97 }), FR(780, X(0.1), 1.57, 0.5, 25, 0, { cy: 0.97, ease: "push" })],
  22: [FR(780, X(0), 1.2, 0.53, 36, 0, { cy: 0.97 }), FR(784, X(0), 1.22, 0.53, 36, 0, { cy: 0.97, ease: "lin" }), FR(792, X(0), 1.6, 0.56, 36, 0, { cy: 0.97, ease: "hit" }), FR(803, X(0), 1.57, 0.56, 36, 0, { cy: 0.97, ease: "lin" })],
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
export const camPlain = (id: number, f: number): Cam => ({ ...(hookSide(f) ? camKey(HOOK_K, clockOf(f)) : camKey(CAMS[id], f)), roll: rollAt(f) });
export const camAt = (id: number, f0: number): Cam => {
  let c = camPlain(id, f0); const hk = hookSide(f0), f = clockOf(f0), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(hk ? 1 : id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.2, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  if (hookSide(f)) return { cInf: 0.0003, focus: [0, HEAD_Y + BY, BZ] }; const s = SHOTS[id - 1];
  if (id === 4) return { cInf: 0.0008, focus: [SEAT[0], SEAT[1] + 0.6, SEAT[2] + 0.2] }; if (id === 2 || id === 6) return { cInf: 0.0003, focus: [0, HEAD_Y, -0.9] };
  if (s.place === "study") return { cInf: 0.0004, focus: id === 9 || id === 11 ? [200, HEAD_Y, 0.1] : [212, HEAD_Y, PITCH.laneZ] }; if (s.place === "cock") return { cInf: 0.0003, focus: [400, HEAD_Y, 0.2] };
  return { cInf: id === 22 ? 0.0001 : 0.0003, focus: [0, HEAD_Y + BY, BZ] };
};
