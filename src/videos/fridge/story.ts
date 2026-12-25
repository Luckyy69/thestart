// "Fridge again" (YOU OPEN IT AGAIN?!). Behaviour that is rewarded only SOMETIMES is the hardest to stop (partial reinforcement extinction effect); fridge + phone = an everyday comparison. Bean Stories short, timed to words.ts.
// TOTAL 828 frames (27.6 s); the mix is exactly MIX_SAMPLES = 1324800 samples at 48 kHz.
//
// THE PICTURE IDEA: THE FRIDGE HAS A SECRET LIFE. Midnight blue kitchen, warm gold fridge; whenever BEAN looks there is only CHEESE, frozen stiff; the moment the door shuts there is a party round a magnificent CAKE. The brain = a mole's archive (47 x NOTHING, one golden CAKE) and a GAME SHOW of gigantic doors.
//   LAST LAUGH: he shuts the door, turns to us, satisfied; behind him the whole fridge folk look out. They vanish, he spins round, opens = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, doorAt, lampAt, goldAt, folkAt, moleAt, sheetAt, goldSheetAt, showDoorAt, labelAt, runX, phoneAt, clockAt, signAt, stageAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/fridge/cues.mjs [out.json]`.
// PLACES (metres): KITCH (0), IN (40) = inside the fridge at folk scale, POV (60) = out of the fridge at BEAN, DREAM (80), ARCH (120) = the archive, SHOW (160) = the game show, BED (240).
// SAFETY + gates: projects/fridge-short/FRIDGE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 828;
export const MIX_SAMPLES = 1324800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the plain mint head of the fridge */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["YOU OPEN IT", false]], 100], [[["AGAIN?!", true]], 150]];
export const HOOK_OUT = 60, HOOK_TOP = 0.117, HOOK_X = 0.6;
export const HOOK_PULSE = [14];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 828 frames = 72 beats = 18 bars of 4/4 at 156.52 BPM; beat k starts at frame k * 11.5 = sample k * 18400. The fridge folk dance on it. */
export const LOOP_N = 36, BEATS = 72;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  doorSwing: -5, doorOpen: 8, cheeseLands: 0, blink1: 27, nothing: WF.nothing, blink2: 50, close: WF.close, shut: WF.it, sigh: 86,
  dark: 91, peekL: 92, peekR: 95, party: 98, cakeUp: 102, partyFull: 109, beat1: 115, beat2: 126.5, lightGap: 127, panic: 128, hidden: 135,
  open2: 136, open2Done: 147, again: WF.again, crumbFalls: 157, crumbLands: 162, crumbLook: 165,
  dream: WF.did, food: WF.food, would: WF.would, grow: WF.grow, grown: 214, crown: 217, shrink: 226,
  now: WF.now, weird: WF.weird, dim1: 246, dim2: 253, clock: WF.part, eyes: 261, dive: 269,
  brain: 275, knows: WF.knows, count: [279, 284, 289, 292, 299, 310] as const, empty: WF.empty, moleSigh: 318, but: WF.but, goldIn: WF.sometimes, goldRest: 362, there: WF.there, turn: 383, cake: WF.good, jump: 392,
  show: WF.and2, d1: 429, run1: 437, d2: 444, run2: 452, d3: 459, sometimes: WF.sometimes2, d4: 477, cake4: 482, is: WF.is, stop: WF.stop, proud: 532, tempt: 539, gives: 546, d6: 551, sag: 556,
  phone: WF.thats, phoneOn: WF.probably, beanSees: 588, keep: WF.keep, door1: WF.checking2, phone1: 615, close1: 624, door2: WF.too, phone2: 637,
  so: WF.so2, shake: WF.not, studio: WF.youre2, sign: WF.game, flash: WF.show,
  has: WF.has, push: 729, shut2: 734, turnsToUs: 738, bubble: WF.happened, gap: 752, eyesOut: 757, wide: 764, tell: WF.tell, full: 778, cakeOut: 784, peak: 792, labelsOff: 792, feels: 806, gone: 808, slam: 814, spin: 814, reopen: 823, endF: TOTAL,
} as const;

export type Look = "night" | "lit" | "inn" | "innDark" | "party" | "pov" | "dream" | "arch" | "archGold" | "show" | "showGold" | "bed" | "bedLit" | "studio";
export type Place = "kitchen" | "in" | "pov" | "dream" | "arch" | "show" | "bed";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 40, "night", "kitchen"),        // THE HOOK: the door swings, gold on a hopeful face; the Cheese lands in its pose just in time
  S(2, 40, 62, "lit", "kitchen"),         // NOTHING!: over his head into the empty fridge
  S(3, 62, 91, "night", "kitchen"),       // he closes it: clonk, midnight
  S(4, 91, 136, "innDark", "in"),         // two minutes later, inside: THE SECRET PARTY; panic
  S(5, 136, 153, "pov", "pov"),           // you open it: out of the fridge at his beaming face
  S(6, 153, 173, "inn", "in"),            // AGAIN!: the Cheese, frozen, and one crumb
  S(7, 173, 232, "dream", "dream"),       // did you think it would GROW: a mountain of Cheese with a crown
  S(8, 232, 275, "night", "kitchen"),     // the weird part: the fridge light goes out by itself (Mustard forgot its party hat)
  S(9, 275, 331, "arch", "arch"),         // the archive: 47 x NOTHING
  S(10, 331, 367, "arch", "arch"),        // one golden sheet comes down
  S(11, 367, 421, "arch", "arch"),        // CAKE: light, all jump up
  S(12, 421, 469, "show", "show"),        // the game show: NOTHING, NOTHING, NOTHING
  S(13, 469, 498, "show", "show"),        // SOMETIMES: CAKE!
  S(14, 498, 528, "show", "show"),        // he runs, faster and faster
  S(15, 528, 566, "show", "show"),        // STOP ... he can't
  S(16, 566, 610, "bed", "bed"),          // the phone in the dark
  S(17, 610, 653, "bed", "bed"),          // its little door: NOTHING; again: NOTHING
  S(18, 653, 689, "lit", "kitchen"),      // not HUNGRY: Cheese out of breath, Mustard in its hat, he sees nothing
  S(19, 689, 728, "studio", "kitchen"),   // the kitchen IS the GAME SHOW
  S(20, 728, TOTAL, "night", "kitchen"),  // THE LAST LAUGH
];
export const XFADE: Record<number, number> = {};
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) and the caption's middle */
const CY: Record<number, number> = { 1: 0.81, 2: 0.79, 3: 0.8, 4: 0.79, 5: 0.81, 6: 0.79, 7: 0.79, 8: 0.8, 9: 0.79, 10: 0.805, 11: 0.79, 12: 0.805, 13: 0.8, 14: 0.805, 15: 0.805, 16: 0.79, 17: 0.79, 18: 0.8, 19: 0.8, 20: 0.79 };
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id]]);
export const CAP_X: [number, number, number][] = [[40, 62, 0.67], [469, 498, 0.565]];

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


// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const KITCH: V3 = [0, 0, 0], IN: V3 = [40, 0, 0], POV: V3 = [60, 0, 0], DREAM: V3 = [80, 0, 0], ARCH: V3 = [120, 0, 0], SHOW: V3 = [160, 0, 0], BED: V3 = [240, 0, 0];
export const originOf = (p: Place): V3 => ({ kitchen: KITCH, in: IN, pov: POV, dream: DREAM, arch: ARCH, show: SHOW, bed: BED })[p];
/** THE FRIDGE: its opening x0 .. x1, y0 .. y1, the front plane z, its plain head up to top; the leaf hangs on the right side */
export const FR0 = { x0: -0.08, x1: 1.14, y0: 0.3, y1: 1.84, z: -0.45, top: 2.5, bx0: -0.26, bx1: 1.32, back: -1.42 };
/** the stage inside it: metres per folk unit, the middle, the stage top, the depth of unit z = 0 */
export const STG = { k: 0.4, x: 0.53, y: 0.96, z: -0.74 };
/** folk units -> kitchen metres */
export const inFr = (p: V3): V3 => [STG.x + p[0] * STG.k, STG.y + p[1] * STG.k, STG.z + p[2] * STG.k];
/** the stage (folk units): z front, the long frosty step (z0 .. z1, height h) they hide behind, the back wall */
export const STAGE = { front: 0.66, z0: -0.92, z1: -0.46, h: 0.8, back: -1.46, ceil: 2.2 };
/** the kitchen island in front of him (the calm ground of the captions) */
export const ISL = { x0: -1.6, x1: 2.6, z0: 0.78, z1: 1.35, y: 0.75 };
/** the game show: pitch of the doors, the plane they stand in, width, height */
export const DR = { p: 1.12, z: -1.15, w: 0.98, h: 2.35, n0: -2, n1: 19 };
export const DCOL = ["berry", "turq", "gold"] as const;
export const doorX = (i: number) => i * DR.p;
/** the archive: the desk top the mole stands on */
export const DESK_Y = 0.78;

