// "Crunch" (WHY LOUD CHIPS TASTE BETTER). The sound of a chip is half its taste: turn the crunch up and the same chip seems fresher. Bean Stories short, timed to words.ts.
// TOTAL 852 frames (28.4 s); the mix is exactly MIX_SAMPLES = 1363200 samples at 48 kHz.
//
// THE PICTURE IDEA: BEAN eats chips in the most silent place in the world, a sold-out OPERA HOUSE. One bite = one absurdly gigantic CRUNCH (CRUNCHES): a soft shock ring runs through the air, every guest is thrown round (wave by
//   distance), wigs lift off, the chandelier swings, the stage curtains billow, dust falls. A tiny, very elegant HEDGEHOG in the box next door is deeply offended by every bite.
//   LAST LAUGH: silence ... it looks left, looks right, ONE chip ... the biggest crunch of the film ... and the whole house rises to a standing ovation; flowers rain; it bows. The last flowers fall into frame 0.
// ONE TABLE: SHOTS / CUTS / viewsAt, CRUNCHES, chipsAt, flopAt, bagAt, guestAt, singerAt, swingAt, billowAt, houseAt, moonAt, levelAt, sliderAt, tileAt, medalAt, flowersAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/crunch/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): O (0) = the opera house, L (200) = the sound studio, K (400) = the control room, B (600) = the brain. People stand at z = 0 BEHIND a wide balustrade / table / desk.
// SAFETY + gates: projects/crunch-short/CRUNCH_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 852;
export const MIX_SAMPLES = 1363200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["WHY LOUD", "CHIPS TASTE", "*BETTER*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.122, HOOK_BOTTOM = 0.285, HOOK_SIZE = 112, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [12, 47];
export const CAP_OFF: [number, number] = [0, 82];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 65, 0.79], [65, 103, 0.81], [103, 146, 0.8], [146, 190, 0.81], [190, 255, 0.79], [255, 313, 0.81], [313, 344, 0.79], [344, 371, 0.745], [371, 403, 0.81], [403, 487, 0.775], [487, 628, 0.81], [628, 729, 0.79], [729, TOTAL + 1, 0.81]];
/** THE LOOP grid: 852 frames = 64 beats = 16 bars of 4/4 at 135.21 BPM; beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (21300, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  bite1: 12, turned: 22, taste: WF.taste, again: 56, bite2: 74, sound: WF.sound, good: WF.good3,
  flopUp: 105, flopFly: 111, flop: 124, sag: 133, yuck: WF.disgusting, drained: 158, curl: 166,
  weird: WF.now, dark: 192, moon: 197, moonUp: 219,
  lab: WF.in, eat: 269, phones: WF.headphones, phonesOn: 299, ctrl: WF.and2, duck: WF.secretly, slide: 380, wave: WF.crunch2, up: WF.up, full: 394,
  still: WF.suddenly, shine: 440, fresher: WF.fresher,
  brain: WF.because, listens: WF.listens, loud: WF.crunch3, fresh: WF.fresh, ten1: WF.fresh, ten2: WF.fresh + 5, ten3: WF.fresh + 10,
  so: WF.so, glare: 640, gold: WF.youre2, medal: WF.expert,
  end: WF.has, bubble: WF.happened, tell: WF.tell, labelsOff: 785, laugh: 789, seeL: 791, seeR: 797, seeUs: 802, eat0: 804, crunch: 813, rise: 817, bow: 825, loopCut: 843, endF: TOTAL,
} as const;

export type Look = "gala" | "sick" | "night" | "lab" | "gold" | "ctrl" | "red" | "brain" | "expert";
export type Place = "opera" | "lab" | "ctrl" | "brain";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 103, look: "gala", place: "opera", light: "golden" },      // THE HOOK: two bites, two crunches
  { id: 2, a: 103, b: 190, look: "gala", place: "opera", light: "golden" },    // THE SOFT CHIP: flp ... DISGUSTING!
  { id: 3, a: 190, b: 223, look: "gala", place: "opera", light: "golden" },    // THE WEIRD PART: the house lights go down, the stage moon rises
  { id: 4, a: 223, b: 313, look: "lab", place: "lab", light: "golden" },       // THE STUDY: chips, headphones
  { id: 5, a: 313, b: 403, look: "ctrl", place: "ctrl", light: "golden" },     // THE CONTROL ROOM: secretly ... UP!
  { id: 6, a: 403, b: 487, look: "lab", place: "lab", light: "golden" },       // Suddenly ... FRESHER!
  { id: 7, a: 487, b: 628, look: "brain", place: "brain", light: "golden" },   // THE BRAIN listens: 10 10 10
  { id: 8, a: 628, b: 729, look: "gala", place: "opera", light: "golden" },    // noisy eater ... food EXPERT!
  { id: 9, a: 729, b: TOTAL, look: "expert", place: "opera", light: "golden" },// HAPPENED TO YOU? -> the last laugh -> the ovation -> THE LOOP
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[2, "gala", "sick", BEAT.yuck, BEAT.drained], [3, "gala", "night", BEAT.dark, 208], [5, "ctrl", "red", BEAT.up, BEAT.full], [6, "lab", "gold", BEAT.shine, BEAT.fresher], [8, "gala", "expert", BEAT.gold, 694]];
/** every hard change of picture */
export const CUTS = [65, 103, 146, 190, 223, 255, 313, 344, 371, 403, 438, 487, 550, 597, 628, 680, 729, 789, 817, 843];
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
/** the hook runs on loop-wrapped frames (-9 .. 102) */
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
export const OPERA: V3 = [0, 0, 0], LAB: V3 = [200, 0, 0], CTRL: V3 = [400, 0, 0], BRAIN: V3 = [600, 0, 0];
/** the velvet balustrade of BEAN's box; the tables: x from, x to, z back, z front, top */
export const RAIL = { x0: -4.2, x1: 4.2, z0: 0.36, z1: 0.92, top: 0.72 };
export const TABLE = { x0: -2.0, x1: 2.0, z0: 0.34, z1: 1.02, top: 0.72 };
/** THE HEDGEHOG'S BOX: a broad velvet ledge right behind BEAN's; A = its far end (the hook), B = its near end */
export const LEDGE = { x0: 0.4, x1: 1.9, z0: -2.15, z1: -0.24, top: 0.8 };
export const HOG_A: V3 = [0.63, 0.8, -1.55], HOG_B: V3 = [0.76, 0.8, -0.56];
export const MOUTH: V3 = [0.0, 1.165, 0.3];
/** THE HORSESHOE: the arc of the tiers (centre, radius), the height of each rail, the angles (deg from - z toward + x) */
export const ARC = { x: -1.6, z: -6.2, r: 4.6, a0: 11, a1: 100 }, TIERS = [-1.2, 0.72, 2.3, 3.86];
/** the stage: its opening x0 .. x1, floor, top, z of the frame, z of the back drop */
export const STAGE = { x0: -4.3, x1: -0.98, y0: -1.3, y1: 3.0, z: -10.75, zb: -13.6 };
export const CHAND: V3 = [0.95, 4.9, -7.0];
/** the guests: in the boxes (tier, angle) and in the stalls (rows in front of the stage) */
export type Seat = { i: number; p: V3; v: number; stall: boolean; ph: number; near?: boolean };
export const GUESTS: Seat[] = (() => {
  const out: Seat[] = []; let i = 0; const put = (p: V3, stall: boolean) => { out.push({ i, p, v: (i * 5 + (stall ? 3 : 0) + (i >> 3)) % 8, stall, ph: hash2(i, 9) }); i++; };
  TIERS.forEach((y, t) => { for (let k = 0; k < 8; k++) { const a = ((ARC.a0 + 6.5 + k * 9.6 + (k % 2 ? -0.9 : 0.9) + (t % 2) * 1.2) * Math.PI) / 180, r = ARC.r + 0.24; put([ARC.x + Math.sin(a) * r, y + 0.1, ARC.z - Math.cos(a) * r], false); } });
  for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) put([-4.3 + k * 0.74 + (r % 2) * 0.36, -1.72 - 0.3 * r, -10.0 + 0.62 * r], true);
  // THE NEAR ROWS right below BEAN's box: nobody sees them while they sit; they come up when the house stares, and for the ovation
  [[-2.6, -1.95, 0.52, 9], [-3.7, -2.3, 0.56, 9]].forEach(([z, x0, dx, n], r) => { for (let k = 0; k < n; k++) { put([x0 + k * dx + (k % 2 ? 0.05 : -0.03), -0.62 + 0.1 * r, z - 0.05 * (k % 3)], true); out[out.length - 1].near = true; } });
  return out;
})();
/** how far the near rows are up 0..1 */
export const nearAt = (s: Seat, f0: number): number => { const f = hookSide(f0) ? clockOf(f0) : f0, w = 4 * s.ph; if (hookSide(f0)) return 1 - smooth((f + 8 - 0.5 * w) / 7); if (f >= 634 && f < 680) return 0.66 * smooth((f - 634 - 2 * w) / 7); if (f >= 680 && f < 729) return 0.66 + 0.26 * smooth((f - BEAT.medal - w) / 6); return f >= BEAT.rise ? smooth((f - BEAT.rise + 1 - w) / 7) : 0; };
/** the lab: ADA, PAL, the plates, the hero chip; the display of the control room (columns, rows) */
export const LAB_X = [-0.365, 0.365], HERO: V3 = [200, 0.725, 0.7], LEVEL = { cols: 9, rows: 8, p: [400, 2.16, -1.15] as V3, w: 1.62, h: 1.3 };
export const SPK_X = 0.83;

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "pal" | "ada" | "sca" | "scb";
export type Who = Folk | "hog";
export const FOLKS: Folk[] = ["bean", "mini", "pal", "ada", "sca", "scb"], ALL: Who[] = [...FOLKS, "hog"];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, pal: 1, ada: 0.98, sca: 1, scb: 0.98, hog: 1 };
export const inShot = (id: number): Who[] => { const p = SHOTS[id - 1].place; return p === "opera" ? (id === 3 ? ["bean"] : ["bean", "hog"]) : p === "lab" ? ["ada", "pal"] : p === "ctrl" ? ["sca", "scb"] : ["mini"]; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f0: number): V3 | undefined => {
  const f = hookSide(f0) ? clockOf(f0) : f0, op = f < 223 || f >= 628;
  if (w === "bean") return op ? OPERA : undefined;
  if (w === "hog") return !op || (f >= 190 && f < 223) || (f >= 103 && f < 146) ? undefined : f < 103 ? HOG_A : HOG_B;
  if (w === "ada" || w === "pal") return (f >= 223 && f < 313) || (f >= 403 && f < 487) ? at(LAB, LAB_X[w === "ada" ? 0 : 1], 0, 0) : undefined;
  if (w === "sca" || w === "scb") return f >= 313 && f < 403 ? at(CTRL, w === "sca" ? -0.36 : 0.36, 0, 0) : undefined;
  return f >= 487 && f < 628 ? BRAIN : undefined;
};
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

