// "Mint" (WHY MINT MAKES WATER FREEZING). Menthol switches the mouth's cold sensors on: the brain screams ICE, but nothing got cold. Bean Stories short, timed to words.ts.
// TOTAL 846 frames (28.2 s); the mix is exactly MIX_SAMPLES = 1353600 samples at 48 kHz.
//
// THE PICTURE IDEA: one sip on a roasting hot island terrace and the WHOLE island turns into ice in one wave (freezeAt) ... and it is all in his head. A small fat PENGUIN in sunglasses melts in the heat: the freeze is the best
//   second of its life, then its winter disappears.   LAST LAUGH: it slides over to the bowl of mints, looks at BEAN, looks at us, eats ONE ... and gets its own private snowstorm.
// ONE TABLE: SHOTS / CUTS / viewsAt, freezeAt, mintAt, glassAt, cubeAt, boxAt, displayAt, wordAt, beetlesAt, pasteAt, stormAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/mint/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): I (0) = the island terrace, R (200) = the night dormitory of the cold sensors, B (400) = the brain, M (600) = the mint field, T (800) = the bathroom. People stand at z = 0 BEHIND a long low wall / desk.
// SAFETY + gates: projects/mint-short/MINT_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 846;
export const MIX_SAMPLES = 1353600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["WHY MINT", "MAKES WATER", "*FREEZING*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.122, HOOK_BOTTOM = 0.285, HOOK_SIZE = 112, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [15, 49];
export const CAP_OFF: [number, number] = [0, 80];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, TOTAL + 1, 0.79]];
/** THE LOOP grid: 846 frames = 64 beats = 16 bars of 4/4 at 136.17 BPM; beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (21150, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  mintHop: 7, mintIn: 20, glassHop: 43, glassUp: 51, glassTip: 54, glassOff: 63, glassLand: 71, still: 74, freeze: WF.freezing, cube: 87,
  tepid: 110, thaw: 125, thawed: 138, crack1: 147, crack2: 152, crack3: 156, burst: 159, noSnow: 157, trickHop: 171, trick: WF.tricked, wink: 200,
  weird: WF.now, sink: 220, lamps: 229, room: WF.your, tiny: WF.tiny, snore: 299, mintWalk: 322, mintStop: 340, slide: WF.switches, on: WF.on, winter: 382,
  brain: WF.so, alarm: WF.screams, ice: WF.ice, but: WF.but2, sun: 455, tip: 474, tipped: 481,
  field: WF.and3, drop: WF.it, army: 556, puff: 589, bugs: WF.bugs, turn: 600, faint: 606,
  bath: WF.so2, brush: 656, bug: WF.bug, spray: WF.spray, peek: 688, flee: 704, down: 703, lens: 712,
  end: WF.has2, bubble: WF.happened, tell: WF.tell, slideP: 772, labelsOff: 782, laugh: 786, atBowl: 791, seeBean: 794, seeLens: 800, eat0: 805, eat: 811, storm: 813, bliss: 819, loopCut: 834, endF: TOTAL,
} as const;

export type Look = "hot" | "ice" | "dusk" | "night" | "winter" | "brain" | "alarm" | "field" | "bath";
export type Place = "isle" | "room" | "brain" | "field" | "bath";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 110, look: "hot", place: "isle", light: "golden" },       // THE HOOK: heat, the mint, one sip ... the whole island freezes
  { id: 2, a: 110, b: 215, look: "ice", place: "isle", light: "golden" },     // the lukewarm glass -> the ice drops off -> TRICKED
  { id: 3, a: 215, b: 252, look: "hot", place: "isle", light: "golden" },     // THE WEIRD PART: the sun sinks into the sea haze, the lanterns light up
  { id: 4, a: 252, b: 388, look: "night", place: "room", light: "golden" },   // THE COLD SENSORS asleep -> ON
  { id: 5, a: 388, b: 446, look: "brain", place: "brain", light: "golden" },  // THE BRAIN: ICE
  { id: 6, a: 446, b: 495, look: "brain", place: "brain", light: "golden" },  // nothing got cold
  { id: 7, a: 495, b: 619, look: "field", place: "field", light: "golden" },  // THE MINT FIELD
  { id: 8, a: 619, b: 721, look: "bath", place: "bath", light: "golden" },    // THE BATHROOM
  { id: 9, a: 721, b: TOTAL, look: "hot", place: "isle", light: "golden" },   // HAPPENED TO YOU? -> the last laugh -> THE LOOP (hook run-up from 834)
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[1, "hot", "ice", 83, 96], [2, "ice", "hot", BEAT.thaw, BEAT.thawed], [3, "hot", "dusk", BEAT.sink + 2, 246], [4, "night", "winter", 366, 378], [5, "brain", "alarm", BEAT.alarm - 1, BEAT.alarm + 3]];
/** every hard change of picture */
export const CUTS = [74, 110, 144, 168, 215, 252, 299, 322, 365, 388, 446, 495, 528, 556, 589, 619, 656, 685, 721, 786, 834];
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s && f >= 0 ? s.id : 1, clip: "full" }]; };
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
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
/** the hook runs on loop-wrapped frames (-12 .. 109) */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
/** the hard cuts around f */
export const cutAt = (f: number, _id?: number): [number, number] => { let a = 0, b: number = TOTAL; for (const c of CUTS) { if (c <= f) a = c; else { b = c; break; } } return [a, b]; };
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
/** a ballistic hop from A (frame f0) to B (f1), h = the extra height */
export const jump = (f: number, f0: number, f1: number, A: V3, B: V3, h: number): V3 => { const u = clamp01((f - f0) / (f1 - f0)), q = mix(A, B, u); q[1] += 4 * h * u * (1 - u); return q; };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const ISLE: V3 = [0, 0, 0], ROOM: V3 = [200, 0, 0], BRAIN: V3 = [400, 0, 0], FIELD: V3 = [600, 0, 0], BATH: V3 = [800, 0, 0];
/** the low tiled wall of the terrace, the desk, the wash table: x from, x to, z back, z front, top */
export const WALL = { x0: -4.4, x1: 3.4, z0: 0.36, z1: 0.9, top: 0.72 };
export const DESK = { x0: -1.7, x1: 1.7, z0: 0.34, z1: 1.04, top: 0.72 };
export const SINK = { x0: -1.8, x1: 1.8, z0: 0.34, z1: 1.02, top: 0.72 };
/** THE PENGUIN'S BLOCK: a broad white plaster block on the terrace; A = its far end (the hook), B = its near end; the bowl of mints */
export const BLOCK = { x0: 0.42, x1: 1.78, z0: -2.1, z1: -0.24, top: 0.8 };
export const PENG_A: V3 = [0.86, 0.8, -1.62], PENG_B: V3 = [0.7, 0.8, -0.56], PENG_C: V3 = [0.8, 0.8, -0.56], BOWL: V3 = [1.19, 0.8, -0.56];
/** where the glass and THE MINT stand on the wall in the hook; BEAN's mouth */
export const GLASS0: V3 = [0.33, 0.725, 0.72], GLASS1: V3 = [0.37, 0.725, 0.46], MINT0: V3 = [-0.27, 0.725, 0.7], MOUTH: V3 = [0.0, 1.165, 0.24];
/** the sensors' shelves: 4 columns x 3 rows; the walkway in front; the square display */
export const BOX_S = 0.4, COLS = [-0.675, -0.225, 0.225, 0.675], ROWS = [0.66, 1.18, 1.7], BOX_Z = -0.16, WALK = { y: 0.16, z: 0.36 };
export const BOXES: { x: number; y: number; c: number; r: number }[] = ROWS.flatMap((y, r) => COLS.map((x, c) => ({ x, y, c, r })));
export const DISP: V3 = [200, 2.56, -0.34], DISP_B: V3 = [400, 2.62, -1.2];
/** where the ICE word lands: on the long console behind MINI */
export const ICE_Y = 1.985, ICE_Z = -0.92;
/** THE HERO LEAF of the field (its middle, world): oil drops glow on it, it puffs */
export const HLEAF: V3 = [598.45, 0.92, -0.35];
/** the bathroom: the window (centre, half width, half height), the toothpaste box on the table */
export const WINB: { p: V3; w: number; h: number } = { p: [800.62, 1.66, -1.4], w: 0.33, h: 0.36 };
export const PASTE: V3 = [799.66, 0.725, 0.62];

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini";
export type Who = Folk | "penguin";
export const FOLKS: Folk[] = ["bean", "mini"], ALL: Who[] = [...FOLKS, "penguin"];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, penguin: 1 };
export const inShot = (id: number): Who[] => { const p = SHOTS[id - 1].place; return p === "isle" ? ["bean", "penguin"] : p === "bath" ? ["bean"] : p === "brain" ? ["mini"] : []; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f0: number): V3 | undefined => {
  const f = hookSide(f0) ? clockOf(f0) : f0, isle = f < 252 || f >= 721;
  if (w === "bean") return isle ? (f >= 110 && f < 144 ? undefined : ISLE) : f >= 619 && f < 721 ? BATH : undefined;
  if (w === "penguin") { if (!isle || (f >= 74 && f < 82) || (f >= 110 && f < 144)) return undefined; if (f < 110) return PENG_A; if (f < 721) return PENG_B; const u = smooth((f - BEAT.slideP) / (BEAT.laugh - BEAT.slideP)), v = smooth((f - BEAT.laugh) / 5); return f < BEAT.slideP ? PENG_B : [PENG_B[0] + (PENG_C[0] - PENG_B[0]) * (0.55 * u + 0.45 * v), PENG_B[1], PENG_B[2]]; }
  return f >= 388 && f < 495 ? BRAIN : undefined;
};
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "penguin", f: 89, h: 0.12, n: 9, an: 2, sq: 0.16 }, { w: "penguin", f: 100, h: 0.14, n: 9, an: 2, sq: 0.16 },
  { w: "penguin", f: 145, h: 0.09, n: 8, an: 2, sq: 0.14 }, { w: "bean", f: BEAT.burst, h: 0.05, n: 7, an: 2, sq: 0.13 },
  { w: "bean", f: BEAT.trick, h: 0.035, n: 7, an: 3, sq: 0.1 },
  { w: "mini", f: BEAT.alarm, h: 0.08, n: 9, an: 2, sq: 0.14 }, { w: "mini", f: BEAT.ice + 3, h: 0.05, n: 8, an: 1, sq: 0.13 },
  { w: "bean", f: 640, h: 0.02, n: 8, an: 4, sq: 0.06 },
  { w: "bean", f: 735, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "penguin", f: 741, h: 0.03, n: 7, an: 3, sq: 0.1 },
  { w: "penguin", f: 818, h: 0.06, n: 8, an: 3, sq: 0.13 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.mintIn, kick: 0.35, id: "gulp", in: [1] }, { f: BEAT.glassLand, kick: 0.35, id: "clonk", in: [1] }, { f: BEAT.freeze, kick: 1.6, id: "FREEZE", in: [1] }, { f: BEAT.cube, kick: 0.7, id: "cube", in: [1] },
  { f: BEAT.crack1, kick: 0.3, id: "crack", in: [2] }, { f: BEAT.crack2, kick: 0.35, id: "crack", in: [2] }, { f: BEAT.crack3, kick: 0.4, id: "crack", in: [2] }, { f: BEAT.burst, kick: 0.8, id: "icefall", in: [2] }, { f: BEAT.trick, kick: 1.0, id: "TRICKED", in: [2] },
  { f: BEAT.mintStop, kick: 0.2, id: "stop", in: [4] }, { f: BEAT.on, kick: 1.2, id: "ON", in: [4] }, { f: BEAT.winter, kick: 0.7, id: "allon", in: [4] },
  { f: BEAT.alarm, kick: 0.8, id: "alarm", in: [5] }, { f: BEAT.ice, kick: 1.6, id: "ICE", in: [5] }, { f: BEAT.tipped, kick: 0.5, id: "tip", in: [6] },
  { f: BEAT.puff, kick: 0.4, id: "puff", in: [7] }, { f: BEAT.bugs, kick: 1.1, id: "BUGS", in: [7] }, { f: BEAT.faint + 6, kick: 0.4, id: "faint", in: [7] },
  { f: BEAT.bug + 2, kick: 0.6, id: "BUG", in: [8] }, { f: BEAT.spray, kick: 1.5, id: "SPRAY", in: [8] },
  { f: BEAT.bubble, kick: 0.3, id: "happened", in: [9] }, { f: BEAT.eat, kick: 0.3, id: "eat", in: [9] }, { f: BEAT.storm, kick: 0.7, id: "storm", in: [9] },
];