// ================================================================ THE FRIDGE ================================================================
/** the leaf swings open from f0 (deg, 0 = shut .. 104); it bounces softly at the end */
const openA = (g: number) => (g <= 0 ? 0 : g < 13 ? 104 * (1 - Math.pow(1 - g / 13, 2.1)) : 104 - 3.5 * Math.exp(-(g - 13) / 3) * Math.sin((g - 13) * 0.8));
const shutA = (f: number, f0: number, f1: number, from: number) => (f < f0 ? from : f < f1 ? from * (1 - Math.pow((f - f0) / (f1 - f0), 1.7)) : 1.6 * Math.abs(Math.sin((f - f1) * 1.0)) * Math.exp(-(f - f1) / 1.8));
/** THE DOOR of the fridge in the kitchen (deg) */
export const doorAt = (f: number): number => {
  const id = shotAt(f).id; if (id === 1) return openA(f - BEAT.doorSwing); if (id === 2 || id === 8 || id === 18) return 104;
  if (id === 3) return shutA(f, BEAT.close - 1, BEAT.shut, 104); if (id === 5) return openA(f - 134);
  if (id === 20) { if (f < 750) return shutA(f, 726, BEAT.shut2, 104); if (f < BEAT.gone + 1) return l2(f, [[750, 0], [756, 7], [762, 9], [772, 74], [776, 76], [786, 112]]); if (f < BEAT.reopen) return shutA(f, BEAT.gone + 1, BEAT.slam, 112); return openA(f - BEAT.reopen); }
  return 0;
};
const l2 = (f: number, K: number[][]) => k1(f, K);
/** the lamp in the fridge 0..1 (it goes out by itself in one dip and a click) */
export const lampAt = (f: number): number => (shotAt(f).id === 8 ? k1(f, [[245, 1], [246.5, 0.35], [249, 0.4], [250.5, 0.75], [252, 0.7], [253.5, 0]]) : 1);
/** how much gold falls into the kitchen 0..1 */
export const goldAt = (f: number): number => { const s = shotAt(f); return s.place === "kitchen" && s.id !== 19 ? smooth(doorAt(f) / 62) * lampAt(f) : 0; };
/** inside: 0 = shut + dark, 1 = the ordinary light; party 0..1 */
export const innAt = (f: number): { lit: number; party: number; gap: number } => { const id = shotAt(f).id; if (id === 6) return { lit: 1, party: 0, gap: 0 }; if (id !== 4) return { lit: 0, party: 0, gap: 0 }; const on = f >= BEAT.party ? smooth((f - BEAT.party + 1) / 2) : 0, off = smooth((f - BEAT.lightGap) / 4); return { lit: 0.55 * off, party: on * (1 - off), gap: smooth((f - BEAT.lightGap) / 3) }; };
/** the clock behind the plain mint panel 0..1 (2:00) */
export const clockAt = (f: number): number => (shotAt(f).id === 8 ? pop(f, BEAT.clock, 5) : 0);
/** the look now: from, to, how far */
export const lookMix = (f: number): [Look, Look, number] => {
  const s = shotAt(f), id = s.id; if (s.place === "kitchen" && id !== 19) return ["night", "lit", goldAt(f)];
  if (id === 19) return ["night", "studio", smooth((f - 689) / 3)]; if (id === 4) { const q = innAt(f); return q.party > 0 && f < BEAT.lightGap ? ["innDark", "party", q.party] : f < BEAT.party ? ["innDark", "party", 0] : ["party", "inn", 1 - q.party]; }
  if (id === 5) return ["night", "pov", smooth(doorAt(f) / 60)]; if (id === 10) return ["arch", "archGold", 0.55 * smooth((f - 337) / 14)]; if (id === 11) return ["arch", "archGold", 0.55 + 0.45 * smooth((f - BEAT.cake + 1) / 3)];
  if (id === 13) return ["show", "showGold", smooth((f - BEAT.d4) / 5)]; if (id === 16) return ["bed", "bedLit", smooth((f - BEAT.phoneOn) / 4)]; if (id === 17) return ["bed", "bedLit", 1]; return [s.look, s.look, 0];
};
/** (contracts of the kit) */
export const duskAt = (f: number): number => (shotAt(f).place === "kitchen" && shotAt(f).id !== 19 ? 1 - goldAt(f) : shotAt(f).place === "bed" ? 1 : 0);

