// OWNER: lead. "Photo" (WHY YOU LOOK WEIRD IN PHOTOS: the photo is right, the mirror is flipped; we like the version of a face we see most often. Mita, Dermer & Knight 1977: people picked
// the mirror version of their own face, their friends picked the true photo). Bean Stories short, timed to ~/photo-short/voice/words.json (words.ts). TOTAL 793 frames (26.4 s); the mix is
// exactly MIX_SAMPLES = 1268800 samples at 48 kHz.
//
// THE PICTURE IDEA: BEAN is ASYMMETRIC (his tuft, one round yellow plaster, one higher brow, one round badge), so a 5-year-old sees the FLIP. A small round RACCOON photobombs EVERY picture and
// always looks like a movie star.
// THE SIDES (binding, screen sides when he FACES us):
//   TRUE   (the real BEAN, every photo, portrait P, the hook mirror's BACK): tuft falls LEFT, higher brow LEFT, plaster RIGHT cheek, badge RIGHT.
//   MIRROR (every mirror, portrait M): all of it the other way round. It is never drawn twice: the SAME cast drawing is shown with flip = true (picAt().flip).
//
// ONE TABLE for picture AND sound: FLASHES, DROPS, FLIPS, VOTES, BOMBS (the raccoon's photobombs), hopsAll() (read off the poses), LIGHTS (light changes), CUTS, BEAT:
//   `node out/photo/cues.mjs [out.json]` prints them as JSON for audio/build.py.
//
// PLACES (metres; each has its own origin, all share ONE backdrop: sea + sun, tents, the Ferris wheel, the lamp garlands): WALK (the mirror walk), BOOTH (the photo booth + its counter + the
//   camera), STAGE (the vote stage), PIER (the terrace in front of the wheel).
// SAFETY + the gates G1-G7: see /home/user/lookmatch/PHOTO_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 793;
export const MIX_SAMPLES = 1268800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const WALK: V3 = [0, 0, 0], BOOTH: V3 = [60, 0, 0], STAGE: V3 = [120, 0, 0], PIER: V3 = [180, 0, 0];

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): IN PHOTOS yellow, fully visible on frame 0, punches on "great" + "mirror!", gone before the cut 56 */
export const HOOK_LINES = ["WHY YOU", "LOOK WEIRD", "*IN PHOTOS*"];
export const HOOK_OUT = 54, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.34, HOOK_SIZE = 136, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.great, WF.mirror];
/** captions hidden while the hook text is up */
export const CAP_OFF: [number, number] = [0, 56];
/** THE LOOP grid: 793 frames = 1268800 samples = 64 beats x 19825 samples EXACTLY (16 bars of 4/4, 145.3 BPM; beat = 12.391 frames) */
export const LOOP_N = 32;
export const BEAT_P = TOTAL / 64;
export const BPM = (60 * FPS) / BEAT_P;
export const BEAT_SAMPLES = MIX_SAMPLES / 64;

/** named beat frames (WF / WEF = the words) */
export const BEAT = {
  pose1: WF.great, pose2: WF.mirror, cutPhoto: WF.then, flash1: WF.photo, slot0: 91, slot1: 102, printLand: 114, rise: 130, reveal: WF.that, silent0: 148, silent1: 188,
  turn: WF.now, sunset: 194, bulbs0: 196, bulbs1: 228, wheelOn: 218, photoJump: 236, photoRight: WF.right, cutMirror: WF.the4, spin0: 285, flip: WF.flipped, spin1: 295,
  cutFriends: WF.you2, orbit0: WF.face, orbit1: 371, cutStage: WF.so, curtain0: 401, curtain1: 421, litM: WF.both, litP: WF.versions, voteM: WF.mirror3, cutFriendsQ: WF.but, lookQ: WF.friends2,
  voteP: WF.photo3, cutBrain: WF.youre, tilt: WF.brain, love: WF.you3, cutEnd: WF.has, bubble: WF.happened, tell: WF.tell, laughCut: 749, flash2: 754, groupCut: 759, groupLand: 764, blank: 767, loopCut: 783, end: TOTAL,
} as const;

export type Look = "gold" | "dusk" | "show" | "glow";
export type Place = "walk" | "booth" | "stage" | "pier";
export const ORIGIN: Record<Place, V3> = { walk: WALK, booth: BOOTH, stage: STAGE, pier: PIER };
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 56, look: "gold", place: "walk", light: "golden" },        // THE HOOK: BEAN huge in the big oval mirror, the raccoon peeks in
  { id: 2, a: 56, b: 189, look: "gold", place: "booth", light: "golden" },     // PAL behind the camera, FLASH, the print, THAT?!, the silent compare
  { id: 3, a: 189, b: 311, look: "gold", place: "booth", light: "golden" },    // THE TURN: dusk, bulb by bulb; the photo is right; the mirror FLIPS
  { id: 4, a: 311, b: 395, look: "dusk", place: "walk", light: "golden" },     // the way your friends do: PAL looks, the lens goes round BEAN
  { id: 5, a: 395, b: 598, look: "show", place: "stage", light: "golden" },    // THE TEST: two portraits, two votes
  { id: 6, a: 598, b: 693, look: "dusk", place: "pier", light: "golden" },     // your brain isn't used to you: BEAN + his photo + the wheel
  { id: 7, a: 693, b: 783, look: "dusk", place: "booth", light: "golden" },    // HAPPENED TO YOU? + the last laugh (the group photo)
  { id: 8, a: 783, b: TOTAL, look: "gold", place: "walk", light: "golden" },   // THE LOOP: the run-up into frame 0 (the hook camera, clock -10 .. 0)
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (each has a visible cause) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["gold", "dusk", BEAT.sunset, BEAT.bulbs1, "booth"],      // the sun touches the sea, the fair lights up bulb by bulb
  ["dusk", "glow", 668, 684, "pier"],                       // "used to YOU!": the wheel goes to full glow
];
/** EVERY hard cut */
export const CUTS = [30, 56, 90, 117, 148, 168, 189, 230, 270, 311, 339, 371, 395, 442, 487, 524, 556, 598, 642, 693, 731, 749, 759, 783];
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
/** an impact SQUASH: -a at f0, springing back through 0 (use as sq: < 0 = squash) */
export const jolt = (f: number, f0: number, a = 0.1, decay = 3.6) => (f < f0 ? 0 : -a * Math.exp(-(f - f0) / decay) * Math.cos((f - f0) * 0.85));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

/** the hook clock: the loop run-up 783 .. 792 runs on -10 .. -1 */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);

// ---------------- THE PLACES (contract points; metres RELATIVE to the place's origin unless a full V3 is given) ----------------
export const HEAD_Y = 1.28, HEAD_W = 0.44;
/** WALK: the big oval mirror (the hook), its image size (m) and centre; one side mirror (round-cornered) that only reflects lights; the panel wall ends at x = WALL_X1: right of it the fair is open; the chunky round pouf the raccoon stands on (311-395) */
export const M_HOOK = { c: [0, 1.56, -1.5] as V3, w: 1.42, h: 1.94 }, M_SIDE: { c: V3; w: number; h: number; shape: "round" | "oval" }[] = [{ c: [-2.05, 1.6, -1.45], w: 1.15, h: 1.75, shape: "round" }];
export const WALL_X1 = 1.06;
export const POUF: { c: V3; r: number; h: number } = { c: [0.74, 0, 0.02], r: 0.44, h: 0.5 };
/** BOOTH: the chunky solid COUNTER (x0, x1, top, z0, z1) everybody stands behind; the booth body; the slot; the PHOTOS sign; the box CAMERA on the counter; the standing mirror M2; print spots */
export const COUNTER = { x0: -1.7, x1: 3.1, top: 0.6, z0: 0.08, z1: 0.86 };
export const BOOTH_BODY = { c: [1.72, 0, -2.0] as V3, w: 2.5, h: 2.95, d: 1.1 }, SLOT: V3 = [0.78, 1.5, -1.4], SIGN = { c: [1.72, 2.42, -1.38] as V3, w: 1.62, h: 0.46 }, CAMBOX = { c: [1.78, 0.6, 0.42] as V3, w: 1.02, h: 0.56, d: 0.46 };
export const M2 = { c: [-0.72, 1.62, -1.35] as V3, w: 1.12, h: 1.56 };
/** the print (paper) and its image; where it lies (face down), where it stands (base centre) */
export const PRINT = { w: 0.74, h: 0.9, iw: 0.64, ih: 0.68, iy: 0.055 }, LIE: V3 = [0.32, 0.62, 0.5], STAND1: V3 = [0.48, 0.6, 0.22], STAND2: V3 = [0.44, 0.76, 0.1], STAND3: V3 = [0.62, 0.6, 0.2];
/** STAGE: portraits (image size, centres), the plinth they stand on (top), the curtain plane, the box of the raccoon */
export const PORT = { w: 1.3, h: 1.74, y: 2.36, z: -2.62, xM: -0.82, xP: 0.82 }, PLINTH_TOP = 1.2, CURTAIN_Z = -2.12;
/** PIER: the solid round-cornered block the photo stands on (top), print base */
export const BLOCK = { c: [0.52, 0, -0.02] as V3, w: 0.8, h: 0.62, d: 0.62 }, STAND_PIER: V3 = [0.42, 0.62, 0.02];
/** THE FERRIS WHEEL relative to the place origin [x, y, z, R] (background; one per place, the backdrop moves with the place) */
export const WHEEL: Record<Place, [number, number, number, number]> = { walk: [13, 8.6, -25, 7.4], booth: [1.5, 9.4, -30, 7.6], stage: [0, 13, -30, 9], pier: [0.6, 8.2, -20, 7.4] };
/** THE SUN disc: degrees right of -z + elevation (its centre; the sea horizon = 0) + radius; it sinks during THE TURN */
export const sunDeg = (f: number): [number, number, number] => (shotAt(f).id === 3 && f < 230 ? [-19, k1(f, [[189, 5.4], [230, 2.4]]), 3.6] : [-24, 9, 3.2]);

