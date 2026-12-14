// "Name Gone" (YOU FORGOT THEIR NAME: you forget names the second you hear them, because your brain is busy getting YOUR OWN name ready:
// THE NEXT-IN-LINE EFFECT. THE TWIST: you didn't forget their name; you never heard it. THE FIX: say it back): Bean Stories short, timed to
// ~/name-short/voice/words.json (64 words, the last word "facts." ends 22.01 s = frame 660; voice.wav 22.16 s; a 0.8 s pause is already in
// the voice before "Now the weird part" ("effect." ends 348 -> "Now" 391)). TOTAL 695 frames (23.17 s) = the voice + a ~1.2 s loop tail (the
// FOLLOW sign POOFs, BEAN shakes Sam's hand AGAIN and his face freezes into the same panicked smile + "?" = frame 0: he forgot it again). The
// mix is exactly MIX_SAMPLES = 1112000 samples at 48 kHz.
// THE FACT (SCRIPT.md): the NEXT-IN-LINE EFFECT: people remember much less of what was said just before their own turn to speak, because
// attention shifts to preparing their own words (Brenner 1973; Bond, Pitre & Van Leeuwen 1991). THE TWIST: what is said right before your
// turn is poorly ENCODED in the first place: it is never stored, not lost later (Bond et al. 1991). THE FIX: repeating / retrieving a name
// right away improves later recall (Morris et al. 2005).
//
// ===================== THE CHANNEL UPDATE (user-approved standard; sixth use after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Buzz") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Name.tsx exactly like buzz): "YOU FORGOT / THEIR NAME" ("NAME" yellow), white
//   with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), TWO lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its
//   bottom edge ~HOOK_BOTTOM 0.27 of the frame height), eases out by HOOK_OUT 75, the key word punches on "names" 16 (HOOK_PULSE). FRAME 0's
//   composition leaves room for it: BEAN's hair top, Sam's hair top, THE "?" and every bubble sit BELOW HOOK_CLEAR_Y 0.29 in C1hook from 0 to
//   75; nothing important (a face, the sun disc, a bubble, a bright bulb) under the letters. Captions OFF 0-60 (CAP_OFF: the hook says it).
// 2 SHORT: 23.2 s, 5 shots, 4 hard cuts (173, 469, 541, 572), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You forget names the second you hear them."), ONE explanation (your brain isn't listening: it's busy
//   getting your own name ready = THE REHEARSAL ROOM inside his head 173-386; "the next in line effect" = THE DELI TICKET LINE 302-364), ONE
//   twist ("Now the weird part. You didn't forget their name. You never heard it." 391-499: the SAM bubble lies UNOPENED in the dusty UNREAD
//   tray), the fix ("Say it back." 532-572: "SAM!" -> the bubble is opened + filed: SAVED), the payoff ("Nice to meet you, Sam."), the follow
//   line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("names" 16, "why" 75, "Sam" 147, "listening" 197, "own name" 245-250,
//   "next in line" 314-326, "Now" 391, "their name" 445-450, "never heard it" 474-486, "Say it back" 532-541, "SAVED" 556, "Sam" 590,
//   "Follow" 607): glides >= 18 frames, eased, never a whip, never through a wall / prop / character + 4 HARD CUTS (173 "and your brain"
//   INTO HIS HEAD: THE REHEARSAL ROOM; 469 "You never heard it" back to THE PARTY: THE MEME close-up; 541 "back." INTO HIS HEAD: the name is
//   FILED; 572 "Nice to meet you" back to THE PARTY) + THE LOOP (694 flows into 0: the camera glides from C5meet back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PARTY "golden" (a backyard party at golden hour: the LOW sun at the far end of the garden
//   over the back fence, framed BETWEEN BEAN's and Sam's heads in C1hook (YARD_SUN_BEARING / EL: a warm backlight + rims, long shadows toward
//   the lens), blue shade, haze + motes, string lights (warm, faint in daylight), the grill's soft smoke puffs) -> THE HEAD "rehearse" (a cosy
//   backstage dressing room inside his skull: the dressing-room MIRROR's round bulbs + a hanging WORK LAMP + the low sun through his two round
//   EYE WINDOWS) -> **THE TURN "Now the weird part" (391, C2mail STILL): the WORK LAMP clicks OFF (391) and a theatre SPOTLIGHT on the ceiling
//   rail BANGS ON (392) onto the dusty "UNREAD" tray by the ear door: the room drops into cool blue dark with ONE warm feathered pool ("spot",
//   LOOK_RAMPS rehearse -> spot 391-399). Cause (the lamp + the spotlight head) and effect (the pool on the tray) in ONE frame** -> "golden"
//   (THE PARTY: the meme + say it back) -> "saved" (541-572: the work lamp back ON, warm, triumphant; the spot on the filing cabinet) ->
//   "golden" (572-695 = frame 0: THE LOOP). The party is golden in every party shot (one frozen sun: SUN_FROM).
// 4 FACES one feeling per line (frozen polite panic / sweaty "here's why" / Sam beaming + BEAN mouthing his own name / the worker: busy,
//   oblivious behind earmuffs -> jittery in line -> sheepish / THE MEME / sudden clarity -> pointing "SAM!" / warm, both smiling / proud
//   FOLLOW -> the panic again = frame 0). THE MEME ONLY at the peak (469-499): "THE BUFFERING STARE" (memeAt): BEAN's eyes turn into two blank
//   white discs, each with a LOADING SPINNER (a ring of 8 dots, one bright dot chasing round: rotating), his polite smile frozen half-open,
//   one hair sproinging up like a little antenna ON "heard" 480 (a bent hair curl, short), the audio a dial-up "connecting" gag; ON "The
//   fix?" 500 the spinners PING to a tiny check and his normal eyes blink back. New: no earlier short used it (buzz = the burger call;
//   earworm = smug chew; glow = one-eye nightlight; six = side-eye of betrayal; smell = green puffer; pulse = THE NOPE; spare = shoplifter
//   whistle; mirror = spliced face; float = forced grin + twitch; rumble = tongue-out rocker; ghost = see-through horror; shower = diva;
//   twonose = deadpan mugshot; ruler = swoon; eigengrau = head lid; swallow = sunglasses + a spinner OVER the head (ours is IN the eyes);
//   nose = cross-eyes; onion = tear fountains; blind = hands-on-cheeks; finger = x-ray bones; headrush = toilet strain; blush = tomato red;
//   voice = heart eyes; tickle = laugh explosion; sneeze = shockwave; chili = bulging eyes; hangry = rage; jerk = the falling ape; yawn =
//   the enormous yawn): NOT a wink, NOT a side-eye, NOT cross-eyed, NOT a spinner over the head.
// Every character GENERIC: BEAN (the buzz BEAN: same drawing, messy hair, red nose; here a PARTY look: a coral SHORT-SLEEVED polo shirt with
// a white collar, khaki-olive trousers with NO visible pockets, red sneakers; STANDING, he never walks); SAM (a generic smiling bean: teal
// short-sleeved shirt, curly dark hair, round glasses, a little taller; the stranger he meets: shots 1, 3, 5); THE WORKER (shots 2 + 4: a tiny
// BEAN-alike stagehand inside his head (the same face, the same hair) in a mustard jumpsuit with FLUFFY PINK EARMUFFS ON (why he isn't
// listening), holding a CUE CARD "I'M BEAN! / I'M BEAN!"); 2 GUESTS (small, in the background at the grill / the picnic table, generic,
// never behind BEAN or Sam, never overlapping them). No logos, brands, real people or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; six + glow + earworm + buzz QA lessons): NO hand pose may read as an obscene gesture in ANY frame (never a
// lone upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends).
// THE ONE POINT (BEAN's "SAM!" 530-546): a CLEAR 3/4 INDEX point (index straight, the other three CURLED, the THUMB VISIBLE), the arm short and
// bent, aimed at Sam's chest height, never upright, never at a face. THE HANDSHAKE (0-56, 136-173, 574-604, 668-695): both RIGHT hands
// clasped at CHEST height at SHAKE_C between them (clearly a handshake: both arms SHORT and BENT, sleeves on, the clasped hands drawn as ONE
// clean clasp), pumping gently (shakeAt.pump). Every other hand is OPEN (Sam's wave, the cheer, the startle), a GRIP (the cue card, the
// ticket, the FOLLOW pole) or a REST (hanging OUT at the side). Nothing lewd or phallic: no long rounded skin-coloured shapes, no stretched
// forearms (clamp every IK reach: forearm >= 0.7 x upper arm; keep arms short and bent, with sleeves), NOTHING gripped or tugged at belly / hip
// height, no hands at anyone's crotch, lap or hip-front (resting hands hang OUT at the sides), no tube- / worm- / tadpole-like fx (the
// bubbles are ROUND / rounded-rect with a small triangle tail (glyph drawNameBubble); the grill smoke is ROUND puffs; the spinner is a ring of
// round dots), no hot dogs / sausages / bananas at the grill (the grill holds round BURGER PATTIES + corn-free round veg), no tongue anywhere
// (the "SAM!" shout is a round open mouth). **IMPORTANT (BUZZ_QA A1-A4): NO CHARACTER EVER STANDS DIRECTLY BEHIND ANOTHER from any camera:
// nobody's hands may overlap anyone's hips. BEAN and Sam stand SIDE BY SIDE with clear spacing (SAM_L 0.8 m apart; the guests 3+ m away,
// off both sight lines).** Arms never cross faces (Sam's wave is OUT at his side; the FOLLOW sign is in BEAN's LEFT hand beside his head
// screen-right). Faces are never cropped (Sam's included, in C1hook). Signs have poles ("NOW SERVING" + FOLLOW). Labels >= 6 % of the frame
// height and visible ON their key word ("SAM" 16, "HI, I'M SAM!" 147, "I'M BEAN!" 245-250, "NOW SERVING / YOU" 314-326, "UNREAD" 427-450,
// "SAM!" 532, "SAVED ✓" 556, FOLLOW 607). No partial words cut at the frame edges (a bubble leaving frame shrinks / fades first). Slates /
// labels appear only after the camera LANDS, never over a face.
// Watermark + captions + the hook text on (Name.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (the
// spotlight cone + the eye-window beams are FEATHERED). No floating box sets (the garden is closed: the house, the fence, hedges, trees; the
// room is closed). Every set has a VISIBLE light source (THE SUN DISC IN FRAME in C1hook (between the heads) + C1sam at least; the string
// lights; the mirror bulbs; the work lamp; the spotlight). The effect must READ at phone size with STRONG contrast.
// World units metres. PLACES (separate world offsets):
//   YARD (0,0,0)      THE PARTY (shots 1, 3, 5 = THE LOOP): a backyard party at golden hour: a lawn, a wooden back fence + hedge at the far end
//                     (-z) with THE LOW SUN over it, the house's back wall + a patio screen-left, STRING LIGHTS zig-zagging on poles high over
//                     the lawn (behind the pair), THE GRILL (round kettle) screen-right behind, a picnic table screen-left behind; BEAN STANDS at
//                     BEAN_L facing +z (his RIGHT = -x = screen-left), SAM at SAM_L on his right (screen-left), side by side; the handshake at
//                     SHAKE_C between them.
//   HEAD (1000,0,0)   THE REHEARSAL ROOM (shots 2 + 4): a cosy backstage dressing room inside his skull: THE DRESSING MIRROR (round bulbs) on
//                     the back wall, THE "NOW SERVING" sign + THE TICKET DISPENSER (the deli line), THE EAR DOOR (a round hatch with a porthole
//                     in the right wall: the ear canal behind it) + THE MAIL SLOT + the "UNREAD" TRAY beside it, THE FILING CABINET, THE WORK
//                     LAMP + THE SPOTLIGHT on a ceiling rail, two round EYE WINDOWS high in the back wall (the low sun outside).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 695;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1112000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const YARD: V3 = [0, 0, 0];
export const HEAD: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = YARD;
export const STOP: V3 = YARD;

