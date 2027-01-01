// "If the sun disappeared" (SunoffShort). Bean Stories short, timed to words.ts. TOTAL 648 frames (21.6 s); the mix is exactly MIX_SAMPLES = 1036800 samples at 48 kHz.
//
// THE PICTURE IDEA: THE SUN SNEAKS OFF, AND SUNSHINE IS JUST OLD POST. THE SUN = a cheeky holidaymaker, a broad warm disc with flat square rays and a tiny straw hat; SUNSHINE = golden postcards that need eight minutes for the trip; BEAN = a lunch
//   guest in a square visor cap; THE CROCODILE = tans on the lunch table, always one second too long. Where the sun hung, a pale clean patch is left in the sky (like a picture taken off a wall).
//   THE LOOP: the sun stands quietly beside BEAN and stares at his own empty place; BEAN's eyes wander over; the sun smiles innocently = frame 0, already on tiptoe.
// ONE TABLE: SHOTS / CUTS / BEAT, sunAt, crocAt, postsAt, earthAt, sandAt, housesAt, boardsAt, patchAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/sunoff/cues.mjs [out.json]`.
// SAFETY + gates: projects/sunoff-short/SUNOFF_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 648;
export const MIX_SAMPLES = 1036800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["NO SUN FOR", false]], 102], [[["8 MINUTES?!", true]], 112]];
export const HOOK_OUT = 90, HOOK_TOP = 0.108, HOOK_X = 0.5, HOOK_BACK = 641;
export const HOOK_PULSE = [WF.now];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 648 frames = 54 beats of 12 frames (150 bpm); beat k starts at sample k * 19200 */
export const BEATS = 54, LOOP_N = 27;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  lookL: 3, lookR: 10, caught: 17, relax: 26, tip: [28, 33, 38] as const, plop: WF.now, hatGo: 53, hatOut: 59,
  board8: WF.eight + 3,
  pan0: 120, pan1: 158, way: WF.way,
  shades: 187, flip0: WF.tanning, flip1: 208,
  wave: [221, 227, 233] as const,
  sign: WF.nothing,
  cardIn: 301, cardLand: 313, click: WF.click, blink7: 334,
  lights: [345, 347, 349, 351, 353, 355, 357, 359, 361, 363, 365, 367] as const, clock: 364, mask: 372, napkin: 379, bed: WF.lunch,
  piles: [411, 422, 433] as const, newIn: WF.now2, stamp: WF.old, sag: 497,
  pull0: 516, pull1: 546, up: 519,
  crocIn: 563, look12: 571,
  eight: 589, wave13: [590, 592, 594] as const,
  tick: 623, bubble: 622, wander: 629, freeze: 634, innocent: 638, bubbleOff: 642, endF: TOTAL,
} as const;

