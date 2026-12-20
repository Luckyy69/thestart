// "Tongue" (THE WORD IS RIGHT THERE: the TIP-OF-THE-TONGUE feeling. You KNOW the word, it's right there, you even know it starts with a B
// and has two syllables... and it's gone. Your face scrunches, you stare at the ceiling, nothing. THE TWIST: your brain FOUND THE MEANING, it
// just LOST THE SOUND; and the moment you give up, it pops right back (Brown & McNeill 1966, "The 'tip of the tongue' phenomenon", Journal of
// Verbal Learning and Verbal Behavior; Schwartz 2002, "Tip-of-the-Tongue States: Phenomenology, Mechanism, and Lexical Retrieval"; Burke et
// al. 1991). Ends with a direct question: "What word did you lose today? Tell me below."): Bean Stories short, timed to
// ~/tongue-short/voice/words.json (62 words, the last word "below." ends 21.99 s = frame 660; voice.wav 22.21 s; the 0.8 s pause is already in
// the voice before "Now the weird part" ("Nothing." ends 329 -> "Now" 375)).
// TOTAL 697 frames (23.233 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, the lamps click off, the sun climbs back over the
// rooftops outside the window, gold floods back in, PAL raises his quiz card again, BEAN's face scrunches up again, the "B _ _" glow starts to
// flicker over his head, the camera glides back to the hook framing = frame 0). The mix is exactly MIX_SAMPLES = 1115200 samples at 48 kHz.
//
// THE NEW FORMAT (the fourth short after "Eyetwitch", "Lemon" + "Step"; it must NOT look like the Eyetwitch cafe, the Lemon market or the Step
// hillside stairway, and NOT like "Knuckle"'s public library with reading tables): a NEW place (a cozy old BOOKSHOP READING NOOK at late
// afternoon: tall wooden shelves with chunky round-cornered books (blank spines: stripes / dots only, NO text), a rolling ladder on the far
// shelves, a big ROUND-ARCHED WINDOW in the back wall with THE LOW SUN DISC over the rooftops outside, a round rug, a squashy armchair, a round
// potted plant, warm dust motes, long soft shadows, blue shade, haze; NO hard light shafts), a PUNCHY first 3 s (motion from frame 0: the
// camera pushing in on BEAN mid-scrunch in the armchair, the "B _ _" glow bubble flickering just out of reach over his head, PAL holding up
// his round quiz card), NO FOLLOW SIGN, a COMMENT-BUBBLE ending ("WHAT WORD / DID YOU LOSE?" + a DRAWN round speech-dots icon, "TELL ME" + a
// bouncing round chevron). Maximum relatability: everyone has had this.
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Tongue.tsx): "THE WORD IS / RIGHT / THERE" ("THERE" yellow). FULLY VISIBLE ON
//   FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; THERE punches
//   ON "there" 56 (HOOK_PULSE, pulseBounce). In C1hook every face, the "B _ _" glow bubble + THE SUN DISC sit BELOW HOOK_CLEAR_Y. Captions OFF
//   0-60 (CAP_OFF).
// 2 SHORT: 23.2 s, 4 shots, 3 HARD cuts (220 "Your face" (THE SCRUNCH + THE CEILING), 340 (in THE BREATH: THE TURN + THE PEAK: THE LOST SOUND),
//   586 (in the pause before "What": THE QUESTION)), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You know the word. It's right there."), the feeling ("It starts with a B... it has two syllables... and
//   it's gone. Your face scrunches up. You stare at the ceiling. Nothing."), ONE twist ("Now the weird part. Your brain found the meaning. It
//   just lost the sound. And the moment you give up... it pops right back."), the question ("What word did you lose today? Tell me below.").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("right there" 50-56, "starts with a B" 94-109, "two syllables"
//   142-148, "gone" 186, "face scrunches up" 226-246, "stare at the ceiling" 268-281, "Nothing" 316, "found the meaning" 425-435, "lost the
//   sound" 469-481, "give up" 532-538, "pops right back" 558-571, "What word did you lose" 591-618, "Tell me below" 638-649). Glides >= 16
//   frames, eased, never a whip, never through a prop / character. THE LOOP: 697 flows into 0 (the camera glides back to C1hookTop, no cut).
// 3 LIGHT late afternoon in THE BOOKSHOP: "golden" (the LOW warm SUN DISC hanging just above the ROOFTOPS seen through the round-arched window
//   behind BEAN + PAL, warm gold light falling in through it onto the rug + the armchair, long SOFT shadows toward the lens, cool BLUE shade in
//   the shelf corners, haze, drifting dust motes; never a hard light shaft) -> "Now the weird part" 375 (C3room STILL, THE CAUSE IN FRAME):
//   THE SUN SLIDES DOWN BEHIND THE ROOFTOPS outside the window (sunDipAt 375-392: we SEE it go), PAL clicks ON the round GREEN-SHADED READING
//   LAMP (lampOn 0: the tap ON 379) and the two round globe PENDANT LAMPS glow on (383 / 387) while the room turns a bright cozy DUSK (look
//   "golden" -> "dusk" 377-397: a blue window, warm lamp pools; never dark) -> dusk through THE PEAK + the question -> THE LOOP: the lamps
//   click off (660-670), the sun climbs back over the rooftops (662-680), gold floods back ("dusk" -> "golden" 662-684) = frame 0.
// 4 FACES one feeling per line (frame 0 + the hook: the STRAIN: eyes scrunched half shut, cheeks puffed, a wobbly closed mouth, head tilted, a
//   sweat drop, round strain puffs over his head; NO hand near the face // "starts with a B": eager, leaning toward the glowing letters //
//   "two syllables": leaning further, eyes wide + hopeful // "gone": DEFLATED (squash into the armchair, droopy eyes) // "face scrunches up":
//   the BIG scrunch (eyes squeezed to tight arcs, cheeks puffed, trembling) // "stare at the ceiling": head tilted up, eyes rolled up // "Nothing":
//   a BLANK flat stare, one slow blink // "Now": blinks at the lamps // THE PEAK: curious up at the thought bubble, hopeful at the card, worried
//   as the sound floats away, frantic during the search, SLUMPED + relaxed when he gives up (gazing out of the window), then the JOLT upright,
//   DELIGHTED (huge closed grin, wide happy eyes) // the sheepish grin into the lens).
//   THE MEME ONLY at the peak (411-571): "THE LOST SOUND" (thoughtAt / brainAt / cardAt / soundBalloonAt / searchAt / giveUpAt / popAt): a
//   round THOUGHT BUBBLE over BEAN's head shows THE BRAIN as a LIBRARIAN (a round cute pink-orange brain blob with folds, tiny round READING
//   GLASSES, short round arms with four-lobe palms) at a ROUND-TOPPED CARD DRAWER: it proudly PULLS the right card ("MEANING" ON 435: the card
//   shows a simple drawn ROUND BUTTON icon, no text) but the SOUND SLOT beside it is EMPTY: a little round speech bubble with only three dots,
//   which FLOATS AWAY like a balloon ("NO SOUND" ON 481) up out of the bubble and off toward the window; the librarian searches frantically
//   (cards flying as round-cornered rectangles, round dust puffs). BEAN SLUMPS in the armchair and GIVES UP ("GIVE UP" ON 532), the thought
//   bubble deflates away, he gazes out of the window... and the sound balloon floats BACK in from the window and POPS ON "pops" 558 into a big
//   bouncy word bubble "BUTTON!" ("POP!" ON 558); BEAN jolts upright, DELIGHTED; PAL, deadpan, slowly LOWERS the quiz card. NEW vs every
//   earlier short (checked src/videos/*: brains with hard hats (step, bones, glow, babymem, stomach, rumble, ghost), "lemon"'s hologram
//   projector, "name"'s next-in-line queue; no card-drawer librarian, no floating sound balloon; "knuckle" has a HUMAN librarian (a
//   different gag)).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES; a cozy look: a teal long-sleeved cardigan-knit
// with cream cuffs + a mustard collar, rust-brown corduroy trousers, round tan shoes: never bare long arm curves, never long thin leg tubes)
// SITTING in the squashy ARMCHAIR (screen-left, front); PAL (curly black hair, a lilac long-sleeved shirt, olive trousers, round shoes)
// STANDING by the window (screen-right, deeper in the room) like a quizmaster, holding up a ROUND-CORNERED QUIZ CARD (blank shapes only: a
// circle, a triangle, a square: NO text) in ONE mitten at shoulder height; THE BRAIN (round, pink-orange, tiny round reading glasses). Never
// tall capsules. No FOLLOW sign in this short.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps or thumb nubs on fists, no raised lone mitten, no claws; blends included; every arm turn through
// edge-on uses safeTurn / shortest-path blends). OPEN four-lobe palms (the bump-free mitten of lemon's cast) / smooth fists / MITTENS only.
// Arms SHORT, BENT, SLEEVED (no long upright arm tubes); arms never cross faces. BEAN's REST = seated: both forearms resting ON the armchair's
// fat round arms, a smooth fist each at the armrest front, OUT at his sides (never in the lap, never two round fists side by side at the
// chest). Hands NEVER in front of the lower belly, hips or crotch (anyone). HANDS NEVER NEAR THE FACE: no hand at the chin, mouth, nose or
// temple for "thinking" (the strain is shown by the FACE, the head tilt and round strain puffs over the head). No finger snaps, no pointing.
// NOTHING stick-, knob- or tube-shaped at belly / hip height (the reading lamp sits on a chest-high bookcase top with a FAT ROUND base, no
// stem at belly height; the pendant lamps hang on SHORT fat round stems from the ceiling: no cords, no chains; the ladder is far back on the
// shelves, chunky + rounded). LEGS: short, chunky trouser legs with ROUND shoes. Held items at chest height or above only (PAL's quiz card).
// No character directly behind another's hips (PAL stands well clear of BEAN + the armchair, a clear gap). No tube / worm fx; no bar / line
// ticks (round puffs + arcs only); no hoses, pipes, straws, ropes or cables. NO TONGUE (despite the title). NO OPEN MOUTH showing its inside.
// No tall pink capsule silhouettes. No smoking, no alcohol. No brands, no logos, NO READABLE TEXT ON BOOKS (spines blank or simple stripes /
// dots), no text in the world. Eyes are always cute cartoon eyes. Faces are never cropped (whole head in close-ups; PAL fully in or fully out
// of frame during glides); labels never over a face or a mouth; max label width ~0.86 of the frame (stack lines). Labels >= 6 % of the frame
// height and READABLE ON their key word ("2 SYLLABLES" 148, "GONE!" 186, "SCRUNCH" 233, "NOTHING" 316, "MEANING" 435, "NO SOUND" 481, "GIVE
// UP" 532, "POP!" 558, "WHAT WORD / DID YOU LOSE?" 598, "TELL ME" 638): SETTLED (no scaling, no motion blur) on the key-word frame. Slates /
// labels appear only after the camera LANDS. Watermark + captions + hook text on (Tongue.tsx). The watermark corner (top-left) stays clear on
// every frame. No hard light-shaft lines (soft feathered pools only), a VISIBLE light source: THE SUN DISC through the window (0-392, 662-697)
// + THE LAMPS after 379. No signs on poles. No full-black frames. Overlays exit with a swell + fade (exitK / ovOp: never a lingering speck);
// overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   SHOP (0,0,0)  THE BOOKSHOP READING NOOK (every shot): the lens looks toward -z (toward the back wall + the window). Floor y 0 (warm worn
//                 wooden boards + the ROUND RUG), THE BACK WALL at BACK_Z with THE ROUND-ARCHED WINDOW (WIN_*) in its middle and TALL SHELVES
//                 either side, THE LEFT WALL (LEFT_X) all tall shelves (the ROLLING LADDER at the far end; THE SLEEPY CAT on the top of the
//                 left shelves at CAT_PT), the right side a LOW chest-high BOOKCASE (LOWCASE_*) with THE READING LAMP on its top, the ceiling
//                 (CEIL_Y: beams, a ROUND CEILING ROSE, the two round globe PENDANTS). Outside the window: the ROOFTOPS of the old town (a
//                 painted layered roofline with fat round chimney pots) + THE LOW SUN DISC (sunDiscPt(t)) + the sky.
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 697;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1115200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const SHOP: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Tongue.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. Every face, the "B _ _" glow bubble + the sun disc
 *  sit below HOOK_CLEAR_Y while it shows (C1hook). THERE punches on "there" 56 (HOOK_PULSE, the bounce peaks ON 56). */
