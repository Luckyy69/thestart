# "Muscle Rumble" (THUMBS IN YOUR EARS + A TIGHT FIST = YOU HEAR YOUR OWN MUSCLES): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 38.23 s (TOTAL **1147 frames @ 30 fps** = `RUMBLE_FRAMES`; voice 37.20 s, the last word
"facts." ends at frame 1114, then a ~1.1 s loop tail), final render 2K (1440x2560). Comp **RumbleShort**, folder **src/videos/rumble**, sandbox
prefix **mr**, typecheck config **tsconfig.mr.json**, render script **out/runrumble.sh**. TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.

This skeleton is a copy of the FINAL "Ghost Colours" (src/videos/ghost, brief GHOST_BRIEF.md). **READ THE QA FIRST:
/home/user/lookmatch/GHOST_QA_A.md + GHOST_QA_B.md + TWONOSE_QA_A.md + TWONOSE_QA_B.md and the "Lessons" below. Every finding there is a
mistake you must not repeat.**

It shares ghost's post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN and every kit (sets_garden = the ghost FINAL
garden, retimed; cast_rl_limb + cast_rl_bean + **cast_tn_hand (THE finger-level hand)** + cast_tn_head / cast_tn_kit / cast_tn_props; fx_*,
props_*, body_*, lightfx_kit, sets_ghkit (the room kit)). Dropped from the copy (ghost-only): sets_eye / sets_den / sets_studio, body_gh,
props_gh, cast_gh_chars, the afterimage machinery (no invert, no dot, no band, no ripple). **READ-ONLY sources to copy from (under your own
prefix `*_mr*`)**: src/videos/ghost FINAL (cast.ts: the BEAN plan, safeTurn, mixArmS, the FOLLOW sign + the loop; cast_gh_chars.ts: the crew =
the fibre workers + ear guard starting point; sets_eye / sets_den / sets_studio + sets_ghkit: rooms; lightfx_place.ts: EyeFx / DenFx / StudioFx;
fx.ts).

