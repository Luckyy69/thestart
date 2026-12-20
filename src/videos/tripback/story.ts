// "Tripback" (THE RETURN TRIP EFFECT: the trip home always FEELS shorter. Same road, same distance, same speed, but it flies by. THE TWIST:
// on the way there your brain GUESSED it would be quick and it wasn't, so on the way back it BRACES for a long drive, and you're home before
// you know it. Your clock never changed; your GUESS did (van de Ven, Rijswijk & Roy 2011, "The return trip effect: Why the return trip often
// seems to take less time", Psychonomic Bulletin & Review). Ends with a direct question: "Have you noticed this? Tell me below."): Bean Stories
// short, timed to ~/tripback-short/voice/words.json (67 words, the last word "below." ends 23.45 s = frame 704; voice.wav 23.60 s; the 0.8 s
// pause is already in the voice before "Now the weird part" ("by." ends 192 -> "Now" 235)).
// TOTAL 739 frames (24.633 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, the little round car pulls out of the round
// driveway at HOME and onto the winding road, the camera rises and swings back to the roadside = frame 0's WHOOSH). The mix is exactly
// MIX_SAMPLES = 1182400 samples at 48 kHz (= TOTAL x 1600).
//
// THE NEW FORMAT (after "Eyetwitch", "Lemon", "Step" and "Tongue"; it must NOT look like the cafe, the market, the hillside stairway or the
// bookshop): a NEW place: a WINDING COUNTRY ROAD through ROLLING HILLS of LAVENDER and SUNFLOWER fields at golden hour; BEAN drives a TINY
// ROUND cartoon CAR (open top, rounded, bubbly, no logos), PAL in the passenger seat; a little round farmhouse "HOME" (+ a round driveway and
// a round MAILBOX) at one end of the road; round trees, round hay bales, a windmill with chunky round-tipped sails, THE LOW SUN DISC over the
// western hills, long shadows, blue shade, haze. NO cacti, no poles near hips, no road signs on poles (a big round rock with a painted arrow
// is the only "sign"). A PUNCHY first 3 s (motion from frame 0: the car WHOOSHES past the low roadside camera, hair blowing, a round dust
// trail), NO FOLLOW SIGN, a COMMENT-BUBBLE ending ("NOTICED / THIS?" + a DRAWN round car icon, "TELL ME" + a bouncing round chevron).
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Tripback.tsx): "THE TRIP HOME / IS SHORTER" ("SHORTER" yellow). FULLY VISIBLE ON
//   FRAME 0 (no fade-in), two lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; SHORTER punches
//   ON "shorter" 36 (HOOK_PULSE, pulseBounce). In C1hook every face, the car + THE SUN DISC sit BELOW HOOK_CLEAR_Y. Captions OFF 0-60.
// 2 SHORT: 24.6 s, 5 shots, 4 HARD cuts (63 "Same" (THE SAME BEND), 155 "But" (IT FLIES BY + THE CLOUD), 284 "On" (THE PEAK: THE
//   GUESS-O-METER), 615 "Have" (THE QUESTION)), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("The trip home always feels shorter."), the proof ("Same road. Same distance. Same speed. But it just
//   flies by."), ONE twist ("Now the weird part. On the way there, your brain guessed it would be quick... and it wasn't. So on the way back,
//   it braces for a long drive... and you're home before you know it. Your clock never changed. Your guess did."), the question ("Have you
//   noticed this? Tell me below.").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("feels shorter" 28-36, "same road / distance / speed" 63-130, "flies
//   by" 169-179, "guessed it would be quick" 323-341, "and it wasn't" 364-367, "braces for a long drive" 437-463, "home before you know it"
//   508-531, "clock never changed" 552-566, "your guess did" 593-601, "noticed this" 640-649, "tell me below" 680-690). A camera RIDING with
//   the car (car-local keys: CK.rp / CK.rl) counts as STILL (the car + the characters hold still in frame while the world flows past). Glides
//   >= 16 frames, eased, never a whip, never through a prop / character. THE LOOP: 739 flows into 0 (no cut).
// 3 LIGHT golden hour on THE COUNTRY ROAD: "golden" (THE LOW SUN DISC over the western hills, long warm shadows across the road, cool BLUE
//   shade, warm haze over the fields) -> "Now the weird part" 235 (C3ride, THE CAUSE IN FRAME): a big round fluffy CLOUD drifts over THE SUN
//   DISC (cloudAt: we SEE it cover the disc 236-252), the fields go a cool BLUE-VIOLET ("golden" -> "cloud" 238-258) and the car's round
//   HEADLIGHTS pop on (headlightsAt: click ON 241; bright, never dark) -> "cloud" through the outward meme -> the cloud drifts OFF again for the
//   return home (cloudAt 492-510: the disc reappears) and gold floods back ("cloud" -> "golden" 496-518), the headlights click OFF at home
//   (516) -> golden through the question + THE LOOP = frame 0.
// 4 FACES one feeling per line (frame 0: BEAN beaming into the wind, hair blowing // the SAME bend: cheerful driving // it FLIES BY: thrilled,
//   hair streaming // the cloud: both look up // the meme: BEAN curious up at the bubble, then BORED + drooping on the long way there, then
//   SQUINTING + gripping the wheel for the brace, then SURPRISED at home (eyes pop), then thoughtful // the sheepish grin into the lens: have
//   you noticed this?). PAL is DEADPAN through the whole meme, slowly unwrapping one round snack.
//   THE MEME ONLY at the peak (284-615): "THE GUESS-O-METER" (thoughtAt / brainAt / meterAt / braceAt / homeAt / mailboxAt / clockAt /
//   shrugAt / palSnackAt): a round THOUGHT BUBBLE above BEAN shows THE BRAIN (a round cute pink-orange brain blob with folds, a tiny round
//   DRIVING CAP, short round arms, four-lobe palms) holding a round "GUESS-O-METER" dial (a round gauge; the needle = a fat ROUNDED WEDGE, never
//   a stick). OUTWARD (284-367): the needle sits on a tiny "QUICK?" (smug brain) while a TRIP MAP in the bubble shows a HUGE winding road; the
//   needle DROOPS, "NOPE" (364-367) with the brain's cheeks puffing. RETURN (399-531): the car swoops round (a U-turn 399-423), the brain CRANKS
//   the needle all the way to "LONG DRIVE" (437-463: ratchet clicks) and BRACES (eyes squeezed, holding on 449-506); the car ZIPS round ONE
//   bend and is suddenly at HOME (508) with the round mailbox's "boing"; the brain opens ONE eye, baffled: "HOME!" (508-531). "YOUR GUESS"
//   (593-601): the brain SHRUGS with open palms while ONE round CLOCK icon floating beside the bubble ticks exactly the same as before ("your
//   clock never changed" 552-566: it shakes its round face "no change"). NEW vs every earlier short (checked src/videos/*: no road trip, no
//   car, no gauge / dial meme, no U-turn, no mailbox; brains with hats exist (step's hard hat, lemon's hologram): keep this brain distinct =
//   a DRIVING CAP + THE DIAL, no glasses, no scroll).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES; a sunny look: a TEAL long-sleeved knit with
// cream cuffs) DRIVING; PAL (curly black hair, a CORAL long-sleeved shirt) in the passenger seat with ONE round snack (a round wrapped bun:
// a disc, never a stick) held in ONE fist at his shoulder side; THE BRAIN (round, pink-orange, a tiny round driving cap). Never tall capsules.
// No FOLLOW sign in this short.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps or thumb nubs on fists, no raised lone mitten, no claws; blends included; every arm turn through
// edge-on uses safeTurn / shortest-path blends). OPEN four-lobe palms (the bump-free mitten) / smooth fists only. Arms SHORT, BENT, SLEEVED.
// BEAN DRIVES with ONE smooth fist ON TOP of the fat round STEERING WHEEL's rim (clearly gripping it), the other arm resting bent on the car
// DOOR; NEVER two fists / mittens side by side at chest height. PAL: arms resting on the door, or holding his round snack with ONE fist at his
// shoulder side. No hand at the face. No pointing, no waving lone mitten (a wave = an open four-lobe palm at shoulder height, short + bent,
// ONLY together with the other hand visible on the wheel). Hands never in front of the lower belly / hips / crotch: in the car THE DOOR hides
// everything below the chest (the laps, the legs: LEGS NEVER SHOWN). NOTHING stick-, knob- or tube-shaped at belly / hip height (no gear stick,
// no antenna, no exhaust pipe, no poles). THE CAR: tiny, round, bubbly, open-top, cute round headlights with NO faces, no exhaust pipe, no
// antenna, no gear stick visible, nothing tube-like; seen mostly from the front 3/4 + side. NO TONGUE. NO OPEN MOUTH showing its inside. No
// tube / worm fx, NO bar / line speed ticks (speed = ROUND dust puffs behind the wheels + soft ARCS). No hoses, cables, ropes. No tall pink
// capsules. No smoking / alcohol / drinks. No brands / logos / readable text in the world. No character directly behind another's hips.
// Faces fully in frame (through glides too); labels never over a face; max label width ~0.86 of the frame (stack lines). Labels >= 6 % of
// the frame height, SETTLED on their key word. Slates / labels appear only after the camera LANDS. Watermark + captions + hook text on
// (Tripback.tsx); the watermark corner (top-left) stays clear on every frame. No hard light-shaft lines; THE SUN DISC visible. No signs on
// poles. No full-black frames. Overlays exit with a swell + fade (exitK / ovOp); overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   FARM (0,0,0)  THE COUNTRY ROAD (every shot): a winding paved country road (ROAD_CP: the centre line, y = 0, ROAD_W wide; s = arc length,
//                 s = 0 beside HOME) heading away from HOME toward -z (north) in long S-bends between rolling hills of lavender rows and
//                 sunflower fields; HOME (the round farmhouse) beside s = 0 with its ROUND gravel DRIVEWAY (DRIVE_C) + THE MAILBOX
//                 (MAILBOX_P); THE ARROW ROCK on a round gravel turnaround at ROCK_S (shot 2's U-turn); a round lay-by at UTURN_S (shot 4's
//                 U-turn); the WINDMILL on a hill; THE LOW SUN in the WEST (-x) over the far hills; THE CLOUD near it.
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 739;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1182400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const FARM: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Tripback.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. Every face, the car + the sun disc sit below
 *  HOOK_CLEAR_Y while it shows (C1hook). SHORTER punches on "shorter" 36 (HOOK_PULSE, the bounce peaks ON 36). */