// ================================================================ THE ICE ================================================================
/** THE FREEZE of a place: the wave front (centre x, z; radius r, m) and how much of it is left (k: 1 frozen .. 0 thawed away in patches) */
export const freezeAt = (id: number, f0: number): { x: number; z: number; r: number; k: number } => {
  const none = { x: 0, z: 0, r: -1, k: 0 }; if (hookSide(f0)) { const f = clockOf(f0); return f < BEAT.freeze ? none : { x: 0, z: 0.1, r: 0.45 * Math.exp((f - BEAT.freeze) * 0.42), k: 1 }; }
  if (id === 2) return f0 >= BEAT.thawed ? none : { x: 0, z: 0, r: 1e4, k: 1 - smooth((f0 - BEAT.thaw) / (BEAT.thawed - BEAT.thaw)) };
  if (id === 4) return f0 < BEAT.on ? { ...none, x: 200 } : { x: 200.3, z: 0.3, r: 0.25 * Math.exp((f0 - BEAT.on) * 0.2), k: 1 };
  if (id === 9 && f0 >= BEAT.storm) return { x: PENG_C[0], z: PENG_C[2], r: 0.52 * smooth((f0 - BEAT.storm) / 8), k: 1 };
  return none;
};
/** BEAN's own ice: 0 none .. 1 (snow on the hat, blue nose) */
export const frostAt = (f0: number) => (hookSide(f0) ? smooth((clockOf(f0) - BEAT.freeze - 1) / 3) : f0 < 144 ? 1 : f0 < 168 ? 1 - smooth((f0 - BEAT.burst) / 3) : 0);
/** the penguin's snow 0..1 */
export const psnowAt = (f0: number) => (hookSide(f0) ? smooth((clockOf(f0) - 88) / 5) : f0 < 168 ? 1 - smooth((f0 - BEAT.noSnow) / 4) : f0 >= BEAT.storm ? smooth((f0 - BEAT.storm - 2) / 10) : 0);
/** THE CUBE round BEAN: s = scale (0 none), cr = cracks 0..3, fall = frames since it fell apart (< 0 = whole) */
export const cubeAt = (f0: number): { s: number; cr: number; fall: number } => {
  if (hookSide(f0)) { const f = clockOf(f0); return { s: f < BEAT.freeze + 1 ? 0 : whip(f, BEAT.freeze + 1, 5, 0, 0.1), cr: 0, fall: -1 }; }
  if (f0 >= 144 && f0 < 168) return { s: 1, cr: (f0 >= BEAT.crack1 ? 1 : 0) + (f0 >= BEAT.crack2 ? 1 : 0) + (f0 >= BEAT.crack3 ? 1 : 0), fall: f0 - BEAT.burst }; return { s: 0, cr: 0, fall: -1 };
};
/** the heat 0..1 (glow, sweat, wobble) */
export const heatAt = (id: number, f0: number) => { if (SHOTS[id - 1].place !== "isle") return 0; if (hookSide(f0)) return 1 - smooth((clockOf(f0) - BEAT.freeze) / 3); if (id === 2) return smooth((f0 - BEAT.thaw) / 13); if (id === 3) return 1 - smooth((f0 - BEAT.sink) / 22); return 1; };

