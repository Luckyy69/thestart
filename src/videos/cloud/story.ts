// "That CLOUD weighs as much as 300 cars" (CloudShort): a cumulus holds about 500 tonnes of water. Bean Stories short, timed to words.ts.
// TOTAL 636 frames (21.2 s); the mix is exactly MIX_SAMPLES = 1017600 samples at 48 kHz.
//
// THE PICTURE IDEA: the cloud is a parking deck in the sky. The innocent little cloud unfolds into decks full of boxy cars with faces; every car is a crowd of tiny square drops; the air carries them on trays; they bump, get fat, fall;
//   the rain on his cap is 300 cars, one drop at a time. RUNNING JOKE: a broad boxy PUFFIN, the parking warden, tickets everything that stops. LAST LAUGH: a traffic jam in a puddle, a ticket on BEAN, and the next innocent cloud slides in = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, cloudAt, sheetsAt, carsAt, dropsAt, seaAt, traysAt, puffAt, ticketsAt, tagsAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/cloud/cues.mjs [out.json]`.
// PLACES (metres): TER (0) the quay behind its wall, TER2 (20) the whole quay, DECK (40), SEA (60), SMALL (80), AIR (100), BUMP (120), FAT (140), HEAVY (160), FALL (180), PUDDLE (200).
// SAFETY + gates: projects/cloud-short/CLOUD_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 636;
export const MIX_SAMPLES = 1017600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES: [[string, boolean][], number][] = [[[["THIS CLOUD", false]], 90], [[["= 300 CARS", true]], 108]];
export const HOOK_OUT = 110, HOOK_TOP = 0.128, HOOK_X = 0.5, HOOK_BACK = 630;
export const HOOK_PULSE = [WF.three];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 636 frames = 60 beats of 10.6 frames = 169.8 BPM; beat k starts at sample k * 16960 */
export const BEATS = 60, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  tick1: 14, peek: 27, peekShut: 38,
  deck1: 51, deck2: 61, deck3: 72, honk: WF.cars, tickets2: [80, 87, 98] as const,
  crush: WF.crush, peekEye: 141, shrug: WF.you,
  come: 158, wobble: 165, one: WF.one, falls: 185,
  wave: WF.trillions, hop: WF.drops,
  breath: 277, carry: WF.carries,
  bump: WF.bump + 5, bump2: 387, fat: WF.fat,
  tick3: WF.heavy, tip: WF.heavy + 3, go: WF.go,
  cap: [497, 505, 512] as const, honkAll: WF.cars2,
  lands: 576, polite: WF.time, tick4: 597,
  jam: 610, tick5: 613, slide: 621, arrive: 633, blow: 624, bubble: 610, bubbleOff: 631, capEnd: 606, endF: TOTAL,
} as const;

export type Look = "gold" | "shade" | "deck" | "sea" | "small" | "air" | "bump" | "fat" | "heavy" | "fall" | "rain" | "lanes" | "last" | "puddle";
export type Place = "ter" | "ter2" | "deck" | "sea" | "small" | "air" | "bump" | "fat" | "heavy" | "fall" | "puddle";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 46, "gold", "ter"),          // THE HOOK: an innocent little cloud; it gets a ticket
  S(2, 46, 111, "gold", "ter"),        // it unfolds: decks and decks of CARS
  S(3, 111, 155, "gold", "ter2"),      // why doesn't it CRUSH you
  S(4, 155, 200, "deck", "deck"),      // not ONE thing: a car wobbles and falls apart
  S(5, 200, 262, "sea", "sea"),        // TRILLIONS: the whole deck bursts into a sea of drops
  S(6, 262, 292, "small", "small"),    // so small
  S(7, 292, 343, "air", "air"),        // the AIR carries them on trays
  S(8, 343, 394, "bump", "bump"),      // they bump together
  S(9, 394, 423, "fat", "fat"),        // FAT!
  S(10, 423, 450, "heavy", "heavy"),   // too heavy: the last straw is a ticket
  S(11, 450, 490, "fall", "fall"),     // down they GO
  S(12, 490, 520, "rain", "ter"),      // not RAIN
  S(13, 520, 564, "lanes", "ter2"),    // three hundred cars in tidy lanes
  S(14, 564, 606, "last", "ter"),      // one DROP at a time
  S(15, 606, 621, "puddle", "puddle"), // the traffic jam in the puddle
  S(16, 621, TOTAL, "gold", "ter"),    // the next innocent cloud, runs into frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = {};
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id] ?? 0.79]);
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

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const PL: Record<Place, V3> = { ter: [0, 0, 0], ter2: [20, 0, 0], deck: [40, 0, 0], sea: [60, 0, 0], small: [80, 0, 0], air: [100, 0, 0], bump: [120, 0, 0], fat: [140, 0, 0], heavy: [160, 0, 0], fall: [180, 0, 0], puddle: [200, 0, 0] };
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z: number) => at(PL[p], x, y, z);
/** the quay wall (the calm ground of the words): its top */
export const PARA = { y: 0.93, z0: 0.22, z1: 0.42 };
const T = k1;
const bk = (f: number, i: number) => lidEnv(f, 41 * Math.floor(f / 41) + 5 + ((i * 13) % 31), 1.2, 1, 1.5);
const loopBob = (f: number, ph = 0) => Math.sin((f / (2 * BEAT_P)) * 2 * Math.PI + ph);