export type Look = "day" | "gold" | "space" | "night" | "hall";
export type Place = "terrace" | "rev" | "route" | "tan" | "earth" | "orbit" | "click" | "night" | "post" | "stamp" | "there" | "tell" | "eight";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 61, "day", "terrace"),        // If the SUN disappeared right NOW...: he tiptoes off behind BEAN's back, plop
  S(2, 61, 115, "day", "rev"),          // you would not notice for EIGHT MINUTES!: the other way round: they tan on
  S(3, 115, 176, "space", "route"),     // Its last light is still on the WAY!: along the post route to the last card
  S(4, 176, 214, "gold", "tan"),        // So you keep TANNING...
  S(5, 214, 242, "space", "earth"),     // and Earth keeps ...
  S(6, 242, 300, "space", "orbit"),     // circling around... NOTHING!
  S(7, 300, 344, "day", "click"),       // And then... CLICK!
  S(8, 344, 402, "night", "night"),     // Night! In the middle of LUNCH!
  S(9, 402, 463, "hall", "post"),       // Because the sunshine you see NOW...
  S(10, 463, 509, "hall", "stamp"),     // is already eight minutes OLD!
  S(11, 509, 555, "day", "there"),      // So is the sun still THERE?
  S(12, 555, 580, "gold", "tell"),      // I will tell you...
  S(13, 580, 616, "day", "eight"),      // in eight MINUTES!
  S(14, 616, TOTAL, "day", "terrace"),  // THE LAST LAUGH = frame 0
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
/** the height of the top edge of the table (m) */
export const TY = 0.583;
const PN: Place[] = ["terrace", "rev", "route", "tan", "earth", "orbit", "click", "night", "post", "stamp", "there", "tell", "eight"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 400, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
const T = k1;
/** the film's own clock over the loop: the last frames lead into the first */
export const loopG = (f: number) => (f >= 616 ? f - TOTAL : f);
const sn = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
/** the width (m) every set is laid out for: a picture part given in parts of the frame [x 0..1, y 0..1 from the top] at depth z -> the place's own metres + the width of the frame there */
export const SETW: Record<Place, number> = { terrace: 1.3, rev: 1.58, route: 2.1, tan: 1.34, earth: 1.5, orbit: 2.2, click: 1.6, night: 1.5, post: 1.5, stamp: 1.3, there: 2.05, tell: 1.34, eight: 1.95 };
export const layAt = (p: Place, z: number, xf: number, yf: number): { x: number; y: number; w: number; h: number } => { const H = SETW[p] / 0.5625, d = H / (2 * Math.tan(Math.PI / 9)), hz = (H * (d - z)) / d; return { x: (xf - 0.5) * hz * 0.5625, y: TY + 0.235 * H + (0.5 - yf) * hz, w: hz * 0.5625, h: hz }; };

// ================================================================ THE LIGHT ================================================================
/** how far it is night 0..1: one single hit on CLICK */
export const nightAt = (f: number): number => { const id = shotAt(f).id; return id === 8 ? 1 : id === 7 ? clamp01((f - BEAT.click + 1) / 1.5) : 0; };
/** how the light of a place changes: [the second sky 0..1, colour gain r, g, b of the land] */
export const moodAt = (f: number): [number, number, number, number] => { const k = nightAt(f); return [k, 1 - 0.64 * k, 1 - 0.62 * k, 1 - 0.12 * k]; };

// ================================================================ THE SUN ================================================================
/** p = his middle, s = the radius of the disc; hat: [lifted (m / s), turned] or null; feet: lifted (radii) */
export type Sun = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lL: number; lR: number; bL: number; bR: number; mouth: "grin" | "o" | "wobble" | "flat" | "smile" | "smug" | "purse"; ph: number; blush: number; feet: [number, number]; hat: [number, number] | null };
/** his own place in the sky over the terrace (frame 0) */
export const SUN0: V3 = [0.3, 1.33, -0.15];
export const SUNR = 0.243;
export const sunAt = (f: number): Sun | null => {
  const id = shotAt(f).id; if (id !== 1 && id !== 14) return null; const g = loopG(f), B = BEAT, pl: Place = "terrace"; if (g >= B.plop + 2.5) return null;
  const I = B.innocent - TOTAL, Fz = B.freeze - TOTAL, away = T(g, [[27, 0], [32, 0.3], [34, 0.3], [38, 0.68], [40, 0.68], [42, 1]]), s = SUNR * (1 - 0.17 * away), tip = (q: number) => Math.max(0, Math.sin(clamp01((g - q) / 5) * Math.PI));
  // (the first sneaky step is already in the air on frame 0)
  const st0 = T(g, [[-6, 0], [0, 1], [6, 0]]), o: Sun = { p: at0(pl, SUN0[0] + 0.07 * away + 0.012 * st0, SUN0[1] + 0.02 * away + 0.014 * st0, SUN0[2]), s, sq: 0.008 * sn(f, 0.2), roll: 0, look: [0, 0], lL: 0.12, lR: 0.12, bL: 0.4, bR: 0.4, mouth: "smile", ph: f, blush: 0.9, feet: [0.16 * st0, 0], hat: [0, 0] };
  o.look = [T(g, [[-32, -0.25], [Fz - 1, -0.25], [Fz + 2, -0.95], [I, -0.95], [I + 3, 0.1], [-4, 0.1], [0, -0.85], [B.lookL + 4, -0.95], [B.lookR, 0.95], [B.caught - 1, 0.95], [B.caught + 2, 0.1], [B.relax, 0.1], [B.relax + 2, -0.95], [33, -0.95], [37, 0.9]]), T(g, [[-32, -0.95], [Fz - 1, -0.95], [Fz + 2, 0], [I, 0], [I + 3, -0.75], [-5, -0.75], [0, 0.1], [B.caught, 0.1], [B.caught + 2, -0.9], [B.relax, -0.9], [B.relax + 2, 0.1]])];
  o.mouth = g < Fz + 1 ? "o" : g < -3 ? "smile" : g < B.caught ? "smug" : g < B.relax + 1 ? "purse" : g < 38 ? "smug" : "grin";
  o.bL = T(g, [[-32, 1], [Fz, 1], [I, 1.6], [0, 1.3], [8, 0.4], [14, 1.4], [B.caught + 2, 2], [B.relax, 2], [30, 0.6]]); o.bR = T(g, [[-32, 1], [Fz, 1.4], [I, 1.6], [0, 0.2], [8, 1.4], [14, 0.4], [B.caught + 2, 2], [B.relax, 2], [30, 1.3]]);
  const fr = win(g, B.caught - 1, B.relax, 2, 3); o.sq += 0.05 * fr + 0.02 * st0 - 0.13 * win(g, 39, 45, 3, 1) + 0.03 * tip(28) + 0.03 * tip(35); o.roll = -0.07 * st0 + 0.05 * win(g, B.lookR - 2, B.caught, 3, 2) - 0.05 * tip(28) + 0.06 * tip(35); o.feet = [0.16 * st0 + 0.17 * tip(28), 0.17 * tip(35)]; o.p[1] += s * (0.1 * tip(28) + 0.1 * tip(35)); o.hat = [0.05 * win(g, B.caught - 1, B.caught + 7, 2, 4), 0.03 * sn(f, 0.35)];
  for (const q of [-25, 31]) { const e = lidEnv(g, q, 1, 1, 1); o.lL = Math.max(o.lL, e); o.lR = Math.max(o.lR, e); }
  if (g >= B.plop) { const u = (g - B.plop + 1) / 3; o.s *= Math.max(0.05, 1 - u); o.hat = null; } return o;
};
/** the straw hat that hangs on for a moment, and is snatched away */
export const hatAt = (f: number): { p: V3; s: number; roll: number } | null => { const B = BEAT; if (shotAt(f).id !== 1 || f < B.plop || f >= B.hatOut) return null; const u = clamp01((f - B.hatGo) / (B.hatOut - B.hatGo)), q = f < B.hatGo ? 0.018 * Math.sin((f - B.plop) * 0.7) * Math.exp(-(f - B.plop) / 8) - 0.016 * win(f, B.hatGo - 4, B.hatGo + 1, 3, 1) : 0; return { p: at0("terrace", SUN0[0] + 0.065 + q * 1.2 + 0.72 * u * u, SUN0[1] + 0.24 - 0.01 * win(f, B.plop, B.hatGo, 3, 3) + 0.14 * u, -0.1), s: SUNR * 0.83, roll: 0.05 + 0.1 * sn(f, 0.5) * (1 - u) - 0.5 * u }; };
/** the clean pale patch where he used to hang: p, s = its radius */
export const patchAt = (f: number): { p: V3; s: number } | null => { const id = shotAt(f).id; if (id === 1) return f >= 28 ? { p: at0("terrace", SUN0[0], SUN0[1], -0.3), s: SUNR * 0.98 } : null; if (id === 14) return f < 644 ? { p: at0("terrace", 0.36, 2.43, -0.3), s: 0.165 } : null; if (id === 7) return { p: at0("click", 0.3, 2.12, -0.9), s: 0.3 }; if (id === 4) return { p: at0("tan", 0.26, 1.86, -0.9), s: 0.3 }; if (id === 12) return { p: at0("tell", 0.33, 1.95, -0.9), s: 0.23 }; if (id === 11) return { p: at0("there", 0.26, 2.52, -0.6), s: 0.34 }; if (id === 13) return { p: at0("eight", 0.14, 2.32, -0.6), s: 0.38 }; return null; };

