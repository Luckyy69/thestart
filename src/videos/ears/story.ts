// "Ears" (YOUR EARS NEVER STOP GROWING: your ears keep getting longer your whole life, every single year. THE TWIST: a doctor measured
// hundreds of ears: about a fifth of a millimetre a year, so by the time you're old your ears are a whole centimetre longer: that's why
// grandpa's ears look huge: gravity is slowly stretching you): Bean Stories short, timed to ~/ears-short/voice/words.json (60 words, the last
// word "facts." ends 23.10 s = frame 693; voice.wav 23.28 s; the 0.8 s pause is already in the voice before "Now the weird part" ("year."
// ends 176 -> "Now" 226)). TOTAL 729 frames (24.3 s) = the voice + a ~1.2 s loop tail (THE TICK WIPE from grandpa's ear back to the bathroom
// mirror at golden hour: young BEAN leans in, sees his reflection's ears and STARTLES = frame 0). The mix is exactly MIX_SAMPLES = 1166400
// samples at 48 kHz.
// THE FACT (SCRIPT.md): adult ears lengthen ~0.22 mm a year on average (Heathcote JA, "Why do old men have big ears?", BMJ 1995;311:1668;
// confirmed by later cross-sectional studies, e.g. Niemitz 2007, Mori 2014); x ~50 years = ~1 cm. Cause: the skin + cartilage slowly
// stretch / sag with age (collagen + elastin changes + gravity), framed "gravity is slowly stretching you". On screen: "0.2 mm a year", "+1 cm".
// ON SCREEN "your ears" are BEAN's own ears: CUTE ROUND cartoon C-SHAPED ears (skin-coloured, an ink rim + one soft inner C curl). NEVER
// anatomical (no ear canal, no wax, no blood, no lobes hanging), NEVER pointy elf ears, NEVER tube- or stick-shaped, NEVER pink capsules. EAR
// GROWTH = a SMOOTH GENTLE UNIFORM SCALE of the round ears about their attachment point (earScaleAt), never a stretch into long droopy shapes.
//
// ===================== THE CHANNEL UPDATE (user-approved standard) ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Ears.tsx exactly like brainfuel): "YOUR EARS / NEVER STOP / GROWING"
//   ("GROWING" yellow). White with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark
//   band (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM), eases out by HOOK_OUT 75 (fade 62-75). GROWING punches ON "longer" 31 (HOOK_PULSE,
//   the LONGER tape lands). Frame 0 leaves room for it: BEAN's face, the reflection's face, the mirror's face area + the sun disc sit BELOW
//   HOOK_CLEAR_Y in C1hook (never a letter over a face). Captions OFF 0-62 (CAP_OFF), on from "your" 66 at the bottom.
// 2 SHORT: 24.3 s, 4 shots, 3 cuts (216 under THE TICK WIPE, 388 hard, 704 under THE TICK WIPE), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your ears keep getting longer... your whole life. Seriously. Every single year."), building to ONE
//   twist ("Now the weird part. A doctor measured hundreds of ears... about a fifth of a millimeter a year. So by the time you're old... your
//   ears are a whole centimeter longer."), the peak ("That's why grandpa's ears look huge. Gravity is slowly stretching you."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("ears" 8, "longer" 31, "whole life" 72-80, "Seriously" 108, "every
//   single year" 143-164, "Now" 226 (THE LAMP CLICK), "doctor measured" 272-282, "hundreds" 293, "fifth of a millimeter a year" 339-366, "old"
//   421, "whole centimeter longer" 460-481, "grandpa's ears look huge" 518-544, "gravity" 571, "stretching you" 600-613, "Follow" 639): glides
//   >= 18 frames, eased, never a whip, never through a wall / prop / character. Cuts: 216 (THE TICK WIPE 206-225: the camera pushes toward
//   BEAN's ear, a soft round RULER-YELLOW IRIS with ink tick marks round its rim + cream sparkles (never black) swells from his ear 206-212,
//   full cover 212-220, HARD CUT under it at 216, the iris opens 220-225 onto THE CLINIC), 388 (hard: "So" 396: THE PORCH), 704 (THE TICK WIPE
//   694-713 from grandpa's ear back to THE BATHROOM = THE LOOP's tail). THE LOOP: 728 flows into 0 (shot 4 = the hook camera, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BATHROOM "golden" (frame 0 = golden hour: a LOW warm sun through the little bathroom
//   window (THE SUN DISC visible IN the window, low above the sill), long warm window-shaped light patches across the tiles + the vanity, blue
//   shade, warm haze + motes) -> THE TURN "Now the weird part" (C2lamp STILL, the cause in frame): THE CLINIC opens "clinicDim" (a cosy
//   evening clinic, cool blue, readable) and ON 226 the DOCTOR's flat open mitten taps the flat round SWITCH PUCK on the cabinet: THE ROUND EXAM
//   LAMP CLICKS ON (lampAt: a soft warm glow, NO hard beam): "clinicDim" -> "clinic" 226-232 -> THE PORCH "porchDay" (388: a bright late
//   afternoon) -> THE YEARS FLY BY 398-424 (a sky time-lapse: clouds race, the SUN DISC arcs down to the far hills: "porchDay" -> "sunset") ->
//   THE PORCH "sunset" (424-704: the low sun disc beyond the house corner, long warm light, blue shade) -> THE BATHROOM "golden" (704-729) =
//   frame 0 (THE LOOP).
// 4 FACES one feeling per line (BEAN: STARTLED at his reflection's bigger ears // checking his ear "longer" // wonder at his photos "whole
//   life" // DEADPAN raised brow "Seriously." // alarmed as every candle pops his ears a hair "every single year" // THE CLINIC: the doctor's
//   click + a curious "hmm" // busy, cheerful measuring, the tally rolls to 312 // precise: the loupe "0.2 mm a year" // THE PORCH: content
//   rocking while the years fly by -> GRANDPA BEAN // wonder, eyes up at the ruler "+1 cm" // THE MEME // the GRAVITY label + the apple:
//   MOCK-BETRAYED // proud FOLLOW -> THE TICK WIPE -> young BEAN at the mirror again, startled = frame 0).
//   THE MEME ONLY at the peak (505-570): "THE GRANDPA EAR FLAP" (flapAt): GRANDPA BEAN in his porch ROCKING CHAIR at sunset; a gentle BREEZE
//   (leaves + motes drifting) makes his big round ears FLAP SOFTLY LIKE LITTLE WINGS (a gentle rotation about their attachment, both ears in
//   sync, never a stretch); on "ears" 532 he LIFTS AN INCH off the seat for a beat (flapAt.lift: 0.025 m, the chair stays put), floats,
//   settles back, and turns to the LENS DEADPAN (eyes level + round behind his round glasses, a flat tiny mouth, no blink) on "huge" 544-570.
//   NEW vs every earlier short (checked src/videos/*: the scroll freeze (brainfuel), the night-guard nod (hotel), the pillow-crease stare
//   (dreams), the buffering face / stare, the slow clap, the statue, the secondhand cringe, the mirror wink, the eyebrow wiggle, the
//   dead-inside deflate, the who-dis chin tuck, the totally-normal sip, the smug chew, the stare-down, the nope, the side-eye of betrayal, the
//   proud nightlight, the proud parent tear, the green puffer; deja's grandpa only strolls + tips his cap). No spiral eyes, no pinprick pupil,
//   no wink, no jaw drop in the meme.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose, CUTE ROUND C-EARS; a cosy LONG-SLEEVED striped tee
// (cuffs at both wrists) + joggers + socks; in the bathroom he STANDS at the vanity, his hands always at CHEST height or above); GRANDPA BEAN =
// the SAME BEAN aged (ageAt): a WHITE TUFT of hair, ROUND GLASSES, a cosy mustard CARDIGAN (long sleeves, cuffs), the same red nose, BIGGER
// round ears; he SITS in the rocking chair, hands at chest height; NO CANE / WALKING STICK EVER. THE DOCTOR "doctor": a generic round
// friendly cartoon BLOB doctor (WIDE + round, mint skin, a white COAT with two round buttons, a round silver HEAD MIRROR on a band, cute
// eyes, rosy cheeks, stubby SLEEVED arms, round MITTENS: no thumb bump); NO STETHOSCOPE, no tubes. THE PATIENTS "patient0..7": round WIDE cute
// blob folk in pastel colours (peach, lilac, sky, lemon, mint, coral, cream, sage), each with two cute round C-ears, never tall capsules.
// No logos, brands, real people, app or platform UI.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up; blends included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Prefer
// OPEN palms / fists / MITTENS. BEAN's hands: STARTLE (both open palm mittens up at CHEST / shoulder height, splayed, beside his chest, never
// across the face), CHECK (ONE open mitten cupped BESIDE his own ear at head height, never over his face), WOW (both open mittens at chest
// height), REST (both mittens loosely together at chest height). GRANDPA: REST (both mittens on the chair's arm tops at chest height: the arms
// are HIGH arms), CUP (both open mittens cupped at CHEST height, screen-right, to catch the apple), HOLD (the apple in both mittens at chest
// height), GRIP (the FOLLOW pole at chest height). THE DOCTOR: TAP (ONE flat open mitten DOWN on the switch puck at its chest height), RULER
// (the SHORT FLAT RULER held upright beside a patient's ear at EAR height: a flat strip, ticks only, no numbers), WAVE-free. TA-DA / hello =
// short bent sleeved arms with OPEN palm mittens at SHOULDER height. No single protruding digit in any frame. Arms SHORT and BENT, with
// SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm curves; never long upright arm tubes with knob tips).
// Arms never cross faces. Hands NEVER pass in front of anyone's lower belly, hips or crotch; transitions travel at CHEST HEIGHT or above.
// NOTHING stick-, knob- or tube-shaped at belly / hip height (no faucet spouts, no lamp stems, no cane, no railing posts in front of anyone, no
// cables, no hoses, NO STETHOSCOPE). Held items (the ruler, the apple, the FOLLOW sign) at chest / head height only. No character directly
// behind another's hips (the queue stands SIDE BY SIDE in a shallow diagonal, each patient fully visible). No tube / worm fx. No tongue
// anywhere (open mouths are dark plum with NO pink lower fill). No nose-picking. No tall pink capsule silhouettes. No smoking, no alcohol.
// Eyes stay CUTE CARTOON EYES (grandpa's behind round glasses, still big + round). Faces are never cropped. Signs: the FOLLOW board + pole
// appear TOGETHER as ONE piece (never a bare pole in a fist). Labels >= 6 % of the frame height and READABLE ON their key word ("LONGER" 31,
// "312" 293, "0.2 mm / a year" 339-366, "+1 cm" 460-481, "GRAVITY" 571, FOLLOW 639+): SETTLED (no scaling, no motion blur) on the key-word
// frame. No partial words on holds. Slates / labels appear only after the camera LANDS, never over a face.
// Watermark + captions + the hook text on (Ears.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines
// (the sun comes through the window as SOFT feathered pools). No floating box sets (THE BATHROOM + THE CLINIC are CLOSED rooms with ceilings;
// THE PORCH is a real porch on a house: deck, house wall, eave, a garden, far hills, sky). Every set has a VISIBLE light source (THE SUN DISC
// in the bathroom window; THE EXAM LAMP in the clinic; THE SUN DISC in the porch sky). No full-black frames.
// World units metres. PLACES (separate world offsets):
//   BATH (0,0,0)        THE BATHROOM (shots 1 + 4 = THE LOOP): a cosy generic bathroom at golden hour: THE VANITY along the back wall (-z)
//                       with a round basin, THE MIRROR above it (its glass shows THE REFLECTION: cast's mirrored BEAN card BEHIND the glass,
//                       his ears a bit BIGGER), THE LITTLE WINDOW screen-right of the mirror (the sun IN it), THE PHOTO ROW (5 framed BEAN
//                       photos, baby -> grandpa) on the wall screen-left of the mirror, BEAN standing in front of the vanity's left half.
//   CLINIC (1000,0,0)   THE CLINIC (shot 2): a cosy generic doctor's room: THE CABINET (screen-left) with THE ROUND EXAM LAMP + THE SWITCH
//                       PUCK on top, THE DOCTOR beside it, THE MEASURE SPOT, THE QUEUE of round patients stretching screen-right, THE TALLY
//                       COUNTER on the back wall above them, a cute round C-ear poster (no text), a small evening window.
//   PORCH (2000,0,0)    THE PORCH (shot 3): the wooden porch of a little sky-blue house (the wall + window + door behind, the eave above),
//                       THE ROCKING CHAIR at the porch's open front edge, THE APPLE TREE beyond the porch screen-right (one leafy branch
//                       reaching over the porch edge above-right of grandpa's head, THE APPLE hanging from it), a garden + far hills + the
//                       big sky with THE SUN DISC beyond the house corner (screen-right).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 729;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1166400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const BATH: V3 = [0, 0, 0];
export const CLINIC: V3 = [1000, 0, 0];
export const PORCH: V3 = [2000, 0, 0];