// ================================================================ THE CLOUD: a base sheet with a face, floors, a lid ================================================================
export type CMouth = "grin" | "smile" | "o" | "flat" | "wobble" | "bliss" | "purse";
/** p = the middle of the base sheet, hw = its half width, gap = the small slit of the hook (m), eyes in the slit */
export type Cloud = { p: V3; hw: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: CMouth; slit: number; face: boolean };
export const CLOUD0: V3 = [-0.09, 1.79, -0.1];
export const cloudAt = (f: number): Cloud | null => {
  const id = shotAt(f).id, g = id === 16 ? f - TOTAL : f, o: Cloud = { p: at0("ter", CLOUD0[0], CLOUD0[1] + 0.012 * loopBob(g), CLOUD0[2]), hw: 0.46, sq: 0, roll: 0, look: [0, 0.1], lid: 0, mouth: "smile", slit: 0, face: true };
  if (id === 1) { const d = BEAT.tick1; o.sq = ring(f, d, -0.1, 4, 0.8) + ring(f, BEAT.peekShut, -0.12, 4, 0.85); o.p[0] += -0.03 * swing(f, d, 1, 6, 0.5); o.roll = swing(f, d, -0.08, 6, 0.5); o.look = [T(f, [[d, 0], [d + 3, 0.9], [22, 0.9], [25, 0], [34, 0], [36, -0.9], [40, -0.9], [43, 0]]), T(f, [[d, 0.1], [d + 3, 0.0], [22, 0], [25, 0.1]])]; o.mouth = f >= d && f < 22 ? "o" : f > 25 && f < 41 ? "purse" : "smile"; o.lid = Math.max(lidEnv(f, 7, 1, 1, 1), lidEnv(f, 23.5, 1, 1, 1), lidEnv(f, BEAT.peekShut + 2, 1, 1, 1)); o.slit = 0.062 * whip(f, BEAT.peek, 5, 0, 0.1) * (1 - smooth((f - BEAT.peekShut + 3) / 3)); return o; }
  if (id === 2) { const t = towerAt(f); o.p = at0("ter", t.x, t.y, -0.1); o.hw = t.hw; o.sq = ring(f, BEAT.deck1 + 4, -0.1, 4, 0.9); o.look = [T(f, [[46, 0], [50, 0], [52, 0.5], [60, 0]]), 0.1]; o.mouth = f < 56 ? "smile" : f < 90 ? "smile" : "grin"; o.lid = bk(f, 2); return o; }
  if (id === 16) { const u = whip(f, BEAT.slide - 1, BEAT.arrive - BEAT.slide + 1, 0, 0.02), v = 1 - u; o.p[0] += 1.25 * v; o.roll = -0.05 * Math.sin(u * Math.PI) * clamp01(v * 9); o.look = [-0.4 * clamp01(v * 6), 0.1]; o.sq = -0.05 * Math.sin(clamp01((f - 629) / 7) * Math.PI); return o; }
  return null;
};
/** THE TOWER of shot 2: base middle (x, y), half width, how far each deck stands open (m) */
const DG = 0.215;
export const towerAt = (f: number) => { const g = [BEAT.deck1, BEAT.deck2, BEAT.deck3].map((b) => DG * whip(f, b, 7, 0.0, 0.14)), sag = smooth((f - 52) / 32); return { x: -0.1 + 0.1 * smooth((f - 50) / 20), y: CLOUD0[1] - 0.145 * sag + ring(f, BEAT.honk, -0.025, 4, 0.9), hw: T(f, [[46, 0.46], [50, 0.45], [58, 0.72], [68, 1.0], [80, 1.3]]), g }; };
/** every flat sheet of cloud that carries cars: its middle, half width, height; kind 0 floor, 1 lid, 2 warm inside (a panel), 3 belly */
export type Sheet = { p: V3; hw: number; h: number; kind: 0 | 1 | 2 | 3; ph: number; tone: number };
const FL = 0.052;
export const sheetsAt = (f: number): Sheet[] => {
  const id = shotAt(f).id, out: Sheet[] = [];
  if (id === 1 || id === 16) { const c = cloudAt(f)!; out.push({ p: at(c.p, 0, 0.032 + c.slit, -0.012), hw: c.hw * 0.87, h: 0.15, kind: 1, ph: 0, tone: 0 }); return out; }
  if (id === 2) { const t = towerAt(f); let y = t.y + 0.055; t.g.forEach((g, k) => { if (g > 0.012) out.push({ p: at0("ter", t.x, y - 0.02, -0.32), hw: t.hw * 0.93, h: g + 0.05, kind: 2, ph: k, tone: k }); y += g; if (k < 2 && t.g[k + 1] > 0.004) out.push({ p: at0("ter", t.x, y - FL * 0.42, -0.12 + 0.002 * k), hw: t.hw * (0.98 - 0.03 * k), h: FL, kind: 0, ph: k + 1, tone: k }); }); const op = smooth((f - 60) / 22); out.push({ p: at0("ter", t.x, y - 0.023, -0.11), hw: t.hw * 0.87, h: 0.15 + 0.6 * op, kind: 1, ph: 0, tone: 0 }); return out; }
  if (id === 3) { const y = bellyAt(f); out.push({ p: at0("ter2", 0, y + 0.1, -0.35), hw: 1.7, h: 0.42, kind: 2, ph: 1, tone: 0 }, { p: at0("ter2", 0, y, -0.05), hw: 1.7, h: 0.17, kind: 3, ph: 2, tone: 0 }, { p: at0("ter2", 0, y + 0.45, -0.06), hw: 1.7, h: 0.9, kind: 1, ph: 0.5, tone: 0 }); return out; }
  if (id === 4) { out.push({ p: at0("deck", 0, 1.06, -3.45), hw: 2.6, h: 0.14, kind: 0, ph: 1.2, tone: 0 }); return out; }
  if (id === 5) { SEA_Y.forEach((y, r) => { const u = smooth((f - 212 - r * 3) / 16), sd = r % 2 ? 1 : -1; if (u < 1) { out.push({ p: at0("sea", sd * 3.4 * u, y - 0.045, -0.5 + 0.002 * r), hw: 1.35, h: 0.07, kind: 0, ph: r * 1.3, tone: r }); } }); return out; }
  if (id === 11) { const s = fallS(f); for (let k = -2; k < 6; k++) { const n = Math.floor(s / 1.1) - k + 40, y = ((s % 1.1) + k * 1.1) - 0.5; if (y < -1.2 || y > 3.6) continue; out.push({ p: at0("fall", 0.95, y, -0.55), hw: 0.98, h: 0.12, kind: 0, ph: n * 1.7, tone: n % 4 }); } return out; }
  if (id === 12 || id === 14) { const y = id === 12 ? 2.06 : 2.02, d = 0.0025 * (f - 490); out.push({ p: at0("ter", d, y + 0.135, 0.5), hw: 1.5, h: 0.75, kind: 1, ph: 0.5, tone: 1 }, { p: at0("ter", -d, y + 0.09, 0.51), hw: 1.5, h: 0.18, kind: 3, ph: 2, tone: 0 }); return out; }
  if (id === 13) { out.push({ p: at0("ter2", 0, 2.32, -0.75), hw: 2.6, h: 0.42, kind: 2, ph: 1, tone: 1 }, { p: at0("ter2", 0, 2.2, -0.35), hw: 2.3, h: 0.2, kind: 3, ph: 2, tone: 0 }, { p: at0("ter2", 0, 2.7, -0.36), hw: 2.3, h: 0.75, kind: 1, ph: 0.5, tone: 1 }); return out; }
  return out;
};
/** shot 3: the underside of the giant cloud (m over the quay): it stops just above his cap */
export const bellyAt = (f: number): number => { const q = squash3(f); return Math.max(T(f, [[111, 2.15], [BEAT.crush - 1, 1.2]]), 1.62 * (1 + q) + 0.045) + ring(f, BEAT.crush, 0.03, 4, 0.9); };
const squash3 = (f: number) => T(f, [[111, 0], [117, 0.02], [BEAT.crush, -0.235], [BEAT.peekEye + 1, -0.235], [149, -0.115]]) + 0.008 * Math.sin(f * 2.2) * win(f, 122, 141, 4, 4);
/** shot 11: how far they have fallen (m) */
export const fallS = (f: number) => { const g = f - 450; return 0.062 * g + 0.0014 * g * g; };

// ================================================================ THE CARS ================================================================
/** p = under the wheels, s = the width (m), c = the colour, v = what is on the roof, sy = how far it stands up (0 .. 1), lamp = lights on, grid = the lines along which it falls apart */
export type Car = { p: V3; s: number; c: number; v: number; sq: number; roll: number; look: [number, number]; lid: number; happy: number; mouth: CMouth; lamp: number; brow: number; sy: number; grid: number };
const C1 = (p: V3, s: number, c: number, o: Partial<Car> = {}): Car => ({ p, s, c, v: 0, sq: 0, roll: 0, look: [0, 0], lid: 0, happy: 0, mouth: "smile", lamp: 0, brow: 0, sy: 1, grid: 0, ...o });
const seeX = (x: number, bx: number) => Math.round(Math.max(-0.9, Math.min(0.9, (bx - x) * 1.4)) * 4) / 4;
export const CAR_H = 0.72;
/** shot 4: the one that wobbles */
export const ONE = { x: 0.31, s: 0.78, c: 0 };
/** shot 5: the rows of the packed deck (metres, the floors) */
export const SEA_Y = [2.42, 2.15, 1.88, 1.61];
export const SEA_S = 0.35;
const seaX = (i: number, r: number) => (i - 1.5) * 0.4 + (r % 2 ? 0.05 : -0.05);
export const seaT = (i: number, r: number) => BEAT.wave + i * 3 + (3 - r) * 2.5;
const SEA_C = [[4, 6], [0, 6], [1, 0], [2, 7]];
export const carsAt = (f: number): Car[] => {
  const id = shotAt(f).id, out: Car[] = [];
  if (id === 2) { const t = towerAt(f), bx = -0.28; let y = t.y + 0.055; t.g.forEach((g, k) => { const open = clamp01(g / DG); if (open > 0.06) for (const back of [1, 0]) for (let i = 0; i < 11; i++) { const x = t.x + (i - 5) * 0.226 + ((k + back) % 2 ? 0.113 : 0), ed = clamp01((t.hw * 0.82 - Math.abs(x - t.x)) / 0.07); if (ed < 0.3) continue; const h = f - BEAT.honk - Math.abs(x) * 3 - k * 1.2, hop = h > 0 && h < 8 ? 0.028 * Math.sin((h / 8) * Math.PI) : 0, n = i * 3 + k * 5 + back * 2; out.push(C1(at0("ter", x, y + 0.012 + hop + back * 0.034, back ? -0.26 : -0.19), back ? 0.186 : 0.208, (n * 5 + k) % 8, { v: n % 4, sy: Math.min(open, 1.1) * ed, look: [seeX(x, bx), 0.9], lid: bk(f, n), mouth: h > 0 && h < 9 ? "o" : (n % 3 ? "smile" : "grin"), lamp: h > 0 && h < 10 ? 1 : 0, sq: hop ? 0.06 : 0 })); } y += g; }); return out; }
  if (id === 3) { const y = bellyAt(f) + 0.15; [[0.15, 1, 1], [0.57, 5, 2]].forEach(([x, c, v], i) => { const sh = i === 1 ? win(f, BEAT.shrug - 1, 156, 4, 3) : 0, l = f < BEAT.peekEye ? 0 : 1; out.push(C1(at0("ter2", x, y + 0.03 * sh, -0.2), 0.38, c, { v, sq: 0.1 * sh + ring(f, BEAT.crush, -0.1, 4, 0.9), roll: 0.12 * sh, look: i === 1 && f > 143 ? [0, 0.1] : [T(f, [[111, -0.8], [140, -0.8], [143, i ? 0 : 0.8]]), l ? 0.2 : 0.9], mouth: f < BEAT.crush ? "o" : sh > 0.2 ? "flat" : i === 0 && f > 143 ? "smile" : "wobble", brow: sh, lid: bk(f, i + 3) })); }); return out; }
  if (id === 4) { const O = PL.deck, k = smooth((f - BEAT.wobble) / 16) * (f < BEAT.falls ? 1 : 0), w = Math.sin(f * 1.15);
    [[-3.1, 0.62, 5, 0.62], [-1.5, 0.62, 4, 0.72]].forEach(([z, s, n, dx], r) => { for (let i = 0; i < n; i++) { const m = i + r * 5, x = (i - (n - 1) / 2) * dx + (r ? 0.04 : 0); out.push(C1(at(O, x, 0.02 * Math.abs(w) * k, z), s, [4, 2, 1, 6, 3, 5, 7, 2, 1][m], { v: (m + 1) % 4, look: [seeX(x, 0.5), 0.75], lid: bk(f, m), mouth: f > BEAT.one ? "o" : m % 2 ? "smile" : "flat" })); } });
    [0.2, 0.86, 1.5].forEach((x, i) => out.push(C1(at(O, x, 1.1, -3.5), 0.56, [5, 1, 6][i], { v: 3 - i, look: [-0.25, 0.9], lid: bk(f, i + 11), mouth: f > BEAT.one ? "o" : "smile" })));
    if (f < BEAT.falls) out.push(C1(at(O, ONE.x + 0.02 * w * k, 0, 0), ONE.s, ONE.c, { v: 0, sq: 0.05 * k * Math.sin(f * 1.7) + ring(f, BEAT.come, -0.05, 4, 0.9), roll: 0.06 * w * k, look: [T(f, [[155, -0.8], [164, -0.8], [167, 0]]), T(f, [[155, 0.3], [167, 0.1]])], mouth: f < 164 ? "smile" : f < 172 ? "flat" : "wobble", brow: k, grid: smooth((f - BEAT.one) / 9), lamp: f > BEAT.one && f % 6 < 3 ? 1 : 0 })); return out; }
  if (id === 5) { for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const b = seaT(i, r); if (f >= b) continue; const h = smooth((f - b + 6) / 5); out.push(C1(at0("sea", seaX(i, r), SEA_Y[r], -0.4), SEA_S, SEA_C[r][i % 2], { v: (i + r) % 4, look: [seeX(seaX(i, r), 0), 0.85], lid: bk(f, i + r * 4), mouth: h > 0.1 ? "o" : i % 2 ? "grin" : "smile", sq: 0.09 * h * Math.sin(f * 1.6), grid: h, brow: h })); } return out; }
  if (id === 11) { const s = fallS(f); for (let k = -2; k < 6; k++) { const n = Math.floor(s / 1.1) - k + 40, y = ((s % 1.1) + k * 1.1) - 0.5; if (y < -1.2 || y > 3.6) continue; out.push(C1(at0("fall", 0.72, y + 0.11, -0.5), 0.36, (n * 3) % 8, { v: n % 4, look: [-0.8, Math.max(-0.8, Math.min(0.8, Math.round((y - 0.7) * 3) / 4))], mouth: "o", brow: 1 })); } return out; }
  if (id === 13) { [-1.0, -0.5, 0, 0.5, 1.0].forEach((x, i) => { const w = (f / BEAT_P + i * 0.4) * Math.PI, h = f - BEAT.honkAll - i, k = h > 0 && h < 9 ? Math.sin((h / 9) * Math.PI) : 0; out.push(C1(at0("ter2", x, 2.37 + 0.02 * Math.abs(Math.sin(w)) + 0.05 * k, -0.6), 0.42, [0, 2, 5, 1, 6][i], { v: i % 4, look: [0, 0.9], lid: bk(f, i), mouth: k > 0 ? "o" : "grin", lamp: 1, sq: 0.03 * Math.cos(w * 2) })); }); return out; }
  return out;
};

