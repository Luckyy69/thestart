// "Button" (THIS BUTTON DOES NOTHING). Most crosswalk buttons of New York were switched off and stayed for years; the illusion of control makes waiting easier. Bean Stories short, timed to words.ts.
// TOTAL 852 frames (28.4 s); the mix is exactly MIX_SAMPLES = 1363200 samples at 48 kHz.
//
// THE PICTURE IDEA: THE EMPTY CROSSING. A huge avenue at sunrise after rain, not one car, and BEAN fights the button of a broad yellow cabinet, more and more dramatic.
//   THE TWIST at "ANYTHING!": the lens travels round behind the cabinet: it is EMPTY, a tiny living room, a deadpan HAMSTER in a dressing gown looks up from its newspaper.
//   RUNNING JOKE: a square duck waits beside him, never presses, always knows.   LAST LAUGH: green comes, he admires his button, the duck simply walks; when he looks up it is red again = frame 0.
// ONE TABLE: SHOTS / CUTS, CLACKS (every push of a button), cabAt, panelAt, duskAt, duckAt, hamAt, lampOff, tilesAt, brain*, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/button/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): CITY (0), MAP (400) = the toy map with hundreds of cabinets, YEARS (600) = the four seasons, HALL (800) = the control hall, ROW (1000) = the long row of cabinets, BRAIN (1200) = the waiting room in the head.
// THE HOOK CLOCK: the hook runs from c = -11 (frame 841) through frame 0 to c = 59. One continuous picture over the loop.
// SAFETY + gates: projects/button-short/BUTTON_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 852;
export const MIX_SAMPLES = 1363200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line, size px at 1080, key word]; it stands in the calm morning sky */
export const HOOK_LINES: [string, number, boolean][] = [["THIS BUTTON", 106, false], ["DOES *NOTHING*", 90, false]];
export const HOOK_OUT = 59, HOOK_TOP = 0.128, HOOK_X = 0.6;
export const HOOK_PULSE = [34];
export const CAP_OFF: [number, number] = [0, 59];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 101, 0.8], [101, 250, 0.81], [250, 318, 0.8], [318, 352, 0.8], [352, 383, 0.8], [383, 433, 0.79], [433, 477, 0.8], [477, 520, 0.8], [520, 575, 0.8], [575, 643, 0.8], [643, TOTAL + 1, 0.81]];
/** THE LOOP grid: 852 frames = 64 beats = 16 bars of 4/4 at 135.2 BPM; beat k starts at frame k * 13.3125 = sample k * 21300 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  clack0: 1, looks: 9, nothing: WF.nothing, sinks: 37, blink: 47, again1: WF.again, again2: 110, leapUp: 126, again3: 133,
  cloudIn: 150, dark: 176, duckKnows: 158, duckRises: 36, duckPeeks: 46, duckAside: 53, travel: 184, behind: 214, clackRoom: 222, hamUp: 228, hamUs: 237,
  map: WF.in, most: WF.most, waveEnd: 316, row: WF.were, off: WF.off, spring: 352, summer: 360, autumn: 368, winter: 376,
  hall: WF.computers, tile1: 396, tile2: 411, tile3: 426, backs: WF.but, stayed: WF.stayed, hamsUp: 460,
  people: 477, step1: 486, step2: 499, step3: 512, brain: WF.because, hates: WF.hates, waiting: WF.waiting,
  rise: 577, loves: WF.loves, control: WF.control, crown: 620, grey: WF.so2, press4: 654, paperIn: 666, duckRed: 670, duckBean: 682, duckBlink: 691, paperOut: 700, light: WF.light, you1: WF.it3, wave: WF.changes, you: WF.you3,
  has: WF.has, bubble: WF.happened, green: 768, admire: 774, duckGo: 777, duckExit: 787, duckEnter: 797, press5: 794, tell: WF.tell, labelsOff: 811, duckThere: 822, red: 825, looksUp: 829, duckHim: 832, duckUs: 836, go: 841, endF: TOTAL,
} as const;

export type Look = "gold" | "dusk" | "map" | "spring" | "summer" | "autumn" | "winter" | "hall" | "eve" | "row" | "brain" | "joy" | "grey" | "glow";
export type Place = "city" | "map" | "years" | "hall" | "row" | "brain";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 59, "gold", "city"),            // THE HOOK: CLACK ... he looks up ... red
  S(2, 59, 101, "gold", "city"),          // AGAIN: run-up, the shutters rattle, the duck watches
  S(3, 101, 121, "gold", "city"),         // and again: a whole turn round himself
  S(4, 121, 149, "gold", "city"),         // and AGAIN!: the leap onto the plate; the roof sign tilts
  S(5, 149, 250, "gold", "city"),         // NOW THE WEIRD PART: the cloud, the journey round the cabinet, THE HAMSTER
  S(6, 250, 318, "map", "map"),           // the toy map: hundreds of cabinets, the lamps go out
  S(7, 318, 352, "map", "map"),           // OFF: his own lamp too
  S(8, 352, 383, "spring", "years"),      // for YEARS: four seasons, he still waits
  S(9, 383, 433, "hall", "hall"),         // computers turn the lights
  S(10, 433, 477, "eve", "row"),          // but the buttons STAYED: every cabinet has a hamster
  S(11, 477, 520, "row", "row"),          // people kept PRESSING: the dance
  S(12, 520, 575, "brain", "brain"),      // your brain HATES waiting
  S(13, 575, 643, "brain", "brain"),      // but it LOVES being in CONTROL
  S(14, 643, 702, "grey", "city"),        // it doesn't change the LIGHT
  S(15, 702, 744, "grey", "city"),        // it changes YOU
  S(16, 744, 841, "gold", "city"),        // HAPPENED TO YOU? TELL ME + the last laugh
  S(17, 841, TOTAL, "gold", "city"),      // he swings back = the run-up of frame 0
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[5, "gold", "dusk", 152, 178], [8, "spring", "summer", 359, 361], [8, "summer", "autumn", 367, 369], [8, "autumn", "winter", 375, 377], [13, "brain", "joy", 609, 616], [15, "grey", "glow", 706, 722]];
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
/** the same for rows of values */
export const l1v = (f: number, K: number[][]): number[] => K[0].slice(1).map((_, j) => l1(f, K.map((r) => [r[0], r[j + 1]])));
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
/** the same as a swing that starts from rest */
export const swing = (f: number, f0: number, a: number, d = 6, w = 0.5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.sin((f - f0) * w));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** THE HOOK CLOCK: true in the hook and in its run-up at the end of the film */
export const C0 = -11, hookSide = (f: number) => f < SHOTS[0].b || f >= TOTAL + C0;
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
export const CITY: V3 = [0, 0, 0], MAP: V3 = [400, 0, 0], YEARS: V3 = [600, 0, 0], HALL: V3 = [800, 0, 0], ROW: V3 = [1000, 0, 0], BRAIN: V3 = [1200, 0, 0];
export const originOf = (p: Place): V3 => ({ city: CITY, map: MAP, years: YEARS, hall: HALL, row: ROW, brain: BRAIN })[p];
/** THE CABINET: size, where it stands beside him (its middle), how far it is turned (rad); the plate: size, its middle in the cabinet's own metres */
export const CAB = { w: 0.84, h: 1.06, d: 0.62, x: 0.25, z: -0.27, yaw: -0.32, plate: 0.47, px: -0.13, py: 0.78 };
/** where he stands + his plate in the pavement */
export const BX = -0.39, BZ = 0.25, PLATE = { x: -0.43, z: 0.24, s: 0.66 };
/** the kerbs (z): his pavement ends at K1, the pavement across the road starts at K2 */
export const K0 = -1.75, K1 = 0.62, K2 = 2.6;
/** THE TRAFFIC LIGHT: a broad flat panel under a beam */
export const PANEL = { x: 0.4, y: 2.42, z: -3.0, w: 1.1, h: 0.6, beam: 5.3 };
export const DUCK0: V3 = [0.42, 0.3, -1.2];
/** the panel [x, y, size] as the lens of each picture needs it */
export const panelAt = (f: number): [number, number, number] => (hookSide(f) ? [0.28, PANEL.y, 1] : shotAt(f).id === 16 ? [0.47, 1.83, 0.86] : [PANEL.x, PANEL.y, 1]);
/** one grey square of paper blows past low over the empty road */
export const paperAt = (f: number): { on: boolean; p: V3; r: V3 } => { const u = (f - BEAT.paperIn) / (BEAT.paperOut - BEAT.paperIn); return { on: u >= 0 && u <= 1 && shotAt(f).id === 14, p: [1.1 - 2.2 * (u + 0.05 * Math.sin(u * 9)), 0.07 + 0.06 * Math.abs(Math.sin(u * 7.5)), 1.52], r: [-0.5 + 0.35 * Math.sin(u * 11), 0.5 * Math.sin(u * 8), u * 7] }; };

