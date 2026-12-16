// "Brainwash" (YOUR BRAIN WASHES ITSELF: every night, while you sleep, fluid washes the junk of the day out of your brain; in mouse studies
// the gaps between brain cells got about 60 % bigger during sleep so the wash can flow right through; skip sleep and the trash piles up:
// that's the foggy feeling): Bean Stories short, timed to ~/brainwash-short/voice/words.json (69 words, the last word "facts." ends 25.74 s =
// frame 772; voice.wav 25.88 s; the 0.8 s pause is already in the voice before "Now the weird part" ("day." ends 201 -> "Now" 244)). TOTAL
// 807 frames (26.9 s) = the voice + a ~1.1 s loop tail (the FOLLOW sign POOFS, BEAN lies back down, the morning sun slides back to dusk,
// BRAINY ducks into his head and pops back out in its SHOWER CAP with a SPONGE = frame 0). The mix is exactly MIX_SAMPLES = 1291200 samples
// at 48 kHz.
// THE FACT (SCRIPT.md): the glymphatic system: during sleep the interstitial space of the mouse cortex grew ~60 % and cerebrospinal fluid
// flushed metabolic waste (beta-amyloid) out much faster than when awake (Xie L et al., "Sleep drives metabolite clearance from the adult
// brain", Science 342:373-377, 2013). "Skip sleep, the trash piles up" + "the foggy feeling" are the script's plain-language framing.
// ON SCREEN "your brain" is BRAINY (the "Brainfuel" design, cast_bw_brainy.ts): a cute ROUND cartoon brain CHARACTER (a soft LILAC-GREY round
// blob, wider than tall, a few soft squiggle lines on its top half (cute, NEVER anatomical folds), big cute eyes, rosy cheeks, short stubby
// SLEEVED arms with round MITTENS (no thumb bump)). NEVER pink, NEVER anatomical, NEVER a tall capsule. Here it wears a puffy SHOWER CAP
// (a cream-white frilly cap with pastel polka dots) and holds a round SPONGE / a little round BUCKET. In the bedroom it is HAT-SIZED and peeks
// out of THE HEAD DOOR (a round little hatch in the top of BEAN's head, a cream rim + a round lid on a hinge: a cartoon door, never a wound,
// never anatomical); in THE BATH (inside BEAN's head) it is full blob size, sitting in a round tub; in THE CELLS it is tiny and rides a
// rubber-duck float down the wash.
//
// ===================== THE CHANNEL STANDARD (as "Brainfuel" / "Hotel") ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Brainwash.tsx): "YOUR BRAIN / WASHES / ITSELF" ("ITSELF" yellow). White with the
//   thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom
//   edge ~HOOK_BOTTOM), eases out by HOOK_OUT 75. The key word ITSELF punches ON the splash at "bath" 39 (HOOK_PULSE). Frame 0 leaves room for
//   it: BEAN's face, BRAINY's face and the sun disc sit BELOW HOOK_CLEAR_Y in C1hook (never a letter over a face). Captions OFF 0-60 (CAP_OFF).
// 2 SHORT: 26.9 s, 5 shots, 4 cuts (115 under THE BUBBLE WIPE, 291 hard, 515 hard, 598 under THE FOG WIPE), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Every night, your brain takes a bath. Seriously. While you sleep, fluid washes out the junk from your
//   whole day."), building to ONE twist ("Now the weird part. In mouse studies, the gaps between brain cells got about sixty percent bigger
//   during sleep... so the wash can flow right through."), the consequence + peak ("Skip sleep... and the trash piles up. That's the foggy
//   feeling. Your brain literally needs a rinse."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("bath" 39, "Seriously" 68, "fluid washes out the junk" 138-166, "whole
//   day" 183-189, "Now" 244 (THE LAMP CLICK), "mouse studies" 297-306, "gaps between brain cells" 330-356, "sixty percent bigger" 376-397,
//   "flow right through" 468-484, "skip sleep" 515-525, "trash piles up" 554-573, "foggy" 610, "rinse" 685, "Follow" 714): glides >= 18 frames,
//   eased, never a whip, never through a wall / prop / character. Cuts: 115 (THE BUBBLE WIPE: the camera pushes into THE HEAD DOOR 88-115, a
//   soft round sky-blue BUBBLE IRIS with cream bubbles + sparkles (never black) swells from the door 100-106, full cover 106-116, HARD CUT under
//   it at 115, the iris opens 116-121 onto THE BATH), 291 ("In mouse studies": THE CELLS), 515 ("Skip sleep": the bedroom at NIGHT), 598
//   ("That's the foggy feeling": THE FOG WIPE 590-606, a soft grey cartoon fog cloud rolls over the frame (never black), HARD CUT under it,
//   it parts onto THE NEXT MORNING). THE LOOP: 807 flows into 0 (the camera glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BEDROOM "dusk" (frame 0: a LOW warm SUN DISC in the window behind the bed, long warm
//   window patches across the quilt, blue shade, warm haze + motes) -> THE BATH "bath" (a cosy warm tiled bathhouse inside his head: warm
//   round wall lamps, steam haze) -> THE TURN "Now the weird part" (C2lamp STILL, the cause in frame): Brainy presses THE BIG ROUND LAMP
//   BUTTON (chest height, at the tub rim) ON 244: the blue "NIGHT WASH" wall lamps CLICK ON (lampAt) and the water starts to glow + flow
//   (look "bath" -> "wash" 240-252: cool aqua-blue light, rippling caustics, the warm lamps dim) -> THE CELLS "cells" (the same cool night-wash
//   blue, a soft glowing pastel cell garden) -> THE BEDROOM "night" (515-598: blue moonlight through the window, THE MOON DISC in it, the
//   alarm clock's warm little glow) -> THE BEDROOM "morning" (598-770: pale cool-gold morning, the morning SUN DISC high in the window) -> THE
//   LOOP time-lapse 770-800 ("morning" -> "dusk": the disc slides down to its low dusk spot) = frame 0.
// 4 FACES one feeling per line (BEAN asleep + content // Brainy's deadpan "Seriously." // Brainy scrubbing happily as the wash flows //
//   Brainy proud at the lamp // the cells sleepy + snoozing as their gaps grow // Brainy "wheee" on the duck float // BEAN BOLT AWAKE (wide
//   eyes) // Brainy grumpy hurling trash bags // THE MEME // proud FOLLOW -> asleep again = frame 0).
//   THE MEME ONLY at the peak (598-690): "THE FOGGY STARE" (fogAt): THE NEXT MORNING, BEAN sits up in bed behind THE BED TABLE (a little
//   wooden breakfast table standing on the quilt over his lap), a MUG in BOTH hands at CHEST height, a soft GREY CARTOON FOG CLOUD wrapped
//   round his head (fluffy puffs: never smoke, never steam from the mug), BRAINY peeking out of THE HEAD DOOR, drowsy (heavy round eyes,
//   never half-lids that read as drunk), beside it a TINY PILE of round trash bags. BEAN slowly turns to the LENS (612-630): a dead-still
//   deadpan stare, ONE SLOW BLINK (635-651), nothing else moves but the fog's slow drift. "rinse" 685: Brainy tips its little bucket and a
//   sparkly bubbly rinse washes the fog away (rinseAt). NEW vs every earlier short (checked src/videos/*: the buffering stare, the scroll
//   freeze (brainfuel), the grandpa ear flap (ears), the night-guard nod (hotel), the pillow-crease stare (dreams), the bed-head reboot,
//   statue, slow clap, mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck, totally-normal sip, side-eye, proud nightlight).
//   No spiral eyes, no pinprick pupils, no wink, no jaw drop, no record scratch in the meme.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose, CUTE CARTOON EYES; FULL LONG-SLEEVED star PYJAMAS,
// cream cuffs at both wrists); BRAINY (above). THE CELLS: round PASTEL BUBBLE-BLOBS with sleepy cute faces (no tentacles, no branches, no
// strings: round bubbles only). THE MOUSE (ov_mouse card only): a generic cartoon mouse asleep in pyjamas + a night-cap. No logos, brands,
// real people, app or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up; blends included; every arm turn through edge-on uses cast_dm_arm safeTurn + shortest-path wrist blends).
// OPEN palms / fists / MITTENS only. Arms SHORT, BENT, SLEEVED (no long upright tubes with knob tips); ta-da / hello = OPEN-palm mittens at
// SHOULDER height; arms never cross faces; no arm shoulder drawn on a NEARER card (the knob-tube lesson). Hands NEVER at the lower belly, hips
// or crotch; every transition travels at CHEST height or above. NOTHING stick-, knob- or tube-shaped at belly height (THE BED TABLE is a
// little BOX-TABLE: a solid front APRON down to the quilt, NO legs). Held items (the SPONGE, the BUCKET, the MUG, the ALARM CLOCK if ever lifted) only at CHEST / HEAD
// height. BED RULES: full long-sleeved pyjamas; lying, the quilt covers him to the CHEST; both hands ALWAYS ON TOP of the quilt (at chest
// height, or by the pillow / face), NEVER a hand under the quilt; scratching only head / neck / shoulder; sitting up, the quilt at his WAIST,
// both hands on top at chest height or raised. THE BATH: Brainy in a ROUND, WIDE, CLAWLESS tub, FOAM up to its CHEST, a SHORT ROUND FAUCET
// HEAD at the rim only (no spout pipe, no hose), the SHOWER CAP on, both mittens ABOVE the foam, no nudity cues; a generic RUBBER-DUCK toy.
// THE WASH is a gentle BUBBLY BLUE FLOW (wavy sheets + ribbons of water full of round bubbles): NEVER a tube, hose, pipe, cable or straw
// shape, no plumbing anywhere (the junk leaves through a round OUTFLOW ARCH in the wall). No character directly behind another's hips. No tube
// / worm fx. No tongue anywhere (open mouths are dark plum with NO pink lower fill). No nose-picking. No tall pink capsule silhouettes. No
// smoking, no alcohol (the mug is plain cocoa / tea: no steam that reads as smoke; the fog is a CLOUD round his head). Faces are never cropped.
// Signs: the FOLLOW board + pole appear TOGETHER as ONE piece (never a bare pole in a fist). Labels >= 6 % of the frame height and READABLE ON
// their key word ("JUNK" 166, "MOUSE STUDIES" 297-306, "+60%" 376-397, "PILES UP" 563, FOLLOW 714): SETTLED (no scaling, no motion blur) on
// the key-word frame. No partial words on holds. Slates / labels appear only after the camera LANDS, never over a face. Watermark + captions +
// the hook text on (Brainwash.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft feathered
// pools only). No floating box sets (the bedroom + THE BATH are CLOSED rooms with ceilings; THE CELLS is a closed soft "cell garden" dome).
// Every set has a VISIBLE light source (THE SUN DISC in the bedroom window at dusk + morning, THE MOON DISC at night, the bath's wall lamps,
// the cells' glowing wash). No full-black frames.
// World units metres. PLACES (separate world offsets):
//   BEDROOM (0,0,0)     THE BEDROOM (shots 1, 4, 5 = THE LOOP): a cosy generic bedroom (the "Hotel" bed layout): THE BED along the back wall
//                       (-z), BEAN lying in it, his head on the pillow at the screen-LEFT end (one card in the plane z = BEAN_CARD_Z, the
//                       pillow + quilt drawn in it); THE WINDOW in the back wall above the bed's foot half (the sun / moon IN it); THE
//                       NIGHTSTAND left of the headboard with THE ALARM CLOCK; THE BED TABLE on his lap in shot 5.
//   BATH (1000,0,0)     THE BATH (shot 2): Brainy's cosy round tiled bathhouse inside BEAN's head: THE TUB, THE LAMP BUTTON, the round
//                       OUTFLOW ARCH, the warm wall lamps + the blue NIGHT-WASH lamps, a round porthole.
//   CELLS (2000,0,0)    THE CELLS (shot 3): a soft glowing "cell garden": a wall of round pastel cell-blobs in a loose grid, the gaps between
//                       them = the channels the wash flows through.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 807;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1291200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const BEDROOM: V3 = [0, 0, 0];
export const BATH: V3 = [1000, 0, 0];
export const CELLS: V3 = [2000, 0, 0];