House style: flat bean-head characters (Canvas2D cards with ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly. The muscle hall, the hum lab and the ear canal are cosy cartoon PLACES, never real anatomy (no gore, no veins-and-blood
realism: the canal is a warm pink cartoon tunnel).

**Every character is GENERIC.** THE FIBRE WORKERS = little generic bean workers in orange coveralls + yellow hard hats (no letters). THE EAR
GUARD = a sleepy generic bean watchman with a blue cap. THE MINI-CROWD = generic fan silhouettes. THE ROCK STAR is BEAN himself (no likeness
of any real musician, no real guitar model, no band logo). No real people, logos, brands, product names, amp / speaker brands or platform UI.
The FOLLOW sign is a generic pink pill on a pole.

Production rules: ZERO glitches (it renders unattended). **Backgrounds SHARP, not blurry.** **Emoji are DRAWN, never typed.**

On-screen text, spelled exactly (the list is EXHAUSTIVE: no other words anywhere): **RUMBLE**, **20 / SEC**, **HUM**, **Zzz**, **FOLLOW**.
(Drawn music notes, "!" squiggles and tick marks are allowed. The placeholder labels in the skeleton ("TENDON WALL", "SKIN WINDOW", "EAR CANAL",
"AMP", "VU METER", "SEISMOGRAPH", "FIBRE", "GUARD", "FAN", "CRICKET", "WINDOW (low sun)") must ALL be gone at merge.)

Watermark + captions are ON (common/Watermark.tsx + common/Captions.tsx, wired in Rumble.tsx): CAP_Y per range, CAP_WORDS snaps the cut words
onto the cuts, `CAP_ISSUES` stays empty, **captions HIDDEN 204-309 (CAP_OFF: THE PAUSE)**, `strong` halo everywhere.
Cuts: **397, 548, 690, 769, 999, 1060** (story CUTS).

**The director standard (/home/user/templates/director_standard.txt) applies:** a scroll-stopping frame 0 (no intro), build-up, escalation,
a payoff, a SEAMLESS LOOP (1146 flows into 0), perfect character consistency, anticipation / impact / follow-through, deliberate comic pauses
with no jitter, background gags + secondary animation (EXCEPT in THE PAUSE), SFX on every impact, music never over the voice, no black frames,
no accidental hard cuts, all text spelled right + readable. Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird
body facts" ending STAY.**

## THE MECHANIC (everyone must understand it)
The viewer TESTS IT LIVE. Line one: "Your muscles make a sound." "Put your thumbs in your ears... and make a tight fist." Then **THE PAUSE
(197-309, ~3.7 s of near-silence)**: the viewer is doing it NOW and hears a low rumble. "Hear that rumble? That's your muscles." The
explanation: thousands of fibres twitching out of step (THE MUSCLE HALL), shaking ~20 times a second, a hum too low to notice (THE HUM LAB),
the thumb plugs the ear + carries it straight in (THE EAR CANAL). **THE TWIST (THE STAGE): squeeze harder, it gets LOUDER; let go, it's GONE:
"You're playing your own muscles."** Facts: /home/user/rumble-short/SCRIPT.md (Wollaston 1810; Grimaldi 1665; Orizio 1993 / 1996; Barry 1987).

THE PAUSE is sacred: BEAN still (eyes closed, a slow breath only, period 37), no idle gags, no camera motion (C1demo STILL 126-326), captions
off, lightfx static, the sound near-silent. It must feel like "your turn".

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** line one is a strange, PERSONAL, CHECKABLE fact: "Your muscles make a sound." The viewer TRIES IT (THE PAUSE) and it climbs to
   ONE twist: **louder when you squeeze, gone when you let go: you're playing your own muscles.**
2. **CAMERA:** few cuts. Travel, LAND, then the key word on a STILL camera:
   - **"sound" 27, "fist" 176, "rumble" 321, "fibres" 440, "twitching" 491, "twenty" 585, "notice" 661, "straight" 738, "louder" 888,
     "gone" 967, "playing" 1006** all land on STILL cameras.
   - Glides are **>= 18 frames, eased, the subject in frame on EVERY frame: no whips.** No camera kick in THE PAUSE.
   - 6 HARD CUTS: **397** "A muscle" THE MUSCLE HALL, **548** "Together" THE HUM LAB, **690** "Your thumb" THE EAR CANAL, **769** "Now the
     weird part" THE STAGE, **999** "You're playing" THE MEME (in), **1060** "Follow" (meme out). No dissolves.
   - THE LOOP: 1146 flows into 0 (camera C7follow -> C1hook(TOTAL) == C1hook(0); endAt(1147) == hookAt(0)).
3. **LIGHT:** low sun, long shadows, blue shade, haze in the explanation shots.
   - THE GARDEN at golden hour (hook + try-it + pause + rumble + follow; the ghost gold, sun disc OFF).
   - THE MUSCLE HALL: the low warm sun through round "skin windows" high on the LEFT wall: long rope + worker shadows to the right, blue shade,
     a warm pink haze down the hall.
   - THE HUM LAB: a low sun through the back-wall window + a desk lamp (visible bulb), long window shadows, blue shade.
   - THE EAR CANAL: the warm low sun leaking in round the thumb plug (the visible source), the canal falling into blue shade, a warm haze.
   - **THE TURN "Now the weird part" (769, HARD CUT, C5curtain STILL): the stage is DARK; the SPOTLIGHTS CLUNK ON one by one (771 / 774 / 777,
     lamp faces blaze, feathered beams through haze) and the CURTAIN RISES (776-800) on BEAN (LOOK_RAMPS dark -> stage 771-792). Cause
     (lamps + curtain) + effect (light on BEAN) in ONE frame.** "Let go": the side spots DIM (stage -> hush 925-950).
   - THE MEME: a rock-concert blaze (magenta + cyan backlights, a white-gold key, haze). FOLLOW = exactly the hook's golden light.
4. **FACES:** one feeling per line. THE MEME appears ONLY at 999-1059.
   - **HARD CUT in at 999 ("You're playing"), out at 1060 (HARD CUT, no fade).**
   - **BEAN THE ROCK STAR SHREDS HIS OWN FOREARM:** his left arm held out bent = the guitar neck (glowing orange strings along the forearm),
     his right hand STRUMS at belly level (every STRUM_P = 7 frames), headbanging, **THE MEME FACE: tongue OUT, wild eyes, hair flying**;
     rumble lightning + sparkle pyro (1000, 1006); the mini-crowd cheers. **NO rock horns, NO single finger anywhere.**
   - **New:** do NOT reuse ghost's see-through horror, shower's diva singing, twonose's deadpan mugshot, ruler's swoon, eigengrau's head lid,
     swallow's sunglasses, nose's cross-eyes, onion's tear fountains, blind's hands-on-cheeks or finger's x-ray bones.

## Lessons (ghost + twonose QA, binding)
- **HAND SAFETY IS THE TOP PRIORITY. NO HAND POSE MAY EVER READ AS AN OBSCENE GESTURE, IN ANY FRAME (flips + blends included).** No lone
  upright MIDDLE finger, ever. Every hand twisting through edge-on goes through **`safeTurn`** (cast.ts, from ghost). **THE FIST of this short:
  FOUR fingers curled tight, the THUMB extended INTO the ear, seen from the front / side; never one raised finger, never a single knuckle up.**
  Curls blend PER JOINT (mixTn), the middle finger never leads. "Let go" = OPEN flat hands as the arms drop (never a thumbs-in-ears waggle: the
  "nyah" taunt). Strum = open hand / pick-pinch. The crowd: open hands or fists. Check every hand pose AND every in-between at 0.4 scale.
- **Arms never tangle across the chest** (the meme's strumming hand at belly level is the one allowed cross). Both forearms always drawn,
  continuous from the sleeves.
- **Faces never cropped in close-ups** (C1arm: the whole head + hair tuft + the fist inside, >= 60 px margin; C6shred; C5squeeze).
- **Frame 0 is a scroll-stopper:** BEAN BIG (~60 % of the frame height), CENTRED, FULLY IN FRAME (>= 80 px clear of every edge incl. the flexed
  fist and the cupped hand); the listen pose + the alarm read instantly. Ghost QA: frame 0 too far / feet sliced: frame it head-to-knees at
  most or fully head-to-feet, never a slice at the ankles.
- **Slates / signs / labels never pop in over faces;** they appear only after the camera LANDS (RUMBLE 314 after C1demo lands; 20 / SEC 578 on
  C3drum still; HUM 632 on C3ruler still).
- **Signs have poles or handles** (the FOLLOW pill on a pole IN his fist; the 20 / SEC plaque on a stand); **labels >= 6 % of the frame
  height, never blocked** (RUMBLE, 20 / SEC, HUM, Zzz, FOLLOW), **no stray letters beside stamped / lit words**.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 190-300 at 1440x2560: nothing readable or busy there (incl. glides).
- **No hard light-shaft lines** (every beam feathered). **No floating box sets** (every room closed, the garden continues to the horizon).
  **Every set has a VISIBLE light source** (skin windows, the lab window + desk lamp, the leak round the thumb, the spotlights).
- **No 1-frame pops between state branches** (ghost QA: pose switches at range edges); the FOLLOW sign never floats free of the hand at the
  loop; turn cause/effect never hidden by props; murky ceilings lit; captions never trail words.
- **CUMULATIVE things only GROW** (the curtain once up; the RUMBLE lettering held to the cut; the plaque once popped).
- **THE LOOP is seamless (1146 -> 0)** and **1147 = 31 x 37**: periodic idles use period **37 (RING_P / GLINT_P)** or 31, or are still at both
  0 and 1147. Blinks held open from 1110.
- No murky light (faces never grey), no near-lens fly-bys, no fx over eyes or mouths, every show condition a closed frame range, no coplanar
  faces (labels >= 1-2 cm off their boards).

## Read first
- **Script / facts:** /home/user/rumble-short/SCRIPT.md. **Words:** /home/user/rumble-short/voice/words.json -> **words.ts** (generated by
  /home/user/lookmatch/rumble_base/genwords.py; 85 words). Exports W / WE (s), WF / WEF (frames); repeats suffixed (`your2`..`your7`,
  `muscles2/3`, `a2..a5`, `it2/3`, `in2`, `over2`, `weird2`, ...).
- **Timeline + contracts: src/videos/rumble/story.ts** (the header, BEAT (every gag frame), SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state
  functions (frame ranges in their doc comments), the BODY + HAND CONTRACT, the contract points per place, MR_PAL (+ compat palettes), CAMS +
  KICKS + dofAt). Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead): calls Sets, Body, Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then `castAt()` + `fxAt()`
  cards. Card near-cull at 0.6 m EXCEPT keys starting "bean". No character card receives sun shadows; a key containing "|noshadow" casts none.
- **Rumble.tsx** (lead): the 3D layer, captions (CAP_Y, CAP_OFF), watermark.
- **One timeline:** hookAt (1) -> fibreAt / twitchK (2) -> humAt (3) -> canalAt (4) -> stageAt (5) -> memeAt (6) -> endAt (7) -> frame 0.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures, a rough BEAN) with a detailed BUILD header. Read
  your headers: they are part of this brief. **The first-pass cameras are rough:** frame your work against the CONTRACT points.