// ================================================================ THE FRIDGE FOLK ================================================================
export type FoodK = "cheese" | "mustard" | "carton" | "leftovers" | "cake";
export const FOODS: FoodK[] = ["cake", "leftovers", "carton", "mustard", "cheese"];
export type FMouth = "smile" | "tight" | "grin" | "o" | "flat" | "wobble";
/** p = the middle of the feet (world), s = metres per unit; hop (units), sq, roll (rad), turn (- 1..1, the face slides), look, lid 0..1, brow (+ up), worry, mouth, cheek (held breath), happy, eyeK, pupil, hat 0..1, crown 0..1, dk (blue veil), glow */
export type Food = { w: FoodK; p: V3; s: number; hop: number; sq: number; roll: number; turn: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: FMouth; mk: number; cheek: number; happy: number; eyeK: number; pupil: number; hat: number; crown: number; dk: number; glow: number; sweat: number };
const F0 = (w: FoodK, p: V3, s: number, o: Partial<Food> = {}): Food => ({ w, p, s, hop: 0, sq: 0, roll: 0, turn: 0, look: [0, 0], lid: w === "leftovers" ? 0.45 : 0, brow: 0, worry: 0, mouth: "smile", mk: 0.7, cheek: 0, happy: 0, eyeK: 0, pupil: 1, hat: 0, crown: 0, dk: 0, glow: 0, sweat: 0, ...o });
/** THE PARTY FORMATION (folk units) and where they hide: behind the long step */
export const FORM: Record<FoodK, V3> = { cheese: [-0.52, 0, 0.3], mustard: [0.54, 0, 0.3], carton: [-1.0, STAGE.h, -0.68], leftovers: [1.02, STAGE.h, -0.68], cake: [0, STAGE.h, -0.7] };
export const HIDE: Record<FoodK, V3> = { cheese: [0, 0, 0.3], mustard: [0.5, -0.2, -1.2], carton: [-1.0, -0.3, -1.2], leftovers: [1.02, -0.1, -1.2], cake: [0, -0.35, -1.12] };
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** a leap from A to B: up over everything between, soft landing */
const leap = (f: number, f0: number, n: number, A: V3, B: V3, h: number): { p: V3; sq: number; u: number } => { const u = clamp01((f - f0) / n), p = lerp3(A, B, u); p[1] += 4 * h * u * (1 - u); return { p, u, sq: u <= 0 || u >= 1 ? (u >= 1 ? ring(f, f0 + n, -0.16, 3, 0.95) : -0.1 * smooth((f - f0 + 3) / 3)) : 0.12 * Math.cos(u * Math.PI) ** 2 }; };
/** THE DANCE: everybody on the same beat: down on the beat, up between, leaning left - right, left - right */
export const danceAt = (f: number) => { const b = f / BEAT_P, s = Math.sin(b * Math.PI), h = Math.abs(s); return { hop: 0.2 * h, sq: 0.14 * (h - 0.42), roll: 0.13 * s, turn: 0.55 * s }; };
const inn = (p: V3): V3 => at(IN, p[0], p[1], p[2]);
/** the stiff, innocent pose */
const innocent = (o: Food, f: number) => { o.mouth = "tight"; o.mk = 1; o.brow = 0.8; o.look = [0, 0]; o.eyeK = 0.25; o.cheek = 0.25; o.lid = lidEnv(f, BEAT.blink1, 1, 1, 1); return o; };
/** out of breath: the whole body pumps */
const pant = (o: Food, f: number) => { const p = 0.5 + 0.5 * Math.sin(f * 0.95); o.sq += 0.075 * (p - 0.4); o.cheek = 0.85 * p; o.sweat = 1; o.worry = 0.6; };
export const folkAt = (f: number): Food[] => {
  const s = shotAt(f), id = s.id, out: Food[] = [];
  if (id === 1) { const o = innocent(F0("cheese", inFr([-0.02, 0, 0.3]), STG.k), f); o.sq = ring(f, -1, -0.24, 4, 0.8); o.hop = 0; o.look = [k1(f, [[0, 0], [11, 0], [13, -0.95], [18, -0.95], [20, 0], [32, 0], [34, 0.9], [38, 0.9]]), 0]; o.eyeK = 0.25 + 0.6 * Math.exp(-f / 6); o.cheek = 0.3 + 0.5 * smooth((f - 9) / 8); return [o]; }
  if (id === 2) { const o = innocent(F0("cheese", inFr([0, 0, 0.3]), STG.k), f); o.lid = Math.max(lidEnv(f, BEAT.blink2, 1, 1, 1), lidEnv(f, BEAT.blink2 + 5, 1, 1, 1)); o.sq = ring(f, 40, -0.06, 4, 0.9); o.cheek = 0.5; return [o]; }
  if (id === 3) { const o = innocent(F0("cheese", inFr([0, 0, 0.3]), STG.k, { dk: 0 }), f); o.look = [-0.9, 0]; o.mouth = f > 70 ? "grin" : "tight"; o.mk = 0.6; return [o]; }
  if (id === 4) {
    const H = BEAT.panic, D = danceAt(f), P0 = f < BEAT.party, on = f >= BEAT.party && f < H;
    const add = (w: FoodK, f0: number, n: number, h: number, f1: number, m: number) => { if (f < f0 - 1 || (f > f1 + m + 1 && w !== "cheese")) return; const go = f < H, L = go ? leap(f, f0, n, HIDE[w], FORM[w], h) : leap(f, f1, m, FORM[w], HIDE[w], h), o = F0(w, [0, 0, 0], 1), k = go ? smooth((f - f0 - n) / 2) : 0;
      o.sq = L.sq + D.sq * k; o.roll = D.roll * k; o.turn = D.turn * k; o.p = inn([L.p[0], L.p[1], L.p[2]]); o.hop = D.hop * k; o.mouth = "grin"; o.mk = 1; o.brow = 1; o.happy = go && w !== "leftovers" ? 1 : 0; o.hat = w === "mustard" ? 1 : 0; if (w === "leftovers") { o.mouth = "flat"; o.mk = 0.7; o.lid = 0.62; } if (w === "cake") { o.glow = 1; o.mouth = "smile"; o.mk = 1; o.happy = 0; o.lid = 0.3; }
      if (!go) { o.eyeK = 1; o.pupil = 0.6; o.mouth = "wobble"; o.lid = 0; o.worry = 1; o.happy = 0; } out.push(o); };
    add("cake", BEAT.cakeUp - 3, 9, 0.12, H + 1, 5); add("leftovers", 101, 10, 0.45, H + 3, 6); add("carton", 98, 9, 0.4, H + 1, 6); add("mustard", 97, 10, 0.75, H + 1, 7);
    if (P0) { const o = innocent(F0("cheese", inn(HIDE.cheese), 1), f); o.look = [k1(f, [[91, 0], [92, -0.95], [94, -0.95], [95.4, 0.95], [97, 0.95]]), 0]; o.dk = 0.25; o.mouth = "tight"; o.sq = -0.12 * smooth((f - 95) / 2); out.push(o); }
    else if (on) { const L = leap(f, 98, 9, HIDE.cheese, FORM.cheese, 0.5), k = smooth((f - 107) / 2), o = F0("cheese", inn(L.p), 1, { mouth: "grin", mk: 1.1, brow: 1, happy: 1 }); o.sq = L.sq + D.sq * k; o.roll = D.roll * k - 0.35 * Math.sin(L.u * Math.PI) * 0; o.turn = D.turn * k; o.hop = D.hop * k; out.push(o); }
    else { const L = leap(f, H + 1, 6, FORM.cheese, HIDE.cheese, 0.32), o = F0("cheese", inn(L.p), 1, { mouth: f < H + 6 ? "wobble" : "tight", eyeK: 1 - 0.5 * smooth((f - H - 6) / 2), pupil: 0.65, worry: f < H + 6 ? 1 : 0, brow: 0.6 }); o.sq = L.sq; o.cheek = f > H + 6 ? 0.8 : 0; out.push(o); }
    return out;
  }
  if (id === 6) { const o = innocent(F0("cheese", inn([0, 0, 0.3]), 1), f); o.lid = lidEnv(f, 156, 1, 1, 1); o.look = [k1(f, [[164, 0], [165.5, 0.95], [168, 0.95], [169.5, 0]]), k1(f, [[164, 0], [165.5, 0.7], [168, 0.7], [169.5, 0]])]; o.cheek = 0.8 + 0.2 * Math.sin(f * 0.6); o.sq = 0.02 * Math.sin(f * 0.6) + ring(f, 153, -0.05, 3, 1); o.mk = 1; o.eyeK = 0.4 + 0.4 * win(f, 162, 172, 1, 3); o.sweat = 0; return [o]; }
  if (id === 7) { const g = growAt(f), o = F0("cheese", at(DREAM, 0.42, g.y, -1.5), g.s, {}); o.mouth = f < BEAT.food ? "smile" : g.k > 0.5 ? "smile" : "tight"; o.mk = 1; o.brow = g.k > 0.5 ? 0.6 : 0.8; o.lid = g.k > 0.8 ? 0.28 : lidEnv(f, 184, 1, 1, 1); o.look = g.k > 0.5 ? [-0.55, 0.75] : [k1(f, [[173, 0], [188, 0], [190, -0.8], [198, -0.8], [201, 0]]), 0]; o.sq = g.sq; o.crown = g.crown; o.eyeK = f > 202 && g.k < 0.5 ? 0.6 : 0.1; return [o]; }
  if (id === 8 || id === 18) {
    const dk = id === 8 ? 0.34 * (1 - lampAt(f)) : 0, e = smooth((f - BEAT.eyes) / 2) * (1 - smooth((f - 268) / 2)), c = innocent(F0("cheese", inFr([id === 18 ? -0.12 : -0.1, 0, 0.32]), STG.k), f), m = innocent(F0("mustard", inFr([id === 18 ? 0.92 : 0.76, 0, 0.2]), STG.k, { hat: 1 }), f); c.dk = m.dk = dk; c.lid = m.lid = 0;
    if (id === 8) { c.lid = lidEnv(f, 240, 1, 1, 1); c.sq = 0.015 * Math.sin(f * 0.7); c.cheek = 0.7; c.look = [0.95 * e, 0]; m.look = [-0.95 * e, 0]; m.eyeK = 0.5; if (f > 246) { c.eyeK = m.eyeK = 0.8; } if (f < 246) m.look = [k1(f, [[232, 0], [238, 0], [239.5, 0], [240, 0]]), k1(f, [[236, 0], [238, -0.9], [243, -0.9], [245, 0]])]; return [m, c]; }
    pant(c, f); c.look = [k1(f, [[653, -0.6], [668, -0.6], [671, 0.9], [676, 0.9], [679, -0.6]]), 0]; pant(m, f + 3); m.mouth = "tight"; m.look = [k1(f, [[653, -0.6], [672, -0.6], [674, -0.9]]), 0]; const l = innocent(F0("leftovers", inFr([0.84, STAGE.h, -0.68]), STG.k), f); l.lid = 0.55 + 0.4 * lidEnv(f, 675, 2, 5, 3); l.sq = 0.03 * Math.sin(f * 0.3); l.look = [-0.6, 0]; l.mouth = "flat"; return [l, m, c];
  }
  if (id === 13) { const g = f - BEAT.d4 - 1; if (g < 0) return []; const o = F0("cake", at(SHOW, doorX(3), 0.86 - 0.5 * (1 - smooth(g / 5)), DR.z - 0.42), 0.76, { glow: 1, mouth: "grin", mk: 1, brow: 1, happy: f > 487 ? 1 : 0 }); o.sq = ring(f, BEAT.d4 + 6, 0.12, 4, 0.8) + 0.03 * Math.sin(f * 0.5); o.roll = 0.05 * Math.sin(f * 0.27); return [o]; }
  if (id === 19) { // the audience: three square rows on both sides
    const u = whip(f, 689, 9, 0.03, 0.06), H = (i: number) => { const a = BEAT.flash + (i % 3) * 1.5, b = a + 10; return 0.2 * Math.abs(Math.sin(clamp01((f - a) / 10) * Math.PI)) + 0.14 * Math.abs(Math.sin(clamp01((f - b) / 8) * Math.PI)); };
    (["cheese", "carton", "mustard", "leftovers", "cake"] as FoodK[]).forEach((w, i) => { const a = AUD[w], sd = a[0] < 0.5 ? -1 : 1, o = F0(w, at(KITCH, a[0] + sd * 1.3 * (1 - u), a[1], a[2]), 0.42, { mouth: "grin", mk: 1, brow: 0.8, happy: f > BEAT.flash ? 1 : 0, hat: w === "mustard" ? 1 : 0, look: [-sd * 0.7, 0.2], turn: -sd * 0.3 }); o.hop = H(i); o.roll = 0.05 * Math.sin(f * 0.27 + i); if (w === "leftovers") { o.mouth = "flat"; o.happy = 0; o.lid = 0.5; } out.push(o); }); return out;
  }
  if (id === 20) {
    if (f < BEAT.shut2 + 1) { const o = innocent(F0("cheese", inFr([0, 0, 0.3]), STG.k), f); o.look = [-0.8, 0]; pant(o, f); return [o]; }
    if (f >= BEAT.reopen) { const o = innocent(F0("cheese", inFr([-0.02, 0, 0.3]), STG.k), f), g = f - BEAT.endF; o.hop = 0.5 * Math.max(0, -g - 1) / 4; o.sq = 0.1; o.eyeK = 0.85; o.cheek = 0.3; return [o]; }
    if (f < 748 || f > BEAT.gone + 6) return [];
    const D = danceAt(f), bye = BEAT.gone, pk = f >= BEAT.peak && f < BEAT.feels;
    (["cake", "leftovers", "carton", "mustard", "cheese"] as FoodK[]).forEach((w) => { const q = LAST[w], e = q.e, u = whip(f, e, 9, 0, 0.08), d = smooth((f - bye) / 5), o = F0(w, inFr(lerp3(q.from, q.to, clamp01(u))), STG.k, { mouth: "grin", mk: 1, brow: 0.9, look: [-0.85, 0], turn: -0.35, hat: w === "mustard" ? 1 : 0, glow: w === "cake" ? 1 : 0 });
      o.hop = 0.35 * Math.sin(clamp01((f - e) / 9) * Math.PI) * 0.5; if (pk) { o.hop += D.hop * 0.7; o.roll = D.roll * 0.8; o.sq += D.sq * 0.7; o.look = [0, 0]; o.turn = 0; o.happy = w === "leftovers" || f < 799 ? 0 : 1; } if (w === "leftovers") { o.mouth = "flat"; o.lid = 0.5; o.mk = 0.7; } if (w === "cake") { o.mouth = "smile"; o.lid = 0.12; }
      if (f >= BEAT.feels - 1) { o.eyeK = 1; o.pupil = 0.6; o.mouth = "wobble"; o.lid = 0; o.happy = 0; o.worry = 1; o.look = [-0.9, 0]; } if (d > 0) { o.p = inFr(lerp3(q.to, [q.to[0], w === "cheese" ? q.to[1] : -0.9, w === "cheese" ? q.to[2] : q.to[2]], d)); } out.push(o); }); return out;
  }
  return out;
};
/** the audience's places (kitchen metres) */
export const AUD: Record<FoodK, V3> = { cheese: [-0.3, 0.62, 0.08], carton: [-0.3, 1.02, -0.08], mustard: [1.36, 0.62, 0.08], leftovers: [1.36, 1.02, -0.08], cake: [1.36, 1.4, -0.22] };
export const AUDM: V3 = [-0.3, 1.4, -0.22];
/** THE LAST LAUGH: how each of them comes to the opening [from, to, when] (folk units) */
const LAST: Record<FoodK, { from: V3; to: V3; e: number }> = { cheese: { from: [-0.4, 0, 0.1], to: [-0.15, 0, 0.5], e: 752 }, mustard: { from: [0.9, 0, -0.1], to: [0.82, 0, 0.42], e: 764 }, leftovers: { from: [-0.4, -0.2, -0.3], to: [-0.36, 0.78, -0.3], e: 769 }, carton: { from: [1.1, -0.4, -0.3], to: [1.06, 0.78, -0.34], e: 772 }, cake: { from: [0.32, -0.4, -0.62], to: [0.32, 0.92, -0.6], e: BEAT.cakeOut } };
/** the crumb beside the Cheese (folk units): on / y / roll */
export const crumbAt = (f: number): { on: boolean; p: V3; r: number } => { const u = clamp01((f - BEAT.crumbFalls) / (BEAT.crumbLands - BEAT.crumbFalls)), b = f >= BEAT.crumbLands ? 0.1 * Math.abs(Math.sin((f - BEAT.crumbLands) * 0.75)) * Math.exp(-(f - BEAT.crumbLands) / 3) : 0; return { on: shotAt(f).id === 6 && f >= 153, p: [0.36 + 0.3 * u, f < BEAT.crumbFalls ? 0.74 : 0.74 * (1 - u * u) + b + 0.045 * u, 0.44], r: 1.4 * u }; };
/** did it GROW: s = the Cheese's size, y = its foot, k 0..1 how grown, crown, sq */
export const growAt = (f: number): { s: number; y: number; k: number; crown: number; sq: number } => {
  const an = 0.16 * smooth((f - BEAT.would) / 4) * (f < BEAT.grow ? 1 : 0), u = f < BEAT.grow ? 0 : f < BEAT.shrink ? smooth((f - BEAT.grow) / 6) : 1 - smooth((f - BEAT.shrink) / 6), k = u + (f >= BEAT.grow + 6 && f < BEAT.shrink ? 0.07 * Math.exp(-(f - BEAT.grow - 6) / 3) * Math.cos((f - BEAT.grow - 6) * 0.9) : 0), t = 0.14 * pop(f, BEAT.food, 5);
  return { s: 0.5 + t * 0.5 + 1.95 * k, y: 0.5 + 1.0 * k, k, crown: f < 205 ? 0 : f < BEAT.shrink ? clamp01((f - 209) / 8) : k, sq: -an + ring(f, BEAT.food + 1, 0.08, 4, 0.9) + (k > 0.9 ? 0.012 * Math.sin(f * 0.4) : 0) + ring(f, BEAT.crown, -0.05, 3, 1) };
};