/** THE HOOK TEXT (lead overlay, Name.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (2 lines at
 *  HOOK_SIZE px @1080). BEAN's + Sam's hair tops, the "?" and every bubble must sit below HOOK_CLEAR_Y in C1hook while it shows (cast + fx +
 *  the cam pass check it). The key word punches on "names" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["YOU FORGOT", "THEIR *NAME*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.27, HOOK_CLEAR_Y = 0.29, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [16];
/** THE PAUSE (frames, [a, b)): the 0.8 s of silence after "...the next in line effect." (ends 348) before "Now the weird part" (391). Shot 2
 *  glides from the deli line to the UNREAD tray in it (364-386) and lands for THE TURN on 391. CAP_OFF = captions hidden 0-60 (the hook
 *  text is up; "You forget names the second you hear them." ends 56). */
export const PAUSE: [number, number] = [348, 391];
export const CAP_OFF: [number, number] = [0, 60];
/** THE LOOP grid: 695 = 8 x 86.875. LOOP_N = 8 whole idle cycles per loop (CYC_P = 86.9 frames ~ 2.9 s: breathing, the handshake pump, the
 *  string lights' sway, the smoke puffs, motes). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole) or is still
 *  at 0 and 695. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 21.72 frames = 82.9 BPM; frame 0 = a downbeat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE PARTY (golden hour; C1hook STILL 0-50 -> glide -> C1why STILL 70-100 -> glide -> C1sam STILL 124-173) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG + whole, centred-right BELOW THE HOOK TEXT, MID-HANDSHAKE with SAM
                  //   (smiling, beaming, screen-left, whole): both RIGHT hands clasped at chest height (SHAKE_C), pumping; BEAN's face a FROZEN
                  //   PANICKED SMILE (a too-wide stiff grin, eyes wide + glassy, brows up, a sweat bead), a bold yellow "?" popped just above his
                  //   crown (ASK_OFF; below HOOK_CLEAR_Y); motion from frame 1 (the pump, breathing, the string lights' sway)
  forget: 7,      // "You forget NAMES (16) the second you hear them.": Sam's mouth opens (12-16) and a round speech bubble "SAM" pops out of it
  names: 16,      //   ON "names" 16 (>= 6 %), then SAILS RIGHT PAST BEAN's RIGHT EAR (16-30: a close miss, a little whoosh, his eyes never move),
  hear: 41,       //   on past him and shrinks away screen-right before it reaches the frame edge (30-46); the "?" pops off 8-14; the hand
                  //   release 56-64
  heres: 67,      // (glide 50-70 -> C1why: BEAN's face + chest, ~30 % of the frame) "HERE'S WHY (75).": the panicked smile cracks, his eyes dart
  why: 75,        //   left-right (a 4-frame two-drawing), a sweat bead runs; he swallows (75-90)
  someone: 108,   // (glide 100-124 -> C1sam: the two of them side by side + the sun between) "Someone says, HI, (130) I'M (141) SAM... (147)":
  hi: 130,        //   SAM waves (his LEFT open palm OUT at his side 126-146), offers his hand again (the clasp 136-142); his speech bubble
  sam: 147,       //   "HI, I'M SAM!" types on word by word (130 / 141 / 147, >= 6 % ON 147); BEAN smiles + nods but his eyes roll UP-LEFT and his
                  //   lips silently mouth his own name ("bean... bean...": 150-173); the bubble drifts toward BEAN's RIGHT ear (152-173), shrinking
                  //   INTO it -> HARD CUT 173 (we follow it in)
  // ---- shot 2 THE REHEARSAL ROOM (HARD CUT 173 "and your brain"; C2door STILL 173-214 -> glide -> C2mirror STILL 234-282 -> glide -> C2deli
  //      STILL 302-364 -> glide (the pause) -> C2mail STILL 386-469; "rehearse" -> "spot" 391-399) ----
  and: 173,       // "and your brain isn't LISTENING (197).": inside his head: THE WORKER (fluffy pink EARMUFFS on) rehearses at the dressing MIRROR in
  listening: 197, //   the foreground, oblivious; behind him the "HI, I'M SAM!" bubble whooshes down the EAR TUNNEL and BONKS the CLOSED EAR DOOR's
                  //   porthole ON 197 (squash, two little stars, the door shudders: doorAt.bonk), slides down out of view and plops out of the MAIL
                  //   SLOT into the "UNREAD" TRAY beside the door (206-214), SEALED (a tape strip across it: unopened)
  its: 219,       // (glide 214-234 -> C2mirror) "It's busy getting YOUR OWN NAME (245-250) ready (257).": the worker at the mirror, card up: "I'M
  own: 245,       //   BEAN! / I'M BEAN!" (the CUE CARD in his hands at chest height, >= 6 %, punched toward the lens ON "own name" 245-250), mouthing
  name: 250,      //   it with big eager flaps (brainAt.mouth), checking his smile in the mirror (his reflection), bouncing on his toes
  scientists: 282,// (glide 282-302 -> C2deli; the worker trots to the deli line 284-300) "Scientists call it the NEXT (314) IN (322) LINE (326)
  next: 314,      //   effect (333).": THE DELI LINE: a red TICKET DISPENSER on a post + a "NOW SERVING" sign on a pole; the worker clutches his
  line: 326,      //   paper ticket + the cue card, jittering on his toes (brainAt.jitter); ON "next" 314 the display flips with a DING, ON "line" 326
  effect: 333,    //   it lands on "YOU" (servingAt.you pop, >= 6 %): he gulps, rehearsing faster
  now: 391,       // (glide 364-386 in the pause -> C2mail: the ear door + the UNREAD tray + the spotlight on its rail) "NOW (391) the WEIRD PART.":
  weird: 399,     //   THE TURN: the WORK LAMP clicks OFF (391), the SPOTLIGHT BANGS ON (392-394) onto the dusty tray: the room goes blue-dark, one
  part: 407,      //   warm pool; the sealed bubble in it, a cobweb, dust (trayAt)
  you3: 427,      // "You DIDN'T (432) FORGET (437) THEIR NAME (445-450).": the bubble in the pool; the "UNREAD" label readable (>= 6 % ON 445-450);
  name2: 450,     //   dust motes drifting in the beam; a tiny dust puff off the bubble ON "name" 450; the worker (background) still rehearsing
  // ---- shot 3 THE PEAK + THE FIX (HARD CUT 469; C3meme STILL 469-500 -> glide -> C3say STILL 520-541) ----
  you4: 469,      // "You NEVER (474) HEARD (480) IT (486).": back at the party, close on BEAN: THE MEME "THE BUFFERING STARE" 469-499: blank
  never: 474,     //   white eyes with LOADING SPINNERS turning, the stuck smile half-open, the antenna hair sproings ON "heard" 480; Sam (beside,
  heard: 480,     //   partly in frame, face whole or fully out) waiting politely
  fix: 506,       // "The FIX? (506)": the spinners PING (500-504) -> a blink, his eyes snap back, bright idea (brows up)
  say: 532,       // (glide 500-520 -> C3say: the pair) "SAY (532) it BACK (541).": BEAN POINTS at Sam (his RIGHT hand: a clear 3/4 INDEX, the
  back: 541,      //   thumb visible, the arm short + bent, at Sam's chest height, 528-546) and shouts his name: a round bubble "SAM!" pops at his
                  //   mouth ON "Say" 532 (>= 6 %) -> HARD CUT 541
  // ---- shot 4 SAVED (HARD CUT 541 "back."; C4saved STILL 541-572; look "saved") ----
  saved: 556,     // inside his head again, the WORK LAMP back ON: the EAR DOOR BURSTS OPEN (541-545, a gust), the worker's earmuffs POP off
                  //   (541-546); the sealed SAM bubble LEAPS out of the tray (543-548), its tape POPS (548: "SAM" revealed), it flies into the
                  //   FILING CABINET's open drawer (550-555); ON 556 the drawer SLAMS and a green "SAVED ✓" STAMP thumps onto its front (>= 6 %);
                  //   the worker cheers (open palms up, OUT at his sides 558-572)
  // ---- shot 5 NICE TO MEET YOU + FOLLOW + THE LOOP (HARD CUT 572; C5meet STILL 572-652 -> glide -> C1hook STILL 678-695) ----
  nice: 572,      // "Nice to meet you, SAM (590).": a WARM handshake at chest height (574-604), both beaming, Sam's eyebrows up (pleased); a tiny
  sam2: 590,      //   sparkle on the clasp ON "Sam" 590
  follow: 607,    // "FOLLOW (607) for more weird body FACTS (646).": the FOLLOW sign rises in BEAN's LEFT hand (607-615, high beside his head
  facts: 646,     //   screen-right, never across his face), a proud grin, a wink on "facts" 646; the sign POOFs (652-660)
  loop: 660,      // THE LOOP: the camera glides back to C1hook (652-678); Sam offers his hand again (664-672), they clasp (668-680); BEAN's face
  end: 695,       //   slides back into the frozen panicked smile (682-692) and the "?" pops over his crown (686-693) = frame 0
} as const;

export type Look = "golden" | "rehearse" | "spot" | "saved";
export type Place = "yard" | "head";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 173, look: "golden", place: "yard", light: "golden" },    // THE PARTY: "You forget names ... Here's why. Someone says, hi, I'm Sam..." (0-163)
  { id: 2, a: 173, b: 469, look: "rehearse", place: "head", light: "golden" }, // THE REHEARSAL ROOM (HARD CUT): "and your brain isn't listening ... You didn't forget their name." (173-460); rehearse -> spot 391-399
  { id: 3, a: 469, b: 541, look: "golden", place: "yard", light: "golden" },   // THE MEME + THE FIX (HARD CUT): "You never heard it. The fix? Say it" (469-541)
  { id: 4, a: 541, b: 572, look: "saved", place: "head", light: "golden" },    // SAVED (HARD CUT): "back." (541-552)
  { id: 5, a: 572, b: 695, look: "golden", place: "yard", light: "golden" },   // NICE TO MEET YOU + FOLLOW + THE LOOP (HARD CUT): "Nice to meet you, Sam. Follow for more weird body facts." (572-660)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["rehearse", "spot", 391, 399, "head"],   // THE TURN "Now the weird part": the work lamp clicks off, the spotlight bangs on (the UNREAD tray)
];
/** shots that share another shot's (frozen) sun: every party shot uses the hook's view (one world bearing; THE LOOP 5 == 1); the second
 *  head shot uses the first's */
