// "Catch This Yawn" (why yawns are contagious): Bean Stories short #25, timed to ~/yawn-short/voice/words.json (92 words,
// last word "yet?" ends 34.6 s = frame 1038; voice.wav 34.8 s). TOTAL 1080 frames (36.0 s) = voice + ~1.4 s (the button:
// BEAN, smug "did you yawn yet?" ... loses the fight and yawns himself; the dog yawns too).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Warning: this video will make you yawn.
// Seriously."), climbs to ONE twist: DOGS catch yawns too, from their humans, and more from their OWNER than a stranger.
// 2 CAMERA few cuts: travel, LAND, then the key word is said while still: continuous glides + 2 RIDEs (down/up the blood
// pipes inside BEAN's head) + 1 PORTAL (the x-ray on BEAN's forehead -> the BRAIN TEMP gauge in HQ) + ONE HARD CUT (528,
// out of BRAIN HQ into the bus: the peak) + ONE EYELID BLINK WIPE (800, the turn: the frame's eyelids close on the bus and
// open on the living room at dusk). 3 LIGHT low sun, long shadows, blue shade, haze; the light CHANGES at the turn ("Now
// the weird part", 800: golden bus -> blue-hour living room + a warm lamp). Inside the head: "hot" (overheated HQ) ->
// "cool" (the fresh blood floods in, 480-512). 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the
// ENORMOUS, satisfying brain-cooling yawn "Ahhh..." (HARD CUT 528, meme fully on 529, "Ahhh..." 530-546).
// Facts (SCRIPT.md): contagious yawning is triggered by seeing, hearing, even reading/thinking about a yawn (Provine
// 1986, 2005); brain-cooling hypothesis: the jaw stretch + deep inhalation boost blood flow to the skull and bring in
// cooler air (Gallup & Gallup 2007; Gallup & Eldakar 2013); contagion follows social closeness: kin > friends >
// acquaintances > strangers (Norscia & Palagi 2011); dogs catch human yawns (Joly-Mascheroni et al. 2008), more from
// their owner than from a stranger (Romero et al. 2013).
// Watermark + captions on (Yawn.tsx). World units metres. PLACES (each its own world offset):
//   ROOM  (0,0,0)     the asleep/door/headrush/dizzy LIVING ROOM (sets_room.ts) at DUSK (shot 4: the turn + the button).
//                    BEAN on the sofa (BEAN_SOFA_L), his DOG on its round dog bed on the rug (DOG_L), the STRANGER (a
//                    generic parcel courier) outside the window (STRANGER_WIN_L), peeking in. Cameras z 0.3..2.4 looking -z.
//   BUS   (2000,0,0)  a CITY BUS interior at golden hour (shots 1 + 3), NEW (sets_bus.ts). Floor y 0, the aisle |x| < 0.3,
//                    forward-facing seat pairs (passengers face +z = the CAMERA), rows every 0.95 m from z 0 back to the
//                    rear bench; the front (driver cab + door) is behind the cameras. The low sun rakes in through the LEFT
//                    windows (long window-frame shadows across the aisle). BEAN at the row-0 RIGHT WINDOW seat, MOM beside
//                    him (aisle), his FRIEND across the aisle; commuters A-D + extras behind. The bus DRIVES (the outside
//                    scrolls: busAt) and pulls into a BUS STOP (shot 3, stopped from 700) where the STRANGER stands outside
//                    BEAN's window. Cameras INSIDE (in the front aisle z 0.4..2.6, travelling down the aisle to z ~-0.6).
//   HEAD  (4000,0,0)  INSIDE BEAN'S HEAD, one place (like dizzy's ear + HQ tower; cameras outside the open dollhouse
//                    front z +0.4..+7 looking -z; RIDEs down/up the BLOOD PIPES between the floors):
//                      y 0..4.6  the MOUTH GARAGE (MOUTHD, NEW): seen from the throat side, looking OUT toward the far
//                                wall = the TEETH: the JAW "garage doors" (upper teeth = a roll-up door, lower teeth = the
//                                lower jaw, a drawbridge hinged near the throat) open WIDE on "Your jaw stretches wide"
//                                (JAW_L, body jawGap); the outside light + an ICY air blast pour in toward the camera; the
//                                TONGUE (a pink runway), the PALATE RADIATOR (blood coils across the mouth roof: frost),
//                                the uvula (a punching bag), the JAW CREW worker at the winch (CREW_L).
//                      y 4.6..7.6 the skull band (bone + sinus caves, a "BRAIN HQ ^ / MOUTH v" floor sign: the RIDEs pass it)
//                      y 7.6     BRAIN HQ (dizzy's switchboard room re-used, HQ_FLOOR / HQ_BACK): OVERHEATED (heat shimmer, the
//                                OPERATOR sweating, a wheezing desk FAN), the big red "YAWN" LEVER on the DESK, the round
//                                BRAIN TEMP gauge (THERMO_L: portal 1 OUT face), the EYES screen (what BEAN sees: the bus),
//                                the HQ RADIATOR (RAD_L) where the fresh blood floods in, a TEMP chart monitor (CHART_L).
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1080;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1728000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const ROOM: V3 = [0, 0, 0];
export const BUS: V3 = [2000, 0, 0];
export const HEAD: V3 = [4000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 HOOK + CONTAGION (the bus, golden) ----
  warn: 0,                           // 0: "Warning:": BEAN whips up a yellow hazard sign ("WARNING: YAWN ZONE"), a little beacon spins
  you: fr(W.you),                    // 62: "...make YOU yawn.": BEAN points straight at the viewer
  seriously: fr(W.seriously),        // 99: "Seriously.": push-in close: BEAN leans to the lens, narrowed eyes, deadpan
  contagious: fr(W.contagious),      // 142: "Yawns are contagious.": BEAN demonstrates: a big (normal) yawn 140-172
  seeing: fr(W.seeing),              // 187: travel down the aisle LANDS (186): commuter B yawns ("one" 198), A SEES it across the aisle -> yawns
  hearing: fr(W.hearing),            // 209: commuter C (in front of B, back to him) HEARS it (ears perk, sound waves) -> yawns (221)
  reading: fr(W.reading),            // 253: commuter D reads a newspaper headline "YAWN" ...
  word: fr(W.word),                  // 265: ... and yawns on "word"
  yours: fr(W.yours),                // 283: "can set YOURS off.": pull back: EVERY passenger turns to the camera and yawns AT US
  xray: 286,                         // 286-296: the round x-ray circle opens on BEAN's FOREHEAD (inside: the BRAIN TEMP gauge in the red)
  portal1: 296,                      // (cam) 286-326 PORTAL 1: ONE continuous dolly from the "yours" framing (1.9 m) INTO the x-ray -> (dissolve 314-326, the circle already fills the frame) -> out of the HQ BRAIN TEMP gauge
  // ---- shot 2 THE BRAIN COOLER (inside BEAN's head: HQ + the mouth garage) ----
  scientists: fr(W.scientists),      // 318: lands in OVERHEATED BRAIN HQ: heat shimmer, the operator sweating, the fan wheezing, the gauge in the red
  cooler: fr(W.cooler),              // 366: "a yawn is a brain COOLER" ...
  lever: 370,                        // 368-376: ... the operator SLAMS the big red "YAWN" lever (a clunk, a camera kick)
  ride1: 376,                        // 376-398 RIDE DOWN the blood pipes to the MOUTH GARAGE
  jaw: fr(W.jaw),                    // 396: "Your JAW stretches wide": the jaw garage doors crank open (398-417), the JAW CREW at the winch
  wide: fr(W.wide),                  // 417: the jaw at its WIDEST (a camera kick, the doors clang open)
  cool: fr(W.cool),                  // 436: "cool air rushes in": an ICY blast pours in through the teeth toward the camera (436-474), the palate radiator frosts
  ride2: 476,                        // 476-500 RIDE UP the blood pipes, chasing the bright fresh-blood front
  floods: fr(W.floods),              // 500: "floods": the fresh blood floods the HQ radiator, the BRAIN TEMP needle swings to COOL (LOOK hot -> cool 480-512)
  head: fr(W.head),                  // 513: "your head.": the operator melts into BLISS (513-528)
  cut: 528,                          // 528: THE ONE HARD CUT: back in the bus, BEAN mid-ENORMOUS-yawn
  // ---- shot 3 THE PEAK + SOCIAL (the bus) ----
  peakFace: fr(W.ahhh) - 1,          // 529: THE PEAK: the MEME face fully on ("Ahhh..." 530-546): the enormous brain-cooling yawn
  peakEnd: 552,                      // 548-556: the jaw snaps shut, a satisfied "ahh" smile (not meme)
  catching: fr(W.catching),          // 563: "And catching one?": BEAN, refreshed, a curious look at Mom
  copies: fr(W.copies),              // 608: "Your brain COPIES faces it cares about": the FACE COPIER thought-cloud (600-660), hearts on "cares" (633)
  family: fr(W.family),              // 699: Mom yawns (686-710) -> BEAN catches it BIG (700-724): CATCH-O-METER "FAMILY 100%"
  friends: fr(W.friends),            // 722: the FRIEND yawns (712-734) -> BEAN catches a medium one (729-745): "FRIENDS 60%"
  stop: 700,                         // 640-700: the bus slows into the BUS STOP (busAt.out -> 0); stopped 700-800
  strangers: fr(W.strangers),        // 761: the STRANGER at the stop outside BEAN's window yawns at him (748-772) -> BEAN: a pathetic mini-yawn (772-784): "STRANGERS 10%"
  blink: 788,                        // 788-800 the EYELID BLINK closes (BEAN gets sleepy); the cut to the room is hidden under the closed lids at 800
  // ---- shot 4 THE TURN + THE BUTTON (the room at dusk) ----
  turn: fr(W.now),                   // 800: THE TURN "Now the weird part.": the lids open (802-814) on the blue-hour living room: BEAN on the sofa, his DOG on its bed
  dogs: fr(W.dogs),                  // 832: "Dogs catch yawns too...": BEAN yawns at the dog (834-854) -> the dog yawns BACK (853-879)
  humans: fr(W.humans),              // 892: "from their humans.": BEAN points at himself, proud; a "HUMAN" tag
  owner: fr(W.owner),                // 937: "more from their OWNER": BEAN yawns (918-938) -> the dog yawns at once (936-958) (a big tick)
  stranger: fr(W.stranger),          // 953: "than a STRANGER": the courier at the window yawns at the dog (946-970) -> the dog: deadpan, nothing (a cross; a cricket)
  so: fr(W.so),                      // 987: "So...": BEAN turns to the camera, the camera pushes in (990-1012)
  yet: fr(W.yet),                    // 1030: "did you yawn yet?" (1014-1038): smug, leaning into the lens
  fail: 1042,                        // 1042-1076: ... he FAILS: a huge yawn fights its way out; the dog yawns too (1050); hold to 1080
} as const;

