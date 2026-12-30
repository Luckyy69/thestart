// "Thunder is just late" (BoltShort). Bean Stories short, timed to words.ts. TOTAL 648 frames (21.6 s); the mix is exactly MIX_SAMPLES = 1036800 samples at 48 kHz.
//
// THE PICTURE IDEA: TWO BROTHERS WHO LEAVE HOME TOGETHER AND NEVER ARRIVE TOGETHER. LIGHTNING: a small vain board with zigzag edges and square sunglasses, always there first. THUNDER: his huge soft slab of a brother with a tiny bowler hat and flat
//   shoes, always late, always bumping into something. BEAN keeps the weather counter on the prairie. THE SUN (proud of being the hottest) is beaten by 28,000 degrees. THE AIR = a choir of square people.
// ONE TABLE: SHOTS / CUTS / BEAT, boltAt, thunAt, sunAt, airsAt, boardsAt, EVENTS, poseAt (BEAN), CAMS. Picture and sound both read it: `node out/bolt/cues.mjs [out.json]`.
// PLACES (metres along x): see PL. The top edge of the counter is always at .735 of the height where BEAN stands (the words stand on the counter front; elsewhere on a dark strip fixed to the lens).
// SAFETY + gates: projects/bolt-short/BOLT_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 648;
export const MIX_SAMPLES = 1036800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["HOTTER THAN", false]], 94], [[["THE SUN", true]], 116]];
export const HOOK_OUT = 84, HOOK_TOP = 0.114, HOOK_X = 0.5, HOOK_BACK = 641;
export const HOOK_PULSE = [18, WF.sun];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 648 frames = 54 beats of 12 frames (150 bpm); beat k starts at sample k * 19200 */
export const BEATS = 54, LOOP_N = 27;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  zipOut: 10, hatUp: 12, hatDown: 21, zipIn: 26,
  heatBoard: 42, barSun: 45, boltIn: 55, barBolt0: 57, barBolt1: 68, sunSees: 67, sweat: WF.sun, hide0: 75, hide1: 84,
  rip: WF.rips, stop: WF.sky, glint: 115,
  heat0: 130, heat1: 150, puff: WF.so, hot: WF.hot, still: 171, boom: WF.explodes, boltThere: 187,
  thumps: [214, 224, 234, 244] as const, out: 247, thunder: WF.thunder, shy: 264,
  shut0: 278, shut1: 286, jump: 291, together: WF.together, dance: [306, 312] as const,
  go: WF.light, gone: 330, looks: 334, fast: WF.fast, yawn: 351,
  sign: 390, slow: WF.slow, sprout: 403,
  n1: 434, n2: 446, n3: 460, n4: 472, n5: 484, mile: WF.mile,
  loom: 513, light: WF.angry, smile: 549,
  trip: 566, land: WF.late, lateBoard: 593, eyeroll: 597,
  onTime: 615, beam: 619, breath: 625, boom2: 631, boltBack: 640, hatLand: 653, bubble: 616, bubbleOff: 641, endF: TOTAL,
} as const;

export type Look = "gold" | "storm" | "petrol" | "peach";
export type Place = "station" | "sunset" | "street" | "choir" | "yard" | "door" | "start" | "finish" | "walk" | "count" | "mile" | "loom" | "crash";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 37, "gold", "station"),        // Lightning is five times: gone and back before BEAN's hat has landed
  S(2, 37, 86, "gold", "sunset"),        // HOTTER than the surface of the SUN!: the thermometer board; the sun hides
  S(3, 86, 126, "storm", "street"),      // it rips through the sky
  S(4, 126, 151, "storm", "choir"),      // and the air gets: the choir of square air people heats up
  S(5, 151, 177, "storm", "choir"),      // so hot: one of them, close; total stillness
  S(6, 177, 210, "storm", "choir"),      // it EXPLODES!
  S(7, 210, 247, "storm", "yard"),       // and that explosion: giant steps inside the cloud bank
  S(8, 247, 278, "storm", "yard"),       // is THUNDER!: the giant, shy
  S(9, 278, 320, "petrol", "door"),      // so they happen TOGETHER!
  S(10, 320, 343, "peach", "start"),     // but light: one is gone before the start board has dropped
  S(11, 343, 365, "peach", "finish"),    // is FAST: at the finish, bored
  S(12, 365, 417, "gold", "walk"),       // and sound is SLOW!: even the sign walks off
  S(13, 417, 457, "petrol", "count"),    // so start COUNTING: BEAN on the counter, 1, 2
  S(14, 457, 513, "peach", "mile"),      // every five seconds is one MILE!
  S(15, 513, 561, "storm", "loom"),      // so thunder is not ANGRY
  S(16, 561, 611, "peach", "crash"),     // it is just always LATE!
  S(17, 611, TOTAL, "peach", "station"), // THE LAST LAUGH = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT (allowed .74 - .81) */
export const CAP = 0.786;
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
export const C0 = 0, hookSide = (_f: number) => false;
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = (f: number) => f;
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
export const stepOf = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** a plain jump arc from f0 (n frames, h high) with a crouch before and a squash after: [height, squash] */
export const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };

