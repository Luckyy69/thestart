// "Callname" (THE COCKTAIL PARTY EFFECT: someone just said your name... and you heard it. The beach is roaring, a hundred voices, you're not
// listening to any of them. Then, your name, way over there, and your head snaps around. THE TWIST: your brain was STILL LISTENING to the other
// voices the whole time: it SORTS them and throws the boring ones away, but your name always gets through (Cherry 1953, J. Acoust. Soc. Am.;
// Moray 1959, Q. J. Exp. Psychol.; Wood & Cowan 1995, J. Exp. Psychol. LMC: about a third of listeners noticed their own name in the ignored
// ear). Ends with a direct question: "Has this happened to you? Tell me below."): Bean Stories short, timed to ~/callname-short/voice/words.json
// (72 words, the last word "below." ends 25.37 s = frame 761; voice.wav 25.55 s; the 0.8 s pause is already in the voice before "Now the weird
// part" ("around." ends 354 -> "Now" 394)).
// TOTAL 797 frames (26.57 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, PAL steps out of frame, the lantern globes switch
// off, the sun climbs back up out of the sea, gold floods back, the camera pushes back in to the frame-0 close-up of BEAN's face with his ears
// glowing and ONE gold crowned puff zooming at his ear = frame 0). The mix is exactly MIX_SAMPLES = 1275200 samples at 48 kHz.
//
// THE NEW FORMAT (after "Eyetwitch", "Lemon", "Step", "Tongue", "Tripback", "Happytears"; it must NOT look like the cafe, the market, the
// stairway, the bookshop, the country road or the shelter yard): a NEW place (a busy SEASIDE BOARDWALK at golden hour: wide warm wooden plank
// decking, pale sand below, a turquoise sea with soft round wave crests, THE LOW SUN DISC over the sea, long shadows, blue shade, haze, round
// striped beach umbrellas (dome canopies only, poles far in the background), round beach balls, a ROUND ice-cream KIOSK hut with a scalloped
// awning (NO text) carrying a string of round LANTERN GLOBES, soft round clouds, seagull silhouettes as soft "m" puffs; THE CROWD: many generic
// cartoon bean-head beach-goers chatting, each with small round BLANK grey speech puffs bobbing above them), a PUNCHY first 3 s (motion from
// frame 0: tight on BEAN's face, eyes wide, his round ears GLOWING with round sound rings, blank puffs swirling past, ONE GOLD CROWNED PUFF
// zooming at his ear, the camera pushing in), NO FOLLOW SIGN, a COMMENT-BUBBLE ending ("HAPPENED / TO YOU?" + a DRAWN round ear + gold crown puff
// icon, "TELL ME" + a bouncing round chevron). Maximum relatability: everyone has heard their name across a noisy room.
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Callname.tsx): "YOU HEARD / YOUR / NAME" ("NAME" yellow). FULLY VISIBLE ON FRAME 0
//   (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; NAME punches ON "name"
//   29 (HOOK_PULSE, pulseBounce). In C1hook BEAN's face sits BELOW HOOK_CLEAR_Y. Captions OFF 0-76 (CAP_OFF).
// 2 SHORT: 26.6 s, 5 shots, 4 HARD cuts (90 "The beach" (THE ROAR), 225 "Then," (THE NAME + THE SNAP + THE TURN), 435 "Your brain" (THE PEAK:
//   THE SORTER), 691 "Has this" (THE QUESTION)), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Someone just said your name... and you heard it."), the scene ("The beach is roaring. A hundred voices.
//   You're not listening to any of them. Then, your name. Way over there. Your head snaps around."), ONE twist ("Now the weird part. Your brain
//   was still listening to the other voices... the whole time. It sorts them, and throws the boring ones away. But your name always gets
//   through."), the question ("Has this happened to you? Tell me below.").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("heard it" 60, "roaring" 107, "a hundred voices" 134-144, "not
//   listening" 180-207, "your name" 250-256, "way over there" 284-297, "head snaps around" 324-340, "still listening" 453-486, "sorts them"
//   550, "throws the boring ones away" 570-598, "your name always gets through" 634-660, "happened to you" 701-714, "tell me below" 740-749).
//   Glides >= 16 frames, eased, never a whip, never through a prop / character. THE LOOP: 797 flows into 0 (the camera pushes back in to
//   C1hookTop, no cut).
// 3 LIGHT golden hour on THE BOARDWALK: "golden" (a LOW warm SUN DISC over the sea, a little left of centre behind BEAN, a glittering sun path on
//   the water, long warm shadows across the planks toward the lens, cool BLUE shade on the kiosk's lee + under the umbrellas, warm haze) ->
//   "Now the weird part" 394 (C3dusk STILL, THE CAUSE IN FRAME): THE SUN TOUCHES THE SEA (sunDipAt 394-412: we SEE the disc sink onto the
//   horizon, its glowing round reflection swelling on the water) and THE LANTERN GLOBES along the kiosk awning SWITCH ON one by one (lanternOn
//   394-407) -> the light turns a BRIGHT COZY DUSK (look "golden" -> "dusk" 394-410; never dark: warm lantern glows + a peach-lilac sky) ->
//   dusk through THE SORTER and the question -> THE LOOP: the lanterns switch off (766-778), the sun climbs back up off the horizon (768-788),
//   gold floods back ("dusk" -> "golden" 768-790) = frame 0.
// 4 FACES one feeling per line (frame 0: eyes WIDE, ears glowing: "did someone say my name?" // the roar: blissfully NOT listening, a content
//   closed-eye stroll smile // "your name": an ear twitch // THE SNAP: the head card whips round to screen-right, eyes huge, round whoosh puffs
//   // the turn: puzzled, looking toward far PAL // THE SORTER: BEAN curious-calm below the bubble, his ears glowing GOLD as the name gets
//   through // PAL deadpan beside him // the ask: a sheepish grin into the lens).
//   THE MEME ONLY at the peak (435-690): "THE SORTER" (thoughtAt / brainAt / sorterAt / binAt / vipAt): a round THOUGHT BUBBLE over BEAN shows
//   THE BRAIN (a round cute pink-orange brain blob with folds in a tiny round cap, NO ARMS: it acts with its body: leans, bounces, bonks)
//   running THE SORTER: a big round funnel-sieve machine (a wide round BOWL on top, a round SIEVE DISC, ONE round exit CHUTE = a short fat rounded
//   CUP, never a tube) + a round BIN with a drawn trash-can icon (no text). Hundreds of small grey speech puffs POUR into the bowl ("STILL
//   LISTENING" 453-486); the brain BONKS the machine on and BOUNCES as the sieve SHAKES ("sorts" 550); boring grey puffs bounce off with comic
//   boings and tumble into the bin ("BORING" 583-598, bin "clunk" 598); then THE GOLD CROWNED PUFF drops straight through with sparkles and a
//   round "VIP" stamp slams (639-660) while in the real world BEAN's ears glow GOLD. PAL arrives beside BEAN, deadpan. NEW vs every earlier
//   short (checked src/videos/*: gauges (alarm, blush, happytears), filing cabinets (name), a deli ticket line (name), a buffering stare
//   (name): never a funnel-sieve sorter, never a VIP stamp, never a crowd of speech puffs).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES, ROUND EARS that glow; casual summer clothes: a
//   sunny-yellow light LONG-SLEEVED summer shirt with white cuffs, turquoise shorts to the knee, round white sneakers: never bare long arm
//   curves, never long thin leg tubes; NO hat (the ears show)); PAL (short dark curls under a round straw SUN HAT, a coral long-sleeved shirt,
//   khaki knee shorts, round shoes); THE CROWD (simple colourful bean-head beach-goers in t-shirts with sleeves to the elbow, knee shorts, sun
//   hats; small, cute, chatting; sets owns them); THE BRAIN (round, pink-orange, tiny round cap, no arms). Never tall capsules. No FOLLOW sign.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding: HAPPYTEARS_QA, STEP_QA, TRIPBACK_QA, TONGUE_QA, LEMON_QA): NO hand pose
// may read as an obscene gesture in ANY frame (never a lone upright digit, NO thumbs-up, no bumps or thumb nubs on fists, no raised lone
// mitten, no claws, NO POINTING; blends included; every arm turn uses safeTurn / shortest-path blends). OPEN four-lobe palms (the bump-free
// mitten) / smooth fists only. Arms SHORT, BENT, SLEEVED (no long upright arm tubes); arms never cross faces. Hands NEVER in front of the lower
// belly, hips or crotch (anyone). REST = arms hanging relaxed at the sides, short + bent, smooth fists slightly out from the body; NEVER two
// round fists / shapes side by side at chest OR crotch height. BEAN HOLDS NOTHING (no ice cream, no drink, no cone). EVERYONE STANDS: NO
// kneeling, NO sitting (HAPPYTEARS_QA A1: kneel knees read as buttocks). NO HAND AT THE EARS OR FACE: "listening" = BEAN's round ears GLOW /
// WIGGLE + round sound rings, never a cupped hand. THE SNAP = a quick head-card turn + round whoosh puffs, the body follows. PAL's WAVE = ONE
// short bent arm, OPEN four-lobe palm at SHOULDER height, splayed OUTWARD, rocking side to side; the other arm hangs; never above the head. No
// pats, no claps. NOTHING stick-, knob- or tube-shaped at belly / hip height near anyone (umbrella poles far in the background or hidden behind
// heads, the kiosk a solid round drum, NO railings, no posts, no hoses, cables, ropes). LEGS: short, chunky, ROUND shoes. NO TONGUE. NO OPEN
// MOUTH showing its inside (PAL's call = a small round "o", dark fill only, no inner detail). No tube / worm fx; no bar / line ticks: sound =
// ROUND rings and round puffs only. No smoking, no alcohol, no drinks. No swimwear focus (casual summer clothes). No brands, no logos, no text in
// the world (icons only); the speech puffs are BLANK (no squiggles, no readable text). No character directly behind another's hips. Faces (BEAN,
// PAL) never cropped (whole head in close-ups, through every glide); labels never over a face; max label width ~0.86 of the frame at the PEAK
// of the pop (stack lines). Labels >= 6 % of the frame height and READABLE ON their key word ("ROARING" 107, "100 VOICES" 134, "NOT LISTENING"
// 184, "BEAN!" 250, "SNAP!" 331, "STILL LISTENING" 453, "BORING" 583, "VIP" 657, "HAPPENED / TO YOU?" 701, "TELL ME" 740): SETTLED (no scaling,
// no motion blur) on the key-word frame. Slates / labels appear only after the camera LANDS. Watermark + captions + hook text on
// (Callname.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft feathered pools only), a VISIBLE
// light source: THE SUN DISC over the sea (0-412 setting, 768-797 rising) + THE LANTERNS after 394. No signs on poles. No full-black frames.
// Overlays exit with a swell + fade (exitK / ovOp: never a lingering speck); overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   BEACH (0,0,0)  THE BOARDWALK (every shot): wide wooden plank decking at y 0 running along x (the promenade), its sea-side edge at BOARD_Z0
//                  (a soft rounded deck edge: NO railing), pale sand below it down to the waterline at SEA_Z, the turquoise sea out to the horizon
//                  (the lens mostly looks toward -z: the sea + THE LOW SUN). BEAN stands at the deck's centre (BEAN_SPOT); THE KIOSK (round hut,
//                  scalloped awning, LANTERN globes) behind him on the screen-left; THE CROWD up + down the boardwalk (CROWD); round striped
//                  UMBRELLAS far out on the sand; PAL far down the boardwalk on the screen-right in shot 3 (PAL_FAR), walking in to beside BEAN
//                  in shot 4 (PAL_NEAR).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 797;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1275200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const BEACH: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Callname.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. BEAN's face sits below HOOK_CLEAR_Y while it shows
 *  (C1hook). NAME punches on "name" 29 (HOOK_PULSE, the bounce peaks ON 29). */