// (QA A1 / B1) "IS" + THREE plain spaces (kept: the hook spans are white-space: pre) before the key word: the bounce punch (x1.18
// about SHORTER's centre grows it ~0.5 em each side incl. its stroke) never closes the gap into "ISSHORTER"
export const HOOK_LINES = ["THE TRIP HOME", "IS   *SHORTER*"];
/** (QA A1) the widest hook line incl. its stroke as a fraction of the width: 0.78 x the 1.08 punch-in settle on frame 0 = 0.84 <= 0.86 */
export const HOOK_MAXW = 0.78;
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.29, HOOK_CLEAR_Y = 0.33, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.shorter - 2];
/** the pauses (frames, [a, b)): THE BREATH "by." -> "Now" (192-235: the car cruises on, the cloud is coming; the cover starts ON 236);
 *  PAUSE1 "shorter." -> "Same" (the cut 63), PAUSE2 "road." -> "Same", PAUSE3 "distance." -> "Same" (the rock U-turn), PAUSE4 "speed." -> "But"
 *  (the cut 155), PAUSE5 "part." -> "On" (the cut 284), PAUSE6 "quick..." -> "and", PAUSE7 "wasn't." -> "So" (NOPE's droop settles),
 *  PAUSE8 "back," -> "it" (the U-turn ends), PAUSE9 "drive..." -> "and" (THE BRACE HOLD + the zip), PAUSE10 "it." -> "Your" (HOME! settles),
 *  PAUSE11 "did." -> "Have" (the cut 615), PAUSE12 "this?" -> "Tell". CAP_OFF = captions hidden 0-60 (the hook text says it). */
export const PAUSE: [number, number] = [WEF.by, WF.now];
export const PAUSE1: [number, number] = [WEF.shorter, WF.same];
export const PAUSE2: [number, number] = [WEF.road, WF.same2];
export const PAUSE3: [number, number] = [WEF.distance, WF.same3];
export const PAUSE4: [number, number] = [WEF.speed, WF.but];
export const PAUSE5: [number, number] = [WEF.part, WF.on];
export const PAUSE6: [number, number] = [WEF.quick, WF.and];
export const PAUSE7: [number, number] = [WEF.wasnt, WF.so];
export const PAUSE8: [number, number] = [WEF.back, WF.it4];
export const PAUSE9: [number, number] = [WEF.drive, WF.and2];
export const PAUSE10: [number, number] = [WEF.it5, WF.your2];
export const PAUSE11: [number, number] = [WEF.did, WF.have];
export const PAUSE12: [number, number] = [WEF.this, WF.tell];
export const CAP_OFF: [number, number] = [0, 60];
/** THE LOOP grid: 739 frames = 1182400 samples = 50 beats x 23648 samples EXACTLY. LOOP_N = 25 whole idle cycles per loop (CYC_P = 29.56
 *  frames: breathing, bobs, the grass sway); BEAT_P = CYC_P / 2 = 14.78 frames = 121.79 BPM (the road-trip two-step, 25 bars of 2/4), 50
 *  beats per loop (frame 0 = a downbeat; beat b at sample b x 23648). Every periodic idle in a looping shot (1, 5) is cyc(f, k) (k whole, or
 *  1/5 or 1/25 of the base cycle) or is still at 0 and 739. Never use f % CYC_P. (739 is prime: only 1/5 and 1/25 fractions stay whole.) */
export const LOOP_N = 25;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (C1hook roadside, panning with the car 0-24 -> glide 24-46 -> C1ride riding STILL 46-63; "golden"; CUT 63) ----
  the: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: the low roadside camera; the little round car is ALREADY coming at
  trip: 5,        //   speed down the golden winding road and WHOOSHES past the lens ON 7 (whooshAt: the closest pass; hair blowing, a round
  whoosh: 7,      //   dust trail, a whoosh-by arc), the camera pans with it 0-24; THE SUN DISC low over the western hills; the hook text 0-75
  home: 13,       //   (SHORTER punches 36); the camera glides 24-46 onto the car (riding alongside: BEAN beaming, PAL calm)
  feels: 28,
  shorter: 36,
  // ---- shot 2 THE SAME BEND (HARD CUT 63; C2bend STILL 63-155: a high wide over one S-bend + THE ARROW ROCK on its round turnaround) ----
  cut1: 63,
  same: 63,       // "SAME ROAD.": the car drives OUT through the bend (63-98), "SAME ROAD" ON "road" 71 (sameAt.beat ON each "Same")
  road: 71,
  same2: 91,      // "SAME DISTANCE.": it loops round THE ARROW ROCK (sameAt.turn 98-112: a round U-turn, round dust puffs) ON "distance" 99
  distance: 99,
  same3: 122,     // "SAME SPEED.": it drives BACK through the same bend (112-155) at the SAME speed; "SAME SPEED" + a round SPEEDOMETER icon
  speed: 130,     //   with the SAME needle angle ON "speed" 130
  // ---- shot 3 IT FLIES BY + THE CLOUD (HARD CUT 155; C3ride riding STILL 155-284 (side view, THE SUN DISC in frame); "golden" -> "cloud") ----
  cut2: 155,
  but: 155,       // "BUT IT JUST FLIES BY.": the car heading HOME zips along (fliesAt: round dust puffs, soft speed ARCS, the fields
  flies: 169,     //   blurring softly, hair streaming), "WHOOSH!" ON "flies" 169 (held to 186); BEAN thrilled
  by: 179,
  now: 235,       // "NOW THE WEIRD PART.": THE CLOUD drifts over THE SUN DISC (cloudAt.k 236-252: we SEE it cover the disc), the fields go a cool
  weird: 245,     //   blue-violet (238-258), THE HEADLIGHTS click ON 241 (bright round glows); BEAN + PAL look up (240-262)
  part: 254,
  // ---- shot 4 THE GUESS-O-METER (HARD CUT 284; C4meme riding STILL 284-470 -> the glide home 470-500 -> C4home STILL 500-615; "cloud" -> "golden" 496-518) ----
  cut3: 284,
  on: 284,        // "ON THE WAY THERE, YOUR BRAIN GUESSED IT WOULD BE QUICK...": OUTWARD (carAt.dir +1). THE THOUGHT BUBBLE pops above BEAN
  there: 299,     //   (thoughtAt.k 288-296, SETTLED from 296), THE BRAIN in its driving cap pops in (292-300) holding THE GUESS-O-METER; THE TRIP
  brain: 315,     //   MAP (thoughtAt.map 299-372: a HUGE winding road unrolls in the bubble behind the dial); the needle sits on a tiny "QUICK?"
  guessed: 323,   //   (meterAt.quick, smug brain 316-350), FULL ON "quick" 341
  quick: 341,
  and: 358,       // "...AND IT WASN'T.": the needle DROOPS (meterAt.droop 358-372), the brain's cheeks PUFF (brainAt.puff), "NOPE" ON "it" 364
  wasnt: 367,     //   (held to 382); BEAN bored + drooping (344-400); PAL deadpan, unwrapping his snack
  so: 399,        // "SO ON THE WAY BACK, IT BRACES FOR A LONG DRIVE...": THE U-TURN (carAt 399-423: a round swoop on the lay-by, round dust
  back: 416,      //   puffs; the riding camera swings round with the car); RETURN (carAt.dir -1); the brain CRANKS the needle all the way to
  braces: 437,    //   "LONG DRIVE" (meterAt 437-463, RATCHETS clicks), then BRACES (braceAt 449-506: eyes squeezed, both short round arms hugging
  long: 456,      //   the dial); BEAN squints, gripping the wheel (beanMoodAt.brace); THE CLOUD drifts off the sun 492-510, gold floods back
  drive: 463,     //   496-518
  and2: 498,      // "...AND YOU'RE HOME BEFORE YOU KNOW IT.": THE ZIP (carAt 480-498: one bend, a big round dust swirl) -> THE ARRIVAL (498-516:
  home2: 508,     //   the car swings round the round driveway, the round MAILBOX goes "boing" ON 508 (mailboxAt), its flag pops up); "HOME!" ON
  know: 525,      //   "home" 508 (held to 531); the brain opens ONE eye, baffled (brainAt.peek 508-531); BEAN surprised (eyes pop); headlights OFF
  it5: 531,       //   516; PAL's one deadpan BITE 534
  your2: 546,     // "YOUR CLOCK NEVER CHANGED.": ONE round CLOCK icon floats in beside the bubble (clockAt.k 546-552, SETTLED ON "clock" 552),
  clock: 552,     //   its hand ticking at exactly the same pace (clockAt.tick), a little "no change" head-shake ON "changed" 566
  changed: 566,
  your3: 588,     // "YOUR GUESS DID.": THE BRAIN SHRUGS with open palms (shrugAt 588-608, peak ON "guess" 593), the needle swings back to the
  guess: 593,     //   middle; "YOUR GUESS" ON "guess" 593 (held to 609); the bubble + the clock out 604-610
  did: 601,
  // ---- shot 5 THE QUESTION + THE LOOP (HARD CUT 615; C5ask STILL 615-700 -> THE LOOP glide 700-739 -> frame 0; "golden") ----
  cut4: 615,
  have: 630,      // "HAVE YOU NOTICED THIS?": parked in the round driveway at HOME, BEAN turns to the LENS (lookCamAt 615-624), a SHEEPISH GRIN;
  noticed: 640,   //   THE COMMENT BUBBLE (BUBBLE_SCR, bubbleAt: pops in 622-639, SETTLED ON "noticed" 640, held to 705, out 705-710): "NOTICED /
  this: 649,      //   THIS?" (stacked) + a DRAWN round car icon (never an emoji font)
  tell: 680,      // "TELL ME BELOW.": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 680 (from 674), bouncing DOWN from
  below: 690,     //   682, held to 705, out 705-710)
  loop: 700,      // THE LOOP: the car pulls out of the driveway (carAt 700-739: accelerating onto the road, heading OUT), the camera rises +
                  //   swings back to the roadside (C1hook) = frame 0's whoosh-by run-up
  end: 739,
} as const;

