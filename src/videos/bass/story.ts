// "Bass" (THE SOUND YOU CAN'T HEAR MOVES YOU). Very low bass nobody can hear made people at a real concert dance 11.8 % more. Bean Stories short, timed to words.ts.
// TOTAL 852 frames (28.4 s); the mix is exactly MIX_SAMPLES = 1363200 samples at 48 kHz.
//
// THE PICTURE IDEA: THE LAGOON FESTIVAL. A stage on square rafts in a turquoise lagoon, speakers as high as houses, everybody on an own bobbing square raft. The sound nobody can hear is VISIBLE IN THE WATER: huge square rings.
// BEAN is the serious guard who has sworn never to dance: his face stays strict, his body dances.   RUNNING JOKE: the sound engineer is a hippo, up to its eyes in the water; its chin rests on the big square button of the BASS desk.
// LAST LAUGH: the festival is over, silence, everybody has gone, BEAN stands proudly still ... the hippo sinks an inch, one ring runs over the water ... his body starts by itself, the lights come on, the crowd rises on its rafts = frame 0.
// THE BEAT: 57 beats in 852 frames (120.42 BPM); beat k = frame k * BEAT_P (beat 0 = frame 0). Every dance, wave and light runs on beatOf(f).
// ONE TABLE: SHOTS / CUTS / viewsAt, WATER (waterAt, heightAt), RAFTS (raftAt), hippoAt, buttonAt, lightsAt, signAt, tiltAt, barAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/bass/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z): L (0) = the lagoon, D (400) = the deep, R (800) = the control room in his head.
// THE HOOK CLOCK: the last laugh runs from c = -47 (frame 805) through frame 0 to c = 48. One continuous picture over the loop.
// SAFETY + gates: projects/bass-short/BASS_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 852;
export const MIX_SAMPLES = 1363200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["A SOUND YOU", "CAN'T HEAR", "*MOVES YOU*"];
export const HOOK_OUT = 66, HOOK_TOP = 0.118, HOOK_BOTTOM = 0.3, HOOK_SIZE = 112, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [30];
export const CAP_OFF: [number, number] = [0, 66];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 48, 0.8], [48, 79, 0.8], [79, 104, 0.8], [104, 131, 0.79], [131, 168, 0.8], [168, 203, 0.8], [203, 218, 0.8], [218, 242, 0.805], [242, 270, 0.76], [270, 312, 0.78], [312, 345, 0.76], [345, 424, 0.805], [424, 463, 0.8], [463, 526, 0.8], [526, 545, 0.8], [545, 564, 0.808], [564, 590, 0.76], [590, 665, 0.8], [665, 712, 0.808], [712, 753, 0.805], [753, TOTAL + 1, 0.785]];
/** THE BEAT: 852 frames = 57 beats; beat k starts at frame k * 14.947 = sample k * 23915.79 */
export const LOOP_N = 57, BEATS = 57, BEAT0 = 0;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  still: WF.still, freeze: 26, thaw: 30, bounceOut: 41,
  hippoCut: 48, press1: 53, move: WF.move, lightsOff: 110, not: WF.not, ringHits: 148,
  sunset: 171, sunGone: 186, glow: 190, wideNight: 203, concert: 218, science: 242, dive: 270, low: WF.low, bottom: 297, listen: 312, silentRing: 322,
  on1: WF.on, off1: WF.off, on2: WF.all, off2: WF.long, hippo2: 424, press2: 442, scale: 463, twelve: WF.twelve, nobody: 526, why: WF.why,
  think: 564, head: 590, bassWave: WF.bass, shakes: WF.shakes, balance: WF.balance, close: 665, givein: 703, big: 712, lift: 720, liftTop: 741, spin: 729,
  end: 753, bubble: WF.happened, tell: WF.tell - 2, labelsOff: 800, laugh: 805, sink: 817, ring: 818, starts: 831, lights: 838, rise: 838, endF: TOTAL,
} as const;

export type Look = "gold" | "sundown" | "night" | "deep" | "room" | "dusk";
export type Place = "lagoon" | "deep" | "room";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place = "lagoon"): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 48, "dusk"),              // THE HOOK: "you can't stand STILL!": his face denies it, his body bounces him out of the picture (its clock starts at the last laugh)
  S(2, 48, 79, "gold"),             // the hippo at the BASS desk; the ring lifts the rafts one after the other
  S(3, 79, 104, "gold"),            // MOVE!: the whole festival
  S(4, 104, 131, "gold"),           // but what if it's: the music lights go out, all stop dead
  S(5, 131, 168, "gold"),           // NOT the song: only the water still moves
  S(6, 168, 203, "sundown"),        // NOW THE WEIRD PART: the sun slips behind the rock island
  S(7, 203, 218, "night"),          // at a real
  S(8, 218, 242, "night"),          // CONCERT
  S(9, 242, 270, "night"),          // scientists played
  S(10, 270, 312, "deep", "deep"),  // a sound so LOW
  S(11, 312, 345, "night"),         // nobody could HEAR it
  S(12, 345, 384, "night"),         // on ... and off
  S(13, 384, 424, "night"),         // all show long
  S(14, 424, 463, "night"),         // and when it was ON
  S(15, 463, 526, "night"),         // people danced TWELVE percent more
  S(16, 526, 545, "night"),         // and nobody
  S(17, 545, 564, "night"),         // knew WHY
  S(18, 564, 590, "night"),         // scientists think
  S(19, 590, 619, "room", "room"),  // deep BASS
  S(20, 619, 665, "room", "room"),  // shakes your sense of BALANCE
  S(21, 665, 712, "night"),         // so you don't just HEAR the beat
  S(22, 712, 753, "night"),         // your body FEELS it
  S(23, 753, 805, "night"),         // HAPPENED TO YOU?
  S(24, 805, TOTAL, "dusk"),        // the last laugh ( = the hook clock below 0)
];
export const COMMENT = 23;
/** light turns per shot [id, from, to, f0, f1] (id 1 = the hook clock) */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[1, "dusk", "gold", BEAT.lights - TOTAL, -3], [6, "sundown", "night", BEAT.sunset + 4, BEAT.glow + 3]];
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
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** THE HOOK CLOCK: true in the hook and in its run-up (the last laugh) at the end of the film */
export const C0 = BEAT.laugh - TOTAL, HOOK_END = SHOTS[0].b, hookSide = (f: number) => f < HOOK_END || f >= TOTAL + C0;
export const clockOf = (f: number) => (f >= TOTAL + C0 ? f - TOTAL : f);
/** hook clock -> film frame */
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the beat clock (0 at frame 0, + 1 per beat; runs on below 0 in the last laugh) */
export const beatOf = (f: number) => (clockOf(f) - BEAT0) / BEAT_P;
/** the hard cuts around f (hook clock on the hook side) */
export const cutAt = (f: number, _id?: number): [number, number] => { if (hookSide(f)) return [C0, HOOK_END]; const s = shotAt(f); return [s.a, s.b]; };
export const idOf = (f: number) => (hookSide(f) ? 1 : shotAt(f).id);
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

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
/** the calm water level (a raft's deck = 0) */
export const WL = -0.42;
export const DEEP: V3 = [400, 0, 0], ROOM: V3 = [800, 0, 0];
export const STAGE = { z: -42, spk: 8.6, w: 5.8, h: 7.2 };
/** the hippo (its waterline point), its button, the BASS desk behind it */
export const HIP = { x: 1.86, z: -10.4 }, DESK = { x: 1.86, z: -11.9, w: 2.1, h: 1.62 };
/** the counter of the laboratory raft: its top, its front face */
export const COUNTER = { top: 0.97, post: 0.66, z0: 0.36, z1: 0.66 };
/** the low broad gunwale of a raft that is framed close: top, z */
export const WALL = { top: 0.4, z0: 0.4, z1: 0.56 };
/** (the group picture) the wall between the two rows, the platform of the back row */
export const TIER = { y: 0.62, z: -0.95 };