// ---------------- THE PLACES (WORLD metres) ----------------
export const HEAD_Y = 1.3;
/** the height of the top edge of the counter (m) */
export const TY = 0.583;
const PN: Place[] = ["station", "sunset", "street", "choir", "yard", "door", "start", "finish", "walk", "count", "mile", "loom", "crash"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 400, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
const T = k1;
/** the film's own clock over the loop: the last frames lead into the first */
export const loopG = (f: number) => (f >= 611 ? f - TOTAL : f);
const sn = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
/** a tremble */
const trem = (f: number, a: number) => a * (Math.sin(f * 2.3) + 0.5 * Math.sin(f * 3.7 + 1));

// ================================================================ THE SKIES ================================================================
/** how the light of a place changes: [the second sky 0..1, colour gain r, g, b of the land] */
export const moodAt = (f: number): [number, number, number, number] => {
  const id = shotAt(f).id;
  if (id === 15) { const k = T(f, [[513, 0], [BEAT.light - 1, 0], [BEAT.light + 5, 1]]), m = (a: number) => a + (1 - a) * k; return [k, m(0.6), m(0.46), m(0.92)]; }
  if (id === 1) return [1, 1, 1, 1];
  if (id === 17) { const k = stepOf(f, 630, 645); return [k, 1, 1, 1]; }
  if (id === 8) { return [stepOf(f, 256, 268) * 0.75, 1, 1, 1]; }
  return [0, 1, 1, 1];
};
/** metres the scenery has run by */
export const runAt = (f: number): number => { const id = shotAt(f).id; if (id === 3) return f < BEAT.stop ? 1.15 * (f - 86) : 1.15 * (BEAT.stop - 86) + 6 * (1 - Math.exp(-(f - BEAT.stop) / 4)); if (id === 12) return 0.034 * (f - 365) + 0.05 * sn(f, 0.45); return 0; };
/** the shutter of the cloud house 0 (down) .. 1 (up) */
export const shutAt = (f: number): number => (shotAt(f).id === 9 ? T(f, [[BEAT.shut0, 0.04], [BEAT.shut1, 1.04], [BEAT.shut1 + 3, 1]]) : 0);
/** how the big cloud bank in the yard shakes / opens */
export const bankAt = (f: number): { k: number; sh: number; open: number } => { let sh = 0; BEAT.thumps.forEach((q, i) => (sh += ring(f, q, 0.05 + 0.02 * i, 4, 1.1))); return { k: 1 + sh, sh, open: shotAt(f).id === 8 ? stepOf(f, 246, 253) : 0 }; };

// ================================================================ LIGHTNING ================================================================
/** p = its middle; s = size (.72 m broad at 1); gl = the glasses slid down 0..1; glint 0..1 runs over the glasses */
export type Bolt = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: "smug" | "grin" | "flat" | "o" | "wobble" | "yawn"; gl: number; glR: number; glint: number; tw: number };
const BO = (p: V3, o: Partial<Bolt> = {}): Bolt => ({ p, s: 1, sq: 0, roll: 0, look: [0, 0], lid: 0.35, brow: 0, mouth: "smug", gl: 0, glR: 0, glint: 0, tw: 0, ...o });
export const BOLT1: [number, number, number] = [0.35, 1.14, 0.7];
/** he zips off / in: 0 = here, 1 = far away; an anticipation the other way first */
const zip = (f: number, f0: number, d = 3) => (f < f0 - 4 ? 0 : f < f0 ? -0.05 * smooth((f - f0 + 4) / 4) : clamp01((f - f0) / d) ** 1.4);
export const boltAt = (f: number): Bolt | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, bob = 0.012 * sn(f, 0.35), B = BEAT;
  if (id === 1 || (id === 17 && f >= B.boltBack)) {
    const g = loopG(f), z = g < 0 ? 1.0 - clamp01((g + 8) / 4) : g < 20 ? zip(g, B.zipOut) : 1 - clamp01((g - B.zipIn + 3) / 3), back = g >= B.zipIn, l = g < B.zipOut ? -4 : B.zipIn; if (z >= 1) return null;
    const o = BO(at0(pl, BOLT1[0] + 1.1 * z, BOLT1[1] + 0.012 * Math.sin((g / 12) * Math.PI) + 0.1 * z, 0.0), { s: BOLT1[2], roll: -0.35 * z });
    o.sq = -0.32 * Math.sin(Math.min(1, Math.max(0, z)) * Math.PI) + (g < B.zipOut || back ? ring(g, l, 0.12, 3, 0.9) : 0); o.roll += (g < B.zipOut || back ? ring(g, l, 0.16, 4, 0.7) : 0) + (g < 0 || back ? 0 : T(g, [[0, 0], [4, 0.09], [6, 0.09]]));
    o.roll += back ? T(g, [[B.zipIn, 0], [32, -0.12], [37, -0.12]]) : 0; o.glint = win(g, 1, 7, 3, 3) + win(g, 29, 36, 3, 3); o.look = [-0.6, 0]; o.brow = 0.5 + 0.6 * win(g, 2, 8, 2, 2) + (back ? 0.7 * stepOf(g, 30, 33) : 0); o.mouth = back ? "grin" : "smug"; return o;
  }
  if (id === 2) { if (f < B.boltIn - 3) return null; const u = clamp01((f - B.boltIn + 3) / 3); /* he comes from the right and the bar shoots out to him: no letter is ever covered */ return BO(at0(pl, 2.2 - 1.24 * u, 0.45 + 0.3 * (1 - u) + bob, 0.75), { s: 0.62, roll: 0.2 * (1 - u) + ring(f, B.barBolt1, 0.18, 4, 0.7) - 0.14 * win(f, B.barBolt0, B.barBolt1, 2, 2), sq: ring(f, B.boltIn, 0.1, 3, 0.9) + ring(f, B.barBolt1, 0.12, 3, 0.9), glint: win(f, 71, 78, 3, 3), mouth: f > 68 ? "grin" : "smug", brow: f > 68 ? 1 : 0.3 }); }
  if (id === 3) { const st = f - B.stop, y = 1.36, w = f < B.rip ? 0 : 1; return BO(at0(pl, f < B.stop ? 0.26 * Math.sin((f - 86) * 0.27) : 0.26 * Math.sin((B.stop - 86) * 0.27) * Math.exp(-st / 3), y + (f < B.stop ? 0.1 * sn(f, 0.4) : 0.02 * sn(f, 0.35)), 0), { s: T(f, [[86, 0.8], [92, 1.05], [109, 1.05], [113, 1.22]]), roll: f < B.stop ? -0.42 * Math.cos((f - 86) * 0.27) : ring(f, B.stop, 0.3, 4, 0.75) - 0.1 * stepOf(f, 114, 118), sq: f < B.stop ? 0.05 * sn(f, 0.8) * w : ring(f, B.stop, -0.2, 3, 0.9), mouth: f < B.stop ? "flat" : f < 113 ? "flat" : "grin", brow: f < B.stop ? -0.5 : 1, glint: win(f, B.glint, B.glint + 8, 4, 4), gl: f < B.stop ? 0 : 0.8 * win(f, B.stop, 116, 2, 3), lid: 0.2, look: [0, 0.1] }); }
  if (id === 6 && f >= B.boltThere - 4) { const u = clamp01((f - B.boltThere + 4) / 4); return BO(at0(pl, 0, 1.03 + bob, -0.6 + 0.6 * u), { s: 0.2 + 0.8 * u, sq: ring(f, B.boltThere, 0.12, 3, 0.9), roll: 0.1, glR: 0.22, gl: 0.45, look: [T(f, [[187, 0], [192, -0.8], [197, 0.8], [202, 0]]), 0.1], lid: Math.max(0.12, lidEnv(f, 190, 1, 1, 1), lidEnv(f, 203, 1, 1, 1)), brow: 1.2, mouth: f < 200 ? "flat" : "grin" }); }
  if (id === 7) { let k = 0; B.thumps.forEach((q, i) => (k += hopS(f, q, 6, 0.03 + 0.012 * i, 1)[0])); return BO(at0(pl, 0.42, 1.12 + bob + k, 0), { s: 0.72, roll: 0.12 + 0.02 * sn(f, 0.3), look: [-0.8, -0.5], lid: Math.max(0.5, lidEnv(f, 219, 1, 1, 1)), gl: 0.6 * stepOf(f, 226, 230), mouth: f > 236 ? "grin" : "smug", brow: 0.4, glint: win(f, 212, 219, 3, 3) }); }
  if (id === 9) { const u = stepOf(f, B.jump, B.together), h = 0.36 * Math.sin(u * Math.PI) * (u < 1 ? 1 : 0), d = danceAt(f); return BO(at0(pl, -0.72, 1.06 + 0.1 * (1 - u) + h * 0.5 + d[0] + bob * 0.4, -1.3 + 1.3 * u), { s: 0.86, sq: ring(f, B.together, -0.16, 3, 0.9) + d[1], roll: d[2], mouth: "grin", brow: 0.9, glint: win(f, 302, 309, 3, 3), look: [0.6, 0], tw: 0 }); }
  if (id === 10) { const z = zip(f, B.gone, 3); if (z >= 1) return null; return BO(at0(pl, -0.93 - 2.2 * z, 0.62 + bob * 0.4, -1 + 0.6 * Math.max(0, z)), { s: 0.96 + 0.5 * Math.max(0, z), sq: -0.12 * stepOf(f, 324, 328) - 0.2 * Math.max(0, z), roll: T(f, [[320, 0], [326, -0.16], [329, -0.16], [331, 0.4]]), brow: -0.6, mouth: "flat", lid: 0.3, glint: win(f, 320, 326, 2, 3) }); }
  if (id === 11) { const yw = win(f, B.yawn, 360, 3, 3); return BO(at0(pl, -0.24, 1.32 + bob, 0), { s: 1.0, roll: 0.16 + 0.03 * sn(f, 0.25) + ring(f, 343, 0.12, 4, 0.7), sq: 0.05 * yw, lid: Math.max(0.55, lidEnv(f, 353, 2, 4, 2)), gl: 0.7, look: [T(f, [[343, 0.9], [349, 0.9], [352, 0], [359, 0], [361, 0.9]]), -0.1], mouth: yw > 0.3 ? "yawn" : "flat", brow: 0.3 + 1.0 * yw }); }
  if (id === 12) return BO(at0(pl, 1.5 - 0.01 * (f - 365), 3.38 + 0.03 * sn(f, 0.3), -7), { s: 1.35, roll: 0.14 + 0.03 * sn(f, 0.2), gl: 0.7, lid: Math.max(0.55, win(f, 384, 392, 2, 2)), look: [T(f, [[365, -0.7], [398, -0.7], [402, 0.6]]), 0.6], mouth: f > 383 && f < 393 ? "yawn" : "flat", brow: 0.4 });
  if (id === 15) { const k = 1 - stepOf(f, B.light + 2, B.light + 8), j = trem(f, 0.007) * k; return BO(at0(pl, 0.42 + j, 1.02 + bob * 0.5, 0), { s: 0.72, roll: 0.06 * k + trem(f, 0.012) * k, glR: 0.1 * k * sn(f, 2.1), gl: 0.55 * k, look: [-0.5, -0.9 * (k > 0.5 ? 1 : 0)], lid: k > 0.5 ? 0 : Math.max(0.4, lidEnv(f, 550, 1, 1, 1)), mouth: k > 0.5 ? "wobble" : "smug", brow: k > 0.5 ? 1.4 : 0.4 }); }
  if (id === 16) { const a = f - B.land; return BO(at0(pl, -0.74, 1.24 + bob + 0.5 * hopS(f, B.land, 8, 0.16, 1)[0], 0), { s: 0.86, roll: T(f, [[561, 0.1], [570, -0.12], [588, -0.12], [598, 0.12]]) + ring(f, B.land, 0.12, 4, 0.7), gl: stepOf(f, B.eyeroll - 4, B.eyeroll - 1), look: a < 0 ? [0.7, -0.5] : rollEye(f), lid: Math.max(a < 0 ? 0.5 : 0.24, lidEnv(f, 578, 1, 1, 1)), mouth: a < 6 ? "smug" : "flat", brow: a < 6 ? 0.4 : 0.9 + 0.5 * win(f, 598, 608, 3, 3) }); }
  return null;
};
/** the big eye roll */
const rollEye = (f: number): [number, number] => { const u = stepOf(f, BEAT.eyeroll, BEAT.eyeroll + 11), a = Math.PI * (0.05 + 1.0 * (1 - u)); return f < BEAT.eyeroll ? [0.7, 0.1] : [-0.95 * Math.cos(a) * -1 * -1, -0.95 * Math.sin(a)]; };
/** the synchronous little dance of the brothers: [height, squash, roll] */
export const danceAt = (f: number): [number, number, number] => { if (f < BEAT.together + 3) return [0, 0, 0]; let y = 0, q = 0, r = 0; BEAT.dance.forEach((d, i) => { const [a, b] = hopS(f, d - 2, 6, 0.13, 2); y += a; q += 0.6 * b; r += (i % 2 ? 1 : -1) * 0.13 * win(f, d - 3, d + 6, 3, 3); }); return [y, q, r]; };