export type Look = "golden" | "cloud";
export type Place = "farm";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 63, look: "golden", place: "farm", light: "golden" },    // THE HOOK: the whoosh-by + the ride (frame 0 = THE LOOP)
  { id: 2, a: 63, b: 155, look: "golden", place: "farm", light: "golden" },  // THE SAME BEND: SAME ROAD, the rock U-turn, SAME SPEED
  { id: 3, a: 155, b: 284, look: "golden", place: "farm", light: "golden" }, // IT FLIES BY (WHOOSH!) + THE CLOUD over the sun (cloud 238-258)
  { id: 4, a: 284, b: 615, look: "cloud", place: "farm", light: "golden" },  // THE GUESS-O-METER (QUICK?, NOPE, LONG DRIVE, HOME!, YOUR GUESS); gold back 496-518
  { id: 5, a: 615, b: 739, look: "golden", place: "farm", light: "golden" }, // NOTICED THIS? + TELL ME + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "cloud", 238, 258, "farm"],    // "Now the weird part": the cloud covers the sun, the fields go blue-violet, headlights on
  ["cloud", "golden", 496, 518, "farm"],    // the return home: the cloud drifts off, gold floods back
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 5: 1 };
export const CUTS = [63, 155, 284, 615];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Tripback.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- story state helpers ----------------
/** frame-PAIR alternation -1 / +1 (two-drawing wobbles: never a per-frame strobe). NOT loop-safe: never in frame 0's pose */
export const pair = (f: number) => (Math.floor(f / 2) % 2 ? 1 : -1);
/** eased piecewise keys [frame, ...values]: holds outside, smooth between neighbours */
export function keys(f: number, K: number[][]): number[] {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
}
export const k1 = (f: number, K: number[][]) => keys(f, K)[0];
/** a damped impact envelope: a at frame f0, decaying with `decay` frames; 0 before it */
export const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** a damped SPRING (boing): 0 before f0, then overshoots + settles to 1 (k = the bounce frequency per frame, d = the decay in frames) */
export const spring = (f: number, f0: number, k = 0.55, d = 5) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0) / d) * Math.cos((f - f0) * k));
/** a damped WOBBLE about 0 (boing): 0 before f0, then a decaying sine (the mailbox, the clock's head-shake, the car's arrival squash) */
export const boing = (f: number, f0: number, k = 0.9, d = 7) => (f < f0 ? 0 : Math.exp(-(f - f0) / d) * Math.sin((f - f0) * k));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop frame mapped to (-TOTAL/2, TOTAL/2]: frames near the END of the loop read as small NEGATIVE frames (THE LOOP's run-up into frame 0).
 *  NOTE: every frame > 369 maps NEGATIVE: always bound a wrapF test on both sides (e.g. w >= -39 && w < 0 = frames 700-738). */
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 29.56 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or 1/5, 1/25) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (2 beats per cycle, 50 per loop: loop-safe) + the beat index 0..49 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popScale = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a label SLAM-IN that is SETTLED before its key word: from 1.35 at f0 - 7 to 0.96 at f0 - 5, a tiny squash, exactly 1 from f0 - 1 */
export const slamIn = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** an overlay EXIT: 1 at f0 -> a tiny 1.08 swell -> 0.5 at f1, then 0 (the overlays fade with ovOp: never a lingering speck) */
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : keys(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]])[0]);
/** an overlay's opacity from its scale k: fully opaque from 0.95, gone at 0.5 (the exit fades out while it shrinks only to half) */
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
export const labelAt = (f: number, key: number, hold: number, out = 5) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : exitK(f, hold, hold + out));
/** a label that may only START popping at f0 (after a camera move lands): SETTLED exactly 1 from key - 1, out like labelAt */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? keys(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]])[0] : exitK(f, hold, hold + out));

// ---------------- the BODY CONTRACT (the shared limb / hand kits read these; ONE design, fixed lengths) ----------------
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (the mitten arms: one sleeve, one skin tone,
 *  one ink weight). LEGS are never drawn in this short (the car door hides everything below the chest). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (the limb kit's span) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
/** the finger-level hand kit's sizes (unused by the mittens; read by the shared kits: NEVER a point) */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** (the head kit) the peek-window size of the shared ruler kit */
export const CHEST_WIN_D = 0.2;

// ---------------- THE ROAD (local to FARM; every shot) ----------------
export const GROUND_Y = 0;
/** THE COUNTRY ROAD: the centre line through ROAD_CP (x, z; y = GROUND_Y everywhere: the valley floor along the road is flat, the hills
 *  rise beside it), a smooth Catmull-Rom curve, ROAD_W wide (warm grey asphalt with soft cream edge lines only, no lane text), sandy verges.
 *  s = arc length in metres, s = 0 at the point beside HOME (z = 0); s < 0 continues past HOME (set dressing only), s grows toward -z (OUT,
 *  north). The car drives on the RIGHT-hand lane (LANE from the centre, relative to its heading). Round gravel TURNAROUNDS (TURN_R) at
 *  ROCK_S (THE ARROW ROCK on its centre, shot 2) and UTURN_S (an empty round lay-by, shot 4): the road widens round there so the round
 *  U-turns stay on gravel. */
export const ROAD_W = 3.6, LANE = 0.9, TURN_R = 4.2;
export const ROAD_CP: [number, number][] = [
  [-6, 44], [-3, 30], [0, 14], [0, 0], [3, -14], [9, -28], [12, -44], [8, -60], [-1, -74], [-10, -88], [-13, -104], [-8, -120], [2, -133],
  [12, -146], [16, -162], [12, -178], [2, -191], [-9, -204], [-15, -220], [-12, -236], [-2, -249], [9, -262], [15, -278], [13, -294],
  [4, -308], [-6, -322], [-10, -338], [-8, -352],
];
type RS = { x: number; z: number; s: number };
const ROAD_TAB: RS[] = (() => {
  const P = ROAD_CP, out: RS[] = [], N = 24;
  const cr = (a: number, b: number, c: number, d: number, u: number) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let j = 0; j < N; j++) { const u = j / N; out.push({ x: cr(a[0], b[0], c[0], d[0], u), z: cr(a[1], b[1], c[1], d[1], u), s: 0 }); }
  }
  out.push({ x: P[P.length - 1][0], z: P[P.length - 1][1], s: 0 });
  for (let i = 1; i < out.length; i++) out[i].s = out[i - 1].s + Math.hypot(out[i].x - out[i - 1].x, out[i].z - out[i - 1].z);
  // s = 0 at the sample nearest z = 0 (beside HOME)
  let k = 0;
  for (let i = 0; i < out.length; i++) if (Math.abs(out[i].z) < Math.abs(out[k].z)) k = i;
  const s0 = out[k].s;
  for (const r of out) r.s -= s0;
  return out;
})();
/** the road's s range (m) */
export const ROAD_S0 = ROAD_TAB[0].s, ROAD_S1 = ROAD_TAB[ROAD_TAB.length - 1].s;
const roadXZ = (s: number): [number, number] => {
  const T = ROAD_TAB, q = Math.max(T[0].s, Math.min(T[T.length - 1].s, s));
  let lo = 0, hi = T.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m].s <= q) lo = m; else hi = m; }
  const A = T[lo], B = T[hi], u = (q - A.s) / Math.max(1e-6, B.s - A.s);
  return [A.x + (B.x - A.x) * u, A.z + (B.z - A.z) * u];
};
/** the road CENTRE point at arc length s (world) */
export const roadPt = (s: number): V3 => { const [x, z] = roadXZ(s); return at(FARM, x, GROUND_Y, z); };
/** the road heading at s (yaw: forward = [sin yaw, 0, cos yaw], pointing OUT = growing s) */
export const roadYaw = (s: number) => { const a = roadXZ(s - 0.6), b = roadXZ(s + 0.6); return Math.atan2(b[0] - a[0], b[1] - a[1]); };
/** a heading's FORWARD + RIGHT unit vectors (right = forward x up: the driver's right hand) */
export const fwdOf = (yaw: number): V3 => [Math.sin(yaw), 0, Math.cos(yaw)];
export const rightOf = (yaw: number): V3 => [-Math.cos(yaw), 0, Math.sin(yaw)];
/** sampled road centre points (sets / props build the road + keep their dressing clear of it) */
export const roadSamples = (step = 1): V3[] => { const out: V3[] = []; for (let s = ROAD_S0; s <= ROAD_S1; s += step) out.push(roadPt(s)); return out; };
/** the nearest road distance (m, from the centre line) of a world point (sets / props clearance; coarse) */
export const roadDist = (x: number, z: number) => { let d = 1e9; for (const r of ROAD_TAB) d = Math.min(d, Math.hypot(r.x + FARM[0] - x, r.z + FARM[2] - z)); return d; };

/** THE PLACES along the road (s, m) + the dressing anchors (world). HOME = the round farmhouse beside s = 0 on the road's WEST (-x) side
 *  (HOME_C: its footprint centre, HOME_R its round-ish radius: a squat round cottage with a round thatch-like roof, round windows, a round
 *  door, a round chimney pot: no text, no sign); its ROUND GRAVEL DRIVEWAY (DRIVE_C, DRIVE_R) between the house and the road; THE MAILBOX
 *  (MAILBOX_P: the round box's centre ~1.0 m up on a FAT SHORT round post hidden behind a round shrub below the box (never a pole at hip
 *  height in frame), round red flag); the car PARKS in the driveway at PARK_P facing PARK_YAW (its nose toward the road / the lens of C5ask).
 *  ROCK_S = shot 2's turnaround (THE ARROW ROCK: a big round boulder ROCK_R on the turnaround's centre with a painted white arrow curving
 *  round it: the only "sign"); BEND_S = the S-bend shot 2 watches (the car passes it out ~74 and back ~136); UTURN_S = shot 4's lay-by (the
 *  swoop 399-423); ARR_S = where THE ZIP (ZIP_D long) lands before the swing into the driveway; WINDMILL_C = the windmill on its hill (chunky round-tipped
 *  sails turning slowly: windmillAt); THE CLOUD + THE SUN DISC are sky dressing (sunDiscPt / cloudPt). */
export const HOME_S = 0, BEND_S = 116, ROCK_S = BEND_S + 7.2, ARR_S = 8, ZIP_D = 50, UTURN_S = ARR_S + ZIP_D + (9 * 57) / 30;
export const HOME_C: V3 = [-12.5, GROUND_Y, 0.5], HOME_R = 3.4;
export const DRIVE_C: V3 = [-5.6, GROUND_Y, 0.6], DRIVE_R = 3.4;
export const MAILBOX_P: V3 = [-4.6, 0.85, 5.3];
export const PARK_P: V3 = [-5.3, GROUND_Y, -2.0], PARK_YAW = 2.02;
/** THE ARRIVAL's waypoints round the round driveway (world; heading yaw): in at the entrance (beside THE MAILBOX) heading west, up the
 *  driveway's far (west) side heading north, then the stop at PARK facing out (north-east, toward the road) */
