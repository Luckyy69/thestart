// "What?!" (YOU SAY WHAT?! ... and then you answer anyway). Echoic memory: a sound you did not attend to stays readable for a few seconds. Bean Stories short, timed to words.ts.
// TOTAL 744 frames (24.8 s); the mix is exactly MIX_SAMPLES = 1190400 samples at 48 kHz.
//
// THE PICTURE IDEA: THE SENTENCE IS A REAL THING. BEAN's friend, a huge polite LION, asks WANT PIZZA?; BEAN beams, completely empty, says WHAT?! ... and YES! before the lion can repeat it.
//   Inside his head the bubble flies in through a square hatch, is RECORDED by the ear staff, waits on a shelf, while THE BRAIN (a square robot with a loading bar on its forehead) watches a duck-shaped cloud. REPLAY. Not rude: BUFFERING (the whole world freezes in square blocks, 99%).
//   RUNNING JOKE: the lion's second sentence is always cut off. LAST LAUGH: now the lion is asked something ... WHAT?! His own bar jumps to 100 %, the world restarts = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, boardsAt (every speech bubble and word board), robotAt, staffAt, lampsAt, bubAt (the bubble inside), boxAt (the pizza), barAt (the loading bars), mosaicAt, duskAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/huh/cues.mjs [out.json]`.
// PLACES (metres): CAMP (0), SORT (60) = the post room, NOOK (72) = the brain's window, SHELF (84), LAMPS (96), SPLIT (108) = outside over inside, BTN (120) = the button.
// SAFETY + gates: projects/huh-short/HUH_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 744;
export const MIX_SAMPLES = 1190400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm evening sky */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["YOU SAY", false]], 104], [[["WHAT?!", true]], 156]];
export const HOOK_OUT = 58, HOOK_TOP = 0.092, HOOK_X = 0.6;
export const HOOK_PULSE = [14];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 744 frames = 60 beats = 15 bars of 4/4 at 145.16 BPM; beat k starts at frame k * 12.4 = sample k * 19840 */
export const LOOP_N = 30, BEATS = 60;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  wantPop: -3, nods: [9, 19, 29] as const, say: WF.say, freeze: 55, blinkL: 57, blinkR: 61, wind: 71, what: WF.what, mane: 77, hatUp: 78, hatDown: 86,
  tip: 101, inhale: 109, dots1: [113, 116, 119, 122] as const, yes1: WF.anyway, dotsGone1: 126, brow1: 134,
  so: WF.so, lookEach: 151, lookCam: 166, blinkBoth: 175, not: WF.not, dots2: 185, dotsGone2: 193,
  now: WF.now, sunSets: [203, 219] as const, lampsOn: WF.weird, hatch: 212, dive: 223, shutter: 226,
  room: WF.you5, bubIn: 236, bubLand: WF.hear2, lampOn: WF.it2, brain: WF.you6, staffHop: [276, 284, 292] as const,
  but: WF.but, staffJump: 316, recorded: WF.recorded, proud: 336, and: WF.and3, bubUp: 352, bubShelf: 370, lamps: [377, 381, 385, 389] as const,
  out: [WF.few, WF.seconds + 3, 423] as const, split: WF.so2, dots3: [446, 457, 468] as const, wake: WF.again, gulp: 486,
  btn: WF.your4, crouch: 503, leap: 514, replay: WF.replay, bubGo: 531, flood: 534,
  dots4: [545, 549, 553] as const, yes2: 557, offended: 566, hatTilts: [571, 592] as const, rude: WF.rude,
  buf0: 607, buffering: WF.buffering, unfreeze: WF.has, boxIn: 645, boxLands: 658, bubble: WF.happened, boxOpens: 664, bliss: 676, tell: WF.tell, labelsOff: 706,
  share: 706, lionNods: 711, whatL: 717, deadpan: 723, full: 735, mosaic: 736, swap: 740, endF: TOTAL,
} as const;

export type Look = "camp" | "dusk" | "room" | "roomDim" | "flash" | "split" | "stuck";
export type Place = "camp" | "sort" | "nook" | "shelf" | "lamps" | "split" | "btn";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 43, "camp", "camp"),        // THE HOOK: WANT PIZZA? pops; BEAN beams, nods, nobody at home
  S(2, 43, 74, "camp", "camp"),       // you say: the smile freezes
  S(3, 74, 97, "camp", "camp"),       // WHAT?!: crash; the mane blows back
  S(4, 97, 146, "camp", "camp"),      // the lion breathes in to repeat it ... YES!
  S(5, 146, 201, "camp", "camp"),     // so did you hear it, or NOT?!: at each other, at us
  S(6, 201, 234, "dusk", "camp"),     // the weird part: the sun drops, a hatch beside his ear
  S(7, 234, 269, "room", "sort"),     // you DID hear it: the bubble sails into the post room
  S(8, 269, 302, "room", "nook"),     // not LISTENING: the brain watches a duck
  S(9, 302, 350, "room", "sort"),     // RECORDED
  S(10, 350, 395, "room", "shelf"),   // the shelf, four lamps
  S(11, 395, 437, "roomDim", "lamps"),// they go out one by one
  S(12, 437, 495, "split", "split"),  // outside in slow motion, inside the last lamp
  S(13, 495, 554, "room", "btn"),     // REPLAY
  S(14, 554, 597, "camp", "camp"),    // YES! ... not RUDE: the lion, offended
  S(15, 597, 643, "stuck", "camp"),   // BUFFERING
  S(16, 643, TOTAL, "camp", "camp"),  // THE LAST LAUGH
];
export const XFADE: Record<number, number> = {};
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = { 1: 0.81, 2: 0.81, 3: 0.81, 4: 0.81, 5: 0.81, 6: 0.81, 7: 0.755, 8: 0.79, 9: 0.755, 10: 0.79, 11: 0.79, 12: 0.81, 13: 0.8, 14: 0.81, 15: 0.81, 16: 0.81 };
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


// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const CAMP: V3 = [0, 0, 0], SORT: V3 = [60, 0, 0], NOOK: V3 = [72, 0, 0], SHELF: V3 = [84, 0, 0], LAMPS: V3 = [96, 0, 0], SPLIT: V3 = [108, 0, 0], BTN: V3 = [120, 0, 0];
export const originOf = (p: Place): V3 => ({ camp: CAMP, sort: SORT, nook: NOOK, shelf: SHELF, lamps: LAMPS, split: SPLIT, btn: BTN })[p];
/** where the two friends stand (the lion a little further back: air between them) */
export const PB: V3 = [-0.39, 0, 0], PL: V3 = [0.375, 0, -0.42];
/** the wide low picnic counter in front of them (the calm ground of the captions) */
export const CNT = { x0: -2.6, x1: 2.6, z0: 0.42, z1: 0.95, y: 0.93 };
/** the belt of the post room: top, front, back */
export const BELT = { y: 0.62, z0: 0.3, z1: 0.95 };
/** the hatches of the post room (x, y of the middle; half size) */
export const HAT = { x: 0.8, y: 2.12, r: 0.36, z: -1.0 };
/** the hatch beside BEAN's ear (world; half size of its opening) */
export const EARH: V3 = [PB[0] + 0.33, 1.3, 0.14];
export const EARR = 0.125;
/** the split wall: the opening */
export const WIN = { x0: -1.0, x1: 1.0, y0: 1.84, y1: 3.5, z: -0.3 };
/** the button: half width, rest height of its top */
export const BT = { w: 0.58, y0: 0.62, y1: 1.12, z0: -0.45, z1: 0.32 };