export const FLASHES: number[] = [BEAT.peakFace]; // the MEME punch (one decaying flash, no strobe)

export type Look = "room" | "bus" | "hot" | "cool" | "peak" | "dusk" | "button";
export type Place = "room" | "bus" | "head";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 320, look: "bus", place: "bus", light: "golden" },     // HOOK + CONTAGION (the golden bus): "Warning: this video will make you yawn. Seriously. Yawns are contagious." (0-164) BEAN + the sign + his demo yawn; travel down the aisle: "Seeing one, hearing one... even reading the word" (187-271) commuters B -> A -> C -> D; "can set yours off." (273-301) everyone yawns at us; the x-ray on BEAN's forehead; PORTAL 1
  { id: 2, a: 320, b: 528, look: "hot", place: "head", light: "golden" },  // THE BRAIN COOLER (inside BEAN's head): out of the BRAIN TEMP gauge: "Scientists think a yawn is a brain cooler." (318-380) overheated HQ, the YAWN lever; RIDE down: "Your jaw stretches wide, cool air rushes in," (390-472) the mouth garage; RIDE up: "and fresh blood floods your head." (475-523) HQ cools (LOOK hot -> cool), the operator's bliss
  { id: 3, a: 528, b: 800, look: "peak", place: "bus", light: "day" },     // THE PEAK (HARD CUT, the bus): "Ahhh..." (530-546) BEAN's ENORMOUS meme yawn (LOOK peak -> bus 552-574); SOCIAL: "And catching one? Your brain copies faces it cares about." (557-652); "You catch yawns most from family, then friends, and least from strangers." (662-781) Mom / the friend / the stranger at the stop; the EYELID BLINK (788-814)
  { id: 4, a: 800, b: 1080, look: "dusk", place: "room", light: "golden" }, // THE TURN + BUTTON (the living room at dusk): "Now the weird part. Dogs catch yawns too... from their humans. And more from their owner than a stranger." (800-968) BEAN, the dog, the courier at the window; "So... did you yawn yet?" (987-1038) BEAN leans into the lens ... and yawns (1042-1076)
];
/** dissolve lengths (frames) INTO shot id. 3 = the hard cut, 4 = the eyelid blink (a hard cut under the closed lids). */
export const XFADE: Record<number, number> = { 2: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hot", "cool", 480, 512, "head"],             // "and fresh blood floods your head": the overheated HQ (and the mouth) turn cool aqua
  ["peak", "bus", 552, 574, "bus"],              // the pop-art MEME light eases back to the golden bus after "Ahhh..."
  ["dusk", "button", 988, 1008, "room"],         // (qa) the button: a warm lamp key lifts BEAN's face + the room for "did you yawn yet?" (the brightest moment)
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump */
export const SUN_FROM: Record<number, number> = { 3: 1 };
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

// ---- EVERY YAWN IN THE FILM (one table: cast draws them, fx adds the "HAAWWN" lines, the sound agent cues them) ----
/** who yawns: BEAN, MOM, the FRIEND, commuters A-D, the bus extras (one chorus), the STRANGER (courier), the DOG */
export type Who = "bean" | "mom" | "friend" | "commA" | "commB" | "commC" | "commD" | "extras" | "stranger" | "dog";
/** [f0, f1, amp]: frames the yawn spans (in -> wide -> close) and how big (1 = full, 0.6 medium, 0.15 a pathetic mini). The
 *  PEAK (529-556) is NOT here: it is peakAt (the meme). */
export const YAWNS: Record<Who, [number, number, number][]> = {
  bean: [[140, 172, 1], [281, 303, 0.8], [700, 724, 1], [729, 745, 0.6], [772, 784, 0.15], [834, 854, 0.9], [918, 938, 0.9], [1042, 1076, 1]],
  mom: [[279, 301, 0.8], [686, 710, 1]],
  friend: [[280, 302, 0.8], [712, 734, 0.9]],
  commB: [[184, 206, 1], [279, 301, 0.8]],
  commA: [[199, 221, 1], [280, 302, 0.8]],
  commC: [[220, 242, 1], [281, 303, 0.8]],
  commD: [[262, 284, 1], [282, 304, 0.6]],
  extras: [[279, 303, 0.8]],
  stranger: [[748, 772, 1], [946, 970, 1]],
  dog: [[853, 879, 1], [936, 958, 1], [1050, 1076, 0.9]],
};
/** a yawn's openness at frame f: open (0..1 the mouth: inhale ramp over the first 40 %, held wide to 75 %, then closes),
 *  u (0..1 progress through that yawn, -1 when none), n (which yawn of the list, -1 none), amp */
export const yawnAt = (who: Who, f: number) => {
  const L = YAWNS[who];
  for (let n = 0; n < L.length; n++) {
    const [a, b, amp] = L[n];
    if (f >= a && f <= b) { const u = (f - a) / (b - a); return { open: amp * (u < 0.4 ? smooth(u / 0.4) : u < 0.75 ? 1 : 1 - smooth((u - 0.75) / 0.25)), u, n, amp }; }
  }
  return { open: 0, u: -1, n: -1, amp: 0 };
};

/** shot 1 the hook (the golden bus): warn (0..1 BEAN holds up the yellow hazard sign: up 0-6, down 90-100), point (0..1 he
 *  points at the viewer 56-92), lean (0..1 "Seriously.": leans to the lens, narrowed eyes 95-125), xray (0..1 the round
 *  x-ray circle on his FOREHEAD opens EXACTLY on XRAY_L = the portal 1 out face), heat (0..1 the gauge inside it in the red) */
export const hookAt = (id: number, t: number) => {
  if (id !== 1) return { warn: 0, point: 0, lean: 0, xray: 0, heat: 0 };
  return {
    warn: ramp(t, -0.01, T(6)) * (1 - ramp(t, T(90), T(10))), point: pulse(t, T(BEAT.you - 6), T(5), T(26), T(6)), lean: pulse(t, T(BEAT.seriously - 4), T(6), T(16), T(8)),
    xray: ramp(t, T(BEAT.xray), T(10)), heat: 1,
  };
};
/** shot 1 the contagion: who is LOOKING at whom (for eye-lines / sound waves; fx draws the dotted "seeing" line + the sound
 *  arcs): see (0..1 A watches B yawn 190-212), hear (0..1 C's ears perk at the HAAWWN behind him 212-232), read (0..1 D reads
 *  the "YAWN" headline 244-270), turn (0..1 EVERYONE turns to the camera for "yours" 276-284) */
export const chainAt = (id: number, t: number) => {
  if (id !== 1) return { see: 0, hear: 0, read: 0, turn: 0 };
  return { see: pulse(t, T(190), T(4), T(16), T(4)), hear: pulse(t, T(212), T(4), T(14), T(4)), read: pulse(t, T(244), T(5), T(20), T(4)), turn: ramp(t, T(276), T(8)) };
};
/** THE BUS (shots 1 + 3): drive (metres travelled: the outside street scrolls by it), out (metres: z offset to ADD to everything
 *  OUTSIDE that belongs to the BUS STOP (bench, pole, shelter, the STRANGER): > 0 = still ahead (+z, toward the front), 0 =
 *  aligned with BEAN's window (shot 3, stopped from 700)), speed (0..1 of full speed 6 m/s), brake (0..1 pulse: the stopping
 *  lurch 692-708: passengers rock forward), bob (metres: a gentle road bob for the camera, ~0 when stopped) */
const V_BUS = 6;
export const busAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) return { drive: V_BUS * t, out: 999, speed: 1, brake: 0, bob: 0.004 * Math.sin(t * 8.2) + 0.002 * Math.sin(t * 13.1) };
  if (id !== 3) return { drive: 0, out: 999, speed: 0, brake: 0, bob: 0 };
  const D = 60, s0 = BEAT.stop - D, r = Math.max(0, BEAT.stop - f) / FPS, Ds = D / FPS;
  const out = f >= BEAT.stop ? 0 : f >= s0 ? (V_BUS * r * r) / (2 * Ds) : (V_BUS * Ds) / 2 + V_BUS * (s0 - f) / FPS;
  const speed = f >= BEAT.stop ? 0 : f >= s0 ? (BEAT.stop - f) / D : 1;
  return { drive: 400 - out, out, speed, brake: pulse(t, T(BEAT.stop - 8), T(4), T(4), T(8)), bob: speed * (0.004 * Math.sin(t * 8.2) + 0.002 * Math.sin(t * 13.1)) };
};

