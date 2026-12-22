// OWNER: lead. "Blocks" (THE GAME IS STILL PLAYING: after hours of a falling-block game you keep seeing the blocks: on shelves, in houses, in clouds. THE
// TWIST: people with amnesia played for days, could not recall the game, and some of them (3 of 5) still saw the falling blocks while falling
// asleep: Stickgold et al. 2000, Science 290: 350-353). Bean Stories short, timed to ~/blocks-short/voice/words.json (words.ts).
// TOTAL 654 frames (21.8 s); the mix is exactly MIX_SAMPLES = 1046400 samples at 48 kHz.
//
// THE PICTURE IDEA: NO thought bubble. The game takes over the WHOLE world. One shared table (BLOCKS / ROWS below) drives every falling thing:
// crates (hook, shop shelf, dream), a house, the clouds. Picture (props, fx, camera bumps) and sound (audio/build.py) read the SAME frames:
//   `node out/blocks/cues.mjs` prints LANDS + POPS + ROWS as JSON for audio/build.py.
// THE BLOCKS ARE OUR OWN: chunky glossy round-cornered grocery crates in STRAIGHT runs of 1, 2 or 3 (+ one GIANT 2 x 2 crate), stamped star /
// leaf / drop / moon. Never L / T / S / Z pieces, never four in a row, no grid playfield, no known game's colours, name or music.
//
// PLACES (metres, world): TOWN (0,0,0): BEAN's spot = the origin; the houses row behind him (-z), the grocery on the screen-left (x -5.2), the
//   block clouds far up (-z). LAB (80,0,0): the day room (local x -2.2..1.9) and THE SLEEP CORNER (local x 4 = SLEEP). THE DREAM has no place of
//   its own: it is what is left when the town sinks away (shot 1, meltAt) or the sleep corner's wall falls open (shot 4, wallOpenAt); its
//   origin is dreamO(id).
// SAFETY + the gates G1-G7: see BLOCKS_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 654;
export const MIX_SAMPLES = 1046400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const TOWN: V3 = [0, 0, 0];
export const LAB: V3 = [80, 0, 0];
/** THE SLEEP CORNER's origin (world) = PAL's spot in shot 4 = the dream's origin in shots 4 + 5 */
export const SLEEP: V3 = [84, 0, 0];

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): PLAYING yellow, fully visible on frame 0, punches on "playing" 14 */
export const HOOK_LINES = ["THE GAME", "IS STILL", "*PLAYING*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.playing - 2];
/** captions hidden while the hook text is up */
export const CAP_OFF: [number, number] = [0, 76];
/** THE LOOP grid: 654 frames = 1046400 samples = 48 beats x 21800 samples EXACTLY (12 bars of 4/4, 132.11 BPM; beat = 13.625 frames) */
export const LOOP_N = 24;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat frames that are not in the block table (WF / WEF = the words) */
export const BEAT = {
  eyesShut: 9, melt0: 9, melt1: 32, oneEye: 51, cut1: 78, sunCover: 163, sunBack: 186, turn: WF.now, duskCrate: 226, cut2: 251,
  day1: 276, day2: 300, day3: 322, forgot: 340, newGame: WF.game, cut3: 384, dim: WF.asleep, wallOpen: WF.still, giant: WF.blocks2, cut4: 484,
  quiet: 505, wide: 522, palFit: 543, bigPop: WF.playing2, cut5: 564, bubble: WF.happened, tell: WF.tell, lastCrate: 624, loopBlink: 640, loopCut: 642, end: TOTAL,
} as const;

export type Look = "gold" | "dream" | "dusk" | "lab" | "night";
export type Place = "town" | "lab" | "sleep";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 78, look: "gold", place: "town", light: "golden" },     // THE HOOK: golden town -> the violet dream
  { id: 2, a: 78, b: 251, look: "gold", place: "town", light: "golden" },   // shelves -> houses -> clouds (one travelling move) -> the turn
  { id: 3, a: 251, b: 384, look: "lab", place: "lab", light: "golden" },    // DAY 1 / 2 / 3, NEW GAME?
  { id: 4, a: 384, b: 484, look: "lab", place: "sleep", light: "golden" },  // asleep -> the wall falls open -> THE GIANT CRATE
  { id: 5, a: 484, b: 564, look: "dream", place: "sleep", light: "golden" },// gone -> PAL fits the gap -> THE BIG POP
  { id: 6, a: 564, b: 654, look: "gold", place: "town", light: "golden" },  // HAPPENED TO YOU? + the last crate + THE LOOP
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (each has a visible cause) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["gold", "dream", BEAT.melt0, BEAT.melt1, "town"],   // BEAN shuts his eyes: the town sinks away
  ["gold", "dusk", 218, 236, "town"],                  // a cloud crate drops over the sun
  ["lab", "night", 400, 410, "sleep"],                 // the room light dims on "asleep"
  ["night", "dream", 441, 454, "sleep"],               // the wall falls open
];
export const CUTS = [78, 251, 276, 300, 322, 340, 360, 384, 484, 564, 642];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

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
/** a damped impact envelope: a at f0, decaying; 0 before */
export const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** an impact SQUASH: -a at f0, springing back through 0 (use as sq: < 0 = squash) */
export const jolt = (f: number, f0: number, a = 0.1, decay = 3.6) => (f < f0 ? 0 : -a * Math.exp(-(f - f0) / decay) * Math.cos((f - f0) * 0.85));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** true on the hook side of THE LOOP (shot 1, or the close-up run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : keys(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]])[0]);
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? keys(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]])[0] : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ---------------- the BODY CONTRACT (the shared limb / hand kits read these) ----------------
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06, TIPTOE_DY = 0.01, FIST_D = 0.11, HEART_D = 0.11;
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021, CHEST_WIN_D = 0.2;
export const STAND_HEAD_DY = BEAN_HEAD_Y;

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
/** THE GROCERY: PAL behind a chunky solid counter; the big outdoor shelf right behind + above his head (the "shelf" board stands on it) */
export const SHOP_X = -5.2, PAL_SHOP: V3 = [SHOP_X, 0, -1.2];
export const SHELF_Y = 1.72, SHELF_Z = -1.78, COUNTER_TOP = 0.8, COUNTER_Z = -0.72;
/** THE HOUSES ROW: u 2.6, five plots, the gap = plot 2 (x 0) */
export const HOUSE_U = 2.6, HOUSES_Z = -8;
/** THE CLOUDS: far up over the houses */
export const CLOUD_U = 11, CLOUD_Z = -60, CLOUD_Y = 32;
/** BEAN's spots */
export const BEAN_TOWN: V3 = [0, 0, 0], BEAN_END: V3 = [-0.46, 0, 0], PAL_END: V3 = [0.17, 0, -0.04];
/** THE LAB: day room */
export const BEAN_LAB: V3 = [79.6, 0, 0.06], PAL_LAB: V3 = [80.22, 0, 0];
/** THE GAME CABINET (base centre; w, h, d), its round screen (world centre, radius) + the two flat round buttons on its chunky panel */
/** (camera pass) CAB_K = its scale: the big round screen stands clear over PAL's head, between the two of them and the window */
export const CAB_K = 1.25, CABINET_C: V3 = [80.47, 0, -0.7], CABINET_SIZE: V3 = [0.84, 1.95, 0.6];
export const SCREEN_C: V3 = [CABINET_C[0] - 0.02 * CAB_K, 1.42 * CAB_K, CABINET_C[2] + 0.32 * CAB_K], SCREEN_R = 0.27;   // SCREEN_R = in cabinet units (x CAB_K in the world)
/** THE ROUND WINDOW of the day room (its picture = dayAt: sun / moon) */
export const LAB_WIN_C: V3 = [79.55, 2.02, -1.1], LAB_WIN_R = 0.36, LAB_BACK_Z = -1.1;
/** THE CUSHION WALL behind sleeping PAL (it falls open backward about its foot) */
export const CUSHION_Z = -0.42;
export const dreamO = (id: number): V3 => (id === 4 || id === 5 ? SLEEP : TOWN);
/** THE SUN disc: degrees right of straight ahead (-z) + elevation, seen from the lens (cheated per shot; the KEY LIGHT never moves) */
export const sunDeg = (id: number): [number, number, number] => (id === 1 ? [7.4, 10, 2.6] : id === 2 ? [11, 31, 4.6] : [0.6, 10.5, 2.4]);

