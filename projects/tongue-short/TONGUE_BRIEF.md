# "Tongue" (THE WORD IS RIGHT THERE: the TIP-OF-THE-TONGUE feeling. You KNOW the word, it starts with a B, it has two syllables... and it's gone. Your face scrunches, you stare at the ceiling, nothing. THE TWIST: your brain FOUND THE MEANING, it just LOST THE SOUND; and the moment you give up, it pops right back. Ends with "What word did you lose today? Tell me below." (Brown & McNeill 1966, J. Verbal Learning & Verbal Behavior; Schwartz 2002; Burke et al. 1991)): build brief (shared by all agents)

Comp **TongueShort** (src/videos/tongue, Tongue.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 697 frames =
23.233 s**, mix **exactly 1115200 samples @ 48 kHz**. Voice /home/user/tongue-short/voice/{voice.wav, words.json} (22.21 s, mono; the 0.8 s
pause is already in it: "Nothing." ends 329, "Now" 375; **ignore every *_raw file**). Output /home/user/tongue-short/lost_word_2k.mp4 via
**out/runtongue.sh** (chunks out/chunks_tongue, seams on the cuts 0 / 220 / 340 / 586 / 697).

**THE FORMAT (after "Eyetwitch", "Lemon" + "Step"; it must NOT look like the cafe, the market, the stairway, nor "Knuckle"'s public
library with reading tables):** a NEW place (a cozy old BOOKSHOP READING NOOK at late afternoon: tall wooden shelves with chunky
round-cornered books (BLANK spines: stripes / dots only, NO text), a rolling ladder, a big ROUND-ARCHED WINDOW in the back wall with THE LOW
SUN DISC over the rooftops outside, a round rug, a squashy armchair, a round potted plant, a green reading lamp, round pendants, warm dust
motes, long SOFT shadows, blue shade, haze; NO hard light shafts), motion from frame 0 (the camera pushing in on BEAN mid-strain in the
armchair, the "B _ _" glow bubble flickering just out of reach above his head, PAL holding up his round quiz card), NO FOLLOW SIGN, the
COMMENT-BUBBLE ending ("WHAT WORD / DID YOU LOSE?" + a drawn round speech-dots icon, "TELL ME" + a bouncing round chevron).

The story.ts header is part of this brief (it says everything below in more detail; every module's LEAD PLACEHOLDER header is the build spec).
Mirrors "Step" (STEP_BRIEF.md + **STEP_QA.md**), "Lemon" (**LEMON_QA.md**), **EYETWITCH_QA.md**, FEARSMELL_QA.md, LAUGH_QA.md, MOSQUITO_QA.md.
**Never touch src/videos/{step,lemon,eyetwitch,fearsmell,laugh,mosquito,ears,planefood,brainwash,brainfuel,hotel,dreams,past,bones,upside,
babymem,stomach} (or any other short) or any other sandbox, and never pkill chrome.**

**PREFIX:** this short uses **tsconfig.tg.json** and sandboxes **src/sandboxes/tg_{sets,interior,cast}**. Module prefix inside
src/videos/tongue is `tg` (cast_tg_bean, sets_shop).

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Tongue.tsx): "THE WORD IS / RIGHT / THERE"** ("THERE" yellow), fully visible ON FRAME 0, THERE
   punches ON "there" 56 (HOOK_PULSE, pulseBounce), gone by **HOOK_OUT 75**. Every face, the glow bubble + THE SUN DISC below HOOK_CLEAR_Y .36
   in C1hook. Captions off 0-60 (CAP_OFF).
2. **LENGTH 23.2 s**, 4 shots, 3 HARD cuts: 220 "Your face" (THE SCRUNCH close-up + THE CEILING), 340 (in THE BREATH: THE TURN + THE PEAK:
   THE LOST SOUND), 586 (before "What": THE QUESTION). The pause 329-375 (THE BREATH) is the only long pause.
3. **Frame 0 = THE SCROLL-STOPPER:** BEAN in the armchair mid-strain (eyes squeezed, cheeks puffed, trembling, strain puffs), the "B _ _"
   glow bubble flickering above his head, PAL by the window with his quiz card up, THE SUN DISC in the arched window, the camera pushing in.

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up, no bumps on fists, no raised lone mitten.**
  The bump-free four-lobe mitten only (mittShape / drawMitt). Every arm transition through mixArm.
- **Arms SHORT, BENT, SLEEVED.** BEAN's REST = both forearms ON the armchair's fat round arms (smooth fists at the armrest fronts, out at his
  sides). THE DELIGHT (POP 558) = OPEN palms at SHOULDER height, splayed OUTWARD. PAL's card hand at shoulder / chest height; his lamp tap =
  an open palm at chest height. Arms never cross a face.
- **NO HAND NEAR THE FACE** (no chin-rub / temple / mouth "thinking" pose: the strain is the FACE + head tilt + strain puffs). **No hands at
  the belly / hips / lap** (anyone). **Nothing stick- or tube-shaped at belly height** (the reading lamp stands on a chest-high bookcase top
  with a FAT ROUND base; pendants hang HIGH; the ladder is far on the left shelves; no poles, no cables, no tubes, no ticks).
- **LEGS short + chunky with ROUND shoes.** BEAN seated (thigh mass + shins to the floor); PAL standing.
- **NO TONGUE (despite the title!). NO open mouth** (grins / strains are closed curves). No brands / logos / **NO TEXT ON BOOKS** or anywhere
  in the world.
- **Faces fully in frame** (whole head in the scrunch close-up). Labels never over a face; tag + sticker <= 0.86 of the frame width.
- **No FOLLOW sign. No hard light shafts** (soft pools only). **THE SUN DISC is visible** in the window 0-375 and 680-697 (it SLIDES behind
  the rooftops 375-392, back 662-680); the lamps after 379. **No black frames**: "gone" = a soft cool EDGE vignette (flashAt.gone).
- Watermark corner (top-left, x < .4, y < .135) clear of every overlay / fx.
- **THE LOOP is seamless (697 -> 0).** LOOP_N 17 cycles of CYC_P 41 frames (BEAT_P 20.5 = 87.80 BPM, 34 beats x 32800 samples). Periodic
  motion uses `cyc(f)` / `cycSin(f)` (+ `wrapF` for the loop run-up). Never `f % CYC_P`. At 697 == frame 0: camera C1hookTop, look
  "golden", lamps off, sun up, BEAN straining, the glow bubble on, PAL's card up.

## THE FACT (everyone must understand it)
- In a tip-of-the-tongue state the brain has retrieved the word's MEANING (and often its first letter + syllable count) but fails to retrieve
  its SOUND form; the word often pops up later by itself, once you stop trying (Brown & McNeill 1966; Schwartz 2002; Burke et al. 1991).
- On screen: "You know the word. It's right there." = the strain + the flickering glow bubble; "It starts with a B" = the "B" pops in crisp;
  "two syllables" = two round dots + "2 SYLLABLES"; "and it's gone" = the bubble POPS into puffs + "GONE!" + BEAN deflates; "Your face
  scrunches up" = THE SCRUNCH close-up + "SCRUNCH"; "You stare at the ceiling" = the tilt up (ceiling rose, sleepy cat opens one eye);
  "Nothing." = BEAN's blank face + one dust mote + "NOTHING"; "Now the weird part" = the sun slides behind the rooftops + PAL clicks the green
  lamp + pendants glow; "Your brain found the meaning" = THE THOUGHT BUBBLE + THE BRAIN LIBRARIAN (round reading glasses) pulls the card with
  a ROUND BUTTON icon + "MEANING"; "It just lost the sound" = the empty speech-dots balloon floats away to the window + "NO SOUND" + the
  frantic search; "the moment you give up" = BEAN slumps + "GIVE UP"; "it pops right back" = the balloon floats back and POPS into
  "BUTTON!" + "POP!", BEAN delighted, PAL deadpan lowers the card; "What word did you lose today? Tell me below." = THE BUBBLE + CHEVRON.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/tongue/genwords.py). W / WF (start s / frames), WE / WEF (ends);
  repeats get a number (its2, it2..it4, the2..the6, you2..you4, your2, up2, and2, right2, word2).
  - Starts: you 0, know 7, the 12, word 16, its 44, right 50, there 56, it 90, starts 94, with 102, a 106, b 109, it2 134, has 138, two 142,
    syllables 148, and 176, its2 181, gone 186, your 220, face 226, scrunches 233, up 246, you2 263, stare 268, at 275, the2 278, ceiling
    281, nothing 316, now 375, the3 381, weird 384, part 391, your2 411, brain 417, found 425, the4 432, meaning 435, it3 459, just 464, lost
    469, the5 477, sound 481, and2 511, the6 517, moment 520, you3 528, give 532, up2 538, it4 553, pops 558, right2 566, back 571, what
    591, word2 598, did 604, you4 608, lose 612, today 618, tell 638, me 645, below 649 (ends 660).
  - Pauses: there->it 67-90, b->it2 123-134, syllables->and 169-176, gone->your 197-220, up->you2 255-263, ceiling->nothing 296-316,
    nothing->now 329-375 (THE BREATH), part->your2 403-411, meaning->it3 447-459, sound->and2 495-511, up2->it4 547-553, back->what
    582-591, today->tell 630-638, below 660-697 (THE LOOP).