export const HOOK_LINES = ["THE WORD IS", "RIGHT", "*THERE*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.there - 2];
/** the pauses (frames, [a, b)): THE BREATH "Nothing." -> "Now" (329-375: the blank stare holds; THE CUT 340; the sun dips ON 375); PAUSE1
 *  "word." -> "It's" (the push-in settles), PAUSE2 "there." -> "It" (the glide out to C1duel), PAUSE3 "B..." -> "it" (BEAN leans in), PAUSE4
 *  "syllables..." -> "and" (the lean peaks: the bubble hangs just out of reach), PAUSE5 "gone." -> "Your" (the deflate; THE CUT 220), PAUSE6
 *  "up." -> "You" (the tilt up), PAUSE7 "ceiling." -> "Nothing." (the tilt back down to the blank face), PAUSE8 "part." -> "Your" (the push-in
 *  to C3meme), PAUSE9 "meaning." -> "It" (the librarian PROUD), PAUSE10 "sound." -> "And" (THE FRANTIC SEARCH), PAUSE11 "up..." -> "it" (the
 *  balloon drifts back in through the window), PAUSE12 "back." -> "What" (BUTTON! + PAL lowers the card; THE CUT 586), PAUSE13 "today?" ->
 *  "Tell". CAP_OFF = captions hidden 0-60 (the hook text says it). */
export const PAUSE: [number, number] = [WEF.nothing, WF.now];
export const PAUSE1: [number, number] = [WEF.word, WF.its];
export const PAUSE2: [number, number] = [WEF.there, WF.it];
export const PAUSE3: [number, number] = [WEF.b, WF.it2];
export const PAUSE4: [number, number] = [WEF.syllables, WF.and];
export const PAUSE5: [number, number] = [WEF.gone, WF.your];
export const PAUSE6: [number, number] = [WEF.up, WF.you2];
export const PAUSE7: [number, number] = [WEF.ceiling, WF.nothing];
export const PAUSE8: [number, number] = [WEF.part, WF.your2];
export const PAUSE9: [number, number] = [WEF.meaning, WF.it3];
export const PAUSE10: [number, number] = [WEF.sound, WF.and2];
export const PAUSE11: [number, number] = [WEF.up2, WF.it4];
export const PAUSE12: [number, number] = [WEF.back, WF.what];
export const PAUSE13: [number, number] = [WEF.today, WF.tell];
export const CAP_OFF: [number, number] = [0, 60];
/** THE LOOP grid: 697 frames = 1115200 samples = 34 beats x 32800 samples EXACTLY (697 = 17 x 41). LOOP_N = 17 whole idle cycles per loop
 *  (CYC_P = 41 frames: breathing, the strain tremble, the lamps' flicker, the motes, bobs); BEAT_P = CYC_P / 2 = 20.5 frames = 87.80 BPM (the
 *  cozy "thinking" groove), 34 beats per loop (frame 0 = a downbeat; beat b at sample b x 32800). Every periodic idle in a looping shot (1, 4)
 *  is cyc(f, k) (k whole, or a whole fraction of LOOP_N: 1/17) or is still at 0 and 697. Never use f % CYC_P. THE TREMBLE = cycSin(f,
 *  SHIVER_MULT). */
export const LOOP_N = 17;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);
export const SHIVER_MULT = 6;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE LETTERS + GONE (C1hookTop -> C1hook push-in 0-40 -> STILL 40-62 -> glide 62-86 -> C1duel STILL 86-220; "golden";
  //      HARD CUT 220) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: tight on BEAN in the armchair MID-SCRUNCH (strainAt: eyes squeezed half
  know: 7,        //   shut, cheeks puffed, a wobbly closed mouth, head tilted, trembling, round strain puffs over his head), the "B _ _" GLOW
  word: 16,       //   BUBBLE (letterBubbleAt: a word-shaped glowing pill, its letters a blurry shimmer) FLICKERING just out of reach above his
  its: 44,        //   head; PAL (screen-right, deeper, by the window) holding up his round quiz card (palCardAt.up 1); THE SUN DISC over the
  right: 50,      //   rooftops in the window; the camera PUSHING IN 0-40 (motion from frame 0); THERE punches 56 (HOOK_PULSE); "right there"
  there: 56,      //   50-56 on the landed camera (still 40-62): the bubble swells bright for a beat, still blurry
  // the glide 62-86 out to C1duel: BEAN in the armchair + PAL with the card + the window + room above BEAN's head for the bubble
  it: 90,         // "IT STARTS WITH A B...": the bubble firms up (letterBubbleAt.sharp 94-108) and the "B" POPS IN crisp ON "B" 109 (letterBubbleAt.b:
  starts: 94,     //   a bounce; the two blanks "_ _" stay blurry); BEAN eager, leaning toward it (strainAt.lean); the bubble drifts up a touch
  b: 109,         //   (just out of reach: letterBubbleAt.reach)
  it2: 134,       // "IT HAS TWO SYLLABLES...": two round SYLLABLE DOTS pop under the letters (syllablesAt: dot 1 ON "two" 142, dot 2 ON
  two: 142,       //   "syllables" 148); "2 SYLLABLES" label (SYLL_SCR: SETTLED ON 148, held to 172, out 172-177); BEAN leans FURTHER (the lean
  syllables: 148, //   peaks 148-176), hopeful; the bubble hangs just out of reach
  and: 176,       // "AND IT'S GONE.": the bubble POPS into round puffs (goneAt: 184-200, ON "gone" 186) + "GONE!" label (GONE_SCR: SETTLED ON 186,
  gone: 186,      //   held to 210, out 210-215) + a soft cool EDGE VIGNETTE flash (flashAt.gone 186-202); BEAN DEFLATES (goneAt.deflate: a squash
                  //   into the armchair 186-200, droopy eyes, held to the cut); PAL blinks, card still up
  // ---- shot 2 THE SCRUNCH + THE CEILING + NOTHING (HARD CUT 220; C2face STILL 220-248 -> tilt up 248-266 -> C2ceil STILL 266-294 -> tilt
  //      down 294-310 -> C2blank STILL 310-340; "golden"; HARD CUT 340 (in THE BREATH)) ----
  cut1: 220,
  your: 220,      // "YOUR FACE SCRUNCHES UP.": a close-up on BEAN's face: THE BIG SCRUNCH (scrunchAt 224-256: eyes squeezed to tight arcs, cheeks
  face: 226,      //   PUFFED, a wobbly closed mouth, trembling, a sweat drop, round strain puffs popping over his head; peak ON "scrunches" 233);
  scrunches: 233, //   "SCRUNCH" label (SCRUNCH_SCR: from 222, SETTLED ON 233, held to 252, out 252-257)
  up: 246,
  you2: 263,      // "YOU STARE AT THE CEILING.": the camera tilts UP (248-266) with his gaze to THE CEILING (the round ceiling rose, a beam, the top
  stare: 268,     //   of the left shelves with THE SLEEPY CAT curled up on it); ceilingAt 262-300 (BEAN's head tilted up, eyes rolled up: we see
  ceiling: 281,   //   what he sees); the cat opens ONE eye ON "ceiling" 281 (ceilingAt.cat), closes it again by 294
  nothing: 316,   // "NOTHING.": the camera tilts back DOWN (294-310) to BEAN's BLANK face (beanMoodAt.blank: a flat stare, one slow blink 322) as a
                  //   single round DUST MOTE drifts down through the frame (ceilingAt.mote 300-340, centre ON 316: the only thing that moves);
                  //   "NOTHING" label (NOTHING_SCR: from 312, SETTLED ON 316, held to 334, out 334-339); THE BREATH 329-375 begins
  // ---- shot 3 THE TURN + THE PEAK: THE LOST SOUND (HARD CUT 340; C3room STILL 340-399 -> push-in 399-411 -> C3meme STILL 411-586; "golden"
  //      -> "dusk" 377-397) ----
  cut2: 340,
  now: 375,       // "NOW THE WEIRD PART.": THE SUN SLIDES DOWN BEHIND THE ROOFTOPS outside the window (sunDipAt 375-392) + PAL turns + taps the
  weird: 384,     //   round button of the GREEN READING LAMP (palTurnAt.lamp 369-388, the tap ON 379 = lampOn 0) + the two round PENDANTS glow on
  part: 391,      //   (lampOn 1 / 2: 383 / 387) while the room turns a bright cozy dusk (377-397); BEAN blinks at the lamps
  your2: 411,     // "YOUR BRAIN FOUND THE MEANING.": THE THOUGHT BUBBLE pops over BEAN's head (thoughtAt.k 409-415, SETTLED ON "brain" 417) with
  brain: 417,     //   THE BRAIN LIBRARIAN inside (brainAt: round pink-orange, tiny round reading glasses) at its round-topped CARD DRAWER: the
  found: 425,     //   drawer slides open (cardAt.drawer 419-426), it riffles + proudly PULLS the right CARD (cardAt.k 425-433: the card shows a
  meaning: 435,   //   drawn ROUND BUTTON icon) SETTLED + held up ON "meaning" 435 + "MEANING" label (MEANING_SCR: ON 435, held to 456, out
                  //   456-461); BEAN curious + hopeful up at the bubble; PAL glances up at it too
  it3: 459,       // "IT JUST LOST THE SOUND.": the SOUND SLOT beside the card holds only a little round SPEECH BUBBLE WITH THREE DOTS (no sound:
  just: 464,      //   soundBalloonAt.slot 440-469); ON "lost" 469 it lifts off and FLOATS AWAY like a balloon (soundBalloonAt.away 469-487: up out
  lost: 469,      //   of the thought bubble, drifting off toward the window, gone by 487); "NO SOUND" label (NOSOUND_SCR: ON "sound" 481, held to
  sound: 481,     //   500, out 500-505); the librarian's eyes go WIDE (brainAt.worry); BEAN worried
                  //   THE FRANTIC SEARCH (searchAt 485-528): the librarian rummages the drawer, cards FLYING out as round-cornered rectangles,
                  //   round dust puffs; BEAN frantic (sweat, a trembling strain)
  and2: 511,      // "AND THE MOMENT YOU GIVE UP...": BEAN SLUMPS in the armchair (giveUpAt.k 524-536, peak ON "give" 532: a big relaxed sigh-squash,
  moment: 520,    //   arms flopped on the armrests) + "GIVE UP" label (GIVEUP_SCR: ON "give" 532, held to 550, out 550-555); the thought bubble
  give: 532,      //   deflates away (thoughtAt out 534-544, the librarian slumps with him); BEAN turns his head to gaze out of the WINDOW
  up2: 538,       //   (giveUpAt.look 538-554)
  it4: 553,       // "IT POPS RIGHT BACK.": the sound balloon floats BACK in from the window (soundBalloonAt.back 541-557) to just over BEAN's head
  pops: 558,      //   and POPS ON "pops" 558 (popAt.k) into a big bouncy WORD BUBBLE "BUTTON!" (popAt.word: springy pop 558-563, held to 584) +
  right2: 566,    //   "POP!" label (POP_SCR: ON 558, held to 578, out 578-583) + a warm EDGE glow flash (flashAt.pop 558-572); BEAN JOLTS UPRIGHT
  back: 571,      //   (popAt.jolt 558-566), DELIGHTED; PAL deadpan (palTurnAt.deadpan 560-586), slowly LOWERS the quiz card (palCardAt.up 562-584)
  // ---- shot 4 THE QUESTION + THE LOOP (HARD CUT 586; C4ask STILL 586-664 -> THE LOOP glide 664-688 -> C1hookTop STILL 688-697; "dusk" ->
  //      "golden" 662-684) ----
  cut3: 586,
  what: 591,      // "WHAT WORD DID YOU LOSE TODAY?": BEAN turns to the LENS (lookCamAt 586-596), a SHEEPISH GRIN; THE COMMENT BUBBLE (BUBBLE_SCR,
  word2: 598,     //   bubbleAt: pops in 590-597, SETTLED ON "word" 598, held to 656, out 656-661): "WHAT WORD / DID YOU LOSE?" (stacked) + a DRAWN
  lose: 612,      //   round SPEECH-DOTS icon (never an emoji font)
  today: 618,
  tell: 638,      // "TELL ME BELOW.": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 638 (from 632), bouncing DOWN from 640,
  me: 645,        //   held to 656, out 656-661)
  below: 649,
  loop: 660,      // THE LOOP: the lamps click OFF 660-670 (far pendant first), the sun climbs back over the rooftops 662-680, gold floods back
                  //   ("dusk" -> "golden" 662-684); PAL raises his quiz card again (palCardAt.up 664-686); BEAN's face scrunches up again
                  //   (strainAt from 676) and the "B _ _" glow starts to flicker over his head again (letterBubbleAt from 682); the camera
                  //   glides 664-688 back to C1hookTop = frame 0
  end: 697,
} as const;

