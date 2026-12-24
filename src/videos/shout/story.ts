// "Shout" (WHY YOU SHOUT WITH HEADPHONES ON). The Lombard effect (1911): people raise their voice in noise without deciding to; birds and killer whales do it too. Bean Stories short, timed to words.ts.
// TOTAL 834 frames (27.8 s); the mix is exactly MIX_SAMPLES = 1334400 samples at 48 kHz.
//
// THE PICTURE IDEA: THE QUIETEST PLACE ON EARTH AGAINST ONE VOICE. A misty tea-terrace garden; BEAN with enormous square headphones; his voice = square rings of flat plates (so_waves.ts) that sweep hats, screens, mist and the MOUNTAIN aside.
//   RUNNING JOKE: the warden, a small boxy snail, one eyebrow, a sign that turns from QUIET to a bigger QUIET.   LAST LAUGH: the headphones hop off into the pond ... a colossal orca rises with them on, one blast, they hop back onto BEAN = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, mountAt, mistAt, gustAt, screenAt, hatAt, snailAt, signAt, slideAt, birdAt, winAt, orcaAt, boatAt, WAVES, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/shout/cues.mjs [out.json]`.
// PLACES (metres): GARDEN (0): BEAN stands behind the front hedge at the origin, the pond behind him, round it the terraces like a theatre. BRAIN (200), EARS (230) = the window wall of the same room, CITY (400), SEA (600).
// SAFETY + gates: projects/shout-short/SHOUT_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 834;
export const MIX_SAMPLES = 1334400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080]; it stands in the calm morning sky over his headphones */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["WHY YOU", false]], 132], [[["SHOUT", true]], 178]];
export const HOOK_OUT = 62, HOOK_TOP = 0.118, HOOK_X = 0.5;
export const HOOK_PULSE = [13];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 834 frames = 64 beats = 16 bars of 4/4 at 138.1 BPM; beat k starts at frame k * 13.03125 = sample k * 20850 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  shout0: 0, houseUp: 5, brow1: 9, bop1: 13, bop2: 26, flip1: 29, wide: 39, breath: 55, land: WF.shouting, blow: 71, mount: 73, sunOut: 80,
  close: 87, lastScreen: 99, hatIn: 92, hatLands: 117, brow2: 119, flip2: 122, weird: 131, cloudIn: 133, cover: 146, lamps: 149, flip3: 153,
  push: 162, notch1: WF.hard, notch2: WF.turn, climb: WF.off, ears: 213, slam: WF.noise, slam2: 253, up1: WF.brain, up2: WF.turns, up3: WF.your3, up4: WF.voice, dip: 305, shoot: 308, top: WF.up,
  self: 330, self1: 339, self2: WF.itself, self3: 357, title: 369, titleUp: 376, titleSet: 389, shout2: 408, city: 427, note1: 433, cityUp: 452, annoyed: 463, puff: 487, sing: WF.louder, facade: 514,
  sea: 553, orcaSee: 566, boat: 587, boatIn: 610, glare: 613, call: 622, shove: 627, boatGone: 646, sorry: 649, face: 668, screen: 686, screenUp: 687, grow: 697, whale: WF.whale, proud: 717,
  calm: 735, phonesWig: 737, phonesHop: 741, phonesPlop: 757, tidy: 748, whisper: 765, bubble: WF.happened, tell: WF.tell, bandUp: 784, labelsOff: 794,
  orca: 796, rise: 804, blast: 811, phonesOff: 819, sink: 822, phonesOn: 831, endF: TOTAL,
} as const;

export type Look = "dawn" | "sun" | "storm" | "room" | "alarm" | "city" | "sea" | "late";
export type Place = "garden" | "brain" | "ears" | "city" | "sea";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 39, "dawn", "garden"),          // THE HOOK: bopping next to the QUIET sign, every word a square ring of plates
  S(2, 39, 87, "dawn", "garden"),         // the silent garden breathes in ... SHOUTING: hats, screens, mist, the mountain itself
  S(3, 87, 131, "sun", "garden"),         // he does not even NOTICE; the last screen, the last hat lands on the snail
  S(4, 131, 162, "sun", "garden"),        // THE WEIRD PART: one gigantic dark cloud over the sun; the snail turns the sign once more
  S(5, 162, 213, "room", "brain"),        // the slider goes up anyway and takes him along
  S(6, 213, 262, "room", "ears"),         // the two square windows: NOISE
  S(7, 262, 293, "room", "brain"),        // he stamps on it from above; it climbs, step by step
  S(8, 293, 330, "alarm", "brain"),       // UP
  S(9, 330, 369, "room", "brain"),        // it was not him
  S(10, 369, 427, "sun", "garden"),       // LOMBARD: the title board rises over the terraces; he blows it askew
  S(11, 427, 481, "city", "city"),        // a small square bird sings neatly; the city rises
  S(12, 481, 514, "city", "city"),        // LOUDER
  S(13, 514, 553, "city", "city"),        // window after window flies open; in the last one: BEAN
  S(14, 553, 587, "sea", "sea"),          // the orca
  S(15, 587, 649, "sea", "sea"),          // it pushes the whole boat out of the picture
  S(16, 649, 686, "late", "garden"),      // sorry ...
  S(17, 686, 735, "late", "garden"),      // ... basically a WHALE: the shadow
  S(18, 735, 796, "dawn", "garden"),      // HAPPENED TO YOU? TELL ME: silence; everything goes back to its place
  S(19, 796, TOTAL, "dawn", "garden"),    // the orca with the headphones; one blast
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[2, "dawn", "sun", BEAT.mount + 1, BEAT.sunOut + 2], [4, "sun", "storm", 137, 148], [8, "alarm", "room", 325, 333], [18, "late", "dawn", 735, 736]];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) and the caption's middle */
const CY: Record<number, number> = { 1: 0.805, 2: 0.795, 3: 0.79, 4: 0.79, 5: 0.81, 6: 0.79, 7: 0.79, 8: 0.81, 9: 0.79, 10: 0.79, 11: 0.79, 12: 0.79, 13: 0.79, 14: 0.79, 15: 0.79, 16: 0.79, 17: 0.79, 18: 0.81, 19: 0.79 };
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id]]);
export const CAP_X: [number, number, number][] = [[293, 330, 0.285]];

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
const arc = (u: number) => Math.max(0, Math.sin(clamp01(u) * Math.PI));

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const GARDEN: V3 = [0, 0, 0], BRAIN: V3 = [200, 0, 0], EARS: V3 = [230, 0, 0], CITY: V3 = [400, 0, 0], SEA: V3 = [600, 0, 0];
/** the front hedge (z0 .. z1, its flat top); the pond's middle + radius; the terraces [radius, floor y, hedge top y] */
export const HEDGE = { z0: 0.36, z1: 0.86, y: 0.74 }, POND = { z: -1.15, r: 2.75, cz: -2.2, rx: 2.7, rz: 1.72 }, TER: [number, number, number][] = [[2.85, 0.42, 0.88], [4.5, 1.08, 1.5], [6.3, 1.75, 2.14]];
/** a point behind the hedge of terrace i at angle a (deg from straight back, + = right) */
export const onTer = (i: number, a: number, d = 0.72): V3 => { const r = TER[i][0] + d, q = (a * Math.PI) / 180; return [Math.sin(q) * r, TER[i][1], POND.z - Math.cos(q) * r]; };
/** THE WARDEN's stone at the edge of the pond: its middle, its top, its half width */
export const WARD = { x: 0.84, z: -1.7, y: 0.6, w: 0.4 };