export const HOOK_LINES = ["YOU HEARD", "YOUR", "*NAME*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.name - 2];
/** the pauses (frames, [a, b)): THE BREATH "around." -> "Now" (354-394: BEAN stares toward far PAL, puzzled; the glide out to C3dusk; the sun
 *  nears the sea), PAUSE1 "name..." -> "and" (the gold puff lands in his ear), PAUSE2 "it." -> "The" (the pull-back reveal; the cut 90), PAUSE3
 *  "roaring." -> "A", PAUSE4 "voices." -> "You're" (the glide to C2stroll), PAUSE5 "them." -> "Then," (the cut 225), PAUSE6 "Then," -> "your"
 *  (PAL lifts his palm, the crowd keeps roaring), PAUSE7 "name." -> "Way" (the gold puff weaves through the crowd), PAUSE8 "there." -> "Your"
 *  (the glide in to C3snap), PAUSE9 "part." -> "Your" (the cut 435), PAUSE10 "voices..." -> "the", PAUSE11 "time." -> "It" (the brain winds
 *  up), PAUSE12 "away." -> "But" (the bin clunk settles), PAUSE13 "through." -> "Has" (VIP rings out; the cut 691), PAUSE14 "you?" -> "Tell".
 *  CAP_OFF = captions hidden 0-76 (the hook text says it). */
export const PAUSE: [number, number] = [WEF.around, WF.now];
export const PAUSE1: [number, number] = [WEF.name, WF.and];
export const PAUSE2: [number, number] = [WEF.it, WF.the];
export const PAUSE3: [number, number] = [WEF.roaring, WF.a];
export const PAUSE4: [number, number] = [WEF.voices, WF.youre];
export const PAUSE5: [number, number] = [WEF.them, WF.then];
export const PAUSE6: [number, number] = [WEF.then, WF.your2];
export const PAUSE7: [number, number] = [WEF.name2, WF.way];
export const PAUSE8: [number, number] = [WEF.there, WF.your3];
export const PAUSE9: [number, number] = [WEF.part, WF.your4];
export const PAUSE10: [number, number] = [WEF.voices2, WF.the4];
export const PAUSE11: [number, number] = [WEF.time, WF.it2];
export const PAUSE12: [number, number] = [WEF.away, WF.but];
export const PAUSE13: [number, number] = [WEF.through, WF.has];
export const PAUSE14: [number, number] = [WEF.you2, WF.tell];
export const CAP_OFF: [number, number] = [0, 76];
/** THE LOOP grid: 797 frames = 1275200 samples = 50 beats x 25504 samples EXACTLY (797 is prime: 50 beats is the only whole grid near a
 *  breezy groove tempo). LOOP_N = 25 whole idle cycles per loop (CYC_P = 31.88 frames: breathing, the crowd's bob, the puffs' bob, the wave
 *  crests, the lantern twinkle, the haze); BEAT_P = CYC_P / 2 = 15.94 frames = 112.92 BPM (the breezy beach groove), 50 beats per loop (frame 0
 *  = a downbeat; beat b at sample b x 25504). Every periodic idle in a looping shot (1, 5) is cyc(f, k) (k whole, or a whole fraction of LOOP_N:
 *  1/5, 1/25) or is still at 0 and 797. Never use f % CYC_P. THE RATTLE (the sieve shake) = cycSin(f, SHIVER_MULT). */
export const LOOP_N = 25;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);
export const SHIVER_MULT = 8;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (C1hookTop -> C1hook push-in 0-30 -> STILL 30-62 -> glide 62-82 (the pull-back reveal) -> C1reveal STILL 82-90;
  //      "golden"; HARD CUT 90) ----
  someone: 0,     // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: TIGHT on BEAN's face on the busy boardwalk, eyes WIDE (looking screen-right),
  just: 12,       //   his round ears GLOWING with round SOUND RINGS (earGlowAt / soundRingsAt), blank grey puffs swirling past (crowdPuffsAt.swirl),
  said: 18,       //   ONE GOLD CROWNED PUFF zooming in from screen-right at his ear (goldPuffAt: lands IN the ear ON 12 "just" with a round gold
  your: 24,       //   pop ring, loop-wrapped from 776), the camera PUSHING IN (0-30); NAME punches 27-29 (HOOK_PULSE). "and you heard it." 50-67
  name: 29,       //   on the still camera (30-62): his ears glow gold, he blinks, a slow "...huh?" glance; the glide 62-82 pulls back to C1reveal:
  heard: 60,      //   BEAN on the golden boardwalk, the crowd behind chatting (blank puffs), the kiosk, the sea + THE SUN DISC
  // ---- shot 2 THE ROAR (HARD CUT 90; C2crowd STILL 90-150 -> glide 150-172 -> C2stroll STILL 172-225; "golden") ----
  cut1: 90,
  the: 90,        // "THE BEACH IS ROARING.": wide on the busy boardwalk: dozens of beach-goers chatting, MANY blank grey puffs bobbing above them
  beach: 95,      //   (crowdPuffsAt.k 1), BEAN small in the middle STROLLING (walkAt) blissfully; "ROARING" label (ROARING_SCR: SETTLED ON
  roaring: 107,   //   "roaring" 107, held to 126)
  a: 130,         // "A HUNDRED VOICES.": the puffs multiply (crowdPuffsAt.k 1 -> 1.3: extra puffs pop); "100 VOICES" label (VOICES_SCR: SETTLED
  hundred: 134,   //   ON "hundred" 134, held to 164)
  voices: 144,
  youre: 173,     // "YOU'RE NOT LISTENING TO ANY OF THEM.": C2stroll (BEAN mid-shot strolling, a content closed-eye smile): an invisible round
  not: 180,       //   SHIELD bubble round his head (shieldAt 168-225) and grey puffs BOUNCE off it with round flashes (SHIELD_HITS); "NOT LISTENING"
  listening: 184, //   label (NOTLISTEN_SCR: SETTLED ON "listening" 184, held to 212)
  them: 207,
  // ---- shot 3 THE NAME + THE SNAP + THE TURN (HARD CUT 225; C3far STILL 225-305 -> glide 305-322 -> C3snap STILL 322-350 -> glide 350-378
  //      -> C3dusk STILL 378-435; "golden" -> "dusk" 394-410) ----
  cut2: 225,
  then: 225,      // "THEN, YOUR NAME.": a long view down the boardwalk past BEAN (foreground screen-left, still strolling) to PAL far away on the
  your2: 250,     //   screen-right: PAL raises ONE short bent arm, OPEN palm at SHOULDER height, waving side to side (palWaveAt 236-300) and
  name2: 256,     //   CALLS (a small round "o" mouth, palWaveAt.call 248-262): ONE bright GOLD CROWNED PUFF launches from him (goldPuffAt 250) +
                  //   "BEAN!" label (BEAN_SCR: SETTLED ON "your" 250, held to 276); the crowd's puffs HUSH for a beat (crowdPuffsAt.hush 250-262);
                  //   BEAN's ear twitches (earGlowAt.wiggle ON 256)
  way: 284,       // "WAY OVER THERE.": the gold puff WEAVES through the crowd over their heads toward BEAN (goldPuffAt 252-324), the camera still
  over: 291,      //   (to 305); the glide 305-322 in to C3snap (BEAN close)
  there: 297,
  your3: 318,     // "YOUR HEAD SNAPS AROUND.": the gold puff lands IN his ear ON "head" 324 (a gold pop ring, his ears flash GOLD); THE SNAP
  head: 324,      //   (headSnapAt: the head card whips round to screen-right 329-333, overshoot, settle 336; the body follows 333-345; round WHOOSH
  snaps: 331,     //   puffs 329-342, a warm edge flash glowAt.flash 330-342); "SNAP!" label (SNAP_SCR: SETTLED ON "snaps" 331, held to 352)
  around: 340,
  // THE BREATH 354-394: BEAN stares toward far PAL, puzzled; the glide 350-378 out to C3dusk (BEAN + the kiosk + its lantern string + the sea +
  // THE SUN just above the horizon)
  now: 394,       // "NOW THE WEIRD PART.": THE SUN TOUCHES THE SEA (sunDipAt 394-412, its round glowing reflection swells on the water) + THE
  the2: 400,      //   LANTERN GLOBES pop on one by one along the kiosk awning (lanternOn 394-407) -> bright cozy dusk (394-410)
  weird: 404,
  part: 412,
  // ---- shot 4 THE SORTER (HARD CUT 435; C4meme STILL 435-560 -> slow push-in 560-640 -> C4memeIn STILL 640-691; "dusk") ----
  cut3: 435,
  your4: 435,     // "YOUR BRAIN WAS STILL LISTENING TO THE OTHER VOICES... THE WHOLE TIME.": THE THOUGHT BUBBLE pops above BEAN (thoughtAt.k
  brain: 441,     //   435-441, SETTLED from 441) with THE BRAIN beside THE SORTER (bowl + sieve + cup chute) + THE BIN; grey puffs POUR into the
  was: 449,       //   bowl from the bubble's edge (sorterAt.pour 445-600); the brain FOCUSES (squints, leans in); in the real world BEAN's ears
  still: 453,     //   glow soft white with round rings (453-486); "STILL LISTENING" label (STILL_SCR: SETTLED ON "still" 453, held to 490)
  listening2: 460,
  voices2: 486,
  whole: 515,
  time: 521,
  it2: 544,       // "IT SORTS THEM,": the brain BONKS the machine on with its body (brainAt.bonk ON 546) -> the sieve SHAKES (sorterAt.shake 548-
  sorts: 550,     //   605, rattle) and the brain BOUNCES with it (brainAt.bounce)
  them2: 559,
  and2: 565,      // "AND THROWS THE BORING ONES AWAY.": boring grey puffs BOUNCE off the sieve with comic boings and tumble into the round BIN
  throws: 570,    //   (BOINGS 570-596; binAt.lid hops per boing), the brain leans toward the bin, satisfied; the bin CLUNKS shut ON "away" 598;
  boring: 583,    //   "BORING" label (BORING_SCR: SETTLED ON "boring" 583, held to 604)
  away: 598,
  // PAL walks in from far down the boardwalk (palAt 470-636) and stops beside BEAN, deadpan (palMoodAt.deadpan 636-691)
  but: 628,       // "BUT YOUR NAME ALWAYS GETS THROUGH.": THE GOLD CROWNED PUFF drops into the bowl (634) and STRAIGHT THROUGH the sieve with
  your5: 634,     //   sparkles (sorterAt.gold 639-652), out of the round cup chute (652-656); THE VIP STAMP slams on it ON 657 (vipAt: a round
  name3: 639,     //   "VIP" stamp, ka-chunk, settled from 657); the brain beams (brainAt.wow 639-672); in the real world BEAN's ears glow GOLD
  always: 645,    //   (earGlowAt.gold 639-668) + gold rings; a soft gold edge glow (glowAt.gold 640-662); the bubble out 684-690
  gets: 653,
  through: 660,
  // ---- shot 5 THE QUESTION + THE LOOP (HARD CUT 691; C5ask STILL 691-768 -> THE LOOP glide 768-790 -> C1hookTop STILL 790-797; "dusk" ->
  //      "golden" 768-790) ----
  cut4: 691,
  has: 691,       // "HAS THIS HAPPENED TO YOU?": BEAN (PAL beside him, both faces in frame) turns to the LENS (lookCamAt 691-699), a SHEEPISH
  happened: 701,  //   GRIN; THE COMMENT BUBBLE (BUBBLE_SCR, bubbleAt: pops in 693-700, SETTLED ON "happened" 701, held to 768, out 768-773): "HAPPENED /
  you2: 714,      //   TO YOU?" (stacked) + a DRAWN round ear + gold crown puff icon (never an emoji font)
  tell: 740,      // "TELL ME BELOW.": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 740 (from 734), bouncing DOWN from 742,
  me: 746,        //   held to 768, out 768-773)
  below: 749,
  loop: 766,      // THE LOOP: PAL walks off behind BEAN (palAt 758-792), the lanterns switch OFF 766-778, the sun climbs back up off the
                  //   horizon 768-788, gold floods back ("dusk" -> "golden" 768-790); BEAN's ears start to glow, the crowd puffs swirl, ONE gold
                  //   puff zooms in from screen-right (776 ->); the camera glides 768-790 back to C1hookTop = frame 0
  end: 797,
} as const;

