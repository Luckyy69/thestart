// "Jelly Ghosts" (eye floaters + the blue-sky sparkles): Bean Stories short #26, timed to ~/floaters-short/voice/words.json
// (95 words, last word "blood." ends 34.33 s = frame 1030; voice.wav 34.46 s). TOTAL 1065 frames (35.5 s) = voice + ~1.2 s
// (the button: BEAN waves "Hi, blood." at the sky; a tiny white-cell buddy swoops down and waves back).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Those little squiggles floating in your vision?
// They're not on your eye. They're inside it."), climbs to ONE twist: the tiny sparkles you see in a bright blue sky are your
// own WHITE BLOOD CELLS. 2 CAMERA few cuts: travel, LAND, then the key word is said on a still camera: continuous glides
// (>= 20 frames, never a whip) + 3 PORTALS through BEAN's eye (in / out / in) + ONE IRIS WIPE (the turn, 657) + ONE HARD CUT
// (838: the peak). 3 LIGHT low sun, long shadows, blue shade, haze: the golden-hour HILLSIDE (+ the amber light through his
// pupil inside the eye) -> THE TURN "Now the weird part" (659): the same hillside at clear BLUE NOON (+ cool blue light inside
// the eye). 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the hard cut at 838 to his SHOCKED meme face on
// "your WHITE BLOOD CELLS." (fully on 839, "white" 840, "cells." ends 871).
// Facts (SCRIPT.md): floaters = clumps of collagen fibres in the vitreous humour (the clear gel filling the eyeball); you see
// their shadows on the retina (AAO; NEI). They drift as the gel moves, so they slide away when you look at them; more common
// with age as the gel liquefies (NEI). Blue-field entoptic phenomenon: the bright dots darting about against a blue sky are
// white blood cells moving through the retinal capillaries in front of the retina (Scheerer 1924; Sinclair et al. 1989).
// Watermark + captions on (Floaters.tsx). World units metres. PLACES (each its own world offset):
//   HILL (0,0,0)    a grassy HILLSIDE CREST (shots 1, 3 golden hour; shots 4, 6 blue noon): BEAN sits on a picnic blanket
//                   (BEAN_L, facing +z = the cameras), GRANDPA BEAN in a striped deck chair beside him (GPA_L, screen-right,
//                   a little back), a picnic basket. Behind them (-z) the ground falls away into a wide valley (a river, a
//                   tiny village, rolling hills, distant mountains): the background of every face shot. Cameras z +0.3..+3
//                   looking -z (and up into the sky for the sparkles).
//   EYE  (2000,0,0) INSIDE BEAN'S EYEBALL (shots 2, 5): THE JELLY CATHEDRAL. Local origin = the PUPIL (a round hole PUPIL_D
//                   in the IRIS wall at z 0; outside is +z). The eyeball's inner sphere (EYE_C, EYE_R) is filled with clear,
//                   glowing gel; the light from the pupil makes a bright round PICTURE of the outside on the back wall = the
//                   RETINA, a curved "cinema screen" (RETINA_L at its centre, the FOVEA bullseye there, the optic disc off to
//                   one side, blood vessels branching over it). The JELLY GHOSTS (floaters: cute squiggly clumps of fibres)
//                   drift in the gel and cast SHADOWS on the screen. Shot 5: a CAPILLARY on the retina (CAP_L), a red-cell
//                   traffic jam with a WHITE CELL squeezing through, leaving a bright gap = a sparkle.
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1065;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1704000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const HILL: V3 = [0, 0, 0];
export const EYE: V3 = [2000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the golden hillside) ----
  those: 0,                          // 0: "Those little squiggles": BEAN on his picnic blanket, a translucent SQUIGGLE bobs in front of his face
  swat1: 32,                         // 30-40 ("floating"): he swats at it: it dodges UP
  swat2: 52,                         // 50-60 ("vision?"): he swats again: it ducks, he misses ...
  bonk: 58,                          // 58-70: ... and bops his own forehead (stars)
  not: fr(W.not),                    // 89: "They're NOT on your eye.": the camera glides in (80-100); he pulls down his lower eyelid, peers
  eye: fr(W.eye),                    // 103: "eye" (still, close)
  inside: fr(W.inside),              // 129: "They're INSIDE it.": PORTAL 1 pushes into his (screen-right) eye 114-160 (dissolve 140-152)
  // ---- shot 2 INSIDE THE EYE (the jelly cathedral, amber light through the pupil) ----
  eyeball: fr(W.eyeball),            // 173: through the pupil hole into the dome (RIDE 160-192): "Your eyeball is full of clear jelly."
  jelly: fr(W.jelly),                // 207: "jelly": the whole dome JIGGLES (eyeAt.wobble), camera still
  fibers: fr(W.fibers),              // 251: "Tiny clumps of FIBERS drift around in there...": the JELLY GHOSTS drift close (glide 222-246)
  there: fr(W.there),                // 284: they notice us and wave
  shadows: fr(W.shadows),            // 339: "you're seeing their SHADOWS on the back of your eye.": glide 296-320 behind them to the retina
                                     // screen: their shadows on the golden picture; on "shadows" they strike SHADOW-PUPPET poses (340-372)
  eye2: fr(W.eye2),                  // 370: "eye" (still); PORTAL 2 (a bounce): push into the FOVEA 374-388, dissolve 382-394, pull back
                                     // out of BEAN's eye on the hill 388-404
  // ---- shot 3 THE CHASE + OLDER (the golden hillside) ----
  look: fr(W.look),                  // 406: "Try to LOOK at one,": his eyes swing to the squiggle (screen-right) -> it slides away (lag + slosh)
  slides: fr(W.slides),              // 441: "and it SLIDES away.": a sneaky look-away, then a dart back (450): it slides away again
  moves: fr(W.moves),                // 487: "It MOVES when your eye MOVES.": his eyes roll in a circle, the squiggle orbits after them like
                                     // tea in a turned cup; he ends cross-eyed + dizzy (522-540)
  older: fr(W.older),                // 552: glide 540-566 to GRANDPA in his deck chair: "And the OLDER you get,": a swarm of squiggles round his face
  ghosts: fr(W.ghosts),              // 604: "the more jelly GHOSTS": the swarm turns into a PARTY (party hats, a conga line, a horn) 583-
  collect: fr(W.collect),            // 617: "you COLLECT.": they pose round him like a family photo, grandpa tips his hat, beaming
  iris: 642,                         // 642-656 the IRIS WIPE closes (BEAN's iris diaphragm), shut 656-658: the cut hides there (657)
  // ---- shot 4 THE TURN (the hillside at BLUE NOON) ----
  turn: fr(W.now),                   // 659: THE TURN "Now the weird part.": the iris opens (659-674) on clear blue noon; BEAN, intrigued brow
  sparkles: fr(W.sparkles),          // 722: glide 690-714 to the sky over BEAN: "Those tiny SPARKLES zipping around": bright dots zip on squiggly paths
  stare: fr(W.stare),                // 763: glide 736-758 to BEAN's up-turned face: "when you STARE at a blue sky?"; PORTAL 3 (push) into his eye
                                     // 764-800 (dissolve 784-796)
  // ---- shot 5 THE CAPILLARY (inside the eye, cool blue light) ----
  those3: fr(W.those3),              // 817: the dive through the pupil to the retina LANDS (800-820) at a CAPILLARY: "THOSE are your...": a
                                     // red-cell traffic jam, a WHITE CELL squeezing through single file, a bright gap behind it (= a sparkle)
  cut: 838,                          // 838: THE ONE HARD CUT -> BEAN's meme face on the noon hill
  // ---- shot 6 THE PEAK + THE BUTTON (the hillside at noon) ----
  peakFace: 839,                     // 839: THE PEAK: the MEME face fully on (one flash + a kick), "WHITE (840) BLOOD (848) CELLS (856)" -> 871
  watching: fr(W.watching),          // 898: glide 876-900 to the sky shot: "You're WATCHING your own blood...": BEAN in awe, tracing a sparkle
  from: fr(W.from),                  // 960: glide 940-962 to the end framing: "from the inside.": he taps beside his eye, then points at the sky
  hi: fr(W.hi),                      // 1010: "Hi, blood.": BEAN waves shyly at the sky; the BUDDY (a tiny white cell) swoops down, waves back
  end: 1065,
} as const;