// ================================================================ THE BUTTON ================================================================
/** EVERY PUSH: f = the frame the plate goes in, k = how hard, an = frames of run-up, how; w = who (undefined = BEAN) */
export type Push = { f: number; k: number; an: number; bk: number; how: "bump" | "spin" | "leap" | "soft" };
/** (the first one on the hook clock) */
export const PUSHES: Push[] = [
  { f: BEAT.clack0, k: 1.0, an: 11, bk: 0.32, how: "bump" }, { f: BEAT.again1, k: 1.25, an: 13, bk: 0.42, how: "bump" }, { f: BEAT.again2, k: 1.35, an: 8, bk: 0.6, how: "spin" }, { f: BEAT.again3, k: 1.8, an: 0, bk: 0, how: "leap" },
  { f: BEAT.clackRoom, k: 1.1, an: 8, bk: 0.6, how: "bump" }, { f: 240, k: 0.8, an: 7, bk: 0.6, how: "bump" }, { f: BEAT.press4, k: 1.0, an: 8, bk: 0.4, how: "bump" }, { f: BEAT.press5, k: 0.6, an: 9, bk: 0.3, how: "soft" },
];
/** the pushes that this frame can feel (same shot) */
const near = (f: number): (Push & { g: number })[] => { const hk = hookSide(f), c = clockOf(f), id = shotAt(f).id; return PUSHES.filter((p) => (hk ? p.f < SHOTS[0].b : p.f >= SHOTS[0].b && shotAt(p.f).id === id)).map((p) => ({ ...p, g: c - p.f })); };
/** the plate: 0 = out, 1 = pushed in */
const pushK = (g: number, hold = 3) => (g < -1 || g > hold + 9 ? 0 : g < 0 ? smooth(g + 1) : g < hold ? 1 : Math.max(-0.12, Math.exp(-(g - hold) / 1.6) * Math.cos((g - hold) * 0.9)));
/** THE CABINET of the city: press, its wobble (rad, + = to screen-right), hop (m), squash, the light in its plate */
export const cabAt = (f: number): { press: number; rock: number; hop: number; sq: number; lamp: number } => {
  const o = { press: 0, rock: 0, hop: 0, sq: 0, lamp: 0 }; for (const p of near(f)) { if (p.g < -1 || p.g > 34) continue; o.press = Math.max(o.press, pushK(p.g, p.how === "soft" ? 7 : 3)); o.rock += swing(p.g, -0.4, 0.085 * p.k, 6.5, 0.72); o.sq += ring(p.g, 0, -0.05 * p.k, 4, 0.9); o.lamp = Math.max(o.lamp, p.g < 0 ? 0 : Math.exp(-p.g / 7)); if (hookSide(f) && p.g > 5) { o.press += 0.38 * Math.max(0, Math.sin((p.g - 5) * 0.8)) * Math.exp(-(p.g - 5) / 7); o.rock += swing(p.g, 3, 0.03, 9, 0.62); } if (p.how === "leap") o.hop += p.g < 0 ? 0 : 0.16 * Math.abs(Math.sin(p.g * 0.42)) * Math.exp(-p.g / 5.5); } return o;
};
/** THE CITY ANSWERS every blow: shutters clap (0 = open .. 1), the roof sign tilts (rad), everything jumps a little (m) */
export const shutAt = (f: number, i: number): number => { let s = 0; for (const p of near(f)) if (p.g >= 0 && p.g < 30 && (p.f > 60 || hookSide(f))) s += p.k * 0.75 * Math.abs(Math.sin((p.g - (i % 3)) * 0.75)) * Math.exp(-p.g / 8) * (p.g >= i % 3 ? 1 : 0); return Math.min(1, s); };
export const signAt = (f: number): number => { const id = shotAt(f).id; if (id === 4) return f < BEAT.again3 ? -0.09 : -0.09 - 0.3 * whip(f, BEAT.again3 + 1, 7, 0, 0.35); if (id === 3) return -0.09 * whip(f, BEAT.again2 + 1, 6, 0, 0.4); if (id === 5) return -0.39; return 0; };
/** THE TRAFFIC LIGHT: 1 = green */
export const greenAt = (f: number): number => { const g = loopF(f); return g >= BEAT.green && g < BEAT.red ? 1 : 0; };
/** the panel shakes under the hardest blow; it answers with nothing at all */
export const panelRock = (f: number): number => (shotAt(f).id === 4 ? swing(f, BEAT.again3, 0.05, 6, 0.8) : 0);
/** how dark the cloud makes it 0..1; the cloud slides over the sun: -1 .. 0 */
export const duskAt = (f: number): number => (shotAt(f).id === 5 ? smooth((f - 152) / 26) : 0);
export const cloudX = (f: number): number => (shotAt(f).id === 5 ? -1 + smooth((f - 146) / 34) : -2);
/** grey world .. golden world [saturation inside the wave, outside, radius of the wave (share of the height)] */
export const satAt = (f: number): { inn: number; out: number; r: number } => { const id = shotAt(f).id; if (id === 12) return { inn: 0, out: -0.62 * smooth((f - 531) / 34), r: 0 }; if (id === 13) return { inn: 0.12, out: -0.62 + 0.42 * smooth((f - 584) / 12), r: f < BEAT.control ? 0 : 2.2 * smooth((f - BEAT.control + 1) / 9) }; if (id === 14) return { inn: 0, out: -0.68, r: 0 }; if (id === 15) return { inn: 0.14, out: -0.68, r: f < BEAT.wave ? 0 : 1.9 * Math.pow(clamp01((f - BEAT.wave + 1) / 18), 1.4) }; return { inn: 0, out: 0, r: 0 }; };