// ================================================================ THE THERMOMETER BOARD ================================================================
/** the two bars [sun, lightning] 0 .. 1 of the longest one */
export const barAt = (f: number): [number, number] => [T(f, [[BEAT.barSun, 0], [BEAT.barSun + 5, 0.205], [BEAT.barSun + 7, 0.196]]), f < BEAT.barBolt0 ? 0 : T(f, [[BEAT.barBolt0, 0], [BEAT.barBolt1, 1.02], [BEAT.barBolt1 + 3, 1]])];
export const heatBoardAt = (f: number): { y: number; roll: number } | null => (shotAt(f).id === 2 ? { y: T(f, [[37, -0.9], [BEAT.heatBoard, 0.5], [BEAT.heatBoard + 2, 0.445], [BEAT.heatBoard + 4, 0.46]]), roll: ring(f, BEAT.heatBoard, 0.02, 4, 0.8) + ring(f, BEAT.barBolt1, -0.03, 4, 0.8) } : null);

// ================================================================ THE SUN ================================================================
/** p = the middle of its foot on the horizon, s = its radius */
export type Sun = { p: V3; s: number; sq: number; look: [number, number]; lid: number; brow: number; mouth: "grin" | "o" | "wobble" | "flat"; sweat: number; hide: number; ph: number; blush: number };
export const sunAt = (f: number): Sun | null => {
  if (shotAt(f).id !== 2) return null; const B = BEAT, see = stepOf(f, B.sunSees, B.sunSees + 3), h = T(f, [[B.hide0, 0], [B.hide1, 1]]);
  return { p: at0("sunset", 0, 0.7 - 0.22 * h, -3.5), s: 1.58, sq: 0.012 * sn(f, 0.4) + ring(f, B.sunSees, 0.05, 3, 0.9) + 0.03 * win(f, 39, 52, 4, 6), look: [T(f, [[37, 0], [46, 0], [48, -0.4], [54, -0.4], [57, -0.6], [68, 0.7], [84, 0.7]]), T(f, [[37, 0], [44, 0], [48, 0.8], [54, 0.8], [68, 0.8], [76, 0.7]])], lid: Math.max(0.36 * (1 - see), lidEnv(f, 43, 1, 1, 1), lidEnv(f, 74, 1, 1, 1)), brow: T(f, [[37, 0.5], [66, 0.5], [69, 1.6]]), mouth: f < B.barBolt0 + 3 ? "grin" : f < B.sunSees ? "flat" : f < B.hide0 ? "o" : "wobble", sweat: Math.max(0, f - B.sunSees - 1), hide: h, ph: f, blush: see };
};