/** shot 2 THE BRAIN COOLER (inside BEAN's head; global t): heat (0..1 HQ overheated: heat shimmer, sweat; cools 480-512),
 *  temp (the BRAIN TEMP gauge reading: +1 = HOT (red), -1 = COOL (blue); props turns the needle by it; a jitter while hot),
 *  sweat (0..1 the operator sweating + fanning herself), lever (0..1 the big red YAWN lever slammed down 368-376, back up
 *  470-482), fan (turns: the wheezing desk fan; it whirls happily once cool), jaw (0..1(+overshoot) the jaw garage doors:
 *  398-417 open to WIDE, held, close 466-500), air (0..1 the ICY air rush in through the teeth 434-476), frost (0..1 frost
 *  spreading on the palate radiator + the pipes, from 444), blood (0..1 the bright fresh-blood FRONT along body.ts pipeAt:
 *  474 (the palate) -> 500 (into the HQ radiator)), flood (0..1 the HQ radiator floods with it 498-512), bliss (0..1 the
 *  operator melts into bliss 510-528), memo (0..1 pulse: the "SCIENTISTS" memo pops out of the pneumatic tube 322-366) */
export const coolAt = (id: number, t: number) => {
  if (id !== 2) return { heat: 0, temp: 0, sweat: 0, lever: 0, fan: 0, jaw: 0, air: 0, frost: 0, blood: 0, flood: 0, bliss: 0, memo: 0 };
  const f = t * FPS, cool = ramp(t, T(480), T(32));
  return {
    heat: 1 - cool, temp: 1 - 2 * ramp(t, T(498), T(14)) + (1 - cool) * 0.06 * Math.sin(t * 17), sweat: 1 - ramp(t, T(496), T(16)), lever: ramp(t, T(368), T(6)) * (1 - ramp(t, T(470), T(12))),
    fan: 0.8 * t + 1.6 * ramp(t, T(500), T(20)) * Math.max(0, t - T(500)), jaw: f < 398 ? 0 : f < 417 ? smooth((f - 398) / 19) * 1.06 : f < 424 ? 1.06 - 0.06 * smooth((f - 417) / 7) : 1 - smooth((f - 466) / 34),
    air: pulse(t, T(BEAT.cool - 2), T(6), T(28), T(10)), frost: ramp(t, T(444), T(30)), blood: clamp01((f - 474) / 26), flood: ramp(t, T(498), T(14)), bliss: ramp(t, T(510), T(8)),
    memo: pulse(t, T(322), T(6), T(30), T(8)),
  };
};
/** shot 3 THE PEAK (the bus): meme (0..1 the MEME face: fully on at BEAT.peakFace, off 548-556), open (0..1 the ENORMOUS yawn's
 *  jaw: wide 529-546, snaps shut 548-554), suck (0..1 the suction: Mom's + the friend's hair, a hat, a newspaper pulled toward
 *  his mouth), steam (0..1 steam jets out of both his ears: the brain venting heat), buzz (0..1 sawtooth for two-drawing jitter),
 *  ahh (0..1 the satisfied after-smile 550-574) */