export type Look = "golden" | "dusk";
export type Place = "shop";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 220, look: "golden", place: "shop", light: "golden" },   // THE HOOK + "B _ _" (109) + 2 SYLLABLES (148) + GONE! (186)
  { id: 2, a: 220, b: 340, look: "golden", place: "shop", light: "golden" }, // SCRUNCH (233) + THE CEILING (281) + NOTHING (316)
  { id: 3, a: 340, b: 586, look: "golden", place: "shop", light: "golden" }, // THE TURN (375: dusk 377-397) + THE LOST SOUND: MEANING, NO SOUND, GIVE UP, POP! BUTTON!
  { id: 4, a: 586, b: 697, look: "dusk", place: "shop", light: "golden" },   // WHAT WORD DID YOU LOSE? + TELL ME + THE LOOP (golden 662-684)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "dusk", 377, 397, "shop"],    // "Now the weird part": the sun slides behind the rooftops + the lamps click on -> bright cozy dusk
  ["dusk", "golden", 662, 684, "shop"],    // THE LOOP: the lamps off, the sun back over the rooftops, warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1 };
export const CUTS = [220, 340, 586];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Tongue.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** a damped impact envelope: a at frame f0, decaying with `decay` frames; 0 before it */
export const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** a damped SPRING (boing): 0 before f0, then overshoots + settles to 1 (k = the bounce frequency per frame, d = the decay in frames) */
export const spring = (f: number, f0: number, k = 0.55, d = 5) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0) / d) * Math.cos((f - f0) * k));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop frame mapped to (-TOTAL/2, TOTAL/2]: frames near the END of the loop read as small NEGATIVE frames (THE LOOP's run-up into frame 0) */
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 32.4 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 40 per loop: loop-safe) + the
 *  beat index 0..39 */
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
/** a label SLAM-IN that is SETTLED before its key word (no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96 at
 *  f0 - 5, a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7) */
export const slamIn = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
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
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY), STANDING on the floor (y = the floor under his feet; BEAN sits in the armchair in this short: the seated kit). ONE ARM DESIGN
 *  everywhere (the mitten arms of lemon's cast: one sleeve, one skin tone, one ink weight). Legs: SHORT CHUNKY trouser legs (hip HIP_Y ->
 *  ankle ANKLE_Y) with ROUND shoes (FOOT_M long): never thin tubes. */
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

// ---------------- contract points (local to SHOP) ----------------
export const GROUND_Y = 0;
/** THE BOOKSHOP READING NOOK (local to SHOP; every shot). The lens looks toward -z (the back wall + THE WINDOW). Floor y = GROUND_Y (warm worn
 *  wooden boards) from the back wall BACK_Z to FRONT_Z (behind every camera); THE BACK WALL (plaster, z = BACK_Z, from LEFT_X to RIGHT_X, up
 *  to CEIL_Y) with THE ROUND-ARCHED WINDOW in its middle: centre x WIN_X, WIN_W wide, its sill at WIN_SILL, straight jambs up to WIN_SPRING,
 *  then a semicircular arch to WIN_TOP (= WIN_SPRING + WIN_W / 2); chunky cream frame + a few round-topped glazing bars (fat, rounded; no thin
 *  hard lines), a deep sill. TALL SHELVES (SHELF_D deep, up to SHELF_H) fill the back wall either side of the window (x LEFT_X..WIN_X - WIN_W /
 *  2 - 0.25 and WIN_X + WIN_W / 2 + 0.25..LOWCASE_X0) and the whole LEFT WALL (x = LEFT_X, z BACK_Z..FRONT_Z - 2); THE ROLLING LADDER (chunky,
 *  round rails + round rungs, its top hooked on a fat round rail at the shelf top) leans on the back-left shelves at LADDER_X (far from
 *  every character: no rail near anyone's hips). THE LOW BOOKCASE (screen-right, chest-high: LOWCASE_X0..LOWCASE_X1, LOWCASE_Z0..BACK_Z,
 *  top at LOWCASE_H) carries THE READING LAMP (props). THE CEILING (CEIL_Y): two warm wooden beams, a ROUND plaster CEILING ROSE at ROSE_PT,
 *  THE PENDANTS hang from it (props). THE SLEEPY CAT (props) curls on the top of the left shelves at CAT_PT. OUTSIDE THE WINDOW: the ROOFTOPS of
 *  the old town (layered painted rooflines on planes ROOF_Z .. ROOF_Z - 30, their crest ROOF_EL deg above the horizontal as seen from SUN_EYE;
 *  fat round chimney pots, a round dome or two, windows that light warm at dusk) + the sky + THE SUN DISC (sunDiscPt(t)) just over the crest,
 *  SLIDING DOWN BEHIND IT at 375-392 (sunDipAt) and climbing back 662-680. */