export type Look = "golden" | "dusk";
export type Place = "beach";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 90, look: "golden", place: "beach", light: "golden" },    // THE HOOK (ears glowing, the gold puff lands) + the reveal
  { id: 2, a: 90, b: 225, look: "golden", place: "beach", light: "golden" },  // THE ROAR (ROARING, 100 VOICES) + NOT LISTENING (the shield)
  { id: 3, a: 225, b: 435, look: "golden", place: "beach", light: "golden" }, // THE NAME (BEAN!) + THE SNAP (SNAP!) + THE TURN (the sun touches the sea, the lanterns: dusk 394-410)
  { id: 4, a: 435, b: 691, look: "dusk", place: "beach", light: "golden" },   // THE SORTER (the meme): STILL LISTENING, BORING, VIP
  { id: 5, a: 691, b: 797, look: "dusk", place: "beach", light: "golden" },   // HAPPENED TO YOU? + TELL ME + THE LOOP (golden 768-790)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "dusk", 394, 410, "beach"],   // "Now the weird part": the sun touches the sea + the lanterns switch on -> bright cozy dusk
  ["dusk", "golden", 768, 790, "beach"],   // THE LOOP: the lanterns off, the sun back up off the horizon, warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 5: 1 };
export const CUTS = [90, 225, 435, 691];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Callname.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 31.88 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 50 per loop: loop-safe) + the
 *  beat index 0..49 */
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
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY), STANDING on the deck (y = the planks under his feet). ONE ARM DESIGN
 *  everywhere (the mitten arms: one sleeve, one skin tone, one ink weight). Legs: SHORT CHUNKY legs (hip HIP_Y -> ankle ANKLE_Y; knee shorts)
 *  with ROUND shoes (FOOT_M long): never thin tubes. EVERYONE STANDS (no kneel, no sit). */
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
/** BEAN's round EARS (cast draws them; the glow + rings key off them): the ear centre's offset from the head centre (x = +-EAR_DX, y =
 *  EAR_DY) + the ear radius (m) */
export const EAR_DX = 0.215, EAR_DY = -0.01, EAR_R = 0.055;

// ---------------- contract points (local to BEACH) ----------------
export const GROUND_Y = 0;
/** THE BOARDWALK (local to BEACH; every shot). The lens mostly looks toward -z (the sea + THE LOW SUN).
 *  THE DECK: wide warm wooden planks (running along x) at y = BOARD_Y from z = BOARD_Z0 (the sea-side edge: a soft rounded deck edge, NO railing,
 *  no posts) to BOARD_Z1 (the land side, behind every camera), x = -BOARD_HW .. BOARD_HW. Flat where anyone stands / walks.
 *  THE SAND: pale sand below the deck at SAND_Y (from BOARD_Z0 down to the waterline SEA_Z, soft dunes, footprints optional).
 *  THE SEA: turquoise at SEA_Y beyond SEA_Z out to the horizon, soft ROUND wave crests (foam blobs, loop-safe roll), a glittering sun path.
 *  THE KIOSK (screen-left behind BEAN): a ROUND ice-cream hut (a round drum KIOSK_R, KIOSK_H tall, a round serving window facing +z with a
 *  warm inside, a domed roof) with a SCALLOPED round AWNING (AWNING_R at AWNING_Y) and THE LANTERN STRING: LANTERN_N round warm globes hung
 *  from the awning's front scallops (LANTERNS; off = pale glass, on = warm glowing: lanternOn). NO text, no brands, no posts.
 *  THE UMBRELLAS: round striped dome canopies far out on the sand (UMBRELLAS), their poles far in the background (never near a hip line).
 *  THE CROWD: generic cartoon beach-goers standing / chatting on the deck (CROWD; sets draws them, fx their puffs).
 *  BEYOND: soft round clouds, seagull "m" puffs, THE SUN DISC over the sea (sunDiscPt(t)). */
export const BOARD_Y = 0, BOARD_Z0 = -3.0, BOARD_Z1 = 12, BOARD_HW = 60;
export const SAND_Y = -0.42, SEA_Z = -18, SEA_Y = -0.5;
export const KIOSK_C: V3 = [-2.6, 0, -1.7], KIOSK_R = 0.85, KIOSK_H = 2.5, AWNING_Y = 2.0, AWNING_R = 1.22;
export const LANTERN_N = 9, LANTERN_R = 0.1;
/** lantern i's globe centre (local; i 0 = the screen-RIGHT end of the front arc = the first to switch on): hung under the awning's front edge */
export const LANTERNS: V3[] = Array.from({ length: LANTERN_N }, (_, i) => {
  const a = ((25 + (130 * i) / (LANTERN_N - 1)) * Math.PI) / 180;
  return [KIOSK_C[0] + Math.cos(a) * AWNING_R, AWNING_Y - 0.17 - 0.03 * Math.sin(Math.PI * (i / (LANTERN_N - 1))), KIOSK_C[2] + Math.sin(a) * AWNING_R];
});
/** the beach umbrellas: [x, z, canopy radius, colour index 0..3] (on the sand, the canopy centre UMB_Y above the sand) */
export const UMB_Y = 1.75;
export const UMBRELLAS: [number, number, number, number][] = [[-6.5, -7.5, 1.1, 0], [-5, -10, 1.2, 1], [7.0, -9.0, 1.05, 2], [8.5, -10.5, 1.2, 3], [-10, -11, 1.15, 2], [14, -11, 1.1, 0]];
/** the beach balls on the sand: [x, z, radius, colour index 0..2] (props) */
export const BALLS: [number, number, number, number][] = [[-4.4, -4.6, 0.16, 0], [1.8, -5.6, 0.14, 1], [6.2, -4.2, 0.17, 2]];
/** THE CROWD (sets draws them; fx their speech puffs): [x, z, height scale, colour index 0..5, sun hat 0/1, facing -1 = screen-left .. 1]
 *  (local, standing on the deck). Kept clear of BEAN (|x| > 1.2 in front of z -4), of PAL's spots + his shot-4 walk (PAL_FAR4 -> PAL_NEAR),
 *  of every lens and of the kiosk. Their heads at crowdHeadPt(i). */
