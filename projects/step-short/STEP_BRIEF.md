# "Step" (YOUR BRAIN INVENTED A STEP: the "missing step" jolt. You step on a stair that isn't there, your foot slams down into nothing, your whole body lurches, your heart jumps. THE TWIST: your brain had ALREADY BUILT that step. It predicted the floor before your foot got there and it was wrong, so you were walking on a GUESS. Ends with a question: "Has this ever happened to you? Tell me below." (predictive motor control / cerebellar forward models: Wolpert, Miall & Kawato 1998, Trends in Cognitive Sciences; Wolpert & Flanagan 2001, Current Biology)): build brief (shared by all agents)

Comp **StepShort** (src/videos/step, Step.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 648 frames =
21.6 s**, mix **exactly 1036800 samples @ 48 kHz**. Voice /home/user/step-short/voice/{voice.wav, words.json} (20.58 s, mono; the 0.8 s
pause is already in it: "jumps." ends 243, "Now" 286; **ignore every *_raw file**). Output /home/user/step-short/missing_step_2k.mp4 via
**out/runstep.sh** (chunks out/chunks_step, seams on the cuts 0 / 112 / 174 / 323 / 540 / 648).

**THE FORMAT (after "Eyetwitch" + "Lemon"; it must NOT look like the cafe or the market):** a NEW place (a hillside town's outdoor STONE
STAIRWAY at golden hour: wide shallow stone steps with flower pots, a house wall with ROUND wall-mounted lanterns, a LOW chest-high parapet
with the SEA + a hill RIDGE far below, THE LOW SUN DISC just above the ridge), motion from frame 0 (BEAN's front shoe ALREADY dropping into
empty air, eyes snapping WIDE, the camera dipping), NO FOLLOW SIGN, the COMMENT-BUBBLE ending ("HAPPENED / TO YOU?" + a drawn shoe-print icon,
"TELL ME" + a bouncing round chevron).

The story.ts header is part of this brief (it says everything below in more detail; every module's LEAD PLACEHOLDER header is the build spec).
Mirrors "Lemon" (LEMON_BRIEF.md + **LEMON_QA.md**) and "Eyetwitch" (**EYETWITCH_QA.md**), plus FEARSMELL_QA.md, LAUGH_QA.md, MOSQUITO_QA.md.
**Never touch src/videos/{lemon,eyetwitch,fearsmell,laugh,mosquito,ears,planefood,brainwash,brainfuel,hotel,dreams,past,bones,upside,
babymem,stomach} (or any other short) or any other sandbox, and never pkill chrome.**

**PREFIX NOTE:** tsconfig.sp.json + src/sandboxes/sp_* belong to "Spare". This short uses **tsconfig.stp.json** and sandboxes
**src/sandboxes/stp_{sets,interior,cast}**. Module file prefixes inside src/videos/step stay `sp` (cast_sp_bean, sets_stairs).

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Step.tsx): "YOUR BRAIN / INVENTED / A STEP"** ("A STEP" yellow), fully visible ON FRAME 0, A STEP
   punches ON "stair" (HOOK_PULSE, pulseBounce), gone by **HOOK_OUT 75**. Every face, the shoe + THE SUN DISC below HOOK_CLEAR_Y .36 in
   C1hook. Captions off 0-60 (CAP_OFF).
2. **LENGTH 21.6 s**, 5 shots, 4 HARD cuts: 112 "Your foot" (THE SHOE close-up), 174 "Your whole body" (THE LURCH), 323 "Your brain" (THE
   PEAK: THE GHOST STEP), 540 "Has this ever" (THE QUESTION). The pause 243-286 (THE BREATH, the wall hug) is the only long pause.
3. **Frame 0 = THE SCROLL-STOPPER:** BEAN at the top of the golden-hour stairway, mid-stride, his front shoe already dropping through the
   empty air where the next step should be, eyes snapping WIDE, the camera dipping; THE SUN DISC above the ridge behind him.

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up, no bumps on fists, no raised lone mitten.**
  The bump-free four-lobe mitten only (mittShape / drawMitt). Every arm transition through the shortest-path blend (mixArm / safeTurn).
- **Arms SHORT, BENT, SLEEVED.** THE FLAIL + THE WOBBLE = OPEN palms at SHOULDER height, splayed OUTWARD. THE WALL HUG = forearms on the
  chest-high parapet top. Arms never cross a face.
- **No hands at the belly / hips / crotch** (anyone). **Nothing stick- or tube-shaped at belly height** (no hand-rail, no posts, no poles:
  the lanterns are ROUND, wall-mounted, HIGH; THE GHOST STEP is a wide flat slab; THE SCROLL is fat + short; PAL's snack is a round disc at
  chest height).
- **LEGS short + chunky with ROUND shoes.** THE SLAM reads through the camera, a body squash / stretch, the BIG SHOE close-up and round dust
  puffs. Never long thin leg tubes, never a leg kicked up near anyone.
- **NO TONGUE. NO open mouth** (grins / winces / "oof" are closed curves). No brands / logos / text in the world (doors, pots, walls).
- **Faces fully in frame** (whole head in close-ups). Labels never over a face; tag + sticker <= 0.86 of the frame width (stack lines).
- **THE HEART JUMP = a round HEART ICON overlay ABOVE the head** (ov_fx), never on the chest.
- **No FOLLOW sign. No signs on poles. No hard light shafts** (soft feathered pools only). **THE SUN DISC is visible** (0-300, 620-648) +
  the lanterns after 293. **No black frames: "in the dark" = a BLUE VIGNETTE flash** (joltAt.flash 84-104).
- **THE LOOP is seamless (648 -> 0).** LOOP_N 20 cycles of CYC_P 32.4 frames (BEAT_P 16.2 = 111.11 BPM, 40 beats x 25920 samples). Periodic
  motion uses `cyc(f)` / `cycSin(f)` (+ `wrapF` for the loop run-up). Never `f % CYC_P`. At 648 == frame 0: camera C1hookTop, look "golden",
  lanterns off, sun up, the front shoe starting to drop, eyes wide.

## THE FACT (everyone must understand it)
- Your brain PREDICTS the ground before your foot lands (a forward model of the expected contact); the leg is already braced. When the step
  isn't there, the mismatch triggers the jolt / lurch (Wolpert, Miall & Kawato 1998; Wolpert & Flanagan 2001).
- On screen: "You just stepped on a stair that isn't there" = frame 0's dropping shoe; "That jolt in the dark?" = THE JOLT burst + "JOLT!" +
  the blue flash; "Your foot slams down into nothing" = THE SHOE close-up + "NOTHING"; "Your whole body lurches" = squash / stretch + flail +
  "LURCH"; "Your heart jumps" = THE HEART ICON + "BA-DUM!"; "Now the weird part" = the sun dips + the lanterns pop on; "Your brain had already
  built that step" = THE THOUGHT BUBBLE + THE BRAIN in a hard hat building the blueprint step + "PRE-BUILT"; "It predicted the floor..." =
  THE BLUEPRINT STEP appears under BEAN's real foot, he steps up SMUG; "...and it was wrong" = it BLINKS OUT, the wobble + freeze + plop +
  "WRONG!"; "You were walking on a guess" = THE BRAIN shrugs + "A GUESS"; "Has this ever happened to you? Tell me below." = THE BUBBLE + THE
  CHEVRON.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/step/genwords.py). W / WF (start s / frames), WE / WEF (ends); repeats
  get a number (that2, that3, your2..your5, the2, the3, foot2, there2, it2, you2, you3, on2, a2).
  - Starts: you 0, just 7, stepped 12, on 22, a 25, stair 27, that 36, isnt 40, there 47, That 69, jolt 76, in 85, the 87, dark 91, Your 112,
    foot 120, slams 128, down 142, into 150, nothing 156, Your 174, whole 180, body 187, lurches 195, Your 215, heart 222, jumps 230, Now
    286, the 293, weird 297, part 304, Your 324, brain 330, had 337, already 341, built 350, that 357, step 363, It 382, predicted 388, the
    399, floor 402, before 411, your 418, foot 422, got 429, there 434, and 463, it 468, was 471, wrong 475, You 496, were 500, walking
    504, on 513, a 516, guess 518, Has 541, this 547, ever 553, happened 560, to 570, you 573, Tell 590, me 596, below 599 (ends 612).
  - Pauses: there->That 59-69, dark->Your 103-112, nothing->Your 169-174, lurches->Your 210-215, jumps->Now 243-286 (THE BREATH), part->Your
    315-324, step->It 374-382, there...->and 444-463, wrong->You 487-496, guess->Has 530-541, you->Tell 581-590, below 612-648 (THE LOOP).