export const FLASHES: number[] = [BEAT.cut];   // (fixB #1) the flash lands WITH the hard cut: one beat, not two // the MEME punch (one decaying flash, no strobe)

export type Look = "golden" | "jelly" | "noon" | "eyenoon" | "peak";
export type Place = "hill" | "eye";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 146, look: "golden", place: "hill", light: "golden" },   // THE HOOK: "Those little squiggles floating in your vision? They're not on your eye. They're inside it." (0-147): the squiggle, two swats, the bonk, the eyelid peer; PORTAL 1 into his eye
  { id: 2, a: 146, b: 388, look: "jelly", place: "eye", light: "golden" },   // INSIDE: "Your eyeball is full of clear jelly. Tiny clumps of fibers drift around in there... and you're seeing their shadows on the back of your eye." (166-380): the jelly cathedral, the ghosts, the shadow puppets on the retina screen; PORTAL 2 out
  { id: 3, a: 388, b: 657, look: "golden", place: "hill", light: "golden" }, // THE CHASE + OLDER: "Try to look at one, and it slides away. It moves when your eye moves." (396-523) BEAN vs the squiggle; "And the older you get, the more jelly ghosts you collect." (542-633) GRANDPA's party; the IRIS WIPE (642-674)
  { id: 4, a: 657, b: 790, look: "noon", place: "hill", light: "day" },      // THE TURN: "Now the weird part. Those tiny sparkles zipping around when you stare at a blue sky?" (659-795): blue noon, the sparkles, BEAN stares; PORTAL 3 into his eye
  { id: 5, a: 790, b: 838, look: "eyenoon", place: "eye", light: "day" },    // THE CAPILLARY: "Those are your..." (817-838): the dive to the retina, the white cell squeezing through the red-cell jam
  { id: 6, a: 838, b: 1065, look: "peak", place: "hill", light: "day" },     // THE PEAK (HARD CUT): "white blood cells." (840-871) the meme (LOOK peak -> noon 872-896); THE BUTTON: "You're watching your own blood... from the inside. Hi, blood." (891-1030) + the buddy's wave, hold to 1065
];
/** dissolve lengths (frames) INTO shot id: 2, 3, 5 = the portals. 4 = the IRIS WIPE (a hard cut under the closed iris), 6 = THE HARD CUT. */
export const XFADE: Record<number, number> = { 2: 12, 3: 12, 5: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["peak", "noon", 872, 896, "hill"],          // the pop-art MEME light eases back to the clear blue noon after "cells."
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump: the golden hill (1, 3),
 *  the noon hill (4, 6), the eye (2, 5) */
export const SUN_FROM: Record<number, number> = { 3: 1, 6: 4, 5: 2 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;

// ---------------- story state (pure functions of id, t) ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
const pulse = (t: number, t0: number, up: number, hold: number, down: number) => ramp(t, t0, up) * (1 - ramp(t, t0 + up + hold, down));
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
/** eased piecewise keys [frame, ...values]: holds outside, smooth between neighbours */
const keys = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
};

/** shot 1 THE HOOK: swat (0..1 the arm sweep across his face: two swats), swatN (1 | 2 which swat, 0 none), bonk (0..1 pulse:
 *  his palm lands on his own forehead 58-70: stars, a wince), peer (0..1: a finger pulls down his lower eyelid, he peers
 *  cross-eyed at the squiggle 84-112), wide (0..1: eyes wide, still: the portal push 112-146: his screen-right eye stays EXACTLY
 *  on EYEP_L) */
export const hookAt = (id: number, t: number) => {
  if (id !== 1) return { swat: 0, swatN: 0, bonk: 0, peer: 0, wide: 0 };
  const f = t * FPS, s1 = pulse(t, T(30), T(5), T(2), T(5)), s2 = pulse(t, T(50), T(5), T(3), T(6));
  return { swat: Math.max(s1, s2), swatN: f >= 28 && f < 44 ? 1 : f >= 48 && f < 66 ? 2 : 0, bonk: pulse(t, T(BEAT.bonk), T(3), T(6), T(8)), peer: pulse(t, T(84), T(8), T(16), T(6)), wide: ramp(t, T(110), T(6)) };
};
/** BEAN's gaze in the CHASE (shot 3): gx (-1 screen-left .. +1 screen-right), gy (-1 down .. +1 up), dizzy (0..1 cross-eyed + spiral,
 *  522-540), sneak (0..1 the fake look-away + whistle 436-450), scowl (0..1 456-478) */
const GAZE_K: number[][] = [[388, 0, 0], [400, 0, 0], [410, 1, 0.25], [420, 1, 0.25], [428, -0.9, 0.1], [436, -1, -0.1], [449, -1, -0.1], [452, 1.25, 0.2], [478, 1.25, 0.2], [486, 1, 0]];
export const gazeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { gx: 0, gy: 0, dizzy: 0, sneak: 0, scowl: 0 };
  let gx: number, gy: number;
  if (f < 486) [gx, gy] = keys(f, GAZE_K);
  else if (f < 522) { const a = 2 * Math.PI * 1.5 * smooth((f - 486) / 36); gx = Math.cos(a); gy = Math.sin(a); }   // one and a half eye-rolls
  else { const u = smooth((f - 522) / 10); gx = -1 * (1 - u); gy = 0; }
  return { gx, gy, dizzy: pulse(t, T(522), T(4), T(12), T(6)), sneak: pulse(t, T(436), T(3), T(9), T(3)), scowl: pulse(t, T(456), T(4), T(16), T(6)) };
};
// the squiggle rides the eye: target = rest + G * gaze, followed through a damped spring (it lags, then overshoots: the gel
// sloshing like tea in a turned cup). Integrated once at load (deterministic), sampled per frame.
// (fixA #8/#9) the squiggle orbits to the RIGHT of his eye, never on it: looking right throws it right (G 0.08), looking left
// lifts it up-left over his brow (an ellipse round the eye), and a soft wall keeps it inside the right frame edge (C3face)
const SQ_REST: [number, number] = [0.165, 0.045];
const sqT = (gx: number, gy: number): [number, number] => [SQ_REST[0] + (gx > 0 ? 0.08 : 0.05) * gx, SQ_REST[1] + 0.07 * gy + 0.07 * Math.max(0, -gx)];
const sqWall = (x: number) => (x > 0.24 ? 0.24 + 0.045 * Math.tanh((x - 0.24) / 0.045) : x);
const SPRING = (() => {
  const out: [number, number][] = [], w = 2 * Math.PI * 1.6, z = 0.32, dt = 1 / 240;
  let x = SQ_REST[0], y = SQ_REST[1], vx = 0, vy = 0;
  for (let f = 388; f <= 657; f++) {
    for (let k = 0; k < 8; k++) {
      const g = gazeAt(3, (f + k / 8) / FPS), [tx, ty] = sqT(g.gx, g.gy);
      vx += (w * w * (tx - x) - 2 * z * w * vx) * dt; vy += (w * w * (ty - y) - 2 * z * w * vy) * dt; x += vx * dt; y += vy * dt;
    }
    out.push([x, y]);
  }
  return out;
})();
/** THE SQUIGGLE (the hero jelly ghost "squig", seen OUTSIDE as a floater in BEAN's view: shots 1 + 3): x, y = its offset (m) from
 *  BEAN's screen-right eye (EYEP_L) in his face plane (x screen-right, y up), always 0.14 m IN FRONT of his face (z), k (0..1
 *  visible), face (0..1: no face in the hook (just a translucent squiggle); its cheeky face in the chase), spin (radians wobble) */
