# "Happytears" (TEARS OF JOY: you're happy, so why are you crying? A puppy runs straight at you, your eyes fill up anyway, your chin wobbles. THE TWIST: scientists think it's BALANCE. When a feeling gets too big, your brain adds a little of the opposite to bring you back down; happy tears are your brain HITTING THE BRAKES. Ends with "Has this happened to you? Tell me below." (dimorphous expressions: Aragón, Clark, Dyer & Bargh 2015, Psychological Science)): build brief (shared by all agents)

Comp **HappytearsShort** (src/videos/happytears, Happytears.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 708
frames = 23.6 s**, mix **exactly 1132800 samples @ 48 kHz**. Voice /home/user/happytears-short/voice/{voice.wav, words.json} (22.58 s, mono;
the pause is already in it: "wobbles." ends 227, "Now" 270; **ignore every *_raw file**). Output /home/user/happytears-short/happy_tears_2k.mp4
via **out/runhappytears.sh** (chunks out/chunks_happytears, seams on the cuts 0 / 91 / 149 / 320 / 601 / 708).

**THE FORMAT (after "Eyetwitch", "Lemon", "Step", "Tongue", "Tripback"; it must NOT look like the cafe, the market, the stairway, the bookshop
or the country road):** a NEW place (a cheerful ANIMAL-SHELTER YARD at golden hour: soft green grass, a low ROUND-TOPPED plank fence, a little
ROUND barrel kennel with a SCALLOPED red roof, a round water bowl, round ball toys, ONE big tree with a ROUND canopy, chunky TRIANGLE bunting
strung from the kennel roof to the tree with round BULBS on it, THE LOW SUN DISC beside the canopy, long shadows, blue shade, haze), motion
from frame 0 (the camera PUSHING IN on BEAN's beaming teary face, a round tear rolling, the puppy's ear patch popping up), NO FOLLOW SIGN, the
COMMENT-BUBBLE ending ("HAPPENED / TO YOU?" + a drawn tear-drop + heart icon, "TELL ME" + a bouncing round chevron).

The story.ts header is part of this brief (it says everything below in more detail; every module's LEAD PLACEHOLDER header is the build spec).
Mirrors "Step" (STEP_BRIEF.md + **STEP_QA.md**: the most relevant lessons) and LEMON_QA.md, EYETWITCH_QA.md, FEARSMELL_QA.md, LAUGH_QA.md,
MOSQUITO_QA.md. **Never touch src/videos/{tripback,tongue,step,lemon,eyetwitch,fearsmell,laugh,mosquito,ears,planefood,brainwash,brainfuel,
hotel,dreams,past,bones,upside,babymem,stomach} (or any other short) or any other sandbox (ESPECIALLY tb_*: "Tripback" is in QA/render), and
never pkill chrome.**

**PREFIX NOTE:** this short uses **tsconfig.hy.json** and sandboxes **src/sandboxes/hy_{sets,interior,cast}**. Module prefixes inside
src/videos/happytears are `hy` (cast_hy_bean, cast_hy_pup, sets_yard).

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Happytears.tsx): "WHY AM I / CRYING? I'M / HAPPY"** ("HAPPY" yellow), fully visible ON FRAME 0,
   HAPPY punches on "happy" (HOOK_PULSE 7, pulseBounce), gone by **HOOK_OUT 75**. Every face below HOOK_CLEAR_Y .36 in C1hook. Captions off
   0-61 (CAP_OFF).
2. **LENGTH 23.6 s**, 5 shots, 4 HARD cuts: 91 "A puppy" (THE ZOOM), 149 "Your eyes" (THE WELL-UP), 320 "Scientists" (THE PEAK: THE FEELINGS
   BRAKE), 601 "Has this" (THE QUESTION). The pause 227-270 (THE BREATH, PAL raises his palms) is the only long pause.
3. **Frame 0 = THE SCROLL-STOPPER:** TIGHT on BEAN's BEAMING face, big glassy cartoon eyes brimming with round tear pools, one round tear
   rolling down his cheek, the puppy snuggled at his shoulder popping its brown ear patch up, the camera already pushing in.

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up, no bumps on fists, no raised lone mitten,
  no claws.** The bump-free four-lobe mitten only (mittShape / drawMitt). Every arm transition through mixArm (shortest path, lifted).
- **REST POSE = arms hanging relaxed at the SIDES** (short, bent, sleeved, smooth fists slightly out). NEVER two round fists / shapes side by
  side at chest height.
- **THE HOLD:** BEAN kneels and holds the puppy against his UPPER chest with ONE arm wrapped round it from below (the puppy's round body covers
  that mitten); the other arm hangs or PATS its head with an open four-lobe palm. The puppy is ONE round shape held high, centred, never below
  the chest, NEVER on a lap or near the hips; it jumps INTO his arms at chest height.
- **THE WELCOME + THE FLAIL + PAL's CLAPS = OPEN palms at SHOULDER height, splayed OUTWARD** (short bent sleeved arms; claps swing in + out,
  never overlapping, never fists together). Arms never cross a face. **No hand near the eyes: tears are never wiped.**
- **No hands at the belly / hips / crotch** (anyone). **Nothing stick-, knob- or tube-shaped at belly height** (the fence is low + round-topped,
  far behind; the bunting hangs HIGH between the kennel roof and the tree: no poles). **No leashes, ropes, cords, hoses. No treat jar** (PAL's
  hands are free: rest or clap). No drinks.
