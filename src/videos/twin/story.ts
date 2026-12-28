// "Mirrors do NOT flip left and right" (TwinShort). A flat mirror keeps left on the left and up at the top: it only turns FRONT and BACK round. Bean Stories short, timed to words.ts.
// TOTAL 585 frames (19.5 s); the mix is exactly MIX_SAMPLES = 936000 samples at 48 kHz.
//
// THE PICTURE IDEA: THE TWIN IN THE MIRROR IS NOT TURNED AROUND, HE IS PUSHED THROUGH: INSIDE OUT. BEAN's parade coat has one TURQUOISE and one ORANGE side; the twin's turquoise is always straight opposite his turquoise.
//   RUNNING JOKE: a vain square MOOSE whose flat antlers are far wider than the frame.
// MIRROR LAW: the glass is the plane z = 0 of the hall. A twin is never posed by hand: he is his original seen from the MIRRORED camera, and that picture is turned over (viewOf). Only `own` moods (inside out, offended) are his.
// ONE TABLE: SHOTS / CUTS / BEAT, MIR (the opening of the frame per shot), poseAt, boardsAt, arrowsAt, sheetAt (the glass from the side), walkAt (the cardboard), brainAt, EVENTS, CAMS. Picture and sound both read it: `node out/twin/cues.mjs [out.json]`.
// SAFETY + gates: projects/twin-short/TWIN_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 585;
export const MIX_SAMPLES = 936000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm green pelmet */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["MIRRORS DON'T", false]], 86], [[["FLIP YOU", true]], 122]];
export const HOOK_OUT = 99, HOOK_TOP = 0.133, HOOK_X = 0.515;
export const HOOK_PULSE = [15];
/** THE LOOP grid: 585 frames = 45 beats of 13 frames = 138.46 BPM; beat k starts at frame k * 13 = sample k * 20800 */
export const LOOP_N = 23, BEATS = 45;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  puff: 4, hatPop: 13, hatLands: 22, flipL: WF.left, flipR: WF.right,
  except: WF.except, eyesSide: 62, eyesUp: 75, fall: WF.dont, stare: 90,
  lean: WF.left2, leanMore: WF.leans, moose: 149, same: WF.same, clonk: WF.side,
  up1: WF.up, mooseLooks: 212, up2: WF.up2, mooseBlinks: 220,
  so: WF.so, shrug: 246, whip: 254, catch: WF.flip2,
  swing: WF.front, front: 283, back: WF.back, swingEnd: 291,
  lookIn: WF.look2, inArrow: WF.in, noseClose: 327, lookOut: WF.looks2, outArrow: WF.out,
  brain: WF.but, walks: WF.someone, steps: [391, 398, 405, 412, 419] as const, around: WF.around, turns: WF.turned, faces: WF.face, xDrops: WF.you2, brainSags: 450,
  so2: WF.so2, isnt: WF.isnt, thrown: WF.backwards, twinPops: 493, twinLands: 501,
  its: WF.its, push: WF.inside, glass: 524, out: WF.out2, lands: 537, offended: 541,
  laugh: 547, mooseSees: 554, bubble: 549, bubbleOff: 577, home: 566, shimmy: 568, right: 574, boardsUp: 578, endF: TOTAL,
} as const;

export type Look = "hall" | "side" | "noon" | "stage";
export type Place = "hall" | "stage";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 55, "hall", "hall"),        // THE HOOK: proud beside his twin; LEFT and RIGHT clack over
  S(2, 55, 102, "hall", "hall"),      // they DON'T: both boards fall over
  S(3, 102, 149, "hall", "hall"),     // over his shoulder: lean to the left
  S(4, 149, 188, "noon", "hall"),     // from above: the moose too, all four to the SAME side
  S(5, 188, 240, "hall", "hall"),     // from below: look UP; the painted moose looks down
  S(6, 240, 274, "noon", "hall"),     // what did it FLIP: he tries to catch the twin
  S(7, 274, 304, "side", "hall"),     // THE SWING to the side of the glass: FRONT and BACK
  S(8, 304, 360, "side", "hall"),     // IN and OUT
  S(9, 360, 409, "stage", "stage"),   // the brain's little show: somebody walks ...
  S(10, 409, 461, "stage", "stage"),  // ... AROUND and turns: wrong
  S(11, 461, 510, "hall", "hall"),    // the wrong cardboard is thrown out
  S(12, 510, 547, "side", "hall"),    // INSIDE OUT: the push through the glass
  S(13, 547, 566, "noon", "hall"),    // THE LAST LAUGH: the moose's twin too
  S(14, 566, TOTAL, "hall", "hall"),  // buttoned right again = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = { 6: 0.8, 9: 0.795, 10: 0.795, 12: 0.8 };
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id] ?? 0.795]);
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
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
/** the same as a swing that starts from rest */
export const swing = (f: number, f0: number, a: number, d = 6, w = 0.5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.sin((f - f0) * w));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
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
const arc = (f: number, a: number, n: number) => Math.sin(clamp01((f - a) / n) * Math.PI);

// ---------------- THE PLACES (WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const HALL: V3 = [0, 0, 0], STAGE: V3 = [40, 0, 0];
export const originOf = (p: Place): V3 => (p === "hall" ? HALL : STAGE);
/** THE OPENING OF THE GOLD FRAME per shot (x0, x1, y0, y1) in the plane z = 0; wall = the honey wall stands round it */
export type Mir = { x0: number; x1: number; y0: number; y1: number };
const M1: Mir = { x0: -0.02, x1: 0.92, y0: 0.42, y1: 1.7 };
export const MIR: Record<number, Mir> = { 1: M1, 14: M1, 2: { x0: -0.95, x1: 0.02, y0: 0.42, y1: 1.76 }, 3: { x0: -0.62, x1: 0.86, y0: 0.42, y1: 1.78 }, 4: { x0: -1.0, x1: 1.0, y0: 0.42, y1: 2.42 }, 5: { x0: 0.0, x1: 1.8, y0: 0.42, y1: 2.7 }, 6: { x0: -0.3, x1: 1.2, y0: 0.42, y1: 1.78 }, 11: { x0: -0.95, x1: 0.12, y0: 0.42, y1: 1.86 }, 13: { x0: 0.0, x1: 1.35, y0: 0.42, y1: 2.05 } };
/** shots seen from the side of the glass: no wall, the glass is a thin sheet */
export const SIDE_IDS = [7, 8, 12];
/** the little stage: the toy frame (centre x, half width, sill, lintel), its plane z */
export const TOY = { x: 0.5, w: 0.42, y0: 0.24, y1: 1.52, z: -0.1 };

