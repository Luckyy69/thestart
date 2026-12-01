// "Red Alert" (why we blush): Bean Stories short #27, timed to ~/blush-short/voice/words.json (90 words, last word "red."
// ends 32.67 s = frame 980; voice.wav 32.83 s). TOTAL 1015 frames (33.83 s) = voice + ~1.2 s (the button: BEAN glows red on
// purpose, proud as a lamp; PIP slides on her sunglasses).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("You're the only animal on Earth that blushes."), climbs
// to ONE twist: people TRUST you more when you blush: it works like an apology you can't fake. 2 CAMERA few cuts: travel,
// LAND, then the key word on a still camera: continuous glides (>= 20 frames, never a whip) + 3 PORTALS (BEAN's red cheek ->
// the sketch's cheek in the naturalist's notebook (bounce) | the naturalist's MAGNIFYING LENS -> Brain HQ's PORTHOLE (push) |
// the glowing CHEEK WINDOW inside BEAN's face -> BEAN's red cheek on the stage (bounce)) + ONE HARD CUT (691: the peak) + ONE
// CURTAIN WIPE (the turn, 731: the stage curtains close over the meme and open on the corridor). 3 LIGHT low sun, long
// shadows, blue shade, haze: the golden-hour SCHOOL HALL (low sun through tall windows) -> the naturalist's golden study ->
// the warm Brain HQ that goes RED ALERT on "Embarrassment" -> the golden hall -> pop-art MEME -> THE TURN "Now the weird
// part" (733): a cool BLUE after-school CORRIDOR at dusk (one low warm sun streak down the floor) -> it glows warm red on
// "Turn red." 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the hard cut at 691 to full TOMATO-RED BEAN,
// steam whistling from both ears, ears lit like brake lights, on "blush HARDER." (fully on 691, "blush" 693, "harder." ends 714).
// Facts (SCRIPT.md): blushing appears unique to humans; Darwin (1872, ch. 13) called it "the most peculiar and the most human of
// all expressions"; sympathetic activation (adrenaline) widens the small facial vessels, warm blood fills cheeks, ears, neck
// (Drummond 1997; Drummond & Lazaroo 2012); being told you blush makes you blush more (Drummond et al. 2007; Mulkens et al.
// 1999); a blush after a mishap makes others judge you more favourably + trust you more: a non-verbal apology (Dijk, de Jong &
// Peters 2009, 2011).
// Watermark + captions on (Blush.tsx). World units metres. PLACES (each its own world offset):
//   HALL  (0,0,0)    a SCHOOL HALL at golden hour (shots 1, 4, 5): a small raised STAGE (deck top STAGE_Y, apron edge
//                    STAGE_Z) with red velvet curtains tied back, a painted backdrop, footlights; BEAN centre stage (BEAN_L,
//                    facing +z) with his recorder; the other talent-show ACTS waiting on a bench at stage-left (screen-left):
//                    the DOG (DOG_L) and the CHIMP (CHIMP_L); the hall floor (y 0) in front: the FRONT ROW (the TEASER
//                    stands up there in shot 4); TALL WINDOWS down the right wall (+x): the low sun pours in from screen-right,
//                    long window-shaped light pools + long shadows raking left. Cameras z +0.5..+4 looking -z.
//   STUDY (1000,0,0) a cosy cartoon VICTORIAN NATURALIST'S STUDY at golden hour (shot 2): bookshelves, specimen jars, a globe,
//                    a butterfly case, a finch in a cage, a big window behind-left with the low sun. The NATURALIST (a GENERIC
//                    old bearded bean: NO portrait likeness, NO name anywhere) stands behind his desk (NAT_L) holding his open
//                    NOTEBOOK up to us (the sketch of a blushing bean face: its red cheek = SKETCH_L, portal 1 inn face), writes
//                    "MOST HUMAN!" under it, then raises his MAGNIFYING GLASS (LENS_L: portal 2 out face).
//   HEAD  (2000,0,0) INSIDE BEAN'S HEAD (shot 3): BRAIN HQ on the top floor (HQ_FLOOR; the PORTHOLE in its front wall = portal 2
//                    inn face; the operator's desk + the big red FIRE button, the EMBARRASSMENT ALARM beacon, the EYES screen),
//                    a glass PNEUMATIC TUBE down through a shaft in the skull band to THE CHEEK ROOM below (floor y 0): the
//                    giant round CHEEK WINDOW on its back wall (the inside of BEAN's cheek skin: pale peach -> FLOODS RED; portal
//                    3 out face), a row of little VALVES on the vein manifold under it with tiny vein pipes fanning up across the
//                    window, the two EAR LAMPS on the side walls (ear-shaped brake lights), the STOP LEVER (it snaps off).
//   CORR  (3000,0,0) a school CORRIDOR at blue after-school dusk (shot 6): lockers down both walls, classroom doors, notice
//                    boards, a trophy case, the far window at the end (-z) with the low setting sun: cool blue shade + one long
//                    warm sun streak down the floor, long shadows toward the camera. BEAN bumps into PIP (her science-fair
//                    VOLCANO topples + foams); the TRUST-O-METER; the TEASER tries to fake a blush with a red marker.
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1015;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1624000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const HALL: V3 = [0, 0, 0];
export const STUDY: V3 = [1000, 0, 0];
export const HEAD: V3 = [2000, 0, 0];
export const CORR: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the golden school hall, the talent show) ----
  youre: 0,                          // 0: BEAN centre stage, recorder up, a big nervous breath
  squeak: 36,                        // 36-52: he plays: the recorder lets out a horrible SQUEAK ("SQUEAK!" burst, his eyes pop)
  blushes: fr(W.blushes),            // 46: "...that BLUSHES.": his face fills red from the chin up like a thermometer (44-62)
  dogs: fr(W.dogs),                  // 82: glide 56-78 to the acts' bench: "Not DOGS.": the DOG, utterly unbothered (scratches his ear)
  chimps: fr(W.chimps),              // 111: glide 88-108: "Not CHIMPS.": the CHIMP, deadpan, peeling a banana, one shrug
  us: fr(W.us),                      // 148: glide 116-138 back to BEAN: "Just US.": beet-red, a tiny sheepish wave; PORTAL 1 (bounce)
                                     // pushes into his red CHEEK 150-176 -> dissolve 170-182 -> pulls back out of the sketch's cheek
  // ---- shot 2 THE NATURALIST (the golden study) ----
  darwin: fr(W.darwin),              // 182: the pull-back (176-200) reveals the naturalist holding his notebook up: the sketch of a blushing bean
  human: fr(W.human),                // 218: "the most HUMAN expression": he scribbles "MOST HUMAN!" under it (208-228), underlines it twice
  there: fr(W.there),                // 244: "there is.": he taps it proudly, beaming
  heres: fr(W.heres),                // 281: glide 262-282 to the lens framing: "Here's how it works.": he raises his MAGNIFYING GLASS, his huge
                                     // magnified eye blinks in it; PORTAL 2 (push) into the lens 288-322 (dissolve 304-316) -> through the PORTHOLE
  // ---- shot 3 INSIDE BEAN'S HEAD (Brain HQ -> the cheek room) ----
  embarrassment: fr(W.embarrassment), // 337: lands in BRAIN HQ (ride 322-336): "EMBARRASSMENT": RED ALERT (the alarm beacon spins, the light goes red)
  fires: fr(W.fires),                // 360: "FIRES a JOLT (375) of adrenaline": the operator slams the big red FIRE button (366-372); JOLT, a buzzing
  jolt: fr(W.jolt),                  // 375: little lightning-bolt courier, shoots off down the glass PNEUMATIC TUBE in his capsule (372-412)
  veins: fr(W.veins),                // 427: the camera rides the capsule down (388-416) into THE CHEEK ROOM: "Tiny VEINS in your CHEEKS (444)"
  open: fr(W.open),                  // 454: "OPEN WIDE": JOLT zaps the valve manifold (448-462): the little valves swing open one by one (452-474)
  blood: fr(W.blood),                // 493: "and warm BLOOD FLOODS your FACE (517)": blood surges up the vein pipes (485-515) and the CHEEK WINDOW
                                     // floods from pale peach to glowing red (490-528)
  red: fr(W.red),                    // 555: glide 529-549 to an EAR LAMP: "Your ears go RED too.": the ear-shaped brake light clunks on RED (552-556)
  stop: fr(W.stop),                  // 604: glide 573-593 to the STOP lever: "And you can't STOP it.": the valve worker yanks it (596-606) ...
  snap: 606,                         // 606: ... it SNAPS off in his hands; he stares at the handle (606-628); PORTAL 3 (bounce) pushes into the
                                     // red CHEEK WINDOW 612-628 -> dissolve 622-634 -> pulls back out of BEAN's cheek on the stage (628-648)
  // ---- shot 4 THE TEASE (the golden hall) ----
  telling: fr(W.telling),            // 629: "Telling someone they're BLUSHING (655)...": a classmate (the TEASER) hops up in the front row and
  blushing: fr(W.blushing),          // 655: points: "YOU'RE BLUSHING!" (bubble 649-676); BEAN cringes, redder; "makes them" (681): steam starts
  cut: 691,                          // 691: THE ONE HARD CUT -> BEAN's MEME face (fully on 691)
  // ---- shot 5 THE PEAK (the hall, pop-art light) ----
  peakFace: 691,                     // 691: full TOMATO-RED BEAN, steam whistling from both ears, ears blazing like brake lights: "BLUSH (693)
  harder: fr(W.harder),              // HARDER (701)." -> 714 (on "harder" it deepens + the steam doubles); meme off 714-722 -> stunned red;
  curtain: 716,                      // 716-729 the stage CURTAINS swoosh shut over him, shut 729-732 (the cut at 731 hides there)
  // ---- shot 6 THE TURN + THE BUTTON (the blue corridor at dusk) ----
  turn: fr(W.now),                   // 733: the curtains open (732-750) on THE TURN "Now the weird part.": the blue corridor; BEAN walks toward
                                     // us (still a bit pink, distracted); PIP steps out of a classroom carrying her science-fair VOLCANO
  bump: 766,                         // 766: they BUMP: the volcano tips out of her hands, lands, FOAMS (766-800) (in the gap before "Studies")
  trust: fr(W.trust),                // 808: glide 776-800 to the 2-shot: "Studies show people TRUST you more": PIP glares, arms folded; her
                                     // TRUST-O-METER (a big gauge in a thought bubble) reads LOW
  blush2: fr(W.blush2),              // 839: "when you BLUSH.": BEAN goes bright red: PIP's frown MELTS ("aww"), the needle swings to MAX (839-850)
  apology: fr(W.apology),            // 878: "It works like an APOLOGY": she smiles + pats his shoulder; the TEASER slides in from the right (878-892)
  fake: fr(W.fake),                  // 904: "you can't FAKE.": the teaser has dabbed red MARKER on his cheeks, bats his lashes at PIP: the needle
                                     // drops to zero with a buzz + a big "FAKE!" stamp; PIP deadpan; BEAN snickers
  ahead: fr(W.ahead),                // 943: glide 918-940 to BEAN: "So go AHEAD.": a little shrug
  turnRed: fr(W.turn),               // 961: "TURN RED.": he flushes ON PURPOSE, chest out, glowing like a lamp; the corridor warms red (958-974);
                                     // PIP slides on her sunglasses (970-976); a wink to camera (990); hold to 1015
  end: 1015,
} as const;

