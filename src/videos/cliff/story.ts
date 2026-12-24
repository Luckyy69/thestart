// "Cliffhanger" (WHY YOU CAN'T STOP). People tend to go BACK to small tasks that were interrupted (Ovsiankina 1928; Ghibellini & Meier 2025). Bean Stories short, timed to words.ts.
// TOTAL 732 frames (24.4 s); the mix is exactly MIX_SAMPLES = 1171200 samples at 48 kHz.
//
// THE PICTURE IDEA: THE EPISODE EXPRESS. BEAN's little living-room floor is a broad flat raft that races on a shining track high over a sea of clouds, from episode gate to episode gate ... until the track simply ENDS at a colossal cliff.
//   RUNNING JOKE: the deadpan beaver, foreman of the brain, and the ONE missing tile.   LAST LAUGH = THE LOOP: BEAN has stopped in the middle, blissful ... in the wall behind him one tile is missing; it slips, it falls ... frame 0: CLONK.
// ONE TABLE: SHOTS / CUTS / viewsAt, speedAt + distAt, gatesAt, clockAt, tileAt, tvAt, lampAt, edgeAt, tipAt, HALL: wavesAt, LAB: taskAt / blindAt / labDim / crookAt, MAP: mapAt, sunAt / moonAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/cliff/cues.mjs [out.json]`.
// PLACES (metres): RAFT (0): the raft stands still at the origin, the world runs past it (travel = + x; the carpet = y 0). HALL (200) = the brain, LAB (400), MAP (600) = the side view.
// SAFETY + gates: projects/cliff-short/CLIFF_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 732;
export const MIX_SAMPLES = 1171200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["WHY YOU", false]], 124], [[["CAN'T ", false], ["STOP", true]], 124]];
export const HOOK_OUT = 57, HOOK_TOP = 0.115, HOOK_X = 0.5;
export const HOOK_PULSE = [13];
/** no captions under the hook text; at the end the bubble and the tag say the words themselves */
export const CAP_OFF: [number, number] = [0, 57], CAP_END = 646;
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 489, 0.785], [489, 526, 0.765], [526, 636, 0.785], [636, TOTAL + 1, 0.752]];
/** the caption's middle per picture [from, to, x] */
export const CAP_X: [number, number, number][] = [[489, 502, 0.36], [502, 526, 0.46], [526, 557, 0.295], [557, 575, 0.27], [636, TOTAL + 1, 0.7]];
/** THE LOOP grid: 732 frames = 60 beats = 15 bars of 4/4 at 147.5 BPM; beat k starts at frame k * 12.2 = sample k * 19520 (exact) */
export const LOOP_N = 30, BEATS = 60;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  clonk: 0, grin: 3, launch: 6, race: 26, num: WF.three, sunDrop: 58, sunGone: 66, moon: 64, moonUp: 73, clock: 74, still: WF.am, cant: 105, go1: 108, lean: 112, stop: WF.stop, proud: 129, go2: 138, whip: 141,
  weird: 150, cloud: 152, dark: 162, dive: 168, inside: 187, last1: 189, last2: 193, last3: 197, hates: WF.hates, hole: WF.hates, twitch: 222, twitch2: 228, away: 233, back: 248,
  lab: WF.scientists, truck: 290, stopped: WF.stopped, blind: 336, offended: 351, stare: 360, empty: 379, sciGo: 399, dim: 412, dark2: 421, eyes: 428, peek: 436, peekBack: 441, look: 447, go: 455, rush: 465, blindUp: 469, in1: 472, in2: 475, in3: 478, bliss: 480, crook: 489, nudge: 493, straight: 495,
  back2: 502, cliff: 526, enter: 529, edge: WF.cliffhanger, next: 541, swoop: 546, face: 556, map: 575, mapGo: 578, end: WF.end2, rew: 604, middle: WF.middle, calm: 636, lampOff: 641, bubble: WF.happened, tell: WF.tell, labelsOff: 692, pop: 696, tv: 699, turn: 702, push: 700, slip: 712, fall: 720, endF: TOTAL,
} as const;

export type Look = "sun" | "calm" | "night" | "deep" | "hall" | "lab" | "labdim" | "cliff" | "map";
export type Place = "raft" | "hall" | "lab" | "map";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 26, "sun", "raft"),            // THE HOOK: the last tile lands CLONK; everything lights up; the raft shoots off
  S(2, 26, 57, "sun", "raft"),           // the living room races over the clouds, gate after gate
  S(3, 57, 105, "sun", "raft"),          // the sun drops like a stone, the moon pops up, the clock gate: 3:00
  S(4, 105, 150, "night", "raft"),       // he leans back with his whole body; it stops! ... it does not
  S(5, 150, 187, "night", "raft"),       // NOW THE WEIRD PART: into the dark cloud, only the TV is left; into the screen
  S(6, 187, 219, "hall", "hall"),        // the brain hall: the colossal mural, complete ... except for ONE tile
  S(7, 219, 259, "hall", "hall"),        // the beaver tries to look away. His eyes do not
  S(8, 259, 351, "lab", "lab"),          // little tasks ... STOPPED
  S(9, 351, 379, "lab", "lab"),          // three offended faces
  S(10, 379, 428, "lab", "lab"),         // the scientist walks off, very innocent; the light goes out
  S(11, 428, 465, "labdim", "lab"),      // three pairs of eyes
  S(12, 465, 489, "lab", "lab"),         // BACK! clack clack CLACK
  S(13, 489, 502, "lab", "lab"),         // the scientist and the one crooked tile in his own wall
  S(14, 502, 526, "cliff", "raft"),      // full speed
  S(15, 526, 575, "cliff", "raft"),      // CLIFFHANGER: the track simply ends
  S(16, 575, 636, "map", "map"),         // the END ... the MIDDLE
  S(17, 636, TOTAL, "calm", "raft"),     // blissful ... until he feels it; the tile falls
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[3, "sun", "night", BEAT.sunDrop + 1, BEAT.moonUp - 2], [5, "night", "deep", BEAT.cloud, BEAT.dark], [10, "lab", "labdim", BEAT.dim, BEAT.dark2], [17, "calm", "sun", BEAT.pop + 2, BEAT.slip]];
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
/** true in the hook (the film cuts straight back to frame 0: no run-up) */
export const C0 = 0, hookSide = (f: number) => f < SHOTS[0].b;
export const clockOf = (f: number) => f;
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
export const RAFT: V3 = [0, 0, 0], HALL: V3 = [200, 0, 0], LAB: V3 = [400, 0, 0], MAP: V3 = [600, 0, 0];
/** the raft: half length, half width; BEAN's place on the carpet; the TV; the lamp; the track's surface, its half width */
export const DECK = { x: 1.62, z: 1.08 }, BX = 0.385, BZ = 0.2, TV = { x: -0.33, z: -0.41, y: 0.72, w: 0.4, h: 0.32 }, LAMP = { x: -1.3, z: 0.72 }, TRACK = { y: -0.62, z: 2.2 };
/** the picture wall behind him: its front (z), a tile (m), left edge, columns, rows, the missing tile (column from the left, row from the bottom) */
export const WALL = { z: -0.95, t: 0.45, x: -1.515, nx: 6, ny: 4, cx: 2, cy: 3 };
/** the brain's mural: its front (z), a tile (m), columns, rows, the hole (column, row): one eye of the sun */
export const MUR = { z: -2.2, t: 0.7, nx: 9, ny: 11, cx: 5, cy: 3 };
export const HOLE: V3 = [(MUR.cx - (MUR.nx - 1) / 2) * MUR.t, (MUR.cy + 0.5) * MUR.t, MUR.z];

