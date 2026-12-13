// "Earworm" (A SONG STUCK IN YOUR HEAD = A TINY PIECE ON REPEAT; CHEWING GUM BLOCKS IT): Bean Stories short, timed to
// ~/earworm-short/voice/words.json (61 words, the last word "facts." ends 23.59 s = frame 708; voice.wav 23.74 s; a 0.8 s pause is already
// in the voice before "Now the weird part" (finish. ends 297 -> Now 352)). TOTAL 743 frames (24.77 s) = the voice + a ~1.2 s loop tail (the
// FOLLOW sign POOFs, the pantry door swings shut, BEAN stops chewing and the notes creep back = frame 0). The mix is exactly MIX_SAMPLES =
// 1188800 samples at 48 kHz.
// THE FACT (SCRIPT.md): an earworm (involuntary musical imagery) is usually a SHORT FRAGMENT of a song (often the chorus) looping, not the
// whole song (Williamson et al., Psychology of Music 2012; Beaman & Williams, Br J Psychol 2010). THE TWIST: CHEWING GUM reduces earworms,
// because chewing occupies the speech-motor / articulatory system your "inner voice" uses to rehearse the tune: your mouth secretly SINGS
// ALONG (subvocal rehearsal) (Beaman, Powell & Rapley, Q J Exp Psychol 2015: "Want to block earworms from conscious awareness? B(u)y gum!").
//
// ===================== THE CHANNEL UPDATE (2026-12-11, user-approved standard; fourth use after "Home Smell", "Foot Six", "Face Glow") =========
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Earworm.tsx exactly like glow): "SONG STUCK / IN YOUR / HEAD?" ("HEAD?"
//   yellow), white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band
//   (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345 of the frame height), eases out by HOOK_OUT 75, the key word punches on "head?" 32
//   (HOOK_PULSE). FRAME 0's composition leaves room for it: BEAN's hair top AND the top of the note ring sit BELOW HOOK_CLEAR_Y 0.37 in C1hook
//   from 0 to 75; nothing important (his face, a note, the sun, a bright window edge, the pantry) under the letters. Captions OFF while the
//   hook says the same words (CAP_OFF 0-42: "Got a song stuck in your head?").
// 2 SHORT: 24.8 s, 5 shots, 4 hard cuts (103, 330, 444, 593), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Got a song stuck in your head? Try this."), ONE explanation (a tiny piece on repeat: the brain jukebox
//   103-297), ONE twist ("Now the weird part. Chew gum." 352-418 -> why: the mouth secretly sings along 444-574 -> "No mouth, no song." 593-631),
//   the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("head" 32, "tiny piece" 127-137, "repeat" 179, "loop" 266, "finish"
//   283, "gum" 407, "sings" 552, "No mouth, no song" 593-619): glides >= 18 frames, eased, never a whip, never through a wall / prop /
//   character + 4 HARD CUTS (103 "It's" INTO HIS HEAD (the match cut: the spinning note ring -> the spinning record); 330 (in the pause) back
//   to THE KITCHEN; 444 "Scientists" INTO HIS MOUTH (backstage); 593 "No" back to THE KITCHEN: THE MEME + FOLLOW) + THE LOOP (742 flows
//   into 0: the camera glides from C5follow back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE KITCHEN "sunny" (a cosy kitchen in the LOW late-afternoon sun: the warm sun slants
//   in through the window in the LEFT wall (screen-left; bearing 200 / el 6) across BEAN: a warm feathered strip + long shadows toward
//   screen-right and the lens, blue shade elsewhere, haze + motes) -> THE HEAD "head" (the brain jukebox room: the jukebox's warm neon + a
//   hanging bulb + the low sun through his two round EYE WINDOWS in the back wall: a backlight, violet-blue shade) -> "sunny" again ->
//   **THE TURN "Now the weird part" (352, C3turn STILL): BEAN YANKS THE PANTRY DOOR open (352-358) and the warm golden light of the pantry's
//   bulb FLOODS out over him ("pantry", LOOK_RAMPS sunny -> pantry 352-372): the gum pack on the shelf glows like treasure. The cause (the
//   door + the bulb inside) and the effect (the flood across BEAN + the floor) in ONE frame** -> THE MOUTH "stage" (backstage: a little
//   theatre inside his mouth: a warm spotlight on a visible lamp + footlights + the low sun pouring in between the teeth through the parted
//   lips at the back: a backlight) -> "pantry" (the meme + FOLLOW) -> THE LOOP: the pantry door swings shut by itself (700-712: a draught,
//   a creak) = "pantry" -> "sunny" 700-716, so 743 == 0.
// 4 FACES one feeling per line (annoyed + twitching / "try this" pointing / the jukebox: smug machine, the worker sweating -> defeated /
//   fed up -> treasure awe -> CHOMP bliss / the singer: blissful -> stuck + confused -> caught / THE MEME / proud FOLLOW). THE MEME ONLY at the
//   peak (593-652): "THE SMUG CHEW" (memeAt): heavy HALF-LIDDED eyes, ONE brow cocked, a slow exaggerated side-to-side chew, the head tipped
//   back a touch; the last droopy leftover notes round his head POP LIKE SOAP BUBBLES one by one (596-619: a wobble, a shimmer, a pop into a
//   few round droplets) while he blows ONE big ROUND glossy PINK BUBBLE (600-618) that POPS on "song" 619 and snaps back onto his lips; he
//   just keeps chewing, unbothered, eyes still half-lidded (619-652). New: no earlier short used it (glow = one-eye-open nightlight; six =
//   side-eye of betrayal; smell = green puffer; pulse = THE NOPE recoil; spare = shoplifter whistle; mirror = spliced face; float = forced grin
//   + twitch; rumble = tongue-out rocker; ghost = see-through horror; shower = diva; twonose = deadpan mugshot; ruler = swoon; eigengrau = head
//   lid; swallow = sunglasses; nose = cross-eyes; onion = tear fountains; blind = hands-on-cheeks; finger = x-ray bones; headrush = toilet
//   strain; blush = tomato red; voice = heart eyes; tickle = laugh explosion; sneeze = shockwave; chili = bulging eyes; hangry = rage; jerk =
//   the falling ape; yawn = the enormous yawn): NOT a wink, NOT a one-eye stare, NOT cross-eyed, NOT a side-eye: half-lidded SMUG + the bubble.
// Every character GENERIC: BEAN (the glow / six / smell BEAN: same drawing, striped tee with SHORT SLEEVES, messy hair, red nose; STANDING
// (he never sits, never walks) in navy joggers + socks: his kitchen); THE JUKEBOX WORKER (shot 2: a tiny generic bean stagehand in blue
// overalls + a yellow cap, a sweaty brow; no name, no badge text); THE SINGER (shot 4: a tiny generic bean crooner in a sparkly purple
// jacket + a bow tie, a quiff; no name). No logos, brands, real people or platform UI. THE GUM PACK is GENERIC (a plain mint-green pack with a
// white stripe + a few pink pellets; NO logo, NO word). The FOLLOW sign is the generic pink pill on a pole.
// CHANNEL SAFETY (highest priority; six + glow QA lessons): NO hand pose may read as an obscene gesture in ANY frame (never a lone upright
// middle finger; blends + flips included). THE ONE POINT ("Try this" 61) is a clear INDEX with the THUMB VISIBLE and the other three fingers
// CURLED, aimed at the lens on a DIAGONAL (never straight up, never edge-on, never the middle finger). Every other hand is OPEN (palms on
// his temples, the shrug), a GRIP (the pantry handle, the gum pack, the REPEAT button cap, the mic stand, the FOLLOW pole) or a FIST.
// Nothing lewd or phallic: no long rounded skin-coloured shapes at hip level (the mic stand is thin chrome at the singer's CHEST, the
// speaker horns hang high from the palate, the tonearm is up on the jukebox), no hands at the crotch or lap (the resting hands hang OUT at
// his sides), no stretched forearms (clamp every IK reach: if a contract point is out of reach TELL THE LEAD), no tube-, worm-, tadpole- or
// sperm-like fx (the NOTES are classic ♪ / ♫ GLYPHS, never comets / tails / trails; the gum is a ROUND blob / a ROUND bubble, never a
// stretched string; the soap-bubble pops are round droplets), no nose-picking read (the gum pellet is TOSSED into his mouth from chest
// height and caught: no hand at his face), no tongue gags (no tongue anywhere: the mouth set's floor is a plank STAGE). Arms never tangle
// across the chest (each hand stays on its own side; moves go out through the sides) or swing across faces. Faces are never cropped in
// close-ups. Signs have poles. Labels >= 6 % of the frame height and visible ON their key word ("REPEAT" 179, "99%" 283). Slates / labels
// appear only after the camera LANDS, never over a face.
// Watermark + captions + the hook text on (Earworm.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft
// lines. No floating box sets. Every set has a VISIBLE light source. The effect must READ at phone size with STRONG contrast (glow QA): the
// notes are bold saturated glyphs with a thick ink edge, the slice glows hot against a dark record, the gum is hot pink.
// World units metres. PLACES (separate world offsets):
//   HOME (0,0,0)       THE KITCHEN (shots 1 hook, 3 the turn + the gum, 5 the meme + follow = THE LOOP): a cosy kitchen at low afternoon sun;
//                      BEAN STANDS at BEAN_L facing +z (his RIGHT = -x = screen-left in the front cameras); the WINDOW in the LEFT wall (x
//                      ROOM_X0, screen-left) with the low sun outside; the counter + sink along the back wall (screen-left); THE PANTRY (a tall
//                      cupboard right beside him on screen-right: its door hinged on its RIGHT edge swings out toward the lens; a warm BULB
//                      inside; THE GUM PACK on the middle shelf's front edge, in reach of his LEFT hand).
//   HEAD (1000,0,0)    THE JUKEBOX ROOM (shot 2): a round cosy attic room under his skull dome: THE JUKEBOX (centre back) with its RECORD
//                      behind a glass window (THE SLICE: a tiny highlighted wedge), the TONEARM, the MARQUEE progress bar ("99%"), the
//                      SPEAKER grille; THE REPEAT BUTTON on its pedestal (screen-right); THE WORKER beside it; two round EYE WINDOWS in the back
//                      wall look out on the kitchen (the low sun behind them).
//   MOUTH (2000,0,0)   BACKSTAGE (shot 4): a little theatre inside his mouth: a plank STAGE (it BOUNCES with every chew: the jaw), a red
//                      velvet palate arch above, the TEETH framing the back opening (the parted LIPS: the kitchen + the low sun outside), a
//                      side curtain screen-right, THE SINGER at his MIC STAND half behind it, two brass SPEAKER HORNS hanging from the palate
//                      (IN: the jukebox's notes come down; OUT: the singer's notes go back up = THE LOOP), THE GUM BLOB, a spotlight + footlights.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 743;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1188800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
export const HEAD: V3 = [1000, 0, 0];
export const MOUTH: V3 = [2000, 0, 0];

/** THE HOOK TEXT (lead overlay, Earworm.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's hair top + the note ring's top must sit below HOOK_CLEAR_Y in C1hook while it shows (cast + fx + the cam pass
 *  check it). The key word punches on "head?" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["SONG STUCK", "IN YOUR", "*HEAD?*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [32];
/** THE PAUSE (frames, [a, b)): the 0.8 s of silence after "...can't finish." (ends 297) before "Now the weird part" (352). Shot 2 holds the
 *  stuck "99%" (flashing) + the jumping needle on a still camera to the HARD CUT 330, then THE TURN's kitchen wide (C3turn) waits for "Now"
 *  (BEAN annoyed, the ring circling, the jingle audible). CAP_OFF = captions hidden: 0-42 (the hook text already says it). */
export const PAUSE: [number, number] = [297, 352];
export const CAP_OFF: [number, number] = [0, 42];
/** THE LOOP period + THE JINGLE. 743 = 6 x 123.83: LOOP_N = 6 whole cycles per loop; one cycle = EAR_P = 123.83 frames = ONE PASS OF THE
 *  2-BAR EARWORM JINGLE (4/4 at 116.3 BPM; frame 0 = the downbeat of bar 1); BEAT_P = EAR_P / 8 = 15.48 frames = one beat. Every periodic
 *  idle in a looping shot (1 hook, 5 follow: the note ring's orbit + bob, the eye twitch, the breathing, curtain sway) is written as a
 *  function of cyc(f, k) (k whole), or is still at 0 and 743. The audio jingle uses the SAME grid (it is in phase at 0 and 743). */
export const LOOP_N = 6;
export const EAR_P = TOTAL / LOOP_N;
export const BEAT_P = EAR_P / 8;
export const BPM = (60 * FPS) / BEAT_P;
/** (kit compat names) */
export const GLOW_P = EAR_P;
export const RING_P = EAR_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the kitchen at low sun; C1hook STILL 0-85 -> push -> C1push 103) ----
  got: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG + whole, centred BELOW THE HOOK TEXT, in his sunny kitchen,
                  //   ANNOYED (brows down + knitted, a flat tight mouth, one eye TWITCHING on the beat: hookAt.twitch), both OPEN palms pressed
                  //   to his TEMPLES (elbows OUT at his sides: never across his face), a RING of 8 bold ♪ / ♫ notes CIRCLING his head
                  //   (notesAt / noteAt: orbiting + bobbing on the beat from frame 1, loop-safe)
  song: 10,       // "Got a SONG stuck in your HEAD?": the ring bobs on the jingle's beat, his eye twitches every 2 beats; "head?" 32 = the hook
  head: 32,       //   word punches + the ring flares (notesAt.flare: the notes swell + spin ahead), his head judders
  try: 61,        // "TRY THIS." 61-81: he points at the viewer with his RIGHT hand (a clear INDEX, the thumb visible, three fingers curled,
  this: 69,       //   on a diagonal: hookAt.point 56-82), a knowing "listen" look; the LEFT palm stays on its temple; the hand returns to the
                  //   temple 82-90 as the camera PUSHES into his head (85-103; face WHOLE; the ring spins faster) -> HARD CUT 103
  // ---- shot 2 THE JUKEBOX ROOM (HARD CUT 103 match cut: the spinning ring -> the spinning record; C2record STILL 103-150 -> glide ->
  //      C2button STILL 172-194 -> glide -> C2wide STILL 214-330) ----
  its: 103,       // "It's USUALLY just a TINY (127) PIECE (137) of the song, (150)": the record spins behind the jukebox glass; on "tiny" 127 the
  tiny: 127,      //   rest of the record DIMS grey and ONE TINY WEDGE (THE SLICE, ~1/10 of the disc) LIGHTS UP hot yellow; on "piece" 137 the
  piece: 137,     //   needle (tonearm) sits IN the slice and the slice pulses on the beat (jukeAt.slice / dim)
  song2: 150,     //   -> the camera glides to the REPEAT button (150-172)
  stuck2: 166,    // "STUCK on REPEAT (179).": the big red button's cap sinks (172-179) and STICKS DOWN with a clunk on "repeat" 179 (jukeAt.press
  repeat: 179,    //   + stuck), its "REPEAT" lettering + a loop-arrows ring LIGHT UP (>= 6 % of the frame height in C2button); -> glide 194-214
  your2: 208,     // "Your BRAIN keeps REPLAYING it,": C2wide STILL: the whole room: the jukebox + the button + THE WORKER; the worker grabs the stuck
  brain: 215,     //   button cap with BOTH hands and TUGS it up (jukeAt.tug 215-245: heaving, sweating, feet braced); it springs back down
  replaying: 232, //   (jukeAt.tumble 247 "it,": the worker tumbles onto his bottom, dizzy stars)
  it: 247,
  loop: 266,      // "like a LOOP (266) it can't FINISH (283).": the needle reaches the END of the slice and JUMPS BACK to its start (jukeAt.jump
  finish: 283,    //   266: a spring hop of the tonearm; the slice flashes), the marquee progress bar has crawled to "99%" and on "finish" 283 it
                  //   STALLS + FLASHES red (jukeAt.flash 283-330, a 2 Hz two-drawing alternation, never a strobe) while the needle keeps jumping
                  //   back every 2 beats; the worker flops flat on the floor, defeated (290-330: arms out at his sides, never at his face)
  // ---- shot 3 THE TURN + THE GUM (HARD CUT 330 in the pause; C3turn STILL 330-376 -> glide -> C3chew STILL 396-444) ----
  now: 352,       // "NOW the WEIRD (362) PART (369).": THE TURN: BEAN (annoyed, the ring circling) snaps his head toward the pantry, his LEFT
  weird: 362,     //   hand grabs the handle (349-353) and YANKS the door open (352-358, an overshoot + settle 364): the pantry bulb's warm gold
  part: 369,      //   light FLOODS out over him (LOOK sunny -> pantry 352-372); the gum pack on the shelf GLINTS (treasure); awe 358-376
                  //   -> his LEFT hand takes the pack (362-368) and brings it OUT to chest height at his left side (368-376)
  chew: 399,      // "CHEW (399) GUM (407).": (glide 376-396) he SHAKES the pack (384-390), ONE pink pellet flips up in an arc (390-399) and he
  gum: 407,       //   CATCHES it in his mouth on "chew" 399 (no hand near his face); "GUM" 407: THE FIRST BIG CHOMP (chewAt: a huge
                  //   satisfying jaw squash, cheeks bulging, eyes squeezed in bliss); the ring of notes FLINCHES (notesAt.flinch 407) and
                  //   wobbles; he keeps chewing (one chew per beat), relieved, to the cut
  // ---- shot 4 BACKSTAGE IN THE MOUTH (HARD CUT 444; C4stage STILL 444-506 -> glide -> C4singer STILL 528-593) ----
  scientists: 444,// "SCIENTISTS found that CHEWING (474) GUM (484) BLOCKS (490) it,": inside his mouth: the little stage; notes float down out of
  chewing: 474,   //   the IN horn to THE SINGER (half hidden in the wings, crooning into his mic with his eyes closed) and his notes float back
  gum2: 484,      //   UP into the OUT horn (the loop); gentle chews rock the stage (444-474); "CHEWING" 474: BIG chews: the stage floor BOUNCES
  blocks: 490,    //   (chewAt.jaw: the jaw); "gum" 484: a big ROUND PINK GUM BLOB drops onto the stage and hops toward the mic; "BLOCKS" 490:
                  //   it SPLATS onto the mic: the mic head + the singer's hands are gummed in a pink blob (gumAt / stageAt.splat); his notes
                  //   stop, the last ones FIZZLE into grey puffs; the incoming notes stop too (the loop is broken)
  because: 514,   // "because your MOUTH (529) SECRETLY (538) SINGS (552) ALONG (560).": he tugs at the gummed mic (495-526), confused; the camera
  mouth: 529,     //   glides in (506-528); "SECRETLY" 538: the side curtain whips open (538-546: caught!) and he freezes, eyes darting; "SINGS"
  secretly: 538,  //   552 (still): he tries to sing anyway: a pink BUBBLE swells out of the gummed mic (552-558) and POPS (558) with one sad
  sings: 552,     //   grey fizzle note; "along" 560: a sheepish shoulder shrug at the lens (560-593)
  along: 560,
  // ---- shot 5 THE MEME + FOLLOW + THE LOOP (HARD CUT 593; C5meme STILL 593-627 -> glide -> C5follow STILL 645-705 (3/4 from the right: the window + the low sun screen-left) -> glide -> C1hook STILL 731-743)
  no: 593,        // "NO MOUTH (599), NO (613) SONG (619).": THE MEME "THE SMUG CHEW" in the pantry light: the RECORD SCRATCH 593 (the leftover
  mouth2: 599,    //   droopy grey notes round his head JOLT: notesAt.scratch); the notes POP like soap bubbles one by one (596-619); he blows ONE
  no2: 613,       //   big round pink bubble (600-618) that POPS on "song" 619 and snaps back onto his lips; the smug half-lidded chew to 652
  song3: 619,
  follow: 653,    // "FOLLOW for more weird body FACTS (693).": (glide 627-645) the FOLLOW sign pops up on its pole in his LEFT hand (648-656, landing ON "Follow",
  facts: 693,     //   screen-right, high beside his head, never across his face); a proud chewing grin, a wink on "facts" 693
  loop2: 700,     // THE LOOP: the sign POOFs (700-706); the pantry door swings SHUT by itself (700-712) -> the light goes back to "sunny"
  end: 743,       //   (700-716); the camera glides to C1hook (705-731); he slows + STOPS chewing (708-722) -> the notes creep back one by one
                  //   (712-736) -> annoyed again, palms to his temples (714-734), the twitch = frame 0
} as const;