## Places (separate world offsets; full layout in story.ts + sets_layout.ts GARDEND / ARMD / LABD / EARD / STAGED)
| place | origin | what |
|---|---|---|
| `home` THE GARDEN | HOME (0,0,0) | the ghost golden garden; BEAN at BEAN_L; RUMBLE_L (0.52, 1.5, 0.05) for the lettering |
| `arm` THE MUSCLE HALL | ARM (1000,0,0) | a long warm hall (half-width ARM_HW 5.2, ceiling ARM_CEIL 3.4, far end ARM_FAR_Z -26 in haze); the TENDON WALL at z ~0 behind the camera side; ROPE_COLS = 21 ropes (x = col * ROPE_DX, y ROPE_Y) running down the hall; TEAM_N 16 workers per rope (teamSoles / workerSoles, WORKER_SC 0.3) |
| `lab` THE HUM LAB | LAB (2000,0,0) | a cosy lab (back wall LAB_BACK_Z -2.4, LAB_HW 2.4, LAB_CEIL 2.9), the back-wall window LAB_WIN_L, a desk (LAB_DESK_H) with the seismograph (DRUM_*) + the 20 / SEC plaque (PLAQUE_*), the hearing ruler on the back wall (RULER_*, HEAR_Y0 1.25, HUM_Y 0.68), THE EAR GUARD at GUARD_L |
| `ear` THE EAR CANAL | EAR (3000,0,0) | a cutaway pink tunnel rising left-to-right (CANAL_OPEN -> EARDRUM_L, radius CANAL_R; canalPt(u)); the giant thumb at thumbTip(plug); the eardrum (EARDRUM_R) |
| `stage` THE STAGE | STAGE (4000,0,0) | a theatre stage (STAGE_HW 4.6, back STAGE_BACK_Z -3, proscenium PROSC_H 4.4, edge STAGE_EDGE_Z 1.6, pit PIT_Y -1), the red curtain at CURTAIN_Z, the truss (TRUSS_Y / TRUSS_Z) with 3 spots SPOTS_L, BEAN at STAGE_BEAN_L, the VU meter on an amp at METER_C, the cricket at CRICKET_L, the mini-crowd in the pit (fanSoles, CROWD_Z, FAN_SC) |

