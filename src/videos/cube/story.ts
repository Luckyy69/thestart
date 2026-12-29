// "All of humanity fits in a SUGAR cube" (CubeShort). Bean Stories short, timed to words.ts. TOTAL 672 frames (22.4 s); the mix is exactly MIX_SAMPLES = 1075200 samples at 48 kHz.
//
// THE PICTURE IDEA: HUMANITY IN A SUGAR CUBE, AND A PONY THAT LOVES SUGAR. A country fair in low golden sun; on the judge's table ONE sugar cube full of tiny windows. A crowd to the horizon is sucked into it, BEAN turns into square atom boxes,
//   every box is empty, one box becomes an enormous empty stadium round one proud pea, the stands squeeze the nothing out of the crowd, the cube outweighs eighty sleepy pyramids. RUNNING JOKE: the PONY never looks at BEAN, only at the cube, and is a little nearer every time.
// ONE TABLE: SHOTS / CUTS / BEAT, cubesAt, ponyAt, doorsAt, peaAt, wallAt, scaleAt, EVENTS, poseAt (BEAN), CAMS. Picture and sound both read it: `node out/cube/cues.mjs [out.json]`.
// PLACES (metres along x): see PL. Things far away are written in SUBJECT-PLANE metres and drawn at depth z along the lens ray (cb_cards.ts far()). The front edge of the table (the words stand on it) is always at .735 of the height.
// SAFETY + gates: projects/cube-short/CUBE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 672;
export const MIX_SAMPLES = 1075200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm sky */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["8 BILLION", false]], 122], [[["IN HERE", true]], 122]];
export const HOOK_OUT = 82, HOOK_TOP = 0.107, HOOK_X = 0.5, HOOK_BACK = 664;
export const HOOK_PULSE = [72];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 672 frames = 64 beats of 10.5 frames; beat k starts at sample k * 16800 */
export const BEATS = 64, LOOP_N = 32;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  hop0: 3, land0: 11, pan0: 18, pan1: 31, wave: [33, 38, 43] as const,
  suck0: 51, suck1: 78, lid: 82, hop3: 84, land3: 90,
  look4: 97, boxes0: 108, boxes1: 124, atoms: WF.atoms,
  doors: [136, 141, 146, 151, 156, 161, 166, 171] as const, empty: WF.empty, sign: 180,
  rise: [194, 200, 206, 214] as const, lights: 222, dive0: 236, dive1: 257, pea: WF.pea, nod: 268,
  open10: 282, looks10: [286, 292] as const, pennant0: 300, pennant1: 311, shrug: 313,
  push: [329, 339, 349] as const, slam: 370, pop: 372, fly: 377, land14: 385, cheer14: 396,
  thud: 436, creak: 441, wake: 444, rows: [453, 457, 461, 465, 469, 473, 477, 482] as const, slam16: 488, ponyLands: 505,
  sigh: 512, leaf0: 510, leaf1: 527, box18: 534, open18: 540, peaWave: [545, 550, 555] as const, relax: WF.relax, relaxHop: 566,
  proud: 585, light21: [602, 605, 608, 611, 614] as const, hats: 606, jump21: 610, jump21b: 621,
  creep: [636, 642, 648] as const, turn: 652, rosette: 653, drop: 663, dropped: 668, bubble: 636, bubbleOff: 661, endF: TOTAL,
} as const;

export type Look = "fair" | "eve" | "dusk" | "desert" | "mint" | "box";
export type Place = "hook" | "swirl" | "atoms" | "cab" | "inbox" | "stad" | "press" | "land" | "dune" | "scale" | "blue" | "blue2" | "relax" | "proud" | "sci";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 49, "fair", "hook"),          // THE HOOK: BEAN, the cube with everybody at the windows, the pony; swing to the crowd up to the horizon
  S(2, 49, 80, "fair", "swirl"),        // fit inside one: the whole crowd goes into the cube in one arc
  S(3, 80, 93, "fair", "swirl"),        // SUGAR cube!: the lid shuts, a hop
  S(4, 93, 131, "fair", "atoms"),       // made of ATOMS: his jumper turns into rows of square boxes
  S(5, 131, 177, "box", "cab"),         // atoms are almost completely: door after door, all empty
  S(6, 177, 193, "box", "inbox"),       // EMPTY!: seen from inside the box: NOBODY
  S(7, 193, 235, "dusk", "stad"),       // if an atom was a STADIUM: the stands rise
  S(8, 235, 261, "dusk", "stad"),       // its middle would be a: the long dive
  S(9, 261, 279, "dusk", "stad"),       // PEA!
  S(10, 279, 300, "dusk", "stad"),      // the rest?: the stadium looks round itself
  S(11, 300, 320, "dusk", "stad"),      // NOTHING!: a lone pennant lands, the pea shrugs
  S(12, 320, 354, "mint", "press"),     // squeeze out all the: the stands slide together, puffs go up
  S(13, 354, 381, "mint", "press"),     // nothing ... and: smaller, smaller, the cube
  S(14, 381, 415, "fair", "land"),      // THIS is everybody!
  S(15, 415, 450, "desert", "dune"),    // but that tiny cube
  S(16, 450, 508, "desert", "scale"),   // still weighs as much as eighty PYRAMIDS!
  S(17, 508, 532, "eve", "blue"),       // if you ever feel
  S(18, 532, 560, "eve", "blue2"),      // EMPTY inside: the box beside him opens
  S(19, 560, 583, "fair", "relax"),     // relax!
  S(20, 583, 602, "fair", "proud"),     // it is just
  S(21, 602, 632, "fair", "sci"),       // SCIENCE!: all the windows cheer
  S(22, 632, TOTAL, "fair", "hook"),    // THE LAST LAUGH: the pony creeps up; first prize; = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT (allowed .74 - .81): the dark front of the table stands there in every shot */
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
export const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };

/** a smooth curve through keys [frame, x, y, z, size] (no stop at the keys) */
export const crv = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1); const n = K.length; if (f >= K[n - 1][0]) return K[n - 1].slice(1); let i = 0; while (f >= K[i + 1][0]) i++;
  const A = K[i], B = K[i + 1], P = K[Math.max(0, i - 1)], Q = K[Math.min(n - 1, i + 2)], d = B[0] - A[0], u = (f - A[0]) / d;
  return A.slice(1).map((v, j) => { const b = B[j + 1], m0 = i ? ((b - P[j + 1]) / (B[0] - P[0])) * d : b - v, m1 = i < n - 2 ? ((Q[j + 1] - v) / (Q[0] - A[0])) * d : b - v, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * b + (u3 - u2) * m1; });
};
/** bounces: arcs between the hits [frame, x, y, z], h = height of the arc after each hit */
export const arcs = (f: number, K: number[][], h: number[]): V3 => { const n = K.length; if (f <= K[0][0]) return [K[0][1], K[0][2], K[0][3]]; if (f >= K[n - 1][0]) return [K[n - 1][1], K[n - 1][2], K[n - 1][3]]; let i = 0; while (f >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = (f - A[0]) / (B[0] - A[0]); return [A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 4 * h[i] * u * (1 - u), A[3] + (B[3] - A[3]) * u]; };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
/** the height of the table top (m) wherever a table stands in front */
export const TY = 0.583;
const PN: Place[] = ["hook", "swirl", "atoms", "cab", "inbox", "stad", "press", "land", "dune", "scale", "blue", "blue2", "relax", "proud", "sci"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 60, 0, 0]])) as unknown as Record<Place, V3>;
/** the terrace high up in the stands where BEAN stands */
export const TOP: V3 = [PL.stad[0], 0.9, 5];
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
/** g runs through frame 0 (the last frames of the film lead into the first) */
const loopG = (f: number) => (f > 630 ? f - TOTAL : f);
const T = k1;

