# "Lemon" (YOUR MOUTH IS ABOUT TO WATER: picture a lemon, cut it open, take a big sour bite... and your spit (salivary) glands switch on for a fruit that isn't even there. THE TWIST: there is no lemon, just a WORD: your brain made it real and your mouth believed it. It works on the VIEWER right now. Ends with a question: "Did it work on you? Tell me below." (lemon-imagery salivation experiments, e.g. Barber, Chauncey & Winer 1964, Psychosomatic Medicine; Cleveland Clinic, "Salivary Glands")): build brief (shared by all agents)

Comp **LemonShort** (src/videos/lemon, Lemon.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 659 frames =
21.967 s**, mix **exactly 1054400 samples @ 48 kHz**. Voice /home/user/lemon-short/voice/{voice.wav, words.json} (20.95 s, mono; the 0.8 s
pause is already in it: "there." ends 316, "Now" 359; **ignore every *_raw file**). Output /home/user/lemon-short/lemon_water_2k.mp4 via
**out/runlemon.sh** (chunks out/chunks_lemon, seams on the cuts 0 / 138 / 219 / 395 / 553 / 659).

**THE FORMAT (the second short after "Eyetwitch"; it must NOT look like the Eyetwitch cafe):** a NEW place (a sunny OUTDOOR FRUIT-MARKET
STREET at golden hour: striped awnings, crates of round colourful fruit, string lights overhead, THE LOW SUN DISC at the end of the street),
motion from frame 0 (the lemon RISING into frame, BEAN's eyes going wide, a drool-drop glint forming), NO FOLLOW SIGN, the COMMENT-BUBBLE
ending ("DID IT WORK?" + a drawn lemon icon, "TELL ME" + a bouncing round chevron). The video TESTS the viewer ("Feel that?").

The story.ts header is part of this brief (it says everything below in more detail; every module's LEAD PLACEHOLDER header is the build spec
for that module). Mirrors "Eyetwitch" (EYETWITCH_BRIEF.md + **EYETWITCH_QA.md**: the seated kit, the bump-free mittens, dot eyes, overlays,
pipeline) and every QA lesson (LAUGH_QA.md, FEARSMELL_QA.md, ...).
**Never touch src/videos/{eyetwitch,fearsmell,laugh,mosquito,ears,planefood,brainwash,brainfuel,hotel,dreams,past,bones,upside,babymem,
stomach} (or any other short) or any other sandbox, and never pkill chrome.**

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Lemon.tsx): "YOUR MOUTH / IS ABOUT TO / WATER"** ("WATER" yellow), three lines, fully visible ON
   FRAME 0, WATER punches ON "water" 28 (HOOK_PULSE), gone by **HOOK_OUT 72**. Nothing important under it 0-72 (every face, the lemon + THE
   SUN DISC below HOOK_CLEAR_Y .36 in C1hook). Captions off 0-60 (CAP_OFF).
2. **LENGTH 22 s**, 5 shots, 4 HARD cuts (138 "big," = THE BITE (implied by the cut: afterwards the half has a round bite-notch), 219 "Your
   spit glands", 395 "There is no lemon" (THE PEAK), 553 the breath before "Did it work"). The pause 316-359 (THE BREATH) is the only long
   pause.
3. **Frame 0 = THE SCROLL-STOPPER:** a tight close-up of BEAN at the golden-hour market stall, the low SUN DISC down the street behind him
   (screen-left), a big bright LEMON rising into his mittens at chest height, his eyes going WIDE at it, a drool-drop glint forming.

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up, no bumps on fists, no raised lone
  mitten.** Open four-lobe palms / smooth fists / MITTENS only (the shared mittShape). Every arm transition through mixArm (LIFTED, shortest
  path). No pointing.
- **Arms SHORT, BENT, SLEEVED.** The lemon hold (both mittens, chest), the halves (one per mitten, chest; the bite half lifted to just UNDER
  the chin, to the side: never over the mouth), the empty palms (chest), MIND-BLOWN = open palms BESIDE the head at SHOULDER height (outside
  the cheeks, never touching the head, no long upright arm tubes); arms never cross a face.
- **Hands never at the lower belly / hips / crotch;** every transition at CHEST height or above (CHEST_MIN clamp, shifted for PAL's higher
  hip). **Nothing stick-, knob- or tube-shaped at belly height:** BEAN's stool is a FAT DRUM, THE CRATE sits on a FAT round BARREL, THE
  STALL is a solid counter with a solid back panel (the awning is wall-mounted: NO awning poles).
- **NO TONGUE (never, even though the topic is the mouth). NO open mouth showing its inside** (grins are closed curves; the bite is
  implied by the cut). **SALIVA = ONLY one round / teardrop DROOL-DROP glint at the mouth corner + round water droplets in the inside bubble**
  (never streams, never strings, never jets). No nose-picking, never a hand at the nose or the mouth.
- No tall pink capsules (THE SALIVA PUMPS + THE BRAIN are round + wide), no smoking, **no alcohol** (lemon water vibe only), **no brands /
  logos / stickers on fruit**, no text on the market (signs, crates, awnings, the apron: icons only). No hoses / pipes / straws (the string
  lights hang on a fine garland HIGH overhead, never near a face). Everyone fully clothed; nobody directly behind anyone's hips.
- **No FOLLOW sign. No sign on a pole.** No hard light shafts (soft feathered pools only; the hologram BEAM is a trail of round sparkles).
  No full-black frames.

## THE FACT (everyone must understand it)
- **Imagining a sour food triggers real saliva:** vividly picturing / reading about a lemon increases salivary flow (classic lemon-imagery
  experiments, e.g. Barber, Chauncey & Winer 1964); the salivary glands respond to the brain's expectation of food (Cleveland Clinic,
  "Salivary Glands").
- On screen: "Your mouth is about to water" = frame 0 + hook; "Picture a lemon" = THE LEMON + "LEMON"; "Cut it open" = the swoosh + halves +
  "CUT"; "big, sour bite" = THE SOUR FACE + "SOUR!"; "Feel that?" = the knowing look into the lens + the drool glint; "Your spit glands just
  switched on" = THE INSIDE BUBBLE + THE SALIVA PUMPS + "SPIT GLANDS: ON"; "for a fruit that isn't even there" = the halves FLICKER to a
  dotted outline; "Now the weird part" = THE POOF + string lights on + dusk; "There is no lemon" = EMPTY palms + "NO LEMON"; "Just a word" =
  the THOUGHT BUBBLE with the word "LEMON" + "JUST A WORD"; "Your brain made it real" = THE BRAIN with glasses projects the HOLOGRAM lemon;
  "and your mouth believed it" = the drool-drop, BEAN embarrassed; "Did it work on you? Tell me below." = THE BUBBLE + THE CHEVRON + the gulp.

## THE 4 RULES (the channel's, binding)
1. **A strange fact building to ONE twist:** your mouth is about to water -> picture / cut / bite -> feel that? -> spit glands on for a fruit
   that isn't there -> (twist) there is no lemon, just a word: your brain made it real -> did it work on you?
2. **CAMERA:** 4 cuts; travel, LAND, then the key word on a STILL camera: water 28, lemon 65, cut it open 90-99, sour bite 149-160, feel that
   190-197, spit glands 226-259, isn't even there 292-306, Now 359, no lemon 406-411, just a word 429-439, brain made it real 469-488, mouth
   believed it 522-541, did it work 566-573, tell me below 601-612. Glides >= 16 frames, eased, never through anything. THE LOOP glides
   634-652 back to C1hook (no cut).
3. **LIGHT:** golden hour on THE MARKET STREET (the LOW SUN DISC at the end of the street, long warm shadows across the cobbles toward the
   lens, blue shade under the awnings, haze + motes) -> **THE TURN on "Now" 359 (C3stall, the cause in frame): the lemon goes POOF and at the
   same moment THE STRING LIGHTS pop on (359-365) while the sky drops to a BLUE DUSK ("golden" -> "dusk" 361-381; BRIGHT: warm bulb pools)**
   -> dusk through the peak + the ask -> **THE LOOP: lights off 632-638, gold back 634-652, the lemon pops back 636-642** = frame 0.
4. **THE MEME only at the peak (395-548): "THE PHANTOM LEMON"** (new: no earlier short has a phantom object / thought-bubble word / brain
   hologram): BEAN's hands are suddenly EMPTY (stare at the open palms, pat the air, peek under THE CRATE); "NO LEMON"; a round THOUGHT
   BUBBLE shows only the WORD "LEMON" while his mouth still forms a drool-drop; PAL's deadpan SLOW head-shake; "JUST A WORD"; THE BRAIN (round,
   tiny round glasses) pops into the bubble and PROUDLY projects a HOLOGRAM LEMON over his palms; MIND-BLOWN (puffs, palms beside the head);
   "mouth believed it": the drool-drop, BEAN embarrassed, PAL smirks. HARD CUT 553.