// ================================================================ THE CRUNCHES ================================================================
/** every bite: f, p = power (1 = the whole house jumps), at = the mouth (world), n = crumbs, in = shots */
export type Crunch = { f: number; p: number; at: V3; n: number; who: Who; in: number[] };
export const CRUNCHES: Crunch[] = [
  { f: BEAT.bite1, p: 0.8, at: [-0.05, 1.13, 0.34], n: 60, who: "bean", in: [1] }, { f: BEAT.bite2, p: 1.3, at: [-0.03, 1.12, 0.36], n: 110, who: "bean", in: [1] },
  { f: BEAT.eat, p: 0.1, at: [200 + LAB_X[0], 1.13, 0.34], n: 16, who: "ada", in: [4] }, { f: BEAT.eat + 4, p: 0.1, at: [200 + LAB_X[1], 1.13, 0.34], n: 16, who: "pal", in: [4] },
  { f: BEAT.crunch, p: 1.8, at: [HOG_B[0] - 0.02, HOG_B[1] + 0.21, HOG_B[2] + 0.24], n: 170, who: "hog", in: [9] },
];
/** the loudness of the house at f: a decaying sum of all bites heard there */
export const boomAt = (f0: number, tau = 9): number => { const f = hookSide(f0) ? clockOf(f0) : f0; let s = 0; for (const c of CRUNCHES) if (c.p > 0.5 && c.in.includes(viewsAt(f0)[0].id) && f >= c.f) s += c.p * Math.exp(-(f - c.f) / tau); return s; };
/** the frames since the crunch heard now (-1 = none in this picture) + its power */
export const lastCrunch = (f0: number): { g: number; p: number; c: Crunch | null } => { const f = hookSide(f0) ? clockOf(f0) : f0, id = viewsAt(f0)[0].id; let r: { g: number; p: number; c: Crunch | null } = { g: -1, p: 0, c: null }; for (const c of CRUNCHES) if (c.p > 0.5 && c.in.includes(id) && f >= c.f) r = { g: f - c.f, p: c.p, c }; return r; };
/** THE CHANDELIER (rad): a heavy pendulum, kicked by every crunch */
export const swingAt = (f0: number): number => { const f = hookSide(f0) ? clockOf(f0) : f0, id = viewsAt(f0)[0].id; let a = 0.008 * cycSin(f0, 0.5); for (const c of CRUNCHES) if (c.p > 0.5 && c.in.includes(id) && f >= c.f + 3) { const g = f - c.f - 3; a += 0.16 * Math.min(1.2, c.p) * Math.exp(-g / 55) * Math.sin(g * 0.17) * smooth(g / 6); } return a; };
/** the stage curtains billow 0..1.5 */
export const billowAt = (f0: number): number => { const { g, p } = lastCrunch(f0); return g < 4 ? 0 : p * smooth((g - 4) / 5) * Math.exp(-(g - 4) / 24); };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.bite1, h: 0.02, n: 6, an: 3, sq: 0.1 }, { w: "hog", f: BEAT.bite1 + 1, h: 0.09, n: 8, an: 1, sq: 0.14 },
  { w: "bean", f: BEAT.bite2, h: 0.05, n: 8, an: 4, sq: 0.14 }, { w: "hog", f: BEAT.bite2 + 1, h: 0.2, n: 11, an: 1, sq: 0.18 },
  { w: "hog", f: BEAT.yuck, h: 0.05, n: 7, an: 2, sq: 0.12 },
  { w: "ada", f: BEAT.phonesOn, h: 0.03, n: 7, an: 2, sq: 0.13 }, { w: "pal", f: BEAT.phonesOn + 3, h: 0.03, n: 7, an: 2, sq: 0.13 },
  { w: "sca", f: BEAT.up, h: 0.05, n: 8, an: 3, sq: 0.13 }, { w: "scb", f: BEAT.up + 2, h: 0.05, n: 8, an: 3, sq: 0.13 },
  { w: "ada", f: BEAT.fresher, h: 0.06, n: 8, an: 4, sq: 0.13 }, { w: "pal", f: BEAT.fresher + 1, h: 0.06, n: 8, an: 4, sq: 0.13 }, { w: "ada", f: 474, h: 0.04, n: 7, an: 3, sq: 0.1 }, { w: "pal", f: 475, h: 0.04, n: 7, an: 3, sq: 0.1 },
  { w: "mini", f: BEAT.loud, h: 0.03, n: 8, an: 2, sq: 0.1 }, { w: "mini", f: BEAT.fresh, h: 0.05, n: 8, an: 4, sq: 0.13 },
  { w: "bean", f: BEAT.medal, h: 0.05, n: 8, an: 4, sq: 0.13 }, { w: "hog", f: BEAT.medal + 1, h: 0.05, n: 8, an: 2, sq: 0.12 },
  { w: "bean", f: 740, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "bean", f: 767, h: 0.03, n: 7, an: 3, sq: 0.09 },
  { w: "hog", f: BEAT.crunch, h: 0.07, n: 9, an: 3, sq: 0.18 }, { w: "bean", f: BEAT.rise, h: 0.05, n: 8, an: 0, sq: 0.12 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.bite1, kick: 1.1, id: "CRUNCH", in: [1] }, { f: BEAT.bite2, kick: 1.6, id: "CRUNCH", in: [1] },
  { f: BEAT.flop, kick: 0.15, id: "flp", in: [2] }, { f: BEAT.yuck, kick: 0.9, id: "yuck", in: [2] },
  { f: BEAT.eat, kick: 0.15, id: "smallcrunch", in: [4] }, { f: BEAT.phonesOn, kick: 0.5, id: "phones", in: [4] },
  { f: BEAT.duck, kick: 0.3, id: "duck", in: [5] }, { f: BEAT.up, kick: 1.2, id: "UP", in: [5] }, { f: BEAT.full, kick: 0.5, id: "red", in: [5] },
  { f: BEAT.fresher, kick: 1.2, id: "FRESHER", in: [6] },
  { f: BEAT.loud, kick: 1.3, id: "loud", in: [7] }, { f: BEAT.ten1, kick: 0.9, id: "ten", in: [7] }, { f: BEAT.ten2, kick: 0.5, id: "ten", in: [7] }, { f: BEAT.ten3, kick: 0.7, id: "ten", in: [7] },
  { f: BEAT.medal, kick: 0.9, id: "medal", in: [8] },
  { f: BEAT.bubble, kick: 0.3, id: "happened", in: [9] }, { f: BEAT.crunch, kick: 2.0, id: "CRUNCH", in: [9] },
];