export const squigAt = (id: number, t: number) => {
  const f = t * FPS, wob = 0.012 * Math.sin(t * 5.1), spin = 0.25 * Math.sin(t * 3.3);
  if (id === 1) {
    // (fixA #15) it drifts in from the right and hangs IN FRONT of his face (below the eyes) on "squiggles" (16)
    const [x, y] = keys(f, [[0, 0.44, -0.1], [16, 0.07, -0.1], [24, 0.03, -0.12], [30, 0.0, -0.12], [36, 0.0, 0.27], [46, 0.18, 0.15], [52, 0.18, 0.12], [57, -0.03, -0.21], [68, -0.02, -0.19], [82, 0.2, 0.06], [96, 0.24, 0.12], [112, 0.3, 0.16]]);
    return { x: x + wob, y: y + 0.6 * wob, k: ramp(t, 0, T(10)) * (1 - ramp(t, T(96), T(10))), face: 0, spin };   // (cam) never over the portal eye: it drifts out + fades 96-106
  }
  if (id === 3 && f < 548) {
    const [x, y] = SPRING[Math.max(0, Math.min(SPRING.length - 1, Math.round(f) - 388))];
    return { x: sqWall(x + wob), y: y + 0.6 * wob, k: ramp(t, T(392), T(8)) * (1 - ramp(t, T(536), T(10))), face: 1, spin };
  }
  return { x: SQ_REST[0], y: SQ_REST[1], k: 0, face: 0, spin: 0 };
};
/** shot 3 GRANDPA: swarm (0..1 the squiggles gather round his face 544-566), swat (0..1 his lazy swat 552-570), party (0..1 party
 *  hats, a conga line round his head, a horn 583-650), photo (0..1 they line up round him like a family photo, grandpa tips his
 *  hat, beaming: "collect" 615-650), gape (0..1 BEAN, beside him, gapes at the crowd 590-650) */