/** THE HOOK TEXT (lead overlay, Brainwash.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM (3 lines at HOOK_SIZE @1080). BEAN's face, BRAINY's
 *  face + the sun disc sit below HOOK_CLEAR_Y while it shows (C1hook). ITSELF punches on THE SPLASH at "bath" 39 (HOOK_PULSE). */
export const HOOK_LINES = ["YOUR BRAIN", "WASHES", "*ITSELF*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [39];
/** THE BREATH (frames, [a, b)): the gap after "...from your whole day." (ends 201) before "Now the weird part" (244): the junk is gone, the
 *  camera glides to C2lamp, Brainy reaches for THE LAMP BUTTON (236-244). CAP_OFF = captions hidden 0-60 (the hook text says it). */
export const PAUSE: [number, number] = [201, 244];
export const CAP_OFF: [number, number] = [0, 60];
/** THE LOOP grid: 807 frames = 1291200 samples = 40 beats x 32280 samples EXACTLY. LOOP_N = 20 whole idle cycles per loop (CYC_P = 40.35
 *  frames = 1.345 s: breathing, bubbles, the lamps' twinkle, motes); BEAT_P = CYC_P / 2 = 20.175 frames = 89.22 BPM, 40 beats per loop (frame
 *  0 = a downbeat; beat b at sample b x 32280). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole, or a whole
 *  fraction of LOOP_N like 1 / 20, 1 / 10, 1 / 5, 1 / 4, 1 / 2) or is still at 0 and 807. Frame periods are NOT whole numbers: never use
 *  f % CYC_P. */
export const LOOP_N = 20;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE BEDROOM at DUSK (C1hook STILL 0-88 -> THE PUSH 88-115 (RIDE) into THE HEAD DOOR under THE BUBBLE WIPE 100-121; HARD CUT
  //      115 under it) ----
  every: 0,       // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: dusk, a cosy bedroom, the low warm SUN DISC in the window behind the
                  //   bed; BEAN asleep (a content little smile, both eyes closed U-lids, the quilt to his chest, both fists ON TOP of it);
                  //   THE HEAD DOOR in the top of his head OPEN (doorAt.open 1), BRAINY peeking out (doorAt.peek 1) in its SHOWER CAP with
                  //   a SPONGE held at head height, round BUBBLES floating up out of the door (doorAt.bubbles). Faces + sun below
                  //   HOOK_CLEAR_Y. Motion from frame 1 (bubbles, breathing, Brainy's little scrub)
  night: 10,      //   Brainy scrubs the top of its own head with the sponge (brainyAt.scrub 4-32), humming
  brain: 22,
  bath: 39,       // "TAKES A BATH": Brainy DUNKS back down into the door (splashAt.dunk 33-39) and ON 39 a big BUBBLE SPLASH bursts out of it
                  //   (splashAt.splash: bubbles + round droplets + a soft foam puff; the HOOK_PULSE on ITSELF; a small kick); it bobs back up
                  //   44-56 dripping, cap askew
  seriously: 68,  // "SERIOUSLY.": Brainy, back up in the door, turns to the LENS: a flat deadpan look + one slow nod with the sponge held up
                  //   at head height (brainyAt.deadpan 64-92); BEAN snores on, oblivious
  // THE PUSH 88-115 (C1hook -> C1in, rested start, moving end) into the door; Brainy waves (open mitten, shoulder height) + ducks in 96-104
  // ---- shot 2 THE BATH (HARD CUT 115 under the wipe; C2tub STILL 116-200 -> glide 200-222 -> C2lamp STILL 222-291; "bath" -> "wash") ----
  cut1: 115,
  while: 107,     // (spoken over the wipe) "While you sleep," BRAINY in its round tub (foam to its chest, shower cap on), scrubbing
  sleep: 119,     //   happily; the JUNK of the day bobbing in the water round it (junkAt.on: crumpled paper balls, grey dust bunnies with
                  //   grumpy dot eyes, a sock, a cookie crumb cloud: all ROUND, never sticks)
  fluid: 138,     // "FLUID WASHES OUT THE JUNK": THE WASH: a bubbly blue wave sweeps across the tub + the floor from the faucet side
  washes: 148,    //   (washAt.flow 0 -> 1 over 134-148) and carries the junk off toward the round OUTFLOW ARCH (junkAt.out 148-190); the
  out: 158,       //   "JUNK" label (ov_labels JUNK_SCR: SETTLED exactly 1 from 165, readable ON "junk" 166, held to 196, out 196-202) points
  junk: 166,      //   at the drifting pile; Brainy waves it goodbye (open mitten, shoulder height)
  whole: 183,     // "FROM YOUR WHOLE DAY.": THE DAY REEL: little round day-icons (a sun, a clock face, a lunch plate, a moon) drift out
  day: 189,       //   after the junk in a row (junkAt.day 174-198)
  // THE BREATH 201-244: glide 200-222 to C2lamp (the tub + THE LAMP BUTTON + the wall lamps in frame); Brainy reaches for the button 230-236
  now: 244,       // "NOW THE WEIRD PART.": Brainy's open mitten presses THE BIG ROUND LAMP BUTTON (lampAt.press 236-244, held to 248) and ON
  weird: 253,     //   244 it CLICKS: the blue NIGHT-WASH lamps flick on round the wall (lampAt.on: 0.4 ON 244, overshoot 1.15 at 246, settled 1
  part: 261,      //   by 250), the water glows + ripples (look "bath" -> "wash" 240-252), a soft shimmer; a small kick
  // ---- shot 3 THE CELLS (HARD CUT 291; C3cells STILL 291-420 -> glide 420-444 -> C3flow STILL 444-515; "cells") ----
  cut2: 291,
  in: 291,        // "IN MOUSE STUDIES,": THE MOUSE STUDIES card (ov_mouse MOUSE_SCR: a cream index card, a cute generic mouse asleep in
  mouse: 297,     //   pyjamas + a night-cap with a "z" bubble, the title "MOUSE STUDIES": SETTLED exactly 1 from 296, held to 322, out 322-328)
  studies: 306,   //   over the cell garden (the cells snooze behind it)
  gaps: 330,      // "THE GAPS BETWEEN BRAIN CELLS": the cell-blobs packed TIGHT (gapAt.gap 0), each gives a little "boop" bob as it is named
  between: 338,   //   (gapAt.boop ON 330 / 338 / 348 / 356), sleepy faces closing (gapAt.sleepy 340-364)
  brain2: 348,
  cells: 356,
  got: 364,       // "GOT ABOUT SIXTY PERCENT BIGGER DURING SLEEP...": the cells shrink a little + ease apart: THE GAPS GROW (gapAt.gap 0 -> 1
  sixty: 376,     //   over 364-392 = +60 %), the "+60%" label (ov_labels PCT_SCR: SETTLED exactly 1 from 375, held to 414, out 414-420)
  percent: 386,
  bigger: 397,
  // glide 420-444 (C3flow: closer on one wide channel between the cells) ----
  so: 445,        // "SO THE WASH CAN FLOW RIGHT THROUGH.": the bubbly blue wash pours into the widened channels (throughAt.flow 450-468) and
  wash: 454,      //   BRAINY (tiny, shower cap) rides through on its RUBBER-DUCK FLOAT (throughAt.ride 458-510: enters screen-left, drifts across
  flow: 468,      //   the frame along the channel, "wheee": both mittens up at shoulder height), a splash ON "through" 484 (throughAt.splash)
  right: 477,
  through: 484,
  // ---- shot 4 THE BEDROOM at NIGHT (HARD CUT 515; C4night STILL 515-598; "night") ----
  cut3: 515,
  skip: 515,      // "SKIP SLEEP...": BEAN BOLTS UPRIGHT in bed (awakeAt.sit spring 515-524: the quilt drops to his waist, both hands ON TOP of
  sleep3: 525,    //   it at chest height), eyes WIDE, the ALARM CLOCK on the nightstand ticking loudly (awakeAt.tick on beats), its hands
                  //   whizzing round (awakeAt.clock 520-544)
  and: 545,       // "AND THE TRASH PILES UP.": THE HEAD DOOR pops open (doorAt.open 538-542) and a grumpy BRAINY (no cap) hurls round
  trash: 554,     //   grey TRASH BAGS out of it (trashAt: bags land ON 554 / 560 / 566 / 572 on the quilt at the bed's foot with a thud +
  piles: 563,     //   a dust puff), "PILES UP" stamp (ov_stamp STAMP_SCR: SETTLED exactly 1 from 562, held to 590, out 590-596)
  up: 573,
  // THE FOG WIPE 590-606 (cover 596-600, HARD CUT 598 under it) ----
  // ---- shot 5 THE BEDROOM, THE NEXT MORNING (C5meme STILL 600-772 -> THE LOOP glide 772-800 -> C1hook STILL 800-807; "morning" -> "dusk") ----
  cut4: 598,
  thats: 598,     // "THAT'S THE FOGGY FEELING.": THE MEME "THE FOGGY STARE" 598-690 (fogAt; see the header): BEAN sitting up behind THE BED
  foggy: 610,     //   TABLE, the MUG in both hands at chest height, THE FOG CLOUD round his head (swells ON "foggy" 610: fogAt.puff), Brainy
  feeling: 621,   //   drowsy in the door beside its tiny trash pile; BEAN turns to the LENS 612-630, the dead-still stare 626-690, ONE slow
                  //   blink 635-651 (fogAt.blink)
  your3: 645,     // "YOUR BRAIN LITERALLY NEEDS A RINSE.": Brainy lifts a little round BUCKET at head height (rinseAt.bucket 660-668), TIPS
  rinse: 685,     //   it (678-686) and a sparkly bubbly rinse pours over the fog (682-694): the fog washes away (rinseAt.clear 686-700),
                  //   sparkle ON 690; BEAN blinks once, refreshed (a little smile)
  follow: 714,    // "FOLLOW for more weird body FACTS.": BEAN sets the mug on the bed table (698-704), the FOLLOW sign rises with a sparkle
  facts: 757,     //   (706-712: board + pole ONE piece about his RIGHT fist at chest height, the board above / screen-LEFT of his head,
                  //   SETTLED 1 from 713), a proud grin + a nod (716-736); Brainy cheers (open mittens, shoulder height)
  loop: 760,      // THE LOOP: the sign POOFS (760-768) and so do the bed table + mug (762-770); BEAN lies back down (awakeAt.sit 1 -> 0 over
                  //   768-790), eyes drift shut (asleep by 788); "morning" -> "dusk" 770-800 (the sun disc slides to its low dusk spot);
                  //   Brainy ducks into the door (776-786) and pops back out in its SHOWER CAP with the SPONGE (790-804) = frame 0; the
                  //   camera glides 772-800 back to C1hook
  end: 807,
} as const;

export type Look = "dusk" | "bath" | "wash" | "cells" | "night" | "morning";
export type Place = "bedroom" | "bath" | "cells";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 115, look: "dusk", place: "bedroom", light: "golden" },    // THE BEDROOM at dusk: "Every night your brain takes a bath. Seriously." + THE PUSH + THE BUBBLE WIPE
  { id: 2, a: 115, b: 291, look: "bath", place: "bath", light: "golden" },     // THE BATH (cut under the wipe): "While you sleep ... whole day. Now the weird part."
  { id: 3, a: 291, b: 515, look: "cells", place: "cells", light: "golden" },   // THE CELLS (hard cut): "In mouse studies ... flow right through."
  { id: 4, a: 515, b: 598, look: "night", place: "bedroom", light: "golden" }, // THE BEDROOM at night (hard cut): "Skip sleep... and the trash piles up." + THE FOG WIPE
  { id: 5, a: 598, b: 807, look: "morning", place: "bedroom", light: "golden" }, // THE NEXT MORNING (cut under the fog): THE MEME + "rinse" + FOLLOW + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 115 + 598 are hidden under the wipe overlays) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["bath", "wash", 240, 252, "bath"],          // THE TURN: THE LAMP BUTTON click 244: the blue night-wash lamps on, the water glows
  ["morning", "dusk", 770, 800, "bedroom"],    // THE LOOP time-lapse back to frame 0's dusk
];
/** shots that share another shot's (frozen) sun: every bedroom shot uses the hook's view (one world bearing; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 4: 1, 5: 1 };
export const CUTS = [115, 291, 515, 598];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every bedroom shot (1, 4, 5) */
export const inBedroom = (id: number) => inPlace(id, "bedroom");
/** which 3D layer Brainwash.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 40.35 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 40 per loop: loop-safe) + the
 *  beat index 0..39 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a STAMP that is SETTLED before its key word (QA lesson: no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96
 *  at f0 - 5, a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7) */