// ================================================================ THE DROPS ================================================================
/** p = its foot, s = its size (m), c = the colour, car = it wears a car face (lamps, a plate), fat = broader; hat: 1 a square nightcap */
export type Drop = { p: V3; s: number; c: number; car: number; fat: number; sq: number; roll: number; look: [number, number]; lid: number; happy: number; mouth: CMouth; brow: number; lamp: number; hat: number };
const D0 = (p: V3, s: number, c: number, o: Partial<Drop> = {}): Drop => ({ p, s, c, car: 0, fat: 0, sq: 0, roll: 0, look: [0, 0], lid: 0, happy: 0, mouth: "smile", brow: 0, lamp: 0, hat: 0, ...o });
/** the cells of a car that falls apart: 6 x 4 */
const NX = 6, NY = 4;
const cellCol = (c: number, i: number, j: number) => (j === 0 && (i === 1 || i === 4) ? 9 : j >= 2 && i > 0 && i < NX - 1 && j === 2 ? 5 : j === 1 && (i === 0 || i === NX - 1) ? 1 : c);
export const TRAYS7: [number, number, number][] = [[0.2, 0.2, 0], [-0.34, 1.06, 1], [0.38, 1.76, 2]];
export const dropsAt = (f: number): Drop[] => {
  const id = shotAt(f).id, out: Drop[] = farAt(f).map(({ p, i, roll }) => D0(at(p, 0, 0, 0.02), 0.34, [4, 0, 2, 6, 1][i], { roll: roll + (i % 3 === 1 ? 0.16 * Math.sin(f * 0.5 + i) : 0), lid: i % 3 === 0 ? 1 : bk(f, i + 5), mouth: i % 3 === 0 ? "bliss" : "smile", look: [-0.3, 0.8], hat: i % 3 === 0 ? 1 : 0 }));
  if (id === 4 && f >= BEAT.falls) { const g = f - BEAT.falls, w = ONE.s / NX, h = (ONE.s * CAR_H) / NY; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { if (j === NY - 1 && (i === 0 || i === NX - 1)) continue; const n = j * NX + i, u = clamp01((g - (NY - 1 - j) * 0.7 - hash2(n, 2) * 1.5) / 12), e = 1 - Math.pow(1 - u, 2), x0 = ONE.x + (i - (NX - 1) / 2) * w, y0 = j * h; out.push(D0(at0("deck", x0 + ((i - 2.5) * 0.085 + 0.03 * Math.sin(n)) * e, y0 + (0.05 + j * 0.13 + 0.1 * hash2(n, 5)) * e + 0.02 * Math.sin(f * 0.35 + n) * e, 0.02 + 0.004 * (n % 5)), w * (1.06 - 0.1 * e + 0.12 * hash2(n, 8) * e), cellCol(ONE.c, i, j), { roll: 0.4 * (hash2(n, 3) - 0.5) * e, look: [0.6 * Math.sign(2.5 - i) * -1, -0.3], mouth: n % 3 ? "o" : "grin", sq: 0.12 * Math.sin(u * Math.PI) })); } return out; }
  if (id === 5) { for (const [x, y, s, c, t0] of HERO) { const g = f - t0; if (g < 0) continue; const u = whip(f, t0, 9, 0, 0.12), q = (f / BEAT_P + x) * Math.PI; out.push(D0(at0("sea", x + (y > 1.4 && x < 0 ? 0.9 * (1 - u) : 0), y + (y > 1.4 ? 2.1 : -0.9) * (1 - u) + 0.045 * Math.abs(Math.sin(q)) + jump5(f, x), 0.02), s * (0.5 + 0.5 * clamp01(u)), c, { sq: 0.04 * Math.cos(q * 2), roll: 0.1 * Math.sin(q), look: [x > 0 ? -0.6 : 0.6, 0.1], mouth: f > BEAT.hop - 1 ? "grin" : "smile", happy: f > BEAT.hop && f < BEAT.hop + 10 ? 1 : 0, lid: bk(f, Math.round(x * 10) + 9) })); } return out; }
  if (id === 6) { const b = f - BEAT.breath, w = win(f, 266, 276, 2, 2), dx = b > 0 ? 0.1 * Math.sin(clamp01(b / 14) * Math.PI) : 0, q = Math.sin((f - 262) * 0.9); out.push(D0(at0("small", 0.335 + dx + 0.012 * Math.sin(f * 0.2), 1.33 + 0.02 * Math.sin(f * 0.27) + 0.05 * Math.abs(q) * w + 0.05 * (dx / 0.1), 0.1), 0.1, 5, { roll: 0.3 * q * w - 2.2 * dx, sq: 0.06 * w * q, look: [-0.8, 0], mouth: b > 0 && b < 9 ? "o" : "grin", happy: w > 0.5 ? 1 : 0 })); return out; }
  if (id === 7) { TRAYS7.forEach(([, , k], i) => { const t = trays7(f)[i], q = (f / BEAT_P) * Math.PI; if (k === 0) { const wv = Math.sin((f - 292) * 0.6); out.push(D0(at(t.p, 0, 0.0 + 0.04 * Math.abs(wv), 0.04), 0.58, 0, { roll: 0.2 * wv + t.roll, sq: 0.07 * Math.abs(wv), mouth: "grin", look: [0, 0], happy: f % 32 > 24 ? 1 : 0 })); } if (k === 1) out.push(D0(at(t.p, 0, 0, 0.04), 0.54, 2, { roll: t.roll, look: [T(f, [[292, -0.5], [299, 0.5], [301, -0.5], [309, 0.5], [311, -0.5], [319, 0.5], [322, 0], [330, 0], [333, -0.5], [342, 0.4]]), f > 320 && f < 332 ? -0.2 : 0.85], mouth: "flat", brow: 0.4, lid: 0.3 })); if (k === 2) out.push(D0(at(t.p, 0, 0, 0.04), 0.5, 4, { roll: t.roll + 0.05 * Math.sin(q * 0.5), sq: 0.045 * Math.sin(q * 0.5), lid: 1, mouth: "bliss", hat: 1 })); }); return out; }
  if (id === 8) { // two drops bump, then a third one comes down
    const b = BEAT.bump, b2 = BEAT.bump2, O = PL.bump, j = (a: number, n: number, h: number) => (f >= a && f < a + n ? 4 * h * ((f - a) / n) * (1 - (f - a) / n) : 0);
    for (const sd of [-1, 1]) out.push(D0(at(O, sd * 0.66, 0.0 + j(b + 1, 9, 0.16) + j(b2 + 1, 9, 0.24), 0.1), 0.2, sd < 0 ? 7 : 6, { look: [-0.8 * sd, -0.3], mouth: f > b ? "o" : "smile", sq: ring(f, b + 10, -0.12, 3, 0.9), lid: bk(f, sd + 3) }));
    if (f < b) for (const sd of [-1, 1]) { const u = smooth((f - 351) / (b - 351)), n = Math.sin(clamp01((f - 353) / 9) * Math.PI) * 0.1 + Math.sin(clamp01((f - 362) / 11) * Math.PI) * 0.17; out.push(D0(at(O, sd * (0.36 - 0.19 * u), n, 0.05), 0.34, sd < 0 ? 5 : 3, { sq: 0.1 * Math.sin(clamp01((f - 362) / 11) * Math.PI) - 0.06 * win(f, 349, 355, 2, 3), roll: -sd * 0.1 * u, look: [-0.8 * sd, 0], mouth: f > 366 ? "o" : "smile", happy: f < 350 ? 1 : 0 })); }
    else if (f < b2) out.push(D0(at(O, 0, 0, 0.05), 0.54 * popK(f, b), 5, { fat: 0.1, sq: ring(f, b, -0.14, 4, 0.9), look: [0, T(f, [[b, 0], [b + 6, 0], [b + 9, -0.9]])], mouth: f < b + 6 ? "grin" : "o" }));
    else out.push(D0(at(O, 0, 0, 0.05), 0.76 * popK(f, b2), 5, { fat: 0.25, sq: ring(f, b2, -0.16, 4, 0.9), look: [0, 0.1], mouth: "smile", brow: 0.6, lid: 0.18 }));
    if (f >= b + 3 && f < b2) { const u = (f - b - 3) / (b2 - b - 3); out.push(D0(at(O, 0, 2.05 - (2.05 - 0.5) * u * u, 0.03), 0.34, 4, { look: [0, 0.9], mouth: "o", sq: 0.08 * u, brow: 1 })); } return out; }
  if (id === 9) { const b = BEAT.fat, O = PL.fat, y = -bend9(f); if (f < b) { out.push(D0(at(O, 0, y, 0.05), 0.76, 5, { fat: 0.25, look: [0, 0.1], mouth: "smile", brow: 0.6, lid: 0.18, sq: -0.05 * smooth((f - 400) / 4) })); for (const sd of [-1, 1]) { const u = clamp01((f - 394) / (b - 394)); out.push(D0(at(O, sd * (0.66 - 0.2 * u), -0.02 + 0.55 * Math.sin(u * Math.PI * 0.62), 0.04), 0.24, sd < 0 ? 7 : 6, { roll: -sd * 0.3 * u, look: [-0.8 * sd, 0.3], mouth: "grin", happy: u > 0.5 ? 1 : 0 })); } } else { const g = f - b, q = Math.sin(g * 0.32); out.push(D0(at(O, 0, y, 0.05), 0.98 * popK(f, b), 5, { fat: 0.6, sq: ring(f, b, -0.15, 5, 0.8) + 0.018 * q, roll: 0.035 * Math.sin(g * 0.26), look: [T(f, [[b, 0], [410, 0], [413, -0.6], [416, 0.6], [420, 0]]), 0.15], mouth: g < 5 ? "o" : "grin", brow: 1, lid: g < 5 ? 0 : 0.34 })); } return out; }
  if (id === 10) { const t = tilt10(f); out.push(D0(at0("heavy", -0.22 + 0.04 * t, -0.05 - 0.26 * smooth((f - 440) / 12), 0.05), 0.84, 5, { fat: 0.6, sq: ring(f, BEAT.tick3, -0.1, 4, 0.9) - 0.04, roll: t, look: [T(f, [[423, 0], [430, 0], [434, 0.9], [440, 0.9], [443, 0]]), f > 442 ? -0.2 : 0.1], mouth: f < 434 ? "smile" : f < 443 ? "o" : "flat", brow: 1, lid: f < 434 ? 0.3 : f < 443 ? 0 : 0.35 })); return out; }
  if (id === 11) { const w = Math.sin((f - 450) * 0.16); out.push(D0(at0("fall", -0.06 + 0.04 * w, 0.5 + 0.05 * Math.sin((f - 450) * 0.23) - 0.02, 0.05), 0.86, 5, { fat: 0.5, sq: 0.07 + 0.02 * Math.sin(f * 1.3), roll: 0.05 * w, look: [T(f, [[450, 0], [462, 0], [465, 0.8], [471, 0.8], [474, 0], [482, 0]]), 0.0], lid: lidEnv(f, 477, 1, 1, 1) > 0.5 ? 1 : 0.42, mouth: "flat", brow: 1 })); const L: [number, number, number, number, number][] = [[-0.72, 1.36, 0.3, 0, 440], [-0.7, 0.36, 0.28, 2, 458], [0.12, 1.72, 0.32, 6, 466]]; L.forEach(([x, y, s, c, a], i) => { const u = whip(f, a - 6, 14, 0, 0.06), q = Math.sin((f - 450) * 0.21 + i * 2); out.push(D0(at0("fall", x + 0.02 * q, y + (i === 1 ? -1.1 : 1.6) * (1 - u) + 0.05 * q, 0.02), s, c, { sq: 0.08, roll: 0.09 * q, look: [x < -0.5 ? 0.7 : 0, y > 1 ? 0.7 : 0.1], mouth: i === 1 ? "flat" : "o", lid: i === 1 ? 0.4 : 0, brow: 1 })); }); return out; }
  if (id === 12) { // the first ones on his cap and on the wall
    BEAT.cap.forEach((b, i) => { const dx = [-0.15, 0.14, -0.005][i], g = f - b, c = capAt(f, dx), v = 0.075; const y = g < 0 ? c[1] - v * g : c[1]; if (g > -16) out.push(D0([c[0], y, 0.06], 0.135, [0, 2, 5][i], { car: 1, roll: g > 0 ? c[2] : 0, sq: g < 0 ? 0.08 : ring(f, b, -0.2, 4, 0.9), look: g < 3 ? [0, 0.9] : [0, 0.1], mouth: g >= 0 && g < 7 ? "o" : "smile", lamp: 1, happy: g > 9 ? 1 : 0 })); });
    for (const [x, b, c] of [[0.3, 493, 1], [0.485, 503, 6], [-0.5, 510, 4]] as number[][]) { const g = f - b; if (g > -16) out.push(D0(at0("ter", x, PARA.y + (g < 0 ? -0.075 * g : 0), 0.3), 0.15, c, { car: 1, sq: g < 0 ? 0.08 : ring(f, b, -0.2, 4, 0.9), look: g < 3 ? [0, 0.6] : [x > 0 ? -0.7 : 0.7, -0.3], mouth: g >= 0 && g < 6 ? "o" : "smile", lamp: 1, lid: bk(f, c) })); }
    for (let i = 0; i < 18; i++) { const l = i % 3, x = [-0.7, 0.64, 0.86][l], y = 3.3 - ((0.055 * (f - 490) + Math.floor(i / 3) * 0.5 + (l % 2) * 0.25) % 3), z = -1.0; out.push(D0(at0("ter", x, y, z), 0.15, (i * 5) % 8, { car: 1, lamp: 1, look: [0, 0.8], mouth: i % 3 ? "smile" : "o", sq: 0.06 })); } return out; }
  if (id === 13) { [-1.0, -0.5, 0.5, 1.0].forEach((x, l) => { for (let i = 0; i < 7; i++) { const y = 2.5 - ((0.043 * (f - 520) + i * 0.52 + (l % 2) * 0.26) % 3.64), h = f - BEAT.honkAll - i * 0.5, o = h > 0 && h < 9; out.push(D0(at0("ter2", x, y, -0.79), 0.33, [0, 1, 5, 2, 6, 7, 4][(i + l * 3) % 7], { car: 1, lamp: o ? 2 : 1, look: [x < 0 ? 0.4 : -0.4, 0.75], mouth: o ? "o" : (i + l) % 3 ? "smile" : "flat", lid: bk(f, i + l * 7), sq: 0.05 })); } }); return out; }
  if (id === 14) { const c = capAt(f, -0.02), g = f - BEAT.lands, y = g < 0 ? c[1] - 0.068 * g : c[1], bow = win(f, 580, 586, 2, 2), h = f - BEAT.polite, o = h >= 0 && h < 7; out.push(D0([c[0], y + (o ? 0.05 * Math.sin((h / 7) * Math.PI) : 0), 0.06], 0.22, 0, { car: 1, roll: (g > 0 ? c[2] : 0.05 * Math.sin(f * 0.5)) + 0.2 * bow, sq: g < 0 ? 0.07 : ring(f, BEAT.lands, -0.18, 5, 0.85) - 0.1 * bow + ring(f, BEAT.polite + 7, -0.1, 4, 0.9), look: g < 4 ? [0, 0.9] : f < 594 ? [0, 0.15] : [T(f, [[594, 0], [597, 0.9], [603, 0.9]]), 0.5], mouth: o ? "o" : g < 0 ? "smile" : "grin", lamp: o ? 2 : 1, happy: h > 8 && f < 594 ? 1 : 0, brow: bow })); return out; }
  if (id === 15) { ([[-0.42, 0, 0, 0.23], [-0.14, 0, 2, 0.23], [0.14, 0, 5, 0.23], [0.42, 0, 6, 0.23], [-0.56, -0.62, 1, 0.2], [0.56, -0.62, 7, 0.2]] as number[][]).forEach(([x, z, c, s], i) => { const h = f - 607 - i * 1.6, o = h > 0 && h < 5, k = f - BEAT.tick5; out.push(D0(at0("puddle", x, 0.012 + (o ? 0.05 * Math.sin((h / 5) * Math.PI) : 0), z), s, c, { car: 1, lamp: o ? 2 : 1, mouth: o ? "o" : "flat", look: i === 1 && k > 0 ? [0.5, -0.9] : [i < 4 ? 0.7 : i === 4 ? 0.8 : -0.8, i > 3 ? 0.4 : 0], brow: 0.8, sq: i === 1 && k >= 0 ? ring(f, BEAT.tick5, -0.18, 4, 0.9) : 0, lid: 0.12 })); }); return out; }
  return out;
};
const popK = (f: number, b: number) => T(f, [[b, 0.86], [b + 2, 1.14], [b + 5, 0.96], [b + 8, 1]]);
const HERO: [number, number, number, number, number][] = [[-0.55, 1.12, 0.3, 5, 224], [0.56, 1.1, 0.32, 2, 229], [-0.5, 1.74, 0.27, 0, 233], [0.46, 1.8, 0.3, 4, 238]];
const jump5 = (f: number, x: number) => { const g = f - BEAT.hop - Math.abs(x) * 3; return g > 0 && g < 11 ? 0.13 * 4 * (g / 11) * (1 - g / 11) : 0; };
/** THE SEA (shot 5): tiny drops from the cells of the cars to the rows of the sea: x, y (local), size, colour, expression, roll */
export type SeaDrop = { x: number; y: number; z: number; s: number; c: number; e: number; roll: number };
export const SEA_ROWS = 16, SEA_N = NX * NY;
export const seaAt = (f: number): SeaDrop[] => {
  if (shotAt(f).id !== 5) return []; const out: SeaDrop[] = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const b = seaT(i, r), g = f - b; if (g < 0) continue; for (let n = 0; n < SEA_N; n++) {
    const cx = n % NX, cy = Math.floor(n / NX), w = SEA_S / NX, h = (SEA_S * CAR_H) / NY, x0 = seaX(i, r) + (cx - 2.5) * w, y0 = SEA_Y[r] + cy * h;
    const row = r * 4 + (n % 4), col = i * 6 + Math.floor(n / 4), k = row / 15, dr = (row % 2 ? 1 : -1) * 0.0022 * (f - 208), x1 = ((((col + (row % 2) * 0.5) / 24 + dr / 2.1 + 2) % 1) - 0.5) * 2.1, y1 = 2.5 - 1.75 * k, sz = 0.082 + 0.03 * k + 0.02 * hash2(n + i * 7, row), sw = 0.055 * Math.sin(x1 * 3.4 - f * 0.24 + row * 0.55);
    const u = clamp01((g - hash2(n, i + r * 4) * 3) / 17), e = 1 - Math.pow(1 - u, 2.6), up = 0.32 * Math.sin(u * Math.PI) * (0.6 + 0.8 * hash2(n, 9)); const c = SEA_C[r][(col + (row >> 1)) % 2];
    out.push({ x: x0 + (x1 - x0) * e, y: y0 + (y1 - y0) * e + up + sw * e + jump5(f, x1), z: -0.36 + 0.012 * row + 0.0004 * n, s: w * 1.04 + (sz - w * 1.04) * e, c: (col * 7 + row * 3) % 9 === 0 ? [5, 1, 3, 5][r] : c, e: (n * 5 + i + r * 3) % 4, roll: (1.6 * (hash2(n, r) - 0.5)) * Math.sin(u * Math.PI) + 0.16 * Math.sin(f * 0.2 + n * 1.3) * e });
  } }
  return out;
};