export const peakAt = (id: number, t: number) => {
  if (id !== 3) return { meme: 0, open: 0, suck: 0, steam: 0, buzz: 0, ahh: 0 };
  const f = t * FPS;
  return {
    meme: ramp(t, T(BEAT.peakFace) - 0.05, 0.05) * (1 - ramp(t, T(548), T(8))), open: ramp(t, T(BEAT.cut), T(3)) * (1 - ramp(t, T(548), T(6))),
    suck: pulse(t, T(BEAT.peakFace), T(4), T(14), T(6)), steam: pulse(t, T(BEAT.peakFace + 2), T(4), T(12), T(8)), buzz: (f % 4) / 4, ahh: pulse(t, T(550), T(4), T(14), T(6)),
  };
};
/** shot 3 SOCIAL (the bus): copy (0..1 the FACE COPIER thought-cloud over BEAN 600-660: a tiny operator copying faces),
 *  cares (0..1 hearts on the copies on "cares" 630-660), meter (the CATCH-O-METER fx: which line is on: "family" (696-718)
 *  | "friends" (719-745) | "strangers" (756-790) | ""), v (its fill 0..1: 100 % / 60 % / 10 %), k (0..1 its envelope),
 *  look (BEAN's eye-line: "mom" | "friend" | "stranger" | "us") */
export type Meter = "" | "family" | "friends" | "strangers";
export const socialAt = (id: number, t: number): { copy: number; cares: number; meter: Meter; v: number; k: number; look: "mom" | "friend" | "stranger" | "us" } => {
  if (id !== 3) return { copy: 0, cares: 0, meter: "", v: 0, k: 0, look: "us" };
  const f = t * FPS;
  const m: Meter = f >= 696 && f < 718 ? "family" : f >= 719 && f < 745 ? "friends" : f >= 756 && f < 790 ? "strangers" : "";
  const k = m === "family" ? pulse(t, T(696), T(4), T(14), T(4)) : m === "friends" ? pulse(t, T(719), T(4), T(18), T(4)) : m === "strangers" ? pulse(t, T(756), T(4), T(26), T(4)) : 0;
  const v = m === "family" ? ramp(t, T(702), T(8)) : m === "friends" ? 0.6 * ramp(t, T(731), T(8)) : m === "strangers" ? 0.1 * ramp(t, T(774), T(6)) : 0;
  return { copy: pulse(t, T(600), T(6), T(48), T(6)), cares: pulse(t, T(630), T(5), T(22), T(6)), meter: m, v, k, look: f < 560 ? "us" : f < 712 ? "mom" : f < 745 ? "friend" : f < 790 ? "stranger" : "us" };
};
/** shot 4 THE DOG (the room at dusk): awake (0..1 the dog lifts its head on its bed 806-818), look (-1 at BEAN .. +1 at the
 *  window / the stranger), stare (0..1 deadpan, unimpressed at the stranger 960-986), wag (0..1 tail wag), tag (the floating
 *  tag fx: "HUMAN" 888-914 | "OWNER" 918-945 | "STRANGER" 948-986 | ""), mark (+1 a big tick 944-962 | -1 a cross 966-988 | 0) */
