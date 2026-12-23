// "Eleven" (WHY YOU ALWAYS SEE 11:11). The frequency illusion: your brain throws every ordinary time away and keeps the one that looks special. Bean Stories short, timed to words.ts.
// TOTAL 840 frames (28 s); the mix is exactly MIX_SAMPLES = 1344000 samples at 48 kHz.
//
// THE PICTURE IDEA: BEAN is a castaway on the loneliest little island in the world, and even THERE 11:11 follows him: a boxy clock surfs ashore, the beach, a whale, the clouds, the stars. In his brain MINI, a very serious curator, throws every
//   ordinary time through a hatch and puts 11:11 on velvet.   RUNNING JOKE: a square deadpan crab that sits on its own little clock.   LAST LAUGH: the giant rescue ship is called 11:12. No, thank you.
// ONE TABLE: SHOTS / CUTS / viewsAt, boxAt, waveAt, boxesAt, crabAt, whaleAt, cloudsAt, starsAt, sunAt, boardAt, beltAt, fallAt, tileAt, caseAt, litAt, shipAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/eleven/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): I (0) = the island, C (200) = the ordinary day (four little stages, 6 m apart), M (400) = the museum in his brain.
// THE HOOK CLOCK: the hook runs from c = -22 (frame 818: the ship sails off, the crab stares) through frame 0 to c = 51. One continuous picture over the loop.
// SAFETY + gates: projects/eleven-short/ELEVEN_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 840;
export const MIX_SAMPLES = 1344000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["WHY YOU", "ALWAYS SEE", "*11:11*"];
export const HOOK_OUT = 64, HOOK_TOP = 0.122, HOOK_BOTTOM = 0.285, HOOK_SIZE = 104, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [28];
export const CAP_OFF: [number, number] = [0, 51];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, TOTAL + 1, 0.808]];
/** THE LOOP grid: 840 frames = 64 beats = 16 bars of 4/4 at 137.14 BPM; beat k starts at frame k * 13.125 = sample k * 21000 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  ride: 0, land: 18, glow: WF.eleven, seeUs: 36, beach: WF.every, beachShow: 53, whale: WF.single, whaleUp: 67, clouds: WF.day, cloudsSet: 80, boxDrop: 79,
  night: 92, gather: 98, stars: WF.talking, nightClose: 128, crabBlink: 141, weird: WF.now, sunTouch: WF.weird, pink: 172,
  bus: 188, busStop: 199, lift: 214, liftDing: 230, wall: WF.tenforty, oven: WF.threeseventeen, ovenDing: 283,
  belt: 315, throws: WF.throws, away: WF.away, but: WF.but, tileStop: 408, closer: WF.that, special: WF.special,
  case: WF.so, tileDown: 480, keeps: WF.keeps, proud: 497, seek: WF.and2, specs: WF.looking, lit1: 546, lit2: 556, lit3: WF.see2, lit4: 571, everywhere: WF.everywhere, allLit: 590,
  back: WF.so2, magicOff: WF.magic, collection: WF.your3, collector: WF.collector, lastBox: WF.collector,
  has: WF.has, bubble: WF.happened, tell: WF.tell, labelsOff: 773, shadow: 766, ship: 777, horn: 779, crabPlop: 783, shipStop: 792, crabClock12: 792, think: 794, shake: 803, shakeEnd: 814, shipGo: 811, stare: 818, flip: 828, runUp: 829, endF: TOTAL,
} as const;

export type Look = "day" | "dawn" | "eve" | "night" | "gold" | "pink" | "city" | "office" | "kitchen" | "museum" | "spot" | "hall" | "ship" | "shadow";
export type Place = "isle" | "city" | "museum";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 51, "day", "isle"),            // THE HOOK: the clock box surfs ashore: 11:11
  S(2, 51, 62, "dawn", "isle"),          // every: the sea lays it on the beach
  S(3, 62, 74, "day", "isle"),           // single: a whale brings it
  S(4, 74, 92, "day", "isle"),           // DAY!: square clouds, a growing pile
  S(5, 92, 128, "night", "isle"),        // the universe: all stars form 11:11 over the tiny island
  S(6, 128, 153, "night", "isle"),       // to you? BEAN in awe, the crab bored
  S(7, 153, 188, "gold", "isle"),        // NOW THE WEIRD PART: the giant sun touches the sea, the world turns pink
  S(8, 188, 214, "city", "city"),        // you check the time (the bus stop, 8:26)
  S(9, 214, 240, "office", "city"),      // all day long (the lift, 9:05)
  S(10, 240, 279, "office", "city"),     // 10:42!
  S(11, 279, 315, "kitchen", "city"),    // 3:17!
  S(12, 315, 362, "museum", "museum"),   // the belt of times
  S(13, 362, 389, "museum", "museum"),   // AWAY! the waterfall
  S(14, 389, 424, "spot", "museum"),     // but 11:11?
  S(15, 424, 468, "spot", "museum"),     // SPECIAL!
  S(16, 468, 509, "spot", "museum"),     // KEEPS it!
  S(17, 509, 577, "museum", "museum"),   // the glasses: looking for it
  S(18, 577, 607, "hall", "museum"),     // EVERYWHERE!
  S(19, 607, 660, "day", "isle"),        // the clock isn't magic
  S(20, 660, 717, "day", "isle"),        // a COLLECTOR!
  S(21, 717, 777, "day", "isle"),        // HAPPENED TO YOU?
  S(22, 777, 818, "ship", "isle"),       // the rescue ship: 11:12. No, thank you.
  S(23, 818, TOTAL, "day", "isle"),      // it sails off; the crab; the next clock is already on its way
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [
  [2, "dawn", "day", 51, 59], [3, "day", "eve", 68, 74], [4, "day", "eve", 85, 92], [7, "gold", "pink", BEAT.sunTouch, BEAT.pink], [14, "spot", "spot", 389, 390], [21, "day", "shadow", BEAT.shadow, 775],
];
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
/** piecewise LINEAR keys (rides, belts) */
export const l1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); } return K[K.length - 1][1]; };
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** THE HOOK CLOCK: true in the hook and in its run-up at the end of the film */
export const C0 = -22, hookSide = (f: number) => f < SHOTS[0].b || f >= TOTAL + C0;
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

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const ISLE: V3 = [0, 0, 0], CITY: V3 = [200, 0, 0], MUSEUM: V3 = [400, 0, 0], STAGE_D = 6;
/** the sea level, the top of the flat rock in front of him (his shelf), the top of the island behind him */
export const SEA = 0.36, ROCK = 0.66, LEDGE = { x0: -1.78, x1: 1.74, z0: 0.34, z1: 1.02, zb: -2.0 };
/** the museum desk = the belt */
export const DESK = { x0: -2.4, x1: 2.4, z0: 0.34, z1: 1.02, top: 0.74 };
/** THE CLOCK BOX (full size) */
export const BOX = { w: 0.44, h: 0.3, d: 0.24 };
/** the crab's place on the rock (hook / the wider pictures), the wall of boxes (columns x rows; scale) */
export const CRAB_H: V3 = [-0.275, ROCK, 0.55], CRAB_M: V3 = [-0.45, ROCK, 0.46];
export const WALL = { nx: 5, ny: 4, s: 1.5, z: -0.95, y0: 0.62 };

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "p0" | "p1" | "p2" | "p3" | "p4" | "p5" | "p6";
export type Who = Folk | "crab";
export const PASS: Folk[] = ["p0", "p1", "p2", "p3", "p4", "p5", "p6"];
export const FOLKS: Folk[] = ["bean", "mini", ...PASS], ALL: Who[] = [...FOLKS, "crab"];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, p0: 1, p1: 1.04, p2: 0.96, p3: 1.03, p4: 0.95, p5: 1.02, p6: 0.98, crab: 1 };
export const inShot = (id: number): Who[] => { const s = SHOTS[id - 1]; if (s.place === "museum") return ["mini"]; if (s.place === "city") return ["bean"]; if (id === 2) return ["crab"]; if (id === 3) return ["bean", "crab"]; if (id === 22 || id === 23) return [...PASS, "bean", "crab"]; return ["bean", "crab"]; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const hk = hookSide(f), id = hk ? (f < 100 ? 1 : 23) : shotAt(f).id, pl = shotAt(f).place;
  if (w === "bean") return pl === "museum" || id === 2 ? undefined : pl === "city" ? at(CITY, STAGE_D * (id - 8), 0, 0) : id === 5 ? [0, ROCK, 0.1] : [0, 0, 0];
  if (w === "mini") return pl !== "museum" ? undefined : at(MUSEUM, id === 13 ? -0.14 : id === 16 ? -0.34 : 0, 0, 0);
  if (w === "crab") { const o = crabAt(f); return o.on ? o.p : undefined; }
  if (id !== 22 && id !== 23) return undefined; const s = shipAt(f); if (!s.on) return undefined; const i = PASS.indexOf(w), x = SHIP.px[i], c = Math.cos(s.yaw), n = Math.sin(s.yaw); return [s.p[0] + x * c + SHIP.pz * n, s.p[1] + SHIP.deck, s.p[2] - x * n + SHIP.pz * c];
};
export const growOf = (w: Who, _f: number) => (PASS.includes(w as Folk) ? SHIP.grow : 1);
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 3) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n; hook = hook clock) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.land + 1, h: 0.04, n: 7, an: 0, sq: 0.1 },
  { w: "bean", f: 80, h: 0.04, n: 6, an: 1, sq: 0.12 },
  { w: "bean", f: 242, h: 0.035, n: 6, an: 2, sq: 0.1 }, { w: "bean", f: BEAT.ovenDing, h: 0.035, n: 6, an: 2, sq: 0.1 },
  { w: "mini", f: 366, h: 0.05, n: 8, an: 3, sq: 0.1 }, { w: "mini", f: 377, h: 0.04, n: 7, an: 2, sq: 0.08 },
  { w: "mini", f: BEAT.special, h: 0.05, n: 9, an: 4, sq: 0.1 },
  { w: "mini", f: BEAT.proud - 6, h: 0.05, n: 8, an: 3, sq: 0.1 },
  { w: "mini", f: 578, h: 0.06, n: 9, an: 1, sq: 0.1 }, { w: "mini", f: 591, h: 0.045, n: 8, an: 2, sq: 0.09 },
  { w: "bean", f: 692, h: 0.045, n: 8, an: 3, sq: 0.09 }, { w: "bean", f: BEAT.horn + 1, h: 0.04, n: 7, an: 0, sq: 0.09 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound (hook = hook clock) */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.land, kick: 1.3, id: "BOXLAND", in: [1] }, { f: BEAT.glow, kick: 0.4, id: "digits", in: [1] },
  { f: BEAT.beachShow, kick: 0.4, id: "beachdigits", in: [2] }, { f: BEAT.whaleUp, kick: 0.9, id: "WHALE", in: [3] }, { f: BEAT.cloudsSet, kick: 0.8, id: "CLOUDS", in: [4] },
  { f: BEAT.stars, kick: 0.9, id: "STARS", in: [5] }, { f: BEAT.sunTouch, kick: 0.6, id: "SUNTOUCH", in: [7] },
  { f: BEAT.busStop, kick: 0.25, id: "busstop", in: [8] }, { f: BEAT.liftDing, kick: 0.2, id: "liftding", in: [9] }, { f: BEAT.wall, kick: 0.8, id: "TEN42", in: [10] }, { f: BEAT.oven, kick: 0.6, id: "THREE17", in: [11] }, { f: BEAT.ovenDing, kick: 0.3, id: "ovending", in: [11] },
  { f: BEAT.throws, kick: 0.5, id: "throws", in: [12] }, { f: BEAT.away, kick: 1.1, id: "AWAY", in: [13] }, { f: BEAT.tileStop, kick: 0.3, id: "tilestop", in: [14] }, { f: BEAT.special, kick: 0.7, id: "SPECIAL", in: [15] },
  { f: BEAT.tileDown, kick: 0.2, id: "cushion", in: [16] }, { f: BEAT.keeps, kick: 0.9, id: "GLASSCASE", in: [16] }, { f: BEAT.specs, kick: 0.6, id: "GLASSES", in: [17] },
  { f: BEAT.lit1, kick: 0.2, id: "lit", in: [17] }, { f: BEAT.lit2, kick: 0.2, id: "lit", in: [17] }, { f: BEAT.lit3, kick: 0.2, id: "lit", in: [17] }, { f: BEAT.lit4, kick: 0.2, id: "lit", in: [17] }, { f: BEAT.everywhere, kick: 1.1, id: "EVERYWHERE", in: [18] },
  { f: BEAT.magicOff, kick: 0.5, id: "MAGICOFF", in: [19] }, { f: BEAT.collector, kick: 1.0, id: "COLLECTOR", in: [20] }, { f: BEAT.bubble, kick: 0.25, id: "happened", in: [21] },
  { f: BEAT.horn, kick: 0.9, id: "HORN", in: [22] }, { f: BEAT.crabPlop, kick: 0.3, id: "crabplop", in: [22] }, { f: BEAT.shipStop, kick: 0.7, id: "SHIPSTOP", in: [22] },
];