export const partyAt = (id: number, t: number) => {
  if (id !== 3) return { swarm: 0, swat: 0, party: 0, photo: 0, gape: 0 };
  return { swarm: ramp(t, T(544), T(22)), swat: pulse(t, T(552), T(5), T(6), T(7)), party: ramp(t, T(583), T(8)), photo: ramp(t, T(615), T(6)), gape: ramp(t, T(590), T(6)) };
};
/** the number of party ghosts round grandpa (cast places them; the hero squig is NOT one of them) */
export const PARTY_N = 7;
/** shot 4 THE TURN: brow (0..1 BEAN's intrigued raised brow at the camera 659-690), up (0..1 his head tilts back to stare at the
 *  sky 700-760; his screen-right eye stays on EYEP_L from 758 on: the portal 3 face), wide (0..1 eyes wide, staring 758-790),
 *  snooze (grandpa asleep under his hat in shots 4 + 6: "zzz") */
export const turnAt = (id: number, t: number) => {
  if (id !== 4 && id !== 6) return { brow: 0, up: 0, wide: 0, snooze: 0 };
  if (id === 6) return { brow: 0, up: 0, wide: 0, snooze: 1 };
  return { brow: pulse(t, T(BEAT.turn + 2), T(5), T(22), T(6)), up: ramp(t, T(700), T(18)), wide: ramp(t, T(756), T(5)), snooze: 1 };
};
/** the SPARKLES in the blue noon sky (shots 4 + 6; fx draws them): k (0..1 how many / how bright: in 704-720; the button keeps
 *  them, gentler), zip (speed multiplier). Each sparkle: a bright white-blue dot with a short comet tail on a squiggly path,
 *  living ~0.5-1 s (fade in/out): must READ at phone size (>= 1.2 % of the frame width + a glow) */
export const sparkAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 4) return { k: ramp(t, T(704), T(14)) * (1 - 0.4 * ramp(t, T(758), T(8))), zip: 1 };
  if (id === 6) return { k: f < 876 ? 0 : 0.85 * ramp(t, T(880), T(14)), zip: 0.8 };
  return { k: 0, zip: 0 };
};
/** shot 2 inside the eye: wobble (signed: the whole dome JIGGLES like jelly on "jelly" 207: a decaying 3 Hz wobble; sets /
 *  body / lightfx scale their gel by 1 + 0.03 * wobble), puppet (0..1 the ghosts strike shadow-puppet poses 340-372) */
export const eyeAt = (id: number, t: number) => {
  if (id !== 2 && id !== 5) return { wobble: 0, puppet: 0 };
  const d = t - T(BEAT.jelly - 1);
  return { wobble: d > 0 && d < 1.2 ? Math.sin(d * 2 * Math.PI * 3) * Math.exp(-d * 3.2) : 0, puppet: id === 2 ? pulse(t, T(336), T(9), T(19), T(8)) : 0 };
};
/** (fixA #5) the jiggle as a SQUASH-STRETCH of the whole dome (x, y, z scale about EYE_C): sets' shell + body's vessels */
export const jigAt = (id: number, t: number): V3 => { const w = eyeAt(id, t).wobble; return [1 + 0.085 * w, 1 - 0.075 * w, 1 + 0.03 * w]; };
/** THE JELLY GHOSTS inside the eye (shots 2 + 5): kind, home (local to EYE), drift radius, phase. Cast draws them (cast_ghost);
 *  sets' retina projects their SHADOWS from the pupil (PUPIL_L) through ghostAt(...).p onto the screen. */
export type GhostKind = "squig" | "knot" | "chain" | "wisp" | "loop";
// (fixA #6/#12/#2/#14) homes pulled in (all five whole in C2ghost), then from 298 they glide to their cinema SEATS: two
// staggered rows low in C2screen's frame (front: heart, bunny, monster; back: bird, star), their shadows in an arc on the
// upper picture, clear of the cards and of the fovea; 371-385 they SCATTER sideways out of portal 2's push corridor.
export const GHOSTS: { kind: GhostKind; home: V3; r: number; ph: number; puppet: string; seat: V3; out: [number, number] }[] = [
  { kind: "squig", home: [0.45, 0.3, -5.7], r: 0.14, ph: 0.0, puppet: "bunny", seat: [0.0, 0.53, -5.5], out: [1.1, -0.7] },
  { kind: "knot", home: [-0.75, -0.3, -6.3], r: 0.15, ph: 1.7, puppet: "heart", seat: [-0.71, 0.53, -5.5], out: [-1.5, -0.4] },
  { kind: "chain", home: [0.85, -0.72, -6.8], r: 0.13, ph: 3.1, puppet: "monster", seat: [0.71, 0.53, -5.5], out: [1.5, -0.4] },
  { kind: "wisp", home: [-0.8, 1.0, -7.1], r: 0.16, ph: 4.4, puppet: "bird", seat: [-0.56, 1.13, -7.3], out: [-1.5, 0.2] },
  { kind: "loop", home: [0.3, 1.4, -7.7], r: 0.14, ph: 5.6, puppet: "star", seat: [0.56, 1.13, -7.3], out: [1.5, 0.2] },
];
/** a jelly ghost at (id, t): p (WORLD centre of its body), sc (card scale: ~0.9 m tall at 1), wave (0..1 it waves at the camera
 *  284-304), puppet (0..1 eyeAt.puppet: its shadow-puppet pose), look (-1..1 where it looks: 0 at the camera, 1 at the screen
 *  behind it). Shot 5: pushed OUT of the dive path (|xy| >= 2.1 from the axis). */