// ================================================================ THE SIGNS ================================================================
/** a board on the gold beam: word, which side (-1 left, 1 right), up 0 (lies on its back) .. 1 (stands), spin (rad: it turns over) */
export type Board = { w: string; sd: -1 | 1; up: number; spin: number };
export const boardsAt = (f: number): Board[] => {
  const id = shotAt(f).id;
  if (id === 1) { const t = (e: number) => k1(f, [[e, 0], [e + 6, 1]]), a = t(BEAT.flipL), b = t(BEAT.flipR), n = f >= BEAT.flipR + 3 ? 0 : f >= BEAT.flipL + 3 ? 1 : 0, sp = Math.PI * (f < BEAT.flipR ? a : b), W = n ? ["RIGHT", "LEFT"] : ["LEFT", "RIGHT"]; return [{ w: W[0], sd: -1, up: 1, spin: sp }, { w: W[1], sd: 1, up: 1, spin: sp }]; }
  if (id === 2) { const e = BEAT.fall, fall = (d: number) => { const g = f - e - d; return g < 0 ? 1 + 0.03 * Math.sin((f - 74) * 1.2) * smooth((f - 74) / 5) : Math.max(0, 1 - (g / 5) ** 2) + (g > 5 ? 0.12 * Math.abs(Math.sin((g - 5) * 0.62)) * Math.exp(-(g - 5) / 3) : 0); }; return [{ w: "LEFT", sd: -1, up: fall(0), spin: 0 }, { w: "RIGHT", sd: 1, up: fall(3), spin: 0 }]; }
  const rise = (e: number) => (f < e - 4 ? 0 : k1(f, [[e - 4, 0], [e, 1.12], [e + 3, 0.95], [e + 6, 1]]));
  if (id === 7) return [{ w: "FRONT", sd: -1, up: rise(BEAT.front), spin: 0 }, { w: "BACK", sd: 1, up: rise(BEAT.back), spin: 0 }];
  if (id === 14) return [{ w: "LEFT", sd: -1, up: rise(BEAT.boardsUp - 2), spin: 0 }, { w: "RIGHT", sd: 1, up: rise(BEAT.boardsUp), spin: 0 }];
  return [];
};
/** the big flat arrows IN and OUT: how far each has slid in (0 outside the picture .. 1) */
export const arrowsAt = (f: number): [number, number] => { if (shotAt(f).id !== 8) return [0, 0]; const g = (e: number) => (f < e - 6 ? 0 : k1(f, [[e - 6, 0], [e, 1.08], [e + 3, 0.97], [e + 6, 1]])); return [g(BEAT.inArrow), g(BEAT.outArrow)]; };
/** the ceiling painting: where the moose's eyes look [x, y], his lids */
export const ceilingAt = (f: number): { look: [number, number]; lid: number; brow: number } | null => (shotAt(f).id === 5 ? { look: [k1(f, [[BEAT.mooseLooks - 2, 0.75], [BEAT.mooseLooks + 2, -0.7], [230, -0.7], [233, 0]]), k1(f, [[BEAT.mooseLooks - 2, -0.5], [BEAT.mooseLooks + 2, 0.9]])], lid: Math.max(0.3 * (1 - smooth((f - BEAT.mooseLooks) / 3)), lidEnv(f, BEAT.mooseBlinks, 1.2, 1, 1.5)), brow: 8 * smooth((f - BEAT.mooseLooks) / 3) } : null);
/** THE GLASS FROM THE SIDE: bulge (m, + = toward the picture's right = the twin's side), its height, shine 0..1, on 0..1 */
export const sheetAt = (f: number): { b: number; shine: number; on: number } => {
  const id = shotAt(f).id; if (id === 7) return { b: 0, shine: 0.25 + 0.5 * win(f, 290, 303, 4, 8), on: smooth((yawAt(f) - 68) / 16) };
  if (id === 8) return { b: 0.006 * Math.sin(f * 0.3), shine: 0.25 + 0.5 * win(f, 327, 342, 4, 8), on: 1 };
  if (id === 12) { const e = BEAT.out, b = f < e ? k1(f, [[BEAT.push + 1, 0], [BEAT.push + 4, -0.03], [BEAT.glass, 0.1], [e - 1, 0.27], [e, 0.25]]) : 0.25 * Math.exp(-(f - e) / 4.2) * Math.cos((f - e) * 0.95); return { b, shine: 0.3 + 0.7 * win(f, BEAT.push + 3, e + 5, 5, 6), on: 1 }; }
  return { b: 0, shine: 0, on: 0 };
};