## Shot table
| # | frames | place | look | cameras (CAMS; STILL = holds) | contract / what must read |
|---|---|---|---|---|---|
| 1 | 0-396 | home | gold | C1hook STILL 0-96 -> C1demo STILL 126-326 (THE PAUSE inside) -> C1arm STILL 352-397 | frame 0 = the listen pose + alarm; try-it (thumbs in ears 119-127, fists 166-176); **THE PAUSE 197-309 still + silent**; eyes pop 307; RUMBLE 314; forearm trembles, proud |
| 2 | 397-547 | arm | arm | C2one STILL 397-410 -> crane C2wide STILL 438-452 -> C2twitch STILL 484-548 | ONE rope + team on "muscle"; the SEA of ropes on "thousands"/"fibres"; out-of-step yanks from 482 ("twitching" 491) |
| 3 | 548-689 | lab | lab | C3drum STILL 548-604 -> C3ruler STILL 630-690 | the seismograph scribble; "20 / SEC" pops 578; the HUM tag stops BELOW the green zone 632-646; the guard snores, peeks 654-660 |
| 4 | 690-768 | ear | ear | C4canal STILL | the thumb corks in 700-711; the wave travels 726-746 (mid-canal on "straight" 738); the eardrum booms 746 |
| 5 | 769-998 | stage | dark -> stage (771-792) -> hush (925-950) | C5curtain STILL 769-800 -> C5squeeze STILL 824-928 -> C5hush STILL 952-999 | THE TURN: spots clunk 771/774/777 + curtain 776-800; squeeze 815-888, meter into the red + hair blows on "louder" 888; let go 921-932 (open hands); silence; cricket chirps on "gone" 965-975; deadpan blink 979-985 |
| 6 | 999-1059 | stage | rock | C6shred STILL | THE MEME: the rock star shredding his own forearm, tongue out, headbang, pyro 1000 / 1006 |
| 7 | 1060-1146 | home | gold | C7follow STILL 1060-1100 -> glide -> C1hook STILL 1122-1147 | FOLLOW sign in his left fist 1060-1072, thumbs-up 1070-1102; the sign straight down 1100-1110; back into the listen pose 1108-1126, alarm 1126-1136 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
your 0 · muscles 7 · **sound 27** · try 70 · it 79 · put 101 · thumbs 111 · in 119 · ears 127 · tight 168 · **fist 176** · [THE PAUSE 197-309] ·
hear 309 · **rumble 321** · that's 351 · muscles 363 · **CUT 397 a** · muscle 401 · thousands 415 · **fibres 440** · each 478 · **twitching 491** ·
over 513 · over 526 · **CUT 548 together** · shake 568 · **twenty 585** · second 605 · hum 636 · low 652 · **notice 661** · **CUT 690 your** · thumb 696 ·
plugs 704 · carries 726 · **straight 738** · in 748 · **CUT 769 now** · weird 779 · part 787 · squeeze 815 · harder 827 · [PAUSE2 845-877] · it 877 ·
**louder 888** · let 921 · go 928 · **gone 967** · **CUT 999 you're** · **playing 1006** · muscles 1024 · **CUT 1060 follow** · facts 1099 (ends 1114).

Caption word gaps (CAP_Y may change ONLY inside these): 41-70, 88-101, 142-153, 190-309, 335-350, 381-397, 460-478, 508-512, 538-548, 621-631,
678-690, 757-769, 799-815, 842-876, 902-921, 941-960, 981-999, 1041-1059.

## Key reads (at phone size; check in the named cameras)
- **Frame 0 (C1hook):** BEAN ~60 % of the frame height, centred, fully in frame; the flexed arm + fist, the ear on the forearm, the cupped hand,
  the alarm face; faint rings off the forearm.
- **C1demo (try-it + THE PAUSE):** BOTH thumbs clearly INTO the ears (front / 3/4), four fingers curled; the head whole; nothing moving 197-306.
- **C1arm (rumble):** "RUMBLE" >= 6 %, beside the forearm + fist, never over his face, not top-left; the trembling forearm + his whole head.
- **C2wide:** the sea of ropes + workers receding into the warm haze = THOUSANDS; the window shafts; C2twitch: the out-of-step yanks read.
- **C3drum:** the scribble + "20 / SEC" >= 6 %. **C3ruler:** the green zone, the HUM tag clearly BELOW it, "HUM" + "Zzz" >= 6 %, the guard.
- **C4canal:** the thumb (only the thumb), the canal, the wave mid-canal on "straight", the eardrum.
- **C5curtain:** the lamps + beams + the rising curtain + BEAN in ONE frame. **C5squeeze:** BEAN's strain face + fists + the meter in the red
  on 888. **C5hush:** the dim stage, BEAN, the cricket readable on "gone".
- **C6shred:** the forearm guitar + strings + the strumming hand + the meme face, the crowd silhouettes below.
- **C7follow:** FOLLOW >= 6 %, IN his hand, beside him.