export type DogTag = "" | "HUMAN" | "OWNER" | "STRANGER";
export const dogAt = (id: number, t: number): { awake: number; look: number; stare: number; wag: number; tag: DogTag; mark: number } => {
  if (id !== 4) return { awake: 0, look: 0, stare: 0, wag: 0, tag: "", mark: 0 };
  const f = t * FPS;
  // (qa) the dog's owner-yawn (936-958, its "yip!" ~955 is in the mix) stays aimed at BEAN; only THEN it turns to the courier and
  // goes deadpan: it must never read as "the dog catches the stranger's yawn"
  const tag: DogTag = f >= 888 && f < 914 ? "HUMAN" : f >= 918 && f < 945 ? "OWNER" : f >= 953 && f < 986 ? "STRANGER" : "";
  return {
    awake: ramp(t, T(806), T(12)), look: f < 957 ? -1 : f < 964 ? -1 + 2 * smooth((f - 957) / 7) : f < 990 ? 1 : 1 - 2 * smooth((f - 990) / 10),
    stare: ramp(t, T(960), T(5)) * (1 - ramp(t, T(986), T(6))), wag: Math.min(1, pulse(t, T(884), T(4), T(26), T(6)) + pulse(t, T(958), T(3), 0, T(3))),
    tag, mark: f >= 940 && f < 954 ? 1 : f >= 966 && f < 988 ? -1 : 0,
  };
};
/** shot 4 THE BUTTON: turn (0..1 BEAN turns from the dog to the camera 987-999), lean (0..1 leans into the lens 996-1014,
 *  eases back a little 1050-1066), smug (0..1 "did you yawn yet?" 1012-1044: eyebrow up, smirk), fight (0..1 pulse: the yawn
 *  fighting its way out 1034-1046 (cheeks puff, lips pressed) before it wins: YAWNS.bean [1042, 1076]) */
export const endAt = (id: number, t: number) => {
  if (id !== 4) return { turn: 0, lean: 0, smug: 0, fight: 0 };
  return { turn: ramp(t, T(BEAT.so), T(12)), lean: ramp(t, T(996), T(18)) * (1 - 0.6 * ramp(t, T(1050), T(16))), smug: ramp(t, T(1012), T(5)) * (1 - ramp(t, T(1038), T(6))), fight: pulse(t, T(1034), T(4), T(4), T(4)) };
};
/** the EYELID BLINK WIPE (global frame f; Yawn.tsx draws fx_vision.tsx BlinkWipe): lids (0..1 how closed: 0 open, 1 the frame
 *  fully covered by the two lids, lashes meeting at the middle): a heavy sleepy droop 788-796 (to 0.55), shut by 800 (the hard
 *  cut to the room happens under the closed lids: 800 + 801 fully black-lidded), open again 802-814 */
export const blinkAt = (f: number) => {
  if (f < BEAT.blink || f > 814) return { lids: 0 };
  if (f < 796) return { lids: 0.55 * smooth((f - BEAT.blink) / 6) };
  if (f <= 801) return { lids: Math.min(1, 0.55 + 0.45 * smooth((f - 796) / 4)) };
  return { lids: 1 - smooth((f - 801) / 13) };
};
/** the full-frame CHILL overlay (global frame f; fx_vision.tsx ChillOverlay): chill (0..1 frosty wind streaks + a frost vignette
 *  creeping in from the frame EDGES (the face zone clear): the icy air blast 432-478 and the peak yawn 528-556), ang (radians:
 *  the swirl's rotation) */
export const chillAt = (f: number) => {
  if (f >= 432 && f < 480) return { chill: 0.7 * smooth((f - 432) / 6) * (1 - smooth((f - 466) / 12)), ang: (f - 432) * 0.05 };
  if (f >= BEAT.cut && f < 560) return { chill: 0.85 * smooth((f - BEAT.cut + 1) / 3) * (1 - smooth((f - 544) / 12)), ang: (f - BEAT.cut) * -0.09 };
  return { chill: 0, ang: 0 };
};

// ---------------- contract points (local to their place) ----------------
/** THE BUS (local to BUS): a seat point (the passenger card's SEAT line: seat top centre) by column (-2 left window, -1 left
 *  aisle, +1 right aisle, +2 right window) and row (0 = nearest the cameras at z 0, rows every 0.95 m toward the rear) */
export const SEAT_Y = 0.46;
export const ROW_DZ = 0.95;
export const busSeat = (col: -2 | -1 | 1 | 2, row: number): V3 => [Math.sign(col) * (Math.abs(col) === 2 ? 0.9 : 0.5), SEAT_Y, -ROW_DZ * row];
/** BEAN (row 0 right window) + his seated head centre (0.83 above the seat) + the round x-ray circle on his FOREHEAD (portal
 *  1 out face, XRAY_D across, facing +z); MOM beside him (row 0 right aisle, 3 cm forward so the two cards never z-fight); the
 *  FRIEND across the aisle (row 0 left aisle); the contagion commuters: B (row 2 left window: yawns first), A (row 2 right
 *  aisle: SEES B across the aisle), C (row 1 left window: in front of B, HEARS him), D (row 3 left aisle: READS the word);
 *  EXTRAS (a granny asleep on the rear bench, a suit, a kid, a plant lady: cast picks) */