// ================================================================ THE POSTCARDS ================================================================
/** p = the middle, s = its width (m; .62 as high); fl = pressed flat 1 (stands) .. 0.1; tag: NEW / the stamp (k = its size); star = it shines */
export type Post = { id: string; p: V3; s: number; roll: number; sq: number; look: [number, number]; lid: number; brow: number; mouth: "smile" | "grin" | "flat" | "wobble" | "o" | "frown" | "smug" | "tight"; puff: number; shine: number; old: number; tag: "" | "NEW" | "8 MIN OLD"; tk: number; tr: number };
const PC = (id: string, p: V3, s: number, o: Partial<Post> = {}): Post => ({ id, p, s, roll: 0, sq: 0, look: [0, 0], lid: 0.05, brow: 0.4, mouth: "grin", puff: 0, shine: 0, old: 0, tag: "", tk: 1, tr: 0, ...o });
export const PH = 0.31;   // (half its height, parts of its width)
/** the stream of cards that still arrives: every one glides down from the upper right, behind the table */
const drift = (pl: Place, f: number, n: number, per: number, ph: number, x0: number, x1: number, y0: number, y1: number, s: number, z = -0.5): Post[] => { const out: Post[] = []; for (let i = 0; i < n; i++) { const u = ((((f + ph) / per + i / n) % 1) + 1) % 1, k = Math.floor((f + ph) / per + i / n), w = hash2(i, k); out.push(PC("d" + i, at0(pl, x0 + (x1 - x0) * u + 0.05 * Math.sin(u * 9 + i * 2), y0 + (y1 - y0) * u, z), s * (0.92 + 0.16 * w), { roll: 0.14 * Math.sin(u * 9 + 1.2 + i * 2), look: [-0.4, 0.6], lid: lidEnv(f % 31, 9 + 6 * i, 1, 1, 1) })); } return out; };
export const ROUTE_X = [0.84, 1.5, 2.16, 2.8], LAST_X = 3.95;
export const postsAt = (f: number): Post[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, out: Post[] = [];
  if (id === 1 && f > B.plop + 3) { const q = drift(pl, f - 47, 2, 44, 0, 0.72, 0.16, 2.4, 0.42, 0.2, -0.5).filter((_, i) => i === 0); return q; }
  if (id === 2) return drift(pl, f, 3, 66, 12, 1.1, 0.16, 1.74, 0.4, 0.25, -0.55);
  if (id === 4) return drift(pl, f, 2, 56, 26, 0.86, 0.16, 2.2, 0.4, 0.22, -0.55);
  if (id === 3) {
    ROUTE_X.forEach((x, i) => { const h = Math.abs(sn(f, 0.34, i * 1.3)); out.push(PC("r" + i, at0(pl, x - 0.004 * (f - 115), 1.62 + 0.05 * h + (i % 2 ? 0.07 : -0.03), 0), 0.56, { roll: 0.05 * sn(f, 0.34, i * 1.3 + 0.8) + 0.05, sq: 0.03 * (h - 0.5), look: [-0.7, 0.1], mouth: i % 2 ? "grin" : "smile", lid: lidEnv(f, 128 + 7 * i, 1, 1, 1) })); });
    for (let i = 0; i < 4; i++) out.push(PC("b" + i, at0(pl, 0.9 + 0.66 * i - 0.004 * (f - 115), 2.34 + 0.03 * sn(f, 0.3, i * 2), -0.9), 0.46, { roll: 0.06 + 0.04 * sn(f, 0.3, i), look: [-0.6, 0.2], mouth: "smile" }));
    const w = f - B.way, h = Math.abs(sn(f, 0.42)), on = stepOf(f, B.way, B.way + 4); out.push(PC("last", at0(pl, LAST_X - 0.004 * (f - 115) + 0.02 * sn(f, 0.84), 1.62 + 0.03 * h, 0.05), 0.98, { roll: 0.03 * sn(f, 0.42) + 0.04, sq: 0.06 * (h - 0.5) + ring(f, B.way, 0.05, 4, 0.8), look: [T(f, [[115, -0.8], [B.way - 1, -0.8], [B.way + 3, 0], [170, 0], [173, -0.8]]), T(f, [[115, 0], [B.way, 0.1]])], lid: Math.max(0.28, lidEnv(f, 167, 1, 1, 1)), brow: -0.6 + 0.4 * on, mouth: w < 0 ? "tight" : "wobble", puff: 1 })); return out; }
  if (id === 6) { LATE.forEach(([q, x, y], i) => { const u = clamp01((f - q + 10) / 10), e = (1 - u) ** 2, t = f - B.sign; if (u <= 0) return; const up = t > 0 ? hopS(f, B.sign + 1 + i, 7, 0.07, 1) : [0, 0]; // they come late, brake, and do not understand the empty middle
    out.push(PC("late" + i, at0(pl, x + 1.9 * e, y + 0.16 * e + 0.022 * sn(f, 0.24, i * 2) + Math.max(0, up[0]), -0.3), 0.5, { roll: 0.2 * e + ring(f, q, -0.14, 4, 0.7) + 0.09 * sn(f, 0.13, i * 2.1), sq: ring(f, q, -0.06, 3, 0.9) + 0.4 * up[1], look: [T(f, [[q, -0.6], [q + 4, -0.9 * x], [272, -0.9 * x], [276, 0], [279, -0.9 * x]]), T(f, [[q, 0], [q + 4, 0.95], [272, 0.95], [276, 0.1], [279, 0.95]])], mouth: f < q + 3 ? "grin" : t < 0 ? "wobble" : t < 8 ? "o" : "flat", brow: f < q + 3 ? 1 : t < 8 ? 1.5 : 0.1, lid: lidEnv(f, 266 + 3 * i, 1, 1, 1) })); }); return out; }
  if (id === 7) { const u = clamp01((f - B.cardIn) / (B.cardLand - B.cardIn)), e = 1 - (1 - u) ** 2, n = nightAt(f), yl = TY + 0.475 * 0.64 + PH * 0.42, dk = stepOf(f, B.click + 2, B.click + 8); out.push(PC("lastcard", at0(pl, 0.78 - 0.45 * e, 2.5 - (2.5 - yl) * u ** 1.25, 0.12), 0.42, { roll: 0.24 * Math.sin(u * 8) * (1 - u) + ring(f, B.cardLand, 0.06, 4, 0.8), sq: ring(f, B.cardLand, -0.12, 3.5, 0.85) - 0.05 * dk, look: [T(f, [[300, -0.5], [316, 0], [B.click, 0], [B.click + 3, 0]]), 0], mouth: n < 0.5 ? "grin" : "flat", shine: 1 - n, lid: Math.max(0.05, 0.7 * dk, lidEnv(f, 319, 1, 1, 1)), brow: n < 0.5 ? 1 : 0 })); return out; }
  if (id === 9) { // one after the other hops onto the pile, beams, and is pressed flat by the next one
    const Q = [...B.piles, B.newIn], x = 0.33; Q.forEach((q, i) => { const nx = Q[i + 1] ?? 999, hop = 9; if (f < q - hop) return; const u = clamp01((f - q + hop) / hop), fl = clamp01((f - nx + 1) / 2), y0 = TY + 0.06 * 0.5 * i + 0.025 * i, last = i === 3, s = last ? 0.66 : 0.52, yy = y0 + PH * s, px = x + (1 - u) * 0.72, o = PC("p" + i, at0(pl, px, yy + 1.0 * (1 - u) * (1 - u) + 0.35 * u * (1 - u) * 4 * 0.5, 0.1 + 0.02 * i), s, { mouth: last ? "grin" : "smile", roll: -0.25 * (1 - u) + ring(f, q, 0.05, 4, 0.8) }); if (fl >= 1) { o.id = "flat" + i; o.sq = -2; o.p = at0(pl, x + 0.012 * (i % 2 ? 1 : -1), y0 + 0.028, 0.1); o.s = 0.56; } else { o.sq = ring(f, q, -0.13, 3.2, 0.85) - 0.5 * fl; o.look = last ? [T(f, [[q, -0.6], [451, -0.6], [454, 0]]), 0] : [-0.3, f > nx - 6 ? -0.9 : 0]; if (!last && f > nx - 6) { o.mouth = "o"; o.brow = 1.4; } if (last) { o.shine = stepOf(f, q, q + 4); o.brow = 1.1; o.tag = f >= q + 2 ? "NEW" : ""; o.tk = T(f, [[q + 2, 0.2], [q + 5, 1.15], [q + 8, 1]]); o.tr = ring(f, q + 5, 0.1, 4, 0.8); o.lid = lidEnv(f, 457, 1, 1, 1); } } out.push(o); }); return out; }
  if (id === 10) {
    const st = f >= B.stamp - 3, sg = stepOf(f, B.sag, B.sag + 7), hit = f - B.stamp; out.push(PC("main", at0(pl, 0, TY + PH * 1.0, 0.1), 1.0, { shine: 1 - stepOf(f, B.stamp, B.stamp + 5), mouth: f < B.stamp ? "grin" : f < B.sag ? "o" : f < 502 ? "wobble" : "frown", brow: f < B.stamp ? 1.1 : f < B.sag ? 1.6 : -0.7, look: [T(f, [[463, 0], [470, 0.7], [474, 0.7], [478, 0], [B.stamp + 1, 0], [B.stamp + 4, 0.55], [501, 0.55], [504, 0]]), T(f, [[463, 0], [B.stamp + 1, 0], [B.stamp + 4, 0.9], [501, 0.9], [504, 0.1]])], lid: Math.max(0.3 * sg, lidEnv(f, 481, 1, 1, 1)), sq: 0.02 * sn(f, 0.5) * (1 - sg) * (hit < 0 ? 1 : 0) + ring(f, B.stamp, -0.12, 3.4, 0.85) - 0.05 * sg, roll: 0.018 * sn(f, 0.25) * (hit < 0 ? 1 : 0) - 0.03 * sg, old: 0.8 * sg, tag: st ? "8 MIN OLD" : "NEW", tk: st ? T(f, [[B.stamp - 3, 2.1], [B.stamp, 1], [B.stamp + 2, 1.06], [B.stamp + 4, 1]]) : 1 + 0.05 * sn(f, 0.5), tr: st ? 0.09 : 0.02 * sn(f, 0.4) }));
    { const m = out[0]; for (const q of [468, 479]) { const [y, k] = hopS(f, q, 7, 0.05, 2); m.p = at(m.p, 0, Math.max(0, y), 0); m.sq += 0.5 * k; m.roll += (q === 468 ? 0.05 : -0.05) * win(f, q, q + 8, 2, 4); } }
    for (const sd of [-1, 1]) { const n = Math.max(0, sn(f - 496, 0.5)) * (f > 496 ? 1 : 0); out.push(PC("old" + sd, at0(pl, sd * 0.315, OLDY + PH * 0.5 - 0.012 * n, -0.35), 0.5, { old: 1, roll: sd * 0.02 + 0.03 * n * sd, look: [T(f, [[463, -sd * 0.5], [B.stamp, -sd * 0.5], [B.stamp + 5, -sd * 0.3]]), 0.95], lid: Math.max(0.42, lidEnv(f, 473 + sd * 3, 2, 2, 2)), mouth: f > B.stamp + 4 ? "smug" : "flat", brow: 0.2 })); } return out; }
  return out;
};
/** the shelf of the older cards over the desk */
export const OLDY = 1.44;