// ================================================================ THE GLASS ================================================================
/** a low square tumbler: p = its base centre (world), s = its height (m), rot (rad, + = clockwise), lev = the water 0..1, lid 0 open .. 1 shut, look; face 0..1 */
export type Glass = { on: boolean; p: V3; s: number; rot: number; sq: number; lev: number; lid: number; look: [number, number]; mouth: "flat" | "o" | "smile"; sweat: number };
const LEV0 = 0.8, LEV1 = 0.52;
export const glassAt = (f0: number): Glass => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, G: Glass = { on: true, p: [...GLASS0] as V3, s: 0.19, rot: 0, sq: 0.012 * cycSin(f0, 1, 0.2), lev: LEV0, lid: 0.45, look: [-0.3, -0.2], mouth: "flat", sweat: 0 };
  if (hk) {
    const H = BEAT.glassHop, U: V3 = [0.1, 1.035, 0.33]; if (f < H) { G.sq += -0.2 * win(f, H - 7, H + 1, 5, 1); G.lid = f > H - 9 ? 0.1 : 0.45; return G; }
    G.mouth = "o"; G.lid = 0; const up = smooth((f - H) / (BEAT.glassUp - H)), off = smooth((f - BEAT.glassOff) / (BEAT.glassLand - BEAT.glassOff)), k = up * (1 - off), h = 0.05 * Math.sin(Math.PI * up) + 0.05 * Math.sin(Math.PI * off);
    const S0 = f < BEAT.glassOff ? GLASS0 : GLASS1; G.p = [S0[0] + (U[0] - S0[0]) * smooth(k), S0[1] + (U[1] - S0[1]) * k + h, S0[2] + (U[2] - S0[2]) * k]; G.rot = -1.02 * smooth((f - BEAT.glassUp + 5) / 7) * (1 - smooth((f - BEAT.glassOff + 1) / 5)); G.lev = LEV0 + (LEV1 - LEV0) * smooth((f - BEAT.glassTip) / 9);
    G.sq = f < BEAT.glassLand ? 0.1 * win(f, H, H + 6, 1, 4) + 0.08 * win(f, BEAT.glassOff + 1, BEAT.glassLand, 2, 2) : ring(f, BEAT.glassLand, -0.22, 2.6, 0.95); if (f >= BEAT.glassLand) { G.mouth = "smile"; G.lid = 0.2; } return G;
  }
  G.lev = LEV1; if (f < 144) { G.p = [0, 0.725, 0.55]; G.s = 0.3; G.mouth = "flat"; G.sweat = 1; G.lid = k1(f, [[110, 0.5], [118, 0.5], [121, 0.35], [140, 0.5]]); G.look = [k1(f, [[110, -0.9], [117, -0.9], [121, 0.9], [127, 0.9], [131, 0]]), 0.05]; G.rot = 0.09 * Math.sin((f - 131) * 0.72) * win(f, 130, 143, 2, 5); G.sq += -0.035 * smooth((f - 134) / 8); return G; }
  if (f < 252 || f >= 721) {  if (f < 252) G.p = [0.56, 0.725, 0.5]; else G.on = false; G.look = [-0.9, f > 178 && f < 215 ? 0.1 : -0.2]; return G; }
  return { ...G, on: false };
};

// ================================================================ THE MINT ================================================================
/** the smug square sweet: p = its base centre (world), s = its height (m), gl 0 glasses on .. 1 slid down (his eyes show), wink 0..1, grin 0..1, turn -1..1 */
export type MintS = { on: boolean; p: V3; s: number; rot: number; sq: number; gl: number; wink: number; grin: number; turn: number };
export const SLIDE_X = (f: number) => k1(f, [[322, -1.12], [BEAT.mintStop, -0.55], [BEAT.slide - 1, -0.55], [363, 0.54]]);
export const mintAt = (f0: number): MintS => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, off: MintS = { on: false, p: [0, -30, 0], s: 0.2, rot: 0, sq: 0, gl: 0, wink: 0, grin: 1, turn: 0 }, o: MintS = { ...off, on: true };
  if (hk) {                         // he bounces on the wall ... hop, a curl round the cheek ... and he is gone in a soft green puff before the shut mouth
    if (f >= BEAT.mintIn) return off; const H = BEAT.mintHop, b = Math.abs(Math.sin(((f + 12) / 9.5) * Math.PI)); o.p = [MINT0[0], MINT0[1] + (f < H - 2.5 ? 0.05 * b : 0), MINT0[2]]; o.rot = f < H ? 0.12 * Math.sin((f + 12) * 0.33) : 0; o.turn = 0.5; o.sq = f < H - 3 ? 0.09 * (b - 0.4) : -0.2 * win(f, H - 4, H + 1, 3, 1);
    if (f >= H) { const u = (f - H) / (BEAT.mintIn - H), A = o.p, C: V3 = [-0.52, 1.2, 0.42], v = 1 - u; o.p = [0, 1, 2].map((i) => v * v * [MINT0[0], MINT0[1], MINT0[2]][i] + 2 * u * v * C[i] + u * u * [MOUTH[0] - 0.02, MOUTH[1] - 0.05, MOUTH[2]][i]) as V3; void A; o.s = 0.2 * (1 - 0.72 * smooth((u - 0.5) / 0.5)); o.rot = -0.2 * Math.sin(u * Math.PI) + 5.4 * smooth((u - 0.1) / 0.9) * 0; o.sq = 0.12 * (1 - u); } return o;
  }
  if (f >= BEAT.trickHop - 3 && f < 215) {   // TRICKED: he hops in along the wall, leans over to us, the glasses slide down, one wink
    const a = BEAT.trickHop - 3, L = BEAT.trick, A: V3 = [-1.25, 0.725, 0.66], M: V3 = [-0.66, 0.725, 0.66], B: V3 = [-0.27, 0.725, 0.68]; o.s = 0.4; o.p = f < a + 5 ? jump(f, a - 1, a + 5, A, M, 0.1) : f < L ? jump(f, a + 5, L, M, B, 0.16) : B; const le = whip(f, L - 1, 8, 0.05, 0.3);
    o.rot = (f < L ? 0.12 * Math.sin((f - a) * 0.6) : 0) + 0.2 * le; o.sq = f < L ? 0.08 : ring(f, L, -0.2, 3, 0.9) + 0.012 * cycSin(f, 1); o.gl = whip(f, 190, 6, 0, 0.15); o.wink = win(f, BEAT.wink, BEAT.wink + 9, 2, 3); o.turn = f < L ? 0.7 : k1(f, [[L, 0.4], [L + 4, 0]]); o.grin = 1; return o;
  }
  if (f >= 322 && f < 388) {        // he strolls in along the walkway, stops, looks at us ... and slides along the row
    const x = f < 365 ? SLIDE_X(f) : 0.54, go = win(f, 321, BEAT.mintStop, 1, 3), sl = win(f, BEAT.slide, 364, 3, 4), st = Math.abs(Math.sin((f - 322) * 0.5)); o.s = 0.42; o.p = [200 + x, WALK.y + 0.045 * st * go, WALK.z]; o.rot = 0.1 * Math.sin((f - 322) * 0.5) * go - 0.24 * sl + ring(f, 364, 0.14, 4, 0.8) + (f >= 365 ? 0.08 : 0); o.sq = 0.06 * (st - 0.5) * go - 0.14 * win(f, BEAT.slide - 6, BEAT.slide + 1, 4, 2) + 0.05 * sl + ring(f, BEAT.mintStop, -0.1, 3, 0.9) + (f >= 366 ? 0.05 * Math.abs(Math.sin((f - 366) * 0.42)) - 0.02 : 0); o.turn = f < BEAT.mintStop - 1 ? 0.7 : f < BEAT.slide - 2 ? k1(f, [[BEAT.mintStop - 1, 0.7], [BEAT.mintStop + 2, 0]]) : f < 363 ? 0.75 : 0; o.gl = win(f, BEAT.mintStop, BEAT.slide, 3, 3) * 0.8; o.grin = 1; return o;
  }
  if (f >= BEAT.eat0 - 5 && f < BEAT.eat) { // one mint of the bowl (a plain one, no face): hop ... gone before the shut beak
    const u = clamp01((f - BEAT.eat0) / (BEAT.eat - BEAT.eat0)), pg = PENG_C, B: V3 = [pg[0] + 0.02, pg[1] + 0.27, pg[2] + 0.22]; o.p = jump(f, BEAT.eat0, BEAT.eat, [BOWL[0] - 0.05, BOWL[1] + 0.2, BOWL[2] + 0.1], B, 0.14); o.s = 0.13 * (1 - 0.6 * smooth((u - 0.6) / 0.4)); o.rot = -1.2 * u; o.sq = f < BEAT.eat0 ? -0.2 * win(f, BEAT.eat0 - 5, BEAT.eat0 + 1, 3, 1) : 0.1; o.grin = -1; return o;
  }
  return off;
};