/** THE HOOK TEXT (lead overlay, Ears.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully), easing
 *  out to gone at HOOK_OUT (fade 62-75); its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM (3 lines at HOOK_SIZE @1080). BEAN's face, the
 *  reflection's face + the sun disc sit below HOOK_CLEAR_Y while it shows (C1hook). GROWING punches ON "longer" 31 (HOOK_PULSE). */
export const HOOK_LINES = ["YOUR EARS", "NEVER STOP", "*GROWING*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [31];
/** THE BREATH (frames, [a, b)): the gap after "...Every single year." (ends 176) before "Now the weird part" (226): the candles finish
 *  counting up (to 196), BEAN leans in to the mirror to inspect his ear (196-212), the camera pushes toward his ear (196-216) under THE TICK
 *  WIPE (206-225, CUT 216), the clinic opens dim and the doctor's mitten goes to the switch puck (220-226). CAP_OFF = captions hidden 0-62
 *  (the hook text says it). */
export const PAUSE: [number, number] = [176, 226];
export const CAP_OFF: [number, number] = [0, 62];
/** THE LOOP grid: 729 frames = 1166400 samples = 40 beats x 29160 samples EXACTLY. LOOP_N = 20 whole idle cycles per loop (CYC_P = 36.45
 *  frames = 1.215 s: breathing, motes, leaf sway); BEAT_P = CYC_P / 2 = 18.225 frames = 98.77 BPM, 40 beats per loop (frame 0 = a downbeat;
 *  beat b at sample b x 29160). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k whole, or a whole fraction of LOOP_N
 *  like 1 / 20, 1 / 10, 1 / 5, 1 / 4, 1 / 2) or is still at 0 and 729. Frame periods are NOT whole numbers: never use f % CYC_P. */
export const LOOP_N = 20;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE BATHROOM ("golden"; C1hook STILL 0-44 -> glide 44-62 -> C1photos STILL 62-88 -> glide 88-106 -> C1brow STILL 106-124 ->
  //      glide 124-142 -> C1cake STILL 142-196 -> THE PUSH 196-216 (RIDE) toward his ear under THE TICK WIPE 206-225; HARD CUT 216 under it) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: golden hour, a cosy bathroom, THE SUN DISC low in the little window;
                  //   BEAN BIG at the vanity mirror, STARTLED (hookAt.startle 1: eyes wide, brows up, a small plum "o", both open palm
                  //   mittens up at chest height, a tiny hop just landed, two little startle ticks (fx)); IN THE MIRROR his REFLECTION
                  //   (cast: the mirrored BEAN behind the glass) looks back at him with its ears visibly BIGGER (earScaleAt "refl" 1.18 vs
                  //   his 1.0): cute + funny. Faces, mirror face area + sun below HOOK_CLEAR_Y. Motion from frame 1 (the startle settle,
                  //   breathing, motes)
  ears: 8,        //   the REFLECTION's ears do a little "boing" (earScaleAt refl: +0.08 bump 6-18); BEAN's eyes dart to it
  keep: 16,
  getting: 23,
  longer: 31,     // "LONGER": THE LONGER TAPE (ov_labels: a short flat yellow measuring-tape strip with ink ticks + "LONGER" printed on it,
                  //   its end tab pinned at BEAN's ear: TAPE_SCR; pops 24-30, SETTLED exactly 1 from 30, held to 52, out 52-58); BEAN's own
                  //   ears grow a hair (earScaleAt bean +0.03 over 26-34); BEAN CHECKS his ear (ONE open mitten cupped beside it, 28-50);
                  //   GROWING punches (HOOK_PULSE)
  // glide 44-62 (C1photos: the PHOTO ROW on the wall screen-left of the mirror, BEAN at the screen-right edge glancing at it) ----
  your2: 66,      // "YOUR WHOLE LIFE.": THE PHOTO ROW (body: 5 framed photos hanging on the wall from frame 0: BEAN as a BABY, a KID, a TEEN,
  whole: 72,      //   an ADULT, a GRANDPA (white tuft, round glasses), his round ears a little BIGGER in each (photosAt.ears)); each photo PINGS
  life: 80,       //   in turn (a warm glint + a tiny wiggle: photosAt.ping 62 / 66 / 70 / 74 / 78); BEAN's wonder
  // glide 88-106 (C1brow: close on BEAN's face, the mirror edge behind) ----
  seriously: 108, // "SERIOUSLY.": BEAN turns to the LENS, DEADPAN, ONE BROW RAISED (seriousAt.brow 102-108 up, SETTLED ON 108, held to 132)
  // glide 124-142 (C1cake: BEAN + THE BIRTHDAY CAKE on its stand on the vanity counter screen-left of him, the mirror edge) ----
  every: 143,     // "EVERY SINGLE YEAR.": THE BIRTHDAY CAKE (body: a round cream cake on a cake stand on the counter, chest height; pops in
  single: 155,    //   134-140 after the camera lands) and its CANDLES COUNT UP (candlesAt: 1 candle ON 143, then faster and faster to 16 by
  year: 164,      //   196; tiny cartoon flames, no fire hazard); each new candle: a soft "+1" tick (fx) and BEAN's ears pop UP a hair
                  //   (earScaleAt bean +0.0035 per candle, smoothed); BEAN ALARMED (eyes flicking to his ears in the mirror)
  // THE BREATH 176-226: the last candles (to 196); BEAN leans in to the mirror to inspect his ear (hookAt.lean 196-212); THE PUSH 196-216
  //   toward his ear; THE TICK WIPE 206-225 (CUT 216)
  // ---- shot 2 THE CLINIC (HARD CUT 216 under the wipe; "clinicDim" -> "clinic" 226-232; C2lamp STILL 216-252 -> glide 252-270 -> C2queue
  //      STILL 270-318 -> glide 318-336 -> C2ruler STILL 336-388) ----
  cut1: 216,
  now: 226,       // "NOW THE WEIRD PART.": the iris has opened (225) on THE CLINIC, dim + cool; the DOCTOR's flat open mitten is ON the
  the: 231,       //   switch puck (lampAt.press 218-228); ON 226 THE ROUND EXAM LAMP CLICKS ON (lampAt.on: 0.4 ON 226, overshoot 228, settled
  weird: 234,     //   232; a soft warm glow, no beam; small kick); the doctor turns to us with a curious "hmm" (docAt.hmm 234-256)
  part: 242,
  // glide 252-270 (C2queue: the doctor at THE MEASURE SPOT, THE QUEUE of round patients screen-right, THE TALLY COUNTER above) ----
  a: 268,         // "A DOCTOR MEASURED HUNDREDS OF EARS...": the doctor holds the SHORT FLAT RULER upright beside the front patient's ear
  doctor: 272,    //   (measureAt.ruler up 258-266) and MEASURES ON 272 / 282 / 293 / 304 / 314 (measureAt.tick: a little "tick" each); after
  measured: 282,  //   each of the first 4 the measured patient hops off happily and the queue SHUFFLES one spot (measureAt.shuffle); THE TALLY
  hundreds: 293,  //   (tallyAt): 001 ON 272, 002 ON 282, then it ROLLS 284-291 to "312", SETTLED from 291 (ON "hundreds" 293), held
  ears2: 307,
  // glide 318-336 (C2ruler: close on the ruler at the last patient's ear) ----
  about: 329,     // "ABOUT A FIFTH OF A MILLIMETER A YEAR.": THE LOUPE (ov_loupe: a round magnifier insert showing the ruler's tick marks
  fifth: 339,     //   zoomed, ONE tiny 0.2 mm gap highlighted between two arrow-heads; loupeAt: pops 332-338, SETTLED 338, held to 382, out
  millimeter: 350,//   382-388) + the big label "0.2 mm" / "a year" (ov_labels MM_SCR: pops 332-338, SETTLED exactly 1 from 338, held to 380,
  year2: 366,     //   out 380-386); the doctor proud + precise
  // ---- shot 3 THE PORCH (HARD CUT 388; "porchDay" -> "sunset" 398-424; C3porch STILL 388-434 -> glide 434-450 -> C3ear STILL 450-494 ->
  //      glide 494-512 -> C3meme STILL 512-729... (until THE TICK WIPE 694-713, CUT 704)) ----
  cut2: 388,
  so: 396,        // "SO BY THE TIME YOU'RE OLD...": young BEAN in the porch ROCKING CHAIR, rocking gently (rockAt), THE YEARS FLY BY
  time: 408,      //   398-424: a sky time-lapse (sunAt.porch: the SUN DISC arcs from high to low over the far hills; clouds race:
  youre: 414,     //   sunAt.clouds) and BEAN AGES INTO GRANDPA BEAN (ageAt 0 -> 1 over 398-419: the hair turns to a WHITE TUFT, ROUND GLASSES
  old: 421,       //   fade in, the tee becomes the mustard CARDIGAN, his round ears grow smoothly 1.06 -> 1.2): GRANDPA settled ON "old" 421
  // glide 434-450 (C3ear: close on grandpa's head) ----
  your3: 441,     // "YOUR EARS ARE A WHOLE CENTIMETER LONGER.": THE EAR RULER (body: a short flat ruler floating upright beside his screen-
  ears3: 447,     //   right ear at ear height, ticks only; earRulerAt: slides in 442-450) and his ears grow a little more (earScaleAt +0.06
  whole2: 460,    //   over 452-466) + "+1 cm" (ov_labels CM_SCR: pops 452-458, SETTLED exactly 1 from 458, held to 494, out 494-500);
  centimeter: 468,//   grandpa's WONDER (eyes up at the ruler)
  longer2: 481,
  // glide 494-512 (C3meme: grandpa in his rocker, the branch + the apple above-right, the sunset sky) ----
  thats: 505,     // "THAT'S WHY GRANDPA'S EARS LOOK HUGE.": THE MEME "THE GRANDPA EAR FLAP" 505-570 (flapAt; see the header): the breeze
  grandpas: 518,  //   508-566, the soft ear FLAP 512-562, THE LIFT an inch off the seat 530-552 (ON "ears" 532), the turn to the LENS 538-546
  ears4: 532,     //   and the DEADPAN 546-570 (on "huge" 544)
  huge: 544,
  gravity: 571,   // "GRAVITY IS SLOWLY STRETCHING YOU.": "GRAVITY" (ov_labels GRAVITY_SCR: a big cute label with a soft rounded DOWN ARROW
  slowly: 588,    //   under it, above grandpa's head; pops 563-569, SETTLED exactly 1 from 569, held to 626, out 626-632); grandpa glances up
  stretching: 600,//   at it (572-584) and raises both open mittens to CHEST height (580-590); THE APPLE drops from the branch (appleAt.drop
  you: 613,       //   584-598) and lands softly IN his mittens at chest height (catch 598); he turns to the LENS MOCK-BETRAYED (600-632);
                  //   his ears ease a touch bigger ON "stretching" 600-613 (earScaleAt +0.025)
  follow: 639,    // "FOLLOW for more weird body FACTS.": THE APPLE turns into the FOLLOW sign with a sparkle (634-640: followAt.sign: board
  facts: 679,     //   + pole ONE piece scaling about grandpa's RIGHT fist at CHEST height, the board above / screen-LEFT of his head:
                  //   FOLLOW_C); a proud grin + a nod (650-666); THE POOF 686-694 (a FILLED cloud hiding board AND pole together)
  loop: 694,      // THE LOOP: THE TICK WIPE 694-713 from grandpa's ear (CUT 704) -> THE BATHROOM at golden hour: young BEAN at the mirror
                  //   (C1hook STILL from 704) leans in (706-716), sees the reflection's bigger ears and STARTLES (716-724: a tiny hop,
                  //   both open mittens up at chest height) = frame 0
  end: 729,
} as const;

export type Look = "golden" | "clinicDim" | "clinic" | "porchDay" | "sunset";
export type Place = "bath" | "clinic" | "porch";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 216, look: "golden", place: "bath", light: "golden" },       // THE BATHROOM: "Your ears keep getting longer ... Every single year." + THE PUSH + THE TICK WIPE
  { id: 2, a: 216, b: 388, look: "clinicDim", place: "clinic", light: "golden" }, // THE CLINIC (HARD CUT under the wipe): "Now the weird part. A doctor measured ... a fifth of a millimeter a year."
  { id: 3, a: 388, b: 704, look: "porchDay", place: "porch", light: "golden" },   // THE PORCH (HARD CUT): "So by the time you're old ... Follow for more weird body facts." + THE MEME + THE TICK WIPE
  { id: 4, a: 704, b: 729, look: "golden", place: "bath", light: "golden" },      // THE BATHROOM (under the wipe): THE LOOP's tail = frame 0
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 216 + 704 are hidden under THE TICK WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["clinicDim", "clinic", 226, 232, "clinic"], // THE TURN: THE EXAM LAMP CLICKS ON 226 (the doctor's tap is in frame)
  ["porchDay", "sunset", 398, 424, "porch"],   // THE YEARS FLY BY: the sky time-lapse, the sun arcs down to the far hills
];
/** shots that share another shot's (frozen) sun: the shot-4 bathroom uses the hook's view (one world bearing; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 4: 1 };
export const CUTS = [216, 388, 704];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the tail (4) share the bathroom + the hook camera; THE LOOP: the shot-4 state at 729 == the shot-1 state at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
export const inBath = (id: number) => inPlace(id, "bath");
export const inClinic = (id: number) => inPlace(id, "clinic");
export const inPorch = (id: number) => inPlace(id, "porch");
/** which 3D layer Ears.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 36.45 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 40 per loop: loop-safe) + the
 *  beat index 0..39 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, SETTLED exactly 1 from f0 + inn, held, a quick shrink
 *  over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = f >= f0 + inn ? 1 : keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ---------------- BEAN's BODY CONTRACT (the channel's BEAN: ONE design, fixed lengths; the cast kit reads these) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb + cast_tn_hand: one renderer, one sleeve,
 *  one skin tone, one ink weight). GRANDPA BEAN is the same body (seated), aged. */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11;