export const DRIVE_W1: [number, number, number] = [-3.6, 3.0, -Math.PI / 2], DRIVE_W2: [number, number, number] = [-8.4, 0.6, Math.PI];
export const ROCK_R = 0.85;
/** THE ROCK U-TURN (98-113): a WIDE round loop (radius ROCK_TURN_R) round the rock, its centre ROCK_AHEAD past ROCK_S on the road centre:
 *  the car swings out onto the gravel 90-98, loops 98-113, swings back into the BACK lane 113-121 (the rock sits on the loop's centre) */
export const ROCK_TURN_R = 2.0, ROCK_AHEAD = 1.2;
export const rockPt = (): V3 => roadPt(ROCK_S + ROCK_AHEAD);
export const WINDMILL_C: V3 = [-34, 6, -70], WINDMILL_SAIL = 4.2;
/** THE SUN (WORLD bearing, deg: atan2(z, x) of the horizontal vector TOWARD the light; 180 = -x = WEST): low, over the western hills, warm
 *  (TB_SUN_*); THE SUN DISC (sunDiscPt) is painted by sets on that bearing far away (SUN_DIST) at TB_SUN_EL above the horizon (disc radius
 *  SUN_R_DEG); THE CLOUD (cloudPt(t)) drifts across it at the turn. */
export const TB_SUN_BEARING = 172, TB_SUN_EL = 7.5, SUN_DIST = 650, SUN_R_DEG = 2.2;
/** THE CLOUD-SHADE key (look "cloud": the sun covered: a soft cool sky key from high up + bright blue-violet fill; faces still bright) */
export const TB_CLOUD_BEARING = 150, TB_CLOUD_EL = 48;

// ---------------- THE CAR (car-LOCAL frame: x = the driver's right, y up, z forward; origin = the car's centre on the road surface) ----------
/** THE CAR (cast agent c, car.ts): a TINY ROUND BUBBLY open-top two-seater (CAR_L long, CAR_W wide, the round body's door top DOOR_Y), four
 *  fat round wheels (WHEEL_R; centres at +-WHEEL_X, +-WHEEL_Z), two cute ROUND HEADLIGHTS (HEADLIGHTS: their glass centres; NO faces: just
 *  round lamps), a round bonnet + a round tail, a low round windscreen frame (no posts at hip height), a FAT ROUND STEERING WHEEL (STEER_C its
 *  centre, STEER_R the rim radius, tilted STEER_TILT rad back toward the driver) in front of BEAN; NO exhaust pipe, NO antenna, NO gear stick,
 *  no mirrors on stalks, no logos, no plate text. THE DOOR hides every lap (BEAN + PAL visible from the chest up). SEATS (each sitter's hip
 *  point): BEAN drives on the LEFT (x < 0), PAL on the right. */
export const CAR_L = 2.3, CAR_W = 1.5, DOOR_Y = 0.8, WHEEL_R = 0.3, WHEEL_X = 0.62, WHEEL_Z = 0.78;
export const SEAT_BEAN: V3 = [-0.33, 0.4, -0.12], SEAT_PAL: V3 = [0.33, 0.4, -0.12];
export const STEER_C: V3 = [-0.33, 0.78, 0.30], STEER_R = 0.17, STEER_TILT = 0.5;
export const HEADLIGHTS: V3[] = [[-0.46, 0.55, 1.08], [0.46, 0.55, 1.08]];
/** THE CAR's SPEED (m/s, the same everywhere: "same speed") */
export const CAR_V = 9;
/** a seated character's head centre above its seat point (the seated kit: hip 0.06 + 0.74 + ...) */
export const SIT_HEAD_DY = 0.85;
/** PAL's ROUND SNACK (a round wrapped bun disc, SNACK_R radius, held in ONE fist at his shoulder side: palSnackAt) */
export const SNACK_R = 0.065;

type Pose = { p: V3; yaw: number };
/** the car's pose on its lane: s, dir (+1 OUT / -1 BACK) */
const lanePose = (s: number, dir: 1 | -1): Pose => {
  const y0 = roadYaw(s), yaw = dir > 0 ? y0 : y0 + Math.PI, c = roadPt(s), r = rightOf(yaw);
  return { p: [c[0] + r[0] * LANE, c[1], c[2] + r[2] * LANE], yaw };
};
/** a round U-TURN (to the LEFT) round the road-centre point at sT: theta 0 (on the OUT lane) .. PI (on the BACK lane) */
const turnPose = (sT: number, th: number, R = LANE): Pose => {
  const y0 = roadYaw(sT), c = roadPt(sT), r = rightOf(y0), fw = fwdOf(y0);
  return { p: [c[0] + R * (r[0] * Math.cos(th) + fw[0] * Math.sin(th)), c[1], c[2] + R * (r[2] * Math.cos(th) + fw[2] * Math.sin(th))], yaw: y0 + th };
};
/** a smooth (Hermite) drive from pose A (speed vA m/s) to pose B (speed vB) over [f0, f1] (the driveway arrival / the pull-out) */
const hermPose = (f: number, f0: number, f1: number, A: Pose, vA: number, B: Pose, vB: number) => {
  const u = clamp01((f - f0) / (f1 - f0)), T = (f1 - f0) / FPS, u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const ta = fwdOf(A.yaw).map((v) => v * vA * T), tb = fwdOf(B.yaw).map((v) => v * vB * T);
  const p = [0, 1, 2].map((i) => h00 * A.p[i] + h10 * ta[i] + h01 * B.p[i] + h11 * tb[i]) as V3;
  const d00 = 6 * u2 - 6 * u, d10 = 3 * u2 - 4 * u + 1, d01 = -6 * u2 + 6 * u, d11 = 3 * u2 - 2 * u;
  const dx = d00 * A.p[0] + d10 * ta[0] + d01 * B.p[0] + d11 * tb[0], dz = d00 * A.p[2] + d10 * ta[2] + d01 * B.p[2] + d11 * tb[2];
  const sp = Math.hypot(dx, dz);
  return { p, yaw: sp > 1e-4 ? Math.atan2(dx, dz) : u < 0.5 ? A.yaw : B.yaw, v: sp / T };
};
const PARK: Pose = { p: PARK_P, yaw: PARK_YAW };
/** THE ZIP's landing speed (m/s) at ARR_S (the car is still flying when it swings into the driveway) */
const ZIP_V = 40;
const W1: Pose = { p: [DRIVE_W1[0], GROUND_Y, DRIVE_W1[1]], yaw: DRIVE_W1[2] }, W2: Pose = { p: [DRIVE_W2[0], GROUND_Y, DRIVE_W2[1]], yaw: DRIVE_W2[2] };
/** the parked car's local frame -> world (static: C5ask is framed in it) */
export const parkW = (L: V3): V3 => { const r = rightOf(PARK_YAW), fw = fwdOf(PARK_YAW); return [PARK_P[0] + r[0] * L[0] + fw[0] * L[2], PARK_P[1] + L[1], PARK_P[2] + r[2] * L[0] + fw[2] * L[2]]; };
/** frame 0's road position (the car pulled out of the driveway 700-739 and is ALREADY at speed on the OUT lane) */
export const S0 = 6.5;
/** shot 3's start (heading home) + shot 4's start (outward; it reaches UTURN_S ON "So" 399) */
export const S3 = 262, S4 = UTURN_S - (CAR_V * 115) / FPS;
/** THE CAR (world; pure function of t): p = its centre on the road (world), yaw = its heading (forward = fwdOf(yaw)), s = the road arc length
 *  it is at (approx. during turns), dir (+1 driving OUT, -1 driving BACK home, 0 parked), v (m/s, >= 0), parked (0..1), bounce (the round
 *  body's bob, m: loop-safe cycSin while driving + the arrival squash), lean (rad: the body leaning out of turns), wheel (the wheels' spin
 *  angle, rad). Route: 0-63 OUT from S0 at CAR_V (the whoosh-by) || 63-98 OUT through BEND_S (passing it ~74), 90-121 THE ROCK U-TURN (a WIDE loop 98-113) round
 *  rockPt(), 121-155 BACK through BEND_S (~138) || 155-284 BACK (heading home: IT FLIES BY) from S3 || 284-399 OUT from S4, 399-423 THE U-TURN
 *  round UTURN_S, 423-480 BACK, 480-498 THE ZIP (one bend, ZIP_D to ARR_S, arriving fast), 498-516 THE ARRIVAL: the swing round the round driveway
 *  (DRIVE_W1 498-505, DRIVE_W2 505-510) into PARK (510-516, facing out toward the road; squashes ON 508 + 516) || parked to 700 || 700-739 THE PULL-OUT onto the OUT lane = frame 0. Every hard cut may jump s (cut = time skip). */