// ================================================================ THE GARDEN ================================================================
/** the bop: a dip on every beat 0..1 */
export const bopAt = (f: number): number => { const u = (loopF(f) / BEAT_P) % 1; return 0.5 + 0.5 * Math.cos(2 * Math.PI * u); };
/** THE STORM clock: how hard the wind blows on the visitors 0..1.2 (their lean); the hair keeps its shape for a while */
export const gustAt = (f: number): number => {
  const id = shotAt(f).id; if (id === 1) return 0.75 * Math.exp(-f / 3) + 0.42 * (win(f, 14, 24, 2, 8) + win(f, 27, 38, 2, 8)); if (id === 2) return f < BEAT.blow ? 0 : 1.1 * whip(f, BEAT.blow, 5, 0, 0.12);
  if (id === 3) return 0.32 + 0.3 * Math.pow(1 - bopAt(f - 3), 2); if (id === 10) return f < BEAT.shout2 ? 0 : 0.95 * Math.exp(-Math.max(0, f - BEAT.shout2 - 5) / 9) * smooth((f - BEAT.shout2) / 2); if (id === 19) return f < BEAT.blast ? 0 : 1.15 * whip(f, BEAT.blast, 4, 0, 0.1) * (1 - 0.3 * smooth((f - 824) / 9)); return 0;
};
export const hairAt = (f: number): number => { const id = shotAt(f).id, g = gustAt(f); if (id === 3) return 0.75; if (id === 10) return Math.max(g, 0.12); if (id === 16 || id === 17) return 0.8; if (id === 18) return 0.8 * (1 - smooth((f - BEAT.tidy) / 14)); return Math.min(1, g); };
/** the mountain (m to the right of its place) + its hop */
export const mountAt = (f: number): { x: number; y: number } => { const id = shotAt(f).id, F0 = 27; if (id === 1) return { x: 4 * Math.pow(1 - clamp01(f / 14), 2), y: 1.7 * arc(f / 9 + 0.35) * (f < 6 ? 1 : 0) + 1.7 * arc((f - 14) / 8) + 1.7 * arc((f - 27) / 8) }; if (id === 2) return { x: F0 * whip(f, BEAT.mount, 12, 0.03, 0.04), y: 0.7 * Math.abs(Math.sin((f - BEAT.mount) * 0.8)) * win(f, BEAT.mount, 86, 1, 4) }; if (id <= 17) return { x: F0, y: 0 }; if (id === 18) return { x: F0 * (1 - smooth((f - 740) / 44)), y: 0 }; return { x: f < BEAT.blast ? 0 : 4 * whip(f, BEAT.blast + 1, 7, 0, 0.05), y: f < BEAT.blast ? 0 : 0.6 * arc((f - BEAT.blast) / 7) + 1.7 * arc((f - TOTAL) / 9 + 0.35) }; };
/** the white mist between the terraces 0..1 */
export const mistAt = (f: number): number => { const id = shotAt(f).id; if (id === 1) return 0.5 + 0.5 * smooth(f / 14); if (id === 2) return 1 - smooth((f - BEAT.blow) / 7); if (id <= 17) return 0; if (id === 18) return smooth((f - 742) / 40); return f < BEAT.blast ? 1 : 1 - 0.5 * smooth((f - BEAT.blast) / 6); };
/** the clouds: how far they are blown out to both sides 0..1; the dark one: how far it still has to come 1..0 */
export const cloudAt = (f: number): number => { const id = shotAt(f).id; if (id === 1 || id === 19) return 0; if (id === 2) return clamp01((f - BEAT.blow) / 12) ** 1.5; if (id === 18) return 1 - smooth((f - 744) / 42); return 1; };
export const darkAt = (f: number): number => (shotAt(f).id !== 4 ? 1 : 1 - smooth((f - BEAT.cloudIn) / (BEAT.cover - BEAT.cloudIn)));
/** THE SCREENS fall over one after the other (rad backwards) */
export const SCREENS = 5, screenF = (i: number) => (i === 4 ? BEAT.lastScreen : 72 + i * 2.4);
export const screenAt = (f: number, i: number): number => {
  const id = shotAt(f).id, D = 1.5; if (id === 1) return 0.5 * gustAt(f); if (id === 19) return f < BEAT.blast ? 0 : 0.55 * whip(f, BEAT.blast + 1 + i * 0.6, 5, 0, 0.15) * (1 - smooth((f - 824) / 9)) + 0.37 * smooth((f - 826) / 7); if (id === 18) { const u = (f - 750 - i * 4) / 12; return D * (1 - smooth(u)) + 0.1 * ring(f, 762 + i * 4, 1, 4, 0.8); }
  if (id > 3) return D; const L = screenF(i); if (i === 4 && f < L) return id === 3 ? 0.1 * Math.sin((f - 87) * 0.6) + 0.05 : 0.16 * smooth((f - 74) / 3) * Math.sin((f - 74) * 0.7); const g = f - L; if (g < 0) return 0; if (g < 6) return D * (g / 6) ** 2; return D - 0.16 * Math.abs(Math.sin((g - 6) * 0.7)) * Math.exp(-(g - 6) / 3.5);
};
/** the terraces hop one after the other when the wave runs under them (m) */
export const terAt = (f: number, i: number): number => { let y = 0; for (const [e, a] of [[BEAT.blow, 0.16], [BEAT.shout2, 0.07], [BEAT.blast, 0.14], [0, 0.03], [14, 0.025], [27, 0.025]] as [number, number][]) { const g = f - e - 2 * i; if (g > 0 && g < 9 && shotAt(f).id === shotAt(e).id) y += a * arc(g / 8); } return y; };
/** the sun: bearing (deg from - z towards + x), elevation, radius (deg), how far it shines 0..1 */
export const sunAt = (f: number): { az: number; el: number; r: number; k: number } => { const p = shotAt(f); if (p.place === "city") return { az: 8, el: 4.4, r: 7, k: 1 }; if (p.id === 4) return { az: 4, el: 24, r: 5.4, k: Math.max(0.02, darkAt(f)) }; return { az: 2, el: 7.8, r: 4.8, k: p.place === "garden" ? 1 : 0 }; };
/** the wide square lanterns 0..1 (they come on under the dark cloud) */
export const lampsAt = (f: number, i = 0): number => (shotAt(f).id === 4 ? pop(f, BEAT.lamps + i * 1.6, 4) : 0);

/** the letters of the board light up when it stands 0..1 */
export const titleOn = (f: number) => (f < BEAT.titleSet - 4 ? 0 : pop(f, BEAT.titleSet - 4, 5));
/** THE LOMBARD BOARD: how far it has risen 0..1, how askew (rad) */
export const titleAt = (f: number) => ({ up: whip(f, BEAT.titleUp - 3, 14, 0.0, 0.05), tilt: f < BEAT.shout2 ? 0.02 * Math.sin((f - 376) * 0.5) * win(f, 376, 390, 2, 6) : -0.13 * whip(f, BEAT.shout2, 5, 0.0, 0.3), on: shotAt(f).id === 10 });

// ---------------- THE WARDEN ----------------
/** the letters on the sign: 0 small, 1 bigger, 2 biggest; k = the half turn from size a to size b 0..1 */
export const FLIPS: [number, number, number][] = [[BEAT.flip1, 0, 1], [BEAT.flip2, 1, 2], [BEAT.flip3, 2, 3]];
export const signAt = (f: number): { a: number; b: number; k: number } => {
  const id = shotAt(f).id; if (id === 18) return { a: 3, b: 0, k: whip(f, 770, 9, 0.02, 0.05) }; if (id === 19) return { a: 0, b: 0, k: 0 }; if (id > 4) return { a: 3, b: 3, k: 0 };
  let r = { a: 0, b: 0, k: 0 }; for (const [f0, a, b] of FLIPS) if (f >= f0) r = { a, b, k: whip(f, f0, 7, 0.03, 0.06) }; return r;
};
/** brow 0..1.3, lid 0..1, look, hop, flat 0..1 (the house pressed flat), lean (rad), hat 0/1 */
export const snailAt = (f: number) => {
  const id = shotAt(f).id, o = { brow: 0, lid: 0.32, look: [-0.75, -0.2] as [number, number], hop: 0, flat: 0, lean: 0, hat: 0, sq: 0 }; o.sq = 0.01 * Math.sin(f * 0.25);
  if (id === 1) { o.flat = 0.9 * (1 - whip(f, 2, 6, 0, 0.12)); o.lean = 0.1 * Math.exp(-f / 4) + 0.05 * (win(f, 14, 22, 1, 6) + win(f, 27, 35, 1, 6)); o.brow = smooth((f - BEAT.brow1) / 3); o.flat += 0.16 * (ring(f, 14, 1, 3, 0.9) + ring(f, 27, 1, 3, 0.9)); return o; }
  if (id === 2) { o.lid = f < BEAT.blow ? 0.45 : 0.15; o.brow = f < BEAT.blow ? 0.1 : 1; o.flat = f < BEAT.blow ? 0 : 0.55 * whip(f, BEAT.blow, 4, 0, 0.1); o.lean = f < BEAT.blow ? 0 : 0.12 * whip(f, BEAT.blow, 5, 0, 0.1); return o; }
  if (id === 3) { o.hat = f >= BEAT.hatLands ? 1 : 0; o.look = f < BEAT.hatLands - 2 ? [0.6, k1(f, [[100, -0.1], [110, -0.9]])] : [0.85, -0.05]; o.sq += ring(f, BEAT.hatLands, -0.14, 4, 0.8); o.brow = 1.15 * smooth((f - BEAT.brow2) / 3); o.flat = 0.05; return o; }
  if (id === 4) { o.hat = 1; const up = win(f, 135, 149, 3, 3); o.look = [0.05 - 0.45 * up, 0.0 - 0.85 * up]; o.brow = 0.1 + 1.1 * smooth((f - 137) / 4) - 0.6 * win(f, 147, 151, 2, 2); o.lid = 0.36 - 0.2 * up; o.sq += ring(f, BEAT.flip3, 0.03, 4, 0.9); return o; }
  if (id === 10) { o.hat = 1; o.brow = 0.2 + smooth((f - BEAT.shout2 - 4) / 3); o.look = [-0.5, -0.7 * win(f, 376, 408, 4, 3)]; o.lean = 0.06 * gustAt(f); return o; }
  if (id === 16 || id === 17) { o.hat = 1; o.brow = 0.8; o.lid = 0.42; o.look = [0.85, -0.1]; return o; }
  if (id === 18) { o.hat = f < 752 ? 1 : 0; o.brow = 0.8 * (1 - smooth((f - 760) / 6)); o.lid = 0.42 + 0.58 * smooth((f - 762) / 5) - 0.9 * smooth((f - 785) / 3); o.look = [f < 780 ? -0.7 : -0.95, f < 780 ? 0 : -0.3]; o.hop = 0; return o; }
  if (id === 19) { o.lid = 0.1; o.look = [-0.6, -0.7]; o.brow = 0.6 + 0.6 * smooth((f - BEAT.blast) / 2); o.flat = f < BEAT.blast ? 0 : 0.92 * whip(f, BEAT.blast + 1, 3, 0, 0.06); o.lean = f < BEAT.blast ? 0 : 0.1 * whip(f, BEAT.blast, 4, 0, 0.1); const e = smooth((f - 824) / 8); o.lid = 0.1 + 0.22 * e; o.look = [-0.6 - 0.15 * e, -0.7 + 0.5 * e]; o.brow *= 1 - e; return o; }
  return o;
};