// ================================================================ THE ARCHIVE ================================================================
export type Mole = { p: V3; s: number; hop: number; sq: number; look: [number, number]; lid: number; brow: number; mouth: "flat" | "smile" | "grin" | "o"; roll: number; happy: number; chief: boolean; turn: number };
export const molesAt = (f: number): Mole[] => {
  const id = shotAt(f).id; if (id !== 9 && id !== 10 && id !== 11 && id !== 19) return []; const m = (p: V3, s: number, chief: boolean): Mole => ({ p: at(ARCH, ...p), s, hop: 0, sq: 0.01 * Math.sin(f * 0.24 + p[0]), look: [0, 0], lid: 0.42, brow: 0, mouth: "flat", roll: 0, happy: 0, chief, turn: 0 });
  if (id === 19) { const u = whip(f, 689, 9, 0.03, 0.06), o = m([0, 0, 0], 0.42, true); o.p = at(KITCH, AUDM[0] - 1.3 * (1 - u), AUDM[1], AUDM[2]); o.lid = 0.1; o.mouth = "grin"; o.look = [0.6, 0.2]; o.hop = 0.18 * Math.abs(Math.sin(clamp01((f - 712) / 9) * Math.PI)); return [o]; }
  const o = m([0, DESK_Y, 0], 1, true);
  if (id === 9) { for (const c of BEAT.count) { o.sq += ring(f, c, -0.035, 2.5, 1.1); } o.look = [k1(f, [[275, 0.2], [279, 0.2], [282, -0.5], [297, -0.5], [303, 0], [331, 0]]), k1(f, [[275, 0.1], [280, 0.1], [283, -0.7], [297, -0.7], [303, 0], [331, 0]])]; o.lid = 0.4 + 0.55 * lidEnv(f, 300, 1.5, 1, 1.5) + 0.22 * smooth((f - BEAT.empty) / 4); o.brow = 0.8 * win(f, 292, 303, 2, 3); const s = smooth((f - BEAT.moleSigh) / 4); o.sq += 0.05 * win(f, 314, 320, 3, 2) - 0.07 * s; o.turn = k1(f, [[275, 0], [279, 0], [283, -0.3], [297, -0.3], [303, 0]]); o.roll = -0.035 * o.turn; return [o]; }
  if (id === 10) { const u = smooth((f - 334) / 4); o.lid = 0.62 * (1 - u); o.look = [0.55 * Math.sin((f - 337) * 0.2) * u, -0.95 * u + 0.5 * u * smooth((f - 352) / 10)]; o.brow = u; o.mouth = u > 0.5 ? "o" : "flat"; o.sq += 0.06 * u + ring(f, 336, 0.05, 4, 0.9); o.roll = 0.04 * Math.sin((f - 337) * 0.2) * u; return [o]; }
  const as: Mole[] = [m([-0.98, DESK_Y, -0.5], 0.72, false), m([0.98, DESK_Y, -0.5], 0.72, false)], all = [...as, o];
  all.forEach((q, i) => { const j = BEAT.jump + [2, 4, 0][i], per = 13; q.look = [-0.5 * Math.sign(q.p[0] - ARCH[0]), -0.8]; q.lid = 0.05; q.brow = 0.6; q.mouth = "o"; if (f >= BEAT.cake) { const g = f - j; q.mouth = "grin"; q.brow = 1; q.look = [0, 0]; q.happy = g > 2 ? 1 : 0; q.hop = g > 0 ? 0.3 * Math.abs(Math.sin((g / per) * Math.PI)) * Math.exp(-g / 60) : 0; q.sq = g > 0 ? 0.1 * Math.cos((g / per) * 2 * Math.PI + Math.PI) : -0.1 * smooth((f - BEAT.cake) / 2); q.roll = g > 0 ? 0.08 * Math.sin((g / per) * Math.PI) : 0; } else q.sq += 0.03 * Math.sin((f - 367) * 0.5); }); return all;
};
/** THE SHEET: the number on it, how it shakes */
export const COUNT = [12, 23, 34, 41, 46, 47];
export const sheetAt = (f: number): { n: number; hit: number; k: number } => { let i = -1; BEAT.count.forEach((c, j) => { if (f >= c) i = j; }); const e = i < 0 ? 0 : BEAT.count[i]; return { n: i < 0 ? 0 : COUNT[i], hit: i < 0 ? 0 : (i === 5 ? 1.5 : 1) * ring(f, e, 1, 3, 1.1), k: i < 0 ? 0 : 1 + (i === 5 ? 0.14 : 0.08) * Math.exp(-(f - e) / 2.5) }; };
/** THE GOLDEN SHEET: x, y of its middle (archive metres), rz (sway), ry = turned round (pi = its plain back), k = its light */
export const goldSheetAt = (f: number): { on: boolean; x: number; y: number; rz: number; ry: number; k: number } => {
  const id = shotAt(f).id; if (id === 10) { const u = clamp01((f - 333) / (BEAT.goldRest - 333)), v = 1 - Math.pow(1 - u, 1.6), a = (f - 337) * 0.2, d = 1 - 0.7 * smooth((f - 345) / 18); return { on: true, x: 0.16 * Math.sin(a) * d, y: 4.0 - 1.5 * v + 0.05 * Math.abs(Math.cos(a)), rz: -0.2 * Math.cos(a) * d, ry: Math.PI, k: 0.5 }; }
  if (id === 11) { const t = smooth((f - BEAT.turn) / (BEAT.cake - BEAT.turn)); return { on: true, x: 0.03 * Math.sin((f - 367) * 0.2) * (1 - t), y: 2.86 + 0.03 * Math.sin((f - 367) * 0.16) + 0.06 * Math.exp(-Math.max(0, f - BEAT.cake) / 4) * (f >= BEAT.cake ? 1 : 0), rz: 0.05 * Math.sin((f - 367) * 0.2) * (1 - t), ry: Math.PI * (1 - t), k: 0.5 + 0.5 * smooth((f - BEAT.cake + 1) / 2) }; }
  return { on: false, x: 0, y: 0, rz: 0, ry: 0, k: 0 };
};
/** the drawers of the archive wall slide out in a wave (m) (column i, row r) */
export const drawerAt = (f: number, i: number, r: number): number => (shotAt(f).id !== 11 ? 0 : 0.2 * Math.max(0, whip(f, BEAT.cake + 1 + Math.abs(i) * 1.6 + r * 0.8, 6, 0, 0.2)));