export const ARM_Y = SHOULDER_Y + 0.01;
/** THE FINGER-LEVEL HAND kit sizes (cast_tn_hand; the placeholder + the rebuild use round MITTENS only) */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball */
export const NOSE_D = 0.085;
/** THE EARS (cast): the round C-ear's height at scale 1 (m) and its attachment height on the head (m above the head centre: the ear's
 *  scale + flap pivot); earScaleAt multiplies it uniformly */
export const EAR_H = 0.15, EAR_PIVOT_DY = -0.01;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE BATHROOM (local to BATH; shots 1 + 4). A cosy, CLOSED, generic bathroom (floor GROUND_Y, x BA_X0..BA_X1, back wall BA_BACK_Z, a front
 *  wall BA_FRONT_Z behind every camera, a flat ceiling BA_CEIL). THE VANITY along the back wall (VANITY_X0..VANITY_X1, its front edge at
 *  VANITY_Z1, top VANITY_TOP) with a round BASIN (BASIN_C, BASIN_R: a low flat round mixer puck, NO spout). THE MIRROR above it (MIRROR_C,
 *  MIRROR_W x MIRROR_H; behind the glass a shallow MIRRORED HALF-ROOM MIRROR_D deep, where cast's REFLECTION card stands at REFL_O). THE LITTLE
 *  WINDOW screen-right of the mirror (WINDOW_C, WINDOW_W x WINDOW_H, the sill top SILL_Y): a golden-hour sky + far rooftops, THE SUN DISC low
 *  in it. THE PHOTO ROW (PHOTO_C[i], PHOTO_W x PHOTO_H) on the back wall screen-left of the mirror. BEAN STANDS at BEAN_STAND (soles), his head
 *  centre BEAN_HEAD, chest line BEAN_CHEST_Y (his hands never below it), his screen-right ear BEAN_EAR. THE BIRTHDAY CAKE on its stand on the
 *  counter screen-left of him (CAKE_C = the stand's foot on the counter, CAKE_STAND_H, CAKE_R, CAKE_H; candle tips ~CAKE_TOP_Y + 0.08). */
export const BA_X0 = -2.3, BA_X1 = 2.2, BA_BACK_Z = -1.5, BA_FRONT_Z = 4.2, BA_CEIL = 2.6;
export const VANITY_X0 = -1.45, VANITY_X1 = 0.95, VANITY_Z1 = -0.98, VANITY_TOP = 0.86;
export const BASIN_C: V3 = [0.25, VANITY_TOP, -1.24], BASIN_R = 0.2;
export const MIRROR_C: V3 = [0.25, 1.62, BA_BACK_Z + 0.02], MIRROR_W = 0.85, MIRROR_H = 0.95, MIRROR_D = 0.9;
/** the REFLECTION's soles (cast's mirrored BEAN card, behind the glass inside the mirrored half-room; cheated so it reads in C1hook) */
export const REFL_O: V3 = [0.25, 0.0, BA_BACK_Z - 0.55];
export const WINDOW_C: V3 = [1.2, 1.7, BA_BACK_Z], WINDOW_W = 0.5, WINDOW_H = 0.8;
export const SILL_Y = WINDOW_C[1] - WINDOW_H / 2;
export const PHOTO_W = 0.2, PHOTO_H = 0.26, PHOTO_Y = 1.64;
export const PHOTO_C: V3[] = [-1.97, -1.71, -1.45, -1.19, -0.93].map((x) => [x, PHOTO_Y, BA_BACK_Z + 0.03] as V3);
export const BEAN_STAND: V3 = [-0.5, GROUND_Y, -0.35];
export const BEAN_HEAD: V3 = [BEAN_STAND[0], BEAN_HEAD_Y, BEAN_STAND[2]];
export const BEAN_EAR: V3 = [BEAN_STAND[0] + 0.21, BEAN_HEAD_Y + EAR_PIVOT_DY, BEAN_STAND[2]];
export const BEAN_CHEST_Y = 0.95;
export const CAKE_C: V3 = [-1.02, VANITY_TOP, -1.2], CAKE_STAND_H = 0.12, CAKE_R = 0.19, CAKE_H = 0.15;
export const CAKE_TOP_Y = VANITY_TOP + CAKE_STAND_H + CAKE_H;
/** the bathroom's key: the low golden SUN through the little window (from the back, screen-right) */
export const BA_SUN_BEARING = 295, BA_SUN_EL = 8;

/** THE CLINIC (local to CLINIC; shot 2). A cosy, CLOSED, generic doctor's room (x CL_X0..CL_X1, back wall CL_BACK_Z, front wall CL_FRONT_Z,
 *  ceiling CL_CEIL). THE CABINET (screen-left, CABINET_C floor centre, CABINET_W x CABINET_D, top CABINET_TOP = the doctor's chest) with THE
 *  ROUND EXAM LAMP on it (EXAM_LAMP_C = the dome centre, EXAM_LAMP_R; a squat WIDE drum base: no stem, no stick; the dome tilted toward the
 *  measure spot) and THE SWITCH PUCK (SWITCH_C, SWITCH_R: a flat round push button on the cabinet top). THE DOCTOR stands at DOC_O (soles; a
 *  round blob DOC_H tall, chest DOC_CHEST_Y). THE MEASURE SPOT (QUEUE[0]) + THE QUEUE (QUEUE[1..4]: a shallow diagonal screen-right, side by
 *  side, nobody behind anyone's hips; patients arrive from off-frame right and leave toward QUEUE_EXIT). The measured ear MEASURE_EAR (the
 *  front patient's screen-left ear). THE TALLY COUNTER (TALLY_C, TALLY_W x TALLY_H) on the back wall above the queue. THE EAR POSTER
 *  (EAR_POSTER_C: a cute round C-ear icon, no text). A small evening window (CL_WINDOW_C, CL_WINDOW_W x CL_WINDOW_H). */
export const CL_X0 = -2.3, CL_X1 = 2.5, CL_BACK_Z = -1.6, CL_FRONT_Z = 4.2, CL_CEIL = 2.7;
export const CABINET_C: V3 = [-1.25, GROUND_Y, -1.2], CABINET_W = 0.62, CABINET_D = 0.46, CABINET_TOP = 0.72;
export const EXAM_LAMP_C: V3 = [-1.36, CABINET_TOP + 0.34, -1.26], EXAM_LAMP_R = 0.2;
export const SWITCH_C: V3 = [-1.04, CABINET_TOP, -1.06], SWITCH_R = 0.06;
export const DOC_O: V3 = [-0.62, GROUND_Y, -0.85], DOC_H = 1.15, DOC_CHEST_Y = 0.7;
export const QUEUE: V3[] = [[0.12, GROUND_Y, -0.85], [0.58, GROUND_Y, -1.0], [1.0, GROUND_Y, -1.13], [1.4, GROUND_Y, -1.25], [3.1, GROUND_Y, -1.3]];
export const QUEUE_EXIT: V3 = [2.3, GROUND_Y, 0.4];
export const PATIENT_H = 0.95, PATIENT_EAR_Y = 0.72;
export const MEASURE_EAR: V3 = [QUEUE[0][0] - 0.36, PATIENT_EAR_Y, QUEUE[0][2] + 0.04];
export const TALLY_C: V3 = [0.82, 2.25, CL_BACK_Z + 0.03], TALLY_W = 1.5, TALLY_H = 0.73;
export const EAR_POSTER_C: V3 = [-0.45, 1.7, CL_BACK_Z + 0.02];
export const CL_WINDOW_C: V3 = [2.0, 1.55, CL_BACK_Z], CL_WINDOW_W = 0.55, CL_WINDOW_H = 0.85;
/** the clinic's key: THE EXAM LAMP (screen-left, front-ish, high) after the click; before it a cool evening fill */
export const CL_LAMP_BEARING = 200, CL_LAMP_EL = 35;

/** THE PORCH (local to PORCH; shot 3). The wooden porch of a little sky-blue house: the deck at PO_DECK_Y (x PO_X0..PO_X1, from the house
 *  wall PO_WALL_Z to the deck's open front edge PO_EDGE_Z), the house wall (with a window + a door) along z = PO_WALL_Z for x < PO_HOUSE_X1
 *  (the house corner: beyond it the open garden + far hills + THE SKY with THE SUN DISC), the eave above (PO_EAVE_Y, reaching to z
 *  PO_EAVE_Z: grandpa sits just in FRONT of it, open sky above him). THE ROCKING CHAIR (ROCKER_C, its seat SEAT_Y, HIGH arm tops CHAIR_ARM_Y =
 *  grandpa's chest-height rests). GRANDPA sits at GP_SEAT (his head GP_HEAD, chest GP_CHEST_Y; THE LIFT raises him LIFT_M). THE APPLE TREE
 *  (TREE_C its trunk foot: a chunky trunk well clear of grandpa, screen-right) with ONE leafy branch reaching over the deck edge to BRANCH_TIP
 *  above-right of his head; THE APPLE hangs at APPLE_HANG and drops to APPLE_CATCH (his cupped mittens, chest height, screen-right of his
 *  chest: never in front of his face). THE EAR RULER floats at EAR_RULER_C (EAR_RULER_W x EAR_RULER_H, upright, beside his screen-right ear).
 *  The FOLLOW board above / screen-LEFT of his head (FOLLOW_C). */
export const PO_DECK_Y = GROUND_Y, PO_X0 = -3.0, PO_X1 = 1.6, PO_WALL_Z = -1.3, PO_EDGE_Z = 0.9, PO_HOUSE_X1 = 1.0, PO_EAVE_Y = 2.55, PO_EAVE_Z = -0.25;
export const ROCKER_C: V3 = [-0.1, PO_DECK_Y, 0.2], SEAT_Y = 0.46, CHAIR_ARM_Y = 0.86;
export const GP_SEAT: V3 = [ROCKER_C[0], SEAT_Y, ROCKER_C[2]];
export const GP_HEAD: V3 = [ROCKER_C[0], 1.27, ROCKER_C[2]];
export const GP_CHEST_Y = 0.92, LIFT_M = 0.07;
export const TREE_C: V3 = [2.3, PO_DECK_Y, 0.1];
export const BRANCH_TIP: V3 = [0.2, 2.3, 0.3];
export const APPLE_HANG: V3 = [0.33, 2.18, 0.3], APPLE_CATCH: V3 = [0.12, 1.07, 0.44], APPLE_R = 0.06;
export const EAR_RULER_C: V3 = [0.28, 1.28, 0.32], EAR_RULER_W = 0.055, EAR_RULER_H = 0.32;
export const FOLLOW_C: V3 = [-0.22, 1.85, 0.3], FOLLOW_W = 0.8, FOLLOW_H = 0.3;
/** the porch's keys: the SUN beyond the house corner (screen-right, behind): high in "porchDay", low in "sunset" (the disc over the far hills) */
export const PO_SUN_BEARING = 330, PO_SUN_EL_DAY = 38, PO_SUN_EL_SET = 6;

/** THE TICK WIPE's start spots on screen (fraction of the frame: x from the left, y from the top) = where the ear projects at the wipe's start
 *  (cam pass): [0] BEAN's ear at 206 (shot 1), [1] grandpa's ear at 694 (shot 3) */
export const WIPE_SCR: [number, number][] = [[0.82, 0.46], [0.56, 0.57]];
/** THE OVERLAY LABELS (ov_labels.tsx; fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): THE LONGER
 *  TAPE (its end tab at BEAN's ear), "0.2 mm" / "a year", "+1 cm", "GRAVITY" (+ its down arrow); clear of faces, the hook band 0-75
 *  (.125-.36) and the watermark corner (cam pass) */
// THE LONGER TAPE: [tab centre x, tab centre y, cap] as frame fractions: the cream tab ON BEAN's screen-right ear lobe; the strip hangs
// down-right at TAPE_TILT deg, its top edge below the reflection's chin (never over a face, nothing across his body)
export const TAPE_SCR: [number, number, number] = [0.378, 0.524, 0.034], TAPE_TILT = 27;
export const MM_SCR: [number, number, number] = [0.55, 0.24, 0.065];
export const CM_SCR: [number, number, number] = [0.72, 0.27, 0.08];
export const GRAVITY_SCR: [number, number, number] = [0.5, 0.2, 0.07];
/** THE LOUPE (ov_loupe.tsx; centre x, y, radius as a fraction of the frame WIDTH): beside the ruler in C2ruler, never over a face */
export const LOUPE_SCR: [number, number, number] = [0.5, 0.655, 0.16];

// ---------------- anchors (world) ----------------
const Ba = (x: number, y: number, z: number): V3 => at(BATH, x, y, z);
const Cl = (x: number, y: number, z: number): V3 => at(CLINIC, x, y, z);
const Po = (x: number, y: number, z: number): V3 => at(PORCH, x, y, z);
/** BEAN's soles (world): the bathroom (he stands at the vanity, a tiny startle hop); null outside the bathroom */
export const beanStandAt = (_id: number, t: number): V3 => { const h = hookAt(t); return Ba(BEAN_STAND[0], BEAN_STAND[1] + 0.03 * h.hop, BEAN_STAND[2]); };
/** the REFLECTION's soles (world, behind the mirror glass) */
export const reflSoles = (): V3 => Ba(...REFL_O);
/** GRANDPA's seat point (world, porch; + THE LIFT) */
export const grandpaSeatAt = (_id: number, t: number): V3 => Po(GP_SEAT[0], GP_SEAT[1] + LIFT_M * flapAt(t).lift, GP_SEAT[2]);
/** BEAN's / GRANDPA's head centre at rest (world): the contract line cast follows (fx / lightfx guards; cast headAt is the drawn one) */
export const beanHeadPt = (id: number): V3 => (SHOTS[id - 1].place === "porch" ? Po(...GP_HEAD) : Ba(...BEAN_HEAD));
export const mirrorPt = (): V3 => Ba(...MIRROR_C);
export const windowPt = (): V3 => Ba(...WINDOW_C);
export const photoPt = (i: number): V3 => Ba(...PHOTO_C[i]);
export const cakePt = (): V3 => Ba(CAKE_C[0], CAKE_TOP_Y, CAKE_C[2]);
export const docSoles = (): V3 => Cl(...DOC_O);
export const examLampPt = (): V3 => Cl(...EXAM_LAMP_C);
export const switchPt = (): V3 => Cl(SWITCH_C[0], SWITCH_C[1] + 0.02, SWITCH_C[2]);
export const tallyPt = (): V3 => Cl(...TALLY_C);
export const measureEarPt = (): V3 => Cl(...MEASURE_EAR);
export const rockerPt = (): V3 => Po(...ROCKER_C);
export const earRulerPt = (): V3 => Po(...EAR_RULER_C);
export const followPt = (): V3 => Po(...FOLLOW_C);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's / GRANDPA's idle BLINKS (peak frames; never ON a key word, never in THE MEME 505-570, never near frame 0 / 729) */
export const BLINKS = [58, 96, 139, 202, 394, 438, 500, 626, 668];
/** the blob folk's blinks (the doctor + the patients; shot 2) */
export const BLOB_BLINKS = [240, 262, 300, 324, 352, 374];
const blinkOf = (L: number[], t: number) => { const f = t * FPS; let b = 0; for (const p of L) b = Math.max(b, lidEnv(f, p)); return b; };
export const blinkAt = (t: number) => { const b = blinkOf(BLINKS, t); return { l: b, r: b, any: b }; };
export const blobBlinkAt = (t: number, i = 0) => blinkOf(BLOB_BLINKS.map((p) => p + ((i * 7) % 11) - 5), t);

/** THE MIRROR HOOK (shots 1 + 4; cast): startle (0..1 BEAN's STARTLE: 1 at frame 0 (eyes wide, brows up, a small plum "o", both open palm
 *  mittens up at chest height), easing 30-46; shot 4: 0 until 716, rising 716-724, 1 at 729 == frame 0), hop (0..1 the tiny startle hop:
 *  shot 4 718-726, landed (0) at 729 / 0), glance (0..1 his eyes on his REFLECTION (screen-right, back): 1 at 0-24 + shot 4 704-729; 0 =
 *  elsewhere), check (0..1 ONE open mitten cupped beside his screen-right ear at head height 28-50), lean (0..1 leaning toward the mirror:
 *  shot 1 196-212 (inspecting his ear before the wipe); shot 4 706-716, back to frame 0's upright startle by 724). THE LOOP: hookAt(729) ==
 *  hookAt(0). */
export const hookAt = (t: number) => {
  const f = t * FPS;
  if (f >= 216 && f < 704) return { startle: 0, hop: 0, glance: 0, check: 0, lean: 0 };
  if (f < 216) {
    return { startle: 1 - k1(f, [[30, 0], [46, 1]]), hop: 0, glance: 1 - k1(f, [[22, 0], [30, 1]]) + k1(f, [[190, 0], [198, 1]]),
      check: k1(f, [[26, 0], [32, 1], [46, 1], [52, 0]]), lean: k1(f, [[196, 0], [212, 1]]) };
  }
  return { startle: k1(f, [[716, 0], [724, 1]]), hop: Math.sin(Math.PI * clamp01((f - 718) / 8)), glance: 1, check: 0, lean: k1(f, [[706, 0], [714, 1], [716, 1], [724, 0]]) };
};
/** "SERIOUSLY." (shot 1, C1brow; cast): lens (0..1 BEAN turns his eyes / head to the LENS 100-106, back 130-138), brow (0..1 ONE brow RAISED,
 *  deadpan: up 102-107, SETTLED ON 108, held to 132, down 132-138) */
export const seriousAt = (t: number) => {
  const f = t * FPS;
  if (f >= 216) return { lens: 0, brow: 0 };
  return { lens: k1(f, [[100, 0], [106, 1], [130, 1], [138, 0]]), brow: k1(f, [[102, 0], [107, 1], [132, 1], [138, 0]]) };
};
/** THE PHOTO ROW (body; shot 1, hanging on the wall from frame 0): ping (per photo 0..1: a warm glint + a tiny wiggle ON PHOTO_PINGS[i]),
 *  wiggle (rad), ears (each photo's ear scale: baby -> grandpa), ages (0 baby .. 1 grandpa: the portrait drawing). Still at 0 / 729. */
export const PHOTO_PINGS = [62, 66, 70, 74, 78];
export const PHOTO_EARS = [0.9, 1.0, 1.08, 1.16, 1.3];
export const PHOTO_AGES = [0, 0.25, 0.45, 0.7, 1];
export const photosAt = (t: number) => {
  const f = t * FPS;
  const ping = PHOTO_PINGS.map((p) => (f < 216 ? wob(f, p, 1, 6) : 0));
  return { ping, wiggle: ping.map((k, i) => 0.06 * k * Math.sin((f - PHOTO_PINGS[i]) * 0.9)), ears: PHOTO_EARS, ages: PHOTO_AGES };
};
/** THE BIRTHDAY CAKE + ITS CANDLES (body; shot 1): on (0..1 the cake on its stand pops in 134-140 after C1cake lands, gone under the wipe
 *  (216)), n (candles lit so far: 0..CANDLES.length), k (smooth candle count: each new candle rises + lights over 4 frames), pop (envelope ON
 *  the newest candle: its little light-up), plus (envelope ON the newest candle: fx's soft "+1" tick), flick (the flames' gentle flicker
 *  phase: t-based (shot 1 never shows the cake at 0)). Tiny cartoon flames, no fire hazard. */
export const CANDLES = [143, 149, 155, 159, 163, 166, 169, 172, 175, 178, 181, 184, 187, 190, 193, 196];
export const candlesAt = (t: number) => {
  const f = t * FPS;
  if (f >= 216) return { on: 0, n: 0, k: 0, pop: 0, plus: 0, flick: 0 };
  let n = 0, k = 0, last = -1;
  for (const c of CANDLES) if (f >= c) { n++; last = c; k += smooth((f - c) / 4); }
  return { on: k1(f, [[134, 0], [138, 1.08], [140, 1]]), n, k, pop: last >= 0 ? wob(f, last, 1, 4) : 0, plus: last >= 0 ? wob(f, last, 1, 7) : 0, flick: t * 9 };
};
/** THE EARS' SCALE (cast; a uniform scale of the round C-ears about their attachment, never a stretch): who "bean" (BEAN / GRANDPA BEAN:
 *  shot 1: 1.0 + the "ears" 8 boing + LONGER 26-34 (+0.03) + each candle (+0.0035, smoothed); shot 3: 1.06 + 0.14 x ageAt (1.2 at "old") +
 *  "+1 cm" 452-466 (+0.06) + "stretching" 600-613 (+0.025); shot 4 (young again) 1.0), "refl" (the REFLECTION: 1.18 + an "ears" boing 6-18
 *  (+0.08)), "patient" (1). THE LOOP: earScaleAt(729) == earScaleAt(0). */
export const earScaleAt = (t: number, who: "bean" | "refl" | "patient" = "bean") => {
  const f = t * FPS;
  if (who === "patient") return 1;
  if (who === "refl") return 1.18 + (f < 216 ? 0.08 * k1(f, [[6, 0], [10, 1], [18, 0]]) : 0);
  if (f < 216) return 1 + 0.04 * k1(f, [[6, 0], [10, 1], [16, 0]]) + 0.03 * k1(f, [[26, 0], [34, 1]]) + 0.0035 * candlesAt(t).k;
  if (f < 388 || f >= 704) return 1;
  return 1.06 + 0.14 * ageAt(t) + 0.06 * k1(f, [[452, 0], [466, 1]]) + 0.025 * k1(f, [[600, 0], [613, 1]]);
};
/** THE EXAM LAMP + ITS SWITCH PUCK (body draws the lamp + puck, lightfx the glow, cast the doctor's tapping mitten; shot 2): press (0..1 the
 *  doctor's flat open mitten DOWN on the puck at its chest height: on the puck as the iris opens 218-224, pressed 224-228, up by 232), on (0
 *  before 226; CLICKS ON 226: 0.4 on the frame, overshoot 1.15 at 228, settled 1 by 232; 1 to the cut 388), click (envelope ON 226). 0 outside
 *  shot 2. */
export const lampAt = (t: number) => {
  const f = t * FPS;
  if (f < 216 || f >= 388) return { press: 0, on: 0, click: 0 };
  return { press: k1(f, [[218, 0.4], [224, 0.7], [226, 1], [228, 1], [232, 0]]), on: f < 226 ? 0 : k1(f, [[226, 0.4], [228, 1.15], [232, 1]]), click: wob(f, 226, 1, 3) };
};
/** THE DOCTOR's beats (cast; shot 2): tap (0..1 the mitten at the switch: = lampAt.press reach 216-232), hmm (0..1 turns from the lamp to the
 *  LENS with a curious "hmm" (brows up, a little smile) 234-256), proud (0..1 proud + precise at the loupe 340-388) */
export const docAt = (t: number) => {
  const f = t * FPS;
  if (f < 216 || f >= 388) return { tap: 0, hmm: 0, proud: 0 };
  return { tap: k1(f, [[216, 1], [228, 1], [234, 0]]), hmm: k1(f, [[234, 0], [240, 1], [250, 1], [256, 0]]), proud: k1(f, [[340, 0], [346, 1]]) };
};
/** THE MEASURING (cast: the doctor's SHORT FLAT RULER + the queue; fx: the tick marks; shot 2): ruler (0..1 the doctor raises the flat ruler
 *  upright to EAR height beside the front patient's screen-left ear 258-266, held to 388), tick (envelope ON each MEASURES frame: a little
 *  "tick" + the ruler's tiny tap), i (index of the latest measure, -1 before 272), shuffle (0..1 the queue step after measure i (the first
 *  four): the measured patient hops off happily toward QUEUE_EXIT (out of frame screen-right, never near the lens) and every patient moves up one
 *  QUEUE spot, MEASURES[i] + 3 .. + 10), front (how many patients have left: the patient index now at the MEASURE spot = front (+ the running
 *  shuffle)), hold (0..1 the final close measure for the loupe 326-388: the ruler held dead still at the last patient's ear). */
export const MEASURES = [272, 282, 293, 304, 314];
export const measureAt = (t: number) => {
  const f = t * FPS;
  if (f < 216 || f >= 388) return { ruler: 0, tick: 0, i: -1, shuffle: 0, front: 0, hold: 0 };
  let i = -1, tick = 0, front = 0, shuffle = 0;
  MEASURES.forEach((m, j) => {
    if (f >= m) i = j;
    tick = Math.max(tick, wob(f, m, 1, 4));
    if (j < 4) { const s = k1(f, [[m + 3, 0], [m + 10, 1]]); if (s >= 1) front++; else if (s > 0) shuffle = s; }
  });
  return { ruler: k1(f, [[258, 0], [266, 1]]), tick, i, shuffle, front, hold: k1(f, [[326, 0], [334, 1]]) };
};
/** THE TALLY COUNTER (body; shot 2): n (the displayed integer, 3 digits "000".."312"): 0; 1 ON 272; 2 ON 282; ROLLING 284-291 to 312;
 *  SETTLED 312 from 291 (ON "hundreds" 293), held), roll (0..1 the digit wheels spinning 284-291), click (envelope ON 272 / 282 / 291) */
export const tallyAt = (t: number) => {
  const f = t * FPS;
  if (f < 216 || f >= 388) return { n: 0, roll: 0, click: 0 };
  const n = f < 272 ? 0 : f < 282 ? 1 : f < 284 ? 2 : f < 291 ? Math.round(2 + 310 * smooth((f - 284) / 7)) : 312;
  return { n, roll: f >= 284 && f < 291 ? 1 : 0, click: Math.max(wob(f, 272, 1, 4), wob(f, 282, 1, 4), wob(f, 291, 1, 5)) };
};
/** THE LOUPE (ov_loupe.tsx; shot 2): on (0..1 pops 332-338, SETTLED exactly 1 from 338 (before "fifth" 339), held to 382, out 382-388), zoom
 *  (0..1 the magnified ticks ease in 334-340), gap (0..1 the 0.2 mm gap + its two arrow-heads highlighted 338-344, held) */
export const loupeAt = (t: number) => {
  const f = t * FPS;
  return { on: popAt(f, 332, 388), zoom: k1(f, [[334, 0], [340, 1]]), gap: f < 388 ? k1(f, [[338, 0], [344, 1]]) : 0 };
};
/** THE SUN + THE TIME-LAPSE (sets paint the discs, looks / lightfx the light): bath (1: the bathroom window's low golden sun, always),
 *  porch (0..1 along the porch sun's arc: 0 = high afternoon (388-398), 1 = low over the far hills (from 424): THE YEARS FLY BY 398-424),
 *  clouds (0..1 the cloud-race speed envelope 398-424 (peak 404-418)) */
export const sunAt = (t: number) => {
  const f = t * FPS;
  return { bath: 1, porch: f < 388 || f >= 704 ? 0 : k1(f, [[398, 0], [424, 1]]), clouds: f < 388 || f >= 704 ? 0 : k1(f, [[398, 0], [404, 1], [418, 1], [426, 0]]) };
};
/** THE AGE (cast; shot 3): 0 = young BEAN .. 1 = GRANDPA BEAN (the white tuft, round glasses, the mustard cardigan, bigger ears): 0 until
 *  398, 0 -> 1 over 398-419 (SETTLED ON "old" 421), 1 after. 0 in every other shot. */
export const ageAt = (t: number) => { const f = t * FPS; return f >= 388 && f < 704 ? k1(f, [[398, 0], [419, 1]]) : 0; };
/** THE ROCKING CHAIR's gentle rock (props tilt the chair, cast tilts grandpa with it; shot 3): rad, about the rockers' contact; calm while
 *  the camera is close (C3ear) and still in the meme's deadpan + the follow */
export const rockAt = (t: number) => {
  const f = t * FPS;
  if (f < 388 || f >= 704) return 0;
  const amp = 0.05 * (1 - k1(f, [[430, 0], [446, 1]])) + 0.035 * k1(f, [[500, 0], [512, 1]]) * (1 - k1(f, [[528, 0], [536, 1]]));
  return amp * Math.sin(((f - 388) / 26) * Math.PI * 2);
};
/** THE EAR RULER (body; shot 3, C3ear): on (0..1 slides up into place beside his screen-right ear 442-450, held, out 494-500), mark (0..1
 *  the +1 cm mark lights 452-466 as the ear grows) */
export const earRulerAt = (t: number) => {
  const f = t * FPS;
  return { on: f < 388 || f >= 704 ? 0 : popAt(f, 442, 500, 8, 6), mark: k1(f, [[452, 0], [466, 1]]) * (f < 500 ? 1 : 0) };
};
/** THE GRANDPA EAR FLAP (THE MEME; cast + lightfx (the breeze motes) + sets (the leaves); shot 3): breeze (0..1 508-566), flap (0..1 the
 *  soft wing-flap amplitude 512-562), ph (rad: the flap phase, ~3 flaps a second: both ears in sync), lift (0..1 THE LIFT an inch off the seat
 *  530-552 (x LIFT_M)), turn (0..1 his head + eyes turn to the LENS 538-546, held; back to the apple branch by 584), deadpan (0..1 the
 *  DEAD-STILL deadpan 546-570: eyes level + round behind the glasses, a flat tiny mouth, NO blink) */
export const flapAt = (t: number) => {
  const f = t * FPS;
  if (f < 388 || f >= 704) return { breeze: 0, flap: 0, ph: 0, lift: 0, turn: 0, deadpan: 0 };
  return { breeze: k1(f, [[508, 0], [516, 1], [556, 1], [566, 0]]), flap: k1(f, [[512, 0], [520, 0.6], [528, 1], [548, 1], [556, 0.3], [562, 0]]),
    ph: ((f - 512) / 10) * Math.PI * 2, lift: k1(f, [[530, 0], [536, 1], [546, 1], [552, 0]]), turn: k1(f, [[538, 0], [546, 1], [572, 1], [580, 0]]),
    deadpan: k1(f, [[546, 0], [548, 1], [568, 1], [574, 0]]) };
};
/** GRAVITY (shot 3; cast + ov_labels): label (= labelsAt.gravity), look (0..1 grandpa glances UP at the label + the branch 572-584), cup (0..1
 *  both open mittens up at CHEST height, screen-right, ready to catch 580-590, holding the apple to 634), betrayed (0..1 MOCK-BETRAYED at the
 *  lens 600-632: brows knitted up in the middle, a wobbly little frown, eyes round), stretch (0..1 600-613: the ears ease a touch bigger) */
export const gravityAt = (t: number) => {
  const f = t * FPS;
  if (f < 388 || f >= 704) return { label: 0, look: 0, cup: 0, betrayed: 0, stretch: 0 };
  return { label: labelsAt(t).gravity, look: k1(f, [[572, 0], [578, 1], [592, 1], [600, 0]]), cup: k1(f, [[580, 0], [590, 1]]) * (1 - k1(f, [[632, 0], [642, 1]])),
    betrayed: k1(f, [[600, 0], [606, 1], [628, 1], [634, 0]]), stretch: k1(f, [[600, 0], [613, 1]]) };
};
/** THE APPLE (cast; shot 3): on (1 while it shows: hanging from 388, falling, held; gone as it becomes the sign 634-640), drop (0..1 the
 *  fall 584-598, accelerating (u^2): APPLE_HANG -> APPLE_CATCH), catch (envelope ON 598: a soft squash in his mittens), held (0..1 in both
 *  mittens at chest height 598-640), morph (0..1 the apple turns into the FOLLOW sign 634-640), p (its world point while hanging / falling;
 *  while held cast puts it IN the mittens) */
export const appleAt = (t: number) => {
  const f = t * FPS;
  if (f < 388 || f >= 704) return { on: 0, drop: 0, catch: 0, held: 0, morph: 0, p: Po(...APPLE_HANG) };
  const u = clamp01((f - 584) / 14), d = u * u, sway = f < 584 ? 0.01 * Math.sin(((f - 388) / 22) * Math.PI * 2) * (1 + 2 * flapAt(t).breeze) : 0;
  const p = Po(APPLE_HANG[0] + (APPLE_CATCH[0] - APPLE_HANG[0]) * d + sway, APPLE_HANG[1] + (APPLE_CATCH[1] - APPLE_HANG[1]) * d, APPLE_HANG[2] + (APPLE_CATCH[2] - APPLE_HANG[2]) * d);
  const morph = k1(f, [[632, 0], [642, 1]]);
  return { on: f < 642 ? 1 : 0, drop: f < 584 ? 0 : u, catch: wob(f, 598, 1, 4), held: f >= 598 && f < 642 ? 1 : 0, morph, p };
};
/** FOLLOW (shot 3; grandpa): sign (0..1.08 THE APPLE TURNS INTO THE FOLLOW SIGN with a sparkle 632-648 (the board + pole ONE piece scaling
 *  about his RIGHT fist at CHEST height; the board above / screen-LEFT of his head at FOLLOW_C); SETTLED 1 from 648; shrinking in the poof),
 *  sparkle (envelope ON 634), grin (0..1 a proud grin 640-690), nod (-1..1 a little nod 650-666), poof (0..1 THE POOF 686-694: a FILLED cloud
 *  hiding board AND pole together) */
export const followAt = (t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, sparkle: 0, grin: 0, nod: 0, poof: 0 };
  if (f < 388 || f >= 704) return Z;
  const poof = k1(f, [[686, 0], [694, 1]]);
  return { sign: f < 632 || f >= 694 ? 0 : k1(f, [[632, 0], [636, 0.35], [641, 0.85], [645, 1.04], [648, 1]]) * (1 - poof), sparkle: wob(f, 634, 1, 5), grin: k1(f, [[640, 0], [646, 1], [684, 1], [692, 0]]),
    nod: f > 650 && f < 666 ? Math.sin(((f - 650) / 16) * Math.PI * 2) * 0.5 : 0, poof };
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): longer (THE LONGER TAPE at BEAN's ear: pops 24-30, SETTLED exactly 1 from 30 (before
 *  "longer" 31), held to 48 (out 44-48: before the camera glides off)), mm ("0.2 mm" / "a year": pops 332-338, SETTLED from 338, out 380-386), cm ("+1 cm": pops 452-458,
 *  SETTLED from 458, out 494-500), gravity ("GRAVITY" + its soft down arrow: pops 563-569, SETTLED from 569, out 626-632) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return { longer: popAt(f, 24, 48, 6, 4), mm: popAt(f, 332, 386), cm: popAt(f, 452, 500), gravity: popAt(f, 563, 632) };
};
/** THE TICK WIPE (ov_wipe.tsx overlay, global frame; the hard cuts 216 + 704 happen under full cover): grow (0..1 a soft round RULER-YELLOW
 *  IRIS (ink tick marks all round its rim like a round tape measure, a cream glow rim, a few cream sparkles + soft round C-ear doodles inside)
 *  swells from the ear (x0, y0 = WIPE_SCR[i]) to cover the whole frame), cover (0..1: 1 over the cover span), open (0..1 the iris OPENS from
 *  the centre), spin (rad: the ticks' slow turn). Wipe 1: grow 206-212, cover 212-220 (CUT 216), open 220-225. Wipe 2: grow 694-700, cover
 *  700-708 (CUT 704), open 708-713. Never black. */