export const FLASHES: number[] = [BEAT.peakFace]; // the MEME punch (one decaying flash, no strobe)

export type Look = "hall" | "study" | "head" | "alarm" | "peak" | "dusk" | "glow";
export type Place = "hall" | "study" | "head" | "corr";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 176, look: "hall", place: "hall", light: "golden" },     // THE HOOK: "You're the only animal on Earth that blushes. Not dogs. Not chimps. Just us." (0-160): the squeak, the flush, the dog, the chimp; PORTAL 1 into his cheek
  { id: 2, a: 176, b: 310, look: "study", place: "study", light: "golden" }, // THE NATURALIST: "Darwin called it the most human expression there is. Here's how it works." (182-311): the notebook, "MOST HUMAN!", the magnifier; PORTAL 2 into the lens
  { id: 3, a: 310, b: 628, look: "head", place: "head", light: "golden" },   // INSIDE: "Embarrassment fires a jolt of adrenaline. Tiny veins in your cheeks open wide, and warm blood floods your face. Your ears go red too. And you can't stop it." (337-620): HQ red alert, JOLT down the tube, the valves, the flood, the ear lamps, the STOP lever snaps; PORTAL 3 out of the cheek window
  { id: 4, a: 628, b: 691, look: "hall", place: "hall", light: "golden" },   // THE TEASE: "Telling someone they're blushing... makes them" (629-692): the teaser points, BEAN cringes redder
  { id: 5, a: 691, b: 731, look: "peak", place: "hall", light: "golden" },   // THE PEAK (HARD CUT): "blush harder." (693-714): the tomato meme; the CURTAINS close 716-729
  { id: 6, a: 731, b: 1015, look: "dusk", place: "corr", light: "day" },     // THE TURN + BUTTON: "Now the weird part. Studies show people trust you more when you blush. It works like an apology you can't fake. So go ahead. Turn red." (733-980): the bump, the meter, the faker, the glow; hold to 1015
];
/** dissolve lengths (frames) INTO shot id: 2, 3, 4 = the portals. 5 = THE HARD CUT, 6 = the CURTAIN wipe (a hard cut under the shut curtains). */
export const XFADE: Record<number, number> = { 2: 12, 3: 12, 4: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["head", "alarm", 335, 345, "head"],         // "Embarrassment": Brain HQ goes RED ALERT (and stays red down in the cheek room)
  ["dusk", "glow", 958, 974, "corr"],          // "Turn red.": the blue corridor warms to a red-gold glow round BEAN
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump: the hall (1, 4, 5) */
export const SUN_FROM: Record<number, number> = { 4: 1, 5: 1 };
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
export const keys = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
};