export const stampAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
const labelAt = (f: number, key: number, hold: number, out = 6) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : popOut(f, hold, hold + out));

// ---------------- BEAN's BODY CONTRACT (the shared limb / hand kits read these; ONE design, fixed lengths) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_dm_arm dmArm on cast_rl_limb's 3D IK: one
 *  sleeve, one skin tone, one ink weight). In bed he lies / sits in ONE card (cast_bw_bean): the same proportions. */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (the limb kit's span) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
/** the finger-level hand kit's sizes (cast_tn_hand: only FISTS / the FOLLOW GRIP / open palms are used in this short; NEVER a point) */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** (the head kit) the peek-window size of the ruler kit: unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE BEDROOM (local to BEDROOM; shots 1, 4, 5). A cosy, CLOSED, generic bedroom (floor GROUND_Y, x BR_X0..BR_X1, back wall BR_BACK_Z, a
 *  front wall BR_FRONT_Z behind every camera, a flat ceiling BR_CEIL). THE BED against the back wall (BED_X0 (the headboard end, screen-left)
 *  .. BED_X1 along x, BED_Z0 (at the wall) .. BED_Z1 (its front edge), mattress top MATTRESS_Y, headboard top HEADBOARD_Y). BEAN lies in it in
 *  ONE card in the plane z = BEAN_CARD_Z (cast_bw_bean: x = 300 + wx * UM, y = 975 - wy * UM: drawn points ARE world points on that plane):
 *  his head on the pillow at BEAN_HEAD_BED lying, BEAN_SIT_HEAD sitting up; the quilt's top edge QUILT_Y lying (its edge at his chest from
 *  QUILT_EDGE_X), QUILT_SIT_Y sitting (at his waist). THE HEAD DOOR: a round little hatch in his crown, HEAD_DOOR_R (cast draws it IN his
 *  card + gives its world point: cast doorAt... see headDoorAt in cast.ts). THE NIGHTSTAND (NIGHTSTAND_C, NIGHTSTAND_W wide, top
 *  NIGHTSTAND_TOP) left of the headboard, THE ALARM CLOCK on it (CLOCK_C its base centre, CLOCK_R its face radius: a cute round twin-bell
 *  analogue clock, no digits, no text). THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H, the sill top at SILL_Y) in the back wall above the bed's
 *  foot half: the sky + the SUN / MOON discs IN it. THE TRASH PILE (shot 4): the bags land on the quilt at the bed's foot round TRASH_C (each
 *  a round grey bag of radius BAG_R with a tied top knot: round, never a tube). THE BED TABLE (shot 5: BEDTABLE_C its top centre, BEDTABLE_W
 *  x BEDTABLE_D: a little BOX-TABLE, a solid front APRON panel down to the quilt, NO legs), THE MUG's rest spot on it (MUG_REST). The FOLLOW board above
 *  / screen-LEFT of his head (FOLLOW_C). */