// (QA A4 / A5 / B3 / B6) re-spaced (+6 more beach-goers, the C2crowd lens now close over the kiosk-side crowd) with a projection check of every key camera: nobody stands behind BEAN's / PAL's body
// or another's hips, PAL's shot-3 spot + his shot-4 walk lane + his shot-5 exit lane are clear; the C2crowd frame holds most of them
export const CROWD: [number, number, number, number, number, number][] = [
  [-12, -2.8, 1, 0, 1, 1], [-5.6, -0.6, 0.95, 1, 0, 1], [-4, -2.6, 1.04, 2, 0, -1], [-5.6, 2.5, 1, 3, 1, 1], [-9.5, -2.6, 0.97, 4, 0, -1],
  [9.4, 1.4, 1.03, 5, 1, -1], [5.8, 1.6, 0.93, 0, 0, 1], [11.8, 0.6, 1, 1, 1, -1], [10.8, 1.2, 0.98, 2, 0, 1], [13.2, 0.6, 1.02, 3, 1, -1],
  [11.4, 0.8, 0.95, 4, 0, 1], [-6.2, 1.4, 1, 5, 1, 1], [-7, -1.2, 1, 0, 1, -1], [-5, -2.8, 0.96, 1, 0, 1], [13, 0.4, 1, 2, 1, -1],
  [-6, 0.2, 1.02, 3, 0, 1], [6.9, 1.6, 0.97, 4, 1, -1], [-6, -2.7, 1, 5, 1, -1], [-3.2, 0.6, 0.98, 0, 0, 1], [8.4, 1.2, 1, 1, 1, -1],
  [10.4, 1, 0.96, 2, 1, 1], [-2.4, 0.6, 1.02, 3, 0, -1], [16.5, 0.2, 0.95, 4, 1, 1], [15, 1.4, 1, 5, 0, 1],
];
export const CROWD_HEAD_Y = 1.25;
/** THE SUN (WORLD bearings, deg; 270 = from -z = out over the sea): THE SUN DISC starts LOW over the sea a little LEFT of centre (SUN_B0 /
 *  SUN_EL0 as seen from BEAN's head) and SINKS straight down onto the horizon at the turn (to SUN_B1 / SUN_EL1 by sunDipAt.k = 1: the disc's
 *  lower half under the horizon line, a glowing round reflection on the water); it lives on the far plane SUN_Z. The golden key comes from the
 *  same low sun (long warm shadows across the planks toward the lens); THE DUSK key (the warm lanterns from the kiosk side + a peach-lilac sky
 *  fill). */
export const SUN_B0 = 262, SUN_EL0 = 7, SUN_B1 = 262.5, SUN_EL1 = 0.9, SUN_Z = -400;
export const CN_SUN_BEARING = SUN_B0, CN_SUN_EL = SUN_EL0;
export const CN_DUSK_BEARING = 226, CN_DUSK_EL = 35;
/** BEAN's spot (local; his BASE = the deck point between his feet): the deck's centre (his card plane in every shot; walkAt adds a small stroll
 *  offset along x in shots 2 + 3) */
export const BEAN_SPOT: V3 = [0, GROUND_Y, 1.0];
/** PAL's spots (local; standing): far down the boardwalk on the screen-right (shot 3: the wave + the call), the start of his shot-4 walk (far
 *  in the background, screen-right of BEAN, WHOLE in frame), beside BEAN (screen-right, a touch behind him: a clear gap, never behind his
 *  hips) for the meme's end + the ask, and his exit for THE LOOP (out of frame screen-right) */
export const PAL_FAR: V3 = [7.2, GROUND_Y, -0.6];
export const PAL_FAR4: V3 = [2.6, GROUND_Y, -6.0];
export const PAL_NEAR: V3 = [0.95, GROUND_Y, 0.5];
export const PAL_EXIT: V3 = [3.6, GROUND_Y, 0.4];
/** head centre height above the base (standing) */
export const STAND_HEAD_DY = BEAN_HEAD_Y;
/** THE GOLD CROWNED PUFF (fx draws it: ONE bright gold round speech puff with a little round-pointed crown, sparkles; GOLD_R its radius):
 *  shot 3's WEAVE from PAL's mouth through the crowd over their heads to BEAN's screen-right ear (GOLD_PATH: world points, PAL's mouth +
 *  BEAN's ear are prepended / appended live by goldPuffAt); the hook's approach starts GOLD_HOOK_IN from the ear (in front, screen-right). */
export const GOLD_R = 0.09;
export const GOLD_PATH: V3[] = [[6.2, 2.0, -1.0], [5.0, 1.55, -0.05], [3.9, 1.95, -1.3], [2.6, 1.6, -0.2], [1.3, 1.75, 0.6]];
export const GOLD_HOOK_IN: V3 = [0.75, 0.2, 0.3];
/** the blank grey crowd SPEECH PUFFS (fx): radius PUFF_R (a soft round bubble with a little round tail nub, NO squiggles, NO text), born
 *  PUFF_DY above a head and rising PUFF_RISE over its life */
export const PUFF_R = 0.085, PUFF_DY = 0.3, PUFF_RISE = 0.28;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "ROARING" / "100 VOICES" /
 *  "NOT / LISTENING" (top), "BEAN!" (top, PAL's side), "SNAP!" (top), "STILL / LISTENING" / "BORING" (bottom: THE THOUGHT BUBBLE is up top),
 *  THE THOUGHT BUBBLE (THOUGHT_SCR: centre x, y, radius as a fraction of the frame WIDTH; above BEAN's head, its tail dots toward his head),
 *  THE COMMENT BUBBLE (BUBBLE_SCR: centre + text cap; two stacked lines), "TELL ME" + the chevron (TELL_SCR). All clear of faces (BEAN, PAL),
 *  the hook band 0-75 (.125-.36) and the watermark corner (x < .39, y .066-.125); max width .86. FIRST PASS: the cam pass re-checks each. */
export const ROARING_SCR: [number, number, number] = [0.5, 0.2, 0.085];
export const VOICES_SCR: [number, number, number] = [0.5, 0.2, 0.08];
export const NOTLISTEN_SCR: [number, number, number] = [0.5, 0.2, 0.07];
export const BEAN_SCR: [number, number, number] = [0.62, 0.24, 0.09];
export const SNAP_SCR: [number, number, number] = [0.5, 0.2, 0.09];
export const STILL_SCR: [number, number, number] = [0.5, 0.8, 0.065];
export const BORING_SCR: [number, number, number] = [0.5, 0.875, 0.075];
export const THOUGHT_SCR: [number, number, number] = [0.5, 0.27, 0.22];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.21, 0.065];
export const TELL_SCR: [number, number, number] = [0.5, 0.78, 0.065];

// ---------------- anchors (world) ----------------
const Bw = (x: number, y: number, z: number): V3 => at(BEACH, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter;
/** a character's card-plane ANCHOR in shot id (world): BEAN = BEAN_SPOT (every shot; walkAt only slides him along x on that plane), PAL = his
 *  spot in that shot (3: PAL_FAR; 4 + 5: PAL_NEAR; his LIVE base is palAt(t).p: the walk in shot 4, the exit in 5) */
export const seatAt = (who: Sitter, id: number): V3 => { const p = who === "pal" ? (id >= 4 ? PAL_NEAR : PAL_FAR) : BEAN_SPOT; return Bw(p[0], p[1], p[2]); };
/** a character's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Who, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + STAND_HEAD_DY, s[2] + 0.04]; };
/** BEAN's head centre at rest (world, BEAN_SPOT) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** BEAN's ear centre at rest (world; side 1 = his screen-RIGHT ear, -1 = screen-left) */
export const earPt = (side: 1 | -1 = 1): V3 => { const h = beanHeadPt(); return [h[0] + side * EAR_DX, h[1] + EAR_DY, h[2] + 0.03]; };
/** crowd member i's head centre (world) */
export const crowdHeadPt = (i: number): V3 => { const c = CROWD[i]; return Bw(c[0], GROUND_Y + CROWD_HEAD_Y * c[2], c[1]); };
/** lantern i's globe centre (world) / the kiosk's base centre / umbrella i's canopy centre (world) */
export const lanternPt = (i: number): V3 => Bw(...LANTERNS[i]);
export const kioskPt = (): V3 => Bw(...KIOSK_C);
export const umbrellaPt = (i: number): V3 => { const u = UMBRELLAS[i]; return Bw(u[0], SAND_Y + UMB_Y, u[1]); };
/** THE SUN DISC (world) at t: from BEAN's head, bearing SUN_B0 -> SUN_B1 + elevation SUN_EL0 -> SUN_EL1 by sunDipAt(t).k (it sinks onto the
 *  horizon), on the far plane SUN_Z (sets paints it + lightfx its halo + the round sea reflection; the sea plane occludes its lower half) */
export const sunDiscPt = (t = 0): V3 => {
  const h = beanHeadPt(), k = sunDipAt(t).k, bd = SUN_B0 + (SUN_B1 - SUN_B0) * k, el = SUN_EL0 + (SUN_EL1 - SUN_EL0) * k;
  const b = (bd * Math.PI) / 180, dz = BEACH[2] + SUN_Z - h[2], s = dz / Math.sin(b);
  return [h[0] + Math.cos(b) * s, h[1] + Math.abs(s) * Math.tan((el * Math.PI) / 180), BEACH[2] + SUN_Z];
};
/** the sun's round REFLECTION on the sea (world: the point on the sea plane straight below the disc, toward the lens; lightfx) */
export const sunReflectPt = (t = 0): V3 => { const s = sunDiscPt(t); return [s[0] * 0.25, BEACH[1] + SEA_Y + 0.01, BEACH[2] + SUN_Z * 0.25]; };
/** who is IN a shot (drawn; the faces-guard of the overlays): BEAN everywhere, PAL from shot 3 (THE CROWD is set dressing: sets) */
export const inShot = (id: number): Who[] => (id <= 2 ? ["bean"] : ["bean", "pal"]);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the snap (cast skips them there), never near 0 / 797) */
export const BLINKS = [44, 120, 160, 238, 300, 372, 420, 470, 530, 612, 676, 726, 758];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (none during his deadpan 636-691: the unblinking deadpan is the gag) */
export const PAL_BLINKS = [240, 282, 372, 420, 520, 560, 700, 730];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };
/** the HOOK side of THE LOOP: shot 1, or shot 5's tail (f >= 766): true when the hook's loop-wrapped beats apply (w = wrapF(f)) */
const hookSide = (f: number) => { const id = shotAt(f).id; return id === 1 || (id === 5 && f >= 766); };