export type Look = "sunny" | "pantry" | "head" | "stage";
export type Place = "home" | "head" | "mouth";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 103, look: "sunny", place: "home", light: "golden" },     // THE HOOK: "Got a song stuck in your head? Try this." (0-81)
  { id: 2, a: 103, b: 330, look: "head", place: "head", light: "golden" },    // THE JUKEBOX ROOM (HARD CUT): "It's usually just a tiny piece ... can't finish." (103-297)
  { id: 3, a: 330, b: 444, look: "sunny", place: "home", light: "golden" },   // THE TURN (HARD CUT in the pause; sunny -> pantry 352-372) + "Chew gum." (352-418)
  { id: 4, a: 444, b: 593, look: "stage", place: "mouth", light: "golden" },  // BACKSTAGE (HARD CUT): "Scientists found ... sings along." (444-574)
  { id: 5, a: 593, b: 743, look: "pantry", place: "home", light: "golden" },  // THE MEME + FOLLOW + THE LOOP (HARD CUT; pantry -> sunny 700-716) (593-708)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["sunny", "pantry", 352, 372, "home"],    // THE TURN "Now the weird part": the pantry door yanked open, its bulb's warm gold floods out
  ["pantry", "sunny", 700, 716, "home"],    // THE LOOP: the pantry door swings shut (700-712): back to the hook's light
];
/** shots that share another shot's (frozen) sun: every kitchen shot uses the hook's view (one world bearing everywhere; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 3: 1, 5: 1 };
export const CUTS = [103, 330, 444, 593];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (5) share the hook spot; THE LOOP: endAt at 743 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 5;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every kitchen shot */
export const inHome = (id: number) => inPlace(id, "home");
/** which 3D layer Earworm.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- story state helpers ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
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
/** a point a fraction u (0..1) along a 3D polyline (constant speed) */
export const along3 = (P: V3[], u: number): V3 => {
  const L: number[] = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
  const d = clamp01(u) * L[L.length - 1];
  let i = 1;
  while (i < P.length - 1 && d > L[i]) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), A = P[i - 1], B = P[i];
  return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k];
};
export const polyLen3 = (P: V3[]) => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]); return s; };
/** a damped impact envelope: a at frame f0, decaying with `decay` frames; 0 before it */
export const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** a damped SPRING (boing): 0 before f0, then overshoots + settles to 1 (k = the bounce frequency per frame, d = the decay in frames) */
export const spring = (f: number, f0: number, k = 0.55, d = 5) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0) / d) * Math.cos((f - f0) * k));
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
export const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period EAR_P = 123.83 frames = one 2-bar jingle pass) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT: phase 0..1 inside the current beat (0 = ON the beat; 8 beats per jingle pass, 48 per loop: loop-safe) + the beat index 0..47 */
export const beatPh = (f: number) => cyc(f, 8);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 8) / TOTAL);
/** (kit compat) ring / glint phases = cyc */
export const ringPh = (f: number) => cyc(f);
export const GLINT_P = RING_P;
export const glintPh = (f: number) => cyc(f);
export const RUB_P = 16;
export const rubAt = (f: number, f0: number) => (f < f0 ? 0 : smooth((f - f0) / 4) * Math.sin(((f - f0) / RUB_P) * Math.PI * 2));
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE EYE TWITCH (loop-safe): a short flutter on every 2nd beat (beats 0, 2, 4, ...: beat 0 = frame 0) */
const twitchAt = (f: number) => (beatIdx(f) % 2 === 0 ? Math.max(0, 1 - beatPh(f) * 3.2) : 0);
/** THE HOOK (shot 1, 0-103). Values at frame 0 == endAt(5) at 743 (THE LOOP).
 *  annoy (0..1 THE ANNOYED face: brows down + knitted, a tight flat mouth, eyes narrowed at the lens: 1, eased to 0.4 while pointing),
 *  temples (0..1 BOTH OPEN palms pressed to his temples, elbows OUT at his sides: 1; the RIGHT hand leaves while pointing), point (0..1 "Try
 *  this": his RIGHT hand leaves the temple and POINTS at the lens on a diagonal (a clear index, thumb visible, three fingers curled): up
 *  56-61, held, back to the temple 82-90), knowing (0..1 a knowing "listen to me" look while pointing: brows up a touch, a half smile 56-88),
 *  twitch (0..1 THE EYE TWITCH: his LEFT eye (screen-right) flutters on every 2nd beat: loop-safe; = notesAt.twitch), judder (envelope
 *  "head?" 32: a quick head shake), push (0..1 the camera push into his head 85-103: for fx (the ring spins faster) + the match cut), pump
 *  (-1..1 the breathing idle: cycSin, loop-safe). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { annoy: 0, temples: 0, point: 0, knowing: 0, twitch: 0, judder: 0, push: 0, pump: 0 };
  if (id !== 1) return Z;
  const point = keys(f, [[56, 0], [61, 1], [82, 1], [90, 0]])[0], knowing = keys(f, [[56, 0], [60, 1], [82, 1], [88, 0]])[0];
  return { annoy: 1 - 0.6 * knowing, temples: 1, point, knowing, twitch: twitchAt(f) * (1 - knowing), judder: wob(f, 32, 1, 6), push: ramp(T(f), T(85), T(18)), pump: cycSin(f) };
};

/** THE EARWORM INTENSITY (the shared contract of fx (the NOTE RING round BEAN's head), props (the notes flying in the head + the mouth),
 *  cast (the twitch / the annoyed face), lightfx (the notes' soft glow) and the AUDIO (the jingle level + muffle)).
 *  level (0..1 how loud / bright the earworm is: 1 = full ring, saturated, bouncing; 0 = gone), muffle (0..1 the gum's effect: the notes go
 *  grey, droop, wobble + shrink, the jingle low-passes), spin (rad: the ring's orbit angle, loop-safe: two orbits per jingle pass), beat
 *  (0..1 the beat phase, 0 = on the beat), bob (0..1 a little hop of every note ON the beat: loop-safe), twitch (the eye-twitch envelope),
 *  flare (envelope "head?" 32: the notes swell + spin ahead), flinch (envelope "gum" 407: the notes recoil + wobble), scratch (envelope
 *  593: THE RECORD SCRATCH: the leftover notes jolt sideways), fizzle (0..1 the notes in the mouth fizzle out 490-505).
 *  Shot by shot: 1 full (level 1, muffle 0; frame 0 == 743); 2 full (the jukebox room: the notes fly out of the speaker on the beat); 3 full
 *  -> the flinch 407 -> chewing: level .8, muffle .25 by 437; 4 level .8 muffle .2 -> "chewing" 474: muffle up to 1 by 490 -> fizzle 490-505
 *  -> 0; 5 the LEFTOVERS: level .55 (droopy grey notes) popping one by one 596-619 (noteAt.pop) -> 0 -> THE LOOP: back 712-736 -> 1. */