export const BACK_Z = -2.6, FRONT_Z = 7.0, LEFT_X = -2.3, RIGHT_X = 2.6, CEIL_Y = 3.3;
export const WIN_X = 0.05, WIN_W = 1.5, WIN_SILL = 0.9, WIN_SPRING = 2.0, WIN_TOP = WIN_SPRING + WIN_W / 2;
export const SHELF_D = 0.4, SHELF_H = 2.5, LADDER_X = -1.55;
export const LOWCASE_X0 = 1.0, LOWCASE_X1 = 2.0, LOWCASE_Z0 = -2.05, LOWCASE_H = 1.05;
export const ROSE_PT: V3 = [0.35, CEIL_Y, -1.0];   // (cam pass) moved right + deeper: the watermark corner stays plain ceiling
export const ROOF_Z = -30, ROOF_EL = 1.8, SKY_Z = -80;
/** the reference eye THE SUN DISC is placed for (the C3room / C1 camera region: the disc reads through the window from there) */
export const SUN_EYE: V3 = [0.1, 1.4, 4.6];
/** THE SUN (WORLD bearings, deg; 270 = from -z = through the window, behind BEAN + PAL): the golden key (low + warm through the window, long
 *  soft shadows toward the lens), SUN_DIP = how far (deg) THE SUN DISC sinks at the turn (from TG_SUN_EL to fully behind the roof crest) +
 *  THE DUSK key (the warm lamps: the green reading lamp screen-right + the pendants; a cool blue window fill) */
export const TG_SUN_BEARING = 271, TG_SUN_EL = 5.5, SUN_DIP = 6.5;
export const TG_DUSK_BEARING = 330, TG_DUSK_EL = 35;
/** THE LAMPS (local; the pop-on order): 0 = THE GREEN READING LAMP's shade centre (a round green glass shade on a FAT ROUND brass base, on the
 *  low bookcase top: PAL taps its round button LAMP_BTN ON 379), 1 + 2 = the round globe PENDANTS (warm glass globes on SHORT fat round stems
 *  from the ceiling: no cords, no chains) */
export const LAMPS: V3[] = [
  [1.25, LOWCASE_H + 0.37, -2.3],
  [-0.5, CEIL_Y - 0.38, -1.85],   // (cam pass) deeper: below + right of the watermark corner in every framing
  [0.95, CEIL_Y - 0.38, -1.1],
];
export const LAMP_N = LAMPS.length, LAMP_R = 0.14;
export const LAMP_BTN: V3 = [1.12, LOWCASE_H + 0.06, -2.12];
/** THE ROUND RUG (centre + radius), THE ARMCHAIR (its floor centre; a squashy sage-green velvet armchair facing the lens: seat top SEAT_H, fat
 *  round arms ARM_H high ARM_DX either side of its centre, a tall round-topped back behind BEAN up to CHAIR_BACK_H), THE PLANT (a round potted
 *  plant: a fat round pot + round leaf balls) */
export const RUG_C: V3 = [0.05, GROUND_Y, 0.2], RUG_R = 1.35;
export const CHAIR_C: V3 = [-0.35, GROUND_Y, 0.55], SEAT_H = 0.46, ARM_H = 0.66, ARM_DX = 0.42, CHAIR_BACK_H = 1.05;
export const PLANT_C: V3 = [-1.55, GROUND_Y, 0.95];
/** THE SLEEPY CAT (props: a round ginger loaf-cat curled on the top of the left shelves: round ears, a round tail curled round it; one eye
 *  opens ON "ceiling" 281) */
export const CAT_PT: V3 = [-1.3, SHELF_H, BACK_Z + 0.25];   // (QA B4) on the BACK shelves' top: in the C2ceil frame (props shows it only while the lens is up: 256-302)
/** the characters' spots (local): BEAN's SEAT point (his hip line on the armchair seat; his card plane z), PAL's BASE (the floor point between
 *  his feet: standing by the window, screen-right, deeper in the room, a clear gap from BEAN + the chair) */
export const BEAN_SEAT: V3 = [CHAIR_C[0], SEAT_H, CHAIR_C[2] + 0.12];
export const PAL_STAND: V3 = [0.62, GROUND_Y, -1.6];
/** a seated character's head centre above its seat point (the seated kit); a standing one's head above its base */
export const SIT_HEAD_DY = 0.85, STAND_HEAD_DY = BEAN_HEAD_Y;
/** PAL's QUIZ CARD (cast draws it in his RIGHT (screen-left) mitten: a round-cornered cream card CARD_W x CARD_H with three blank drawn
 *  SHAPES (a red circle, a blue triangle, a yellow square: NO text, no letters); up = at SHOULDER height toward BEAN, down = lowered to CHEST
 *  height (never below) */
export const CARD_W = 0.34, CARD_H = 0.24;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): THE "B _ _" GLOW BUBBLE
 *  (LETTER_SCR: its letters' cap; it FOLLOWS BEAN's head (cast headScr): just above it, drifting up out of reach), "2 SYLLABLES" (bottom),
 *  "GONE!" (top, after the hook is gone), "SCRUNCH" (top, above the face close-up), "NOTHING" (bottom), "MEANING" / "NO SOUND" / "GIVE UP" /
 *  "POP!" (bottom: THE THOUGHT BUBBLE + the word bubble are up top), THE WORD BUBBLE "BUTTON!" (WORD_SCR: over BEAN's head where the balloon
 *  popped), THE THOUGHT BUBBLE (THOUGHT_SCR: centre x, y, radius as a fraction of the frame WIDTH; above BEAN's head, its tail dots toward his
 *  head), THE COMMENT BUBBLE (BUBBLE_SCR: centre + text cap; two stacked lines), "TELL ME" + the chevron (TELL_SCR). All clear of faces, the
 *  hook band 0-75 (.125-.36) and the watermark corner (x < .39, y .066-.125); max width .86. FIRST PASS: the cam pass re-checks each. */
export const LETTER_SCR: [number, number, number] = [0.45, 0.42, 0.075];
export const SYLL_SCR: [number, number, number] = [0.5, 0.8, 0.065];
export const GONE_SCR: [number, number, number] = [0.5, 0.2, 0.085];
export const SCRUNCH_SCR: [number, number, number] = [0.5, 0.17, 0.08];
export const NOTHING_SCR: [number, number, number] = [0.5, 0.8, 0.075];
export const MEANING_SCR: [number, number, number] = [0.5, 0.82, 0.065];
export const NOSOUND_SCR: [number, number, number] = [0.5, 0.82, 0.07];
export const GIVEUP_SCR: [number, number, number] = [0.5, 0.82, 0.075];
export const POP_SCR: [number, number, number] = [0.5, 0.82, 0.085];
export const WORD_SCR: [number, number, number] = [0.5, 0.3, 0.095];
export const THOUGHT_SCR: [number, number, number] = [0.42, 0.27, 0.21];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.2, 0.065];
export const TELL_SCR: [number, number, number] = [0.5, 0.8, 0.065];

// ---------------- anchors (world) ----------------
const Sh = (x: number, y: number, z: number): V3 => at(SHOP, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter;
/** a character's card ANCHOR in shot id (world): BEAN = his SEAT point on the armchair (every shot); PAL = his standing BASE by the window
 *  (every shot). The card PLANE z = the anchor's z. */
export const seatAt = (who: Sitter, _id: number): V3 => { const p = who === "pal" ? PAL_STAND : BEAN_SEAT; return Sh(p[0], p[1], p[2]); };
/** a character's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Sitter, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + (who === "pal" ? STAND_HEAD_DY : SIT_HEAD_DY), s[2] + 0.04]; };
/** BEAN's head centre at rest in the armchair (world) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** THE WINDOW's glass centre (world: the middle of the round-arched opening on the back wall) */
export const windowPt = (): V3 => Sh(WIN_X, (WIN_SILL + WIN_TOP) / 2, BACK_Z);
/** lamp i's glowing centre (world) */
export const lampPt = (i: number): V3 => Sh(...LAMPS[i]);
/** THE SLEEPY CAT (world) + THE CEILING ROSE (world) */
export const catPt = (): V3 => Sh(...CAT_PT);
export const rosePt = (): V3 => Sh(...ROSE_PT);
/** THE SUN DISC (world) at t: on TG_SUN_BEARING, at TG_SUN_EL - SUN_DIP x sunDipAt(t).k as seen from SUN_EYE, on the sky plane SKY_Z (sets
 *  paints it + its halo; it slides down BEHIND the roof crest at the turn) */
export const sunDiscPt = (t = 0): V3 => {
  const h = Sh(...SUN_EYE), b = (TG_SUN_BEARING * Math.PI) / 180, dz = SHOP[2] + SKY_Z - h[2], s = dz / Math.sin(b);
  const el = TG_SUN_EL - SUN_DIP * sunDipAt(t).k;
  return [h[0] + Math.cos(b) * s, h[1] + Math.abs(s) * Math.tan((el * Math.PI) / 180), SHOP[2] + SKY_Z];
};
/** who is IN a shot (drawn; the faces-guard of the overlays): both everywhere except shot 2 (BEAN's face close-up + the ceiling: PAL out) */
export const inShot = (id: number): Who[] => (id === 2 ? ["bean"] : ["bean", "pal"]);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the strain / the scrunch (cast skips them there), never near 0 / 697) + THE
 *  SLOW BLANK BLINK on "Nothing" (322: closing 3, held 4, reopening 4) */