export const BR_X0 = -2.6, BR_X1 = 2.6, BR_BACK_Z = -1.5, BR_FRONT_Z = 4.5, BR_CEIL = 2.7;
export const BED_X0 = -1.3, BED_X1 = 1.0, BED_Z0 = BR_BACK_Z + 0.02, BED_Z1 = -0.25, MATTRESS_Y = 0.5, HEADBOARD_Y = 1.05;
export const BEAN_CARD_Z = -0.5;
export const BEAN_HEAD_BED: V3 = [-0.85, 0.76, BEAN_CARD_Z], BEAN_SIT_HEAD: V3 = [-0.6, 1.3, BEAN_CARD_Z];
export const QUILT_EDGE_X = -0.62, QUILT_Y = 0.68, QUILT_SIT_Y = 0.78;
export const HEAD_DOOR_R = 0.1;
export const NIGHTSTAND_C: V3 = [-1.68, GROUND_Y, -1.05], NIGHTSTAND_W = 0.5, NIGHTSTAND_TOP = 0.58;
export const CLOCK_C: V3 = [-1.62, NIGHTSTAND_TOP, -0.95], CLOCK_R = 0.11;
export const WINDOW_C: V3 = [0.3, 1.48, BR_BACK_Z], WINDOW_W = 1.0, WINDOW_H = 0.9;
export const SILL_Y = WINDOW_C[1] - WINDOW_H / 2;
export const TRASH_C: V3 = [0.3, 0.7, -0.72], BAG_R = 0.12;
export const BEDTABLE_C: V3 = [-0.42, 0.86, -0.3], BEDTABLE_W = 0.62, BEDTABLE_D = 0.32;
export const MUG_REST: V3 = [-0.52, BEDTABLE_C[1], -0.3];
export const FOLLOW_C: V3 = [-0.55, 1.97, -0.42], FOLLOW_W = 0.85, FOLLOW_H = 0.3;
/** the bedroom's keys (WORLD bearings, deg; 270 = from -z = through the window behind the bed): the low dusk SUN, the night MOON, the
 *  higher pale MORNING sun */
export const BR_SUN_BEARING = 262, BR_SUN_EL = 4;
export const BR_MOON_BEARING = 274, BR_MOON_EL = 14;
export const BR_MORN_BEARING = 285, BR_MORN_EL = 22;
/** BRAINY in the bedroom: the blob kit's figure scaled by BRAINY_HEAD_SC (~0.36 m tall), standing IN THE HEAD DOOR (cast follows the drawn
 *  head: its soles sit just inside the door rim) */
export const BRAINY_HEAD_SC = 0.36;

/** THE BATH (local to BATH; shot 2): Brainy's cosy ROUND tiled bathhouse inside BEAN's head (the curved wall a circle of radius BH_R round
 *  BH_CENTER, the floor at GROUND_Y, a shallow dome at BH_CEIL; the back of the curve at BH_BACK_Z). Warm cream + mint TILES, a teal tiled
 *  floor, a ring of warm round WALL LAMPS at BH_LAMP_Y (each in its own little cup: no strings, no wires) + the blue NIGHT-WASH lamps between
 *  them (dark until 244). THE TUB (TUB_C its floor centre, TUB_R, rim top TUB_H: ROUND, WIDE, CLAWLESS, a fat rolled rim; FOAM to FOAM_Y = its
 *  chest), THE FAUCET HEAD (FAUCET_C: a SHORT ROUND chrome head sitting ON the rim, no spout pipe, no hose), THE DUCK toy on the rim
 *  (DUCK_C). BRAINY sits in the tub (BRAINY_TUB = its soles, full blob size BLOB_H, chest BLOB_CHEST_Y above its soles). THE LAMP BUTTON
 *  (LAMP_BTN_C its top centre at Brainy's CHEST height, LAMP_BTN_R: a big round push button on a short WIDE round drum at the tub's
 *  screen-right rim: never a stick). THE OUTFLOW ARCH (OUTFLOW_C its floor centre, OUTFLOW_W x OUTFLOW_H) in the back wall: a round tiled
 *  arch at floor level the wash + the junk flow out through (no pipe, no grate bars that read as a cage). THE PORTHOLE (BH_WIN_C, BH_WIN_R)
 *  above it (a cosy dusk sky view). */
export const BH_CENTER: V3 = [0, GROUND_Y, -0.4], BH_R = 2.2, BH_CEIL = 2.95;
export const BH_BACK_Z = BH_CENTER[2] - BH_R;
export const BH_LAMP_Y = 2.15;
export const BLOB_H = 1.0, BLOB_CHEST_Y = 0.6;
export const TUB_C: V3 = [-0.1, GROUND_Y, -0.7], TUB_R = 0.78, TUB_H = 0.58;
export const BRAINY_TUB: V3 = [-0.1, 0.12, -0.75];
/** (cam pass) Brainy's soles sit BATH_LIFT above BRAINY_TUB (cast) so its mouth (soles + 0.47) clears the foam; the foam's top = its
 *  chest (soles + 0.19), below the mouth + the mittens */
export const BATH_LIFT = 0.26;
export const FOAM_Y = BRAINY_TUB[1] + BATH_LIFT + 0.19;
export const FAUCET_C: V3 = [-0.66, TUB_H, -1.05];
export const DUCK_C: V3 = [0.45, TUB_H, -0.12];
export const LAMP_BTN_C: V3 = [0.92, BRAINY_TUB[1] + BLOB_CHEST_Y, -0.55], LAMP_BTN_R = 0.13;
export const OUTFLOW_C: V3 = [0.55, GROUND_Y, BH_BACK_Z + 0.1], OUTFLOW_W = 1.0, OUTFLOW_H = 0.85;
export const BH_WIN_C: V3 = [-0.7, 1.75, BH_BACK_Z + 0.25], BH_WIN_R = 0.42;
/** the bath's keys: the warm wall lamps (from behind / above the tub), then the cool night-wash glow */
export const BH_KEY_BEARING = 75, BH_KEY_EL = 38;

/** THE CELLS (local to CELLS; shot 3): a soft glowing CELL GARDEN: a gently curved WALL of round pastel CELL-BLOBS (CELL_COLS x CELL_ROWS on
 *  a square grid, spacing CELL_D, the first row's centres at CELL_Y0, the grid centred on x = 0 in the plane z = CELL_Z) in front of a dim
 *  cool backdrop dome (closed). Between the cells run straight CHANNELS (the gaps): GAP0 wide at gapAt.gap 0, 1.6 x GAP0 at gap 1 (cellR
 *  gives the cells' radius: they shrink to open the gaps; the centres never move). THE STREAM: the bubbly blue wash runs along the channel
 *  at STREAM_Y (a flat wavy ribbon of water full of round bubbles, in front of the cells' plane by STREAM_DZ: never a tube), Brainy's duck
 *  float rides it along STREAM_PATH (x from -STREAM_X to +STREAM_X). */
export const CELL_COLS = 5, CELL_ROWS = 4, CELL_D = 1.1, CELL_Y0 = 0.55, CELL_Z = -0.6, GAP0 = 0.04;
/** (cam pass) STREAM_DZ 0.5: the stream + Brainy's float run IN FRONT of the cells' round fronts (cellR <= 0.46), never tucked behind a cell */
export const STREAM_Y = CELL_Y0 + CELL_D * 1.5, STREAM_DZ = 0.5, STREAM_X = 2.9;
export const STREAM_PATH: V3[] = [[-STREAM_X, STREAM_Y, CELL_Z + STREAM_DZ], [STREAM_X, STREAM_Y, CELL_Z + STREAM_DZ]];
/** a cell's radius at gap g (0 tight .. 1 = the gaps +60 %) */
export const cellR = (g: number) => ((CELL_D - GAP0) / 2) * (1 - 0.1 * clamp01(g));
/** (QA B1) the cells also DRIFT APART as the gaps grow: the grid spreads about its centre (the stream's channel stays put) */
export const CELL_SPREAD = 0.3;
/** cell (i, j)'s LOCAL centre (column i 0..CELL_COLS-1, row j 0..CELL_ROWS-1) */
export const cellC = (i: number, j: number, g = 0): V3 => { const k = 1 + CELL_SPREAD * clamp01(g); return [(i - (CELL_COLS - 1) / 2) * CELL_D * k, CELL_Y0 + 1.5 * CELL_D + (j - 1.5) * CELL_D * k, CELL_Z]; };
/** BRAINY in the cells: tiny on its duck float */
export const BRAINY_CELL_SC = 0.26;
/** the cells' key: the cool night-wash glow from above-front */
export const CE_KEY_BEARING = 100, CE_KEY_EL = 40;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "JUNK" (ov_labels, beside
 *  the drifting junk), "+60%" (ov_labels, above the widened gaps), THE MOUSE STUDIES card (ov_mouse: its title's cap height; the card sized
 *  round it), "PILES UP" (ov_stamp, screen-right above the trash pile, clear of BEAN's + Brainy's faces). All clear of faces, the hook band 0-75 (.125-.36) and the
 *  watermark corner (cam pass). WIPE_SCR = THE BUBBLE WIPE's start (the head door on screen at 100); FOGWIPE_SCR = THE FOG WIPE's start
 *  (BEAN's head at 590). */
export const JUNK_SCR: [number, number, number] = [0.7, 0.28, 0.075];
export const PCT_SCR: [number, number, number] = [0.5, 0.24, 0.09];
export const MOUSE_SCR: [number, number, number] = [0.5, 0.32, 0.06];
export const STAMP_SCR: [number, number, number] = [0.72, 0.75, 0.065];
export const WIPE_SCR: [number, number] = [0.42, 0.5];
export const FOGWIPE_SCR: [number, number] = [0.4, 0.5];

// ---------------- anchors (world) ----------------
const Br = (x: number, y: number, z: number): V3 => at(BEDROOM, x, y, z);
const Bh = (x: number, y: number, z: number): V3 => at(BATH, x, y, z);
const Ce = (x: number, y: number, z: number): V3 => at(CELLS, x, y, z);
/** BEAN's head centre at rest (world; s = sitting 0..1): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const beanHeadPt = (s = 0): V3 => { const u = clamp01(s); return Br(BEAN_HEAD_BED[0] + (BEAN_SIT_HEAD[0] - BEAN_HEAD_BED[0]) * u, BEAN_HEAD_BED[1] + (BEAN_SIT_HEAD[1] - BEAN_HEAD_BED[1]) * u, BEAN_CARD_Z + 0.04); };
export const clockPt = (): V3 => Br(CLOCK_C[0], CLOCK_C[1] + CLOCK_R + 0.03, CLOCK_C[2]);
export const windowPt = (): V3 => Br(...WINDOW_C);
export const trashPt = (): V3 => Br(...TRASH_C);
export const bedTablePt = (): V3 => Br(...BEDTABLE_C);
export const mugRestPt = (): V3 => Br(...MUG_REST);
export const tubPt = (): V3 => Bh(TUB_C[0], TUB_H, TUB_C[2]);
export const foamPt = (): V3 => Bh(TUB_C[0], FOAM_Y, TUB_C[2]);
export const faucetPt = (): V3 => Bh(...FAUCET_C);
export const buttonPt = (): V3 => Bh(...LAMP_BTN_C);
export const outflowPt = (): V3 => Bh(OUTFLOW_C[0], OUTFLOW_H * 0.45, OUTFLOW_C[2]);
export const cellPt = (i: number, j: number): V3 => { const c = cellC(i, j); return Ce(c[0], c[1], c[2]); };
export const streamPt = (u: number): V3 => { const p = along3(STREAM_PATH, u); return Ce(p[0], p[1], p[2]); };

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS while his eyes are open (peak frames; never ON a key word, none in THE MEME but its ONE slow blink (fogAt.blink),
 *  never near frame 0 / 807: he is asleep there) */
export const BLINKS = [532, 586, 744];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  b = Math.max(b, fogAt(t).blink);
  return { l: b, r: b, any: b };
};
/** BRAINY's blinks (none on key words, none near 0 / 807) */
export const BLOB_BLINKS = [26, 124, 214, 262, 312, 440, 506, 534, 724, 752];
export const blobBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of BLOB_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