// ================================================================ THE TABLE ================================================================
/** FLASHES: soft warm bloom of 4 frames max (k at f, f+1, f+2, f+3), never a white frame */
export const FLASHES = [{ f: BEAT.flash1, at: at(BOOTH, 1.38, 1.36, 0.45) }, { f: BEAT.flash2, at: at(BOOTH, 0.1, 1.6, 2.2) }];
export const FLASH_ENV = [0.62, 0.42, 0.22, 0.08];
export const flashK = (f: number) => { for (const q of FLASHES) { const d = Math.floor(f + 1e-6) - q.f; if (d >= 0 && d < 4) return FLASH_ENV[d]; } return 0; };
/** THE LANDINGS (thud / tap + dust + camera bump): prints, the crowd, the friends */
export type Land = { f: number; id: "print" | "printStand" | "crowd" | "friends" | "group"; p: V3; w: number; kick: number };
export const LANDS: Land[] = [
  { f: BEAT.printLand, id: "print", p: at(BOOTH, ...LIE), w: 0.7, kick: 0.5 }, { f: BEAT.photoRight, id: "printStand", p: at(BOOTH, 0.31, STAND2[1], 0.25), w: 0.7, kick: 0.9 },
  { f: BEAT.voteM, id: "crowd", p: at(STAGE, PORT.xM, 0, -1.95), w: 1.5, kick: 0.9 }, { f: BEAT.voteP, id: "friends", p: at(STAGE, PORT.xP, 0, -1.95), w: 1.7, kick: 1.4 }, { f: BEAT.groupLand, id: "group", p: at(BOOTH, ...STAND3), w: 0.7, kick: 0.8 },
];
/** DROPS of prints: slot = it starts to slide out, off = it lets go, land */
export const DROPS = [{ id: "print", slot: BEAT.slot0, off: BEAT.slot1, land: BEAT.printLand }, { id: "group", slot: BEAT.groupCut - 1, off: BEAT.groupCut, land: BEAT.groupLand }];
/** FLIPS: rev = the print turns over toward us (THAT?!); mirror = the whole reflected world turns round (its middle ON 290) */
export const FLIPS = [{ id: "reveal", a: BEAT.rise, mid: BEAT.reveal, b: 139 }, { id: "jump", a: BEAT.photoJump, mid: 243, b: BEAT.photoRight }, { id: "mirror", a: BEAT.spin0, mid: BEAT.flip, b: BEAT.spin1 }];
export const VOTES = [{ f: BEAT.voteM, side: "M", who: "crowd", n: 7 }, { f: BEAT.voteP, side: "P", who: "friends", n: 3 }] as const;
/** THE RACCOON'S PHOTOBOMBS: the frame it is seen perfect + the picture; its sparkle pops 3 frames later (SPARKS) */
export const BOMBS = [{ f: 4, pic: "hook" }, { f: BEAT.flash1, pic: "print" }, { f: BEAT.reveal, pic: "print" }, { f: 299, pic: "m2" }, { f: BEAT.litM, pic: "portM" }, { f: BEAT.litP, pic: "portP" }, { f: BEAT.flash2, pic: "group" }, { f: BEAT.groupLand, pic: "group" }] as const;
/** sparkles (a soft four-point star, 10 frames): in = inside a picture | on the real raccoon | on the hook mirror's rim */
export const SPARKS: { f: number; in: PicId | "rac" | "rim" }[] = [{ f: 0, in: "rim" }, { f: 14, in: "hook" }, { f: 33, in: "hook" }, { f: 138, in: "print" }, { f: 176, in: "print" }, { f: 256, in: "print" }, { f: 302, in: "m2" }, { f: 454, in: "portM" }, { f: 466, in: "portP" }, { f: 684, in: "pier" }, { f: 755, in: "rac" }, { f: 767, in: "group" }, { f: 774, in: "rac" }];
export const sparkK = (f: number, where: PicId | "rac" | "rim") => SPARKS.reduce((m, s) => { const d = (s.in === "rim" || f >= BEAT.loopCut ? wrapF(f) : f) - s.f; return s.in === where && d >= -2 && d < 10 ? Math.max(m, Math.sin(((d + 2) / 12) * Math.PI)) : m; }, 0);
/** LIGHT CHANGES (sound: soft clicks / swells) */
export const LIGHTS = [{ f: BEAT.bulbs0, id: "bulbs", to: BEAT.bulbs1 }, { f: BEAT.wheelOn, id: "wheel" }, { f: BEAT.curtain0, id: "curtain", to: BEAT.curtain1 }, { f: BEAT.litM, id: "litM" }, { f: BEAT.litP, id: "litP" }, { f: BEAT.love, id: "wheelFull" }] as const;
/** a garland bulb's brightness 0..1.25; u = 0..1 its place in the order (screen-left first): off until THE TURN, then one after the other with a small pop */
export const bulbK = (f: number, u: number): number => { if (f >= BEAT.loopCut || f < BEAT.bulbs0) return 0; const d = f - (BEAT.bulbs0 + u * (BEAT.bulbs1 - BEAT.bulbs0)); return d < 0 ? 0 : d < 3 ? 1.25 * smooth(d / 3) : 1 + 0.25 * Math.exp(-(d - 3) / 3); };
/** the wheel's light: 0 off, 1 lit, 1.7 full glow (680) */
export const wheelK = (f: number) => (f < BEAT.wheelOn || f >= BEAT.loopCut ? 0 : f < 598 ? smooth((f - BEAT.wheelOn) / 12) : f < 693 ? k1(f, [[598, 0.85], [668, 0.95], [682, 1.7]]) : 1.1);
/** the wheel's slow turn (rad), loops */
export const wheelA = (f: number) => (2 * Math.PI * loopF(f)) / TOTAL / 2;
/** the stage: curtain 0 shut .. 1 open; a portrait's own light 0..1 */
export const curtainAt = (f: number) => mv(f, 0, [[BEAT.curtain0 - 4, BEAT.curtain1 - BEAT.curtain0 + 4, 1, 0.05, 0.03]]);
export const litAt = (side: "M" | "P", f: number) => { const f0 = side === "M" ? BEAT.litM : BEAT.litP; let k = f < 442 ? 0.55 : f < f0 ? 0.3 : 0.3 + 0.7 * smooth((f - f0) / 3) + 0.3 * Math.exp(-Math.max(0, f - f0 - 3) / 3); if (f >= 487) k = (side === "M") === (f < 524) ? 1 : 0.6; return k; };
/** a portrait hops on its plinth when its voters land */
export const portJolt = (side: "M" | "P", f: number) => jolt(f, side === "M" ? BEAT.voteM : BEAT.voteP, side === "M" ? 0.05 : 0.08, 4);

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this + follow-through) ----------------
export type Who = "bean" | "pal" | "rac" | "ada" | "bo";
export type Costume = "sweater" | "labcoat" | "pal" | "ada" | "bo" | "rac";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the feet); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR
 *  (0 open .. 1 shut; screen-left / right eye); look [x, y] (y + = down); wide 0..1; brow (up +, px); bL / bR (extra per side); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1
 *  down); neck (m); shrug (m); bend (waist, rad); arm / armUp (m, both mittens further out / up); worry (px); star 0..1 = THE RACCOON's movie-star face (sly lids, one brow up, perfect smile) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; arm: number; armUp: number; worry: number; star: number; costume: Costume };
const COST: Record<Who, Costume> = { bean: "sweater", pal: "pal", rac: "rac", ada: "ada", bo: "bo" };
const P0 = (who: Who, p: V3 = [0, 0, 0], o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, arm: 0, armUp: 0, worry: 0, star: 0, costume: COST[who], ...o });
const OFF: Pose = { ...P0("bean", [0, -50, 0]), on: false };
/** a MOVE track: from v0, each [f0, frames, to, anticipation, overshoot] winds up the other way, whips over, overshoots, settles */
export const mv = (f: number, v0: number, M: number[][]): number => {
  let v = v0;
  for (const [f0, d, to, an = 0.12, ov = 0.1] of M) { if (f < f0) break; const u = (f - f0) / d, D = to - v; v += D * (u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.4) * Math.cos((f - f0 - d) * 0.9)); }
  return v;
};
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft two-frame landing squash that rings out */
const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0, air: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)), air: 0 };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))), air: Math.sin(u * Math.PI) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]), air: 0 };
};
const hop = (o: Pose, f: number, f0: number, h?: number, n?: number, an?: number, sq?: number) => { const q = hopA(f, f0, h, n, an, sq); o.hop += q.y; o.sq += q.sq; o.arm += 0.035 * q.air; o.armUp += 0.03 * q.air; };
/** the eyes run ahead of the head by 2 frames */
const lead = (T: (f: number) => number, f: number, k = 1.9) => Math.max(-1, Math.min(1, k * T(f + 2)));
/** every staged hop is written with hop(); hopsAll() at the foot of this file reads the landings back off the poses (sound: cues.mjs) */
const TOP = COUNTER.top;