export const BLINKS = [74, 126, 168, 212, 258, 300, 350, 398, 450, 506, 604, 627, 650];
export const SLOW_BLINK = 322;
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = lidEnv(f, SLOW_BLINK, 3, 4, 4);
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (offset from BEAN's; none during the deadpan 556-586: the unblinking deadpan is the gag) */
export const PAL_BLINKS = [30, 82, 118, 160, 188, 236, 300, 352, 392, 444, 500, 548, 600, 622, 646];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

/** THE STRAIN (cast: BEAN's face + head; fx: the round strain puffs): k (0..1 straining for the word: eyes squeezed half shut, cheeks puffed, a
 *  wobbly closed mouth, head tilted, a sweat drop; 1 ON frame 0 (loop-wrapped: rising 676-691), held through the hook + the letters, gone
 *  with the pop 176-188), lean (0..1 BEAN leans toward the glowing bubble (up + toward screen-centre, in the armchair): eager 94-112, FURTHER
 *  on "two syllables" 140-150, peak held to 176), wob (the trembling: loop-safe cycSin(f, SHIVER_MULT)), puffs (0..1 ROUND strain puffs popping
 *  over his head: hook + run-up, gone by 110). NO hand near the face. */
export const strainAt = (t: number) => {
  const f = t * FPS, w = wrapF(f), on = w >= -21 && w < 200;
  return {
    k: on ? k1(w, [[-21, 0], [-6, 1], [176, 1], [188, 0]]) : 0,
    lean: on ? k1(w, [[90, 0], [104, 0.5], [134, 0.5], [148, 1], [176, 1], [188, 0]]) : 0,
    wob: cycSin(f, SHIVER_MULT),
    puffs: on ? k1(w, [[-14, 0], [-4, 1], [98, 1], [110, 0]]) : 0,
  };
};
/** THE "B _ _" GLOW BUBBLE (ov_word, LETTER_SCR, above BEAN's head (headScr)): k (0..1 visible: pops in 682-690 (loop-wrapped), 1 ON frame 0,
 *  a tiny swell 180-186, POPS ON "gone" 186 (= goneAt)), flick (0..1 the glow's brightness flicker: loop-safe cycSin(f, 8), strong through
 *  the hook, calm once it firms up 94-108), glow (1 .. 1.35: it swells bright on "right there" 50-58), sharp (0..1 the letters' focus: a
 *  blurry shimmer until 94, the "B" + the frame CRISP by 108; the two blanks "_ _" stay soft), b (0..1 the "B" pops in with a bounce, SETTLED
 *  exactly 1 from 108 (ON "B" 109)), reach (0..1 the bubble drifts UP a touch as BEAN leans: just out of reach 100-150) */
export const letterBubbleAt = (t: number) => {
  const f = t * FPS, w = wrapF(f);
  if (w < -15 || w >= 186) return { k: 0, flick: 0, glow: 1, sharp: 0, b: 0, reach: 0 };
  const k = keys(w, [[-15, 0], [-10, 1.1], [-7, 1]])[0] * (1 + 0.12 * k1(w, [[178, 0], [185, 1]]));
  return {
    k, flick: k1(w, [[-15, 1], [92, 1], [108, 0.2]]) * (0.5 + 0.5 * cycSin(f, 8)), glow: 1 + 0.35 * k1(w, [[46, 0], [52, 1], [58, 1], [66, 0]]),
    sharp: k1(w, [[94, 0], [108, 1]]), b: w < 103 ? 0 : keys(w, [[103, 0], [106, 1.15], [108, 1]])[0], reach: k1(w, [[100, 0], [150, 1]]),
  };
};
/** THE SYLLABLE DOTS (ov_word: two ROUND dots pop under the bubble's letters): d1 (ON "two" 142), d2 (ON "syllables" 148), k (max); both pop
 *  with the bubble ON 186 */
export const syllablesAt = (t: number) => {
  const f = t * FPS;
  if (f < 136 || f >= 186) return { k: 0, d1: 0, d2: 0 };
  const d1 = keys(f, [[136, 0], [139, 1.15], [141, 1]])[0], d2 = f < 142 ? 0 : keys(f, [[142, 0], [145, 1.15], [147, 1]])[0];
  return { k: Math.max(d1, d2), d1, d2 };
};
/** GONE (shot 1): k (envelope ON "gone" 186: the bubble POPS), puffs (0..1 its round puffs 186-206), grow (0..1 the puffs' spread), deflate
 *  (0..1 BEAN DEFLATES into the armchair 186-196, held to the cut 220: droopy eyes, shoulders down), sq (the squash of the whole bean about the
 *  seat: -0.16 ON 189, a damped wobble back by 204) */
export const goneAt = (t: number) => {
  const f = t * FPS;
  if (f < 176 || f >= 220) return { k: 0, puffs: 0, grow: 0, deflate: 0, sq: 0 };
  return {
    k: wob(f, 186, 1, 6), puffs: k1(f, [[185, 0], [187, 1], [198, 1], [206, 0]]), grow: clamp01((f - 186) / 20), deflate: k1(f, [[186, 0], [196, 1]]),
    sq: keys(f, [[185, 0], [189, -0.16], [194, 0.04], [199, -0.03], [204, 0]])[0],
  };
};
/** THE SCRUNCH (shot 2, the face close-up): k (0..1 224-258, peak ON "scrunches" 233: eyes squeezed to tight arcs, cheeks PUFFED, a wobbly
 *  closed mouth, the head trembling, a sweat drop), wob (the tremble), puffs (0..1 ROUND strain puffs popping over his head 228-256) */
export const scrunchAt = (t: number) => {
  const f = t * FPS;
  if (f < 220 || f >= 262) return { k: 0, wob: 0, puffs: 0 };
  return { k: k1(f, [[224, 0], [231, 1], [250, 1], [258, 0]]), wob: cycSin(f, SHIVER_MULT), puffs: k1(f, [[227, 0], [232, 1], [250, 1], [256, 0]]) };
};
/** THE CEILING (shot 2): k (0..1 BEAN's head tilted UP + eyes rolled up 258-306), cat (0..1 THE SLEEPY CAT opens ONE eye ON "ceiling" 281,
 *  closes it by 294), mote (0..1 THE LONE DUST MOTE's drift down through the frame 298-334: 0.5 ON "Nothing" 316), moteK (0..1 its visibility) */
export const ceilingAt = (t: number) => {
  const f = t * FPS;
  if (f < 248 || f >= 340) return { k: 0, cat: 0, mote: 0, moteK: 0 };
  return { k: k1(f, [[258, 0], [266, 1], [294, 1], [306, 0]]), cat: k1(f, [[277, 0], [280, 1], [288, 1], [294, 0]]), mote: clamp01((f - 298) / 36), moteK: k1(f, [[298, 0], [302, 1], [330, 1], [336, 0]]) };
};
/** THE SUN DIP (sets moves THE SUN DISC (sunDiscPt(t)), lightfx its halo + the window glow): k (0 = the disc over the rooftops .. 1 = fully
 *  BEHIND the roof crest: we SEE it slide down 375-392, ON "Now" 375; back up 662-680 for THE LOOP) */
export const sunDipAt = (t: number) => { const f = t * FPS; return { k: f < 375 ? 0 : f < 662 ? k1(f, [[375, 0], [392, 1]]) : 1 - k1(f, [[662, 0], [680, 1]]) }; };
/** THE LAMPS (props the glass / shades; lightfx the glows + warm pools): lampOn(t, i) = lamp i POPS ON at LAMP_ON[i] (the reading lamp ON
 *  PAL's tap 379, the pendants 383 / 387: a bright 1.5 flash -> 1 in 3 frames), OFF at 660 + 4 (N - 1 - i) (the far pendant first); lampsAt
 *  = { k (0..1 overall), flicker (a gentle loop-safe warm flicker), click (envelope ON 379: the tap) } */
export const LAMP_ON = [379, 383, 387];
export const lampOn = (t: number, i: number) => {
  const f = t * FPS, a = LAMP_ON[i], b = 660 + 4 * (LAMP_N - 1 - i);
  return f < a ? 0 : f < b ? k1(f, [[a, 0], [a + 1, 1.5], [a + 3, 1]]) : 1 - k1(f, [[b, 0], [b + 2, 1]]);
};
export const lampsAt = (t: number) => {
  const f = t * FPS, k = f < 379 ? 0 : f < 660 ? k1(f, [[379, 0], [391, 1]]) : 1 - k1(f, [[660, 0], [670, 1]]);
  return { k, flicker: 0.5 * cycSin(f, 3) + 0.5 * cycSin(f, 7, 0.3), click: f >= 379 && f < 400 ? wob(f, 379, 1, 3) : 0 };
};
/** DUSK (0 golden .. 1 dusk; = the LOOK_RAMPS 377-397 / 662-684): the window sky cools to a bright blue dusk, the rooftop windows light warm
 *  (sets), lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 377 ? 0 : f < 662 ? k1(f, [[377, 0], [397, 1]]) : 1 - k1(f, [[662, 0], [684, 1]]); };
/** PAL's TURNS (cast): lamp (0..1 PAL turns to the reading lamp + his LEFT (screen-right) arm reaches out at CHEST height, an OPEN palm taps
 *  its round button: 369-390), tap (envelope ON 379), look (0..1 PAL glances UP at the thought bubble 420-528), deadpan (0..1 THE DEADPAN at
 *  BEAN's "BUTTON!" 559-586: half-lidded, flat mouth, unblinking) */
export const palTurnAt = (t: number) => {
  const f = t * FPS;
  if (f < 340 || f >= 586) return { lamp: 0, tap: 0, look: 0, deadpan: 0 };
  return { lamp: k1(f, [[369, 0], [376, 1], [384, 1], [390, 0]]), tap: f >= 379 ? wob(f, 379, 1, 3) : 0, look: k1(f, [[420, 0], [428, 1], [520, 1], [528, 0]]), deadpan: k1(f, [[559, 0], [564, 1], [586, 1]]) };
};
/** PAL's QUIZ CARD (cast; held in his RIGHT (screen-left) mitten, toward BEAN): up (1 = held up at SHOULDER height (frame 0 .. 562); slowly
 *  LOWERED to chest height 562-584 (the deadpan); 0 = at CHEST height (never below) through the ask; raised again 664-686 (THE LOOP) = frame 0),
 *  wag (a tiny loop-safe present wag) */
export const palCardAt = (t: number) => {
  const f = t * FPS;
  const up = f < 562 ? 1 : f < 664 ? 1 - k1(f, [[562, 0], [584, 1]]) : k1(f, [[664, 0], [686, 1]]);
  return { up, wag: cycSin(f, 1) };
};
/** THE THOUGHT BUBBLE (ov_thought, THOUGHT_SCR; shot 3): k (0..1: pops in 409-415, SETTLED from 416 (ON "brain" 417), held to 534, DEFLATES
 *  away 534-544 as BEAN gives up), brain (0..1 THE BRAIN LIBRARIAN pops into the bubble 411-417) */
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 405 || f >= 544) return { k: 0, brain: 0 };
  return { k: f < 534 ? keys(f, [[409, 0], [413, 1.1], [416, 1]])[0] : exitK(f, 534, 544), brain: k1(f, [[411, 0], [415, 1.1], [417, 1]]) };
};
/** THE SEARCH (ov_thought; shot 3): k (0..1 the FRANTIC search 485-530: the librarian rummages the drawer with both round mittens, CARDS FLY
 *  out over its head as round-cornered rectangles (one every SEARCH_EVERY frames), round dust puffs), n (how many cards have flown) */