export type Raft = { id: string; x: number; z: number; w: number; d: number; c: number; kind: "plain" | "wall" | "counter" | "tier"; only?: number[] };
/** c = its colour row (ba_lagoon RC); only = the pictures it is in (undefined = always) */
export const RAFTS: Raft[] = [
  { id: "bean", x: 0, z: 0, w: 1.42, d: 1.0, c: 0, kind: "plain" },
  { id: "lady", x: -1.9, z: -8.5, w: 1.42, d: 1.1, c: 1, kind: "plain" }, { id: "giant", x: -4.7, z: -14, w: 2.0, d: 1.5, c: 2, kind: "plain" }, { id: "teen", x: 3.5, z: -19, w: 1.42, d: 1.1, c: 3, kind: "plain" }, { id: "biz", x: -2.0, z: -17, w: 1.42, d: 1.1, c: 4, kind: "plain" }, { id: "curl", x: -0.1, z: -21.5, w: 1.42, d: 1.1, c: 5, kind: "plain" },
  { id: "post", x: 17.5, z: 0, w: 1.5, d: 1.4, c: 0, kind: "counter" }, { id: "lab", x: -8.6, z: 0, w: 2.6, d: 1.4, c: 4, kind: "counter" }, { id: "test", x: 8.6, z: 0, w: 2.9, d: 1.0, c: 0, kind: "plain" },
  { id: "sc0", x: 21.53, z: 0, w: 0.88, d: 1.1, c: 4, kind: "wall" }, { id: "sc1", x: 22.47, z: 0, w: 0.88, d: 1.1, c: 1, kind: "wall" }, { id: "group", x: -24, z: -0.2, w: 2.9, d: 2.2, c: 2, kind: "tier" },
];
export const raftOf = (id: string) => RAFTS.find((r) => r.id === id)!;

// ================================================================ THE WATER ================================================================
/** one source of rings: centre, wave length (m per beat), first / last emission (beats), amplitude (m), phase shift (beats). Rounded SQUARE rings. */
export type Src = { x: number; z: number; lam: number; t0: number; t1: number; a: number; ph: number };
const sqD = (dx: number, dz: number) => Math.pow(dx * dx * dx * dx + dz * dz * dz * dz, 0.25);
const NONE: Src = { x: 0, z: 0, lam: 6, t0: 1e3, t1: 1e3, a: 0, ph: 0 };
/** the stage's rings, timed so that the raft at (hx, hz) sits in the trough on every beat */
const big = (a: number, hx: number, hz: number, lam = 6.2): Src => { const q = sqD(hx, hz - STAGE.z) / lam; return { x: 0, z: STAGE.z, lam, t0: -1e3, t1: 1e3, a, ph: q - Math.floor(q) }; };
/** rings that start at the BASS desk on frame f0 (n of them) */
const desk = (f0: number, n: number, a: number, lam = 8): Src => ({ x: HIP.x, z: HIP.z + 0.4, lam, t0: clockOf(f0) / BEAT_P, t1: clockOf(f0) / BEAT_P + n, a, ph: 0 });
export const waterAt = (f: number): [Src, Src] => {
  const c = clockOf(f), id = idOf(f), lab = raftOf("lab"), post = raftOf("post"), test = raftOf("test");
  if (id === 1) { const k = smooth((c - BEAT.lights + TOTAL + 2) / 12); return [{ ...big(0.13 * k, 0, 0), a: 0.13 * k }, c < 2 ? { ...desk(BEAT.ring, 1, 0.2, 9.2), a: 0.2 * (1 - smooth((c + 10) / 10)) } : NONE]; }
  if (id === 2) return [{ ...big(0.03, HIP.x, HIP.z) }, desk(BEAT.press1, 9, 0.24, 7)];
  if (id === 3) return [big(0.34, 0, 0, 5.4), NONE];
  if (id === 4) return [big(0.16, -2, -14), NONE];
  if (id === 5) return [big(0.03, 0, 0), desk(BEAT.ringHits - 17, 6, 0.2, 8)];
  if (id === 6) return [big(0.09, HIP.x, HIP.z), NONE];
  if (id === 7) return [big(0.3, 0, 0, 5.4), NONE];
  if (id === 8) return [big(0.14, -1.9, -8.5), NONE];
  if (id === 9) return [big(0.08, lab.x, lab.z), NONE];
  if (id === 11) return [{ ...big(0.0, lab.x, lab.z) }, { x: lab.x, z: -40, lam: 15, t0: BEAT.silentRing / BEAT_P - 2.6, t1: BEAT.silentRing / BEAT_P - 1.6, a: 0.34, ph: 0 }];
  if (id === 12 || id === 13) return [{ ...big(0.16, test.x, test.z), a: 0.16 * onAt(f) }, NONE];
  if (id === 14) return [big(0.02, HIP.x, HIP.z), desk(BEAT.press2, 9, 0.24, 7)];
  if (id === 15) return [big(0.1, 22.4, 0), NONE];
  if (id === 16) return [big(0.14, -24, 0), NONE];
  if (id === 18 || id === 23) return [big(0.1, lab.x, lab.z), NONE];
  if (id === 22) return [big(0.12, 0, 0, 5.4), { x: 0, z: 0, lam: 3.4, t0: -1e3, t1: 1e3, a: 0.16, ph: 0 }];
  return [big(0.14, post.x, post.z), NONE];
};
/** the one great wave that lifts him as high as the speakers (m) */
export const LIFT = 6.6;
export const swellAt = (f: number): number => (f >= 712 && f < 753 ? LIFT * smooth((f - BEAT.lift) / (BEAT.liftTop - BEAT.lift)) + 0.12 * Math.sin((f - BEAT.liftTop) * 0.42) * smooth((f - BEAT.liftTop) / 5) : 0);
const crest = (u: number) => Math.pow(0.5 - 0.5 * Math.cos(2 * Math.PI * u), 1.5);
/** the height of the water over WL at (x, z) */
export const heightAt = (x: number, z: number, f: number, W0 = waterAt(f)): number => {
  const b = beatOf(f); let h = 0;
  for (const s of W0) { if (!s.a) continue; const d = sqD(x - s.x, z - s.z), t = b - d / s.lam + s.ph, g = smooth((t - s.t0) / 0.12) * (1 - smooth((t - s.t1) / 0.12)); if (g > 0) h += (s.a * g * crest(t - (s.t0 > -500 ? s.t0 : 0))) / (1 + d / 90); }
  const L = swellAt(f); if (L) { const d2 = (x * x + z * z) / 30; h += L * Math.exp(-d2 * d2 * 0.6 - d2 * 0.5); } return h;
};
/** a raft: how high it rides (m), its tilt (rad: rx nods, rz rolls) */
export const raftAt = (r: Raft, f: number): { y: number; rx: number; rz: number } => {
  if (r.only && !r.only.includes(idOf(f))) return { y: -90, rx: 0, rz: 0 }; const W0 = waterAt(f), e = 0.7, H = (x: number, z: number) => heightAt(x, z, f, W0), y = 0.5 * H(r.x, r.z) + 0.125 * (H(r.x - e, r.z) + H(r.x + e, r.z) + H(r.x, r.z - e) + H(r.x, r.z + e));
  const L = swellAt(f), q = L ? 0 : 0.55, up = crowdUp(r, f), sc = r.id === "sc1" ? moreAt(f) * MORE : 0; return { y: y + up + sc, rx: q * (H(r.x, r.z + e) - H(r.x, r.z - e)) / (2 * e) * -1, rz: q * (H(r.x + e, r.z) - H(r.x - e, r.z)) / (2 * e) };
};
export const CROWD_R = ["lady", "giant", "teen", "biz", "curl"];
/** the last laugh: the crowd is gone (under the water) and rises on its rafts when the lights come back */
export const crowdUp = (r: Raft, f: number): number => { const i = CROWD_R.indexOf(r.id); if (i < 0 || !hookSide(f)) return 0; const c = clockOf(f), t = BEAT.rise - TOTAL + 0.7 * i; return c >= 4 ? 0 : -3.6 * (1 - whip(c, t, 10, 0, 0.05)); };
/** 0 .. 1: how far a figure of the crowd may dance again after its raft has surfaced (hook clock) */
export const riseK = (id: string, c: number): number => { const i = CROWD_R.indexOf(id); return i < 0 ? 1 : smooth((c - (BEAT.rise - TOTAL + 0.7 * i + 8.5)) / 5); };
/** THE BOARD OF THE BASS DESK: the word only in the hippo's own close-ups, where nothing can ever cover a letter; everywhere else the square ripple */
export const boardWord = (f: number): boolean => !hookSide(f) && [2, 6, 14].includes(shotAt(f).id);