// ================================================================ THE TRAYS OF AIR ================================================================
/** p = the top of the tray at its middle, hw = half width, bend = how far it sags (m) */
export type Tray = { p: V3; hw: number; bend: number; roll: number; word: string; tone: number };
const trays7 = (f: number): Tray[] => TRAYS7.map(([x, y, k], i) => { const w = (f - 292) * 0.115 + i * 2.1, c = smooth((f - BEAT.carry + 6) / 10) * (1 - smooth((f - 334) / 9)); return { p: at0("air", x + 0.055 * Math.sin(w) + (i % 2 ? 1 : -1) * 0.05 * c, y + 0.045 * Math.cos(w) + 0.09 * c + 0.0012 * (f - 292), -0.03 * i), hw: 0.62, bend: 0.02 + 0.012 * Math.sin(w * 1.3), roll: 0.055 * Math.cos(w), word: k === 1 ? "" : "AIR", tone: k }; });
const bend9 = (f: number) => 0.05 + 0.16 * T(f, [[394, 0], [BEAT.fat, 0], [BEAT.fat + 3, 1.25], [BEAT.fat + 8, 0.92], [BEAT.fat + 13, 1]]) + 0.008 * Math.sin((f - 394) * 0.32);
const tilt10 = (f: number) => 0.34 * T(f, [[BEAT.tip, 0], [450, 1]]) + 0.012 * Math.sin(f * 1.5) * win(f, 425, 450, 3, 3);
/** far trays with small passengers over the drop world: the shot -> [place, height, first frame] */
const FAR: Record<number, [Place, number, [number, number][]]> = { 6: ["small", 262, [[0.55, 2.02], [-0.66, 2.2], [0.5, 2.68], [1.5, 2.4]]], 8: ["bump", 343, [[0.5, 1.62], [-0.68, 1.22], [1.6, 1.05], [1.45, 1.95]]], 9: ["fat", 394, [[0.5, 1.55], [-0.62, 1.36], [1.4, 1.2]]], 10: ["heavy", 423, [[0.45, 1.78], [-0.62, 1.26], [1.35, 1.35]]] };
const farAt = (f: number): { p: V3; i: number; roll: number }[] => { const q = FAR[shotAt(f).id]; if (!q) return []; return q[2].map(([x0, y0], i) => { const x = x0 + [0.004, 0.003, -0.005, -0.004][i] * (f - q[1]); return { p: at0(q[0], x, y0 + 0.03 * Math.sin(f * 0.11 + i * 1.7), -1.7), i, roll: 0.05 * Math.sin(f * 0.1 + i) }; }); };
export const traysAt = (f: number): Tray[] => {
  const id = shotAt(f).id, out: Tray[] = farAt(f).map((q) => ({ p: q.p, hw: 0.4, bend: 0.02, roll: q.roll, word: "", tone: 3 }));
  if (id === 7) { for (let i = 0; i < 4; i++) { const x = ((i * 1.5 + 0.012 * (f - 292) * (i % 2 ? 1 : -1) + 9) % 6) - 3; out.push({ p: at0("air", x, 0.5 + i * 0.86, -1.9), hw: 0.5, bend: 0.02, roll: 0, word: "", tone: 3 }); } return [...out, ...trays7(f)]; }
  if (id === 8) return [...out, { p: at0("bump", 0, 0, 0), hw: 0.86, bend: 0.015 + 0.05 * T(f, [[BEAT.bump, 0], [BEAT.bump + 2, 1.3], [BEAT.bump + 6, 0.8], [BEAT.bump2, 0.8], [BEAT.bump2 + 2, 1.9], [BEAT.bump2 + 6, 1.3]]), roll: 0, word: "AIR", tone: 0 }];
  if (id === 9) return [...out, { p: at0("fat", 0, 0, 0), hw: 0.8, bend: bend9(f), roll: 0, word: "", tone: 1 }];
  if (id === 10) { const t = tilt10(f); return [...out, { p: at0("heavy", -0.25, 0, 0), hw: 0.6, bend: 0.17, roll: t, word: "", tone: 1 }]; }
  return out;
};