// ================================================================ THE BLOCK TABLE ================================================================
export type Stamp = "star" | "leaf" | "drop" | "moon";
export type BKind = "crate" | "house" | "cloud";
export type BoardId = "hook" | "shelf" | "houses" | "clouds" | "wall" | "end";
/** a board = a grid of cells u wide / tall: cell (c, r) centre = o + ((c + .5) u, (r + .5) u, 0) */
export type Board = { u: number; o: V3; kind: BKind; from: number; to: number; dream?: boolean; wrap?: boolean };
export const WALL_U = 0.76;   // two rows = PAL's full height, cap included
export const BOARDS: Record<BoardId, Board> = {
  hook: { u: 0.36, o: [-1.08, 0, -0.5], kind: "crate", from: 0, to: 78, dream: true, wrap: true },               // c1 / c4 = beside his head
  shelf: { u: 0.3, o: [SHOP_X - 0.75, SHELF_Y, SHELF_Z], kind: "crate", from: 78, to: 142 },                     // c0-4; the slot = c3
  houses: { u: HOUSE_U, o: [-2.5 * HOUSE_U, 0, HOUSES_Z], kind: "house", from: 0, to: TOTAL },                   // c0-4; the gap = c2 (shot 2)
  clouds: { u: CLOUD_U, o: [-26.3, CLOUD_Y, CLOUD_Z], kind: "cloud", from: 78, to: 251 },                        // c0-4; the sun behind c3
  wall: { u: WALL_U, o: [SLEEP[0] - WALL_U / 2, 0, -1.9], kind: "crate", from: 441, to: 564, dream: true },                // c-3..3; THE GAP = c-1, rows 0-1 (screen-left of PAL)
  end: { u: 0.26, o: [0.625, 0, -0.44], kind: "crate", from: 564, to: BEAT.loopCut },                              // one stack beside PAL
};
/** one block: [c, r] = its lower-left cell, n = cells wide (1-3), h = cells tall (2 = the giant), col, stamp, spawn (starts falling), land (the
 *  impact frame = the thud), from (metres above its slot), kick (camera bump), after = its row drop after a pop (filled by ROWS). spawn < -60
 *  = already standing there. */
export type Block = { id: string; board: BoardId; c: number; r: number; n: number; h: number; col: string; stamp: Stamp; spawn: number; land: number; drop: number; kick: number };
const S0 = -999;
const B = (id: string, board: BoardId, c: number, r: number, n: number, col: string, stamp: Stamp, land = S0, fall = 12, drop = 2, kick = 0.3, h = 1): Block =>
  ({ id, board, c, r, n, h, col, stamp, spawn: land === S0 ? S0 : land - fall, land, drop, kick });
/** crate colours (candy-glossy; the stamp in cream) */
export const BC = { coral: "#ff6250", sun: "#ffb921", mint: "#25c79a", sky: "#3f9cff", plum: "#a85cf0", pink: "#ff72b0" };
export const BLOCKS: Block[] = [
  // ---- hook (loop-wrapped frames: < 0 = the end of the loop); they stack BESIDE him, never in front of him
  B("k0", "hook", 0, 0, 3, BC.plum, "moon"), B("k1", "hook", 3, 0, 3, BC.sky, "drop"), B("k2", "hook", 0, 1, 2, BC.mint, "leaf"), B("k3", "hook", 2, 1, 2, BC.pink, "star"), B("k4", "hook", 4, 1, 2, BC.sun, "moon"),
  B("h1", "hook", 1, 2, 1, BC.sun, "star", 7, 20, 2.1, 0.25), B("h2", "hook", 4, 2, 2, BC.coral, "leaf", 17, 22, 2.3, 0.3),
  B("h3", "hook", 0, 2, 1, BC.sky, "moon", 26, 14, 2.1, 0.2), B("h4", "hook", 0, 3, 2, BC.pink, "drop", 36, 14, 2.0, 0.5), B("h5", "hook", 4, 3, 1, BC.mint, "star", 43, 13, 2.0, 0.5),
  B("h6", "hook", 5, 3, 1, BC.plum, "leaf", 48, 13, 2.0, 0.2), B("h7", "hook", 1, 4, 1, BC.coral, "moon", 53, 12, 1.7, 0.6), B("h8", "hook", 4, 4, 2, BC.sun, "drop", WF.falling, 13, 1.7, 0.9), B("h9", "hook", 0, 4, 1, BC.mint, "leaf", 69, 12, 1.7, 0.3),
  // ---- the shop shelf (row 0 completes ON "shelves" 101, pops 110; row 1 drops 116)
  B("s0", "shelf", 0, 0, 2, BC.mint, "leaf"), B("s1", "shelf", 2, 0, 1, BC.sun, "star"), B("s2", "shelf", 4, 0, 1, BC.plum, "moon"),
  B("s4", "shelf", 0, 1, 2, BC.pink, "drop", WF.them, 10, 1.3, 0.35), B("s3", "shelf", 3, 0, 1, BC.coral, "star", WF.shelves, 11, 1.7, 0.6),
  // ---- the houses (the gap fills ON "houses" 128; the row glows + hops, it does not pop)
  B("o0", "houses", 0, 0, 1, "#ff7f6a", "star"), B("o1", "houses", 1, 0, 1, "#ffc53d", "leaf"), B("o2", "houses", 2, 0, 1, "#ff79b8", "moon", WF.houses, 13, 9, 1), B("o3", "houses", 3, 0, 1, "#36c9a8", "drop"), B("o4", "houses", 4, 0, 1, "#6d8bff", "star"),
  // ---- the clouds (the row clicks shut over the sun ON "clouds" 163, pops 186); q9 = the dusk crate over the sun (the turn)
  B("q0", "clouds", 0, 0, 2, "#fff0e0", "moon"), B("q4", "clouds", 4, 0, 1, "#fff0e0", "leaf"), B("q2", "clouds", 2, 0, 1, "#fff0e0", "drop", WF.in2, 11, 34, 0.3), B("q3", "clouds", 3, 0, 1, "#fff0e0", "star", WF.clouds, 12, 38, 0.6),
  B("q9", "clouds", 2, 0, 2, "#8f7fd6", "moon", BEAT.duskCrate, 13, 38, 0.7),
  // ---- THE WALL (shot 4 pours it; THE GAP at c1, rows 0-1 stays open: planted 454-484, filled by PAL 543)
  B("w0", "wall", 0, 0, 2, BC.coral, "leaf", 447, 9, 4, 0.5), B("w1", "wall", -3, 0, 2, BC.pink, "moon", 450, 9, 4, 0.4), B("w2", "wall", 2, 0, 2, BC.sky, "star", 452, 9, 4, 0.2),
  B("w3", "wall", -2, 1, 1, BC.sun, "star", 454, 9, 4, 0.4), B("w4", "wall", 1, 1, 3, BC.plum, "drop", 458, 9, 4, 0.5), B("w5", "wall", 0, 1, 1, BC.mint, "moon", 456, 9, 4, 0.2),
  B("wG", "wall", 1, 2, 2, BC.pink, "star", WF.blocks2, 11, 5, 1.6, 2), B("w6", "wall", -3, 1, 1, BC.coral, "drop", 465, 9, 4, 0.3), B("w7", "wall", -3, 2, 2, BC.mint, "leaf", 471, 10, 4, 0.6), B("w8", "wall", 3, 2, 2, BC.sky, "moon", 477, 10, 4, 0.5),
  // ---- the end: one small crate lands beside them with a boing
  B("e0", "end", 0, 0, 1, BC.plum, "moon"), B("e1", "end", 0, 1, 1, BC.mint, "leaf"), B("e2", "end", 0, 2, 1, BC.sky, "drop"), B("e3", "end", 0, 3, 1, BC.sun, "star", BEAT.lastCrate, 11, 1.9, 0.6),
];
/** THE ROWS: rows r of a board glow (from `glow`), squash-hop, then POP into round confetti on `pop` (null = only glow + hop: the houses);
 *  blocks above fall `rows.length` rows, landing on `resettle`. amp = confetti size (1 = the biggest). */