- **LEGS short + chunky with ROUND shoes; kneeling = a squash pose, knees forward, nothing between the legs.**
- **NO TONGUE (puppy included). NO open mouth** (grins, sobs, squiggles, the puppy's "w" smile are CLOSED curves). No bark pose.
- **TEARS = round cartoon drops** (pools on the lower lids, rolling round drops with a shine, ONE big plip): never streaks, never streams.
- **Faces fully in frame** (BEAN, PAL AND THE PUPPY, through every glide). Labels never over a face; tag + sticker <= 0.86 of the frame width.
- **No FOLLOW sign. No signs on poles. No hard light shafts** (soft feathered pools only). **THE SUN DISC is visible** (0-292, 680-708) + the
  bulbs after 270. **No black frames; the edge glows only ADD light** (pink 396-414, blue 577-588).
- **THE LOOP is seamless (708 -> 0).** LOOP_N 20 cycles of CYC_P 35.4 frames (BEAT_P 17.7 = 101.69 BPM, 40 beats x 28320 samples). Periodic
  motion uses `cyc(f)` / `cycSin(f)` (+ `wrapF` for the loop run-up). Never `f % CYC_P`. At 708 == frame 0: camera C1hookTop, look "golden",
  bulbs off, sun up, tears at 0.85, the puppy at the shoulder, the ear pop.

## THE FACT (everyone must understand it)
- Strong positive feelings can trigger a NEGATIVE-looking expression (tears, a wobbly chin, the urge to squeeze something cute). Aragón et al.
  (2015) call these dimorphous expressions and propose they help REGULATE the overwhelming feeling: a little of the opposite brings you back
  to balance.
- On screen: "You're happy... so why are you crying?" = frame 0's beaming teary face; "A puppy runs straight at you." = THE ZOOM + THE CATCH +
  "ZOOM!"; "Your eyes fill up anyway." = the glassy pools + rolling drops + "WELL UP" + "HAPPY?!"; "Your chin wobbles." = THE CHIN WOBBLE +
  "WOBBLE"; "Now the weird part." = PAL's clap-on, the bulbs pop on, the sun sinks behind the canopy; "Scientists think it's balance." = THE
  THOUGHT BUBBLE (the brain at its dashboard, the gauge in the green middle) + "BALANCE"; "When a feeling gets too big," = the needle into the
  red, hearts, BEAN's flail + "TOO BIG!"; "your brain adds a little of the opposite..." = THE DRIP (one blue tear from the watering can) + "+ A
  LITTLE / SAD"; "...to bring you back down." = the needle settles; "Happy tears are your brain hitting the brakes." = THE BONK on the brake
  dome, the flail STOPS, one big PLIP + "BRAKES!"; "Has this happened to you? Tell me below." = THE BUBBLE + THE CHEVRON.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/happytears/genwords.py). W / WF (start s / frames), WE / WEF (ends);
  repeats get a number (you2..you4, your2..your4, a2, a3, the2, the3, happy2, brain2, are2, to2).
  - Starts: you're 0, happy 9, so 43, why 48, are 53, you 56, crying 60, A 91, puppy 95, runs 103, straight 110, at 119, you 124, Your 149,
    eyes 156, fill 163, up 169, anyway 173, Your 196, chin 203, wobbles 210, Now 270, the 276, weird 279, part 288, Scientists 320, think
    335, it's 340, balance 345, When 370, a 376, feeling 378, gets 388, too 394, big 400, your 420, brain 425, adds 433, a 440, little 442,
    of 450, the 452, opposite 456, to 484, bring 489, you 495, back 498, down 505, Happy 535, tears 546, are 554, your 558, brain 562, hitting
    570, the 577, brakes 580, Has 601, this 607, happened 611, to 620, you 623, Tell 650, me 657, below 661 (ends 673).
  - Pauses: happy->so 24-43, crying->A 77-91, you->Your 132-149, anyway->Your 188-196, wobbles->Now 227-270 (THE BREATH), part->Scientists
    301-320, balance->When 363-370, big->your 411-420, opposite->to 475-484, down->Happy 516-535, brakes->Has 595-601, you->Tell 631-650,
    below 673-708 (THE LOOP).