// ================================================================ THUNDER ================================================================
/** p = the ground under his middle; s = size (1.5 m broad at 1); fL / fR = his feet lifted (m); mood: -1 frightening .. 1 worried; dark = only a silhouette */
export type Thun = { p: V3; s: number; sq: number; hop: number; roll: number; fL: number; fR: number; look: [number, number]; lid: number; worry: number; mouth: "wobble" | "smile" | "grin" | "o" | "flat" | "puff"; hatY: number; hatR: number; dark: number; blush: number; happy: number };
const TH = (p: V3, o: Partial<Thun> = {}): Thun => ({ p, s: 1, sq: 0, hop: 0, roll: 0, fL: 0, fR: 0, look: [0, 0], lid: 0.05, worry: 0.7, mouth: "flat", hatY: 0, hatR: 0, dark: 0, blush: 0.6, happy: 0, ...o });
/** the heavy waddle: ph in steps (one step = 1) */
const waddle = (o: Thun, ph: number, k = 1) => { const u = ph % 2, s = Math.sin(ph * Math.PI); o.fR = k * 0.12 * Math.max(0, s); o.fL = k * 0.12 * Math.max(0, -s); o.roll += k * 0.075 * s; o.hop += k * 0.03 * Math.abs(s); o.sq += k * 0.035 * Math.cos(ph * Math.PI * 2 + Math.PI); o.hatY += k * 0.03 * Math.max(0, Math.cos(ph * Math.PI * 2 + 0.6)); void u; };
/** his hops down the mile road: frame, z */
export const MILES: [number, number, number][] = [[457, -17.5, 0.9], [BEAT.n3, -13, 0.8], [BEAT.n4, -8, -0.15], [BEAT.n5, -4.2, 0.62], [BEAT.mile, -1.1, 0.0]];
export const thunAt = (f: number): Thun | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, br = 0.012 * sn(f, 0.22);
  if (id === 7) { const o = TH(at0(pl, 0.02, 1.3 + B.thumps.reduce((v, q) => v + 0.13 * stepOf(f, q - 1, q + 3), 0), -3.4), { s: 1.35, dark: 1, worry: 1, lid: 1 }); o.sq = br; o.hop = B.thumps.reduce((v, q) => v + hopS(f, q - 5, 5, 0.1, 1)[0], 0); o.roll = 0.04 * sn(f, 0.31); o.hatY = 0.6 * o.hop; return o; }
  if (id === 8) { const u = stepOf(f, 246, 253), o = TH(at0(pl, 0.0, 1.5 - 0.45 * u, -3.0 + 2.2 * u), { s: 1.22 + 0.33 * u, sq: br + ring(f, 253, -0.1, 4, 0.8), dark: 0.8 * (1 - stepOf(f, 247, 252)) }); if (f < 254) waddle(o, (f - 247) / 5, 1); o.look = [T(f, [[250, 0], [260, 0], [263, -0.8], [270, 0.8], [276, 0]]), T(f, [[250, 0.2], [262, 0.3], [276, 0.5]])]; o.mouth = f < 261 ? "o" : f < 268 ? "wobble" : "smile"; o.worry = 1; o.lid = Math.max(0.04, lidEnv(f, 259, 1, 1, 1), lidEnv(f, 271, 1, 1, 1)); o.blush = 0.6 + 0.9 * stepOf(f, 262, 268); o.roll += 0.04 * win(f, B.shy - 2, 280, 4, 4); o.hatY = ring(f, 254, 0.1, 5, 0.6) > 0 ? ring(f, 254, 0.1, 5, 0.6) : 0; return o; }
  if (id === 9) { const u = stepOf(f, B.jump, B.together), h = 0.36 * Math.sin(u * Math.PI) * (u < 1 ? 1 : 0), d = danceAt(f), o = TH(at0(pl, 0.4, 0.6 + 0.12 * (1 - u), -1.3 + 1.3 * u), { s: 0.82, hop: h * 0.45 + d[0] * 0.8, sq: br + ring(f, B.together, -0.17, 4, 0.8) + d[1] }); o.roll = d[2] * 0.75; o.fL = o.fR = u > 0 && u < 1 ? -0.03 : 0; o.mouth = f < 286 ? "smile" : "grin"; o.worry = 0.35; o.look = [T(f, [[278, 0], [287, -0.7], [292, -0.7], [297, 0], [302, -0.7], [313, 0]]), 0]; o.happy = f > 303 ? 1 : 0; o.blush = 1.1; o.hatY = Math.max(0, h * 0.35 + d[0] * 0.5); o.lid = lidEnv(f, 283, 1, 1, 1); return o; }
  if (id === 10) { const o = TH(at0(pl, 0.46, 0, -1), { s: 1.03, sq: br - 0.07 * win(f, 322, 332, 5, 4) }); o.look = [T(f, [[320, 0], [B.looks, 0], [B.looks + 4, -0.9]]), T(f, [[320, 0], [B.gone - 1, -0.7], [B.looks, 0]])]; o.lid = Math.max(0.05, lidEnv(f, 339, 1, 1, 1)); o.mouth = f < B.gone ? "flat" : "o"; o.worry = f < B.gone ? -0.1 : 1; o.roll = -0.05 * stepOf(f, B.looks, B.looks + 4); o.hatR = ring(f, B.gone, 0.35, 5, 0.6); o.hatY = Math.max(0, ring(f, B.gone, 0.08, 4, 0.5)); return o; }
  if (id === 11) { const o = TH(at0(pl, 1.86, 0, -12.5), { s: 1.15 }); waddle(o, (f - 343) / 9, 0.7);  o.mouth = "wobble"; o.worry = 1; return o; }
  if (id === 12) { const o = TH(at0(pl, -0.485 - 0.02 * stepOf(f, 396, 414), 0.66, 0), { s: 0.8 }); waddle(o, (f - 365) / 9); o.look = [T(f, [[365, 0.6], [378, 0.6], [381, 0], [387, 0], [391, 0.9], [416, 0.9]]), T(f, [[365, 0], [391, 0.1], [400, 0.4]])]; o.mouth = f < 381 ? "puff" : f < 391 ? "wobble" : f < 402 ? "o" : "wobble"; o.worry = 0.7 + 0.3 * stepOf(f, 391, 396); o.lid = Math.max(0.3 - 0.25 * stepOf(f, 389, 393), lidEnv(f, 383, 1, 1, 1), lidEnv(f, 408, 1, 1, 1)); o.sq += 0.02 * sn(f, 0.7); return o; }
  if (id === 14) { let i = 0; while (i < MILES.length - 2 && f >= MILES[i + 1][0]) i++; const a = MILES[i], b = MILES[i + 1], u = clamp01((f - (b[0] - 8)) / 8), e = f >= b[0] ? 1 : u, z = a[1] + (b[1] - a[1]) * smooth(e), x = a[2] + (b[2] - a[2]) * smooth(e), o = TH(at0(pl, x, 0, z), { s: 1.48, sq: br }); o.hop = 0.9 * Math.sin(e * Math.PI) * (e < 1 ? 1 : 0); MILES.slice(1).forEach((q) => (o.sq += ring(f, q[0], -0.17, 3.5, 0.85))); o.fL = o.fR = o.hop > 0.05 ? -0.03 : 0; o.hatY = Math.max(0, 0.16 * Math.sin(clamp01((f - b[0] + 5) / 9) * Math.PI) + MILES.slice(1).reduce((v, q) => v + Math.max(0, ring(f, q[0], 0.1, 4, 0.6)), 0)); o.worry = f > B.mile ? 0.5 : 0.8; o.mouth = o.hop > 0.1 ? "o" : f > B.mile + 4 ? "smile" : "puff"; o.look = [f > B.mile + 2 ? T(f, [[500, 0], [503, 0], [506, 0.6], [511, 0]]) : 0, f > B.mile ? T(f, [[498, 0], [502, -0.7], [508, -0.7], [512, 0]]) : 0.2]; o.lid = Math.max(0.05, lidEnv(f, B.mile + 1, 1, 1, 1)); return o; }
  if (id === 15) { const k = stepOf(f, B.light - 1, B.light + 4), o = TH(at0(pl, 0.05, T(f, [[513, 1.4], [540, 1.58], [543, 1.6], [549, 1.54]]), -2.6), { s: 1.4 }); o.dark = 1 - k; o.sq = br + 0.02 * trem(f, 0.4) * (1 - k) + ring(f, B.light + 1, 0.06, 4, 0.8); o.worry = 1; o.lid = Math.max(0.03, lidEnv(f, 546, 1, 1, 1), lidEnv(f, 556, 1, 1, 1)); o.mouth = f < B.smile ? "wobble" : "smile"; o.blush = 0.6 + 0.8 * stepOf(f, 545, 552); o.look = [T(f, [[543, 0], [549, -0.6], [555, 0.6], [560, 0]]), 0.5]; o.roll = 0.03 * sn(f, 0.12) + 0.05 * win(f, 549, 562, 4, 4); o.hatY = Math.max(0, ring(f, B.light, 0.12, 5, 0.6)); return o; }
  if (id === 16) { // over the hill, a trip, one soft tumble through the air, lands on his feet with a squash
    const t0 = B.trip, L = B.land, o = TH(at0(pl, 0.38, 0.6, 0), { s: 0.82 }); if (f < t0) { const u = (f - 561) / (t0 - 561); o.p = at0(pl, 1.05 - 0.25 * u, 1.28 + 0.12 * u, -5); waddle(o, (f - 561) / 3, 1); o.mouth = "puff"; o.look = [-0.4, 0.3]; o.worry = 0.7; return o; }
    const u = clamp01((f - t0) / (L - t0)), e = u; o.p = at0(pl, 0.8 + (0.38 - 0.8) * smooth(e), 1.4 + (0.6 - 1.4) * e * e, -5 + 5 * Math.pow(e, 0.8)); o.hop = 1.2 * Math.sin(e * Math.PI) * (e < 1 ? 1 : 0); o.roll = e < 1 ? -0.42 * Math.sin(e * Math.PI * 1.5) : ring(f, L, 0.06, 5, 0.6); o.sq = br + ring(f, L, -0.24, 4.5, 0.75); o.fL = o.fR = e < 1 && e > 0 ? -0.02 : 0; o.mouth = e < 1 ? "o" : f < 599 ? "wobble" : "smile"; o.worry = 1; o.look = e < 1 ? [0, 0.6] : [T(f, [[589, 0], [597, 0], [600, -0.8], [608, -0.8], [611, 0]]), T(f, [[592, 0.2], [594, -0.8], [598, 0]])]; o.lid = Math.max(0.03, lidEnv(f, L, 1, 2, 1), lidEnv(f, 604, 1, 1, 1)); o.hatY = Math.max(0, e < 1 ? 0.22 * Math.sin(e * Math.PI) : ring(f, L, 0.34, 5, 0.45)); o.hatR = e < 1 ? 0.5 * Math.sin(e * Math.PI) : 0; if (e >= 1) { jmpT(o, f, 601, 6, 0.07); o.roll += 0.07 * win(f, 597, 611, 4, 4) * sn(f - 597, 0.45); } o.blush = 0.6 + 0.8 * stepOf(f, 596, 602); return o; }
  if (id === 17) { const t = f - B.boom2; if (t > 14) return null; const z = t <= 0 ? 0 : t, o = TH(at0(pl, 0.435 + 0.085 * z, 0.62 + 0.17 * z - 0.0075 * z * z - 0.07 * Math.max(0, z - 9) ** 2, -0.95 * z), { s: 0.475 }); o.sq = br + 0.12 * win(f, B.breath, B.boom2 + 1, 5, 1) + ring(f, B.onTime + 1, 0.06, 3, 0.9); jmpT(o, f, B.beam, 7, 0.08); if (t > 0) { o.roll = -0.12 * z; o.fL = o.fR = -0.02; } o.mouth = f < B.onTime + 1 ? "wobble" : f < B.breath ? "grin" : f <= B.boom2 ? "puff" : "o"; o.happy = f > B.beam && f < B.breath ? 1 : 0; o.worry = f < B.beam ? 1 : f < B.breath ? 0.3 : 0.6; o.look = [T(f, [[611, -0.8], [614, -0.8], [617, 0], [625, 0], [628, -0.7]]), T(f, [[611, 0.2], [614, 0], [616, -0.8], [620, 0]])]; o.lid = f >= B.boom2 - 3 && f <= B.boom2 ? 1 : 0.05; o.blush = 1.4; o.hatY = Math.max(0, t > 0 ? 0.05 * z : 0); return o; }
  return null;
};
const jmpT = (o: Thun, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.6 * q; };