export const notesAt = (id: number, t: number) => {
  const f = t * FPS, beat = beatPh(f), bob0 = Math.max(0, 1 - beat * 2.5) ** 2;
  let level = 1, muffle = 0, fizzle = 0;
  if (id === 3) { const k = ramp(T(f), T(407), T(12)); level = 1 - 0.2 * k; muffle = 0.78 * k; }   // QA B8: the notes go GREY on the chomp (>= .7 by 419)
  else if (id === 4) { muffle = 0.4 + 0.6 * ramp(T(f), T(474), T(16)); fizzle = ramp(T(f), T(490), T(15)); level = 0.8 * (1 - fizzle); }
  else if (id === 5) {
    const back = ramp(T(f), T(712), T(24));
    level = f < 700 ? 0.55 * (1 - ramp(T(f), T(612), T(10))) : back; muffle = f < 700 ? 0.6 : 0.6 * (1 - back);
  }
  const extra = id === 1 ? 0.9 * glide((f - 32) / 14) + 2.2 * glide((f - 85) / 18) : 0;
  return {
    level, muffle, spin: 2 * Math.PI * cyc(f, 2) + extra, beat, bob: bob0 * (1 - muffle), twitch: twitchAt(f) * level,
    flare: id === 1 ? wob(f, 32, 1, 9) : 0, flinch: id === 3 ? wob(f, 407, 1, 10) : 0, scratch: id === 5 ? wob(f, 593, 1, 7) : 0, fizzle,
  };
};
/** THE NOTE RING (shots 1, 3, 5; fx draws it round BEAN's head: cast headAt + off). NOTE_N notes; note i: glyph ("♪" even, "♫" odd), col
 *  (index into EW_PAL.note), off (metres, RELATIVE TO HIS HEAD CENTRE: the orbit (radius NOTE_RING_R, tilted NOTE_RING_TILT so the near side
 *  dips: an ellipse on screen, lifted NOTE_RING_DY) + the beat bob + the muffle droop), front (true while on the near half: drawn IN FRONT of
 *  the head card, else behind it), on (0..1 its scale: 1 normally; the loop return fades note i in at 712 + 3i), pop (0..1 THE SOAP-BUBBLE
 *  POP in the meme: from POP_F[i] over 6 frames: a wobble-swell to 1.3 + an iridescent shimmer, then it bursts into 4-6 round droplets; after
 *  it, on = 0), size (metres, the glyph height), grey (0..1 = muffle: tint toward EW_PAL.noteGrey). Never inside the hook-text band (C1hook
 *  0-75: every note below HOOK_CLEAR_Y), never over his eyes (the near side passes over his forehead, above the eye line). */