// ================================================================ THE JOURNEY ================================================================
/** how fast the world runs past (m per frame) */
const SPEED: number[][] = [[0, 0], [3, 0], [5, -0.03], [7, 0.15], [12, 0.9], [57, 1.0], [68, 1.0], [80, 0.3], [86, 0], [107, 0], [109, 0.1], [115, 0.75], [123, 0.9], [126, 0.5], [128, 0], [137, 0], [139, -0.05], [141, 0.35], [145, 1.1], [150, 1.1], [162, 0.6], [187, 0.4], [188, 0], [501, 0], [502, 1.2], [526, 1.2], [530, 1.0], [536, 0], [TOTAL, 0]];
export const speedAt = (f: number) => l1(f, SPEED);
const DIST = (() => { const o = [0]; for (let f = 1; f <= TOTAL + 1; f++) o.push(o[f - 1] + (speedAt(f - 1) + speedAt(f)) / 2); return o; })();
/** the way covered since frame 0 (m) */
export const distAt = (f: number) => { const g = Math.max(0, Math.min(TOTAL, f)), i = Math.floor(g); return DIST[i] + (DIST[i + 1] - DIST[i]) * (g - i); };
/** THE GATES: the frame in which the raft goes through, the number on it */
export const GATES: [number, number][] = [[12, 1], [21, 2], [31, 3], [40, 4], [49, 5], [56, 6], [64, 7], [117, 8], [149, 9], [158, 10], [503, 21], [511, 22], [519, 23], [527, 24]];
/** the gates around the raft at f: x (m), number */
export const gatesAt = (f: number): { x: number; n: number }[] => { const id = shotAt(f).id; if (id === 17) return []; const D = distAt(f); return GATES.filter(([F]) => (F < 400) === (f < 400) && !(f >= 526 && F > 526)).map(([F, n]) => ({ x: distAt(F) - D, n })).filter((g) => g.x > -75 && g.x < 60); };
/** the episode number on the TV */
export const epAt = (f: number) => { let n = f < 400 ? 1 : 21; for (const [F, k] of GATES) if (f >= F && (F < 400) === (f < 400)) n = k; return n; };
/** THE CLOCK GATE: x where it comes to rest behind him (m) */
export const clockAt = (f: number) => ({ on: shotAt(f).id === 3 && f >= BEAT.sunGone, x: -1.75 + (distAt(BEAT.still) - distAt(f)) });
/** the track's end (x, m); the raft's front edge hangs a little over it */
export const EDGE = 0.95, NEXT_X = 5.0, edgeAt = (f: number) => EDGE + (distAt(BEAT.edge) - distAt(f));
/** how far everything on board slides forward when the raft stops at the cliff (m) */
export const slideAt = (f: number) => (shotAt(f).id === 15 ? 0.6 * smooth((f - BEAT.edge + 3) / 7) + swing(f, BEAT.edge + 4, 0.06, 4, 0.8) : 0);
/** the raft's own pitch (rad, + = its nose dips) and heave (m) */
export const tipAt = (f: number) => { const id = shotAt(f).id; let a = 0.004 * Math.sin(f * 0.23); if (id === 1) a -= 0.05 * win(f, 6, 20, 5, 8); if (id === 4) a += swing(f, BEAT.stop + 1, 0.045, 4, 0.7) - 0.05 * win(f, BEAT.go2, 150, 4, 5) - 0.02 * win(f, BEAT.go1, 122, 4, 6); if (id === 15) a += 0.075 * win(f, BEAT.edge - 4, BEAT.edge + 8, 4, 8) + swing(f, BEAT.edge + 5, -0.02, 6, 0.6); return a; };
/** THE LAST TILE of the picture wall: its place relative to its hole (m, m, rad); seated = 0, 0, 0 */
export const tileAt = (f: number): { x: number; y: number; r: number } => {
  const t = WALL.t; if (shotAt(f).id !== 17) return { x: 0, y: f < 12 && f > 0 ? 0.03 * Math.abs(Math.sin(f * 0.8)) * Math.exp(-f / 2.6) : 0, r: 0 };
  const s = smooth((f - BEAT.slip) / (BEAT.fall - BEAT.slip + 1)), u = clamp01((f - BEAT.fall) / (TOTAL - BEAT.fall)), wob = 0.02 * Math.sin(f * 1.4) * win(f, BEAT.pop + 6, BEAT.slip + 2, 6, 3);
  return { x: 0.3 * (1 - s), y: t * (1 - Math.pow(u, 1.55)), r: 0.05 + wob + 0.17 * s * (1 - smooth((f - BEAT.fall) / 9)) - 0.05 * smooth((f - BEAT.fall) / 9) };
};
/** the picture wall trembles (m) */
export const wallShake = (f: number) => (shotAt(f).id === 1 ? ring(f, 0, 0.022, 3, 1.7) : 0);
/** THE TV: num = the episode's number, hall = the brain through the screen, beav = the foreman himself, off */
export const tvAt = (f: number): { m: "num" | "beav" | "hall" | "off"; n: number; k: number } => { const id = shotAt(f).id, n = epAt(f); if (id === 1) return { m: "beav", n, k: 1 }; if (id === 5) return { m: f < BEAT.dark - 4 ? "num" : "hall", n, k: 1 + 0.35 * smooth((f - 150) / 14) }; if (id === 17) return f < BEAT.lampOff ? { m: "num", n: 24, k: 1 } : f < BEAT.tv ? { m: "off", n, k: 0 } : { m: "beav", n, k: 1 }; if (id === 16 && f >= BEAT.rew + 4) return { m: "off", n, k: 0 }; return { m: "num", n, k: 1 }; };
/** the square lamp 0..1 */
export const lampAt = (f: number) => (shotAt(f).id === 17 ? (f < BEAT.lampOff ? 1 : smooth((f - BEAT.pop - 3) / 4)) : 1);
/** THE SUN and THE MOON: bearing (deg from + z towards + x), elevation, radius (deg), strength */
export const sunAt = (f: number): { az: number; el: number; r: number; k: number } => { const id = shotAt(f).id; if (id === 1) return { az: 171, el: 21, r: 6, k: 1 }; if (id === 2) return { az: -98, el: 9, r: 5.5, k: 1 }; if (id === 3) return { az: -121, el: f < BEAT.sunDrop ? 21 : 21 - 34 * Math.pow(clamp01((f - BEAT.sunDrop) / 8), 1.7), r: 5, k: f < BEAT.sunGone + 1 ? 1 : 0 }; if (id === 17) return { az: 171, el: 21, r: 6, k: 1 }; return { az: 0, el: -20, r: 4, k: 0 }; };
export const moonAt = (f: number): { az: number; el: number; r: number; k: number } => { const id = shotAt(f).id; if (id === 3) return { az: -138, el: -12 + 33 * whip(f, BEAT.moon, 9, 0.0, 0.16), r: 3.6, k: f >= BEAT.moon ? 1 : 0 }; if (id === 4) return { az: 139, el: 19, r: 3.4, k: 1 }; if (id === 14) return { az: -118, el: 22, r: 3.4, k: 1 }; return { az: 0, el: -20, r: 4, k: 0 }; };
/** THE DARK CLOUD: how far (m, + = still ahead) its front is, how thick it stands 0..1 */
export const murkAt = (f: number) => (shotAt(f).id === 5 ? smooth((f - BEAT.cloud) / (BEAT.dark - BEAT.cloud)) : 0);