// ================================================================ THE DUCK ================================================================
export type DuckS = { on: boolean; p: V3; yaw: number; hy: number; hp: number; hr: number; look: [number, number]; lid: number; sq: number; step: number; s: number };
/** its walk [frame, x, y, z, size, yaw]: off the step, out behind the cabinet; back in large in the foreground, across to the other side */
const DUCK_K: number[][] = [[BEAT.duckGo, 0.42, 0.3, -1.2, 1.3, 0.5], [781, 0.8, 0.2, -1.2, 1.3, 1.1], [BEAT.duckExit, 1.8, 0, -1.15, 1.3, 1.2], [BEAT.duckEnter, 1.25, 0, 0.95, 0.9, -0.75], [808, 0.36, 0, 1.9, 0.87, -0.55], [BEAT.duckThere, 0.3, 0, K2 + 0.2, 0.76, -0.1]];
export const duckAt = (f: number): DuckS => {
  const o: DuckS = { on: true, p: [...DUCK0], yaw: -0.12, hy: -0.32, hp: 0, hr: 0, look: [-0.55, 0.1], lid: 0.3, sq: 0.008 * cycSin(f, 1), step: 0, s: 1.3 }, id = shotAt(f).id, bl = (p: number) => { o.lid = Math.max(o.lid, lidEnv(f, p, 2, 2, 3)); };
  if (hookSide(f)) {                  // THE HOOK: very slowly it rises over the cabinet, looks at him, then at us
    if (f < BEAT.duckRises || f >= SHOTS[0].b) return { ...o, on: false }; const u = smooth((f - BEAT.duckRises) / 13), him = whip(f, BEAT.duckPeeks - 3, 6, 0, 0.04), us = whip(f, BEAT.duckAside - 2, 5, 0.02, 0.04); o.p = [0.25, DUCK0[1] + 0.06 - 0.56 * (1 - u), DUCK0[2]]; o.hy = -0.55 * him + 0.55 * us; o.look = [-0.8 * him + 0.8 * us, 0.05]; o.lid = 0.34; return o; }
  if (!(shotAt(f).place === "city" || id === 8)) return { ...o, on: false };
  if (id === 8) { o.p = at(YEARS, ...DUCK0); o.hy = 0; o.look = [0, 0.05]; o.sq += ring(f, BEAT.winter, -0.04, 3, 0.9); return o; }
  if (id === 2) { o.look = [k1(f, [[59, -0.5], [67, -0.95], [74, -0.95], [80, -0.35], [90, -0.6]]), 0.1]; o.hy = k1(f, [[59, -0.25], [68, -0.5], [74, -0.5], [81, -0.15], [92, -0.35]]); bl(93); return o; }
  if (id === 3) { o.look = [k1(f, [[101, -0.8], [105, -0.2], [109, -0.8]]), 0.1]; o.hy = -0.4; bl(116); return o; }
  if (id === 4) { o.look = [-0.8, k1(f, [[121, 0.1], [126, 0.1], [129, -0.85], [133, 0.15]])]; o.hy = -0.45; o.hp = k1(f, [[126, 0], [129, -0.22], [133, 0.05]]); o.p[1] = DUCK0[1] + (f < 133 ? 0 : 0.1 * Math.abs(Math.sin((f - 133) * 0.42)) * Math.exp(-(f - 133) / 5)); o.sq += ring(f, 134, -0.05, 4, 0.8); bl(144); return o; }
  if (id === 5) { const a = whip(f, BEAT.duckKnows, 8, 0.04, 0.05); o.hy = -0.32 + 0.36 * a; o.look = [-0.55 + 0.55 * a, 0.1 - 0.05 * a]; o.lid = 0.3 + 0.12 * a; bl(172); o.on = f < 203; return o; }
  if (id === 14) {                    // slowly from the red light ... to him ... it blinks
    const r = smooth((f - BEAT.duckRed) / 6), b = smooth((f - BEAT.duckBean) / 7); o.look = [-0.5 + 0.45 * r - 0.8 * b, 0.08 - 0.95 * r + 0.95 * b]; o.hy = -0.3 + 0.35 * r - 0.65 * b; o.hp = -0.22 * r + 0.22 * b; o.lid = 0.3 + 0.12 * b; const q = lidEnv(f, BEAT.duckBlink, 3, 2, 3); o.lid = Math.max(o.lid, q); return o; }
  if (id === 15) { o.look = [id === 15 ? 0 : -0.5, 0.08]; o.hy = id === 15 ? 0 : -0.3; o.on = false; return o; }
  // THE LAST LAUGH: green ... it simply walks ... on the other side it looks back at him, then at us
  o.hy = k1(f, [[744, -0.3], [750, 0], [764, 0], [768, 0.05], [BEAT.green + 2, 0.3], [BEAT.duckGo, 0.1], [BEAT.duckGo + 5, 0]]); o.look = [0, 0.05];
  if (f < BEAT.duckGo) { o.yaw = -0.12 + 0.62 * smooth((f - 773) / 4); o.look = [k1(f, [[744, -0.5], [750, 0], [764, 0], [769, 0.4], [775, 0]]), k1(f, [[764, 0.05], [768, -0.7], [774, -0.7], [777, 0.05]])]; bl(757); return o; }
  if (f > BEAT.duckExit && f < BEAT.duckEnter) return { ...o, on: false };
  const [px, py, pz, ps, yw] = l1v(f, DUCK_K); o.p = [px, py, pz]; o.s = ps; o.yaw = yw; o.hy = -0.6 * yw * (f > BEAT.duckEnter ? 1 : 0.4);
  const w = f < BEAT.duckThere ? smooth((f - BEAT.duckGo) / 3) : Math.exp(-(f - BEAT.duckThere) / 2), ph = ((f - BEAT.duckGo) / 8) * Math.PI; o.step = Math.sin(ph) * w; o.hr = -0.07 * Math.sin(ph) * w; o.p[1] += 0.035 * Math.abs(Math.cos(ph)) * w; o.sq += ring(f, BEAT.duckThere, -0.05, 4, 0.8);
  const him = whip(f, BEAT.duckHim - 2, 5, 0.03, 0.05), us = whip(f, BEAT.duckUs - 1, 4, 0.02, 0.04); o.hy = o.hy - 0.45 * him + 0.45 * us; o.look = [-0.9 * him + 0.9 * us, 0.05]; o.lid = 0.3 + 0.16 * us; bl(808); return o;
};

// ================================================================ THE HAMSTER ================================================================
/** pitch (+ = down to its newspaper), yaw, the pupils, lids, a hop of the room (m), the picture on the wall (rad) */
export type HamS = { hp: number; hy: number; look: [number, number]; lid: number; hop: number; pic: number; lampSw: number };
export const HAMN = 6;
export const hamAt = (f: number, i = 0): HamS => {
  const o: HamS = { hp: 0.3, hy: 0.42, look: [0.55, 0.75], lid: 0.42, hop: 0, pic: 0, lampSw: 0 }, id = shotAt(f).id;
  const up = (f0: number, f1: number) => { const a = whip(f, f0, 6, 0.04, 0.06), b = whip(f, f1, 6, 0.02, 0.05); o.hp = 0.3 - 0.5 * a + 0.22 * b; o.hy = 0.42 - 0.42 * a; o.look = [0.55 - 0.55 * a, 0.75 - 1.6 * a + 0.87 * b]; o.lid = 0.42 - 0.2 * a + 0.16 * b; };
  if (id === 5) { up(BEAT.hamUp - 3, BEAT.hamUs - 2); for (const c of [BEAT.clackRoom, 240]) { o.hop += f < c ? 0 : 0.035 * Math.abs(Math.sin((f - c) * 0.7)) * Math.exp(-(f - c) / 4); o.pic += swing(f, c, 0.2, 7, 0.7); o.lampSw += swing(f, c, 0.1, 6, 0.8); } o.lid = Math.max(o.lid, lidEnv(f, 233, 2, 1, 2)); return o; }
  if (id === 10) { up(BEAT.hamsUp - 5 + i, BEAT.hamsUp + 3 + i); return o; }
  return o;
};