const carCore = (t: number): { p: V3; yaw: number; s: number; dir: number; v: number } => {
  const f = loopF(t * FPS), w = wrapF(f), V = CAR_V;
  const lane = (s: number, dir: 1 | -1, v = V) => ({ ...lanePose(s, dir), s, dir, v });
  if (w < 0 && w >= -39) { const H = hermPose(w, -39, 0, PARK, 1, lanePose(S0, 1), V); return { p: H.p, yaw: H.yaw, s: S0 + (w / 39) * 4, dir: w < -36 ? 0 : 1, v: H.v }; }
  if (f < 63) return lane(S0 + (V * f) / FPS, 1);
  if (f < 155) {
    if (f < 90) return lane(BEND_S + (V * (f - 74)) / FPS, 1);
    const sC = ROCK_S + ROCK_AHEAD, RT = ROCK_TURN_R, VT = (Math.PI * RT * FPS) / 15, sIn = BEND_S + (V * 16) / FPS;
    if (f < 98) { const H = hermPose(f, 90, 98, lanePose(sIn, 1), V, turnPose(sC, 0, RT), VT); return { p: H.p, yaw: H.yaw, s: sIn, dir: 1, v: H.v }; }
    if (f < 113) { const T = turnPose(sC, (Math.PI * (f - 98)) / 15, RT); return { ...T, s: sC, dir: f < 105 ? 1 : -1, v: VT }; }
    if (f < 121) { const H = hermPose(f, 113, 121, turnPose(sC, Math.PI, RT), VT, lanePose(sIn, -1), V); return { p: H.p, yaw: H.yaw, s: sIn, dir: -1, v: H.v }; }
    return lane(sIn - (V * (f - 121)) / FPS, -1);
  }
  if (f < 284) return lane(S3 - (V * (f - 155)) / FPS, -1);
  if (f < 615) {
    if (f < 399) return lane(S4 + (V * (f - 284)) / FPS, 1);
    if (f < 423) { const u = (f - 399) / 24, T = turnPose(UTURN_S, Math.PI * (0.5 * u + 0.5 * smooth(u))); return { ...T, s: UTURN_S, dir: u < 0.5 ? 1 : -1, v: V * 0.7 }; }
    if (f < 480) return lane(UTURN_S - (V * (f - 423)) / FPS, -1);
    if (f < 498) {
      // THE ZIP: one bend in 18 frames (the big round dust swirl): s eases from sB (at CAR_V) to ARR_S (arriving at ZIP_V)
      const sB = UTURN_S - (V * 57) / FPS, T = 18 / FPS, u = (f - 480) / 18, u2 = u * u, u3 = u2 * u, D = sB - ARR_S;
      const s = sB - (D * (3 * u2 - 2 * u3) + V * T * (u3 - 2 * u2 + u) + ZIP_V * T * (u3 - u2));
      return lane(s, -1, Math.abs((D * (6 * u - 6 * u2) + V * T * (3 * u2 - 4 * u + 1) + ZIP_V * T * (3 * u2 - 2 * u)) / T));
    }
    if (f < 516) {
      const H = f < 505 ? hermPose(f, 498, 505, lanePose(ARR_S, -1), ZIP_V, W1, 32) : f < 510 ? hermPose(f, 505, 510, W1, 32, W2, 20) : hermPose(f, 510, 516, W2, 20, PARK, 1);
      return { p: H.p, yaw: H.yaw, s: ARR_S, dir: -1, v: H.v };
    }
  }
  return { ...PARK, s: HOME_S, dir: 0, v: 0 };
};
export const carAt = (t: number) => {
  const f = t * FPS, c = carCore(t), drive = clamp01(c.v / CAR_V);
  const squash = f >= 496 && f < 540 ? 0.04 * boing(f, 508, 0.8, 5) + 0.05 * boing(f, 516, 0.9, 5) : 0;
  const lean = (f >= 98 && f < 113) || (f >= 399 && f < 423) ? -0.06 * Math.sin(Math.PI * clamp01((f < 113 ? f - 98 : f - 399) / (f < 113 ? 15 : 24))) : f >= 480 && f < 516 ? 0.06 * Math.sin(((f - 480) / 36) * Math.PI) : 0;
  return { ...c, parked: c.dir === 0 ? 1 : 0, bounce: 0.012 * drive * cycSin(f, 3) + squash, lean, wheel: (c.v * f) / FPS / WHEEL_R };
};
/** a car-LOCAL point (x right, y up, z forward) -> world at t (the cameras that ride with the car, the seats, the headlights) */
export const carW = (t: number, L: V3): V3 => {
  const c = carAt(t), r = rightOf(c.yaw), fw = fwdOf(c.yaw);
  return [c.p[0] + r[0] * L[0] + fw[0] * L[2], c.p[1] + L[1] + c.bounce, c.p[2] + r[2] * L[0] + fw[2] * L[2]];
};
/** THE DRIVE (sound + fx): v (m/s), k (0..1 driving), zip (0..1 THE ZIP + the driveway swing 478-510: the big round dust swirl, the fields smearing) */
export const driveSpeed = (t: number) => { const f = t * FPS, c = carAt(t); return { v: c.v, k: clamp01(c.v / CAR_V), zip: f >= 478 && f < 512 ? k1(f, [[478, 0], [484, 1], [500, 1], [510, 0]]) : 0 }; };
/** THE HOOK WHOOSH (shot 1 + the loop tail): k (0..1 the whoosh-by: the car's closest pass ON BEAT.whoosh 7: a soft whoosh ARC + round dust
 *  trail, the sound's pass-by), hair (0..1 hair + clothes blowing in the wind: = driving speed) */
export const whooshAt = (t: number) => { const f = t * FPS, w = wrapF(f); return { k: w >= -6 && w < 24 ? k1(w, [[-6, 0], [5, 1], [10, 1], [24, 0]]) : 0, hair: driveSpeed(t).k }; };
/** THE SAME BEND (shot 2): pass (0 = the OUT pass, 1 = the BACK pass), turn (0..1 the rock U-turn 98-112), beat (envelope ON each "Same" 63 /
 *  91 / 122: a soft pulse the labels + the sound use), meter (the speedometer icon's needle angle, rad from up: THE SAME on both labels) */
export const sameAt = (t: number) => {
  const f = t * FPS;
  if (f < 63 || f >= 155) return { pass: 0, turn: 0, beat: 0, meter: 0 };
  return { pass: f < 105 ? 0 : 1, turn: k1(f, [[98, 0], [112, 1]]), beat: Math.max(wob(f, WF.same, 1, 6), wob(f, WF.same2, 1, 6), wob(f, WF.same3, 1, 6)), meter: 0.35 };
};
/** IT FLIES BY (shot 3): k (0..1 155-204), puffs (0..1 ROUND dust puffs behind the wheels), arcs (0..1 soft speed ARCS (never bars)), blur
 *  (0..1 the fields' soft motion smear, peak ON "flies" 169-182) */
export const fliesAt = (t: number) => {
  const f = t * FPS;
  if (f < 155 || f >= 284) return { k: 0, puffs: 0, arcs: 0, blur: 0 };
  return { k: k1(f, [[155, 0], [163, 1], [192, 1], [204, 0]]), puffs: k1(f, [[158, 0], [166, 1], [196, 1], [210, 0.3]]), arcs: k1(f, [[164, 0], [169, 1], [186, 1], [194, 0]]), blur: k1(f, [[163, 0], [169, 1], [182, 1], [192, 0]]) };
};
/** THE CLOUD over THE SUN (sets paints both; lightfx the halo): k (0 = the disc clear .. 1 = FULLY covered: we SEE it drift over 236-252,
 *  ON "Now" 235; it drifts OFF 492-510), x (the cloud's centre offset from the disc, in disc radii along the drift: -3.2 (waiting beside the
 *  sun, in frame from 155) -> 0 (covering, 252-492) -> +3.2 (gone past, from 530)) */
export const cloudAt = (t: number) => {
  const f = t * FPS, k = f < 236 ? 0 : f < 492 ? k1(f, [[236, 0], [252, 1]]) : 1 - k1(f, [[492, 0], [510, 1]]);
  // x = THE DRAWN offset (sets): waiting beside the disc from the cut at 155, covering 236-252 (with k), uncovering 492-510, drifting on to
  // the cut at 615; outside shots 3-4 it is parked far off any frame (OFF_X) so the loop seam 739 -> 0 never shows it
  const OFF_X = 40, x = f < 155 || f >= 615 ? (f < 155 ? -OFF_X : OFF_X) : f < 236 ? -3.6 + 0.4 * clamp01((f - 155) / 81) : f < 492 ? -3.2 * (1 - k) : f < 510 ? 3.2 * (1 - k) : 3.2 + 0.4 * clamp01((f - 510) / 60);
  return { k, x };
};
/** the cloud's centre (world, sky dressing: sets) */
export const cloudPt = (t: number): V3 => {
  const s = sunDiscPt(), b = (TB_SUN_BEARING * Math.PI) / 180, r: V3 = [-Math.sin(b), 0, Math.cos(b)], R = SUN_DIST * Math.tan((SUN_R_DEG * Math.PI) / 180), x = cloudAt(t).x;
  return [s[0] + r[0] * x * R, s[1] + R * 0.2, s[2] + r[2] * x * R];
};
/** THE HEADLIGHTS (car.ts the lamp glass, lightfx the soft glow pools on the road): 0..1: click ON 241 (a 1.5 pop -> 1), OFF at home 516 */
export const headlightsAt = (t: number) => { const f = t * FPS; return f < 241 || f >= 520 ? 0 : f < 516 ? k1(f, [[241, 0], [242, 1.5], [245, 1]]) : 1 - k1(f, [[516, 0], [519, 1]]); };
/** THE CLOUD SHADE (0 golden .. 1 cloud; = the LOOK_RAMPS 238-258 / 496-518): the fields cool to blue-violet (sets), lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 238 ? 0 : f < 496 ? k1(f, [[238, 0], [258, 1]]) : 1 - k1(f, [[496, 0], [518, 1]]); };
/** THE WINDMILL's sails (sets): the rotation angle (rad; loop-safe: one whole turn per 5 base cycles) */
export const windmillAt = (t: number) => 2 * Math.PI * cyc(t * FPS, 1 / 5);

// ---------------- the meme: THE GUESS-O-METER (shot 4) ----------------
/** THE THOUGHT BUBBLE (ov_thought, THOUGHT_SCR; shot 4): k (0..1: pops in 288-296, SETTLED from 296, held to 604, out 604-610), brain (0..1
 *  THE BRAIN pops in 292-300), map (0..1 THE TRIP MAP: a HUGE winding road unrolling behind the dial 299-330, held, rolled away 372-384), out
 *  (0..1 the OUTWARD part 284-399), back (0..1 the RETURN part 399-531) */
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 284 || f >= 615) return { k: 0, brain: 0, map: 0, out: 0, back: 0 };
  return {
    k: f < 604 ? keys(f, [[288, 0], [293, 1.1], [296, 1]])[0] : exitK(f, 604, 610), brain: k1(f, [[292, 0], [298, 1.1], [300, 1]]),
    map: k1(f, [[299, 0], [330, 1], [372, 1], [384, 0]]), out: f < 399 ? 1 : 0, back: f >= 399 && f < 531 ? k1(f, [[399, 0], [405, 1]]) : 0,
  };
};
/** THE GUESS-O-METER's needle (ov_thought): k (0..1 the dial visible = thoughtAt.brain), ang (rad from straight up: -1.15 = "QUICK?" (left)
 *  .. +1.15 = "LONG DRIVE" (right); 0 = the middle), quick (0..1 the tiny "QUICK?" tag on the dial 316-372), long (0..1 the "LONG DRIVE" tag
 *  455-537), droop (0..1 the needle sagging limp 358-399 "and it wasn't"), ratchet (envelope: one click per crank step: RATCHETS) */
export const RATCHETS = [440, 445, 450, 455, 460];
export const meterAt = (t: number) => {
  const f = t * FPS;
  if (f < 284 || f >= 615) return { k: 0, ang: 0, quick: 0, long: 0, droop: 0, ratchet: 0 };
  let ang = k1(f, [[300, 0], [318, -1.15], [358, -1.15], [372, -0.55], [437, -0.55], [463, 1.15], [586, 1.15], [600, 0]]);
  let ratchet = 0;
  if (f >= 437 && f < 463) { let n = 0; for (const r of RATCHETS) if (f >= r) n++; ang = -0.55 + (1.7 * n) / RATCHETS.length + 0.04 * wob(f, RATCHETS[Math.max(0, n - 1)], 1, 3); }
  for (const r of RATCHETS) ratchet = Math.max(ratchet, wob(f, r, 1, 3));
  return { k: thoughtAt(t).brain, ang, quick: k1(f, [[316, 0], [322, 1], [366, 1], [372, 0]]), long: k1(f, [[455, 0], [462, 1], [531, 1], [537, 0]]), droop: k1(f, [[358, 0], [366, 1], [384, 1], [399, 0]]), ratchet };
};
/** THE BRACE (ov_thought: THE BRAIN; cast: BEAN's squint + tighter wheel grip): k (0..1 449-506: eyes squeezed, both short round arms hugging
 *  the dial, shoulders up), shake (a tiny frame-pair tremble while bracing), crank (0..1 the brain CRANKING the needle 437-463) */
