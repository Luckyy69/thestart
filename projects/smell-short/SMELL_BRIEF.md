# "Home Smell" (OLFACTORY ADAPTATION: YOU CAN'T SMELL YOUR OWN HOUSE): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, **24.9 s** (TOTAL **748 frames @ 30 fps** = `SMELL_FRAMES`; voice 23.92 s, the last word
"facts." ends at frame 712, then a ~1.2 s loop tail), final render 2K (1440x2560). Comp **SmellShort**, folder **src/videos/smell**, sandbox
prefix **sm**, typecheck config **tsconfig.sm.json**, render script **out/runsmell.sh** (output /home/user/smell-short/home_smell_2k.mp4).
TOP MODEL: insanely good AND FUNNY, **FAST + PUNCHY**.

This skeleton is a copy of the FINAL "Spare Part" (src/videos/spare, brief SPARE_BRIEF.md). **READ THE QA FIRST:
/home/user/lookmatch/SPARE_QA_A.md + SPARE_QA_B.md and the "Lessons" below. Every finding there is a mistake you must not repeat.**

It shares spare's post chain (Ink -> LensBlur -> Bloom / Tone / Grade), look/light system, captions (+ the `strong` halo), watermark, BEAN and
every kit (cast_rl_limb + cast_rl_bean + cast_tn_hand + cast_tn_head / cast_tn_kit / cast_tn_props; fx_*, props_*, body_*, lightfx_kit,
sets_kit, sets_ghkit, sets_ph, ...). Dropped from the copy (spare-only): sets_park / sets_jungle / sets_garage, body_sp*, props_sp*,
cast_sp*, sets_sp*. **READ-ONLY sources to copy from (under your own prefix `*_sm*`)**: src/videos/spare FINAL (cast.ts: the BEAN plan,
safeTurn, the FOLLOW sign + the loop; cast_sp_chars.ts: the friend; fx.ts; lightfx_place.ts: the garage door flood); any earlier short's
interior sets (look for rooms / windows / doors in src/videos/*/sets_*.ts) for the living room.

House style: flat bean-head characters (Canvas2D cards with ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly. The smell is drawn as soft curly green / yellow WISPS (cartoon), never as dirt, flies or anything gross.

**Every character is GENERIC.** BEAN (the spare BEAN: striped tee with SHORT SLEEVES, messy hair, red nose). THE CAT (a round grey-blue house
cat, white chest, lazy half-lid eyes, on the sofa back; from the meme on: a wooden clothes-peg on its nose). THE REPORTER (a small news-anchor
bean inside the nose: slick dark side-parted hair, a mustard blazer, a red bow tie, big brows). THE FRIEND (the spare friend: curly ginger
hair, round glasses, a green hoodie, navy trousers; brings a little potted DAISY). No real people, logos, brands, products, TV-channel idents
or platform UI. The FOLLOW sign is a generic pink pill on a pole.

Production rules: ZERO glitches (it renders unattended). **Backgrounds SHARP, not blurry.** **Emoji are DRAWN, never typed.**

On-screen text, spelled exactly (the list is EXHAUSTIVE): **YOUR HOUSE / HAS A SMELL** (the lead's hook text overlay, frames 0-75),
**MUTE** (the button plate, shot 2), **FOLLOW** (the sign). No "DING", no "BREAKING", no "ZZZ", no "PAH", no numbers, no clock digits. The
placeholder labels in the skeleton (cast_sm_chars "CAT" / "REPORTER" / "FRIEND", body / props phLabels other than MUTE) must ALL be gone at
merge.

Watermark + captions are ON (common/Watermark.tsx + common/Captions.tsx, wired in Smell.tsx): CAP_Y per range (.92 / .9 at the bottom),
CAP_WORDS snaps the cut words onto the cuts, **CAP_OFF = 0-53** (the hook text already says the words), `strong` halo everywhere. Cuts: **253,
460, 595, 660** (story CUTS).

**The director standard (/home/user/templates/director_standard.txt) applies:** a scroll-stopping frame 0 (no intro), build-up, escalation,
a payoff, a SEAMLESS LOOP (747 flows into 0), perfect character consistency, anticipation / impact / follow-through, deliberate comic pauses
with no jitter, background gags + secondary animation, SFX on every impact, music never over the voice, no black frames, no accidental hard
cuts, all text spelled right + readable. Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird body facts" ending
STAY.**

## THE CHANNEL UPDATE (new standard, user-approved: THIS short is its first use)
1. **HOOK TEXT (lead-owned, DONE): `src/videos/common/HookText.tsx`** (reusable: `<HookText lines out top size pulseAt />`, "*WORD*" = the
   yellow key word). "YOUR HOUSE / HAS A **SMELL**": white "Inter Display" 900 with the thick dark #1d1424 outline + yellow #ffcf3a key word
   (the thumbnail headline look, /home/user/branding/thumb_goose.html). **Fully visible ON FRAME 0** (a 7-frame punch-in scale, never a
   fade-in), the key word punches on "smell" 25, it eases out (fade + lift) to gone by **HOOK_OUT 75**. It sits at the TOP, **below the
   watermark band** (HOOK_TOP .125 -> its bottom ~.265 of the frame height). **Everyone: nothing important under it 0-75**: BEAN's hair top
   below **HOOK_CLEAR_Y .29** in C1hook, no sun disc / bright window / label behind the letters. Smell.tsx props `noHook` / `noCaptions` /
   `noWatermark` switch overlays off for stills.
2. **LENGTH 24.9 s, fast pacing:** 5 shots, 4 hard cuts, a gag on every key word, no dead air (the pause is the only breath).
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else)
- **No obscene hand pose in ANY frame, blends and flips included.** Never a lone upright middle finger. **No single extended finger anywhere
  in this short** (no point, no "you"). Hands are OPEN (four fingers together or spread), FISTS or GRIPS (`handP` open / splay / rest / flat /
  fist / grip). Every twist through edge-on goes through `safeTurn`; finger poses blend per joint.
- **NO HAND NEAR A NOSE OR FACE that could read as nose-picking.** THE SLEEVE TEST is a **SHOULDER sniff**: his shoulder hunches UP to his nose
  and his head tilts onto it; **both hands stay DOWN, far from his face**. Nobody holds their nose. The cat's clothes-peg is simply ON (no paw
  at its face). The reporter's sleep mask slides down BY ITSELF. The meme's arms are rigid OUT at his sides.
- **Nothing lewd or phallic:** no long, rounded, skin-coloured shapes at hip level; **no hands at the crotch or lap** (the host pose = a fist
  on his HIP SIDE, never in front of the pelvis; the reporter's hands on the desk top or behind his head, never in his lap); **no stretched
  forearms** (clamp every IK reach). The daisy pot is held at CHEST height. The FOLLOW pole is held high beside his head.
- **Arms never tangle** (raise / lower through the sides, never across the chest or face; re-solve targets, never mixArmS far-apart solutions).
- Gross-out stays cartoon-cute: wisps are soft curls, socks are clean stripy socks, no flies, no stains, no vomit, no green drool.

## THE MECHANIC (everyone must understand it)
1. Your home has a smell, but you can't smell it: with constant exposure the brain stops reporting an unchanging smell (olfactory adaptation;
   living with it gives adaptation lasting days to weeks).
2. Visitors are not adapted, so **everyone who walks in smells it instantly**.
3. **THE TWIST:** fabrics and hair soak up the home's smell, so **you carry it with you**: "And you smell like your house too."

How we show it:
- **THE WISPS (shots 1, 3, 4, 5):** green / yellow smell wisps curl up from 3 sources (the drying SOCKS on the radiator, the CAT, the CURRY POT)
  and swirl round BEAN. We see them; he doesn't.
- **THE NOSE HQ (shot 2):** a smell newsroom inside BEAN's nose. Each time the SAME wisp drifts in through a NOSTRIL WINDOW the brass SMELL BELL
  dings, ever feebler (DINGS); the reporter goes thrilled -> meh -> bored -> SLAMS the MUTE button (419) -> a sock muffles the bell -> he
  snoozes. That IS the brain muting it.
- **THE FRONT DOOR (shot 3):** BEAN yanks the door open (THE TURN), the friend steps in, the wisps roll at him like a wall -> BLASTED (569).
- **THE MEME (shot 4):** BEAN sniffs his own shoulder again... and realises it's ON HIM.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** a strange fact in line one ("Your house has a smell... and you're the only one who can't smell it."), the viewer TRIES IT
   ("Try it. Smell your sleeve. Nothing, right?" 127-234), ONE twist ("And you smell like your house too.").
2. **CAMERA:** few cuts; travel, LAND, then the key word on a STILL camera: **smell 25, sleeve 179, Nothing 212, nose 259, mutes 419, instantly
   569, "you smell like your house too" 600-641 (C4meme still 595-660).** Glides >= 18 frames, eased, never a whip, never through a wall,
   prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze. Living room = the low golden sun through the big window behind BEAN (280 / 9), warm rim,
   long window light on the floor toward the lens, blue shade in the corners, a warm floor lamp, haze in the window light. Nose HQ = daylight
   through the two round nostril windows (272 / 14) + a warm desk lamp, pink cave shade. **The light changes at "Now the weird part" (479-499)
   with a VISIBLE cause:** BEAN's hand on the handle YANKS THE FRONT DOOR OPEN (479) and the low golden sun FLOODS in (LOOK hall -> flood
   479-499; door sun 159 / 6, its beam lands on BEAN_L): cause + effect in ONE frame (C3door).
4. **FACES:** one feeling per line. **THE MEME only at 595-659: "THE GREEN PUFFER"**: the shoulder sniff again (604), FREEZE (612), dawning
   horror, then lips sealed + HOLDING HIS BREATH: cheeks balloon ENORMOUS (621), a GREEN TIDE rises from chin to brow (624-646) like a filling
   gauge, fat tear beads (632-644), one eye twitches (640+), the hair tuft wilts, arms rigid out with fingers spread; the wisps orbit his head
   like a halo ring; the cat behind him, peg on nose, stares deadpan. New vs every earlier meme (list in the story header).

## Lessons (spare QA, binding)
- **SAFETY first:** check every hand pose AND every in-between at 0.4 scale: the host present (0-127, 716-748), the shoulder sniff 160-206 (hands
  DOWN), the shrug 222-253, the reporter's hand wind-up + slam 401-425, the handle grip + yank 460-505, the welcoming arm 486-505, the meme
  arms 612-628, the sign 660-672, the swing back to the host 716-740.
- **No 1-frame pops (QA B#1):** never switch a layer / branch mid-motion; switch only when occluded, or scale / fade. Pop-ins scale from 0.
  The POOF (712-718) shrinks the sign inside puffs.
- **No stretched or tangled limbs (QA B#2, B#6):** clamp every IK reach to the design; use the arm nearest the target; hands come from above.
- **Hands sit ON their grip points:** BEAN's hand ON `doorAt.handle`, the reporter's palm ON `muteAt.C` (cap), the friend's hands ON the daisy
  pot, BEAN's on the FOLLOW pole. The gripping hand draws IN FRONT of what it grips.
- **Faces never cropped, including during glides (QA A#8, B#4, B#7):** arc the glides (RIDE) round heads; land characters well inside the frame.
- **Gags must READ at phone size (QA A#1, B#3, B#12):** the bell + sock, the MUTE cap, the daisy wilt, the friend's blast, the meme cheeks +
  green tide: BIG. Gag props are big.
- **Frame 0 is a scroll-stopper:** BEAN BIG (head to mid-shin), centred BELOW the hook text, the PROUD HOST: chest out, chin up, a HUGE smug
  grin, LEFT fist on his hip side, RIGHT open palm up at shoulder height presenting the room (inside +-0.45 m of his centre line: never cut by
  the frame edge), the wisps swirling, motion from frame 1.
- **Slates / signs / labels appear only after the camera LANDS. Signs have poles; labels >= 6 % of the frame height (numbers >= 7 %), never
  blocked.** "MUTE" >= 6 % in C2mute; FOLLOW >= 6 %.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (incl. glides): no window glare, sun disc,
  lamp, nostril window or wisp there (`inWatermarkOf`).
- **No hard light-shaft lines** (the window light + the doorway flood are FEATHERED). **No floating box sets** (the living room is closed:
  ceiling, walls, the window + door openings with an outside behind them; the HQ is a closed cave). **Every set has a VISIBLE light source**
  (the window + sun; the floor lamp; the door slit then the open door; the nostril windows + the desk lamp).
- **No dark disc / halo round heads. No haze veil over a face, the MUTE plate or the sign.** Contact shadows under every foot and prop.
- **The camera never passes through anything** (incl. the door leaf: it swings toward screen-left in C3door; the camera stays clear of its arc).
- **Long holds need secondary life** (curtain sway, the cat's tail, the pot lid rattle, the reporter breathing while snoozing).
- **Eyes look at their subject** (BEAN at the lens / his shoulder / the friend; the reporter at the wisp / the lens; the friend at BEAN).
- **THE LOOP is seamless (747 -> 0):** 748 = 17 x 44, so periodic idles in shots 1 + 5 use `cyc(f)` / `cycSin(f)` (LOOP_N 17, RING_P 44) or are
  still at 0 and 748. `pair()` never in frame 0. The swing back to the host lands ON frame 0's pose and pump phase.

## Read first
- **Script / facts:** /home/user/smell-short/SCRIPT.md. **Words:** /home/user/smell-short/voice/words.json -> **words.ts** (generated by
  src/videos/smell/genwords.py; 62 words). Exports W / WE (s), WF / WEF (frames); repeats suffixed (`smell2`..`smell4`, `it2`..`it4`,
  `your2`..`your5`, `the2`, `who2`, `smells2`, `and2`, `house2`, `weird2`). Ignore the *_raw files.
- **Timeline + contracts: src/videos/smell/story.ts** (the header incl. THE CHANNEL UPDATE + SAFETY, BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM,
  the state functions (frame ranges in their doc comments), the BODY consts, the contract points per place, SM_PAL (+ compat palettes), CAMS +
  KICKS + dofAt). Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead): calls Sets, Body, Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then `castAt()` + `fxAt()`
  cards. Card near-cull at 0.6 m EXCEPT keys starting "bean". No character card receives sun shadows.
- **Smell.tsx** (lead): the 3D layer, the hook text, captions (CAP_Y), watermark.
- **One timeline:** hookAt + sleeveAt + catAt + smellAt (1) -> hqAt (2) -> turnAt (3) -> memeAt (4) -> endAt (5) -> frame 0.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header. Read your headers: they are part of this brief.
  **The first-pass cameras are rough** (C1hook, C3door, C3visitor especially): frame your work against the CONTRACT points.

## Places (separate world offsets; full layout in story.ts + sets_layout.ts HOMED / NOSED)
| place | offset | shots | what |
|---|---|---|---|
| HOME (the living room) | (0,0,0) | 1, 3, 4, 5 | room x -4.2..3.4, z -2.6..5.5, ceiling 2.75; BEAN_L (0,0,0); the big WINDOW behind him WIN_C (.95,1.55,-2.6) 1.3 x 1.25 (low sun 280 / 9 behind it); the SOFA (-.2,0,-2.12) + THE CAT on its back CAT_L (.62,1.03,-2.36); the RADIATOR (-1.95,0,-2.52) + SOCKS; the SIDE TABLE (1.42,0,-.8) + CURRY POT; the FLOOR LAMP (-2.8,0,-1.95); a rug; **THE FRONT DOOR** in the left wall x -4.2 (centre z 1.6, 1.0 x 2.1, hinge on its FRONT edge DOOR_HINGE (-4.2,0,2.1), swings 100 deg INTO the room; handle DOOR_HANDLE (-4.13,1.0,1.2)); the porch + sunny front garden outside (door sun 159 / 6); BEAN_DOOR_L (-3.55,0,.82) -> BEAN_HOST_L (-3,0,.45); FRIEND_PORCH_L (-4.85,0,1.55) -> FRIEND_IN_L (-3.45,0,1.5) |
| NOSE (the nose HQ) | (1000,0,0) | 2 | a pink cave newsroom x -2.6..2.6, z -2.2..3.6, ceiling 3.4; two round NOSTRIL WINDOWS on the back wall NOSTRIL_C (+-.5,1.95,-2.2) .72 x 1.0 (sky + the passing days; sun 272 / 14); THE NEWS DESK DESK_L (0,0,-.62) 1.6 x .62, h .78; THE REPORTER REPORTER_L (0,0,-1.12) seated .5; MIC_L, the brass SMELL BELL BELL_L (-.42,.78,-.5), the big red MUTE button MUTE_L (.36,.78,-.44) (plate text h .11); HQ_LAMP_L; the wisp's flight WISP_PATH |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-252 | home / home | **C1hook STILL 0-127** -> glide -> **C1sniff STILL 158-253** | THE HOOK under the hook text (proud host, wisps, the sock wisp boops his nose on "smell" 25: oblivious), the proud lungful 63-80 + bliss, the cat turns deadpan 84-100; "Try it" cheeky nod 136; **THE SHOULDER SNIFF** 166-198 (sleeve 179); **DEADPAN "Nothing"** 212; smug palms-up shrug 222-253 |
| 2 | 253-459 | nose / hq | **C2hq STILL 253-371** -> glide -> **C2mute STILL 395-460** | HARD CUT into THE NOSE HQ: the wisp in (256) -> DING (259) -> the reporter thrilled "BREAKING" (266-300); the same wisp again, feebler dings, "meh"; day/night cycles in the nostril windows 318-392, YAWN 362-384; the wind-up 401-415 + **MUTE SLAM 419** + the sock over the bell 419-425; mask slides down 426-434; snoozing to 460 |
| 3 | 460-594 | home / hall -> **flood 479-499** | **C3door STILL 460-520** -> glide (with the friend) -> **C3visitor STILL 545-595** | HARD CUT in the pause: the door in blue shade, BEAN's hand ON the handle, DOORBELL 463 + 471, handle turns 474-478; **THE TURN 479: the YANK + the sun FLOOD**; the friend + daisy, BEAN squints + welcomes 486-505; the friend steps in 526-546; the wisps roll at him like a WALL 538-562, hopeful sniff 553-563, **BLASTED on "instantly" 569**, the DAISY WILTS 571-588 |
| 4 | 595-659 | home / flood (door sun, SUN_FROM 4:3) | **C4meme STILL 595-660** | THE MEME "THE GREEN PUFFER" (see rule 4) |
| 5 | 660-747 | home / home (SUN_FROM 5:1) | **C5follow STILL 660-715** -> glide -> C1hook 738-748 | "PAH!" the held breath goes (660-670), green drains, wisps scatter + drift back; FOLLOW sign up in his LEFT hand (664-672), wink on "facts" 697; **POOF 712-718**; swings back into THE HOST (716-740) = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
your 0, house 7, **smell 25**, and 53, only 67, can't 81, smell 88, it 97 | try 127, it 136, smell 166, **sleeve 179**, **Nothing 212**, right
223 || your 253, **nose 259**, stops 269, reporting 279, smells 293, never 310, change 318, same 349, air 358, every 364, day 371, so 401, brain
411, **mutes 419**, it 428 (ends 435) || [PAUSE 436-478; HARD CUT 460] **now 479**, weird 489, part 497, everyone 526, walks 540, smells 555,
**instantly 569** || **and 595, you 600, smell 604**, like 612, house 621, too 629 || follow 660, **facts 697** (ends 712) | loop 712-748.

## Key reads (at phone size; check in the named cameras)
- frame 0 (C1hook): the hook text crisp at the top, BEAN whole + centred BELOW it (hair below .29), the proud host + huge smug grin, the open
  presenting palm fully in frame, wisps from the socks / cat / pot visible, the window sun behind; motion from frame 1.
- 25: the sock wisp right under his nose, still beaming. 63-110: the lungful (wisps sucked in) + bliss; the cat's deadpan turn.
- 166-206 (C1sniff): the shoulder up AT his nose, head tilted onto it, BOTH HANDS DOWN; 212 deadpan; 222+ the shrug (palms up at chest height).
- 259 (C2hq): the wisp at the bell, the bell + its ding lines BIG, the reporter springing up; the nostril windows read as nostrils.
- 318-392: the day/night cycle in the windows; the feebler dings; the yawn.
- 419 (C2mute): the palm flat ON the MUTE cap, "MUTE" >= 6 %, the sock over the bell readable.
- 460-478 (C3door): the door, the warm slit + frosted pane, BEAN's hand ON the handle. **479-499: the yank + the flood in ONE frame.**
- 569 (C3visitor): the friend BLASTED (hair back, glasses crooked) + the daisy wilt; BEAN + the friend both whole.
- 595-659 (C4meme): the cheeks + the green tide + the tears + the twitch, BIG and bold; the wisp ring; the cat with the peg behind.
- 660-712 (C5follow): the PAH gust; FOLLOW whole, >= 6 %, never across his face.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** FPS, TOTAL, MIX_SAMPLES, V3, HOME, NOSE, HOOK_LINES / HOOK_OUT / HOOK_TOP / HOOK_BOTTOM / HOOK_CLEAR_Y / HOOK_PULSE,
  PAUSE, CAP_OFF, LOOP_N, RING_P, BEAT, SHOTS, XFADE, CUTS, LOOK_RAMPS, SUN_FROM, shotAt, inHook, inPlace, inHome, layersAt; **hookAt** {host,
  pump, grin, boop, inhale, bliss, cheeky, nod}; **sleeveAt** {lift, sniff, sniffPh, blank, shrug, smug}; **catAt** {look, tail, peg, blink};
  **smellAt** {sources, hug, ring, wall, scatter}; WISP_IN, WISP_FLY, DINGS; **hqAt** {ding, wisp(i), day, excite, talk, talkPh, meh, bored,
  yawn, reach, slam, muffle, mask, snooze, breath}; **turnAt** {bell, handle, open, flood, squint, release, greet, step, walkPh, sniff, blast,
  water, wilt, beam}; **memeAt** {step, sniff, freeze, dawn, stiff, puff, green, tears, twitch, wilt, tremble, meme}; **endAt** {exhale, puff,
  green, sign, grin, wink, poof, host, pump, smug}; beanSoles, friendSoles, reporterSoles, catPos; every ROOM_* / WIN_* / SOFA_* / CAT_L /
  RADIATOR_* / SOCKS_L / SIDE_TABLE_* / POT_* / LAMP_* / SMELL_SRC / DOOR_* / BEAN_DOOR_L / BEAN_HOST_L / FRIEND_* / HQ_* / NOSTRIL_* / DESK_* /
  REPORTER_* / MIC_* / BELL_* / MUTE_* / HQ_LAMP_L / WISP_PATH / *_SUN_* constant; BEAN body consts; SM_PAL (+ compat palettes); camAt, dofAt,
  CAMS, RIDE, KICKS; cyc / cycSin / keys / popAt / wob / spring / grow / along3 / pair.
- **common/HookText.tsx (lead):** HookText, hookTextState.
- **sets.ts (a):** Sets, HOMED, NOSED, worldSun, rigAt (sets_layout: inWatermarkOf, inWatermark (home shots 1, 3, 4, 5), duskAt).
- **looks.ts (a):** LOOKS (home, hall, flood, hq), LookDef, SUN_BEARING / SUN_EL (home 280/9, door 159/6, hq 272/14), sunTravel, sunKeyOf.
  **lightfx.ts (a):** LightFx, fkAt, FK {winGlow, motes, haze, slit, flood, lamp, nostril}.
- **body.ts (b):** Body, **doorAt(id,t)** {open, ang, hinge, handle, C, w, h, bellC}, **hqWindowAt** (the day/night sky in the nostrils),
  **muteAt** {C, press, lit, plate}, **bellAt** {C, ring, muffled, r}, **micAt** {head}. **props.ts (b):** Props, **potAt** {C, lid} (sofa,
  radiator + socks, side table + pot, lamp, rug, the HQ chair + clutter).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "cat" | "reporter" | "friend"), safeTurn, headAt, mouthAt, noseAt, eyesAt, handAt,
  **sleeveAtW** (the shoulder / sleeve at his nose, world), headScr, **signAt**. **cast_sm_chars.ts (c):** smChars, smCharHead. **fx.ts (c):**
  fxAt (the wisps: from SMELL_SRC, round BEAN, into his nose, the HQ wisp along WISP_PATH, the wall, the meme ring; ding lines, the slam star,
  doorbell lines, the blast, the PAH gust, the poof).

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| home | 1, 5 | the low golden sun through the big window behind BEAN (280 / 9), warm rim, long window light on the floor toward the lens, blue shade in the corners, the warm floor lamp on, haze + motes in the window light; FOLLOW == the hook (THE LOOP) |
| hq | 2 | daylight through the two round nostril windows (272 / 14), the warm desk lamp, soft pink cave shade; the window sky runs the day/night cycle 318-392 (the room light breathes with it, gently) |
| hall | 3 to 479 | the door wall in cool blue shade (sunI low); only the warm glowing slit under the closed door + its frosted pane; faces still readable |
| flood | 3 from 479 (ramp 479-499), 4 | the low golden sun FLOODING in through the open door (159 / 6), long shadows across the floor toward the lens, motes + the house-smell haze lit up in the (feathered) beam; BEAN in the beam = the meme's warm side light |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/sm_<name>/videos/smell/` (with videos/bridge and videos/common). The merge base
is /home/user/lookmatch/smell_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_sm*`, `body_sm*` / `props_sm*` / `ov_*`, `cast_sm*` / `fx_sm*`).
- Do NOT edit story.ts, world.ts, Smell.tsx, words.ts, genwords.py or common/HookText.tsx (lead-owned). If you need a state value story.ts
  lacks, derive it locally from W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/smell, src/videos/spare or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | sm_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_home**, **sets_hq** (placeholders), sets_ghkit, sets_ph, sets_kit, sets_tex, ... + new sets_sm*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + overlays | sm_interior | `body.ts`, `body_*.ts` (kits + new body_sm*), `props.ts`, `props_*.ts` (kits + new props_sm*), `ov_*.tsx` (none planned) |
| c CAST + FX | sm_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_tn_props, cast_kit, ..., **cast_sm_chars** (placeholder) + new cast_sm*), `fx.ts`, `fx_*.ts` (+ new fx_sm*) |
| lead | (src/videos/smell) | `story.ts`, `world.ts`, `Smell.tsx`, `words.ts` (+ genwords.py), `../common/HookText.tsx` |

### a. SETS + LOOKS (sandbox sm_sets)
Musts (sets_home / sets_hq / lightfx_place headers are the spec): **THE LIVING ROOM** closed and lived-in (warm painted walls with a picture
rail + frames WITHOUT text, skirting, wooden floor, ceiling + a pendant, the WINDOW opening with curtains + a sunny street / garden + sky behind
it (the low sun disc visible through it, never in the watermark corner), the FRONT DOOR opening in the left wall + its frame + a porch, front
path, hedge and sunny garden outside (body owns the door leaf)). **THE NOSE HQ** a closed cosy pink cave (soft fleshy-pink rounded walls,
cartoon-cute, never anatomical/gross), the two round NOSTRIL WINDOWS cut through the back wall with a sky behind (body draws the day/night
sky), a newsroom feel (a soft-glow backdrop, a little rug, a coat stand). Lightfx: the home window glow + feathered window light on the floor +
motes + haze; the warm lamp pool; the hall SLIT under the closed door (before 479) -> the feathered doorway FLOOD + motes (479+); the HQ
nostril light. Tune the four looks to RULE 3 (faces warm + clean). Check the watermark corner in every camera incl. glides.

### b. INTERIOR / PROPS (sandbox sm_interior)
Musts (body.ts + props.ts headers are the spec): **THE FRONT DOOR LEAF** (a painted panel door with a frosted glass pane, letterbox, brass
handle at `doorAt.handle`, hinged on DOOR_HINGE, swings by `doorAt.ang`; the doorbell box beside it at `bellC`), **THE NOSTRIL SKY**
(`hqWindowAt`: day -> night -> day fast 318-392, a drawn sun + moon arcing past), **THE NEWS DESK** (a curved retro desk, a microphone at
MIC_L, papers), **THE SMELL BELL** (a big brass hotel bell, `bellAt.ring` wobble, the big striped SOCK dropping over it on 419-425 =
`muffled`), **THE MUTE BUTTON** (a big red mushroom cap on a yellow box, "MUTE" on the plate >= 6 % in C2mute, presses + lights on 419).
Props: the sofa + cushions, the radiator + the drying SOCKS (big, stripy), the side table + the CURRY POT (lid rattles: `potAt.lid`, cyc), the
floor lamp, the rug, the reporter's chair, HQ clutter; nothing in the watermark corner or on anyone's spot. Gag props are BIG.

### c. CAST + FX (sandbox sm_cast)
Musts (cast.ts + cast_sm_chars.ts + fx.ts headers are the spec): BEAN's whole performance incl. **frame 0 == 748** (hookAt at 0 / endAt at
748): the proud host (hair below HOOK_CLEAR_Y 0-75, the presenting hand inside the frame), the lungful + bliss, the cheeky nod, **THE SHOULDER
SNIFF (hands DOWN)**, the deadpan, the shrug; the door grip + yank + squint + welcome; **THE MEME** (cheeks, green tide, tears, twitch, wilt,
rigid arms: BIG and bold); the PAH, the FOLLOW sign (left hand, high) + the poof. THE CAT (tail swish on cyc, the deadpan look, the peg from
595). THE REPORTER (thrilled -> meh -> bored -> yawn -> the slam with the palm ON `muteAt.C` -> mask -> snooze; hands on the desk or behind his
head). THE FRIEND (the daisy pot at chest height, the step-in walk, BLASTED on 569, the daisy wilt). FX: the wisps (soft green / yellow curls,
drawn, never gross), the sniff streaks, ding lines, the SLAM star, the doorbell vibration lines, the blast lines, tear beads, sweat, the PAH
gust puff, the poof.

### Cam pass (lead, second wave)
Every key word on a still camera, framings against the merged sets + cast. Known weak points: **C1hook** (BEAN big below the hook text AND the
presenting hand whole: may need a slightly wider fov or the hand pulled in), **C3door** (the hand on the handle + the swinging door + the flood
in one frame; the door arc vs the camera), **C3visitor** (BEAN + the friend both whole, the wall of wisps readable), C4meme (big and bold),
the C1hook <-> C5follow loop glide, CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/smell-short/audio/mix.wav, muxed by out/runsmell.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/spare-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs) into
  **/home/user/smell-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand / TV-news / studio
  jingles, no OS or notification sounds, no real doorbell chimes ("Westminster" etc.). ORIGINAL melody + synthesized SFX only.
- Retarget build.py to FPS 30, **TOTAL 748, DUR 24.9333 s, N = 1196800 samples, 48 kHz stereo**, and assert `TOTAL * SR // FPS == N ==
  1196800`.
- Voice = ../voice/voice.wav (23.92 s, centred). Use voice.wav / words.json, **NOT the *_raw files**; the 0.7 s pause is already in it (after
  "it." ends 435, before "Now the weird part" 479). Words from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1196800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb, stem_hit. Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1196800).