/** THE HOOK, clock w (-10 .. 56): BEAN's winning poses in the mirror (seen by himself), the raccoon rising from the lower corner. These two live INSIDE the picture "hook". */
const hookBean = (w: number): Pose => {
  const o = P0("bean"); o.turn = mv(w, 0.12, [[8, 6, -0.42], [25, 6, 0.42], [44, 6, 0.05]]); o.look = [lead((g) => mv(g, 0.12, [[8, 6, -0.42], [25, 6, 0.42], [44, 6, 0.05]]), w, 0.9), 0.03];
  o.mouth = "grin"; o.mk = 1; o.blush = 0.9; o.tilt = mv(w, -0.05, [[8, 5, 0.13], [25, 5, -0.13], [44, 6, 0]]); o.lean = mv(w, 0, [[8, 5, -0.04], [25, 5, 0.04], [44, 6, 0]]); o.brow = k1(w, [[-10, 5], [8, 5], [13, 12], [22, 6], [30, 13], [42, 6]]);
  hop(o, w, 7, 0.07, 6, 4, 0.13); hop(o, w, 24, 0.09, 6, 4, 0.14); o.happy = Math.max(win(w, 13, 23), win(w, 31, 42)); o.shrug = 0.02 * (win(w, 12, 24) + win(w, 30, 43)); o.arm += 0.03 * (win(w, 12, 24) + win(w, 30, 43)); o.armUp += 0.05 * (win(w, 12, 24) + win(w, 30, 43)); return o;
};
const hookRac = (w: number): Pose => { const o = P0("rac"); o.star = k1(w, [[-10, 0.2], [4, 0.4], [14, 1]]); o.tilt = mv(w, -0.12, [[13, 5, 0.12], [30, 5, -0.14]]); o.turn = mv(w, 0.5, [[10, 5, 0], [28, 5, 0.25], [40, 5, 0]]); o.sq = jolt(w, 13, 0.08) + jolt(w, 31, 0.1); return o; };