export const NOTE_N = 8, NOTE_RING_R = 0.36, NOTE_RING_TILT = 0.28, NOTE_RING_DY = 0.17, NOTE_SIZE = 0.12;
export const POP_F = [596, 599, 602, 605, 608, 611, 615, 619];
export const noteAt = (id: number, t: number, i: number) => {
  const f = t * FPS, N = notesAt(id, t), a = N.spin + (2 * Math.PI * i) / NOTE_N, droop = N.muffle * 0.09;
  const hop = 0.035 * N.bob * (i % 2 ? 1 : 0.7) + 0.03 * N.flare * Math.sin(a * 2), jolt = 0.05 * N.scratch * (i % 2 ? 1 : -1);
  const r = NOTE_RING_R * (1 + 0.12 * N.flare + 0.08 * N.flinch * Math.sin(f * 0.9 + i)) * (1 - 0.15 * N.muffle);
  const off: V3 = [r * Math.cos(a) + jolt, NOTE_RING_DY + hop - droop - r * Math.sin(a) * Math.sin(NOTE_RING_TILT) * 0.5, r * Math.sin(a) * Math.cos(NOTE_RING_TILT)];
  let on = N.level > 0.01 ? 1 : 0, pop = 0;
  if (id === 5) {
    if (f >= 700) on = smooth((f - (712 + 3 * i)) / 8);
    else { pop = f < POP_F[i] ? 0 : clamp01((f - POP_F[i]) / 6); if (f >= POP_F[i] + 6) on = 0; }
  }
  if (id === 2 || id === 4) on = 0; // the ring is only round BEAN (props own the notes in the head + the mouth)
  return { glyph: (i % 2 ? "♫" : "♪") as "♪" | "♫", col: i % 4, off, front: Math.sin(a) > 0, on, pop, size: NOTE_SIZE * (1 + 0.15 * N.bob + 0.2 * N.flare) * (1 - 0.25 * N.muffle), grey: N.muffle };
};

/** THE JUKEBOX ROOM (shot 2, local to HEAD; body draws the jukebox from it; cast the worker; props the flying notes).
 *  spin (rad: the record's rotation, clockwise as seen from the front, one turn per 2 beats), slice (0..1 THE SLICE lights up hot yellow on
 *  "tiny" 127 (125-131), held), dim (0..1 the REST of the record dims grey 125-133), needle (0..1 the tonearm's position ALONG the slice: from
 *  137 it crawls 0 -> 1 over every 2-beat stretch and JUMPS BACK to 0 (a spring hop) at the end: the first jump-back lands ON "loop" 266),
 *  jump (envelope at the latest jump-back: the hop + the slice flash; 0.6 before "loop", 1 from the jump ON 266), press (0..1 THE REPEAT button's cap sinks 172-179), stuck (envelope
 *  179: the clunk + the lettering lights up; the cap stays DOWN), lit (0..1 "REPEAT" + the loop-arrows ring lit from 179), tug (0..1 THE
 *  WORKER's heave on the cap 215-247: his two hands ON the cap rim), capUp (0..0.35 the cap lifts a little with each heave, then springs
 *  back down at 247), tumble (0..1 the worker tumbles back onto his bottom 247-256 + dizzy stars), flop (0..1 he flops flat, defeated
 *  290-310), progress (0.2..0.99 the marquee bar: crawls up 150-262, reaches 0.99 and STALLS), flash (0/1 the "99%" + the bar flash red: a 2 Hz
 *  two-drawing alternation 283-330 (beat2), never a per-frame strobe), beat (the beat phase: the speaker pulses + the notes puff out). */
export const SLICE_A0 = -0.3, SLICE_A1 = 0.3;
export const jukeAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { spin: 0, slice: 0, dim: 0, needle: 0, jump: 0, press: 0, stuck: 0, lit: 0, tug: 0, capUp: 0, tumble: 0, flop: 0, progress: 0, flash: 0, beat: 0 };
  if (id !== 2) return Z;
  // the needle crawls over 2-beat segments ending ON 266 ("loop"): segment starts at 266 - n * seg
  const seg = 2 * BEAT_P, k = f - (266 - 4 * seg), n = Math.floor(k / seg), lastJump = 266 - 4 * seg + n * seg;
  const tug = ramp(T(f), T(215), T(6)) * (f < 247 ? 1 : 0);
  return {
    spin: (2 * Math.PI * (f - 103)) / seg, slice: ramp(T(f), T(125), T(6)), dim: ramp(T(f), T(125), T(8)),
    needle: f < 137 ? 0.15 : (((k % seg) + seg) % seg) / seg, jump: f >= 142 ? wob(f, lastJump, lastJump > 265 ? 1 : 0.6, 5) : 0, press: ramp(T(f), T(172), T(7)), stuck: wob(f, 179, 1, 6),
    lit: ramp(T(f), T(179), T(3)), tug, capUp: 0.35 * tug * (0.5 + 0.5 * Math.sin((f - 215) * 0.5)) * ramp(T(f), T(220), T(10)), tumble: ramp(T(f), T(247), T(9)),
    flop: ramp(T(f), T(290), T(20)), progress: Math.min(0.99, 0.2 + 0.79 * smooth((f - 150) / 112)), flash: beat2(T(f), T(283), T(330), 2), beat: beatPh(f),
  };
};

/** the pantry door's open fraction (shots 3 + 5; 0 in 1): yanked 352-358 (overshoot, settled 364), swung shut 700-712 (THE LOOP) */
const doorAt = (f: number) => (f < 352 ? 0 : f < 700 ? keys(f, [[352, 0], [357, 1.06], [361, 0.97], [364, 1]])[0] : 1 - smooth((f - 700) / 12));
/** THE TURN + THE GUM (shot 3, the kitchen). annoy (0..1 the hook's annoyed face 330-354, palms on temples), door (0..1.06 THE PANTRY DOOR's
 *  open fraction (x PANTRY_OPEN rad): his LEFT hand on the handle 349-353, YANKED open 352-358 with an overshoot, settled 364; held open in 3
 *  + 5 until THE LOOP), flood (0..1 = the LOOK ramp 352-372), awe (0..1 treasure awe at the glowing gum pack 358-376: eyes wide + sparkly, an
 *  "ooh" mouth), grab (0..1 his LEFT hand reaches into the pantry ON the gum pack (GUM_L) 362-368), carry (0..1 brings it OUT to chest height
 *  at his left side 368-376), shake (0/1 he shakes the pack 384-390: a two-drawing wiggle), pellet (0..1 THE PELLET's flight: from the pack up
 *  in an arc INTO his mouth 390-399: cast draws it between handAt "L" and mouthAt), catch (envelope 399), chomp (envelope 407: THE FIRST BIG
 *  CHOMP = chewAt.big), relief (0..1 relieved bliss while chewing 410-444). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { annoy: 0, door: id === 5 ? doorAt(f) : 0, flood: 0, awe: 0, grab: 0, carry: 0, shake: 0, pellet: 0, catch: 0, chomp: 0, relief: 0 };
  if (id !== 3) return Z;
  return {
    annoy: 1 - ramp(T(f), T(354), T(6)), door: doorAt(f), flood: ramp(T(f), T(352), T(20)), awe: ramp(T(f), T(358), T(5)) * (1 - ramp(T(f), T(376), T(8))),
    grab: ramp(T(f), T(362), T(6)), carry: ramp(T(f), T(368), T(8)), shake: f >= 384 && f < 390 ? 1 : 0, pellet: f < 390 ? 0 : clamp01((f - 390) / 9),
    catch: wob(f, 399, 1, 6), chomp: wob(f, 407, 1, 8), relief: ramp(T(f), T(410), T(8)),
  };
};

/** THE CHEW (shots 3, 4, 5: the shared contract of cast (BEAN's jaw + bulging cheeks), body (THE STAGE FLOOR + the lower teeth BOUNCE in the
 *  mouth: STAGE_BOUNCE x jaw), props (the gum blob squash) and the AUDIO (a squish per chew)). on (0..1 chewing), jaw (0..1 the open amount:
 *  0 = shut, 1 = the widest chew; one chew per BEAT, phase-locked to the beat grid), big (envelope: the first CHOMP 407 (shot 3) / "chewing"
 *  474 (shot 4)), side (-1..1 the meme's slow side-to-side chew: the jaw shifts sideways, shot 5). Shot 3: from the catch 399 (the CHOMP 407);
 *  4: small chews 444-472 (0.35), BIG from 474; 5: slow smug chews (one per 2 beats), paused while he blows the bubble 598-620, stops 708-722
 *  (THE LOOP: he forgets to chew -> the notes come back). */
export const chewAt = (id: number, t: number) => {
  const f = t * FPS, Z = { on: 0, jaw: 0, big: 0, side: 0 };
  if (id === 3) {
    if (f < 399) return Z;
    const on = ramp(T(f), T(399), T(4)), ph = cyc(f, 8), big = wob(f, 407, 1, 8);
    return { on, jaw: on * Math.min(1, (0.5 - 0.5 * Math.cos(2 * Math.PI * ph)) * 0.75 + 0.6 * big), big, side: 0 };
  }
  if (id === 4) {
    const a = 0.35 + 0.65 * ramp(T(f), T(472), T(4)), ph = cyc(f, 8);
    return { on: 1, jaw: a * (0.5 - 0.5 * Math.cos(2 * Math.PI * ph)), big: wob(f, 474, 1, 8), side: 0 };
  }
  if (id === 5) {
    const blow = ramp(T(f), T(598), T(4)) * (1 - ramp(T(f), T(620), T(5))), stop = ramp(T(f), T(708), T(14)), on = (1 - blow) * (1 - stop), ph = cyc(f, 4);
    return { on, jaw: on * (0.5 - 0.5 * Math.cos(2 * Math.PI * ph)) * 0.8, big: 0, side: on * Math.sin(2 * Math.PI * ph) };
  }
  return Z;
};