## Lessons (binding; see EYETWITCH_QA.md A1-A6, B1-B13, C1-C9)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the rising lemon (0-44, 636-659), the cut + halves (89-138), the bite
  lift (124-184), the poof hand-off (355-365), the empty palms / pat / peek (395-433), the hologram palms (476-549), MIND-BLOWN (489-514),
  the loop hand-off (628-646).
- **No 1-frame pops / flips; no ghost torso or blink in-betweens.** Overlays pop with an overshoot and are SETTLED (exactly 1, no blur, no
  scaling) on their key word.
- **Labels appear only after the camera LANDS, >= 6 % of the frame height:** "LEMON" (65), "CUT" (90), "SOUR!" (149), "SPIT GLANDS: ON"
  (233, the "ON" pill lights 259), "NO LEMON" (406), "JUST A WORD" (439), "DID IT WORK?" (573), "TELL ME" (601). **Captions never on a label**
  (CAP_Y per range in Lemon.tsx).
- **No prop covers a face** (the lemon + halves under the chin, the inside bubble beside BEAN's cheek, the thought bubble above his head, the
  labels, the bubble). Faces never cropped (whole head in C2sour).
- **The light's cause stays in frame** at the turn (C3stall: the stall lights + an overhead string + THE SUN DISC + BEAN's hands).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark`). No sun, bulb, label or fx
  there.
- **No floating box sets:** the street is closed (house fronts both sides, roofs, a painted far end, cobbles reaching the lens).
- **No dark halo round heads, no haze veil over a face / label.** Long holds need secondary life (breathing, the bulbs' hum, motes, blinks:
  BLINKS / PAL_BLINKS; blinks skipped while wide / squeezed shut).
- **Captions never hang across a cut** (Lemon.tsx CAP_ISSUES must stay empty).
- **THE LOOP is seamless (659 -> 0).** 659 is PRIME: **LOOP_N 20 cycles of CYC_P 32.95 frames** (BEAT_P 16.475 = 109.26 BPM, 40 beats).
  Periodic motion uses `cyc(f)` / `cycSin(f)` (THE SHIVER = `cycSin(f, SHIVER_MULT 6)`) or is still at 0 and 659. Never `f % CYC_P`. At 659
  == frame 0: camera C1hook, look "golden", lights off, the whole lemon rising (lemonAt.rise loop-wrapped), eyes wide, the drool glint.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/lemon/genwords.py). W / WF (start s / frames), WE / WEF (ends);
  repeats get a number (a2..a4, your2..your4, that2, now2, there2, lemon2, just2, it2..it4, mouth2, on2).
  - Starts: Your 0, mouth 7, is 14, about 18, to 25, water 28, Picture 51, a 63, lemon 65, Cut 90, it 96, open 99, Now 122, take 128, a 135,
    big 139, sour 149, bite 160, Feel 190, that 197, Your 219, spit 226, glands 233, just 243, switched 248, on 259, for 273, a 278, fruit
    280, that 287, isn't 292, even 300, there 306, Now 359, the 365, weird 369, part 376, There 395, is 402, no 406, lemon 411, Just 429, a
    436, word 439, Your 463, brain 469, made 479, it 484, real 488, and 511, your 517, mouth 522, believed 530, it 541, Did 566, it 571, work
    573, on 580, you 584, Tell 601, me 608, below 612 (ends 624).
  - Pauses: water.->Picture 41-51, lemon.->Cut 78-90, open.->Now 110-122, bite.->Feel 171-190, that?->Your 207-219, there.->Now 316-359
    (THE BREATH), part.->There 387-395, word.->Your 451-463, real...->and 501-511, it.->Did 547-566, you?->Tell 592-601, below. 624-659
    (THE LOOP).
- **Timeline + contracts: src/videos/lemon/story.ts.** Key everything off it. NEVER hard-code seconds. **No compat block.**
- **world.ts / Lemon.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (covers labels, thought
  bubble, comment bubble); the `dbg` camera (sets.ts; 8th value = roll).
- **glyph.ts (lead):** drawSparkle, drawPlate, ... (reads BN_PAL = LM_PAL).
- **Placeholders (all compile + render; every owned module is a LEAD PLACEHOLDER with a BUILD header):**
  - sets_market = THE MARKET STREET shell (cobbles, two house-front rows with roofs + dusk copies, the painted far end + THE SUN DISC (golden)
    + its dusk copy, THE STRING LIGHTS: garland lines + bulb spheres coloured by bulbOn). lightfx_place = MarketFx (sun core / halo glows,
    street haze, one glow per bulb (bulbOn), sun / stall / street pools, motes).
  - props = THE STALL (counter, stepped top, solid back panel, wall-mounted striped awning slats + scallops), fruit crates (incl. a lemon
    crate), BEAN's drum stool, THE CRATE on its barrel, a side crate stack.
  - BEAN + PAL = the seated card kit (cast_lm_bean): seats (PAL stands behind the counter: his card is the same kit with a higher hip; lap
    hidden), dot eyes, moods, THE LEMON (whole / halves / notch / flicker / hologram), THE SOUR FACE, THE DROOL-DROP, the empty palms,
    MIND-BLOWN, the gulp, PAL's apron + deadpan shake. fx = the cut swoosh + juice droplets, sour sparks, THE INSIDE BUBBLE + THE SALIVA
    PUMPS, THE POOF + the pop-back, mind-blown puffs, the gulp ring. ov_* = rough working overlays (ov_thought = THE THOUGHT BUBBLE + THE
    BRAIN + the sparkle beam).
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/eyetwitch (the seated kit, labels, bubble), src/videos/fearsmell (wide eyes, overlays, ov_kit).
  Copy what you reuse INTO your sandbox under your own prefix.

## Place (one world offset)
| place | offset | shots | what |
|---|---|---|---|
| MARKET | (0,0,0) | 1-5 | camera looks toward -z (down the street to THE LOW SUN). House fronts at MK_X0 -3.3 / MK_X1 3.3, the painted far end at MK_END_Z -32, cobbles to MK_FRONT_Z 8. **THE STALL** STALL_C [0.75, 0, -0.7], 1.8 w x 0.95 h x 0.62 d, back panel 2.3 tall, awning at AWNING_Y 2.05 (depth 0.75). **BEAN** on his drum stool BEAN_SEAT [-0.35, 0.5, 0.05] (STOOL_R 0.22); **PAL** behind the counter PAL_SEAT [0.85, 0.73, -1.15] (head ~0.85 above the seat). **THE CRATE** CRATE_C [-1.0, 0.5, 0.15] (0.5 x 0.28 x 0.36) on a barrel r 0.24. THE INSIDE BUBBLE INSIDE_C [-0.88, 1.5, 0.2] r 0.26. LIGHT_ROWS: row 0 = THE STALL LIGHTS along the awning edge, rows 1-5 cross the street overhead (BULB_N 14 per row, BULB_R 0.055). THE LEMON LEMON_R 0.1 x LEMON_RY 0.085 (drawn 1.35x). Sun bearing 267 / el 6; dusk key 262 / 55 (the bulbs). |

## Shot table
| shot | frames | look | cameras (first pass) | content |
|---|---|---|---|---|
| 1 | 0-138 | golden | C1hook STILL 0-44 -> glide 44-60 -> C1lemon STILL 60-138 | frame 0: BEAN + THE LEMON rising at his chest, eyes WIDE, drool glint, THE SUN DISC down the street; hook text 0-72 (WATER punch 28); **"PICTURE A LEMON": shine sweep 58-70, BEAN delighted, "LEMON" ON 65** (below the lemon); **"CUT IT OPEN": the round SWOOSH 89-95 (no knife) -> two HALVES 95-101 + juice droplets ON 96, "CUT" ON 90** (top); "Now take a...": eyes shut (eager), the right half lifted 124-136 to just under the chin; HARD CUT 138 |
| 2 | 138-219 | golden | C2sour STILL 138-219 | **THE BITE (implied by the cut: a round notch from 138), the chew 138-146, THE SOUR FACE 144-184 (FULL ON "sour" 149: squeezed happy-arc eyes, sucked cheeks, a tiny closed squiggle mouth, the shiver, sour sparks, the head shrink 146-152 + POP 168-172), "SOUR!" ON 149**; the halves down 172-184; **"FEEL THAT?": the knowing look into the lens 184-214 + the drool-drop glint ON 197**; HARD CUT 219 |
| 3 | 219-395 | golden -> dusk 361-381 | C3inside STILL 219-270 -> glide 270-288 -> C3stall STILL 288-395 | **THE INSIDE BUBBLE pops open 219-225** beside BEAN's cheek: **THE SALIVA PUMPS wake 226-230, PUMP (2 Hz ON "glands" 233 -> 4 Hz ON "on" 259) with round droplet fountains; "SPIT GLANDS: ON" ON 233, the "ON" pill lights ON 259**; BEAN curious; bubble closes 268-274; the glide out to the stall; **the halves FLICKER to a dotted outline 292-318 ("isn't even there")**, BEAN suspicious; THE BREATH 316-359 (a tiny flicker 336-340); **"Now" 359: THE POOF + the string lights on + dusk**, BEAN startled, BEAN + PAL look up 368-386 |
| 4 | 395-553 | dusk | C4meme STILL 395-553 | **THE PHANTOM LEMON** (rule 4): empty palms 395-413, **"NO LEMON" ON 406**, the pat 409-423, the peek under THE CRATE 417-433; **THE THOUGHT BUBBLE 431-547 ("LEMON" word) + "JUST A WORD" ON 439**, dreamy + drool 434-458, PAL's slow head-shake 432-456; **THE BRAIN 461-468 (ON "brain" 469, glint 470), the sparkle beam 476-488 + THE HOLOGRAM 479-549 (FULL ON "real" 488)**; MIND-BLOWN 489-514; **"mouth believed it": drool glint 522, embarrassed 518-549, PAL smirks**; HARD CUT 553 |
| 5 | 553-659 | dusk -> golden 634-652 | C5ask STILL 553-634 -> loop glide 634-652 -> C1hook 652-659 | BEAN turns to the lens (553-562), a cheeky grin; **"DID IT WORK?" + the drawn lemon icon ON "work" 573**; **"TELL ME" + the chevron ON "Tell" 601** (bob from 603); THE GULP 613-626 (+ ring 616); bubble + chevron out 628-633; THE LOOP: lights off 632-638, gold 634-652, the lemon pops back 636-642, eyes wide 646-656 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
water 28 (HOOK_PULSE), lemon 65, Cut 90, open 99, big 139 (cut 138), sour 149, Feel 190, that 197, Your 219 (cut), glands 233, on 259,
isn't 292, there 306, Now 359 (THE POOF + THE LIGHTS), no 406 (cut 395), word 439, brain 469, real 488, mouth 522, believed 530, work 573
(cut 553 before Did 566), Tell 601, below 612. Camera kicks 149 / 359 / 493.

## Key reads (at phone size)
- C1hook: BEAN's face + the rising lemon + THE SUN DISC, all below the hook band; nothing in the watermark.
- C1lemon: BEAN + THE LEMON big at his chest + the stall corner + PAL behind; "LEMON" below the lemon, "CUT" at the top, the swoosh readable.
- C2sour: the WHOLE head (hair, ears, chin) + THE SOUR FACE + the bitten half under the chin (never over the mouth); "SOUR!" clear of it.
  **First pass: the halves are too big in this framing and overlap his chin / cheek; "SOUR!" lands low (over the halves): fix in the cam
  pass + cast (lift offset) + ov_labels.**
- C3inside: BEAN's head + THE INSIDE BUBBLE (the two pumps readable), "SPIT GLANDS: ON" at the top.
- C3stall: BEAN + the halves + THE STALL + PAL + the stall lights + a street string + THE SUN DISC in ONE vertical frame.
- C4meme: BEAN's palms at chest + THE CRATE + PAL's face; THE THOUGHT BUBBLE above BEAN's head (THOUGHT_SCR), "NO LEMON" top, "JUST A WORD"
  bottom, the beam curving round his cheek on the open side.
- C5ask: BEAN looking into the lens, "DID IT WORK?" top (BUBBLE_SCR .22), "TELL ME" + chevron (TELL_SCR .7) clear of his face.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `lemonAt` {mode, show, rise, shine, open, lift, notch, flicker, holo}, `cutAt` {swoosh, splash},
  `sourAt` {chew, k, shiver, jit, sparks, headSc}, `droolAt` {k, glint}, `pumpAt` {open, wake, rate, ph, splash, on}, `poofAt` {k, back},
  `bulbOn(t, u)`, `lightsAt` {k, hum}, `dusk(t)`, `emptyHandsAt` {stare, pat, under}, `thoughtAt` {k, word, brain}, `brainAt` {k, glint,
  proud, beam, holo}, `shakeAt` {k, ang}, `mindblownAt` {k, puffs}, `gulpAt` {k, ring}, `lookCamAt`, `bubbleAt`, `arrowAt` {k, bob},
  `beanMoodAt` {wide, wow, eager, chew, sour, feel, curious, sus, startled, lookUp, stare, pat, under, dreamy, amazed, mindblown,
  embarrassed, lookCam, grin, gulp}, `palMoodAt` {watch, lookUp, deadpan, smirk}, `labelsAt` {lemon, cut, sour, glands, glandsOn, noLemon,
  justWord}, `blinkAt`, `palBlinkAt`; helpers `cyc`, `cycSin`, `slamAt`, `labelAt`, `labelFrom`, `popScale`, `wob`, `k1`, `wrapF`, `exitK`,
  `ovOp`.
- **story.ts anchors (world):** `seatAt(who, id)`, `headRestPt(who, id)`, `beanHeadPt`, `lemonRestPt`, `stallPt`, `cratePt`, `insidePt`,
  `bulbPt(i, u)`, `sunDiscPt`, `inShot(id)`; constants MK_*, STALL_*, AWNING_*, SEAT_Y, STOOL_R, BEAN_SEAT, PAL_SEAT, CRATE_*, BARREL_R,
  INSIDE_C, INSIDE_R, LIGHT_ROWS, STALL_LIGHTS, BULB_N, BULB_R, SIT_HEAD_DY, LEMON_R, LEMON_RY; the overlay spots LEMON_SCR, CUT_SCR,
  SOUR_SCR, GLANDS_SCR, NOLEMON_SCR, JUSTWORD_SCR, THOUGHT_SCR, BUBBLE_SCR, TELL_SCR; palette LM_PAL (= BN_PAL).
- **sets (a):** `MARKETD`, `worldSun`, `rigAt`, `duskRigAt`, `inWatermark`; sets_market `MarketShell`; lightfx_place `loopT`, `hookW`,
  `cornerK`, `MarketFx`.
- **props / overlays (b):** props self-contained (`Props`); ov_kit `textW`, `fitLine`, `Word`, `solve`, `facesOver`, `MIN_CAP`; ov_labels
  `Labels`; ov_thought `Thought`; ov_bubble `Bubble`.
- **cast (c):** `headAt(id, t, who)`, `nosePt(id, t, who)`, `mouthPt(id, t, who)`, `handAt(id, t, side, who)`, `lemonAt3(id, t)` (world,
  null while gone), **`lemonScr(id, t)` ([x, y, r] in 1440 x 2560 px: ov_thought's beam target)**, `headScr`, `beanAt`, `castAt`, `Who`;
  cast_lm_bean `seatK`, `SITTERS`, `Sitter`, `sitAt`, `drawMitt`, `mittShape`, `wideEye`, `sweatDrops`, `LEMON_DRAW`, `DROOL_HP`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOUR MOUTH / IS ABOUT TO / WATER" (hook), "LEMON", "CUT", "SOUR!", "SPIT GLANDS: ON" (the "ON" in a pill that lights), "NO LEMON", "JUST A
WORD", the word "LEMON" inside THE THOUGHT BUBBLE (yellow letters), "DID IT WORK?" (+ a DRAWN lemon icon, never an emoji font), "TELL ME"
(+ a drawn round chevron), the captions, the watermark. No text on the market, the stall, the crates, the awnings, the apron, the fruit.

## Looks (looks.ts; first pass in place)
- **golden** (shots 1-3 to 361, shot 5 from 652 = THE LOOP): the low warm sun at the end of the street (267 / 6), THE SUN DISC, long shadows
  toward the lens, blue shade under the awnings, haze + motes.
- **dusk** (381-634): THE STRING LIGHTS on: warm bulb glows + pools on the cobbles / the stall, the sky + far street a soft BLUE DUSK (lit
  windows), key from the bulbs (262 / 55); faces BRIGHT, never murky, never dark.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/lm_<name>/videos/lemon/` (with videos/bridge and videos/common incl.
HookText.tsx; entry `src/sandboxes/lm_<name>/index.tsx`). Sandboxes: **lm_sets, lm_interior, lm_cast.** The merge base is
**/home/user/lookmatch/lemon_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_lm*` / `lightfx_lm*`; b `props_lm*` / `ov_*`; c `cast_lm*` /
  `fx_lm*`.
- Do NOT edit story.ts, world.ts, Lemon.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/lemon (the lead's), src/videos/{eyetwitch,fearsmell,laugh,mosquito,ears,planefood,brainwash,brainfuel,hotel,
  dreams,past,bones,upside,babymem,stomach} or any other short, any other sandbox, src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **DISK IS LIMITED (~27 GB free; each bundle ~1.3 GB):** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp;
  check `df -h /` first. Note the bundle folder list before you render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose
  bundle.js names YOUR sandbox path `sandboxes/lm_<name>` (and the org.chromium.* / remotion-*-assets* dirs YOUR run created, by name +
  time), and your stills. Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/lemon/<name>/; never shared scratchpad scripts or scratchpad root files).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | lm_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_market** (placeholder), sets_kit, sets_mat + new sets_lm*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_lm*) |
| b INTERIOR / PROPS + overlays | lm_interior | `props.ts`, `props_*.ts` (props_kit + new props_lm*), `ov_*.tsx` (**ov_labels**, **ov_thought**, **ov_bubble**), ov_kit.ts |
| c CAST + FX | lm_cast | `cast.ts`, `cast_*.ts` (**cast_lm_bean** + the kit files cast_rl_* / cast_tn_* / cast_dm_* / cast_nb / cast_bean / cast_bsb / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_lm*) |
| lead | (src/videos/lemon) | `story.ts`, `world.ts`, `Lemon.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, label, bubble and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| THE MARKET STREET shell: cobbles, house fronts both sides (shutters, lit windows at dusk, shop awnings on the facades: no text), roofs, trees / planters, the painted far end (hazy square) | a | sets_market |
| THE SUN DISC + its dusk change; the sky (both looks) | a | sets_market (+ looks sky) |
| THE STRING LIGHTS (fine ink garland + round bulbs, off cream -> warm glowing by bulbOn; row 0 = THE STALL LIGHTS along the awning edge) | a | sets_market |
| all light: sun glows, bulb glows + pools, haze, motes; both looks; the dusk ramp 361-381 + back 634-652 | a | lightfx / lightfx_place / looks |
| THE STALL (solid counter, stepped top, solid back panel, wall-mounted scalloped striped awning: NO poles) | b | props |
| the fruit crates on the stall (round lemons, oranges, apples, limes, plums, grapes: no stickers) + the side crate stack | b | props |
| BEAN's DRUM STOOL; THE CRATE (oranges) on its FAT BARREL | b | props |
| "LEMON", "CUT", "SOUR!", "SPIT GLANDS: ON" (+ the "ON" pill lighting on labelsAt.glandsOn), "NO LEMON", "JUST A WORD" (labelsAt) | b | ov_labels.tsx |
| THE THOUGHT BUBBLE (round cloud lobes + tail dots to BEAN's head, the word "LEMON" in yellow letters), THE BRAIN (round, tiny round glasses, glint, proud), THE SPARKLE BEAM (round sparkles to cast `lemonScr`) | b | ov_thought.tsx |
| THE COMMENT BUBBLE "DID IT WORK?" + the drawn lemon icon (bubbleAt) + "TELL ME" + the round chevron disc (arrowAt) | b | ov_bubble.tsx |
| BEAN (coral long-sleeved shirt, cream cuffs, navy trousers; faces: wide, wow, eager, chew, THE SOUR FACE, feel, curious, sus, startled, look-up, stare, pat, peek, dreamy, amazed, mind-blown, embarrassed, look-cam, grin, gulp; THE DROOL-DROP) | c | cast_lm_bean |
| PAL the vendor (teal shirt, ginger curls, cream bib APRON (no text); faces: watch, look-up, deadpan head-shake, smirk; mittens clasped at chest above the counter) | c | cast_lm_bean |
| THE LEMON in BEAN's mittens (whole + rise + shine sweep, the two HALVES (slice discs + segment wedges), the bite-notch, the dotted-outline FLICKER, THE HOLOGRAM lemon over his palms) | c | cast_lm_bean (lemonAt3 / lemonScr) |
| the CUT SWOOSH (round arc, no knife) + juice droplets, the SOUR SPARKS, THE INSIDE BUBBLE + THE SALIVA PUMPS (round blue blobs, big eyes, droplet fountains, the ON burst), THE POOF + the pop-back sparkle, MIND-BLOWN PUFFS, THE GULP RING | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox lm_sets)
Build THE MARKET STREET (sets_market: lush, sunny, colourful facades + awnings, cobbles, THE SUN DISC low at the far end, the string lights
with a readable pop-on along each string at 359-365 and off 632-638) and the light (golden hour; the bright warm-bulb + blue-sky "dusk" look
after 359; back to golden on the loop). Faces bright in both; the watermark corner plain. Check frames 0, 30, 70, 100, 160, 240, 300, 355,
359, 362, 370, 381, 450, 520, 600, 634, 645, 658.