export const SEARCH_EVERY = 5;
export const searchAt = (t: number) => {
  const f = t * FPS;
  if (f < 485 || f >= 534) return { k: 0, n: 0 };
  return { k: k1(f, [[485, 0], [490, 1], [522, 1], [530, 0]]), n: Math.floor((Math.min(f, 526) - 485) / SEARCH_EVERY) };
};
/** BEAN GIVES UP (cast; shot 3): k (0..1 the SLUMP into the armchair 524-536, peak ON "give" 532: a big relaxed sigh, arms flopped on the
 *  armrests, held to 556; snapped out of by the POP 558), sq (the slump squash about the seat), look (0..1 his head turns to gaze OUT OF THE
 *  WINDOW 538-556) */
export const giveUpAt = (t: number) => {
  const f = t * FPS;
  if (f < 505 || f >= 586) return { k: 0, sq: 0, look: 0 };
  // (QA B6) the slump squash HOLDS (a big relaxed sink) to ~550, easing back only as the balloon returns
  return { k: k1(f, [[524, 0], [532, 1], [556, 1], [559, 0]]), sq: keys(f, [[526, 0], [532, -0.12], [535, -0.085], [550, -0.085], [556, -0.03], [558, 0]])[0], look: k1(f, [[538, 0], [546, 1], [555, 1], [559, 0]]) };
};
/** THE BRAIN LIBRARIAN (ov_thought: inside the thought bubble; a round pink-orange brain blob with folds, tiny round READING GLASSES, short
 *  round arms with four-lobe palms, at its round-topped wooden CARD DRAWER): k (= thoughtAt.brain), riffle (0..1 riffling through the drawer
 *  419-427), proud (0..1 holding the MEANING card up PROUDLY 430-466: chin up, eyes closed happy), worry (0..1 its eyes go WIDE behind the
 *  glasses as the sound balloon floats away 469-492), frantic (= searchAt.k), slump (0..1 it droops with BEAN as he gives up 527-540) */
export const brainAt = (t: number) => {
  const f = t * FPS, T = thoughtAt(t);
  if (f < 405 || f >= 544) return { k: 0, riffle: 0, proud: 0, worry: 0, frantic: 0, slump: 0 };
  return { k: T.brain, riffle: k1(f, [[419, 0], [421, 1], [425, 1], [427, 0]]), proud: k1(f, [[430, 0], [435, 1], [462, 1], [466, 0]]), worry: k1(f, [[469, 0], [473, 1], [488, 1], [492, 0]]), frantic: searchAt(t).k, slump: k1(f, [[527, 0], [534, 1]]) };
};
/** THE MEANING CARD (ov_thought): drawer (0..1 the round-topped drawer slides open 419-426, held), k (0..1 the card is pulled OUT 425-431 with
 *  a pop, SETTLED from 434 (ON "meaning" 435), held to the bubble's exit; the card shows a simple drawn ROUND BUTTON icon (a round button with
 *  four round holes), no text), lift (0..1 held up HIGH 429-466, then lowered beside the drawer as the search starts) */
export const cardAt = (t: number) => {
  const f = t * FPS;
  if (f < 405 || f >= 544) return { drawer: 0, k: 0, lift: 0 };
  return { drawer: k1(f, [[419, 0], [426, 1]]), k: f < 425 ? 0 : keys(f, [[425, 0], [429, 1.12], [431, 0.97], [434, 1]])[0], lift: k1(f, [[429, 0], [435, 1], [466, 1], [474, 0.4]]) };
};
/** THE SOUND BALLOON (ov_thought, then free on screen): slot (0..1 a little round SPEECH BUBBLE with only THREE DOTS pops into the SOUND SLOT
 *  beside the card 438-444: empty, no sound), away (0..1 ON "lost" 469 it lifts off and FLOATS AWAY like a balloon: up out of the thought
 *  bubble + drifting off to the WINDOW (windowPt), shrinking out there by 487), back (0..1 it floats BACK in from the window 541-557 to just over
 *  BEAN's head), pop (envelope ON "pops" 558: it POPS into the "BUTTON!" word bubble), k (0..1 its visibility: 438-487, 541-558) */
export const soundBalloonAt = (t: number) => {
  const f = t * FPS;
  if (f < 436 || f >= 586) return { k: 0, slot: 0, away: 0, back: 0, pop: 0 };
  const slot = keys(f, [[438, 0], [442, 1.1], [444, 1]])[0];
  const k = f < 487 ? slot * (1 - k1(f, [[480, 0], [487, 1]])) : f < 541 ? 0 : f < 558 ? k1(f, [[541, 0], [545, 1]]) : 0;
  return { k, slot, away: glide((f - 469) / 18), back: glide((f - 541) / 16), pop: f >= 558 ? wob(f, 558, 1, 4) : 0 };
};
/** THE POP (ov_word "BUTTON!", cast BEAN's jolt; shot 3): k (envelope ON "pops" 558), word (0..1 THE WORD BUBBLE "BUTTON!": a springy pop
 *  557-566, SETTLED exactly 1 from 566 (it bounces once ON 558-565), held to 582, out 582-586 (the cut)), jolt (0..1 BEAN JOLTS UPRIGHT in
 *  the armchair 558-561, held: DELIGHTED), sq (his stretch-pop about the seat: +0.16 ON 559, a damped wobble back by 568) */
export const popAt = (t: number) => {
  const f = t * FPS;
  if (f < 556 || f >= 586) return { k: 0, word: 0, jolt: 0, sq: 0 };
  return {
    k: f >= 558 ? wob(f, 558, 1, 5) : 0, word: f < 582 ? keys(f, [[557, 0], [560, 1.18], [562, 0.94], [564, 1.03], [566, 1]])[0] : exitK(f, 582, 586),
    jolt: k1(f, [[558, 0], [561, 1]]), sq: keys(f, [[557, 0], [559, 0.16], [562, -0.06], [565, 0.03], [568, 0]])[0],
  };
};
/** THE EDGE VIGNETTE FLASHES (ov_fx: a soft vignette from the frame EDGES only, the centre + every face untouched, never a full-frame tint,
 *  never black): gone (0..1 a cool lilac edge vignette ON "gone" 186-202: the deflate), pop (0..1 a warm gold edge glow ON "pops" 558-572) */