// ================================================================ LIGHT ================================================================
/** the evening falls 0..1 (the weird part) */
export const duskK = (f: number): number => (shotAt(f).id === 6 ? smooth((f - BEAT.sunSets[0]) / (BEAT.sunSets[1] - BEAT.sunSets[0])) : 0);
/** (contract of the kit) */
export const duskAt = (f: number): number => duskK(f);
/** the camper windows 0..1 */
export const winLampAt = (f: number): number => (shotAt(f).id === 6 ? smooth((f - BEAT.lampsOn) / 4) : 0);
/** the light of the REPLAY 0..1 */
export const flashAt = (f: number): number => (shotAt(f).id === 13 && f >= BEAT.replay ? smooth((f - BEAT.replay + 1) / 2) * (0.55 + 0.45 * Math.exp(-(f - BEAT.replay) / 9)) : 0);
/** the look now: from, to, how far */
export const lookMix = (f: number): [Look, Look, number] => {
  const id = shotAt(f).id; if (id === 6) return ["camp", "dusk", duskK(f)]; if (id === 13) return ["room", "flash", flashAt(f)]; if (id === 15) return ["camp", "stuck", smooth((f - BEAT.buf0) / 5)];
  if (id === 11) return ["room", "roomDim", 0.25 * BEAT.out.reduce((n, e) => n + smooth((f - e) / 3), 0) + 0.1]; if (id === 16) return ["stuck", "camp", smooth((f - 643) / 4)]; return [shotAt(f).look, shotAt(f).look, 0];
};
/** BUFFERING: the picture in square blocks. k = 0..1 how many blocks have locked; full = also over the figures (the restart); t = the slow clock of the wandering blocks */
export const mosaicAt = (f: number): { k: number; full: boolean; t: number } => {
  const id = shotAt(f).id; if (id === 15) return { k: smooth((f - BEAT.buf0) / (BEAT.buffering + 2 - BEAT.buf0)), full: false, t: f - BEAT.buf0 };
  if (id === 16 && f < 650) return { k: 1 - smooth((f - 643) / 6), full: false, t: f - BEAT.buf0 }; if (id === 16 && f >= BEAT.mosaic) return { k: f < BEAT.swap ? smooth((f - BEAT.mosaic + 1) / 3) : 1 - smooth((f - BEAT.swap - 0.4) / 3.6), full: true, t: f - BEAT.mosaic }; return { k: 0, full: false, t: 0 };
};

// ================================================================ THE BOARDS: every speech bubble and word outside ================================================================
export type BoardK = "want" | "dots" | "what" | "yes" | "share";
/** x, y = the middle on the screen (0..1), w = the width (share of the picture), k = the pop (0..1.2), rot, tail = which side its tail points to and how far, n = how many dots */
export type Board = { w: BoardK; x: number; y: number; s: number; k: number; rot: number; tail: number; n: number };
const Bd = (w: BoardK, x: number, y: number, s: number, k: number, o: Partial<Board> = {}): Board => ({ w, x, y, s, k, rot: 0, tail: 0.2, n: 3, ...o });
/** a board that SLAMS in: big, over, settled (kf = the frame it lands) */
export const slam = (f: number, kf: number) => (f < kf - 2 ? 0 : k1(f, [[kf - 2.5, 0.3], [kf, 1.13], [kf + 2, 0.96], [kf + 4, 1.02], [kf + 6, 1]]));
const bye = (f: number, f0: number, n = 4) => (f < f0 ? 1 : k1(f, [[f0, 1], [f0 + 1, 1.06], [f0 + n, 0]]));
const wantK = (g: number) => k1(g, [[-4, 0.02], [-1, 0.72], [2, 1.12], [4.5, 0.96], [7, 1]]);
export const boardsAt = (f: number): Board[] => {
  const id = shotAt(f).id, out: Board[] = [];
  if (id === 1) out.push(Bd("want", 0.66, 0.292, 0.42, wantK(f) * (1 + 0.018 * Math.max(0, ...BEAT.nods.map((n) => ring(f, n + 2, 1, 3, 0.9)))), { tail: 0.16, rot: 0.02 * Math.sin(f * 0.13) }));
  if (id === 3) out.push(Bd("what", 0.5, 0.215, 0.8, slam(f, BEAT.what), { tail: -0.24, rot: -0.045 + 0.05 * Math.exp(-Math.max(0, f - BEAT.what) / 3) * Math.cos((f - BEAT.what) * 0.9) }));
  if (id === 4) { const n = BEAT.dots1.filter((e) => f >= e).length - 1, sh = f >= BEAT.yes1 ? smooth((f - BEAT.yes1) / 4) : 0; if (f >= BEAT.dots1[0] && f < BEAT.yes1 + 5) out.push(Bd("dots", 0.69 + 0.1 * sh, 0.285 - 0.02 * sh, 0.4, pop(f, BEAT.dots1[0], 4) * (1 + 0.012 * n) * (1 - 0.98 * sh), { tail: 0.1, n: Math.max(0, n), rot: 0.35 * sh })); if (f >= BEAT.yes1 - 2) out.push(Bd("yes", 0.43, 0.25, 0.6, slam(f, BEAT.yes1), { tail: -0.16, rot: -0.05 })); }
  if (id === 5 && f >= BEAT.dots2 && f < BEAT.dotsGone2 + 4) out.push(Bd("dots", 0.66, 0.165, 0.27, pop(f, BEAT.dots2, 4) * bye(f, BEAT.dotsGone2), { tail: 0.05, n: 1 }));
  if (id === 12) { const g = BEAT.dots3; out.push(Bd("dots", 0.52, 0.105, 0.32, k1(f, [[440, 0.02], [447, 0.55], [457, 0.72], [468, 0.88], [490, 1]]), { tail: 0.24, n: g.filter((e) => f >= e).length })); }
  if (id === 14) { const sh = f >= BEAT.yes2 ? smooth((f - BEAT.yes2) / 4) : 0; if (f < BEAT.yes2 + 5) out.push(Bd("dots", 0.72 + 0.06 * sh, 0.215, 0.32, k1(f, [[554, 0.8], [556, 1]]) * (1 - 0.98 * sh), { tail: 0.06, n: 2, rot: 0.3 * sh })); if (f >= BEAT.yes2 - 2 && f < 580) out.push(Bd("yes", 0.33, 0.192, 0.45, slam(f, BEAT.yes2) * bye(f, 575, 5), { tail: -0.12, rot: -0.05 })); }
  if (id === 16) {
    if (f >= BEAT.share && f < BEAT.whatL + 2) out.push(Bd("share", 0.36, 0.3, 0.5, pop(f, BEAT.share, 4) * bye(f, BEAT.whatL - 2, 4), { tail: -0.1 }));
    if (f >= BEAT.whatL - 2 && f < BEAT.swap) out.push(Bd("what", 0.56, 0.195, 0.62, slam(f, BEAT.whatL), { tail: 0.25, rot: 0.03 }));
    if (f >= BEAT.swap) out.push(Bd("want", 0.66, 0.292, 0.42, wantK(f - TOTAL), { tail: 0.16, rot: 0.02 * Math.sin((f - TOTAL) * 0.13) }));
  }
  return out.filter((b) => b.k > 0.03);
};
/** THE LOADING BARS over the heads: on 0..1 (pop), p = 0..1 how full, label = the word above it */
export const barAt = (f: number): { on: number; p: number; pct: string; big: boolean } | null => {
  const id = shotAt(f).id; if (id === 15 && f >= BEAT.buffering - 3) return { on: slam(f, BEAT.buffering), p: 0.9 + 0.09 * (0.5 - 0.5 * Math.cos(((f - BEAT.buffering) / 12.4) * Math.PI * 2)) * smooth((f - BEAT.buffering) / 5), pct: "99%", big: true };
  if (id === 16 && f >= BEAT.whatL && f < BEAT.swap) return { on: pop(f, BEAT.whatL + 1, 4), p: f >= BEAT.full ? 1 : 0.9 + 0.06 * (0.5 - 0.5 * Math.cos(((f - BEAT.whatL) / 9) * Math.PI * 2)), pct: f >= BEAT.full ? "100%" : "99%", big: false }; return null;
};