// ================================================================ THE CUBE ================================================================
/** foot middle = p, s = its width (m); lid 0 = shut .. 1 = slid aside; lit = how many of the 5 rows of windows have somebody in them (from below); cheer 0..1; look = where they all look; warm = the light behind the windows */
export type Cube = { key: string; p: V3; s: number; sq: number; hop: number; roll: number; lid: number; lit: number; cheer: number; look: [number, number]; warm: number; ph: number };
const CU = (key: string, p: V3, s: number, o: Partial<Cube> = {}): Cube => ({ key, p, s, sq: 0, hop: 0, roll: 0, lid: 0, lit: 5, cheer: 0, look: [0, 0], warm: 0.35, ph: 0, ...o });
/** the hook's cube: everybody looks out; one good hop, the lid jumps */
const cube0 = (g: number): Cube => { const o = CU("hook", at0("hook", -0.03, TY, 0.2), 0.385), [h, q] = hopS(g, BEAT.hop0, BEAT.land0 - BEAT.hop0, 0.07, 3); o.hop = h; o.sq = 0.7 * q + 0.008 * Math.sin(g * 0.3); o.lid = 0.3 * Math.sin(clamp01((g - 4) / 11) * Math.PI); o.cheer = win(g, 1, 17, 3, 4); o.look = [T(g, [[-30, 0.7], [-19, 0.7], [-14, 0], [16, 0], [20, 0.9]]), 0]; o.ph = g; return o; };
export const cubesAt = (f: number): Cube[] => {
  const id = shotAt(f).id, out: Cube[] = [];
  if (id === 1) return [cube0(f)];
  if (id === 22) return [cube0(loopG(f))];
  if (id === 2) { const l = clamp01((f - 56) / 22), k = 0.012 * Math.sin(f * 1.9) * stepOf(f, 56, 62); return [CU("sw", at0("swirl", 0.36, TY, 0.14), 0.52, { lid: T(f, [[49, 0.86], [52, 1]]), lit: 5 * l, sq: k + 0.02 * stepOf(f, 60, 78), roll: 0.6 * k, warm: 0.35 + 0.4 * l, cheer: 0.2, ph: f })]; }
  if (id === 3) { const [h, q] = hopS(f, BEAT.hop3, BEAT.land3 - BEAT.hop3, 0.05, 1); return [CU("sw", at0("swirl", 0.28, TY, 0.14), 0.58, { lid: T(f, [[80, 0.8], [BEAT.lid, -0.02], [83, 0]]), hop: h, sq: 0.8 * q + ring(f, BEAT.lid, -0.07, 2, 1), cheer: stepOf(f, 84, 86), warm: 0.7, look: [-0.5, -0.3], ph: f })]; }
  if (id === 4) return [CU("at", at0("atoms", -0.55, TY, 0.12), 0.22, { look: [0.8, 0], sq: 0.01 * Math.sin(f * 0.3), hop: hopS(f, 119, 6, 0.03)[0], ph: f })];
  if (id === 13 && f >= BEAT.pop - 1) { const u = clamp01((f - BEAT.pop) / (BEAT.fly - BEAT.pop)), l = f > BEAT.fly ? ((f - BEAT.fly) / 4) : 0; return [CU("pr", at0("press", 0, 1.42, -0.1), 0.3 * T(f, [[BEAT.pop - 1, 0.6], [BEAT.pop + 1, 1.12], [BEAT.pop + 3, 1]]), { hop: 0.05 * Math.sin(u * Math.PI) + 0.4 * l * l, sq: ring(f, BEAT.pop, 0.12, 2, 1) + 0.12 * l, cheer: 1, warm: 0.8, ph: f })]; }
  if (id === 14) { const d = f < BEAT.land14 ? 1.5 * ((BEAT.land14 - f) / 5) ** 1.6 : 0, c = hopS(f, BEAT.cheer14, 9, 0.06); return [CU("la", at0("land", -0.1, TY, 0.2), 0.4, { hop: d + c[0], sq: ring(f, BEAT.land14, -0.18, 3, 0.9) + 0.6 * c[1] + (d ? 0.08 : 0), lid: ring(f, BEAT.land14 + 2, 0.12, 4, 0.8), cheer: T(f, [[389, 0], [BEAT.cheer14, 1]]), warm: 0.6, look: [T(f, [[388, 0.4], [391, -0.6], [394, 0]]), 0], ph: f })]; }
  if (id === 15) { const [h, q] = hopS(f, 428, BEAT.thud - 428, 0.07, 4); return [CU("ti", at0("dune", 0.27, 0.66 - trayAt(f), 0.12), 0.17, { hop: h, sq: q * 0.9 + 0.01 * Math.sin(f * 0.4), cheer: win(f, 420, 446, 3, 3), look: [-0.6, -0.3], warm: 0.5, ph: f })]; }
  if (id === 16) { const [x, y] = scaleAt(f).R; return [CU("sc", at0("scale", x - 0.03, y, 0.02), 0.34, { sq: ring(f, BEAT.slam16, -0.16, 3, 0.9), hop: f < BEAT.slam16 ? 0.02 * Math.abs(Math.sin(f * 0.4)) : 0, cheer: f > BEAT.slam16 ? 1 : 0.3, look: [-0.8, f < 488 ? 0.4 : -0.6], warm: 0.5, ph: f })]; }
  if (id === 20) { const [h, q] = hopS(f, 591, 8, 0.035); return [CU("pr", at0("proud", -0.515, TY, 0.12), 0.2, { hop: h, sq: 0.6 * q, cheer: T(f, [[583, 0], [592, 1]]), warm: 0.6, ph: f })]; }
  if (id === 21) { const L = BEAT.light21; let n = 0; L.forEach((q, i) => { if (f >= q) n = i + 1; }); const h = [hopS(f, BEAT.jump21, 9, 0.05), hopS(f, BEAT.jump21b, 9, 0.05)]; return [CU("sc", at0("sci", 0.29, TY, 0.12), 0.57, { lit: 5, cheer: 1, warm: 0.35 + 0.13 * n, hop: h[0][0] + h[1][0], sq: 0.4 * (h[0][1] + h[1][1]) + L.reduce((a, q) => a + ring(f, q, 0.02, 2, 1), 0), lid: 0.18 * Math.abs(Math.sin((f - 606) * 0.42)) * stepOf(f, 605, 608) * (1 - stepOf(f, 627, 631)), ph: f })]; }
  return out;
};
/** how far the tray under the tiny cube has sunk (m) */
export const trayAt = (f: number) => (f < BEAT.thud ? 0 : 0.03 * (1 - Math.exp(-(f - BEAT.thud) / 2)) + 0.05 * smooth((f - BEAT.creak) / 7) + ring(f, BEAT.thud, 0.012, 3, 0.9));