// ================================================================ THE COLD SENSORS ================================================================
/** the frame in which box i switches ON: the bottom row as THE MINT slides past, then a domino wave over the shelves */
export const ON_F = BOXES.map((b) => { if (b.r === 0) { for (let f: number = BEAT.slide; f < 365; f++) if (SLIDE_X(f) >= b.x - 0.02) return f; return 363; } return b.r === 1 ? 367 + (3 - b.c) * 2 : 375 + b.c * 2; });
export type BoxS = { on: number; hop: number; sq: number; rot: number; lid: number; look: [number, number]; mouth: "sleep" | "o" | "grin"; br: number };
export const boxAt = (i: number, f: number): BoxS => {
  const F = ON_F[i], h = (q: number) => hash2(i + 3, q), g = f - F, on = smooth((g + 1) / 2), br = Math.sin(f * 0.17 + 6.28 * h(1)); let hop = 0, sq = 0.028 * br * (1 - on) + ring(f, F, 0.17, 3, 0.85), rot = (0.06 * (h(2) - 0.5) + 0.02 * Math.sin(f * 0.085 + 6 * h(3))) * (1 - on) + ring(f, F, 0.09 * (i % 2 ? 1 : -1), 4, 0.8);
  if (g >= 0 && g < 9) hop = 0.075 * Math.sin((g / 9) * Math.PI); if (f >= BEAT.winter && f < 388) { const d = f - BEAT.winter; hop += 0.045 * Math.abs(Math.sin(d * 0.52)); sq -= 0.06 * Math.exp(-d / 2); }
  let lid = 1 - on; if (i === 1) lid = Math.min(lid, 1 - 0.5 * win(f, 312, 321, 2, 2)); if (i === 1 && f < 322) { sq = 0.05 * Math.sin((f - 299) * 0.3); rot = 0.05 * Math.sin((f - 299) * 0.3 + 0.8); }
  return { on, hop, sq, rot, lid, look: g < 5 ? [0, 0] : [clamp01(0.5 + 0.5 * Math.sin(f * 0.3 + i)) * 1.2 - 0.6, 0], mouth: g < 0 ? "sleep" : g < 9 ? "o" : "grin", br };
};
/** the square display: 0 sun .. 1 snowflake (a flip), face: 0 none; the brain's display always shows a cheerful sun */
export const displayAt = (id: number, f: number): { snow: number; flip: number; joy: number } => (id === 4 ? { snow: f >= 373 ? 1 : 0, flip: win(f, 369, 377, 4, 4), joy: f >= 377 ? 1 : 0.2 } : { snow: 0, flip: id === 6 ? win(f, 449, 457, 4, 4) : 0, joy: id === 6 && f >= BEAT.sun ? 1 : 0 });

// ================================================================ THE WORD ================================================================
/** ICE as a giant ice-block word: p = its middle (world), s = scale (1 = 1.2 m wide), r = rotation, sq; tip = the C keels over 0..1 */
export type WordS = { on: boolean; p: V3; s: number; r: V3; sq: number; glow: number; tip: number };
export const wordAt = (f: number): WordS => {
  if (f < BEAT.ice - 6 || f >= 495) return { on: false, p: [0, -20, 0], s: 1, r: [0, 0, 0], sq: 0, glow: 0, tip: 0 };
  const L = BEAT.ice, u = clamp01((f - (L - 6)) / 6), y = 3.5 + (ICE_Y - 3.5) * u * u, sh = f >= L && f < 446 ? 0.012 * Math.sin(f * 1.9) * Math.exp(-(f - L) / 9) : 0;
  return { on: true, p: [400, f < 446 ? y : ICE_Y, ICE_Z], s: 1.0, r: [0.03, 0.02 * Math.sin(f * 0.1), (f < L ? 0.12 * (1 - u) : ring(f, L, 0.05, 4, 0.8)) + sh], sq: f < L ? 0.12 : ring(f, L, -0.3, 3, 0.9), glow: f < 446 ? 1 : 0.35, tip: whip(f, BEAT.tip, 8, 0.12, 0.12) };
};
/** the brain's big square alarm lamp 0..1.2 */
export const alarmAt = (f: number) => (f < BEAT.alarm || f >= BEAT.but + 2 ? 0 : 0.8 + 0.4 * Math.cos((f - BEAT.alarm) * 0.55));

// ================================================================ THE MINT FIELD ================================================================
export type Beetle = { i: number; kind: 0 | 1; p: V3; s: number; back: boolean; hop: number; sq: number; rot: number; step: number; eye: number; look: [number, number]; mouth: "grin" | "o" | "wobble" | "flat"; dizzy: number; helmet: number };
/** the army on the path [x, z, size, ladybird?] */
const ARMY: [number, number, number, 0 | 1][] = [[-0.52, 0.5, 0.46, 1], [0.04, 0.72, 0.5, 0], [0.58, 0.46, 0.46, 1], [-0.86, -0.2, 0.46, 0], [-0.27, -0.12, 0.46, 1], [0.32, -0.16, 0.46, 0], [0.9, -0.24, 0.46, 1], [-0.62, -0.85, 0.45, 1], [0.02, -0.8, 0.45, 0], [0.64, -0.88, 0.45, 1], [-0.98, -1.5, 0.45, 0], [-0.32, -1.5, 0.45, 1], [0.34, -1.52, 0.45, 0], [1.0, -1.5, 0.45, 1]];
export const FAINT = 0;
export const beetlesAt = (f: number): Beetle[] => {
  if (f >= 685 && f < 721) {       // the army at the bathroom window
    const up = smooth((f - BEAT.peek) / 5), g = f - BEAT.flee; return [[-0.2, 0, 0.27, 1], [0.05, 0.035, 0.29, 0], [0.24, -0.012, 0.25, 1]].map(([x, y, s, k], i) => { const d = Math.max(0, g - i * 1.2), r = smooth(d / 7); return { i, kind: k as 0 | 1, p: [WINB.p[0] + x + 0.02 * r, WINB.p[1] - WINB.h - 0.3 + 0.34 * up + y + (d > 0 ? 0.07 * Math.sin(Math.min(1, d / 5) * Math.PI) : 0) - 0.5 * r * r, WINB.p[2] - 0.16 + 0.02 * i] as V3, s, back: d > 1.5, hop: 0, sq: ring(f, BEAT.spray + 1 + i, 0.18, 3, 0.9), rot: 0.1 * Math.sin(f * 0.9 + i) * win(f, BEAT.spray, BEAT.flee + 12, 2, 2), step: f * 0.8, eye: smooth((f - BEAT.spray) / 2), look: [-0.7, 0.3], mouth: f < BEAT.spray ? "grin" : "wobble", dizzy: 0, helmet: ring(f, BEAT.spray + 1 + i, 0.4, 4, 0.8) }; });
  }
  if (f < 495 || f >= 619) return [];
  return ARMY.map(([x, z, s, k], i) => {
    const h = (q: number) => hash2(i, q), B = BEAT.bugs, st = f * 0.62 + (i % 2) * Math.PI; const o: Beetle = { i, kind: k, p: [600 + x, 0, z], s, back: false, hop: 0, sq: 0, rot: 0, step: st, eye: 0, look: [0, -0.1], mouth: "grin", dizzy: 0, helmet: 0 };
    if (f < 528) { o.p = [600 + x * 0.9 + 0.1, 0, -7.6 + z + 0.075 * (f - 495)]; o.hop = 0.05 * Math.abs(Math.sin(st)); o.rot = 0.09 * Math.sin(st); return o; }
    const go = Math.min(f, 591), z1 = z - 0.03 * (591 - go), stop = smooth((f - 589) / 3); o.p = [600 + x, 0, z1]; o.hop = 0.055 * Math.abs(Math.sin(st)) * (1 - stop); o.rot = 0.09 * Math.sin(st) * (1 - stop); o.sq = 0.06 * (Math.abs(Math.sin(st)) - 0.5) * (1 - stop);
    if (f >= 589) { o.look = [k1(f, [[589, 0], [591, -0.9], [B + 2, -0.9], [B + 5, 0]]), -0.3]; o.eye = smooth((f - 591) / 3); if (f >= 591) o.mouth = "o"; }
    const J = B + 0.35 * (i % 5); if (f >= J) { const d = f - J; o.hop = 0.14 * Math.sin(clamp01(d / 7) * Math.PI); o.sq = ring(f, J, 0.18, 3, 0.8); o.helmet = 0.5 * Math.sin(clamp01(d / 8) * Math.PI); o.mouth = "wobble"; }
    if (i === FAINT) { const F = BEAT.faint; if (f >= F - 4) { const u = whip(f, F, 7, 0.12, 0.1); o.dizzy = 1; o.rot = 0.12 * Math.sin((f - F) * 0.8) * (1 - smooth((f - F) / 3)) - 1.5 * u; o.p = [600 + x - 0.05 * u, 0, z1]; o.sq = ring(f, F + 7, -0.16, 3, 0.9); } return o; }
    const T = BEAT.turn + 0.8 * (i % 4); if (f >= T) { const d = f - T, run = f * 1.5 + i; o.back = d >= 1; o.sq = d < 2 ? -0.1 : 0.08 * Math.sin(run); o.hop = 0.09 * Math.abs(Math.sin(run)); o.rot = 0.13 * Math.sin(run); o.step = run; const v = 0.012 * d * d + 0.03 * d; o.p = [600 + x * (1 + 0.035 * d) + 0.1 * (h(4) - 0.5) * d * 0.3, 0, z1 - v * (1.1 - 0.25 * h(5)) - 0.02 * d * (z > 0 ? 1.5 : 1)]; o.helmet = 0.25 + 0.2 * Math.abs(Math.sin(run)); }
    return o;
  });
};
/** the leaf that puffs: its swell (- squash .. + stretch), and how far it glows green */
export const leafPuff = (f: number) => ({ sq: -0.09 * win(f, 582, BEAT.puff + 1, 5, 1) + ring(f, BEAT.puff, 0.12, 4, 0.7), glow: win(f, 580, 619, 8, 14) });
/** the oil drops' own light 0..1 */
export const dropGlow = (f: number) => (f < 528 || f >= 556 ? 0.4 : 0.4 + 0.6 * smooth((f - 543) / 6));