// ---------------- THE HATS ----------------
/** who wears a hat; free: it is off the head: world position, turn (rad), size */
export const HATS: Folk[] = ["v1", "v3", "v4"];
export type HatS = { w: Folk; on: boolean; free?: V3; rot: number; up: number };
export const hatAt = (w: Folk, f: number): HatS => {
  const id = shotAt(f).id, i = HATS.indexOf(w), sd = SIDE[w] ?? 1, o: HatS = { w, on: true, rot: 0, up: 0 }, hd = (): V3 => { const p = (id === 19 && VP19[w]) || VP[w]; return [p[0], p[1] + 1.47, p[2]]; };
  if (id === 1) { for (const e of [0, 15, 28]) { const u = (f - e) / 9; o.up += (e ? 0.2 : 0.13) * arc(e ? u : 0.5 + u * 0.8); o.rot += sd * 0.3 * arc(e ? u : 0.5 + u * 0.8); } return o; }
  if (id === 2) { const g = f - BEAT.blow - 1 - i * 0.7; if (g <= 0) return o; const h = hd(); if (w === "v1") return { w, on: true, free: [h[0] - 0.42 * g - 0.02 * g * g, h[1] + 0.07 * (1 - Math.exp(-3 * g)), h[2] + 0.02 * g], rot: -0.04 * g, up: 0 }; /* (low and out to the side: v4 stands right above her) */ return { w, on: true, free: [h[0] + sd * (0.035 * g + 0.0035 * g * g), h[1] + 0.27 * g - 0.0045 * g * g, h[2] + 0.02 * g], rot: sd * (0.3 * g - 0.004 * g * g), up: 0 }; }
  if (id === 3) { if (w !== "v1" || f < BEAT.hatIn || f >= BEAT.hatLands) return { ...o, on: false }; const u = (f - BEAT.hatIn) / (BEAT.hatLands - BEAT.hatIn), T: V3 = snailHat(); return { w, on: true, free: [T[0] - 0.62 * (1 - u) ** 1.3, T[1] + 0.02 + 0.16 * Math.sin(u * 3.1) * (1 - u) + 0.05 * Math.abs(Math.sin(u * 9)) * (1 - u), T[2] - 0.98 * (1 - u) ** 1.3 + 0.12], rot: 0.35 * Math.sin(u * 12.6) * (1 - u), up: 0 }; }
  if (id < 18) return { ...o, on: false };
  if (id === 18) { const h = hd(), a = 752 + i * 4, u = clamp01((f - a) / 18); if (w === "v1") { if (f < a) return { ...o, on: false }; const T = snailHat(), v = smooth(u); return u >= 1 ? { ...o, up: 0.05 * arc((f - a - 18) / 6) } : { w, on: true, free: [T[0] + (h[0] - T[0]) * (0.44 * smooth(u / 0.45) + 0.56 * smooth((u - 0.55) / 0.45)), T[1] + (h[1] - T[1]) * smooth((u - 0.32) / 0.3) + 0.045 * arc((u - 0.55) / 0.45), T[2] + 0.1 + (h[2] - T[2]) * v] /* (it climbs behind his head: it crosses nobody's face) */, rot: 0.3 * Math.sin(u * 9) * (1 - u), up: 0 }; } return f < a ? { ...o, on: false } : u >= 1 ? { ...o, up: 0.05 * arc((f - a - 18) / 6) } : { w, on: true, free: [h[0] + sd * (sd < 0 ? 1.1 : 2.4) * (1 - u) ** 1.3 + 0.1 * Math.sin(u * 11) * (1 - u), h[1] + 1.15 * (1 - u) ** 0.8, h[2]] /* (in from the side, below the watermark) */, rot: 0.3 * Math.sin(u * 11) * (1 - u), up: 0 }; }
  { const g = f - BEAT.blast - 1; if (g <= 0) return o; const e = f < 824 ? g : 12, back = smooth((f - 824) / 9), h = hd(), y = (0.2 * e - 0.008 * e * e) * (1 - back); return back >= 1 ? o : { w, on: true, free: w === "v1" ? [h[0] - (0.27 * e + 0.02 * e * e) * (1 - back), h[1] + 0.12 * (1 - Math.exp(-3 * e)) * (1 - back), h[2]] : [h[0] + sd * 0.08 * e * (1 - back), h[1] + 0.13 * back + 1.5 * y, h[2]], rot: sd * (0.2 * e * (1 - back) + 0.3 * back), up: 0 }; }
};
/** where a hat sits on the snail (world) */
export const snailHat = (): V3 => [WARD.x - 0.15, WARD.y + 0.43, WARD.z + 0.04];

// ================================================================ INSIDE THE HEAD ================================================================
/** the slider: half width, height, the front of its block; he stands sunk in it by SUNK (m under its top); where UP stands */
export const SL = { w: 0.4, h: 1.0, z: 0.12, sunk: 0.62, top: 3.9 }, UPS: V3 = [0.8, 5.62, -0.4], GAL = { x: -0.84, y: 3.5, z: 2.2 };
/** the foot of the block (m) */
export const slideAt = (f: number): number => {
  const id = shotAt(f).id; if (id === 5) { const st = (e: number, a: number) => a * whip(f, e - 1, 6, 0.0, 0.18); return 0.3 + st(BEAT.notch1, 0.13) + st(BEAT.notch2, 0.15) + 0.62 * smooth((f - BEAT.climb) / 15) + 0.008 * Math.sin(f * 1.9) * win(f, 165, 178, 3, 1); }
  if (id === 7) { let y = 1.25; for (const [k, e] of [BEAT.up1, BEAT.up2, BEAT.up3].entries()) y += (0.13 + 0.03 * k) * whip(f, e, 5, 0.25, 0.2); return y - 0.03 * arc((f - 263) / 5); }
  if (id === 8) { if (f < BEAT.shoot) return 1.73 + 0.17 * whip(f, BEAT.up4, 5, 0.0, 0.2) - 0.16 * smooth((f - BEAT.dip + 3) / 5) + 0.012 * Math.sin(f * 2.2) * smooth((f - 299) / 6); if (f < BEAT.top) return 1.74 + (SL.top - 1.74) * ((f - BEAT.shoot) / (BEAT.top - BEAT.shoot)) ** 1.2; return SL.top + ring(f, BEAT.top, 0.09, 4, 1.2); }
  if (id === 9) { let y = SL.top; for (const [e, a] of [[BEAT.self1, 0.12], [BEAT.self2, 0.24], [BEAT.self3, 0.12]] as [number, number][]) y += a * arc((f - e) / 7); return y; }
  return 0.3;
};
/** the lamps of the steps light up as the slider passes them */
export const STEPS = 10, stepY = (i: number) => 0.55 + i * 0.5;
export const litAt = (f: number, i: number): number => smooth((slideAt(f) + SL.h - stepY(i) + 0.05) / 0.16);
/** UP 0..1.3 (lit) */
export const upAt = (f: number): number => { const id = shotAt(f).id; if (id === 9) return 1; if (id !== 8 || f < BEAT.top) return 0; return 1 + ring(f, BEAT.top, 0.35, 5, 0.9); };
/** the room shakes (m) */
export const quakeAt = (f: number): number => { const id = shotAt(f).id; let q = 0; if (id === 8) q = ring(f, BEAT.top, 0.05, 6, 2.0); if (id === 6) q = ring(f, BEAT.slam, 0.03, 4, 1.9) + ring(f, BEAT.slam2, 0.03, 4, 1.9); if (id === 9) q = ring(f, BEAT.self2 + 6, 0.012, 3, 2.0); return q; };
/** the noise outside the two windows 0..1 */
export const stormAt = (f: number): number => (shotAt(f).id === 6 ? 0.35 + 0.65 * smooth((f - 236) / 7) : 0.5);