### b. INTERIOR / PROPS + overlays (sandbox lm_interior)
Build props.ts per its header (THE STALL with no poles, crates of round fruit with no stickers, the drum stool, THE CRATE on its barrel) and
the overlays (six labels, THE THOUGHT BUBBLE + THE BRAIN + the beam, THE BUBBLE + CHEVRON). Every overlay >= 6 % and SETTLED on its key
word; never over a face or a mouth; the "ON" pill lights ON 259; the thought bubble's word reads at phone size. Check 65, 90, 149, 233, 259,
406, 439, 469, 488, 520, 573, 601, 612, 630.

### c. CAST + FX (sandbox lm_cast)
Rebuild BEAN + PAL (frame 0's wide eyes at the rising lemon; THE LEMON at every stage (whole / shine / halves with segment discs / the notch /
the flicker / gone / hologram / the pop-back); THE SOUR FACE = the comedy core (must be FUNNY + cute: a full-face pucker, happy-arc squeezed
eyes, sucked-in cheeks, a tiny closed knot mouth, the shiver, the head shrink-then-pop); the knowing look; the drool-drop (round only);
startled / look-up; empty palms / pat / peek under THE CRATE; dreamy; amazed; MIND-BLOWN (palms beside the head, never touching it);
embarrassed; grin + gulp; PAL's deadpan head-shake + smirk) and the fx per fx.ts (THE SALIVA PUMPS must be CUTE: round, wide, big eyes,
droplet fountains, never jets). First pass: the halves read too big in C2sour (they cover the chin): shrink / move the lift to the side.
Safety first: every hand pose + in-between at 0.4. Check 0, 20, 44, 65, 92, 100, 130, 145, 150, 160, 175, 195, 230, 260, 295, 340, 359,
362, 375, 400, 415, 425, 440, 470, 488, 500, 525, 560, 600, 616, 640, 650, 658.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (face + rising lemon + sun disc below the
hook band), C2sour (whole head + the bitten half under the chin + "SOUR!" room), C3inside (bubble vs head), C3stall (stall + lights + sun +
BEAN + PAL in one vertical frame), C4meme (thought bubble room above BEAN + PAL's head-shake + "JUST A WORD" at the bottom), C5ask (bubble +
chevron vs his face), the loop glide 634-652, CAP_Y.