export type Row = { id: string; board: BoardId; rows: number[]; glow: number; pop: number | null; resettle: number; amp: number };
export const ROWS: Row[] = [
  { id: "shelf", board: "shelf", rows: [0], glow: 103, pop: 110, resettle: 116, amp: 0.5 },
  { id: "houses", board: "houses", rows: [0], glow: 131, pop: null, resettle: 0, amp: 0 },
  { id: "clouds", board: "clouds", rows: [0], glow: 168, pop: BEAT.sunBack, resettle: 0, amp: 0.7 },
  { id: "wall", board: "wall", rows: [0, 1], glow: BEAT.palFit, pop: BEAT.bigPop, resettle: 557, amp: 1 },
];
const rowOf = (b: Block) => ROWS.find((r) => r.board === b.board && r.rows.includes(b.r) && b.land < r.glow);
/** the block's clock: hook blocks run on loop-wrapped frames */
const clockOf = (b: Block, f: number) => (BOARDS[b.board].wrap ? (hookSide(f) ? wrapF(f) : NaN) : f);
/** THE LANDINGS, in order: every thud (frame, world point under the block, width, mass 0..1.6, note = its order on the board) */
export type Land = { f: number; id: string; board: BoardId; p: V3; w: number; kick: number; kind: BKind; after: boolean };
const cellP = (b: Block, r = b.r): V3 => { const q = BOARDS[b.board]; return [q.o[0] + (b.c + b.n / 2) * q.u, q.o[1] + r * q.u, q.o[2]]; };
/** shot 5: the giant dozes off with the memory (GIANT_OUT, a soft puff like the tokens'); w8 is out of the picture */
export const GIANT_OUT: number = WF.gone, GONE5 = new Set(["wG", "w8"]);
export const LANDS: Land[] = BLOCKS.flatMap((b) => {
  const q = BOARDS[b.board], out: Land[] = [];
  if (b.land !== S0) out.push({ f: b.land, id: b.id, board: b.board, p: cellP(b), w: b.n * q.u, kick: b.kick, kind: q.kind, after: false });
  const R = ROWS.find((x) => x.board === b.board && x.pop !== null && x.resettle > 0 && !x.rows.includes(b.r));
  if (R && b.land < (R.pop as number) && !GONE5.has(b.id)) out.push({ f: R.resettle, id: b.id, board: b.board, p: cellP(b, b.r - R.rows.length), w: b.n * q.u, kick: b.id === "w7" ? 0.9 : 0.2, kind: q.kind, after: true });
  return out;
}).sort((a, z) => a.f - z.f);
/** THE POPS: one entry per block of a popping row (fx: round confetti + puffs from p, w wide; audio: the sparkles) */
export const POPS = BLOCKS.flatMap((b) => { const R = rowOf(b), q = BOARDS[b.board]; if (!R || R.pop === null) return []; const p = cellP(b); return [{ f: R.pop, row: R.id, id: b.id, p: [p[0], p[1] + (q.u * b.h) / 2, p[2]] as V3, w: b.n * q.u, u: q.u, col: b.col, amp: R.amp }]; });

export type BState = { on: boolean; p: V3; sx: number; sy: number; rz: number; k: number; glow: number; sleepy: number; fall: number; jig: number };
/** THE ONE POSE FUNCTION of every block at frame f: p = its BASE centre (world), sx / sy squash about the base, rz a small tumble, k its pop
 *  scale, glow 0..1, sleepy 0..1 (the sleepy face shows: dream boards), fall 0..1 while falling, jig = the neighbours' jiggle (windows) */
export const blockAt = (b: Block, f0: number): BState => {
  const q = BOARDS[b.board], f = clockOf(b, f0), off: BState = { on: false, p: cellP(b), sx: 1, sy: 1, rz: 0, k: 1, glow: 0, sleepy: 0, fall: 0, jig: 0 };
  if (Number.isNaN(f) || (!q.wrap && (f0 < q.from || f0 >= q.to))) return off;
  // the gap house stands in the hook + the ending (it only falls in shot 2)
  const stands = b.board === "houses" && shotAt(f0).id !== 2;
  if (!stands && f < b.spawn) return off;
  const p = cellP(b);
  let sq = 0, rz = 0, fall = 0, k = 1, glow = 0, jig = 0;
  if (!stands && f < b.land) {
    // gravity (never linear), a soft stretch, a tiny tumble that straightens before the impact
    const u = (f - b.spawn) / (b.land - b.spawn); fall = 1;
    // (the hook's left column is tossed in from the side, under the watermark corner)
    const wl = b.board === "wall" && b.c <= -2, wr = b.board === "wall" && b.c === 0, sh = b.id === "s4", toss = wl || wr || sh || (b.board === "hook" && b.c < 2);
    // (nothing ever comes down over PAL's head or through the watermark corner: those are tossed in low from the side)
    if (toss) p[0] += (wr ? 2.2 : wl ? -2.2 : sh ? -1.7 : -0.85) * (1 - Math.pow(u, 1.6)); if (b.id === "wG") p[0] += 0.5 * (1 - Math.pow(u, 1.6));
    p[1] += (toss ? (wl ? 0.7 : wr ? 0.4 : sh ? 0.35 : 1.05) : b.drop) * (1 - Math.pow(u, 2.1)); sq = 0.12 * u; rz = (b.n > 1 ? 0.05 : 0.12) * (1 - u) * (hash2(b.c + 9, b.land) > 0.5 ? 1 : -1);
  } else if (!stands && b.land !== S0) sq = jolt(f, b.land, b.h > 1 ? 0.2 : 0.26, 3.4);
  // the neighbours JIGGLE: every other landing on this board shakes the blocks near it (a ripple outward)
  if (!fall) for (const L of LANDS) {
    if (L.board !== b.board || L.id === b.id || stands) continue;
    const d = Math.abs(L.p[0] - p[0]) / q.u, g = f - L.f - d * 0.7;
    if (g < 0 || g > 16) continue;
    const a = (0.05 + 0.08 * Math.min(1.4, L.kick)) * Math.exp(-g / 3.4) * Math.max(0.25, 1 - d * 0.22);
    sq -= a * Math.cos(g * 1.05); rz += 0.35 * a * Math.sin(g * 1.05) * Math.sign(p[0] - L.p[0] || 1); jig += a * 6;
  }
  const R = rowOf(b);
  if (R && !stands && f >= R.glow) {
    const cx = Math.abs(p[0] - (BOARDS[b.board].o[0] + 2.5 * q.u)) / q.u, g = f - R.glow - cx * 0.5;
    if (R.pop === null) { glow = k1(g, [[0, 0], [3, 1], [8, 0.8], [15, 0]]); if (g > 0 && g < 9) { p[1] += q.u * 0.12 * Math.sin((g / 9) * Math.PI); sq += 0.1 * Math.sin((g / 9) * Math.PI); } sq += jolt(g, 9, 0.12); }
    else {
      const n = R.pop - R.glow;
      glow = clamp01(g / Math.min(4, n)); if (f >= R.pop + 2) return off;
      // anticipation squash, a hop, then it swells + vanishes in 2 frames (the confetti takes over)
      const h = f - (R.pop - 4);
      if (h > 0) { sq += h < 2 ? -0.1 * h : 0.12; p[1] += q.u * 0.1 * Math.max(0, h - 1.5); }
      if (f >= R.pop) k = f < R.pop + 1 ? 1.12 : 1.18;
    }
  }
  // what stood above a popped row drops down (gravity again) + thuds
  const Q = ROWS.find((x) => x.board === b.board && x.pop !== null && x.resettle > 0 && !x.rows.includes(b.r));
  if (Q && f > (Q.pop as number) + 1 && b.land < (Q.pop as number)) {
    const u = clamp01((f - (Q.pop as number) - 1) / (Q.resettle - (Q.pop as number) - 1)); p[1] -= Q.rows.length * q.u * Math.pow(u, 2);
    sq += u < 1 ? 0.08 * u : jolt(f, Q.resettle, b.h > 1 ? 0.24 : 0.2);
  }
  if (GONE5.has(b.id) && f0 >= BEAT.cut4) { if (b.id === "w8" || f0 >= GIANT_OUT + 5) return off; k *= f0 < GIANT_OUT ? 1 + 0.06 * k1(f0, [[GIANT_OUT - 4, 0], [GIANT_OUT, 1]]) : 1.06 * (1 - smooth((f0 - GIANT_OUT) / 5)); }
  // the two standing block clouds roll in from the sides as the lens tips up (never behind the watermark on the way)
  if ((b.id === "q0" || b.id === "q4") && f0 < 200) p[0] += (b.id === "q0" ? -1 : 1) * 34 * (1 - k1(f0, [[146, 0], [156, 1]]));
  // the whole hook wall + the houses follow the melt (houses sink with the town)
  if (b.board === "houses") p[1] -= meltAt(f0 / FPS) * 7;
  const sleepy = b.board === "hook" ? dreamAt(f0 / FPS) : q.dream ? 1 : 0;
  return { on: true, p, sx: 1 - 0.7 * sq, sy: 1 + sq, rz, k: Math.max(0.01, k), glow, sleepy, fall, jig };
};
/** THE FAR RAIN of the dream (tiny far crates coming down ONE STEP PER BEAT with an ease + a settle: the game's pulse, loop-safe): n items */
export const RAIN_N = 26;
export const rainAt = (i: number, f: number): { p: V3; s: number; col: string; stamp: Stamp } => {
  const b = (loopF(f) * 48) / TOTAL, s = 0.5 + 0.7 * hash2(i, 3), z = -7 - 9 * hash2(i, 5), H = 12, i0 = Math.floor(b), e = clamp01((b - i0) * 2.6), step = i0 + (e < 1 ? e * e : 1 + 0.12 * Math.exp(-(b - i0 - 0.38) * 9) * Math.sin((b - i0) * 22));
  const y = (((H * hash2(i, 7) - step * 1) % H) + H) % H, xs = (hash2(i, 1) - 0.5) * (6 + Math.abs(z) * 0.75);
  return { p: [xs, y - 1.2, z], s, col: Object.values(BC)[i % 6], stamp: (["star", "leaf", "drop", "moon"] as Stamp[])[i % 4] };
};