// ================================================================ THE BRAIN HALL ================================================================
/** the light waves that run over the mural, square ring after square ring, away from the hole */
export const WAVES: number[] = [BEAT.hates, 213, 222, 231, 240, 250], WAVE_V = 0.85;
/** how far the last tiles of the mural still have to slide (m), one after the other: [column, row, frame of the click] */
export const LASTS: [number, number, number][] = [[6, 2, BEAT.last1], [4, 4, BEAT.last2], [6, 4, BEAT.last3]];

// ================================================================ THE LABORATORY ================================================================
/** the desk: its front (z), its top; the people behind it; the pictures: a tile, their foot; the wall */
export const DESK = { z: 0, y: 0.96, d: 0.3 }, FOLK_Z = -0.5, PIC = { t: 0.155, y: 0.2, x: [-0.62, 0, 0.62], k: 0.9 }, LWALL = -2.0;
/** THE TASKS: per person the last three tiles [column, row, frame it clicks in]; the very last one is caught in the middle of its way by the STOP and clicks in at BACK */
export const TASKS: [number, number, number][][] = [
  [[2, 1, 281], [2, 2, 299], [1, 2, BEAT.in1]], [[0, 1, 286], [0, 2, 305], [1, 2, BEAT.in2]], [[0, 1, 291], [2, 2, 311], [0, 2, BEAT.in3]],
];
/** how far tile k of person i still has to slide down (m) */
export const taskAt = (f: number, i: number, k: number): number => { const [, r, F] = TASKS[i][k], h0 = DESK.y - 0.06 - (PIC.y + (r + 0.5) * PIC.t) + PIC.t * 0.5; if (k === 2) { const mid = h0 * (0.46 - 0.05 * i); if (f < 330) return h0 + (mid - h0) * smooth((f - 317 - 2 * i) / 14); if (f < F - 3) return mid; return mid * (1 - Math.pow(clamp01((f - F + 3) / 3), 1.5)); } return h0 * (1 - Math.pow(clamp01((f - F + 12) / 12), 1.3)); };
/** THE BLIND with the STOP sign: 0 = rolled up under the desk's edge .. 1 = right down */
export const blindAt = (f: number): number => { if (f < BEAT.stopped) return 0; if (f < BEAT.rush) return f < BEAT.blind ? Math.pow((f - BEAT.stopped) / (BEAT.blind - BEAT.stopped), 1.5) : 1 - 0.05 * Math.abs(Math.sin((f - BEAT.blind) * 0.9)) * Math.exp(-(f - BEAT.blind) / 3); return 1 - smooth((f - BEAT.blindUp) / 3); };
/** the lamps over the desks 0..1 (bliss = 1) */
export const lampsAt = (f: number, i: number): number => { const F = TASKS[i][2][2]; if (f < 400) return 0.12; return f < F ? 0.12 : 0.75 + 0.45 * Math.exp(-(f - F) / 4); };
/** the crooked tile in his own wall (rad) */
export const crookAt = (f: number) => (f < BEAT.nudge ? -0.2 : f < BEAT.straight ? -0.2 * (1 - (f - BEAT.nudge) / (BEAT.straight - BEAT.nudge)) : swing(f, BEAT.straight, 0.05, 2, 1.4));
/** the crooked tile's place, the waiting room */
export const CROOK: V3 = [3.42, 1.3, -0.72], WAIT: V3 = [-6, 0, 0];