## AUDIO (sound agent; audio = /home/user/lemon-short/audio/mix.wav, muxed by out/runlemon.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/eyetwitch-short/audio** (the .py files ONLY: build.py, dsp.py, instruments.py, sfx_gen.py; NOT
  its wavs, mix.wav, stems, build.log or __pycache__) into **/home/user/lemon-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, NO HUMAN VOICE (real OR synthesized)**; no formant /
  vowel synthesis that reads as a voice (the market ambience = filtered noise + synthesized clinks / birds-free chirps only, NEVER voice-like
  chatter). No recognisable melody of any real song, jingle, film / TV / game cue. **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 659, DUR 21.9667 s, N = 1054400 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1054400`
  and `abs(DUR - 659/30) < 1e-6`. **CUTS = [0, 138, 219, 395, 553, 659]** (all hard). Key the cues off this brief, the beat grid and story.ts:
  BEAT, BLINKS, lemonAt, cutAt, sourAt, droolAt, pumpAt, poofAt, bulbOn / lightsAt, dusk, emptyHandsAt, thoughtAt, brainAt, shakeAt,
  mindblownAt, gulpAt, lookCamAt, bubbleAt, arrowAt, labelsAt. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (20.95 s, mono, centred). **NOT voice_raw.wav or any *_raw file.** The pause is in it ("there." ends 316, "Now"
  359).

**Output and checks:**
- **mix.wav: exactly 1054400 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak), with wave (frames == 1054400), AND with a test AAC encode (`ffmpeg -i mix.wav -c:a
  aac -b:a 256k test.m4a`, then ebur128 on it: TP must still be <= -1.0 dBTP so AAC never clips; delete test.m4a after).

**THE SCORE (a FRESH sound: not the Eyetwitch lo-fi Rhodes):**
- **Beat grid 109.26 BPM** (story BPM; BEAT_P 16.475 frames). **Exactly 40 beats per 659-frame loop: beat b at b x 26360 samples**
  (BEAT_SAMPLES). Frame 0 = a downbeat. Place notes on the sample grid (never round beats to whole frames).
- **An ORIGINAL sunny MARKET GROOVE:** bossa-ish nylon-GUITAR / UKULELE-like PLUCKS (Karplus-Strong, bright, syncopated), a round woody
  MARIMBA hook (an original 2-bar phrase), a soft SHAKER (16ths, swung a touch) + a light rim click, a round UPRIGHT-BASS-like plucked bass
  (root-fifth bounce). Major, sunny, playful; never loud.
- **THE SIGNATURE "SOUR" SQUEEZE MOTIF:** a short squeezed, pitch-bending marimba / pluck figure that BENDS DOWN and wobbles (a cartoon
  pucker in sound: quick downward pitch bend + a fast vibrato shiver), used ON "sour" 149 (full), echoed small on "Feel that?" 197 and on
  "mouth believed it" 522, and as a tiny tag before the loop.
- **0-359: GOLDEN** (the full groove). **316-359 THE BREATH:** the groove thins to bass + shaker + a sparse pluck.
- **359 "Now": THE POOF + THE STRING-LIGHT HUM:** the groove returns DUSKIER (a low-passed marimba, a warm pad, softer shaker) through 634.
- **395-553 THE PHANTOM LEMON:** a sparse mysterious-funny groove (bass + soft marimba + dreamy bell pad), a shimmer bed under the
  hologram 479-549, a short stop for the deadpan head-shake 432-456 (bass only).
- **553-634: the playful question groove** (dusk), **634-659: back to golden** (full groove) building into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a bright marimba + pluck downbeat chord + a round "lemon POP" (a bright bubbly pop) + a sparkly
"TING" on the lemon's shine, ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms, layered with a soft low thump. It is
ALSO the loop landing: 634-658 (the lemon pops back 636-642, the rise) builds into it.

**THE AMBIENCE (stem_amb):** a soft synthesized OUTDOOR MARKET: a light airy street bed (band-passed filtered noise with slow swells,
**NO voices, nothing voice-like**), occasional soft crate-wood knocks and fruit-in-crate thumps (sparse, panned), a soft breeze; after 359
the STRING LIGHTS' soft warm HUM (loop-safe); golden again after 634. Loop-safe at 0 / 659.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key word:
your mouth is about to water, picture a lemon, cut it open, big sour bite, feel that, spit glands just switched on, isn't even there, now the
weird part, there is no lemon, just a word, your brain made it real, your mouth believed it, did it work on you, tell me below.

**Cuts and the loop:** gate at the hard cuts 138 / 219 / 395 / 553 with a 3-4 ms gate. **THE LOOP:** the last 0.3 s flows into frame 0's
hit. No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-60** | **THE FRAME-0 HIT** (marimba + pluck downbeat + lemon POP + shine TING); the lemon rising (a soft rising pluck arpeggio 0-22); **WATER punch 28** (a small bright marimba sting + a single round water-drop "plink"); the glide 44-60 (a short soft swell) |
| **60-90** | **"LEMON" label pop 65 + the shine sweep 58-70** (a glassy shimmer "ting"); BEAN delighted (a happy little pluck) |
| **89-122** | **THE CUT SWOOSH 89-95** (an airy filtered "swish" arc, no metal / no blade sound) **+ "CUT" pop 90** -> **the halves part 95-101 + JUICY SPLASH ON 96** (a bright wet "splish" of round droplet plinks: synthesized, short); BEAN delighted 99-118 |
| **122-138** | "Now take a...": eager (a held rising pluck tremolo, building suspense); HARD CUT 138 (gate) |
| **138-184** | **THE BITE on the cut 138** (a crisp juicy "crunch-squish" made of filtered noise bursts, short); the chew 138-146 (two soft muffled squishes); **"SOUR!" ON 149 = THE SOUR SQUEEZE MOTIF (full) + a camera-kick whump + a SOUR SHIVER** (a fast trembling high pluck tremolo 149-180, cycSin(f, 6)-locked) + the sour sparks (tiny fizzy pings 149-176); the head pop 168-172 (a springy "bwoip") |
| **184-219** | "Feel that?": the knowing look (a sly two-note marimba wink) + **the drool-drop glint ON 197** (a tiny bright "ting" + a soft round "plip") + the small sour motif echo; HARD CUT 219 (gate) |
| **219-274** | **THE INSIDE BUBBLE pops open 219-225** (a soft bubbly "bloop"); **THE SALIVA PUMPS wake 226-230** (two cute rising "boop?"s); **PUMPING: one soft wet "BLUB" per pump stroke, LOCKED to pumpAt.ph** (2 Hz from "glands" 233 -> 4 Hz on "on" 259, pitch rising a touch), each with tiny round DROPLET plinks; **"SPIT GLANDS: ON" pop 233**; **the "ON" pill lights ON 259** (a bright switch "click-ding" + the pumps' burst); the bubble closes 268-274 (a soft reverse bloop) |
| **270-359** | the glide 270-288 (a soft swell); **the FLICKER 292-318** (a glitchy dotted "blip-blip" shimmer each time the halves turn into a dotted outline, a soft "pop-in" back), a tiny one 336-340; THE BREATH 316-359: the groove thins |
| **359-395** | **"Now" 359: THE POOF** (a big soft round "POOF" of filtered noise + a sparkly tail as it drifts apart 362-378) **+ THE STRING LIGHTS pop on 359-365** (a quick rising ripple of tiny warm "tink"s along the strings into a warm electric HUM, loop-safe) + the camera kick whump; the sky to dusk 361-381 (a soft airy downward filter sweep on the ambience); BEAN startled (a tiny "bip!"); looking up 368-386 (a questioning two-note pluck); HARD CUT 395 (gate) |
| **395-433** | **"NO LEMON" 406: a cartoon "BOING" + a deflating "womp"** (the empty palms); the pat 411-421 (soft hollow air-pats: muffled thuds on the beat); the peek under THE CRATE 417-433 (a wooden creak + a tiny "hmm?" pluck, never a voice) |
| **431-462** | **THE THOUGHT BUBBLE pops 431-437** (a soft round "thought POP" + a dreamy bell chime); **"JUST A WORD" pop 439** + the drool glint 439 (a tiny plip); PAL's slow head-shake 432-456 (two slow dry "tsk"-free wooden ticks, the groove drops to bass only = the deadpan) |
| **461-514** | **THE BRAIN pops in 461-468** (a bouncy "bloop") + **glasses glint 470** (a bright ting); **THE HOLOGRAM 476-488: a rising sci-fi SHIMMER** (FM bell sparkles + a soft swelling pad, the sparkle beam's tiny pings) FULL ON "real" 488, a soft shimmer bed to 541; **MIND-BLOWN 489-514: a big soft "mind-blown POOF"** (round puffs: a stereo burst of soft poof noises + a descending sparkle) + the camera kick 493 |
| **511-553** | "mouth believed it": the drool glint ON 522 (a ting) + the small sour motif echo; embarrassed (a wobbly bendy pluck 520-545); the hologram + the bubble out 541-549 (soft reverse shimmer + pop); HARD CUT 553 (gate) |
| **553-634** | BEAN turns to the lens 553-562 (a warm pluck chord); **THE COMMENT BUBBLE pops 567-573** (a round TikTok-like "pop" + a tiny bright chime ON "work" 573); **"TELL ME" + the chevron ON 601** (a pop) + **the CHEVRON BLIPS from 603** (soft rising-falling blips on each hop, ~2.2 Hz, light); **THE GULP 613-626** (a cartoon "GULP" = a short round low pitch-dropping bloop, synthesized, never a throat / body recording) + the gulp ring pop 616; bubble + chevron out 628-633 (two soft reverse pops) |
| **632-659** | THE LOOP: the string lights switch off 632-638 (a descending ripple of tiny "tik"s, the hum winds down), gold back 634-652 (the dusk filter sweeps open, the full groove returns); **the lemon pops back 636-642** (a bright springy "pop!" + sparkle); the glide 634-652 (a soft swell); the rise leads straight into frame 0's hit (THE LOOP) |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.lm.json | grep -v TS6133 | grep -E 'videos/lemon|lm_'
```

It must print nothing. tsconfig.lm.json includes src/videos/lemon and src/sandboxes/lm_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/lm_<name>/index.tsx COMP=LemonShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/lemon/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Stills land as `x_<frame>.jpg`. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 14 / 28 / 44 / 60 |
| the lemon + the cut | 65 / 80 / 90 / 96 / 100 / 120 / 132 |
| THE SOUR FACE | 140 / 149 / 160 / 170 / 180 / 197 / 210 |
| the inside bubble | 222 / 233 / 250 / 259 / 270 |
| the flicker + THE TURN | 288 / 295 / 306 / 340 / 359 / 362 / 370 / 381 |
| THE PHANTOM LEMON | 400 / 406 / 415 / 425 / 439 / 450 / 469 / 488 / 500 / 522 / 545 |
| the ask | 560 / 573 / 601 / 610 / 618 / 630 |
| the loop | 636 / 642 / 650 / 658 |