/** THE HEAD DOOR (cast draws it in BEAN's card; fx its bubbles): open (0..1 the round lid hinged open: 1 in shot 1; shot 4 shut until it
 *  POPS open 538-542; shot 5 open), peek (0..1 Brainy up out of the door (1 = head + shoulders + both mittens above the rim): shot 1 1, the
 *  dunk 33-39 (-> 0.15), back up 44-56, ducking in under the push 98-106; shot 4 0 until 540, up 540-546; shot 5 1, ducks in 776-786 (0.1)
 *  and pops back up 790-800 = frame 0), bubbles (0..1 the bubbles floating up out of it: 1 at frame 0 + THE LOOP's end, a burst on the splash,
 *  0 in shot 4 (no bath tonight), rising again after the rinse 690-807). THE LOOP: doorAt(807) == doorAt(0). */
export const doorAt = (t: number) => {
  const f = t * FPS;
  if (f >= 115 && f < 515) return { open: 0, peek: 0, bubbles: 0 };
  if (f < 115) return { open: 1, peek: Math.min(k1(f, [[33, 1], [39, 0.15], [44, 0.15], [56, 1]]), 1 - k1(f, [[98, 0], [106, 1]])), bubbles: 1 };
  if (f < 598) return { open: k1(f, [[538, 0], [540, 1.12], [542, 1]]), peek: k1(f, [[540, 0], [546, 1]]), bubbles: 0 };
  return { open: 1, peek: Math.min(1 - k1(f, [[776, 0], [786, 0.9]]) + k1(f, [[790, 0], [800, 0.9]]), 1), bubbles: k1(f, [[690, 0], [740, 1]]) };
};
/** THE SPLASH (shot 1; cast Brainy's dunk + fx the burst): dunk (0..1 Brainy dips into the door 33-39, back up 44-56), splash (envelope ON
 *  "bath" 39: a burst of round bubbles + droplets + a soft foam puff out of the door; HOOK_PULSE; the kick), drip (0..1 it drips + its cap
 *  sits askew 44-80). */
export const splashAt = (t: number) => {
  const f = t * FPS;
  if (f >= 115) return { dunk: 0, splash: 0, drip: 0 };
  return { dunk: k1(f, [[33, 0], [39, 1], [44, 1], [56, 0]]), splash: wob(f, 39, 1, 6), drip: k1(f, [[44, 0], [48, 1], [74, 1], [80, 0]]) };
};
/** THE WASH (shot 2; b draws the water sheet in + round the tub and across the floor to the outflow arch; lightfx its caustics): flow (0..1
 *  the bubbly blue wave sweeping in from the faucet side 134-148, then flowing steadily: 1 to the end of the shot), ph (the ripple / bubble
 *  phase: t-based, shot 2 has cuts both sides), glow (0..1 the water's night-wash glow: 0.25 before the lamp, = lampAt.on after 244). */
export const washAt = (t: number) => {
  const f = t * FPS;
  if (f < 115 || f >= 291) return { flow: 0, ph: t, glow: 0 };
  return { flow: k1(f, [[134, 0], [148, 1]]), ph: t, glow: 0.25 + 0.75 * clamp01(lampAt(t).on) };
};
/** THE JUNK (shot 2; b draws the junk items + the day reel; overlays the label): on (0..1 the junk bobbing in the tub water: 1 from the cut),
 *  out (0..1 swept off toward the OUTFLOW ARCH 148-190: each item i leaves at out * 1.25 - i * 0.05, gone through the arch by 1), day (0..1
 *  THE DAY REEL: round day-icons (a sun, a clock face, a lunch plate, a moon: no text) drift out after the junk 174-198), label ("JUNK"
 *  (ov_labels JUNK_SCR): SETTLED exactly 1 from 165, readable ON "junk" 166, held to 196, out 196-202). */
export const junkAt = (t: number) => {
  const f = t * FPS;
  if (f < 115 || f >= 291) return { on: 0, out: 0, day: 0, label: 0 };
  return { on: 1, out: k1(f, [[148, 0], [190, 1]]), day: k1(f, [[174, 0], [198, 1]]), label: labelAt(f, 166, 196) };
};
/** THE LAMP BUTTON + THE NIGHT-WASH LAMPS (shot 2; b draws the button, a the lamps + their glow, cast Brainy's pressing mitten): press (0..1
 *  Brainy's RIGHT open mitten DOWN on the button at chest height 236-244, held to 248, up by 252), on (the blue lamps: 0 before 244, CLICKS
 *  ON 244: 0.4 on the frame, overshoot 1.15 at 246, settled 1 by 250), click (envelope ON 244: the click + shimmer + the kick). */
export const lampAt = (t: number) => {
  const f = t * FPS;
  if (f < 115 || f >= 291) return { press: 0, on: 0, click: 0 };
  return { press: k1(f, [[236, 0], [242, 1], [248, 1], [252, 0]]), on: f < 244 ? 0 : k1(f, [[244, 0.4], [246, 1.15], [250, 1]]), click: wob(f, 244, 1, 3) };
};
/** THE MOUSE STUDIES card (shot 3; ov_mouse.tsx, MOUSE_SCR): card (scale: pops 290-296, SETTLED exactly 1 from 296 (before "mouse" 297),
 *  held to 322, out 322-328), snore (0..1 the mouse's "z" bubble swelling + shrinking: 2 snores 298-322), z (envelope per snore start). */
export const mouseAt = (t: number) => {
  const f = t * FPS;
  const card = f < 290 || f >= 328 ? 0 : f < 322 ? k1(f, [[290, 0], [294, 1.1], [296, 1]]) : popOut(f, 322, 328);
  const sn = f >= 298 && f < 322 ? Math.sin(Math.PI * (((f - 298) / 12) % 1)) : 0;
  return { card, snore: sn, z: Math.max(wob(f, 298, 1, 4), wob(f, 310, 1, 4)) };
};
/** THE GAPS (shot 3; b draws the cells (cellC / cellR), overlays "+60%"): gap (0 tight .. 1 = the gaps +60 %: 0 until 364, growing 364-392,
 *  held), sleepy (0..1 the cells' faces dozing off 340-364: round closed U-lids, tiny smiles), boop (envelope ON 330 / 338 / 348 / 356: the
 *  cells bob as they are named), pct (the "+60%" label (ov_labels PCT_SCR): SETTLED exactly 1 from 375 (before "sixty" 376), held to 414, out
 *  414-420), snooze (0..1 the cells' slow breathing while asleep). */
export const gapAt = (t: number) => {
  const f = t * FPS;
  if (f < 291 || f >= 515) return { gap: 0, sleepy: 0, boop: 0, pct: 0, snooze: 0 };
  return { gap: k1(f, [[364, 0], [392, 1]]), sleepy: k1(f, [[340, 0], [364, 1]]), boop: Math.max(...[330, 338, 348, 356].map((b) => wob(f, b, 1, 4))),
    pct: labelAt(f, 376, 414), snooze: k1(f, [[356, 0], [370, 1]]) };
};
/** RIGHT THROUGH (shot 3; b draws the stream, cast Brainy on its duck float): flow (0..1 the bubbly blue wash pours into the widened channel
 *  450-468 (from screen-left), then flows), ride (0..1 Brainy + its duck float along STREAM_PATH 458-510 (0 = off screen-left, 1 = off
 *  screen-right; the camera pass keeps it mid-frame ON "through" 484)), splash (envelope ON 484), ph (the ripple phase, t-based). */