- **Timeline + contracts: src/videos/tongue/story.ts.** Key everything off it. NEVER hard-code seconds. **No compat block.**
- **world.ts / Tongue.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (screen fx, word overlays,
  labels, thought bubble, comment bubble); the `dbg` camera (sets.ts; 8th value = roll).
- **Placeholders (all compile; sanity stills render at 0 / 240 / 450 / 620; every owned module is a LEAD PLACEHOLDER with a BUILD header):**
  - sets_shop = THE BOOKSHOP blockout (plank floor, back wall with the arched window hole, left wall, ceiling + beams + rose, bookcases of
    rounded blank books, the ladder, rooftop shape planes (currently read as hills: make them ROOFTOPS + chimneys), lit dusk windows, the
    sun disc on sunDiscPt(t)). lightfx_place = ShopFx (sun core / halo, window glow, lamp glows + pools, lamp wash, sun pool on the rug, motes).
  - props = rug, armchair, plant, reading lamp (base + shade on the low bookcase), pendants, cat blockout, lamp glass coloured by lampOn.
  - BEAN + PAL = cast_tg_bean (step's mitten kit re-pointed): BEAN seated (rest fists on the armrests, the delight flail), PAL standing with
    the quiz card + lamp tap; dot eyes, moods. fx = strain / scrunch puffs, the lone mote, the slump puffs. ov_* = rough working overlays.
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/step (the latest kit), src/videos/lemon. Copy what you reuse INTO your sandbox.

## Place (one world offset)
| place | offset | shots | what |
|---|---|---|---|
| SHOP | SHOP (story.ts) | 1-4 | the reading nook: floor y 0; back wall BACK_Z -2.6 (the ROUND-ARCHED WINDOW: WIN_X .05, WIN_W 1.5, sill .9, spring 2.0, top 2.75), left wall LEFT_X -2.3, right edge RIGHT_X 2.6, ceiling CEIL_Y 3.3 (ROSE_PT), front FRONT_Z 7. Shelves (SHELF_D .4, SHELF_H 2.5) left + right of the window, the LADDER at LADDER_X -1.55; the chest-high LOW BOOKCASE (LOWCASE_X0 1.0 .. X1 2.0, Z0 -2.05, H 1.05) with the green reading lamp LAMPS[0] [1.25,1.42,-2.3] + its round button LAMP_BTN; pendants LAMPS[1..2] (LAMP_R .14). Rooftops outside ROOF_Z -30 (crest el 1.8 deg), sky SKY_Z -80. RUG_C [.05,0,.2] r 1.35; **ARMCHAIR** CHAIR_C [-.35,0,.55] (SEAT_H .46, ARM_H .66, ARM_DX .42, back 1.05); PLANT_C [-1.55,0,.95]; THE SLEEPY CAT on the left shelf top CAT_PT [-2.05,2.5,-1.3]. **BEAN** BEAN_SEAT [-.35,.46,.67] (SIT_HEAD_DY .85); **PAL** PAL_STAND [.62,0,-1.6] (STAND_HEAD_DY 1.28), quiz card CARD_W .34 x CARD_H .24. Sun bearing 271 / el 5.5 (dips SUN_DIP 6.5 deg by sunDipAt, reference eye SUN_EYE); dusk key 330 / 35. |

## Shot table
| shot | frames | look | cameras (first pass) | content |
|---|---|---|---|---|
| 1 | 0-220 | golden | C1hookTop -> C1hook push 0-40, STILL 40-62, glide 62-86, C1duel STILL 86-220 | frame 0: the strain + glow bubble + PAL's card + sun disc; hook 0-75 (THERE punch 56, the bubble swells on "right there" 50-58); the bubble firms up 94-108, **"B" ON 109**; syllable dots 142 / 148 + **"2 SYLLABLES" ON 148**; BEAN leans in; **the bubble POPS ON "gone" 186** (puffs) + **"GONE!" ON 186** + cool edge vignette 186-202, BEAN deflates (squash); HARD CUT 220 |
| 2 | 220-340 | golden | C2face STILL 220-248 -> tilt up -> C2ceil STILL 266-294 -> tilt down -> C2blank STILL 310-340 | **THE SCRUNCH close-up** (peak 233) + strain puffs + **"SCRUNCH" ON 233**; the ceiling stare 258-306 (rose, beam, the cat opens one eye ON "ceiling" 281); **"NOTHING" ON 316**, the blank face, ONE dust mote drifting down 298-336, slow blink 322; HARD CUT 340 |
| 3 | 340-586 | golden -> dusk 377-397 | C3room STILL 340-399 -> push 399-411 -> C3meme STILL 411-586 | the room in THE BREATH; **"Now" 375: THE SUN SLIDES behind the rooftops 375-392 + PAL taps the green lamp ON 379 + pendants 383 / 387**; **THE LOST SOUND meme**: THE THOUGHT BUBBLE 409-544, THE BRAIN LIBRARIAN 417, drawer 419-426, **the MEANING card ON 435** + **"MEANING"**; the empty speech-dots balloon in the slot 438-469, **floats away ON "lost" 469** (to the window, gone 487) + **"NO SOUND" ON 481**; the frantic search 485-530 (flying cards); **BEAN SLUMPS ON "give" 532** + **"GIVE UP"**, the bubble deflates 534-544, BEAN gazes out of the window 538-556; the balloon floats back 541-557 and **POPS ON "pops" 558 into "BUTTON!"** + **"POP!"** + warm edge glow; BEAN jolts up DELIGHTED; PAL deadpan, slowly lowers the card 562-584 |
| 4 | 586-697 | dusk -> golden 662-684 | C4ask STILL 586-664 -> loop glide 664-688 -> C1hookTop 688-697 | BEAN turns to the lens 586-596, sheepish grin; **"WHAT WORD / DID YOU LOSE?" + speech-dots icon ON "word" 598** (pop 590-597); **"TELL ME" + chevron ON "Tell" 638** (bob from 640); out 656-661; THE LOOP: lamps off 660-670, sun back up 662-680, gold 662-684, PAL's card up 664-686, the strain returns from 676, the glow bubble from 682 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
there 56 (HOOK_PULSE), B 109, two 142, syllables 148, gone 186, Your 220 (cut), scrunches 233, ceiling 281, Nothing 316, cut 340, Now 375,
lamp tap 379, pendants 383 / 387, brain 417, meaning 435, lost 469, sound 481, give 532, pops 558, cut 586, word 598, Tell 638, below 649.
Camera kicks 186 / 532 / 558 (KICKS).

## Key reads (at phone size)
- C1hook: BEAN's straining face + the glow bubble + THE SUN DISC, all below the hook band; nothing in the watermark corner.
- C1duel: BEAN in the armchair + PAL with the card + the arched window + room above BEAN's head for the bubble; labels at .8 / .2.
- C2face: the whole scrunched head, big and readable; "SCRUNCH" top. C2ceil: rose + beam + the cat. C2blank: the blank face + the mote.
- C3room: the window with the sun sliding behind the rooftops + the green lamp + PAL's tap + both pendants + BEAN (the cause in frame at 375).
- C3meme: BEAN + PAL's head + the window (where the balloon flies); THE THOUGHT BUBBLE above BEAN; labels at the bottom (.82).
- C4ask: BEAN looking into the lens; "WHAT WORD / DID YOU LOSE?" top (BUBBLE_SCR .2), "TELL ME" + chevron (TELL_SCR .8) clear of his face.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `strainAt` {k, lean, wob, puffs}, `letterBubbleAt` {k, flick, glow, sharp, b, reach}, `syllablesAt` {k,
  d1, d2}, `goneAt` {k, puffs, grow, deflate, sq}, `scrunchAt` {k, wob, puffs}, `ceilingAt` {k, cat, mote, moteK}, `sunDipAt` {k},
  `LAMP_ON`, `lampOn(t, i)`, `lampsAt` {k, flicker, click}, `dusk(t)`, `palTurnAt` {lamp, tap, look, deadpan}, `palCardAt` {up, wag},
  `thoughtAt` {k, brain}, `SEARCH_EVERY`, `searchAt` {k, n}, `giveUpAt` {k, sq, look}, `brainAt` {k, riffle, proud, worry, frantic, slump},
  `cardAt` {drawer, k, lift}, `soundBalloonAt` {k, slot, away, back, pop}, `popAt` {k, word, jolt, sq}, `flashAt` {gone, pop}, `lookCamAt`,
  `bubbleAt`, `arrowAt` {k, bob}, `beanMoodAt` {strain, eager, deflate, scrunch, lookUp, blank, lamps, curious, worried, frantic, slump,
  lookWin, delight, lookCam, sheepish}, `palMoodAt` {quiz, lamp, lookUp, deadpan, amused}, `labelsAt` {syll, gone, scrunch, nothing,
  meaning, nosound, giveup, pop}, `blinkAt`, `palBlinkAt`, `SLOW_BLINK`; helpers `cyc`, `cycSin`, `wrapF`, `labelAt`, `labelFrom`, `wob`,
  `k1`, `keys`, `glide`, `exitK`, `ovOp`.
- **story.ts anchors (world):** `seatAt(who, id)`, `headRestPt(who, id)`, `beanHeadPt`, `windowPt()`, `lampPt(i)`, `catPt()`, `rosePt()`,
  `sunDiscPt(t)`, `inShot(id)` (shot 2 = BEAN only); constants BACK_Z, FRONT_Z, LEFT_X, RIGHT_X, CEIL_Y, WIN_*, SHELF_*, LADDER_X, LOWCASE_*,
  ROSE_PT, ROOF_*, SKY_Z, SUN_EYE, TG_SUN_*, SUN_DIP, TG_DUSK_*, LAMPS, LAMP_N, LAMP_R, LAMP_BTN, RUG_*, CHAIR_C, SEAT_H, ARM_H, ARM_DX,
  CHAIR_BACK_H, PLANT_C, CAT_PT, BEAN_SEAT, PAL_STAND, SIT_HEAD_DY, STAND_HEAD_DY, CARD_W, CARD_H; overlay spots LETTER_SCR, SYLL_SCR,
  GONE_SCR, SCRUNCH_SCR, NOTHING_SCR, MEANING_SCR, NOSOUND_SCR, GIVEUP_SCR, POP_SCR, WORD_SCR, THOUGHT_SCR, BUBBLE_SCR, TELL_SCR; palette
  TG_PAL (= BN_PAL).
- **sets (a):** `SHOPD`, `worldSun`, `rigAt`, `duskRigAt`, `inWatermark`, `inWatermarkOf`; sets_shop `ShopShell`; lightfx_place `loopT`,
  `hookW`, `cornerK`, `MoteField`, `ShopFx`.
- **props / overlays (b):** `Props`; ov_kit `textW`, `fitLine`, `Word`, `solve`, `facesOver`, `faceOf`, `bodiesOver`, `MIN_CAP`; ov_fx
  `ScreenFx`; ov_word `Words`; ov_labels `Labels`; ov_thought `Thought`, `thoughtLay`, `thoughtRects`, `SoundBalloon`; ov_bubble `Bubble`.
- **cast (c):** `headAt(id, t, who)`, `nosePt`, `mouthPt`, `handAt(id, t, side, who)`, `headScr(id, t, who)` ([x, y, r] in 1440 x 2560 px),
  `beanAt`, `castAt`; cast_tg_bean `seated`, `seatK`, `SITTERS`, `sitAt`, `sitState`, `drawMitt`, `mittShape`, `wideEye`, `sweatDrops`,
  `QuizCard`; fx `fxAt`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"THE WORD IS / RIGHT / THERE" (hook), "B" + two blank dashes (the glow bubble), "2 SYLLABLES", "GONE!", "SCRUNCH", "NOTHING", "MEANING",
"NO SOUND", "GIVE UP", "POP!", "BUTTON!" (the word bubble), "WHAT WORD / DID YOU LOSE?" (+ a DRAWN speech-dots icon, never an emoji font),
"TELL ME" (+ a drawn round chevron), the captions, the watermark. No text inside the thought bubble or on its cards (icons only), none on books
or anywhere in the world.

## Looks (looks.ts; first pass in place)
- **golden** (0-377, and back from 662-684 = THE LOOP): the low warm sun just over the rooftops through the arched window (271 / 5.5), THE SUN
  DISC, long SOFT warm shadows across the floor toward the lens, cool blue shade in the shelf corners, haze, motes.
- **dusk** (397-662): the sun gone behind the rooftops, THE LAMPS on (the green reading lamp + two round pendants: warm round glows + soft
  pools on the rug / armchair / back wall), the sky outside a BRIGHT blue-violet dusk, lit windows in the rooftops; key 330 / 35; faces
  BRIGHT, never murky.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/tg_<name>/videos/tongue/` (with videos/bridge and videos/common incl.
HookText.tsx; entry `src/sandboxes/tg_<name>/index.tsx`). Sandboxes: **tg_sets, tg_interior, tg_cast.** The merge base is
**/home/user/lookmatch/tongue_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_tg*` / `lightfx_tg*`; b `props_tg*` / `ov_*`; c `cast_tg*` /
  `fx_tg*`.
- Do NOT edit story.ts, world.ts, Tongue.tsx, words.ts, genwords.py or common/HookText.tsx (lead-owned). If you need a state value story.ts
  lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/tongue (the lead's), any other short, any other sandbox, src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **DISK IS LIMITED (each bundle ~1.3 GB):** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp; check `df -h /`
  first. Note the bundle folder list before you render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose bundle.js names YOUR
  sandbox path `sandboxes/tg_<name>` (and the org.chromium.* / remotion-*-assets* dirs YOUR run created, by name + time), and your stills.
  Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/tongue/<name>/).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | tg_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_shop** (placeholder), sets_kit, sets_mat + new sets_tg*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_tg*) |