## Contract exports (code against these names; the lead merges)
- **story.ts:** FPS, TOTAL (1147), MIX_SAMPLES (1835200), BEAT, SHOTS, CUTS, XFADE (none), LOOK_RAMPS, SUN_FROM, PAUSE, PAUSE2, CAP_OFF,
  RING_P (37), shotAt, inHook, inGarden (= inRoom), inPlace, layersAt; places HOME/GARDEN, ARM, LAB, EAR, STAGE; helpers keys, along3, polyLen3,
  beat2, pair, loopF, ringPh, glintPh, popAt, grow, hash2, smooth, glide, clamp01; state: **hookAt, fibreAt, twitchK, ROPE_P, humAt, canalAt,
  stageAt, memeAt, STRUM_P, endAt**; the body + hand contract; contract points (BEAN_L, NOSE_L, EARS_L, HANDS_L, RUMBLE_L; ARM_HW, ARM_CEIL,
  ARM_FAR_Z, ROPE_Y / R / DX / HALF / COLS / Z0, TEAM_N, TEAM_DZ, WORKER_SC, teamSoles, ropeGrip; LAB_BACK_Z, LAB_HW, LAB_CEIL, LAB_WIN_L,
  LAB_DESK_H, DRUM_L / R / W, penAt, PLAQUE_L / W / H, RULER_X / Y0 / Y1 / W / L, HEAR_Y0, HUM_Y, GUARD_L, GUARD_SC; CANAL_OPEN, EARDRUM_L,
  CANAL_R, EARDRUM_R, canalPt, thumbTip; STAGE_HW, STAGE_BACK_Z, PROSC_H, STAGE_EDGE_Z, PIT_Y, CURTAIN_Z, TRUSS_Y / Z, SPOTS_L, STAGE_BEAN_L,
  METER_C / W / H, CRICKET_L, CROWD_Z, FAN_SC, fanSoles), beanSoles, workerSoles; MR_PAL (+ compat palettes); camAt, CAMS, KICKS, dofAt.
- **Rumble.tsx (lead):** RumbleShort, RUMBLE_FRAMES, CAP_ISSUES.
- **sets.ts / sets_layout.ts (a):** Sets, GARDEND, ARMD, LABD, EARD, STAGED, worldSun, rigAt (+ duskAt (0), inWatermark, blocksSunset).
- **looks.ts (a):** looks gold / arm / lab / ear / dark / stage / hush / rock; LookDef, LOOKS, sunTravel, sunKeyOf, SUN_BEARING, SUN_EL.
- **lightfx.ts (a):** LightFx, FK / fkAt (sunGlow, motes, haze, beam, spots, lamps, rock); lightfx_place: GardenFx, ArmFx, LabFx, EarFx, StageFx.
- **body.ts (b):** `ropeAt(id, t, col)` -> {x, y, z0, z1, r, yank, taut}, `drumAt` -> {C, r, w, spin, pen, on}, `eardrumAt` -> {C, r, hit,
  wobble}, `thumbPlugAt` -> {tip, plug}, `meterAt` -> {C, w, h, needle, red}, `Body`. **props.ts (b):** `plaqueAt` -> {C, w, h, on},
  `rulerAt` -> {C, w, y0, y1, hearY, mark, k}, `Props`.
- **cast.ts (c):** castAt, Who ("bean" | "guard" | "worker" | "fan" | "cricket"), BEAN_SC, beanAt, guardAt, workerAt, **safeTurn**, headAt,
  mouthAt, noseAt, **earAt, handAt, fistAt, forearmAt**, headScr, signAt. **fx.ts (c):** fxAt.