// ================================================================ THE PUFFIN ================================================================
/** p = the feet, s = the width (m); flap = the wings, bill = the beak's own tilt */
export type Puff = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; brow: number; flap: number; hat: number };
const P1 = (p: V3, s: number, o: Partial<Puff> = {}): Puff => ({ p, s, sq: 0, roll: 0, look: [0, 0], lid: 0.42, brow: 0, flap: 0, hat: 0, ...o });
/** issuing a ticket at launch frame a: a crouch, a flap, a proud settle */
const issue = (o: Puff, f: number, a: number) => { o.sq += -0.12 * win(f, a - 5, a + 1, 3, 2) + ring(f, a, 0.12, 3.5, 0.85); o.flap += win(f, a - 2, a + 5, 2, 4); o.hat += 0.05 * Math.sin(clamp01((f - a) / 7) * Math.PI); };
export const puffAt = (f: number): Puff | null => {
  const id = shotAt(f).id, w = (f / BEAT_P) * Math.PI;
  if (id === 1 || id === 16) { const g = id === 16 ? f - TOTAL : f, o = P1(at0("ter", 0.352, PARA.y, 0.3), 0.4); o.sq = 0.012 * Math.sin(w); if (id === 1) { issue(o, f, 9); o.look = [T(f, [[0, -0.6], [18, -0.6], [21, 0], [29, 0], [32, -0.6]]), T(f, [[0, -0.8], [18, -0.8], [21, 0.1], [29, 0.1], [32, -0.8]])]; o.brow = win(f, 1, 16, 3, 3) + win(f, 31, 46, 3, 2) + (f < 3 ? 0 : 0); o.roll = 0.05 * win(f, 2, 14, 4, 4); o.lid = f > 30 && f < 40 ? 0.1 : 0.42; } else { o.look = [T(f, [[621, 0.4], [627, 0.4], [634, -0.6]]), -0.8]; void g; } return o; }
  if (id === 2) { const o = P1(at0("ter", 0.48, PARA.y, 0.3), 0.4); for (const b of BEAT.tickets2) issue(o, f, b - 7); o.look = [-0.5, -0.85]; o.lid = f < 60 ? 0.42 : 0.05; o.brow = smooth((f - 56) / 4); o.sq = Math.max(-0.16, Math.min(0.16, o.sq)); return o; }
  if (id === 3) { const q = squash3(f) * 0.9, o = P1(at0("ter2", 0.42, 0, 0.05), 0.46); o.sq = q; o.lid = f > 122 && f < 142 ? 1 : 0.3; o.look = f < 122 ? [0, -0.9] : [T(f, [[142, 0], [146, -0.7]]), -0.6]; o.brow = 1; o.hat = -0.02 * win(f, 124, 141, 3, 3); return o; }
  if (id === 10) { const o = P1(at0("heavy", 0.61, 0.03, 0.02), 0.42); issue(o, f, BEAT.tick3 - 6); o.look = [-0.7, 0.2]; o.lid = 0.4; o.brow = win(f, 436, 450, 3, 3); return o; }
  if (id === 13) { const o = P1(at0("ter2", 0.7, 0, 0.1), 0.46); o.look = [T(f, [[520, 0.3], [530, 0.3], [534, -0.6], [544, -0.6], [548, 0.3]]), -0.8]; o.sq = 0.03 * Math.sin(w); o.lid = 0.15; o.brow = 1; issue(o, f, 548); return o; }
  if (id === 15) { const o = P1(at0("puddle", 0, 0.0, -0.75), 0.56); issue(o, f, BEAT.tick5 - 6); o.look = [-0.2, 0.85]; o.brow = win(f, 614, 622, 2, 2); o.lid = 0.4; return o; }
  return null;
};

