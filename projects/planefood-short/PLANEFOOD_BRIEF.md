# "Planefood" (PLANE FOOD IS NOT BAD: your TASTE is. At altitude salty + sweet taste ~30 % weaker: the dry air and the low pressure numb your nose and your taste buds. THE TWIST: the loud engine noise makes sweet even weaker but makes SAVORY (umami) STRONGER: that's why so many people order tomato juice on planes. Your ears are changing your food): build brief (shared by all agents)

Comp **PlanefoodShort** (src/videos/planefood, Planefood.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 824
frames = 27.47 s**, mix **exactly 1318400 samples @ 48 kHz**. Voice /home/user/planefood-short/voice/{voice.wav, words.json} (26.43 s, mono;
the 0.8 s pause is already in it: "buds." ends 333, "Now" 376; "facts." ends 788; **ignore every *_raw file**). Output
/home/user/planefood-short/plane_food_2k.mp4 via **out/runplanefood.sh** (chunks out/chunks_planefood, seams on the hard cuts 0 / 232 / 446 /
584 / 824; 102 sits under THE CLOUD WIPE's full cover and is not a seam).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail;
every module's LEAD PLACEHOLDER header is the build spec for that module). Mirrors "Brainwash" + "Brainfuel" (BRAINWASH_BRIEF.md,
BRAINFUEL_BRIEF.md) and every QA lesson (BRAINWASH_QA.md, BRAINFUEL_QA.md, HOTEL_QA.md): the same kit, pipeline, sandboxes and rules.
**"Ears" (EarsShort, ea_qa) is in QA right now: never touch src/videos/{ears,brainwash,brainfuel,hotel,dreams,past,bones,upside,babymem,
stomach}, src/sandboxes/ea_* (or any other short / sandbox), and never pkill chrome.**

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Planefood.tsx): "PLANE FOOD / IS NOT / BAD"** ("BAD" yellow), three lines, HOOK_SIZE 124,
   HOOK_WORD_GAP 0.2 em. **Fully visible ON FRAME 0**, BAD punches ON "bad" 25 (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125,
   bottom ~HOOK_BOTTOM .33. **Nothing important under it 0-75:** BEAN's face, the window's sun disc and the tray meal sit below
   **HOOK_CLEAR_Y .36** in C1hook. Captions off 0-46 (CAP_OFF).
2. **LENGTH 27.5 s**, 5 shots, 4 cuts (102 under THE CLOUD WIPE, 232 hard, 446 hard, 584 hard). The pause 333-376 (THE BREATH: the glide to
   C3turn, BEAN looks at the window + reaches for the shade) is the only long pause.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up.** Every arm turn through edge-on uses
  `safeTurn` + shortest-path wrist blends. Open palms / fists / MITTENS only. No pointing anywhere (the "YOU" arrow is an arrow SHAPE label).
- **Arms SHORT, BENT, SLEEVED.** No long upright tubes with knob tips; SAVORY's flex + the crew's wave = OPEN mittens at SHOULDER height;
  arms never cross a face; **no arm shoulder drawn on a NEARER card**.
- **Hands never at the lower belly / hips / crotch;** every transition at CHEST height or above. **Nothing stick-, knob- or tube-shaped at
  belly height** (the tray table is a solid slab: no struts below it; the seatbelt is a FLAT strap with a flat buckle plate).
- **SEAT RULES:** BEAN upright in a GENERIC window seat, the seatbelt FLAT across his lap, THE TRAY TABLE at chest height (TRAY_Y); his
  hands ON the tray or at chest height and above; **the FORK at mouth / chest height only, held SIDEWAYS (tines toward the meal / his
  mouth, NEVER pointing up)**; **the GLASS at chest height (both mittens), at his mouth only for the sip; NO STRAWS anywhere.**
- **THE CREW** = a round WIDE friendly blob (navy cap + a little scarf; never a tall capsule), pushing the CART by its WIDE FLAT handle bar
  at chest height; the glass offered at chest height. **Generic airline: no logos, no names, no livery, no text on the cart / seats.**
- **THE FLAVOUR CLUB:** SALTY = a salt-crystal CUBE blob, SWEET = a round CANDY-DROP blob (round, NEVER a tall pink capsule), SAVORY = a
  round TOMATO blob; all with cute cartoon eyes, short sleeved arms + round mittens. "FLAVOUR CLUB" banner on the giant seat back.
- **Noise = soft ROUND RINGS** (never zigzag bolts, never tubes). No tube / worm fx; no hoses, pipes, cables, straws.
- No tongue anywhere (taste = the blobs, the sparkle icons, the meter), no nose-picking (the numb puff sits ON his nose; his hands stay
  away), no tall pink capsules, no smoking, no alcohol (plain tomato juice, no celery / garnish stick), no brands, no logos, no real people.
  BEAN's normal RED cartoon nose.

## THE FACT (everyone must understand it)
- **~30 % weaker salt + sugar at altitude:** in a simulated cabin (low pressure + dry air) the perception of salt and sugar dropped by
  roughly 30 % (Fraunhofer IBP study for an airline, 2010; widely reported). The dry, low-pressure air also dulls smell, which drives flavour.
- **Noise changes taste:** loud (~85 dB) aircraft-like noise suppressed SWEET and ENHANCED UMAMI (savory) taste (Yan KS & Dando R, "A
  crossmodal role for audition in taste perception", J Exp Psychol Hum Percept Perform 2015;41(3):590-596).
- **Tomato juice** is unusually popular on flights; its umami is suggested as one reason (Yan & Dando 2015 discussion; airline reports).
- On screen: "your taste" = THE FLAVOUR CLUB (SALTY / SWEET / SAVORY living on BEAN's tray) + TASTE-BUD SPARKLE icons by his mouth + THE
  FLAVOUR METER; "dry air / low pressure" = THE GAUGE plate; "numb" = a frosty cotton puff ON his nose; "the engine noise" = soft round rings.

## THE 4 RULES (the channel's, binding)
1. **A strange fact building to ONE twist:** plane food isn't bad, your taste is (-30 %: dry air + low pressure numb you) -> (twist) the
   engine noise makes sweet even weaker but SAVORY stronger -> that's why people order tomato juice -> your ears change your food.
2. **CAMERA:** few cuts (4); travel, LAND, then the key word on a STILL camera: isn't bad 18-25, your taste is 46-61, salty / sweet 119-140,
   thirty percent weaker 170-191, dry air 232-243, low pressure 257-264, numb your nose 278-291, taste buds 311-320, Now 376, engine noise
   428-437, sweet even weaker 453-482, savory stronger 524-548, tomato juice 622-632, ears 679, changing your food 689-704, Follow 731.
   Glides >= 18 frames, eased, never through anything.
3. **LIGHT:** GOLDEN HOUR above the clouds, a LOW warm SUN DISC in the oval window beside BEAN (frame 0) -> the same golden light through
   THE GIANT WINDOW over the macro tray -> **ON "Now" 376 the VISIBLE CAUSE: BEAN pulls the window SHADE HALFWAY DOWN (368-376) and the
   plane BANKS gently into the sunset (376-392)**: the cabin turns sunset amber (look "golden" -> "shade" 370-384) and **THE ENGINE below the
   shade starts to GLOW (378-398) and sends soft ROUND SOUND RINGS** through the cabin (410+) -> the flavour club under the rings ("rings")
   -> the sunset cabin ("shade") -> THE LOOP ramp "shade" -> "golden" 792-816 (the shade rolls back up). No hard light shafts, no full-black
   frames, clouds never dark.
4. **THE MEME only at the peak (584-672): "THE TOMATO JUICE TOAST"** (new: checked against every earlier meme, incl. the totally-normal
   sip, the smug chew, the buffering stare, the scroll freeze, the foggy stare, the grandpa ear flap, the night-guard nod): the crew blob
   rolls the cart in (584-606) and hands BEAN a glass of tomato juice at CHEST height (612-628, no straw); he holds it in both mittens ON
   "tomato juice" 622-632, SIPS (638-648), his eyes go HUGE with delight (646-660), the tiny SAVORY blob does a victory dance on his tray
   (640-672); then he SLOWLY RAISES THE GLASS TO THE CAMERA (652-668, chest -> shoulder height, short bent arms, never across his face) with
   ONE deadpan NOD (662-672). No record scratch, no wink, no jaw drop.

## Lessons (binding; BRAINWASH_QA + BRAINFUEL_QA + HOTEL_QA + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the bite (0-16, 800-824), the shade reach + pull (360-384), the
  hand-over (612-632), the sip (636-652), THE RAISE (652-678), the set-down (672-680), the ear cup (678-722), FOLLOW (722-798); SAVORY's
  flex (538-580) + dance (640-672); the crew's offer + wave (608-662).
- **No 1-frame pops / flips; no ghost torso or blink in-betweens.** Labels pop with an overshoot; the shade slides over 8 frames.
  **FOLLOW: the board + pole appear as ONE piece, scaling about his fist; THE POOF cloud is >= FOLLOW_W x 0.65, opaque, then FILLED puffs.**
- **Labels appear only after the camera LANDS, SETTLED (exactly 1, no blur, no scaling) on their key word, >= 6 % of the frame height:**
  "YOU" (C1hook 51+), "SALTY" / "SWEET" (C2club 118+ / 139+), "-30%" (C2club 169+), "DRY AIR" / "LOW PRESSURE" (C3seat 242+ / 263+),
  "SAVORY +" (C4savory 547+), "EARS -> FOOD" (C5meme 688+), FOLLOW (C5meme 730+). No partial words on holds; no label cut by a frame edge
  or over a face; **captions never on a plate / label** (CAP_Y per range). SALTY + SWEET are both up 140-206: they must NOT overlap.
- **No prop covers a face** (the fork, the glass, the sign, the numb puff, the mittens at his ears: never over BEAN's eyes / mouth).
- **The light's cause stays in frame** at THE TURN (C3turn: BEAN + his reaching mitten + THE WINDOW + the shade + the engine in one frame).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` cabin, `inWatermarkTray`).
  No sun, glint, label, ring or banner there.
- **No floating box sets:** the cabin is a CLOSED fuselage with a ceiling + bins; the flavour club is closed by the giant seat back + a
  ceiling. Every set has a visible light source (the sun disc in the window / the giant window).
- **No dark halo round heads, no haze veil over a face / label / sign.** Long holds need secondary life (breathing, motes, the cloud drift
  in the window, the blobs' bob, blinks: BLINKS / BLOB_BLINKS).
- **Captions never hang across a cut** (Planefood.tsx CAP_ISSUES must stay empty).
- **THE LOOP is seamless (824 -> 0).** The loop grid: **LOOP_N 20 cycles of CYC_P 41.2 frames** (BEAT_P 20.6 = 87.38 BPM, 40 beats).
  Periodic motion uses `cyc(f)` / `cycSin(f)` / `beatPh(f)` (never `f % CYC_P`) or is still at 0 and 824. At 824 == frame 0: camera
  C1hook, look "golden", the shade UP, bank 0, the engine dark, BEAN with the fork at his mouth + THE MEH FACE (biteAt(824) == biteAt(0)).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/planefood/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  - Starts: plane 0, food 10, isnt 18, bad 25, your 46, taste 52, is 61, up 102, there 109, salty 119, and 133, sweet 140, taste2 151,
    about 161, thirty 170, percent 180, weaker 191, dry 232, air 243, low 257, pressure 264, numb 278, nose 291, taste3 311, buds 320,
    now 376, weird 385, part 393, loud 420, engine 428, noise 437, makes 446, sweet2 453, taste4 463, even 473, weaker2 482, but 511,
    makes2 516, savory 524, taste5 539, stronger 548, thats 584, why 591, people 607, order 615, tomato 622, juice 632, planes 644, your4
    673, ears 679, changing 689, food2 704, follow 731, weird2 754, body 765, facts 773.
  - Repeats are suffixed: taste2..taste5, your2..your5, and2, and3, the2, makes2, sweet2, weaker2, food2, weird2.
  - Gaps: bad->your 40-46, is.->Up 72-102, weaker.->Dry 206-232, buds.->Now 333-376, part.->The 404-414, weaker...->but 497-511,
    stronger.->That's 565-584, planes.->Your 659-673, food.->Follow 715-731.
- **Timeline + contracts: src/videos/planefood/story.ts.** Key everything off it. NEVER hard-code seconds. Contents: the header, BEAT,
  SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the contract points, the state functions, the palettes (PF_PAL; EYE_PAL / RL_PAL / TN_PAL / BN_PAL
  for the shared kits), CAMS / RIDE / KICKS / dofAt. **No compat block.**
- **world.ts / Planefood.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (covers ov_labels,
  ov_gauge, ov_stamp, ov_wipe); the `dbg` camera (sets.ts; 8th value = roll).
- **glyph.ts (lead):** drawSparkle, drawPlate, drawDot, ... (reads BN_PAL = PF_PAL).
- **Placeholders (all compile + render; every owned module is a LEAD PLACEHOLDER with a detailed BUILD header):**
  - sets_cabin = a plain closed cabin box + the fuselage wall with the oval opening, a bezel, the view out (sky cards cross-faded by
    goldSkyAt, the sun disc (discAt), a cloud strip, an engine card + its glow), the sliding SHADE + tab, the bank tilt. sets_tray = a flat
    tray floor, a rim, the giant seat back with THE GIANT WINDOW (a painted view + engine glow), the "FLAVOUR CLUB" banner, a ceiling.
  - lightfx_place = CabinFx (the brainwash bedroom golden layers re-pointed: sun bloom, window spill, haze cut to the uncovered window,
    motes, tray patch, engine glow) + TrayFx (giant-window bloom, pool, motes, engine + savory glows).
  - props / body = primitives (the seat, rows beyond, tray table, sad meal blocks; the giant mush / roll / pudding / tomato bowl; the meter:
    base, face texture, flat needle).
  - BEAN = the brainfuel sofa card re-wired (cast_pf_bean): seated, the seatbelt lap, the fork, the glass, the shade reach, the ear cup,
    FOLLOW; faces per beanMoodAt (rough).
  - THE BLOBS + CREW + CART (cast_pf_blobs) = flat shapes + cute eyes (rough). fx = ticks, dust, dry sparkles, ear pop, numb puff, bud
    sparkles, rings, dizzy stars, power-up, delight, ear arrow, follow sparkle, poofs. ov_* = rough working overlays.
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points. (Known: C2club is too close: the
    blobs crop at the frame edges.)
- **References (READ-ONLY):** src/videos/brainwash (the kit, lightfx, overlays, the wipe), src/videos/brainfuel (the seated BEAN card
  cast_en_bean, the blob cast_en_brainy, the stamp, the labels), src/videos/hotel (FOLLOW + poof + loop). Copy what you reuse INTO your
  sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| CABIN | (0,0,0) | 1, 3, 5 | closed cosy cabin x -2.4..2.4, fuselage wall z -1.15, front 4.2, ceiling 2.45. BEAN's SEAT x -0.95..-0.25 (cushion 0.45, back 1.62, armrests 0.66); BEAN's card plane z -0.5 (seat O [-0.6, 0.45], head [-0.6, 1.3], chest 0.95, mouth 1.2, ears +-0.21). THE OVAL WINDOW [-0.02, 1.42, -1.15] 0.46 x 0.64 (sill 1.10): SUN_UV [.42, .6], ENGINE_UV [.55, .24]. TRAY TABLE top [-0.55, 0.86, -0.18] 0.78 x 0.42; MEAL [-0.6, 0.86, -0.2] 0.36 x 0.26; CUP_REST [-0.3, 0.86, -0.12]. CART_STOP [0.52, 0, -0.1] 0.42 x 0.55, top 0.9; CREW [0.9, 0, -0.25]; tiny SAVORY on the tray [-0.86, 0.86, -0.1] (scale 0.14). FOLLOW board [-0.8, 1.98, -0.42] 0.8 x 0.3 |
| TRAY | (1000,0,0) | 2, 4 | THE FLAVOUR CLUB: the tray top = floor x -4..4, rim z -3.0, giant seat back z -3.4, ceiling 5.2. THE GIANT WINDOW [1.2, 2.6, -3.4] 1.7 x 2.3. MUSH [-1.9, 0, -1.6], ROLL [-0.4, 0, -2.2], PUDDING [1.9, 0, -1.5], TOMATO bowl [0.15, 0, -0.9]. Blobs' soles: SALTY [-0.85, 0, -0.35], SWEET [0.75, 0, -0.35], SAVORY [0.15, 0, -0.75] (height 0.8 at k 1). THE FLAVOUR METER base [-1.75, 0, -1.2], dial centre y 1.15, r 0.42 |

## Shot table
| shot | frames | place | look | cameras (first pass) | content |
|---|---|---|---|---|---|
| 1 | 0-102 | cabin | golden | C1hook STILL 0-72 -> THE PUSH (RIDE) 72-102 -> C1in | frame 0: BEAN mid-bite (fork at his mouth), THE MEH FACE, the sad grey meal, the low sun disc in the oval window; chew; the "wah" 16; "YOU" arrow 51-86 + "who, me?"; THE PUSH into the meal; THE CLOUD WIPE 92-112 (cover 98-106, **cut 102**) |
| 2 | 102-232 | tray | club | C2club STILL | THE FLAVOUR CLUB partying; "SALTY" 119, "SWEET" 140; both droop + shrink + pale 151-191, the meter needle drops, **"-30%" slams 163-169 (ON "thirty" 170)**; the sag 206-232 |
| 3 | 232-446 | cabin | golden -> shade 370-384 | C3seat STILL 232-336 -> THE BREATH glide 336-358 -> C3turn STILL | THE GAUGE "DRY AIR" 243 / "LOW PRESSURE" 264, dry sparkles, the ear pop 266; the NUMB PUFF on his nose 278-350; the taste-bud sparkles dim 311-320; **THE TURN: the shade reach 360-368, pull 368-376, "Now" 376, the bank 376-392, the engine glows 378-398**; the rings 410+, bursts ON "engine" 428 + "noise" 437 |
| 4 | 446-584 | tray | rings | C4tray STILL 446-500 -> glide 500-518 -> C4savory STILL | the rings roll in through the giant window, hits 453 / 463 / 473 / 482; SWEET dizzy + tiny; SAVORY pops out of the tomato 511-518, grows 524-548, FLEXES ON "stronger" 548, the meter swings up, "SAVORY +" 548-578 |
| 5 | 584-824 | cabin | shade -> golden 792-816 | C5meme STILL 584-790 -> THE LOOP glide 790-816 -> C1hook 816-824 | THE MEME "THE TOMATO JUICE TOAST" 584-672 (cart in 584-606, hand-over 612-628, "tomato juice" 622-632, sip 638-648, delight 646-660, the savory dance 640-672, THE RAISE 652-668 + nod 662-672, cart out 652-672); glass down 672-678; EARS cup 678-722, rings into his ears, "EARS -> FOOD" 689-724, the ear arrow; FOLLOW 726-794 (settled 730); POOFS 786-796; the shade rolls up 792-806; fork back up 800-824 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
| frame | beat |
|---|---|
| 0 | THE SCROLL-STOPPER: BEAN mid-bite, THE MEH FACE, sad grey meal, golden sun disc in the window, hook text; the seatbelt "ding" |
| 8 / 16 | the fork clink on the meal box / the sad-trombone "wah" |
| **18-25** | **"isn't bad"** (BAD pulse 25) |
| **46-61** | **"your taste is"**: "YOU" settled 51, "who, me?" 50-80 |
| 72-112 | THE PUSH into the meal; THE CLOUD WIPE 92-112; cut 102 |
| **119 / 140** | **"salty" / "sweet"**: hops + name tags |
| **151-191** | **"taste about thirty percent weaker"**: droop + shrink + pale, the meter drops, **"-30%" settled 169 (ON 170)** |
| 206-232 | the sag |
| **232-264** | cut + **"dry air" / "low pressure"**: the gauge plate (243 / 264), dry sparkles, the ear pop 266 |
| **278-291** | **"numb your nose"**: the frosty puff settled by 290 |
| **311-320** | **"taste buds"**: the sparkles dim |
| 333-376 | THE BREATH: glide 336-358 to C3turn, the reach 360-368 |
| **376** | **"Now"**: THE SHADE pulled halfway (368-376), the bank, the engine glow (kick) |
| **414-437** | **"the loud engine noise"**: the rings 410+, bursts 428 + 437 (kick 428) |
| **446-482** | cut + **"makes sweet taste even weaker"**: ring hits 453 / 463 / 473 / 482, SWEET dizzy + tiny |
| **511-548** | **"but makes savory taste stronger"**: SAVORY pops 511-518, grows, FLEX ON 548 (kick), "SAVORY +" settled 547 |
| **584-672** | cut + **THE MEME "THE TOMATO JUICE TOAST"** ("tomato juice" 622-632, the sip 638-648, THE RAISE 652-668, the nod 662-672) |
| **679-704** | **"your ears are changing your food"**: the ear cup, the rings into his ears, "EARS -> FOOD" settled 688 |
| **731** | **"Follow"**: the sign settled 730, grin + nod |
| 786-824 | THE POOFS, the shade up, "shade" -> "golden", the fork back to his mouth = frame 0 |

## Key reads (at phone size)
- C1hook: BEAN's face + the meal + the sun disc below .36; the fork sideways at his mouth; nothing in the watermark corner.
- C2club: SALTY + SWEET whole (faces never cropped), the meter dial, their tags + "-30%" clear of faces and of each other.
- C3seat: BEAN chest-up + the gauge plate above him. C3turn: BEAN + his reaching mitten + the window + shade + engine in ONE frame.
- C4tray: SWEET's dizzy face + the giant window's rings. C4savory: SAVORY whole + flexing, "SAVORY +" above it, the meter.
- C5meme: BEAN chest-up, the glass, the crew + cart (the hand-over at chest height), the tiny savory on the tray; the FOLLOW board whole.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `biteAt` {fork, chew, meh, wah, clink}, `youAt` {sign, look, toLens}, `flavourAt(t, who)` {on, k,
  droop, party, hop, dizzy, flex, dance, label} (who = salty | sweet | savory | crew), `meterAt` {show, needle, quiver}, `stampAt(t)` (the
  "-30%" scale), `dryAt` {plate, dryLine, lowLine, dry, pressure, pop}, `numbAt` {nose, buds, budsOn, daze}, `shadeAt` {reach, pull, down,
  bank}, `engineAt` {glow, hum, ph}, `ringsAt` {on, burst, hit, ears, ph}, `cartAt` {x, rattle, offer, wave}, `juiceAt` {glass, holder,
  take, fill, clink}, `toastAt` {sip, delight, raise, nod, deadpan, ahh}, `earsAt` {down, cup, arrow, label}, `followAt` {sign, sparkle,
  grin, nod, poof, reset}, `sunAt` {up, low}, `beanMoodAt` {meh, who, numb, curious, wonder, delight, deadpan, focus, grin}, `blinkAt`,
  `blobBlinkAt`, `blobSoles`, `blobScale`, `cartPt`, `labelsAt` {you, salty, sweet, savory, ears, stamp, dry, low}, `wipeAt(f)` (THE CLOUD
  WIPE).
- **story.ts anchors (world):** `beanHeadPt`, `beanEarPt(side)`, `beanSeatAt`, `windowPt`, `enginePt`, `trayPt`, `mealPt`, `cupRestPt`,
  `cartStopPt`, `blobTrayPt`, `meterPt`, `giantWindowPt`, `tomatoPt`; the local constants (CB_*, SEAT_*, BEAN_*, WINDOW_*, SILL_Y, SUN_UV,
  ENGINE_UV, TRAY_*, MEAL_*, CUP_REST, CART_*, CREW_C, BLOB_*, FOLLOW_*, TT_*, GW_*, MUSH_C, ROLL_C, PUD_C, TOMATO_C, SALTY_C, SWEET_C,
  SAVORY_C, METER_*), the overlay spots YOU_SCR / SALTY_SCR / SWEET_SCR / STAMP_SCR / GAUGE_SCR / SAVORY_SCR / EARS_SCR / WIPE_SCR.
- **sets (a):** `CABD`, `TRAYD`, `worldSun`, `rigAt`, `goldSkyAt`, `inWatermark`, `inWatermarkTray`, `inWatermarkOf`; sets_cabin `discAt`,
  `WIN_RECT`, `skyGoldAt`, `VIEW_REF`; lightfx `fkAt`, lightfx_place `loopT`.
- **body (b):** the meter is self-contained (meterAt); props none.
- **cast (c):** `headAt(id, t, who)`, `noseAt`, `eyesAt`, `mouthAt`, `earAt(id, t, side)`, `handAt`, `glassAt`, `signAt`, `signHomeAt`,
  `headScr`, `beanAt`, `castAt`, `Who`; cast_pf_bean `SEAT_K`, `HANDOVER`, `drawGlass`; cast_pf_blobs `blobCards`, `blobHeadAt`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"PLANE FOOD / IS NOT / BAD" (hook), "YOU", "SALTY", "SWEET", "-30%", "DRY AIR", "LOW PRESSURE", "SAVORY +", "EARS -> FOOD" (the arrow drawn,
not typed), "FLAVOUR CLUB" (the banner in the flavour club), "FOLLOW", the captions, the watermark. No text on the seats, the meal, the
cart, the crew's cap, the glass, the meter, the window.

## Looks (looks.ts; first pass in place)
- **golden** (shots 1, 3 to 370; shot 5 from 816 = THE LOOP): the low warm sun through the oval window (CB_SUN 262; lights the cabin from
  28 deg), the SUN DISC low in the window, warm window patches across BEAN + the tray, blue shade, haze + motes.
- **club** (shot 2): the golden window light over the giant tray (TT_KEY 70 / 26), long soft blob shadows, lilac shade.
- **shade** (shot 3 from 384; shot 5 to 792): sunset amber with the shade half down (CB_SET 250), a narrower warm band, the engine's glow.
- **rings** (shot 4): the flavour club warmer, the engine glowing in the giant window, a pulsing warmth, the savory power-up glow.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/pf_<name>/videos/planefood/` (with videos/bridge and videos/common; entry
`src/sandboxes/pf_<name>/index.tsx`). Sandboxes: **pf_sets, pf_interior, pf_cast.** The merge base is **/home/user/lookmatch/planefood_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_pf*` / `lightfx_pf*`; b `body_pf*` / `props_pf*` / `ov_*`;
  c `cast_pf*` / `fx_pf*`.
- Do NOT edit story.ts, world.ts, Planefood.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/planefood (the lead's), src/videos/{ears,brainwash,brainfuel,hotel,dreams,past,bones,upside,babymem,stomach} or
  any other short, any other sandbox (**never src/sandboxes/ea_***), src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **Disk is tight:** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp. Note the bundle folder list before you
  render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose bundle.js names YOUR sandbox path `sandboxes/pf_<name>`, and your
  stills. Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/planefood/<name>/; never shared scratchpad scripts or scratchpad root files).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | pf_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_cabin** (placeholder), **sets_tray** (placeholder), sets_kit, sets_mat, sets_dmkit + new sets_pf*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_pf*) |
| b INTERIOR / PROPS + overlays | pf_interior | `body.ts`, `body_*.ts` (body_pf_kit + new body_pf*), `props.ts`, `props_*.ts`, `ov_*.tsx` (**ov_wipe**, **ov_labels**, **ov_stamp**, **ov_gauge**), ov_kit.ts |
| c CAST + FX | pf_cast | `cast.ts`, `cast_*.ts` (**cast_pf_bean**, **cast_pf_blobs** + the kit files cast_rl_* / cast_tn_* / cast_dm_* / cast_nb / cast_bean / cast_bsb / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_pf*) |
| lead | (src/videos/planefood) | `story.ts`, `world.ts`, `Planefood.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| cabin shell: curved fuselage panels, carpet, ceiling + closed overhead bins, reading-light domes (no cables), front wall | a | sets_cabin |
| THE OVAL WINDOW: bezel, the opening, THE SHADE + its round pull tab (shadeAt.down), the bank tilt of the view | a | sets_cabin |
| the view out: golden / sunset sky, the cloud sea, the wing, THE ENGINE nacelle + its glow (engineAt.glow), THE SUN DISC (discAt) | a | sets_cabin + looks |
| flavour club shell: the tray-top floor, its rim, THE GIANT SEAT BACK, THE GIANT WINDOW + its view (+ the engine glow in shot 4), the ceiling, the "FLAVOUR CLUB" banner | a | sets_tray |
| all light: window bloom + halo, spill, haze (cut by the shade), motes, the tray patch, the engine glow, the giant window's pool, the savory power-up glow | a | lightfx / lightfx_place |
| BEAN'S SEAT (generic, no logos) + the seat rows beyond the aisle | b | props |
| THE TRAY TABLE (solid slab, cup ring) + THE SAD GREY MEAL (box, foil lid, mush, roll, pudding cup, tomato half) | b | props |
| THE GIANT MEAL landscape (mush hill, bread-roll dome, wobbly pudding, the tomato half in its bowl) | b | props |
| THE FLAVOUR METER (base, dial face, painted needle; meterAt) | b | body |
| THE CLOUD WIPE (wipeAt) | b | ov_wipe.tsx |
| "YOU", "SALTY", "SWEET", "SAVORY +", "EARS -> FOOD" (labelsAt) | b | ov_labels.tsx |
| "-30%" stamp (stampAt) | b | ov_stamp.tsx |
| THE GAUGE plate "DRY AIR" / "LOW PRESSURE" (dryAt) | b | ov_gauge.tsx |
| BEAN (hoodie, joggers, hair, faces, THE FLAT SEATBELT in his lap card) | c | cast_pf_bean |
| THE FORK (in his mitten at mouth / chest; lying on the meal between bites) | c | cast_pf_bean |
| THE TOMATO JUICE GLASS once BEAN holds it (624+), on the tray at CUP_REST (678+); no straw | c | cast_pf_bean (glassAt) |
| THE FOLLOW SIGN (board + pole ONE piece) | c | cast_pf_bean (signAt) |
| SALTY, SWEET, SAVORY (giant tray + the tiny savory on his tray), THE CREW blob (cap + scarf), THE CART (flat handle bar) + the glass on the cart (holder 0) and in the crew's mitten (holder 1) | c | cast_pf_blobs |
| the clink ticks, the stamp dust, dry sparkles, the ear pop, THE NUMB PUFF, the taste-bud sparkles, THE SOUND RINGS (cabin + tray + into the ears), dizzy stars, the power-up sparkles, the delight sparkles, the ear arrow, the FOLLOW sparkle, THE POOFS (sign, glass, tiny savory) | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox pf_sets)
Build the cabin (sets_cabin: panels, bins, reading lights, seat rows' backdrop, the bezel, the painted view out with the cloud sea + wing +
engine, the shade's look), the flavour club (sets_tray: moulded tray plastic, rim, fabric seat back, the giant window view, banner, ceiling),
and the light (lightfx_place: the golden window light, the shade cut + sunset band, the engine glow, the tray's pools). Tune looks.ts so
every look reads (faces bright, never murky). Check frames 0, 60, 150, 240, 360, 376, 392, 430, 480, 540, 640, 760, 800, 823.

### b. INTERIOR / PROPS + overlays (sandbox pf_interior)
Build props.ts + body.ts per their headers (the seat, the tray table + sad meal, the giant meal landscape, THE FLAVOUR METER), and the four
overlays per their headers ("YOU", "SALTY", "SWEET", "SAVORY +", "EARS -> FOOD", "-30%", the gauge plate, THE CLOUD WIPE). Every label >= 6 %
and SETTLED on its key word; SALTY + SWEET never overlap. Check 52, 92, 98, 102, 108, 119, 140, 170, 243, 264, 300, 548, 690, 720.

### c. CAST + FX (sandbox pf_cast)
Rebuild BEAN's faces (THE MEH FACE at frame 0 = 824), the bite, the shade reach, THE TOAST (hand-over, sip, delight, raise + nod), the ear
cup, FOLLOW (cast_pf_bean); the blobs, crew + cart (cast_pf_blobs); the fx per fx.ts. Safety first: every hand pose + in-between at 0.4.
Check 0, 8, 16, 56, 170, 290, 316, 366, 376, 428, 470, 548, 600, 620, 628, 644, 660, 670, 690, 731, 790, 806, 823.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (face + meal + sun below .36, the fork
sideways), the push landing on WIPE_SCR at 92, C2club (both blobs whole, the meter, labels not overlapping), C3turn (cause + effect:
BEAN, the shade, the engine), C4savory (SAVORY whole, "SAVORY +" clear), C5meme (BEAN, glass, crew + cart, tiny savory, FOLLOW without
overlap), the loop glide 790-816, CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/planefood-short/audio/mix.wav, muxed by out/runplanefood.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/brainwash-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: the .py files ONLY; NOT
  its wavs, mix.wav, stems, build.log or __pycache__) into **/home/user/planefood-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction** (the "ahh", the
  "eep", the "wah" = SYNTH tones only). No OS / app / real airline sounds (the seatbelt "ding" is an ORIGINAL two-tone synth chime), no
  recognisable melody of any real song, jingle, cartoon or game-show cue. **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 824, DUR 27.4667 s, N = 1318400 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1318400`
  and `abs(DUR - 824/30) < 1e-6`. **CUTS = [0, 102, 232, 446, 584, 824]** (102 under THE CLOUD WIPE). Key the cues off this brief, the beat
  grid and story.ts: BEAT, BLINKS, biteAt, youAt, flavourAt, meterAt, stampAt, dryAt, numbAt, shadeAt, engineAt, ringsAt, cartAt,
  juiceAt, toastAt, earsAt, followAt, wipeAt. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (26.43 s, mono, centred). **NOT voice_raw.wav / words_raw.json.** The pause is in it ("buds." 333, "Now" 376).

**Output and checks:**
- **mix.wav: exactly 1318400 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1318400).

**THE SCORE:**
- **Beat grid 87.38 BPM** (story BPM; BEAT_P 20.6 frames). **Exactly 40 beats per 824-frame loop: beat b at b x 32960 samples**
  (BEAT_SAMPLES). Frame 0 = a downbeat. Place notes on the sample grid (never round beats to whole frames).
- **0-333: a breezy BOSSA-LOUNGE "in-flight" score in a MAJOR key** (ORIGINAL): a NYLON-PLUCK synth melody (a lazy two-bar figure), SOFT
  RHODES chords (maj7 / 6/9 colours), a BRUSHED kit (bossa rim-click pattern, soft brush swishes), an UPRIGHT BASS (round, plucked).
  Light, smiling, never loud.
  - THE PUSH + CLOUD WIPE 72-112: an airy upward shimmer into a soft cushiony "fwoomp" at full cover (the cut 102 under it).
  - Shot 2: the bossa a touch bouncier while the blobs party (119-150); **"thirty percent weaker" 151-206: the score goes MUFFLED** (a
    low-pass sweep down + slightly detuned, as if numb), the stamp thud 170 punches through.
  - Shot 3 232-333: still muffled + thinner (the "numb" colour): Rhodes + bass + soft brushes; THE BREATH 333-376 thins to a single held
    Rhodes chord + the cabin hum.
- **From "Now" 376 (the shade slide): THE TURN** - the engine swell takes over (below), the score drops to the hum + a pulsing bass on the
  ring pulses 410-446.
- **After the twist (511+): a BOUNCY TUBA-AND-CLAPS "SAVORY" GROOVE** (same BPM + key centre): an oompah TUBA bass line, hand-clap synth
  hits on 2 + 4, the nylon pluck playing the bossa motif in a proud brassy variation; the power-up on "stronger" 548.
  - **THE MEME 584-672:** the savory groove in a light, cheeky lounge version (tuba + clap + Rhodes), **a short SILENCE BEAT 650-660** (music
    to near-zero over ~4 frames, held ~0.3 s, voice untouched) as he starts the raise, then **the deadpan nod 662-672 lands on a single
    soft tuba "bmp" + clap**. No record scratch.
  - 673-724 "your ears are changing your food": the bossa returns, slightly brighter; FOLLOW 731 -> THE LOOP 786-824: the bossa builds into
    frame 0's downbeat.

**THE FRAME-0 HIT (channel standard):** an original two-tone SEATBELT-SIGN "DING" (a soft bright synth bell, two notes, no real airline chime)
ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms, layered with a soft low thump. It is ALSO the loop landing: 800-823
builds into it (the fork lift's tiny rising pluck).

**THE AMBIENCE (stem_amb):** the cabin (shots 1, 3, 5): a SOFT CABIN HUM (filtered pink noise + a low steady drone, gentle, never
annoying), louder + warmer with engineAt.hum from 378 (the engine swell), back to the calm hum over THE LOOP (792-806); the flavour club
(shots 2, 4): a softer, airy hum (as heard from inside the tray world); shot 4 adds the low "wub" pulses of the rings. Loop-safe at 0 / 824.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key
word: plane food isn't bad, your taste is, salty, sweet, thirty percent weaker, dry air, low pressure, numb, taste buds, now the weird
part, engine noise, sweet even weaker, savory stronger, tomato juice, your ears, changing your food, follow for more weird body facts.

**Cuts and the loop:** gate at the hard cuts 232 / 446 / 584 with a 3-4 ms gate; 102 is covered by the wipe's "fwoomp". **THE LOOP:** the
last 0.3 s flows into frame 0's ding. No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-20** | **THE SEATBELT DING on frame 0** + the bossa + the cabin hum; **the FORK CLINK 8** (a tiny bright metallic tick on a plastic box); a soft chew (muffled synth squish 2-16) |
| **16-60** | **the SAD-TROMBONE SYNTH "WAH" ON 16** (a short descending muted-brass synth, 2 notes, quiet: comedic, not loud); BAD pulse 25 (a soft "pop"); "YOU" pop 46-51 (a small pop) + a tiny questioning two-note pluck on "who, me?" 52-60 |
| **72-112** | THE PUSH whoosh + THE CLOUD WIPE (an airy shimmer -> a soft cushiony "fwoomp" at full cover; cut 102 under it); the clouds part 106-112 (a reverse airy shimmer) |
| **102-150** | the flavour club: the bossa bouncier; **SALTY hop 119** (a crisp crystalline "ting" + a salt-shaker-ish shimmer of tiny ticks) + "SALTY" pop; **SWEET hop 140** (a bright bubbly pitched candy blip) + "SWEET" pop |
| **151-206** | **the droop + shrink 151-191: a deflating synth slide down** + the score MUFFLES; the meter needle drop 161-190 (a soft descending ratchet tick); **"thirty" 170: THE STAMP THUD** (a short punchy rubber-stamp thunk on the settle 169) |
| **206-232** | the sag: a small synth sigh (filtered noise exhale, no voice) |
| **232-276** | HARD CUT 232: the cabin hum; **"dry air" 232-243: an AIR HISS** (a soft dry filtered-noise hiss) + tiny crackle ticks for the dry sparkles; the gauge pops 243 / 264 (small pops) + the needle drop 257-268; **the PRESSURE POP 266** (a soft round "pop" in his ear: a low muted plop + a tiny ring) |
| **278-333** | **"numb" 278-290: a soft frosty "fwump"** as the puff lands (a muffled pad swell); the taste-bud sparkles pop on 300-306 (5 tiny twinkles) and **DIM on "buds" 311-320 (a descending sad twinkle run)** |
| **333-376** | THE BREATH: the held Rhodes chord + the hum; the reach 360-368 (a little anticipating rise) |
| **368-392** | **THE SHADE SLIDE 368-376** (a smooth soft plastic slide whoosh ending in a soft click ON "Now" 376) + **the bank 376-392** (a gentle low whoosh tilt) |
| **378-446** | **THE ENGINE SWELL** (the hum swells warm 378-398) **+ round "WUB" pulses with the rings 410-446** (soft low sine "wubs", one per ring, never harsh); **"engine" 428 + "noise" 437: two bigger "WUB" bursts** |
| **446-511** | HARD CUT 446: the flavour club under the noise (rings' wubs on each hit 453 / 463 / 473 / 482); **SWEET's DIZZY WHIRL 453-500** (a wobbly pitch-bending whirl + a tiny synth "eep" on the shrink, no voice); SALTY's shrug (a tiny two-note "meh" pluck) |
| **511-584** | **SAVORY's pop-up 511-518** (a juicy round "plop") + **the POWER-UP 524-548** (a rising bright synth sweep) **+ the TUBA-AND-CLAPS groove kicks in**; **"stronger" 548: the flex hit** (a brassy tuba stab + clap) + "SAVORY +" pop |
| **584-632** | HARD CUT 584: **the CART RATTLE 584-606** (a light metallic rattle + soft wheel rolls, stopping with a soft bump 604); the hand-over 612-628; **the GLASS CLINK ON 626** (a bright small glass tick) |
| **636-672** | **the SIP 638-648** (a tiny soft synth "gulp" bloop: no slurp, no straw sound) **+ the tiny synth "AHH" ON 648** (a warm satisfied sine glide up, no voice); delight sparkles 646-660 (a twinkle burst); the savory victory dance 640-672 (little tuba bumps on the beat); **SILENCE BEAT 650-660**, the raise 652-668 (a slow rising soft pad), **the deadpan NOD 662-672: one soft tuba "bmp" + clap**; the cart rolls out 652-672 (the rattle fading right) |
| **672-730** | the glass set down 676 (a soft glass-on-tray tap); **the ear cup 678-686 (a soft muffled "fff" as the world muffles)** + the rings flowing into his ears 679-712 (soft wubs panning in from the window side); the ear arrow 688-698 (a little dotted "pip-pip-pip"); "EARS -> FOOD" pop 688 |
| **726-786** | **"Follow" 731: the sign sparkle 728** (a bright twinkle) + the bossa back; the grin + nod 736-752 (a tiny pluck) |
| **786-824** | **THE POOFS 786-796** (soft puffs: sign, glass, savory); **the shade rolls up 792-806** (the slide whoosh reversed, a soft click); the engine hum calms; the fork lift 800-824 (a tiny rising pluck) builds into frame 0's ding (THE LOOP) |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.pf.json | grep -v TS6133 | grep -E 'videos/planefood|pf_'
```

It must print nothing. tsconfig.pf.json includes src/videos/planefood and src/sandboxes/pf_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/pf_<name>/index.tsx COMP=PlanefoodShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/planefood/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 16 / 25 / 56 |
| the push + wipe | 88 / 98 / 102 / 110 |
| the flavour club | 119 / 140 / 170 / 200 |
| dry + numb | 243 / 266 / 290 / 316 |
| THE TURN | 366 / 376 / 392 / 430 |
| the noise | 460 / 482 |
| savory | 518 / 548 / 570 |
| THE MEME | 600 / 626 / 644 / 660 / 670 |
| the ears | 690 / 710 |
| FOLLOW | 731 / 750 |
| the poof + loop | 790 / 806 / 823 |