/** BEAN's REDNESS (every shot he is in; cast tints his face + ears with it, lightfx adds a warm red glow round his head on
 *  `glow`, fx puffs steam on `steam`): flush (0..1 face: 0 normal, ~0.75 a proper blush, 1 = full TOMATO only at the peak),
 *  ears (0..1 his ears go red: brake-light bright at 1), steam (0..1 steam whistling from his ears: shot 4 a wisp, the peak
 *  full jets), glow (0..1 he GLOWS like a lamp: the button). The flush rises from the chin up (cast: a fill line at flush). */
export const blushAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) return { flush: 0.78 * ramp(t, T(41), T(13)), ears: 0.7 * ramp(t, T(46), T(12)), steam: 0, glow: 0 };
  if (id === 4) return { flush: 0.74 + 0.12 * ramp(t, T(BEAT.blushing - 2), T(10)) + 0.08 * ramp(t, T(681), T(8)), ears: 0.75 + 0.2 * ramp(t, T(660), T(10)), steam: 0.35 * ramp(t, T(681), T(8)), glow: 0 };
  if (id === 5) { const off = ramp(t, T(714), T(8)); return { flush: 1 - 0.1 * off, ears: 1, steam: 1 - 0.7 * off, glow: 0 }; }
  if (id === 6) {
    const oops = 0.32 * pulse(t, T(768), T(6), T(56), T(10)), bl = 0.88 * pulse(t, T(BEAT.blush2 - 3), T(6), T(28), T(30)), on = ramp(t, T(BEAT.turnRed), T(10));
    const fl = Math.max(oops, bl, 0.14 * (1 - ramp(t, T(745), T(15))), on);   // still a little pink as the curtains open
    void f;
    return { flush: fl, ears: Math.max(0.8 * bl, on), steam: 0, glow: on };
  }
  return { flush: 0, ears: 0, steam: 0, glow: 0 };
};
/** shot 1 THE HOOK: breath (0..1 a big nervous inhale 0-14), play (0..1 the recorder at his lips 14-60), squeak (0..1 the
 *  horrible SQUEAK 36-52: his eyes pop, fx "SQUEAK!" burst), cringe (0..1 he shrinks, mortified 56-140), wave (0..1 the tiny
 *  sheepish wave on "Just us." 141-164: his screen-LEFT hand, never near the screen-right cheek = the portal face), still
 *  (0..1 face still for the portal push 150-176: the screen-right cheek stays EXACTLY on CHEEKP_L) */
export const hookAt = (id: number, t: number) => {
  if (id !== 1) return { breath: 0, play: 0, squeak: 0, cringe: 0, wave: 0, still: 0 };
  return { breath: pulse(t, 0, T(6), T(4), T(6)), play: ramp(t, T(14), T(6)) * (1 - ramp(t, T(58), T(8))), squeak: pulse(t, T(BEAT.squeak - 3), T(4), T(6), T(8)), cringe: ramp(t, T(56), T(8)), wave: pulse(t, T(141), T(5), T(12), T(6)), still: ramp(t, T(148), T(4)) };
};
/** the other ACTS on the stage-left bench (shots 1, 4, 5: never bothered): dogScratch (0..1 the dog scratches his ear with a
 *  hind leg 78-104), dogYawn (0..1 a huge bored yawn 92-104), chimpPeel (0..1 the chimp peels his banana 100-124), chimpShrug
 *  (0..1 a deadpan shrug on "chimps" 110-130), doze (0..1 shots 4-5: the dog dozes, the chimp munches) */
export const actsAt = (id: number, t: number) => {
  if (id === 1) return { dogScratch: pulse(t, T(76), T(5), T(18), T(6)), dogYawn: pulse(t, T(92), T(4), T(6), T(5)), chimpPeel: ramp(t, T(100), T(20)), chimpShrug: pulse(t, T(109), T(4), T(12), T(6)), doze: 0 };
  if (id === 4 || id === 5) return { dogScratch: 0, dogYawn: 0, chimpPeel: 1, chimpShrug: 0, doze: 1 };
  return { dogScratch: 0, dogYawn: 0, chimpPeel: 0, chimpShrug: 0, doze: 0 };
};
/** shot 2 THE NATURALIST: book (0..1 the notebook held up facing us: 1 until he lowers it 262-274; the SKETCH's red cheek sits
 *  EXACTLY on SKETCH_L 160-205), write (0..1 he scribbles "MOST HUMAN!" under the sketch 208-228: the label's reveal), underline
 *  (0..1 230-238), tap (0..1 he taps it, beaming, "there is" 244-262), lift (0..1 the magnifier rises to his eye 262-280: its
 *  lens centre EXACTLY on LENS_L from 280), peer (0..1 his huge magnified eye in the lens 280-310), blink (0..1 one slow blink
 *  284-292) */
export const natAt = (id: number, t: number) => {
  if (id !== 2) return { book: 0, write: 0, underline: 0, tap: 0, lift: 0, peer: 0, blink: 0 };
  return { book: 1 - ramp(t, T(262), T(12)), write: ramp(t, T(208), T(20)), underline: ramp(t, T(230), T(8)), tap: pulse(t, T(BEAT.there), T(4), T(10), T(4)), lift: ramp(t, T(262), T(18)), peer: ramp(t, T(280), T(6)), blink: pulse(t, T(284), T(3), T(2), T(3)) };
};
/** shot 3 BRAIN HQ: alarm (0..1 RED ALERT: the beacon spins, the klaxon screen flashes, 335-), panic (0..1 the operator panics,
 *  arms up, 337-372), press (0..1 she SLAMS the big red FIRE button 366-376), load (0..1 JOLT hops into the capsule at the top
 *  of the tube 345-366) */
export const hqAt = (id: number, t: number) => {
  if (id !== 3) return { alarm: 0, panic: 0, press: 0, load: 0 };
  return { alarm: ramp(t, T(335), T(6)), panic: ramp(t, T(337), T(6)) * (1 - ramp(t, T(368), T(8))), press: pulse(t, T(366), T(3), T(4), T(5)), load: ramp(t, T(345), T(20)) };
};
/** shot 3 THE CAPSULE in the pneumatic tube: s (0 at the top intake TUBE_Y1 .. 1 at the bottom TUBE_Y0: it drops 372-412, eased:
 *  a thrown dart, fast in the middle), p (its WORLD centre), open (0..1 its hatch pops at the bottom 412-416) */
export const capsuleAt = (id: number, t: number) => {
  const f = t * FPS, s = id === 3 ? glide((f - 372) / 40) : 0;
  return { s, p: [HEAD[0] + TUBE_X, HEAD[1] + TUBE_Y1 + (TUBE_Y0 - TUBE_Y1) * s, HEAD[2] + TUBE_Z] as V3, open: id === 3 ? ramp(t, T(412), T(4)) : 0 };
};
/** shot 3 JOLT (the adrenaline courier: a buzzing little lightning-bolt guy): p (WORLD centre of his body), k (0..1 visible),
 *  zap (0..1 he zaps the valve manifold, lightning from both hands, 448-466), cheer (0..1 he bounces on the manifold 470-620).
 *  Path: in the capsule (inside the glass tube) until 412, hops out at the bottom, zips across the floor to the manifold
 *  centre (418-446), then stands on it. */