// ================================================================ THE TOY MAP ================================================================
/** the rows of cabinets: they stand on both sides of every avenue; row 0 = the nearest */
export const MAPR = { nx: 15, dx: 2.0, rows: 14, per: 7, z0: 1.2 };
export const mapZ = (r: number) => MAPR.z0 - Math.floor(r / 2) * MAPR.per - (r % 2) * 3.4;
/** the frame a lamp goes out; Infinity = one of the few that stay on */
export const lampOff = (r: number, c: number): number => (hash2(r * 3 + 1, c + 5) < 0.05 ? Infinity : r < 2 ? 332 - 4 * r + hash2(r, c) : BEAT.most + Math.max(0, 7 - r) * 6.4 + 3 * hash2(r, c));
/** the light of BEAN's own cabinet in the close picture */
export const ownLamp = (f: number): number => (f < BEAT.off ? (f > 328 ? (Math.floor((f - 328) / 2) % 2 ? 0.75 : 1) : 1) : Math.exp(-(f - BEAT.off) / 1.2) * 0.8);

// ================================================================ THE HALL ================================================================
export const TILE_F = [BEAT.tile1, BEAT.tile2, BEAT.tile3];
/** the huge tiles turn: how many half turns so far (whips over); 0 = red, 1 = green, 2 = red .. */
export const tilesAt = (f: number, i = 0): number => TILE_F.reduce((a, t) => a + whip(f, t - 5 + i, 7, 0.03, 0.06), 0);

// ================================================================ THE ROW ================================================================
/** the diagonal row: cabinet i */
/** where a dancer stands beside his cabinet */
export const RP: [number, number] = [-0.8, 0.24];
export const ROWN = 6, rowP = (i: number): V3 => [i * 1.12, 0, -i * 1.12];
export const STEPS = [BEAT.step1, BEAT.step2, BEAT.step3];
export const rowPress = (f: number): { press: number; rock: number; lamp: number; sq: number } => { const o = { press: 0, rock: 0, lamp: 0, sq: 0 }; if (shotAt(f).id !== 11) return o; for (const s of STEPS) { const g = f - s; if (g < -1 || g > 14) continue; o.press = Math.max(o.press, pushK(g)); o.rock += swing(g, -0.4, 0.05, 4, 0.8); o.sq += ring(g, 0, -0.04, 3, 0.9); o.lamp = Math.max(o.lamp, g < 0 ? 0 : Math.exp(-g / 4)); } return o; };