// ================================================================ THE BRAIN'S SHOW ================================================================
export type FMouth = "smile" | "bliss" | "flat" | "o" | "grin" | "wobble" | "tight";
export type Guy = { p: V3; s: number; hop: number; sq: number; roll: number; turn: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: FMouth; happy: number; eyeK: number; pupil: number; cap: number; capR: number; shades: number };
const G0 = (p: V3, s: number, o: Partial<Guy> = {}): Guy => ({ p, s, hop: 0, sq: 0, roll: 0, turn: 0, look: [0, 0], lid: 0, brow: 0, worry: 0, mouth: "smile", happy: 0, eyeK: 0, pupil: 1, cap: 0, capR: 0, shades: 0, ...o });
/** THE BRAIN: a violet square in a director's cap; feet = p */
export const brainAt = (f: number): Guy | null => {
  const id = shotAt(f).id, hop = (e: number, n: number, h: number) => h * arc(f, e, n);
  if (id === 9) { const o = G0(at(STAGE, -0.64, 0.3, 0.5), 0.58), k = smooth((f - BEAT.walks) / 4); o.hop = hop(361, 9, 0.14) + 0.05 * Math.abs(Math.sin(((f - 361) / 13) * Math.PI)); o.sq = ring(f, 361, -0.12, 4, 0.8) + 0.03 * Math.sin(f * 0.5); o.roll = 0.05 * Math.sin((f - 360) * 0.24); o.look = [k1(f, [[360, 0], [378, 0], [382, 0.8], [392, 0.4], [409, 0.95]]), 0.1 * k]; o.turn = 0.7 * smooth((f - 378) / 5); o.mouth = f < 384 ? "grin" : f < 396 ? "smile" : "grin"; o.brow = 1 + 0.4 * k; o.eyeK = 0.25; o.happy = f > 368 && f < 377 ? 1 : 0; o.capR = -0.06 + 0.04 * Math.sin(f * 0.4); return o; }
  if (id === 10) { const o = G0(at(STAGE, -0.56, 0.3, 0.5), 0.49), s = smooth((f - BEAT.brainSags) / 4); o.turn = 0.6; o.look = [k1(f, [[409, 0.9], [420, 0.7], [446, 0.8], [449, 0.5], [452, 0.8]]), k1(f, [[444, 0], [447, -0.8], [453, 0.1]])]; o.mouth = f < BEAT.xDrops ? "grin" : f < 451 ? "o" : "wobble"; o.brow = 1.2; o.worry = 1.2 * s; o.sq = 0.03 * Math.sin(f * 0.5) * (1 - s) - 0.09 * s + ring(f, BEAT.xDrops, -0.12, 4, 0.8); o.hop = 0.06 * Math.abs(Math.sin(((f - 409) / 13) * Math.PI)) * (1 - smooth((f - 440) / 5)); o.cap = 0.35 * s; o.capR = 0.12 * s; o.roll = 0.04 * Math.sin((f - 409) * 0.24) * (1 - s); o.eyeK = 0.3 + 0.4 * win(f, BEAT.xDrops, 453, 1, 3); return o; }
  return null;
};
/** THE CARDBOARD that walks round the corner of the toy mirror: place, th = the angle it shows (rad, PI = its back), hop, roll; the other one (`home`) stays in front with its back to us */
export type Walk = { p: V3; th: number; hop: number; roll: number; sq: number };
export const cardHome: V3 = [STAGE[0] + 0.21, 0, 0.44];
export const walkAt = (f: number): Walk | null => {
  const id = shotAt(f).id; if (id !== 9 && id !== 10) return null; if (f < BEAT.walks - 3) return null; const A = cardHome, E: V3 = [STAGE[0] + 0.63, 0, -0.62], u = clamp01((f - BEAT.walks) / (BEAT.turns - BEAT.walks)), g = smooth(u) * 0.5 + u * 0.5, a = g * Math.PI;
  // half an oval round the right-hand edge of the frame
  const p: V3 = [A[0] + (E[0] - A[0]) * (1 - Math.cos(a)) / 2 + 0.68 * Math.max(0, Math.sin(a)) ** 0.8, 0, -0.03 + (A[2] + E[2]) / 2 + ((A[2] - E[2]) / 2) * Math.cos(a)], th = Math.PI * k1(u, [[0, 1], [0.3, 0.6], [0.5, 0.52], [0.7, 0.6], [1, 0.78]]) * (1 - smooth((f - BEAT.turns) / (BEAT.faces - 2 - BEAT.turns))); let hop = 0; for (const e of BEAT.steps) hop += 0.055 * arc(f, e, 6);
  return { p, th: Math.max(0, th), hop: hop + 0.09 * arc(f, BEAT.turns + 1, 9), roll: 0.06 * Math.sin((f - BEAT.walks) * 0.45) * (1 - smooth((f - BEAT.turns) / 6)) + ring(f, BEAT.faces - 1, 0.05, 4, 0.8), sq: ring(f, BEAT.faces - 1, -0.06, 4, 0.8) };
};
/** the X board: dy over its place, wobble */
export const xAt = (f: number): { dy: number; rot: number } | null => { if (shotAt(f).id !== 10 || f < BEAT.xDrops - 5) return null; const g = f - BEAT.xDrops; return g < 0 ? { dy: 1.7 * (1 - ((g + 5) / 5) ** 2), rot: 0 } : { dy: 0.08 * Math.abs(Math.sin(g * 0.62)) * Math.exp(-g / 3.2), rot: 0.06 * Math.exp(-g / 5) * Math.cos(g * 0.8) }; };
/** the wrong cardboard in the big mirror: thrown out over the top of the frame */
export const wrongAt = (f: number): Walk | null => { const id = shotAt(f).id; if (id !== 11 || f > BEAT.thrown + 7) return null; const g = f - BEAT.thrown, w = smooth((f - 478) / 5); return { p: at(HALL, 0, g < 0 ? -0.05 * smooth((g + 4) / 4) : 0.12 * g + 0.055 * g * g, -0.5), th: 0, hop: 0, roll: 0.03 * Math.sin((f - 461) * 0.35) + 0.05 * w * Math.sin(f * 1.3) + (g > 0 ? 0.05 * g : 0), sq: g < 0 ? -0.08 * smooth((g + 4) / 4) : 0.06 }; };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "moose";
/** twin / mtwin = the originals behind the glass; copy = the soft print of BEAN that is pushed through */
export type Who = "bean" | "twin" | "moose" | "mtwin" | "copy";
export const FOLKS: Folk[] = ["bean", "moose"], ALL: Who[] = ["mtwin", "twin", "moose", "bean", "copy"];
export const baseOf = (w: Who): Folk => (w === "moose" || w === "mtwin" ? "moose" : "bean");
export const isTwin = (w: Who) => w === "twin" || w === "mtwin";
export const SIZE: Record<Folk, number> = { bean: 1, moose: 1.13 };
export const inShot = (id: number): Who[] => ([9, 10].includes(id) ? [] : id === 4 ? ["bean", "twin", "moose", "mtwin"] : id === 13 ? ["moose", "mtwin"] : id === 12 ? ["bean", "copy", "twin"] : ["bean", "twin"]);
/** how far in front of the glass everybody stands (m) */
const ZB: Record<number, number> = { 1: 0.35, 14: 0.35, 2: 0.37, 3: 0.62, 4: 0.64, 5: 0.36, 6: 0.72, 7: 0.42, 8: 0.42, 11: 0.5, 12: 0.58, 13: 0.6 };
/** the place of an ORIGINAL at frame f */
const homeOf = (w: Folk, f: number): V3 | undefined => { const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined; const z = id === 7 ? k1(f, [[BEAT.swing, 0.53], [BEAT.swing + 12, 0.42]]) : ZB[id]; if (id === 4) return w === "bean" ? [-0.6, 0, 1.16] : [0.52, 0, 1.3]; return [0, 0, z]; };
export const growOf = (_w: Who, _f: number) => 1;
export const placeOf = (w: Who, f: number): V3 | undefined => { const o = poseAt(w, f / FPS); return o.on ? o.p : undefined; };
export const seatAt = (_who: Who, _id: number): V3 => [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0, id: "PROUD", in: [1] }, { f: BEAT.hatPop, kick: 0.2, id: "hatpops", in: [1] }, { f: BEAT.hatLands, kick: 0.3, id: "hatlands", in: [1] }, { f: BEAT.flipL + 3, kick: 0.8, id: "CLACK1", in: [1] }, { f: BEAT.flipR + 3, kick: 0.8, id: "CLACK2", in: [1] },
  { f: BEAT.fall + 5, kick: 1.3, id: "LEFTFALLS", in: [2] }, { f: BEAT.fall + 8, kick: 1.0, id: "RIGHTFALLS", in: [2] }, { f: BEAT.stare, kick: 0, id: "stare", in: [2] },
  { f: BEAT.lean, kick: 0.3, id: "LEAN", in: [3] }, { f: BEAT.leanMore, kick: 0, id: "leanmore", in: [3] }, { f: BEAT.moose, kick: 0, id: "fromabove", in: [4] }, { f: BEAT.same, kick: 0.6, id: "ALLLEAN", in: [4] }, { f: BEAT.clonk, kick: 0.8, id: "ANTLERCLONK", in: [4] },
  { f: BEAT.up1, kick: 0.3, id: "LOOKUP", in: [5] }, { f: BEAT.mooseLooks, kick: 0, id: "paintedmooselooksdown", in: [5] }, { f: BEAT.mooseBlinks, kick: 0, id: "paintedmooseblinks", in: [5] }, { f: BEAT.up2, kick: 0.4, id: "UPAGAIN", in: [5] },
  { f: BEAT.shrug, kick: 0, id: "shrug", in: [6] }, { f: BEAT.whip, kick: 0, id: "whipsround", in: [6] }, { f: BEAT.catch, kick: 0.6, id: "FLIP", in: [6] },
  { f: BEAT.swing, kick: 0, id: "SWING", in: [7] }, { f: BEAT.front, kick: 0.5, id: "FRONT", in: [7] }, { f: BEAT.back, kick: 1.0, id: "BACK", in: [7] },
  { f: BEAT.inArrow, kick: 0.5, id: "IN", in: [8] }, { f: BEAT.outArrow, kick: 0.6, id: "OUTARROW", in: [8] },
  { f: BEAT.brain, kick: 0, id: "brainshow", in: [9] }, { f: BEAT.walks, kick: 0, id: "cardboardwalks", in: [9] }, ...BEAT.steps.map((f, i) => ({ f: f + 6, kick: 0, id: "cardstep" + (i + 1), in: [9, 10] })), { f: BEAT.turns, kick: 0, id: "cardturns", in: [10] }, { f: BEAT.faces, kick: 0.4, id: "FACESYOU", in: [10] }, { f: BEAT.xDrops, kick: 1.4, id: "XDROPS", in: [10] }, { f: BEAT.brainSags, kick: 0, id: "brainsags", in: [10] },
  { f: BEAT.thrown, kick: 0.8, id: "THROWNOUT", in: [11] }, { f: BEAT.twinPops, kick: 0, id: "twinpopsup", in: [11] }, { f: BEAT.twinLands, kick: 0.4, id: "twinlands", in: [11] },
  { f: BEAT.push, kick: 0, id: "PUSH", in: [12] }, { f: BEAT.glass, kick: 0.3, id: "jelly", in: [12] }, { f: BEAT.out, kick: 1.5, id: "INSIDEOUT", in: [12] }, { f: BEAT.lands, kick: 0.5, id: "twinlandsinsideout", in: [12] },
  { f: BEAT.laugh, kick: 0, id: "moosetwin", in: [13] }, { f: BEAT.mooseSees, kick: 0.3, id: "moosesees", in: [13] }, { f: BEAT.shimmy, kick: 0, id: "shimmy", in: [14] }, { f: BEAT.right, kick: 0.5, id: "RIGHTAGAIN", in: [14] }, { f: BEAT.boardsUp, kick: 0.5, id: "boardsup", in: [14] },
];
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
export const lookMix = (f: number): [Look, Look, number] => [shotAt(f).look, shotAt(f).look, 0];
/** everybody behind the glass stands in the cooler evening */
export const shadeOf = (w: Who, _f: number): number => (isTwin(w) ? 0.04 : 0);
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
/** face = where the body looks (deg in the plan: 0 = away from the glass, 180 = into it, 90 = along it to + x); lw = the lean in the world (x, z rad); th / lean / tilt are WORKED OUT for the lens (viewOf). inv = the clothes are inside out; hot = his two coloured sides glow; xs = squeezed flat; flip = the picture is turned over (behind the glass); sqz = the antlers squeezed */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; face: number; lw: [number, number]; inv: number; hot: number; xs: number; flip: number; sqz: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, face: 180, lw: [0, 0], inv: 0, hot: 0, xs: 1, flip: 0, sqz: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** the still figure of the cardboard cut-outs */
export const POSE0 = (o: Partial<Pose> = {}): Pose => P0([0, 0, 0], o);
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
/** THE HOOK as he lives it (g < 0 = the last frames of the film): proud as a peacock; he swells until his hat pops off its place */
const proud = (o: Pose, g: number) => {
  const b = Math.abs(Math.sin((g / 13) * Math.PI)), w = Math.sin((g / 26) * Math.PI * 2), pf = T(g, [[2, 0], [12, 1], [14, 1], [18, 0.1], [22, 0]]), hh = arc(g, BEAT.hatPop, BEAT.hatLands - BEAT.hatPop);
  o.face = 118 + 5 * w; o.turn = 0.1 * w; o.sq = 0.022 + 0.022 * b + 0.05 * pf + ring(g, BEAT.hatPop, 0.05, 4, 0.9) + ring(g, BEAT.hatLands, -0.09, 4, 0.9); o.fat = 0.16 * pf; o.pitch = -0.5 - 0.35 * pf + 0.5 * win(g, 27, 50, 3, 5); o.shrug = 0.05 * pf; o.lw = [0.025 * w, 0.03]; o.tilt = 0.05 * Math.sin((g / 26) * Math.PI * 2 + 0.6);
  o.hatY = 0.035 * hh; o.hatR = 0.18 * Math.sin(clamp01((g - 13) / 9) * Math.PI * 2) * (g < 22 ? 1 : 0); o.mouth = "grin"; o.mk = 1 - 0.55 * win(g, 4, 14, 4, 2); o.cheek = 0.55 * pf; o.blush = 1.2; o.brow = 8 + 3 * b + 5 * hh; lids(o, 0.4 - 0.4 * win(g, 12, 51, 2, 6)); o.eyeK = 0.2 + 0.4 * win(g, 12, 50, 2, 6); o.bL = 7 * win(g, -14, -4, 3, 3);
  o.look = [T(g, [[-9, 0.55], [0, 0.55], [12, 0.5], [15, 0], [26, 0.4], [29, -0.2], [36, 0.35], [41, -0.3], [48, 0.5]]), T(g, [[11, 0], [14, -0.9], [21, -0.6], [24, 0], [27, 0], [30, -0.95], [36, -0.6], [41, -0.95], [48, -0.2]])]; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273);
  if (id === 1) { proud(o, f); return o; }
  if (id === 14) { proud(o, f - TOTAL); return o; }
  if (id === 2) { // the smile is the last to know
    const e = BEAT.fall + 5, s = smooth((f - 81) / 3), b = smooth((f - BEAT.stare) / 3), w = Math.sin((f / 26) * Math.PI * 2) * (1 - smooth((f - 60) / 6)); o.face = -(118 - 5 * w + 14 * b); o.pitch = -0.45 + 0.45 * smooth((f - 60) / 4) - 0.55 * win(f, 74, 90, 3, 3); o.mouth = f < 76 ? "grin" : f < 82 ? "smile" : f < 92 ? "o" : "wobble"; o.mk = f < 76 ? 1 - 0.35 * smooth((f - 62) / 8) : 0.95; lids(o, Math.max(0.36 * (1 - smooth((f - 59) / 3)), lidEnv(f, 66, 1, 1, 1), lidEnv(f, 95, 1, 1, 1))); o.look = [T(f, [[55, -0.55], [60, -0.55], [63, -0.9], [72, -0.9], [75, -0.2], [89, -0.2], [91, -0.95]]), T(f, [[72, 0], [75, -0.95], [88, -0.9], [91, 0]])]; o.brow = 7 + 7 * s; o.eyeK = 0.25 + 0.6 * s; o.pupil = 1 - 0.32 * s; o.worry = 6 * s;
    o.sq = 0.02 + ring(f, e, -0.13, 4, 0.85) + ring(f, e + 3, -0.05, 4, 0.85); o.shrug = 0.05 * s * (1 - 0.6 * b); o.hatY = 0.07 * arc(f, e, 9); o.hatR = 0.14 * swing(f, e, 1, 5, 0.6); o.lw = [0.02 * w - 0.05 * s, 0.03 + 0.05 * b]; o.neck = 0.012 * b; o.blush = 1; return o; }
  if (id === 3) { // over his shoulder: the whole man tips over like a tower
    const L = T(f, [[102, 0], [108, 0], [112, 0.045], [121, -0.2], [125, -0.165], [130, -0.175], [138, -0.175], [146, -0.215], [149, -0.21]]), H = T(f - 2.5, [[102, 0], [108, 0], [112, 0.045], [121, -0.2], [125, -0.165], [138, -0.175], [146, -0.215], [149, -0.21]]); o.face = 180; o.lw = [L, 0]; o.hatX = 0.22 * (H - L) + 0.16 * H; o.hatR = 0.5 * H; o.tilt = -0.25 * L; o.mouth = f < 110 ? "smile" : f < 124 ? "o" : "grin"; o.mk = 0.9; o.brow = 8 + 3 * smooth((f - 134) / 4); o.eyeK = 0.35; o.look = [T(f, [[102, 0], [108, 0], [111, 0.8], [128, 0.8], [133, 0], [142, 0]]), 0]; o.lL = [0, 0.0]; o.lR = [0.02, 0.05 * smooth((f - 116) / 5)]; o.sq += -0.05 * win(f, 108, 114, 2, 3) + 0.03 * smooth((f - 116) / 5) + cr(f, 122, -0.05); o.hot = win(f, 119, 149, 4, 1) * (0.55 + 0.45 * Math.sin((f - 119) * 0.42)); lids(o, lidEnv(f, 132, 1, 1, 1)); o.happy = f > 141 ? 1 : 0; return o; }
  if (id === 4) { const L = T(f, [[149, 0], [152, 0], [155, 0.05], [162, -0.2], [166, -0.16], [172, -0.185], [180, -0.165], [188, -0.18]]), H = T(f - 2.5, [[149, 0], [152, 0], [155, 0.05], [162, -0.2], [166, -0.16], [188, -0.18]]); o.lw = [L, 0]; o.hatX = 0.14 * H; o.hatR = 0.45 * H; o.tilt = -0.2 * L; o.mouth = "grin"; o.mk = 1; o.happy = f > 164 ? 1 : 0; o.brow = 9; o.eyeK = 0.3; o.sq += cr(f, 162, -0.07) - 0.05 * win(f, 152, 158, 2, 3); o.hot = win(f, 156, 188, 4, 1) * (0.55 + 0.45 * Math.sin((f - 156) * 0.42)); return o; }
  if (id === 5) { // chin up, higher, on tiptoe
    const u = T(f, [[188, 0], [191, 0.12], [198, -1.05], [202, -0.9], [224, -0.9], [226, -0.75], [231, -1.3], [235, -1.15]]), h = hopA(f, BEAT.up2, 0.05, 8, 3, 0.09); o.face = 122; o.pitch = u; o.look = [T(f, [[188, 0.5], [193, 0.5], [197, 0.1]]), T(f, [[188, 0], [191, 0.2], [196, -0.95]])]; o.hop = h.y; o.sq += h.sq + 0.03 * smooth((f - 196) / 4) + cr(f, 199, 0.05); o.mouth = f < 195 ? "smile" : f < 211 ? "o" : f < 226 ? "purse" : "o"; o.mk = 0.7; o.brow = 7 + 7 * smooth((f - 194) / 4); o.eyeK = 0.3 + 0.35 * smooth((f - 194) / 4); o.hatR = -0.2 * smooth((f - 199) / 5) - 0.08 * smooth((f - 228) / 4); o.hatX = -0.03 * smooth((f - 199) / 5); o.shrug = 0.02; o.worry = 5 * smooth((f - 213) / 4); lids(o, lidEnv(f, 217, 1, 1, 1)); return o; }
  if (id === 6) { // he looks at us ... and whips round to catch the other one
    const c = smooth((f - BEAT.whip) / 5), g = win(f, 243, 253, 3, 3); o.face = T(f, [[240, 20], [250, 20], [253, 8], [258, 158], [260, 150]]); o.shrug = 0.07 * g; o.aR = [0.02 * g, 0.03 * g]; o.aL = [0.02 * g, 0.03 * g]; o.look = c > 0.5 ? [0, 0] : [T(f, [[240, 0], [247, 0], [250, 0.9]]), 0]; o.mouth = f < 250 ? "crook" : f < 256 ? "purse" : "o"; o.mk = 0.9; o.brow = 9 + 4 * c; o.bL = 6 * g; o.worry = 5; o.eyeK = 0.35 + 0.45 * c; o.pupil = 1 - 0.25 * c; o.tilt = 0.1 * T(f, [[240, 0], [246, 1], [252, 1], [255, 0]]); o.sq += -0.06 * win(f, 250, 256, 3, 2) + ring(f, 259, -0.1, 4, 0.85); o.hatR = 0.2 * swing(f, 258, 1, 5, 0.6); o.hatY = 0.03 * arc(f, 257, 8); o.lw = [0, -0.09 * smooth((f - 256) / 3)]; return o; }
  if (id === 7) { o.face = 180; o.lw = [0, T(f, [[274, 0], [280, 0.05], [287, -0.05], [290, -0.03], [304, -0.04]])]; const h = hopA(f, BEAT.back, 0.05, 8, 3, 0.1); o.hop = h.y; o.sq += h.sq; o.mouth = f < 283 ? "o" : f < 291 ? "smile" : "grin"; o.mk = 0.9; o.brow = 11; o.eyeK = 0.5; o.hatY = 0.05 * arc(f, 291, 9); o.tilt = 0; o.look = [0, T(f, [[276, 0], [282, -0.8], [287, -0.8], [290, 0]])]; return o; }
  if (id === 8) { // nose to nose, with plenty of air
    const L = T(f, [[304, -0.02], [309, 0.05], [316, -0.04], [320, -0.03], [329, -0.035], [334, 0.02], [337, 0.05], [345, -0.035], [350, -0.02]]); o.face = 180; o.lw = [0, L]; o.sq += -0.02 * win(f, 306, 313, 3, 3) + cr(f, 317, -0.04) + cr(f, 345, -0.05); o.brow = T(f, [[304, 6], [316, -3], [329, -3], [334, 11], [344, 4], [360, 8]]); lids(o, Math.max(0.36 * win(f, 314, 333, 3, 3), lidEnv(f, 339, 1, 1, 1), 0.3 * win(f, 345, 356, 2, 2))); o.bR = 9 * win(f, 321, 331, 2, 3); o.mouth = f < 315 ? "smile" : f < 333 ? "purse" : f < 346 ? "o" : "half"; o.mk = 0.85; o.eyeK = 0.3; o.hatR = 0.08 * swing(f, 316, 1, 5, 0.6) - 0.08 * swing(f, 345, 1, 5, 0.6); o.look = [0, T(f, [[304, 0], [320, 0], [323, 0.5], [327, -0.4], [331, 0]])]; return o; }
  if (id === 11) { // that one looks wrong
    const j = smooth((f - 488) / 2); o.face = T(f, [[461, -122], [474, -122], [480, -136], [488, -136], [492, -120]]); o.look = [T(f, [[461, -0.4], [466, -0.4], [469, 0.7], [473, 0.7], [476, -0.6]]), T(f, [[486, 0], [489, -0.95], [495, -0.9], [500, 0]])]; o.lw = [0.02 * Math.sin(f * 0.2), T(f, [[461, 0], [474, 0], [481, -0.04], [487, -0.04], [490, 0.1], [495, 0.05], [500, 0]])]; o.brow = 3 + 9 * j; o.bL = 9 * win(f, 470, 486, 3, 2); lids(o, 0.34 * win(f, 472, 487, 4, 2)); o.mouth = f < 487 ? "purse" : f < 500 ? "o" : "grin"; o.mk = 0.85; o.eyeK = 0.25 + 0.5 * j * (1 - smooth((f - 500) / 4)); o.sq += ring(f, 488, 0.1, 4, 0.85) + cr(f, 501, -0.05); o.hatY = 0.1 * arc(f, 488, 9); o.pitch = -0.7 * win(f, 487, 500, 2, 5); o.tilt = 0.08 * win(f, 468, 486, 4, 3); return o; }
  if (id === 12) { const h = hopA(f, BEAT.out + 1, 0.06, 8, 0, 0.1), r = smooth((f - BEAT.out) / 3); o.face = 180; o.lw = [0, T(f, [[510, 0.02], [514, 0.1], [517, 0.06], [526, 0.06], [530, 0.04], [534, 0.08], [540, 0.03]])]; o.hop = h.y; o.sq += h.sq + 0.05 * win(f, 517, 529, 3, 4) - 0.07 * win(f, 512, 518, 2, 2); o.cheek = 0.7 * win(f, 511, 529, 3, 3); o.mouth = f < 517 ? "purse" : f < 530 ? "flat" : f < 541 ? "o" : "wobble"; o.mk = 0.95; o.brow = f < 530 ? 0 : 13; o.happy = f > 517 && f < 529 ? 1 : 0; o.eyeK = 0.3 + 0.6 * r; o.pupil = 1 - 0.3 * r; o.worry = 6 * r; o.hatY = 0.12 * arc(f, BEAT.out, 10); o.hatR = 0.14 * swing(f, BEAT.out, 1, 5, 0.6); return o; }
  return o;
};
/** THE MOOSE: vain, broad and slow; every move is a portrait */
const mooseAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.007 * Math.sin(f * 0.2); o.mouth = "half"; o.mk = 0.9; o.brow = 4; lids(o, 0.42); o.pitch = -0.25;
  if (id === 4) { const L = T(f, [[149, 0], [154, 0], [157, 0.045], [165, -0.18], [169, -0.14], [176, -0.165], [188, -0.155]]); o.lw = [L, 0]; o.tilt = -0.2 * L; o.sq += cr(f, 165, -0.06); o.sqz = 1 + 0.35 * ring(f, BEAT.clonk, 1, 5, 0.9); o.eyeK = 0.3 * win(f, BEAT.clonk, 180, 1, 4); lids(o, 0.42 - 0.4 * win(f, BEAT.clonk, 181, 1, 4)); o.mouth = f > BEAT.clonk && f < 180 ? "o" : "half"; o.brow = 4 + 8 * win(f, BEAT.clonk, 181, 1, 4); return o; }
  if (id === 13) { const s = smooth((f - BEAT.mooseSees) / 2.5); o.face = 118; o.pitch = -0.5 * (1 - s); o.look = [T(f, [[547, 0], [551, 0], [554, 0.85]]), T(f, [[554, 0], [557, 0.5], [560, 0.5], [562, 0]])]; lids(o, 0.45 * (1 - s)); o.brow = 4 + 9 * s; o.eyeK = 0.5 * s; o.pupil = 1 - 0.25 * s; o.mouth = f < 554 ? "grin" : f < 560 ? "o" : "wobble"; o.sq += 0.05 * win(f, 546, 554, 3, 3) + ring(f, BEAT.mooseSees, -0.11, 4, 0.85); o.lw = [0, -0.05 * s]; o.sqz = 1 + 0.25 * ring(f, BEAT.mooseSees, 1, 5, 0.9); return o; }
  return o;
};
/** what a TWIN does on his own account (everything else is the mirror's work) */
const own = (w: Who, f: number, o: Pose): void => {
  const id = shotAt(f).id;
  if (w === "twin" && id === 11) { if (f < BEAT.twinPops) { o.on = false; return; } const g = f - BEAT.twinPops, u = clamp01(g / 5), y = -1.25 * (1 - u) ** 2 + 0.16 * arc(f, 496, BEAT.twinLands - 496 + 1); o.p = at(o.p, 0, y, 0); o.hop = 0; o.sq = 0.08 * (1 - smooth((f - 498) / 3)) + ring(f, BEAT.twinLands, -0.13, 4, 0.85); o.lw = [0, 0]; o.pitch = 0; o.mouth = "frown"; o.mk = 0.7; o.brow = -4; lids(o, 0.36); o.eyeK = 0.15; o.hatY = 0.1 * arc(f, BEAT.twinLands, 7); o.look = [T(f, [[493, 0], [502, 0], [505, -0.8]]), 0]; o.tilt = -0.05; o.happy = 0; }
  if (w === "twin" && id === 12) { const e = BEAT.out; if (f < e - 1) { o.on = false; return; } const g = f - e, u = clamp01((g + 1) / 7), z = 0.5, h = hopA(f, e, 0.1, BEAT.lands - e, 0, 0.16), m = smooth((f - BEAT.offended) / 3); o.inv = 1; o.p = [0, 0, -(0.17 + (z - 0.17) * (1 - (1 - u) ** 2.4))]; o.hop = h.y; o.sq = h.sq; o.xs = T(g, [[-1, 0.42], [2, 1.16], [5, 0.95], [8, 1.02], [10, 1]]); o.lw = [0, T(f, [[530, 0], [536, 0.06], [541, 0], [545, -0.05]])]; o.happy = 0; o.cheek = 0; o.worry = 0; o.mouth = f < 538 ? "o" : "frown"; o.mk = 0.8; o.eyeK = 0.6 - 0.45 * m; o.pupil = 0.8 + 0.2 * m; o.brow = 11 - 15 * m; lids(o, 0.4 * m); o.look = [0, T(f, [[533, 0], [537, 0.9], [541, 0.7], [544, 0]])]; o.hatY = 0.16 * arc(f, e + 1, 11); o.hatR = 0.2 * swing(f, e, 1, 6, 0.6); }
  if (w === "mtwin" && id === 13) { const s = smooth((f - 550) / 3); o.inv = 1; o.mouth = "frown"; o.mk = 0.8; o.brow = -4 - 2 * s; lids(o, 0.34 + 0.08 * s); o.eyeK = 0.1; o.pupil = 1; o.pitch = 0; o.look = [T(f, [[547, 0], [551, -0.7], [558, -0.7], [561, 0]]), 0]; o.sq = 0.012 * Math.sin(f * 0.4) + ring(f, 548, -0.1, 4, 0.8); }
  if (w === "twin" && id === 14 && f < BEAT.right + 4) { const k = 1 - smooth((f - BEAT.right) / 4), z = f - BEAT.shimmy; o.inv = f < BEAT.right ? 1 : 0; o.mouth = f < BEAT.right ? "frown" : "grin"; o.brow = o.brow * (1 - k) - 4 * k; o.lw = [o.lw[0], o.lw[1] + 0.07 * Math.sin(z * 1.25) * smooth(z / 2) * k]; o.sq += -0.06 * win(f, 569, 574, 2, 1) + ring(f, BEAT.right, 0.13, 4, 0.9); o.hatY += 0.1 * arc(f, BEAT.right, 7); o.eyeK *= 1 - k; lids(o, 0.36 * k + o.lidL * (1 - k)); o.look = [o.look[0] * (1 - k), o.look[1] * (1 - k)]; }
};
const RD = Math.PI / 180;
/** THE MIRROR LAW: how the lens sees him. A twin = the original seen from the mirrored lens, that picture turned over */
const viewOf = (w: Who, f: number, o: Pose): Pose => {
  if (!o.on) return o; const id = shotAt(f).id, c = camPlain(id, f), tw = isTwin(w), P = o.p, C: V3 = tw ? [c.pos[0], c.pos[1], -c.pos[2]] : c.pos, Q: V3 = tw ? [P[0], P[1], Math.abs(P[2])] : P, ka = Math.atan2(C[0] - Q[0], C[2] - Q[2]), th0 = o.face * RD - ka, th = Math.atan2(Math.sin(th0), Math.cos(th0));
  const lean = o.lw[0] * Math.cos(ka) - o.lw[1] * Math.sin(ka); return { ...o, p: tw ? [P[0], P[1], -Math.abs(P[2])] : P, flip: tw ? 1 : 0, spin: th, lean, bend: -0.45 * lean, tilt: o.tilt * Math.cos(th) + 0.42 * o.pitch * Math.sin(th), hatX: o.hatX * (Math.abs(Math.cos(th)) > 0.35 ? Math.sign(Math.cos(th)) : 1) , hatR: o.hatR * (Math.abs(Math.cos(th)) > 0.35 ? Math.sign(Math.cos(th)) : Math.sign(Math.sin(th))) };
};
/** (contract) the pose at t seconds, as this shot's lens sees it */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, b = baseOf(who), p = homeOf(b, f); if (!p || !inShot(shotAt(f).id).includes(who)) return OFF;
  const o = b === "bean" ? beanAct(f, p) : mooseAct(f, p);
  if (who === "copy") { // the soft print of BEAN: out of him, flat against the glass, through
    const a = BEAT.push, e = BEAT.out - 1; if (f < a || f >= e) return OFF; const q = P0([0.03, 0, T(f, [[a, 0.12], [a + 5, 0.14], [BEAT.glass, 0.02], [e, -0.17]])]); q.face = 180; q.hot = 0.75; q.xs = T(f, [[a - 1, 0.24], [a + 3, 0.52], [BEAT.glass, 0.46], [e, 0.42]]); q.sq = T(f, [[a - 1, -0.12], [a + 5, 0.04], [BEAT.glass, 0.05], [e, 0.04]]); q.mouth = "flat"; q.happy = 1; q.brow = 8; q.hatY = 0; return viewOf(who, f, q); }
  if (isTwin(who)) own(who, f, o); return viewOf(who, f, o);
};

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.797];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 2, BEAT.bubble + 4, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const MX_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  turq: "#10b5b0", turqDk: "#0a6f84", orange: "#ff7a22", orangeDk: "#c2431c", navy: "#26306e", navyDk: "#161c4a", gold: "#ffc53a", goldDk: "#d8871e", plum: "#7a2f8e", plumDk: "#4a1a5e", shoe: "#2c1a3e", shoeDk: "#180e26",
  linT: "#a6efdc", linTDk: "#5cc4b4", linO: "#ffae14", linODk: "#e8832a", linTr: "#b48ae0", linTrDk: "#7c52b0", thread: "#e23a5e", label: "#ffffff",
  fur: "#9a5c38", furDk: "#643422", muzzle: "#e0ac78", antler: "#f0c070", antlerDk: "#b87838", rasp: "#c4245e", raspDk: "#7a1444", silk: "#3a9ae8", silkDk: "#2460b0",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; w: number; yaw: number; ease?: "in" | "push" | "lin" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face); yaw (deg) = the lens swings round the subject (+ = to its right; 90 = exactly from the side of the glass); cy = the lens height above the base (default: level); sx = the subject's place across the picture */