// ================================================================ THE CROCODILE ================================================================
/** p = the middle of his foot line, s = his width (m); turn = turned over (1 = once round); toast = tanned 0..1; gl = his sunglasses pushed up (units); mark = two clean squares */
export type Croc = { p: V3; s: number; sq: number; roll: number; turn: number; toast: number; gl: number; mouth: "smile" | "grin" | "flat" | "o"; hum: number; look: [number, number] };
export const crocAt = (f: number): Croc | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, C = (x: number, s: number, o: Partial<Croc> = {}): Croc => ({ p: at0(pl, x, TY, 0.1), s, sq: 0.016 * sn(f, 0.24), roll: 0, turn: 0, toast: 0, gl: 0, mouth: "grin", hum: 0, look: [0, 0], ...o });
  if (id === 2) { const o = C(0.36, 0.74, { roll: 0.02 * sn(f, 0.26) }); o.sq += ring(f, B.board8, -0.06, 4, 0.8); o.p = at(o.p, 0, hopS(f, B.board8, 7, 0.05)[0], 0); return o; }
  if (id === 4) { const u = clamp01((f - B.flip0) / (B.flip1 - B.flip0)), [y, q] = hopS(f, B.flip0, B.flip1 - B.flip0, 0.17, 4); return C(0.325, 0.62, { turn: smooth(u), toast: u > 0.5 ? 1 : 0, p: at0(pl, 0.325, TY + Math.max(0, y), 0.1), sq: q * 0.7 + 0.012 * sn(f, 0.24), gl: f < B.flip1 ? 0 : T(f, [[B.flip1, 0], [B.flip1 + 2, 0.15], [B.flip1 + 5, 0.12]]) }); }
  if (id === 7) { const o = C(0.36, 0.64, { toast: 1 }); o.sq += ring(f, B.cardLand, -0.04, 3, 0.9); o.roll = 0.018 * sn(f, 0.24); return o; }
  if (id === 11) return C(T(f, [[514, 1.15], [538, 0.66]]), 0.62, { toast: 1, gl: 0.12 * stepOf(f, 533, 538), look: [-0.3, -0.95], mouth: f > 536 ? "o" : "grin" });
  if (id === 12) { const x = T(f, [[B.crocIn - 5, 1.1], [B.crocIn, 0.32], [B.crocIn + 3, 0.345]]); return x > 1.05 ? null : C(x, 0.6, { toast: 1, gl: 0.12, look: [-0.9, -0.5], mouth: "smile", roll: 0.06 * win(f, B.crocIn - 5, B.crocIn + 3, 2, 4), sq: ring(f, B.crocIn, -0.06, 3.5, 0.8) }); }
  return null;
};

// ================================================================ EARTH ================================================================
/** p = the middle, s = the radius; rot = how far she has turned (rad) */
export type Earth = { p: V3; s: number; rot: number; tilt: number; sq: number; look: [number, number]; lL: number; lR: number; mouth: "smile" | "grin" | "o" | "flat"; brow: number; hat: number; hatR: number };
/** the track seen at an angle: a broad flat ellipse; x, y = its middle, rx, ry = where Earth walks; top = the middle of the empty place */
export const ORB = { x: 0, y: 1.53, rx: 0.92, ry: 0.585, top: 1.56 };
/** the three postcards that arrive late: [landing frame, x, y] */
export const LATE: [number, number, number][] = [[250, -0.62, 2.74], [255, 0.0, 2.9], [260, 0.66, 2.74]];
export const orbA = (f: number) => -Math.PI + (2 * Math.PI * (f - 242)) / 62;
export const earthAt = (f: number): Earth | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, E = (p: V3, s: number, o: Partial<Earth>): Earth => ({ p, s, rot: 0, tilt: 0, sq: 0.008 * sn(f, 0.3), look: [0, 0], lL: 0.04, lR: 0.04, mouth: "grin", brow: 0.6, hat: 0, hatR: 0, ...o });
  if (id === 3) return E(at0(pl, -0.14, 1.66 + 0.015 * sn(f, 0.25), 0), 0.5, { rot: 0.004 * f, look: [0.9, 0], lL: lidEnv(f, 120, 1, 1, 1), lR: lidEnv(f, 120, 1, 1, 1) });
  if (id === 5) { const o = E(at0(pl, 0.05 * sn(f - 214, 0.3), 1.43 + 0.035 * Math.abs(sn(f - 214, 0.3)), 0), 0.5, { rot: -0.5 + 0.018 * (f - 214), tilt: 0.16 * sn(f - 214, 0.3) }); B.wave.forEach((w, i) => { const e = lidEnv(f, w, 1.5, 2, 1.5); if (i % 2) o.lR = Math.max(o.lR, e); else o.lL = Math.max(o.lL, e); }); o.brow = 0.8 + 0.5 * sn(f, 0.5); o.hat = 0.05 * Math.abs(sn(f - 214, 0.3, 0.6)); return o; }
  if (id === 6) { const a = orbA(f), c = Math.cos(a), sa = Math.sin(a), k = 0.312 - 0.085 * sa, hop = Math.abs(sn(f - 242, 0.42)); // near = big, far = small; he stands on the road, his full face to us
    const o = E(at0(pl, ORB.x + ORB.rx * c, ORB.y + ORB.ry * sa + k * 0.86 + 0.02 * hop, 0.05), k, { rot: 0.03 * (f - 242), tilt: -0.12 * c, hat: 0.05 * hop, hatR: -0.3 * c }); const mid = win(f, 262, 272, 3, 3) + win(f, B.sign - 1, B.sign + 11, 3, 4); o.look = [-0.85 * c * mid, 0.6 * sa * mid];
    const e = Math.max(lidEnv(f, 250, 1, 1, 1), lidEnv(f, 272, 1, 1, 1), lidEnv(f, 290, 1, 1, 1)); o.lL = Math.max(o.lL, e); o.lR = Math.max(o.lR, e, lidEnv(f, 295, 2, 2, 2)); o.mouth = f > 280 ? "smile" : "grin"; return o; }
  return null;
};