export const joltAt = (id: number, t: number) => {
  if (id !== 3) return { p: HEAD, k: 0, zap: 0, cheer: 0 };
  const f = t * FPS, C = capsuleAt(id, t).p, bot: V3 = [HEAD[0] + TUBE_X - 0.75, HEAD[1] + TUBE_Y0 - 0.25, HEAD[2] + TUBE_Z + 0.55], man: V3 = [HEAD[0] + MANIFOLD_L[0] + 0.35, HEAD[1] + MANIFOLD_L[1] + 0.5, HEAD[2] + MANIFOLD_L[2] + 0.3];   // (cam) ON the pipe, between two valves, in FRONT of them (he read hidden behind the centre valve)
  let p: V3;
  if (f < 412) p = [C[0], C[1], C[2]];
  else if (f < 418) { const u = smooth((f - 412) / 6); p = [C[0] + (bot[0] - C[0]) * u, C[1] + (bot[1] - C[1]) * u + 0.5 * Math.sin(Math.PI * u)   /* (qa) he hops out to the LEFT + front of the cradle: clear of the STOP lever */, C[2] + (bot[2] - C[2]) * u]; }
  else { const u = glide((f - 418) / 28); p = [bot[0] + (man[0] - bot[0]) * u, bot[1] + (man[1] - bot[1]) * u + 0.3 * Math.sin(Math.PI * u), bot[2] + (man[2] - bot[2]) * u]; }
  return { p, k: ramp(t, T(340), T(6)), zap: pulse(t, T(448), T(3), T(12), T(5)), cheer: ramp(t, T(470), T(6)) };
};
/** shot 3 THE CHEEK ROOM: open(i) (0..1 valve i of VALVE_N swings open, left to right, 452-474: smooth, never a snap), flood
 *  (0..1 the blood front climbing the vein pipes up across the window 485-515), flush (0..1 the CHEEK WINDOW goes from pale
 *  peach to glowing red 490-528, a warm throb after), ears (0..1 the EAR LAMPS clunk on red 552-556 and stay), throb (signed
 *  -1..1 a slow warm pulse once flushed) */
export const veinAt = (id: number, t: number) => {
  if (id !== 3) return { open: (_i: number) => 0, flood: 0, flush: 0, ears: 0, throb: 0 };
  return { open: (i: number) => ramp(t, T(452 + 3 * i), T(8)), flood: ramp(t, T(485), T(30)), flush: ramp(t, T(490), T(38)), ears: ramp(t, T(552), T(4)), throb: ramp(t, T(528), T(10)) * Math.sin(t * 2 * Math.PI * 1.2) };
};
/** shot 3 THE STOP LEVER: reach (0..1 the valve worker grabs it 586-594), pull (0..1 the lever's swing toward +z: he yanks
 *  596-606), snap (0 | 1 from BEAT.snap: the handle has broken off; it is ONE continuous object: props draws it on the lever
 *  while snap = 0, cast draws it in the worker's hands from snap = 1 at the SAME place: leverHandleAt), stumble (0..1 he
 *  staggers back with it 606-614), stare (0..1 he stares at the handle, then shrugs 614-628) */
export const leverAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { reach: 0, pull: 0, snap: 0, stumble: 0, stare: 0 };
  // (qa B) the stumble + stare + shrug play ON screen before the portal push (616): stumble 606-614, stare 611-616, shrug 617-622
  return { reach: ramp(t, T(586), T(8)), pull: ramp(t, T(596), T(10)), snap: f >= BEAT.snap ? 1 : 0, stumble: pulse(t, T(BEAT.snap), T(3), T(1), T(4)), stare: ramp(t, T(611), T(5)) };
};
/** the STOP lever's HANDLE grip (WORLD) + its angle (radians from vertical, + = toward the camera): on the lever until the snap,
 *  then in the worker's hands (it flies 0.25 m back with his stumble). Props + cast both place the handle from this. */
export const leverHandleAt = (id: number, t: number): { p: V3; ang: number } => {
  const L = leverAt(id, t), ang = 0.15 + 0.85 * L.pull, piv: V3 = [HEAD[0] + LEVER_L[0], HEAD[1] + LEVER_PIVOT_Y, HEAD[2] + LEVER_L[2]];
  const p: V3 = [piv[0], piv[1] + LEVER_LEN * Math.cos(ang), piv[2] + LEVER_LEN * Math.sin(ang)];
  if (!L.snap) return { p, ang };
  const u = smooth((t * FPS - BEAT.snap) / 8);
  // (qa B) he staggers BACK (away from the lens, -z) and a little to his side: never toward the camera / off the frame edge
  return { p: [p[0] + 0.04 * u, p[1] - 0.12 * u, p[2] - 0.24 * u], ang: ang + 0.9 * u };
};
/** shot 4 THE TEASE: stand (0..1 the teaser hops up in the front row 632-640), point (0..1 he points up at BEAN 646-), bubble
 *  (0..1 the "YOU'RE BLUSHING!" speech bubble 649-676: scales in, holds, scales out), laugh (0..1 he cackles 676-691), cringe
 *  (0..1 BEAN shrinks behind his recorder, still visibly red 656-691) */
export const teaseAt = (id: number, t: number) => {
  if (id !== 4 && id !== 5) return { stand: 0, point: 0, bubble: 0, laugh: 0, cringe: 0 };
  if (id === 5) return { stand: 1, point: 1, bubble: 0, laugh: 1, cringe: 1 };
  return { stand: ramp(t, T(632), T(8)), point: ramp(t, T(646), T(6)), bubble: pulse(t, T(649), T(4), T(19), T(5)), laugh: ramp(t, T(676), T(6)), cringe: ramp(t, T(656), T(8)) };
};
/** shot 5 THE PEAK: meme (0..1: 1 from BEAT.peakFace exactly (a STEP: the first frame of the shot is the full meme), off 714-722
 *  to a stunned red face), buzz (0/1 frame-pair jitter), harder (0..1 on "harder" the red deepens + the steam doubles 701-707),
 *  steam (0..1 the ear jets) */
export const peakAt = (id: number, t: number) => {
  if (id !== 5) return { meme: 0, buzz: 0, harder: 0, steam: 0 };
  const f = t * FPS;
  // (qa A) no alpha cross-fade (it double-exposed two faces): the meme swaps OFF in one frame at 717, hidden under fx's opaque
  // steam "PSSHT!" cloud (fx.ts: covers his head 715-719)
  return { meme: f >= BEAT.peakFace && f < MEME_OFF ? 1 : 0, buzz: Math.floor(f / 2) % 2, harder: ramp(t, T(BEAT.harder), T(6)), steam: blushAt(id, t).steam };
};
/** the CURTAIN WIPE (global frame f; Blush.tsx draws fx_vision.tsx CurtainWipe): shut (0..1: the red velvet stage curtains
 *  swoosh in from both sides 716-729 (eased, a little bounce at the meet), FULLY shut 729-732 (the hard cut to the corridor at 731
 *  hides there), they part again 732-750 on "Now the weird part.") */