// ================================================================ THE BATHROOM ================================================================
/** the square toothpaste box: rot / sq; turn 0 = the leaf is a plain picture .. 1 = it has turned to him, sunglasses on; look */
export const pasteAt = (f: number): { rot: number; sq: number; turn: number; gl: number } => { const B = BEAT.bug, t = whip(f, B - 1, 6, 0.1, 0.12); return { rot: ring(f, B + 4, 0.1, 5, 0.7) + 0.05 * smooth((f - 696) / 4), sq: -0.1 * win(f, B - 4, B + 1, 3, 1) + ring(f, B + 3, 0.12, 3, 0.9), turn: f < B - 1 ? 0 : t, gl: f < B + 2 ? 0 : clamp01((f - B - 1) / 4) }; };
/** the green foam moustache 0..1 + its own wobble (rad) */
export const foamAt = (f: number) => ({ k: f >= 619 && f < 721 ? 1 : 0, w: 0.05 * Math.sin(f * 0.42) * (f < 685 ? 1 : 0.2) + ring(f, BEAT.spray, 0.14, 4, 1.1) + ring(f, 717, 0.09, 3, 1.2) });

// ================================================================ THE LAST LAUGH ================================================================
/** the penguin's private snowstorm 0..1 (only round itself) */
export const stormAt = (f: number) => (f < BEAT.storm || f >= BEAT.loopCut ? 0 : smooth((f - BEAT.storm) / 7));