- **Timeline + contracts: src/videos/step/story.ts.** Key everything off it. NEVER hard-code seconds. **No compat block.**
- **world.ts / Step.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (covers screen fx, labels,
  thought bubble, comment bubble); the `dbg` camera (sets.ts; 8th value = roll).
- **Placeholders (all compile; every owned module is a LEAD PLACEHOLDER with a BUILD header):**
  - sets_stairs = THE STAIRWAY blockout (box steps, landing, house wall, parapet, sea / ridge / sun planes, lantern spheres coloured by
    lanternOn; the sun follows sunDiscPt(t)). lightfx_place = StairsFx (sun core / halo glows on sunDiscPt, sea haze, lantern glows, sun /
    wall pools, motes).
  - props = flower pots on the parapet + steps, two planters.
  - BEAN + PAL = the standing / seated card kit (cast_sp_bean, from lemon's seated kit): BEAN standing + walking with chunky legs and round
    shoes (the front shoe lifted by missAt), PAL seated on the parapet with his round snack; dot eyes, moods. fx = the JOLT burst, slam ticks
    + shock + dust, lurch ticks, THE GHOST STEP slab card, plop dust. ov_* = rough working overlays.
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/lemon (the seated kit, mittens, overlays), src/videos/eyetwitch. Copy what you reuse INTO your
  sandbox.

## Place (one world offset)
| place | offset | shots | what |
|---|---|---|---|
| STAIRS | (0,0,0) | 1-5 | the stairway climbs toward +z (toward the lens) to a TOP LANDING (y 0, z >= 0); steps (RISE 0.16, TREAD 0.55, STAIR_N 22) drop toward -z (SP_END_Z -60) down the hill to the town roofs, THE SEA (SEA_Y -14) and the RIDGE (RIDGE_Z -260, el 2.2 deg). Stair width SP_X0 -1.45 .. SP_X1 1.45, front SP_FRONT_Z 8; `floorY(z)`. Screen-left the HOUSE WALL (HOUSE_X -1.55) with 5 LANTERNS (LANTERN_R 0.11); screen-right the PARAPET (WALL_X0 1.45 .. WALL_X1 1.8, WALL_H 0.9 = chest-high). **BEAN** BEAN_TOP [-0.05,0,0.15] (shots 1-2), BEAN_WALL [1.0,0,0.4] (3, 5), BEAN_MEME [-0.1,0,0.55] (4); **THE GHOST STEP** GHOST_C [-0.1,RISE,1.15], GHOST_W 1.0; **PAL** on the parapet PAL_SEAT [1.63,0.9,1.3] (SIT_HEAD_DY 0.85), snack SNACK_R 0.06. Sun bearing 268 / el 6.5 (dips 6.5 deg by sunDipAt); dusk key 205 / 40. |

## Shot table
| shot | frames | look | cameras (first pass) | content |
|---|---|---|---|---|
| 1 | 0-112 | golden | C1hookTop -> C1hook dip 0-36, STILL 36-54, glide 54-68, C1jolt STILL 68-112 | frame 0: the shoe dropping into air, eyes WIDE, sun disc; hook 0-75 (A STEP punch on "stair"); "isn't there" 40-47 slow-mo drop; **THE JOLT ON 76** (zig-zag burst, hair up, jitter 76-92) + **"JOLT!" ON 76**; **the BLUE VIGNETTE flash 84-104** (peak "dark" 91); HARD CUT 112 |
| 2 | 112-174 | golden | C2shoe STILL | **THE SHOE close-up**: hovering + wobbling over the edge 112-128, SLAMS 128-141 (speed ticks), **IMPACT ON "down" 141** (shoe squash, camera kick, round dust 141-170), BEAN's "oof"; **"NOTHING" ON 156** |
| 3 | 174-323 | golden -> dusk 288-308 | C3lurch STILL 174-232 -> glide 232-252 -> C3wall STILL 252-323 | **THE LURCH**: squash 182, stretch ON "lurches" 195, flail 184-210 (open palms, shoulder height) + **"LURCH" ON 195**; **THE HEART ICON** above his head 216-256 (BA 222, DUM 230) + **"BA-DUM!" ON 222**; stagger to the parapet 236-258, **THE WALL HUG** 256-323 (puffing, sweat drop), PAL munching beside him; **"Now" 286: THE SUN DIPS behind the ridge 286-300 + THE LANTERNS POP ON 293-309 + blue dusk 288-308**; BEAN + PAL look up 296-318 |
| 4 | 323-540 | dusk | C4meme STILL | **THE GHOST STEP (the meme)**: THE THOUGHT BUBBLE 323-534 with THE BRAIN (hard hat, fat scroll) building the blueprint step 337-360 (tinks 341/346/350/355) + **"PRE-BUILT" ON 350**; BEAN lifts his foot 380-388, **THE BLUEPRINT STEP appears under it 380-387 (FULL ON "predicted" 388)**, he steps up 408-426, SMUG 400-464; **it BLINKS OUT 464-470** (pip 470), **WOBBLE 470-484 + "WRONG!" ON 475**, **FREEZE mid-air 484-494**, **PLOP 494-499** (dust 499-520); PAL turns deadpan 476-500 + CRUNCH 506; THE BRAIN SHRUGS 506-528 + **"A GUESS" ON 518** |
| 5 | 540-648 | dusk -> golden 620-640 | C5ask STILL 540-622 -> loop glide 622-642 -> C1hookTop 642-648 | BEAN at the wall turns to the lens 540-548, sheepish grin; **"HAPPENED / TO YOU?" + shoe-print icon ON "happened" 560** (pop 546-559); **"TELL ME" + chevron ON "Tell" 590** (bob from 592); out 612-617; THE LOOP: lanterns off 616-626, sun back up 620-638, gold 620-640, BEAN back to the top + foot lifting 616-643 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
stair 27 (HOOK_PULSE), isn't 40, jolt 76, dark 91, Your 112 (cut), slams 128, down 141/142, nothing 156, Your 174 (cut), lurches 195,
heart 222, jumps 230, Now 286, Your 323/324 (cut), brain 330, built 350, predicted 388, floor 402, wrong 475, guess 518, Has 540/541 (cut),
happened 560, Tell 590, below 599. Camera kicks 76 / 141 / 182 / 499.

## Key reads (at phone size)
- C1hook: BEAN's face + the dropping shoe + THE SUN DISC, all below the hook band; nothing in the watermark corner.
- C1jolt: BEAN whole at the top of the stairs, the stairs dropping away + the sea + the sun; the JOLT burst round him; "JOLT!" top.
- C2shoe: the BIG round shoe over the edge, the drop behind it, readable dust; "NOTHING" top.
- C3lurch: the whole bean (head to shoes) with room for the squash / stretch + flail + the heart above the head; "LURCH" / "BA-DUM!" top.
- C3wall: BEAN at the parapet + PAL + THE SUN DISC over the ridge + at least 3 lanterns in ONE vertical frame (the cause in frame at 286).
- C4meme: BEAN + THE GHOST STEP (the slab under his foot) + PAL's head; THE THOUGHT BUBBLE above BEAN; labels at the bottom (.82).
- C5ask: BEAN looking into the lens; "HAPPENED TO YOU?" top (BUBBLE_SCR .21), "TELL ME" + chevron (TELL_SCR .8) clear of his face.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `stepAt` {p, walk, ph, face}, `missAt` {lift, drop, lean}, `joltAt` {k, zap, burst, flash, jit},
  `slamAt` {k, impact, dust, speed, wobble}, `lurchAt` {k, sq, flail, tilt}, `heartAt` {k, beat, ticks, rise}, `wallHugAt` {walk, k, breath,
  puff}, `sunDipAt` {k}, `lanternOn(t, i)`, `lanternsAt` {k, flicker}, `dusk(t)`, `TINKS`, `thoughtAt` {k, brain, build, tink, done},
  `brainAt` {k, build, proud, worry, shrug}, `ghostStepAt` {k, blink, shimmer, on}, `wobbleAt` {k, ang, freeze}, `plopAt` {k, impact, dust},
  `palTurnAt` {k, ang, crunch}, `shrugAt` {k}, `lookCamAt`, `bubbleAt`, `arrowAt` {k, bob}, `beanMoodAt` {wide, jolt, oof, lurch, startled,
  puff, lookUp, curious, smug, panic, freeze, dazed, stare, lookCam, sheepish}, `palMoodAt` {munch, lookUp, deadpan, amused, chew},
  `labelsAt` {jolt, nothing, lurch, badum, prebuilt, wrong, guess}, `blinkAt`, `palBlinkAt`; helpers `cyc`, `cycSin`, `wrapF`, **`slamIn`**
  (lemon's old `slamAt(f, f0)` label helper: renamed, since `slamAt(t)` is now THE SLAM), `labelAt`, `labelFrom`, `popScale`, `wob`, `k1`,
  `exitK`, `ovOp`.
- **story.ts anchors (world):** `seatAt(who, id)`, `headRestPt(who, id)`, `beanHeadPt`, `ghostPt`, `lanternPt(i)`, `sunDiscPt(t)`,
  `floorY(z)`, `inShot(id)`; constants RISE, TREAD, STAIR_N, SP_*, HOUSE_X, WALL_*, SEA_Y, RIDGE_*, SUN_DIP, LANTERNS, LANTERN_N, LANTERN_R,
  BEAN_TOP, BEAN_WALL, BEAN_MEME, GHOST_C, GHOST_W, BEAN_ON_GHOST, BEAN_PLOPPED, PAL_SEAT, SIT_HEAD_DY, SNACK_R; the overlay spots JOLT_SCR,
  NOTHING_SCR, LURCH_SCR, BADUM_SCR, PREBUILT_SCR, WRONG_SCR, GUESS_SCR, THOUGHT_SCR, BUBBLE_SCR, TELL_SCR; palette SP_PAL (= BN_PAL).
- **sets (a):** `STAIRSD`, `worldSun`, `rigAt`, `duskRigAt`, `inWatermark`, `inWatermarkOf`; sets_stairs `StairsShell`; lightfx_place
  `loopT`, `hookW`, `cornerK`, `MoteField`, `StairsFx`.
- **props / overlays (b):** `Props`; ov_kit `textW`, `fitLine`, `Word`, `solve`, `facesOver`, `faceOf`, `MIN_CAP`; ov_fx `ScreenFx`;
  ov_labels `Labels`; ov_thought `Thought`; ov_bubble `Bubble`.
- **cast (c):** `headAt(id, t, who)`, `nosePt`, `mouthPt`, `handAt(id, t, side, who)`, `shoeAt(id, t, side)`, `headScr(id, t, who)` ([x, y, r]
  in 1440 x 2560 px), `beanAt`, `castAt`; cast_sp_bean `seatK`, `SITTERS`, `sitAt`, `sitState`, `drawMitt`, `mittShape`, `wideEye`,
  `sweatDrops`, `Snack`; fx `fxAt`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOUR BRAIN / INVENTED / A STEP" (hook), "JOLT!", "NOTHING", "LURCH", "BA-DUM!", "PRE-BUILT", "WRONG!", "A GUESS", "HAPPENED / TO YOU?" (+ a
DRAWN shoe-print icon, never an emoji font), "TELL ME" (+ a drawn round chevron), the captions, the watermark. No text inside the thought
bubble, none in the world.

## Looks (looks.ts; first pass in place)
- **golden** (0-288, and back from 620-640 = THE LOOP): the low warm sun over the ridge (268 / 6.5), THE SUN DISC, long warm shadows up the
  steps toward the lens, cool blue shade on the house-wall side, sea haze, motes.
- **dusk** (308-620): the sun gone behind the ridge, THE LANTERNS on (warm round glows + soft pools on the wall / steps), the sky + sea a
  BRIGHT blue dusk, lit town windows; key 205 / 40; faces BRIGHT, never murky. THE GHOST STEP's cyan glow reads against it.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/stp_<name>/videos/step/` (with videos/bridge and videos/common incl.
HookText.tsx; entry `src/sandboxes/stp_<name>/index.tsx`). Sandboxes: **stp_sets, stp_interior, stp_cast.** The merge base is
**/home/user/lookmatch/step_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_sp*` / `lightfx_sp*`; b `props_sp*` / `ov_*`; c `cast_sp*` /
  `fx_sp*`.
- Do NOT edit story.ts, world.ts, Step.tsx, words.ts, genwords.py or common/HookText.tsx (lead-owned). If you need a state value story.ts
  lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/step (the lead's), any other short, any other sandbox, src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **DISK IS LIMITED (each bundle ~1.3 GB):** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp; check `df -h /`
  first. Note the bundle folder list before you render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose bundle.js names YOUR
  sandbox path `sandboxes/stp_<name>` (and the org.chromium.* / remotion-*-assets* dirs YOUR run created, by name + time), and your stills.
  Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/step/<name>/).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | stp_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_stairs** (placeholder), sets_kit, sets_mat + new sets_sp*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_sp*) |
| b INTERIOR / PROPS + overlays | stp_interior | `props.ts`, `props_*.ts` (props_kit + new props_sp*), `ov_*.tsx` (**ov_fx**, **ov_labels**, **ov_thought**, **ov_bubble**), ov_kit.ts |
| c CAST + FX | stp_cast | `cast.ts`, `cast_*.ts` (**cast_sp_bean** + the kit files cast_rl_* / cast_tn_* / cast_dm_eye / cast_nb / cast_bean / cast_bsb / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_sp*) |
| lead | (src/videos/step) | `story.ts`, `world.ts`, `Step.tsx`, `words.ts` (+ genwords.py), `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, label, bubble and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| THE STAIRWAY shell: stone steps + top landing, the HOUSE WALL (doorways, shutters, flower boxes: no text), the PARAPET (chest-high, solid), the town roofs below, THE SEA, THE RIDGE | a | sets_stairs |
| THE SUN DISC (above the ridge, sunDiscPt(t): dips 286-300, back 620-638); the sky (both looks) | a | sets_stairs (+ looks sky) |
| THE LANTERNS (5 ROUND wall-mounted lanterns high on the house wall, glass off-cream -> warm by lanternOn: no poles) | a | sets_stairs |
| all light: sun glows, lantern glows + pools, sea haze, motes; both looks; the dusk ramp 288-308 + back 620-640 | a | lightfx / lightfx_place / looks |
| flower pots on the parapet + steps (round, terracotta, round blooms), planters (round) | b | props |
| "JOLT!", "NOTHING", "LURCH", "BA-DUM!", "PRE-BUILT", "WRONG!", "A GUESS" (labelsAt, drawn icon stickers) | b | ov_labels.tsx |
| THE BLUE VIGNETTE FLASH (joltAt.flash), THE HEART ICON above BEAN's head (heartAt, cast headScr) | b | ov_fx.tsx |
| THE THOUGHT BUBBLE (round lobes + tail dots), THE BRAIN (round pink-orange, tiny round hard hat, fat round blueprint scroll, worry, shrug), the bubble's own blueprint step (build + tinks, blinks out with the real one) | b | ov_thought.tsx |
| THE COMMENT BUBBLE "HAPPENED / TO YOU?" + the drawn shoe-print icon (bubbleAt) + "TELL ME" + the round chevron disc (arrowAt) | b | ov_bubble.tsx |
| BEAN (mustard knit, cream cuffs, navy trousers, round red sneakers; chunky legs; faces: wide, jolt, oof, lurch, startled, puff, look-up, curious, smug, panic, freeze, dazed, stare, look-cam, sheepish; the walk, the miss-step, the flail, the wall hug, the wobble, the freeze, the plop) | c | cast_sp_bean |
| PAL (lilac shirt, curly black hair, olive trousers, round shoes; seated on the parapet; munch, look-up, deadpan turn, amused) + his ROUND SNACK at chest height (+ crumbs) | c | cast_sp_bean |
| THE JOLT BURST (round zig-zag), slam speed ticks + shock ring + round dust, lurch ticks, **THE BLUEPRINT STEP in the real world** (flat wide translucent cyan slab, fat dashed outline, faint grid, glow; blink-out), plop dust + ring, the sweat drop | c | fx (sweat in cast_sp_bean) |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox stp_sets)
Build THE STAIRWAY (sets_stairs: warm stone, lush flower boxes, colourful house wall, the town roofs + sea + ridge below, THE SUN DISC visible
over the ridge and readably SLIDING behind it 286-300, the lanterns popping on one by one 293-309 and off 616-626) and the light (golden ->
bright blue dusk -> golden on the loop). Faces bright in both; the watermark corner plain. Check 0, 36, 76, 120, 141, 195, 250, 286, 293, 300,
309, 350, 400, 475, 560, 620, 640, 647.