// ================================================================ THE SANDWICH ================================================================
/** p = the middle of its foot, s = its width (m); mask 0 (up on the crust) .. 1 (over the eyes); nap = the napkin pulled up 0..1 */
export type Sand = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: "smile" | "o" | "flat" | "yawn" | "wobble"; mask: number; nap: number; brow: number };
export const sandAt = (f: number): Sand | null => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, C = (x: number, s: number, o: Partial<Sand> = {}): Sand => ({ p: at0(pl, x, TY, 0.12), s, sq: 0.008 * sn(f, 0.2), roll: 0, look: [0, 0], lid: 0.05, mouth: "smile", mask: -1, nap: 0, brow: 0, ...o });
  if (id === 1 || id === 14) { const g = loopG(f); return C(0.405, 0.35, { look: [T(g, [[-32, -0.1], [-12, -0.1], [-8, 0], [9, 0], [13, 0.1], [45, 0.1], [47, 0], [60, 0]]), T(g, [[-32, -0.9], [-12, -0.9], [-4, -0.9], [49, -0.9], [54, 0]])], lid: lidEnv(g, 22, 1, 1, 1), mouth: g > B.plop && g < 60 ? "o" : "smile", brow: g > B.plop ? 1.4 : 0.4, sq: ring(g, B.plop, 0.06, 4, 0.8) }); }
  if (id === 8) { const y = win(f, 366, 374, 3, 2); return C(0.36, 0.62, { look: [T(f, [[344, 0], [347, -0.7], [352, -0.7], [355, 0.8], [360, 0.8], [B.clock, 0.1]]), T(f, [[344, 0], [347, -0.5], [360, -0.5], [B.clock, -0.95]])], brow: 1.2 - 0.8 * stepOf(f, 366, 372), lid: Math.max(0.05, 0.5 * stepOf(f, 365, 370)), mouth: f < 365 ? "o" : f < 374 ? "yawn" : "smile", mask: T(f, [[B.mask, 0], [B.mask + 3, 1.08], [B.mask + 5, 1]]), nap: T(f, [[B.napkin, 0], [B.napkin + 4, 1.08], [B.napkin + 6, 1]]), sq: 0.05 * y + ring(f, B.mask + 3, -0.05, 3, 0.9) - 0.04 * stepOf(f, B.napkin, B.napkin + 6) + 0.018 * sn(f, 0.17) * stepOf(f, 386, 392), roll: -0.03 * stepOf(f, 388, 396) }); }
  return null;
};

// ================================================================ THE VILLAGE ================================================================
/** p = the middle of its foot, s = its width (m); lit: how bright each window is; eyes: its windows look (0 = plain windows) */
export type House = { id: string; p: V3; s: number; v: number; lit: number[]; eyes: number; look: [number, number]; lid: number; sq: number };
type HK = [xf: number, yf: number, wf: number, v: number, z?: number];
const HOUSES: Partial<Record<Place, HK[]>> = {
  rev: [[0.13, 0.545, 0.44, 0], [0.9, 0.505, 0.4, 1], [0.5, 0.49, 0.26, 2, -3.4]], click: [[0.9, 0.52, 0.44, 2], [0.5, 0.5, 0.34, 1, -3.4], [0.06, 0.49, 0.3, 3, -3.2]],
  night: [[0.86, 0.53, 0.5, 0, -2.2], [0.5, 0.485, 0.36, 3, -3.2], [0.04, 0.515, 0.4, 2, -2.6]], there: [[0.17, 0.5, 0.36, 1, -2.6], [0.52, 0.475, 0.28, 3, -3.4], [0.86, 0.5, 0.36, 0, -2.6]], tell: [[0.86, 0.48, 0.42, 3, -3.2]], eight: [[0.5, 0.47, 0.34, 2, -3], [0.94, 0.5, 0.36, 1, -2.6], [0.05, 0.5, 0.36, 0, -2.6]],
};
export const housesAt = (f: number): House[] => { const s = shotAt(f), q = HOUSES[s.place]; if (!q) return []; const B = BEAT; return q.map(([xf, yf, wf, v, z = -2.6], i) => { const L = layAt(s.place, z, xf, yf), up = s.id === 11 ? stepOf(f, 530 + 3 * i, 536 + 3 * i) : s.id === 13 ? 1 : 0, jump = s.id === 13 ? hopS(f, B.eight + 1 + i, 7, 0.06) : [0, 0]; return { id: s.place + i, p: at(PL[s.place], L.x, L.y + jump[0], z), s: L.w * wf, v, lit: [0, 1, 2].map((j) => (s.id === 8 ? T(f, [[B.lights[i * 3 + j], 0], [B.lights[i * 3 + j] + 1, 1.25], [B.lights[i * 3 + j] + 4, 1]]) : 0)), eyes: s.id === 11 || (s.id === 13 && i === 0) ? 1 : 0, look: [s.id === 13 ? (0.5 - xf) * 0.8 : 0.5 * up * (0.62 - xf), 0.5 - 1.45 * up], lid: s.id === 11 ? Math.max(1 - up, lidEnv(f, 545 + 3 * i, 1, 1, 1)) : lidEnv(f, 602 + 3 * i, 1, 1, 1), sq: 0.07 * up * (s.id === 11 ? win(f, 530 + 3 * i, 545 + 3 * i, 5, 9) : 0) + 0.3 * jump[1] }; }); };
/** flat square food along the table edge: kind, x, width */
export type Food = { k: "cheese" | "cake" | "waffle" | "box" | "bread"; x: number; s: number };
const FOOD: Partial<Record<Place, Food[]>> = {};
export const foodAt = (f: number): { k: Food["k"]; p: V3; s: number; id: number }[] => { const s = shotAt(f), B = BEAT; return (FOOD[s.place] ?? []).map((q, i) => ({ k: q.k, s: q.s, id: i, p: at0(s.place, q.x, TY + (s.id === 13 ? Math.max(0, hopS(f, B.eight, 7, 0.07)[0]) : s.id === 2 ? Math.max(0, hopS(f, B.board8, 7, 0.06)[0]) : 0), 0.14) })); };