// ================================================================ THE GAME SHOW ================================================================
/** where BEAN is on the long stage (m) */
export const runX = (f: number): number => { const id = shotAt(f).id; if (id === 12) return doorX(0) + DR.p * (smooth((f - BEAT.run1) / 8) + smooth((f - BEAT.run2) / 8)); if (id === 13) return doorX(3) - 0.5; if (id === 14) { const g = f - 498; return doorX(4) - 0.7 + 0.11 * g + 0.0036 * g * g; } if (id === 15) return doorX(14) - 1.9 * Math.pow(1 - clamp01((f - 526) / 7), 2) + (DR.p * smooth((f - BEAT.gives) / 6)) + 0.06 * win(f, BEAT.tempt, BEAT.gives, 3, 2); return 0; };
/** door i: how far its leaf is up 0..1 */
export const showDoorAt = (f: number, i: number): number => {
  const id = shotAt(f).id, up = (e: number) => clamp01(whip(f, e, 5, 0, 0)) - 0.03 * Math.abs(ring(f, e + 5, 1, 2, 1)); if (id === 12) return i === 0 ? up(BEAT.d1 - 2) : i === 1 ? up(BEAT.d2 - 2) : i === 2 ? up(BEAT.d3 - 2) : 0;
  if (id === 13) return i === 3 ? (f < BEAT.d4 ? 0.025 * smooth((f - 471) / 3) + 0.008 * Math.sin(f * 1.6) * smooth((f - 471) / 3) : clamp01(whip(f, BEAT.d4 - 2, 6, 0, 0))) : 0; if (id === 14) return smooth((runX(f) - doorX(i) + 1.15) / 0.6); if (id === 15) return i <= 13 ? smooth((runX(f) - doorX(i) + 1.15) / 0.6) : i === 15 ? up(BEAT.d6 - 2) : 0; return 0;
};
/** its NOTHING board 0..1 (only when the leaf is all the way up) */
export const nothingAt = (f: number, i: number): number => { const id = shotAt(f).id, u = showDoorAt(f, i); if (id === 13) return 0; if (id === 12) return pop(f, ([BEAT.d1, BEAT.d2, BEAT.d3][i] ?? 999) + 1.5, 4) * (1 - smooth((f - ([BEAT.run1, BEAT.run2][i] ?? 999) - 3) / 3)); if (id === 15 && i === 15) return pop(f, BEAT.d6 + 2, 4); if (id === 15 && i >= 12) return 0; return id === 14 || id === 15 ? smooth((u - 0.9) / 0.1) : 0; };
/** the gold behind door i 0..1 */
export const showGoldAt = (f: number, i: number): number => (shotAt(f).id === 13 && i === 3 ? 0.4 * smooth((f - 470) / 4) + 0.6 * smooth((f - BEAT.d4) / 4) : 0);

// ================================================================ THE PHONE, THE STUDIO, THE LABELS ================================================================
/** the phone: on 0..1; its little door 0 shut .. 1 up; NOTHING 0..1; hop */
export const phoneAt = (f: number): { on: number; door: number; label: number; hop: number } => { const id = shotAt(f).id, D = (e: number, c: number) => clamp01(whip(f, e, 5, 0, 0)) * (1 - smooth((f - c) / 5)); if (id === 16) return { on: smooth((f - BEAT.phoneOn) / 3), door: 0, label: 0, hop: 0.05 * Math.abs(Math.sin(clamp01((f - BEAT.phoneOn) / 6) * Math.PI)) + 0.035 * Math.abs(Math.sin(clamp01((f - BEAT.keep + 1) / 5) * Math.PI)) }; if (id !== 17) return { on: 0, door: 0, label: 0, hop: 0 };
  const l = f < BEAT.close1 ? pop(f, BEAT.phone1, 4) * (1 - smooth((f - BEAT.close1 + 3) / 3)) : pop(f, BEAT.phone2, 4); return { on: 1, door: D(BEAT.door1, BEAT.close1) + D(BEAT.door2, 999), label: l, hop: 0.03 * Math.abs(Math.sin(clamp01((f - BEAT.phone1) / 5) * Math.PI)) + 0.03 * Math.abs(Math.sin(clamp01((f - BEAT.phone2) / 5) * Math.PI)) }; };