export const curtainAt = (f: number) => {
  if (f < BEAT.curtain || f >= 745) return { shut: 0 };
  if (f < 729) return { shut: smooth((f - BEAT.curtain) / 13) };
  if (f <= 731) return { shut: 1 };
  // (qa B) they part FAST (ease-out, 731-745): ~40 % of the corridor shows on "Now" (733), two thirds by 735
  const u = (f - 731) / 14; return { shut: Math.pow(1 - u, 3) };
};
/** the frame the meme face swaps off (under the steam cloud) */
export const MEME_OFF = 717;
/** shot 6 THE TURN (the corridor): beanZ (BEAN's z offset from his mark BEAN6_L: -5.6 -> 0, he walks toward us 731-764, looking
 *  back over his shoulder), walk (0..1 walk cycle on), pipX (PIP's x offset from PIP_L: -1.5 (in her classroom door) -> 0,
 *  745-766, carrying the VOLCANO in both hands), bump (0..1 the collision 764-778), topple (0..1 the volcano tips out of her
 *  hands and lands on the floor at VOLC_L 766-778), foam (0..1 it erupts pink foam on the floor 776-800, then fizzles),
 *  glare (0..1 PIP glares, arms folded, foot tapping 780-840), melt (0..1 her frown MELTS on "blush" 840-852: "aww"), forgive
 *  (0..1 she smiles and pats his shoulder 866-892), fakeIn (0..1 the TEASER slides in from the right 878-892), fake (0..1 he
 *  dabs red marker on his cheeks + bats his lashes 890-918), deadpan (0..1 PIP, unimpressed 904-930), snicker (0..1 BEAN 906-930) */
export const turnAt = (id: number, t: number) => {
  if (id !== 6) return { beanZ: 0, walk: 0, pipX: 0, bump: 0, topple: 0, foam: 0, glare: 0, melt: 0, forgive: 0, fakeIn: 0, fake: 0, deadpan: 0, snicker: 0 };
  const f = t * FPS;
  return {
    // (qa A) PIP walks out INTO his path (overshoots to +0.45 at the bump: her shoulder + tray meet his arm), then recoils to her mark
    beanZ: -5.6 * (1 - smooth((f - 731) / 33)), walk: f < 764 ? 1 : 0, pipX: keys(f, [[745, -1.5], [BEAT.bump, 0.45], [786, 0]])[0],
    bump: pulse(t, T(BEAT.bump - 2), T(3), T(4), T(8)), topple: ramp(t, T(BEAT.bump), T(12)), foam: ramp(t, T(776), T(10)) * (1 - 0.6 * ramp(t, T(810), T(30))),
    glare: ramp(t, T(780), T(8)) * (1 - ramp(t, T(BEAT.blush2), T(8))), melt: ramp(t, T(BEAT.blush2 + 1), T(10)), forgive: ramp(t, T(866), T(10)),
    fakeIn: ramp(t, T(878), T(14)), fake: ramp(t, T(890), T(10)), deadpan: ramp(t, T(BEAT.fake), T(6)) * (1 - ramp(t, T(934), T(10))), snicker: pulse(t, T(906), T(4), T(16), T(6)),
  };
};
/** shot 6 THE TRUST-O-METER (fx: a BIG round gauge in a thought bubble over PIP's head, >= 35 % of the frame width, the word
 *  TRUST >= 5 % of the frame height): k (0..1 visible: scales in 786-798, out 918-930), v (needle 0..1: low + wobbling 0.18,
 *  swings to MAX 0.95 on "blush" 839-850, dips to 0 for the faker 896-904, "FAKE!" stamp), fake (0..1 the FAKE! stamp + buzz
 *  902-918) */
export const meterAt = (id: number, t: number) => {
  if (id !== 6) return { k: 0, v: 0, fake: 0 };
  const f = t * FPS, wob = 0.03 * Math.sin(t * 9);
  const [v] = keys(f, [[786, 0.18], [838, 0.18], [850, 0.95], [894, 0.95], [903, 0.0], [918, 0.0], [930, 0.6]]);
  return { k: ramp(t, T(786), T(12)) * (1 - ramp(t, T(918), T(12))), v: Math.max(0, Math.min(1, v + (f < 839 ? wob : 0))), fake: pulse(t, T(902), T(3), T(10), T(4)) };
};
/** shot 6 THE BUTTON: shrug (0..1 BEAN's little shrug on "go ahead" 938-956), proud (0..1 chest out, fists on hips, flushing ON
 *  PURPOSE on "Turn red." 958-): blushAt.glow does the light), shades (0..1 PIP slides on her sunglasses 970-976), wink (0..1
 *  BEAN winks to camera 990-1002) */
export const endAt = (id: number, t: number) => {
  if (id !== 6) return { shrug: 0, proud: 0, shades: 0, wink: 0 };
  return { shrug: pulse(t, T(938), T(5), T(10), T(5)), proud: ramp(t, T(958), T(6)), shades: ramp(t, T(970), T(6)), wink: pulse(t, T(990), T(3), T(6), T(3)) };
};

// ---------------- contract points (local to their place) ----------------
/** THE HALL (local to HALL): the stage deck top + its front (apron) edge; BEAN's soles (centre stage, facing +z), his head
 *  centre, his SCREEN-RIGHT CHEEK = the PORTAL face of portals 1 (out) + 3 (inn): CHEEKP_D across (cast draws his blush disc
 *  there, fx lays the crisp CHEEKPORT card over it whenever a portal is near: PORTAL_SPANS); the acts' bench (stage-left) +
 *  the DOG + the CHIMP sitting on it (their seat points); the TEASER's spot in the front row (hall floor, facing -z); the first
 *  row of chairs (z FRONTROW_Z). */
export const STAGE_Y = 0.8, STAGE_Z = 0.45;
export const BEAN_L: V3 = [0, STAGE_Y, -0.6];
export const HEAD_L: V3 = [0, STAGE_Y + 1.3, -0.58];
export const CHEEKP_L: V3 = [0.1, STAGE_Y + 1.22, -0.55];
export const CHEEKP_D = 0.11;
export const BENCH_L: V3 = [-1.95, STAGE_Y, -1.2];
export const BENCH_W = 1.9, BENCH_SEAT_Y = 0.42;
export const DOG_L: V3 = [-1.5, STAGE_Y + BENCH_SEAT_Y, -1.15];
export const CHIMP_L: V3 = [-2.4, STAGE_Y + BENCH_SEAT_Y, -1.15];
export const TEASER_L: V3 = [0.85, 0, 1.3];
export const FRONTROW_Z = 1.75;
/** THE STUDY (local to STUDY): the desk (centre on the floor, top DESK_TOP); the naturalist's soles (behind it, facing +z);
 *  the notebook he holds up (page spread centre, facing +z, NOTE_W x NOTE_H); the SKETCH's red cheek on it (portal 1 inn
 *  face, SKETCH_D across: the same blush-disc drawing as BEAN's cheek: fx_port drawCheekFace); where "MOST HUMAN!" is written;
 *  the MAGNIFIER's lens centre when raised (portal 2 out face, facing +z, LENS_D across: fx_port drawLensFace) */