// ================================================================ THE HIPPO, THE BASS DESK ================================================================
/** p = its waterline point; sink (m) = how far its head has gone down; lid 0 .. 1; look [x, y] */
export type Hippo = { on: boolean; p: V3; sink: number; lid: number; look: [number, number]; ear: number };
export const INCH = 0.075;
export const hippoAt = (f0: number): Hippo => {
  const f = clockOf(f0), id = idOf(f0), o: Hippo = { on: shotAt(f0).place === "lagoon", p: [HIP.x, 0, HIP.z], sink: INCH, lid: 0.46, look: [0, 0.05], ear: 0 }; if (!o.on) return o;
  if (id === 1) { const S0 = BEAT.sink - TOTAL; o.sink = f > 0 ? INCH : INCH * smooth((f - S0) / 3); o.lid = f < -20 ? k1(f, [[C0, 0.5], [S0 - 2, 0.5], [S0 + 4, 0.62], [S0 + 12, 0.5]]) : Math.max(0.46, lidEnv(f, 22, 2, 2, 3)); o.look = [k1(f, [[C0, 0], [-40, 0], [-37, -0.75], [-28, -0.75], [-20, 0], [40, 0], [44, -0.8]]), 0.05]; }
  if (id === 2) { const P = BEAT.press1; o.sink = INCH * smooth((f - P + 3) / 3); o.lid = k1(f, [[48, 0.42], [P - 3, 0.42], [P, 0.66], [P + 5, 0.5], [79, 0.5]]); o.look = [k1(f, [[48, 0], [62, 0], [66, 0.7], [74, 0.7], [78, 0]]), 0.05]; o.ear = ring(f, P, 0.5, 5, 0.9); }
  if (id === 6) { o.sink = INCH * 1.0; o.lid = Math.max(k1(f, [[168, 0.5], [182, 0.5], [188, 0.3], [203, 0.42]]), lidEnv(f, 176, 3, 1, 3)); o.look = [k1(f, [[168, 0.7], [180, 0.7], [187, 0], [203, 0]]), 0.02]; o.ear = ring(f, 190, 0.6, 5, 0.9); }
  if (id === 14) { const P = BEAT.press2; o.sink = INCH * smooth((f - P + 3) / 3); o.lid = Math.max(k1(f, [[424, 0.4], [P - 3, 0.4], [P, 0.66], [P + 6, 0.46]]), lidEnv(f, 432, 2, 1, 2)); o.ear = ring(f, P, 0.6, 5, 0.9); o.look = [0, k1(f, [[424, 0.05], [434, 0.05], [438, 0.6], [446, 0.6], [451, 0.03]])]; }
  o.p = [HIP.x, 0.5 * heightAt(HIP.x, HIP.z, f0), HIP.z]; return o;
};
/** the square button: 0 up .. 1 pressed; the desk's light 0 .. 1 */
export const buttonAt = (f: number): { k: number; lamp: number } => { const c = clockOf(f), id = idOf(f), k = hippoAt(f).sink / INCH; const lamp = id === 1 ? smooth((c - BEAT.sink + TOTAL - 1) / 3) : id === 2 ? smooth((f - BEAT.press1 + 1) / 2) : id === 14 ? smooth((f - BEAT.press2 + 1) / 2) : 1; return { k, lamp: lamp * (0.75 + 0.25 * pulse(f)) }; };
/** 1 on the beat, 0 between (soft: two swells a second) */
export const pulse = (f: number) => Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * beatOf(f)), 1.4);
/** the music lights of the stage: 0 dark .. 1 on */
export const lightsAt = (f: number): number => { const c = clockOf(f), id = idOf(f); return id === 1 ? smooth((c - BEAT.lights + TOTAL) / 6) : id === 4 ? 1 - smooth((f - BEAT.lightsOff + 1) / 2) : id === 5 || id === 6 ? 0 : id === 12 || id === 13 ? 0.25 + 0.75 * onAt(f) : 1; };
/** the sun's disc over the sea (deg), only in the picture where it goes down */
export const sunAt = (f: number) => k1(f, [[168, 7.2], [BEAT.sunset, 6.8], [BEAT.sunGone, -1.5]]);

// ================================================================ ON / OFF, +12 %, BALANCE ================================================================
/** the big sign: its turn in half turns (0 = ON, 1 = OFF, 2 = ON, 3 = OFF): it stands on the word */
export const FLIPS = [BEAT.off1, BEAT.on2, BEAT.off2];
export const flipAt = (f: number): number => { let n = 0; for (const t of FLIPS) n += t === BEAT.on2 && f >= BEAT.on2 ? 1 : whip(f, t - 5, 6, 0.06, 0.05); return f < 345 || f >= 424 ? 0 : n; };
/** the bass of the test: 1 on, 0 off */
export const onAt = (f: number): number => (f < 345 || f >= 424 ? 1 : f < 384 ? 1 - smooth((f - BEAT.off1 + 1) / 3) : 1 - smooth((f - BEAT.off2 + 1) / 3));
/** THE SCALE: the bar behind each raft (m): without / with the bass, exactly + 12 % */
export const BAR = 1.8, MORE = BAR * 0.12, moreAt = (f: number): number => (f < 463 || f >= 526 ? 0 : whip(f, BEAT.twelve - 6, 9, 0.12, 0.16));
/** the platform in his head: its roll (rad, + = its right side up), the wave under it 0 .. 1 */
export const rollK = (f: number) => (f < 590 || f >= 665 ? 0 : k1(f, [[590, 0], [BEAT.bassWave, 0.03], [606, 0.42], [619, 0.6], [624, 1], [665, 1]]));
export const rollAt = (f: number): number => 0.2 * rollK(f) * Math.cos(Math.PI * beatOf(f) - 0.2);