// ================================================================ THE CHIPS ================================================================
/** THE CHIP: p = its foot centre (world), s = its height (m); bite 0 whole / 1 a corner is gone (side: + 1 = its right shoulder); gold 0 dull .. 1 shining; face */
export type ChipFace = "cool" | "brave" | "dizzy" | "smug" | "sleepy" | "wow" | "none";
export type Chip = { key: string; p: V3; s: number; rot: number; sq: number; bite: number; side: number; gold: number; face: ChipFace; look: [number, number] };
const chip0 = (key: string, p: V3, s: number, o: Partial<Chip> = {}): Chip => ({ key, p, s, rot: 0, sq: 0, bite: 0, side: 1, gold: 0.55, face: "cool", look: [0, 0], ...o });
/** THE BAG: a low wide square paper bag; p = its foot centre, s = its height; sq; open chips peep out of it */
export const bagAt = (f0: number): { on: boolean; p: V3; s: number; rot: number; sq: number; n: number } => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, o = { on: true, p: [-0.25, 0.722, 0.46] as V3, s: 0.2, rot: 0, sq: 0.01 * cycSin(f0, 1, 0.4), n: 3 };
  if (hk) { o.sq += ring(f, -6, 0.12, 3, 0.9) + ring(f, BEAT.bite1, -0.14, 3, 0.8) + (f >= 65 ? ring(f, BEAT.bite2, -0.2, 3, 0.8) : 0);  return o; }
  if (f < 146) return { ...o, on: false }; if (f < 190) { o.p = [-0.32, 0.722, 0.46]; return o; } if (f < 223) { o.p = [-0.42, 0.722, 0.5]; return o; } if (f < 628) return { ...o, on: false };
  if (f < 729) { o.p = [-0.33, 0.722, 0.5]; o.s = 0.22; return o; } o.p = [0.415, 0.802, -0.44]; o.s = 0.2; if (f < 789) return o; if (f < 817) o.sq += ring(f, BEAT.eat0, 0.14, 3, 0.9) - 0.12 * win(f, BEAT.eat0 - 5, BEAT.eat0, 4, 1) + ring(f, BEAT.crunch, -0.2, 3, 0.8); return o;
};
const quad = (u: number, A: V3, C: V3, B: V3): V3 => [0, 1, 2].map((i) => (1 - u) * (1 - u) * A[i] + 2 * u * (1 - u) * C[i] + u * u * B[i]) as V3;
/** the hero chip's rest on the balustrade between the two bites; where it hangs at the mouth */
const REST: V3 = [-0.06, 0.722, 0.72], AT_MOUTH: V3 = [-0.155, 0.965, 0.4];
export const chipsAt = (f0: number): Chip[] => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, out: Chip[] = [];
  if (hk) {
    const B = BEAT.bite1, A = BEAT.again, S = 0.215;
    if (f < B) { const u = smooth((f + 8) / (B + 8)), v = clamp01((f + 8) / (B + 8)); out.push(chip0("hero", quad(0.6 * u + 0.4 * v, [-0.25, 0.8, 0.44], [-0.33, 1.12, 0.54], AT_MOUTH), S, { rot: -0.5 + 0.62 * u, sq: 0.1 * (1 - u) + 0.05 * Math.sin(f * 0.5), face: "brave", look: [0.7, -0.4], gold: 0.75 })); }
    else if (f < 65) { const g = f - B, u = clamp01((g - 1) / 11), p = f < B + 2 ? AT_MOUTH : jump(f, B + 1, B + 12, AT_MOUTH, REST, 0.07), h = f >= A ? 0 : 0; void h;
      out.push(chip0("hero", p, S, { bite: 1, rot: 0.12 + (f < B + 12 ? -0.9 * Math.sin(u * Math.PI) : 0) * 0.6 - 0.12 * smooth(u) + ring(f, B + 12, 0.12, 4, 0.8) + (f >= A - 4 ? 0.07 * Math.sin((f - A) * 0.9) * smooth((f - A + 4) / 5) : 0), sq: (g < 3 ? -0.18 : 0) + ring(f, B + 12, -0.2, 3, 0.9) + 0.012 * cycSin(f0), face: f < B + 24 ? "dizzy" : "smug", look: [f < A - 6 ? 0 : 0.5, f < A - 6 ? 0 : -0.8], gold: 0.75 })); }
    else if (f < BEAT.bite2) { const u = clamp01((f - 65) / (BEAT.bite2 - 65)); out.push(chip0("hero", quad(smooth(u * 0.5 + 0.5 * u * u), [-0.13, 0.78, 0.5], [-0.19, 0.98, 0.52], [-0.15, 0.965, 0.4]), S, { bite: 1, rot: -0.3 + 0.4 * u, sq: 0.08, face: "brave", look: [0.7, -0.5], gold: 0.8 })); }
    return out;
  }
  if (f >= 223 && f < 313) {        // one plate each: up it hops, a tiny crunch, back it sits
    for (const i of [0, 1]) { const E = BEAT.eat + 4 * i, X = 200 + LAB_X[i], R: V3 = [X - 0.02, 0.752, 0.68], K: V3 = [X - 0.13, 0.98, 0.4]; const up = f < E ? smooth((f - E + 12) / 11) : 1 - smooth((f - E - 2) / 9); out.push(chip0("plate" + i, [R[0] + (K[0] - R[0]) * up, R[1] + (K[1] - R[1]) * up + 0.04 * Math.sin(Math.PI * up), R[2] + (K[2] - R[2]) * up], 0.18, { bite: f >= E ? 1 : 0, rot: 0.12 * up - 0.06 * (1 - up), sq: ring(f, E + 11, -0.16, 3, 0.9) + (f >= E && f < E + 3 ? -0.12 : 0) + 0.012 * cycSin(f, 1, 0.3 * i), face: f < E ? "sleepy" : f < E + 20 ? "dizzy" : "sleepy", gold: 0.2, look: [0, -0.2] })); }
    return out;
  }
  if (f >= 403 && f < 487) {        // THE SAME CHIP: dull ... and suddenly gold
    const g = smooth((f - BEAT.shine) / (BEAT.fresher - BEAT.shine)), F = BEAT.fresher, h = hopA(f, F - 11, 0.04, 12, 5, 0.12), s = f < 438 ? 0.34 : 0.33; out.push(chip0("fresh", [HERO[0], HERO[1] + 0.03 + h.y, HERO[2]], s, { gold: 0.12 + 0.88 * g, sq: h.sq + 0.012 * cycSin(f) * (f < 430 ? 0 : 1), rot: ring(f, F + 1, 0.08, 4, 0.8), face: f < 446 ? "sleepy" : f < F ? "wow" : "smug", look: f < 446 ? [0, 0.1] : [0, -0.6] })); return out;
  }
  if (f >= 487 && f < 628) { const L = BEAT.loud; out.push(chip0("judge", at(BRAIN, -0.34, 0.76 + 0.03 * win(f, L, L + 8, 2, 5), 0.56), f < 550 || f >= 597 ? 0.24 : 0.2, { gold: 0.9, rot: 0.05 * Math.sin(f * 0.2), sq: ring(f, L, 0.16, 3, 0.9) + 0.015 * cycSin(f), face: f < 520 ? "brave" : f < 597 ? "wow" : "smug", look: [0.8, -0.6] })); return out; }
  if (f >= BEAT.eat0 && f < BEAT.crunch) { const u = clamp01((f - BEAT.eat0) / (BEAT.crunch - BEAT.eat0)), M0: V3 = [HOG_B[0] - 0.125, HOG_B[1] + 0.025, HOG_B[2] + 0.12]; out.push(chip0("last", quad(smooth(u), [0.43, 0.9, -0.42], [0.46, 1.22, -0.42], M0), 0.145 - 0.005 * u, { rot: -0.4 + 0.5 * u, sq: 0.08, face: "brave", gold: 1, look: [0.7, 0] })); return out; }
  return out;
};
/** THE SOFT CHIP: p = the middle of its fold (world), w = its width (m); drape 0 (in the air, its corners trail) .. 1 (it lies over the edge); sag = the front hangs lower; lid, sway */
export type Flop = { on: boolean; p: V3; w: number; drape: number; sag: number; rot: number; sq: number; lid: number; look: [number, number]; sway: number };
export const flopAt = (f: number): Flop => {
  const o: Flop = { on: false, p: [0, -30, 0], w: 0.44, drape: 1, sag: 0, rot: 0, sq: 0, lid: 0.45, look: [0, 0], sway: 0 }; if (f < 103 || f >= 190) return o; const E: V3 = [0.0, 0.735, 0.99]; o.on = true; o.w = 0.5;
  if (f < 146) { const F0 = BEAT.flopFly, L = BEAT.flop, A: V3 = [-0.12, 0.98, 0.66]; o.p = f < L ? jump(f, 96, L, A, E, 0.2) : E; o.drape = smooth((f - L + 1) / 5); o.sway = f < L ? 0.5 * Math.sin((f - F0) * 0.42) : ring(f, L, 0.3, 5, 0.6); o.rot = f < L ? 0.16 * Math.sin((f - F0) * 0.36) : ring(f, L, 0.05, 4, 0.7); o.sq = f < L ? 0.06 * Math.sin(f * 0.5) : ring(f, L, -0.12, 3, 0.7); o.sag = 0.6 * smooth((f - BEAT.sag) / 12); o.lid = f < L ? 0.3 : 0.55; o.look = [T(f, [[124, 0], [128, 0], [132, 0.5], [138, 0.5], [142, 0]]), f < 130 ? 0.3 : -0.2]; return o; }
  o.p = [0.0, 0.735, 0.99]; o.w = 0.42; o.sag = 1; o.lid = 0.6; o.look = [0, -0.4]; o.sway = 0.04 * Math.sin(f * 0.12); return o;
};