// ================================================================ THE PIZZA BOX ================================================================
/** p = the middle of its base, open 0..1, sq, rot */
export const boxAt = (f: number): { p: V3; open: number; sq: number; rot: number; glow: number } | null => {
  if (shotAt(f).id !== 16 || f < BEAT.boxIn || f >= BEAT.swap) return null; const u = clamp01((f - BEAT.boxIn) / (BEAT.boxLands - BEAT.boxIn)), T: V3 = [0.0, CNT.y, 0.68], A: V3 = [1.15, CNT.y, 0.68], open = f >= BEAT.full ? 1 - smooth((f - BEAT.full) / 3) : Math.max(0, whip(f, BEAT.boxOpens, 9, 0.02, 0.12));
  return { p: [A[0] + (T[0] - A[0]) * (1 - (1 - u) ** 2.2), A[1] + (T[1] - A[1]) * u * u + 0.045 * Math.sin(u * Math.PI), A[2] + (T[2] - A[2]) * u], open, sq: ring(f, BEAT.boxLands, -0.2, 3, 0.9), rot: -0.05 * Math.sin(u * Math.PI), glow: smooth((f - BEAT.boxOpens - 2) / 4) * open };
};

// ================================================================ INSIDE ================================================================
export type RMouth = "smile" | "bliss" | "flat" | "o" | "grin" | "wobble";
/** THE BRAIN: p = the middle of its feet (world), s = metres per unit; bar = its forehead 0..1 */
export type Robot = { p: V3; s: number; hop: number; sq: number; roll: number; turn: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: RMouth; happy: number; eyeK: number; pupil: number; bar: number; hot: number };
const R0 = (p: V3, s: number, o: Partial<Robot> = {}): Robot => ({ p, s, hop: 0, sq: 0, roll: 0, turn: 0, look: [0, 0], lid: 0, brow: 0, worry: 0, mouth: "smile", happy: 0, eyeK: 0, pupil: 1, bar: 0.3, hot: 0, ...o });
export const robotAt = (f: number): Robot | null => {
  const id = shotAt(f).id;
  if (id === 8) { const s = Math.sin((f - 269) * 0.14); return R0(at(NOOK, -0.5, 0.95, -0.1), 0.98, { turn: 0.55, look: [0.85, -0.5 + 0.1 * s], lid: 0.42 + 0.08 * s, mouth: "bliss", brow: 0.6, roll: 0.035 * s, sq: 0.022 * Math.sin((f - 269) * 0.28), bar: 0.16 + 0.05 * Math.floor((f - 269) / 11), pupil: 1.15 }); }
  if (id === 10) { const s = Math.sin((f - 350) * 0.14); return R0(at(SHELF, -0.56, 0.78, -0.25), 0.92, { turn: -0.6, look: [-0.85, -0.5], lid: 0.4 + 0.06 * s, mouth: "bliss", brow: 0.6, roll: -0.05 * s, sq: 0.03 * Math.sin((f - 350) * 0.507), bar: 0.26 + 0.05 * Math.floor((f - 350) / 12), pupil: 1.15 }); }
  if (id === 12) { // blissful ... something blinks ... the last lamp!
    const w = f >= BEAT.wake, k = smooth((f - BEAT.wake) / 3), s = Math.sin((f - 437) * 0.14) * (1 - k), pk = win(f, 461, 473, 2, 2); return R0(at(SPLIT, -0.34, 0.6, 0.0), 0.9, { turn: w ? 0.5 * k : -0.5 + 0.5 * pk, look: w ? [0.95 * k, -0.05] : [-0.8 + 0.8 * pk, -0.45 + 0.45 * pk], lid: w ? 0 : 0.42 - 0.2 * pk, mouth: w ? (f >= BEAT.gulp ? "wobble" : "o") : pk > 0.5 ? "flat" : "bliss", brow: w ? 1.5 : 0.5 + 0.6 * pk, worry: w ? k : 0, eyeK: w ? 1 : 0, pupil: w ? 0.62 : 1.15, roll: 0.04 * s, sq: ring(f, BEAT.wake, 0.12, 4, 0.9) + 0.02 * Math.sin((f - 437) * 0.28) * (1 - k) - 0.05 * win(f, BEAT.gulp, 492, 2, 3), hop: 0.12 * Math.sin(clamp01((f - BEAT.wake) / 7) * Math.PI), bar: w ? 0.55 + 0.3 * smooth((f - BEAT.wake) / 14) : 0.4 }); }
  if (id === 13) { // winds up on the button, leaps, lands: REPLAY
    const c = smooth((f - BEAT.crouch) / 9) * (f < BEAT.leap ? 1 : 0), u = clamp01((f - BEAT.leap) / (BEAT.replay - BEAT.leap)), a = f >= BEAT.leap && f < BEAT.replay, L = f >= BEAT.replay, d = L ? btnAt(f) : 0; const o = R0(at(BTN, 0, BT.y1 - d, -0.06), 1.0, { bar: L ? 1 : 0.6 + 0.35 * clamp01((f - 495) / 31), hot: flashAt(f), brow: 1.2, eyeK: 0.55, mouth: L ? "grin" : a ? "o" : "flat", look: a ? [0, 0.9] : L ? [0, -0.2] : [0, 0.9], lid: 0 });
    o.sq = -0.2 * c + (a ? 0.16 * Math.cos(u * Math.PI) ** 2 : 0) + ring(f, BEAT.replay, -0.26, 4, 0.75) + (f > 540 ? 0.05 * Math.sin((f - 540) * 0.507) : 0); o.hop = a ? 4 * 0.78 * u * (1 - u) : f > 536 ? 0.1 * Math.abs(Math.sin(((f - 536) / 12.4) * Math.PI)) : 0; o.happy = f > 531 ? 1 : 0; o.worry = c * 0.6; o.roll = f > 536 ? 0.05 * Math.sin(((f - 536) / 12.4) * Math.PI) : 0.025 * Math.sin(f * 1.5) * c; return o; }
  return null;
};
const T01 = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** THE EAR STAFF: v = which of the two (mint, lemon) */
export type Staff = { v: 0 | 1; p: V3; s: number; hop: number; sq: number; roll: number; turn: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: "smile" | "grin" | "flat" | "wobble" | "o" | "tight"; happy: number; eyeK: number; pupil: number; sweat: number; pad: number };
const Q0 = (v: 0 | 1, p: V3, s: number, o: Partial<Staff> = {}): Staff => ({ v, p, s, hop: 0, sq: 0, roll: 0, turn: 0, look: [0, 0], lid: 0, brow: 0, worry: 0, mouth: "smile", happy: 0, eyeK: 0, pupil: 1, sweat: 0, pad: 0, ...o });
const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };
export const staffAt = (f: number): Staff[] => {
  const id = shotAt(f).id, two = (o: V3, x: number, y: number, z: number, s: number): Staff[] => [Q0(0, at(o, -x, y, z), s), Q0(1, at(o, x, y, z), s)];
  if (id === 7) { const S = two(SORT, 0.86, 0.58, -0.1, 0.7), b = bubAt(f)!.p, L = f >= BEAT.bubLand; S.forEach((q, i) => { const e = 236 + i * 2, [h, sq] = hopS(f, BEAT.bubLand + 1 + i, 9, 0.2, 2); q.look = L ? [i ? -0.8 : 0.8, 0.3] : [Math.max(-1, Math.min(1, (b[0] - q.p[0]) * 1.2)), Math.max(-1, Math.min(0.6, (1.1 - b[1]) * 1.1))]; q.turn = (i ? -1 : 1) * 0.35; q.mouth = L ? "grin" : f < e ? "smile" : "o"; q.brow = L ? 1 : 0.8 * smooth((f - e) / 3); q.eyeK = L ? 0.2 : 0.8 * smooth((f - e) / 3); q.hop = h; q.sq = sq + ring(f, e, 0.08, 4, 0.9); q.pad = 0.8 * win(f, 234, 247, 1, 6) + win(f, 257, 266, 1, 4); q.happy = f > 260 ? 1 : 0; q.roll = 0.03 * Math.sin(f * 0.25 + i); }); return S; }
  if (id === 8) { // look! it's here! ... nobody listens
    const o = Q0(0, at(NOOK, bubAt(f)!.p[0] - NOOK[0] - 0.56, 0.6, 0.55), 0.5, { mouth: "o", brow: 1, eyeK: 0.6, look: [0.1, -0.8], turn: 0.2 }); for (const e of BEAT.staffHop) { const [h, q] = hopS(f, e, 7, 0.24, 2); o.hop += f < e + 7 && f >= e ? h : 0; o.sq += f >= e - 2 && f < e + 8 ? q * 0.7 : 0; } if (f > 295) { o.mouth = "flat"; o.eyeK = 0; o.lid = 0.35; o.look = [0, 0]; o.brow = 0; } return [o]; }
  if (id === 9) { const S = two(SORT, 0.88, 0.58, -0.1, 0.7), n = BEAT.recorded; S.forEach((q, i) => { const [h, sq] = hopS(f, BEAT.staffJump, n - BEAT.staffJump, 0.42, 5), pr = smooth((f - BEAT.proud) / 4); q.hop = f < n ? h : 0.1 * Math.abs(Math.sin(((f - n) / 12.4) * Math.PI)) * smooth((f - n - 6) / 3) * (1 - pr); q.sq = sq + 0.05 * pr + 0.012 * Math.sin(f * 0.3) * pr; q.mouth = f < n ? (f > BEAT.staffJump - 5 ? "tight" : "smile") : "grin"; q.happy = f > n + 4 ? 1 : 0; q.brow = f < n ? 0.4 : 1; q.look = f < n ? [i ? -0.8 : 0.8, 0.5] : [0, 0]; q.turn = (i ? -1 : 1) * 0.35 * (1 - pr); q.roll = (i ? 1 : -1) * 0.05 * pr; }); return S; }
  if (id === 10) { const o = Q0(1, at(SHELF, 0.56, 0.6, 0.1), 0.56), L = f >= BEAT.bubShelf; o.look = [0.1, -0.9]; o.brow = 0.8; o.mouth = L ? "grin" : "o"; o.eyeK = 0.4; o.sq = -0.08 * win(f, 356, 370, 4, 2) + ring(f, BEAT.bubShelf, 0.1, 4, 0.9); for (const e of BEAT.lamps) o.sq += ring(f, e, 0.045, 2.5, 1.1); o.hop = 0.16 * Math.sin(clamp01((f - BEAT.bubShelf - 1) / 8) * Math.PI); return [o]; }
  if (id === 11) { const S = two(LAMPS, 0.55, 0.56, 0, 0.98), n = BEAT.out.filter((e) => f >= e).length, sh = [0.0, 0.3, 0.65, 1][n]; S.forEach((q, i) => { q.look = [i ? -0.45 : 0.45, -0.95]; q.turn = (i ? -1 : 1) * 0.2; q.mouth = n === 0 ? "smile" : n === 1 ? "tight" : "wobble"; q.brow = 0.5 + 0.4 * n; q.worry = 0.4 * n; q.eyeK = 0.3 * n; q.pupil = 1 - 0.13 * n; q.sweat = n >= 2 ? 1 : 0; q.sq = -0.03 * n + 0.014 * sh * Math.sin(f * 1.7 + i * 2); q.roll = 0.012 * sh * Math.sin(f * 1.4 + i); for (const e of BEAT.out) q.sq += ring(f, e + i, 0.08, 3, 1); if (n === 3 && f >= 429) { q.look = [i ? -0.95 : 0.95, 0]; } }); return S; }
  if (id === 13) { const o = Q0(0, at(BTN, -0.82, 0.6, 0.3), 0.44, { look: [0.8, -0.6], turn: 0.3, brow: 1, mouth: "tight", eyeK: 0.4 }); if (f >= BEAT.replay) { o.mouth = "grin"; o.happy = 1; const g = f - BEAT.replay; o.hop = 0.3 * Math.abs(Math.sin((g / 12.4) * Math.PI)); o.sq = 0.08 * Math.cos((g / 12.4) * 2 * Math.PI + Math.PI); } else if (f >= BEAT.crouch) o.sq = -0.1 * T01(f, BEAT.crouch, BEAT.leap); return [o]; }
  return [];
};
/** THE BUBBLE INSIDE, on its tray: p = the middle of its foot (world), s = metres; tag 0 = blank, > 0 = RECORDED (its pop) */
export const bubAt = (f: number): { p: V3; s: number; sq: number; roll: number; tag: number; tray: boolean; dim: number } | null => {
  const id = shotAt(f).id, o = { s: 0.8, sq: 0, roll: 0, tag: 0, tray: true, dim: 0 };
  if (id === 7) { const u = clamp01((f - BEAT.bubIn) / (BEAT.bubLand - BEAT.bubIn)), e = smooth(u), A: V3 = [-HAT.x, HAT.y - 0.3, HAT.z - 0.35], Z: V3 = [0, BELT.y, 0.6]; return { ...o, s: 0.56 + 0.24 * e, p: at(SORT, A[0] + (Z[0] - A[0]) * e, A[1] + (Z[1] - A[1]) * u * u + 0.16 * Math.sin(u * Math.PI), A[2] + (Z[2] - A[2]) * Math.min(1, u * 1.3)), roll: 0.12 * Math.sin(u * Math.PI * 2), sq: ring(f, BEAT.bubLand, -0.16, 4, 0.85) }; }
  if (id === 8) return { ...o, s: 0.52, p: at(NOOK, -0.3 + 0.029 * (f - 269), BELT.y, 0.62), sq: 0.012 * Math.sin(f * 0.9), tag: 0 };
  if (id === 9) return { ...o, p: at(SORT, 0, BELT.y, 0.6), sq: ring(f, BEAT.recorded, -0.13, 4, 0.8) + ring(f, 304, 0.03, 4, 0.9), tag: f < BEAT.recorded - 2 ? 0 : slam(f, BEAT.recorded) };
  if (id === 10) { const u = smooth((f - BEAT.bubUp) / (BEAT.bubShelf - BEAT.bubUp - 1)); return { ...o, s: 0.76, p: at(SHELF, 0.52, BELT.y + 0.05 + (1.52 - BELT.y - 0.05) * u + 0.07 * Math.sin(clamp01((f - 362) / 8) * Math.PI), 0.36 - 0.36 * smooth((f - 362) / 7)), tag: 1, sq: ring(f, BEAT.bubShelf, -0.08, 3, 0.9) }; }
  if (id === 11) { const n = BEAT.out.filter((e) => f >= e).length; return { ...o, s: 0.86, p: at(LAMPS, 0, 2.28, 0.05), tag: 1, sq: 0.008 * n * Math.sin(f * 1.6) + BEAT.out.reduce((a, e) => a + ring(f, e, -0.05, 3, 1), 0), roll: 0.006 * n * Math.sin(f * 1.3), dim: 0.13 * n }; }
  if (id === 12) return { ...o, s: 0.58, p: at(SPLIT, 0.58, BELT.y, 0.2), tag: 1, sq: 0.012 * Math.sin(f * 1.6), dim: 0.25 };
  if (id === 13) { const g = f - BEAT.bubGo, w = -0.2 * win(f, BEAT.replay, BEAT.bubGo, 3, 1); return { ...o, s: 0.44, p: at(BTN, 0.8, BELT.y + (g > 0 ? 0.035 * g * g + 0.06 * g : 0), 0.3), tag: 1, sq: g > 0 ? 0.14 * Math.exp(-g / 6) : w, roll: 0 }; }
  return null;
};
/** the four squares 0..1.3 (a pop when they light up, a last flash when they go out); the last one blinks */
export const lampsAt = (f: number): number[] => {
  const id = shotAt(f).id; if (id === 10) return BEAT.lamps.map((e) => (f < e ? 0 : 1 + 0.35 * Math.exp(-(f - e) / 3))); const bl = (g: number, p: number) => 0.62 + 0.38 * Math.cos((g / p) * Math.PI * 2);
  if (id === 11) return [0, 1, 2, 3].map((i) => (i === 0 ? (f < BEAT.out[2] ? 1 : bl(f - BEAT.out[2], 12.4)) : f < BEAT.out[3 - i] ? 1 : Math.max(0, 1.3 * (1 - (f - BEAT.out[3 - i]) / 3)))); if (id === 12) return [bl(f - 437, f < BEAT.wake ? 12.4 : 8), 0, 0, 0]; return [0, 0, 0, 0];
};
/** how far the button is pressed (m) */
export const btnAt = (f: number): number => (shotAt(f).id !== 13 || f < BEAT.replay ? 0 : 0.13 * k1(f, [[526, 0.9], [527, 1.12], [530, 0.92], [533, 1], [540, 1], [546, 0.85]]));
/** the duck-shaped cloud: x in the window (m) */
export const duckAt = (f: number): number => (shotAt(f).id === 8 ? 0.14 - 0.0027 * (f - 269) : 0);
/** the hatch beside his ear: its size 0..1, its shutter 0..1 */
export const earAt = (f: number): { k: number; up: number } => (shotAt(f).id === 6 ? { k: pop(f, BEAT.hatch, 6), up: smooth((f - BEAT.shutter) / 6) } : { k: 0, up: 0 });

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "lion";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "lion"], ALL: Who[] = ["lion", "bean"];
export const SIZE: Record<Who, number> = { bean: 1, lion: 1.06 };
export const partOf = (_w: Who, _id: number): "all" | "car" | "head" => "all";
export const inShot = (id: number): Who[] => ([1, 3, 4, 5, 12, 14, 15, 16].includes(id) ? ["bean", "lion"] : id === 2 || id === 6 ? ["bean"] : []);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined; if (id === 12) return at(SPLIT, w === "bean" ? -0.52 : 0.38, w === "bean" ? 0.94 : 0.84, w === "bean" ? -0.62 : -0.8);
  if (id === 5) return w === "bean" ? [-0.47, 0, 0] : [0.47, 0, -0.1]; if (id === 14) return w === "bean" ? [-0.52, 0, -0.1] : [0.44, 0, 0]; return w === "bean" ? [...PB] : [...PL];
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0.25, id: "WANTPIZZA", in: [1] }, ...BEAT.nods.map((f, i) => ({ f, kick: 0, id: "nod" + (i + 1), in: [1] })), { f: BEAT.freeze, kick: 0, id: "smilefreezes", in: [2] }, { f: BEAT.what, kick: 1.5, id: "WHAT", in: [3] }, { f: BEAT.hatDown, kick: 0.15, id: "hatlands", in: [3] },
  { f: BEAT.tip, kick: 0, id: "hattip", in: [4] }, { f: BEAT.inhale, kick: 0, id: "lioninhales", in: [4] }, ...BEAT.dots1.slice(1).map((f, i) => ({ f, kick: 0, id: "dot" + (i + 1), in: [4] })), { f: BEAT.yes1, kick: 1.3, id: "YES", in: [4] },
  { f: BEAT.not, kick: 0.8, id: "NOT", in: [5] }, { f: BEAT.dots2, kick: 0, id: "dotsagain", in: [5] }, { f: BEAT.lampsOn, kick: 0.2, id: "WINDOWSON", in: [6] }, { f: BEAT.hatch, kick: 0.3, id: "HATCH", in: [6] },
  { f: BEAT.bubLand, kick: 0.8, id: "BUBBLELANDS", in: [7] }, { f: BEAT.lampOn, kick: 0.2, id: "ding", in: [7] }, { f: BEAT.recorded, kick: 1.4, id: "RECORDED", in: [9] }, { f: BEAT.bubShelf, kick: 0.5, id: "shelved", in: [10] }, ...BEAT.lamps.map((f, i) => ({ f, kick: 0.12, id: "lamp" + (i + 1), in: [10] })),
  ...BEAT.out.map((f, i) => ({ f, kick: 0.45, id: "lampout" + (i + 1), in: [11] })), { f: BEAT.wake, kick: 0.6, id: "WAKES", in: [12] }, { f: BEAT.leap, kick: 0, id: "leap", in: [13] }, { f: BEAT.replay, kick: 1.6, id: "REPLAY", in: [13] }, { f: BEAT.bubGo, kick: 0.3, id: "bubbleshoots", in: [13] },
  { f: BEAT.yes2, kick: 1.1, id: "YES2", in: [14] }, { f: BEAT.rude, kick: 0, id: "eyebrow", in: [14] }, { f: BEAT.buffering, kick: 1.2, id: "BUFFERING", in: [15] }, { f: BEAT.boxLands, kick: 0.6, id: "PIZZALANDS", in: [16] }, { f: BEAT.boxOpens, kick: 0, id: "boxopens", in: [16] }, { f: BEAT.share, kick: 0.2, id: "SHARE", in: [16] }, { f: BEAT.whatL, kick: 1.2, id: "LIONWHAT", in: [16] }, { f: BEAT.full, kick: 0.3, id: "HUNDRED", in: [16] }, { f: BEAT.swap, kick: 0, id: "RESTART", in: [16] },
];
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how blue a figure is (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => 0.3 * duskK(f);
export const warmOf = (w: Who, f: number): number => { const b = boxAt(f); return b && w === "lion" ? 0.5 * b.glow : 0; };
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
/** see yo: p = base (world); hop (m up); sq (squash); lean (rad, + = screen-right); turn (-1..1); tilt; lids; look; brow; mouth + mk; blush; happy; pitch; neck, shrug; bend; aR / aL arms [out, up]; lR / lL legs [out, up]; spin = turning round himself (rad); worry; eyeK; pupil; wet */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatch: number; hush: number; hatY: number; hatX: number; hatR: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatch: 0, hush: 0, hatY: 0, hatX: 0, hatR: 0, ...o });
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
const cr = (f: number, e: number, a: number, d = 4) => ring(f, e, a, d, 0.85);
/** THE EMPTY BEAMING FACE: the biggest smile, a knowing nod, and nobody at home: tiny pupils that slowly drift apart */
const empty = (o: Pose, g: number, dr: number) => { o.mouth = "grin"; o.mk = 1.15; o.eyeK = 0.55; o.pupil = 0.7; o.cross = -0.42 * dr; o.look = [0, -0.05]; o.brow = 11; o.blush = 1.3; let n = 0; for (const e of [9, 19, 29, 39]) n += Math.sin(clamp01((g - e + 4) / 8) * Math.PI); o.pitch = 0.95 * n; o.sq += -0.035 * n; o.tilt = 0.045 * Math.sin(g * 0.16); };
/** the hook as BEAN and the lion live it (g < 0 = the last frames of the film) */
const hookBean = (o: Pose, g: number) => { empty(o, g, smooth((g - 4) / 26)); o.turn = 0.14; o.sq += 0.03 * Math.exp(-Math.max(0, g + 2) / 5) * Math.cos(g * 0.7); };
const hookLion = (o: Pose, g: number) => { o.turn = -0.3; o.look = [-0.7, 0.05]; o.mouth = "smile"; o.mk = 1; o.brow = 6 + 5 * Math.exp(-Math.max(0, g + 1) / 8); o.lean = -0.05 * smooth((g + 5) / 7) * (1 - 0.5 * smooth((g - 12) / 10)); o.sq += 0.055 * Math.exp(-Math.max(0, g) / 4) * Math.cos(g * 0.8) + 0.012 * Math.sin(g * 0.3); o.hatY = 0.05 * Math.max(0, Math.sin(clamp01((g + 3) / 9) * Math.PI)); lids(o, 0.12); o.tilt = -0.04 * smooth((g - 14) / 8); };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.006 * Math.sin(f * 0.273);
  if (id === 1) { hookBean(o, f); return o; }
  if (id === 2) { // the nod runs out; the smile stays on alone; one eye blinks, then the other
    empty(o, f, 1); const z = smooth((f - BEAT.freeze) / 2); o.pitch *= 1 - z; o.cross = -0.42 * (1 - smooth((f - 64) / 3)); o.lidL = lidEnv(f, BEAT.blinkL, 1.5, 1.5, 1.5); o.lidR = lidEnv(f, BEAT.blinkR, 1.5, 1.5, 1.5); o.mouth = f < 66 ? "grin" : "wobble"; o.mk = 1.15; o.look = [T(f, [[64, 0], [66, 0.85], [68.5, 0.85], [70, -0.85], [72.5, -0.85], [74, 0]]), 0]; o.pupil = 0.62; o.sq += -0.07 * smooth((f - BEAT.wind) / 3) + ring(f, BEAT.freeze, 0.02, 4, 0.9); o.shrug = 0.03 * smooth((f - 66) / 4); o.tilt *= 1 - z; return o; }
  if (id === 3) { const g = f - BEAT.what, k = smooth((g + 1.5) / 2), s = smooth((g - 12) / 5); o.turn = 0.1 + 0.2 * k; o.look = [0.7 * k, 0]; o.mouth = "o"; o.mk = g < 0 ? 0.2 : 1.05 - 0.45 * s; o.eyeK = 0.5 + 0.5 * k; o.pupil = 0.75; o.brow = 12 + 4 * k; o.lean = -0.05 * (1 - k) + 0.02 * k * (1 - 0.5 * s); o.sq += -0.08 * (1 - k) + 0.13 * k * Math.exp(-Math.max(0, g) / 5) + 0.02 * k; o.shrug = 0.05 * k; o.bL = 0; o.bR = 7 * s; o.tilt = 0.08 * s; return o; }
  if (id === 4) { // waits, waits ... it arrives ... YES!
    const g = f - BEAT.yes1, L = smooth((f - 118) / 3), Y = g >= -1; o.turn = 0.26 * (1 - smooth((g + 1) / 3)); o.look = [T(f, [[97, 0.7], [112, 0.7], [115, 0], [130, 0]]), T(f, [[97, 0], [113, 0], [116, -0.85], [122, -0.85], [125, 0]])]; o.mouth = Y ? "grin" : f < 112 ? "flat" : "purse"; o.mk = 1.1; o.brow = Y ? 13 : 5 + 5 * L; o.bR = Y ? 0 : 5 * (1 - L); o.eyeK = Y ? 0.5 : 0.25 * L; o.tilt = Y ? 0.05 * Math.sin(g * 0.3) : 0.09 * (1 - L); const h = hopA(f, 123, 0.12, 8, 4, 0.13); o.hop += h.y; o.sq += h.sq + 0.02 * Math.sin(Math.max(0, g) * 0.55); o.happy = g > 7 && g < 17 ? 1 : 0; o.blush = 1.3; o.wet = Y ? 0.7 : 0; return o; }
  if (id === 5) { const e = win(f, BEAT.lookEach, BEAT.lookCam, 4, 4), nt = f - BEAT.not, d = smooth((f - 168) / 4); o.turn = 0.5 * e + 0.32 * win(f, 186, 197, 2, 3); o.look = [0.85 * e + 0.85 * win(f, 186, 197, 2, 3), 0.02 - 0.5 * win(f, 187, 196, 2, 3)]; o.mouth = f < 150 ? "grin" : d > 0.5 ? "flat" : "smile"; o.mk = 0.9; lids(o, Math.max(0.3 * d * (nt > 0 ? 0 : 1), lidEnv(f, BEAT.blinkBoth, 1.5, 1.5, 1.5))); o.eyeK = nt >= 0 ? 0.55 : 0.1; o.brow = 6 + (nt >= 0 ? 7 : 0); o.worry = nt >= 0 ? 7 : 0; o.sq += cr(f, BEAT.lookEach, 0.03) + cr(f, BEAT.lookCam, -0.03) + cr(f, BEAT.not, 0.09); o.shrug = nt >= 0 ? 0.045 : 0; o.tilt = 0.09 * smooth(nt / 4); o.lean = 0.03 * smooth(nt / 4); return o; }
  if (id === 6) { const d = smooth((f - 206) / 5); o.turn = -0.05 - 0.45 * smooth((f - 208) / 7); o.look = [T(f, [[201, 0], [206, 0], [209, 0.9], [213, 0.9], [216, 0.9]]), T(f, [[201, 0], [204, -0.9], [208, -0.9], [212, 0]])]; o.mouth = d > 0.5 ? "wobble" : "flat"; o.mk = 0.9; o.eyeK = 0.3 + 0.4 * d; o.pupil = 1 - 0.25 * d; o.brow = 9; o.worry = 8 * d; o.sq += cr(f, 203, 0.03) + cr(f, BEAT.hatch, 0.05); o.shrug = 0.03 * d; return o; }
  if (id === 12) { empty(o, 32 + (f - 437) * 0.1, 1); o.pitch = 0; o.turn = 0.12; o.tilt = 0.03 * Math.sin(f * 0.06); return o; }
  if (id === 14) { const g = f - BEAT.yes2, z = smooth((f - 583) / 4); o.turn = 0.34 * z; o.look = [0.85 * z, 0]; o.mouth = g < -1 ? "o" : f < 585 ? "grin" : "purse"; o.mk = 1.1; const h = hopA(f, 555, 0.12, 8, 1, 0.13); o.hop += h.y; o.sq += h.sq + 0.022 * Math.sin(Math.max(0, g) * 0.5) * (1 - z) - 0.04 * z; o.happy = g > 8 && f < 578 ? 1 : 0; o.brow = 12; o.eyeK = 0.35; o.wet = 0.6; o.blush = 1.3; o.shrug = 0.04 * z; o.worry = 7 * z; return o; }
  if (id === 15) { const g = Math.min(f, BEAT.buffering), u = smooth((g - 601) / 10); o.turn = 0.3 * (1 - u); o.look = [0.6 * (1 - u) - 0.2 * u, -0.1 - 0.35 * u]; o.mouth = g < 602 ? "smile" : "crook"; o.mk = 1.2; o.lidL = 0.62 * smooth((g - 607) / 4); o.lidR = 0.2 * smooth((g - 607) / 4); o.brow = 6 + 6 * u; o.bL = -3 * u; o.bR = 8 * u; o.tilt = 0.1 * u; o.sq = 0.05 * u; o.lean = 0.03 * u; o.shrug = 0.03 * u; o.eyeK = 0.2; return o; }
  if (id === 16) {
    if (f >= BEAT.swap) { hookBean(o, f - TOTAL); return o; }
    const w = smooth((f - 646) / 3), sh = smooth((f - 700) / 4), q = f >= BEAT.whatL, d = smooth((f - BEAT.deadpan) / 4), b = boxAt(f); o.turn = 0.3 * w * (1 - d) + 0.05 * sh * (1 - d); o.look = [T(f, [[643, 0], [646, 0], [649, 0.95], [699, 0.75], [702, 0.8], [721, 0.8], [725, 0]]), (b ? T(f, [[645, -0.7], [657, 0.75], [672, 0.8], [698, 0.8], [703, 0]]) : 0) * (1 - d)]; o.mouth = f < 648 ? "crook" : f < 664 ? "o" : f < 700 ? "smile" : !q ? "grin" : "flat"; o.mk = f < 664 && f >= 648 ? 0.6 : 0.95; o.brow = 7 + 4 * win(f, 648, 672, 3, 5) + 5 * sh * (1 - d); o.eyeK = 0.45 * win(f, 648, 680, 3, 6) + 0.3 * sh * (1 - d); o.wet = win(f, 664, 700, 4, 3); o.lean = 0.05 * sh * (1 - d); o.sq += cr(f, 644, 0.06) + cr(f, BEAT.boxLands, -0.03) + cr(f, BEAT.share, 0.05) - 0.04 * d + cr(f, BEAT.whatL, -0.04); lids(o, Math.max(0.5 * d, lidEnv(f, 645, 1.5, 1, 1.5), lidEnv(f, 690, 1.5, 1, 1.5), 0.5 * d + 0.5 * lidEnv(f, 730, 1.5, 1, 1.5) * d)); o.bR = 6 * d; o.tilt = 0.03 * Math.sin((f - 660) * 0.13) * win(f, 664, 700, 4, 4); o.blush = 1.1; return o; }
  return o;
};
/** THE LION: hatY / hatR = his politeness */
const lionAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.008 * Math.sin(f * 0.19 + 1);
  if (id === 1) { hookLion(o, f); return o; }
  if (id === 3) { const g = f - BEAT.what, k = smooth((g + 0.5) / 1.5), b = k * k1(g, [[0, 1], [9, 0.85], [17, 0.12]]); o.turn = -0.26; o.look = [-0.7, 0]; o.blow = b; o.wind = 1; o.fl = f * 1.3; o.mouth = g < 0 ? "smile" : "wobble"; o.mk = 0.9; lids(o, g < 0 ? 0.1 : g < 11 ? 1 : 0.02); o.lean = 0.1 * b; o.sq += -0.06 * k * Math.exp(-g / 6); o.brow = 5; o.eyeK = g > 11 ? 0.55 : 0; const u = clamp01((f - BEAT.hatUp) / (BEAT.hatDown - BEAT.hatUp + 3)); o.hatY = 0.42 * u * (1 - u); o.hatR = 0.3 * Math.sin(u * Math.PI) + cr(f, BEAT.hatDown + 3, -0.08); return o; }
  if (id === 4) { // hat off, hat on; breathes in, the bubble opens ... cut off
    const g = f - BEAT.yes1, u = clamp01((f - BEAT.tip) / 8), inh = smooth((f - BEAT.inhale) / 14) * (g < 0 ? 1 : 1 - smooth(g / 4)), a = smooth((g - 1) / 4); o.hatY = 0.17 * Math.sin(u * Math.PI); o.hatR = -0.12 * Math.sin(u * Math.PI); o.turn = -0.24 + 0.24 * smooth((f - 132) / 6); o.look = [-0.6 * (1 - smooth((f - 133) / 4)), -0.25 * inh]; o.mouth = g < 0 ? (f < 110 ? "smile" : "purse") : "flat"; o.mk = 1; o.happy = f > 101 && f < 110 ? 1 : 0; o.cheek = 0.9 * inh; o.sq += 0.075 * inh - 0.075 * a + cr(f, BEAT.yes1, -0.05); o.shrug = 0.03 * inh; o.brow = 6 * inh + 2; lids(o, Math.max(g < 0 ? 0.15 : 0.42 * a, lidEnv(f, 129, 1, 2, 1.5))); o.bL = 11 * smooth((f - BEAT.brow1) / 3); o.eyeK = 0.2 * inh; o.pitch = -0.4 * inh; return o; }
  if (id === 5) { const e = win(f, BEAT.lookEach + 1, BEAT.lookCam, 4, 4), nt = f - BEAT.not, d = smooth((f - 168) / 4), q = win(f, BEAT.dots2 - 1, BEAT.dotsGone2, 2, 2); o.turn = -0.5 * e - 0.3 * q; o.look = [-0.85 * e - 0.8 * q, 0]; o.mouth = q > 0.4 ? "purse" : "flat"; o.mk = 1; lids(o, Math.max(nt >= 0 ? 0.08 : 0.32 * Math.max(d, e * 0.4), lidEnv(f, BEAT.blinkBoth, 1.5, 1.5, 1.5))); o.cheek = 0.6 * q; o.brow = 3 + (nt >= 0 ? 7 : 0); o.bL = 5; o.sq += cr(f, BEAT.lookEach + 2, 0.03) + cr(f, BEAT.lookCam, -0.03) + cr(f, BEAT.not, 0.08) + 0.04 * q; o.tilt = -0.07 * smooth(nt / 4); o.lean = -0.03 * smooth(nt / 4); o.hatR = 0.05; return o; }
  if (id === 12) { const u = smooth((f - 440) / 50); o.turn = -0.26; o.look = [-0.7, 0]; o.mouth = "purse"; o.mk = 0.8; o.cheek = 0.9 * u; o.sq = 0.06 * u; o.shrug = 0.03 * u; o.brow = 3 + 7 * u; o.pitch = -0.35 * u; o.blow = 0.14 + 0.05 * Math.sin(f * 0.1); o.fl = f * 0.13; o.wind = 1; o.hatY = 0.05 * u; o.hatR = 0.05 * u; lids(o, 0.15); return o; }
  if (id === 14) { const g = f - BEAT.yes2, a = smooth(g / 4), n = smooth((f - BEAT.offended) / 5), tl = T(f, [[BEAT.hatTilts[0], 0], [BEAT.hatTilts[1], 1]]); o.turn = -0.3 * (1 - n) + 0.34 * n; o.look = [T(f, [[554, -0.7], [562, -0.7], [567, 0.5], [574, 0.5], [577, -0.95], [584, -0.95], [587, 0]]), 0]; o.mouth = g < 0 ? "purse" : "flat"; o.mk = 1; o.cheek = 0.8 * (1 - a) + 0.35 * n; o.sq += 0.06 * (1 - a) - 0.05 * a + 0.05 * n + cr(f, BEAT.yes2, -0.05); lids(o, Math.max(0.42 * n, lidEnv(f, 560, 1, 2, 1.5))); o.bR = 11 * smooth((f - BEAT.rude) / 3); o.brow = 1; o.hatR = 0.3 * tl; o.hatX = 0.06 * tl; o.hatY = -0.004 * tl; o.pitch = -0.35 * n; o.tilt = 0.04 * n; return o; }
  if (id === 15) { const g = Math.min(f, BEAT.buffering), u = smooth((g - 598) / 13); o.turn = -0.24; o.look = [-0.6, -0.2 * u]; o.mouth = "purse"; o.mk = 1; o.cheek = 0.95 * u; o.sq = 0.07 * u; o.brow = 4 + 5 * u; o.bR = 6; o.hatR = 0.26; o.hatX = 0.05; o.hatY = 0.03 * u; lids(o, 0.15 + 0.2 * u); o.pitch = -0.4 * u; o.shrug = 0.03 * u; return o; }
  if (id === 16) {
    if (f >= BEAT.swap) { hookLion(o, f - TOTAL); return o; }
    const sees = smooth((f - 647) / 3), b = win(f, BEAT.bliss, 709, 6, 3), n = f >= 709, d = smooth((f - 712) / 8), q = f >= BEAT.whatL, h = 1 - smooth((f - 646) / 6); o.hatR = 0.26 * h; o.hatX = 0.05 * h; o.turn = -0.16 * sees * (1 - d) - 0.12 * d; o.look = [T(f, [[643, -0.6], [647, 0.9], [657, -0.65], [709, -0.65], [713, 0]]), T(f, [[646, -0.7], [657, 0.8], [709, 0.8], [712, -0.05]])]; o.mouth = f < 646 ? "purse" : f < 658 ? "o" : q ? "o" : f < BEAT.bliss || n ? "grin" : "smile"; o.mk = q ? 0.95 : f < 658 ? 0.6 : 1.15; o.eyeK = 0.55 * win(f, 648, 676, 3, 6) + (n ? 0.5 + 0.4 * (q ? 1 : 0) : 0); o.brow = 6 + 5 * win(f, 648, 676, 3, 5) + (n ? 6 : 0) + (q ? 3 : 0); o.wet = win(f, 662, 709, 4, 2); lids(o, 0.45 * b); o.pupil = n ? 0.68 : 1.1; o.cross = n && !q ? -0.36 * d : 0;
    o.sq += cr(f, 644, 0.05) + cr(f, BEAT.boxLands, 0.07) + 0.03 * Math.sin((f - BEAT.bliss) * 0.253) * b + cr(f, BEAT.whatL, 0.12) + (q ? 0.02 : 0); o.tilt = 0.06 * Math.sin((f - BEAT.bliss) * 0.1267) * b; o.pitch = n && !q ? 0.8 * Math.sin(clamp01((f - 710) / 6) * Math.PI) : 0; o.hatY = 0.2 * Math.sin(clamp01((f - 648) / 9) * Math.PI) * 0.6 + 0.07 * Math.sin(clamp01((f - BEAT.whatL) / 9) * Math.PI); o.shrug = q ? 0.03 : 0; o.bL = q ? 5 : 0; return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? (who === "bean" ? beanAct(f, p) : lionAct(f, p)) : OFF; };

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.2, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.8, 0.054];
export const BUB_WIN: [number, number] = [BEAT.bubble - 4, BEAT.tell], TELL_WIN: [number, number] = [BEAT.tell - 3, BEAT.labelsOff + 2];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], BEAT.bubble + 4, BEAT.labelsOff - 5, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, BEAT.tell + 4, BEAT.labelsOff - 4, 4), bob: f > 683 && f < 706 ? Math.abs(Math.sin(((f - 683) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const HU_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  petrol: "#0f7f92", petrolDk: "#0a4f6e", mustard: "#ffb91f", mustardDk: "#d8851a", brick: "#c8402a", brickDk: "#84241f", shoe: "#6a3a24", shoeDk: "#432218", cream: "#fff0d2",
  violet: "#7a3fc0", violetDk: "#482383", lilac: "#c79bf5", lilacDk: "#9a6ad2", bottle: "#1f7a62", bottleDk: "#0f4a48", coral: "#ff6f5a", coralDk: "#c43a4a", mint: "#7ff0c4", mintDk: "#1f9c8a", berry: "#8a2350",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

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
const C = (x: number, y = 0, z = 0): V3 => [x, y, z];
/** the camera of the hook = the end of the film: BEAN left, the lion right */
const CAM1 = (f: number, w: number, ease?: CK["ease"]) => FR(f, C(-0.04), w, 0.566, 40, 0, { hy: 1.3, cy: 1.12, ease });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, x = 0): CK[] => [FR(a, at(o, x, 0, 0), w0, fy, 40, yaw, r), FR(b, at(o, x, 0, 0), w1, fy, 40, yaw, { ...r, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.34), CAM1(43, 1.29, "push")],
  2: [FR(43, PB, 1.22, 0.47, 40, 24, { cy: 1.24 }), FR(74, PB, 1.1, 0.47, 40, 24, { cy: 1.24, ease: "push" })],
  3: [FR(74, C(0), 2.3, 0.54, 40, 5, { hy: 1.3, cy: 1.02 }), FR(77, C(0.045), 1.48, 0.57, 40, 5, { hy: 1.3, cy: 1.02, ease: "hit" }), FR(97, C(0.045), 1.5, 0.57, 40, 5, { hy: 1.3, cy: 1.02, ease: "lin" })],
  4: [FR(97, C(0.03), 1.55, 0.56, 40, 13, { hy: 1.3, cy: 1.12 }), FR(123, C(0.03), 1.51, 0.56, 40, 13, { hy: 1.3, cy: 1.12, ease: "push" }), FR(146, C(0.03), 1.51, 0.56, 40, 13, { hy: 1.3, cy: 1.12, ease: "lin" })],
  5: [FR(146, C(0.02), 2.2, 0.372, 40, 0, { hy: 1.3, cy: 0.9 }), FR(179, C(0.02), 2.1, 0.367, 40, 0, { hy: 1.3, cy: 0.9, ease: "push" }), FR(201, C(0.02), 2.08, 0.367, 40, 0, { hy: 1.3, cy: 0.9, ease: "lin" })],
  6: [FR(201, PB, 1.42, 0.5, 40, 9, { cy: 1.2, sx: -0.16 }), FR(BEAT.dive, PB, 1.32, 0.5, 40, 9, { cy: 1.2, sx: -0.16, ease: "push" }), FR(234, EARH, 0.19, 0.5, 40, 0, { hy: 0, cy: 0, ease: "dive" })],
  7: Q2(234, 269, SORT, 2.64, 2.54, 0.52, 0, { hy: 1.3, cy: 1.3 }),
  8: Q2(269, 302, NOOK, 2.2, 2.1, 0.44, 0, { hy: 1.55, cy: 1.4 }),
  9: Q2(302, 350, SORT, 2.66, 2.52, 0.53, -5, { hy: 1.1, cy: 1.55 }),
  10: Q2(350, 395, SHELF, 2.2, 2.08, 0.46, 0, { hy: 1.5, cy: 1.25 }),
  11: Q2(395, 437, LAMPS, 2.42, 2.26, 0.45, 0, { hy: 1.62, cy: 1.2 }),
  12: Q2(437, 495, SPLIT, 2.04, 1.96, 0.39, 0, { hy: 1.78, cy: 1.75 }),
  13: [FR(495, BTN, 2.3, 0.465, 40, 0, { hy: 1.62, cy: 1.35 }), FR(525, BTN, 2.2, 0.465, 40, 0, { hy: 1.62, cy: 1.35, ease: "push" }), FR(554, BTN, 2.24, 0.465, 40, 0, { hy: 1.62, cy: 1.35, ease: "lin" })],
  14: [FR(554, C(-0.02), 2.24, 0.388, 40, 7, { hy: 1.3, cy: 1.0 }), FR(566, C(-0.02), 2.2, 0.388, 40, 7, { hy: 1.3, cy: 1.0, ease: "lin" }), FR(597, C(0.0), 2.1, 0.378, 40, 7, { hy: 1.3, cy: 1.0, ease: "push" })],
  15: [FR(597, C(-0.02), 1.54, 0.555, 40, 4, { hy: 1.3, cy: 1.12 }), FR(BEAT.buffering, C(-0.02), 1.49, 0.555, 40, 4, { hy: 1.3, cy: 1.12, ease: "push" }), FR(643, C(-0.02), 1.49, 0.555, 40, 4, { hy: 1.3, cy: 1.12, ease: "lin" })],
  16: [CAM1(643, 1.5), CAM1(706, 1.42, "push"), CAM1(BEAT.whatL, 1.38, "push"), CAM1(TOTAL, 1.34, "lin")],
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
/** the roll of the picture (rad) */
export const rollAt = (_f: number): number => 0;
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};

/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1], O = originOf(s.place); return { cInf: 0, focus: at(O, 0, 1.2, 0), grade: s.place === "camp" ? 0.72 : 0.6 }; };