// ================================================================ THE HOOK: the box and its wave (hook clock c) ================================================================
/** THE HERO WAVE that runs along the rock from the right: its crest x, how high it stands over the rock (m), how far it has sunk (m) */
export const waveAt = (f: number): { on: boolean; x: number; h: number; film: number } => { if (!hookSide(f)) return { on: false, x: 9, h: 0, film: 1 }; const c = clockOf(f); return { on: c < 34, x: l1(c, [[-22, 2.7], [-6, 0.5], [0, 0.0], [6, -0.12], [13, -0.36], [20, -0.95], [30, -2.3]]), h: k1(c, [[-22, 0.34], [6, 0.34], [14, 0.27], [24, 0.2]]), film: k1(c, [[-22, 0], [11, 0], [27, 0.62]]) }; };
export type BoxS = { on: boolean; p: V3; rot: number; yaw: number; sq: number; s: number; glow: number };
const LX = 0.16, LZ = 0.55;
/** THE CLOCK BOX of the hook */
export const boxAt = (f: number): BoxS => {
  if (hookSide(f)) {
    const c = clockOf(f), L = BEAT.land, x = l1(c, [[-22, 2.75], [-6, 0.62], [0, 0.235], [8, 0.18], [L, LX]]), up = c < L ? k1(c, [[-22, 0.18], [2, 0.18], [9, 0.2]]) : 0, u = clamp01((c - 9) / (L - 9)), y = c < 9 ? up : 0.2 * (1 - u * u), r = c < L ? 0.2 * Math.sin(c * 0.5 + 0.4) * (1 - 0.5 * u) : 0;
    return { on: true, p: [x, ROCK + Math.max(0, y) + (c >= L ? 0.035 * Math.abs(Math.sin((c - L) * 0.6)) * Math.exp(-(c - L) / 3) : 0), LZ], rot: r + ring(c, L, 0.09, 4, 0.9), yaw: c < L ? 0.16 * Math.sin(c * 0.3) : 0, sq: ring(c, L, -0.22, 3, 0.9), s: 1, glow: 0.75 + 0.6 * win(c, BEAT.glow - 1, BEAT.glow + 14, 2, 10) };
  }
  if (f >= 607 && f < 660) return { on: true, p: [0.2, ROCK, 0.46], rot: ring(f, BEAT.magicOff, 0.05, 4, 0.9), yaw: -0.08, sq: ring(f, BEAT.magicOff, -0.14, 3, 0.9), s: 1, glow: 1 - 0.3 * smooth((f - BEAT.magicOff) / 4) };
  return { on: false, p: [0, -50, 0], rot: 0, yaw: 0, sq: 0, s: 1, glow: 0 };
};
/** the magic that is none: a halo of soft glowing puffs round the box 1 .. 0 */
export const magicAt = (f: number) => (f >= 607 && f < 660 ? 1 - smooth((f - BEAT.magicOff) / 3) : 0);