export const braceAt = (t: number) => {
  const f = t * FPS;
  if (f < 430 || f >= 540) return { k: 0, shake: 0, crank: 0 };
  return { k: k1(f, [[447, 0], [453, 1], [503, 1], [508, 0.4], [531, 0]]), shake: f >= 453 && f < 506 ? 0.5 + 0.5 * pair(f) : 0, crank: k1(f, [[435, 0], [440, 1], [460, 1], [465, 0]]) };
};
/** THE BRAIN (ov_thought): k (= thoughtAt.brain), smug (0..1 the confident "quick" guess 316-356), puff (0..1 cheeks puffing "NOPE" 361-384),
 *  crank (= braceAt.crank), brace (= braceAt.k), peek (0..1 ONE eye opens, baffled, 507-536), shrug (= shrugAt.k) */
export const brainAt = (t: number) => {
  const f = t * FPS, T = thoughtAt(t), Br = braceAt(t);
  if (f < 284 || f >= 615) return { k: 0, smug: 0, puff: 0, crank: 0, brace: 0, peek: 0, shrug: 0 };
  return { k: T.brain, smug: k1(f, [[316, 0], [322, 1], [348, 1], [356, 0]]), puff: k1(f, [[361, 0], [365, 1], [378, 1], [384, 0]]), crank: Br.crank, brace: Br.k, peek: k1(f, [[507, 0], [510, 1], [528, 1], [536, 0]]), shrug: shrugAt(t).k };
};
/** THE ARRIVAL (cast / fx / props): k (0..1 the swing round the round driveway 498-516), boing (envelope ON "home" 508: the car's squash +
 *  the mailbox's boing as the car swings past it), settle (0..1 parked + still from 516; a last squash ON 516) */
export const homeAt = (t: number) => { const f = t * FPS; return f < 496 || f >= 615 ? { k: 0, boing: 0, settle: 0 } : { k: k1(f, [[498, 0], [516, 1]]), boing: wob(f, WF.home2, 1, 6), settle: k1(f, [[514, 0], [518, 1]]) }; };
/** THE MAILBOX (props b): boing (a damped springy wobble of the round box about its fat short post: rad, ON 508), flag (0..1 the round red
 *  flag pops UP ON 508, stays up, folds down 700-712 as the car leaves = down on frame 0) */
export const mailboxAt = (t: number) => {
  const f = t * FPS;
  return { boing: f >= 500 && f < 600 ? 0.35 * boing(f, 508, 0.85, 8) : 0, flag: f >= 506 && f < 700 ? k1(f, [[506, 0], [509, 1.15], [512, 1]]) : f >= 700 ? 1 - k1(f, [[700, 0], [712, 1]]) : 0 };
};
/** THE CLOCK (ov_thought: ONE round clock icon floating beside the bubble, NEVER at a character's chest height): k (0..1 pops in 546-552,
 *  SETTLED ON "clock" 552, held to 604, out 604-610), tick (the minute hand angle, rad: it ticks in even steps, the SAME pace before + after),
 *  shake (rad: the round face's "no change" head-shake ON "changed" 566) */
export const clockAt = (t: number) => {
  const f = t * FPS;
  if (f < 544 || f >= 615) return { k: 0, tick: 0, shake: 0 };
  return { k: f < 604 ? settleAt(f, WF.clock) : exitK(f, 604, 610), tick: (Math.floor((f - 544) / 8) * Math.PI) / 15, shake: 0.18 * boing(f, WF.changed, 1.1, 6) };
};
/** THE BRAIN's SHRUG (ov_thought): k (0..1 588-608, peak ON "guess" 593: its short round arms out to the sides, OPEN four-lobe palms up,
 *  shoulders up, a sheepish closed smile) */
export const shrugAt = (t: number) => { const f = t * FPS; return { k: f >= 584 && f < 615 ? k1(f, [[588, 0], [593, 1], [603, 1], [608, 0]]) : 0 }; };
/** PAL's SNACK (cast; the whole meme, deadpan): k (0..1 he holds the round wrapped snack in ONE fist at his SHOULDER side 286-612), unwrap
 *  (0..1 the wrapper peels open in slow steps: UNWRAPS), crinkle (envelope per unwrap step: the sound), bite (envelope: ONE deadpan bite ON 534) */
export const UNWRAPS = [312, 352, 392, 432, 472, 520];
export const palSnackAt = (t: number) => {
  const f = t * FPS;
  if (f < 284 || f >= 615) return { k: 0, unwrap: 0, bite: 0, crinkle: 0 };
  let n = 0, crinkle = 0;
  for (const u of UNWRAPS) { if (f >= u) n++; crinkle = Math.max(crinkle, wob(f, u, 1, 4)); }
  return { k: f >= 284 && f < 615 ? 1 : 0, unwrap: n / UNWRAPS.length, bite: wob(f, 534, 1, 5), crinkle };
};
/** LOOK INTO THE LENS (cast): 0..1 THE QUESTION 615-624 -> held to 700, back to the road 700-712 */
export const lookCamAt = (t: number) => { const f = t * FPS; return f >= 615 ? k1(f, [[615, 0], [624, 1], [700, 1], [712, 0]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 5): 0..1: pops in 622-639, SETTLED ON "noticed" 640, held to 705, out 705-710.
 *  "NOTICED / THIS?" (stacked) + a DRAWN round car icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 615 ? labelFrom(f, 622, WF.noticed, 705) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 5): k (0..1: SETTLED ON "Tell" 680 (from 674), held to 705, out 705-710), bob (0..1 a bouncing
 *  DOWN hop from 682: |sin| at ~2.2 Hz; 0 ON 680 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 615 ? labelFrom(f, 674, WF.tell, 705) : 0, bob: f > 682 && f < 710 ? Math.abs(Math.sin(((f - 682) / 13.6) * Math.PI)) : 0 }; };

// ---------------- anchors (world) ----------------
export type Sitter = "bean" | "pal";
export type Who = Sitter;
/** a sitter's seat (car-local hip point) */
export const seatLocal = (who: Sitter): V3 => (who === "pal" ? SEAT_PAL : SEAT_BEAN);
/** a character's card ANCHOR (world) at t: the seat's hip point riding with the car (cast draws the card there, facing the camera) */
export const seatAt = (who: Sitter, t: number): V3 => carW(t, seatLocal(who));
/** a character's head centre at rest (world) at t: the contract line (fx / lightfx guards, the DOF focus; cast headAt is the drawn one) */
export const headRestPt = (who: Sitter, t: number): V3 => { const L = seatLocal(who); return carW(t, [L[0], L[1] + SIT_HEAD_DY, L[2]]); };
/** THE STEERING WHEEL's centre (world) at t */
export const steerPt = (t: number): V3 => carW(t, STEER_C);
/** headlight i's glass centre (world) at t */
export const headlightPt = (t: number, i: number): V3 => carW(t, HEADLIGHTS[i]);
/** THE SUN DISC (world): on TB_SUN_BEARING, TB_SUN_EL above the horizon, SUN_DIST from HOME (sets paints it + its halo; THE CLOUD covers it
 *  236-252 + uncovers it 492-510) */