/** BACKSTAGE (shot 4, local to MOUTH). THE SINGER + THE GUM + THE CURTAIN (cast draws the singer, body the stage bounce + the mic stand + the
 *  curtain + the blob + the bubble, props the notes through the horns).
 *  sing (0..1 he croons into the mic, eyes closed, swaying on the beat 444-490; his mouth opens ON the beat), sway (-1..1 cycSin per 2 beats),
 *  drop (0..1 THE GUM BLOB falls from above onto the stage 481-486: "gum" 484), splat (0..1 "blocks" 490: the blob lands ON the mic and splats
 *  over the mic head + his two hands (490-494)), stuck (0/1 gummed from 490), tug (0..1 he tugs at the gummed mic, leaning back, confused
 *  495-526: the stand bends a little, never his arms), curtain (0..1 THE SIDE CURTAIN's open fraction: 0.35 (he peeks out of the wings: his
 *  face + mic + notes visible) -> whips fully open 538-546 "secretly": caught), caught (0..1 the frozen "caught!" face, eyes darting 540-552),
 *  tryK (0..1 he tries to sing anyway on "sings" 552: cheeks puff 550-560), bubble (0..1 a PINK BUBBLE swells out of the gummed mic 552-558),
 *  popB (envelope 558: it POPS: one sad grey fizzle note), shrug (0..1 a sheepish shoulder shrug + grin at the lens 562-593; his hands stay
 *  gummed ON the mic). */
export const stageAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sing: 0, sway: 0, drop: 0, splat: 0, stuck: 0, tug: 0, curtain: 0.35, caught: 0, tryK: 0, bubble: 0, popB: 0, shrug: 0 };
  if (id !== 4) return Z;
  return {
    sing: 1 - ramp(T(f), T(488), T(4)), sway: cycSin(f, 4) * (1 - ramp(T(f), T(488), T(4))), drop: clamp01((f - 481) / 5), splat: ramp(T(f), T(490), T(4)), stuck: f >= 490 ? 1 : 0,
    tug: ramp(T(f), T(495), T(6)) * (1 - ramp(T(f), T(526), T(6))), curtain: 0.35 + 0.65 * smooth((f - 538) / 8), caught: ramp(T(f), T(540), T(3)) * (1 - ramp(T(f), T(550), T(4))),
    tryK: ramp(T(f), T(550), T(4)) * (1 - ramp(T(f), T(560), T(4))), bubble: f < 552 || f >= 558 ? 0 : smooth((f - 550.5) / 7.5), popB: wob(f, 558, 1, 6), shrug: ramp(T(f), T(562), T(8)),
  };
};

/** THE MEME (shot 5, 593-652: "THE SMUG CHEW"; see the header). meme (0..1 on from 593), lids (0..0.55 heavy HALF-LIDDED eyes, never shut),
 *  brow (0..1 his LEFT brow (screen-right) cocked up 596-604, a little wiggle after the pop 619), tilt (head tipped back a touch, rad),
 *  bubble (0..1 THE PINK BUBBLE's size (x BUBBLE_R) blown from his lips 600-618: ROUND, glossy, a highlight; it may cover his nose, never his
 *  eyes), popG (envelope 619: it POPS on "song" + snaps back onto his lips: a quick pink flick, no smear on the eyes), smug (0..1 the smug
 *  closed-mouth smirk between chews). chewAt(5) drives the jaw + the side chew. */
export const BUBBLE_R = 0.13;
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { meme: 0, lids: 0, brow: 0, tilt: 0, bubble: 0, popG: 0, smug: 0 };
  const meme = ramp(T(f), T(593), T(3)) * (1 - ramp(T(f), T(650), T(8)));
  return {
    meme, lids: 0.55 * meme, brow: meme * (ramp(T(f), T(596), T(8)) + 0.25 * wob(f, 619, 1, 10) * Math.sin((f - 619) * 0.8)), tilt: -0.06 * meme,
    bubble: f < 600 || f >= 619 ? 0 : smooth((f - 600) / 18), popG: wob(f, 619, 1, 5), smug: meme,
  };
};
/** FOLLOW + THE LOOP (shot 5, the kitchen; "pantry" -> "sunny" 700-716). sign (0..1.06 the FOLLOW sign in his LEFT hand's grip, high beside
 *  his head screen-right: it rises 648-656 (overshoot ON "Follow" 653, AFTER the glide lands at 645), held; 0 from 706), grin (0..1 a proud chewing grin
 *  660-700), wink (envelope 693 "facts"), poof (0..1 the sign shrinks into puffs 700-706: the WHOLE sign scales uniformly), door (= the pantry
 *  door shutting 700-712), host (0..1 he settles back into the HOOK pose 714-734: palms back to his temples, elbows out), annoy (0..1 the
 *  annoyed face returns as the notes creep back 718-734), pump (the hookAt pump idle, loop-safe, fading in 714-734).
 *  THE LOOP rule: at 743 every value equals hookAt / notesAt at 0 and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, wink: 0, poof: 0, door: 0, host: 0, annoy: 0, pump: 0 };
  if (id !== 5) return Z;
  return {
    sign: f < 648 || f >= 706 ? 0 : keys(f, [[648, 0], [653, 1.06], [656, 1]])[0], grin: ramp(T(f), T(652), T(6)) * (1 - ramp(T(f), T(700), T(10))), wink: wob(f, 693, 1, 7),
    poof: ramp(T(f), T(700), T(6)), door: doorAt(f), host: keys(f, [[714, 0], [734, 1]])[0], annoy: ramp(T(f), T(718), T(16)), pump: cycSin(f) * ramp(T(f), T(714), T(20)),
  };
};
// ---------------- BEAN's BODY CONTRACT (the glow / six / smell BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb rlArm + cast_tn_hand: one renderer, one
 *  sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the sleeve to the hand). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (= 1.57; kit compat) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
export const ARM_Y = SHOULDER_Y + 0.01;
/** THE FINGER-LEVEL HAND (cast_tn_hand.ts, inherited: ONE design for every hand, every shot): palm PALM_M + four separate 3-joint fingers
 *  (index FING_M, middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (CHANNEL SAFETY, the highest priority): NO pose may read as an obscene
 *  gesture in ANY frame (blends, twists and flips included): NEVER a lone upright MIDDLE finger, no "rock horns", no palm-in "V", no fist with
 *  the middle knuckle raised. THE ONE POINT ("Try this" 56-90, his RIGHT hand) = a clear INDEX, the THUMB VISIBLE, the other three fingers
 *  CURLED, aimed at the lens on a DIAGONAL (never straight up, never edge-on: safeTurn(.., keepIndex)). Every other hand is OPEN (four fingers
 *  together), a GRIP (the pantry handle, the gum pack, the REPEAT cap, the mic stand, the sign pole) or a FIST. NO hand at the crotch or lap;
 *  no hand near a nose (the palms on the TEMPLES sit beside his eyes, never over them; the pellet is tossed, never hand-fed). Every twist
 *  through edge-on goes through cast.ts `safeTurn`. Arms never tangle or cross the chest. */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE KITCHEN (local to HOME; shots 1, 3, 5). A cosy kitchen (floor GROUND_Y, x ROOM_X0..ROOM_X1, the back wall ROOM_BACK_Z, the front wall
 *  ROOM_FRONT_Z behind every camera, ceiling ROOM_CEIL). BEAN STANDS at BEAN_L facing +z (his RIGHT = -x = screen-left). THE WINDOW is in the
 *  LEFT wall (x ROOM_X0, screen-left): centre WIN_C, WIN_W along z x WIN_H; outside: a garden + rooftops + the LOW SUN (ROOM_SUN_BEARING / EL:
 *  behind-left: it slants in across BEAN toward screen-right + the lens) = the visible source of "sunny". THE COUNTER (+ sink, kettle, a fruit
 *  bowl) along the back wall from COUNTER_X0 to COUNTER_X1 (top COUNTER_H, depth COUNTER_D). THE PANTRY: a tall cupboard right beside BEAN on
 *  screen-right: its footprint centre PANTRY_L, PANTRY_W (x) x PANTRY_D (z) x PANTRY_H, its FRONT plane at z PANTRY_FRONT_Z; THE DOOR hinged
 *  on its RIGHT edge (x PANTRY_HINGE_X) swings OUT toward the lens by turnAt.door x PANTRY_OPEN rad (it never sweeps through BEAN); the door
 *  HANDLE (closed) at PANTRY_HANDLE = his LEFT-hand grip (body pantryAt.handle moves with the door); inside: 3 shelves (PANTRY_SHELF_Y) of
 *  jars + boxes (no words) + a warm BULB (PANTRY_BULB: the visible cause of THE TURN, lit from 352; dark while shut); THE GUM PACK (GUM_PACK
 *  w x h x d) on the middle shelf's front edge at GUM_L (his LEFT-hand grab target 362-368). */