/** every other clock box: THE PILE of the three days, THE WALL (last box = the one that falls into the gap), the boxes that drift away. col = shell colour index */
export type BoxI = { p: V3; rot: number; yaw: number; s: number; sq: number; col: number };
const PILE: [number, number, number, number, number][] = [[1.24, 0, -0.62, 1.25, 0.1], [-1.24, 0, -0.6, 1.25, -0.1], [0.6, 0, -0.52, 1.25, -0.07], [-0.61, 0, -0.52, 1.25, 0.06], [0.61, 1, -0.52, 1.25, 0.05], [-0.6, 1, -0.52, 1.25, -0.05], [0.59, 2, -0.52, 1.25, -0.06], [1.22, 1, -0.6, 1.25, -0.04]];
export const pileN = (f: number) => (f < 51 || f >= TOTAL + C0 ? 0 : f < 74 ? 5 : f < 188 ? 8 : 0);
export const boxesAt = (f: number): BoxI[] => {
  const o: BoxI[] = []; if (hookSide(f)) return o; const n = pileN(f);
  for (let i = 0; i < n; i++) { const [x, r, z, s, y] = PILE[i], falls = f >= 74 && f < 92 && i >= 5, L = i === 5 ? 76 : i === 6 ? 80 : 84, dy = falls ? dropY(f, L, 2.6, 8, 0.05) : 0; o.push({ p: [x, 0.62 + r * BOX.h * s + dy, z], rot: falls && f < L ? 0.25 * (i % 2 ? 1 : -1) * clamp01((L - f) / 6) : 0, yaw: y, s, sq: falls ? ring(f, L, -0.14, 3, 0.9) : 0, col: i % 5 }); }
  if (f >= 660 && f < 777) for (let j = 0; j < WALL.ny; j++) for (let i = 0; i < WALL.nx; i++) { const last = j === WALL.ny - 1 && i === 3, L = BEAT.lastBox, w = BOX.w * WALL.s + 0.012, h = BOX.h * WALL.s + 0.008, jolt = ring(f, L, 0.012, 3, 1.1) * (j / WALL.ny); o.push({ p: [(i - (WALL.nx - 1) / 2) * w, WALL.y0 + j * h + (last && f < 717 ? dropY(f, L, 1.9, 13, 0.03) : 0) + Math.max(0, jolt), WALL.z], rot: 0, yaw: 0, s: WALL.s, sq: last ? ring(f, L, -0.1, 3, 0.9) : 0, col: (i * 2 + j * 3) % 5 }); }
  if (f >= 777 && f < TOTAL + C0) { const d = f - 777; for (let i = 0; i < 9; i++) { const h = (q: number) => hash2(i + 5, q); o.push({ p: [-1.6 + 0.62 * i - (0.075 + 0.02 * h(1)) * d - 0.0009 * d * d, SEA - 0.16 + 0.09 * Math.sin(d * 0.3 + i * 1.7) - 0.006 * Math.max(0, d - 24), -2.7 - 1.7 * h(2)], rot: 0.24 * Math.sin(d * 0.24 + i * 2), yaw: 0.3 * (h(3) - 0.5), s: 1.5, sq: 0, col: i % 5 }); } }
  return o;
};

// ================================================================ THE CRAB ================================================================
/** the crab sits on its own little clock: p = the clock's foot; time = what that clock shows */
export type Crab = { on: boolean; p: V3; s: number; lid: number; look: [number, number]; sq: number; tilt: number; hop: number; time: string; glow: number; clock: boolean };
export const crabAt = (f0: number): Crab => {
  const id = shotAt(f0).id, hk = hookSide(f0), f = clockOf(f0), o: Crab = { on: false, p: [0, -50, 0], s: 1, lid: 0.45, look: [0, 0.05], sq: 0.012 * cycSin(f0, 1, 0.3), tilt: 0, hop: 0, time: "11:11", glow: 0.6, clock: true };
  if (hk) {
    o.on = true; o.p = CRAB_H; const L = BEAT.land; o.look = [k1(f, [[-3, 0], [2, 0.8], [12, 0.8], [22, 0.8], [26, 0]]), 0.05]; o.hop = f >= L && f < L + 7 ? 0.06 * Math.sin(((f - L) / 7) * Math.PI) : 0; o.sq += ring(f, L + 7, -0.1, 3, 0.9);
    o.lid = 0.45 + 0.55 * Math.max(lidEnv(f, -15, 2, 1, 2), lidEnv(f, 32, 2, 1, 2)); o.time = f < BEAT.flip - TOTAL ? "11:12" : "11:11"; o.sq += ring(f, BEAT.flip - TOTAL, -0.07, 3, 0.9); o.glow = 0.6 + 0.7 * win(f, BEAT.flip - TOTAL - 1, BEAT.flip - TOTAL + 9, 1, 7); return o;
  }
  if (id === 2) { o.on = true; o.p = [0.4, 0, 1.24]; o.look = [-0.7, -0.6]; return o; }
  if (id === 3) { o.on = true; o.p = CRAB_M; o.look = [0, 0.05]; o.lid = 0.5; return o; }
  if (id === 4) { o.on = true; o.p = CRAB_M; o.lid = 0.5 + 0.5 * lidEnv(f, 88, 2, 1, 2); o.hop = 0.025 * Math.abs(Math.sin((f - 76) * 0.8)) * win(f, 75, 90, 1, 5); return o; }
  if (id === 5) { o.on = true; o.p = [-0.72, ROCK, 0.3]; o.s = 1.25; o.look = [0.2, 0]; return o; }
  if (id === 6) { o.on = true; o.p = CRAB_M; o.lid = 0.55 + 0.45 * Math.max(lidEnv(f, BEAT.crabBlink, 3, 3, 3), 0); o.look = [k1(f, [[128, 0.7], [134, 0.7], [138, 0]]), k1(f, [[128, -0.5], [134, -0.5], [138, 0.05]])]; return o; }
  if (id === 7) { o.on = true; o.p = CRAB_M; o.look = [k1(f, [[172, 0], [176, 0.8]]), 0]; o.lid = 0.45 + 0.55 * lidEnv(f, 168, 2, 1, 2); return o; }
  if (id === 19) { o.on = true; o.p = CRAB_H; o.look = [k1(f, [[607, 0], [612, 0.8], [641, 0.8], [645, 0]]), 0.1]; o.lid = 0.5 + 0.5 * lidEnv(f, 652, 2, 1, 2); return o; }
  if (id === 20) { const L = BEAT.lastBox; o.on = true; o.s = 1.28; o.p = [-0.02, WALL.y0 + WALL.ny * (BOX.h * WALL.s + 0.008), WALL.z + 0.02]; o.look = [k1(f, [[672, 0], [677, 0.85], [L + 4, 0.85], [L + 8, 0]]), k1(f, [[676, 0], [680, -0.8], [L - 1, 0.1]])]; o.hop = 0.035 * Math.sin(Math.PI * clamp01((f - L) / 8)); o.sq += ring(f, L + 8, -0.12, 3, 0.9); return o; }
  if (id === 21) { o.on = false; return o; }
  if (id === 22) { const L = BEAT.crabPlop; o.on = true; o.p = CRAB_M; o.hop = dropY(f, L, 1.5, 6, 0.04); o.sq += ring(f, L, -0.16, 3, 0.9); o.look = [k1(f, [[788, 0], [792, 0.5], [800, 0.5], [804, 0]]), k1(f, [[788, 0], [792, -0.8], [800, -0.8], [804, 0.05]])]; o.time = f < BEAT.crabClock12 ? "11:11" : "11:12"; o.lid = 0.45 + 0.55 * lidEnv(f, 809, 2, 1, 2); return o; }
  return o;
};