// ================================================================ THE PONY ================================================================
/** p = the middle of its lower edge (the table hides the rest), s = its width; ros = the rosette on its head band 0..1 (+ rosY = how far it has slipped down) */
export type Pony = { p: V3; s: number; sq: number; hop: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: "flat" | "smile" | "purse"; ros: number; rosY: number; ear: number; feet: number };
const PO = (p: V3, s: number, o: Partial<Pony> = {}): Pony => ({ p, s, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0.28, brow: 0, mouth: "flat", ros: 0, rosY: 0, ear: 0, feet: 0, ...o });
const pony0 = (g: number): Pony => PO(at0("hook", 0.44, TY - 0.015, 0.02), 0.45, { look: [-0.95, 0.35], lid: Math.max(0.28, lidEnv(g, 13, 1, 1, 1.5)), sq: 0.008 * Math.sin(g * 0.22) + ring(g, BEAT.land0, 0.03, 4, 0.8), ear: ring(g, BEAT.land0, 1, 5, 0.7), brow: T(g, [[2, 0.3], [6, 1], [14, 1], [18, 0.3]]) });
export const ponyAt = (f: number): Pony | null => {
  const id = shotAt(f).id, br = 0.008 * Math.sin(f * 0.22);
  if (id === 1) return pony0(f);
  if (id === 22) { // it creeps up on the cube in three small shuffles; BEAN turns: innocent, first prize; the rosette is too heavy
    const g = loopG(f), o = pony0(g), C = BEAT.creep, k = T(f, [[632, 0], [C[0], 0], [C[0] + 4, 0.33], [C[1], 0.33], [C[1] + 4, 0.67], [C[2], 0.67], [C[2] + 3, 1], [BEAT.turn, 1], [BEAT.turn + 5, 0]]), st = C.reduce((a, q) => a + 0.02 * Math.sin(clamp01((f - q) / 4) * Math.PI), 0);
    o.p = [o.p[0] - 0.03 * k, o.p[1], o.p[2]]; o.hop = st; o.roll = 0.09 * k; o.sq += ring(f, BEAT.rosette, 0.05, 4, 0.8); o.ros = f >= BEAT.rosette && f < BEAT.dropped ? pop(f, BEAT.rosette, 5) : 0; o.rosY = f > BEAT.drop ? 0.75 * ((f - BEAT.drop) / 5) ** 2 : 0;
    const t = f >= BEAT.turn && f < BEAT.drop; o.look = t ? [T(f, [[BEAT.turn, -0.9], [BEAT.turn + 2, 0], [661, 0], [663, -0.95]]), T(f, [[BEAT.turn, 0.35], [BEAT.turn + 2, 0], [661, 0], [663, 0.35]])] : o.look; o.lid = t ? Math.max(0.05, lidEnv(f, 658, 1, 1, 1)) : Math.max(0.28, lidEnv(f, 640, 1, 1, 1.5)); o.brow = f < BEAT.turn ? 0.6 : t ? 1.2 : 0.3; o.mouth = t ? "smile" : "flat"; return o; }
  if (id === 4) return PO(at0("atoms", 0.55, TY - 0.03, 0.02), 0.33, { look: [-0.95, 0.4], sq: br, lid: Math.max(0.28, lidEnv(f, 112, 1, 1, 1.5)), ear: ring(f, 121, 1, 5, 0.7) });
  if (id === 14) { const n = f > 398 ? T(f, [[398, 0], [402, 0.5], [406, 0.5], [410, 1]]) : 0; return PO(at0("land", -0.5 + 0.02 * n, TY - 0.02, 0.02), 0.42, { look: [0.95, f < 386 ? -0.8 : 0.4], sq: br + ring(f, BEAT.land14, 0.06, 4, 0.8), hop: 0.05 * Math.sin(clamp01((f - 386) / 7) * Math.PI), brow: f < 396 ? 1.4 : 0.4, lid: f < 394 ? 0 : Math.max(0.28, lidEnv(f, 404, 1, 1, 1.5)), roll: -0.05 * n, ear: ring(f, 386, 1, 5, 0.7), mouth: f > 398 ? "purse" : "flat" }); }
  if (id === 16) { // on top of the growing pile; then in a wide arc to the cube
    const s = scaleAt(f), top = rowsTop(f), n = BEAT.rows.filter((q) => f >= q).length, F0 = BEAT.slam16 + 1, F1 = BEAT.ponyLands, u = clamp01((f - F0) / (F1 - F0)), a: V3 = at0("scale", s.L[0], top, -0.06), o = PO(a, 0.44, { feet: 1, look: [0.95, n > 4 ? 0.5 : 0.1], lid: 0.28 });
    BEAT.rows.forEach((q) => { o.sq += ring(f, q + 2, -0.06, 2.4, 0.95); }); o.sq += br; if (f < F0) return o;
    const y0 = s.L1 + rowsH(8), Q = at0("scale", 0.86, s.R[1] + 0.4, 0.03), x0 = PL.scale[0] + s.L[0]; o.p = [x0 + (Q[0] - x0) * u, y0 + (Q[1] - y0) * u + 4 * 0.86 * u * (1 - u), 0.03]; o.roll = -0.42 * Math.sin(u * Math.PI) ; o.look = [u < 1 ? 0.6 : -0.95, u < 0.5 ? -0.5 : 0.5]; o.lid = u < 1 ? 0 : 0.28; o.brow = u < 1 ? 1.8 : 0.4; o.sq = u < 1 ? 0.06 : ring(f, F1, -0.16, 3, 0.9); o.ear = -0.8 * Math.sin(u * Math.PI); return o; }
  if (id === 20) return PO(at0("proud", 0.55, TY - 0.02, 0.02), 0.34, { look: [-0.95, 0.5], sq: br, roll: 0.05, lid: Math.max(0.28, lidEnv(f, 595, 1, 1, 1.5)), mouth: "purse", hop: 0.02 * Math.sin(clamp01((f - 587) / 5) * Math.PI) });
  return null;
};

// ================================================================ THE ATOM BOXES ================================================================
/** the boxes on his jumper: how many of the 20 are there (row by row from the hem) */
export const atomAt = (f: number): number => (shotAt(f).id === 4 ? 21 * smooth((f - BEAT.boxes0) / (BEAT.boxes1 - BEAT.boxes0)) : 0);
/** THE CABINET: 2 columns, 4 rows; door i opens at BEAT.doors[i]: 0 shut .. 1 open (with a swing) */
export const DOORS: { c: number; r: number }[] = [{ c: 0, r: 3 }, { c: 1, r: 2 }, { c: 1, r: 3 }, { c: 0, r: 1 }, { c: 0, r: 2 }, { c: 1, r: 0 }, { c: 1, r: 1 }, { c: 0, r: 0 }];
export const doorAt = (f: number, i: number): number => { const a = f - BEAT.doors[i]; return a <= 0 ? 0 : a < 4 ? 1.12 * smooth(a / 4) : 1 + ring(f, BEAT.doors[i] + 4, 0.12, 3, 0.9); };
/** NOBODY swings a little on its two hooks */
export const signRoll = (f: number) => swing(f, BEAT.sign - 3, 0.11, 7, 0.75);
/** the box beside him (EMPTY inside): grown 0..1, door 0..1 */
export const sideBox = (f: number): { k: number; door: number } => { const id = shotAt(f).id; return id === 18 ? { k: 1, door: T(f, [[BEAT.open18, 0], [BEAT.open18 + 4, 1.1], [BEAT.open18 + 7, 0.96], [BEAT.open18 + 9, 1]]) } : id === 19 ? { k: 1, door: 1 } : { k: 0, door: 0 }; };