// ================================================================ THE AIR: a choir of square people ================================================================
/** p = its middle, s = its side (m); heat 0 blue .. .5 orange .. 1 pink; puff = cheeks full of breath */
export type Air = { i: number; p: V3; s: number; sq: number; roll: number; heat: number; look: [number, number]; lid: number; mouth: "smile" | "flat" | "wobble" | "o" | "tight"; puff: number; sweat: number };
const ROWS: [number, number, number][] = []; { const px = 0.585, py = 0.585; [-1, 0, 1].forEach((x) => ROWS.push([x * px, 0.86, 0])); [-1, 0, 1].forEach((x) => ROWS.push([x * px, 0.86 + py, -0.02])); [-1, 0, 1].forEach((x) => ROWS.push([x * px, 0.86 + 2 * py, -0.04])); ROWS.push([px, 0.86 + 3 * py, -0.06]); }
export const airsAt = (f: number): Air[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT;
  if (id === 4 || id === 6) return ROWS.flatMap(([x, y, z], i) => {
    const h1 = hash2(i, 3), d = B.heat0 + 5 * (x / 0.585 + 1) + 2 * h1, heat = id === 6 ? 1 : 0.86 * stepOf(f, d, d + 15), froz = f >= B.still, tr = froz ? 0 : trem(f + 7 * i, 0.006) * heat, J = f - B.boom;
    const o: Air = { i, p: at0(pl, x + tr, y + (froz ? 0 : 0.014 * sn(f, 0.52, i % 2 ? Math.PI : 0) * (1 - heat)) + 0.05 * ring(f, d + 3, 1, 3, 0.9), z), s: 0.485, sq: 0.03 * heat * sn(f, 1.1, i) * (froz ? 0 : 1), roll: 0, heat, look: [f < d ? -0.6 * stepOf(f, 128, 131) : T(f, [[d, 0], [d + 4, 0], [d + 7, i % 2 ? 0.8 : -0.8], [d + 13, 0]]), 0], lid: Math.max(heat < 0.3 ? 0.42 : 0.02, lidEnv(f, 128 + 4 * h1 + i, 1, 1, 1)), mouth: heat < 0.25 ? "smile" : heat < 0.7 ? "flat" : id === 6 ? "tight" : "wobble", puff: id === 6 ? 1 : 0.7 * clamp01(heat * 2 - 0.9), sweat: heat > 0.55 && id === 4 ? f - d : 0 };
    if (id === 6 && J >= 0) { const cx = x, cy = y - 1.44, r = Math.hypot(cx, cy) || 0.01, dx = r < 0.1 ? 0.35 : cx / r, dy = r < 0.1 ? 1 : cy / r + 0.15, g = J * (0.135 + 0.03 * h1) * (1 + 0.05 * J) * (r < 0.3 ? 2.2 : 1); if (J > 17) return []; o.p = at0(pl, x + dx * g, y + dy * g - 0.004 * J * J, z + 0.13 * J); o.roll = (h1 - 0.5) * 0.24 * J; o.mouth = "o"; o.lid = 0; o.puff = 0; o.sq = 0.1 * Math.exp(-J / 4); } return [o]; });
  if (id === 5) { const st = f >= B.still, heat = 0.86 + 0.14 * stepOf(f, 152, 164), k = st ? 0 : 1, g = Math.min(f, B.still), big = 0.86 + 0.13 * stepOf(f, B.puff + 1, B.hot + 7);
    const o: Air = { i: 20, p: at0(pl, trem(g, 0.008) * k, 1.12, 0.05), s: big, sq: 0.02 * sn(g, 1.2) * k, roll: trem(g, 0.012) * k, heat, look: [T(f, [[151, 0], [153, -0.9], [156, -0.9], [159, 0.9], [162, 0.9], [165, 0]]), T(f, [[151, 0], [166, 0], [170, -0.1]])], lid: lidEnv(f, 157.5, 0.8, 0.6, 0.8), mouth: f < 157 ? "wobble" : "tight", puff: stepOf(f, 156, B.hot + 6), sweat: Math.min(f, B.still) - 140 };
    return [o, ...([[-0.55, 2.03, 0], [0.02, 2.13, 1], [0.58, 2.0, 2]] as [number, number, number][]).map(([x, y, i]): Air => ({ i, p: at0(pl, x + trem(g + 9 * i, 0.005) * k, y, -0.3), s: 0.42, sq: 0, roll: trem(g + 5 * i, 0.01) * k, heat, look: [0, st ? 0 : 0.8], lid: lidEnv(f, 160 + 2 * i, 1, 1, 1), mouth: "tight", puff: 0.8 * stepOf(f, 156, 166), sweat: 0 }))]; }
  if (id === 8) return [[0.6, 0], [0.98, 1]].map(([x, i]): Air => { const u = stepOf(f, 249 + 2 * i, 253 + 2 * i), pk = stepOf(f, 262 + 2 * i, 268 + 2 * i); return { i: 30 + i, p: at0(pl, x + trem(f + 5 * i, 0.004), 0.83 - 0.27 * u + 0.17 * pk, 0.02), s: 0.3, sq: 0, roll: 0, heat: 0, look: [-0.6, -0.7], lid: lidEnv(f, 266 + 3 * i, 1, 1, 1), mouth: "o", puff: 0, sweat: 0 }; });
  if (id === 9) return [0, 1, 2, 3].map((i): Air => ({ i: 40 + i, p: at0(pl, -0.93 + 0.62 * i, 1.95 + 0.045 * Math.abs(sn(f, Math.PI / 12, i * 0.5)), -1.5), s: 0.36, sq: 0.03 * sn(f, Math.PI / 6, i), roll: 0.06 * sn(f, Math.PI / 12, i), heat: [0, 0.35, 0.9, 0.1][i], look: [0.5 - 0.33 * i, 0.8], lid: Math.max(0.2, lidEnv(f, 288 + 5 * i, 1, 1, 1)), mouth: f > 299 ? "smile" : "flat", puff: 0, sweat: 0 }));
  return [];
};