/** THE STROLL (cast: BEAN's legs + a gentle bob; shots 2 + 3): k (0..1 strolling: short chunky steps, a relaxed bob), ph (0..1 the stride
 *  phase: one step per beat), dx (m: his base's slide along x on his card plane: shot 2 -0.9 -> 0.2 over 90-225; shot 3 -0.45 -> 0, he STOPS
 *  312-320 just before the gold puff lands) */
export const walkAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 2) return { k: 1, ph: cyc(f, 2), dx: -0.9 + 1.1 * clamp01((f - 90) / 135) };
  if (id === 3) return { k: k1(f, [[225, 1], [312, 1], [320, 0]]), ph: cyc(f, 2), dx: f < 318 ? -0.45 + 0.45 * smooth((f - 225) / 93) : 0 };
  return { k: 0, ph: 0, dx: 0 };
};
/** BEAN's live base (world): BEAN_SPOT + the stroll offset */
export const beanBaseAt = (t: number): V3 => { const s = seatAt("bean", 1); return [s[0] + walkAt(t).dx, s[1], s[2]]; };
/** PAL (cast): p (world: his live BASE), walk (0..1 walking: short chunky steps), ph (0..1 the stride phase), face (-1 = facing screen-left
 *  toward BEAN .. 0 = the lens). Route: shot 3 PAL_FAR (the wave) || shot 4 PAL_FAR4 (far in the background, standing) -> walks in 470-636 ->
 *  PAL_NEAR (beside BEAN, deadpan) || shot 5 PAL_NEAR -> walks off screen-RIGHT to PAL_EXIT 774-782 (QA A4: beside BEAN, never behind him; out of frame before the loop glide lands; THE LOOP: frame 0 has no PAL). */
export const palAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  let p: V3 = PAL_FAR, walk = 0, face = 0;
  if (id === 4) {
    const u = clamp01((f - 470) / 166);
    p = mixV(PAL_FAR4, PAL_NEAR, u); walk = f > 466 && f < 640 ? Math.min(1, (f - 466) / 6, (640 - f) / 6) : 0; face = walk > 0 ? -1 : 0;
  } else if (id === 5) {
    // (QA round 2) both faces stay whole until TELL ME has gone (773), then PAL walks off screen-right FAST (774-782, with the push-in)
    const u = smooth((f - 774) / 8);
    p = mixV(PAL_NEAR, PAL_EXIT, u); walk = f > 772 && f < 786 ? Math.min(1, (f - 772) / 2, (786 - f) / 3) : 0; face = walk > 0 ? -1 : 0;
  }
  return { p: Bw(p[0], p[1], p[2]), walk, ph: cyc(f, 2), face };
};
/** PAL's head centre (world, live) */
export const palHeadPt = (t: number): V3 => { const p = palAt(t).p; return [p[0], p[1] + STAND_HEAD_DY, p[2] + 0.04]; };
/** PAL's WAVE (cast; shot 3): k (0..1 the wave pose: his screen-right arm SHORT + BENT, an OPEN four-lobe palm at SHOULDER height splayed
 *  OUTWARD (never above his head; the other arm hangs relaxed) 236-300), rock (-1..1 the palm rocking side to side, loop-safe), call (0..1 the
 *  CALL: a small round "o" mouth, dark fill only, 248-262: "BEAN!") */
export const palWaveAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 3) return { k: 0, rock: 0, call: 0 };
  // (QA A2) a QUICK raise + lower (2 frames each): no lingering sideways in-between
  return { k: k1(f, [[236, 0], [238, 1], [300, 1], [302, 0]]), rock: cycSin(f, 3), call: k1(f, [[247, 0], [250, 1], [258, 1], [262, 0]]) };
};
/** THE GOLD CROWNED PUFF (fx; ONE bright gold round speech puff with a small round-pointed crown + sparkles, NO text): on (0..1 drawn: pops in
 *  at the launch, pops OUT into the ear), p (world centre), s (radius m), spin (rad: a little wobble-roll), trail (0..1 the sparkle trail),
 *  pop (envelope: the round gold POP RING as it lands in the ear). The hook (shots 1 + 5's tail, loop-wrapped): from GOLD_HOOK_IN in front of
 *  BEAN's screen-right ear (w = -21 = frame 776) INTO the ear ON 12 ("just"). Shot 3: launched from PAL's mouth ON 250 ("your"), WEAVING
 *  over the crowd's heads (GOLD_PATH) and INTO the ear ON 324 ("head"). */
export const goldPuffAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, ear = earPt(1);
  const off = { on: 0, p: ear, s: GOLD_R, spin: 0, trail: 0, pop: 0 };
  if (hookSide(f)) {
    const w = wrapF(f), pop = id === 1 ? wob(w, 12, 1, 5) : 0;
    if (w < -21 || w >= 12) return { ...off, pop };
    const u = (w + 21) / 33, e = u * u * (3 - 2 * u) * 0.35 + u * 0.65, bow = 0.12 * Math.sin(Math.PI * u);
    const p: V3 = [ear[0] + GOLD_HOOK_IN[0] * (1 - e), ear[1] + GOLD_HOOK_IN[1] * (1 - e) + bow, ear[2] + GOLD_HOOK_IN[2] * (1 - e)];
    return { on: Math.min(1, (12 - w) / 2), p, s: GOLD_R * (1.15 - 0.3 * u), spin: 0.25 * Math.sin(u * 7), trail: 1, pop };
  }
  if (id === 3) {
    const pop = wob(f, 324, 1, 5);
    if (f < 250 || f >= 324) return { ...off, pop };
    const m = palHeadPt(t), P: V3[] = [[m[0] - 0.12, m[1] + 0.45, m[2] + 0.06], ...GOLD_PATH.map((q) => Bw(q[0], q[1], q[2])), ear];
    const u = clamp01((f - 250) / 74), e = u < 0.5 ? 2 * u * u * 0.8 + u * 0.2 : 1 - (2 * (1 - u) * (1 - u) * 0.8 + (1 - u) * 0.2);
    return { on: Math.min(1, (f - 250) / 4, (324 - f) / 2), p: along3(P, e), s: GOLD_R * (1 + 0.15 * Math.sin(Math.PI * u)), spin: 0.3 * Math.sin(f * 0.35), trail: 1, pop };
  }
  return off;
};
/** THE CROWD'S SPEECH PUFFS (fx; blank grey round puffs over the crowd's heads): k (0..1+ the density: 1 = every member chatting, 1.35 = "a
 *  hundred voices" (a second puff per member)), hush (0..1 the puffs SHRINK + fade for a beat at "your name" 250-262: the audio drops the
 *  crowd bed too), swirl (0..1 THE HOOK's swirl: a few puffs zooming PAST BEAN's head, loop-wrapped), puffs = the live puffs: { i (crowd
 *  member), u (0..1 its life: born at the head, rising, fading out), s (scale) }. Loop-safe (cyc). */
export const crowdPuffsAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, w = wrapF(f);
  const k = id === 1 ? 1 : id === 2 ? k1(f, [[90, 1], [128, 1], [136, 1.35]]) : id === 3 ? 1 : id === 4 ? 0.55 : k1(f, [[691, 0.5], [766, 0.5], [790, 1]]);
  const hush = id === 3 ? k1(f, [[247, 0], [251, 1], [258, 1], [266, 0]]) : 0;
  const swirl = hookSide(f) ? k1(w, [[-26, 0], [-2, 1], [40, 1], [70, 0.25]]) : 0;
  const puffs: { i: number; u: number; s: number }[] = [];
  for (let i = 0; i < CROWD.length; i++) {
    // (QA B3) the ROAR reads: two puffs per voice in shot 2, three at "a hundred voices"
    const n = k > 1.2 ? 3 : id === 2 ? 2 : 1;
    for (let j = 0; j < n; j++) {
      if (hash2(i, 3) > k) continue;
      const u = (cyc(f, 1) + hash2(i, 7) + j / n) % 1;
      puffs.push({ i, u, s: (0.85 + 0.3 * hash2(i, 11)) * (1 - 0.6 * hush) });
    }
  }
  return { k, hush, swirl, puffs };
};
/** NOT LISTENING (fx; shot 2): k (0..1 BEAN's invisible round SHIELD bubble round his head: a faint shimmering round outline 168-225), hit
 *  (envelope: a grey puff BONKS off it: a round flash where it hits + the puff bouncing away), hits = SHIELD_HITS (frames) */
export const SHIELD_HITS = [176, 186, 193, 201, 209, 217];
export const shieldAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 2) return { k: 0, hit: 0, last: -1 };
  let hit = 0, last = -1;
  SHIELD_HITS.forEach((h, i) => { const v = wob(f, h, 1, 4); if (v > hit) { hit = v; last = i; } });
  return { k: k1(f, [[166, 0], [172, 1]]), hit, last };
};
/** BEAN's EARS (cast draws the round ears + their glow; lightfx may add a soft halo): k (0..1 the glow: 1 = bright + glowing, 0.15 = relaxed),
 *  gold (0..1 the glow's colour: soft warm white -> bright GOLD), wiggle (-1..1 the ear twitch / wiggle). Hook (loop-wrapped): glowing,
 *  gold from the puff's landing ON 12; shot 2: relaxed; shot 3: a twitch ON "name" 256, GOLD as the puff lands ON 324; shot 4: soft white
 *  "still listening" 453-486, GOLD as the name gets through 639-668; shot 5: soft, then the loop tail rises into the hook. */