// ================================================================ THE TICKETS (they fly by themselves and stick flat) ================================================================
export type Ticket = { p: V3; s: number; roll: number; fx: number; sy: number };
const flyT = (f: number, f0: number, f1: number, A: V3, B: V3, s: number, roll: number, h = 0.12): Ticket | null => { if (f < f0) return null; const u = clamp01((f - f0) / (f1 - f0)), e = u; return { p: [A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e + h * Math.sin(u * Math.PI), B[2] + (1 - u) * (A[2] - B[2])], s: s * (0.55 + 0.45 * smooth(u * 2)) * (1 + ring(f, f1, 0.22, 2.5, 0.9)), roll: roll + (1 - u) * 2.2, fx: u < 1 ? Math.max(0.18, Math.abs(Math.cos(u * Math.PI * 2.5))) : 1, sy: 1 }; };
export const ticketsAt = (f: number): Ticket[] => {
  const id = shotAt(f).id, out: Ticket[] = [], add = (t: Ticket | null) => { if (t) out.push(t); };
  if (id === 1) { const c = cloudAt(f)!; add(flyT(f, 9, BEAT.tick1, at0("ter", 0.38, 1.1, 0.1), at(c.p, 0.338, -0.03, 0.06), 0.13, 0.12, 0.05)); }
  if (id === 2) { const t = towerAt(f); add({ p: at0("ter", t.x + 0.338, t.y - 0.03, -0.04), s: 0.13, roll: 0.12, fx: 1, sy: 1 }); [[0.5, 0], [0.24, 1], [-0.02, 2]].forEach(([x, k], i) => { const b = BEAT.tickets2[i], fl = t.y + 0.055 + t.g.slice(0, k).reduce((a, v) => a + v, 0); add(flyT(f, b - 7, b, at0("ter", 0.5, 1.12, 0.1), at0("ter", x, fl - 0.005, -0.03), 0.085, [-0.12, 0.1, 0.06][i], 0.12)); }); }
  if (id === 10) add(flyT(f, BEAT.tick3 - 6, BEAT.tick3, at0("heavy", 0.6, 0.42, -0.05), at0("heavy", -0.22 + 0.36 - 0.02 * tilt10(f), 0.12 - 0.26 * smooth((f - 440) / 12) + 0.3 * tilt10(f), 0.1), 0.17, -0.1 + tilt10(f), 0.1));
  if (id === 11) { const d = dropsAt(f)[0]; add({ p: at(d.p, 0.37, 0.16, 0.05), s: 0.17, roll: -0.1 + 0.05 * Math.sin(f * 1.4), fx: 1, sy: 1 }); }
  if (id === 13) { const y = 2.5 - ((0.043 * (f - 520) + 5 * 0.52 + 0.26) % 3.64); void y; }
  if (id === 14) { const c = capAt(f, 0.155, 1.535); add(flyT(f, BEAT.tick4 - 8, BEAT.tick4, at0("ter", 0.85, 1.75, 0.3), [c[0], c[1], 0.09], 0.115, 0.1 + c[2], 0.08)); }
  if (id === 15) add(flyT(f, BEAT.tick5 - 6, BEAT.tick5, at0("puddle", 0.42, 0.3, -0.3), at0("puddle", -0.035, 0.25, 0.04), 0.1, 0.14, 0.02));
  if (id === 16) { const c = capAt(f, 0.155, 1.535), u = clamp01((f - BEAT.blow) / 9), e = u * u; if (u < 1) out.push({ p: [c[0] - 0.95 * e, c[1] + 0.26 * u + 0.06 * Math.sin(u * 7), 0.09], s: 0.115, roll: 0.1 + c[2] + 1.6 * e, fx: u > 0 ? Math.max(0.25, Math.abs(Math.cos(u * 6))) : 1, sy: 1 }); }
  return out;
};
/** small square words: BEEP! */
export type Tag = { p: V3; s: number; k: number; w: string; roll: number; c: number };
export const tagsAt = (f: number): Tag[] => {
  const id = shotAt(f).id, out: Tag[] = [], tg = (a: number, b: number, p: V3, s: number, w: string, roll: number, c: number) => { const k = labelFrom(f, a, a + 5, b, 4); if (k > 0.02) out.push({ p, s, k, w, roll, c }); };
  if (id === 12) { tg(498, 509, at0("ter", 0.27, 1.77, 0.12), 0.23, "BEEP!", 0.08, 0); tg(513, 530, at0("ter", -0.3, 1.89, 0.12), 0.27, "BEEP!", -0.08, 2); }
  if (id === 14) tg(BEAT.polite, 600, at0("ter", 0.31, 1.83, 0.12), 0.3, "beep", 0.07, 0);
  if (id === 7) { const t = trays7(f)[2], u = (f % 21) / 21; out.push({ p: at(t.p, -0.3 - 0.06 * u, 0.42 + 0.16 * u, 0.02), s: 0.12, k: Math.sin(u * Math.PI) > 0.05 ? 0.5 + 0.5 * Math.sin(u * Math.PI) : 0, w: "Z", roll: 0.12 * Math.sin(u * 6), c: 3 }); }
  return out;
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([1, 2, 3, 4, 5, 6, 12, 13, 14, 16].includes(id) ? ["bean"] : []);
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (id === 2) return at0("ter", -0.28, -0.16 * smooth((f - 54) / 26), 0);
  if (id === 3) return at0("ter2", -0.33, 0, 0); if (id === 13) return at0("ter2", 0, 0, 0);
  if (id === 4) return at0("deck", -0.43, -1.05 - 0.5 * (1 - whip(f, 153, 7, 0, 0.1)), 0.24);
  if (id === 5) return at0("sea", 0, 0, 0.1); if (id === 6) return at0("small", -0.13, 0, 0);
  if (id === 12) return at0("ter", -0.09, 0, 0); if (id === 14) return at0("ter", -0.08, 0, 0);
  return at0("ter", -0.2, 0, 0);
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** a point on his cap (dx from its middle, h = its height on the standing figure): world x, y, the lean */
export const capAt = (f: number, dx: number, h = 1.578): [number, number, number] => { const p = placeOf("bean", f)!, o = beanAct(f, p), y = (h + o.hop) * (1 + o.sq), a = -o.lean - 0.6 * o.tilt; return [p[0] - 0.02 + dx * Math.cos(a) + h * o.lean + 0.3 * o.tilt, p[1] + y + dx * Math.sin(a), a]; };
/** solid stand-ins that throw the long shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => { const q = puffAt(f); return q && ["ter2", "puddle"].includes(shotAt(f).place) ? [{ p: at(q.p, 0, 0, -0.05), w: q.s * 0.45, h: q.s * 0.9 }] : []; };

/** ONE-OFF EVENTS [frame, kick, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const E = (f: number, id: string, sh: number, kick = 0): Ev => ({ f, kick, id, in: [sh] });
export const EVENTS: Ev[] = [
  E(9, "ticketfly1", 1), E(BEAT.tick1, "TICKETONCLOUD", 1, 0.7), E(BEAT.peek, "slitopens", 1), E(BEAT.peekShut, "slitshuts", 1, 0.3),
  E(BEAT.deck1, "DECK1", 2, 0.4), E(BEAT.deck2, "DECK2", 2, 0.5), E(BEAT.deck3, "DECK3", 2, 0.6), ...BEAT.tickets2.map((f, i) => E(f, "tickettower" + (i + 1), 2)), E(BEAT.honk, "ALLCARSHONK", 2, 1.6),
  E(BEAT.crush, "STOPSABOVEHIM", 3, 1), E(BEAT.peekEye, "oneeyeopens", 3), E(BEAT.shrug, "carshrugs", 3),
  E(BEAT.come, "beanpopsup", 4), E(BEAT.wobble, "carwobbles", 4), E(BEAT.falls, "CARFALLSAPART", 4, 0.9),
  E(BEAT.wave, "BURSTWAVE", 5, 1.4), ...[224, 229, 233, 238].map((f, i) => E(f, "herodrop" + (i + 1), 5)), E(BEAT.hop, "ALLDROPSHOP", 5, 0.6),
  E(266, "tinywave", 6), E(BEAT.breath, "breath", 6), E(BEAT.carry - 6, "trayslift", 7),
  E(BEAT.bump, "BUMP1", 8, 0.8), E(BEAT.bump2, "BUMP2", 8, 1.1), E(BEAT.fat, "FAT", 9, 2),
  E(BEAT.tick3 - 6, "ticketfly3", 10), E(BEAT.tick3, "TICKETONDROP", 10, 0.7), E(BEAT.tip, "traytips", 10), E(451, "fall", 11), E(BEAT.go, "GO", 11, 0.3),
  ...BEAT.cap.map((f, i) => E(f, "CAPHIT" + (i + 1), 12, 0.4)), E(493, "wallhit1", 12), E(503, "wallhit2", 12), E(510, "wallhit3", 12), E(BEAT.honkAll, "LANESHONK", 13, 0.5),
  E(BEAT.lands, "LASTDROPLANDS", 14, 0.5), E(581, "bows", 14), E(BEAT.polite, "POLITEBEEP", 14), E(BEAT.tick4, "TICKETONBEAN", 14, 0.7),
  ...[0, 1, 2, 3, 4, 5].map((i) => E(Math.round(607.5 + i * 1.6), "jamhonk" + (i + 1), 15)), E(BEAT.tick5, "TICKETONJAM", 15, 0.5), E(BEAT.slide, "cloudslidesin", 16), E(BEAT.blow, "ticketblowsoff", 16), E(BEAT.arrive, "cloudstops", 16),
];
/** the light: the giant cloud throws its shadow over the quay, and lifts again */
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return s.id === 3 ? ["gold", "shade", shadeK(f)] : [s.look, s.look, 0]; };
export const shadeK = (f: number) => (shotAt(f).id === 3 ? smooth((f - 112) / 15) * (1 - 0.35 * smooth((f - 143) / 9)) : 0);
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; /** his hair stands up in broad flat planes 0..1 */ zap: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** THE HOOK as he lives it (g < 0 = the last frames of the film): chest out, chin up, beaming at the little cloud */
const beam = (o: Pose, g: number) => { const w = Math.sin((g / (2 * BEAT_P)) * 2 * Math.PI), b = Math.abs(w); o.hop = 0.01 * b; o.sq = 0.01 + 0.014 * b; o.lean = -0.012 + 0.012 * w; o.bend = -0.03; o.tilt = -0.05 + 0.04 * w; o.turn = 0.08; o.pitch = -0.6; o.hatR = 0.02 * w; o.mouth = "grin"; o.mk = 1.6; o.brow = 12 + b; o.blush = 1.6; o.eyeK = 0.6; o.wet = 0.6; o.pupil = 1.14; o.look = [0.12, -0.85]; o.shrug = 0.015; };
export const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273);
  if (id === 1) { beam(o, f); const d = BEAT.tick1, g = smooth((f - d + 1) / 3) * (1 - smooth((f - 24) / 4)), k = smooth((f - 30) / 3); o.look = [T(f, [[0, 0.12], [d - 4, 0.12], [d - 1, 0.75], [22, 0.75], [26, 0.1]]), -0.85]; o.mouth = g > 0.4 ? "smile" : k > 0.5 ? "o" : "grin"; o.mk = k > 0.5 ? 1 : 1.6; o.eyeK += 0.5 * k; o.pupil -= 0.45 * k; o.tilt += 0.1 * g; o.sq += ring(f, d, -0.05, 4, 0.85) + ring(f, 31, 0.03, 4, 0.85); o.hatY = 0.02 * Math.sin(clamp01((f - 30) / 8) * Math.PI); o.brow += 3 * k; lids(o, lidEnv(f, 25, 1, 0.5, 1)); return o; }
  if (id === 2) { // his smile melts, he sinks
    beam(o, f); const s = smooth((f - 53) / 7), k = smooth((f - 70) / 6), h = f - BEAT.honk; o.pitch = -0.5; o.look = [T(f, [[46, 0.3], [52, 0.3], [58, -0.4], [66, 0.7], [76, -0.5], [84, 0.6], [92, 0.3]]), -0.92]; o.mouth = f < 55 ? "grin" : f < 70 ? "wobble" : "o"; o.mk = f < 55 ? 1.6 : 1.2; o.eyeK = 0.6 + 0.7 * k; o.pupil = 1.1 - 0.6 * k; o.worry = 9 * s; o.brow = 14; o.wet = 0.6 * (1 - s); o.tilt = 0.05 * Math.sin(f * 0.16) * (1 - k) - 0.05 * k; o.shrug = 0.05 * k; o.lean = 0.015 * Math.sin(f * 0.21); o.sq += -0.05 * k + (h > 0 ? 0.012 * Math.sin(f * 2.3) * Math.exp(-h / 12) + ring(f, BEAT.honk, -0.09, 4, 0.85) : 0); o.hatY = 0.07 * Math.sin(clamp01(h / 9) * Math.PI); o.hatR = 0.1 * (h > 0 ? Math.exp(-h / 6) * Math.sin(h * 0.7) : 0); return o; }
  if (id === 3) { // flat, flatter ... nothing
    const c = win(f, 122, 143, 5, 3), q = smooth((f - 146) / 5); o.sq = squash3(f); o.look = [T(f, [[111, 0.1], [142, 0.1], [147, 0.7]]), f < 146 ? -0.9 : T(f, [[146, -0.9], [152, -0.3]])]; o.pitch = -0.35 * (1 - q); o.eyeK = 0.8; o.pupil = 0.75; lids(o, c > 0.4 ? 1 : 0); if (f >= BEAT.peekEye && f < 146) { o.lidL = 1; o.lidR = 0; } o.mouth = f < 120 ? "o" : f < 146 ? "wobble" : "crook"; o.mk = 1; o.worry = 9 * (1 - q); o.brow = 8; o.bR = 8 * q; o.lean = 0.008 * Math.sin(f * 1.9) * c; o.shrug = 0.05 * c; o.aR = [0.1 * c, 0.03 * c]; o.aL = [0.1 * c, 0.03 * c]; o.hatR = 0.03 * Math.sin(f * 1.7) * c; o.tilt = 0.08 * q; return o; }
  if (id === 4) { const w = smooth((f - 172) / 6), b = f >= BEAT.falls; o.turn = 0.42; o.look = [0.9, T(f, [[155, -0.3], [185, -0.3], [192, -0.75]])]; o.mouth = f < 166 ? "smile" : b ? "o" : "wobble"; o.mk = 1.1; o.eyeK = 0.5 + 0.6 * w; o.pupil = 1 - 0.4 * w; o.brow = 10 + 4 * w; o.worry = 6 * w; o.tilt = 0.06 * Math.sin((f - 160) * 0.23); o.sq = ring(f, 160, -0.05, 4, 0.9) + ring(f, BEAT.falls, 0.07, 4, 0.85); o.lean = -0.04 * smooth((f - BEAT.falls) / 5); o.hatY = 0.06 * Math.sin(clamp01((f - BEAT.falls) / 9) * Math.PI); lids(o, lidEnv(f, 169, 1.2, 1, 1.2)); return o; }
  if (id === 5) { const g = f - BEAT.wave, k = smooth(g / 5), h = smooth((f - 236) / 5); o.look = [T(f, [[200, 0], [205, -0.6], [212, -0.7], [226, 0.8], [236, 0.6], [242, -0.6], [252, 0.7], [261, 0]]), T(f, [[200, -0.8], [236, -0.8], [242, -0.2]])]; o.turn = T(f, [[204, 0], [212, -0.35], [226, 0.35], [238, 0.2], [246, -0.25], [256, 0.2]]); o.mouth = h > 0.5 ? "grin" : k > 0.2 ? "o" : "smile"; o.mk = h > 0.5 ? 1.7 : 1.3; o.eyeK = 0.5 + 0.7 * k - 0.4 * h; o.pupil = 1 - 0.5 * k + 0.6 * h; o.wet = h; o.brow = 14; o.hop = 0.03 * Math.abs(Math.sin((f / BEAT_P) * Math.PI)) * h; o.sq = ring(f, BEAT.wave, 0.09, 5, 0.8) + ring(f, BEAT.hop + 9, -0.07, 4, 0.9); o.lean = 0.05 * Math.sin((f - 208) * 0.12) * k; o.hatY = 0.12 * Math.sin(clamp01(g / 12) * Math.PI); o.hatR = 0.12 * (g > 0 ? Math.exp(-g / 9) * Math.sin(g * 0.6) : 0); o.shrug = 0.03 * k; o.zap = 0; return o; }
  if (id === 6) { const b = f - BEAT.breath, w = win(f, BEAT.breath - 1, 286, 2, 4); o.turn = 0.34; o.look = [0.85, 0]; o.cross = 0.45 * win(f, 268, 277, 3, 2); o.lean = 0.035 * smooth((f - 263) / 7) - 0.02 * w; o.mouth = w > 0.2 ? "purse" : f < 277 ? "o" : "grin"; o.mk = w > 0.2 ? 1.2 : f < 277 ? 0.8 : 1.5; o.cheek = 0.8 * win(f, 271, 280, 4, 3); o.eyeK = 0.7; o.wet = 0.6; o.brow = 12 + 4 * w; o.tilt = 0.06 * smooth((f - 263) / 6) - 0.05 * w; o.sq = 0.03 * win(f, 270, 279, 4, 2) + ring(f, BEAT.breath, -0.04, 4, 0.9); o.happy = b > 10 ? 1 : 0; lids(o, lidEnv(f, 268, 1, 0.5, 1)); return o; }
  if (id === 12) { const B = BEAT.cap; o.pitch = -0.3; o.look = [T(f, [[490, 0], [497, -0.4], [505, 0.5], [512, 0], [517, 0]]), T(f, [[490, -0.8], [514, -0.95]])]; for (const b of B) o.sq += ring(f, b, -0.07, 3.5, 0.9); o.sq = Math.max(-0.1, o.sq); o.mouth = f < 497 ? "smile" : f < 513 ? "o" : "crook"; o.mk = 1; o.eyeK = 0.5 + 0.4 * smooth((f - 505) / 4); o.pupil = 0.9; o.brow = 11; o.worry = 4; o.shrug = 0.03; lids(o, Math.max(...B.map((b) => lidEnv(f, b + 0.5, 0.8, 0.8, 1)))); o.tilt = 0.02 * Math.sin(f * 0.3); return o; }
  if (id === 13) { const t = Math.sin((f - 520) * 0.17); o.look = [0.85 * t, -0.8]; o.turn = 0.3 * t; o.pitch = -0.35; o.mouth = f < 545 ? "o" : "grin"; o.mk = f < 545 ? 1.2 : 1.6; o.eyeK = 0.9; o.brow = 14; o.pupil = 0.85; o.hop = 0.05 * Math.sin(clamp01((f - 546) / 8) * Math.PI); o.sq = 0.02 * Math.sin(f * 0.3) + ring(f, 554, -0.08, 4, 0.9); o.aR = [0.06, 0.05 + 0.03 * t]; o.aL = [0.06, 0.05 - 0.03 * t]; o.lean = 0.02 * t; lids(o, lidEnv(f, 541, 1.2, 1, 1.5)); return o; }
  if (id === 14) { const g = f - BEAT.lands, k = f - BEAT.tick4; o.pitch = -0.3; o.look = [T(f, [[564, 0], [592, 0], [594, 0.9], [599, 0.9], [602, 0]]), T(f, [[564, -0.7], [570, -0.95], [592, -0.95], [595, -0.3], [599, -0.6], [602, 0]])]; o.cross = 0.6 * win(f, BEAT.lands + 1, 592, 3, 3); o.sq = ring(f, BEAT.lands, -0.09, 4, 0.85) + ring(f, BEAT.polite, 0.03, 4, 0.9) + ring(f, BEAT.tick4, -0.09, 4, 0.85); o.mouth = g < 0 ? "o" : f < BEAT.polite ? "smile" : k < 0 ? "grin" : "crook"; o.mk = f >= BEAT.polite && k < 0 ? 1.6 : 1; o.eyeK = 0.6; o.wet = 0.6 * (k < 0 ? 1 : 0); o.brow = 12; o.bR = k > 0 ? 7 : 0; o.blush = 1.5; o.tilt = 0.03 * Math.sin((f - 564) * 0.14) + ring(f, BEAT.tick4, -0.05, 4, 0.8); o.hatR = ring(f, BEAT.tick4, -0.03, 4, 0.9); lids(o, Math.max(lidEnv(f, BEAT.lands + 0.5, 0.8, 0.8, 1), lidEnv(f, BEAT.tick4 + 0.5, 0.8, 1, 1), k > 3 ? 0.35 : 0)); return o; }
  if (id === 16) { const g = f - TOTAL, k = smooth((f - 623) / 9); beam(o, g); o.look = [T(f, [[621, 0.9], [625, 0.9], [634, 0.12]]), T(f, [[621, -0.2], [625, -0.7], [634, -0.85]])]; o.turn = T(f, [[621, 0.3], [634, 0.08]]); o.pitch = -0.2 - 0.4 * k; o.mouth = f < 627 ? "smile" : "grin"; o.mk = 1 + 0.6 * k; o.sq += ring(f, 626, 0.03, 4, 0.9) * (1 - smooth((f - 631) / 4)); return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.2];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 4, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const CQ_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  yel: "#ffd02a", yelDk: "#f0981a", teal: "#12a0a0", tealDk: "#0a6474", brick: "#e2502e", brickDk: "#a82c28", cobalt: "#2456e0", cobaltDk: "#142e94", shoe: "#2c2050", shoeDk: "#181030",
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
/** a full figure with his feet at .74 */
const FULL = (f: number, p: V3, w: number, yaw = 0, o: { sx?: number; ease?: CK["ease"]; cy?: number; fy?: number } = {}) => FR(f, p, w, o.fy ?? 0.742, 40, yaw, { hy: 0, cy: o.cy ?? 1.0, sx: o.sx, ease: o.ease });
/** the camera of the hook = the end of the film */
const CAM1 = (f: number, w: number, ease?: CK["ease"], x = 0) => FR(f, C(x), w, 0.552, 40, 0, { hy: 1.3, cy: 1.2, ease });
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.22), CAM1(46, 1.19, "push")],
  2: [FR(46, C(0), 1.62, 0.572, 40, 0, { hy: 1.3, cy: 1.12 }), FR(90, C(0), 1.56, 0.578, 40, 0, { hy: 1.3, cy: 1.12, ease: "push" }), FR(97, C(0), 1.6, 0.578, 40, 0, { hy: 1.3, cy: 1.12, ease: "hit" }), FR(111, C(0), 1.57, 0.578, 40, 0, { hy: 1.3, cy: 1.12, ease: "lin" })],
  3: [FULL(111, PL.ter2, 1.62, -7, { cy: 0.95 }), FULL(131, PL.ter2, 1.56, 0, { cy: 0.95, ease: "push" }), FULL(155, PL.ter2, 1.58, 4, { cy: 0.95, ease: "lin" })],
  4: [FULL(155, PL.deck, 1.56, 0, { cy: 1.72, fy: 0.665 }), FULL(200, PL.deck, 1.49, 0, { cy: 1.72, fy: 0.665, ease: "push" })],
  5: [FR(200, PL.sea, 1.56, 0.652, 40, 0, { hy: 1.3, cy: 1.55 }), FR(208, PL.sea, 1.52, 0.652, 40, 0, { hy: 1.3, cy: 1.55, ease: "push" }), FR(216, PL.sea, 1.64, 0.652, 40, 0, { hy: 1.3, cy: 1.55, ease: "hit" }), FR(262, PL.sea, 1.58, 0.652, 40, 0, { hy: 1.3, cy: 1.55, ease: "lin" })],
  6: [FR(262, PL.small, 1.14, 0.545, 40, 0, { hy: 1.3, cy: 1.2 }), FR(292, PL.small, 1.04, 0.545, 40, 0, { hy: 1.3, cy: 1.2, ease: "push" })],
  7: [FULL(292, PL.air, 1.95, 0, { cy: 1.25 }), FULL(343, PL.air, 1.88, 0, { cy: 1.25, ease: "lin" })],
  8: [FULL(343, PL.bump, 1.6, 0, { cy: 0.7, fy: 0.65 }), FULL(BEAT.bump, PL.bump, 1.54, 0, { cy: 0.7, fy: 0.65, ease: "push" }), FULL(BEAT.bump + 6, PL.bump, 1.66, 0, { cy: 0.7, fy: 0.65, ease: "hit" }), FULL(BEAT.bump2, PL.bump, 1.64, 0, { cy: 0.7, fy: 0.65, ease: "lin" }), FULL(394, PL.bump, 1.74, 0, { cy: 0.7, fy: 0.65, ease: "hit" })],
  9: [FULL(394, PL.fat, 1.42, 0, { cy: 0.25, fy: 0.628 }), FULL(BEAT.fat, PL.fat, 1.4, 0, { cy: 0.25, fy: 0.628, ease: "lin" }), FULL(BEAT.fat + 6, PL.fat, 1.5, 0, { cy: 0.25, fy: 0.628, ease: "hit" }), FULL(423, PL.fat, 1.45, 0, { cy: 0.25, fy: 0.628, ease: "lin" })],
  10: [FULL(423, PL.heavy, 1.88, 0, { cy: 0.9, fy: 0.6 }), FULL(450, PL.heavy, 1.8, 0, { cy: 0.9, fy: 0.6, ease: "push" })],
  11: [FULL(450, PL.fall, 1.9, 0, { cy: 1.2 }), FULL(490, PL.fall, 1.78, 0, { cy: 1.2, ease: "push" })],
  12: [FR(490, C(0), 1.32, 0.562, 40, 0, { hy: 1.3, cy: 1.2 }), FR(520, C(0), 1.27, 0.562, 40, 0, { hy: 1.3, cy: 1.2, ease: "push" })],
  13: [FULL(520, PL.ter2, 2.36, 0, { cy: 1.5 }), FULL(564, PL.ter2, 2.52, 0, { cy: 1.5, ease: "push" })],
  14: [FR(564, C(0), 1.2, 0.547, 40, 0, { hy: 1.3, cy: 1.3 }), FR(606, C(0), 1.13, 0.54, 40, 0, { hy: 1.3, cy: 1.3, ease: "push" })],
  15: [FULL(606, PL.puddle, 1.42, 0, { cy: 1.35, fy: 0.66 }), FULL(621, PL.puddle, 1.35, 0, { cy: 1.35, fy: 0.66, ease: "lin" })],
  16: [CAM1(621, 1.36), CAM1(TOTAL, 1.22, "push")],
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
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: 0 });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: everything is sharp */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1], O = originOf(s.place); return { cInf: 0, focus: at(O, 0, 1.2, 0), grade: ["rain", "lanes", "last"].includes(s.look) ? 0.2 : 0.4 }; };