export const sunDiscPt = (): V3 => {
  const b = (TB_SUN_BEARING * Math.PI) / 180, e = (TB_SUN_EL * Math.PI) / 180;
  return [FARM[0] + Math.cos(b) * Math.cos(e) * SUN_DIST, FARM[1] + Math.sin(e) * SUN_DIST, FARM[2] + Math.sin(b) * Math.cos(e) * SUN_DIST];
};
/** who is IN a shot (drawn; the faces-guard of the overlays): both everywhere (they ride together) */
export const inShot = (_id: number): Who[] => ["bean", "pal"];

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the brace (squeezed) or the surprise, never near 0 / 739) */
export const BLINKS = [52, 118, 150, 210, 270, 306, 352, 390, 426, 540, 580, 612, 660, 716];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (slow deadpan blinks, offset from BEAN's) */
export const PAL_BLINKS = [40, 102, 196, 262, 330, 420, 500, 560, 648, 694];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p, 2, 2, 2)); return b; };
/** THE WIND (cast: hair + clothes blowing back, by the car's speed): 0..1 */
export const windAt = (t: number) => driveSpeed(t).k;
/** BEAN's face moods per line (cast; one feeling per line): beam (0..1 frame 0: beaming into the wind; loop-wrapped: 1 in 719-739 + 0-54),
 *  happy (0..1 cheerful driving), zip (0..1 thrilled, IT FLIES BY 158-206), lookUp (0..1 up at the cloud 239-264), curious (0..1 up at the
 *  bubble 292-346), bored (0..1 the long way there 344-400: drooping lids, a flat mouth), brace (= braceAt.k: squinting, gripping the wheel),
 *  surprised (0..1 HOME 505-532: eyes POP wide, brows up), think (0..1 thoughtful 538-612), lookCam (= lookCamAt), sheepish (0..1 the sheepish
 *  grin into the lens 618-706) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, w = wrapF(f);
  return {
    beam: w >= -27 && w < 63 ? k1(w, [[-27, 0], [-20, 1], [54, 1], [62, 0.6]]) : 0,
    happy: id === 2 ? 1 : id === 3 ? k1(f, [[155, 1], [160, 0], [200, 0], [212, 1], [236, 1], [240, 0]]) : 0,
    zip: id === 3 ? k1(f, [[158, 0], [163, 1], [196, 1], [206, 0]]) : 0,
    lookUp: id === 3 ? k1(f, [[239, 0], [244, 1], [258, 1], [264, 0]]) : 0,
    curious: id === 4 ? k1(f, [[292, 0], [298, 1], [338, 1], [346, 0]]) : 0,
    bored: id === 4 ? k1(f, [[344, 0], [352, 1], [394, 1], [400, 0]]) : 0,
    brace: braceAt(t).k,
    surprised: id === 4 ? k1(f, [[505, 0], [508, 1], [526, 1], [532, 0]]) : 0,
    think: id === 4 ? k1(f, [[538, 0], [546, 1], [606, 1], [612, 0]]) : 0,
    lookCam: lookCamAt(t),
    sheepish: id === 5 ? k1(f, [[618, 0], [626, 1], [698, 1], [706, 0]]) : 0,
  };
};
/** PAL's face moods (cast; in the passenger seat): calm (0..1 his default: content, half-lidded), lookUp (at the cloud 241-264, 2 frames after
 *  BEAN), deadpan (0..1 THE MEME 288-612: flat stare, slowly unwrapping his snack (palSnackAt)), amused (0..1 a small amused closed smile at
 *  BEAN in the ask 628-704), chew (a loop-safe closed-mouth chew after the bite 534-600) */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, U = id === 3 ? k1(f, [[241, 0], [246, 1], [258, 1], [264, 0]]) : 0, D = id === 4 ? k1(f, [[288, 0], [296, 1], [606, 1], [612, 0]]) : 0;
  const A = id === 5 ? k1(f, [[628, 0], [634, 1], [698, 1], [704, 0]]) : 0;
  return { calm: Math.max(0, 1 - U - D - A), lookUp: U, deadpan: D, amused: A, chew: f >= 534 && f < 600 ? cycSin(f, 2) : 0 };
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): sameRoad ("SAME ROAD" SAMEROAD_SCR: from 64, ON "road" 71, held to 88), sameSpeed ("SAME
 *  SPEED" + a drawn round speedometer icon (sameAt.meter) SAMESPEED_SCR: ON "speed" 130, held to 148), whoosh ("WHOOSH!" WHOOSH_SCR: from 162,
 *  ON "flies" 169, held to 186), nope ("NOPE" NOPE_SCR: ON "it" 364 ("it wasn't"), held to 382), home ("HOME!" HOME_SCR: ON "home" 508, held
 *  to 531), guess ("YOUR GUESS" GUESS_SCR: ON "guess" 593, held to 609). ("QUICK?" + "LONG DRIVE" are the dial's own tags: meterAt; THE CLOCK
 *  = clockAt; THE COMMENT BUBBLE = bubbleAt; THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return {
    sameRoad: f >= 63 && f < 155 ? labelFrom(f, 64, WF.road, 88) : 0,
    sameSpeed: f >= 63 && f < 155 ? labelAt(f, WF.speed, 148) : 0,
    whoosh: f >= 155 && f < 284 ? labelFrom(f, 162, WF.flies, 186) : 0,
    nope: f >= 284 && f < 615 ? labelAt(f, WF.it3, 382) : 0,
    home: f >= 284 && f < 615 ? labelAt(f, WF.home2, 531) : 0,
    guess: f >= 284 && f < 615 ? labelAt(f, WF.guess, 609) : 0,
  };
};

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)). FIRST PASS: the cam pass
 *  re-checks each against the framings. All clear of faces, the hook band 0-75 (.125-.33) and the watermark corner (x < .39, y .066-.125);
 *  max width .86. THOUGHT_SCR = the thought bubble (centre x, y, radius as a fraction of the frame WIDTH; above BEAN's head, its tail dots
 *  toward his head); CLOCK_SCR = THE CLOCK icon (centre x, y, radius / frame width; beside the bubble, never at a chest). */
export const SAMEROAD_SCR: [number, number, number] = [0.5, 0.2, 0.075];
export const SAMESPEED_SCR: [number, number, number] = [0.5, 0.2, 0.075];
export const WHOOSH_SCR: [number, number, number] = [0.5, 0.18, 0.085];
export const NOPE_SCR: [number, number, number] = [0.5, 0.82, 0.085];
export const HOME_SCR: [number, number, number] = [0.5, 0.82, 0.085];
export const GUESS_SCR: [number, number, number] = [0.5, 0.82, 0.075];
export const THOUGHT_SCR: [number, number, number] = [0.6, 0.28, 0.23];
export const CLOCK_SCR: [number, number, number] = [0.2, 0.42, 0.075];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.21, 0.065];
export const TELL_SCR: [number, number, number] = [0.5, 0.8, 0.065];

// ---------------- palettes ----------------
/** cute-eye kit colours (cast_dm_eye / fx_port) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
/** the limb + head kits' colours (cast_rl_* read these names) */
export const RL_PAL = {
  tape: "#ffd23a", tapeHi: "#fff0a0", tapeCase: "#e0403a", tapeCaseDk: "#a8202a", tick: "#241726", sock: "#f8f4ec", sockStripe: "#e0403a",
  heart: "#e8303a", heartHi: "#ff7a7a", heartDk: "#a8182a", chestGlow: "#ff5a4a", brass: "#d8a83a", brassDk: "#8a6a2a", room: "#f08a8a", roomDk: "#b84a5a",
  rib: "#fff0e0", follow: "#ff4a6a", followText: "#ffffff",
};
/** the head / prop kits' colours (cast_tn_* read these names) */
export const TN_PAL = {
  nose: "#e8303a", noseDk: "#a8182a", clown: "#ff2a3a", clownHi: "#ffd0d0", elastic: "#1a1424", brass: "#d8a83a", stampRed: "#e0242a",
  placard: "#fff4dc", placardInk: "#241726", sign: "#fff4dc", signInk: "#241726",
};
/** "Tripback"'s things. BEAN: a TEAL long-sleeved knit (shirt / shirtDk, cream cuffs cuff, collar); PAL: a CORAL long-sleeved shirt (palShirt /
 *  palShirtDk), curly black hair (palHair / palHairDk); PAL's ROUND SNACK (snack / snackDk / wrap / wrapDk / crumb). THE CAR (car / carDk / carHi
 *  a sunny buttercup yellow, trim cream, seats seatRed, tyre / hub, lampOff / lampOn, steer). FX: dust / dustShade, speed arcs (arc). THE BRAIN
 *  (brain / brainDk / brainHi, cap / capDk), THE DIAL (dialFace / dialRim / dialQuick / dialLong / needle), the trip map (map / mapRoad), the
 *  clock (clockFace / clockRim / clockHand), the thought bubble (thought / thoughtRim). THE COUNTRY ROAD: asphalt road / roadDk / roadLine,
 *  verge, gravel; fields lavender / lavenderDk, sunflower / sunflowerDk / sunflowerEye, grass / grassDk / grassHi; hills hillA / hillB /
 *  hillFar; HOME (houseWall / houseRoof / houseRoofDk / houseDoor / houseWin), the windmill (mill / millSail), trees (treeA / treeB / trunk),
 *  hay bales (hay / hayDk), the arrow rock (rock / rockDk / arrowPaint), the mailbox (mailbox / mailboxDk / flag), THE SUN (sun / sunRim), THE
 *  CLOUD (cloud / cloudShade), the cloud-shade tints (fieldCool / hillCool / skyCool), haze. OVERLAYS: labels (labelBg / labelInk / labelRim),
 *  "SAME ROAD" (sameTag / sameInk), "SAME SPEED" (speedTag / speedInk, the speedometer icon speedo / speedoNeedle), "WHOOSH!" (whooshTag /
 *  whooshInk), "NOPE" (nopeTag / nopeInk), "HOME!" (homeTag / homeInk), "YOUR GUESS" (guessTag / guessInk), THE COMMENT BUBBLE (bubbleBg /
 *  bubbleInk / bubbleRim, the car icon carIcon), THE CHEVRON (chevron / chevronInk). */
export const TB_PAL = {
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff",
  // BEAN + PAL
  shirt: "#2ab8b0", shirtDk: "#1a7a80", cuff: "#fff4e4", collar: "#7ae0d0", collarDk: "#1a7a80",
  palShirt: "#ff7a5a", palShirtDk: "#c8483a", palHair: "#2a2030", palHairDk: "#140e18",
  snack: "#e8a85a", snackDk: "#b8743a", wrap: "#fff0f4", wrapDk: "#e8b0c8", crumb: "#f8d8a0",
  // THE CAR
  car: "#ffd04a", carDk: "#d89a1a", carHi: "#fff2b0", trim: "#fff4e4", seatRed: "#e8503a", tyre: "#2a2430", hub: "#f4ecdc", lampOff: "#fff8e0", lampOn: "#fff2a0", steer: "#3a3040",
  // FX
  dust: "#f4e4cc", dustShade: "#d8c0a0", arc: "#ffffff",
  // THE BRAIN + THE DIAL + THE MAP + THE CLOCK
  brain: "#ffa890", brainDk: "#e0707a", brainHi: "#ffd8c8", cap: "#3a8ae8", capDk: "#1a5ab0",
  dialFace: "#fff8e8", dialRim: "#3a3040", dialQuick: "#5ad87a", dialLong: "#ff5a4a", needle: "#e8303a", map: "#f4ecd0", mapRoad: "#8a7a6a",
  clockFace: "#ffffff", clockRim: "#3a8ae8", clockHand: "#241726", thought: "#ffffff", thoughtRim: "#241726",
  // THE COUNTRY ROAD
  road: "#7a7480", roadDk: "#5a5462", roadLine: "#fff4dc", verge: "#e0c890", gravel: "#e8dcc4",
  lavender: "#9a7ae0", lavenderDk: "#6a4ab0", sunflower: "#ffc83a", sunflowerDk: "#d8901a", sunflowerEye: "#6a3a1a",
  grass: "#8ac84a", grassDk: "#4a8a3a", grassHi: "#d8f08a", hillA: "#7ab84a", hillB: "#5a9a4a", hillFar: "#8a9ac8",
  houseWall: "#fff0d8", houseRoof: "#e8784a", houseRoofDk: "#b8503a", houseDoor: "#3a8ae8", houseWin: "#ffe8a0",
  mill: "#fff4e4", millSail: "#f4e0c0", treeA: "#5ab84a", treeB: "#3a9a4a", trunk: "#8a5a3a", hay: "#f0c860", hayDk: "#c8963a",
  rock: "#c8bcb0", rockDk: "#8a7c78", arrowPaint: "#ffffff", mailbox: "#3a8ae8", mailboxDk: "#1a5ab0", flag: "#e8303a",
  sun: "#fff6d0", sunRim: "#ffb04a", cloud: "#ffffff", cloudShade: "#c8c0e8", fieldCool: "#8a80d0", hillCool: "#6a78b8", skyCool: "#8aa0e8", haze: "#ffd8a8",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", sameTag: "#ffffff", sameInk: "#2a1c3a", speedTag: "#3aa8ff", speedInk: "#ffffff",
  speedo: "#fff8e8", speedoNeedle: "#e8303a", whooshTag: "#ffe84a", whooshInk: "#2a1c3a", nopeTag: "#ff4a4a", nopeInk: "#ffffff",
  homeTag: "#5ad87a", homeInk: "#ffffff", guessTag: "#fff4dc", guessInk: "#2a1c3a",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", carIcon: "#ffd04a", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key); rp / rl = pos / look are CAR-LOCAL
 *  (x right, y up, z forward: evaluated with the car's pose at the CURRENT frame, so a riding key moves with the car; a glide between a world
 *  key and a riding key blends both evaluated at the same frame) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number; rp?: boolean; rl?: boolean; lw?: number; lookW?: V3 };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number; rp?: boolean; rl?: boolean; lw?: number; lookW?: V3 } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** a key resolved to WORLD at frame f */