export const ghostAt = (id: number, t: number, i: number) => {
  const G = GHOSTS[i], s = t * 0.6 + G.ph, E = eyeAt(id, t);
  let x = G.home[0] + G.r * Math.cos(s) + 0.1 * Math.sin(t * 0.21 + G.ph), y = G.home[1] + 0.7 * G.r * Math.sin(1.3 * s), z = G.home[2] + 0.2 * Math.sin(t * 0.17 + 2 * G.ph);
  if (id === 5) { const r = Math.hypot(x, y) || 1, k = Math.max(1, 3.2 / r); x *= k; y *= k; }
  if (id === 2) {
    // the cinema: settle into the seats (a slow bob stays), then scatter out of the push corridor
    const st = ramp(t, T(298), T(26)), bob = 0.035 * Math.sin(t * 2.3 + G.ph), so = 1.7 * ramp(t, T(371), T(11));
    x += (G.seat[0] - x) * st + G.out[0] * so; y += (G.seat[1] + bob - y) * st + G.out[1] * so; z += (G.seat[2] - z) * st;
  }
  // the jiggle: the ghosts BOUNCE with the jelly (a little late each), squash-stretched with the dome
  const wd = eyeAt(id, t - 0.04 * i).wobble, J = jigAt(id, t);
  const p: V3 = [EYE[0] + x * J[0], EYE[1] + y * J[1] + 0.2 * wd, EYE[2] + z];
  // (fixB #6) shot 5: they shrink away as the dive passes them (never cut by the frame edge, never over the watermark)
  const sc = id === 2 ? 1 - 0.88 * ramp(t, T(369), T(8)) : id === 5 ? 1 - ramp(t, T(794), T(10)) : 1;   // (fixA #18) they shrink away as they scatter: no giant cards in the push
  return { p, sc, wave: id === 2 ? pulse(t, T(BEAT.there - 5), T(4), T(13), T(6)) * (i % 2 === 0 ? 1 : 0.6) : 0, puppet: E.puppet, look: id === 2 ? ramp(t, T(316), T(14)) : 0 };
};
/** shot 5 THE CAPILLARY: flow (m the red-cell queue has crept along +CAP_DIR), white (s position of the WHITE CELL's centre along
 *  the tube: it squeezes from -0.9 to +0.45), squeeze (0..1 how squished it is right now: a squeeze-push rhythm ~2.5 Hz), gap
 *  (m: the bright empty gap BEHIND it where the blue light shines through = the sparkle: lightfx glows it) */
export const capAt = (id: number, t: number) => {
  if (id !== 5) return { flow: 0, white: 0, squeeze: 0, gap: 0 };
  // (fixB #2) it covers most of its path during the dive (unseen), then inches -0.12 -> +0.08 through "Those are your..."
  // (818-838): it stays in the middle third of the still C5cap frame up to the cut
  const f = t * FPS, u = clamp01((f - 796) / 42);
  return { flow: 0.08 * (t - T(796)), white: -0.9 + 0.78 * smooth((f - 796) / 24) + 0.2 * clamp01((f - 818) / 20), squeeze: 0.5 + 0.5 * Math.sin(t * 2 * Math.PI * 2.5), gap: 0.22 + 0.2 * u };
};
/** the IRIS WIPE (global frame f; Floaters.tsx draws fx_vision.tsx IrisWipe): shut (0..1: BEAN's hazel iris diaphragm closes
 *  over the frame 642-656 (the pupil constricting), FULLY shut 656-658 (the hard cut to the noon hill at 657 hides there),
 *  opens 659-674 on the bright blue noon) */
export const irisAt = (f: number) => {
  if (f < BEAT.iris || f > 674) return { shut: 0 };
  if (f < 656) return { shut: smooth((f - BEAT.iris) / 14) };
  if (f <= 658) return { shut: 1 };
  return { shut: 1 - smooth((f - 658) / 16) };
};
/** shot 6 THE PEAK: meme (0..1 the MEME face: fully on at BEAT.peakFace, off 868-876), buzz (0..1 sawtooth for two-drawing jitter),
 *  drop (0..1 his sandwich falls out of his hand 840-858), shine (0..1 tiny sparkles zipping INSIDE his huge eyes) */
export const peakAt = (id: number, t: number) => {
  if (id !== 6) return { meme: 0, buzz: 0, drop: 0, shine: 0 };
  const f = t * FPS;
  // (fixB #1) a STEP at the hard cut: the first frame of shot 6 (838) is already the full meme (no in-between face)
  return { meme: (f >= BEAT.cut ? 1 : 0) * (1 - ramp(t, T(868), T(8))), buzz: (f % 4) / 4, drop: ramp(t, T(840), T(18)), shine: pulse(t, T(842), T(4), T(20), T(6)) };
};
/** shot 6 THE BUTTON: up (0..1 BEAN looks up at the sky in awe 880-900), trace (0..1 his finger traces a sparkle 906-940),
 *  point (0..1 he taps beside his eye then points up 962-990), wave (0..1 the shy wave 1006-1044), grin (0..1 the big grin 1040-) */
export const endAt = (id: number, t: number) => {
  if (id !== 6) return { up: 0, trace: 0, point: 0, wave: 0, grin: 0 };
  return { up: ramp(t, T(880), T(20)) * (1 - ramp(t, T(944), T(14))), trace: pulse(t, T(906), T(6), T(22), T(6)), point: pulse(t, T(962), T(6), T(18), T(6)), wave: pulse(t, T(1006), T(6), T(28), T(8)), grin: ramp(t, T(1040), T(6)) };
};
/** the BUDDY (shot 6): a tiny glowing WHITE-CELL guy that swoops down out of the sky to just above BEAN's head and waves back:
 *  k (0..1 visible 1012-1058), swoop (0..1 along its path from the sky to BUDDY_L 1012-1026), wave (0..1 1026-1050), off (0..1
 *  it zips back up 1050-1060, leaving a sparkle trail) */