/** SHOT 2 */
const snapBean = (f: number): Pose => {
  if (f < 90) return OFF;   // (PAL's shot)
  const o = P0("bean", at(BOOTH, f < 117 ? 0.04 : f < 148 ? 0.0 : -0.02, 0, -0.14)), T = (g: number) => mv(g, 0.35, [[96, 6, 0.6], [111, 5, 0.35], [119, 6, 0.15], [133, 4, 0], [148, 5, 0.6, 0.05, 0.04], [156, 5, -0.6], [163, 4, 0.55]]); o.turn = T(f);
  o.look = [lead(T, f), k1(f, [[90, 0], [102, -0.2], [112, 0.8], [130, 0.85], [134, 0.2], [148, 0.35], [155, 0.3], [158, -0.1], [163, 0.3]])]; o.pitch = k1(f, [[104, 0], [114, 0.55], [130, 0.6], [134, -0.2], [148, 0.15]]);
  o.mouth = f < 117 ? "grin" : f < 131 ? "smile" : f < 148 ? "o" : "flat"; o.mk = f < 117 ? 0.8 : f < 131 ? 0.4 : 0.7; o.wide = k1(f, [[100, 0.1], [116, 0.4], [131, 0.4], [135, 1], [148, 0.7]]); o.brow = k1(f, [[90, 5], [128, 7], [135, 17], [148, 6]]); o.worry = 11 * win(f, 148, 175, 5, 3);
  hop(o, f, 91, 0.05, 6, 1, 0.12); o.sq += jolt(f, BEAT.printLand, 0.07) - 0.05 * win(f, 128, 133, 2, 2); o.bend = mv(f, 0, [[110, 6, 0.06], [118, 6, 0.05], [133, 4, -0.07, 0.1, 0.25], [149, 5, 0.05], [157, 5, -0.05]]); o.tilt = k1(f, [[90, -0.05], [104, 0.06], [118, -0.04], [134, 0.05], [148, 0.08], [156, -0.08], [165, 0.1]]);
  o.shrug = 0.03 * win(f, 134, 160, 2, 10); return f >= 168 ? OFF : o;
};
const snapPal = (f: number): Pose => {
  const cam = f < 90, o = P0("pal", cam ? at(BOOTH, CAMBOX.c[0], 0.24, -0.16) : at(BOOTH, f < 148 ? 0.61 : 1.16, 0, -0.14));
  if (f >= 90 && (f < 117 || (f >= 148 && f < 168))) return OFF;
  if (cam) { o.turn = mv(f, 0.3, [[62, 6, -0.3], [74, 6, 0]]); o.look = [lead((g) => mv(g, 0.3, [[62, 6, -0.3], [74, 6, 0]]), f), 0.05]; o.mouth = "grin"; o.mk = 0.9; hop(o, f, 60, 0.05, 7, 3, 0.12); o.sq += -0.09 * win(f, 78, 88, 4, 1) + jolt(f, 87, 0.1); o.lidL = 0.9 * win(f, 76, 90, 3, 1); o.tilt = k1(f, [[56, -0.08], [66, 0.09], [78, -0.1], [86, -0.12], [89, 0]]); o.brow = k1(f, [[56, 4], [80, 4], [87, 13]]); o.bend = mv(f, 0, [[62, 6, 0.05], [75, 6, -0.04]]); return o; }
  const T = (g: number) => mv(g, -0.35, [[133, 4, 0], [170, 5, -0.55], [178, 4, -0.95], [184, 4, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[117, 0.85], [130, 0.85], [134, 0], [169, 0.3], [176, 0.35], [179, 0], [189, 0.03]])]; o.pitch = k1(f, [[117, 0.6], [130, 0.6], [135, -0.1], [169, 0.2], [178, 0]]);
  o.mouth = f < 131 ? "grin" : f < 148 ? "o" : f < 183 ? "purse" : "grin"; o.mk = f < 148 ? 0.8 : f < 183 ? 0.7 : 1; o.wide = k1(f, [[117, 0.2], [133, 0.9], [150, 0.5], [168, 0.2]]); o.brow = k1(f, [[117, 5], [134, 13], [168, 0], [172, 9], [182, 12]]); o.bL = 10 * win(f, 170, 183, 3, 2); o.happy = win(f, 184, 200);
  hop(o, f, 118, 0.04, 5, 1, 0.1); o.bend = mv(f, -0.04, [[133, 4, 0.06, 0.1, 0.2], [170, 6, -0.15], [178, 5, 0.02], [184, 4, 0.03]]); o.sq += -0.05 * win(f, 128, 133, 2, 2) + jolt(f, 185, 0.09); o.tilt = k1(f, [[117, 0.05], [135, -0.06], [168, 0.06], [174, 0.12], [180, -0.05], [186, 0.08]]); return o;
};
const snapRac = (f: number): Pose => {
  if (f < 90) return OFF;
  const o = P0("rac", f < 117 ? at(BOOTH, 0.93, TOP, 0.2) : f < 148 ? at(BOOTH, -0.63, TOP, 0.16) : at(BOOTH, f < 168 ? -0.72 : 1.5, TOP, 0.4));
  if (f >= 148) return OFF;   // (he poses in the picture, large)
  const T = (g: number) => mv(g, 0, [[92, 5, -0.6], [108, 5, -0.5], [121, 5, 0.2], [133, 5, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[90, -0.4], [103, -0.8], [113, 0.8], [131, 0.7], [135, 0]])]; o.wide = f < 131 ? 0.7 : 0; o.star = f < 133 ? 0 : win(f, 133, 160, 3, 1); o.pitch = k1(f, [[90, -0.5], [104, -0.4], [113, 0.5], [130, 0.5], [135, 0]]);
  hop(o, f, 92, 0.05, 6, 1, 0.14); o.sq += jolt(f, BEAT.printLand + 1, 0.1); hop(o, f, 122, 0.05, 5, 3, 0.12); o.tilt = k1(f, [[90, 0], [98, -0.1], [112, 0.08], [128, -0.08], [138, 0.12]]); return o;
};
/** SHOT 3: the sky, the bulbs; the photo is right; the mirror is flipped */
const turnBean = (f: number): Pose => {
  const o = P0("bean", at(BOOTH, f < 230 ? 0.02 : f < 270 ? -0.33 : 0.27, 0, f < 270 ? -0.14 : -0.3)), T = (g: number) => mv(g, 0, [[191, 6, -0.6], [206, 6, -0.1], [216, 6, 0.5], [230, 1, 0.1], [234, 6, 0.55], [251, 5, 0.1], [258, 5, 0], [272, 6, -0.62], [294, 6, -0.4], [303, 6, 0]]); o.turn = T(f);
  o.look = [lead(T, f), k1(f, [[189, 0.03], [194, -0.1], [204, -0.75], [226, -0.8], [230, 0], [236, 0.4], [244, -0.3], [251, 0.05], [284, 0.05]])]; o.pitch = k1(f, [[194, 0], [204, -0.45], [226, -0.5], [230, 0], [238, 0.2], [250, 0]]);
  o.mouth = f < 200 ? "flat" : f < 230 ? "o" : f < 250 ? "o" : f < 270 ? "flat" : f < 286 ? "smile" : f < 303 ? "o" : "half"; o.mk = f < 230 ? 0.4 : f < 250 ? 0.3 : 0.7; o.wide = k1(f, [[194, 0.1], [204, 0.6], [226, 0.7], [232, 0.3], [250, 0.7], [270, 0.2], [284, 0.3], [291, 1], [304, 0.6]]); o.brow = k1(f, [[189, 0], [204, 10], [228, 11], [234, 3], [250, 13], [268, 6], [286, 4], [291, 17], [310, 8]]);
  o.tilt = k1(f, [[189, 0.03], [204, -0.1], [218, 0.09], [230, 0], [250, 0], [258, 0.03], [272, 0], [292, 0.04], [304, -0.06], [310, 0]]); o.bend = mv(f, 0, [[200, 7, -0.05], [214, 6, 0.05], [230, 1, 0], [251, 3, -0.06, 0.1, 0.25], [273, 6, -0.05], [290, 3, 0.07, 0.1, 0.25], [303, 6, 0]]); hop(o, f, 222, 0.05, 6, 3, 0.1); hop(o, f, 291, 0.1, 7, 2, 0.15); o.sq += jolt(f, BEAT.photoRight, 0.09); o.shrug = 0.025 * win(f, 290, 306, 2, 6); return o;
};
const turnRac = (f: number): Pose => {
  if (f >= 230) return OFF;
  const o = P0("rac", at(BOOTH, 0.77, TOP, 0.24)), T = (g: number) => mv(g, 0, [[193, 6, -0.6], [209, 6, 0], [219, 6, 0.55]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[194, -0.1], [205, -0.8], [226, -0.8]])]; o.pitch = k1(f, [[196, 0], [206, -0.5]]); o.wide = 0.8; o.tilt = k1(f, [[189, 0.05], [204, -0.1], [220, 0.1]]); hop(o, f, 224, 0.05, 6, 3, 0.13); return o;
};
/** SHOT 4: PAL (and the raccoon) look at BEAN; the round move about BEAN; "do!" */
const friendPal = (f: number): Pose => {
  if (f >= 339) return OFF; const o = P0("pal", at(WALK, -0.04, 0, 0)), T = (g: number) => mv(g, -0.35, [[317, 7, 0], [329, 6, -0.12]]); o.turn = T(f); o.look = [lead(T, f), 0.03]; o.mouth = f < 320 ? "smile" : "grin"; o.mk = 0.8; o.wide = 0.45; o.blush = 1; o.brow = k1(f, [[311, 2], [320, 9], [336, 7]]); o.happy = win(f, 329, 336);
  hop(o, f, 312, 0.04, 6, 1, 0.1); o.tilt = k1(f, [[311, -0.05], [322, 0.1], [336, 0.04]]); o.bend = mv(f, 0, [[318, 7, 0.05], [329, 6, -0.03]]); o.shrug = 0.02 * win(f, 327, 340, 4, 2); return o;
};
const friendBean = (f: number): Pose => {
  if (f < 339) return OFF; const o = P0("bean", at(WALK, -0.2, 0, 0.1)), T = (g: number) => mv(g, -0.25, [[348, 9, 0.12], [360, 8, 0], [373, 5, 0.25], [384, 6, -0.05]]); o.turn = T(f); o.look = [lead(T, f, 1.2), 0.03]; o.mouth = "grin"; o.mk = k1(f, [[339, 0.5], [356, 0.9], [371, 1]]); o.blush = 0.95; o.happy = Math.max(win(f, 357, 367), win(f, 374, 388, 3, 3)); o.brow = k1(f, [[339, 3], [356, 7], [372, 13], [388, 6]]);
  hop(o, f, 372, 0.12, 8, 4, 0.15); hop(o, f, 385, 0.05, 6, 3, 0.1); o.tilt = k1(f, [[339, -0.06], [352, 0.07], [364, -0.05], [376, 0.1], [390, 0]]); o.bend = mv(f, 0, [[348, 9, 0.04], [372, 5, -0.06], [384, 6, 0.03]]); return o;
};
const friendRac = (f: number): Pose => { const o = P0("rac", at(WALK, POUF.c[0], POUF.h, POUF.c[2])), T = (g: number) => mv(g, -0.4, [[322, 6, 0.1], [331, 5, -0.5], [350, 8, -0.3], [373, 5, 0]]); o.turn = T(f); o.look = [lead(T, f), 0.03]; o.wide = f < 371 ? 0.5 : 0; o.star = win(f, 372, 420, 4, 1); hop(o, f, 325, 0.05, 6, 3, 0.13); hop(o, f, 375, 0.1, 8, 3, 0.15); o.tilt = k1(f, [[311, 0], [324, 0.12], [350, -0.08], [380, 0.12]]); if (f >= 339 && f < 371) o.on = false; return o; };
/** SHOT 5: BEAN the scientist, the friends */
const stageBean = (f: number): Pose => {
  if (f >= 487) return OFF; const wide = f >= 442, o = P0("bean", at(STAGE, wide ? -0.12 : -0.12, 0, wide ? 0.35 : 0), { costume: "labcoat" }), T = (g: number) => mv(g, 0, [[404, 6, -0.4], [416, 6, 0.4], [428, 6, 0], [448, 5, -0.55], [460, 5, 0.55], [474, 6, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[403, 0], [408, -0.4], [426, -0.3], [430, 0.03], [447, -0.7], [470, -0.7], [476, 0.03]])];
  o.mouth = "grin"; o.mk = 0.85; o.happy = Math.max(win(f, 430, 440), win(f, 477, 500)); hop(o, f, 397, 0.06, 7, 2, 0.12); hop(o, f, 429, 0.08, 7, 4, 0.13); hop(o, f, 451 - 6, 0.06, 6, 3, 0.12); hop(o, f, 463 - 6, 0.06, 6, 3, 0.12); hop(o, f, 475, 0.07, 7, 3, 0.13); o.brow = k1(f, [[395, 4], [404, 11], [424, 8], [440, 6], [451, 12], [474, 6]]); o.wide = 0.3 * win(f, 403, 428, 3, 3);
  o.tilt = k1(f, [[395, -0.04], [410, 0.08], [424, -0.06], [438, 0], [451, -0.1], [463, 0.1], [476, 0]]); o.bend = mv(f, 0, [[404, 6, -0.04], [417, 6, 0.04], [430, 5, 0]]); o.arm += 0.03 * win(f, 404, 440, 4, 6); o.armUp += 0.05 * win(f, 404, 440, 4, 6); return o;
};
/** the raccoon's drum is taller than it was built (x this): his feet stay above the caption */
export const DRUM_UP = 1.36;
const stageRac = (f: number): Pose => { if (f >= 487) return OFF; const o = P0("rac", at(STAGE, f < 442 ? 0.57 : 0.63, 0.5 * DRUM_UP, -0.02)), T = (g: number) => mv(g, -0.4, [[406, 6, 0], [418, 6, -0.6], [430, 5, 0], [447, 5, -0.5], [456, 6, 0.3], [470, 6, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[404, 0], [409, -0.6], [426, -0.5], [430, 0]])]; o.wide = f < 428 ? 0.7 : 0; o.star = win(f, 429, 487, 3, 1); hop(o, f, 407, 0.06, 6, 3, 0.14); hop(o, f, 431, 0.07, 6, 3, 0.14); o.tilt = k1(f, [[395, 0.05], [410, -0.1], [432, 0.12]]); return o; };
/** THE FRIENDS: [x at the question, x start of the vote, x landing (all rel. STAGE)] */
const FR3: Record<"ada" | "pal" | "bo", [number, number, number]> = { ada: [-0.69, -0.47, 0.2], pal: [0, 0.22, 0.88], bo: [0.74, 0.96, 1.61] };
const stageFriend = (who: "ada" | "pal" | "bo", f: number): Pose => {
  if (f < 524) return OFF; const X = FR3[who], i = ["ada", "pal", "bo"].indexOf(who), s = i - 1;
  if (f < 556) { const o = P0(who, at(STAGE, X[0], 0, i === 1 ? 0.92 : 0.86)), T = (g: number) => mv(g, i === 1 ? 0 : -0.5 * s, i === 1 ? [[529, 5, -0.55], [538, 5, 0.55], [547, 5, 0]] : [[535 + i, 5, -0.6 * s], [547, 5, 0]]); o.turn = T(f); o.look = [lead(T, f), 0.03]; o.mouth = f < 546 ? "purse" : "grin"; o.mk = 0.9; o.brow = k1(f, [[524, 2], [536, 11], [548, 8]]); o.wide = 0.35; o.happy = win(f, 548, 560); hop(o, f, 527 + i * 2, 0.05, 6, 3, 0.1); hop(o, f, 545 + i, 0.05, 6, 3, 0.11); o.tilt = (i === 1 ? 1 : -s) * k1(f, [[524, 0.03], [534, 0.1], [542, -0.09], [550, 0.03]]); o.shrug = 0.03 * win(f, 535, 546, 3, 4); return o; }
  const h = [[558, 6, 0.16, 0.12], [566, 9, 0.84, 0.5]], o = P0(who, at(STAGE, X[1], 0, -2.0)); let x = X[1]; const D = X[2] - X[1], L = [0, 0, 0][i];
  { const u1 = clamp01((f - h[0][0] - i) / h[0][1]), u2 = clamp01((f - h[1][0] + L) / h[1][1]); x += D * (0.16 * u1 + 0.84 * u2); hop(o, f, h[0][0] + i, 0.1, 6, 2, 0.13); hop(o, f, h[1][0], 0.3, 9, 3, 0.2); }
  o.p = at(STAGE, x, 0, -2.0); hop(o, f, 583 + i * 2, 0.08, 7, 3, 0.12); o.turn = mv(f, 0.4, [[567, 5, 0.3], [578, 5, -0.4 * s], [588, 5, 0]]); o.look = [f < 575 ? 0.6 : -0.3 * s, k1(f, [[556, 0], [576, 0], [580, -0.8], [587, 0]])]; o.pitch = k1(f, [[576, 0], [581, -0.5], [588, 0]]); o.mouth = "grin"; o.mk = 1; o.happy = Math.max(win(f, 567, 576), win(f, 586, 600)); o.brow = 8; o.tilt = -s * 0.05 + 0.05 * Math.sin((f - 556) * 0.2 + i); return o;
};
/** THE CROWD of little BEANs (each likes HIS mirror face): they stand between the portraits, hop once on "picked", all land at the mirror portrait ON 505 */
export type Mini = { i: number; s: number; pose: Pose };
const CROWD = [[-0.52, 0], [0, 0.03], [0.52, 0], [-0.78, -0.2], [-0.27, -0.22], [0.27, -0.21], [0.78, -0.2]];
export const crowdAt = (f: number): Mini[] => (f < 487 || f >= 524 ? [] : CROWD.map(([dx, dz], i) => {
  const o = P0("bean"), X1 = PORT.xM + dx * 0.82 + 0.05, X0 = X1 + 0.3, d = (i % 3) * 0.7, u1 = clamp01((f - 491 - d) / 5), u2 = clamp01((f - 497) / 8); hop(o, f, 491 + d, 0.08, 5, 2, 0.13); hop(o, f, 497, 0.17, 8, 2, 0.2); hop(o, f, 510 + (i * 5) % 7, 0.1, 6, 3, 0.14);
  o.p = at(STAGE, X0 + (X1 - X0) * (0.14 * u1 + 0.86 * u2), 0, -1.86 + dz); o.turn = mv(f, -0.4, [[506, 5, (i % 2 ? 0.35 : -0.35)], [515, 5, 0]]); o.look = [-0.2, f > 506 && f < 512 ? -0.8 : 0]; o.mouth = "grin"; o.mk = 1; o.happy = win(f, 508 + (i % 3), 530, 3, 1); o.tilt = 0.08 * Math.sin(f * 0.22 + i * 1.7); o.blush = 0.9; return { i, s: 0.57, pose: o };
}));
/** SHOT 6: BEAN and his photo (the picture copies him from 642 on) */
const brainBean = (f: number): Pose => {
  const o = P0("bean", at(PIER, -0.36, 0, 0)), T = (g: number) => mv(g, 0.5, [[606, 6, 0.1], [616, 6, 0.55], [630, 7, 0.35], [643, 7, 0.5], [668, 8, 0.3], [679, 6, 0]]); o.turn = T(f); o.look = [lead(T, f, 1.5), k1(f, [[598, 0.15], [640, 0.1], [676, 0.05]])];
  o.mouth = f < 612 ? "frown" : f < 640 ? "flat" : f < 660 ? "purse" : f < 672 ? "half" : "grin"; o.mk = f < 660 ? 0.6 : f < 672 ? k1(f, [[660, 0.2], [670, 0.9]]) : k1(f, [[672, 0.4], [681, 1]]); o.worry = k1(f, [[598, 12], [612, 10], [640, 5], [660, 0]]); o.brow = k1(f, [[598, 2], [640, 0], [648, 6], [668, 5], [681, 11]]); o.wide = 0.25 * win(f, 644, 676, 5, 5); o.happy = win(f, 683, 700, 4, 1); o.blush = k1(f, [[598, 0.5], [670, 0.6], [684, 1]]);
  o.tilt = mv(f, -0.05, [[604, 7, 0.06], [645, 8, -0.2, 0.08, 0.06], [658, 8, 0.18, 0.08, 0.06], [674, 8, 0.02]]); o.bend = mv(f, 0.02, [[606, 8, -0.02], [645, 8, -0.045], [658, 8, 0.045], [674, 8, 0]]); o.sq = -0.03 * win(f, 598, 612, 1, 8) + 0.02 * win(f, 678, 693, 5, 1); hop(o, f, 681, 0.05, 7, 4, 0.1); o.shrug = 0.02 * win(f, 676, 693, 4, 2); return o;
};
/** SHOT 7: HAPPENED TO YOU? + THE LAST LAUGH */
const endAct = (who: "bean" | "pal" | "rac", f: number): Pose => {
  const bean = who === "bean", rac = who === "rac", grp = f >= BEAT.groupCut, X = grp ? { bean: -0.07, pal: 9, rac: -0.64 }[who] : f >= BEAT.laughCut ? { bean: -0.17, pal: 0.82, rac: 0.33 }[who] : { bean: -0.02, pal: 0.665, rac: -0.64 }[who], s = bean ? 1 : -1, L = bean ? 0 : rac ? 3 : 1.6;
  if (who === "pal" && grp) return OFF;
  const o = P0(who, at(BOOTH, X, rac ? TOP : 0, rac ? 0.16 : -0.14)), T = (x: number) => mv(x, rac ? 0.4 : 0.35 * s, [[698 + L, 5, 0], [716 + L, 5, 0.35 * s], [724 + L, 5, 0], [741 + L, 5, 0.35 * s], [746, 4, 0], [761, 4, rac ? 0 : 0.6], [767, 5, 0]]); o.turn = T(f); o.look = [lead(T, f), k1(f, [[733, 0.03], [738, 0.7], [743, 0.7], [745, 0.03], [761, 0.2], [765, 0.3], [768, 0.03]])];
  hop(o, f, 696 + L, 0.05, 6, 3, 0.1); hop(o, f, 704 + L, 0.1, 8, 4, 0.14); hop(o, f, 731 + L, 0.07, 7, 3, 0.12); o.mouth = f < 759 ? "grin" : f < 766 ? "o" : "flat"; o.mk = f < 759 ? 1 : 0.4; o.blush = f < 759 ? 0.95 : 0.6; o.happy = Math.max(win(f, 705 + L, 715 + L), win(f, 732 + L, 740 + L)); o.brow = k1(f, [[693, 4], [705, 10], [718, 5], [732, 10], [746, 6], [760, 6], [764, 13], [768, -2]]);
  o.tilt = s * k1(f, [[693, 0.02], [706, 0.08], [718, 0], [732, -0.07], [743, 0.06], [749, 0.05], [759, 0], [765, 0.05], [769, 0]]); o.bend = mv(f, 0, [[705, 5, -0.03 * s], [718, 5, 0.03 * s], [732, 5, 0], [750, 4, -0.03 * s]]);
  if (rac) { o.wide = f < 746 ? 0.5 : 0; o.star = f < 749 ? 0 : f < 759 ? win(f, 749, 800, 3, 1) : k1(f, [[759, 0.4], [769, 1]]); if (f >= 749 && f < 759) {   /* THE GAG: he shoots up from below, right in front of the lens, and lands between them ON the flash */ const R = [[749, -0.86, 1.0], [750, -0.22, 1.0], [751, 0.14, 0.88], [752, 0.25, 0.66], [753, 0.15, 0.5], [754, 0, 0.4]], n = Math.min(4, Math.max(0, Math.floor(f - 749))), q = clamp01(f - R[n][0]), y = R[n][1] + (R[n + 1][1] - R[n][1]) * q; o.p = at(BOOTH, 0.33, TOP + Math.min(0, y), R[n][2] + (R[n + 1][2] - R[n][2]) * q); o.hop = Math.max(0, y); o.sq = f < 754 ? 0.1 * clamp01((753 - f) / 2) : jolt(f, 754, 0.17); } else if (f >= 743 && f < 749) o.sq -= 0.13 * smooth((f - 743) / 4); if (grp) hop(o, f, 768, 0.08, 5, 3, 0.14); o.tilt += grp ? 0.12 * smooth((f - 768) / 5) : 0; }
  else { if (f >= 749 && f < 759) { const b = win(f, 752, 759, 2, 2); o.lidL = bean ? 0.95 * b : 0.6 * b; o.lidR = bean ? 0.5 * b : 0.95 * b; o.mouth = f >= 753 ? (bean ? "crook" : "wobble") : "grin"; } if (grp) { o.sq += jolt(f, BEAT.groupLand, 0.08); const d = smooth((f - 767) / 4); o.lidL = o.lidR = 0.34 * d; o.wide = 0.6 * (1 - d) + 0.45 * d; } }
  return o;
};
const BL: Record<Who, number[]> = { bean: [104, 124, 153, 165, 197, 240, 262, 278, 346, 367, 411, 436, 471, 602, 622, 638, 655, 723, 745, 778], pal: [70, 126, 174, 181, 316, 326, 531, 543, 564, 701, 727, 746], rac: [99, 118, 128, 199, 212, 318, 335, 352, 400, 421, 710, 727, 745], ada: [533, 551, 563, 590], bo: [530, 549, 590] };
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, id = shotAt(f).id; let o: Pose = OFF;
  if (id === 2) o = who === "bean" ? snapBean(f) : who === "pal" ? snapPal(f) : who === "rac" ? snapRac(f) : OFF;
  else if (id === 3) o = who === "bean" ? turnBean(f) : who === "rac" ? turnRac(f) : OFF;
  else if (id === 4) o = who === "bean" ? friendBean(f) : who === "pal" ? friendPal(f) : who === "rac" ? friendRac(f) : OFF;
  else if (id === 5) o = who === "bean" ? stageBean(f) : who === "rac" ? stageRac(f) : stageFriend(who, f);
  else if (id === 6) o = who === "bean" ? brainBean(f) : OFF;
  else if (id === 7) o = who === "bean" || who === "pal" || who === "rac" ? endAct(who, f) : OFF;
  if (!o.on) return o;
  if (o.happy < 0.1 && o.wide < 0.95) for (const p of BL[who]) { const b = lidEnv(f, p); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += (who === "rac" ? 0.012 : 0.007) * cycSin(f, 1, { bean: 0, pal: 0.4, rac: 0.7, ada: 0.2, bo: 0.55 }[who]); return o;
};
/** who CAN be in shot id (overlays keep off their faces) */
export const inShot = (id: number): Who[] => ({ 2: ["bean", "pal", "rac"], 3: ["bean", "rac"], 4: ["bean", "pal", "rac"], 5: ["bean", "rac", "ada", "pal", "bo"], 6: ["bean"], 7: ["bean", "pal", "rac"] } as Record<number, Who[]>)[id] ?? [];
export const seatAt = (_who: Who, id: number): V3 => ORIGIN[SHOTS[id - 1].place];