export const throughAt = (t: number) => {
  const f = t * FPS;
  if (f < 291 || f >= 515) return { flow: 0, ride: 0, splash: 0, ph: t };
  // (cam pass) the ride whooshes in (458), DRIFTS slowly through mid-frame round "through" 484 (ride 0.5 = x 0: C3flow's centre), whooshes out (510)
  const u = Math.max(-1, Math.min(1, (f - 484) / 26)), ride = 0.5 + 0.5 * (0.15 * u + 0.85 * u * u * u);
  return { flow: k1(f, [[450, 0], [468, 1]]), ride, splash: wob(f, 484, 1, 5), ph: t };
};
/** AWAKE (shots 4 + 5; cast BEAN's sit-up, b the alarm clock): sit (0..1 lying -> sitting up: shot 4 a SPRING 515-524 (the jolt; the quilt
 *  drops to his waist, his hands stay ON TOP of it at chest height); shot 5 sitting; THE LOOP: lies back down 768-790 -> 0 = frame 0), wide
 *  (0..1 BEAN's eyes wide open: shot 4 from 516; shot 5 the meme's stare -> refreshed; shut by 788), clock (the alarm clock's minute-hand
 *  turns (whole turns): whizzing round 520-544 ("skip sleep": the night flies by), still otherwise), tick (envelope ON every beat of shot 4: the
 *  loud tick). */
export const awakeAt = (t: number) => {
  const f = t * FPS;
  if (f < 515) return { sit: 0, wide: 0, clock: 0, tick: 0 };
  if (f < 598) {
    const b = Math.floor((f * LOOP_N * 2) / TOTAL), fb = (b * TOTAL) / (LOOP_N * 2);
    return { sit: Math.min(1.04, spring(f, 515, 0.6, 3)), wide: k1(f, [[516, 0], [519, 1]]), clock: 3 * k1(f, [[520, 0], [544, 1]]), tick: wob(f, fb, 1, 3) };
  }
  return { sit: 1 - k1(f, [[768, 0], [790, 1]]), wide: 1 - k1(f, [[776, 0], [788, 1]]), clock: 3, tick: 0 };
};
/** THE TRASH (shot 4 + the meme's tiny pile; cast the bags + Brainy's throws, fx the thud puffs, ov_stamp the stamp): n (bags landed on the
 *  quilt at TRASH_C so far: 0..4), pile (0..1 = n / 4, eased per landing), drop (0..1 the current bag's arc from the door (0) to the pile (1):
 *  thrown 548 / 554 / 560 / 566, landing 554 / 560 / 566 / 572), thud (envelope ON each landing), stamp ("PILES UP" (ov_stamp STAMP_SCR):
 *  stampAt 563 = SETTLED exactly 1 from 562, held to 590, shrinking away 590-596), tiny (0..1 the meme's TINY pile of 3 small bags beside
 *  Brainy in the door: 1 in shot 5 until it poofs 762-770). */
export const BAG_LANDS = [554, 560, 566, 572];
export const trashAt = (t: number) => {
  const f = t * FPS;
  if (f < 515) return { n: 0, pile: 0, drop: 0, thud: 0, stamp: 0, tiny: 0 };
  if (f >= 598) return { n: 0, pile: 0, drop: 0, thud: 0, stamp: 0, tiny: 1 - k1(f, [[762, 0], [770, 1]]) };
  let n = 0, drop = 0, thud = 0;
  for (const l of BAG_LANDS) { if (f >= l) n++; else if (f >= l - 6) drop = (f - (l - 6)) / 6; thud = Math.max(thud, wob(f, l, 1, 4)); }
  return { n, pile: BAG_LANDS.reduce((s, l) => s + k1(f, [[l, 0], [l + 3, 1]]), 0) / 4, drop, thud, stamp: f >= 596 ? 0 : stampAt(f, 563) * (f < 590 ? 1 : popOut(f, 590, 596)), tiny: 0 };
};
/** THE FOG (THE FOG WIPE + THE MEME "THE FOGGY STARE"; ov_fog draws the wipe, cast / fx the fog cloud round his head, cast BEAN's turn +
 *  blink): wipe (0..1 THE FOG WIPE's cover: rolling in 590-596, full 596-600 (HARD CUT 598 under it), parting 600-606; 0 otherwise), fog (0..1
 *  the grey cartoon FOG CLOUD round his head: 1 from 598, washed away 686-700 (= 1 - rinseAt.clear)), puff (envelope ON "foggy" 610: the cloud
 *  swells + a soft "fwump"), turn (0..1 BEAN's head turns from the mug to the LENS 612-630, held through FOLLOW, back to frame 0's pose as he
 *  lies down 768-790), stare (0..1 the dead-still deadpan stare 626-690: eyes level + round, a flat tiny mouth, nothing moves but breathing +
 *  the fog's drift), blink (0..1 THE ONE SLOW BLINK: closing 635-641, held 641-644, reopening 644-651), drowsy (0..1 Brainy drowsy in the door
 *  598-694: heavy round eyes, a slow sway; perks up with the rinse). */
export const fogAt = (t: number) => {
  const f = t * FPS;
  const wipe = f < 590 || f >= 606 ? 0 : f < 596 ? smooth((f - 590) / 6) : f < 600 ? 1 : 1 - smooth((f - 600) / 6);
  if (f < 598) return { wipe, fog: 0, puff: 0, turn: 0, stare: 0, blink: 0, drowsy: 0 };
  return { wipe, fog: 1 - k1(f, [[686, 0], [700, 1]]), puff: wob(f, 610, 1, 6), turn: k1(f, [[612, 0], [630, 1], [768, 1], [790, 0]]),
    stare: k1(f, [[626, 0], [628, 1], [688, 1], [694, 0]]), blink: lidEnv(f, 641, 6, 3, 7), drowsy: k1(f, [[598, 1], [688, 1], [696, 0]]) };
};
/** THE RINSE (shot 5; cast Brainy's bucket, fx the pour + sparkle): bucket (0..1 Brainy lifts a little round BUCKET at HEAD height 660-668,
 *  held, gone 700-706 (it pops into a sparkle)), tip (0..1 tips it over BEAN's head toward the fog 678-686), pour (0..1 a sparkly bubbly
 *  water ribbon (round bubbles, never a tube) pours down round the fog 682-694), sparkle (envelope ON 690), clear (0..1 the fog washed away
 *  686-700). */
export const rinseAt = (t: number) => {
  const f = t * FPS;
  if (f < 598) return { bucket: 0, tip: 0, pour: 0, sparkle: 0, clear: 0 };
  return { bucket: k1(f, [[660, 0], [668, 1]]) * (1 - k1(f, [[700, 0], [706, 1]])), tip: k1(f, [[678, 0], [686, 1], [694, 1], [700, 0]]),
    pour: k1(f, [[682, 0], [686, 1], [690, 1], [694, 0]]), sparkle: wob(f, 690, 1, 6), clear: k1(f, [[686, 0], [700, 1]]) };
};
/** FOLLOW + THE LOOP (shot 5; cast BEAN's mug + sign, b the bed table): mug (0..1 the MUG in BOTH hands at CHEST height: 1 from 598, set
 *  down on the bed table 698-704), table (0..1 THE BED TABLE (+ the mug on it once set down): 1 in shot 5, POOFS 762-770), sign (0..1.08 the
 *  FOLLOW sign rises 706-712 (board + pole ONE piece scaling about his RIGHT fist at CHEST height; the board above / screen-LEFT of his head at
 *  FOLLOW_C); SETTLED 1 from 713; shrinking in the poof 760-768), sparkle (envelope ON 706), grin (0..1 a proud grin 714-756), nod (-1..1 a
 *  little nod 720-736), poof (0..1 760-768), cheer (0..1 Brainy's open mittens up at SHOULDER height 716-752). */
export const followAt = (t: number) => {
  const f = t * FPS;
  const Z = { mug: 0, table: 0, sign: 0, sparkle: 0, grin: 0, nod: 0, poof: 0, cheer: 0 };
  if (f < 598) return Z;
  const poof = k1(f, [[760, 0], [768, 1]]);
  return { mug: 1 - k1(f, [[698, 0], [704, 1]]), table: 1 - k1(f, [[762, 0], [766, 1]]),
    sign: f < 706 || f >= 768 ? 0 : k1(f, [[708, 0], [711, 1.08], [713, 1]]) * (1 - poof), sparkle: wob(f, 711, 1, 5),
    grin: k1(f, [[709, 0], [712, 1], [758, 1], [761, 0]]), nod: f > 720 && f < 736 ? Math.sin(((f - 720) / 16) * Math.PI * 2) * 0.5 : 0, poof,
    cheer: k1(f, [[716, 0], [722, 1], [746, 1], [752, 0]]) };
};
/** THE SKY (bedroom; sets paints the discs in the window, looks / lightfx the light): up (0..1 the dusk SUN DISC low above the sill: 1 in
 *  shot 1 + at THE LOOP's end), moon (0..1 THE MOON DISC in the window: shot 4), morn (0..1 the higher pale MORNING sun disc: shot 5 1 until
 *  770, sliding down to the dusk spot 770-800 (morn 1 -> 0, up 0 -> 1)). THE LOOP: sunAt(807) == sunAt(0). */