// ================================================================ THE HOUSE ================================================================
export type Mood = "dream" | "back" | "shock" | "angry" | "yuck" | "happy" | "awe" | "clap";
export type Guest = { mood: Mood; sx: number; y: number; sq: number; rot: number; wigY: number; wigR: number };
/** how long (frames) a crunch takes to reach a guest */
export const delayOf = (s: Seat) => 1 + 3.2 * (Math.hypot(s.p[0] - 0, s.p[1] - 1.2, s.p[2]) - 9.5) / 2.2 + 1.6 * s.ph;
const HOOK_MOODS: [number, Mood][] = [[-99, "clap"], [-3, "dream"], [BEAT.bite1, "shock"], [36, "angry"], [BEAT.bite2, "shock"], [96, "angry"]];
const MOODS: [number, Mood][] = [[103, "angry"], [146, "yuck"], [190, "dream"], [628, "angry"], [BEAT.gold + 2, "awe"], [BEAT.medal, "happy"], [729, "happy"], [789, "dream"], [BEAT.crunch, "shock"], [BEAT.rise, "clap"]];
export const guestAt = (s: Seat, f0: number): Guest => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, M = hk ? HOOK_MOODS : MOODS, d = clamp01(delayOf(s) / 8) * 7, cut = hk ? (f >= 65 ? 65 : -99) : cutAt(f)[0]; let m: Mood = "dream", was: Mood = "dream", F = -99;
  for (const [a, k] of M) { const t = a <= cut || a === -99 ? a : a + d; if (f >= t) { was = m; m = k; F = t; } }
  const away = (q: Mood) => q === "dream" || q === "back", g = f - F, side = (q: Mood): Mood => (q === "dream" && s.stall && !s.near ? "back" : q); let sx = 1, y = 0.012 * Math.sin(f0 * 0.15 + 6 * s.ph), sq = 0, rot = 0.03 * Math.sin(f0 * 0.09 + 9 * s.ph), wigY = 0, wigR = 0;
  if (F > cut && away(was) !== away(m) && g < 4) { sx = Math.max(0.3, Math.abs(Math.cos((Math.PI * (g + 0.5)) / 4))); if (g < 2) m = was; }
  const jolt = (t0: number, p: number) => { const q = f - t0 - d; if (q < 0 || q > 40) return; const n = 9 + 3 * p; if (q < n) { const u = q / n; y += 0.2 * p * 4 * u * (1 - u); sq += 0.1 * Math.cos(u * Math.PI); } else sq += -0.14 * Math.exp(-(q - n) / 2.4) * Math.cos((q - n) * 0.9);
    const N = 13 + 9 * p; if (q < N) { const u = q / N; wigY += (0.34 + 0.2 * s.ph) * p * 4 * u * (1 - u); wigR += (s.i % 2 ? 1 : -1) * (0.3 + 0.35 * s.ph) * Math.sin(Math.PI * u) * p; } else wigR += (s.i % 2 ? 1 : -1) * 0.12 * Math.exp(-(q - N) / 5) * Math.cos((q - N) * 0.8); };
  if (hk) { if (f < 65) jolt(BEAT.bite1, 0.75); else jolt(BEAT.bite2, 1.25); } else if (f >= 789 && f < 817) jolt(BEAT.crunch, 1.5); else if (f >= 680 && f < 729) jolt(BEAT.medal, 0.5);
  if (m === "clap") { const k = hk ? 1 - smooth((f + 7) / 7) : smooth((f - BEAT.rise + 2 - 5 * s.ph) / 5), w = f0 * 0.62 + 6.28 * s.ph; y += (s.near ? 0 : 0.3) * k + 0.1 * k * Math.abs(Math.sin(w)); sq += 0.05 * k * Math.sin(2 * w); rot += 0.1 * k * Math.sin(w); if (!hk && s.i % 3 === 0) { const q = (f - BEAT.rise - 3 - 5 * s.ph) / 21; if (q > 0 && q < 1) { const big = !s.near && [0, 1, 3, 7].includes(s.v); wigY += (big ? (s.p[1] > 3.5 ? 0.45 : 1.0) : 0.16) * 4 * q * (1 - q); if (big) wigR += (s.i % 2 ? 1 : -1) * 6.283 * smooth(q); } } }
  if (s.near) y += 1.42 * nearAt(s, f0);
  if (m === "yuck") { sq -= 0.05; rot += 0.05 * Math.sin(f0 * 0.7 + 7 * s.ph) * win(f, 146, 176, 3, 12); } if (m === "happy") y += 0.03 * Math.abs(Math.sin(f0 * 0.24 + 6 * s.ph));
  return { mood: side(m), sx, y, sq, rot, wigY, wigR };
};
/** the two singers on the stage: eye 0 blissfully closed .. 1 wide; o = the small round mouth; the crown / hat is up in the air */
export const singerAt = (i: number, f0: number): { eye: number; o: number; hop: number; sq: number; rot: number; hat: number; look: number } => {
  const { g, p } = lastCrunch(f0), f = hookSide(f0) ? clockOf(f0) : f0, d = g - 6 - 2 * i, on = g >= 0 && d >= 0, s = Math.sin(f0 * 0.11 + 2 * i), e = on ? smooth(d / 2) : (f >= 103 && f < 190) || (f >= 628 && f < 789) || f >= BEAT.rise ? 1 : 0, u = clamp01(d / 14), h = clamp01(d / (16 + 6 * p));
  const cl = !hookSide(f0) && f >= BEAT.rise ? Math.abs(Math.sin(f0 * 0.5 + i)) : 0;
  return { eye: e, o: e > 0.5 ? (on && d < 22 ? 1 : 0) : 0.35 + 0.3 * Math.max(0, s), hop: (on ? 0.2 * p * 4 * u * (1 - u) : 0) + 0.12 * cl, sq: e > 0.5 ? (on ? ring(d, 14, -0.12, 3, 0.9) : 0) : 0.03 * s, rot: e > 0.5 ? 0.04 * Math.sin(f0 * 0.5 + i) * cl : 0.05 * Math.sin(f0 * 0.055 * 2 + 2 * i), hat: on ? 0.55 * p * 4 * h * (1 - h) : 0, look: 0.6 };
};
/** the house lights 0..1.15 (1 = the gala, 0.1 = the lights are down) */
export const houseAt = (f0: number): number => { const id = viewsAt(f0)[0].id; if (id === 3) return 1 - 0.93 * smooth((f0 - BEAT.dark) / 12); if (id === 8) return 1 - 0.35 * smooth((f0 - BEAT.gold) / 10); if (id === 2) return 1 - 0.45 * smooth((f0 - BEAT.yuck) / 10); return 1; };
/** the stage moon 0 (below the castle) .. 1 (up) */
export const moonAt = (f0: number): number => (viewsAt(f0)[0].id === 3 ? smooth((f0 - BEAT.moon) / (BEAT.moonUp - BEAT.moon)) : 0);
/** the colours drain out of the picture 0..1 */
export const drainAt = (f: number): number => (f < BEAT.yuck || f >= 190 ? 0 : smooth((f - BEAT.yuck) / (BEAT.drained - BEAT.yuck)));
/** the warm golden glow round BEAN, the expert 0..1 */
export const glowAt = (f: number): number => (hookSide(f) ? 0 : f >= 680 && f < 729 ? smooth((f - BEAT.gold) / 12) : f >= 729 && f < 789 ? 0.8 : f >= BEAT.rise ? 0.9 : 0);

// ================================================================ THE STUDY ================================================================
/** the headphones come down: height above the ears (m; 0 = on) */
export const phonesAt = (i: number, f: number): number => { const L = BEAT.phonesOn + 3 * i, a = 283 + 3 * i; return f < a ? 9 : f >= L ? 0 : 1.35 * (1 - ((f - a) / (L - a)) ** 1.7); };
/** the level display: column c (0..8) -> 0..1 of its rows */
export const levelAt = (c: number, f: number): number => {
  const w = 0.5 + 0.5 * Math.sin(f * 0.55 + c * 1.1) * Math.sin(f * 0.23 + c * 2.3), lo = 0.12 + 0.2 * w; if (f < BEAT.wave) return f >= 313 && f < 403 ? lo : 0.2;
  const cr = Math.exp(-(((f - BEAT.wave) * 0.85 - Math.abs(c - 4) * 1.2) ** 2) / 14), A = lo + 0.4 * cr; const u = smooth((f - BEAT.up - 0.7 * Math.abs(c - 4)) / 5); return A + (0.9 + 0.1 * Math.sin(f * 0.9 + c * 1.4) - A) * u;
};
/** the five flat square slider plates slide up by themselves 0..1 */
export const sliderAt = (i: number, f: number) => 0.12 + 0.88 * whip(f, BEAT.slide + 1.4 * i, 9, 0.06, 0.1);
/** the "FRESH" star label on the golden chip 0..1.1 */
export const starAt = (f: number) => labelFrom(f, BEAT.fresher - 1, BEAT.fresher + 5, 900);