// ================================================================ THE PICTURES (mirrors, photos, portraits) ================================================================
// CONTRACT: every reflection and photo is ONE canvas: background (props_pic.ts) + the people drawn by cast_pic.ts drawInPic with the SAME drawing code as the 3D cards. x is ALWAYS given for the TRUE
// picture; flip = true mirrors the finished canvas (background and people together): nobody ever draws a mirrored BEAN by hand.
export type PicId = "hook" | "m2" | "m2true" | "print" | "group" | "portM" | "portP" | "pier";
/** x, y = the HEAD centre (m, from the image centre, y up); k = scale (1 = life size: head .44 m); pose = its acting (p / costume of the pose are kept) */
export type PicActor = { who: Who; x: number; y: number; k: number; pose: Pose };
/** kind mirror | photo; shape = the outline of the image; w, h = the image (m); flip; bg = the painted background; off = the slight photo look 0..1 (a touch too much flash) */
export type Pic = { id: PicId; kind: "mirror" | "photo"; shape: "oval" | "round" | "print"; w: number; h: number; flip: boolean; bg: Look; off: number; actors: PicActor[] };
/** BEAN in the weird photo: never ugly, only a bit off */
const odd = (o: Partial<Pose> = {}): Pose => P0("bean", [0, 0, 0], { lidL: 0.62, lidR: 0.12, mouth: "crook", mk: 0.9, tilt: 0.1, brow: 4, blush: 0.75, look: [0.1, 0.1], ...o });
const starP = (tilt = -0.1, o: Partial<Pose> = {}): Pose => P0("rac", [0, 0, 0], { star: 1, tilt, ...o });
const nice = (f: number): Pose => P0("bean", [0, 0, 0], { mouth: "grin", mk: 1, blush: 0.9, brow: 6, tilt: -0.05 + 0.02 * cycSin(f, 0.5) });
export const picAt = (id: PicId, f: number): Pic => {
  if (id === "hook") { const w = f < 56 || f >= BEAT.loopCut ? clockOf(f) : 0, live = f < 56 || f >= BEAT.loopCut; return { id, kind: "mirror", shape: "oval", w: M_HOOK.w, h: M_HOOK.h, flip: true, bg: live ? "gold" : "dusk", off: 0, actors: live ? [{ who: "bean", x: -0.11, y: -0.14, k: 1.36, pose: hookBean(w) }, { who: "rac", x: k1(w, [[5, 0.32], [12, 0.33], [20, 0.33], [30, 0.32]]), y: k1(w, [[-10, -0.71], [0, -0.66], [10, -0.7], [18, -0.67], [34, -0.58]]), k: k1(w, [[20, 0.76], [30, 0.78]]), pose: hookRac(w) }] : f >= 339 && f < 395 ? [{ who: "bean", x: f < 371 ? 0.2 : 0.5, y: 0.0, k: 0.9 - 0.16 * win(f, 349, 367, 7, 7), pose: { ...poseAt("bean", f / FPS), hop: 0 } }, ...(f < 371 ? [{ who: "rac" as Who, x: -0.3, y: -0.56, k: 0.62, pose: starP(-0.1) }] : [])] : f >= 311 && f < 339 ? [{ who: "pal", x: -0.53, y: 0.07, k: 0.63, pose: { ...poseAt("pal", f / FPS), hop: 0 } }] : [] }; }
  if (id === "m2" || id === "m2true") {
    const tr = id === "m2true", b = nice(f), g = f >= 230 && f < 311; 
    return { id, kind: "mirror", shape: "round", w: M2.w, h: M2.h, flip: !tr, bg: f >= 214 && f < BEAT.loopCut ? "dusk" : "gold", off: 0, actors: f >= 148 && f < 189 || (g && f >= 270) ? [{ who: "bean", x: g ? 0 : f < 189 ? -0.13 : 0.31, y: g ? 0.02 : f < 189 ? 0.0 : -0.04, k: g ? 1.12 : f < 189 ? 1.0 : 0.76, pose: (f >= 148 && f < 168) || f >= 189 ? { ...poseAt("bean", f / FPS), hop: 0, ...(tr ? { turn: 0, look: [0, 0.03] as [number, number] } : {}) } : b }, ...(tr ? [{ who: "rac" as Who, x: 0.34, y: k1(f, [[293, -0.95], [300, -0.5]]), k: 0.82, pose: starP(0.1) }] : [])] : [] };
  }
  if (id === "print") return { id, kind: "photo", shape: "print", w: PRINT.iw, h: PRINT.ih, flip: false, bg: "gold", off: 1, actors: [{ who: "bean", x: -0.075, y: 0.0, k: 0.88, pose: odd() }, { who: "rac", x: 0.19, y: -0.17, k: 0.56, pose: starP(0.12) }] };
  if (id === "pier") { const b = poseAt("bean", f / FPS), on = f >= 598 && f < 693, c = on ? smooth((f - 642) / 8) : 0, L = smooth((f - 672) / 8) * (on ? 1 : 0); return { id, kind: "photo", shape: "print", w: PRINT.iw, h: PRINT.ih, flip: false, bg: "gold", off: 1 - L, actors: [{ who: "bean", x: -0.075, y: 0.0, k: 0.88, pose: odd({ tilt: 0.1 * (1 - c) + b.tilt * c, lidL: 0.62 * (1 - L), lidR: 0.12 * (1 - L), happy: b.happy * (on ? 1 : 0), mouth: L > 0.5 ? "grin" : "crook", mk: L > 0.5 ? 1 : 0.9 }) }, { who: "rac", x: 0.19, y: -0.17, k: 0.56, pose: starP(0.12 * (1 - c) + b.tilt * c) }] }; }
  if (id === "group") return { id, kind: "photo", shape: "print", w: PRINT.iw, h: PRINT.ih, flip: false, bg: "dusk", off: 0.8, actors: [{ who: "pal", x: 0.165, y: 0.115, k: 0.69, pose: P0("pal", [0, 0, 0], { lidL: 0.6, lidR: 1, mouth: "wobble", mk: 0.8, tilt: 0.12, brow: 10 }) }, { who: "bean", x: -0.16, y: 0.105, k: 0.7, pose: odd({ lidL: 1, lidR: 0.45, tilt: -0.1 }) }, { who: "rac", x: 0.02, y: -0.185, k: 0.76, pose: starP(-0.08) }] };
  const M = id === "portM", side = M ? "M" : "P", j = portJolt(side, f);
  return { id, kind: M ? "mirror" : "photo", shape: M ? "oval" : "round", w: PORT.w, h: PORT.h, flip: M, bg: "gold", off: M ? 0 : 0.35, actors: [{ who: "bean", x: M && f >= 556 && f < 598 ? 0.16 : -0.02, y: 0.06, k: 1.34, pose: P0("bean", [0, 0, 0], { mouth: "grin", mk: 0.8, blush: 0.8, brow: 3, tilt: 0.04, sq: j * 0.5 }) }, { who: "rac", x: 0.34, y: -0.52, k: 0.92, pose: starP(0.1) }] };
};
/** the MIRROR M2's turn (rad about its own upright axis): 0 = the mirror image, PI = turned round = the true one. A small wind-up, one big half turn that is EDGE-ON exactly ON "flipped!" 290, an
 *  overshoot, settled by 302: one single turn, so a child sees one thing: he turned round */