/** the studio: 0..1 the rows slide in; the sign's pop; the lamps */
export const studioAt = (f: number): { on: boolean; rows: number; sign: number; hot: number } => ({ on: shotAt(f).id === 19, rows: whip(f, 689, 9, 0.03, 0.06), sign: shotAt(f).id === 19 ? pop(f, BEAT.sign, 6) : 0, hot: 0.25 + 0.75 * smooth((f - BEAT.flash) / 2) });

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = [...FOLKS];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "car" | "head" => "all";
export const inShot = (id: number): Who[] => ([4, 6, 9, 10, 11].includes(id) ? [] : ["bean"]);
/** where BEAN stands in the kitchen when he looks over / into it from the front */
export const FRONT: V3 = [0.06, 0, 0.35];
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (_w: Who, f: number): V3 | undefined => {
  const s = shotAt(f), id = s.id; if (!inShot(id).length) return undefined; const O = originOf(s.place);
  if (id === 2) return [...FRONT]; if (id === 5) return at(O, 0, 0, -1.05); if (id === 7) return at(O, -0.5, 0, 0); if (s.place === "show") return at(O, runX(f), 0, 0); if (s.place === "bed") return at(O, id === 16 ? -0.36 : -0.34, 0, 0); if (id === 19) return at(O, STG.x, 0, 0.12); return [...O];
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [{ w: "bean", f: 483, h: 0.1, n: 8, an: 2, sq: 0.1 }];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0, id: "DOOROPENS", in: [1] }, { f: BEAT.doorOpen, kick: 0.3, id: "doorstop", in: [1] }, { f: BEAT.nothing, kick: 0.9, id: "NOTHING", in: [2] }, { f: BEAT.shut, kick: 1.3, id: "CLONK", in: [3] },
  { f: BEAT.party, kick: 1.0, id: "PARTY", in: [4] }, { f: 107, kick: 0.5, id: "folkland", in: [4] }, { f: BEAT.beat1, kick: 0.5, id: "danceland", in: [4] }, { f: BEAT.lightGap, kick: 0.6, id: "LIGHTGAP", in: [4] }, { f: BEAT.hidden, kick: 0.4, id: "cheeselands", in: [4] },
  { f: BEAT.open2Done, kick: 0.3, id: "doorstop2", in: [5] }, { f: BEAT.again, kick: 0.7, id: "AGAIN", in: [6] }, { f: BEAT.crumbLands, kick: 0.25, id: "crumb", in: [6] },
  { f: BEAT.food, kick: 0.3, id: "food", in: [7] }, { f: BEAT.grow + 4, kick: 1.5, id: "GROW", in: [7] }, { f: BEAT.crown, kick: 0.7, id: "CROWN", in: [7] }, { f: BEAT.shrink, kick: 0.5, id: "shrink", in: [7] },
  { f: BEAT.dim1, kick: 0.2, id: "dim", in: [8] }, { f: BEAT.dim2, kick: 0.5, id: "LIGHTOUT", in: [8] }, { f: BEAT.clock, kick: 0.4, id: "CLOCK", in: [8] },
  ...BEAT.count.map((f, i) => ({ f, kick: i === 5 ? 1.2 : 0.35, id: i === 5 ? "FORTYSEVEN" : "count" + (i + 1), in: [9] })), { f: BEAT.goldIn, kick: 0, id: "goldsheet", in: [10] }, { f: BEAT.turn, kick: 0.2, id: "sheetturns", in: [11] }, { f: BEAT.cake, kick: 1.5, id: "CAKE", in: [11] },
  { f: BEAT.d1, kick: 0.8, id: "NOTHING1", in: [12] }, { f: BEAT.d2, kick: 0.8, id: "NOTHING2", in: [12] }, { f: BEAT.d3, kick: 0.8, id: "NOTHING3", in: [12] }, { f: BEAT.d4, kick: 0.5, id: "golddoor", in: [13] }, { f: BEAT.cake4, kick: 1.5, id: "CAKE2", in: [13] }, { f: BEAT.stop, kick: 1.0, id: "STOP", in: [15] }, { f: BEAT.d6, kick: 1.0, id: "NOTHING4", in: [15] },
  { f: BEAT.phoneOn, kick: 0.3, id: "PHONEON", in: [16] }, { f: BEAT.phone1, kick: 0.6, id: "PHONENOTHING1", in: [17] }, { f: BEAT.phone2, kick: 0.7, id: "PHONENOTHING2", in: [17] },
  { f: 698, kick: 0.5, id: "rowsin", in: [19] }, { f: BEAT.sign + 2, kick: 0.9, id: "SIGN", in: [19] }, { f: BEAT.flash, kick: 1.3, id: "SIGNFLASH", in: [19] }, { f: BEAT.shut2, kick: 0.9, id: "CLONK2", in: [20] }, { f: BEAT.cakeOut + 5, kick: 0.4, id: "CAKEOUT", in: [20] }, { f: BEAT.slam, kick: 1.1, id: "SLAM", in: [20] }, { f: BEAT.reopen, kick: 0.2, id: "REOPEN", in: [20] },
];
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how blue a figure is (0 = in the light .. 1) and how much gold falls on it from the right */
export const shadeOf = (_w: Who, f: number): number => { const s = shotAt(f); return s.place === "kitchen" && s.id !== 19 ? 0.3 * (1 - goldAt(f)) : s.place === "pov" ? 0.3 * (1 - smooth(doorAt(f) / 60)) : s.place === "bed" ? 0.26 : s.place === "dream" ? 0.06 : 0; };
export const warmOf = (_w: Who, f: number): number => { const s = shotAt(f); return s.place === "kitchen" && s.id !== 19 ? goldAt(f) : s.place === "pov" ? smooth(doorAt(f) / 60) : s.id === 13 ? showGoldAt(f, 3) : 0; };
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
/** see yo: p = base (world); hop (m up); sq (squash); lean (rad, + = screen-right); turn (-1..1); tilt; lids; look; brow; mouth + mk; blush; happy; pitch; neck, shrug; bend; aR / aL arms [out, up]; lR / lL legs [out, up]; spin = turning round himself (rad); worry; eyeK; pupil; wet */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatch: number; hush: number; hatY: number; hatX: number; hatR: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatch: 0, hush: 0, hatY: 0, hatX: 0, hatR: 0, ...o });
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
/** running on short legs: each foot up and out in turn, the whole body bounces */
const run = (o: Pose, f: number, k: number, rate = 0.75) => { const a = f * rate, s = Math.sin(a); o.lR = [0.05 * Math.cos(a) * k, 0.13 * Math.max(0, s) * k]; o.lL = [0.05 * Math.cos(a) * k, 0.13 * Math.max(0, -s) * k]; o.hop += 0.03 * Math.abs(Math.cos(a)) * k; o.aR = [0.02 * k, 0.03 * s * k]; o.aL = [0.02 * k, -0.03 * s * k]; };
const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.sq = 0.006 * Math.sin(f * 0.273);
  if (id === 1) { // hopeful: gold on his face ... he looks everywhere ... nothing
    const g = Math.exp(-f / 7), n = smooth((f - 28) / 4); o.turn = 0.42; o.look = [T(f, [[0, 0.85], [20, 0.85], [23, 0.8], [27, 0.8], [30, 0.85]]), T(f, [[0, 0], [15, 0], [18, -0.8], [22, -0.8], [25, 0.75], [28, 0.75], [31, 0]])]; o.eyeK = 0.55 + 0.35 * g - 0.3 * n; o.wet = 1 - n; o.pupil = 1.18 - 0.2 * n; o.brow = 12 - 5 * n; o.worry = 8 * n; o.mouth = n > 0.5 ? "flat" : "grin"; o.mk = 0.95 + 0.2 * g; o.sq += 0.05 * g * Math.cos(f * 0.7) - 0.035 * n; o.blush = 1.2; o.pitch = -0.1 * g; o.tilt = 0.05 * Math.sin(f * 0.3) * (1 - n) + 0.05 * n; o.shrug = 0.02 * (1 - n); return o; }
  if (id === 2) { o.spin = Math.PI; o.tilt = 0.09 * smooth((f - 42) / 5) - 0.17 * smooth((f - 51) / 6); o.sq += ring(f, 40, 0.05, 4, 1); return o; }
  if (id === 3) { const s = smooth((f - BEAT.shut) / 3), l = win(f, 66, 82, 5, 3); o.turn = T(f, [[62, 0.4], [80, 0.4], [86, 0.05]]); o.look = [T(f, [[62, 0.75], [81, 0.75], [86, 0]]), T(f, [[62, 0.2], [80, 0], [86, 0.05]])]; lids(o, 0.4 + 0.12 * s); o.mouth = "flat"; o.mk = 0.9; o.lean = 0.07 * l; o.brow = -1 + 5 * win(f, 82, 86, 1, 3); o.sq += -0.05 * s + ring(f, BEAT.shut, 0.06, 3, 1.1); o.neck = -0.01 * s; o.eyeK = 0.3 * win(f, 81, 86, 1, 3); if (f >= 82 && f < 85) lids(o, 0); return o; }
  if (id === 5) { const g = f - 138, k = smooth(g / 4); o.mouth = "grin"; o.mk = 1.1; o.wet = 1; o.eyeK = 0.7 + 0.3 * Math.exp(-Math.max(0, g) / 6); o.pupil = 1.2; o.brow = 13; o.blush = 1.3; o.sq += 0.05 * k * Math.exp(-g / 7) + 0.014 * Math.sin(f * 0.8); o.tilt = 0.06 * Math.sin(f * 0.34); o.look = [T(f, [[136, 0], [143, 0], [145, -0.6], [148, -0.6], [150, 0.5]]), 0.12]; o.pitch = 0.1; o.shrug = 0.03; return o; }
  if (id === 7) { const g = f >= BEAT.grow, b = smooth((f - BEAT.grow) / 5) * (1 - smooth((f - BEAT.shrink - 1) / 4)); o.turn = 0.36; o.look = [0.8, -0.1 - 0.85 * b]; o.pitch = -0.32 * b; o.mouth = g ? "o" : f > BEAT.food ? "grin" : "smile"; o.mk = 0.9; o.eyeK = 0.3 + 0.7 * b; o.pupil = 1 - 0.25 * b; o.brow = 7 + 8 * b; o.wet = 0.6; o.sq += 0.02 * Math.sin(f * 0.55) * (1 - b) - 0.05 * win(f, 202, 208, 3, 1) + ring(f, BEAT.grow + 3, 0.06, 4, 0.9); o.lean = -0.07 * b; o.tilt = -0.06 * b; o.blush = 1.2; return o; }
  if (id === 8) { const d = smooth((f - BEAT.dim2) / 2), t = smooth((f - 256) / 6); o.turn = 0.4 * (1 - t); o.look = [0.75 * (1 - t), T(f, [[232, 0], [241, 0], [243, -0.7], [251, -0.7], [255, 0]])]; o.mouth = d > 0.5 ? "wobble" : "flat"; o.mk = 0.9; lids(o, f < 245 ? 0.36 : lidEnv(f, 258, 1, 1, 1)); o.eyeK = f < 245 ? 0 : 0.35 + 0.35 * d; o.pupil = 1 - 0.3 * d; o.brow = f < 245 ? 0 : 9; o.worry = 9 * d; o.sq += ring(f, BEAT.dim1, 0.04, 3, 1) + ring(f, BEAT.dim2, 0.06, 3, 1) - 0.03 * d; o.shrug = 0.035 * d; o.neck = -0.015 * d; return o; }
  if (id === 12) { // door ... nothing; next!
    const mv = win(f, BEAT.run1 - 1, BEAT.run1 + 9, 1, 2) + win(f, BEAT.run2 - 1, BEAT.run2 + 9, 1, 2), seen = [BEAT.d1, BEAT.d2, BEAT.d3].map((e, i) => win(f, e + 1, [BEAT.run1 - 1, BEAT.run2 - 1, 999][i], 2, 2)).reduce((a, b) => a + b, 0), hope = 1 - seen; o.turn = 0.32 * mv; o.look = [0.6 * mv, -0.55 * (1 - mv)]; o.mouth = seen > 0.5 ? "flat" : "grin"; o.mk = 1; o.brow = 11 * hope + 2; o.worry = 8 * seen; o.eyeK = 0.4 * hope; o.sq += -0.05 * seen + 0.03 * hope * Math.abs(Math.sin(f * 0.7)); lids(o, 0.3 * seen); o.lean = 0.1 * mv; run(o, f, mv, 0.95); if (f > 463) { o.look = [0, 0]; lids(o, 0.45); } return o; }
  if (id === 13) { o.spin = Math.PI; o.sq += -0.05 * win(f, 470, 478, 4, 1) + 0.03 * Math.sin(f * 1.4) * win(f, 470, 478, 3, 1); o.tilt = 0.05 * Math.sin(f * 0.5); return o; }
  if (id === 14) { const g = f - 498; o.turn = 0.4; o.look = [0.85, -0.1]; o.mouth = "grin"; o.mk = 1.1; o.eyeK = 0.6 + 0.4 * (g / 30); o.pupil = 1 - 0.3 * (g / 30); o.brow = 11; o.lean = 0.1 + 0.05 * (g / 30); run(o, f, 1, 0.95 + 0.012 * g); o.wind = -1; o.blow = 0.75; o.fl = f * 0.8; o.blush = 1.4; return o; }
  if (id === 15) { const st = f - BEAT.stop, br = Math.exp(-Math.max(0, st) / 4), go = win(f, BEAT.gives - 1, BEAT.gives + 7, 1, 2), n = smooth((f - BEAT.sag) / 4); o.lean = -0.14 * br + 0.1 * go; o.turn = T(f, [[528, 0.36], [532, 0], [539, 0], [543, 0.34], [552, 0.2], [556, 0]]); o.look = [T(f, [[528, 0.6], [532, 0], [537, 0], [539, 0.9], [553, 0.7], [557, 0]]), T(f, [[546, 0], [551, -0.6], [555, -0.6], [558, 0]])]; o.mouth = f < 532 ? "wobble" : f < 540 ? "smile" : f < 552 ? "crook" : "flat"; o.mk = 1; o.happy = f >= 533 && f < 538 ? 1 : 0; o.brow = f < 539 ? 5 : 9; o.worry = f >= 539 && f < 552 ? 11 : 0; o.eyeK = 0.5 * win(f, 539, 555, 2, 3); o.sq += -0.09 * br + 0.03 * Math.sin(f * 1.9) * win(f, 539, 546, 2, 1) + ring(f, BEAT.d6, 0.05, 3, 1) - 0.055 * n; run(o, f, go, 1.05); if (st < 5) run(o, f, 0.4 * br, 0.9); lids(o, 0.5 * n); o.blush = 1.4; o.cheek = 0.4 * win(f, 532, 539, 2, 2); return o; }
  if (id === 16) { const s = smooth((f - BEAT.beanSees) / 3), k = f >= BEAT.keep; o.turn = T(f, [[566, 0], [588, 0], [594, 0.38]]); lids(o, s < 0.5 ? 0.62 - 0.5 * win(f, 577, 582, 1, 3) : k ? 0 : 0.12); o.look = [T(f, [[566, 0], [580, 0], [583, 0.95], [586, 0], [588, 0], [591, 0.95]]), T(f, [[566, 0.1], [604, 0.1]])]; o.mouth = s > 0.5 ? "crook" : "flat"; o.mk = 0.9; o.brow = 3 + 6 * s; o.bR = 5 * s; o.sq += 0.018 * Math.sin(f * 0.2) - 0.02; o.lean = 0.06 * s; o.eyeK = 0.35 * s; return o; }
  if (id === 17) { const a = smooth((f - 612) / 3) * (1 - smooth((f - 622) / 3)), b = smooth((f - 634) / 3); o.turn = 0.4; o.look = [0.85, 0.05]; o.eyeK = 0.55 * Math.max(a, b) + 0.1; o.mouth = f > 617 && f < 627 ? "flat" : f > 639 ? "flat" : "smile"; o.mk = 1; o.brow = 8 - 6 * smooth((f - 641) / 5) + (f > 617 && f < 627 ? -4 : 0); lids(o, Math.max(lidEnv(f, 626, 1, 1, 1), 0.52 * smooth((f - 641) / 4))); if (f > 645) o.look = [T(f, [[645, 0.85], [648, 0]]), 0]; o.turn = T(f, [[644, 0.4], [650, 0.08]]); o.sq += -0.04 * smooth((f - 641) / 5) + 0.012 * Math.sin(f * 0.5); o.lean = 0.05 * (1 - smooth((f - 641) / 5)); return o; }
  if (id === 18) { const w = win(f, BEAT.shake - 1, 684, 3, 4), s = Math.sin((f - BEAT.shake) * 0.62); o.turn = 0.38 * (1 - w) + 0.34 * s * w; o.look = [0.75 * (1 - w) + 0.15 * w, T(f, [[653, 0], [656, 0], [658, -0.6], [661, 0.5], [663, 0]])]; o.mouth = w > 0.3 ? "crook" : "flat"; o.mk = 0.9; o.brow = 4 + 4 * w; lids(o, 0.3 + 0.2 * w); o.sq += 0.01 * Math.sin(f * 0.4); o.shrug = 0.03 * win(f, 676, 688, 3, 3); return o; }
  if (id === 19) { const s = f >= BEAT.sign, h = f >= BEAT.flash; o.look = [T(f, [[689, 0], [692, -0.9], [695, 0.9], [699, 0.6], [702, 0]]), T(f, [[699, 0], [702, -0.95], [707, -0.95], [710, 0]])]; o.eyeK = h ? 0.2 : 0.85; o.pupil = h ? 1.05 : 0.7; o.mouth = h ? "grin" : s ? "o" : "wobble"; o.mk = h ? 1.15 : 0.6; o.brow = 12; o.pitch = s && !h ? -0.22 : -0.04; o.sq += ring(f, BEAT.flash, 0.1, 4, 0.9) + ring(f, 690, 0.05, 3, 1) + (h ? 0.02 * Math.sin(f * 0.55) : 0); o.happy = f > 716 ? 1 : 0; o.blush = 1.4; o.shrug = h ? 0 : 0.03; o.tilt = h ? 0.06 * Math.sin((f - 708) * 0.3) : 0; return o; }
  if (id === 20) { // satisfied ... something is behind him ... spins round and opens
    const st = smooth((f - BEAT.turnsToUs) / 5), fe = f >= BEAT.feels, sp = smooth((f - BEAT.spin) / 9), e = smooth((f - 821) / 7);
    o.turn = f < BEAT.spin ? 0.4 * (1 - st) + (fe ? 0.24 * smooth((f - BEAT.feels) / 3) : 0) : 0.24 + 0.18 * sp; o.lean = 0.07 * win(f, 728, 738, 3, 4); o.look = [T(f, [[728, 0.75], [735, 0.75], [740, 0], [770, 0], [772, -0.5], [778, -0.5], [780, 0], [BEAT.feels - 1, 0], [BEAT.feels + 2, 0.95], [828, 0.85]]), 0]; o.brow = 5 + 4 * win(f, 738, 746, 2, 4) + (fe ? 7 : 0); o.mouth = f < 738 ? "flat" : fe && f < 818 ? "purse" : f >= 818 ? "grin" : "smile"; o.mk = f >= 818 ? 0.95 + 0.2 * e : 1; lids(o, fe ? 0 : Math.max(0.3 * st, lidEnv(f, 748, 1.5, 1, 1.5), lidEnv(f, 788, 1.5, 1, 1.5))); o.happy = f >= 794 && f < 803 ? 1 : 0; o.cheek = 0.25 * st * (fe ? 0 : 1);
    o.sq += 0.045 * win(f, 740, 752, 4, 6) + 0.012 * Math.sin((f - 740) * 0.27) * st + ring(f, BEAT.shut2, 0.05, 3, 1.1) + (fe ? ring(f, BEAT.slam, 0.07, 3, 1.1) : 0) + 0.05 * e; o.tilt = -0.05 * st * (1 - smooth((f - 806) / 4)) * Math.cos((f - 740) * 0.09); o.eyeK = fe ? 0.45 + 0.45 * e : 0; o.wet = e; o.pupil = 1 + 0.18 * e; o.blush = 1 + 0.2 * st; o.shrug = 0.02 * e; o.pitch = -0.1 * e; if (f >= BEAT.spin && f < 823) o.hop = 0.05 * Math.sin(clamp01((f - BEAT.spin) / 8) * Math.PI); o.brow = f >= 818 ? 12 + 5 * e : o.brow; return o; }
  return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [600, 672, 762] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = beanAct(f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.2, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.054];