// ================================================================ THE BRAIN ================================================================
/** the loudspeakers: their beat 0..1.3 (the whole square membrane swells) */
export const speakAt = (f: number): number => { const L = BEAT.loud, b = f < 487 || f >= 628 ? 0 : Math.max(0, Math.sin((f - 487) * 0.47)) ** 3 * 0.45; return f >= L && f < 597 ? Math.max(b, 1.3 * Math.exp(-(f - L) / 8)) : b; };
/** the score tiles: 0 blank .. 1 flipped to "10" */
export const tileAt = (i: number, f: number): number => (f < 597 ? 0 : whip(f, [BEAT.ten1, BEAT.ten2, BEAT.ten3][i] - 3, 6, 0.1, 0.16));
/** THE MEDAL (a flat square rosette): y above its place (m), k = scale 0..1.2 on the jacket */
export const medalAt = (f0: number): { k: number; fly: number } => { if (hookSide(f0) || f0 < 688) return { k: 0, fly: 0 }; const u = clamp01((f0 - 688) / (BEAT.medal - 688)); return { k: f0 < BEAT.medal ? 0 : 1 + ring(f0, BEAT.medal, 0.3, 3, 0.9), fly: f0 < BEAT.medal && f0 >= 688 ? 1 - u * u : 0 }; };
/** the flowers of the ovation: 0..1 how thick they fall (they start at BEAT.rise and the last ones land in frame ~ 14 of the hook) */
export const flowersAt = (f0: number): number => (hookSide(f0) ? (clockOf(f0) < 16 ? 1 : 0) : f0 >= BEAT.rise ? 1 : 0);
/** the clock of the flowers (frames since the ovation, runs on through frame 0) */
export const flowerClock = (f0: number): number => (f0 >= BEAT.rise ? f0 - BEAT.rise : f0 + TOTAL - BEAT.rise);

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook" | "yuck";
export type Costume = "day";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (px); eyeK 0..1 (the eyes GROW), pupil (1 = normal); sqz 0..1 (eyes pressed shut "> <"); sick 0..1 (green cheeks); phones 0 / 1; fluff 0..1.3 = the hedgehog's spines stand; mono 0..1 = its monocle is up in the air; curl 0..1 = a ball; bow 0..1 */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; sqz: number; sick: number; phones: number; fluff: number; mono: number; curl: number; bow: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "day", blow: 0, sqz: 0, sick: 0, phones: 0, fluff: 0, mono: 0, curl: 0, bow: 0, ...o });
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
/** chewing: a soft pulse 0..1 */
const chew = (f: number) => 0.5 + 0.5 * Math.sin(f * 0.8);
const beanAct = (f0: number): Pose => {
  const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p);
  if (hk && f < 65) {               // the chip is on its way ... CRUNCH ... oh. Everybody? ... mmh! ... one more
    const B = BEAT.bite1, z = smooth((f - B) / 2), bl = win(f, 34, 52, 3, 4), an = 1 - smooth((f - B + 1) / 2);
    o.turn = T(f, [[-9, -0.18], [8, -0.2], [B + 2, 0], [18, 0], [23, 0.34], [28, 0.34], [32, 0], [52, 0], [57, -0.24], [65, -0.24]]); o.look = [T(f, [[-9, -0.6], [2, -0.8], [B - 1, -0.6], [B + 1, 0], [18, 0], [21, 0.9], [27, 0.9], [30, -0.3], [33, 0], [50, 0], [54, -0.8], [65, -0.7]]), T(f, [[-9, 0.2], [B - 1, 0.6], [B + 1, 0], [50, 0], [55, 0.85], [65, 0.6]])];
    o.lean = T(f, [[-9, -0.01], [6, 0.03], [B, -0.03], [B + 4, 0.015], [30, 0], [42, -0.03], [50, 0.03], [58, 0.0], [65, 0.02]]); o.bend = 0.9 * o.lean; o.tilt = T(f, [[-9, 0.03], [8, 0.08], [B, -0.05], [22, 0.02], [36, -0.08], [44, 0.08], [52, -0.03], [65, -0.05]]); o.sq = 0.03 * an * smooth((f + 9) / 12) - 0.05 * win(f, B, B + 5, 1, 4) + 0.012 * Math.sin(f * 0.8) * bl; o.pitch = 0.15 * an - 0.2 * bl;
    o.brow = T(f, [[-9, 5], [B - 2, 9], [B + 2, 15], [30, 13], [36, 8], [52, 6], [58, 9], [65, 10]]); o.eyeK = 0.25 * an + 0.75 * z * (1 - smooth((f - 30) / 5)) + 0.25 * smooth((f - 54) / 5); o.pupil = 1 - 0.28 * z * (1 - smooth((f - 30) / 5)); o.sqz = win(f, B - 1, B + 5, 1, 1); o.happy = bl > 0.5 ? 1 : 0; o.cheek = z * (f < 34 ? 0.75 : 0.45 + 0.35 * chew(f)) * (1 - smooth((f - 52) / 4)); o.mouth = f < B - 1 ? "purse" : f < 34 ? "flat" : f < 54 ? "smile" : "crook"; o.mk = 0.75; o.shrug = 0.03 * win(f, B + 6, 34, 4, 6) + 0.025 * bl; o.blush = 0.8 + 0.4 * bl; o.ear = 0.25 * win(f, B, B + 9, 1, 6); return o;
  }
  if (hk) {                         // THE SECOND BITE: he leans back ... CRUNCH ... bliss, and he does not care at all
    const B = BEAT.bite2, z = smooth((f - B) / 1.5), an = smooth((f - 65) / 6) * (1 - z), bl = smooth((f - B - 7) / 3), sl = smooth((f - 95) / 3); o.turn = T(f, [[65, -0.2], [B - 1, -0.1], [B + 2, 0], [94, 0], [99, 0.3], [103, 0.32]]); o.look = [T(f, [[65, -0.8], [B, -0.4], [B + 6, 0], [94, 0], [97, 0.9]]), T(f, [[65, 0.7], [B, 0.4], [B + 6, 0], [103, 0.05]])];
    o.sq = 0.05 * an - 0.07 * win(f, B, B + 5, 1, 4) + 0.014 * Math.sin(f * 0.8) * bl; o.lean = T(f, [[65, 0], [B - 1, 0.035], [B + 1, -0.04], [B + 6, 0.02], [92, -0.015], [103, 0.01]]); o.bend = o.lean; o.tilt = T(f, [[65, -0.03], [B - 1, 0.06], [B + 1, -0.07], [84, 0.06], [92, -0.05], [100, 0.05]]); o.brow = T(f, [[65, 10], [B, 15], [B + 3, 4], [84, 9], [96, 6], [100, 12]]); o.eyeK = 0.35 * an + 0.2 * sl; o.sqz = win(f, B - 1, B + 8, 1, 1); o.happy = bl > 0.5 && sl < 0.5 ? 1 : 0; o.cheek = z * (0.45 + 0.4 * chew(f)); o.mouth = f < B - 1 ? "purse" : f < B + 7 ? "flat" : "grin"; o.mk = 0.8; o.shrug = 0.03 * bl; o.blush = 1.1; o.ear = 0.35 * win(f, B, B + 10, 1, 6); o.pitch = -0.15 * bl; return o;
  }
  if (f < 146) {                    // the soft one: he waits for a crunch ... flp ... he looks down, he looks at us
    const L = BEAT.flop; o.turn = T(f, [[103, -0.1], [L, 0], [146, 0]]); o.look = [T(f, [[103, -0.4], [115, -0.2], [L, 0], [146, 0]]), T(f, [[103, 0.3], [112, -0.3], [L, 0.95], [136, 0.95], [140, 0], [146, 0]])]; o.pitch = T(f, [[103, 0], [112, -0.15], [L, 0.5], [135, 0.55], [140, 0.05]]); o.brow = T(f, [[103, 9], [114, 13], [L, 11], [L + 5, 6], [137, 3], [142, 13]]); o.eyeK = 0.3 + 0.35 * win(f, L, 137, 2, 6); o.mouth = f < L ? "smile" : f < 138 ? "o" : "flat"; o.mk = f < L ? 0.8 : 0.4; o.lean = T(f, [[103, 0], [114, -0.02], [L + 3, 0.02], [146, 0]]); o.bend = o.lean; o.tilt = T(f, [[103, 0.03], [115, -0.05], [L + 4, 0.07], [146, 0.05]]); o.sq = -0.03 * smooth((f - L) / 5); o.shrug = 0.02 * win(f, 108, L + 2, 4, 3); return o;
  }
  if (f < 190) {                    // DISGUSTING!: the whole body shudders
    const g = f - 146, w = Math.sin(g * 1.0) * Math.exp(-g / 14), k = 1 - smooth((f - 172) / 6); o.sick = smooth(g / 8); o.sqz = f < 166 ? 1 : 0; o.mouth = "yuck"; o.mk = 1; o.lean = 0.05 * w - 0.02; o.bend = 0.05 * Math.sin(g * 1.0 - 0.6) * Math.exp(-g / 14); o.tilt = -0.1 * Math.sin(g * 1.0 - 0.4) * Math.exp(-g / 14) + 0.05; o.turn = T(f, [[146, 0.1], [150, 0.22], [168, 0.2], [174, 0], [190, 0]]); o.shrug = 0.055 * k + 0.02; o.neck = -0.014 * k; arms(o, 0.02 * k, 0.03 * k); o.brow = f < 166 ? -6 : T(f, [[166, -4], [174, 8], [190, 8]]); o.look = [T(f, [[166, 0], [170, -0.1], [190, 0]]), T(f, [[166, 0.9], [173, 0.9], [177, 0]])]; o.lidL = o.lidR = 0.28; o.worry = 7 * smooth((f - 168) / 5); o.blush = 0.2; o.sq = -0.05 * k; return o;
  }
  if (f < 223) {                    // the lights go down: he turns to the stage ... and slowly to us, one brow up
    const u = smooth((f - 194) / 6); o.turn = T(f, [[190, 0], [193, 0], [200, -0.42], [209, -0.4], [215, 0], [223, 0]]); o.look = [T(f, [[190, 0], [193, 0], [197, -0.8], [208, -0.8], [211, 0]]), T(f, [[190, -0.4], [198, -0.3], [208, -0.35], [212, 0.02]])]; o.eyeK = 0.15 + 0.4 * u; o.brow = T(f, [[190, 4], [200, 11], [209, 9], [215, 12]]); o.bR = 6 * smooth((f - 212) / 4); o.mouth = f < 210 ? "o" : "half"; o.mk = 0.5; o.lean = T(f, [[190, 0], [200, -0.035], [209, -0.03], [216, 0.02], [223, 0.02]]); o.bend = 0.8 * o.lean; o.tilt = T(f, [[190, 0], [200, -0.05], [216, 0.06], [223, 0.05]]); o.shrug = 0.025 * win(f, 209, 230, 4, 8); return o;
  }
  if (f < 680) {                    // so ... you're not a noisy eater (hundreds of eyes)
    const w = smooth((f - 655) / 8); o.turn = T(f, [[628, 0], [634, 0], [640, 0.4], [648, 0.38], [654, -0.36], [662, -0.34], [668, 0.02], [680, 0]]); o.look = [T(f, [[628, 0], [633, 0.85], [648, 0.9], [651, -0.9], [662, -0.85], [666, 0]]), T(f, [[628, 0.02], [664, 0.1], [670, 0.05]])]; o.brow = 12; o.worry = 8; o.eyeK = 0.45; o.pupil = 0.8; o.mouth = f < 664 ? "flat" : "wobble"; o.mk = 0.7; o.sq = -0.03 - 0.035 * w; o.shrug = 0.03 + 0.03 * w; o.neck = -0.008 * w; o.lean = T(f, [[628, 0], [642, 0.02], [656, -0.02], [668, 0]]); o.bend = o.lean; o.tilt = T(f, [[628, 0.02], [642, 0.04], [656, -0.05], [670, 0.04]]); o.blush = 1.4; return o;
  }
  if (f < 729) {                    // ... a food EXPERT!
    const M = BEAT.medal, k = smooth((f - M) / 3); o.turn = T(f, [[680, 0], [688, 0.1], [699, 0.12], [M, 0], [729, 0]]); o.look = [T(f, [[680, 0], [687, 0.4], [M - 1, 0.5], [M + 2, 0]]), T(f, [[680, 0], [687, -0.9], [696, -0.4], [M - 1, 0.7], [M + 2, 0]])]; o.pitch = T(f, [[680, 0], [688, -0.35], [M - 1, 0.35], [M + 3, -0.25]]); o.eyeK = 0.5 * (1 - k); o.brow = T(f, [[680, 13], [M, 12], [M + 4, 8]]); o.mouth = f < M - 1 ? "o" : "grin"; o.mk = f < M - 1 ? 0.35 : 1; o.happy = f >= M + 1 && f < 721 ? 1 : 0; o.shrug = 0.03 * k; o.sq = 0.035 * k; o.lean = T(f, [[680, 0], [M, 0], [M + 5, -0.03], [716, 0.03], [729, 0]]); o.bend = -0.6 * o.lean; o.tilt = -1.6 * o.lean; o.blush = 1.2; arms(o, 0.01 * k, 0.025 * k); return o;
  }
  if (f < 789) {                    // happened to you?
    o.turn = T(f, [[729, -0.1], [734, 0], [756, 0.02], [775, 0.05], [789, 0.05]]); o.look = [T(f, [[729, 0], [789, 0]]), 0.02]; o.mouth = "grin"; o.mk = 0.95; o.brow = T(f, [[729, 5], [740, 13], [748, 5], [762, 5], [768, 12], [780, 6]]); o.lean = T(f, [[729, 0.02], [738, -0.05], [750, 0.035], [760, 0.03], [768, -0.045], [780, 0.02], [789, 0.01]]); o.bend = -0.7 * o.lean; o.tilt = 1.4 * o.lean; o.shrug = 0.025 * win(f, 735, 750, 4, 6) + 0.025 * win(f, 763, 777, 3, 7); o.eyeK = 0.2; o.sq = 0.012 * cycSin(f, 1); return o;
  }
  if (f < 817) { o.turn = 0.4; o.look = [0.9, 0.2]; o.mouth = "o"; o.mk = 0.4; o.eyeK = 0.6; o.brow = 14; return o; }
  // THE OVATION: he stares at the hedgehog ... and beams
  const j = smooth((f - 824) / 3); o.turn = T(f, [[817, 0.42], [830, 0.4], [836, 0.15], [843, 0.1]]); o.look = [T(f, [[817, 0.9], [830, 0.8], [835, 0]]), T(f, [[817, 0.2], [835, 0]])]; o.eyeK = 0.95 * (1 - j) + 0.25; o.pupil = 0.75 + 0.25 * j; o.brow = T(f, [[817, 18], [826, 10], [843, 8]]); o.mouth = f < 825 ? "o" : "grin"; o.mk = f < 825 ? 0.8 : 1; o.happy = f > 827 ? 1 : 0; o.lean = 0.04 * Math.sin((f - 822) * 0.4) * j; o.bend = 0.6 * o.lean; o.tilt = -1.2 * o.lean; o.blush = 1.2; return o;
};
/** THE HEDGEHOG: the most elegant animal in the house. Shock, outrage, disgust ... and then one chip */
const hogAct = (f0: number): Pose => {
  const f = hookSide(f0) ? clockOf(f0) : f0, p = placeOf("hog", f0); if (!p) return OFF; const o = P0(p, { mouth: "flat", mk: 0.55, blush: 0.6, wide: 0.9 });
  if (f < 65) { const B = BEAT.bite1 + 1, z = smooth((f - B) / 2), y = smooth((f - 24) / 5); o.lidL = o.lidR = f < B ? 1 : 0.34 * y; o.happy = 0; o.tilt = f < B ? 0.06 * Math.sin((f + 9) * 0.2) : 0.05 * y; o.turn = f < B ? -0.15 : -0.5; o.look = [f < B ? 0 : -0.8, 0]; o.fluff = 1.05 * Math.exp(-Math.max(0, f - B) / 12) * z + 0.3 * y; o.mono = whip(f, B, 4, 0, 0) * (1 - smooth((f - B - 12) / 4)); o.eyeK = 0.9 * z * (1 - y); o.pupil = 1 - 0.3 * z * (1 - y); o.brow = f < B ? 4 : T(f, [[B, 14], [24, 12], [30, -9], [54, -9], [59, 13]]); o.mouth = f < B ? "smile" : f < 26 ? "o" : f < 56 ? "frown" : "wobble"; o.sq = 0.006 * cycSin(f0, 1) + 0.02 * y; if (f > 54) { o.eyeK = 0.7 * smooth((f - 54) / 4); o.lidL = o.lidR = 0; o.fluff = 0.5; } return o; }
  if (f < 103) { const B = BEAT.bite2 + 1, z = smooth((f - B) / 1.5), y = smooth((f - 90) / 5); o.turn = -0.45; o.look = [-0.8, 0]; o.eyeK = 0.7 + 0.3 * z - 0.7 * y; o.pupil = 0.8 - 0.2 * z * (1 - y); o.lidL = o.lidR = 0.4 * y; o.brow = T(f, [[65, 13], [B, 17], [90, 15], [96, -10]]); o.mouth = f < B ? "wobble" : f < 91 ? "o" : "frown"; o.mk = 0.8; o.fluff = 0.4 + 0.95 * z * Math.exp(-Math.max(0, f - B) / 20); o.mono = whip(f, B, 5, 0, 0) * (1 - smooth((f - B - 18) / 5)); o.tilt = ring(f, B, 0.18, 7, 0.5); o.lean = 0.012 * Math.sin(f * 2) * z * (1 - y); return o; }
  if (f < 190) { const C = BEAT.curl, k = smooth((f - C) / 4); o.sick = smooth((f - 148) / 6); o.sqz = f < 162 ? 1 : 0; o.mouth = "yuck"; o.mk = 1; o.turn = -0.35; o.look = [-0.7, 0.4]; o.lean = 0.08 * Math.sin((f - 146) * 1.0) * Math.exp(-(f - 146) / 12); o.tilt = -o.lean; o.fluff = 0.5 + 0.2 * k; o.curl = k * (1 + ring(f, C + 4, 0.12, 4, 0.8)); o.brow = 9; o.worry = 8; o.sq = ring(f, C + 3, -0.12, 3, 0.8); o.eyeK = f < 162 ? 0 : 0.5; return o; }
  if (f < 680) { o.turn = -0.5; o.look = [-0.85, -0.05]; o.brow = T(f, [[628, -8], [650, -8], [655, -13], [680, -13]]); o.lidL = o.lidR = 0.34; o.mouth = "frown"; o.mk = 0.9; o.fluff = 0.25 + 0.2 * win(f, 650, 664, 3, 8); o.tilt = T(f, [[628, 0.02], [650, 0.02], [656, -0.08], [680, -0.06]]); o.lean = T(f, [[628, 0], [650, 0], [657, -0.06], [680, -0.05]]); o.sq = 0.006 * cycSin(f, 1); return o; }
  if (f < 729) { const M = BEAT.medal + 1, k = smooth((f - M) / 2); o.turn = -0.45; o.look = [-0.85, T(f, [[680, -0.05], [688, -0.7], [M, 0.1]])]; o.eyeK = 0.3 + 0.6 * k; o.pupil = 0.85; o.brow = T(f, [[680, -4], [688, 9], [M, 11], [M + 3, 17]]); o.mouth = f < M ? "flat" : "o"; o.mk = 0.7; o.mono = whip(f, M, 5, 0, 0) * (1 - smooth((f - M - 12) / 4)); o.fluff = 0.8 * k * Math.exp(-Math.max(0, f - M) / 9); o.tilt = -0.05; return o; }
  if (f < 789) { o.turn = T(f, [[729, -0.4], [742, -0.4], [748, 0], [764, 0], [770, -0.35], [780, -0.35], [785, 0]]); o.look = [T(f, [[729, -0.8], [742, -0.8], [746, 0], [764, 0], [768, -0.8], [780, -0.5], [784, 0]]), T(f, [[768, 0], [772, 0.7], [782, 0.7], [785, 0]])]; o.lidL = o.lidR = 0.3; o.brow = T(f, [[729, 3], [744, 2], [750, 8], [764, 2], [772, 10]]); o.mouth = f < 768 ? "flat" : "purse"; o.mk = 0.6; o.tilt = T(f, [[729, -0.03], [750, 0.05], [770, -0.05]]); o.sq = 0.008 * cycSin(f, 1); return o; }
  const C = BEAT.crunch;
  if (f < 817) {                    // THE LAST LAUGH: left ... right ... us ... one chip
    const z = smooth((f - C) / 1.5), an = win(f, BEAT.eat0 + 3, C + 1, 4, 1); o.turn = T(f, [[789, 0], [BEAT.seeL + 1, -0.55], [BEAT.seeR - 1, -0.55], [BEAT.seeR + 2, 0.55], [BEAT.seeUs - 1, 0.55], [BEAT.seeUs + 1, 0], [BEAT.eat0 + 3, -0.12], [C, -0.12], [C + 2, 0]]); o.look = [T(f, [[789, 0], [BEAT.seeL, -0.95], [BEAT.seeR - 1, -0.95], [BEAT.seeR + 1, 0.95], [BEAT.seeUs - 1, 0.95], [BEAT.seeUs + 1, 0], [BEAT.eat0 + 2, -0.6], [C, -0.3]]), T(f, [[BEAT.eat0, 0], [BEAT.eat0 + 3, -0.1], [C - 1, 0.6]])];
    o.brow = T(f, [[789, 4], [BEAT.seeUs, 5], [BEAT.eat0, 12], [C, 12]]); o.eyeK = 0.2 + 0.35 * win(f, BEAT.eat0, C, 3, 1); o.lidL = o.lidR = 0.2 * (1 - smooth((f - BEAT.eat0) / 2)); o.mouth = f < C - 1 ? "purse" : "flat"; o.mk = 0.7; o.sqz = f >= C - 0.5 ? 1 : 0; o.sq = 0.06 * an - 0.1 * z; o.fluff = 1.3 * z; o.mono = z; o.tilt = 0.06 * an; o.cheek = 0.8 * z; o.shrug = 0.02 * an; o.blush = 0.8 + 0.4 * z; return o;
  }
  const b = win(f, BEAT.bow, 840, 6, 5); o.bow = b; o.happy = f > 820 ? 1 : 0; o.sqz = f <= 820 ? 1 : 0; o.mouth = f < 821 ? "flat" : "smile"; o.mk = 1; o.fluff = 1.3 * Math.exp(-(f - 817) / 7); o.mono = 1 - smooth((f - 819) / 4); o.blush = 1.3; o.cheek = 0.5 * (1 - smooth((f - 822) / 4)); o.sq = 0.03 - 0.02 * b; o.turn = -0.06; return o;
};
const labAct = (w: "ada" | "pal", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), i = w === "ada" ? 0 : 1, sd = i ? -1 : 1, E = BEAT.eat + 4 * i, L = BEAT.phonesOn + 3 * i;
  if (f < 313) {                    // chips. well. chips.
    const e = win(f, E - 12, E + 1, 4, 1), z = smooth((f - E) / 2), ph = smooth((f - L) / 2); o.phones = f >= L ? 1 : 0; o.lidL = o.lidR = 0.3 * (1 - ph) * (1 - e); o.turn = T(f, [[223, 0], [232, 0.18 * sd], [246, 0.18 * sd], [252, 0], [E - 10, -0.12], [E, -0.1], [E + 6, 0], [288, 0], [313, 0]]); o.look = [T(f, [[223, 0], [231, 0.6 * sd], [246, 0.6 * sd], [251, 0], [E - 10, -0.4], [E, -0.3], [E + 6, 0]]), T(f, [[223, 0.2], [E - 12, 0.9], [E, 0.5], [E + 5, 0], [285 + 3 * i, 0], [289 + 3 * i, -0.9], [L, -0.8], [L + 3, 0]])];
    o.pitch = T(f, [[284, 0], [290 + 3 * i, -0.3], [L, -0.2], [L + 3, 0.05]]); o.brow = T(f, [[223, 3], [E - 8, 9], [E + 3, 4], [288, 6], [L - 3, 12], [L + 2, 14], [313, 7]]); o.mouth = f < E - 2 ? "flat" : f < E + 14 ? "flat" : f < L ? "flat" : "smile"; o.mk = 0.6; o.cheek = z * (1 - smooth((f - E - 14) / 5)) * (0.35 + 0.25 * chew(f)); o.eyeK = 0.15 + 0.5 * win(f, L - 9, L + 12, 4, 6); o.neck = -0.012 * win(f, L, L + 6, 1, 5); o.tilt = 0.04 * Math.sin(f * 0.13 + 2 * i) + ring(f, L, 0.07 * sd, 4, 0.8); o.lean = 0.02 * Math.sin(f * 0.13 + 2 * i); o.bend = o.lean; o.sq = 0.01 * cycSin(f, 1, 0.3 * i); return o;
  }
  o.phones = 1; const G = BEAT.fresher + i, k = smooth((f - G) / 3);
  if (f < 438) { const b = smooth((f - BEAT.still) / 2); o.eyeK = 0.3 + 0.65 * b; o.pupil = 1 - 0.3 * b; o.brow = 6 + 10 * b; o.mouth = "flat"; o.mk = 0.5; o.look = [T(f, [[403, 0], [422, 0], [425, 0.55 * sd], [438, 0.55 * sd]]), T(f, [[403, 0], [422, 0], [425, 0.8]])]; o.sq = 0.03 * b; o.shrug = 0.02 * b; return o; }
  const w0 = Math.sin((f - G) * 0.42 + i * 0.5); o.look = [0.5 * sd * (1 - k), T(f, [[438, 0.9], [447, 0.9], [G - 6, 0.3], [G, 0.4]])]; o.turn = 0.06 * sd; o.pitch = 0.2 * (1 - k); o.eyeK = 0.25 + 0.2 * win(f, 445, G + 2, 6, 3); o.happy = k > 0.6 && f > G + 4 ? 1 : 0; o.brow = T(f, [[438, 10], [450, 15], [G, 17], [G + 6, 8]]); o.mouth = f < G ? "o" : "grin"; o.mk = f < G ? 0.4 + 0.4 * smooth((f - 446) / 8) : 1; o.lean = (0.03 * sd) * smooth((f - 440) / 8) * (1 - k) + 0.035 * w0 * k; o.bend = 0.8 * o.lean; o.tilt = 0.05 * sd * (1 - k) - 0.06 * w0 * k; o.blush = 0.8 + 0.5 * k; o.shrug = 0.02 * k; return o;
};
const sciAct = (w: "sca" | "scb", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), i = w === "sca" ? 0 : 1, sd = i ? -1 : 1, D = BEAT.duck;
  if (f < 344) { o.turn = T(f, [[313, 0.1 * sd], [322, 0.1 * sd], [328 + i, -0.1 * sd], [336, -0.1 * sd], [341, 0]]); o.look = [T(f, [[313, 0], [322, 0.3 * sd], [327, -0.8 * sd], [335, -0.8 * sd], [339, 0]]), 0.1]; o.brow = 5; o.mouth = "flat"; o.mk = 0.6; o.lidL = o.lidR = 0.15; o.lean = 0.02 * Math.sin(f * 0.16 + 2 * i); o.bend = o.lean; o.tilt = 0.05 * Math.sin(f * 0.16 + 2 * i - 0.6); o.sq = 0.012 * cycSin(f, 1, 0.3 * i); return o; }
  if (f < 371) {                    // SECRETLY: they duck behind the desk ... look at each other ... and grin
    const k = whip(f, D - 1, 7, 0.05, 0.12), u = smooth((f - 361) / 6); o.p = [p[0], p[1] - 0.26 * k, p[2]]; o.shrug = 0.03 * k; o.turn = T(f, [[344, 0], [349, -0.35 * sd], [354, -0.35 * sd], [358, 0.45 * sd], [371, 0.45 * sd]]); o.look = [T(f, [[344, 0], [347, -0.95 * sd], [353, -0.95 * sd], [356, 0.95 * sd], [371, 0.95 * sd]]), 0]; o.eyeK = 0.45; o.brow = T(f, [[344, 12], [356, 12], [361, 5], [364, 11], [367, 5], [371, 9]]); o.mouth = f < 360 ? "purse" : "grin"; o.mk = 0.8; o.sq = -0.03 * k; o.tilt = 0.06 * sd * u; return o; }
  const U = BEAT.up + 2 * i, z = smooth((f - U) / 2), w1 = Math.sin((f - U) * 0.9); o.turn = T(f, [[371, 0.35 * sd], [378, 0.2 * sd], [U, 0], [403, 0]]); o.look = [T(f, [[371, 0.8 * sd], [376, 0.3 * sd], [U, 0]]), T(f, [[371, 0], [377, 0.8], [U - 1, 0.8], [U + 1, -0.3], [403, 0]])]; o.brow = T(f, [[371, 6], [U, 8], [U + 2, 17], [403, 14]]); o.eyeK = 0.3 + 0.65 * z; o.pupil = 1 - 0.25 * z; o.mouth = f < U ? "crook" : "grin"; o.mk = 0.9; o.lean = 0.025 * w1 * z; o.bend = 0.02 * w1 * z; o.tilt = -0.05 * w1 * z; o.shrug = 0.035 * z; o.ear = 0.35 * win(f, U, U + 12, 2, 8); o.sq = -0.03 * win(f, U - 7, U, 5, 1); return o;
};
/** MINI, the food critic: he does not look at the food at all */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p), L = BEAT.listens, C = BEAT.loud, F0 = BEAT.fresh;
  if (f < 550) { const k = smooth((f - L + 3) / 4), w = Math.sin((f - L) * 0.235); o.turn = T(f, [[487, 0], [494, -0.2], [502, -0.2], [L - 2, 0.34], [L + 5, 0.24], [550, 0.2]]); o.look = [T(f, [[487, 0], [493, -0.7], [501, -0.7], [505, 0]]), T(f, [[487, 0], [493, 0.8], [501, 0.8], [505, 0]])]; o.lidL = o.lidR = f < L - 3 ? T(f, [[487, 0.35], [500, 0.35], [L - 3, 0.6]]) : 1; o.brow = T(f, [[487, 2], [494, 8], [502, 4], [L, 12], [550, 11]]); o.mouth = f < L ? "flat" : "smile"; o.mk = 0.6; o.ear = 0.9 * k * (0.85 + 0.15 * w); o.tilt = 0.1 * k * w + 0.05 * k; o.lean = 0.035 * k * w; o.bend = 0.03 * k * Math.sin((f - L) * 0.235 - 0.7); o.pitch = -0.25 * k; o.sq = 0.01 * cycSin(f, 1); o.shrug = 0.012 * k; return o; }
  if (f < 597) { const z = smooth((f - C) / 2), an = win(f, 556, C + 1, 8, 1), w = Math.sin((f - C) * 0.9) * Math.exp(-Math.max(0, f - C) / 10); o.lidL = o.lidR = 1; o.brow = T(f, [[550, 10], [C - 2, 5], [C + 1, 19], [584, 13]]); o.mouth = f < C ? "purse" : f < 578 ? "o" : "grin"; o.mk = f < 578 ? 0.6 : 0.8; o.ear = 0.85 + 0.6 * z * Math.exp(-Math.max(0, f - C) / 14); o.fly = 0.9 * z * Math.exp(-Math.max(0, f - C) / 9); o.sq = 0.04 * an - 0.05 * win(f, C, C + 5, 1, 4); o.lean = 0.05 * w; o.tilt = -0.08 * w + 0.05 * an; o.bend = 0.03 * w; o.shrug = 0.02 * an + 0.03 * z * Math.exp(-Math.max(0, f - C) / 12); o.pitch = -0.2 - 0.15 * z; o.blush = 0.8 + 0.5 * z; o.turn = 0.12 * (1 - z); return o; }
  const z = smooth((f - F0) / 2); o.lidL = o.lidR = f < F0 ? T(f, [[597, 1], [602, 1], [604, 0]]) : 0; o.eyeK = 0.25 + 0.2 * z; o.brow = T(f, [[597, 8], [F0, 14], [620, 9]]); o.mouth = f < F0 ? "smile" : "grin"; o.mk = 0.95; o.look = [0, 0.02]; o.lean = T(f, [[597, 0], [F0 - 1, 0.02], [F0 + 4, -0.03], [620, 0.02]]); o.bend = -0.5 * o.lean; o.tilt = -1.6 * o.lean; o.pitch = -0.15; o.shrug = 0.025 * z; o.blush = 1; o.happy = f > 616 ? 1 : 0; o.ear = 0.3 * (1 - z); return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [59, 101, 118, 139, 180, 213, 219, 631, 645, 651, 666, 676, 685, 697, 724, 733, 757, 777], hog: [66, 641, 668, 693, 733, 745, 761, 779, 800], ada: [226, 247, 262, 309, 419, 444], pal: [234, 252, 283, 311, 421, 452], sca: [318, 337, 350, 364, 379, 398], scb: [325, 340, 356, 367, 383], mini: [491] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "hog" ? hogAct(f) : who === "ada" || who === "pal" ? labAct(who, f) : who === "sca" || who === "scb" ? sciAct(who, f) : miniAct(f); if (!o.on) return o;
  { const g = hookSide(f) ? clockOf(f) : f, hk = hookSide(f); for (const h of HOPS) if (h.w === who && (h.f < SHOTS[0].b) === hk) { const [a, b] = hk ? [h.f < 65 ? -13 : 65, h.f < 65 ? 65 : 103] : cutAt(h.f + 1), q = g >= a && g < b ? hopA(g, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += q.sq; }
    if (o.happy < 0.1 && o.sqz < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); } }
  o.sq += 0.007 * cycSin(f, 1, ALL.indexOf(who) * 0.29) * (f >= BEAT.still && f < 422 ? 0 : 1); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.232, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [731, 789], TELL_WIN: [number, number] = [762, 789];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 3, BEAT.labelsOff, 4), bob: f > 768 && f < 789 ? Math.abs(Math.sin(((f - 768) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const CP_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  chip: "#ffc93a", chipDk: "#e88a1c", chipHi: "#fff2a0", dull: "#dcb878", dullDk: "#a87a48", soft: "#e6dc9c", softDk: "#a89a5c", bagA: "#ffe9b8", bagB: "#e8343c", bagDk: "#d89a5c",
  velvet: "#c0163c", velvetDk: "#7a0a30", gold: "#ffc24a", goldDk: "#c8742a", goldHi: "#fff0b0",
  hog: "#8a5a48", hogDk: "#4a2a3a", hogHi: "#d09a6a", hogFace: "#ffe4c0", tail: "#23264e", tailDk: "#12122e",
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
const X = (x: number): V3 => [x, 0, 0], HX = (x = 0, y = 0): V3 => at(HOG_B, x, y, 0), LX = (x: number): V3 => at(LAB, x, 0, 0), KX = (x: number): V3 => at(CTRL, x, 0, 0), BX = (x: number): V3 => at(BRAIN, x, 0, 0);
/** THE HOOK camera (wrapped clock -9 .. 102; cut at 65) */
const HOOK_A: CK[] = [FR(-9, X(0.06), 1.15, 0.485, 40, -1, { cy: 1.32 }), FR(65, X(0.06), 1.1, 0.49, 40, 1, { cy: 1.32, ease: "push" })];
const HOOK_B: CK[] = [FR(65, X(0.07), 1.04, 0.47, 40, 5, { cy: 1.3 }), FR(74, X(0.07), 1.0, 0.47, 40, 5, { cy: 1.3, ease: "push" }), FR(80, X(0.12), 1.16, 0.435, 42, 3, { cy: 1.3, ease: "hit" }), FR(103, X(0.12), 1.12, 0.43, 42, 2, { cy: 1.34, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  2: [FR(103, X(0.0), 1.46, 0.285, 40, -4, { cy: 1.4 }), FR(146, X(0.0), 1.36, 0.265, 40, -2, { cy: 1.38, ease: "push" }), FR(146, X(0.3), 1.62, 0.41, 40, -2, { cy: 1.46 }), FR(190, X(0.3), 1.57, 0.41, 40, -3, { cy: 1.46, ease: "push" })],
  3: [FR(190, X(-0.3), 1.62, 0.5, 42, 2, { cy: 1.46 }), FR(223, X(-0.3), 1.57, 0.5, 42, 4, { cy: 1.44, ease: "push" })],
  4: [FR(223, LX(0), 1.72, 0.5, 40, -5, { cy: 1.5 }), FR(255, LX(0), 1.57, 0.5, 40, -2, { cy: 1.46 }), FR(255, LX(0), 1.54, 0.5, 40, 4, { cy: 1.42 }), FR(313, LX(0), 1.49, 0.5, 40, 1, { cy: 1.42, ease: "push" })],
  5: [FR(313, KX(0), 1.6, 0.52, 42, 5, { cy: 1.46 }), FR(344, KX(0), 1.55, 0.52, 42, 2, { cy: 1.44, ease: "push" }), FR(344, KX(0), 1.44, 0.46, 40, -3, { cy: 1.36, hy: 1.12 }), FR(371, KX(0), 1.38, 0.46, 40, -1, { cy: 1.36, hy: 1.12, ease: "push" }), FR(371, KX(0), 1.6, 0.535, 44, 0, { cy: 1.4 }), FR(403, KX(0), 1.55, 0.535, 44, 0, { cy: 1.4, ease: "push" })],
  6: [FR(403, LX(0), 1.56, 0.46, 40, 0, { cy: 1.4 }), FR(438, LX(0), 1.53, 0.46, 40, 0, { cy: 1.4, ease: "lin" }), FR(438, LX(0), 1.57, 0.45, 40, 5, { cy: 1.38 }), FR(487, LX(0), 1.5, 0.45, 40, 2, { cy: 1.38, ease: "push" })],
  7: [FR(487, BX(0), 1.62, 0.53, 42, -4, { cy: 1.46 }), FR(550, BX(0), 1.55, 0.53, 42, -1, { cy: 1.46, ease: "push" }), FR(550, BX(0.0), 1.22, 0.47, 40, 3, { cy: 1.42 }), FR(597, BX(0.0), 1.16, 0.47, 40, 1, { cy: 1.42, ease: "push" }), FR(597, BX(0), 1.6, 0.54, 42, 0, { cy: 1.44 }), FR(628, BX(0), 1.56, 0.54, 42, 0, { cy: 1.44, ease: "push" })],
  8: [FR(628, X(0.3), 1.62, 0.5, 40, 1, { cy: 1.46 }), FR(680, X(0.3), 1.56, 0.5, 40, -1, { cy: 1.46, ease: "push" }), FR(680, X(0.27), 1.5, 0.47, 40, 1, { cy: 1.42 }), FR(729, X(0.27), 1.42, 0.47, 40, 0, { cy: 1.42, ease: "push" })],
  9: [FR(729, X(0.3), 1.64, 0.53, 40, -3, { cy: 1.48 }), FR(789, X(0.3), 1.57, 0.53, 40, -4.5, { cy: 1.47, ease: "push" }), FR(789, HX(-0.02), 0.92, 0.56, 40, 0, { hy: 0.28, cy: 0.44 }), FR(813, HX(-0.02), 0.82, 0.57, 40, 0, { hy: 0.28, cy: 0.42, ease: "push" }), FR(817, HX(-0.02), 0.94, 0.56, 42, 0, { hy: 0.28, cy: 0.46, ease: "hit" }), FR(817, X(0.34), 1.7, 0.6, 42, -2, { cy: 1.4 }), FR(843, X(0.34), 1.62, 0.6, 42, -3, { cy: 1.38, ease: "push" })],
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
export const camPlain = (id: number, f: number): Cam => { if (hookSide(f)) { const g = clockOf(f); return camKey(g < 65 ? HOOK_A : HOOK_B, g); } return camKey(segKeys(id, f), f); };
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)), [a, b] = cutAt(f, id); let s = 0;
  const g0 = hookSide(f) ? clockOf(f) : f; for (const e of EVENTS) { const d = g0 - e.f; if (e.in.includes(id) && d >= 0 && d < 10 && (hookSide(f) || (e.f >= a && e.f < b))) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  if (hookSide(f)) return { cInf: 0.0007, focus: [0, HEAD_Y, 0] }; if (id === 2 && f < 146) return { cInf: 0.0012, focus: [0, 1.0, 0.4] }; if (id === 3) return { cInf: 0.0004, focus: [0, HEAD_Y, 0] };
  if (f >= 789) return f < 817 ? { cInf: 0.0012, focus: HOG_B } : { cInf: 0.0003, focus: [0.4, 1.2, -0.4] }; const pl = SHOTS[id - 1].place, p = pl === "lab" ? LAB : pl === "ctrl" ? CTRL : pl === "brain" ? BRAIN : OPERA; return { cInf: pl === "opera" ? 0.0006 : 0.0009, focus: at(p, 0, HEAD_Y, 0) };
};