const res = (k: CK, f: number): CK => {
  if (!k.rp && !k.rl) return k;
  const look = k.rl ? carW(f / FPS, k.look) : k.look;
  // (fix) lw + lookW: a PARTLY riding look (lw of the car-local look + the rest of the world point lookW): the camera follows the car loosely
  return { ...k, pos: k.rp ? carW(f / FPS, k.pos) : k.pos, look: k.rl && k.lw !== undefined && k.lookW ? mix3(k.lookW, look, k.lw) : look };
};
// RULE 2: every move lands before its key word. feels shorter 28-36 (frame 0 = the roadside whoosh-by: a pan with the car 0-24, the glide
// 24-46 onto the riding camera C1ride, riding STILL 46-63) || same road / distance / speed 63-130 (C2bend STILL 63-155) || flies by 169-179,
// now the weird part 235-254 (C3ride riding STILL 155-284: the car side-on, THE SUN DISC + THE CLOUD in frame) || the meme 284-615 (C4meme
// riding STILL 284-470 (the U-turn swings the world round, the car holds still in frame), the glide home 470-500, C4home STILL 500-615) || noticed this
// 640-649, tell me below 680-690 (C5ask STILL 615-700) | THE LOOP glide 700-739 -> C1hook = frame 0. (The watermark corner = plain sky / a
// plain hillside, never the sun, a label or a face.)
const Fm = (x: number, y: number, z: number): V3 => at(FARM, x, y, z);
const C5_TURN = 4;
// C1hook (0, 739): the LOW ROADSIDE camera just past S0 on the OUT lane's verge, looking back down the road at the car coming (the car + THE
// SUN DISC below HOOK_CLEAR_Y); the look follows the car (rl) as it whooshes past ON 7
const H0 = roadPt(S0 + 2.2), HR = rightOf(roadYaw(S0 + 2.2));
const C1hook = (f: number) => K(f, Fm(H0[0] - FARM[0] + HR[0] * 3.2, 4.2, H0[2] - FARM[2] + HR[2] * 3.2), [0, 1.4, 0.4], 50, { rl: true });
// C1high (22): the camera has lifted + caught up behind-right ABOVE the car (both heads clear, PAL's lower + nearer), so the glide to the
// front never passes the flat side-on view where PAL hides BEAN
const C1high = (f: number) => K(f, [2.6, 3.9, 0.0], [-0.1, 0.8, 0.3], 50, { rp: true, rl: true });
// C1top (29): high AHEAD on PAL's side, still looking down at the car (the house stays above the frame top while the view swings past
// the west), then it settles down onto C1ride
const C1top = (f: number) => K(f, [1.4, 3.5, 3.0], [0.0, 0.7, 0.2], 50, { rp: true, rl: true });
// C1ride (36-63): riding AHEAD of the car, a touch to PAL's side: both faces over the round bonnet, the road + the fields behind (THE SUN
// DISC off frame to the right, never in the hook band)
const C1ride = (f: number) => K(f, [1.0, 1.5, 3.7], [0.0, 1.12, -0.1], 46, { rp: true, rl: true });
// C2bend (63-155): HIGH behind THE ARROW ROCK looking back down the road (south-south-west): the rock loop near the bottom, THE S-BEND in the
// middle, THE WINDMILL on its hill above the far fields; the labels on the sky at the top
const C2bend = (f: number) => K(f, Fm(-6, 7, -133), Fm(-11.84, 7.0, -113.88), 60);
// C3ride (155-192): riding FRONT three-quarter on PAL's side (lower + wider than C4meme): both faces, the fields streaming ("WHOOSH!" on
// the sky at the top); then the camera rises + swings round the car's nose (192-226) onto C3sun (226-284): riding HIGH on BEAN's side,
// a little ahead, looking back across the car to the west: both faces (PAL's up beside BEAN's), the whole round car, THE SUN DISC low
// over the hills on the left (it drifts toward the centre as the road bends; THE CLOUD drifts over it 236-252, in frame)
const C3ride = (f: number) => K(f, [1.5, 1.45, 3.4], [-0.15, 1.25, 0], 50, { rp: true, rl: true });
// (QA A2) a touch BEHIND the seats + aimed higher: THE SUN DISC + THE CLOUD sit lower + further right, clear of the watermark corner
const C3sun = (f: number, lz = 0.25) => K(f, [-2.4, 3.6, -1.0], [0.1, 2.5, lz], 84, { rp: true, rl: true });
// C3over (209): the swing's midpoint, high over the bonnet (the turn spreads evenly over 192-226: no whip)
const C3over = (f: number) => K(f, [-1.8, 4.6, -0.4], [0.0, 0.6, -0.1], 70, { rp: true, rl: true });
// C4meme (284-470): riding FRONT three-quarter (ahead, on PAL's side): both faces from the chest up over the round bonnet, the head tops at
// ~0.5 H or lower so THE THOUGHT BUBBLE + CLOCK_SCR sit clear above; labels at the bottom (until 470; then the glide home)
const C4L: V3 = [1.1, 1.75, 4.6], C4T: V3 = [-0.15, 1.62, -0.1];
const C4meme = (f: number) => K(f, C4L, C4T, 42, { rp: true, rl: true });
// C4arr (505-516): (QA A4 / B5) C4meme RIDES on through THE ZIP and glides 486-505 onto a HIGHER, wider RIDING camera (car-local: ahead
// on PAL's side, 4.6 m up, above every roof): it rides the whole swing into the drive, so the heads keep their side-by-side spacing (never
// stacked, BEAN's wheel fist never near PAL's face) while the world swings round below; its look leans 10 % toward THE MAILBOX (lw), so
// the mailbox crosses the frame ABOVE the heads 505-509 and boings in frame ON 508;
// the car parks 516, then the glide 516-528 onto C4home
const C4arr = (f: number) => K(f, [1.5, 4.6, 4], [-0.5, 2, -1], 64, { rp: true, rl: true, lw: 0.9, lookW: [MAILBOX_P[0], 1.0, MAILBOX_P[2]] });
// C4home (528-615): the SAME framing as C4meme in the parked car's frame at HOME (world-fixed): the same head positions under THE BUBBLE
const C4home = (f: number) => K(f, parkW(C4L), parkW(C4T), 42);
// C5ask (615-700): in front of the parked car at HOME: BEAN looking into the lens, THE COMMENT BUBBLE above, THE CHEVRON below; turned a
// little NORTH so THE SUN DISC + sky show beside the roof
const C5P = parkW([1.75, 1.55, 3.9]), C5T0 = parkW([0, 1.2, -0.1]);
const C5T: V3 = (() => { const d = sub(C5T0, C5P), th = (C5_TURN * Math.PI) / 180; return [C5P[0] + d[0] * Math.cos(th) - d[2] * Math.sin(th), C5T0[1], C5P[2] + d[0] * Math.sin(th) + d[2] * Math.cos(th)]; })();
const C5ask = (f: number) => K(f, C5P, C5T, 52);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(10), C1high(21), C1top(29), C1ride(36), C1ride(63)],
  2: [C2bend(63), C2bend(155)],
  3: [C3ride(155), C3ride(192), C3over(209), C3sun(226, -0.1), C3sun(284, -0.6)],
  4: [C4meme(284), C4meme(486), C4arr(505), C4arr(516), C4home(528), C4home(615)],
  5: [C5ask(615), C5ask(700), C1hook(739)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export type Path = { k: CK[]; rest: [boolean, boolean] };
export const RIDE: Record<number, Path[]> = {
  // (QA B11) shot 1: ONE continuous eased flight 10 -> 36 (roadside -> high over PAL's side -> ahead): no 90-degree whip at 30-33, the house
  // never crosses the watermark corner
  1: [{ k: [C1hook(10), C1high(21), C1top(29), C1ride(36)], rest: [true, true] }],
  // (QA B4) shot 3's swing round the nose: one eased flight through a high midpoint
  3: [{ k: [C3ride(192), C3over(209), C3sun(226, -0.1)], rest: [true, true] }],
};
/** camera shakes: [frame, amplitude] (the whoosh-by 7 (small), THE ARRIVAL's stop 516). Never at the loop seam. */
const KICKS: [number, number][] = [[7, 0.00025], [516, 0.0004]];

const camKey = (ks0: CK[], f: number): Cam => {
  const ks = ks0.map((k) => res(k, f));
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[Math.min(i + 1, ks.length - 1)];
  if (f >= Bk2.f) return { pos: Bk2.pos, look: Bk2.look, fov: Bk2.fov, roll: Bk2.roll ?? 0 };
  const Tn = Bk2.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, Bk2.look, g);
  const dA = sub(A.pos, A.look), dB = sub(Bk2.pos, Bk2.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (Bk2.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Bk2.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk2.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const camPathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k.map((k) => res(k, f)), f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[i + 1], Tn = Bk2.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk2) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
/** the story camera WITHOUT the kicks */
export const camBase = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  return Q ? camPathAt(Q, f) : camKey(CAMS[id], f);
};
/** the story camera at (id, f): camBase + the kicks (world.ts applies cam.rotateZ(roll)) */
export const camAt = (id: number, f: number): Cam => {
  const b = camBase(id, f);
  const c: Cam = { pos: b.pos, look: b.look, fov: b.fov, roll: b.roll };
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
// mild lens blur only (backgrounds stay readable; the far hills soften): [frame, cInf], linearly blended between keys (no pops); equal at
// THE LOOP's ends (739 == 0); steps only on the cuts. The focus rides with BEAN's head (headRestPt).
const DOFK: [number, number][] = [[0, 0.03], [62, 0.035], [63, 0.005], [154, 0.005], [155, 0.04], [283, 0.04], [284, 0.035], [614, 0.035], [615, 0.035], [700, 0.035], [TOTAL, 0.03]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u, focus: (g: number) => headRestPt("bean", g / FPS) };
};