| b INTERIOR / PROPS + overlays | tg_interior | `props.ts`, `props_*.ts` (props_kit + new props_tg*), `ov_*.tsx` (**ov_fx**, **ov_word**, **ov_labels**, **ov_thought**, **ov_bubble**), ov_kit.ts |
| c CAST + FX | tg_cast | `cast.ts`, `cast_*.ts` (**cast_tg_bean** + the kit files cast_rl_* / cast_tn_* / cast_dm_eye / cast_nb / cast_bean / cast_kit etc.), `fx.ts`, `fx_*.ts` (fx_cam + new fx_tg*) |
| lead | (src/videos/tongue) | `story.ts`, `world.ts`, `Tongue.tsx`, `words.ts` (+ genwords.py), `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, label, bubble and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| THE BOOKSHOP shell: plank floor, back wall + THE ROUND-ARCHED WINDOW (frame; NO glazing bars across the sun), left wall, ceiling + beams + THE CEILING ROSE, the tall BOOKCASES with chunky round-cornered BLANK books (stripes / dots only), THE ROLLING LADDER (on the far left shelves, never at belly height near anyone), THE LOW BOOKCASE (chest-high, under the reading lamp) | a | sets_shop |
| outside the window: THE ROOFTOPS (round-ish tiled roofs + chimneys, lit windows at dusk), the sky (both looks), THE SUN DISC (sunDiscPt(t): slides behind the roofs 375-392, back 662-680) | a | sets_shop (+ looks sky) |
| all light: sun core / halo, window glow, lamp glows + warm pools, lamp wash on the back wall, sun pool on the rug, motes, haze; both looks; the dusk ramp 377-397 + back 662-684 | a | lightfx / lightfx_place / looks |
| THE ROUND RUG, THE SQUASHY ARMCHAIR (fat round arms at ARM_H, BEAN sits in it), THE ROUND POTTED PLANT, small book stacks on the floor / low bookcase (blank) | b | props |
| THE GREEN READING LAMP (fat round base on the low bookcase, green shade, round button LAMP_BTN; glows by lampOn 0) + THE TWO ROUND PENDANTS (high, short stems from the ceiling; globes by lampOn 1 / 2) | b | props (their light = a) |
| THE SLEEPY CAT (curled on the left shelf top CAT_PT; opens ONE eye on "ceiling" 281: ceilingAt.cat) | b | props |
| THE "B _ _" GLOW BUBBLE (letterBubbleAt, following headScr), THE SYLLABLE DOTS (syllablesAt), its POP PUFFS (goneAt), THE WORD BUBBLE "BUTTON!" (popAt.word) + pop confetti | b | ov_word.tsx |
| "2 SYLLABLES", "GONE!", "SCRUNCH", "NOTHING", "MEANING", "NO SOUND", "GIVE UP", "POP!" (labelsAt, drawn icon stickers) | b | ov_labels.tsx |
| THE EDGE FLASHES (flashAt.gone cool, flashAt.pop warm) | b | ov_fx.tsx |
| THE THOUGHT BUBBLE, THE BRAIN LIBRARIAN (round pink-orange, tiny round READING GLASSES, short round arms), THE CARD DRAWER, THE MEANING CARD (round button icon, no text), THE SOUND BALLOON (empty speech dots: in the slot, floating away to the window, floating back over BEAN's head), the flying search cards + dust | b | ov_thought.tsx |
| THE COMMENT BUBBLE "WHAT WORD / DID YOU LOSE?" + the drawn speech-dots icon (bubbleAt) + "TELL ME" + the round chevron disc (arrowAt) | b | ov_bubble.tsx |
| BEAN (teal cardigan-knit, mustard collar, cream cuffs, rust corduroy trousers, round tan shoes; seated in the armchair; faces: strain, eager, deflate, scrunch, look-up, blank, lamps, curious, worried, frantic, slump, window gaze, delight, look-cam, sheepish; the lean, the deflate / slump / pop squash, the delight flail) + his sweat drops | c | cast_tg_bean |
| PAL (lilac shirt, curly black hair, olive trousers, round shoes; standing by the window; quizmaster, lamp tap, look-up, deadpan, amused) + his ROUND-CORNERED QUIZ CARD (three blank drawn shapes, NO text) | c | cast_tg_bean |
| strain / scrunch effort puffs above BEAN's head, THE LONE DUST MOTE (shot 2), the slump dust puffs off the cushion | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox tg_sets)
Build THE BOOKSHOP (sets_shop: warm wood, colourful blank books, a lush cozy nook, the rooftops + chimneys outside, THE SUN DISC visible in the
arched window and readably SLIDING behind the rooftops 375-392 from C3room, back up 662-680) and the light (golden -> bright cozy dusk ->
golden on the loop; soft shadows only). The window view currently reads as HILLS: make it rooftops. Faces bright in both; the watermark
corner plain. Check 0, 40, 109, 186, 233, 281, 316, 350, 375, 383, 392, 400, 435, 500, 558, 600, 662, 680, 696.

### b. INTERIOR / PROPS + overlays (sandbox tg_interior)
Build props.ts (armchair, rug, plant, reading lamp, pendants, cat, book stacks; nothing stick-shaped at belly height) and the overlays (the
glow bubble + dots + puffs + BUTTON!, eight labels with drawn icons, the two edge flashes, THE THOUGHT BUBBLE + LIBRARIAN + DRAWER + CARD +
BALLOON + search, THE BUBBLE + CHEVRON). Every overlay >= 6 % and SETTLED on its key word; never over a face. **Known: at 620 the comment
bubble runs off the right edge (fit "DID YOU LOSE?" inside 0.86 of the width).** Check 0, 56, 109, 148, 186, 233, 316, 417, 435, 469, 481,
500, 532, 550, 558, 566, 598, 638, 650, 660.

### c. CAST + FX (sandbox tg_cast)
Rebuild BEAN + PAL (frame 0's strain = the comedy core of the hook; the lean toward the bubble; the deflate; THE SCRUNCH close-up must be
big, round, readable; the ceiling stare; the blank + slow blink; the worried / frantic look up; THE SLUMP + window gaze; THE POP jolt +
delight; PAL's quizmaster face, lamp tap (his free arm must read in FRONT of / beside the lamp button, it sits behind his card plane), the
DEADPAN + slow card-lower, the card raise in the loop) and fx per fx.ts. Safety first: every hand pose + in-between at 0.4. Check 0, 20, 56,
100, 148, 186, 196, 233, 250, 281, 316, 322, 379, 420, 470, 500, 532, 545, 558, 562, 575, 596, 640, 676, 690, 696.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (face + bubble + sun below the hook band),
C1duel (two characters in 9:16 by depth staging + bubble room), C2face (whole head), C3room (sun dip + lamp tap + pendants in one frame),
C3meme (bubble room above BEAN, the window for the balloon, labels at .82), C4ask, the loop glide 664-688, CAP_Y.

## AUDIO (sound agent; audio = /home/user/tongue-short/audio/mix.wav, muxed by out/runtongue.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/step-short/audio** (the .py files ONLY; NOT its wavs, mix.wav, stems, logs or __pycache__) into
  **/home/user/tongue-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, NO HUMAN VOICE in the SFX (real OR synthesized)**,
  nothing voice-like (THE STRAIN is a synth wobble, never a grunt). No recognisable melody of any real song, jingle, film / TV / game cue.
  **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 697, DUR 23.2333 s, N = 1115200 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1115200`
  and `abs(DUR - 697/30) < 1e-6`. **CUTS = [0, 220, 340, 586, 697]** (all hard). Key cues off this brief, the beat grid and story.ts (BEAT,
  BLINKS, strainAt, letterBubbleAt, syllablesAt, goneAt, scrunchAt, ceilingAt, sunDipAt, LAMP_ON / lampOn, dusk, palTurnAt, thoughtAt,
  brainAt, cardAt, soundBalloonAt, searchAt, giveUpAt, popAt, palCardAt, lookCamAt, bubbleAt, arrowAt, labelsAt). Frame f = sample
  `f * 1600`.