// ================================================================ THE CITY ================================================================
/** the bird: p over the ledge; puff 0..1 (its chest), beak 0..1 (a little), sing 0..1, brow, look */
export const birdAt = (f: number) => {
  const id = shotAt(f).id, o = { hop: 0, sq: 0, puff: 0, beak: 0, brow: 0, look: [0, 0] as [number, number], lid: 0, tilt: 0, wing: 0, back: id === 13 };
  if (id === 11) { for (const n of NOTES) { o.beak = Math.max(o.beak, win(f, n - 1, n + 5, 2, 3)); o.sq += ring(f, n, 0.045, 3, 0.9); o.hop += 0.035 * arc((f - n) / 5); } const a = smooth((f - BEAT.annoyed + 3) / 4); o.lid = f < BEAT.annoyed - 3 ? 0.75 * (1 - win(f, 427, 431, 0.01, 2)) : 0.3 * a; o.brow = -1 * a; o.look = [0.35 * a, 0.95 * a]; o.tilt = -0.05 * Math.sin((f - 427) * 0.24) * (1 - a) + 0.1 * a; if (f > 472) { o.look = [0, 0]; o.tilt = 0.1 * (1 - smooth((f - 472) / 4)); } return o; }
  if (id === 12) { o.brow = -1; o.puff = smooth((f - BEAT.puff + 3) / 11) * (1 - 0.2 * smooth((f - BEAT.sing) / 4)); o.sq = 0.05 * smooth((f - BEAT.puff) / 10) * (f < BEAT.sing ? 1 : 0) + ring(f, BEAT.sing, 0.1, 5, 0.9); o.beak = f < BEAT.sing ? 0 : 1; o.lid = f < BEAT.sing ? 0.1 + 0.25 * o.puff : 0; o.wing = f < BEAT.sing ? 0.3 * o.puff : 1; o.tilt = 0.02 * Math.sin(f * 1.7) * (f > BEAT.sing ? 1 : o.puff); return o; }
  if (id === 13) { o.puff = 0.5; o.beak = 1; o.wing = 1; o.sq = 0.03 * Math.sin((f - 514) * 0.95); o.tilt = 0.03 * Math.sin((f - 514) * 0.48); return o; }
  return o;
};
/** its neat little notes; the windows fly open one after the other; the last one (the middle) is BEAN's */
export const NOTES: number[] = [BEAT.note1, 438, 443, 448, 453];
export const WINS: [number, number, number][] = [[-1, 0, 518], [1, 0, 521], [-1, 1, 524], [1, 1, 527], [0, 0, 530], [0, 1, 536]];
export const winAt = (f: number, i: number): number => (shotAt(f).id !== 13 ? 0 : whip(f, WINS[i][2] - 1, 5, 0, 0.1));
/** the noise of the city rises (m) 0..1 */
export const cityAt = (f: number): number => { const id = shotAt(f).id; return id === 11 ? smooth((f - BEAT.cityUp) / 16) : id === 12 ? 1 - smooth((f - BEAT.sing) / 5) : 0; };

// ================================================================ THE SEA + THE ORCA ================================================================
/** p = the middle of its foot line (m); s = size; phones; blow = it calls (0..1) */
export type Orca = { on: boolean; p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: "smile" | "flat" | "purse" | "blast"; phones: number; fin: number; tail: number; lift: V3 };
export const orcaAt = (f: number): Orca => {
  const id = shotAt(f).id, o: Orca = { on: id === 14 || id === 15 || id === 19 || (id === 18 && f >= BEAT.bandUp - 2), p: [0, 0, 0], s: 1, sq: 0, roll: 0, look: [0, 0], lid: 0.12, brow: 0, mouth: "smile", phones: 0, fin: 0, tail: 0, lift: [0, 0, 0] };
  if (id === 14) { const u = smooth((f - 553) / 13); o.p = at(SEA, 2.2 * (1 - u) ** 1.5, 0.9 + 0.05 * Math.sin((f - 553) * 0.2), 0); o.roll = -0.13 * (1 - u) + 0.02 * Math.sin((f - 553) * 0.18); o.lid = Math.max(0.1, lidEnv(f, 571, 1.5, 1, 1.5)); o.brow = 0.5 * win(f, 573, 587, 3, 20); o.fin = Math.sin((f - 553) * 0.42); o.tail = Math.sin((f - 553) * 0.3); o.sq = 0.012 * Math.sin((f - 553) * 0.42); o.look = [-0.5 * (1 - u), 0]; return o; }
  if (id === 15) { const g = smooth((f - 600) / 8), a = smooth((f - BEAT.glare) / 4), c = f >= BEAT.call; o.p = at(SEA, -0.55, 0.55 + 0.05 * Math.sin((f - 587) * 0.18), 0); o.look = [0.35 * g, f < 646 ? -0.95 * g : -0.95]; o.brow = -1 * a * (f < 641 ? 1 : 0); o.lid = 0.12 + 0.22 * a - (c ? 0.2 : 0); o.mouth = f > 640 ? "smile" : a > 0.4 ? (c ? "purse" : "flat") : "smile"; o.sq = -0.09 * win(f, 615, 622.5, 5, 1.5) + (c ? 0.08 * Math.exp(-(f - BEAT.call) / 7) + 0.02 * Math.sin(f * 1.8) * (f < 641 ? 1 : 0) : 0); o.fin = Math.sin((f - 587) * 0.42) * (c ? 0.4 : 1) + (c && f < 641 ? 0.7 : 0); o.tail = Math.sin((f - 587) * 0.3); if (f > 640) { o.look = [0, 0]; o.brow = 0.3; } o.roll = 0.03 * g; return o; }
  // out of the pond, with the very same headphones
  o.s = ORCA_S; o.p = [POND_ORCA[0], POND_ORCA[1], POND_ORCA[2]]; o.phones = f < BEAT.phonesOff ? 1 : 0; const y = f < 796 ? -3.05 + 0.42 * smooth((f - BEAT.bandUp) / 11) : f < BEAT.sink ? -2.63 + 2.63 * whip(f, 794, 11, 0, 0.06) : -3.6 * smooth((f - BEAT.sink) / 11) ** 1.2; o.p[1] += y; o.lid = f < 803 ? 0.2 : 0; const b = f < 811 ? win(f, 804, 811, 2, 1) : 0; o.sq = -0.05 * b + (f >= BEAT.blast ? 0.1 * Math.exp(-(f - BEAT.blast) / 6) + ring(f, BEAT.blast, 0.05, 5, 1.4) : 0); o.mouth = f >= BEAT.blast ? "blast" : "smile"; o.brow = 0.6; o.roll = 0.03 * Math.sin((f - 796) * 0.5); o.look = [-0.2, f < 803 ? 0.2 : 0.35]; if (f >= BEAT.phonesOff) { o.look = [-0.4, 0.75]; o.mouth = "smile"; }
  return o;
};
/** where it rises: the middle of the pond */
export const POND_ORCA: V3 = [0.08, -0.12, -2.75];
/** the ship over it: x (m), rock (rad) */
export const boatAt = (f: number): { x: number; roll: number; on: boolean } => { const id = shotAt(f).id; if (id !== 15) return { x: 9, roll: 0, on: false }; const inn = 4.6 * (1 - clamp01((f - 583) / (BEAT.boatIn - 583))) ** 1.4, u = clamp01((f - BEAT.shove) / (BEAT.boatGone - BEAT.shove)); return { x: 0.5 + inn + 0.25 * swing(f, BEAT.shove, 1, 5, 0.9) + 9.2 * u ** 2.1, roll: 0.015 * Math.sin(f * 0.4) - 0.2 * smooth((f - BEAT.shove + 1) / 5), on: true }; };