/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, _f: number): number => 0;
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "lady" | "biz" | "teen" | "giant" | "curl" | "res1" | "res2";
export type Who = Folk | "hippo";
export const CROWD: Folk[] = ["lady", "biz", "teen", "giant", "curl"], RES: Folk[] = ["res1", "res2"];
export const FOLKS: Folk[] = ["bean", "mini", ...CROWD, ...RES], ALL: Who[] = [...FOLKS, "hippo"];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, lady: 0.97, biz: 1.05, teen: 1.02, giant: 1.42, curl: 1.02, res1: 1.04, res2: 1, hippo: 1 };
/** where everybody stands (raft, x, y, z on it) at frame f; undefined = not in this picture */
const FWD = 0.2;   // (they stand near the front edge of their raft)
const spot = (w: Who, f: number): { r: string; x: number; y?: number; z?: number } | undefined => {
  const id = idOf(f); if (w === "hippo" || w === "mini") return undefined;
  if (w === "bean") return id === 12 ? { r: "test", x: -0.68, z: FWD } : id === 11 || id === 18 || id === 23 ? { r: "lab", x: 0 } : id === 1 || id === 3 || id === 4 || id === 5 || id === 7 || id === 22 ? { r: "bean", x: 0, z: FWD } : id === 17 || id === 21 ? { r: "post", x: 0 } : undefined;
  if (w === "res1" || w === "res2") { const s = w === "res1" ? -1 : 1; return id === 9 ? { r: "lab", x: 0.36 * s } : id === 11 || id === 18 || id === 23 ? { r: "lab", x: 0.59 * s, z: -0.2 } : undefined; }
  if (id === 13) return w === "teen" ? { r: "test", x: 0.93, z: FWD } : undefined;
  if (id === 15) return w === "biz" ? { r: "sc0", x: 0.09 } : w === "curl" ? { r: "sc1", x: -0.05 } : undefined;
  if (id === 16) { const Q: Partial<Record<Folk, [number, number]>> = { biz: [-0.76, 1], giant: [0.0, 1], curl: [0.78, 1], lady: [-0.4, 0], teen: [0.4, 0] }, q = Q[w as Folk]!; return { r: "group", x: q[0], y: q[1] ? TIER.y - (w === "giant" ? 0.42 : 0) : 0, z: q[1] ? TIER.z : 0.2 }; }
  if ([1, 2, 3, 4, 7, 8, 17, 21, 22].includes(id)) return { r: w, x: 0, z: FWD }; return id === 5 || id === 6 || id === 14 ? { r: w, x: 0, z: FWD } : undefined;
};
export const inShot = (id: number): Who[] => { const s = SHOTS[id - 1], f = s.a + 1; return s.place === "deep" ? [] : s.place === "room" ? ["mini"] : [...FOLKS.filter((w) => spot(w, f)), "hippo"]; };
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const s = shotAt(f); if (w === "mini") return s.place === "room" ? at(ROOM, 0, 0, 0) : undefined; if (s.place !== "lagoon") return undefined; if (w === "hippo") return hippoAt(f).p;
  const q = spot(w, f); if (!q) return undefined; const r = raftOf(q.r), a = raftAt(r, f), x = q.x, z = q.z ?? 0; return [r.x + x * Math.cos(a.rz), a.y + (q.y ?? 0) + x * Math.sin(a.rz) - z * Math.sin(a.rx), r.z + z];
};
/** the raft a figure stands on (its roll leans him) */
const rollOf = (w: Who, f: number) => { const q = spot(w, f); return q ? raftAt(raftOf(q.r), f).rz : 0; };
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 3) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash]: staged jumps on top of the dances (landing = f + n; hook = hook clock) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.ringHits + 2, h: 0.07, n: 8, an: 0, sq: 0.13 }, { w: "curl", f: BEAT.twelve - 1, h: 0.1, n: 13, an: 5, sq: 0.15 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound (hook = hook clock) */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.freeze, kick: 0.9, id: "STILL", in: [1] }, { f: BEAT.thaw, kick: 0.5, id: "THAW", in: [1] }, { f: BEAT.bounceOut, kick: 1.1, id: "BOUNCEOUT", in: [1] },
  { f: BEAT.press1, kick: 0.8, id: "BUTTON", in: [2] }, { f: BEAT.move, kick: 1.3, id: "MOVE", in: [3] }, { f: BEAT.lightsOff, kick: 1.0, id: "LIGHTSOFF", in: [4] }, { f: BEAT.ringHits, kick: 0.9, id: "RINGHITS", in: [5] },
  { f: BEAT.sunGone, kick: 0.2, id: "SUNGONE", in: [6] }, { f: BEAT.glow, kick: 0.4, id: "GLOW", in: [6] }, { f: BEAT.concert, kick: 0.7, id: "CONCERT", in: [8] },
  { f: BEAT.bottom, kick: 1.2, id: "COLOSSUS", in: [10] }, { f: BEAT.silentRing, kick: 0.2, id: "SILENTRING", in: [11] },
  { f: BEAT.on1, kick: 0.7, id: "ON", in: [12] }, { f: BEAT.off1, kick: 1.0, id: "OFF", in: [12] }, { f: BEAT.on2, kick: 0.7, id: "ON", in: [13] }, { f: BEAT.off2, kick: 1.0, id: "OFF", in: [13] },
  { f: BEAT.press2, kick: 0.9, id: "BUTTON", in: [14] }, { f: BEAT.twelve, kick: 1.2, id: "TWELVE", in: [15] }, { f: BEAT.why, kick: 0.6, id: "WHY", in: [17] },
  { f: BEAT.bassWave, kick: 0.9, id: "BASSWAVE", in: [19] }, { f: BEAT.shakes, kick: 0.8, id: "SHAKES", in: [20] }, { f: BEAT.balance, kick: 0.5, id: "BALANCE", in: [20] },
  { f: BEAT.givein, kick: 0.5, id: "GIVEIN", in: [21] }, { f: BEAT.big, kick: 1.0, id: "BIGDANCE", in: [22] }, { f: BEAT.liftTop, kick: 0.6, id: "LIFTTOP", in: [22] }, { f: BEAT.bubble, kick: 0.2, id: "happened", in: [23] },
  { f: BEAT.sink - TOTAL, kick: 0.15, id: "SINK", in: [1] }, { f: BEAT.starts - TOTAL, kick: 0.4, id: "BODYSTARTS", in: [1] }, { f: BEAT.lights - TOTAL, kick: 0.6, id: "LIGHTSON", in: [1] },
];

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "guard" | "mini" | "crowd";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross -1 (both eyes outward) .. 1 (to the nose); wide 0..1; brow (up +, px; below 0 = cross), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); spin = the whole figure turned about its axis (rad, PI = his back); hat = how high the cap hangs over the head (head radii); sym = drawn exactly symmetrical */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; spin: number; hat: number; pud: number; sym: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "crowd", blow: 0, spin: 0, hat: 0, pud: 0, sym: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const T = k1;