export const buddyAt = (id: number, t: number) => {
  if (id !== 6) return { k: 0, swoop: 0, wave: 0, off: 0 };
  return { k: ramp(t, T(1012), T(4)) * (1 - ramp(t, T(1056), T(4))), swoop: ramp(t, T(1012), T(14)), wave: pulse(t, T(1026), T(4), T(18), T(4)), off: ramp(t, T(1050), T(10)) };
};

// ---------------- contract points (local to their place) ----------------
/** THE HILL (local to HILL): BEAN's seat point on the blanket (the card's seat line; he sits on the ground, legs out toward the
 *  camera, facing +z), his head centre (0.83 above the seat), his SCREEN-RIGHT EYE (his left eye: the PORTAL face of portals
 *  1, 2 and 3: the iris centre, EYEP_D across; cast's drawn eye + fx's crisp EYEPORT card sit exactly here whenever a portal
 *  is near: 100-146, 388-410, 756-800), GRANDPA's seat point (on his deck chair, screen-right + a little back), the blanket +
 *  the picnic basket (props), the BUDDY's landing point above BEAN's head */
export const BEAN_L: V3 = [0, 0.03, 0];
export const HEAD_L: V3 = [0, 0.86, 0.02];
export const EYEP_L: V3 = [0.085, 0.88, 0.06];
export const EYEP_D = 0.1;
export const GPA_L: V3 = [0.95, 0.32, -0.3];
export const BLANKET_L: V3 = [0.1, 0, 0.15];
export const BLANKET_W = 1.7, BLANKET_D = 1.4;
export const BASKET_L: V3 = [-0.62, 0.03, 0.25];
export const BUDDY_L: V3 = [0.12, 1.42, 0.1];
/** BEAN's iris colours (shared by cast's drawn eye, fx's EYEPORT card, sets' giant IRIS wall + fx_vision's IrisWipe: one look) */
export const IRIS_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12" };
/** THE EYE (local to EYE; origin = the PUPIL centre): the pupil hole (in the IRIS wall at z 0; outside = +z; the cameras pass
 *  through it: keep its disc clear), the iris ring's outer diameter (the portal 1 + 3 IN face: it must look like BEAN's eye
 *  card at the dissolve: IRIS_PAL), the eyeball's inner sphere (centre, radius), the RETINA screen's centre on the optical axis
 *  (the FOVEA bullseye there: the portal 2 OUT face, FOVEA_D across, facing +z), the round projected PICTURE of the outside on
 *  the retina (IMG_D across, centred on RETINA_L), the optic disc */
export const PUPIL_L: V3 = [0, 0, 0];
export const PUPIL_D = 1.8;
export const IRIS_D = 4.6;
export const PUPIL_K = PUPIL_D / IRIS_D;
export const EYE_C: V3 = [0, 0, -6.6];
export const EYE_R = 7.0;
export const RETINA_L: V3 = [0, 0, EYE_C[2] - EYE_R];
export const FOVEA_D = 0.9;
export const IMG_D = 6.0;
export const OPTIC_L: V3 = [EYE_R * Math.sin(0.27), -0.25, EYE_C[2] - EYE_R * Math.cos(0.27)];
/** THE CAPILLARY (local to EYE): a glassy tube crossing in front of the retina just above the fovea along CAP_DIR: centre,
 *  inner radius, length; capPoint(s) = its centreline (WORLD), s in [-CAP_LEN/2, CAP_LEN/2]. body draws the tube ON this line;
 *  cast rides the cells along it (capAt). */