export const WIPES = [{ a: 206, c: 212, d: 220, b: 225 }, { a: 694, c: 700, d: 708, b: 713 }];
export const wipeAt = (f: number) => {
  for (let i = 0; i < WIPES.length; i++) {
    const w = WIPES[i];
    if (f >= w.a && f < w.b) {
      const grow = smooth((f - w.a) / (w.c - w.a)), open = smooth((f - w.d) / (w.b - w.d));
      return { on: true, i, grow, open: f >= w.d ? open : 0, cover: f < w.c ? grow : f < w.d ? 1 : 1 - open, spin: (f - w.a) * 0.05, x0: WIPE_SCR[i][0], y0: WIPE_SCR[i][1] };
    }
  }
  return { on: false, i: -1, grow: 0, open: 0, cover: 0, spin: 0, x0: 0.5, y0: 0.5 };
};
/** BEAN's / GRANDPA's face moods per line (cast; one feeling per line): startle (= hookAt.startle), wonder (the photos 62-100; grandpa at the
 *  ear ruler 446-494), deadpan (= seriousAt.brow: "Seriously."), alarmed (the candles 143-212: eyes flicking to his ears, a wobbly "uh-oh"),
 *  content (shot 3 rocking through the years 388-436: a calm happy smile), meme (= flapAt.deadpan), betrayed (= gravityAt.betrayed), grin (=
 *  followAt.grin) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS;
  const Z = { startle: 0, wonder: 0, deadpan: 0, alarmed: 0, content: 0, meme: 0, betrayed: 0, grin: 0 };
  if (f >= 216 && f < 388) return Z;
  if (f < 216 || f >= 704) {
    return { ...Z, startle: hookAt(t).startle, wonder: f < 216 ? k1(f, [[60, 0], [66, 1], [92, 1], [100, 0]]) : 0, deadpan: seriousAt(t).brow,
      alarmed: f < 216 ? k1(f, [[138, 0], [143, 1], [206, 1], [212, 0]]) : 0 };
  }
  return { ...Z, wonder: k1(f, [[444, 0], [450, 1], [490, 1], [498, 0]]), content: k1(f, [[388, 1], [430, 1], [440, 0]]), meme: flapAt(t).deadpan,
    betrayed: gravityAt(t).betrayed, grin: followAt(t).grin };
};

/** THE PALETTE (every module reads EA_PAL). BEAN: skin (cast_bean SKIN_B), messy brown hair, the red nose, a cosy LONG-SLEEVED STRIPED tee
 *  (tee / teeDk, stripe tee stripe, cuffs teeCuff at both wrists) + joggers (jog / jogDk) + socks (sock). GRANDPA BEAN: a WHITE TUFT (tuft /
 *  tuftDk), ROUND GLASSES (glassRim / glassLens), a mustard CARDIGAN (cardi / cardiDk, buttons cardiBtn, cuffs teeCuff). THE DOCTOR: mint
 *  blob (doc / docDk), white coat (coat / coatDk, buttons coatBtn), THE HEAD MIRROR (headMirror silver / headMirrorHi, band headBand). THE
 *  PATIENTS: patient0..7 pastels (+ patientDk shade mix). THE BATHROOM: mint + cream tiles (tile / tileDk / tileB, grout), a warm cream upper
 *  wall (baWall / baWallDk), a honey wood VANITY (vanity / vanityDk, counter top counter), the white basin (basin / basinDk), the mirror frame
 *  (mirrorFrame / mirrorFrameDk) + its glass sheen (mirrorGlass), a coral towel (towel / towelDk), the window frame (winFrame), the golden sky
 *  (goldSky / goldSkyLow) + far rooftops (roofs / roofsDk), THE PHOTO FRAMES (photoFrame / photoFrameDk, mat photoMat), THE CAKE (cake cream,
 *  cakeDk, icing frost, cakeBerry, the stand cakeStand / cakeStandDk), THE CANDLES (candleA..candleC stripes, flame / flameHi / flameGlow).
 *  THE CLINIC: soft teal walls (clWall / clWallDk), a cream floor (clFloor / clFloorDk), THE CABINET (cabinet / cabinetDk), THE EXAM LAMP
 *  (lampDome cream / lampDomeDk, lampLens, lampGlow), THE SWITCH PUCK (puck / puckLit), THE TALLY COUNTER (tally red body / tallyDk, digit
 *  windows tallyFace + tallyInk), THE RULER (ruler yellow / rulerDk, tick ink tick), the poster (poster / posterInk), the evening window
 *  (eveSky / eveSkyLow). THE PORCH: the house siding (siding sky-blue / sidingDk), the trim (trim), the deck (deck / deckDk), the eave
 *  (eave), THE ROCKING CHAIR (rocker / rockerDk, cushion rockCush), the tree (leaf / leafDk / leafLit, trunk / trunkDk), THE APPLE (apple /
 *  appleDk / appleHi, leafy stem appleLeaf), the garden (grass / grassDk), far hills (hills / hillsDusk), the day sky (daySky / daySkyLow),
 *  the sunset sky (setSky / setSkyLow / sunset). OVERLAYS: THE LONGER TAPE (tape / tapeDk / tapeInk), the label plates (labelBg / labelInk /
 *  labelAccent), THE LOUPE (loupeRim / loupeBg / loupeHandle-free), THE TICK WIPE (wipeA ruler-yellow / wipeB cream / wipeTick ink / wipeRim /
 *  wipeStar). FX: sparkles (spark), the "+1" ticks (plusBg / plusInk), startle ticks (tick), breeze motes (mote). FOLLOW: the pink pill. The
 *  glyph kit names (badge*, calendar, gauge, plate, poof, stampRed, ...) are the shared glyphs'. */