export const ROOM_X0 = -2.2, ROOM_X1 = 1.7, ROOM_BACK_Z = -1.4, ROOM_FRONT_Z = 4.6, ROOM_CEIL = 2.6;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
/** (kit compat) the hook spot = BEAN_L */
export const BEAN_HOOK_L: V3 = BEAN_L;
export const WIN_C: V3 = [ROOM_X0, 1.45, -0.35], WIN_W = 1.1, WIN_H = 1.0;
export const COUNTER_X0 = ROOM_X0, COUNTER_X1 = -0.55, COUNTER_H = 0.9, COUNTER_D = 0.6;
export const PANTRY_L: V3 = [0.85, GROUND_Y, -0.55], PANTRY_W = 0.7, PANTRY_D = 0.5, PANTRY_H = 2.1, PANTRY_FRONT_Z = -0.3;
export const PANTRY_HINGE_X = PANTRY_L[0] + PANTRY_W / 2, PANTRY_OPEN = 1.9;
export const PANTRY_HANDLE: V3 = [0.55, 1.0, PANTRY_FRONT_Z + 0.03];
export const PANTRY_SHELF_Y = [0.5, 1.08, 1.6];
export const PANTRY_BULB: V3 = [0.85, 1.92, -0.55];
export const GUM_L: V3 = [0.6, 1.14, -0.36], GUM_PACK: V3 = [0.12, 0.07, 0.03];
/** BEAN's MOUTH (relative to his head centre, metres: the pellet's target + the meme bubble's origin; cast's mouthAt is the drawn truth) */
export const MOUTH_OFF: V3 = [0, -0.1, 0.18];
export const ROOM_SUN_BEARING = 200, ROOM_SUN_EL = 6;

/** THE JUKEBOX ROOM (local to HEAD; shot 2): a round cosy attic room under his skull dome (floor GROUND_Y, x HD_X0..HD_X1, back wall
 *  HD_BACK_Z, front wall HD_FRONT_Z behind every camera, a DOMED ceiling peaking at HD_CEIL). THE TWO EYE WINDOWS (round, brass-rimmed) in the
 *  back wall (EYE_WIN_C, EYE_WIN_D across): outside, his kitchen (blurred, warm) + the LOW SUN behind them (HEAD_SUN_BEARING / EL: a
 *  backlight) = a visible source (+ the jukebox neon + a hanging bulb HEAD_BULB). THE JUKEBOX (centre back): footprint JUKE_L, JUKE_W x
 *  JUKE_D x JUKE_H (a round arched top); THE RECORD behind its front glass window (RECORD_C, radius RECORD_R, facing +z) with THE SLICE (the
 *  wedge between SLICE_A0..SLICE_A1 rad, measured on the spinning record from its "12 o'clock") and THE TONEARM (pivot TONEARM_L, its needle
 *  on the slice); THE MARQUEE progress bar (PROGRESS_C, PROGRESS_W x PROGRESS_H: the bar + "99%"); THE SPEAKER grille (SPEAKER_C: the notes
 *  puff out of it on the beat). THE REPEAT BUTTON (screen-right): a chunky pedestal (REPEAT_L its foot) with a big round red CAP (REPEAT_C its
 *  top centre, radius REPEAT_R, tilted REPEAT_TILT toward the lens; "REPEAT" + a loop-arrows ring on it). THE WORKER (WORKER_L, WORKER_SC)
 *  beside the button: his two hands on the cap's rim (body repeatAt.grip). */
export const HD_X0 = -2.6, HD_X1 = 2.6, HD_BACK_Z = -2.0, HD_FRONT_Z = 5.0, HD_CEIL = 3.4;
export const EYE_WIN_C: [V3, V3] = [[-1.4, 1.75, HD_BACK_Z], [1.4, 1.75, HD_BACK_Z]], EYE_WIN_D = 1.1;
export const JUKE_L: V3 = [0, GROUND_Y, -1.2], JUKE_W = 1.2, JUKE_D = 0.6, JUKE_H = 1.85;
export const RECORD_C: V3 = [0, 1.12, -0.88], RECORD_R = 0.27;
export const TONEARM_L: V3 = [0.36, 1.44, -0.86];
export const PROGRESS_C: V3 = [0, 1.66, -0.88], PROGRESS_W = 0.8, PROGRESS_H = 0.15;
export const SPEAKER_C: V3 = [0, 0.5, -0.88];
export const REPEAT_L: V3 = [1.05, GROUND_Y, -0.25], REPEAT_C: V3 = [1.05, 0.92, -0.25], REPEAT_R = 0.2, REPEAT_TILT = 0.85;   // cam pass: = body BTN_TILT (the word faces C2button)
export const WORKER_L: V3 = [1.5, GROUND_Y, -0.05], WORKER_SC = 0.72;
export const HEAD_BULB: V3 = [-0.9, 2.9, 0.6];
export const HEAD_SUN_BEARING = 270, HEAD_SUN_EL = 8;

/** BACKSTAGE (local to MOUTH; shot 4): a little theatre inside his mouth (x MO_X0..MO_X1, the back = THE TEETH + THE LIPS opening at
 *  MO_BACK_Z, the front wall MO_FRONT_Z behind every camera, a red-velvet PALATE arch peaking at MO_CEIL). THE STAGE: a plank floor at STAGE_Y
 *  (at rest) that BOUNCES up by chewAt.jaw x STAGE_BOUNCE (the lower jaw: the floor, the lower teeth, the footlights, the mic stand, the singer +
 *  the gum all ride it; the palate, the upper teeth, the horns + the lamp do not). THE TEETH: two rows of big rounded white tooth blocks
 *  framing the back opening (the upper row hanging from the opening's top down to TEETH_TOP_Y, the lower row standing up to TEETH_BOT_Y + the bounce); between them THE LIPS opening
 *  (LIPS_C, LIPS_W x LIPS_H): the warm kitchen outside + THE LOW SUN (MOUTH_SUN_BEARING / EL: a backlight; long shadows toward the lens).
 *  THE SIDE CURTAIN (screen-right): a red-velvet curtain on a rail from CURTAIN_X0 to CURTAIN_X1 at z CURTAIN_Z (stageAt.curtain = its open
 *  fraction: drawn back toward x1). THE SINGER (SINGER_L, SINGER_SC) behind it; THE MIC STAND (MIC_L its foot; the mic head MIC_C at his mouth
 *  height: a thin chrome stand, the round mic head). THE HORNS: two brass gramophone horns hanging from the palate, their bells facing down:
 *  HORN_IN (the jukebox's notes come DOWN out of it to the singer) + HORN_OUT (his notes rise back UP into it). THE GUM BLOB (radius GUM_R)
 *  drops from GUM_DROP. THE SPOTLIGHT (STAGE_LAMP: a visible lamp on a little truss, aimed at the singer; a soft pool, NO hard beam lines) +
 *  a row of FOOTLIGHTS along the stage front (FOOTLIGHT_Z). */
export const MO_X0 = -2.2, MO_X1 = 2.2, MO_BACK_Z = -1.6, MO_FRONT_Z = 4.4, MO_CEIL = 2.4;
export const STAGE_Y = 0, STAGE_BOUNCE = 0.12;
/** the UPPER teeth hang from the top of the lips opening DOWN to TEETH_TOP_Y; the LOWER teeth stand from its bottom UP to TEETH_BOT_Y (+ the bounce) */
export const TEETH_TOP_Y = 1.3, TEETH_BOT_Y = 0.8;
export const LIPS_C: V3 = [0, 1.05, MO_BACK_Z], LIPS_W = 2.6, LIPS_H = 1.0;
export const CURTAIN_X0 = 0.3, CURTAIN_X1 = 1.5, CURTAIN_Z = 0.05;
export const SINGER_L: V3 = [0.62, STAGE_Y, -0.35], SINGER_SC = 0.6;
export const MIC_L: V3 = [0.37, STAGE_Y, -0.1], MIC_C: V3 = [0.34, 0.71, -0.1];   // QA A2: the mic head at the singer's upper CHEST, just below his chin (the gum splat glues the mic + his hand, never his face)
export const HORN_IN: V3 = [-0.35, 1.95, -0.55], HORN_OUT: V3 = [1.0, 1.95, -0.55];
export const GUM_R = 0.11, GUM_DROP: V3 = [0.1, 2.3, -0.2];
export const STAGE_LAMP: V3 = [0.75, 1.95, 0.5], FOOTLIGHT_Z = 1.2;
export const MOUTH_SUN_BEARING = 270, MOUTH_SUN_EL = 6;

/** THE GUM BLOB's centre (world, shot 4) + on + squash: it falls from GUM_DROP onto the stage (481-486), hops toward the mic (486-490), and on
 *  "blocks" 490 it lands ON MIC_C and flattens into the splat (squash 0 -> 1 wraps the mic head + his hands). It rides the stage bounce once
 *  landed. A ROUND pink blob (GUM_R): never stretched into a string or a tube. */
export const gumAt = (id: number, t: number) => {
  const f = t * FPS, lift = stageLift(id, t);
  if (id !== 4 || f < 481) return { P: at(MOUTH, ...GUM_DROP) as V3, on: 0, squash: 0 };
  const land: V3 = [GUM_DROP[0], STAGE_Y + GUM_R, GUM_DROP[2]];
  let p: V3;
  if (f < 486) { const u = (f - 481) / 5; p = [GUM_DROP[0], GUM_DROP[1] + (land[1] - GUM_DROP[1]) * u * u, GUM_DROP[2]]; }
  else if (f < 490) { const u = (f - 486) / 4; p = [land[0] + (MIC_C[0] - land[0]) * u, land[1] + lift + 0.25 * Math.sin(Math.PI * u) + (MIC_C[1] - land[1]) * u * u, land[2] + (MIC_C[2] - land[2]) * u]; }
  else p = [MIC_C[0], MIC_C[1] + lift, MIC_C[2]];
  return { P: at(MOUTH, ...p), on: 1, squash: f < 486 ? 0 : f < 490 ? wob(f, 486, 0.4, 2) : smooth((f - 490) / 4) };
};