- Voice = ../voice/voice.wav (22.21 s, mono, centred). **NOT any *_raw file.** The pause is in it ("Nothing." ends 329, "Now" 375).

**Output and checks:**
- **mix.wav: exactly 1115200 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak), with wave (frames == 1115200), AND with a test AAC encode (`ffmpeg -i mix.wav -c:a aac
  -b:a 256k test.m4a`, then ebur128 on it: TP must still be <= -1.0 dBTP; delete test.m4a after).

**THE SCORE (a FRESH sound: NOT Step's pizzicato tiptoe, NOT Lemon's bossa, NOT Eyetwitch's lo-fi Rhodes):**
- **Beat grid 87.80 BPM** (BEAT_P 20.5 frames). **Exactly 34 beats per loop: beat b at b x 32800 samples.** Frame 0 = a downbeat. Place
  notes on the sample grid.
- **An ORIGINAL cozy "THINKING" groove:** a soft round UPRIGHT-BASS synth (plucky, walking gently), a MUSIC-BOX / CELESTA hook (an original
  2-bar phrase), a BRUSHED SHUFFLE (swirl + soft taps), and a WOOD-BLOCK TICK-TOCK (a clock-like pulse on the beat: the "waiting" feel).
  Warm, curious, gently comic, never loud.
- **THE SIGNATURE "LOST WORD" MOTIF:** a RISING THREE-NOTE phrase (celesta + bass) that STOPS BEFORE THE LAST NOTE (the resolution is
  withheld: a held breath / a tiny gap where the 4th note should be). Small on frame 0 (under the hook), on "it's right there" 50-56, on
  "two syllables" 142-148, cut off sharp ON "gone" 186; quoted sadly (low, slow) on "it just lost the sound" 469; **RESOLVED at last ON
  "pops" 558** (the 4th note lands, bright, + a ding): the payoff.
- **0-329 GOLDEN** (the full thinking groove; thinned to bass + tick-tock in the scrunch / ceiling stare 233-316, near-silence on
  "Nothing." 316-329 but the clock tick). **329-375 THE BREATH:** room tone + clock tick + a soft bass note.
- **375 "Now": THE TURN** (sun dip + lamps): the groove returns DUSKIER + cozier (a warm pad, the celesta softer, low-passed) through 662.
- **409-530 THE LOST SOUND:** a playful "filing" variation (celesta ostinato + wood blocks), a deflating comic slide when the balloon
  floats away 469-487, the frantic search 485-530 (a faster scrambling shuffle), **THE SLUMP 532** (everything sighs down, a slow bass
  slide), a tiny hush 538-556 (the balloon drifting back: one music-box note per bob), then **THE POP 558** (the motif resolves, full groove).
- **586-662 the question groove** (dusk, warm), **662-697 back to golden** building into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a warm celesta + bass downbeat chord + a soft low thump + a short rising synth "strain wobble"
(a wavering filtered tone: never a voice), ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms. It is ALSO the loop
landing: 680-696 builds into it.

**THE AMBIENCE (stem_amb):** a soft synthesized bookshop room tone (warm low air, faint distant street hush through the window), a
synthesized WALL-CLOCK TICK (loop-safe, on the beat grid), occasional soft PAGE RUSTLES (filtered noise flutters); after 375 a cozier
dusk bed + the lamps' faint warm hum; golden again after 662. Loop-safe at 0 / 697.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key word:
you know the word, it's right there, it starts with a B, two syllables, and it's gone, your face scrunches up, stare at the ceiling,
nothing, now the weird part, your brain found the meaning, it just lost the sound, the moment you give up, it pops right back, what word did
you lose today, tell me below.

**Cuts and the loop:** gate at the hard cuts 220 / 340 / 586 with a 3-4 ms gate. **THE LOOP:** the last 0.3 s flows into frame 0's hit. No
hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-90** | **THE FRAME-0 HIT** + the lost-word motif (small); THE STRAIN = a soft wavering synth wobble 0-90 (trembling with strainAt.wob, never voice-like) + tiny airy puffs as the strain puffs pop; the glow bubble's shimmer (a faint high flutter, letterBubbleAt.flick); "right there" 50-58 the bubble swells (a bright swell + the motif's 3 notes, stopping short); THERE punch 56 (a celesta sting); the glide 62-86 (a soft swell) |
| **90-176** | the bubble firms up 94-108 (a focusing "whirr" that sharpens); **"B" pops ON 109** (a crisp bright "plink"); **syllable dots ON 142 + 148** (two round wood-block "tok"s, rising) + **"2 SYLLABLES" pop 148**; BEAN leans (a hopeful rising bass slide 140-150) |
| **176-220** | **"GONE" 186: the BUBBLE POPS into puffs** (a soft round "pop" + a puffy whoosh scatter 186-206) + the motif CUT OFF dead + **"GONE!" pop 186** + the camera kick; **THE DEFLATE** 186-200 (a sad descending "pfffw" deflate slide, synth, never voice-like) + the cool vignette (a soft low "vwoom" dip); HARD CUT 220 (gate) |
| **220-262** | **THE SCRUNCH** (peak 233): a tight trembling synth wobble rising in pitch (scrunchAt.wob) + tiny effort puffs + **"SCRUNCH" pop 233**; the groove thins |
| **262-340** | the tilt up to the ceiling (a soft upward airy sweep 248-266); **the cat opens one eye ON "ceiling" 281** (a tiny "blink" glint, a soft high celesta note); the tilt down; **"NOTHING" 316: a hollow beat** — the music drops out, only the CLOCK TICK + room tone (the "...." beat: four soft ticks), + a faint "plonk" for the "NOTHING" pop; the lone dust mote (a barely-there sparkle) ; THE BREATH 329-375 begins; HARD CUT 340 (gate) |
| **340-409** | THE BREATH: room tone + clock + page rustle; **"Now" 375: THE SUN DIP = a soft descending "FWOOP"** (a filter-swept downward glide 375-392) **+ THE LAMP CLICK ON 379** (a crisp round switch click) **+ a WARM HUM swelling in** + the pendants ON 383 / 387 (two soft warm "pomp"s); the room to dusk 377-397 (an airy downward sweep on the ambience); the dusky groove returns |
| **409-469** | **THE THOUGHT BUBBLE pops 409-415** (a round "bloop"); the librarian pops in 411-417 (a bouncy "boing"); **THE DRAWER SLIDES OPEN 419-426** (a wooden "shhk" slide); the riffle 419-427 (quick soft card flicks); **THE CARD "FWIP" 425-431** + **"MEANING" pop 435** (a proud bright chime); the empty balloon pops into its slot 438-444 (a tiny hollow "pip") |
| **469-532** | **"lost" 469: the balloon FLOATS AWAY** (a rising wobbly balloon-squeak glide 469-487, synthesized, panned toward the window side) + the motif quoted low + slow; **"NO SOUND" pop 481**; the librarian's worry (a nervous celesta trill); **THE FRANTIC SEARCH 485-530** (a scrambling shuffle: rapid card fwips one per flying card (SEARCH_EVERY 5) + drawer rattles + soft dusty puffs) |
| **532-558** | **THE SLUMP ON "give" 532** (a big soft cushion "flump" + a long descending sigh-slide on the bass, synth only) + **"GIVE UP" pop 532** + the camera kick; the thought bubble deflates 534-544 (a soft reverse bloop + a little deflate whistle); the hush 538-556 (the window gaze: clock tick + one music-box note per balloon bob as it floats back 541-557) |
| **558-586** | **"pops" 558: THE BIG POP** (a juicy round "POP!" + a bright DING + the lost-word motif RESOLVED with its 4th note) + **"BUTTON!" springs in** (a boingy bounce 558-566) + **"POP!" pop 558** + the warm edge glow (a warm shimmer) + the camera kick; BEAN's delight (a happy celesta run); PAL's deadpan card-lower 562-584 (a slow dry wooden creak, comic); HARD CUT 586 (gate) |
| **586-662** | BEAN turns to the lens 586-596 (a warm bass + celesta chord); **THE COMMENT BUBBLE pops 590-597** (a round "pop" + a tiny chime ON "word" 598); **"TELL ME" + the chevron ON 638** (a pop) + **the CHEVRON BLIPS from 640** (soft rising-falling blips on each hop); bubble + chevron out 656-661 (two soft reverse pops) |
| **660-697** | THE LOOP: the lamps click off 660-670 (three soft clicks, far pendant first, the hum fading), the sun climbs back 662-680 (an upward "fwip" glide), gold 662-684 (the filter sweeps open, the full groove returns); the strain wobble creeps back in from 676 + the glow shimmer from 682; leads straight into frame 0's hit |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.tg.json | grep -v TS6133 | grep -E 'videos/tongue|tg_'
```

It must print nothing. tsconfig.tg.json includes src/videos/tongue and src/sandboxes/tg_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/tg_<name>/index.tsx COMP=TongueShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/tongue/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Stills land as `x_<frame>.jpg`. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook + the letters | 0 / 20 / 40 / 56 / 86 / 109 / 142 / 148 |
| GONE | 176 / 186 / 196 / 210 |
| THE SCRUNCH + THE CEILING | 222 / 233 / 250 / 266 / 281 / 300 / 316 / 330 |
| THE TURN | 345 / 375 / 379 / 383 / 392 / 400 |
| THE LOST SOUND | 417 / 426 / 435 / 444 / 469 / 481 / 500 / 520 / 532 / 545 / 556 |
| THE POP | 558 / 562 / 570 / 584 |
| the ask | 590 / 598 / 638 / 650 / 660 |
| the loop | 664 / 676 / 684 / 690 / 696 |