export const SUN_FROM: Record<number, number> = { 3: 1, 5: 1, 4: 2 };
export const CUTS = [173, 469, 541, 572];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (5) share the hook spot; THE LOOP: endAt at 695 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 5;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every party shot */
export const inYard = (id: number) => inPlace(id, "yard");
/** (kit compat) */
export const inStop = inYard;
/** which 3D layer Name.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** (cam pass) a TIMED path: Catmull-Rom through [frame, point] keys (held before the first / after the last key) */
export const keyPath = (f: number, K: [number, V3][]): V3 => {
  if (f <= K[0][0]) return K[0][1];
  if (f >= K[K.length - 1][0]) return K[K.length - 1][1];
  let i = 0;
  while (i < K.length - 2 && f >= K[i + 1][0]) i++;
  const P0 = K[Math.max(0, i - 1)][1], P1 = K[i][1], P2 = K[i + 1][1], P3 = K[Math.min(K.length - 1, i + 2)][1], u = (f - K[i][0]) / (K[i + 1][0] - K[i][0]);
  const u2 = u * u, u3 = u2 * u;
  return [0, 1, 2].map((j) => 0.5 * (2 * P1[j] + (-P0[j] + P2[j]) * u + (2 * P0[j] - 5 * P1[j] + 4 * P2[j] - P3[j]) * u2 + (-P0[j] + 3 * P1[j] - 3 * P2[j] + P3[j]) * u3)) as V3;
};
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 86.9 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's slow pulse): phase 0..1 inside the current beat (0 = ON the beat; 4 beats per cycle, 32 per loop: loop-safe) +
 *  the beat index 0..31 */
export const beatPh = (f: number) => cyc(f, 4);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 4) / TOTAL);
/** (kit compat) glint / rub phases */
export const GLINT_P = CYC_P;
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