// ================================================================ THE BOARDS ================================================================
export type Board = { id: string; text: string; text2?: string; p: V3; w: number; h: number; size: number; roll: number; s: number; fl: number; style: "gold" | "teal" | "rasp" | "sky" | "plum" };
const BD = (id: string, text: string, p: V3, w: number, h: number, size: number, style: Board["style"], o: Partial<Board> = {}): Board => ({ id, text, p, w, h, size, style, roll: 0, s: 1, fl: 1, ...o });
/** a board that drops in onto f0 */
const dropIn = (f: number, f0: number, from = 1.6, d = 6) => T(f, [[f0 - d, from], [f0, -0.03], [f0 + 2, 0.018], [f0 + 4, 0]]);
export const boardsAt = (f: number): Board[] => {
  const id = shotAt(f).id, pl = shotAt(f).place, B = BEAT, out: Board[] = [];
  if (id === 2 && f >= B.board8 - 6) out.push(BD("t8", "8:00", at0(pl, dropIn(f, B.board8, 1.6), 2.03, -0.1), 0.52, 0.19, 0.36, "plum", { roll: ring(f, B.board8, 0.05, 4, 0.8) }));
  if (id === 3) { out.push(BD("m8", "8 MIN", at0(pl, 2.0, 2.58 + 0.01 * sn(f, 0.2), -0.4), 0.34, 0.12, 0.2, "teal", { roll: 0.02 * sn(f, 0.2) })); out.push(BD("lastone", "LAST ONE", at0(pl, LAST_X - 0.004 * (f - 115) + 0.02 * sn(f, 0.84), 2.24 + 0.03 * Math.abs(sn(f, 0.42, 0.5)), -0.02), 0.44, 0.13, 0.19, "rasp", { roll: 0.03 * sn(f, 0.42, 1) + ring(f, B.way, 0.06, 4, 0.8), s: 1 + 0.08 * win(f, B.way - 1, B.way + 8, 3, 5) })); }
  if (id === 6 && f >= B.sign - 7) out.push(BD("soon", "BACK", at0(pl, ORB.x + 0.8 * Math.max(0, dropIn(f, B.sign, 2.3, 7) - 0.55), ORB.top + dropIn(f, B.sign, 2.3, 7), 0.02), 0.44, 0.255, 0.235, "gold", { text2: "SOON", roll: ring(f, B.sign, 0.07, 6, 0.55) - 0.03 }));
  if (id === 8) { const u = clamp01((f - B.bed + 2) / 7), bed = u >= 0.5; out.push(BD(bed ? "bed" : "lunch", bed ? "BEDTIME" : "LUNCH", at0(pl, 0.27, 1.88 + 0.006 * sn(f, 0.2), -0.1), 0.37, 0.125, 0.2, bed ? "sky" : "gold", { fl: Math.max(0.05, Math.abs(Math.cos(u * Math.PI))), roll: 0.012 * sn(f, 0.2) + ring(f, B.bed + 5, 0.05, 4, 0.8) })); }
  if (id === 13 && f >= B.eight - 6) out.push(BD("t8", "8:00", at0(pl, 0.14 + dropIn(f, B.eight, 1.7), 2.32, -0.2), 0.52, 0.19, 0.36, "plum", { roll: ring(f, B.eight, 0.05, 4, 0.8), s: 1 + 0.03 * win(f, 604, 612, 3, 4) }));
  if (id === 14 && f < 644) { const t = f >= B.tick; out.push(BD(t ? "t759" : "t8", t ? "7:59" : "8:00", at0(pl, 0.36, 2.43, -0.2), 0.235, 0.088, 0.165, t ? "rasp" : "plum", { s: 1 + 0.14 * win(f, B.tick - 1, B.tick + 7, 1, 5), roll: ring(f, B.tick, 0.05, 3, 0.9) })); }
  return out;
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "g0" | "g1";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "g0", "g1"], ALL: Who[] = ["bean", "g0", "g1"];
export const SIZE: Record<Who, number> = { bean: 1, g0: 0.84, g1: 0.84 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => (id === 11 ? ["bean", "g0"] : id === 13 ? ALL : [1, 2, 4, 7, 8, 9, 12, 14].includes(id) ? ["bean"] : []);
/** shots over a table: the arms hang close */
export const deskOf = (_id: number) => true;
export const BEAN_X = -0.285;
/** where he stands at frame f */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id, pl = shotAt(f).place, q = w === "bean" ? 0 : w === "g0" ? 1 : 2; if (!inShot(id).includes(w)) return undefined;
  switch (id) {
    case 1: case 14: return at0(pl, BEAN_X, -0.13); case 2: return at0(pl, -0.4, -0.13); case 4: return at0(pl, -0.345, -0.13); case 7: return at0(pl, -0.41, -0.13); case 8: return at0(pl, -0.37, -0.13); case 9: return at0(pl, -0.38, -0.13);
    case 11: return at0(pl, [0.02, T(f, [[514, -1.1], [538, -0.67]]), 0][q], [-0.13, 0.06, 0][q], 0); case 12: return at0(pl, T(f, [[555, -0.1], [BEAT.crocIn - 5, -0.1], [BEAT.crocIn, -0.33]]), -0.13); case 13: return at0(pl, [0, -0.66, 0.66][q], [-0.1, 0.07, 0.07][q], 0);
  } return undefined;
};
export const growOf = (w: Who, f: number) => (w === "bean" && shotAt(f).id === 12 ? 1 + 0.1 * win(f, 557, 592, 8, 4) : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.lookL, 0, "sunlooksleft", 1), e1(BEAT.lookR, 0, "sunlooksright", 1), e1(BEAT.caught, 0, "CAUGHT", 1), e1(BEAT.tip[0], 0, "tiptoe", 1), e1(BEAT.tip[1], 0, "tiptoe", 1), e1(BEAT.tip[2], 0, "crouch", 1), e1(BEAT.plop, 0.5, "PLOP", 1), e1(BEAT.hatGo, 0, "HATSNATCHED", 1),
  e1(BEAT.board8, 1.3, "BOARD800", 2), e1(BEAT.pan0, 0, "TRAVEL", 3), e1(BEAT.way, 0.5, "LASTONE", 3), e1(BEAT.shades, 0, "SHADESUP", 4), e1(BEAT.flip0, 0, "CROCFLIPS", 4), e1(BEAT.flip1, 0.9, "CROCLANDS", 4),
  ...BEAT.wave.map((f) => e1(f, 0, "eyewave", 5)), e1(BEAT.sign, 0.9, "BACKSOON", 6), e1(BEAT.cardLand, 0.4, "LASTCARDLANDS", 7), e1(BEAT.click, 1.2, "CLICK", 7), ...BEAT.lights.slice(0, 9).map((f) => e1(f, 0, "window", 8)), e1(BEAT.mask, 0, "MASK", 8), e1(BEAT.napkin, 0, "NAPKIN", 8), e1(BEAT.bed + 2, 0.5, "BEDTIME", 8),
  ...BEAT.piles.map((f) => e1(f, 0.3, "cardlands", 9)), e1(BEAT.newIn, 0.7, "NEWCARD", 9), e1(BEAT.stamp, 1.5, "STAMP", 10), e1(BEAT.sag, 0, "facefalls", 10), e1(BEAT.up, 0, "LOOKSUP", 11), e1(BEAT.crocIn, 0.2, "crocleansin", 12), e1(BEAT.eight, 1.5, "BOARD800B", 13),
  e1(BEAT.tick, 0, "TICK759", 14), e1(BEAT.wander, 0, "EYESWANDER", 14), e1(BEAT.freeze, 0, "FREEZE", 14), e1(BEAT.innocent, 0, "INNOCENT", 14),
];
/** the soft brightening of the picture 0..1 */
export const flashAt = (f: number): number => { const q = BEAT.newIn; return f >= q - 1 && f < q + 10 ? 0.16 * (f < q + 1 ? smooth((f - q + 1) / 2) : 1 - smooth((f - q - 1) / 9)) : 0; };
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); if (s.id === 7) return ["day", "night", nightAt(f)]; return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, f: number): number => 0.42 * nightAt(f);
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; /** the coloured glow on cheeks and brow */ spec: number; /** the long flat beard 0..1 */ beard: number; /** sunglasses on, pushed up (head radii), the tan with its two clean squares */ shade: number; shY: number; tan: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, spec: 0, beard: 0, shade: 0, shY: 0, tan: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = Math.max(o.lidL, k); o.lidR = Math.max(o.lidR, k); };
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
const blinks = (o: Pose, f: number, ...q: number[]) => q.forEach((p) => lids(o, lidEnv(f, p, 1, 1, 1)));
/** BEAMING: the happy lunch face of frame 0 */
const beam = (o: Pose) => { o.mouth = "grin"; o.mk = 1.55; o.brow = 9; o.eyeK = 0.75; o.blush = 1.5; o.turn = 0.06; o.look = [0, 0]; o.tilt = -0.05; };
const BM = ["turn", "eyeK", "brow", "tilt", "blush", "pupil", "pitch"] as const;
const act = (w: Who, f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id, g = loopG(f), B = BEAT, q = w === "bean" ? 0 : w === "g0" ? 1 : 2; o.sq = 0.005 * Math.sin((f * 27 * 2 * Math.PI) / TOTAL + q); o.fl = f * 0.9; const sway = 0.02 * Math.sin((g / 24) * 2 * Math.PI);
  if (id === 1) { beam(o); // he hums along and notices nothing; once his eyes wander, and the sun stands there as if nothing had happened
    o.tilt += sway * 1.6; o.lean = 0.5 * sway; o.sq += 0.012 * Math.sin((g / 12) * 2 * Math.PI); const c = win(g, B.caught - 3, B.relax, 3, 3); o.look = [0.95 * c, 0]; o.turn += 0.22 * c; o.bR = 4 * c; blinks(o, f, 10, 47); const h = win(f, 31, 43, 3, 3); o.happy = h > 0.5 ? 1 : 0; o.pitch = -0.05 * h; if (f > 48) { o.look = [T(f, [[48, 0], [51, 0.5], [56, 0.5], [59, 0]]), 0]; } return o; }
  if (id === 2) { // bliss; the board makes the table jump, he does not care
    beam(o); o.happy = f < 72 || (f > 76 && f < 88) ? 1 : 0; o.tilt = -0.07 + 0.05 * sn(f, 0.26); o.lean = 0.02 * sn(f, 0.26, 0.4); o.pitch = -0.08; jmp(o, f, B.board8, 7, 0.06); o.hatY = 0.04 * Math.sin(clamp01((f - B.board8) / 9) * Math.PI); if (f > 88) { const u = stepOf(f, 94, 98); o.look = [0.2 * u, -0.95 * u + 0.95 * stepOf(f, 105, 108)]; o.pitch = -0.14 * u * (1 - stepOf(f, 105, 108)); o.brow = 9 + 4 * u; } blinks(o, f, 103); return o; }
  if (id === 4) { beam(o); const u = stepOf(f, B.shades - 1, B.shades + 3); o.shade = 1; o.shY = T(f, [[B.shades - 3, 0], [B.shades + 1, 1.0], [B.shades + 4, 0.86]]); o.tan = 1; o.mk = 1.3 + 0.3 * u; o.tilt = -0.06 + 0.04 * sn(f, 0.26); o.lean = 0.02 * sn(f, 0.26); o.sq += -0.05 * win(f, B.shades - 5, B.shades + 1, 3, 2) + ring(f, B.shades + 1, 0.05, 4, 0.8); o.look = [T(f, [[176, 0], [194, 0], [198, 0.9], [207, 0.9], [211, 0]]), 0]; o.turn = 0.05 + 0.3 * win(f, 194, 212, 4, 4); jmp(o, f, B.flip1, 6, 0.035); o.eyeK = 0.8; o.brow = 8; blinks(o, f, 192, 209); return o; }
  if (id === 7) { const n = nightAt(f), c = f - B.click; beam(o); if (n < 0.5) { const u = stepOf(f, 302, 313); o.look = [0.85, -0.85 + 1.6 * u]; o.turn = 0.34; o.pitch = -0.1 * (1 - u) + 0.06 * u; o.happy = f > 319 ? 1 : 0; jmp(o, f, B.cardLand, 6, 0.045); } else { o.turn = T(f, [[326, 0.34], [330, 0], [335, -0.2], [339, 0.1]]); o.mouth = "o"; o.mk = 0.9; o.eyeK = 1.15; o.pupil = 0.62; o.brow = 14; o.blush = 0.8; o.look = [T(f, [[326, 0], [331, 0], [335, -0.9], [339, 0.9], [343, 0]]), 0]; jmp(o, f, B.click, 8, 0.07); o.hatY = 0.09 * Math.sin(clamp01(c / 10) * Math.PI); o.hatR = 0.08 * Math.sin(clamp01(c / 10) * Math.PI * 2); blinks(o, f, B.blink7 - 2, B.blink7 + 1); } return o; }
  if (id === 8) { const u = stepOf(f, 387, 392), v = stepOf(f, 394, 397); o.turn = T(f, [[344, -0.3], [350, 0.3], [358, 0.1], [363, 0.34], [390, 0.34], [395, 0]]); o.look = [T(f, [[344, -0.9], [350, 0.8], [358, -0.3], [363, 0.7], [B.mask + 2, 0.9], [383, 0.9], [388, 0.8], [394, 0.8], [397, 0]]), T(f, [[344, -0.4], [350, -0.5], [360, -0.7], [B.mask, 0.3], [B.mask + 3, 0.8], [383, 0.8], [388, -0.7], [394, -0.7], [397, 0]])]; o.mouth = f < 372 ? "o" : f < 387 ? "wobble" : v < 0.5 ? "flat" : "crook"; o.mk = 0.9; o.eyeK = 1.0 - 0.7 * u; o.pupil = 0.7 + 0.25 * u; o.brow = 12 - 5 * u; o.bR = 7 * v; o.lidL = 0.4 * v; o.lidR = 0.16 * v; o.blush = 0.9; o.sq += 0.03 * win(f, 345, 352, 2, 4); o.tilt = 0.07 * v; o.shrug = 0.03 * v; o.pitch = -0.08 * win(f, 358, 372, 4, 3); blinks(o, f, 356, 377, 393); return o; }
  if (id === 9) { beam(o); B.piles.forEach((k) => jmp(o, f, k, 6, 0.03)); jmp(o, f, B.newIn, 8, 0.07); const nxt = [...B.piles, B.newIn].find((k) => k > f - 3) ?? 999, near = clamp01(1 - (nxt - f) / 9); o.turn = 0.3; o.look = [0.9, nxt < 999 ? -0.7 + 1.1 * near : 0.15]; o.brow = 8 + 5 * win(f, B.newIn - 6, 460, 4, 4); o.eyeK = 0.7 + 0.35 * win(f, B.newIn - 2, 462, 3, 2); o.wet = 0.9 * stepOf(f, B.newIn, B.newIn + 4); o.tilt = 0.04 * sn(f, 0.28); o.hatY = 0.05 * Math.sin(clamp01((f - B.newIn) / 10) * Math.PI); blinks(o, f, 416, 438, 458); return o; }
  if (id === 11) { const k = [B.up, 528, 0][q], u = stepOf(f, k, k + 8); o.mouth = u < 0.5 ? (q ? "smile" : "crook") : "o"; o.mk = 0.9; o.turn = q ? 0.3 : T(f, [[509, -0.05], [519, 0], [528, 0.14]]); o.look = [[0.35, 0.8, 0][q] * u, T(f, [[509, 0], [k, 0], [k + 8, -0.95]])]; o.pitch = -0.3 * u; o.neck = 0.03 * u; o.brow = 5 + 8 * u; o.eyeK = 0.35 + 0.6 * u; o.pupil = 1 - 0.2 * u; o.tilt = 0.05 * (1 - u) + 0.02 * sn(f, 0.2, q); o.hatR = -0.05 * u; o.hatY = 0.015 * u; blinks(o, f, 514 + q * 3, 541 + 4 * q); return o; }
  if (id === 12) { // a secret: quick looks to both sides, then close to the lens
    o.mouth = f < 570 ? "crook" : "half"; o.mk = 1.1; o.look = [T(f, [[555, 0], [557, -0.9], [560, -0.9], [562, 0.9], [567, 0.9], [B.look12, 0]]), 0]; o.turn = T(f, [[555, 0], [558, -0.3], [561, -0.3], [564, 0.32], [567, 0.3], [B.look12, 0.1]]); o.lidL = 0.28; o.lidR = 0.28; o.brow = 6; o.bR = 7 * stepOf(f, B.look12, B.look12 + 3); o.eyeK = 0.4; o.pitch = 0.1; o.sq += 0.02 * sn(f, 0.5) + ring(f, B.crocIn, -0.04, 3, 0.9); o.tilt = 0.06 * stepOf(f, B.look12 - 2, B.look12 + 3); o.shrug = 0.03; blinks(o, f, 574); return o; }
  if (id === 13) { const k = B.wave13[q], h = stepOf(f, B.eight, B.eight + 3); o.turn = [0.05, 0.3, -0.3][q]; o.mouth = h < 0.5 ? "crook" : f < 603 ? "o" : q === 1 ? "wobble" : "flat"; o.mk = 1; if (h < 0.5 && q) o.mouth = "smile"; o.look = [[0.15, 0.7, -0.4][q], T(f, [[580, 0], [585, -0.2], [B.eight + 1, -0.95]])]; if (q === 0) o.look = [T(f, [[580, 0], [B.eight, 0.15], [604, 0.15], [607, 0]]), T(f, [[580, 0], [586, 0], [B.eight + 2, -0.95], [604, -0.95], [607, 0]])]; jmp(o, f, k, 9, 0.11); o.hatY = 0.08 * Math.sin(clamp01((f - k - 1) / 11) * Math.PI); o.brow = 6 + 7 * h; o.eyeK = 0.5 + 0.55 * h; o.pupil = 1 - 0.3 * h; o.pitch = -0.18 * h * (q ? 1 : 1 - stepOf(f, 604, 607)); o.lidL = q ? 0 : 0.34 * stepOf(f, 606, 609); o.lidR = o.lidL * 0.6; o.tilt = 0.03 * sn(f, 0.2, q * 2); blinks(o, f, 600 + 2 * q); return o; }
  if (id === 14) { // all stare up; his eyes wander down to the side ... and freeze; then everything is fine
    const u = stepOf(f, B.wander, B.wander + 5), z = stepOf(f, B.freeze, B.freeze + 2), m = stepOf(f, B.innocent + 1, 647); o.turn = T(f, [[616, 0.2], [B.wander, 0.2], [B.freeze, 0.34]]); o.look = [0.45 + 0.5 * u, -0.95 + 0.95 * u]; o.pitch = -0.2 * (1 - u); o.mouth = z < 0.5 ? "o" : "wobble"; o.mk = 0.9; o.eyeK = 0.8 + 0.4 * z; o.pupil = 1 - 0.42 * z; o.brow = 10 + 5 * z; o.blush = 1.1; o.tilt = 0.03; o.neck = 0.015 * z; o.sq += ring(f, B.freeze, 0.03, 3, 0.9); blinks(o, f, 620);
    if (m > 0) { const c = P0(p); beam(c); for (const k of BM) o[k] = o[k] + (c[k] - o[k]) * m; o.look = [o.look[0] * (1 - m), o.look[1] * (1 - m)]; if (m > 0.3) { o.mouth = "grin"; o.mk = 0.7 + 0.85 * m; } o.neck *= 1 - m; o.tilt += sway * 1.6 * m; o.lean = 0.5 * sway * m; o.sq += 0.012 * Math.sin((g / 12) * 2 * Math.PI) * m; } return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? act(who, f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.806];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 4, 4);

// ---------------- palette ----------------
export const SU_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", shoe: "#2b2350", shoeDk: "#17112f",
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
export const CAMS: Record<number, CK[]> = {
  1: [TAB(0, "terrace", 1.27), TAB(61, "terrace", 1.25, 0, "push")],
  2: [TAB(61, "rev", 1.58), TAB(115, "rev", 1.5, 0, "push")],
  3: [TAB(115, "route", 2.0, 0.1), TAB(BEAT.pan0, "route", 2.0, 0.12, "lin"), TAB(BEAT.pan1, "route", 1.94, LAST_X + 0.06, "push"), TAB(176, "route", 1.86, LAST_X + 0.04, "push")],
  4: [TAB(176, "tan", 1.38), TAB(214, "tan", 1.32, 0, "push")],
  5: [TAB(214, "earth", 1.6), TAB(242, "earth", 1.5, 0, "push")],
  6: [TAB(242, "orbit", 2.3), TAB(300, "orbit", 2.24, 0, "push")],
  7: [TAB(300, "click", 1.56), TAB(325, "click", 1.52, 0, "push"), TAB(344, "click", 1.49, 0, "push")],
  8: [TAB(344, "night", 1.5, 0), TAB(402, "night", 1.42, 0, "push")],
  9: [TAB(402, "post", 1.52), TAB(463, "post", 1.42, 0, "push")],
  10: [TAB(463, "stamp", 1.34), TAB(509, "stamp", 1.26, 0, "push")],
  11: [TAB(509, "there", 1.24, 0.02), TAB(BEAT.pull0, "there", 1.22, 0.02, "push"), TAB(BEAT.pull1, "there", 2.02, 0, "in"), TAB(555, "there", 2.06, 0, "push")],
  12: [TAB(555, "tell", 1.34), TAB(580, "tell", 1.28, 0, "push")],
  13: [TAB(580, "eight", 2.0), TAB(616, "eight", 1.92, 0, "push")],
  14: [TAB(616, "terrace", 1.6), TAB(630, "terrace", 1.57, 0, "push"), TAB(646, "terrace", 1.27, 0, "in"), TAB(TOTAL, "terrace", 1.27, 0, "lin")],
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
export const rollAt = (f: number): number => { const id = shotAt(f).id; return id === 5 ? 0.04 * Math.sin((f - 214) * 0.3) : id === 3 ? -0.02 * win(f, BEAT.pan0, BEAT.pan1 + 4, 8, 8) : 0; };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25) * smooth((TOTAL - 1 - f) / 4); }   // (still again on the last frame) CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  if (id === 6) { const x = 0.17 * Math.cos(orbA(f)); c = { ...c, pos: at(c.pos, x, 0, 0), look: at(c.look, x, 0, 0) }; }   // the camera goes softly along with Earth
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