// ================================================================ THE DANCES (pure functions of the beat clock b; k = how much of it) ================================================================
const PI = Math.PI, frac = (x: number) => x - Math.floor(x), mod = (x: number, n: number) => ((x % n) + n) % n;
/** 1 exactly on the beat (the knees are bent, the weight is down), 0 between: down fast, up slower */
const down = (b: number) => { const u = frac(b), q = u < 0.58 ? u / 1.16 : 0.5 + (u - 0.58) / 0.84; return 0.5 + 0.5 * Math.cos(2 * PI * q); };
/** + 1 / - 1 on alternating beats (side to side), n = beats per side */
const side = (b: number, n = 1) => { const c = Math.cos((PI * b) / n); return Math.sign(c) * Math.pow(Math.abs(c), 0.75); };
/** a two-foot hop between two beats: m */
const between = (b: number, h: number) => { const u = frac(b); return u < 0.14 || u > 0.92 ? 0 : h * Math.sin((PI * (u - 0.14)) / 0.78); };
type Mv = { x: number; hop: number; sq: number; lean: number; bend: number; turn: number; tilt: number; shrug: number; rU: number; lU: number; neck: number; spin: number };
export type Style = "guard" | "big" | "lady" | "biz" | "teen" | "giant" | "curl" | "nod" | "mini";
export const danceAt = (s: Style, b: number, k = 1): Mv => {
  const o: Mv = { x: 0, hop: 0, sq: 0, lean: 0, bend: 0, turn: 0, tilt: 0, shrug: 0, rU: 0, lU: 0, neck: 0, spin: 0 }, D = down(b);
  if (s === "guard") {                 // THE DENIED GROOVE: the belly swings from side to side under a head that stands still like a statue's; every other bar two hops
    const X = side(b), B = mod(b, 8), H = B >= 4 ? smooth((B - 4) / 0.3) * (1 - smooth((B - 7.7) / 0.3)) : 0; o.lean = 0.13 * X; o.bend = -0.17 * X; o.x = 0.045 * X; o.sq = 0.045 - 0.115 * D; o.neck = 0.055 * D; o.shrug = 0.03 * D; o.rU = 0.05 * Math.max(0, X); o.lU = 0.05 * Math.max(0, -X); o.turn = 0; o.tilt = -0.02 * X;
    o.hop = H * between(b, 0.1); o.lean *= 1 - 0.55 * H; o.bend *= 1 - 0.55 * H;
  } else if (s === "big") {            // HE GIVES IN: high two-foot hops, deep landings, the whole body thrown from side to side
    const X = side(b); o.hop = between(b, 0.2); o.sq = 0.07 - 0.2 * D; o.lean = 0.14 * X; o.bend = 0.12 * X; o.x = 0.04 * X; o.turn = 0.42 * X; o.tilt = 0.1 * X; o.shrug = 0.05 * D; o.rU = 0.07 * Math.max(0, X); o.lU = 0.07 * Math.max(0, -X);
  } else if (s === "lady") {           // the oldest one jumps highest: tiny double-time steps, then a gigantic hop
    const B = mod(b, 2), H = B >= 1; o.hop = H ? between(b, 0.3) : between(b * 2, 0.045); o.sq = H ? 0.08 - 0.16 * D : 0.02 - 0.06 * down(b * 2); o.lean = H ? 0.05 * Math.sin(PI * frac(b)) * (mod(b, 4) > 2 ? 1 : -1) : 0.05 * side(b * 2); o.turn = 0.35 * side(b, 2); o.shrug = 0.035 * down(b * 2); o.rU = o.lU = H ? 0.05 * Math.sin(PI * frac(b)) : 0.02;
  } else if (s === "biz") {            // stiff as a board: he tips over from side to side in one piece, nothing else moves
    const q = side(b), e = Math.sign(q) * Math.pow(Math.abs(q), 0.45); o.lean = 0.21 * e; o.tilt = 0; o.sq = -0.02 * D;
  } else if (s === "teen") {           // half time, unwilling: a deep slouch on every second beat, only the shoulders pump
    const E = down(b / 2), X = side(b, 2); o.sq = 0.03 - 0.15 * E; o.shrug = 0.075 * down(b); o.lean = 0.09 * X; o.bend = 0.1 * X; o.tilt = 0.16 * X; o.rU = o.lU = 0.04 * down(b); o.turn = 0.18 * X;
  } else if (s === "giant") {          // a baby hippo of a man: huge slow squash and stretch, he blows up and sinks
    const X = side(b, 2); o.sq = 0.09 - 0.21 * D; o.lean = 0.07 * X; o.x = 0.08 * X; o.hop = between(b, 0.05); o.tilt = 0.1 * X; o.rU = o.lU = 0.06 * (1 - D);
  } else if (s === "curl") {           // snaps: a quarter turn on every beat with a hop, left, front, right, front
    const Q = Math.floor(b), t = [-0.5, 0, 0.5, 0], a = t[mod(Q - 1, 4)], z = t[mod(Q, 4)], u = smooth((frac(b) - 0.0) / 0.3); o.turn = a + (z - a) * u; o.hop = between(b, 0.13); o.sq = 0.05 - 0.13 * D; o.lean = 0.24 * o.turn; o.shrug = 0.03 * D; o.rU = 0.05 * Math.max(0, -o.turn * 2); o.lU = 0.05 * Math.max(0, o.turn * 2);
  } else if (s === "nod") { o.sq = 0.012 - 0.045 * D; o.tilt = 0.05 * side(b, 2); o.shrug = 0.015 * D; }
  else { o.sq = 0.02 - 0.06 * D; }
  for (const q of Object.keys(o) as (keyof Mv)[]) o[q] *= k; return o;
};
const put = (o: Pose, m: Mv) => { o.p[0] += m.x; o.hop += m.hop; o.sq += m.sq; o.lean += m.lean; o.bend += m.bend; o.turn += m.turn; o.tilt += m.tilt; o.shrug += m.shrug; o.aR = [o.aR[0] + 0.5 * m.rU, o.aR[1] + m.rU]; o.aL = [o.aL[0] + 0.5 * m.lU, o.aL[1] + m.lU]; o.neck += m.neck; o.spin += m.spin; };
/** the strict guard's face */
const strict = (o: Pose, k = 1) => { o.brow = -9 * k; o.mouth = "frown"; o.mk = 0.55; o.lidL = o.lidR = 0.2 * k; o.wide = 0.9; o.blush = 0.5; };
const panic = (o: Pose, k = 1) => { o.brow = 12 * k; o.worry = 9 * k; o.eyeK = 0.85 * k; o.pupil = 1 - 0.25 * k; o.mouth = k > 0.4 ? "o" : "flat"; o.mk = 0.9; };