export const m2Spin = (f: number) => { if (f < 281 || f >= 311) return 0; const a = f - BEAT.spin1; return Math.PI * smooth((f - BEAT.spin0) / (BEAT.spin1 - BEAT.spin0)) - 0.2 * win(f, 281, 287, 4, 2) + (a > 0 ? 0.26 * Math.exp(-a / 2.8) * Math.sin(a * 0.85) : 0); };

/** A PRINT in the world: c = the centre of the paper, rx (0 = upright, + = its top tips toward us, PI / 2 = lying FACE DOWN), ry, rz, s, out 0..1 (how far it is out of the slot: clip), pic */
export type PrintS = { on: boolean; pic: PicId; c: V3; rx: number; ry: number; rz: number; s: number; out: number; foot?: V3 };
const PH = PRINT.h / 2, NOP: PrintS = { on: false, pic: "print", c: [0, 0, 0], rx: 0, ry: 0, rz: 0, s: 1, out: 1 };
/** beside somebody the print slides along the lens ray (its picture on screen stays the same), so the paper lies clean in front of the neighbour's mitten; foot = where it really stands (shadow) */
export const printAt = (f: number): PrintS => {
  const q = printRaw(f); if (!q.on || !((f >= BEAT.silent0 && f < BEAT.silent1 + 1) || f >= BEAT.groupCut)) return q;
  const C = camAt(shotAt(f).id, f).pos, k = 0.4 / Math.hypot(C[0] - q.c[0], C[1] - q.c[1], C[2] - q.c[2]); return { ...q, foot: q.c, c: [0, 1, 2].map((i) => q.c[i] + (C[i] - q.c[i]) * k) as V3, s: q.s * (1 - k) };
};
const printRaw = (f: number): PrintS => {
  const id = shotAt(f).id, B = BOOTH;
  if (id === 2) {
    if (f < BEAT.slot0) return NOP;
    if (f < BEAT.slot1) { const u = k1(f, [[BEAT.slot0, 0], [95, 0.45], [97, 0.42], [BEAT.slot1, 1]]); return { ...NOP, on: true, c: at(B, SLOT[0], SLOT[1] - 0.02, SLOT[2] - PH + 2 * PH * u * 0.92), rx: Math.PI / 2, s: 0.6, out: u }; }
    if (f < BEAT.rise) {   // it pops out, turns its starred back to us, sways down through the gap between BEAN and the raccoon and slaps flat on the counter
      const u = clamp01((f - BEAT.slot1) / (BEAT.printLand - BEAT.slot1)), z0 = SLOT[2] - PH + 2 * PH * 0.92, y = SLOT[1] - 0.02 + 0.2 * Math.sin(Math.min(1, u * 2) * Math.PI) - (SLOT[1] - 0.02 - LIE[1]) * Math.pow(u, 1.9), a = f - BEAT.printLand, b = a > 0 ? 0.05 * Math.exp(-a / 3) * Math.abs(Math.sin(a * 0.9)) : 0, open = Math.sin(Math.PI * Math.pow(u, 0.8));
      return { ...NOP, on: true, c: at(B, SLOT[0] + (0.62 - SLOT[0]) * smooth(u / 0.4) + (LIE[0] - 0.62) * smooth((u - 0.6) / 0.4), y + b, z0 + (LIE[2] - z0) * Math.sin(Math.min(1, u * 1.75) * Math.PI / 2) + 0.42 * Math.sin(Math.PI * u)), rx: Math.PI / 2 + 0.95 * open + b * 0.8, ry: 0, rz: 0.24 * Math.sin(u * Math.PI * 2) * (1 - 0.5 * u) + 0.06 * smooth(u), s: 0.6 - 0.13 * smooth(u / 0.3) + 0.53 * smooth((u - 0.6) / 0.4) };
    }
    if (f < BEAT.silent0) {
      // it trembles, jumps up and turns over HUGE in front of the lens; the raccoon and BEAN fill the frame ON "THAT?!"
      const u = clamp01((f - BEAT.rise) / (BEAT.reveal + 1 - BEAT.rise)), e = glide(u), C = camAt(2, f), v = nrmV([C.look[0] - C.pos[0], C.look[1] - C.pos[1], C.look[2] - C.pos[2]]), D = 0.745 / Math.tan((C.fov * Math.PI) / 360), A = at(B, ...LIE), Z: V3 = [C.pos[0] + v[0] * D, C.pos[1] + v[1] * D - 0.02, C.pos[2] + v[2] * D], o = f > BEAT.reveal ? jolt(f, BEAT.reveal + 1, 0.07, 3) : 0;
      return { ...NOP, on: true, c: [A[0] + (Z[0] - A[0]) * Math.pow(e, 0.7), A[1] + (Z[1] - A[1]) * e + 0.12 * Math.sin(u * Math.PI), A[2] + (Z[2] - A[2]) * e], rx: (Math.PI / 2) * (1 - e) - 0.03 * e, rz: 0.06 * (1 - e) - 0.045 * e + 0.012 * Math.sin((f - 136) * 0.35) * e, ry: 0, s: 1 - o };
    }
    { const a = f < 168, k = a ? 0.74 : 1; return { ...NOP, on: true, c: at(B, STAND1[0], STAND1[1] + PH * k, STAND1[2]), rx: -0.07, rz: 0, ry: a ? -0.12 : 0.1, s: k }; }
  }
  if (id === 3) {
    if (f < 230 || f >= 270) return NOP;   // (out of the frame at the right end of the counter)
    // "the photo is": it hops up from the counter's right end, one round turn, lands beside BEAN at the height of his face ON "right."
    const S = 0.88, a = f - BEAT.photoRight, u = clamp01((f - BEAT.photoJump) / (BEAT.photoRight - BEAT.photoJump)), x1 = STAND2[0] - 0.13, y1 = STAND2[1] + PH * S, pre = -0.05 * win(f, 231, 237, 3, 2);
    return { ...NOP, on: true, c: at(B, x1, Math.max(y1 - 0.012, y1 + 1.6 * u * (1 - u) + pre + (a > 0 ? 0.03 * jolt(f, BEAT.photoRight, 1, 3) : 0)), STAND2[2] + 0.17 + 0.1 * Math.sin(u * Math.PI)), rx: -0.03, rz: a > 0 ? 0.07 * Math.exp(-a / 4) * Math.sin(a * 0.9) : 0.12 * Math.sin(u * Math.PI), ry: 2 * Math.PI * smooth(u) - 0.24, s: S };
  }
  if (id === 6) { const j = 0.02 * jolt(f, BEAT.love + 7, 1, 3); return { ...NOP, on: true, pic: "pier", s: 0.96, c: at(PIER, 0.35, STAND_PIER[1] + PH * 0.96 + j, STAND_PIER[2]), rx: -0.04, ry: -0.06, rz: 0.5 * mv(f, 0, [[646, 8, 0.05], [659, 8, -0.05], [675, 8, 0]]) }; }
  if (id === 7 && f >= BEAT.groupCut) { const u = clamp01((f - BEAT.groupCut + 1) / (BEAT.groupLand - BEAT.groupCut + 1)), Z = at(B, STAND3[0], STAND3[1] + PH * 1.2, STAND3[2]), a = f - BEAT.groupLand; return { ...NOP, on: true, pic: "group", c: [Z[0] + (B[0] + SLOT[0] + 0.02 - Z[0]) * (1 - u), Z[1] + (SLOT[1] - Z[1]) * (1 - u) + 0.3 * 4 * u * (1 - u), Z[2] + (SLOT[2] + 0.2 - Z[2]) * (1 - u)], rx: -0.04, rz: a > 0 ? 0.09 * Math.exp(-a / 3.5) * Math.sin(a * 0.95) : -0.5 * (1 - u), ry: 0, s: 0.5 + 0.7 * u - (a >= 0 ? 0.4 * jolt(f, BEAT.groupLand, 0.1, 3) : 0) }; }
  return NOP;
};
const nrmV = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.82, 0.06];
export const bubbleAt = (t: number) => labelFrom(t * FPS, 698, WF.happened, 744);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, 725, WF.tell, 744), bob: f > 733 && f < 749 ? Math.abs(Math.sin(((f - 733) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const EG_PAL = {
  ink: "#241726", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", puff: "#fff2e0", puffDk: "#e8b8b0", puffVio: "#f0dcff",
  // BEAN's markers + the cast
  plaster: "#ffd21f", plasterHi: "#fff0a0", badge: "#ff4f6d", badgeHi: "#ffffff", racFur: "#a596b8", racFurDk: "#7a6a96", racCream: "#fff4e4", racMask: "#4a3658", racNose: "#2a1a2a",
  // the fair
  plank: "#b86a4c", plankDk: "#8a4a48", plankHi: "#e09a68", sea: "#3f7fd0", seaHi: "#ffb48a", coral: "#ff5f6d", cream: "#fff0d8", teal: "#1fb8b0", mint: "#8fe0c0", violet: "#7a5cd8", pink: "#ff8fb8", navy: "#2c2a6e", gold: "#ffc23a", goldDk: "#c9762a", goldHi: "#ffe9a0", bulb: "#ffd98a", bulbOff: "#e8b89a", neon: "#ff5fa8",
  curtain: "#d8324a", curtainDk: "#8a1838", paper: "#fff8ea", paperBk: "#f0dcc0",
  // overlays
  labelInk: "#2a1c3a", bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- CAMERAS (first pass: every character shot is framed by HEAD WIDTH so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right: what stands behind slides screen-right); cy = the lens height above the base (default: level,
 *  no pitch; lower = the far things sink behind the heads, higher = they rise over them) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, T = Math.tan((fov * Math.PI) / 360), d = h / (2 * T), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * T), pt = phi - psi, C: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: C, look: [C[0] - Math.sin(a) * Math.cos(pt) * d, C[1] + Math.sin(pt) * d, C[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const WA = (x: number, z = 0): V3 => at(WALK, x, 0, z), BO = (x: number, z = -0.14): V3 => at(BOOTH, x, 0, z), ST = (x: number, z = 0): V3 => at(STAGE, x, 0, z), PI = (x: number, z = 0): V3 => at(PIER, x, 0, z);
/** THE HOOK MOVE spans the loop seam (the push-in is under way on frame 0): the same two keys, 793 frames apart. The plane is the MIRROR's (z -1.5); hy = the reflected face */
const HK = M_HOOK.c[1] - 0.14, HK0 = (f: number) => FR(f, WA(0, M_HOOK.c[2]), 1.72, 0.585, 34, 5, { hy: HK, cy: 1.3 }), HK1 = (f: number) => FR(f, WA(0, M_HOOK.c[2]), 1.5, 0.585, 34, 1.5, { hy: HK, cy: 1.34, ease: "push" });
export const CAMS: Record<number, CK[]> = {
  1: [HK0(-10), HK1(30), FR(30, WA(0.03, M_HOOK.c[2]), 1.3, 0.6, 38, -6, { hy: HK, cy: 1.2, roll: 0.025 }), FR(56, WA(0.03, M_HOOK.c[2]), 1.22, 0.6, 38, -3, { hy: HK, cy: 1.24, ease: "push" })],
  2: [FR(56, BO(1.75), 1.5, 0.46, 54, -2, { hy: 1.52, cy: 1.4, roll: -0.015 }), FR(90, BO(1.75), 1.41, 0.47, 54, 0, { hy: 1.52, cy: 1.4, ease: "push" }),
    FR(90, BO(0.5), 1.6, 0.5, 48, 9, { cy: 1.7 }), FR(117, BO(0.46), 1.56, 0.5, 48, 5, { cy: 1.75 }),
    FR(117, BO(-0.02), 1.82, 0.4, 54, -5, { cy: 1.85 }), FR(148, BO(-0.02), 1.8, 0.4, 54, -2, { cy: 1.85 }),
    FR(148, BO(0.09), 1.6, 0.5, 46, -1, { cy: 1.5 }), FR(168, BO(0.09), 1.6, 0.5, 46, -1, { cy: 1.5 }),   // (THE SILENCE: two locked frames)
    FR(168, BO(0.77), 1.45, 0.5, 40, -7, { cy: 1.5 }), FR(189, BO(0.77), 1.45, 0.5, 40, -7, { cy: 1.5 })],
  3: [FR(189, BO(0.33), 1.54, 0.66, 60, 20, { cy: 1.0 }), FR(230, BO(0.34), 1.45, 0.64, 60, 16, { cy: 1.0, ease: "push" }),
    FR(230, BO(0.07), 1.68, 0.54, 44, -20, { cy: 1.4 }), FR(270, BO(0.07), 1.62, 0.54, 44, -16, { cy: 1.38 }),
    // THE FLIP: a slow step back, then the lens leaps in with the turning glass and stands
    FR(270, BO(-0.1, -0.3), 1.6, 0.56, 42, 12, { cy: 1.42 }), FR(284, BO(-0.1, -0.3), 1.63, 0.56, 42, 11, { cy: 1.42 }), FR(296, BO(-0.07, -0.3), 1.47, 0.55, 42, 7, { cy: 1.44, ease: "in" }), FR(311, BO(-0.07, -0.3), 1.46, 0.55, 42, 7, { cy: 1.44 })],
  4: [FR(311, WA(0.31), 1.56, 0.58, 44, -12, { cy: 1.2 }), FR(339, WA(0.3), 1.48, 0.57, 44, -8, { cy: 1.2, ease: "push" }),
    FR(339, WA(-0.2, 0.1), 1.26, 0.61, 46, 25, { cy: 1.2 }), FR(371, WA(-0.24, 0.1), 1.16, 0.62, 46, -25, { cy: 1.24, ease: "in" }),
    FR(371, WA(0.17, 0.1), 1.58, 0.59, 48, -27, { cy: 1.0 }), FR(395, WA(0.17, 0.1), 1.52, 0.59, 48, -32, { cy: 1.0 })],
  5: [FR(395, ST(0.19), 1.6, 0.57, 62, -6, { cy: 1.55 }), FR(442, ST(0.19), 1.5, 0.565, 62, -10, { cy: 1.55 }),
    FR(442, ST(0.03, 0.35), 1.6, 0.605, 50, 0, { cy: 1.5 }), FR(487, ST(0.03, 0.35), 1.54, 0.61, 50, 0, { cy: 1.5, ease: "push" }),
    FR(487, ST(PORT.xM + 0.22, PORT.z), 2.24, 0.29, 46, 4, { hy: PORT.y, cy: 1.5 }), FR(497, ST(PORT.xM + 0.21, PORT.z), 2.22, 0.29, 46, 4, { hy: PORT.y, cy: 1.5 }), FR(506, ST(PORT.xM + 0.04, PORT.z), 2.2, 0.262, 46, 1, { hy: PORT.y, cy: 1.5, ease: "in" }), FR(524, ST(PORT.xM + 0.02, PORT.z), 2.18, 0.262, 46, 0, { hy: PORT.y, cy: 1.5 }),
    FR(524, ST(0.03, 0.92), 2.08, 0.415, 52, -5, { cy: 1.2 }), FR(556, ST(0.03, 0.92), 2.06, 0.415, 52, 0, { cy: 1.2 }),
    FR(556, ST(PORT.xP - 0.31, PORT.z), 2.76, 0.222, 44, -17, { hy: PORT.y, cy: 1.75 }), FR(566, ST(PORT.xP - 0.28, PORT.z), 2.62, 0.222, 44, -14, { hy: PORT.y, cy: 1.75 }), FR(575, ST(PORT.xP + 0.02, PORT.z), 2.62, 0.215, 44, -4, { hy: PORT.y, cy: 1.75, ease: "in" }), FR(598, ST(PORT.xP + 0.02, PORT.z), 2.6, 0.215, 44, -1, { hy: PORT.y, cy: 1.75 })],
  6: [FR(598, PI(0.02), 1.7, 0.5, 50, 16, { cy: 0.95 }), FR(642, PI(0.0), 1.57, 0.52, 50, 13, { cy: 0.95, ease: "push" }),
    FR(642, PI(0.01), 1.52, 0.6, 46, -5.5, { cy: 0.92 }), FR(676, PI(0.01), 1.48, 0.62, 46, -2, { cy: 0.88, ease: "in" }), FR(693, PI(0.01), 1.47, 0.62, 46, -1.6, { cy: 0.88 })],
  7: [FR(693, BO(0.03), 2.04, 0.55, 56, 14, { cy: 1.15 }), FR(731, BO(0.03), 2.02, 0.55, 56, 10, { cy: 1.15 }),
    FR(731, BO(0.03), 2.04, 0.51, 48, -7, { cy: 1.7, roll: -0.015 }), FR(749, BO(0.03), 2.02, 0.51, 48, -4, { cy: 1.7 }),
    FR(749, BO(0.33), 1.69, 0.52, 44, 3, { cy: 1.5 }), FR(759, BO(0.33), 1.66, 0.52, 44, 2, { cy: 1.5 }),
    FR(759, BO(0.115), 2.11, 0.6, 42, -2, { cy: 1.5 }), FR(783, BO(0.115), 2.08, 0.6, 42, -1, { cy: 1.5 })],
  8: [HK0(BEAT.loopCut), HK1(TOTAL + 30)],
};
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** TRAVEL, LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - A.f, u = (f - A.f) / n, g = Z.ease === "in" ? smooth(u) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(A.look, Z.look, g), dA = sub(A.pos, A.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Z.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Z.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** CAMERA BUMPS: straight from the table */
const KICKS = [...LANDS.map((L) => ({ f: L.f, a: 0.007 * L.kick })), { f: BEAT.reveal + 1, a: 0.009 }, { f: BEAT.flash1, a: 0.004 }, { f: BEAT.spin1 - 2, a: 0.008 }, { f: 13, a: 0.004 }, { f: 30, a: 0.004 }, { f: BEAT.love + 7, a: 0.003 }];
export const camAt = (id: number, f: number): Cam => {
  const c: Cam = camKey(CAMS[id], f), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const k of KICKS) { const d = f - k.f; if (d >= 0 && d < 10 && shotAt(k.f).id === id) s -= k.a * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }
  return s ? { ...c, look: [c.look[0], c.look[1] - s * dist, c.look[2]], pos: [c.pos[0], c.pos[1] - s * dist * 0.35, c.pos[2]] } : c;
};
/** the focus point (world) + the lens blur per shot: the hero is always the sharp thing */
export const dofAt = (f: number): { cInf: number; focus: V3; grade?: number } => {
  const id = shotAt(f).id, t = f / FPS;
  if (id === 1 || id === 8) return { cInf: 0.008, focus: at(WALK, ...M_HOOK.c) };
  if (f >= BEAT.reveal - 3 && f < BEAT.silent0) return { cInf: 0.02, focus: printAt(f).c };
  if (f >= 442 && f < 487) return { cInf: 0.0015, focus: at(STAGE, 0, 1.5, -0.6) };
  if (f >= 442 && (f < 524 || (f >= 556 && f < 598))) return { cInf: 0.004, focus: at(STAGE, 0, 2, PORT.z + 0.3) };
  const w: Who = f < 90 || (f >= 168 && f < 189) || (f >= 311 && f < 339) || (f >= 524 && f < 556) ? "pal" : "bean", o = poseAt(w, t);
  return { cInf: id === 3 && f >= 270 ? 0.004 : id === 6 ? 0.01 : 0.008, focus: at(o.on ? o.p : ORIGIN[shotAt(f).place], 0, HEAD_Y, 0) };
};
/** pictures with a FACE as the hero (gates + overlays): the picture's centre in the world + its size */
export const picWorld = (id: PicId, f: number): { on: boolean; c: V3; s: number } => { const p = shotAt(f).id; return id === "hook" ? { on: p === 1 || p === 8, c: at(WALK, ...M_HOOK.c), s: 1 } : id === "m2" ? { on: (f >= 148 && f < 168) || (f >= 270 && f < BEAT.flip), c: at(BOOTH, ...M2.c), s: 1 } : id === "m2true" ? { on: f >= BEAT.flip && f < 311, c: at(BOOTH, ...M2.c), s: 1 } : id === "portM" || id === "portP" ? { on: p === 5 && f >= 415 && !(f >= 524 && f < 556), c: at(STAGE, id === "portM" ? PORT.xM : PORT.xP, PORT.y, PORT.z), s: 1 } : (() => { const q = printAt(f); return { on: q.on && q.pic === id && Math.abs(q.rx) < 0.6, c: at(q.c, 0, PRINT.iy, 0), s: q.s }; })(); };
/** THE HOPS, read off the poses themselves (picture = sound): [who, landing frame, height m], sorted by frame */
let HOPS_: { who: Who; f: number; h: number }[] | null = null;
export const hopsAll = () => {
  if (HOPS_) return HOPS_; const out: { who: Who; f: number; h: number }[] = [];
  const scan = (who: Who, get: (f: number) => number, a: number, b: number) => { let top = 0; for (let f = a; f < b; f++) { const y = get(f); if (y > 0.004) top = Math.max(top, y); else { if (top > 0.02) out.push({ who, f, h: +top.toFixed(3) }); top = 0; } } };
  scan("bean", (f) => hookBean(f).hop, 0, 56);
  for (const s of SHOTS) if (s.id > 1 && s.id < 8) for (const w of ["bean", "pal", "rac", "ada", "bo"] as Who[]) scan(w, (f) => { const o = poseAt(w, f / FPS); return o.on ? o.hop : 0; }, s.a, s.b);
  return (HOPS_ = out.sort((x, y) => x.f - y.f));
};