// ---------------- BEAN's BODY CONTRACT (the buzz BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb rlArm + cast_tn_hand: one renderer, one
 *  sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the sleeve to the hand). Sam + the worker
 *  use the SAME limb design (their own sleeves). */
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
 *  the middle knuckle raised. THE ONLY POINT is BEAN's "SAM!" (528-546): cast_tn_hand "point" (the INDEX straight, middle + ring + little
 *  CURLED, the THUMB visible along the side), the hand in 3/4 (never edge-on, never upright), blended in PER JOINT from "rest"/"open" (all
 *  curls together, the index last). Every other hand is OPEN, a GRIP (the handshake clasp, the cue card, the ticket, the FOLLOW pole) or a
 *  REST. NO hand at the crotch, lap or hip-front; every grip at CHEST height or above. Every twist through edge-on goes through cast.ts
 *  `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips). Arms never
 *  tangle or cross a face (BEAN: the RIGHT hand owns the handshake + the point; the LEFT hand owns the FOLLOW pole). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;
/** BEAN's RIGHT EAR (card-local offset in metres from his soles, his RIGHT = screen-left in the front cameras: the side facing Sam): the
 *  "SAM" tag sails past it (16-30), the "HI, I'M SAM!" bubble drifts INTO it (152-173). */
export const EAR_OFF: V3 = [-0.215, 1.3, 0.03];
/** THE "?" over BEAN's crown (card-local from his soles: just above + right of his hair, BELOW HOOK_CLEAR_Y in C1hook), ASK_H its height (m) */
export const ASK_OFF: V3 = [0.13, 1.73, 0.05], ASK_H = 0.17;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE PARTY (local to YARD; shots 1, 3, 5). A backyard lawn at golden hour (the lawn top GROUND_Y). BEAN STANDS at BEAN_L facing +z; SAM
 *  stands at SAM_L on BEAN's RIGHT (screen-left), SIDE BY SIDE (0.8 m apart: never one behind the other), card scale SAM_SC; their RIGHT hands
 *  meet at SHAKE_C (chest height, in front of the gap). SAM_MOUTH / BEAN_MOUTH = where their speech bubbles start. THE LOW SUN at the far end
 *  of the garden over the back fence (YARD_SUN_BEARING / EL: in C1hook it sits BETWEEN the two heads, above the handshake). The back FENCE at
 *  FENCE_Z (+ a hedge, trees, the neighbours' roofs low beyond), the HOUSE's back wall + patio screen-left (HOUSE_X, the patio door, warm
 *  windows), THE STRING LIGHTS zig-zagging between STRING_POSTS at STRING_H (warm bulbs: faint in daylight), THE GRILL (GRILL_C: a round
 *  kettle grill, round puffs of smoke) screen-right behind, THE PICNIC TABLE (PICNIC_C: a gingham cloth, cups, a cake) screen-left behind,
 *  2 GUESTS at GUEST_L (small, far, never on a sight line behind BEAN / Sam). */
export const BEAN_L: V3 = [0, GROUND_Y, 0];
/** (kit compat) the hook spot = BEAN_L */
export const BEAN_HOOK_L: V3 = BEAN_L;
export const SAM_L: V3 = [-0.8, GROUND_Y, 0.02], SAM_SC = 1.06;
export const SHAKE_C: V3 = [-0.4, 0.97, 0.2];
export const SAM_MOUTH: V3 = [-0.73, 1.28, 0.12], BEAN_MOUTH: V3 = [-0.04, 1.2, 0.12];
export const FENCE_Z = -8, HOUSE_X = -4.6;
/** (the hook band: in C1hook anything at depth d below y 1.25 + 0.196 d clears the hook text: the lights hang at the BACK of the garden only) */
export const STRING_POSTS: V3[] = [[-3.0, GROUND_Y, -5.6], [3.0, GROUND_Y, -5.9], [-2.6, GROUND_Y, -7.4], [2.6, GROUND_Y, -7.6]], STRING_H = 2.6;
export const GRILL_C: V3 = [1.7, GROUND_Y, -3.4], GRILL_R = 0.3, GRILL_H = 0.95;
export const PICNIC_C: V3 = [-2.5, GROUND_Y, -3.6];
export const GUEST_L: V3[] = [[2.5, GROUND_Y, -4.6], [-3.6, GROUND_Y, -5.0]];   // (cam pass) guest 1 fully off the left edge of every party camera
export const YARD_SUN_BEARING = 268, YARD_SUN_EL = 5;

/** THE REHEARSAL ROOM (local to HEAD; shots 2 + 4): a cosy backstage dressing room inside his skull (floor GROUND_Y, x HD_X0..HD_X1, back
 *  wall HD_BACK_Z (behind it: his FACE: the two round EYE WINDOWS EYE_WIN_C, EYE_WIN_D across, the party + the low sun outside), front wall
 *  HD_FRONT_Z behind every camera, a domed ceiling peaking at HD_CEIL). THE DRESSING MIRROR (MIRROR_C, MIRROR_W x MIRROR_H, on the back wall
 *  right of centre, facing +z, round bulbs round its frame) with the worker's spot WK_MIRROR_L in front of it. THE DELI LINE (back-left): the
 *  "NOW SERVING" sign (SERVE_C, SERVE_W x SERVE_H, facing +z) on its pole (SERVE_POLE_L), THE TICKET DISPENSER on a post (TICKET_C), the
 *  worker's spot WK_DELI_L. THE EAR DOOR (the right wall x HD_X1, facing -x): a round hatch (EAR_DOOR_C its centre, EAR_DOOR_D across) with a
 *  PORTHOLE (EAR_WIN_C, EAR_WIN_R), behind it the EAR HALL (a short round corridor to his ear: sets); THE MAIL SLOT (MAIL_SLOT_C) beside it
 *  + THE "UNREAD" TRAY under it (TRAY_C, TRAY_W x TRAY_H: a wire letter tray on a wall bracket, its label plate facing -x); THE FILING CABINET
 *  (CABINET_L its front-centre foot, CABINET_W x CABINET_D x CABINET_H, facing -x; DRAWER_C the top drawer front: the "SAVED ✓" stamp) +
 *  the worker's spot WK_TRAY_L. THE WORK LAMP (WORK_LAMP_C: a hanging enamel shade) + THE SPOTLIGHT (SPOT_C: a theatre spot on a wall
 *  bracket above-left of the door, aimed at TRAY_C from 391). */
export const HD_X0 = -2.4, HD_X1 = 2.4, HD_BACK_Z = -2.0, HD_FRONT_Z = 4.6, HD_CEIL = 3.4;
export const EYE_WIN_C: [V3, V3] = [[-1.5, 2.55, HD_BACK_Z], [1.5, 2.55, HD_BACK_Z]], EYE_WIN_D = 0.75;
export const MIRROR_C: V3 = [1.15, 1.3, HD_BACK_Z + 0.06], MIRROR_W = 0.95, MIRROR_H = 1.25;
export const WK_MIRROR_L: V3 = [1.1, GROUND_Y, -1.15];
export const SERVE_POLE_L: V3 = [-0.75, GROUND_Y, -1.6], SERVE_C: V3 = [-0.75, 2.0, -1.6], SERVE_W = 1.05, SERVE_H = 0.6;
export const TICKET_C: V3 = [-1.45, 1.05, -1.55];
export const WK_DELI_L: V3 = [-0.9, GROUND_Y, -0.8];
export const EAR_DOOR_C: V3 = [HD_X1, 0.75, -0.6], EAR_DOOR_D = 1.4, EAR_WIN_C: V3 = [HD_X1 - 0.02, 1.08, -0.6], EAR_WIN_R = 0.2;
export const MAIL_SLOT_C: V3 = [HD_X1 - 0.02, 1.0, 0.25], TRAY_C: V3 = [HD_X1 - 0.24, 0.74, 0.25], TRAY_W = 0.55, TRAY_H = 0.28;
export const CABINET_L: V3 = [HD_X1 - 0.35, GROUND_Y, 1.15], CABINET_W = 0.55, CABINET_D = 0.55, CABINET_H = 1.25;
export const DRAWER_C: V3 = [CABINET_L[0] - CABINET_D / 2, 0.98, CABINET_L[2]];
export const WK_TRAY_L: V3 = [1.0, GROUND_Y, 0.6];   // (cam pass) front-left of the door: clear of the porthole, the tray label + the stamp in C4saved
export const WORKER_SC = 0.72;
export const WORK_LAMP_C: V3 = [1.9, 2.4, 0.55],   // (cam pass) above the tray: top-RIGHT in C2door / C2mail, far from the watermark
   SPOT_C: V3 = [HD_X1 - 0.12, 2.5, -1.25];
export const HEAD_SUN_BEARING = 270, HEAD_SUN_EL = 8;

// ---------------- soles (world) ----------------
const Yd = (x: number, y: number, z: number): V3 => at(YARD, x, y, z);
const Hd = (x: number, y: number, z: number): V3 => at(HEAD, x, y, z);
/** BEAN's SOLES (world): BEAN_L standing in every party shot (he never walks). The head shots have no BEAN (returns BEAN_L). */
export const beanSoles = (_id: number, _t: number): V3 => Yd(...BEAN_L);
/** SAM's soles (world): SAM_L in every party shot */
export const samSoles = (_id: number, _t: number): V3 => Yd(...SAM_L);
/** guest i's soles (world; party shots) */
export const guestSoles = (_id: number, _t: number, i: number): V3 => Yd(...GUEST_L[i]);
/** THE WORKER's soles (world): shot 2 at the mirror until 284, trots to the deli line 284-300 (during the glide), stays there to 469 (in
 *  C2mail he is small in the background, still rehearsing); shot 4 at the tray. */
export const workerSoles = (id: number, t: number): V3 => {
  if (id === 4) return Hd(...WK_TRAY_L);
  const u = keys(t * FPS, [[284, 0], [300, 1]])[0];
  return Hd(WK_MIRROR_L[0] + (WK_DELI_L[0] - WK_MIRROR_L[0]) * u, GROUND_Y, WK_MIRROR_L[2] + (WK_DELI_L[2] - WK_MIRROR_L[2]) * u);
};
const earW = (): V3 => Yd(BEAN_L[0] + EAR_OFF[0], BEAN_L[1] + EAR_OFF[1], BEAN_L[2] + EAR_OFF[2]);

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HANDSHAKE (party shots; cast draws BOTH right hands as ONE clean clasp at SHAKE_C: chest height, both arms SHORT + BENT, sleeves on):
 *  clasp (0..1 the hands joined: shot 1 1 at 0-56, released 56-64, re-offered + joined 136-142, held to the cut 173; shot 5 joined 574-580,
 *  released 600-606, joined AGAIN 668-680 -> 1 at 695 == frame 0), pump (-1..1 the up-down pump x clasp: cycSin(f, 8), loop-safe; cast moves
 *  the clasp +-0.03 m vertically with it), warm (0..1 shot 5: the real, warm one: both beaming, a slower bigger pump). */
export const shakeAt = (id: number, t: number) => {
  const f = t * FPS;
  let clasp = 0, warm = 0;
  if (id === 1) clasp = Math.max(1 - ramp(T(f), T(56), T(8)), keys(f, [[136, 0], [142, 1]])[0]);
  if (id === 5) { clasp = Math.max(keys(f, [[572, 0], [578, 1], [600, 1], [606, 0]])[0], keys(f, [[668, 0], [680, 1]])[0]); warm = keys(f, [[574, 0], [580, 1], [600, 1], [606, 0]])[0]; }
  return { clasp, pump: clasp * cycSin(f, 8), warm };
};
/** THE HOOK (shot 1, BEAN's face; values at 0 == endAt(5) at 695). panic (0..1 THE FROZEN PANICKED SMILE: a too-wide stiff grin, eyes wide
 *  + glassy, brows up, a sweat bead: 1 at 0-50, eased out 50-62), ask (0..1 THE "?" just above his crown at ASK_OFF: 1 at 0, shrinks off 8-14),
 *  worry (0..1 "Here's why": the smile cracks into a wobbly worried line, eyes DARTING 70-104), dart (-1 / +1 the eye dart: a 4-frame
 *  two-drawing inside worry), sweat (0..1 a sweat bead at his temple), gulp (envelope 76: a swallow), mouthName (0..1 he silently mouths his
 *  OWN name while Sam talks 150-173: small 2-drawing lip flaps, eyes rolled UP-LEFT (eyesUp), a polite nod), eyesUp (0..1), nod (-1..1). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { panic: 0, ask: 0, worry: 0, dart: 0, sweat: 0, gulp: 0, mouthName: 0, eyesUp: 0, nod: 0 };
  if (id !== 1) return Z;
  const worry = keys(f, [[66, 0], [72, 1], [100, 1], [108, 0]])[0], mouthName = keys(f, [[148, 0], [154, 1]])[0];
  return {
    panic: 1 - ramp(T(f), T(50), T(12)), ask: 1 - ramp(T(f), T(8), T(6)), worry, dart: worry * (Math.floor(f / 4) % 2 ? 1 : -1),
    sweat: Math.max(1 - ramp(T(f), T(56), T(10)), worry), gulp: wob(f, 76, 1, 6), mouthName, eyesUp: mouthName,
    nod: mouthName * Math.sin(((f - 148) / 18) * Math.PI * 2),
  };
};
/** SAM (party shots): beam (0..1 his big friendly smile: always ~1), talk (0..1 his mouth open: "SAM" 12-18 (the tag pops out of it ON 16),
 *  "hi, I'm Sam" 128-150 word flaps), wave (0..1 his LEFT open palm waving OUT at his side, shoulder height, 126-146: never across a face),
 *  wait (0..1 shot 3: politely waiting, brows up, 469-530), delight (0..1 shot 3 "SAM!" 534-541 + shot 5: pleased, eyes crinkled). */
export const samAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { beam: 1, talk: 0, wave: 0, wait: 0, delight: 0 };
  if (id === 1) return { ...Z, talk: Math.max(keys(f, [[11, 0], [14, 1], [18, 1], [22, 0]])[0], f >= 128 && f < 151 ? 0.55 + 0.45 * beat2(T(f), T(128), T(151), 4) : 0), wave: keys(f, [[124, 0], [130, 1], [140, 1], [146, 0]])[0] };
  if (id === 3) return { ...Z, wait: keys(f, [[469, 1], [528, 1], [534, 0]])[0], delight: keys(f, [[532, 0], [537, 1]])[0] };
  if (id === 5) return { ...Z, delight: keys(f, [[572, 1], [652, 1], [668, 0]])[0] };
  return Z;
};
/** THE WORKER inside his head (shots 2 + 4; cast draws him at workerSoles, WORKER_SC; he IS a tiny BEAN: the same face + hair). muffs (0..1
 *  the fluffy pink EARMUFFS on his ears: 1 all of shot 2; shot 4 they POP off 541-546), mouth (0..1 the rehearsal flaps "I'M BEAN!": a
 *  2-drawing on beat2, shot 2 throughout, faster in the deli line), card (0..1 the CUE CARD "I'M BEAN! / I'M BEAN!" held up in both hands at
 *  CHEST height: always 1 in shot 2), punch (0..1.12 the card thrust toward the lens + an eager grin ON "own name" 245-250, back by 262),
 *  trot (0..1 the trot mirror -> deli 284-300), jitter (-1..1 shot 2 302-469: bouncing on his toes, a 2-drawing), ticket (0..1 a paper ticket
 *  in his LEFT hand (the card in his RIGHT) from the deli 300 on), gulp (envelope 326: "YOU" lands), startle (envelope shot 4 541: the door
 *  bursts open, eyes pop), cheer (0..1 shot 4 558-572: both open palms UP and OUT at his sides, a big grin). */
export const brainAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { muffs: 0, mouth: 0, card: 0, punch: 0, trot: 0, jitter: 0, ticket: 0, gulp: 0, startle: 0, cheer: 0 };
  if (id === 2) return {
    ...Z, muffs: 1, mouth: 0.4 + 0.6 * beat2(T(f), T(173), T(469), f >= 302 ? 3 : 2), card: 1, punch: keys(f, [[243, 0], [248, 1.12], [250, 1], [258, 1], [264, 0]])[0],
    trot: keys(f, [[284, 0], [300, 1]])[0], jitter: f >= 302 ? pair(f) : 0, ticket: keys(f, [[298, 0], [304, 1]])[0], gulp: wob(f, 326, 1, 6),
  };
  if (id === 4) return { ...Z, muffs: 1 - ramp(T(f), T(541), T(5)), startle: wob(f, 541, 1, 6), cheer: ramp(T(f), T(557), T(5)) };
  return Z;
};
/** THE "NOW SERVING" sign (shot 2; body draws it): the header "NOW SERVING" always; its number window shows a soft rolling blur (no
 *  digits) until "next" 314 (flip: a DING + the roll speeds up), then ON "line" 326 it lands on "YOU" (you: 0..1.12 pop, held; >= 6 % in
 *  C2deli). ding = [314, 326] (audio). */
export const servingAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { roll: 0, flip: 0, you: 0 };
  return { roll: f < 314 ? 0.3 : f < 326 ? 1 : 0, flip: Math.max(wob(f, 314, 1, 5), wob(f, 326, 1, 5)), you: f < 324 ? 0 : keys(f, [[324, 0], [326, 1.12], [329, 1]])[0] };
};
export const DING_F = [314, 326];
/** THE EAR DOOR (head shots; body draws it): bonk (envelope 197: the bubble hits the porthole; the door shudders), open (0..1: closed in
 *  shot 2; shot 4 it BURSTS open 541-545 inward toward the camera side with a spring), gust (envelope 541: a gust of air / speed lines: fx). */
export const doorAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) return { bonk: wob(f, 197, 1, 5), open: 0, gust: 0 };
  if (id === 4) return { bonk: 0, open: Math.min(1.08, spring(f, 541, 0.5, 4)), gust: wob(f, 541, 1, 6) };
  return { bonk: 0, open: 0, gust: 0 };
};
/** THE "UNREAD" TRAY (head shots; body draws the tray + its "UNREAD" label (>= 6 % in C2mail ON 445-450) + the dust + the cobweb): flap
 *  (envelope 206: the MAIL SLOT flap kicks as the bubble pushes through), dust (0..1 a grey dust layer on the tray + the sealed bubble: grows
 *  off-camera 300-384 so it is DUSTY when C2mail lands; held), web (0..1 a small cobweb across the tray corner, same ramp), puff (envelope
 *  450: a little dust puff ON "name"), empty (0..1 shot 4: the bubble has leapt out 543-548). */
export const trayAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) { const d = grow(f, 300, 384); return { flap: wob(f, 206, 1, 4), dust: d, web: d, puff: wob(f, 450, 1, 6), empty: 0 }; }
  if (id === 4) return { flap: 0, dust: 1 - ramp(T(f), T(543), T(4)), web: 1, puff: wob(f, 543, 1, 6), empty: keys(f, [[543, 0], [548, 1]])[0] };
  return { flap: 0, dust: 0, web: 0, puff: 0, empty: 0 };
};
/** THE TURN's LIGHTS (head shots; body draws the work lamp + the spotlight heads, lightfx the glow / the feathered cone / the pool): work
 *  (0..1 the hanging WORK LAMP: on in shot 2 until "Now" 391, it CLICKS OFF 391-393 (a 2-frame flick 0.4 then 0); back ON in shot 4), spot
 *  (0..1 THE SPOTLIGHT: dark until 392, BANGS ON 392-395 (0 -> 1.15 -> 1: a punch, never a strobe), held to 469; shot 4: 0.6, aimed at the
 *  cabinet), aim (world: the pool centre: TRAY_C in 2, DRAWER_C in 4). */
export const spotAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) return { work: f < 391 ? 1 : f < 393 ? 0.4 : 0, spot: f < 392 ? 0 : keys(f, [[392, 0], [394, 1.15], [397, 1]])[0], aim: Hd(...TRAY_C) };
  if (id === 4) return { work: 1, spot: 0.6, aim: Hd(...DRAWER_C) };
  return { work: 0, spot: 0, aim: Hd(...TRAY_C) };
};
/** THE MEME "THE BUFFERING STARE" (shot 3, 469-506; see the header). meme (0..1 on 469-472, off 500-506), spin (rad: the spinners' angle
 *  (the bright dot chasing round the ring of 8 dots, clockwise, ~1 turn per 18 frames)), slack (0..1 the polite smile frozen half-open),
 *  sproing (0..~1.3 spring: the antenna hair curl pops up ON "heard" 480, wobbling), ping (envelope 500: the spinners PING into tiny checks),
 *  blink (0..1 a blink 501-505: the eyes snap back), idea (0..1 506-530: brows up, bright, "I know!"). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { meme: 0, spin: 0, slack: 0, sproing: 0, ping: 0, blink: 0, idea: 0 };
  const meme = ramp(T(f), T(469), T(3)) * (1 - ramp(T(f), T(500), T(5)));
  return {
    meme, spin: ((f - 469) / 18) * Math.PI * 2, slack: meme, sproing: meme * spring(f, 480, 0.7, 6), ping: wob(f, 500, 1, 5),
    blink: keys(f, [[501, 0], [503, 1], [505, 0]])[0], idea: keys(f, [[504, 0], [510, 1], [528, 1], [534, 0]])[0],
  };
};
/** SAY IT BACK (shot 3). point (0..1 BEAN's RIGHT hand: a CLEAR 3/4 INDEX point at Sam's chest (the other fingers curled, the thumb
 *  visible, the arm short + bent) 526-532, held to the cut), shout (0..1 his round open "SAM!" mouth 532-541: never a tongue), bubble (= the
 *  "back" bubble's pop: nameBubbleAt). */
export const sayAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { point: 0, shout: 0 };
  return { point: keys(f, [[526, 0], [532, 1]])[0], shout: keys(f, [[531, 0], [534, 1], [539, 1], [541, 0.8]])[0] };
};
/** SAVED (shot 4, 541-572; body draws the door / tray / cabinet / stamp, fx the bubble flight + the gust, cast the worker). open (= doorAt
 *  .open), leap (0..1 the sealed bubble jumps out of the tray 543-548), unseal (0..1 its tape strip pops off ON 548: the text shows "SAM"),
 *  file (0..1 it flies into the open top drawer 550-555), drawer (0..1 the drawer: open 1 from 541 (pulled by the gust) -> SLAMS shut 555-557),
 *  stamp (0..1.12 the "SAVED ✓" stamp thumps onto the drawer front ON 556 (>= 6 % in C4saved) + a camera kick), cheer (= brainAt.cheer). */
export const savedAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { open: 0, leap: 0, unseal: 0, file: 0, drawer: 0, stamp: 0, cheer: 0 };
  return {
    open: doorAt(id, t).open, leap: keys(f, [[543, 0], [548, 1]])[0], unseal: keys(f, [[548, 0], [551, 1]])[0], file: keys(f, [[550, 0], [555, 1]])[0],
    drawer: keys(f, [[541, 0], [545, 1], [555, 1], [557, 0]])[0], stamp: f < 554 ? 0 : keys(f, [[554, 0], [556, 1.12], [559, 1]])[0], cheer: brainAt(id, t).cheer,
  };
};
/** NICE TO MEET YOU + FOLLOW + THE LOOP (shot 5; the party, golden). warm (= shakeAt.warm), sparkle (envelope 590 "Sam": a little sparkle on
 *  the clasp), sign (0..1.06 the FOLLOW sign in his LEFT fist, high beside his head screen-right: rises 607-615 (after the handshake released
 *  606), held; 0 from 660), grin (0..1 608-652), wink (envelope 646 "facts"), poof (0..1 the sign shrinks into puffs 652-660: the WHOLE sign +
 *  pole scale uniformly about the grip), panic (0..1 THE LOOP: the frozen panicked smile slides back 682-692 -> 1 at 695 == hookAt.panic at 0),
 *  ask (0..1 the "?" pops over his crown 686-693 -> 1 == frame 0). THE LOOP rule: at 695 every value equals hookAt / shakeAt / samAt at 0
 *  and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { warm: 0, sparkle: 0, sign: 0, grin: 0, wink: 0, poof: 0, panic: 0, ask: 0 };
  if (id !== 5) return Z;
  return {
    warm: shakeAt(id, t).warm, sparkle: wob(f, 590, 1, 7), sign: f < 607 || f >= 660 ? 0 : keys(f, [[607, 0], [612, 1.06], [615, 1]])[0],
    grin: ramp(T(f), T(608), T(6)) * (1 - ramp(T(f), T(652), T(10))), wink: wob(f, 646, 1, 7), poof: ramp(T(f), T(652), T(8)),
    panic: keys(f, [[682, 0], [692, 1]])[0], ask: f < 686 ? 0 : keys(f, [[686, 0], [691, 1.12], [693, 1]])[0],
  };
};

// ---------------- THE NAME BUBBLE (THE STAR PROP: fx draws every one with glyph drawNameBubble; body's tray + door, cast's ears read it) ----
/** a speech bubble carrying a name. key: "tag" (shot 1: "SAM" sails past his ear), "hi" (shots 1 -> 2 -> 4: "HI, I'M SAM!": the SAME bubble
 *  all the way: typed out of Sam's mouth, drifts INTO BEAN's ear, bonks the closed ear door, drops through the mail slot into the UNREAD tray,
 *  sits there sealed + dusty, then (shot 4) leaps, unseals to "SAM" and is filed), "back" (shot 3: BEAN's "SAM!"). P = its WORLD centre,
 *  w = its width (m; height ~0.62 w for one line, the tail extra), k = its scale (0..1.12: 0 = not drawn; pops + shrinks ease), typed (0..1
 *  the fraction of the WORDS shown: "HI," / "HI, I'M" / "HI, I'M SAM!"), tail (-1 / +1 its tail side: toward the speaker), rot (rad, a small
 *  wobble / tilt), seal (0..1 a tape strip across it + its face turned to "…": unopened), squash (0..1 the bonk squash), dust (0..1),
 *  text (what it reads once fully typed). Never in the watermark corner, never over a face, never cut by a frame edge (it shrinks first). */
export type NameBubble = { key: "tag" | "hi" | "back"; text: string; typed: number; place: Place; P: V3; w: number; k: number; tail: -1 | 1; rot: number; seal: number; squash: number; dust: number };
export const nameBubbleAt = (t: number): NameBubble[] => {
  const f = t * FPS, s = shotAt(f), out: NameBubble[] = [];
  const B = (o: Partial<NameBubble> & Pick<NameBubble, "key" | "text" | "P" | "w" | "k">): NameBubble => ({ typed: 1, place: s.place, tail: -1, rot: 0, seal: 0, squash: 0, dust: 0, ...o });
  if (s.id === 1) {
    // "SAM" (12-46): out of Sam's mouth ON "names" 16, right PAST BEAN's RIGHT ear (~26), on past him, shrinking away before the frame edge
    if (f >= 12 && f < 46) {
      // (cam pass) a NEAR MISS: it skims right beside his RIGHT ear (in the gap between the two heads, never across a face, never hidden
      // behind a head), then sails off into the garden toward the low sun, shrinking (gone before the fence)
      const P = keyPath(f, [[12, Yd(-0.62, 1.33, 0.25)], [16, Yd(-0.45, 1.42, 0.25)], [22, Yd(-0.38, 1.39, 0.12)], [28, Yd(-0.36, 1.42, -0.8)], [36, Yd(-0.3, 1.5, -2.6)], [44, Yd(-0.25, 1.55, -4.2)]]);
      out.push(B({ key: "tag", text: "SAM", P, w: 0.3, k: keys(f, [[12, 0], [15, 1.12], [17, 1], [36, 0.8], [44, 0]])[0], rot: 0.12 * Math.sin(f * 0.35) }));
    }
    // "HI, I'M SAM!" (128-173): typed word by word on 130 / 141 / 147, then drifts INTO BEAN's right ear 152-172
    if (f >= 128) {
      // (cam pass) it drifts DOWN the gap between the two heads (shrinking) and in at his RIGHT ear from the side: never across his face
      const E = earW(), P = keyPath(f, [[128, Yd(-0.52, 1.7, 0.16)], [152, Yd(-0.52, 1.7, 0.16)], [158, Yd(-0.47, 1.55, 0.12)], [164, Yd(-0.39, 1.41, 0.08)], [172, [E[0] - 0.05, E[1] + 0.01, E[2] + 0.01]]]);
      const typed = f < 141 ? 1 / 3 : f < 147 ? 2 / 3 : 1;
      out.push(B({ key: "hi", text: "HI, I'M SAM!", typed, P, w: 0.56, k: Math.min(keys(f, [[128, 0], [132, 1.12], [134, 1]])[0], keys(f, [[152, 1], [158, 0.75], [164, 0.45], [172, 0]])[0]), rot: 0.05 * Math.sin(f * 0.2) }));
    }
  } else if (s.id === 2) {
    // down the EAR HALL -> BONK the porthole ON "listening" 197 -> slides down out of view -> out of the MAIL SLOT into the TRAY 206-212 -> sealed, dusty
    if (f < 199) {
      const u = keys(f, [[184, 0], [197, 1]])[0], P = along3([Hd(4.6, 1.3, -0.6), Hd(HD_X1 + 0.08, EAR_WIN_C[1], EAR_WIN_C[2])], u);
      out.push(B({ key: "hi", text: "HI, I'M SAM!", P, w: 0.42, k: keys(f, [[184, 0], [188, 1]])[0], squash: wob(f, 197, 1, 3), tail: -1 }));
    } else if (f < 205) {
      out.push(B({ key: "hi", text: "HI, I'M SAM!", P: Hd(HD_X1 + 0.08, EAR_WIN_C[1] - 0.4 * smooth((f - 199) / 5), EAR_WIN_C[2]), w: 0.42, k: 1, squash: wob(f, 197, 1, 3) }));
    } else {
      const u = keys(f, [[205, 0], [212, 1]])[0], P = along3([Hd(...MAIL_SLOT_C), Hd(MAIL_SLOT_C[0] - 0.22, MAIL_SLOT_C[1] + 0.02, MAIL_SLOT_C[2]), Hd(TRAY_C[0], TRAY_C[1] + 0.14, TRAY_C[2])], u);
      out.push(B({ key: "hi", text: "HI, I'M SAM!", P, w: 0.42, k: keys(f, [[205, 0.3], [209, 1]])[0], rot: -0.18 * u, seal: keys(f, [[208, 0], [212, 1]])[0], dust: trayAt(2, t).dust }));
    }
  } else if (s.id === 3) {
    // BEAN's "SAM!" ON "Say" 532 (tail toward BEAN, screen-right)
    if (f >= 530) out.push(B({ key: "back", text: "SAM!", P: Yd(-0.3, 1.66, 0.22), w: 0.44, k: keys(f, [[530, 0], [532, 1.12], [534, 1]])[0], tail: 1, rot: 0.06 }));
  } else if (s.id === 4) {
    // leaps out of the tray 543-548, UNSEALS ON 548 ("SAM"), flies into the open drawer 550-555, gone ON the slam 556
    const L = savedAt(4, t), T0 = Hd(TRAY_C[0], TRAY_C[1] + 0.14, TRAY_C[2]), UP = Hd(1.85, 1.45, 0.6), DR = Hd(...DRAWER_C);
    const P = L.file > 0 ? along3([UP, DR], L.file) : along3([T0, UP], L.leap);
    if (f < 556) out.push(B({ key: "hi", text: L.unseal > 0.5 ? "SAM" : "HI, I'M SAM!", P, w: 0.42 + 0.14 * L.unseal, k: 1 - smooth((f - 551) / 5) * 0.8, rot: -0.18 * (1 - L.leap), seal: 1 - L.unseal, dust: 1 - L.leap }));
  }
  return out;
};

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
/** "Name Gone"'s things. BEAN: a CORAL short-sleeved polo (white collar, 2 cream buttons), khaki-olive trousers (NO visible pockets), red
 *  sneakers. SAM: a TEAL short-sleeved shirt, dark curly hair, round glasses, warm brown skin tone variant (samSkin), grey trousers, white
 *  sneakers. THE WORKER: a tiny BEAN (his skin + hair) in a MUSTARD jumpsuit, FLUFFY PINK EARMUFFS on a pink band, a cream CUE CARD with ink
 *  letters. THE BUBBLES: white with a thick ink edge, ink letters ("SAM" + "SAM!" letters may be a deep coral: bubbleName). THE "?": hot
 *  yellow with a thick ink edge. THE SPINNER (the meme eyes): ink-grey dots + one bright cyan chasing dot. THE PARTY: a green lawn, a honey
 *  wooden back fence, a dark green hedge, the house's cream weatherboard back wall + a terracotta patio, warm-white string-light bulbs, a black
 *  kettle grill (round puffs of pale smoke), a red-white gingham picnic cloth. THE REHEARSAL ROOM: plum-and-gold backstage walls (soft quilted
 *  panels, cute, never anatomical: no brain folds, no veins), a warm wood floor + a round rug, the dressing mirror's warm bulbs, a red ticket
 *  dispenser, the "NOW SERVING" sign dark with AMBER letters, a brass porthole door (dusty-pink ear hall behind it), a wire tray with a cream
 *  "UNREAD" label, grey dust, an olive-green filing cabinet, a green "SAVED ✓" stamp, a cream enamel work lamp, a black theatre spotlight. The
 *  FOLLOW sign = the pink pill. */
export const NM_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", shirt: "#ff7a5a", shirtDk: "#d8503a", collar: "#fff8ee", button: "#fff4dc",
  trouser: "#8a8a4a", shoe: "#e0403a", ink: "#241726",
  samSkin: "#c88a5a", samSkinDk: "#a06a42", samHair: "#2a1c1a", samShirt: "#2ab0a8", samShirtDk: "#1a7a74", samTrouser: "#5a5a6a", samShoe: "#f4f0e8", glasses: "#241726",
  bubble: "#ffffff", bubbleInk: "#241726", bubbleName: "#e04a3a", tape: "#e8d8a8", ask: "#ffd23a", askHi: "#fff6b0",
  spinner: "#6a6a7a", spinnerHi: "#5ae0ff", check: "#3ac86a", sweat: "#bfe8ff",
  lawn: "#6cc04a", lawnDk: "#3e8a3a", fence: "#d8a060", fenceDk: "#a8703a", hedge: "#2e7a3a", house: "#f4e4c8", patio: "#c86a4a",
  bulb: "#fff0b8", bulbGlow: "#ffd27a", wire: "#2a2230", grill: "#2a2a30", smoke: "#f0ece8", gingham: "#e8404a", cloth: "#ffffff",
  sky: "#ffc890", sun: "#ffd890",
  wall: "#6a3a6a", wallDk: "#4a2a4e", trim: "#d8a83a", floor: "#b8844a", rug: "#e05a6a", mirror: "#cfe6ff", mirrorFrame: "#d8a83a", mirrorBulb: "#fff2c8",
  dispenser: "#e0303a", ticket: "#fff4dc", serve: "#1a1424", serveText: "#ffb83a", serveGlow: "#ffd27a", pole: "#8a94a8",
  door: "#c8945a", doorDk: "#8a5a32", brass: "#d8a83a", earHall: "#f0a8a0", slot: "#d8a83a", tray: "#8a94a8", label: "#fff4dc", labelInk: "#241726",
  dust: "#a8a0a0", web: "#e8e8f0", cabinet: "#7a8a4a", cabinetDk: "#4e5a2e", stamp: "#2aa84a", stampInk: "#ffffff",
  lamp: "#fff4dc", lampBulb: "#fff0b0", spot: "#2a2a30", spotBeam: "#ffe8b0",
  jumpsuit: "#f0b83a", jumpsuitDk: "#c08a1a", muffs: "#ff9ac8", muffsDk: "#e06aa0", card: "#fff8ec", cardInk: "#241726",
  follow: "#ff4a6a", followText: "#ffffff",
};
/** (kit compat) the buzz palette name: the copied kits + placeholders may still import BZ_PAL: it is NM_PAL */
export const BZ_PAL = NM_PAL;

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
// you 0 forget 7 NAMES 16 the 25 second 29 you 38 hear 41 them 47 | (glide 50-70) here's 67 WHY 75 | (glide 100-124) someone 108 says 119
// HI 130 I'M 141 SAM 147 | and 173 (HARD CUT, THE REHEARSAL ROOM) your 179 brain 183 isn't 190 LISTENING 197 | (glide 214-234) it's 219 busy
// 226 getting 233 your 241 OWN 245 NAME 250 ready 257 | (glide 282-302) scientists 282 call 297 it 305 the 309 NEXT 314 IN 322 LINE 326
// effect 333 | [THE PAUSE 348-391; glide 364-386] NOW 391 the 396 weird 399 part 407 you 427 didn't 432 forget 437 THEIR 445 NAME 450 | you 469
// (HARD CUT, THE MEME) NEVER 474 HEARD 480 IT 486 the 500 FIX 506 | (glide 500-520) SAY 532 it 538 back 541 (HARD CUT, SAVED 556) | nice 572
// (HARD CUT) to 578 meet 581 you 586 SAM 590 FOLLOW 607 for 617 more 622 weird 628 body 637 FACTS 646 | THE LOOP glide 652-678 -> C1hook.
// ---- shot 1 + 3 + 5: THE PARTY (BEAN at BEAN_L, Sam at SAM_L screen-left; the sun between their heads; the watermark corner = plain sky /
// house wall) ----
// C1hook: frame 0 + THE LOOP's landing: BEAN BIG + WHOLE (hair top + the "?" below HOOK_CLEAR_Y .29, soles above the bottom edge), right of
// centre; SAM WHOLE on the left (face never cropped), the clasp at chest height between them, the sun disc between their heads (never behind
// a head, never under the hook band)
const C1hook = (f: number) => K(f, Yd(-0.38, 1.2, 3.3), Yd(-0.38, 1.25, 0), 50);
// C1why (70-100): (cam pass) a PUSH-IN two-shot: BEAN's face + chest big, Sam's face still WHOLE at the left (no face crosses the frame edge in
// the glide): the cracked smile + darting eyes on "why" 75
const C1why = (f: number, d = 0) => K(f, Yd(-0.42, 1.3, 2.85 - 0.0004 * d), Yd(-0.42, 1.28, 0), 50);
// C1sam (124-173): the pair side by side from the front-left (Sam's face + wave + the typed bubble + BEAN's ear in one frame; the sun disc
// in frame); the bubble's drift into the ear reads
const C1sam = (f: number, d = 0) => K(f, Yd(-0.45, 1.25, 3.5 - 0.0004 * d), Yd(-0.45, 1.3, 0), 50);
// C3meme (469-500): THE BUFFERING STARE: his head ~40 % of the frame, never cropped, eyes big; Sam fully out of frame or face whole
const C3meme = (f: number, d = 0) => K(f, Yd(0.02, 1.3, 1.45 - 0.0004 * d), Yd(0.0, 1.27, 0), 38);
// C3say (520-541): the pair: BEAN's 3/4 point at Sam + the "SAM!" bubble between them (>= 6 %)
const C3say = (f: number, d = 0) => K(f, Yd(-0.42, 1.2, 3.4 - 0.0004 * d), Yd(-0.42, 1.24, 0), 50);
// C5meet (572-652): the warm handshake + FOLLOW (the sign high beside BEAN's head screen-right: room on the right); both faces whole
const C5meet = (f: number, d = 0) => K(f, Yd(-0.25, 1.2, 3.6 - 0.0004 * d), Yd(-0.25, 1.3, 0), 52);
// ---- shot 2 + 4: THE REHEARSAL ROOM (the watermark corner = plain wall / ceiling) ----
// C2door (173-214): the worker at the mirror (foreground, earmuffs, card) + THE EAR DOOR's porthole (the bonk ON "listening" 197) in one frame
const C2door = (f: number, d = 0) => K(f, Hd(-0.6, 1.0, 2.6 - 0.0004 * d), Hd(1.75, 1.1, -0.35), 58);
// C2mirror (234-282): the worker WHOLE, framed by the bulb mirror (every bulb below the watermark band; the eye window top-right) + the cue
// card "I'M BEAN! / I'M BEAN!" (>= 6 % on "own name" 245-250)
const C2mirror = (f: number, d = 0) => K(f, Hd(1.2, 0.8, 1.8 - 0.0004 * d), Hd(1.2, 1.3, -1.9), 52);
// C2deli (302-364): the worker in line + the ticket dispenser + "NOW SERVING / YOU" (>= 6 % on 314-326)
const C2deli = (f: number, d = 0) => K(f, Hd(-0.5, 0.85, 2.25 - 0.0004 * d), Hd(-0.8, 1.35, -1.6), 54);
// C2mail (386-469): THE TURN: the work lamp + the spotlight head + the pool on the dusty "UNREAD" tray (>= 6 % on 445-450) + the ear door
const C2mail = (f: number, d = 0) => K(f, Hd(-0.1, 1.35, 2.0 - 0.0004 * d), Hd(2.0, 1.35, -0.35), 56);
// C4saved (541-572): the door bursting open + the tray + the worker + THE FILING CABINET + the "SAVED ✓" stamp (>= 6 % on 556)
const C4saved = (f: number, d = 0) => K(f, Hd(-0.4, 0.9, 3.0 - 0.0004 * d), Hd(1.8, 1.1, 0.4), 54);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(50), C1why(70), C1why(100, 30), C1sam(124), C1sam(173, 49)],
  2: [C2door(173), C2door(214, 41), C2mirror(234), C2mirror(282, 48), C2deli(302), C2deli(364, 62), C2mail(386), C2mail(469, 83)],
  // (QA A4) a CUT on "fix" 506 (C3meme -> C3say): Sam is never half in frame (no glide drags his face in across the left edge)
  3: [C3meme(469), C3meme(505, 36), C3say(506), C3say(541, 35)],
  4: [C4saved(541), C4saved(572, 31)],
  5: [C5meet(572), C5meet(652, 80), C1hook(678), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
// (cam pass) the C2door -> C2mirror glide passes ONE extra key (224) so the eye window + the mirror's top bulbs never cross the watermark corner
export const RIDE: Record<number, Path[]> = {
  2: [{ k: [C2door(214, 41), K(224, Hd(0.356, 0.952, 2.441), Hd(1.566, 1.297, -1.197), 58.08), C2mirror(234)], rest: [true, true] }],
};
/** camera shakes: [frame, amplitude] (THE BONK 197, THE STAMP 556). Never at the loop. */
const KICKS: [number, number][] = [[197, 0.001], [556, 0.0014]];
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
// (694 == 0); steps only on the cuts. The close-ups a touch more.
const DOFK: [number, number][] = [[0, 0.025], [50, 0.025], [70, 0.035], [100, 0.035], [124, 0.025], [172, 0.025], [173, 0.03], [468, 0.03],
  [469, 0.045], [505, 0.045], [506, 0.025], [540, 0.025], [541, 0.03], [571, 0.03], [572, 0.025], [652, 0.025], [678, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