const beanAct = (f0: number): Pose => {
  const p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p, { costume: "guard" }), f = clockOf(f0), id = idOf(f0), b = beatOf(f0); o.lean += rollOf("bean", f0) * -0.8;
  if (id === 1) {
    const S0 = BEAT.starts - TOTAL, Z = BEAT.freeze, H = BEAT.thaw, O = BEAT.bounceOut;
    if (f < S0) {                      // the festival is over: proud as a statue ... the ring comes ... no. please no.
      const s = smooth((f + 34) / 4), n = smooth((f + 26) / 3); o.mouth = f < -26 ? "half" : "flat"; o.mk = 0.9; o.lidL = o.lidR = 0.34 * (1 - n); o.brow = 6 + 7 * n; o.sq = 0.03 * T(f, [[C0, 0.3], [-42, 1], [-30, 1], [-25, 0.3]]); o.look = [T(f, [[C0, 0], [-34, 0], [-31, 0.9], [-26, 0.9], [-23, 0.3]]), T(f, [[-29, 0.03], [-24, 0.8]])]; o.turn = 0.3 * s * (1 - n); o.eyeK = 0.4 * n; o.worry = 5 * n; return o;
    }
    const k = f < 0 ? T(f, [[S0, 0], [S0 + 3, 0.5], [-8, 0.85], [0, 1]]) : 1, fz = f >= Z && f < H, B = f < Z ? b : fz ? Z / BEAT_P : b;   // (on "still" everything stops for four frames ... and then it gets worse)
    const zz = fz ? 0.55 * (1 - smooth((f - Z) / 2)) : f >= H ? 1.12 * smooth((f - H + 1) / 3) : k; put(o, danceAt("guard", B, zz)); if (fz) { o.sq = 0.045 * smooth((f - Z) / 2); o.neck = 0; }
    const w = f < 0 ? 1 - smooth((f + 6) / 7) : 0; strict(o); if (w > 0.02) { panic(o, w); o.lidL = o.lidR = 0; o.brow = 12 * w - 9 * (1 - w); o.mouth = w > 0.5 ? "o" : "frown"; }
    const dn = win(f, 8, 15, 2, 2); o.look = [0, 0.9 * dn]; o.pitch = 0.35 * dn; if (dn > 0.3) { o.brow = -2; o.bL = 7; }
    if (fz) { o.lidL = o.lidR = 0.42; o.brow = -14; o.mouth = "flat"; }
    if (f >= H && f < O) { const q = smooth((f - H) / 3); o.brow = -9 + 21 * q; o.eyeK = 0.6 * q; o.lidL = o.lidR = 0; o.worry = 6 * q; o.mouth = q > 0.5 ? "wobble" : "frown"; o.look = [0, 0.7 * q]; }
    if (f >= O - 3) { const u = clamp01((f - O) / 6.4); panic(o, 1); if (f < O) { o.sq -= 0.12 * smooth((f - O + 3) / 3); o.hop *= 0.3; } else { o.hop += 0.42 * Math.sin(PI * 0.62 * u) ; o.p[0] += 1.35 * (0.25 * u + 0.75 * u * u); o.sq = 0.1; o.lean = 0.24 * u; o.look = [-0.8, 0]; o.bend = 0; } }
    return o;
  }
  if (id === 3 || id === 7) { put(o, danceAt("guard", b, 1.15)); strict(o); return o; }
  if (id === 4) { const F = BEAT.lightsOff, z = f < F; put(o, danceAt("guard", z ? b : F / BEAT_P, z ? 1 : 1 - smooth((f - F) / 5))); strict(o); return o; }
  if (id === 5) {                      // see? all still. ... all ... still ...
    const R = BEAT.ringHits, z = smooth((f - R + 5) / 3), g = smooth((f - R - 9) / 5); if (f > R + 8) put(o, danceAt("guard", b, 1.05 * g)); o.mouth = f < R - 4 ? "half" : "flat"; o.mk = 1; o.lidL = o.lidR = 0.4 * (1 - z); o.brow = T(f, [[131, 4], [138, 9], [R - 6, 6]]); o.tilt += T(f, [[131, 0], [139, -0.07], [R - 5, -0.05], [R - 1, 0]]); o.sq += 0.025 * smooth((f - 133) / 4) * (1 - z); o.look = [T(f, [[131, 0], [R - 6, 0], [R - 3, 0.7], [R + 2, 0.2]]), T(f, [[R - 6, 0], [R - 1, 0.9], [R + 9, 0.9], [R + 13, 0]])];
    if (z > 0) { o.brow = 6 + 8 * z; o.eyeK = 0.8 * z; o.pupil = 1 - 0.2 * z; o.worry = 7 * z; o.mouth = "o"; o.mk = 0.9; if (f > R + 12) o.mouth = "wobble"; } return o;
  }
  if (id === 11) { const R = BEAT.silentRing; listen(o, f, 0); const z = smooth((f - 338) / 3); o.eyeK = 0.7 * z; o.brow = 4 + 9 * z; if (z > 0.4) o.mouth = "o"; void R; return o; }
  if (id === 12) {
    const F = BEAT.off1, on = f < F; put(o, danceAt("guard", on ? b : 25, on ? 1.05 : 1)); strict(o); if (!on) { o.hop = 0; o.sq = -0.09 + ring(f, F, 0.05, 4, 0.9); o.lean = -0.1; o.bend = 0.12; o.brow = T(f, [[F, -9], [F + 5, 9]]); o.lidL = o.lidR = 0.2 * (1 - smooth((f - F) / 3)); o.eyeK = 0.5 * smooth((f - F) / 4); o.mouth = "flat"; o.look = [T(f, [[F, 0], [F + 5, 0], [F + 8, 0.9], [F + 13, 0.9]]), 0]; } return o;
  }
  if (id === 17) { put(o, danceAt("guard", b, 0.8)); o.mouth = "wobble"; o.mk = 1; o.brow = 11; o.worry = 9; o.eyeK = 0.55; o.look = [T(f, [[545, 0], [551, 0.8], [555, 0.8], [558, 0]]), T(f, [[545, 0.85], [549, 0.03]])]; o.shrug += 0.04; return o; }
  if (id === 18) { put(o, danceAt("guard", b, 0.75)); strict(o, 0.8); o.look = [T(f, [[564, 0], [570, -0.9], [576, -0.9], [579, 0.9], [586, 0.9], [589, 0]]), 0]; return o; }
  if (id === 21) {                     // he fights it: strict ... the shoulders ... he looks down at himself ... all right then
    const G = BEAT.givein, k = T(f, [[665, 0.6], [684, 1.05], [G, 1.4], [712, 1.5]]), z = smooth((f - G) / 4), l = win(f, 681, 696, 3, 3); put(o, danceAt("guard", b, k)); strict(o); o.look = [T(f, [[665, 0], [672, 0], [676, -0.8], [680, 0]]), 0.9 * l]; o.pitch = 0.35 * l; o.sq += 0.008 * Math.sin(f * 2.1) * (1 - z) * win(f, 667, G, 4, 4); o.worry = 5 * l; o.brow = T(f, [[665, -10], [682, -12], [688, -3], [G - 2, -8], [G + 4, 10]]);
    if (f > G) { o.mouth = "grin"; o.mk = 0.4 + 0.6 * z; o.lidL = o.lidR = 0.2 * (1 - z); o.eyeK = 0.35 * z; o.blush = 0.5 + 0.7 * z; } return o;
  }
  if (id === 22) { put(o, danceAt("big", b, 1)); const S1 = BEAT.spin; o.spin = 2 * PI * smooth((f - S1) / 13); if (o.spin > 0.02 && o.spin < 6.27) { o.turn = 0; o.tilt = 0; o.lean *= 0.4; o.bend = 0; } o.mouth = "grin"; o.mk = 1; o.brow = 10; o.blush = 1.2; o.happy = f > 743 || (f > 716 && f < 727) ? 1 : 0; o.eyeK = 0.2; return o; }
  if (id === 23) {                     // happened to you? ... he still bounces
    put(o, danceAt("guard", b, 0.75)); o.turn = 0; o.mouth = "grin"; o.mk = 0.95; o.blush = 1.1; o.brow = T(f, [[753, 6], [760, 12], [772, 6], [786, 6], [792, 12], [805, 8]]); o.tilt += T(f, [[753, 0], [761, -0.07], [776, 0.05], [790, -0.05], [805, 0]]); o.look = [0, 0.02]; if (f > 776 && f < 786) o.happy = 1; return o;
  }
  return o;
};
/** three heads listen: nothing. nothing at all. */
const listen = (o: Pose, f: number, s: number) => { const t = f - 312 - 2 * s; o.mouth = "flat"; o.mk = 0.6; o.brow = 4; o.look = [T(t, [[0, 0], [3, 0], [6, 0.9 * (s || 1)], [12, 0.9 * (s || 1)], [15, -0.9 * (s || 1)], [21, -0.9 * (s || 1)], [24, 0]]), T(t, [[6, 0], [9, -0.4], [21, -0.4], [24, 0]])]; o.tilt = 0.09 * (s || 0.4) * smooth(t / 5); o.turn = T(t, [[3, 0], [8, 0.22 * (s || 1)], [12, 0.22 * (s || 1)], [18, -0.22 * (s || 1)], [21, -0.22 * (s || 1)], [26, 0]]); o.lean += 0.02 * -s; };
const resAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), s = w === "res1" ? -1 : 1, id = idOf(f), b = beatOf(f); o.mouth = "flat"; o.mk = 0.7; o.brow = 3;
  if (id === 9) { o.look = [T(f, [[242, 0], [250, 0], [253, -0.9 * s], [260, -0.9 * s], [263, 0]]), 0]; o.turn = T(f, [[248, 0], [253, -0.4 * s], [260, -0.4 * s], [264, 0]]); o.brow = T(f, [[242, 3], [253, 9], [260, 5]]); o.pitch = 0.5 * win(f, 254, 259, 2, 2) + 0.5 * win(f, 262, 268, 2, 3); o.sq = -0.02 * win(f, 262, 268, 2, 3); o.mouth = f < 262 ? "flat" : "half"; put(o, danceAt("nod", b, 0.5)); return o; }
  if (id === 11) { listen(o, f, s); return o; }
  if (id === 18) { o.look = [-0.95 * s, T(f, [[564, -0.1], [570, 0.7], [577, 0.7], [581, 0]])]; o.turn = -0.42 * s; o.tilt = 0.08 * s + 0.03 * Math.sin((f - 564) * 0.25 + s); o.mouth = "purse"; o.mk = 0.9; o.brow = T(f, [[564, 2], [572 + s, 10], [590, 8]]); o.bL = 5; o.lean += 0.03 * -s; return o; }
  put(o, danceAt("nod", b, 1.5)); o.mouth = "smile"; o.look = [0, 0.02]; o.brow = 5; o.blush = 1; return o;
};
/** MINI at the platform: he runs from side to side to keep it level. From here it looks exactly like a dance. */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p, { costume: "mini" }), b = beatOf(f), k = rollK(f), r = rollAt(f), t = PI * b - 0.95, x = -0.3 * k * Math.cos(t), v = 0.3 * k * Math.sin(t);
  o.p[0] += x * Math.cos(r); o.p[1] += x * Math.sin(r) + 0.02; o.hop = k * 0.05 * Math.abs(Math.sin(2 * PI * b)); o.lean = 0.75 * r * -1 + 0.55 * v; o.bend = -0.4 * v; o.sq = 0.02 - 0.07 * k * down(b * 2); o.tilt = 0.5 * r; o.turn = 1.5 * v; o.aR = [0.03 * k, 0.05 * k * Math.max(0, -r * 5)]; o.aL = [0.03 * k, 0.05 * k * Math.max(0, r * 5)];
  const W0 = BEAT.bassWave; if (f < W0) { o.mouth = "smile"; o.lidL = o.lidR = 0.25; o.brow = 3; o.look = [0, 0.02]; } else { const z = smooth((f - W0) / 3); o.brow = 12 * z; o.worry = 6 * z; o.eyeK = 0.6 * z; o.mouth = f < 606 ? "o" : f < 640 ? "wobble" : "grin"; o.mk = 0.9; o.look = [f < 604 ? 0 : 0.8 * Math.sign(v) * smooth(Math.abs(v) * 8), f < 604 ? 0.8 : 0.35]; }
  return o;
};
const STYLE: Partial<Record<Folk, Style>> = { lady: "lady", biz: "biz", teen: "teen", giant: "giant", curl: "curl" };
const crowdAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = idOf(f), st = STYLE[w]!, c = clockOf(f); let b = beatOf(f), k = 1; o.lean -= 0.7 * rollOf(w, f); o.brow = 4; o.mouth = "smile"; o.blush = 0.9;
  if (w === "biz") { o.mouth = "flat"; o.brow = 1; } if (w === "teen") { o.mouth = "frown"; o.lidL = o.lidR = 0.42; o.brow = -4; } if (w === "giant") { o.mouth = "smile"; o.mk = 0.9; o.cheek = 0.35; o.blush = 1.2; }
  if (w === "lady") { o.mouth = "grin"; }
  const wonder = (z: number) => { o.look = [0, 0.03]; o.brow = 5 + 8 * z; o.worry = 7 * z; o.eyeK = 0.45 * z; o.mouth = z > 0.5 ? (w === "teen" || w === "biz" ? "wobble" : "o") : o.mouth; if (w === "teen") { o.lidL = o.lidR = 0.42 * (1 - z); } o.shrug += 0.045 * z; };
  const frozen = (F: number, b0: number) => { b = b0; const z = smooth((f - F) / 4); o.eyeK = 0.5 * z; o.brow = 4 + 6 * z; o.mouth = w === "teen" || w === "biz" ? "flat" : "o"; o.mk = 0.7; o.lidL = o.lidR = o.lidL * (1 - z); o.look = [T(f, [[F, 0], [F + 5, 0], [F + 8, 0.85], [F + 13, 0.85], [F + 16, -0.85]]), 0]; };
  if (id === 1) k = riseK(w, c);   /* nobody hops before the raft under him has come up */ if (id === 2) { const d = Math.hypot(p[0] - HIP.x, p[2] - HIP.z), t0 = BEAT.press1 + (d / 7) * BEAT_P; k = smooth((f - t0) / 6); const z = win(f, t0 - 1, t0 + 9, 2, 4); o.look = [0, 0.8 * z]; o.eyeK = 0.5 * z; o.brow += 8 * z; }
  if (id === 4 && f >= BEAT.lightsOff) { frozen(BEAT.lightsOff, { lady: 7.48, giant: 7.5, teen: 8.0, biz: 7.0, curl: 7.1 }[w as "lady"]); } if (id === 5 || id === 6) { b = 7.0; o.brow = 8; o.mouth = "o"; }
  if (id === 13 && f >= BEAT.off2) frozen(BEAT.off2, 28.45); if (id === 14) k = smooth((f - BEAT.press2 - 12) / 8); if (id === 15) { if (w === "biz") k = 0.55; else k = f < BEAT.twelve - 8 ? 0.55 : 1.15; o.look = w === "biz" && f > BEAT.twelve + 4 ? [0.9, -0.2] : [0, 0.03]; if (w === "curl" && f > BEAT.twelve) { o.mouth = "grin"; o.brow = 10; if (f > 506) o.happy = 1; } if (w === "biz" && f > BEAT.twelve + 4) o.brow = 9; }
  if (id === 16) { k = 0.7; wonder(smooth((f - 526) / 3)); }
  const m = danceAt(st, b, k); if (id === 4 && f >= BEAT.lightsOff) { m.hop = 0; m.sq = w === "giant" ? -0.12 : w === "teen" ? -0.11 : 0.04; if (w === "lady") { m.lean = 0.2; m.turn = 0.4; } } if (id === 15) m.lean *= w === "curl" ? 0.3 : 0.75; put(o, m); if (id === 16) o.turn *= 0.3;
  o.sq += w === "giant" && id === 16 ? 0 : 0; return o;
};
/** ordinary blinks (hook = hook clock) */
const BL: Partial<Record<Who, number[]>> = { bean: [-41, 5, 20, 143, 320, 354, 376, 569, 678, 765, 797], mini: [594, 612, 634, 655], res1: [247, 267, 326, 573, 769, 795], res2: [250, 268, 330, 584, 762, 790], lady: [226, 237, 536], teen: [390, 402, 416, 538], biz: [476, 505, 520, 541], curl: [470, 483, 533], giant: [116, 125, 540] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000; if (who === "hippo") return OFF; const o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : RES.includes(who) ? resAct(who, f) : crowdAct(who, f); if (!o.on) return o;
  const g = clockOf(f), hk = hookSide(f);
  for (const h of HOPS) if (h.w === who && !hk) { const [a, b] = cutAt(h.f + h.n), q = g >= a && g < b ? hopA(g, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(g, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += 0.005 * cycSin(f, 1 / 3, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.215, 0.058], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [756, 805], TELL_WIN: [number, number] = [787, 805];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell, BEAT.labelsOff, 4), bob: f > 791 && f < 806 ? Math.abs(Math.sin(PI * (beatOf(f) - 53))) : 0 }; };
/** the flat label over the picture: +12% */
export const moreLabel = (f: number): number => (f < 463 || f >= 526 ? 0 : labelFrom(f, BEAT.twelve - 4, BEAT.twelve + 3, 521, 4));

// ---------------- palette ----------------
export const BA_PAL = {
  ink: "#241736", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, o: { cy?: number; hy?: number; fov?: number; yaw?: number; ease?: CK["ease"] } = {}): CK => {
  const fov = o.fov ?? 40, h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = ((o.yaw ?? 0) * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, ease: o.ease };
};
const PT = (f: number, pos: V3, look: V3, fov = 40, ease?: CK["ease"]): CK => ({ f, pos, look, fov, ease });
const RX = (id: string, x = 0): V3 => { const r = raftOf(id); return [r.x + x, 0, r.z]; }, RB = (id: string, x = 0): V3 => at(RX(id, x), 0, 0, FWD), HP: V3 = [HIP.x, 0, HIP.z];
/** THE HOOK camera (the hook clock): stands still through the last laugh and the seam */
const HK = (f: number, w: number, fy: number, ease?: CK["ease"]) => FR(f, [0, 0, FWD], w, fy, { cy: 1.52, ease });
const HOOK_K: CK[] = [HK(C0, 1.158, 0.565), HK(-20, 1.158, 0.565, "lin"), HK(0, 1.158, 0.565, "lin"), HK(HOOK_END, 1.12, 0.565, "push")];
const D3 = (x: number, y: number, z: number): V3 => at(DEEP, x, y, z);
export const CAMS: Record<number, CK[]> = {
  2: [FR(48, HP, 3.3, 0.6, { hy: 0, cy: 0.95 }), FR(79, HP, 3.0, 0.6, { hy: 0, cy: 1.0, ease: "push" })],
  3: [PT(79, [0.2, 4.6, 11.5], [0, -0.6, -8]), PT(104, [0, 5.4, 12.5], [0, -0.4, -8], 40, "push")],
  4: [PT(104, [-3.95, 2.0, -3.4], [-4.0, 0.8, -15]), PT(131, [-3.95, 1.95, -4.0], [-4.0, 0.82, -15], 40, "push")],
  5: [FR(131, RB("bean"), 1.62, 0.295, { cy: 1.5 }), FR(168, RB("bean"), 1.57, 0.295, { cy: 1.5, ease: "push" })],
  6: [FR(168, HP, 3.3, 0.6, { hy: 0, cy: 1.5, yaw: -36 }), FR(203, HP, 2.85, 0.6, { hy: 0.02, cy: 0.42, yaw: -36, ease: "in" })],
  7: [PT(203, [0, 6.2, 9.5], [0, -1.4, -8]), PT(218, [0, 5.2, 8.5], [0, -1.2, -8], 40, "push")],
  8: [FR(218, RB("lady"), 1.72, 0.32, { cy: 1.25 }), FR(242, RB("lady"), 1.64, 0.315, { cy: 1.25, ease: "push" })],
  9: [FR(242, RX("lab"), 1.6, 0.42, { cy: 1.45 }), FR(270, RX("lab"), 1.52, 0.42, { cy: 1.35, ease: "push" })],
  10: [PT(270, D3(0, -1.5, 8), D3(-0.6, -7, -8), 50), PT(BEAT.bottom, D3(0, -44, 64), D3(0, -92, -9), 50, "in"), PT(312, D3(0, -47, 58), D3(0, -92, -9), 50, "push")],
  11: [FR(312, RX("lab"), 1.72, 0.42, { cy: 1.6 }), FR(345, RX("lab"), 1.62, 0.42, { cy: 1.6, ease: "push" })],
  12: [FR(345, RB("test", -0.32), 1.62, 0.312, { cy: 1.0 }), FR(384, RB("test", -0.32), 1.6, 0.312, { cy: 1.0, ease: "push" })],
  13: [FR(384, RB("test", 0.62), 1.62, 0.3, { cy: 1.0 }), FR(424, RB("test", 0.62), 1.6, 0.3, { cy: 1.0, ease: "push" })],
  14: [FR(424, HP, 2.5, 0.6, { hy: 0, cy: 0.7 }), FR(463, HP, 2.25, 0.6, { hy: 0, cy: 0.75, ease: "push" })],
  15: [FR(463, [22, 0, 0], 1.72, 0.45, { cy: 1.3 }), FR(526, [22, 0, 0], 1.66, 0.45, { cy: 1.3, ease: "push" })],
  16: [FR(526, [-24, 0, 0.2], 1.98, 0.56, { cy: 1.6 }), FR(545, [-24, 0, 0.2], 1.92, 0.56, { cy: 1.6, ease: "push" })],
  17: [FR(545, RX("post"), 1.158, 0.4, { cy: 1.6 }), FR(564, RX("post"), 1.13, 0.4, { cy: 1.6, ease: "push" })],
  18: [FR(564, RX("lab"), 1.7, 0.42, { cy: 1.45 }), FR(590, RX("lab"), 1.62, 0.42, { cy: 1.35, ease: "push" })],
  19: [FR(590, ROOM, 1.86, 0.378, { cy: 1.0 }), FR(619, ROOM, 1.82, 0.378, { cy: 1.0, ease: "push" })],
  20: [FR(619, ROOM, 1.82, 0.378, { cy: 1.0 }), FR(665, ROOM, 1.8, 0.378, { cy: 1.0, ease: "push" })],
  21: [FR(665, RX("post"), 1.158, 0.42, { cy: 1.7 }), FR(712, RX("post"), 1.12, 0.42, { cy: 1.7, ease: "push" })],
  22: [FR(712, RB("bean"), 1.68, 0.325, { cy: 1.3 }), FR(753, RB("bean"), 1.66, 0.325, { cy: 2.7, ease: "push" })],
  23: [FR(753, RX("lab"), 1.74, 0.505, { cy: 1.45 }), FR(805, RX("lab"), 1.66, 0.505, { cy: 1.35, ease: "push" })],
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
/** the camera without bumps (it rides the great wave with him) */
export const camPlain = (id: number, f: number): Cam => { if (hookSide(f)) return camKey(HOOK_K, clockOf(f)); const c = camKey(CAMS[id], f); if (id !== 22) return c; const y = LIFT * smooth((f - BEAT.lift - 0.5) / (BEAT.liftTop - BEAT.lift)) + 0.15 * win(f, 719, 731, 4, 4); return { ...c, pos: at(c.pos, 0, y, 0), look: at(c.look, 0, y, 0) }; };
export const camAt = (id: number, f0: number): Cam => {
  let c = camPlain(id, f0); const hk = hookSide(f0), f = clockOf(f0), dist = Math.min(8, len(sub(c.look, c.pos))); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(hk ? 1 : id) && d >= 0 && d < 10) s -= 0.0075 * e.kick * Math.exp(-d / 3.2) * Math.cos(d * 0.8); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  if (hookSide(f)) return { cInf: 0.0003, focus: [0, HEAD_Y, 0] }; const g = shotAt(f).place === "room" ? 0.6 : 0.6;
  if ([2, 6, 14].includes(id)) return { cInf: 0.0003, focus: HP, grade: g }; if ([3, 4, 7, 10].includes(id)) return { cInf: 0, focus: [0, 0, -8], grade: g }; if (id === 8) return { cInf: 0.0004, focus: RX("lady"), grade: g };
  const p = id === 19 || id === 20 ? ROOM : id === 15 ? ([22, 0, 0] as V3) : id === 16 ? RX("group") : RX(id === 12 || id === 13 ? "test" : id === 9 || id === 11 || id === 18 || id === 23 ? "lab" : id === 17 || id === 21 ? "post" : "bean"); return { cInf: 0.0004, focus: at(p, 0, HEAD_Y, 0), grade: g };
};