// ================================================================ THE WORLD SHOWS IT ================================================================
/** the whale: up 0 (under water) .. 1; tilt; lid */
export const whaleAt = (f: number) => (f >= 62 && f < 74 ? { on: true, up: whip(f, 60.5, 7, 0, 0.09), tilt: ring(f, 66, 0.03, 4, 0.7), lid: lidEnv(f, 71, 1, 0, 1) } : { on: false, up: 0, tilt: 0, lid: 0 });
/** square clouds slide together: 0 apart .. 1 = 11:11 */
export const cloudsAt = (f: number) => (f >= 74 && f < 92 ? whip(f, 70, 10, 0, 0.05) : 0);
/** the stars fly together 0 .. 1, their extra shine */
export const starsAt = (f: number) => (f >= 92 && f < 153 ? { k: f >= 128 ? 1 : smooth((f - BEAT.gather) / (BEAT.stars - BEAT.gather)), shine: 1 + 0.9 * win(f, BEAT.stars - 1, BEAT.stars + 14, 2, 11) + 0.08 * Math.sin(f * 0.16) } : { k: 0, shine: 0 });
/** the sun in the sky: [x, y] on the screen 0..1, radius (share of the width); undefined = not in the picture */
export const sunAt = (f: number): { x: number; y: number; r: number } | undefined => {
  if (f >= 62 && f < 74) { const u = (f - 62) / 11; return { x: 0.02 + 0.98 * u, y: 0.36 - 0.17 * Math.sin(Math.PI * u), r: 0.075 }; }
  if (f >= 74 && f < 92) { const u = (f - 74) / 17; return { x: 0.0 + 1.0 * u, y: 0.44 - 0.12 * Math.sin(Math.PI * u), r: 0.075 }; }
  if (f >= 153 && f < 188) return { x: 0.5, y: k1(f, [[153, 0.15], [BEAT.sunTouch, 0.222], [188, 0.29]]), r: 0.88 }; return undefined;
};
/** the sheet of water on the beach (m: how far its edge lies up the sand) and how clear the digits lie there */
export const beachAt = (f: number) => ({ edge: k1(f, [[51, 0.62], [57, -0.62], [62, -0.78]]), dig: smooth((f - 50) / 2) });

// ================================================================ THE ORDINARY DAY ================================================================
/** the four displays: what they show now, sq = the little jump */
export const boardAt = (i: number, f: number): { t: string; sq: number; on: number } => { if (i === 0) return { t: "8:26", sq: ring(f, 190, -0.06, 3, 0.9), on: 1 }; if (i === 1) return { t: "9:05", sq: ring(f, 216, -0.06, 3, 0.9), on: 1 }; if (i === 2) return { t: "10:42", sq: ring(f, BEAT.wall + 1, -0.16, 3.4, 0.9), on: 1 }; return { t: "3:17", sq: ring(f, BEAT.oven + 1, -0.12, 3.4, 0.9), on: 1 }; };
/** the bus behind the stop (x offset, m), the lift doors 0..1 open */
export const busAt = (f: number) => k1(f, [[180, 7.5], [BEAT.busStop, 0.1]]) + ring(f, BEAT.busStop, -0.06, 4, 0.7);
export const doorAt = (f: number) => smooth((f - BEAT.liftDing) / 7);

// ================================================================ THE MUSEUM ================================================================
/** the ordinary times */
export const TIMES = ["10:42", "3:17", "8:26", "9:05", "6:53", "2:48", "7:30", "4:09"];
/** THE BELT 315 - 362: x of tile i (m), its fall over the left end */
export const beltShift = (f: number) => l1(f, [[315, 0], [332, 0.5], [336, 0.62], [349, 1.5], [362, 2.8]]);
export const TILE_D = 0.58, BELT_END = 0.4;
/** the square hatch in the desk [x0, x1] */
export const HATCH: [number, number] = [0.36, 1.0];
export const beltTile = (i: number, f: number): { x: number; drop: number } => { const x = 0.12 - i * TILE_D + beltShift(f), d = Math.max(0, x - BELT_END); return { x, drop: d }; };
/** THE WATERFALL 362 - 389 (+ the hatch): how fast it pours 0..1 */
export const pourAt = (f: number) => (f >= 362 && f < 389 ? 1 : 0);
/** THE TILE 11:11: p (local to the museum), its size, its shine */
export const tileAt = (f: number): { on: boolean; p: V3; s: number; rot: number; glow: number } => {
  const D = DESK.top, off = { on: false, p: [0, -9, 0] as V3, s: 1, rot: 0, glow: 0 };
  if (f >= 389 && f < 424) return { on: true, p: [k1(f, [[389, -1.02], [BEAT.tileStop, 0.0]]) - ring(f, BEAT.tileStop, 0.02, 3, 1), D, 0.6], s: 0.92, rot: ring(f, BEAT.tileStop, -0.07, 4, 0.9), glow: 1 + 0.5 * win(f, BEAT.tileStop - 1, BEAT.tileStop + 12, 2, 10) };
  if (f >= 424 && f < 468) return { on: true, p: [0.52, 1.05 + 0.03 * Math.sin((f - 424) * 0.17), 0.12], s: 0.86, rot: 0.05 * Math.sin((f - 424) * 0.13), glow: 1 + 0.8 * win(f, BEAT.special - 1, BEAT.special + 18, 2, 14) };
  if (f >= 468 && f < 509) return { on: true, p: [CASE[0], D + 0.1 + 0.62 * (1 - smooth((f - 466) / (BEAT.tileDown - 466))) , CASE[2]], s: 0.74, rot: 0.04 * Math.sin(f * 0.2) * (f < BEAT.tileDown ? 1 : 0), glow: 1 + 0.6 * win(f, BEAT.keeps - 1, BEAT.keeps + 14, 1, 12) };
  return off;
};
export const CASE: V3 = [0.34, DESK.top, 0.56];
/** the glass cube over the cushion: m above its place */
export const glassAt = (f: number) => dropY(f, BEAT.keeps, 1.7, 7, 0.03);
/** THE CASES on the walls: grid of the back wall (columns x rows), 0 dark .. 1 lit (> 1 the pop) */
export const GRID = { nx: 5, ny: 9, c: 0.92, r: 0.74, z: -6.5, y0: 0.98 };
const EARLY: Record<string, number> = { "1,2": BEAT.lit1, "3,2": BEAT.lit2, "1,1": BEAT.lit3, "3,1": BEAT.lit4 };
export const litAt = (i: number, j: number, f: number): number => { if (f < 509 || f >= 607) return 0; const e = EARLY[`${i},${j}`]; if (e !== undefined && f >= e - 1) return f >= 577 ? 1 : whip(f, e - 1.5, 4, 0, 0.35); if (f < 577) return 0; const d = Math.hypot(i - 2, j - 1.5); return whip(f, 575.5 + 1.9 * d, 5, 0, 0.3); };
/** the pools of light on the museum floor / desk [x, z, radius, strength]; dim = the hall outside them */
export const spotsAt = (f: number): { s: [number, number, number, number][]; dim: V3 } => {
  if (hookSide(f) || shotAt(f).place !== "museum" || f < 389 || f >= 509) return { s: [], dim: [1, 1, 1] }; const T = tileAt(f), k = f < 424 ? smooth((f - 389) / 5) : 1, m = placeOf("mini", f)!; return { s: [[MUSEUM[0] + T.p[0], T.p[2], 0.42, k], [m[0], 0, 0.8, 0.6 * k]], dim: [1 - 0.42 * k, 1 - 0.38 * k, 1 - 0.2 * k] };
};
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, _f: number): number => 0;