export const BUB_WIN: [number, number] = [BEAT.bubble - 4, BEAT.tell], TELL_WIN: [number, number] = [BEAT.tell - 3, BEAT.labelsOff + 2];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], BEAT.bubble + 4, BEAT.labelsOff - 5, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, BEAT.tell + 4, BEAT.labelsOff - 3, 4), bob: f > 769 && f < 792 ? Math.abs(Math.sin(((f - 769) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const FI_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  berry: "#d8285a", berryDk: "#8e1448", cream: "#ffeccb", mint: "#a8f0d8", mintDk: "#3a9a9a", ice: "#e4f6ff", iceDk: "#8ab8ec", gold: "#ffcf3a", goldDk: "#e08a1c", turq: "#17b8b4", turqDk: "#0c6e8a", plum: "#5a2a8a", navy: "#26357e",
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
const K = (x: number, y = 0, z = 0): V3 => [x, y, z], I = (x: number, y = 0, z = 0): V3 => at(IN, x, y, z), A = (x: number, y = 0, z = 0): V3 => at(ARCH, x, y, z);
/** the camera of the hook = the end of the film: BEAN left, the open fridge right */
const CAM1 = (f: number, w: number, ease?: CK["ease"]) => FR(f, K(0), w, 0.47, 40, 0, { cy: 1.08, sx: -0.232, ease });
const track = (a: number, b: number, w: number, fy: number, o: { yaw?: number; cy?: number; sx?: number }, lead = 0): CK[] => { const out: CK[] = []; for (let f = a; f <= b; f += 1) { const q = Math.min(f, b - 0.001); let x = 0; for (let i = 0; i < 4; i++) x += runX(Math.max(a, q - i)) / 4; out.push(FR(f, at(SHOW, x + lead, 0, 0), w, fy, 40, o.yaw ?? 0, { cy: o.cy, sx: o.sx, ease: "lin" })); } return out; };
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.2), CAM1(40, 1.16, "push")],
  2: [FR(40, FRONT, 1.04, 0.52, 40, 0, { cy: 1.3, sx: -0.42 }), FR(62, FRONT, 0.98, 0.52, 40, 0, { cy: 1.3, sx: -0.44, ease: "push" })],
  3: [FR(62, K(0), 1.5, 0.46, 40, -7, { cy: 1.0, sx: -0.26 }), FR(91, K(0), 1.44, 0.46, 40, -7, { cy: 1.0, sx: -0.26, ease: "push" })],
  4: [FR(91, I(0), 2.5, 0.6, 40, 0, { hy: 0.4, cy: 0.75 }), FR(98, I(0), 2.45, 0.6, 40, 0, { hy: 0.4, cy: 0.75, ease: "lin" }), FR(106, I(0), 2.98, 0.6, 40, 0, { hy: 0.4, cy: 0.75 }), FR(136, I(0), 2.86, 0.6, 40, 0, { hy: 0.4, cy: 0.75, ease: "lin" })],
  5: [FR(136, at(POV, 0, 0, -1.05), 1.1, 0.425, 40, 0, { cy: 1.15 }), FR(153, at(POV, 0, 0, -1.05), 1.02, 0.425, 40, 0, { cy: 1.15, ease: "push" })],
  6: [FR(153, I(0.1), 1.86, 0.465, 40, -6, { hy: 0.38, cy: 0.6 }), FR(173, I(0.1), 1.78, 0.465, 40, -6, { hy: 0.38, cy: 0.6, ease: "push" })],
  7: [FR(173, at(DREAM, -0.07, 0, 0), 1.5, 0.46, 40, 0, { cy: 1.1 }), FR(207, at(DREAM, -0.07, 0, 0), 1.44, 0.46, 40, 0, { cy: 1.1, ease: "push" }), FR(215, at(DREAM, 0.17, 0, 0), 2.45, 0.59, 40, 0, { cy: 1.0, ease: "hit" }), FR(226, at(DREAM, 0.17, 0, 0), 2.4, 0.59, 40, 0, { cy: 1.0, ease: "lin" }), FR(232, at(DREAM, -0.07, 0, 0), 1.55, 0.46, 40, 0, { cy: 1.1 })],
  8: [FR(232, K(0), 1.5, 0.49, 40, 11, { cy: 1.2, sx: -0.22 }), FR(269, K(0), 1.42, 0.49, 40, 11, { cy: 1.2, sx: -0.22, ease: "push" }), FR(275, K(0), 1.12, 0.48, 40, 7, { cy: 1.25, sx: -0.12, ease: "dive" })],
  9: [FR(275, A(0, DESK_Y), 2.2, 0.57, 40, 0, { hy: 0.5, cy: 0.75 }), FR(331, A(0, DESK_Y), 2.04, 0.57, 40, 0, { hy: 0.5, cy: 0.75, ease: "push" })],
  10: [FR(331, A(0, DESK_Y), 2.0, 0.575, 40, 14, { hy: 0.5, cy: 0.3 }), FR(367, A(0, DESK_Y), 1.94, 0.575, 40, 14, { hy: 0.5, cy: 0.3, ease: "push" })],
  11: [FR(367, A(0, DESK_Y), 2.9, 0.63, 40, 0, { hy: 0.5, cy: 0.9 }), FR(421, A(0, DESK_Y), 2.72, 0.63, 40, 0, { hy: 0.5, cy: 0.9, ease: "push" })],
  12: track(421, 469, 2.05, 0.365, { cy: 1.25 }),
  13: [FR(469, at(SHOW, 3 * DR.p - 0.5, 0, 0), 1.14, 0.56, 40, 0, { cy: 1.35, sx: -0.46 }), FR(498, at(SHOW, 3 * DR.p - 0.5, 0, 0), 1.08, 0.56, 40, 0, { cy: 1.35, sx: -0.48, ease: "push" })],
  14: track(498, 528, 2.35, 0.41, { yaw: 17, cy: 1.15, sx: -0.1 }),
  15: track(528, 566, 2.0, 0.355, { yaw: -9, cy: 1.0 }),
  16: [FR(566, at(BED, 0.02, 0, 0), 1.48, 0.46, 40, 0, { cy: 1.15 }), FR(610, at(BED, 0.02, 0, 0), 1.42, 0.46, 40, 0, { cy: 1.15, ease: "push" })],
  17: [FR(610, at(BED, 0.07, 0, 0), 1.34, 0.45, 40, -7, { cy: 1.2 }), FR(653, at(BED, 0.07, 0, 0), 1.28, 0.45, 40, -7, { cy: 1.2, ease: "push" })],
  18: [FR(653, K(0), 1.34, 0.45, 40, -7, { cy: 1.1, sx: -0.24 }), FR(689, K(0), 1.28, 0.45, 40, -7, { cy: 1.1, sx: -0.24, ease: "push" })],
  19: [FR(689, K(STG.x, 0, 0.12), 2.24, 0.55, 40, 0, { cy: 1.1 }), FR(728, K(STG.x, 0, 0.12), 2.12, 0.55, 40, 0, { cy: 1.1, ease: "push" })],
  20: [CAM1(728, 1.56), CAM1(812, 1.5, "push"), CAM1(828, 1.2, "in")],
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
export const rollAt = (_f: number): number => 0;
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1], O = originOf(s.place); return { cInf: 0, focus: at(O, 0, 1.2, 0), grade: s.place === "in" || f < 0 ? 0.6 : 0.66 }; };