export const DESK_L: V3 = [0, 0, 0];
export const DESK_TOP = 0.78;
export const NAT_L: V3 = [0, 0, -0.6];
export const NOTE_L: V3 = [0.02, 1.22, -0.3];
export const NOTE_W = 0.42, NOTE_H = 0.3;
export const SKETCH_L: V3 = [0.1, 1.27, -0.29];
export const SKETCH_D = 0.04;
export const LABEL_L: V3 = [0.02, 1.13, -0.29];
export const LENS_L: V3 = [0.09, 1.6, -0.32];
export const LENS_D = 0.15;
/** INSIDE BEAN'S HEAD (local to HEAD). BRAIN HQ (floor HQ_FLOOR, back wall HQ_BACK, open front at z ~ +2.4 except the front
 *  panel round the PORTHOLE: portal 2 inn face, PORT_D across, facing +z: the camera flies THROUGH it: keep its disc clear);
 *  the operator's desk + seat, the FIRE button, the alarm beacon, the EYES screen; the PNEUMATIC TUBE (x TUBE_X, z TUBE_Z,
 *  radius TUBE_R) from its intake TUBE_Y1 (in HQ) down through the SHAFT (a hole through the HQ floor + the skull band: the
 *  camera rides down it) to TUBE_Y0 in the cheek room. THE CHEEK ROOM (floor y 0, ceiling CHEEK_CEIL): the CHEEK WINDOW on its
 *  back wall (centre, diameter, facing +z: portal 3 out face), the vein MANIFOLD (centre; VALVE_N valves along x at
 *  valvePoint(i)), the two EAR LAMPS (side walls, facing into the room), the STOP LEVER (base, pivot height, length), the valve
 *  WORKER's soles. */
export const HQ_FLOOR = 6.0, HQ_BACK = -3.0, CHEEK_CEIL = 4.6;
export const PORT_L: V3 = [0, 7.45, 2.4];
export const PORT_D = 1.3;
export const OPDESK_L: V3 = [-0.55, HQ_FLOOR, -1.0];
export const OP_L: V3 = [-0.6, HQ_FLOOR, -1.45];   // (qa) right behind the desk so her fist can reach the button
export const FIRE_L: V3 = [-0.1, HQ_FLOOR + 0.86, -1.12];   // (qa) at the back of the desk top: within her reach, its dome above the desk's back edge
export const ALARM_L: V3 = [1.0, HQ_FLOOR + 2.7, -2.4];
export const EYES_L: V3 = [-1.05, HQ_FLOOR + 1.95, HQ_BACK + 0.05];   // (qa) nearer the middle + up: whole in C3hq, above her beehive
export const EYES_W = 1.3, EYES_H = 0.85;
export const TUBE_X = 1.35, TUBE_Z = -1.45, TUBE_R = 0.24, TUBE_Y1 = HQ_FLOOR + 1.0, TUBE_Y0 = 1.0;
export const SHAFT_L: V3 = [1.7, 0, -0.75];
export const SHAFT_W = 1.7, SHAFT_D = 2.0;
export const CHEEKWIN_L: V3 = [0, 2.5, -2.9];
export const CHEEKWIN_D = 3.0;
export const MANIFOLD_L: V3 = [0, 0.7, -2.35];
export const VALVE_N = 7;
export const valvePoint = (i: number): V3 => [HEAD[0] + MANIFOLD_L[0] - 2.1 + (4.2 * i) / (VALVE_N - 1), HEAD[1] + MANIFOLD_L[1], HEAD[2] + MANIFOLD_L[2]];
export const EARL_L: V3 = [-3.5, 2.6, -1.3];
export const EARR_L: V3 = [3.5, 2.6, -1.3];
export const EAR_H = 1.7;
export const LEVER_L: V3 = [1.25, 0, -0.75];
export const LEVER_PIVOT_Y = 0.45, LEVER_LEN = 1.05;
export const WORKER_L: V3 = [1.75, 0, -0.6];
/** THE CORRIDOR (local to CORR; the corridor runs along -z, walls at x +-CORR_HW, ceiling CORR_H, the far window at z
 *  CORR_END): BEAN's mark (soles, facing +z), PIP's mark, the TEASER's mark (shot 6), where the volcano lands. */
export const CORR_HW = 2.2, CORR_H = 3.2, CORR_END = -22;
export const BEAN6_L: V3 = [0.35, 0, -1.4];
export const PIP_L: V3 = [-0.5, 0, -1.6];
export const TEASER6_L: V3 = [1.2, 0, -1.55];
export const VOLC_L: V3 = [-0.32, 0, -0.85];   // (qa B) lands toward PIP's side: off the end shot's caption band
/** the portal palette: BEAN's blush disc (cast's drawn cheek, fx's CHEEKPORT card, the SKETCH's cheek, the CHEEK WINDOW's
 *  centre: one look) */