// ---------------- soles (world) ----------------
const Hm = (x: number, y: number, z: number): V3 => at(HOME, x, y, z);
const Hd = (x: number, y: number, z: number): V3 => at(HEAD, x, y, z);
const Mo = (x: number, y: number, z: number): V3 => at(MOUTH, x, y, z);
/** BEAN's SOLES (world): BEAN_L standing in every kitchen shot (he never walks). Shots 2 + 4 have no BEAN (returns BEAN_L). */
export const beanSoles = (_id: number, _t: number): V3 => Hm(...BEAN_L);
/** THE WORKER's soles (world, shot 2): beside the REPEAT button; he tumbles back 247-256 + flops 290-310 (cast) without moving his soles */
export const workerSoles = (_id: number, _t: number): V3 => Hd(...WORKER_L);
/** the stage floor's lift at (id, t) (metres; body + cast + props ride it) */
export function stageLift(id: number, t: number) { return id === 4 ? STAGE_BOUNCE * chewAt(id, t).jaw : 0; }
/** THE SINGER's soles (world, shot 4): he RIDES THE STAGE BOUNCE */
export const singerSoles = (id: number, t: number): V3 => Mo(SINGER_L[0], SINGER_L[1] + stageLift(id, t), SINGER_L[2]);

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const BF_PAL = {
  wingA: "#ffb23a", wingB: "#ff6aa8", wingC: "#7ad0ff", wingD: "#b88aff", wingEdge: "#241726", body: "#3a2a3a",
  blood: "#e0303a", bloodDk: "#a8182a", car: "#ff5a4a", stomach: "#ff9ab0", stomachDk: "#e0607e", meme: "#b8e0a0", memeDk: "#7ab07a",
  nerve: "#3ae0ff", nerveHi: "#c8f8ff", nerveDeep: "#0a1a4a", synapse: "#fff2a8", chatGut: "#ffe27a", chatBrain: "#d8dce4", chatInk: "#241726",
  sign: "#2a7a4a", signText: "#ffffff", alarm: "#e0242a", lever: "#e0242a", hazard: "#ffcc1e", lamp: "#ffd27a", spot: "#fff0c8",
};
export const WT_PAL = {
  scale: "#f4f0e8", scaleDk: "#b8b0a8", lcd: "#1e2a24", digit: "#ffb83a", digitGlow: "#ffd27a", water: "#7ad0ff", waterDk: "#3a8ad8",
  sweat: "#bfe8ff", jar: "#d8f0ff", fat: "#ffd84a", fatDk: "#e0a82a", carbon: "#3a3a4a", oxy: "#ff5a5a", oxyHi: "#ffffff", nope: "#e0242a",
  wall: "#f2a8b0", wallDk: "#c86a80", pipe: "#ff9ab0", leftCrew: "#2aa8a0", rightCrew: "#ff8a3a", coat: "#f8f8ff", gym: "#3a5ad8",
  banner: "#fff4dc", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726", pj: "#86a8e6",
};
export const NC_PAL = {
  wall: "#f2a8b0", wallDk: "#c86a80", tunnel: "#e88a98", pillow: "#ffb8c8", leftCrew: "#2aa8a0", leftCrewDk: "#1a7a74", rightCrew: "#ff8a3a",
  rightCrewDk: "#c85a1a", brass: "#d8a83a", clock: "#fff4dc", card: "#f4ecd0", onShift: "#4ad86a", offShift: "#e0404a", lab: "#5ab8ff",
  labDeep: "#1a2a6a", neon: "#7af0ff", lemon: "#ffe23a", pine: "#2a8a4a", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};
export const SW_PAL = {
  juice: "#ffa21e", juiceHi: "#ffd27a", juiceDk: "#d8661a", glass: "#e8f6ff", jug: "#f4f0e8", grass: "#7cc04a", grassDk: "#3e8a3a",
  blanket: "#e8404a", blanketB: "#fff4e4", table: "#c8945a", squirrel: "#c8783a", crossPost: "#f4f0e8", crossRed: "#e0242a", crossWhite: "#ffffff",
  lampRed: "#ff2a2a", lampGreen: "#3af06a", air: "#f8f8ff", airDk: "#c8d8f0", airBlue: "#8ab8f0", airPipe: "#7ab8f0", airPipeDk: "#3a7ac8",
  foodPipe: "#ff9a6a", foodPipeDk: "#d8603a", throat: "#f4a8a0", head: "#ffcfa6", headDk: "#e09a78", room: "#fff0d8", tongue: "#ff7a8a",
  trap: "#e88a98", trapDk: "#b85a6a", stopRed: "#e0242a", stopText: "#ffffff", milk: "#fffdf6", milkDk: "#e8e0d0", rock: "#b8a8c8", rockDk: "#7a6a8a",
  duck: "#ffd83a", duckBeak: "#ff8a2a", curtain: "#5a7ad8", curtainDk: "#3a4aa8", wallpaper: "#fff0d8", crib: "#f4ece0", onesie: "#ff8a8a",
  onesieB: "#fff4ea", bottle: "#f0f8ff", teat: "#f0c8a0", shades: "#1a1424", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};
export const EG_PAL = {
  eigen: "#4a4a56", eigenHi: "#6a6a78", eigenDk: "#33333d", fizz: "#e8e8f4", black: "#050507", shirt: "#060608", shirtSheen: "#3a3428",
  chipCard: "#f4efe4", stand: "#c8a070", curtain: "#2a3466", curtainDk: "#1a2048", slit: "#ffc870", lamp: "#ffc070", lampShade: "#ffe0a8",
  wallpaper: "#a8b8e0", bedsheet: "#f4d0d8", lid: "#f0a0a0", lidDk: "#c06a78", lash: "#241726", iris: "#b8742a",
  rod: "#9aa8ff", rodDk: "#5a64c8", mitt: "#e08a3a", mittDk: "#a85a20", field: "#2a2a48", fieldDk: "#16162c", spark: "#fffbe0", sparkGlow: "#ffe08a",
  heat: "#ff7a3a", thermoRed: "#e0242a", cable: "#5ac8ff", cableDk: "#2a6aa8", hqWall: "#f0c8a0", monitor: "#0a0a10", paint: "#5a5a66",
  roller: "#ffd23a", siren: "#ff3a2a", coat: "#f8f8ff", brain: "#ff9ab8", brainDk: "#d86a8a", canBody: "#c8ccd4", label: "#fff4dc",
  hole: "#020203", ringGold: "#ffc23a", ringHot: "#fff2b0", confetti: "#ffd84a", follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};
/** "Human Ruler"'s things (the garden + the ruler kits) */
export const RL_PAL = {
  tape: "#ffd23a", tapeHi: "#fff0a0", tapeDk: "#d89a1a", tapeCase: "#e0403a", tapeCaseDk: "#a8202a", tick: "#241726",
  lawn: "#7cc04a", lawnDk: "#3e8a3a", hedge: "#3e8a4a", hedgeDk: "#25603a", hill: "#5a8a5a", hillDusk: "#4a4a7a", sun: "#ffc870",
  fence: "#e8c89a", fenceDk: "#b8905a", chart: "#fff4dc", chartRed: "#e0403a", chartBlue: "#3a6ad8", shed: "#c8784a", shedRoof: "#5a6ab8",
  bench: "#b8844a", crate: "#d8a860", deck: "#3ab0a0", deckCloth: "#ff8a5a", sock: "#f8f4ec", sockStripe: "#e0403a", shoe: "#3a6ad8",
  match: "#e0242a", matchCard: "#fff4dc", check: "#2aa84a", parchment: "#f2e2b8", sepia: "#7a4a2a", beret: "#3a2a4a", smock: "#e8e0d0",
  heart: "#e8303a", heartHi: "#ff7a7a", heartDk: "#a8182a", chestGlow: "#ff5a4a", brass: "#d8a83a", brassDk: "#8a6a2a", glass: "#e8f6ff",
  room: "#f08a8a", roomDk: "#b84a5a", rib: "#fff0e0", pipeRed: "#e0403a", pipeBlue: "#4a7ad8", odo: "#fff4dc", odoBody: "#3a2a4a",
  bubble: "#fff0f6", bubblePink: "#ffc8dc", tag: "#fff4dc", follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};
/** "Two Noses"'s things (kit compat: cast_tn_head / cast_tn_props) */
export const TN_PAL = {
  nose: "#e8303a", noseHi: "#ff8a8a", noseDk: "#a8182a", clown: "#ff2a3a", clownHi: "#ffd0d0", elastic: "#1a1424",
  ghost: "#ff9ad0", ghostHi: "#fff0fa", feel: "#c8a0ff",
  lawn: "#7cc04a", hedge: "#3e8a4a", sun: "#ffc870",
  hqWall: "#2e3a6a", hqWallHi: "#4a5a9a", hqFloor: "#6a4a3a", hqWood: "#b8844a", lamp: "#ffd27a", brass: "#d8a83a",
  map: "#0e2a4a", mapLine: "#7af0ff", mapGlow: "#3ad8ff", mapHot: "#ffe27a", pin: "#ff4a4a", pinHead: "#ffd23a", never: "#e0242a",
  paper: "#fff4dc", paperDk: "#d8c8a0", stampRed: "#e0242a", marker: "#241726", tube: "#c8ccd4",
  reader: "#2a3a7a", readerCap: "#1a2450", glasses: "#241726",
  stone: "#f0d8a8", stoneDk: "#c8a070", marble: "#f4ead8", sea: "#5a8ad8", hills: "#7a6a9a", torch: "#ffb03a", flame: "#ffe27a", bronze: "#b8782a",
  toga: "#f6f0e2", togaDk: "#d8ccb0", beard: "#e8e4dc", scroll: "#f2e2b8", sepia: "#7a4a2a",
  booth: "#cfe2f4", boothDk: "#9ab8d8", curtain: "#5a6ab8", placard: "#fff4dc", placardInk: "#241726",
  sign: "#fff4dc", signInk: "#241726", follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};