### b. INTERIOR / PROPS + overlays (sandbox stp_interior)
Build props.ts (round pots + planters, nothing stick-shaped at belly height) and the overlays (seven labels with drawn icons, the blue flash,
THE HEART ICON, THE THOUGHT BUBBLE + THE BRAIN, THE BUBBLE + CHEVRON). Every overlay >= 6 % and SETTLED on its key word; never over a face;
the brain never wears glasses. Check 76, 91, 156, 195, 222, 230, 330, 350, 360, 470, 475, 518, 560, 590, 600, 614.

### c. CAST + FX (sandbox stp_cast)
Rebuild BEAN + PAL (frame 0's dropping shoe + wide eyes; THE JOLT = the comedy core of shot 1; THE SHOE close-up must be big, round and
readable; THE LURCH squash / stretch + flail; the wall hug; THE GHOST STEP sequence: lift, step-up SMUG, the wobble, the cartoon FREEZE
mid-air, the plop + dazed; PAL's deadpan turn + crunch) and fx per fx.ts. Safety first: every hand pose + in-between at 0.4. Check 0, 20,
47, 76, 90, 120, 141, 150, 182, 195, 205, 240, 270, 300, 385, 420, 466, 472, 480, 490, 499, 510, 525, 548, 600, 630, 643, 647.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (shoe + face + sun below the hook band),
C2shoe (the drop must read), C3lurch (room for stretch + heart above the head), C3wall (sun + lanterns + both characters), C4meme (bubble room
above BEAN, the slab under his foot, labels at .82), C5ask, the loop glide 622-642, CAP_Y.

## AUDIO (sound agent; audio = /home/user/step-short/audio/mix.wav, muxed by out/runstep.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/lemon-short/audio** (the .py files ONLY; NOT its wavs, mix.wav, stems, logs or __pycache__)
  into **/home/user/step-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, NO HUMAN VOICE (real OR synthesized)**, nothing
  voice-like. Birds = synthesized chirps only. No recognisable melody of any real song, jingle, film / TV / game cue. **ORIGINAL melodies +
  synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 648, DUR 21.6 s, N = 1036800 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1036800` and
  `abs(DUR - 648/30) < 1e-6`. **CUTS = [0, 112, 174, 323, 540, 648]** (all hard). Key cues off this brief, the beat grid and story.ts (BEAT,
  BLINKS, stepAt, missAt, joltAt, slamAt, lurchAt, heartAt, wallHugAt, sunDipAt, lanternOn, dusk, thoughtAt / TINKS, brainAt, ghostStepAt,
  wobbleAt, plopAt, palTurnAt, shrugAt, lookCamAt, bubbleAt, arrowAt, labelsAt). Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (20.58 s, mono, centred). **NOT any *_raw file.** The pause is in it ("jumps." ends 243, "Now" 286).

**Output and checks:**
- **mix.wav: exactly 1036800 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak), with wave (frames == 1036800), AND with a test AAC encode (`ffmpeg -i mix.wav -c:a aac
  -b:a 256k test.m4a`, then ebur128 on it: TP must still be <= -1.0 dBTP; delete test.m4a after).

**THE SCORE (a FRESH sound: NOT Lemon's bossa market groove, NOT Eyetwitch's lo-fi Rhodes):**
- **Beat grid 111.11 BPM** (BEAT_P 16.2 frames). **Exactly 40 beats per loop: beat b at b x 25920 samples** (BEAT_SAMPLES). Frame 0 = a
  downbeat. Place notes on the sample grid.
- **An ORIGINAL playful "TIPTOE" groove:** staccato PIZZICATO strings (short plucked, bouncy, tiptoeing up a scale like climbing steps), a
  round BASSOON-like reedy synth bass line (woody, a little comic, staccato on 1 and the "and" of 2), a GLOCKENSPIEL hook (an original 2-bar
  phrase), soft BRUSHES on a snare (swirl + light taps). Major, sneaky-playful, never loud.
- **THE SIGNATURE "MISSING STEP" MOTIF:** a DESCENDING THREE-NOTE SLIDE (pizz + glock, e.g. scale degrees 5-3-1 with a portamento into each)
  that DROPS INTO A LOW THUD (bassoon low note + a soft kick). Full on THE SLAM ("down" 141); small on frame 0 (the shoe drop: the slide
  starts on 0 and lands as the loop's hit) and on THE PLOP 499; as a tiny tag before the loop.
- **0-243 GOLDEN** (the full tiptoe groove). **243-286 THE BREATH:** the groove thins to bassoon + brushes.
- **286 "Now": THE TURN** (sun dip + lanterns): the groove returns DUSKIER (a low-passed glock, a warm soft pad, the pizz softer) through 620.
- **323-540 THE GHOST STEP:** a sneaky "building" variation (pizz ostinato + glock), a bright blueprint shimmer while the step exists
  380-464, a **FREEZE-HANG 484-494** (everything stops except a held high tremolo note), back in after the plop.
- **540-620 the question groove** (dusk, playful), **620-648 back to golden** building into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a bright pizz + glock downbeat chord + a soft low thump + an airy "whoosh-drop" of the shoe going
into nothing, ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms. It is ALSO the loop landing: 636-647 builds into it.

**THE AMBIENCE (stem_amb):** a soft synthesized hillside town: a light breeze (filtered noise, slow swells), sparse SYNTHESIZED BIRD
CHIRPS (short FM / sine chirps, panned, never voice-like), a faint far sea wash; after 286 a softer dusk bed + the lanterns' faint warm
crackle (loop-safe); golden again after 620. Loop-safe at 0 / 648.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key word:
stepped on a stair that isn't there, jolt in the dark, slams down into nothing, whole body lurches, heart jumps, now the weird part, your
brain had already built that step, predicted the floor, it was wrong, walking on a guess, has this ever happened to you, tell me below.

**Cuts and the loop:** gate at the hard cuts 112 / 174 / 323 / 540 with a 3-4 ms gate. **THE LOOP:** the last 0.3 s flows into frame 0's
hit. No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-68** | **THE FRAME-0 HIT** + the missing-step slide (small); FOOTSTEPS ON STONE (soft round scuffs on the walk, stepAt.ph); the shoe drop "isn't there" 40-47 (a soft slow airy whoosh); A STEP punch on "stair" 27 (a glock sting); the glide 54-68 (a soft swell) |
| **68-112** | **THE JOLT ON 76: a cartoon JOLT ZAP** (a bright buzzy electric "bzzt!" of FM noise, 76-92, + a camera-kick whump) + **"JOLT!" pop 76**; **"in the dark?" BLUE FLASH 84-104** (a soft low "vwoom" swell + a dark-ish filter dip, never silence); HARD CUT 112 (gate) |
| **112-174** | the hovering shoe wobble 112-128 (a nervous pizz tremolo); **THE FALL 128-141: a rising-pitch WHOOSH** (speed ticks); **IMPACT ON "down" 141: the MISSING-STEP MOTIF (full) into a big low THUD** (a round kick + a stone "tok") + the camera kick + round DUST (a soft gritty puff 141-160); **"NOTHING" pop 156** (a hollow "plonk" with nothing after it: a beat of near-silence in the music 156-162) |
| **174-232** | **THE LURCH: a springy "boing-wobble"** (squash 182 = a low squelch, stretch ON 195 = a rising "bwoing", wobble back), the flail (two quick airy flaps) + **"LURCH" pop 195**; **THE HEART: "BA-DUM!"** (two round soft heartbeat thumps ON 222 + 230, a smaller pair 240 / 250) + the heart-icon pop 216-221 + **"BA-DUM!" pop 222** |
| **232-286** | the stagger to the wall (three uneven scuffs 236-258); THE WALL HUG: puffing breath = a soft rhythmic airy whoosh (filtered noise ONLY, never voice-like), the sweat drop "plip"; PAL munching (tiny soft crunches, sparse); THE BREATH 243-286: the groove thins |
| **286-323** | **"Now" 286: THE SUN DIP = a soft descending "FWOOP"** (a filter-swept downward glide 286-300) **+ THE LANTERN POPS 293-309** (five warm little "pomp" pops with a soft glow-hum, nearest first, one per lanternOn); the sky to dusk 288-308 (an airy downward sweep on the ambience); BEAN + PAL look up (a questioning two-note pizz); HARD CUT 323 (gate) |
| **323-380** | **THE THOUGHT BUBBLE pops 323-329** (a round "bloop"); THE BRAIN pops in 325-331 (a bouncy "boing"); **THE BUILDING TINKS ON 341 / 346 / 350 / 355** (bright little hammer "tink"s, glock-pitched, rising); **"PRE-BUILT" pop 350** + the finished-build sparkle (a bright chime run) |
| **380-464** | **THE BLUEPRINT STEP appears 380-387: a rising BLUEPRINT SHIMMER** (FM bells + a soft sci-fi pad, FULL ON "predicted" 388), a soft shimmer bed while it exists (ghostStepAt.shimmer); BEAN steps up 408-426 (two confident taps on "glass": light bright "tik"s); SMUG (a cocky little glock lick) |
| **464-499** | **THE BLINK-OUT 464-470** (two flicker blips then a tiny "PIP" ON 470: the shimmer cuts dead); **THE WOBBLE 470-484** (a wobbly bendy pizz + flappy air) + **"WRONG!" pop 475** (a buzzy wrong-answer "bwomp", synthesized); **THE FREEZE-HANG 484-494** (everything stops but one held high tremolo note: the cartoon hang); **THE PLOP 494-499: the missing-step slide (small) into a soft "PLOP" + dust** (a soft gritty puff) ON 499 + the camera kick |
| **499-540** | dazed (a woozy detuned glock); PAL's deadpan turn 476-500 (a slow creaky wooden tick) + **the DEADPAN CRUNCH ON 506** (one loud crisp snack crunch, then silence for a beat); THE BRAIN SHRUGS 506-528 (a sheepish two-note "dunno" pizz) + **"A GUESS" pop 518**; the bubble out 528-534 (a soft reverse bloop); HARD CUT 540 (gate) |
| **540-620** | BEAN turns to the lens 540-548 (a warm pizz chord); **THE COMMENT BUBBLE pops 546-559** (a round "pop" + a tiny chime ON "happened" 560); **"TELL ME" + the chevron ON 590** (a pop) + **the CHEVRON BLIPS from 592** (soft rising-falling blips on each hop, light); bubble + chevron out 612-617 (two soft reverse pops) |
| **616-648** | THE LOOP: the lanterns switch off 616-626 (a descending ripple of tiny "tik"s), the sun climbs back 620-638 (an upward "fwip" glide), gold 620-640 (the filter sweeps open, the full groove returns); BEAN scoots back (quick tiptoe scuffs 616-634), lifts his foot 636-643; leads straight into frame 0's hit |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.stp.json | grep -v TS6133 | grep -E 'videos/step|stp_'
```

It must print nothing. tsconfig.stp.json includes src/videos/step and src/sandboxes/stp_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/stp_<name>/index.tsx COMP=StepShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/step/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Stills land as `x_<frame>.jpg`. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook + the jolt | 0 / 20 / 36 / 47 / 68 / 76 / 91 / 104 |
| THE SLAM | 112 / 128 / 136 / 141 / 150 / 156 / 170 |
| THE LURCH + THE HEART | 176 / 182 / 195 / 205 / 222 / 230 / 245 |
| the wall + THE TURN | 258 / 280 / 286 / 293 / 300 / 309 / 318 |
| THE GHOST STEP | 330 / 350 / 360 / 388 / 420 / 466 / 475 / 490 / 499 / 506 / 518 / 532 |
| the ask | 548 / 560 / 590 / 600 / 614 |
| the loop | 620 / 630 / 640 / 647 |