- **Shared touch points** (both sides read story or the owner's export; never offset one locally): the workers' hands ON ropeGrip(col, k, f) /
  ropeAt().yank; the rumble rings centred on cast earAt / forearmAt; "RUMBLE" at RUMBLE_L; the Zzz from headAt(3, t, "guard"); the wave on
  canalPt(canalAt.wave) starting at thumbPlugAt().tip; the spot beams landing on beanSoles(5); the FOLLOW sign IN his left fist.

## Looks (looks.ts; first pass in place)
| look | used by | what |
|---|---|---|
| `gold` | 1, 7 | the ghost golden garden; sun disc OFF; faces warm + clean; THE PAUSE steady |
| `arm` | 2 | the low warm sun through the left-wall skin windows (bearing 180, el 14): long shadows right, blue shade, pink haze |
| `lab` | 3 | the low sun through the back window (bearing 250, el 16) + the desk lamp, blue shade |
| `ear` | 4 | the warm leak round the thumb (bearing 205, el 10), the canal into blue shade, warm haze |
| `dark` | 5 (769-771) | a dim blue house light, the curtain barely lit, lamps dark |
| `stage` | 5 (771-792 on) | the SPOTS ON: a hot warm key from the truss (bearing 95, el 52), deep blue shade, warm haze in the beams |
| `hush` | 5 (925-950 on) | the side spots dim: one cooler spot on BEAN, quiet blue around |
| `rock` | 6 | the rock blaze: magenta + cyan backlights, white-gold key, punchy saturation |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/mr_<name>/videos/rumble/` (with videos/bridge and videos/common). The merge base
is /home/user/lookmatch/rumble_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes.
- Do NOT edit story.ts, world.ts, Rumble.tsx or words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from
  W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/rumble, src/videos/ghost or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | mr_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_garden** (inherited), **sets_arm**, **sets_lab**, **sets_ear**, **sets_stage** (placeholders), sets_ghkit, sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_gdtex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_cut, sets_tnmat), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + overlays | mr_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit, body_rl), `props.ts`, `props_*.ts` (props_tex, props_draw, props_sw, props_eg, props_rl, props_hand), `ov_*.tsx` (none planned; add only if needed) |
| c CAST + FX | mr_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_nb, cast_kit, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_tn_props, ... + your new cast_mr_*), `fx.ts`, `fx_*.ts` (fx_cam, fx_rl_draw, fx_draw, fx_pop, ...) |
| lead | (src/videos/rumble) | `story.ts`, `world.ts`, `Rumble.tsx`, `words.ts` (+ genwords.py) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox mr_sets)
State you read: stageAt (spot, curtain), canalAt (wave, hit), humAt (plaque), LOOK_RAMPS, the contract points. sets_arm / sets_lab / sets_ear /
sets_stage / lightfx / lightfx_place carry BUILD headers: follow them. Musts:
- **THE GARDEN (sets_garden.ts, inherited, retimed):** frame 0 / THE PAUSE backgrounds calm + sharp; nothing moving 197-309 (no butterfly, no
  robin, no swaying, no motes); FOLLOW dressing 1066-1110 only; the loop equal at 0 / 1147.
- **THE MUSCLE HALL:** a long closed warm hall: pink-red sheath walls with round SKIN WINDOWS (the low sun, visible), the cream TENDON WALL the
  ropes anchor into (big rings), a floor of fibre texture, lanterns, the far end lost in warm haze (it must read as THOUSANDS: instanced
  far rope + worker silhouettes are yours: one cheap instanced crowd mesh beyond k >= 4 of each team, matching cast's colours).
- **THE HUM LAB:** a cosy teal-and-wood lab: the back window (low sun visible), a desk + lamp (visible bulb), shelves, a stool for the guard,
  posters with NO words.
- **THE EAR CANAL:** a warm pink cartoon cutaway tunnel (soft folds, a few cartoon hairs, NO gore), the canal mouth with the thumb plug at
  bottom-left, the eardrum ring at top-right; the light leaking round the thumb.
- **THE STAGE:** a closed theatre: proscenium, wooden boards, the red velvet CURTAIN (rises 776-800, fully up from 800 + in shot 6), the truss
  with 3 spot housings (SPOTS_L: lamp faces + feathered beams in lightfx), footlights, the amp stack base under the meter (b draws the meter
  face), the pit for the crowd. Shot 6: the same stage ablaze (lightfx rock beams).
- **LOOKS + LIGHTFX:** tune all 8 looks to RULE 3; the turn's spot clunks + beams (no strobe, feathered), the hush, the rock blaze; GardenFx
  stays static in THE PAUSE.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox mr_interior)
See the body.ts + props.ts headers. Musts:
- **THE ROPES:** 21 braided fibre-ropes down the hall, taut; from 482 each kinks on its team's yank (twitchK: out of step: a shimmer, never a march).
- **THE SEISMOGRAPH:** drum + needle + a dense jagged ink line (~20 peaks a second); brass + wood.
- **THE "20 / SEC" PLAQUE** (on a stand, pops 578-584, >= 6 %) and **THE HEARING RULER** (green "you hear" zone with an ear icon, grey below;
  the "HUM" tag slides up 632-642 and STOPS clearly below the green).
- **THE GIANT THUMB + THE EARDRUM:** the thumb corks in 700-711 (only the thumb, a nail, a crease); the eardrum booms at 746 and wobbles.
- **THE VU METER:** cream face, green -> yellow -> red arc (tick marks, NO numbers / words), the needle (meterAt), the red peak lamp 885-932,
  the amp stack (no brand).

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox mr_cast)
See the cast.ts + fx.ts headers. Expressions land 0-3 frames before their word. Musts:
- **BEAN = the ghost BEAN** (cast_rl_bean rlBean + rlHead + cast_tn_hand + cast_rl_limb; IDENTICAL in every shot).
  - **Frame 0:** THE LISTEN POSE (flexed left arm, fist beside the head, ear on the forearm, the right hand cupped behind the right ear),
    ALARMED; the jolt on "sound"; baffled; the "you try" look at the lens.
  - **THE TRY-IT:** hands up the sides, **thumbs INTO the ears (119-127)**, four fingers curl to TIGHT fists (166-176). The skeleton's thumb
    currently points AWAY from the ear: fix it (the thumb tip in the ear hole, front / 3/4 view).
  - **THE PAUSE:** eyes closed, calm, breath only (period 37). The eye pop 307, the trembling forearm + proud glance.
  - **THE STAGE:** strain (815-888: red face, scrunched, shaking fists), hair blows on 888, LET GO = open hands dropping (921-932), sigh,
    deadpan blink at the cricket.
  - **THE MEME:** the rock star (see RULE 4). **FOLLOW + THE LOOP:** the sign IN his left fist on its pole, the thumbs-up, the sign straight
    down, back into the listen pose + alarm = frame 0 at 1147.
- **THE FIBRE WORKERS** (from ghost cast_gh_chars crew): the near teams full (C2one), both hands ON ropeGrip, leaning back; yanks + grunt faces.
- **THE EAR GUARD:** asleep on his stool (snore), the one-eye peek 654-660. **THE MINI-CROWD:** silhouettes, open hands / fists, bouncing on
  the strums. **THE CRICKET:** tiny, green, on the stage edge, chirping 965 / 983.
- **FX** (fx.ts header): **the rumble rings (RING_P 37) off the forearm / ears / fists** (faint in THE PAUSE), "RUMBLE" lettering (314, >= 6 %),
  the jolt ticks, the plip, yank ticks + sweat, "Zzz" (>= 6 %), the plaque ding, THE WAVE up the canal + the eardrum boom ring, strain lines,
  hair-blow lines (887), chirp notes, the meme's glowing strings + lightning + pyro + notes, the FOLLOW sparkle; from 1110 only what frame 0 has.

**cam (lead, second wave):** story.ts CAMS + KICKS, and Rumble.tsx CAP_Y after the merge: frame 0, C1demo (THE PAUSE), C1arm, C2one / C2wide /
C2twitch, C3drum / C3ruler, C4canal, C5curtain / C5squeeze / C5hush, C6shred, C7follow + THE LOOP glide.

## AUDIO (sound agent; audio = /home/user/rumble-short/audio/mix.wav, muxed by out/runrumble.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/ghost-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py) into **/home/user/rumble-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs (the rock riff is an OWN riff, not a
  famous one), no real brand jingles, OS or notification sounds.
- Retarget build.py to FPS 30, **TOTAL 1147, DUR 38.2333 s, N = 1835200 samples, 48 kHz stereo**, and assert `TOTAL * SR // FPS == N == 1835200`.
- Voice = ../voice/voice.wav (37.20 s, 48 kHz MONO, centred). Use voice.wav / words.json, **NOT voice_raw.wav / words_raw.json**; the pauses
  are already in it (after "fist." 190-309; after "harder..." 842-876). Words from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1835200 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb, stem_hit. Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1835200).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word: sound,