export const BEAN_SEAT_L: V3 = busSeat(2, 0);
export const HEAD_L: V3 = [BEAN_SEAT_L[0], BEAN_SEAT_L[1] + 0.83, BEAN_SEAT_L[2] + 0.02];
export const XRAY_L: V3 = [HEAD_L[0], HEAD_L[1] + 0.13, HEAD_L[2] + 0.04];
export const XRAY_D = 0.2;
export const MOM_SEAT_L: V3 = [0.5, SEAT_Y, -0.04];   // (cam) 4 cm BEHIND BEAN's cards: BEAN (the hero) overlaps her, never the reverse
export const FRIEND_SEAT_L: V3 = busSeat(-1, 0);
// (cam) the contagion LINE-UP: all four in ROW 4 (B | C | aisle | A | D) so ONE locked frame from the aisle (behind row 0)
// reads the whole chain: B yawns (window), A SEES it across the aisle, C (beside B, perking the ear nearest him) HEARS it, D READS it
export const COMM_L: Record<"A" | "B" | "C" | "D", V3> = { A: busSeat(1, 4), B: busSeat(-2, 4), C: busSeat(-1, 4), D: busSeat(2, 4) };
export const EXTRAS_L: V3[] = [busSeat(1, 6), busSeat(-2, 6), busSeat(2, 7), [0, SEAT_Y + 0.12, -8.2]];
/** the BUS STOP outside the RIGHT windows when the bus is stopped (busAt.out = 0; add [0, 0, busAt.out] while it arrives):
 *  the pavement top y (the bus floor is y 0), the STRANGER's soles (standing at the stop, facing BEAN's window: his face
 *  ~1.45 m up reads through it), the stop's pole (sets; + a bench + shelter) */
export const PAVE_Y = -0.28;
export const STRANGER_STOP_L: V3 = [2.15, PAVE_Y, -0.25];
export const STOP_POLE_L: V3 = [2.0, PAVE_Y, 0.9];
/** HEAD (local to HEAD): THE MOUTH GARAGE (MOUTHD: seen from the throat side looking -z toward the teeth): the bite line
 *  centre on the far wall (the teeth meet here, closed), the opening's width, the lower jaw's hinge (an x-axis through
 *  JAWHINGE_L: the lower jaw + the tongue tilt DOWN about it), its max drop, the upper "roll-up door" lift; the tongue top;
 *  the PALATE RADIATOR plane (y); the JAW CREW worker's soles at the winch; the BLOOD PIPES riser (x, z, bottom/top y: from
 *  the palate radiator up the right side through the skull band into HQ's right wall at PIPE_Y1) */
export const JAW_L: V3 = [0, 2.6, -4.2];
export const JAW_W = 4.0;
export const JAWHINGE_L: V3 = [0, 1.0, -0.4];
export const JAW_DROP = 0.42;      // radians at coolAt.jaw 1 (the lower teeth fall from y 2.6 to ~1.1)
export const JAW_LIFT = 1.3;       // metres the upper teeth door rolls up at jaw 1 (2.6 -> 3.9)
export const TONGUE_L: V3 = [0, 1.05, -2.2];
export const PALATE_Y = 4.35;
export const CREW_L: V3 = [-1.95, 1.0, -2.9];   // (cam) 0.3 m in: inside the C2jaw frame (the winch housing follows it)
export const PIPE_X = 2.6, PIPE_Z = -1.6, PIPE_Y0 = 4.35, PIPE_Y1 = 8.4;
/** BRAIN HQ (HEAD, top floor; dizzy's room): floor y, back wall face z; the operator's soles (standing behind the desk); the
 *  desk (front-centre on the floor, top 0.8 up); the big red YAWN LEVER (its pivot on the desk top, right); the desk FAN
 *  (left); the EYES screen (centre, size, facing +z: what BEAN sees, the bus); the round BRAIN TEMP gauge (centre, diameter,
 *  facing +z: portal 1 OUT face); the HQ RADIATOR (centre, size: on the back wall, the blood pipes feed it from the right-wall
 *  hole); the TEMP chart monitor; the pneumatic MEMO tube mouth (the "SCIENTISTS" memo pops out of it) */
export const HQ_FLOOR = 7.6, HQ_BACK = -2.1;
export const OPERATOR_L: V3 = [0, 7.6, -1.55];
export const DESK_L: V3 = [0, 7.6, -1.05];
export const DESK_TOP = 0.8;
export const LEVER_L: V3 = [0.86, 8.4, -0.98];   // (qa) further right: the red ball never sits on the operator's face (C2hq / C2rad)
export const FAN_L: V3 = [-0.62, 8.4, -1.02];
export const EYES_L: V3 = [-0.35, 9.5, -2.08];
export const EYES_W = 1.5, EYES_H = 0.84;
export const THERMO_L: V3 = [1.3, 9.55, -2.06];
export const THERMO_D = 0.62;
export const RAD_L: V3 = [1.72, 8.55, -2.02];
export const RAD_W = 1.0, RAD_H = 0.95;
export const CHART_L: V3 = [-1.75, 9.35, -2.07];
export const CHART_W = 0.62, CHART_H = 0.44;
export const MEMO_L: V3 = [-1.45, 8.9, -1.6];
/** THE ROOM (local to ROOM, shot 4 at dusk): BEAN's seat on the sofa (his card's seat line; head 0.83 above), the DOG on its
 *  round bed on the rug (the dog's belly/soles centre, facing +z; the bed is props, DOGBED_R across), the STRANGER (the
 *  courier) outside the window (soles; his face ~1.45 m up behind the glass), the TV */