- **Timeline + contracts: src/videos/happytears/story.ts.** Key everything off it. NEVER hard-code seconds. **No compat block.**
- **world.ts / Happytears.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays`; the `dbg` camera (sets.ts;
  8th value = roll).
- **Placeholders (all compile; every owned module is a LEAD PLACEHOLDER with a BUILD header):**
  - sets_yard = THE YARD blockout (grass box, plank fence with round tops, barrel kennel + scalloped roof, trunk + leaf-ball canopy, bunting
    tube + triangle flags, bulb spheres coloured by bulbOn, hedges, dusk-tinted hills, the sun disc on sunDiscPt(t), depth-occluded by the
    canopy). lightfx_place = YardFx (sun core / halo on sunDiscPt, horizon haze, bulb glows + grass pools, sun pool, motes, the edge flash).
  - props = the water bowl + four ball toys.
  - BEAN + PAL = step's mitten kit re-pointed (cast_hy_bean: BEAN kneeling with tears / chin wobble / hold / pat / flail / sob; PAL standing in
    the round green apron with claps). THE PUPPY = cast_hy_pup (one card at puppyAt(t).p, pulled nearer the lens while held). fx = run dust,
    catch fwump, heart burst, plip + splash, hic twinkle, clap rings. ov_* = working overlays (edge glows, 8 labels with drawn stickers, THE
    FEELINGS BRAKE bubble, the comment bubble + chevron).
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/step (the newest QA-fixed kit), src/videos/tongue (overlay kit), src/videos/lemon. Copy what you reuse
  INTO your sandbox.

## Place (one world offset)
| place | offset | shots | what |
|---|---|---|---|
| YARD | (0,0,0) | 1-5 | the lawn (GROUND_Y 0, GRASS_HW 60); cameras look toward -z (the low sun). FENCE at FENCE_Z -7.5 (x +-6.5, FENCE_H 0.75). KENNEL_C [-1.75,0,-1.7] (KENNEL_R 0.55, KENNEL_H 1.15). TREE_C [2,0,-10] (canopy y TREE_CANOPY_Y 3.6, TREE_R 2.4, TRUNK_R 0.36). BUNTING BUNT_A [-1.75,1.2,-1.7] (kennel roof) -> BUNT_B [1,2.75,-8.4] (a branch), sag 0.35, `buntPt(u)`; BULBS (BULB_N 8, BULB_R 0.06). BOWL_C [0.95,0,-0.55] (BOWL_R 0.16); BALLS. **BEAN** BEAN_SPOT [0,0,0.6] (kneels: KNEEL_DY 0.26); **PAL** PAL_SPOT [1.3,0,-0.15] (standing); **THE PUPPY** run lane PUP_START [3,0.2,-3.4] -> PUP_MID [1.5,0.2,-1] -> PUP_LEAP0 [0.42,0.2,1] -> held PUP_HELD_D / shoulder PUP_SHOULDER_D / nuzzle PUP_NUZZLE_D (offsets from BEAN's base). Sun: bearing 268 / el 7.5 -> 279.5 / 2.5 (slides down-right behind the canopy 270-292); dusk key 215 / 35. |

## Shot table
| shot | frames | look | cameras (first pass) | content |
|---|---|---|---|---|
| 1 | 0-91 | golden | C1hookTop -> C1hook push-in 0-36, STILL 36-64, glide 64-84, C1reveal STILL 84-91 | frame 0: TIGHT on BEAN beaming + teary, a tear rolling, the puppy's ear pop; hook 0-75 (HAPPY punch 7); "so why are you crying?" 43-60 on the still camera (a second tear 36); the pull-back reveal: BEAN kneeling + the puppy at his shoulder in the golden yard; HARD CUT 91 |
| 2 | 91-149 | golden | C2run STILL | **THE ZOOM**: BEAN standing, the puppy RUNS at him 91-118 (dust puffs) + **"ZOOM!" ON "runs" 103** (from 97); joy face 93-124; he KNEELS 104-116 with arms OPEN (welcome 104-124); THE LEAP 118-126 ("boop"); **THE CATCH ON "you." 124** (squash, camera kick, fwump, squeeze-wince 124-142); held from 124 |
| 3 | 149-320 | golden -> dusk 272-292 | C3tears STILL 149-228 -> glide 228-250 -> C3yard STILL 250-320 | **THE WELL-UP**: close on BEAN + the held puppy; eyes go GLASSY 152-172 + **"WELL UP" ON "fill" 163**; tears ROLL from 173 + **"HAPPY?!" ON 175**; the PAT 178-200; **THE CHIN WOBBLE 200-228 + "WOBBLE" ON "wobbles" 210**; THE BREATH 227-270 (glide out to BEAN + puppy + PAL + kennel + bunting + tree + THE SUN); **"Now" 270: PAL's CLAP-ON (266, 270) -> THE BULBS POP ON 270-284 + THE SUN SINKS BEHIND THE CANOPY 270-292 + dusk 272-292**; all three look up 278-306 |
| 4 | 320-601 | dusk | C4meme STILL | **THE FEELINGS BRAKE (the meme)**: THE THOUGHT BUBBLE 320-596 (THE BRAIN in a cap, THE GAUGE, THE WATERING CAN, THE BRAKE DOME) + **"BALANCE" ON 345**; the puppy hops to his shoulder 378-386, BEAN's FLAIL 384-577; the needle ratchets into the red 370-398, **OVERSHOOT ON "big" 400**, hearts 398-424, pink edge glow 396-414 + **"TOO BIG!" ON 400**; THE DRIP (can 420-470, tilt 433-441, drop 442-448, plink 448) + **"+ A LITTLE / SAD" ON "little" 442**; the needle settles by "down" 505; the NUZZLE 518-566, the needle creeps up 518-566; the brain winds up 564-574, **THE BONK ON 577** (the flail STOPS DEAD, the needle snaps back 577-583, blue edge pulse 577-588), the happy SOB 577-601, **THE PLIP 580-592** (splash 592), hic 588 + **"BRAKES!" ON "brakes" 580**; PAL deadpan 328-601 + SLOW CLAP 584 / 593 |
| 5 | 601-708 | dusk -> golden 680-700 | C5ask STILL 601-678 -> loop glide 678-700 -> C1hookTop 700-708 | BEAN turns to the lens 601-609, teary sheepish grin, the puppy at his shoulder, PAL amused 606-676; **"HAPPENED / TO YOU?" + tear-drop/heart icon ON "happened" 611** (pop 603-610); **"TELL ME" + chevron ON "Tell" 650** (from 644, bob from 652); out 672-677; THE LOOP: bulbs off 676-688, sun back 680-698, gold 680-700, the camera pushes back into frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
happy 9 (HOOK_PULSE 7), crying 60, A 91 (cut), runs 103, you 124 (THE CATCH), Your 149 (cut), fill 163, anyway 173 (+175 HAPPY?!), wobbles
210, Now 270, Scientists 320 (cut), balance 345, big 400, little 442, plink 448, down 505, brakes 577 / 580 (THE BONK / the label), Has 601
(cut), happened 611, Tell 650, below 661. Camera kicks 124 / 400 / 577.

## Key reads (at phone size)
- C1hook: BEAN's face (beaming + glassy + a rolling tear) + the puppy's ear patch, all below the hook band; nothing in the watermark corner.
- C1reveal: BEAN kneeling + the puppy at his shoulder, the kennel, the bunting, the tree + THE SUN DISC.
- C2run: BEAN whole (standing -> kneeling) + the WHOLE run lane (the puppy from far screen-right to his chest); "ZOOM!" top.
- C3tears: BEAN's face + the held puppy (both faces whole) with room for the tears; "WELL UP" / "WOBBLE" top, "HAPPY?!" bottom.
- C3yard: BEAN + puppy + PAL + THE SUN DISC beside the canopy + at least 5 bulbs in ONE vertical frame (the cause in frame at 270).
- C4meme: BEAN (flail room at shoulder height) + the puppy + PAL's head; THE THOUGHT BUBBLE big above BEAN (gauge + can + dome readable);
  labels at the bottom (.82).
- C5ask: BEAN + the puppy looking into the lens; "HAPPENED / TO YOU?" top (BUBBLE_SCR .21), "TELL ME" + chevron (TELL_SCR .8) clear of the faces.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `kneelAt` {k}, `catchAt` {open, impact, squeeze}, `puppyAt` {p, held, shoulder, nuzzle, run, ph, leap,
  face, lookUp, earPop, wag, squash}, `holdAt` {k, pat, tap}, `teaAt` {k, well, stream}, `TEARS` / `tearDrops` [{side, u, a}], `wobbleAt`
  {k, tremble}, `flailAt` {k, amp, bounce, stop}, `sunDipAt` {k}, `bulbOn(t, i)`, `bulbsAt` {k, twinkle}, `dusk(t)`, `thoughtAt` {k, brain,
  dash}, `RATCHETS` / `gaugeAt` {v, ratchet, red, hearts}, `dripAt` {can, tilt, drop, on, plink}, `brakeAt` {wind, press, bonk, glow},
  `brainAt` {k, excited, calm, worry}, `heartsAt` {k, u}, `glowAt` {flash, bonk}, `sobAt` {k, plip, splash, hic}, `CLAPS` / `SLOW_CLAPS` /
  `palClapAt` {k, clap, slow}, `lookCamAt`, `bubbleAt`, `arrowAt` {k, bob}, `beanMoodAt` {beam, teary, joy, squeeze, wobble, lookUp, overjoy,
  giggle, sob, sheepish, lookCam}, `palMoodAt` {smile, lookUp, deadpan, amused, clap}, `labelsAt` {zoom, wellup, happy, wobble, balance,
  toobig, sad, brakes}, `blinkAt`, `palBlinkAt`, `pupBlinkAt`; helpers `cyc`, `cycSin`, `wrapF`, `slamIn`, `labelAt`, `labelFrom`,
  `popScale`, `wob`, `k1`, `exitK`, `ovOp`.
- **story.ts anchors (world):** `seatAt(who, id)`, `headRestPt(who, id)` (who incl. "pup"), `beanHeadPt`, `bulbPt(i)`, `kennelPt`, `canopyPt`,
  `bowlPt`, `sunDiscPt(t)`, `buntPt(u)`, `inShot(id)` (shots 1-2 bean + pup; 3-5 + pal); constants GRASS_HW, FENCE_*, KENNEL_*, TREE_*,
  TRUNK_R, BUNT_*, BULBS, BULB_N, BULB_R, BOWL_*, BALLS, BEAN_SPOT, PAL_SPOT, KNEEL_DY, PUP_* (R, HEAD_R, HEAD_D, LEG, RUN_Y, HELD_D,
  SHOULDER_D, NUZZLE_D, START, MID, LEAP0), SUN_*; overlay spots ZOOM_SCR, WELLUP_SCR, HAPPY_SCR, WOBBLE_SCR, BALANCE_SCR, TOOBIG_SCR,
  SAD_SCR, BRAKES_SCR, THOUGHT_SCR, BUBBLE_SCR, TELL_SCR; palette HY_PAL (= BN_PAL).
- **sets (a):** `YARDD`, `worldSun`, `rigAt`, `duskRigAt`, `inWatermark`, `inWatermarkOf`; sets_yard `YardShell`; lightfx_place `loopT`,
  `hookW`, `cornerK`, `MoteField`, `YardFx`.
- **props / overlays (b):** `Props`; ov_kit `textW`, `fitLine`, `Word`, `solve`, `facesOver`, `bodiesOver`, `faceOf`, `MIN_CAP`; ov_fx
  `ScreenFx`; ov_labels `Labels`; ov_thought `Thought`, `thoughtLay`, `thoughtRects`; ov_bubble `Bubble`.
- **cast (c):** `headAt(id, t, who)` (who incl. "pup"), `nosePt`, `mouthPt`, `handAt(id, t, side, who)`, `shoeAt(id, t, side)`,
  `headScr(id, t, who)` ([x, y, r] in 1440 x 2560 px; "pup" too), `beanAt`, `castAt`; cast_hy_bean `seatK`, `SITTERS`, `sitAt`, `sitState`,
  `drawMitt`, `mittShape`, `wideEye`, `sweatDrops`, `U`; cast_hy_pup `pupK`, `pupDz`, `pupState`, `drawPup`, `pupHeadW`, `PUP_DZ`; fx `fxAt`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"WHY AM I / CRYING? I'M / HAPPY" (hook), "ZOOM!", "WELL UP", "HAPPY?!", "WOBBLE", "BALANCE", "TOO BIG!", "+ A LITTLE / SAD" (stacked),
"BRAKES!", "HAPPENED / TO YOU?" (+ a DRAWN tear-drop + heart icon, never an emoji font), "TELL ME" (+ a drawn round chevron), the captions,
the watermark. NO text inside the thought bubble (the gauge has colours + a heart hub, no words), none in the world (the kennel plate is blank).

## Looks (looks.ts; first pass in place)
- **golden** (0-272, and back from 680-700 = THE LOOP): the low warm sun beside the tree canopy (268 / 7.5), THE SUN DISC, long warm shadows
  across the grass toward the lens, cool blue shade, horizon haze, golden motes. Faces bright and warm.
- **dusk** (292-680): the sun gone behind the canopy, THE BULBS on (warm round glows + soft pools on the grass), the sky a BRIGHT lilac-blue
  cozy dusk, the hills cool violet; key 215 / 35; faces BRIGHT, never murky.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/hy_<name>/videos/happytears/` (with videos/bridge and videos/common incl.
HookText.tsx; entry `src/sandboxes/hy_<name>/index.tsx`). Sandboxes: **hy_sets, hy_interior, hy_cast.** The merge base is
**/home/user/lookmatch/happytears_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_hy*` / `lightfx_hy*`; b `props_hy*` / `ov_*`; c `cast_hy*` /
  `fx_hy*`.
- Do NOT edit story.ts, world.ts, Happytears.tsx, words.ts, genwords.py or common/HookText.tsx (lead-owned). If you need a state value story.ts
  lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/happytears (the lead's), any other short, any other sandbox (NEVER tb_*), src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **DISK IS LIMITED (each bundle ~1.3 GB):** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp; check `df -h /`
  first. Note the bundle folder list before you render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose bundle.js names YOUR
  sandbox path `sandboxes/hy_<name>` (and the org.chromium.* / remotion-*-assets* dirs YOUR run created, by name + time), and your stills.
  Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/happytears/<name>/).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | hy_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_yard** (placeholder), sets_kit, sets_mat + new sets_hy*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_hy*) |
| b INTERIOR / PROPS + overlays | hy_interior | `props.ts`, `props_*.ts` (props_kit + new props_hy*), `ov_*.tsx` (**ov_fx**, **ov_labels**, **ov_thought**, **ov_bubble**), ov_kit.ts |
| c CAST + FX (incl. THE PUPPY) | hy_cast | `cast.ts`, `cast_*.ts` (**cast_hy_bean**, **cast_hy_pup** + the kit files cast_rl_* / cast_tn_* / cast_dm_eye / cast_nb / cast_bean / cast_bsb / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_hy*) |
| lead | (src/videos/happytears) | `story.ts`, `world.ts`, `Happytears.tsx`, `words.ts` (+ genwords.py), `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, label, bubble and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| THE YARD shell: the grass, the low ROUND-TOPPED plank fence (+ gate), THE KENNEL (round barrel, scalloped red roof, round door hole, a BLANK plate), THE TREE (fat trunk, round leaf-ball canopy), hedges, rolling hills | a | sets_yard |
| THE SUN DISC (beside the canopy, sunDiscPt(t): sinks behind it 270-292, back 680-698); the sky (both looks) | a | sets_yard (+ looks sky) |
| THE BUNTING (string + chunky TRIANGLE flags from the kennel roof to a tree branch: no poles) + THE BULBS (8 round bulbs on short sockets, pale -> warm by bulbOn) | a | sets_yard |
| all light: sun glows, bulb glows + grass pools, horizon haze, motes, the world-side edge flash; both looks; the dusk ramp 272-292 + back 680-700 | a | lightfx / lightfx_place / looks |
| the round WATER BOWL (+ water disc), the round BALL TOYS, a round dog bed + chew ring by the kennel (optional) | b | props |
| "ZOOM!", "WELL UP", "HAPPY?!", "WOBBLE", "BALANCE", "TOO BIG!", "+ A LITTLE / SAD", "BRAKES!" (labelsAt, drawn icon stickers) | b | ov_labels.tsx |
| THE EDGE GLOWS: pink at "too big" (glowAt.flash), blue at the brakes (glowAt.bonk) | b | ov_fx.tsx |
| THE THOUGHT BUBBLE (round lobes + tail dots), THE BRAIN (pink-orange, folds, tiny round blue CAP, short arms + round mittens; excited / calm / worry; can + brake poses), THE FEELINGS GAUGE (half-dial blue/green/red, fat needle, heart hub, round cup, ratchet, bubble hearts), THE WATERING CAN + THE DRIP + plink ring, THE BRAKE DOME (squash, flash, bonk twinkles) | b | ov_thought.tsx |
| THE COMMENT BUBBLE "HAPPENED / TO YOU?" + the drawn tear-drop + heart icon (bubbleAt) + "TELL ME" + the round chevron disc (arrowAt) | b | ov_bubble.tsx |
| BEAN (coral knit, cream cuffs, denim trousers, round white-teal sneakers; standing -> KNEELING; faces: beam, teary pools + rolling drops, joy, squeeze, chin wobble, look-up, overjoy, giggle, happy sob, sheepish, look-cam; the welcome, THE HOLD + PAT, THE FLAIL, the stop dead, the hic) | c | cast_hy_bean |
| PAL (cream shirt under a ROUND GREEN APRON, short dark curls, brown trousers, round boots; standing; smile, look-up, deadpan, amused; THE CLAP-ON + THE SLOW CLAP with open palms; NO held item) | c | cast_hy_bean |
| THE PUPPY (cream, ONE brown ear patch, round body, stubby legs, round tail puff, dot eyes, closed "w" smile; run, leap, held, hop to the shoulder, nuzzle, look-up, ear pop, wag, blink) | c | cast_hy_pup |
| run dust puffs, the catch fwump + puffs, THE HEART BURST (real world), THE PLIP drop + splash crown, the hic twinkle, the clap rings | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox hy_sets)
Build THE YARD (sets_yard: lush soft grass, the chunky round-topped fence, the cute kennel, a BIG round tree whose canopy cleanly OCCLUDES THE
SUN DISC as it slides down-right 270-292, the bunting + bulbs popping on one by one 270-284 and off 676-688) and the light (golden -> bright
cozy lilac dusk -> golden on the loop). Faces bright in both; the watermark corner plain sky / leaves. Check 0, 36, 84, 103, 124, 163, 210,
250, 266, 270, 278, 286, 292, 345, 400, 577, 611, 680, 690, 707.