export const BLUSH_PAL = { core: "#ff3b4e", mid: "#ff6a72", edge: "#ffb3a8", skin: "#ffdcc0" };

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ha = at(HALL), Sa = at(STUDY), Hd = at(HEAD), Co = at(CORR);
const CHEEKP_W = Ha(...CHEEKP_L), SKETCH_W = Sa(...SKETCH_L), LENS_W = Sa(...LENS_L), PORT_W = Hd(...PORT_L), CHEEKWIN_W = Hd(...CHEEKWIN_L);
// RULE 2: every move is a glide (CAMS, >= 20 frames) or a RIDE / PORTAL that LANDS before its key word. Key-word frames:
// blushes 46 | dogs 82 | chimps 111 | us 148 | darwin 182 human 218 there 244 | heres 281 works 297 | embarrassment 337
// fires 360 jolt 375 adrenaline 386 | veins 427 cheeks 444 open 454 wide 462 | blood 493 floods 503 face 517 | ears 544 red 555
// | stop 604 | telling 629 blushing 655 | BLUSH 693 HARDER 701 (THE PEAK) | now 733 (THE TURN) | studies 779 trust 808
// blush 839 | apology 878 fake 904 | ahead 943 | turn 961 red 970.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a round face that continues, across the dissolve, at a matching round face in the next place (same
// normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on every frame of the
// dissolve). "push" (portal 2): one exponential dolly kMid^glide through both sides (the inn side then flies on through the
// porthole: RIDE). "bounce" (portals 1, 3): push in to kMid at the shot boundary, then PULL BACK from the inn face to kIn.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; fm: number; f1: number; kMid: number; kIn: number; bounce: boolean; fov: number; u0: V3; dir: V3; out: Face; inn: Face; whoosh?: boolean };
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
  // (qa) the push (portal 2) eases in slowly so the round rim is still INSIDE the frame through the dissolve (the lens rim hands
  // over to the PORTHOLE rim at the same size), then whooshes through it
  if (!Q.bounce) return Math.pow(Q.kMid, Math.pow(clamp01((f - Q.f0) / (Q.f1 - Q.f0)), 3.2));
  if (Q.whoosh) {
    // (qa A) portal 3: accelerate INTO the face, rebound fast OUT of it (fastest at the shot boundary, no dwell on a flat face)
    if (f <= Q.fm) { const u = clamp01((f - Q.f0) / (Q.fm - Q.f0)); return Math.pow(Q.kMid, u * u); }
    const v = clamp01((f - Q.fm) / (Q.f1 - Q.fm)); return Q.kMid * Math.pow(Q.kIn / Q.kMid, 1 - Math.pow(1 - v, 3));
  }
  if (f <= Q.fm) return Math.pow(Q.kMid, glide((f - Q.f0) / (Q.fm - Q.f0)));
  return Q.kMid * Math.pow(Q.kIn / Q.kMid, glide((f - Q.fm) / (Q.f1 - Q.fm)));
};
/** a bounce portal whose pull-back lands EXACTLY on the camera `land` (it must look at the inn face's centre) */
const bounceTo = (f0: number, fm: number, f1: number, kMid: number, rest: CK, out: Face, innId: number, innC: V3, innW: number, land: V3): Portal => {
  const P = mkPortal(f0, fm, f1, kMid, 1, true, rest, out, { id: innId, c: innC, w: innW, b: facing(innC, land) });
  return { ...P, kIn: len(sub(land, innC)) / (len(P.u0) * innW) };
};
// ---- shot 1: the hook (the golden hall; cameras in the front of the hall, looking -z at the stage) ----
const C1stage = (f: number, d = 0) => K(f, Ha(0.35, 2.05, 2.75 - 0.06 * d), Ha(-0.05, 1.72, -0.6), 44);              // BEAN on stage, full figure + the recorder + the squeak (0-56)
const C1dog = (f: number, d = 0) => K(f, Ha(-1.12, 1.78, 1.55 - 0.04 * d), Ha(-1.5, 1.5, -1.15), 40);                 // the DOG on the bench: "Not dogs." (78-88)
const C1chimp = (f: number, d = 0) => K(f, Ha(-1.98, 1.82, 1.5 - 0.04 * d), Ha(-2.4, 1.55, -1.15), 40);               // the CHIMP: "Not chimps." (108-116)
// BEAN close (PORTAL 1's rest pose: it looks EXACTLY at his screen-right cheek): "Just us." (138-150)
// (cam) it aims 0.15 m ABOVE the cheek (his face centred); the portal keeps that offset, so on the far side the naturalist sits lower
// in the frame (his hat clear of the watermark)
const C1us = (f: number) => K(f, [CHEEKP_W[0] - 0.01, CHEEKP_W[1] + 0.06, CHEEKP_W[2] + 2.0], [CHEEKP_W[0] - 0.05, CHEEKP_W[1] + 0.1, CHEEKP_W[2]], 42);   // (qa) 2.0 m + centred on his face: the sheepish wave hand is IN frame; the portal push does the closing in
// (cam) stage -> dog: one continuous flight that eases back at its middle so BEAN hands over to the dog with both on screen
const RIDE1a: Path = { k: [C1stage(56, 1), K(67, Ha(-0.42, 2.0, 3.2), Ha(-0.72, 1.58, -0.85), 44), C1dog(78)], rest: [true, true] };
// ---- shot 2: the naturalist (the study; cameras in front of his desk looking -z) ----
// the pull-back out of the sketch's cheek lands here (looking EXACTLY at SKETCH_L): the naturalist + his notebook (200-262)
const C2BOOK_POS = Sa(0.24, 1.55, 1.72);   // (cam) back to ~2 m: hat, beard + the notebook label all in frame, the hat below the watermark
const PORTAL1 = bounceTo(150, SHOTS[1].a, 200, 0.12, C1us(150), { id: 1, c: CHEEKP_W, w: CHEEKP_D, b: facing(CHEEKP_W, C1us(150).pos) }, 2, SKETCH_W, SKETCH_D, C2BOOK_POS);
const C2book = (f: number, d = 0) => { const c = portalPose(PORTAL1, "inn", PORTAL1.kIn, f); return K(f, [c.pos[0], c.pos[1], c.pos[2] + 0.04 * d], c.look, c.fov); };
// the magnifier (PORTAL 2's rest pose: it looks EXACTLY at the lens): "Here's how it works." (282-288)
const C2lens = (f: number) => K(f, [LENS_W[0] + 0.03, LENS_W[1] + 0.03, LENS_W[2] + 1.1], LENS_W, 42);
// ---- shot 3: inside BEAN's head ----
const PORTAL2 = mkPortal(288, SHOTS[2].a, 322, 0.1, 0.1, false, C2lens(288), { id: 2, c: LENS_W, w: LENS_D, b: facing(LENS_W, C2lens(288).pos) }, { id: 3, c: PORT_W, w: PORT_D, b: FRONT });
const C3hq = (f: number, d = 0) => K(f, Hd(-0.25, HQ_FLOOR + 1.85, 2.3 - 0.05 * d), Hd(0.05, HQ_FLOOR + 1.3, -1.4), 70);   // (qa) wider + centred left: the whole operator, the EYES screen, the button + the tube intake   // (cam) the operator, the FIRE button, the tube intake AND the alarm beacon   // BRAIN HQ: the alarm, the operator, the FIRE button, the tube top (336-386)
const C3valves = (f: number, d = 0) => K(f, Hd(-0.25, 2.75, 3.4 - 0.06 * d), Hd(0.1, 1.85, -2.6), 64);   // (qa) back + left + higher: all 7 valves + the window rim, the cradle seen past (not behind) the lever   // (cam) the whole window + the tube's landing cradle (JOLT pops out there)                   // the CHEEK ROOM: the window + the valves + JOLT (416-529)
const C3ear = (f: number, d = 0) => K(f, Hd(1.2, 2.5, 1.8 - 0.04 * d), Hd(EARR_L[0], EARR_L[1], EARR_L[2]), 50);   // (cam) from the front-left: the whole ear lamp, 3/4 on                             // the right EAR LAMP: "Your ears go red too." (549-573)
// the STOP lever + the worker, looking at the window (PORTAL 3's rest pose: it looks EXACTLY at the CHEEK WINDOW's centre)
// (cam) it aims BELOW the window centre (the window sits 12 deg above the axis) so the whole lever + the STOP sign + the worker
// read; the portal keeps that offset through the push, so on the far side BEAN's cheek sits in the upper middle of the tease.
// (qa B) further back + right: the whole worker (beside the shaft), the lever AND the STOP sign stay in frame 596-616; the window
// centre keeps (about) the old screen offset, so the tease framing on the far side of portal 3 is unchanged
const C3lever = (f: number) => K(f, Hd(1.7, 1.6, 3.4), Hd(0.43, 1.19, -2.9), 56);   // (z <= 3.4: the room's front wall is at 3.6)
const RIDE3a: Path = { k: [portalPose(PORTAL2, "inn", PORTAL2.kMid, 322), C3hq(336)], rest: [false, true] };        // on through the porthole: lands for "Embarrassment" (337)
// down the shaft after the capsule (the camera passes through the shaft hole beside the tube)
// (cam) RIDE3b (the shaft ride) is replaced by chaseAt (locked on the capsule)
// ---- shot 4: the tease (the hall): the pull-back out of BEAN's cheek lands over the TEASER's shoulder ----
const C4TEASE_POS = Ha(0.8, 2.2, 3.4);   // (cam) high over the teaser's shoulder: his head + pointing arm low, BEAN's red face upper middle
// (qa B) a shallower, faster bounce (kMid 0.3: the vein window / BEAN's cheek + skin still read at the dissolve), whooshed
const PORTAL3 = { ...bounceTo(616, SHOTS[3].a, 646, 0.3, C3lever(616), { id: 3, c: CHEEKWIN_W, w: CHEEKWIN_D, b: facing(CHEEKWIN_W, C3lever(616).pos) }, 4, CHEEKP_W, CHEEKP_D, C4TEASE_POS), whoosh: true };
/** (qa) portal 3's face centre on screen (uv 0..1; the bounce keeps it fixed), for the zoom-line overlay (fx_vision PortalZoom) */
export const PORTAL3_UV: [number, number] = (() => {
  const c = C3lever(616), fw = nrm(sub(c.look, c.pos)), r = nrm(cross(fw, [0, 1, 0])), u = cross(r, fw), v = sub(CHEEKWIN_W, c.pos), z = dot(v, fw);
  const th = Math.tan((c.fov * Math.PI) / 360);
  return [(dot(v, r) / z / (th * (1080 / 1920)) + 1) / 2, (1 - dot(v, u) / z / th) / 2];
})();
/** (qa) the portal-3 whoosh envelope (0..1) at global frame f */
export const portal3Zoom = (f: number) => smooth((f - 615) / 9) * (1 - smooth((f - 630) / 10));
const C4tease = (f: number, d = 0) => { const c = portalPose(PORTAL3, "inn", PORTAL3.kIn, f); return K(f, [c.pos[0], c.pos[1], c.pos[2] + 0.04 * d], c.look, c.fov); };
// ---- shot 5: the peak (the hall, hard cut) ----
const C5peak = (f: number, d = 0) => K(f, Ha(0.06, 2.06, 0.95 - 0.1 * d), Ha(0.0, 2.0, -0.58), 46);                    // THE MEME: BEAN's tomato head + both steaming ears in frame
// ---- shot 6: the turn + the button (the corridor) ----
const C6wide = (f: number, d = 0) => K(f, Co(0.55, 1.55, 3.6 - 0.08 * d), Co(-0.95, 1.15, -3.0), 54);   // (cam) PIP's classroom door (left wall) in frame                       // the corridor: BEAN walks up, PIP steps out, the BUMP (731-776)
const C6duo = (f: number, d = 0) => K(f, Co(0.3, 1.5, 2.6 - 0.06 * d), Co(0.35, 1.25, -1.5), 54);   // (cam) PIP, BEAN AND the faker's mark all whole, the meter above PIP                       // BEAN + PIP + the meter over her head + room at the right for the teaser (800-918)
const C6end = (f: number, d = 0) => K(f, Co(0.1, 1.45, 1.7 - 0.08 * d), Co(0.0, 1.38, -1.4), 50);   // (cam) BEAN + PIP (the sunglasses gag) whole                     // BEAN medium-close, PIP at the left edge: "So go ahead. Turn red." (940-1015)
// (cam) window -> ear and ear -> lever: continuous flights that ease BACK to a wide middle key (fov 64) so the window rim, the
// ear lamp and the lever hand over with something on screen on every frame
const RIDE3c: Path = { k: [C3valves(527, 1), K(539, Hd(0.6, 2.45, 3.0), Hd(2.35, 1.95, -1.6), 62), C3ear(551)], rest: [true, true] };
const RIDE3d: Path = { k: [C3ear(571, 1), K(584, Hd(1.45, 2.05, 3.2), Hd(1.6, 1.6, -2.0), 62), C3lever(597)], rest: [true, true] };
/** (cam) THE CAPSULE CHASE (376-416): the camera rides down the shaft beside the tube, locked on the falling capsule (capsuleAt),
 *  eased in from C3hq and out into C3valves (pos + look blended, so it never whips) */