try it, thumbs, ears, tight fist, rumble, muscles, thousands, fibres, twitching, twenty, hum, notice, thumb, plugs, straight, now the weird
part, squeeze harder, louder, let go, gone, playing, follow.

**Cuts and the loop:** cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 397, 548, 690, 769, 999, 1060, 1147]). **THE LOOP:** the
last 0.3 s flows into frame 0's sound: frame 0 has the garden bed + the theme's pickup + the soft rumble throb + an "alarm" sting tail; the
loop's alarm sting (1126-1136) lands straight into it. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: "YOUR BODY IS AN INSTRUMENT."** Motifs (own compositions):
1. **THE RUMBLE (the signature SFX):** a low throb at **~20-25 Hz** (AM-modulated, slightly irregular: out-of-step fibres) with **60-120 Hz
   harmonics** so it reads on phone speakers; soft-edged, never a click. Its level follows the story: faint in the hook, a ghost of it in THE
   PAUSE, full on "rumble", the hall's chorus, rising with the squeeze, GONE on let go.
2. **A bouncy, curious "body orchestra" theme** (plucked bass, muted funk guitar chops, a soft marimba lead, light brushed kit; own melody) in
   the garden, the hall (a busy tug-of-war groove), the lab (a nerdy ticking variant); a dark drum-roll stage version; **a SYNTH ROCK-GUITAR
   RIFF (own: distorted saw / square lead + power-chord stabs + a big kick-snare) for THE MEME**, a warm reprise for FOLLOW.

Sound worlds: the garden (synth birdsong (seeded), a breeze, summer insects; **ALL OFF in THE PAUSE**); the muscle hall (a big warm room tone,
creaking ropes, many little "hup!" grunts (synthesized), a rope-twang texture); the lab (room tone, a seismograph scratch-scribble, clock tiks,
the guard's snore); the ear canal (a muffled underwater-ish low hum, a heartbeat-soft thud bed); the stage (a dark hall hush, lamp clunks, a
crowd murmur after the curtain, the meter buzz).

**THE PAUSE (197-308) IS NEAR-SILENT:**
- 190-205: the theme fades OUT under "fist." (gone by 200); birds / insects fade out.
- **197-308: ONLY a faint low bed (~ -40 LUFS short-term: a soft warm room tone + the faintest 20-25 Hz rumble throb, steady). No melody, no
  birds, no risers, no hits, no swell toward the end.** The viewer must be able to hear their OWN rumble.
- 306-309: a tiny soft "pop" as his eyes open (307), then the rumble SFX + the theme come back under "Hear that rumble?" (309-325).