// ================================================================ THE PEA ================================================================
/** foot of its cushion = p, s = the width of the cushion (m) */
export type Pea = { p: V3; s: number; sq: number; hop: number; look: [number, number]; lid: number; bL: number; bR: number; mouth: "smile" | "flat" | "grin" | "purse"; happy: number; tilt: number };
const PE = (p: V3, s: number, o: Partial<Pea> = {}): Pea => ({ p, s, sq: 0, hop: 0, look: [0, 0], lid: 0, bL: 0, bR: 0, mouth: "smile", happy: 0, tilt: 0, ...o });
export const peaAt = (f: number): Pea | null => {
  const id = shotAt(f).id, br = 0.015 * Math.sin(f * 0.3);
  if (id === 8) return PE(PL.stad, 0.24, { sq: br, mouth: "purse", bL: 0.6, bR: 0.6 });
  if (id === 9) { const h = hopS(f, 262, 7, 0.1); return PE(PL.stad, 0.24, { sq: br + 0.5 * h[1], hop: h[0], bL: T(f, [[261, 0], [265, 1.4], [272, 1.4], [275, 0.6]]), bR: T(f, [[261, 0], [265, 1.4], [272, 1.4], [275, 0.6]]), mouth: "grin", look: [T(f, [[268, 0], [270, -0.7], [273, -0.7], [275, 0.7]]), 0], lid: Math.max(0.18, lidEnv(f, 268, 1, 1, 1)), tilt: 0.05 * Math.sin((f - 261) * 0.5) }); }
  if (id === 11) { const u = stepOf(f, BEAT.shrug, BEAT.shrug + 3); return PE(PL.stad, 0.24, { sq: br + 0.05 * u * Math.sin((f - BEAT.shrug) * 0.8), look: [T(f, [[300, -0.8], [303, -0.8], [305, 0.7], [312, 0.95], [314, 0]]), T(f, [[300, -0.6], [305, -0.8], [311, 0.5], [314, 0]])], bL: 0.5 + 1.4 * u, bR: 0.5 + 1.4 * u, mouth: u > 0.3 ? "purse" : "flat", lid: Math.max(0.1, lidEnv(f, 303.5, 1, 0.5, 1)) }); }
  if (id === 18 && sideBox(f).door > 0.05) { let w = 0; BEAT.peaWave.forEach((q, i) => { w += (i % 2 ? -1 : 1) * Math.sin(clamp01((f - q) / 5) * Math.PI); }); return PE(at0("blue2", 0.32, TY + 0.045, 0.1), 0.37, { sq: br + 0.02 * Math.abs(w), look: [T(f, [[540, 0], [543, -0.8]]), -0.3], bL: 0.7 + 1.1 * Math.max(0, w), bR: 0.7 + 1.1 * Math.max(0, -w), mouth: f > 546 ? "grin" : "smile", tilt: 0.09 * w }); }
  if (id === 19) { const h = hopS(f, 568, 7, 0.12); return PE(at0("relax", 0.32, TY + 0.045, 0.1), 0.37, { sq: br + 0.5 * h[1], hop: h[0], look: [f < 575 ? -0.7 : 0, -0.2], bL: 1.2, bR: 1.2, mouth: "grin", happy: f > 567 && f < 577 ? 1 : 0, tilt: 0.05 * Math.sin((f - 560) * 0.45) }); }
  return null;
};
/** the lone pennant sails down: [x, y, roll, how long it is seen] */
export const pennantAt = (f: number): [number, number, number] | null => { if (shotAt(f).id !== 11) return null; const u = clamp01((f - BEAT.pennant0) / (BEAT.pennant1 - BEAT.pennant0)), e = 1 - u; return [0.185 + 0.09 * Math.sin(e * 5) * e, 0.012 + 0.42 * e, 0.1 + 0.55 * Math.sin(e * 6 + 0.4) * e]; };

// ================================================================ THE STADIUM ================================================================
/** how far tier t (0 = the lowest) has risen 0..1 */
export const tierAt = (f: number, t: number): number => { const id = shotAt(f).id; if (id !== 7) return 1; const q = BEAT.rise[t]; return f < q ? 0 : T(f, [[q - 0.5, 0], [q + 5, 1.06], [q + 7, 0.985], [q + 9, 1]]); };
export const lampsAt = (f: number) => (shotAt(f).id === 7 ? win(f, BEAT.lights - 1, 9999, 3, 1) * (1 - 0.6 * win(f, BEAT.lights + 3, BEAT.lights + 6, 1, 1)) : 1);
/** the two score boards are its eyes */
export const stadFace = (f: number): { look: [number, number]; lid: number; brow: number; o: number } | null => { if (shotAt(f).id !== 10) return null; const o = BEAT.open10; return { look: [T(f, [[o + 2, 0], [o + 4, 0], [o + 6, -0.9], [291, -0.9], [294, 0.9], [298, 0.9]]), T(f, [[285, 0], [292, 0.3], [298, 0.2]])], lid: f < o ? 1 : Math.max(0.12, 1 - smooth((f - o + 1) / 3), lidEnv(f, 291, 1, 0.5, 1)), brow: stepOf(f, o, o + 4), o: stepOf(f, 294, 297) }; };

// ================================================================ THE SQUEEZE ================================================================
/** half the gap between the two walls of stands (m) */
export const gapAt = (f: number): number => { const id = shotAt(f).id; if (id === 12) return T(f, [[320, 0.62], [BEAT.push[0] - 3, 0.635], [BEAT.push[0] + 2, 0.55], [BEAT.push[1] - 3, 0.56], [BEAT.push[1] + 2, 0.45], [BEAT.push[2] - 3, 0.46], [BEAT.push[2] + 2, 0.37]]); if (id === 13) return f < BEAT.pop ? T(f, [[354, 0.37], [357, 0.38], [361, 0.27], [364, 0.28], [BEAT.slam, 0.155]]) : T(f, [[BEAT.pop, 0.155], [BEAT.pop + 5, 0.42]]); return 0.62; };
/** the blows of the walls */
export const BLOWS = [BEAT.push[0] + 2, BEAT.push[1] + 2, BEAT.push[2] + 2, 361, BEAT.slam];
export const STAGE_Y = 1.42;