// ================================================================ THE RESCUE SHIP ================================================================
/** the ship's side: L = its length, H = the hull over the sea; deck = the feet of the passengers over the sea, pz = how far they stand behind the rail; grow = their size */
export const SHIP = { L: 13, H: 4.35, deck: 3.42, pz: -0.34, grow: 1.1, z: -7.5, px: [-1.98, -1.32, -0.66, 0, 0.66, 1.32, 1.98], dig: 3.0 };
export const shipAt = (f: number): { on: boolean; p: V3; yaw: number; roll: number } => {
  if (f < 777 || f >= TOTAL) return { on: false, p: [0, -50, 0], yaw: 0, roll: 0 }; const S0 = BEAT.shipStop, G = BEAT.shipGo, u = clamp01((f - 777) / (S0 - 777)), x = f < S0 ? 7.6 * Math.pow(1 - u, 2.3) : f < G ? 0 : -0.042 * Math.pow(f - G, 2.0) ;
  return { on: x > -17, p: [x, SEA + 0.035 * Math.sin(f * 0.17), SHIP.z], yaw: f < G ? 0 : -0.1 * smooth((f - G) / 14), roll: 0.006 * Math.sin(f * 0.17 + 1) + ring(f, S0, 0.012, 5, 0.6) };
};

/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "isle" | "city" | "museum" | "ship";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); specs = the big square glasses (0 = none), specY = how high they still hang (head radii) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; specs: number; specY: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "isle", blow: 0, specs: 0, specY: 0, ...o });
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
  const p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p), f = clockOf(f0), id = hookSide(f0) ? 1 : shotAt(f0).id;
  if (id === 1) {                     // smug (no ship, thank you) ... what is coming there? ... THUNK ... 11:11 ... why me?
    const L = BEAT.land, z = smooth((f - L) / 3), us = smooth((f - BEAT.seeUs) / 4);
    o.look = [T(f, [[-22, 0], [-12, 0], [-8, 0.9], [0, 0.85], [10, 0.55], [L, 0.35], [BEAT.seeUs, 0.35], [BEAT.seeUs + 4, 0]]), T(f, [[-22, 0.03], [-8, 0.15], [0, 0.45], [L, 0.8], [BEAT.seeUs, 0.75], [BEAT.seeUs + 4, 0.02]])];
    o.turn = T(f, [[-22, 0], [-13, 0], [-7, 0.42], [2, 0.36], [L, 0.14], [BEAT.seeUs, 0.12], [BEAT.seeUs + 5, 0]]); o.pitch = T(f, [[-4, 0], [L, 0.35], [BEAT.seeUs, 0.35], [BEAT.seeUs + 5, 0]]);
    o.brow = T(f, [[-22, 3], [-10, 3], [-5, 10], [L - 2, 12], [L + 2, 16], [30, 14], [BEAT.seeUs + 4, 13]]); o.eyeK = 0.15 + 0.35 * smooth((f + 8) / 6) + 0.5 * z * (1 - 0.35 * us); o.pupil = 1 - 0.22 * z; o.mouth = f < -9 ? "half" : f < BEAT.seeUs + 1 ? "o" : "wobble"; o.mk = T(f, [[-9, 0.4], [L, 0.55], [L + 2, 1], [BEAT.seeUs, 0.7]]); o.lidL = o.lidR = 0.36 * (1 - smooth((f + 12) / 3));
    o.lean = T(f, [[-13, 0], [-4, 0.05], [8, 0.05], [L, -0.05], [30, -0.01], [51, 0.01]]) ; o.tilt = T(f, [[-10, 0], [0, 0.07], [L, -0.03], [BEAT.seeUs, -0.04], [BEAT.seeUs + 6, 0.09], [51, 0.1]]); o.worry = 8 * us; o.shrug = 0.035 * z; o.sq += 0.03 * win(f, 4, L, 5, 1) + ring(f, BEAT.seeUs + 2, 0.03, 4, 0.8); arms(o, 0.05 * win(f, L - 1, L + 12, 2, 8), 0.05 * win(f, L - 1, L + 12, 2, 8)); return o;
  }
  if (id === 3) { const z = smooth((f - 64) / 3); o.look = [0, -0.95 * z]; o.pitch = -0.45 * z; o.eyeK = 0.8 * z; o.pupil = 1 - 0.2 * z; o.brow = 6 + 9 * z; o.mouth = "o"; o.mk = 0.4 + 0.5 * z; o.shrug = 0.03 * z; o.sq = -0.03 * z + ring(f, BEAT.whaleUp, -0.05, 3, 0.9); o.tilt = 0.05 * z; o.lean = -0.02 * z; return o; }
  if (id === 4) { const z = smooth((f - 78) / 3), us = smooth((f - 86) / 3); o.look = [T(f, [[74, -0.7], [77, 0], [86, 0], [89, 0]]), T(f, [[74, -0.2], [78, -0.95], [85, -0.95], [88, 0.02]])]; o.turn = T(f, [[74, -0.3], [78, 0.1], [86, 0]]); o.pitch = -0.4 * z * (1 - us); o.eyeK = 0.7 * z; o.pupil = 0.85; o.brow = 8 + 7 * z; o.worry = 7 * us; o.mouth = us > 0.5 ? "wobble" : "o"; o.mk = 0.9; o.shrug = 0.035 * z; o.tilt = 0.08 * us; o.sq = ring(f, 87, 0.05, 4, 0.8); return o; }
  if (id === 5) { const z = smooth((f - 104) / 8); o.look = [0, -0.7 * z]; o.pitch = -0.4 * z; o.eyeK = 0.4 * z; o.brow = 8 + 6 * z; o.mouth = "o"; o.mk = 0.4 + 0.4 * z; o.sq = ring(f, BEAT.stars, 0.06, 5, 0.7); o.turn = T(f, [[92, -0.35], [99, 0.35], [106, 0]]); return o; }
  if (id === 6) { o.look = [T(f, [[128, -0.15], [140, 0.15], [153, 0]]), -0.9]; o.pitch = -0.4; o.eyeK = 0.95; o.pupil = 1.1; o.brow = 14; o.worry = 5; o.mouth = "o"; o.mk = T(f, [[128, 0.5], [136, 0.9], [153, 0.7]]); o.lean = 0.03 * Math.sin((f - 128) * 0.16); o.tilt = 0.06 * Math.sin((f - 128) * 0.16 - 0.5); o.blush = 1.1; o.shrug = 0.02; o.sq = 0.02 + 0.012 * Math.sin((f - 128) * 0.3); return o; }
  if (id === 7) {                     // NOW ... one eyebrow, closer and closer
    const w = smooth((f - 161) / 5); o.look = [T(f, [[153, 0.85], [157, 0.85], [161, 0]]), 0.03]; o.turn = T(f, [[153, 0.42], [157, 0.42], [163, -0.1], [188, -0.06]]); o.lidL = 0.42 * w; o.lidR = 0.12 * w; o.bR = 13 * w; o.brow = T(f, [[153, 7], [163, 1]]); o.mouth = f < 160 ? "o" : "crook"; o.mk = f < 160 ? 0.4 : 1; o.tilt = T(f, [[153, 0], [164, -0.11], [172, -0.06], [180, -0.12], [188, -0.1]]); o.sq = ring(f, 163, 0.05, 4, 0.8) + ring(f, BEAT.pink, 0.035, 4, 0.8); o.lean = T(f, [[153, 0], [172, 0.0], [188, 0.03]]); o.shrug = 0.025 * w; return o;
  }
  if (id >= 8 && id <= 11) {          // check. check. check. check.
    o.costume = "city"; const a = SHOTS[id - 1].a, d = f - a, e = id === 10 ? 1 : id === 11 ? 1 : 2, up = smooth((d - e) / 3), bk = [15, 14, 24, 24][id - 8], dn = smooth((d - bk) / 4); o.look = [0, -0.95 * up * (1 - dn)]; o.pitch = -0.5 * up * (1 - dn); o.eyeK = 0.35 * up * (1 - dn) + (id === 10 || id === 11 ? 0.25 * win(d, 0, 12, 2, 8) : 0); o.brow = 3 + 9 * up * (1 - 0.6 * dn); o.sq = ring(d, bk + 1, -0.055, 3.4, 0.85) + ring(d, bk + 7, -0.04, 3, 0.9); o.hop = 0; o.pitch += 0.35 * win(d, bk, bk + 5, 2, 3) + 0.25 * win(d, bk + 6, bk + 11, 2, 3);
    o.turn = [T(d, [[0, -0.4], [4, 0.05], [15, 0.05], [20, 0.35]]), T(d, [[0, 0.4], [4, -0.05], [14, 0], [19, 0]]), T(d, [[0, 0.32], [3, -0.05], [24, 0]]), T(d, [[0, -0.32], [3, 0.05], [24, 0]])][id - 8]; o.mouth = dn > 0.5 ? "smile" : id === 11 ? "o" : "flat"; o.mk = 0.7; o.lean = [0.06, -0.05, 0.04, -0.04][id - 8] * (1 - smooth(d / 6)); o.tilt = 0.05 * Math.sin(d * 0.2) ; if (id === 11 && dn > 0.4) { o.mouth = "grin"; o.mk = 0.8; } return o;
  }
  if (id === 19) { const M = BEAT.magicOff, z = smooth((f - M) / 3); o.look = [T(f, [[607, 0.5], [M + 9, 0.5], [M + 13, 0]]), T(f, [[607, 0.75], [M + 9, 0.8], [M + 13, 0.02]])]; o.turn = T(f, [[607, 0.25], [M + 9, 0.25], [M + 14, 0]]); o.pitch = T(f, [[607, 0.35], [M + 9, 0.35], [M + 14, 0]]); o.eyeK = 0.55 - 0.25 * z; o.blush = 1.2 - 0.4 * z; o.brow = T(f, [[607, 11], [M, 12], [M + 4, 5], [M + 14, 8]]); o.worry = 7 * z; o.mouth = f < M ? "grin" : f < M + 11 ? "flat" : "frown"; o.mk = 0.85; o.lean = T(f, [[607, 0.06], [M, 0.09], [M + 6, 0.05], [M + 14, 0]]); o.sq = 0.012 * Math.sin((f - 607) * 0.35) * (1 - z) - 0.04 * z * smooth((f - M - 8) / 5); o.tilt = T(f, [[607, 0.05], [M + 10, 0.03], [M + 16, -0.06]]); o.neck = -0.015 * z; return o; }
  if (id === 20) { const L = BEAT.lastBox, up = win(f, 676, L + 2, 5, 3); o.mouth = "grin"; o.mk = 1; o.happy = f < 672 || f > L + 2 ? 1 : 0; o.look = [0.5 * up, -0.85 * up]; o.pitch = -0.3 * up; o.brow = 9 + 5 * up; o.blush = 1.2; o.eyeK = 0.3 * up; o.sq = 0.045 * smooth((f - 660) / 6) + 0.01 * Math.sin((f - 660) * 0.3); o.tilt = T(f, [[660, -0.06], [676, 0.07], [L, 0.02], [L + 8, -0.09], [716, -0.05]]); o.shrug = 0.03; o.turn = T(f, [[660, -0.16], [672, -0.1], [678, 0.22], [L, 0.18], [L + 5, 0]]); arms(o, 0.03, 0.02); return o; }
  if (id === 21) { o.mouth = "grin"; o.mk = 0.85; o.brow = T(f, [[717, 5], [724, 12], [736, 6], [748, 6], [756, 12], [766, 8]]); o.tilt = T(f, [[717, 0], [725, -0.09], [738, 0.05], [748, 0.05], [756, -0.08], [766, 0.0]]); o.sq = 0.012 * cycSin(f, 1) + ring(f, 727, 0.035, 4, 0.8) + ring(f, 754, 0.03, 4, 0.8); o.eyeK = 0.15; const S0 = smooth((f - BEAT.shadow - 3) / 3); o.look = [0.85 * S0, -0.55 * S0]; o.turn = 0.3 * S0; if (S0 > 0.5) { o.mouth = "o"; o.mk = 0.5; } o.eyeK += 0.3 * S0; return o; }
  if (id === 22) {                    // a ship! ... 11:12? ... hmm ... no, thank you
    const TH = BEAT.think, SH = BEAT.shake, E = BEAT.shakeEnd, a = 1 - smooth((f - TH) / 4), d = f - SH, sw = d > 0 && f < E + 2 ? Math.sin((d / (E + 1 - SH)) * Math.PI * 4) * smooth(d / 2) * smooth((E + 3 - f) / 3) : 0;
    o.look = [T(f, [[777, 0.85], [786, 0.5], [TH - 1, 0.1], [TH + 3, -0.55], [SH - 1, -0.55], [SH + 2, 0]]), T(f, [[777, -0.5], [TH - 1, -0.9], [TH + 3, -0.6], [SH - 1, -0.6], [SH + 2, 0.02]])]; o.turn = 0.42 * a * T(f, [[777, 1], [TH, 0.4]]) + 0.62 * sw; o.pitch = -0.42 * a; o.eyeK = 0.75 * a; o.pupil = 1 - 0.15 * a; o.brow = T(f, [[777, 14], [TH, 13], [TH + 4, 4], [SH, 6], [E, 6]]); o.bL = 11 * win(f, TH + 1, SH + 1, 3, 2); o.mouth = f < TH ? "o" : f < SH ? "purse" : f < E ? "flat" : "half"; o.mk = f < TH ? 0.85 : 0.95; o.lidL = o.lidR = f < SH ? 0.1 * (1 - a) : 0.38 * smooth((f - SH) / 3); if (f >= SH && f < E) o.lidL = o.lidR = Math.max(o.lidL, 0.95 * win(f, SH, SH + 8, 2, 2)); o.tilt = 0.1 * win(f, TH, SH + 1, 3, 3) + 0.03 * sw; o.lean = -0.03 * a + 0.02 * sw; o.shrug = 0.03 * a + 0.03 * win(f, SH, E, 3, 4); o.sq = -0.02 * a + ring(f, E, 0.04, 4, 0.8); return o;
  }
  return o;
};
/** MINI, the very serious curator */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "museum" }), id = shotAt(f).id; o.blush = 0.8;
  if (id === 12) { const s = beltShift(f), n = ((s + 0.12) / TILE_D) % 1, x = -0.75 + 1.5 * n; o.look = [f < 334 ? 0.7 * x : 0.85 * x, 0.75]; o.turn = 0.3 * x; o.pitch = 0.35; o.lidL = o.lidR = 0.42; o.brow = 1; o.bL = 9; o.mouth = "flat"; o.mk = 0.9; o.tilt = 0.05 * x; o.lean = 0.03 * x; o.sq = 0.02 * Math.sin(n * 6.28); if (f >= BEAT.throws) { o.mouth = "purse"; o.pitch = 0.2 + 0.2 * Math.sin(f * 0.6); } return o; }
  if (id === 13) { o.look = [0.8, 0.2]; o.turn = 0.4; o.mouth = f < 368 ? "grin" : "half"; o.mk = 1; o.brow = 8; o.lidL = o.lidR = 0.3; o.lean = 0.04 * Math.sin((f - 362) * 0.6); o.tilt = 0.08 * Math.sin((f - 362) * 0.6 - 0.6); arms(o, 0.05, 0.03); if (f > 378) { o.turn = T(f, [[378, 0.4], [383, 0]]); o.look = [T(f, [[378, 0.8], [382, 0]]), 0.02]; } return o; }
  if (id === 14) { const H = 397, z = smooth((f - H) / 3), x = tileAt(f).p[0]; o.look = [f < H ? 0.7 : -0.85 * clamp01(-x * 1.2 + 0.05), f < H ? 0.3 : T(f, [[H, 0.3], [410, 0.85]])]; o.turn = f < H ? 0.3 : T(f, [[H, 0.3], [H + 4, -0.42], [BEAT.tileStop, -0.04]]); o.pitch = T(f, [[H + 6, 0], [410, 0.4]]); o.eyeK = 0.75 * z; o.pupil = 1 - 0.15 * z; o.brow = 2 + 13 * z; o.lidL = o.lidR = 0.4 * (1 - z); o.mouth = z > 0.4 ? "o" : "flat"; o.mk = 0.5 + 0.4 * z; o.sq = ring(f, H + 1, 0.06, 4, 0.8); o.shrug = 0.03 * z; o.lean = -0.05 * z * (1 - smooth((f - 408) / 5)); return o; }
  if (id === 15) { const S0 = BEAT.special, m = smooth((f - S0 + 5) / 6), w = Math.sin((f - 424) * 0.19); o.look = [T(f, [[424, 0.85], [468, 0.85]]), 0.05]; o.turn = 0.28; o.eyeK = 0.7 + 0.35 * m; o.pupil = 1.05 + 0.18 * m; o.blush = 0.9 + 0.9 * m; o.brow = 12; o.worry = 9; o.mouth = f < S0 ? "o" : "grin"; o.mk = f < S0 ? 0.6 : 0.9; o.lean = 0.045 * w * m; o.tilt = 0.12 * Math.sin((f - 424) * 0.19 - 0.6) * m + 0.05; o.sq = -0.05 * m * smooth((f - S0 - 10) / 10) + 0.012 * w; o.shrug = 0.03 * m; if (f > 456) o.happy = 1; return o; }
  if (id === 16) { const K = BEAT.keeps; o.look = [f < K + 4 ? 0.8 : T(f, [[K + 4, 0.8], [K + 8, 0]]), f < K + 4 ? T(f, [[468, -0.3], [480, 0.5]]) : 0.05]; o.turn = T(f, [[468, 0.38], [K + 4, 0.36], [K + 9, 0]]); o.brow = T(f, [[468, 12], [K - 2, 8], [K + 1, 14], [K + 8, 9]]); o.eyeK = 0.45; o.blush = 1.3; o.mouth = f < K ? "purse" : "grin"; o.mk = 1; if (f >= K + 9) o.happy = 1; o.sq = ring(f, K, -0.05, 3, 0.9) + 0.035 * smooth((f - K - 14) / 4); o.tilt = T(f, [[468, -0.05], [K + 4, -0.05], [K + 12, 0.08]]); o.shrug = 0.02; return o; }
  if (id === 17) { const G = BEAT.specs; if (f >= G - 10) { o.specs = 1; const u = clamp01((f - G + 10) / 10); o.specY = f < G ? 2.9 * (1 - u * u) : 0.09 * Math.abs(Math.sin((f - G) * 0.7)) * Math.exp(-(f - G) / 3); }
    const st = [[509, 0, 0], [518, 0, 0], [521, 0, -0.5], [G, 0, -0.2], [G + 4, 0, 0], [540, 0, 0], [544, -0.46, -0.1], [551, -0.46, -0.1], [555, 0.46, -0.2], [561, 0.46, -0.2], [565, -0.4, -0.4], [568, -0.4, -0.4], [571, 0.44, -0.1], [577, 0.44, -0.1]], [tu, pi] = keys(f, st); o.turn = tu; o.pitch = pi; o.look = [0, f < G ? T(f, [[509, 0], [518, 0], [521, -0.9]]) : 0]; o.brow = T(f, [[509, 6], [521, 13], [G, 14], [G + 3, 9], [577, 13]]); o.mouth = f < 519 ? "smile" : f < G ? "o" : "grin"; o.mk = f < G ? 0.6 : 0.9; o.sq = ring(f, G, -0.11, 3.4, 0.85) + ring(f, 546, 0.03, 3, 0.9) + ring(f, 556, 0.03, 3, 0.9); o.lean = 0.05 * tu; o.tilt = -0.05 * tu; o.eyeK = 0.3; o.blush = 1; return o; }
  // EVERYWHERE!
  o.specs = 1; o.mouth = "grin"; o.mk = 1; const w = Math.sin((f - 577) * 0.42); o.turn = T(f, [[577, 0], [582, -0.4], [589, 0.42], [596, 0]]); o.brow = 13; o.lean = 0.05 * w; o.tilt = -0.07 * Math.sin((f - 577) * 0.42 - 0.5); arms(o, 0.06, 0.04); o.blush = 1.3; o.shrug = 0.03; return o;
};
/** THE PASSENGERS: the friendliest rescue in the world ... no? NO? */
const passAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const n = PASS.indexOf(w), h = (q: number) => hash2(n + 3, q), o = P0(p, { costume: "ship" }), N = 806 + 3 * h(1), z = smooth((f - N) / 3), a = 1 - z, w0 = Math.sin(f * 0.62 + n * 1.3);
  o.hop = 0.05 * Math.abs(w0) * a; o.lean = 0.045 * Math.sin(f * 0.62 + n * 1.3 + 0.8) * a; o.tilt = -0.1 * Math.sin(f * 0.62 + n * 1.3 + 0.3) * a + 0.06 * (h(2) - 0.5); o.happy = a > 0.5 && h(3) > 0.35 ? 1 : 0; o.mouth = a > 0.5 ? "grin" : h(4) > 0.45 ? "o" : "wobble"; o.mk = 0.95; o.brow = 8 + 6 * z; o.eyeK = 0.6 * z; o.blush = 1; o.look = [0, 0.5]; o.pitch = 0.2; const s = 0.05 * a * (0.6 + 0.4 * w0); o.aR = [0.05 * a, s]; o.aL = [0.05 * a, 0.05 * a * (0.6 - 0.4 * w0)]; o.sq += ring(f, N, 0.06, 4, 0.8);
  if (f > 812) { o.turn = (h(5) > 0.5 ? 0.35 : -0.35) * smooth((f - 812) / 4); o.look = [Math.sign(o.turn) * 0.8, 0.1]; } return o;
};
/** ordinary blinks (hook = hook clock) */
const BL: Partial<Record<Who, number[]>> = { bean: [-15, -9, 33, 45, 137, 148, 159, 176, 206, 233, 258, 271, 302, 309, 617, 631, 641, 654, 733, 745, 761, 798], mini: [326, 341, 355, 401, 430, 474, 513] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000; if (who === "crab") return OFF; const o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : passAct(who, f); if (!o.on) return o;
  const g = clockOf(f), hk = hookSide(f);
  for (const h of HOPS) if (h.w === who && (hk ? h.f < 60 : h.f >= 60)) { const [a, b] = hk ? [C0, 51] : cutAt(h.f + h.n), q = g >= a && g < b ? hopA(g, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += 0.006 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.215, 0.058], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [718, 777], TELL_WIN: [number, number] = [747, 777];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 2, BEAT.labelsOff, 4), bob: f > 755 && f < 777 ? Math.abs(Math.sin(((f - 755) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const EL_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  crab: "#e0245e", crabDk: "#8e1450", crabHi: "#ff6f96", digit: "#ffe23a", digitDk: "#4a3a5e", screen: "#1b1540",
  shells: ["#ff5a5f", "#ffb52e", "#8a5ae0", "#17b8c4", "#ff8ab0"], shellHi: "#fff0d0",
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
const X = (x: number, z = 0): V3 => [x, 0, z], MX = (x: number): V3 => at(MUSEUM, x, 0, 0), CX = (i: number, x = 0): V3 => at(CITY, STAGE_D * i + x, 0, 0);
/** THE HOOK camera (the hook clock) */
const HOOK_K: CK[] = [FR(C0, X(0), 1.158, 0.5, 40, -3, { cy: 1.5 }), FR(20, X(0), 1.14, 0.5, 40, 0, { cy: 1.48, ease: "lin" }), FR(51, X(0.0), 1.11, 0.5, 40, 2, { cy: 1.46, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  2: [FR(51, [30, 0, 0], 1.5, 0.5, 40, 0, { cy: 2.4, hy: 0.0 }), FR(62, [30, 0, 0], 1.42, 0.5, 40, 0, { cy: 2.36, hy: 0.0, ease: "push" })],
  3: [FR(62, X(0), 1.56, 0.53, 44, 0, { cy: 1.42 }), FR(74, X(0), 1.5, 0.53, 44, 0, { cy: 1.42, ease: "push" })],
  4: [FR(74, X(0), 1.57, 0.53, 44, 4, { cy: 1.42 }), FR(92, X(0), 1.52, 0.53, 44, 2, { cy: 1.42, ease: "push" })],
  5: [FR(92, [0, ROCK, 0.1], 5.4, 0.62, 40, 0, { cy: 1.5 }), FR(128, [0, ROCK, 0.1], 5.0, 0.62, 40, 0, { cy: 1.5, ease: "push" })],
  6: [FR(128, X(0), 1.57, 0.53, 44, -3, { cy: 1.42 }), FR(153, X(0), 1.48, 0.53, 44, 0, { cy: 1.42, ease: "push" })],
  7: [FR(153, X(0), 1.57, 0.52, 40, 0, { cy: 1.42 }), FR(188, X(0), 1.46, 0.515, 40, 0, { cy: 1.4, ease: "push" })],
  8: [FR(188, CX(0), 1.56, 0.525, 42, -5, { cy: 1.42 }), FR(214, CX(0), 1.5, 0.525, 42, -2, { cy: 1.42, ease: "push" })],
  9: [FR(214, CX(1), 1.56, 0.525, 42, 4, { cy: 1.42 }), FR(240, CX(1), 1.5, 0.525, 42, 1, { cy: 1.42, ease: "push" })],
  10: [FR(240, CX(2), 1.56, 0.525, 42, -4, { cy: 1.42 }), FR(279, CX(2), 1.48, 0.525, 42, 0, { cy: 1.42, ease: "push" })],
  11: [FR(279, CX(3), 1.56, 0.525, 42, 4, { cy: 1.42 }), FR(315, CX(3), 1.48, 0.525, 42, 0, { cy: 1.42, ease: "push" })],
  12: [FR(315, MX(0), 1.56, 0.49, 40, -3, { cy: 1.45 }), FR(362, MX(0), 1.48, 0.49, 40, 0, { cy: 1.45, ease: "push" })],
  13: [FR(362, MX(0.24), 1.56, 0.5, 42, 4, { cy: 1.3 }), FR(389, MX(0.24), 1.5, 0.5, 42, 1, { cy: 1.3, ease: "push" })],
  14: [FR(389, MX(0.0), 1.56, 0.48, 40, 3, { cy: 1.5 }), FR(424, MX(0.0), 1.42, 0.48, 40, 0, { cy: 1.5, ease: "push" })],
  15: [FR(424, MX(0.2), 1.17, 0.455, 40, 0, { cy: 1.5 }), FR(468, MX(0.2), 1.12, 0.455, 40, 0, { cy: 1.5, ease: "push" })],
  16: [FR(468, MX(0.0), 1.57, 0.47, 40, -4, { cy: 1.55 }), FR(509, MX(0.0), 1.5, 0.47, 40, -1, { cy: 1.55, ease: "push" })],
  17: [FR(509, MX(0), 1.158, 0.455, 40, 0, { cy: 1.5 }), FR(577, MX(0), 1.08, 0.455, 40, 0, { cy: 1.5, ease: "push" })],
  18: [FR(577, MX(0), 1.12, 0.54, 62, 0, { cy: 1.3 }), FR(589, MX(0), 1.53, 0.54, 62, 0, { cy: 1.3, ease: "hit" }), FR(607, MX(0), 1.55, 0.54, 62, 0, { cy: 1.3, ease: "lin" })],
  19: [FR(607, X(0), 1.28, 0.445, 40, 3, { cy: 1.5 }), FR(660, X(0.0), 1.18, 0.44, 40, 0, { cy: 1.5, ease: "push" })],
  20: [FR(660, X(0), 1.56, 0.525, 42, 0, { cy: 1.5 }), FR(717, X(0), 1.5, 0.525, 42, 0, { cy: 1.5, ease: "push" })],
  21: [FR(717, X(0), 1.5, 0.53, 40, 0, { cy: 1.35 }), FR(777, X(0), 1.42, 0.53, 40, 0, { cy: 1.35, ease: "push" })],
  22: [FR(777, X(0), 1.57, 0.6, 44, 0, { cy: 1.3 }), FR(818, X(0), 1.5, 0.6, 44, 0, { cy: 1.3, ease: "push" })],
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
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => (hookSide(f) ? camKey(HOOK_K, clockOf(f)) : camKey(CAMS[id], f));
export const camAt = (id: number, f0: number): Cam => {
  let c = camPlain(id, f0); const hk = hookSide(f0), f = clockOf(f0), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(hk ? 1 : id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  if (hookSide(f)) return { cInf: 0.0006, focus: [0, HEAD_Y, 0.1] }; const s = SHOTS[id - 1];
  if (s.place === "museum") return { cInf: id === 18 ? 0.0002 : id === 17 ? 0.0004 : 0.0011, focus: [400, HEAD_Y, 0.1] }; if (s.place === "city") return { cInf: 0.0005, focus: [CITY[0] + STAGE_D * (id - 8), HEAD_Y, 0] };
  if (id === 2) return { cInf: 0.0001, focus: [30, 0, 0] }; if (id === 5) return { cInf: 0.0001, focus: [0, 2, 0] }; return { cInf: id === 20 || id === 21 ? 0.0005 : 0.00025, focus: [0, HEAD_Y, 0] };
};