| frame | cue |
|---|---|
| 0-100 | the garden bed + the theme (already sounding at 0 for the loop) + a faint rumble throb off the forearm; **the alarm sting tail at 0**; **"sound" (27): a rubbery "doink!" + a bigger rumble pulse**; head-off-arm "fwup" (42); baffled "hm?" woodwind blip (56); the "you try" wink pluck (70) |
| 100-197 | hands up "fwip-fwip" (103-121); **thumbs IN: two tiny wet "plip"s (124, 127)**; **"fist": a leathery squeeze "crrk" + a little tension stab (176)**; the theme thins + fades out (190-200) |
| **197-308** | **THE PAUSE: near-silence; ONLY the faint low bed + the faintest rumble throb; NOTHING else** |
| 309-396 | the eye "pop" (307); **"rumble" (321): THE RUMBLE SFX full + a cartoon wobble "brrrRRM" as the lettering shakes out (314-322)**; the theme returns; the forearm tremble (rumble chattering, 312-397) |
| **397** | HARD CUT THE MUSCLE HALL: a big warm hall tone + the tug-of-war groove; ropes creak; on "thousands" (415) a rising "whoosh" with the crane (410-438) + a crowd of tiny "hup"s; **"twitching" (491): out-of-step rope twangs + grunts (482-547), a busy comic polyrhythm** under the rumble chorus |
| **548** | HARD CUT THE HUM LAB: the nerdy ticking variant; the seismograph scribble scratch (the whole shot); **"twenty" (585): a bright "ding" as the plaque pops (578-584)**; the HUM tag slide-whistle UP that stalls + wobbles (632-646); **the guard's snore loop** (from 640); a sleepy "hm?" on the peek (656) |
| **690** | HARD CUT THE EAR CANAL: a muffled low hum bed; **the thumb "PLOOMP" cork (700-706)**; **the wave: a rising "wub-wub-WUB" travelling sweep (726-746)**; **the eardrum "BOOM" + a drum-skin wobble (746)**; follow-up soft wubs to the cut |
| **769** | HARD CUT THE STAGE: dark hush + a low drum roll; **THREE heavy spotlight "CLUNK"s (771, 774, 777)**; the curtain "whoosh" + rope pulley rattle (776-800); a crowd "ooh" murmur (790) |
| 815-888 | **THE SQUEEZE: the rumble RISES (815-888)**: louder, denser, more harmonics, a rising strain tone + the meter buzz; **PAUSE2 (845-876): the rumble alone keeps swelling (no voice), comic straining grunts**; **"louder" (888): a big "BWAAMM" hit + the meter needle "clank" into the red + a hair-blow wind gust (887-905)** |
| **921-967** | **LET GO: the rumble CUTS to SILENCE (921-924: a quick soft release, no click) -> a dead, empty stage silence to 967**; a soft relieved sigh puff (924); **"gone" (967): ONE tiny cricket chirp (965) + a second one (983)**; the deadpan blink "tink" (981) |
| **999** | **HARD CUT THE MEME: the SYNTH ROCK-GUITAR RIFF (own) slams in on 999-1000: power chords on the strums (every 7 frames), a big kick-snare, pyro "FSSHH" bursts (1000, 1006), crowd cheers**; ducked under "You're playing your own muscles"; CUT DEAD at 1060 |
| **1060** | HARD CUT FOLLOW: the theme's warm reprise; the FOLLOW sign "bloop" + sparkle (1062-1072); thumbs-up "ting" (1072); THE LOOP: the sign "swoosh" down (1100-1110), the arm-up "fwip" (1110), the rumble throb fades back in (1118-1136), **the alarm sting (1126-1136) = frame 0's sound** (phase-continuous) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts.
- **THE PAUSE (197-309):** nothing moves but BEAN's slow breath + the faint rings; no camera motion; captions off.
- **THE LOOP 1146 -> 0:** every module draws as a function of the global frame (hookAt / endAt). Frame 1146 + 1 == frame 0.
- **Camera clearance:** the camera is never inside geometry; only BEAN's "bean" cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points). Cast and body / props BOTH read story; never offset one locally.
- **Characters fully in frame on the key words:** BEAN on "sound", "fist", "rumble"; the near team on "muscle"; the sea on "fibres"; the
  yanks on "twitching"; the plaque on "twenty"; the HUM tag + guard on "notice"; the wave on "straight"; the meter + BEAN on "louder"; the
  cricket on "gone"; the rock star on "playing"; FOLLOW on "follow".
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character or a label.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- No z-fighting. Transparent effects on NOINK. Deterministic: pure functions of (id, t); seeded randomness only. frustumCulled = false on big or
  animated meshes. Merge static geometry; instance repeats (ropes, workers); textures <= 2048; canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.mr.json 2>&1 | grep "sandboxes/mr_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/mr_<name>/index.tsx COMP=RumbleShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/rumble/<name>/x_ <frames> 0.4`
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"700":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting. Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 14, 27, 31, 48, 60, 72, 90, 100
  - try-it: 108, 116, 122, 127, 160, 170, 176, 190
  - THE PAUSE: 200, 250, 300 (identical apart from the breath + faint rings), 307, 312
  - rumble: 321, 330, 352, 365, 396
  - hall: 397, 405, 425, 440, 470, 485, 491, 500, 530, 547
  - lab: 548, 570, 580, 585, 620, 636, 646, 657, 670, 689
  - canal: 690, 703, 711, 730, 738, 746, 760, 768
  - stage: 769, 772, 776, 788, 800, 815, 845, 876, 888, 900, 921, 930, 950, 967, 982, 998
  - meme: 999, 1001, 1006, 1013, 1024, 1059
  - follow: 1060, 1066, 1072, 1090, 1100, 1106, 1112, 1120, 1130, 1140, 1146 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions or
  contracts you changed or added.