### b. INTERIOR / PROPS + overlays (sandbox hy_interior)
Build props.ts (round bowl + balls, nothing stick-shaped) and the overlays (eight labels with drawn icons, the edge glows, THE FEELINGS BRAKE
bubble: brain + gauge + can + dome must read at phone size, the comment bubble + chevron). Every overlay >= 6 % and SETTLED on its key word;
never over a face (the puppy's included); no words in the bubble. Check 103, 163, 175, 210, 326, 345, 374, 400, 410, 436, 442, 448, 505, 560,
572, 577, 580, 611, 650, 660, 674.

### c. CAST + FX (sandbox hy_cast)
Rebuild BEAN + PAL + build THE PUPPY (frame 0's beam + tears + ear pop; THE ZOOM run cycle + THE LEAP + THE CATCH at chest height; the
glassy well-up; THE CHIN WOBBLE; the hold + pat; PAL's clap-on; THE FLAIL with open palms + the hop to the shoulder + the nuzzle; THE STOP
DEAD on 577 + the happy sob + THE PLIP; the sheepish ask) and fx per fx.ts. Safety first: every hand pose + in-between at 0.4. Check 0, 20,
40, 84, 95, 104, 110, 118, 122, 124, 132, 163, 180, 190, 210, 264, 268, 285, 330, 380, 386, 400, 450, 525, 560, 577, 584, 592, 609, 640, 690,
700, 707.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (face + tears + ear patch below the hook
band), C2run (the whole run lane + THE CATCH: the held puppy must not cover BEAN's face), C3tears (both faces whole), C3yard (sun beside the
canopy + bulbs + all three characters), C4meme (bubble room above BEAN: it solved small in the placeholder; flail room; labels at .82), C5ask
(the comment bubble found no clear spot in the placeholder: frame wider / lower), the loop glide 678-700, CAP_Y.

## AUDIO (sound agent; audio = /home/user/happytears-short/audio/mix.wav, muxed by out/runhappytears.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/tripback-short/audio** (the .py files ONLY; NOT its wavs, mix.wav, stems, logs or __pycache__)
  into **/home/user/happytears-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, NO HUMAN VOICE (real OR synthesized)**, nothing
  voice-like. **NO dog bark, real or imitated** (the puppy = soft synth pats + a cute synth "boop"). Birds = synthesized chirps only. No
  recognisable melody of any real song, jingle, film / TV / game cue. **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 708, DUR 23.6 s, N = 1132800 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1132800` and
  `abs(DUR - 708/30) < 1e-6`. **CUTS = [0, 91, 149, 320, 601, 708]** (all hard). Key cues off this brief, the beat grid and story.ts (BEAT,
  BLINKS, kneelAt, catchAt, puppyAt, holdAt, teaAt, TEARS / tearDrops, wobbleAt, flailAt, sunDipAt, bulbOn, dusk, thoughtAt, RATCHETS /
  gaugeAt, dripAt, brakeAt, brainAt, heartsAt, glowAt, sobAt, CLAPS / SLOW_CLAPS / palClapAt, lookCamAt, bubbleAt, arrowAt, labelsAt). Frame f
  = sample `f * 1600`.
- Voice = ../voice/voice.wav (22.58 s, mono, centred). **NOT any *_raw file.** The pause is in it ("wobbles." ends 227, "Now" 270).

**Output and checks:**
- **mix.wav: exactly 1132800 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak), with wave (frames == 1132800), AND with a test AAC encode (`ffmpeg -i mix.wav -c:a aac
  -b:a 256k test.m4a`, then ebur128 on it: TP must still be <= -1.0 dBTP; delete test.m4a after).

**THE SCORE (a FRESH sound: NOT Tripback's road-trip strum, NOT Tongue's celesta, NOT Step's pizzicato, NOT Lemon's bossa, NOT Eyetwitch's
lo-fi Rhodes):**
- **Beat grid 101.69 BPM** (BEAT_P 17.7 frames). **Exactly 40 beats per loop: beat b at b x 28320 samples** (BEAT_SAMPLES). Frame 0 = a
  downbeat. Place notes on the sample grid.
- **An ORIGINAL warm "HEART-SWELL" groove:** a soft PIANO-LIKE synth (felt-soft attack, warm chords on 1 and 3, a gentle broken-chord figure),
  a WARM STRING PAD (slow attack, swelling), gentle UKULELE-LIKE PLUCKS (bright short nylon-ish plucks on the off-beats), a SOFT HEARTBEAT
  KICK (a round double "lub-dub" on 1, never punchy). Major, tender-funny, never loud.
- **THE SIGNATURE "TOO MUCH" MOTIF:** a SWELLING RISING phrase (piano + strings climbing ~an octave, crescendo) that OVERSHOOTS at the top
  into a COMIC SQUEAK (a short high synth "eek" / pitch-flip), then is gently PULLED BACK DOWN (a soft descending glide back to the tonic).
  Small on frame 0 (the swell lands as the loop's hit); the squeak at THE CATCH 124; FULL overshoot ON "big" 400 (the needle into the red);
  THE PULL-BACK at the brakes 570-580 (the phrase swells again 560-577, is CUT by the BONK on 577 and glides calmly down 577-592).
- **0-227 GOLDEN** (the full heart-swell groove, brightest at THE CATCH). **227-270 THE BREATH:** thins to piano + pad.
- **270 "Now": THE TURN** (clap-on, bulbs, sun dip): the groove returns COZIER (a low-passed piano, a warmer pad, softer plucks) through 680.
- **320-601 THE FEELINGS BRAKE:** a "dashboard" variation (the plucks become a ticking ostinato, the pad swells with the gauge), the overshoot
  400, a calm drip interlude 420-505 (piano only + the plink), a rising worry swell 518-577, **THE BONK 577** (everything cuts except a soft
  hiss + one held warm chord), back in gently after 592.
- **601-680 the question groove** (dusk, tender-playful), **680-708 back to golden** building into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a warm bright piano + pluck downbeat chord + a soft heartbeat kick + an airy shimmer (the tear
well-up), ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms. It is ALSO the loop landing: 690-707 swells into it.

**THE AMBIENCE (stem_amb):** a soft synthesized shelter yard: a light breeze (filtered noise, slow swells), sparse SYNTHESIZED BIRD CHIRPS
(short FM / sine chirps, panned, never voice-like), a faint leaf rustle; after 270 a softer dusk bed + a faint warm bulb hum (loop-safe);
golden again after 680. Loop-safe at 0 / 708.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key word:
so why are you crying, a puppy runs straight at you, your eyes fill up anyway, your chin wobbles, now the weird part, balance, too big, a
little of the opposite, bring you back down, hitting the brakes, has this happened to you, tell me below.

**Cuts and the loop:** gate at the hard cuts 91 / 149 / 320 / 601 with a 3-4 ms gate. **THE LOOP:** the last 0.3 s flows into frame 0's hit.
No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-91** | **THE FRAME-0 HIT** + the too-much swell (small); the tear well-up shimmer (a soft sparkly rising FM shimmer 0-20); the ear pop (a tiny soft "fwip" at 0 / 700); HAPPY punch on "happy" 7-9 (a warm piano sting); a second rolling tear 36 (a tiny glassy "tink"); birds + breeze; the reveal glide 64-84 (a soft string swell) |
| **91-149** | the puppy's PATTER 91-118 (soft synth pats on its stride, puppyAt.ph, getting louder) + round dust puffs (soft airy puffs); **"ZOOM!" pop 103** (+ a quick "zoom" whoosh); BEAN kneels 104-116 (a soft cloth rustle); **THE LEAP 118-126: a cute synth "BOOP"** (rising, round); **THE CATCH ON 124: the "FWUMP"** (a soft padded thump + a whoosh) + the camera kick + **the too-much SQUEAK**; the squeeze 124-142 (a warm string swell) |
| **149-228** | **THE WELL-UP 152-172: the tear well-up shimmer** (glassy rising FM bells, FULL ON "fill" 163) + **"WELL UP" pop 163**; the first rolling drops from 173 (tiny glassy "plip"s, one per TEARS entry) + **"HAPPY?!" pop 175**; the PAT 178-200 (two soft muffled pats); **THE CHIN WOBBLE 200-228: a cute WOBBLE WARBLE** (a fast vibrato sine "wub-wub-wub", wobbleAt.tremble) + **"WOBBLE" pop 210** |
| **228-320** | the glide out (a soft swell); THE BREATH 227-270 (piano + pad only); PAL's palms up 258-264 (a soft cloth whoosh); **PAL's CLAP-ON 266 + 270** (two soft synth claps: a filtered noise burst + a body thump); **"Now" 270: THE SUN DIP = a soft descending "FWOOP"** (a filter-swept downward glide 270-292) **+ THE BULB TINKS 270-284** (eight warm little "tink"s with a soft glow-hum, nearest first, one per bulbOn); the sky to dusk 272-292 (an airy downward sweep on the ambience); the look-up (a questioning two-note piano); HARD CUT 320 (gate) |
| **320-370** | **THE THOUGHT BUBBLE pops 320-326** (a round "bloop"); THE BRAIN pops 322-328 (a bouncy soft "boing"), THE DASHBOARD pops 324-330 (a tiny chime); the gauge wiggle (soft ticks); **"BALANCE" pop 345** (a balanced two-note chime, low + high) |
| **370-420** | the puppy hops to the shoulder 378-386 (a little "boop" + a soft landing pat); **THE GAUGE RATCHET: one bright mechanical "tk" per RATCHETS tick 374-398** (rising in pitch); BEAN's FLAIL from 384 (soft airy flaps on flailAt.bounce); **the FULL too-much overshoot + SQUEAK ON "big" 400** + the camera kick; **SPARKLE HEARTS 398-424** (a cascade of tiny bright "pings"); the pink edge glow 396-414 (a warm swell); **"TOO BIG!" pop 400** |
| **420-518** | THE BRAIN picks up the can 420-428 (a tiny tin "clunk"), tips it 433-441 (a soft creak), **THE DRIP 442-448 (a falling "bloop") + the "PLINK" ON 448** (a clear watery high plink + a tiny ring) + **"+ A LITTLE / SAD" pop 442**; rolling real tears 446-480 (soft plips); the needle eases back 450-505 (a soft descending glide, SETTLED ON "down" 505 with a gentle chord); the can set down 460-470 (a soft clunk) |
| **518-601** | the NUZZLE 518-566 (soft fluffy rustles + a giggly bright pluck run, NO voice); the needle creeps up again (ratchet "tk"s 526-566); the worry swell + the too-much phrase rising 560-577; the wind-up 564-574 (a rising whoosh); **THE BONK ON 577: the BRAKE DOME "BONK"** (a round rubbery low "bonk" + a soft pneumatic HISS, NO skid) + the camera kick, the flail stops dead (silence in the flaps), the needle snaps back 577-583 (a quick "fwip" down), the blue edge pulse 577-588 (a cool soft swell), **THE PULL-BACK** (the phrase glides calmly down 577-592); **THE PLIP 580-592** (one big round glassy tear "PLIP" as it drops off + the SPLASH ON 592: a tiny watery crown splash + two twinkles); **the happy "HIC" ON 588** (a short bright synth blip, never voice-like); **"BRAKES!" pop 580**; **PAL's SLOW CLAP 584 + 593** (two slow soft synth claps); the bubble out 590-596 (a soft reverse bloop); HARD CUT 601 (gate) |
| **601-676** | BEAN turns to the lens 601-609 (a warm piano chord); **THE COMMENT BUBBLE pops 603-610** (a round "pop" + a tiny chime ON "happened" 611); **"TELL ME" + the chevron ON 650** (a pop) + **the CHEVRON BLIPS from 652** (soft rising-falling blips on each hop, light); bubble + chevron out 672-677 (two soft reverse pops) |
| **676-708** | THE LOOP: the bulbs switch off 676-688 (a descending ripple of tiny "tik"s, far ones first), the sun slides back out 680-698 (an upward "fwip" glide), gold 680-700 (the filter opens, the full groove returns); the tears well up again (the shimmer, small, from 688); the puppy's ear dips 690-700 (a tiny soft "flop"); swells straight into frame 0's hit |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.hy.json | grep -v TS6133 | grep -E 'videos/happytears|hy_'
```

It must print nothing. tsconfig.hy.json includes src/videos/happytears and src/sandboxes/hy_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/hy_<name>/index.tsx COMP=HappytearsShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/happytears/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Stills land as `x_<frame>.jpg`. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 9 / 20 / 36 / 60 / 75 / 84 / 90 |
| THE ZOOM + THE CATCH | 95 / 103 / 110 / 118 / 122 / 124 / 132 / 145 |
| THE WELL-UP + WOBBLE | 152 / 163 / 175 / 190 / 203 / 210 / 225 |
| THE TURN | 240 / 258 / 266 / 270 / 278 / 286 / 292 / 310 |
| THE FEELINGS BRAKE | 326 / 345 / 386 / 400 / 442 / 448 / 505 / 540 / 566 / 577 / 580 / 592 |
| the ask | 609 / 611 / 650 / 660 / 674 |
| the loop | 680 / 690 / 700 / 707 |