// ================================================================ THE MAP ================================================================
/** the side view: the gate, the middle of the calm stretch, the END (raft centre when it stands at the cliff), the edge */
export const MP = { gate: -2.75, start: -1.75, mid: -0.62, end: 0.92, edge: 1.32, s: 0.52, y: 0.16, side: 0.84 };   // side = a sign stands this far left of where he stops
export const mapAt = (f: number): { x: number; tip: number; red: number; green: number } => {
  const a = smooth((f - BEAT.mapGo) / (BEAT.end - BEAT.mapGo)), x1 = MP.start + (MP.end - MP.start) * (1 - Math.pow(1 - a, 1.25)), b = whip(f, BEAT.rew, BEAT.middle - BEAT.rew - 1, 0.03, 0.06);
  return { x: x1 + (MP.mid - MP.end) * b, tip: 0.09 * win(f, BEAT.end - 4, BEAT.end + 6, 4, 6) - 0.05 * win(f, BEAT.rew + 2, BEAT.middle, 4, 5) + swing(f, BEAT.middle - 1, -0.04, 4, 0.7), red: f < BEAT.end ? 0 : f < BEAT.rew + 6 ? pop(f, BEAT.end, 5) : 1 - smooth((f - BEAT.rew - 6) / 4), green: f < BEAT.middle ? 0 : pop(f, BEAT.middle, 5) };
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "t1" | "t2" | "t3" | "sci";
export type Who = Folk | "beav";
export const FOLKS: Folk[] = ["bean", "t1", "t2", "t3", "sci"], ALL: Who[] = [...FOLKS, "beav"], TESTERS: Folk[] = ["t1", "t2", "t3"];
export const SIZE: Record<Who, number> = { bean: 1, t1: 1, t2: 1, t3: 1, sci: 1.04, beav: 1 };
export const partOf = (_w: Who, _id: number): "all" | "car" | "head" => "all";
export const inShot = (id: number): Who[] => { const p = SHOTS[id - 1].place; if (p === "raft" || p === "map") return ["bean"]; if (p === "hall") return ["beav"]; if (id === 10 || id === 13) return ["sci"]; if (id === 8) return ["t1", "t2", "t3", "sci"]; return ["t1", "t2", "t3"]; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "bean") {
    if (id === 16) { const m = mapAt(f); return at(MAP, m.x + 0.1 - 0.2 * m.tip, MP.y + 0.005, 0.12); }
    let x = BX + slideAt(f); if (id === 4) x -= 0.05 * smooth((f - BEAT.go2) / 7); return [x, -x * tipAt(f), BZ];
  }
  if (w === "beav") return at(HALL, id === 6 ? -0.42 : -0.1, 0, id === 6 ? 0 : 0.35);
  if (w === "sci") { if (id === 8) return at(LAB, -1.72, 0, 0.35); if (id === 13) return at(LAB, 2.83 + 0.07 * win(f, BEAT.nudge - 1, BEAT.straight + 3, 2, 4), 0, -0.36); return at(LAB, l1(f, [[379, -2.16], [387, -2.3], [BEAT.sciGo, -2.3], [415, -3.72], [428, -4.3]]), 0, 0.75); }
  const i = TESTERS.indexOf(w as Folk);
  if (id === 11) { const g = smooth((f - BEAT.go - i) / 14); return at(LAB, WAIT[0] + PIC.x[i] * 0.9 + 0.02 * g * g, 0, -0.1); }
  if (id === 12) { const u = clamp01((f - 465) / (6 + i * 0.6)), e = 1 - Math.pow(1 - u, 1.6); return at(LAB, PIC.x[i] * (0.86 + 0.14 * e), 0, -1.75 + (FOLK_Z + 1.75) * e); }
  return at(LAB, PIC.x[i], 0, FOLK_Z);
};
export const growOf = (w: Who, f: number) => (w === "bean" && shotAt(f).id === 16 ? 0.86 : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.middle + 1, h: 0.05, n: 8, an: 3, sq: 0.1 }, { w: "beav", f: BEAT.hates, h: 0.05, n: 6, an: 2, sq: 0.1 }, { w: "beav", f: BEAT.back + 1, h: 0.03, n: 5, an: 2, sq: 0.08 }, { w: "sci", f: 381, h: 0.03, n: 6, an: 1, sq: 0.06 }, { w: "sci", f: BEAT.sciGo, h: 0.035, n: 7, an: 3, sq: 0.07 }, { w: "sci", f: 407, h: 0.035, n: 7, an: 0, sq: 0.07 }, { w: "sci", f: 415, h: 0.035, n: 7, an: 0, sq: 0.07 },
  ...(["t1", "t2", "t3"] as Who[]).flatMap((w, i): HopDef[] => [{ w, f: BEAT.go + i, h: 0.05, n: 9, an: 4, sq: 0.1 }, { w, f: 464 + i * 0.5, h: 0.06, n: 7, an: 0, sq: 0.12 }, { w, f: BEAT.bliss + i, h: 0.035, n: 6, an: 1, sq: 0.08 }]),
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.clonk, kick: 1.2, id: "CLONK", in: [1] }, { f: BEAT.launch, kick: 0.5, id: "LAUNCH", in: [1] }, ...GATES.map(([f, n]) => ({ f, kick: 0.22, id: "gate" + n, in: [1, 2, 3, 4, 5, 14] })), { f: BEAT.still, kick: 0.7, id: "CLOCK", in: [3] }, { f: BEAT.stop + 1, kick: 0.8, id: "BRAKE", in: [4] }, { f: BEAT.whip, kick: 0.5, id: "OFFAGAIN", in: [4] },
  { f: BEAT.last1, kick: 0.2, id: "tile1", in: [6] }, { f: BEAT.last2, kick: 0.2, id: "tile2", in: [6] }, { f: BEAT.last3, kick: 0.25, id: "tile3", in: [6] }, { f: BEAT.hates, kick: 1.1, id: "HOLE", in: [6] }, { f: BEAT.blind, kick: 1.2, id: "BLIND", in: [8] }, { f: BEAT.in1, kick: 0.5, id: "clack1", in: [12] }, { f: BEAT.in2, kick: 0.5, id: "clack2", in: [12] }, { f: BEAT.in3, kick: 0.9, id: "CLACK3", in: [12] }, { f: BEAT.straight, kick: 0.3, id: "straight", in: [13] },
  { f: BEAT.edge, kick: 1.3, id: "EDGE", in: [15] }, { f: BEAT.end, kick: 0.5, id: "END", in: [16] }, { f: BEAT.middle, kick: 0.5, id: "MIDDLE", in: [16] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** the laboratory's light 1 .. 0 (dark) */
export const labDim = (f: number) => { const id = shotAt(f).id; return id === 11 ? 0 : id === 10 ? 1 - smooth((f - BEAT.dim) / (BEAT.dark2 - BEAT.dim)) : 1; };
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id; if (id === 3) return 0.12 * smooth((f - BEAT.sunDrop) / 10); if (id === 4) return 0.12; if (id === 5) return 0.12 + 0.3 * smooth((f - BEAT.cloud) / 10); if (id === 10) return 0.35 * (1 - labDim(f)); if (id === 11) return 0.1; if (id === 14 || id === 15) return 0.08; if (id === 17) return 0.1 * (1 - lampAt(f)); return 0; };
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "home";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad); blow = the wind in hair, hood and hem (0..1, to screen-left) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number; press: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "home", blow: 0, wet: 0, press: 0, ...o });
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
/** the wind of the ride 0..1 */
const windK = (f: number) => clamp01(speedAt(f) / 0.9);