export const EA_PAL = {
  ink: "#241726", skin: "#ffdcc0", skinDk: "#e8a888", hair: "#6a3b22", nose: "#e8303a", cheek: "#ff9a9a", mouthDk: "#5a1424",
  tee: "#5aa8e8", teeDk: "#3a78b8", teeStripe: "#fff4e4", teeCuff: "#fff4e4", jog: "#4a5a8a", jogDk: "#323e66", sock: "#ffd23a",
  tuft: "#f8f6f2", tuftDk: "#d8d4dc", glassRim: "#3a2a3a", glassLens: "#e8f6ff", cardi: "#e0a83a", cardiDk: "#b07a1e", cardiBtn: "#7a4a2a",
  doc: "#8ad8b8", docDk: "#5aa888", coat: "#fbfbff", coatDk: "#d4d8e8", coatBtn: "#8a9ab8", headMirror: "#e8eef8", headMirrorHi: "#ffffff", headBand: "#3a4a6a",
  patient0: "#ffc0a0", patient1: "#c8b8f0", patient2: "#9ad0ff", patient3: "#ffe27a", patient4: "#a8e8c0", patient5: "#ff9a8a", patient6: "#fff0d8", patient7: "#b8d098",
  tile: "#bfe6dc", tileDk: "#8ec0b4", tileB: "#fff6e8", grout: "#e8f4ee", baWall: "#fff0dc", baWallDk: "#d8c0a0", baFloor: "#e8d8c0", baFloorDk: "#b8a088",
  vanity: "#d8a060", vanityDk: "#a06a30", counter: "#fff8f0", basin: "#ffffff", basinDk: "#c8d0e0", mirrorFrame: "#e0a860", mirrorFrameDk: "#a8743a", mirrorGlass: "#e8f4ff",
  towel: "#ff8a6a", towelDk: "#d85a40", winFrame: "#fff4e4", goldSky: "#ffb060", goldSkyLow: "#ffd890", roofs: "#8a5a7a", roofsDk: "#5a3a5a",
  photoFrame: "#c8844a", photoFrameDk: "#8a5228", photoMat: "#fff8ec",
  cake: "#fff0e0", cakeDk: "#e8c8a8", frost: "#ffffff", cakeBerry: "#e8303a", cakeStand: "#f4f0ff", cakeStandDk: "#c8c0e0",
  candleA: "#ff8ab0", candleB: "#7ad0ff", candleC: "#ffe27a", flame: "#ffc840", flameHi: "#fff6c8", flameGlow: "#ffd890",
  clWall: "#a8d8d0", clWallDk: "#78aaa4", clFloor: "#f0e8d8", clFloorDk: "#c8bca8", cabinet: "#fbfbff", cabinetDk: "#c8ccd8",
  lampDome: "#fff4e0", lampDomeDk: "#d8c8a8", lampLens: "#fffbe8", lampGlow: "#ffe8b0", puck: "#fff4e4", puckLit: "#ffe08a",
  tally: "#e8403a", tallyDk: "#a8202a", tallyFace: "#fff8ec", tallyInk: "#241726", ruler: "#ffd23a", rulerDk: "#d89a1a", tick: "#241726",
  poster: "#fff4dc", posterInk: "#e8a888", eveSky: "#4a5aa8", eveSkyLow: "#d890a8",
  siding: "#8ac0e8", sidingDk: "#5a8ab8", trim: "#fff8ec", deck: "#c8945a", deckDk: "#94643a", eave: "#f4ece0",
  rocker: "#d8a060", rockerDk: "#a06a30", rockCush: "#e86a5a", leaf: "#5aa84a", leafDk: "#2e7a3a", leafLit: "#b8e070", trunk: "#8a5a3a", trunkDk: "#5a3a22",
  apple: "#e8303a", appleDk: "#a8182a", appleHi: "#ff9a8a", appleLeaf: "#5aa84a", grass: "#7cc04a", grassDk: "#3e8a3a", hills: "#6a8a6a", hillsDusk: "#6a5a8a",
  daySky: "#7ab8f0", daySkyLow: "#c8e4ff", setSky: "#ff9a6a", setSkyLow: "#ffc890", sunset: "#ffb050",
  tape: "#ffd23a", tapeDk: "#d89a1a", tapeInk: "#241726", labelBg: "#fff4dc", labelInk: "#2a1c3a", labelAccent: "#ffd23a",
  loupeRim: "#3a3a4a", loupeBg: "#fff8ec", wipeA: "#ffd23a", wipeB: "#fff4c8", wipeTick: "#241726", wipeRim: "#fff8ec", wipeStar: "#ffffff",
  spark: "#fff6c8", plusBg: "#ffd23a", plusInk: "#2a1c3a", mote: "#fff0c8", follow: "#ff4a6a", followText: "#ffffff",
  // (the shared glyphs' names: glyph.ts)
  badge10: "#3aa8ff", badge30: "#ff5a6a", badgeRim: "#ffd23a", badgeText: "#ffffff", brass: "#d8a83a", calInk: "#241726", calRed: "#e8303a", calendar: "#fff8ec",
  card: "#ffffff", cloud: "#ffffff", cloudShade: "#e6e8f4", crossRed: "#e8242a", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", hazard: "#ffd23a", needle: "#241726",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a", plate: "#fff4dc", plateInk: "#4a1a3a", poof: "#ffffff", sparkGold: "#ffd23a", stampRed: "#e0242a", star: "#ffe25a",
  sweat: "#bfe8ff", tea: "#b8742a", vest: "#c8ff3a",
};
/** THE CAST KIT's own palettes (the inherited head / hand / eye kits read these exact names: cast_nb via fx_port, cast_tn_head, cast_tn_props,
 *  cast_rl_limb). Not story colours: never use them in new code. */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const BF_PAL = { wingA: "#ffb23a", wingB: "#ff6aa8", wingC: "#7ad0ff", wingD: "#b88aff", body: "#3a2a3a", chatGut: "#ffe27a", chatBrain: "#d8dce4", chatInk: "#241726" };