/** "Earworm"'s things. THE NOTES: four bold saturated glyph colours (note[0..3]: yellow, pink, cyan, lime) with a thick INK edge + a white
 *  gloss (STRONG contrast at phone size); greyed toward noteGrey by notesAt.muffle. BEAN: the striped tee, navy joggers, cosy grey socks. THE
 *  KITCHEN: warm butter-yellow walls with white tiles behind the counter, a terracotta floor, a sage-green counter + cupboards, a honey-wood
 *  PANTRY, the pantry's warm gold inside (pantryGlow), THE GUM PACK mint-green + a white stripe (no logo), the pellets + the bubble HOT PINK
 *  (gum / gumHi). THE JUKEBOX ROOM: soft lilac-pink quilted walls (cute, never anatomical), a cherry-red + chrome + amber-neon JUKEBOX, a
 *  black RECORD with a gold label, THE SLICE hot yellow (slice / sliceHi), the dimmed rest grey (recordDim), a red REPEAT cap with white
 *  lettering, the marquee bar green -> stalled red flash, THE WORKER in blue overalls + a yellow cap. BACKSTAGE: honey plank stage, red velvet
 *  palate + curtain, white teeth (soft cream shading), rose lips, brass horns, THE SINGER in a sparkly purple jacket + a red bow tie, a chrome
 *  mic, the gum hot pink. The FOLLOW sign = the pink pill. */
export const EW_PAL = {
  stripeRed: "#e0303a", stripeCream: "#fff0d8", skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", jogger: "#2c3a6a", sock: "#c8ccd8",
  note: ["#ffd23a", "#ff4aa0", "#2ad0ff", "#8ae03a"], noteHi: "#ffffff", noteGrey: "#a8a0b0", ink: "#241726",
  wall: "#ffe08a", wallDk: "#d8a84a", tile: "#fff8ee", floor: "#d8784a", floorDk: "#9a4a2a", counter: "#8ac0a0", counterDk: "#5a8a72", worktop: "#f4ece0",
  pantry: "#c8945a", pantryDk: "#8a5a32", pantryGlow: "#ffd27a", bulb: "#fff0b0", window: "#cfe6ff", garden: "#7cc04a", gardenDk: "#3e8a3a",
  sky: "#ffc890", sun: "#ffd890", gumPack: "#5ad8a8", gumPackDk: "#2a9a78", gumStripe: "#ffffff", gum: "#ff5aa8", gumHi: "#ffc8e4", gumDk: "#d8307a",
  brainWall: "#e8b8e0", brainWallDk: "#b888c0", brainFloor: "#9a6aa8", juke: "#e0303a", jukeDk: "#9a1a2a", chrome: "#d8dce4", neon: "#ffb83a",
  record: "#1a1620", recordDim: "#5a5660", label: "#ffc23a", slice: "#ffe23a", sliceHi: "#fffbe0", tonearm: "#c8ccd4", capRed: "#e8242a",
  capText: "#ffffff", bar: "#4ad86a", barFlash: "#ff3a3a", barBg: "#1a1424", overall: "#3a6ad8", cap: "#ffd23a",
  plank: "#d8a060", plankDk: "#a8703a", velvet: "#c8243a", velvetDk: "#8a1428", tooth: "#fffaf0", toothDk: "#e8dcc8", lip: "#e8607a",
  brass: "#d8a83a", brassDk: "#8a6a2a", jacket: "#8a4ad8", jacketHi: "#e0c8ff", bowtie: "#e0303a", mic: "#c8ccd4", lamp: "#fff0c8",
  follow: "#ff4a6a", followText: "#ffffff",
};

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// got 0 a 8 song 10 stuck 19 in 25 your 28 HEAD 32 | TRY 61 this 69 | (push 85-103) | it's 103 (HARD CUT, THE JUKEBOX ROOM) usually 110
// just 119 a 125 TINY 127 PIECE 137 of 145 the 147 song 150 | (glide 150-172) stuck 166 on 175 REPEAT 179 | (glide 194-214) your 208 brain
// 215 keeps 223 replaying 232 it 247 like 258 a 264 LOOP 266 it 273 can't 276 FINISH 283 | [THE PAUSE 297-352; HARD CUT 330 THE TURN] NOW
// 352 the 358 weird 362 part 369 | (glide 376-396) CHEW 399 GUM 407 | scientists 444 (HARD CUT, BACKSTAGE) found 460 that 468 CHEWING 474
// gum 484 BLOCKS 490 it 502 | (glide 506-528) because 514 your 524 mouth 529 SECRETLY 538 SINGS 552 along 560 | NO 593 (HARD CUT, THE MEME)
// MOUTH 599 NO 613 SONG 619 | (glide 627-645) follow 653 for 664 more 670 weird 677 body 686 FACTS 693 | THE LOOP glide 705-731 -> C1hook.
// ---- shot 1: THE HOOK (the kitchen at low sun; BEAN at BEAN_L; the window + the sun strip screen-left, the pantry screen-right; the
// watermark corner = plain wall / ceiling) ----
// C1hook: frame 0 + THE LOOP's landing: BEAN BIG + WHOLE (hair top + the note ring below HOOK_CLEAR_Y .37, soles above the bottom edge),
// centred, his elbows + the whole ring inside the frame
const C1hook = (f: number) => K(f, Hm(0, 1.25, 3.7), Hm(0, 1.22, 0), 44);
// C1push (85-103): the push toward his forehead (the spinning ring) for the match cut into the jukebox record: face WHOLE (head ~45 %)
const C1push = (f: number) => K(f, Hm(0.0, 1.36, 1.55), Hm(0.0, 1.33, 0), 40);
// ---- shot 2: THE JUKEBOX ROOM ----
// C2record: the match cut: the record BIG behind the jukebox glass (the slice + the tonearm readable), the jukebox front round it
const C2record = (f: number, d = 0) => K(f, Hd(0.05, 1.2, 0.75 - 0.0004 * d), Hd(0.02, 1.12, -0.88), 42);
// C2button: "repeat": the REPEAT cap BIG (its lettering >= 6 % of the frame height) + the jukebox beside it
const C2button = (f: number, d = 0) => K(f, Hd(0.95, 1.36, 1.9 - 0.0004 * d), Hd(1.25, 0.98, -0.25), 42);   // QA B10: ~20 % closer
// C2wide: "brain ... loop ... finish": the whole room: the jukebox (record + marquee "99%"), the button + THE WORKER, the eye windows
const C2wide = (f: number, d = 0) => K(f, Hd(0.7, 1.45, 4.0 - 0.0004 * d), Hd(0.7, 1.2, -0.9), 56);
// ---- shot 3: THE TURN + THE GUM (the kitchen) ----
// C3turn: THE TURN in ONE frame: BEAN whole (screen-left/centre) + THE PANTRY (screen-right: the door swinging open toward the lens, the
// bulb + the shelves + the gum pack inside) + the flood across him + the floor
const C3turn = (f: number, d = 0) => K(f, Hm(-0.15, 1.2, 3.5 - 0.0004 * d), Hm(0.35, 1.05, -0.2), 52);
// C3chew: "chew gum": BEAN's face + chest (the pellet catch + THE CHOMP), the ring round his head, the glowing pantry screen-right
const C3chew = (f: number, d = 0) => K(f, Hm(0.1, 1.28, 2.15 - 0.0004 * d), Hm(0.08, 1.18, 0), 48);
// ---- shot 4: BACKSTAGE ----
// C4stage: the stage, the teeth + lips at the back (the sun between them), the horns, THE SINGER at his mic half in the wings (screen-right)
const C4stage = (f: number, d = 0) => K(f, Mo(0.05, 1.05, 3.2 - 0.0004 * d), Mo(0.2, 0.85, -0.5), 52);
// C4singer: "secretly ... sings": THE SINGER + the gummed mic + the curtain whipping open, the bubble readable; the IN horn in frame
const C4singer = (f: number, d = 0) => K(f, Mo(0.35, 0.9, 1.7 - 0.0004 * d), Mo(0.5, 0.75, -0.25), 44);
// ---- shot 5: THE MEME + FOLLOW + THE LOOP (the kitchen) ----
// C5meme: THE SMUG CHEW: the head ~40 % of the frame height, never cropped; room for the bubble + the popping notes round his head
const C5meme = (f: number, d = 0) => K(f, Hm(0.02, 1.3, 2.0 - 0.0004 * d), Hm(0.02, 1.27, 0), 40);
// C5follow: BEAN + the FOLLOW sign beside his head screen-right (the open pantry behind it)
// cam pass: a 3/4 view from the right so THE WINDOW + the low sun read screen-left (the kitchen's visible source, RULE 3)
const C5follow = (f: number, d = 0) => K(f, Hm(1.0, 1.3, 4.25 - 0.0004 * d), Hm(-0.65, 1.18, -0.4), 58);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(85), C1push(103)],
  2: [C2record(103), C2record(150, 47), C2button(172), C2button(194, 22), C2wide(214), C2wide(330, 116)],
  3: [C3turn(330), C3turn(364, 34), C3chew(384), C3chew(444, 60)],   // QA B6: the glide lands by 384 (the shake on a still camera)
  4: [C4stage(444), C4stage(506, 62), C4singer(528), C4singer(593, 65)],
  5: [C5meme(593), C5meme(627, 34), C5follow(645), C5follow(705, 60), C1hook(731), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE CHOMP 407, the gum splat 490). Never at the loop. */
const KICKS: [number, number][] = [[407, 0.0012], [490, 0.0015]];
const camKey = (ks: CK[], f: number): Cam => {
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
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[i + 1], Tn = Bk2.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk2) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const c: Cam = Q ? pathAt(Q, f) : camKey(CAMS[id], f);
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
/** (kit compat) no portals in this short */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = [];
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends
// (742 == 0); steps only on the cuts. The push + the close-ups a touch more.
const DOFK: [number, number][] = [[0, 0.025], [85, 0.025], [102, 0.035], [103, 0.03], [329, 0.03], [330, 0.025], [364, 0.025], [384, 0.035],
  [443, 0.035], [444, 0.03], [592, 0.03], [593, 0.04], [627, 0.04], [645, 0.03], [705, 0.03], [731, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