// ---------------- story state (t = seconds) ----------------
/** THE MELT (0 = the golden town stands .. 1 = it has sunk away): shot 1 only */
export const meltAt = (t: number) => { const f = t * FPS; return f < 78 ? k1(f, [[BEAT.melt0, 0], [BEAT.melt1, 1]]) : 0; };
/** THE DREAM amount (sky, floor, moon, rain, sleepy faces) */
export const dreamAt = (t: number) => { const f = t * FPS; return f < 78 ? meltAt(t) : f < 441 ? 0 : f < 564 ? k1(f, [[441, 0], [452, 1]]) : 0; };
/** how much of the SUN disc a cloud crate hides (light follows): 1 at 163-186 (gold dims a touch), 1 again from 226 (the dusk turn) */
export const sunCoverAt = (t: number) => { const f = t * FPS; return shotAt(f).id !== 2 ? 0 : Math.max(k1(f, [[159, 0], [163, 1], [186, 1], [190, 0]]), k1(f, [[221, 0], [226, 1]])); };
/** THE LAB's days: day 0 (intro) .. 3; label = the DAY n label; night = the round window's picture (0 = a sunny sky, 1 = a moon): it changes on
 *  every jump and again half way through each day (the visible passage of time) */
export const dayAt = (t: number) => {
  const f = t * FPS, day = f < BEAT.day1 ? 0 : f < BEAT.day2 ? 1 : f < BEAT.day3 ? 2 : 3;
  const night = f < 251 || f >= 384 ? 0 : k1(f, [[288, 0], [294, 1], [299.9, 1], [300, 0], [312, 0], [317, 1], [321.9, 1], [322, 0], [331, 0], [336, 1], [339.9, 1], [340, 0.2]]);
  return { day, night };
};
/** THE CABINET: glow (the screen light 0..1), boing (a happy squash when PAL hops up to it), step (the mini game's step counter) */
export const cabinetAt = (t: number) => { const f = t * FPS; let boing = 0; for (const d of [BEAT.day1 + 7, BEAT.day2 + 7, BEAT.day3 + 7, WF.game]) boing += jolt(f, d, 0.07); return { glow: f >= WF.game && f < 384 ? 1.4 : 1, boing, step: f / 7 }; };
/** the room light going down on "asleep" 402 (0..1) */
export const dimAt = (t: number) => k1(t * FPS, [[400, 0], [408, 1]]);
/** THE WALL FALLS OPEN 441-453: k (0..1 the cushion wall's fall about its foot, eased like a heavy door), gone (it has sunk out of sight) */
export const wallOpenAt = (t: number) => { const f = t * FPS; if (f < 441) return { k: 0, gone: 0 }; const u = clamp01((f - 441) / 9); return { k: Math.pow(u, 2.2), gone: k1(f, [[449, 0], [456, 0.06], [460, 0.16], [463, 1]]) }; };
/** THE MEMORY GOES (shot 5): the cabinet + the three day tokens float in the dream round PAL and leave ONE BY ONE as soft round puffs */
export type Mem = "day1" | "day2" | "day3" | "cabinet";
export const MEMS: { id: Mem; p: V3; s: number; out: number }[] = [
  { id: "day1", p: at(SLEEP, -0.7, 2.14, -0.5), s: 0.17, out: 489 }, { id: "day2", p: at(SLEEP, -0.32, 2.36, -0.5), s: 0.17, out: 494 }, { id: "day3", p: at(SLEEP, 0.08, 2.22, -0.5), s: 0.17, out: 499 },
  { id: "cabinet", p: at(SLEEP, 0.66, 0.5, -0.7), s: 0.62, out: WF.gone },
];
/** THE FORGETTING (PAL's single, 340-360): the three day badges float over the game and puff away one by one on "forgot the" */
export const FORGETS: { p: V3; out: number }[] = [{ p: [79.99, 1.95, -0.2], out: 346 }, { p: [80.4, 2.02, -0.2], out: 352 }, { p: [80.79, 1.95, -0.2], out: 357 }];
export const forgetAt = (i: number, f: number) => { const m = FORGETS[i]; if (f < 340 || f >= Math.min(360, m.out + 4)) return { k: 0, bob: 0 }; return { k: (f < m.out ? 1 + 0.12 * k1(f, [[m.out - 3, 0], [m.out, 1]]) : 1.12 * (1 - smooth((f - m.out) / 4))) * 0.8, bob: 0.025 * Math.sin(f * 0.2 + i * 1.7) }; };
export const memAt = (i: number, t: number) => { const f = t * FPS, m = MEMS[i]; if (f < 484 || f >= m.out + 5) return { k: 0, bob: 0 }; return { k: f < m.out ? 1 + 0.12 * k1(f, [[m.out - 4, 0], [m.out, 1]]) : 1.12 * (1 - smooth((f - m.out) / 5)), bob: 0.03 * Math.sin(f * 0.16 + i * 1.7) }; };
/** THE EDGE GLOW (ov_fx): gold 0..1 on the row pops (strongest 549) */
export const glowAt = (t: number) => { const f = t * FPS; let g = 0; for (const R of ROWS) if (R.pop !== null) g = Math.max(g, R.amp * k1(f, [[R.pop - 1, 0], [R.pop + 1, 1], [R.pop + 4, 0.8], [R.pop + 14, 0]])); return { gold: g }; };

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this) ----------------
export type Who = "bean" | "pal";
export type Sitter = Who;
export type Costume = "town" | "grocer" | "labcoat" | "day" | "pyjama";
export type MouthK = "smile" | "grin" | "o" | "flat" | "sleep" | "wobble";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the feet); lean (rad, whole body about the feet, + = screen-right);
 *  turn (-1..1 head + face, + = screen-right); tilt (rad head); lidL / lidR (0 open .. 1 shut; L = screen-left eye); look [x, y] (y + = down);
 *  wide 0..1; brow (up +, px); mouth + mk; blush; tired 0..1 (hair, eye bags, slump); cap (the nightcap) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; mouth: MouthK; mk: number; blush: number; tired: number; cap: boolean; costume: Costume };