const chaseAt = (f: number): Cam | null => {
  if (f <= 370 || f >= 428) return null;
  // a FOLLOWER point that trails the capsule down the tube (it lands with it): the camera rides beside the tube on the shaft's
  // far side (clear of the STOP lever below), looking a little down the tube ahead, so the capsule + JOLT lead it all the way
  const c = capsuleAt(3, f / FPS).p, yv = TUBE_Y1 + (TUBE_Y0 - TUBE_Y1) * glide((f - 378) / 36), X0 = HEAD[0] + TUBE_X, Z0 = HEAD[2] + TUBE_Z;
  const ch: Cam = { pos: [X0 + 1.1, HEAD[1] + Math.max(yv + 0.45, 2.6), Z0 + 1.0], look: [X0, HEAD[1] + Math.max(c[1] - HEAD[1], yv - 0.9), Z0], fov: 54, roll: 0 };
  const A = camKey(CAMS[3], Math.min(f, 388)), Bv = camKey([C3valves(416)], f), wi = smooth((f - 370) / 26), wo = smooth((f - 390) / 24);   // (qa) lands by 414, before "Tiny" (417)
  const m = (a: Cam, b: Cam, u: number): Cam => ({ pos: mix3(a.pos, b.pos, u), look: mix3(a.look, b.look, u), fov: a.fov + (b.fov - a.fov) * u, roll: 0 });
  return m(m(A, ch, wi), Bv, wo);
};
export const CAMS: Record<number, CK[]> = {
  1: [C1stage(0), C1stage(56, 1), C1dog(78), C1dog(88, 1), C1chimp(108), C1chimp(126, 1), C1us(146)],
  2: [C2book(200), C2book(262, 1), C2lens(282)],
  3: [C3hq(336), C3hq(388, 1), C3valves(416), C3valves(527, 1), C3ear(551), C3ear(571, 1), C3lever(597)],
  4: [C4tease(648), C4tease(691, 1)],
  5: [C5peak(691), C5peak(731, 1)],
  6: [C6wide(731), C6wide(776, 1), C6duo(800), C6duo(918, 1), C6end(940), C6end(1015, 1)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their end keys):
 *  on through the porthole after portal 2; down the shaft after the capsule */
export const RIDE: Record<number, Path[]> = { 1: [RIDE1a], 3: [RIDE3a, RIDE3c, RIDE3d] };
/** the portal pushes (used from their f0 / through the dissolve) */
const PORTALS: Portal[] = [PORTAL1, PORTAL2, PORTAL3];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.squeak + 1, 0.005], [BEAT.snap + 1, 0.007], [BEAT.peakFace, 0.02], [BEAT.harder, 0.008], [BEAT.bump, 0.007]];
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
  const ch = id === 3 && !R ? chaseAt(f) : null;
  const c: Cam = R ? (({ pos, look, fov }) => ({ pos, look, fov, roll: 0 }))(portalPose(R, R.out.id === id ? "out" : "inn", portalK(R, f), f)) : ch ? ch : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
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
/** the portal faces (for fx: the crisp CHEEKPORT / LENSPORT cards are on from f0 - 8 through the dissolve; sets/body: the
 *  PORTHOLE + the CHEEK WINDOW; props/cast: the notebook sketch) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = PORTALS.map((p) => ({ f0: p.f0, fm: p.fm, f1: p.f1, out: p.out.id, inn: p.inn.id }));
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