// ================================================================ THE BOARDS ================================================================
/** a flat board: p = its middle, w x h (half sizes, m), size = the letters; pitch = it has fallen flat (rad, about its lower edge); feet = it has shoes; eyes = it looks */
export type Board = { id: string; text: string; sub?: string; p: V3; w: number; h: number; size: number; roll: number; s: number; style: "gold" | "teal" | "rasp" | "sky" | "orange"; pitch?: number; feet?: [number, number]; eyes?: { look: [number, number]; lid: number; brow: number }; plain?: boolean };
const BD = (id: string, text: string, p: V3, w: number, h: number, size: number, style: Board["style"], o: Partial<Board> = {}): Board => ({ id, text, p, w, h, size, style, roll: 0, s: 1, ...o });
/** a board that drops in from above onto f0 */
const dropIn = (f: number, f0: number, from = 1.6, d = 6) => T(f, [[f0 - d, from], [f0, -0.03], [f0 + 2, 0.018], [f0 + 4, 0]]);
export const boardsAt = (f: number): Board[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, out: Board[] = [];
  if (id === 8 && f >= B.thunder - 7) out.push(BD("thunder", "THUNDER", at0(pl, dropIn(f, B.thunder, 2.6), 3.02, -0.6), 0.98, 0.21, 0.36, "gold", { roll: ring(f, B.thunder, 0.03, 4, 0.8) + 0.008 * sn(f, 0.3) }));
  if (id === 10) { const t = f - B.go, r = t < 2 ? 0 : -0.52 * (1 - Math.exp(-(t - 2) / 3) * Math.cos((t - 2) * 0.55)); out.push(BD("start", "START", at0(pl, 0.12 - 0.05 * Math.min(1, Math.max(0, t) / 8), 2.42 - 0.1 * smooth(t / 8) + 0.008 * sn(f, 0.3), -0.7), 0.7, 0.19, 0.32, "gold", { roll: r })); }
  if (id === 11) out.push(BD("finish", "FINISH", at0(pl, 0.07, 1.935 + 0.008 * sn(f, 0.3), -0.3), 0.53, 0.16, 0.19, "gold", { sub: "0.000005 SECONDS", roll: 0.012 * sn(f, 0.25) }));
  if (id === 12) out.push(BD("fin2", "FINISH", at0(pl, 1.5 - 0.01 * (f - 365), 4.55, -7.2), 1.0, 0.26, 0.42, "gold", { roll: 0.012 * sn(f, 0.25) }));
  if (id === 12 && f >= B.sign - 7) { const go = Math.max(0, f - B.sprout), st = go > 0 ? (f - B.sprout) / 3.4 : 0, s = Math.sin(st * Math.PI), y = 0.12 * win(f, B.sign - 7, B.sign, 3, 3), xi = dropIn(f, B.sign, 1.3, 7), up = 0.09 * stepOf(f, B.sprout - 2, B.sprout + 1); out.push(BD("slow", "SLOW", at0(pl, 0.55 + xi + 0.013 * Math.min(go, 13), 0.72 + 0.27 + up + y + 0.02 * Math.abs(s) * (go ? 1 : 0), 0.05), 0.33, 0.26, 0.215, "orange", { roll: ring(f, B.sign, 0.05, 4, 0.8) + (go ? 0.07 * s : 0), feet: [up > 0 ? 0.09 * Math.max(0, s) : 0, up > 0 ? 0.09 * Math.max(0, -s) : 0], eyes: { look: [T(f, [[B.sign, 0], [396, -0.9], [402, -0.9], [405, 0.8]]), 0.1], lid: Math.max(0.35, lidEnv(f, 400, 1, 1, 1)), brow: T(f, [[396, 0], [399, 1], [403, 0]]) } })); }
  if (id === 13) { if (f >= B.n1 - 6) out.push(BD("n1", "1", at0(pl, -0.4 - dropIn(f, B.n1, 1.2), 2.0, -0.12), 0.23, 0.23, 0.38, "gold", { roll: -0.05 + ring(f, B.n1, 0.06, 4, 0.8) })); if (f >= B.n2 - 6) out.push(BD("n2", "2", at0(pl, -0.4 - dropIn(f, B.n2, 1.2), 1.4, -0.1), 0.23, 0.23, 0.38, "sky", { roll: 0.05 + ring(f, B.n2, -0.06, 4, 0.8) })); }
  if (id === 14) { const N: [string, number, number, number, Board["style"]][] = [["3", B.n3, -1.25, -12.6, "rasp"], ["4", B.n4, 1.9, -7.4, "sky"], ["5", B.n5, -1.35, -2.4, "gold"]]; N.forEach(([s, q, x, z, st]) => { const u = f - q, pt = u < 0 ? 0 : 1.5 * (u < 6 ? smooth(u / 6) : 1 + 0.05 * Math.exp(-(u - 6) / 2) * Math.cos(u)); out.push(BD("m" + s, s, at0(pl, x, 0.66, z), 0.6, 0.6, 1.0, st, { pitch: pt, roll: 0.012 * sn(f, 0.4, z) * (u < 0 ? 1 : 0) })); }); if (f >= B.mile - 7) out.push(BD("mile", "1 MILE", at0(pl, dropIn(f, B.mile, 3.2, 7), 3.32, 0), 1.12, 0.27, 0.46, "teal", { roll: ring(f, B.mile, 0.03, 4, 0.8) })); }
  if (id === 16 && f >= B.lateBoard - 6) out.push(BD("late", "5 SECONDS LATE", at0(pl, 0.02 + dropIn(f, B.lateBoard, 2.4), 2.34, -0.1), 0.94, 0.155, 0.215, "rasp", { roll: ring(f, B.lateBoard, 0.03, 4, 0.8) }));
  if (id === 17 && f < B.boom2 + 7) { const t = Math.max(0, f - B.boom2); out.push(BD("ontime", "ON TIME?", at0(pl, 0.05 + T(f, [[611, 1.7], [B.onTime, -0.03], [B.onTime + 2, 0.018], [B.onTime + 4, 0]]) + 0.16 * t + 0.035 * t * t, 2.02 + 0.02 * t, -0.3), 0.54, 0.145, 0.215, "gold", { roll: ring(f, B.onTime, 0.04, 4, 0.8) + 0.05 * t })); }
  return out;
};
/** BOOM: the only time his sound is written: [scale, y offset] */
export const boomAt = (f: number): number => (shotAt(f).id !== 6 || f < BEAT.boom + 1 ? 0 : T(f, [[BEAT.boom + 1, 0.2], [BEAT.boom + 4, 1.12], [BEAT.boom + 6, 0.97], [BEAT.boom + 8, 1], [206, 1.04]]));

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([1, 7, 8, 13, 15, 17].includes(id) ? ["bean"] : []);
export const BEAN_X = -0.272;
/** where he stands at frame f */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id, pl = shotAt(f).place; if (!inShot(id).includes(w)) return undefined;
  if (id === 7) return at0(pl, -0.355, -0.03); if (id === 8) return at0(pl, -0.86, 0.0); if (id === 13) return at0(pl, 0.27, TY + 0.012); if (id === 15) return at0(pl, -0.36, 0); return at0(pl, id === 17 ? T(f, [[611, -0.345], [628, -0.335], [634, -0.325], [641, BEAN_X]]) : BEAN_X, -0.13);
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.zipOut, 0, "ZIPOUT", 1), e1(BEAT.hatUp, 0, "hatup", 1), e1(BEAT.hatDown, 0.2, "hatlands", 1), e1(BEAT.zipIn, 0.4, "ZIPIN", 1),
  e1(BEAT.heatBoard, 0.6, "HEATBOARD", 2), e1(BEAT.barSun, 0, "BARSUN", 2), e1(BEAT.boltIn, 0.2, "BOLTIN", 2), e1(BEAT.barBolt0, 0, "BARBOLT", 2), e1(BEAT.barBolt1, 1.0, "N28000", 2), e1(BEAT.sweat, 0, "SWEAT", 2), e1(BEAT.hide0, 0, "SUNHIDES", 2),
  e1(BEAT.rip, 0, "RIP", 3), e1(BEAT.stop, 0.7, "DEADSTOP", 3), e1(BEAT.glint, 0, "GLINT", 3),
  e1(BEAT.heat0, 0, "HEATWAVE", 4), e1(BEAT.puff, 0, "HOLDSBREATH", 5), e1(BEAT.still, 0, "SILENCE", 5, 6), e1(BEAT.boom, 1.6, "BOOM", 6), e1(BEAT.boltThere, 0, "boltappears", 6),
  ...BEAT.thumps.map((f, i) => e1(f, 0.5 + 0.2 * i, "thump" + (i + 1), 7)), e1(253, 0.8, "STEPSOUT", 8), e1(BEAT.thunder, 0.5, "THUNDER", 8), e1(BEAT.shy, 0, "SHY", 8),
  e1(BEAT.shut0, 0, "SHUTTERUP", 9), e1(BEAT.jump, 0, "JUMP", 9), e1(BEAT.together, 1.1, "TOGETHER", 9), ...BEAT.dance.map((f, i) => e1(f + 4, 0.3, "dance" + (i + 1), 9)),
  e1(BEAT.go, 0, "GO", 10), e1(BEAT.gone, 0.4, "GONE", 10), e1(BEAT.go + 5, 0, "startboardhangs", 10), e1(BEAT.fast, 0, "FAST", 11), e1(BEAT.yawn, 0, "YAWN", 11),
  e1(BEAT.sign, 0.5, "SLOWSIGN", 12), e1(BEAT.sprout, 0, "SIGNWALKS", 12),
  e1(BEAT.n1, 0.5, "ONE", 13), e1(BEAT.n2, 0.5, "TWO", 13), e1(BEAT.n3, 0.4, "THREE", 14), e1(BEAT.n4, 0.6, "FOUR", 14), e1(BEAT.n5, 0.8, "FIVE", 14), e1(BEAT.mile, 1.3, "MILE", 14),
  e1(BEAT.loom, 0, "LOOMS", 15), e1(BEAT.light, 0.3, "LIGHTON", 15), e1(BEAT.trip, 0, "TRIPS", 16), e1(BEAT.land, 1.6, "LANDS", 16), e1(BEAT.lateBoard, 0.4, "LATEBOARD", 16), e1(BEAT.eyeroll, 0, "EYEROLL", 16),
  e1(BEAT.onTime, 0.3, "ONTIME", 17), e1(BEAT.beam, 0, "beams", 17), e1(BEAT.breath, 0, "BREATH", 17), e1(BEAT.boom2, 0.6, "TINYBOOM", 17), e1(BEAT.boltBack + 4, 0.2, "BOLTBACK", 17), e1(BEAT.hatLand, 0, "HATLANDS", 17),
];
/** the soft brightening of the picture 0..1 (never more than one a second) */
export const flashAt = (f: number): number => { let k = 0; for (const [q, a, d] of [[BEAT.zipIn, 0.45, 6], [BEAT.boom, 1, 9], [BEAT.gone, 0.4, 6]]) if (f >= q - 1 && f < q + d) k = Math.max(k, a * (f < q + 1 ? smooth((f - q + 1) / 2) : 1 - smooth((f - q - 1) / (d - 1)))); return k; };
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); if (s.id === 17) return ["peach", "gold", stepOf(f, 630, 645)]; if (s.id === 15) return ["storm", "peach", moodAt(f)[0]]; return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, f: number): number => (shotAt(f).id === 15 ? 0.34 * (1 - moodAt(f)[0]) : 0);
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; bald: number; nob: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, bald: 0, nob: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** the startled face of frame 0 (and how the film ends) */
const startled = (o: Pose, g: number) => { o.mouth = "wobble"; o.mk = 1.35; o.brow = 15; o.eyeK = 1.15; o.pupil = 0.62; o.blush = 1.3; o.turn = 0.2; o.look = [0.75, 0]; o.tilt = -0.09 + 0.012 * Math.sin((g / 12) * Math.PI); o.shrug = 0.02; };
/** the hat after the tiny boom: up at 631, down on frame 5: [height, tilt, sideways] (g = the loop clock) */
const hatFly = (g: number): [number, number, number] => { const g0 = BEAT.boom2 - TOTAL, g1 = BEAT.hatLand - TOTAL; if (g < g0) return [0, 0, 0]; if (g >= g1) return [0, 0.1 + ring(g, g1, 0.07, 4, 0.8), 0]; const u = (g - g0) / (g1 - g0); return [0.23 * Math.sin(Math.pow(u, 0.75) * Math.PI), 0.1 * u + 0.34 * Math.sin(u * Math.PI * 2) * (1 - 0.5 * u), 0.03 * Math.sin(u * Math.PI)]; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, g = loopG(f), B = BEAT; o.sq = 0.005 * Math.sin((f * 27 * 2 * Math.PI) / TOTAL); o.fl = f * 0.9; o.wind = -1;
  if (id === 1) { startled(o, g); // gone: the hat goes up in the draught, his head whips after him; there he is again
    const w = win(f, B.zipOut, 24, 2, 8); const hf = hatFly(g); o.hatY = f < B.hatUp ? hf[0] : f < B.hatDown ? 0.17 * Math.sin(((f - B.hatUp) / (B.hatDown - B.hatUp)) * Math.PI) : 0; o.hatX = f < B.hatUp ? hf[2] : 0; o.sq += ring(f, B.hatLand - TOTAL, -0.04, 3, 0.9); o.hatR = f < B.hatUp ? hf[1] : T(f, [[B.hatUp, 0.1], [B.hatDown, -0.08], [30, -0.08]]) + ring(f, B.hatDown, 0.06, 4, 0.8); o.lean = 0.09 * w + ring(f, B.zipIn, -0.09, 5, 0.6); o.blow = 0.8 * w; o.wind = 1; o.turn = T(f, [[0, 0.2], [9, 0.2], [13, 0.42], [20, 0.42], [24, 0.1], [28, 0.25]]); o.look = [T(f, [[0, 0.75], [4, 0.75], [6, -0.1], [9, 0.75], [20, 0.95], [23, 0], [27, 0.9]]), T(f, [[0, 0], [14, 0], [16, -0.9], [21, -0.8], [23, 0]])]; o.mouth = f < 12 ? "wobble" : f < 27 ? "o" : "wobble"; o.sq += ring(f, B.zipIn, -0.05, 3, 0.9) + ring(f, B.hatDown, -0.04, 3, 0.9); o.aR = [0.02, 0.05 * w]; o.aL = [0.03, 0.06 * w]; o.tilt += 0.1 * w; lids(o, Math.max(lidEnv(f, 5, 1, 1, 1), lidEnv(f, 33, 1, 1, 1))); return o; }
  if (id === 7) { let k = 0; B.thumps.forEach((q, i) => { jmp(o, f, q, 6, 0.03 + 0.014 * i); k += Math.max(0, Math.sin(clamp01((f - q) / 7) * Math.PI)) * (0.07 + 0.03 * i); }); o.hatY = k; o.hatR = 0.08 * sn(f, 0.6) * (k > 0 ? 1 : 0); o.turn = T(f, [[210, -0.1], [215, 0.12], [222, 0.36], [230, 0.1], [238, 0.3]]); o.look = [T(f, [[210, 0], [216, 0.4], [222, 0.9], [228, 0.6], [247, 0.7]]), T(f, [[210, 0], [216, -0.2], [224, -0.8], [247, -0.9]])]; o.pitch = -0.14 * stepOf(f, 222, 228); o.mouth = f < 216 ? "flat" : f < 232 ? "o" : "wobble"; o.mk = 1.1; o.eyeK = 0.4 + 0.7 * stepOf(f, 214, 226); o.pupil = 1 - 0.38 * stepOf(f, 214, 226); o.brow = 6 + 8 * stepOf(f, 214, 226); o.lean = -0.07 * stepOf(f, 226, 236); o.tilt = 0.06 * stepOf(f, 230, 238); lids(o, Math.max(lidEnv(f, 219, 1, 1, 1), lidEnv(f, 239, 1, 1, 1))); return o; }
  if (id === 8) { const dk = stepOf(f, 249, 254), pk = stepOf(f, B.shy, 270); o.p = at(p, 0, -0.42 * dk + 0.08 * pk, 0); o.p[0] += trem(f, 0.005) * dk * (1 - pk); o.eyeK = 1.15 - 0.4 * pk; o.pupil = 0.62 + 0.2 * pk; o.brow = 15; o.mouth = pk > 0.5 ? "half" : "wobble"; o.turn = 0.24; o.look = [0.7, -0.8]; o.pitch = -0.1; o.hatY = 0.14 * Math.sin(clamp01((f - 249) / 7) * Math.PI); lids(o, lidEnv(f, 261, 1, 1, 1)); o.tilt = -0.05 * pk; return o; }
  if (id === 13) { o.turn = T(f, [[417, 0.2], [426, -0.2], [432, -0.34], [440, -0.3], [444, -0.3], [450, 0]]); o.look = [T(f, [[417, 0], [428, 0], [431, -0.8], [448, -0.8], [451, 0]]), T(f, [[417, 0], [429, -0.8], [436, -0.7], [441, -0.2], [446, -0.2], [450, 0]])]; o.mouth = f < 424 ? "flat" : f < 450 ? "o" : "grin"; o.mk = f < 450 ? 0.9 : 1.1; o.eyeK = 0.5; o.brow = 8; o.bR = 6 * stepOf(f, 450, 453); jmp(o, f, 419, 8, 0.07); jmp(o, f, B.n1, 6, 0.045); jmp(o, f, B.n2, 6, 0.045); [B.n1, B.n2].forEach((q) => (o.hatY += 0.08 * Math.sin(clamp01((f - q - 1) / 8) * Math.PI))); o.lean = 0.05 * sn(f - 417, 0.26); o.tilt = -0.05 * sn(f - 417, 0.26); const tap = Math.max(0, Math.sin((f - 417) * 0.52)); o.lL = [0, 0.05 * tap * (f > 428 ? 1 : 0) * (f < B.n1 - 1 || f > B.n1 + 7 ? 1 : 0) * (f < B.n2 - 1 || f > B.n2 + 6 ? 1 : 0)]; o.aR = [0.02, 0.04]; o.aL = [0.02, 0.04]; lids(o, lidEnv(f, 441, 1, 1, 1)); return o; }
  if (id === 15) { const k = 1 - stepOf(f, B.light + 2, B.light + 8), t = trem(f, 0.007) * k; o.p = at(p, t, -0.05 * k, 0); o.lean = trem(f + 3, 0.006) * k; o.shrug = 0.05 * k; o.turn = T(f, [[513, 0.1], [543, 0], [549, 0.18]]); o.look = [T(f, [[513, 0], [526, -0.5], [534, 0.6], [543, 0], [560, 0.4]]), T(f, [[513, -0.2], [518, -0.95], [553, -0.95], [556, 0]])]; o.pitch = -0.12; o.mouth = k > 0.5 ? "wobble" : f < 552 ? "o" : "half"; o.mk = 1.3; o.eyeK = 0.5 + 0.65 * k; o.pupil = 0.95 - 0.35 * k; o.brow = 8 + 7 * k; o.hatR = 0.05 * sn(f, 2.1) * k; o.hatY = 0.012 * Math.abs(sn(f, 2.1)) * k + 0.07 * Math.sin(clamp01((f - B.light) / 8) * Math.PI); lids(o, Math.max(lidEnv(f, 529, 1, 1, 1), lidEnv(f, 550, 1, 1, 1))); o.tilt = 0.06 * (1 - k); return o; }
  if (id === 17) { // a soft smile for the late one; then the tiny boom takes his hat
    const t = f - B.boom2, m = stepOf(f, 638, 645); o.turn = T(f, [[611, 0.3], [630, 0.24], [633, 0.05], [638, 0.1]]); o.look = [T(f, [[611, 0.8], [622, 0.8], [624, 0], [627, 0], [629, 0.8], [634, 0.2], [638, 0]]), T(f, [[611, 0], [632, 0], [635, -0.95], [641, -0.9], [645, 0]])]; o.mouth = t < 1 ? "smile" : "o"; o.mk = 1.0; o.brow = t < 1 ? 7 : 15; o.eyeK = t < 1 ? 0.3 : 1.1; o.pupil = t < 1 ? 1 : 0.65; o.blush = 1.4; o.tilt = t < 0 ? 0.07 * Math.sin((f - 611) * 0.24) : ring(f, B.boom2, -0.16, 5, 0.6); lids(o, Math.max(t < 0 ? 0.2 : 0, lidEnv(f, 620, 1, 1, 1), lidEnv(f, B.boom2, 1, 1, 1))); o.lean = t < 0 ? 0.03 * Math.sin((f - 611) * 0.24) : ring(f, B.boom2, -0.12, 5, 0.6); o.blow = t < 0 ? 0 : 0.9 * Math.exp(-t / 5); jmp(o, f, B.onTime + 1, 6, 0.025);
    [o.hatY, o.hatR, o.hatX] = hatFly(g); o.sq += ring(f, B.boom2, -0.05, 3, 0.9);
    if (m > 0) { const c = P0(p); startled(c, g); for (const q of ["turn", "eyeK", "brow", "tilt", "blush", "pupil", "shrug"] as const) o[q] = o[q] + (c[q] - o[q]) * m; o.look = [o.look[0] + (c.look[0] - o.look[0]) * m, o.look[1] + (c.look[1] - o.look[1]) * m]; if (m > 0.55) { o.mouth = c.mouth; o.mk = c.mk; } } return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.806];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const LB_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  sky: "#2ea4ea", skyDk: "#1668b8", brick: "#d2452e", brickDk: "#93262e", yellow: "#ffc22a", yellowDk: "#e08a1c", green: "#12804c", greenDk: "#0a5640", shoe: "#2b2350", shoeDk: "#17112f",
  hat: "#a8622c", hatDk: "#6a3420", hatHi: "#dc9a54", band: "#12808c", bandDk: "#0c4e68",
  pink: "#ff3f9c", pinkDk: "#b81a80", vio: "#efe6ff", vioDk: "#a88cf4", navy: "#4860bc", navyDk: "#24307a", navyHi: "#7f9cec", navyLo: "#1a2260",
  teal: "#0f6a74", tealDk: "#083f56", wood: "#d87a34", woodDk: "#8a3c28",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m); fy = the screen height (0 top .. 1) of the point hy (m above the base); yaw (deg) = the lens swings round the subject;
 *  cy = the lens height above the base (default: level); sx = the subject's place across the picture (- .5 .. .5) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"]; sx?: number } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy), sx = (o.sx ?? 0) * w;
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d - Math.cos(a) * sx, p[1] + cy, p[2] + Math.cos(a) * d + Math.sin(a) * sx];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
/** a shot over the counter: w = the visible width (m); the top edge of the counter (TY) at `ey` (.735) of the height; x = the middle of the picture */
const TAB = (f: number, p: Place, w: number, x = 0, ease?: CK["ease"], ey = 0.735): CK => FR(f, at(PL[p], x, 0, 0), w, ey - ((HEAD_Y - TY) * 0.5625) / w, 40, 0, { hy: HEAD_Y, ease });
const T2 = (a: number, b: number, p: Place, w0: number, w1: number, x0 = 0, x1 = x0, ey = 0.735): CK[] => [TAB(a, p, w0, x0, undefined, ey), TAB(b, p, w1, x1, "push", ey)];
export const CAMS: Record<number, CK[]> = {
  1: [TAB(0, "station", 1.29), TAB(37, "station", 1.27, 0, "push")],
  2: [FR(37, PL.sunset, 3.0, 0.62, 40, 0, { hy: 0.55, cy: 1.05 }), FR(86, PL.sunset, 2.8, 0.62, 40, 0, { hy: 0.55, cy: 1.0, ease: "push" })],
  3: [FR(86, PL.street, 1.9, 0.43), FR(BEAT.stop, PL.street, 1.72, 0.43, 40, 0, { ease: "lin" }), FR(126, PL.street, 1.62, 0.42, 40, 0, { ease: "push" })],
  4: [TAB(126, "choir", 1.86), TAB(151, "choir", 1.8, 0, "push")],
  5: [TAB(151, "choir", 1.74), TAB(BEAT.still, "choir", 1.62, 0, "push"), TAB(177, "choir", 1.62, 0, "lin")],
  6: [TAB(177, "choir", 1.8), TAB(BEAT.boom, "choir", 1.8, 0, "lin"), TAB(BEAT.boom + 6, "choir", 1.98, 0, "hit"), TAB(210, "choir", 1.86, 0, "push")],
  7: T2(210, 247, "yard", 1.5, 1.42),
  8: [TAB(247, "yard", 2.5), TAB(278, "yard", 2.36, 0, "push")],
  9: [TAB(278, "door", 2.4), TAB(320, "door", 2.3, 0, "push")],
  10: [FR(320, PL.start, 2.36, 0.56, 40, 0, { hy: 0.9, cy: 1.75 }), FR(343, PL.start, 2.3, 0.56, 40, 0, { hy: 0.9, cy: 1.75, ease: "push" })],
  11: [FR(343, PL.finish, 1.6, 0.44, 40, 0, { hy: 1.3, cy: 1.75 }), FR(365, PL.finish, 1.5, 0.44, 40, 0, { hy: 1.3, cy: 1.7, ease: "push" })],
  12: [TAB(365, "walk", 2.34), TAB(417, "walk", 2.26, 0, "push")],
  13: [FR(417, PL.count, 1.72, 0.27, 40, 0, { hy: 1.9, cy: 0.95 }), FR(457, PL.count, 1.64, 0.27, 40, 0, { hy: 1.9, cy: 0.95, ease: "push" })],
  14: [FR(457, PL.mile, 3.3, 0.62, 40, 0, { hy: 0.9, cy: 2.3 }), FR(513, PL.mile, 3.1, 0.62, 40, 0, { hy: 0.9, cy: 2.2, ease: "push" })],
  15: T2(513, 561, "loom", 1.6, 1.5),
  16: [TAB(561, "crash", 2.36), TAB(BEAT.land, "crash", 2.3, 0, "push"), TAB(611, "crash", 2.22, 0, "push")],
  17: [TAB(611, "station", 1.62, 0.04), TAB(630, "station", 1.58, 0.04, "push"), TAB(646, "station", 1.29, 0, "in"), TAB(TOTAL, "station", 1.29, 0, "lin")],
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
export const rollAt = (f: number): number => { const id = shotAt(f).id; return id === 3 ? (f < BEAT.stop ? 0.07 * Math.cos((f - 86) * 0.27) : ring(f, BEAT.stop, 0.05, 5, 0.5)) : id === 15 ? T(f, [[513, 0.03], [541, 0.035], [547, 0]]) : id === 13 ? 0.015 * sn(f - 417, 0.13) : 0; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25) * smooth((TOTAL - 1 - f) / 4); }   // (still again on the last frame) CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