const P0 = (p: V3, costume: Costume): Pose => ({ on: true, p, hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.05], wide: 0, brow: 0, mouth: "smile", mk: 0.5, blush: 0.4, tired: 0, cap: false, costume });
const OFF: Pose = { ...P0([0, -50, 0], "town"), on: false };
/** a HOP: anticipation squash from f0 - 4, the arc f0 .. f0 + n (h metres), a landing squash */
const hop = (f: number, f0: number, h = 0.12, n = 9) => {
  if (f < f0 - 4) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.09 * smooth((f - f0 + 4) / 4) };
  if (f < f0 + n) { const u = (f - f0) / n; return { y: 4 * h * u * (1 - u), sq: 0.09 * Math.cos(u * Math.PI) ** 2 }; }
  return { y: 0, sq: jolt(f, f0 + n, 0.12) };
};
const addHop = (o: Pose, f: number, f0: number, h?: number, n?: number) => { const q = hop(f, f0, h, n); o.hop += q.y; o.sq += q.sq; };
const blinks = (f: number, ps: number[]) => { let b = 0; for (const p of ps) b = Math.max(b, lidEnv(f, p)); return b; };
/** BEAN in the hook, on the loop-wrapped clock w (-12 .. 78): the eyes open on the loop cut, shut on "stop", ONE eye opens 51, both WIDE 59 */
const hookBean = (w: number): Pose => {
  const o = P0(BEAN_TOWN, "town"), one = k1(w, [[50, 0], [53, 1]]), both = k1(w, [[58, 0], [60, 1]]), shut = k1(w, [[-12, 1], [-8, 0], [6, 0], [9, 1]]);
  o.lidR = shut * (1 - 0.72 * one) * (1 - both); o.lidL = shut * (1 - both);
  o.look = [k1(w, [[-12, 0], [50, 0], [54, 0.95], [58, 0.95], [60, -0.9], [66, -0.9], [69, 0]]), k1(w, [[-12, 0.05], [2, 0.05], [59, 0], [69, 0.05]])];
  o.turn = k1(w, [[-12, 0.1], [0, 0.18], [8, 0], [50, 0], [55, 0.45], [58, 0.45], [61, -0.55], [66, -0.5], [70, 0]]);
  o.tilt = k1(w, [[-12, -0.05], [0, -0.03], [12, 0.05], [34, -0.02], [50, 0], [55, 0.07], [61, -0.07], [70, 0]]);
  o.wide = both; o.brow = 10 * one + 14 * both - 8 * k1(w, [[34, 0], [37, 1], [50, 1], [53, 0]]);
  o.mouth = both > 0.4 ? "o" : w > 33 ? "flat" : "smile"; o.mk = both > 0.4 ? 0.45 : 0.6;
  // every thud shoves him a little (squash + a lean away from it)
  for (const [f0, a, s] of [[36, 0.05, 1], [43, 0.05, -1], [53, 0.06, 1], [59, 0.1, -1], [69, 0.03, 1]]) { o.sq += jolt(w, f0, a); o.lean += 0.35 * a * s * wob(w, f0, 1, 5); }
  o.lean += k1(w, [[-12, 0.02], [14, -0.02], [34, 0.015], [58, 0], [62, 0.05], [70, 0]]);
  return o;
};
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, id = shotAt(f).id, bean = who === "bean", br = 0.008 * cycSin(f, 1, bean ? 0 : 0.4);
  let o: Pose = OFF;
  if (id === 1 || f >= BEAT.loopCut) { if (!bean) return OFF; o = hookBean(wrapF(f)); }
  else if (id === 2) {
    if (bean) {
      if (f < 142) return OFF;
      o = P0(BEAN_TOWN, "town");
      const g = k1(f, [[148, 0.2], [170, 0.7], [186, 1]]);
      o.mouth = f < 214 ? "grin" : f < 236 ? "o" : "flat"; o.mk = f < 214 ? g : f < 236 ? 0.5 : 0.6;
      o.look = [k1(f, [[148, 0.1], [154, 0.2], [159, 0.75], [186, 0.6], [198, 0], [212, 0], [217, 0.8], [232, 0.8], [237, 0]]), k1(f, [[148, -1], [194, -1], [200, 0.05], [212, 0.05], [217, -1], [232, -1], [237, 0.05]])];
      o.wide = k1(f, [[150, 0.3], [163, 0.6], [186, 0.9], [198, 0.3], [214, 0.3], [226, 1], [236, 0.5]]); o.brow = k1(f, [[148, 4], [163, 9], [198, 3], [217, 3], [226, 14], [234, 14], [239, 10]]);
      o.turn = k1(f, [[148, 0.1], [160, 0.35], [198, 0], [213, 0], [218, 0.4], [232, 0.4], [238, 0]]); o.tilt = k1(f, [[148, -0.04], [163, 0.06], [186, -0.05], [200, 0.06], [214, 0], [226, 0.05], [240, -0.09]]);
      o.sq += jolt(f, 156, 0.05) + jolt(f, 163, 0.07) + jolt(f, 226, 0.1); addHop(o, f, 188, 0.14, 10); addHop(o, f, 201, 0.07, 8);
      o.lean = k1(f, [[148, 0], [163, 0.03], [200, -0.03], [218, 0.03], [240, -0.04]]); o.blush = 0.4 + 0.5 * g * (f < 214 ? 1 : 0);
    } else {
      if (f >= 134) return OFF;
      o = P0(PAL_SHOP, "grocer");
      // proud of his full shelf -> it completes -> it POPS -> gone: the deadpan look into the lens
      o.mouth = f < 104 ? "grin" : f < 119 ? "o" : "wobble"; o.mk = f < 104 ? 0.7 : 0.7;
      o.look = [k1(f, [[78, 0], [84, -0.3], [92, 0.6], [112, 0], [119, 0]]), k1(f, [[78, 0.05], [83, -1], [112, -1], [117, 0.1]])]; o.wide = k1(f, [[84, 0.1], [89, 0.5], [101, 0.8], [110, 1], [118, 0.5]]);
      o.brow = k1(f, [[78, 2], [89, 8], [101, 12], [110, 16], [120, 8]]); o.turn = k1(f, [[78, 0], [85, -0.3], [93, 0.35], [111, 0], [122, 0.1]]); o.tilt = k1(f, [[78, 0], [86, -0.06], [95, 0.06], [110, 0], [120, 0.08]]);
      addHop(o, f, 82, 0.05, 6); o.sq += jolt(f, 89, 0.04) + jolt(f, 101, 0.07) + 0.08 * k1(f, [[108, 0], [111, 1], [114, 1], [119, 0]]) - 0.07 * k1(f, [[116, 0], [121, 1]]); o.lean = k1(f, [[78, 0], [90, -0.02], [101, 0.03], [122, 0]]);
    }
  } else if (id === 3) {
    const D = dayAt(t).day, d0 = [251, BEAT.day1, BEAT.day2, BEAT.day3][D], g = f - d0;
    if (bean) {
      if (f >= BEAT.forgot && f < 360) return OFF;   // PAL's single: BEAN is out of frame (no stray sleeve at the edge)
      o = P0(BEAN_LAB, "labcoat"); o.tired = [0, 0.05, 0.55, 1][D]; const T = o.tired;
      if (D === 0) { o.mouth = "grin"; o.mk = 0.7; addHop(o, f, 254, 0.09, 8); o.look = [k1(f, [[258, 0], [263, 0.8]]), 0]; o.turn = k1(f, [[258, 0], [264, 0.4]]); o.brow = 6; o.lean = k1(f, [[258, 0], [266, 0.05]]); }
      else if (f < BEAT.forgot) {
        o.lidL = o.lidR = 0.62 * T + 0.38 * T * lidEnv(f, d0 + 14, 3, 3, 3); o.mouth = T < 0.2 ? "smile" : T < 0.8 ? "flat" : "wobble"; o.mk = 0.6;
        o.look = [k1(g, [[0, 0], [7, 0.9]]), 0.1 + 0.3 * T]; o.turn = k1(g, [[0, 0], [8, 0.4]]); o.brow = 6 - 10 * T; o.sq = -0.075 * T + jolt(g, 8, 0.05); o.lean = -0.05 * T * k1(g, [[6, 0], [18, 1]]); o.tilt = -0.1 * T;
      } else {
        // 340-383: he watches PAL turn to the cabinet as if for the first time, then THE DEADPAN LOOK into the lens (369), a slow blink 377
        o.tired = 1; o.lidL = o.lidR = 0.5 + 0.5 * lidEnv(f, 377, 3, 2, 3); o.mouth = "flat"; o.look = [k1(f, [[340, 0.9], [368, 0.9], [373, 0]]), 0.05]; o.turn = k1(f, [[340, 0.4], [368, 0.4], [373, 0]]); o.brow = k1(f, [[340, -3], [368, -3], [374, 6]]);
        o.sq = -0.06 + jolt(f, 369, 0.05) - 0.03 * k1(f, [[374, 0], [382, 1]]); o.tilt = k1(f, [[366, -0.04], [375, 0.05]]);
      }
    } else {
      o = P0(PAL_LAB, "day");
      if (D === 0) { o.mouth = "smile"; o.mk = 0.6; o.look = [k1(f, [[256, 0], [262, 0.8], [270, 0]]), 0]; o.turn = k1(f, [[256, 0], [263, 0.4], [271, 0]]); addHop(o, f, 263, 0.06, 7); o.tilt = k1(f, [[251, 0.05], [263, -0.05]]); }
      else if (f < BEAT.forgot) {
        // EXACTLY the same delighted "first time ever!" every day: a hop up to the cabinet, wide eyes, the "o", then the happy bounce
        const h = g < 7 ? { y: 0.08 * (1 - (g / 7) ** 2), sq: 0.08 * (1 - g / 7) } : { y: 0, sq: jolt(g, 7, 0.17) };
        o.hop = h.y; o.sq = h.sq; o.p = at(PAL_LAB, -0.05 * (1 - smooth(g / 7)), 0, 0); addHop(o, g, 17, 0.06, 6);
        o.wide = k1(g, [[4, 0.4], [8, 1], [15, 1], [20, 0.4]]); o.brow = 6 + 10 * o.wide; o.mouth = g > 6 && g < 15 ? "o" : "grin"; o.mk = 0.8; o.turn = k1(g, [[0, 0.1], [7, 0.55]]); o.look = [k1(g, [[0, 0.3], [7, 0.95]]), 0]; o.blush = 0.9; o.lean = k1(g, [[4, 0], [10, 0.05]]);
      } else {
        // "forgot the whole game": a sunny blank look into the lens, eyes wandering up, then he NOTICES the cabinet: delighted, all over again
        const n = k1(f, [[361, 0], [367, 1]]);
        o.look = [k1(f, [[340, 0], [345, 0], [350, -0.6], [355, 0.3], [359, 0], [364, 0.95]]), k1(f, [[344, 0.05], [349, -0.9], [355, -0.8], [359, 0.05]])]; o.turn = 0.6 * n; o.tilt = k1(f, [[340, 0], [349, -0.1], [355, 0.1], [360, 0]]);
        o.mouth = n > 0.5 && f < 375 ? "o" : f >= 375 ? "grin" : "smile"; o.mk = 0.6; o.wide = n; o.brow = k1(f, [[344, 3], [350, 10], [360, 3], [367, 16]]); o.blush = 0.8; addHop(o, f, 368, 0.12, 8); addHop(o, f, 379, 0.05, 6); o.sq += jolt(f, 346, 0.04); o.lean = 0.05 * n;
      }
    }
  } else if (id === 4 || id === 5) {
    if (bean) return OFF;
    o = P0(SLEEP, "pyjama"); o.cap = true; o.lidL = o.lidR = id === 4 ? k1(f, [[384, 0.45], [391, 0.8], [394, 0.55], [401, 1]]) : 1; o.look = [0, 0.4]; o.mouth = "sleep"; o.blush = 0.8;
    const sway = Math.sin(((f - 402) / 54) * 2 * Math.PI);
    o.tilt = 0.05 * sway + k1(f, [[384, 0], [392, 0.1], [395, 0.02], [403, 0.13], [441, 0.1], [460, 0]]); o.lean = 0.018 * sway; o.sq = 0.012 * Math.sin(f * 0.16) - 0.03 * k1(f, [[398, 0], [404, 1]]); o.mk = k1(f, [[425, 0.3], [452, 0.9]]);
    // (still asleep) every big thud bounces him softly; the giant crate lifts him off his feet
    for (const [f0, a] of [[447, 0.03], [450, 0.03], [454, 0.04], [471, 0.05], [477, 0.03]]) o.sq += jolt(f, f0, a);
    if (f >= 460 && f < 484) addHop(o, f, 461, 0.17, 11);
    if (id === 5) { const d = palDreamAt(t); o.p = d.p; o.sq += d.sq; o.lean += d.lean; o.mk = f >= 543 ? 1 : 0.6; }
  } else {
    // THE QUESTION: both into the lens; the last crate lands beside them: a slow look at it, a slow look at each other's lens... then THE BLINK
    o = P0(bean ? BEAN_END : PAL_END, bean ? "town" : "grocer");
    const lag = bean ? 1.5 : 0, side = k1(f - lag, [[625, 0], [631, 1], [634, 1], [638, 0]]), shut = lidEnv(f, BEAT.loopBlink, 2, 3, 2);
    o.mouth = f < 625 ? "grin" : "flat"; o.mk = 0.75; o.look = [side + (f < 625 ? (bean ? 1 : -1) * k1(f, [[564, 0.6], [568, 0.6], [572, 0]]) : 0), 0.05 + 0.25 * side]; o.turn = 0.5 * side + (bean ? 1 : -1) * k1(f, [[564, 0.35], [568, 0.35], [572, 0]]);
    o.brow = k1(f, [[566, 0], [573, 8], [584, 3], [590, 3], [595, 9], [606, 3], [624, 3], [626, 13], [640, 5]]); o.wide = 0.5 * k1(f, [[623, 0], [625, 1], [630, 0.4], [640, 0.2]]);
    addHop(o, f, bean ? 569 : 572, 0.1, 8); addHop(o, f, bean ? 595 : 598, 0.07, 8); o.sq += jolt(f, 624, 0.07);
    o.tilt = (bean ? 1 : -1) * k1(f, [[566, 0], [576, 0.08], [590, 0.02], [602, -0.06], [614, 0.05], [626, 0]]); o.lean = (bean ? 1 : -1) * k1(f, [[566, 0], [578, 0.035], [592, 0], [604, -0.02], [622, 0]]) + 0.03 * side;
    o.lidL = o.lidR = shut; o.blush = 0.8;
  }
  const bl = !o.on || o.wide > 0.6 ? 0 : blinks(f, bean ? [170, 208, 262, 583, 611] : [80, 124, 258, 357, 587, 616]);
  o.lidL = Math.max(o.lidL, bl); o.lidR = Math.max(o.lidR, bl); o.sq += br;
  return o;
};
/** PAL in THE DREAM (shot 5): asleep + upright all the way: he hovers softly (484-528), floats UP over the wall in one round arc, hangs a beat
 *  over THE GAP, DROPS into it 537-543 (a perfect fit), then rides the pop: he stays hovering in the confetti */