export const earGlowAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (hookSide(f)) { const w = wrapF(f); return { k: k1(w, [[-28, 0.3], [-6, 1], [60, 1], [85, 0.6]]), gold: k1(w, [[10, 0], [13, 1], [45, 1], [80, 0.25]]), wiggle: wob(w, 12, 1, 6) * cycSin(f, 6) }; }
  if (id === 2) return { k: 0.15, gold: 0, wiggle: 0 };
  if (id === 3) return { k: Math.max(0.2, k1(f, [[254, 0.2], [257, 0.7], [266, 0.2]]), k1(f, [[322, 0.2], [324, 1], [360, 1], [380, 0.35]])), gold: k1(f, [[322, 0], [324, 1], [360, 1], [380, 0]]), wiggle: (wob(f, 256, 1, 6) + wob(f, 324, 1, 6)) * cycSin(f, 6) };
  if (id === 4) return { k: Math.max(0.25, k1(f, [[450, 0.25], [455, 0.85], [486, 0.85], [496, 0.25]]), k1(f, [[636, 0.25], [640, 1], [668, 1], [684, 0.3]])), gold: k1(f, [[636, 0], [640, 1], [668, 1], [684, 0]]), wiggle: wob(f, 639, 1, 6) * cycSin(f, 6) };
  return { k: 0.3, gold: 0, wiggle: 0 };
};
/** THE SOUND RINGS (fx: ROUND rings rippling out from BEAN's ears; never bars / lines): k (0..1), u (0..1 the ripple phase: loop-safe, two
 *  rings per cycle), gold (= earGlowAt.gold) */
export const soundRingsAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, g = earGlowAt(t).gold;
  let k = 0;
  if (hookSide(f)) k = k1(wrapF(f), [[-28, 0], [-6, 1], [60, 1], [85, 0]]);
  else if (id === 3) k = k1(f, [[322, 0], [324, 1], [350, 1], [362, 0]]);
  else if (id === 4) k = Math.max(k1(f, [[450, 0], [455, 0.8], [486, 0.8], [496, 0]]), k1(f, [[636, 0], [640, 1], [668, 1], [684, 0]]));
  return { k, u: cyc(f, 2), gold: g };
};
/** THE SNAP (cast + fx; shot 3): k (0..1 the head card's turn to the screen-RIGHT (toward far PAL): whips round 328-332 with a 12 % overshoot,
 *  settles 336, held to the cut 435), body (0..1 the body follows 333-346, half way), snap (envelope ON "snaps" 331: a jolt + the camera
 *  kick), whoosh (0..1 ROUND whoosh puffs swept off the back of his head 329-344) */
export const headSnapAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 3 || f < 327) return { k: 0, body: 0, snap: 0, whoosh: 0 };
  return { k: keys(f, [[328, 0], [332, 1.12], [336, 1]])[0], body: k1(f, [[333, 0], [346, 0.5]]), snap: wob(f, 331, 1, 4), whoosh: k1(f, [[329, 0], [331, 1], [344, 0]]) };
};
/** THE SUN DIP (sets moves THE SUN DISC (sunDiscPt(t)), lightfx its halo + the round sea reflection): k (0 = the disc low over the sea .. 1 =
 *  TOUCHING the horizon, its lower half sunk: we SEE it settle 394-412, ON "Now" 394; back up 768-788 for THE LOOP) */
export const sunDipAt = (t: number) => { const f = t * FPS; return { k: f < 394 ? 0 : f < 768 ? k1(f, [[394, 0], [412, 1]]) : 1 - k1(f, [[768, 0], [788, 1]]) }; };
/** THE LANTERNS (sets the glass; lightfx the glows + warm pools): lanternOn(t, i) = lantern i (0 = the screen-right end) SWITCHES ON at 394 +
 *  1.4 i (a bright 1.7 flash -> 1 in 4 frames: a quick chain along the awning), OFF at 766 + 1.3 (N - 1 - i) (THE LOOP); lanternsAt = { k
 *  (0..1 overall), twinkle (a gentle loop-safe warm twinkle) } */
export const lanternOn = (t: number, i: number) => {
  const f = t * FPS, a = 394 + 1.4 * i, b = 766 + 1.3 * (LANTERN_N - 1 - i);
  return f < a ? 0 : f < b ? k1(f, [[a, 0], [a + 1, 1.7], [a + 4, 1]]) : 1 - k1(f, [[b, 0], [b + 2, 1]]);
};
export const lanternsAt = (t: number) => { const f = t * FPS; const k = f < 394 ? 0 : f < 766 ? k1(f, [[394, 0], [406, 1]]) : 1 - k1(f, [[766, 0], [778, 1]]); return { k, twinkle: 0.5 * cycSin(f, 3) + 0.5 * cycSin(f, 7, 0.3) }; };
/** DUSK (0 golden .. 1 dusk; = the LOOK_RAMPS 394-410 / 768-790): the sky turns a bright peach-lilac, the sea deepens (sets), lightfx + looks
 *  follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 394 ? 0 : f < 768 ? k1(f, [[394, 0], [410, 1]]) : 1 - k1(f, [[768, 0], [790, 1]]); };
/** THE THOUGHT BUBBLE (ov_thought, THOUGHT_SCR; shot 4): k (0..1: pops in 435-441, SETTLED from 441, held to 684, out 684-690), brain (0..1 THE
 *  BRAIN pops in 437-443), sorter (0..1 THE SORTER + THE BIN pop in 439-445) */
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 435 || f >= 691) return { k: 0, brain: 0, sorter: 0 };
  return { k: f < 684 ? keys(f, [[435, 0], [439, 1.1], [441, 1]])[0] : exitK(f, 684, 690), brain: k1(f, [[437, 0], [441, 1.1], [443, 1]]), sorter: k1(f, [[439, 0], [443, 1.1], [445, 1]]) };
};
/** THE BRAIN (ov_thought; a round pink-orange brain blob with folds in a tiny round cap, NO ARMS: it acts with its body): k (= thoughtAt.brain),
 *  focus (0..1 squinting, leaning in, "listening" to the pour 450-546), hop (0..1 the little hop 540-546 before THE BONK), bonk (envelope ON
 *  546: it bonks the machine with its whole round body -> the sieve starts shaking), bounce (0..1 it bounces with the shaking sieve: |sin|),
 *  lean (-1..1: +1 = toward THE BIN as the boring ones bounce in 566-606), smug (0..1 "sorted." 600-636), wow (0..1 big happy sparkly eyes as
 *  THE GOLD PUFF drops through 637-680) */
export const brainAt = (t: number) => {
  const f = t * FPS, T = thoughtAt(t), S = sorterAt(t);
  if (f < 435 || f >= 691) return { k: 0, focus: 0, hop: 0, bonk: 0, bounce: 0, lean: 0, smug: 0, wow: 0 };
  return {
    k: T.brain, focus: k1(f, [[450, 0], [456, 1], [538, 1], [544, 0]]), hop: f >= 540 && f < 546 ? Math.sin((Math.PI * (f - 540)) / 6) : 0, bonk: wob(f, 546, 1, 4),
    bounce: S.shake * Math.abs(cycSin(f, 4)), lean: k1(f, [[566, 0], [572, 1], [600, 1], [608, 0]]), smug: k1(f, [[600, 0], [606, 1], [630, 1], [636, 0]]), wow: k1(f, [[637, 0], [642, 1], [672, 1], [680, 0]]),
  };
};
/** THE SORTER (ov_thought; a big round funnel-sieve machine: a wide round BOWL on top, a round SIEVE DISC, ONE round exit CHUTE = a short fat
 *  rounded CUP (never a tube)): pour (0..1 the stream of small grey speech puffs POURING into the bowl from the bubble's edge 445-608), shake
 *  (0..1 the sieve SHAKING 546-608), rattle (-1..1 the fast loop-safe shake), gold (-1 = no gold puff; 0..1 THE GOLD CROWNED PUFF's trip:
 *  0 = dropping into the bowl top (632), 0.3 = through the sieve (639), 0.83 = at the cup's mouth (652), 1 = sitting in the cup (656-690)),
 *  glow (0..1 the sieve flashing gold as it passes 638-660) */
export const sorterAt = (t: number) => {
  const f = t * FPS;
  if (f < 435 || f >= 691) return { pour: 0, shake: 0, rattle: 0, gold: -1, glow: 0 };
  return {
    pour: k1(f, [[445, 0], [452, 1], [600, 1], [608, 0]]), shake: k1(f, [[546, 0], [549, 1], [602, 1], [608, 0]]), rattle: cycSin(f, SHIVER_MULT),
    gold: f < 632 ? -1 : Math.min(1, (f - 632) / 24), glow: k1(f, [[638, 0], [641, 1], [652, 1], [660, 0]]),
  };
};
/** THE BIN (ov_thought; a round bin with a round lid, a DRAWN trash-can icon on it, no text): k (= thoughtAt.sorter), BOINGS = the frames a
 *  boring grey puff bounces off the sieve and lands in the bin ("boing"), lid (envelope: the lid hops per boing), fill (0..1), clunk
 *  (envelope ON "away" 598: the lid clunks shut) */
export const BOINGS = [570, 575, 580, 584, 588, 592, 596];
export const binAt = (t: number) => {
  const f = t * FPS;
  if (f < 435 || f >= 691) return { k: 0, lid: 0, fill: 0, clunk: 0 };
  let lid = 0;
  for (const b of BOINGS) lid = Math.max(lid, wob(f, b, 1, 4));
  return { k: thoughtAt(t).sorter, lid, fill: k1(f, [[566, 0], [598, 1]]), clunk: wob(f, 598, 1, 5) };
};
/** THE VIP STAMP (ov_thought; a round red-gold "VIP" stamp (the only text in the bubble) slamming onto THE GOLD PUFF as it lands in the cup):
 *  k (0..1: slams in 654-657 from 1.4, SETTLED from 657 ("through" 660), held to 684, out with the bubble), stamp (envelope ON 657: ka-chunk +
 *  a round ring), sparkle (0..1 round sparkles round the gold puff 657-684) */