export const CAP_L: V3 = [0, 0.9, -13.24];
export const CAP_DIR: V3 = [1, 0, 0];
export const CAP_R = 0.13;
export const CAP_LEN = 3.2;
export const capPoint = (s: number): V3 => [EYE[0] + CAP_L[0] + s * CAP_DIR[0], EYE[1] + CAP_L[1] + s * CAP_DIR[1], EYE[2] + CAP_L[2] + s * CAP_DIR[2]];

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Hi = at(HILL), Eo = at(EYE);
const EYEP_W = Hi(...EYEP_L), PUPIL_W = Eo(...PUPIL_L), RETINA_W = Eo(...RETINA_L);
// RULE 2: every move is a glide (CAMS, >= 20 frames) or a RIDE / PORTAL that LANDS before its key word. Key-word frames:
// squiggles 16 | vision 49 | not 89 eye 103 | inside 129 | eyeball 173 jelly 207 | fibers 251 drift 264 there 284 | shadows 339
// eye 370 | look 406 one 415 | slides 441 | moves 487 moves 510 | older 552 | ghosts 604 collect 617 | now 659 (THE TURN) |
// sparkles 722 zipping 737 | stare 763 sky 781 | those 817 | WHITE 840 BLOOD 848 CELLS 856 (THE PEAK) | watching 898 own 914
// blood 921 | inside 970 | hi 1010 blood 1017.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a round face that continues, across the dissolve, at a matching round face in the next place (same
// normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on every frame of the
// dissolve). "push" (portals 1, 3): one exponential dolly kMid^glide through both sides (the inn side then flies on through the
// pupil hole: RIDE). "bounce" (portal 2): push in to kMid at the shot boundary, then PULL BACK from the inn face to kIn.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; fm: number; f1: number; kMid: number; kIn: number; bounce: boolean; fov: number; u0: V3; dir: V3; out: Face; inn: Face };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** a face basis whose normal points from the face centre c toward the point `from` (the camera rest position) */
const facing = (c: V3, from: V3): Basis => { const n = nrm(sub(from, c)), r = nrm(cross([0, 1, 0], n)); return { r, u: cross(n, r), n }; };
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, fm: number, f1: number, kMid: number, kIn: number, bounce: boolean, rest: CK, out: Face, inn: Face): Portal => ({
  f0, fm, f1, kMid, kIn, bounce, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB(sub(rest.look, rest.pos), out.b),
});
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], d = ofB(Q.u0, o.b), v = ofB(Q.dir, o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
/** (cam) an EXPONENTIAL dolly (constant zoom rate, eased in/out): the face fills the frame long before the dissolve */
const portalK = (Q: Portal, f: number) => {
  if (!Q.bounce) return Math.pow(Q.kMid, glide((f - Q.f0) / (Q.f1 - Q.f0)));
  if (f <= Q.fm) return Math.pow(Q.kMid, glide((f - Q.f0) / (Q.fm - Q.f0)));
  return Q.kMid * Math.pow(Q.kIn / Q.kMid, glide((f - Q.fm) / (Q.f1 - Q.fm)));
};
// ---- shot 1: the hook (the golden hill; cameras in front of BEAN looking -z, the valley behind him) ----
const C1hook = (f: number, d = 0) => K(f, Hi(0.13, 0.98, 2.2 - 0.05 * d), Hi(0.04, 0.74, 0.0), 46);   // (fixA #24) a touch wider + left: his elbow stays in frame                 // BEAN on the blanket + the squiggle + the valley: the swats + the bonk (0-80)
// the eye close-up = PORTAL 1's rest pose: it looks EXACTLY at his screen-right eye (EYEP_L): "They're not on your eye." (89-112)
const C1close = (f: number) => K(f, [EYEP_W[0] + 0.03, EYEP_W[1] + 0.07, EYEP_W[2] + 0.95], EYEP_W, 44);
const PORTAL1 = mkPortal(114, SHOTS[1].a, 160, 0.09, 0.09, false, C1close(114), { id: 1, c: EYEP_W, w: EYEP_D, b: facing(EYEP_W, C1close(114).pos) }, { id: 2, c: PUPIL_W, w: IRIS_D, b: FRONT });
// ---- shot 2: inside the eye (cameras float in the gel; through the pupil, then looking -z toward the retina) ----
const C2dome = (f: number, d = 0) => K(f, Eo(1.75 - 0.06 * d, 1.45, -1.5 - 0.1 * d), Eo(-0.5, -0.55, -9.6), 60);   // (fixA #5) OFF-AXIS, high in the dome: the curving walls, the amber beam cone crossing the frame, the far screen                  // the jelly cathedral reveal: "Your eyeball is full of clear jelly." (166-220)
const C2ghost = (f: number, d = 0) => K(f, Eo(0.1, 0.32, -0.75 - 0.08 * d), Eo(0.0, 0.2, -7.0), 56);   // (fixA #6) back by the iris + wider: all five whole   // (cam) further back: all five ghosts in frame                 // the JELLY GHOSTS close: "Tiny clumps of fibers drift around in there..." (228-294)
// behind the ghosts, looking at the retina screen (PORTAL 2's rest pose: it looks EXACTLY at the FOVEA)
const C2screen = (f: number) => K(f, Eo(0.0, 2.7, -0.8), RETINA_W, 56);   // (fixA #2/#14) HIGH behind the audience: the ghosts sit low as two rows of heads, their shadows play ABOVE them on the screen (the parallax splits them)   // (cam) higher + further: the ghosts sit low as an audience, never a foreground blob                                              // "...and you're seeing their shadows on the back of your eye." (313-380)
const RIDE2a: Path = { k: [portalPose(PORTAL1, "inn", PORTAL1.kMid, 160), K(172, Eo(0.05, 0.05, -0.6), Eo(0.0, -0.12, -10.0), 50), C2dome(192)], rest: [true, true] };   // on through the pupil hole: lands for "jelly" (207)
const C3faceAt = (k: number): CK => portalPose(PORTAL2_, "inn", k, 404);
// PORTAL 2 (bounce): push into the FOVEA (the round golden bullseye at the centre of BEAN's view on the retina) -> dissolve ->
// pull back out of BEAN's screen-right eye on the hill to his face close-up (C3face). kIn = C3face's distance.
const C3FACE_D = 1.2;
const PORTAL2_ = mkPortal(374, SHOTS[2].a, 404, 0.18, 1, true, C2screen(374), { id: 2, c: RETINA_W, w: FOVEA_D, b: facing(RETINA_W, C2screen(374).pos) }, { id: 3, c: EYEP_W, w: EYEP_D, b: facing(EYEP_W, [EYEP_W[0] - 0.02, EYEP_W[1] + 0.06, EYEP_W[2] + 1]) });
const PORTAL2: Portal = { ...PORTAL2_, kIn: C3FACE_D / (len(PORTAL2_.u0) * EYEP_D) };
// ---- shot 3: the chase + grandpa (the golden hill) ----
const C3face = (f: number, d = 0) => { const c = C3faceAt(PORTAL2.kIn); return K(f, [c.pos[0], c.pos[1], c.pos[2] + 0.04 * d], c.look, c.fov); };   // BEAN's face close (his screen-right eye at the centre, the squiggle to its right): the chase (404-538)
const C3gpa = (f: number, d = 0) => K(f, Hi(0.56, 1.1, 3.4 - 0.05 * d), Hi(0.56, 0.92, -0.2), 52);   // (fixB #4/#17) centred between them + wider: grandpa, his hat + the whole party in frame   // (cam) wider: BEAN (left) + grandpa + the party all in frame                // GRANDPA in his deck chair (+ the party round his face) with BEAN at the left: "the older you get ... collect." (542-650)
// ---- shot 4: the turn (the noon hill) ----
const C4wide = (f: number, d = 0) => K(f, Hi(0.46, 1.0, 3.1 - 0.05 * d), Hi(0.46, 0.8, -0.2), 57);   // (fixB #5) wider: BEAN's head + grandpa asleep (hat + Zs) whole                   // the iris opens: BEAN (+ grandpa asleep under his hat): "Now the weird part." (659-690)
const C4sky = (f: number, d = 0) => K(f, Hi(0.2, 0.32, 1.45 - 0.04 * d), Hi(0.0, 2.7, -1.6), 56);                    // low in front of BEAN, looking UP past his up-turned face into the plain blue sky: the SPARKLES (704-754)
// his up-turned face (PORTAL 3's rest pose: it looks EXACTLY at his screen-right eye): "when you stare at a blue sky?" (755-790)
const C4stare = (f: number) => K(f, [EYEP_W[0] + 0.02, EYEP_W[1] + 0.48, EYEP_W[2] + 0.78], EYEP_W, 44);
const PORTAL3 = mkPortal(764, SHOTS[4].a, 800, 0.095, 0.095, false, C4stare(764), { id: 4, c: EYEP_W, w: EYEP_D, b: facing(EYEP_W, C4stare(764).pos) }, { id: 5, c: PUPIL_W, w: IRIS_D, b: FRONT });
// ---- shot 5: the capillary (inside the eye, noon): straight down the optical axis through the pupil to the retina ----
const C5cap = (f: number, d = 0) => K(f, Eo(0.02, 0.98, -11.9 - 0.02 * d), Eo(0.0, 0.84, CAP_L[2]), 48);   // (fixB #8) closer (~1.35 m): the tube + cells fill the middle, the fovea only peeks in at the bottom   // (cam) ~1 m wide: the jam + the gap + the white cell           // the CAPILLARY close: the red-cell jam + the white cell squeezing through: "Those are your..." (817-838)
const RIDE5: Path = { k: [portalPose(PORTAL3, "inn", PORTAL3.kMid, 800), K(808, Eo(0.03, 0.4, -3.0), Eo(0.0, 0.85, -13.24), 47), C5cap(820)], rest: [true, true] };
// ---- shot 6: the peak + the button (the noon hill) ----
const C6peak = (f: number, d = 0) => K(f, Hi(0.02, 0.92, 1.95 - 0.06 * d), Hi(0.0, 0.84, 0.0), 48);   // (cam) pulled back: the whole meme head + hair in frame, clear of the watermark                    // THE MEME: BEAN's shocked face (the dropped jaw + the hair in frame), the caption band on the blanket
const C6sky = (f: number, d = 0) => K(f, Hi(0.22, 0.3, 1.95 - 0.04 * d), Hi(0.0, 2.4, -1.6), 54);   // (cam) further back: his whole face in frame under the sky                   // BEAN in awe under the sparkling sky: "You're watching your own blood..." (891-933)
const C6end = (f: number, d = 0) => K(f, Hi(0.32, 0.92, 1.95 - 0.05 * d), Hi(0.1, 0.98, -0.2), 50);                  // "from the inside. Hi, blood." + the buddy above his head, to 1065
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(80, 1), C1close(100)],
  2: [C2dome(192), C2dome(222, 1), C2ghost(246), C2ghost(296, 1), C2screen(320)],
  3: [C3face(404), C3face(528, 1), C3gpa(550), C3gpa(657, 1)],
  4: [C4wide(657), C4wide(690, 1), C4sky(714), C4sky(740, 1), C4stare(760)],
  5: [C5cap(820), C5cap(838, 1)],
  6: [C6peak(838), C6peak(871, 1), C6sky(892), C6sky(940, 1), C6end(962), C6end(1065, 1)],   // (fixB #16) lands before "watching" (898)
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their end keys):
 *  on through the pupil hole after portals 1 + 3 */