export const GAP_C: V3 = [SLEEP[0] - WALL_U, 0, -1.9];
export const palDreamAt = (t: number) => {
  const f = t * FPS, a = SLEEP, g = GAP_C, u = glide((f - 522) / 13), d = clamp01((f - 537) / (BEAT.palFit - 537));
  const hov = 0.05 + 0.035 * Math.sin(f * 0.13), up = k1(f, [[522, 0], [532, 1.6], [537, 1.65]]);
  const y = f < 537 ? hov * (1 - u) + up : f < BEAT.palFit ? 1.65 * (1 - Math.pow(d, 2.2)) : f < 549 ? 0 : 0.5 * Math.sin(Math.min(1, (f - 549) / 5) * Math.PI / 2) - 0.2 * smooth((f - 554) / 9);
  return { p: [a[0] + (g[0] - a[0]) * u, y, a[2] + (g[2] - a[2]) * u] as V3, sq: 0.07 * k1(f, [[524, 0], [528, 1], [535, 0], [537, -0.6], [540, 1], [543, 0]]) + jolt(f, BEAT.palFit, 0.13) + 0.11 * k1(f, [[547, 0], [549, -0.7], [550, 1], [553, 0.3], [558, 0]]), lean: -0.12 * k1(f, [[522, 0], [527, 1], [534, 0]]) };
};
export const inShot = (id: number): Who[] => (id === 1 ? ["bean"] : id === 4 || id === 5 ? ["pal"] : ["bean", "pal"]);
export const seatAt = (who: Who, id: number): V3 => (who === "bean" ? (id === 3 ? BEAN_LAB : id === 6 ? BEAN_END : BEAN_TOWN) : id === 2 ? PAL_SHOP : id === 3 ? PAL_LAB : id === 6 ? PAL_END : SLEEP);