export const BEAN_SOFA_L: V3 = [0.42, 0.42, -1.42];
export const DOG_L: V3 = [-0.2, 0.0, -0.5];
export const DOGBED_R = 0.38;
export const STRANGER_WIN_L: V3 = [-0.6, 0.0, -2.45];
export const TV_L: V3 = [1.45, 0.62, -0.45];   // (cam) moved right, out of the way: at (0.6, -0.32) it hid BEAN on the sofa
export const TV_N: V3 = [-0.6, 0, 0.8];
/** the TV screen's basis: r = screen right, u = up, n = TV_N */
export const TV_R: V3 = [TV_N[2], 0, -TV_N[0]];

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ro = at(ROOM), Bo = at(BUS), Ho = at(HEAD);
// RULE 2: every move is a glide (CAMS) or a RIDE that LANDS before its key word. Key-word frames: warning 0 | you 62 yawn 67
// | seriously 99 | contagious 142 | seeing 187 one 198 | hearing 209 | reading 253 word 265 | yours 283 | scientists 318 |
// cooler 366 | jaw 396 wide 417 | cool 436 | blood 491 floods 500 head 513 | AHHH 530 (PEAK) | catching 563 | copies 608
// cares 633 | family 699 | friends 722 | strangers 761 | now 800 (THE TURN) | dogs 832 | humans 892 | owner 937 | stranger
// 953 | so 987 | yet 1030.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a flat face that continues, across the dissolve, as a push toward a matching face in the
// next place (same normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on
// every frame of the dissolve). See headrush/story.ts.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; f1: number; kEnd: number; fov: number; u0: V3; dir: V3; out: Face; inn: Face };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, f1: number, kEnd: number, rest: CK, out: Face, inn: Face): Portal => ({
  f0, f1, kEnd, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB([rest.look[0] - rest.pos[0], rest.look[1] - rest.pos[1], rest.look[2] - rest.pos[2]], out.b),
});
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], d = ofB(Q.u0, o.b), v = ofB(Q.dir, o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
/** (cam) an EXPONENTIAL dolly (constant zoom rate, eased in/out): the face fills the frame long before the dissolve */
const portalK = (Q: Portal, f: number) => Math.pow(Q.kEnd, glide((f - Q.f0) / (Q.f1 - Q.f0)));
// ---- shot 1: the hook + the contagion (the bus; cameras in the aisle, looking -z toward the rear) ----
// (cam) every long move is a RIDE through a high waypoint OVER row 0 (Mom + the friend sit at z 0 on either side of the aisle:
// the camera never passes within 0.7 m of a face and they are out of frame while it is near), and the hook -> portal is ONE
// continuous dolly: the "yours" framing IS the portal's rest pose (no swing).
const C1hook = (f: number, d = 0) => K(f, Bo(0.66, 1.3, 2.3 - 0.05 * d), Bo(0.72, 1.2, 0.0), 48);                   // BEAN (+ the sign above him) and Mom behind his shoulder: "Warning: this video will make you yawn." (0-90)
const C1close = (f: number, d = 0) => K(f, Bo(0.89, 1.33, 0.86 - 0.04 * d), Bo(0.9, 1.29, 0.0), 46);                // "Seriously." (99): BEAN's face, close
const C1yawn = (f: number, d = 0) => K(f, Bo(0.7, 1.3, 1.85 - 0.05 * d), Bo(0.75, 1.17, 0.0), 48);                  // "Yawns are contagious." (126-172): his demo yawn
const C1chain = (f: number, d = 0) => K(f, Bo(-0.02, 1.52, -0.1 - 0.06 * d), Bo(0.0, 1.22, -3.8), 60);           // (qa) lower + nearer (from the aisle just behind row 0, at eye height): faces bigger, fewer empty seat backs. The ROW-4 LINE-UP (C | B | A | D), from the aisle just BEHIND row 0, high: B yawns, A sees, C hears (184-246)
const C1read = (f: number, d = 0) => K(f, Bo(0.48, 1.6, -1.85 - 0.05 * d), Bo(1.06, 1.3, -3.8), 40);              // D reads the "YAWN" headline + yawns on "word" (252-268)
const C1yours = (f: number) => K(f, Bo(0.5, 1.48, 2.45), Bo(...XRAY_L), 50);                                       // BEAN + Mom yawn at us (288-294): the PORTAL 1 rest pose (the x-ray dead centre)
const C1aisle = (f: number, d = 0) => K(f, Bo(-0.07, 2.12, 0.62 - 0.06 * d), Bo(0.0, 1.42, -4.5), 54);             // (qa) high just in front of row 0 (Mom + the friend below the frame), down the aisle: the WHOLE BUS yawns at us (278-284: "can set YOURS off")                                      // the bus yawns AT US, BEAN + Mom in front (282-286): the PORTAL 1 rest pose (the x-ray dead centre)
const PORTAL1 = mkPortal(BEAT.portal1, 326, 0.04, C1yours(BEAT.portal1), { id: 1, c: Bo(...XRAY_L), w: XRAY_D, b: FRONT }, { id: 2, c: Ho(...THERMO_L), w: THERMO_D, b: FRONT });
const RIDE1a: Path = { k: [C1yawn(170, 1), K(175, Bo(0.02, 1.5, 2.25), Bo(0.0, 1.35, -3.0), 56), K(180, Bo(-0.08, 2.02, 0.95), Bo(-0.1, 1.5, -3.4), 56), C1chain(186)], rest: [true, true] };   // (qa) slide ACROSS first at a distance (Mom passes at the hook's size), then up + down the aisle: Mom + the friend leave the frame sideways before the lens nears them   // crane up and OVER row 0 down the aisle: lands for "Seeing" (187)
const RIDE1b: Path = { k: [C1read(266, 1), K(272, Bo(0.25, 1.95, -0.75), Bo(0.25, 1.4, -4.0), 50), C1aisle(278)], rest: [true, true] };      // (qa) back up the aisle to the high row-0 view: lands for "yours" (283); then back onto BEAN + Mom (284-291: the x-ray opens 286), the portal push from 296 (the whoosh)      // back up and over row 0 to the front: lands for "yours" (283)
const RIDE1c: Path = { k: [C1aisle(284, 1), K(288, Bo(0.3, 1.72, 1.95), Bo(0.72, 1.36, 0.0), 51), C1yours(291)], rest: [true, true] };   // (qa) zip back over Mom onto BEAN + Mom (the x-ray opens 286)
// ---- shot 2: inside BEAN's head (one place; cameras OUTSIDE the open front, looking -z; RIDEs along the blood pipes) ----
const C2hq = (f: number, d = 0) => K(f, Ho(0.3, 9.05, 3.25 - 0.08 * d), Ho(0.3, 8.97, -1.6), 54);                   // overheated BRAIN HQ: operator, desk, lever, fan, gauge, radiator: "Scientists think a yawn is a brain cooler" (318-380)
const C2jaw = (f: number, d = 0) => K(f, Ho(-0.25, 2.55, 4.55 - 0.1 * d), Ho(-0.25, 2.35, -4.2), 54);               // the MOUTH GARAGE through the teeth + the JAW CREW at his winch (left): "jaw stretches wide" (396-430), "cool air rushes in" (436-472)
const C2rad = (f: number, d = 0) => K(f, Ho(1.0, 8.95, 2.25 - 0.06 * d), Ho(0.98, 8.85, -1.8), 52);                   // HQ again, nearer the radiator + gauge + operator: "floods your head" (500-528)
// (qa) out of the gauge: straight back along the wall (high, at the gauge's x) THEN over to the C2hq framing: never through the desk, the lever or the operator
const RIDE2o: Path = { k: [portalPose(PORTAL1, "inn", PORTAL1.kEnd, 326), K(336, Ho(1.22, 9.6, 0.3), Ho(1.0, 9.56, -2.0), 54), C2hq(348)], rest: [true, true] };
const RIDE2a: Path = { k: [C2hq(376, 1), K(387, Ho(1.6, 6.0, 4.3), Ho(2.1, 5.6, -1.6), 52), C2jaw(398)], rest: [true, true] };              // HQ -> mouth, down the blood pipes: lands for "jaw" (396-398)
const RIDE2b: Path = { k: [C2jaw(476, 1), K(488, Ho(1.6, 6.2, 4.3), Ho(2.2, 6.6, -1.6), 52), C2rad(500)], rest: [true, true] };              // mouth -> HQ, chasing the fresh blood: lands for "floods" (500)
// ---- shot 3: the peak + social (the bus) ----
const C3peak = (f: number, d = 0) => K(f, Bo(0.75, 1.2, 2.75 - 0.08 * d), Bo(0.82, 1.15, 0.0), 50);                  // "Ahhh..." (530-546): BEAN's ENORMOUS yawn (the dropped jaw + the burst above in frame) + Mom beside him
const C3social = (f: number, d = 0) => K(f, Bo(0.66, 1.3, 2.05 - 0.05 * d), Bo(0.72, 1.2, 0.0), 48);                // "copies faces it cares about" (594-661) + "family" (699)
const C3friend = (f: number, d = 0) => K(f, Bo(0.2, 1.36, 2.72 - 0.04 * d), Bo(0.2, 1.17, 0.0), 66);                  // the friend across the aisle + Mom + BEAN: "then friends" (722)
const C3stop = (f: number, d = 0) => K(f, Bo(0.05, 1.38, 1.9 - 0.03 * d), Bo(1.25, 1.2, -0.18), 62);   // (qa) further back + wider: BEAN's whole face in frame (was cropped by the left edge)                // across BEAN to his window + the stranger at the stop: "least from strangers" (761)
// ---- shot 4: the turn + the button (the room at dusk) ----
const C4wide = (f: number, d = 0) => K(f, Ro(0.05, 1.0, 2.1 - 0.05 * d), Ro(0.0, 0.82, -1.3), 50);                   // the lids open: BEAN on the sofa, the dog on its bed: "Now the weird part." (800-831)
const C4dog = (f: number, d = 0) => K(f, Ro(0.1, 0.9, 1.65 - 0.05 * d), Ro(0.1, 0.78, -0.9), 48);                    // BEAN + the dog: "Dogs catch yawns too... from their humans." (832-914)
const C4win = (f: number, d = 0) => K(f, Ro(-0.05, 1.02, 1.95 - 0.04 * d), Ro(-0.1, 0.95, -1.5), 52);               // + the courier at the window: "more from their owner than a stranger" (915-986)
const C4lean = (f: number, d = 0) => K(f, Ro(0.46, 1.32, 0.12 - 0.03 * d), Ro(0.42, 1.12, -1.2), 51);   // (qa) higher: looks down on BEAN, the dog stays out of the lens                 // "So... did you yawn yet?" (987-1038): BEAN leans into the lens
const C4end = (f: number, d = 0) => K(f, Ro(0.06, 0.95, 1.5 - 0.03 * d), Ro(0.1, 0.82, -1.0), 54);                   // he fails: a huge yawn, the dog yawns too (1042-1080)
// (qa) the push-in to the button + the pull-back: through HIGH waypoints, so the dog's head never looms in the lens
const RIDE4a: Path = { k: [C4win(988, 1), K(999, Ro(0.52, 1.36, 1.05), Ro(0.46, 1.1, -1.25), 51), C4lean(1010)], rest: [true, true] };
const RIDE4b: Path = { k: [C4lean(1044, 1), K(1053, Ro(0.24, 1.3, 1.3), Ro(0.22, 0.98, -1.1), 53), C4end(1062)], rest: [true, true] };
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(86, 1), C1close(97), C1close(124, 1), C1yawn(136), C1yawn(170, 1), C1chain(186), C1chain(242, 1), C1read(254), C1read(266, 1), C1aisle(278), C1aisle(284, 1), C1yours(291)],
  2: [portalPose(PORTAL1, "inn", PORTAL1.kEnd, 326), C2hq(348), C2hq(376, 1), C2jaw(398), C2jaw(476, 1), C2rad(500), C2rad(528, 1)],
  // (qa) 20-frame glides (were 10-12 frame whips): still on "family" 699, lands for "friends" 722 and "strangers" 761
  3: [C3peak(BEAT.cut), C3peak(560, 1), C3social(574), C3social(701, 1), C3friend(721), C3friend(737, 1), C3stop(758), C3stop(800, 1)],
  // (qa) still on "So..." (987), push in 988-1010 (a RIDE over the dog), hold the lean through the fight, pull back 1044-1062
  4: [C4wide(800), C4wide(826, 1), C4dog(836), C4dog(912, 1), C4win(924), C4win(988, 1), C4lean(1010), C4lean(1044, 1), C4end(1062), C4end(1080, 1)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their
 *  end keys): over row 0 into the aisle and back (shot 1); down / up the blood pipes between BRAIN HQ and the mouth (shot 2) */
export const RIDE: Record<number, Path[]> = { 1: [RIDE1a, RIDE1b, RIDE1c], 2: [RIDE2o, RIDE2a, RIDE2b], 4: [RIDE4a, RIDE4b] };
/** per shot: the portal pushes (used from their f0 / through the dissolve) */
const PORTALS: Portal[] = [PORTAL1];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.lever + 2, 0.01], [BEAT.wide, 0.014], [BEAT.cool, 0.01], [BEAT.peakFace, 0.02], [BEAT.stop, 0.006]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1];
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
  // the BUS rides the road: a gentle bob (none in the portal push, none once stopped)
  if (SHOTS[id - 1].place === "bus" && !R) { const b = busAt(id, f / FPS).bob * (id === 1 ? 1 - smooth((f - 270) / 14) : 1); /* (cam) faded out before the portal dolly: no step at 286 */ c.pos = [c.pos[0], c.pos[1] + b, c.pos[2]]; c.look = [c.look[0], c.look[1] + b, c.look[2]]; }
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