**THE FRAME-0 HIT (new channel standard):** a punchy "hit" ON frame 0 under the hook text (a short tight kick + a bright stab / clap transient
+ a tiny riser tail, 0-8 frames, its peak in the first 40 ms), on stem_hit. It is ALSO the loop landing: the tail (716-747) builds into it.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word: house,
smell, only one, can't smell it, try it, sleeve, nothing, nose, stops reporting, never change, same air, brain, mutes, now the weird part,
everyone, instantly, you smell like your house too, follow.

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 253, 460, 595, 660, 748]). **THE LOOP:** the last
0.3 s flows into frame 0's sound: frame 0 = THE HIT + the living-room bed (a soft room tone, a ticking clock far off, a distant bird outside)
+ the theme's downbeat; the swing back to the host (716-740) rises into it. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: "A COSY SITCOM HOME + A RETRO NEWSROOM INSIDE THE NOSE."** Motifs (own compositions):
1. **THE SMELL MOTIF (the signature):** a wavy, wobbly woodwind-ish synth glide (a lazy bending clarinet-like line, with a soft "waft"
   whoosh) whenever wisps move; a little warble when they boop or orbit.
2. **A bouncy, smug theme** (walking bass, brushed snare, a warm Rhodes-ish keys + a whistled or muted-trumpet-ish lead, synth): the proud
   host; a perky "news bulletin" variant in the HQ (an original 4-note sting, staccato strings, a typewriter-ish tick) that slows, flattens
   and sags as he gets bored; a tense pizzicato in the hall; a bright "door open" brass-ish bloom after THE TURN; a held-breath drone for THE
   MEME; the warm proud reprise for FOLLOW.