export const vipAt = (t: number) => {
  const f = t * FPS;
  if (f < 654 || f >= 691) return { k: 0, stamp: 0, sparkle: 0 };
  return { k: f < 684 ? keys(f, [[654, 0], [655.5, 1.4], [657, 1]])[0] : exitK(f, 684, 690), stamp: wob(f, 657, 1, 4), sparkle: k1(f, [[657, 0], [659, 1], [676, 1], [684, 0]]) };
};
/** THE EDGE GLOW (ov_fx; never darkens): flash (0..1 a soft warm GOLD glow flooding in from the frame edges ON THE SNAP 330-342), gold (0..1 a
 *  soft gold edge glow as the name gets through 640-662) */
export const glowAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return { flash: id === 3 ? k1(f, [[330, 0], [332, 1], [334, 1], [342, 0]]) : 0, gold: id === 4 ? k1(f, [[640, 0], [643, 1], [650, 1], [662, 0]]) : 0 };
};
/** LOOK INTO THE LENS (cast): THE QUESTION 691-699 -> held to 766, then back to the hook's screen-right glance by 784 (frame 0 looks at the
 *  gold puff, not the lens) */
export const lookCamAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 5 ? k1(f, [[691, 0], [699, 1], [766, 1], [784, 0]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 5): 0..1: pops in 693-700, SETTLED ON "happened" 701, held to 768, out 768-773. "HAPPENED /
 *  TO YOU?" (stacked) + a DRAWN round ear + gold crown puff icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 691 ? labelFrom(f, 693, WF.happened, 768) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 5): k (0..1: SETTLED ON "Tell" 740 (from 734), held to 768, out 768-773), bob (0..1 a bouncing DOWN
 *  hop from 742: |sin| at ~2.2 Hz; 0 ON 740 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 691 ? labelFrom(f, 734, WF.tell, 768) : 0, bob: f > 742 && f < 773 ? Math.abs(Math.sin(((f - 742) / 13.6) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): wide (0..1 eyes WIDE: the hook (loop-wrapped), the snap), look (-1..1 where his
 *  eyes point: +1 = screen-right (the gold puff in the hook, far PAL after the snap)), calm (0..1 blissfully NOT listening: content closed
 *  arc eyes + a hum smile, the stroll 90-254), twitch (envelope: the ear twitch at "name" 256: one eye pops open), startle (0..1 THE SNAP's
 *  face 328-356: eyes huge, brows up, a small closed "o"), puzzled (0..1 "...who said that?" 350-435: one brow up, a wavy closed mouth),
 *  curious (0..1 shot 4: looking up toward the bubble, a small smile), glow (0..1 the golden happy grin as his ears glow gold 637-684),
 *  sheepish (0..1 the sheepish grin into the lens 693-776), lookCam (= lookCamAt) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, w = wrapF(f), hk = hookSide(f), Hs = headSnapAt(t);
  return {
    wide: hk ? k1(w, [[-20, 0.4], [-4, 1], [40, 1], [70, 0.4]]) : id === 3 ? k1(f, [[326, 0], [329, 1], [380, 1], [395, 0.4]]) : 0,
    look: hk ? k1(w, [[-30, 0.2], [-6, 0.8], [40, 0.8], [70, 0.3]]) : id === 3 ? Math.min(1, Hs.k) : 0,
    calm: id === 2 ? k1(f, [[90, 0.6], [100, 1]]) : id === 3 ? k1(f, [[225, 1], [252, 1], [256, 0.4], [270, 0.8], [318, 0.8], [326, 0]]) : 0,
    twitch: id === 3 ? wob(f, 256, 1, 6) : 0,
    startle: id === 3 ? k1(f, [[328, 0], [331, 1], [345, 1], [356, 0]]) : 0,
    puzzled: id === 3 ? k1(f, [[350, 0], [360, 1]]) : 0,
    curious: id === 4 ? k1(f, [[441, 0], [450, 1], [634, 1], [640, 0]]) : 0,
    glow: id === 4 ? k1(f, [[637, 0], [642, 1], [668, 1], [684, 0.3]]) : 0,
    sheepish: id === 5 ? k1(f, [[693, 0], [700, 1], [760, 1], [776, 0]]) : 0,
    lookCam: lookCamAt(t),
  };
};
/** PAL's face moods (cast): smile (the default friendly smile), call (= palWaveAt.call: the small round "o"), deadpan (0..1 shot 4 636-691:
 *  half-lidded, a flat mouth, beside BEAN), amused (0..1 a small amused smile in the ask 696-766), lookAt (-1..1 eyes toward BEAN = -1) */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, D = id === 4 ? k1(f, [[630, 0], [638, 1], [691, 1]]) : 0;
  return { smile: Math.max(0, 1 - D), call: palWaveAt(t).call, deadpan: D, amused: id === 5 ? k1(f, [[696, 0], [704, 1], [760, 1], [766, 0]]) : 0, lookAt: id === 3 ? -1 : id === 4 ? -0.8 : -0.4 };
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): roaring ("ROARING" ROARING_SCR: ON "roaring" 107, held to 126), voices ("100 VOICES"
 *  VOICES_SCR: ON "hundred" 134, held to 164), notlisten ("NOT / LISTENING" NOTLISTEN_SCR: from 174 (C2stroll lands 172), ON "listening" 184,
 *  held to 212), bean ("BEAN!" BEAN_SCR: ON "your" 250, held to 276: PAL's call), snap ("SNAP!" SNAP_SCR: from 324 (C3snap lands 322), ON
 *  "snaps" 331, held to 352), still ("STILL / LISTENING" STILL_SCR: ON "still" 453, held to 490), boring ("BORING" BORING_SCR: ON "boring" 583,
 *  held to 604). (THE EDGE GLOW = glowAt, THE THOUGHT BUBBLE = thoughtAt / brainAt / sorterAt / binAt / vipAt ("VIP"), THE COMMENT BUBBLE =
 *  bubbleAt, THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return {
    roaring: f >= 90 && f < 225 ? labelAt(f, WF.roaring, 122) : 0,
    voices: f >= 90 && f < 225 ? labelAt(f, WF.hundred, 164) : 0,
    notlisten: f >= 90 && f < 225 ? labelFrom(f, 174, WF.listening, 212) : 0,
    bean: f >= 225 && f < 435 ? labelAt(f, WF.your2, 276) : 0,
    snap: f >= 225 && f < 435 ? labelFrom(f, 324, WF.snaps, 352) : 0,
    still: f >= 435 && f < 691 ? labelAt(f, WF.still, 490) : 0,
    boring: f >= 435 && f < 691 ? labelAt(f, WF.boring, 604) : 0,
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
/** "Callname"'s things. BEAN: a sunny-yellow light LONG-SLEEVED summer shirt (shirt / shirtDk, white cuffs cuff, collar), turquoise knee
 *  shorts (shorts / shortsDk), round white sneakers (shoe / shoeDk / sole), his round EARS (ear / earDk) + their GLOW (earGlow warm white ->
 *  earGold); PAL: a coral long-sleeved shirt (palShirt / palShirtDk), a round straw SUN HAT (hat / hatDk / hatBand), short dark curls (palHair /
 *  palHairDk), khaki knee shorts (palShorts), round shoes (palShoe), the call's "o" (oMouth); THE CROWD (crowdA..F tops, crowdShorts, crowdHat,
 *  crowdSkin); FX: the grey speech puffs (puff / puffDk / puffHi), THE GOLD PUFF (gold / goldDk / goldHi, crown / crownDk), sparkles
 *  (sparkle), the sound rings (ring / ringGold), whoosh puffs (whoosh), the shield (shield). THE BRAIN (brain / brainDk / brainHi, its cap cap /
 *  capDk), THE SORTER (sorter / sorterDk / sorterHi, sieve / sieveDk, cup), THE BIN (bin / binDk / binIcon), THE VIP stamp (vip / vipInk / vipRim),
 *  the thought bubble (thought / thoughtRim), the edge glows (glowGold). THE BOARDWALK: planks (plank / plankDk / plankHi), sand (sand / sandDk),
 *  sea (sea / seaDk / seaHi / foam), the kiosk (kiosk / kioskDk / kioskRoof / kioskIn, awning stripes awningA / awningB), the lanterns
 *  (lanternOff / lanternOn), umbrellas (umbA..D + umbW), balls (ballA..C), clouds (cloudSky), gulls (gull), the sky ends (endSky / endSkyDusk /
 *  haze). OVERLAYS: labels (labelBg / labelInk / labelRim), "ROARING" (roarTag / roarInk), "100 VOICES" (voicesTag / voicesInk), "NOT LISTENING"
 *  (notTag / notInk), "BEAN!" (beanTag / beanInk), "SNAP!" (snapTag / snapInk), "STILL LISTENING" (stillTag / stillInk), "BORING" (boringTag /
 *  boringInk), THE COMMENT BUBBLE (bubbleBg / bubbleInk / bubbleRim, the icon earIcon + goldIcon), THE CHEVRON (chevron / chevronInk). */
export const CN_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#ff4a4a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a", poof: "#fffaf2",
  // BEAN + PAL + THE CROWD
  shirt: "#ffd84a", shirtDk: "#d8a828", cuff: "#ffffff", collar: "#ffe88a", collarDk: "#c89a28", shorts: "#2ab8b0", shortsDk: "#178a88", sock: "#fff4e4",
  shoe: "#f4f8fa", shoeDk: "#9ab0c0", sole: "#ff7a5e", ear: "#ffc8a8", earDk: "#e8987a", earGlow: "#fff4d8", earGold: "#ffd23a",
  palShirt: "#ff7a6a", palShirtDk: "#c84a4a", hat: "#f2d08a", hatDk: "#c8a058", hatBand: "#3a8ad8", palHair: "#2a1e18", palHairDk: "#140e0c",
  palShorts: "#c8b07a", palShoe: "#5a3a28", oMouth: "#4a1a2a",
  crowdA: "#ff6a8a", crowdB: "#5ab8ff", crowdC: "#7ad85a", crowdD: "#b89aff", crowdE: "#ff9a3a", crowdF: "#3ac8b8", crowdShorts: "#4a5a8a", crowdHat: "#f2d08a", crowdSkin: "#ffc8a8",
  eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff",
  // FX
  puff: "#e4e6ee", puffDk: "#b4b8c8", puffHi: "#ffffff", gold: "#ffd23a", goldDk: "#d89a18", goldHi: "#fff4b0", crown: "#ffb81a", crownDk: "#c8800a",
  sparkle: "#fff6c8", ring: "#ffffff", ringGold: "#ffd84a", whoosh: "#f4f0ff", shield: "#bfe4ff", glowGold: "#ffcf5a",
  tear: "#8fd8ff", tearHi: "#ffffff", tearDk: "#3a9ad8", heart: "#ff4a7a", heartHi: "#ffb0c8", heartDk: "#c01a4a",
  brain: "#ffa890", brainDk: "#e0707a", brainHi: "#ffd8c8", cap: "#ff7a3a", capDk: "#c8501a",
  sorter: "#7ac8f0", sorterDk: "#3a88c0", sorterHi: "#c8ecff", sieve: "#f4f0e0", sieveDk: "#b8b09a", cup: "#ff8a5a",
  bin: "#8a9ab0", binDk: "#5a6a80", binIcon: "#ffffff", vip: "#e8303a", vipInk: "#ffffff", vipRim: "#ffd23a",
  thought: "#ffffff", thoughtRim: "#241726",
  // THE BOARDWALK
  plank: "#d8a066", plankDk: "#a8703e", plankHi: "#f0c890", sand: "#f6deb0", sandDk: "#dcbc84", sea: "#3ac8c8", seaDk: "#1a8aa8", seaHi: "#8ae8e0", foam: "#ffffff",
  kiosk: "#fff0dc", kioskDk: "#d8c4a8", kioskRoof: "#ff6a8a", kioskIn: "#7a4a3a", awningA: "#ff5a7a", awningB: "#ffffff",
  lanternOff: "#fff4dc", lanternOn: "#ffd27a", umbA: "#ff5a6a", umbB: "#ffd23a", umbC: "#4ab8ff", umbD: "#7ad85a", umbW: "#ffffff",
  ballA: "#ff4a4a", ballB: "#ffd23a", ballC: "#4ab8ff", cloudSky: "#fff4ec", gull: "#fffaf4", endSky: "#ffc890", endSkyDusk: "#e8a0c0", haze: "#ffd8a8",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", roarTag: "#ff6a4a", roarInk: "#ffffff", voicesTag: "#5ab8ff", voicesInk: "#ffffff",
  notTag: "#b89aff", notInk: "#ffffff", beanTag: "#ffd23a", beanInk: "#2a1c3a", snapTag: "#ff4a7a", snapInk: "#ffffff",
  stillTag: "#3ac8b8", stillInk: "#ffffff", boringTag: "#8a9ab0", boringInk: "#ffffff",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", earIcon: "#ffc8a8", goldIcon: "#ffd23a", chevron: "#ffd23a", chevronInk: "#241726",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = CN_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move lands before its key word. "your name" 24-29 (C1hookTop -> C1hook pushing in 0-30 = THE MOTION FROM FRAME 0), "and you
// heard it" 50-67 (C1hook STILL 30-62) | (the reveal glide 62-82) C1reveal STILL 82-90 || "roaring" 107, "a hundred voices" 130-144 (C2crowd
// STILL 90-150) | (glide 150-172) "not listening to any of them" 180-207 (C2stroll STILL 172-225) || "your name" 250-256, "way over there"
// 284-297 (C3far STILL 225-305) | (glide 305-322) "head snaps around" 324-340 (C3snap STILL 322-350) | (glide 350-378) "Now" 394 (C3dusk STILL
// 378-435: BEAN + the kiosk + its LANTERNS + the sea + THE SUN touching the horizon in frame) || "still listening" 453-486, "sorts" 550, "boring
// ones away" 583-598 (C4meme STILL 435-560) | (slow push-in 560-640) "your name always gets through" 639-660 (C4memeIn STILL 640-691) ||
// "happened to you" 701-714, "tell me below" 740-749 (C5ask STILL 691-768) | THE LOOP glide 768-790 -> C1hookTop STILL 790-797 -> frame 0 (the
// push-in starts). (the watermark corner = plain sky / sea / planks, never the sun, a lantern, a label or a face)
const Bc = (x: number, y: number, z: number): V3 => at(BEACH, x, y, z);
const BZ = BEAN_SPOT[2];
// C1hook (0-62, 790-797): frame 0 + THE LOOP's landing: TIGHT on BEAN's face (eyes wide, ears glowing + rings), room on the screen-right for
// THE GOLD PUFF's approach; the face below HOOK_CLEAR_Y; the camera PUSHES IN 0-30 (C1hookTop -> C1hook)
const C1hookTop = (f: number) => K(f, Bc(0.12, 1.36, BZ + 2.35), Bc(0.12, 1.36, BZ), 44);
const C1hook = (f: number) => K(f, Bc(0.12, 1.36, BZ + 2.05), Bc(0.12, 1.36, BZ), 44);
// C1reveal (82-90): the pull-back: BEAN on the golden boardwalk, the crowd chatting behind, the kiosk, the sea + THE SUN DISC
const C1reveal = (f: number) => K(f, Bc(0.4, 1.35, 5.0), Bc(0.2, 1.25, -1.0), 50);
// C2crowd (90-150): (cam pass) far wide + high from the boardwalk's screen-left end: the whole crowd + its puffs read, BEAN small mid-right; "ROARING" / "100 VOICES" top
const C2crowd = (f: number) => K(f, Bc(-11, 3.4, 4.0), Bc(3.0, 0.7, -1.5), 40);
// C2stroll (172-225): BEAN mid-shot strolling (head + shoulders + room round his head for THE SHIELD + the bouncing puffs); "NOT / LISTENING" top
const C2stroll = (f: number) => K(f, Bc(-0.15, 1.42, 3.7), Bc(-0.15, 1.36, 0.6), 46);
// C3far (225-305): (cam pass) the long view down the boardwalk: BEAN whole (foreground, head ~x .35) + the crowd + PAL whole far away on the
// screen-right (head ~x .76, the waving hand inside .85); "BEAN!" near PAL; RIDE[3] swings 305-322 to C3snap with BEAN kept in frame
const C3far = (f: number) => K(f, Bc(-4.9, 1.65, 3.5), Bc(3.5, 1.2, -0.4), 40);
// C3snap (322-350): close on BEAN (the whole head + the shoulders, room on the screen-right for the whip + the whoosh puffs); "SNAP!" top
const C3snap = (f: number) => K(f, Bc(0.2, 1.38, BZ + 2.1), Bc(0.15, 1.33, BZ), 48);
// C3dusk (378-435): THE TURN's frame: BEAN + the kiosk (screen-left) with its LANTERN string + the sea + THE SUN DISC touching the horizon (the
// cause in frame at 394)
const C3dusk = (f: number) => K(f, Bc(1.3, 1.35, 5.2), Bc(-1.2, 1.65, -3.0), 50);
// C4meme (435-640): THE SORTER: BEAN (head to knees) low in frame + the room ABOVE him for THE THOUGHT BUBBLE; PAL walks in from far in the
// background (screen-right) to beside him; labels at the bottom; the lanterns glowing behind
const C4meme = (f: number) => K(f, Bc(0.45, 1.1, 6.4), Bc(0.45, 1.3, 0.5), 50);
const C4memeIn = (f: number) => K(f, Bc(0.45, 1.12, 6.0), Bc(0.45, 1.3, 0.5), 50);
// C5ask (691-768): BEAN + PAL (both faces whole, mid-frame) looking into the lens, THE COMMENT BUBBLE above the faces, "TELL ME" below them
const C5ask = (f: number) => K(f, Bc(0.47, 1.32, 5.2), Bc(0.47, 1.3, 0.6), 44);
export const CAMS: Record<number, CK[]> = {
  1: [C1hookTop(0), C1hook(30), C1hook(62), C1reveal(82), C1reveal(90)],
  2: [C2crowd(90), C2crowd(150), C2stroll(172), C2stroll(225)],
  3: [C3far(225), C3far(305), C3snap(322), C3snap(350), C3dusk(378), C3dusk(435)],
  4: [C4meme(435), C4meme(560), C4memeIn(640), C4memeIn(691)],
  5: [C5ask(691), C5ask(774), C1hookTop(790), C1hookTop(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). */
export const RIDE: Record<number, Path[]> = {
  // (cam pass) THE SNAP swing C3far -> C3snap through a mid key whose look stays on BEAN (the plain glide swung his face out of frame ~310-320)
  // (QA A4b) the mid key looks along -z past BEAN (the sea behind him, not the crowd)
  3: [{ k: [C3far(305), K(313, Bc(-1.2, 1.5, 3.8), Bc(0.2, 1.3, 0.6), 44), C3snap(322)], rest: [true, true] }],
};
/** camera shakes: [frame, amplitude] (the gold puff lands 324, THE SNAP 331 (the big one), THE BONK 546, THE VIP STAMP 657). Never at the
 *  loop. */
const KICKS: [number, number][] = [[324, 0.0002], [331, 0.02], [546, 0.0002], [657, 0.0003]];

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
// mild lens blur only (backgrounds stay readable; the far crowd + sea soften): [frame, cInf], linearly blended between keys (no pops); equal
// at THE LOOP's ends (797 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.04], [89, 0.04], [90, 0.025], [150, 0.025], [172, 0.035], [224, 0.035], [225, 0.025], [305, 0.025], [322, 0.04], [350, 0.04], [378, 0.03], [434, 0.03], [435, 0.03], [690, 0.03], [691, 0.035], [768, 0.035], [790, 0.04], [TOTAL, 0.04]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