// ================================================================ THE HEAD ================================================================
/** the podium under MINI rises (m) */
export const DESK_H = 0.6;
export const deskY = (f: number): number => (shotAt(f).id === 13 ? DESK_H * whip(f, BEAT.rise, 14, 0.05, 0.06) : 0);
export const deskPress = (f: number): number => (shotAt(f).id === 13 ? pushK(f - BEAT.control, 4) + 0.5 * pushK(f - 629, 3) : 0);
/** the big sign: 0 = dark, 1 = lit */
export const signOn = (f: number): number => (shotAt(f).id === 13 ? smooth((f - BEAT.control + 1) / 2) : 0);
export const crownAt = (f: number): { on: boolean; y: number } => ({ on: shotAt(f).id === 13 && f >= 612, y: f >= 612 ? dropY(f, BEAT.crown, 0.7, 8, 0.05) : 1 });
/** the square clock: its hand hardly moves (rad) */
export const clockHand = (f: number): number => -0.62 + 0.0007 * (f - 520) + 0.012 * Math.max(0, Math.sin(((f - 520) / 13.3125) * Math.PI) - 0.9);
/** the season on stage: 0 blossom, 1 summer, 2 leaves, 3 snow; how long it has been there */
export const seasonAt = (f: number): { k: number; g: number } => { const T0 = [352, BEAT.summer, BEAT.autumn, BEAT.winter]; let k = 0; while (k < 3 && f >= T0[k + 1]) k++; return { k, g: f - T0[k] }; };
export const rollAt = (_f: number): number => 0;

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "gran" | "biz" | "sport" | "girl" | "doc" | "boy";
export type Who = Folk;
export const CROWD: Folk[] = ["gran", "sport", "biz", "boy", "doc"];
export const FOLKS: Folk[] = ["bean", "mini", ...CROWD], ALL: Who[] = [...FOLKS];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, gran: 1, biz: 1, sport: 1, girl: 1, doc: 1, boy: 1 };
export const partOf = (_w: Who, _id: number): "all" | "car" | "head" => "all";
export const inShot = (id: number): Who[] => (id === 11 ? CROWD : id === 12 || id === 13 ? ["mini"] : id === 6 || id === 9 || id === 10 ? [] : ["bean"]);
/** the side of the lens he is seen from: 1 = from the road, -1 = from behind the cabinet */
export const sideAt = (f: number): number => (shotAt(f).id === 5 && f >= 200 ? -1 : 1);
/** a push seen in his own x (m, + = toward the button) and lean (rad) */
const beanMove = (f: number): { x: number; lean: number; hop: number; sq: number; tuck: number; spin: number } => {
  const o = { x: 0, lean: 0, hop: 0, sq: 0, tuck: 0, spin: 0 };
  for (const p of near(f)) { const g = p.g, a = p.an, k = p.k; if (p.how === "leap" || g < -a || g > 26) continue; const kk = Math.min(1.25, k);
    o.x += k1(g, [[-a, 0], [-a * 0.42, -0.13 * p.bk], [-1.6, 0.02], [0, 0.11], [2, 0.11], [5, -0.015], [11, 0]]); o.lean += k1(g, [[-a, 0], [-a * 0.42, -0.13 * p.bk], [-0.6, 0.21], [2, 0.2], [5, -0.03], [9, 0.01], [14, 0]]);
    if (p.how !== "soft") o.hop += g < -a * 0.36 || g > 3 ? 0 : 0.11 * kk * Math.sin((Math.PI * (g + a * 0.36)) / (a * 0.36 + 3)); o.sq += -0.07 * kk * win(g, -a, -a * 0.2, a * 0.4, a * 0.3) + ring(g, 0, -0.06, 3, 0.9) + ring(g, 3, -0.05 * kk, 3.5, 0.8); o.tuck = Math.max(o.tuck, k1(g, [[-a * 0.4, 0], [-1, 1], [4, 1], [9, 0]]));
    if (p.how === "spin") o.spin = 2 * Math.PI * smooth((g + a - 0.4) / (a - 1.6)) * (g > 0 ? 0 : 1); }
  return o;
};
/** THE LEAP: crouched far left, a high arc, both feet land on the plate */
const LEAP = { x0: -0.5, h: 0.25 };
const beanX = (f: number): number => { const id = shotAt(f).id; if (hookSide(f)) return BX + k1(clockOf(f), [[C0, -0.17], [-5, -0.17], [0, 0], [3, 0], [12, -0.17]]) + beanMove(f).x; if (id === 4) return f < BEAT.leapUp ? LEAP.x0 : f < BEAT.again3 ? LEAP.x0 + (BX - LEAP.x0) * ((f - BEAT.leapUp) / (BEAT.again3 - BEAT.leapUp)) : BX; if (id === 5 && f >= 196) return BX + 0.3 * smooth((f - 196) / 8) - 0.25 * smooth((f - 209) / 9) + beanMove(f).x; if (id === 15) return BX; return BX + beanMove(f).x; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = hookSide(f) ? 1 : shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "mini") return at(BRAIN, 0, 0.1 + deskY(f) - 0.045 * deskPress(f), 0);
  if (w !== "bean") { const i = CROWD.indexOf(w), q = rowP(i), m = stepMove(f); return at(ROW, q[0] + RP[0] + m.x, 0, q[2] + RP[1]); }
  if (id === 7) return at(MAP, OWN.x + BX - CAB.x, 0, OWN.z + BZ - CAB.z); if (id === 8) return at(YEARS, BX, 0, BZ); return [beanX(f), 0, id === 5 && f >= 196 ? BZ + 0.06 : BZ];
};
/** his own cabinet on the map (it stands in front of all rows) */
export const OWN = { x: 0.3, z: 4.2 };
const stepMove = (f: number): { x: number; lean: number; hop: number; sq: number; tuck: number } => {
  const o = { x: 0, lean: 0, hop: 0, sq: 0, tuck: 0 }; for (const s of STEPS) { const g = f - s; if (g < -8 || g > 6) continue; o.x += k1(g, [[-8, 0], [-4, -0.09], [0, 0.11], [1.5, 0.11], [4.6, 0]]); o.lean += k1(g, [[-8, 0], [-4, -0.13], [-0.5, 0.2], [1.5, 0.18], [4.8, 0]]); o.hop += g < -3.6 || g > 2.4 ? 0 : 0.09 * Math.sin((Math.PI * (g + 3.6)) / 6); o.sq += ring(g, 0, -0.06, 2.5, 0.9); o.tuck = Math.max(o.tuck, k1(g, [[-3, 0], [-1, 1], [2, 1], [5, 0]])); } return o;
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n; hook = hook clock) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.leapUp, h: LEAP.h, n: BEAT.again3 - BEAT.leapUp, an: 5, sq: 0.15 }, { w: "mini", f: BEAT.control - 8, h: 0.17, n: 8, an: 4, sq: 0.13 }, { w: "mini", f: 623, h: 0.07, n: 6, an: 3, sq: 0.1 }, { w: "bean", f: 730, h: 0.05, n: 7, an: 3, sq: 0.08 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound (hook = hook clock) */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.clack0, kick: 0.9, id: "CLACK", in: [1] }, { f: BEAT.again1, kick: 1.0, id: "AGAIN1", in: [2] }, { f: BEAT.again2, kick: 1.1, id: "AGAIN2", in: [3] }, { f: BEAT.again3, kick: 1.7, id: "AGAIN3", in: [4] },
  { f: BEAT.clackRoom, kick: 0.7, id: "clackRoom", in: [5] }, { f: 240, kick: 0.4, id: "clackRoom2", in: [5] }, { f: BEAT.off, kick: 0.9, id: "OFF", in: [7] }, ...TILE_F.map((f, i) => ({ f, kick: 0.6, id: "tile" + (i + 1), in: [9] })),
  ...STEPS.map((f, i) => ({ f, kick: 0.55, id: "step" + (i + 1), in: [11] })), { f: BEAT.control, kick: 1.4, id: "CONTROL", in: [13] }, { f: BEAT.press4, kick: 0.6, id: "press4", in: [14] }, { f: BEAT.press5, kick: 0.25, id: "press5", in: [16] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id; if (id === 5) return 0.2 * duskAt(f); if (id === 7) return 0.06; return 0; };
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;
// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "ring" | "inner";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; press = the screen-left cheek is squashed flat 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number; press: number; tkR: number; tkL: number; crown: number; snow: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "ring", blow: 0, wet: 0, press: 0, crown: -1, snow: 0, tkR: 0, tkL: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const T = k1;
const beanAct = (f0: number): Pose => {
  const p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p), f = clockOf(f0), hk = hookSide(f0), id = hk ? 1 : shotAt(f0).id, m = beanMove(f0), sd = sideAt(f0);
  o.lean = m.lean * sd; o.hop = m.hop; o.sq = m.sq; o.spin = m.spin; o.blush = 0.9; const near1 = sd > 0 ? o.aL : o.aR, far1 = sd > 0 ? o.aR : o.aL; if (sd > 0) o.tkL = m.tuck; else o.tkR = m.tuck; near1[1] += 0.04 * m.tuck; far1[0] += 0.02 * m.tuck; far1[1] += 0.05 * m.tuck; if (sd > 0) o.shL = 0.03 * m.tuck; else o.shR = 0.03 * m.tuck;
  /** in a terrible hurry: he hops on the spot */
  const hurry = (a: number, b: number, h = 0.035, P = 7) => { const w = win(f, a, b, 3, 3), u = ((f - a) / P) % 1; if (w > 0) { o.hop += w * h * 4 * u * (1 - u); o.sq += w * (0.02 - 0.05 * Math.exp(-u / 0.14) - 0.04 * Math.exp(-(1 - u) / 0.12)); } };
  if (id === 1) {                     // CLACK ... he looks up, sure of it ... red ... nothing
    const L = BEAT.looks, N = BEAT.nothing, D = BEAT.sinks, up = T(f, [[L - 3, 0], [L + 3, 1], [D + 1, 1], [D + 8, 0]]), us = T(f, [[D + 9, 0], [D + 14, 1]]); o.mouth = f < 0 ? "flat" : f < N ? "grin" : f < D + 4 ? "o" : "flat"; o.mk = f < N ? 1 : f < D + 4 ? 0.35 : 1; o.eyeK = T(f, [[-11, 0.2], [-2, 0.55], [3, 0.6], [L, 0.4], [L + 4, 0.8], [N, 0.8], [D + 6, 0.35]]); o.pupil = 0.95; o.brow = T(f, [[-11, -6], [-3, -9], [2, 4], [L + 3, 12], [N, 13], [D + 5, 1], [59, 0]]);
    o.look = [T(f, [[-11, 0.5], [-3, 0.85], [4, 0.85], [L + 2, 0.8], [D, 0.8], [D + 6, 0.75], [D + 10, 0]]), T(f, [[-3, 0.1], [4, 0.15], [L + 2, -0.75], [D, -0.75], [D + 5, 0.35], [D + 10, 0.02]])]; o.turn = T(f, [[-11, 0.1], [-3, 0.28], [5, 0.2], [L + 3, 0.3], [D, 0.3], [D + 6, 0.24], [D + 12, 0]]); o.pitch = -0.32 * up + 0.12 * win(f, D + 2, D + 10, 3, 3); o.tilt = -0.09 * up + 0.05 * us; o.worry = T(f, [[N, 0], [D + 5, 7]]); o.shrug = 0.02 * up - 0.018 * us; o.neck = 0.02 * up - 0.012 * us; return o;
  }
  if (id === 2) {                     // SO YOU PRESS IT AGAIN
    const c = BEAT.again1; hurry(59, 67); o.mouth = f < c - 1 ? "frown" : f < 88 ? "grin" : "wobble"; o.mk = 1; o.brow = T(f, [[59, -4], [c - 5, -11], [c + 2, 6], [88, 10], [97, 2]]); o.eyeK = T(f, [[59, 0.2], [c, 0.6], [88, 0.7], [100, 0.4]]); o.look = [T(f, [[59, 0.6], [c + 2, 0.85], [101, 0.8]]), T(f, [[59, 0.1], [c + 2, 0.1], [c + 7, -0.8], [101, -0.75]])]; o.turn = T(f, [[59, 0.15], [c - 6, 0.05], [c, 0.28], [101, 0.3]]); o.pitch = T(f, [[c + 2, 0], [c + 7, -0.3]]); o.tilt = T(f, [[c + 2, 0], [c + 7, -0.09]]); o.worry = T(f, [[88, 0], [96, 7]]); return o;
  }
  if (id === 3) {                     // a whole turn round himself
    const c = BEAT.again2; o.mouth = f < c ? "purse" : "o"; o.mk = f < c ? 1 : 0.8; o.brow = f < c ? -10 : T(f, [[c, -4], [c + 4, 12]]); o.eyeK = f < c ? 0.3 : 0.75; o.look = [0.8, T(f, [[c + 1, 0.1], [c + 4, -0.75]])]; o.turn = f < c ? 0.1 : 0.28; o.pitch = T(f, [[c + 1, 0], [c + 4, -0.3]]); o.pupil = f < c ? 1 : 0.8; o.fly = f < c ? 0.35 * smooth((f - 101) / 4) : 0; o.aR = [0.04, 0.05]; if (f < c - 1) o.aL = [0.04, 0.05]; return o;
  }
  if (id === 4) {                     // THE LEAP
    const c = BEAT.again3, u = BEAT.leapUp; o.lean = f < u ? -0.05 : f < c ? T(f, [[u, 0.16], [c - 2, -0.02], [c, 0]]) : 0; o.mouth = f < u ? "frown" : f < c ? "grin" : f < 141 ? "o" : "wobble"; o.mk = 1; o.brow = T(f, [[121, -11], [u, -8], [u + 2, 12], [c, 12], [146, 7]]); o.eyeK = T(f, [[121, 0.2], [u, 0.3], [u + 2, 0.85], [149, 0.75]]); o.pupil = f > c ? 0.75 : 1; o.look = [T(f, [[121, 0.8], [c, 0.6], [137, 0.85]]), T(f, [[121, 0.05], [c, 0.3], [137, -0.75]])]; o.turn = T(f, [[121, 0.25], [c, 0.05], [137, 0.3]]); o.pitch = T(f, [[c, 0.1], [137, -0.3]]); o.worry = T(f, [[c, 0], [142, 8]]);
    const air = win(f, u, c, 2, 2); o.aR = [0.02 + 0.03 * air, 0.05 * air]; o.aL = [0.02 + 0.03 * air, 0.05 * air]; o.lR = [-0.03 * air, 0.05 * air]; o.lL = [0.03 * air, 0.07 * air]; o.fly = 0.6 * air; return o;
  }
  if (id === 5) {
    if (f < 184) {                    // it gets dark: what is this?
      o.mouth = f < 160 ? "flat" : "wobble"; o.mk = 1; o.eyeK = T(f, [[149, 0.4], [160, 0.5], [168, 0.85], [184, 0.7]]); o.pupil = T(f, [[158, 1], [168, 0.72]]); o.brow = T(f, [[149, 0], [160, 9], [184, 9]]); o.worry = 8; o.look = [T(f, [[149, 0.7], [154, 0.2], [160, -0.7], [168, -0.7], [174, 0.6], [184, 0.6]]), T(f, [[149, -0.4], [156, -0.8], [172, -0.8], [180, 0]])]; o.turn = 0.32 * o.look[0]; o.pitch = -0.2 * win(f, 154, 178, 4, 5); o.shrug = 0.02 * smooth((f - 160) / 8); return o; }
    // seen over the cabinet from behind: he goes on, full of hope
    o.hop += 0.1 + (f > 206 ? 0 : 0); if (f < 214) hurry(190, 214, 0.05, 8); o.mouth = "grin"; o.mk = 1; o.eyeK = 0.7; o.brow = 9; o.wet = 0.3; o.look = [0, T(f, [[214, 0.4], [BEAT.clackRoom, 0.4], [230, -0.75]])]; if (f < 206) o.look = [0.5, 0.2]; o.pitch = T(f, [[226, 0], [231, -0.25]]); return o;
  }
  if (id === 7) {                     // surely not MINE ... OFF
    const c = BEAT.off; o.mouth = f < c ? "grin" : f < c + 5 ? "o" : "wobble"; o.mk = f < c ? 1 : f < c + 5 ? 0.6 : 1; o.happy = 0; o.eyeK = T(f, [[318, 0.3], [c, 0.35], [c + 2, 0.9], [352, 0.6]]); o.brow = T(f, [[318, 6], [c, 7], [c + 2, 13], [352, 4]]); o.bR = 7 * win(f, 319, c, 3, 2); o.look = [T(f, [[318, 0.75], [325, 0], [333, 0], [c + 1, 0.85], [c + 8, 0.85], [c + 11, 0]]), T(f, [[c, 0.05], [c + 2, 0.25], [c + 11, 0.05]])]; o.turn = 0.3 * o.look[0]; o.lean = T(f, [[318, 0.04], [c, 0.04], [c + 3, -0.05]]); o.worry = T(f, [[c, 0], [c + 7, 9]]); o.sq = ring(f, c + 1, 0.06, 4, 0.8); o.shrug = T(f, [[318, 0.02], [c + 3, 0.03], [c + 10, -0.02]]); return o;
  }
  if (id === 8) {                     // spring, summer, autumn, winter: he waits
    const { k, g } = seasonAt(f); o.eyeK = [0.5, 0.3, 0.2, 0.25][k]; o.lidL = o.lidR = [0, 0.15, 0.38, 0.5][k]; o.mouth = (["grin", "smile", "flat", "wobble"] as MouthK[])[k]; o.mk = 1; o.brow = [9, 5, 1, 2][k]; o.worry = [0, 0, 5, 9][k]; o.look = [0.75, -0.6]; o.turn = 0.26; o.pitch = -0.16; o.sq = ring(g, 0, -0.045, 3, 0.9); o.shrug = [0.015, 0, -0.012, 0.03][k]; o.tilt = [-0.06, 0, 0.05, 0.02][k]; o.blush = [0.9, 1.3, 0.8, 1.5][k]; o.snow = k === 3 ? 1 : 0; return o;
  }
  if (id === 14) {                    // he pushes ... the LIGHT stays what it is
    const c = BEAT.press4; o.mouth = f < c ? "frown" : f < 672 ? "half" : "flat"; o.mk = 1; o.brow = T(f, [[643, -4], [c, -8], [c + 6, 9], [684, 9], [694, -1]]); o.eyeK = T(f, [[643, 0.15], [c, 0.4], [c + 7, 0.6], [702, 0.4]]); o.look = [0.8, T(f, [[643, 0.1], [c + 2, 0.1], [c + 7, -0.75], [702, -0.7]])]; o.turn = 0.29; o.pitch = T(f, [[c + 2, 0], [c + 7, -0.3]]); o.tilt = T(f, [[c + 2, 0], [c + 7, -0.09]]); o.blush = 0.3; o.worry = T(f, [[684, 0], [692, 6]]); return o;
  }
  if (id === 15) {                    // it changes HIM
    const k = smooth((f - 709) / 12); o.blush = 0.3 + 1.0 * k; o.shrug = 0.045 * (1 - k) - 0.014 * k; o.neck = -0.02 * (1 - k); o.brow = -6 + 15 * k; o.mouth = f < 712 ? "flat" : f < 718 ? "smile" : "grin"; o.mk = f < 712 ? 1 : 0.6 + 0.4 * k; o.eyeK = 0.15 + 0.2 * k; o.look = [T(f, [[702, 0.6], [710, 0]]), T(f, [[702, -0.4], [710, 0.02]])]; o.turn = 0.3 * o.look[0]; o.happy = f > 724 ? 1 : 0; o.tilt = 0.07 * smooth((f - 720) / 9) * Math.cos((f - 723) * 0.13); o.sq = 0.02 * Math.sin((f - 709) * 0.2) * k; return o;
  }
  // ---- THE LAST LAUGH: so proud of HIS button ... red again
  const A = BEAT.admire, U = BEAT.looksUp, g = BEAT.green; o.mouth = f < g + 1 ? "smile" : f < U ? "grin" : "o"; o.mk = f < U ? 1 : 0.9; o.brow = T(f, [[744, 6], [g, 6], [g + 3, 14], [A + 4, 9], [U - 1, 9], [U + 1, 15]]); o.eyeK = T(f, [[744, 0.35], [g, 0.4], [g + 3, 0.95], [A + 4, 0.55], [U - 1, 0.5], [U + 1, 1]]); o.wet = T(f, [[A, 0], [A + 5, 0.9], [U - 1, 0.9], [U + 1, 0]]); o.pupil = f < U ? 1.08 : 0.62; o.blush = T(f, [[744, 0.9], [A + 4, 1.6], [U, 1.5], [U + 3, 0.4]]);
  o.look = [T(f, [[744, 0], [764, 0], [g + 1, 0.75], [A, 0.75], [A + 4, 0.85], [U - 1, 0.85], [U + 1, 0.8]]), T(f, [[764, 0.02], [g + 1, -0.75], [A, -0.75], [A + 4, 0.55], [U - 1, 0.55], [U + 1, -0.8]])]; o.turn = T(f, [[744, 0], [764, 0], [g + 2, 0.3], [841, 0.42]]); o.pitch = T(f, [[764, 0], [g + 2, -0.28], [A, -0.28], [A + 5, 0.26], [U - 1, 0.26], [U + 2, -0.34]]); o.tilt = T(f, [[A, -0.04], [A + 6, 0.16], [U - 1, 0.16], [U + 2, -0.08]]) + 0.03 * win(f, A + 6, U - 1, 4, 3) * Math.sin(f * 0.3); if (f > A && f < U) o.lean += 0.05 * smooth((f - A) / 6); o.sq += ring(f, g + 1, 0.05, 4, 0.8) + ring(f, U + 1, 0.07, 4, 0.8); if (f > U) o.fly = 0.5; hurry(g + 2, A + 1, 0.05, 6); return o;
};
/** MINI-BEAN: waiting ... he runs out like an old lamp; then HIS button */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "inner" });
  if (f < 575) { const k = smooth((f - 531) / 32); o.sq = -0.1 * k + 0.008 * Math.sin(f * 0.2); o.shrug = -0.03 * k; o.neck = -0.035 * k; o.pitch = 0.35 * k; o.tilt = 0.16 * k; o.lean = -0.05 * k; o.bend = -0.06 * k; o.lidL = 0.1 + 0.52 * k; o.lidR = 0.1 + 0.44 * k; o.mouth = f < 536 ? "flat" : f < 552 ? "wobble" : "frown"; o.mk = 1; o.worry = 9 * k; o.brow = 4 - 5 * k; o.blush = 0.7 - 0.6 * k; o.look = [T(f, [[520, 0], [525, -0.8], [533, -0.8], [540, 0.1]]), T(f, [[520, 0], [525, -0.6], [533, -0.6], [545, 0.4]])]; o.turn = 0.25 * o.look[0]; o.aR = o.aL = [0.012, -0.03 * k]; return o; }
  const u = smooth((f - BEAT.loves) / 8), c = BEAT.control; o.lidL = o.lidR = 0.5 * (1 - u); o.eyeK = T(f, [[575, 0.1], [586, 0.7], [c, 0.8], [c + 5, 0.4]]); o.brow = T(f, [[575, 0], [588, 11], [643, 8]]); o.worry = 7 * (1 - u); o.sq = -0.05 * (1 - u) + ring(f, BEAT.rise + 12, -0.05, 4, 0.8); o.pitch = T(f, [[575, 0.3], [586, 0.3], [596, 0.2], [604, 0]]); o.look = [0, T(f, [[575, 0.6], [598, 0.6], [606, 0]])]; o.mouth = f < 588 ? "wobble" : f < c ? "o" : "grin"; o.mk = f < 588 ? 1 : f < c ? 0.6 : 1; o.blush = 0.3 + 1.1 * u; if (f > c + 3) { o.happy = 1; o.lidL = o.lidR = 0; o.tilt = 0.1 * Math.sin((f - c) * 0.24); o.lean = 0.035 * Math.sin((f - c) * 0.24); } if (f >= 612) o.crown = Math.max(0, crownAt(f).y * 5); return o;
};
/** the dancers: one step for all */
const crowdAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), m = stepMove(f), i = CROWD.indexOf(w); o.lean = m.lean; o.hop = m.hop; o.sq = m.sq; o.tkL = m.tuck; o.aL = [0, 0.04 * m.tuck]; o.aR = [0.02 * m.tuck, 0.05 * m.tuck]; o.shL = 0.03 * m.tuck; o.look = [0.75 * (1 - m.tuck) + 0.8 * m.tuck, -0.55 * (1 - m.tuck) + 0.1]; o.turn = 0.24; o.mouth = (["flat", "grin", "purse", "grin", "smile", "smile"] as MouthK[])[i]; o.mk = 1; o.brow = [0, 6, -5, 8, 5, 7][i]; o.eyeK = 0.25; o.blush = 0.8; return o;
};
/** ordinary blinks (hook = hook clock) */
const BL: Partial<Record<Who, number[]>> = { bean: [29, 47, 155, 325, 661, 706, 751, 762], gran: [481, 506], biz: [493, 517], sport: [480, 505], mini: [528, 541, 597] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : crowdAct(who, f); if (!o.on) return o;
  const g = clockOf(f), hk = hookSide(f), E = SHOTS[0].b;
  for (const h of HOPS) if (h.w === who && (hk ? h.f < E : h.f >= E)) { const [a, b] = hk ? [C0, E] : cutAt(h.f + h.n); if (g < a || g >= b) continue; const q = hopA(g, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { if (hk !== p < E) continue; const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.15, 0.056], TELL_SCR: [number, number, number] = [0.3, 0.85, 0.036];
export const BUB_WIN: [number, number] = [750, 813], TELL_WIN: [number, number] = [783, 813];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff - 13, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 3, BEAT.labelsOff, 4), bob: f > 790 && f < 813 ? Math.abs(Math.sin(((f - 790) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };
/** the big labels of the middle [text, from, settled, hold until, x, y (centre, share of the frame), cap height share, fill] */
export const LABELS: { s: string; f0: number; key: number; hold: number; x: number; y: number; cap: number; fill: string; edge: string; rot: number }[] = [
  { s: "OFF", f0: BEAT.off - 1, key: BEAT.off + 3, hold: 352, x: 0.62, y: 0.19, cap: 0.075, fill: "#ffffff", edge: "#e8203a", rot: -4 },
];

// ---------------- palette ----------------
export const BU_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  red: "#f0283c", redDk: "#a8123c", yel: "#ffc61e", yelDk: "#ee8a1c", green: "#2fe07a",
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
};const X = (x: number, z = 0): V3 => [x, 0, z];
/** THE HOOK camera (the hook clock): enormous, from below, the red light over his shoulder */
const HOOK_K: CK[] = [FR(C0, X(-0.3), 1.36, 0.5, 40, 0, { cy: 0.9 }), FR(59, X(-0.3), 1.33, 0.5, 40, 0, { cy: 0.9, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  2: [FR(59, X(-0.02), 1.64, 0.29, 40, 0, { cy: 1.0 }), FR(101, X(-0.02), 1.58, 0.285, 40, 0, { cy: 1.0, ease: "push" })],
  3: [FR(101, X(-0.12), 1.62, 0.3, 44, -9, { cy: 0.6 }), FR(121, X(-0.12), 1.58, 0.3, 44, -9, { cy: 0.6, ease: "push" })],
  4: [FR(121, X(-0.02), 1.88, 0.365, 44, 0, { cy: 0.85 }), FR(149, X(-0.02), 1.8, 0.36, 44, 0, { cy: 0.85, ease: "push" })],
  6: [{ f: 250, pos: at(MAP, -0.6, 7.5, 9.5), look: at(MAP, 0.3, 0.5, 0.2), fov: 36 }, { f: 281, pos: at(MAP, -4, 23.5, 14), look: at(MAP, 0, 0, -4), fov: 36 }, { f: 318, pos: at(MAP, -3.4, 21, 12.4), look: at(MAP, 0, 0, -3.4), fov: 36, ease: "push" }],
  7: [FR(318, at(MAP, OWN.x - 0.34, 0, OWN.z), 1.74, 0.32, 40, 0, { cy: 1.9 }), FR(352, at(MAP, OWN.x - 0.34, 0, OWN.z), 1.66, 0.32, 40, 0, { cy: 1.9, ease: "push" })],
  8: [FR(352, at(YEARS, -0.02, 0, 0), 1.66, 0.3, 40, 0, { cy: 1.2 }), FR(383, at(YEARS, -0.02, 0, 0), 1.6, 0.3, 40, 0, { cy: 1.2, ease: "push" })],
  9: [FR(383, HALL, 2.42, 0.43, 40, 0, { cy: 1.5, hy: 1.4 }), FR(433, HALL, 2.24, 0.43, 40, 0, { cy: 1.5, hy: 1.4, ease: "push" })],
  12: [FR(520, BRAIN, 1.62, 0.29, 40, 0, { cy: 1.45, hy: 1.38 }), FR(575, BRAIN, 1.5, 0.3, 40, 0, { cy: 1.45, hy: 1.38, ease: "push" })],
  13: [FR(575, BRAIN, 1.52, 0.29, 40, 0, { cy: 1.2, hy: 1.38 }), FR(597, BRAIN, 1.6, 0.27, 40, 0, { cy: 0.35, hy: 1.38 }), FR(643, BRAIN, 1.54, 0.27, 40, 0, { cy: 0.35, hy: 1.38, ease: "push" })],   // (+ deskY: the lens rides up with him)
  14: [FR(643, X(-0.02), 1.62, 0.29, 40, 0, { cy: 1.0 }), FR(702, X(0.0), 1.56, 0.295, 40, 0, { cy: 1.0, ease: "push" })],
  15: [FR(702, X(-0.15), 1.24, 0.37, 40, 0, { cy: 0.95 }), FR(744, X(-0.17), 1.19, 0.37, 40, 0, { cy: 0.95, ease: "push" })],
  16: [FR(744, X(0.01), 1.6, 0.5, 16, 0, { cy: 0.9 }), FR(798, X(0.01), 1.57, 0.5, 16, 0, { cy: 0.9, ease: "push" }), FR(822, X(0.01), 1.6, 0.425, 16, 0, { cy: 0.72, ease: "in" }), FR(841, X(0.01), 1.58, 0.425, 16, 0, { cy: 0.72, ease: "push" })],
};
/** THE JOURNEY (shot 5): round the cabinet on his side, down, and into the open back [frame, bearing (deg), distance, lens height, look x, y, z, fov] */
export const TRIP: number[][] = [[149, 0, 3.98, 1.0, -0.03, 0.68, 0, 40], [184, 0, 3.88, 1.0, -0.03, 0.74, 0, 40], [196, -62, 3.8, 1.2, 0.02, 0.8, -0.04, 40], [207, -140, 3.75, 1.2, 0.16, 0.7, -0.1, 40], [218, -190, 3.72, 1.05, 0.16, 0.52, -0.15, 40], [250, -193, 3.6, 1.05, 0.16, 0.53, -0.15, 40]];
/** Catmull-Rom through the keys: one flowing arc */
const flow = (f: number, K: number[][]): number[] => { if (f <= K[0][0]) return K[0].slice(1); let i = 0; while (i < K.length - 2 && f >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1]; if (f >= B[0]) return B.slice(1); const P = K[i - 1], N = K[i + 2], n = B[0] - A[0], u = (f - A[0]) / n, u2 = u * u, u3 = u2 * u; return A.slice(1).map((a, j) => { const b = B[j + 1], m0 = P && i > 1 ? ((b - P[j + 1]) / (B[0] - P[0])) * n : 0, m1 = N && i < K.length - 3 ? ((N[j + 1] - a) / (N[0] - A[0])) * n : 0; return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * b + (u3 - u2) * m1; }); };
const tripCam = (f: number): Cam => { const [b, d, y, lx, ly, lz, fov] = flow(f, TRIP), a = (b * Math.PI) / 180; return { pos: [lx + Math.sin(a) * d, y, lz + Math.cos(a) * d], look: [lx, ly, lz], fov, roll: 0 }; };
/** THE ROW from behind: close to one hamster, then back along the whole row; and from the front: the dance */
const backCam = (f: number): Cam => { const n = rowP(5), c = at(ROW, n[0], 0, n[2]), u = smooth((f - 445) / 15), v = clamp01((f - 433) / 44); const P0: V3 = at(c, 0.42, 0.95, -3.3 + 0.1 * v), L0: V3 = at(c, 0.09, 0.45, 0), P1: V3 = at(c, 0.4, 1.5, -5.25 + 0.25 * v), L1: V3 = at(c, -0.68, 0.74, 1.0); return { pos: mix(P0, P1, u), look: mix(L0, L1, u), fov: 40, roll: 0 }; };
const ROW_K: CK[] = [FR(477, at(ROW, RP[0] + 0.34, 0, RP[1] + 0.2), 1.7, 0.41, 40, -32, { cy: 2.7 }), FR(520, at(ROW, RP[0] + 0.34, 0, RP[1] + 0.2), 1.63, 0.41, 40, -32, { cy: 2.7, ease: "push" })];
const rowCam = (f: number): Cam => camKey(ROW_K, f);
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
export const camPlain = (id: number, f: number): Cam => (hookSide(f) ? camKey(HOOK_K, clockOf(f)) : id === 5 ? tripCam(f) : id === 10 ? backCam(f) : id === 11 ? rowCam(f) : id === 13 ? ((c: Cam): Cam => ({ ...c, pos: at(c.pos, 0, deskY(f), 0), look: at(c.look, 0, deskY(f), 0) }))(camKey(CAMS[13], f)) : camKey(CAMS[id], f));
export const camAt = (id: number, f0: number): Cam => {
  let c = camPlain(id, f0); const hk = hookSide(f0), f = clockOf(f0), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(hk ? 1 : id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.2, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = SHOTS[id - 1]; if (s.place === "city") { if (id === 5 && f > 190) return { cInf: 0.0003, focus: [0.3, 0.6, -0.3] }; if (id === 16 && f > 815) return { cInf: 0.0001, focus: [0.8, 1.2, K2] }; return { cInf: 0.0004, focus: [0, HEAD_Y, 0] }; }
  if (id === 6) return { cInf: 0, focus: at(MAP, 0, 0, -5) }; if (id === 7) return { cInf: 0.00025, focus: at(MAP, 0, 1.2, OWN.z) }; if (s.place === "row") return { cInf: 0.00015, focus: at(ROW, 0, 1, 0) }; return { cInf: 0.0003, focus: at(originOf(s.place), 0, 1.2, 0) };
};