// ---------------- labels + ending ----------------
export const DAY_SCR: [number, number, number] = [0.5, 0.182, 0.062], NEW_SCR: [number, number, number] = [0.5, 0.182, 0.062];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.838, 0.06];
/** DAY n (each settled ON "people" 279, 303, 325) + "NEW GAME?" (ON "game!" 367) */
export const labelsAt = (t: number) => { const f = t * FPS; return { day1: labelFrom(f, 276, 279, 296, 4), day2: labelFrom(f, 300, 303, 318, 4), day3: labelFrom(f, 322, 325, 336, 4), newGame: labelFrom(f, 361, WF.game, 379) }; };
export const bubbleAt = (t: number) => labelFrom(t * FPS, 567, WF.happened, 619);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, 588, WF.tell, 619), bob: f > 596 && f < 624 ? Math.abs(Math.sin(((f - 596) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palettes ----------------
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const RL_PAL = {
  tape: "#ffd23a", tapeHi: "#fff0a0", tapeCase: "#e0403a", tapeCaseDk: "#a8202a", tick: "#241726", sock: "#f8f4ec", sockStripe: "#e0403a",
  heart: "#e8303a", heartHi: "#ff7a7a", heartDk: "#a8182a", chestGlow: "#ff5a4a", brass: "#d8a83a", brassDk: "#8a6a2a", room: "#f08a8a", roomDk: "#b84a5a",
  rib: "#fff0e0", follow: "#ff4a6a", followText: "#ffffff",
};
export const TN_PAL = {
  nose: "#e8303a", noseDk: "#a8182a", clown: "#ff2a3a", clownHi: "#ffd0d0", elastic: "#1a1424", brass: "#d8a83a", stampRed: "#e0242a",
  placard: "#fff4dc", placardInk: "#241726", sign: "#fff4dc", signInk: "#241726",
};
export const BX_PAL = {
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  // the crates: stamp + plate; the confetti = BC
  stamp: "#fff6de", sleepInk: "#2a1636", cheek: "#ff8fa8", puff: "#fff2e0", puffDk: "#ecd2cc", puffDream: "#d9c6ff",
  // town
  plazaA: "#e8875f", plazaB: "#d9704f", plazaRing: "#ffd08a", grass: "#5fb84e", hill: "#3f9a68", hillFar: "#7a7ad0", shop: "#2f7fc4", shopDk: "#1f5a96", awnA: "#ff5a4e", awnB: "#fff1dc", wood: "#b5602f", woodDk: "#7d3c22", counter: "#ffb02e", counterDk: "#d9801c", tree: "#37a45c", treeHi: "#69cf6a",
  roof: "#5a3f9e", door: "#6a3423", win: "#ffe9a0", sunCore: "#fffbe0", sunRim: "#ff9a3a", cloudLo: "#ffb59a", cloudDusk: "#6a5cb8",
  // lab
  labWall: "#2e7f8c", labWall2: "#3b97a0", labFloor: "#8a4b7a", labRug: "#ffb648", labTrim: "#ffd27a", cab: "#ff5f7a", cabDk: "#c93a5c", cabRing: "#ffd23a", screen: "#1d1246", btnA: "#35d0b0", btnB: "#ffd23a", cushion: "#6a3fb8", cushionHi: "#c0508e", cushionDot: "#ffc25a", lamp: "#ffe6a8",
  // dream
  dreamFloor: "#3d2a96", dreamFloorHi: "#2fb0b8", moon: "#ffe9b8", star: "#fff3c8", glow: "#ffe27a",
  // overlays
  labelBg: "#fff4dc", labelInk: "#2a1c3a", dayTag: "#ffd23a", newTag: "#ff5f7a", bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- CAMERAS (first pass: every character shot is framed by HEAD WIDTH so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number };
const K = (f: number, pos: V3, look: V3, fov: number, roll = 0): CK => ({ f, pos, look, fov, roll });
/** frame the plane through `p` (world x, face height, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %), fy = the
 *  screen height (0 top .. 1) of face height (y 1.28 + p[1]), yaw (deg) = the lens swings round the subject (+ = it stands screen-right) */
const F2 = (f: number, p: V3, w: number, fy: number, fov = 38, yaw = 0, roll = 0): CK => {
  const h = w / 0.5625, y = p[1] + 1.28 - h * (0.5 - fy), d = h / (2 * Math.tan((fov * Math.PI) / 360)), a = (yaw * Math.PI) / 180;
  return K(f, [p[0] + Math.sin(a) * d, y, p[2] + Math.cos(a) * d], [p[0], y, p[2]], fov, roll);
};
/** frame THE GAP: dx right of its centre, cy = the world height of the frame's middle, w = the visible width there */
const GV = (f: number, dx: number, cy: number, w: number, yaw: number): CK => F2(f, [GAP_C[0] + dx, cy - 1.28, GAP_C[2]], w, 0.5, 42, yaw);
/** a pitched lens: from pos, looking el deg up / az deg right of -z, the look point r metres out */
const UP = (f: number, pos: V3, el: number, az: number, fov: number, r = 8): CK => { const e = (el * Math.PI) / 180, a = (az * Math.PI) / 180; return K(f, pos, [pos[0] + Math.sin(a) * r, pos[1] + Math.tan(e) * r, pos[2] - Math.cos(a) * r], fov); };
const BT = BEAN_TOWN, X = SLEEP[0];
/** THE HOOK MOVE spans the loop seam: the same two keys, 654 frames apart (the push-in is under way on frame 0) */
/** the same framing with the lens tipped up a touch (k = frame heights): the far roofs sink under the watermark, the face stays where it was */
const TIP = (c: CK, k: number): CK => { const d = Math.hypot(c.look[0] - c.pos[0], c.look[2] - c.pos[2]), h = 2 * d * Math.tan((c.fov * Math.PI) / 360); return { ...c, look: [c.look[0], c.look[1] + k * h, c.look[2]] }; };
const HK0 = (f: number) => TIP(F2(f, BT, 1.12, 0.58, 36, -7), 0.075), HK1 = (f: number) => TIP(F2(f, BT, 0.99, 0.575, 36, 3), 0.075);
/** the shop -> houses ride (frames) */
export const RIDE_A = 118, RIDE_B = 128;
export const CAMS: Record<number, CK[]> = {
  1: [HK0(-12), HK1(15), F2(34, BT, 1.04, 0.65, 36, 7), F2(48, BT, 1.02, 0.65, 36, 8), F2(60, BT, 1.15, 0.645, 36, -5, 0.02), F2(77, BT, 1.12, 0.64, 36, -8, 0)],
  2: [
    // SHELVES: land 90, hold through the pop
    F2(78, [SHOP_X - 0.05, 0.18, -1.2], 1.4, 0.68, 40, -12), F2(90, PAL_SHOP, 1.56, 0.62, 40, 1), F2(RIDE_A, PAL_SHOP, 1.48, 0.62, 40, 4),
    // HOUSES: the ride lands WITH the house (128); tilted so the block clouds stay out of the picture
    K(RIDE_B, [-0.9, 2.2, 1.6], [0.05, 2.6, HOUSES_Z], 47), K(142, [-0.4, 2.1, 1.1], [0.05, 2.7, HOUSES_Z], 46.5),
    // CLOUDS: land 158 (BEAN rises into the bottom of the frame), a slow creep
    UP(158, [0.12, 0.92, 2.62], 20.5, 3, 58), UP(196, [0.1, 0.94, 2.4], 20, 3.5, 58),
    // THE TURN: down to BEAN, the sun + the dusk crate over his shoulder
    UP(214, [0.14, 1.02, 2.12], 16, 1.5, 58), UP(232, [0.07, 1.05, 2.04], 14.5, 2, 58), UP(251, [0.1, 1.1, 1.72], 10, 1, 58),
  ],
  3: [
    F2(251, [LAB[0] - 0.05, 0, 0], 1.57, 0.565, 40, -7), F2(276, [LAB[0] - 0.05, 0, 0], 1.52, 0.57, 40, 1),
    F2(276, [LAB[0] - 0.04, 0, 0], 1.57, 0.58, 40, 5), F2(300, [LAB[0] - 0.05, 0, 0], 1.52, 0.58, 40, 8),
    F2(300, [LAB[0] - 0.05, 0, 0], 1.53, 0.59, 40, -12), F2(322, [LAB[0] - 0.05, 0, 0], 1.48, 0.59, 40, -9),
    F2(322, [LAB[0] - 0.06, 0, 0], 1.48, 0.605, 40, 11, -0.02), F2(340, [LAB[0] - 0.06, 0, 0], 1.43, 0.6, 40, 8, 0),
    F2(340, [LAB[0] + 0.33, 0, 0], 1.1, 0.665, 38, -9), F2(360, [LAB[0] + 0.33, 0, 0], 1.04, 0.665, 38, -6),
    F2(360, [LAB[0] - 0.05, 0, 0], 1.54, 0.585, 40, 4), F2(384, [LAB[0] - 0.08, 0, 0], 1.42, 0.59, 40, 7),
  ],
  4: [
    F2(384, [X + 0.1, 0, 0], 1.55, 0.5, 40, 12), F2(400, SLEEP, 1.4, 0.52, 40, 7), F2(419, SLEEP, 0.95, 0.55, 40, 0), F2(438, SLEEP, 0.9, 0.55, 40, -4),
    // the lens steps in close + wide: PAL big in the middle, THE GAP whole on his left, the giant (with its face) upper right, clear of his head
    F2(452, [X + 0.05, 0, 0], 1.57, 0.53, 64, -1), F2(466, [X + 0.05, 0, 0], 1.55, 0.535, 64, 0), F2(484, [X + 0.04, 0, 0], 1.54, 0.535, 64, 2),
  ],
  5: [
    F2(484, [X + 0.04, 0, 0], 1.57, 0.55, 64, -2), F2(504, [X, 0, 0], 1.55, 0.55, 64, 0), F2(516, [X - 0.42, 0, 0], 1.57, 0.55, 60, 0), F2(522, [X - 0.43, 0, 0], 1.57, 0.55, 60, 0),
    // THE FIT: up with him, down with him; then 547-548 everything holds its breath, 549 the kick + the quick push-in
    GV(533, 0, 1.9, 2.14, 0), GV(537, 0, 1.92, 2.08, 0), GV(543, 0, 1.32, 2.14, 0), GV(549, 0, 1.26, 2.2, 0), GV(554, -0.04, 1.32, 1.66, 0), GV(559, -0.3, 1.06, 1.62, 0), GV(564, -0.31, 1.08, 1.57, 1),
  ],
  6: [F2(564, [0.02, 0, 0], 1.57, 0.57, 40, 4), F2(576, [0.0, 0, 0], 1.56, 0.58, 40, 2), F2(620, [-0.12, 0, 0], 1.43, 0.58, 40, -3), F2(629, [0.03, 0, 0], 1.55, 0.585, 40, -6), F2(BEAT.loopCut, [0.03, 0, 0], 1.5, 0.585, 40, -4), HK0(BEAT.loopCut), HK1(TOTAL + 15)],
};
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Z = ks[i + 1];
  if (f >= Z.f) return { pos: Z.pos, look: Z.look, fov: Z.fov, roll: Z.roll ?? 0 };
  // gentle ease (never a dead stop on the long creeps: the short rides glide, the creeps run near-constant)
  const n = Z.f - A.f, u = (f - A.f) / n, g = n > 15 ? 0.45 * smooth(u) + 0.55 * u : smooth(u);
  const look = mix3(A.look, Z.look, g), dA = sub(A.pos, A.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Z.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Z.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** where the lens really travels between shop -> houses: a straight blend of position (the direction blend would swing it through the counter) */
const camRide = (ks: CK[], f: number): Cam | null => {
  for (const [a, b] of [[RIDE_A, RIDE_B], [142, 158]]) if (f > a && f < b) {
    const A = ks.find((k) => k.f === a) as CK, Z = ks.find((k) => k.f === b) as CK, u = (f - a) / (b - a), g = smooth(u), dir = mix3(sub(A.look, A.pos).map((v) => v / len(sub(A.look, A.pos))) as V3, sub(Z.look, Z.pos).map((v) => v / len(sub(Z.look, Z.pos))) as V3, g), pos = mix3(A.pos, Z.pos, g);
    return { pos, look: [pos[0] + dir[0] * 7, pos[1] + dir[1] * 7, pos[2] + dir[2] * 7], fov: A.fov + (Z.fov - A.fov) * g, roll: 0 };
  }
  return null;
};
/** CAMERA BUMPS: straight from the landing table (+ the pops) */
const KICKS: { f: number; a: number; wrap: boolean }[] = [...LANDS.map((L) => ({ f: L.f, a: 0.006 * L.kick, wrap: L.board === "hook" })), ...ROWS.filter((r) => r.pop !== null).map((r) => ({ f: r.pop as number, a: r.id === "wall" ? 0.03 : 0.008 * r.amp, wrap: false }))];
export const camAt = (id: number, f: number): Cam => {
  const c: Cam = (id === 2 ? camRide(CAMS[2], f) : null) ?? camKey(CAMS[id], f), dist = len(sub(c.look, c.pos));
  let s = 0;
  for (const k of KICKS) { if (k.wrap && !hookSide(f)) continue; const d = (k.wrap ? wrapF(f) : f) - k.f; if (d >= 0 && d < 10) s -= k.a * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }
  return s ? { ...c, look: [c.look[0], c.look[1] - s * dist, c.look[2]], pos: [c.pos[0], c.pos[1] - s * dist * 0.35, c.pos[2]] } : c;
};
/** the focus point (world) + the lens blur per shot: the hero is always the sharp thing */
export const dofAt = (f: number): { cInf: number; focus: V3 } => {
  const id = shotAt(f).id, t = f / FPS, o = poseAt(id === 2 && f < 134 ? "pal" : id === 4 || id === 5 ? "pal" : "bean", t);
  const hero: V3 = o.on ? [o.p[0], o.p[1] + STAND_HEAD_DY, o.p[2]] : [0, 1.3, HOUSES_Z];
  if (id === 2) return f < 120 ? { cInf: 0.022, focus: hero } : f < 208 ? { cInf: 0.0, focus: [0, 3, HOUSES_Z] } : { cInf: 0.02 * smooth((f - 208) / 14), focus: hero };
  if (id === 5 && f >= 522) return { cInf: 0.012, focus: [GAP_C[0], 1.3, GAP_C[2]] };
  return { cInf: id === 1 || f >= BEAT.loopCut ? 0.03 : id === 3 ? 0.014 : id === 6 ? 0.03 : 0.016, focus: hero };
};
void WEF;