const RIDE3a: Path = { k: [C3face(528, 1), K(539, Hi(0.32, 1.03, 2.05), Hi(0.32, 0.87, -0.1), 50), C3gpa(550)], rest: [true, true] };   // (fixB #16) 528-550: lands before "older" (552)   // (cam) back off BEAN first, then slide right to grandpa
// (fixB #3) the sky -> stare glide keeps his head in frame the whole way: the look point drops from the sky onto his head
// while the camera rises in front of him (never a look over his head at the valley)
const RIDE4: Path = { k: [C4sky(740, 1), K(750, Hi(0.14, 0.78, 1.3), Hi(0.04, 1.25, -0.2), 52), C4stare(760)], rest: [true, true] };
export const RIDE: Record<number, Path[]> = { 2: [RIDE2a], 3: [RIDE3a], 4: [RIDE4], 5: [RIDE5] };
/** the portal pushes (used from their f0 / through the dissolve) */
const PORTALS: Portal[] = [PORTAL1, PORTAL2, PORTAL3];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.bonk + 1, 0.006], [BEAT.jelly, 0.022], [BEAT.cut, 0.02]];
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[Math.min(i + 1, ks.length - 1)];
  if (f >= Bk.f) return { pos: Bk.pos, look: Bk.look, fov: Bk.fov, roll: Bk.roll ?? 0 };
  const Tn = Bk.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, Bk.look, g);
  const dA = sub(A.pos, A.look), dB = sub(Bk.pos, Bk.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (Bk.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Bk.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1], Tn = Bk.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const R = PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
  const c: Cam = R ? (({ pos, look, fov }) => ({ pos, look, fov, roll: 0 }))(portalPose(R, R.out.id === id ? "out" : "inn", portalK(R, f), f)) : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
  for (const [kf, a] of KICKS) {
    const d = f - kf;
    if (d >= 0 && d < 10) {
      const s = a * Math.sin(Math.PI * d * 0.9) * Math.exp(-d / 3);
      const dist = Math.hypot(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]);
      c.look = [c.look[0] + s * dist * 0.25, c.look[1] + s * dist * 0.5, c.look[2]];
      c.roll += s * 0.4;
    }
  }
  return c;
};
/** the portal faces (for fx: the crisp EYEPORT card is on from f0 - 8 through the dissolve; sets: the IRIS wall + the FOVEA) */
export const PORTAL_SPANS: { f0: number; f1: number; out: number; inn: number }[] = PORTALS.map((p) => ({ f0: p.f0, f1: p.f1, out: p.out.id, inn: p.inn.id }));
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