Sound worlds: the living room (room tone, a far clock tick, birds outside the window, the radiator's faint tick); the nose HQ (a cosy hum,
a soft "breathing" air whoosh through the nostril windows, the desk lamp buzz); the hall (muted, cool); the doorway after the turn (outdoor
air + birds pouring in).

**THE PAUSE (436-478) IS NEAR-SILENT:** the HQ music stops on "it." (435); 436-459 only the reporter's tiny snore + the HQ hum (low); the hard
cut 460 into the dark hall: a cool room tone + **THE DOORBELL "ding-dong" (463, 471: an original two-note electric chime, synth)** + the handle
turning creak (474-478, a held-breath lean). No melody. **479: the door YANK (a latch clack + a whoosh of the swing) -> the sun "whoomph" (a
warm swelling pad + a bright chord bloom) + outdoor air pours in -> the theme kicks back in**, under "Now".

| frame | cue |
|---|---|
| **0-24** | **THE HIT on frame 0** + the theme downbeat (already sounding for the loop); the living-room bed; the presenting "ta-da" pump squeaks (cyc-timed, soft); the wisps' waft motif |
| **25-52** | **"smell" 25: the sock wisp BOOP: a wobbly "bwoing-waft" + a tiny nose "boop"** (and the hook word punch); BEAN's oblivious beam: a smug two-note keys lick |
| 53-126 | the huge proud INHALE (63-80: a long rising "sniiiff" + the wisps sucked in, a slurpy whoosh) + the bliss sigh "ahhh" (80-110: a warm pad swell, synth, no vocal); the cat's slow deadpan head-turn: a tiny comic "creak" (84-100) |
| 127-211 | "try it": a cheeky wink "tink" (136); the camera push-in a soft whoosh (127-158); **THE SHOULDER SNIFF: the shoulder hunch fabric "shff" (166-176) + TWO BIG SNIFFS (176-198: honking, comic, nasal synth)** |
| **212-252** | **"Nothing" 212: a dead-stop: the music drops out to a single flat "bwomp" (a deflated muted trumpet-ish synth) + a cricket-ish chirp pause**; the smug shrug: a two-note "bwoo-bwee" (222-236); the theme back under "right" |
| **253** | HARD CUT THE NOSE HQ: the bulletin sting; the wisp wafts in (256); **"nose" 259: the BRASS BELL DING (bright, long ring)** + the reporter's springy jump-up "boing"; perky bulletin music under the talk (266-300) + typewriter ticks |
| 301-394 | the same wisp again (318): **the dings feebler and feebler (DINGS 321 / 352 / 365 / 377: each quieter, flatter, shorter)**; the bulletin music slows + sags (pitch droop); the day/night cycle: a quick "swish-swish" per sun/moon pass + a tiny owl hoot at night, a rooster-ish synth chirp at dawn (soft, under the voice); **the YAWN (362-384: a big comic yawn, synth formant sweep)** |
| **395-435** | the wind-up: a rising slide-whistle-ish synth (401-415); **"mutes" 419: THE MUTE SLAM: a big rubbery "BONK" + a click + the sock drop "flump" -> the bell's last ring MUFFLED to a dull "thud" (419-425)**; all music cuts to a muffled lowpass hush; the mask slide "shhp" (426-434) |
| **436-478** | **THE PAUSE (see above): snore, HARD CUT 460, the DOORBELL 463 + 471, the handle creak 474-478** |
| **479-499** | **THE TURN: the door YANK + latch clack + swing whoosh + the sun "whoomph" + birds + outdoor air; the theme back** |
| 500-568 | the squint "ahh" (481-492: a bright shimmer); a welcoming "ta-da" keys lick (486-505); the friend's footsteps in (526-546); **the WALL of wisps rolling at him: a rising wobbly waft swell (538-562)**; his hopeful little sniff (553-563) |
| **569-594** | **"instantly" 569: THE BLAST: a big comic "FWOOMPH" gust + a cartoon "boing-wobble" as he buckles + a glasses "tink"**; **the DAISY WILT (571-588: a sad descending slide-whistle "fwee-oo" + a tiny droop "plip")** |
| **595-659** | HARD CUT THE MEME: the wisp ring orbits (a circling warble); the side-step + the ring following (597-607); **the shoulder sniff again (604) -> the FREEZE (612: everything stops, a sharp "dink")** -> the dawning horror (a slow rising string tremolo, 612-620); **THE GREEN PUFFER (621-659): the cheeks inflating "fwoomp" (a balloon stretch squeak, 621) + a HELD-BREATH tension drone rising in pitch with the green tide (624-646)**, tear "plip"s (632-644), the eye twitch "tik-tik" (640+), a muffled "mm-mm!" strain (synth, under the voice gaps); hold the tension, never resolve before 660 |
| **660** | HARD CUT FOLLOW: **"PAH!": the big breath release (a huge comic exhale gust + a rubbery deflate "pfffbbt", clean, NOT a fart)** + the warm proud reprise; the sign "bloop" + sparkle (664-672); a wink "tink" (697); the wisps scatter + drift back (a soft waft) |
| **712-747** | **the POOF (712-718: two soft "pff" puffs)**; the swing back into the host (716-740: a rising whoosh + the theme's pickup) building into frame 0's HIT (THE LOOP) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts.
- **THE PAUSE (436-478):** the HQ holds the snoozing reporter on a still camera to 460; the hall is dark but readable, a still camera, only
  BEAN's hand on the handle moves.
- **THE LOOP 747 -> 0:** every module draws as a function of the global frame (hookAt / endAt). Frame 747 + 1 == frame 0. Periodic motion uses
  cyc() (LOOP_N 17 cycles of 44 frames).
- **Camera clearance:** the camera is never inside geometry (incl. the door leaf's swing arc); only BEAN's "bean" cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points). Cast and body / props / sets BOTH read story; never offset one locally.
- **Characters fully in frame on the key words** (see Key reads); BEAN below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character, the MUTE plate or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- No z-fighting. Transparent effects on NOINK. Deterministic: pure functions of (id, t); seeded randomness only. frustumCulled = false on big or
  animated meshes. Textures <= 2048; canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.sm.json 2>&1 | grep "sandboxes/sm_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/sm_<name>/index.tsx COMP=SmellShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/smell/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting. Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 10, 25, 30, 53, 63, 75, 80, 95, 110
  - test: 127, 136, 145, 158, 166, 172, 179, 190, 198, 206, 212, 222, 230, 245, 252
  - hq: 253, 256, 259, 270, 293, 310, 318, 330, 349, 362, 374, 384, 395, 401, 410, 419, 422, 430, 440, 459
  - door: 460, 463, 471, 476, 479, 482, 486, 492, 499, 510, 520, 530, 540, 548, 555, 562, 569, 575, 588, 594
  - meme: 595, 600, 604, 612, 618, 621, 628, 636, 646, 652, 659
  - follow: 660, 664, 672, 697, 712, 715, 718, 726, 738, 747 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions or
  contracts you changed or added.