export const flashAt = (t: number) => {
  const f = t * FPS;
  return { gone: f >= 176 && f < 220 ? k1(f, [[185, 0], [188, 1], [194, 1], [202, 0]]) : 0, pop: f >= 556 && f < 586 ? k1(f, [[557, 0], [559, 1], [564, 1], [572, 0]]) : 0 };
};
/** LOOK INTO THE LENS (cast): 0..1 THE QUESTION 586-596 -> held to 660, back to the strain 660-670 */
export const lookCamAt = (t: number) => { const f = t * FPS; return f >= 586 ? k1(f, [[586, 0], [596, 1], [660, 1], [670, 0]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 4): 0..1: pops in 590-597, SETTLED ON "word" 598, held to 656, out 656-661. "WHAT WORD /
 *  DID YOU LOSE?" (stacked) + a DRAWN round SPEECH-DOTS icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 586 ? labelFrom(f, 590, WF.word2, 656) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 4): k (0..1: SETTLED ON "Tell" 638 (from 632), held to 656, out 656-661), bob (0..1 a bouncing DOWN
 *  hop from 640: |sin| at ~2.2 Hz; 0 ON 638 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 586 ? labelFrom(f, 632, WF.tell, 656) : 0, bob: f > 640 && f < 661 ? Math.abs(Math.sin(((f - 640) / 13.6) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): strain (= strainAt.k: eyes squeezed half shut, cheeks puffed, wobbly closed mouth,
 *  head tilted, trembling, sweat), eager (0..1 "starts with a B" 96-150: eyes open wide + hopeful up at the bubble, brows up), deflate (=
 *  goneAt.deflate: droopy half-lidded eyes, a flat wavy mouth, shoulders down), scrunch (= scrunchAt.k), lookUp (= ceilingAt.k: head tilted up,
 *  eyes rolled up), blank (0..1 "Nothing" 306-378: a flat BLANK stare, the slow blink 322; through the cut 340 to the lamps), lamps (0..1 blinks
 *  + looks over at the lamps clicking on 379-398), curious (0..1 up at the thought bubble 413-468, hopeful at the card), worried (0..1 the
 *  balloon floats away 469-490), frantic (= searchAt.k: sweaty trembling strain), slump (= giveUpAt.k: relaxed droopy eyes, a sighing flat
 *  mouth), lookWin (= giveUpAt.look: head turned to the window), delight (= popAt.jolt: wide happy eyes, a huge CLOSED grin, brows up),
 *  lookCam (= lookCamAt), sheepish (0..1 the sheepish grin into the lens 590-660: a closed lopsided smile, a blush) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return {
    strain: strainAt(t).k,
    eager: id === 1 ? k1(f, [[94, 0], [100, 1], [176, 1], [184, 0]]) : 0,
    deflate: goneAt(t).deflate,
    scrunch: scrunchAt(t).k,
    lookUp: ceilingAt(t).k,
    blank: id === 2 || id === 3 ? k1(f, [[304, 0], [310, 1], [374, 1], [380, 0]]) : 0,
    lamps: id === 3 ? k1(f, [[378, 0], [382, 1], [394, 1], [400, 0]]) : 0,
    curious: id === 3 ? k1(f, [[412, 0], [418, 1], [464, 1], [469, 0]]) : 0,
    worried: id === 3 ? k1(f, [[468, 0], [472, 1], [486, 1], [490, 0]]) : 0,
    frantic: searchAt(t).k,
    slump: giveUpAt(t).k,
    lookWin: giveUpAt(t).look,
    delight: popAt(t).jolt,
    lookCam: lookCamAt(t),
    sheepish: id === 4 ? k1(f, [[590, 0], [596, 1], [656, 1], [664, 0]]) : 0,
  };
};
/** PAL's face moods (cast; standing by the window holding his quiz card): quiz (the default: a patient quizmaster, one brow raised, a small
 *  expectant closed smile, looking at BEAN), lamp (= palTurnAt.lamp: turned toward the lamp), lookUp (= palTurnAt.look: up at the thought
 *  bubble), deadpan (= palTurnAt.deadpan: half-lidded eyes, a flat mouth, unblinking), amused (0..1 a small amused closed smile at BEAN in the
 *  ask 596-656). His card hand stays at chest height or above. */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, T = palTurnAt(t), am = id === 4 ? k1(f, [[596, 0], [602, 1], [652, 1], [660, 0]]) : 0;
  return { quiz: Math.max(0, 1 - T.lamp - T.look - T.deadpan - am), lamp: T.lamp, lookUp: T.look, deadpan: T.deadpan, amused: am };
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): syll ("2 SYLLABLES" SYLL_SCR: ON "syllables" 148, held to 172), gone ("GONE!" GONE_SCR:
 *  ON "gone" 186, held to 210), scrunch ("SCRUNCH" SCRUNCH_SCR: from 222, ON "scrunches" 233, held to 252), nothing ("NOTHING" NOTHING_SCR: from
 *  311 (C2blank landed 310), ON "Nothing" 316, held to 334), meaning ("MEANING" MEANING_SCR: ON "meaning" 435, held to 456), nosound ("NO
 *  SOUND" NOSOUND_SCR: ON "sound" 481, held to 500), giveup ("GIVE UP" GIVEUP_SCR: ON "give" 532, held to 550), pop ("POP!" POP_SCR: ON "pops"
 *  558, held to 578). (THE "B _ _" GLOW BUBBLE + the syllable dots + "BUTTON!" = ov_word, THE FLASHES = flashAt, THE THOUGHT BUBBLE =
 *  thoughtAt / brainAt / cardAt / soundBalloonAt / searchAt, THE COMMENT BUBBLE = bubbleAt, THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return {
    syll: f < 220 ? labelAt(f, WF.syllables, 172) : 0,
    gone: f < 220 ? labelAt(f, WF.gone, 210) : 0,
    scrunch: f >= 220 && f < 340 ? labelFrom(f, 222, WF.scrunches, 252) : 0,
    nothing: f >= 220 && f < 340 ? labelFrom(f, 311, WF.nothing, 334) : 0,
    meaning: f >= 340 && f < 586 ? labelAt(f, WF.meaning, 456) : 0,
    nosound: f >= 340 && f < 586 ? labelAt(f, WF.sound, 500) : 0,
    giveup: f >= 340 && f < 586 ? labelAt(f, WF.give, 550) : 0,
    pop: f >= 340 && f < 586 ? labelAt(f, WF.pops, 578) : 0,
  };
};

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
/** "Tongue"'s things. BEAN: a TEAL long-sleeved cardigan-knit (shirt / shirtDk, cream cuffs cuff, a mustard collar), rust corduroy trousers
 *  (shorts / shortsDk), round tan shoes (shoe / shoeDk / sole); PAL: a lilac long-sleeved shirt (palShirt / palShirtDk), curly black hair
 *  (palHair / palHairDk), olive trousers (palShorts), round shoes (palShoe); PAL's QUIZ CARD (quizCard / quizRim + the three blank shapes
 *  shapeA (circle) / shapeB (triangle) / shapeC (square)). FX: strain puffs (puff / puffShade), dust puffs (dust / dustShade), THE LONE MOTE
 *  (mote). THE "B _ _" GLOW BUBBLE (letterGlow / letterBg / letterInk / blank), the syllable dots (syllDot), THE WORD BUBBLE "BUTTON!" (wordBg /
 *  wordInk / wordRim). THE BRAIN LIBRARIAN (brain / brainDk / brainHi, glasses / glassLens), THE CARD DRAWER (drawer / drawerDk / drawerKnob),
 *  index cards (idxCard / idxLine), the BUTTON icon (buttonIcon / buttonDk), THE SOUND BALLOON (balloon / balloonDot), the thought bubble
 *  (thought / thoughtRim). THE BOOKSHOP: wood (wood / woodDk / woodHi), the floor boards (floor / floorDk), plaster walls (wallA / wallB /
 *  wallShade), shelves (shelf / shelfDk), books (bookA..F: plain colours, stripes / dots only, NO text), THE RUG (rugA / rugB / rugC), THE
 *  ARMCHAIR (chair / chairDk / chairHi), the plant (pot / potDk / foliage / foliageDk), THE READING LAMP (lampGreen / lampGreenDk / lampBrass),
 *  the pendants (globeOff / globeOn), lamp glass on (lampOn), THE CEILING ROSE (rose), THE CAT (cat / catDk / catBelly), the window (frame /
 *  frameDk), outside (roofA / roofB / roofDusk, chimney, litWin, endSky / endSkyDusk, haze). OVERLAYS: labels (labelBg / labelInk / labelRim),
 *  "2 SYLLABLES" (syllTag / syllInk), "GONE!" (goneTag / goneInk), "SCRUNCH" (scrunchTag / scrunchInk), "NOTHING" (nothingTag / nothingInk),
 *  "MEANING" (meaningTag / meaningInk), "NO SOUND" (nosoundTag / nosoundInk), "GIVE UP" (giveupTag / giveupInk), "POP!" (popTag / popInk), THE
 *  FLASHES (flashCool / flashWarm), THE COMMENT BUBBLE (bubbleBg / bubbleInk / bubbleRim, the speech-dots icon dotsIcon), THE CHEVRON (chevron /
 *  chevronInk). */
export const TG_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a", poof: "#fffaf2",
  // BEAN + PAL
  shirt: "#3aa8a0", shirtDk: "#22766e", cuff: "#fff4e4", collar: "#f4c040", collarDk: "#c08a1a", shorts: "#b8643a", shortsDk: "#8a4426", sock: "#fff4e4",
  shoe: "#c8884a", shoeDk: "#8a5626", sole: "#fff4e4",
  palShirt: "#b89ae8", palShirtDk: "#7a5ab0", palHair: "#2a2030", palHairDk: "#140e18", palShorts: "#6a7a3a", palShoe: "#3a6aa8",
  quizCard: "#fff8ec", quizRim: "#241726", shapeA: "#ff5a5a", shapeB: "#3aa8ff", shapeC: "#ffd23a",
  eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff", oMouth: "#4a1a2a",
  // FX
  puff: "#ffffff", puffShade: "#e2e6f4", dust: "#f4e8d8", dustShade: "#d8c4b0", mote: "#ffe8b0",
  letterGlow: "#fff2a8", letterBg: "#fffbe8", letterInk: "#5a3a8a", blank: "#b8a8d8", syllDot: "#ff8a5a",
  wordBg: "#ffd23a", wordInk: "#241726", wordRim: "#241726",
  brain: "#ffa890", brainDk: "#e0707a", brainHi: "#ffd8c8", glasses: "#3a2a40", glassLens: "#e8f6ff",
  drawer: "#c8864a", drawerDk: "#8a5430", drawerKnob: "#d8a83a", idxCard: "#fffaf0", idxLine: "#a8c8e8", buttonIcon: "#ff7a4a", buttonDk: "#c84a2a",
  balloon: "#ffffff", balloonDot: "#241726", thought: "#ffffff", thoughtRim: "#241726",
  // THE BOOKSHOP
  wood: "#a8683a", woodDk: "#6a3e22", woodHi: "#d89a5a", floor: "#b8784a", floorDk: "#8a5430", wallA: "#f0d8b0", wallB: "#e4c49a", wallShade: "#8a90c0",
  shelf: "#8a5430", shelfDk: "#5a3420", bookA: "#c8484a", bookB: "#3a7a8a", bookC: "#e8b04a", bookD: "#5a8a4a", bookE: "#7a5aa8", bookF: "#e8dcc0",
  rugA: "#c8484a", rugB: "#f0c060", rugC: "#3a7a8a", chair: "#6a9a6a", chairDk: "#3e6a44", chairHi: "#a8d0a0",
  pot: "#d8784a", potDk: "#a8502a", foliage: "#4aa84a", foliageDk: "#2a7a3a",
  lampGreen: "#2a8a5a", lampGreenDk: "#1a5a3a", lampBrass: "#d8a83a", globeOff: "#fff4dc", globeOn: "#ffc860", lampOn: "#ffc860", rose: "#fff2dc",
  cat: "#f0a040", catDk: "#c07020", catBelly: "#fff0d8", frame: "#f4ecd8", frameDk: "#b8a888",
  roofA: "#c8604a", roofB: "#a8584a", roofDusk: "#5a4a7a", chimney: "#b8704a", litWin: "#ffd88a", endSky: "#ffc890", endSkyDusk: "#6a7ad0", haze: "#ffd8a8",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", syllTag: "#ff8a5a", syllInk: "#ffffff", goneTag: "#8a7ad8", goneInk: "#ffffff",
  scrunchTag: "#ffd23a", scrunchInk: "#2a1c3a", nothingTag: "#ffffff", nothingInk: "#2a1c3a", meaningTag: "#3aa8ff", meaningInk: "#ffffff",
  nosoundTag: "#ff4a6a", nosoundInk: "#ffffff", giveupTag: "#fff4dc", giveupInk: "#2a1c3a", popTag: "#ffd23a", popInk: "#2a1c3a",
  flashCool: "#5a5ab8", flashWarm: "#ffc860",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", dotsIcon: "#3aa8a0", chevron: "#ffd23a", chevronInk: "#241726",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = TG_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number; ez?: number; ec?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number; ez?: number; ec?: number } = {}): CK => ({ f, pos, look, fov, ...o });
/** (QA A1) a WHIP ease for the segment INTO a key with `ez`: a steep normalised tanh step centred on u = ec (the head crosses the frame edge
 *  in ~1-2 frames there; slow + settled at both ends) */
const whip = (u: number, k: number, c: number) => { const s = (x: number) => Math.tanh(k * (x - c)); return (s(u) - s(0)) / (s(1) - s(0)); };
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move lands before its key word. right there 50-56 (C1hookTop -> C1hook PUSH-IN 0-40 = THE MOTION FROM FRAME 0, STILL 40-62)
// | (glide 62-86) starts with a B 94-109, two syllables 142-148, gone 186 (C1duel STILL 86-220) || face scrunches up 226-246 (C2face STILL
// 220-248) | (tilt up 248-266) stare at the ceiling 268-281 (C2ceil STILL 266-294) | (tilt down 294-310) Nothing 316 (C2blank STILL 310-340)
// || Now 375 (C3room STILL 340-399: BEAN + PAL + THE WINDOW with the sun over the rooftops + THE READING LAMP + the pendants in ONE frame) |
// (push-in 399-411) brain found the meaning 417-435, lost the sound 469-481, give up 532-538, pops right back 558-571 (C3meme STILL 411-586)
// || What word did you lose 591-618, Tell me below 638-649 (C4ask STILL 586-664) | THE LOOP glide 664-688 -> C1hookTop STILL 688-697 ->
// frame 0 (the push-in starts). (the watermark corner = plain shelves / wall, never the sun, a lamp, a label or a face)
const Sp = (x: number, y: number, z: number): V3 => at(SHOP, x, y, z);
const BX = BEAN_SEAT[0], BZ = BEAN_SEAT[2], HY = BEAN_SEAT[1] + SIT_HEAD_DY;
// C1hookTop (0, 688-697) -> C1hook (40-62): frame 0 + THE LOOP's landing: BEAN mid-scrunch in the armchair (screen-left, front), PAL with the
// quiz card (screen-right, deeper, by the window), THE SUN DISC over the rooftops in the window between them, the "B _ _" glow over BEAN's
// head; every face, the bubble + the disc below HOOK_CLEAR_Y; the camera PUSHES IN 0-40
const C1hookTop = (f: number) => K(f, Sp(0.4, 1.45, 4.0), Sp(-0.1, 1.7, -1.0), 50);
const C1hook = (f: number) => K(f, Sp(0.36, 1.46, 3.6), Sp(-0.12, 1.7, -1.0), 50);
// C1duel (86-220): BEAN whole in the armchair + PAL with the card + the window; room ABOVE BEAN's head for the bubble + the syllable dots;
// "2 SYLLABLES" bottom, "GONE!" top
const C1duel = (f: number) => K(f, Sp(0.0, 1.5, 4.4), Sp(0.0, 1.45, -1.0), 48);
// C2face (220-248): THE SCRUNCH close-up: BEAN's whole head big (strain puffs room above it); "SCRUNCH" top
const C2face = (f: number) => K(f, Sp(BX + 0.05, HY + 0.08, BZ + 2.0), Sp(BX, HY + 0.08, BZ), 36);
// C2ceil (266-294): what he stares at: THE CEILING (beams, the round CEILING ROSE) + the top of the left shelves with THE SLEEPY CAT
// (QA A1 / B4) the tilt is VERTICAL: the lens stays at BEAN's x and only pitches up (his head leaves / re-enters through the BOTTOM edge, never
// the side), framing the CEILING ROSE (upper right) + THE SLEEPY CAT on the back shelves' top (lower left, moved closer + bigger: CAT_PT)
const C2ceil = (f: number, o: { ez?: number; ec?: number } = {}) => K(f, Sp(BX + 0.05, HY + 0.12, BZ + 2.0), Sp(BX + 0.2, HY + 0.12 + 3.23, BZ - 3.6), 46, o);
// C2blank (310-340): BEAN's BLANK face (a little wider than C2face: room for THE LONE MOTE drifting down past him); "NOTHING" bottom
const C2blank = (f: number, o: { ez?: number; ec?: number } = {}) => K(f, Sp(BX + 0.05, HY + 0.07, BZ + 2.2), Sp(BX, HY + 0.04, BZ), 38, o);
// C3room (340-399): THE TURN's frame: BEAN in the armchair + PAL + THE WINDOW (the sun sliding behind the rooftops) + THE READING LAMP
// (screen-right, on the low bookcase) + the two PENDANTS, in ONE frame
const C3room = (f: number) => K(f, Sp(0.15, 1.45, 4.8), Sp(0.2, 1.5, -1.5), 50);
// C3meme (411-586): THE LOST SOUND: BEAN in the armchair + room ABOVE him for THE THOUGHT BUBBLE + PAL with the card + the window (the balloon
// floats off to it + back); labels at the bottom (.82)
const C3meme = (f: number) => K(f, Sp(0.65, 1.55, 4.6), Sp(0.0, 1.6, -1.0), 54);
// C4ask (586-664): BEAN looking into the lens (chest-up in the armchair), THE COMMENT BUBBLE above, THE CHEVRON below; PAL fully in frame
// (screen-right, deeper), the lamps glowing behind
const C4ask = (f: number) => K(f, Sp(-0.1, 1.2, 3.4), Sp(-0.1, 1.65, -0.5), 50);
/** the C2 whip tilts: steepness + where (0..1 of the glide) the head crosses the bottom edge */
const WHIP_K = 20, WHIP_UP = 8 / 18, WHIP_DN = 8 / 16;   // (the head is mid-exit on ONE frame only: 256 up, 302 down)
export const CAMS: Record<number, CK[]> = {
  1: [C1hookTop(0), C1hook(40), C1hook(62), C1duel(86), C1duel(220)],
  2: [C2face(220), C2face(248), C2ceil(266, { ez: WHIP_K, ec: WHIP_UP }), C2ceil(294), C2blank(310, { ez: WHIP_K, ec: WHIP_DN }), C2blank(340)],
  3: [C3room(340), C3room(399), C3meme(411), C3meme(586)],
  4: [C4ask(586), C4ask(664), C1hookTop(688), C1hookTop(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (GONE 186 (the deflate), THE SLUMP 532, THE POP 558 (the big one)). Never at the loop. */
const KICKS: [number, number][] = [[186, 0.0002], [532, 0.0002], [558, 0.0004]];

const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[Math.min(i + 1, ks.length - 1)];
  if (f >= Bk2.f) return { pos: Bk2.pos, look: Bk2.look, fov: Bk2.fov, roll: Bk2.roll ?? 0 };
  const Tn = Bk2.f - A.f, u = (f - A.f) / Tn, g = Bk2.ez ? whip(u, Bk2.ez, Bk2.ec ?? 0.5) : glide(u);
  // (QA A1) a WHIP tilt from a near-fixed lens position: position + look point both follow the whip ease (no orbit, no distance drift)
  if (Bk2.ez) return { pos: mix3(A.pos, Bk2.pos, g), look: mix3(A.look, Bk2.look, g), fov: A.fov + (Bk2.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk2.roll ?? 0) - (A.roll ?? 0)) * g };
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
// mild lens blur only (backgrounds stay readable; the far street softens): [frame, cInf], linearly blended between keys (no pops); equal at
// THE LOOP's ends (648 == 0); steps only on the cuts.
// mild lens blur only (backgrounds stay readable; the far shelves + the rooftops soften): [frame, cInf], linearly blended between keys (no
// pops); equal at THE LOOP's ends (697 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.03], [219, 0.03], [220, 0.045], [339, 0.045], [340, 0.03], [585, 0.03], [586, 0.035], [664, 0.035], [688, 0.03], [TOTAL, 0.03]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