// ================================================================ THE BALANCE ================================================================
export const PYR = { w: 0.091, h: 0.092, n: 10 };
export const rowsH = (n: number) => n * PYR.h;
/** the balance: the middle of each tray [x, y] and its tilt; the left tray sinks a little with every row; the slam turns everything round */
export const scaleAt = (f: number): { L: [number, number]; R: [number, number]; L1: number } => {
  const n = BEAT.rows.filter((q) => f >= q + 2).length, last = Math.max(0, ...BEAT.rows.filter((q) => f >= q + 2).map((q) => q + 2)), y0 = 1.41 - 0.03 * n + (last ? ring(f, last, -0.012, 3, 0.9) : 0), k = f < BEAT.slam16 - 3 ? 0 : T(f, [[BEAT.slam16 - 3, 0], [BEAT.slam16, 1], [BEAT.slam16 + 2, 0.93], [BEAT.slam16 + 5, 1]]), L1 = 1.55; return { L: [-0.59, y0 + (L1 - y0) * k], R: [0.82, 1.41 + 0.02 * n + (0.84 - 1.41 - 0.02 * n) * k], L1 };
};
/** row i of the pyramids: [how far it still is to the left, its foot above the tray] (m): it slides in under the pony; undefined = not yet there */
/** (every new row pushes in at the BOTTOM and lifts the whole pile with the pony by one row: nobody ever hangs in the air) */
const liftBy = (f: number, i: number) => smooth((f - BEAT.rows[i] + 5) / 2.6);
export const rowAt = (f: number, i: number): [number, number] | undefined => { const q = BEAT.rows[i], a = f - q; if (a < -5) return undefined; const j = f >= BEAT.slam16 ? 0.05 * Math.sin(clamp01((f - BEAT.slam16 - 0.4 * (7 - i)) / 8) * Math.PI) * (0.4 + (7 - i) * 0.12) : 0; let up = 0; for (let k = i + 1; k < BEAT.rows.length; k++) up += liftBy(f, k); const u = clamp01((a + 5) / 6); return [-1.25 * (1 - u) ** 1.6, up * PYR.h + j]; };
export const rowsTop = (f: number): number => { let n = 0; BEAT.rows.forEach((_, i) => (n += liftBy(f, i))); return scaleAt(f).L[1] + n * PYR.h; };
export const countAt = (f: number) => 10 * BEAT.rows.filter((q) => f >= q + 2).length;
/** the sleepy pyramid in the desert opens one eye */
export const wakeAt = (f: number) => T(f, [[BEAT.wake, 0], [BEAT.wake + 2, 1]]);

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([8, 9, 11].includes(id) ? [] : ["bean"]);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  switch (id) { case 2: return at0("swirl", -0.46, 0); case 3: return at0("swirl", -0.34, 0); case 4: return at0("atoms", -0.03, 0); case 5: return at0("cab", -0.46, 0); case 6: return at0("inbox", T(f, [[177, 0.16], [181, 0.02], [186, 0.02], [190, -0.03]]), T(f, [[177, -0.34], [181, 0]]), -0.35); case 7: return at(TOP, -0.42, 0, 0); case 10: return at(TOP, 0, 0, 0); case 12: case 13: return at0("press", 0, -0.3, 0.1); case 14: return at0("land", 0.4, 0); case 15: return at0("dune", -0.31, 0); case 16: return at0("scale", 0.13, 0, 0.1); case 17: return at0("blue", T(f, [[508, 0.02], [532, -0.02]]), 0); case 18: return at0("blue2", -0.27, 0); case 19: return at0("relax", -0.27, 0); case 20: return at0("proud", -0.02, 0); case 21: return at0("sci", -0.42, 0); default: return at0("hook", -0.32, 0); }
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
export const standAt = (_f: number): { p: V3; w: number; h: number }[] => [];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.hop0, 0, "cubehops", 1), e1(BEAT.land0, 0.6, "CUBELANDS", 1), e1(BEAT.pan0, 0, "swing", 1), e1(BEAT.pan1, 0.2, "CROWD", 1), ...BEAT.wave.map((f, i) => e1(f, 0, "crowdwave" + (i + 1), 1)),
  e1(BEAT.suck0, 0, "SUCK", 2), e1(BEAT.lid, 1.0, "LIDSHUTS", 3), e1(BEAT.land3, 0.5, "CUBELANDS2", 3), e1(BEAT.look4, 0, "looksdown", 4), e1(BEAT.boxes0, 0, "BOXES", 4), e1(BEAT.boxes1, 0.3, "boxesdone", 4),
  ...BEAT.doors.map((f, i) => e1(f + 3, 0.35, "door" + (i + 1), 5)), e1(BEAT.empty, 0.3, "INSIDE", 6), e1(BEAT.sign, 0, "NOBODY", 6), ...BEAT.rise.map((f, i) => e1(f + 5, i === 3 ? 1.0 : 0.5, "tier" + (i + 1), 7)), e1(BEAT.lights, 0.2, "LAMPS", 7),
  e1(BEAT.dive0, 0, "DIVE", 8), e1(BEAT.pea, 0, "PEA", 9), e1(BEAT.open10, 0.2, "STADEYES", 10), ...BEAT.looks10.map((f, i) => e1(f, 0, "stadlooks" + (i + 1), 10)), e1(BEAT.pennant0, 0, "pennantsails", 11), e1(BEAT.pennant1, 0.1, "PENNANT", 11), e1(BEAT.shrug, 0, "SHRUG", 11),
  ...BLOWS.slice(0, 3).map((f, i) => e1(f, 0.8, "PUSH" + (i + 1), 12)), e1(BLOWS[3], 0.8, "PUSH4", 13), e1(BEAT.slam, 1.5, "SLAM", 13), e1(BEAT.pop, 0, "CUBEPOPS", 13), e1(BEAT.fly, 0, "cubeflies", 13), e1(BEAT.land14, 1.1, "CUBELANDS3", 14), e1(BEAT.cheer14, 0.2, "CHEER", 14),
  e1(BEAT.thud, 0.9, "THUD", 15), e1(BEAT.creak, 0, "creak", 15), e1(BEAT.wake, 0, "pyramidwakes", 15), ...BEAT.rows.map((f, i) => e1(f + 2, 0.45, "row" + (i + 1), 16)), e1(BEAT.slam16, 1.6, "CUBEWINS", 16), e1(BEAT.slam16 + 1, 0, "PONYFLIES", 16), e1(BEAT.ponyLands, 0.7, "ponylands", 16),
  e1(BEAT.sigh, 0, "sigh", 17), e1(BEAT.leaf0, 0, "leaf", 17), e1(BEAT.open18, 0.2, "BOXOPENS", 18), ...BEAT.peaWave.map((f, i) => e1(f, 0, "peawaves" + (i + 1), 18)), e1(BEAT.relax, 0.3, "WARMLIGHT", 19), e1(BEAT.relaxHop, 0, "beanhops", 19),
  e1(BEAT.proud, 0, "proud", 20), ...BEAT.light21.map((f, i) => e1(f, i ? 0.2 : 0.6, "windows" + (i + 1), 21)), e1(BEAT.hats, 0, "HATSUP", 21), e1(BEAT.jump21 + 9, 0.4, "jump1", 21), e1(BEAT.jump21b + 9, 0.4, "jump2", 21),
  ...BEAT.creep.map((f, i) => e1(f, 0, "creep" + (i + 1), 22)), e1(BEAT.turn, 0, "TURNS", 22), e1(BEAT.rosette, 0.3, "ROSETTE", 22), e1(BEAT.drop, 0, "rosettefalls", 22), e1(BEAT.dropped, 0.1, "rosettethuds", 22),
];
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, f: number): number => (shotAt(f).look === "eve" ? 0.16 : 0);
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; /** the boxes on his jumper 0..21 */ atom: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, atom: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** the hat flies up a little and comes down again */
const hatUp = (o: Pose, f: number, f0: number, n: number, h: number) => { const u = clamp01((f - f0) / n); o.hatY += h * 4 * u * (1 - u); o.hatR += 0.16 * Math.sin(u * Math.PI * 2) * (h / 0.08); };
/** THE HOOK as he lives it (g < 0 = the last frames of the film) */
const near = (o: Pose, g: number) => {
  o.turn = T(g, [[-9, 0.1], [-4, 0.24], [14, 0.24], [19, 0.42]]); o.pitch = T(g, [[-9, 0.05], [-4, 0.16], [14, 0.16], [18, 0]]); o.eyeK = T(g, [[-9, 0.3], [-3, 0.95], [6, 1.15], [14, 0.9]]); o.pupil = 1 - 0.2 * o.eyeK; o.look = [T(g, [[-9, 0.2], [-4, 0.6], [14, 0.6], [17, 0.95]]), T(g, [[-9, 0.2], [-4, 0.75], [14, 0.75], [18, -0.1]])];
  o.mouth = "o"; o.mk = T(g, [[-6, 0.8], [0, 1.05], [8, 1.3], [16, 1.1]]); o.brow = 10 + 5 * smooth((g + 2) / 5); o.worry = 1; o.blush = 1.3; lids(o, lidEnv(g, 15.5, 1, 0.5, 1)); if (g > -3) { jmp(o, g, BEAT.hop0 + 2, 8, 0.03); hatUp(o, g, BEAT.hop0 + 3, 11, 0.07); }
  o.lean = T(g, [[-8, 0], [0, 0.02], [8, -0.025], [14, 0], [18, 0.04]]); o.tilt = T(g, [[-8, 0], [0, 0.05], [8, -0.03], [16, 0.03]]); };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, br = Math.sin((f * 32 * 2 * Math.PI) / TOTAL); o.sq = 0.005 * br; o.atom = atomAt(f);
  if (id === 1) { near(o, f); return o; }
  if (id === 2) { const a = f - 49; o.turn = T(f, [[49, -0.3], [58, 0.05], [66, 0.35]]); o.look = [T(f, [[49, -0.7], [58, 0], [66, 0.8]]), T(f, [[49, -0.4], [58, -0.95], [70, -0.3]])]; o.pitch = T(f, [[49, -0.1], [58, -0.35], [70, -0.05]]); o.mouth = "o"; o.mk = 1.15; o.eyeK = 1; o.pupil = 0.72; o.brow = 14; o.lean = T(f, [[49, -0.05], [60, 0.02], [72, 0.06]]) + 0.008 * Math.sin(f * 1.7); o.tilt = 0.05 * Math.sin(a * 0.3); o.hatY = 0.035 * smooth(a / 6) + 0.012 * Math.sin(f * 1.3); o.hatX = 0.02 * smooth((f - 60) / 6); o.hatR = 0.05 * Math.sin(f * 0.9); o.sq += 0.03 * smooth(a / 8); return o; }
  if (id === 3) { o.turn = 0.34; o.look = [0.85, 0.5]; o.mouth = f < 86 ? "o" : "wobble"; o.mk = 1.2; o.eyeK = 1.15; o.pupil = 0.62; o.brow = 15; jmp(o, f, BEAT.lid, 7, 0.05); hatUp(o, f, BEAT.lid + 1, 9, 0.08); o.lean = -0.04 * stepOf(f, 82, 85); return o; }
  if (id === 4) { // he looks down at himself; the boxes run up; he freezes
    const d = stepOf(f, BEAT.look4 - 1, BEAT.look4 + 4), k = clamp01((f - BEAT.boxes0) / 16), sh = win(f, BEAT.boxes0, BEAT.boxes1 + 3, 2, 3); o.turn = T(f, [[93, 0.2], [98, -0.12], [106, 0.1], [124, 0], [131, 0.05]]); o.pitch = 0.32 * d * (1 - stepOf(f, 123, 126)); o.look = [T(f, [[93, 0.6], [97, -0.2], [104, 0.25], [110, -0.5], [115, 0.5], [120, -0.4], [124, 0]]), T(f, [[93, 0.2], [97, 0.95], [122, 0.8], [126, 0.05]])]; o.mouth = f < 100 ? "smile" : f < BEAT.boxes0 ? "purse" : f < 124 ? "o" : "wobble"; o.mk = 0.6 + 0.5 * k; o.eyeK = 0.35 + 0.75 * k; o.pupil = 1 - 0.32 * k; o.brow = 6 + 9 * k; o.sq += 0.02 * sh * Math.sin(f * 2.3) + 0.03 * k; o.lean = 0.014 * sh * Math.sin(f * 1.9); o.tilt = 0.04 * Math.sin((f - 93) * 0.25) * (1 - k); if (f > 122) { jmp(o, f, 124, 6, 0.03); hatUp(o, f, 124, 7, 0.06); } lids(o, lidEnv(f, 128.5, 1, 0.5, 1)); return o; }
  if (id === 5) { // each door makes him jump a little; the look follows the doors
    let i = -1; BEAT.doors.forEach((q, j) => { if (f >= q - 1) i = j; }); const D = DOORS[Math.max(0, i)], a = i < 0 ? 0 : f - BEAT.doors[i]; o.turn = 0.32 + 0.04 * Math.sin(f * 0.3); o.look = [0.55 + 0.4 * D.c, [0.85, 0.35, -0.25, -0.85][D.r]]; o.pitch = [0.2, 0.05, -0.1, -0.3][D.r]; o.mouth = f < 150 ? "smile" : f < 166 ? "o" : "wobble"; o.mk = 0.8; o.brow = 7 + 0.9 * Math.max(0, i); o.worry = 0.8 * Math.max(0, i); o.eyeK = 0.35 + 0.08 * Math.max(0, i); o.pupil = 0.92 - 0.03 * Math.max(0, i); if (i >= 0) { o.sq += 0.035 * Math.exp(-a / 2.5) * Math.cos(a * 0.9); o.lean = -0.035 * Math.exp(-a / 3) + 0.03 * smooth((a - 1) / 3); o.hatY = 0.018 * Math.exp(-a / 2.5); } o.tilt = 0.05 * Math.sin(i * 2.1); lids(o, lidEnv(f, 159, 1, 0.5, 1)); return o; }
  if (id === 6) { o.pitch = T(f, [[177, 0.1], [184, -0.1], [187, -0.3]]); o.look = [T(f, [[177, 0], [180, -0.8], [183, 0.8], [186, 0]]), T(f, [[177, 0.2], [183, 0.2], [186, -0.95]])]; o.turn = T(f, [[177, 0.2], [180, -0.22], [184, 0.22], [187, 0]]); o.mouth = f < 185 ? "o" : "purse"; o.mk = 1; o.eyeK = 0.8; o.brow = 12; o.pupil = 0.8; o.tilt = T(f, [[177, 0.1], [181, -0.05], [185, 0.05], [190, -0.03]]); return o; }
  if (id === 7) { const n = BEAT.rise.filter((q) => f >= q + 4).length; o.turn = T(f, [[193, 0], [198, 0.25], [204, 0.42], [210, 0.1], [216, 0.36], [230, 0.2]]); o.look = [T(f, [[193, 0], [198, 0.6], [204, 0.9], [210, -0.4], [216, 0.6], [226, 0.3]]), T(f, [[193, 0.2], [198, 0.2], [204, -0.2], [215, -0.9]])]; o.pitch = -0.3 * stepOf(f, 206, 216); o.mouth = f < 200 ? "flat" : "o"; o.mk = 0.7 + 0.13 * n; o.eyeK = 0.3 + 0.2 * n; o.brow = 7 + 2 * n; o.pupil = 1 - 0.07 * n; BEAT.rise.forEach((q, i) => jmp(o, f, q + 5, 5, 0.018 + 0.012 * i)); hatUp(o, f, 220, 9, 0.07); o.tilt = 0.05 * Math.sin((f - 193) * 0.22); lids(o, lidEnv(f, 229, 1, 1, 1.5)); return o; }
  if (id === 10) { const q = stadFace(f)!; o.look = [f < 283 ? 0 : q.look[0], f < 283 ? 0.1 : -0.1]; o.turn = 0.4 * o.look[0]; o.tilt = 0.06 * o.look[0]; o.lean = 0.03 * o.look[0]; o.mouth = "o"; o.mk = f < 291 ? 0.7 : 0.95; o.brow = 9; o.worry = 5; o.eyeK = 0.7; o.sq += 0.014 * Math.sin(f * 0.6); return o; }
  if (id === 12 || id === 13) { // he squeezes with the walls: cheeks full, the whole body shakes
    const b = BLOWS.filter((q) => f >= q - 5).pop() ?? 0, a = f - b, wind = a < 0 ? smooth((a + 5) / 5) : Math.max(0, 1 - a / 5), hit = a >= 0 ? Math.exp(-a / 3) : 0, done = f >= BEAT.pop; o.cheek = done ? 0 : 0.55 + 0.45 * wind; o.sq += -0.045 * wind + 0.03 * hit; o.look = done ? [0, -0.95] : [0.15 * Math.sin(f * 0.5), -0.75]; o.pitch = done ? -0.35 : -0.15 + 0.2 * wind; o.mouth = done ? "o" : a >= 0 && a < 5 ? "o" : "wobble"; o.mk = done ? 1.2 : 0.7; o.brow = done ? 14 : -11 + 14 * hit; o.worry = done ? 0 : 3; o.blush = 1 + 0.7 * wind; o.eyeK = done ? 1.1 : 0.55; o.pupil = done ? 0.65 : 0.95; lids(o, 0); o.tilt = done ? 0 : 0.05 * Math.sin(f * 0.8); o.lean = 0.02 * Math.sin(f * 1.6) * wind; if (id === 13 && done) hatUp(o, f, BEAT.pop, 9, 0.05); return o; }
  if (id === 14) { const l = f - BEAT.land14; o.turn = f < BEAT.land14 ? -0.1 : -0.34; o.look = f < BEAT.land14 ? [-0.6, -0.95] : [-0.85, T(f, [[385, 0.6], [398, 0.6], [402, 0.2]])]; o.pitch = f < BEAT.land14 ? -0.3 : 0.1; o.mouth = l < 6 ? "o" : "grin"; o.mk = 1.1; o.brow = 13 - 4 * stepOf(f, 392, 397); o.eyeK = 1.1 - 0.5 * stepOf(f, 392, 397); o.pupil = 0.75; jmp(o, f, BEAT.land14 + 1, 8, 0.06); hatUp(o, f, BEAT.land14 + 2, 11, 0.09); if (f > 395) { jmp(o, f, 398, 7, 0.03); o.tilt = 0.06 * Math.sin((f - 396) * 0.45); o.happy = f > 399 && f < 408 ? 1 : 0; o.lean = 0.03 * Math.sin((f - 396) * 0.45); } o.aR = [0.02, 0.02]; o.aL = [0.03, 0.03]; return o; }
  if (id === 15) { const t = f - BEAT.thud; o.turn = 0.32; o.look = [0.85, 0.6]; o.bend = -0.05 * stepOf(f, 416, 424) * (1 - stepOf(f, 435, 437)); o.mouth = f < 424 ? "smile" : t < 0 ? "half" : "o"; o.mk = 0.9; o.brow = t < 0 ? 4 : 13; o.bR = 6 * stepOf(f, 422, 426) * (t < 0 ? 1 : 0); o.eyeK = t < 0 ? 0.2 : 1; o.pupil = t < 0 ? 1 : 0.7; o.tilt = T(f, [[415, 0], [424, 0.08], [434, 0.08], [437, -0.04]]); lids(o, t < 0 ? 0.32 * stepOf(f, 420, 424) : 0); if (t >= 0) { jmp(o, f, BEAT.thud, 7, 0.055); hatUp(o, f, BEAT.thud + 1, 10, 0.08); } o.sq += t > 6 ? 0.012 * Math.sin(f * 1.8) * Math.exp(-(t - 6) / 6) : 0; return o; }
  if (id === 16) { const n = BEAT.rows.filter((q) => f >= q + 2).length, s = f - BEAT.slam16, u = clamp01((s - 1) / 16); if (s < 0) { const last = n ? BEAT.rows[n - 1] + 2 : 450; o.turn = -0.32; o.look = [-0.85, 0.35 - 0.16 * n]; o.pitch = -0.04 * n; o.mouth = "o"; o.mk = 0.7 + 0.05 * n; o.brow = 7 + n; o.eyeK = 0.4 + 0.07 * n; o.pupil = 0.9; const a = f - last; o.sq += n ? -0.05 * Math.exp(-a / 2.2) * Math.cos(a * 0.9) : 0; o.hatY = 0.022 * Math.exp(-a / 2.5) * (n ? 1 : 0); o.tilt = 0.035 * (n % 2 ? 1 : -1); } else { o.turn = T(f, [[488, 0.2], [491, -0.2], [497, 0], [504, 0.36]]); o.look = [T(f, [[488, 0.8], [491, -0.7], [497, 0], [503, 0.85]]), T(f, [[488, 0.5], [491, -0.8], [498, -0.95], [504, 0.2]])]; o.pitch = -0.3 * Math.sin(u * Math.PI); o.mouth = "o"; o.mk = 1.25; o.brow = 15; o.eyeK = 1.1; o.pupil = 0.65; jmp(o, f, BEAT.slam16, 9, 0.12); hatUp(o, f, BEAT.slam16 + 1, 13, 0.1); o.aR = [0.04 * Math.exp(-s / 6), 0.04 * Math.exp(-s / 6)]; o.aL = [...o.aR]; } return o; }
  if (id === 17) { const s = stepOf(f, BEAT.sigh, BEAT.sigh + 8); o.turn = T(f, [[508, -0.1], [518, 0.2], [530, 0.25]]); o.pitch = 0.1 + 0.2 * s; o.look = [T(f, [[508, -0.4], [520, 0.4], [532, 0.5]]), 0.7]; o.mouth = "frown"; o.mk = 0.7; o.brow = 2; o.worry = 9; o.sq += 0.02 * win(f, 508, 514, 2, 3) - 0.055 * s; o.shrug = -0.025 * s + 0.02 * win(f, 508, 514, 2, 3); lids(o, Math.max(0.36 * s, lidEnv(f, 519, 2, 1, 2))); o.tilt = -0.09 * s + 0.015 * Math.sin(f * 0.25); o.blush = 0.6; o.hatY = -0.012 * s; o.hatR = -0.04 * s; o.lean = 0.02 * Math.sin((f - 508) * 0.2); return o; }
  if (id === 18) { const k = stepOf(f, BEAT.open18 + 1, BEAT.open18 + 5), s = stepOf(f, 548, 554); o.turn = T(f, [[532, -0.12], [539, -0.12], [544, 0.36]]); o.look = [T(f, [[532, -0.3], [539, -0.3], [542, 0.85]]), T(f, [[532, 0.75], [539, 0.75], [543, 0.45]])]; o.pitch = 0.25 * (1 - k); o.mouth = f < 541 ? "frown" : s < 0.5 ? "o" : "half"; o.mk = 0.7; o.brow = 2 + 8 * k; o.worry = 9 * (1 - s); lids(o, 0.36 * (1 - k)); o.eyeK = 0.6 * k * (1 - s) + 0.2; o.sq += -0.05 * (1 - k) + ring(f, BEAT.open18 + 2, 0.03, 4, 0.8); o.tilt = T(f, [[532, -0.09], [540, -0.09], [545, 0.03], [553, 0.08]]); o.shrug = -0.02 * (1 - k); o.hatR = -0.04 * (1 - k); o.blush = 0.6 + 0.5 * s; return o; }
  if (id === 19) { const a = f - BEAT.relax, y = (f - 560) * 0.42; o.turn = T(f, [[560, 0.3], [567, 0], [576, -0.1], [583, 0.1]]); o.look = [T(f, [[560, 0.6], [566, 0]]), 0]; o.mouth = a < 5 ? "o" : "grin"; o.mk = 1.2; o.brow = 9; o.blush = 1.4; o.happy = f > 565 ? 1 : 0; o.shrug = T(f, [[560, 0.03], [564, 0.04], [570, -0.015]]); o.sq += T(f, [[560, 0.04], [564, 0.05], [569, -0.03], [573, 0]]); if (f > 564) { jmp(o, f, BEAT.relaxHop, 8, 0.05); hatUp(o, f, BEAT.relaxHop + 1, 11, 0.08); } o.tilt = 0.08 * Math.sin(y) * stepOf(f, 566, 570); o.lean = 0.035 * Math.sin(y) * stepOf(f, 566, 570); o.lR = [0, 0]; o.aR = [0.02, 0.02]; o.aL = [0.02, 0.02]; return o; }
  if (id === 20) { const a = f - BEAT.proud, d = stepOf(f, 591, 594); o.turn = T(f, [[583, -0.2], [588, 0.05], [592, -0.12], [597, 0.12]]); o.pitch = T(f, [[583, 0.1], [588, -0.12], [592, 0.05]]); o.look = [T(f, [[583, -0.8], [588, 0], [591, -0.8], [595, 0]]), T(f, [[583, 0.7], [588, 0.1], [591, 0.9], [596, 0.1]])]; o.mouth = "grin"; o.mk = 0.9; o.brow = 9; o.bL = 5 * d; o.sq += 0.04 * stepOf(f, 583, 588); o.shrug = 0.02 * stepOf(f, 583, 588); lids(o, 0.2); jmp(o, f, 591, 6, 0.02); o.tilt = 0.05 * Math.sin(a * 0.35); return o; }
  if (id === 21) { const a = f - 602; o.turn = T(f, [[602, 0.3], [608, 0.3], [614, 0], [624, 0.2]]); o.look = [T(f, [[602, 0.85], [609, 0.8], [613, 0], [622, 0], [626, 0.5]]), T(f, [[602, 0.1], [606, -0.6], [613, -0.2]])]; o.mouth = "grin"; o.mk = 1.3; o.brow = 11; o.eyeK = 0.6; o.pupil = 0.85; o.blush = 1.4; o.happy = (f > 612 && f < 618) || (f > 623 && f < 630) ? 1 : 0; jmp(o, f, BEAT.jump21, 9, 0.07); jmp(o, f, BEAT.jump21b, 9, 0.07); hatUp(o, f, BEAT.jump21 + 1, 11, 0.09); hatUp(o, f, BEAT.jump21b + 1, 11, 0.07); o.tilt = 0.07 * Math.sin(a * 0.35); o.lean = 0.03 * Math.sin(a * 0.35 + 0.6); o.aR = [0.03 * Math.abs(Math.sin(a * 0.35)), 0.04 * Math.abs(Math.sin(a * 0.35))]; o.aL = [...o.aR]; return o; }
  if (id === 22) { const g = f - TOTAL, k = stepOf(f, 662, 668); if (f >= 663) { near(o, g); } // happily up into the sky; he turns: all is well; back to the cube
    const s = P0(p); s.sq = o.sq; const t = stepOf(f, BEAT.turn, BEAT.turn + 3); s.turn = T(f, [[632, -0.2], [642, -0.28], [BEAT.turn, -0.25], [BEAT.turn + 3, 0.36], [662, 0.36], [664, 0.1]]); s.pitch = -0.28 * (1 - t); s.look = [T(f, [[632, -0.4], [646, -0.6], [BEAT.turn, -0.4], [BEAT.turn + 2, 0.9], [657, 0.9], [659, 0], [662, 0.2]]), T(f, [[632, -0.7], [BEAT.turn, -0.7], [BEAT.turn + 2, 0.15], [662, 0.2]])]; s.mouth = f < BEAT.turn ? "smile" : f < 658 ? "flat" : "half"; s.mk = 0.9; s.brow = f < BEAT.turn ? 8 : 5; s.bR = 5 * stepOf(f, 655, 658); s.blush = 1.3; s.happy = f > 634 && f < 645 ? 1 : 0; s.eyeK = 0.25; lids(s, t * 0.3 * (1 - k)); s.tilt = 0.06 * Math.sin((f - 632) * 0.24) * (1 - t); s.lean = 0.02 * Math.sin((f - 632) * 0.24) * (1 - t); s.sq += -0.03 * win(f, BEAT.turn - 2, BEAT.turn + 3, 2, 3);
    if (f < 663) return s; const m = smooth((f - 662) / 3); if (m >= 1) return o; for (const q of ["turn", "pitch", "eyeK", "brow", "tilt", "lean", "sq", "blush", "lidL", "lidR", "pupil", "hatY", "hatR"] as const) o[q] = s[q] + (o[q] - s[q]) * m; o.look = [s.look[0] + (o.look[0] - s.look[0]) * m, s.look[1] + (o.look[1] - s.look[1]) * m]; return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.175];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const CB_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  teal: "#12a594", tealDk: "#0a6470", coral: "#f4584e", coralDk: "#b42c50", gold: "#ffb52e", goldDk: "#dc7420", cobalt: "#2f56e0", cobaltDk: "#1c2f98", shoe: "#2b2350", shoeDk: "#17112f",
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