export const TN_PAL = {
  nose: "#e8303a", noseDk: "#a8182a", clown: "#ff2a3a", clownHi: "#ffd0d0", elastic: "#1a1424", brass: "#d8a83a", stampRed: "#e0242a",
  placard: "#fff4dc", placardInk: "#241726", sign: "#fff4dc", signInk: "#241726",
};
export const RL_PAL = { sock: "#f8f4ec", sockStripe: "#e0403a" };

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (THE PUSH 196-216 toward BEAN's ear is a travel that ends under
// THE TICK WIPE).
// Key-word frames: Your 0 EARS 8 keep 16 getting 23 LONGER 31 | (glide 44-62) your 66 WHOLE 72 LIFE 80 | (glide 88-106) SERIOUSLY 108 |
// (glide 124-142) EVERY 143 SINGLE 155 YEAR 164 [THE BREATH 176-226: THE PUSH 196-216, THE TICK WIPE 206-225, HARD CUT 216] NOW 226 (THE LAMP
// CLICK) the 231 weird 234 part 242 | (glide 252-270) A 268 DOCTOR 272 MEASURED 282 HUNDREDS 293 of 304 ears 307 | (glide 318-336) about 329
// a 336 FIFTH 339 of 346 a 349 MILLIMETER 350 a 364 YEAR 366 | (HARD CUT 388) So 396 by 401 the 405 time 408 you're 414 OLD 421 | (glide
// 434-450) your 441 ears 447 are 453 a 458 WHOLE 460 CENTIMETER 468 LONGER 481 | (glide 494-512) That's 505 why 513 GRANDPA'S 518 EARS 532
// LOOK 538 HUGE 544 [THE MEME 505-570] GRAVITY 571 is 584 slowly 588 STRETCHING 600 YOU 613 | FOLLOW 639 for 650 more 655 weird 663 body 671
// FACTS 679 [THE POOF 686-694, THE TICK WIPE 694-713, CUT 704] | THE LOOP C1hook STILL 704-729 -> frame 0.
// ---- shots 1 + 4: THE BATHROOM (the watermark corner: plain wall / ceiling; no window, no sun, no photo, no label there) ----
// C1hook (0-44, 704-729): frame 0 + THE LOOP's landing: BEAN at the vanity (face whole, screen-left), THE MIRROR with THE REFLECTION (its
// face whole) centre-right, THE LITTLE WINDOW's low SUN DISC screen-right; every face + the sun below HOOK_CLEAR_Y; THE LONGER TAPE
// (TAPE_SCR) 24-48 (gone before the glide to the photos moves the frame).
const C1hook = (f: number, d = 0) => K(f, Ba(-0.55, 1.5, 3.0 - 0.0003 * d), Ba(0.05, 1.25, -1.0), 54);
// C1photos (62-88): THE PHOTO ROW (all 5 frames whole) on the wall screen-left of the mirror, BEAN at the screen-right edge glancing at it
const C1photos = (f: number, d = 0) => K(f, Ba(0.12, 1.72, 2.2 - 0.0003 * d), Ba(-1.05, 1.38, -1.2), 42);
// C1brow (106-124): close on BEAN's face ("Seriously."), the mirror edge behind
const C1brow = (f: number, d = 0) => K(f, Ba(-0.38, 1.38, 1.05 - 0.0003 * d), Ba(-0.5, 1.3, -0.35), 44);
// C1cake (142-196): BEAN + THE BIRTHDAY CAKE on its stand (screen-left of him, candles readable) + the mirror's edge (his reflection's ears)
const C1cake = (f: number, d = 0) => K(f, Ba(-0.47, 1.4, 1.5 - 0.0003 * d), Ba(-0.53, 1.15, -0.8), 57);
// C1ear (216): THE PUSH's end (under the wipe): close on his screen-right ear
const C1ear = (f: number) => K(f, Ba(BEAN_EAR[0] + 0.12, BEAN_EAR[1] + 0.05, 0.45), Ba(BEAN_EAR[0], BEAN_EAR[1], BEAN_EAR[2]), 40);
// ---- shot 2: THE CLINIC (looking toward -z; the watermark corner = plain wall / ceiling) ----
// C2lamp (216-252): THE DOCTOR beside THE CABINET: THE EXAM LAMP + THE SWITCH PUCK + his tapping mitten in ONE frame (the click 226)
const C2lamp = (f: number, d = 0) => K(f, Cl(-1.0, 1.25, 1.9 - 0.0003 * d), Cl(-0.97, 0.88, -1.0), 53);
// C2queue (270-318): the doctor at THE MEASURE SPOT with the ruler, THE QUEUE (every patient whole), THE TALLY COUNTER above ("312" >= 6 %)
const C2queue = (f: number, d = 0) => K(f, Cl(0.15, 1.5, 4.0 - 0.0003 * d), Cl(0.27, 1.05, -1.1), 59);
// C2ruler (336-388): close on the ruler at the last patient's ear + the doctor's face; THE LOUPE (LOUPE_SCR) + "0.2 mm / a year" (MM_SCR)
const C2ruler = (f: number, d = 0) => K(f, Cl(-0.3, 1.05, 1.95 - 0.0003 * d), Cl(-0.29, 0.86, -0.85), 50);
// ---- shot 3: THE PORCH (looking toward -z at the house wall; the open garden + sky + THE SUN DISC beyond the house corner screen-right; the
//      watermark corner = the house wall / eave, never the sky with the sun) ----
// C3porch (388-434): wide: young BEAN in the rocker, the porch, the house corner, the garden + THE SKY TIME-LAPSE (the sun disc arcing down)
const C3porch = (f: number, d = 0) => K(f, Po(-0.6, 1.15, 3.4 - 0.0003 * d), Po(0.5, 1.12, -0.3), 52);
// C3ear (450-494): close on grandpa's head + THE EAR RULER ("+1 cm": CM_SCR)
const C3ear = (f: number, d = 0) => K(f, Po(-0.03, 1.36, 2.1 - 0.0003 * d), Po(-0.03, 1.27, 0.2), 48);
// C3meme (512-694): grandpa in his rocker (face big, the lift + the turn readable), the branch + THE APPLE above-right, the sunset sky + sun
// disc screen-right, "GRAVITY" (GRAVITY_SCR) above his head, then the FOLLOW board above / screen-left of his head (whole, >= 6 %)
const C3meme = (f: number, d = 0) => K(f, Po(-0.9, 1.42, 3.2 - 0.0003 * d), Po(-0.08, 1.5, 0), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(44, 44), C1photos(62), C1photos(88, 26), C1brow(106), C1brow(124, 18), C1cake(142), C1cake(196, 54), C1ear(216)],
  2: [C2lamp(216), C2lamp(252, 36), C2queue(270), C2queue(318, 48), C2ruler(336), C2ruler(388, 52)],
  3: [C3porch(388), C3porch(434, 46), C3ear(450), C3ear(494, 44), C3meme(512), C3meme(704, 192)],
  4: [C1hook(704), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1: THE PUSH toward his ear (rested
 *  start, moving end, under THE TICK WIPE). */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1cake(196, 54), C1ear(216)], rest: [true, false] }],
};
/** camera shakes: [frame, amplitude] (THE LAMP click 226, the apple catch 598). Never at the loop. */
const KICKS: [number, number][] = [[226, 0.0004], [598, 0.0003]];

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
const camPathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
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
/** the story camera at (id, f): camBase + the kicks (world.ts applies cam.rotateZ(roll); no roll is planned in this short) */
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends (728 ==
// 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [44, 0.035], [62, 0.035], [88, 0.035], [106, 0.045], [124, 0.045], [142, 0.04], [196, 0.04], [215, 0.05],
  [216, 0.035], [252, 0.035], [270, 0.03], [318, 0.03], [336, 0.045], [387, 0.045], [388, 0.03], [434, 0.03], [450, 0.045], [494, 0.045], [512, 0.04],
  [703, 0.04], [704, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