export const sunAt = (t: number) => {
  const f = t * FPS;
  if (f < 115) return { up: 1, moon: 0, morn: 0 };
  if (f < 598) return { up: 0, moon: f >= 515 ? 1 : 0, morn: 0 };
  const m = k1(f, [[770, 0], [800, 1]]);
  return { up: m, moon: 0, morn: 1 - m };
};
/** BRAINY's state (cast; every shot): cap (0..1 the SHOWER CAP on: shots 1-3 + from 790 (it pops back up wearing it = frame 0); off in shot 4
 *  (grumpy, no bath) + the meme), sponge (0..1 the SPONGE in its RIGHT mitten at HEAD height: shot 1 (to 96), shot 2 until the lamp press 230,
 *  from 790), scrub (-1..1 a little scrub of its own head / cheek: shot 1 4-32, shot 2 120-136; loop-safe at 0 and 807: 0 there), deadpan
 *  (0..1 "Seriously." 64-92: turns to the lens, a flat look + one slow nod), wave (0..1 open mitten wave at shoulder height: the junk goodbye
 *  170-196, the push 92-102), wheee (0..1 the duck-float ride's joy: both mittens up at shoulder height 470-500), throw (0..1 the current
 *  throw's wind-up -> release: grumpy, both mittens round the bag at head height, out of the door 548-572), grumpy (0..1 shot 4 540-598),
 *  drowsy (= fogAt.drowsy), cheer (= followAt.cheer). */
export const brainyAt = (t: number) => {
  const f = t * FPS;
  const cap = f < 515 ? 1 : f < 598 ? 0 : k1(f, [[786, 0], [788, 1]]);
  const sponge = f < 115 ? 1 - k1(f, [[94, 0], [100, 1]]) : f < 291 ? 1 - k1(f, [[226, 0], [232, 1]]) : f < 598 ? 0 : k1(f, [[786, 0], [788, 1]]);
  const scrub = f < 115 ? Math.sin(Math.PI * clamp01((f - 4) / 28)) * Math.sin(((f - 4) / 7) * Math.PI * 2)
    : f < 291 ? Math.sin(Math.PI * clamp01((f - 120) / 16)) * Math.sin(((f - 120) / 7) * Math.PI * 2) : 0;
  let throwK = 0;
  if (f >= 515 && f < 598) for (const l of BAG_LANDS) if (f >= l - 12 && f < l - 4) throwK = (f - (l - 12)) / 8;
  return { cap, sponge, scrub, deadpan: f < 115 ? k1(f, [[60, 0], [66, 1], [88, 1], [94, 0]]) : 0,
    wave: f < 115 ? k1(f, [[92, 0], [96, 1], [100, 1], [104, 0]]) : f < 291 ? k1(f, [[170, 0], [176, 1], [190, 1], [196, 0]]) : 0,
    wheee: f >= 291 && f < 515 ? k1(f, [[468, 0], [474, 1], [496, 1], [502, 0]]) : 0, throw: throwK,
    grumpy: f >= 515 && f < 598 ? k1(f, [[540, 0], [546, 1]]) : 0, drowsy: fogAt(t).drowsy, cheer: followAt(t).cheer };
};
/** BRAINY's soles (world) in the places where the story pins it: THE BATH = in the tub (BRAINY_TUB), THE CELLS = on its duck float on the
 *  stream; null in the bedroom (cast follows BEAN's drawn head door) */
export const brainySoles = (id: number, t: number): V3 | null => {
  const p = SHOTS[id - 1].place;
  if (p === "bath") return Bh(...BRAINY_TUB);
  if (p === "cells") return streamPt(throughAt(t).ride);
  return null;
};
/** BRAINY's size (figure scale): hat-sized in the bedroom, full in the bath, tiny in the cells */
export const brainyScale = (id: number) => { const p = SHOTS[id - 1].place; return p === "bath" ? 1 : p === "cells" ? BRAINY_CELL_SC : BRAINY_HEAD_SC; };
/** THE BUBBLE WIPE (ov_wipe.tsx overlay, global frame; the hard cut 115 happens under full cover): grow (0..1 a soft round SKY-BLUE BUBBLE
 *  IRIS (cream bubbles, sparkles, a soft glowing rim; never black) swells from the head door (x0, y0 = WIPE_SCR) to cover the whole frame
 *  100-106), cover (0..1: 1 over 106-116), open (0..1 the iris opens from the centre 116-121, revealing THE BATH), spin (rad: the bubbles'
 *  slow swirl). Outside 100-121: nothing. */
export const wipeAt = (f: number) => {
  const on = f >= 100 && f < 121, grow = smooth((f - 100) / 6), open = smooth((f - 116) / 5);
  return { on, grow: on ? grow : 0, open: on ? open : 0, cover: !on ? 0 : f < 106 ? grow : f < 116 ? 1 : 1 - open, spin: (f - 100) * 0.06, x0: WIPE_SCR[0], y0: WIPE_SCR[1] };
};
/** THE OVERLAY LABELS (ov_labels.tsx / ov_mouse.tsx / ov_stamp.tsx; global frame): junk ("JUNK" JUNK_SCR), pct ("+60%" PCT_SCR), mouse (THE
 *  MOUSE STUDIES card MOUSE_SCR), stamp ("PILES UP" STAMP_SCR) */
export const labelsAt = (t: number) => ({ junk: junkAt(t).label, pct: gapAt(t).pct, mouse: mouseAt(t).card, stamp: trashAt(t).stamp });
/** BEAN's face moods per line (cast; bedroom shots; one feeling per line): asleep (0..1 eyes shut, a content little smile: shot 1; shot 5
 *  from 788), wide (= awakeAt.wide in shot 4: the jolt, then alarmed), stare (= fogAt.stare), refreshed (0..1 after the rinse 694-714: a
 *  little smile, bright eyes), grin (= followAt.grin). */