/** a shot over the table: w = the visible width (m); the table top (TY) always at .735 of the height; x = the middle of the picture */
const TAB = (f: number, p: Place, w: number, x = 0, ease?: CK["ease"], ty = TY): CK => FR(f, at(PL[p], x, 0, 0), w, 0.735 - ((HEAD_Y - ty) * 0.5625) / w, 40, 0, { hy: HEAD_Y, ease });
const T2 = (a: number, b: number, p: Place, w0: number, w1: number, x0 = 0, x1 = x0, ty = TY): CK[] => [TAB(a, p, w0, x0, undefined, ty), TAB(b, p, w1, x1, "push", ty)];
const STAD = PL.stad;
export const CAMS: Record<number, CK[]> = {
  1: [TAB(0, "hook", 1.34), TAB(BEAT.pan0, "hook", 1.32, 0.0, "push"), TAB(BEAT.pan1, "hook", 2.3, 2.75, "in"), TAB(49, "hook", 2.42, 2.8, "lin")],
  2: T2(49, 80, "swirl", 1.94, 1.86),
  3: T2(80, 93, "swirl", 1.5, 1.42),
  4: T2(93, 131, "atoms", 1.44, 1.34),
  5: T2(131, 177, "cab", 1.57, 1.53),
  6: [FR(177, PL.inbox, 1.22, 0.49, 40, 0, { hy: HEAD_Y }), FR(193, PL.inbox, 1.16, 0.495, 40, 0, { hy: HEAD_Y, ease: "push" })],
  7: [FR(193, TOP, 1.66, 0.52, 40, 0, { hy: HEAD_Y }), FR(235, TOP, 1.86, 0.52, 40, 0, { hy: HEAD_Y, ease: "lin" })],
  8: [{ f: 235, pos: at(STAD, 0, 6.6, 9.4), look: at(STAD, 0, 0.75, -0.6), fov: 40 }, { f: BEAT.dive1, pos: at(STAD, 0, 0.42, 1.75), look: at(STAD, 0, 0.13, 0), fov: 40, ease: "in" }, { f: 261, pos: at(STAD, 0, 0.36, 1.6), look: at(STAD, 0, 0.14, 0), fov: 40, ease: "lin" }],
  9: [FR(261, STAD, 0.3, 0.44, 40, 0, { hy: 0.115, cy: 0.12 }), FR(279, STAD, 0.33, 0.44, 40, 0, { hy: 0.115, cy: 0.12, ease: "push" })],
  10: [FR(279, TOP, 1.42, 0.565, 40, 0, { hy: HEAD_Y }), FR(300, TOP, 1.36, 0.565, 40, 0, { hy: HEAD_Y, ease: "push" })],
  11: [FR(300, at(STAD, 0.05, 0, 0), 0.66, 0.56, 40, 0, { hy: 0.115, cy: 0.17 }), FR(320, at(STAD, 0.05, 0, 0), 0.62, 0.56, 40, 0, { hy: 0.115, cy: 0.17, ease: "lin" })],
  12: T2(320, 354, "press", 1.52, 1.44, 0, 0, 0.5),
  13: T2(354, 381, "press", 1.3, 1.2, 0, 0, 0.5),
  14: T2(381, 415, "land", 1.44, 1.4),
  15: T2(415, 450, "dune", 1.28, 1.24),
  16: T2(450, 508, "scale", 2.34, 2.3, 0.06, 0.06, 0.72),
  17: T2(508, 532, "blue", 1.42, 1.32),
  18: T2(532, 560, "blue2", 1.26, 1.2),
  19: T2(560, 583, "relax", 1.22, 1.28),
  20: T2(583, 602, "proud", 1.42, 1.36, 0.1),
  21: T2(602, 632, "sci", 1.42, 1.48, 0.0),
  22: [TAB(632, "hook", 1.4, 0.0), TAB(TOTAL, "hook", 1.34, 0, "push")],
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
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