const FR = (f: number, p: V3, w: number, fy: number, fov = 26, yaw = 0, o: { cy?: number; hy?: number; ease?: CK["ease"]; sx?: number } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy), sx = (o.sx ?? 0) * w;
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d - Math.cos(a) * sx, p[1] + cy, p[2] + Math.cos(a) * d + Math.sin(a) * sx];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, w, yaw, ease: o.ease };
};
const C = (x: number, y = 0, z = 0): V3 => [x, y, z];
/** the camera of the hook = the end of the film */
const CAM1 = (f: number, w: number, yaw = 55, ease?: CK["ease"]) => FR(f, C(0), w, 0.524, 26, yaw, { cy: 1.2, ease, sx: -0.012 });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, yaw1 = yaw, fov = 26): CK[] => [FR(a, o, w0, fy, fov, yaw, r), FR(b, o, w1, fy, fov, yaw1, { ...r, ease: "push" })];
/** the swing: keys every few degrees so that the lens runs on a true circle */
const SWING = (() => { const out: CK[] = [], e = (f: number) => smooth((f - BEAT.swing) / (BEAT.swingEnd - BEAT.swing)); for (let f = BEAT.swing; f <= BEAT.swingEnd; f++) { const u = e(f); out.push(FR(f, C(0), 1.62 - 0.12 * u, 0.5, 26, 46 + 44 * u, { cy: 1.25 - 0.05 * u, ease: "lin" })); } out.push(FR(304, C(0), 1.42, 0.5, 26, 88, { cy: 1.2, ease: "push" })); return out; })();
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.23), CAM1(55, 1.2, 53, "push")],
  2: Q2(55, 102, C(0), 1.4, 1.26, 0.522, -58, { cy: 1.2 }, -56),
  3: Q2(102, 149, C(0), 1.74, 1.66, 0.49, 41, { cy: 1.5, sx: 0.035 }, 39),
  4: Q2(149, 188, C(0.08, 0, 0), 2.9, 2.8, 0.41, -9.5, { cy: 6.3 }, -9),
  5: Q2(188, 240, C(0.02), 1.5, 1.42, 0.565, 60, { cy: 0.62 }, 56, 38),
  6: Q2(240, 274, C(0), 1.72, 1.62, 0.735, 35, { hy: 0.06, cy: 1.15 }, 36),
  7: SWING,
  8: [FR(304, C(0), 1.46, 0.52, 26, 84, { cy: 1.22 }), FR(330, C(0), 1.43, 0.52, 26, 78, { cy: 1.22, ease: "push" }), FR(341, C(0), 1.48, 0.52, 26, 100, { cy: 1.22, ease: "in" }), FR(360, C(0), 1.42, 0.52, 26, 104, { cy: 1.22, ease: "push" })],
  9: [FR(360, at(STAGE, -0.75, 0, 0.5), 1.36, 0.5, 26, -9, { hy: 0.68, cy: 0.95 }), FR(376, at(STAGE, -0.74, 0, 0.5), 1.3, 0.5, 26, -8, { hy: 0.68, cy: 0.95, ease: "push" }), FR(389, at(STAGE, 0.1, 0, 0), 2.46, 0.47, 26, -5, { hy: 0.86, cy: 1.35, ease: "in" }), FR(409, at(STAGE, 0.1, 0, 0), 2.4, 0.47, 26, -3, { hy: 0.86, cy: 1.35, ease: "push" })],
  10: Q2(409, 461, at(STAGE, 0.12, 0, 0), 2.26, 2.16, 0.475, 9, { hy: 1.0, cy: 1.5 }, 6),
  11: Q2(461, 510, C(0), 1.44, 1.34, 0.49, -50, { cy: 1.25, sx: -0.02 }, -53),
  12: [FR(510, C(0, 0, 0.05), 1.82, 0.75, 26, 90, { hy: 0, cy: 1.0 }), FR(530, C(0, 0, 0.05), 1.8, 0.75, 26, 90, { hy: 0, cy: 1.0, ease: "push" }), FR(547, C(0, 0, 0.03), 1.74, 0.75, 26, 90, { hy: 0, cy: 1.0, ease: "push" })],
  13: Q2(547, 566, C(0), 1.76, 1.68, 0.48, 52, { hy: 1.47, cy: 1.35 }, 54),
  14: [CAM1(566, 1.3), CAM1(TOTAL, 1.23, 55, "push")],
};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const seg = (ks: CK[], f: number): [CK, CK, number] => { if (f <= ks[0].f) return [ks[0], ks[0], 0]; let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++; const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return [Z, Z, 0]; const u = (f - a.f) / (Z.f - a.f); return [a, Z, Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : 0.45 * smooth(u) + 0.55 * u]; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => {
  const [a, Z, g] = seg(CAMS[id], f), look = mix(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB), dir = mix(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** the visible width at the subject + the lens' bearing now */
export const widthAt = (f: number): number => { const [a, Z, g] = seg(CAMS[shotAt(f).id], f); return a.w + (Z.w - a.w) * g; };
export const yawAt = (f: number): number => { const [a, Z, g] = seg(CAMS[shotAt(f).id], f); return a.yaw + (Z.yaw - a.yaw) * g; };
export const rollAt = (_f: number): number => 0;
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1]; return { cInf: 0, focus: at(originOf(s.place), 0, 1.2, 0), grade: s.place === "stage" ? 0.55 : 0.66 }; };