export const beanMoodAt = (t: number) => {
  const f = t * FPS;
  const asleep = f < 515 ? 1 : f < 598 ? 0 : k1(f, [[776, 0], [788, 1]]);
  return { asleep, wide: f >= 515 && f < 598 ? awakeAt(t).wide : 0, stare: fogAt(t).stare, refreshed: f >= 598 ? k1(f, [[694, 0], [700, 1], [710, 1], [714, 0]]) : 0, grin: followAt(t).grin };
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
/** "Brainwash"'s things. BEAN: FULL periwinkle star PYJAMAS (pj / pjDk / pjStar, cream cuffs pjCuff) under a puffy honey QUILT (quilt /
 *  quiltDk, patchwork squares quiltB / quiltC, piping quiltEdge) on a big white PILLOW (pillow / pillowDk); his MUG (mug / mugDk, cocoa);
 *  THE HEAD DOOR (door cream / doorDk, its rim doorRim, the dark inside doorIn: deep lilac, never red). BRAINY: soft LILAC-GREY (brainy /
 *  brainyDk, squiggles brainySq: NEVER pink), THE SHOWER CAP (cap cream / capDk, polka dots capDot), THE SPONGE (sponge / spongeDk, its
 *  pores), THE BUCKET (bucket / bucketDk, bucketRim), THE DUCK FLOAT + DUCK TOY (duck / duckDk / duckBeak). THE BEDROOM: soft periwinkle walls
 *  (bedWall / bedWallDk) + a star wallpaper dot (wallStar), a honey wood floor (bedFloor / bedFloorDk), a round rug (rugBd), the bed + headboard
 *  (bedWood / bedWoodDk, mattress), the sage nightstand (stand / standDk), THE ALARM CLOCK (alarm / alarmDk / alarmFace / alarmHand, bells bell
 *  / bellDk), the window frame (winFrame), curtains (curtain / curtainDk), the dusk sky (duskSky / duskSkyLow / sunset), the night sky
 *  (nightSky / nightSkyLow / moon / moonGlow / star), the morning sky (mornSky / mornSkyLow / mornSun), far roofs (roof). THE BED TABLE
 *  (table / tableDk). THE TRASH BAGS (bag / bagDk / bagTie). THE FOG (fog / fogDk / fogHi: soft greys). THE BATH: cream + mint tiles (tile /
 *  tileB / tileDk / grout), a teal tiled floor (bhFloor / bhFloorDk), THE TUB (tub / tubDk / tubRim), FOAM (foam / foamDk), THE WATER (water
 *  / waterDk / waterHi / waterGlow), THE FAUCET HEAD (chrome / chromeDk), the warm wall lamps (warmLamp / warmGlow), the NIGHT-WASH lamps
 *  (nightLamp / nightGlow), THE LAMP BUTTON (button / buttonLit / buttonDk / buttonBase), THE OUTFLOW ARCH (arch / archDk), THE JUNK
 *  (junkPaper / junkDust / junkDustDk / junkSock / junkCrumb), THE DAY REEL icons (daySun / dayClock / dayPlate / dayMoon). THE CELLS: pastel
 *  cell-blobs (cellA..cellE + cellDk), the backdrop (ceBack / ceBackDk). OVERLAYS: the labels (labelBg / labelInk / labelRim), "+60%" (pctBg /
 *  pctInk), THE MOUSE CARD (cardBg / cardInk / cardRim, mouse / mouseDk / mouseEar / mousePj / mouseCap), THE STAMP (stampRed / stampInk),
 *  THE BUBBLE WIPE (wipeA sky-blue / wipeB / wipeBubble / wipeRim), THE FOG WIPE (fogWipe / fogWipeDk). FX: bubbles (bubble / bubbleRim /
 *  bubbleShine), sparkles, droplets (drop), dust puffs (puff). The FOLLOW sign = the pink pill. */
export const BW_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", poof: "#ffffff", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a",
  // BEAN in bed
  pj: "#8aa4ec", pjDk: "#5a74c4", pjStar: "#fff4c8", pjCuff: "#fff4e4", pillow: "#fffaf2", pillowDk: "#d8d0e4",
  quilt: "#ffcf5a", quiltDk: "#d89a2a", quiltB: "#ff8a8a", quiltC: "#5ac8b8", quiltEdge: "#fff4e4",
  mug: "#5ac8b8", mugDk: "#3a988a", cocoa: "#7a4a2a", door: "#fff0dc", doorDk: "#d8c0a0", doorRim: "#e8b84a", doorIn: "#4a3a6a",
  // BRAINY
  brainy: "#c8bee0", brainyDk: "#9a8cbc", brainySq: "#8a7aac", bib: "#fff4dc",
  cap: "#fffaf6", capDk: "#d8d0e0", capDot: "#8ad0f0", sponge: "#ffd84a", spongeDk: "#e0a81a",
  bucket: "#5aa8e8", bucketDk: "#3a78b8", bucketRim: "#e8f4ff", duck: "#ffd83a", duckDk: "#e0a81a", duckBeak: "#ff8a2a",
  // THE BEDROOM
  bedWall: "#a8b4e8", bedWallDk: "#7a84c0", wallStar: "#fff4c8", bedFloor: "#c8945a", bedFloorDk: "#94643a", rugBd: "#7ac0d8",
  bedWood: "#d8a060", bedWoodDk: "#a06a30", mattress: "#f4ecf8", stand: "#8ac0a0", standDk: "#5a9070",
  alarm: "#e8403a", alarmDk: "#a8202a", alarmFace: "#fff8ec", alarmHand: "#241726", bell: "#e8b84a", bellDk: "#a8782a",
  winFrame: "#fff4e4", curtain: "#f2a0b8", curtainDk: "#c07090", duskSky: "#ff9a6a", duskSkyLow: "#ffc890", sunset: "#ffb050",
  nightSky: "#2a3a7a", nightSkyLow: "#4a5aa8", moon: "#fff6d8", moonGlow: "#e8f0ff", mornSky: "#a8d8ff", mornSkyLow: "#fff0c8", mornSun: "#fff4b0",
  roof: "#4a3a6a", table: "#d8a060", tableDk: "#a06a30", bag: "#5a6070", bagDk: "#3a3e4a", bagTie: "#ffd23a",
  fog: "#c8c8d4", fogDk: "#9a9aa8", fogHi: "#f0f0f6",
  // THE BATH
  tile: "#fff4e4", tileB: "#bfe8d8", tileDk: "#d8c8b0", grout: "#e8dccc", bhFloor: "#3aa8a8", bhFloorDk: "#24787a",
  tub: "#fffaf2", tubDk: "#d8d0e4", tubRim: "#ffffff", foam: "#ffffff", foamDk: "#d8e4f4",
  water: "#7ad0ff", waterDk: "#3a8ad8", waterHi: "#e0f6ff", waterGlow: "#8af0ff", chrome: "#e0e8f0", chromeDk: "#8a98a8",
  warmLamp: "#ffe0a0", warmGlow: "#ffd27a", nightLamp: "#7ae0ff", nightGlow: "#3ab8ff",
  button: "#3a8aff", buttonLit: "#8af0ff", buttonDk: "#1a4aa8", buttonBase: "#fff4e4", arch: "#bfe8d8", archDk: "#2a5a6a",
  junkPaper: "#f4f0e8", junkDust: "#a8a0b0", junkDustDk: "#787088", junkSock: "#ff8a5a", junkCrumb: "#c8904a",
  daySun: "#ffd23a", dayClock: "#fff8ec", dayPlate: "#ffffff", dayMoon: "#fff6d8",
  // THE CELLS
  cellA: "#ffc8dc", cellB: "#c8e8ff", cellC: "#d8f4c8", cellD: "#fff0b8", cellE: "#e0d0ff", cellDk: "#8a7aac", ceBack: "#1e2a5a", ceBackDk: "#141c40",
  // OVERLAYS + FX
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", pctBg: "#7ae0ff", pctInk: "#1a2a4a",
  cardBg: "#fff8ec", cardInk: "#2a1c3a", cardRim: "#3a8aff", mouse: "#c8c0d0", mouseDk: "#8a8298", mouseEar: "#ffb8c8", mousePj: "#8aa4ec", mouseCap: "#4a6ad8",
  wipeA: "#8ad0f0", wipeB: "#c8ecff", wipeBubble: "#ffffff", wipeRim: "#fff8ec", fogWipe: "#d8d8e2", fogWipeDk: "#a8a8b8",
  bubble: "#f0faff", bubbleRim: "#8ad0f0", bubbleShine: "#ffffff", drop: "#8ad0f0", puff: "#e8e4ec",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = BW_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (THE PUSH 88-115 into the head door is a travel that ends under
// THE BUBBLE WIPE). Key words: bath 39, Seriously 68 (C1hook STILL 0-88) | fluid 138 .. junk 166, whole day 183-189 (C2tub STILL 116-200) |
// (glide 200-222) Now 244 (C2lamp STILL) | mouse studies 297-306, gaps .. cells 330-356, sixty percent bigger 376-397 (C3cells STILL
// 291-420) | (glide 420-444) flow right through 468-484 (C3flow STILL) | skip sleep 515-525, trash piles up 554-573 (C4night STILL) | foggy
// 610, rinse 685, Follow 714 (C5meme STILL 598-772) | THE LOOP glide 772-800 -> C1hook -> frame 0.
// ---- shots 1, 4, 5: THE BEDROOM (the watermark corner: plain wall / ceiling; never the window, the sun, a label there) ----
// C1hook (0-88, 800-807): frame 0 + THE LOOP's landing: BEAN asleep in bed (face whole), Brainy peeking from THE HEAD DOOR, the window's low
// SUN DISC screen-right; every face + the sun below HOOK_CLEAR_Y.
const C1hook = (f: number, d = 0) => K(f, Br(-1.5, 1.3, 1.5 - 0.0003 * d), Br(-0.62, 1.02, -0.9), 50);
// C1in (115): THE PUSH's end (under the wipe): close into the door on his crown
const C1in = (f: number) => K(f, Br(BEAN_HEAD_BED[0] - 0.05, BEAN_HEAD_BED[1] + 0.32, 0.25), Br(BEAN_HEAD_BED[0] - 0.12, BEAN_HEAD_BED[1] + 0.14, BEAN_CARD_Z), 46);
// C4night (515-598): BEAN sitting bolt upright (face whole), the nightstand + ALARM CLOCK screen-left, the trash pile on the quilt at the
// bed's foot screen-right, the window with THE MOON; the stamp above the pile
const C4night = (f: number, d = 0) => K(f, Br(-0.5, 1.45, 2.6 - 0.0003 * d), Br(-0.35, 1.0, -0.8), 54); // (QA B5) tighter: BEAN + the pile read bigger
// C5meme (598-772): BEAN chest-up behind the bed table (the mug at chest height, the fog round his head, Brainy + its tiny pile in the door),
// then the FOLLOW board above / screen-left of his head (whole, >= 6 %)
const C5meme = (f: number, d = 0) => K(f, Br(-1.0, 1.45, 2.4 - 0.0003 * d), Br(-0.4, 1.45, -0.5), 50);
// ---- shot 2: THE BATH (looking toward -z at the tub, the outflow arch + the porthole; the watermark corner = plain tiled wall / dome) ----
// C2tub (116-200): Brainy in the tub (face whole), the junk bobbing, THE OUTFLOW ARCH in frame (the junk's exit), "JUNK" (JUNK_SCR)
const C2tub = (f: number, d = 0) => K(f, Bh(0.9, 1.9, 3.3 - 0.0003 * d), Bh(0.2, 1.0, -1.0), 50);
// C2lamp (222-291): the tub + THE LAMP BUTTON + the wall lamps (the cause + effect of THE TURN in one frame)
const C2lamp = (f: number, d = 0) => K(f, Bh(1.2, 1.75, 2.9 - 0.0003 * d), Bh(0.35, 1.15, -1.0), 52);
// ---- shot 3: THE CELLS ----
// C3cells (291-420): the cell garden (several whole cells + their gaps), the MOUSE STUDIES card (MOUSE_SCR) + "+60%" (PCT_SCR) clear of the
// cells' faces
const C3cells = (f: number, d = 0) => K(f, Ce(0.55, 4.45, 5.0 - 0.0003 * d), Ce(0.55, 4.45, CELL_Z), 50);
// C3flow (444-515): closer on the channel at STREAM_Y: the stream + Brainy's duck float crossing (mid-frame ON "through" 484)
const C3flow = (f: number, d = 0) => K(f, Ce(0, STREAM_Y + 0.18, CELL_Z + STREAM_DZ + 1.5 - 0.0003 * d), Ce(0, STREAM_Y + 0.12, CELL_Z + STREAM_DZ), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(88, 88), C1in(115)],
  2: [C2tub(115), C2tub(200, 88), C2lamp(222), C2lamp(291, 69)],
  3: [C3cells(291), C3cells(420, 129), C3flow(444), C3flow(515, 71)],
  4: [C4night(515), C4night(598, 83)],
  5: [C5meme(598), C5meme(772, 174), C1hook(800), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1: THE PUSH into the head door
 *  (rested start, moving end, under THE BUBBLE WIPE). */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1hook(88, 88), C1in(115)], rest: [true, false] }],
};
/** camera shakes: [frame, amplitude] (THE SPLASH 39, THE LAMP click 244). Never at the loop. */
const KICKS: [number, number][] = [[39, 0.0003], [244, 0.0004]];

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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends
// (807 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [88, 0.035], [114, 0.045], [115, 0.03], [200, 0.03], [222, 0.035], [290, 0.035], [291, 0.03], [420, 0.03],
  [444, 0.04], [514, 0.04], [515, 0.035], [597, 0.035], [598, 0.045], [772, 0.045], [800, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