// ---------------- the light + the weather ----------------
/** 0 = blazing afternoon .. 1 = the sun has gone down into the sea haze */
export const duskAt = (id: number, f: number): number => (hookSide(f) || id !== 3 ? 0 : smooth((f - BEAT.sink) / 26));
/** the sun's height (deg) */
export const sunEl = (id: number, f: number) => 6.2 - 6.6 * (id === 3 && !hookSide(f) ? smooth((f - BEAT.sink + 3) / 27) : 0);
/** the terrace lanterns light up one by one */
export const lampAt = (i: number, f: number) => (hookSide(f) || f < 215 || f >= 252 ? 0 : whip(f, BEAT.lamps + 2.6 * i, 5, 0, 0.25));
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "bean" | "mini" | "penguin";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (px); eyeK 0..1 (the eyes GROW), pupil (1 = normal); sweat 0..1; frost 0..1; foam 0..1, foamW; gl = the penguin's glasses (0 on .. 1 up); flap 0..1 = its flippers fly out; slump 0..1 = it melts; snow 0..1 */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; sweat: number; frost: number; foam: number; foamW: number; gl: number; flap: number; slump: number; snow: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "bean", blow: 0, sweat: 0, frost: 0, foam: 0, foamW: 0, gl: 0, flap: 0, slump: 0, snow: 0, ...o });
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
const beanAct = (f0: number): Pose => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p); o.frost = frostAt(f0);
  if (hk && f < 74) {               // roasting: he sways, he glows ... a mint? ... mmh ... water! ... one sip
    const a = 1 - smooth((f - 21) / 5), h = 1 - 0.7 * smooth((f - 18) / 8), w = Math.sin((f + 12) * 0.22), M = BEAT.mintIn, y = win(f, M, 34, 2, 5), G = BEAT.glassHop, d = win(f, G + 5, 67, 4, 4); o.sweat = 1; o.blush = 1.25;
    o.lean = 0.05 * w * h; o.bend = 0.035 * Math.sin((f + 12) * 0.22 - 0.8) * h; o.tilt = 0.075 * Math.sin((f + 12) * 0.22 - 1.1) * h - 0.09 * d + 0.05 * y; o.sq = (-0.03 + 0.018 * Math.sin((f + 12) * 0.44)) * h + ring(f, M, -0.07, 3, 0.9) + 0.03 * y - 0.02 * d;
    o.lidL = o.lidR = 0.42 * a * (1 - smooth((f + 2) / 4)) ; o.look = [T(f, [[-12, 0], [-3, 0], [1, -0.85], [9, -0.85], [15, -0.75], [19, -0.1], [30, 0.1], [35, 0.85], [44, 0.8], [51, 0.45], [62, 0.3], [70, 0]]), T(f, [[-12, 0.05], [-3, 0.05], [1, 0.75], [9, 0.35], [14, 0.1], [19, 0.6], [24, 0], [35, 0.7], [44, 0.6], [51, 0.8], [62, 0.8], [70, 0]])]; o.turn = T(f, [[-12, 0], [-2, 0], [3, -0.24], [14, -0.22], [20, 0], [31, 0], [37, 0.24], [47, 0.2], [54, 0.06], [70, 0]]); o.pitch = T(f, [[-12, 0], [2, 0.2], [12, 0.05], [30, 0], [37, 0.2], [48, 0.05], [54, -0.3], [62, -0.3], [68, 0]]);
    o.brow = T(f, [[-12, 1], [0, 3], [5, 9], [18, 10], [24, 6], [36, 10], [50, 8], [73, 6]]); o.worry = 7 * a; o.eyeK = 0.2 + 0.25 * win(f, 1, 19, 3, 3) + 0.2 * win(f, 33, 50, 3, 4); o.mouth = f < M - 3 ? "wobble" : f < M + 4 ? "purse" : f < G + 4 ? "grin" : "purse"; o.mk = 0.75; o.happy = Math.max(win(f, M + 2, 33, 2, 2), win(f, BEAT.glassTip + 1, 66, 2, 2)); o.shrug = 0.02 * y + 0.015 * d; return o;
  }
  if (hk) {                         // "it's": nothing moves. Huge eyes. FREEZING!: he is an ice block
    const S = BEAT.freeze, k = smooth((f - 75) / 3), z = smooth((f - S) / 2); o.eyeK = 0.25 + 0.75 * k + 0.15 * z; o.pupil = 1 - 0.32 * k; o.brow = 4 + 12 * k; o.look = [f < 95 ? 0 : T(f, [[95, 0], [98, 0.9], [105, 0.9], [108, 0]]), 0]; o.mouth = f < S ? "purse" : "wobble"; o.mk = f < S ? 0.4 : 1; o.sq = -0.025 * k + 0.05 * z; o.shrug = 0.05 * z; o.neck = -0.014 * z; o.blush = 1.1 - 0.7 * z; o.sweat = 1 - z; o.lean = 0.006 * Math.sin(f * 2.1) * z * (1 - smooth((f - 90) / 6)); return o;
  }
  if (f < 168) {                    // in the cube; crack ... crack ... it drops off: warm? he is quite warm
    const B = BEAT.burst, z = 1 - smooth((f - B) / 2); o.eyeK = 0.95 * z + 0.45 * (1 - z); o.pupil = 0.72 + 0.28 * (1 - z); o.brow = 14 - 5 * (1 - z); o.look = [T(f, [[144, 0], [147, -0.85], [151, -0.85], [153, 0.85], [157, 0.8], [B, 0], [162, -0.7], [167, 0.6]]), T(f, [[144, 0], [147, 0.3], [B, 0.1], [162, 0.6]])]; o.mouth = f < B ? "wobble" : "o"; o.mk = f < B ? 0.9 : 0.45; o.shrug = 0.05 * z; o.neck = -0.014 * z; o.blush = 0.5 + 0.4 * (1 - z); o.turn = (1 - z) * T(f, [[B, 0], [162, -0.25], [167, 0.2]]); return o;
  }
  if (f < 215) {                    // he looks at the mint ... at us ... his face falls
    const L = BEAT.trick, k = smooth((f - 192) / 5); o.turn = T(f, [[168, -0.05], [172, -0.38], [189, -0.34], [195, 0.02], [215, 0.03]]); o.look = [T(f, [[168, 0], [171, -0.95], [188, -0.85], [192, 0], [203, 0], [206, -0.8], [211, -0.8], [214, 0]]), T(f, [[168, 0.1], [171, 0.55], [188, 0.65], [192, 0.04], [203, 0.04], [206, 0.5], [214, 0.04]])]; o.eyeK = 0.55 * (1 - k); o.brow = T(f, [[168, 6], [L, 13], [190, 9], [196, -1], [215, -2]]); o.lidL = o.lidR = 0.42 * k; o.mouth = f < L ? "purse" : f < 191 ? "o" : "flat"; o.mk = 0.6; o.lean = T(f, [[168, 0], [L + 2, 0.035], [192, 0.02], [200, 0]]); o.bend = 0.7 * o.lean; o.tilt = T(f, [[168, 0], [L, 0.05], [197, 0.06], [204, 0.04]]); o.sq = -0.03 * k; o.shrug = 0.03 * win(f, L, 194, 2, 6) - 0.012 * k; o.sweat = 0.6; o.blush = 0.9 + 0.35 * k; return o;
  }
  if (f < 252) {                    // the light goes: he turns to the sun ... and slowly to us, brows up
    const u = smooth((f - 219) / 6); o.turn = T(f, [[215, 0.05], [219, 0.05], [226, 0.42], [238, 0.4], [245, 0.06], [252, 0.04]]); o.look = [T(f, [[215, 0], [219, 0.7], [237, 0.75], [241, 0], [252, 0]]), T(f, [[215, 0], [220, -0.35], [237, 0.05], [252, 0.02]])]; o.eyeK = 0.2 + 0.4 * u; o.brow = T(f, [[215, 3], [225, 10], [238, 8], [245, 13], [252, 12]]); o.bL = 5 * smooth((f - 241) / 4); o.mouth = f < 221 ? "flat" : f < 240 ? "o" : "half"; o.mk = 0.5; o.lean = T(f, [[215, 0], [226, 0.04], [238, 0.035], [246, -0.02], [252, -0.02]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[215, 0], [226, 0.06], [246, -0.06], [252, -0.05]]); o.sq = ring(f, 222, 0.025, 4, 0.8); o.shrug = 0.025 * win(f, 239, 260, 4, 8); return o;
  }
  if (f < 721) {                    // THE BATHROOM: the calm of the morning, a very green moustache
    o.foam = 1; o.foamW = foamAt(f).w; if (f < 685) { const w = Math.sin((f - 619) * 0.2); o.happy = f < 656 ? win(f, 612, 655, 2, 3) : win(f, 671, 684, 2, 2); o.mouth = "smile"; o.mk = 0.5; o.lean = 0.045 * w; o.bend = 0.03 * Math.sin((f - 619) * 0.2 - 0.7); o.tilt = 0.09 * Math.sin((f - 619) * 0.2 - 0.9); o.sq = 0.018 * Math.sin((f - 619) * 0.4); o.brow = 6; o.blush = 1; o.shrug = 0.012 * w; o.look = f < 656 ? [0, 0] : [T(f, [[656, 0], [661, 0], [664, -0.2], [671, 0]]), 0.03]; o.pitch = -0.15; return o; }
    const S = BEAT.spray, z = smooth((f - S) / 2), dn = win(f, BEAT.down, BEAT.lens + 1, 5, 3); o.mouth = f < S ? "smile" : "flat"; o.mk = f < S ? 0.5 : 0.8; o.look = [T(f, [[685, 0], [688, -0.9], [S + 1, -0.9], [S + 4, 0], [721, 0]]), T(f, [[685, 0], [688, 0.65], [S + 1, 0.65], [S + 4, 0], [BEAT.down, 0], [BEAT.down + 4, 0.98], [BEAT.lens - 1, 0.98], [BEAT.lens + 2, 0]])]; o.turn = T(f, [[685, 0], [690, -0.26], [S, -0.26], [S + 4, 0]]); o.pitch = 0.55 * dn; o.eyeK = 0.25 * smooth((f - 688) / 4) + 0.85 * z; o.pupil = 1 - 0.34 * z * (1 - 0.5 * dn); o.brow = T(f, [[685, 6], [690, 10], [S, 9], [S + 2, 19], [BEAT.down + 3, 12], [BEAT.lens + 2, 18]]); o.worry = 8 * z; o.sq = T(f, [[685, 0], [S - 2, -0.02], [S + 2, 0.07], [S + 6, 0.02], [721, 0.0]]); o.shrug = 0.055 * z; o.neck = -0.01 * z; o.lean = T(f, [[685, 0], [690, -0.025], [S, -0.02], [S + 3, 0.03], [721, 0.01]]); o.bend = 0.6 * o.lean; o.tilt = T(f, [[685, 0], [690, -0.05], [S + 3, 0.02], [BEAT.lens + 3, 0.05]]); o.blush = 0.9; return o;
  }
  if (f < BEAT.laugh) {             // happened to you?
    o.sweat = 0.7; o.turn = T(f, [[721, -0.1], [726, 0.02], [752, 0.04], [772, 0.06], [778, 0.3], [786, 0.3]]); o.look = [T(f, [[721, 0], [772, 0], [777, 0.8], [786, 0.85]]), T(f, [[721, 0.02], [772, 0.02], [777, 0.3]])]; o.mouth = "grin"; o.mk = 0.9; o.brow = T(f, [[721, 5], [733, 12], [742, 5], [757, 5], [762, 11], [775, 7]]); o.lean = T(f, [[721, 0.02], [732, -0.05], [745, 0.035], [755, 0.03], [763, -0.045], [775, 0.02], [786, 0.02]]); o.bend = -0.7 * o.lean; o.tilt = 1.4 * o.lean; o.shrug = 0.025 * win(f, 730, 744, 4, 6) + 0.025 * win(f, 758, 771, 3, 7); o.eyeK = 0.2; o.sq = 0.012 * cycSin(f, 1); return o;
  }
  // THE LAST LAUGH: he watches the penguin ... a snowstorm? just there? ... and slowly looks at us
  const S = BEAT.storm, z = smooth((f - S) / 3), us = smooth((f - 825) / 3); o.sweat = 0.8; o.turn = 0.4 * (1 - us); o.look = [0.9 * (1 - us), T(f, [[786, 0.35], [S, 0.35], [S + 3, 0.05], [825, 0.1], [828, 0.02]])]; o.eyeK = 0.15 + 0.6 * z * (1 - 0.6 * us); o.brow = T(f, [[786, 5], [797, 8], [S, 7], [S + 3, 16], [824, 13], [829, 2]]); o.mouth = f < S ? "half" : f < 826 ? "o" : "flat"; o.mk = 0.55; o.lidL = o.lidR = 0.4 * us; o.lean = T(f, [[786, 0.02], [798, 0.035], [S, 0.03], [S + 4, -0.045], [825, -0.03], [832, 0]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[786, 0.04], [800, 0.07], [S + 4, -0.05], [830, 0.07]]); o.shrug = 0.035 * z * (1 - us); o.blush = 1; return o;
};
/** THE PENGUIN: it melts. Nearly nothing moves ... except in winter */
const pengAct = (f0: number): Pose => {
  const f = hookSide(f0) ? clockOf(f0) : f0, p = placeOf("penguin", f0); if (!p) return OFF; const o = P0(p, { costume: "penguin", mouth: "flat", mk: 0.5, blush: 0.6 }), sl = 0.5 + 0.5 * Math.sin((f + 12) * 0.16); o.snow = psnowAt(f0);
  if (f < 74) { o.slump = 0.8 + 0.2 * sl; o.sq = -0.05 - 0.025 * sl; o.tilt = 0.08 + 0.03 * Math.sin((f + 12) * 0.16 - 0.6); o.lean = 0.02 * Math.sin((f + 12) * 0.1); o.turn = T(f, [[-12, -0.3], [2, -0.35], [22, -0.3], [30, 0], [74, 0]]); o.sweat = 1; return o; }
  if (f < 110) { const k = smooth((f - 86) / 3), w = Math.sin((f - 88) * 0.7); o.slump = 1 - k; o.sq = -0.06 * (1 - k); o.flap = k * (0.86 + 0.14 * w); o.happy = k; o.gl = whip(f, 86, 6, 0, 0.25); o.mouth = k > 0.4 ? "grin" : "flat"; o.mk = 1; o.lean = 0.07 * w * k; o.tilt = -0.09 * w * k + 0.08 * (1 - k); o.blush = 0.6 + 0.5 * k; o.turn = 0.1 * w * k; return o; }
  if (f < 168) {                    // still the happiest animal in the world ... and then the snow is gone
    const N = BEAT.noSnow, k = 1 - smooth((f - N) / 4), w = Math.sin((f - 88) * 0.7); o.flap = k * (0.88 + 0.12 * w); o.happy = f < N + 1 ? 1 : 0; o.gl = f < N ? 1 : 1 - whip(f, N + 3, 5, 0, 0.12); o.mouth = f < N ? "grin" : "flat"; o.mk = 1; o.lean = 0.07 * w * k; o.tilt = -0.09 * w * k; o.look = [0, -0.5 * (1 - k)]; o.eyeK = 0.6 * (1 - k); o.slump = 0.5 * smooth((f - N - 5) / 6); return o;
  }
  if (f < 215) { o.slump = 0.55 + 0.35 * smooth((f - 196) / 9); o.sq = -0.02 - 0.05 * smooth((f - 196) / 9) + 0.006 * cycSin(f, 1); o.turn = T(f, [[168, -0.4], [186, -0.4], [193, 0], [215, 0]]); o.tilt = T(f, [[168, 0], [194, 0.02], [206, 0.1]]); o.sweat = 0.8; o.gl = 0; return o; }
  if (f < 252) { const c = smooth((f - 232) / 8); o.slump = 0.8 - 0.5 * c; o.sq = -0.05 + 0.04 * c; o.turn = T(f, [[215, 0], [222, 0.3], [238, 0.3], [245, 0]]); o.gl = 0; o.mouth = f > 240 ? "smile" : "flat"; o.mk = 0.6; o.sweat = 0.5 * (1 - c); o.tilt = 0.05; return o; }
  if (f < BEAT.slideP) { o.slump = 0.8 + 0.12 * sl; o.sq = -0.05 - 0.015 * sl; o.turn = T(f, [[721, 0], [745, 0], [750, 0.4], [764, 0.4], [768, 0]]); o.tilt = T(f, [[721, 0.08], [738, -0.03], [750, 0.05]]); o.sweat = 0.9; return o; }
  if (f < BEAT.laugh) { const w = Math.sin((f - 772) * 0.75); o.slump = 0.6; o.sq = -0.04 + 0.03 * Math.abs(w); o.lean = 0.05 * w + 0.03; o.tilt = -0.06 * w; o.turn = 0.45; o.sweat = 0.7; return o; }
  const S = BEAT.storm, k = smooth((f - S - 2) / 4); if (f < S + 1) {   // it stands there: BEAN ... us ... the mint
    o.slump = 0.55 * (1 - smooth((f - S + 1) / 3)); o.sq = -0.04 + ring(f, BEAT.eat, -0.1, 3, 0.9); o.turn = T(f, [[786, 0.45], [791, 0.35], [BEAT.seeBean, 0.3], [BEAT.seeBean + 2, -0.5], [BEAT.seeLens - 1, -0.5], [BEAT.seeLens + 2, 0], [813, 0]]); o.lean = 0.03 * win(f, 786, 792, 2, 3); o.tilt = T(f, [[786, 0], [BEAT.seeLens + 2, 0.05], [BEAT.eat, 0.02]]); o.mouth = f < BEAT.eat ? "flat" : "purse"; o.sweat = 0.6; o.gl = 0; return o;
  }
  const w = Math.sin((f - S) * 0.36); o.happy = k; o.gl = whip(f, S + 1, 6, 0, 0.25); o.flap = k * (0.55 + 0.18 * w); o.mouth = "grin"; o.mk = 1; o.lean = 0.07 * w * k; o.tilt = -0.1 * w * k; o.pitch = -0.4 * k; o.blush = 1.1; o.sq = 0.03 * k; return o;
};
/** MINI, the watchman of the brain: half asleep ... PANIC ... and then nothing */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "mini" }), A = BEAT.alarm, L = BEAT.ice;
  if (f < A) { const n = T(f, [[388, 0.4], [394, 0.8], [398, 0.9], [402, 0.2], [A, 0]]); o.lidL = o.lidR = 0.25 + 0.6 * n; o.pitch = 0.5 * n; o.tilt = 0.12 * n; o.lean = 0.025 * n; o.sq = -0.03 * n + ring(f, 402, 0.04, 4, 0.8); o.mouth = "flat"; o.mk = 0.4; o.brow = 6 * (1 - n); o.look = [T(f, [[388, 0], [402, 0], [406, 0.6]]), 0.1]; return o; }
  if (f < L - 4) { const w = Math.sin((f - A) * 0.8), z = smooth((f - A) / 2); o.eyeK = 0.8 * z; o.pupil = 0.8; o.brow = 14; o.worry = 9; o.mouth = "o"; o.mk = 0.8; o.look = [0.9 * Math.sin((f - A) * 0.55), -0.4]; o.turn = 0.38 * Math.sin((f - A) * 0.55); o.lean = 0.05 * w * z; o.bend = 0.05 * w * z; o.tilt = -0.09 * w * z; arms(o, 0.035 * z, 0.055 * z); o.shrug = 0.03; return o; }
  if (f < 446) { const g = f - L, z = smooth(g / 2), w = Math.sin(g * 1.05); o.eyeK = 1; o.pupil = 0.62; o.brow = 17; o.worry = 10; o.mouth = "wobble"; o.mk = 0.6 + 0.4 * w; o.look = [0, g < 0 ? -0.95 : T(f, [[L, -0.95], [434, -0.8], [437, 0]])]; o.pitch = T(f, [[L - 4, -0.6], [434, -0.5], [438, 0.05]]); o.lean = 0.045 * w * z; o.bend = 0.06 * Math.sin(g * 1.05 - 0.8) * z; o.tilt = -0.09 * Math.sin(g * 1.05 - 0.5) * z; arms(o, 0.04 * z, 0.06 * z); o.shrug = 0.045 * z; o.sq = -0.05 * win(f, L - 1, L + 5, 1, 4); return o; }
  // the display: SUN. Oh. ... a letter falls over ... (us)
  const s = smooth((f - 453) / 4); o.eyeK = 0.9 - 0.55 * s; o.pupil = 0.75 + 0.2 * s; o.brow = T(f, [[446, 16], [453, 12], [460, 6], [470, 8], [BEAT.tipped, 14], [486, 1]]); o.worry = 9 * (1 - s); o.mouth = f < 455 ? "wobble" : "flat"; o.mk = 0.6; o.turn = T(f, [[446, 0.05], [452, 0.3], [463, 0.28], [469, 0.02], [BEAT.tipped + 1, 0.0], [495, 0]]); o.look = [T(f, [[446, 0], [451, 0.6], [463, 0.55], [467, 0]]), T(f, [[446, 0], [451, -0.95], [463, -0.9], [467, 0.02], [BEAT.tipped, 0.02], [495, 0.02]])]; o.pitch = T(f, [[446, 0], [452, -0.55], [463, -0.5], [469, 0]]); arms(o, 0.04 * (1 - s), 0.055 * (1 - smooth((f - 456) / 10))); o.shrug = 0.045 * (1 - smooth((f - 457) / 9)); o.lidL = o.lidR = 0.4 * smooth((f - 466) / 5) * (1 - win(f, BEAT.tipped - 1, 487, 1, 3)); o.sq = ring(f, BEAT.tipped, -0.04, 3, 0.9) - 0.025 * smooth((f - 470) / 8); o.tilt = T(f, [[446, 0.02], [453, 0.05], [470, 0.04], [495, 0.06]]); o.blush = 0.9; return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [-9, 38, 74, 163, 185, 196, 212, 218, 239, 660, 666, 719, 728, 749, 770, 790, 802, 827], mini: [447, 466, 478, 490], penguin: [] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "penguin" ? pengAct(f) : miniAct(f); if (!o.on) return o;
  { const g = hookSide(f) ? clockOf(f) : f, hk = hookSide(f); for (const h of HOPS) if (h.w === who && (h.f < SHOTS[0].b) === hk) { const [a, b] = hk ? [h.f < 74 ? -13 : 74, 110] : cutAt(h.f + h.n), q = g >= a && g < b ? hopA(g, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += q.sq; }
    if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); } }
  const ice = who === "bean" ? o.frost : 0; o.sq += 0.007 * cycSin(f, 1, ALL.indexOf(who) * 0.29) * (1 - ice); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.232, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [724, 786], TELL_WIN: [number, number] = [755, 786];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 4, BEAT.labelsOff, 4), bob: f > 764 && f < 786 ? Math.abs(Math.sin(((f - 764) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const MY_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", mint: "#f4fff6", mintDk: "#a8e4c8", green: "#17b26a", greenDk: "#0b7a55", greenHi: "#6ff0a8", foam: "#2fdb8c", foamDk: "#12a66c", foamHi: "#98ffc8",
  straw: "#f7d27a", strawDk: "#cf9440", strawHi: "#fff0b8", band: "#2f56e0", coral: "#ff6d42", coralDk: "#c93a3c", cobalt: "#2450e0", cobaltDk: "#15318f",
  peng: "#2a3f8c", pengDk: "#16225c", pengHi: "#5f7ad8", cream: "#fff3da", beak: "#ffa72e", ice: "#bfeeff", iceDk: "#5cb4ee", iceHi: "#f4fdff",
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
const X = (x: number): V3 => [x, 0, 0], RX = (x: number, y = 0): V3 => at(ROOM, x, y, 0), BX = (x: number): V3 => at(BRAIN, x, 0, 0), FX = (x: number, y: number, z: number): V3 => at(FIELD, x, y, z), TX = (x: number): V3 => at(BATH, x, 0, 0);
/** THE HOOK camera (wrapped clock -12 .. 109; cut at 74) */
const HOOK_A: CK[] = [FR(-12, X(0.05), 1.15, 0.5, 40, -3, { cy: 1.46 }), FR(74, X(0.05), 1.1, 0.505, 40, -1, { cy: 1.46, ease: "push" })];
const HOOK_B: CK[] = [FR(74, X(0.08), 1.02, 0.375, 40, 10, { cy: 1.44 }), FR(82, X(0.08), 0.99, 0.375, 40, 9, { cy: 1.44, ease: "push" }), FR(88, X(0.17), 1.17, 0.41, 44, -2, { cy: 1.5, ease: "hit" }), FR(110, X(0.17), 1.15, 0.41, 44, -1, { cy: 1.5, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  2: [FR(110, X(0.0), 0.72, 0.5, 40, 6, { hy: 0.9, cy: 1.02 }), FR(144, X(0.0), 0.68, 0.5, 40, 3, { hy: 0.9, cy: 1.0, ease: "push" }),
    FR(144, X(0.24), 1.6, 0.5, 40, -3, { cy: 1.5 }), FR(168, X(0.24), 1.57, 0.5, 40, -2, { cy: 1.5, ease: "push" }),
    FR(168, X(0.13), 1.62, 0.495, 40, 2, { cy: 1.42 }), FR(215, X(0.12), 1.56, 0.495, 40, 0, { cy: 1.4, ease: "push" })],
  3: [FR(215, X(0.3), 1.6, 0.5, 42, -11, { cy: 1.44 }), FR(252, X(0.28), 1.55, 0.5, 42, -9, { cy: 1.42, ease: "push" })],
  4: [FR(252, RX(0), 1.86, 0.4, 42, -3, { hy: 1.62 }), FR(299, RX(-0.225), 1.28, 0.42, 40, 0, { hy: 1.4, ease: "in" }),
    FR(299, RX(-0.225), 0.7, 0.46, 38, 0, { hy: 0.87 }), FR(322, RX(-0.225), 0.66, 0.46, 38, 0, { hy: 0.87, ease: "push" }),
    FR(322, RX(-0.225), 1.32, 0.53, 40, 0, { hy: 0.62, cy: 0.95 }), FR(346, RX(-0.225), 1.3, 0.53, 40, 0, { hy: 0.62, cy: 0.95, ease: "push" }), FR(365, RX(0.225), 1.28, 0.53, 40, 0, { hy: 0.62, cy: 0.95, ease: "in" }),
    FR(365, RX(0), 1.86, 0.4, 42, 0, { hy: 1.62 }), FR(388, RX(0), 1.8, 0.4, 42, 0, { hy: 1.62, ease: "push" })],
  5: [FR(388, BX(0), 1.64, 0.51, 42, -4, { cy: 1.56 }), FR(446, BX(0), 1.57, 0.51, 42, 0, { cy: 1.56, ease: "push" })],
  6: [FR(446, BX(0), 1.62, 0.52, 42, 3, { cy: 1.55 }), FR(495, BX(0), 1.55, 0.52, 42, 0, { cy: 1.55, ease: "push" })],
  7: [{ f: 495, pos: [599.4, 1.05, 3.9], look: [600.1, 1.0, -4], fov: 44 }, { f: 528, pos: [599.85, 0.85, 2.7], look: [600.15, 0.95, -4], fov: 44, ease: "push" },
    { f: 528, pos: [598.87, 1.5, 2.3], look: [598.45, 0.95, -0.4], fov: 38 }, { f: 556, pos: [598.72, 1.42, 1.95], look: [598.42, 0.93, -0.4], fov: 38, ease: "push" },
    FR(556, FX(0.02, 0, 0.4), 1.7, 0.64, 42, 0, { hy: 0.28, cy: 0.66 }), FR(589, FX(0.02, 0, 0.4), 1.64, 0.64, 42, 0, { hy: 0.28, cy: 0.64, ease: "push" }),
    FR(589, FX(-0.05, 0, 0.4), 1.8, 0.65, 42, 5, { hy: 0.28, cy: 0.82 }), FR(619, FX(-0.07, 0, 0.4), 1.74, 0.65, 42, 4, { hy: 0.28, cy: 0.8, ease: "push" })],
  8: [FR(619, TX(0), 1.6, 0.485, 40, 5, { cy: 1.5 }), FR(656, TX(0), 1.55, 0.485, 40, 2, { cy: 1.48, ease: "push" }), FR(656, TX(-0.05), 1.26, 0.41, 38, -3, { cy: 1.48 }), FR(685, TX(-0.05), 1.22, 0.41, 38, -1, { cy: 1.47, ease: "push" }),
    FR(685, TX(-0.04), 1.2, 0.41, 40, 0, { cy: 1.48 }), FR(721, TX(-0.04), 1.16, 0.41, 40, 0, { cy: 1.47, ease: "push" })],
  9: [FR(721, X(0.3), 1.62, 0.53, 40, -3, { cy: 1.48 }), FR(733, X(0.3), 1.6, 0.53, 40, -3.5, { cy: 1.47 }), FR(786, X(0.3), 1.57, 0.53, 40, -5, { cy: 1.47, ease: "push" }), FR(786, X(0.42), 1.62, 0.44, 40, -4, { cy: 1.52 }), FR(834, X(0.44), 1.56, 0.44, 40, -3, { cy: 1.5, ease: "push" })],
};
const mix3 = mix;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, Z.ease === "dive" ? smooth(u * 1.5) : g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** a shot's keys inside the picture between two hard cuts (so that a key pair never blends across a cut) */
const segKeys = (id: number, f: number): CK[] => { const [a, b] = cutAt(f, id), K = CAMS[id], q = K.filter((k) => k.f >= a && k.f <= b); const i0 = q.findIndex((k, i) => k.f === a && !(q[i + 1] && q[i + 1].f === a)); let j = q.length; if (q.length > 1 && q[j - 1].f === b && q[j - 2].f === b) j--; const r = q.slice(Math.max(0, i0), j); return r.length > 1 ? r : K; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => { if (hookSide(f)) { const g = clockOf(f); return camKey(g < 74 ? HOOK_A : HOOK_B, g); } return camKey(segKeys(id, f), f); };
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)), [a, b] = cutAt(f, id); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10 && e.f >= a && e.f < b) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  if (hookSide(f)) { const c = clockOf(f); return { cInf: c >= 82 ? 0.0004 : 0.0011, focus: [0, HEAD_Y, 0], grade: 1 - 0.75 * smooth((c - BEAT.freeze) / 6) }; } if (f < 144 && id === 2) return { cInf: 0.0024, focus: [0, 0.9, 0.55] }; if (id === 3) return { cInf: 0.0006, focus: [0, HEAD_Y, 0] };
  if (id === 4) return f < 322 ? { cInf: 0.001, focus: [200, 1.4, BOX_Z] } : { cInf: 0.0006, focus: [200, 0.7, 0.1] }; if (id === 7) return f < 528 ? { cInf: 0.0008, focus: [600, 1, -3] } : f < 556 ? { cInf: 0.0016, focus: [598.45, 0.9, 0] } : { cInf: 0.0012, focus: [600, 0.3, 0.3] };
  if (f >= 786) return { cInf: 0.0006, focus: [0.4, 1.2, -0.4] }; const pl = SHOTS[id - 1].place, p = pl === "bath" ? BATH : pl === "brain" ? BRAIN : ISLE; return { cInf: 0.001, focus: at(p, 0, HEAD_Y, 0) };
};