const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id, br = 0.008 * Math.sin(f * 0.3); o.sq = br; if (SHOTS[id - 1].place === "raft") o.blow = windK(f) * (id === 2 || id === 14 ? 0.55 : 1);
  if (id === 1) { // CLONK: it is complete! ... and off they go: he is thrown back, then he leans into it, glued to the next one
    const g = smooth((f - BEAT.grin) / 3), w = smooth((f - 12) / 6); o.turn = T(f, [[0, -0.42], [3, -0.42], [7, -0.1], [13, -0.16], [18, 0.22], [26, 0.26]]); o.look = [T(f, [[0, -0.85], [3, -0.8], [7, 0], [14, 0.1], [18, 0.6], [26, 0.65]]), T(f, [[0, -0.4], [3, -0.35], [6, 0], [26, -0.05]])];
    o.eyeK = T(f, [[0, 0.75], [2, 0.9], [6, 0.35], [9, 0.9], [16, 0.5], [26, 0.55]]); o.pupil = 0.8 + 0.2 * g; o.mouth = f < 3 ? "o" : f >= 7 && f < 12 ? "o" : "grin"; o.mk = f < 3 ? 0.5 : 0.95; o.brow = 12; o.sq += ring(f, 0, -0.045, 3, 1.1) + 0.03 * win(f, 3, 8, 2, 2); o.lean = T(f, [[5, 0], [6, 0.02], [10, -0.13], [14, -0.1], [20, 0.03], [26, 0.035]]); o.tilt = -0.05 + 0.02 * Math.sin(f * 1.3) * w; o.hop = 0.05 * Math.max(0, Math.sin(clamp01(f / 5) * Math.PI)); o.aR = o.aL = [0.02 * w, 0.03 * win(f, 6, 16, 3, 5)]; o.blush = 1; return o;
  }
  if (id === 2) { // the wind of his life
    const g = win(f, 49, 60, 4, 4); o.eyeK = 0.62 + 0.08 * Math.sin(f * 0.8); o.mouth = "grin"; o.mk = 1; o.brow = 13; o.look = [T(f, [[26, 0], [36, 0], [39, 0.75], [46, 0.75], [49, 0]]), 0.02]; o.turn = T(f, [[26, 0], [36, 0], [40, 0.3], [46, 0.3], [50, 0]]); o.sq += 0.012 * Math.sin(f * 1.7); o.tilt = 0.05 * Math.sin(f * 0.42); o.lean = 0.03 * Math.sin(f * 0.42 + 0.7); o.fly = 1; o.pitch = -0.06; o.blush = 1.1; o.aR = o.aL = [0.025, 0.012 * Math.sin(f)]; for (const [F] of GATES) { const u = win(f, F - 4, F + 1, 4, 2); if (f > F - 5 && f < F + 12) { o.sq += -0.13 * u + 0.05 * win(f, F + 2, F + 6, 2, 3); o.brow -= 16 * u; o.look = [o.look[0], o.look[1] - 0.8 * win(f, F - 6, F - 2, 2, 2)]; o.shrug += 0.03 * u; if (f > F - 2 && f < F + 2) { o.mouth = "o"; o.mk = 0.5; } } } o.happy = 0 * g; return o;
  }
  if (id === 3) { // the sun is gone?! ... and suddenly everything is very quiet, and he is very, very tired
    const L = BEAT.still, k = smooth((f - L) / 4), d = win(f, BEAT.sunDrop, 84, 3, 6); o.fly = 0.5 * (1 - smooth((f - 66) / 16)); o.blow = windK(f); o.mouth = f < 60 ? "grin" : f < L ? "o" : f < 96 ? "flat" : "wobble"; o.mk = f < L ? 0.5 : 1; o.eyeK = 0.6 * d + 0.1 - 0.35 * k; o.brow = 12 * (1 - k) - 1; o.worry = 7 * k; o.pupil = 1 - 0.25 * k;
    o.look = [T(f, [[57, -0.1], [61, -0.75], [66, -0.8], [70, -0.4], [80, -0.3], [L, 0], [92, 0], [96, 0.0]]), T(f, [[57, 0], [61, -0.5], [66, 0.3], [72, -0.85], [82, -0.9], [L + 2, 0.1]])]; o.turn = T(f, [[57, 0.1], [62, -0.32], [70, -0.3], [80, -0.14], [L, 0]]); o.pitch = T(f, [[57, 0], [70, -0.2], [82, -0.2], [L + 1, 0.12]]);
    const nod = win(f, 96, 104, 4, 2); lids(o, 0.56 * k + 0.34 * nod); o.wide = 0.9 - 0.1 * k; o.sq += ring(f, L, -0.075, 4, 0.85) - 0.02 * k; o.shrug = -0.01 * k; o.tilt = 0.06 * k + 0.05 * nod; o.lean = T(f, [[57, 0.03], [70, 0.03], [80, 0.1], [L, 0.06], [90, -0.02], [105, 0]]); o.blush = 1 - 0.5 * k; return o;
  }
  if (id === 4) { // his whole body says STOP
    const a = smooth((f - BEAT.go1) / 7) * (1 - smooth((f - BEAT.stop - 1) / 4)), b = win(f, BEAT.proud - 1, BEAT.go2 + 1, 3, 1), c = smooth((f - BEAT.go2) / 4); o.lean = -0.25 * a + 0.05 * win(f, 128, 134, 2, 4) - 0.2 * whip(f, BEAT.go2 + 0.5, 6, 0.1, 0.14); o.bend = -0.12 * a - 0.1 * c; o.sq += -0.06 * a + 0.03 * b + 0.02 * Math.sin(f * 2.3) * a - 0.02 * c;
    o.brow = -9 * a + 9 * b + 17 * c; o.worry = 5 * a + 6 * c; o.eyeK = 0.25 + 0.85 * c; o.pupil = 1 - 0.4 * c; o.mouth = f < BEAT.proud - 1 ? "wobble" : f < BEAT.go2 + 1 ? "grin" : "o"; o.mk = 1; if (f < 108) { o.mouth = "flat"; } lids(o, 0.5 * (1 - smooth((f - 106) / 3)) + 0.12 * a); o.happy = f >= 131 && f < BEAT.go2 ? 1 : 0; o.cheek = 0.35 * a;
    o.turn = T(f, [[105, 0], [110, 0.34], [126, 0.36], [130, 0], [137, 0.05], [141, 0.3], [150, 0.3]]); o.look = [T(f, [[105, 0], [109, 0.8], [126, 0.8], [130, 0]]), 0.05]; o.lR = [-0.04 * a - 0.03 * c, 0]; o.lL = [0.07 * a + 0.06 * c, 0.05 * a + 0.055 * c]; o.aR = o.aL = [0.03 * a + 0.05 * c, 0.02 * a + 0.05 * c]; o.tilt = -0.05 * a - 0.07 * c; o.pitch = -0.1 * c; return o;
  }
  if (id === 5) { // only the screen is left
    const k = smooth((f - BEAT.cloud) / 8); o.turn = T(f, [[150, 0.2], [154, 0.1], [162, -0.45]]); o.look = [T(f, [[150, 0.4], [155, 0.1], [161, -0.95]]), T(f, [[150, 0], [156, -0.6], [162, 0.25]])]; o.eyeK = 0.5 + 0.15 * k; o.brow = 10; o.worry = 8 * k; o.mouth = f < 160 ? "o" : "wobble"; o.mk = 0.7; o.lean = T(f, [[150, -0.1], [158, 0], [168, -0.05]]); o.sq += 0.02 * Math.sin(f * 1.5) * k * (1 - smooth((f - 160) / 8)); return o;
  }
  if (id === 14) { // hours later: tiny tired eyes, wide open
    o.fly = 0.9; const sag = win(f, 508, 516, 3, 2); lids(o, 0.34 + 0.5 * sag); o.eyeK = 0.45 * (1 - sag); o.pupil = 0.7; o.cross = 0.15; o.brow = 4; o.worry = 7; o.mouth = "crook"; o.mk = 1; o.tilt = 0.05 * Math.sin(f * 0.5) + 0.1 * sag; o.lean = 0.025 * Math.sin(f * 0.5 + 0.8); o.pitch = -0.04 + 0.2 * sag; o.sq += 0.012 * Math.sin(f * 1.7) + ring(f, 516, 0.04, 3, 0.9); o.aR = o.aL = [0.025, 0.012 * Math.sin(f)]; return o;
  }
  if (id === 15) { // NOT NOW! ... and over there it glows
    const L = BEAT.edge, k = smooth((f - L + 4) / 4), m = smooth((f - BEAT.face - 1) / 5); o.lean = T(f, [[526, 0], [531, -0.05], [L, 0.2], [L + 4, 0.12], [L + 9, -0.05], [552, 0.02], [562, 0.03], [575, 0.035]]); o.eyeK = 0.6 + 0.5 * k; o.pupil = 1 - 0.4 * k * (1 - m); o.brow = 16; o.worry = 8 * k; o.mouth = f < BEAT.face ? "o" : "wobble"; o.mk = 0.9; o.turn = T(f, [[526, 0.2], [L, 0.1], [548, 0.05], [BEAT.face, 0.05], [561, 0.4], [575, 0.42]]); o.look = [T(f, [[526, 0.4], [L, 0.35], [L + 3, 0.5], [548, 0], [557, 0], [561, 0.85], [575, 0.9]]), T(f, [[L - 1, 0.1], [L + 3, 0.7], [548, 0.1], [556, 0.05], [561, -0.1]])];
    o.sq += ring(f, L, 0.05, 4, 0.8) + 0.015 * Math.sin(f * 1.8) * m; o.tilt = 0.05 * m; o.wet = 0.9 * m; o.hop = 0.04 * Math.max(0, Math.sin(clamp01((f - L) / 6) * Math.PI)); o.aR = o.aL = [0.04 * k * (1 - m), 0.05 * k * (1 - m)]; return o;
  }
  if (id === 16) { // the end ... the middle
    const e = BEAT.end, m = smooth((f - BEAT.middle) / 3), s = win(f, e, BEAT.rew + 6, 3, 3), v = f < e ? 1 - smooth((f - 588) / 8) : 0; o.blow = 0.6 * v; o.eyeK = 0.5 + 0.55 * s - 0.2 * m; o.brow = 8 + 8 * s; o.worry = 8 * s; o.mouth = f < e - 2 ? "grin" : m > 0.4 ? "grin" : "o"; o.mk = 1; o.lean = T(f, [[575, 0.04], [588, -0.02], [e, 0.16], [e + 7, -0.04], [BEAT.rew + 4, 0.1], [BEAT.middle, -0.08], [BEAT.middle + 6, 0]]); o.look = [T(f, [[575, 0.5], [e, 0.6], [e + 5, -0.4], [BEAT.rew + 2, -0.5], [BEAT.middle, -0.5]]), 0]; o.turn = T(f, [[575, 0.2], [e, 0.2], [e + 5, 0], [BEAT.rew + 3, -0.24], [BEAT.middle + 2, 0]]); o.happy = f > BEAT.middle + 6 ? 1 : 0; o.blush = 1.1; o.pitch = -0.1 * m; o.pupil = 1 - 0.3 * s; return o;
  }
  // 17: bliss ... silence ... something is not right
  const b = 1 - smooth((f - BEAT.pop) / 2), k = clamp01((f - BEAT.pop) / 3), q = smooth((f - BEAT.turn) / 5), z = win(f, 676, 690, 5, 4);
  o.happy = 0; lids(o, f < 639 ? 0.2 : b); o.mouth = f < BEAT.pop ? "smile" : f < BEAT.slip ? "flat" : "o"; o.mk = f < BEAT.pop ? 1 : f < BEAT.slip ? 1 : 0.5; o.blush = 0.8 + 0.3 * b; o.sq = 0.016 * Math.sin((f - 636) * 0.21) * b + 0.03 * z + ring(f, BEAT.pop, 0.05, 4, 0.9); o.tilt = (0.07 * Math.sin((f - 636) * 0.105) + 0.0) * b + -0.02 * q; o.lean = 0.03 * Math.sin((f - 636) * 0.105 - 0.5) * b; o.pitch = -0.12 * b; o.brow = 5 * b + 13 * k; o.eyeK = T(f, [[BEAT.pop, 0], [BEAT.pop + 3, 0.95], [BEAT.turn, 0.6], [BEAT.slip, 0.55], [731, 0.75]]); o.pupil = 1 - 0.2 * k; o.shrug = 0.012 * z;
  o.turn = -0.42 * q; o.look = [-0.85 * smooth((f - BEAT.pop - 3) / 3), T(f, [[BEAT.pop, 0], [BEAT.turn, 0], [BEAT.turn + 4, -0.95], [BEAT.fall, -0.95], [731, -0.42]])]; if (f >= BEAT.fall) { o.sq += 0.02 * smooth((f - BEAT.fall) / 8); o.tilt -= 0.03 * smooth((f - BEAT.fall) / 8); } return o;
};
/** THE BEAVER: nothing moves in this face ... except for one eyelid */
const beavAct = (f: number): Pose => {
  const p = placeOf("beav", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; lids(o, 0.42); o.mouth = "flat"; o.brow = 0; o.sq = 0.008 * Math.sin(f * 0.25);
  if (id === 6) { const k = smooth((f - BEAT.hates + 1) / 3); lids(o, 0.34 * (1 - k) + 0.04 * k); o.turn = T(f, [[187, -0.2], [194, 0.1], [200, 0], [205, 0], [210, 0.55]]); o.look = [T(f, [[187, -0.6], [193, 0.3], [199, 0], [205, 0], [209, 0.95]]), T(f, [[187, -0.35], [198, -0.35], [201, 0], [205, 0], [209, -0.6]])]; o.eyeK = 0.45 * k; o.pupil = 1 - 0.35 * k; o.brow = 12 * k; for (const F of [BEAT.last1, BEAT.last2, BEAT.last3]) o.pitch += 0.4 * win(f, F, F + 5, 2, 2); return o; }
  // he turns away: body, head, everything ... only the pupils stay where they are
  const aw = smooth((f - BEAT.away) / 9) * (1 - whip(f, BEAT.back, 6, 0.08, 0.1)), tw = Math.max(lidEnv(f, BEAT.twitch, 1, 1, 2), lidEnv(f, BEAT.twitch + 5, 1, 1, 1), lidEnv(f, BEAT.twitch2, 1, 2, 1), lidEnv(f, 243, 1, 0, 1), lidEnv(f, 254, 1, 1, 1)); o.turn = 0.4 - 1.35 * aw; o.look = [0.9, -0.5]; lids(o, 0.1); o.lidR = 0.1 + 0.08 * aw; o.lidL = 0.1 + 0.55 * tw; o.bL = -5 * tw; o.brow = 3 + 5 * smooth((f - BEAT.back) / 4); o.eyeK = 0.25 + 0.35 * smooth((f - BEAT.back) / 4); o.pupil = 0.72; o.lean = -0.07 * aw + swing(f, BEAT.back + 5, 0.03, 4, 0.8); o.sq += 0.012 * Math.sin(f * 2.2) * (1 - aw) - 0.02 * tw; return o;
};
/** the three test people */
const testAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id, i = TESTERS.indexOf(w), ph = i * 1.7; o.sq = 0.008 * Math.sin(f * 0.26 + ph);
  if (id === 8) { const s = smooth((f - BEAT.stopped - i * 0.7) / 3), F = TASKS[i]; let y = 0.85; void y; o.look = [T(f, [[259, -0.7], [272 + 3 * i, -0.7], [277 + 3 * i, 0], [351, 0]]), T(f, [[259, 0], [274 + 3 * i, 0], [279 + 3 * i, 0.9], [330, 0.9], [335, 0.55], [342, 0.9], [346, 0.9], [350, 0]])]; o.pitch = 0.3 * smooth((f - 274 - 3 * i) / 5) - 0.12 * smooth((f - 344) / 5); o.mouth = s > 0.4 ? (f < 341 ? "o" : "frown") : f > 300 ? "grin" : "smile"; o.mk = s > 0.4 && f < 341 ? 0.6 : 1; o.brow = 7 + 7 * s - 17 * smooth((f - 341) / 5); o.eyeK = 0.2 + 0.7 * s - 0.5 * smooth((f - 341) / 5); o.sq += ring(f, BEAT.blind, 0.05, 4, 0.9); for (const [, , c] of F.slice(0, 2)) { o.sq += ring(f, c, -0.03, 3, 0.9); o.tilt += swing(f, c, 0.05 * (i % 2 ? 1 : -1), 5, 0.6); } o.tilt += 0.03 * Math.sin(f * 0.17 + ph) * (1 - s); return o; }
  if (id === 9) { const k = smooth((f - BEAT.stare - i * 1.5) / 5); lids(o, 0.3 + 0.12 * k); o.mouth = i === 1 ? "purse" : "frown"; o.mk = 1; o.brow = -10; o.look = [0.75 * (1 - k), T(f, [[351, 0.8], [356, 0.8], [360, 0]])]; o.turn = 0.35 * (1 - k); o.pitch = 0.1; o.cheek = 0.75 * win(f, 366 + i, 384, 3, 3); o.tilt = -0.04 * k * (i - 1); o.sq += 0.02 * win(f, 366 + i, 384, 3, 3); o.blush = 1; return o; }
  if (id === 11) { const a = whip(f, BEAT.peek + i, 4, 0.05, 0.05) * (1 - smooth((f - BEAT.peekBack - i) / 2)), k = whip(f, BEAT.look + i * 1.2, 5, 0.08, 0.06), c = smooth((f - BEAT.go + 5) / 4); o.look = [0.95 * Math.max(a, k), 0]; o.turn = 0.1 * a + 0.4 * k; o.eyeK = 0.25 + 0.45 * k; o.brow = 2 + 9 * k; o.mouth = f < BEAT.look ? "flat" : c > 0.5 ? "grin" : "wobble"; o.mk = 1; o.pitch = 0; o.lean = 0.02 * k + 0.035 * c; o.sq += 0.014 * Math.sin(f * 2.1 + ph) * k * (1 - c); return o; }
  // 12: BACK! and clack, clack, CLACK ... bliss
  const h = clamp01((f - 465) / 6), d = smooth((f - 470) / 3), bl = f >= BEAT.bliss + i; o.lean = 0.12 * (1 - d) + swing(f, 471, -0.05, 4, 0.8); o.turn = 0.4 * (1 - d); o.look = [0.6 * (1 - d), 0.85 * d]; o.pitch = 0.22 * d; o.eyeK = 0.7; o.brow = 11; o.mouth = "grin"; o.mk = 1; o.blush = 1.1; o.sq += 0.02 * h * 0; if (bl) { o.happy = 1; o.pitch = -0.16; o.tilt = 0.06 * (i - 1) + 0.03 * Math.sin(f * 0.7 + ph); o.sq += 0.02; } o.sq += ring(f, TASKS[i][2][2], -0.04, 3, 0.9); return o;
};
/** the scientist: the most innocent man in the world */
const sciAct = (f: number): Pose => {
  const p = placeOf("sci", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.mouth = "smile"; o.mk = 0.8; o.brow = 4; o.sq = 0.008 * Math.sin(f * 0.24);
  if (id === 8) { o.turn = T(f, [[259, 0], [268, 0], [274, 0.4]]); o.look = [T(f, [[259, 0], [266, 0], [270, 0.85]]), 0]; o.pitch = 0.45 * win(f, 262, 270, 3, 4); o.sq += -0.03 * win(f, 262, 270, 3, 4); return o; }
  if (id === 10) { const w = f >= BEAT.sciGo, k = clamp01((f - BEAT.sciGo) / 4); o.mouth = f < 388 ? "smile" : "purse"; o.look = [T(f, [[379, 0.6], [386, 0.6], [390, 0], [394, 0.6], [398, 0.3], [401, -0.9]]), T(f, [[379, 0.2], [388, 0], [392, -0.9], [420, -0.9]])]; o.turn = T(f, [[379, 0.2], [388, 0], [394, 0.1], [400, 0.1], [404, -0.4]]); o.brow = 12; o.pitch = -0.12 * smooth((f - 389) / 4); o.shrug = 0.03 * win(f, 389, 400, 3, 3); o.aR = o.aL = [0.02 * win(f, 389, 400, 3, 3), 0.02]; if (w || f < 388) { const s = Math.sin((f - (w ? BEAT.sciGo : 379)) * 0.8); o.lR = [-0.04 * k, 0.06 * Math.max(0, s)]; o.lL = [0.04 * k, 0.06 * Math.max(0, -s)]; o.lean = -0.035 * k; o.tilt = 0.04 * s; } return o; }
  // 13: his own wall
  const a = BEAT.nudge, n = win(f, a - 1, BEAT.straight + 2, 2, 4), b = f >= BEAT.straight + 1; o.look = [0.9, 0]; o.turn = 0.42; o.mouth = b ? "smile" : "flat"; o.mk = 1; o.brow = b ? 7 : 9; o.eyeK = b ? 0 : 0.6; o.lean = 0.07 * n; o.shL = 0.03 * n; if (b) { o.happy = 1; o.pitch = -0.14; o.turn = 0.12; o.sq += 0.025; } return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [34, 92, 101, 157, 566, 584, 706], sci: [264, 384, 397, 405], t1: [268, 291, 318, 372, 433], t2: [271, 306, 325, 369, 434], t3: [265, 296, 321, 375, 432], beav: [191, 202, 215] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "beav" ? beavAct(f) : who === "sci" ? sciAct(f) : testAct(who, f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};
/** the beaver on the TV screen: he stares at the hole; when the tile lands: bliss */
export const tvBeav = (f: number): Pose => { const o = P0([0, 0, 0]), id = shotAt(f).id; lids(o, 0.1); o.mouth = "flat"; if (id === 17) { o.look = [T(f, [[BEAT.tv, 0], [BEAT.tv + 4, 0], [BEAT.tv + 7, -0.15]]), T(f, [[BEAT.tv + 3, 0.1], [BEAT.tv + 7, -0.5]])]; o.turn = -0.05; o.pitch = -0.3 * smooth((f - BEAT.tv - 3) / 4); o.eyeK = 0.35; o.pupil = 0.75; o.brow = 6; o.lidL = 0.1 + 0.45 * Math.max(lidEnv(f, 709, 1, 1, 1), lidEnv(f, 724, 1, 1, 1)); return o; } const k = smooth((f - 1) / 2); o.look = [-0.15 * (1 - k), -0.5 + 0.5 * k]; o.pitch = -0.3 * (1 - k); o.eyeK = 0.35 * (1 - k); o.pupil = 0.75 + 0.25 * k; o.brow = 6 * (1 - k); if (f > 3) { o.happy = 1; o.pitch = -0.2; o.mouth = "smile"; } return o; };

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.183, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.054];
export const BUB_WIN: [number, number] = [643, 697], TELL_WIN: [number, number] = [668, 697];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened + 4, BEAT.labelsOff - 4, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 3, BEAT.labelsOff - 4, 4), bob: f > 674 && f < 688 ? Math.abs(Math.sin(((f - 674) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const CL_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  hoodie: "#5fe0b0", hoodieDk: "#1f9c96", hood: "#38bfa0", coral: "#ff6a5a", coralDk: "#c42a5a", turn: "#ffd23c",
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
const L0 = (x: number, y: number, z: number): V3 => at(LAB, x, y, z), H0 = (x: number, y: number, z: number): V3 => at(HALL, x, y, z), MP0 = (x: number, y: number): V3 => at(MAP, x, y, 0);
/** the picture of frame 731 = the picture of frame 0 */
const HOOK_CAM = (f: number, ease?: CK["ease"]): CK => FR(f, [0.1, 0, BZ], 1.36, 0.475, 40, 0, { cy: 1.2, ease });
/** the cliff picture stands on this point beside BEAN (the camera drifts back a little while the edge rushes in) */
const CLIFF_AT: V3 = [1.77, 0, BZ];
export const CAMS: Record<number, CK[]> = {
  1: [HOOK_CAM(0), HOOK_CAM(5, "lin"), FR(26, [0.13, 0, BZ], 1.36, 0.475, 40, 0, { cy: 1.2, ease: "push" })],
  2: [FR(26, [BX, 0, -0.02], 1.6, 0.45, 60, 90, { cy: 1.5 }), FR(57, [BX, 0, -0.02], 1.5, 0.45, 60, 90, { cy: 1.42, ease: "push" })],
  3: [FR(57, [BX + 0.02, 0, BZ], 1.62, 0.6, 52, 52, { cy: 0.95 }), FR(84, [BX - 0.05, 0, BZ], 1.6, 0.6, 52, 52, { cy: 0.95, ease: "lin" }), FR(105, [BX - 0.05, 0, BZ], 1.52, 0.6, 52, 52, { cy: 0.95, ease: "push" })],
  4: [FR(105, [BX + 0.06, 0, BZ], 1.75, 0.29, 48, -38, { cy: 1.25 }), FR(150, [BX + 0.05, 0, BZ], 1.68, 0.28, 48, -38, { cy: 1.25, ease: "push" })],
  5: [FR(150, [-0.03, 0, BZ], 1.72, 0.3, 40, 0, { cy: 1.05 }), FR(BEAT.dive, [-0.03, 0, BZ], 1.6, 0.3, 40, 0, { cy: 1.02, ease: "push" }), FR(187, [TV.x, 0, TV.z], 0.185, 0.5, 40, 0, { hy: TV.y, cy: TV.y, ease: "in" })],
  6: [FR(187, H0(0.05, 0, 0), 2.35, 0.525, 50, 0, { hy: 0.8, cy: 1.1 }), FR(204, H0(0.05, 0, 0), 2.3, 0.525, 50, 0, { hy: 0.8, cy: 1.1, ease: "push" }), FR(209, H0(0.02, 0, 0), 2.1, 0.535, 50, 0, { hy: 0.8, cy: 1.1, ease: "hit" }), FR(219, H0(0.02, 0, 0), 2.05, 0.535, 50, 0, { hy: 0.8, cy: 1.1, ease: "lin" })],
  7: [FR(219, H0(0.1, 0, 0.35), 1.64, 0.465, 66, 6, { hy: 0.8, cy: 0.98 }), FR(259, H0(0.06, 0, 0.35), 1.54, 0.465, 66, 6, { hy: 0.8, cy: 0.98, ease: "push" })],
  8: [FR(259, L0(-1.8, 0, 0.2), 1.72, 0.28, 40, 0, { cy: 1.2 }), FR(274, L0(-1.79, 0, 0.2), 1.68, 0.28, 40, 0, { cy: 1.2, ease: "lin" }), FR(281, L0(0, 0, FOLK_Z), 1.99, 0.33, 40, 0, { cy: 1.15, ease: "in" }), FR(351, L0(0, 0, FOLK_Z), 1.9, 0.33, 40, 0, { cy: 1.15, ease: "push" })],
  9: [FR(351, L0(0.02, 0, FOLK_Z), 1.92, 0.275, 44, 22, { cy: 1.25 }), FR(379, L0(0.02, 0, FOLK_Z), 1.86, 0.28, 44, 22, { cy: 1.25, ease: "push" })],
  10: [FR(379, L0(-2.52, 0, 0.75), 1.66, 0.28, 40, 6, { cy: 1.0 }), FR(428, L0(-2.52, 0, 0.75), 1.6, 0.28, 40, 6, { cy: 1.0, ease: "push" })],
  11: [FR(428, L0(WAIT[0], 0, -0.1), 1.92, 0.435, 40, 0, { cy: 1.15 }), FR(465, L0(WAIT[0], 0, -0.1), 1.84, 0.435, 40, 0, { cy: 1.15, ease: "push" })],
  12: [FR(465, L0(0, 0, FOLK_Z), 1.96, 0.33, 40, 0, { cy: 1.15 }), FR(489, L0(0, 0, FOLK_Z), 1.88, 0.33, 40, 0, { cy: 1.15, ease: "push" })],
  13: [FR(489, L0(3.02, 0, -0.36), 1.26, 0.48, 40, 0, { cy: 1.2 }), FR(502, L0(3.02, 0, -0.36), 1.22, 0.48, 40, 0, { cy: 1.2, ease: "push" })],
  14: [FR(502, [BX, 0, BZ - 0.06], 1.3, 0.48, 58, 74, { cy: 1.3 }), FR(526, [BX, 0, BZ - 0.06], 1.22, 0.48, 58, 74, { cy: 1.3, ease: "push" })],
  15: [FR(526, CLIFF_AT, 2.95, 0.335, 40, -34, { cy: 1.12 }), FR(BEAT.swoop - 2, CLIFF_AT, 2.86, 0.335, 40, -34, { cy: 1.12, ease: "lin" }), FR(BEAT.face, [BX + 0.97, 0, BZ], 1.48, 0.485, 64, -40, { cy: 1.3, ease: "in" }), FR(575, [BX + 0.97, 0, BZ], 1.45, 0.485, 64, -40, { cy: 1.3, ease: "push" })],
  16: [FR(575, MP0(-0.33, 0), 2.12, 0.675, 40, 0, { hy: MP.y, cy: 0.95 }), FR(636, MP0(-0.33, 0), 2.06, 0.675, 40, 0, { hy: MP.y, cy: 0.95, ease: "push" })],
  17: [FR(636, [0.1, 0, BZ], 1.42, 0.505, 40, 0, { cy: 1.2 }), FR(BEAT.push, [0.1, 0, BZ], 1.4, 0.5, 40, 0, { cy: 1.2, ease: "push" }), HOOK_CAM(716, "in"), HOOK_CAM(TOTAL, "lin")],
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
export const rollAt = (f: number): number => { const id = shotAt(f).id; if (id === 2 || id === 14) return 0.022 * Math.sin((f - (id === 2 ? 26 : 502)) * 0.32); return 0; };
/** the camera without bumps (before the cliff it stands still beside the TRACK: the raft shoots into the picture) */
export const camPlain = (id: number, f: number): Cam => { const c = camKey(CAMS[id], f); if (id === 15) { const d = -0.75 * (1 - smooth((f - 526) / (BEAT.edge - 526))); c.pos = at(c.pos, d, 0, 0); c.look = at(c.look, d, 0, 0); } if (id === 16) { let d = 0; for (let i = -3; i <= 3; i++) d += mapAt(f + i).x / 7; c.pos = at(c.pos, d, 0, 0); c.look = at(c.look, d, 0, 0); } return { ...c, roll: rollAt(f) }; };
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s && f < TOTAL) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = SHOTS[id - 1]; if (s.place === "map" || (id === 15 && f < BEAT.face)) return { cInf: 0, focus: at(s.place === "map" ? MAP : RAFT, 0, 1, 0) }; if (s.place === "hall") return { cInf: 0, focus: at(HALL, 0, 1, 0) };
  const w = inShot(id)[0], p = w ? placeOf(w, f) : undefined; return { cInf: 0.00012, focus: p ? at(p, 0, 1.28, 0) : [0, 1, 0] };
};