/** THE HEADPHONES on their own way (off a head): p (world middle of the band's head), s = 1 for BEAN, rot (rad) */
export const phonesAt = (f: number): { on: boolean; p: V3; s: number; rot: number } => {
  const id = shotAt(f).id;
  if (id === 18 && f >= BEAT.phonesHop + 4 && f < BEAT.phonesPlop + 2) { const u = (f - BEAT.phonesHop - 4) / (BEAT.phonesPlop - BEAT.phonesHop - 4), v = smooth(u); return { on: true, p: [-0.08 * v /* (straight down into the pond, wholly behind him: it crosses nobody's eyes, and nothing sticks out at his side) */, HEAD_Y + 0.17 + 0.42 * Math.sin(Math.min(1, u * 1.35) * Math.PI * 0.74) - 1.75 * u * u, -0.05 - 2.2 * smooth(u * 1.5)], s: 1, rot: 0.3 * Math.sin(u * 7) * (1 - smooth(u * 1.8)) }; }
  if (id === 19 && f >= BEAT.phonesOff && f < BEAT.phonesOn) { const u = (f - BEAT.phonesOff) / (BEAT.phonesOn - BEAT.phonesOff), A: V3 = [POND_ORCA[0], POND_ORCA[1] + ORCA_HEAD * ORCA_S, POND_ORCA[2] + 0.1], Z: V3 = [0, HEAD_Y + 0.01, 0.03], q = mix(A, Z, u ** 1.15); q[1] += 1.3 * Math.sin(u ** 0.7 * Math.PI); return { on: true, p: q, s: ORCA_PH * ORCA_S + (1 - ORCA_PH * ORCA_S) * smooth(u * 1.05), rot: 0.3 * Math.sin(u * Math.PI * 2) * smooth(u * 4) }; }
  return { on: false, p: [0, 0, 0], s: 1, rot: 0 };
};
/** the orca's head middle over its foot line (m), how much bigger its headphones are than BEAN's */
export const ORCA_S = 1.25, ORCA_HEAD = 1.2, ORCA_PH = 3.7;

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "v1" | "v2" | "v3" | "v4" | "v5";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "mini", "v1", "v2", "v3", "v4", "v5"], ALL: Who[] = [...FOLKS];
export const VIS: Folk[] = ["v1", "v2", "v3", "v4", "v5"];
export const SIZE: Record<Who, number> = { bean: 1, mini: 1, v1: 1, v2: 1.02, v3: 0.98, v4: 1.03, v5: 1 };
/** which way the wind blows them (away from the middle) */
export const SIDE: Partial<Record<Who, number>> = { v1: -1, v2: 1, v3: 1, v4: -1, v5: 1 };
export const partOf = (_w: Who, _id: number): "all" | "car" | "head" => "all";
export const inShot = (id: number): Who[] => { if (id >= 5 && id <= 9) return ["mini"]; if (id === 13) return ["bean"]; if (id === 4 || (id >= 11 && id <= 15)) return []; if (id === 1) return ["bean", "v3"]; if (id === 3 || id === 16) return ["bean", "v5"]; return ["bean", ...VIS]; };
const VP: Record<string, V3> = { v1: onTer(0, -17), v2: onTer(0, 22), v3: onTer(1, 14), v4: onTer(1, -15), v5: onTer(1, 44) };
/** (the last shot melts into frame 0, a closer picture: they stand further out, so nobody is cut by its edge) */
const VP19: Record<string, V3> = { v1: onTer(0, -27), v2: onTer(0, 34), v4: onTer(1, -22) };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "bean") return id === 13 ? at(CITY, 0, WY(1) - 0.45, -FAC - 0.42) : [0, 0, 0];
  if (w === "mini") { if (id === 5) return at(BRAIN, -0.82 - 0.02 * Math.sin(f * 0.9) * win(f, 164, 196, 2, 3), slideAt(f), 0.0); if (id === 6) return at(EARS, 0, 0, 0); if (id === 9) return at(BRAIN, GAL.x, GAL.y, GAL.z); return at(BRAIN, 0, slideAt(f) + SL.h - SL.sunk, -0.18); }
  const p = (id === 19 && VP19[w]) || VP[w]; return [p[0], p[1] + terAt(f, w === "v1" || w === "v2" ? 0 : 1), p[2]];
};
/** the facade opposite: its distance, the foot of window row r */
export const FAC = 6.2, WY = (r: number) => 0.9 + r * 1.62;
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [{ w: "mini", f: 264, h: 0.13, n: 7, an: 0, sq: 0.13 }, { w: "mini", f: 274, h: 0.13, n: 7, an: 2, sq: 0.13 }, { w: "mini", f: 284, h: 0.15, n: 7, an: 2, sq: 0.14 }];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0.9, id: "SHOUT0", in: [1] }, { f: 13, kick: 0.45, id: "bop1", in: [1] }, { f: 26, kick: 0.45, id: "bop2", in: [1] }, { f: BEAT.land, kick: 1.6, id: "LAND", in: [2] }, { f: BEAT.mount + 1, kick: 0.9, id: "MOUNTAIN", in: [2] }, { f: BEAT.lastScreen + 6, kick: 0.5, id: "lastscreen", in: [3] }, { f: BEAT.hatLands, kick: 0.15, id: "hatlands", in: [3] }, { f: BEAT.lamps, kick: 0.4, id: "lamps", in: [4] },
  { f: BEAT.notch1, kick: 0.5, id: "notch1", in: [5] }, { f: BEAT.notch2, kick: 0.5, id: "notch2", in: [5] }, { f: BEAT.slam, kick: 1.1, id: "NOISE", in: [6] }, { f: BEAT.slam2, kick: 0.8, id: "NOISE2", in: [6] }, { f: BEAT.up1, kick: 0.3, id: "up1", in: [7] }, { f: BEAT.up2, kick: 0.4, id: "up2", in: [7] }, { f: BEAT.up3, kick: 0.5, id: "up3", in: [7] }, { f: BEAT.up4, kick: 0.6, id: "up4", in: [8] }, { f: BEAT.top, kick: 1.6, id: "UP", in: [8] }, { f: BEAT.self1, kick: 0.2, id: "self1", in: [9] }, { f: BEAT.self2, kick: 0.4, id: "self2", in: [9] }, { f: BEAT.self3, kick: 0.2, id: "self3", in: [9] },
  { f: BEAT.titleSet - 2, kick: 0.6, id: "TITLE", in: [10] }, { f: BEAT.shout2, kick: 1.1, id: "SHOUT2", in: [10] }, { f: BEAT.sing, kick: 1.2, id: "SING", in: [12] }, ...WINS.map(([, , f], i) => ({ f, kick: 0.3, id: "window" + (i + 1), in: [13] })), { f: BEAT.call, kick: 1.3, id: "CALL", in: [15] }, { f: BEAT.shove, kick: 1.0, id: "SHOVE", in: [15] }, { f: BEAT.whale, kick: 0.5, id: "WHALE", in: [17] }, { f: BEAT.phonesPlop, kick: 0.15, id: "plop", in: [18] }, { f: 799, kick: 0.9, id: "RISE", in: [19] }, { f: BEAT.blast, kick: 1.6, id: "BLAST", in: [19] }, { f: BEAT.phonesOn, kick: 0.4, id: "PHONESON", in: [19] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => (shotAt(f).id === 4 ? 0.3 * (1 - darkAt(f)) : 0);
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad); phones 0 / 1 = the headphones are on his head; hatY / hatX (m), hatR (rad) = the headphones off his head;
 *  blow 0..1 = the storm in the hair, wind = its side (- 1 to screen-left, + 1 to the right), fl = its flutter clock */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; phones: number; hatY: number; hatX: number; hatR: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, phones: 0, hatY: 0, hatX: 0, hatR: 0, ...o });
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
/** he bops: down on the beat, the shoulders and the head swing from side to side */
const bopping = (o: Pose, f: number, k = 1) => { const b = bopAt(f), s = Math.sin((Math.PI * loopF(f)) / BEAT_P); o.sq += k * (0.03 - 0.075 * b); o.lean += 0.055 * k * s; o.tilt += 0.085 * k * Math.sin((Math.PI * (loopF(f) - 1.5)) / BEAT_P); o.shR = 0.02 * k * Math.max(0, s); o.shL = 0.02 * k * Math.max(0, -s); o.aR = [0.012 * k * b, 0.018 * k * Math.max(0, s)]; o.aL = [0.012 * k * b, 0.018 * k * Math.max(0, -s)]; };
const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.phones = 1; o.sq = 0.006 * Math.sin(f * 0.3); o.blush = 0.9;
  if (id === 1) { // happy as can be, every word a landslide
    bopping(o, f, 0.72); const k = win(f, 0, 9, 0.01, 4) + win(f, 12, 22, 2, 5) + win(f, 25, 35, 2, 5); o.mouth = "grin"; o.mk = 0.75 + 0.35 * k; o.happy = f > 8 && f < 30 ? 1 : 0; o.brow = 7 + 8 * k; o.look = [0, 0]; o.eyeK = 0.25; o.pitch = -0.1 - 0.1 * k; o.sq += 0.035 * k; o.turn = 0.12 * Math.sin((Math.PI * f) / BEAT_P) + 0.04; return o;
  }
  if (id === 2) { // a deep, friendly breath ... and out with it
    if (f < BEAT.land) { bopping(o, f, 0.8 * (1 - smooth((f - BEAT.breath) / 5))); const b = smooth((f - BEAT.breath) / 10), c = smooth((f - 65) / 2); o.mouth = b > 0.4 ? "purse" : "smile"; o.mk = 0.7; o.sq += 0.07 * b - 0.1 * c; o.pitch = -0.22 * b + 0.3 * c; o.cheek = 0.8 * b; lids(o, 0.0); o.happy = f < BEAT.breath ? 1 : 0; o.brow = 6 + 6 * b; o.shrug = 0.03 * b; o.look = [0.2 * (1 - b), -0.4 * b]; return o; }
    const g = f - BEAT.land; o.mouth = "grin"; o.mk = 1.15; o.happy = g > 8 ? 1 : 0; o.brow = 15; o.eyeK = 0.5 * Math.exp(-g / 7) + 0.15; o.pitch = -0.24; o.sq = 0.1 * Math.exp(-g / 9) + ring(f, BEAT.land, 0.05, 4, 1.1) + 0.01 * Math.sin(f * 2); o.aR = o.aL = [0.05, 0.04]; o.tilt = 0.03 * Math.sin(f * 0.9); o.hop = 0.05 * arc(g / 7); return o;
  }
  if (id === 3) { bopping(o, f, 0.8); o.happy = 1; o.mouth = f > 118 ? "grin" : "smile"; o.mk = 1; o.brow = 8; o.pitch = -0.08; o.blush = 1.2; return o; }
  if (id === 10) { const r = smooth((f - 378) / 6), g = f - BEAT.shout2; o.happy = 0; bopping(o, f, 0.7 * (1 - r)); if (g < 0) { o.look = [T(f, [[369, 0], [378, 0.25], [390, -0.2], [404, 0.45]]), -0.9 * r]; o.pitch = -0.34 * r + 0.3 * win(f, 404, 409, 3, 1.5); o.brow = 5 + 9 * r; o.eyeK = 0.3 * r; o.mouth = f >= 390 && f < 404 ? (Math.floor((f - 390) / 4) % 2 ? "purse" : "o") : "smile"; o.mk = 0.35; o.sq += -0.06 * win(f, 403, 409, 4, 1.5); return o; } o.mouth = "grin"; o.mk = 1.1; o.brow = 13; o.eyeK = 0.35; o.pitch = -0.26; o.sq += 0.09 * Math.exp(-g / 7) + ring(f, BEAT.shout2, 0.04, 4, 1.1); o.look = [0.1, -0.8 * (1 - smooth((f - 417) / 3))]; o.aR = o.aL = [0.035, 0.03 * Math.exp(-g / 8)]; if (f > 418) { o.happy = 1; } return o; }
  if (id === 13) { bopping(o, f, 1.1); o.happy = 1; o.mouth = "grin"; o.mk = 0.9; o.brow = 7; return o; }
  if (id === 16) { const a = smooth((f - 652) / 4), b = smooth((f - BEAT.face) / 4); o.look = [T(f, [[649, 0], [654, 0.85], [660, 0.85], [664, -0.8], [BEAT.face, -0.8], [BEAT.face + 3, 0]]), 0.1]; o.turn = 0.42 * o.look[0]; o.worry = 13 * a; o.brow = 5; o.mouth = b > 0.5 ? "crook" : "wobble"; o.mk = 1; o.shrug = 0.045 * a - 0.02 * b; o.neck = -0.02 * a; o.eyeK = 0.35 * a; o.blush = 1.4; o.tilt = 0.05 * a - 0.12 * b; o.sq = -0.02 * a; return o; }
  if (id === 17) { const g = smooth((f - BEAT.grow) / 7), w = f >= BEAT.whale; o.look = [T(f, [[686, 0], [698, 0], [702, 0.9], [710, 0.9], [714, 0]]), -0.35 * win(f, 699, 713, 3, 2)]; o.turn = 0.42 * win(f, 699, 714, 3, 3); o.eyeK = 0.45 * win(f, 700, 714, 3, 2); o.brow = 5 + 8 * g; o.worry = 8 * (1 - g); o.mouth = f < 700 ? "crook" : w ? "grin" : "half"; o.mk = 1; if (w) { const n = f - BEAT.whale, nod = arc((n - 3) / 6) + arc((n - 10) / 6) * 0.8; o.sq = 0.045 * smooth(n / 4); o.pitch = -0.2 + 0.42 * nod; o.neck = -0.02 * nod; lids(o, 0.45); o.brow = 11; o.look = [0, 0]; o.aR = o.aL = [0.025, 0.012]; o.blush = 1.1; } return o; }
  if (id === 18) { // the headphones hop off; for the first time he hears the silence
    const on = f < BEAT.phonesHop + 4, w = win(f, BEAT.phonesWig, BEAT.phonesHop + 1, 1, 1), g = smooth((f - 743) / 4), h = smooth((f - BEAT.whisper + 1) / 3) * (1 - smooth((f - 777) / 3)), s = smooth((f - BEAT.bandUp - 3) / 3); o.phones = on ? 1 : 0; o.hatR = 0.07 * Math.sin(f * 2.4) * w; o.hatY = f < BEAT.phonesHop ? 0.012 * w : 0.17 * smooth((f - BEAT.phonesHop + 1) / 4.5); o.sq += ring(f, BEAT.phonesHop, -0.045, 4, 0.8);
    o.look = [T(f, [[737, 0], [740, 0.1], [750, -0.7], [757, -0.9], [762, 0]]), T(f, [[737, 0], [740, -0.95], [748, -0.95], [757, 0.1], [762, 0]])]; o.pitch = -0.16 * win(f, 738, 752, 3, 4); o.turn = -0.3 * win(f, 748, 762, 4, 3); o.eyeK = 0.35 * win(f, 738, 763, 2, 4); o.brow = 6 + 5 * g - 5 * h; o.mouth = h > 0.3 ? "o" : f < 740 ? "crook" : f < 748 ? "flat" : "smile"; o.mk = h > 0.3 ? 0.12 : 0.6; lids(o, 0.95 * smooth((f - 771) / 4) * (1 - s)); if (f > 777 && s < 0.4) { o.mouth = "smile"; o.mk = 0.6; o.sq += -0.035 * smooth((f - 779) / 7); o.shrug = -0.012 * smooth((f - 779) / 6); } if (s > 0.2) { o.mouth = "flat"; o.mk = 0.7; o.look = [-0.85 * s, -0.1]; o.brow = 9; } o.blush = 0.8; return o; }
  if (id === 19) { // something very large is standing behind him
    const g = f - BEAT.blast, L = BEAT.phonesOn; o.phones = f >= L ? 1 : 0; if (g < 0) { o.eyeK = 0.5 + 0.5 * smooth((f - 799) / 3); o.pupil = 1 - 0.35 * smooth((f - 799) / 3); o.brow = 12; o.worry = 7; o.mouth = "flat"; o.mk = 0.6; o.look = [T(f, [[796, -0.85], [801, 0], [811, 0]]), T(f, [[796, -0.1], [803, -0.9], [811, -0.95]])]; o.neck = -0.015; o.sq = -0.02; return o; }
    const k = 1 - smooth((f - 823) / 5); o.blow = Math.min(1, 1.1 * whip(f, BEAT.blast, 3, 0, 0.1)) * k; o.wind = -1; o.fl = f * 1.35; o.sq = -0.08 * k + ring(f, BEAT.blast, -0.04, 4, 1.0); o.pitch = 0.22 * k; lids(o, 0.55 * k); o.brow = 2 + 6 * (1 - k); o.mouth = f < 826 ? "flat" : "smile"; o.mk = 0.9; o.look = [0, f < 823 ? 0 : -0.95 * win(f, 823, 832, 2, 1)]; o.shrug = 0.03 * k; if (f >= L) { o.mouth = "grin"; o.mk = 0.75; o.sq = -0.05; o.brow = 8; o.eyeK = 0.25; o.look = [0, 0]; } return o; }
  return o;
};
/** MINI-BEAN at the slider: he gives everything, it does not matter */
const miniAct = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id;
  if (id === 5) { const s = win(f, 164, 199, 3, 4), up = f >= BEAT.notch1 - 1 ? 1 : 0, c = smooth((f - BEAT.climb - 1) / 4); o.lean = 0.2 * s + 0.06 * c; o.bend = -0.1 * s; o.sq = -0.055 * s + 0.012 * Math.sin(f * 2.1) * s + ring(f, BEAT.notch1, 0.06, 3, 0.9) + ring(f, BEAT.notch2, 0.06, 3, 0.9); o.turn = 0.3 * s; o.tilt = -0.1 * s; o.cheek = 0.7 * s; o.mouth = c > 0.4 ? "wobble" : up && f < BEAT.notch1 + 6 ? "o" : "frown"; o.mk = up && f < BEAT.notch1 + 6 ? 0.45 : 1; o.brow = -7 * s * (1 - c) + 13 * c; o.worry = 9 * c; lids(o, 0.38 * s * (1 - c) * (f > 178 && f < 186 ? 0 : 1)); o.look = [T(f, [[162, 0.6], [178, 0.8], [181, 0.2], [187, 0.7], [197, 0.3], [205, 0], [213, 0]]), T(f, [[162, 0], [178, 0.1], [181, 0.95], [187, 0.2], [197, 0.95], [203, 0.95], [207, 0]])]; o.eyeK = 0.4 * win(f, 179, 187, 1, 3) + 0.7 * c; o.pupil = 1 - 0.2 * c; o.shL = 0.02 * s; o.lR = [-0.07 * s, 0]; o.lL = [-0.02 * s, 0]; o.blush = 1.2; return o; }
  if (id === 6) { const n = smooth((f - BEAT.slam + 1) / 2); o.look = [T(f, [[213, 0], [222, 0], [225, -0.9], [231, -0.9], [234, 0.9], [240, 0.9], [243, 0]]), 0]; o.turn = 0.5 * o.look[0] * (1 - n); o.brow = 5 + 9 * n; o.eyeK = 0.15 + 0.85 * n; o.pupil = 1 - 0.35 * n; o.worry = 3 + 8 * n; o.mouth = n > 0.4 ? "wobble" : f < 224 ? "smile" : "flat"; o.mk = n > 0.4 ? 1 : 0.6; o.shrug = 0.04 * n; o.neck = -0.025 * n; o.sq = 0.006 * Math.sin(f * 0.3) - 0.05 * n + ring(f, BEAT.slam, -0.05, 3, 0.9) + ring(f, BEAT.slam2, -0.05, 3, 0.9) + 0.008 * Math.sin(f * 2.3) * n; o.tilt = 0.012 * Math.sin(f * 2.7) * n; return o; }
  if (id === 7) { const e = smooth((f - 288) / 3); o.brow = -8 + 20 * e; o.mouth = e > 0.4 ? "wobble" : "frown"; o.mk = 1; lids(o, 0.34 * (1 - e)); o.cheek = 0.6 * (1 - e); o.look = [0, 0.7 - 0.7 * e]; o.pitch = 0.16 * (1 - e); o.eyeK = 0.7 * e; o.worry = 9 * e; o.blush = 1.2; for (const u of [BEAT.up1, BEAT.up2, BEAT.up3]) { o.sq += ring(f, u + 2, -0.05, 3, 0.9); o.tilt += swing(f, u + 1, u === BEAT.up2 ? -0.07 : 0.07, 4, 0.8); } o.aR = o.aL = [0.03, 0.02 + 0.02 * Math.abs(Math.sin(f * 0.45))]; return o; }
  if (id === 8) { const a = smooth((f - 300) / 4), g = f >= BEAT.shoot ? clamp01((f - BEAT.shoot) / 2) : 0, t = f >= BEAT.top; o.worry = 9; o.brow = 9 + 9 * g; o.eyeK = 0.5 + 0.5 * a; o.pupil = 1 - 0.3 * a; o.mouth = g > 0.3 ? "o" : "wobble"; o.mk = g > 0.3 ? 0.9 : 1; o.look = [t ? 0.75 * smooth((f - 320) / 3) : 0, t ? -0.35 * smooth((f - 320) / 3) : 0.7 * a * (1 - g)]; o.sq = t ? 0.13 * Math.exp(-(f - BEAT.top) / 5) * Math.cos((f - BEAT.top) * 0.9) : -0.16 * g + 0.012 * Math.sin(f * 2.2) * a - 0.05 * smooth((f - BEAT.dip) / 3) * (1 - g); o.hop = t ? 0.15 * arc((f - BEAT.top) / 10) : 0; o.fly = t && f < 322 ? 1 : 0; o.aR = o.aL = [0.05 * (g > 0 ? 1 : 0.3), 0.05 * g]; o.tilt = 0.03 * Math.sin(f * 1.6) * a; return o; }
  // it was not him
  const L = win(f, 340, 347, 2, 2), b2 = BEAT.self2; o.brow = 11; o.worry = 7; o.eyeK = 0.35 + 0.4 * smooth((f - b2 - 1) / 2); o.pupil = 1; o.mouth = f < b2 ? "flat" : f < 357 ? "purse" : "crook"; o.mk = 1; o.look = [T(f, [[330, 0], [338, 0], [341, 0.95], [346, 0.95], [350, 0.95], [353, 0], [369, 0]]), T(f, [[330, 0], [340, 0], [342, -0.1], [353, 0]])]; o.turn = 0.4 * smooth(o.look[0]); o.shrug = T(f, [[330, 0], [352, 0], [356, 0.055], [369, 0.05]]); o.sq = 0.006 * Math.sin(f * 0.3) + ring(f, b2 + 2, 0.05, 4, 0.9) + 0.02 * L; o.neck = -0.012; o.tilt = T(f, [[330, 0], [353, 0], [358, 0.12], [369, 0.12]]); o.blush = 0.9; o.hop = 0.05 * arc((f - b2 - 1) / 6); return o;
};
/** the visitors: bliss; then the wind */
const visAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id, i = VIS.indexOf(w), sd = SIDE[w] ?? 1, G = gustAt(f - (id === 1 ? 0 : 0.6 * i)), H = hairAt(f); o.sq = 0.012 * Math.sin(f * 0.16 + i * 1.7); lids(o, 1); o.mouth = "smile"; o.mk = 0.55; o.blush = 0.8; o.pitch = -0.08; o.brow = 4; o.tilt = 0.035 * Math.sin(f * 0.11 + i * 2);
  o.blow = H; o.wind = sd; o.fl = f * (H > 0 && (id === 16 || id === 17) ? 0 : 1.25) + i * 1.3;
  const g = smooth(G * 2.4); if (g > 0.01) { o.lean = sd * (id === 19 ? 0.12 : 0.34) * G; o.bend = -sd * 0.1 * Math.min(1, G); lids(o, 1 - g); o.eyeK = 0.85 * g; o.pupil = 1 - 0.3 * g; o.brow = 4 + 13 * g; o.mouth = "o"; o.mk = 0.55 * g; if (g < 0.5) { o.mouth = "flat"; } o.sq += 0.015 * Math.sin(f * 2.1 + i) * g; o.tilt += sd * 0.1 * g; o.aR = o.aL = [0.04 * g, 0.03 * g]; o.look = [-0.6 * sd * g, 0.2]; }
  if (id === 2 && f < BEAT.blow) { lids(o, 1); }
  if (id === 4) { lids(o, 0); o.look = [0, -0.7]; o.brow = 8; o.eyeK = 0.3; o.mouth = "flat"; o.mk = 0.6; }
  if (id === 10 && f < BEAT.shout2) { const l = f < 381 + i ? 1 : 1 - smooth((f - 381 - i) / 3); lids(o, l); if (l < 0.5) { o.look = [-0.2 * sd, -0.8]; o.brow = 9; o.mouth = "smile"; } }
  if (id === 16 || id === 17) { const c = w === "v2" || w === "v5"; lids(o, 0.42); o.mouth = "flat"; o.mk = 1; o.brow = -3; o.look = [-0.75 * Math.sign(p[0]) * 1, 0.35]; o.turn = -0.2 * Math.sign(p[0]); o.blush = 0.5; if (id === 17 && f > BEAT.whale - 4) { lids(o, 0.05); o.brow = 10; o.eyeK = 0.3; o.mouth = c ? "smile" : "o"; o.mk = 0.4; } }
  if (id === 18) { const u = smooth((f - 758 - i * 2) / 8), s = smooth((f - BEAT.bandUp - 5) / 3); lids(o, 0.42 + 0.58 * u - (1 - 0) * s); o.mouth = u > 0.5 && s < 0.4 ? "smile" : "flat"; o.mk = 0.7; o.brow = -3 + 7 * u + 8 * s; o.shrug = 0.035 * win(f, 758 + i * 2, 776 + i * 2, 7, 8); o.sq += 0.03 * win(f, 758 + i * 2, 774 + i * 2, 7, 6) - 0.025 * smooth((f - 770 - 2 * i) / 8); o.look = s > 0.3 ? [-0.6 * sd, 0.1] : [-0.6 * sd, 0.3]; o.eyeK = 0.5 * s; }
  if (id === 19 && f < BEAT.blast) { lids(o, 0); o.look = [-0.8 * sd, 0]; o.eyeK = 0.8; o.brow = 14; o.mouth = "o"; o.mk = 0.4; o.pupil = 0.75; }
  return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [374, 660, 694, 735], mini: [219, 304, 334, 364] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "mini" ? miniAct(f) : visAct(who, f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ================================================================ THE SOUND PLATES ================================================================
/** square rings of flat plates that run out from src: f0 = the first frame, n = plates per side, r0 -> grows by v (m per frame), dz = its drift along the lens axis (m per frame), s = plate size, life = frames, c = colours */
export type Wave = { f0: number; src: V3; n: number; r0: number; v: number; dz: number; s: number; life: number; c: string[]; shot: number; yaw?: number };
const SUNNY = ["#ffd23c", "#ff8a2a"], COBW = ["#3f6bff", "#ffffff"], VOX: V3 = [0, 1.3, -1.62];
const rings = (shot: number, f0: number, k: number, gap: number, o: Partial<Wave>): Wave[] => Array.from({ length: k }, (_, i) => ({ f0: f0 + i * gap, src: VOX, n: 4, r0: 0.55, v: 0.07, dz: -0.05, s: 0.24, life: 18, c: i % 2 ? COBW : SUNNY, shot, ...o }));
const H1: Partial<Wave> = { src: [0.1, 1.5, -6.7], v: 0.2, dz: -0.02, s: 0.62, life: 15, r0: 1.15, n: 4 };
const H3: Partial<Wave> = { src: [2.2, 1.5, -2.6], v: 0.13, s: 0.42, life: 17, r0: 0.9, dz: 0 };
export const WAVES: Wave[] = [
  ...rings(1, -9, 2, 4, H1), ...rings(1, 0, 2, 4, H1), ...rings(1, 13, 3, 4, H1), ...rings(1, 26, 3, 4, H1),
  ...rings(2, BEAT.land, 4, 3, { v: 0.19, dz: -0.42, s: 0.56, n: 3, life: 20, r0: 0.8, src: [0, 1.35, -1.7] }),
  ...rings(3, 85, 2, 4, H3), ...rings(3, 104, 2, 4, H3), ...rings(3, 117, 2, 4, H3),
  ...rings(10, BEAT.shout2, 4, 2, { v: 0.15, dz: -0.3, s: 0.34, life: 17 }),
  ...rings(12, BEAT.sing, 5, 2.5, { src: at(CITY, 0, 0.62, -0.3), r0: 0.62, v: 0.17, dz: -0.02, s: 0.44, n: 3, life: 14, c: ["#ffe04a", "#ffffff"] }),
  ...rings(13, 510, 9, 5, { src: at(CITY, 0, 0.9, -0.6), r0: 0.5, v: 0.13, dz: -0.27, s: 0.34, life: 20, c: ["#ffe04a", "#ffffff"], n: 3 }),
  ...rings(19, BEAT.blast, 6, 2, { src: [POND_ORCA[0], POND_ORCA[1] + ORCA_HEAD * ORCA_S, POND_ORCA[2] - 0.12], r0: 1.7, v: 0.24, dz: 0.02, s: 0.5, n: 5, life: 14 }), ...rings(19, 825, 2, 4, H1), ...rings(19, 834, 1, 4, H1),
];

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.198, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.8, 0.054];
export const BUB_WIN: [number, number] = [BEAT.bubble - 4, BEAT.labelsOff + 3], TELL_WIN: [number, number] = [BEAT.tell - 3, BEAT.labelsOff + 3];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], BEAT.bubble + 4, BEAT.labelsOff - 2, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, BEAT.tell + 4, BEAT.labelsOff - 2, 4), bob: f > 776 && f < 795 ? Math.abs(Math.sin(((f - 776) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const SO_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  orange: "#ff7a1c", orangeDk: "#c43c1c", green: "#0f7a55", greenDk: "#0a4c46", cobalt: "#2a5cff", cobaltDk: "#1a2f9e", cobaltHi: "#7aa4ff", yellow: "#ffd23c",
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
const X = (x: number, z = 0): V3 => [x, 0, z], BR = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z), CT = (x: number, y: number, z: number): V3 => at(CITY, x, y, z), SE = (x: number, y: number, z: number): V3 => at(SEA, x, y, z);
const CAM1 = (f: number, w: number, ease?: CK["ease"]) => FR(f, X(0), w, 0.49, 40, 0, { cy: 1.02, sx: -0.185, ease });
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.2), CAM1(39, 1.15, "push")],
  2: [FR(39, X(0), 1.86, 0.54, 44, 0, { cy: 1.68 }), FR(66, X(0), 1.74, 0.54, 44, 0, { cy: 1.65, ease: "push" }), FR(70, X(0), 1.62, 0.54, 44, 0, { cy: 1.65, ease: "hit" }), FR(87, X(0), 1.74, 0.55, 44, 0, { cy: 1.68, ease: "lin" })],
  3: [FR(87, X(0), 1.24, 0.46, 38, -49, { cy: 1.12, sx: 0.19 }), FR(131, X(0), 1.19, 0.46, 38, -49, { cy: 1.12, sx: 0.19, ease: "push" })],
  4: [FR(131, [WARD.x, WARD.y, WARD.z], 1.06, 0.575, 48, 6, { hy: 0.32, cy: 0.22, sx: 0.0 }), FR(162, [WARD.x, WARD.y, WARD.z], 1.0, 0.575, 48, 6, { hy: 0.32, cy: 0.22, sx: 0.0, ease: "push" })],
  5: [FR(162, BR(-0.335, 0.3, 0), 1.58, 0.303, 40, 0, { cy: 1.0 }), FR(196, BR(-0.335, 0.5, 0), 1.56, 0.303, 40, 0, { cy: 1.0, ease: "push" }), FR(213, BR(-0.335, 1.02, 0), 1.56, 0.325, 40, 0, { cy: 1.0 })],
  6: [FR(213, at(EARS, 0, 0, 0), 1.6, 0.42, 44, 0, { cy: 1.2 }), FR(262, at(EARS, 0, 0, 0), 1.5, 0.42, 44, 0, { cy: 1.2, ease: "push" })],
  9: [FR(330, BR(GAL.x, GAL.y, GAL.z), 1.22, 0.46, 40, 0, { cy: 1.12, sx: -0.2 }), FR(369, BR(GAL.x, GAL.y, GAL.z), 1.18, 0.46, 40, 0, { cy: 1.12, sx: -0.2, ease: "push" })],
  10: [FR(369, X(0), 1.57, 0.575, 42, 25, { sx: -0.02, cy: 0.86 }), FR(388, X(0), 1.52, 0.575, 42, 25, { sx: -0.02, cy: 0.86 }), FR(427, X(0), 1.5, 0.575, 42, 25, { sx: -0.02, cy: 0.86, ease: "lin" })],
  11: [FR(427, CT(0, 0, 0), 1.72, 0.5, 40, 0, { hy: 0.42, cy: 0.62 }), FR(481, CT(0, 0, 0), 1.6, 0.5, 40, 0, { hy: 0.42, cy: 0.62, ease: "push" })],
  12: [FR(481, CT(0, 0, 0), 1.6, 0.52, 40, -18, { hy: 0.45, cy: 0.3 }), FR(500, CT(0, 0, 0), 1.45, 0.52, 40, -18, { hy: 0.45, cy: 0.3, ease: "push" }), FR(504, CT(0, 0, 0), 1.66, 0.52, 40, -18, { hy: 0.45, cy: 0.3, ease: "hit" }), FR(514, CT(0, 0, 0), 1.62, 0.52, 40, -18, { hy: 0.45, cy: 0.3, ease: "lin" })],
  13: [FR(514, CT(0, 0, 0), 2.0, 0.63, 40, 0, { hy: 0.4, cy: 1.15 }), FR(553, CT(0, 0, 0), 1.9, 0.63, 40, 0, { hy: 0.4, cy: 1.15, ease: "push" })],
  14: [FR(553, SE(0, 0.9, 0), 2.7, 0.45, 40, 0, { hy: 1.1, cy: 1.1 }), FR(587, SE(0, 0.9, 0), 2.5, 0.45, 40, 0, { hy: 1.1, cy: 1.1, ease: "push" })],
  15: [FR(587, SE(0, 0, 0), 4.0, 0.56, 44, 0, { hy: 1.8, cy: 1.6 }), FR(620, SE(0, 0, 0), 3.85, 0.56, 44, 0, { hy: 1.8, cy: 1.6, ease: "push" }), FR(649, SE(0, 0, 0), 3.75, 0.56, 44, 0, { hy: 1.8, cy: 1.6, ease: "lin" })],
  16: [FR(649, X(0), 1.5, 0.47, 42, -50, { cy: 1.55, sx: 0.17 }), FR(686, X(0), 1.44, 0.47, 42, -50, { cy: 1.55, sx: 0.17, ease: "push" })],
  17: [FR(686, X(0), 1.6, 0.48, 40, 0, { cy: 1.2, sx: -0.05 }), FR(735, X(0), 1.52, 0.48, 40, 0, { cy: 1.2, sx: -0.05, ease: "push" })],
  18: [FR(735, X(0), 1.42, 0.48, 42, -2, { cy: 1.3, sx: -0.09 }), FR(796, X(0), 1.38, 0.48, 42, -2, { cy: 1.3, sx: -0.09, ease: "push" })],
  19: [FR(796, X(0), 1.85, 0.72, 44, 0, { cy: 2.8, sx: -0.1 }), FR(806, X(0), 2.04, 0.75, 44, 0, { cy: 3.1, sx: -0.09 }), FR(811, X(0), 2.0, 0.75, 44, 0, { cy: 3.1, sx: -0.09, ease: "lin" }), FR(815, X(0), 2.07, 0.75, 44, 0, { cy: 3.1, sx: -0.09, ease: "hit" }), FR(821, X(0), 2.05, 0.745, 44, 0, { cy: 3.0, sx: -0.1, ease: "lin" }), CAM1(833, 1.2, "in"), CAM1(834, 1.2, "lin")],
};
/** shots 7 + 8: the lens rides up with the slider; the sign UP stands still when it lights */
const rideCam = (id: number, f: number): Cam => { let y = 0; for (let i = -2; i <= 2; i++) y += slideAt(Math.max(SHOTS[id - 1].a, Math.min(id === 8 ? (f <= 308 ? 308 : BEAT.top) : 292, f + i))) / 5; const yy = id === 8 && f >= BEAT.top - 1 ? y + (SL.top - y) * smooth((f - BEAT.top + 1) / 3) : y, b = BR(0, yy + SL.h - SL.sunk, -0.18), k = id === 7 ? FR(f, b, 1.5 - 0.06 * smooth((f - 262) / 36), 0.37, 40, -14, { cy: 1.0, sx: 0 }) : FR(f, b, 1.57, 0.36, 40, 0, { cy: 0.85, sx: -0.2 }); return { pos: k.pos, look: k.look, fov: k.fov, roll: 0 }; };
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
export const rollAt = (_f: number): number => 0;
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...(id === 7 || id === 8 ? rideCam(id, f) : camKey(CAMS[id], f)), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = SHOTS[id - 1]; if (s.place === "sea" || id === 2 || id === 19 || id === 13) return { cInf: 0, focus: at(s.place === "sea" ? SEA : s.place === "city" ? CITY : GARDEN, 0, 1, 0) };
  if (id === 4) return { cInf: 0.0001, focus: [WARD.x, 1, WARD.z] }; if (s.place === "city") return { cInf: 0.0001, focus: at(CITY, 0, 0.5, 0) }; const w = inShot(id)[0], p = w ? placeOf(w, f) : undefined; return { cInf: s.place === "garden" && id !== 10 && id !== 17 ? 0.0002 : 0.0001, focus: p ? at(p, 0, 1.28, 0) : [0, 1, 0] };
};
